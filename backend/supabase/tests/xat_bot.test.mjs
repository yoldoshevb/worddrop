// tg-bot: yangi foydalanuvchi va xat javobi xabari, bepul Pro holati va to'lov. Telegram ham, baza ham soxta.
// node backend/supabase/tests/xat_bot.test.mjs
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { fileURLToPath, pathToFileURL } from "node:url";
const F = path.join(path.dirname(fileURLToPath(import.meta.url)), "../functions"), D = fs.mkdtempSync(path.join(os.tmpdir(), "xatbot-"));
fs.cpSync(F, D, { recursive: true });
for (const f of fs.readdirSync(D, { recursive: true })) if (/\.ts$/.test(f)) { const p = path.join(D, f); fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/^import .* from "(npm|jsr|https):[^"]*";?$/gm, (l) => { const n = l.match(/import\s+(.*?)\s+from/)[1]; return n.includes("createClient") ? "const createClient=()=>globalThis.DB;" : n.startsWith("{") ? `const ${n.replace(/ as /g, ":").replace(/type \w+,?/g, "")}=globalThis.ANY;` : n.startsWith("*") ? `const ${n.slice(5)}=globalThis.ANY;` : `const ${n}=globalThis.ANY;`; })); }
globalThis.ANY = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : ANY), apply: () => ANY, construct: () => ANY });
let handler; globalThis.Deno = { env: { get: (k) => (k === "TELEGRAM_BOT_TOKEN" ? "x" : k.startsWith("SUPABASE") ? "https://soxta" : "") }, serve: (h) => { handler = h; } };
const FREE = "2027-01-14T18:59:59+00:00", UID = "00000000-0000-0000-0000-000000000002";
let S; const reset = () => { S = { pro: null, free: FREE, fresh: [], replies: [], calls: [], sent: [], up: [], fail: false }; };
const kv = { cron_secret: "sir", webhook_ok: true, bot_cfg: { digest: false, promo: false }, webhook_secret: "w" };
function table(n) { let key = null, one = false; const q = new Proxy({}, { get(_, k) {
  if (k === "then") { let data = one ? null : []; if (n === "wd_tg_kv") data = one ? { val: kv[key] ?? null } : []; if (n === "wd_pro") data = one ? S.pro : []; return (r) => r({ data, error: null, count: 0 }); }
  return (...a) => { if (k === "eq" && a[0] === "key") key = a[1]; if (k === "maybeSingle" || k === "single") one = true; if (k === "upsert" && n === "wd_pro") S.up.push(a[0]); return q; }; } }); return q; }
globalThis.DB = { from: table, auth: { getUser: async () => ({ data: { user: { id: UID, email: "a@b.c" } } }), admin: { getUserById: async () => ({ data: { user: { id: UID } } }) } }, storage: ANY,
  rpc: async (n, a) => { S.calls.push([n, a]); return { data: n === "wd_tg_admin_chats" ? [{ chat_id: 1 }] : n === "wd_xat_new_claim" ? S.fresh.splice(0) : n === "wd_xat_reply_claim" ? S.replies.splice(0) : n === "wd_pro_free_until" ? S.free : n === "wd_is_pro" ? !!S.free : null, error: null }; } };
globalThis.fetch = async (u, o) => { const b = o?.body ? JSON.parse(o.body) : {}; if (String(u).includes("api.telegram.org")) { const m = String(u).split("/").pop(); if (m === "sendMessage") S.sent.push(b); return new Response(JSON.stringify(m === "sendMessage" && S.fail ? { ok: false, description: "xato" } : { ok: true, result: m === "createInvoiceLink" ? "https://t.me/$x" : { id: 5, username: "B", message_id: 1 } })); } return new Response("{}"); };
reset(); await import(pathToFileURL(path.join(D, "tg-bot/index.ts")));
const post = async (b, h = {}) => (await handler(new Request("https://f", { method: "POST", headers: { "Content-Type": "application/json", authorization: "Bearer t", ...h }, body: JSON.stringify(b) }))).json().catch(() => null);
const cron = () => post({ action: "cron" }, { "x-cron-secret": "sir" });
let bad = 0; const t = (ok, n) => { if (!ok) bad++; console.log((ok ? "ok   " : "XATO ") + n); };
const P = { user_id: UID, name: "Lola <b>", google: true, joined: "2026-12-31T09:20:00+00:00" };
S.fresh = [P]; let r = await cron();
t(r?.xat_new === 1 && S.sent.length === 1 && S.sent[0].chat_id === 1, "yangi odam haqida bitta xabar, faqat adminga");
t(S.sent[0].text === "<b>Yangi foydalanuvchi, Telegrami ulanmagan</b>\n\nLola &lt;b&gt;\nGoogle orqali, 31-dekabr 14:20 da ro'yxatdan o'tdi.", "matni: ism, yo'l, Toshkent vaqti");
t(S.sent[0].reply_markup.inline_keyboard[0][0].web_app.url === "https://bookshelf.worddrop.uz/?xat=" + UID, "tugma xat yozish joyini ochadi");
r = await cron(); t(S.sent.length === 1, "ikkinchi aylanishda takror yo'q");
reset(); S.fail = true; S.fresh = [P]; await cron(); t(S.calls.some(([n, a]) => n === "wd_xat_release" && a.p_user === UID && !a.p_ids), "Telegram qabul qilmasa navbatga qaytadi");
reset(); S.replies = [{ user_id: UID, name: "Lola", ids: [3, 4], body: "@lola_misol" }]; await cron(); t(S.sent[0]?.text === "<b>Lola</b> xatingizga javob yozdi:\n\n@lola_misol", "javob haqida xabar");
reset(); r = await post({ action: "pro_status" }); t(r.pro && r.free && Date.parse(r.until) === Date.parse(FREE) && r.plan === null, "holat: bepul muddat");
S.pro = { until: "2027-05-01T00:00:00Z", plan: "y1" }; r = await post({ action: "pro_status" }); t(r.pro && !r.free && r.until === "2027-05-01T00:00:00Z", "holat: to'langan Pro o'zi ko'rinadi");
S.free = null; S.pro = { until: "2026-01-01T00:00:00Z", plan: "m1" }; r = await post({ action: "pro_status" }); t(!r.pro && !r.free, "holat: muddat tugagan");
reset(); const pay = (plan, x) => handler(new Request("https://f", { method: "POST", headers: { "x-telegram-bot-api-secret-token": "w" }, body: JSON.stringify({ update_id: 1, message: { message_id: 1, date: 1, chat: { id: 7, type: "private" }, from: { id: 7, first_name: "L" }, successful_payment: { invoice_payload: `pro:${plan}:${UID}`, currency: "XTR", total_amount: 399, telegram_payment_charge_id: "c", ...x } } }) }));
const D1 = 86400_000; await pay("m3"); t(S.up[0] && Date.parse(S.up[0].until) === Date.parse(FREE) + 90 * D1, "bepul muddatda to'langan 90 kun 14-yanvardan keyin boshlanadi");
reset(); await pay("m1", { subscription_expiration_date: Math.floor(Date.now() / 1000) + 30 * 86400, is_recurring: true, is_first_recurring: true });
t(S.up[0] && Date.parse(S.up[0].until) === Date.parse(FREE) + 30 * D1 || Date.parse(FREE) < Date.now(), "oylik obuna ham shunday");
fs.rmSync(D, { recursive: true, force: true }); process.exit(bad ? 1 : 0);
