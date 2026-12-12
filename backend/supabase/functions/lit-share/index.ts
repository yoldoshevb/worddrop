// lit-share — «Adabiyot» iqtibos rasmi: Drop AI botga yuborish va Telegram hikoyasi/yuklab olish uchun ochiq havola.
// So'rov: multipart/form-data, Authorization: foydalanuvchi JWT.
//   action=send   file(PNG), title, author → rasm foydalanuvchining Telegram chatiga (sendDocument, to'liq sifat)
//   action=upload file(PNG|JPEG)          → quote-cards papkasiga joylab, ochiq URL qaytaradi
//                                           (Telegram hikoyasi — shareToStory, Mini App ichida yuklab olish — downloadFile)
// Telegram ulanmagan bo'lsa: bir martalik kod va botni ochish havolasi qaytadi (tg-bot /start <kod>).
// deno-lint-ignore-file no-explicit-any
import { createClient } from "npm:@supabase/supabase-js@2";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const BOT = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
const BOT_NAME = Deno.env.get("TELEGRAM_BOT_USERNAME") || "WordDropUzBot";
const BUCKET = "quote-cards";
const MAX = 8 * 1048576;          // 8 MB
const DAILY_SEND = 40, DAILY_UPLOAD = 60;
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const J = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const mem = new Map<string, number>();

async function who(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok || tok.startsWith("sb_") || tok.split(".").length !== 3) return null;
  try { const { data } = await SB.auth.getUser(tok); return data?.user ?? null; } catch { return null; }
}
async function take(key: string, lim: number) {
  const r = await SB.rpc("sat_ai_take", { p_k: key, p_lim: lim });
  if (!r.error) return r.data as number;
  const day = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10), k = day + key, n = (mem.get(k) || 0) + 1;
  if (n > lim) return -1; mem.set(k, n); return n;
}
async function chatOf(uid: string) {
  const { data } = await SB.from("wd_tg_chats").select("chat_id,active").eq("user_id", uid).order("last_seen", { ascending: false }).limit(1).maybeSingle();
  return data && data.active !== false ? data.chat_id : null;
}
async function linkCode(uid: string) {
  const a = new Uint8Array(12); crypto.getRandomValues(a);
  const code = "lq" + [...a].map((x) => x.toString(16).padStart(2, "0")).join("");
  await SB.from("wd_tg_codes").insert({ code, user_id: uid });
  return `https://t.me/${BOT_NAME}?start=${code}`;
}
// PNG / JPEG ekanini faylning o'zidan tekshiramiz
function sniff(b: Uint8Array) {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { mime: "image/png", ext: "png" };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return J({ error: "POST" }, 405);
  let form: FormData; try { form = await req.formData(); } catch { return J({ error: "bad_form" }, 400); }
  const action = String(form.get("action") || "");
  if (action !== "send" && action !== "upload") return J({ error: "unknown_action" }, 400);
  const user = await who(req);
  if (!user) return J({ error: "auth", msg: "Buning uchun hisobingizga kiring." }, 401);
  const file = form.get("file");
  if (!(file instanceof File)) return J({ error: "bad_request" }, 400);
  if (file.size > MAX) return J({ error: "too_big", msg: "Rasm juda katta." }, 413);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const t = sniff(bytes);
  if (!t) return J({ error: "bad_type" }, 400);

  if (action === "upload") {
    if (await take("lq-up:" + user.id, DAILY_UPLOAD) < 0) return J({ error: "limit", msg: "Bugungi chegara tugadi. Ertaga yana urinib ko'ring." }, 429);
    const path = `${new Date().toISOString().slice(0, 10)}/${user.id}-${crypto.randomUUID().slice(0, 8)}.${t.ext}`;
    const { error } = await SB.storage.from(BUCKET).upload(path, bytes, { contentType: t.mime, upsert: false, cacheControl: "604800" });
    if (error) { console.log("[upload]", error.message); return J({ error: "storage", msg: "Rasmni joylab bo'lmadi. Qayta urinib ko'ring." }, 502); }
    return J({ ok: true, url: SB.storage.from(BUCKET).getPublicUrl(path).data.publicUrl });
  }

  // action=send
  if (!BOT) return J({ error: "bot", msg: "Bot hozir sozlanmagan." }, 503);
  const chat = await chatOf(user.id);
  if (!chat) return J({ error: "not_linked", link: await linkCode(user.id), msg: "Avval Telegram'ni ulang: botni ochib «Start» ni bosing, so'ng qayta yuboring." }, 409);
  if (await take("lq-tg:" + user.id, DAILY_SEND) < 0) return J({ error: "limit", msg: `Bugun ${DAILY_SEND} ta rasm yuborildi. Ertaga yana yuborish mumkin.` }, 429);
  const title = String(form.get("title") || "").slice(0, 120), author = String(form.get("author") || "").slice(0, 80);
  const base = [author, title].filter(Boolean).join(" — ") || "Quote";
  const name = (base.replace(/[^\p{L}\p{N} _-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 60) || "quote") + "." + t.ext;
  const fd = new FormData();
  fd.append("chat_id", String(chat));
  fd.append("caption", `❝ <b>${esc(title || "Iqtibos")}</b>${author ? "\n" + esc(author) : ""}\nIqtibos rasmi · to'liq sifatda`);
  fd.append("parse_mode", "HTML");
  fd.append("document", new File([bytes], name, { type: t.mime }));
  const r = await fetch(`https://api.telegram.org/bot${BOT}/sendDocument`, { method: "POST", body: fd });
  const j = await r.json().catch(() => ({ ok: false }));
  if (!j.ok) {
    if (j.error_code === 403) return J({ error: "not_linked", link: await linkCode(user.id), msg: "Bot bloklangan yoki o'chirilgan. Botni qayta ochib «Start» ni bosing." }, 409);
    console.log("[send]", j.error_code, j.description);
    return J({ error: "tg", msg: "Telegram rasmni qabul qilmadi. Birozdan keyin qayta urinib ko'ring." }, 502);
  }
  return J({ ok: true, name });
});
