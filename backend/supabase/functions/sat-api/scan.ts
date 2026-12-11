// action "scan" — «Rasmdan yordam» (/scan): o'quvchi masala rasmini yuboradi, Mentor uni o'qiydi va
// javobni AYTMASDAN yechishga yo'naltiradi.
//   mode "read"   — rasm (data URL) → masala matni, variantlar, chizma tavsifi, berilganlar, nima topiladi, mavzu.
//                   Rasm faqat Gemini'ga yuboriladi (Groq'da rasm modeli yo'q). Rasm saqlanmaydi.
//   mode "prep"   — o'quvchi tasdiqlagan matnni server ikki marta mustaqil yechadi; javob shifrlangan "seal"
//                   ichida qaytadi (brauzer javobni ko'rmaydi). Javoblar mos kelmasa uchinchi yechim, so'ng unsure.
//   mode "coach"  — seal bilan: kind "hint" (1–3 daraja), "check" (o'quvchi javobini tekshirish, javobni aytmasdan),
//                   "ask" (erkin savol — Sokrat uslubida, yakuniy javobsiz), "reveal" (to'liq yechim — mijoz
//                   kamida 2 urinish yoki 3 ishoradan keyin ochadi).
import { llmFetch, routes, call, body, GEMINI_REVIEW } from "../_shared/llm.ts";

type J = (b: unknown, status?: number) => Response;
type Charge = () => Promise<Response | null>;
const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);

export const TOPICS: Record<string, string> = {
  col: "yozma hisoblash", ops: "amallar tartibi", neg: "manfiy sonlar", frac: "kasrlar", pct: "o'nli kasrlar va foizlar",
  pow: "darajalar va ildizlar", expr: "o'zgaruvchilar va ifodalar", lin1: "chiziqli tenglamalar", ineq: "chiziqli tengsizliklar",
  slope: "chiziqli funksiya y = mx + b", twopt: "ikki nuqta va chiziq tenglamasi", sys: "tenglamalar sistemasi",
  word: "so'zli masalalar, chiziqli modellar", factor: "qavs ochish, ko'paytuvchilarga ajratish", quad: "kvadrat tenglamalar",
  vertex: "parabola uchi", func: "funksiyalar", transf: "grafik almashtirishlar", poly: "ko'phadlar", expo: "ko'rsatkichli o'sish",
  rules: "daraja qoidalari", radical: "ildizlar, kasr ko'rsatkich", ratexp: "ratsional ifodalar", absval: "modul",
  nlsys: "nochiziqli sistemalar", ratio: "nisbat, proporsiya, birliklar", pchg: "foiz o'zgarishi", stats: "o'rtacha, mediana, tarqoqlik",
  data: "grafik va jadvallar", scatter: "nuqtali diagramma", prob: "ehtimollik", sample: "tanlanma va tadqiqot",
  ang: "burchaklar, parallel chiziqlar", similar: "o'xshash uchburchaklar", pyth: "Pifagor teoremasi", area: "yuza, perimetr, hajm",
  circle: "aylana, yoy, sektor", circeq: "aylana tenglamasi", trig: "trigonometriya", radian: "radian",
};

function parseJson(t: string): any {
  const s = String(t || "").replace(/<think>[\s\S]*?<\/think>/g, "").replace(/```(json)?/g, ""), a = s.indexOf("{"), z = s.lastIndexOf("}");
  if (a < 0 || z <= a) return null;
  // Modellar LaTeX'ni ko'pincha bitta teskari chiziq bilan yozadi (\circ, \frac, \neq): bunday juftlarni ikkilantiramiz,
  // aks holda JSON yaroqsiz bo'ladi yoki \f, \n, \t boshqaruv belgisiga aylanib ketadi. Juftlar chapdan o'ngga o'qiladi.
  const fix = (t: string) => t.replace(/\\([\s\S])/g, (m, c, i) => {
    if (c === "\\" || c === '"' || c === "/") return m;
    if (c === "u" && /^[0-9a-fA-F]{4}/.test(t.slice(i + 2, i + 6))) return m;
    if ("bfnrt".includes(c) && !/[a-zA-Z]/.test(t[i + 2] || "")) return m;
    return "\\\\" + c;
  });
  const body = s.slice(a, z + 1);
  try { return JSON.parse(fix(body)); } catch { try { return JSON.parse(body); } catch { return null; } }
}

/* ───────── seal: javob AES-GCM bilan shifrlanadi (kalit — server sirlaridan) ───────── */
let keyP: Promise<CryptoKey> | null = null;
function sealKey() {
  return keyP ||= (async () => {
    const raw = new TextEncoder().encode((Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "dev") + "|sat-scan-seal-v1");
    const h = await crypto.subtle.digest("SHA-256", raw);
    return crypto.subtle.importKey("raw", h, "AES-GCM", false, ["encrypt", "decrypt"]);
  })();
}
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
async function qHash(q: string) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(q.replace(/\s+/g, " ").trim())));
  return b64(h.slice(0, 9));
}
async function seal(obj: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await sealKey(), new TextEncoder().encode(JSON.stringify(obj))));
  return b64(iv) + "." + b64(ct);
}
async function unseal(s: string): Promise<any | null> {
  try {
    const [iv, ct] = String(s || "").split(".");
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv) }, await sealKey(), unb64(ct));
    return JSON.parse(new TextDecoder().decode(pt));
  } catch { return null; }
}

/* ───────── modellar ───────── */
async function vision(prompt: string, img: string, maxTok: number, only?: string[]) {
  const msgs = [{ role: "user", content: [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: img } }] }];
  // Tez "lite" modellar birinchi (3–5 s); og'ir model faqat zaxira — edge funksiya vaqt chegarasiga sig'ishi uchun.
  const order = only || ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", ...GEMINI_REVIEW].filter((m, i, a) => a.indexOf(m) === i);
  const t0 = Date.now();
  for (const r of routes([], { gemini: order })) {
    const room = 110000 - (Date.now() - t0);
    if (room < 8000) break;
    const res = await call(r, body(r, { messages: msgs, max: maxTok, temp: 0.1, json: true }), Math.min(30000, room));
    if (!res) continue;
    const d = await res.json().catch(() => null);
    const t = String(d?.choices?.[0]?.message?.content ?? "");
    const j = parseJson(t);
    if (j) return j;
  }
  return null;
}
async function text(system: string, user: string, opt: { max?: number; temp?: number; effort?: string } = {}) {
  const r = await llmFetch({ body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: [{ role: "system", content: system }, { role: "user", content: user }], temperature: opt.temp ?? 0.2, max_tokens: opt.max ?? 1800, reasoning_effort: opt.effort ?? "low", include_reasoning: false }) }, { timeoutMs: 50000 });
  if (!r.ok) return null;
  const d = await r.json().catch(() => null);
  return String(d?.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "").trim() || null;
}

/* ───────── 1. rasmni o'qish ───────── */
const READ = (pick: string) => `You read a photo or screenshot of a test problem for a student (most often SAT Math; sometimes school math or SAT Reading & Writing).
${pick ? `The student says which problem to take: «${pick}». Take exactly that one.` : "If the image contains several problems, take the most complete / most prominent one and mention it in \"unclear\"."}
Do not think aloud inside the JSON.
Transcribe the problem EXACTLY as written (keep the original language of the problem, usually English), without the problem number. Do NOT solve it and do NOT state any answer.
Stacked / nested fractions: the MAIN fraction bar is the longest one; shorter bars belong to inner fractions above or below it. Count every bar and reproduce the exact nesting with \\frac (no \\cfrac).
Write all math in LaTeX inside $...$ (e.g. $\\frac{3}{4}$, $x^2-5x+6=0$, $\\sqrt{2}$). Keep numbers, units, variable names exactly.
A dollar sign used for MONEY must be written as \\$ outside math, e.g. "costs \\$2.40 each" — never a bare $ for money. Percent outside math: "25%".
If there is a diagram, graph or table, describe it fully in "figure" in plain English: every label, given length/angle, axis scale, plotted points or table values. Never invent values that are not visible.
Respond with ONE JSON object only:
{"ok": true,
 "sec": "m" (math) or "rw" (reading/writing),
 "type": "mc" if it has answer choices else "spr",
 "q": problem text (and passage for reading),
 "opts": ["choice A text", "choice B text", ...] (without the letters; [] if none),
 "figure": diagram/graph/table description or "",
 "given": [{"name": a symbol in $...$ (e.g. "$AC$") or a short UZBEK word, "value": the value exactly as given (math in $...$, money as \\$27) or "", "meaning": short meaning in UZBEK}] (all given quantities, 0–8 items; do NOT list the whole equation or derived values),
 "find": what must be found, in UZBEK (one short sentence),
 "topic": one id from this list that best matches: ${Object.keys(TOPICS).join(", ")} (use "" for reading/writing),
 "unclear": in UZBEK — anything unreadable, cut off or ambiguous, or "" if everything is clear}
If the image does not contain a problem at all (selfie, blank, random photo), respond {"ok": false, "reason": "<short reason in UZBEK>"}.`;

export async function scanRead(b: any, json: J, charge: Charge & { left?: () => number | null }) {
  const img = String(b.img || "");
  if (!/^data:image\/(jpeg|png|webp);base64,/.test(img) || img.length > 2_400_000) return json({ error: "bad_image", msg: "Rasm formati yoki hajmi mos emas. Iltimos, boshqa rasm tanlang." }, 400);
  const lim = await charge(); if (lim) return lim;
  const left = charge.left ? charge.left() : null;
  let d = await vision(READ(clip(b.pick, 80)), img, 2200);
  // Ba'zan model "q" ichiga o'z mulohazasini yozib yuboradi ("Wait, let me check...") — bir marta qayta o'qiymiz.
  const ramble = (q: unknown) => /\b(wait|let me|let's|let us|actually|looking at the image|re-read)\b/i.test(String(q || ""));
  if (d && d.ok !== false && ramble(d.q)) {
    const d2 = await vision(READ(clip(b.pick, 80)) + "\nIMPORTANT: \"q\" must contain ONLY the final transcription — no reasoning, no comments, no alternatives.", img, 2200);
    if (d2 && d2.ok !== false && d2.q && !ramble(d2.q)) d = d2;
    else if (d.q) { const m = String(d.q).match(/\$[^$]+\$/g); if (m) d.q = m[m.length - 1]; }
  }
  // Ko'p qavatli kasrlarni hozirgi rasm modellari ishonchsiz o'qiydi (sinovda kuchli model ham har safar boshqacha
  // o'qidi va 30–40 s oldi) — shuning uchun o'quvchidan tuzilishni rasm bilan solishtirishni alohida so'raymiz.
  const nested = (q: string) => (String(q || "").match(/\\[cd]?frac/g) || []).length >= 3 && /\{\s*\\[cd]?frac/.test(String(q || ""));
  if (d && d.ok !== false && nested(d.q)) d.unclear = [d.unclear, "Ko'p qavatli kasr: kasr chiziqlari rasmdagidek joylashganini albatta tekshiring (eng uzun chiziq — asosiy). Farq bo'lsa, «Tahrirlash» orqali tuzating."].filter(Boolean).join(" ");
  if (!d) return json({ error: "ai_unavailable", msg: "Rasmni hozir o'qib bo'lmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
  if (d.ok === false) return json({ ok: false, reason: clip(d.reason, 200) || "Rasmda masala topilmadi.", left });
  const opts = Array.isArray(d.opts) ? d.opts.slice(0, 5).map((o: unknown) => clip(o, 300)).filter((o: string) => o.trim()) : [];
  const out = {
    ok: true,
    sec: d.sec === "rw" ? "rw" : "m",
    type: opts.length >= 2 ? "mc" : "spr",
    q: clip(d.q, 3000),
    opts,
    figure: clip(d.figure, 1500),
    given: (Array.isArray(d.given) ? d.given : []).slice(0, 8).map((g: any) => ({ name: clip(g?.name, 40), value: clip(g?.value, 80), meaning: clip(g?.meaning, 120) })).filter((g: any) => g.name || g.meaning),
    find: clip(d.find, 240),
    topic: TOPICS[d.topic] ? d.topic : "",
    unclear: clip(d.unclear, 300),
    left,
  };
  if (!out.q.trim()) return json({ ok: false, reason: "Rasmdan masala matnini ajratib bo'lmadi. Masalani yaqinroqdan, yorug' joyda suratga oling.", left });
  // chipta: shu o'qishdan keyin 3 soat ichida bepul "prep" uchun (o'quvchi matnni tahrirlashi mumkin)
  return json({ ...out, ticket: await seal({ tk: 1, ts: Date.now() }) });
}

/* ───────── 2. yashirin yechish ───────── */
function problemText(b: any) {
  const opts = Array.isArray(b.opts) ? b.opts.slice(0, 5).map((o: unknown, i: number) => `${"ABCDE"[i]}) ${clip(o, 300)}`).join("\n") : "";
  return `${clip(b.q, 3000)}${b.figure ? `\nFigure/graph/table: ${clip(b.figure, 1500)}` : ""}${opts ? `\nAnswer choices:\n${opts}` : ""}`;
}
const SOLVE_SYS = `You are an expert SAT tutor. Solve the problem carefully and verify every calculation. Respond with ONE JSON object only.`;
const SOLVE_USER = (b: any) => `${problemText(b)}

Return JSON: {"answer": final answer as short text (for multiple choice: the letter only, e.g. "B"), "value": final numeric value if the answer is a number else null, "steps": ["step 1", "step 2", ...] (2–7 short steps in English with LaTeX in $...$), "skill": the key idea in a few words, "approx": true if the final answer is a rounded decimal approximation else false}`;

const normAns = (s: string) => String(s || "").trim().replace(/^\(?([A-E])\)?[.)]?$/i, "$1").toUpperCase();
function numOf(s: unknown): number | null {
  if (typeof s === "number") return Number.isFinite(s) ? s : null;
  let t = String(s ?? "").replace(/\$|\\,|\s|≈|~|\\approx|\^\{?\\circ\}?|°|\\text\{[^}]*\}/g, "").replace(/(?<=\d)(cm|mm|m|km|kg|g|s|dollars?|sm|daraja|degrees?|units?)$/i, "").replace(/\\frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g, "$1/$2").replace(/,/g, ".").replace(/^-?\\?[a-z]+=/i, "");
  const f = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (f) { const d = Number(f[2]); return d ? Number(f[1]) / d : null; }
  if (/^-?\d*\.?\d+%?$/.test(t)) return Number(t.replace("%", ""));
  return evalExpr(texToPlain(t));
}

/* ───────── ildiz, π, kasr va darajali javoblarni son qiymatga aylantirish (eval ishlatilmaydi) ─────────
   «2√3», «3π», «√(2)/2», «(1+√5)/2», «2^3», «\frac{\sqrt{3}}{2}» → son. Harf, «;», «[», «<» bo'lsa — null (model solishtiradi). */
function texToPlain(t: string) {
  let s = String(t || "").replace(/\\left|\\right|\\!|\\;|\\:|\\ /g, "").replace(/\\d?frac/g, "\\frac");
  for (let i = 0; i < 8; i++) {
    const n = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\^\{([^{}]*)\}/g, "^($1)");
    if (n === s) break; s = n;
  }
  return s.replace(/\\pi/g, "π").replace(/\\cdot|\\times/g, "*").replace(/\\div/g, "/").replace(/\\sqrt(\d)/g, "√$1");
}
export function evalExpr(src: string): number | null {
  const s = String(src || "").replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/[÷:]/g, "/").replace(/,/g, ".");
  if (!s || /[^0-9.+\-*/^()√π]/.test(s)) return null;
  let i = 0;
  const peek = () => s[i];
  const startsAtom = (c: string | undefined) => !!c && /[0-9.(√π]/.test(c);
  function expr(): number { let v = term(); while (peek() === "+" || peek() === "-") { const o = s[i++]; const r = term(); v = o === "+" ? v + r : v - r; } return v; }
  function term(): number {
    let v = unary();
    for (;;) {
      if (peek() === "*" || peek() === "/") { const o = s[i++]; const r = unary(); v = o === "*" ? v * r : v / r; }
      else if (startsAtom(peek())) v = v * power();          // yashirin ko'paytirish: 2√3, 3π, 2(1+x)
      else return v;
    }
  }
  function unary(): number { if (peek() === "-") { i++; return -unary(); } if (peek() === "+") { i++; return unary(); } return power(); }
  function power(): number { const b = atom(); if (peek() === "^") { i++; return Math.pow(b, unary()); } return b; }
  function atom(): number {
    const c = peek();
    if (c === "(") { i++; const v = expr(); if (s[i++] !== ")") throw 0; return v; }
    if (c === "√") { i++; const v = peek() === "(" ? atom() : power(); if (v < 0) throw 0; return Math.sqrt(v); }
    if (c === "π") { i++; return Math.PI; }
    const m = s.slice(i).match(/^\d*\.?\d+/); if (!m) throw 0; i += m[0].length; return Number(m[0]);
  }
  try { const v = expr(); return i === s.length && Number.isFinite(v) ? v : null; } catch { return null; }
}
function same(a: any, b: any, type: string) {
  if (!a || !b) return false;
  if (type === "mc") return normAns(a.answer) === normAns(b.answer);
  const x = a.value ?? numOf(a.answer), y = b.value ?? numOf(b.answer);
  if (x != null && y != null) return Math.abs(x - y) <= 1e-6 * Math.max(1, Math.abs(x));
  return String(a.answer).replace(/\s|\$/g, "").toLowerCase() === String(b.answer).replace(/\s|\$/g, "").toLowerCase();
}

export async function scanPrep(b: any, json: J) {
  if (!clip(b.q, 3000).trim()) return json({ error: "bad_request" }, 400);
  const tk = await unseal(b.ticket);
  if (!tk || tk.tk !== 1 || Date.now() - (tk.ts || 0) > 3 * 3600e3) return json({ error: "expired", msg: "Rasm ma'lumoti eskirgan. Rasmni qaytadan yuboring." }, 400);
  const left = null;
  const type = Array.isArray(b.opts) && b.opts.length >= 2 ? "mc" : "spr";
  // gpt-oss'da fikrlash ham max_tokens ichida hisoblanadi — zaxira katta bo'lmasa javob bo'sh qaytadi.
  const one = async (t: number, effort = "medium") => {
    const raw = await text(SOLVE_SYS, SOLVE_USER(b), { max: 7000, temp: t, effort });
    const j = parseJson(raw || "");
    if (!j) console.log("[scan] prep parse fail", effort, raw === null ? "null" : String(raw).slice(0, 400));
    return j;
  };
  let [s1, s2] = await Promise.all([one(0.1), one(0.6)]);
  if (!s1 && !s2) [s1, s2] = await Promise.all([one(0.1, "low"), one(0.5, "low")]);
  let pick = s1 || s2, unsure = !(s1 && s2 && same(s1, s2, type));
  if (s1 && s2 && unsure) {
    const s3 = await one(0.3);
    if (s3 && same(s3, s1, type)) { pick = s1; unsure = false; } else if (s3 && same(s3, s2, type)) { pick = s2; unsure = false; }
  }
  if (!pick || !pick.answer) return json({ error: "ai_unavailable", msg: "Mentor masalani hozir tahlil qila olmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
  const ans = type === "mc" ? normAns(pick.answer) : clip(pick.answer, 200);
  const steps = (Array.isArray(pick.steps) ? pick.steps : []).slice(0, 8).map((x: unknown) => clip(x, 400));
  const s = await seal({ a: ans, v: pick.value ?? numOf(pick.answer), st: steps, k: clip(pick.skill, 120), t: type, approx: pick.approx === true, u: unsure, h: await qHash(clip(b.q, 3000)), ts: Date.now() });
  return json({ seal: s, unsure, steps: steps.length, left });
}

/* ───────── 3. murabbiy ───────── */
const COACH_SYS = `Sen Mentor — SATScholar'da o'quvchiga masalani O'ZI yechishga yordam beradigan murabbiysan. O'quvchi — o'zbek tilida so'zlashuvchi maktab o'quvchisi yoki abituriyent.
Qat'iy qoidalar:
- Faqat o'zbek tilida (lotin) yoz, o'quvchiga «siz» deb murojaat qil. Inglizcha atamani kerak bo'lsa qavsda ber.
- Yakuniy javobni, to'g'ri variant harfini, yakuniy sonni va javobga olib boradigan oxirgi hisobni HECH QACHON aytma (faqat "reveal" so'ralganda bundan mustasno).
- Tayyor yechim berish o'rniga savol ber: o'quvchi keyingi qadamni o'zi topsin. Har javob oxirida o'quvchiga bitta aniq savol yoki kichik topshiriq qoldir.
- Qisqa yoz: 2–6 gap. Formulalar $...$ ichida LaTeX. Sarlavha, jadval va emoji ishlatma.
- Hisoblarni o'zing tekshir; berilgan to'g'ri javobga zid gapirma.
- O'quvchi suhbatda aslida yozmagan narsani «siz yozdingiz» dema; faqat uning yuborgan javobi va savollariga tayan.
- Pul miqdorini «2,40 dollar» deb so'z bilan yoz; $ belgisini faqat formulalar uchun ishlat.
- Har qanday formula va LaTeX buyrug'i faqat $...$ ichida bo'lsin. Inglizcha atama ishlatma: numerator — surat, denominator — maxraj.
- Suhbatni yechim rejasi bo'yicha OLDINGA olib bor: o'quvchi to'g'ri topgan yoki sen tasdiqlagan qadamni qayta so'rama, o'z oldingi gaplaringga zid gapirma. Agar o'quvchi bir qadamda ikki marta adashgan yoki «bilmayman» desa, shu qadamni ochiq hisoblab ko'rsat va keyingi qadamga o't — aylanib qolma.`;
const REVEAL_SYS = `Sen Mentor — SATScholar murabbiyisan. O'quvchi masala ustida ishlab bo'ldi va endi to'liq yechimni so'radi: bu safar yechimni oxirigacha, javobi bilan ko'rsat.
Faqat o'zbek tilida (lotin), «siz» deb yoz. Formulalar $...$ ichida LaTeX. Pul miqdorini «2,40 dollar» deb so'z bilan yoz. Sarlavha, jadval va emoji ishlatma. Berilgan to'g'ri javobga va tekshirilgan yechimga tayan.`;
function ctx(b: any, sd: any) {
  const plan = (sd.st || []).map((x: string, i: number) => `${i + 1}) ${x}`).join("\n");
  return `Masala:\n${problemText(b)}\nTo'g'ri javob (FAQAT SEN UCHUN, o'quvchiga aytma): ${sd.a}\nTekshirilgan yechim rejasi (FAQAT SEN UCHUN):\n${plan}\nAsosiy g'oya: ${sd.k || ""}\n`;
}
function hist(b: any) {
  return (Array.isArray(b.history) ? b.history : []).slice(-12)
    .filter((m: any) => m && (m.role === "user" || m.role === "assistant"))
    .map((m: any) => `${m.role === "user" ? "O'quvchi" : "Mentor"}: ${clip(m.content, 700)}`).join("\n");
}
function isRight(sd: any, user: string) {
  if (sd.t === "mc") return normAns(user) === normAns(sd.a);
  const x = numOf(user), y = sd.v ?? numOf(sd.a);
  if (x != null && y != null) {
    // SAT gridded javob: o'nli kasr qisqartirilgan bo'lsa ham qabul (masalan 1/3 → .3333 yoki .333)
    let tol = /\.\d{3,}/.test(String(user)) ? 1.5e-3 * Math.max(1, Math.abs(y)) : 1e-6 * Math.max(1, Math.abs(y));
    // Taqribiy javob (masalan a ≈ 27.32): o'quvchi yozgan aniqlikkacha yaxlitlash qabul qilinadi (27.3 yoki 27.32).
    const yd = (String(sd.a).match(/\.(\d+)/) || ["", ""])[1].length, ud = (String(user).match(/[.,](\d+)/) || ["", ""])[1].length;
    if ((sd.approx || yd >= 2) && ud >= 1 && ud < Math.max(yd, 3)) tol = Math.max(tol, 0.5 * 10 ** -ud + 1e-9);
    return Math.abs(x - y) <= tol;
  }
  return null;   // son emas — model hal qiladi
}

// Mentor matnida yakuniy javob ochilib qolganmi? (faqat «ko'zga tashlanadigan» javoblar: kichik butun sonlar hamma joyda uchraydi)
function leaks(sd: any, t: string) {
  const s = String(t || "").replace(/\s+/g, "");
  if (sd.t === "mc") return new RegExp(`(javob|variant)[^.]{0,25}\\b${normAns(sd.a)}\\b|\\b${normAns(sd.a)}\\)?variant`, "i").test(String(t || ""));
  const v = sd.v ?? numOf(sd.a);
  if (v == null) return s.includes(String(sd.a).replace(/\s+/g, "")) && String(sd.a).replace(/\s+/g, "").length >= 4;
  if (Number.isInteger(v) && Math.abs(v) <= 12) return false;
  const forms = new Set<string>([String(sd.a).replace(/\s+|\$/g, "")]);
  if (!Number.isInteger(v)) {
    for (let d = 2; d <= 400; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) { forms.add(`${n}/${d}`); forms.add(`\\frac{${n}}{${d}}`); forms.add(`\\dfrac{${n}}{${d}}`); break; } }
    forms.add(String(+v.toFixed(4)));
  } else forms.add(String(v));
  return [...forms].some((f) => f.length >= 2 && new RegExp(`(^|[^0-9.])${f.replace(/[\\{}.^$()+*?|[\]/]/g, "\\$&")}(?![0-9])`).test(s));
}
const SAFE = "Siz yakuniy qadamga yetdingiz — oxirgi hisobni o'zingiz bajarib, javobni yozing. Qiynalsangiz, «To'liq yechimni ko'rish» tugmasi endi ochiq.";

export async function scanCoach(b: any, json: J, charge: Charge & { left?: () => number | null }) {
  let left: number | null = null;
  const pay = async () => { const r = await charge(); left = charge.left ? charge.left() : null; return r; };
  const sd = await unseal(b.seal);
  if (!sd || sd.h !== await qHash(clip(b.q, 3000)) || Date.now() - (sd.ts || 0) > 3 * 864e5) return json({ error: "expired", msg: "Masala ma'lumoti eskirgan. Rasmni qaytadan yuboring." }, 400);
  const kind = String(b.kind || "");
  const c = ctx(b, sd), h = hist(b);
  let user = "", right: boolean | null = null;
  if (kind === "hint") {
    const level = Math.max(1, Math.min(3, Number(b.level) || 1));
    const lv = level === 1 ? "1-ishora: faqat qaysi tushuncha yoki formula kerakligini va qayerdan boshlashni ayt. Hech qanday hisob qilma. Oxirida o'quvchiga birinchi qadam haqida savol ber."
      : level === 2 ? "2-ishora: birinchi qadamni ko'rsat (masalan tenglamani qanday tuzish yoki qaysi qiymatni nimaga qo'yish), lekin uni oxirigacha hisoblama. Oxirida keyingi qadam haqida savol ber."
      : "3-ishora: yechim yo'lini deyarli to'liq ko'rsat, lekin oxirgi bir-ikki hisobni va yakuniy javobni o'quvchining o'ziga qoldir.";
    user = `${c}${h ? "Suhbat:\n" + h + "\n" : ""}${lv}`;
  } else if (kind === "check") {
    const ua = clip(b.answer, 200);
    right = isRight(sd, ua);
    if (right !== true) { const r = await pay(); if (r) return r; }
    if (right === null) {
      const v = parseJson(await text("You compare a student's answer with the correct answer. Reply with JSON only.", `Problem:\n${problemText(b)}\nCorrect answer: ${sd.a}\nStudent's answer: ${ua}\nStudent notation: √ = square root, π = pi, ^ = power, \";\" separates interval endpoints or coordinates (e.g. [2;5) or (3;-1)), \":\" = ratio, ≤ ≥ inequalities, ∞ infinity. Are they mathematically equivalent (same value, same expression, same interval/point/set)? {"equivalent": true|false}`, { max: 300, temp: 0 }) || "");
      right = !!(v && v.equivalent === true);
    }
    if (right) return json({ correct: true, text: "", left });
    // Yakuniy javob emas. O'quvchi ko'pincha Mentorning oraliq savoliga javob beradi — model shuni baholaydi
    // va rejada bir qadam oldinga yuradi (aylanib qolmaslik uchun).
    const turn = Math.max(1, Math.min(40, Number(b.turn) || 1));
    const judge = `${c}${h ? "Suhbat:\n" + h + "\n" : ""}O'quvchining yangi javobi: «${ua}» (bu masalaning YAKUNIY javobi sifatida noto'g'ri; o'quvchi bilan ${turn}-marta gaplashilmoqda).
Avval o'zing aniqla:
- Bu javob Mentorning oxirgi savoliga TO'G'RI javobmi? Agar yo'q bo'lsa, rejadagi BOSHQA biror oraliq natijaga (masalan butun maxraj yoki butun surat qiymatiga) tengmi? Rejadagi har bir oraliq qiymatni o'zing hisoblab, o'quvchi javobi bilan solishtir — o'quvchi oldinga o'tib ketgan bo'lishi mumkin.
- O'quvchi aynan «${ua}» deb yozdi; boshqa son yozgan deb aytma.
- O'quvchi rejaning qaysi qadamida turibdi? Shu qadamda oldin ham adashganmi?
So'ng FAQAT bitta JSON qaytar: {"verdict": "step_right" | "wrong", "text": "o'quvchiga javob"}.
"text" qoidalari:
- step_right: qisqa tasdiqla (bu qaysi kattalik ekanini ayt; o'quvchi bir necha qadamni birdan bajargan bo'lsa, shuni ham tan ol), so'ng rejaning KEYINGI qadamiga bitta aniq savol ber. Tasdiqlangan qadamni qayta so'rama.
- wrong va bu qadamda birinchi xato: xato qayerdaligini ko'rsat (kerak bo'lsa «balki ...» deb), to'g'ri sonni aytma, o'sha savolni boshqa so'z bilan, osonroq qilib ber.
- wrong va o'quvchi shu qadamda oldin ham adashgan: shu qadamni ochiq hisoblab ko'rsat va keyingi qadamga savol ber. LEKIN bu rejaning oxirgi qadami bo'lsa (natijasi yakuniy javob), uni hisoblab berma — o'quvchiga oxirgi amalni o'zi bajarishini yoki «To'liq yechimni ko'rish» tugmasini bosishini ayt.
- «To'g'ri» degan bo'lsang, verdict albatta step_right bo'lsin.
- Masalaning yakuniy javobini hech qachon aytma. 2–5 gap. Formulalar $...$ ichida, JSON ichida teskari chiziqni ikkilantir (masalan \\\\frac).`;
    let jv: any = null;
    for (let i = 0; i < 2; i++) {
      jv = parseJson(await text(COACH_SYS, judge + (i ? "\nDIQQAT: oldingi javobing yakuniy javobni ochib qo'ydi. Yakuniy sonni yozmasdan qayta yoz." : ""), { max: 4000, temp: 0.2, effort: "medium" }) || "");
      if (!jv || !jv.text || !leaks(sd, jv.text)) break;
    }
    if (!jv || !jv.text) return json({ error: "ai_unavailable", msg: "Mentor hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
    if (leaks(sd, jv.text)) return json({ correct: false, partial: false, text: SAFE, unlock: true, left });
    return json({ correct: false, partial: jv.verdict === "step_right", text: clip(jv.text, 2500), left });
  } else if (kind === "ask") {
    user = `${c}${h ? "Suhbat:\n" + h + "\n" : ""}O'quvchining savoli: «${clip(b.msg, 600)}»
Savolga Sokrat uslubida javob ber: tushunchani tushuntir yoki yo'naltiruvchi savol ber, lekin yakuniy javobni va oxirgi hisobni aytma. Agar o'quvchi to'g'ridan-to'g'ri javobni so'rasa, muloyimlik bilan rad et va keyingi kichik qadamni taklif qil.`;
  } else if (kind === "reveal") {
    user = `${c}O'quvchi masala ustida ishladi va endi to'liq yechimni ko'rmoqchi. To'liq yechimni raqamlangan qadamlar bilan yoz (3–7 qadam), oxirida javobni ayt.
So'ng alohida xatboshida: «SAT maslahati:» deb boshlab, shu turdagi savolni imtihonda tezroq yechish usulini (masalan Desmos, javoblardan orqaga ishlash, son qo'yib tekshirish) bir-ikki gapda ayt. Oxirida «Tipik tuzoq:» deb, bu masalada ko'p uchraydigan xatoni bir gapda ayt.`;
  } else return json({ error: "bad_request" }, 400);
  { const r = await pay(); if (r) return r; }
  // medium: past darajada model oddiy kasr hisoblarida ham adashardi
  let t = await text(kind === "reveal" ? REVEAL_SYS : COACH_SYS, user, { max: kind === "reveal" ? 5000 : 3500, temp: 0.3, effort: "medium" });
  if (t && kind !== "reveal" && leaks(sd, t)) {
    t = await text(COACH_SYS, user + "\nDIQQAT: yakuniy javobni yozma.", { max: 3500, temp: 0.3, effort: "medium" });
    if (t && leaks(sd, t)) return json({ text: SAFE, unlock: true, left });
  }
  if (!t) return json({ error: "ai_unavailable", msg: "Mentor hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring." }, 503);
  return json({ text: t, unsure: !!sd.u, left });
}
export const _t = { numOf, isRight, parseJson, leaks, evalExpr };
