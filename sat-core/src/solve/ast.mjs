// Ifoda daraxti: tahlil (oddiy matn → AST), TeX va oddiy matn chiqarish, raqamli hisoblash, kanonik soddalashtirish.
// Tugunlar: {t:'num',q} {t:'v',n} {t:'c',n:'pi'|'e'} {t:'add',a:[]} {t:'mul',a:[]} {t:'pow',b,e} {t:'fn',f,a}
// Ayirish → add + (−1)·x; bo'lish → x·y^(−1).
import { Q, qTex } from './q.mjs';

export const num = (x) => ({ t: 'num', q: Q.of(x) });
export const V = (n) => ({ t: 'v', n });
export const add = (...a) => ({ t: 'add', a });
export const mul = (...a) => ({ t: 'mul', a });
export const pow = (b, e) => ({ t: 'pow', b, e: typeof e === 'number' || e instanceof Q ? num(e) : e });
export const fn = (f, a) => ({ t: 'fn', f, a });
export const neg = (a) => mul(num(-1), a);
export const div = (a, b) => mul(a, pow(b, -1));
export const sub = (a, b) => add(a, neg(b));

const FNS = ['sqrt', 'abs', 'ln', 'log', 'sin', 'cos', 'tan', 'exp', 'cbrt'];
const REL = ['<=', '>=', '!=', '=', '<', '>'];

/* ───────── tokenlar ───────── */
export function tokenize(src) {
  const s = String(src).replace(/[−–]/g, '-').replace(/[·×∙⋅]/g, '*').replace(/÷/g, '/').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=')
    .replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\*\*/g, '^').replace(/²/g, '^2').replace(/³/g, '^3');
  const out = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; const t = s.slice(i, j); if ((t.match(/\./g) || []).length > 1 || t === '.') throw new Error(`Noto'g'ri son: ${t}`); out.push({ k: 'n', v: t }); i = j; continue; }
    if (/[A-Za-zθ]/.test(c)) {
      let j = i; while (j < s.length && /[A-Za-zθ]/.test(s[j])) j++;
      let w = s.slice(i, j); i = j;
      // ma'lum funksiya/konstantalarni ajratib, qolgan harflarni bitta-bitta o'zgaruvchi qilish (xy → x·y)
      while (w) {
        const f = FNS.concat(['pi']).sort((a, b) => b.length - a.length).find((n) => w.startsWith(n));
        if (f) { out.push(f === 'pi' ? { k: 'c', v: 'pi' } : { k: 'f', v: f }); w = w.slice(f.length); continue; }
        out.push(w[0] === 'e' ? { k: 'c', v: 'e' } : { k: 'id', v: w[0] }); w = w.slice(1);
      }
      continue;
    }
    const two = s.slice(i, i + 2);
    if (['<=', '>=', '!='].includes(two)) { out.push({ k: 'rel', v: two }); i += 2; continue; }
    if ('=<>'.includes(c)) { out.push({ k: 'rel', v: c }); i++; continue; }
    if ('+-*/^(),|!;[]{}%'.includes(c)) { out.push({ k: 'op', v: c === '[' || c === '{' ? '(' : c === ']' || c === '}' ? ')' : c }); i++; continue; }
    throw new Error(`Tanilmagan belgi: ${c}`);
  }
  return out;
}

/* ───────── tahlilchi ───────── */
export function parseExpr(src) {
  const tk = typeof src === 'string' ? tokenize(src) : src; let p = 0;
  const peek = () => tk[p], next = () => tk[p++];
  const isOp = (v) => tk[p] && tk[p].k === 'op' && tk[p].v === v;
  const expect = (v) => { if (!isOp(v)) throw new Error(v === ')' ? 'Qavs yopilmagan' : v === '|' ? 'Modul belgisi yopilmagan' : `Kutilgan: ${v}`); p++; };
  let absDepth = 0;
  function expr() {
    let terms = [term()];
    while (isOp('+') || isOp('-')) { const o = next().v; const t = term(); terms.push(o === '-' ? neg(t) : t); }
    return terms.length === 1 ? terms[0] : add(...terms);
  }
  function term() {
    let f = [unary()];
    for (;;) {
      if (isOp('*')) { next(); f.push(unary()); continue; }
      if (isOp('/')) { next(); f.push(pow(unary(), -1)); continue; }
      const t = peek();
      // yashirin ko'paytirish: 2x, 2(x+1), (x+1)(x−1), x sqrt(x)
      if (t && (t.k === 'n' || t.k === 'id' || t.k === 'c' || t.k === 'f' || (t.k === 'op' && t.v === '(') || (t.k === 'op' && t.v === '|' && absDepth === 0))) { f.push(power()); continue; }
      break;
    }
    return f.length === 1 ? f[0] : mul(...f);
  }
  function unary() {
    if (isOp('-')) { next(); const a = unary(); return a.t === 'num' ? num(a.q.neg()) : neg(a); }
    if (isOp('+')) { next(); return unary(); }
    return power();
  }
  function power() {
    let b = postfix();
    if (isOp('^')) { next(); const e = unary(); return pow(b, e); }
    return b;
  }
  function postfix() {
    let a = primary();
    while (isOp('!')) { next(); a = fn('fact', a); }
    if (isOp('%')) { next(); a = mul(a, num(new Q(1, 100))); }
    return a;
  }
  function primary() {
    const t = next(); if (!t) throw new Error("Ifoda to'liq emas");
    if (t.k === 'n') return num(t.v.includes('.') ? Q.dec(t.v) : Q.of(Number(t.v)));
    if (t.k === 'id') return V(t.v);
    if (t.k === 'c') return { t: 'c', n: t.v };
    if (t.k === 'f') {
      let a;
      if (isOp('(')) { next(); a = expr(); expect(')'); }
      else if (isOp('^')) {   // sin^2(x) kabi
        next(); const e = unary(); expect('('); const x = expr(); expect(')'); return pow(fnNode(t.v, x), e);
      } else a = power();
      return fnNode(t.v, a);
    }
    if (t.k === 'op' && t.v === '(') { const e = expr(); expect(')'); return e; }
    if (t.k === 'op' && t.v === '|') { absDepth++; const e = expr(); absDepth--; expect('|'); return fn('abs', e); }
    throw new Error(`Kutilmagan belgi: ${t.v}`);
  }
  function fnNode(f, a) {
    if (f === 'sqrt') return fn('sqrt', a);
    if (f === 'cbrt') return pow(a, new Q(1, 3));
    if (f === 'exp') return pow({ t: 'c', n: 'e' }, a);
    return fn(f, a);
  }
  const e = expr();
  return { ast: e, rest: tk.slice(p) };
}
export function parse(src) {
  const { ast, rest } = parseExpr(src);
  if (rest.length) throw new Error(`Ortiqcha belgilar: ${rest.map((t) => t.v).join(' ')}`);
  return ast;
}
// Munosabat: "2x+3 = 7" → {lhs, rel, rhs}; munosabatsiz → {expr}
export function parseRel(src) {
  const tk = tokenize(src);
  const idx = tk.map((t, i) => (t.k === 'rel' ? i : -1)).filter((i) => i >= 0);
  if (!idx.length) return { expr: parse(tk) };
  if (idx.length === 2) {   // a < x < b
    const [i, j] = idx;
    return { chain: true, a: parse(tk.slice(0, i)), r1: tk[i].v, mid: parse(tk.slice(i + 1, j)), r2: tk[j].v, b: parse(tk.slice(j + 1)) };
  }
  if (idx.length > 2) throw new Error("Bitta tenglik yoki tengsizlik bo'lsin");
  const i = idx[0]; if (!i || i === tk.length - 1) throw new Error('Tenglikning ikki tomoni ham kerak');
  return { lhs: parse(tk.slice(0, i)), rel: tk[i].v, rhs: parse(tk.slice(i + 1)) };
}

/* ───────── yordamchilar ───────── */
export const isNum = (a) => a.t === 'num';
export const vars = (a, s = new Set()) => {
  if (a.t === 'v') s.add(a.n);
  else if (a.t === 'add' || a.t === 'mul') a.a.forEach((x) => vars(x, s));
  else if (a.t === 'pow') { vars(a.b, s); vars(a.e, s); }
  else if (a.t === 'fn') vars(a.a, s);
  return s;
};
export const has = (a, pred) => {
  if (pred(a)) return true;
  if (a.t === 'add' || a.t === 'mul') return a.a.some((x) => has(x, pred));
  if (a.t === 'pow') return has(a.b, pred) || has(a.e, pred);
  if (a.t === 'fn') return has(a.a, pred);
  return false;
};
export const dependsOn = (a, x) => has(a, (n) => n.t === 'v' && n.n === x);
export function subst(a, x, b) {
  if (a.t === 'v' && a.n === x) return b;
  if (a.t === 'add') return add(...a.a.map((y) => subst(y, x, b)));
  if (a.t === 'mul') return mul(...a.a.map((y) => subst(y, x, b)));
  if (a.t === 'pow') return pow(subst(a.b, x, b), subst(a.e, x, b));
  if (a.t === 'fn') return fn(a.f, subst(a.a, x, b));
  return a;
}

/* ───────── raqamli hisoblash ───────── */
export function evalAst(a, env = {}) {
  switch (a.t) {
    case 'num': return a.q.v;
    case 'v': return a.n in env ? env[a.n] : NaN;
    case 'c': return a.n === 'pi' ? Math.PI : Math.E;
    case 'add': return a.a.reduce((s, x) => s + evalAst(x, env), 0);
    case 'mul': return a.a.reduce((s, x) => s * evalAst(x, env), 1);
    case 'pow': {
      const b = evalAst(a.b, env), e = evalAst(a.e, env);
      if (b < 0 && !Number.isInteger(e)) { const q = 1 / e; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-b, e); }
      return Math.pow(b, e);
    }
    case 'fn': {
      const x = evalAst(a.a, env);
      switch (a.f) {
        case 'sqrt': return Math.sqrt(x); case 'abs': return Math.abs(x); case 'ln': return Math.log(x); case 'log': return Math.log10(x);
        case 'sin': return Math.sin(x); case 'cos': return Math.cos(x); case 'tan': return Math.tan(x);
        case 'fact': { if (x < 0 || x !== Math.floor(x) || x > 170) return NaN; let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; }
        default: return NaN;
      }
    }
    default: return NaN;
  }
}

/* ───────── kanonik soddalashtirish ─────────
   Yassilash, sonlarni hisoblash, o'xshash hadlarni (koef·monom) birlashtirish, bir xil asosli darajalarni qo'shish.
   To'liq CAS emas — ko'phad/ratsional ishlar poly.mjs da. */
export function key(a) {
  switch (a.t) {
    case 'num': return '#' + a.q.toString();
    case 'v': return a.n; case 'c': return '@' + a.n;
    case 'add': return '+(' + a.a.map(key).sort().join(',') + ')';
    case 'mul': return '*(' + a.a.map(key).sort().join(',') + ')';
    case 'pow': return '^(' + key(a.b) + ',' + key(a.e) + ')';
    case 'fn': return a.f + '(' + key(a.a) + ')';
  }
  return '?';
}
export function simplify(a) {
  if (a.t === 'add') {
    const items = []; a.a.map(simplify).forEach((x) => (x.t === 'add' ? items.push(...x.a) : items.push(x)));
    let c = Q.of(0); const terms = new Map();
    for (const it of items) {
      if (it.t === 'num') { c = c.add(it.q); continue; }
      const [k, rest] = splitCoef(it); const kk = key(rest);
      const prev = terms.get(kk); terms.set(kk, prev ? [prev[0].add(k), rest] : [k, rest]);
    }
    const out = [];
    for (const [k, rest] of terms.values()) { if (k.isZero()) continue; out.push(k.isOne() ? rest : rest.t === 'mul' ? mul(num(k), ...rest.a) : mul(num(k), rest)); }
    if (!c.isZero() || !out.length) out.push(num(c));
    return out.length === 1 ? out[0] : add(...out);
  }
  if (a.t === 'mul') {
    const items = []; a.a.map(simplify).forEach((x) => (x.t === 'mul' ? items.push(...x.a) : items.push(x)));
    let c = Q.of(1); const pw = new Map();
    for (const it of items) {
      if (it.t === 'num') { c = c.mul(it.q); continue; }
      const [b, e] = it.t === 'pow' && it.e.t === 'num' ? [it.b, it.e.q] : [it, Q.of(1)];
      if (b.t === 'num' && e.isInt()) { c = c.mul(b.q.pow(e.n)); continue; }
      const kk = key(b); const prev = pw.get(kk); pw.set(kk, prev ? [b, prev[1].add(e)] : [b, e]);
    }
    if (c.isZero()) return num(0);
    const out = [];
    for (const [b, e] of pw.values()) { if (e.isZero()) continue; out.push(e.isOne() ? b : pow(b, num(e))); }
    if (!c.isOne() || !out.length) out.unshift(num(c));
    return out.length === 1 ? out[0] : mul(...out);
  }
  if (a.t === 'pow') {
    const b = simplify(a.b), e = simplify(a.e);
    if (e.t === 'num') {
      if (e.q.isZero()) return num(1);
      if (e.q.isOne()) return b;
      if (b.t === 'num' && e.q.isInt()) return num(b.q.pow(e.q.n));
      if (b.t === 'pow' && b.e.t === 'num' && e.q.isInt()) return simplify(pow(b.b, num(b.e.q.mul(e.q))));
      if (b.t === 'mul' && e.q.isInt()) return simplify(mul(...b.a.map((x) => pow(x, e))));
    }
    return pow(b, e);
  }
  if (a.t === 'fn') {
    const x = simplify(a.a);
    if (a.f === 'abs' && x.t === 'num') return num(x.q.abs());
    if (a.f === 'sqrt' && x.t === 'num' && !x.q.ap && x.q.sign() >= 0) {
      const r = Math.sqrt(x.q.n), s = Math.sqrt(x.q.d);
      if (Number.isInteger(r) && Number.isInteger(s)) return num(new Q(r, s));
    }
    return fn(a.f, x);
  }
  return a;
}
function splitCoef(a) {   // 3x²y → [3, x²y]
  if (a.t === 'mul' && a.a[0].t === 'num') { const r = a.a.slice(1); return [a.a[0].q, r.length === 1 ? r[0] : mul(...r)]; }
  return [Q.of(1), a];
}

/* ───────── TeX ───────── */
const prec = (a) => (a.t === 'add' ? 1 : a.t === 'mul' ? 2 : a.t === 'num' && (a.q.sign() < 0 || (!a.q.ap && a.q.d !== 1)) ? 2 : a.t === 'pow' ? 4 : 5);
const VARTEX = (n) => (n === 'θ' ? '\\theta' : n);
export function tex(a, opt = {}) {
  switch (a.t) {
    case 'num': return qTex(a.q);
    case 'v': return VARTEX(a.n);
    case 'c': return a.n === 'pi' ? '\\pi' : 'e';
    case 'add': {
      const parts = orderTerms(a.a, opt.var);
      let s = '';
      parts.forEach((t, i) => {
        const [k, rest] = splitSigned(t); const ka = k.abs();
        const body = rest === null ? qTex(ka) : ka.isOne() ? wrap(rest, 2, opt) : tex(rest.t === 'mul' ? mul(num(ka), ...rest.a) : mul(num(ka), rest), opt);
        s += (k.sign() < 0 ? '-' : i ? '+' : '') + body;
      });
      return s;
    }
    case 'mul': {
      // sur'at / maxraj
      const nu = [], de = []; let c = Q.of(1);
      for (const f of a.a) {
        if (f.t === 'num') c = c.mul(f.q);
        else if (f.t === 'pow' && f.e.t === 'num' && f.e.q.sign() < 0) de.push(f.e.q.eq(-1) ? f.b : pow(f.b, num(f.e.q.neg())));
        else nu.push(f);
      }
      const sign = c.sign() < 0 ? '-' : ''; const ca = c.abs();
      const cn = ca.ap ? ca : new Q(ca.n), cd = ca.ap ? Q.of(1) : new Q(ca.d);
      const prod = (list, k, solo) => {
        if (solo && k.isOne() && list.length === 1) return tex(list[0], opt);
        let s = k.isOne() && list.length ? '' : qTex(k);
        list.forEach((f, i) => { const w = wrap(f, 2, opt); s += (s && (needsDot(f) || /^[0-9]/.test(w)) ? '\\cdot ' : '') + w; });
        return s || '1';
      };
      if (de.length || !cd.isOne()) return `${sign}\\frac{${prod(nu, cn, true)}}{${prod(de, cd, true)}}`;
      return sign + prod(nu, cn);
    }
    case 'pow': {
      if (a.e.t === 'num' && !a.e.q.ap && a.e.q.n === 1 && a.e.q.d === 2) return `\\sqrt{${tex(a.b, opt)}}`;
      if (a.e.t === 'num' && !a.e.q.ap && a.e.q.n === 1 && a.e.q.d > 2) return `\\sqrt[${a.e.q.d}]{${tex(a.b, opt)}}`;
      if (a.e.t === 'num' && a.e.q.sign() < 0) return `\\frac{1}{${a.e.q.eq(-1) ? tex(a.b, opt) : tex(pow(a.b, num(a.e.q.neg())), opt)}}`;
      const b = a.b.t === 'fn' && a.b.f !== 'abs' && a.b.f !== 'sqrt' ? `\\left(${tex(a.b, opt)}\\right)` : wrap(a.b, 5, opt);
      return `${b}^{${tex(a.e, opt)}}`;
    }
    case 'fn': {
      const x = tex(a.a, opt);
      if (a.f === 'sqrt') return `\\sqrt{${x}}`;
      if (a.f === 'abs') return `\\left|${x}\\right|`;
      if (a.f === 'fact') return `${wrap(a.a, 5, opt)}!`;
      return `\\${a.f}\\left(${x}\\right)`;
    }
  }
  return '?';
}
const coefTex = (k) => qTex(k);
const needsDot = (f) => f.t === 'num' || (f.t === 'pow' && f.b.t === 'num');
function wrap(a, p, opt) { const s = tex(a, opt); return prec(a) < p ? `\\left(${s}\\right)` : s; }
function splitSigned(t) {   // had → [koef, qolgan] (qolgan null — sof son)
  if (t.t === 'num') return [t.q, null];
  if (t.t === 'mul' && t.a[0].t === 'num') { const r = t.a.slice(1); return [t.a[0].q, r.length === 1 ? r[0] : mul(...r)]; }
  return [Q.of(1), t];
}
function degIn(t, x) {
  if (t.t === 'v') return t.n === x ? 1 : 0;
  if (t.t === 'pow' && t.e.t === 'num') return degIn(t.b, x) * t.e.q.v;
  if (t.t === 'mul') return t.a.reduce((s, f) => s + degIn(f, x), 0);
  return 0;
}
function orderTerms(terms, x) {   // darajasi kamayib boradi, son oxirida
  const xs = x || [...terms.reduce((s, t) => vars(t, s), new Set())].sort()[0];
  if (!xs) return terms;
  return terms.map((t, i) => [t, i]).sort((A, B) => {
    const a = A[0], b = B[0];
    if (a.t === 'num' && b.t !== 'num') return 1; if (b.t === 'num' && a.t !== 'num') return -1;
    return degIn(b, xs) - degIn(a, xs) || A[1] - B[1];
  }).map((p) => p[0]);
}

/* ───────── oddiy matn (grafik kalkulyator uchun) ───────── */
export function plain(a) {
  switch (a.t) {
    case 'num': return a.q.ap ? String(+a.q.v.toPrecision(12)) : a.q.d === 1 ? `${a.q.n}` : `(${a.q.n}/${a.q.d})`;
    case 'v': return a.n; case 'c': return a.n === 'pi' ? 'pi' : 'e';
    case 'add': return '(' + a.a.map(plain).join('+').replace(/\+\(-/g, '+(-') + ')';
    case 'mul': return '(' + a.a.map(plain).join('*') + ')';
    case 'pow': return `(${plain(a.b)})^(${plain(a.e)})`;
    case 'fn': return a.f === 'fact' ? `(${plain(a.a)})!` : `${a.f}(${plain(a.a)})`;
  }
  return '';
}
