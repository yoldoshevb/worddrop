/* «Tosh» bannerlari: vaziyatga mos rasm + matn, ketma-ket takrorlanmaydi.
   Rasmlar: fronted/tosh1/ban/<id>.v1.jpg (tools/tosh_banner). Bu fayl sof funksiyalar: baza ham, tarmoq ham yo'q. */
export type Scene = "due" | "streak" | "back" | "new" | "promo";
const N: Record<Scene, number> = { due: 14, streak: 6, back: 6, new: 3, promo: 16 };
export const TOSH_URL = "https://worddrop.uz/app.html?takror=1";
export const bannerUrl = (id: string) => `https://worddrop.uz/tosh1/ban/${id}.v1.jpg`;
export const banners = (s: Scene) => Array.from({ length: N[s] }, (_, i) => `${s}${i + 1}`);

export type Srs = { due: number; fresh: number; hard: { t: string; tr: string; step: string } | null; mix: [string, string] | null; meters: number };
const STEP = ["ma'no", "quloq", "imlo", "gap", "yod"];
/** Ilovadagi holatdan eslatma uchun kerakli narsalar. it.k — bosqichlar, it.cf — adashtirilgan so'zlar. */
export function srsBrief(state: any, now: number): Srs {
  const L = state?.srs && typeof state.srs === "object" ? (Object.values(state.srs) as any[]).filter((i) => i && typeof i === "object" && i.t) : [];
  const due = L.filter((i) => (i.st === undefined ? (i.reps || 0) > 0 : i.st > 0) && Number(i.due) <= now);
  const h = due.filter((i) => String(i.t).length <= 24 && String(i.tr || "").length <= 40).sort((a, b) => ((b.lapses || 0) * 2 + (b.bad || 0)) - ((a.lapses || 0) * 2 + (a.bad || 0)))[0];
  const j = h && Array.isArray(h.k) && h.k.length === 5 ? h.k.findIndex((v: number) => !v) : -1;
  const m = due.find((i) => Array.isArray(i.cf) && typeof i.cf[0] === "string" && i.cf[0].length <= 24);
  return { due: due.length, fresh: L.filter((i) => i.st === 0).length, hard: h ? { t: String(h.t), tr: String(h.tr || ""), step: j > 0 ? STEP[j] : "" } : null, mix: m ? [String(m.t), m.cf[0]] : null, meters: Math.max(0, Math.round(Number(state?.tosh?.m) || 0)) };
}
/** Necha kundan beri kirmagan (0 — bugun kirgan). Sana noma'lum bo'lsa 1. */
export function daysAway(lastDay: string, today: string) { const a = Date.parse(lastDay), b = Date.parse(today); return isFinite(a) && isFinite(b) ? Math.max(0, Math.round((b - a) / 864e5)) : 1; }
/** Uzoq kirmagan odamga har kuni yozilmaydi: 7 kundan keyin 3 kunda bir, 30 kundan keyin haftada bir, 90 kundan keyin umuman. */
export function mayRemind(away: number) { return away < 7 || (away < 30 ? away % 3 === 0 : away < 90 && away % 7 === 0); }
export function pickScene(s: { streak: number; away: number }, r: Srs): Scene | null {
  if (s.away >= 3 && (r.due || r.fresh)) return "back";
  if (s.away === 1 && s.streak > 0) return "streak";
  if (r.due) return "due";
  return s.away >= 1 && r.fresh ? "new" : null;
}
/** Oxirgi ishlatilganlarni chetlab, tasodifiy tanlaydi. */
export function pickNew<T extends string>(all: T[], seen: string[], rnd = Math.random): T {
  const n = Math.max(1, Math.ceil(all.length / 3)), left = all.filter((x) => !seen.includes(x));
  const pool = left.length ? left : [...all].sort((a, b) => seen.lastIndexOf(a) - seen.lastIndexOf(b)).slice(0, n);
  return pool[Math.floor(rnd() * pool.length)];
}
const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
/* yangiliklar: har biri bitta aniq narsa */
const NEWS = [
  "Har so'z endi besh bosqichli yo'ldan o'tadi: ma'no, quloq, imlo, gap, yod. Keyingi mashqni so'zning o'zi tanlaydi.",
  "Ikki so'zni adashtirsangiz, ular keyingi safar yonma-yon chiqadi.",
  "Imloda xato qilsangiz, aynan qaysi harfda adashganingiz ko'rinadi.",
  "Uzun so'zlar bo'laklardan yig'iladi: un + happy, care + less.",
  "To'g'ri eslagan har so'zingiz toshni tepaga suradi, yo'lda esa hikoya davom etadi.",
  "Yo'lda odamlar uchraydi: Mila xatidan so'z tushirib qo'yadi, Leo bilan Teo o'xshash so'zlarni adashtiradi.",
  "Ilovani yopsangiz ham tosh to'xtamaydi. Faqat so'z esdan chiqqanda to'xtaydi.",
  "Yangi so'z siz biladigan ildizga ega bo'lsa, ilova buni aytib beradi.",
];
export const NEWS_IDS = NEWS.map((_, i) => `n${i}`);
export function reminder(sc: Scene, s: { streak: number; away: number }, r: Srs, news: string, esc: (x: unknown) => string, rnd = Math.random) {
  const one = (a: string[]) => a[Math.floor(rnd() * a.length)], D = r.due, h = r.hard;
  const word = h ? one([`Eng qiyini: <b>${esc(h.t)}</b>${h.tr ? `, ${esc(h.tr)}` : ""}.`, ...(h.step ? [`<b>${esc(h.t)}</b> hali ${h.step} bosqichida turibdi.`] : []), ...(r.mix ? [`<b>${esc(r.mix[0])}</b> bilan <b>${esc(r.mix[1])}</b> yana yonma-yon turibdi.`] : [])]) : "";
  const head = sc === "due" ? one([`<b>${D} ta so'z esdan chiqyapti.</b>`, `<b>Bugun ${D} ta so'z takrorlanadi.</b>`, `<b>Toshda ${D} ta so'z turibdi.</b>`])
    : sc === "streak" ? one([`<b>${s.streak} kunlik seriyangiz bugun tugashi mumkin.</b>`, `<b>${s.streak} kun ketma-ket keldingiz. Bugungisi qoldi.</b>`]) + (D ? ` Takror kutayotgan so'zlar: ${D} ta.` : " Bitta qisqa mashq yetadi.")
    : sc === "back" ? one([`<b>${s.away} kundan beri tosh joyida turibdi.</b>`, `<b>Yo'l siz to'xtagan joydan davom etadi.</b>`]) + (D ? ` ${D} ta so'z sizni kutyapti${D > 16 ? ", hammasini bir kunda qilish shart emas" : ""}.` : "")
    : one([`<b>${r.fresh} ta yangi so'z navbatda.</b>${r.fresh > 4 ? " Bugun uch-to'rttasi yetadi." : ""}`, `<b>Takror qolmadi.</b> Yangi so'z olishga yaxshi kun: navbatda ${r.fresh} ta.`]);
  const tail = r.meters > 50 && rnd() < .35 ? `Siz ${nf(r.meters)} metrdasiz.` : NEWS[Number(news.slice(1))] ?? NEWS[0];
  return [head, sc === "new" ? "" : word, tail].filter(Boolean).join("\n\n");
}
export const BTN: Record<Scene, string[]> = { due: ["Toshni qimirlatish", "Takrorlashni boshlash"], streak: ["Bugungi qadam", "Takrorlashni boshlash"], back: ["Yo'lga qaytish", "Davom etish"], new: ["Yangi so'zlarni olish"], promo: ["Yo'lga chiqish", "Ko'rish"] };
/* guruhlarga: rasm bilan bir gapni ikki marta aytmaydi, rasmni davom ettiradi */
const PROMO: Record<string, string> = {
  promo1: "<b>So'z beshta bosqichdan o'tib yodlanadi:</b> ma'nosini tanish, eshitish, yozish, gapda ishlatish, yoddan aytish. WordDrop har so'zni o'z bosqichida so'raydi.",
  promo2: "<b>affect</b> ta'sir qilmoq (fe'l), <b>effect</b> ta'sir, natija (ot). Leo bilan Teo shu ikkisini hali ham adashtiradi. WordDrop esa siz adashtirgan so'zlarni yonma-yon qo'yib beradi.",
  promo3: "<b>Tog'da Viktor degan nazoratchi bor.</b> U so'zlaringizni daftardan emas, yoddan so'raydi.",
  promo4: "<b>Mila xat tashiydi, lekin so'zlari yo'lda tushib qoladi.</b> Bo'sh joylarga o'zingiz o'rganayotgan so'zlarni qo'yasiz.",
  promo5: "<b>Remi bir hafta oldingi siz.</b> Shu hafta undan ko'proq so'z eslasangiz, ortda qoladi.",
  promo6: "<b>Lug'at daftari yopiq turaveradi, tog' esa kutmaydi.</b> Har eslangan so'z toshni bir necha metr tepaga suradi.",
  promo7: "<b>Tepaga to'qqiz daqiqada chiqadigan arqon yo'l ham bor ekan.</b> U buni yo'lning yarmida bildi. Hikoyaning qolgani WordDrop'da.",
  promo8: "<b>Ilova yopiq bo'lsa ham tosh yuradi.</b> So'zlardan biri esingizdan chiqqanda to'xtaydi va sizni kutadi.",
  promo9: "<b>10 800 metr, olti manzara, o'ttizdan ortiq komiks sahnasi.</b> Yoqilg'i esa bitta: eslab qolgan so'zlaringiz.",
  promo10: "<b>although, despite, however.</b> Uchalasi ham «lekin»ga yaqin, uchalasi ham boshqacha ishlaydi. Farqini gap ichida ko'rgan yaxshi.",
  promo11: "<b>So'z g'alati narsaga bog'lansa, tezroq esda qoladi.</b> Nino har qiyin so'zga o'xshatish topib beradi yoki o'zingiznikini saqlaydi.",
  promo12: "<b>Unutish xato emas.</b> WordDrop so'zni aynan esdan chiqay deganda qaytaradi, shunda u har safar uzoqroq qoladi.",
  promo13: "<b>Kuniga besh daqiqa takror yetadi.</b> Qaysi so'zni qachon so'rashni ilova o'zi hisoblaydi.",
  promo14: "<b>So'z yodlash bo'limi komiksga aylandi.</b> Ovozlari, qahramonlari va oxirigacha ochilmaydigan bir siri bor.",
  promo15: "<b>Arsen unutilay deb turgan so'zlarni olib ketadi.</b> Yoddan yozib bersangiz, qaytaradi. O'g'ri, lekin insofli.",
  promo16: "<b>borrow yoki lend? advice yoki advise?</b> O'xshash so'zlar bir-birini chalkashtiradi. WordDrop ularni bir yo'lda o'rgatmaydi, adashganda esa yonma-yon solishtiradi.",
};
export const promoText = (id: string) => PROMO[id] ?? PROMO.promo13;
