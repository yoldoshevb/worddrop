// Kompleks sonlar: i — mavhum birlik (i² = −1), z — kompleks o'zgaruvchi (z = x + yi).
// 1) hisoblash: (3+2i)(1−i), (2+i)/(1−i), i^7 — algebraik ko'rinish a + bi, modul, argument, qo'shma son.
// 2) z li tenglama: chiziqli/kvadrat — aniq kompleks ildizlar; modulli — geometrik o'rin (aylana, to'g'ri chiziq, ellips, kesma).
import { Q, Surd } from './q.mjs';
import { num, V, add, mul, pow, simplify, tex, plain, evalAst, has, dependsOn, subst, vars as varsOf } from './ast.mjs';
import { Poly, toRat } from './poly.mjs';
import { step, valTex, niceNum, approxTex, COL } from './util.mjs';
import { toM } from './expr.mjs';

const isAbs = (n) => n.t === 'fn' && n.f === 'abs';
// i ning ko'phadini a + bi ga keltirish (i² = −1)
function reduceI(p) { let a = Q.of(0), b = Q.of(0); p.c.forEach((c, k) => { const m = k % 4; if (m === 0) a = a.add(c); else if (m === 1) b = b.add(c); else if (m === 2) a = a.sub(c); else b = b.sub(c); }); return [a, b]; }
export const cTex = (a, b) => {   // a + bi
  a = Q.of(a); b = Q.of(b);
  if (b.isZero()) return valTex(a);
  const bi = b.isOne() ? 'i' : b.eq(-1) ? '-i' : `${valTex(b)}i`;
  if (a.isZero()) return bi;
  return `${valTex(a)}${b.sign() < 0 ? '' : '+'}${bi}`;
};
const ptl = (a, b) => `(${niceNum(+(+a).toFixed(4))}; ${niceNum(+(+b).toFixed(4))})`;
function polarProps(a, b) {
  const r2 = a.mul(a).add(b.mul(b)); const r = Surd.from(0, 1, r2) || new Surd(new Q(Math.sqrt(r2.v), 1, true));
  const ang = Math.atan2(b.v, a.v) * 180 / Math.PI;
  return [{ label: 'Modul', tex: `|w| = \\sqrt{${valTex(a)}^2 + ${b.sign() < 0 ? `(${valTex(b)})` : valTex(b)}^2} = ${r.tex()}` }, { label: "Qo'shma son", tex: `\\bar{w} = ${cTex(a, b.neg())}` }, { label: 'Argument', tex: `\\arg w \\approx ${niceNum(+ang.toFixed(3))}^\\circ` }, { label: 'Haqiqiy / mavhum qism', tex: `\\operatorname{Re} = ${valTex(a)},\\; \\operatorname{Im} = ${valTex(b)}` }];
}
const argand = (pts, cap, extra = {}) => {
  const xs = pts.map((p) => p.x).concat(0), ys = pts.map((p) => p.y).concat(0);
  const span = Math.max(4, ...xs.map((v) => Math.abs(v) * 2.6), ...ys.map((v) => Math.abs(v) * 3.4), extra.span || 0);
  const cx = extra.cx ?? (Math.min(...xs) + Math.max(...xs)) / 2, cy = extra.cy ?? (Math.min(...ys) + Math.max(...ys)) / 2;
  return { kind: 'plot', exprs: [...(extra.exprs || []), ...pts.filter((p) => p.vec).map((p) => ({ src: `(0,0),(${p.x},${p.y})`, col: COL.a, join: true }))], points: pts.map((p) => ({ x: p.x, y: p.y, label: p.label })), extra: extra.extraPts || [],
    bounds: { xmin: cx - span / 2, xmax: cx + span / 2, ymin: cy - span * 0.36, ymax: cy + span * 0.36 }, caption: cap, axes: ['Re', 'Im'] };
};

/* ═════════ hisoblash ═════════ */
export function complexArith(e) {
  const r = toRat(e, 'i'); if (!r) return null;
  const s = []; const [a, b] = reduceI(r.N); const [c, d] = reduceI(r.D);
  const exp = r.N.deg > 1 || r.D.deg > 0;
  if (r.N.deg >= 2) s.push(step('Qavslarni ochamiz', `${tex(r.N.toAst('i'))}`, "Kompleks sonlar ko'phad kabi ko'paytiriladi."));
  if (r.N.deg >= 2) s.push(step('i² = −1 ni qo\'llaymiz', cTex(a, b), 'Darajalar davriy: i² = −1, i³ = −i, i⁴ = 1.'));
  let A = a, B = b;
  if (!(c.eq(1) && d.isZero())) {
    const den = c.mul(c).add(d.mul(d));
    A = a.mul(c).add(b.mul(d)).div(den); B = b.mul(c).sub(a.mul(d)).div(den);
    s.push(step("Maxrajning qo'shmasiga ko'paytiramiz", `\\frac{${cTex(a, b)}}{${cTex(c, d)}}\\cdot\\frac{${cTex(c, d.neg())}}{${cTex(c, d.neg())}} = \\frac{${cTex(a.mul(c).add(b.mul(d)), b.mul(c).sub(a.mul(d)))}}{${valTex(den)}}`, `(c + di)(c − di) = c² + d² — haqiqiy son, shuning uchun maxrajdan i yo'qoladi.`));
  }
  s.push(step('Algebraik ko\'rinish', cTex(A, B)));
  void exp;
  return { ok: true, kind: 'complex', title: 'Kompleks son', input: tex(e), answer: { tex: cTex(A, B) }, methods: [{ name: 'Algebraik amallar', steps: s }],
    check: { ok: true, rows: [] }, forms: [], props: polarProps(A, B), graphs: [argand([{ x: A.v, y: B.v, label: 'w', vec: true }], 'Kompleks tekislik: gorizontal o\'q — haqiqiy qism, vertikal — mavhum qism.')] };
}

/* ═════════ z li tenglama ═════════ */
// w(z) ni z = x + yi bilan Re, Im ga ajratish (abs ichida ham)
function reIm(a) {
  const M = toM(simplify(a)); if (!M) return null;
  let re = [], im = [];
  for (const t of M.terms()) {
    const k = t.p.i || 0; const p = { ...t.p }; delete p.i; const m = k % 4; const sg = m === 2 || m === 3 ? -1 : 1;
    const f = Object.keys(p).filter((v) => p[v]).map((v) => (p[v] === 1 ? V(v) : pow(V(v), p[v])));
    const term = mul(num(t.k.mul(sg)), ...f);
    if (m % 2 === 0) re.push(term); else im.push(term);
  }
  return [simplify(re.length ? add(...re) : num(0)), simplify(im.length ? add(...im) : num(0))];
}
const toReal = (a) => {   // abs(w) → sqrt(Re² + Im²); qolgan qism z = x+yi bilan
  if (isAbs(a)) { const ri = reIm(toReal(a.a)); if (!ri) return null; return { t: 'fn', f: 'sqrt', a: simplify(add(pow(ri[0], 2), pow(ri[1], 2))) }; }
  if (a.t === 'add' || a.t === 'mul') { const k = a.a.map(toReal); return k.some((x) => !x) ? null : { ...a, a: k }; }
  if (a.t === 'pow') { const b = toReal(a.b); return b ? { ...a, b } : null; }
  return a;
};
// abs(k(z − c)) → [k, c] (c — kompleks son a+bi)
function absCenter(n) {
  const inner = n.a;
  // z bo'yicha chiziqli ekanini tekshirish: f(2) − 2f(1) + f(0) = 0
  const fz = (t) => { const r0 = toRat(subst(inner, 'z', num(t)), 'i'); return r0 && r0.D.isConst() ? reduceI(r0.N.scale(r0.D.c[0].inv())) : null; };
  const f0 = fz(0), f1 = fz(1), f2 = fz(2); if (!f0 || !f1 || !f2) return null;
  if (!f2[0].sub(f1[0].mul(2)).add(f0[0]).isZero() || !f2[1].sub(f1[1].mul(2)).add(f0[1]).isZero()) return null; const at0 = subst(inner, 'z', num(0)); const ri = toRat(at0, 'i'); if (!ri || !ri.D.isConst()) return null;
  const [a, b] = reduceI(ri.N.scale(ri.D.c[0].inv()));
  const kz = toRat(subst(inner, 'z', num(1)), 'i'); const [k1, k2] = kz ? reduceI(kz.N.scale(kz.D.c[0].inv())) : [Q.of(0), Q.of(0)];
  const ka = k1.sub(a), kb = k2.sub(b); if (!kb.isZero()) return null;
  return { k: ka.abs(), c: [a.div(ka).neg(), b.div(ka).neg()] };
}
export function complexEquation(L, R) {
  const s = [step("z = x + yi deb olamiz", 'z = x + yi, \\quad x, y \\in \\mathbb{R}', "Kompleks son tekislikdagi (x; y) nuqtaga mos keladi.")];
  const absL = has(L, isAbs) || has(R, isAbs);
  if (absL) {
    // geometrik o'rin
    const termsL = L.t === 'add' ? L.a : [L], termsR = R.t === 'add' ? R.a : [R];
    const absT = [...termsL, ...termsR].filter(isAbs).map(absCenter);
    const cst = (arr) => arr.filter((t) => !has(t, isAbs) && !dependsOn(t, 'z'));
    const nonAbsDep = [...termsL, ...termsR].some((t) => !isAbs(t) && dependsOn(t, 'z'));
    const zxy = add(V('x'), mul(V('y'), V('i')));
    const real = simplify(toReal(subst(L, 'z', zxy))), realR = simplify(toReal(subst(R, 'z', zxy)));
    s.push(step('Modulni masofa sifatida yozamiz', `${tex(real, { var: 'x' })} = ${tex(realR, { var: 'x' })}`, '|z − c| — z nuqtadan c nuqtagacha masofa: √((x − a)² + (y − b)²).'));
    const curveSrc = `${plain(real)}=${plain(realR)}`; let ans = null, extraPts = [], title = 'Geometrik o\'rin'; const props = [];
    const cP = (c) => cTex(c[0], c[1]);
    if (!nonAbsDep && absT.every(Boolean)) {
      const lAbs = termsL.filter(isAbs).length, rAbs = termsR.filter(isAbs).length;
      const kVal = (arr) => simplify(add(...cst(arr), num(0)));
      if (absT.length === 1 && termsL.length === 1 && rAbs === 0) {
        const [{ k, c }] = absT; const rr = evalAst(kVal(termsR)) / k.v;
        if (rr < 0) ans = "\\text{Yechim yo'q (masofa manfiy emas)}";
        else { title = 'Aylana'; ans = `\\text{Aylana}: \\; |z - ${cP(c)}| = ${niceNum(+rr.toFixed(6))}`.replace('z - 0|', 'z|').replace('- -', '+ '); props.push({ label: 'Markaz', tex: `${cP(c)} \\;(${valTex(c[0])};\\,${valTex(c[1])})` }, { label: 'Radius', tex: niceNum(+rr.toFixed(6)) }); s.push(step('Aylana', `(x ${c[0].sign() > 0 ? '-' : '+'} ${valTex(c[0].abs())})^2 + (y ${c[1].sign() > 0 ? '-' : '+'} ${valTex(c[1].abs())})^2 = ${niceNum(+(rr * rr).toFixed(6))}`, `${cP(c)} nuqtadan masofasi ${niceNum(+rr.toFixed(6))} ga teng nuqtalar — aylana.`)); extraPts = [{ x: c[0].v, y: c[1].v, label: 'markaz' }]; }
      } else if (absT.length === 2 && lAbs === 1 && rAbs === 1 && cst(termsL).length === 0 && cst(termsR).length === 0 && absT[0].k.eq(absT[1].k)) {
        const [p1, p2] = absT.map((t) => t.c); title = "To'g'ri chiziq";
        const mx = p1[0].add(p2[0]).div(2), my = p1[1].add(p2[1]).div(2); const dx = p2[0].sub(p1[0]), dy = p2[1].sub(p1[1]);
        // butun koeffitsiyentli, bosh koeffitsiyenti musbat ko'rinish: A x + B y = C
        let A = dx, B = dy, C = dx.mul(mx).add(dy.mul(my)); const Lc = [A, B, C].reduce((l, q) => (l * q.d) / gcdN(l, q.d), 1); A = A.mul(Lc); B = B.mul(Lc); C = C.mul(Lc);
        if (A.sign() < 0 || (A.isZero() && B.sign() < 0)) { A = A.neg(); B = B.neg(); C = C.neg(); }
        const lineT = `${A.isZero() ? '' : `${A.isOne() ? '' : valTex(A)}x`}${B.isZero() ? '' : `${A.isZero() ? '' : B.sign() < 0 ? ' - ' : ' + '}${B.abs().isOne() ? '' : valTex(A.isZero() ? B : B.abs())}y`} = ${valTex(C)}`;
        ans = `\\text{To'g'ri chiziq}: \\; ${lineT}`; props.push({ label: 'Teng uzoq nuqtalar', tex: `${cP(p1)} \\text{ va } ${cP(p2)}` });
        s.push(step("Ikki nuqtadan teng uzoqlik", lineT, "Kesma o'rtasidan o'tuvchi perpendikulyar (o'rta perpendikulyar)."));
        extraPts = [{ x: p1[0].v, y: p1[1].v, label: 'A' }, { x: p2[0].v, y: p2[1].v, label: 'B' }];
      } else if (absT.length === 2 && lAbs === 2 && rAbs === 0 && absT[0].k.isOne() && absT[1].k.isOne()) {
        const [p1, p2] = absT.map((t) => t.c); const S = evalAst(kVal(termsR)); const d = Math.hypot(p1[0].v - p2[0].v, p1[1].v - p2[1].v);
        extraPts = [{ x: p1[0].v, y: p1[1].v, label: 'F₁' }, { x: p2[0].v, y: p2[1].v, label: 'F₂' }];
        const dx = p1[0].sub(p2[0]), dy = p1[1].sub(p2[1]); const d2 = dx.mul(dx).add(dy.mul(dy)); const dS = Surd.from(0, 1, d2); const cS = Surd.from(0, new Q(1, 2), d2);
        const wrapC = (c) => (/[+-]/.test(cP(c).slice(1)) ? `(${cP(c)})` : cP(c));
        s.push(step('Fokuslar orasidagi masofa', `|F_1F_2| = |${wrapC(p1)} - ${wrapC(p2)}| = \\sqrt{${valTex(dx)}^2 + ${dy.sign() < 0 ? `(${valTex(dy)})` : valTex(dy)}^2} = ${dS ? dS.tex() : niceNum(+d.toFixed(6))}`, 'Ikki kompleks son orasidagi masofa — ayirmasining moduli.'));
        if (S < d - 1e-12) { ans = "\\text{Yechim yo'q: masofalar yig'indisi fokuslar orasidagi masofadan kichik bo'lolmaydi}"; title = "Yechim yo'q"; }
        else if (Math.abs(S - d) < 1e-12) { ans = `\\text{${cP(p1)} va ${cP(p2)} ni tutashtiruvchi kesma}`; title = 'Kesma'; s.push(step('Kesma', `${niceNum(S)} = |F_1F_2|`, "Yig'indi fokuslar orasidagi masofaga teng bo'lsa, nuqtalar kesmada yotadi.")); }
        else {
          title = 'Ellips'; const a = S / 2, c = d / 2, b = Math.sqrt(a * a - c * c);
          const bExact = Surd.from(0, 1, new Q(1, 1).mul(Q.dec(String(+(a * a - c * c).toFixed(10))))) ;
          ans = `\\text{Ellips}: \\; F_1 = ${cP(p1)},\\; F_2 = ${cP(p2)},\\; 2a = ${niceNum(S)}`; props.push({ label: 'Markaz', tex: ptl((p1[0].v + p2[0].v) / 2, (p1[1].v + p2[1].v) / 2) }, { label: 'Katta yarim o\'q', tex: `a = ${niceNum(a)}` }, { label: 'Kichik yarim o\'q', tex: `b = ${bExact ? bExact.tex() : niceNum(+b.toFixed(4))}` }, { label: 'Tenglama', tex: `${tex(real, { var: 'x' })} = ${tex(realR)}` });
          s.push(step("Ikki nuqtagacha masofalar yig'indisi o'zgarmas — ellips", `|z - ${wrapC(p1)}| + |z - ${wrapC(p2)}| = ${niceNum(S)} = 2a`, "Ellips — ikki fokusgacha masofalar yig'indisi o'zgarmas bo'lgan nuqtalar to'plami."));
          s.push(step('Yarim o\'qlar', `a = ${niceNum(a)}, \\quad c = \\frac{|F_1F_2|}{2} = ${cS ? cS.tex() : niceNum(+c.toFixed(6))}, \\quad b = \\sqrt{a^2 - c^2} = ${bExact ? bExact.tex() : niceNum(+b.toFixed(6))} \\approx ${niceNum(+b.toFixed(4))}`, `Markazi — fokuslar o'rtasi: ${ptl((p1[0].v + p2[0].v) / 2, (p1[1].v + p2[1].v) / 2)}.`));
        }
      }
    }
    if (!ans) ans = `\\text{Tekislikdagi chiziq: } ${tex(real, { var: 'x' })} = ${tex(realR, { var: 'x' })}`;
    const xs = extraPts.map((p) => p.x), ys = extraPts.map((p) => p.y);
    const g = argand([], 'Kompleks tekislikda tenglamani qanoatlantiruvchi barcha z nuqtalar.', { exprs: [{ src: curveSrc, col: COL.a, label: title }], extraPts, span: 6 + (xs.length ? Math.max(...xs.map(Math.abs), ...ys.map(Math.abs)) * 2 : 0), cx: xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0, cy: ys.length ? (Math.min(...ys) + Math.max(...ys)) / 2 : 0 });
    return { ok: true, kind: 'complex-locus', title, input: `${tex(L)} = ${tex(R)}`, answer: { tex: ans }, methods: [{ name: 'Geometrik talqin', steps: s }], check: null, forms: [], props, graphs: [g] };
  }
  // ko'phad tenglama z bo'yicha (koeffitsiyentlar kompleks bo'lishi mumkin): darajasi ≤ 2
  const D = simplify(add(L, mul(num(-1), R)));
  const hasI = has(D, (n) => n.t === 'v' && n.n === 'i');
  const rz = hasI ? null : toRat(D, 'z');
  if (!hasI && (!rz || !rz.D.isConst() || rz.N.deg > 2 || rz.N.deg < 1)) return null;
  const coef = (k) => [rz.N.coef(k), Q.of(0)];
  if (hasI || rz.N.deg === 1) {
    // Re = 0, Im = 0 sistemasi
    const ri = reIm(subst(D, 'z', add(V('x'), mul(V('y'), V('i')))));
    if (!ri) return null;
    s.push(step("Haqiqiy va mavhum qismlarni ajratamiz", `\\begin{cases} ${tex(ri[0], { var: 'x' })} = 0 \\\\ ${tex(ri[1], { var: 'x' })} = 0 \\end{cases}`, 'Kompleks son nolga teng bo\'lishi uchun ikkala qismi ham nol bo\'lishi kerak.'));
    return { system: [ri[0], ri[1]], steps: s };
  }
  // haqiqiy koeffitsiyentli kvadrat: kompleks ildizlar
  const a = coef(2)[0], b = coef(1)[0], c = coef(0)[0]; const Dd = b.mul(b).sub(a.mul(c).mul(4));
  s.push(step('Diskriminant', `D = b^2 - 4ac = ${valTex(Dd)}`));
  const p = b.neg().div(a.mul(2));
  let roots;
  if (Dd.sign() >= 0) { const r1 = Surd.from(p, new Q(1).div(a.mul(2)), Dd), r2 = Surd.from(p, new Q(-1).div(a.mul(2)), Dd); roots = [r1.tex(), r2.tex()]; s.push(step('Ildizlar (haqiqiy)', `z_{1,2} = ${roots.join(',\\; ')}`)); }
  else {
    const im = Surd.from(0, new Q(1).div(a.mul(2)).abs(), Dd.neg()); const imT = im.tex();
    roots = [`${valTex(p)} - ${imT === '1' ? '' : imT}i`.replace(/^0 - /, '-'), `${valTex(p)} + ${imT === '1' ? '' : imT}i`.replace(/^0 \+ /, '')];
    s.push(step('D < 0: kompleks ildizlar', `z_{1,2} = \\frac{-b \\pm i\\sqrt{|D|}}{2a} = ${roots.join(',\\; ')}`, '√(−k) = i√k. Haqiqiy koeffitsiyentli tenglamaning kompleks ildizlari qo\'shma juft bo\'ladi.'));
  }
  const pts = Dd.sign() >= 0 ? [] : [{ x: p.v, y: -Math.sqrt(-Dd.v) / Math.abs(2 * a.v), label: 'z₁' }, { x: p.v, y: Math.sqrt(-Dd.v) / Math.abs(2 * a.v), label: 'z₂' }];
  return { ok: true, kind: 'complex-eq', title: 'Kvadrat tenglama (kompleks)', input: `${tex(L)} = ${tex(R)}`, answer: { tex: roots.map((r, i) => `z_${i + 1} = ${r}`).join(',\\quad ') }, methods: [{ name: 'Diskriminant', steps: s }], check: null, forms: [], props: [], graphs: pts.length ? [argand(pts, 'Ildizlar kompleks tekislikda: haqiqiy o\'qqa nisbatan simmetrik (qo\'shma juft).')] : [] };
}
export const usesComplex = (vs, isEq) => vs.includes('i') && (vs.includes('z') || (!isEq && vs.every((v) => v === 'i')));
export { varsOf };

function gcdN(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
