// lit-sorov — Bookshelf: kitobxon qaysi kitobni xohlashini o'z so'zi bilan yozadi, AI undan haqiqiy asarni topadi.
// POST {q}  (Authorization: foydalanuvchi JWT). Matn hech qayerda saqlanmaydi, ro'yxatga faqat topilgan asar tushadi.
// Sirlar: GROQ_API_KEY, GEMINI_API_KEY (boshqa funksiyalarniki bilan bir xil). JWT'siz joylanadi, tekshiruv shu yerda.
import { llmFetch } from "../_shared/llm.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { buyruq, oqi, sorov, tahlil, tozala } from "./asos.ts";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const J = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
async function rpc(fn: string, args: Record<string, unknown>) { const { data, error } = await sb.rpc(fn, args); if (error) throw new Error(fn + ": " + error.message); return data; }

const KUCHLI = "openai/gpt-oss-120b";
const D = {
  oxirgi: "",
  gate: (uid: string, q: string) => rpc("wd_lit_wish_gate", { p_uid: uid, p_q: q }),
  off: (ask: number) => rpc("wd_lit_wish_ask_off", { p_ask: ask }),
  set: (ask: number, res: unknown) => rpc("wd_lit_wish_ask_set", { p_ask: ask, p_res: res }),
  add: (uid: string, a: unknown) => rpc("wd_lit_wish_add", { p_uid: uid, p: a }),
  royxat: async () => {
    const [l, w] = await Promise.all([sb.from("wd_lit_works").select("id,title,author").eq("published", true).order("id"), rpc("wd_lit_wish_list", {})]);
    if (l.error) throw l.error;
    return { lib: l.data as any[], wish: (w?.list ?? []).slice(0, 120).map((x: any) => ({ id: x.id, title: x.t, orig: x.o, author: x.a })) };
  },
  ai: async (messages: unknown[], ok: (raw: string) => boolean) => {
    // Birinchisi Groq'ning kuchli modeli (bepul). U band bo'lsa Gemini. Zayif zaxira model "topilmadi" desa, bunga ishonilmaydi: kitobxon keyinroq urinadi.
    for (const geminiFirst of [false, true]) {
      const r = await llmFetch({ method: "POST", body: JSON.stringify({ model: KUCHLI, temperature: 0.1, max_completion_tokens: 2500, reasoning_effort: "medium", response_format: { type: "json_object" }, messages }) }, { timeoutMs: 15000, geminiFirst });
      if (!r.ok) continue;
      const j = await r.json().catch(() => null), m = String(j?.model ?? ""), raw = String(j?.choices?.[0]?.message?.content ?? "");
      D.oxirgi = m;
      if (ok(raw) && (oqi(raw)?.works?.length || m === KUCHLI || m.includes("gemini"))) return raw;
    }
    return null;
  },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return J({ error: "POST" }, 405);
  const sk = req.headers.get("x-sinov") || "";   // vaqtincha: chiqarish oldidan AI'ni bazaga yozmasdan sinash
  if (/^[0-9a-f-]{36}$/.test(sk)) {
    const { data } = await sb.from("wd_lit_wish_sinov").select("k").eq("k", sk).gt("until", new Date().toISOString()).maybeSingle();
    if (!data) return J({ error: "login" }, 401);
    const q = tozala((await req.json().catch(() => ({})))?.q), t0 = Date.now(), { lib, wish } = await D.royxat();
    const raw = await D.ai(buyruq(q, lib, wish), (x) => !!tahlil(oqi(x), lib, wish));
    return J({ ms: Date.now() - t0, model: D.oxirgi, raw, natija: raw && tahlil(oqi(raw), lib, wish) });
  }
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  let u: any = null;
  if (tok.split(".").length === 3) { try { u = (await sb.auth.getUser(tok)).data?.user; } catch { /* */ } }
  if (!u || u.is_anonymous) return J({ error: "login" }, 401);
  const b = await req.json().catch(() => ({}));
  try { return J(await sorov(D as any, u.id, b?.q)); } catch (e) { console.error("[lit-sorov]", String(e).slice(0, 200)); return J({ why: "ai" }); }
});
