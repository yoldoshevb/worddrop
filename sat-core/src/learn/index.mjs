/* SATScholar darslari (window.WDLearn): Math va Reading & Writing.
   Dars: { id, u, t, en, mins, skill, goal[], s[] (bo'limlar), ex[] (namunalar), trap[] ([sarlavha, to'g'ri yo'l]), tip[], sum[] }
   Bo'lim: { h, p, v? (WDMath.vis), ps? (inglizcha parcha), chk? } — chk: { q, ps?, o[], a, why, w?[] (har noto'g'ri variant izohi) }
   Namuna: { lvl, q, ps?, st[] (WDMath.steps qadamlari) }. Matnda: $TeX$, **qalin**, ==belgilangan==, ____ bo'sh joy. */
import { M0 } from './m0.mjs';
import { M1 } from './m1.mjs';
import { M2 } from './m2.mjs';
import { M3 } from './m3.mjs';
import { M4 } from './m4.mjs';
import { R0 } from './r0.mjs';
import { R1 } from './r1.mjs';
import { R2 } from './r2.mjs';

export const TRACKS = [
  { id: 'm', t: 'Math', d: "Arifmetikadan SAT'ning eng qiyin algebra va geometriya savollarigacha." },
  { id: 'rw', t: 'Reading and Writing', d: "Matn o'qish, dalil tanlash, bog'lovchilar va ingliz tili grammatikasi." },
];
export const UNITS = [
  { id: 'm0', tr: 'm', t: 'Noldan asoslar', en: 'Foundations', d: "Arifmetika va algebra tili: keyingi hamma bo'limlar shunga tayanadi." },
  { id: 'm1', tr: 'm', t: 'Algebra', en: 'Algebra', d: "Chiziqli tenglama, tengsizlik, funksiya va sistemalar. SAT Math'ning taxminan 35%." },
  { id: 'm2', tr: 'm', t: 'Advanced Math', en: 'Advanced Math', d: "Kvadrat, ko'rsatkichli, ratsional funksiyalar va teng kuchli ifodalar. Taxminan 35%." },
  { id: 'm3', tr: 'm', t: "Ma'lumotlar tahlili", en: 'Problem-Solving and Data Analysis', d: "Foiz, nisbat, statistika, ehtimollik va grafiklar. Taxminan 15%." },
  { id: 'm4', tr: 'm', t: 'Geometriya va trigonometriya', en: 'Geometry and Trigonometry', d: "Burchak, uchburchak, aylana, yuza, hajm va trigonometriya. Taxminan 15%." },
  { id: 'r0', tr: 'rw', t: "Bo'lim bilan tanishuv", en: 'How Reading and Writing works', d: "Savol turlari, vaqt va har savolga qo'llanadigan umumiy usul." },
  { id: 'r1', tr: 'rw', t: "Matn tuzilishi va so'z boyligi", en: 'Craft and Structure', d: "So'zning kontekstdagi ma'nosi, matn maqsadi va ikki matnni solishtirish. Taxminan 28%." },
  { id: 'r2', tr: 'rw', t: "Ma'lumot va g'oyalar", en: 'Information and Ideas', d: "Asosiy g'oya, dalil (matn va jadval) va mantiqiy xulosa. Taxminan 26%." },
  { id: 'r3', tr: 'rw', t: "G'oyalarni ifodalash", en: 'Expression of Ideas', d: "Bog'lovchi so'zlar va qaydlardan maqsadga mos gap tuzish. Taxminan 20%." },
  { id: 'r4', tr: 'rw', t: 'Tinish belgilari va gap chegaralari', en: 'Conventions: Boundaries', d: "Nuqta, vergul, nuqtali vergul, ikki nuqta va tire qachon qo'yiladi." },
  { id: 'r5', tr: 'rw', t: "Shakl, moslik va ma'no", en: 'Conventions: Form, Structure, and Sense', d: "Ega-kesim, olmosh, zamon, egalik, aniqlovchi va parallel tuzilma." },
];
export const LESSONS = [...M0, ...M1, ...M2, ...M3, ...M4, ...R0, ...R1, ...R2];
const BY = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const get = (id) => BY[id] || null;
export const unit = (id) => UNITS.find((u) => u.id === id) || null;
export const track = (l) => (l.u[0] === 'r' ? 'rw' : 'm');
export const list = (tr) => LESSONS.filter((l) => track(l) === tr);
