/* sat-core — SAT Math kursi (WordDrop va SATScholar uchun umumiy; avval satm.v3.js): haqiqiy matematik yozuvda (KaTeX), noldan 5 bo'lim, 28 dars.
   Matn belgilari: $…$ — formula (ustma-ust kasr, ildiz, daraja), **…** — qalin.
   Yechimlar darslikdagidek: tenglamalar zanjiri (| −5, | :3 izohlari bilan), ustun usulida qo'shish, ayirish,
   ko'paytirish va burchak usulida bo'lish — katak daftar ko'rinishida.
   window.WDMath = { units, lessons, make(id), vis(el, spec), md(text), steps(arr), check(q, input), ready() } */
(function () {
  'use strict';
  const R = String.raw;
  /* ───────── yordamchilar ───────── */
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const N = (v) => String(v);                                   // TeX'da − belgisi o'zi chiroyli chiqadi
  const P = (v) => (v < 0 ? `(${v})` : String(v));
  const sgn = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);            // "+ 5" yoki "- 5"
  const dec = (v, k = 2) => String(Math.round(v * 10 ** k) / 10 ** k);
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? N(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`; }
  const frPlain = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
  function lin(a, b, v = 'x') {
    let s = a === 0 ? '' : a === 1 ? v : a === -1 ? '-' + v : a + v;
    if (b) s += s ? ` ${sgn(b)}` : N(b);
    return s || '0';
  }
  function quad(a, b, c) { let s = a === 1 ? 'x^2' : a === -1 ? '-x^2' : a + 'x^2'; if (b) s += b > 0 ? ` + ${b === 1 ? '' : b}x` : ` - ${b === -1 ? '' : -b}x`; if (c) s += ` ${sgn(c)}`; return s; }
  const $ = (s) => `$${s}$`;
  const al = (rows) => ({ m: R`\begin{aligned}` + rows.filter((r, i) => !i || String(r[0]) !== String(rows[i - 1][0]) || String(r[1]) !== String(rows[i - 1][1])).map(([l, r, note]) => `${l} &= ${r}${note ? R` && \big|\; ${note}` : ''}`).join(R`\\`) + R`\end{aligned}` });
  const tweak = (str, k) => { const nums = [...str.matchAll(/\d+/g)]; if (!nums.length) return null; const m = nums[k % nums.length], d = [1, -1, 2, 3, -2][Math.floor(k / nums.length) % 5], v = +m[0] + d; if (v < 0) return null; return str.slice(0, m.index) + v + str.slice(m.index + m[0].length); };
  const W = (v, why) => ({ v, why });                            // chalg'ituvchi + qanday xatodan kelib chiqishi
  let lastWhy = null;
  const opts = (right, wrongs) => {
    right = String(right); const o = [right]; lastWhy = {};
    wrongs.forEach((w) => { const why = w && typeof w === 'object' ? w.why : null; w = String(w && typeof w === 'object' ? w.v : w); if (!o.includes(w) && o.length < 4) { o.push(w); if (why) lastWhy[w] = why; } });
    for (let k = 0; o.length < 4 && k < 40; k++) { const t = tweak(right, k); if (t && !o.includes(t)) o.push(t); }
    for (let k = 1; o.length < 4; k++) o.push(right.replace(/\$$/, '') + ` + ${k}$`);
    return o;
  };
  const MC = (q, right, wrongs, steps, extra) => { const o = opts(right, wrongs); return Object.assign({ type: 'mc', q, ans: String(right), opts: o, why: lastWhy, steps }, extra || {}); };
  const NUM = (q, value, steps, extra) => Object.assign({ type: 'num', q, ans: value, steps }, extra || {});

  function parseNum(s) {
    s = String(s).trim().replace(/−/g, '-').replace(/,/g, '.').replace(/\s+/g, '');
    if (!s) return NaN;
    const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2];
    if (/^-?\d*\.?\d+$/.test(s)) return +s;
    return NaN;
  }
  function check(q, input) {
    if (q.type === 'mc') return input === q.ans;
    const v = parseNum(input), want = typeof q.ans === 'number' ? q.ans : parseNum(q.ans);
    return isFinite(v) && Math.abs(v - want) < 1e-6 + Math.abs(want) * 1e-6;
  }
  function ansTex(q) {
    if (q.type === 'mc') return q.ans;
    if (q.ansTex) return $(q.ansTex);
    const v = q.ans; if (Number.isInteger(v)) return $(N(v));
    const g = (() => { for (let d = 2; d <= 100; d++) { const n = v * d; if (Math.abs(n - Math.round(n)) < 1e-9) return [Math.round(n), d]; } return null; })();
    return $(g && String(v).length > 6 ? fr(g[0], g[1]) : dec(v, 4));
  }
  const inputTex = (s) => { const v = String(s).trim().replace(/−/g, '-').replace(/,/g, '.'); const m = v.match(/^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); return m ? `${m[1]}\\frac{${m[2]}}{${m[3]}}` : v.replace(/[^0-9.\-]/g, ''); };

  /* ───────── matnni ko'rsatish (KaTeX) ───────── */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function tx(s, display) { try { return window.katex ? window.katex.renderToString(s, { throwOnError: false, displayMode: !!display, strict: 'ignore' }) : `<code>${esc(s)}</code>`; } catch (e) { return esc(s); } }
  function md(str) {
    const parts = String(str == null ? '' : str).split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/g);
    return parts.map((p) => {
      if (p.startsWith('$$')) return tx(p.slice(2, -2), true);
      if (p.startsWith('$') && p.endsWith('$') && p.length > 1) return tx(p.slice(1, -1), false);
      return esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
    }).join('');
  }
  function steps(arr) {   // yechim qadamlari → HTML
    return `<div class="msol">${(arr || []).map((s) => {
      if (typeof s === 'string') return `<p>${md(s)}</p>`;
      if (s.m) return `<div class="mdisp">${tx(s.m, true)}</div>`;
      if (s.col) return `<div class="mcolw">${colwork(s.col)}</div>`;
      if (s.ans) return `<p class="mans">Javob: ${md(s.ans)}</p>`;
      return '';
    }).join('')}</div>`;
  }
  const VB = (typeof window !== 'undefined' && window.SAT_VENDOR_BASE) || '/vendor/';
  /* Rasmlar, formulalar va katak daftar uslublari — har ikkala saytda bir xil ko'rinishi uchun modulning o'zi qo'shadi. */
  const MATH_CSS = `.mvis:empty{display:none}
.mvis{margin-top:12px}
.mvw{display:flex;justify-content:center}
.mv{width:100%;max-width:560px;height:auto;color:var(--i9,#12172B)}
.mv.sm{max-width:340px}
.mf{font:700 18px/1.5 'JetBrains Mono',ui-monospace,monospace;text-align:center;padding:14px 10px;border-radius:14px;background:var(--b0,#EEF2FF);color:#1E3A8A;font-variant-ligatures:none;overflow-x:auto}
.mt{overflow-x:auto}.mt table{border-collapse:collapse;width:100%;font-size:14px}
.mt th,.mt td{border:1px solid var(--line,#E5E9F2);padding:8px 10px;text-align:center}
.mt th{background:var(--b0,#EEF2FF);font-weight:800}
.wdc-mini{border-radius:14px;overflow:hidden;border:1px solid var(--line,#E5E9F2)}
.mf{font:inherit!important;background:var(--b0,#EEF2FF)!important;color:#12172B!important;padding:10px 12px!important}
.mf .katex-display{margin:.3em 0}.mf .katex{font-size:1.22em}
.msol p{margin:6px 0;line-height:1.6}
.mdisp{overflow-x:auto;overflow-y:hidden;padding:2px 0}
.mdisp .katex-display{margin:.4em 0;text-align:left}.mdisp .katex-display>.katex{text-align:left}
.mdisp .katex{font-size:1.18em}
.mans{font-weight:700;margin-top:8px!important}
.mt td .katex,.mt th .katex{font-size:1.05em}
.mcolw{display:flex;flex-direction:column;align-items:flex-start;margin:8px 0;overflow-x:auto}
.mvw .mcolw{align-items:center}
.mcolrow{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}
.mcolw .cap{font-size:13px;color:var(--i5,#6B7280);margin-top:6px;text-align:center;width:100%}
.cw{--s:30px;display:grid;grid-template-columns:repeat(var(--w),var(--s));grid-auto-rows:var(--s);padding:var(--s);background-color:#FDFEFF;background-image:linear-gradient(rgba(47,111,237,.17) 1px,transparent 1px),linear-gradient(90deg,rgba(47,111,237,.17) 1px,transparent 1px);background-size:var(--s) var(--s);background-position:-1px -1px;border-radius:10px;border:1px solid var(--line,#E5E9F2);font-family:'KaTeX_Main','Times New Roman',serif;color:#1A2238}
html.dark .cw{background-color:#121A2E;color:#E5E7EB;background-image:linear-gradient(rgba(140,170,255,.16) 1px,transparent 1px),linear-gradient(90deg,rgba(140,170,255,.16) 1px,transparent 1px)}
.cw i{font-style:normal;display:flex;align-items:center;justify-content:center;font-size:21px;position:relative;line-height:1}
.cw i.c-u{box-shadow:inset 0 -2px 0 currentColor}
.cw i.c-l{box-shadow:inset 2px 0 0 currentColor}
.cw i.c-l.c-u{box-shadow:inset 2px 0 0 currentColor,inset 0 -2px 0 currentColor}
.cw i.c-sm{font-size:13px;align-items:flex-end;padding-bottom:2px}
.cw i.c-rd{color:#C8352A}
.cw i.c-op{color:#2443D0;font-weight:700}
.cw i.c-rs{color:#2443D0;font-weight:700}
.cw i.c-dt::after{content:'.';position:absolute;right:-3px;bottom:3px;font-size:22px;font-weight:700}
`;
  function injectCss() { if (typeof document === 'undefined' || document.getElementById('satmCss')) return; const st = document.createElement('style'); st.id = 'satmCss'; st.textContent = MATH_CSS; document.head.appendChild(st); }
  let kP = null;
  function ready() {
    injectCss();
    if (window.katex) return Promise.resolve(true);
    if (window.WDCalc && window.WDCalc.loadKatex) return window.WDCalc.loadKatex().then(() => true, () => false);
    if (!kP) kP = new Promise((res) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = VB + 'katex-0.19.1/katex.min.css'; document.head.appendChild(l); const s = document.createElement('script'); s.src = VB + 'katex-0.19.1/katex.min.js'; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
    return kP;
  }

  /* ───────── yozma hisoblash: ustun va burchak usuli (katak daftar) ───────── */
  // Har bir katak: {c: belgi, cls: 'u t l sm op rs dt'}; dt — o'nli vergul shu katakdagi raqamdan keyin
  let CAP = null;   // colworkModel uchun: HTML o'rniga jadval modelini ushlab qoladi
  function gridHtml(rows, W, extra) {
    if (CAP) { CAP.rows = rows.map((r) => Array.from({ length: W }, (_, i) => r[i] || null)); CAP.W = W; return ''; }
    return `<div class="cw ${extra || ''}" style="--w:${W}">${rows.map((r) => Array.from({ length: W }, (_, i) => { const k = r[i] || {}; return `<i class="${(k.cls || '').split(/\s+/).filter(Boolean).map((c) => 'c-' + c).join(' ')}">${k.c == null ? '' : esc(k.c)}</i>`; }).join('')).join('')}</div>`;
  }
  const digitsOf = (x) => { const s = String(x); const i = s.indexOf('.'); return { d: s.replace('.', '').replace('-', ''), point: i < 0 ? -1 : s.replace('-', '').indexOf('.') - 1 }; };   // point — vergul qaysi raqamdan keyin
  function putNum(row, x, endCol, cls) {   // sonni o'ng tomoni endCol da tugaydigan qilib yozish
    const { d, point } = digitsOf(x); const st = endCol - d.length + 1;
    for (let i = 0; i < d.length; i++) row[st + i] = { c: d[i], cls: (cls || '') + (i === point ? ' dt' : '') };
    return st;
  }
  function colAdd(nums, op) {   // op: '+' yoki '−'; o'nli kasrlar vergul bo'yicha tekislanadi
    const fd = Math.max(...nums.map((x) => (String(x).split('.')[1] || '').length));
    const ints = nums.map((x) => Math.round(x * 10 ** fd)), res = op === '-' ? ints[0] - ints[1] : ints.reduce((a, b) => a + b, 0);
    const fmtS = (v) => { let s = String(v).padStart(fd + 1, '0'); return fd ? s.slice(0, -fd) + '.' + s.slice(-fd) : s; };
    const all = [...ints, res].map((v) => String(v).padStart(fd + 1, '0').length), W = Math.max(...all) + 1, end = W - 1;
    const top = [], rows = [];
    if (op === '-') {   // qarz olingan xona ustiga nuqta
      const a = String(ints[0]), b = String(ints[1]).padStart(a.length, '0'); let br = 0;
      for (let i = a.length - 1; i >= 0; i--) { const v = +a[i] - br; if (v < +b[i]) { br = 1; if (i > 0) top[end - (a.length - 1 - i) - 1] = { c: '•', cls: 'sm rd' }; } else br = 0; }
    } else {   // o'tkaziladigan o'nliklar
      let carry = 0; const L = Math.max(...ints.map((v) => String(v).length));
      for (let p = 0; p < L; p++) { let s = carry; ints.forEach((v) => { s += Math.floor(v / 10 ** p) % 10; }); carry = Math.floor(s / 10); if (carry && p + 1 < L + 1) top[end - p - 1] = { c: String(carry), cls: 'sm rd' }; }
    }
    if (top.some(Boolean)) rows.push(top);
    nums.forEach((x, k) => { const r = []; putNum(r, fmtS(ints[k]), end, k === nums.length - 1 ? 'u' : ''); if (k === nums.length - 1) { for (let c = 0; c < W; c++) r[c] = r[c] || { cls: 'u' }; r[0] = { c: op === '-' ? '−' : '+', cls: 'op u' }; } rows.push(r); });
    const rr = []; putNum(rr, fmtS(res), end, 'rs'); rows.push(rr);
    return gridHtml(rows, W);
  }
  function colMul(a, b) {   // ruscha/o'zbekcha usul: sonlar o'ngdan tekislanadi, vergul javobda qo'yiladi
    const A = digitsOf(a), B = digitsOf(b), ai = +A.d, bi = +B.d, fd = (A.point < 0 ? 0 : A.d.length - 1 - A.point) + (B.point < 0 ? 0 : B.d.length - 1 - B.point);
    const res = ai * bi, parts = B.d.split('').reverse().map((d, k) => ({ v: ai * +d, sh: k })).filter((p, k) => true);
    let rs = String(res); if (fd) { rs = rs.padStart(fd + 1, '0'); rs = rs.slice(0, -fd) + '.' + rs.slice(-fd); }
    const W = Math.max(A.d.length, B.d.length, rs.replace('.', '').length, ...parts.map((p) => String(p.v).length + p.sh)) + 1, end = W - 1, rows = [];
    const r1 = []; putNum(r1, a, end); rows.push(r1);
    const r2 = []; putNum(r2, b, end, 'u'); for (let c = 0; c < W; c++) r2[c] = r2[c] || { cls: 'u' }; r2[0] = { c: '×', cls: 'op u' }; rows.push(r2);
    if (B.d.length > 1) {
      parts.forEach((p, k) => { const r = []; putNum(r, p.v, end - p.sh, k === parts.length - 1 ? 'u' : ''); if (k === parts.length - 1) { for (let c = 0; c < W; c++) r[c] = r[c] || { cls: 'u' }; r[0] = { c: '+', cls: 'op u' }; } rows.push(r); });
    }
    const rr = []; putNum(rr, rs, end, 'rs'); rows.push(rr);
    return gridHtml(rows, W);
  }
  function longDivData(a, b, kmax) {
    const D = String(a); let rem = a % b, k = 0; while (rem && k < kmax) { rem = (rem * 10) % b; k++; }
    const digs = (D + '0'.repeat(k)).split('').map(Number), L = digs.length, steps = []; let cur = 0, started = false; const Q = [];
    for (let i = 0; i < L; i++) {
      cur = cur * 10 + digs[i];
      if (!started && cur < b && i < D.length - 1) continue;
      started = true; const q = Math.floor(cur / b); Q.push(q);
      if (q > 0) steps.push({ end: i, cur, prod: q * b }); cur -= q * b;
    }
    const intLen = Q.length - k; let qs = Q.join(''); const qInt = qs.slice(0, intLen).replace(/^0+(?=\d)/, '') || '0';
    return { D, k, digs, L, steps, rem: cur, quotient: k ? qInt + '.' + qs.slice(intLen) : qInt };
  }
  function longDiv(a, b, kmax) {
    const d = longDivData(a, b, kmax || 0), L = d.L, bs = String(b), qs = d.quotient;
    const qd = digitsOf(qs), RW = Math.max(bs.length, qd.d.length) + 1, W = L + 1 + RW, rows = [];
    const r0 = []; d.digs.forEach((v, i) => { r0[i + 1] = { c: String(v), cls: i === d.D.length - 1 && d.k ? 'dt' : '' }; });
    for (let c = 0; c < RW; c++) r0[L + 1 + c] = { c: bs[c] || '', cls: (c === 0 ? 'l ' : '') + 'u' };
    rows.push(r0);
    const rowsLeft = [];
    d.steps.forEach((s, j) => {
      const col = s.end + 1, curS = String(s.cur), prodS = String(s.prod), w = Math.max(curS.length, prodS.length);
      if (j > 0) { const r = []; putNum(r, curS, col); rowsLeft.push(r); }
      const r = []; putNum(r, prodS, col, 'u'); for (let c = col - w + 1; c <= col; c++) r[c] = r[c] || { cls: 'u' }; r[col - prodS.length] = { c: '−', cls: 'op' }; rowsLeft.push(r);
    });
    const fr0 = []; putNum(fr0, String(d.rem), L, 'rs'); rowsLeft.push(fr0);
    rowsLeft.forEach((r, j) => { if (j === 0) { for (let c = 0; c < RW; c++) r[L + 1 + c] = { c: '', cls: c === 0 ? 'l' : '' }; putNum(r, qs, L + qd.d.length, 'rs q'); r[L + 1] = r[L + 1] || {}; r[L + 1].cls = (r[L + 1].cls || '') + ' l'; } rows.push(r); });
    return gridHtml(rows, W, 'div');
  }
  // Interaktiv ustun ishlash uchun: { rows: [[{c, cls}|null]], W } — har katakda raqam va sinf (rs — natija, sm — o'tkazma, op, u — chiziq, l — bo'lish chizig'i, dt — nuqta).
  function colworkModel(s) { CAP = {}; try { colwork(s); return CAP.rows ? { rows: CAP.rows, W: CAP.W, t: s.t } : null; } finally { CAP = null; } }
  function colwork(s) { return s.t === 'add' ? colAdd(s.a, '+') : s.t === 'sub' ? colAdd([s.a, s.b], '-') : s.t === 'mul' ? colMul(s.a, s.b) : s.t === 'div' ? longDiv(s.a, s.b, s.dec || 0) : ''; }

  /* ───────── rasmlar (SVG) ───────── */
  const C = { blue: '#2F6FED', red: '#E8374A', green: '#12A26A', violet: '#7C5CFF', orange: '#F97316', mute: '#94A3B8' };
  const svg = (w, h, inner, cls = '') => `<svg class="mv ${cls}" viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="${o.w || 600}" fill="${o.c || 'currentColor'}" font-family="KaTeX_Main, 'Times New Roman', serif" ${o.i ? 'font-style="italic"' : ''}>${t}</text>`;
  const mn = (v) => String(v).replace('-', '−');
  function numline(sp) {
    const W = 560, H = sp.h || 96, a = sp.from, b = sp.to, pad = 30, sx = (v) => pad + (v - a) / (b - a) * (W - 2 * pad), y = 52;
    let s = `<line x1="10" y1="${y}" x2="${W - 10}" y2="${y}" stroke="currentColor" stroke-width="2"/><path d="M${W - 10} ${y}l-9 -5v10z M10 ${y}l9 -5v10z" fill="currentColor"/>`;
    const step = sp.step || 1;
    for (let v = a; v <= b + 1e-9; v += step) { const X = sx(v); s += `<line x1="${X}" y1="${y - 7}" x2="${X}" y2="${y + 7}" stroke="currentColor" stroke-width="1.5"/>${T(X, y + 26, mn(Math.round(v * 100) / 100), { s: 14, w: 500 })}`; }
    (sp.ray || []).forEach((r) => { const X = sx(r.at), X2 = r.dir > 0 ? W - 14 : 14; s += `<line x1="${X}" y1="${y}" x2="${X2}" y2="${y}" stroke="${C.blue}" stroke-width="6" stroke-linecap="round" opacity=".85"/><circle cx="${X}" cy="${y}" r="7" fill="${r.closed ? C.blue : '#fff'}" stroke="${C.blue}" stroke-width="3"/>`; });
    (sp.jumps || []).forEach((j) => { const X1 = sx(j.from), X2 = sx(j.to), mx = (X1 + X2) / 2, hh = Math.min(34, Math.abs(X2 - X1) / 2 + 8); s += `<path d="M${X1} ${y - 4} Q${mx} ${y - 4 - hh * 1.6} ${X2} ${y - 4}" fill="none" stroke="${j.col || C.orange}" stroke-width="2.5" marker-end="url(#ah)"/>${T(mx, y - 8 - hh * 0.9, mn(j.label), { c: j.col || C.orange, s: 14, w: 700 })}`; });
    (sp.marks || []).forEach((m) => { s += `<circle cx="${sx(m.v)}" cy="${y}" r="7" fill="${m.col || C.red}"/>${m.label ? T(sx(m.v), y - 16, mn(m.label), { c: m.col || C.red, w: 800 }) : ''}`; });
    return svg(W, H, `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${C.orange}"/></marker></defs>${s}`);
  }
  function fracbars(sp) {   // chap tomonda ustma-ust kasr (SVG ichida)
    const W = 560, rowH = 46, H = sp.rows.length * (rowH + 14) + 6; let s = '';
    sp.rows.forEach((r, i) => {
      const y = 6 + i * (rowH + 14), w = (W - 120) / r.d;
      for (let k = 0; k < r.d; k++) s += `<rect x="${110 + k * w}" y="${y}" width="${w}" height="${rowH}" rx="6" fill="${k < r.n ? (r.col || C.blue) : 'transparent'}" fill-opacity="${k < r.n ? 0.85 : 0}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>`;
      const [nn, dd] = r.label ? r.label.split('/') : [String(r.n), String(r.d)];
      s += T(80, y + 19, nn, { s: 17, w: 700 }) + `<line x1="68" y1="${y + 24}" x2="92" y2="${y + 24}" stroke="currentColor" stroke-width="1.6"/>` + T(80, y + 41, dd, { s: 17, w: 700 });
    });
    return svg(W, H, s);
  }
  function grid(sp) {
    const n = sp.cols * sp.rows, cs = Math.min(26, 520 / sp.cols), W = sp.cols * cs + 2, H = sp.rows * cs + 2; let s = '';
    for (let k = 0; k < n; k++) { const x = (k % sp.cols) * cs + 1, y = Math.floor(k / sp.cols) * cs + 1; s += `<rect x="${x}" y="${y}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${k < sp.fill ? (sp.col || C.green) : 'currentColor'}" fill-opacity="${k < sp.fill ? 0.85 : 0.07}"/>`; }
    return svg(W, H, s, 'sm');
  }
  function tri(sp) {
    const W = 420, H = 260, x0 = 70, y0 = 220, w = sp.w || 250, h = sp.h || 160;
    let s = `<path d="M${x0} ${y0} L${x0 + w} ${y0} L${x0} ${y0 - h} Z" fill="${C.blue}" fill-opacity=".08" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
    if (sp.right !== false) s += `<path d="M${x0} ${y0 - 18} h18 v18" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
    if (sp.a) s += T(x0 + w / 2, y0 + 26, sp.a, { c: C.blue, s: 17, w: 700, i: /^[a-z]/.test(sp.a) && sp.a.length < 3 });
    if (sp.b) s += T(x0 - 14, y0 - h / 2 + 5, sp.b, { a: 'end', c: C.green, s: 17, w: 700, i: /^[a-z]/.test(sp.b) && sp.b.length < 3 });
    if (sp.c) s += T(x0 + w / 2 + 16, y0 - h / 2 - 8, sp.c, { a: 'start', c: C.red, s: 17, w: 700, i: /^[a-z]/.test(sp.c) && sp.c.length < 3 });
    if (sp.ang) s += `<path d="M${x0 + w - 42} ${y0} A42 42 0 0 0 ${x0 + w - 42 * Math.cos(Math.atan2(h, w))} ${y0 - 42 * Math.sin(Math.atan2(h, w))}" fill="none" stroke="${C.orange}" stroke-width="2.5"/>${T(x0 + w - 60, y0 - 10, sp.ang, { c: C.orange, s: 16, w: 700, i: true })}`;
    return svg(W, H, s);
  }
  function circ(sp) {
    const W = 360, H = 260, cx = 180, cy = 130, r = 100; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.blue}" fill-opacity=".07" stroke="currentColor" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>`;
    if (sp.arc) { const a = (sp.arc * Math.PI) / 180; s += `<path d="M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 ${sp.arc > 180 ? 1 : 0} 0 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)} Z" fill="${C.orange}" fill-opacity=".25" stroke="${C.orange}" stroke-width="2.5"/>${T(cx + 34, cy - 10, sp.arc + '°', { c: C.orange, w: 700, a: 'start' })}`; }
    if (sp.r) s += `<line x1="${cx}" y1="${cy}" x2="${cx - r * 0.7}" y2="${cy + r * 0.71}" stroke="${C.red}" stroke-width="2.5"/>${T(cx - r * 0.42, cy + r * 0.32, sp.r, { c: C.red, s: 16, w: 700, a: 'end', i: true })}`;
    if (sp.d) s += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${C.green}" stroke-width="2.5"/>${T(cx + r / 2, cy - 10, sp.d, { c: C.green, s: 16, w: 700, i: true })}`;
    return svg(W, H, s, 'sm');
  }
  function angles(sp) {
    const W = 460, H = 240; let s = `<line x1="20" y1="70" x2="440" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="170" x2="440" y2="170" stroke="currentColor" stroke-width="2.5"/><line x1="140" y1="230" x2="320" y2="10" stroke="${C.blue}" stroke-width="2.5"/>`;
    s += T(430, 60, 'ℓ₁', { s: 15, a: 'end', i: true }) + T(430, 160, 'ℓ₂', { s: 15, a: 'end', i: true });
    const ix1 = 140 + (230 - 70) / 220 * 180, ix2 = 140 + (230 - 170) / 220 * 180;
    (sp.labels || []).forEach(([which, pos, t, col]) => { const X = which === 1 ? ix1 : ix2, Y = which === 1 ? 70 : 170, dx = pos.includes('r') ? 24 : -24, dy = pos.includes('t') ? -10 : 22; s += T(X + dx, Y + dy, t, { c: col || C.orange, s: 16, w: 700, i: t === 'x' }); });
    return svg(W, H, s);
  }
  function bars(sp) {
    const W = 520, H = 230, n = sp.v.length, mx = Math.max(...sp.v), bw = (W - 80) / n; let s = `<line x1="50" y1="190" x2="${W - 10}" y2="190" stroke="currentColor" stroke-width="1.5"/>`;
    const step = mx > 50 ? 20 : mx > 20 ? 10 : 5;
    for (let v = 0; v <= mx; v += step) { const y = 190 - v / mx * 160; s += `<line x1="50" y1="${y}" x2="${W - 10}" y2="${y}" stroke="currentColor" stroke-opacity=".12"/>${T(42, y + 4, v, { a: 'end', s: 12, w: 500 })}`; }
    sp.v.forEach((v, i) => { const h = v / mx * 160, x = 56 + i * bw; s += `<rect x="${x + bw * 0.15}" y="${190 - h}" width="${bw * 0.7}" height="${h}" rx="6" fill="${C.violet}" fill-opacity=".85"/>${T(x + bw / 2, 210, sp.l[i], { s: 13, w: 600 })}`; });
    return svg(W, H, s);
  }
  function box(sp) {
    const W = 380, H = 230, x = 80, y = 80, w = 180, h = 110, d = 60;
    const s = `<path d="M${x} ${y} h${w} v${h} h-${w} z" fill="${C.blue}" fill-opacity=".1" stroke="currentColor" stroke-width="2.2"/><path d="M${x} ${y} l${d} -${d * 0.6} h${w} l-${d} ${d * 0.6} M${x + w} ${y} l${d} -${d * 0.6} v${h} l-${d} ${d * 0.6}" fill="${C.blue}" fill-opacity=".05" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      ${T(x + w / 2, y + h + 24, sp.l, { c: C.blue, s: 16, w: 700, i: !/\d/.test(sp.l) })}${T(x + w + d / 2 + 14, y + h - d * 0.3 + 8, sp.w, { c: C.green, s: 16, w: 700, a: 'start', i: !/\d/.test(sp.w) })}${T(x - 12, y + h / 2 + 5, sp.h, { c: C.red, s: 16, w: 700, a: 'end', i: !/\d/.test(sp.h) })}`;
    return svg(W, H, s, 'sm');
  }
  function table(sp) { return `<div class="mt"><table><thead><tr>${sp.head.map((h) => `<th>${md(String(h))}</th>`).join('')}</tr></thead><tbody>${sp.rows.map((r) => `<tr>${r.map((c) => `<td>${md(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
  function vis(el, sp) {
    if (!sp) return;
    if (sp.t === 'graph') { const d = document.createElement('div'); el.appendChild(d); if (window.WDCalc) window.WDCalc.graph(d, { exprs: sp.exprs, view: sp.view, height: sp.h || 240 }); return; }
    const html = sp.t === 'numline' ? numline(sp) : sp.t === 'frac' ? fracbars(sp) : sp.t === 'grid' ? grid(sp) : sp.t === 'tri' ? tri(sp) : sp.t === 'circle' ? circ(sp) : sp.t === 'angles' ? angles(sp) : sp.t === 'bars' ? bars(sp) : sp.t === 'box' ? box(sp) : sp.t === 'table' ? table(sp)
      : sp.t === 'tex' ? `<div class="mf">${tx(sp.f, true)}</div>` : sp.t === 'col' ? `<div class="mcolw">${colwork(sp.c)}</div>` : sp.t === 'cols' ? `<div class="mcolrow">${sp.c.map((c) => `<div class="mcolw">${colwork(c)}${c.cap ? `<div class="cap">${md(c.cap)}</div>` : ''}</div>`).join('')}</div>` : '';
    const d = document.createElement('div'); d.className = 'mvw'; d.innerHTML = html; el.appendChild(d);
  }

  /* ───────── savol andozalari ───────── */
  const G = {};
  /* 0 — Noldan asoslar */
  G.col = () => {
    const k = pick([0, 0, 1, 1, 2, 2, 3, 3, 4]);
    if (k === 0) { const a = ri(256, 9876), b = ri(148, 8765); return NUM(R`Ustun usulida hisoblang: $${a} + ${b}$`, a + b, [R`Sonlarni xonalari bo'yicha **bir-birining ostiga** yozamiz: birlar birlar ostida, o'nlar o'nlar ostida.`, { col: { t: 'add', a: [a, b] } }, R`Birlar xonasidan boshlaymiz. Yig'indi 10 dan oshsa, birligini yozamiz, o'nligini keyingi xona ustiga kichik qilib qo'yamiz va o'sha xonaga qo'shamiz.`, { ans: $(a + b) }]); }
    if (k === 1) { const b = ri(148, 4999), a = b + ri(120, 4999); return NUM(R`Ustun usulida hisoblang: $${a} - ${b}$`, a - b, [R`Kamayuvchini tepaga, ayiriluvchini uning ostiga xonama-xona yozamiz.`, { col: { t: 'sub', a, b } }, R`Birlardan boshlaymiz. Tepadagi raqam kichik bo'lsa, chapdagi xonadan bitta o'nlik **qarz olamiz** (u xona ustiga nuqta qo'yiladi va u 1 ga kamayadi).`, { ans: $(a - b) }]); }
    if (k === 2) { const a = ri(23, 987), b = ri(12, 89); return NUM(R`Ustun usulida hisoblang: $${a} \times ${b}$`, a * b, [R`Ko'p xonali sonni tepaga, ikkinchisini ostiga o'ngdan tekislab yozamiz.`, { col: { t: 'mul', a, b } }, R`Avval $${a}$ ni $${b % 10}$ ga ko'paytiramiz: $${a * (b % 10)}$. Keyin o'nlar raqami $${Math.floor(b / 10)}$ ga: $${a * Math.floor(b / 10)}$ — bu natija **bitta katak chapga surib** yoziladi, chunki u o'nliklar.`, R`Ikki qatorni qo'shamiz: $${a * (b % 10)} + ${a * Math.floor(b / 10)}0 = ${a * b}$.`, { ans: $(a * b) }]); }
    const b = k === 3 ? ri(3, 9) : ri(11, 24), q = k === 3 ? ri(105, 987) : ri(21, 98), a = b * q;
    return NUM(R`Burchak usulida bo'ling: $${a} : ${b}$`, q, [R`Bo'linuvchini chapga, bo'luvchini o'ngga yozamiz va burchak chizamiz. Bo'linma burchak ostiga yoziladi.`, { col: { t: 'div', a, b } }, R`Har qadamda: bo'luvchiga bo'linadigan eng kichik qismni olamiz, unda bo'luvchi necha marta borligini topamiz, ko'paytmani ostiga yozib ayiramiz va keyingi raqamni tushiramiz.`, R`Tekshirish: $${q} \cdot ${b} = ${a}$.`, { ans: $(q) }]);
  };
  G.ops = () => {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), k = pick([0, 1, 2]);
    if (k === 0) return MC($(`${a} + ${b} \\cdot ${c}`) + ' = ?', $(a + b * c), [W($((a + b) * c), "Amallar chapdan o'ngga bajarildi: avval qo'shish, keyin ko'paytirish. Ko'paytirish qo'shishdan oldin bajariladi."), W($(a * b + c), "Sonlar noto'g'ri juftlandi: ko'paytirish faqat yonma-yon turgan ikki son orasida bo'ladi."), W($(a + b + c), "Ko'paytirish belgisi qo'shish deb o'qildi.")], [R`Avval ko'paytirish: $${b} \cdot ${c} = ${b * c}$.`, al([[`${a} + ${b} \\cdot ${c}`, `${a} + ${b * c}`], ['', `${a + b * c}`]]), R`Xato yo'l: chapdan o'ngga hisoblasak $(${a} + ${b}) \cdot ${c} = ${(a + b) * c}$ chiqadi — bu noto'g'ri.`]);
    if (k === 1) return MC($(`(${a} + ${b}) \\cdot ${c}`) + ' = ?', $((a + b) * c), [W($(a + b * c), "Qavs e'tiborsiz qoldirildi. Qavs ichidagi amal har doim birinchi bajariladi."), W($(a * c + b), "Ko'paytma qavs ichidagi faqat bitta songa tarqatildi. Qavsdagi har bir had ko'paytiriladi."), W($(a + b + c), "Ko'paytirish belgisi qo'shish deb o'qildi.")], ['Qavs ichidagi amal birinchi bajariladi:', al([[`(${a} + ${b}) \\cdot ${c}`, `${a + b} \\cdot ${c}`], ['', `${(a + b) * c}`]])]);
    const d = c * ri(2, 5); return NUM($(`${d} : ${c} + ${a}^2`) + ' = ?', d / c + a * a, [R`Tartib: daraja → bo'lish → qo'shish.`, al([[`${d} : ${c} + ${a}^2`, `${d} : ${c} + ${a * a}`, R`${a}^2 = ${a * a}`], ['', `${d / c} + ${a * a}`, R`${d} : ${c} = ${d / c}`], ['', `${d / c + a * a}`]])]);
  };
  G.neg = () => {
    const k = pick([0, 1, 2, 3]), a = ri(2, 12), b = ri(2, 12);
    if (k === 0) { const r = -a + b; return NUM($(`-${a} + ${b}`) + ' = ?', r, [R`Son o'qida $-${a}$ dan boshlab o'ngga $${b}$ qadam yuramiz.`, { m: `-${a} + ${b} = ${r}` }], { vis: { t: 'numline', from: Math.min(-a, r) - 1, to: Math.max(0, r) + 1, marks: [{ v: -a, label: -a }], jumps: [{ from: -a, to: r, label: '+' + b }] } }); }
    if (k === 1) { const r = a + b; return NUM($(`${a} - (-${b})`) + ' = ?', r, [R`Manfiy sonni ayirish — musbat sonni qo'shish bilan bir xil:`, { m: `${a} - (-${b}) = ${a} + ${b} = ${r}` }]); }
    if (k === 2) { const r = -a * b; return MC($(`(-${a}) \\cdot ${b}`) + ' = ?', $(r), [W($(-r), "Ishora xatosi: ishoralari har xil sonlar ko'paytmasi manfiy."), W($(-a - b), "Ko'paytirish o'rniga ayirish bajarildi."), W($(a + b), "Ko'paytirish o'rniga qo'shish bajarildi va ishora tashlab ketildi.")], [R`Ishoralar har xil ($-$ va $+$) bo'lsa, ko'paytma manfiy.`, { m: `(-${a}) \\cdot ${b} = -${a * b}` }]); }
    const r = a * b; return MC($(`(-${a}) \\cdot (-${b})`) + ' = ?', $(r), [W($(-r), "Ishora xatosi: ikki manfiy son ko'paytmasi musbat."), W($(-a - b), "Ko'paytirish o'rniga qo'shish bajarildi."), W($(a - b), "Ko'paytirish o'rniga ayirish bajarildi.")], [R`Ikki manfiy sonning ko'paytmasi musbat.`, { m: `(-${a}) \\cdot (-${b}) = ${r}` }]);
  };
  G.frac = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 6, 8].filter((x) => x !== b)), a = ri(1, b - 1), c = ri(1, d - 1), L = b * d / gcd(b, d), A = a * L / b, Cc = c * L / d; return NUM(R`$\frac{${a}}{${b}} + \frac{${c}}{${d}} = ?$ (kasr shaklida yozing, masalan 5/6)`, a / b + c / d, [R`Umumiy maxraj — $${b}$ va $${d}$ ning eng kichik umumiy karralisi: $${L}$.`, { m: R`\frac{${a}}{${b}} + \frac{${c}}{${d}} = \frac{${a}\cdot ${L / b}}{${L}} + \frac{${c}\cdot ${L / d}}{${L}} = \frac{${A}}{${L}} + \frac{${Cc}}{${L}} = \frac{${A + Cc}}{${L}}` + (gcd(A + Cc, L) > 1 || (A + Cc) % L === 0 ? ` = ${fr(A + Cc, L)}` : '') }], { ansTex: fr(A + Cc, L), vis: { t: 'frac', rows: [{ n: A, d: L, label: `${a}/${b}` }, { n: Cc, d: L, label: `${c}/${d}`, col: C.orange }] } }); }
    if (k === 1) { const a = ri(1, 5), b = ri(2, 7), c = ri(1, 5), d = ri(2, 7); return NUM(R`$\frac{${a}}{${b}} \cdot \frac{${c}}{${d}} = ?$`, (a * c) / (b * d), [R`Suratni suratga, maxrajni maxrajga ko'paytiramiz va qisqartiramiz:`, { m: R`\frac{${a}}{${b}} \cdot \frac{${c}}{${d}} = \frac{${a} \cdot ${c}}{${b} \cdot ${d}} = \frac{${a * c}}{${b * d}}` + (gcd(a * c, b * d) > 1 ? ` = ${fr(a * c, b * d)}` : '') }], { ansTex: fr(a * c, b * d) }); }
    const a = ri(1, 6), b = ri(2, 7), c = ri(1, 6), d = ri(2, 7); return NUM(R`$\frac{${a}}{${b}} : \frac{${c}}{${d}} = ?$`, (a * d) / (b * c), [R`Kasrga bo'lish — **teskari kasrga ko'paytirish**:`, { m: R`\frac{${a}}{${b}} : \frac{${c}}{${d}} = \frac{${a}}{${b}} \cdot \frac{${d}}{${c}} = \frac{${a * d}}{${b * c}}` + (gcd(a * d, b * c) > 1 ? ` = ${fr(a * d, b * c)}` : '') }], { ansTex: fr(a * d, b * c) });
  };
  G.pct = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const p = pick([10, 20, 25, 30, 40, 50, 15, 75]), n = pick([40, 60, 80, 120, 200, 360, 500]); return NUM(R`$${n}$ ning $${p}\%$ i nechaga teng?`, n * p / 100, [R`Foiz — yuzdan bir qism: $${p}\% = \frac{${p}}{100}$.`, { m: R`${n} \cdot \frac{${p}}{100} = \frac{${n * p}}{100} = ${dec(n * p / 100)}` }], { vis: { t: 'grid', cols: 10, rows: 10, fill: p } }); }
    if (k === 1) { const [a, b] = pick([[1, 4], [3, 4], [1, 8], [3, 8], [5, 8], [2, 5], [3, 5], [7, 20], [9, 25]]); return NUM(R`$\frac{${a}}{${b}}$ kasr necha foiz?`, a / b * 100, [R`Kasrni o'nli kasrga aylantirish uchun suratni maxrajga **burchak usulida** bo'lamiz:`, { col: { t: 'div', a, b, dec: 4 } }, R`$\frac{${a}}{${b}} = ${dec(a / b, 4)}$. Foizga o'tish uchun $100$ ga ko'paytiramiz: $${dec(a / b, 4)} \cdot 100 = ${dec(a / b * 100, 2)}\%$.`]); }
    const a = ri(11, 99) / 10, b = ri(12, 48); return NUM(R`Ustun usulida hisoblang: $${dec(a, 1)} \times ${b}$`, Math.round(a * b * 10) / 10, [R`O'nli kasrlarni ko'paytirishda sonlarni **o'ngdan tekislab** yozamiz va vergulga e'tibor bermay ko'paytiramiz.`, { col: { t: 'mul', a: dec(a, 1), b } }, R`Ko'paytuvchilarda verguldan keyin jami nechta raqam bo'lsa (bu yerda 1 ta), javobda ham o'ngdan shuncha raqam ajratiladi: $${dec(a * b, 1)}$.`]);
  };
  G.pow = () => {
    const k = pick([0, 1, 2, 3]);
    if (k === 0) { const a = ri(2, 5), n = ri(2, 4); return NUM($(`${a}^{${n}}`) + ' = ?', a ** n, [R`$${a}^{${n}}$ — $${a}$ ni o'ziga $${n}$ marta ko'paytirish:`, { m: `${a}^{${n}} = ${Array(n).fill(a).join(' \\cdot ')} = ${a ** n}` }]); }
    if (k === 1) { const r = ri(2, 15); return NUM(R`$\sqrt{${r * r}} = ?$`, r, [R`Qaysi musbat son o'ziga ko'paytirilsa $${r * r}$ chiqadi?`, { m: R`${r} \cdot ${r} = ${r * r} \;\Rightarrow\; \sqrt{${r * r}} = ${r}` }]); }
    if (k === 2) { const s = pick([2, 3, 5]), m = pick([2, 3, 4, 5]); return MC(R`$\sqrt{${s * m * m}}$ ni soddalashtiring`, R`$${m}\sqrt{${s}}$`, [W(R`$${s}\sqrt{${m}}$`, "Ildiz tashqarisi va ichi almashib ketdi: tashqariga to'liq kvadratning ildizi chiqadi."), W(R`$${m * s}\sqrt{${m}}$`, "Ko'paytuvchilar noto'g'ri ajratildi."), W(R`$${m}\sqrt{${s * m}}$`, "Ildiz ostida ortiqcha ko'paytuvchi qoldi: to'liq kvadrat butunlay tashqariga chiqadi.")], [R`Ildiz ostidan eng katta to'liq kvadratni ajratamiz: $${s * m * m} = ${m * m} \cdot ${s}$.`, { m: R`\sqrt{${s * m * m}} = \sqrt{${m * m} \cdot ${s}} = \sqrt{${m * m}} \cdot \sqrt{${s}} = ${m}\sqrt{${s}}` }]); }
    const n = ri(0, 1), base = ri(2, 9); return NUM(n ? R`$${base}^{0} = ?$` : R`$2^{-2} = ?$ (kasr yoki o'nli kasr)`, n ? 1 : 0.25, n ? [R`Noldan farqli istalgan sonning nolinchi darajasi $1$ ga teng: $${base}^{0} = 1$.`] : [R`Manfiy daraja — teskari son:`, { m: R`2^{-2} = \frac{1}{2^{2}} = \frac{1}{4} = 0.25` }], { ansTex: n ? '1' : R`\frac{1}{4}` });
  };
  G.expr = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const a = nz(-5, 6), b = nz(-9, 9), x = nz(-4, 5); return NUM(R`$x = ${x}$ bo'lsa, $${lin(a, b)}$ ning qiymati?`, a * x + b, [R`$x$ o'rniga $${P(x)}$ ni qo'yamiz:`, { m: `${a === 1 ? '' : a === -1 ? '-' : a + ' \\cdot '}${P(x)} ${sgn(b)} = ${a * x} ${sgn(b)} = ${a * x + b}` }]); }
    if (k === 1) { const a = ri(2, 7), b = ri(2, 7), c = nz(-6, 6), d = nz(-6, 6); return MC(R`$(${lin(a, c)}) + (${lin(b, d)})$ ni soddalashtiring`, $(lin(a + b, c + d)), [W($(lin(a + b, c - d)), "Ikkinchi qavsdagi son ayirildi. Qavs oldida + bo'lsa, ishoralar o'zgarmaydi."), W($(lin(a * b, c + d)), "x li hadlar ko'paytirildi. O'xshash hadlar qo'shiladi."), W($(lin(a + b + c + d, 0)), "x li hadlar va sonlar birga qo'shildi. Faqat o'xshash hadlar birlashtiriladi.")], [R`Qavslarni ochib, o'xshash hadlarni guruhlaymiz:`, { m: R`${lin(a, c)} + ${lin(b, d)} = (${a}x + ${b}x) + (${c} ${sgn(d)}) = ${lin(a + b, c + d)}` }]); }
    const a = ri(2, 6), b = nz(-7, 7), c = ri(2, 5); return MC(R`$${c}(${lin(a, b)})$ ni qavsdan oching`, $(lin(c * a, c * b)), [W($(lin(c * a, b)), "Qavs oldidagi son faqat birinchi hadga ko'paytirildi. U ikkinchi hadga ham ko'paytiriladi."), W($(lin(a, c * b)), "Qavs oldidagi son faqat ikkinchi hadga ko'paytirildi."), W($(lin(c + a, c + b)), "Ko'paytirish o'rniga qo'shish bajarildi.")], [R`Qavs oldidagi son qavs ichidagi **har bir** hadga ko'paytiriladi:`, { m: R`${c}(${lin(a, b)}) = ${c} \cdot ${a}x ${b < 0 ? '-' : '+'} ${c} \cdot ${Math.abs(b)} = ${lin(c * a, c * b)}` }]);
  };
  /* 1 — Algebra */
  G.lin1 = () => {
    const k = pick([0, 1, 2]), x = nz(-9, 12);
    if (k === 0) { const a = nz(-6, 9), b = nz(-15, 15), c = a * x + b; return NUM(R`$${lin(a, b)} = ${c}$ tenglamani yeching. $x = ?$`, x, [R`Noma'lumni yolg'iz qoldiramiz. Ikki tomonga bir xil amal bajariladi (o'ng tomonda yozilgan):`, al([[lin(a, b), c, b > 0 ? `-${b}` : `+${-b}`], [`${a === 1 ? '' : a === -1 ? '-' : a}x`, c - b, a === 1 ? '' : `:${P(a)}`], ['x', x]]), R`Tekshirish: $${a === 1 ? '' : a === -1 ? '-' : a + ' \\cdot '}${P(x)} ${sgn(b)} = ${c}$ — to'g'ri.`, { ans: $(`x = ${x}`) }]); }
    if (k === 1) { const a = ri(2, 6), b = nz(-6, 6), c = a * (x + b); return NUM(R`$${a}(x ${sgn(b)}) = ${c}$. $x = ?$`, x, [al([[`${a}(x ${sgn(b)})`, c, `:${a}`], [`x ${sgn(b)}`, c / a, b > 0 ? `-${b}` : `+${-b}`], ['x', x]]), { ans: $(`x = ${x}`) }]); }
    const a = ri(3, 9), cc = ri(1, a - 1), b = nz(-12, 12), d = (a - cc) * x + b; return NUM(R`$${lin(a, b)} = ${lin(cc, d)}$. $x = ?$`, x, [R`$x$ li hadlarni chapga, sonlarni o'ngga o'tkazamiz (o'tganda ishora o'zgaradi):`, al([[lin(a, b), lin(cc, d), `-${cc}x`], [lin(a - cc, b), d, b > 0 ? `-${b}` : `+${-b}`], [`${a - cc === 1 ? '' : a - cc}x`, d - b, a - cc === 1 ? '' : `:${a - cc}`], ['x', x]]), { ans: $(`x = ${x}`) }]);
  };
  G.ineq = () => {
    const a = nz(-6, 6), x = nz(-8, 8), b = nz(-10, 10), c = a * x + b, rel = pick(['<', '>', '\\le', '\\ge']);
    const flip = { '<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le' }, r2 = a < 0 ? flip[rel] : rel;
    return MC(R`$${lin(a, b)} ${rel} ${c}$ tengsizlikni yeching`, $(`x ${r2} ${x}`), [W($(`x ${flip[r2]} ${x}`), a < 0 ? "Manfiy songa bo'lindi, lekin belgi teskari aylantirilmadi." : "Belgi keraksiz teskari aylantirildi. Faqat manfiy songa ko'paytirish yoki bo'lishda aylanadi."), W($(`x ${r2} ${-x}`), "Hadni boshqa tomonga o'tkazishda ishora xato qilindi."), W($(`x ${flip[r2]} ${-x}`), "Ham ishora, ham tengsizlik belgisi xato.")],
      [R`Tenglama kabi yechamiz. ${a < 0 ? R`**Manfiy songa bo'lganda belgi teskari aylanadi!**` : ''}`, { m: R`\begin{aligned} ${lin(a, b)} &${rel} ${c} && \big|\; ${b > 0 ? '-' + b : '+' + -b} \\ ${a === 1 ? '' : a === -1 ? '-' : a}x &${rel} ${c - b} && \big|\; :${P(a)}${a < 0 ? R`\ \text{(belgi o'zgaradi)}` : ''} \\ x &${r2} ${x} \end{aligned}` }],
      { vis: { t: 'numline', from: x - 5, to: x + 5, ray: [{ at: x, dir: r2 === '>' || r2 === '\\ge' ? 1 : -1, closed: r2 === '\\le' || r2 === '\\ge' }] } });
  };
  G.slope = () => {
    const m = nz(-4, 4), b = nz(-6, 6), k = pick([0, 1, 2]);
    if (k === 0) return MC(R`$y = ${lin(m, b)}$ to'g'ri chizig'ining qiyaligi (slope) qancha?`, $(m), [W($(b), "y o'qini kesish nuqtasi (b) qiyalik deb olindi. Qiyalik x oldidagi koeffitsiyent."), W($(-m), "Qiyalikning ishorasi xato olindi."), W($(fr(1, m)), "Qiyalik teskari son deb olindi.")], [R`$y = mx + b$ ko'rinishida $m$ — qiyalik, $b$ — $y$ o'qini kesish nuqtasi.`, R`Bu yerda $m = ${m}$.`]);
    if (k === 1) return MC(R`$y = ${lin(m, b)}$ to'g'ri chizig'i $y$ o'qini qaysi nuqtada kesadi?`, $(`(0,\\ ${b})`), [W($(`(${b},\\ 0)`), "Koordinatalar almashtirildi: y o'qida x = 0."), W($(`(0,\\ ${m})`), "Qiyalik kesish nuqtasi deb olindi."), W($(`(0,\\ ${-b})`), "b ning ishorasi xato olindi.")], [R`$y$ o'qida $x = 0$:`, { m: `y = ${m} \\cdot 0 ${sgn(b)} = ${b}` }, R`Nuqta: $(0,\ ${b})$.`], { vis: { t: 'graph', exprs: [`y=${m}x+${b}`.replace('+-', '-')], view: { x: 0, y: 0, s: 18 } } });
    const x = nz(-4, 4); return NUM(R`$y = ${lin(m, b)}$ bo'lsa, $x = ${x}$ da $y = ?$`, m * x + b, [{ m: `y = ${m} \\cdot ${P(x)} ${sgn(b)} = ${m * x} ${sgn(b)} = ${m * x + b}` }]);
  };
  G.twopt = () => {
    const x1 = nz(-5, 4), y1 = nz(-5, 5), m = nz(-3, 3), dx = ri(1, 4), x2 = x1 + dx, y2 = y1 + m * dx, b = y1 - m * x1, k = pick([0, 1]);
    if (k === 0) return NUM(R`$(${x1},\ ${y1})$ va $(${x2},\ ${y2})$ nuqtalardan o'tuvchi to'g'ri chiziqning qiyaligi?`, m, [R`Qiyalik formulasi:`, { m: R`m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{${y2} - ${P(y1)}}{${x2} - ${P(x1)}} = \frac{${y2 - y1}}{${dx}} = ${m}` }], { vis: { t: 'graph', exprs: [`(${x1},${y1}),(${x2},${y2})`, `y=${m}x+${b}`.replace('+-', '-')], view: { x: (x1 + x2) / 2, y: (y1 + y2) / 2, s: 18 } } });
    return MC(R`$(${x1},\ ${y1})$ va $(${x2},\ ${y2})$ nuqtalardan o'tuvchi to'g'ri chiziq tenglamasi`, $(`y = ${lin(m, b)}`), [W($(`y = ${lin(m, -b)}`), "b ni topishda ishora xatosi: b = y₁ − m·x₁."), W($(`y = ${lin(-m, b)}`), "Qiyalikda ayirish tartibi buzildi: surat va maxrajda bir xil tartibda ayiriladi."), W($(`y = ${lin(b, m)}`), "Qiyalik va kesish nuqtasi almashib ketdi.")], [{ m: R`m = \frac{${y2} - ${P(y1)}}{${x2} - ${P(x1)}} = \frac{${y2 - y1}}{${dx}} = ${m}` }, R`$b$ ni topish uchun $(${x1},\ ${y1})$ nuqtani $y = mx + b$ ga qo'yamiz:`, al([[`${y1}`, `${m} \\cdot ${P(x1)} + b`], [`b`, `${b}`]]), { ans: $(`y = ${lin(m, b)}`) }]);
  };
  G.sys = () => {
    const x = nz(-5, 6), y = nz(-5, 6); let a1 = nz(-3, 4), b1 = nz(-3, 4), a2 = nz(-3, 4), b2 = nz(-3, 4);
    while (a1 * b2 - a2 * b1 === 0) { a2 = nz(-3, 4); b2 = nz(-3, 4); }
    const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, eq = (a, b, c) => `${lin(a, 0)} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${c}`;
    return MC(R`Sistemani yeching: $\begin{cases} ${eq(a1, b1, c1)} \\ ${eq(a2, b2, c2)} \end{cases}$`, $(`(${x},\\ ${y})`), [W($(`(${y},\\ ${x})`), "x va y almashib ketdi. Juftlik doim (x, y) tartibida yoziladi."), W($(`(${-x},\\ ${y})`), "x ni topishda ishora xatosi. Javobni ikkala tenglamaga qo'yib tekshiring."), W($(`(${x},\\ ${-y})`), "y ni topishda ishora xatosi. Javobni ikkala tenglamaga qo'yib tekshiring.")],
      [R`Yechim — ikkala tenglamani ham qanoatlantiradigan $(x,\ y)$ juftlik. Grafikda ikki to'g'ri chiziq kesishgan nuqta.`, R`Tekshirish (javobni qo'yamiz):`, { m: R`\begin{aligned} ${a1} \cdot ${P(x)} + ${P(b1)} \cdot ${P(y)} &= ${c1} \\ ${a2} \cdot ${P(x)} + ${P(b2)} \cdot ${P(y)} &= ${c2} \end{aligned}` }, R`Kalkulyatorda ikkala tenglamani kiriting va kesishish nuqtasini bosing.`],
      { calcView: { x, y, s: 24 }, calc: [`y=(${c1}-(${a1})x)/(${b1})`, `y=(${c2}-(${a2})x)/(${b2})`] });
  };
  G.word = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const f = pick([5, 8, 10, 15, 20]), r = pick([2, 3, 4, 6]), n = ri(3, 15), t = f + r * n; return NUM(R`Taksi chaqirish $${f}$ ming so'm, har kilometr $${r}$ ming so'm. Yo'l haqi $${t}$ ming so'm bo'ldi. Necha km yurilgan?`, n, [R`Kilometrlar soni — $k$. Tenglama tuzamiz:`, al([[`${f} + ${r}k`, t, `-${f}`], [`${r}k`, t - f, `:${r}`], ['k', n]]), { ans: R`$${n}$ km` }]); }
    if (k === 1) { const w = ri(3, 12), l = w + ri(2, 8), p = 2 * (w + l); return NUM(R`To'g'ri to'rtburchakning bo'yi enidan $${l - w}$ sm uzun, perimetri $${p}$ sm. Eni necha sm?`, w, [R`Eni — $x$, bo'yi — $x + ${l - w}$. Perimetr $P = 2(a + b)$:`, al([[`2(x + x + ${l - w})`, p, ':2'], [`2x + ${l - w}`, p / 2, `-${l - w}`], ['2x', p / 2 - (l - w), ':2'], ['x', w]]), { ans: R`$${w}$ sm` }]); }
    const a = ri(8, 15), d = ri(20, 30); return NUM(R`Otaning yoshi o'g'lining yoshidan $${d}$ yosh katta, ikkalasining yoshlari yig'indisi $${2 * a + d}$. O'g'il necha yoshda?`, a, [R`O'g'il — $x$ yosh, ota — $x + ${d}$ yosh:`, al([[`x + x + ${d}`, 2 * a + d, `-${d}`], ['2x', 2 * a, ':2'], ['x', a]]), { ans: R`$${a}$ yosh` }]);
  };
  /* 2 — Advanced Math */
  G.factor = () => {
    const p = nz(-7, 7), q = nz(-7, 7), k = pick([0, 1]);
    const f = (v) => `(x ${sgn(v)})`;
    if (k === 0) return MC(R`$${f(p)}${f(q)}$ ni qavsdan oching`, $(quad(1, p + q, p * q)), [W($(quad(1, p * q, p + q)), "Yig'indi va ko'paytma o'rni almashdi: x oldida yig'indi, ozod hadda ko'paytma turadi."), W($(quad(1, p + q, -p * q)), "Ozod hadning ishorasi xato: ikki sonning ko'paytmasi ishoralar bilan olinadi."), W($(quad(1, -(p + q), p * q)), "O'rta hadning ishorasi xato.")], [R`Birinchi qavsning har bir hadini ikkinchisining har bir hadiga ko'paytiramiz:`, { m: R`${f(p)}${f(q)} = x^2 ${sgn(q)}x ${sgn(p)}x ${sgn(p * q)} = ${quad(1, p + q, p * q)}` }]);
    return MC(R`$${quad(1, p + q, p * q)}$ ni ko'paytuvchilarga ajrating`, $(`${f(p)}${f(q)}`), [[-p, -q, "Ikkala ishora teskari olindi. Qavslarni ochib tekshiring."], [p, -q, "Bitta ko'paytuvchining ishorasi xato."], [-p, q, "Bitta ko'paytuvchining ishorasi xato."], [p + q, 1, "Ko'paytuvchilar yig'indi va ko'paytma sharti bo'yicha tanlanmadi."], [p * q, 1, "Ozod had ko'paytuvchi sifatida olindi: ko'paytmasi va yig'indisi mos keladigan juftlik kerak."], [p + 1, q - 1, "Juftlik tanlashda xato: yig'indisi yoki ko'paytmasi mos emas."]].filter(([u, v]) => u && v && !((u === p && v === q) || (u === q && v === p))).map(([u, v, why]) => W($(`${f(u)}${f(v)}`), why)), [R`Ko'paytmasi $${p * q}$, yig'indisi $${p + q}$ bo'lgan ikki son izlaymiz: $${p}$ va $${q}$.`, { m: R`${P(p)} \cdot ${P(q)} = ${p * q}, \qquad ${P(p)} + ${P(q)} = ${p + q}` }, { ans: $(`${f(p)}${f(q)}`) }]);
  };
  G.quad = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const r1 = nz(-6, 6), r2 = nz(-6, 6), b = -(r1 + r2), c = r1 * r2, big = Math.max(r1, r2); return NUM(R`$${quad(1, b, c)} = 0$ tenglamaning katta ildizi?`, big, [R`Ko'paytuvchilarga ajratamiz:`, { m: R`(x ${sgn(-r1)})(x ${sgn(-r2)}) = 0` }, R`Ko'paytma nolga teng — ko'paytuvchilardan biri nol: $x = ${r1}$ yoki $x = ${r2}$.`, { ans: R`kattasi $${big}$` }], { vis: { t: 'graph', exprs: [`y=x^2${b ? (b > 0 ? '+' : '') + b + 'x' : ''}${c ? (c > 0 ? '+' : '') + c : ''}`], view: { x: (r1 + r2) / 2, y: 0, s: 16 } } }); }
    if (k === 1) { const h = nz(-5, 5), kk = nz(-6, 6), a = pick([1, -1, 2]); return MC(R`$y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${sgn(-h)})^2 ${sgn(kk)}$ parabolaning uchi (vertex)?`, $(`(${h},\\ ${kk})`), [W($(`(${-h},\\ ${kk})`), "Qavs ichidagi ishora o'zicha olindi. (x − h) da uchning x i +h bo'ladi."), W($(`(${h},\\ ${-kk})`), "Tashqaridagi son ishorasi o'zgartirildi. U o'zgarmaydi."), W($(`(${kk},\\ ${h})`), "x va y almashib ketdi.")], [R`$y = a(x - h)^2 + k$ ko'rinishida uch — $(h,\ k)$.`, R`Qavs ichida $x ${sgn(-h)}$, ya'ni $x - ${P(h)}$ — demak $h = ${h}$ (**belgi teskari**), $k = ${kk}$.`, { ans: $(`(${h},\\ ${kk})`) }], { vis: { t: 'graph', exprs: [`y=${a}(x-${h})^2+${kk}`.replace('--', '+').replace('+-', '-')], view: { x: h, y: kk, s: 16 } } }); }
    const a = pick([1, 2, 1]), b = ri(-8, 8), c = ri(-8, 8), D = b * b - 4 * a * c, A = D > 0 ? '2 ta' : D === 0 ? '1 ta' : "Haqiqiy yechimi yo'q";
    return MC(R`$${quad(a, b, c)} = 0$ tenglama nechta haqiqiy yechimga ega?`, A, ['2 ta', '1 ta', "Haqiqiy yechimi yo'q", "Cheksiz ko'p"].filter((v) => v !== A).map((v) => W(v, v === "Cheksiz ko'p" ? "Kvadrat tenglama cheksiz ko'p yechimga ega bo'lmaydi: ko'pi bilan 2 ta." : 'Diskriminant ishorasi xato aniqlandi: D > 0 — 2 ta, D = 0 — 1 ta, D < 0 — haqiqiy yechim yo\'q. b² doim musbat, −4ac ishorasiga ehtiyot bo\'ling.')), [R`Diskriminant: $D = b^2 - 4ac$.`, { m: R`D = ${P(b)}^2 - 4 \cdot ${a} \cdot ${P(c)} = ${b * b} ${sgn(-4 * a * c)} = ${D}` }, R`$D > 0$ — ikki yechim, $D = 0$ — bitta, $D < 0$ — haqiqiy yechim yo'q. Bu yerda $D ${D > 0 ? '>' : D === 0 ? '=' : '<'} 0$.`]);
  };
  G.func = () => {
    const k = pick([0, 1, 2]), a = nz(-4, 5), b = nz(-6, 6);
    if (k === 0) { const x = nz(-4, 4), c = ri(1, 3); return NUM(R`$f(x) = ${c === 1 ? '' : c}x^2 ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x$ bo'lsa, $f(${x}) = ?$`, c * x * x + a * x, [R`$x$ o'rniga $${P(x)}$ qo'yamiz:`, { m: R`f(${x}) = ${c === 1 ? '' : c + ' \\cdot '}${P(x)}^2 ${a < 0 ? '-' : '+'} ${Math.abs(a)} \cdot ${P(x)} = ${c * x * x} ${sgn(a * x)} = ${c * x * x + a * x}` }]); }
    if (k === 1) { const c = ri(2, 4), x = nz(-3, 3), g = c * x; return NUM(R`$f(x) = ${lin(a, b)}$, $g(x) = ${c}x$. $f(g(${x})) = ?$`, a * g + b, [R`Ichkaridan tashqariga: avval $g(${x})$, so'ng natijani $f$ ga qo'yamiz.`, { m: R`\begin{aligned} g(${x}) &= ${c} \cdot ${P(x)} = ${g} \\ f(${g}) &= ${a} \cdot ${P(g)} ${sgn(b)} = ${a * g + b} \end{aligned}` }]); }
    const xs = [0, 1, 2, 3]; return NUM(R`Jadvaldagi $f$ — chiziqli funksiya. $f(5) = ?$`, a * 5 + b, [R`$x$ bittaga oshganda $f(x)$ ${a > 0 ? `$${a}$ ga oshyapti` : `$${-a}$ ga kamayyapti`} — bu qiyalik $m = ${a}$. $f(0) = ${b}$, demak $f(x) = ${lin(a, b)}$.`, { m: R`f(5) = ${a} \cdot 5 ${sgn(b)} = ${5 * a + b}` }], { vis: { t: 'table', head: ['$x$', ...xs.map((v) => `$${v}$`)], rows: [['$f(x)$', ...xs.map((v) => `$${a * v + b}$`)]] } });
  };
  G.expo = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const P0 = pick([100, 200, 500, 1000]), r = pick([10, 20, 50]), t = ri(2, 3), v = P0 * (1 + r / 100) ** t; return NUM(R`Bakteriyalar soni har soatda $${r}\%$ ga oshadi. Boshida $${P0}$ ta. $${t}$ soatdan keyin nechta? (eng yaqin butun songa)`, Math.round(v), [R`Har soatda son $1 + \frac{${r}}{100} = ${dec(1 + r / 100)}$ ga ko'payadi:`, { m: R`${P0} \cdot (${dec(1 + r / 100)})^{${t}} = ${dec(v)} \approx ${Math.round(v)}` }]); }
    if (k === 1) { const r = pick([3, 5, 8, 12, 15]), up = pick([true, false]), f = up ? 1 + r / 100 : 1 - r / 100; return MC(R`$y = 500(${dec(f)})^{t}$. Bu funksiya qanday o'zgaradi?`, up ? R`Har yili $${r}\%$ o'sadi` : R`Har yili $${r}\%$ kamayadi`, [W(up ? R`Har yili $${r}\%$ kamayadi` : R`Har yili $${r}\%$ o'sadi`, "Asos 1 dan katta bo'lsa o'sish, kichik bo'lsa kamayish."), W(R`Har yili $${dec(f * 100)}\%$ o'sadi`, "Asos to'g'ridan foizga aylantirildi. O'zgarish foizi = |asos − 1| × 100."), W(R`Har yili $${r}$ taga o'sadi`, "Ko'rsatkichli o'zgarish chiziqli deb o'qildi: har yili bir xil son emas, bir xil foiz qo'shiladi.")], [R`Asos $${dec(f)}$ — ${up ? R`$1$ dan katta: **o'sish**` : R`$1$ dan kichik: **kamayish**`}.`, { m: up ? R`${dec(f)} - 1 = ${dec(f - 1)} = ${r}\%` : R`1 - ${dec(f)} = ${dec(1 - f)} = ${r}\%` }]); }
    const a = pick([2, 3]), n = ri(2, 4); return MC(R`Qaysi funksiya ko'rsatkichli (eksponensial)?`, $(`y = 3 \\cdot ${a}^{x}`), [W($(`y = 3x + ${a}`), "Bu chiziqli funksiya: x darajada emas."), W($(`y = ${a}x^2`), "Bu kvadrat funksiya: o'zgaruvchi asosda turibdi, darajada emas."), W($(`y = x^{${n}}`), "Bu darajali funksiya: daraja ko'rsatkichi o'zgarmas son.")], [R`Ko'rsatkichli funksiyada o'zgaruvchi **darajada** turadi: $y = a \cdot b^{x}$.`]);
  };
  G.rules = () => {
    const a = ri(2, 7), b = ri(2, 6), k = pick([0, 1, 2, 3]);
    if (k === 0) return MC(R`$x^{${a}} \cdot x^{${b}} = ?$`, $(`x^{${a + b}}`), [W($(`x^{${a * b}}`), "Ko'rsatkichlar ko'paytirildi. Ko'paytirishda ular qo'shiladi."), W($(`x^{${Math.abs(a - b) || 1}}`), "Ko'rsatkichlar ayirildi. Bu bo'lishdagi qoida."), W($(`2x^{${a + b}}`), "Ikkita x ko'paytmasi 2x deb olindi.")], [R`Asoslari bir xil darajalar ko'paytirilsa, ko'rsatkichlar **qo'shiladi**:`, { m: R`x^{${a}} \cdot x^{${b}} = x^{${a} + ${b}} = x^{${a + b}}` }]);
    if (k === 1) return MC(R`$(x^{${a}})^{${b}} = ?$`, $(`x^{${a * b}}`), [W($(`x^{${a + b}}`), "Ko'rsatkichlar qo'shildi. Darajani darajaga oshirganda ular ko'paytiriladi."), W($(`x^{${a}${b}}`), "Ko'rsatkichlar yonma-yon yozib qo'yildi."), W($(`${b}x^{${a}}`), "Daraja koeffitsiyentga aylantirildi.")], [R`Darajani darajaga oshirganda ko'rsatkichlar **ko'paytiriladi**:`, { m: R`(x^{${a}})^{${b}} = x^{${a} \cdot ${b}} = x^{${a * b}}` }]);
    if (k === 2) { const c = a + b; return MC(R`$\dfrac{x^{${c}}}{x^{${b}}} = ?$`, $(`x^{${a}}`), [W($(`x^{${c + b}}`), "Ko'rsatkichlar qo'shildi. Bo'lishda ular ayiriladi."), W($(`x^{${c * b}}`), "Ko'rsatkichlar ko'paytirildi. Bo'lishda ular ayiriladi."), W($(`x^{${a + 1}}`), "Ayirishda xato.")], [R`Bo'lishda ko'rsatkichlar **ayiriladi**:`, { m: R`\frac{x^{${c}}}{x^{${b}}} = x^{${c} - ${b}} = x^{${a}}` }]); }
    const [nn, root] = pick([[8, 3], [27, 3], [16, 4], [4, 2], [9, 2]]), m = pick([1, 2]), base = Math.round(Math.pow(nn, 1 / root)), v = base ** m;
    return NUM(R`$${nn}^{\frac{${m}}{${root}}} = ?$`, v, [R`Kasr ko'rsatkich: maxraj — ildiz, surat — daraja.`, { m: R`${nn}^{\frac{${m}}{${root}}} = \left(${root === 2 ? '' : `\\sqrt[${root}]{${nn}}`}${root === 2 ? `\\sqrt{${nn}}` : ''}\right)^{${m}} = ${base}^{${m}} = ${v}` }]);
  };
  /* 3 — Ma'lumotlar tahlili */
  G.ratio = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const a = ri(2, 9), b = ri(2, 9), m = ri(2, 6); return NUM(R`$\dfrac{${a}}{${b}} = \dfrac{x}{${b * m}}$. $x = ?$`, a * m, [R`Proporsiyaning asosiy xossasi — **ko'ndalang ko'paytirish**:`, al([[`${b}x`, `${a} \\cdot ${b * m}`, `:${b}`], ['x', `${a * m}`]]), { ans: $(`x = ${a * m}`) }]); }
    if (k === 1) { const v = pick([40, 50, 60, 72, 90]), t = pick([2, 3, 1.5]); return NUM(R`Mashina soatiga $${v}$ km tezlikda $${t}$ soat yurdi. Necha km yo'l bosdi?`, v * t, [R`Masofa = tezlik $\times$ vaqt:`, { m: R`s = v \cdot t = ${v} \cdot ${t} = ${v * t}\ \text{km}` }]); }
    const km = ri(2, 9) + pick([0, 0.5]); return NUM(R`$${km}$ km necha metr?`, km * 1000, [R`$1$ km $= 1000$ m:`, { m: R`${km} \cdot 1000 = ${km * 1000}\ \text{m}` }]);
  };
  G.pchg = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const p = pick([100, 200, 400, 250, 80]) * 1000, r = pick([10, 20, 25, 30]), up = pick([true, false]), v = p * (1 + (up ? r : -r) / 100); return NUM(R`Narx $${p}$ so'm edi, $${r}\%$ ${up ? 'oshdi' : 'chegirma qilindi'}. Yangi narx (so'm)?`, v, [R`${up ? 'Oshgan' : 'Kamaygan'} narx — eski narxning $${100 + (up ? r : -r)}\%$ i:`, { m: R`${p} \cdot ${dec(1 + (up ? r : -r) / 100)} = ${v}` }]); }
    if (k === 1) { const a = pick([40, 50, 80, 120, 200]), r = pick([10, 25, 50, 20]), b = a * (1 + r / 100); return NUM(R`Qiymat $${a}$ dan $${b}$ ga oshdi. Necha foizga oshdi?`, r, [R`Foiz o'zgarish $=\dfrac{\text{yangi} - \text{eski}}{\text{eski}} \cdot 100\%$:`, { m: R`\frac{${b} - ${a}}{${a}} \cdot 100\% = \frac{${b - a}}{${a}} \cdot 100\% = ${r}\%` }]); }
    const r = pick([10, 20, 50]); return MC(R`Narx avval $${r}\%$ oshdi, keyin $${r}\%$ kamaydi. Umumiy natija?`, R`$${dec(r * r / 100, 1)}\%$ kamaydi`, [W("O'zgarmadi", "Foizlar bir-birini yo'q qiladi deb o'ylandi. Ikkinchi foiz yangi, kattaroq qiymatdan olinadi."), W(R`$${dec(r * r / 100, 1)}\%$ oshdi`, "Yo'nalish xato: natija boshlang'ich qiymatdan kichik."), W(R`$${2 * r}\%$ kamaydi`, "Foizlar oddiy qo'shildi. Ketma-ket foizlar ko'paytiriladi.")], [R`Narxni $100$ deb olamiz:`, { m: R`100 \cdot ${dec(1 + r / 100)} \cdot ${dec(1 - r / 100)} = ${dec((100 + r) * (1 - r / 100), 2)}` }, R`$100$ dan $${dec(r * r / 100, 1)}$ kam. Foizlar har xil asosdan olingani uchun bir-birini yo'qotmaydi.`]);
  };
  G.stats = () => {
    const n = pick([5, 7, 6]), xs = Array.from({ length: n }, () => ri(12, 96)), k = pick([0, 1, 2]);
    if (k === 0) { const sum0 = xs.reduce((a, b) => a + b, 0); xs[0] += n * Math.ceil(sum0 / n) - sum0; const s2 = xs.reduce((a, b) => a + b, 0); return NUM(R`Sonlar: $${xs.join(',\\ ')}$. O'rtacha qiymat (mean)?`, s2 / n, [R`Avval yig'indini **ustun usulida** topamiz:`, { col: { t: 'add', a: xs } }, R`Keyin yig'indini sonlar soniga ($${n}$ ga) **burchak usulida** bo'lamiz:`, { col: { t: 'div', a: s2, b: n } }, { m: R`\bar{x} = \frac{${s2}}{${n}} = ${s2 / n}` }]); }
    const s = [...xs].sort((a, b) => a - b);
    if (k === 1) { const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return NUM(R`Sonlar: $${xs.join(',\\ ')}$. Mediana?`, med, [R`Avval o'sish tartibida yozamiz: $${s.join(',\\ ')}$.`, n % 2 ? R`Toq sonda — o'rtadagisi ($${(n + 1) / 2}$-o'rindagi): $${med}$.` : R`Juft sonda — o'rtadagi ikkitasining o'rtachasi:`, ...(n % 2 ? [] : [{ m: R`\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${med}` }])]); }
    return NUM(R`Sonlar: $${xs.join(',\\ ')}$. Oraliq (range)?`, s[n - 1] - s[0], [R`Oraliq $=$ eng katta $-$ eng kichik:`, { m: `${s[n - 1]} - ${s[0]} = ${s[n - 1] - s[0]}` }]);
  };
  G.prob = () => {
    const k = pick([0, 1]);
    if (k === 0) { const r = ri(2, 8), b = ri(2, 8), g = ri(1, 6), t = r + b + g; return NUM(R`Xaltada $${r}$ ta qizil, $${b}$ ta ko'k va $${g}$ ta yashil shar bor. Tasodifan olingan shar ko'k bo'lish ehtimoli?`, b / t, [R`Ehtimollik $=\dfrac{\text{qulay holatlar}}{\text{barcha holatlar}}$:`, { m: R`P(\text{ko'k}) = \frac{${b}}{${r} + ${b} + ${g}} = \frac{${b}}{${t}}` + (gcd(b, t) > 1 ? ` = ${fr(b, t)}` : '') }], { ansTex: fr(b, t) }); }
    const a = ri(10, 30), b = ri(10, 30), c = ri(10, 30), d = ri(10, 30);
    return NUM(R`Jadvaldan: tasodifan tanlangan o'quvchi **qiz bo'lsa**, uning sport bilan shug'ullanish ehtimoli?`, c / (c + d), [R`Shart "qiz bo'lsa" — faqat qizlar qatoriga qaraymiz, maxraj — qizlar soni:`, { m: R`P = \frac{${c}}{${c + d}}` + (gcd(c, c + d) > 1 ? ` = ${fr(c, c + d)}` : '') }], { ansTex: fr(c, c + d), vis: { t: 'table', head: ['', 'Sport', 'Sportsiz', 'Jami'], rows: [["O'g'il", a, b, a + b], ['Qiz', c, d, c + d], ['Jami', a + c, b + d, a + b + c + d]] } });
  };
  G.data = () => {
    const k = pick([0, 1]);
    if (k === 0) { const l = ['Du', 'Se', 'Ch', 'Pa', 'Ju'], v = l.map(() => ri(2, 12) * 5), i = ri(0, 4); let j = ri(0, 4); while (j === i) j = ri(0, 4); return NUM(R`Diagrammada kunlik sotuvlar. ${l[i]} va ${l[j]} kunlari sotuvlar farqi (musbat son)?`, Math.abs(v[i] - v[j]), [R`Diagrammadan: ${l[i]} — $${v[i]}$, ${l[j]} — $${v[j]}$.`, { m: R`|${v[i]} - ${v[j]}| = ${Math.abs(v[i] - v[j])}` }], { vis: { t: 'bars', l, v } }); }
    const m = pick([2, 3, 1.5, 0.5]), b = ri(5, 20), x = ri(10, 30); return NUM(R`Eng mos to'g'ri chiziq (line of best fit): $y = ${m}x + ${b}$. $x = ${x}$ da bashorat qilingan $y$?`, m * x + b, [{ m: R`y = ${m} \cdot ${x} + ${b} = ${dec(m * x)} + ${b} = ${dec(m * x + b)}` }], { vis: { t: 'graph', exprs: [`y=${m}x+${b}`], view: { x, y: m * x + b, s: 4 } } });
  };
  /* 4 — Geometriya va trigonometriya */
  G.ang = () => {
    const k = pick([0, 1, 2, 3]), a = ri(25, 155);
    if (k === 0) return NUM(R`Ikki qo'shni burchak to'g'ri chiziq hosil qiladi. Biri $${a}^\circ$. Ikkinchisi necha gradus?`, 180 - a, [R`Qo'shni burchaklar yig'indisi $180^\circ$:`, { m: R`180^\circ - ${a}^\circ = ${180 - a}^\circ` }]);
    if (k === 1) { const b = ri(30, 100), c = ri(20, 150 - b); return NUM(R`Uchburchakning ikki burchagi $${b}^\circ$ va $${c}^\circ$. Uchinchisi?`, 180 - b - c, [R`Uchburchak burchaklari yig'indisi $180^\circ$:`, { m: R`180^\circ - ${b}^\circ - ${c}^\circ = ${180 - b - c}^\circ` }]); }
    if (k === 2) return NUM(R`$\ell_1 \parallel \ell_2$. Rasmdagi $x$ burchak necha gradus?`, a, [R`Parallel chiziqlarni kesuvchi kesganda **mos burchaklar** teng: $x = ${a}^\circ$.`], { vis: { t: 'angles', labels: [[1, 'tr', a + '°'], [2, 'tr', 'x', C.blue]] } });
    return NUM(R`$\ell_1 \parallel \ell_2$. Rasmdagi $x$ burchak necha gradus?`, 180 - a, [R`$x$ va $${a}^\circ$ — bir tomonli ichki burchaklar, yig'indisi $180^\circ$:`, { m: R`x = 180^\circ - ${a}^\circ = ${180 - a}^\circ` }], { vis: { t: 'angles', labels: [[1, 'br', a + '°'], [2, 'tr', 'x', C.blue]] } });
  };
  G.pyth = () => {
    const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]), k = pick([0, 1, 2]);
    if (k === 0) return NUM(R`To'g'ri burchakli uchburchak katetlari $${p}$ va $${q}$. Gipotenuza?`, r, [R`Pifagor teoremasi: $a^2 + b^2 = c^2$.`, al([['c^2', `${p}^2 + ${q}^2`], ['', `${p * p} + ${q * q} = ${r * r}`], ['c', R`\sqrt{${r * r}} = ${r}`]])], { vis: { t: 'tri', a: String(q), b: String(p), c: 'c', w: 240, h: 240 * p / q } });
    if (k === 1) return NUM(R`Gipotenuza $${r}$, bir kateti $${p}$. Ikkinchi kateti?`, q, [R`$a^2 + b^2 = c^2$ dan $b^2 = c^2 - a^2$:`, al([['b^2', `${r}^2 - ${p}^2`], ['', `${r * r} - ${p * p} = ${q * q}`], ['b', R`\sqrt{${q * q}} = ${q}`]])], { vis: { t: 'tri', a: 'b', b: String(p), c: String(r), w: 240, h: 240 * p / q } });
    const s = ri(2, 9); return MC(R`$45^\circ$-$45^\circ$-$90^\circ$ uchburchakning kateti $${s}$. Gipotenuza?`, $(`${s}\\sqrt{2}`), [W($(`${2 * s}`), "Gipotenuza katetning ikki barobari deb olindi: bu 30-60-90 uchburchakdagi qisqa katetga tegishli."), W($(`${s}\\sqrt{3}`), "30-60-90 uchburchak nisbati olindi. 45-45-90 da nisbat 1 : 1 : √2."), W($(`${s * s}`), "Kvadratga oshirib, ildiz chiqarish unutildi.")], [R`Bu uchburchakda tomonlar nisbati $1 : 1 : \sqrt{2}$:`, { m: R`c = ${s} \cdot \sqrt{2} = ${s}\sqrt{2}` }]);
  };
  G.area = () => {
    const k = pick([0, 1, 2, 3]);
    if (k === 0) { const b = ri(4, 14), h = ri(3, 12); return NUM(R`Uchburchak asosi $${b}$, balandligi $${h}$. Yuzasi?`, b * h / 2, [{ m: R`S = \frac{a \cdot h}{2} = \frac{${b} \cdot ${h}}{2} = \frac{${b * h}}{2} = ${b * h / 2}` }]); }
    if (k === 1) { const r = ri(2, 9); return MC(R`Radiusi $${r}$ bo'lgan doiraning yuzasi?`, $(`${r * r}\\pi`), [W($(`${2 * r}\\pi`), "Aylana uzunligi formulasi (2πr) olindi. Yuza — πr²."), W($(`${r}\\pi`), "Radius kvadratga oshirilmadi."), W($(`${2 * r * r}\\pi`), "Ortiqcha 2 ko'paytuvchi: yuza πr².")], [{ m: R`S = \pi r^2 = \pi \cdot ${r}^2 = ${r * r}\pi` }, R`Diqqat: $2\pi r$ — aylana uzunligi, yuza emas.`], { vis: { t: 'circle', r: 'r = ' + r } }); }
    if (k === 2) { const l = ri(2, 9), w = ri(2, 8), h = ri(2, 7); return NUM(R`To'g'ri burchakli parallelepiped o'lchamlari $${l} \times ${w} \times ${h}$. Hajmi?`, l * w * h, [{ m: R`V = a \cdot b \cdot c = ${l} \cdot ${w} \cdot ${h} = ${l * w * h}` }], { vis: { t: 'box', l: String(l), w: String(w), h: String(h) } }); }
    const r = ri(2, 6), h = ri(3, 10); return MC(R`Silindr radiusi $${r}$, balandligi $${h}$. Hajmi?`, $(`${r * r * h}\\pi`), [W($(`${2 * r * h}\\pi`), "Yon sirt yuzasi (2πrh) olindi. Hajm — πr²h."), W($(`${r * h}\\pi`), "Radius kvadratga oshirilmadi."), W($(`${r * r * h}`), "π tushib qoldi.")], [R`Silindr hajmi — asos yuzasi $\times$ balandlik:`, { m: R`V = \pi r^2 h = \pi \cdot ${r * r} \cdot ${h} = ${r * r * h}\pi` }]);
  };
  G.circle = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const h = nz(-6, 6), kk = nz(-6, 6), r = ri(2, 7); return MC(R`$(x ${sgn(-h)})^2 + (y ${sgn(-kk)})^2 = ${r * r}$ aylananing markazi va radiusi?`, R`markaz $(${h},\ ${kk})$, $r = ${r}$`, [W(R`markaz $(${-h},\ ${-kk})$, $r = ${r}$`, "Qavs ichidagi ishoralar o'zicha olindi. (x − h)² da markazning x i +h."), W(R`markaz $(${h},\ ${kk})$, $r = ${r * r}$`, "O'ng tomondagi son radius deb olindi. U r², radius — uning ildizi."), W(R`markaz $(${kk},\ ${h})$, $r = ${r}$`, "x va y almashib ketdi.")], [R`Aylana tenglamasi: $(x - h)^2 + (y - k)^2 = r^2$, markaz $(h,\ k)$.`, R`Qavs ichidagi belgilar teskari olinadi: $h = ${h}$, $k = ${kk}$. $r^2 = ${r * r}$, demak $r = ${r}$.`], { vis: { t: 'graph', exprs: [`(x-${h})^2+(y-${kk})^2=${r * r}`.replace(/--/g, '+'), `(${h},${kk})`], view: { x: h, y: kk, s: 14 } } }); }
    if (k === 1) { const r = ri(2, 10); return MC(R`Radiusi $${r}$ bo'lgan aylana uzunligi?`, $(`${2 * r}\\pi`), [W($(`${r * r}\\pi`), "Doira yuzasi formulasi (πr²) olindi. Aylana uzunligi — 2πr."), W($(`${r}\\pi`), "2 ko'paytuvchi tushib qoldi."), W($(`${4 * r}\\pi`), "Diametr radius o'rniga qo'yildi.")], [{ m: R`C = 2\pi r = 2 \cdot \pi \cdot ${r} = ${2 * r}\pi` }]); }
    const r = pick([6, 9, 12, 18]), a = pick([60, 90, 120, 30]);
    const pf = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? (n === 1 ? R`\pi` : `${n}\\pi`) : `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`; };
    return MC(R`Radiusi $${r}$ bo'lgan aylanada $${a}^\circ$ markaziy burchakka mos yoy uzunligi?`, $(pf(2 * r * a, 360)), [W($(pf(r * r * a, 360)), "Sektor yuzasi topildi. Yoy uzunligi 2πr asosida hisoblanadi."), W($(pf(2 * r, 1)), "Butun aylana uzunligi olindi, burchak ulushi hisobga olinmadi."), W($(pf(r * a, 360)), "2 ko'paytuvchi tushib qoldi.")], [R`Yoy — butun aylananing $\frac{${a}}{360}$ qismi:`, { m: R`l = 2\pi r \cdot \frac{${a}}{360} = ${2 * r}\pi \cdot \frac{${a}}{360} = ${pf(2 * r * a, 360)}` }], { vis: { t: 'circle', arc: a, r: 'r = ' + r } });
  };
  G.trig = () => {
    const [o, a, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), fn = pick(['sin', 'cos', 'tan']), k = pick([0, 1]);
    if (k === 0) { const v = fn === 'sin' ? [o, h] : fn === 'cos' ? [a, h] : [o, a]; const name = { sin: R`\frac{\text{qarshi}}{\text{gipotenuza}}`, cos: R`\frac{\text{yondosh}}{\text{gipotenuza}}`, tan: R`\frac{\text{qarshi}}{\text{yondosh}}` }[fn]; return MC(R`Rasmdagi uchburchakda $${'\\' + fn} A = ?$`, $(`\\frac{${v[0]}}{${v[1]}}`), [W($(`\\frac{${v[1]}}{${v[0]}}`), "Nisbat ag'darib yozildi: surat va maxraj almashdi."), W($(fn === 'sin' ? `\\frac{${a}}{${h}}` : fn === 'cos' ? `\\frac{${o}}{${h}}` : `\\frac{${a}}{${o}}`), "Qarshi va yondosh katet almashib ketdi. SOH-CAH-TOA: sin = qarshi/gip., cos = yondosh/gip., tan = qarshi/yondosh."), W($(fn === 'tan' ? `\\frac{${o}}{${h}}` : `\\frac{${o}}{${a}}`), "Boshqa trigonometrik nisbat olindi. SOH-CAH-TOA ni eslang.")], [R`SOH-CAH-TOA. $A$ burchakka qarshi katet $${o}$, yondosh katet $${a}$, gipotenuza $${h}$.`, { m: R`${'\\' + fn} A = ${name} = \frac{${v[0]}}{${v[1]}}` }], { vis: { t: 'tri', a: String(a), b: String(o), c: String(h), ang: 'A', w: 250, h: 250 * o / a } }); }
    const x = ri(10, 80); return NUM(R`$\sin ${x}^\circ = \cos k^\circ$ bo'lsa, $k = ?$ ($0 < k < 90$)`, 90 - x, [R`O'tkir burchaklar yig'indisi $90^\circ$, shuning uchun $\sin x = \cos(90^\circ - x)$:`, { m: R`k = 90 - ${x} = ${90 - x}` }]);
  };

  /* ───────── darslar ───────── */
  const L = [];
  const add = (u, id, t, en, cards, worked, gens, calc, cv) => L.push({ u, id, t, en, cards, worked, gens, calc, cv });
  // 0. Noldan asoslar
  add(0, 'col', "Yozma hisoblash: ustun va burchak usuli", 'Written arithmetic', [
    { h: "Ustun usulida qo'shish", p: R`Sonlar **xonalari bo'yicha** bir-birining ostiga yoziladi: birlar birlar ostida, o'nlar o'nlar ostida. Qo'shish birlardan boshlanadi; yig'indi $10$ dan oshsa, o'nligi keyingi xona ustiga kichik raqam bilan yoziladi.`, v: { t: 'col', c: { t: 'add', a: [4786, 2539] } } },
    { h: 'Ustun usulida ayirish', p: R`Tepadagi raqam kichik bo'lsa, chapdagi xonadan bitta o'nlik **qarz olinadi**: u xona ustiga nuqta qo'yiladi va u $1$ ga kamaygan hisoblanadi.`, v: { t: 'col', c: { t: 'sub', a: 6024, b: 2758 } } },
    { h: "Ustun usulida ko'paytirish", p: R`Ko'paytuvchi raqamma-raqam olinadi. Har bir oraliq natija **bitta katak chapga surib** yoziladi (chunki u o'nliklar, yuzliklar), so'ng ular qo'shiladi.`, v: { t: 'col', c: { t: 'mul', a: 346, b: 27 } } },
    { h: "Burchak usulida bo'lish", p: R`Bo'linuvchi chapda, bo'luvchi o'ngda burchak ichida, bo'linma esa burchak ostida. Har qadam: **ol — bo'l — ko'paytir — ayir — tushir**. Qoldiq $0$ bo'lmasa, vergul qo'yib nol qo'shib davom etamiz.`, v: { t: 'cols', c: [{ t: 'div', a: 756, b: 4, cap: R`$756 : 4 = 189$` }, { t: 'div', a: 3, b: 8, dec: 3, cap: R`$3 : 8 = 0.375$` }] } }],
    { q: R`$9432 : 6$ ni burchak usulida bo'ling`, steps: [{ col: { t: 'div', a: 9432, b: 6 } }, R`$9 : 6 = 1$, qoldiq $3$; $34 : 6 = 5$, qoldiq $4$; $43 : 6 = 7$, qoldiq $1$; $12 : 6 = 2$.`, { ans: R`$1572$` }] }, ['col']);
  add(0, 'ops', 'Amallar tartibi', 'Order of operations', [
    { h: 'Qaysi amal birinchi?', p: R`Bir misolda bir nechta amal bo'lsa, ular ma'lum tartibda bajariladi: **qavslar → darajalar → ko'paytirish va bo'lish → qo'shish va ayirish**.`, v: { t: 'tex', f: R`(\;)\ \longrightarrow\ x^{n}\ \longrightarrow\ \times\ :\ \longrightarrow\ +\ -` } },
    { h: "Bir pog'onadagi amallar", p: R`Ko'paytirish va bo'lish bir pog'onada — ular chapdan o'ngga bajariladi. Masalan: $12 : 3 \cdot 2 = 4 \cdot 2 = 8$ (bu $12 : 6 = 2$ emas).` },
    { h: 'Misol', p: R`$3 + 4 \cdot 2$ da avval $4 \cdot 2 = 8$, keyin $3 + 8 = 11$. Agar $(3 + 4) \cdot 2$ bo'lsa — qavs birinchi: $7 \cdot 2 = 14$.` }],
    { q: R`$20 - 2 \cdot (3 + 1)^2 = ?$`, steps: [{ m: R`\begin{aligned} 20 - 2 \cdot (3 + 1)^2 &= 20 - 2 \cdot 4^2 && \big|\; \text{qavs} \\ &= 20 - 2 \cdot 16 && \big|\; \text{daraja} \\ &= 20 - 32 && \big|\; \text{ko'paytirish} \\ &= -12 \end{aligned}` }] }, ['ops'], ['20-2*(3+1)^2']);
  add(0, 'neg', 'Manfiy sonlar', 'Negative numbers', [
    { h: "Son o'qi", p: R`Noldan o'ngda musbat, chapda manfiy sonlar. $-3$ son o'qida $0$ dan $3$ qadam chapda turadi. Qo'shish — o'ngga yurish, ayirish — chapga yurish.`, v: { t: 'numline', from: -6, to: 6, marks: [{ v: -3, label: '-3' }, { v: 2, label: '2', col: '#12A26A' }] } },
    { h: 'Manfiy sonni ayirish', p: R`Manfiy sonni ayirish — musbat sonni qo'shish: $5 - (-2) = 5 + 2 = 7$.` },
    { h: "Ko'paytirish va bo'lishda ishoralar", p: R`Ishoralar bir xil bo'lsa — natija musbat, har xil bo'lsa — manfiy.`, v: { t: 'tex', f: R`(+)\cdot(+) = +\qquad (-)\cdot(-) = +\qquad (+)\cdot(-) = -\qquad (-)\cdot(+) = -` } }],
    { q: R`$-4 + 9 = ?$`, steps: [R`Son o'qida $-4$ dan boshlab $9$ qadam o'ngga yuramiz.`, { m: '-4 + 9 = 5' }] }, ['neg']);
  add(0, 'frac', 'Kasrlar', 'Fractions', [
    { h: 'Kasr nima?', p: R`Kasr — butunning qismi. $\frac{3}{4}$ da **maxraj** ($4$) butun nechta teng bo'lakka bo'linganini, **surat** ($3$) nechtasi olinganini bildiradi.`, v: { t: 'frac', rows: [{ n: 3, d: 4 }] } },
    { h: "Qo'shish va ayirish", p: R`Maxrajlar bir xil bo'lishi kerak. Bo'lmasa, umumiy maxrajga keltiramiz:`, v: { t: 'tex', f: R`\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}` } },
    { h: "Ko'paytirish va bo'lish", p: R`Ko'paytirish: surat suratga, maxraj maxrajga. Bo'lish — ikkinchi kasrni ag'darib ko'paytirish:`, v: { t: 'tex', f: R`\frac{2}{3} : \frac{4}{5} = \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}` } }],
    { q: R`$\frac{2}{3} + \frac{1}{4} = ?$`, steps: [R`Umumiy maxraj: $12$.`, { m: R`\frac{2}{3} + \frac{1}{4} = \frac{8}{12} + \frac{3}{12} = \frac{11}{12}` }] }, ['frac']);
  add(0, 'pct', "O'nli kasrlar va foizlar", 'Decimals and percents', [
    { h: 'Foiz — yuzdan bir qism', p: R`$\%$ belgisi "yuzdan" degani: $25\% = \frac{25}{100} = 0.25$. Quyidagi $100$ katakdan $25$ tasi bo'yalgan.`, v: { t: 'grid', cols: 10, rows: 10, fill: 25 } },
    { h: 'Sonning foizini topish', p: R`Son foizning o'nli kasriga ko'paytiriladi: $80$ ning $15\%$ i $= 80 \cdot 0.15 = 12$.` },
    { h: "Kasrdan o'nli kasr va foizga", p: R`Surat maxrajga **burchak usulida** bo'linadi: $\frac{3}{8} = 0.375 = 37.5\%$.`, v: { t: 'col', c: { t: 'div', a: 3, b: 8, dec: 3 } } }],
    { q: R`$240$ ning $35\%$ i?`, steps: [{ m: R`240 \cdot \frac{35}{100} = \frac{8400}{100} = 84` }] }, ['pct']);
  add(0, 'pow', 'Darajalar va ildizlar', 'Exponents and roots', [
    { h: 'Daraja', p: R`$a^{n}$ — $a$ ni o'ziga $n$ marta ko'paytirish. $a$ — asos, $n$ — ko'rsatkich.`, v: { t: 'tex', f: R`2^{4} = 2 \cdot 2 \cdot 2 \cdot 2 = 16` } },
    { h: 'Kvadrat ildiz', p: R`$\sqrt{a}$ — o'ziga ko'paytirilsa $a$ chiqadigan musbat son: $\sqrt{49} = 7$. Soddalashtirish: ildiz ostidan to'liq kvadrat ajratiladi.`, v: { t: 'tex', f: R`\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}` } },
    { h: 'Maxsus holatlar', p: R`$a^{0} = 1$ $(a \ne 0)$. Manfiy daraja — teskari son: $a^{-n} = \frac{1}{a^{n}}$, masalan $2^{-3} = \frac{1}{8}$.` }],
    { q: R`$\sqrt{72}$ ni soddalashtiring`, steps: [R`$72$ ichidagi eng katta to'liq kvadrat — $36$:`, { m: R`\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}` }] }, ['pow'], ['sqrt(72)', '6sqrt(2)']);
  add(0, 'expr', "O'zgaruvchilar va ifodalar", 'Variables and expressions', [
    { h: "O'zgaruvchi", p: R`Harf ($x$, $y$, $n$) — noma'lum yoki o'zgaruvchan son. $3x$ — "$3$ marta $x$". $x = 4$ bo'lsa, $3x = 12$.` },
    { h: "O'xshash hadlar", p: R`Bir xil harfli hadlar qo'shiladi: $5x + 2x = 7x$. Har xil hadlar qo'shilmaydi: $5x + 2$ — shu holicha qoladi ($7x$ emas!).` },
    { h: 'Qavsni ochish', p: R`Qavs oldidagi son ichidagi **har bir** hadga ko'paytiriladi. Ko'p uchraydigan xato — faqat birinchi hadni ko'paytirish.`, v: { t: 'tex', f: R`3(x + 4) = 3 \cdot x + 3 \cdot 4 = 3x + 12` } }],
    { q: R`$2(3x - 1) + 4x$ ni soddalashtiring`, steps: [{ m: R`2(3x - 1) + 4x = 6x - 2 + 4x = 10x - 2` }] }, ['expr']);
  // 1. Algebra
  add(1, 'lin1', 'Chiziqli tenglamalar', 'Linear equations', [
    { h: 'Tenglama — tarozi', p: R`Tenglikning ikki tomoni — tarozining ikki pallasi. Ikkala tomonga **bir xil** amal bajarilsa, muvozanat buzilmaydi. Maqsad — $x$ ni yolg'iz qoldirish.` },
    { h: 'Yozish tartibi', p: R`Maktabdagidek har qadam yangi qatorga yoziladi, bajarilgan amal o'ng tomonda $\big|$ belgisidan keyin ko'rsatiladi:`, v: { t: 'tex', f: R`\begin{aligned} 3x + 5 &= 20 && \big|\; -5 \\ 3x &= 15 && \big|\; :3 \\ x &= 5 \end{aligned}` } },
    { h: 'Kalkulyatorda', p: R`Ikki tomonni ikki chiziq qilib chizish mumkin: $y = 3x + 5$ va $y = 20$. Kesishish nuqtasining $x$ koordinatasi — javob.`, v: { t: 'graph', exprs: ['y=3x+5', 'y=20'], view: { x: 4, y: 12, s: 12 } } }],
    { q: R`$5x - 7 = 2x + 8$`, steps: [{ m: R`\begin{aligned} 5x - 7 &= 2x + 8 && \big|\; -2x \\ 3x - 7 &= 8 && \big|\; +7 \\ 3x &= 15 && \big|\; :3 \\ x &= 5 \end{aligned}` }, R`Tekshirish: $5 \cdot 5 - 7 = 18$ va $2 \cdot 5 + 8 = 18$.`] }, ['lin1'], ['y=5x-7', 'y=2x+8'], { x: 5, y: 14, s: 12 });
  add(1, 'ineq', 'Chiziqli tengsizliklar', 'Linear inequalities', [
    { h: 'Tengsizlik belgilari', p: R`$<$ kichik, $>$ katta, $\le$ kichik yoki teng, $\ge$ katta yoki teng. Javob — sonlar oralig'i: $x > 3$ — $3$ dan katta barcha sonlar.`, v: { t: 'numline', from: -1, to: 8, ray: [{ at: 3, dir: 1, closed: false }] } },
    { h: 'Yagona farq', p: R`Tengsizlik tenglama kabi yechiladi. Bitta qoida bor: **manfiy songa ko'paytirilsa yoki bo'linsa, belgi teskari aylanadi**.`, v: { t: 'tex', f: R`\begin{aligned} -2x &< 6 && \big|\; :(-2) \\ x &> -3 \end{aligned}` } },
    { h: "Son o'qida", p: R`Bo'sh doira — son kirmaydi ($<$, $>$). To'la doira — son kiradi ($\le$, $\ge$).`, v: { t: 'numline', from: -6, to: 3, ray: [{ at: -3, dir: 1, closed: true }] } }],
    { q: R`$4 - 3x \le 13$`, steps: [{ m: R`\begin{aligned} 4 - 3x &\le 13 && \big|\; -4 \\ -3x &\le 9 && \big|\; :(-3)\ \text{(belgi o'zgaradi)} \\ x &\ge -3 \end{aligned}` }] }, ['ineq'], ['y<=4-3x']);
  add(1, 'slope', 'Chiziqli funksiya: y = mx + b', 'Slope-intercept form', [
    { h: 'Ikki son — butun chiziq', p: R`$y = mx + b$ da $m$ — **qiyalik**: $x$ bittaga oshganda $y$ qanchaga o'zgaradi. $b$ — chiziq $y$ o'qini kesadigan nuqta $(0,\ b)$.`, v: { t: 'graph', exprs: ['y=2x+1', '(0,1)'], view: { x: 1, y: 2, s: 22 } } },
    { h: 'Qiyalik ishorasi', p: R`$m > 0$ — chiziq ko'tariladi, $m < 0$ — tushadi, $m = 0$ — gorizontal. $|m|$ qancha katta bo'lsa, chiziq shuncha tik.`, v: { t: 'graph', exprs: ['y=2x', 'y=-x', 'y=0.5x', 'y=3'], view: { x: 0, y: 0, s: 18 } } },
    { h: "SAT'da", p: R`Ko'pincha matnli masala: $y = 15 + 4x$ da $15$ — boshlang'ich qiymat ($x = 0$ da), $4$ — har birlik uchun o'zgarish.` }],
    { q: R`$y = -3x + 6$ chiziqning $x$ o'qi bilan kesishish nuqtasi?`, steps: [R`$x$ o'qida $y = 0$:`, { m: R`\begin{aligned} -3x + 6 &= 0 && \big|\; -6 \\ -3x &= -6 && \big|\; :(-3) \\ x &= 2 \end{aligned}` }, { ans: R`$(2,\ 0)$` }] }, ['slope'], ['y=-3x+6']);
  add(1, 'twopt', 'Ikki nuqta va qiyalik', 'Slope from two points', [
    { h: 'Qiyalik formulasi', p: R`Ikki nuqta $(x_1,\ y_1)$ va $(x_2,\ y_2)$ berilsa:`, v: { t: 'tex', f: R`m = \frac{y_2 - y_1}{x_2 - x_1}` } },
    { h: 'Grafikda', p: R`$(1,\ 2)$ dan $(4,\ 8)$ ga: o'ngga $3$ yurdik, yuqoriga $6$ ko'tarildik. $m = \frac{6}{3} = 2$.`, v: { t: 'graph', exprs: ['(1,2),(4,8)', 'y=2x'], view: { x: 2.5, y: 5, s: 22 } } },
    { h: 'Tenglama tuzish', p: R`$m$ ni topgach, bitta nuqtani $y = mx + b$ ga qo'yib $b$ topiladi: $2 = 2 \cdot 1 + b$, $b = 0$. Tenglama: $y = 2x$.` }],
    { q: R`$(-2,\ 5)$ va $(2,\ -3)$ dan o'tuvchi chiziq qiyaligi`, steps: [{ m: R`m = \frac{-3 - 5}{2 - (-2)} = \frac{-8}{4} = -2` }] }, ['twopt'], ['(-2,5),(2,-3)', 'y=-2x+1'], { x: 0, y: 1, s: 26 });
  add(1, 'sys', 'Tenglamalar sistemasi', 'Systems of equations', [
    { h: "Ikki shart, ikki noma'lum", p: R`Sistema yechimi — ikkala tenglamani bir vaqtda qanoatlantiradigan $(x,\ y)$. Grafikda bu ikki chiziqning kesishish nuqtasi.`, v: { t: 'graph', exprs: ['y=x+1', 'y=-2x+7', '(2,3)'], view: { x: 2, y: 3, s: 22 } } },
    { h: "O'rniga qo'yish usuli", p: R`Bir tenglamadan $y$ ni ifodalab, ikkinchisiga qo'yamiz:`, v: { t: 'tex', f: R`\begin{cases} y = x + 1 \\ 2x + y = 7 \end{cases} \Rightarrow\ 2x + x + 1 = 7 \Rightarrow\ x = 2,\ y = 3` } },
    { h: "Qo'shish usuli", p: R`Tenglamalarni qo'shib bitta o'zgaruvchini yo'qotamiz. SAT'da eng tez yo'l ko'pincha kalkulyatorda ikki chiziqni chizib, kesishishni bosish.`, v: { t: 'tex', f: R`\begin{cases} x + y = 5 \\ x - y = 1 \end{cases} \Rightarrow\ 2x = 6,\ x = 3,\ y = 2` } }],
    { q: R`$\begin{cases} x + y = 10 \\ x - y = 4 \end{cases}$`, steps: [R`Tenglamalarni qo'shamiz:`, { m: R`\begin{aligned} 2x &= 14 && \big|\; :2 \\ x &= 7 \\ y &= 10 - 7 = 3 \end{aligned}` }, { ans: R`$(7,\ 3)$` }] }, ['sys'], ['y=10-x', 'y=x-4'], { x: 6, y: 3, s: 24 });
  add(1, 'word', "So'zli masalalar", 'Word problems', [
    { h: 'Matndan tenglamaga', p: R`**1)** Noma'lumni harf bilan belgilang. **2)** Har bir jumlani ifodaga aylantiring. **3)** Tenglama tuzib yeching. **4)** Javob savolga mosligini tekshiring.` },
    { h: "Kalit so'zlar", p: '', v: { t: 'table', head: ['Matnda', 'Matematikada'], rows: [["ko'proq, katta, oshdi", '$+$'], ['kam, kichik, kamaydi', '$-$'], ['marta, har biri', R`$\times$`], ["teng, bo'ldi", '$=$'], ['har … uchun', R`qiyalik $m$`]] } },
    { h: 'Namuna turi', p: R`"Abonent to'lovi $30$ ming, har GB $5$ ming" $\Rightarrow$ narx $= 30 + 5g$. Bu $y = mx + b$: $b = 30$ (boshlang'ich), $m = 5$ (har birlik).` }],
    { q: R`Har bir kitob $12$ ming so'm, yetkazib berish $10$ ming. Jami $70$ ming to'landi. Nechta kitob?`, steps: [R`Kitoblar soni — $k$:`, { m: R`\begin{aligned} 12k + 10 &= 70 && \big|\; -10 \\ 12k &= 60 && \big|\; :12 \\ k &= 5 \end{aligned}` }] }, ['word']);
  // 2. Advanced Math
  add(2, 'factor', "Qavsni ochish va ko'paytuvchilarga ajratish", 'Expanding and factoring', [
    { h: "Ikki qavsni ko'paytirish", p: R`Birinchi qavsning har bir hadi ikkinchisining har bir hadiga ko'paytiriladi:`, v: { t: 'tex', f: R`(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6` } },
    { h: 'Teskari yo\'l: ajratish', p: R`$x^2 + bx + c$ ni ajratish uchun **ko'paytmasi $c$, yig'indisi $b$** bo'lgan ikki son izlanadi. $x^2 + 5x + 6$: $2 \cdot 3 = 6$, $2 + 3 = 5$ $\Rightarrow$ $(x + 2)(x + 3)$.` },
    { h: 'Qisqa ko\'paytirish formulalari', p: R`SAT'da tez-tez uchraydi:`, v: { t: 'tex', f: R`a^2 - b^2 = (a - b)(a + b) \qquad (a + b)^2 = a^2 + 2ab + b^2` } }],
    { q: R`$x^2 - x - 12$ ni ajrating`, steps: [R`Ko'paytmasi $-12$, yig'indisi $-1$: $-4$ va $3$.`, { m: R`x^2 - x - 12 = (x - 4)(x + 3)` }] }, ['factor'], ['y=x^2-x-12'], { x: 0.5, y: -5, s: 18 });
  add(2, 'quad', 'Kvadrat tenglamalar va parabola', 'Quadratics and parabolas', [
    { h: 'Parabola', p: R`$y = ax^2 + bx + c$ grafigi — parabola. $a > 0$ — tepaga ochiladi, $a < 0$ — pastga. **Uchi** (vertex) — eng past yoki eng yuqori nuqta.`, v: { t: 'graph', exprs: ['y=x^2-2x-3', 'y=-0.5x^2+4'], view: { x: 0, y: 0, s: 20 } } },
    { h: 'Ildizlar', p: R`Ildizlar — parabola $x$ o'qini kesgan nuqtalar ($y = 0$). Ajratish, formula yoki kalkulyator bilan topiladi:`, v: { t: 'tex', f: R`x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}` } },
    { h: 'Diskriminant', p: R`$D = b^2 - 4ac$. $D > 0$ — ikki ildiz, $D = 0$ — bitta (parabola o'qqa tegib o'tadi), $D < 0$ — haqiqiy ildiz yo'q.` }],
    { q: R`$x^2 - 2x - 3 = 0$`, steps: [R`Ko'paytmasi $-3$, yig'indisi $-2$: $-3$ va $1$.`, { m: R`(x - 3)(x + 1) = 0 \;\Rightarrow\; x_1 = 3,\ x_2 = -1` }] }, ['quad'], ['y=x^2-2x-3']);
  add(2, 'func', 'Funksiyalar', 'Functions', [
    { h: '$f(x)$ yozuvi', p: R`$f(x)$ — har bir $x$ ga bitta qiymat mos keladi. $f(x) = 2x + 1$ da $f(3) = 2 \cdot 3 + 1 = 7$: qavs ichidagini $x$ o'rniga qo'yasiz.` },
    { h: 'Murakkab funksiya', p: R`$f(g(x))$ — avval $g(x)$ hisoblanadi, natija $f$ ga qo'yiladi. Ichkaridan tashqariga.` },
    { h: 'Jadval va grafik', p: R`Grafikda $f(2)$ — $x = 2$ dagi nuqtaning balandligi.`, v: { t: 'graph', exprs: ['f(x)=x^2-1', '(2,3)'], view: { x: 0, y: 2, s: 22 } } }],
    { q: R`$f(x) = x^2 - 1$, $f(2) = ?$`, steps: [{ m: R`f(2) = 2^2 - 1 = 4 - 1 = 3` }, R`Grafikda $(2,\ 3)$ nuqta.`] }, ['func'], ['f(x)=x^2-1']);
  add(2, 'expo', "Ko'rsatkichli o'sish va kamayish", 'Exponential growth and decay', [
    { h: "Chiziqli va ko'rsatkichli", p: R`Chiziqli o'sishda har qadamda bir xil **son qo'shiladi**. Ko'rsatkichli o'sishda har qadamda bir xil **songa ko'paytiriladi**.`, v: { t: 'graph', exprs: ['y=2x+1', 'y=2^x'], view: { x: 2, y: 6, s: 22 } } },
    { h: 'Formula', p: R`$a$ — boshlang'ich qiymat, $r$ — foiz (o'nli kasrda), $t$ — vaqt:`, v: { t: 'tex', f: R`y = a(1 + r)^{t} \qquad y = a(1 - r)^{t}` } },
    { h: "Asosni o'qish", p: R`$1.05$ — har yili $5\%$ o'sish. $0.8$ — har yili $20\%$ kamayish ($1 - 0.8 = 0.2$). $2$ — har safar ikki baravar.` }],
    { q: R`$y = 800(0.75)^{t}$. Har yili necha foiz kamayadi?`, steps: [R`Asos $0.75 < 1$ — kamayish.`, { m: R`1 - 0.75 = 0.25 = 25\%` }] }, ['expo'], ['y=10(0.75)^x', 'y=10(1.2)^x'], { x: 2, y: 8, s: 24 });
  add(2, 'rules', 'Daraja qoidalari', 'Exponent rules', [
    { h: 'Uchta asosiy qoida', p: '', v: { t: 'tex', f: R`x^{a} \cdot x^{b} = x^{a+b} \qquad \frac{x^{a}}{x^{b}} = x^{a-b} \qquad (x^{a})^{b} = x^{ab}` } },
    { h: "Kasr ko'rsatkich", p: R`Maxraj — ildiz darajasi, surat — daraja:`, v: { t: 'tex', f: R`x^{\frac{m}{n}} = \left(\sqrt[n]{x}\right)^{m} \qquad 8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^{2} = 2^2 = 4` } },
    { h: 'Tuzoq', p: R`$(x + y)^2 \ne x^2 + y^2$. Daraja qoidalari faqat ko'paytirish va bo'lishga taalluqli, qo'shishga emas.` }],
    { q: R`$27^{\frac{2}{3}} = ?$`, steps: [{ m: R`27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^{2} = 3^2 = 9` }] }, ['rules']);
  // 3. Ma'lumotlar
  add(3, 'ratio', 'Nisbat, proporsiya va birliklar', 'Ratios, rates and units', [
    { h: 'Nisbat', p: R`$3 : 2$ nisbat — har $3$ ta birinchisiga $2$ ta ikkinchisi, jami $5$ qism. $40$ ta o'quvchi $3 : 2$ bo'linsa: $24$ va $16$.` },
    { h: 'Proporsiya', p: R`Ikki nisbat tengligi. Asosiy xossasi — **ko'ndalang ko'paytirish**:`, v: { t: 'tex', f: R`\frac{a}{b} = \frac{c}{d} \;\Rightarrow\; a \cdot d = b \cdot c \qquad \frac{3}{4} = \frac{x}{20} \;\Rightarrow\; 4x = 60,\ x = 15` } },
    { h: 'Birliklar', p: R`$1$ km $= 1000$ m, $1$ m $= 100$ sm, $1$ soat $= 60$ daqiqa. Masofa $=$ tezlik $\times$ vaqt: $s = v \cdot t$.` }],
    { q: R`$5$ ta daftar $35$ ming so'm. $8$ ta daftar?`, steps: [{ m: R`\begin{aligned} 1\ \text{ta} &= 35 : 5 = 7\ \text{ming} \\ 8\ \text{ta} &= 8 \cdot 7 = 56\ \text{ming} \end{aligned}` }] }, ['ratio']);
  add(3, 'pchg', "Foiz o'zgarishi", 'Percent change', [
    { h: 'Oshish va kamayish', p: R`$x\%$ oshish — $(1 + \frac{x}{100})$ ga ko'paytirish, $x\%$ kamayish — $(1 - \frac{x}{100})$ ga. $20\%$ chegirma: narx $\cdot\ 0.8$.` },
    { h: "Foiz o'zgarish", p: R`Maxrajda doim **boshlang'ich** qiymat:`, v: { t: 'tex', f: R`\frac{\text{yangi} - \text{eski}}{\text{eski}} \cdot 100\% \qquad \frac{60 - 50}{50} \cdot 100\% = 20\%` } },
    { h: "Ketma-ket o'zgarishlar", p: R`$20\%$ oshib, keyin $20\%$ kamaysa, eski narx qaytmaydi: $100 \to 120 \to 96$. Ko'paytuvchilar ko'paytiriladi: $1.2 \cdot 0.8 = 0.96$.` }],
    { q: R`Narx $80$ dan $68$ ga tushdi. Necha foiz kamaydi?`, steps: [{ m: R`\frac{68 - 80}{80} \cdot 100\% = \frac{-12}{80} \cdot 100\% = -15\%` }, { ans: R`$15\%$ kamaydi` }] }, ['pchg']);
  add(3, 'stats', "Statistika: o'rtacha, mediana, oraliq", 'Mean, median, range', [
    { h: "O'rtacha (mean)", p: R`Barcha qiymatlar yig'indisi ularning soniga bo'linadi:`, v: { t: 'tex', f: R`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} \qquad \frac{4 + 7 + 10}{3} = 7` } },
    { h: 'Mediana', p: R`Tartiblangan ro'yxatning o'rtasidagi son; juft sonda — o'rtadagi ikkitasining o'rtachasi. Mediana chetga chiqqan qiymatlarga kam ta'sirlanadi: $2,\ 3,\ 5,\ 9,\ 40$ da mediana $5$, o'rtacha esa $11.8$.` },
    { h: 'Moda va oraliq', p: R`Moda — eng ko'p takrorlangan qiymat. Oraliq $=$ eng katta $-$ eng kichik. Kalkulyatorda: $\operatorname{mean}(L)$, $\operatorname{median}(L)$, $\operatorname{stdev}(L)$.` }],
    { q: R`$3,\ 8,\ 5,\ 12,\ 7$ ning medianasi`, steps: [R`Tartiblaymiz: $3,\ 5,\ 7,\ 8,\ 12$. O'rtadagisi (3-o'rin):`, { ans: '$7$' }] }, ['stats'], ['L=[3,8,5,12,7]', 'median(L)', 'mean(L)']);
  add(3, 'prob', 'Ehtimollik', 'Probability', [
    { h: 'Asosiy formula', p: R`Ehtimollik $0$ (bo'lmaydi) dan $1$ (aniq bo'ladi) gacha:`, v: { t: 'tex', f: R`P(A) = \frac{\text{qulay holatlar soni}}{\text{barcha holatlar soni}}` } },
    { h: 'Ikki tomonlama jadval', p: R`"… bo'lsa" degan shart bo'lsa, faqat o'sha qator yoki ustunga qaraladi — **maxraj o'zgaradi**.`, v: { t: 'table', head: ['', 'Ha', "Yo'q", 'Jami'], rows: [["O'g'il", 12, 8, 20], ['Qiz', 15, 5, 20], ['Jami', 27, 13, 40]] } },
    { h: 'Misol', p: R`Qiz bo'lsa, "Ha" deyish ehtimoli $= \frac{15}{20} = \frac{3}{4}$. Barcha o'quvchilardan "Ha" degan qiz $= \frac{15}{40} = \frac{3}{8}$.` }],
    { q: R`Jadvaldan: "Ha" deganlar orasidan tanlangan o'quvchi o'g'il bola bo'lish ehtimoli?`, steps: [R`Shart — "Ha" deganlar: jami $27$, ulardan o'g'il — $12$.`, { m: R`P = \frac{12}{27} = \frac{4}{9}` }] }, ['prob']);
  add(3, 'data', "Grafik va diagrammalarni o'qish", 'Reading data', [
    { h: 'Diagrammalar', p: R`Ustunli diagrammada ustun balandligi — qiymat. Avval o'qlardagi birliklar va shkalaga qarang.` },
    { h: 'Eng mos chiziq', p: R`Nuqtalar orasidan o'tkazilgan chiziq tendensiyani ko'rsatadi. Kalkulyatorda jadval kiritib, $y_1 \sim mx_1 + b$ yozsangiz, uni o'zi topadi (regressiya).`, v: { t: 'graph', exprs: ['(1,3),(2,4.5),(3,6.8),(4,8.1),(5,10.6),(6,12.2)', 'y=1.8x+1.2'], view: { x: 3.5, y: 7, s: 26 } } },
    { h: "Qiyalik ma'nosi", p: R`$y = 1.8x + 1.2$ da $1.8$ — $x$ bir birlikka oshganda $y$ o'rtacha $1.8$ ga oshadi. SAT bu ma'noni so'z bilan so'raydi.` }],
    { q: R`$y = 1.8x + 1.2$ bo'yicha $x = 10$ da bashorat`, steps: [{ m: R`y = 1.8 \cdot 10 + 1.2 = 18 + 1.2 = 19.2` }] }, ['data'], [{ table: { cols: [{ name: 'x_1', vals: ['1', '2', '3', '4', '5', '6'] }, { name: 'y_1', vals: ['3', '4.5', '6.8', '8.1', '10.6', '12.2'] }] } }, 'y_1~mx_1+b'], { x: 3.5, y: 7, s: 26 });
  // 4. Geometriya
  add(4, 'ang', 'Burchaklar va parallel chiziqlar', 'Angles and lines', [
    { h: 'Asosiy faktlar', p: '', v: { t: 'table', head: ['Holat', 'Qoida'], rows: [["To'g'ri chiziqdagi qo'shni burchaklar", R`yig'indisi $180^\circ$`], ['Vertikal burchaklar', 'teng'], ['Uchburchak burchaklari', R`yig'indisi $180^\circ$`], ["To'liq aylana", R`$360^\circ$`]] } },
    { h: 'Parallel chiziqlar', p: R`Ikki parallel chiziqni kesuvchi kesganda hosil bo'lgan burchaklar faqat ikki xil qiymatga ega: o'tkir va o'tmas, yig'indisi $180^\circ$.`, v: { t: 'angles', labels: [[1, 'tr', '60°'], [1, 'tl', '120°', '#94A3B8'], [2, 'tr', '60°'], [2, 'br', '120°', '#94A3B8']] } },
    { h: 'Qanday aniqlash', p: R`Ikki burchak bir xil ko'rinsa (ikkalasi o'tkir yoki o'tmas) — teng. Biri o'tkir, biri o'tmas bo'lsa — yig'indisi $180^\circ$.` }],
    { q: R`Uchburchakda burchaklar $2x$, $3x$ va $4x$. $x = ?$`, steps: [{ m: R`\begin{aligned} 2x + 3x + 4x &= 180 \\ 9x &= 180 && \big|\; :9 \\ x &= 20 \end{aligned}` }] }, ['ang']);
  add(4, 'pyth', 'Pifagor teoremasi', 'Right triangles', [
    { h: 'Teorema', p: R`To'g'ri burchakli uchburchakda katetlar kvadratlari yig'indisi gipotenuza kvadratiga teng. Gipotenuza — to'g'ri burchak qarshisidagi eng uzun tomon.`, v: { t: 'tri', a: 'a = 4', b: 'b = 3', c: 'c = 5', w: 240, h: 180 } },
    { h: 'Mashhur uchliklar', p: R`$3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$ va ularning karralilari ($6$-$8$-$10$).`, v: { t: 'tex', f: R`a^2 + b^2 = c^2` } },
    { h: 'Maxsus uchburchaklar', p: R`$45^\circ$-$45^\circ$-$90^\circ$: tomonlar $1 : 1 : \sqrt{2}$. $30^\circ$-$60^\circ$-$90^\circ$: $1 : \sqrt{3} : 2$. Bu nisbatlar SAT formulalar varag'ida ham beriladi.` }],
    { q: R`Katetlar $6$ va $8$. Gipotenuza?`, steps: [{ m: R`\begin{aligned} c^2 &= 6^2 + 8^2 = 36 + 64 = 100 \\ c &= \sqrt{100} = 10 \end{aligned}` }, R`Bu $3$-$4$-$5$ uchlikning $2$ baravari.`] }, ['pyth']);
  add(4, 'area', 'Yuza va hajm', 'Area and volume', [
    { h: 'Yuzalar', p: '', v: { t: 'table', head: ['Shakl', 'Yuza'], rows: [["To'g'ri to'rtburchak", R`$S = a \cdot b$`], ['Uchburchak', R`$S = \dfrac{a \cdot h}{2}$`], ['Doira', R`$S = \pi r^2$`], ['Trapetsiya', R`$S = \dfrac{a + b}{2} \cdot h$`]] } },
    { h: 'Hajmlar', p: R`Prizma va silindr: asos yuzasi $\times$ balandlik. Konus va piramida — shuning $\frac{1}{3}$ qismi.`, v: { t: 'tex', f: R`V_{\text{quti}} = abc \qquad V_{\text{silindr}} = \pi r^2 h \qquad V_{\text{konus}} = \frac{1}{3}\pi r^2 h` } },
    { h: '$\\pi$ bilan javob', p: R`SAT ko'pincha javobni $\pi$ bilan qoldiradi: radius $3$ bo'lsa, yuza $9\pi$. Variantlarda $\pi$ bo'lsa, uni $3.14$ ga aylantirmang.` }],
    { q: R`Radius $4$, balandlik $5$ bo'lgan silindr hajmi`, steps: [{ m: R`V = \pi r^2 h = \pi \cdot 16 \cdot 5 = 80\pi` }] }, ['area']);
  add(4, 'circle', 'Aylana', 'Circles', [
    { h: 'Asosiy formulalar', p: R`Aylana uzunligi $C = 2\pi r$, doira yuzasi $S = \pi r^2$, diametr $d = 2r$.`, v: { t: 'circle', r: 'r', d: 'd = 2r' } },
    { h: 'Yoy va sektor', p: R`Markaziy burchak $\alpha$ bo'lsa, yoy va sektor — butun aylananing $\frac{\alpha}{360^\circ}$ qismi.`, v: { t: 'circle', arc: 90, r: 'r' } },
    { h: 'Koordinatalarda', p: R`$(x - h)^2 + (y - k)^2 = r^2$ — markazi $(h,\ k)$, radiusi $r$. Qavs ichidagi ishora teskari olinadi.`, v: { t: 'graph', exprs: ['(x-2)^2+(y+1)^2=9', '(2,-1)'], view: { x: 2, y: -1, s: 22 } } }],
    { q: R`$(x + 3)^2 + (y - 2)^2 = 16$ markazi va radiusi`, steps: [R`$x + 3 = x - (-3)$, demak $h = -3$; $k = 2$; $r = \sqrt{16} = 4$.`, { ans: R`markaz $(-3,\ 2)$, $r = 4$` }] }, ['circle'], ['(x+3)^2+(y-2)^2=16'], { x: -3, y: 2, s: 26 });
  add(4, 'trig', 'Trigonometriya: sin, cos, tan', 'Right-triangle trigonometry', [
    { h: 'SOH-CAH-TOA', p: R`O'tkir burchak $A$ uchun:`, v: { t: 'tex', f: R`\sin A = \frac{\text{qarshi}}{\text{gipotenuza}} \qquad \cos A = \frac{\text{yondosh}}{\text{gipotenuza}} \qquad \tan A = \frac{\text{qarshi}}{\text{yondosh}}` } },
    { h: 'Misol', p: R`$3$-$4$-$5$ uchburchakda $A$ burchakka qarshi katet $3$ bo'lsa:`, v: { t: 'tri', a: '4', b: '3', c: '5', ang: 'A', w: 260, h: 195 } },
    { h: "Bog'liqlik", p: R`Ikki o'tkir burchak yig'indisi $90^\circ$, shuning uchun $\sin x = \cos(90^\circ - x)$. SAT bu faktni tez-tez so'raydi. Kalkulyatorda gradus uchun **RAD** tugmasini **GRAD** ga o'tkazing.` }],
    { q: R`$\sin 30^\circ = \cos k^\circ$. $k = ?$`, steps: [{ m: R`\sin x = \cos(90^\circ - x) \;\Rightarrow\; k = 90 - 30 = 60` }] }, ['trig']);

  const UNITS = [
    { id: 0, t: 'Noldan asoslar', en: 'Foundations' }, { id: 1, t: 'Algebra', en: 'Algebra' }, { id: 2, t: 'Advanced Math', en: 'Advanced Math' },
    { id: 3, t: "Ma'lumotlar tahlili", en: 'Problem-Solving & Data Analysis' }, { id: 4, t: 'Geometriya va trigonometriya', en: 'Geometry & Trigonometry' },
  ];
  /* ───────── kalkulyator bilan yechish usuli ─────────
     Har savol uchun SAT'dagi grafik kalkulyatorda eng tez yo'l: nimani yozish, ekranda nimani o'qish.
     calcWay(q) → { kind, title, how: [matn], e: [kalkulyator qatorlari], view?, chk } — chk faqat avtotest uchun. */
  const segs = (q) => [...String(q.q).matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
  const unq = (s) => String(s).replace(/^\$|\$$/g, '');
  function toPlain(t) {
    t = String(t).replace(/\s*=\s*\?\s*$/, '').replace(/\\dfrac/g, '\\frac').replace(/\\(cdot|times)/g, '*').replace(/\s:\s/g, '/').replace(/\\%/g, '').replace(/\^\\circ/g, '').replace(/\\left|\\right/g, '').replace(/\\[,;! ]/g, ' ');
    const C = typeof window !== 'undefined' && window.WDCalc;
    return (C && C.latexToPlain ? C.latexToPlain(t) : t.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))').replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)').replace(/\\pi/g, 'pi').replace(/[{}]/g, '')).replace(/\s+/g, '');
  }
  const nums = (s) => (String(s).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const T_EVAL = 'Hisoblash', T_EQ = 'Ikki grafik kesishishi', T_OPT = 'Variantlarni tekshirish', T_EQV = 'Grafiklar ustma-ust tushishi', T_FN = 'Funksiya qiymati', T_REG = 'Regressiya', T_READ = "Grafikdan o'qish", T_NONE = 'Kalkulyatorsiz tezroq';
  // Kesishish nuqtasi va koordinata boshi ikkalasi ham ko'rinadigan oyna.
  function fitView(L, x) {
    let y = 0; const C = typeof window !== 'undefined' && window.WDCalc;
    try { if (C && C.build) { const v = C.build([{ src: `f(x)=${L}` }, { src: `f(${x})` }], { deg: false }).info[1].value; if (isFinite(v)) y = v; } } catch (e) {}
    return { x: x / 2, y: y / 2, s: Math.max(1, Math.min(36, 150 / Math.max(1, Math.abs(x), Math.abs(y)))) };
  }
  const way = (kind, how, e, extra) => Object.assign({ kind, title: kind, how, e }, extra || {});
  const evalW = (expr, how) => way(T_EVAL, [how || 'Ifodani kalkulyatorga aynan shunday yozing — amallar tartibiga kalkulyator o\'zi rioya qiladi.', 'Natija qator ostida chiqadi.'], [expr], { chk: { val: 0 } });
  const eqW = (L, R, ans, how) => way(T_EQ, [how || 'Tenglamaning chap va o\'ng tomonini alohida qatorga $y = \\ldots$ ko\'rinishida yozing.', 'Ikki grafik kesishgan nuqtani bosing — uning $x$ koordinatasi javob.'], [`y=${L}`, `y=${R}`], { view: fitView(L, ans), chk: { eq: [L, R] } });
  const optW = (given, q, how) => way(T_OPT, [how || 'Birinchi qatorga savoldagi ifodani, keyingilariga variantlarni yozing.', 'Qiymati birinchi qator bilan bir xil chiqqan variant — javob. Ildiz va $\\pi$ li javoblarni shu usulda bir zumda solishtirish mumkin.'], [given, ...q.opts.map((o) => toPlain(unq(o)))], { chk: { opt: true } });
  const eqvW = (given, q, how) => way(T_EQV, [how || 'Birinchi qatorga savoldagi ifodani $y = \\ldots$ qilib, qolganlariga variantlarni yozing.', 'Qaysi variant grafigi birinchi grafik ustiga aynan tushsa — o\'sha teng kuchli ifoda. Variantni yashirish uchun qator yonidagi rangli doirachani bosing.'], [`y=${given}`, ...q.opts.map((o) => 'y=' + toPlain(unq(o)))], { chk: { eqv: true } });
  const fnW = (rows, how) => way(T_FN, [how || 'Funksiyani $f(x) = \\ldots$ ko\'rinishida aniqlang, keyingi qatorda kerakli qiymatni so\'rang.', 'Natija oxirgi qator ostida chiqadi.'], rows, { chk: { val: rows.length - 1 } });
  const regW = (xs, ys, how) => way(T_REG, [how || 'Jadval qo\'shing ($x_1$, $y_1$ ustunlari) va nuqtalarni kiriting.', 'Keyingi qatorga $y_1 \\sim mx_1 + b$ yozing — kalkulyator $m$ (qiyalik) va $b$ ni chiqaradi.'], [{ table: { cols: [{ name: 'x_1', vals: xs.map(String) }, { name: 'y_1', vals: ys.map(String) }] } }, 'y_1~mx_1+b'], { chk: { reg: true } });
  const noneW = (why, e) => way(T_NONE, [why], e || []);
  const CW = {
    col: (q, S) => evalW(toPlain(S[0]), 'SAT\'da kalkulyator butun Math bo\'limida ruxsat etilgan. Misolni yozing: ' + '$' + S[0] + '$.'),
    ops: (q, S) => evalW(toPlain(S[0])),
    neg: (q, S) => evalW(toPlain(S[0]), 'Manfiy sonlarni qavs bilan yozing: kalkulyator ishoralarni o\'zi to\'g\'ri hisoblaydi.'),
    frac: (q, S) => evalW(toPlain(S[0]), 'Kasrni $/$ tugmasi bilan yozing — u ustma-ust kasr bo\'lib ko\'rinadi. Javobga o\'nli kasr ham, oddiy kasr ham (masalan $5/4$) yozish mumkin.'),
    pct: (q, S) => /ning/.test(q.q) ? evalW(`${toPlain(S[0])}*${nums(S[1])[0]}/100`, 'Foizni $100$ ga bo\'lib, songa ko\'paytiring.') : /necha foiz/.test(q.q) ? evalW(`${toPlain(S[0])}*100`, 'Kasrni $100$ ga ko\'paytirsangiz — foiz.') : evalW(toPlain(S[0])),
    pow: (q, S) => q.type === 'mc' ? optW(toPlain(S[0]), q) : evalW(toPlain(S[0])),
    expr: (q, S) => q.type === 'mc' ? eqvW(toPlain(S[0]), q) : fnW([`f(x)=${toPlain(S[1])}`, `f(${nums(S[0])[0]})`]),
    lin1: (q, S) => { const [L, R] = S[0].split('='); return eqW(toPlain(L), toPlain(R), q.ans); },
    ineq: (q, S) => { const m = S[0].match(/^(.*?)\s*(<|>|\\le|\\ge)\s*(.*)$/); const x = nums(unq(q.ans)).pop(); return way(T_EQ, ['Chap va o\'ng tomonni alohida $y = \\ldots$ qilib yozing.', 'Kesishish nuqtasining $x$ i — chegara. Birinchi grafik ikkinchisidan qayerda yuqori (yoki past) bo\'lsa, javob o\'sha tomon.'], [`y=${toPlain(m[1])}`, `y=${toPlain(m[3])}`], { view: fitView(toPlain(m[1]), x), chk: { eq: [toPlain(m[1]), toPlain(m[3])], at: x } }); },
    slope: (q, S) => /kesadi/.test(q.q) ? way(T_READ, ['Tenglamani yozing.', 'Grafik $y$ o\'qini kesgan kulrang nuqtani bosing — koordinatalari chiqadi.'], [toPlain(S[0])]) : /bo'lsa/.test(q.q) ? fnW([`f(x)=${toPlain(S[0].replace(/^y\s*=/, ''))}`, `f(${nums(S[1])[0]})`]) : noneW('$y = mx + b$ ko\'rinishida qiyalik — $x$ oldidagi son. Kalkulyator shart emas.', [toPlain(S[0])]),
    twopt: (q, S) => { const a = nums(S[0]), b = nums(S[1]); return regW([a[0], b[0]], [a[1], b[1]], 'Ikki nuqtani jadvalga kiriting ($x_1$, $y_1$).'); },
    sys: (q) => way(T_EQ, ['Har tenglamani $y$ ga nisbatan yechib yozing (yoki tenglamalarning o\'zini yozing — kalkulyator ikkalasini ham chizadi).', 'Ikki to\'g\'ri chiziq kesishgan nuqtani bosing — bu $(x,\\ y)$ yechim.'], q.calc.slice(), { view: q.calcView, chk: { sys: true } }),
    word: (q, S) => { const n = S.map((s) => nums(s)[0]); if (/Taksi/.test(q.q)) return eqW(`${n[0]}+${n[1]}x`, String(n[2]), q.ans, 'Masalani tenglamaga aylantiring: chap tomonda umumiy narx formulasi, o\'ngda to\'langan summa.'); if (/perimetri/.test(q.q)) return eqW(`2(x+x+${n[0]})`, String(n[1]), q.ans, 'Eni $x$ bo\'lsin: perimetr $2(x + (x + ' + n[0] + '))$.'); return eqW(`x+x+${n[0]}`, String(n[1]), q.ans, "O'g'il $x$ yosh bo'lsin: yig'indi $x + (x + " + n[0] + ')$.'); },
    factor: (q, S) => eqvW(toPlain(S[0]), q),
    quad: (q, S) => /katta ildizi/.test(q.q) ? way(T_READ, ['Tenglamaning chap tomonini $y = \\ldots$ qilib yozing.', 'Grafik $x$ o\'qini kesgan nuqtalar — ildizlar. Kattarog\'ini oling.'], ['y=' + toPlain(S[0].split('=')[0])], { chk: { root: toPlain(S[0].split('=')[0]) } }) : /uchi/.test(q.q) ? way(T_READ, ['Funksiyani yozing.', 'Parabolaning eng past (yoki eng baland) nuqtasini bosing — uchning koordinatalari chiqadi.'], [toPlain(S[0])]) : way(T_READ, ['Chap tomonni $y = \\ldots$ qilib yozing.', 'Grafik $x$ o\'qini necha marta kesadi — shuncha haqiqiy yechim. Urinsa — $1$ ta, kesmasa — yechim yo\'q.'], ['y=' + toPlain(S[0].split('=')[0])]),
    func: (q, S) => { if (q.vis && q.vis.t === 'table') { const xs = q.vis.head.slice(1).map((h) => nums(h)[0]), ys = q.vis.rows[0].slice(1).map((h) => nums(h)[0]); const w = regW(xs, ys, 'Jadvaldagi qiymatlarni kalkulyator jadvaliga kiriting.'); w.e.push('m*5+b'); w.how.push('Oxirgi qatorda $m \\cdot 5 + b$ — bu $f(5)$.'); w.chk = { val: 2 }; return w; } if (/g\(x\)/.test(q.q)) return fnW([toPlain(S[0]), toPlain(S[1]), toPlain(S[2])], 'Ikkala funksiyani aniqlang, so\'ng $f(g(\\ldots))$ ni yozing — ichma-ich hisoblashni kalkulyator o\'zi bajaradi.'); return fnW([toPlain(S[0]), toPlain(S[1])]); },
    expo: (q, S) => q.type === 'num' ? evalW(`${nums(S[1])[0]}*(1+${nums(S[0])[0]}/100)^${nums(S[2])[0]}`, 'O\'sish formulasi: $P = P_0(1 + r)^t$. Natijani eng yaqin butun songa yaxlitlang.') : /qanday o'zgaradi/.test(q.q) ? way(T_READ, ['Funksiyani $y = \\ldots(\\ldots)^x$ qilib yozing.', 'Grafik o\'ngga qarab ko\'tarilsa — o\'sish, tushsa — kamayish. Asos $1$ dan kichik bo\'lsa doim kamayadi.'], [toPlain(S[0]).replace(/t/g, 'x')]) : way(T_EQV, ['Variantlarni grafik qiling.', 'Ko\'rsatkichli egri chiziq bir tomonda $x$ o\'qiga yaqinlashib, ikkinchi tomonda tobora tez o\'sadi.'], q.opts.map((o) => toPlain(unq(o)))),
    rules: (q, S) => q.type === 'mc' ? eqvW(toPlain(S[0]), q) : evalW(toPlain(S[0])),
    ratio: (q, S) => /dfrac/.test(S[0] || '') ? eqW(...S[0].split('=').map(toPlain), q.ans, 'Proporsiyaning ikki tomonini alohida $y = \\ldots$ qilib yozing.') : /tezlikda/.test(q.q) ? evalW(`${nums(S[0])[0]}*${nums(S[1])[0]}`, 'Masofa = tezlik × vaqt.') : evalW(`${nums(S[0])[0]}*1000`, '$1$ km $= 1000$ m.'),
    pchg: (q, S) => { if (q.type === 'mc') { const r = nums(S[0])[0]; const w = evalW(`100*(1+${r}/100)*(1-${r}/100)`, 'Boshlang\'ich qiymatni $100$ deb oling va ikkala o\'zgarishni ketma-ket ko\'paytiring. Natija $100$ dan qancha farq qilsa — shuncha foiz.'); w.chk = {}; return w; } if (/Necha foizga/.test(q.q)) { const [a, b] = S.map((s) => nums(s)[0]); return evalW(`(${b}-${a})/${a}*100`, 'Foiz o\'zgarish = (yangi − eski) / eski × 100.'); } const [p, r] = S.map((s) => nums(s)[0]); return evalW(`${p}*(1${/oshdi/.test(q.q) ? '+' : '-'}${r}/100)`, 'Yangi qiymat = eski × (1 ± foiz/100).'); },
    stats: (q, S) => { const L = nums(S[0]); const f = /Mediana/.test(q.q) ? 'median(L)' : /Oraliq/.test(q.q) ? 'max(L)-min(L)' : 'mean(L)'; return way(T_EVAL, ['Sonlarni ro\'yxat qilib kiriting: $L = [\\ldots]$.', `Keyingi qatorga $${f.replace('(L)', '(L)')}$ yozing — natija chiqadi. Saralash shart emas.`], [`L=[${L.join(',')}]`, f], { chk: { val: 1 } }); },
    prob: (q, S) => { if (q.vis && q.vis.t === 'table') { const r = q.vis.rows[1]; return evalW(`${r[1]}/${r[3]}`, 'Shart "qiz bo\'lsa" — maxraj faqat qizlar jami, surat — sport bilan shug\'ullanadigan qizlar.'); } const [r, b, g] = S.map((s) => nums(s)[0]); return evalW(`${b}/(${r}+${b}+${g})`, 'Ehtimollik = qulay holatlar / barcha holatlar.'); },
    data: (q, S) => { if (q.vis && q.vis.t === 'bars') { const ds = q.q.match(/(Du|Se|Ch|Pa|Ju) va (Du|Se|Ch|Pa|Ju)/); const v = q.vis.v, l = q.vis.l; return evalW(`abs(${v[l.indexOf(ds[1])]}-${v[l.indexOf(ds[2])]})`, 'Diagrammadan ikki qiymatni o\'qing va farqini oling.'); } return fnW([`f(x)=${toPlain(S[0].replace(/^y\s*=/, ''))}`, `f(${nums(S[1])[0]})`]); },
    ang: (q, S) => /parallel/.test(q.q) ? noneW('Bu yerda hisoblash emas, burchaklar xossasi kerak: mos burchaklar teng, bir tomonli ichki burchaklar yig\'indisi $180^\\circ$.') : /Uchburchakning/.test(q.q) ? evalW(`180-${nums(S[0])[0]}-${nums(S[1])[0]}`) : evalW(`180-${nums(S[0])[0]}`),
    pyth: (q, S) => q.type === 'mc' ? optW(`sqrt(${nums(S[3])[0]}^2+${nums(S[3])[0]}^2)`, q, 'Birinchi qatorga Pifagor bo\'yicha gipotenuzani, keyingilariga variantlarni yozing.') : /Gipotenuza \$/.test(q.q) ? evalW(`sqrt(${nums(S[0])[0]}^2-${nums(S[1])[0]}^2)`, 'Katet $= \\sqrt{c^2 - a^2}$.') : evalW(`sqrt(${nums(S[0])[0]}^2+${nums(S[1])[0]}^2)`, 'Gipotenuza $= \\sqrt{a^2 + b^2}$.'),
    area: (q, S) => { const n = S.map((s) => nums(s)[0]); if (/doiraning/.test(q.q)) return optW(`pi*${n[0]}^2`, q, 'Birinchi qatorga $\\pi r^2$, keyingilariga variantlarni yozing.'); if (/Silindr/.test(q.q)) return optW(`pi*${n[0]}^2*${n[1]}`, q, 'Birinchi qatorga $\\pi r^2 h$, keyingilariga variantlarni yozing.'); if (/parallelepiped/.test(q.q)) return evalW(toPlain(S[0])); return evalW(`${n[0]}*${n[1]}/2`, 'Uchburchak yuzasi $= \\frac{a \\cdot h}{2}$.'); },
    circle: (q, S) => /markazi/.test(q.q) ? way(T_READ, ['Tenglamani o\'zgartirmasdan yozing — aylana chiziladi.', 'Markazni va radiusni katakchalar bo\'yicha o\'qing; variantlarni shu bilan solishtiring.'], [toPlain(S[0])], { view: (() => { const m = nums(unq(q.ans)); return { x: m[0], y: m[1], s: 14 }; })() }) : /yoy/.test(q.q) ? optW(`2*pi*${nums(S[0])[0]}*${nums(S[1])[0]}/360`, q, 'Yoy uzunligi $= 2\\pi r \\cdot \\frac{\\alpha}{360}$ — birinchi qatorga yozing, keyingilariga variantlarni.') : optW(`2*pi*${nums(S[0])[0]}`, q, 'Birinchi qatorga $2\\pi r$, keyingilariga variantlarni yozing.'),
    trig: (q) => /cos k/.test(q.q) ? noneW('Qoida: $\\sin x^\\circ = \\cos(90 - x)^\\circ$. Javob $90 - x$ — kalkulyatorsiz bir qadam.') : noneW('SOH-CAH-TOA: $\\sin = \\frac{\\text{qarshi}}{\\text{gip.}}$, $\\cos = \\frac{\\text{yondosh}}{\\text{gip.}}$, $\\tan = \\frac{\\text{qarshi}}{\\text{yondosh}}$. Rasmdagi tomonlardan to\'g\'ridan-to\'g\'ri o\'qiladi.'),
  };
  function calcWay(q) { const f = CW[q.gen]; if (!f) return null; try { return f(q, segs(q)); } catch (e) { return null; } }

  /* ───────── xato tahlili ─────────
     diagnose(q, javob) → { trap: qisqa nom, why: tushuntirish } yoki null (javob to'g'ri yoki sabab aniqlanmadi). */
  function diagnose(q, input) {
    if (check(q, input)) return null;
    if (q.type === 'mc') { const why = q.why && q.why[input]; return why ? { trap: 'Tuzoq', why } : { trap: 'Tanlov xatosi', why: "Bu variant to'g'ri javobga o'xshash qilib tuzilgan. Yechimdagi har qadamni o'zingiznikiga solishtiring." }; }
    const v = parseNum(input), a = typeof q.ans === 'number' ? q.ans : parseNum(q.ans);
    if (!isFinite(v)) return { trap: 'Format', why: "Javob son ko'rinishida emas. Butun son, o'nli kasr (1.25) yoki oddiy kasr (5/4) yozing." };
    const near = (x, y) => Math.abs(x - y) < 1e-6 + Math.abs(y) * 1e-6;
    if (a !== 0 && near(v, -a)) return { trap: 'Ishora', why: "Son to'g'ri, lekin ishorasi teskari. Hadni tenglikning boshqa tomoniga o'tkazganda yoki manfiy songa ko'paytirganda ishorani tekshiring." };
    if (a !== 0 && (near(v, a * 100) || near(v, a / 100))) return { trap: 'Foiz va kasr', why: "Javob 100 marta farq qiladi: foiz bilan o'nli kasr chalkashdi. Savol foiz so'rasa — 100 ga ko'paytiring, ulush so'rasa — yo'q." };
    if (a !== 0 && v !== 0 && near(v, 1 / a)) return { trap: "Ag'darilgan kasr", why: "Javob to'g'ri javobning teskarisi: surat va maxraj almashib ketgan." };
    if (a !== 0 && (near(v, a * 10) || near(v, a / 10))) return { trap: "Vergul o'rni", why: "Raqamlar to'g'ri, vergul (nuqta) bir xona siljigan." };
    if (a !== 0 && (near(v, a * 2) || near(v, a / 2))) return { trap: '2 marta farq', why: q.gen === 'area' ? "Uchburchak yuzasida 2 ga bo'lish unutilgan bo'lishi mumkin." : 'Javob 2 marta farq qiladi: formuladagi 2 ko\'paytuvchini (yoki 2 ga bo\'lishni) tekshiring.' };
    if (Math.abs(v - a) <= Math.max(0.01, Math.abs(a) * 0.01)) return { trap: 'Yaxlitlash', why: "Juda yaqin: yaxlitlashda yoki oraliq natijani qisqartirishda aniqlik yo'qolgan. Oraliq natijalarni yaxlitlamang." };
    if (Number.isInteger(a) && Number.isInteger(v) && Math.abs(v - a) <= 2) return { trap: 'Hisob xatosi', why: "Yo'l to'g'ri ko'rinadi, oxirgi hisobda kichik xato bor. Kalkulyatorda bir tekshirib qo'ying." };
    if (q.gen === 'ops' && isFinite(v)) return { trap: 'Amallar tartibi', why: 'Amallar tartibi: qavs → daraja → ko\'paytirish/bo\'lish → qo\'shish/ayirish.' };
    if (q.gen === 'stats') return { trap: "O'rtacha / mediana", why: "O'rtacha (mean), mediana va oraliq (range) — har xil kattaliklar. Savol qaysi birini so'rayotganini qayta o'qing." };
    return null;
  }
  function make(id) { const g = G[id]; if (!g) throw new Error('gen ' + id); const q = g(); q.gen = id; return q; }
  window.WDMath = { units: UNITS, lessons: L, make, vis, md, steps, tx, check, ansTex, inputTex, parseNum, colwork, colworkModel, ready, calcWay, diagnose, toPlain, _G: G, _longDiv: longDivData };
  window.__wdmV3 = true;
})();
