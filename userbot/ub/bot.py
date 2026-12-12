"""Userbot: Telegram hodisalari va 6 ta funksiya.

Buyruqlarni faqat siz (hisob egasi) yozasiz — boshqa odamning xabari buyruq hisoblanmaydi.
Har qanday qurilmadan (telefon, kompyuter) yozilgan buyruq ishlaydi.

  .t [en|uz|ru] matn    tarjima (yoki tarjima qilinadigan xabarga javoban .t)
  .v                    ovozli xabarga javoban: matnga aylantirish
  .digest               kechki xulosani hozir olish
  .away on|off|auto     avto-javob rejimi;  .away text <matn> — javob matnini almashtirish
  .share [havola]       kanal postini ro'yxatdagi guruhlarga ulashish
  .status, .help
"""
from __future__ import annotations

import asyncio
import html
import logging
import random
import re
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from telethon import TelegramClient, events, utils
from telethon.errors import FloodWaitError, RPCError
from telethon.sessions import StringSession

from .config import DATA, Config
from .llm import DIGEST_SYS, LLM, LLMError, TRANSLATE_SYS
from .logic import (away_should_reply, clip, digest_transcript, keyword_hits, message_link, parse_command,
                    pick_target_lang, share_allowed)
from .state import State

log = logging.getLogger("userbot")
POST_LINK = re.compile(r"https?://t\.me/(?:c/(\d+)|([A-Za-z0-9_]{4,}))/(\d+)")
HELP = (
    "<b>Userbot buyruqlari</b>\n"
    "<code>.t matn</code> — tarjima (o'zbekcha → inglizcha, boshqasi → o'zbekcha). <code>.t en …</code> tilni tanlaydi. "
    "Xabarga javoban <code>.t</code> — o'sha xabarni tarjima qiladi.\n"
    "<code>.v</code> — ovozli xabarga javoban: matnini chiqaradi.\n"
    "<code>.digest</code> — guruhlar xulosasini hozir yuboradi.\n"
    "<code>.away on</code> / <code>off</code> / <code>auto</code> — avto-javob; <code>.away text …</code> — matnini almashtiradi.\n"
    "<code>.share havola</code> yoki postga javoban <code>.share</code> — postni guruhlarga ulashadi.\n"
    "<code>.status</code> — holat."
)


class UserBot:
    def __init__(self, cfg: Config):
        self.cfg = cfg
        self.s = cfg.s
        self.tz = ZoneInfo(self.s["timezone"])
        self.state = State(DATA / "state.json")
        self.llm = LLM(cfg.groq_key)
        session = StringSession(cfg.session_string) if cfg.session_string else str(DATA / "userbot")
        self.client = TelegramClient(session, cfg.api_id, cfg.api_hash, device_model="WordDrop userbot")
        self.me = None
        self.my_out: dict[int, datetime] = {}       # chat_id -> oxirgi o'z xabarim vaqti
        self.kw_seen: dict[tuple, datetime] = {}    # (chat, so'z) -> oxirgi ogohlantirish

    def now(self) -> datetime:
        return datetime.now(self.tz)

    async def notify(self, text: str):
        """Saqlangan xabarlar (Saved Messages) ga yozish."""
        await self.client.send_message("me", text, parse_mode="html", link_preview=False)

    # ───────────── ishga tushirish ─────────────
    async def run(self):
        DATA.mkdir(parents=True, exist_ok=True)
        await self.client.connect()
        if not await self.client.is_user_authorized():
            raise SystemExit("Hisobga kirilmagan. Avval: python login.py")
        self.me = await self.client.get_me()
        c = self.client
        c.add_event_handler(self.on_command, events.NewMessage(outgoing=True, pattern=r"^\.[A-Za-z]+"))
        c.add_event_handler(self.on_outgoing, events.NewMessage(outgoing=True))
        c.add_event_handler(self.on_incoming, events.NewMessage(incoming=True))
        log.info("Ishga tushdi: %s", utils.get_display_name(self.me))
        asyncio.create_task(self.digest_loop())
        await c.run_until_disconnected()

    # ───────────── buyruqlar ─────────────
    async def on_command(self, ev):
        cmd = parse_command(ev.raw_text)
        if not cmd:
            return
        name, arg = cmd
        handler = {"t": self.cmd_translate, "v": self.cmd_voice, "digest": self.cmd_digest, "away": self.cmd_away,
                   "share": self.cmd_share, "status": self.cmd_status, "help": self.cmd_help}.get(name)
        if not handler:
            return
        try:
            await handler(ev, arg)
        except LLMError as e:
            await self.answer(ev, f"⚠️ {html.escape(str(e))}")
        except FloodWaitError as e:
            await self.answer(ev, f"⚠️ Telegram {e.seconds} soniya kutishni so'radi. Keyinroq qayta urinib ko'ring.")
        except Exception:
            log.exception("buyruq xatosi: %s", name)
            await self.answer(ev, "⚠️ Buyruq bajarilmadi, batafsil xato loglarda.")

    def in_saved(self, ev) -> bool:
        return ev.chat_id == self.me.id

    async def answer(self, ev, text: str):
        """Saqlangan xabarlarda — o'sha joyda tahrir; boshqa chatda buyruqni o'chirib, javobni Saqlanganlarga yozamiz,
        shunda guruh a'zolari buyruq va javobni ko'rmaydi."""
        if self.in_saved(ev):
            await ev.message.edit(text, parse_mode="html", link_preview=False)
        else:
            try:
                await ev.message.delete()
            except RPCError:
                pass
            await self.notify(text)

    async def cmd_help(self, ev, arg):
        await self.answer(ev, HELP)

    async def cmd_status(self, ev, arg):
        a, d, k, sh = self.s["away"], self.s["digest"], self.s["keywords"], self.s["share"]
        mode = self.state.get("away_mode", a["mode"])
        sent = self.state.get("share_count", {}).get(self.now().date().isoformat(), 0)
        on = lambda x: "✅" if x["enabled"] else "⛔️"
        await self.answer(ev, (
            "<b>Userbot holati</b>\n"
            f"{on(self.s['translate'])} Tarjima\n"
            f"{on(self.s['voice'])} Ovoz → matn ({'faqat shaxsiy chatlar' if self.s['voice']['private_only'] else 'hamma chatlar'})\n"
            f"{on(d)} Kechki xulosa: {d['hour']}:00, {len(d['chats'])} ta guruh\n"
            f"{on(k)} Kalit so'zlar: {html.escape(', '.join(k['words']) or '—')}\n"
            f"{on(a)} Avto-javob: {mode} (ish vaqti {a['work_start']}:00–{a['work_end']}:00)\n"
            f"{on(sh)} Ulashish: {len(sh['targets'])} ta guruh, bugun {sent}/{sh['daily_limit']}"
        ))

    # 1) Tarjima
    async def cmd_translate(self, ev, arg):
        if not self.s["translate"]["enabled"]:
            return
        lang, text = pick_target_lang(arg)
        reply = await ev.message.get_reply_message()
        if not text and reply:
            text = reply.raw_text
        if not text.strip():
            return await self.answer(ev, "Tarjima uchun matn yozing: <code>.t salom</code> yoki xabarga javoban <code>.t</code>.")
        target = {"en": "Target: English.", "uz": "Target: Uzbek (Latin).", "ru": "Target: Russian."}.get(lang or "", "")
        out = await self.llm.chat(TRANSLATE_SYS, (target + "\n\n" if target else "") + clip(text, 3500))
        # Tarjima xabarning o'zi bo'ladi: siz yozgan .t xabari tarjimaga almashadi (guruhda ham).
        await ev.message.edit(clip(out, 4096), link_preview=False)

    # 2) Ovoz → matn (buyruq bilan)
    async def cmd_voice(self, ev, arg):
        reply = await ev.message.get_reply_message()
        if not reply or not (reply.voice or reply.video_note or reply.audio):
            return await self.answer(ev, "Ovozli xabarga javoban <code>.v</code> yozing.")
        text = await self.transcribe(reply)
        await self.answer(ev, f"🎙 {html.escape(text) or '<i>(ovozda gap topilmadi)</i>'}")

    async def transcribe(self, msg) -> str:
        limit = int(self.s["voice"]["max_seconds"])
        dur = getattr(msg.file, "duration", None) or 0
        if dur and dur > limit:
            raise LLMError(f"Ovoz {dur} soniya, ko'pi bilan {limit} soniyagacha matnga aylantiriladi")
        data = await self.client.download_media(msg, file=bytes)
        return await self.llm.transcribe(data, "voice.mp4" if msg.video_note else "voice.ogg")

    # 3) Kechki xulosa
    async def cmd_digest(self, ev, arg):
        await self.answer(ev, "⏳ Xulosa tayyorlanmoqda…")
        await self.send_digest(manual=True)

    async def digest_loop(self):
        while True:
            try:
                d = self.s["digest"]
                now = self.now()
                if d["enabled"] and d["chats"] and now.hour == int(d["hour"]) and self.state.get("digest_day") != now.date().isoformat():
                    self.state.set("digest_day", now.date().isoformat())
                    await self.send_digest()
            except Exception:
                log.exception("xulosa xatosi")
            await asyncio.sleep(60)

    async def send_digest(self, manual: bool = False):
        d = self.s["digest"]
        if not d["chats"]:
            return await self.notify("Xulosa uchun guruh tanlanmagan. config.json → digest.chats ga guruhlarni yozing.")
        since_map = self.state.get("digest_since", {})
        parts = []
        for ref in d["chats"]:
            key = str(ref)
            since = datetime.fromisoformat(since_map[key]) if key in since_map else self.now() - timedelta(hours=24)
            try:
                entity = await self.client.get_entity(ref)
                rows = []
                async for m in self.client.iter_messages(entity, limit=int(d["max_messages"]), offset_date=since, reverse=True):
                    if m.raw_text:
                        rows.append((utils.get_display_name(await m.get_sender()) if m.sender_id else "?", m.raw_text))
                title = html.escape(utils.get_display_name(entity))
                if not rows:
                    parts.append(f"<b>{title}</b>\nYangi xabar yo'q.")
                else:
                    summary = await self.llm.chat(DIGEST_SYS, digest_transcript(rows), max_tokens=900)
                    parts.append(f"<b>{title}</b> · {len(rows)} ta xabar\n{html.escape(summary)}")
                since_map[key] = self.now().isoformat()
            except (LLMError, RPCError, ValueError) as e:
                parts.append(f"<b>{html.escape(key)}</b>\n⚠️ {html.escape(str(e))}")
        self.state.set("digest_since", since_map)
        head = "📰 <b>Kechki xulosa</b>" if not manual else "📰 <b>Xulosa</b>"
        text = head + "\n\n" + "\n\n".join(parts)
        for i in range(0, len(text), 4000):
            await self.notify(text[i:i + 4000])

    # 5) Avto-javob (buyruq)
    async def cmd_away(self, ev, arg):
        a = self.s["away"]
        sub, _, rest = arg.partition(" ")
        sub = sub.lower()
        if sub in ("on", "off", "auto"):
            self.state.set("away_mode", sub)
            label = {"on": "doim yoqilgan", "off": "o'chirilgan", "auto": f"faqat {a['work_end']}:00–{a['work_start']}:00 oralig'ida"}[sub]
            return await self.answer(ev, f"Avto-javob: {label}.")
        if sub == "text" and rest.strip():
            self.state.set("away_text", rest.strip())
            return await self.answer(ev, "Avto-javob matni yangilandi:\n\n" + html.escape(rest.strip()))
        mode = self.state.get("away_mode", a["mode"])
        await self.answer(ev, f"Avto-javob rejimi: <b>{mode}</b>\nMatn: {html.escape(self.state.get('away_text', a['text']))}\n\n"
                              "<code>.away on</code> · <code>.away off</code> · <code>.away auto</code> · <code>.away text …</code>")

    # 6) Kanal postini ulashish
    async def cmd_share(self, ev, arg):
        sh = self.s["share"]
        if not sh["enabled"]:
            return
        post = None
        m = POST_LINK.search(arg)
        if m:
            peer = int("-100" + m.group(1)) if m.group(1) else m.group(2)
            post = await self.client.get_messages(peer, ids=int(m.group(3)))
        else:
            post = await ev.message.get_reply_message()
        if not post:
            return await self.answer(ev, "Post havolasini yozing (<code>.share https://t.me/kanal/123</code>) yoki postga javoban <code>.share</code>.")
        day = self.now().date().isoformat()
        counts = self.state.get("share_count", {})
        ok, why = share_allowed(sh["targets"], int(sh["max_targets"]), counts.get(day, 0), int(sh["daily_limit"]))
        if not ok:
            return await self.answer(ev, "⚠️ " + why)
        if not self.in_saved(ev):
            try:
                await ev.message.delete()
            except RPCError:
                pass
        status = await self.client.send_message("me", f"📤 Ulashish boshlandi: {len(sh['targets'])} ta guruh…")
        done, failed = [], []
        lo, hi = sh["delay_seconds"]
        for i, target in enumerate(sh["targets"]):
            if i:
                await asyncio.sleep(random.uniform(float(lo), float(hi)))   # guruhlar orasida tanaffus: spamga o'xshamasin
            try:
                await self.client.forward_messages(target, post)
                done.append(str(target))
                counts[day] = counts.get(day, 0) + 1
                self.state.set("share_count", {day: counts[day]})
            except FloodWaitError as e:
                failed.append(f"{target}: Telegram {e.seconds} s kutishni so'radi, to'xtatildi")
                break
            except (RPCError, ValueError) as e:
                failed.append(f"{target}: {e.__class__.__name__}")
        text = f"📤 <b>Ulashildi: {len(done)}/{len(sh['targets'])}</b>"
        if failed:
            text += "\n" + "\n".join("⚠️ " + html.escape(f) for f in failed)
        await status.edit(text, parse_mode="html")

    # ───────────── kiruvchi xabarlar ─────────────
    async def on_outgoing(self, ev):
        if ev.is_private:
            self.my_out[ev.chat_id] = self.now()

    async def on_incoming(self, ev):
        try:
            if ev.is_private:
                await self.voice_auto(ev)
                await self.away_auto(ev)
            else:
                await self.keyword_alert(ev)
                if not self.s["voice"]["private_only"]:
                    await self.voice_auto(ev)
        except LLMError as e:
            log.warning("AI: %s", e)
        except Exception:
            log.exception("kiruvchi xabar xatosi")

    # 2) Ovoz → matn (avtomatik)
    async def voice_auto(self, ev):
        msg = ev.message
        if not self.s["voice"]["enabled"] or not (msg.voice or msg.video_note):
            return
        sender = await ev.get_sender()
        if getattr(sender, "bot", False) or ev.chat_id == self.me.id:
            return
        text = await self.transcribe(msg)
        who = html.escape(utils.get_display_name(sender) if sender else "?")
        where = "" if ev.is_private else f" · {html.escape(utils.get_display_name(await ev.get_chat()))}"
        await self.notify(f"🎙 <b>{who}</b>{where}\n{html.escape(text) or '<i>(ovozda gap topilmadi)</i>'}")

    # 4) Kalit so'z ogohlantirishi
    async def keyword_alert(self, ev):
        k = self.s["keywords"]
        if not k["enabled"] or not ev.raw_text:
            return
        chat = await ev.get_chat()
        uname = getattr(chat, "username", None)
        ignore = {str(x).lower().lstrip("@") for x in k["ignore_chats"]}
        if str(ev.chat_id) in ignore or (uname and uname.lower() in ignore):
            return
        hits = keyword_hits(ev.raw_text, k["words"])
        if not hits:
            return
        now = self.now()
        key = (ev.chat_id, hits[0].lower())
        if key in self.kw_seen and now - self.kw_seen[key] < timedelta(minutes=float(k["cooldown_minutes"])):
            return
        self.kw_seen[key] = now
        sender = await ev.get_sender()
        link = message_link(ev.chat_id, uname, ev.id)
        text = (f"🔔 <b>{html.escape(', '.join(hits))}</b> tilga olindi\n"
                f"{html.escape(utils.get_display_name(chat))} · {html.escape(utils.get_display_name(sender) if sender else '?')}\n\n"
                f"{html.escape(clip(ev.raw_text, 700))}")
        if link:
            text += f'\n\n<a href="{link}">Xabarni ochish</a>'
        await self.notify(text)

    # 5) Avto-javob (avtomatik)
    async def away_auto(self, ev):
        a = self.s["away"]
        if not a["enabled"]:
            return
        sender = await ev.get_sender()
        if not sender or getattr(sender, "bot", False) or getattr(sender, "is_self", False) or getattr(sender, "support", False):
            return
        if a["contacts_only"] and not getattr(sender, "contact", False):
            return
        replied = self.state.get("away_replied", {})
        last = replied.get(str(sender.id))
        now = self.now()
        if not away_should_reply(self.state.get("away_mode", a["mode"]), now, int(a["work_start"]), int(a["work_end"]),
                                 datetime.fromisoformat(last) if last else None, float(a["repeat_hours"]),
                                 self.my_out.get(ev.chat_id)):
            return
        await ev.respond(self.state.get("away_text", a["text"]))
        replied[str(sender.id)] = now.isoformat()
        cutoff = now - timedelta(days=3)
        self.state.set("away_replied", {k: v for k, v in replied.items() if datetime.fromisoformat(v) > cutoff})
