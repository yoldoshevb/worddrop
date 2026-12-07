// Bir o'zgaruvchili ko'phadlar (koeffitsiyentlar — Q) va ratsional funksiyalar N/D.
// c[i] — x^i oldidagi koeffitsiyent.
import { Q, Surd, gcd, lcm } from './q.mjs';
import { num, V, add, mul, pow, simplify } from './ast.mjs';

export class Poly {
  constructor(c) { this.c = c.map(Q.of); while (this.c.length > 1 && this.c[this.c.length - 1].isZero()) this.c.pop(); if (!this.c.length) this.c = [Q.of(0)]; }
  static const(k) { return new Poly([Q.of(k)]); }
  static x() { return new Poly([0, 1]); }
  get deg() { return this.c.length === 1 && this.c[0].isZero() ? -Infinity : this.c.length - 1; }
  get lc() { return this.c[this.c.length - 1]; }
  isZero() { return this.deg === -Infinity; }
  isConst() { return this.c.length === 1; }
  coef(i) { return this.c[i] || Q.of(0); }
  add(o) { const n = Math.max(this.c.length, o.c.length); return new Poly(Array.from({ length: n }, (_, i) => this.coef(i).add(o.coef(i)))); }
  sub(o) { return this.add(o.scale(-1)); }
  scale(k) { return new Poly(this.c.map((q) => q.mul(k))); }
  mul(o) {
    const r = Array.from({ length: this.c.length + o.c.length - 1 }, () => Q.of(0));
    this.c.forEach((a, i) => o.c.forEach((b, j) => { r[i + j] = r[i + j].add(a.mul(b)); }));
    return new Poly(r);
  }
  pow(k) { let r = Poly.const(1); for (let i = 0; i < k; i++) r = r.mul(this); return r; }
  divmod(d) {
    if (d.isZero()) throw new Error("Nolga bo'lish");
    let r = new Poly(this.c.slice()); const q = Array.from({ length: Math.max(1, this.c.length - d.c.length + 1) }, () => Q.of(0));
    while (!r.isZero() && r.deg >= d.deg) {
      const k = r.lc.div(d.lc), s = r.deg - d.deg; q[s] = k;
      r = r.sub(new Poly(Array.from({ length: s + 1 }, (_, i) => (i === s ? k : 0))).mul(d));
      if (r.c.length > 1 && r.lc.ap && Math.abs(r.lc.v) < 1e-12) r.c.pop();
    }
    return [new Poly(q), r];
  }
  monic() { return this.isZero() ? this : this.scale(this.lc.inv()); }
  eval(x) { let r = 0; for (let i = this.c.length - 1; i >= 0; i--) r = r * x + this.c[i].v; return r; }
  evalQ(x) { x = Q.of(x); let r = Q.of(0); for (let i = this.c.length - 1; i >= 0; i--) r = r.mul(x).add(this.c[i]); return r; }
  deriv() { return new Poly(this.c.slice(1).map((q, i) => q.mul(i + 1))); }
  isExact() { return this.c.every((q) => !q.ap); }
  eq(o) { return this.sub(o).isZero(); }
  // butun koeffitsiyentli, umumiy bo'luvchisiz, bosh koeffitsiyenti musbat ko'rinish: this = k · prim
  primitive() {
    if (!this.isExact() || this.isZero()) return [Q.of(1), this];
    const L = this.c.reduce((s, q) => lcm(s, q.d), 1);
    const ints = this.c.map((q) => q.n * (L / q.d));
    let g = ints.reduce((s, v) => gcd(s, v), 0) || 1; if (ints[ints.length - 1] < 0) g = -g;
    return [new Q(g, L), new Poly(ints.map((v) => v / g))];
  }
  toAst(x = 'x') {
    const terms = [];
    for (let i = this.c.length - 1; i >= 0; i--) {
      const k = this.c[i]; if (k.isZero()) continue;
      const m = i === 0 ? null : i === 1 ? V(x) : pow(V(x), i);
      terms.push(m === null ? num(k) : k.isOne() ? m : mul(num(k), m));
    }
    if (!terms.length) return num(0);
    return terms.length === 1 ? terms[0] : add(...terms);
  }
}
export function pgcd(a, b) {   // Evklid (moniq natija)
  if (!a.isExact() || !b.isExact()) return Poly.const(1);
  while (!b.isZero()) { const [, r] = a.divmod(b); a = b; b = r; }
  return a.isZero() ? Poly.const(1) : a.monic();
}

/* ───────── AST → ko'phad / ratsional funksiya ───────── */
export function toPoly(a, x = 'x') { const r = toRat(a, x); if (!r || !r.D.isConst()) return null; return r.N.scale(r.D.c[0].inv()); }
export function toRat(a, x = 'x') {
  switch (a.t) {
    case 'num': return { N: Poly.const(a.q), D: Poly.const(1) };
    case 'v': return a.n === x ? { N: Poly.x(), D: Poly.const(1) } : null;
    case 'c': return { N: Poly.const(new Q(a.n === 'pi' ? Math.PI : Math.E, 1, true)), D: Poly.const(1) };
    case 'add': {
      let N = Poly.const(0), D = Poly.const(1);
      for (const t of a.a) { const r = toRat(t, x); if (!r) return null; if (r.D.eq(D)) N = N.add(r.N); else { N = N.mul(r.D).add(r.N.mul(D)); D = D.mul(r.D); } }
      return reduce(N, D);
    }
    case 'mul': {
      let N = Poly.const(1), D = Poly.const(1);
      for (const t of a.a) { const r = toRat(t, x); if (!r) return null; N = N.mul(r.N); D = D.mul(r.D); }
      return reduce(N, D);
    }
    case 'pow': {
      if (a.e.t !== 'num' || !a.e.q.isInt()) {
        // son asosli, songa teng ko'rsatkich (masalan 2^(1/2)) — taxminiy son
        const ev = constVal(a); return ev === null ? null : { N: Poly.const(new Q(ev, 1, true)), D: Poly.const(1) };
      }
      const k = a.e.q.n; const r = toRat(a.b, x); if (!r) return null;
      if (Math.abs(k) > 12) return null;
      return k >= 0 ? { N: r.N.pow(k), D: r.D.pow(k) } : { N: r.D.pow(-k), D: r.N.pow(-k) };
    }
    case 'fn': { const ev = constVal(a); return ev === null ? null : { N: Poly.const(new Q(ev, 1, true)), D: Poly.const(1) }; }
  }
  return null;
}
function constVal(a) {   // o'zgaruvchisiz ifodaning qiymati
  const has = (n) => n.t === 'v' || (n.t === 'add' || n.t === 'mul' ? n.a.some(has) : n.t === 'pow' ? has(n.b) || has(n.e) : n.t === 'fn' ? has(n.a) : false);
  if (has(a)) return null;
  const s = simplify(a); if (s.t === 'num') return s.q.v;
  return null;
}
function reduce(N, D) {
  if (D.isConst()) return { N: N.scale(D.c[0].inv()), D: Poly.const(1) };
  const g = pgcd(N, D); if (g.deg > 0) { N = N.divmod(g)[0]; D = D.divmod(g)[0]; }
  const k = D.lc; return { N: N.scale(k.inv()), D: D.scale(k.inv()) };
}

/* ───────── ildizlar ───────── */
const divisors = (n) => { n = Math.abs(n); const r = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { r.push(i); if (i * i !== n) r.push(n / i); } return r.sort((a, b) => a - b); };
// Ratsional ildizlar (karralisi bilan) va qolgan ko'phad
export function rationalRoots(p) {
  const roots = []; let rest = p;
  if (!p.isExact() || p.deg < 1) return { roots, rest };
  // x^k ni ajratish
  while (rest.deg > 0 && rest.c[0].isZero()) { roots.push(Q.of(0)); rest = new Poly(rest.c.slice(1)); }
  let guard = 0;
  for (;;) {
    if (rest.deg < 1 || guard++ > 20) break;
    const [, pr] = rest.primitive(); const a0 = pr.c[0].n, an = pr.lc.n;
    if (Math.abs(a0) > 1e7 || Math.abs(an) > 1e7) break;
    let found = null;
    outer: for (const pnum of divisors(a0)) for (const q of divisors(an)) for (const s of [1, -1]) {
      const r = new Q(s * pnum, q); if (pr.evalQ(r).isZero()) { found = r; break outer; }
    }
    if (!found) break;
    roots.push(found); rest = rest.divmod(new Poly([found.neg(), 1]))[0];
  }
  return { roots, rest };
}
// Kvadrat: aniq ildizlar (Surd) yoki haqiqiy ildiz yo'q
export function quadRoots(a, b, c) {
  a = Q.of(a); b = Q.of(b); c = Q.of(c);
  const D = b.mul(b).sub(a.mul(c).mul(4));
  if (D.sign() < 0) return { D, roots: [] };
  const p = b.neg().div(a.mul(2)), q = Q.of(1).div(a.mul(2));
  if (D.isZero()) return { D, roots: [new Surd(p)] };
  const s1 = Surd.from(p, q, D), s2 = Surd.from(p, q.neg(), D);
  if (!s1) { const sd = Math.sqrt(D.v); return { D, roots: [new Surd(new Q(p.v - sd * Math.abs(q.v), 1, true)), new Surd(new Q(p.v + sd * Math.abs(q.v), 1, true))] }; }
  return { D, roots: [s1, s2].sort((u, v) => u.v - v.v) };
}
// Har qanday ko'phadning haqiqiy ildizlari (raqamli): kritik nuqtalar orasida bisektsiya
export function realRoots(p) {
  if (p.deg < 1) return [];
  if (p.deg === 1) return [-p.coef(0).v / p.coef(1).v];
  const crit = realRoots(p.deriv()).sort((a, b) => a - b);
  const B = 1 + Math.max(...p.c.slice(0, -1).map((q) => Math.abs(q.v / p.lc.v)));
  const pts = [-B, ...crit.filter((v) => v > -B && v < B), B];
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    let lo = pts[i], hi = pts[i + 1], flo = p.eval(lo), fhi = p.eval(hi);
    if (Math.abs(flo) < 1e-10) { out.push(lo); continue; }
    if (flo * fhi > 0) continue;
    for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2, fm = p.eval(m); if (flo * fm <= 0) { hi = m; } else { lo = m; flo = fm; } }
    out.push((lo + hi) / 2);
  }
  if (Math.abs(p.eval(pts[pts.length - 1])) < 1e-10) out.push(pts[pts.length - 1]);
  // takroriylarni olib tashlash
  return out.sort((a, b) => a - b).filter((v, i, A) => !i || Math.abs(v - A[i - 1]) > 1e-7).map((v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) : v));
}
// To'liq omillarga ajratish (Q ustida): k · Π (omil)^karrali
export function factorPoly(p) {
  const [k, pr] = p.primitive(); const factors = [];
  const { roots, rest } = rationalRoots(pr);
  const cnt = new Map(); roots.forEach((r) => { const s = r.toString(); cnt.set(s, [r, (cnt.get(s)?.[1] || 0) + 1]); });
  let lead = Q.of(1);
  for (const [r, m] of cnt.values()) {
    const lin = new Poly([-r.n, r.d]);   // (d·x − n)
    factors.push({ p: lin, m }); lead = lead.mul(new Q(r.d).pow(m));
  }
  let restP = rest; if (restP.deg >= 1) { const [rk, rp] = restP.primitive(); restP = rp; lead = lead.mul(rk.inv()); }
  // rest·lead ni hisobga olish: pr = Π lin^m · rest_original; rest_original = rk·rp
  const total = k.mul(pr.lc.div(Q.of(1)));
  if (restP.deg >= 1) factors.push({ p: restP, m: 1 });
  // umumiy koeffitsiyentni tekshirib hisoblash
  let prod = Poly.const(1); factors.forEach((f) => { prod = prod.mul(f.p.pow(f.m)); });
  const kk = p.lc.div(prod.lc);
  void total; void lead;
  return { k: kk, factors };
}
