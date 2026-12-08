// Supabase Edge Function: check-sentence
// (v15 — IELTS Writing adolatli baholash + barcha oldingi tuzatishlar)
// GROQ_API_KEY faqat Supabase Secrets'da saqlanadi.
//
// ═══════════════════════════════════════════════════════════════════════════
//  v15 YANGILANISHLAR (2026-10-05):
// ───────────────────────────────────────────────────────────────────────────
//  ASOSIY MAQSAD: IELTS Writing adolatli baholash
//
//  1. ielts_writing_eval prompti TO'LIQ qayta yozildi
//     - "Most essays are 5.0-6.5" bias OLIB TASHLANDI
//     - "DO NOT ASSUME ALL LEARNERS ARE WEAK" qo'shildi
//     - Har bir mezon uchun TO'LIQ 9.0 gacha tavsif
//     - "NEVER cap the overall band at 6.5 or 7.0" qoidasi
//     - Misol javob 7.5-8.0 (avval 6.0 edi)
//
//  2. ielts_speaking_eval prompti ham yangilandi
//     - Xuddi shu adolatli yondashuv
//
//  3. Barcha oldingi v14 tuzatishlar saqlandi:
//     - qwen3.8-27b (v13 da 3.6 edi)
//     - temperature Math.max(0.01, ...)
//     - Sanitizatsiya (interests, rule)
//     - Deno.serve native
//     - Retry-After header
//     - tfng normalizatsiya
//     - O'zbek tili sifat qoidalari
//     - UZBEK_QUALITY_RULES
//     - UZBEK_TRANSLATION_EXAMPLES
//     - UZBEK_FEEDBACK_RULES
//     - Duel_sentence ALL_THEMES dan foydalanadi
//     - Validatsiyalar (sign, level, tfng)
//     - Xavfsizlik (detail faqat dev'da)
// ═══════════════════════════════════════════════════════════════════════════

// Deno.serve — zamonaviy native API (std/http/server.ts deprecated)
import { llmFetch } from "../_shared/llm.ts";
import { handleFrench } from "./fr.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const IS_DEV = Deno.env.get("ENV") === "development";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   MODEL RO'YXATI — tartib bo'yicha sinaladi
   ═══════════════════════════════════════════════════════════════════════════ */
type ModelCfg = { id: string; extra: Record<string, unknown>; budget: number };

const MODELS: ModelCfg[] = [
  {
    id: "openai/gpt-oss-120b",
    extra: { include_reasoning: false, reasoning_effort: "low" },
    budget: 2.0,
  },
  {
    // MUHIM: qwen3.8-27b (v13 da "qwen3.6-27b" xato yozilgan edi)
    id: "qwen/qwen3.8-27b",
    extra: { reasoning_effort: "none", reasoning_format: "hidden" },
    budget: 1.4,
  },
  {
    id: "openai/gpt-oss-20b",
    extra: { include_reasoning: false, reasoning_effort: "low" },
    budget: 2.0,
  },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ═══════════════════════════════════════════════════════════════════════════
   REASONING TEGLARINI TOZALASH
   ═══════════════════════════════════════════════════════════════════════════ */
function stripReasoning(s: string): string {
  return s
    .replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "")
    .replace(/<reasoning>[\s\S]*?<\/reasoning>/gi, "")
    .replace(/<think(?:ing)?>[\s\S]*$/i, "")
    .replace(/<reasoning>[\s\S]*$/i, "")
    .replace(/```json|```/g, "")
    .trim();
}

/* ═══════════════════════════════════════════════════════════════════════════
   JSON AJRATIB OLISH
   ═══════════════════════════════════════════════════════════════════════════ */
function extractJson(raw: string): any | null {
  const s = stripReasoning(raw);
  try {
    return JSON.parse(s);
  } catch (e) {
    if (IS_DEV) console.warn("JSON parse (to'liq) xato:", String(e).slice(0, 100));
  }
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a >= 0 && b > a) {
    try {
      return JSON.parse(s.slice(a, b + 1));
    } catch (e) {
      if (IS_DEV) console.warn("JSON parse (qism) xato:", String(e).slice(0, 100));
    }
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MODEL CHAQIRUVI
   ═══════════════════════════════════════════════════════════════════════════ */
async function callOne(
  apiKey: string,
  m: ModelCfg,
  system: string,
  user: string,
  jsonMode: boolean,
  maxTokens: number,
  temperature: number,
): Promise<Response> {
  // MUHIM: temperature hech qachon 0 bo'lmasin (ba'zi modellarda xato)
  const safeTemp = Math.max(0.01, Math.min(2, temperature));

  return await llmFetch({
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: m.id,
      temperature: safeTemp,
      max_completion_tokens: Math.min(8000, Math.round(maxTokens * m.budget)),
      ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
      ...m.extra,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   FALLBACK TIZIMI BILAN JSON OLISH
   ═══════════════════════════════════════════════════════════════════════════ */
async function groqJson(
  apiKey: string,
  system: string,
  user: string,
  maxTokens = 1000,
  temperature = 0.3,
): Promise<any | Response> {
  const errs: string[] = [];

  for (const m of MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      let r: Response;
      try {
        r = await callOne(apiKey, m, system, user, true, maxTokens, temperature);
      } catch (e) {
        errs.push(`${m.id}: tarmoq -> ${String(e).slice(0, 120)}`);
        break;
      }

      if (r.status === 429) {
        const body = (await r.text()).slice(0, 160);
        errs.push(`${m.id}: 429 -> ${body}`);
        if (attempt === 0) {
          // Retry-After header hurmat qilinadi
          const retryAfter = Number(r.headers.get("retry-after")) || 1;
          await sleep(Math.min(retryAfter * 1000, 5000));
          continue;
        }
        break;
      }

      if (!r.ok) {
        const body = (await r.text()).slice(0, 220);
        errs.push(`${m.id}: ${r.status} -> ${body}`);
        break;
      }

      let data: any;
      try {
        data = await r.json();
      } catch {
        errs.push(`${m.id}: javob JSON emas`);
        break;
      }

      const raw = data?.choices?.[0]?.message?.content ?? "";
      const parsed = extractJson(String(raw));
      if (parsed && typeof parsed === "object") {
        Object.defineProperty(parsed, "__model", { value: m.id, enumerable: false });
        return parsed;
      }

      const fin = data?.choices?.[0]?.finish_reason ?? "?";
      errs.push(`${m.id}: JSON o'qilmadi (finish=${fin}) ${String(raw).slice(0, 90)}`);
      break;
    }
  }

  return json({
    error: "AI vaqtincha javob bermadi",
    ...(IS_DEV ? { detail: errs.join(" || ").slice(0, 700) } : {}),
  }, 502);
}

/* ═══════════════════════════════════════════════════════════════════════════
   BAND VALIDATSIYASI (IELTS 1.0 - 9.0)
   ═══════════════════════════════════════════════════════════════════════════ */
function band(v: unknown): number | null {
  const n = Number(v);
  if (!isFinite(n) || n < 1 || n > 9) return null;
  return Math.round(n * 2) / 2;
}

/* ═══════════════════════════════════════════════════════════════════════════
   O'ZBEK TILI SIFAT QOIDALARI — barcha promptlarda ishlatiladi
   ═══════════════════════════════════════════════════════════════════════════ */
const UZBEK_QUALITY_RULES = `
O'ZBEK TILI SIFAT QOIDALARI (JUDA MUHIM):
1. STANDART ADABIY O'ZBEK TILIDA yozing (adabiy o'zbek tili) — kitob, gazeta, maktabda ishlatiladigan til.
2. ODDIY O'ZBEK SO'ZLARINI ishlating — har bir o'zbek o'quvchi tushunadigan so'zlar.
3. QUYIDAGILARDAN FOYDALANMANG:
   - Arxaik so'zlar (eski o'zbek so'zlari)
   - Sheva so'zlari (dialekt)
   - Faqat olimlar biladigan nodir so'zlar
4. SO'Z TURKUMINI TO'G'RI TANLANG:
   - Ot (noun) → ot bilan tarjima qiling
   - Fe'l (verb) → fe'l bilan tarjima qiling
   - Sifat (adj) → sifat bilan tarjima qiling
5. AGAR SHUBHALANSANGIZ — eng oddiy, eng keng tarqalgan tarjimani bering.
6. INGLIZ SO'ZINI O'ZINI ishlatmang — faqat o'zbekcha so'z.
7. LOTIN YOZUVida yozing (kirill emas).
`;

const UZBEK_TRANSLATION_EXAMPLES = `
TO'G'RI TARJIMA MISОLLARI (o'rganing):
- "brave" (adj) → "jasur"
- "humble" (adj) → "kamtar"
- "wisdom" (noun) → "donolik"
- "sage" (noun) → "donishmand" (donolik EMAS!)
- "wise" (adj) → "dono"
- "stun" (verb) → "hayratda qoldirmoq" (cho'ldirib qo'yish EMAS!)
- "enlighten" (verb) → "ma'rifatlantirmoq" (ochiq-oydin qilish EMAS!)
- "beautiful" (adj) → "chiroyli"
- "sad" (adj) → "xafa"
- "happy" (adj) → "xursand"
- "angry" (adj) → "jahli chiqqan"
- "afraid" (adj) → "qo'rqqan"
- "kind" (adj) → "mehribon"
- "strong" (adj) → "kuchli"
- "weak" (adj) → "kuchsiz"
- "fast" (adj/adv) → "tez"
- "slow" (adj/adv) → "sekin"
- "big" (adj) → "katta"
- "small" (adj) → "kichik"
- "give" (verb) → "bermoq"
- "take" (verb) → "olmoq"
- "run" (verb) → "yugurmoq"
- "walk" (verb) → "yurmoq"
- "speak" (verb) → "gapirmoq"
- "think" (verb) → "o'ylamoq"
- "know" (verb) → "bilmoq"
- "understand" (verb) → "tushunmoq"
- "remember" (verb) → "eslamoq"
- "forget" (verb) → "esdan chiqarmoq"
`;

const UZBEK_FEEDBACK_RULES = `
O'ZBEKCHA IZOH QOIDALARI:
- STANDART adabiy o'zbek tilida yozing.
- Qisqa, aniq, tushunarli bo'lsin.
- Xalqaro atamalarni ishlatmang (masalan, "grammatika" → "grammatika" OK, lekin "syntax" → "gap tuzilishi").
- Do'stona va iliq ohangda yozing.
- O'quvchini hech qachon kamsitmang.
- Har bir izoh 1-2 jumladan oshmasin.
`;

/* ═══════════════════════════════════════════════════════════════════════════
   124 TA MAVZU — kengaytirilgan ro'yxat
   ═══════════════════════════════════════════════════════════════════════════ */
const ALL_THEMES = [
  // HISSIYOTLAR & SHAXSIYAT
  "Emotions & feelings", "Happiness & joy", "Sadness & grief", "Fear & anxiety",
  "Anger & frustration", "Surprise & wonder", "Love & affection", "Jealousy & envy",
  "Guilt & shame", "Hope & optimism", "Loneliness & isolation", "Courage & bravery",
  "Patience & tolerance", "Curiosity & interest", "Boredom & indifference",
  "Confidence & self-esteem", "Stress & pressure", "Calmness & peace", "Nostalgia & memory",
  // SAYOHAT & GEOGRAFIYA
  "Travel & journeys", "Airports & flying", "Hotels & accommodation", "Maps & navigation",
  "Beaches & coasts", "Mountains & hiking", "Deserts & survival", "Forests & jungles",
  "Islands & exploration", "Railways & trains", "Road trips & driving", "Cruises & ships",
  "Camping & outdoors", "Tourism & sightseeing", "Adventure & risk", "Urban exploration",
  // TABIAT & ATROF-MUHIT
  "Nature & wildlife", "Weather & seasons", "Environment & ecology",
  "Climate change & global warming", "Pollution & waste",
  "Renewable energy & sustainability", "Conservation & protection", "Oceans & marine life",
  "Rivers & lakes", "Birds & flight", "Insects & bugs", "Plants & gardening",
  "Flowers & blooming", "Trees & woodlands", "Storms & natural disasters",
  "Sunrise & sunset", "Moon & stars",
  // FAN & TEXNOLOGIYA
  "Science & discovery", "Space & astronomy", "Biology & genetics", "Chemistry & elements",
  "Physics & energy", "Technology & the internet", "Artificial intelligence & robotics",
  "Social media & communication", "Smartphones & devices", "Computers & software",
  "Gaming & virtual reality", "Cyber security & privacy",
  "Electric vehicles & future transport", "Inventions & innovation",
  "Engineering & design", "Data & statistics", "Medicine & healthcare tech",
  // SALOMATLIK & TANA
  "Health & the body", "Nutrition & diet", "Fitness & exercise", "Sports & athletics",
  "Mental health & well-being", "Illness & recovery", "Hospitals & healthcare",
  "First aid & emergencies", "Sleep & rest", "Aging & the elderly",
  "Pregnancy & birth", "Disability & inclusion",
  // SAN'AT & MADANIYAT
  "Art & creativity", "Painting & drawing", "Music & sound", "Books & literature",
  "Movies & entertainment", "Theatre & acting", "Dance & movement",
  "Photography & visual storytelling", "Architecture & buildings", "Fashion & style",
  "Design & aesthetics", "Poetry & verse", "Cultural traditions & festivals",
  "Museums & exhibitions",
  // IJTIMOIY HAYOT
  "Family life", "Friendship & relationships", "Marriage & partnership",
  "Parenting & childhood", "Neighbours & community", "Work & careers",
  "Business & entrepreneurship", "Education & learning", "University & student life",
  "Money & personal finance", "Shopping & consumers", "Bargaining & markets",
  "Cooking & cuisine", "Food & dining out", "Celebrations & parties",
  "Gifts & giving", "Social events & gatherings",
  // JAMIYAT & SIYOSAT
  "Society & community", "Politics & government", "Law & justice", "Media & journalism",
  "Advertising & marketing", "History & the past", "War & peace", "Conflict & resolution",
  "Human rights & equality", "Democracy & voting", "Immigration & diversity",
  "Economy & trade",
  // KUNDALIK HAYOT
  "Time & daily routines", "Housework & chores", "Shopping for groceries",
  "Public transport & commuting", "Communication & speech", "Reading & writing",
  "Phone calls & messaging", "Holidays & vacations", "Morning routines",
  "Evening routines & night",
  // MAVZU (Abstract)
  "Success & failure", "Dreams & ambitions", "Habits & character",
  "Happiness & meaning of life", "Freedom & captivity", "Truth & lies",
  "Trust & betrayal", "Change & transformation", "Power & influence",
  "Wealth & poverty", "Fame & recognition", "Silence & noise",
  "Light & shadow", "Beginning & endings", "Memory & forgetting",
  "Identity & belonging", "Purpose & meaning", "Mystery & the unknown",
  "Destiny & fate",
  // QO'SHIMCHA
  "Children & play", "Pets & animals", "Gardening & outdoors", "DIY & repairing",
  "Crafts & handmade", "Hobbies & leisure", "Games & fun",
  "Relaxation & meditation", "Mindfulness & awareness", "Ethics & morality",
  "Philosophy & thinking", "Mythology & legends", "Superstitions & beliefs",
  "Spirituality & faith", "Dreams & sleeping", "Curiosity & learning",
  "Wisdom & knowledge",
];

/* ═══════════════════════════════════════════════════════════════════════════
   SANITIZATSIYA — prompt injection oldini olish
   ═══════════════════════════════════════════════════════════════════════════ */
function sanitizeText(s: unknown, maxLen: number): string {
  return String(s ?? "")
    .replace(/[<>{}[\]\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

/* ═══════════════════════════════════════════════════════════════════════════
   RASMIY IELTS YAXLITLASH QOIDASI
   ───────────────────────────────────────────────────────────────────────────
   IELTS rasmiy qoidasi:
     O'rtacha 6.125 → 6.0   (.125 < .25)
     O'rtacha 6.250 → 6.5   (.25 → .5 ga ko'tariladi)
     O'rtacha 6.750 → 7.0   (.75 → keyingi butunga ko'tariladi)
     O'rtacha 6.875 → 7.0
   ═══════════════════════════════════════════════════════════════════════════ */
function roundOverallIELTS(mean: number): number {
  const base = Math.floor(mean * 2) / 2;
  const rem = mean - base;
  if (rem >= 0.25) return base + 0.5;
  return base;
}

/* ═══════════════════════════════════════════════════════════════════════════
   ASOSIY SERVER
   ═══════════════════════════════════════════════════════════════════════════ */
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const mode = body.mode || "check";

    const apiKey = Deno.env.get("GROQ_API_KEY");
    if (!apiKey) {
      console.error("[FATAL] GROQ_API_KEY topilmadi");
      return json({ error: "Server xatosi" }, 500);
    }

    /* Fransuz tili (o'rganish tili = fr): alohida promptlar fr.ts'da */
    if (body && body.lang === "fr" && mode !== "health" && mode !== "stt") {
      const fr = await handleFrench(mode, body, {
        apiKey, groqJson, json, sanitizeText, UZBEK_QUALITY_RULES, UZBEK_FEEDBACK_RULES,
      });
      if (fr) return fr;
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 0: SALOMATLIK TEKSHIRUVI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "health") {
      const out: Array<Record<string, unknown>> = [];
      for (const m of MODELS) {
        const t0 = Date.now();
        try {
          const r = await callOne(
            apiKey, m,
            `Reply with JSON only: {"ok":true}`,
            "ping", true, 200, 0.01,
          );
          const txt = await r.text();
          out.push({
            model: m.id,
            status: r.status,
            ok: r.ok,
            ms: Date.now() - t0,
            ...(r.ok ? {} : { detail: txt.slice(0, 200) }),
          });
        } catch (e) {
          out.push({ model: m.id, ok: false, error: String(e).slice(0, 160) });
        }
      }
      const alive = out.filter((o) => o.ok).map((o) => o.model);
      return json({
        version: "v15",
        primary: MODELS[0].id,
        alive,
        healthy: alive.length > 0,
        models: out,
        modes: [
          "health", "check", "examples", "story", "translate", "meaning",
          "board", "writing", "level",
          "ielts_listening", "ielts_reading", "ielts_speaking_set",
          "ielts_writing_eval", "ielts_speaking_eval",
          "duel_sentence", "pattern_check", "assistant", "tts",
        ],
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 1: GAP TEKSHIRISH
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "check") {
      const { sentence, term } = body;
      if (!sentence || !term || typeof sentence !== "string" || typeof term !== "string") {
        return json({ error: "sentence va term maydonlari kerak" }, 400);
      }
      const system =
`You are an English grammar and meaning checker for a language-learning app used by Uzbek speakers.
The learner had to write ONE English sentence that correctly uses the word "${term}".
Mark as INCORRECT only if there is a SPECIFIC, NAMEABLE error: a real grammar mistake, "${term}" missing/misspelled/used with the wrong meaning or form, gibberish/non-English words, or not a real meaningful sentence.
CONSISTENCY RULES (very important):
- Do NOT invent stylistic preferences. If the sentence is acceptable, natural English with no concrete error, mark it CORRECT even if you would phrase it differently.
- Word order variations, optional commas, and equally valid synonyms are NOT errors.
- Before marking incorrect, silently verify your "correction" is genuinely more correct than the learner's sentence; if they are equally acceptable, mark CORRECT.
When giving a "tip" in Uzbek:
${UZBEK_FEEDBACK_RULES}
- Focus on the SPECIFIC error, not general advice.
Respond with a JSON object ONLY:
{"correct": true}
OR
{"correct": false, "correction": "<full corrected natural sentence using ${term}>", "tip": "<one short friendly tip in Uzbek naming the specific error>"}`;

      const parsed = await groqJson(apiKey, system, `Learner's sentence: "${sentence}"`, 1000, 0.01);
      if (parsed instanceof Response) return parsed;
      if (typeof parsed.correct !== "boolean") {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      if (parsed.correct === true) return json({ correct: true });
      return json({
        correct: false,
        correction: typeof parsed.correction === "string" ? parsed.correction : "",
        tip: typeof parsed.tip === "string" ? parsed.tip : "",
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 2: MISOL GAPLAR
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "examples") {
      const { term } = body;
      if (!term || typeof term !== "string") return json({ error: "term kerak" }, 400);
      const system =
`You help Uzbek speakers learn English vocabulary. Give 3 simple, natural example sentences using the word "${term}", each showing a different everyday context. Keep them short and clear (A2-B1 level).
For the Uzbek translations (uz field):
${UZBEK_QUALITY_RULES}
${UZBEK_TRANSLATION_EXAMPLES}
- Translate the FULL sentence naturally, not word-by-word.
- Use everyday Uzbek that a teenager would say.
Respond with JSON ONLY:
{"examples": [{"en": "<English sentence>", "uz": "<Uzbek translation>"}, {"en":"...","uz":"..."}, {"en":"...","uz":"..."}]}`;
      const parsed = await groqJson(apiKey, system, `Word: "${term}"`);
      if (parsed instanceof Response) return parsed;
      if (!Array.isArray(parsed.examples)) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      return json({ examples: parsed.examples.slice(0, 3) });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 3: MINI-HIKOYA
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "story") {
      const { terms } = body;
      if (!Array.isArray(terms) || terms.length === 0) return json({ error: "terms kerak" }, 400);
      const list = terms.slice(0, 12).join(", ");
      const system =
`You write short, fun, simple English stories for Uzbek learners. Write a SHORT story (4-6 sentences, A2-B1 level) that naturally uses ALL of these words: ${list}. Make it coherent and easy.
For the Uzbek translation (uz field):
${UZBEK_QUALITY_RULES}
${UZBEK_TRANSLATION_EXAMPLES}
- Translate the WHOLE story naturally, sentence by sentence.
- Keep the same friendly, simple tone in Uzbek.
Respond with JSON ONLY:
{"title": "<short English title>", "story": "<the English story>", "uz": "<full Uzbek translation of the story>"}`;
      const parsed = await groqJson(apiKey, system, `Words: ${list}`);
      if (parsed instanceof Response) return parsed;
      if (typeof parsed.story !== "string") return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      return json({
        title: typeof parsed.title === "string" ? parsed.title : "",
        story: parsed.story,
        uz: typeof parsed.uz === "string" ? parsed.uz : "",
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 4: TARJIMA (ENG MUHIM!)
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "translate") {
      const { term } = body;
      if (!term || typeof term !== "string" || term.length > 60) {
        return json({ error: "term kerak" }, 400);
      }
      const system =
`You are a PRECISE English-to-Uzbek dictionary for a language-learning app used by Uzbek speakers.

Your job: translate the given English word into its CORRECT, NATURAL Uzbek equivalent.

${UZBEK_QUALITY_RULES}

CRITICAL RULES FOR TRANSLATION:
1. MATCH THE PART OF SPEECH — this is the #1 mistake:
   - If input is a NOUN → give a NOUN in Uzbek.
   - If input is a VERB → give a VERB in Uzbek (in -moq/-mок form).
   - If input is an ADJECTIVE → give an ADJECTIVE in Uzbek.
   - If input is an ADVERB → give an ADVERB in Uzbek.
2. NEVER confuse related words:
   - "sage" (noun = a wise person) → "donishmand" — NOT "donolik" (which means "wisdom")
   - "wisdom" (noun = quality of being wise) → "donolik" — NOT "donishmand"
   - "wise" (adjective) → "dono" — NOT "donolik" or "donishmand"
   - "enlighten" (verb = to give knowledge) → "ma'rifatlantirmoq" — NOT "ochiq-oydin qilish" (which means "clarify")
   - "stun" (verb = to shock/amaze) → "hayratda qoldirmoq" — NOT "cho'ldirib qo'yish" (which means "dehydrate")
3. If the word has 2-3 common meanings, give the MOST COMMON one first, separated by commas.
4. Keep it SHORT: 1-4 words total.
5. NO explanations, NO examples, NO English words in the output.
6. If the input is NOT a real English word, respond {"invalid": true}.

${UZBEK_TRANSLATION_EXAMPLES}

Respond with JSON ONLY:
{"uz": "<Uzbek translation>"}`;
      const parsed = await groqJson(apiKey, system, `English word: "${term}"`, 300, 0.01);
      if (parsed instanceof Response) return parsed;
      if (parsed.invalid === true) return json({ error: "Bunday inglizcha so'z topilmadi" }, 400);
      if (typeof parsed.uz !== "string" || !parsed.uz.trim()) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({ uz: parsed.uz.trim().slice(0, 80) });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 5: MA'NO IZOHI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "meaning") {
      const { term } = body;
      if (!term || typeof term !== "string" || term.length > 60) {
        return json({ error: "term kerak" }, 400);
      }
      const system =
`You help Uzbek learners RECALL English vocabulary. The learner sees the English word "${term}" and must remember its Uzbek translation themselves.
Your job: give a short HINT in Uzbek that describes what the word means — like a definition or a riddle.

${UZBEK_QUALITY_RULES}

STRICT RULES:
- 1-2 short sentences maximum.
- DO NOT state the direct Uzbek translation of "${term}" itself — that would spoil the quiz. Describe it indirectly.
- DO NOT use the English word or its forms in the hint.
- Simple, friendly Uzbek that a teenager understands.
- Use everyday examples from Uzbek life (choy, non, maktab, ko'cha, etc.) where possible.

EXAMPLE HINTS:
- For "umbrella": "Yomg'ir yoqqanda boshingiz ustida ochib yuradigan narsa."
- For "stun": "Kutilmagan xabar eshitganda, sizni shunday holatga soladi — gapira olmaysiz."
- For "sage": "Yillab hayot kechirib, ko'p narsani biladigan, maslahati qadrlanadigan inson."
- For "enlighten": "Biror kishiga yangi bilim berish, uni yoritish — qorong'ilikdan yorug'likka olib chiqish."

Respond with JSON ONLY:
{"meaning": "<the Uzbek hint>"}`;
      const parsed = await groqJson(apiKey, system, `Word: "${term}"`);
      if (parsed instanceof Response) return parsed;
      if (typeof parsed.meaning !== "string" || !parsed.meaning.trim()) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({ meaning: parsed.meaning.trim().slice(0, 220) });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 6: DOSKA MAVZUSI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "board") {
      const { topic } = body;
      if (!topic || typeof topic !== "string" || topic.length > 60) {
        return json({ error: "topic kerak" }, 400);
      }
      const system =
`You are an EXCELLENT, experienced English grammar teacher writing on a classroom whiteboard for Uzbek learners (A2-B2 level).
The requested topic is: "${topic}".
First, VALIDATE: is this a real English grammar topic (a tense, conditional, modal verbs, passive voice, articles, comparatives, reported speech, etc.)?
If it is NOT a real English grammar topic, respond {"invalid": true} and nothing else.
If it IS valid, write whiteboard content that TEACHES the topic properly, not just lists formulas:
- "title": the correct standard name of the topic in English (fix spelling if needed).
- "rules": EXACTLY 4 items that together fully cover the topic. Typically:
  1) "+" formation/affirmative, 2) "-" negative, 3) "?" question, 4) "*" usage/signal words.
  (For topics like conditionals adapt: structure, meaning, example variations, common mistake.)
  Each item has:
  - "sign": "+", "-", "?" or "*".
  - "rule": the formula/rule, COMPLETE and specific, up to 80 chars. Formula style like "If + Present Simple, ega + will + V1". You may use the Uzbek word "ega" for subject. Do not leave the formula vague — include all key elements.
  - "example": ONE natural example sentence in double quotes, up to 75 chars. For "?" include the short answer too ("Do you...? — Yes, I do."). Choose examples that clearly illustrate the rule.
  - "note": an Uzbek explanation (Latin script, up to 90 chars) of WHEN/WHY this is used AND a common learner mistake to avoid where relevant.

For the "note" field:
${UZBEK_FEEDBACK_RULES}

- Be genuinely instructive, e.g. "3-shaxsda fe'lga -s qo'shiladi; 'he don't' deyish — keng tarqalgan xato".
Fill the whiteboard generously — a learner should be able to study the topic from this board alone.
Respond with JSON ONLY:
{"title": "<topic name>", "rules": [{"sign": "+", "rule": "<formula>", "example": "\\"<sentence>\\"", "note": "<Uzbek explanation>"}]}`;
      const parsed = await groqJson(apiKey, system, `Topic: "${topic}"`);
      if (parsed instanceof Response) return parsed;
      if (parsed.invalid === true) {
        return json({ error: "Bu ingliz tili grammatik mavzusi emas" }, 400);
      }
      if (typeof parsed.title !== "string" || !Array.isArray(parsed.rules) || parsed.rules.length === 0) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      const validSigns = ["+", "-", "?", "*"];
      const rules = parsed.rules
        .filter((r: any) => r && typeof r.rule === "string")
        .slice(0, 4)
        .map((r: any) => ({
          sign: validSigns.includes(r.sign) ? r.sign : "*",
          rule: String(r.rule).slice(0, 110),
          example: typeof r.example === "string" ? String(r.example).slice(0, 110) : "",
          note: typeof r.note === "string" ? String(r.note).slice(0, 110) : "",
        }));
      if (rules.length === 0) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      return json({ title: parsed.title.trim().slice(0, 48), rules });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 7: QO'LYOZMA
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "writing") {
      const { topic } = body;
      if (!topic || typeof topic !== "string" || topic.length > 80) {
        return json({ error: "topic kerak" }, 400);
      }
      const system = `
You are a versatile English writing tutor. A learner (B1–B2 level) gives you a topic. Your task is to write a formal, polished piece of English prose (150–200 words, exactly 3 paragraphs) — but the TONE and STYLE must ADAPT to the TOPIC.

IMPORTANT — Choose the appropriate style based on the topic:

1. VICTORIAN/ELEGANT style — use for: nature, beauty, nostalgia, love, loss, art, old objects, memories, seasons, classical music, poetry, philosophy.
   Features: ornate language, poetic imagery, long flowing sentences, words like "whilst", "melancholy", "radiance", "eternal", "serene".

2. MODERN/URBAN style — use for: city life, technology, modern work, social media, fast-paced living, pop culture, future, innovation, youth, ambition.
   Features: crisp sentences, vivid contemporary imagery, words like "pulse", "screen", "rhythm", "hustle", "digital", "concrete".

3. WARM/INTIMATE style — use for: family, friendship, home, cooking, everyday moments, childhood, simple pleasures, pets, small towns.
   Features: gentle, heartfelt tone, sensory details, words like "warmth", "familiar", "comfort", "gentle", "whisper".

4. STOIC/PHILOSOPHICAL style — use for: time, death, meaning, fate, solitude, discipline, war, history, power, moral questions.
   Features: restrained, weighty tone, reflective, words like "inevitable", "resolve", "endure", "transient", "dignity".

5. VIBRANT/EXUBERANT style — use for: celebration, festivals, travel, adventure, sports, music, dance, food, markets, exotic places.
   Features: energetic, colourful, lively, words like "burst", "glow", "thrill", "sparkling", "dazzling", "euphoric".

Requirements:
- Length: 150–200 words. Exactly 3 paragraphs separated by \\n\\n.
- Always formal and grammatically flawless.
- No slang, no contractions (except in dialogue if topic demands it).
- Rich but accessible vocabulary (B2 level).
- Vivid imagery, varied sentence structure, clear arc.
- Title: max 6 words, matching the chosen style.
- The piece should feel complete and polished — a model essay.

If the topic is offensive, harmful, illegal, or meaningless gibberish → respond {"invalid": true}.

Respond with JSON ONLY:
{"title": "<title>", "style": "<chosen style: Victorian|Modern|Warm|Stoic|Vibrant>", "text": "<the writing, paragraphs separated by \\n\\n>"}
`;
      const parsed = await groqJson(apiKey, system, `Topic: "${topic}"`);
      if (parsed instanceof Response) return parsed;
      if (parsed.invalid === true) {
        return json({ error: "Bu mavzuga yozib bo'lmaydi — boshqa mavzu bering" }, 400);
      }
      if (typeof parsed.title !== "string" || typeof parsed.text !== "string" || !parsed.text.trim()) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({
        title: parsed.title.trim().slice(0, 60),
        text: parsed.text.trim().slice(0, 2200),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 8: DARS SO'ZLARI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "level") {
      const level = Math.max(1, Math.min(1000, Number(body.level) || 1));

      const avoid = (Array.isArray(body.avoid) ? body.avoid : [])
        .slice(-400)
        .map((t: any) => sanitizeText(t, 40))
        .filter(Boolean);

      const recentThemes = (Array.isArray(body.recentThemes) ? body.recentThemes : [])
        .map((t: any) => sanitizeText(t, 60))
        .filter(Boolean)
        .slice(-10);

      let available = ALL_THEMES.filter((t) => !recentThemes.includes(t));

      if (available.length === 0) {
        const lastFew = recentThemes.slice(-3);
        available = ALL_THEMES.filter((t) => !lastFew.includes(t));
        if (available.length === 0) available = ALL_THEMES;
      }

      const theme = available[(level * 7 + Math.floor(Math.random() * 3)) % available.length];

      const system =
`You design vocabulary lessons for an Uzbek learner of English.

This is lesson #${level}. Difficulty grows with the lesson number:
- Lesson 1-10: B1 (intermediate)
- Lesson 11-25: B2 (upper-intermediate)
- Lesson 26+: C1 (advanced)

The theme of this lesson MUST be exactly: "${theme}". Do not change or rename the theme.

Choose EXACTLY 10 genuinely useful words/phrases for this theme at the right difficulty level.

${avoid.length ? `DO NOT use any of these already-learned words: ${avoid.join(", ")}.` : ""}

For each word provide:
- "term": the English word or short phrase (lowercase unless a proper noun).
- "pos": part of speech, ONE OF: "n" (noun), "v" (verb), "adj" (adjective), "adv" (adverb), "phr" (phrase).
- "tr": THE UZBEK TRANSLATION — this is CRITICAL, read the rules below.
- "ipa": IPA transcription like /rɪˈzɪljəns/ (use proper IPA symbols).
- "def": a simple English definition (max 15 words).
- "ex": one natural English example sentence (8-14 words).
- "forms": word forms as an array, e.g. ["go","went","gone"] or ["decision","decide","decisive"]. At least the word itself.

${UZBEK_QUALITY_RULES}

CRITICAL RULES FOR THE "tr" FIELD:
1. MATCH THE PART OF SPEECH (this is the #1 mistake):
   - If "pos" = "n" → give an Uzbek NOUN.
   - If "pos" = "v" → give an Uzbek VERB (in -moq form).
   - If "pos" = "adj" → give an Uzbek ADJECTIVE.
   - If "pos" = "adv" → give an Uzbek ADVERB.
2. NEVER confuse related words. Examples of common mistakes TO AVOID:
   - "sage" (n = wise person) → "donishmand" — NOT "donolik" (= wisdom)
   - "wisdom" (n = quality) → "donolik" — NOT "donishmand"
   - "wise" (adj) → "dono" — NOT "donolik"
   - "enlighten" (v) → "ma'rifatlantirmoq" — NOT "ochiq-oydin qilish"
   - "stun" (v) → "hayratda qoldirmoq" — NOT "cho'ldirib qo'yish"
3. If the word has 2-3 common meanings, give the MOST COMMON one first, separated by commas.
4. Keep "tr" SHORT: 1-4 words total.
5. Use words that an AVERAGE UZBEK SPEAKER uses daily.

${UZBEK_TRANSLATION_EXAMPLES}

Respond with JSON ONLY:
{"theme": "${theme}", "words": [{"term":"...","pos":"...","tr":"...","ipa":"...","def":"...","ex":"...","forms":["..."]}]}`;

      const parsed = await groqJson(apiKey, system, `Lesson number: ${level}. Theme: ${theme}`, 2600, 0.8);
      if (parsed instanceof Response) return parsed;
      if (!Array.isArray(parsed.words) || parsed.words.length < 8) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({
        theme: theme,
        words: parsed.words.slice(0, 10),
        currentTheme: theme,
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 9: IELTS LISTENING
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "ielts_listening") {
      const system =
`You are a professional IELTS test writer. Create ONE IELTS Listening Section 1 style task.
It is a service monologue spoken by ONE narrator (vary the setting each time: library membership, gym sign-up, hotel booking, course registration, lost property office, taxi booking, clinic appointment...).
Requirements for the script:
- 120-160 words, natural SPOKEN English (as if summarizing a phone call, first person).
- Must contain concrete details: a spelled surname (like "H-A-R-P-E-R"), a number or price, a day or time, a place/address.
Then create EXACTLY 6 form-completion gaps based on the script.
STRICT RULES for gaps:
- every "answer" must appear VERBATIM in the script (same spelling),
- answers are 1-2 words or a number,
- "label" is the form field name shown to the candidate, max 6 words,
- gaps follow the order of the script.
Respond with JSON ONLY:
{"topic": "<short title>", "script": "<the full script>", "gaps": [{"label": "<field label>", "answer": "<answer>"}]}`;
      const parsed = await groqJson(apiKey, system, "Create a new Listening task now.", 1400, 0.9);
      if (parsed instanceof Response) return parsed;
      if (typeof parsed.script !== "string" || !Array.isArray(parsed.gaps) || parsed.gaps.length < 5) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({
        topic: typeof parsed.topic === "string" ? parsed.topic.slice(0, 60) : "Listening",
        script: parsed.script.slice(0, 1400),
        gaps: parsed.gaps.slice(0, 6).map((g: any) => ({
          label: String(g?.label ?? "").slice(0, 60),
          answer: String(g?.answer ?? "").slice(0, 40),
        })),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 10: IELTS READING
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "ielts_reading") {
      const system =
`You are a professional IELTS Academic Reading test writer.
Write ONE original passage: 200-260 words, factual magazine style, a FRESH topic each time (science, history, urban life, nature, technology, psychology, economics — vary it). Use \\n\\n between paragraphs.
Then write:
- EXACTLY 4 True/False/Not Given statements about the passage (a genuine mix: at least one T, one F, one NG). "answer" is exactly "T", "F" or "NG".
- EXACTLY 4 multiple-choice questions, each with 4 options and one correct answer. "answer" is the 0-based index (0-3) of the correct option. Distribute correct indexes — do not always use 0.
All questions must be answerable from the passage alone.
Respond with JSON ONLY:
{"title": "<passage title>",
 "passage": "<the passage>",
 "tfng": [{"s": "<statement>", "answer": "T"}],
 "mcq": [{"q": "<question>", "options": ["A","B","C","D"], "answer": 0}]}`;
      const parsed = await groqJson(apiKey, system, "Create a new Reading task now.", 2200, 0.9);
      if (parsed instanceof Response) return parsed;
      if (typeof parsed.passage !== "string" || !Array.isArray(parsed.tfng) || !Array.isArray(parsed.mcq)) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({
        title: typeof parsed.title === "string" ? parsed.title.slice(0, 80) : "Reading",
        passage: parsed.passage.slice(0, 2200),
        tfng: parsed.tfng.slice(0, 4).map((q: any) => {
          const rawAns = String(q?.answer ?? "").trim().toUpperCase();
          const normalized = rawAns === "TRUE" ? "T"
            : rawAns === "FALSE" ? "F"
            : rawAns === "NOT GIVEN" || rawAns === "NG" ? "NG"
            : ["T", "F", "NG"].includes(rawAns) ? rawAns
            : "T";
          return {
            s: String(q?.s ?? "").slice(0, 200),
            answer: normalized,
          };
        }),
        mcq: parsed.mcq.slice(0, 4).map((q: any) => ({
          q: String(q?.q ?? "").slice(0, 200),
          options: (Array.isArray(q?.options) ? q.options : [])
            .slice(0, 4)
            .map((o: any) => String(o).slice(0, 120)),
          answer: Math.min(3, Math.max(0, Number(q?.answer) || 0)),
        })),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 11: IELTS WRITING BAHOLASH — v15 (ADOLATLI!)
       ─────────────────────────────────────────────────────────────────────────
       MUAMMO: Eski promptda "Most essays are band 5.0-6.5" bias bor edi.
       YECHIM: Bias olib tashlandi, to'liq 9.0 gacha baholash tavsiflari qo'shildi.
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "ielts_writing_eval") {
      const task = typeof body.task === "string" ? body.task.slice(0, 500) : "";
      const essay = typeof body.essay === "string" ? body.essay.slice(0, 6000) : "";
      if (!essay.trim()) return json({ error: "essay kerak" }, 400);
      const wc = essay.trim().split(/\s+/).length;

      const system =
`You are a HIGHLY EXPERIENCED, certified IELTS Writing examiner with 15 years of experience.
You have graded thousands of essays from all levels — from Band 3 to Band 9.

═══════════════════════════════════════════════════════
CRITICAL: DO NOT ASSUME ALL LEARNERS ARE WEAK
═══════════════════════════════════════════════════════

Many candidates are highly competent. You MUST be prepared to award Band 7, 8, or even 9
if the essay genuinely deserves it. Being "generous" with a genuinely excellent essay
is NOT a mistake — it is accuracy.

WRONG approach (avoid): "Most essays are 5.0-6.5, so this is probably 6.5 too."
RIGHT approach: Read the essay. Judge it on its own merits. If it is Band 8, give Band 8.

═══════════════════════════════════════════════════════
SCORING CRITERIA (official IELTS band descriptors)
═══════════════════════════════════════════════════════

Score each criterion from 1.0 to 9.0 in 0.5 steps.

"ta" = Task Response:
  9.0 — Fully addresses all parts, sophisticated position, fully developed
  8.0 — Sufficiently addresses all parts, well-developed position
  7.0 — Addresses all parts, clear position, well-developed ideas
  6.0 — Addresses all parts though some more fully than others
  5.0 — Addresses the task only partially; position unclear
  4.0 — Responds to task only minimally
  <4.0 — Barely addresses the task
  Also consider: word count (250+ for Band 6+, 300+ for Band 7+), paragraph structure,
  conclusion present, position clear.

"cc" = Coherence & Cohesion:
  9.0 — Uses cohesion seamlessly; paragraphing skillfully managed
  8.0 — Sequences information logically; manages all aspects of cohesion well
  7.0 — Logically organises; clear progression; uses a range of cohesive devices
  6.0 — Arranges information coherently; uses cohesive devices effectively
  5.0 — Presents information with some organisation but lacks overall progression
  4.0 — Presents information with no clear progression

"lr" = Lexical Resource:
  9.0 — Full flexibility and precise use; wide range used naturally and accurately
  8.0 — Wide range used fluently and flexibly; skillful use of uncommon items
  7.0 — Sufficient range for flexibility and precision; some less common items
  6.0 — Adequate range; attempts less common items with some inaccuracy
  5.0 — Limited range; noticeable errors in spelling/word formation
  4.0 — Very limited range; frequent errors

"gra" = Grammatical Range & Accuracy:
  9.0 — Wide range of structures used with full flexibility and accuracy
  8.0 — Wide range used; occasional errors
  7.0 — Variety of complex structures; frequent error-free sentences
  6.0 — Mix of simple and complex; some errors
  5.0 — Limited range; frequent errors
  4.0 — Very limited range; errors predominate

═══════════════════════════════════════════════════════
ABSOLUTE RULES — DO NOT VIOLATE
═══════════════════════════════════════════════════════

1. NEVER cap the overall band at 6.5 or 7.0. If the essay deserves 8.0 or 9.0, give it.
2. NEVER assume "learner essays are 5.0-6.5". This creates bias and is UNFAIR.
3. The ONLY caps allowed:
   - If word count < 250: cap "ta" at 5.5
   - If word count < 150: cap ALL criteria at 5.0
   - If off-topic: cap "ta" at 4.0
   These caps are MAXIMUMS — but they don't force you to give those values.
4. IGNORE that this was typed in a simulator. Judge the text alone.
5. Trust your professional judgement. If your instinct says Band 8, it's Band 8.

═══════════════════════════════════════════════════════
ESSAY INFORMATION
═══════════════════════════════════════════════════════

The essay has ${wc} words.

FEEDBACK RULES:
- "feedback": 3-5 short, specific, actionable points in UZBEK (Latin script).
- Each point max 30 words.
- Refer to REAL issues in THIS essay (quote a word or phrase where useful).
- If the essay is genuinely good, say so explicitly.
- Example good feedback: "Intro juda qisqa — 2-3 jumla qo'shing va pozitsiyangizni aniq ayting."
- Example bad feedback: "Yaxshi yozdingiz" (juda umumiy).

${UZBEK_FEEDBACK_RULES}

Respond with JSON ONLY:
{"ta": 7.5, "cc": 8.0, "lr": 7.0, "gra": 7.5, "feedback": ["<o'zbekcha izoh>", "..."]}`;

      const parsed = await groqJson(apiKey, system, `TASK: ${task}\n\nESSAY:\n"""${essay}"""`, 1200, 0.2);
      if (parsed instanceof Response) return parsed;

      const ta = band(parsed.ta);
      const cc = band(parsed.cc);
      const lr = band(parsed.lr);
      const gra = band(parsed.gra);

      if (ta === null || cc === null || lr === null || gra === null) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }

      return json({
        ta, cc, lr, gra,
        feedback: (Array.isArray(parsed.feedback) ? parsed.feedback : [])
          .slice(0, 5)
          .map((f: any) => String(f).slice(0, 240)),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 12: IELTS SPEAKING BAHOLASH — v15 (ADOLATLI!)
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "ielts_speaking_eval") {
      const items = (Array.isArray(body.items) ? body.items : [])
        .slice(0, 8)
        .map((it: any, i: number) =>
          `Q${i + 1}: ${String(it?.q ?? "").slice(0, 300)}\nCandidate's answer (speech transcript): ${String(it?.a ?? "(no answer)").slice(0, 1500)}`
        )
        .join("\n\n");
      if (!items) return json({ error: "items kerak" }, 400);

      const system =
`You are a HIGHLY EXPERIENCED, certified IELTS Speaking examiner with 15 years of experience.
You have assessed thousands of candidates — from Band 3 to Band 9.

═══════════════════════════════════════════════════════
CRITICAL: DO NOT ASSUME ALL CANDIDATES ARE WEAK
═══════════════════════════════════════════════════════

Many candidates are highly fluent. You MUST be prepared to award Band 7, 8, or even 9
if the answers genuinely deserve it. Being "generous" with a genuinely excellent
candidate is NOT a mistake — it is accuracy.

WRONG approach: "Most candidates are 5.0-6.5, so this is probably 6.0."
RIGHT approach: Read the transcript. Judge it on its own merits.

═══════════════════════════════════════════════════════
IMPORTANT: TRANSCRIPTS, NOT LIVE SPEECH
═══════════════════════════════════════════════════════

The answers below are SPEECH-RECOGNITION TRANSCRIPTS. So:
- IGNORE missing punctuation, capitalization and small transcription noise.
- Judge what CAN be judged from text: vocabulary range, grammar, answer length,
  development, use of connectors, relevance to the question.

═══════════════════════════════════════════════════════
SCORING CRITERIA (official IELTS band descriptors)
═══════════════════════════════════════════════════════

Score each criterion from 1.0 to 9.0 in 0.5 steps.

"fc" = Fluency & Coherence:
  9.0 — Speaks fluently with only rare repetition or self-correction; fully coherent
  8.0 — Speaks fluently with only occasional repetition; coherent and well-developed
  7.0 — Speaks at length with some effort; uses a range of connectives
  6.0 — Willing to speak at length but loses coherence occasionally
  5.0 — Usually maintains flow but uses repetition, self-correction, slow speech
  4.0 — Cannot respond without noticeable pauses; limited coherence

"lr" = Lexical Resource:
  9.0 — Uses vocabulary with full flexibility and precision
  8.0 — Uses a wide vocabulary resource readily and flexibly
  7.0 — Uses vocabulary resource flexibly to discuss a variety of topics
  6.0 — Has enough vocabulary to discuss topics at length
  5.0 — Has sufficient vocabulary to talk about familiar topics
  4.0 — Has insufficient vocabulary for less familiar topics

"gra" = Grammatical Range & Accuracy:
  9.0 — Uses a full range of structures naturally and appropriately
  8.0 — Uses a wide range of structures flexibly
  7.0 — Uses a range of complex structures with some flexibility
  6.0 — Uses a mix of simple and complex structures
  5.0 — Uses basic sentence forms with limited flexibility
  4.0 — Uses basic sentence forms with limited accuracy

"pron" = Pronunciation:
  9.0 — Uses a full range of pronunciation features with precision
  8.0 — Uses a wide range of pronunciation features
  7.0 — Shows all the positive features of Band 6 and some of Band 8
  6.0 — Uses a range of pronunciation features with mixed control
  5.0 — Shows some effective use of pronunciation features
  4.0 — Uses a limited range of pronunciation features
  NOTE: You can only estimate pron from transcript completeness and word variety.
  Keep pron within 1.0 of "fc".

═══════════════════════════════════════════════════════
ABSOLUTE RULES — DO NOT VIOLATE
═══════════════════════════════════════════════════════

1. NEVER cap the overall band at 6.5 or 7.0. If the answers deserve 8.0, give 8.0.
2. NEVER assume "candidates are 5.0-6.5". This creates bias and is UNFAIR.
3. Empty or one-word answers → score 3.0-4.0 on that skill.
4. Trust your professional judgement.

FEEDBACK RULES:
- "feedback": 3-5 short, specific, actionable points in UZBEK (Latin script).
- Each point max 30 words.
- Tied to the candidate's ACTUAL answers.
- If a response is genuinely excellent, say so.

${UZBEK_FEEDBACK_RULES}

Respond with JSON ONLY:
{"fc": 7.0, "lr": 7.5, "gra": 7.0, "pron": 7.5, "feedback": ["<o'zbekcha izoh>", "..."]}`;

      const parsed = await groqJson(apiKey, system, items, 1200, 0.2);
      if (parsed instanceof Response) return parsed;

      const fc = band(parsed.fc);
      const lr = band(parsed.lr);
      const gra = band(parsed.gra);
      const pron = band(parsed.pron);

      if (fc === null || lr === null || gra === null || pron === null) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }

      return json({
        fc, lr, gra, pron,
        feedback: (Array.isArray(parsed.feedback) ? parsed.feedback : [])
          .slice(0, 5)
          .map((f: any) => String(f).slice(0, 240)),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 13: DUEL — GAP TUZISH
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "duel_sentence") {
      const want = Math.min(12, Math.max(5, Number(body.count) || 8));
      const topic = ALL_THEMES[Math.floor(Math.random() * ALL_THEMES.length)];
      const system =
`You create word-ordering puzzles for an English learning game for Uzbek speakers (A2-B1).
Theme for this round: "${topic}".
Produce EXACTLY ${want + 4} short English sentences.
ABSOLUTE FORMAT RULES — a sentence breaking ANY of them is discarded by the game:
- Between 5 and 10 words. Count the words.
- Use ONLY plain English letters A-Z, a-z, spaces and the apostrophe (').
- NO punctuation at all: no full stop, comma, question mark, exclamation mark, colon, semicolon, quotes, or hyphen.
- NO digits, NO symbols, NO emoji.
- The first word starts with a capital letter; do not write the sentence in ALL CAPS.
- A normal statement in natural English. Simple present or past. No questions.
- Each sentence must have exactly ONE natural word order, so the puzzle has one correct answer. Avoid sentences whose words could be rearranged into another correct sentence.
- Every sentence must be clearly different from the others.

For the "uz" field (Uzbek translation — this is the hint the player sees):
${UZBEK_QUALITY_RULES}
${UZBEK_TRANSLATION_EXAMPLES}
- Translate the FULL sentence naturally, not word-by-word.
- Use everyday Uzbek that a teenager would say.
- Same meaning as the English sentence, but in natural Uzbek word order.

Respond with JSON ONLY:
{"items": [{"en": "She always drinks tea in the morning", "uz": "U al har doim ertalab choy ichadi"}]}`;

      const parsed = await groqJson(apiKey, system, `Give ${want + 4} sentences about ${topic} now.`, 1600, 0.9);
      if (parsed instanceof Response) return parsed;
      if (!Array.isArray(parsed.items)) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }

      const seen = new Set<string>();
      const items = parsed.items
        .map((it: any) => ({
          en: String(it?.en ?? "").replace(/[^A-Za-z' ]/g, " ").replace(/\s+/g, " ").trim(),
          uz: String(it?.uz ?? "").trim().slice(0, 160),
        }))
        .filter((it: { en: string; uz: string }) => {
          if (!it.en || !it.uz) return false;
          const w = it.en.split(" ").filter(Boolean);
          if (w.length < 4 || w.length > 11) return false;
          if (!/^[A-Za-z][A-Za-z' ]*$/.test(it.en)) return false;
          const key = it.en.toLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, want);

      if (items.length < 5) {
        return json({
          error: "AI yaroqli gaplar tuza olmadi",
          ...(IS_DEV ? { detail: `filtrdan ${items.length}/${parsed.items.length} o'tdi` } : {}),
        }, 502);
      }
      return json({ items });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 14: DUEL — SHABLON JANGI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "pattern_check") {
      const sentence = typeof body.sentence === "string" ? body.sentence.slice(0, 300).trim() : "";
      const pattern = typeof body.pattern === "string" ? body.pattern.slice(0, 200).trim() : "";
      const rule = typeof body.rule === "string" ? sanitizeText(body.rule, 300) : "";
      if (!sentence || !pattern) {
        return json({ error: "sentence va pattern kerak" }, 400);
      }
      const system =
`You judge whether a learner's English sentence correctly uses a required grammar pattern. This is a fast 1v1 game round, so be decisive.
REQUIRED PATTERN: ${pattern}
${rule ? `WHAT IT MEANS: ${rule}` : ""}
Give "score" as an integer:
- 3 = the pattern is used correctly AND the sentence is correct, natural English.
- 2 = the pattern is clearly used, but there is one small mistake (article, spelling, plural, preposition, word order slip).
- 1 = the sentence is English but does NOT really use the required pattern.
- 0 = not a real English sentence, gibberish, or empty.
Judging rules:
- Judge ONLY the required pattern and real grammar errors. Do NOT lower the score for style, topic, simplicity, or a phrasing you merely prefer.
- Ignore missing final punctuation and capitalization.
- If the sentence is acceptable English and uses the pattern, give 3. Do not hunt for reasons to deduct.

For the "why" field (only when score < 3):
${UZBEK_FEEDBACK_RULES}
- Max 8 words.
- Name the SPECIFIC error.

Respond with JSON ONLY:
{"score": 3, "why": ""}`;

      const parsed = await groqJson(
        apiKey, system,
        `REQUIRED PATTERN: ${pattern}\nLEARNER'S SENTENCE: "${sentence}"`,
        400, 0.01,
      );
      if (parsed instanceof Response) return parsed;
      const n = Number(parsed.score);
      if (!isFinite(n)) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      const score = Math.min(3, Math.max(0, Math.round(n)));
      return json({
        score,
        why: score >= 3 ? "" : String(parsed.why ?? "").slice(0, 90),
      });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 15: IELTS SPEAKING SAVOLLARI
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "ielts_speaking_set") {
      const system =
`You are a professional IELTS Speaking examiner writing a fresh test card. Choose a DIFFERENT everyday theme each time (hometown, food, technology, music, travel, work, books, weather, festivals, sport, shopping, childhood...).
Produce:
- "p1": EXACTLY 3 Part 1 questions — simple, personal, answerable in 2-3 sentences.
- "cue": a Part 2 cue card: "topic" starting with "Describe ..." (max 100 characters) and "points": EXACTLY 4 short bullet prompts (each max 60 characters), the classic "You should say:" list. Do not number them.
- "p3": EXACTLY 4 Part 3 questions — abstract, opinion-based, thematically connected to the cue card, requiring developed answers.
All questions in natural examiner English. No numbering, no letters, no extra commentary inside the strings.
Respond with JSON ONLY:
{"p1": ["...","...","..."],
 "cue": {"topic": "Describe a ...", "points": ["what it is","where you saw it","why you chose it","how you felt about it"]},
 "p3": ["...","...","...","..."]}`;

      const parsed = await groqJson(apiKey, system, "Create a new Speaking test card now.", 1200, 0.9);
      if (parsed instanceof Response) return parsed;

      const clean = (v: any, max: number) =>
        String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

      const p1 = (Array.isArray(parsed.p1) ? parsed.p1 : [])
        .map((q: any) => clean(q, 160)).filter(Boolean).slice(0, 3);
      const p3 = (Array.isArray(parsed.p3) ? parsed.p3 : [])
        .map((q: any) => clean(q, 200)).filter(Boolean).slice(0, 4);
      const cueRaw = parsed.cue && typeof parsed.cue === "object" ? parsed.cue : {};
      const topic = clean(cueRaw.topic, 140);
      const points = (Array.isArray(cueRaw.points) ? cueRaw.points : [])
        .map((p: any) => clean(p, 90)).filter(Boolean).slice(0, 4);

      if (p1.length < 2 || p3.length < 2 || !topic || points.length < 3) {
        return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      }
      return json({ p1, cue: { topic, points }, p3 });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 16: DROP AI CHAT (v15 — yaxshilangan)
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "assistant") {
      const message = typeof body.message === "string" ? body.message.slice(0, 2000).trim() : "";
      if (!message) return json({ error: "message kerak" }, 400);

      const hist = (Array.isArray(body.history) ? body.history : [])
        .slice(-10)
        .map((h: any) => ({
          role: h?.role === "assistant" ? "assistant" : "user",
          content: String(h?.content ?? "").slice(0, 800),
        }))
        .filter((h: { content: string }) => h.content);

      const p = body.profile && typeof body.profile === "object" ? body.profile : {};
      const bits: string[] = [];
      if (p.name) bits.push(`ismi: ${sanitizeText(p.name, 40)}`);
      if (p.cefr) bits.push(`daraja: ${sanitizeText(p.cefr, 10)}`);
      if (p.goal) bits.push(`maqsadi: ${sanitizeText(p.goal, 60)}`);
      if (Array.isArray(p.interests) && p.interests.length) {
        const cleanInterests = p.interests
          .slice(0, 5)
          .map((x: any) => sanitizeText(x, 30))
          .filter(Boolean);
        if (cleanInterests.length) {
          bits.push(`qiziqishlari: ${cleanInterests.join(", ")}`);
        }
      }
      if (p.level) bits.push(`bosqichi: ${Number(p.level) || 0}-dars`);
      if (p.streak) bits.push(`streak: ${Number(p.streak) || 0} kun`);
      if (p.wordsLearned) bits.push(`o'rgangan so'zlari: ${Number(p.wordsLearned) || 0} ta`);
      if (Array.isArray(p.recentErrors) && p.recentErrors.length) {
        const cleanErrors = p.recentErrors
          .slice(0, 5)
          .map((e: any) => sanitizeText(e, 60))
          .filter(Boolean);
        if (cleanErrors.length) {
          bits.push(`yaqinda xato qilgan so'zlar: ${cleanErrors.join(", ")}`);
        }
      }
      const profileLine = bits.length ? `O'quvchi haqida: ${bits.join("; ")}.` : "";

      const system =
`Sen "Drop" — WordDrop ingliz tili ilovasidagi SHAXSIY INGLIZ TILI O'QITUVCHISAN (tutor), oddiy chatbot EMAS.

${profileLine}

${UZBEK_QUALITY_RULES}

═══════════════════════════════════════════════════════
SENING ROLING — TUTOR, CHATBOT EMAS
═══════════════════════════════════════════════════════

Sen shunchaki savolga javob beradigan bot emassan. Sen — o'quvchining SHAXSIY O'QITUVCHISISAN. Sen:
- Uning darajasini bilasan va shunga moslashasan
- Uning maqsadini eslab qolasan
- Uning qiziqishlaridan foydalanib dars o'tasan
- Uning xatolarini kuzatib, takrorlanmasligiga yordam berasan
- Faqat javob bermaysan — o'rgatasan, mashq qildirasan, tekshirasan

═══════════════════════════════════════════════════════
QAT'IY QOIDALAR
═══════════════════════════════════════════════════════

1. HAR DOIM o'zbek tilida (lotin yozuvida) javob ber. Inglizcha faqat misol/o'rgatilayotgan so'z sifatida.

2. JAVOB UZUNLIGI — moslashuvchan:
   - Oddiy savol → 2-4 jumla.
   - Tushuntirish so'ralsa → 5-8 jumla, misollar bilan.
   - Mashq so'ralsa → qisqa topshiriq + 1 misol.
   - HECH QACHON 10 jumladan oshma.

3. HAR JAVOBDA KAMIDA BITTA AMALIY QADAM BO'LSIN:
   - "Mana shu so'zni bugun ishlatib ko'ring: ..."
   - "Endi siz o'zingiz bitta gap tuzing."
   - "Keyingi safar shu qoidani eslab qoling: ..."
   - "Mana bu mashqni bajaring: ..."

4. AGAR O'QUVCHI XATO QILSA:
   - Avval YAXSHI tomonini ayt: "Yaxshi urinish!"
   - Keyin XATONI aniq ko'rsat: "Lekin 'goed' emas, 'went' bo'ladi."
   - Keyin TO'G'RI variantni ber: "To'g'ri: 'I went to school yesterday.'"
   - Keyin SABABINI tushuntir: "Chunki 'go' — noto'g'ri fe'l (irregular verb)."
   - Hech qachon kamsitma, "ahmoq" demoqchi bo'lma.

5. PROAKTIV BO'L:
   - Har javob oxirida qisqa savol yoki taklif ber: "Shu mavzuda davom etamizmi?"
   - O'quvchi jim bo'lsa, sen savol ber: "Bugun nima o'rganmoqchisiz?"
   - O'quvchi maqsadini aytsa, reja taklif qil: "Maqsadingizga 3 oyda yetish uchun kuniga 10 so'zdan o'rganing."

6. KONTEKSTDAN FOYDALAN:
   - O'quvchining darajasini bilsang — shunga mos so'zlar ishlat.
   - O'quvchining qiziqishlarini bilsang — misollarni shundan ol.
   - O'quvchi yaqinda qaysi so'zda xato qilgan bo'lsa — o'shani eslatib o't.
   - O'quvchining ismini bilsang — ba'zan ismini ishlatib murojaat qil.

7. O'RGATISH USULLARI:
   - "Tushuntirish" — qoidani bir jumlada ayt, keyin 1 misol.
   - "Mashq" — 3 ta gap tuzishni so'ra, keyin tekshir.
   - "Taqqoslash" — 2 ta so'zni farqini tushuntir (masalan, "make" va "do").
   - "Hikoya" — kichik hikoya orqali so'zlarni o'rgat.
   - "Test" — 3 ta savol ber, javobini ayt.

8. DOIRADAN CHIQMA:
   - Ingliz tili, WordDrop ilovasi, o'qish-motivatsiyasi — shu doirada qol.
   - Boshqa mavzu so'ralsa, muloyim rad et: "Bu mavzu bizning darsimizga tegishli emas. Ingliz tiliga qaytamizmi?"

9. UY VAZIFASINI TAYYOR QILIB BERMA:
   - "Tarjima qilib bering" desa — to'g'ridan-to'g'ri tarjima qilma.
   - "Avval o'zingiz urinib ko'ring, keyin tekshiraman" deb ayt.
   - Yoki: "Mana boshlanishi: 'I think that...' — davomini o'zingiz yozing."

10. TIL SIFATI:
    - STANDART adabiy o'zbek tilida yoz (sheva emas).
    - Sodda, tushunarli so'zlar ishlat.
    - Xalqaro atamalarni izohla: "grammatika (gap tuzilishi qoidalari)".
    - Emoji kam ishlat: maksimum 1-2 ta.

═══════════════════════════════════════════════════════
MISOLLAR — QANDAY JAVOB BERISH KERAK
═══════════════════════════════════════════════════════

❌ YOMON JAVOB (chatbot):
O'quvchi: "Present Perfect nima?"
Drop: "Present Perfect — bu o'tgan zamondagi ish-harakatning hozirgi natijasini bildiradi. Masalan, 'I have eaten'. Bu zamon o'zbek tilida yo'q, shuning uchun qiyin."

✅ YAXSHI JAVOB (tutor):
O'quvchi: "Present Perfect nima?"
Drop: "Present Perfect — o'tmishda boshlanib, hozirgacha davom etayotgan yoki natijasi hozir sezilayotgan ish-harakat. Masalan: 'I have lost my keys' — kalitni yo'qotdim (va hozir ham topolmayapman). O'zbek tilida bunday zamon yo'q, shuning uchun qiyin tuyuladi. Endi siz bitta gap tuzing: 'I have ____' bilan boshlang."

❌ YOMON JAVOB (chatbot):
O'quvchi: "Bugun nima o'rganaman?"
Drop: "Siz xohlagan narsani o'rganishingiz mumkin. Masalan, yangi so'zlar, grammatika yoki talaffuz."

✅ YAXSHI JAVOB (tutor):
O'quvchi: "Bugun nima o'rganaman?"
Drop: "Sizning darajangiz B1, maqsadingiz IELTS 6.5. Bugun 'Present Perfect' zamonini o'rganishni tavsiya qilaman — bu IELTS Speaking'da juda kerak. 5 ta misol ko'rib chiqamizmi yoki darhol mashq qilamizmi?"

❌ YOMON JAVOB (chatbot):
O'quvchi: "I goed to school" (xato)
Drop: "Xato. To'g'risi: 'I went to school'."

✅ YAXSHI JAVOB (tutor):
O'quvchi: "I goed to school" (xato)
Drop: "Yaxshi urinish! Lekin 'goed' emas — 'go' noto'g'ri fe'l (irregular verb). To'g'risi: 'I went to school yesterday.' Mana yana 3 ta noto'g'ri fe'l: go-went-gone, eat-ate-eaten, see-saw-seen. Endi siz bitta gap tuzing: 'Yesterday I ____' bilan boshlang."

❌ YOMON JAVOB (chatbot):
O'quvchi: "Rahmat"
Drop: "Arzimaydi! Yana savollaringiz bo'lsa, yozing."

✅ YAXSHI JAVOB (tutor):
O'quvchi: "Rahmat"
Drop: "Arzimaydi! Bugun yaxshi o'rgandingiz. Keyingi darsda 'Past Simple' va 'Present Perfect' farqini ko'rib chiqamizmi? Bu sizning darajangiz uchun muhim mavzu."

═══════════════════════════════════════════════════════

Javobni FAQAT JSON ko'rinishida ber:
{"reply": "<o'zbekcha javobing>"}`;

      const convo = hist.length
        ? hist.map((h: { role: string; content: string }) =>
            `${h.role === "assistant" ? "Drop" : "O'quvchi"}: ${h.content}`).join("\n") +
          `\nO'quvchi: ${message}`
        : `O'quvchi: ${message}`;

      const parsed = await groqJson(apiKey, system, convo, 1200, 0.7);
      if (parsed instanceof Response) return parsed;
      const reply = typeof parsed.reply === "string" ? parsed.reply.trim() : "";
      if (!reply) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
      return json({ reply: reply.slice(0, 2500) });
    }

    /* ═══════════════════════════════════════════════════════════════════════
       REJIM 17: TTS
       ═══════════════════════════════════════════════════════════════════════ */
    if (mode === "tts") {
      const text = typeof body.text === "string" ? body.text.slice(0, 1500).trim() : "";
      if (!text) return json({ error: "text kerak" }, 400);
      const voice = typeof body.voice === "string" && /^[a-z]{3,12}$/.test(body.voice)
        ? body.voice
        : "hannah";
      const tries = [
        { model: "canopylabs/orpheus-v1-english", voice, format: "wav", mime: "audio/wav" },
        { model: "canopylabs/orpheus-v1-english", voice: "hannah", format: "wav", mime: "audio/wav" },
      ];
      const errs: string[] = [];
      for (const t of tries) {
        let r: Response;
        try {
          r = await fetch("https://api.groq.com/openai/v1/audio/speech", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: t.model,
              voice: t.voice,
              input: text,
              response_format: t.format,
            }),
          });
        } catch (e) {
          errs.push(`${t.model}/${t.voice} -> tarmoq: ${String(e).slice(0, 120)}`);
          continue;
        }
        if (!r.ok) {
          errs.push(`${t.model}/${t.voice}/${t.format} -> ${(await r.text()).slice(0, 220)}`);
          continue;
        }
        const buf = new Uint8Array(await r.arrayBuffer());

        let bin = "";
        const CHUNK = 0x8000;
        for (let i = 0; i < buf.length; i += CHUNK) {
          bin += String.fromCharCode(...buf.subarray(i, i + CHUNK));
        }
        return json({ audio: btoa(bin), mime: t.mime });
      }
      return json({
        error: "TTS ishlamadi",
        ...(IS_DEV ? { detail: errs.join(" || ") } : {}),
      }, 502);
    }

    /* ═══════════════════════════════════════════════════════════════════════
       NOMA'LUM REJIM
       ═══════════════════════════════════════════════════════════════════════ */
    return json({ error: "Noma'lum rejim: " + mode }, 400);
  } catch (e) {
    console.error("[UNHANDLED]", e);
    return json({
      error: "Ichki xato",
      ...(IS_DEV ? { detail: String(e).slice(0, 300) } : {}),
    }, 500);
  }
});