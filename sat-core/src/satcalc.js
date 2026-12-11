/* sat-core — grafik kalkulyator (WordDrop va SATScholar uchun umumiy; avval satcalc.v3.js). Desmos darajasidagi o'z tizimimiz, litsenziya talab qilmaydi.
   Kiritish — haqiqiy matematik yozuv (MathLive): kasr ustma-ust, ildiz, daraja. Natijalar KaTeX bilan.
   Imkoniyatlar: funksiyalar va f(x), nuqtalar, tengsizliklar (soyali), oshkormas egri (aylana va h.k.),
   slayderlar, ro'yxatlar [1,2,3] va [1...10], indeks L[2], statistika (mean, median, stdev, stdevp, var,
   min, max, total, length, sort, mad), nCr, nPr, mod, gcd, lcm, round, jadvallar (x₁, y₁ ustunlari),
   regressiya (y₁ ~ mx₁ + b, y₁ ~ ax₁² + bx₁ + c, y₁ ~ ab^{x₁} …, r²), parametrik (cos t, sin t),
   qutb r = 1 + cos θ, cheklovlar {x > 0}, {0 < x < 3}, gradus/radian, aniq javob (kasr, ildiz, π).
   WDCalc.mount(el, {exprs, view}) — to'liq kalkulyator; WDCalc.graph(el, {exprs, view, height}) — dars grafigi. */
(function () {
  'use strict';
  const COLORS = ['#2F6FED', '#E8374A', '#12A26A', '#7C5CFF', '#F97316', '#0F1B3D', '#C026D3', '#0891B2'];
  const BASE = (() => { try { const s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : ''; } catch (e) { return ''; } })();
  // Vendor fayllari ikkala saytda ham ildizdagi /vendor/ papkasida turadi (window.SAT_VENDOR_BASE bilan o'zgartirsa bo'ladi).
  const VB = (typeof window !== 'undefined' && window.SAT_VENDOR_BASE) || '/vendor/';
  const KATEX = VB + 'katex-0.19.1/', MLIVE = VB + 'mathlive-0.111.4/';

  /* ───────── tokenlar ───────── */
  const F1 = ['arcsin', 'arccos', 'arctan', 'asin', 'acos', 'atan', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'sqrt', 'abs', 'ln', 'log', 'exp', 'floor', 'ceil', 'sign'];
  const FN = ['stdevp', 'stdev', 'median', 'length', 'total', 'mean', 'sort', 'count', 'var', 'mad', 'min', 'max', 'round', 'nCr', 'nPr', 'mod', 'gcd', 'lcm'];
  const FNAMES = F1.concat(FN).sort((a, b) => b.length - a.length);
  function tokenize(s) {
    s = String(s).replace(/\s+/g, '').replace(/·|×|⋅/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/∼/g, '~').replace(/…/g, '...').replace(/theta/g, 'θ');
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (s.startsWith('...', i)) { t.push({ k: 'op', v: '...' }); i += 3; continue; }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(s[i + 1] || ''))) {
        let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++;
        if (s[j] === '.' && s[j + 1] !== '.' ) { j++; while (j < s.length && /[0-9]/.test(s[j])) j++; }
        t.push({ k: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue;
      }
      if (/[a-zA-Zθ]/.test(c)) {
        const fn = FNAMES.find((f) => s.startsWith(f, i));
        if (fn) { t.push({ k: 'f', v: fn }); i += fn.length; continue; }
        if (s.startsWith('pi', i)) { t.push({ k: 'id', v: 'pi' }); i += 2; continue; }
        let name = c, j = i + 1;
        if (s[j] === '_') { const m = s.slice(j + 1).match(/^(?:\(([A-Za-z0-9]+)\)|(\d+|[A-Za-z]))/); if (m) { name += '_' + (m[1] || m[2]); j += 1 + m[0].length; } }
        t.push({ k: 'id', v: name }); i = j; continue;
      }
      if (s.startsWith('<=', i) || s.startsWith('>=', i)) { t.push({ k: 'op', v: s.slice(i, i + 2) }); i += 2; continue; }
      if ('+-*/^(),=<>|!~[]{}:'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
      throw new Error(`Noma'lum belgi: ${c}`);
    }
    return t;
  }

  /* ───────── tahlilchi ─────────
     Tugunlar: {n} {v} {u:'-',a} {b,l,r} {f,args} {call,a} {pt:[a,b]} {fact} {list:[...]} {range:[a,b]} {idx:base,i} */
  function parseExpr(tokens) {
    let p = 0, absDepth = 0;
    const peek = () => tokens[p], next = () => tokens[p++];
    const isOp = (v) => peek() && peek().k === 'op' && peek().v === v;
    const expect = (v, msg) => { if (!isOp(v)) throw new Error(msg || `«${v}» yetishmayapti`); next(); };
    const starts = (tk) => tk && (tk.k === 'n' || tk.k === 'id' || tk.k === 'f' || (tk.k === 'op' && (tk.v === '(' || tk.v === '[')));
    function expr() { let l = term(); while (isOp('+') || isOp('-')) { const o = next().v; l = { b: o, l, r: term() }; } return l; }
    function term() {
      let l = unary();
      for (;;) {
        if (isOp('*') || isOp('/')) { const o = next().v; l = { b: o, l, r: unary() }; }
        else if (starts(peek()) || (isOp('|') && absDepth === 0)) l = { b: '*', l, r: power(), im: 1 };
        else break;
      }
      return l;
    }
    function unary() { if (isOp('-')) { next(); return { u: '-', a: unary() }; } if (isOp('+')) { next(); return unary(); } return power(); }
    function power() { const b = postfix(); if (isOp('^')) { next(); return { b: '^', l: b, r: unary() }; } return b; }
    function postfix() { let a = primary(); for (;;) { if (isOp('!')) { next(); a = { fact: a }; } else if (isOp('[') && (a.v || a.list || a.idx)) { next(); const i = expr(); expect(']'); a = { idx: a, i }; } else break; } return a; }
    function args() { expect('('); const out = [expr()]; while (isOp(',')) { next(); out.push(expr()); } expect(')', 'Qavs yopilmagan'); return out; }
    function primary() {
      const tk = next();
      if (!tk) throw new Error('Ifoda tugallanmagan');
      if (tk.k === 'n') return { n: tk.v };
      if (tk.k === 'f') {
        let pw = null; if (isOp('^')) { next(); pw = power(); }
        const a = isOp('(') ? args() : [power()];
        const node = { f: tk.v, args: a }; return pw ? { b: '^', l: node, r: pw } : node;
      }
      if (tk.k === 'id') {
        if (isOp('(') && /^[fgh]$/.test(tk.v)) { const a = args(); return { call: tk.v, a: a[0] }; }
        return { v: tk.v };
      }
      if (tk.k === 'op' && tk.v === '(') {
        const a = expr();
        if (isOp(',')) { next(); const b = expr(); expect(')', 'Qavs yopilmagan'); return { pt: [a, b] }; }
        expect(')', 'Qavs yopilmagan'); return { g: a };
      }
      if (tk.k === 'op' && tk.v === '[') {
        if (isOp(']')) { next(); return { list: [] }; }
        const items = [expr()];
        if (isOp('...')) { next(); const b = expr(); expect(']'); return { range: [items[0], b] }; }
        while (isOp(',')) { next(); items.push(expr()); }
        expect(']', '«]» yetishmayapti'); return { list: items };
      }
      if (tk.k === 'op' && tk.v === '|') { absDepth++; const a = expr(); absDepth--; expect('|', '|…| yopilmagan'); return { f: 'abs', args: [a] }; }
      throw new Error(`Kutilmagan belgi: ${tk.v}`);
    }
    const ast = expr();
    return { ast, rest: tokens.slice(p) };
  }
  const unG = (a) => { while (a && a.g) a = a.g; return a; };
  function parseAll(tokens) { const { ast, rest } = parseExpr(tokens); if (rest.length) throw new Error('Ortiqcha belgilar: ' + rest.map((t) => t.v).join('')); return ast; }
  function vars(ast, out = new Set()) {
    if (!ast) return out;
    if (ast.v) out.add(ast.v);
    for (const k of ['a', 'l', 'r', 'g', 'fact', 'idx', 'i']) if (ast[k]) vars(ast[k], out);
    for (const k of ['pt', 'list', 'range', 'args']) if (ast[k]) ast[k].forEach((x) => vars(x, out));
    if (ast.call) out.add(ast.call + '()');
    return out;
  }
  function subst(ast, from, to) {
    if (!ast || typeof ast !== 'object') return ast;
    if (ast.v === from) return { v: to };
    const o = Array.isArray(ast) ? [] : {};
    for (const k in ast) o[k] = typeof ast[k] === 'object' ? subst(ast[k], from, to) : ast[k];
    return o;
  }

  /* ───────── hisoblash ───────── */
  const isA = Array.isArray;
  const map1 = (f) => (A) => (isA(A) ? A.map(f) : f(A));
  const map2 = (f) => (A, B) => {
    if (!isA(A) && !isA(B)) return f(A, B);
    const n = isA(A) && isA(B) ? Math.min(A.length, B.length) : isA(A) ? A.length : B.length, r = new Array(n);
    for (let i = 0; i < n; i++) r[i] = f(isA(A) ? A[i] : A, isA(B) ? B[i] : B);
    return r;
  };
  const pow = (B, E) => { if (B < 0 && E !== Math.round(E)) { const q = 1 / E; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-B, E); } return Math.pow(B, E); };
  const OPS = { '+': map2((a, b) => a + b), '-': map2((a, b) => a - b), '*': map2((a, b) => a * b), '/': map2((a, b) => a / b), '^': map2(pow) };
  const fact = (n) => { if (n < 0 || n !== Math.floor(n) || n > 170) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const flat = (xs) => { const o = []; xs.forEach((x) => (isA(x) ? o.push(...x) : o.push(x))); return o; };
  const listArg = (xs) => (xs.length === 1 && isA(xs[0]) ? xs[0] : flat(xs));
  const sum = (L) => L.reduce((a, b) => a + b, 0);
  const mean = (L) => (L.length ? sum(L) / L.length : NaN);
  const median = (L) => { if (!L.length) return NaN; const s = [...L].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const varS = (L) => { if (L.length < 2) return NaN; const m = mean(L); return sum(L.map((v) => (v - m) ** 2)) / (L.length - 1); };
  const varP = (L) => { if (!L.length) return NaN; const m = mean(L); return sum(L.map((v) => (v - m) ** 2)) / L.length; };
  const gcd2 = (a, b) => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
  const STAT = {
    mean: (L) => mean(L), median: (L) => median(L), stdev: (L) => Math.sqrt(varS(L)), stdevp: (L) => Math.sqrt(varP(L)), var: (L) => varS(L),
    min: (L) => (L.length ? Math.min(...L) : NaN), max: (L) => (L.length ? Math.max(...L) : NaN), total: (L) => sum(L), length: (L) => L.length, count: (L) => L.length,
    sort: (L) => [...L].sort((a, b) => a - b), mad: (L) => { const m = mean(L); return mean(L.map((v) => Math.abs(v - m))); },
  };
  function compile(ast, env) {
    const c = (a) => compile(a, env), D = env.deg ? Math.PI / 180 : 1;
    if ('n' in ast) { const v = ast.n; return () => v; }
    if (ast.g) return c(ast.g);
    if (ast.v) {
      const k = ast.v;
      if (k === 'x') return (x) => x; if (k === 'y') return (x, y) => y;
      if (k === 'pi') return () => Math.PI; if (k === 'e' && !('e' in env.params)) return () => Math.E;
      if (k === 't' && !('t' in env.params)) return (x, y, t) => t;
      if (k === 'θ') return (x, y, t, q) => q;
      return () => (k in env.params ? env.params[k] : NaN);
    }
    if (ast.u) { const a = c(ast.a), neg = map1((v) => -v); return (x, y, t, q) => neg(a(x, y, t, q)); }
    if (ast.fact) { const a = c(ast.fact), F = map1(fact); return (x, y, t, q) => F(a(x, y, t, q)); }
    if (ast.list) { const it = ast.list.map(c); return (x, y, t, q) => flat(it.map((f) => f(x, y, t, q))); }
    if (ast.range) { const [a, b] = ast.range.map(c); return (x, y, t, q) => { const A = Math.round(a(x, y, t, q)), B = Math.round(b(x, y, t, q)); if (!isFinite(A) || !isFinite(B) || Math.abs(B - A) > 10000) return []; const o = []; for (let i = A; A <= B ? i <= B : i >= B; i += A <= B ? 1 : -1) o.push(i); return o; }; }
    if (ast.idx) { const L = c(ast.idx), I = c(ast.i); return (x, y, t, q) => { const l = L(x, y, t, q), i = I(x, y, t, q); if (!isA(l)) return NaN; const g = (k) => (k >= 1 && k <= l.length && k === Math.floor(k) ? l[k - 1] : NaN); return isA(i) ? i.map(g) : g(i); }; }
    if (ast.f) {
      const A = ast.args.map(c), nm = ast.f;
      if (STAT[nm]) { const F = STAT[nm]; return (x, y, t, q) => F(listArg(A.map((f) => f(x, y, t, q)))); }
      const two = { round: (v, n) => { const k = 10 ** (n || 0); return Math.round(v * k) / k; }, nCr: (n, r) => fact(n) / (fact(r) * fact(n - r)), nPr: (n, r) => fact(n) / fact(n - r), mod: (a, b) => ((a % b) + b) % b, gcd: gcd2, lcm: (a, b) => Math.abs(a * b) / gcd2(a, b) };
      if (two[nm]) {
        if ((nm === 'gcd' || nm === 'lcm') && A.length !== 2) { const F = nm === 'gcd' ? gcd2 : two.lcm; return (x, y, t, q) => listArg(A.map((f) => f(x, y, t, q))).reduce(F); }
        const F = map2(two[nm]); return (x, y, t, q) => F(A[0](x, y, t, q), A[1] ? A[1](x, y, t, q) : 0);
      }
      const U = { sin: (v) => Math.sin(v * D), cos: (v) => Math.cos(v * D), tan: (v) => Math.tan(v * D), sec: (v) => 1 / Math.cos(v * D), csc: (v) => 1 / Math.sin(v * D), cot: (v) => 1 / Math.tan(v * D),
        asin: (v) => Math.asin(v) / D, acos: (v) => Math.acos(v) / D, atan: (v) => Math.atan(v) / D, sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, sign: Math.sign };
      U.arcsin = U.asin; U.arccos = U.acos; U.arctan = U.atan;
      const F = map1(U[nm]); if (!U[nm]) throw new Error(nm + ' noma\'lum');
      return (x, y, t, q) => F(A[0](x, y, t, q));
    }
    if (ast.call) { const a = c(ast.a), nm = ast.call; return (x, y, t, q) => { const F = env.funcs[nm]; if (!F) return NaN; const v = a(x, y, t, q); return isA(v) ? v.map(F) : F(v); }; }
    if (ast.pt) throw new Error("Nuqta ifoda ichida bo'lmaydi");
    const l = c(ast.l), r = c(ast.r), O = OPS[ast.b];
    if (!O) throw new Error('Ichki xato');
    return (x, y, t, q) => { const a = l(x, y, t, q), b = r(x, y, t, q); return typeof a === 'number' && typeof b === 'number' ? (ast.b === '+' ? a + b : ast.b === '-' ? a - b : ast.b === '*' ? a * b : ast.b === '/' ? a / b : pow(a, b)) : O(a, b); };
  }

  /* ───────── qatorni turga ajratish ───────── */
  const REL = ['=', '<', '>', '<=', '>='];
  function splitTop(tk, pred) { const out = []; let d = 0; tk.forEach((t, i) => { if (t.k === 'op' && '([{'.includes(t.v)) d++; else if (t.k === 'op' && ')]}'.includes(t.v)) d--; else if (d === 0 && pred(t)) out.push(i); }); return out; }
  function stripRestrictions(s) {   // y=x^2{x>0}{x<3} → ["y=x^2", ["x>0","x<3"]]
    const conds = []; s = s.trim();
    while (s.endsWith('}')) {
      let d = 0, i = s.length - 1;
      for (; i >= 0; i--) { if (s[i] === '}') d++; else if (s[i] === '{') { d--; if (!d) break; } }
      if (i <= 0) break;
      const inner = s.slice(i + 1, -1); if (!/[<>=≤≥]/.test(inner)) break;
      conds.unshift(inner); s = s.slice(0, i).trim();
    }
    return [s, conds];
  }
  function parseCond(src) {   // 0<x<3, x>0 → [[lhsAst, rel, rhsAst], ...]
    const tk = tokenize(src), idx = splitTop(tk, (t) => t.k === 'op' && REL.includes(t.v));
    if (!idx.length) throw new Error('Cheklovda belgi yo\'q');
    const parts = [], rels = []; let last = 0;
    idx.forEach((i) => { parts.push(parseAll(tk.slice(last, i))); rels.push(tk[i].v); last = i + 1; });
    parts.push(parseAll(tk.slice(last)));
    return rels.map((r, i) => [parts[i], r, parts[i + 1]]);
  }
  const flip = (r) => ({ '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[r] || r);
  function analyze(src) {
    let s = String(src || '').trim(); if (!s) return { kind: 'empty' };
    const [body, conds] = stripRestrictions(s);
    const A = analyzeBody(body); if (conds.length) A.conds = conds.map(parseCond).flat();
    return A;
  }
  function analyzeBody(s) {
    const tk = tokenize(s); if (!tk.length) return { kind: 'empty' };
    const tl = splitTop(tk, (t) => t.k === 'op' && t.v === '~');
    if (tl.length) { if (tl.length > 1) throw new Error('Bitta ~ bo\'lsin'); return { kind: 'reg', lhs: parseAll(tk.slice(0, tl[0])), rhs: parseAll(tk.slice(tl[0] + 1)) }; }
    const ri = splitTop(tk, (t) => t.k === 'op' && REL.includes(t.v));
    if (!ri.length) {
      const { ast, rest } = parseExpr(tk);
      const a = unG(ast);
      if (a.pt) {   // nuqta(lar) yoki parametrik egri
        const pts = [a.pt]; let r = rest;
        while (r.length && r[0].k === 'op' && r[0].v === ',') { const q = parseExpr(r.slice(1)); const qa = unG(q.ast); if (!qa.pt) throw new Error("Nuqtalar (x, y) ko'rinishida bo'lsin"); pts.push(qa.pt); r = q.rest; }
        if (r.length) throw new Error('Ortiqcha belgilar');
        const V = new Set(); pts.forEach((p) => p.forEach((x) => vars(x, V)));
        if (pts.length === 1 && V.has('t')) return { kind: 'pcurve', pt: pts[0] };
        return { kind: 'points', pts };
      }
      if (rest.length) throw new Error('Ortiqcha belgilar');
      const V = vars(ast);
      if (V.has('y')) return { kind: 'implicit', lhs: ast, rhs: { n: 0 }, rel: '=' };
      if (V.has('x')) return { kind: 'fx', ast };
      return { kind: 'value', ast };
    }
    if (ri.length > 1) throw new Error('Bitta munosabat belgisi bo\'lsin (oraliq uchun {0<x<3} cheklovidan foydalaning)');
    const rel = tk[ri[0]].v, L = tk.slice(0, ri[0]), R = tk.slice(ri[0] + 1);
    if (!R.length || !L.length) throw new Error('Tenglikning ikki tomoni ham kerak');
    if (rel === '=' && L.length === 4 && L[0].k === 'id' && /^[fgh]$/.test(L[0].v) && L[1].v === '(' && L[2].k === 'id' && L[3].v === ')') {
      const ast = parseAll(R); return { kind: 'fdef', name: L[0].v, ast: L[2].v === 'x' ? ast : subst(ast, L[2].v, 'x') };
    }
    const la = unG(parseAll(L)), ra = parseAll(R), lv = vars(la), rv = vars(ra);
    if (rel === '=' && la.v === 'r' && rv.has('θ')) return { kind: 'polar', ast: ra };
    if (rel === '=' && la.v && !['x', 'y', 'e', 'pi', 'θ'].includes(la.v) && !rv.has('x') && !rv.has('y') && !rv.has(la.v)) return { kind: 'param', name: la.v, ast: ra };
    if (la.v === 'y' && !rv.has('y')) return { kind: rel === '=' ? 'fx' : 'ineq', ast: ra, rel };
    const rr = unG(ra);
    if (rr.v === 'y' && !lv.has('y')) return { kind: rel === '=' ? 'fx' : 'ineq', ast: la, rel: flip(rel) };
    if (la.v === 'x' && !rv.has('x') && !rv.has('y') && rel === '=') return { kind: 'vline', ast: ra };
    if (la.v === 'x' && !rv.has('x')) return { kind: rel === '=' ? 'fy' : 'ineqx', ast: ra, rel };
    return { kind: rel === '=' ? 'implicit' : 'ineq2', lhs: la, rhs: ra, rel };
  }

  /* ───────── regressiya (Levenberg–Marquardt) ───────── */
  function solve(A, b) {   // Gauss, kichik tizimlar uchun
    const n = b.length, M = A.map((r, i) => [...r, b[i]]);
    for (let i = 0; i < n; i++) {
      let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-14) return null;
      for (let k = i + 1; k < n; k++) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
    }
    const x = new Array(n); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }
  function fit(resid, p0) {
    let p = p0.slice(), r = resid(p); if (!r) return null; let sse = r.reduce((a, v) => a + v * v, 0), lam = 1e-3;
    if (!isFinite(sse)) return null;
    for (let it = 0; it < 300; it++) {
      const J = p.map((_, j) => { const h = 1e-6 * Math.max(1, Math.abs(p[j])), q = p.slice(); q[j] += h; const r2 = resid(q); return r2 ? r2.map((v, i) => (v - r[i]) / h) : null; });
      if (J.some((c) => !c || c.some((v) => !isFinite(v)))) return { p, sse };
      const n = p.length, JTJ = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => J[a].reduce((s, v, i) => s + v * J[b][i], 0))), g = J.map((c) => c.reduce((s, v, i) => s + v * r[i], 0));
      let improved = false;
      for (let tries = 0; tries < 12; tries++) {
        const Aa = JTJ.map((row, a) => row.map((v, b) => (a === b ? v * (1 + lam) + 1e-12 : v))), d = solve(Aa, g.map((v) => -v));
        if (!d) { lam *= 10; continue; }
        const q = p.map((v, j) => v + d[j]), r2 = resid(q); const s2 = r2 ? r2.reduce((a, v) => a + v * v, 0) : Infinity;
        if (isFinite(s2) && s2 < sse) { const rel = (sse - s2) / Math.max(sse, 1e-300); p = q; r = r2; sse = s2; lam = Math.max(lam / 10, 1e-12); improved = true; if (rel < 1e-13) return { p, sse }; break; }
        lam *= 10;
      }
      if (!improved) break;
    }
    return { p, sse };
  }
  function regress(a, env) {
    const Y = compile(a.lhs, env)(0, 0, 0, 0);
    if (!isA(Y) || Y.length < 2) throw new Error("Chap tomonda ro'yxat bo'lsin, masalan y₁");
    const V = [...vars(a.rhs)].filter((v) => !['x', 'y', 'e', 'pi', 't', 'θ'].includes(v) && !v.endsWith('()'));
    const listV = V.filter((v) => isA(env.params[v])), P = V.filter((v) => !(v in env.params));
    if (!listV.length) throw new Error("O'ng tomonda ro'yxat (masalan x₁) bo'lsin");
    if (!P.length) throw new Error("Topiladigan parametr yo'q (masalan m, b)");
    if (P.length > Y.length) throw new Error('Nuqtalar parametrlardan ko\'p bo\'lsin');
    const resid = (p) => { const e2 = { params: Object.assign({}, env.params), funcs: env.funcs, deg: env.deg }; P.forEach((k, i) => (e2.params[k] = p[i])); const M = compile(a.rhs, e2)(0, 0, 0, 0); if (!isA(M)) return null; return Y.map((y, i) => M[i] - y); };
    let best = null; const starts = [P.map(() => 1), P.map(() => 0.5), P.map(() => -1), P.map(() => 2), P.map(() => 0.1)];
    for (let k = 0; k < 6; k++) starts.push(P.map(() => (Math.random() * 6 - 3) || 1));
    for (const s of starts) { const r = fit(resid, s); if (r && isFinite(r.sse) && (!best || r.sse < best.sse - 1e-12)) best = r; }
    if (!best) throw new Error("Moslashtirib bo'lmadi");
    const my = mean(Y), sst = sum(Y.map((v) => (v - my) ** 2));
    const vals = {}; P.forEach((k, i) => (vals[k] = Math.abs(best.p[i]) < 1e-12 ? 0 : best.p[i]));
    return { vals, r2: sst > 0 ? 1 - best.sse / sst : 1, listV: listV[0] };
  }

  /* ───────── ifodalar ro'yxati → chiziladigan obyektlar ───────── */
  function condFn(conds, env) {
    if (!conds || !conds.length) return null;
    const C = conds.map(([l, r, R]) => [compile(l, env), r, compile(R, env)]);
    return (x, y, t, q) => C.every(([L, r, R]) => { const a = L(x, y, t, q), b = R(x, y, t, q); return r === '<' ? a < b : r === '>' ? a > b : r === '<=' ? a <= b + 1e-12 : r === '>=' ? a >= b - 1e-12 : Math.abs(a - b) < 1e-9; });
  }
  const KNOWN = new Set(['x', 'y', 'e', 'pi', 't', 'θ']);
  function build(rows, opt) {
    opt = opt || {};
    const env = { params: {}, funcs: {}, deg: !!opt.deg }, items = [], info = rows.map(() => ({}));
    const parsed = rows.map((r, i) => {
      const col = r.col || COLORS[i % COLORS.length];
      if (r.table) return { table: r.table, col, r };
      try { return { a: analyze(r.src), r, col }; } catch (e) { return { err: e.message, r, col }; }
    });
    // 1) jadvallar → ro'yxatlar
    parsed.forEach((p, i) => {
      if (!p.table) return;
      const cols = p.table.cols.map((c) => ({ name: c.name, v: c.vals.map((s) => { const t = String(s == null ? '' : s).trim(); if (!t) return null; try { const val = compile(parseAll(tokenize(t)), env)(0, 0, 0, 0); return typeof val === 'number' ? val : NaN; } catch (e) { return NaN; } }) }));
      const n = Math.max(0, ...cols.map((c) => { let k = c.v.length; while (k && c.v[k - 1] == null) k--; return k; }));
      cols.forEach((c) => { if (/^[a-zA-Z](_[A-Za-z0-9]+)?$/.test(c.name)) env.params[c.name] = c.v.slice(0, n).map((v) => (v == null ? NaN : v)); });
      if (cols.length >= 2 && cols[0].name) for (let k = 1; k < cols.length; k++) { const pts = []; for (let j = 0; j < n; j++) { const X = cols[0].v[j], Y = cols[k].v[j]; if (X != null && Y != null && isFinite(X) && isFinite(Y)) pts.push([X, Y]); } items.push({ kind: 'points', pts, col: k === 1 ? p.col : COLORS[(i + k) % COLORS.length], row: i }); }
      info[i] = { table: true, col: p.col };
    });
    // 2) parametrlar va ro'yxatlar (bir-biriga bog'liq bo'lishi mumkin)
    const pending = parsed.filter((p) => p.a && p.a.kind === 'param');
    for (let pass = 0; pass < pending.length + 1; pass++) {
      let progress = false;
      pending.forEach((p) => {
        if (p.done) return;
        const need = [...vars(p.a.ast)].filter((v) => !KNOWN.has(v) && !(v in env.params));
        if (need.length && pass < pending.length) return;
        try { const v = p.r.val != null ? p.r.val : compile(p.a.ast, env)(0, 0, 0, 0); env.params[p.a.name] = v; p.val = v; p.done = true; progress = true; p.slider = !need.length && !isA(v) && unG(p.a.ast) && ('n' in unG(p.a.ast) || (unG(p.a.ast).u && 'n' in unG(unG(p.a.ast).a))); } catch (e) { p.err = e.message; p.done = true; }
      });
      if (!progress) break;
    }
    parsed.forEach((p) => { if (p.a && p.a.kind === 'fdef') { try { const fn = compile(p.a.ast, env); env.funcs[p.a.name] = (x) => fn(x, 0, 0, 0); } catch (e) { p.err = e.message; } } });
    // 3) regressiyalar
    parsed.forEach((p) => { if (p.a && p.a.kind === 'reg' && !p.err) { try { p.reg = regress(p.a, env); Object.assign(env.params, p.reg.vals); } catch (e) { p.err = e.message; } } });
    // 4) chiziladigan obyektlar
    parsed.forEach((p, i) => {
      if (p.table) return;
      const col = p.col; let res = { col };
      if (p.err) { info[i] = { err: p.err, col }; return; }
      const a = p.a; if (!a || a.kind === 'empty') { info[i] = { col }; return; }
      try {
        const own = a.kind === 'param' ? new Set([a.name]) : new Set();
        const allV = new Set(); ['ast', 'lhs', 'rhs'].forEach((k) => a[k] && vars(a[k], allV)); if (a.pts) a.pts.forEach((pp) => pp.forEach((x) => vars(x, allV))); if (a.pt) a.pt.forEach((x) => vars(x, allV));
        const missing = [...allV].filter((v) => !KNOWN.has(v) && !(v in env.params) && !own.has(v) && !v.endsWith('()') && !(a.kind === 'reg'));
        if (a.kind === 'reg' && p.reg) {
          res.reg = p.reg;
          const curve = compile(subst(a.rhs, p.reg.listV, 'x'), env); items.push({ kind: 'fx', fn: (x) => curve(x, 0, 0, 0), col, row: i });
          info[i] = res; return;
        }
        if (missing.length) { info[i] = { col, missing, err: `${missing.map(pretty).join(', ')} aniqlanmagan` }; return; }
        const C = condFn(a.conds, env);
        if (a.kind === 'param') { res.param = { name: a.name, val: p.val, slider: p.slider }; }
        else if (a.kind === 'value') res.value = compile(a.ast, env)(0, 0, 0, 0);
        else if (a.kind === 'fdef' || a.kind === 'fx') {
          const g = a.kind === 'fdef' ? env.funcs[a.name] : ((h) => (x) => h(x, 0, 0, 0))(compile(a.ast, env));
          items.push({ kind: 'fx', fn: C ? (x) => { const y = g(x); return C(x, y, 0, 0) ? y : NaN; } : g, col, row: i });
        }
        else if (a.kind === 'ineq') { const g = compile(a.ast, env); items.push({ kind: 'ineq', fn: (x) => g(x, 0, 0, 0), rel: a.rel, col, row: i, cond: C }); }
        else if (a.kind === 'vline') items.push({ kind: 'vline', val: compile(a.ast, env)(0, 0, 0, 0), col, row: i, cond: C });
        else if (a.kind === 'fy' || a.kind === 'ineqx') { const g = compile(a.ast, env); items.push({ kind: a.kind, fn: C ? (y) => { const x = g(0, y, 0, 0); return C(x, y, 0, 0) ? x : NaN; } : (y) => g(0, y, 0, 0), rel: a.rel, col, row: i }); }
        else if (a.kind === 'implicit' || a.kind === 'ineq2') { const L = compile(a.lhs, env), R = compile(a.rhs, env); items.push({ kind: a.kind, F: C ? (x, y) => (C(x, y, 0, 0) ? L(x, y, 0, 0) - R(x, y, 0, 0) : NaN) : (x, y) => L(x, y, 0, 0) - R(x, y, 0, 0), rel: a.rel, col, row: i }); }
        else if (a.kind === 'points') {
          const pts = [];
          a.pts.forEach(([u, v]) => { const X = compile(u, env)(0, 0, 0, 0), Y = compile(v, env)(0, 0, 0, 0); if (isA(X) || isA(Y)) { const n = isA(X) && isA(Y) ? Math.min(X.length, Y.length) : isA(X) ? X.length : Y.length; for (let k = 0; k < n; k++) pts.push([isA(X) ? X[k] : X, isA(Y) ? Y[k] : Y]); } else pts.push([X, Y]); });
          items.push({ kind: 'points', pts, col, labels: pts.length <= 4, row: i }); res.pts = pts;
        }
        else if (a.kind === 'pcurve') {
          const X = compile(a.pt[0], env), Y = compile(a.pt[1], env); let t0 = 0, t1 = env.deg ? 360 : 2 * Math.PI;
          const nv = (n) => { try { const v = compile(n, env)(0, 0, 0, 0); return typeof v === 'number' && isFinite(v) ? v : null; } catch (e) { return null; } };
          (a.conds || []).forEach(([l, r, R]) => { const L = unG(l), RR = unG(R), lo = r[0] === '<'; if (RR.v === 't' && nv(l) !== null) { if (lo) t0 = nv(l); else t1 = nv(l); } if (L.v === 't' && nv(R) !== null) { if (lo) t1 = nv(R); else t0 = nv(R); } });
          items.push({ kind: 'pcurve', fx: (t) => X(0, 0, t, 0), fy: (t) => Y(0, 0, t, 0), t0, t1, col, row: i });
        }
        else if (a.kind === 'polar') { const R = compile(a.ast, env); items.push({ kind: 'pcurve', polar: true, fx: (q) => R(0, 0, 0, q) * Math.cos(q * (env.deg ? Math.PI / 180 : 1)), fy: (q) => R(0, 0, 0, q) * Math.sin(q * (env.deg ? Math.PI / 180 : 1)), t0: 0, t1: env.deg ? 720 : 4 * Math.PI, col, row: i }); }
      } catch (e) { res = { err: e.message, col }; }
      info[i] = res;
    });
    return { items, info, env };
  }
  const pretty = (v) => v.replace(/_(\w+)/, (m, s) => s.split('').map((c) => '₀₁₂₃₄₅₆₇₈₉'[+c] || c).join(''));

  /* ───────── yozuv: oddiy matn → TeX va LaTeX → oddiy matn ───────── */
  const isAtom = (a) => a && ('n' in a ? a.n >= 0 : !!(a.v || a.f || a.call || a.list || a.pt || a.idx || a.g || a.range));
  function numTex(v) { if (v === Math.PI) return '\\pi'; let s = String(+v.toPrecision(12)); if (/e/.test(s)) { const [m, e] = s.split('e'); return `${m}\\cdot 10^{${+e}}`; } return s; }
  function idTex(v) { if (v === 'pi') return '\\pi'; if (v === 'θ') return '\\theta'; const m = v.match(/^([A-Za-z])_(\w+)$/); return m ? `${m[1]}_{${m[2]}}` : v; }
  function texOf(a) {
    if (!a) return '';
    if ('n' in a) return numTex(a.n);
    if (a.g) { const s = texOf(a.g); return a.g.b === '/' || a.g.g ? s : `\\left(${s}\\right)`; }
    if (a.v) return idTex(a.v);
    if (a.u) return '-' + (a.a.b === '+' || a.a.b === '-' ? `\\left(${texOf(a.a)}\\right)` : texOf(a.a));
    if (a.fact) return (isAtom(a.fact) ? texOf(a.fact) : `\\left(${texOf(a.fact)}\\right)`) + '!';
    if (a.list) return `\\left[${a.list.map(texOf).join(',')}\\right]`;
    if (a.range) return `\\left[${texOf(a.range[0])}\\ldots ${texOf(a.range[1])}\\right]`;
    if (a.idx) return `${texOf(a.idx)}\\left[${texOf(a.i)}\\right]`;
    if (a.pt) return `\\left(${texOf(a.pt[0])},${texOf(a.pt[1])}\\right)`;
    if (a.call) return `${a.call}\\left(${texOf(a.a)}\\right)`;
    if (a.f) {
      const A = a.args.map(texOf);
      if (a.f === 'sqrt') return `\\sqrt{${texOf(unG(a.args[0]))}}`;
      if (a.f === 'abs') return `\\left|${A[0]}\\right|`;
      if (['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'ln', 'log', 'exp', 'arcsin', 'arccos', 'arctan'].includes(a.f)) return `\\${a.f}\\left(${A.join(',')}\\right)`;
      return `\\operatorname{${a.f}}\\left(${A.join(',')}\\right)`;
    }
    const L = a.l, R = a.r;
    if (a.b === '/') return `\\frac{${texOf(unG(L))}}{${texOf(unG(R))}}`;
    if (a.b === '^') { const base = isAtom(L) && !L.u ? texOf(L) : `\\left(${texOf(L)}\\right)`; return `${base}^{${texOf(unG(R))}}`; }
    const wrap = (x) => (x.b === '+' || x.b === '-' ? `\\left(${texOf(x)}\\right)` : texOf(x));
    if (a.b === '*') { const l = wrap(L), r = wrap(R); const needDot = !a.im || (/[0-9.]$/.test(l) && /^[0-9.]/.test(r)) || ('n' in (unG(R) || {})); return needDot ? `${l}\\cdot ${r}` : `${l}${r}`; }
    if (a.b === '-') return `${texOf(L)}-${R.b === '+' || R.b === '-' ? `\\left(${texOf(R)}\\right)` : texOf(R)}`;
    return `${texOf(L)}+${texOf(R)}`;
  }
  const RELTEX = { '=': '=', '<': '<', '>': '>', '<=': '\\le ', '>=': '\\ge ', '~': '\\sim ' };
  function texRow(src) {   // oddiy matnli qatorni chiroyli TeX ga
    try {
      const [body, conds] = stripRestrictions(String(src));
      const tk = tokenize(body); if (!tk.length) return '';
      const idx = splitTop(tk, (t) => t.k === 'op' && (REL.includes(t.v) || t.v === '~' || t.v === ','));
      let out = '', last = 0;
      idx.forEach((i) => { out += texOf(parseAll(tk.slice(last, i))) + (tk[i].v === ',' ? ',' : RELTEX[tk[i].v]); last = i + 1; });
      out += texOf(parseAll(tk.slice(last)));
      conds.forEach((c) => { out += `\\left\\{${texRow(c)}\\right\\}`; });
      return out;
    } catch (e) { return String(src).replace(/\\/g, '\\backslash ').replace(/([{}#$%&_])/g, '\\$1'); }
  }
  function latexToPlain(tex) {
    let i = 0; const s = String(tex || '');
    const CMD = { cdot: '*', times: '*', div: '/', pi: 'pi', theta: 'θ', le: '<=', leq: '<=', ge: '>=', geq: '>=', lt: '<', gt: '>', sim: '~', ldots: '...', cdots: '...', dots: '...', infty: '1e300',
      lbrack: '[', rbrack: ']', lbrace: '{', rbrace: '}', '{': '{', '}': '}', ',': '', ':': '', ';': '', '!': '', ' ': '', quad: '', qquad: '', exponentialE: 'e', mid: '|', vert: '|', lvert: '|', rvert: '|', degree: '*pi/180', circ: '*pi/180' };
    const FN2 = ['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'arcsin', 'arccos', 'arctan', 'ln', 'log', 'exp'];
    function cmd() { i++; if (!/[A-Za-z]/.test(s[i] || '')) return s[i++] || ''; let j = i; while (j < s.length && /[A-Za-z]/.test(s[j])) j++; const n = s.slice(i, j); i = j; return n; }
    function group() { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const r = seq('}'); i++; return r; } if (s[i] === '\\') { const n = cmd(); return conv(n); } return s[i++] || ''; }
    function conv(n) {
      if (n === 'frac' || n === 'dfrac' || n === 'tfrac') { const a = group(), b = group(); return `((${a})/(${b}))`; }
      if (n === 'sqrt') { let k = null; if (s[i] === '[') { i++; k = seq(']'); i++; } const a = group(); return k ? `((${a})^(1/(${k})))` : `sqrt(${a})`; }
      if (n === 'left' || n === 'right' || n === 'bigl' || n === 'bigr' || n === 'Bigl' || n === 'Bigr') { while (s[i] === ' ') i++; let d = s[i] === '\\' ? cmd() : s[i++]; if (d === '.') return ''; if (d === '|' || d === 'vert' || d === 'lvert' || d === 'rvert') return n === 'left' ? 'abs(' : ')'; return CMD[d] !== undefined ? CMD[d] : d; }
      if (n === 'operatorname' || n === 'mathrm' || n === 'text' || n === 'mathit' || n === 'mathbf') return group();
      if (FN2.includes(n)) return n;
      if (n === 'placeholder') { if (s[i] === '[') { i++; seq(']'); i++; } group(); return ''; }
      if (CMD[n] !== undefined) return CMD[n];
      return n;
    }
    function seq(end) {
      let o = '';
      while (i < s.length && s[i] !== end) {
        const c = s[i];
        if (c === '\\') o += conv(cmd());
        else if (c === '{') { i++; o += '(' + seq('}') + ')'; i++; }
        else if (c === '^') { i++; o += '^(' + group() + ')'; }
        else if (c === '_') { i++; const g = group(); o += /^\d+$/.test(g) ? '_' + g : '_(' + g + ')'; }
        else if (c === ' ' || c === '&') i++;
        else { o += c; i++; }
      }
      return o;
    }
    const out = seq(null);
    return out;
  }

  /* ───────── aniq javob: kasr, ildiz, π ───────── */
  function ratApprox(v, maxD) {
    if (!isFinite(v)) return null; const sg = v < 0 ? -1 : 1; let x = Math.abs(v), a = Math.floor(x), h1 = 1, h0 = 0, k1 = 0, k0 = 1, h = a, k = 1;
    for (let it = 0; it < 30; it++) { h = a * h1 + h0; k = a * k1 + k0; if (k > maxD) return null; if (Math.abs(h / k - Math.abs(v)) < 1e-9 * Math.max(1, Math.abs(v))) return [sg * h, k]; h0 = h1; h1 = h; k0 = k1; k1 = k; const f = x - Math.floor(x); if (f < 1e-12) break; x = 1 / f; a = Math.floor(x); }
    return Math.abs(h / k - Math.abs(v)) < 1e-9 * Math.max(1, Math.abs(v)) ? [sg * h, k] : null;
  }
  const fracTex = (n, d) => (d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`);
  function exactTex(v) {
    if (!isFinite(v)) return null;
    if (Math.abs(v - Math.round(v)) < 1e-10) return null;
    const r = ratApprox(v, 1000); if (r) return fracTex(r[0], r[1]);
    const q = ratApprox(v * v, 400);
    if (q && q[0] > 0 && q[0] * q[1] < 1e6) {   // ±√(p/q) = √(pq)/q
      let N = q[0] * q[1], out = 1; for (let f = 2; f * f <= N; f++) while (N % (f * f) === 0) { N /= f * f; out *= f; }
      if (N > 1) { const g = gcd2(out, q[1]), a = out / g, d = q[1] / g, sg = v < 0 ? '-' : ''; const num = `${a === 1 ? '' : a}\\sqrt{${N}}`; return sg + (d === 1 ? num : `\\frac{${num}}{${d}}`); }
    }
    const p = ratApprox(v / Math.PI, 12); if (p && p[0]) { const [n, d] = p, sg = n < 0 ? '-' : '', a = Math.abs(n); const num = `${a === 1 ? '' : a}\\pi`; return sg + (d === 1 ? num : `\\frac{${num}}{${d}}`); }
    return null;
  }
  function fmt(v) {   // grafikdagi yozuvlar uchun (o'nli kasr)
    if (!isFinite(v)) return isNaN(v) ? 'aniqlanmagan' : (v > 0 ? '∞' : '−∞');
    if (Math.abs(v) < 1e-10) return '0';
    const r = Math.abs(v) >= 1e6 || Math.abs(v) < 1e-4 ? +v.toPrecision(6) : Math.round(v * 1e4) / 1e4;
    return String(r).replace('-', '−');
  }
  function decTex(v) { if (!isFinite(v)) return isNaN(v) ? '\\text{aniqlanmagan}' : (v > 0 ? '\\infty' : '-\\infty'); if (Math.abs(v) < 1e-12) return '0'; const s = Math.abs(v) >= 1e9 || Math.abs(v) < 1e-5 ? v.toExponential(5) : String(+v.toPrecision(10)); if (/e/.test(s)) { const [m, e] = s.split('e'); return `${+(+m).toPrecision(6)}\\cdot 10^{${+e}}`; } return s; }
  function valueTex(v) {
    if (isA(v)) return `\\left[${v.slice(0, 40).map((x) => { const e = exactTex(x); return e || decTex(x); }).join(',')}${v.length > 40 ? ',\\ldots' : ''}\\right]`;
    const e = exactTex(v); return e ? `${e}\\approx ${decTex(+v.toPrecision(8))}` : decTex(v);
  }
  const niceStep = (span) => { const raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };

  /* ───────── grafik dvigatel ───────── */
  function Plot(canvas, opts) {
    const P = { canvas, ctx: canvas.getContext('2d'), view: Object.assign({ x: 0, y: 0, s: 40 }, opts.view || {}), items: [], pois: [], sel: null, interactive: opts.interactive !== false };
    P.dark = () => document.body.classList.contains('dark');
    P.resize = () => { const r = canvas.getBoundingClientRect(), d = window.devicePixelRatio || 1; canvas.width = Math.max(1, r.width * d); canvas.height = Math.max(1, r.height * d); P.w = r.width; P.h = r.height; P.d = d; P.draw(); };
    P.sx = (x) => P.w / 2 + (x - P.view.x) * P.view.s; P.sy = (y) => P.h / 2 - (y - P.view.y) * P.view.s;
    P.wx = (px) => P.view.x + (px - P.w / 2) / P.view.s; P.wy = (py) => P.view.y - (py - P.h / 2) / P.view.s;
    P.draw = () => {
      const c = P.ctx, d = P.d || 1; if (!P.w) return;
      c.setTransform(d, 0, 0, d, 0, 0); const dk = P.dark();
      c.fillStyle = dk ? '#0E1424' : '#FFFFFF'; c.fillRect(0, 0, P.w, P.h);
      const x0 = P.wx(0), x1 = P.wx(P.w), y0 = P.wy(P.h), y1 = P.wy(0), st = niceStep(x1 - x0);
      c.lineWidth = 1;
      for (const [k, col] of [[st / 5, dk ? 'rgba(255,255,255,.04)' : 'rgba(15,27,61,.045)'], [st, dk ? 'rgba(255,255,255,.1)' : 'rgba(15,27,61,.11)']]) {
        c.strokeStyle = col; c.beginPath();
        for (let x = Math.ceil(x0 / k) * k; x <= x1; x += k) { const X = Math.round(P.sx(x)) + 0.5; c.moveTo(X, 0); c.lineTo(X, P.h); }
        for (let y = Math.ceil(y0 / k) * k; y <= y1; y += k) { const Y = Math.round(P.sy(y)) + 0.5; c.moveTo(0, Y); c.lineTo(P.w, Y); }
        c.stroke();
      }
      c.strokeStyle = dk ? 'rgba(255,255,255,.7)' : '#1F2937'; c.lineWidth = 1.5; c.beginPath();
      const ax = Math.round(P.sx(0)) + 0.5, ay = Math.round(P.sy(0)) + 0.5;
      if (ax > 0 && ax < P.w) { c.moveTo(ax, 0); c.lineTo(ax, P.h); } if (ay > 0 && ay < P.h) { c.moveTo(0, ay); c.lineTo(P.w, ay); } c.stroke();
      c.fillStyle = dk ? 'rgba(255,255,255,.65)' : '#4B5563'; c.font = '600 11px Inter, system-ui, sans-serif';
      const lx = Math.min(Math.max(ax, 4), P.w - 30), ly = Math.min(Math.max(ay, 4), P.h - 16);
      c.textAlign = 'center'; c.textBaseline = 'top';
      for (let x = Math.ceil(x0 / st) * st; x <= x1; x += st) { if (Math.abs(x) < st / 2) continue; c.fillText(fmtAxis(x, st), P.sx(x), ly + 4); }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) { if (Math.abs(y) < st / 2) continue; c.fillText(fmtAxis(y, st), lx - 5, P.sy(y)); }
      if (ax > 0 && ax < P.w && ay > 0 && ay < P.h) { c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText('0', ax - 4, ay + 4); }
      P.items.forEach((it) => { try { drawItem(P, it); } catch (e) {} });
      P.pois.forEach((q) => { c.beginPath(); c.arc(P.sx(q.x), P.sy(q.y), q === P.sel ? 6 : 4, 0, 7); c.fillStyle = q === P.sel ? q.col : (dk ? '#9CA3AF' : '#6B7280'); c.fill(); });
      if (P.sel) label(P, P.sel);
    };
    P.setItems = (items) => { P.items = items; P.pois = findPois(P); P.sel = null; P.draw(); };
    if (P.interactive) bindGestures(P);
    return P;
  }
  function fmtAxis(v, st) { const dec = Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); return Number(v.toFixed(dec)).toString().replace('-', '−'); }
  function label(P, q) {
    const c = P.ctx, t = `(${fmt(q.x)}, ${fmt(q.y)})`; c.font = '700 12.5px Inter, system-ui, sans-serif';
    const w = c.measureText(t).width + 14, X = Math.min(P.sx(q.x) + 10, P.w - w - 4), Y = Math.max(P.sy(q.y) - 34, 4);
    c.fillStyle = P.dark() ? '#1F2937' : '#FFFFFF'; c.strokeStyle = q.col; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect ? c.roundRect(X, Y, w, 24, 8) : c.rect(X, Y, w, 24); c.fill(); c.stroke();
    c.fillStyle = P.dark() ? '#F9FAFB' : '#111827'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, X + 7, Y + 12);
  }
  function strokeSeries(P, pts) {
    const c = P.ctx; c.beginPath(); let pen = false, py = null;
    pts.forEach(([x, y]) => { if (!isFinite(y) || !isFinite(x)) { pen = false; return; } const X = P.sx(x), Y = P.sy(y); if (pen && py !== null && Math.abs(Y - py) > P.h * 2) pen = false; if (Math.abs(Y) > 1e5 || Math.abs(X) > 1e5) { pen = false; return; } if (!pen) { c.moveTo(X, Y); pen = true; } else c.lineTo(X, Y); py = Y; });
    c.stroke();
  }
  function drawItem(P, it) {
    const c = P.ctx; c.strokeStyle = it.col; c.fillStyle = it.col; c.lineWidth = it.lw || 2.6; c.lineJoin = 'round'; c.lineCap = 'round';
    const x0 = P.wx(0), x1 = P.wx(P.w), y0 = P.wy(P.h), y1 = P.wy(0);
    if (it.kind === 'fx' || it.kind === 'ineq') {
      const f = it.fn, N = Math.ceil(P.w), raw = [];
      for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; raw.push([x, f(x)]); }
      const k = raw.reduce((m, [, y]) => (isA(y) ? Math.max(m, y.length) : m), 0);
      const series = k ? Array.from({ length: k }, (_, j) => raw.map(([x, y]) => [x, isA(y) ? y[j] : y])) : [raw];
      series.forEach((pts) => {
        if (it.kind === 'ineq') {
          c.save(); c.globalAlpha = 0.16; c.beginPath();
          const up = it.rel === '>' || it.rel === '>=';
          pts.forEach(([x, y], i) => { const ok = !it.cond || it.cond(x, y, 0, 0); const Y = isFinite(y) && ok ? Math.min(Math.max(P.sy(y), -10), P.h + 10) : (up ? P.h + 10 : -10); const X = P.sx(x); if (!i) c.moveTo(X, up ? -10 : P.h + 10); c.lineTo(X, ok ? Y : (up ? -10 : P.h + 10)); });
          c.lineTo(P.w, up ? -10 : P.h + 10); c.closePath(); c.fill(); c.restore();
          if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]);
        }
        strokeSeries(P, it.cond ? pts.map(([x, y]) => [x, it.cond(x, y, 0, 0) ? y : NaN]) : pts); c.setLineDash([]);
      });
    } else if (it.kind === 'vline') {
      const X = P.sx(it.val); if (!it.cond) { c.beginPath(); c.moveTo(X, 0); c.lineTo(X, P.h); c.stroke(); return; }
      const pts = []; for (let j = 0; j <= P.h; j += 2) { const y = P.wy(j); pts.push([it.val, it.cond(it.val, y, 0, 0) ? y : NaN]); } strokeSeries(P, pts);
    } else if (it.kind === 'fy' || it.kind === 'ineqx') {
      const g = it.fn, N = Math.ceil(P.h), pts = [];
      for (let i = 0; i <= N; i++) { const y = y0 + (y1 - y0) * i / N; pts.push([g(y), y]); }
      if (it.kind === 'ineqx') { c.save(); c.globalAlpha = 0.16; c.beginPath(); const right = it.rel === '>' || it.rel === '>='; pts.forEach(([x, y], i) => { const X = isFinite(x) ? P.sx(x) : (right ? -10 : P.w + 10); if (!i) c.moveTo(right ? P.w + 10 : -10, P.sy(y)); c.lineTo(X, P.sy(y)); }); c.lineTo(right ? P.w + 10 : -10, -10); c.closePath(); c.fill(); c.restore(); if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]); }
      c.beginPath(); let pen = false; pts.forEach(([x, y]) => { if (!isFinite(x)) { pen = false; return; } if (!pen) { c.moveTo(P.sx(x), P.sy(y)); pen = true; } else c.lineTo(P.sx(x), P.sy(y)); }); c.stroke(); c.setLineDash([]);
    } else if (it.kind === 'implicit' || it.kind === 'ineq2') {
      const F = it.F, cell = 4, cols = Math.ceil(P.w / cell) + 1, rows = Math.ceil(P.h / cell) + 1, g = new Float64Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const v = F(P.wx(i * cell), P.wy(j * cell)); g[j * cols + i] = typeof v === 'number' ? v : NaN; }
      if (it.kind === 'ineq2') {
        c.save(); c.globalAlpha = 0.16; const want = it.rel;
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) { const v = g[j * cols + i]; if (want === '<' || want === '<=' ? v < 0 : v > 0) c.fillRect(i * cell, j * cell, cell, cell); }
        c.restore(); if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]);
      }
      c.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = g[j * cols + i], b = g[j * cols + i + 1], d2 = g[(j + 1) * cols + i], e = g[(j + 1) * cols + i + 1];
        if (!(isFinite(a) && isFinite(b) && isFinite(d2) && isFinite(e))) continue;
        const X = i * cell, Y = j * cell, seg = [], lerp = (p, q) => p / (p - q);
        if ((a < 0) !== (b < 0)) seg.push([X + cell * lerp(a, b), Y]);
        if ((b < 0) !== (e < 0)) seg.push([X + cell, Y + cell * lerp(b, e)]);
        if ((d2 < 0) !== (e < 0)) seg.push([X + cell * lerp(d2, e), Y + cell]);
        if ((a < 0) !== (d2 < 0)) seg.push([X, Y + cell * lerp(a, d2)]);
        if (seg.length >= 2) { if (Math.max(Math.abs(a), Math.abs(b), Math.abs(d2), Math.abs(e)) > 1e6) continue; c.moveTo(seg[0][0], seg[0][1]); c.lineTo(seg[1][0], seg[1][1]); if (seg.length === 4) { c.moveTo(seg[2][0], seg[2][1]); c.lineTo(seg[3][0], seg[3][1]); } }
      }
      c.stroke(); c.setLineDash([]);
    } else if (it.kind === 'pcurve') {
      const N = 1500, pts = []; for (let i = 0; i <= N; i++) { const t = it.t0 + (it.t1 - it.t0) * i / N; const X = it.fx(t), Y = it.fy(t); pts.push([typeof X === 'number' ? X : NaN, typeof Y === 'number' ? Y : NaN]); }
      strokeSeries(P, pts);
    } else if (it.kind === 'points') {
      it.pts.forEach(([x, y]) => { if (!isFinite(x) || !isFinite(y)) return; c.beginPath(); c.arc(P.sx(x), P.sy(y), 5.5, 0, 7); c.fill(); if (it.labels) { c.font = '700 12px Inter, system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'bottom'; c.fillText(`(${fmt(x)}, ${fmt(y)})`, P.sx(x) + 8, P.sy(y) - 6); } });
      if (it.join && it.pts.length > 1) { c.beginPath(); it.pts.forEach(([x, y], i) => (i ? c.lineTo(P.sx(x), P.sy(y)) : c.moveTo(P.sx(x), P.sy(y)))); if (it.close) c.closePath(); c.stroke(); }
    }
  }
  function findPois(P) {
    const out = [], fx = P.items.filter((i) => i.kind === 'fx' && !i.noPoi);
    if (!P.w) return out;
    const x0 = P.wx(0), x1 = P.wx(P.w), N = 600, dx = (x1 - x0) / N;
    const num = (f) => (x) => { const v = f(x); return typeof v === 'number' ? v : NaN; };
    const bis = (g, a, b) => { let ga = g(a); for (let k = 0; k < 60; k++) { const m = (a + b) / 2, gm = g(m); if (!isFinite(gm)) return null; if ((gm < 0) === (ga < 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };
    const add = (x, y, col) => { if (isFinite(x) && isFinite(y) && !out.some((q) => Math.abs(q.x - x) < 1e-6 && Math.abs(q.y - y) < 1e-6)) out.push({ x: snap(x), y: snap(y), col }); };
    fx.forEach((it) => {
      const f = num(it.fn); let px = x0, pv = f(x0), pd = null;
      const y0v = f(0); if (isFinite(y0v) && x0 < 0 && x1 > 0) add(0, y0v, it.col);
      for (let i = 1; i <= N; i++) {
        const x = x0 + i * dx, v = f(x);
        if (isFinite(v) && isFinite(pv)) {
          if (v === 0) add(x, 0, it.col);
          else if ((v < 0) !== (pv < 0) && Math.abs(v - pv) < (P.h / P.view.s)) { const r = bis(f, px, x); if (r !== null) add(r, 0, it.col); }
          const d = v - pv;
          if (pd !== null && (d < 0) !== (pd < 0) && Math.abs(d) < P.h / P.view.s / 20) { const r = bis((t) => f(t + 1e-6) - f(t - 1e-6), x - 2 * dx, x); if (r !== null) add(r, f(r), it.col); }
          pd = d;
        } else pd = null;
        px = x; pv = v;
      }
    });
    for (let a = 0; a < fx.length; a++) for (let b = a + 1; b < fx.length; b++) {
      const fa = num(fx[a].fn), fb = num(fx[b].fn), g = (x) => fa(x) - fb(x); let px = x0, pv = g(x0);
      for (let i = 1; i <= N; i++) { const x = x0 + i * dx, v = g(x); if (isFinite(v) && isFinite(pv) && (v < 0) !== (pv < 0) && Math.abs(v - pv) < P.h / P.view.s) { const r = bis(g, px, x); if (r !== null) add(r, fa(r), fx[a].col); } px = x; pv = v; }
    }
    return out.slice(0, 80);
  }
  const snap = (v) => { const r = Math.round(v); if (Math.abs(v - r) < 1e-7) return r; return Math.round(v * 1e6) / 1e6; };
  function bindGestures(P) {
    const cv = P.canvas; let drag = null, pinch = null, moved = false;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); drag = { x, y, vx: P.view.x, vy: P.view.y, id: e.pointerId }; moved = false; });
    cv.addEventListener('pointermove', (e) => { if (!drag || pinch || e.pointerId !== drag.id) return; const [x, y] = pos(e); if (Math.abs(x - drag.x) + Math.abs(y - drag.y) > 4) moved = true; if (!moved) return; P.view.x = drag.vx - (x - drag.x) / P.view.s; P.view.y = drag.vy + (y - drag.y) / P.view.s; P.draw(); schedulePoi(P); });
    cv.addEventListener('pointerup', (e) => { if (drag && !moved) pick(P, ...pos(e)); drag = null; });
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = pos(e); zoomAt(P, x, y, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
    cv.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { const [a, b] = e.touches; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), s: P.view.s }; } }, { passive: true });
    cv.addEventListener('touchmove', (e) => { if (pinch && e.touches.length === 2) { e.preventDefault(); const [a, b] = e.touches; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); const r = cv.getBoundingClientRect(); const cx = (a.clientX + b.clientX) / 2 - r.left, cy = (a.clientY + b.clientY) / 2 - r.top; const target = Math.min(5000, Math.max(0.05, pinch.s * d / pinch.d)); zoomAt(P, cx, cy, target / P.view.s); } }, { passive: false });
    cv.addEventListener('touchend', () => { if (pinch) { pinch = null; drag = null; } });
  }
  let poiT = null; function schedulePoi(P) { clearTimeout(poiT); poiT = setTimeout(() => { const s = P.sel; P.pois = findPois(P); P.sel = (s && P.pois.find((q) => Math.abs(q.x - s.x) < 1e-6 && Math.abs(q.y - s.y) < 1e-6)) || null; P.draw(); }, 120); }
  function zoomAt(P, x, y, k) { const wx = P.wx(x), wy = P.wy(y); P.view.s = Math.min(5000, Math.max(0.05, P.view.s * k)); P.view.x = wx - (x - P.w / 2) / P.view.s; P.view.y = wy + (y - P.h / 2) / P.view.s; P.draw(); schedulePoi(P); }
  function pick(P, px, py) {
    let best = null, bd = 18;
    P.pois.forEach((q) => { const d = Math.hypot(P.sx(q.x) - px, P.sy(q.y) - py); if (d < bd) { bd = d; best = q; } });
    if (!best) {
      P.items.filter((i) => i.kind === 'fx').forEach((it) => { const x = P.wx(px), y = it.fn(x); if (typeof y === 'number' && isFinite(y)) { const d = Math.abs(P.sy(y) - py); if (d < bd) { const xr = Math.round(x * 100) / 100; bd = d; best = { x: snap(xr), y: snap(it.fn(xr)), col: it.col }; } } });
      P.items.filter((i) => i.kind === 'points').forEach((it) => it.pts.forEach(([x, y]) => { const d = Math.hypot(P.sx(x) - px, P.sy(y) - py); if (d < bd) { bd = d; best = { x, y, col: it.col }; } }));
    }
    P.sel = best; P.draw();
  }

  /* ───────── yuklovchilar ───────── */
  const loaded = {};
  function loadOnce(key, fn) { if (!loaded[key]) loaded[key] = fn().catch((e) => { loaded[key] = null; throw e; }); return loaded[key]; }
  const addScript = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  const addCss = (href) => { if (document.querySelector(`link[href="${href}"]`)) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
  function loadKatex() { return loadOnce('katex', async () => { addCss(KATEX + 'katex.min.css'); if (!window.katex) await addScript(KATEX + 'katex.min.js'); }); }
  function loadMathLive() {
    return loadOnce('ml', async () => {
      await loadKatex();
      if (!window.MathfieldElement) await addScript(MLIVE + 'mathlive.min.js');
      const M = window.MathfieldElement; if (!M) throw new Error('MathLive');
      try { M.fontsDirectory = new URL(KATEX + 'fonts/', location.href).href; } catch (e) {}
      try { M.soundsDirectory = null; M.keypressSound = null; M.plonkSound = null; } catch (e) {}
      try { if (window.mathVirtualKeyboard) window.mathVirtualKeyboard.hide(); } catch (e) {}
    });
  }
  function tex(s, display) { try { return window.katex ? window.katex.renderToString(s, { throwOnError: false, displayMode: !!display, strict: 'ignore' }) : esc(s); } catch (e) { return esc(s); } }

  /* ───────── uslub (barcha klasslar wdc- bilan boshlanadi: ilovaning umumiy CSS'i bilan to'qnashmaydi) ───────── */
  const CSS = `
.wdc{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--bg,#F6F7FB);font-family:var(--font,Inter,system-ui,sans-serif);color:var(--i9,#12172B);overflow:hidden}
.wdc-g{position:relative;flex:1 1 auto;min-height:150px}
.wdc-g canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;display:block}
.wdc-zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
.wdc-zoom button{width:38px;height:38px;margin:0;padding:0;border-radius:12px;border:1px solid var(--line,#E5E9F2);background:var(--sur,#fff);color:inherit;font:700 15px/1 var(--font,Inter);cursor:pointer;display:grid;place-items:center;box-shadow:0 2px 6px rgba(15,27,61,.08)}
.wdc-zoom button>svg{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.wdc-zoom button.on{background:#0F1B3D;color:#fff;border-color:#0F1B3D}
.wdc-side{display:flex;flex-direction:column;min-height:0;max-height:46%;background:var(--sur,#fff);border-top:1px solid var(--line,#E5E9F2);flex:none}
.wdc.kp .wdc-side{max-height:68%}
.wdc-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
@media(min-width:820px){.wdc{flex-direction:row-reverse}.wdc-side{width:390px;max-height:none!important;border-top:none;border-right:1px solid var(--line,#E5E9F2)}}
.wdc-row{display:flex;align-items:stretch;border-bottom:1px solid var(--line,#E5E9F2);min-height:52px}
.wdc-row.wdc-focus{box-shadow:inset 3px 0 0 var(--me,#2F6FED);background:rgba(47,111,237,.035)}
.wdc-n{width:36px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:var(--b0,#F4F6FB);font-size:11px;color:var(--i5,#6B7280);padding:4px 0}
.wdc-c{width:18px;height:18px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;margin:0;flex:none}
.wdc-c.wdc-off{background:transparent!important}
.wdc-m{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:4px 6px 4px 10px}
.wdc-m math-field{display:block;width:100%;font-size:20px;border:none;background:transparent;color:inherit;outline:none;padding:6px 2px;margin:0;--caret-color:var(--me,#2F6FED);--selection-background-color:rgba(47,111,237,.18);--contains-highlight-background-color:transparent;--primary-color:var(--me,#2F6FED);--placeholder-color:#94A3B8}
.wdc-m math-field::part(menu-toggle),.wdc-m math-field::part(virtual-keyboard-toggle){display:none}
.wdc-m math-field::part(content){padding:2px 0}
.wdc-plain{width:100%;border:none;background:transparent;color:inherit;font:500 17px/1.3 'JetBrains Mono',ui-monospace,monospace;outline:none;padding:8px 0;margin:0;font-variant-ligatures:none}
.wdc-r{font:600 14px/1.4 var(--font,Inter);color:var(--i7,#374151);overflow-x:auto;overflow-y:hidden;padding:0 2px 4px}
.wdc-r:empty{display:none}
.wdc-r .katex{font-size:1.08em}
.wdc-r.wdc-err{color:#E8374A;font-size:12.5px}
.wdc-slb{border:1px solid var(--line,#E5E9F2);background:var(--b0,#F1F4FA);border-radius:8px;padding:5px 10px;margin:4px 6px 0 0;font:700 12.5px/1 var(--font,Inter);color:var(--me,#2F6FED);cursor:pointer}
.wdc-rg{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:2px}
.wdc-x{width:40px;flex:none;border:none;background:transparent;color:var(--i5,#9CA3AF);font-size:22px;line-height:1;cursor:pointer;padding:0;margin:0}
.wdc-sl{display:flex;align-items:center;gap:8px;font:600 12px/1 var(--font,Inter);color:var(--i5,#6B7280);padding:4px 0}
.wdc-sl input{flex:1;min-width:0;accent-color:var(--me,#2F6FED);margin:0}
.wdc-tb{border-collapse:collapse;margin:6px 0 2px;font:500 15px/1 'JetBrains Mono',ui-monospace,monospace}
.wdc-tb th{background:var(--b0,#EEF2FF);font-weight:600;padding:0;border:1px solid var(--line,#E5E9F2)}
.wdc-tb th input{width:70px;text-align:center;border:none;background:transparent;font:700 14px/1 'JetBrains Mono',ui-monospace,monospace;color:inherit;padding:8px 2px;margin:0;outline:none}
.wdc-tb td{border:1px solid var(--line,#E5E9F2);padding:0}
.wdc-tb td input{width:70px;border:none;background:transparent;text-align:center;font:500 15px/1 'JetBrains Mono',ui-monospace,monospace;color:inherit;padding:9px 2px;margin:0;outline:none}
.wdc-tb td input:focus,.wdc-tb th input:focus{background:rgba(47,111,237,.08)}
.wdc-tba{display:flex;gap:6px;margin:4px 0 4px}.wdc-tba button{border:1px solid var(--line,#E5E9F2);background:var(--sur,#fff);border-radius:8px;padding:6px 10px;margin:0;font:700 12px/1 var(--font,Inter);color:var(--i7,#374151);cursor:pointer}
.wdc-add{display:flex;gap:8px;padding:10px}
.wdc-add button{flex:1;border:1px dashed #CBD5E1;border-radius:12px;background:transparent;color:var(--me,#2F6FED);font:700 13.5px/1 var(--font,Inter);padding:12px 8px;margin:0;cursor:pointer}
.wdc-help{font-size:12.5px;color:var(--i5,#6B7280);padding:2px 14px 16px;line-height:1.75}
.wdc-help b{color:var(--i7,#374151)}
.wdc-ex{display:inline-block;background:var(--b0,#F1F4FA);padding:1px 6px;border-radius:6px;margin:1px 2px;color:var(--i9,#12172B)}
.wdc-load{padding:16px;color:var(--i5,#6B7280);font-size:13px}
/* klaviatura */
.wdc-kp{flex:none;display:none;background:#D9DEE8;padding:6px 6px calc(6px + env(safe-area-inset-bottom));border-top:1px solid #C9D0DD;user-select:none;-webkit-user-select:none;touch-action:manipulation}
body.dark .wdc-kp{background:#1B2335;border-top-color:#2A3550}
.wdc.kp .wdc-kp{display:block}
.wdc-kt{display:flex;align-items:center;gap:4px;margin:0 0 6px}
.wdc-kt button{border:none;background:transparent;color:var(--i7,#4B5563);font:700 13.5px/1 var(--font,Inter);padding:8px 12px;margin:0;border-radius:9px;cursor:pointer}
.wdc-kt button.on{background:var(--sur,#fff);color:var(--me,#2F6FED);box-shadow:0 1px 0 rgba(15,27,61,.15)}
.wdc-kt .wdc-khide{margin-left:auto;padding:6px 10px}
.wdc-kt .wdc-khide>svg{width:20px;height:20px;display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.wdc-kg{display:grid;gap:5px}
.wdc-k{height:44px;min-width:0;margin:0;padding:0 2px;border:none;border-radius:9px;background:var(--sur,#fff);color:var(--i9,#12172B);box-shadow:0 1px 0 rgba(15,27,61,.22);display:flex;align-items:center;justify-content:center;font:500 18px/1 var(--font,Inter);cursor:pointer;overflow:hidden;white-space:nowrap}
.wdc-k .katex{font-size:17px}
.wdc-k.wdc-kd{font-size:20px;font-weight:600}
.wdc-k.wdc-kt2{font-size:14px;font-weight:600}
.wdc-k.wdc-kt3{font-size:10.5px;font-weight:700;letter-spacing:-.3px}
.wdc-k.wdc-ko .katex{font-size:18px}
.wdc-k.wdc-ko{background:#E9EEF8}
.wdc-k.wdc-kn{background:#B7C1D3;color:#12172B}
.wdc-k.wdc-kgo{background:var(--me,#2F6FED);color:#fff}
.wdc-k>svg{width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.wdc-k:active{transform:translateY(1px);box-shadow:none;filter:brightness(.94)}
body.dark .wdc-k{background:#2B3650;color:#E5E7EB;box-shadow:none}body.dark .wdc-k.wdc-ko{background:#34415F}body.dark .wdc-k.wdc-kn{background:#46557A;color:#fff}
@media(max-width:360px){.wdc-k{height:40px}.wdc-k .katex{font-size:15px}}
@media(min-width:820px){.wdc-k{height:40px}}
/* kichik grafik */
.wdc-mini{position:relative;border-radius:16px;overflow:hidden;border:1px solid var(--line,#E5E9F2);background:#fff}
.wdc-mini canvas{display:block;width:100%;height:100%;touch-action:none}
.wdc-lg{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px;pointer-events:none}
.wdc-lg>span{font-size:13px;background:rgba(255,255,255,.92);padding:3px 8px;border-radius:7px;border-left:3px solid;color:#12172B}
body.dark .wdc-lg>span{background:rgba(14,20,36,.92);color:#E5E7EB}`;
  function css() { if (!document.getElementById('wdcCss3')) { const s = document.createElement('style'); s.id = 'wdcCss3'; s.textContent = CSS; document.head.appendChild(s); } }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SVG = (d) => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const IC = { bs: SVG('<path d="M21 5H9l-6 7 6 7h12z"/><path d="M17 9l-6 6M11 9l6 6"/>'), left: SVG('<path d="M15 5l-7 7 7 7"/>'), right: SVG('<path d="M9 5l7 7-7 7"/>'), ent: SVG('<path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="M9 11l-4 4 4 4"/>'), hide: SVG('<path d="M6 9l6 6 6-6"/>'), kb: SVG('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7 14h10"/>') };

  /* ───────── klaviatura tuzilmasi ───────── */
  // k(insert, label, cls): label — TeX (KaTeX bilan chiziladi) yoki 'T:matn'
  const k = (ins, label, cls) => ({ ins, label: label == null ? ins : label, cls: cls || '' });
  const D = (d) => k(d, 'T:' + d, 'wdc-kd'), NAV = { bs: { cmd: 'bs', cls: 'wdc-kn' }, left: { cmd: 'left', cls: 'wdc-kn' }, right: { cmd: 'right', cls: 'wdc-kn' }, ent: { cmd: 'ent', cls: 'wdc-kgo' } };
  const KF = (name, ins) => k(ins || `\\${name}\\left(#0\\right)`, 'T:' + name, 'wdc-kt2');
  const OPN = (name) => k(`\\operatorname{${name}}\\left(#0\\right)`, 'T:' + name, name.length > 3 ? 'wdc-kt3' : 'wdc-kt2');
  const LAYOUTS = {
    '123': { cols: 9, rows: [
      [k('x'), k('y'), k('#@^{2}', '\\square^{2}'), k('#@^{#?}', '\\square^{\\square}'), D('7'), D('8'), D('9'), k('\\frac{#@}{#?}', '\\dfrac{\\square}{\\square}', 'wdc-ko'), NAV.bs],
      [k('(', 'T:('), k(')', 'T:)'), k('<'), k('>'), D('4'), D('5'), D('6'), k('\\times', '\\times', 'wdc-ko'), NAV.left],
      [k('\\left|#0\\right|', '\\left|\\square\\right|'), k(',', 'T:,'), k('\\le'), k('\\ge'), D('1'), D('2'), D('3'), k('-', '-', 'wdc-ko'), NAV.right],
      [k('\\sqrt{#0}', '\\sqrt{\\square}'), k('\\pi'), KF('sin'), KF('cos'), D('0'), D('.'), k('=', '=', 'wdc-ko'), k('+', '+', 'wdc-ko'), NAV.ent],
    ] },
    'f(x)': { cols: 9, rows: [
      [KF('sin'), KF('cos'), KF('tan'), k('\\theta'), KF('ln'), KF('log'), k('e^{#?}', 'e^{\\square}'), k('\\sqrt[#?]{#0}', '\\sqrt[n]{\\square}'), NAV.bs],
      [k('x_1'), k('y_1'), k('\\sim', '\\sim'), k('t'), k('\\left[#0\\right]', '\\left[\\square\\right]'), k('\\left\\{#0\\right\\}', '\\left\\{\\square\\right\\}'), k('#@!', 'n!'), k('\\ldots', '\\ldots'), NAV.left],
      [k('a'), k('b'), k('m'), k('c'), OPN('mean'), OPN('median'), OPN('stdev'), OPN('total'), NAV.right],
      [k('f\\left(#0\\right)', 'f(x)'), k('g\\left(#0\\right)', 'g(x)'), OPN('nCr'), OPN('nPr'), OPN('min'), OPN('max'), OPN('sort'), OPN('length'), NAV.ent],
    ] },
    'abc': { cols: 10, rows: [
      'qwertyuiop'.split('').map((c) => k(c)),
      [...'asdfghjkl'.split('').map((c) => k(c)), NAV.bs],
      [...'zxcvbnm'.split('').map((c) => k(c)), NAV.left, NAV.right, NAV.ent],
    ] },
  };

  /* ───────── to'liq kalkulyator ───────── */
  const HELP = [['y=2x+1', 'chiziq'], ['f(x)=x^2-4', 'funksiya'], ['x^2+y^2=25', 'aylana'], ['y<x+3', 'tengsizlik'], ['(2,5)', 'nuqta'], ['a=3', 'slayder'], ['L=[2,4,4,5,7]', "ro'yxat"], ['mean(L)', "o'rtacha"], ['y_1~mx_1+b', 'regressiya'], ['(cos(t),sin(t))', 'parametrik'], ['r=1+cos(θ)', 'qutb'], ['y=x^2{x>0}', 'cheklov']];
  const touchUI = () => { try { return window.matchMedia('(pointer:coarse)').matches || window.innerWidth < 820; } catch (e) { return false; } };
  function mount(el, o) {
    o = o || {};
    css();
    let deg = false; try { deg = localStorage.getItem('wd_calc_deg') === '1'; } catch (e) {}
    const mk = (src, i) => (src && typeof src === 'object' && src.table ? { table: JSON.parse(JSON.stringify(src.table)), col: COLORS[i % COLORS.length], on: true } : { src: String(src || ''), col: COLORS[i % COLORS.length], on: true });
    const rows = (o.exprs && o.exprs.length ? o.exprs : ['']).map(mk);
    el.innerHTML = `<div class="wdc"><div class="wdc-g"><canvas></canvas><div class="wdc-zoom"><button data-z="in" aria-label="Kattalashtirish">+</button><button data-z="out" aria-label="Kichiklashtirish">−</button><button data-z="home" aria-label="Boshlang'ich ko'rinish">0</button><button data-z="deg" aria-label="Burchak birligi" style="font-size:11px">${deg ? 'GRAD' : 'RAD'}</button><button data-z="kb" aria-label="Klaviatura">${IC.kb}</button></div></div>
      <div class="wdc-side"><div class="wdc-list"><div class="wdc-rows"><div class="wdc-load">Kalkulyator yuklanmoqda…</div></div><div class="wdc-add"><button data-add="e">+ Ifoda</button><button data-add="t">+ Jadval</button></div><div class="wdc-help"></div></div>
      <div class="wdc-kp"><div class="wdc-kt">${Object.keys(LAYOUTS).map((n, i) => `<button data-kl="${n}" class="${i === 0 ? 'on' : ''}">${n === 'abc' ? 'ABC' : n}</button>`).join('')}<button class="wdc-khide" data-kh aria-label="Klaviaturani yopish">${IC.hide}</button></div><div class="wdc-kg"></div></div></div></div>`;
    const root = el.querySelector('.wdc'), cv = el.querySelector('canvas'), P = Plot(cv, { view: o.view || { x: 0, y: 0, s: 34 } });
    const home = Object.assign({}, P.view), box = el.querySelector('.wdc-rows'), list = el.querySelector('.wdc-list');
    let focus = 0, ML = false, alive = true, lastF = null;
    const render = () => {
      const { items, info } = build(rows.map((r) => (r.table ? { table: r.on ? r.table : { cols: [] }, col: r.col } : { src: r.on ? r.src : '', col: r.col, val: r.val })), { deg });
      P.setItems(items);
      info.forEach((inf, i) => {
        const row = box.children[i]; if (!row) return; const r = row.querySelector('.wdc-r'); if (!r) return; r.className = 'wdc-r'; r.innerHTML = '';
        row.querySelector('.wdc-c').classList.toggle('wdc-off', rows[i].on === false);
        if (rows[i].table) return;
        if (inf.err && rows[i].src.trim()) {
          r.classList.add('wdc-err'); r.textContent = inf.err;
          if (inf.missing) { r.classList.remove('wdc-err'); r.innerHTML = `<span style="color:#E8374A">${esc(inf.err)}</span><br>${inf.missing.filter((v) => /^[a-wzA-Z](_\w+)?$/.test(v)).map((v) => `<button class="wdc-slb" data-sl="${esc(v)}">slayder: ${tex(idTex(v))}</button>`).join('')}`; r.querySelectorAll('[data-sl]').forEach((b) => (b.onclick = () => { rows.splice(i, 0, { src: `${b.dataset.sl}=1`, col: COLORS[rows.length % COLORS.length], on: true }); drawRows(); render(); })); }
        }
        else if (inf.value !== undefined) r.innerHTML = tex('\\displaystyle =' + valueTex(inf.value));
        else if (inf.reg) r.innerHTML = `<div class="wdc-rg">${Object.entries(inf.reg.vals).map(([kk, v]) => tex(`${idTex(kk)}=${decTex(+v.toPrecision(6))}`)).join('')}${tex(`r^{2}=${decTex(+inf.reg.r2.toFixed(4))}`)}</div>`;
        else if (inf.param) {
          const v = inf.param.val;
          if (inf.param.slider) {
            const lo = Math.min(-10, Math.floor(v) - 5), hi = Math.max(10, Math.ceil(v) + 5);
            r.innerHTML = `<div class="wdc-sl"><span>${lo}</span><input type="range" min="${lo}" max="${hi}" step="0.1" value="${v}"><span>${hi}</span></div>`;
            const rg = r.querySelector('input'); rg.oninput = () => { rows[i].val = +rg.value; rows[i].src = `${inf.param.name}=${+(+rg.value).toFixed(2)}`; const f = row.querySelector('math-field, .wdc-plain'); if (f) setField(f, rows[i].src); render(); };
          } else r.innerHTML = tex('\\displaystyle =' + valueTex(v));
        }
        else if (inf.pts && inf.pts.length === 1) r.innerHTML = tex(`\\left(${valueTex(inf.pts[0][0]).split('\\approx')[0]},\\ ${valueTex(inf.pts[0][1]).split('\\approx')[0]}\\right)`);
      });
    };
    const setField = (f, src) => { if (f.tagName === 'MATH-FIELD') { f.__skip = true; f.value = texRow(src); f.__skip = false; } else f.value = src; };
    const syncField = (f) => { const row = f.closest('.wdc-row'); if (!row) return; const R = rows[+row.dataset.i]; if (!R) return; R.src = f.tagName === 'MATH-FIELD' ? latexToPlain(f.value) : f.value; R.val = null; render(); };
    const markFocus = (row) => box.querySelectorAll('.wdc-row').forEach((x) => x.classList.toggle('wdc-focus', x === row));
    function drawRows() {
      box.innerHTML = rows.map((r, i) => `<div class="wdc-row" data-i="${i}"><div class="wdc-n"><span>${i + 1}</span><button class="wdc-c" style="background:${r.col};border-color:${r.col}" aria-label="Ko'rsatish yoki yashirish"></button></div><div class="wdc-m">${r.table ? tableHtml(r.table) : ML ? '<math-field math-virtual-keyboard-policy="manual"></math-field>' : `<input class="wdc-plain" spellcheck="false" autocomplete="off" value="${esc(r.src)}" placeholder="ifoda kiriting">`}<div class="wdc-r"></div></div><button class="wdc-x" aria-label="O'chirish">×</button></div>`).join('');
      box.querySelectorAll('.wdc-row').forEach((row) => {
        const i = +row.dataset.i, R = rows[i];
        row.querySelector('.wdc-x').onclick = () => { rows.splice(i, 1); if (!rows.length) rows.push(mk('', 0)); lastF = null; drawRows(); render(); };
        row.querySelector('.wdc-c').onclick = () => { R.on = R.on === false; render(); };
        if (R.table) return bindTable(row, R);
        const f = row.querySelector('math-field, .wdc-plain');
        if (f.tagName === 'MATH-FIELD') {
          try { f.mathVirtualKeyboardPolicy = 'manual'; f.mathModeSpace = '\\,'; f.smartMode = false; f.smartFence = true; f.menuItems = []; f.placeholder = '\\text{ifoda kiriting}'; f.inlineShortcuts = Object.assign({}, f.inlineShortcuts, { theta: '\\theta', mean: '\\operatorname{mean}', median: '\\operatorname{median}', stdev: '\\operatorname{stdev}', stdevp: '\\operatorname{stdevp}', total: '\\operatorname{total}', length: '\\operatorname{length}' }); } catch (e) {}
          f.value = texRow(R.src);
          f.addEventListener('input', (ev) => { if (f.__skip) return; if (ev && ev.inputType === 'insertLineBreak') { addRow(i + 1); return; } syncField(f); });
          f.addEventListener('focusin', () => { focus = i; lastF = f; markFocus(row); if (touchUI()) showKp(true); });
          f.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); addRow(i + 1); } }, true);
        } else {
          f.oninput = () => syncField(f);
          f.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); addRow(i + 1); } };
          f.onfocus = () => { focus = i; lastF = f; markFocus(row); };
        }
      });
    }
    function tableHtml(t) {
      const n = Math.max(1, ...t.cols.map((c) => c.vals.length));
      let body = ''; for (let j = 0; j <= n; j++) body += `<tr>${t.cols.map((c, kk) => `<td><input data-c="${kk}" data-j="${j}" inputmode="decimal" value="${esc(c.vals[j] == null ? '' : c.vals[j])}"></td>`).join('')}</tr>`;
      return `<table class="wdc-tb"><thead><tr>${t.cols.map((c, kk) => `<th><input data-h="${kk}" value="${esc(pretty(c.name))}" aria-label="Ustun nomi"></th>`).join('')}</tr></thead><tbody>${body}</tbody></table><div class="wdc-tba"><button data-tc="+">+ ustun</button>${t.cols.length > 2 ? '<button data-tc="-">− ustun</button>' : ''}</div>`;
    }
    function bindTable(row, R) {
      row.querySelectorAll('[data-h]').forEach((inp) => (inp.oninput = () => { R.table.cols[+inp.dataset.h].name = inp.value.trim().replace(/[₀-₉]+/g, (m) => '_' + [...m].map((ch) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(ch)).join('')); render(); }));
      row.querySelectorAll('[data-c]').forEach((inp) => {
        inp.onfocus = () => { showKp(false); markFocus(row); };
        inp.oninput = () => { const c = R.table.cols[+inp.dataset.c], j = +inp.dataset.j; c.vals[j] = inp.value; const last = Math.max(...R.table.cols.map((x) => x.vals.length)); render(); if (j === last - 1 && inp.value !== '' && !row.querySelector(`[data-j="${last}"]`)) { const tb = row.querySelector('tbody'), tr = document.createElement('tr'); tr.innerHTML = R.table.cols.map((cc, kk) => `<td><input data-c="${kk}" data-j="${last}" inputmode="decimal"></td>`).join(''); tb.appendChild(tr); bindTable(row, R); } };
        inp.onkeydown = (e) => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); const nx = row.querySelector(`[data-c="${inp.dataset.c}"][data-j="${+inp.dataset.j + 1}"]`); if (nx) nx.focus(); } };
      });
      row.querySelectorAll('[data-tc]').forEach((b) => (b.onclick = () => { if (b.dataset.tc === '+') { const kk = R.table.cols.length; const sub = (R.table.cols[0].name.match(/_(\w+)$/) || [, '1'])[1]; R.table.cols.push({ name: `y_${+sub + kk - 1 || kk}`, vals: [] }); } else R.table.cols.pop(); drawRows(); render(); }));
    }
    function addRow(at, table) {
      const used = new Set(rows.map((r) => r.col)), col = COLORS.find((c) => !used.has(c)) || COLORS[at % COLORS.length];
      if (table) { const kk = rows.filter((r) => r.table).length + 1; rows.splice(at, 0, { table: { cols: [{ name: `x_${kk}`, vals: [] }, { name: `y_${kk}`, vals: [] }] }, col, on: true }); }
      else rows.splice(at, 0, { src: '', col, on: true });
      drawRows(); render(); focus = at;
      setTimeout(() => { const r = box.children[at]; const f = r && r.querySelector('math-field, .wdc-plain, td input'); if (f) { f.focus(); r.scrollIntoView({ block: 'nearest' }); } }, 30);
    }
    /* klaviatura */
    let layout = '123';
    const kg = el.querySelector('.wdc-kg');
    const keyLabel = (key) => (key.cmd ? IC[key.cmd] : key.label.startsWith('T:') ? esc(key.label.slice(2)) : tex(key.label));
    function drawKeys() {
      const L = LAYOUTS[layout]; kg.style.gridTemplateColumns = `repeat(${L.cols}, minmax(0, 1fr))`;
      const keys = L.rows.flat(); kg.innerHTML = keys.map((key, j) => `<button class="wdc-k ${key.cls}" data-k="${j}" aria-label="${esc(key.cmd || key.label.replace(/^T:/, ''))}">${keyLabel(key)}</button>`).join('');
      kg.querySelectorAll('[data-k]').forEach((b) => {
        const key = keys[+b.dataset.k]; let rep = null;
        const act = () => press(key);
        b.addEventListener('pointerdown', (e) => { e.preventDefault(); act(); if (key.cmd === 'bs' || key.cmd === 'left' || key.cmd === 'right') rep = setTimeout(function again() { act(); rep = setTimeout(again, 70); }, 420); });
        const stop = () => { clearTimeout(rep); rep = null; }; b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
        b.addEventListener('mousedown', (e) => e.preventDefault());
        b.addEventListener('click', (e) => e.preventDefault());
      });
    }
    function field() {
      if (lastF && lastF.isConnected) return lastF;
      const fs = box.querySelectorAll('math-field, .wdc-plain'); const f = fs[Math.min(focus, fs.length - 1)] || fs[fs.length - 1]; if (f) { lastF = f; } return f || null;
    }
    function press(key) {
      if (key.cmd === 'ent') { addRow(focus + 1); return; }
      const f = field(); if (!f) return;
      if (f.tagName !== 'MATH-FIELD') {   // zaxira: oddiy matn maydoni
        const s0 = f.selectionStart ?? f.value.length, e0 = f.selectionEnd ?? s0;
        if (key.cmd === 'bs') { const a = s0 === e0 ? Math.max(0, s0 - 1) : s0; f.value = f.value.slice(0, a) + f.value.slice(e0); f.setSelectionRange(a, a); }
        else if (key.cmd === 'left' || key.cmd === 'right') { const p2 = Math.max(0, Math.min(f.value.length, s0 + (key.cmd === 'left' ? -1 : 1))); f.setSelectionRange(p2, p2); }
        else { const t = latexToPlain(key.ins.replace(/#[@?0]/g, '')); f.value = f.value.slice(0, s0) + t + f.value.slice(e0); f.setSelectionRange(s0 + t.length, s0 + t.length); }
        syncField(f); return;
      }
      try {
        if (document.activeElement !== f) f.focus({ preventScroll: true });
        if (key.cmd === 'bs') f.executeCommand('deleteBackward');
        else if (key.cmd === 'left') f.executeCommand('moveToPreviousChar');
        else if (key.cmd === 'right') f.executeCommand('moveToNextChar');
        else f.executeCommand(['insert', key.ins, { insertionMode: 'replaceSelection', selectionMode: 'placeholder', format: 'latex' }]);
      } catch (e) {}
      syncField(f);
    }
    function showKp(on) {
      root.classList.toggle('kp', !!on); el.querySelector('[data-z="kb"]').classList.toggle('on', !!on);
      requestAnimationFrame(() => { P.resize(); schedulePoi(P); const fr = lastF && lastF.closest('.wdc-row'); if (on && fr) fr.scrollIntoView({ block: 'nearest' }); });
    }
    el.querySelectorAll('[data-kl]').forEach((b) => (b.onpointerdown = (e) => { e.preventDefault(); layout = b.dataset.kl; el.querySelectorAll('[data-kl]').forEach((x) => x.classList.toggle('on', x === b)); drawKeys(); }));
    el.querySelector('[data-kh]').onpointerdown = (e) => { e.preventDefault(); showKp(false); try { document.activeElement && document.activeElement.blur(); } catch (x) {} };
    el.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => addRow(rows.length, b.dataset.add === 't')));
    el.querySelectorAll('[data-z]').forEach((b) => (b.onclick = () => {
      const z = b.dataset.z;
      if (z === 'home') { Object.assign(P.view, home); P.draw(); schedulePoi(P); }
      else if (z === 'deg') { deg = !deg; try { localStorage.setItem('wd_calc_deg', deg ? '1' : '0'); } catch (e) {} b.textContent = deg ? 'GRAD' : 'RAD'; render(); }
      else if (z === 'kb') { const on = !root.classList.contains('kp'); showKp(on); if (on) { const f = field(); if (f) f.focus({ preventScroll: true }); } }
      else zoomAt(P, P.w / 2, P.h / 2, z === 'in' ? 1.5 : 1 / 1.5);
    }));
    const ro = new ResizeObserver(() => { P.resize(); schedulePoi(P); }); ro.observe(el.querySelector('.wdc-g'));
    Promise.all([loadKatex(), loadMathLive().then(() => { ML = true; }, () => { ML = false; })]).then(() => {
      if (!alive) return;
      el.querySelector('.wdc-help').innerHTML = `<b>Misollar.</b> ${HELP.map(([s2, t]) => `<span class="wdc-ex">${tex(texRow(s2))}</span> ${t}`).join(' · ')}. <b>Kasr</b> uchun / ni bosing, <b>daraja</b> uchun ^, <b>ildiz</b> uchun sqrt yozing. Grafikdagi kulrang nuqtalar — ildizlar, eng yuqori/past nuqtalar va kesishishlar: bosing, koordinatasi chiqadi.`;
      drawRows(); drawKeys(); render(); requestAnimationFrame(() => { P.resize(); render(); });
    });
    drawRows(); render(); requestAnimationFrame(() => { P.resize(); render(); });
    return {
      set: (exprs) => { rows.splice(0, rows.length, ...exprs.map(mk)); drawRows(); render(); },
      destroy: () => { alive = false; ro.disconnect(); },
      plot: P, rows, showKeypad: showKp, press: (n) => { const key = Object.values(LAYOUTS).flatMap((L) => L.rows.flat()).find((x) => x.ins === n || x.cmd === n); if (key) press(key); },
    };
  }

  /* ───────── darslar uchun kichik grafik ───────── */
  function graph(el, o) {
    css(); o = o || {};
    const exprs = o.exprs || [];
    el.classList.add('wdc-mini'); el.style.height = (o.height || 240) + 'px';
    const legend = () => (o.legend === false ? '' : `<div class="wdc-lg">${exprs.map((e, i) => { if (typeof e === 'object' && e.hide) return ''; const src = typeof e === 'string' ? e : e.label || e.src; const col = (typeof e === 'object' && e.col) || COLORS[i % COLORS.length]; return src ? `<span style="border-color:${col}">${window.katex ? tex(texRow(src)) : esc(src)}</span>` : ''; }).join('')}</div>`);
    el.innerHTML = `<canvas></canvas>${legend()}`;
    if (!window.katex) loadKatex().then(() => { const lg = el.querySelector(".wdc-lg"); if (lg) lg.outerHTML = legend(); }, () => {});
    const P = Plot(el.querySelector('canvas'), { view: o.view || { x: 0, y: 0, s: 26 }, interactive: o.interactive !== false });
    const rows = exprs.map((e, i) => (typeof e === 'string' ? { src: e, col: COLORS[i % COLORS.length] } : { src: e.src, col: e.col || COLORS[i % COLORS.length] }));
    const { items } = build(rows, { deg: !!o.deg });
    exprs.forEach((e, i) => { if (typeof e === 'object' && e.labels === false && !e.join) { const it = items.find((x) => x.kind === 'points' && x.row === i); if (it) it.labels = false; } });
    exprs.forEach((e, i) => { if (typeof e === 'object' && e.join) { const it = items.find((x) => x.kind === 'points' && x.row === i); if (it) { it.join = true; it.close = !!e.close; it.labels = e.labels !== false; } } });
    const draw = () => { P.resize(); P.setItems(items); };
    const ro = new ResizeObserver(draw); ro.observe(el); requestAnimationFrame(draw);
    return P;
  }

  // Daftar 3D sirti uchun: «z = e^-(x^2+y^2)» yoki «sin(x)cos(y)» → (x, y) => son. Xato bo'lsa — tushunarli xabar bilan Error.
  function fxy(src, opt) {
    let s = String(src || '').trim();
    if (/\\|\{/.test(s) && latexToPlain) s = latexToPlain(s);
    s = s.replace(/^\s*(z|f\(x,y\))\s*=/i, '');
    if (!s) throw new Error('Ifoda bo\'sh');
    const ast = parseAll(tokenize(s));
    const bad = [...vars(ast)].filter((v) => !['x', 'y', 'pi', 'e', 't'].includes(v) && !(opt && opt.params && v in opt.params));
    if (bad.length) throw new Error('Noma\'lum o\'zgaruvchi: ' + bad.join(', '));
    const f = compile(ast, { params: (opt && opt.params) || {}, funcs: {}, deg: false });
    return (x, y, t) => { const v = f(x, y, t || 0, 0); return typeof v === 'number' ? v : NaN; };
  }
  window.WDCalc = { mount, graph, build, analyze, fmt, texRow, latexToPlain, exactTex, valueTex, loadKatex, fxy, loadMathLive, tex, fxy,
    _eval: (s, opt) => { const r = build([{ src: s }], opt); return r.info[0]; } };
  window.__wdcV3 = true;
})();
