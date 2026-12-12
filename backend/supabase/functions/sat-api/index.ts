// Supabase Edge Function: sat-api — SATScholar backend.
// action "mentor" — SAT savoli bo'yicha o'zbekcha AI maslahatchi.
// action "chizma" — Chizma studiyasi uchun AI:
//   mode "make" — chizmadan (shakllar, belgilar, o'lchamlar) masala yozadi: test (4 variant) yoki oddiy, bosqichli yechim bilan
//   mode "draw" — matnli masaladan chizma + masala: AI shakl turi va o'lchamlarini beradi (fig), chizmani satfig.mjs aniq quradi
//                 va yozuvlar o'lchamlarga mos kelishini tekshiradi; mos kelmasa xato bilan qayta so'raladi
//   Test javobi ikkinchi, mustaqil yechish bilan tekshiriladi; mos kelmasa bir marta qayta yoziladi.
//   mode "hint"    — javobni aytmasdan, bosqichma-bosqich ishora (level 1..3)
//   mode "why"     — tanlangan javob nega xato ekanini tushuntiradi
//   mode "chat"    — savol bo'yicha erkin suhbat (yechim ko'rsatilgandan keyin)
// action "scan" — «Rasmdan yordam» (scan.ts): rasmni o'qish, yashirin yechish, javobni aytmasdan yo'l ko'rsatish
// action "note" — Daftar yozuvi bo'yicha Mentor (note.ts): explain | example | check
// action "tg-send" (multipart) / "tg-status" — Daftar faylini Drop AI botga yuborish (tg.ts)
// Limit: mehmon 15, hisob 60 so'rov/kun; Pro va adminlar cheklanmaydi ("adminga taqiq bo'lmasin").
import { createClient } from "npm:@supabase/supabase-js@2";
import { llmFetch } from "../_shared/llm.ts";
// @ts-ignore: oddiy JS modul (sat-core/src/satfig.mjs nusxasi)
import { buildFigure } from "./satfig.mjs";
import { scanRead, scanPrep, scanCoach } from "./scan.ts";
import { noteHelp } from "./note.ts";
import { tgSend, tgStatus } from "./tg.ts";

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
  if (b.mode === "step") {
    // Kalkulyator yechuvchisi: bitta qadam nega shunday ekanini tushuntirish (yechim tayyor va tekshirilgan)
    const prev = Array.isArray(b.prev) ? b.prev.slice(-6).map((x: unknown, i: number) => `${i + 1}) ${clip(x, 260)}`).join("\n") : "";
    return `Masala: ${clip(b.q, 600)}\nYechim usuli: ${clip(b.method, 80)}\nYakuniy javob (tekshirilgan): ${clip(b.ans, 300)}\n${prev ? "Oldingi qadamlar:\n" + prev + "\n" : ""}Tushuntiriladigan qadam: ${clip(b.step, 600)}\n\nFaqat shu qadamni tushuntir: bu yerda qaysi qoida yoki xossa ishlatildi, nega aynan shunday qilish mumkin va to'g'ri, oldingi qatordan qanday o'tildi. Agar o'quvchilar shu joyda ko'p xato qilsa, qaysi xato ekanini bir gapda ayt. Boshqa qadamlarni qayta yechma, yangi javob chiqarma. 3–6 gap.`;
  }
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

/* ───────── Chizma AI ───────── */
const CZ_SYSTEM = `Sen ${MENTOR_NAME} — SATScholar'da SAT Math (geometriya, algebra) masalalarini tuzuvchi tajribali o'qituvchisan.
Faqat o'zbek tilida (lotin yozuvi) yoz. O'quvchiga «siz» deb murojaat qil. Formulalar $...$ ichida LaTeX (masalan $\\sqrt{2}$, $\\frac{3}{4}$, $\\pi$).
Har hisobni ikki marta tekshir. Javobing FAQAT bitta JSON obyekt bo'lsin — undan oldin ham, keyin ham matn yo'q, kod bloki yo'q.`;
const LEVEL: Record<string, string> = { easy: "oson (1–2 qadam)", medium: "o'rta (SAT darajasi, 2–3 qadam)", hard: "qiyin (SAT'ning eng qiyin savollari darajasi, 3–5 qadam)" };
const FILLS = ["blue", "green", "yellow", "pink", "purple", "orange", "none"];
const OUT_Q = (kind: string) => kind === "test"
  ? `"q": masala matni (1–3 gap), "opts": aynan 4 ta qisqa variant (son yoki ifoda, LaTeX $...$ bilan), "correct": to'g'ri variant indeksi (0–3), "sol": bosqichli yechim (raqamlangan 2–6 qadam, oxirida javob)
Variant — faqat yakuniy qiymat (son yoki ifoda): hisob, «=» belgisi va izoh yozilmasin. Noto'g'ri variantlar tipik xatolardan chiqsin (formulani adashtirish, yarmini olish, birlikni unutish) va to'g'ri javob o'rni tasodifiy bo'lsin.`
  : `"q": masala matni (1–3 gap), "answer": qisqa yakuniy javob, "sol": bosqichli yechim (raqamlangan 2–6 qadam, oxirida javob)`;
function czPrompt(b: any) {
  const kind = b.kind === "plain" ? "plain" : "test", lv = LEVEL[b.level] || LEVEL.medium, idea = clip(b.idea, 300);
  if (b.mode === "draw") return `O'quvchi quyidagi masala yoki g'oya bo'yicha chizma va masala so'radi:
«${clip(b.text, 900)}»
Qiyinlik: ${lv}. Tur: ${kind === "test" ? "test (4 variant)" : "oddiy (javob va yechim)"}.
Chizmani dastur o'zi aniq geometriya bilan chizadi — sen koordinata bermaysan, faqat shakl turi, HAQIQIY o'lchamlar va yozuvlarni berasan.
JSON maydonlari:
"fig": shakl. Turlari (o'lchamlar — musbat sonlar):
  {"fig":"triangle","a":BC,"b":CA,"c":AB,"A":gradus,"B":gradus,"C":gradus,"right":"C"} — yetarlisini ber: 3 tomon; yoki 2 tomon va ular orasidagi burchak; yoki 2 burchak va 1 tomon; to'g'ri burchakli bo'lsa "right" (to'g'ri burchak uchi) va 2 tomon
  {"fig":"rect","w":AB,"h":BC}  {"fig":"square","a":..}
  {"fig":"parallelogram","a":AB,"b":AD,"angle":A burchak}  {"fig":"rhombus","a":..,"angle":..} yoki {"fig":"rhombus","d1":AC,"d2":BD}
  {"fig":"trapezoid","a":pastki asos AB (KATTA asos),"b":yuqori asos DC (kichik asos),"h":balandlik,"type":"iso|right"} — teng yonli (iso) bo'lsa h o'rniga "leg" (yon tomon) ham bo'ladi; "right" — A va D to'g'ri burchak
  {"fig":"regular","n":tomonlar soni,"a":tomon,"center":"O"}
  {"fig":"circle","r":..,"center":"O","points":{"A":200,"B":340,"C":90},"segs":["AB","OA"],"polys":["ABC"],"inscribed":4,"outer":"square","sector":"AOB","arcs":{"AB":"80°"}} — points: aylanadagi nuqta, markazdan yo'nalish gradusda (0 — o'ngga, 90 — tepaga); segs — chiziladigan kesmalar; polys — ko'pburchak; inscribed — aylanaga ichki chizilgan muntazam n-burchak (nomlari "names"); outer:"square" — aylana kvadratga ichki chizilgan; sector — bo'yalgan sektor; arcs — yoy gradus yozuvi
  {"fig":"transversal","angle":1-burchak gradusi,"lines":["l","m","t"],"marks":{"1":"65°","7":"x"}} — ikki parallel to'g'ri chiziq va kesuvchi; burchak raqamlari: yuqori kesishmada 1 o'ng-yuqori, 2 chap-yuqori, 3 chap-pastki, 4 o'ng-pastki; pastkida 5–8 shu tartibda
  Koordinata tekisligi: {"fig":"coord","graphs":[...],"points":{"A":[2,5]},"coords":true,"segs":["AB"],"polys":["ABC"],"intersections":true,"x":[-6,6],"y":[-4,8]} — grafiklar: {"f":"line","m":2,"b":1} yoki {"f":"line","p":[[0,1],[2,5]]}; {"f":"vline","x":3}; {"f":"quad","a":1,"b":-4,"c":3} yoki {"f":"quad","a":1,"h":2,"k":-1} (uchi bilan); {"f":"abs","a":1,"h":0,"k":0}; {"f":"exp","a":2,"b":1.5}; {"f":"poly","c":[c0,c1,c2,c3]} (y = c0 + c1·x + c2·x² + …); {"f":"circle","h":1,"k":-2,"r":3}; {"f":"ineq","m":..,"b":..,"op":">|>=|<|<="} (soha bo'yaladi). Har grafikda "marks":["vertex","roots","yint","center"] — shu nuqtalar belgilanadi; "label":"auto" — tenglamasi chizmada yoziladi (faqat masalada tenglama BERILGAN bo'lsa; tenglamani topish so'ralsa label bermang). "coords":true — nuqtalar koordinatasi bilan yoziladi (javob bo'lsa bermang); "points" yozuvini alohida "labels":{"A":"(2, 5)"} bilan ham berish mumkin. x, y — oyna (ixtiyoriy, bo'lmasa o'zi tanlanadi).
  Fazoviy: {"fig":"cube","a":..}  {"fig":"box","l":uzunlik,"w":eni,"h":balandlik}  {"fig":"prism","a":uchburchak asosi,"b":uchburchak balandligi,"L":prizma uzunligi,"apex":0} (apex 0 — to'g'ri burchakli uchburchak, 0.5 — teng yonli)  {"fig":"pyramid","a":kvadrat asos tomoni,"h":balandlik}  {"fig":"cylinder","r":..,"h":..}  {"fig":"cone","r":..,"h":..}  {"fig":"sphere","r":..}  {"fig":"hemisphere","r":..}
  Uchlar: to'rtburchaklarda A — chap past, B — o'ng past, C — o'ng yuqori, D — chap yuqori (trapetsiyada asoslar AB va DC); uchburchakda a = BC, b = CA, c = AB. Boshqa nomlar kerak bo'lsa "names":"KLMN" (aynan shu tartibda). Fazoviy shakllarda nom odatda kerak emas.
  Yozuvlar (chizmada ko'rinadigan): "sides":{"AB":"10","AC":"x"} — tomon, diagonal yoki kesma; "angles":{"A":"65°","ACB":"x"}; "labels":{"h":"6"} — balandlik (uchburchak, parallelogramm, trapetsiyada chiziladi); fazoviylarda "labels" kalitlari: kub — "a", "d" (fazoviy diagonal); box — "l","w","h","d"; prism — "a","b","L","c" (uchburchak qiya tomoni); pyramid — "a","h","s" (apofema),"e" (yon qirra); cylinder — "r","h","d"; cone — "r","h","l" (yasovchi); sphere, hemisphere — "r" yoki "d"; aylanada — "r","d". "fill":"${FILLS.join("|")}".
  Masalan, «radiusi 3, balandligi 8 bo'lgan silindr hajmi» uchun: {"fig":"cylinder","r":3,"h":8,"labels":{"r":"3","h":"8"}}; «konusning radiusi 5, balandligi 12, yasovchisi?» uchun: {"fig":"cone","r":5,"h":12,"labels":{"r":"5","h":"12","l":"x"}}.
  Muhim: o'lchamlar haqiqiy bo'lsin — dastur chizmani aynan shular bilan chizadi va har bir yozuvdagi son o'lchamga mos kelishini tekshiradi (mos kelmasa javob rad etiladi). Masaladagi har bir berilgan qiymat yozuv bo'lsin, topiladigan qiymat — "x" yoki "?". Javob chizmada yozilmasin. Javob sonini yozuv qilib qo'yma.
Funksiya, grafik, to'g'ri chiziq tenglamasi, tengsizliklar sistemasi, koordinatadagi nuqta va masofa masalalari — "coord".
Faqat shakl bu turlarning hech biriga to'g'ri kelmasa, "fig" o'rniga "shapes" ber (katak birligida, y pastga o'sadi, maydon 0..22 x 0..14): [{"t":"poly","p":[[x,y],...],"right":[uch indekslari]}, {"t":"circle","c":[x,y],"r":son}, {"t":"line","p":[[x,y],[x,y]]}, {"t":"angle","p":[[x,y],[uch],[x,y]]}, {"t":"label","x":son,"y":son,"s":"A"}].
${OUT_Q(kind)}
Masala matnida koordinata va «katak» so'zini ishlatma. Masala matnidagi nomlar chizmadagi nomlar bilan bir xil bo'lsin. Variantlar orasida qiymati teng ikkita variant bo'lmasin (masalan 10 va $\\sqrt{100}$).`;
  return `O'quvchi katak daftarda quyidagi chizmani chizdi. Koordinatalar faqat shakllarning shakli va o'zaro joylashuvini tushunishing uchun (1 birlik = 1 katak, y pastga o'sadi):
${clip(b.figure, 3500)}
Muhim qoidalar:
- O'quvchi yozgan yozuvlar (sonlar, «x», «60°») — masaladagi berilgan qiymatlar. Ular chizmadagi katak uzunligidan ustun turadi.
- ${b.measure ? "O'quvchi chizmada katak o'lchamlarini ko'rsatib qo'ygan — yozuv bo'lmagan tomonlar uchun ularni berilgan qiymat sifatida ishlatsang bo'ladi." : "Katak o'lchamlari chizmada ko'rinmaydi. Yozuvdan tashqari qiymat kerak bo'lsa, uni masala matnida ber va u chizmaga mos bo'lsin."}
- Masala matnida koordinata, nuqta koordinatalari va «katak» so'zini ISHLATMA (o'quvchi koordinata tekisligini so'ramagan bo'lsa).
- Chizmada bir-biriga bog'lanmagan shakllar bo'lsa, asosiy shaklga e'tibor qarat; ikkinchisini faqat tabiiy bog'lanish bo'lsa ishlat.
- Masala chizmaga qarab tushunarli bo'lsin: o'quvchi chizmani ko'rib, matnni o'qib yecha olsin.
${b.q ? `O'quvchining qoralama savoli (yaxshila, mazmunini saqla): «${clip(b.q, 600)}»\n` : ""}${idea ? `O'quvchi istagi: ${idea}\n` : ""}Qiyinlik: ${lv}. Tur: ${kind === "test" ? "test (4 variant)" : "oddiy (javob va yechim)"}.
Shu chizma bo'yicha SAT uslubidagi bitta masala tuz. Chizmadagi nomlardan (A, B, C, O, x) foydalan; nom bo'lmasa, matnda tushunarli qilib ayt (masalan «to'g'ri burchakli uchburchakning katetlari...»).
JSON maydonlari: ${OUT_Q(kind)}`;
}
function parseJson(t: string): any {
  const s = t.replace(/<think>[\s\S]*?<\/think>/g, "").replace(/```(json)?/g, ""), a = s.indexOf("{"), z = s.lastIndexOf("}");
  if (a < 0 || z <= a) return null;
  try { return JSON.parse(s.slice(a, z + 1)); } catch { try { return JSON.parse(s.slice(a, z + 1).replace(/\\(?!["\\/bfnrtu])/g, "\\\\")); } catch { return null; } }
}
const num = (v: unknown, lo: number, hi: number) => { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, Math.round(n * 2) / 2)) : null; };
const pt = (p: any) => (Array.isArray(p) && p.length === 2 ? [num(p[0], 0, 30), num(p[1], 0, 20)] : null);
function cleanShapes(arr: any): any[] {
  if (!Array.isArray(arr)) return [];
  const out: any[] = [];
  for (const s of arr.slice(0, 12)) {
    if (!s || typeof s !== "object") continue;
    const fill = FILLS.includes(s.fill) && s.fill !== "none" ? s.fill : undefined;
    if (s.t === "poly" || s.t === "line" || s.t === "angle") {
      const p = (Array.isArray(s.p) ? s.p : []).slice(0, 8).map(pt);
      if (p.some((q: any) => !q || q[0] == null || q[1] == null)) continue;
      if ((s.t === "poly" && p.length < 3) || (s.t === "line" && p.length !== 2) || (s.t === "angle" && p.length !== 3)) continue;
      const right = s.t === "poly" && Array.isArray(s.right) ? s.right.map(Number).filter((i: number) => Number.isInteger(i) && i >= 0 && i < p.length).slice(0, 4) : undefined;
      out.push({ t: s.t, p, ...(right && right.length ? { right } : {}), ...(fill && s.t === "poly" ? { fill } : {}) });
    } else if (s.t === "circle") {
      const c = pt(s.c), r = num(s.r, 0.5, 10); if (!c || c[0] == null || c[1] == null || r == null) continue;
      out.push({ t: "circle", c, r, ...(fill ? { fill } : {}) });
    } else if (s.t === "label") {
      const x = num(s.x, 0, 30), y = num(s.y, 0, 20), t = clip(s.s, 8).trim(); if (x == null || y == null || !t) continue;
      out.push({ t: "label", x, y, s: t });
    }
  }
  return out;
}
// Variantni songa aylantirish (LaTeX: kasr, ildiz, π, daraja, °). Son bo'lmasa — null.
export function optValue(src: string): number | null {
  let t = String(src).replace(/\$/g, "").replace(/\\left|\\right|\\,|\\!|\;|\s+/g, "").replace(/\^\{?\\circ\}?|°|\\%|%/g, "").replace(/\\text\{[^}]*\}/g, "");
  for (let k = 0; k < 6; k++) t = t.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))").replace(/\\sqrt\[(\d+)\]\{([^{}]+)\}/g, "(($2)**(1/$1))").replace(/\\sqrt\{([^{}]+)\}/g, "S($1)");
  t = t.replace(/\\sqrt(\d+)/g, "S($1)").replace(/\\pi/g, "P").replace(/\\cdot|\\times/g, "*").replace(/\^\{([^{}]+)\}/g, "**($1)").replace(/\^(\d+)/g, "**$1").replace(/(\d+),(\d{3})(?!\d)/g, "$1$2");
  t = t.replace(/(\d|\))(?=[(SP])/g, "$1*").replace(/P(?=[\d(S])/g, "P*");
  if (!t || /[^\d.+\-*/()SP]/.test(t)) return null;
  try { const v = Function("S", "P", `"use strict";return (${t});`)(Math.sqrt, Math.PI); return typeof v === "number" && Number.isFinite(v) ? v : null; } catch { return null; }
}
function sameOpts(opts: string[]) {   // ikki variant bir xil qiymatga teng bo'lsa (masalan 10 va √100)
  const v = opts.map(optValue);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (v[i] != null && v[j] != null && Math.abs(v[i]! - v[j]!) < 1e-9 * Math.max(1, Math.abs(v[i]!))) return true;
  return opts.some((o, i) => opts.findIndex((x) => x.replace(/\s|\$/g, "") === o.replace(/\s|\$/g, "")) !== i);
}
function cleanQ(d: any, kind: string) {
  if (!d || typeof d.q !== "string" || !d.q.trim()) return null;
  const solTxt = Array.isArray(d.sol) ? d.sol.map((x: unknown, i: number) => { const t = String(x ?? "").trim(); return /^\d+[.)]/.test(t) ? t : `${i + 1}. ${t}`; }).join("\n") : String(d.sol ?? "");
  // model ba'zan qator oxirini «\\n» matni sifatida qaytaradi (\neq, \nabla kabi buyruqlar saqlanadi)
  const r: any = { q: clip(d.q, 900).trim(), sol: clip(solTxt.replace(/\\n(?![a-z])/g, "\n").replace(/ ,(\d+\.)/g, "\n$1").replace(/([.!?:$])[ \t]+(\d{1,2})\.[ \t]/g, "$1\n$2. "), 3000).trim() };
  if (kind === "test") {
    if (!Array.isArray(d.opts) || d.opts.length !== 4) return null;
    r.opts = d.opts.map((o: unknown) => clip(o, 120).trim()); const c = Number(d.correct);
    if (!Number.isInteger(c) || c < 0 || c > 3 || r.opts.some((o: string) => !o || /=|\\approx/.test(o)) || sameOpts(r.opts)) return null;
    r.correct = c;
  } else r.answer = clip(d.answer, 300).trim();
  return r;
}
async function ask(msgs: any[], effort = "medium", max = 3000) {
  const r = await llmFetch({ body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: msgs, temperature: 0.4, max_tokens: max, reasoning_effort: effort, include_reasoning: false }) }, { timeoutMs: 50000 });
  if (!r.ok) return null;
  const d = await r.json().catch(() => null);
  return String(d?.choices?.[0]?.message?.content ?? "");
}
// Mustaqil tekshiruv: masalani to'g'ri javobni bilmagan holda yechadi
async function verify(figure: string, q: any): Promise<boolean> {
  const t = await ask([{ role: "system", content: "Sen SAT Math masalalarini aniq yechuvchisan. Javobing faqat JSON: {\"letter\":\"A|B|C|D\"}" },
    { role: "user", content: `Chizma:\n${clip(figure, 3500)}\n\nMasala: ${q.q}\n${q.opts.map((o: string, i: number) => `${"ABCD"[i]}) ${o}`).join("\n")}\nYech va to'g'ri variant harfini qaytar.` }], "medium", 2000);
  const j = t ? parseJson(t) : null; const L = String(j?.letter || "").trim().toUpperCase();
  return "ABCD".indexOf(L) === q.correct;
}
function shapesText(sh: any[]) {   // draw rejimida tekshiruv uchun chizma tavsifi
  return sh.map((s) => s.t === "label" ? `belgi «${s.s}» (${s.x}, ${s.y})` : s.t === "circle" ? `aylana markaz (${s.c}) r=${s.r}` : `${s.t === "poly" ? "ko'pburchak" : s.t === "line" ? "kesma" : "burchak"} ${s.p.map((q: number[]) => `(${q})`).join(" ")}${s.right ? ` to'g'ri burchak uchlari: ${s.right}` : ""}`).join("\n");
}
// Berilgan qiymat chizmada yozilmagan bo'lsa: masala matnida aynan shu son bor o'lchamlarga yozuv qo'yiladi
const AUTO: Record<string, string[]> = { cylinder: ["r", "h"], cone: ["r", "h", "l"], sphere: ["r"], hemisphere: ["r"], cube: ["a"], box: ["l", "w", "h"], prism: ["a", "b", "L"], pyramid: ["a", "h"], circle: ["r"] };
function autoLabel(fig: any, q: string) {
  const keys = AUTO[String(fig?.fig || "")]; if (!keys) return fig;
  const txt = String(q).replace(/\$|\\text\{[^}]*\}/g, " "), labels = { ...(fig.labels || {}) };
  for (const k of keys) {
    const v = Number(fig[k] ?? (k === "a" && fig.fig === "pyramid" ? fig.l : undefined));
    if (labels[k] != null || !Number.isFinite(v) || v <= 0) continue;
    const sv = String(Math.round(v * 100) / 100), re = new RegExp(`(^|[^\\d.,])${sv.replace(".", "[.,]")}(?![\\d]|[.,]\\d)`);
    if (re.test(txt)) labels[k] = sv;
  }
  return { ...fig, labels };
}
const hasLabels = (f: any) => ["labels", "sides", "angles", "marks", "arcs"].some((k) => f?.[k] && Object.keys(f[k]).length);
function figOf(d: any): any {   // AI bergan shakl → satfig bilan qurish (xato bo'lsa errors)
  if (!d?.fig || typeof d.fig !== "object" || JSON.stringify(d.fig).length > 3000) return null;
  try { return buildFigure(d.fig); } catch { return { parts: [], errors: ["shaklni qurib bo'lmadi"], desc: "" }; }
}
async function chizma(b: any, left: number | null) {
  const kind = b.kind === "plain" ? "plain" : "test", t0 = Date.now();
  if (b.mode === "draw" ? !clip(b.text, 900).trim() : !clip(b.figure, 3500).trim()) return json({ error: "bad_request", msg: b.mode === "draw" ? "Masala yoki g'oyani yozing." : "Avval biror shakl chizing." }, 400);
  let best: any = null, unsure = true;
  const msgs: any[] = [{ role: "system", content: CZ_SYSTEM }, { role: "user", content: czPrompt(b) }];
  for (let attempt = 0; attempt < 3 && Date.now() - t0 < 85000; attempt++) {
    const t = await ask(msgs);
    if (t == null) break;
    const d = parseJson(t), q = cleanQ(d, kind);
    const retry = (why: string) => { msgs.push({ role: "assistant", content: clip(t, 4000) }, { role: "user", content: `${why} Xatoni tuzatib, to'liq JSON'ni qaytadan ber.` }); };
    if (!q) { retry("JSON noto'g'ri yoki to'liq emas (q, opts — aynan 4 ta, qiymati har xil, correct, sol kerak)."); continue; }
    if (q.q.match(/katak|\(\s*\d+\s*[;,]\s*\d+\s*\)/i) && b.mode === "make" && attempt === 0 && !/koordinat/i.test(String(b.idea || ""))) { retry("Masala matnida koordinata yoki «katak» bor — ularsiz yoz."); continue; }
    let extra: any = {}, figure = "(1 birlik = 1 katak, y pastga o'sadi)\n" + clip(b.figure, 3500);
    if (b.mode === "draw") {
      if (d?.fig && typeof d.fig === "object") d.fig = autoLabel(d.fig, q.q);
      if (d?.fig && typeof d.fig === "object" && d.fig.fig !== "coord" && !hasLabels(d.fig)) { retry("Chizmada birorta yozuv yo'q: masaladagi berilgan qiymatlarni \"labels\"/\"sides\"/\"angles\" bilan, topiladiganini «x» bilan yoz."); continue; }
      const f = figOf(d);
      if (f) {
        if (f.errors.length || !f.parts.length) { retry(`Chizmada xato: ${f.errors.join("; ")}.`); continue; }
        extra = { fig: f.spec }; figure = f.desc;
      } else {
        const shapes = cleanShapes(d.shapes);
        if (!shapes.length) { retry("Chizma yo'q: \"fig\" (yoki zarur bo'lsa \"shapes\") bering."); continue; }
        extra = { shapes }; figure = "(1 birlik = 1 katak, y pastga o'sadi)\n" + shapesText(shapes);
      }
    }
    best = { ...q, ...extra };
    if (kind !== "test") { unsure = false; break; }
    if (await verify(figure, q)) { unsure = false; break; }
    retry("Mustaqil tekshiruvda boshqa variant to'g'ri chiqdi: hisobni chizmadagi o'lchamlar bilan qaytadan tekshir.");
  }
  if (!best) return json({ error: "ai_unavailable", msg: `${MENTOR_NAME} masala tuza olmadi. Birozdan keyin qayta urinib ko'ring.` }, 503);
  return json({ ...best, unsure, left, name: MENTOR_NAME });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "POST" }, 405);
  // Daftar → Drop AI bot: fayl (multipart) yuborish
  if ((req.headers.get("content-type") || "").startsWith("multipart/form-data")) {
    let form: FormData; try { form = await req.formData(); } catch { return json({ error: "bad_form" }, 400); }
    if (form.get("action") !== "tg-send") return json({ error: "unknown_action" }, 400);
    return tgSend(SB, await who(req), form, json, take);
  }
  let b: any; try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  if (b?.action === "tg-status") return tgStatus(SB, await who(req), json);
  if (b?.action !== "mentor" && b?.action !== "chizma" && b?.action !== "scan" && b?.action !== "note") return json({ error: "unknown_action" }, 400);
  if (b.action === "scan" && !["read", "prep", "coach"].includes(b.mode)) return json({ error: "bad_request" }, 400);
  if (b.action === "mentor" && (!b.q || !["hint", "why", "chat", "step"].includes(b.mode))) return json({ error: "bad_request" }, 400);
  if (b.action === "note" && !["explain", "example", "check"].includes(b.mode)) return json({ error: "bad_request" }, 400);
  if (b.action === "chizma" && !["make", "draw"].includes(b.mode)) return json({ error: "bad_request" }, 400);

  const user = await who(req);
  const free = user ? await unlimited(user.id) : false;
  let left: number | null = null;
  // Bitta so'rovni limitdan yechadi; limit tugagan bo'lsa tayyor 429 javobini qaytaradi.
  const charge = async (): Promise<Response | null> => {
    if (free) return null;
    const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "na";
    const lim = user ? LIMIT_USER : LIMIT_GUEST, n = await take(user ? "u:" + user.id : "ip:" + ip, lim);
    if (n < 0) return json({ error: "limit", limit: lim, msg: user ? `Bugungi ${lim} ta ${MENTOR_NAME} so'rovi tugadi. Ertaga yana davom etamiz.` : `Mehmon uchun kunlik ${lim} ta so'rov tugadi. Kirsangiz, limit ${LIMIT_USER} taga oshadi.` }, 429);
    left = lim - n; return null;
  };
  (charge as any).left = () => left;
  // scan: rasm o'qish 1 ta so'rov; yashirin yechish (read chiptasi bilan) va aniq tekshiruvlar bepul — scan.ts o'zi hisoblaydi.
  if (b.action === "scan") return b.mode === "read" ? scanRead(b, json, charge) : b.mode === "prep" ? scanPrep(b, json) : scanCoach(b, json, charge);
  { const r = await charge(); if (r) return r; }
  if (b.action === "chizma") return chizma(b, left);
  if (b.action === "note") return noteHelp(b, json, left);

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
