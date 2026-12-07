// Tengsizliklar: chiziqli (ishora almashishi), qo'sh tengsizlik, modulli, ko'phad/ratsional (oraliqlar usuli).
import { Q } from './q.mjs';
import { num, sub, simplify, tex, evalAst, has, dependsOn } from './ast.mjs';
import { Poly, toRat, toPoly } from './poly.mjs';
import { step, RT, flipRel, valTex, valNum, approxTex } from './util.mjs';
import { P, joinT, toStandard, clearFractions, realRootsExact, isolate, denomsOf, numericRoots } from './eq.mjs';

const incl = (r) => r === '<=' || r === '>=';
export const INF = Infinity;
// oraliq: {lo, hi, loIn, hiIn} (lo/hi — Q/Surd yoki ±Infinity)
export function intervalTex(I) {
  const lo = I.lo === -INF ? '-\\infty' : valTex(I.lo), hi = I.hi === INF ? '+\\infty' : valTex(I.hi);
  if (I.lo !== -INF && I.hi !== INF && valNum(I.lo) === valNum(I.hi)) return `\\{${lo}\\}`;
  return `${I.loIn ? '[' : '('}${lo};\\; ${hi}${I.hiIn ? ']' : ')'}`;
}
export function setTex(list, x) {
  if (!list.length) return '\\varnothing';
  if (list.length === 1 && list[0].lo === -INF && list[0].hi === INF) return `${x} \\in \\mathbb{R}`;
  return `${x} \\in ` + list.map(intervalTex).join(' \\cup ');
}
export function relForm(list, x) {   // x < 3 kabi o'qilishi oson ko'rinish
  if (list.length === 1) {
    const I = list[0];
    if (I.lo === -INF && I.hi !== INF) return `${x} ${I.hiIn ? '\\le' : '<'} ${valTex(I.hi)}`;
    if (I.hi === INF && I.lo !== -INF) return `${x} ${I.loIn ? '\\ge' : '>'} ${valTex(I.lo)}`;
    if (I.lo !== -INF && I.hi !== INF) return `${valTex(I.lo)} ${I.loIn ? '\\le' : '<'} ${x} ${I.hiIn ? '\\le' : '<'} ${valTex(I.hi)}`;
  }
  return null;
}
// oraliqlar birlashmasini tartiblab, ustma-ust tushgan yoki tutashganlarini birlashtirish
export function mergeSet(set) {
  const key = (v, inf) => (v === inf ? inf : valNum(v));
  const a = set.map((I) => ({ ...I })).sort((A, B) => key(A.lo, -INF) - key(B.lo, -INF));
  const out = [];
  for (const I of a) {
    const L = out[out.length - 1];
    if (L && (L.hi === INF || (I.lo !== -INF && (key(I.lo, -INF) < key(L.hi, INF) - 1e-12 || (Math.abs(key(I.lo, -INF) - key(L.hi, INF)) < 1e-12 && (L.hiIn || I.loIn)))))) {
      if (L.hi !== INF && (I.hi === INF || key(I.hi, INF) > key(L.hi, INF) - 1e-12)) { const same = I.hi !== INF && Math.abs(key(I.hi, INF) - key(L.hi, INF)) < 1e-12; L.hiIn = same ? L.hiIn || I.hiIn : I.hiIn; L.hi = I.hi; }
    } else out.push(I);
  }
  return out;
}
const fromRel = (rel, v) => (rel === '<' || rel === '<=' ? { lo: -INF, hi: v, loIn: false, hiIn: incl(rel) } : { lo: v, hi: INF, loIn: incl(rel), hiIn: false });

/* ── chiziqli ── */
function linearIneq(Lp, Rp, rel, x, pre) {
  const s = [...pre]; [Lp, Rp] = clearFractions(Lp, Rp, x, s);
  const a1 = Lp.coef(1), b1 = Lp.coef(0), a2 = Rp.coef(1), b2 = Rp.coef(0);
  if (!a2.isZero() || !b1.isZero()) s.push(step("Hadlarni o'tkazamiz", `${joinT([[a1, x], [a2.neg(), x]])} ${RT[rel]} ${joinT([[b2, ''], [b1.neg(), '']])}`, "Tenglamadagidek: o'tgan hadning ishorasi o'zgaradi, tengsizlik belgisi o'zgarmaydi."));
  const a = a1.sub(a2), b = b2.sub(b1);
  s.push(step("O'xshash hadlarni birlashtiramiz", `${joinT([[a, x]])} ${RT[rel]} ${valTex(b)}`));
  if (a.isZero()) {
    const ok = { '<': 0 < b.v, '<=': 0 <= b.v, '>': 0 > b.v, '>=': 0 >= b.v }[rel];
    s.push(step('Natija', `0 ${RT[rel]} ${valTex(b)}`, ok ? `Har qanday ${x} uchun to'g'ri.` : "Hech qachon to'g'ri emas."));
    return { set: ok ? [{ lo: -INF, hi: INF }] : [], steps: s };
  }
  const v = b.div(a); let r = rel;
  if (a.sign() < 0) { r = flipRel(rel); s.push(step(`Ikkala tomonni ${valTex(a)} ga bo'lamiz — belgi teskarisiga o'zgaradi`, `${x} ${RT[r]} ${valTex(v)}`, "Manfiy songa ko'paytirish yoki bo'lishda tengsizlik belgisi teskarisiga almashadi.")); }
  else if (!a.isOne()) s.push(step(`Ikkala tomonni ${valTex(a)} ga bo'lamiz`, `${x} ${RT[r]} ${valTex(v)}`, 'Musbat songa bo\'linganda belgi o\'zgarmaydi.'));
  return { set: [fromRel(r, v)], steps: s };
}

/* ── oraliqlar usuli (ko'phad / ratsional) ── */
function signChart(f, crit, x, rel, isPole) {
  const cs = crit.map(valNum); const pts = [];
  const bounds = [-INF, ...crit, INF];
  const rows = []; const set = [];
  for (let i = 0; i < bounds.length - 1; i++) {
    const lo = bounds[i], hi = bounds[i + 1];
    const a = lo === -INF ? (cs.length ? cs[0] - 1 : -1) : valNum(lo), b = hi === INF ? (cs.length ? cs[cs.length - 1] + 1 : 1) : valNum(hi);
    const t = lo === -INF ? Math.floor(a) : hi === INF ? Math.ceil(b) : (a + b) / 2;
    const tv = lo === -INF && hi !== INF ? Math.min(t, b - 1) : hi === INF && lo !== -INF ? Math.max(t, a + 1) : t;
    const fv = f(tv); const sg = fv > 0 ? '+' : fv < 0 ? '-' : '0';
    rows.push([lo, hi, tv, sg]);
    const want = rel === '<' || rel === '<=' ? sg === '-' : sg === '+';
    if (want) set.push({ lo, hi, loIn: false, hiIn: false });
    void pts;
  }
  // chegaralarni qo'shish (≤, ≥): surat ildizlari, maxraj ildizlari emas
  if (incl(rel)) {
    crit.forEach((c, i) => {
      if (isPole[i]) return; const cv = valNum(c);
      let done = false;
      set.forEach((I) => { if (I.hi !== INF && Math.abs(valNum(I.hi) - cv) < 1e-12) { I.hiIn = true; done = true; } if (I.lo !== -INF && Math.abs(valNum(I.lo) - cv) < 1e-12) { I.loIn = true; done = true; } });
      if (!done) set.push({ lo: c, hi: c, loIn: true, hiIn: true });
    });
  }
  // qo'shni oraliqlarni birlashtirish
  set.sort((A, B) => (A.lo === -INF ? -INF : valNum(A.lo)) - (B.lo === -INF ? -INF : valNum(B.lo)));
  const merged = [];
  for (const I of set) {
    const last = merged[merged.length - 1];
    if (last && last.hi !== INF && I.lo !== -INF && Math.abs(valNum(last.hi) - valNum(I.lo)) < 1e-12 && (last.hiIn || I.loIn)) { last.hi = I.hi; last.hiIn = I.hiIn; }
    else merged.push({ ...I });
  }
  const head = ['\\text{oraliq}', ...rows.map((r) => intervalTex({ lo: r[0], hi: r[1] }))];
  const tst = ['\\text{sinov nuqtasi}', ...rows.map((r) => approxTex(r[2]))];
  const sgn = ['\\text{ishora}', ...rows.map((r) => r[3])];
  const table = `\\begin{array}{l|${'c'.repeat(rows.length)}} ${head.join(' & ')} \\\\ \\hline ${tst.join(' & ')} \\\\ ${sgn.join(' & ')} \\end{array}`;
  return { set: merged, table };
}

export function solveIneq(L, rel, R, x) {
  const s = []; const original = `${tex(L, { var: x })} ${RT[rel]} ${tex(R, { var: x })}`;
  // modul: |A| < b, |A| > b (b son)
  const iso = has(L, (n) => n.t === 'fn' && n.f === 'abs') || has(R, (n) => n.t === 'fn' && n.f === 'abs') ? isolate(L, R, (n) => n.t === 'fn' && n.f === 'abs', x) : null;
  if (iso && !dependsOn(iso.rhs, x)) {
    let r = rel; const absLeft = has(simplify(L), (n) => n.t === 'fn' && n.f === 'abs'); if (!absLeft) r = flipRel(rel);
    iso.steps.forEach((st) => s.push({ ...st, tex: st.tex.replace(' = ', ` ${RT[r]} `) }));
    const A = iso.F.a, b = evalAst(iso.rhs, {}); const bq = iso.rhs.t === 'num' ? iso.rhs.q : new Q(b, 1, true);
    const Ap = toPoly(A, x);
    if (Ap && Ap.deg === 1) {
      if (r === '<' || r === '<=') {
        if (b < 0 || (b === 0 && r === '<')) { s.push(step('Natija', `\\left|${tex(A, { var: x })}\\right| ${RT[r]} ${valTex(bq)}`, "Modul manfiy bo'lmaydi: yechim yo'q.")); return { set: [], methods: [{ name: 'Modulli tengsizlik', steps: s }], original }; }
        s.push(step("Qo'sh tengsizlikka o'tamiz", `${valTex(bq.neg())} ${RT[r]} ${tex(A, { var: x })} ${RT[r]} ${valTex(bq)}`, "|A| < b ⇔ −b < A < b (A son o'qida 0 dan b dan kam masofada)."));
        const ch = chainLinear(Ap, bq.neg(), bq, r, r, x); ch.steps.forEach((st) => s.push(st));
        return { set: ch.set, methods: [{ name: 'Modulli tengsizlik', steps: s }], original };
      }
      if (b < 0) { s.push(step('Natija', `\\left|${tex(A, { var: x })}\\right| ${RT[r]} ${valTex(bq)}`, "Modul har doim manfiy sondan katta: har qanday x yechim.")); return { set: [{ lo: -INF, hi: INF }], methods: [{ name: 'Modulli tengsizlik', steps: s }], original }; }
      s.push(step('Ikki holatga ajratamiz', `${tex(A, { var: x })} ${RT[flipRel(r)]} ${valTex(bq.neg())} \\quad \\text{yoki} \\quad ${tex(A, { var: x })} ${RT[r]} ${valTex(bq)}`, "|A| > b ⇔ A < −b yoki A > b."));
      const s1 = linearIneq(Ap, Poly.const(bq.neg()), flipRel(r), x, []), s2 = linearIneq(Ap, Poly.const(bq), r, x, []);
      s.push(step('1-holat', `${tex(A, { var: x })} ${RT[flipRel(r)]} ${valTex(bq.neg())}`)); s1.steps.forEach((st) => s.push({ ...st, sub: true }));
      s.push(step('2-holat', `${tex(A, { var: x })} ${RT[r]} ${valTex(bq)}`)); s2.steps.forEach((st) => s.push({ ...st, sub: true }));
      return { set: [...s1.set, ...s2.set], methods: [{ name: 'Modulli tengsizlik', steps: s }], original };
    }
  }
  // chiziqli
  const std = toStandard(L, R, x);
  if (std && Math.max(std.Lp.deg, std.Rp.deg) <= 1) {
    const r = linearIneq(std.Lp, std.Rp, rel, x, std.steps);
    return { set: r.set, methods: [{ name: 'Chiziqli tengsizlik', steps: r.steps }], original };
  }
  // ko'phad / ratsional — oraliqlar usuli
  const fr = toRat(sub(L, R), x);
  if (fr) {
    const pre = [];
    if (!(R.t === 'num' && R.q.isZero())) pre.push(step("Hammasini chap tomonga o'tkazamiz", `${fr.D.isConst() ? P(fr.N, x) : `\\frac{${P(fr.N, x)}}{${P(fr.D, x)}}`} ${RT[rel]} 0`));
    const zN = realRootsExact(fr.N), zD = fr.D.isConst() ? [] : realRootsExact(fr.D);
    const crit = [...zN.map((v) => [v, false]), ...zD.map((v) => [v, true])].sort((a, b) => valNum(a[0]) - valNum(b[0])).filter((v, i, A) => !i || Math.abs(valNum(v[0]) - valNum(A[i - 1][0])) > 1e-12);
    if (zN.length) pre.push(step(fr.D.isConst() ? 'Ildizlarni topamiz' : 'Surat ildizlari', `${P(fr.N, x)} = 0 \\Rightarrow ${x} = ${zN.map(valTex).join(',\\; ')}`));
    else pre.push(step('Ildizlar', `${P(fr.N, x)} = 0`, "Haqiqiy ildiz yo'q: ifoda ishorasini o'zgartirmaydi."));
    if (zD.length) pre.push(step('Maxraj ildizlari (kiritilmaydi)', `${P(fr.D, x)} = 0 \\Rightarrow ${x} = ${zD.map(valTex).join(',\\; ')}`, "Bu nuqtalarda ifoda aniqlanmagan, shuning uchun ular oraliqqa kirmaydi."));
    const f = (t) => fr.N.eval(t) / fr.D.eval(t);
    const sc = signChart(f, crit.map((c) => c[0]), x, rel, crit.map((c) => c[1]));
    pre.push(step('Oraliqlar usuli: har oraliqda ishorani aniqlaymiz', sc.table, `Ildizlar son o'qini oraliqlarga bo'ladi; har oraliqdan bitta sinov nuqtasi olinadi.`));
    pre.push(step('Kerakli oraliqlarni tanlaymiz', setTex(sc.set, x), `${RT[rel].includes('le') || rel === '<' ? 'Ishora manfiy' : 'Ishora musbat'} bo'lgan oraliqlar${incl(rel) ? ', chegaraviy ildizlar bilan' : ''}.`));
    return { set: sc.set, methods: [{ name: fr.D.isConst() ? (fr.N.deg === 2 ? 'Kvadrat tengsizlik' : 'Oraliqlar usuli') : 'Ratsional tengsizlik', steps: pre }], original };
  }
  // umumiy (raqamli): kesishish nuqtalari va sinov
  const g = (t) => evalAst(L, { [x]: t }) - evalAst(R, { [x]: t });
  const zs = numericRoots(g).map((v) => new Q(v, 1, true));
  const sc = signChart(g, zs, x, rel, zs.map(() => false));
  s.push(step('Chegaraviy nuqtalar (tenglik holati)', zs.length ? zs.map((v) => `${x} \\approx ${approxTex(v)}`).join(',\\; ') : '\\text{yo\'q}', "Avval tenglik holati yechiladi (grafiklar kesishgan joylar)."));
  s.push(step('Har oraliqda tekshiramiz', sc.table));
  return { set: sc.set, approx: true, methods: [{ name: 'Oraliqlar usuli', steps: s }], original, denoms: denomsOf(L, x) };
}

// a r1 p(x) r2 b (p chiziqli)
export function chainLinear(p, a, b, r1, r2, x) {
  const s = []; let k = p.coef(1), c = p.coef(0); a = Q.of(a); b = Q.of(b);
  if (!c.isZero()) { a = a.sub(c); b = b.sub(c); s.push(step(`Uchala qismdan ${valTex(c)} ni ayiramiz`, `${valTex(a)} ${RT[r1]} ${joinT([[k, x]])} ${RT[r2]} ${valTex(b)}`)); }
  if (!k.isOne()) {
    a = a.div(k); b = b.div(k);
    if (k.sign() < 0) { [a, b] = [b, a]; [r1, r2] = [r2, r1]; s.push(step(`Uchala qismni ${valTex(k)} ga bo'lamiz — belgilar teskarisiga`, `${valTex(a)} ${RT[r1]} ${x} ${RT[r2]} ${valTex(b)}`, 'Manfiy songa bo\'linganda belgilar almashadi.')); }
    else s.push(step(`Uchala qismni ${valTex(k)} ga bo'lamiz`, `${valTex(a)} ${RT[r1]} ${x} ${RT[r2]} ${valTex(b)}`));
  }
  if (a.v > b.v || (a.v === b.v && !(incl(r1) && incl(r2)))) return { set: [], steps: s };
  return { set: [{ lo: a, hi: b, loIn: incl(r1), hiIn: incl(r2) }], steps: s };
}
export function solveChain(c, x) {
  const p = toPoly(c.mid, x); const A = simplify(c.a), B = simplify(c.b);
  const lt = c.r1 === '<' || c.r1 === '<=';
  if (p && p.deg === 1 && A.t === 'num' && B.t === 'num' && lt === (c.r2 === '<' || c.r2 === '<=')) {
    let r1 = c.r1, r2 = c.r2, a = A.q, b = B.q;
    if (!lt) { [a, b] = [b, a]; r1 = flipRel(c.r2); r2 = flipRel(c.r1); }
    const r = chainLinear(p, a, b, r1, r2, x);
    return { set: r.set, methods: [{ name: "Qo'sh tengsizlik", steps: r.steps }] };
  }
  return null;
}
