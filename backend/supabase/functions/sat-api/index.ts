// Supabase Edge Function: sat-api — SATScholar backend.
// Hozircha bitta amal: action "mentor" — SAT savoli bo'yicha o'zbekcha AI maslahatchi.
//   mode "hint"    — javobni aytmasdan, bosqichma-bosqich ishora (level 1..3)
//   mode "why"     — tanlangan javob nega xato ekanini tushuntiradi
//   mode "chat"    — savol bo'yicha erkin suhbat (yechim ko'rsatilgandan keyin)
// Limit: mehmon 15, hisob 60 so'rov/kun; Pro va adminlar cheklanmaydi ("adminga taqiq bo'lmasin").
import { createClient } from "npm:@supabase/supabase-js@2";
import { llmFetch } from "../_shared/llm.ts";

export const MENTOR_NAME = "Mentor";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });
const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const LIMIT_GUEST = 15, LIMIT_USER = 60;
const mem = new Map<string, number>(); // jadval hali yo'q bo'lsa — vaqtinchalik xotira limiti

const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

async function who(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok || tok.startsWith("sb_")) return null;
  try { const { data } = await SB.auth.getUser(tok); return data?.user ?? null; } catch { return null; }
}
async function unlimited(uid: string) {
  try {
    const [a, p] = await Promise.all([SB.rpc("wd_uid_is_admin", { uid }), SB.rpc("wd_is_pro", { uid })]);
    return a.data === true || p.data === true;
  } catch { return false; }
}
async function take(key: string, lim: number) {
  const r = await SB.rpc("sat_ai_take", { p_k: key, p_lim: lim });
  if (!r.error) return r.data as number;
  const day = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10), k = day + key, n = (mem.get(k) || 0) + 1;
  if (n > lim) return -1; mem.set(k, n); return n;
}

const SYSTEM = `Sen ${MENTOR_NAME} — SATScholar platformasidagi SAT bo'yicha shaxsiy o'qituvchisan. O'quvchilar — o'zbek tilida so'zlashuvchi maktab o'quvchilari va abituriyentlar.
Qoidalar:
- Faqat o'zbek tilida (lotin yozuvida) yoz. Inglizcha atamalarni kerak bo'lsa qavsda ber.
- O'quvchiga doim «siz» deb murojaat qil, uchinchi shaxsda («o'quvchi») gapirma.
- Aniq va tartibli yoz: qisqa xatboshilar, qadamlar bo'lsa raqamlangan ro'yxat (1. 2. 3.). Odatda 3–8 gap. Ortiqcha kirish so'zlari, maqtov va emoji ishlatma.
- Javobni hech qachon yarim gapda tugatma: fikrni to'liq yakunla.
- Formulalarni $...$ ichida LaTeX bilan yoz (masalan $\\frac{3}{4}$, $x^2$), alohida qatordagi hisoblar uchun $$...$$. Sarlavha va jadval ishlatma; qalin uchun **...**, ro'yxat uchun «1.» yoki «-».
- Matematikada har hisobni o'zing tekshir. Berilgan to'g'ri javobga zid xulosa chiqarma.
- O'quvchini o'zi o'ylashga undab, uning fikrlash xatosini aniq nomla.`;

function prompt(b: any) {
  const q = clip(b.q, 1800), opts = Array.isArray(b.opts) ? b.opts.slice(0, 5).map((o: unknown, i: number) => `${"ABCDE"[i]}) ${clip(o, 300)}`).join("\n") : "";
  const ctx = `SAT savoli (${b.sec === "rw" ? "Reading & Writing" : "Math"}):\n${b.passage ? "Matn: " + clip(b.passage, 1200) + "\n" : ""}${q}\n${opts ? "Variantlar:\n" + opts + "\n" : ""}To'g'ri javob (faqat sen uchun): ${clip(b.ans, 300)}\n${b.expl ? "Rasmiy yechim/izoh: " + clip(b.expl, 1500) + "\n" : ""}`;
  const level = Math.max(1, Math.min(3, Number(b.level) || 1));
  if (b.mode === "hint") {
    const lv = level === 1 ? "1-ishora: faqat qaysi tushuncha yoki qoida kerakligini ayt va qayerdan boshlashni ko'rsat. Hech qanday hisob qilma."
      : level === 2 ? "2-ishora: birinchi qadamni ko'rsat (masalan, tenglamani qanday qayta yozish yoki qaysi ikki gapni solishtirish kerak), lekin yakuniy javobga yetkazma."
      : "3-ishora: yechimning deyarli hammasini ko'rsat, faqat oxirgi bir hisobni o'quvchining o'ziga qoldir.";
    return `${ctx}\n${lv}\nTo'g'ri javobni, to'g'ri variant harfini yoki yakuniy sonni HECH QACHON aytma.${b.user ? `\nO'quvchining hozirgi taxmini: ${clip(b.user, 200)}` : ""}`;
  }
  if (b.mode === "why") return `${ctx}\nO'quvchi tanlagan javob: ${clip(b.user, 300)} (xato).${b.trap ? `\nAvtomatik tahlil: ${clip(b.trap, 400)}` : ""}\nO'quvchiga «siz» deb murojaat qil. Avval u qanday fikrlab shu javobga kelganini bir-ikki gapda taxmin qil, so'ng to'g'ri yo'lni raqamlangan qisqa qadamlar bilan ko'rsat, oxirida shu xatoni keyingi safar qanday sezishni bitta gapda ayt. Sarlavha va qism nomlari (masalan «Xato taxmini», «To'g'ri yechim») yozma, qadamlar sonini ham aytma.`;
  return `${ctx}\nO'quvchi shu savol bo'yicha savol beryapti. Unga aniq va qisqa javob ber.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST" }, 405);
  let b: any; try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  if (b?.action !== "mentor") return json({ error: "unknown_action" }, 400);
  if (!b.q || !["hint", "why", "chat"].includes(b.mode)) return json({ error: "bad_request" }, 400);

  const user = await who(req);
  const free = user ? await unlimited(user.id) : false;
  let left: number | null = null;
  if (!free) {
    const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "na";
    const lim = user ? LIMIT_USER : LIMIT_GUEST, n = await take(user ? "u:" + user.id : "ip:" + ip, lim);
    if (n < 0) return json({ error: "limit", limit: lim, msg: user ? `Bugungi ${lim} ta ${MENTOR_NAME} so'rovi tugadi. Ertaga yana davom etamiz.` : `Mehmon uchun kunlik ${lim} ta so'rov tugadi. Kirsangiz, limit ${LIMIT_USER} taga oshadi.` }, 429);
    left = lim - n;
  }

  const msgs: any[] = [{ role: "system", content: SYSTEM }, { role: "user", content: prompt(b) }];
  if (b.mode === "chat" && Array.isArray(b.history)) {
    b.history.slice(-8).forEach((m: any) => { if (m && (m.role === "user" || m.role === "assistant")) msgs.push({ role: m.role, content: clip(m.content, 1200) }); });
    msgs.push({ role: "user", content: clip(b.msg, 800) || "Tushuntiring." });
  }
  const r = await llmFetch({ body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: msgs, temperature: 0.3, max_tokens: 2200, reasoning_effort: "low", include_reasoning: false }) }, { timeoutMs: 45000 });
  if (!r.ok) return json({ error: "ai_unavailable", msg: `${MENTOR_NAME} hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring.` }, 503);
  const d = await r.json().catch(() => null);
  const ch = d?.choices?.[0];
  const text = String(ch?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "").trim();
  if (!text) return json({ error: "empty", msg: `${MENTOR_NAME} javob bera olmadi. Qayta urinib ko'ring.` }, 503);
  // Javob hech qachon qirqilmaydi: model limitga yetgan bo'lsa ham to'liq matn qaytadi va bu belgilanadi.
  return json({ text, left, name: MENTOR_NAME, cut: ch?.finish_reason === "length" });
});
