// Yechuvchi (sat-core/src/solve) avtotesti: tasodifiy masalalar → javob mustaqil raqamli tekshiruv bilan solishtiriladi.
//   node scripts/qa/solve_test.mjs        (N=400 har tur uchun)
import { solve, WORD, evalAst, parse } from '../../sat-core/src/solve/index.mjs';
let seed = Number(process.env.SEED || 12345); const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
const N = Number(process.env.N || 400);
const fails = []; let total = 0;
const near = (a, b, t = 1e-6) => Math.abs(a - b) <= t * (1 + Math.abs(a) + Math.abs(b));
const vals = (r) => (r.answer?.values || []).map((v) => v.v).sort((a, b) => a - b);
function expect(name, src, ok, r) { total++; if (!ok) fails.push(`${name}: ${src} → ${r && r.ok ? r.answer.tex : r && r.error}`); }
const sgn = (k) => (k < 0 ? `-${-k}` : `+${k}`);

// 1) chiziqli: a(x+b) + c = dx + e
for (let i = 0; i < N; i++) {
  const a = nz(-9, 9), b = ri(-9, 9), c = ri(-20, 20), d = ri(-9, 9), e = ri(-20, 20);
  const src = `${a}(x${sgn(b)})${sgn(c)}=${d}x${sgn(e)}`; const r = solve(src);
  if (a === d) { expect('chiziqli-maxsus', src, r.ok, r); continue; }
  const x = (e - a * b - c) / (a - d); expect('chiziqli', src, r.ok && vals(r).length === 1 && near(vals(r)[0], x) && r.check.ok, r);
}
// 2) kvadrat: k(x-p)(x-q) standart ko'rinishda
for (let i = 0; i < N; i++) {
  const k = nz(-5, 5), p = ri(-9, 9), q = ri(-9, 9); const B = -k * (p + q), C = k * p * q;
  const src = `${k}x^2${sgn(B)}x${sgn(C)}=0`; const r = solve(src); const exp = [...new Set([p, q])].sort((a, b) => a - b);
  expect('kvadrat', src, r.ok && vals(r).length === exp.length && vals(r).every((v, j) => near(v, exp[j])), r);
}
// 3) irratsional ildizli kvadrat: x^2 + bx + c (D > 0, kvadrat emas)
for (let i = 0; i < N / 2; i++) {
  const b = ri(-9, 9), c = ri(-15, 15); const D = b * b - 4 * c; const src = `x^2${sgn(b)}x${sgn(c)}=0`; const r = solve(src);
  const exp = D < 0 ? [] : D === 0 ? [-b / 2] : [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2];
  expect('kvadrat-D', src, r.ok && vals(r).length === exp.length && vals(r).every((v, j) => near(v, exp[j])), r);
}
// 4) kub: (x-p)(x-q)(x-s)
for (let i = 0; i < N / 2; i++) {
  const p = ri(-6, 6), q = ri(-6, 6), s = ri(-6, 6); const r = solve(`(x${sgn(-p)})(x${sgn(-q)})(x${sgn(-s)})=0`); const exp = [...new Set([p, q, s])].sort((a, b) => a - b);
  expect('kub', `(x-${p})(x-${q})(x-${s})`, r.ok && vals(r).length === exp.length && vals(r).every((v, j) => near(v, exp[j])), r);
}
// 5) modul: |ax+b| = c
for (let i = 0; i < N / 2; i++) {
  const a = nz(-6, 6), b = ri(-9, 9), c = ri(-3, 12); const src = `|${a}x${sgn(b)}|=${c}`; const r = solve(src);
  const exp = c < 0 ? [] : [...new Set([(c - b) / a, (-c - b) / a])].sort((u, v) => u - v);
  expect('modul', src, r.ok && vals(r).length === exp.length && vals(r).every((v, j) => near(v, exp[j])), r);
}
// 6) ildizli: sqrt(x+a) = x+b
for (let i = 0; i < N / 2; i++) {
  const a = ri(-5, 15), b = ri(-5, 5); const src = `sqrt(x${sgn(a)})=x${sgn(b)}`; const r = solve(src);
  // haqiqiy yechimlar: x+a = (x+b)^2, x+b ≥ 0
  const B = 2 * b - 1, C = b * b - a; const D = B * B - 4 * C; let exp = D < 0 ? [] : [(-B - Math.sqrt(D)) / 2, (-B + Math.sqrt(D)) / 2];
  exp = [...new Set(exp.filter((x) => x + b >= -1e-9 && x + a >= -1e-9).map((x) => +x.toFixed(9)))].sort((u, v) => u - v);
  expect('ildizli', src, r.ok && vals(r).length === exp.length && vals(r).every((v, j) => near(v, exp[j])), r);
}
// 7) ko'rsatkichli: b^(x+k) = b^m
for (let i = 0; i < N / 4; i++) {
  const b = ri(2, 5), k = ri(-3, 3), m = ri(-2, 5); const src = `${b}^(x${sgn(k)})=${Math.pow(b, m)}`; const r = solve(src);
  expect('korsatkichli', src, r.ok && vals(r).length === 1 && near(vals(r)[0], m - k), r);
}
// 8) sistema 2×2
for (let i = 0; i < N; i++) {
  const x = ri(-9, 9), y = ri(-9, 9), a = nz(-7, 7), b = nz(-7, 7), c = nz(-7, 7), d = nz(-7, 7);
  if (a * d - b * c === 0) continue;
  const src = `${a}x${sgn(b)}y=${a * x + b * y}; ${c}x${sgn(d)}y=${c * x + d * y}`; const r = solve(src);
  expect('sistema', src, r.ok && r.check.ok && /x = /.test(r.answer.tex) && r.methods.length >= 3, r);
}
// 9) tengsizlik: tasodifiy kvadrat/chiziqli — natija nuqtalarda tekshiriladi (ichki tekshiruv)
for (let i = 0; i < N; i++) {
  const rel = ['<', '<=', '>', '>='][ri(0, 3)]; const kind = ri(0, 2);
  const src = kind === 0 ? `${nz(-6, 6)}x${sgn(ri(-9, 9))}${rel}${ri(-9, 9)}` : kind === 1 ? `x^2${sgn(ri(-6, 6))}x${sgn(ri(-12, 12))}${rel}0` : `|x${sgn(ri(-5, 5))}|${rel}${ri(0, 6)}`;
  const r = solve(src); expect('tengsizlik', src, r.ok && r.check.ok, r);
}
// 10) ifoda: qavs ochish / ajratish — tasodifiy nuqtalarda tenglik
for (let i = 0; i < N / 2; i++) {
  const src = `(${nz(-4, 4)}x${sgn(ri(-6, 6))})(${nz(-4, 4)}x${sgn(ri(-6, 6))})${sgn(ri(-9, 9))}`; const r = solve(src, { mode: 'expand' });
  expect('ifoda', src, r.ok && r.check.ok, r);
}
// 11) arifmetika
for (let i = 0; i < N / 2; i++) {
  const src = `(${ri(-9, 9)}${sgn(ri(1, 9))})*${ri(1, 6)}^${ri(0, 3)}-${ri(1, 30)}/${ri(1, 9)}`; const r = solve(src);
  expect('arifmetika', src, r.ok && near(r.answer.values[0].v, evalAst(parse(src))), r);
}
// 11b) kompleks sonlar: (a+bi)(c+di) va (a+bi)/(c+di) — natija a+bi ko'rinishida tekshiriladi
const cval = (t) => { const m = t.replace(/\\frac\{(-?\d+)\}\{(\d+)\}/g, '($1/$2)').replace(/\s/g, ''); let re = 0, im = 0; const parts = m.match(/[+-]?[^+-]+/g) || []; for (const p of parts) { if (p.endsWith('i')) { const k = p.slice(0, -1); im += k === '' || k === '+' ? 1 : k === '-' ? -1 : Function('return ' + k)(); } else re += Function('return ' + p)(); } return [re, im]; };
for (let i = 0; i < N / 2; i++) {
  const a = ri(-6, 6), b = nz(-6, 6), c = ri(-6, 6), d = nz(-6, 6); const div = rnd() < 0.5;
  const src = `(${a}${sgn(b)}i)${div ? '/' : ''}(${c}${sgn(d)}i)`; const r = solve(src);
  const den = c * c + d * d; const exp = div ? [(a * c + b * d) / den, (b * c - a * d) / den] : [a * c - b * d, a * d + b * c];
  let ok = false; try { const [re, im] = cval(r.answer.tex); ok = near(re, exp[0]) && near(im, exp[1]); } catch (e) { ok = false; }
  expect('kompleks', src, r.ok && ok, r);
}
for (const [src, ttl] of [['|z-1|+|z-i|=3', 'Ellips'], ['|z-1|=2', 'Aylana'], ['|z-2i|=|z+1|', "To'g'ri chiziq"], ['|z|+|z-3|=2', "Yechim yo'q"], ['z^2+4=0', 'Kvadrat tenglama (kompleks)']]) { const r = solve(src); expect('kompleks-tenglama', src, r.ok && r.title === ttl, r); }
// 12) masala turlari: barcha standart qiymatlar
for (const g of Object.values(WORD)) for (const it of g.items) { const r = solve('', { word: it.id, data: Object.fromEntries(it.fields.map((f) => [f.k, f.v])) }); expect('masala', it.id, r.ok && (!r.check || r.check.ok), r); }
// har natijada grafik bo'lishi shart
for (const src of ['2x+3=7', 'x^2-4<0', 'x+y=3; x-y=1', '(x+1)^2', '2/3+1/4', 'y=2^x', '|x-1|=3']) { const r = solve(src); expect('grafik', src, r.ok && r.graphs && r.graphs.length > 0, r); }

console.log(`yechuvchi testi: ${total - fails.length}/${total} to'g'ri`);
if (fails.length) { console.log(fails.slice(0, 25).join('\n')); process.exit(1); }
