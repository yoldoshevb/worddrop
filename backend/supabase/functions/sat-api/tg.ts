// Daftar → Drop AI bot: yozuvning PNG / PDF / HTML faylini foydalanuvchining Telegram chatiga yuborish.
// So'rov: multipart/form-data — action=tg-send, kind=png|pdf|html, title, file. Kirgan foydalanuvchi shart.
// Telegram hali ulanmagan bo'lsa: bir martalik kod yaratiladi va «botni ochish» havolasi qaytadi —
// foydalanuvchi botda Start bossa hisob ulanadi (tg-bot /start <kod> oqimi), so'ng yana yuboradi.
// action=tg-status (JSON) — ulanganmi, tekshirish.
// deno-lint-ignore-file no-explicit-any
const BOT = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
const BOT_NAME = Deno.env.get("TELEGRAM_BOT_USERNAME") || "WordDropUzBot";
const MAX = 20 * 1048576;                  // 20 MB — Telegram 50 MB gacha oladi, bizga yetarli
const DAILY = 40;                          // kuniga yuborish chegarasi (spamga qarshi)
const TYPES: Record<string, { mime: string; ext: string; label: string }> = {
  png: { mime: "image/png", ext: "png", label: "PNG rasm" },
  pdf: { mime: "application/pdf", ext: "pdf", label: "PDF" },
  html: { mime: "text/html", ext: "html", label: "interaktiv HTML (internetsiz ochiladi)" },
};
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function chatOf(SB: any, uid: string) {
  const { data } = await SB.from("wd_tg_chats").select("chat_id,active").eq("user_id", uid).order("last_seen", { ascending: false }).limit(1).maybeSingle();
  return data && data.active !== false ? data.chat_id : null;
}
async function linkCode(SB: any, uid: string) {
  const a = new Uint8Array(12); crypto.getRandomValues(a);
  const code = "sat" + [...a].map((x) => x.toString(16).padStart(2, "0")).join("");   // 27 belgi, botdagi /start <kod> ga mos
  await SB.from("wd_tg_codes").insert({ code, user_id: uid });
  return `https://t.me/${BOT_NAME}?start=${code}`;
}

export async function tgStatus(SB: any, user: any, json: (b: unknown, s?: number) => Response) {
  if (!user) return json({ error: "auth", msg: "Telegram'ga yuborish uchun hisobingizga kiring." }, 401);
  const chat = await chatOf(SB, user.id);
  return json(chat ? { linked: true } : { linked: false, link: await linkCode(SB, user.id) });
}

export async function tgSend(SB: any, user: any, form: FormData, json: (b: unknown, s?: number) => Response, take: (k: string, l: number) => Promise<number>) {
  if (!user) return json({ error: "auth", msg: "Telegram'ga yuborish uchun hisobingizga kiring." }, 401);
  if (!BOT) return json({ error: "bot", msg: "Bot hozir sozlanmagan." }, 503);
  const kind = String(form.get("kind") || ""), t = TYPES[kind];
  const file = form.get("file");
  if (!t || !(file instanceof File)) return json({ error: "bad_request" }, 400);
  if (file.size > MAX) return json({ error: "too_big", msg: "Fayl juda katta (20 MB dan ortiq)." }, 413);
  const chat = await chatOf(SB, user.id);
  if (!chat) return json({ error: "not_linked", link: await linkCode(SB, user.id), msg: "Avval Telegram'ni ulang: botni ochib «Start» ni bosing, so'ng qayta yuboring." }, 409);
  const n = await take("tg:" + user.id, DAILY);
  if (n < 0) return json({ error: "limit", msg: `Bugun ${DAILY} ta fayl yuborildi. Ertaga yana yuborish mumkin.` }, 429);

  const title = String(form.get("title") || "Daftar yozuvi").slice(0, 120);
  const name = (title.replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 60) || "daftar") + "." + t.ext;
  const note = String(form.get("note") || "");
  const caption = `<b>${esc(title)}</b>\n${t.label} · SATScholar Daftar${note ? "\n" + esc(note.slice(0, 300)) : ""}`;
  const fd = new FormData();
  fd.append("chat_id", String(chat));
  fd.append("caption", caption);
  fd.append("parse_mode", "HTML");
  fd.append("document", new File([await file.arrayBuffer()], name, { type: t.mime }));
  const id = String(form.get("id") || "");
  if (/^[0-9a-f-]{36}$/i.test(id)) fd.append("reply_markup", JSON.stringify({ inline_keyboard: [[{ text: "Daftarda ochish", url: `https://sat.worddrop.uz/daftar/?n=${id}` }]] }));
  const r = await fetch(`https://api.telegram.org/bot${BOT}/sendDocument`, { method: "POST", body: fd });
  const j = await r.json().catch(() => ({ ok: false }));
  if (!j.ok) {
    // foydalanuvchi botni bloklagan bo'lsa — qayta ulash havolasi
    if (j.error_code === 403) return json({ error: "not_linked", link: await linkCode(SB, user.id), msg: "Bot bloklangan yoki o'chirilgan. Botni qayta ochib «Start» ni bosing." }, 409);
    console.log("[tg-send]", j.error_code, j.description);
    return json({ error: "tg", msg: "Telegram faylni qabul qilmadi. Birozdan keyin qayta urinib ko'ring." }, 502);
  }
  return json({ ok: true, name });
}
