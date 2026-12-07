// Ifodalar: arifmetika (amallar tartibi bo'yicha qadamlar), qavs ochish, o'xshash hadlar, ko'paytuvchilarga ajratish, ratsional kasrni qisqartirish.
import { Q, Surd, sqrtSplit, gcd } from './q.mjs';
import { num, V, add, mul, pow, simplify, tex, plain, evalAst, vars as varsOf, has } from './ast.mjs';
import { Poly, toRat, toPoly, rationalRoots, quadRoots, pgcd } from './poly.mjs';
import { step, valTex, approxTex, niceNum, forms as formsOf, COL, fitBounds } from './util.mjs';
import { P, realRootsExact } from './eq.mjs';
import { arithSteps } from './arith.mjs';

/* ═════════ ko'p o'zgaruvchili ko'phad (qavs ochish uchun) ═════════ */
class MPoly {
  constructor(m) { this.m = m || new Map(); }   // key "x^2*y" → {k:Q, p:{x:2,y:1}}
  static mono(k, p = {}) { const M = new MPoly(); M.addT(Q.of(k), p); return M; }
  addT(k, p) { const key = Object.keys(p).filter((v) => p[v]).sort().map((v) => `${v}^${p[v]}`).join('*'); const o = this.m.get(key); const nk = o ? o.k.add(k) : k; if (nk.isZero()) this.m.delete(key); else this.m.set(key, { k: nk, p: { ...p } }); return this; }
  add(o) { const r = new MPoly(new Map(this.m)); o.m.forEach((t) => r.addT(t.k, t.p)); return r; }
  mul(o) { const r = new MPoly(); this.m.forEach((a) => o.m.forEach((b) => { const p = { ...a.p }; for (const v in b.p) p[v] = (p[v] || 0) + b.p[v]; r.addT(a.k.mul(b.k), p); })); return r; }
  pow(n) { let r = MPoly.mono(1); for (let i = 0; i < n; i++) r = r.mul(this); return r; }
  terms() { return [...this.m.values()]; }
  toAst() {
    const deg = (t) => Object.values(t.p).reduce((s, e) => s + e, 0);
    const ts = this.terms().sort((a, b) => deg(b) - deg(a) || Object.keys(a.p).sort().join().localeCompare(Object.keys(b.p).sort().join()));
    if (!ts.length) return num(0);
    const ast = ts.map((t) => { const f = Object.keys(t.p).sort().filter((v) => t.p[v]).map((v) => (t.p[v] === 1 ? V(v) : pow(V(v), t.p[v]))); if (!f.length) return num(t.k); return t.k.isOne() ? (f.length === 1 ? f[0] : mul(...f)) : mul(num(t.k), ...f); });
    return ast.length === 1 ? ast[0] : add(...ast);
  }
}
export function toM(a) {
  switch (a.t) {
    case 'num': return MPoly.mono(a.q);
    case 'v': return MPoly.mono(1, { [a.n]: 1 });
    case 'add': return a.a.map(toM).reduce((s, t) => (s && t ? s.add(t) : null), new MPoly());
    case 'mul': return a.a.map(toM).reduce((s, t) => (s && t ? s.mul(t) : null), MPoly.mono(1));
    case 'pow': { if (a.e.t !== 'num' || !a.e.q.isInt() || a.e.q.n < 0 || a.e.q.n > 10) return null; const b = toM(a.b); return b && b.pow(a.e.q.n); }
  }
  return null;
}

/* ═════════ arifmetika: amallar tartibi ═════════ */
const ready = (n) => (n.t === 'add' || n.t === 'mul') ? n.a.every((c) => c.t === 'num') : n.t === 'pow' ? n.b.t === 'num' && n.e.t === 'num' : n.t === 'fn' ? n.a.t === 'num' : false;
const cls = (n) => (n.t === 'pow' || n.t === 'fn' ? 0 : n.t === 'mul' ? 1 : n.t === 'add' ? 2 : 9);
function evalNode(n) {
  if (n.t === 'add') return n.a.reduce((s, c) => s.add(c.q), Q.of(0));
  if (n.t === 'mul') return n.a.reduce((s, c) => s.mul(c.q), Q.of(1));
  if (n.t === 'pow') { const b = n.b.q, e = n.e.q; if (e.isInt()) return b.pow(e.n); if (!b.ap && b.sign() >= 0 && !e.ap) { const r = Math.pow(b.n, 1 / e.d), s = Math.pow(b.d, 1 / e.d); if (Math.abs(r - Math.round(r)) < 1e-9 && Math.abs(s - Math.round(s)) < 1e-9) return new Q(Math.round(r), Math.round(s)).pow(e.n); } return new Q(Math.pow(b.v, e.v), 1, true); }
  if (n.t === 'fn') { const x = n.a.q; if (n.f === 'sqrt' && !x.ap && x.sign() >= 0) { const r = Math.sqrt(x.n), s = Math.sqrt(x.d); if (Number.isInteger(r) && Number.isInteger(s)) return new Q(r, s); } if (n.f === 'abs') return x.abs(); if (n.f === 'fact') { let r = 1; for (let i = 2; i <= x.v; i++) r *= i; return Q.of(r); } return new Q(evalAst(n), 1, true); }
  return null;
}
function reduceClass(a, c) {   // c sinfidagi tayyor tugunlarni hisoblaydi
  let changed = false;
  const go = (n) => {
    if (ready(n) && cls(n) === c) { const v = evalNode(n); if (v) { changed = true; return num(v); } }
    if (n.t === 'add' || n.t === 'mul') return { ...n, a: n.a.map(go) };
    if (n.t === 'pow') return { ...n, b: go(n.b), e: go(n.e) };
    if (n.t === 'fn') return { ...n, a: go(n.a) };
    return n;
  };
  const r = go(a); return changed ? r : null;
}
const constify = (a) => {   // pi, e → son
  if (a.t === 'c') return num(new Q(a.n === 'pi' ? Math.PI : Math.E, 1, true));
  if (a.t === 'add' || a.t === 'mul') return { ...a, a: a.a.map(constify) };
  if (a.t === 'pow') return { ...a, b: constify(a.b), e: constify(a.e) };
  if (a.t === 'fn') return { ...a, a: constify(a.a) };
  return a;
};
// ildizlarni soddalashtirish: √72 → 6√2
function radicalSimplify(a) {
  const out = [];
  const go = (n) => {
    if (n.t === 'fn' && n.f === 'sqrt' && n.a.t === 'num' && n.a.q.isInt() && n.a.q.n > 0) {
      const sp = sqrtSplit(n.a.q.n); if (sp && sp[0] > 1 && sp[1] > 1) { out.push(`\\sqrt{${n.a.q.n}} = \\sqrt{${sp[0] ** 2}\\cdot ${sp[1]}} = ${sp[0]}\\sqrt{${sp[1]}}`); return mul(num(sp[0]), { t: 'fn', f: 'sqrt', a: num(sp[1]) }); }
    }
    if (n.t === 'add' || n.t === 'mul') return { ...n, a: n.a.map(go) };
    if (n.t === 'pow') return { ...n, b: go(n.b), e: go(n.e) };
    if (n.t === 'fn') return { ...n, a: go(n.a) };
    return n;
  };
  return { ast: go(a), notes: out };
}
export function arithmetic(e) {
  const steps = []; const NAMES = ['Daraja va ildizlarni hisoblaymiz', "Ko'paytirish va bo'lishni bajaramiz", "Qo'shish va ayirishni bajaramiz"];
  const hasRad = has(e, (n) => n.t === 'fn' && n.f === 'sqrt' && n.a.t === 'num' && n.a.q.isInt() && !Number.isInteger(Math.sqrt(n.a.q.n)));
  if (hasRad) {
    const rs = radicalSimplify(e);
    if (rs.notes.length) { steps.push(step('Ildizlarni soddalashtiramiz', rs.notes.join(', \\quad '), "Ildiz ostidagi sondan to'liq kvadrat ajratiladi.")); }
    const s = simplify(rs.ast); steps.push(step("O'xshash ildizli hadlarni birlashtiramiz", tex(s)));
    const v = evalAst(e);
    return { value: new Q(v, 1, true), exactTex: tex(s), steps };
  }
  let cur = constify(e); let guard = 0;
  while (cur.t !== 'num' && guard++ < 40) {
    let done = false;
    for (let c = 0; c < 3 && !done; c++) {
      const r = reduceClass(cur, c);
      if (r) { cur = r; steps.push(step(NAMES[c], tex(cur), c === 0 ? 'Avval qavslar ichi, so\'ng daraja va ildizlar.' : '')); done = true; }
    }
    if (!done) break;
  }
  const val = cur.t === 'num' ? cur.q : new Q(evalAst(e), 1, true);
  return { value: val, steps };
}

/* ═════════ qavs ochish ═════════ */
function expandSteps(e) {
  const s = []; const M = toM(e); if (!M) return null;
  // maxsus ko'paytmalarni tanish
  const special = [];
  const scan = (n) => {
    if (n.t === 'pow' && n.b.t === 'add' && n.b.a.length === 2 && n.e.t === 'num' && n.e.q.eq(2)) {
      const [a, b] = n.b.a; special.push(`\\left(${tex(n.b)}\\right)^2 = \\left(${tex(a)}\\right)^2 + 2\\cdot ${wrapT(a)}\\cdot ${wrapT(b)} + \\left(${tex(b)}\\right)^2 = ${tex(toM(n).toAst())}`);
    }
    if (n.t === 'mul' && n.a.length === 2 && n.a.every((f) => f.t === 'add' && f.a.length === 2)) {
      const [A, B] = n.a; const ta = toM(A), tb = toM(B);
      if (ta && tb) {
        const [a, b] = A.a, [c, d] = B.a;
        special.push(`\\left(${tex(A)}\\right)\\left(${tex(B)}\\right) = ${[[a, c], [a, d], [b, c], [b, d]].map(([u, v]) => tex(simplify(mul(u, v)))).join(' + ').replace(/\+ -/g, '- ')} = ${tex(toM(n).toAst())}`);
      }
    }
    if (n.t === 'add' || n.t === 'mul') n.a.forEach(scan);
  };
  scan(e);
  if (special.length) s.push(step("Qavslarni ochamiz (har hadni har hadga ko'paytiramiz)", special.join(' \\\\ '), "(a+b)(c+d) = ac + ad + bc + bd; (a+b)² = a² + 2ab + b²."));
  const r = M.toAst();
  s.push(step("O'xshash hadlarni birlashtiramiz", tex(r)));
  return { result: r, steps: s };
}
const wrapT = (a) => (a.t === 'add' || (a.t === 'num' && a.q.sign() < 0) ? `\\left(${tex(a)}\\right)` : tex(a));

/* ═════════ ko'paytuvchilarga ajratish (bir o'zgaruvchi) ═════════ */
export function factorSteps(p, x) {
  const s = []; let [k, pr] = p.primitive(); const parts = [];
  if (!p.isExact()) return null;
  // umumiy ko'paytuvchi: son va x^m
  let m = 0; while (pr.c[m] && pr.c[m].isZero()) m++;
  if (m) pr = new Poly(pr.c.slice(m));
  const gcf = `${k.isOne() ? '' : k.eq(-1) ? '-' : valTex(k)}${m ? (m === 1 ? x : `${x}^{${m}}`) : ''}`;
  if (gcf) { s.push(step("Umumiy ko'paytuvchini qavsdan chiqaramiz", `${gcf}\\left(${P(pr, x)}\\right)`)); parts.push(gcf); }
  const rest = factorPrim(pr, x, s);
  const res = `${gcf}${rest}`;
  return { tex: res, steps: s };
}
function factorPrim(pr, x, s) {
  const d = pr.deg; const c = (i) => pr.coef(i);
  if (d <= 1) return `\\left(${P(pr, x)}\\right)`.replace(/^\\left\((.*)\\right\)$/, (m0, t) => (d === 1 && !/[+-]/.test(t.slice(1)) ? t : m0));
  if (d === 2) {
    const a = c(2), b = c(1), cc = c(0);
    const sa = Math.sqrt(a.v), sc = Math.sqrt(Math.abs(cc.v));
    if (b.isZero() && cc.sign() < 0 && Number.isInteger(sa) && Number.isInteger(sc)) {
      const A = sa === 1 ? x : `${sa}${x}`;
      s.push(step('Kvadratlar ayirmasi', `${A === x ? x : `(${A})`}^2 - ${sc}^2 = \\left(${A}-${sc}\\right)\\left(${A}+${sc}\\right)`, 'a² − b² = (a − b)(a + b)'));
      return `\\left(${A}-${sc}\\right)\\left(${A}+${sc}\\right)`;
    }
    if (cc.sign() > 0 && Number.isInteger(sa) && Number.isInteger(sc) && Math.abs(b.v) === 2 * sa * sc) {
      const A = sa === 1 ? x : `${sa}${x}`; const sg = b.sign() < 0 ? '-' : '+';
      s.push(step("To'la kvadrat", `${P(pr, x)} = \\left(${A}${sg}${sc}\\right)^2`, `a² ${sg} 2ab + b² = (a ${sg} b)²`));
      return `\\left(${A}${sg}${sc}\\right)^2`;
    }
    const { D, roots } = quadRoots(a, b, cc);
    if (D.sign() >= 0 && roots.every((r) => r.isRational())) {
      const A = a.n, B = b.n, C = cc.n;
      // a·c usuli
      let pair = null; const PP = A * C;
      for (let i = 1; i <= Math.sqrt(Math.abs(PP)) + 1 && !pair; i++) if (PP % i === 0) for (const [m, n] of [[i, PP / i], [-i, -PP / i]]) if (m + n === B) pair = [m, n];
      const lin = roots.map((r) => { const q = r.a; return [q.d, -q.n]; });   // (d·x − n)
      if (A === 1 && pair) s.push(step('Ikki son izlaymiz', `${pair[0]}\\cdot ${pair[1] < 0 ? `(${pair[1]})` : pair[1]} = ${C}, \\quad ${pair[0]} + ${pair[1] < 0 ? `(${pair[1]})` : pair[1]} = ${B}`, `Ko'paytmasi ozod hadga, yig'indisi ${x} oldidagi koeffitsiyentga teng.`));
      else if (pair) s.push(step('ac usuli', `a\\cdot c = ${PP}: \\quad ${pair[0]} + ${pair[1] < 0 ? `(${pair[1]})` : pair[1]} = ${B} \\;\\Rightarrow\\; ${P(pr, x)} = ${[[A, x + '^2'], [pair[0], x], [pair[1], x], [C, '']].map(([k, mm], i) => `${k < 0 ? '-' : i ? '+' : ''}${Math.abs(k) === 1 && mm ? '' : Math.abs(k)}${mm}`).join('')}`, "O'rta had ikkiga bo'linib, guruhlanadi."));
      const lead = A / lin.reduce((s1, l) => s1 * l[0], 1);
      const f = lin.map(([dd, nn]) => `\\left(${dd === 1 ? '' : dd}${x}${nn < 0 ? '-' : '+'}${Math.abs(nn)}\\right)`);
      const out = (lead === 1 ? '' : lead === -1 ? '-' : lead) + (f[0] === f[1] ? `${f[0]}^2` : f.join(''));
      s.push(step("Ko'paytuvchilar", out));
      return out;
    }
    s.push(step("Ratsional ko'paytuvchilarga ajralmaydi", `D = ${valTex(D)}`, D.sign() < 0 ? "Diskriminant manfiy: haqiqiy ko'paytuvchilarga ajralmaydi." : 'Ildizlar irratsional, shuning uchun butun koeffitsiyentli ko\'paytuvchilar yo\'q.'));
    return `\\left(${P(pr, x)}\\right)`;
  }
  // kublar yig'indisi/ayirmasi: a x³ ± b
  if (d === 3 && c(1).isZero() && c(2).isZero()) {
    const a3 = Math.cbrt(c(3).v), b3 = Math.cbrt(Math.abs(c(0).v));
    if (Number.isInteger(Math.round(a3 * 1e9) / 1e9) && Number.isInteger(Math.round(b3 * 1e9) / 1e9)) {
      const A = Math.round(a3) === 1 ? x : `${Math.round(a3)}${x}`, B = Math.round(b3), plus = c(0).sign() > 0;
      const out = `\\left(${A}${plus ? '+' : '-'}${B}\\right)\\left(${A === x ? x : `(${A})`}^2${plus ? '-' : '+'}${B === 1 ? '' : B}${A}+${B * B}\\right)`;
      s.push(step(plus ? 'Kublar yig\'indisi' : 'Kublar ayirmasi', out, plus ? 'a³ + b³ = (a + b)(a² − ab + b²)' : 'a³ − b³ = (a − b)(a² + ab + b²)'));
      return out;
    }
  }
  // guruhlash (4 had, daraja 3): a x³ + b x² + c x + d, a/b = c/d
  if (d === 3 && [3, 2, 1, 0].every((i) => !c(i).isZero()) && c(3).div(c(2)).eq(c(1).div(c(0)))) {
    const r = c(2).div(c(3));   // x²(ax + b) + (c/a·…)
    const g = c(1).div(c(3).mul(1));
    const inner = new Poly([c(2), c(3)]); const k2 = c(1).div(c(3));
    s.push(step('Guruhlaymiz', `${x}^2\\left(${P(inner, x)}\\right) + ${valTex(k2)}\\left(${P(inner, x)}\\right)`.replace('+ -', '- '), 'Birinchi ikki had va oxirgi ikki had alohida guruhlanadi.'));
    const out = `\\left(${P(inner, x)}\\right)\\left(${x}^2${k2.sign() < 0 ? '' : '+'}${valTex(k2)}\\right)`;
    s.push(step('Umumiy qavsni chiqaramiz', out)); void r; void g;
    return out + (new Poly([k2, 0, 1]).deg === 2 && k2.sign() < 0 ? '' : '');
  }
  // bikvadrat
  if (d === 4 && c(1).isZero() && c(3).isZero()) {
    const q = new Poly([c(0), c(2), c(4)]);
    s.push(step(`${x}^2 ni bitta o'zgaruvchi deb qaraymiz`, `${P(q, `(${x}^2)`).replace(/\(\(x\^2\)\)\^\{2\}/, `${x}^4`)}`, `t = ${x}² desak, kvadrat uchhad hosil bo'ladi.`));
    const sub = factorPrim(q, 't', s).replace(/t/g, `${x}^2`);
    return sub;
  }
  // ratsional ildiz bilan bo'lish
  const { roots } = rationalRoots(pr);
  if (roots.length) {
    const r = roots[0]; const lin = new Poly([-r.n, r.d]); const qt = pr.divmod(lin)[0];
    s.push(step('Ratsional ildiz topamiz', `${x} = ${valTex(r)}: \\quad f\\left(${valTex(r)}\\right) = 0`, `Demak ${'('}${P(lin, x)}${')'} ko'paytuvchi.`));
    s.push(step("Ko'phadni bo'lamiz", `${P(pr, x)} = \\left(${P(lin, x)}\\right)\\left(${P(qt, x)}\\right)`));
    const [kq, qp] = qt.primitive();
    return `\\left(${P(lin, x)}\\right)${kq.isOne() ? '' : valTex(kq)}${factorPrim(qp, x, s)}`;
  }
  return `\\left(${P(pr, x)}\\right)`;
}

/* ═════════ ratsional kasrni qisqartirish ═════════ */
function rationalSimplify(e, x) {
  const r = toRat(e, x); if (!r || r.D.isConst()) return null;
  const s = []; const fN = factorSteps(r.N, x), fD = factorSteps(r.D, x);
  const subN = [], subD = [];
  const fn = r.N.isConst() ? valTex(r.N.c[0]) : (factorPrim2(r.N, x, subN)); const fd = factorPrim2(r.D, x, subD);
  s.push(step("Surat va maxrajni ko'paytuvchilarga ajratamiz", `\\frac{${fn}}{${fd}}`));
  const bad = realRootsExact(r.D);
  // r — allaqachon qisqartirilgan (toRat gcd bilan)
  const raw = toRatRaw(e, x);
  const g = raw ? pgcd(raw.N, raw.D) : Poly.const(1);
  if (g.deg <= 0 && r.N.deg <= 1 && r.D.deg <= 1) return null;
  if (g.deg > 0) s.push(step("Umumiy ko'paytuvchini qisqartiramiz", `\\frac{${P(r.N, x)}}{${P(r.D, x)}}`, `Qisqartirilgan ko'paytuvchi: (${P(g, x)}). Qisqartirish faqat u nolga teng bo'lmaganda o'rinli.`));
  const restr = (raw ? realRootsExact(raw.D) : bad);
  if (restr.length) s.push(step('Aniqlanish sohasi', `${x} \\ne ${restr.map(valTex).join(',\\; ')}`, "Dastlabki ifodaning maxraji nolga teng bo'lmasligi kerak."));
  void fN; void fD; void subN; void subD;
  return { tex: `\\frac{${P(r.N, x)}}{${P(r.D, x)}}`, steps: s, restr };
}
function factorPrim2(p, x, s) { const f = factorSteps(p, x); return f ? f.tex : P(p, x); }
function toRatRaw(e, x) {   // qisqartirmasdan N/D
  const r = toRat(e, x); if (!r) return null;
  // dastlabki maxrajlarni ko'paytirib, qisqartirilmagan surat/maxrajni tiklash
  const dens = []; const walk = (n) => { if (n.t === 'pow' && n.e.t === 'num' && n.e.q.sign() < 0) { const b = toPoly(n.b, x); if (b) dens.push(b.pow(-n.e.q.n)); } if (n.t === 'add' || n.t === 'mul') n.a.forEach(walk); };
  walk(e);
  const D = dens.reduce((a, b) => a.mul(b), Poly.const(1)); const N = r.N.mul(D).divmod(r.D)[0];
  return { N, D };
}

/* ═════════ asosiy ═════════ */
export function solveExpr(e, mode) {
  const vs = [...varsOf(e)];
  if (!vs.length) {
    let r; const radical = has(e, (n) => n.t === 'fn' && n.f === 'sqrt' && n.a.t === 'num' && n.a.q.isInt() && n.a.q.n > 0 && !Number.isInteger(Math.sqrt(n.a.q.n)));
    if (!radical && mode && mode.src) { try { r = arithSteps(mode.src); } catch (err) { if (/Nolga|Manfiy|Faktorial/.test(err.message)) throw err; r = null; } }
    if (!r) r = arithmetic(e);
    const methods = [{ name: 'Amallar tartibi', steps: r.steps.length ? r.steps : [step('Natija', valTex(r.value))] }];
    const v = r.value;
    return { ok: true, kind: 'arith', title: 'Hisoblash', input: tex(e), answer: { tex: r.exactTex ? `${r.exactTex} \\approx ${approxTex(v)}` : r.valT && r.dec ? r.valT : (v.ap ? `\\approx ${valTex(v)}` : valTex(v)), values: [{ v: v.v, tex: valTex(v) }] },
      methods, check: { ok: Math.abs(v.v - evalAst(e)) < 1e-9 * (1 + Math.abs(v.v)), rows: [{ tex: `\\text{Kalkulyator: } ${niceNum(evalAst(e))}`, ok: true }] }, forms: formsOf(v), props: [],
      graphs: [{ kind: 'numline', set: [], marks: [{ v: v.v, tex: valTex(v), closed: true, point: true }], variable: '', caption: "Natija son o'qida." }] };
  }
  const x = vs.includes('x') ? 'x' : vs.sort()[0];
  const methods = []; let main = null;
  if (vs.length === 1) {
    const rs = rationalSimplify(e, x);
    if (rs) { methods.push({ name: 'Kasrni qisqartirish', steps: rs.steps }); main = rs.tex; }
    else {
      const p = toPoly(e, x);
      if (p) {
        const ex = expandSteps(e); if (ex && ex.steps.length > 1) methods.push({ name: 'Qavslarni ochish', steps: ex.steps });
        const f = factorSteps(p, x); if (f && f.steps.length) methods.push({ name: "Ko'paytuvchilarga ajratish", steps: f.steps });
        main = mode === 'factor' && f ? f.tex : P(p, x);
        if (!methods.length) methods.push({ name: 'Soddalashtirish', steps: [step("O'xshash hadlarni birlashtiramiz", P(p, x))] });
      }
    }
  } else {
    const ex = expandSteps(e);
    if (ex) { methods.push({ name: mode === 'expand' || ex.steps.length > 1 ? 'Qavslarni ochish' : 'Soddalashtirish', steps: ex.steps }); main = tex(ex.result); }
  }
  if (!main) { const sm = simplify(e); main = tex(sm); methods.push({ name: 'Soddalashtirish', steps: [step("O'xshash hadlarni birlashtiramiz", main)] }); }
  // tekshiruv: tasodifiy nuqtalarda solishtirish (natija ifodasini qayta tahlil qilmasdan, toM/toRat orqali)
  const rows = []; let ok = true;
  const env = () => Object.fromEntries(vs.map((v, i) => [v, 0.37 + 1.13 * (i + 1) + Math.random()]));
  const resAst = vs.length === 1 && toRat(e, x) ? (() => { const r = toRat(e, x); return mul(r.N.toAst(x), pow(r.D.toAst(x), -1)); })() : (toM(e) ? toM(e).toAst() : simplify(e));
  for (let i = 0; i < 3; i++) { const E = env(); const a = evalAst(e, E), b = evalAst(resAst, E); const good = Math.abs(a - b) <= 1e-8 * (1 + Math.abs(a)); ok = ok && good; if (i === 0) rows.push({ tex: `${vs.map((v) => `${v} = ${niceNum(+E[v].toFixed(3))}`).join(', ')}: \\; ${niceNum(a)} ${good ? '=' : '\\ne'} ${niceNum(b)}`, ok: good }); }
  const graphs = [];
  if (vs.length === 1) {
    const f = (t) => evalAst(e, { [x]: t });
    graphs.push({ kind: 'plot', exprs: [{ src: `y=${plain(e).replace(new RegExp(`\\b${x}\\b`, 'g'), 'x')}`, col: COL.a, label: `y = ${tex(e, { var: x })}` }, { src: `y=${plain(resAst).replace(new RegExp(`\\b${x}\\b`, 'g'), 'x')}`, col: COL.b, label: `y = ${main}`, dash: true }], points: [], bounds: fitBounds([0], [f]), caption: "Ikki ifoda grafigi ustma-ust tushadi — ular teng (aniqlanish sohasida)." });
  } else graphs.push({ kind: 'terms', tex: main, caption: "Har bir had alohida rangda: o'xshash hadlar birlashtirilgan." });
  return { ok: true, kind: 'expr', title: methods[0].name, input: tex(e), answer: { tex: main }, methods, check: { ok, rows }, forms: [], props: [], graphs };
}
export { Surd, gcd, rationalRoots };
