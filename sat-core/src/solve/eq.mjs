// Tenglamalar (bir o'zgaruvchi): chiziqli, kvadrat (bir necha usul), yuqori daraja, ratsional, modulli, ildizli, ko'rsatkichli, raqamli.
// Har yechuvchi { roots, none, all, methods:[{name, steps}], approx } qaytaradi; tekshiruv, javob ko'rinishlari va grafik index.mjs da.
import { Q, Surd, gcd, lcm } from './q.mjs';
import { num, V, add, mul, pow, neg, sub, simplify, tex, evalAst, has, dependsOn, subst } from './ast.mjs';
import { Poly, toRat, toPoly, rationalRoots, quadRoots, realRoots } from './poly.mjs';
import { step, eqT, valTex, valNum, approxTex, niceNum } from './util.mjs';

export const P = (p, x) => tex(p.toAst(x), { var: x });
const lt = (k, s) => { k = Q.of(k); if (k.isZero()) return ''; if (!s) return valTex(k); if (k.isOne()) return s; if (k.eq(-1)) return '-' + s; return valTex(k) + s; };
// [ [k, 'x'], [k, ''] ] → "3x-2"
export function joinT(parts) {
  let s = '';
  for (const [k0, m] of parts) {
    const k = Q.of(k0); if (k.isZero()) continue;
    const t = lt(k, m); s += s && !t.startsWith('-') ? '+' + t : t;
  }
  return s || '0';
}
const dedupe = (vals) => vals.filter((v, i) => vals.findIndex((w) => Math.abs(valNum(w) - valNum(v)) < 1e-9) === i).sort((a, b) => valNum(a) - valNum(b));

/* ═════════ chiziqli ═════════ */
export function linearSteps(Lp, Rp, x) {
  const a1 = Lp.coef(1), b1 = Lp.coef(0), a2 = Rp.coef(1), b2 = Rp.coef(0); const steps = [];
  const X = x;
  if (!a2.isZero() || !b1.isZero()) {
    steps.push(step("Hadlarni o'tkazamiz", `${joinT([[a1, X], [a2.neg(), X]])} = ${joinT([[b2, ''], [b1.neg(), '']])}`, `${x} qatnashgan hadlar chapga, sonlar o'ngga o'tkaziladi; o'tgan hadning ishorasi o'zgaradi.`));
  }
  const a = a1.sub(a2), b = b2.sub(b1);
  if (!a2.isZero() && !b1.isZero() || (!a2.isZero() && !a1.isZero()) || (!b1.isZero() && !b2.isZero())) steps.push(step("O'xshash hadlarni birlashtiramiz", `${joinT([[a, X]])} = ${valTex(b)}`));
  if (a.isZero()) {
    if (b.isZero()) { steps.push(step('Natija', '0 = 0', `Tenglik ${x} ning har qanday qiymatida to'g'ri.`)); return { all: true, steps }; }
    steps.push(step('Natija', `0 = ${valTex(b)}`, "Bu tenglik hech qachon to'g'ri emas.")); return { none: true, steps };
  }
  const v = b.div(a);
  if (!a.isOne()) steps.push(step(`Ikkala tomonni ${valTex(a)} ga bo'lamiz`, `${X} = \\frac{${valTex(b)}}{${valTex(a)}} = ${valTex(v)}`));
  else if (steps.length === 0) steps.push(step('Natija', `${X} = ${valTex(v)}`));
  return { roots: [v], steps };
}

/* ═════════ kvadrat ═════════ */
function findPair(P, S) {   // m·n = P, m+n = S (butun)
  const A = Math.abs(P);
  if (P === 0) return [0, S];
  for (let i = 1; i <= Math.sqrt(A) + 1; i++) if (A % i === 0) {
    for (const [m, n] of [[i, P / i], [-i, -P / i], [P / i, i], [-P / i, -i]]) if (m + n === S && m * n === P) return [m, n];
  }
  return null;
}
const binTex = (a, b, x) => joinT([[a, x], [b, '']]);   // ax+b
const wrapP = (s) => `\\left(${s}\\right)`;
export function quadMethods(p, x) {
  // p: ax²+bx+c (Q koeffitsiyent)
  const methods = []; const [, pr] = p.primitive(); const ints = pr.isExact() && pr.c.every((q) => q.isInt() && Math.abs(q.n) < 1e7);
  const a = p.coef(2), b = p.coef(1), c = p.coef(0); const X = x;
  const std = `${P(p, x)} = 0`;
  const { D, roots } = quadRoots(a, b, c);
  // 1) qavsdan chiqarish (c = 0)
  if (c.isZero()) {
    const s = [step("Umumiy ko'paytuvchini qavsdan chiqaramiz", `${X}${wrapP(binTex(a, b, x))} = 0`)];
    s.push(step("Har bir ko'paytuvchini nolga tenglaymiz", `${X} = 0 \\quad \\text{yoki} \\quad ${binTex(a, b, x)} = 0`, "Ko'paytma nolga teng bo'lsa, ko'paytuvchilardan kamida bittasi nolga teng."));
    const r = b.neg().div(a); s.push(step('Yechimlar', `${X}_1 = 0, \\quad ${X}_2 = ${valTex(r)}`));
    methods.push({ name: "Qavsdan chiqarish", steps: s });
  }
  // 2) kvadrat ildiz olish (b = 0)
  if (b.isZero() && !c.isZero()) {
    const r = c.neg().div(a); const s = [];
    s.push(step(`$${X}^2$ ni yolg'iz qoldiramiz`, `${lt(a, X + '^2')} = ${valTex(c.neg())} \\;\\Rightarrow\\; ${X}^2 = ${valTex(r)}`));
    if (r.sign() < 0) s.push(step('Natija', `${X}^2 = ${valTex(r)} < 0`, "Kvadrat manfiy bo'lolmaydi: haqiqiy yechim yo'q."));
    else s.push(step('Ikkala tomondan kvadrat ildiz olamiz', `${X} = \\pm\\sqrt{${valTex(r)}} \\;\\Rightarrow\\; ${X} = ${roots.map(valTex).join(',\\; ')}`, "Musbat va manfiy ildizning ikkalasi ham olinadi."));
    methods.push({ name: 'Kvadrat ildiz olish', steps: s });
  }
  // 3) ko'paytuvchilarga ajratish (butun koeffitsiyentlar, ratsional ildizlar)
  if (ints && !c.isZero() && D.sign() >= 0 && roots.every((r) => r.isRational())) {
    const A = pr.coef(2).n, B = pr.coef(1).n, C = pr.coef(0).n; const s = [];
    if (!p.eq(pr)) s.push(step(`Tenglamani soddalashtiramiz`, `${P(pr, x)} = 0`, `Ikkala tomon ${valTex(p.lc.div(pr.lc))} ga bo'lindi.`));
    const pair = findPair(A * C, B);
    if (pair) {
      const [m, n] = pair;
      if (A === 1) {
        s.push(step('Ikki son izlaymiz', `${m}\\cdot ${n < 0 ? `(${n})` : n} = ${C}, \\quad ${m} ${n < 0 ? '-' : '+'} ${Math.abs(n)} = ${B}`, `Ko'paytmasi ${C} ga (ozod had), yig'indisi ${B} ga (${X} oldidagi koeffitsiyent) teng ikki son.`));
        s.push(step("Ko'paytuvchilarga ajratamiz", `${wrapP(binTex(1, m, x))}${wrapP(binTex(1, n, x))} = 0`));
      } else {
        s.push(step('ac usuli: ikki son izlaymiz', `a\\cdot c = ${A}\\cdot ${C < 0 ? `(${C})` : C} = ${A * C}; \\quad ${m} + ${n < 0 ? `(${n})` : n} = ${B}`, `Ko'paytmasi a·c ga, yig'indisi b ga teng sonlar: ${m} va ${n}.`));
        s.push(step("O'rta hadni ikkiga bo'lamiz", `${joinT([[A, X + '^2'], [m, X], [n, X], [C, '']])} = 0`));
        let g1 = gcd(A, m) || 1; if (A < 0) g1 = -g1;
        const k1 = A / g1, k2 = m / g1; let g2 = gcd(n, C) || 1; if (n / g2 !== k1) g2 = -g2;
        s.push(step('Guruhlaymiz', `${lt(g1, X)}${wrapP(binTex(k1, k2, x))} ${g2 < 0 ? '-' : '+'} ${Math.abs(g2) === 1 ? '' : Math.abs(g2)}${wrapP(binTex(k1, k2, x))} = 0`));
        s.push(step("Umumiy qavsni chiqaramiz", `${wrapP(binTex(k1, k2, x))}${wrapP(binTex(g1, g2, x))} = 0`));
      }
      s.push(step("Har bir ko'paytuvchini nolga tenglaymiz", roots.length === 1 ? `${X} = ${valTex(roots[0])}` : `${X}_1 = ${valTex(roots[0])}, \\quad ${X}_2 = ${valTex(roots[1])}`, "Ko'paytma nolga teng bo'lsa, ko'paytuvchilardan kamida bittasi nolga teng."));
      methods.push({ name: "Ko'paytuvchilarga ajratish", steps: s });
    }
  }
  // 4) diskriminant (formula) — har doim
  {
    const s = [];
    s.push(step('Koeffitsiyentlarni aniqlaymiz', `a = ${valTex(a)}, \\quad b = ${valTex(b)}, \\quad c = ${valTex(c)}`, `Standart ko'rinish: a${X}^2 + b${X} + c = 0.`));
    const par = (q) => (Q.of(q).sign() < 0 ? `\\left(${valTex(q)}\\right)` : valTex(q));
    s.push(step('Diskriminantni hisoblaymiz', `D = b^2 - 4ac = ${par(b)}^2 - 4\\cdot ${par(a)}\\cdot ${par(c)} = ${valTex(D)}`));
    if (D.sign() < 0) {
      s.push(step('D < 0', `D = ${valTex(D)} < 0`, "Diskriminant manfiy: tenglamaning haqiqiy yechimi yo'q (grafik x o'qini kesmaydi)."));
    } else if (D.isZero()) {
      s.push(step('D = 0: bitta ildiz', `${X} = -\\frac{b}{2a} = -\\frac{${valTex(b)}}{2\\cdot ${par(a)}} = ${valTex(roots[0])}`, "Diskriminant nol: ikki ildiz ustma-ust tushadi (parabola x o'qiga uchi bilan tegadi)."));
    } else {
      s.push(step('D > 0: ikkita ildiz', `${X}_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a} = \\frac{${valTex(b.neg())} \\pm \\sqrt{${valTex(D)}}}{${valTex(a.mul(2))}}`));
      s.push(step('Ildizlar', `${X}_1 = ${valTex(roots[0])}, \\quad ${X}_2 = ${valTex(roots[1])}` + (roots.some((r) => !r.isRational()) ? ` \\quad (\\approx ${roots.map(approxTex).join(';\\ ')})` : '')));
    }
    methods.push({ name: 'Diskriminant (formula)', steps: s });
  }
  // 5) to'la kvadratga keltirish
  if (!b.isZero()) {
    const s = []; const pq = b.div(a), qq = c.div(a), h = pq.div(2), k = h.mul(h).sub(qq);
    if (!a.isOne()) s.push(step(`Ikkala tomonni a = ${valTex(a)} ga bo'lamiz`, `${joinT([[1, X + '^2'], [pq, X], [qq, '']])} = 0`));
    s.push(step("Ozod hadni o'ngga o'tkazamiz", `${joinT([[1, X + '^2'], [pq, X]])} = ${valTex(qq.neg())}`));
    s.push(step(`Ikkala tomonga $\\left(${valTex(h)}\\right)^2 = ${valTex(h.mul(h))}$ ni qo'shamiz`, `${joinT([[1, X + '^2'], [pq, X], [h.mul(h), '']])} = ${valTex(k)}`, `${X} oldidagi koeffitsiyent yarmining kvadrati qo'shiladi: chap tomon to'la kvadratga aylanadi.`));
    s.push(step("To'la kvadrat ko'rinishida yozamiz", `\\left(${binTex(1, h, x)}\\right)^2 = ${valTex(k)}`));
    if (k.sign() < 0) s.push(step('Natija', `\\left(${binTex(1, h, x)}\\right)^2 = ${valTex(k)} < 0`, "Kvadrat manfiy bo'lolmaydi: haqiqiy yechim yo'q."));
    else {
      const sk = Surd.from(0, 1, k);
      s.push(step('Ikkala tomondan ildiz olamiz', `${binTex(1, h, x)} = \\pm ${sk ? sk.tex() : `\\sqrt{${valTex(k)}}`}`));
      s.push(step(`${X} ni topamiz`, `${X} = ${valTex(h.neg())} \\pm ${sk ? sk.tex() : `\\sqrt{${valTex(k)}}`} \\;\\Rightarrow\\; ${X} = ${roots.map(valTex).join(',\\; ')}`));
    }
    methods.push({ name: "To'la kvadratga keltirish", steps: s });
  }
  return { roots: D.sign() < 0 ? [] : roots, none: D.sign() < 0, methods, D };
}

/* ═════════ ko'phad tenglama (daraja ≥ 3) ═════════ */
function synth(pr, r) {   // Gorner sxemasi jadvali
  const cs = pr.c.slice().reverse(); const row = []; let acc = Q.of(0);
  cs.forEach((c) => { acc = acc.mul(r).add(c); row.push(acc); });
  const t = `\\begin{array}{c|${'c'.repeat(cs.length)}} ${valTex(r)} & ${cs.map(valTex).join(' & ')} \\\\ \\hline & ${row.map(valTex).join(' & ')} \\end{array}`;
  return t;
}
export function polyEq(p, x) {
  // p(x) = 0 ni yechadi (standart ko'rinish oldindan ko'rsatilgan)
  const d = p.deg;
  if (d === -Infinity) return { all: true, methods: [{ name: 'Natija', steps: [step('Natija', '0 = 0', `Har qanday ${x} yechim.`)] }] };
  if (d === 0) return { none: true, methods: [{ name: 'Natija', steps: [step('Natija', `${P(p, x)} = 0`, "Bu tenglik hech qachon to'g'ri emas.")] }] };
  if (d === 1) { const r = linearSteps(p, Poly.const(0), x); return { roots: r.roots, none: r.none, all: r.all, methods: [{ name: 'Chiziqli tenglama', steps: r.steps }] }; }
  if (d === 2) return quadMethods(p, x);
  const s = []; let rest = p; const found = [];
  // umumiy x^k
  let k = 0; while (rest.c[k] && rest.c[k].isZero()) k++;
  if (k > 0) {
    rest = new Poly(rest.c.slice(k));
    s.push(step("Umumiy ko'paytuvchini qavsdan chiqaramiz", `${x}${k > 1 ? `^{${k}}` : ''}\\left(${P(rest, x)}\\right) = 0`));
    s.push(step(`$${x}^{${k}} = 0$ dan`, `${x} = 0`, `Qolgan ko'paytuvchi: $${P(rest, x)} = 0$.`));
    found.push(Q.of(0));
  }
  // bikvadrat: faqat juft darajalar, daraja 4
  if (rest.deg === 4 && rest.coef(1).isZero() && rest.coef(3).isZero()) {
    const qp = new Poly([rest.coef(0), rest.coef(2), rest.coef(4)]);
    s.push(step(`Yangi o'zgaruvchi kiritamiz: $t = ${x}^2$`, `${P(qp, 't')} = 0`, 'Faqat juft darajalar qatnashgani uchun tenglama t ga nisbatan kvadrat bo\'ladi.'));
    const q = quadMethods(qp, 't'); const m = q.methods.find((mm) => mm.name !== "To'la kvadratga keltirish") || q.methods[0];
    m.steps.forEach((st) => s.push(st));
    const out = [];
    q.roots.forEach((t) => {
      const tv = valNum(t);
      if (tv < -1e-12) { s.push(step(`$${x}^2 = ${valTex(t)}$`, `${x}^2 = ${valTex(t)} < 0`, 'Yechim yo\'q (kvadrat manfiy bo\'lmaydi).')); return; }
      if (Math.abs(tv) < 1e-12) { out.push(Q.of(0)); s.push(step(`${x}^2 = 0`, `${x} = 0`)); return; }
      const tq = t instanceof Surd && t.isRational() ? t.a : null; const sr = tq ? Surd.from(0, 1, tq) : null;
      const pos = sr || new Surd(new Q(Math.sqrt(tv), 1, true)); const ng = sr ? Surd.from(0, -1, tq) : new Surd(new Q(-Math.sqrt(tv), 1, true));
      out.push(ng, pos); s.push(step(`$${x}^2 = ${valTex(t)}$`, `${x} = \\pm ${pos.tex()}`));
    });
    return { roots: dedupe(found.concat(out)), none: !found.length && !out.length, methods: [{ name: 'Bikvadrat tenglama', steps: s }] };
  }
  // ratsional ildizlar teoremasi + Gorner
  while (rest.deg > 2) {
    const { roots } = rationalRoots(rest);
    if (!roots.length) break;
    const r = roots[0]; const [, pr] = rest.primitive();
    s.push(step("Ratsional ildizni izlaymiz", `${x} = ${valTex(r)}: \\quad ${P(rest, x).replace(new RegExp(x, 'g'), `(${valTex(r)})`)} = 0`, `Ratsional ildiz bo'lishi mumkin bo'lgan sonlar ±(ozod had bo'luvchisi)/(bosh koeffitsiyent bo'luvchisi). Tekshiruvda ${valTex(r)} mos keldi.`));
    const qt = rest.divmod(new Poly([r.neg(), 1]))[0];
    s.push(step("Gorner sxemasi bilan bo'lamiz", synth(rest, r), `Natija: $${P(rest, x)} = \\left(${binTex(1, r.neg(), x)}\\right)\\left(${P(qt, x)}\\right)$`));
    found.push(r); rest = qt; void pr;
  }
  if (rest.deg === 2) {
    s.push(step('Qolgan kvadrat tenglama', `${P(rest, x)} = 0`));
    const q = quadMethods(rest, x); const m = q.methods.find((mm) => mm.name === 'Diskriminant (formula)');
    m.steps.forEach((st) => s.push(st)); found.push(...q.roots);
    return { roots: dedupe(found), none: !found.length, methods: [{ name: "Ko'paytuvchilarga ajratish", steps: s }] };
  }
  if (rest.deg === 1) { const r = rest.coef(0).neg().div(rest.coef(1)); found.push(r); s.push(step('Oxirgi chiziqli ko\'paytuvchi', `${P(rest, x)} = 0 \\Rightarrow ${x} = ${valTex(r)}`)); return { roots: dedupe(found), methods: [{ name: "Ko'paytuvchilarga ajratish", steps: s }] }; }
  // raqamli
  const nr = realRoots(rest).map((v) => new Q(v, 1, true));
  s.push(step('Taqribiy ildizlar', nr.length ? nr.map((v) => `${x} \\approx ${approxTex(v)}`).join(',\\; ') : '\\text{haqiqiy ildiz yo\'q}', `${P(rest, x)} = 0 ning ratsional ildizi yo'q; haqiqiy ildizlar grafik (son usuli) bilan aniq topildi.`));
  return { roots: dedupe(found.concat(nr)), approx: true, none: !found.length && !nr.length, methods: [{ name: "Ildizlarni topish", steps: s }] };
}

/* ═════════ standart ko'rinishga keltirish ═════════ */
export function toStandard(L, R, x) {
  const s = []; const Lr = toRat(L, x), Rr = toRat(R, x);
  if (!Lr || !Rr || !Lr.D.isConst() || !Rr.D.isConst()) return null;
  const Lp = Lr.N.scale(Lr.D.c[0].inv()), Rp = Rr.N.scale(Rr.D.c[0].inv());
  const origT = `${tex(L, { var: x })} = ${tex(R, { var: x })}`, expT = `${P(Lp, x)} = ${P(Rp, x)}`;
  if (origT !== expT) s.push(step(hasParen(L) || hasParen(R) ? 'Qavslarni ochib, soddalashtiramiz' : 'Soddalashtiramiz', expT));
  return { Lp, Rp, steps: s };
}
const hasParen = (a) => has(a, (n) => (n.t === 'mul' && n.a.some((f) => f.t === 'add')) || (n.t === 'pow' && n.b.t === 'add'));
// kasr koeffitsiyentlardan qutulish
export function clearFractions(Lp, Rp, x, steps) {
  const L = [...Lp.c, ...Rp.c].filter((q) => !q.ap).reduce((s, q) => lcm(s, q.d), 1);
  if (L > 1 && L < 1e6) { Lp = Lp.scale(L); Rp = Rp.scale(L); steps.push(step(`Kasrlardan qutulamiz: ikkala tomonni ${L} ga ko'paytiramiz`, `${P(Lp, x)} = ${P(Rp, x)}`, `${L} — barcha maxrajlarning eng kichik umumiy karralisi.`)); }
  return [Lp, Rp];
}

/* ═════════ maxsus turlar ═════════ */
const isAbs = (n) => n.t === 'fn' && n.f === 'abs';
const isRad = (x) => (n) => (n.t === 'fn' && n.f === 'sqrt' && dependsOn(n.a, x)) || (n.t === 'pow' && n.e.t === 'num' && !n.e.q.isInt() && dependsOn(n.b, x));
const isExp = (x) => (n) => n.t === 'pow' && dependsOn(n.e, x);
// k·F + c ko'rinishidagi tomondan F ni ajratish (F — bitta maxsus had)
export function isolate(L, R, pred, x) {
  L = simplify(L); R = simplify(R);
  let side = has(L, pred) ? L : R, other = side === L ? R : L;
  if (has(other, pred)) return null;
  const terms = side.t === 'add' ? side.a : [side];
  const sp = terms.filter((t) => has(t, pred)); if (sp.length !== 1) return null;
  const t = sp[0]; const rest = terms.filter((u) => u !== t);
  let k = Q.of(1), F = t;
  if (t.t === 'mul') { const f = t.a.filter((u) => has(u, pred)); if (f.length !== 1) return null; F = f[0]; const ks = t.a.filter((u) => !has(u, pred)); const kv = simplify(mul(...ks, num(1))); if (kv.t !== 'num') return null; k = kv.q; }
  if (!pred(F)) return null;
  const steps = []; let rhs = other;
  if (rest.length) { rhs = simplify(sub(rhs, add(...rest))); steps.push(step("Maxsus hadni yolg'iz qoldiramiz", `${tex(simplify(mul(num(k), F)), { var: x })} = ${tex(rhs, { var: x })}`)); }
  if (!k.isOne()) { rhs = simplify(mul(rhs, num(k.inv()))); steps.push(step(`Ikkala tomonni ${valTex(k)} ga bo'lamiz`, `${tex(F, { var: x })} = ${tex(rhs, { var: x })}`)); }
  return { F, rhs, steps };
}

export function solveAbs(L, R, x, solveSub) {
  const iso = isolate(L, R, isAbs, x); if (!iso) return null;
  const { F, rhs } = iso; const A = F.a; const s = [...iso.steps];
  if (!dependsOn(rhs, x)) {
    const b = evalAst(rhs, {});
    if (b < 0) { s.push(step('Modul manfiy bo\'lmaydi', `\\left|${tex(A, { var: x })}\\right| = ${tex(rhs)} < 0`, "Modul (masofa) hech qachon manfiy bo'lmaydi: yechim yo'q.")); return { none: true, methods: [{ name: 'Modulli tenglama', steps: s }] }; }
  } else s.push(step('Shart', `${tex(rhs, { var: x })} \\ge 0`, "Modul manfiy bo'lmagani uchun o'ng tomon ham manfiy bo'lmasligi kerak."));
  s.push(step('Ikki holatga ajratamiz', `${tex(A, { var: x })} = ${tex(rhs, { var: x })} \\quad \\text{yoki} \\quad ${tex(A, { var: x })} = -\\left(${tex(rhs, { var: x })}\\right)`, "|A| = B bo'lsa, A = B yoki A = −B."));
  let roots = [];
  [rhs, simplify(neg(rhs))].forEach((r, i) => {
    const sub1 = solveSub(A, r, x);
    s.push(step(`${i + 1}-holat`, `${tex(A, { var: x })} = ${tex(r, { var: x })}`));
    (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
    roots.push(...(sub1.roots || []));
  });
  roots = dedupe(roots);
  return { roots, candidates: roots, methods: [{ name: 'Modulli tenglama', steps: s }], needCheck: true };
}

export function solveRadical(L, R, x, solveSub) {
  const iso = isolate(L, R, isRad(x), x); if (!iso) return null;
  const { F, rhs } = iso; const A = F.t === 'fn' ? F.a : F.b; const s = [...iso.steps];
  const isSqrt = F.t === 'fn' || (F.e.q.n === 1 && F.e.q.d === 2);
  if (!isSqrt) return null;
  if (!dependsOn(rhs, x) && evalAst(rhs, {}) < 0) { s.push(step('Ildiz manfiy bo\'lmaydi', `\\sqrt{${tex(A, { var: x })}} = ${tex(rhs)} < 0`, "Arifmetik kvadrat ildiz manfiy bo'lmaydi: yechim yo'q.")); return { none: true, methods: [{ name: 'Irratsional tenglama', steps: s }] }; }
  s.push(step('Ikkala tomonni kvadratga oshiramiz', `${tex(A, { var: x })} = \\left(${tex(rhs, { var: x })}\\right)^2`, "Kvadratga oshirish begona ildiz qo'shishi mumkin, oxirida har bir ildiz tekshiriladi."));
  const sub1 = solveSub(A, simplify(pow(rhs, 2)), x);
  (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
  return { roots: sub1.roots || [], methods: [{ name: 'Irratsional tenglama', steps: s }], needCheck: true };
}

const asPow = (v, base) => { if (v <= 0 || base <= 0 || base === 1) return null; const k = Math.log(v) / Math.log(base); return Math.abs(k - Math.round(k)) < 1e-9 ? Math.round(k) : null; };
function commonBase(a, b) {   // a, b musbat butun → umumiy asos g va darajalar
  for (let g = 2; g <= Math.max(a, b); g++) { const p = asPow(a, g), q = asPow(b, g); if (p !== null && q !== null && p !== 0) return [g, p, q]; }
  return null;
}
export function solveExp(L, R, x, solveSub) {
  const pred = isExp(x);
  const iso = isolate(L, R, pred, x); if (!iso) return null;
  const { F, rhs } = iso; const s = [...iso.steps];
  if (F.b.t !== 'num' && F.b.t !== 'c') return null;
  const base = evalAst(F.b, {}), E = F.e;
  if (dependsOn(rhs, x)) {
    // b1^f = b2^g
    if (!(rhs.t === 'pow' && !dependsOn(rhs.b, x))) return null;
    const b2 = evalAst(rhs.b, {}); const cb = Number.isInteger(base) && Number.isInteger(b2) ? commonBase(base, b2) : null;
    if (!cb) return null;
    const [g, p, q] = cb; const lhsE = simplify(mul(num(p), E)), rhsE = simplify(mul(num(q), rhs.e));
    s.push(step('Bir xil asosga keltiramiz', `${g}^{${tex(lhsE, { var: x })}} = ${g}^{${tex(rhsE, { var: x })}}`, `${base} = ${g}^{${p}}, \\; ${b2} = ${g}^{${q}}`));
    s.push(step('Asoslar teng — darajalarni tenglaymiz', `${tex(lhsE, { var: x })} = ${tex(rhsE, { var: x })}`));
    const sub1 = solveSub(lhsE, rhsE, x); (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
    return { roots: sub1.roots || [], none: sub1.none, methods: [{ name: "Ko'rsatkichli tenglama", steps: s }] };
  }
  const v = evalAst(rhs, {});
  if (v <= 0) { s.push(step('Musbat asosning darajasi musbat', `${tex(F, { var: x })} = ${tex(rhs)} \\le 0`, "Musbat sonning har qanday darajasi musbat: yechim yo'q.")); return { none: true, methods: [{ name: "Ko'rsatkichli tenglama", steps: s }] }; }
  let k = asPow(v, base);
  if (k === null && Number.isInteger(base) && Number.isInteger(v)) { const cb = commonBase(base, v); if (cb) { const [g, p, q] = cb; s.push(step('Bir xil asosga keltiramiz', `${g}^{${p}\\left(${tex(E, { var: x })}\\right)} = ${g}^{${q}}`)); const lhsE = simplify(mul(num(p), E)); const sub1 = solveSub(lhsE, num(q), x); s.push(step('Darajalarni tenglaymiz', `${tex(lhsE, { var: x })} = ${q}`)); (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true })); return { roots: sub1.roots || [], methods: [{ name: "Ko'rsatkichli tenglama", steps: s }] }; } }
  if (k === null && v < 1) { const kk = asPow(1 / v, base); if (kk !== null) k = -kk; }
  if (k !== null) {
    s.push(step('O\'ng tomonni shu asosning darajasi sifatida yozamiz', `${tex(F, { var: x })} = ${tex(F.b)}^{${k}}`));
    s.push(step('Darajalarni tenglaymiz', `${tex(E, { var: x })} = ${k}`));
    const sub1 = solveSub(E, num(k), x); (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
    return { roots: sub1.roots || [], methods: [{ name: "Ko'rsatkichli tenglama", steps: s }] };
  }
  const lv = Math.log(v) / Math.log(base);
  s.push(step('Logarifm olamiz', `${tex(E, { var: x })} = \\log_{${tex(F.b)}} ${niceNum(v)} = \\frac{\\ln ${niceNum(v)}}{\\ln ${tex(F.b)}} \\approx ${niceNum(+lv.toFixed(6))}`, "O'ng tomon asosning butun darajasi emas, shuning uchun logarifm ishlatiladi."));
  const sub1 = solveSub(E, num(new Q(lv, 1, true)), x); (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
  return { roots: sub1.roots || [], approx: true, methods: [{ name: "Ko'rsatkichli tenglama", steps: s }] };
}

/* ═════════ ratsional tenglama ═════════ */
export function denomsOf(a, x, out = []) {
  if (a.t === 'pow' && a.e.t === 'num' && a.e.q.sign() < 0 && dependsOn(a.b, x)) out.push(a.b);
  if (a.t === 'add' || a.t === 'mul') a.a.forEach((y) => denomsOf(y, x, out));
  if (a.t === 'pow') { denomsOf(a.b, x, out); }
  return out;
}
export function solveRational(L, R, x) {
  const dens = [...denomsOf(L, x), ...denomsOf(R, x)]; if (!dens.length) return null;
  const s = []; const bad = [];
  dens.forEach((d) => { const p = toPoly(d, x); if (p) realRootsExact(p).forEach((r) => bad.push(r)); });
  const badU = dedupe(bad);
  if (badU.length) s.push(step('Aniqlanish sohasi', `${x} \\ne ${badU.map(valTex).join(',\\; ')}`, "Maxraj nolga teng bo'lmasligi kerak."));
  const r = toRat(sub(L, R), x); if (!r) return null;
  // umumiy maxraj
  const lcd = dens.map((d) => toPoly(d, x)).filter(Boolean).reduce((acc, p) => { const g = acc.mul(p); return g; }, Poly.const(1));
  void lcd;
  s.push(step("Hammasini bir tomonga o'tkazib, umumiy maxrajga keltiramiz", `\\frac{${P(r.N, x)}}{${P(r.D, x)}} = 0`));
  s.push(step("Kasr nolga teng — surat nolga teng", `${P(r.N, x)} = 0`, "Maxraj nolga teng bo'lmagan holda kasr faqat surati nol bo'lganda nolga teng."));
  const sub1 = polyEq(r.N, x); (sub1.methods[0]?.steps || []).forEach((st) => s.push({ ...st, sub: true }));
  const roots = (sub1.roots || []).filter((v) => !badU.some((b) => Math.abs(valNum(b) - valNum(v)) < 1e-9));
  const dropped = (sub1.roots || []).filter((v) => !roots.includes(v));
  if (dropped.length) s.push(step('Begona ildizni tashlaymiz', `${x} = ${dropped.map(valTex).join(', ')} \\notin \\text{aniqlanish sohasi}`, 'Bu qiymatda maxraj nolga aylanadi.'));
  return { roots, none: !roots.length, methods: [{ name: 'Ratsional tenglama', steps: s }], approx: sub1.approx };
}
export function realRootsExact(p) {
  if (p.deg === 1) return [p.coef(0).neg().div(p.coef(1))];
  if (p.deg === 2) return quadRoots(p.coef(2), p.coef(1), p.coef(0)).roots;
  const { roots, rest } = rationalRoots(p);
  return [...roots, ...(rest.deg >= 1 ? realRoots(rest).map((v) => new Q(v, 1, true)) : [])];
}

/* ═════════ raqamli (umumiy) ═════════ */
export function numericRoots(f, lo = -60, hi = 60) {
  const N = 4800, out = []; let px = lo, pv = f(lo);
  for (let i = 1; i <= N; i++) {
    const xx = lo + (hi - lo) * i / N, v = f(xx);
    if (isFinite(pv) && isFinite(v)) {
      if (Math.abs(v) < 1e-12) out.push(xx);
      else if (pv * v < 0 && Math.abs(pv) < 1e6 && Math.abs(v) < 1e6) { let a = px, b = xx, fa = pv; for (let k = 0; k < 100; k++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } const r = (a + b) / 2; if (Math.abs(f(r)) < 1e-6) out.push(r); }
    }
    px = xx; pv = v;
  }
  return out.filter((v, i, A) => !i || Math.abs(v - A[i - 1]) > 1e-6).map((v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : +v.toPrecision(12)));
}
export { subst };
