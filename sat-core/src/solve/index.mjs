// WDSolve — qadamli yechuvchi (SAT doirasi). Kirish: oddiy matn (yoki LaTeX → satcalc.latexToPlain).
// solve(src) → { ok, kind, title, input, answer:{tex, items}, methods:[{name, steps}], check:{ok, rows}, forms, props, graphs, notes }
import { Q, Surd } from './q.mjs';
import { parse, parseRel, simplify, tex, plain, evalAst, vars as varsOf, has, dependsOn, sub, num } from './ast.mjs';
import { Poly, toRat, toPoly } from './poly.mjs';
import { step, RT, valTex, valNum, approxTex, niceNum, forms as formsOf, checkRoot, fitBounds, COL, isExactVal } from './util.mjs';
import { P, linearSteps, polyEq, toStandard, clearFractions, solveAbs, solveRadical, solveExp, solveRational, denomsOf, numericRoots } from './eq.mjs';
import { solveIneq, solveChain, setTex, relForm, INF, mergeSet } from './ineq.mjs';
import { standardLin, solveLinSystem, solveSubstSystem } from './sys.mjs';
import { solveExpr } from './expr.mjs';
import { analyzeFunction, setSolver } from './func.mjs';
import { WORD, solveWord, UNITS, UNIT_NAMES } from './word.mjs';
import { complexArith, complexEquation, cTex } from './complex.mjs';

const pickVar = (vs) => (vs.includes('x') ? 'x' : vs.length ? vs.sort()[0] : 'x');
const fnSrc = (a) => plain(a);

/* ═════════ bitta o'zgaruvchili tenglama (ichki, qayta chaqiriladi) ═════════ */
export function solveEq1(L, R, x) {
  L = simplify(L); R = simplify(R);
  const isAbsN = (n) => n.t === 'fn' && n.f === 'abs';
  const isRadN = (n) => (n.t === 'fn' && n.f === 'sqrt' && dependsOn(n.a, x)) || (n.t === 'pow' && n.e.t === 'num' && !n.e.q.isInt() && dependsOn(n.b, x));
  const isExpN = (n) => n.t === 'pow' && dependsOn(n.e, x);
  let r = null;
  if (has(L, isAbsN) || has(R, isAbsN)) r = solveAbs(L, R, x, solveEq1);
  if (!r && (has(L, isRadN) || has(R, isRadN))) r = solveRadical(L, R, x, solveEq1);
  if (!r && (has(L, isExpN) || has(R, isExpN))) r = solveExp(L, R, x, solveEq1);
  if (!r && (denomsOf(L, x).length || denomsOf(R, x).length)) r = solveRational(L, R, x);
  if (r) return r;
  const std = toStandard(L, R, x);
  if (std) {
    const d = Math.max(std.Lp.deg, std.Rp.deg);
    if (d <= 1) {
      const pre = [...std.steps]; const [Lp, Rp] = clearFractions(std.Lp, std.Rp, x, pre);
      const lr = linearSteps(Lp, Rp, x);
      return { ...lr, methods: [{ name: 'Chiziqli tenglama', steps: [...pre, ...lr.steps] }], linear: true };
    }
    let p = std.Lp.sub(std.Rp); const pre = [...std.steps];
    if (p.lc.sign() < 0) { p = p.scale(-1); pre.push(step("Hammasini bir tomonga o'tkazamiz", `${P(p, x)} = 0`, `Bosh koeffitsiyent musbat bo'lishi uchun hadlar o'ng tomonga yig'ildi (ikkala tomon −1 ga ko'paytirildi).`)); }
    else if (!std.Rp.isZero()) pre.push(step("Hammasini chap tomonga o'tkazamiz", `${P(p, x)} = 0`, "Standart ko'rinish: o'ng tomonda nol."));
    const sub1 = polyEq(p, x);
    return { ...sub1, poly: p, methods: sub1.methods.map((m) => ({ name: m.name, steps: [...pre, ...m.steps] })) };
  }
  // raqamli
  const f = (t) => evalAst(L, { [x]: t }) - evalAst(R, { [x]: t });
  const trig = has(L, (n) => n.t === 'fn' && ['sin', 'cos', 'tan'].includes(n.f)) || has(R, (n) => n.t === 'fn' && ['sin', 'cos', 'tan'].includes(n.f));
  const rs = (trig ? numericRoots(f, 0, 2 * Math.PI - 1e-9) : numericRoots(f)).map((v) => new Q(v, 1, true));
  if (trig) return { roots: rs, none: !rs.length, approx: true, methods: [{ name: 'Son usuli (grafik)', steps: [
    step('Bitta davrda izlaymiz', `0 \\le ${x} < 2\\pi`, "Trigonometrik funksiyalar davriy: yechimlar har 2π (radian) da takrorlanadi. Burchak radianda."),
    step('Yechimlar', rs.length ? rs.map((v) => `${x} \\approx ${approxTex(v)}`).join(',\\; ') : '\\text{yo\'q}', rs.length ? `Umumiy yechim: har biriga 2πk qo'shiladi (k — butun son).` : '')] }] };
  return { roots: rs, none: !rs.length, approx: true, methods: [{ name: 'Son usuli (grafik)', steps: [
    step("Tenglamani f(x) = 0 ko'rinishiga keltiramiz", `${tex(L, { var: x })} - \\left(${tex(R, { var: x })}\\right) = 0`),
    step("Ishora o'zgaradigan joylarni izlaymiz va oraliqni toraytiramiz", rs.length ? rs.map((v) => `${x} \\approx ${approxTex(v)}`).join(',\\; ') : '\\text{ildiz topilmadi}', "Tenglama algebraik usulda yechiladigan turlarga kirmaydi; ildizlar son usuli bilan 10⁻⁹ aniqlikda topildi.")] }] };
}

/* ═════════ grafik yordamchilari ═════════ */
function plotEq(L, R, x, roots, extra = {}) {
  const fL = (t) => evalAst(L, { [x]: t }), fR = (t) => evalAst(R, { [x]: t });
  const rv = roots.map(valNum);
  const exprs = [{ src: `y=${fnSrc(L).replace(new RegExp(`\\b${x}\\b`, 'g'), 'x')}`, col: COL.a, label: `y = ${tex(L, { var: x })}` }];
  const Rc = R.t === 'num' && R.q.isZero();
  if (!Rc) exprs.push({ src: `y=${fnSrc(R).replace(new RegExp(`\\b${x}\\b`, 'g'), 'x')}`, col: COL.b, label: `y = ${tex(R, { var: x })}` });
  const points = rv.filter(isFinite).map((v) => ({ x: v, y: fL(v) }));
  const b = fitBounds(rv.concat(extra.xs || []), [fL, fR], { ys: points.map((p) => p.y).concat(extra.ys || []) });
  return { kind: 'plot', exprs, points, extra: extra.points || [], bounds: b,
    caption: Rc ? `Grafik x o'qini kesgan nuqtalarning x koordinatalari — tenglama ildizlari.` : `Ikki grafik kesishgan nuqtalarning x koordinatalari — tenglama yechimlari.` };
}

/* ═════════ asosiy kirish ═════════ */
export function solve(src, opt = {}) {
  try {
    if (opt.word) return solveWord(opt.word, opt.data || {});
    const s = String(src || '').trim(); if (!s) return { ok: false, error: 'Ifoda kiriting' };
    const parts = splitStatements(s);
    if (parts.length > 1) return solveSystem(parts);
    const rel = parseRel(parts[0]);
    if (rel.chain) return solveChainTop(rel);
    if (rel.expr) return solveExprTop(rel.expr, { ...opt, src: parts[0] });
    return rel.rel === '=' ? solveEquationTop(rel.lhs, rel.rhs, opt) : rel.rel === '!=' ? { ok: false, error: '≠ belgisi uchun tenglamani yechib, natijani chiqarib tashlang' } : solveIneqTop(rel.lhs, rel.rel, rel.rhs);
  } catch (e) { return { ok: false, error: e.message || String(e) }; }
}
function splitStatements(s) {
  let parts = s.split(/[;\n]+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length === 1) {   // vergul bilan ajratilgan tenglamalar (har birida = bo'lsa)
    const top = []; let d = 0, cur = '';
    for (const ch of s) { if (ch === '(' || ch === '[' || ch === '{') d++; if (ch === ')' || ch === ']' || ch === '}') d--; if (ch === ',' && d === 0) { top.push(cur); cur = ''; } else cur += ch; }
    top.push(cur);
    if (top.length > 1 && top.every((p) => /[=<>]/.test(p))) parts = top.map((p) => p.trim());
  }
  return parts;
}

/* ═════════ tenglama ═════════ */
function solveEquationTop(L0, R0, opt) {
  const vs = [...new Set([...varsOf(L0), ...varsOf(R0)])];
  if (vs.includes('z') && vs.every((v) => v === 'z' || v === 'i') && (vs.includes('i') || has(L0, (n) => n.t === 'fn' && n.f === 'abs') || has(R0, (n) => n.t === 'fn' && n.f === 'abs'))) {
    const r = complexEquation(L0, R0);
    if (r && r.ok) return r;
    if (r && r.system) {
      const [re, im] = r.system; const lins = [standardLin(re, num(0)), standardLin(im, num(0))];
      let sr = lins.every(Boolean) ? solveLinSystem(lins, ['x', 'y']) : solveSubstSystem([{ lhs: re, rhs: num(0) }, { lhs: im, rhs: num(0) }], ['x', 'y'], solveEq1);
      if (!sr) return { ok: false, error: 'Bu kompleks tenglama turi hozircha qo\'llab-quvvatlanmaydi' };
      const sol = sr.sol || []; const m0 = sr.methods[0];
      const steps = [...r.steps, ...(m0 ? m0.steps.slice(1) : [])];
      const zs = sol.map((p) => cTex(valNum(p.x) === 0 ? Q.of(0) : p.x instanceof Q ? p.x : Q.of(valNum(p.x)), p.y instanceof Q ? p.y : Q.of(valNum(p.y))));
      if (zs.length) steps.push(step('Javob', zs.map((z) => `z = ${z}`).join(',\\; ')));
      const pts = sol.map((p, i) => ({ x: valNum(p.x), y: valNum(p.y), label: sol.length > 1 ? `z${i + 1}` : 'z', vec: true }));
      const span = Math.max(4, ...pts.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y)) * 2.8));
      return { ok: true, kind: 'complex-eq', title: 'Kompleks tenglama', input: `${tex(L0)} = ${tex(R0)}`, answer: { tex: sr.none ? "\\text{Yechim yo'q}" : sr.all ? "\\text{Cheksiz ko'p yechim}" : zs.map((z) => `z = ${z}`).join(',\\quad ') },
        methods: [{ name: "Haqiqiy va mavhum qismlar", steps }], check: null, forms: [], props: [],
        graphs: pts.length ? [{ kind: 'plot', exprs: pts.map((p) => ({ src: `(0,0),(${p.x},${p.y})`, col: COL.a, join: true })), points: pts, extra: [], bounds: { xmin: -span / 2, xmax: span / 2, ymin: -span * 0.36, ymax: span * 0.36 }, caption: "Yechim kompleks tekislikda: gorizontal o'q — haqiqiy qism, vertikal — mavhum qism." }] : [] };
    }
  }
  // y = f(x) yoki f(x) = y — funksiya tahlili
  if (vs.length === 2 && vs.includes('y') && vs.includes('x')) {
    const Ls = simplify(L0), Rs = simplify(R0);
    if (Ls.t === 'v' && Ls.n === 'y' && !dependsOn(Rs, 'y')) return analyzeFunction(Rs, 'x', { name: 'y' });
    if (Rs.t === 'v' && Rs.n === 'y' && !dependsOn(Ls, 'y')) return analyzeFunction(Ls, 'x', { name: 'y' });
    return { ok: true, kind: 'curve', title: 'Tenglama grafigi', input: `${tex(L0)} = ${tex(R0)}`, answer: { tex: `${tex(L0)} = ${tex(R0)}` }, methods: [], graphs: [{ kind: 'plot', exprs: [{ src: `${plain(L0)}=${plain(R0)}`, col: COL.a, label: `${tex(L0)} = ${tex(R0)}` }], points: [], bounds: { xmin: -10, xmax: 10, ymin: -7, ymax: 7 }, caption: 'Ikki o\'zgaruvchili tenglama tekislikdagi chiziqni beradi.' }], notes: ['Yechish uchun ikkinchi tenglama kerak (sistema): masalan, «x+y=5; x-y=1».'] };
  }
  if (vs.length > 1) return { ok: false, error: `Tenglamada bir nechta o'zgaruvchi bor (${vs.join(', ')}). Sistema uchun tenglamalarni «;» bilan ajrating.` };
  const x = pickVar(vs); const L = simplify(L0), R = simplify(R0);
  if (!vs.length) {
    const a = evalAst(L), b = evalAst(R); const ok = Math.abs(a - b) < 1e-9 * (1 + Math.abs(a));
    return { ok: true, kind: 'numeric-eq', title: 'Tenglikni tekshirish', input: `${tex(L0)} = ${tex(R0)}`, answer: { tex: ok ? '\\text{To\'g\'ri}' : '\\text{Noto\'g\'ri}' }, methods: [{ name: 'Hisoblash', steps: [step('Chap tomon', `${tex(L0)} = ${niceNum(a)}`), step("O'ng tomon", `${tex(R0)} = ${niceNum(b)}`)] }], graphs: [numBars([['Chap', a], ["O'ng", b]])] };
  }
  const r = solveEq1(L0, R0, x);
  if (x === 'z' && !(r.roots || []).length && r.poly && r.poly.deg === 2) { const c = complexEquation(L0, R0); if (c && c.ok) return c; }
  let roots = r.roots || []; const checkRows = []; const dropped = [];
  roots.forEach((v) => { const c = checkRoot(L0, R0, x, v); checkRows.push({ tex: `${x} = ${valTex(v)}: \\quad ${niceNum(c.a)} ${c.ok ? '=' : '\\ne'} ${niceNum(c.b)}`, ok: c.ok }); if (!c.ok) dropped.push(v); });
  if (dropped.length && r.needCheck) {
    r.methods.forEach((m) => m.steps.push(step('Tekshiruv: begona ildizni tashlaymiz', `${x} = ${dropped.map(valTex).join(', ')}`, "Bu qiymat dastlabki tenglamani qanoatlantirmaydi (kvadratga oshirish yoki modul holatlarida paydo bo'lgan).")));
  }
  roots = roots.filter((v) => !dropped.includes(v));
  const verified = dropped.length === 0 || r.needCheck;
  const answer = r.all ? `${x} \\in \\mathbb{R}` : !roots.length ? "\\text{Haqiqiy yechim yo'q}" : roots.map((v, i) => `${x}${roots.length > 1 ? `_${i + 1}` : ''} = ${valTex(v)}`).join(',\\quad ');
  // grafik usul
  const pts = roots.map(valNum);
  const extra = {}; const props = [];
  if (r.poly && r.poly.deg === 2) {
    const a = r.poly.coef(2), b = r.poly.coef(1), c = r.poly.coef(0); const h = b.neg().div(a.mul(2)), k = r.poly.evalQ(h);
    props.push({ label: 'Diskriminant', tex: `D = ${valTex(b.mul(b).sub(a.mul(c).mul(4)))}` });
    props.push({ label: 'Parabola uchi', tex: `(${valTex(h)};\\ ${valTex(k)})` });
    const Dq = b.mul(b).sub(a.mul(c).mul(4));
    if (Dq.sign() < 0) { const im = Surd.from(0, Q.of(1).div(a.mul(2)).abs(), Dq.neg()); const imT = im ? im.tex() : niceNum(Math.sqrt(-Dq.v) / Math.abs(2 * a.v)); const re = valTex(h); props.push({ label: 'Kompleks ildizlar', tex: `${x}_{1,2} = ${h.isZero() ? '' : re}\\pm ${imT === '1' ? '' : imT}i` }); }
    if (roots.length === 2) { props.push({ label: "Ildizlar yig'indisi (Viyet)", tex: `${x}_1 + ${x}_2 = -\\frac{b}{a} = ${valTex(b.neg().div(a))}` }); props.push({ label: "Ildizlar ko'paytmasi (Viyet)", tex: `${x}_1 ${x}_2 = \\frac{c}{a} = ${valTex(c.div(a))}` }); }
    extra.xs = [h.v]; extra.ys = [k.v]; extra.points = [{ x: h.v, y: k.v, label: 'uchi' }];
  }
  const g = r.poly && !(R.t === 'num' && R.q.isZero()) ? plotPolyZero(r.poly, x, roots, extra) : plotEq(L, R, x, roots, extra);
  const graphM = { name: 'Grafik usul', steps: [
    step(g.exprs.length > 1 ? 'Ikki tomonni alohida funksiya deb chizamiz' : 'Funksiya grafigini chizamiz', g.exprs.map((e) => e.label).join(',\\quad ')),
    step(g.exprs.length > 1 ? 'Kesishish nuqtalarini topamiz' : "x o'qi bilan kesishish nuqtalari", roots.length ? roots.map((v) => `${x} = ${approxTex(v)}`).join(',\\; ') : '\\text{kesishmaydi}', g.caption)] };
  const methods = [...r.methods, graphM];
  return { ok: true, kind: 'equation', title: r.linear ? 'Chiziqli tenglama' : r.poly ? (r.poly.deg === 2 ? 'Kvadrat tenglama' : `${r.poly.deg}-darajali tenglama`) : methods[0].name,
    input: `${tex(L0, { var: x })} = ${tex(R0, { var: x })}`, variable: x,
    answer: { tex: answer, values: roots.map((v) => ({ v: valNum(v), tex: valTex(v), exact: isExactVal(v) })) },
    approx: !!r.approx, methods, check: { ok: checkRows.filter((c) => !dropped.length || c.ok).every((c) => c.ok) && verified, rows: checkRows },
    forms: roots.length === 1 ? formsOf(roots[0]) : roots.map((v, i) => ({ label: `${x}_${i + 1}`, tex: Number.isInteger(valNum(v)) ? valTex(v) : `${valTex(v)} \\approx ${approxTex(v)}`, plain: null })), props, graphs: [g] };
}
function plotPolyZero(p, x, roots, extra) {
  const A = p.toAst('x'); const f = (t) => p.eval(t); const rv = roots.map(valNum);
  const pts = rv.map((v) => ({ x: v, y: 0 }));
  const b = fitBounds(rv.concat(extra.xs || []), [f], { ys: [0, ...(extra.ys || [])] });
  const ex = extra.xs ? [{ x: extra.xs[0], y: extra.ys[0], label: 'uchi' }] : [];
  return { kind: 'plot', exprs: [{ src: `y=${plain(A)}`, col: COL.a, label: `y = ${P(p, 'x')}` }], points: pts, extra: ex, bounds: b, caption: `Grafik x o'qini kesgan nuqtalar — ildizlar.` };
}
const numBars = (items) => ({ kind: 'bars', items: items.map(([l, v]) => ({ label: l, v })), caption: '' });

/* ═════════ tengsizlik ═════════ */
function solveIneqTop(L0, rel, R0) {
  const vs = [...new Set([...varsOf(L0), ...varsOf(R0)])];
  if (vs.length === 2 && vs.includes('x') && vs.includes('y')) {
    return { ok: true, kind: 'region', title: 'Ikki o\'zgaruvchili tengsizlik', input: `${tex(L0)} ${RT[rel]} ${tex(R0)}`, answer: { tex: `${tex(L0)} ${RT[rel]} ${tex(R0)}` }, methods: [{ name: 'Soha', steps: [
      step('Chegara chizig\'ini chizamiz', `${tex(L0)} = ${tex(R0)}`, rel === '<' || rel === '>' ? "Qat'iy tengsizlik: chegara uzuq chiziq bilan, unga tegishli emas." : "Noqat'iy tengsizlik: chegara chiziq ham sohaga kiradi."),
      step('Sinov nuqtasi', `(0;\\,0): \\quad ${niceNum(evalAst(L0, { x: 0, y: 0 }))} ${RT[rel]} ${niceNum(evalAst(R0, { x: 0, y: 0 }))} \\; ${testRel(evalAst(L0, { x: 0, y: 0 }), rel, evalAst(R0, { x: 0, y: 0 })) ? '\\checkmark' : '\\times'}`, testRel(evalAst(L0, { x: 0, y: 0 }), rel, evalAst(R0, { x: 0, y: 0 })) ? "Koordinata boshi sohaga tegishli: u joylashgan tomon bo'yaladi." : "Koordinata boshi sohaga tegishli emas: qarama-qarshi tomon bo'yaladi.")] }],
      graphs: [{ kind: 'plot', exprs: [{ src: `${plain(L0)}${rel}${plain(R0)}`, col: COL.a, label: `${tex(L0)} ${RT[rel]} ${tex(R0)}` }], points: [], bounds: { xmin: -10, xmax: 10, ymin: -7, ymax: 7 }, caption: "Bo'yalgan soha — tengsizlikni qanoatlantiruvchi barcha (x; y) nuqtalar." }] };
  }
  if (vs.length > 1) return { ok: false, error: "Tengsizlikda bitta o'zgaruvchi bo'lsin" };
  const x = pickVar(vs); const r = solveIneq(L0, rel, R0, x);
  return ineqResult(r, x, `${tex(L0, { var: x })} ${RT[rel]} ${tex(R0, { var: x })}`, (t) => testRel(evalAst(L0, { [x]: t }), rel, evalAst(R0, { [x]: t })), L0, R0);
}
const testRel = (a, rel, b) => ({ '<': a < b - 1e-12, '<=': a <= b + 1e-12, '>': a > b + 1e-12, '>=': a >= b - 1e-12 }[rel]);
function ineqResult(r, x, input, holds, L0, R0) {
  const set = mergeSet(r.set);
  // tekshiruv: har oraliq ichidan va tashqarisidan nuqtalar
  const rows = []; let ok = true;
  const inSet = (t) => set.some((I) => (I.lo === -INF || t > valNum(I.lo) - 1e-12 && (t !== valNum(I.lo) || I.loIn)) && (I.hi === INF || t < valNum(I.hi) + 1e-12 && (t !== valNum(I.hi) || I.hiIn)));
  const probes = new Set([-1000, 1000, 0]);
  set.forEach((I) => { const a = I.lo === -INF ? null : valNum(I.lo), b = I.hi === INF ? null : valNum(I.hi); if (a !== null) { probes.add(a); probes.add(a - 0.37); probes.add(a + 0.37); } if (b !== null) { probes.add(b); probes.add(b - 0.37); probes.add(b + 0.37); } if (a !== null && b !== null) probes.add((a + b) / 2); });
  [...probes].sort((a, b) => a - b).forEach((t) => { const h = holds(t); if (!isFinite(evalAst(L0, { [x]: t })) || !isFinite(evalAst(R0, { [x]: t }))) return; if (h !== inSet(t)) ok = false; });
  const sample = set.length ? set.map((I) => { const t = I.lo === -INF ? (I.hi === INF ? 0 : valNum(I.hi) - 1) : I.hi === INF ? valNum(I.lo) + 1 : (valNum(I.lo) + valNum(I.hi)) / 2; return { t, h: holds(t) }; }) : [];
  sample.forEach(({ t, h }) => rows.push({ tex: `${x} = ${niceNum(+t.toFixed(4))}: \\quad ${h ? '\\text{bajariladi}' : '\\text{bajarilmaydi}'}`, ok: h }));
  const rf = relForm(set, x);
  const marks = []; set.forEach((I) => { if (I.lo !== -INF) marks.push({ v: valNum(I.lo), tex: valTex(I.lo), closed: I.loIn }); if (I.hi !== INF && !(I.lo !== -INF && valNum(I.lo) === valNum(I.hi))) marks.push({ v: valNum(I.hi), tex: valTex(I.hi), closed: I.hiIn }); });
  const numline = { kind: 'numline', set: set.map((I) => ({ lo: I.lo === -INF ? -Infinity : valNum(I.lo), hi: I.hi === INF ? Infinity : valNum(I.hi), loIn: !!I.loIn, hiIn: !!I.hiIn })), marks, variable: x, caption: "Bo'yalgan qism — yechimlar. To'la doira: nuqta kiradi; bo'sh doira: kirmaydi." };
  const xs = marks.map((m) => m.v);
  const plot = plotEq(simplify(L0), simplify(R0), x, [], { xs }); plot.caption = 'Grafiklar: chap tomon grafigi o\'ng tomondan qayerda yuqori/past ekani yechimni beradi.';
  return { ok: true, kind: 'inequality', title: r.methods[0].name, input, variable: x, answer: { tex: rf ? `${rf} \\quad \\Leftrightarrow \\quad ${setTex(set, x)}` : setTex(set, x) }, approx: !!r.approx,
    methods: r.methods, check: { ok, rows }, forms: [], props: [], graphs: [numline, plot] };
}
function solveChainTop(c) {
  const vs = [...varsOf(c.mid)]; const x = pickVar(vs);
  const r = solveChain(c, x); if (!r) return { ok: false, error: "Qo'sh tengsizlikning o'rtasi chiziqli ifoda bo'lsin" };
  const input = `${tex(c.a)} ${RT[c.r1]} ${tex(c.mid, { var: x })} ${RT[c.r2]} ${tex(c.b)}`;
  return ineqResult(r, x, input, (t) => testRel(evalAst(c.a, {}), c.r1, evalAst(c.mid, { [x]: t })) && testRel(evalAst(c.mid, { [x]: t }), c.r2, evalAst(c.b, {})), c.mid, c.mid);
}

/* ═════════ sistema ═════════ */
function solveSystem(parts) {
  const eqs = parts.map((p) => { const r = parseRel(p); if (!r.rel || r.rel !== '=') throw new Error("Sistemadagi har bir qator tenglama bo'lsin"); return r; });
  const vs = [...new Set(eqs.flatMap((e) => [...varsOf(e.lhs), ...varsOf(e.rhs)]))].sort();
  const input = `\\begin{cases} ${eqs.map((e) => `${tex(e.lhs)} = ${tex(e.rhs)}`).join(' \\\\ ')} \\end{cases}`;
  let r = null; const lins = eqs.map((e) => standardLin(e.lhs, e.rhs));
  if (lins.every(Boolean) && vs.length === eqs.length) r = solveLinSystem(lins, vs);
  if (!r && vs.length === 2 && eqs.length === 2) r = solveSubstSystem(eqs, vs, solveEq1);
  if (!r) return { ok: false, error: vs.length !== eqs.length ? `O'zgaruvchilar soni (${vs.length}) tenglamalar soniga (${eqs.length}) teng bo'lsin` : 'Bu sistema turi hozircha qo\'llab-quvvatlanmaydi' };
  const sol = r.sol || [];
  const rows = []; let ok = true;
  sol.forEach((s) => eqs.forEach((e, i) => { const env = Object.fromEntries(Object.entries(s).map(([k, v]) => [k, valNum(v)])); const a = evalAst(e.lhs, env), b = evalAst(e.rhs, env); const good = Math.abs(a - b) <= 1e-7 * (1 + Math.abs(a) + Math.abs(b)); ok = ok && good; rows.push({ tex: `${i + 1}\\text{-tenglama}: \\; ${niceNum(a)} ${good ? '=' : '\\ne'} ${niceNum(b)}`, ok: good }); }));
  const ans = r.all ? "\\text{Cheksiz ko'p yechim}" : !sol.length ? "\\text{Yechim yo'q}" : sol.map((s) => `(${vs.map((v) => valTex(s[v])).join(';\\; ')})`).join(',\\quad ');
  const graphs = [];
  if (vs.length === 2) {
    const [a, b] = vs;
    const ren = (str) => str.replace(new RegExp(`\\b${a}\\b`, 'g'), '\u0001').replace(new RegExp(`\\b${b}\\b`, 'g'), 'y').replace(/\u0001/g, 'x');
    const pts = sol.map((s) => ({ x: valNum(s[a]), y: valNum(s[b]) }));
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    const span = Math.max(8, ...xs.map(Math.abs).map((v) => v * 2.4), ...ys.map(Math.abs).map((v) => v * 2.4));
    const cx = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0, cy = ys.length ? (Math.min(...ys) + Math.max(...ys)) / 2 : 0;
    graphs.push({ kind: 'plot', exprs: eqs.map((e, i) => ({ src: ren(`${plain(e.lhs)}=${plain(e.rhs)}`), col: [COL.a, COL.b][i], label: `${tex(e.lhs)} = ${tex(e.rhs)}` })), points: pts, extra: [], bounds: { xmin: cx - span / 2, xmax: cx + span / 2, ymin: cy - span * 0.36, ymax: cy + span * 0.36 },
      caption: r.none ? "Grafiklar kesishmaydi — yechim yo'q." : r.all ? "Ikkala grafik ustma-ust tushadi — cheksiz ko'p yechim." : 'Grafiklar kesishgan nuqta(lar) — sistema yechimi.', axes: a !== 'x' || b !== 'y' ? [a, b] : null });
    r.methods.push({ name: 'Grafik usul', steps: [step('Har bir tenglama grafigini chizamiz', eqs.map((e) => `${tex(e.lhs)} = ${tex(e.rhs)}`).join(',\\quad ')), step('Kesishish nuqtalari', ans, graphs[0].caption)] });
  } else if (sol.length) graphs.push({ kind: 'bars', items: vs.map((v) => ({ label: v, v: valNum(sol[0][v]) })), caption: "Topilgan qiymatlar. Uch o'zgaruvchili sistema fazodagi uchta tekislikning kesishish nuqtasi." });
  return { ok: true, kind: 'system', title: lins.every(Boolean) ? `${vs.length}×${vs.length} chiziqli sistema` : 'Tenglamalar sistemasi', input, variables: vs,
    answer: { tex: sol.length && vs.length <= 3 ? `${sol.length === 1 ? vs.map((v) => `${v} = ${valTex(sol[0][v])}`).join(',\\quad ') : ans}` : ans }, approx: !!r.approx,
    methods: r.methods, check: { ok, rows }, forms: [], props: [], graphs };
}

/* ═════════ ifoda (tenglik belgisisiz) ═════════ */
function solveExprTop(e, opt) {
  const vs = [...varsOf(e)];
  if (vs.length === 1 && vs[0] === 'i') { const r = complexArith(e); if (r) return r; }
  if (vs.length === 1 && !opt.mode) {
    // f(x) — funksiya tahlili + soddalashtirish
    return analyzeFunction(e, vs[0], { withExpr: true });
  }
  return solveExpr(e, vs.length ? opt.mode : { src: opt.src });
}

setSolver(solveEq1);
export { WORD, UNITS, UNIT_NAMES, Q, Surd, parse, tex, plain, evalAst };
export default { solve, WORD };
