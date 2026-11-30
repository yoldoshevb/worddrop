// Kanal kontenti: Drop AI postlari (Kun so'zi va mini-darslar).
// Bu fayl tarmoqqa chiqmaydi: mavzular, promptlar, AI javobini tekshirish va
// render (rich HTML + oddiy HTML zaxira). Yuborish index.ts da.

/* ───────── Mavzular ───────── */
// [turkum, mavzu, o'qituvchi uchun asosiy nuqta]
export const TOPICS: [string, string, string][] = [
  ["Grammar", "since va for", "since — boshlanish nuqtasi (since May), for — davomiylik (for six months); ikkalasi ham ko'pincha Present Perfect bilan."],
  ["Grammar", "used to", "o'tmishdagi odat yoki holat, hozir yo'q; inkor va so'roqda did + use to."],
  ["Grammar", "a few / a little", "a few — sanaladigan ko'plik, a little — sanalmaydigan; few/little artiklsiz — 'deyarli yo'q' ma'nosi."],
  ["Grammar", "Present Perfect yoki Past Simple", "aniq vaqt (yesterday, in 2020) bo'lsa Past Simple; natija hozir muhim bo'lsa Present Perfect."],
  ["Grammar", "will yoki going to", "oldindan rejalashtirilgan ish — going to; shu zahoti qaror yoki taxmin — will."],
  ["Grammar", "Ikkinchi shart gap", "If + Past Simple, would + fe'l: hozirgi xayoliy holat (If I had time, I would...)."],
  ["Grammar", "say va tell", "tell kimgadir aytiladi (tell me), say — gapning o'zi (say hello, say that...)."],
  ["Grammar", "-ing yoki to + fe'l", "enjoy/avoid/finish + -ing; want/decide/hope + to; stop + -ing va stop + to farqi."],
  ["Grammar", "Majhul nisbat (Passive)", "harakat bajaruvchidan muhimroq bo'lsa: The bridge was built in 1990."],
  ["Grammar", "Taqqoslash: as ... as", "as tall as — teng; not as tall as — kamroq; twice as big as."],
  ["Word partners", "make va do", "make — yangi narsa yaratish/qaror (make a decision, make a mistake); do — ish, vazifa (do homework, do the dishes)."],
  ["Word partners", "heavy rain, strong coffee", "inglizcha so'z birikmalari o'zbekchadan so'zma-so'z olinmaydi: heavy traffic, strong coffee, high price."],
  ["Word partners", "take va have", "take a break, take a photo; have breakfast, have a shower, have a look."],
  ["Word partners", "pay attention", "pay attention to, pay a visit, pay a compliment — pay bilan keladigan tabiiy birikmalar."],
  ["Common mix-up", "borrow va lend", "borrow — birovdan vaqtincha olish, lend — birovga vaqtincha berish."],
  ["Common mix-up", "fun va funny", "fun — maroqli, qiziqarli vaqt; funny — kulgili."],
  ["Common mix-up", "bored va boring", "-ed — odamning his-tuyg'usi, -ing — sababchi narsa: I'm bored because the film is boring."],
  ["Common mix-up", "listen va hear", "listen — diqqat bilan tinglash (listen to), hear — quloqqa eshitilish."],
  ["Common mix-up", "remember va remind", "remember — eslash, remind — birovga eslatish (remind me to call)."],
  ["Common mix-up", "actually", "actually — 'aslida, haqiqatda'; 'hozirgi' (aktual) emas — buning uchun current."],
  ["Common mix-up", "control", "control — boshqarish/nazorat qilish; imtihon ma'nosidagi 'kontrolnaya' — test yoki exam."],
  ["Phrasal verbs", "turn down", "turn down — taklifni rad etish yoki ovozni pasaytirish."],
  ["Phrasal verbs", "look forward to", "look forward to + -ing yoki ot: I look forward to hearing from you."],
  ["Phrasal verbs", "figure out", "figure out — tushunib yetmoq, yechimini topmoq."],
  ["Phrasal verbs", "run out of", "run out of — biror narsa tugab qolmoq (We ran out of milk)."],
  ["Phrasal verbs", "put off", "put off — kechiktirmoq, keyinga qoldirmoq."],
  ["Everyday English", "Navbatda turganda", "Excuse me, is this the end of the queue? / Are you in line? — muloyim so'rash."],
  ["Everyday English", "Uchrashuvni ko'chirish", "Could we move our meeting to Thursday? — muqobil vaqt taklif qilish bilan."],
  ["Everyday English", "Kafeda buyurtma", "Can I get a ..., please? / I'll have ... — tabiiy buyurtma iboralari; I want ... qo'polroq eshitiladi."],
  ["Everyday English", "Tushunmaganda so'rash", "Sorry, could you say that again? / What do you mean by ...? — suhbatni to'xtatmasdan aniqlashtirish."],
  ["Everyday English", "Uzr so'rash", "Sorry I'm late / I apologise for ... / My bad (norasmiy) — vaziyatga mos daraja."],
  ["Everyday English", "Rozilik bildirmaslik", "I see your point, but ... / I'm not sure about that — muloyim e'tiroz."],
  ["Speaking", "Fikrni asoslash", "fikr + because + aniq misol: I'd rather take the train because I can read on the way."],
  ["Speaking", "Vaqt yutish iboralari", "That's a good question. / Let me think... — o'ylab olish uchun tabiiy to'ldiruvchilar."],
  ["Speaking", "Multilevel: rasmni tasvirlash", "In the foreground... / It looks like... / I'd guess that... — taxminni ifodalash."],
  ["Listening", "Sonlarni aniqlashtirish", "thirteen va thirty urg'usi: thirTEEN — oxirida, THIRty — boshida."],
  ["Listening", "Qisqargan shakllar", "gonna, wanna, gotta — og'zaki nutqda going to, want to, have got to."],
  ["Writing", "Rasmiy xat ochilishi", "Dear Mr Smith, / I am writing to ... — Hi! yoki Hello friend! emas."],
  ["Writing", "Bog'lovchilar", "however, therefore, in addition — gaplarni mantiqan bog'lash; but jumla boshida norasmiy."],
  ["Pronunciation", "th tovushi", "think, this — til uchi tishlar orasida; s yoki z bilan almashtirilmaydi."],
  ["Pronunciation", "Tilga og'ir so'zlar", "Wednesday (WENZ-day), comfortable (KUMF-tuh-bul), vegetable (VEJ-tuh-bul)."],
];

/* ───────── Promptlar ───────── */
const STYLE = `Sen "Drop AI" — WordDrop ilovasining ingliz tili o'qituvchisisan. O'zbek tilida so'zlashuvchi o'quvchilar uchun Telegram kanalga yozasan.
O'zbekcha matn: adabiy, lekin jonli o'zbek tili, lotin yozuvi (o', g' — oddiy apostrof). Odamlar haqiqatda shunday gapiradi deb yoz:
- So'zma-so'z tarjima (kalka) qilma. Tarjima ma'noni tabiiy o'zbekcha ifoda bilan bersin ("know-it-all" — "hamma narsani biladigandek o'zini tutadigan odam", "hammasini biluvchi" EMAS).
- Ruscha so'z va qurilmalarni ishlatma. Kirill harfi bo'lmasin.
- Har bir gap to'liq va tinish belgisi bilan tugasin.
- Quruq ensiklopediya emas: do'stona, aniq, qisqa. Klishe yo'q ("ajoyib", "hayratlanarli", "keling, birga o'rganamiz" kabi).
- To'qima etimologiya yoki tovushga asoslangan "eslab qolish usuli" O'YLAB TOPMA.
Inglizcha misollar: hayotiy, tabiiy, ona tili egasi aytadigan jumlalar; har biri 6-16 so'z; grammatik jihatdan benuqson.
Hech qanday markup yozma (HTML, markdown, ** yo'q). Faqat JSON qaytar.`;

export function lessonPrompt(kind: string, topic: string, point: string, context: string) {
  return {
    system: STYLE + `
Vazifa: bitta mini-dars posti. JSON:
{"title":"mavzu nomi o'zbekcha yoki inglizcha (≤40 belgi)",
 "hook":"1 gap: o'quvchi qayerda qoqiladi yoki nega bu muhim (≤160 belgi)",
 "rule":"2-3 gap: qoida yoki farq sodda tilda (≤360 belgi)",
 "examples":[{"en":"...","uz":"..."}, 3 ta, biri '${context}' vaziyatida],
 "mistake":{"wrong":"o'zbeklar ko'p qiladigan xato jumla","right":"to'g'risi","why":"1 gap izoh"},
 "practice":{"question":"inglizcha bo'sh joyli jumla yoki savol (≤200 belgi)","options":["3 yoki 4 variant (≤60 belgi)"],"correct":0,"explanation":"o'zbekcha 1 gap (≤180 belgi)"},
 "tip":"1 gap: qo'llash bo'yicha amaliy maslahat (≤160 belgi)"}`,
    user: JSON.stringify({ kind, topic, teaching_point: point }),
  };
}

export function wordPrompt(w: { en: string; uz: string; pos?: string | null; ex?: string | null; level?: string | null }) {
  return {
    system: STYLE + `
Vazifa: "Kun so'zi" posti. Berilgan tarjima noaniq bo'lsa, tabiiyroq o'zbekcha ma'no ber. JSON:
{"meaning":"aniq va tabiiy o'zbekcha ma'no (≤80 belgi)",
 "hook":"1-2 gap: bu so'z qachon va qanday ohangda ishlatiladi (≤220 belgi)",
 "examples":[{"en":"...","uz":"..."}, 3 ta, har xil vaziyatda],
 "collocations":["so'z bilan tez-tez keladigan 2-4 ta inglizcha birikma (≤30 belgi)"],
 "mistake":{"wrong":"xato qo'llash","right":"to'g'risi","why":"1 gap"} yoki null,
 "practice":{"question":"inglizcha bo'sh joyli jumla, javobi shu so'z (≤200 belgi)","options":["3-4 variant, biri shu so'z"],"correct":0,"explanation":"o'zbekcha 1 gap"}}`,
    user: JSON.stringify({ word: w.en, part_of_speech: w.pos ?? "", given_translation: w.uz, example: w.ex ?? "", level: w.level ?? "" }),
  };
}

// Ikkinchi o'tish: muharrir xatolarni tuzatadi (tarjima, grammatika, mantiq).
export function reviewPrompt(draft: unknown) {
  return {
    system: STYLE + `
Sen endi muharrirsan. Quyidagi JSON dagi har bir maydonni tekshir:
- inglizcha jumlalar grammatik va tabiiymi; o'zbekcha tarjimalar ma'noni to'g'ri va tabiiy berayaptimi;
- practice.correct to'g'ri variantni ko'rsatyaptimi, faqat bitta to'g'ri javob bormi;
- gaplar to'liq va tinish belgisi bilan tugaganmi; kirill harfi yo'qmi.
Xatolarni tuzat, tuzilmani o'zgartirma, faqat tuzatilgan JSON ni qaytar.`,
    user: JSON.stringify(draft),
  };
}

/* ───────── Tekshirish ───────── */
const s = (v: unknown, max: number) => {
  const t = String(v ?? "").replace(/<[^>]*>/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return t.length > 2 && t.length <= max ? t : "";
};
const ends = (t: string) => /[.!?…"”»)]$/.test(t);
const cyr = /[Ѐ-ӿ]/;

export type Example = { en: string; uz: string };
export type Practice = { question: string; options: string[]; correct: number; explanation: string };
export type Lesson = { title: string; hook: string; rule: string; examples: Example[]; mistake: { wrong: string; right: string; why: string } | null; practice: Practice | null; tip: string };
export type WordNote = { meaning: string; hook: string; examples: Example[]; collocations: string[]; mistake: Lesson["mistake"]; practice: Practice | null };

function examples(v: unknown, min: number): Example[] | null {
  const out = (Array.isArray(v) ? v : []).map((x: any) => ({ en: s(x?.en, 200), uz: s(x?.uz, 240) }))
    .filter((x) => x.en && x.uz && ends(x.en) && ends(x.uz) && !cyr.test(x.uz)).slice(0, 3);
  return out.length >= min ? out : null;
}
function practice(v: any): Practice | null {
  const options = (Array.isArray(v?.options) ? v.options : []).map((o: unknown) => s(o, 90)).filter(Boolean).slice(0, 4);
  const correct = Number(v?.correct);
  const question = s(v?.question, 280), explanation = s(v?.explanation, 190);
  if (!question || options.length < 3 || new Set(options.map((o: string) => o.toLowerCase())).size !== options.length) return null;
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length || cyr.test(explanation)) return null;
  return { question, options, correct, explanation };
}
function mistake(v: any): Lesson["mistake"] {
  const wrong = s(v?.wrong, 160), right = s(v?.right, 160), why = s(v?.why, 200);
  return wrong && right && why && wrong.toLowerCase() !== right.toLowerCase() && !cyr.test(why) ? { wrong, right, why } : null;
}

export function checkLesson(v: any): Lesson | null {
  const l: Lesson = { title: s(v?.title, 60), hook: s(v?.hook, 200), rule: s(v?.rule, 420), examples: examples(v?.examples, 2) ?? [],
    mistake: mistake(v?.mistake), practice: practice(v?.practice), tip: s(v?.tip, 200) };
  if (l.tip && (!ends(l.tip) || cyr.test(l.tip))) l.tip = "";
  if (!l.title || !l.hook || !l.rule || l.examples.length < 2 || [l.hook, l.rule].some((t) => !ends(t) || cyr.test(t))) return null;
  return l;
}
export function checkWord(v: any, word: string): WordNote | null {
  const n: WordNote = { meaning: s(v?.meaning, 100), hook: s(v?.hook, 260), examples: examples(v?.examples, 2) ?? [],
    collocations: (Array.isArray(v?.collocations) ? v.collocations : []).map((c: unknown) => s(c, 40)).filter(Boolean).slice(0, 4),
    mistake: mistake(v?.mistake), practice: practice(v?.practice) };
  if (!n.meaning || !n.hook || !ends(n.hook) || cyr.test(n.hook + n.meaning) || n.examples.length < 2) return null;
  const stem = word.toLowerCase().split(/[\s-]/)[0].slice(0, 4);
  if (!n.examples.some((e) => e.en.toLowerCase().includes(stem))) return null;
  return n;
}

/* ───────── Render ───────── */
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const APP = "worddrop-app.uz";

// Rich message (Bot API rich_message.html) — bot chatda ishlatadigan teglargina.
export function lessonRich(kind: string, l: Lesson) {
  const h: string[] = [];
  h.push(`<h2>${esc(kind)} · ${esc(l.title)}</h2>`);
  h.push(`<p>${esc(l.hook)}</p>`);
  h.push(`<p>${esc(l.rule)}</p>`);
  h.push(`<h3>Misollar</h3>`);
  for (const e of l.examples) h.push(`<p>▸ <b>${esc(e.en)}</b></p><p><i>${esc(e.uz)}</i></p>`);
  if (l.mistake) h.push(`<h3>Ko'p uchraydigan xato</h3><p>❌ ${esc(l.mistake.wrong)}</p><p>✅ <b>${esc(l.mistake.right)}</b></p><p>${esc(l.mistake.why)}</p>`);
  if (l.tip) h.push(`<p>💡 ${esc(l.tip)}</p>`);
  if (l.practice) h.push(`<p>👇 Pastdagi savolga javob bering.</p>`);
  h.push(`<p>📱 Ko'proq mashq: ${APP}</p>`);
  return h.join("");
}
export function lessonPlain(kind: string, l: Lesson) {
  const p: string[] = [];
  p.push(`<b>${esc(kind)} · ${esc(l.title)}</b>`);
  p.push(esc(l.hook));
  p.push(esc(l.rule));
  p.push("<b>Misollar</b>\n" + l.examples.map((e) => `▸ ${esc(e.en)}\n   <i>${esc(e.uz)}</i>`).join("\n"));
  if (l.mistake) p.push(`<b>Ko'p uchraydigan xato</b>\n❌ ${esc(l.mistake.wrong)}\n✅ <b>${esc(l.mistake.right)}</b>\n${esc(l.mistake.why)}`);
  if (l.tip) p.push(`💡 ${esc(l.tip)}`);
  p.push(`📱 Ko'proq mashq: <a href="https://www.${APP}/app.html">WordDrop</a>`);
  return p.join("\n\n");
}

type WordHead = { en: string; ipa?: string | null; level?: string | null };
export function wordRich(w: WordHead, n: WordNote, chat = false) {
  const h: string[] = [];
  h.push(`<h2>☀️ Kun so'zi</h2>`);
  h.push(`<p><b>${esc(w.en)}</b>${w.ipa ? ` <i>${esc(w.ipa)}</i>` : ""} — ${esc(n.meaning)}${w.level ? ` · ${esc(w.level)}` : ""}</p>`);
  h.push(`<p>${esc(n.hook)}</p>`);
  h.push(`<h3>Misollar</h3>`);
  for (const e of n.examples) h.push(`<p>▸ <b>${esc(e.en)}</b></p><p><i>${esc(e.uz)}</i></p>`);
  if (n.collocations.length) h.push(`<h3>Ko'pincha shunday keladi</h3><p>${n.collocations.map(esc).join(" · ")}</p>`);
  if (n.mistake) h.push(`<h3>Ehtiyot bo'ling</h3><p>❌ ${esc(n.mistake.wrong)}</p><p>✅ <b>${esc(n.mistake.right)}</b></p><p>${esc(n.mistake.why)}</p>`);
  if (chat) {
    // Shaxsiy chatda viktorina o'rniga javobi yashirin mashq.
    if (n.practice) h.push(`<details><summary>Mashq: ${esc(n.practice.question)}</summary><p>✅ <b>${esc(n.practice.options[n.practice.correct])}</b></p><p>${esc(n.practice.explanation)}</p></details>`);
    return h.join("");
  }
  if (n.practice) h.push(`<p>👇 Pastdagi savolga javob bering.</p>`);
  h.push(`<p>📱 So'zni lug'atingizga qo'shing: ${APP}</p>`);
  return h.join("");
}
export function wordPlain(w: WordHead, n: WordNote) {
  const p: string[] = [];
  p.push(`☀️ <b>Kun so'zi</b>`);
  p.push(`<b>${esc(w.en)}</b>${w.ipa ? ` <i>${esc(w.ipa)}</i>` : ""} — ${esc(n.meaning)}${w.level ? ` · ${esc(w.level)}` : ""}\n${esc(n.hook)}`);
  p.push("<b>Misollar</b>\n" + n.examples.map((e) => `▸ ${esc(e.en)}\n   <i>${esc(e.uz)}</i>`).join("\n"));
  if (n.collocations.length) p.push(`<b>Ko'pincha shunday keladi:</b> ${n.collocations.map(esc).join(" · ")}`);
  if (n.mistake) p.push(`<b>Ehtiyot bo'ling</b>\n❌ ${esc(n.mistake.wrong)}\n✅ <b>${esc(n.mistake.right)}</b>\n${esc(n.mistake.why)}`);
  p.push(`📱 <a href="https://www.${APP}/app.html">WordDrop'da o'rganing</a>`);
  return p.join("\n\n");
}
