// Masala turlari (forma orqali): foiz, nisbat va tezlik, birliklar, geometriya, koordinata, statistika, ehtimollik.
// Har biri: qadamlar, javob, tekshiruv va o'ziga mos grafik (bar model, ikki qatorli son o'qi, chizma, diagramma, jadval).
import { Q, Surd, gcd, lcm } from './q.mjs';
import { step, valTex, niceNum, approxTex, forms as formsOf, COL } from './util.mjs';
import { arithSteps } from './arith.mjs';

const F = (k, label, v, extra = {}) => ({ k, label, v: String(v), ...extra });
export const WORD = {
  percent: { title: 'Foiz', items: [
    { id: 'pct_of', title: 'Sonning foizi', hint: '80 ning 15% i', fields: [F('p', 'Foiz, %', 15), F('n', 'Son', 80)] },
    { id: 'pct_what', title: 'Necha foiz?', hint: '12 soni 80 ning necha foizi', fields: [F('part', 'Qism', 12), F('whole', 'Butun', 80)] },
    { id: 'pct_whole', title: 'Foizi bo\'yicha butunni topish', hint: '30% i 12 ga teng son', fields: [F('part', 'Qism', 12), F('p', 'Foiz, %', 30)] },
    { id: 'pct_change', title: "Foiz o'zgarishi", hint: '50 dan 65 ga', fields: [F('a', 'Eski qiymat', 50), F('b', 'Yangi qiymat', 65)] },
    { id: 'pct_apply', title: 'Foizga oshirish / kamaytirish', hint: '80 ni 15% ga oshirish (kamaytirish uchun −15)', fields: [F('n', 'Son', 80), F('p', "O'zgarish, %", 15)] },
    { id: 'pct_chain', title: 'Ketma-ket foizlar', hint: '+20%, keyin −20%', fields: [F('n', 'Boshlang\'ich qiymat', 100), F('list', "O'zgarishlar, % (vergul bilan)", '20, -20', { type: 'text' })] },
    { id: 'pct_orig', title: 'Asl qiymatni topish', hint: '20% chegirmadan keyin 64', fields: [F('fin', 'Yakuniy qiymat', 64), F('p', "O'zgarish, %", -20)] },
    { id: 'int_simple', title: 'Oddiy foiz (kredit/omonat)', fields: [F('P', 'Boshlang\'ich summa', 1000), F('r', 'Yillik foiz, %', 5), F('t', 'Yillar', 3)] },
    { id: 'int_comp', title: 'Murakkab foiz', fields: [F('P', 'Boshlang\'ich summa', 1000), F('r', 'Yillik foiz, %', 5), F('t', 'Yillar', 3), F('n', 'Yiliga necha marta qo\'shiladi', 1)] },
  ] },
  ratio: { title: 'Nisbat va tezlik', items: [
    { id: 'prop', title: 'Proporsiya', hint: 'a : b = c : x', fields: [F('a', 'a', 3), F('b', 'b', 5), F('c', 'c', 12)] },
    { id: 'split', title: "Nisbatda bo'lish", hint: '120 ni 2 : 3 : 5 nisbatda', fields: [F('total', 'Jami', 120), F('ratio', 'Nisbat', '2:3:5', { type: 'text' })] },
    { id: 'rate', title: 'Tezlik / birlik narx', hint: '150 km 2.5 soatda; 4 soatda qancha?', fields: [F('amt', 'Miqdor', 150), F('per', 'Vaqt / soni', 2.5), F('target', 'Kerakli vaqt / soni', 4), F('u1', 'Miqdor birligi', 'km', { type: 'text' }), F('u2', 'Vaqt birligi', 'soat', { type: 'text' })] },
  ] },
  units: { title: 'Birliklar', items: [
    { id: 'convert', title: "Birlikni o'girish", fields: [F('v', 'Qiymat', 5), F('from', 'Qaysi birlikdan', 'mi', { type: 'unit' }), F('to', 'Qaysi birlikka', 'km', { type: 'unit' })] },
  ] },
  geometry: { title: 'Geometriya', items: [
    { id: 'right', title: "To'g'ri burchakli uchburchak", hint: 'Ikki tomonni kiriting (c — gipotenuza)', fields: [F('a', 'a (katet)', 6), F('b', 'b (katet)', 8), F('c', 'c (gipotenuza)', '')] },
    { id: 'tri', title: 'Uchburchakni yechish', hint: 'Istalgan 3 ta qiymat (kamida bitta tomon)', fields: [F('a', 'a', 7), F('b', 'b', 5), F('c', 'c', ''), F('A', 'A°', ''), F('B', 'B°', ''), F('C', 'C°', 60)] },
    { id: 'circle', title: 'Aylana, yoy, sektor', hint: 'Bittasini kiriting; burchak — ixtiyoriy', fields: [F('r', 'Radius r', 6), F('d', 'Diametr d', ''), F('C', 'Uzunlik C', ''), F('S', 'Yuza', ''), F('ang', 'Markaziy burchak°', 60)] },
    { id: 'solid', title: 'Hajm va sirt', fields: [F('type', 'Jism', 'cylinder', { type: 'select', opts: [['cube', 'Kub'], ['box', 'Parallelepiped'], ['cylinder', 'Silindr'], ['cone', 'Konus'], ['sphere', 'Shar'], ['pyramid', 'Piramida (kvadrat asos)']] }), F('a', "a / r (radius yoki qirra)", 3), F('b', "b (kenglik)", ''), F('h', 'h (balandlik)', 7)] },
    { id: 'polygon', title: "Ko'pburchak burchaklari", fields: [F('n', 'Tomonlar soni', 6)] },
  ] },
  coord: { title: 'Koordinata', items: [
    { id: 'two_points', title: 'Ikki nuqta', hint: 'Qiyalik, masofa, o\'rta nuqta, to\'g\'ri chiziq', fields: [F('x1', 'x₁', -2), F('y1', 'y₁', 1), F('x2', 'x₂', 4), F('y2', 'y₂', 5)] },
    { id: 'par_perp', title: 'Parallel va perpendikulyar', hint: "y = mx + b ga parallel/perpendikulyar, (x₀; y₀) dan o'tuvchi", fields: [F('m', 'm (qiyalik)', 2), F('b', 'b', 1), F('x0', 'x₀', 3), F('y0', 'y₀', -1)] },
    { id: 'circle_eq', title: 'Aylana tenglamasi', hint: 'Umumiy ko\'rinish: x² + y² + Dx + Ey + F = 0', fields: [F('D', 'D', -4), F('E', 'E', 6), F('F', 'F', -12)] },
  ] },
  stats: { title: 'Statistika', items: [
    { id: 'list', title: "Ma'lumotlar ro'yxati", hint: "O'rtacha, median, moda, oraliq, standart chetlanish, kvartillar", fields: [F('list', 'Qiymatlar (vergul bilan)', '4, 8, 6, 5, 3, 8, 9, 8', { type: 'text' }), F('add', "Qo'shiladigan qiymat (ixtiyoriy)", '')] },
    { id: 'freq', title: 'Chastotalar jadvali', fields: [F('vals', 'Qiymatlar', '1, 2, 3, 4', { type: 'text' }), F('freq', 'Chastotalar', '3, 5, 2, 1', { type: 'text' })] },
  ] },
  prob: { title: 'Ehtimollik', items: [
    { id: 'basic', title: 'Oddiy ehtimollik', fields: [F('fav', 'Qulay hollar', 3), F('tot', 'Jami hollar', 12)] },
    { id: 'table', title: 'Ikki yoqlama jadval', hint: 'Qatorlar va ustunlar nomi, 4 son', fields: [F('r', 'Qatorlar', "O'g'il, Qiz", { type: 'text' }), F('c', 'Ustunlar', 'Ha, Yo\'q', { type: 'text' }), F('n', 'Sonlar (qator bo\'yicha)', '30, 20, 25, 25', { type: 'text' })] },
    { id: 'comb', title: "O'rin almashtirish va guruhlash", fields: [F('n', 'n', 6), F('r', 'r', 3)] },
  ] },
};

/* ───────── yordamchilar ───────── */
export function qn(s, name) {
  const t = String(s ?? '').trim().replace(',', '.'); if (t === '') return null;
  try { return arithSteps(t).value; } catch (e) { throw new Error(`«${name}» maydonidagi qiymat noto'g'ri`); }
}
const need = (v, name) => { if (v === null || v === undefined) throw new Error(`«${name}» ni kiriting`); return v; };
const list = (s) => String(s || '').split(/[,;\s]+/).map((x) => x.trim()).filter(Boolean).map((x) => qn(x, "ro'yxat"));
const pctT = (q) => `${valTex(q)}\\%`;
const res = (o) => ({ ok: true, kind: 'word', check: o.check || { ok: true, rows: [] }, forms: [], props: [], ...o });
const T = (q) => valTex(q);
const piT = (k) => { k = Q.of(k); return k.isZero() ? '0' : k.isOne() ? '\\pi' : `${T(k)}\\pi`; };   // k·π
const piAns = (k) => `${piT(k)} \\approx ${niceNum(+(k.v * Math.PI).toFixed(4))}`;

export function solveWord(id, d) {
  const fn = S[id]; if (!fn) return { ok: false, error: "Noma'lum masala turi" };
  try { return fn(d); } catch (e) { return { ok: false, error: e.message }; }
}
const S = {};

/* ═════════ foiz ═════════ */
const bar = (total, parts, cap) => ({ kind: 'barmodel', total, parts, caption: cap });
S.pct_of = (d) => {
  const p = need(qn(d.p, 'Foiz'), 'Foiz'), n = need(qn(d.n, 'Son'), 'Son'); const k = p.div(100), r = n.mul(k);
  return res({ title: 'Sonning foizi', input: `${T(n)} \\text{ ning } ${pctT(p)} \\text{ i}`, answer: { tex: T(r) }, forms: formsOf(r),
    methods: [{ name: 'Kasr orqali', steps: [step('Foizni kasrga aylantiramiz', `${pctT(p)} = \\frac{${T(p)}}{100} = ${T(k)}`), step("Songa ko'paytiramiz", `${T(n)} \\cdot ${T(k)} = ${T(r)}`)] },
      { name: 'Proporsiya', steps: [step('100% ga son, p% ga x mos', `\\frac{x}{${T(n)}} = \\frac{${T(p)}}{100}`), step('x ni topamiz', `x = \\frac{${T(n)} \\cdot ${T(p)}}{100} = ${T(r)}`)] }],
    graphs: [bar(n.v, [{ v: r.v, label: `${pctT(p)} = ${T(r)}`, col: COL.a }], `Butun (${T(n)}) — 100%. Bo'yalgan qism — ${pctT(p)}.`)] });
};
S.pct_what = (d) => {
  const a = need(qn(d.part, 'Qism'), 'Qism'), b = need(qn(d.whole, 'Butun'), 'Butun'); if (b.isZero()) throw new Error("Butun nol bo'lmasin");
  const r = a.div(b).mul(100);
  return res({ title: 'Necha foiz', input: `\\frac{${T(a)}}{${T(b)}} = \\;?\\%`, answer: { tex: `${valTex(r)}\\%${r.isInt() ? '' : ` \\approx ${niceNum(+r.v.toFixed(2))}\\%`}` },
    methods: [{ name: 'Qism / butun', steps: [step("Qismni butunga bo'lamiz", `\\frac{${T(a)}}{${T(b)}} = ${T(a.div(b))}`), step('100 ga ko\'paytiramiz', `${T(a.div(b))} \\cdot 100\\% = ${T(r)}\\%`)] }],
    graphs: [bar(b.v, [{ v: a.v, label: `${T(a)} = ${niceNum(+r.v.toFixed(2))}\\%`, col: COL.a }], `Butun ${T(b)} = 100%.`)] });
};
S.pct_whole = (d) => {
  const a = need(qn(d.part, 'Qism'), 'Qism'), p = need(qn(d.p, 'Foiz'), 'Foiz'); if (p.isZero()) throw new Error("Foiz nol bo'lmasin");
  const r = a.div(p.div(100));
  return res({ title: 'Butunni topish', input: `${pctT(p)} \\cdot x = ${T(a)}`, answer: { tex: T(r) }, forms: formsOf(r),
    methods: [{ name: 'Tenglama', steps: [step('Tenglama tuzamiz', `${T(p.div(100))} \\cdot x = ${T(a)}`), step("Ikkala tomonni bo'lamiz", `x = \\frac{${T(a)}}{${T(p.div(100))}} = ${T(r)}`)] }],
    graphs: [bar(r.v, [{ v: a.v, label: `${pctT(p)} = ${T(a)}`, col: COL.a }], `Topilgan butun: ${T(r)} (100%).`)] });
};
S.pct_change = (d) => {
  const a = need(qn(d.a, 'Eski qiymat'), 'Eski qiymat'), b = need(qn(d.b, 'Yangi qiymat'), 'Yangi qiymat'); if (a.isZero()) throw new Error("Eski qiymat nol bo'lmasin");
  const ch = b.sub(a), r = ch.div(a).mul(100); const up = r.sign() >= 0;
  return res({ title: "Foiz o'zgarishi", input: `${T(a)} \\to ${T(b)}`, answer: { tex: `${up ? '+' : ''}${T(r)}\\% \\;(${up ? 'oshdi' : 'kamaydi'})`.replace('oshdi', '\\text{oshdi}').replace('kamaydi', '\\text{kamaydi}') },
    methods: [{ name: 'Formula', steps: [step("O'zgarish", `${T(b)} - ${T(a)} = ${T(ch)}`), step("Eski qiymatga nisbatan", `\\frac{${T(ch)}}{${T(a)}} \\cdot 100\\% = ${T(r)}\\%`, "Foiz o'zgarishi har doim ESKI qiymatga nisbatan hisoblanadi.")] }],
    graphs: [{ kind: 'bars', items: [{ label: 'Eski', v: a.v, col: COL.e }, { label: 'Yangi', v: b.v, col: up ? COL.c : COL.b }], caption: `${up ? '+' : ''}${niceNum(+r.v.toFixed(2))}% o'zgarish.` }] });
};
S.pct_apply = (d) => {
  const n = need(qn(d.n, 'Son'), 'Son'), p = need(qn(d.p, "O'zgarish"), "O'zgarish"); const m = Q.of(1).add(p.div(100)), r = n.mul(m);
  return res({ title: p.sign() >= 0 ? 'Foizga oshirish' : 'Foizga kamaytirish', input: `${T(n)} \\;${p.sign() >= 0 ? '+' : ''}${pctT(p)}`, answer: { tex: T(r) }, forms: formsOf(r),
    methods: [{ name: "Ko'paytuvchi orqali", steps: [step("O'zgarish ko'paytuvchisi", `1 ${p.sign() >= 0 ? '+' : '-'} \\frac{${T(p.abs())}}{100} = ${T(m)}`, "Bir qadamda: yangi = eski × (1 ± p/100)."), step("Ko'paytiramiz", `${T(n)} \\cdot ${T(m)} = ${T(r)}`)] },
      { name: 'Ikki qadamda', steps: [step("O'zgarish miqdori", `${T(n)} \\cdot \\frac{${T(p.abs())}}{100} = ${T(n.mul(p.abs()).div(100))}`), step(p.sign() >= 0 ? "Qo'shamiz" : 'Ayiramiz', `${T(n)} ${p.sign() >= 0 ? '+' : '-'} ${T(n.mul(p.abs()).div(100))} = ${T(r)}`)] }],
    graphs: [{ kind: 'bars', items: [{ label: 'Oldin', v: n.v, col: COL.e }, { label: 'Keyin', v: r.v, col: p.sign() >= 0 ? COL.c : COL.b }], caption: `× ${valTex(m)}` }] });
};
S.pct_chain = (d) => {
  const n = need(qn(d.n, "Boshlang'ich qiymat"), "Boshlang'ich qiymat"); const ps = list(d.list); if (!ps.length) throw new Error("O'zgarishlarni kiriting");
  let cur = n, M = Q.of(1); const st = []; const items = [{ label: 'Boshi', v: n.v, col: COL.e }];
  ps.forEach((p, i) => { const m = Q.of(1).add(p.div(100)); M = M.mul(m); const nx = cur.mul(m); st.push(step(`${i + 1}-o'zgarish: $${p.sign() >= 0 ? '+' : ''}${pctT(p)}$`, `${T(cur)} \\cdot ${T(m)} = ${T(nx)}`)); cur = nx; items.push({ label: `${p.sign() >= 0 ? '+' : ''}${niceNum(p.v)}%`, v: cur.v, col: p.sign() >= 0 ? COL.c : COL.b }); });
  const tot = M.sub(1).mul(100);
  st.push(step('Umumiy ko\'paytuvchi', `${ps.map((p) => T(Q.of(1).add(p.div(100)))).join(' \\cdot ')} = ${T(M)} \\;\\Rightarrow\\; ${tot.sign() >= 0 ? '+' : ''}${T(tot)}\\%`, "Ketma-ket foizlar QO'SHILMAYDI, ko'paytiriladi: har keyingi foiz yangi qiymatdan olinadi."));
  return res({ title: 'Ketma-ket foizlar', input: ps.map((p) => `${p.sign() >= 0 ? '+' : ''}${pctT(p)}`).join(',\\;'), answer: { tex: `${T(cur)} \\quad (${tot.sign() >= 0 ? '+' : ''}${T(tot)}\\%)` }, forms: formsOf(cur),
    methods: [{ name: "Ko'paytuvchilar zanjiri", steps: st }], graphs: [{ kind: 'bars', items, caption: `Umumiy o'zgarish: ${tot.sign() >= 0 ? '+' : ''}${niceNum(+tot.v.toFixed(4))}%. Foizlar yig'indisi (${niceNum(ps.reduce((s, p) => s + p.v, 0))}%) bilan bir xil emas.` }] });
};
S.pct_orig = (d) => {
  const f = need(qn(d.fin, 'Yakuniy qiymat'), 'Yakuniy qiymat'), p = need(qn(d.p, "O'zgarish"), "O'zgarish"); const m = Q.of(1).add(p.div(100)); if (m.isZero()) throw new Error("−100% dan keyin asl qiymatni tiklab bo'lmaydi");
  const r = f.div(m);
  return res({ title: 'Asl qiymat', input: `x \\cdot ${T(m)} = ${T(f)}`, answer: { tex: T(r) }, forms: formsOf(r),
    methods: [{ name: "Teskari amal", steps: [step("Tenglama tuzamiz", `x \\cdot \\left(1 ${p.sign() >= 0 ? '+' : '-'} \\frac{${T(p.abs())}}{100}\\right) = ${T(f)} \\;\\Rightarrow\\; ${T(m)}x = ${T(f)}`), step("Bo'lamiz", `x = \\frac{${T(f)}}{${T(m)}} = ${T(r)}`, `Xato yo'l: ${T(f)} ga ${niceNum(Math.abs(p.v))}% ni ${p.sign() < 0 ? "qo'shish" : 'ayirish'} — ${niceNum(f.mul(Q.of(1).sub(p.div(100))).v)} chiqadi, bu noto'g'ri.`)] }],
    graphs: [{ kind: 'bars', items: [{ label: 'Asl', v: r.v, col: COL.e }, { label: 'Yakuniy', v: f.v, col: p.sign() >= 0 ? COL.c : COL.b }], caption: '' }] });
};
S.int_simple = (d) => {
  const P0 = need(qn(d.P, 'Summa'), 'Summa'), r = need(qn(d.r, 'Foiz'), 'Foiz'), t = need(qn(d.t, 'Yillar'), 'Yillar'); const I = P0.mul(r).mul(t).div(100), A = P0.add(I);
  return res({ title: 'Oddiy foiz', input: `P = ${T(P0)},\\; r = ${pctT(r)},\\; t = ${T(t)}`, answer: { tex: `A = ${T(A)} \\quad (I = ${T(I)})` }, forms: formsOf(A),
    methods: [{ name: 'Formula', steps: [step('Foiz daromad', `I = P\\cdot r\\cdot t = ${T(P0)} \\cdot ${T(r.div(100))} \\cdot ${T(t)} = ${T(I)}`, "Oddiy foizda har yil bir xil miqdor (boshlang'ich summadan) qo'shiladi."), step('Jami', `A = P + I = ${T(P0)} + ${T(I)} = ${T(A)}`)] }],
    graphs: [{ kind: 'plot', exprs: [{ src: `y=${P0.v}+${P0.v * r.v / 100}x`, col: COL.a, label: `A(t) = ${T(P0)} + ${T(P0.mul(r).div(100))}t` }], points: [{ x: t.v, y: A.v }], extra: [], bounds: { xmin: -0.5, xmax: Math.max(t.v * 1.6, 5), ymin: 0, ymax: A.v * 1.35 }, caption: "Oddiy foiz — chiziqli o'sish." }] });
};
S.int_comp = (d) => {
  const P0 = need(qn(d.P, 'Summa'), 'Summa'), r = need(qn(d.r, 'Foiz'), 'Foiz'), t = need(qn(d.t, 'Yillar'), 'Yillar'), n = need(qn(d.n, 'Necha marta'), 'Necha marta');
  const m = Q.of(1).add(r.div(100).div(n)); const k = n.mul(t); const A = k.isInt() ? P0.mul(m.pow(k.n)) : new Q(P0.v * Math.pow(m.v, k.v), 1, true);
  const Av = +A.v.toFixed(2);
  return res({ title: 'Murakkab foiz', input: `P = ${T(P0)},\\; r = ${pctT(r)},\\; t = ${T(t)},\\; n = ${T(n)}`, answer: { tex: `A \\approx ${niceNum(Av)}` }, forms: formsOf(new Q(Av, 1, true)),
    methods: [{ name: 'Formula', steps: [step('Formula', 'A = P\\left(1 + \\frac{r}{n}\\right)^{nt}', "Har davrda foiz yangi (oshgan) summadan hisoblanadi."), step("Qo'yamiz", `A = ${T(P0)}\\left(1 + \\frac{${T(r.div(100))}}{${T(n)}}\\right)^{${T(n)}\\cdot ${T(t)}} = ${T(P0)} \\cdot ${niceNum(+m.v.toFixed(6))}^{${T(k)}}`), step('Hisoblaymiz', `A \\approx ${niceNum(Av)}`)] },
      { name: 'Oddiy foiz bilan solishtirish', steps: [step('Oddiy foizda', `${T(P0)} + ${T(P0)}\\cdot ${T(r.div(100))}\\cdot ${T(t)} = ${T(P0.add(P0.mul(r).mul(t).div(100)))}`), step('Farq', `${niceNum(+(Av - P0.add(P0.mul(r).mul(t).div(100)).v).toFixed(2))}`, "Murakkab foiz «foizga foiz» qo'shgani uchun ko'proq.")] }],
    graphs: [{ kind: 'plot', exprs: [{ src: `y=${P0.v}*(${m.v})^(${n.v}x)`, col: COL.a, label: 'murakkab' }, { src: `y=${P0.v}+${P0.v * r.v / 100}x`, col: COL.e, label: 'oddiy', dash: true }], points: [{ x: t.v, y: Av }], extra: [], bounds: { xmin: -0.5, xmax: Math.max(t.v * 1.6, 5), ymin: 0, ymax: Av * 1.4 }, caption: "Murakkab foiz — eksponensial o'sish (uzuq chiziq — oddiy foiz)." }] });
};

/* ═════════ nisbat ═════════ */
S.prop = (d) => {
  const a = need(qn(d.a, 'a'), 'a'), b = need(qn(d.b, 'b'), 'b'), c = need(qn(d.c, 'c'), 'c'); if (a.isZero()) throw new Error("a nol bo'lmasin");
  const x = b.mul(c).div(a); const k = c.div(a);
  return res({ title: 'Proporsiya', input: `\\frac{${T(a)}}{${T(b)}} = \\frac{${T(c)}}{x}`, answer: { tex: `x = ${T(x)}` }, forms: formsOf(x),
    methods: [{ name: "Ko'ndalang ko'paytirish", steps: [step("Ko'ndalang ko'paytiramiz", `${T(a)} \\cdot x = ${T(b)} \\cdot ${T(c)}`), step("Bo'lamiz", `x = \\frac{${T(b.mul(c))}}{${T(a)}} = ${T(x)}`)] },
      { name: 'Masshtab koeffitsiyenti', steps: [step('a dan c ga necha marta', `k = \\frac{${T(c)}}{${T(a)}} = ${T(k)}`), step('b ni ham shuncha marta', `x = ${T(b)} \\cdot ${T(k)} = ${T(x)}`)] }],
    graphs: [{ kind: 'dnl', top: { label: '', vals: [0, a.v, c.v], tex: ['0', T(a), T(c)] }, bottom: { label: '', vals: [0, b.v, x.v], tex: ['0', T(b), T(x)] }, caption: "Ikki qatorli son o'qi: bir xil nisbatdagi qiymatlar ustma-ust." }] });
};
S.split = (d) => {
  const tot = need(qn(d.total, 'Jami'), 'Jami'); const parts = String(d.ratio || '').split(/[:,\s]+/).filter(Boolean).map((v) => qn(v, 'Nisbat')); if (parts.length < 2) throw new Error("Nisbatni «2:3» ko'rinishida kiriting");
  const sum = parts.reduce((s, p) => s.add(p), Q.of(0)); const u = tot.div(sum); const vals = parts.map((p) => p.mul(u));
  const cols = [COL.a, COL.b, COL.c, COL.d, COL.f];
  return res({ title: "Nisbatda bo'lish", input: `${T(tot)} \\;\\to\\; ${parts.map(T).join(' : ')}`, answer: { tex: vals.map(T).join(',\\; ') },
    methods: [{ name: "Bir ulush usuli", steps: [step("Ulushlar soni", `${parts.map(T).join(' + ')} = ${T(sum)}`), step('Bir ulush', `\\frac{${T(tot)}}{${T(sum)}} = ${T(u)}`), step('Har bir qism', parts.map((p, i) => `${T(p)} \\cdot ${T(u)} = ${T(vals[i])}`).join(',\\quad '))] }],
    check: { ok: vals.reduce((s, v) => s.add(v), Q.of(0)).eq(tot), rows: [{ tex: `${vals.map(T).join(' + ')} = ${T(tot)}`, ok: true }] },
    graphs: [bar(tot.v, vals.map((v, i) => ({ v: v.v, label: T(v), col: cols[i % cols.length] })), `Har bir bo'lak ${T(u)} ga teng ulushlardan iborat.`)] });
};
S.rate = (d) => {
  const a = need(qn(d.amt, 'Miqdor'), 'Miqdor'), p = need(qn(d.per, 'Vaqt'), 'Vaqt'), t = qn(d.target, 'Kerakli'); if (p.isZero()) throw new Error("Vaqt / soni nol bo'lmasin");
  const u1 = String(d.u1 || '').trim(), u2 = String(d.u2 || '').trim(); const r = a.div(p); const unit = u1 && u2 ? `\\text{ ${u1}/${u2}}` : '';
  const st = [step('Birlik tezlik', `\\frac{${T(a)}}{${T(p)}} = ${T(r)}${unit}`, `1 ${u2 || 'birlik'} ga to'g'ri keladigan miqdor.`)];
  let ans = `${T(r)}${unit}`; let tv = null;
  if (t) { tv = r.mul(t); st.push(step(`${T(t)} ${u2} uchun`, `${T(r)} \\cdot ${T(t)} = ${T(tv)}${u1 ? `\\text{ ${u1}}` : ''}`)); ans = `${T(tv)}${u1 ? `\\text{ ${u1}}` : ''} \\quad (${T(r)}${unit})`; }
  return res({ title: 'Tezlik', input: `\\frac{${T(a)}}{${T(p)}}`, answer: { tex: ans }, forms: tv ? formsOf(tv) : formsOf(r), methods: [{ name: 'Birlik tezlik', steps: st }],
    graphs: [{ kind: 'plot', exprs: [{ src: `y=${r.v}x`, col: COL.a, label: `y = ${T(r)}x` }], points: [{ x: p.v, y: a.v }, ...(tv ? [{ x: t.v, y: tv.v }] : [])], extra: [], bounds: { xmin: -0.5, xmax: Math.max(p.v, t ? t.v : 0) * 1.4 + 1, ymin: -0.5, ymax: Math.max(a.v, tv ? tv.v : 0) * 1.35 + 1 }, caption: "Proporsional bog'lanish: koordinata boshidan o'tuvchi to'g'ri chiziq, qiyaligi — birlik tezlik." }] });
};

/* ═════════ birliklar ═════════ */
export const UNITS = {
  length: { title: 'Uzunlik', u: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 } },
  mass: { title: 'Massa', u: { mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237 } },
  time: { title: 'Vaqt', u: { s: 1, min: 60, h: 3600, day: 86400, week: 604800 } },
  volume: { title: 'Hajm', u: { mL: 0.001, L: 1, cm3: 0.001, m3: 1000, gal: 3.785411784, qt: 0.946352946, cup: 0.2365882365, floz: 0.0295735296 } },
  area: { title: 'Yuza', u: { cm2: 1e-4, m2: 1, km2: 1e6, ha: 1e4, in2: 0.00064516, ft2: 0.09290304, yd2: 0.83612736, acre: 4046.8564224, mi2: 2589988.110336 } },
  speed: { title: 'Tezlik', u: { 'm/s': 1, 'km/h': 1 / 3.6, mph: 0.44704, 'ft/s': 0.3048 } },
  temp: { title: 'Harorat', u: { C: 1, F: 1, K: 1 } },
};
const UNAME = { mm: 'mm', cm: 'sm', m: 'm', km: 'km', in: 'dyuym (in)', ft: 'fut (ft)', yd: 'yard (yd)', mi: 'mil (mi)', mg: 'mg', g: 'g', kg: 'kg', t: 't', oz: 'unsiya (oz)', lb: 'funt (lb)', s: 's', min: 'min', h: 'soat', day: 'kun', week: 'hafta', mL: 'ml', L: 'l', cm3: 'sm³', m3: 'm³', gal: 'gallon', qt: 'kvarta', cup: 'stakan (cup)', floz: 'fl oz', cm2: 'sm²', m2: 'm²', km2: 'km²', ha: 'ga', in2: 'in²', ft2: 'ft²', yd2: 'yd²', acre: 'akr', mi2: 'mi²', 'm/s': 'm/s', 'km/h': 'km/soat', mph: 'mil/soat', 'ft/s': 'ft/s', C: '°C', F: '°F', K: 'K' };
export const UNIT_NAMES = UNAME;
const dimOf = (u) => Object.keys(UNITS).find((k) => u in UNITS[k].u);
S.convert = (d) => {
  const v = need(qn(d.v, 'Qiymat'), 'Qiymat'); const a = String(d.from), b = String(d.to); const da = dimOf(a), db = dimOf(b);
  if (!da || !db) throw new Error("Birlikni tanlang"); if (da !== db) throw new Error(`${UNAME[a]} va ${UNAME[b]} bir xil kattalik emas (${UNITS[da].title} / ${UNITS[db].title})`);
  const ut = (u) => `\\text{${UNAME[u]}}`;
  if (da === 'temp') {
    const toC = { C: (x) => x, F: (x) => (x - 32) * 5 / 9, K: (x) => x - 273.15 }[a](v.v), r = { C: (x) => x, F: (x) => x * 9 / 5 + 32, K: (x) => x + 273.15 }[b](toC);
    const fT = { C: '', F: 'C = \\frac{5}{9}(F - 32)', K: 'C = K - 273.15' }[a], gT = { C: '', F: 'F = \\frac{9}{5}C + 32', K: 'K = C + 273.15' }[b];
    const st = []; if (fT) st.push(step('Avval °C ga', `${fT} = ${niceNum(+toC.toFixed(4))}`)); if (gT) st.push(step(`So'ng ${UNAME[b]} ga`, `${gT} = ${niceNum(+r.toFixed(4))}`));
    if (!st.length) st.push(step('Bir xil birlik', niceNum(v.v)));
    return res({ title: 'Haroratni o\'girish', input: `${T(v)}${ut(a)} \\to ${ut(b)}`, answer: { tex: `${niceNum(+r.toFixed(4))}\\,${ut(b)}` }, methods: [{ name: 'Formula', steps: st }],
      graphs: [{ kind: 'dnl', top: { label: UNAME[a], vals: [v.v], tex: [niceNum(v.v)] }, bottom: { label: UNAME[b], vals: [r], tex: [niceNum(+r.toFixed(2))] }, caption: '' }] });
  }
  const fa = UNITS[da].u[a], fb = UNITS[da].u[b]; const k = fa / fb; const r = v.v * k;
  const base = { length: 'm', mass: 'kg', time: 's', volume: 'L', area: 'm2', speed: 'm/s' }[da];
  const exactK = Q.of(+k.toPrecision(12)); const nice = (x) => niceNum(+x.toPrecision(10));
  const st = [];
  if (a !== base && b !== base) st.push(step("Asosiy birlik orqali (o'lchov tahlili)", `${T(v)}\\,${ut(a)} \\times \\frac{${nice(fa)}\\,${ut(base)}}{1\\,${ut(a)}} \\times \\frac{1\\,${ut(b)}}{${nice(fb)}\\,${ut(base)}}`, "Kasrlar shunday yoziladiki, keraksiz birlik qisqarib ketadi."));
  else st.push(step("O'girish koeffitsiyenti bilan", `${T(v)}\\,${ut(a)} \\times \\frac{${a === base ? 1 : nice(fa)}\\,${ut(b === base ? b : base)}}{${a === base ? nice(fb) : 1}\\,${ut(a === base ? b : a)}}`.replace(`${ut(b === base ? b : base)}}{${a === base ? nice(fb) : 1}\\,${ut(a === base ? b : a)}}`, a === base ? `${ut(b)}}{${nice(fb)}\\,${ut(a)}}` : `${ut(b)}}{1\\,${ut(a)}}`), 'Keraksiz birlik qisqaradi.'));
  st.push(step('Hisoblaymiz', `${T(v)} \\times ${nice(k)} = ${nice(r)}\\,${ut(b)}`, `1 ${UNAME[a]} = ${nice(k)} ${UNAME[b]}.`));
  void exactK;
  return res({ title: 'Birlikni o\'girish', input: `${T(v)}\\,${ut(a)} \\to ${ut(b)}`, answer: { tex: `${nice(r)}\\,${ut(b)}` }, forms: formsOf(new Q(+r.toPrecision(12), 1, true)), methods: [{ name: "O'lchov tahlili", steps: st }],
    graphs: [{ kind: 'dnl', top: { label: UNAME[a], vals: [0, 1, v.v], tex: ['0', '1', T(v)] }, bottom: { label: UNAME[b], vals: [0, k, r], tex: ['0', nice(k), nice(r)] }, caption: "Ikki qatorli son o'qi: yuqorida va pastda bir xil miqdor." }] });
};

/* ═════════ geometriya ═════════ */
const R2D = 180 / Math.PI, D2R = Math.PI / 180;
const deg = (x) => `${niceNum(+x.toFixed(3))}^\\circ`;
const fx = (x) => niceNum(+x.toFixed(4));
S.right = (d) => {
  let a = qn(d.a, 'a'), b = qn(d.b, 'b'), c = qn(d.c, 'c'); const n = [a, b, c].filter((v) => v !== null).length;
  if (n < 2) throw new Error('Ikki tomonni kiriting'); const st = [];
  const sq = (q) => q.mul(q);
  const sqrtQ = (q) => { const s1 = Surd.from(0, 1, q); return s1 || new Surd(new Q(Math.sqrt(q.v), 1, true)); };
  let ex = {};
  if (c === null) { const s2 = sq(a).add(sq(b)); const cs = sqrtQ(s2); st.push(step('Pifagor teoremasi', `c^2 = a^2 + b^2 = ${T(a)}^2 + ${T(b)}^2 = ${T(s2)}`, "To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig'indisiga teng.")); st.push(step('Gipotenuza', `c = \\sqrt{${T(s2)}} = ${cs.tex()}${cs.isRational() ? '' : ` \\approx ${fx(cs.v)}`}`)); ex.c = cs; c = cs.isRational() ? cs.a : new Q(cs.v, 1, true); }
  else {
    if (a === null && b === null) throw new Error('Kamida bitta katetni kiriting');
    const leg = a !== null ? a : b; if (c.v <= leg.v) throw new Error("Gipotenuza katetdan katta bo'lishi kerak");
    const s2 = sq(c).sub(sq(leg)); const ls = sqrtQ(s2); const nm = a === null ? 'a' : 'b';
    st.push(step('Pifagor teoremasi', `${nm}^2 = c^2 - ${a === null ? 'b' : 'a'}^2 = ${T(c)}^2 - ${T(leg)}^2 = ${T(s2)}`));
    st.push(step(`Katet ${nm}`, `${nm} = \\sqrt{${T(s2)}} = ${ls.tex()}${ls.isRational() ? '' : ` \\approx ${fx(ls.v)}`}`)); ex[nm] = ls;
    const lv = ls.isRational() ? ls.a : new Q(ls.v, 1, true); if (a === null) a = lv; else b = lv;
  }
  const A = Math.atan2(a.v, b.v) * R2D, B = 90 - A; const area = a.mul(b).div(2); const per = a.add(b).add(c);
  const st2 = [step('Burchaklar (trigonometriya)', `\\tan A = \\frac{a}{b} = \\frac{${T(a)}}{${T(b)}} \\Rightarrow A \\approx ${deg(A)}, \\quad B = 90^\\circ - A \\approx ${deg(B)}`),
    step('sin, cos, tan', `\\sin A = \\frac{a}{c} = ${fx(a.v / c.v)}, \\; \\cos A = \\frac{b}{c} = ${fx(b.v / c.v)}, \\; \\tan A = ${fx(a.v / b.v)}`, 'SOH-CAH-TOA: qarama-qarshi/gipotenuza, yopishgan/gipotenuza, qarama-qarshi/yopishgan.'),
    step('Yuza va perimetr', `S = \\frac{ab}{2} = ${T(area)}, \\quad P = a + b + c = ${ex.c && !ex.c.isRational() ? fx(per.v) : T(per)}`)];
  // maxsus uchburchaklar
  const notes = []; const rr = [a.v, b.v, c.v].map((v) => v / Math.min(a.v, b.v));
  if (Math.abs(a.v - b.v) < 1e-9) notes.push("45°-45°-90° uchburchak: tomonlar nisbati 1 : 1 : √2.");
  else if (Math.abs(Math.max(rr[0], rr[1]) - Math.sqrt(3)) < 1e-6) notes.push('30°-60°-90° uchburchak: tomonlar nisbati 1 : √3 : 2.');
  const trip = [a.v, b.v, c.v].map((v) => v).every(Number.isInteger); if (trip) { const g = gcd(gcd(a.v, b.v), c.v); notes.push(`Pifagor uchligi: ${a.v / g}-${b.v / g}-${c.v / g}${g > 1 ? ` (×${g})` : ''}.`); }
  const lab = (q, nm) => (ex[nm] ? ex[nm].tex().replace(/\\sqrt\{(\d+)\}/, '√$1').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/, '$1/$2') : niceNum(q.v));
  return res({ title: "To'g'ri burchakli uchburchak", input: `a = ${a ? T(a) : '?'},\\; b = ${b ? T(b) : '?'},\\; c = ${T(c)}`, answer: { tex: `a = ${ex.a ? ex.a.tex() : T(a)},\\; b = ${ex.b ? ex.b.tex() : T(b)},\\; c = ${ex.c ? ex.c.tex() : T(c)}` }, notes,
    props: [{ label: 'A', tex: deg(A) }, { label: 'B', tex: deg(B) }, { label: 'Yuza', tex: T(area) }, { label: 'Perimetr', tex: fx(per.v) }],
    methods: [{ name: 'Pifagor teoremasi', steps: st }, { name: 'Burchaklar va yuza', steps: st2 }],
    check: { ok: Math.abs(a.v ** 2 + b.v ** 2 - c.v ** 2) < 1e-6 * c.v ** 2, rows: [{ tex: `${fx(a.v)}^2 + ${fx(b.v)}^2 = ${fx(a.v ** 2 + b.v ** 2)} = ${fx(c.v)}^2`, ok: true }] },
    graphs: [{ kind: 'fig', spec: { fig: 'triangle', a: a.v, b: b.v, c: c.v, right: 'C', labels: { a: lab(a, 'a'), b: lab(b, 'b'), c: lab(c, 'c') } }, caption: "Chizma haqiqiy o'lchamlar nisbatida." }] });
};
S.tri = (d) => {
  const g = (k) => { const v = qn(d[k], k); return v === null ? null : v.v; };
  let a = g('a'), b = g('b'), c = g('c'), A = g('A'), B = g('B'), C = g('C');
  const sides = [a, b, c].filter((v) => v !== null).length, angs = [A, B, C].filter((v) => v !== null).length;
  if (sides + angs < 3 || !sides) throw new Error('Kamida 3 ta qiymat (shundan bittasi tomon) kerak');
  if ([A, B, C].some((v) => v !== null && (v <= 0 || v >= 180))) throw new Error("Burchak 0° va 180° orasida bo'lsin");
  const st = [];
  if (angs === 2) { const s0 = (A ?? 0) + (B ?? 0) + (C ?? 0); if (s0 >= 180) throw new Error("Ikki burchak yig'indisi 180° dan kichik bo'lsin"); const miss = A === null ? 'A' : B === null ? 'B' : 'C'; const v = 180 - s0; st.push(step('Uchinchi burchak', `${miss} = 180^\\circ - ${deg(s0)} = ${deg(v)}`, "Uchburchak burchaklari yig'indisi 180°.")); if (miss === 'A') A = v; else if (miss === 'B') B = v; else C = v; }
  if (sides === 3) {
    if (a + b <= c || a + c <= b || b + c <= a) throw new Error("Bunday uchburchak mavjud emas (uchburchak tengsizligi: ikki tomon yig'indisi uchinchisidan katta)");
    A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * R2D; B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * R2D; C = 180 - A - B;
    st.push(step('Kosinuslar teoremasi', `\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{${fx(b * b)} + ${fx(c * c)} - ${fx(a * a)}}{${fx(2 * b * c)}} \\Rightarrow A \\approx ${deg(A)}`));
    st.push(step('Xuddi shunday', `B \\approx ${deg(B)}, \\quad C = 180^\\circ - A - B \\approx ${deg(C)}`));
  } else if (sides === 2 && angs >= 1) {
    // ikki tomon va ular orasidagi burchak (SAS) yoki boshqa (SSA)
    const pairs = [['a', 'b', 'C'], ['b', 'c', 'A'], ['a', 'c', 'B']];
    const V = { a, b, c, A, B, C };
    const sas = pairs.find(([p, q, r]) => V[p] !== null && V[q] !== null && V[r] !== null);
    if (sas) {
      const [p, q, r] = sas; const x = Math.sqrt(V[p] ** 2 + V[q] ** 2 - 2 * V[p] * V[q] * Math.cos(V[r] * D2R)); const o = r.toLowerCase();
      st.push(step('Kosinuslar teoremasi', `${o}^2 = ${p}^2 + ${q}^2 - 2${p}${q}\\cos ${r} = ${fx(V[p] ** 2)} + ${fx(V[q] ** 2)} - 2\\cdot ${fx(V[p])}\\cdot ${fx(V[q])}\\cos ${deg(V[r])} \\Rightarrow ${o} \\approx ${fx(x)}`, 'Ikki tomon va ular orasidagi burchak berilgan.'));
      V[o] = x; a = V.a; b = V.b; c = V.c;
      A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * R2D; B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * R2D; C = 180 - A - B;
      st.push(step('Qolgan burchaklar', `A \\approx ${deg(A)}, \\; B \\approx ${deg(B)}, \\; C \\approx ${deg(C)}`));
    } else {
      // SSA: sinuslar teoremasi
      const known = ['a', 'b', 'c'].find((s) => V[s] !== null && V[s.toUpperCase()] !== null); if (!known) throw new Error('Tomon va unga qarama-qarshi burchak kerak');
      const other = ['a', 'b', 'c'].find((s) => s !== known && V[s] !== null); const ratio = V[known] / Math.sin(V[known.toUpperCase()] * D2R);
      const sv = V[other] / ratio; if (sv > 1 + 1e-12) throw new Error('Bunday uchburchak mavjud emas (sin > 1)');
      const ang = Math.asin(Math.min(1, sv)) * R2D; V[other.toUpperCase()] = ang;
      st.push(step('Sinuslar teoremasi', `\\frac{${other}}{\\sin ${other.toUpperCase()}} = \\frac{${known}}{\\sin ${known.toUpperCase()}} \\Rightarrow \\sin ${other.toUpperCase()} = ${fx(sv)} \\Rightarrow ${other.toUpperCase()} \\approx ${deg(ang)}`, 180 - ang + V[known.toUpperCase()] < 180 && Math.abs(ang - 90) > 1e-6 ? `Ikkinchi yechim ham bo'lishi mumkin: ${other.toUpperCase()} ≈ ${niceNum(+(180 - ang).toFixed(3))}° (noaniq holat).` : ''));
      const third = ['A', 'B', 'C'].find((s) => V[s] === null); V[third] = 180 - V.A - V.B - V.C + V[third] * 0; V[third] = 180 - ['A', 'B', 'C'].filter((s) => s !== third).reduce((s1, k) => s1 + V[k], 0);
      V[third.toLowerCase()] = ratio * Math.sin(V[third] * D2R);
      st.push(step('Uchinchi burchak va tomon', `${third} \\approx ${deg(V[third])}, \\quad ${third.toLowerCase()} = \\frac{${known}\\sin ${third}}{\\sin ${known.toUpperCase()}} \\approx ${fx(V[third.toLowerCase()])}`));
      ({ a, b, c, A, B, C } = V);
    }
  } else if (sides === 1) {
    const s = ['a', 'b', 'c'].find((k) => ({ a, b, c })[k] !== null); const V = { a, b, c, A, B, C }; const ratio = V[s] / Math.sin(V[s.toUpperCase()] * D2R);
    st.push(step('Sinuslar teoremasi', `\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = \\frac{${fx(V[s])}}{\\sin ${deg(V[s.toUpperCase()])}} \\approx ${fx(ratio)}`));
    ['a', 'b', 'c'].forEach((k) => { if (V[k] === null) V[k] = ratio * Math.sin(V[k.toUpperCase()] * D2R); });
    st.push(step('Qolgan tomonlar', ['a', 'b', 'c'].filter((k) => k !== s).map((k) => `${k} \\approx ${fx(V[k])}`).join(', \\; ')));
    ({ a, b, c } = V);
  }
  const area = 0.5 * a * b * Math.sin(C * D2R), sp = (a + b + c) / 2;
  const st2 = [step('Yuza', `S = \\frac{1}{2}ab\\sin C \\approx ${fx(area)}`, `Geron formulasi bilan ham: $\\sqrt{p(p-a)(p-b)(p-c)}$, $p = ${fx(sp)}$.`), step('Perimetr', `P = a + b + c \\approx ${fx(a + b + c)}`)];
  const big = Math.max(A, B, C); const type = Math.abs(big - 90) < 1e-6 ? "to'g'ri burchakli" : big > 90 ? "o'tmas burchakli" : "o'tkir burchakli";
  return res({ title: 'Uchburchak', input: `a, b, c, A, B, C`, answer: { tex: `a \\approx ${fx(a)},\\; b \\approx ${fx(b)},\\; c \\approx ${fx(c)} \\\\ A \\approx ${deg(A)},\\; B \\approx ${deg(B)},\\; C \\approx ${deg(C)}` },
    props: [{ label: 'Turi', tex: `\\text{${type}}` }, { label: 'Yuza', tex: fx(area) }, { label: 'Perimetr', tex: fx(a + b + c) }],
    methods: [{ name: "Tomon va burchaklar", steps: st }, { name: 'Yuza va perimetr', steps: st2 }],
    check: { ok: Math.abs(A + B + C - 180) < 1e-6 && Math.abs(a / Math.sin(A * D2R) - b / Math.sin(B * D2R)) < 1e-6 * a, rows: [{ tex: `A + B + C = ${fx(A + B + C)}^\\circ`, ok: true }, { tex: `\\frac{a}{\\sin A} = ${fx(a / Math.sin(A * D2R))} = \\frac{b}{\\sin B}`, ok: true }] },
    graphs: [{ kind: 'fig', spec: { fig: 'triangle', a, b, c, labels: { a: fx(a), b: fx(b), c: fx(c), A: `${niceNum(+A.toFixed(1))}°`, B: `${niceNum(+B.toFixed(1))}°`, C: `${niceNum(+C.toFixed(1))}°` } }, caption: "Chizma haqiqiy nisbatlarda: a — A qarshisidagi tomon." }] });
};
S.circle = (d) => {
  let r = qn(d.r, 'r'); const dd = qn(d.d, 'd'), Cc = qn(d.C, 'C'), Sa = qn(d.S, 'Yuza'), ang = qn(d.ang, 'Burchak'); const st = [];
  let exact = true;
  if (r === null && dd !== null) { r = dd.div(2); st.push(step('Radius', `r = \\frac{d}{2} = ${T(r)}`)); }
  if (r === null && Cc !== null) { r = new Q(Cc.v / (2 * Math.PI), 1, true); exact = false; st.push(step('Radius uzunlikdan', `r = \\frac{C}{2\\pi} = \\frac{${T(Cc)}}{2\\pi} \\approx ${fx(r.v)}`)); }
  if (r === null && Sa !== null) { r = new Q(Math.sqrt(Sa.v / Math.PI), 1, true); exact = false; st.push(step('Radius yuzadan', `r = \\sqrt{\\frac{S}{\\pi}} \\approx ${fx(r.v)}`)); }
  if (r === null || r.sign() <= 0) throw new Error('Radius, diametr, uzunlik yoki yuzadan birini kiriting');
  const C = r.mul(2), A2 = r.mul(r);
  st.push(step('Aylana uzunligi', `C = 2\\pi r = ${exact ? piAns(C) : fx(C.v * Math.PI)}`));
  st.push(step('Doira yuzi', `S = \\pi r^2 = ${exact ? piAns(A2) : fx(A2.v * Math.PI)}`));
  const methods = [{ name: 'Aylana va doira', steps: st }]; let ans = `C = ${exact ? piT(C) : fx(C.v * Math.PI)},\\; S = ${exact ? piT(A2) : fx(A2.v * Math.PI)}`;
  const spec = { fig: 'circle', r: r.v, labels: { r: `r = ${fx(r.v)}` } };
  if (ang !== null) {
    const k = ang.div(360); const L = C.mul(k), Sec = A2.mul(k);
    methods.push({ name: 'Yoy va sektor', steps: [step("Aylananing qancha qismi", `\\frac{${T(ang)}^\\circ}{360^\\circ} = ${T(k)}`, "Yoy uzunligi va sektor yuzi markaziy burchakka proporsional."), step('Yoy uzunligi', `L = ${T(k)} \\cdot 2\\pi r = ${exact ? piAns(L) : fx(L.v * Math.PI)}`), step('Sektor yuzi', `S_{\\text{sek}} = ${T(k)} \\cdot \\pi r^2 = ${exact ? piAns(Sec) : fx(Sec.v * Math.PI)}`), step('Radianda', `${T(ang)}^\\circ = ${piT(ang.div(180))} \\text{ rad} \\approx ${fx(ang.v * Math.PI / 180)}`, '180° = π radian.')] });
    ans += `\\\\ L = ${exact ? piT(L) : fx(L.v * Math.PI)},\\; S_{\\text{sek}} = ${exact ? piT(Sec) : fx(Sec.v * Math.PI)}`;
    spec.points = { A: 0, B: ang.v }; spec.sector = 'AOB'; spec.arcs = { AB: `${niceNum(ang.v)}°` }; spec.fill = 'blue';
  }
  return res({ title: 'Aylana', input: `r = ${T(r)}`, answer: { tex: ans }, methods, props: [{ label: 'Radius', tex: exact ? T(r) : fx(r.v) }, { label: 'Diametr', tex: exact ? T(C) : fx(C.v) }],
    graphs: [{ kind: 'fig', spec, caption: ang !== null ? `Bo'yalgan sektor — ${niceNum(ang.v)}° li markaziy burchak.` : '' }] });
};
S.solid = (d) => {
  const t = d.type; const a = qn(d.a, 'a'), b = qn(d.b, 'b'), h = qn(d.h, 'h'); const st = []; let V, Sx, spec, ans;
  const nd = (v, n) => need(v, n);
  if (t === 'cube') { nd(a, 'a'); V = a.pow(3); Sx = a.mul(a).mul(6); st.push(step('Hajm', `V = a^3 = ${T(a)}^3 = ${T(V)}`), step('Sirt', `S = 6a^2 = 6\\cdot ${T(a)}^2 = ${T(Sx)}`), step('Diagonal', `d = a\\sqrt{3} \\approx ${fx(a.v * Math.sqrt(3))}`)); spec = { fig: 'cube', a: a.v, fill: 'blue', labels: { a: T(a) } }; ans = `V = ${T(V)},\\; S = ${T(Sx)}`; }
  else if (t === 'box') { nd(a, 'a'); nd(b, 'b'); nd(h, 'h'); V = a.mul(b).mul(h); Sx = a.mul(b).add(a.mul(h)).add(b.mul(h)).mul(2); st.push(step('Hajm', `V = abh = ${T(a)}\\cdot ${T(b)}\\cdot ${T(h)} = ${T(V)}`), step('Sirt', `S = 2(ab + ah + bh) = ${T(Sx)}`), step('Diagonal', `d = \\sqrt{a^2 + b^2 + h^2} \\approx ${fx(Math.sqrt(a.v ** 2 + b.v ** 2 + h.v ** 2))}`)); spec = { fig: 'box', l: a.v, w: b.v, h: h.v, fill: 'blue', labels: { l: T(a), w: T(b), h: T(h) } }; ans = `V = ${T(V)},\\; S = ${T(Sx)}`; }
  else if (t === 'cylinder') { nd(a, 'r'); nd(h, 'h'); const v = a.mul(a).mul(h), s = a.mul(a).mul(2).add(a.mul(h).mul(2)); st.push(step('Hajm', `V = \\pi r^2 h = \\pi \\cdot ${T(a)}^2 \\cdot ${T(h)} = ${piAns(v)}`), step('Yon sirt', `S_{\\text{yon}} = 2\\pi r h = ${piAns(a.mul(h).mul(2))}`), step("To'la sirt", `S = 2\\pi r^2 + 2\\pi r h = ${piAns(s)}`)); spec = { fig: 'cylinder', r: a.v, h: h.v, fill: 'blue', labels: { r: T(a), h: T(h) } }; ans = `V = ${piT(v)},\\; S = ${piT(s)}`; }
  else if (t === 'cone') { nd(a, 'r'); nd(h, 'h'); const v = a.mul(a).mul(h).div(3); const l = Math.sqrt(a.v ** 2 + h.v ** 2); const ls = Surd.from(0, 1, a.mul(a).add(h.mul(h))); st.push(step('Hajm', `V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\cdot ${T(a)}^2\\cdot ${T(h)} = ${piAns(v)}`, "Konus hajmi xuddi shunday silindr hajmining uchdan biri."), step('Yasovchi', `l = \\sqrt{r^2 + h^2} = ${ls ? ls.tex() : fx(l)}${ls && !ls.isRational() ? ` \\approx ${fx(l)}` : ''}`), step('Sirt', `S = \\pi r^2 + \\pi r l \\approx ${fx(Math.PI * a.v ** 2 + Math.PI * a.v * l)}`)); spec = { fig: 'cone', r: a.v, h: h.v, fill: 'purple', showH: 1, labels: { r: T(a), h: T(h) } }; ans = `V = ${piT(v)}`; }
  else if (t === 'sphere') { nd(a, 'r'); const v = a.pow(3).mul(4).div(3), s = a.mul(a).mul(4); st.push(step('Hajm', `V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi\\cdot ${T(a)}^3 = ${piAns(v)}`), step('Sirt', `S = 4\\pi r^2 = ${piAns(s)}`)); spec = { fig: 'sphere', r: a.v, fill: 'pink', labels: { r: T(a) } }; ans = `V = ${piT(v)},\\; S = ${piT(s)}`; }
  else if (t === 'pyramid') { nd(a, 'a'); nd(h, 'h'); const v = a.mul(a).mul(h).div(3); const sl = Math.sqrt(h.v ** 2 + (a.v / 2) ** 2); st.push(step('Hajm', `V = \\frac{1}{3}a^2 h = \\frac{1}{3}\\cdot ${T(a)}^2\\cdot ${T(h)} = ${T(v)}`), step('Apofema', `m = \\sqrt{h^2 + \\left(\\frac{a}{2}\\right)^2} \\approx ${fx(sl)}`), step('Sirt', `S = a^2 + 2am \\approx ${fx(a.v ** 2 + 2 * a.v * sl)}`)); spec = { fig: 'pyramid', a: a.v, h: h.v, fill: 'yellow', showH: 1, labels: { a: T(a), h: T(h) } }; ans = `V = ${T(v)}`; }
  else throw new Error('Jismni tanlang');
  return res({ title: 'Hajm va sirt', input: '', answer: { tex: ans }, methods: [{ name: 'Formulalar', steps: st }], graphs: [{ kind: 'fig', spec, caption: '' }] });
};
S.polygon = (d) => {
  const n = need(qn(d.n, 'n'), 'n'); if (!n.isInt() || n.n < 3) throw new Error("Tomonlar soni 3 yoki undan katta butun son bo'lsin");
  const sum = (n.n - 2) * 180, each = new Q(sum, n.n), ext = new Q(360, n.n);
  return res({ title: "Ko'pburchak burchaklari", input: `n = ${n.n}`, answer: { tex: `${sum}^\\circ \\;(\\text{yig'indi}),\\quad ${T(each)}^\\circ \\;(\\text{har biri})` },
    methods: [{ name: 'Formulalar', steps: [step("Ichki burchaklar yig'indisi", `(n-2)\\cdot 180^\\circ = (${n.n}-2)\\cdot 180^\\circ = ${sum}^\\circ`, `Ko'pburchakni bir uchidan ${n.n - 2} ta uchburchakka bo'lish mumkin.`), step('Muntazam bo\'lsa, har bir ichki burchak', `\\frac{${sum}^\\circ}{${n.n}} = ${T(each)}^\\circ`), step('Tashqi burchak', `\\frac{360^\\circ}{${n.n}} = ${T(ext)}^\\circ`, "Tashqi burchaklar yig'indisi har doim 360°."), step('Diagonallar soni', `\\frac{n(n-3)}{2} = ${n.n * (n.n - 3) / 2}`)] }],
    graphs: [{ kind: 'fig', spec: { fig: 'regular', n: n.n, a: 4 }, caption: `Muntazam ${n.n}-burchak.` }] });
};

/* ═════════ koordinata ═════════ */
S.two_points = (d) => {
  const [x1, y1, x2, y2] = ['x1', 'y1', 'x2', 'y2'].map((k) => need(qn(d[k], k), k)); const dx = x2.sub(x1), dy = y2.sub(y1);
  const st = []; const props = []; const exprs = []; let lineT;
  const D2 = dx.mul(dx).add(dy.mul(dy)); const dist = Surd.from(0, 1, D2) || new Surd(new Q(Math.sqrt(D2.v), 1, true)); const mx = x1.add(x2).div(2), my = y1.add(y2).div(2);
  if (dx.isZero()) { st.push(step('Qiyalik', `m = \\frac{${T(dy)}}{0}`, "x lar teng: vertikal to'g'ri chiziq, qiyalik aniqlanmagan.")); lineT = `x = ${T(x1)}`; exprs.push({ src: `x=${x1.v}`, col: COL.a, label: lineT }); }
  else {
    const m = dy.div(dx), b = y1.sub(m.mul(x1));
    st.push(step('Qiyalik', `m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{${T(y2)} - ${y1.sign() < 0 ? `(${T(y1)})` : T(y1)}}{${T(x2)} - ${x1.sign() < 0 ? `(${T(x1)})` : T(x1)}} = \\frac{${T(dy)}}{${T(dx)}} = ${T(m)}`, "y ning o'zgarishi / x ning o'zgarishi."));
    st.push(step("Nuqta-qiyalik ko'rinishi", `y - ${y1.sign() < 0 ? `(${T(y1)})` : T(y1)} = ${T(m)}\\left(x - ${x1.sign() < 0 ? `(${T(x1)})` : T(x1)}\\right)`));
    lineT = `y = ${m.isZero() ? T(b) : `${m.isOne() ? '' : m.eq(-1) ? '-' : T(m)}x${b.isZero() ? '' : (b.sign() > 0 ? '+' : '') + T(b)}`}`;
    st.push(step("Qiyalik-kesma ko'rinishi", lineT, `$b = y_1 - m x_1 = ${T(b)}$ — Oy bilan kesishish nuqtasi.`));
    props.push({ label: 'Qiyalik', tex: `m = ${T(m)}` }, { label: 'Oy kesishmasi', tex: `(0;\\ ${T(b)})` });
    exprs.push({ src: `y=${m.v}x+${b.v}`, col: COL.a, label: lineT });
  }
  const st2 = [step('Masofa', `d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2} = \\sqrt{${T(dx)}^2 + ${T(dy)}^2} = \\sqrt{${T(D2)}} = ${dist.tex()}${dist.isRational() ? '' : ` \\approx ${fx(dist.v)}`}`, 'Pifagor teoremasining koordinatadagi ko\'rinishi.'), step("O'rta nuqta", `M = \\left(\\frac{x_1 + x_2}{2};\\ \\frac{y_1 + y_2}{2}\\right) = \\left(${T(mx)};\\ ${T(my)}\\right)`)];
  props.push({ label: 'Masofa', tex: dist.tex() }, { label: "O'rta nuqta", tex: `(${T(mx)};\\ ${T(my)})` });
  const xs = [x1.v, x2.v], ys = [y1.v, y2.v]; const span = Math.max(8, Math.abs(dx.v) * 1.8, Math.abs(dy.v) * 2.4);
  return res({ title: 'Ikki nuqta', input: `A(${T(x1)};\\ ${T(y1)}),\\; B(${T(x2)};\\ ${T(y2)})`, answer: { tex: lineT }, props,
    methods: [{ name: "To'g'ri chiziq tenglamasi", steps: st }, { name: "Masofa va o'rta nuqta", steps: st2 }],
    graphs: [{ kind: 'plot', exprs: [...exprs, { src: `(${x1.v},${y1.v}),(${x2.v},${y2.v})`, col: COL.b, join: true, label: 'AB' }], points: [{ x: x1.v, y: y1.v, label: 'A' }, { x: x2.v, y: y2.v, label: 'B' }], extra: [{ x: mx.v, y: my.v, label: 'M' }], bounds: { xmin: (Math.min(...xs) + Math.max(...xs)) / 2 - span / 2, xmax: (Math.min(...xs) + Math.max(...xs)) / 2 + span / 2, ymin: (Math.min(...ys) + Math.max(...ys)) / 2 - span * 0.38, ymax: (Math.min(...ys) + Math.max(...ys)) / 2 + span * 0.38 }, caption: "AB kesma, uning o'rtasi M va AB orqali o'tuvchi to'g'ri chiziq." }] });
};
S.par_perp = (d) => {
  const m = need(qn(d.m, 'm'), 'm'), b = need(qn(d.b, 'b'), 'b'), x0 = need(qn(d.x0, 'x₀'), 'x₀'), y0 = need(qn(d.y0, 'y₀'), 'y₀');
  const b1 = y0.sub(m.mul(x0)); const lin = (mm, bb) => `y = ${mm.isZero() ? T(bb) : `${mm.isOne() ? '' : mm.eq(-1) ? '-' : T(mm)}x${bb.isZero() ? '' : (bb.sign() > 0 ? '+' : '') + T(bb)}`}`;
  const st = [step('Parallel: qiyalik bir xil', `m_{\\parallel} = ${T(m)}`), step("Nuqtadan o'tkazamiz", `b = y_0 - m x_0 = ${T(y0)} - ${T(m)}\\cdot ${x0.sign() < 0 ? `(${T(x0)})` : T(x0)} = ${T(b1)} \\Rightarrow ${lin(m, b1)}`)];
  const exprs = [{ src: `y=${m.v}x+${b.v}`, col: COL.e, label: lin(m, b) }, { src: `y=${m.v}x+${b1.v}`, col: COL.a, label: `\\parallel: ${lin(m, b1)}` }];
  const st2 = []; let ans = `\\parallel:\\; ${lin(m, b1)}`;
  if (!m.isZero()) { const mp = Q.of(-1).div(m), b2 = y0.sub(mp.mul(x0)); st2.push(step('Perpendikulyar: qiyaliklar ko\'paytmasi −1', `m_{\\perp} = -\\frac{1}{${T(m)}} = ${T(mp)}`, 'Qiyalik teskarisiga va ishorasi qarama-qarshiga almashadi.'), step("Nuqtadan o'tkazamiz", `b = ${T(y0)} - ${T(mp)}\\cdot ${x0.sign() < 0 ? `(${T(x0)})` : T(x0)} = ${T(b2)} \\Rightarrow ${lin(mp, b2)}`)); exprs.push({ src: `y=${mp.v}x+${b2.v}`, col: COL.b, label: `\\perp: ${lin(mp, b2)}` }); ans += `\\\\ \\perp:\\; ${lin(mp, b2)}`; }
  else { st2.push(step('Perpendikulyar', `x = ${T(x0)}`, "Gorizontal chiziqqa perpendikulyar — vertikal chiziq.")); exprs.push({ src: `x=${x0.v}`, col: COL.b, label: `x = ${T(x0)}` }); ans += `\\\\ \\perp:\\; x = ${T(x0)}`; }
  return res({ title: 'Parallel va perpendikulyar', input: `${lin(m, b)},\\; (${T(x0)};\\ ${T(y0)})`, answer: { tex: ans }, methods: [{ name: 'Parallel', steps: st }, { name: 'Perpendikulyar', steps: st2 }],
    graphs: [{ kind: 'plot', exprs, points: [{ x: x0.v, y: y0.v, label: 'P' }], extra: [], bounds: { xmin: x0.v - 7, xmax: x0.v + 7, ymin: y0.v - 5, ymax: y0.v + 5 }, caption: 'Kulrang — berilgan chiziq; binafsha — parallel; qizil — perpendikulyar.', square: true }] });
};
S.circle_eq = (d) => {
  const D = need(qn(d.D, 'D'), 'D'), E = need(qn(d.E, 'E'), 'E'), Fq = need(qn(d.F, 'F'), 'F');
  const h = D.div(-2), k = E.div(-2), r2 = h.mul(h).add(k.mul(k)).sub(Fq);
  const gen = `x^2 + y^2 ${D.sign() < 0 ? '-' : '+'} ${T(D.abs())}x ${E.sign() < 0 ? '-' : '+'} ${T(E.abs())}y ${Fq.sign() < 0 ? '-' : '+'} ${T(Fq.abs())} = 0`;
  const sq = (v, c) => (c.isZero() ? `${v}^2` : `\\left(${v} ${c.sign() > 0 ? '-' : '+'} ${T(c.abs())}\\right)^2`);
  const st = [step('x va y li hadlarni guruhlaymiz', `(x^2 ${D.sign() < 0 ? '-' : '+'} ${T(D.abs())}x) + (y^2 ${E.sign() < 0 ? '-' : '+'} ${T(E.abs())}y) = ${T(Fq.neg())}`),
    step("To'la kvadratga to'ldiramiz", `(x^2 ${D.sign() < 0 ? '-' : '+'} ${T(D.abs())}x + ${T(h.mul(h))}) + (y^2 ${E.sign() < 0 ? '-' : '+'} ${T(E.abs())}y + ${T(k.mul(k))}) = ${T(Fq.neg())} + ${T(h.mul(h))} + ${T(k.mul(k))}`, "x oldidagi koeffitsiyent yarmining kvadrati qo'shiladi (y uchun ham)."),
    step('Standart ko\'rinish', `${sq('x', h)} + ${sq('y', k)} = ${T(r2)}`)];
  if (r2.sign() <= 0) { st.push(step('Natija', `r^2 = ${T(r2)} \\le 0`, r2.isZero() ? 'Bu bitta nuqta.' : "Bunday aylana yo'q.")); return res({ title: 'Aylana tenglamasi', input: gen, answer: { tex: "\\text{Aylana emas}" }, methods: [{ name: "To'la kvadrat", steps: st }], graphs: [] }); }
  const r = Surd.from(0, 1, r2) || new Surd(new Q(Math.sqrt(r2.v), 1, true));
  st.push(step('Markaz va radius', `(${T(h)};\\ ${T(k)}),\\quad r = \\sqrt{${T(r2)}} = ${r.tex()}`));
  return res({ title: 'Aylana tenglamasi', input: gen, answer: { tex: `${sq('x', h)} + ${sq('y', k)} = ${T(r2)}` }, props: [{ label: 'Markaz', tex: `(${T(h)};\\ ${T(k)})` }, { label: 'Radius', tex: r.tex() }],
    methods: [{ name: "To'la kvadratga keltirish", steps: st }],
    graphs: [{ kind: 'plot', exprs: [{ src: `(x-(${h.v}))^2+(y-(${k.v}))^2=${r2.v}`, col: COL.a, label: 'aylana' }], points: [{ x: h.v, y: k.v, label: 'markaz' }], extra: [], bounds: { xmin: h.v - r.v * 1.9, xmax: h.v + r.v * 1.9, ymin: k.v - r.v * 1.35, ymax: k.v + r.v * 1.35 }, caption: '', square: true }] });
};

/* ═════════ statistika ═════════ */
function quart(sorted) {   // median usuli (SAT/maktab): pastki va yuqori yarmining medianasi
  const med = (a) => (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2);
  const n = sorted.length; const lo = sorted.slice(0, Math.floor(n / 2)), hi = sorted.slice(Math.ceil(n / 2));
  return { q1: lo.length ? med(lo) : sorted[0], med: med(sorted), q3: hi.length ? med(hi) : sorted[n - 1] };
}
function statsOf(vals) {
  const n = vals.length; const s = [...vals].sort((a, b) => a - b); const sum = s.reduce((a, b) => a + b, 0); const mean = sum / n;
  const { q1, med, q3 } = quart(s); const cnt = new Map(); s.forEach((v) => cnt.set(v, (cnt.get(v) || 0) + 1)); const mx = Math.max(...cnt.values()); const mode = mx > 1 ? [...cnt].filter(([, c]) => c === mx).map(([v]) => v) : [];
  const varP = s.reduce((a, v) => a + (v - mean) ** 2, 0) / n, varS = n > 1 ? varP * n / (n - 1) : NaN;
  return { n, s, sum, mean, med, q1, q3, iqr: q3 - q1, min: s[0], max: s[n - 1], range: s[n - 1] - s[0], mode, sdP: Math.sqrt(varP), sdS: Math.sqrt(varS) };
}
S.list = (d) => {
  const L = list(d.list).map((q) => q.v); if (L.length < 2) throw new Error("Kamida ikkita qiymat kiriting");
  const st = statsOf(L); const n = st.n; const s = st.s;
  const sumQ = list(d.list).reduce((a, b) => a.add(b), Q.of(0)); const meanQ = sumQ.div(n);
  const steps = [step('Saralaymiz', s.map(niceNum).join(',\\; '), `n = ${n} ta qiymat.`),
    step("O'rtacha (arifmetik)", `\\bar{x} = \\frac{${niceNum(st.sum)}}{${n}} = ${valTex(meanQ)}${meanQ.isInt() ? '' : ` \\approx ${fx(st.mean)}`}`, "Barcha qiymatlar yig'indisi / qiymatlar soni."),
    step('Median', n % 2 ? `${(n + 1) / 2}\\text{-o'rindagi qiymat: } ${niceNum(st.med)}` : `\\frac{${niceNum(s[n / 2 - 1])} + ${niceNum(s[n / 2])}}{2} = ${niceNum(st.med)}`, n % 2 ? "Toq sonli ro'yxatda o'rtadagi qiymat." : "Juft sonli ro'yxatda o'rtadagi ikki qiymatning o'rtachasi."),
    step('Moda', st.mode.length ? st.mode.map(niceNum).join(', ') : "\\text{yo'q}", st.mode.length ? 'Eng ko\'p uchraydigan qiymat.' : 'Barcha qiymatlar bir martadan uchraydi.'),
    step('Oraliq (range)', `${niceNum(st.max)} - ${niceNum(st.min)} = ${niceNum(st.range)}`)];
  const steps2 = [step('Kvartillar', `Q_1 = ${niceNum(st.q1)}, \\; Q_2 = ${niceNum(st.med)}, \\; Q_3 = ${niceNum(st.q3)}`, "Pastki va yuqori yarmining medianalari."), step('Kvartillararo oraliq', `IQR = Q_3 - Q_1 = ${niceNum(st.iqr)}`)];
  const lo = st.q1 - 1.5 * st.iqr, hi = st.q3 + 1.5 * st.iqr; const out = s.filter((v) => v < lo || v > hi);
  steps2.push(step('Chetga chiqqan qiymatlar', out.length ? out.map(niceNum).join(', ') : "\\text{yo'q}", `Chegara: Q₁ − 1.5·IQR = ${niceNum(+lo.toFixed(4))}, Q₃ + 1.5·IQR = ${niceNum(+hi.toFixed(4))}.`));
  const steps3 = [step('Standart chetlanish (populyatsiya)', `\\sigma = \\sqrt{\\frac{\\sum (x - \\bar{x})^2}{n}} \\approx ${fx(st.sdP)}`, "Qiymatlar o'rtachadan o'rtacha qancha uzoqda ekanini ko'rsatadi. SAT'da odatda solishtirish so'raladi: qaysi to'plam ko'proq tarqalgan."), step('Tanlanma uchun', `s = \\sqrt{\\frac{\\sum (x - \\bar{x})^2}{n-1}} \\approx ${fx(st.sdS)}`)];
  const methods = [{ name: 'Markaziy qiymatlar', steps: steps }, { name: 'Tarqalish', steps: [...steps2, ...steps3] }];
  const props = [{ label: "O'rtacha", tex: meanQ.isInt() ? valTex(meanQ) : fx(st.mean) }, { label: 'Median', tex: niceNum(st.med) }, { label: 'Moda', tex: st.mode.length ? st.mode.map(niceNum).join(', ') : "yo'q" }, { label: 'Oraliq', tex: niceNum(st.range) }, { label: 'IQR', tex: niceNum(st.iqr) }, { label: 'σ', tex: fx(st.sdP) }];
  const add = qn(d.add, "Qo'shiladigan qiymat");
  if (add !== null) {
    const s2 = statsOf([...L, add.v]);
    methods.push({ name: `${niceNum(add.v)} qo'shilsa`, steps: [step("Yangi o'rtacha", `${fx(st.mean)} \\to ${fx(s2.mean)}`, s2.mean > st.mean ? 'Oshadi: qo\'shilgan qiymat o\'rtachadan katta.' : s2.mean < st.mean ? 'Kamayadi: qo\'shilgan qiymat o\'rtachadan kichik.' : "O'zgarmaydi."), step('Yangi median', `${niceNum(st.med)} \\to ${niceNum(s2.med)}`, "Median chetki qiymatlarga kam sezgir."), step('Yangi oraliq', `${niceNum(st.range)} \\to ${niceNum(s2.range)}`), step('Standart chetlanish', `${fx(st.sdP)} \\to ${fx(s2.sdP)}`, s2.sdP > st.sdP ? "Tarqalish ortadi." : 'Tarqalish kamayadi.')] });
  }
  return res({ title: "Ma'lumotlar tahlili", input: s.map(niceNum).join(',\\; '), answer: { tex: `\\bar{x} = ${meanQ.isInt() ? valTex(meanQ) : fx(st.mean)},\\; \\text{median} = ${niceNum(st.med)}` }, props, methods,
    graphs: [{ kind: 'stats', values: s, mean: st.mean, med: st.med, q1: st.q1, q3: st.q3, min: st.min, max: st.max, outliers: out, added: add !== null ? add.v : null, caption: "Yuqorida — nuqtali diagramma, pastda — quti diagrammasi (box plot)." }] });
};
S.freq = (d) => {
  const v = list(d.vals).map((q) => q.v), f = list(d.freq).map((q) => q.v); if (!v.length || v.length !== f.length) throw new Error("Qiymatlar va chastotalar soni teng bo'lsin");
  if (f.some((x) => x < 0 || !Number.isInteger(x))) throw new Error("Chastotalar manfiy bo'lmagan butun son bo'lsin");
  const all = v.flatMap((x, i) => Array(f[i]).fill(x)); const N = all.length; if (!N) throw new Error("Chastotalar yig'indisi nol");
  const st = statsOf(all); const sum = v.reduce((s, x, i) => s + x * f[i], 0);
  const tab = `\\begin{array}{c|${'c'.repeat(v.length)}|c} x & ${v.map(niceNum).join(' & ')} & \\\\ \\hline f & ${f.join(' & ')} & ${N} \\\\ x\\cdot f & ${v.map((x, i) => niceNum(x * f[i])).join(' & ')} & ${niceNum(sum)} \\end{array}`;
  return res({ title: 'Chastotalar jadvali', input: tab, answer: { tex: `\\bar{x} = ${fx(st.mean)},\\; \\text{median} = ${niceNum(st.med)}` },
    props: [{ label: 'Jami (n)', tex: String(N) }, { label: "O'rtacha", tex: fx(st.mean) }, { label: 'Median', tex: niceNum(st.med) }, { label: 'Moda', tex: st.mode.map(niceNum).join(', ') || "yo'q" }],
    methods: [{ name: "O'rtacha va median", steps: [step('Jadval', tab), step("O'rtacha", `\\bar{x} = \\frac{\\sum x f}{\\sum f} = \\frac{${niceNum(sum)}}{${N}} \\approx ${fx(st.mean)}`), step('Median', `${N % 2 ? `${(N + 1) / 2}` : `${N / 2}\\text{ va }${N / 2 + 1}`}\\text{-o'rindagi qiymat: } ${niceNum(st.med)}`, "Chastotalarni ketma-ket qo'shib, o'rtadagi o'rin topiladi.")] }],
    graphs: [{ kind: 'hist', bins: v.map((x, i) => ({ label: niceNum(x), v: f[i] })), caption: 'Chastotalar gistogrammasi.' }, { kind: 'stats', values: st.s, mean: st.mean, med: st.med, q1: st.q1, q3: st.q3, min: st.min, max: st.max, outliers: [], caption: '' }] });
};

/* ═════════ ehtimollik ═════════ */
S.basic = (d) => {
  const f = need(qn(d.fav, 'Qulay'), 'Qulay'), t = need(qn(d.tot, 'Jami'), 'Jami'); if (t.sign() <= 0 || f.sign() < 0 || f.v > t.v) throw new Error("0 ≤ qulay ≤ jami bo'lsin");
  const p = f.div(t);
  return res({ title: 'Ehtimollik', input: `\\frac{${T(f)}}{${T(t)}}`, answer: { tex: `P = ${T(p)}` }, forms: formsOf(p),
    methods: [{ name: 'Klassik ta\'rif', steps: [step('Formula', `P = \\frac{\\text{qulay}}{\\text{jami}} = \\frac{${T(f)}}{${T(t)}} = ${T(p)}`), step('Qarama-qarshi hodisa', `P(\\text{emas}) = 1 - ${T(p)} = ${T(Q.of(1).sub(p))}`)] }],
    graphs: [{ kind: 'grid', total: Math.min(t.v, 200), fill: Math.round(Math.min(t.v, 200) * p.v), caption: `${T(f)} ta qulay hol ${T(t)} tadan.` }] });
};
S.table = (d) => {
  const rl = String(d.r || '').split(',').map((x) => x.trim()).filter(Boolean), cl = String(d.c || '').split(',').map((x) => x.trim()).filter(Boolean);
  const n = list(d.n).map((q) => q.v); if (rl.length !== 2 || cl.length !== 2 || n.length !== 4) throw new Error('2 qator, 2 ustun va 4 son kiriting');
  if (n.some((x) => x < 0)) throw new Error("Sonlar manfiy bo'lmasin");
  const M = [[n[0], n[1]], [n[2], n[3]]]; const R = M.map((r) => r[0] + r[1]), C = [M[0][0] + M[1][0], M[0][1] + M[1][1]], N = R[0] + R[1]; if (!N) throw new Error("Jami nol");
  const fr = (a, b) => { const q = new Q(a, b); return `\\frac{${a}}{${b}}${q.d !== b || q.n !== a ? ` = ${T(q)}` : ''} \\approx ${fx(a / b)}`; };
  const tab = `\\begin{array}{l|cc|c} & \\text{${cl[0]}} & \\text{${cl[1]}} & \\text{Jami} \\\\ \\hline \\text{${rl[0]}} & ${M[0][0]} & ${M[0][1]} & ${R[0]} \\\\ \\text{${rl[1]}} & ${M[1][0]} & ${M[1][1]} & ${R[1]} \\\\ \\hline \\text{Jami} & ${C[0]} & ${C[1]} & ${N} \\end{array}`;
  const st = [step("Yig'indilarni topamiz", tab),
    step(`$P(\\text{${rl[0]}})$`, fr(R[0], N), 'Qator jami / umumiy jami.'),
    step(`$P(\\text{${cl[0]}})$`, fr(C[0], N)),
    step(`$P(\\text{${rl[0]} va ${cl[0]}})$`, fr(M[0][0], N), "Katak / umumiy jami."),
    step(`$P(\\text{${cl[0]}} \\mid \\text{${rl[0]}})$`, fr(M[0][0], R[0]), `Shartli ehtimollik: faqat «${rl[0]}» qatoriga qaraymiz (maxraj — qator jami).`),
    step(`$P(\\text{${rl[0]}} \\mid \\text{${cl[0]}})$`, fr(M[0][0], C[0]), `Faqat «${cl[0]}» ustuniga qaraymiz (maxraj — ustun jami).`)];
  const indep = Math.abs(M[0][0] / R[0] - C[0] / N) < 1e-9;
  st.push(step('Bog\'liqlik', `P(\\text{${cl[0]}} \\mid \\text{${rl[0]}}) ${indep ? '=' : '\\ne'} P(\\text{${cl[0]}})`, indep ? 'Hodisalar bog\'liq emas.' : "Hodisalar bog'liq: shart ehtimollikni o'zgartiradi."));
  return res({ title: 'Ikki yoqlama jadval', input: tab, answer: { tex: `P(\\text{${cl[0]}} \\mid \\text{${rl[0]}}) = ${T(new Q(M[0][0], R[0]))}` }, methods: [{ name: 'Jadvaldan ehtimollik', steps: st }],
    graphs: [{ kind: 'mosaic', rows: rl, cols: cl, M, caption: "Har qator ichida ustunlar ulushi: shartli ehtimollikni ko'rsatadi." }] });
};
S.comb = (d) => {
  const n = need(qn(d.n, 'n'), 'n'), r = need(qn(d.r, 'r'), 'r'); if (!n.isInt() || !r.isInt() || n.n < 0 || r.n < 0 || r.n > n.n || n.n > 170) throw new Error("0 ≤ r ≤ n butun sonlar bo'lsin");
  const f = (k) => { let x = 1; for (let i = 2; i <= k; i++) x *= i; return x; };
  const P0 = f(n.n) / f(n.n - r.n), C0 = P0 / f(r.n); const prod = Array.from({ length: r.n }, (_, i) => n.n - i);
  return res({ title: 'Kombinatorika', input: `n = ${n.n},\\; r = ${r.n}`, answer: { tex: `{}_{${n.n}}P_{${r.n}} = ${P0},\\quad {}_{${n.n}}C_{${r.n}} = ${C0}` },
    methods: [{ name: "O'rinlashtirish (tartib muhim)", steps: [step('Formula', `{}_nP_r = \\frac{n!}{(n-r)!}`), step('Hisoblaymiz', `${prod.join(' \\cdot ') || '1'} = ${P0}`, `Birinchi o'ringa ${n.n} ta, ikkinchisiga ${n.n - 1} ta ... tanlov.`)] },
      { name: 'Guruhlash (tartib muhim emas)', steps: [step('Formula', `{}_nC_r = \\frac{n!}{r!(n-r)!} = \\frac{{}_nP_r}{r!}`), step('Hisoblaymiz', `\\frac{${P0}}{${r.n}!} = \\frac{${P0}}{${f(r.n)}} = ${C0}`, `Har bir guruh ${r.n}! = ${f(r.n)} xil tartibda sanalgan edi.`)] }],
    graphs: [{ kind: 'slots', slots: prod, caption: `Har bir o'ringa nechta tanlov qolishi: ${prod.join(' × ')}.` }] });
};
export { lcm };
