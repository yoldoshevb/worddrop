// Tenglamalar sistemasi: 2×2 va 3×3 chiziqli (o'rniga qo'yish, qo'shish, determinant, Gauss), chiziqli + chiziqsiz (o'rniga qo'yish).
import { Q } from './q.mjs';
import { num, V, add, mul, sub, simplify, tex, evalAst, vars as varsOf, subst, dependsOn } from './ast.mjs';
import { step, valTex, valNum, approxTex } from './util.mjs';
import { joinT } from './eq.mjs';

export function toLin(a) {
  switch (a.t) {
    case 'num': return { k: {}, c: a.q };
    case 'v': return { k: { [a.n]: Q.of(1) }, c: Q.of(0) };
    case 'c': return { k: {}, c: new Q(a.n === 'pi' ? Math.PI : Math.E, 1, true) };
    case 'add': { const r = { k: {}, c: Q.of(0) }; for (const t of a.a) { const l = toLin(t); if (!l) return null; r.c = r.c.add(l.c); for (const v in l.k) r.k[v] = (r.k[v] || Q.of(0)).add(l.k[v]); } return r; }
    case 'mul': {
      let r = { k: {}, c: Q.of(1) };
      for (const t of a.a) {
        const l = toLin(t); if (!l) return null;
        const rl = Object.keys(r.k).some((v) => !r.k[v].isZero()), ll = Object.keys(l.k).some((v) => !l.k[v].isZero());
        if (rl && ll) return null;
        const [lin, c] = rl ? [r, l.c] : [l, r.c];
        const o = { k: {}, c: lin.c.mul(c) }; for (const v in lin.k) o.k[v] = lin.k[v].mul(c); r = o;
      }
      return r;
    }
    case 'pow': {
      const b = toLin(a.b); if (!b || a.e.t !== 'num') return null;
      const bl = Object.keys(b.k).some((v) => !b.k[v].isZero());
      if (!bl) return { k: {}, c: a.e.q.isInt() ? b.c.pow(a.e.q.n) : new Q(Math.pow(b.c.v, a.e.q.v), 1, true) };
      return a.e.q.isOne() ? b : null;
    }
    case 'fn': { if (varsOf(a).size) return null; const v = evalAst(a); return { k: {}, c: new Q(v, 1, true) }; }
  }
  return null;
}
const co = (l, v) => l.k[v] || Q.of(0);
const linTex = (l, vs) => joinT(vs.map((v) => [co(l, v), v]));
const eqLT = (l, vs) => `${linTex(l, vs)} = ${valTex(l.c)}`;
const sys2 = (rows) => `\\begin{cases} ${rows.join(' \\\\ ')} \\end{cases}`;
const par = (q) => (Q.of(q).sign() < 0 ? `\\left(${valTex(q)}\\right)` : valTex(q));

// L = R → a·x + b·y = c ko'rinishi
export function standardLin(L, R) {
  const l = toLin(L), r = toLin(R); if (!l || !r) return null;
  const o = { k: {}, c: r.c.sub(l.c) };
  new Set([...Object.keys(l.k), ...Object.keys(r.k)]).forEach((v) => { o.k[v] = co(l, v).sub(co(r, v)); });
  return o;
}

export function solveLinSystem(eqs, vs) {
  const n = vs.length, m = eqs.length;
  if (n === 2 && m === 2) return lin2(eqs, vs);
  if (n === 3 && m === 3) return lin3(eqs, vs);
  return null;
}
function det2(a, b, c, d) { return a.mul(d).sub(b.mul(c)); }
function lin2(E, vs) {
  const [x, y] = vs; const [e1, e2] = E;
  const a1 = co(e1, x), b1 = co(e1, y), c1 = e1.c, a2 = co(e2, x), b2 = co(e2, y), c2 = e2.c;
  const D = det2(a1, b1, a2, b2), Dx = det2(c1, b1, c2, b2), Dy = det2(a1, c1, a2, c2);
  const std = step("Sistemani standart ko'rinishga keltiramiz", sys2([eqLT(e1, vs), eqLT(e2, vs)]));
  if (D.isZero()) {
    const inf = Dx.isZero() && Dy.isZero();
    const s = [std, step('Koeffitsiyentlarni solishtiramiz', `\\frac{${valTex(a1)}}{${valTex(a2)}} = \\frac{${valTex(b1)}}{${valTex(b2)}}${inf ? ` = \\frac{${valTex(c1)}}{${valTex(c2)}}` : ` \\ne \\frac{${valTex(c1)}}{${valTex(c2)}}`}`,
      inf ? "Ikkala tenglama bitta to'g'ri chiziqni beradi: cheksiz ko'p yechim." : "To'g'ri chiziqlar parallel (qiyaligi teng, kesishmaydi): yechim yo'q.")];
    return { none: !inf, all: inf, methods: [{ name: 'Koeffitsiyentlar tahlili', steps: s }], lin: [e1, e2] };
  }
  const X = Dx.div(D), Y = Dy.div(D); const methods = [];
  // o'rniga qo'yish
  {
    const s = [std];
    // koeffitsiyenti ±1 bo'lgan o'zgaruvchini tanlash
    const opts = [[0, x], [0, y], [1, x], [1, y]].map(([i, v]) => [i, v, co(E[i], v)]).filter((o) => !o[2].isZero());
    const pick = opts.find((o) => o[2].abs().isOne()) || opts[0];
    const [i, v, k] = pick; const w = v === x ? y : x; const ei = E[i], ej = E[1 - i];
    const kw = co(ei, w);
    // v = (c − kw·w)/k
    const cc = ei.c.div(k), kk = kw.neg().div(k);
    s.push(step(`${i + 1}-tenglamadan ${v} ni ifodalaymiz`, `${v} = ${joinT([[kk, w], [cc, '']])}`));
    const aj = co(ej, v), bj = co(ej, w);
    const vPart = `${aj.isOne() ? '' : aj.eq(-1) ? '-' : valTex(aj)}\\left(${joinT([[kk, w], [cc, '']])}\\right)`, wPart = joinT([[bj, w]]);
    const first = vs.indexOf(v) < vs.indexOf(w) ? [vPart, wPart] : [wPart, vPart];
    const joined = bj.isZero() ? vPart : first[0] + (first[1].startsWith('-') ? '' : '+') + first[1];
    s.push(step(`${2 - i}-tenglamaga qo'yamiz`, `${joined} = ${valTex(ej.c)}`, `${v} o'rniga uning ifodasi qo'yildi; endi faqat ${w} qoldi.`));
    const A = aj.mul(kk).add(bj), B = ej.c.sub(aj.mul(cc)), C0 = aj.mul(cc);
    s.push(step('Qavslarni ochib, soddalashtiramiz', `${joinT([[A, w], [C0, '']])} = ${valTex(ej.c)}`));
    if (!C0.isZero()) s.push(step("Sonni o'ngga o'tkazamiz", `${joinT([[A, w]])} = ${valTex(B)}`));
    const wv = B.div(A); s.push(step(`${w} ni topamiz`, `${w} = ${valTex(wv)}`));
    const vv = kk.mul(wv).add(cc); s.push(step(`${v} ni topamiz`, `${v} = ${joinT([[kk, `\\cdot ${par(wv)}`]]).replace(/\\cdot /, kk.isOne() ? '' : '\\cdot ')} ${cc.sign() < 0 ? '-' : '+'} ${valTex(cc.abs())} = ${valTex(vv)}`));
    methods.push({ name: "O'rniga qo'yish usuli", steps: s });
  }
  // qo'shish (y ni yo'qotish)
  {
    const s = [std]; let elim = y, keep = x; let p = b1, q = b2;
    if (b1.isZero() || b2.isZero()) { elim = x; keep = y; p = a1; q = a2; }
    const intsOk = p.isInt() && q.isInt();
    const L = intsOk ? Math.abs(p.n * q.n) / gcdN(Math.abs(p.n), Math.abs(q.n)) : null;
    let m1 = intsOk ? new Q(L / Math.abs(p.n)) : q.abs(), m2 = intsOk ? new Q(L / Math.abs(q.n)) : p.abs();
    if (p.sign() === q.sign()) m2 = m2.neg();
    const sc = (e, k) => { const o = { k: {}, c: e.c.mul(k) }; for (const v in e.k) o.k[v] = e.k[v].mul(k); return o; };
    const f1 = sc(e1, m1), f2 = sc(e2, m2);
    if (!m1.isOne() || !m2.isOne()) s.push(step(`${elim} oldidagi koeffitsiyentlarni qarama-qarshi qilamiz`, sys2([`${eqLT(f1, vs)} \\quad (\\times ${valTex(m1)})`, `${eqLT(f2, vs)} \\quad (\\times ${valTex(m2)})`]), `1-tenglama ${valTex(m1)} ga, 2-tenglama ${valTex(m2)} ga ko'paytirildi.`));
    const sumK = co(f1, keep).add(co(f2, keep)), sumC = f1.c.add(f2.c);
    s.push(step("Tenglamalarni qo'shamiz", `${joinT([[sumK, keep]])} = ${valTex(sumC)}`, `${elim} qatnashgan hadlar yo'qoladi.`));
    const kv = sumC.div(sumK); s.push(step(`${keep} ni topamiz`, `${keep} = ${valTex(kv)}`));
    const ei = !co(e1, elim).isZero() ? e1 : e2; const ev = ei.c.sub(co(ei, keep).mul(kv)).div(co(ei, elim));
    s.push(step(`${keep} = ${valTex(kv)} ni tenglamaga qo'yib, ${elim} ni topamiz`, `${joinT([[co(ei, keep), `\\cdot ${par(kv)}`]])} + ${joinT([[co(ei, elim), elim]])} = ${valTex(ei.c)} \\Rightarrow ${elim} = ${valTex(ev)}`));
    methods.push({ name: "Qo'shish usuli", steps: s });
  }
  // determinant
  methods.push({ name: 'Determinant (Kramer) usuli', steps: [std,
    step('Asosiy determinant', `D = \\begin{vmatrix} ${valTex(a1)} & ${valTex(b1)} \\\\ ${valTex(a2)} & ${valTex(b2)} \\end{vmatrix} = ${par(a1)}\\cdot ${par(b2)} - ${par(b1)}\\cdot ${par(a2)} = ${valTex(D)}`),
    step(`${x} uchun determinant`, `D_${x} = \\begin{vmatrix} ${valTex(c1)} & ${valTex(b1)} \\\\ ${valTex(c2)} & ${valTex(b2)} \\end{vmatrix} = ${valTex(Dx)}`),
    step(`${y} uchun determinant`, `D_${y} = \\begin{vmatrix} ${valTex(a1)} & ${valTex(c1)} \\\\ ${valTex(a2)} & ${valTex(c2)} \\end{vmatrix} = ${valTex(Dy)}`),
    step('Yechim', `${x} = \\frac{D_${x}}{D} = ${valTex(X)}, \\quad ${y} = \\frac{D_${y}}{D} = ${valTex(Y)}`)] });
  return { sol: [{ [x]: X, [y]: Y }], methods, lin: [e1, e2] };
}
function gcdN(a, b) { while (b) [a, b] = [b, a % b]; return a; }

function lin3(E, vs) {
  // Gauss: kasrlarsiz qadamlar uchun aniq Q bilan
  const M = E.map((e) => [...vs.map((v) => co(e, v)), e.c]);
  const s = [step("Sistemani standart ko'rinishga keltiramiz", sys2(E.map((e) => eqLT(e, vs))))];
  const rowT = (r) => `${joinT(vs.map((v, i) => [r[i], v]))} = ${valTex(r[3])}`;
  for (let c = 0; c < 3; c++) {
    let piv = -1; for (let r = c; r < 3; r++) if (!M[r][c].isZero()) { piv = r; break; }
    if (piv < 0) { s.push(step('Natija', '\\text{Sistema yagona yechimga ega emas}', "Tenglamalar bog'liq yoki ziddiyatli.")); return { none: true, methods: [{ name: 'Gauss usuli', steps: s }] }; }
    if (piv !== c) [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = c + 1; r < 3; r++) {
      if (M[r][c].isZero()) continue;
      const k = M[r][c].div(M[c][c]); M[r] = M[r].map((v, i) => v.sub(M[c][i].mul(k)));
    }
    if (c < 2) s.push(step(`${vs[c]} ni ${c + 2}${c === 0 ? '- va 3-' : '-'}tenglamadan yo'qotamiz`, sys2(M.map(rowT)), "Tenglamani mos songa ko'paytirib, boshqasidan ayiramiz."));
  }
  const X = [Q.of(0), Q.of(0), Q.of(0)];
  for (let r = 2; r >= 0; r--) { let acc = M[r][3]; for (let c = r + 1; c < 3; c++) acc = acc.sub(M[r][c].mul(X[c])); X[r] = acc.div(M[r][r]); }
  s.push(step("Pastdan yuqoriga qo'yib chiqamiz", `${vs[2]} = ${valTex(X[2])}, \\quad ${vs[1]} = ${valTex(X[1])}, \\quad ${vs[0]} = ${valTex(X[0])}`));
  return { sol: [Object.fromEntries(vs.map((v, i) => [v, X[i]]))], methods: [{ name: 'Gauss usuli', steps: s }] };
}

// chiziqsiz: bitta tenglamadan o'zgaruvchini ifodalab, ikkinchisiga qo'yish
export function solveSubstSystem(eqs, vs, solveEq1) {
  const [x, y] = vs;
  for (let i = 0; i < 2; i++) for (const v of [y, x]) {
    const e = eqs[i]; const other = eqs[1 - i];
    const expr = express(e, v); if (!expr) continue;
    const w = v === x ? y : x;
    const s = [];
    s.push(step(`${i + 1}-tenglamadan ${v} ni ifodalaymiz`, `${v} = ${tex(expr, { var: w })}`));
    const L2 = simplify(subst(other.lhs, v, expr)), R2 = simplify(subst(other.rhs, v, expr));
    s.push(step(`${2 - i}-tenglamaga qo'yamiz`, `${tex(L2, { var: w })} = ${tex(R2, { var: w })}`, `Endi tenglamada faqat ${w} qatnashadi.`));
    const sub1 = solveEq1(L2, R2, w);
    const m0 = sub1.methods && sub1.methods[0]; (m0?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
    const sol = (sub1.roots || []).map((wv) => { const vv = evalAst(expr, { [w]: valNum(wv) }); const vq = exactAt(expr, w, wv) || new Q(vv, 1, true); return { [w]: wv, [v]: vq }; });
    if (sol.length) s.push(step(`Har bir ${w} uchun ${v} ni topamiz`, sol.map((p) => `${w} = ${valTex(p[w])} \\Rightarrow ${v} = ${valTex(p[v])}`).join(' \\\\ ')));
    return { sol, none: !sol.length, approx: sub1.approx, methods: [{ name: "O'rniga qo'yish usuli", steps: s }] };
  }
  return null;
}
function exactAt(expr, w, wv) {
  if (!(wv instanceof Q) || wv.ap) return null;
  const s = simplify(subst(expr, w, num(wv))); return s.t === 'num' ? s.q : null;
}
// e: {lhs, rhs}; v ni ifodalash (v chiziqli qatnashsa)
function express(e, v) {
  const L = simplify(sub(e.lhs, e.rhs));
  // L = k·v + rest, k son, rest v ga bog'liq emas
  const terms = L.t === 'add' ? L.a : [L]; let k = Q.of(0); const rest = [];
  for (const t of terms) {
    if (!dependsOn(t, v)) { rest.push(t); continue; }
    if (t.t === 'v' && t.n === v) { k = k.add(1); continue; }
    if (t.t === 'mul' && t.a.length === 2 && t.a[0].t === 'num' && t.a[1].t === 'v' && t.a[1].n === v) { k = k.add(t.a[0].q); continue; }
    return null;
  }
  if (k.isZero()) return null;
  return simplify(mul(num(k.inv().neg()), rest.length ? add(...rest) : num(0)));
}
export { approxTex };
