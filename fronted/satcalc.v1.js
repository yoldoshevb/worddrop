/* WordDrop — grafik kalkulyator (v1). Desmos uslubida, o'zimizniki: litsenziya talab qilmaydi.
   WDCalc.mount(el, {exprs:[...], view, compact}) — to'liq kalkulyator (ifodalar ro'yxati + grafik + klaviatura).
   WDCalc.graph(el, {exprs:[...], view, height}) — darslar uchun kichik, faqat ko'rsatadigan grafik.
   window.WD_DESMOS_KEY berilsa, mount() rasmiy Desmos API'ni yuklaydi (shartnoma asosidagi kalit bilan).
   Qatorlar: y=2x+1 · f(x)=x^2-3 · x^2+y^2=25 · y<x+2 · (1,3) · a=2 (slayder) · 3^4/2 (hisob). */
(function () {
  'use strict';
  const COLORS = ['#2F6FED', '#E8374A', '#12A26A', '#7C5CFF', '#F97316', '#0F1B3D', '#C026D3', '#0891B2'];
  const FUNCS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
    sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: (v) => Math.log10(v), exp: Math.exp, floor: Math.floor, ceil: Math.ceil, round: Math.round, sec: (v) => 1 / Math.cos(v), csc: (v) => 1 / Math.sin(v), cot: (v) => 1 / Math.tan(v) };
  const FNAMES = Object.keys(FUNCS).sort((a, b) => b.length - a.length);

  /* ───────── tahlilchi (parser) ───────── */
  function tokenize(s) {
    s = String(s).replace(/\s+/g, '').replace(/·|×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/²/g, '^2').replace(/³/g, '^3').replace(/θ/g, 't');
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; if (s[j] === 'e' && /[0-9-]/.test(s[j + 1] || '') && /[0-9]/.test(s[j + 1] === '-' ? s[j + 2] : s[j + 1])) { j += 2; while (j < s.length && /[0-9]/.test(s[j])) j++; } t.push({ k: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
      if (/[a-zA-Z]/.test(c)) {
        const rest = s.slice(i).toLowerCase();
        const fn = FNAMES.find((f) => rest.startsWith(f));
        if (fn) { t.push({ k: 'f', v: fn }); i += fn.length; continue; }
        if (rest.startsWith('pi')) { t.push({ k: 'n', v: Math.PI }); i += 2; continue; }
        t.push({ k: 'id', v: c }); i++; continue;
      }
      if (s.startsWith('<=', i) || s.startsWith('>=', i)) { t.push({ k: 'op', v: s.slice(i, i + 2) }); i += 2; continue; }
      if ('+-*/^(),=<>|!'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
      if (c === '[' || c === '{') { t.push({ k: 'op', v: '(' }); i++; continue; }
      if (c === ']' || c === '}') { t.push({ k: 'op', v: ')' }); i++; continue; }
      throw new Error(`Noma'lum belgi: ${c}`);
    }
    return t;
  }
  /* AST tugunlari: {n:son} {v:'x'} {u:'-',a} {b:'+',l,r} {f:'sin',a} {call:'f',a} {pt:[a,b]} {fact:a} */
  function parseExpr(tokens) {
    let p = 0;
    const peek = () => tokens[p], next = () => tokens[p++];
    const isOp = (v) => peek() && peek().k === 'op' && peek().v === v;
    const startsPrimary = (tk) => tk && (tk.k === 'n' || tk.k === 'id' || tk.k === 'f' || (tk.k === 'op' && tk.v === '('));
    function expr() { let l = term(); while (isOp('+') || isOp('-')) { const o = next().v; l = { b: o, l, r: term() }; } return l; }
    function term() {
      let l = unary();
      for (;;) {
        if (isOp('*') || isOp('/')) { const o = next().v; l = { b: o, l, r: unary() }; }
        else if (startsPrimary(peek()) || (isOp('|') && absOpenAllowed)) { l = { b: '*', l, r: power() }; }   // yashirin ko'paytirish: 2x, 3(x+1), x sin x
        else break;
      }
      return l;
    }
    let absOpenAllowed = true;
    function unary() { if (isOp('-')) { next(); return { u: '-', a: unary() }; } if (isOp('+')) { next(); return unary(); } return power(); }
    function power() { const b = postfix(); if (isOp('^')) { next(); return { b: '^', l: b, r: unary() }; } return b; }
    function postfix() { let a = primary(); while (isOp('!')) { next(); a = { fact: a }; } return a; }
    function primary() {
      const tk = next();
      if (!tk) throw new Error('Ifoda tugallanmagan');
      if (tk.k === 'n') return { n: tk.v };
      if (tk.k === 'f') {
        let pw = null; if (isOp('^')) { next(); pw = power(); }   // sin^2 x
        let arg; if (isOp('(')) { next(); arg = expr(); if (!isOp(')')) throw new Error('Qavs yopilmagan'); next(); } else arg = power();
        const node = { f: tk.v, a: arg }; return pw ? { b: '^', l: node, r: pw } : node;
      }
      if (tk.k === 'id') {
        if (isOp('(') && /^[fghFGH]$/.test(tk.v)) { next(); const a = expr(); if (!isOp(')')) throw new Error('Qavs yopilmagan'); next(); return { call: tk.v, a }; }
        return { v: tk.v === 'e' ? 'e' : tk.v };
      }
      if (tk.k === 'op' && tk.v === '(') {
        const a = expr();
        if (isOp(',')) { next(); const b = expr(); if (!isOp(')')) throw new Error('Qavs yopilmagan'); next(); return { pt: [a, b] }; }
        if (!isOp(')')) throw new Error('Qavs yopilmagan'); next(); return a;
      }
      if (tk.k === 'op' && tk.v === '|') { const save = absOpenAllowed; absOpenAllowed = false; const a = expr(); absOpenAllowed = save; if (!isOp('|')) throw new Error('|…| yopilmagan'); next(); return { f: 'abs', a }; }
      throw new Error(`Kutilmagan belgi: ${tk.v}`);
    }
    const ast = expr();
    return { ast, rest: tokens.slice(p) };
  }
  function vars(ast, out = new Set()) {
    if (!ast) return out;
    if (ast.v) out.add(ast.v);
    ['a', 'l', 'r'].forEach((k) => ast[k] && vars(ast[k], out));
    if (ast.pt) ast.pt.forEach((x) => vars(x, out));
    if (ast.call) out.add(ast.call + '()');
    return out;
  }
  function fact(n) { if (n < 0 || n !== Math.floor(n) || n > 170) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
  function compile(ast, env) {   // env: {params:{a:2}, funcs:{f:fn}}
    const c = (a) => compile(a, env);
    if ('n' in ast) { const v = ast.n; return () => v; }
    if (ast.v) {
      const k = ast.v;
      if (k === 'x') return (x) => x; if (k === 'y') return (x, y) => y;
      if (k === 'e') return () => Math.E;
      return () => (k in env.params ? env.params[k] : NaN);
    }
    if (ast.u) { const a = c(ast.a); return (x, y) => -a(x, y); }
    if (ast.fact) { const a = c(ast.fact); return (x, y) => fact(a(x, y)); }
    if (ast.f) { const a = c(ast.a), F = FUNCS[ast.f]; return (x, y) => F(a(x, y)); }
    if (ast.call) { const a = c(ast.a), nm = ast.call; return (x, y) => { const F = env.funcs[nm]; return F ? F(a(x, y)) : NaN; }; }
    if (ast.pt) throw new Error('Nuqta ifoda ichida bo\'lmaydi');
    const l = c(ast.l), r = c(ast.r);
    switch (ast.b) {
      case '+': return (x, y) => l(x, y) + r(x, y);
      case '-': return (x, y) => l(x, y) - r(x, y);
      case '*': return (x, y) => l(x, y) * r(x, y);
      case '/': return (x, y) => l(x, y) / r(x, y);
      case '^': return (x, y) => { const B = l(x, y), E = r(x, y); if (B < 0 && E !== Math.round(E)) { const q = 1 / E; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-B, E); } return Math.pow(B, E); };
    }
    throw new Error('Ichki xato');
  }
  /* Bitta qatorni turga ajratish */
  function analyze(src) {
    const s = String(src || '').trim(); if (!s) return { kind: 'empty' };
    const tk = tokenize(s);
    const relIdx = tk.findIndex((t) => t.k === 'op' && ['=', '<', '>', '<=', '>='].includes(t.v));
    if (relIdx < 0) {
      const { ast, rest } = parseExpr(tk);
      if (rest.length) { if (rest[0].v === ',' && ast.pt) {/* noop */} }
      if (ast.pt) {   // nuqta(lar): (1,2),(3,4)
        const pts = [ast.pt]; let r = rest;
        while (r.length && r[0].k === 'op' && r[0].v === ',') { const q = parseExpr(r.slice(1)); if (!q.ast.pt) throw new Error('Nuqtalar (x,y) ko\'rinishida bo\'lsin'); pts.push(q.ast.pt); r = q.rest; }
        if (r.length) throw new Error('Ortiqcha belgilar');
        return { kind: 'points', pts };
      }
      if (rest.length) throw new Error('Ortiqcha belgilar');
      const V = vars(ast);
      if (V.has('y')) return { kind: 'implicit', F: ast, rel: '=' , lhs: ast, rhs: { n: 0 } };
      if (V.has('x')) return { kind: 'fx', ast };
      return { kind: 'value', ast };
    }
    const rel = tk[relIdx].v, L = tk.slice(0, relIdx), R = tk.slice(relIdx + 1);
    if (R.some((t) => t.k === 'op' && ['=', '<', '>', '<=', '>='].includes(t.v))) throw new Error('Bitta munosabat belgisi bo\'lsin');
    if (!R.length || !L.length) throw new Error('Tenglikning ikki tomoni ham kerak');
    // f(x)=...
    if (rel === '=' && L.length === 4 && L[0].k === 'id' && /^[fghFGH]$/.test(L[0].v) && L[1].v === '(' && L[2].k === 'id' && L[2].v === 'x' && L[3].v === ')') {
      const { ast, rest } = parseExpr(R); if (rest.length) throw new Error('Ortiqcha belgilar'); return { kind: 'fdef', name: L[0].v, ast };
    }
    const lp = parseExpr(L), rp = parseExpr(R);
    if (lp.rest.length || rp.rest.length) throw new Error('Ortiqcha belgilar');
    const lv = vars(lp.ast), rv = vars(rp.ast);
    // a=2 — slayder
    if (rel === '=' && lp.ast.v && !['x', 'y', 'e'].includes(lp.ast.v) && !rv.has('x') && !rv.has('y')) return { kind: 'param', name: lp.ast.v, ast: rp.ast };
    if (lp.ast.v === 'y' && !rv.has('y')) return { kind: rel === '=' ? 'fx' : 'ineq', ast: rp.ast, rel, side: 'y' };
    if (rp.ast.v === 'y' && !lv.has('y')) return { kind: rel === '=' ? 'fx' : 'ineq', ast: lp.ast, rel: flip(rel), side: 'y' };
    if (lp.ast.v === 'x' && !rv.has('x') && !rv.has('y') && rel === '=') return { kind: 'vline', ast: rp.ast };
    if (lp.ast.v === 'x' && !rv.has('x')) return { kind: rel === '=' ? 'fy' : 'ineqx', ast: rp.ast, rel };
    return { kind: rel === '=' ? 'implicit' : 'ineq2', lhs: lp.ast, rhs: rp.ast, rel };
  }
  const flip = (r) => ({ '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[r] || r);

  /* ───────── sonlarni chiroyli ko'rsatish ───────── */
  function fmt(v) {
    if (!isFinite(v)) return isNaN(v) ? 'aniqlanmagan' : (v > 0 ? '∞' : '−∞');
    if (Math.abs(v) < 1e-10) return '0';
    const r = Math.round(v * 1e4) / 1e4;
    if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r)).replace('-', '−');
    // oddiy kasr sifatida
    for (let d = 2; d <= 12; d++) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-9) return `${Math.round(n)}/${d}`.replace('-', '−'); }
    return String(r).replace('-', '−');
  }
  const niceStep = (span) => { const raw = span / 8, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };

  /* ───────── grafik dvigatel ───────── */
  function Plot(canvas, opts) {
    const P = { canvas, ctx: canvas.getContext('2d'), view: Object.assign({ x: 0, y: 0, s: 40 }, opts.view || {}), items: [], pois: [], sel: null, onChange: null, interactive: opts.interactive !== false };
    P.dark = () => document.body.classList.contains('dark');
    P.resize = () => { const r = canvas.getBoundingClientRect(), d = window.devicePixelRatio || 1; canvas.width = Math.max(1, r.width * d); canvas.height = Math.max(1, r.height * d); P.w = r.width; P.h = r.height; P.d = d; P.draw(); };
    P.sx = (x) => P.w / 2 + (x - P.view.x) * P.view.s; P.sy = (y) => P.h / 2 - (y - P.view.y) * P.view.s;
    P.wx = (px) => P.view.x + (px - P.w / 2) / P.view.s; P.wy = (py) => P.view.y - (py - P.h / 2) / P.view.s;
    P.draw = () => {
      const c = P.ctx, d = P.d || 1; if (!P.w) return;
      c.setTransform(d, 0, 0, d, 0, 0); const dk = P.dark();
      c.fillStyle = dk ? '#0E1424' : '#FFFFFF'; c.fillRect(0, 0, P.w, P.h);
      const x0 = P.wx(0), x1 = P.wx(P.w), y0 = P.wy(P.h), y1 = P.wy(0), st = niceStep(x1 - x0);
      // to'r
      c.lineWidth = 1;
      for (const [k, col] of [[st / 5, dk ? 'rgba(255,255,255,.04)' : 'rgba(15,27,61,.045)'], [st, dk ? 'rgba(255,255,255,.1)' : 'rgba(15,27,61,.11)']]) {
        c.strokeStyle = col; c.beginPath();
        for (let x = Math.ceil(x0 / k) * k; x <= x1; x += k) { const X = Math.round(P.sx(x)) + 0.5; c.moveTo(X, 0); c.lineTo(X, P.h); }
        for (let y = Math.ceil(y0 / k) * k; y <= y1; y += k) { const Y = Math.round(P.sy(y)) + 0.5; c.moveTo(0, Y); c.lineTo(P.w, Y); }
        c.stroke();
      }
      // o'qlar
      c.strokeStyle = dk ? 'rgba(255,255,255,.7)' : '#1F2937'; c.lineWidth = 1.5; c.beginPath();
      const ax = Math.round(P.sx(0)) + 0.5, ay = Math.round(P.sy(0)) + 0.5;
      if (ax > 0 && ax < P.w) { c.moveTo(ax, 0); c.lineTo(ax, P.h); } if (ay > 0 && ay < P.h) { c.moveTo(0, ay); c.lineTo(P.w, ay); } c.stroke();
      // belgilar
      c.fillStyle = dk ? 'rgba(255,255,255,.65)' : '#4B5563'; c.font = '600 11px Inter, system-ui, sans-serif';
      const lx = Math.min(Math.max(ax, 4), P.w - 30), ly = Math.min(Math.max(ay, 4), P.h - 16);
      c.textAlign = 'center'; c.textBaseline = 'top';
      for (let x = Math.ceil(x0 / st) * st; x <= x1; x += st) { if (Math.abs(x) < st / 2) continue; c.fillText(fmtAxis(x, st), P.sx(x), ly + 4); }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (let y = Math.ceil(y0 / st) * st; y <= y1; y += st) { if (Math.abs(y) < st / 2) continue; c.fillText(fmtAxis(y, st), lx - 5, P.sy(y)); }
      if (ax > 0 && ax < P.w && ay > 0 && ay < P.h) { c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText('0', ax - 4, ay + 4); }
      // obyektlar
      P.items.forEach((it) => { try { drawItem(P, it); } catch (e) {} });
      // muhim nuqtalar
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
  function drawItem(P, it) {
    const c = P.ctx; c.strokeStyle = it.col; c.fillStyle = it.col; c.lineWidth = it.lw || 2.6; c.lineJoin = 'round'; c.lineCap = 'round';
    const x0 = P.wx(0), x1 = P.wx(P.w), y0 = P.wy(P.h), y1 = P.wy(0);
    if (it.kind === 'fx' || it.kind === 'ineq') {
      const f = it.fn, N = Math.ceil(P.w), pts = [];
      for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; pts.push([x, f(x)]); }
      if (it.kind === 'ineq') {   // bo'yash
        c.save(); c.globalAlpha = 0.16; c.beginPath();
        const up = it.rel === '>' || it.rel === '>=';
        pts.forEach(([x, y], i) => { const Y = isFinite(y) ? Math.min(Math.max(P.sy(y), -10), P.h + 10) : (up ? P.h + 10 : -10); const X = P.sx(x); if (!i) c.moveTo(X, up ? -10 : P.h + 10); c.lineTo(X, Y); });
        c.lineTo(P.w, up ? -10 : P.h + 10); c.closePath(); c.fill(); c.restore();
        if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]);
      }
      c.beginPath(); let pen = false, py = null;
      pts.forEach(([x, y]) => { if (!isFinite(y)) { pen = false; return; } const Y = P.sy(y); if (pen && py !== null && Math.abs(Y - py) > P.h * 2) pen = false; if (Math.abs(Y) > 1e5) { pen = false; return; } if (!pen) { c.moveTo(P.sx(x), Y); pen = true; } else c.lineTo(P.sx(x), Y); py = Y; });
      c.stroke(); c.setLineDash([]);
    } else if (it.kind === 'vline' || it.kind === 'fy' || it.kind === 'ineqx') {
      if (it.kind === 'vline') { const X = P.sx(it.val); c.beginPath(); c.moveTo(X, 0); c.lineTo(X, P.h); c.stroke(); return; }
      const g = it.fn, N = Math.ceil(P.h), pts = [];
      for (let i = 0; i <= N; i++) { const y = y0 + (y1 - y0) * i / N; pts.push([g(y), y]); }
      if (it.kind === 'ineqx') { c.save(); c.globalAlpha = 0.16; c.beginPath(); const right = it.rel === '>' || it.rel === '>='; pts.forEach(([x, y], i) => { const X = isFinite(x) ? P.sx(x) : (right ? -10 : P.w + 10); if (!i) c.moveTo(right ? P.w + 10 : -10, P.sy(y)); c.lineTo(X, P.sy(y)); }); c.lineTo(right ? P.w + 10 : -10, -10); c.closePath(); c.fill(); c.restore(); if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]); }
      c.beginPath(); let pen = false; pts.forEach(([x, y]) => { if (!isFinite(x)) { pen = false; return; } if (!pen) { c.moveTo(P.sx(x), P.sy(y)); pen = true; } else c.lineTo(P.sx(x), P.sy(y)); }); c.stroke(); c.setLineDash([]);
    } else if (it.kind === 'implicit' || it.kind === 'ineq2') {
      const F = it.F, cell = 4, cols = Math.ceil(P.w / cell) + 1, rows = Math.ceil(P.h / cell) + 1, g = new Float64Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) g[j * cols + i] = F(P.wx(i * cell), P.wy(j * cell));
      if (it.kind === 'ineq2') {
        c.save(); c.globalAlpha = 0.16; const want = it.rel;
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) { const v = g[j * cols + i]; if (want === '<' || want === '<=' ? v < 0 : v > 0) c.fillRect(i * cell, j * cell, cell, cell); }
        c.restore(); if (it.rel === '<' || it.rel === '>') c.setLineDash([8, 6]);
      }
      c.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = g[j * cols + i], b = g[j * cols + i + 1], d2 = g[(j + 1) * cols + i], e = g[(j + 1) * cols + i + 1];
        if (![a, b, d2, e].every(isFinite)) continue;
        const X = i * cell, Y = j * cell, seg = [];
        const lerp = (p, q) => p / (p - q);
        if ((a < 0) !== (b < 0)) seg.push([X + cell * lerp(a, b), Y]);
        if ((b < 0) !== (e < 0)) seg.push([X + cell, Y + cell * lerp(b, e)]);
        if ((d2 < 0) !== (e < 0)) seg.push([X + cell * lerp(d2, e), Y + cell]);
        if ((a < 0) !== (d2 < 0)) seg.push([X, Y + cell * lerp(a, d2)]);
        if (seg.length >= 2) { // sakrashni (1/x kabi) chizmaslik
          if (Math.max(Math.abs(a), Math.abs(b), Math.abs(d2), Math.abs(e)) > 1e6) continue;
          c.moveTo(seg[0][0], seg[0][1]); c.lineTo(seg[1][0], seg[1][1]); if (seg.length === 4) { c.moveTo(seg[2][0], seg[2][1]); c.lineTo(seg[3][0], seg[3][1]); }
        }
      }
      c.stroke(); c.setLineDash([]);
    } else if (it.kind === 'points') {
      it.pts.forEach(([x, y]) => { if (!isFinite(x) || !isFinite(y)) return; c.beginPath(); c.arc(P.sx(x), P.sy(y), 5.5, 0, 7); c.fill(); if (it.labels) { c.font = '700 12px Inter, system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'bottom'; c.fillText(`(${fmt(x)}, ${fmt(y)})`, P.sx(x) + 8, P.sy(y) - 6); } });
      if (it.join && it.pts.length > 1) { c.beginPath(); it.pts.forEach(([x, y], i) => (i ? c.lineTo(P.sx(x), P.sy(y)) : c.moveTo(P.sx(x), P.sy(y)))); if (it.close) c.closePath(); c.stroke(); }
    }
  }
  /* Ildizlar, ekstremumlar, y-kesishma va kesishish nuqtalari (faqat y=f(x) egri chiziqlar uchun) */
  function findPois(P) {
    const out = [], fx = P.items.filter((i) => i.kind === 'fx' && !i.noPoi);
    if (!P.w) return out;
    const x0 = P.wx(0), x1 = P.wx(P.w), N = 600, dx = (x1 - x0) / N;
    const bis = (g, a, b) => { let ga = g(a); for (let k = 0; k < 60; k++) { const m = (a + b) / 2, gm = g(m); if (!isFinite(gm)) return null; if ((gm < 0) === (ga < 0)) { a = m; ga = gm; } else b = m; } return (a + b) / 2; };
    const add = (x, y, col) => { if (isFinite(x) && isFinite(y) && !out.some((q) => Math.abs(q.x - x) < 1e-6 && Math.abs(q.y - y) < 1e-6)) out.push({ x: snap(x), y: snap(y), col }); };
    fx.forEach((it) => {
      const f = it.fn; let px = x0, pv = f(x0), pd = null;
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
      const g = (x) => fx[a].fn(x) - fx[b].fn(x); let px = x0, pv = g(x0);
      for (let i = 1; i <= N; i++) { const x = x0 + i * dx, v = g(x); if (isFinite(v) && isFinite(pv) && (v < 0) !== (pv < 0) && Math.abs(v - pv) < P.h / P.view.s) { const r = bis(g, px, x); if (r !== null) add(r, fx[a].fn(r), fx[a].col); } px = x; pv = v; }
    }
    return out.slice(0, 60);
  }
  const snap = (v) => { const r = Math.round(v); if (Math.abs(v - r) < 1e-7) return r; const r4 = Math.round(v * 1e6) / 1e6; return r4; };
  function bindGestures(P) {
    const cv = P.canvas; let drag = null, pinch = null, moved = false;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); drag = { x, y, vx: P.view.x, vy: P.view.y, id: e.pointerId }; moved = false; });
    cv.addEventListener('pointermove', (e) => { if (!drag || pinch || e.pointerId !== drag.id) return; const [x, y] = pos(e); if (Math.abs(x - drag.x) + Math.abs(y - drag.y) > 4) moved = true; if (!moved) return; P.view.x = drag.vx - (x - drag.x) / P.view.s; P.view.y = drag.vy + (y - drag.y) / P.view.s; P.draw(); schedulePoi(P); });
    cv.addEventListener('pointerup', (e) => { if (drag && !moved) pick(P, ...pos(e)); drag = null; });
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = pos(e); zoomAt(P, x, y, Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
    cv.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { const [a, b] = e.touches; pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), s: P.view.s }; } }, { passive: true });
    cv.addEventListener('touchmove', (e) => { if (pinch && e.touches.length === 2) { e.preventDefault(); const [a, b] = e.touches; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); const r = cv.getBoundingClientRect(); const cx = (a.clientX + b.clientX) / 2 - r.left, cy = (a.clientY + b.clientY) / 2 - r.top; const target = Math.min(5000, Math.max(0.5, pinch.s * d / pinch.d)); zoomAt(P, cx, cy, target / P.view.s); } }, { passive: false });
    cv.addEventListener('touchend', () => { if (pinch) { pinch = null; drag = null; } });
  }
  let poiT = null; function schedulePoi(P) { clearTimeout(poiT); poiT = setTimeout(() => { const s = P.sel; P.pois = findPois(P); P.sel = s && P.pois.find((q) => Math.abs(q.x - s.x) < 1e-6 && Math.abs(q.y - s.y) < 1e-6) || null; P.draw(); }, 120); }
  function zoomAt(P, x, y, k) { const wx = P.wx(x), wy = P.wy(y); P.view.s = Math.min(5000, Math.max(0.5, P.view.s * k)); P.view.x = wx - (x - P.w / 2) / P.view.s; P.view.y = wy + (y - P.h / 2) / P.view.s; P.draw(); schedulePoi(P); }
  function pick(P, px, py) {
    let best = null, bd = 18;
    P.pois.forEach((q) => { const d = Math.hypot(P.sx(q.x) - px, P.sy(q.y) - py); if (d < bd) { bd = d; best = q; } });
    if (!best) {   // egri chiziq ustidagi ixtiyoriy nuqta
      P.items.filter((i) => i.kind === 'fx').forEach((it) => { const x = P.wx(px), y = it.fn(x); if (isFinite(y)) { const d = Math.abs(P.sy(y) - py); if (d < bd) { bd = d; best = { x: snap(Math.round(x * 100) / 100), y: snap(it.fn(Math.round(x * 100) / 100)), col: it.col }; } } });
      P.items.filter((i) => i.kind === 'points').forEach((it) => it.pts.forEach(([x, y]) => { const d = Math.hypot(P.sx(x) - px, P.sy(y) - py); if (d < bd) { bd = d; best = { x, y, col: it.col }; } }));
    }
    P.sel = best; P.draw();
  }

  /* ───────── ifodalar ro'yxatidan chiziladigan obyektlar ───────── */
  function build(rows) {
    const env = { params: {}, funcs: {} }, items = [], info = [];
    const parsed = rows.map((r) => { try { return { a: analyze(r.src), r }; } catch (e) { return { err: e.message, r }; } });
    // avval parametrlar va funksiyalar
    parsed.forEach((p) => { if (p.a && p.a.kind === 'param') { try { const v = compile(p.a.ast, env)(0, 0); env.params[p.a.name] = p.r.val != null ? p.r.val : v; p.val = env.params[p.a.name]; } catch (e) { p.err = e.message; } } });
    parsed.forEach((p) => { if (p.a && p.a.kind === 'fdef') { try { const fn = compile(p.a.ast, env); env.funcs[p.a.name] = (x) => fn(x, 0); } catch (e) { p.err = e.message; } } });
    parsed.forEach((p, i) => {
      const col = p.r.col || COLORS[i % COLORS.length]; let res = { col };
      if (p.err) { info.push({ err: p.err, col }); return; }
      const a = p.a; if (!a || a.kind === 'empty') { info.push({ col }); return; }
      try {
        if (a.kind === 'param') res.param = { name: a.name, val: p.val };
        else if (a.kind === 'value') res.value = compile(a.ast, env)(0, 0);
        else if (a.kind === 'fdef') { const fn = env.funcs[a.name]; items.push({ kind: 'fx', fn, col }); }
        else if (a.kind === 'fx') { const g = compile(a.ast, env); items.push({ kind: 'fx', fn: (x) => g(x, 0), col }); }
        else if (a.kind === 'ineq') { const g = compile(a.ast, env); items.push({ kind: 'ineq', fn: (x) => g(x, 0), rel: a.rel, col }); }
        else if (a.kind === 'vline') items.push({ kind: 'vline', val: compile(a.ast, env)(0, 0), col });
        else if (a.kind === 'fy' || a.kind === 'ineqx') { const g = compile(a.ast, env); items.push({ kind: a.kind, fn: (y) => g(0, y), rel: a.rel, col }); }
        else if (a.kind === 'implicit' || a.kind === 'ineq2') { const L = compile(a.lhs, env), R = compile(a.rhs, env); items.push({ kind: a.kind, F: (x, y) => L(x, y) - R(x, y), rel: a.rel, col }); }
        else if (a.kind === 'points') { const pts = a.pts.map(([u, v]) => [compile(u, env)(0, 0), compile(v, env)(0, 0)]); items.push({ kind: 'points', pts, col, labels: pts.length <= 4 }); res.pts = pts; }
      } catch (e) { res = { err: e.message, col }; }
      info.push(res);
    });
    return { items, info };
  }

  /* ───────── uslub ───────── */
  const CSS = `
.wdc{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--bg,#F6F7FB);font-family:var(--font,Inter,system-ui,sans-serif);color:var(--i9,#12172B)}
@media(min-width:820px){.wdc{flex-direction:row-reverse}.wdc-list{width:340px;border-right:1px solid var(--line,#E5E9F2);border-top:none!important;max-height:none!important}}
.wdc-g{position:relative;flex:1;min-height:240px}
.wdc-g canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.wdc-zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
.wdc-zoom button{width:38px;height:38px;border-radius:12px;border:1px solid var(--line,#E5E9F2);background:var(--sur,#fff);color:inherit;font:700 18px/1 var(--font,Inter);cursor:pointer;display:grid;place-items:center;box-shadow:0 2px 6px rgba(15,27,61,.08)}
.wdc-list{background:var(--sur,#fff);border-top:1px solid var(--line,#E5E9F2);overflow-y:auto;max-height:44%;display:flex;flex-direction:column}
.wdc-row{display:flex;align-items:stretch;border-bottom:1px solid var(--line,#E5E9F2);min-height:52px}
.wdc-row .n{width:38px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:var(--b0,#F4F6FB);font-size:11px;color:var(--i5,#6B7280)}
.wdc-row .c{width:16px;height:16px;border-radius:50%;border:2px solid transparent}
.wdc-row .c.off{background:transparent!important}
.wdc-row .m{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:6px 10px}
.wdc-row input.t{width:100%;border:none;background:transparent;color:inherit;font:500 17px/1.3 'JetBrains Mono',ui-monospace,monospace;font-variant-ligatures:none;font-feature-settings:'liga' 0,'calt' 0;outline:none;padding:4px 0}
.wdc-row .r{font:600 13px/1.3 var(--font,Inter);color:var(--i5,#6B7280)}
.wdc-row .r.err{color:#E8374A}
.wdc-row .x{width:38px;flex:none;border:none;background:transparent;color:var(--i5,#9CA3AF);font-size:20px;cursor:pointer}
.wdc-row input[type=range]{width:100%;accent-color:var(--me,#2F6FED)}
.wdc-row .sl{display:flex;align-items:center;gap:8px;font:600 12px/1 var(--font,Inter);color:var(--i5,#6B7280)}
.wdc-add{border:none;background:transparent;color:var(--me,#2F6FED);font:700 14px/1 var(--font,Inter);padding:14px;text-align:left;cursor:pointer}
.wdc-help{font-size:12px;color:var(--i5,#6B7280);padding:4px 14px 14px;line-height:1.6}
.wdc-help code{font-family:'JetBrains Mono',ui-monospace,monospace;background:var(--b0,#F1F4FA);padding:1px 5px;border-radius:5px;color:var(--i9,#12172B)}
.wdc-kp{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;padding:8px;background:var(--b0,#EEF1F7);border-top:1px solid var(--line,#E5E9F2)}
.wdc-kp button{height:40px;border-radius:9px;border:none;background:var(--sur,#fff);color:inherit;font:600 15px/1 'JetBrains Mono',ui-monospace,monospace;cursor:pointer;box-shadow:0 1px 0 rgba(15,27,61,.12)}
.wdc-kp button.op{background:#DDE5F5}.wdc-kp button.go{background:var(--me,#2F6FED);color:#fff}
body.dark .wdc-kp button.op{background:#243150}
@media(min-width:820px){.wdc-kp{display:none}}
.wdc-mini{position:relative;border-radius:16px;overflow:hidden;border:1px solid var(--line,#E5E9F2);background:#fff}
.wdc-mini canvas{display:block;width:100%;height:100%;touch-action:none}
.wdc-mini .lg{position:absolute;left:8px;top:8px;display:flex;flex-direction:column;gap:4px}
.wdc-mini .lg span{font:600 12px/1.2 'JetBrains Mono',ui-monospace,monospace;background:rgba(255,255,255,.9);padding:3px 7px;border-radius:7px;border-left:3px solid}
body.dark .wdc-mini .lg span{background:rgba(14,20,36,.9)}`;
  function css() { if (!document.getElementById('wdcCss')) { const s = document.createElement('style'); s.id = 'wdcCss'; s.textContent = CSS; document.head.appendChild(s); } }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ───────── to'liq kalkulyator ───────── */
  function mount(el, o) {
    o = o || {};
    if (window.WD_DESMOS_KEY) return mountDesmos(el, o);
    css();
    const rows = (o.exprs && o.exprs.length ? o.exprs : ['']).map((src, i) => ({ src, col: COLORS[i % COLORS.length], on: true }));
    el.innerHTML = `<div class="wdc"><div class="wdc-g"><canvas></canvas><div class="wdc-zoom"><button data-z="in" aria-label="Kattalashtirish">+</button><button data-z="out" aria-label="Kichiklashtirish">−</button><button data-z="home" aria-label="Boshlang'ich ko'rinish" style="font-size:13px">0</button></div></div>
      <div class="wdc-list"><div class="wdc-rows"></div><button class="wdc-add">+ Ifoda qo'shish</button>
      <div class="wdc-help">Misollar: <code>y=2x+1</code> <code>f(x)=x^2-4</code> <code>x^2+y^2=25</code> <code>y&lt;x+3</code> <code>(2,5)</code> <code>a=3</code> (slayder) <code>y=ax^2</code> <code>sqrt(50)</code>. Grafikdagi kulrang nuqtalar — ildizlar, eng yuqori/past nuqtalar va kesishishlar: bosing, koordinatasi chiqadi.</div></div>
      <div class="wdc-kp">${[['x', 'x'], ['y', 'y'], ['a²', '^2'], ['aᵇ', '^'], ['√', 'sqrt('], ['π', 'pi'], ['(', '('], [')', ')'], ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '/'], ['<', '<'], ['>', '>'], ['=', '='], [',', ','], ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*'], ['sin', 'sin('], ['cos', 'cos('], ['|a|', 'abs('], ['⌫', 'BS'], ['1', '1'], ['2', '2'], ['3', '3'], ['−', '-'], ['0', '0'], ['.', '.'], ['+', '+'], ['↵', 'NEW']].map(([l, v]) => `<button data-k="${esc(v)}" class="${/^[\^/*\-+<>=]|sqrt|pi|sin|cos|abs/.test(v) ? 'op' : ''}${v === 'NEW' ? ' go' : ''}">${esc(l)}</button>`).join('')}</div></div>`;
    const cv = el.querySelector('canvas'), P = Plot(cv, { view: o.view || { x: 0, y: 0, s: 34 } });
    const home = Object.assign({}, P.view);
    let focus = 0;
    const render = () => {
      const { items, info } = build(rows.filter((r) => r.on !== false || true).map((r) => ({ src: r.on ? r.src : '', col: r.col, val: r.val })));
      P.setItems(items);
      const box = el.querySelector('.wdc-rows');
      // faqat natija qatorlarini yangilaymiz (kiritishni buzmaslik uchun)
      if (box.children.length !== rows.length) {
        box.innerHTML = rows.map((r, i) => `<div class="wdc-row" data-i="${i}"><div class="n"><span>${i + 1}</span><button class="c" style="background:${r.col};border-color:${r.col}" aria-label="Ko'rsatish/yashirish"></button></div><div class="m"><input class="t" spellcheck="false" autocomplete="off" autocapitalize="off" value="${esc(r.src)}" placeholder="ifoda kiriting"><div class="r"></div></div><button class="x" aria-label="O'chirish">×</button></div>`).join('');
        bindRows();
      }
      info.forEach((inf, i) => {
        const row = box.children[i]; if (!row) return; const r = $r(row, '.r'); r.className = 'r'; r.innerHTML = '';
        const cdot = $r(row, '.c'); cdot.classList.toggle('off', rows[i].on === false);
        if (inf.err && rows[i].src.trim()) { r.classList.add('err'); r.textContent = inf.err; }
        else if (inf.value !== undefined) r.textContent = '= ' + fmt(inf.value);
        else if (inf.param) {
          const v = inf.param.val, lo = Math.min(-10, Math.floor(v) - 5), hi = Math.max(10, Math.ceil(v) + 5);
          r.innerHTML = `<div class="sl"><span>${lo}</span><input type="range" min="${lo}" max="${hi}" step="0.1" value="${v}"><span>${hi}</span></div>`;
          const rg = r.querySelector('input'); rg.oninput = () => { rows[i].val = +rg.value; rows[i].src = `${inf.param.name}=${fmt(+rg.value).replace('−', '-')}`; row.querySelector('.t').value = rows[i].src; render(); };
        }
        else if (inf.pts && inf.pts.length === 1) r.textContent = `nuqta (${fmt(inf.pts[0][0])}, ${fmt(inf.pts[0][1])})`;
      });
    };
    const $r = (r, q) => r.querySelector(q);
    function bindRows() {
      el.querySelectorAll('.wdc-row').forEach((row) => {
        const i = +row.dataset.i, inp = $r(row, '.t');
        inp.oninput = () => { rows[i].src = inp.value; rows[i].val = null; render(); };
        inp.onfocus = () => { focus = i; };
        inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); addRow(i + 1); } };
        $r(row, '.x').onclick = () => { rows.splice(i, 1); if (!rows.length) rows.push({ src: '', col: COLORS[0], on: true }); el.querySelector('.wdc-rows').innerHTML = ''; render(); };
        $r(row, '.c').onclick = () => { rows[i].on = rows[i].on === false; render(); };
      });
    }
    function addRow(at) { const used = new Set(rows.map((r) => r.col)); rows.splice(at, 0, { src: '', col: COLORS.find((c) => !used.has(c)) || COLORS[at % COLORS.length], on: true }); el.querySelector('.wdc-rows').innerHTML = ''; render(); focus = at; setTimeout(() => { const inp = el.querySelectorAll('.wdc-row .t')[at]; if (inp) inp.focus(); }, 0); }
    el.querySelector('.wdc-add').onclick = () => addRow(rows.length);
    el.querySelectorAll('[data-z]').forEach((b) => (b.onclick = () => { const z = b.dataset.z; if (z === 'home') { Object.assign(P.view, home); P.draw(); schedulePoi(P); } else zoomAt(P, P.w / 2, P.h / 2, z === 'in' ? 1.5 : 1 / 1.5); }));
    el.querySelectorAll('.wdc-kp [data-k]').forEach((b) => (b.onpointerdown = (e) => {
      e.preventDefault(); const k = b.dataset.k; const inps = el.querySelectorAll('.wdc-row .t'); const inp = inps[focus] || inps[0]; if (!inp) return;
      if (k === 'NEW') return addRow(focus + 1);
      const s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, en = inp.selectionEnd != null ? inp.selectionEnd : s;
      if (k === 'BS') { if (s === en && s > 0) { inp.value = inp.value.slice(0, s - 1) + inp.value.slice(en); inp.setSelectionRange(s - 1, s - 1); } else { inp.value = inp.value.slice(0, s) + inp.value.slice(en); inp.setSelectionRange(s, s); } }
      else { inp.value = inp.value.slice(0, s) + k + inp.value.slice(en); inp.setSelectionRange(s + k.length, s + k.length); }
      rows[focus].src = inp.value; rows[focus].val = null; render();
    }));
    // mobil qurilmada tizim klaviaturasi o'rniga o'zimizning klaviatura
    if (window.matchMedia && window.matchMedia('(pointer:coarse)').matches) setTimeout(() => el.querySelectorAll('.wdc-row .t').forEach((i) => i.setAttribute('inputmode', 'none')), 0);
    const ro = new ResizeObserver(() => { P.resize(); schedulePoi(P); }); ro.observe(el.querySelector('.wdc-g'));
    render(); requestAnimationFrame(() => { P.resize(); render(); });
    return { set: (exprs) => { rows.splice(0, rows.length, ...exprs.map((src, i) => ({ src, col: COLORS[i % COLORS.length], on: true }))); el.querySelector('.wdc-rows').innerHTML = ''; render(); }, destroy: () => ro.disconnect(), plot: P };
  }
  /* Rasmiy Desmos (kalit bo'lsa) */
  function mountDesmos(el, o) {
    el.innerHTML = '<div style="width:100%;height:100%"></div>';
    const box = el.firstChild; let calc = null;
    const go = () => { calc = window.Desmos.GraphingCalculator(box, { keypad: true, expressions: true, settingsMenu: false }); (o.exprs || []).forEach((src, i) => calc.setExpression({ id: 'e' + i, latex: toLatex(src) })); };
    if (window.Desmos) go(); else { const s = document.createElement('script'); s.src = `https://www.desmos.com/api/v1.11/calculator.js?apiKey=${encodeURIComponent(window.WD_DESMOS_KEY)}`; s.onload = go; document.head.appendChild(s); }
    return { set: (exprs) => { if (!calc) return; calc.setBlank(); exprs.forEach((src, i) => calc.setExpression({ id: 'e' + i, latex: toLatex(src) })); }, destroy: () => calc && calc.destroy() };
  }
  const toLatex = (s) => String(s).replace(/sqrt\(([^()]*)\)/g, '\\sqrt{$1}').replace(/\bpi\b/g, '\\pi').replace(/<=/g, '\\le ').replace(/>=/g, '\\ge ').replace(/\b(sin|cos|tan|ln|log)\(/g, '\\$1(');

  /* ───────── darslar uchun kichik grafik ───────── */
  function graph(el, o) {
    css(); o = o || {};
    const exprs = o.exprs || [];
    el.classList.add('wdc-mini'); el.style.height = (o.height || 240) + 'px';
    el.innerHTML = `<canvas></canvas>${o.legend === false ? '' : `<div class="lg">${exprs.filter((e) => typeof e === 'string' ? e : !e.hide).map((e, i) => { const src = typeof e === 'string' ? e : e.label || e.src; const col = (typeof e === 'object' && e.col) || COLORS[i % COLORS.length]; return src ? `<span style="border-color:${col}">${esc(src)}</span>` : ''; }).join('')}</div>`}`;
    const P = Plot(el.querySelector('canvas'), { view: o.view || { x: 0, y: 0, s: 26 }, interactive: o.interactive !== false });
    const rows = exprs.map((e, i) => (typeof e === 'string' ? { src: e, col: COLORS[i % COLORS.length] } : { src: e.src, col: e.col || COLORS[i % COLORS.length] }));
    const { items } = build(rows);
    exprs.forEach((e, i) => { if (typeof e === 'object' && e.join) { const it = items.find((x) => x.kind === 'points' && x.col === rows[i].col); if (it) { it.join = true; it.close = !!e.close; it.labels = e.labels !== false; } } });
    const draw = () => { P.resize(); P.setItems(items); };
    const ro = new ResizeObserver(draw); ro.observe(el); requestAnimationFrame(draw);
    return P;
  }

  window.WDCalc = { mount, graph, build, analyze, fmt, _compile: (s) => { const a = analyze(s); const env = { params: {}, funcs: {} }; return a.kind === 'value' ? compile(a.ast, env)(0, 0) : a; } };
})();
