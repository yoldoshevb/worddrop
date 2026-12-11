// mathx — Daftar va Grafik laboratoriyasi uchun matematik tahlilchi.
// LaTeX (MathLive'dan) yoki oddiy yozuvni AST'ga aylantiradi, tezkor JS funksiyaga kompilyatsiya qiladi
// va qatorning turini aniqlaydi: 2D/3D funksiya, oshkormas egri/sirt, parametrik egri/sirt, qutb, sferik,
// silindrik, nuqta, parametr, qiymat. Notanish harf — parametr (slayder), notanish funksiya — ko'paytma.
// Hech qachon «belgi topilmadi» demaydi: tushunmagan belgini tashlab ketadi yoki parametrga aylantiradi.

/* ───────── 1. LaTeX → oddiy yozuv ───────── */
const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', rho: 'ρ', varrho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω' };
const FUNCS = ['arcsinh', 'arccosh', 'arctanh', 'arsinh', 'arcosh', 'artanh', 'arcsin', 'arccos', 'arctan', 'arccot', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'coth', 'sech', 'csch', 'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'exp', 'log', 'ln', 'lg', 'sqrt', 'root', 'abs', 'floor', 'ceil', 'round', 'sign', 'sgn', 'min', 'max', 'mod', 'gcd', 'lcm', 'erf'];

function group(s, i) {            // s[i] === '{' → [ichki matn, keyingi indeks]
  let d = 0;
  for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) return [s.slice(i + 1, j), j + 1]; } }
  return [s.slice(i + 1), s.length];
}
function arg(s, i) {               // LaTeX argumenti: {…} yoki bitta belgi / buyruq
  while (s[i] === ' ') i++;
  if (s[i] === '{') return group(s, i);
  if (s[i] === '\\') { const m = s.slice(i).match(/^\\[a-zA-Z]+/); if (m) return [m[0], i + m[0].length]; }
  return [s[i] || '', i + 1];
}
export function latexToPlain(src) {
  let s = String(src || '');
  if (!/[\\{}]/.test(s)) return s;
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const m = s.slice(i).match(/^\\([a-zA-Z]+|.)/); const cmd = m ? m[1] : ''; i += m ? m[0].length : 1;
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac' || cmd === 'cfrac') { const [a, j] = arg(s, i); const [b, k] = arg(s, j); out += `((${latexToPlain(a)})/(${latexToPlain(b)}))`; i = k; continue; }
      if (cmd === 'sqrt') {
        let n = null; while (s[i] === ' ') i++;
        if (s[i] === '[') { const e = s.indexOf(']', i); n = s.slice(i + 1, e); i = e + 1; }
        const [a, j] = arg(s, i); i = j; out += n ? `root(${latexToPlain(n)},${latexToPlain(a)})` : `sqrt(${latexToPlain(a)})`; continue;
      }
      if (cmd === 'left' || cmd === 'right' || cmd === 'big' || cmd === 'Big' || cmd === 'bigl' || cmd === 'bigr' || cmd === 'Bigl' || cmd === 'Bigr') {
        while (s[i] === ' ') i++;
        if (s[i] === '.') { i++; continue; }
        if (s[i] === '\\') { const m2 = s.slice(i).match(/^\\(\{|\}|vert|lvert|rvert|\||langle|rangle|lbrace|rbrace)/); if (m2) { i += m2[0].length; out += { '{': '{', '}': '}', vert: '|', lvert: '|', rvert: '|', '|': '‖', langle: '(', rangle: ')', lbrace: '{', rbrace: '}' }[m2[1]]; continue; } }
        continue;
      }
      if (cmd === 'operatorname' || cmd === 'mathrm' || cmd === 'mathit' || cmd === 'mathbf' || cmd === 'boldsymbol' || cmd === 'vec' || cmd === 'overrightarrow' || cmd === 'bar' || cmd === 'hat') { const [a, j] = arg(s, i); out += latexToPlain(a); i = j; continue; }
      if (cmd === 'text' || cmd === 'textrm' || cmd === 'mbox') { const [, j] = arg(s, i); i = j; continue; }       // so'z — hisobga kirmaydi
      if (cmd === 'cdot' || cmd === 'times' || cmd === 'ast') { out += '*'; continue; }
      if (cmd === 'div') { out += '/'; continue; }
      if (cmd === 'pi') { out += 'π'; continue; }
      if (cmd === 'infty') { out += '∞'; continue; }
      if (cmd === 'le' || cmd === 'leq' || cmd === 'leqslant') { out += '<='; continue; }
      if (cmd === 'ge' || cmd === 'geq' || cmd === 'geqslant') { out += '>='; continue; }
      if (cmd === 'lt') { out += '<'; continue; }
      if (cmd === 'gt') { out += '>'; continue; }
      if (cmd === 'ne' || cmd === 'neq') { out += '='; continue; }
      if (cmd === 'circ' || cmd === 'degree') { out += '°'; continue; }
      if (cmd === 'pm') { out += '+'; continue; }
      if (cmd === 'mp') { out += '-'; continue; }
      if (cmd === '{' || cmd === 'lbrace') { out += '{'; continue; }
      if (cmd === '}' || cmd === 'rbrace') { out += '}'; continue; }
      if (cmd === '|' || cmd === 'vert' || cmd === 'mid') { out += '|'; continue; }
      if (cmd === ',' || cmd === ';' || cmd === ':' || cmd === '!' || cmd === ' ' || cmd === 'quad' || cmd === 'qquad') { continue; }
      if (cmd === 'exponentialE') { out += 'e'; continue; }
      if (GREEK[cmd]) { out += GREEK[cmd]; continue; }
      if (FUNCS.includes(cmd)) { out += cmd; continue; }
      continue;                                       // notanish buyruq — e'tiborsiz
    }
    if (c === '^') { const [a, j] = arg(s, i + 1); out += '^' + (a.length > 1 || /[\\{]/.test(a) ? `(${latexToPlain(a)})` : a); i = j; continue; }
    if (c === '_') { const [a, j] = arg(s, i + 1); out += `_(${latexToPlain(a)})`; i = j; continue; }   // pastki indeks doim qavsda: log_(2)8, x_(1)
    if (c === '{') { const [a, j] = group(s, i); out += `(${latexToPlain(a)})`; i = j; continue; }
    if (c === '}') { i++; continue; }
    out += c; i++;
  }
  return out;
}

/* ───────── 2. tokenlar ───────── */
const VARS1 = /[a-zA-Zα-ωΑ-Ω]/;
function tokenize(src) {
  const s = String(src).replace(/\s+/g, '').replace(/[·×∙⋅]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/²/g, '^2').replace(/³/g, '^3').replace(/√/g, 'sqrt').replace(/\*\*/g, '^').replace(/(\d),(\d{3})(?!\d)/g, '$1$2');
  const t = []; let i = 0;
  const fn = (j) => FUNCS.find((f) => s.startsWith(f, j) && !(f === 'sec' && s.startsWith('sech', j)) && !(f === 'cot' && s.startsWith('coth', j)));
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) { const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i); if (m && m[0] !== '.') { t.push({ k: 'n', v: parseFloat(m[1]) * (m[2] ? Math.pow(10, +m[2].slice(1)) : 1) }); i += m[0].length; continue; } i++; continue; }
    if (s.startsWith('<=', i) || s.startsWith('>=', i)) { t.push({ k: 'rel', v: s.slice(i, i + 2) }); i += 2; continue; }
    if (c === '<' || c === '>' || c === '=') { t.push({ k: 'rel', v: c }); i++; continue; }
    if (c === 'π') { t.push({ k: 'id', v: 'π' }); i++; continue; }
    if (c === '∞') { t.push({ k: 'n', v: Infinity }); i++; continue; }
    if (c === '°') { t.push({ k: 'op', v: '°' }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) {
      const f = fn(i);
      if (f) {
        i += f.length;
        if (f === 'log' && s[i] === '_') {          // log_2 x, log_(b) x — asos
          i++; let base;
          if (s[i] === '(') { let d = 0, j = i; for (; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') { d--; if (!d) break; } } base = s.slice(i + 1, j); i = j + 1; }
          else { base = s[i]; i++; }
          t.push({ k: 'f', v: 'log', base: parse(tokenize(base)).ast }); continue;
        }
        t.push({ k: 'f', v: f }); continue;
      }
      if (s.startsWith('pi', i) && !/[a-z]/i.test(s[i + 2] || '')) { t.push({ k: 'id', v: 'π' }); i += 2; continue; }
    }
    if (VARS1.test(c)) {
      let name = c; i++;
      if (s[i] === '_') {                      // x_1, a_n, x_(10)
        const m = s.slice(i + 1).match(/^(\(([A-Za-z0-9]+)\)|[A-Za-z0-9])/);
        if (m) { name += '_' + (m[2] || m[1]); i += 1 + m[0].length; }
      }
      t.push({ k: 'id', v: name }); continue;
    }
    if ('+-*/^(),[]{}|!;'.includes(c)) { t.push({ k: 'op', v: c === ';' ? ',' : c }); i++; continue; }
    if (c === '‖') { t.push({ k: 'op', v: '|' }); i++; continue; }
    i++;                                         // tushunilmagan belgi — tashlab ketiladi
  }
  return t;
}

/* ───────── 3. tahlilchi (AST) ─────────
   {n} {v} {neg:a} {op,a,b} {fn,args} {tup:[...]} {fact:a} */
function parse(tokens) {
  let i = 0, absDepth = 0;
  const peek = () => tokens[i], isOp = (v) => tokens[i] && tokens[i].k === 'op' && tokens[i].v === v;
  const startsAtom = () => { const t = tokens[i]; if (!t) return false; if (t.k === 'n' || t.k === 'id' || t.k === 'f') return true; if (t.k === 'op' && (t.v === '(' || t.v === '[')) return true; if (t.k === 'op' && t.v === '|' && absDepth === 0) return true; return false; };
  function expr() { let a = term(); while (isOp('+') || isOp('-')) { const o = tokens[i++].v; a = { op: o, a, b: term() }; } return a; }
  function term(noFn) {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) { const o = tokens[i++].v; a = { op: o, a, b: unary() }; continue; }
      if (startsAtom() && !(noFn && peek().k === 'f')) { a = { op: '*', a, b: power() }; continue; }
      return a;
    }
  }
  function unary() { if (isOp('-')) { i++; return { neg: unary() }; } if (isOp('+')) { i++; return unary(); } return power(); }
  function power() {
    let b = postfix();
    if (isOp('^')) { i++; const e = isOp('-') || isOp('+') ? unary() : postfix(); b = { op: '^', a: b, b: e }; }
    return b;
  }
  function postfix() { let a = atom(); while (isOp('!') || isOp('°')) { const o = tokens[i++].v; a = o === '!' ? { fact: a } : { op: '*', a, b: { n: Math.PI / 180 } }; } return a; }
  function list(close) {
    const items = []; if (isOp(close)) { i++; return items; }
    items.push(expr()); while (isOp(',')) { i++; items.push(expr()); }
    if (isOp(close)) i++;
    return items;
  }
  function atom() {
    const t = tokens[i];
    if (!t) return { n: NaN };
    if (t.k === 'n') { i++; return { n: t.v }; }
    if (t.k === 'id') {
      i++;
      if (isOp('(') && /^[a-zA-Z]$/.test(t.v) && !'xyztuvr'.includes(t.v)) {        // f(x) — foydalanuvchi funksiyasi bo'lishi mumkin
        const save = i; i++; const args = list(')');
        return { call: t.v, args, save };
      }
      return { v: t.v };
    }
    if (t.k === 'f') {
      i++;
      let pw = null;
      if (isOp('^')) { i++; pw = isOp('-') ? unary() : postfix(); }            // sin^2 x
      let args;
      if (isOp('(')) { i++; args = list(')'); }
      else args = [term(true)];                                                  // sin 2x, ln x
      let node = t.base ? { fn: 'logb', args, base: t.base } : { fn: t.v, args };
      if (pw) node = { op: '^', a: node, b: pw };
      return node;
    }
    if (t.k === 'op' && t.v === '(') { i++; const items = list(')'); return items.length === 1 ? items[0] : { tup: items }; }
    if (t.k === 'op' && t.v === '[') { i++; const items = list(']'); return items.length === 1 ? items[0] : { tup: items }; }
    if (t.k === 'op' && t.v === '{') { i++; const items = list('}'); return items.length === 1 ? items[0] : { tup: items }; }
    if (t.k === 'op' && t.v === '|') { i++; absDepth++; const a = expr(); absDepth--; if (isOp('|')) i++; return { fn: 'abs', args: [a] }; }
    i++; return atom();                                                          // ortiqcha belgi — o'tkazib yuboriladi
  }
  const out = expr();
  return { ast: out, rest: tokens.slice(i) };
}


/* ───────── 4. yuqori daraja: munosabat, cheklov ───────── */
export function parseRow(latex) {
  let plain = latexToPlain(latex);
  // {…} cheklovlari oxirida: y=x^2{x>0}
  const cons = []; plain = plain.replace(/\{([^{}]*[<>][^{}]*)\}\s*$/g, (m, c) => { cons.push(c); return ''; });
  const tk = tokenize(plain);
  // munosabat bo'yicha bo'lish (qavslardan tashqarida)
  const parts = [], rels = []; let d = 0, cur = [];
  for (const t of tk) {
    if (t.k === 'op' && '([{'.includes(t.v)) d++; if (t.k === 'op' && ')]}'.includes(t.v)) d--;
    if (t.k === 'rel' && d === 0) { parts.push(cur); rels.push(t.v); cur = []; } else cur.push(t);
  }
  parts.push(cur);
  const asts = parts.map((p) => parse(p).ast);
  return { plain, asts, rels, cons };
}

/* ───────── 5. kompilyatsiya ───────── */
const fact = (n) => { if (n < 0 || n !== Math.floor(n)) return gammaF(n + 1); if (n > 170) return Infinity; let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
function gammaF(z) { if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaF(1 - z)); z -= 1; const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61503916999185, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; let x = c[0]; for (let k = 1; k < g + 2; k++) x += c[k] / (z + k); const t = z + g + 0.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x; }
const erf = (x) => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
const gcd = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
const F1 = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: (x) => 1 / Math.tan(x), sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arccot: (x) => Math.PI / 2 - Math.atan(x),
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, coth: (x) => 1 / Math.tanh(x), sech: (x) => 1 / Math.cosh(x), csch: (x) => 1 / Math.sinh(x),
  arsinh: Math.asinh, arcosh: Math.acosh, artanh: Math.atanh, arcsinh: Math.asinh, arccosh: Math.acosh, arctanh: Math.atanh,
  exp: Math.exp, ln: Math.log, log: Math.log10, lg: Math.log10, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign, sgn: Math.sign, erf,
};
const pow = (a, b) => { if (a < 0 && b !== Math.round(b)) { const q = 1 / b; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-a, b); } return Math.pow(a, b); };

// vars: ['x','y',...] — pozitsion argumentlar; ctx.params — {a: 2}; ctx.funcs — {f: (…)=>…}
export function compile(ast, vars, ctx = {}) {
  const params = ctx.params || {}, funcs = ctx.funcs || {};
  const idx = Object.fromEntries(vars.map((v, k) => [v, k]));
  const c = (n) => compile(n, vars, ctx);
  if (!n0(ast)) return () => NaN;
  if ('n' in ast) { const v = ast.n; return () => v; }
  if (ast.v !== undefined) {
    const k = ast.v;
    if (k in idx) { const j = idx[k]; return (a) => a[j]; }
    if (k === 'π') return () => Math.PI;
    if (k === 'e' && !('e' in params)) return () => Math.E;
    return () => (k in params ? params[k] : 1);
  }
  if (ast.neg) { const a = c(ast.neg); return (x) => -a(x); }
  if (ast.fact) { const a = c(ast.fact); return (x) => fact(a(x)); }
  if (ast.tup) { const it = ast.tup.map(c); return (x) => it.map((f) => f(x)); }
  if (ast.call) {
    const args = ast.args.map(c), name = ast.call;
    if (funcs[name]) { const F = funcs[name]; return (x) => F(...args.map((f) => f(x))); }
    const pv = () => (name in params ? params[name] : 1);       // f(x) — f parametr bo'lsa ko'paytma
    return (x) => pv() * (args.length ? args[0](x) : 1);
  }
  if (ast.fn) {
    const A = ast.args.map(c), nm = ast.fn;
    if (nm === 'logb') { const B = c(ast.base); return (x) => Math.log(A[0](x)) / Math.log(B(x)); }
    if (nm === 'root') return (x) => { const n = A[0](x), v = A[1] ? A[1](x) : NaN; return v < 0 && Math.round(n) % 2 ? -Math.pow(-v, 1 / n) : Math.pow(v, 1 / n); };
    if (nm === 'min') return (x) => Math.min(...A.map((f) => f(x)));
    if (nm === 'max') return (x) => Math.max(...A.map((f) => f(x)));
    if (nm === 'mod') return (x) => { const a = A[0](x), b = A[1] ? A[1](x) : 1; return ((a % b) + b) % b; };
    if (nm === 'gcd') return (x) => gcd(A[0](x), A[1] ? A[1](x) : 0);
    if (nm === 'lcm') return (x) => { const a = A[0](x), b = A[1] ? A[1](x) : 1; return Math.abs(a * b) / (gcd(a, b) || 1); };
    const F = F1[nm] || ((v) => v);
    const a0 = A[0] || (() => NaN);
    return (x) => F(a0(x));
  }
  if (ast.op) {
    const a = c(ast.a), b = c(ast.b);
    switch (ast.op) {
      case '+': return (x) => a(x) + b(x);
      case '-': return (x) => a(x) - b(x);
      case '*': return (x) => a(x) * b(x);
      case '/': return (x) => a(x) / b(x);
      case '^': return (x) => pow(a(x), b(x));
    }
  }
  return () => NaN;
}
function n0(a) { return a && typeof a === 'object'; }

/* ───────── 6. qaysi o'zgaruvchilar bor ───────── */
export function freeVars(ast, out = new Set(), calls = new Set()) {
  if (!n0(ast)) return out;
  if (ast.v !== undefined && ast.v !== 'π') out.add(ast.v);
  if (ast.base) freeVars(ast.base, out, calls);
  if (ast.call) { calls.add(ast.call); ast.args.forEach((a) => freeVars(a, out, calls)); }
  ['neg', 'fact', 'a', 'b'].forEach((k) => ast[k] && freeVars(ast[k], out, calls));
  (ast.args || []).forEach((a) => freeVars(a, out, calls)); (ast.tup || []).forEach((a) => freeVars(a, out, calls));
  return out;
}

/* ───────── 7. qator turini aniqlash ─────────
   Natija: { kind, dim, ... } — kind:
   'param' a=2 · 'func' f(x)=… · 'value' 2+3 · 'point2'/'point3' · 'graph2' y=f(x) (WDCalc'ga beriladi)
   'surface' z=f(x,y) · 'implicit3' F(x,y,z)=0 · 'curve3' (x(t),y(t),z(t)) · 'psurf' (x(u,v),…) · 'sph' ρ=f(θ,φ) · 'cyl' r=f(θ,z) */
const SPACE = new Set(['x', 'y', 'z', 't', 'u', 'v', 'θ', 'φ', 'r', 'ρ']);
export function classify(latex, ctx = {}) {
  const src = String(latex || '').trim();
  if (!src) return { kind: 'empty' };
  let P;
  try { P = parseRow(src); } catch (e) { return { kind: 'graph2', plain: latexToPlain(src) }; }
  const { asts, rels } = P;
  const funcs = ctx.funcNames || new Set();
  const fv = (a) => { const s = freeVars(a); return [...s].filter((v) => !funcs.has(v)); };
  const lhs = asts[0], rhs = asts[1];
  // parametr: a = 2 (o'ng tomonda fazoviy o'zgaruvchi yo'q)
  if (rels.length === 1 && rels[0] === '=' && lhs && lhs.v && !SPACE.has(lhs.v) && lhs.v.length <= 3 && !fv(rhs).some((v) => SPACE.has(v))) {
    return { kind: 'param', name: lhs.v, ast: rhs };
  }
  // funksiya: f(x) = …, g(x,y) = …
  if (rels.length === 1 && rels[0] === '=' && lhs && lhs.call && lhs.args.every((a) => a.v)) {
    return { kind: 'func', name: lhs.call, args: lhs.args.map((a) => a.v), ast: rhs };
  }
  const all = new Set(); asts.forEach((a) => fv(a).forEach((v) => all.add(v)));
  const has = (v) => all.has(v);
  const unknown = [...all].filter((v) => !SPACE.has(v) && v !== 'e');
  const base = { rels, asts, unknown, plain: P.plain, cons: P.cons };
  // tenglamasiz
  if (!rels.length) {
    const a = lhs;
    if (a && a.tup) {
      const n = a.tup.length, tv = new Set(); a.tup.forEach((x) => fv(x).forEach((v) => tv.add(v)));
      if (n === 3 && (tv.has('u') || tv.has('v'))) return { ...base, kind: 'psurf', comps: a.tup, dim: 3 };
      if (n === 3 && tv.has('t')) return { ...base, kind: 'curve3', comps: a.tup, dim: 3 };
      if (n === 3) return { ...base, kind: 'point3', comps: a.tup, dim: 3 };
      if (n === 2 && (tv.has('t') || tv.has('u'))) return { ...base, kind: 'graph2', dim: 2 };
      if (n === 2) return { ...base, kind: 'point2', comps: a.tup, dim: 2 };
    }
    if (has('z') || (has('x') && has('y') && has('z'))) return { ...base, kind: 'implicit3', F: lhs, dim: 3 };
    if (has('x') && has('y')) return { ...base, kind: 'surface', f: lhs, dim: 3 };
    if (has('x') || has('θ')) return { ...base, kind: 'graph2', dim: 2 };
    if (has('u') && has('v')) return { ...base, kind: 'value', ast: lhs };
    return { ...base, kind: 'value', ast: lhs };
  }
  const L = asts[0], R = asts[asts.length - 1];
  const fvL = new Set(fv(L)), fvR = new Set(fv(R));
  if (rels.length === 1 && rels[0] === '=') {
    // z = f(x, y)  yoki  f(x, y) = z
    if (L.v === 'z' && !fvR.has('z')) return { ...base, kind: 'surface', f: R, dim: 3 };
    if (R.v === 'z' && !fvL.has('z')) return { ...base, kind: 'surface', f: L, dim: 3 };
    // sferik ρ = f(θ, φ); silindrik r = f(θ, z)
    if ((L.v === 'ρ' || (L.v === 'r' && fvR.has('φ'))) && !fvR.has('x') && !fvR.has('y')) return { ...base, kind: 'sph', f: R, dim: 3 };
    if (L.v === 'r' && fvR.has('z')) return { ...base, kind: 'cyl', f: R, dim: 3 };
    // x = f(y, z) va y = f(x, z) ko'rinishlari ham sirt
    if (all.has('z')) return { ...base, kind: 'implicit3', F: { op: '-', a: L, b: R }, dim: 3 };
  }
  if (all.has('z')) return { ...base, kind: 'implicit3', F: { op: '-', a: L, b: R }, dim: 3, ineq: rels[0] !== '=' };
  return { ...base, kind: 'graph2', dim: 2 };
}

/* ───────── 8. WDCalc (2D dvigatel) uchun oddiy yozuv ─────────
   WDCalc'da yo'q funksiyalar ekvivalentiga almashtiriladi. */
export function toCalcPlain(latex) {
  let s = latexToPlain(latex);
  s = s.replace(/log_\(?([0-9.]+|[a-zA-Z])\)?\s*\(([^()]*)\)/g, '(ln($2)/ln($1))');
  s = s.replace(/log_\(([^()]*)\)\s*([a-zA-Z0-9.]+)/g, '(ln($2)/ln($1))');
  s = s.replace(/root\(([^,()]+),/g, 'nroot($1,');
  const rep = (name, f) => { s = s.replace(new RegExp(name + '\\(', 'g'), f + '('); };
  rep('arcsinh', 'ASINH'); rep('arsinh', 'ASINH'); rep('arccosh', 'ACOSH'); rep('arcosh', 'ACOSH'); rep('arctanh', 'ATANH'); rep('artanh', 'ATANH');
  // giperbolik funksiyalar → e orqali (WDCalc'da yo'q)
  const wrap = (fn, tpl) => {
    for (let guard = 0; guard < 20; guard++) {
      const i = s.indexOf(fn + '('); if (i < 0) break;
      let d = 0, j = i + fn.length; for (; j < s.length; j++) { if (s[j] === '(') d++; else if (s[j] === ')') { d--; if (!d) break; } }
      const inner = s.slice(i + fn.length + 1, j); s = s.slice(0, i) + tpl.replace(/U/g, `(${inner})`) + s.slice(j + 1);
    }
  };
  wrap('sinh', '((e^U-e^(-U))/2)'); wrap('cosh', '((e^U+e^(-U))/2)'); wrap('tanh', '((e^U-e^(-U))/(e^U+e^(-U)))');
  wrap('coth', '((e^U+e^(-U))/(e^U-e^(-U)))'); wrap('sech', '(2/(e^U+e^(-U)))'); wrap('csch', '(2/(e^U-e^(-U)))');
  wrap('ASINH', '(ln(U+sqrt(U^2+1)))'); wrap('ACOSH', '(ln(U+sqrt(U^2-1)))'); wrap('ATANH', '(0.5*ln((1+U)/(1-U)))');
  wrap('arccot', '(π/2-atan(U))'); wrap('sgn', 'sign(U)'); wrap('lg', 'log(U)'); wrap('erf', 'sign(U)*sqrt(1-e^(-U^2*(4/π+0.147*U^2)/(1+0.147*U^2)))');
  s = s.replace(/nroot\(([^,()]+),([^()]*)\)/g, '(($2)^(1/($1)))');
  s = s.replace(/π/g, 'pi').replace(/∞/g, '10^9').replace(/°/g, '*pi/180').replace(/ρ/g, 'r').replace(/φ/g, 'θ');
  return s;
}

/* ───────── 9. qiymatni LaTeX'da chiroyli ko'rsatish ───────── */
export function numTex(v) {
  if (!Number.isFinite(v)) return Number.isNaN(v) ? '\\text{aniqlanmagan}' : v > 0 ? '\\infty' : '-\\infty';
  if (Math.abs(v - Math.round(v)) < 1e-10) return String(Math.round(v));
  for (let d = 2; d <= 64; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-10) return `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; }
  const r = v / Math.PI; for (let d = 1; d <= 12; d++) { const n = Math.round(r * d); if (n && Math.abs(n / d - r) < 1e-10) return `${n < 0 ? '-' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}${d === 1 ? '\\pi' : `\\frac{${Math.abs(n) === 1 ? '' : ''}\\pi}{${d}}`}`; }
  // a·√k / d ko'rinishi (k — kvadratsiz)
  for (let k = 2; k <= 200; k++) {
    if ([4, 9, 16, 25, 36, 49].some((q) => k % q === 0)) continue;
    for (let d = 1; d <= 12; d++) { const n = (Math.abs(v) * d) / Math.sqrt(k), nn = Math.round(n); if (nn && Math.abs(n - nn) < 1e-9) { const g = gcd(nn, d), a = nn / g, b = d / g; const num = `${a === 1 ? '' : a}\\sqrt{${k}}`; return `${v < 0 ? '-' : ''}${b === 1 ? num : `\\frac{${num}}{${b}}`}`; } }
  }
  return String(+v.toPrecision(8));
}
