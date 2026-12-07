// Sonli ifodani maktabdagidek bosqichma-bosqich hisoblash: qavslar → daraja/ildiz → ko'paytirish/bo'lish → qo'shish/ayirish.
// Amallar asl ko'rinishida saqlanadi (ayirish — ayirish, bo'lish — bo'lish), har qadamda bitta daraja bajariladi.
import { Q, lcm } from './q.mjs';
import { tokenize } from './ast.mjs';
import { step, valTex } from './util.mjs';

// tugunlar: {n:Q} | {op, a, b} | {neg:x} | {par:x} | {fn, a} | {fact:x} | {pct:x}
export function parseArith(src) {
  const tk = tokenize(src); let p = 0;
  const isOp = (v) => tk[p] && tk[p].k === 'op' && tk[p].v === v;
  const expr = () => { let l = term(); while (isOp('+') || isOp('-')) { const op = tk[p++].v; l = { op, a: l, b: term() }; } return l; };
  const term = () => { let l = unary(); for (;;) { if (isOp('*') || isOp('/')) { const op = tk[p++].v; const b = unary(); if (op === '/' && isLitInt(l) && isLitInt(b) && gcdI(l.n.n, b.n.n) === 1 && b.n.n > 1) { l = { n: new Q(l.n.n, b.n.n) }; continue; } l = { op, a: l, b }; continue; } const t = tk[p]; if (t && ((t.k === 'op' && t.v === '(') || t.k === 'f' || t.k === 'c')) { l = { op: '*', a: l, b: unary() }; continue; } break; } return l; };
  const unary = () => { if (isOp('-')) { p++; return { neg: unary() }; } if (isOp('+')) { p++; return unary(); } return power(); };
  const power = () => { const b = postfix(); if (isOp('^')) { p++; return { op: '^', a: b, b: unary() }; } return b; };
  const postfix = () => { let a = prim(); for (;;) { if (isOp('!')) { p++; a = { fact: a }; continue; } if (isOp('%')) { p++; a = { pct: a }; continue; } break; } return a; };
  const prim = () => {
    const t = tk[p++]; if (!t) throw new Error("Ifoda to'liq emas");
    if (t.k === 'n') return { n: t.v.includes('.') ? Q.dec(t.v) : Q.of(Number(t.v)) };
    if (t.k === 'c') return { n: new Q(t.v === 'pi' ? Math.PI : Math.E, 1, true), sym: t.v };
    if (t.k === 'f') { let a; if (isOp('(')) { p++; a = expr(); if (!isOp(')')) throw new Error('Qavs yopilmagan'); p++; } else a = power(); return { fn: t.v, a }; }
    if (t.k === 'op' && t.v === '(') { const e = expr(); if (!isOp(')')) throw new Error('Qavs yopilmagan'); p++; return { par: e }; }
    if (t.k === 'op' && t.v === '|') { const e = expr(); if (!isOp('|')) throw new Error('Modul yopilmagan'); p++; return { fn: 'abs', a: e }; }
    throw new Error(`Kutilmagan: ${t.v}`);
  };
  const e = expr(); if (p < tk.length) throw new Error('Ortiqcha belgilar');
  return e;
}
const isN = (n) => n && n.n !== undefined;
const DEC = { on: false };
function numT(q) {   // kiritishda o'nli kasr bo'lsa, natijalar ham o'nli (chekli bo'lsa)
  if (DEC.on && !q.ap && q.d !== 1) { let d = q.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; if (d === 1) return String(+(q.n / q.d).toPrecision(12)); }
  return valTex(q);
}
const isLitInt = (n) => isN(n) && !n.sym && n.n.isInt();
const gcdI = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
export function atex(n, parentPrec = 0, right = false) {
  if (isN(n)) { if (n.sym) return n.sym === 'pi' ? '\\pi' : 'e'; const t = numT(n.n); const frac = !n.n.ap && n.n.d !== 1 && !DEC.on; return (n.n.sign() < 0 && parentPrec > 0 && !(parentPrec === 1 && !right)) || (frac && parentPrec >= 4) ? `\\left(${t}\\right)` : t; }
  if (n.par) return `\\left(${atex(n.par)}\\right)`;
  if (n.neg) { const t = `-${atex(n.neg, 2)}`; return parentPrec > 0 ? `\\left(${t}\\right)` : t; }
  if (n.fn) return n.fn === 'sqrt' ? `\\sqrt{${atex(n.a)}}` : n.fn === 'abs' ? `\\left|${atex(n.a)}\\right|` : `\\${n.fn}\\left(${atex(n.a)}\\right)`;
  if (n.fact) return `${atex(n.fact, 4)}!`;
  if (n.pct) return `${atex(n.pct, 4)}\\%`;
  const pr = PREC[n.op]; let s;
  if (n.op === '^') s = `${atex(n.a, 4)}^{${atex(n.b)}}`;
  else s = `${atex(n.a, pr)} ${{ '+': '+', '-': '-', '*': '\\cdot', '/': ':' }[n.op]} ${atex(n.b, pr + (n.op === '-' || n.op === '/' ? 0.5 : 0), true)}`;
  return pr < parentPrec || (right && pr === parentPrec && pr < 3 && parentPrec % 1) ? `\\left(${s}\\right)` : s;
}
const val = (n) => n.n;
function apply(op, a, b) {
  if (op === '+') return a.add(b); if (op === '-') return a.sub(b); if (op === '*') return a.mul(b);
  if (op === '/') { if (b.isZero()) throw new Error("Nolga bo'lib bo'lmaydi"); return a.div(b); }
  if (op === '^') { if (b.isInt()) return a.pow(b.n); if (!a.ap && !b.ap && a.sign() >= 0) { const r = Math.pow(a.n, 1 / b.d), s = Math.pow(a.d, 1 / b.d); if (Math.abs(r - Math.round(r)) < 1e-9 && Math.abs(s - Math.round(s)) < 1e-9) return new Q(Math.round(r), Math.round(s)).pow(b.n); } return new Q(Math.pow(a.v, b.v), 1, true); }
}
function fnVal(f, x) {
  if (f === 'sqrt') { if (x.sign() < 0) throw new Error("Manfiy sondan kvadrat ildiz olinmaydi (haqiqiy sonlarda)"); if (!x.ap) { const r = Math.sqrt(x.n), s = Math.sqrt(x.d); if (Number.isInteger(r) && Number.isInteger(s)) return new Q(r, s); } return new Q(Math.sqrt(x.v), 1, true); }
  if (f === 'abs') return x.abs();
  const v = { ln: Math.log, log: Math.log10, sin: Math.sin, cos: Math.cos, tan: Math.tan }[f]; return new Q(v ? v(x.v) : NaN, 1, true);
}
// bitta qadam: eng ichki qavsda (yoki qavssiz qismda) eng yuqori darajadagi amallar bajariladi
function reduce(n, notes) {
  // 1) qavsli guruhlar: ichida qavs yo'q bo'lgan, son bo'lmagan qavslarni toraytirish
  const innerPar = (m) => m.par && !hasPar(m.par);
  if (hasPar(n)) {
    let changed = false;
    const go = (m) => {
      if (m.par && innerPar(m)) { if (isN(m.par)) { changed = true; return m.par; } const r = level(m.par, notes); changed = changed || r !== m.par; return isN(r) ? r : { par: r }; }
      return map(m, go);
    };
    const r = go(n); if (changed) return { node: r, rule: 'Qavs ichini hisoblaymiz' };
  }
  const r = level(n, notes); return { node: r, rule: notes.rule };
}
function hasPar(n) { if (!n || isN(n)) return false; if (n.par) return true; return [n.a, n.b, n.neg, n.fact, n.pct].some(hasPar); }
function map(m, f) { if (isN(m)) return m; const o = { ...m }; for (const k of ['a', 'b', 'neg', 'par', 'fact', 'pct']) if (m[k]) o[k] = f(m[k]); return o; }
function level(n, notes) {
  // eng yuqori darajadagi amalni topish: funksiya/daraja/faktorial/foiz/manfiy → ko'paytirish/bo'lish → qo'shish/ayirish
  const lv = (m) => (isN(m) ? 9 : m.fn || m.fact || m.pct ? 0 : m.op === '^' ? 0 : m.neg ? (isN(m.neg) ? -1 : 9) : m.op === '*' || m.op === '/' ? 1 : m.op ? 2 : 9);
  const readyN = (m) => (m.fn ? isN(m.a) : m.fact ? isN(m.fact) : m.pct ? isN(m.pct) : m.neg ? isN(m.neg) : m.op ? isN(m.a) && isN(m.b) : false);
  let best = 9; const scan = (m) => { if (isN(m) || m.par) return; if (readyN(m)) best = Math.min(best, lv(m)); [m.a, m.b, m.neg, m.fact, m.pct].forEach((c) => c && scan(c)); };
  scan(n);
  if (best === 9) return n;
  notes.rule = best <= 0 ? 'Daraja va ildizlarni hisoblaymiz' : best === 1 ? "Ko'paytirish va bo'lishni bajaramiz (chapdan o'ngga)" : "Qo'shish va ayirishni bajaramiz (chapdan o'ngga)";
  const go = (m) => {
    if (isN(m) || m.par) return m;
    const kids = map(m, go);
    if (readyN(kids) && lv(kids) <= best) {
      if (kids.neg) return { n: val(kids.neg).neg() };
      if (kids.fn) return { n: fnVal(kids.fn, val(kids.a)) };
      if (kids.fact) { const x = val(kids.fact); if (!x.isInt() || x.n < 0 || x.n > 170) throw new Error('Faktorial manfiy bo\'lmagan butun son uchun'); let r = 1; for (let i = 2; i <= x.n; i++) r *= i; return { n: Q.of(r) }; }
      if (kids.pct) return { n: val(kids.pct).div(100) };
      if (kids.op === '+' || kids.op === '-') {
        const a = val(kids.a), b = val(kids.b);
        if (!DEC.on && !a.ap && !b.ap && (a.d !== 1 || b.d !== 1) && a.d !== b.d) { const L = lcm(a.d, b.d); notes.extra = `\\frac{${a.n * (L / a.d)}}{${L}} ${kids.op} \\frac{${b.n * (L / b.d)}}{${L}}`; notes.extraNote = `Umumiy maxraj: ${L}.`; }
      }
      return { n: apply(kids.op, val(kids.a), val(kids.b)) };
    }
    return kids;
  };
  return go(n);
}
export function arithSteps(src) {
  DEC.on = /\d\.\d|^\.\d|[^\d]\.\d/.test(String(src));
  let n = parseArith(src); const steps = []; let guard = 0;
  while (!isN(n) && guard++ < 50) {
    const notes = {}; const before = atex(n), sb = JSON.stringify(n);
    const r = reduce(n, notes); n = r.node; const after = atex(n);
    if (JSON.stringify(n) === sb) break;
    if (after === before) continue;   // ko'rinishi o'zgarmagan ichki qadam (masalan −9 sonining belgisi)
    steps.push(step(r.rule, notes.extra ? `${notes.extra} = ${after}` : after, notes.extraNote || ''));
  }
  if (!isN(n)) throw new Error('Hisoblab bo\'lmadi');
  return { value: n.n, steps, input: atex(parseArith(src)), dec: DEC.on, valT: numT(n.n) };
}
