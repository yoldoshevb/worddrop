"""Telegram'ga bog'liq bo'lmagan sof mantiq: buyruqlar, kalit so'zlar, ish vaqti, havolalar.
Bu yerdagi funksiyalar tests/ ichida sinovdan o'tadi."""
from __future__ import annotations

import re
from datetime import datetime, timedelta

CMD_RE = re.compile(r"^\.([a-z]+)(?:[ \t]+([\s\S]*))?$", re.IGNORECASE)


def parse_command(text: str | None) -> tuple[str, str] | None:
    """".t salom" -> ("t", "salom"); buyruq bo'lmasa None."""
    if not text:
        return None
    m = CMD_RE.match(text.strip())
    if not m:
        return None
    return m.group(1).lower(), (m.group(2) or "").strip()


def clip(s: str | None, n: int) -> str:
    s = (s or "").strip()
    return s if len(s) <= n else s[: n - 1].rstrip() + "…"


def keyword_hits(text: str | None, words: list[str]) -> list[str]:
    """Matnda butun so'z sifatida uchragan kalit so'zlar (katta-kichik harf farqsiz).
    "WordDrop'da", "#worddrop" kabilar ham topiladi, "worddropper" esa yo'q."""
    if not text:
        return []
    hits = []
    for w in words:
        w = w.strip()
        if not w:
            continue
        if re.search(r"(?<![\w])" + re.escape(w) + r"(?![\w])", text, re.IGNORECASE):
            hits.append(w)
    return hits


def in_work_hours(now: datetime, start: int, end: int) -> bool:
    """Ish vaqtimi? start=9, end=21 -> 09:00–20:59. start>end bo'lsa tun bo'yi (masalan 22–6)."""
    h = now.hour
    if start == end:
        return True
    if start < end:
        return start <= h < end
    return h >= start or h < end


def away_should_reply(
    mode: str,
    now: datetime,
    work_start: int,
    work_end: int,
    last_reply: datetime | None,
    repeat_hours: float,
    my_last_out: datetime | None,
    quiet_minutes: float = 15,
) -> bool:
    """Avto-javob yuborilsinmi?
    mode: "on" — doim, "off" — hech qachon, "auto" — faqat ish vaqtidan tashqari.
    Shu odamga yaqinda javob ketgan bo'lsa yoki egasi o'zi shu chatda yaqinda yozgan bo'lsa — yo'q."""
    if mode == "off":
        return False
    if mode == "auto" and in_work_hours(now, work_start, work_end):
        return False
    if my_last_out and now - my_last_out < timedelta(minutes=quiet_minutes):
        return False
    if last_reply and now - last_reply < timedelta(hours=repeat_hours):
        return False
    return True


def message_link(chat_id: int, username: str | None, msg_id: int) -> str | None:
    """Guruh yoki kanal xabariga havola. Shaxsiy chatlarga havola yo'q."""
    if username:
        return f"https://t.me/{username}/{msg_id}"
    s = str(chat_id)
    if s.startswith("-100"):
        return f"https://t.me/c/{s[4:]}/{msg_id}"
    return None


def share_allowed(targets: list, max_targets: int, sent_today: int, daily_limit: int) -> tuple[bool, str]:
    """Ulashishdan oldin tekshiruv: manzillar soni va kunlik limit."""
    if not targets:
        return False, "Ulashish ro'yxati bo'sh. config.json → share.targets ga guruhlarni yozing."
    if len(targets) > max_targets:
        return False, f"Ro'yxatda {len(targets)} ta guruh bor, ko'pi bilan {max_targets} ta bo'lishi mumkin."
    if sent_today + len(targets) > daily_limit:
        left = max(0, daily_limit - sent_today)
        return False, f"Bugungi limit: {daily_limit} ta yuborish, {left} tasi qoldi. Ertaga qayta urinib ko'ring."
    return True, ""


def pick_target_lang(arg: str) -> tuple[str | None, str]:
    """".t en matn" / ".t uz matn" -> ("en", "matn"); til ko'rsatilmasa (None, butun matn)."""
    parts = arg.split(maxsplit=1)
    if parts and parts[0].lower() in ("en", "uz", "ru"):
        return parts[0].lower(), (parts[1] if len(parts) > 1 else "")
    return None, arg


def digest_transcript(rows: list[tuple[str, str]], limit_chars: int = 12000) -> str:
    """[(ism, matn), ...] -> AI uchun matn. Eng yangi xabarlar saqlanadi, eskilari kesiladi."""
    lines = [f"{clip(name, 40)}: {clip(text, 500)}" for name, text in rows if text and text.strip()]
    out: list[str] = []
    total = 0
    for line in reversed(lines):
        if total + len(line) + 1 > limit_chars:
            break
        out.append(line)
        total += len(line) + 1
    return "\n".join(reversed(out))
