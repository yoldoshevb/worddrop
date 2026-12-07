// Yechuvchilar uchun umumiy yordamchilar: qadam, TeX bo'laklari, javob ko'rinishlari, grafik chegaralari.
import { Q, Surd, fmtNum, qTex, gcd } from './q.mjs';
import { tex, simplify, evalAst } from './ast.mjs';

export const step = (rule, t, note) => ({ rule, tex: t || '', note: note || '' });
export const RT = { '=': '=', '<': '<', '>': '>', '<=': '\\le', '>=': '\\ge', '!=': '\\ne' };
export const flipRel = (r) => ({ '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[r] || r);
export const T = (a, x) => tex(simplify(a), { var: x });
export const eqT = (L, R, rel = '=', x) => `${typeof L === 'string' ? L : T(L, x)} ${RT[rel]} ${typeof R === 'string' ? R : T(R, x)}`;

// Qiymat → TeX (Q, Surd yoki son)
export function valTex(v) {
  if (v instanceof Surd) return v.tex();
  if (v instanceof Q) return qTex(v);
  if (typeof v === 'number') return niceNum(v);
  return String(v);
}
export const valNum = (v) => (v instanceof Surd || v instanceof Q ? v.v : +v);
export function niceNum(v) { return fmtNum(v, 6).replace(/^-/, '-'); }
export const approxTex = (v) => { const n = valNum(v); return Math.abs(n - Math.round(n)) < 1e-12 ? String(Math.round(n)) : `${niceNum(+n.toFixed(4))}`; };
export const isExactVal = (v) => (v instanceof Q && !v.ap) || (v instanceof Surd && !v.a.ap && !v.b.ap);

/* ───────── javob ko'rinishlari ───────── */
// SAT grid-in: musbat javob ≤5 belgi, manfiy ≤6 belgi (minus bilan); kasr yoki o'nli
export function gridIn(v) {
  const n = valNum(v); if (!isFinite(n)) return null;
  const lim = n < 0 ? 6 : 5;
  const q = v instanceof Q && !v.ap ? v : v instanceof Surd && v.isRational() && !v.a.ap ? v.a : null;
  if (q) {
    const fr = q.d === 1 ? String(q.n) : `${q.n}/${q.d}`;
    if (fr.length <= lim) return fr;
  }
  // o'nli: belgilar sig'guncha (yaxlitlash emas — SAT qoidasi bo'yicha kesib yoki yaxlitlab, imkon qadar aniq)
  const sign = n < 0 ? '-' : ''; const a = Math.abs(n);
  if (a >= 1e5) return null;
  const ip = String(Math.floor(a)); const room = lim - sign.length - (ip === '0' ? 0 : ip.length) - 1;
  if (room < 1) return Number.isInteger(a) ? sign + ip : null;
  let s = a.toFixed(room); if (ip === '0') s = s.replace(/^0/, '');
  s = s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  return sign + s;
}
export function forms(v) {
  const out = []; const n = valNum(v);
  if (!isFinite(n)) return out;
  out.push({ label: 'Aniq', tex: valTex(v) });
  const q = v instanceof Q ? v : v instanceof Surd && v.isRational() ? v.a : null;
  if (q && !q.ap && q.d !== 1) {
    const whole = Math.trunc(q.n / q.d), rem = Math.abs(q.n % q.d);
    if (whole !== 0) out.push({ label: 'Aralash kasr', tex: `${whole < 0 ? '-' : ''}${Math.abs(whole)}\\tfrac{${rem}}{${q.d}}` });
  }
  if (!(q && q.isInt())) out.push({ label: "O'nli", tex: `\\approx ${niceNum(+n.toFixed(6))}` });
  if (Math.abs(n) < 100 && !(q && q.isInt() && Math.abs(q.n) > 1)) out.push({ label: 'Foizda', tex: `${niceNum(+(n * 100).toFixed(4))}\\%` });
  const g = gridIn(v); out.push({ label: 'SAT javob katagi', tex: g ? `\\texttt{${g}}` : '\\text{sig\'maydi}', plain: g });
  return out;
}

/* ───────── tekshiruv ───────── */
export function checkRoot(L, R, x, v, env = {}) {
  const e = { ...env, [x]: valNum(v) }; const a = evalAst(L, e), b = evalAst(R, e);
  const ok = isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-7 * (1 + Math.abs(a) + Math.abs(b));
  return { ok, a, b };
}

/* ───────── grafik chegaralari ───────── */
export function fitBounds(xs, fns, opt = {}) {
  let xmin = Math.min(...xs, opt.x0 ?? Infinity), xmax = Math.max(...xs, opt.x1 ?? -Infinity);
  if (!isFinite(xmin) || !isFinite(xmax)) { xmin = -5; xmax = 5; }
  let span = Math.max(xmax - xmin, opt.minSpan || 6); const cx = (xmin + xmax) / 2;
  xmin = cx - span * 0.75; xmax = cx + span * 0.75;
  let ys = [...(opt.ys || [])];
  if (!(opt.ys && opt.ys.length)) for (const f of fns) for (let i = 0; i <= 80; i++) { const xx = xmin + (xmax - xmin) * i / 80; const y = f(xx); if (isFinite(y)) ys.push(y); }
  ys = ys.sort((a, b) => a - b);
  // chekka qiymatlarni kesish (asimptotalar)
  const lo = ys[Math.floor(ys.length * 0.05)] ?? -5, hi = ys[Math.ceil(ys.length * 0.95) - 1] ?? 5;
  let ymin = Math.min(lo, ...(opt.ys || []), 0), ymax = Math.max(hi, ...(opt.ys || []), 0);
  if (ymax - ymin < 4) { const c = (ymax + ymin) / 2; ymin = c - 2; ymax = c + 2; }
  const pad = (ymax - ymin) * 0.15;
  return { xmin, xmax, ymin: ymin - pad, ymax: ymax + pad };
}
export const COL = { a: '#5B3DF5', b: '#E5484D', c: '#0F8A55', d: '#E07A12', e: '#15131F', f: '#C026D3' };
export const ptLabel = (x, y) => `(${approxTex(x)}; ${approxTex(y)})`;
export { gcd };
