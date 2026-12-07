// Funksiya tahlili: turi, aniqlanish va qiymatlar sohasi, nollar, Oy bilan kesishish, uchi, asimptotalar,
// o'sish/kamayish, ekstremumlar, shakllar (standart / uchli / ko'paytuvchili), qiymatlar jadvali, grafik.
import { Q, Surd } from './q.mjs';
import { num, V, simplify, tex, plain, evalAst, dependsOn, has, add, mul, pow } from './ast.mjs';
import { Poly, toRat, toPoly, realRoots, pgcd } from './poly.mjs';
import { step, valTex, valNum, approxTex, niceNum, fitBounds, COL } from './util.mjs';
import { P, realRootsExact, numericRoots } from './eq.mjs';
import { solveExpr } from './expr.mjs';

let SOLVE = null; export const setSolver = (f) => { SOLVE = f; };
const ptT = (x, y) => `\\left(${x};\\ ${y}\\right)`;
const dedupe = (a) => a.filter((v, i) => a.findIndex((w) => Math.abs(valNum(w) - valNum(v)) < 1e-9) === i).sort((a1, b1) => valNum(a1) - valNum(b1));

export function analyzeFunction(e0, x, opt = {}) {
  const e = simplify(e0); const name = opt.name || 'f(x)'; const fx = name === 'y' ? 'y' : `f(${x})`;
  const f = (t) => evalAst(e, { [x]: t });
  const r = toRat(e, x); const props = []; const s = []; const gpts = []; const extra = []; const lines = [];
  let kind = 'other', title = 'Funksiya', yr = null, zeros = [], formsT = [];
  const add2 = (label, t) => props.push({ label, tex: t });
  const yi = f(0);
  const rawDen = []; { const walk = (n) => { if (n.t === 'pow' && n.e.t === 'num' && n.e.q.sign() < 0 && dependsOn(n.b, x)) rawDen.push(n.b); if (n.t === 'add' || n.t === 'mul') n.a.forEach(walk); if (n.t === 'pow') walk(n.b); }; walk(e0); }
  if (r && r.D.isConst() && !rawDen.length) {
    const p = r.N.scale(r.D.c[0].inv()); const d = p.deg;
    if (d <= 0) { kind = 'const'; title = "O'zgarmas funksiya"; add2('Qiymat', `${fx} = ${valTex(p.coef(0))}`); s.push(step("O'zgarmas funksiya", `${fx} = ${valTex(p.coef(0))}`, "Grafik — Ox o'qiga parallel to'g'ri chiziq.")); }
    else if (d === 1) {
      kind = 'linear'; title = 'Chiziqli funksiya'; const m = p.coef(1), b = p.coef(0);
      s.push(step('Burchak koeffitsiyenti (qiyalik)', `m = ${valTex(m)}`, `${x} 1 ga oshganda ${fx} ${valTex(m.abs())} ga ${m.sign() > 0 ? 'oshadi' : 'kamayadi'}.`));
      s.push(step('Oy bilan kesishish', `${x} = 0 \\Rightarrow ${fx} = ${valTex(b)} \\;\\Rightarrow\\; ${ptT('0', valTex(b))}`));
      const z = b.neg().div(m); zeros = [z];
      s.push(step('Ox bilan kesishish (nol)', `${P(p, x)} = 0 \\Rightarrow ${x} = ${valTex(z)}`));
      add2('Qiyalik', `m = ${valTex(m)}`); add2('Oy kesishmasi', ptT('0', valTex(b))); add2('Nol', `${x} = ${valTex(z)}`);
      add2("O'sish", m.sign() > 0 ? "o'suvchi" : 'kamayuvchi'); add2('Aniqlanish / qiymatlar sohasi', '\\mathbb{R}');
      formsT.push(['Qiyalik ko\'rinishi', `y = ${P(p, x)}`]);
      if (!b.isZero() && !z.isZero()) formsT.push(["Kesmalar ko'rinishi", `\\frac{${x}}{${valTex(z)}} + \\frac{y}{${valTex(b)}} = 1`]);
      formsT.push(['Standart ko\'rinish', standardLinTex(m, b, x)]);
      gpts.push({ x: 0, y: b.v, label: 'Oy' }); if (!z.isZero()) gpts.push({ x: z.v, y: 0 });
    } else if (d === 2) {
      kind = 'quad'; title = 'Kvadrat funksiya (parabola)'; const a = p.coef(2), b = p.coef(1), c = p.coef(0);
      const h = b.neg().div(a.mul(2)), k = p.evalQ(h);
      s.push(step('Koeffitsiyentlar', `a = ${valTex(a)}, \\; b = ${valTex(b)}, \\; c = ${valTex(c)}`, a.sign() > 0 ? 'a > 0: shoxlari yuqoriga.' : 'a < 0: shoxlari pastga.'));
      s.push(step('Uchining abssissasi', `${x}_0 = -\\frac{b}{2a} = -\\frac{${valTex(b)}}{2\\cdot ${a.sign() < 0 ? `(${valTex(a)})` : valTex(a)}} = ${valTex(h)}`));
      s.push(step('Uchining ordinatasi', `y_0 = ${fx.replace(x, valTex(h))} = ${valTex(k)} \\;\\Rightarrow\\; \\text{uchi } ${ptT(valTex(h), valTex(k))}`));
      s.push(step('Simmetriya o\'qi', `${x} = ${valTex(h)}`));
      const D = b.mul(b).sub(a.mul(c).mul(4));
      if (D.sign() >= 0) { const z = SOLVE ? SOLVE(e, num(0), x).roots || [] : realRootsExact(p); zeros = z; s.push(step('Nollar (Ox bilan kesishish)', `D = ${valTex(D)} \\Rightarrow ${zeros.map((v, i) => `${x}_${i + 1} = ${valTex(v)}`).join(', \\; ')}`)); }
      else s.push(step('Nollar', `D = ${valTex(D)} < 0`, "Parabola Ox o'qini kesmaydi."));
      s.push(step('Oy bilan kesishish', `${ptT('0', valTex(c))}`));
      s.push(step('Qiymatlar sohasi', a.sign() > 0 ? `y \\ge ${valTex(k)}` : `y \\le ${valTex(k)}`, `Uchi — ${a.sign() > 0 ? 'eng kichik' : 'eng katta'} qiymat.`));
      add2('Uchi', ptT(valTex(h), valTex(k))); add2("Simmetriya o'qi", `${x} = ${valTex(h)}`); add2('Shoxlari', a.sign() > 0 ? 'yuqoriga' : 'pastga');
      add2('Nollar', zeros.length ? zeros.map(valTex).join(', ') : "yo'q"); add2('Oy kesishmasi', ptT('0', valTex(c)));
      add2(a.sign() > 0 ? 'Eng kichik qiymat' : 'Eng katta qiymat', `${valTex(k)} \\;(${x} = ${valTex(h)})`);
      add2('Qiymatlar sohasi', a.sign() > 0 ? `[${valTex(k)};\\ +\\infty)` : `(-\\infty;\\ ${valTex(k)}]`);
      add2("O'sish / kamayish", a.sign() > 0 ? `(-\\infty;\\ ${valTex(h)}] \\text{ da kamayadi, } [${valTex(h)};\\ +\\infty) \\text{ da o'sadi}` : `(-\\infty;\\ ${valTex(h)}] \\text{ da o'sadi, } [${valTex(h)};\\ +\\infty) \\text{ da kamayadi}`);
      formsT.push(['Standart', `${fx} = ${P(p, x)}`]);
      formsT.push(['Uchli (cho\'qqi)', `${fx} = ${a.isOne() ? '' : a.eq(-1) ? '-' : valTex(a)}\\left(${x}${h.sign() > 0 ? '-' : '+'}${valTex(h.abs())}\\right)^2${k.isZero() ? '' : (k.sign() > 0 ? '+' : '') + valTex(k)}`.replace(`\\left(${x}+0\\right)`, x)]);
      if (zeros.length === 2 && zeros.every((z) => z instanceof Surd ? z.isRational() : true)) formsT.push(["Ko'paytuvchili", `${fx} = ${a.isOne() ? '' : a.eq(-1) ? '-' : valTex(a)}${zeros.map((z) => `\\left(${x}${valNum(z) > 0 ? '-' : '+'}${valTex(z instanceof Surd ? z.a.abs() : Q.of(z).abs())}\\right)`).join('')}`]);
      else if (zeros.length === 1) formsT.push(["Ko'paytuvchili", `${fx} = ${a.isOne() ? '' : valTex(a)}\\left(${x}${valNum(zeros[0]) > 0 ? '-' : '+'}${valTex(Math.abs(valNum(zeros[0])))}\\right)^2`]);
      gpts.push(...zeros.map((z) => ({ x: valNum(z), y: 0 }))); extra.push({ x: h.v, y: k.v, label: 'uchi' }); if (!h.isZero()) gpts.push({ x: 0, y: c.v });
      lines.push({ src: `x=${plainQ(h)}`, col: COL.e, dash: true, label: `${x} = ${valTex(h)}` });
    } else {
      kind = 'poly'; title = `${d}-darajali ko'phad`;
      zeros = SOLVE ? (SOLVE(e, num(0), x).roots || []) : realRootsExact(p);
      s.push(step('Nollar', zeros.length ? zeros.map((v) => `${x} = ${valTex(v)}`).join(', \\; ') : "\\text{haqiqiy nol yo'q}", `$${P(p, x)} = 0$ tenglamasi yechildi.`));
      const dp = p.deriv(); const crit = realRoots(dp);
      s.push(step('Hosila (o\'sish tezligi)', `${fx}' = ${P(dp, x)}`, "Hosila nolga teng nuqtalarda funksiya o'sishdan kamayishga (yoki aksincha) o'tadi."));
      const ext = crit.map((cx) => { const left = dp.eval(cx - 1e-4), right = dp.eval(cx + 1e-4); return { x: cx, y: p.eval(cx), t: left > 0 && right < 0 ? 'max' : left < 0 && right > 0 ? 'min' : '' }; }).filter((q) => q.t);
      if (ext.length) s.push(step('Lokal ekstremumlar', ext.map((q) => `\\text{${q.t === 'max' ? 'maks' : 'min'}}: ${ptT(approxTex(q.x), approxTex(q.y))}`).join(', \\; ')));
      const lc = p.lc.sign(); const even = d % 2 === 0;
      s.push(step('Chekka xatti-harakat', `${x} \\to +\\infty: ${fx} \\to ${lc > 0 ? '+' : '-'}\\infty; \\quad ${x} \\to -\\infty: ${fx} \\to ${(lc > 0) === even ? '+' : '-'}\\infty`, `Bosh had ${valTex(p.lc)}${x}^${d} hal qiladi.`));
      add2('Nollar', zeros.length ? zeros.map(valTex).join(', ') : "yo'q"); add2('Oy kesishmasi', ptT('0', valTex(p.coef(0))));
      ext.forEach((q) => add2(q.t === 'max' ? 'Lokal maksimum' : 'Lokal minimum', ptT(approxTex(q.x), approxTex(q.y))));
      gpts.push(...zeros.map((z) => ({ x: valNum(z), y: 0 }))); ext.forEach((q) => extra.push({ x: q.x, y: q.y, label: q.t === 'max' ? 'maks' : 'min' }));
      formsT.push(['Standart', `${fx} = ${P(p, x)}`]);
      const fac = solveExpr(e, 'factor'); if (fac.ok && fac.answer.tex !== P(p, x)) formsT.push(["Ko'paytuvchili", `${fx} = ${fac.answer.tex}`]);
    }
  } else if (r) {
    kind = 'rational'; title = 'Ratsional funksiya';
    const zD = realRootsExact(r.D), zN = realRootsExact(r.N);
    // teshiklar: dastlabki ifodada maxrajni nolga aylantiradigan, lekin qisqarib ketgan nuqtalar
    const rawD = []; const walk = (n) => { if (n.t === 'pow' && n.e.t === 'num' && n.e.q.sign() < 0) { const b = toPoly(n.b, x); if (b) rawD.push(...realRootsExact(b)); } if (n.t === 'add' || n.t === 'mul') n.a.forEach(walk); }; walk(e0);
    const holes = dedupe(rawD).filter((h) => !zD.some((z) => Math.abs(valNum(z) - valNum(h)) < 1e-9));
    const excl = dedupe([...zD, ...holes]);
    s.push(step('Aniqlanish sohasi', `${x} \\ne ${excl.map(valTex).join(',\\; ')}`, "Maxraj nolga teng bo'lmasligi kerak."));
    if (r.D.isConst()) s.push(step('Qisqartiramiz', `${fx} = ${P(r.N.scale(r.D.c[0].inv()), x)}, \\quad ${x} \\ne ${holes.map(valTex).join(',\\; ')}`, "Surat va maxrajdagi umumiy ko'paytuvchi qisqaradi; grafik to'g'ri chiziq/parabola, lekin teshigi bor."));
    if (zD.length) s.push(step('Vertikal asimptota', zD.map((z) => `${x} = ${valTex(z)}`).join(', \\; '), 'Qisqargandan keyin ham maxrajni nolga aylantiradigan nuqtalar.'));
    holes.forEach((h) => { const yv = r.N.eval(valNum(h)) / r.D.eval(valNum(h)); s.push(step("Teshik (bo'sh nuqta)", ptT(valTex(h), approxTex(yv)), "Bu nuqtada surat va maxrajdagi umumiy ko'paytuvchi qisqargan: grafikda bo'sh doira.")); extra.push({ x: valNum(h), y: yv, label: 'teshik', hollow: true }); });
    const dn = r.N.deg, dd = r.D.isConst() ? -1 : r.D.deg; let ha = null;
    if (dd >= 1 && dn < dd) ha = Q.of(0); else if (dd >= 1 && dn === dd) ha = r.N.lc.div(r.D.lc);
    if (ha) { s.push(step('Gorizontal asimptota', `y = ${valTex(ha)}`, dn < dd ? 'Surat darajasi maxrajnikidan kichik.' : 'Darajalar teng: bosh koeffitsiyentlar nisbati.')); lines.push({ src: `y=${plainQ(ha)}`, col: COL.e, dash: true, label: `y = ${valTex(ha)}` }); add2('Gorizontal asimptota', `y = ${valTex(ha)}`); }
    else if (dd >= 1 && dn === dd + 1) { const [q] = r.N.divmod(r.D); s.push(step("Og'ma asimptota", `y = ${P(q, x)}`, "Surat darajasi maxrajnikidan bitta katta: bo'lishdagi butun qism.")); lines.push({ src: `y=${plain(q.toAst('x'))}`, col: COL.e, dash: true, label: `y = ${P(q, x)}` }); add2("Og'ma asimptota", `y = ${P(q, x)}`); }
    zeros = zN.filter((z) => !excl.some((h) => Math.abs(valNum(h) - valNum(z)) < 1e-9));
    s.push(step('Nollar', zeros.length ? zeros.map((v) => `${x} = ${valTex(v)}`).join(', \\; ') : "\\text{yo'q}", 'Surat nolga teng (aniqlanish sohasida).'));
    if (isFinite(yi)) s.push(step('Oy bilan kesishish', ptT('0', approxTex(yi))));
    add2('Aniqlanish sohasi', `${x} \\ne ${excl.map(valTex).join(',\\; ')}`); if (zD.length) add2('Vertikal asimptota', zD.map((z) => `${x} = ${valTex(z)}`).join(', '));
    add2('Nollar', zeros.length ? zeros.map(valTex).join(', ') : "yo'q");
    zD.forEach((z) => lines.push({ src: `x=${plainNum(valNum(z))}`, col: COL.e, dash: true, label: `${x} = ${valTex(z)}` }));
    gpts.push(...zeros.map((z) => ({ x: valNum(z), y: 0 })));
    formsT.push(['Qisqartirilgan', r.D.isConst() ? `${fx} = ${P(r.N.scale(r.D.c[0].inv()), x)}, \\; ${x} \\ne ${excl.map(valTex).join(',\\; ')}` : `${fx} = \\frac{${P(r.N, x)}}{${P(r.D, x)}}`]);
  } else if (has(e, (n) => n.t === 'pow' && dependsOn(n.e, x) && !dependsOn(n.b, x))) {
    kind = 'exp'; title = "Ko'rsatkichli funksiya";
    // a·b^(kx+m) + c ko'rinishi
    const terms = e.t === 'add' ? e.a : [e]; const ct = terms.filter((t) => !dependsOn(t, x)); const c = ct.length ? evalAst(add(...ct, num(0))) : 0;
    const et = terms.find((t) => dependsOn(t, x)); const pw = et.t === 'pow' ? et : et.t === 'mul' ? et.a.find((q) => q.t === 'pow') : null;
    const bse = pw ? evalAst(pw.b) : NaN; const kexp = pw ? (toPoly(pw.e, x)?.coef(1)?.v ?? 1) : 1; const a0 = f(0) - c;
    const grow = (bse ** kexp > 1) === (a0 > 0);
    s.push(step('Asos', `b = ${niceNum(bse)}`, bse ** kexp > 1 ? `Asos 1 dan katta: ${a0 > 0 ? "o'sish" : 'kamayish'} (eksponensial).` : `Asos 0 va 1 orasida: ${a0 > 0 ? 'kamayish (so\'nish)' : "o'sish"}.`));
    s.push(step('Boshlang\'ich qiymat (Oy)', `${fx.replace(x, '0')} = ${niceNum(yi)}`));
    s.push(step('Gorizontal asimptota', `y = ${niceNum(c)}`, `${x} → ${grow ? '−' : '+'}∞ da grafik shu chiziqqa yaqinlashadi.`));
    s.push(step('Qiymatlar sohasi', a0 > 0 ? `y > ${niceNum(c)}` : `y < ${niceNum(c)}`));
    if (bse > 0 && Math.abs(kexp) > 0) { const pct = (Math.pow(bse, kexp) - 1) * 100; s.push(step(`${x} 1 ga oshganda`, `\\times ${niceNum(+Math.pow(bse, kexp).toFixed(6))} \\;\\; (${pct >= 0 ? '+' : ''}${niceNum(+pct.toFixed(3))}\\%)`, "Har qadamda bir xil songa ko'paytiriladi — foiz o'sish/kamayish.")); add2('Har qadamda', `${pct >= 0 ? '+' : ''}${niceNum(+pct.toFixed(3))}\\%`); }
    add2("Oy (boshlang'ich qiymat)", ptT('0', niceNum(yi))); add2('Asimptota', `y = ${niceNum(c)}`); add2('Turi', grow ? "o'sish" : 'kamayish');
    lines.push({ src: `y=${plainNum(c)}`, col: COL.e, dash: true, label: `y = ${niceNum(c)}` }); gpts.push({ x: 0, y: yi });
    zeros = numericRoots(f).map((v) => new Q(v, 1, true)); if (zeros.length) add2('Nol', zeros.map(approxTex).join(', '));
    gpts.push(...zeros.map((z) => ({ x: valNum(z), y: 0 })));
  } else {
    const isAbs = e.t === 'fn' && e.f === 'abs' || has(e, (n) => n.t === 'fn' && n.f === 'abs');
    const isRad = has(e, (n) => n.t === 'fn' && n.f === 'sqrt');
    kind = isAbs ? 'abs' : isRad ? 'sqrt' : 'other'; title = isAbs ? 'Modulli funksiya' : isRad ? 'Ildizli funksiya' : 'Funksiya';
    if (isRad) {
      const inner = []; const walk = (n) => { if (n.t === 'fn' && n.f === 'sqrt') inner.push(n.a); if (n.t === 'add' || n.t === 'mul') n.a.forEach(walk); if (n.t === 'pow') walk(n.b); }; walk(e);
      inner.forEach((A) => { const p = toPoly(A, x); if (p && p.deg === 1) { const b = p.coef(0).neg().div(p.coef(1)); s.push(step('Aniqlanish sohasi', `${tex(A, { var: x })} \\ge 0 \\Rightarrow ${x} ${p.coef(1).sign() > 0 ? '\\ge' : '\\le'} ${valTex(b)}`, 'Ildiz ostidagi ifoda manfiy bo\'lmasligi kerak.')); add2('Aniqlanish sohasi', `${x} ${p.coef(1).sign() > 0 ? '\\ge' : '\\le'} ${valTex(b)}`); extra.push({ x: b.v, y: f(b.v), label: 'boshi' }); } });
    }
    if (isAbs && e.t !== 'fn') {
      // a|x−h| + k
      const cand = []; const walk = (n) => { if (n.t === 'fn' && n.f === 'abs') { const p = toPoly(n.a, x); if (p && p.deg === 1) cand.push(p.coef(0).neg().div(p.coef(1))); } if (n.t === 'add' || n.t === 'mul') n.a.forEach(walk); }; walk(e);
      cand.forEach((h) => { const k = f(h.v); s.push(step("Burchak nuqtasi (uchi)", ptT(valTex(h), approxTex(k)), "Modul ichidagi ifoda nolga teng bo'lgan nuqtada grafik sinadi.")); add2('Uchi', ptT(valTex(h), approxTex(k))); extra.push({ x: h.v, y: k, label: 'uchi' }); });
    } else if (isAbs) {
      const p = toPoly(e.a, x); if (p && p.deg === 1) { const h = p.coef(0).neg().div(p.coef(1)); s.push(step('Uchi', ptT(valTex(h), '0'))); add2('Uchi', ptT(valTex(h), '0')); extra.push({ x: h.v, y: 0, label: 'uchi' }); }
    }
    zeros = SOLVE ? (SOLVE(e, num(0), x).roots || []) : numericRoots(f).map((v) => new Q(v, 1, true));
    s.push(step('Nollar', zeros.length ? zeros.map((v) => `${x} = ${valTex(v)}`).join(', \\; ') : "\\text{yo'q}"));
    if (isFinite(yi)) { s.push(step('Oy bilan kesishish', ptT('0', approxTex(yi)))); add2('Oy kesishmasi', ptT('0', approxTex(yi))); }
    add2('Nollar', zeros.length ? zeros.map(valTex).join(', ') : "yo'q");
    gpts.push(...zeros.map((z) => ({ x: valNum(z), y: 0 })));
  }
  if (isFinite(yi) && !gpts.some((q) => q.x === 0) && !extra.some((q) => q.x === 0)) gpts.push({ x: 0, y: yi });
  // qiymatlar jadvali
  const cx = extra.length ? Math.round(extra[0].x) : 0; const xsT = [-2, -1, 0, 1, 2].map((d0) => cx + d0);
  const tab = `\\begin{array}{c|${'c'.repeat(xsT.length)}} ${x} & ${xsT.join(' & ')} \\\\ \\hline ${fx} & ${xsT.map((t) => { const v = f(t); return isFinite(v) ? approxTex(v) : '—'; }).join(' & ')} \\end{array}`;
  const methods = [{ name: 'Xossalarni topish', steps: s }, { name: 'Qiymatlar jadvali', steps: [step('Bir nechta nuqtani hisoblaymiz', tab, "Nuqtalarni koordinata tekisligiga qo'yib tutashtirsak, grafik hosil bo'ladi.")] }];
  if (opt.withExpr) { const ex = solveExpr(e0); if (ex.ok) ex.methods.forEach((m) => { if (m.steps.length && m.name !== 'Soddalashtirish') methods.push(m); }); }
  if (formsT.length) methods.push({ name: "Ko'rinishlari", steps: formsT.map(([l, t]) => step(l, t)) });
  const xs = [...gpts.map((q) => q.x), ...extra.map((q) => q.x)];
  const b = fitBounds(xs.length ? xs : [0], [f], { ys: [...gpts.map((q) => q.y), ...extra.map((q) => q.y)].filter(isFinite), minSpan: kind === 'exp' ? 8 : 6 });
  const graph = { kind: 'plot', exprs: [{ src: `y=${plain(e).replace(new RegExp(`\\b${x}\\b`, 'g'), 'x')}`, col: COL.a, label: `${fx} = ${tex(e, { var: x })}` }, ...lines], points: gpts.filter((q) => isFinite(q.y)), extra, bounds: b, caption: captionFor(kind) };
  const headTex = `${fx} = ${tex(e, { var: x })}`;
  return { ok: true, kind: 'function', fkind: kind, title, input: headTex, variable: x, answer: { tex: headTex, sub: title }, methods, check: null, forms: [], props, graphs: [graph] };
}
const captionFor = (k) => ({ linear: "To'g'ri chiziq: Oy bilan kesishish va qiyalik ko'rsatilgan.", quad: "Parabola: uchi, simmetriya o'qi va nollar belgilangan.", poly: "Nollar va lokal ekstremumlar belgilangan.", rational: 'Uzuq chiziqlar — asimptotalar.', exp: "Uzuq chiziq — gorizontal asimptota.", abs: 'Modul grafigi uchida sinadi.', sqrt: 'Ildiz grafigi aniqlanish sohasining chegarasidan boshlanadi.' }[k] || 'Funksiya grafigi.');
const plainQ = (q) => (q.ap ? String(+q.v.toPrecision(12)) : q.d === 1 ? String(q.n) : `(${q.n}/${q.d})`);
const plainNum = (v) => String(+(+v).toPrecision(12));
function standardLinTex(m, b, x) {   // Ax + By = C, butun
  const L = [m.d, b.d].reduce((a, c) => a * c / gcdN(a, c), 1);
  let A = m.mul(L).neg(), B = Q.of(L), C = b.mul(L); if (A.sign() < 0) { A = A.neg(); B = B.neg(); C = C.neg(); }
  const g = gcdN(gcdN(Math.abs(A.n), Math.abs(B.n)), Math.abs(C.n)) || 1;
  A = A.div(g); B = B.div(g); C = C.div(g);
  return `${A.isOne() ? '' : valTex(A)}${x}${B.sign() < 0 ? '-' : '+'}${B.abs().isOne() ? '' : valTex(B.abs())}y = ${valTex(C)}`;
}
function gcdN(a, b) { while (b) [a, b] = [b, a % b]; return a; }
export { V, mul, pow, pgcd };
