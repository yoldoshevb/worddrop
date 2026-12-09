// Fransuz tili rejimlari (body.lang === "fr"). Ingliz tili promptlari index.ts'da o'zgarmasdan qoladi.
// O'quvchi — o'zbek, fransuz tilini 0 dan (A1) o'rganmoqda. Barcha izohlar o'zbekcha (lotin).

type Deps = {
  apiKey: string;
  groqJson: (apiKey: string, system: string, user: string, maxTokens?: number, temperature?: number) => Promise<any>;
  json: (body: unknown, status?: number) => Response;
  sanitizeText: (s: unknown, maxLen: number) => string;
  UZBEK_QUALITY_RULES: string;
  UZBEK_FEEDBACK_RULES: string;
};

const FR_THEMES = [
  "se présenter", "la famille", "la nourriture", "au café", "les nombres et l'heure", "la maison",
  "la ville", "les vêtements", "la météo", "le temps libre", "l'école", "le corps",
  "les animaux", "les transports", "faire les courses", "les couleurs et les formes", "le travail",
  "la santé", "les voyages", "les fêtes", "la nature", "les émotions", "le téléphone et internet",
  "le sport", "la cuisine", "au restaurant", "à l'hôtel", "la journée typique", "les amis",
  "les saisons", "la musique", "les métiers", "le logement", "les directions", "le marché",
];

/* So'z o'yini bosqichlari grammatika kursi tartibida: 2-bosqichdan boshlab shu ro'yxat bo'yicha, keyin aralash */
const FR_CURRICULUM = [
  "se présenter", "la politesse", "la famille", "les nombres", "l'heure et les jours", "la nourriture",
  "au café", "la maison", "la ville", "les directions", "les vêtements", "les couleurs", "la météo",
  "le temps libre", "l'école", "les métiers", "le corps", "la santé", "les transports", "faire les courses",
  "au restaurant", "les voyages", "les animaux", "la nature", "les émotions", "le téléphone et internet",
  "le sport", "les fêtes", "les saisons", "à l'hôtel",
];

const FR_LETTERS = /^[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ' ]+$/;

const LEARNER =
`The learner is an Uzbek speaker who is learning FRENCH from zero (CEFR A1, later A2/B1).
All explanations, tips and translations for the learner must be in natural, simple UZBEK (Latin script).`;

export async function handleFrench(mode: string, body: any, d: Deps): Promise<Response | null> {
  const { apiKey, groqJson, json, sanitizeText, UZBEK_QUALITY_RULES, UZBEK_FEEDBACK_RULES } = d;

  /* ---------- Gap tekshirish ---------- */
  if (mode === "check") {
    const { sentence, term } = body;
    if (!sentence || !term || typeof sentence !== "string" || typeof term !== "string") {
      return json({ error: "sentence va term maydonlari kerak" }, 400);
    }
    const system =
`You are a careful French grammar and meaning checker for a language-learning app.
${LEARNER}
The learner had to write ONE French sentence that correctly uses the word "${term}" (any correct form: conjugation, gender, plural, with or without the article).
Mark as INCORRECT only if there is a SPECIFIC, NAMEABLE error: wrong conjugation, wrong gender/agreement (le/la, -e, -s), wrong article, missing elision (le ami → l'ami, je ai → j'ai), wrong word order, "${term}" missing or used with the wrong meaning, words that are not French, or not a meaningful sentence.
BEGINNER RULES (very important):
- Missing accents alone (e.g. "ecole" instead of "école", "tres" instead of "très") are NOT errors: mark CORRECT and do not mention them. Many learners type without a French keyboard.
- Simple sentences are perfect. Do NOT demand more complex style.
- Do NOT invent stylistic preferences. If the sentence is acceptable natural French, mark it CORRECT.
- Before marking incorrect, silently verify that your correction is really more correct than the learner's sentence.
When giving a "tip" in Uzbek:
${UZBEK_FEEDBACK_RULES}
- Name the specific French rule in simple words (for example: "être fe'li 'je' bilan 'suis' bo'ladi", "maison — ayol jinsi, shuning uchun 'la maison'").
Respond with a JSON object ONLY:
{"correct": true}
OR
{"correct": false, "correction": "<full corrected natural French sentence using ${term}>", "tip": "<one short friendly tip in Uzbek naming the specific error>"}`;
    const parsed = await groqJson(apiKey, system, `Learner's sentence: "${sentence}"`, 1000, 0.01);
    if (parsed instanceof Response) return parsed;
    if (typeof parsed.correct !== "boolean") return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    if (parsed.correct === true) return json({ correct: true });
    return json({
      correct: false,
      correction: typeof parsed.correction === "string" ? parsed.correction : "",
      tip: typeof parsed.tip === "string" ? parsed.tip : "",
    });
  }

  /* ---------- Misol gaplar ---------- */
  if (mode === "examples") {
    const { term } = body;
    if (!term || typeof term !== "string") return json({ error: "term kerak" }, 400);
    const system =
`${LEARNER}
Give 3 very simple, natural French example sentences (A1) using "${term}", each in a different everyday context. Short: 4-9 words.
For the Uzbek translations (uz field):
${UZBEK_QUALITY_RULES}
- Translate the FULL sentence naturally, not word-by-word.
Respond with JSON ONLY (the French sentence goes in the "en" field — the app uses that name for the studied language):
{"examples": [{"en": "<French sentence>", "uz": "<Uzbek translation>"}, {"en":"...","uz":"..."}, {"en":"...","uz":"..."}]}`;
    const parsed = await groqJson(apiKey, system, `Word: "${term}"`);
    if (parsed instanceof Response) return parsed;
    if (!Array.isArray(parsed.examples)) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({ examples: parsed.examples.slice(0, 3) });
  }

  /* ---------- Mini-hikoya ---------- */
  if (mode === "story") {
    const { terms } = body;
    if (!Array.isArray(terms) || terms.length === 0) return json({ error: "terms kerak" }, 400);
    const list = terms.slice(0, 12).map((t: unknown) => sanitizeText(t, 40)).filter(Boolean).join(", ");
    const system =
`${LEARNER}
Write a SHORT, simple French story (4-6 sentences, A1-A2, present tense mostly) that naturally uses ALL of these words: ${list}.
For the Uzbek translation (uz field):
${UZBEK_QUALITY_RULES}
Respond with JSON ONLY:
{"title": "<short French title>", "story": "<the French story>", "uz": "<full Uzbek translation>"}`;
    const parsed = await groqJson(apiKey, system, `Words: ${list}`);
    if (parsed instanceof Response) return parsed;
    if (typeof parsed.story !== "string") return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({
      title: typeof parsed.title === "string" ? parsed.title : "",
      story: parsed.story,
      uz: typeof parsed.uz === "string" ? parsed.uz : "",
    });
  }

  /* ---------- Tarjima (fransuzcha so'z → o'zbekcha) ---------- */
  if (mode === "translate") {
    const { term } = body;
    if (!term || typeof term !== "string" || term.length > 60) return json({ error: "term kerak" }, 400);
    const system =
`You are a PRECISE French-to-Uzbek dictionary for Uzbek learners of French.
${UZBEK_QUALITY_RULES}
RULES:
1. Match the part of speech: a French noun → an Uzbek noun, a verb → an Uzbek verb in -moq form, an adjective → an adjective.
2. If the word has 2-3 common meanings, give the most common first, separated by commas.
3. 1-4 words, no explanations, no French words in the output.
4. Accept the word with or without accents and articles (ecole = école, la maison = maison).
5. If the input is NOT a real French word, respond {"invalid": true}.
Respond with JSON ONLY: {"uz": "<Uzbek translation>"}`;
    const parsed = await groqJson(apiKey, system, `French word: "${term}"`, 300, 0.01);
    if (parsed instanceof Response) return parsed;
    if (parsed.invalid === true) return json({ error: "Bunday fransuzcha so'z topilmadi" }, 400);
    if (typeof parsed.uz !== "string" || !parsed.uz.trim()) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({ uz: parsed.uz.trim().slice(0, 80) });
  }

  /* ---------- Ma'no izohi (topishmoq) ---------- */
  if (mode === "meaning") {
    const { term } = body;
    if (!term || typeof term !== "string" || term.length > 60) return json({ error: "term kerak" }, 400);
    const system =
`You help Uzbek learners RECALL French vocabulary. The learner sees the French word "${term}" and must remember its Uzbek translation.
Give a short HINT in Uzbek that describes what the word means, like a riddle.
${UZBEK_QUALITY_RULES}
- 1-2 short sentences. Do NOT state the direct Uzbek translation. Do NOT use the French word.
- Use everyday Uzbek life examples where possible.
Respond with JSON ONLY: {"meaning": "<the Uzbek hint>"}`;
    const parsed = await groqJson(apiKey, system, `Word: "${term}"`);
    if (parsed instanceof Response) return parsed;
    if (typeof parsed.meaning !== "string" || !parsed.meaning.trim()) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({ meaning: parsed.meaning.trim().slice(0, 220) });
  }

  /* ---------- Bosqich so'zlari ---------- */
  if (mode === "level") {
    const level = Math.max(1, Math.min(1000, Number(body.level) || 1));
    const cefrIn = String(body.cefr || "");
    const cefr = ["A1", "A2", "B1", "B2"].includes(cefrIn) ? cefrIn : (level <= 20 ? "A1" : level <= 45 ? "A2" : level <= 80 ? "B1" : "B2");
    const avoid = (Array.isArray(body.avoid) ? body.avoid : []).slice(-400).map((t: any) => sanitizeText(t, 40)).filter(Boolean);
    const theme = level >= 2 && level - 2 < FR_CURRICULUM.length
      ? FR_CURRICULUM[level - 2]
      : FR_THEMES[(level * 7 + Math.floor(Math.random() * 3)) % FR_THEMES.length];
    const system =
`You design French vocabulary lessons.
${LEARNER}
This is lesson #${level}. Level: ${cefr}. ${cefr === "A1" ? "Use only the most frequent, basic everyday French words a total beginner needs first." : ""}
Theme (must be exactly this, in French): "${theme}".
Choose EXACTLY 10 genuinely useful words or very short phrases for this theme at level ${cefr}.
${avoid.length ? `DO NOT use any of these already-learned words: ${avoid.join(", ")}.` : ""}
For each word:
- "term": the French word. Nouns WITH the definite article: "la maison", "le pain", "l'école" (use l' before a vowel or mute h). Verbs in the infinitive. Adjectives in masculine singular.
- "pos": one of "noun", "verb", "adj", "adv", "phr".
- "tr": the Uzbek translation, 1-4 words, same part of speech (verbs in -moq form). Most common meaning first.
- "ipa": French IPA like /la mɛ.zɔ̃/.
- "def": a short, simple UZBEK explanation (max 18 words). For nouns mention the gender (erkak jinsi / ayol jinsi). For verbs give the je/tu/il forms if irregular.
- "ex": one simple natural French example sentence (4-10 words, ${cefr}).
- "forms": array of bare word forms WITHOUT articles that count as using the word: masculine/feminine, singular/plural, the common present-tense conjugations and the past participle for verbs. Example for "manger": ["manger","mange","manges","mangeons","mangez","mangent","mangé"]. For "la maison": ["maison","maisons"].
${UZBEK_QUALITY_RULES}
Respond with JSON ONLY:
{"theme": "${theme}", "words": [{"term":"...","pos":"...","tr":"...","ipa":"...","def":"...","ex":"...","forms":["..."]}]}`;
    const parsed = await groqJson(apiKey, system, `Lesson number: ${level}. Level: ${cefr}. Theme: ${theme}`, 2600, 0.7);
    if (parsed instanceof Response) return parsed;
    if (!Array.isArray(parsed.words) || parsed.words.length < 8) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    const words = parsed.words.slice(0, 10).map((w: any) => {
      const term = String(w?.term ?? "").trim();
      const bare = term.replace(/^(le|la|les|l')\s*/i, "").replace(/^l[’']/i, "");
      let forms: string[] = Array.isArray(w?.forms) ? w.forms.map((f: unknown) => String(f).trim()).filter(Boolean) : [];
      if (bare && !forms.some((f) => f.toLowerCase() === bare.toLowerCase())) forms.unshift(bare);
      return { ...w, term, forms: forms.slice(0, 10) };
    });
    return json({ theme, words, currentTheme: theme });
  }

  /* ---------- Duel: so'zlarni tartiblash ---------- */
  if (mode === "duel_sentence") {
    const want = Math.min(12, Math.max(5, Number(body.count) || 8));
    const topic = FR_THEMES[Math.floor(Math.random() * FR_THEMES.length)];
    const system =
`You create word-ordering puzzles for a French learning game for Uzbek speakers (A1-A2).
Theme: "${topic}".
Produce EXACTLY ${want + 4} short French sentences.
FORMAT RULES — a sentence breaking any of them is discarded:
- Between 4 and 9 words (a word with an apostrophe like "l'école" or "j'aime" counts as one word).
- Only letters (French accents allowed), spaces and the apostrophe ('). NO punctuation at all, NO digits, NO hyphens.
- The first word starts with a capital letter.
- A normal statement in simple present (or passé composé). No questions.
- Exactly ONE natural word order, so the puzzle has one correct answer.
- Every sentence clearly different.
For the "uz" field (Uzbek translation — the hint the player sees):
${UZBEK_QUALITY_RULES}
- Translate the full sentence naturally.
Respond with JSON ONLY (French sentence in the "en" field):
{"items": [{"en": "Je mange une pomme le matin", "uz": "Men ertalab olma yeyman"}]}`;
    const parsed = await groqJson(apiKey, system, `Give ${want + 4} sentences about ${topic} now.`, 1600, 0.9);
    if (parsed instanceof Response) return parsed;
    if (!Array.isArray(parsed.items)) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    const seen = new Set<string>();
    const items = parsed.items
      .map((it: any) => ({
        en: String(it?.en ?? "").replace(/[’ʼ]/g, "'").replace(/[^A-Za-zÀ-ÖØ-öø-ÿŒœÆæ' ]/g, " ").replace(/\s+/g, " ").trim(),
        uz: String(it?.uz ?? "").trim().slice(0, 160),
      }))
      .filter((it: { en: string; uz: string }) => {
        if (!it.en || !it.uz || !FR_LETTERS.test(it.en)) return false;
        const w = it.en.split(" ").filter(Boolean);
        if (w.length < 3 || w.length > 10) return false;
        const k = it.en.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, want);
    if (items.length < 5) return json({ error: "AI yaroqli gaplar tuza olmadi" }, 502);
    return json({ items });
  }

  /* ---------- Drop — shaxsiy fransuz tili o'qituvchisi ---------- */
  if (mode === "assistant") {
    const message = typeof body.message === "string" ? body.message.slice(0, 2000).trim() : "";
    if (!message) return json({ error: "message kerak" }, 400);
    const hist = (Array.isArray(body.history) ? body.history : []).slice(-10)
      .map((h: any) => ({ role: h?.role === "assistant" ? "assistant" : "user", content: String(h?.content ?? "").slice(0, 800) }))
      .filter((h: { content: string }) => h.content);
    const p = body.profile && typeof body.profile === "object" ? body.profile : {};
    const bits: string[] = [];
    if (p.name) bits.push(`ismi: ${sanitizeText(p.name, 40)}`);
    if (p.level) bits.push(`bosqichi: ${Number(p.level) || 0}-dars`);
    if (p.wordsLearned) bits.push(`o'rgangan so'zlari: ${Number(p.wordsLearned) || 0} ta`);
    const system =
`Sen "Drop" — WordDrop ilovasidagi SHAXSIY FRANSUZ TILI O'QITUVCHISISAN. O'quvchi o'zbek, fransuz tilini 0 dan (A1 darajasidan) o'rganmoqda.
${bits.length ? `O'quvchi haqida: ${bits.join("; ")}.` : ""}
${UZBEK_QUALITY_RULES}
QOIDALAR:
1. Har doim o'zbek tilida (lotin) javob ber. Fransuzcha faqat misol va o'rgatilayotgan so'z sifatida, yonida o'zbekcha tarjimasi bilan.
2. Darajaga mos: juda oddiy so'zlar, qisqa gaplar. Talaffuzni o'zbek harflari bilan ham ko'rsat (masalan: bonjour — "bonjur").
3. Oddiy savolga 2-4 jumla, tushuntirishga 5-8 jumla. Hech qachon 10 jumladan oshma.
4. Har javobda bitta amaliy qadam: "Endi siz bitta gap tuzing: Je suis ____".
5. Xatoni muloyim tuzat: qoidani nomla (jins, fe'l tuslanishi, elision), to'g'ri variantni ber.
6. Fransuz tilidan boshqa mavzularga chalg'ima; ingliz tili haqida so'ralsa, ilovada tilni profil orqali almashtirish mumkinligini ayt.
Javobni FAQAT JSON ko'rinishida ber: {"reply": "<o'zbekcha javobing>"}`;
    const convo = hist.length
      ? hist.map((h: { role: string; content: string }) => `${h.role === "assistant" ? "Drop" : "O'quvchi"}: ${h.content}`).join("\n") + `\nO'quvchi: ${message}`
      : `O'quvchi: ${message}`;
    const parsed = await groqJson(apiKey, system, convo, 1200, 0.6);
    if (parsed instanceof Response) return parsed;
    const reply = typeof parsed.reply === "string" ? parsed.reply.trim() : "";
    if (!reply) return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({ reply: reply.slice(0, 2500) });
  }

  /* ---------- Grammatika darsidagi erkin javobni tekshirish ---------- */
  if (mode === "fr_grammar_check") {
    const sentence = sanitizeText(body.sentence, 300);
    const task = sanitizeText(body.task, 300);
    if (!sentence || !task) return json({ error: "sentence va task kerak" }, 400);
    const system =
`You check a beginner's answer in a French A1 grammar lesson.
${LEARNER}
Task given to the learner (in Uzbek): "${task}"
Decide if the learner's French answer fulfils the task and is grammatically correct. Missing accents alone are NOT errors.
${UZBEK_FEEDBACK_RULES}
Respond with JSON ONLY:
{"correct": true, "tip": "<optional short praise or a tiny improvement in Uzbek>"}
OR
{"correct": false, "correction": "<a correct French answer to the task>", "tip": "<short Uzbek explanation of the specific error>"}`;
    const parsed = await groqJson(apiKey, system, `Learner's answer: "${sentence}"`, 700, 0.01);
    if (parsed instanceof Response) return parsed;
    if (typeof parsed.correct !== "boolean") return json({ error: "AI javobini o'qib bo'lmadi" }, 502);
    return json({
      correct: parsed.correct,
      correction: typeof parsed.correction === "string" ? parsed.correction.slice(0, 300) : "",
      tip: typeof parsed.tip === "string" ? parsed.tip.slice(0, 300) : "",
    });
  }

  /* Faqat ingliz tilidagi rejimlar */
  if (["board", "writing", "pattern_check", "ielts_listening", "ielts_reading", "ielts_writing_eval",
       "ielts_speaking_eval", "ielts_speaking_set", "tts"].includes(mode)) {
    return json({ error: "Bu bo'lim hozircha faqat ingliz tilida ishlaydi" }, 400);
  }
  return null;
}
