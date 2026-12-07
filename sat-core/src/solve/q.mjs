// Aniq sonlar: kasr (Q) va kvadrat ildizli son a + b·√r (Surd). SAT doirasi uchun Number yetarli;
// butun qism xavfsiz chegaradan chiqsa, son "taxminiy" (o'nli) bo'lib qoladi.
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export const lcm = (a, b) => (a && b ? Math.abs(a / gcd(a, b) * b) : 0);
const SAFE = 2 ** 52;

export class Q {
  constructor(n, d = 1, approx = false) {
    if (approx || !Number.isInteger(n) || !Number.isInteger(d) || Math.abs(n) > SAFE || Math.abs(d) > SAFE) {
      this.f = n / d; this.ap = true; this.n = this.f; this.d = 1; return;
    }
    if (d === 0) { this.f = n === 0 ? NaN : n > 0 ? Infinity : -Infinity; this.ap = true; this.n = this.f; this.d = 1; return; }
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; this.ap = false;
  }
  static of(x) {
    if (x instanceof Q) return x;
    if (Number.isInteger(x)) return new Q(x, 1);
    if (typeof x === 'number' && isFinite(x)) {
      // qisqa o'nli kasrlarni aniq kasrga (0.75 → 3/4); uzunlarini taxminiy qoldirish
      const s = String(x); const m = s.match(/^(-?)(\d+)\.(\d+)$/);
      if (m && m[3].length <= 9) { const k = 10 ** m[3].length; return new Q(Math.round(x * k), k); }
      return new Q(x, 1, true);
    }
    return new Q(x, 1, true);
  }
  static dec(str) {   // "2.35" → 47/20 aniq
    const m = String(str).match(/^(-?)(\d*)\.?(\d*)$/); if (!m) return new Q(Number(str), 1, true);
    const k = 10 ** m[3].length; const n = Number((m[2] || '0') + m[3]); return new Q((m[1] ? -1 : 1) * n, k);
  }
  get v() { return this.ap ? this.f : this.n / this.d; }
  isInt() { return !this.ap && this.d === 1; }
  isZero() { return this.v === 0; }
  isOne() { return !this.ap && this.n === 1 && this.d === 1; }
  sign() { return Math.sign(this.v); }
  add(o) { o = Q.of(o); return this.ap || o.ap ? new Q(this.v + o.v, 1, true) : new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.of(o); return this.add(o.neg()); }
  mul(o) { o = Q.of(o); return this.ap || o.ap ? new Q(this.v * o.v, 1, true) : new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.of(o); return this.ap || o.ap ? new Q(this.v / o.v, 1, true) : new Q(this.n * o.d, this.d * o.n); }
  neg() { return this.ap ? new Q(-this.f, 1, true) : new Q(-this.n, this.d); }
  abs() { return this.sign() < 0 ? this.neg() : this; }
  inv() { return Q.of(1).div(this); }
  pow(k) {   // k butun
    if (!Number.isInteger(k)) return new Q(Math.pow(this.v, k), 1, true);
    if (k < 0) return this.inv().pow(-k);
    if (this.ap) return new Q(Math.pow(this.f, k), 1, true);
    return new Q(this.n ** k, this.d ** k);
  }
  eq(o) { o = Q.of(o); return this.ap || o.ap ? Math.abs(this.v - o.v) < 1e-9 * Math.max(1, Math.abs(this.v)) : this.n === o.n && this.d === o.d; }
  cmp(o) { return Math.sign(this.v - Q.of(o).v); }
  tex() { return qTex(this); }
  toString() { return this.ap ? fmtNum(this.f) : this.d === 1 ? String(this.n) : `${this.n}/${this.d}`; }
}

export function fmtNum(v, sig = 6) {
  if (!isFinite(v)) return isNaN(v) ? 'aniqlanmagan' : v > 0 ? '∞' : '−∞';
  if (Math.abs(v) < 1e-12) return '0';
  let s = String(+v.toPrecision(sig));
  if (/e/.test(s)) s = v.toExponential(3);
  return s;
}
export function qTex(q, opt = {}) {
  q = Q.of(q);
  if (q.ap) return fmtNum(q.f).replace('-', '-');
  if (q.d === 1) return String(q.n);
  const s = q.n < 0 ? '-' : '';
  return opt.inline ? `${s}${Math.abs(q.n)}/${q.d}` : `${s}\\frac{${Math.abs(q.n)}}{${q.d}}`;
}

// √n ni soddalashtirish: n = k²·m → [k, m]
export function sqrtSplit(n) {
  if (!Number.isInteger(n) || n < 0) return null;
  let k = 1, m = n;
  for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; }
  return [k, m];
}

// a + b√r (r — kvadratsiz butun, r>1 bo'lsa ildiz qismi bor)
export class Surd {
  constructor(a, b = 0, r = 1) {
    this.a = Q.of(a); this.b = Q.of(b); this.r = r;
    if (this.r === 1) { this.a = this.a.add(this.b); this.b = Q.of(0); }
    if (this.b.isZero()) this.r = 1;
  }
  // p ± q√D ko'rinishida (D — kasr bo'lishi mumkin) → soddalashtirilgan
  static from(p, q, D) {
    D = Q.of(D); if (D.ap || D.sign() < 0) return null;
    // √(n/d) = √(n·d)/d
    const sp = sqrtSplit(D.n * D.d); if (!sp) return null;
    const [k, m] = sp; const coef = Q.of(q).mul(new Q(k, D.d));
    return new Surd(p, coef, m);
  }
  get v() { return this.a.v + this.b.v * Math.sqrt(this.r); }
  isRational() { return this.r === 1 || this.b.isZero(); }
  tex() {
    if (this.isRational()) return qTex(this.a);
    const rt = (c) => {   // c√r
      const s = c.sign() < 0 ? '-' : ''; const ac = c.abs();
      if (ac.isOne()) return `${s}\\sqrt{${this.r}}`;
      if (ac.isInt()) return `${s}${ac.n}\\sqrt{${this.r}}`;
      return `${s}\\frac{${ac.n === 1 ? '' : ac.n}\\sqrt{${this.r}}}{${ac.d}}`;
    };
    if (this.a.isZero()) return rt(this.b);
    // umumiy maxraj bilan bitta kasr: (p ± q√r)/d
    const d = lcm(this.a.d, this.b.d);
    if (d > 1 && !this.a.ap && !this.b.ap) {
      const p = this.a.n * (d / this.a.d), q = this.b.n * (d / this.b.d);
      const qs = Math.abs(q) === 1 ? '' : Math.abs(q);
      return `\\frac{${p}${q < 0 ? '-' : '+'}${qs}\\sqrt{${this.r}}}{${d}}`;
    }
    const bt = rt(this.b);
    return `${qTex(this.a)}${bt.startsWith('-') ? '' : '+'}${bt}`;
  }
}
