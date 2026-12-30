// Supabase Edge Function: lit-sovga. Bookshelf haftalik sovrinlarining admin paneli shu yerga murojaat qiladi.
// Har so'rovda hisob va adminligi serverda tekshiriladi (wd_uid_is_admin). Yagona istisno: action "xabar", uni faqat pg_cron o'z siri bilan chaqiradi.
// Sirlar: TELEGRAM_BOT_TOKEN. JWT'siz joylanadi (--no-verify-jwt), tekshiruv shu yerda.
import { createClient } from "npm:@supabase/supabase-js@2";
import { type Javob, sovga, UUID } from "./asos.ts";

const BOT = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

async function tg(method: string, body: Record<string, unknown> = {}): Promise<Javob> {
  if (!BOT) return { ok: false, description: "token yo'q" };
  try {
    const r = await fetch(`https://api.telegram.org/bot${BOT}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(25_000) });
    const j = await r.json(); return j.ok === true ? j : r.status >= 500 || j.ok !== false ? { ok: null } : j;
  } catch { return { ok: null }; }   // xato matnida bot manzili bo'lishi mumkin, tashqariga chiqarilmaydi
}
async function rpc(fn: string, args: Record<string, unknown>) { const { data, error } = await db.rpc(fn, args); if (error) throw new Error(fn + ": " + error.message); return data; }
const S = sovga({
  tg, rpc, hozir: () => Date.now(),
  golib: async (id) => { const { data, error } = await db.from("wd_lit_win").select("id,holat,tg,gift_id,stars,claimed_at").eq("id", id).maybeSingle(); if (error) throw error; return data; },
  rasm: {
    bor: async (g) => { const { data } = await db.from("wd_lit_gift").select("gift_id").eq("gift_id", g).maybeSingle(); return !!data; },
    yoz: async (r) => { const { error } = await db.from("wd_lit_gift").upsert(r); if (error) throw error; },
  },
  fayl: async (p) => { const r = await fetch(`https://api.telegram.org/file/bot${BOT}/${p}`, { signal: AbortSignal.timeout(20_000) }); if (!r.ok) throw new Error("fayl"); return new Uint8Array(await r.arrayBuffer()); },
});
const kv = async (key: string) => (await db.from("wd_tg_kv").select("val").eq("key", key).maybeSingle()).data?.val;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "POST" }, 405);
  try {
    const b = await req.json().catch(() => ({})), a = String(b.action || "");
    if (a === "xabar") {   // hafta yopildi: adminga eslatma
      const sir = await kv("cron_secret"); if (!sir || req.headers.get("x-cron-secret") !== sir) return json({ error: "forbidden" }, 403);
      const { data } = await db.rpc("wd_tg_admin_chats");
      for (const c of (data ?? []).map((x: any) => Number(x?.chat_id ?? x)).filter(Boolean)) {
        await tg("sendMessage", { chat_id: c, text: "Bookshelf: haftaning g'oliblari aniqlandi. Sovg'alar siz tasdiqlaguningizcha yuborilmaydi.", reply_markup: { inline_keyboard: [[{ text: "Ko'rib chiqish", url: "https://bookshelf.worddrop.uz/#boshqaruv" }]] } });
      }
      return json({ ok: true });
    }
    const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await db.auth.getUser(jwt); const uid = u?.user?.id;
    if (!uid || u.user!.is_anonymous) return json({ ok: false, h: "kirish" }, 401);
    if (await rpc("wd_uid_is_admin", { uid }) !== true) return json({ ok: false, h: "admin" }, 403);
    const id = String(b.id || ""); if (["yubor", "tekshir", "almash"].includes(a) && !UUID.test(id)) return json({ ok: false, h: "yoq" }, 400);
    if (a === "holat") return json(await S.holat());
    if (a === "rasm") return json(await S.rasm(b.g));
    if (a === "saqla") return json(await S.saqla(uid, b));
    if (a === "yubor") return json(await S.yubor(uid, id));
    if (a === "tekshir") return json(await S.tekshir(id));
    if (a === "almash") return json(await S.almash(uid, id, b.g));
    if (a === "toldir") return json(await S.toldir(uid, b.stars));
    return json({ ok: false, h: "amal" }, 400);
  } catch (e) { console.error("[lit-sovga]", e instanceof Error ? e.message : "xato"); return json({ ok: false, h: "server" }, 500); }
});
