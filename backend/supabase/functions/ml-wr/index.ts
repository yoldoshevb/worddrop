// Supabase Edge Function: ml-wr — Multilevel Writing mashqi uchun AI imtihonchi (ilovadagi mlwr.v3.js).
// Rasmiy yangi format (UZBMB «Yozma ish yangi format namuna», 2025-yil oktabr): har topshiriqqa bitta umumiy ball 0–5,
// o'z darajasiga nisbatan (1.1 — B1, 1.2 — B2, Part 2 — C1). Qo'shimcha: 4 diagnostik mezon (0–5), har savol qamrovi,
// pozitsiya aniqligi, tuzatishlar, yaxshilangan versiya va keyingi mashq yo'nalishi (ilovadagi xato turlari bilan bir xil).
// Ruxsat: hisobga kirgan har kim — kunlik limit: bepul 3, Pro 40, admin cheksiz (hisob wd_tg_kv "wr_day:YYYY-MM-DD").
// Imtihon funksiyasi (ml-exam) va uning bepul urinishlariga tegmaydi.
// Rejimlar: wr_access, wr_dict (so'z/ibora/gapning LUG'AVIY tarjimasi, AI limitiga kirmaydi), wr_score (Writing), sp_score (Speaking Part 1.1 — 3 javob transkripti bilan).
import { createClient } from "npm:@supabase/supabase-js@2";
import { groqJson } from "../ml-exam/examiner.ts";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const clip = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, n).trim();
const words = (s: unknown) => (String(s ?? "").match(/[A-Za-z0-9'’-]+/g) || []).length;
const arr = (v: unknown) => (Array.isArray(v) ? v : []);
const c5 = (v: unknown) => Math.max(0, Math.min(5, Math.round(Number(v) || 0)));
const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const MODELS = [
  { id: "openai/gpt-oss-120b", extra: { include_reasoning: false, reasoning_effort: "medium" } },
  { id: "qwen/qwen3.8-27b", extra: { reasoning_effort: "none", reasoning_format: "hidden" } },
];
const FOCUS = ["prep", "pts", "formal", "greet", "sign", "feel", "sugg", "stance", "example", "conc", "concl", "paras", "links", "rep", "long", "err", "len_low", "len_high"];
const TASK = {
  "1.1": { lvl: "B1", kind: "informal letter/email to a friend, about 50 words", need: "react to the news, give feelings, say what should be done; informal register (contractions natural); greeting and friendly sign-off" },
  "1.2": { lvl: "B2", kind: "formal letter/email to the sender of the input message, 120-150 words", need: "answer EVERY question in the input message in its own paragraph, give feelings/attitude politely, consistent formal register (no contractions or slang), correct greeting/sign-off pair (Dear Mr X → Yours sincerely; Dear Sir or Madam → Yours faithfully)" },
  "2": { lvl: "C1", kind: "online discussion forum post, 180-200 words", need: "a clear stance stated at the start and kept throughout, two developed reasons with concrete examples, a concession with a rebuttal, a conclusion; semi-formal register, may address readers" },
} as Record<string, { lvl: string; kind: string; need: string }>;

const SYS = `You are a trained examiner for the Uzbekistan national Multilevel (CEFR) English exam, Writing section, new format (from October 2025).
Each task receives ONE holistic mark 0-5, judged against the task's own target level:
 5 = beyond the target level: all parts fully addressed, register consistently appropriate, a range of complex structures, accurate vocabulary, errors rare and never affecting meaning, natural cohesion.
 4 = at the target level: on topic, register appropriate, some grammar/word-choice errors that do not cause misunderstanding, cohesive devices used (Part 2: stance may be slightly unclear).
 3 = partly achieved: on topic but some questions not fully addressed or weak organisation; vocabulary sufficient; errors in complex sentences.
 2 = below target: on topic but register not consistently appropriate OR stance not clear; errors sometimes cause misunderstanding; only simple cohesive devices.
 1 = very weak: far too short, largely off-topic, or errors obscure meaning.
 0 = no answer, irrelevant, or memorised text.
Calibration from the official sample: a short friendly email with simple errors and simple linking scored 4 for Task 1.1; a formal reply that was on topic but mixed register and had meaning-affecting errors scored 2 for Task 1.2; a formal reply with appropriate register and complex structures that did not fully address the questions scored 3; a forum post that was relevant but had no clear stance scored 2-4 depending on language range.
Be fair: do not cap strong answers, do not inflate weak ones. Penalise missed questions, wrong register, unclear stance, word count far outside the range, copied input text.
Also give four diagnostic sub-scores 0-5 (task = task achievement & register, org = organisation & cohesion, lex = vocabulary, gram = grammar & accuracy incl. spelling/punctuation) — they explain the holistic mark, they are NOT averaged into it.
Prepositions are the most frequent error of Uzbek learners: check EVERY preposition (dependent prepositions after verbs/adjectives/nouns, time and place prepositions, prepositions used where English needs none, e.g. "discuss about", "contact with"). List each preposition mistake in "corr" first, and if there are two or more, set "focus" to "prep".
Write all feedback in standard literary Uzbek (Latin script with o' g'), concrete, kind and short. Corrections: only real mistakes copied exactly from the candidate's text (max 6).
"better": rewrite the candidate's own text at the target level, keeping their ideas, structure and length range — so they can compare.
"focus": the single most useful area to practise next, one id from: ${FOCUS.join(", ")} (prep=wrong or missing prepositions, pts=missed questions, formal=informal language in a formal letter, greet/sign=greeting or sign-off, feel=no feelings, sugg=no suggestion, stance=unclear position, example=no examples, conc=no counter-argument, concl=no conclusion, paras=paragraphing, links=cohesion, rep=repetition, long=over-long sentences, err=grammar errors, len_low/len_high=length).
Return JSON only:
{"mark":0-5,"task":0-5,"org":0-5,"lex":0-5,"gram":0-5,"points":[{"q":"question from the input (1.2 only)","ok":true|false,"uz":"short note"}],"stance":"clear"|"unclear"|"n/a","good_uz":"...","fix_uz":"the most important improvement","corr":[{"wrong":"...","right":"...","uz":"why"}],"better":"...","focus":"id","summary_uz":"one sentence"}`;

const LIMIT = { free: 3, pro: 40 };
const dayKey = () => "wr_day:" + new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10); // Toshkent kuni
async function used(uid: string) { const { data } = await SB.from("wd_tg_kv").select("val").eq("key", dayKey()).maybeSingle(); return Number((data?.val as any)?.[uid] || 0); }
async function bump(uid: string) { const k = dayKey(); const { data } = await SB.from("wd_tg_kv").select("val").eq("key", k).maybeSingle(); const v = (data?.val as any) || {}; v[uid] = Number(v[uid] || 0) + 1;
  await SB.from("wd_tg_kv").upsert({ key: k, val: v, updated_at: new Date().toISOString() }); return v[uid]; }
const cap = (u: { admin: boolean; pro: boolean }) => (u.admin ? 9999 : u.pro ? LIMIT.pro : LIMIT.free);

async function who(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok || tok.startsWith("sb_")) return null;
  const { data } = await SB.auth.getUser(tok); const u = data?.user; if (!u) return null;
  const { data: acc } = await SB.rpc("wd_ml_access", { uid: u.id });
  return { id: u.id, admin: !!acc?.admin, pro: !!acc?.pro || !!acc?.admin };
}

// wr_dict — namunada tanlangan ibora yoki gapning asosiy (kontekstsiz) tarjimasi. Natija hammaga umumiy keshlanadi (wd_tg_kv "wrd:<hash>").
const DICT_DAY = 80; // bitta foydalanuvchiga kuniga yangi (keshda yo'q) so'rovlar
const DICT_SYS = `You are an English-Uzbek dictionary editor for Uzbek learners. You receive ONE English word, phrase or sentence without context.
- Word or phrase: give its dictionary form in "en" (verbs in the infinitive without "to", nouns in the singular; keep idioms and collocations whole) and its BASIC dictionary meaning in "uz": the most common sense first, at most 3 senses separated by "; ". Uzbek verbs end in -moq.
- Full sentence: keep the sentence unchanged in "en" and give an accurate, natural and complete Uzbek translation in "uz". Do not shorten it.
Never explain, never add notes, never say how it is used in a particular text. Standard literary Uzbek, Latin script, plain apostrophe in o' and g'.
Return JSON only: {"en":"...","uz":"..."}`;
const DICT_MODELS = [
  { id: "openai/gpt-oss-120b", extra: { include_reasoning: false, reasoning_effort: "low" } },
  { id: "qwen/qwen3.8-27b", extra: { reasoning_effort: "none", reasoning_format: "hidden" } },
];
async function sha(s: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join(""); }
async function dict(body: any, u: { id: string; admin: boolean }) {
  const text = clip(body.text, 400).replace(/\s+/g, " ");
  if (!/[A-Za-z]{2}/.test(text)) return json({ error: "Matn tanlanmagan" }, 400);
  const key = "wrd:" + await sha(text.toLowerCase());
  const { data: hit } = await SB.from("wd_tg_kv").select("val").eq("key", key).maybeSingle();
  if ((hit?.val as any)?.uz) return json({ en: (hit!.val as any).en, uz: (hit!.val as any).uz, cached: true });
  const day = dayKey().replace("wr_day:", "wrd_day:");
  const { data: dd } = await SB.from("wd_tg_kv").select("val").eq("key", day).maybeSingle();
  const cnt = (dd?.val as any) || {};
  if (!u.admin && Number(cnt[u.id] || 0) >= DICT_DAY) return json({ error: "Bugungi tarjimalar soni tugadi. Ertaga davom eting." }, 429);
  const apiKey = Deno.env.get("GROQ_API_KEY"); if (!apiKey) return json({ error: "Server xatosi" }, 500);
  const r = await groqJson(apiKey, DICT_MODELS, [{ role: "system", content: DICT_SYS }, { role: "user", content: JSON.stringify({ text }) }], 1200, 0.1, Date.now() + 25_000);
  if (r instanceof Response) return new Response(r.body, { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  const uz = clip(r.uz, 600).replace(/[‘’ʻʼ`]/g, "'"), en = clip(r.en, 400) || text;
  if (!uz) return json({ error: "Tarjima topilmadi" }, 502);
  cnt[u.id] = Number(cnt[u.id] || 0) + 1; const now = new Date().toISOString();
  await SB.from("wd_tg_kv").upsert([{ key, val: { en, uz }, updated_at: now }, { key: day, val: cnt, updated_at: now }]);
  return json({ en, uz });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    const mode = String(body.mode || "");
    const u = await who(req);
    if (mode === "wr_access") { if (!u) return json({ signed: false, pro: false, admin: false, left: 0 }); const n = await used(u.id); return json({ signed: true, pro: u.pro, admin: u.admin, left: Math.max(0, cap(u) - n), limit: cap(u) }); }
    if (mode === "wr_dict") { if (!u) return json({ error: "Avval WordDrop hisobingizga kiring", signed: false }, 401); return await dict(body, u); }
    if (mode !== "wr_score" && mode !== "sp_score") return json({ error: "Noma'lum rejim" }, 400);
    if (!u) return json({ error: "Avval WordDrop hisobingizga kiring", signed: false }, 401);
    const n0 = await used(u.id);
    if (n0 >= cap(u)) return json({ error: u.pro ? "Bugungi AI tekshiruvlar tugadi. Ertaga yana." : `Bugungi ${LIMIT.free} ta bepul AI tekshiruv tugadi. Pro'da kuniga ${LIMIT.pro} ta.`, pro: u.pro, quota: true, left: 0 }, 429);
    const apiKey = Deno.env.get("GROQ_API_KEY"); if (!apiKey) return json({ error: "Server xatosi" }, 500);
    if (mode === "sp_score") {
      const scorePart = async (b: any): Promise<any> => {
      const part = ["1.2", "2", "3"].includes(String(b.part)) ? String(b.part) : "1.1";
      const extra = clip(b.extra, 800);
      const pics = arr(b.pics).slice(0, 2).map((x: any) => clip(x, 200));
      const items = arr(b.items).slice(0, 3).map((x: any) => ({ q: clip(x?.q, 400), text: clip(x?.text, 3000), sec: Math.max(0, Math.min(130, Number(x?.sec) || 0)), limit: [30, 45, 120].includes(Number(x?.limit)) ? Number(x?.limit) : 30, voiced: Math.max(0, Math.min(130, Number(x?.voiced) || 0)), pauses: Math.max(0, Math.min(60, Math.round(Number(x?.pauses) || 0))) }));
      if (!items.length || items.every((x: any) => words(x.text) < 3)) return { __err: "Javob eshitilmadi", status: 400 };
      const intro = part === "2"
        ? `You are a trained examiner for the Uzbekistan national Multilevel (CEFR) English exam, Speaking Part 2 (B2 target): the candidate looks at a photograph and answers three questions in one 2-minute turn after 1 minute of preparation; they should not describe the photo. A strong answer covers all three questions in order (personal experience told as a story with past tenses, its effect on them, then general factors with reasons), uses linking and a range of vocabulary; about 200-260 words is strong, under 110 is weak. Treat the whole turn as ONE answer item.
Photo: ${pics[0] || "?"}. ${extra}`
        : part === "3"
        ? `You are a trained examiner for the Uzbekistan national Multilevel (CEFR) English exam, Speaking Part 3 (C1 target): the candidate gets a statement with FOR and AGAINST points, prepares 1 minute and speaks 2 minutes, choosing two points from each list and giving a balanced argument. A strong answer has a short introduction, two developed FOR points and two developed AGAINST points (reason + example/result, not just reading the list), clear transitions between sides, and a conclusion with their own position; about 200-260 words is strong, under 110 is weak. Judge "rel" by balance and use of the points. Treat the whole turn as ONE answer item.
${extra}`
        : part === "1.2"
        ? `You are a trained examiner for the Uzbekistan national Multilevel (CEFR) English exam, Speaking Part 1.2: the candidate sees two pictures. Question 1 (45 seconds): describe and compare the pictures — a strong answer gives an overview, describes each picture with present continuous, states the main difference/similarity with comparison language (whereas, while, both, unlike) and adds speculation (seems, probably, might); about 85-110 words is strong, under 50 is weak. Questions 2 and 3 (30 seconds each): opinion questions related to the pictures — direct answer, reason, example; about 55-75 words.
Pictures: A) ${pics[0] || "?"} B) ${pics[1] || "?"}
For question 1 judge accuracy against these pictures under "rel".`
        : `You are a trained examiner for the Uzbekistan national Multilevel (CEFR) English exam, Speaking Part 1.1: three short questions about the candidate, 30 seconds each, no preparation time.`;
      const sys = `${intro}
You receive automatic speech-to-text transcripts with timing (seconds used, seconds of voice, long pauses). Pronunciation cannot be judged from text: never penalise it.
For EACH answer give integers 0-5: rel (answers the question directly), dev (extends with reason/detail/example — a one-sentence answer is weak), flu (uses the time limit given with each answer: about 2-2.4 words per second with few long pauses is strong; under 1 word per second or many pauses is weak), lex (range and accuracy of vocabulary), gram (accuracy, incl. tense matching the question). Then "mark" 0-5 holistic for that answer.
Corrections: only real mistakes copied exactly from the transcript (max 4 per answer); ignore transcription noise and fillers.
"better": a natural spoken answer that keeps the candidate's ideas and fits the time limit (30 s ≈ 55-70 words: direct answer → reason → example → wrap-up; 45 s picture comparison ≈ 90-100 words: overview → picture A → picture B → main difference with whereas → short opinion; 120 s turn ≈ 220-250 words following the structure described above).
"level": overall CEFR estimate for this part: "A2","B1","B2" or "C1".
All feedback in standard literary Uzbek (Latin script with o' g'), concrete and kind.
Return JSON only: {"level":"B1","summary_uz":"...","items":[{"mark":0-5,"rel":0-5,"dev":0-5,"flu":0-5,"lex":0-5,"gram":0-5,"good_uz":"...","fix_uz":"...","corr":[{"wrong":"...","right":"...","uz":"..."}],"better":"..."}]}`;
      const user = items.map((x: any, i: number) => `Q${i + 1}: ${x.q}\nTranscript (${words(x.text)} words; time limit ${x.limit}s; ${x.sec}s used, ${x.voiced}s voiced, ${x.pauses} long pauses): """${x.text || "(silence)"}"""`).join("\n\n");
      const r = await groqJson(apiKey, MODELS, [{ role: "system", content: sys }, { role: "user", content: user }], 4000, 0.2, Date.now() + 100_000);
      if (r instanceof Response) return { __resp: r };
      const out = { level: ["A2", "B1", "B2", "C1"].includes(String(r.level)) ? String(r.level) : "B1", summary_uz: clip(r.summary_uz, 400),
        items: items.map((x: any, i: number) => { const y = arr(r.items)[i] ?? {}; return { mark: c5(y.mark), rel: c5(y.rel), dev: c5(y.dev), flu: c5(y.flu), lex: c5(y.lex), gram: c5(y.gram), words: words(x.text),
          good_uz: clip(y.good_uz, 300), fix_uz: clip(y.fix_uz, 300), better: clip(y.better, 700),
          corr: arr(y.corr).slice(0, 4).map((z: any) => ({ wrong: clip(z?.wrong, 150), right: clip(z?.right, 150), uz: clip(z?.uz, 200) })).filter((z: any) => z.wrong && z.right && x.text.toLowerCase().includes(z.wrong.toLowerCase())) }; }) };
      return out;
      };
      const fail = (o: any) => o?.__resp ? new Response(o.__resp.body, { status: o.__resp.status, headers: { ...cors, "Content-Type": "application/json" } }) : json({ error: o.__err }, o.status || 400);
      if (Array.isArray(body.parts)) {
        // To'liq imtihon: barcha qismlar bitta so'rovda, limitdan bitta hisoblanadi
        const ps = body.parts.slice(0, 4);
        const res = await Promise.all(ps.map((b: any) => scorePart(b)));
        const ok = res.filter((o: any) => !o?.__resp && !o?.__err);
        if (!ok.length) return fail(res[0]);
        const n1 = await bump(u.id).catch(() => n0 + 1);
        return json({ parts: res.map((o: any) => (o?.__resp || o?.__err) ? { error: o.__err || "AI javob bermadi" } : o), left: Math.max(0, cap(u) - n1) });
      }
      const out = await scorePart(body);
      if (out?.__resp || out?.__err) return fail(out);
      const n1 = await bump(u.id).catch(() => n0 + 1);
      return json({ ...out, left: Math.max(0, cap(u) - n1) });
    }
    const t = String(body.task || ""); const T = TASK[t]; if (!T) return json({ error: "task?" }, 400);
    const s = body.set ?? {}; const text = clip(body.text, 5000);
    if (words(text) < 10) return json({ error: "Matn juda qisqa" }, 400);
    const input = t === "2"
      ? `Online discussion question: "${clip(s.q, 300)}"`
      : `Input message from ${clip(s.from, 120)} (${clip(s.ctx, 300)}):\n"""${clip(s.msg, 1500)}"""\nInstruction: ${clip(t === "1.1" ? s.t11 : s.t12, 400)}`;
    const user = `TASK ${t} — ${T.kind}. Target level ${T.lvl}. Requirements: ${T.need}.
${input}
${body.plan ? `Candidate's own plan notes (may be in Uzbek, for context only): ${clip(body.plan, 600)}\n` : ""}Candidate's answer (${words(text)} words):
"""${text}"""`;
    const r = await groqJson(apiKey, MODELS, [{ role: "system", content: SYS }, { role: "user", content: user }], 5000, 0.2, Date.now() + 110_000);
    if (r instanceof Response) return new Response(r.body, { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
    const out = {
      mark: c5(r.mark), task: c5(r.task), org: c5(r.org), lex: c5(r.lex), gram: c5(r.gram), words: words(text),
      points: t === "1.2" ? arr(r.points).slice(0, 4).map((p: any) => ({ q: clip(p?.q, 200), ok: !!p?.ok, uz: clip(p?.uz, 200) })) : [],
      stance: t === "2" ? (r.stance === "clear" ? "clear" : "unclear") : "n/a",
      good_uz: clip(r.good_uz, 400), fix_uz: clip(r.fix_uz, 400),
      corr: arr(r.corr).slice(0, 6).map((y: any) => ({ wrong: clip(y?.wrong, 200), right: clip(y?.right, 200), uz: clip(y?.uz, 200) })).filter((y: any) => y.wrong && y.right && text.includes(y.wrong)),
      better: clip(r.better, 2400), focus: FOCUS.includes(String(r.focus)) ? String(r.focus) : "", summary_uz: clip(r.summary_uz, 300),
    };
    const n1 = await bump(u.id).catch(() => n0 + 1);
    return json({ ...out, left: Math.max(0, cap(u) - n1) });
  } catch (e) {
    console.error("[ml-wr]", e);
    return json({ error: "Ichki xato" }, 500);
  }
});
