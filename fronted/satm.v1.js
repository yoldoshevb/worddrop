/* WordDrop — SAT Math kursi (v1): noldan boshlab 5 bo'lim, 27 dars.
   Har dars: tushuntirish kartalari (rasm/grafik bilan), yechilgan namuna, kalkulyatorda ko'rish va
   cheksiz mashq — savollar andozalardan har safar yangi sonlar bilan tuziladi, javob va qadamma-qadam yechim dasturda hisoblanadi.
   window.WDMath = { units, lessons, make(genId) → savol, vis(el, spec), check(q, input) } */
(function () {
  'use strict';
  /* ───────── yordamchilar ───────── */
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (!v) v = ri(a, b); return v; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const N = (v) => (v < 0 ? '−' + Math.abs(v) : String(v));                   // son (minus belgisi bilan)
  const P = (v) => (v < 0 ? `(−${Math.abs(v)})` : String(v));                  // manfiy bo'lsa qavsda
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? N(n) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`; };
  const dec = (v, k = 2) => N(Math.round(v * 10 ** k) / 10 ** k).replace(/\.0+$/, '');
  function lin(a, b, v = 'x') {   // ax + b ni chiroyli yozish
    let s = a === 0 ? '' : a === 1 ? v : a === -1 ? '−' + v : N(a) + v;
    if (b) s += s ? (b > 0 ? ` + ${b}` : ` − ${-b}`) : N(b);
    return s || '0';
  }
  function quad(a, b, c) { let s = a === 1 ? 'x²' : a === -1 ? '−x²' : N(a) + 'x²'; if (b) s += b > 0 ? ` + ${b === 1 ? '' : b}x` : ` − ${b === -1 ? '' : -b}x`; if (c) s += c > 0 ? ` + ${c}` : ` − ${-c}`; return s; }
  /* Variantlar: to'g'ri javob + chalg'ituvchilar. Takror bo'lsa, javobdagi sonlarni biroz o'zgartirib yangisini yasaymiz. */
  function tweak(str, k) {
    const nums = [...str.matchAll(/\d+/g)]; if (!nums.length) return null;
    const m = nums[k % nums.length], d = [1, -1, 2, 3, -2][Math.floor(k / nums.length) % 5], v = +m[0] + d;
    if (v < 0) return null;
    return str.slice(0, m.index) + v + str.slice(m.index + m[0].length);
  }
  const opts = (right, wrongs) => {
    right = String(right); const o = [right];
    wrongs.forEach((w) => { w = String(w); if (!o.includes(w) && o.length < 4) o.push(w); });
    for (let k = 0; o.length < 4 && k < 40; k++) { const t = tweak(right, k); if (t && !o.includes(t)) o.push(t); }
    for (let k = 1; o.length < 4; k++) o.push(right + ' + ' + k);
    return o;
  };
  const MC = (q, right, wrongs, steps, extra) => Object.assign({ type: 'mc', q, ans: String(right), opts: opts(right, wrongs), steps }, extra || {});
  const NUM = (q, value, steps, extra) => Object.assign({ type: 'num', q, ans: value, steps }, extra || {});

  /* Javobni tekshirish: 3/4, 0.75, −2, 2.5 — hammasi qabul qilinadi */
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
  const showAns = (q) => (q.type === 'mc' ? q.ans : q.ansText || (Number.isInteger(q.ans) ? N(q.ans) : dec(q.ans, 4)));

  /* ───────── vizual elementlar (SVG) ───────── */
  const C = { blue: '#2F6FED', red: '#E8374A', green: '#12A26A', violet: '#7C5CFF', orange: '#F97316', ink: '#0F1B3D', mute: '#94A3B8' };
  const svg = (w, h, inner, cls = '') => `<svg class="mv ${cls}" viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="${o.w || 600}" fill="${o.c || 'currentColor'}" font-family="Inter, system-ui, sans-serif">${t}</text>`;
  function numline(sp) {
    const W = 560, H = sp.h || 96, a = sp.from, b = sp.to, pad = 30, sx = (v) => pad + (v - a) / (b - a) * (W - 2 * pad), y = 52;
    let s = `<line x1="10" y1="${y}" x2="${W - 10}" y2="${y}" stroke="currentColor" stroke-width="2"/><path d="M${W - 10} ${y}l-9 -5v10z M10 ${y}l9 -5v10z" fill="currentColor"/>`;
    const step = sp.step || 1;
    for (let v = a; v <= b + 1e-9; v += step) { const X = sx(v); s += `<line x1="${X}" y1="${y - 7}" x2="${X}" y2="${y + 7}" stroke="currentColor" stroke-width="1.5"/>${T(X, y + 26, N(Math.round(v * 100) / 100), { s: 13, w: 500 })}`; }
    (sp.ray || []).forEach((r) => { const X = sx(r.at), X2 = r.dir > 0 ? W - 14 : 14; s += `<line x1="${X}" y1="${y}" x2="${X2}" y2="${y}" stroke="${C.blue}" stroke-width="6" stroke-linecap="round" opacity=".85"/><circle cx="${X}" cy="${y}" r="7" fill="${r.closed ? C.blue : '#fff'}" stroke="${C.blue}" stroke-width="3"/>`; });
    (sp.jumps || []).forEach((j) => { const X1 = sx(j.from), X2 = sx(j.to), mx = (X1 + X2) / 2, hh = Math.min(34, Math.abs(X2 - X1) / 2 + 8); s += `<path d="M${X1} ${y - 4} Q${mx} ${y - 4 - hh * 1.6} ${X2} ${y - 4}" fill="none" stroke="${j.col || C.orange}" stroke-width="2.5" marker-end="url(#ah)"/>${T(mx, y - 8 - hh * 0.9, j.label, { c: j.col || C.orange, s: 13, w: 700 })}`; });
    (sp.marks || []).forEach((m) => { s += `<circle cx="${sx(m.v)}" cy="${y}" r="7" fill="${m.col || C.red}"/>${m.label ? T(sx(m.v), y - 16, m.label, { c: m.col || C.red, w: 800 }) : ''}`; });
    return svg(W, H, `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="${C.orange}"/></marker></defs>${s}`);
  }
  function fracbars(sp) {
    const W = 560, rowH = 46, H = sp.rows.length * (rowH + 14) + 6; let s = '';
    sp.rows.forEach((r, i) => {
      const y = 6 + i * (rowH + 14), w = (W - 120) / r.d;
      for (let k = 0; k < r.d; k++) s += `<rect x="${110 + k * w}" y="${y}" width="${w}" height="${rowH}" rx="6" fill="${k < r.n ? (r.col || C.blue) : 'transparent'}" fill-opacity="${k < r.n ? 0.85 : 0}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>`;
      s += T(96, y + rowH / 2 + 5, r.label || `${r.n}/${r.d}`, { a: 'end', s: 16, w: 800 });
    });
    return svg(W, H, s);
  }
  function grid(sp) {   // maydon modeli / foiz to'ri
    const n = sp.cols * sp.rows, cs = Math.min(26, 520 / sp.cols), W = sp.cols * cs + 2, H = sp.rows * cs + 2; let s = '';
    for (let k = 0; k < n; k++) { const x = (k % sp.cols) * cs + 1, y = Math.floor(k / sp.cols) * cs + 1; s += `<rect x="${x}" y="${y}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${k < sp.fill ? (sp.col || C.green) : 'currentColor'}" fill-opacity="${k < sp.fill ? 0.85 : 0.07}"/>`; }
    return svg(W, H, s, 'sm');
  }
  function tri(sp) {   // to'g'ri burchakli uchburchak: a (gorizontal), b (vertikal), c (gipotenuza)
    const W = 420, H = 260, x0 = 70, y0 = 220, w = sp.w || 250, h = sp.h || 160;
    let s = `<path d="M${x0} ${y0} L${x0 + w} ${y0} L${x0} ${y0 - h} Z" fill="${C.blue}" fill-opacity=".08" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
    if (sp.right !== false) s += `<path d="M${x0} ${y0 - 18} h18 v18" fill="none" stroke="currentColor" stroke-width="1.8"/>`;
    if (sp.a) s += T(x0 + w / 2, y0 + 26, sp.a, { c: C.blue, s: 16, w: 800 });
    if (sp.b) s += T(x0 - 14, y0 - h / 2 + 5, sp.b, { a: 'end', c: C.green, s: 16, w: 800 });
    if (sp.c) s += T(x0 + w / 2 + 16, y0 - h / 2 - 8, sp.c, { a: 'start', c: C.red, s: 16, w: 800 });
    if (sp.ang) s += `<path d="M${x0 + w - 42} ${y0} A42 42 0 0 0 ${x0 + w - 42 * Math.cos(Math.atan2(h, w))} ${y0 - 42 * Math.sin(Math.atan2(h, w))}" fill="none" stroke="${C.orange}" stroke-width="2.5"/>${T(x0 + w - 60, y0 - 10, sp.ang, { c: C.orange, s: 15, w: 800 })}`;
    (sp.tags || []).forEach((t) => (s += T(t[0], t[1], t[2], { c: t[3] || C.mute, s: 13, w: 700 })));
    return svg(W, H, s);
  }
  function circ(sp) {
    const W = 360, H = 260, cx = 180, cy = 130, r = 100; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.blue}" fill-opacity=".07" stroke="currentColor" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="4" fill="currentColor"/>`;
    if (sp.arc) { const a = (sp.arc * Math.PI) / 180; s += `<path d="M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 ${sp.arc > 180 ? 1 : 0} 0 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)} Z" fill="${C.orange}" fill-opacity=".25" stroke="${C.orange}" stroke-width="2.5"/>${T(cx + 34, cy - 10, sp.arc + '°', { c: C.orange, w: 800, a: 'start' })}`; }
    if (sp.r) s += `<line x1="${cx}" y1="${cy}" x2="${cx - r * 0.7}" y2="${cy + r * 0.71}" stroke="${C.red}" stroke-width="2.5"/>${T(cx - r * 0.42, cy + r * 0.32, sp.r, { c: C.red, s: 15, w: 800, a: 'end' })}`;
    if (sp.d) s += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${C.green}" stroke-width="2.5"/>${T(cx + r / 2, cy - 10, sp.d, { c: C.green, s: 15, w: 800 })}`;
    return svg(W, H, s, 'sm');
  }
  function angles(sp) {   // ikki parallel chiziq va kesuvchi
    const W = 460, H = 240; let s = `<line x1="20" y1="70" x2="440" y2="70" stroke="currentColor" stroke-width="2.5"/><line x1="20" y1="170" x2="440" y2="170" stroke="currentColor" stroke-width="2.5"/><line x1="140" y1="230" x2="320" y2="10" stroke="${C.blue}" stroke-width="2.5"/>`;
    s += T(430, 60, 'ℓ₁', { s: 14, a: 'end' }) + T(430, 160, 'ℓ₂', { s: 14, a: 'end' });
    const ix1 = 140 + (230 - 70) / 220 * 180, ix2 = 140 + (230 - 170) / 220 * 180;
    (sp.labels || []).forEach(([which, pos, t, col]) => { const X = which === 1 ? ix1 : ix2, Y = which === 1 ? 70 : 170, dx = pos.includes('r') ? 24 : -24, dy = pos.includes('t') ? -10 : 22; s += T(X + dx, Y + dy, t, { c: col || C.orange, s: 15, w: 800 }); });
    return svg(W, H, s);
  }
  function bars(sp) {
    const W = 520, H = 230, n = sp.v.length, mx = Math.max(...sp.v), bw = (W - 80) / n; let s = `<line x1="50" y1="190" x2="${W - 10}" y2="190" stroke="currentColor" stroke-width="1.5"/>`;
    const step = mx > 50 ? 20 : mx > 20 ? 10 : 5;
    for (let v = 0; v <= mx; v += step) { const y = 190 - v / mx * 160; s += `<line x1="50" y1="${y}" x2="${W - 10}" y2="${y}" stroke="currentColor" stroke-opacity=".12"/>${T(42, y + 4, v, { a: 'end', s: 11, w: 500 })}`; }
    sp.v.forEach((v, i) => { const h = v / mx * 160, x = 56 + i * bw; s += `<rect x="${x + bw * 0.15}" y="${190 - h}" width="${bw * 0.7}" height="${h}" rx="6" fill="${C.violet}" fill-opacity=".85"/>${T(x + bw / 2, 210, sp.l[i], { s: 12, w: 600 })}`; });
    return svg(W, H, s);
  }
  function box(sp) {   // to'g'ri burchakli parallelepiped
    const W = 380, H = 230, x = 80, y = 80, w = 180, h = 110, d = 60;
    const s = `<path d="M${x} ${y} h${w} v${h} h-${w} z" fill="${C.blue}" fill-opacity=".1" stroke="currentColor" stroke-width="2.2"/><path d="M${x} ${y} l${d} -${d * 0.6} h${w} l-${d} ${d * 0.6} M${x + w} ${y} l${d} -${d * 0.6} v${h} l-${d} ${d * 0.6}" fill="${C.blue}" fill-opacity=".05" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      ${T(x + w / 2, y + h + 24, sp.l, { c: C.blue, s: 15, w: 800 })}${T(x + w + d / 2 + 14, y + h - d * 0.3 + 8, sp.w, { c: C.green, s: 15, w: 800, a: 'start' })}${T(x - 12, y + h / 2 + 5, sp.h, { c: C.red, s: 15, w: 800, a: 'end' })}`;
    return svg(W, H, s, 'sm');
  }
  function table(sp) { return `<div class="mt"><table><thead><tr>${sp.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${sp.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
  function vis(el, sp) {
    if (!sp) return;
    if (sp.t === 'graph') { const d = document.createElement('div'); el.appendChild(d); if (window.WDCalc) window.WDCalc.graph(d, { exprs: sp.exprs, view: sp.view, height: sp.h || 240 }); return; }
    const html = sp.t === 'numline' ? numline(sp) : sp.t === 'frac' ? fracbars(sp) : sp.t === 'grid' ? grid(sp) : sp.t === 'tri' ? tri(sp) : sp.t === 'circle' ? circ(sp) : sp.t === 'angles' ? angles(sp) : sp.t === 'bars' ? bars(sp) : sp.t === 'box' ? box(sp) : sp.t === 'table' ? table(sp) : sp.t === 'f' ? `<div class="mf">${sp.f}</div>` : '';
    const d = document.createElement('div'); d.className = 'mvw'; d.innerHTML = html; el.appendChild(d);
  }

  /* ───────── savol andozalari ───────── */
  const G = {};
  /* 0 — Noldan asoslar */
  G.ops = () => {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), k = pick([0, 1, 2]);
    if (k === 0) return MC(`${a} + ${b} × ${c} = ?`, a + b * c, [(a + b) * c, a * b + c, a + b + c], [`Avval ko'paytirish: ${b} × ${c} = ${b * c}.`, `Keyin qo'shish: ${a} + ${b * c} = ${a + b * c}.`, `Xato yo'l: chapdan o'ngga hisoblasak (${a} + ${b}) × ${c} = ${(a + b) * c} chiqadi — bu noto'g'ri.`]);
    if (k === 1) return MC(`(${a} + ${b}) × ${c} = ?`, (a + b) * c, [a + b * c, a * c + b, a + b + c], [`Qavs ichidagi amal birinchi: ${a} + ${b} = ${a + b}.`, `Keyin ko'paytirish: ${a + b} × ${c} = ${(a + b) * c}.`]);
    const d = c * ri(2, 5); return NUM(`${d} ÷ ${c} + ${a}² = ?`, d / c + a * a, [`Daraja: ${a}² = ${a} × ${a} = ${a * a}.`, `Bo'lish: ${d} ÷ ${c} = ${d / c}.`, `Qo'shish: ${d / c} + ${a * a} = ${d / c + a * a}.`]);
  };
  G.neg = () => {
    const k = pick([0, 1, 2, 3]), a = ri(2, 12), b = ri(2, 12);
    if (k === 0) { const r = -a + b; return NUM(`−${a} + ${b} = ?`, r, [`Son o'qida −${a} dan boshlab o'ngga ${b} qadam yuramiz.`, `Natija: ${N(r)}.`], { vis: { t: 'numline', from: Math.min(-a, r) - 1, to: Math.max(0, r) + 1, marks: [{ v: -a, label: N(-a) }], jumps: [{ from: -a, to: r, label: '+' + b }] } }); }
    if (k === 1) { const r = a - (-b); return NUM(`${a} − (−${b}) = ?`, r, [`Manfiy sonni ayirish — musbat sonni qo'shish bilan bir xil: ${a} − (−${b}) = ${a} + ${b}.`, `Natija: ${r}.`]); }
    if (k === 2) { const r = -a * b; return MC(`(−${a}) × ${b} = ?`, N(r), [N(-r), N(-a - b), N(a + b)], [`Ishoralar har xil (− va +) bo'lsa, ko'paytma manfiy.`, `${a} × ${b} = ${a * b}, demak javob ${N(r)}.`]); }
    const r = a * b; return MC(`(−${a}) × (−${b}) = ?`, N(r), [N(-r), N(-a - b), N(a - b)], [`Ikki manfiy sonning ko'paytmasi musbat.`, `${a} × ${b} = ${r}.`]);
  };
  G.frac = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const b = pick([2, 3, 4, 5, 6]), d = pick([2, 3, 4, 6, 8].filter((x) => x !== b)), a = ri(1, b - 1), c = ri(1, d - 1), L = b * d / gcd(b, d); return NUM(`${a}/${b} + ${c}/${d} = ? (kasr shaklida yozing)`, a / b + c / d, [`Umumiy maxraj: ${b} va ${d} uchun ${L}.`, `${a}/${b} = ${a * L / b}/${L}, ${c}/${d} = ${c * L / d}/${L}.`, `Suratlarni qo'shamiz: ${a * L / b + c * L / d}/${L} = ${fr(a * L / b + c * L / d, L)}.`], { ansText: fr(a * L / b + c * L / d, L), vis: { t: 'frac', rows: [{ n: a * L / b, d: L, label: `${a}/${b}` }, { n: c * L / d, d: L, label: `${c}/${d}`, col: C.orange }] } }); }
    if (k === 1) { const a = ri(1, 5), b = ri(2, 7), c = ri(1, 5), d = ri(2, 7); return NUM(`${a}/${b} × ${c}/${d} = ?`, (a * c) / (b * d), [`Kasrlarni ko'paytirishda suratni suratga, maxrajni maxrajga ko'paytiramiz: (${a}×${c})/(${b}×${d}) = ${a * c}/${b * d}.`, `Qisqartiramiz: ${fr(a * c, b * d)}.`], { ansText: fr(a * c, b * d) }); }
    const a = ri(1, 6), b = ri(2, 7), c = ri(1, 6), d = ri(2, 7); return NUM(`${a}/${b} ÷ ${c}/${d} = ?`, (a * d) / (b * c), [`Kasrga bo'lish — teskari kasrga ko'paytirish: ${a}/${b} × ${d}/${c}.`, `= ${a * d}/${b * c} = ${fr(a * d, b * c)}.`], { ansText: fr(a * d, b * c) });
  };
  G.pct = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const p = pick([10, 20, 25, 30, 40, 50, 15, 75]), n = pick([40, 60, 80, 120, 200, 360, 500]); return NUM(`${n} ning ${p}% i nechaga teng?`, n * p / 100, [`Foiz — yuzdan bir qism: ${p}% = ${p}/100 = ${dec(p / 100)}.`, `${n} × ${dec(p / 100)} = ${dec(n * p / 100)}.`], { vis: { t: 'grid', cols: 10, rows: 10, fill: p } }); }
    if (k === 1) { const [a, b] = pick([[1, 4], [3, 4], [1, 5], [2, 5], [1, 2], [3, 5], [7, 10], [1, 8]]); return NUM(`${a}/${b} kasr necha foiz?`, a / b * 100, [`Kasrni o'nli kasrga aylantiramiz: ${a} ÷ ${b} = ${dec(a / b, 3)}.`, `100 ga ko'paytiramiz: ${dec(a / b * 100, 1)}%.`]); }
    const a = ri(11, 99) / 10, b = ri(2, 9); return NUM(`${dec(a, 1)} × ${b} = ?`, a * b, [`O'nli kasrsiz ko'paytiramiz: ${Math.round(a * 10)} × ${b} = ${Math.round(a * 10) * b}.`, `Vergul bitta xonaga ko'chadi: ${dec(a * b, 1)}.`]);
  };
  G.pow = () => {
    const k = pick([0, 1, 2, 3]);
    if (k === 0) { const a = ri(2, 5), n = ri(2, 4); return NUM(`${a}^${n} = ?`, a ** n, [`${a}^${n} — ${a} ni o'ziga ${n} marta ko'paytirish: ${Array(n).fill(a).join(' × ')}.`, `= ${a ** n}.`]); }
    if (k === 1) { const r = ri(2, 15); return NUM(`√${r * r} = ?`, r, [`Kvadrat ildiz: qaysi son o'ziga ko'paytirilsa ${r * r} chiqadi?`, `${r} × ${r} = ${r * r}, demak √${r * r} = ${r}.`]); }
    if (k === 2) { const s = pick([2, 3, 5]), m = pick([2, 3, 4, 5]); return MC(`√${s * m * m} ni soddalashtiring`, `${m}√${s}`, [`${s}√${m}`, `${m * s}√${m}`, `${m}√${s * m}`], [`Ichidan to'liq kvadrat ajratamiz: ${s * m * m} = ${m * m} × ${s}.`, `√(${m * m} × ${s}) = √${m * m} × √${s} = ${m}√${s}.`]); }
    const n = ri(0, 1); return NUM(n ? `${ri(2, 9)}^0 = ?` : `2^(−2) = ? (kasr yoki o'nli kasr)`, n ? 1 : 0.25, n ? [`Noldan farqli istalgan sonning 0-darajasi 1 ga teng.`] : [`Manfiy daraja — teskari son: 2^(−2) = 1/2² = 1/4.`], { ansText: n ? '1' : '1/4' });
  };
  G.expr = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const a = nz(-5, 6), b = nz(-9, 9), x = nz(-4, 5); return NUM(`x = ${N(x)} bo'lsa, ${lin(a, b)} ning qiymati?`, a * x + b, [`x o'rniga ${P(x)} qo'yamiz: ${N(a)} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)}.`, `${N(a * x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(a * x + b)}.`]); }
    if (k === 1) { const a = ri(2, 7), b = ri(2, 7), c = nz(-6, 6), d = nz(-6, 6); return MC(`(${lin(a, c)}) + (${lin(b, d)}) ni soddalashtiring`, lin(a + b, c + d), [lin(a + b, c - d), lin(a * b, c + d), lin(a + b + c + d, 0)], [`O'xshash hadlarni guruhlaymiz: x li hadlar — ${a}x + ${b}x = ${a + b}x.`, `Sonlar: ${N(c)} + ${P(d)} = ${N(c + d)}.`, `Javob: ${lin(a + b, c + d)}.`]); }
    const a = ri(2, 6), b = nz(-7, 7), c = ri(2, 5); return MC(`${c}(${lin(a, b)}) ni qavsdan oching`, lin(c * a, c * b), [lin(c * a, b), lin(a, c * b), lin(c + a, c + b)], [`Qavs oldidagi son qavs ichidagi HAR BIR hadga ko'paytiriladi.`, `${c} × ${a}x = ${c * a}x, ${c} × ${P(b)} = ${N(c * b)}.`, `Javob: ${lin(c * a, c * b)}.`]);
  };
  /* 1 — Algebra */
  G.lin1 = () => {
    const k = pick([0, 1, 2]), x = nz(-9, 12);
    if (k === 0) { const a = nz(-6, 9), b = nz(-15, 15), c = a * x + b; return NUM(`${lin(a, b)} = ${N(c)}. x = ?`, x, [`${b > 0 ? `Ikki tomondan ${b} ni ayiramiz` : `Ikki tomonga ${-b} ni qo'shamiz`}: ${N(a)}x = ${N(c - b)}.`, `Ikki tomonni ${P(a)} ga bo'lamiz: x = ${N(c - b)} ÷ ${P(a)} = ${N(x)}.`, `Tekshirish: ${N(a)} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(c)}. To'g'ri.`]); }
    if (k === 1) { const a = ri(2, 6), b = nz(-6, 6), c = a * (x + b); return NUM(`${a}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${N(c)}. x = ?`, x, [`Ikki tomonni ${a} ga bo'lamiz: x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(c / a)}.`, `${b > 0 ? `${b} ni ayiramiz` : `${-b} ni qo'shamiz`}: x = ${N(x)}.`]); }
    const a = ri(3, 9), c = ri(1, a - 1), b = nz(-12, 12), d = (a - c) * x + b; return NUM(`${lin(a, b)} = ${lin(c, d)}. x = ?`, x, [`x li hadlarni chapga, sonlarni o'ngga o'tkazamiz: ${a}x − ${c}x = ${N(d)} − ${P(b)}.`, `${a - c}x = ${N(d - b)}.`, `x = ${N(d - b)} ÷ ${a - c} = ${N(x)}.`]);
  };
  G.ineq = () => {
    const a = nz(-6, 6), x = nz(-8, 8), b = nz(-10, 10), c = a * x + b, rel = pick(['<', '>', '≤', '≥']);
    const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, r2 = a < 0 ? flip[rel] : rel;
    return MC(`${lin(a, b)} ${rel} ${N(c)} tengsizlikni yeching`, `x ${r2} ${N(x)}`, [`x ${flip[r2]} ${N(x)}`, `x ${r2} ${N(-x)}`, `x ${flip[r2]} ${N(-x)}`],
      [`${b > 0 ? `${b} ni ayiramiz` : `${-b} ni qo'shamiz`}: ${N(a)}x ${rel} ${N(c - b)}.`, a < 0 ? `Manfiy songa (${N(a)}) bo'lamiz — tengsizlik belgisi teskari aylanadi: x ${r2} ${N(x)}.` : `${a} ga bo'lamiz (musbat son — belgi o'zgarmaydi): x ${r2} ${N(x)}.`],
      { vis: { t: 'numline', from: x - 5, to: x + 5, ray: [{ at: x, dir: r2.includes('>') || r2.includes('≥') ? 1 : -1, closed: r2.includes('≤') || r2.includes('≥') }] } });
  };
  G.slope = () => {
    const m = nz(-4, 4), b = nz(-6, 6), k = pick([0, 1, 2]);
    if (k === 0) return MC(`y = ${lin(m, b)} to'g'ri chizig'ining qiyaligi (slope) qancha?`, N(m), [N(b), N(-m), fr(1, m)], [`y = mx + b ko'rinishida m — qiyalik, b — y o'qini kesish nuqtasi.`, `Bu yerda m = ${N(m)}.`]);
    if (k === 1) return MC(`y = ${lin(m, b)} to'g'ri chizig'i y o'qini qaysi nuqtada kesadi?`, `(0, ${N(b)})`, [`(${N(b)}, 0)`, `(0, ${N(m)})`, `(0, ${N(-b)})`], [`y o'qida x = 0. x = 0 ni qo'yamiz: y = ${N(m)}·0 ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(b)}.`, `Nuqta: (0, ${N(b)}).`], { vis: { t: 'graph', exprs: [`y=${m}x+${b}`.replace('+-', '-')], view: { x: 0, y: 0, s: 18 } } });
    const x = nz(-4, 4); return NUM(`y = ${lin(m, b)} bo'lsa, x = ${N(x)} da y = ?`, m * x + b, [`x o'rniga ${P(x)}: y = ${N(m)} × ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(m * x + b)}.`]);
  };
  G.twopt = () => {
    const x1 = nz(-5, 4), y1 = nz(-5, 5), m = nz(-3, 3), dx = ri(1, 4), x2 = x1 + dx, y2 = y1 + m * dx, b = y1 - m * x1, k = pick([0, 1]);
    if (k === 0) return NUM(`(${N(x1)}, ${N(y1)}) va (${N(x2)}, ${N(y2)}) nuqtalardan o'tuvchi to'g'ri chiziqning qiyaligi?`, m, [`Qiyalik = (y₂ − y₁) / (x₂ − x₁).`, `= (${N(y2)} − ${P(y1)}) / (${N(x2)} − ${P(x1)}) = ${N(y2 - y1)} / ${dx} = ${N(m)}.`], { vis: { t: 'graph', exprs: [`(${x1},${y1}),(${x2},${y2})`, `y=${m}x+${b}`.replace('+-', '-')], view: { x: (x1 + x2) / 2, y: (y1 + y2) / 2, s: 18 } } });
    return MC(`(${N(x1)}, ${N(y1)}) va (${N(x2)}, ${N(y2)}) nuqtalardan o'tuvchi to'g'ri chiziq tenglamasi`, `y = ${lin(m, b)}`, [`y = ${lin(m, -b)}`, `y = ${lin(-m, b)}`, `y = ${lin(b, m)}`], [`Qiyalik: m = ${N(y2 - y1)} / ${dx} = ${N(m)}.`, `b ni topamiz: ${N(y1)} = ${N(m)} × ${P(x1)} + b, b = ${N(b)}.`, `Tenglama: y = ${lin(m, b)}.`]);
  };
  G.sys = () => {
    const x = nz(-5, 6), y = nz(-5, 6); let a1 = nz(-3, 4), b1 = nz(-3, 4), a2 = nz(-3, 4), b2 = nz(-3, 4);
    while (a1 * b2 - a2 * b1 === 0) { a2 = nz(-3, 4); b2 = nz(-3, 4); }
    const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, eq = (a, b, c) => `${lin(a, 0)} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y = ${N(c)}`;
    return MC(`Sistemaning yechimi (x, y):\n${eq(a1, b1, c1)}\n${eq(a2, b2, c2)}`, `(${N(x)}, ${N(y)})`, [`(${N(y)}, ${N(x)})`, `(${N(-x)}, ${N(y)})`, `(${N(x)}, ${N(-y)})`],
      [`Grafik usul: ikkala to'g'ri chiziq kesishgan nuqta — yechim.`, `Tekshirish: ${N(a1)}·${P(x)} + ${N(b1)}·${P(y)} = ${N(c1)} va ${N(a2)}·${P(x)} + ${N(b2)}·${P(y)} = ${N(c2)}. Ikkalasi ham bajariladi.`, `Kalkulyatorda ikkala tenglamani kiriting va kesishish nuqtasini bosing.`],
      { calcView: { x, y, s: 24 }, calc: [`y=(${c1}-(${a1})x)/(${b1})`, `y=(${c2}-(${a2})x)/(${b2})`] });
  };
  G.word = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const f = pick([5, 8, 10, 15, 20]), r = pick([2, 3, 4, 6]), n = ri(3, 15), t = f + r * n; return NUM(`Taksi chaqirish ${f} ming so'm, har kilometr ${r} ming so'm. Yo'l ${t} ming so'm bo'ldi. Necha km yurilgan?`, n, [`Tenglama tuzamiz: ${f} + ${r}k = ${t} (k — kilometr).`, `${r}k = ${t - f}.`, `k = ${n}.`]); }
    if (k === 1) { const w = ri(3, 12), l = w + ri(2, 8), p = 2 * (w + l); return NUM(`To'g'ri to'rtburchakning bo'yi enidan ${l - w} sm uzun, perimetri ${p} sm. Eni necha sm?`, w, [`Eni — x, bo'yi — x + ${l - w}.`, `Perimetr: 2(x + x + ${l - w}) = ${p} → 2x + ${l - w} = ${p / 2}.`, `2x = ${p / 2 - (l - w)}, x = ${w}.`]); }
    const a = ri(8, 15), d = ri(20, 30); return NUM(`Otaning yoshi o'g'lining yoshidan ${d} yosh katta, ikkalasining yoshi yig'indisi ${2 * a + d}. O'g'il necha yoshda?`, a, [`O'g'il — x, ota — x + ${d}.`, `x + x + ${d} = ${2 * a + d} → 2x = ${2 * a}.`, `x = ${a}.`]);
  };
  /* 2 — Advanced Math */
  G.factor = () => {
    const p = nz(-7, 7), q = nz(-7, 7), k = pick([0, 1]);
    const f = (v) => `(x ${v < 0 ? '−' : '+'} ${Math.abs(v)})`;
    if (k === 0) return MC(`${f(p)}${f(q)} ni qavsdan oching`, quad(1, p + q, p * q), [quad(1, p * q, p + q), quad(1, p + q, -p * q), quad(1, -(p + q), p * q)], [`Har bir hadni har biriga ko'paytiramiz: x·x + x·${P(q)} + ${P(p)}·x + ${P(p)}·${P(q)}.`, `= x² + ${N(p + q)}x + ${N(p * q)}.`]);
    return MC(`${quad(1, p + q, p * q)} ni ko'paytuvchilarga ajrating`, `${f(p)}${f(q)}`, [`${f(-p)}${f(-q)}`, `${f(p)}${f(-q)}`, `${f(p + q)}${f(1)}`], [`Ko'paytmasi ${N(p * q)}, yig'indisi ${N(p + q)} bo'lgan ikki sonni izlaymiz.`, `Bular ${N(p)} va ${N(q)}: ${P(p)} × ${P(q)} = ${N(p * q)}, ${P(p)} + ${P(q)} = ${N(p + q)}.`, `Javob: ${f(p)}${f(q)}.`]);
  };
  G.quad = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const r1 = nz(-6, 6), r2 = nz(-6, 6), b = -(r1 + r2), c = r1 * r2; const big = Math.max(r1, r2); return NUM(`${quad(1, b, c)} = 0 tenglamaning katta ildizi?`, big, [`Ko'paytuvchilarga ajratamiz: (x ${r1 < 0 ? '+' : '−'} ${Math.abs(r1)})(x ${r2 < 0 ? '+' : '−'} ${Math.abs(r2)}) = 0.`, `Har bir qavs 0 ga teng bo'lishi mumkin: x = ${N(r1)} yoki x = ${N(r2)}.`, `Kattasi: ${N(big)}.`], { vis: { t: 'graph', exprs: [`y=x^2${b ? (b > 0 ? '+' : '') + b + 'x' : ''}${c ? (c > 0 ? '+' : '') + c : ''}`], view: { x: (r1 + r2) / 2, y: 0, s: 16 } } }); }
    if (k === 1) { const h = nz(-5, 5), kk = nz(-6, 6), a = pick([1, -1, 2]); return MC(`y = ${a === 1 ? '' : a === -1 ? '−' : a}(x ${h < 0 ? '+' : '−'} ${Math.abs(h)})² ${kk < 0 ? '−' : '+'} ${Math.abs(kk)} parabolaning uchi (vertex)?`, `(${N(h)}, ${N(kk)})`, [`(${N(-h)}, ${N(kk)})`, `(${N(h)}, ${N(-kk)})`, `(${N(kk)}, ${N(h)})`], [`y = a(x − h)² + k ko'rinishida uch — (h, k).`, `Qavs ichida "x ${h < 0 ? '+' : '−'} ${Math.abs(h)}" — demak h = ${N(h)} (belgi teskari!).`, `k = ${N(kk)}. Uchi: (${N(h)}, ${N(kk)}).`], { vis: { t: 'graph', exprs: [`y=${a}(x-${h})^2+${kk}`.replace('--', '+').replace('+-', '-')], view: { x: h, y: kk, s: 16 } } }); }
    const a = pick([1, 2, 1]), b = ri(-8, 8), c = ri(-8, 8), D = b * b - 4 * a * c; return MC(`${quad(a, b, c)} = 0 tenglama nechta haqiqiy yechimga ega?`, D > 0 ? '2 ta' : D === 0 ? '1 ta' : 'Yechimi yo\'q', ['2 ta', '1 ta', 'Yechimi yo\'q', 'Cheksiz ko\'p'].filter((v) => v !== (D > 0 ? '2 ta' : D === 0 ? '1 ta' : 'Yechimi yo\'q')), [`Diskriminant: D = b² − 4ac = ${P(b)}² − 4·${a}·${P(c)} = ${N(D)}.`, `D > 0 — 2 yechim, D = 0 — 1 yechim, D < 0 — haqiqiy yechim yo'q.`, `D = ${N(D)}, demak: ${D > 0 ? '2 ta' : D === 0 ? '1 ta' : 'yechim yo\'q'}.`]);
  };
  G.func = () => {
    const k = pick([0, 1, 2]), a = nz(-4, 5), b = nz(-6, 6);
    if (k === 0) { const x = nz(-4, 4), c = ri(1, 3); return NUM(`f(x) = ${c === 1 ? '' : c}x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x bo'lsa, f(${N(x)}) = ?`, c * x * x + a * x, [`x o'rniga ${P(x)}: ${c === 1 ? '' : c + '·'}${P(x)}² ${a < 0 ? '−' : '+'} ${Math.abs(a)}·${P(x)}.`, `= ${c * x * x} ${a * x < 0 ? '−' : '+'} ${Math.abs(a * x)} = ${N(c * x * x + a * x)}.`]); }
    if (k === 1) { const c = ri(2, 4), x = nz(-3, 3), g = c * x; return NUM(`f(x) = ${lin(a, b)} va g(x) = ${c}x bo'lsa, f(g(${N(x)})) = ?`, a * g + b, [`Avval ichkisi: g(${N(x)}) = ${c}·${P(x)} = ${N(g)}.`, `Keyin f(${N(g)}) = ${N(a)}·${P(g)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(a * g + b)}.`]); }
    const xs = [0, 1, 2, 3]; return NUM(`Jadvaldagi f chiziqli funksiya. f(5) = ?`, a * 5 + b, [`x bittaga oshganda f(x) ${N(a)} ga o'zgaryapti — bu qiyalik.`, `f(0) = ${N(b)}, demak f(x) = ${lin(a, b)}.`, `f(5) = ${N(a)}·5 ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(5 * a + b)}.`], { vis: { t: 'table', head: ['x', ...xs.map(String)], rows: [['f(x)', ...xs.map((x) => N(a * x + b))]] } });
  };
  G.expo = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const P0 = pick([100, 200, 500, 1000]), r = pick([10, 20, 50]), t = ri(2, 3); const v = P0 * (1 + r / 100) ** t; return NUM(`Bakteriyalar soni har soatda ${r}% ga oshadi. Boshida ${P0} ta. ${t} soatdan keyin nechta? (eng yaqin butun songa)`, Math.round(v), [`Har soatda son ${dec(1 + r / 100)} ga ko'payadi (100% + ${r}%).`, `${P0} × ${dec(1 + r / 100)}^${t} = ${dec(v)}.`, `Butun songa yaxlitlaymiz: ${Math.round(v)}.`]); }
    if (k === 1) { const r = pick([3, 5, 8, 12, 15]), up = pick([true, false]), f = up ? 1 + r / 100 : 1 - r / 100; return MC(`y = 500(${dec(f)})^t. Bu funksiya qanday o'zgaradi?`, `${up ? 'Har yili ' + r + '% o\'sadi' : 'Har yili ' + r + '% kamayadi'}`, [`${up ? 'Har yili ' + r + '% kamayadi' : 'Har yili ' + r + '% o\'sadi'}`, `Har yili ${dec(f * 100)}% o'sadi`, `Har yili ${r} ta o'sadi`], [`Asos (qavs ichidagi son) ${dec(f)}. ${up ? '1 dan katta — o\'sish' : '1 dan kichik — kamayish'}.`, `${up ? `${dec(f)} − 1 = ${dec(f - 1)} = ${r}%` : `1 − ${dec(f)} = ${dec(1 - f)} = ${r}%`}.`]); }
    const a = pick([2, 3]), n = ri(2, 4); return MC(`Qaysi funksiya ko'rsatkichli (eksponensial)?`, `y = 3·${a}^x`, [`y = 3x + ${a}`, `y = ${a}x²`, `y = x^${n}`], [`Ko'rsatkichli funksiyada o'zgaruvchi x DARAJADA turadi: y = a·b^x.`, `Faqat y = 3·${a}^x shunday.`]);
  };
  G.rules = () => {
    const a = ri(2, 7), b = ri(2, 6), k = pick([0, 1, 2, 3]);
    if (k === 0) return MC(`x^${a} · x^${b} = ?`, `x^${a + b}`, [`x^${a * b}`, `x^${Math.abs(a - b) || 1}`, `2x^${a + b}`], [`Asoslari bir xil darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: ${a} + ${b} = ${a + b}.`]);
    if (k === 1) return MC(`(x^${a})^${b} = ?`, `x^${a * b}`, [`x^${a + b}`, `x^${a}${b}`, `${b}x^${a}`], [`Darajani darajaga oshirganda ko'rsatkichlar ko'paytiriladi: ${a} × ${b} = ${a * b}.`]);
    if (k === 2) { const c = a + b; return MC(`x^${c} / x^${b} = ?`, `x^${a}`, [`x^${c + b}`, `x^${c * b}`, `x^${(c / b).toFixed(0)}`], [`Bo'lishda ko'rsatkichlar ayiriladi: ${c} − ${b} = ${a}.`]); }
    const base = pick([[8, 3], [27, 3], [16, 4], [4, 2], [9, 2]]), [nn, root] = base, m = pick([1, 2]); const v = Math.round(Math.pow(nn, m / root)); return NUM(`${nn}^(${m}/${root}) = ?`, v, [`Kasr ko'rsatkich: maxraj — ildiz, surat — daraja.`, `${root === 2 ? '√' : root + '-darajali ildiz '}${nn} = ${Math.round(Math.pow(nn, 1 / root))}.`, `${Math.round(Math.pow(nn, 1 / root))}^${m} = ${v}.`]);
  };
  /* 3 — Ma'lumotlar tahlili */
  G.ratio = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const a = ri(2, 9), b = ri(2, 9), m = ri(2, 6); return NUM(`${a}/${b} = x/${b * m}. x = ?`, a * m, [`Maxraj ${b} dan ${b * m} ga ${m} marta oshdi.`, `Surat ham ${m} marta oshadi: x = ${a} × ${m} = ${a * m}.`, `Boshqa usul: ko'ndalang ko'paytirish — ${b}x = ${a} × ${b * m}.`]); }
    if (k === 1) { const v = pick([40, 50, 60, 72, 90]), t = pick([2, 3, 1.5]); return NUM(`Mashina soatiga ${v} km tezlikda ${t} soat yurdi. Necha km yo'l bosdi?`, v * t, [`Masofa = tezlik × vaqt.`, `${v} × ${dec(t, 1)} = ${dec(v * t, 1)} km.`]); }
    const km = ri(2, 9) + pick([0, 0.5]); return NUM(`${dec(km, 1)} km necha metr?`, km * 1000, [`1 km = 1000 m.`, `${dec(km, 1)} × 1000 = ${km * 1000} m.`]);
  };
  G.pchg = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const p = pick([100, 200, 400, 250, 80]) * 1000, r = pick([10, 20, 25, 30]), up = pick([true, false]); const v = p * (1 + (up ? r : -r) / 100); return NUM(`Narx ${p.toLocaleString('ru-RU')} so'm edi, ${r}% ${up ? 'oshdi' : 'chegirma qilindi'}. Yangi narx (so'm)?`, v, [`${up ? 'Oshish' : 'Chegirma'}: ${p} × ${r}/100 = ${p * r / 100}.`, `${p} ${up ? '+' : '−'} ${p * r / 100} = ${v}.`, `Qisqa yo'l: ${p} × ${dec(1 + (up ? r : -r) / 100)} = ${v}.`]); }
    if (k === 1) { const a = pick([40, 50, 80, 120, 200]), r = pick([10, 25, 50, 20]), b = a * (1 + r / 100); return NUM(`Qiymat ${a} dan ${b} ga oshdi. Necha foizga oshdi?`, r, [`O'zgarish: ${b} − ${a} = ${b - a}.`, `Foiz o'zgarish = o'zgarish / ESKI qiymat × 100% = ${b - a}/${a} × 100% = ${r}%.`]); }
    const r = pick([10, 20, 50]); return MC(`Narx avval ${r}% oshdi, keyin ${r}% kamaydi. Umumiy natija?`, `${dec(r * r / 100, 1)}% kamaydi`, ['O\'zgarmadi', `${dec(r * r / 100, 1)}% oshdi`, `${2 * r}% kamaydi`], [`Narxni 100 deb olamiz. ${r}% oshish: ${100 + r}.`, `${r}% kamayish: ${100 + r} × ${dec(1 - r / 100)} = ${dec((100 + r) * (1 - r / 100), 2)}.`, `100 dan ${dec(r * r / 100, 1)} kam — ${dec(r * r / 100, 1)}% kamaydi. Foizlar har xil asosdan hisoblangani uchun bir-birini yo'qotmaydi.`]);
  };
  G.stats = () => {
    const n = pick([5, 7, 6]), xs = Array.from({ length: n }, () => ri(2, 20)), s = [...xs].sort((a, b) => a - b), sum = xs.reduce((a, b) => a + b, 0), k = pick([0, 1, 2]);
    if (k === 0) { const adj = (n * Math.ceil(sum / n)) - sum; xs[0] += adj; const s2 = xs.reduce((a, b) => a + b, 0); return NUM(`Sonlar: ${xs.join(', ')}. O'rtacha qiymat (mean)?`, s2 / n, [`Yig'indi: ${xs.join(' + ')} = ${s2}.`, `Sonlar soni: ${n}.`, `O'rtacha = ${s2} ÷ ${n} = ${dec(s2 / n)}.`]); }
    if (k === 1) { const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return NUM(`Sonlar: ${xs.join(', ')}. Mediana?`, med, [`Avval tartiblaymiz: ${s.join(', ')}.`, n % 2 ? `O'rtadagi (${(n + 1) / 2}-) son: ${med}.` : `O'rtada ikki son: ${s[n / 2 - 1]} va ${s[n / 2]}. Ularning o'rtachasi: ${dec(med, 1)}.`]); }
    return NUM(`Sonlar: ${xs.join(', ')}. Oraliq (range)?`, s[n - 1] - s[0], [`Oraliq = eng katta − eng kichik.`, `${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}.`]);
  };
  G.prob = () => {
    const k = pick([0, 1]);
    if (k === 0) { const r = ri(2, 8), b = ri(2, 8), g = ri(1, 6), t = r + b + g; return NUM(`Xaltada ${r} ta qizil, ${b} ta ko'k va ${g} ta yashil shar bor. Tasodifan olingan shar ko'k bo'lish ehtimoli?`, b / t, [`Ehtimollik = qulay holatlar / barcha holatlar.`, `Ko'k sharlar: ${b}, jami: ${r} + ${b} + ${g} = ${t}.`, `P = ${b}/${t} = ${fr(b, t)}.`], { ansText: fr(b, t) }); }
    const a = ri(10, 30), b = ri(10, 30), c = ri(10, 30), d = ri(10, 30);
    return NUM(`Jadvaldan: tasodifan tanlangan o'quvchi qiz bo'lsa, uning sport bilan shug'ullanish ehtimoli?`, c / (c + d), [`Shart "qiz bo'lsa" — faqat qizlar qatoriga qaraymiz: jami ${c + d}.`, `Ulardan sport bilan shug'ullanadiganlar: ${c}.`, `P = ${c}/${c + d} = ${fr(c, c + d)}.`], { ansText: fr(c, c + d), vis: { t: 'table', head: ['', 'Sport', 'Sportsiz', 'Jami'], rows: [["O'g'il", a, b, a + b], ['Qiz', c, d, c + d], ['Jami', a + c, b + d, a + b + c + d]] } });
  };
  G.data = () => {
    const k = pick([0, 1]);
    if (k === 0) { const l = ['Du', 'Se', 'Ch', 'Pa', 'Ju'], v = l.map(() => ri(2, 12) * 5), i = ri(0, 4); let j = ri(0, 4); while (j === i) j = ri(0, 4); return NUM(`Diagrammada kunlik sotuvlar. ${l[i]} va ${l[j]} kunlari sotuvlar farqi (musbat son)?`, Math.abs(v[i] - v[j]), [`${l[i]}: ${v[i]}, ${l[j]}: ${v[j]}.`, `Farq: |${v[i]} − ${v[j]}| = ${Math.abs(v[i] - v[j])}.`], { vis: { t: 'bars', l, v } }); }
    const m = pick([2, 3, 1.5, 0.5]), b = ri(5, 20), x = ri(10, 30); return NUM(`Eng mos to'g'ri chiziq (line of best fit): y = ${dec(m, 1)}x + ${b}. x = ${x} da bashorat qilingan y?`, m * x + b, [`x = ${x} ni qo'yamiz: y = ${dec(m, 1)} × ${x} + ${b}.`, `= ${dec(m * x)} + ${b} = ${dec(m * x + b)}.`], { vis: { t: 'graph', exprs: [`y=${m}x+${b}`], view: { x: x, y: m * x + b, s: 4 } } });
  };
  /* 4 — Geometriya va trigonometriya */
  G.ang = () => {
    const k = pick([0, 1, 2, 3]), a = ri(25, 155);
    if (k === 0) return NUM(`Ikki burchak qo'shni (to'g'ri chiziq hosil qiladi). Biri ${a}°. Ikkinchisi necha gradus?`, 180 - a, [`Qo'shni burchaklar yig'indisi 180°.`, `180° − ${a}° = ${180 - a}°.`]);
    if (k === 1) { const b = ri(30, 100), c = ri(20, 150 - b); return NUM(`Uchburchakning ikki burchagi ${b}° va ${c}°. Uchinchisi?`, 180 - b - c, [`Uchburchak burchaklari yig'indisi 180°.`, `180° − ${b}° − ${c}° = ${180 - b - c}°.`]); }
    if (k === 2) return NUM(`ℓ₁ ∥ ℓ₂. Rasmdagi x burchak necha gradus?`, a, [`Parallel chiziqlarni kesuvchi kesganda mos (corresponding) burchaklar teng.`, `x = ${a}°.`], { vis: { t: 'angles', labels: [[1, 'tr', a + '°'], [2, 'tr', 'x', C.blue]] } });
    return NUM(`ℓ₁ ∥ ℓ₂. Rasmdagi x burchak necha gradus?`, 180 - a, [`x va ${a}° — bir tomonli ichki burchaklar, yig'indisi 180°.`, `x = 180° − ${a}° = ${180 - a}°.`], { vis: { t: 'angles', labels: [[1, 'br', a + '°'], [2, 'tr', 'x', C.blue]] } });
  };
  G.pyth = () => {
    const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]), k = pick([0, 1, 2]);
    if (k === 0) return NUM(`To'g'ri burchakli uchburchak katetlari ${p} va ${q}. Gipotenuza?`, r, [`Pifagor teoremasi: a² + b² = c².`, `${p}² + ${q}² = ${p * p} + ${q * q} = ${r * r}.`, `c = √${r * r} = ${r}.`], { vis: { t: 'tri', a: String(q), b: String(p), c: 'c', w: 240, h: 240 * p / q } });
    if (k === 1) return NUM(`Gipotenuza ${r}, bir kateti ${p}. Ikkinchi kateti?`, q, [`a² + b² = c² → b² = c² − a².`, `${r}² − ${p}² = ${r * r} − ${p * p} = ${q * q}.`, `b = √${q * q} = ${q}.`], { vis: { t: 'tri', a: 'b', b: String(p), c: String(r), w: 240, h: 240 * p / q } });
    const s = ri(2, 9); return MC(`45°-45°-90° uchburchakning kateti ${s}. Gipotenuza?`, `${s}√2`, [`${2 * s}`, `${s}√3`, `${s * s}`], [`45-45-90 uchburchakda tomonlar nisbati 1 : 1 : √2.`, `Gipotenuza = kateti × √2 = ${s}√2.`]);
  };
  G.area = () => {
    const k = pick([0, 1, 2, 3]);
    if (k === 0) { const b = ri(4, 14), h = ri(3, 12); return NUM(`Uchburchak asosi ${b}, balandligi ${h}. Yuzasi?`, b * h / 2, [`Uchburchak yuzasi = (asos × balandlik) / 2.`, `(${b} × ${h}) / 2 = ${dec(b * h / 2, 1)}.`]); }
    if (k === 1) { const r = ri(2, 9); return MC(`Radiusi ${r} bo'lgan doiraning yuzasi?`, `${r * r}π`, [`${2 * r}π`, `${r}π`, `${2 * r * r}π`], [`Doira yuzasi: A = πr².`, `π × ${r}² = ${r * r}π.`, `Diqqat: 2πr — aylana uzunligi, yuza emas.`], { vis: { t: 'circle', r: 'r = ' + r } }); }
    if (k === 2) { const l = ri(2, 9), w = ri(2, 8), h = ri(2, 7); return NUM(`To'g'ri burchakli quti o'lchamlari ${l} × ${w} × ${h}. Hajmi?`, l * w * h, [`Hajm = uzunlik × eni × balandlik.`, `${l} × ${w} × ${h} = ${l * w * h}.`], { vis: { t: 'box', l: String(l), w: String(w), h: String(h) } }); }
    const r = ri(2, 6), h = ri(3, 10); return MC(`Silindr radiusi ${r}, balandligi ${h}. Hajmi?`, `${r * r * h}π`, [`${2 * r * h}π`, `${r * h}π`, `${r * r * h}`], [`Silindr hajmi = asos yuzasi × balandlik = πr²h.`, `π × ${r * r} × ${h} = ${r * r * h}π.`]);
  };
  G.circle = () => {
    const k = pick([0, 1, 2]);
    if (k === 0) { const h = nz(-6, 6), kk = nz(-6, 6), r = ri(2, 7); return MC(`(x ${h < 0 ? '+' : '−'} ${Math.abs(h)})² + (y ${kk < 0 ? '+' : '−'} ${Math.abs(kk)})² = ${r * r} aylananing markazi va radiusi?`, `markaz (${N(h)}, ${N(kk)}), r = ${r}`, [`markaz (${N(-h)}, ${N(-kk)}), r = ${r}`, `markaz (${N(h)}, ${N(kk)}), r = ${r * r}`, `markaz (${N(kk)}, ${N(h)}), r = ${r}`], [`Aylana tenglamasi: (x − h)² + (y − k)² = r², markaz (h, k).`, `Qavs ichidagi belgilar teskari olinadi: h = ${N(h)}, k = ${N(kk)}.`, `r² = ${r * r}, demak r = ${r}.`], { vis: { t: 'graph', exprs: [`(x-${h})^2+(y-${kk})^2=${r * r}`.replace(/--/g, '+'), `(${h},${kk})`], view: { x: h, y: kk, s: 14 } } }); }
    if (k === 1) { const r = ri(2, 10); return MC(`Radiusi ${r} bo'lgan aylana uzunligi?`, `${2 * r}π`, [`${r * r}π`, `${r}π`, `${4 * r}π`], [`Aylana uzunligi C = 2πr.`, `2 × π × ${r} = ${2 * r}π.`]); }
    const r = pick([6, 9, 12, 18]), a = pick([60, 90, 120, 30]);
    const pf = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? (n === 1 ? 'π' : `${n}π`) : `${n === 1 ? '' : n}π/${d}`; };
    return MC(`Radiusi ${r} bo'lgan aylanada ${a}° markaziy burchakka mos yoy uzunligi?`, pf(2 * r * a, 360), [pf(r * r * a, 360), pf(2 * r, 1), pf(r * a, 360)], [`Yoy — butun aylananing ${a}/360 qismi.`, `Aylana uzunligi: 2π·${r} = ${2 * r}π.`, `Yoy: ${2 * r}π × ${a}/360 = ${pf(2 * r * a, 360)}.`], { vis: { t: 'circle', arc: a, r: 'r = ' + r } });
  };
  G.trig = () => {
    const [o, a, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), fn = pick(['sin', 'cos', 'tan']), k = pick([0, 1]);
    if (k === 0) { const v = fn === 'sin' ? [o, h] : fn === 'cos' ? [a, h] : [o, a]; return MC(`Rasmdagi uchburchakda ${fn} A = ?`, `${v[0]}/${v[1]}`, [`${v[1]}/${v[0]}`, fn === 'sin' ? `${a}/${h}` : fn === 'cos' ? `${o}/${h}` : `${a}/${o}`, fn === 'tan' ? `${o}/${h}` : `${o}/${a}`], [`SOH-CAH-TOA: sin = qarshi/gipotenuza, cos = yondosh/gipotenuza, tan = qarshi/yondosh.`, `A burchakka qarshi katet ${o}, yondosh katet ${a}, gipotenuza ${h}.`, `${fn} A = ${v[0]}/${v[1]}.`], { vis: { t: 'tri', a: String(a), b: String(o), c: String(h), ang: 'A', w: 250, h: 250 * o / a } }); }
    const x = ri(10, 80); return NUM(`sin(${x}°) = cos(k°) bo'lsa, k = ? (0 < k < 90)`, 90 - x, [`To'g'ri burchakli uchburchakda o'tkir burchaklar yig'indisi 90°: sin(x) = cos(90° − x).`, `k = 90 − ${x} = ${90 - x}.`]);
  };

  /* ───────── darslar ───────── */
  const L = [];
  const add = (u, id, t, en, cards, worked, gens, calc) => L.push({ u, id, t, en, cards, worked, gens, calc });
  // 0. Noldan asoslar
  add(0, 'ops', 'Amallar tartibi', 'Order of operations', [
    { h: 'Qaysi amal birinchi?', p: "Bitta misolda bir nechta amal bo'lsa, ularni ma'lum tartibda bajaramiz. Aks holda bir misoldan har xil javob chiqadi. Tartib: <b>qavslar → darajalar → ko'paytirish va bo'lish → qo'shish va ayirish</b>.", v: { t: 'f', f: '( ) &nbsp;→&nbsp; x² &nbsp;→&nbsp; × ÷ &nbsp;→&nbsp; + −' } },
    { h: 'Bir pog\'onadagi amallar', p: "Ko'paytirish va bo'lish bir pog'onada turadi — ular chapdan o'ngga bajariladi. Qo'shish va ayirish ham shunday. Masalan: 12 ÷ 3 × 2 = 4 × 2 = 8 (12 ÷ 6 = 2 emas)." },
    { h: 'Misol', p: '3 + 4 × 2 da avval 4 × 2 = 8, keyin 3 + 8 = 11. Agar (3 + 4) × 2 bo\'lsa — qavs birinchi: 7 × 2 = 14.' }],
    { q: '20 − 2 × (3 + 1)² = ?', steps: ['Qavs: 3 + 1 = 4.', 'Daraja: 4² = 16.', "Ko'paytirish: 2 × 16 = 32.", 'Ayirish: 20 − 32 = −12.'] }, ['ops'], ['20-2*(3+1)^2']);
  add(0, 'neg', 'Manfiy sonlar', 'Negative numbers', [
    { h: 'Son o\'qi', p: "Nol o'ngida musbat, chapida manfiy sonlar. −3 son o'qida 0 dan 3 qadam chapda turadi. Qo'shish — o'ngga yurish, ayirish — chapga yurish.", v: { t: 'numline', from: -6, to: 6, marks: [{ v: -3, label: '−3' }, { v: 2, label: '2', col: '#12A26A' }] } },
    { h: 'Manfiy sonni ayirish', p: "Manfiy sonni ayirish — musbat sonni qo'shish: 5 − (−2) = 5 + 2 = 7. Ikki minus yonma-yon kelsa, plus bo'ladi." },
    { h: 'Ko\'paytirish va bo\'lishda ishoralar', p: "Ishoralar bir xil bo'lsa natija musbat, har xil bo'lsa manfiy.", v: { t: 'table', head: ['', '×', '', '='], rows: [['+', '×', '+', '+'], ['−', '×', '−', '+'], ['+', '×', '−', '−'], ['−', '×', '+', '−']] } }],
    { q: '−4 + 9 = ?', steps: ["Son o'qida −4 dan boshlaymiz.", "9 qadam o'ngga yuramiz: −3, −2, −1, 0, 1, 2, 3, 4, 5.", 'Javob: 5.'] }, ['neg']);
  add(0, 'frac', 'Kasrlar', 'Fractions', [
    { h: 'Kasr nima?', p: "Kasr — butunning qismi. 3/4 da maxraj (4) butun nechta teng bo'lakka bo'linganini, surat (3) nechtasi olinganini bildiradi.", v: { t: 'frac', rows: [{ n: 3, d: 4 }] } },
    { h: 'Qo\'shish va ayirish', p: "Maxrajlar bir xil bo'lishi kerak. Bo'lmasa, umumiy maxrajga keltiramiz: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.", v: { t: 'frac', rows: [{ n: 3, d: 6, label: '1/2' }, { n: 2, d: 6, label: '1/3', col: '#F97316' }, { n: 5, d: 6, label: '5/6', col: '#12A26A' }] } },
    { h: 'Ko\'paytirish va bo\'lish', p: "Ko'paytirish: surat × surat, maxraj × maxraj. Bo'lish: ikkinchi kasrni aylantirib ko'paytiramiz: 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6." }],
    { q: '2/3 + 1/4 = ?', steps: ['Umumiy maxraj: 12.', '2/3 = 8/12, 1/4 = 3/12.', '8/12 + 3/12 = 11/12.'] }, ['frac']);
  add(0, 'pct', "O'nli kasrlar va foizlar", 'Decimals and percents', [
    { h: 'Foiz — yuzdan bir qism', p: "% belgisi \"yuzdan\" degani: 25% = 25/100 = 0.25. Quyidagi 100 katakdan 25 tasi bo'yalgan.", v: { t: 'grid', cols: 10, rows: 10, fill: 25 } },
    { h: 'Sonning foizini topish', p: "Sonni o'nli kasrga aylantirilgan foizga ko'paytiramiz: 80 ning 15% i = 80 × 0.15 = 12." },
    { h: 'Aylantirishlar', p: "Kasr → o'nli kasr: suratni maxrajga bo'lamiz (3/8 = 0.375). O'nli kasr → foiz: 100 ga ko'paytiramiz (0.375 = 37.5%)." }],
    { q: '240 ning 35% i?', steps: ['35% = 0.35.', '240 × 0.35 = 84.'] }, ['pct']);
  add(0, 'pow', 'Darajalar va ildizlar', 'Exponents and roots', [
    { h: 'Daraja', p: "aⁿ — a ni o'ziga n marta ko'paytirish: 2⁴ = 2 × 2 × 2 × 2 = 16. Asos — a, ko'rsatkich — n.", v: { t: 'f', f: '2⁴ = 2 · 2 · 2 · 2 = 16' } },
    { h: 'Kvadrat ildiz', p: "√a — qaysi musbat son o'ziga ko'paytirilsa a chiqadi: √49 = 7, chunki 7 × 7 = 49. Ildizni soddalashtirish: √50 = √(25 × 2) = 5√2." },
    { h: 'Maxsus holatlar', p: 'a⁰ = 1 (a ≠ 0). Manfiy daraja — teskari son: a⁻ⁿ = 1/aⁿ, masalan 2⁻³ = 1/8.' }],
    { q: '√72 ni soddalashtiring', steps: ['72 ichidan eng katta to\'liq kvadrat: 36.', '72 = 36 × 2.', '√72 = √36 × √2 = 6√2.'] }, ['pow'], ['sqrt(72)', '6sqrt(2)']);
  add(0, 'expr', "O'zgaruvchilar va ifodalar", 'Variables and expressions', [
    { h: 'O\'zgaruvchi', p: "Harf (x, y, n) — noma'lum yoki o'zgaruvchan son. 3x — \"3 marta x\", ya'ni 3 × x. x = 4 bo'lsa, 3x = 12." },
    { h: 'O\'xshash hadlar', p: "Bir xil harfli hadlarni qo'shish mumkin: 5x + 2x = 7x. Turli hadlar qo'shilmaydi: 5x + 2 = 5x + 2 (7x emas!)." },
    { h: 'Qavsni ochish', p: "Qavs oldidagi son ichidagi har bir hadga ko'paytiriladi: 3(x + 4) = 3x + 12. Ko'p uchraydigan xato: faqat birinchi hadni ko'paytirish.", v: { t: 'f', f: '3(x + 4) = 3·x + 3·4 = 3x + 12' } }],
    { q: '2(3x − 1) + 4x ni soddalashtiring', steps: ['Qavsni ochamiz: 6x − 2 + 4x.', "O'xshash hadlar: 6x + 4x = 10x.", 'Javob: 10x − 2.'] }, ['expr']);
  // 1. Algebra
  add(1, 'lin1', 'Chiziqli tenglamalar', 'Linear equations', [
    { h: 'Tenglama — tarozi', p: "Tenglik belgisining ikki tomoni tarozining ikki pallasi. Ikkala tomonga bir xil amalni bajarsak, muvozanat saqlanadi. Maqsad: x ni yolg'iz qoldirish." },
    { h: 'Qadamlar', p: "1) Qavslarni oching. 2) x li hadlarni bir tomonga, sonlarni boshqa tomonga o'tkazing (o'tganda ishora o'zgaradi). 3) x oldidagi songa bo'ling. 4) Javobni tenglamaga qo'yib tekshiring.", v: { t: 'f', f: '3x + 5 = 20 → 3x = 15 → x = 5' } },
    { h: 'Kalkulyatorda', p: "Tenglamaning ikki tomonini ikki chiziq qilib chizish mumkin: y = 3x + 5 va y = 20. Kesishish nuqtasining x koordinatasi — javob.", v: { t: 'graph', exprs: ['y=3x+5', 'y=20'], view: { x: 4, y: 12, s: 12 } } }],
    { q: '5x − 7 = 2x + 8', steps: ['x li hadlarni chapga: 5x − 2x = 3x.', "Sonlarni o'ngga: 8 + 7 = 15.", '3x = 15.', 'x = 5. Tekshirish: 5·5 − 7 = 18, 2·5 + 8 = 18.'] }, ['lin1'], ['y=5x-7', 'y=2x+8']);
  add(1, 'ineq', 'Chiziqli tengsizliklar', 'Linear inequalities', [
    { h: 'Tengsizlik belgilari', p: '< kichik, > katta, ≤ kichik yoki teng, ≥ katta yoki teng. Javob bitta son emas, sonlar oralig\'i: x > 3 — 3 dan katta barcha sonlar.', v: { t: 'numline', from: -1, to: 8, ray: [{ at: 3, dir: 1, closed: false }] } },
    { h: 'Yagona farq', p: "Tengsizlik tenglama kabi yechiladi. Bitta qoida bor: <b>manfiy songa ko'paytirsangiz yoki bo'lsangiz, belgi teskari aylanadi</b>. −2x < 6 → x > −3." },
    { h: 'Son o\'qida', p: "Bo'sh doira — son kirmaydi (<, >). To'la doira — son kiradi (≤, ≥).", v: { t: 'numline', from: -6, to: 3, ray: [{ at: -3, dir: 1, closed: true }] } }],
    { q: '4 − 3x ≤ 13', steps: ['4 ni ayiramiz: −3x ≤ 9.', '−3 ga bo\'lamiz — belgi teskari: x ≥ −3.'] }, ['ineq'], ['y<=4-3x']);
  add(1, 'slope', 'Chiziqli funksiya: y = mx + b', 'Slope-intercept form', [
    { h: 'Ikki son — butun chiziq', p: "y = mx + b da m — qiyalik: x 1 ga oshganda y qanchaga o'zgaradi. b — chiziq y o'qini kesadigan nuqta (0, b).", v: { t: 'graph', exprs: ['y=2x+1', '(0,1)'], view: { x: 1, y: 2, s: 22 } } },
    { h: 'Qiyalik ishorasi', p: "m > 0 — chiziq o'ngga ko'tariladi, m < 0 — tushadi, m = 0 — gorizontal. |m| qancha katta bo'lsa, chiziq shuncha tik.", v: { t: 'graph', exprs: ['y=2x', 'y=-x', 'y=0.5x', 'y=3'], view: { x: 0, y: 0, s: 18 } } },
    { h: 'SAT\'da', p: "Ko'pincha matnli masala: \"y = 15 + 4x\" da 15 — boshlang'ich qiymat (x = 0), 4 — har birlik uchun o'zgarish." }],
    { q: 'y = −3x + 6 chiziqning x o\'qi bilan kesishish nuqtasi?', steps: ['x o\'qida y = 0.', '0 = −3x + 6 → 3x = 6 → x = 2.', 'Nuqta: (2, 0).'] }, ['slope'], ['y=-3x+6']);
  add(1, 'twopt', 'Ikki nuqta va qiyalik', 'Slope from two points', [
    { h: 'Qiyalik formulasi', p: "Ikki nuqta (x₁, y₁) va (x₂, y₂) berilsa: m = (y₂ − y₁)/(x₂ − x₁) — \"ko'tarilish / yurish\".", v: { t: 'f', f: 'm = (y₂ − y₁) / (x₂ − x₁)' } },
    { h: 'Grafikda', p: "(1, 2) dan (4, 8) ga: o'ngga 3 yurdik, yuqoriga 6 ko'tarildik. m = 6/3 = 2.", v: { t: 'graph', exprs: ['(1,2),(4,8)', 'y=2x'], view: { x: 2.5, y: 5, s: 22 } } },
    { h: 'Tenglama tuzish', p: "m ni topgach, bitta nuqtani y = mx + b ga qo'yib b ni topamiz: 2 = 2·1 + b → b = 0. Tenglama: y = 2x." }],
    { q: '(−2, 5) va (2, −3) dan o\'tuvchi chiziq qiyaligi', steps: ['y₂ − y₁ = −3 − 5 = −8.', 'x₂ − x₁ = 2 − (−2) = 4.', 'm = −8/4 = −2.'] }, ['twopt'], ['(-2,5),(2,-3)', 'y=-2x+1']);
  add(1, 'sys', 'Tenglamalar sistemasi', 'Systems of equations', [
    { h: 'Ikki shart, ikki noma\'lum', p: "Sistema — ikkala tenglamani bir vaqtda qanoatlantiradigan (x, y) juftlik. Grafikda bu ikki chiziqning kesishish nuqtasi.", v: { t: 'graph', exprs: ['y=x+1', 'y=-2x+7', '(2,3)'], view: { x: 2, y: 3, s: 22 } } },
    { h: 'O\'rniga qo\'yish usuli', p: "Bir tenglamadan y ni ifodalab, ikkinchisiga qo'yamiz: y = x + 1 va 2x + y = 7 → 2x + x + 1 = 7 → x = 2, y = 3." },
    { h: 'Qo\'shish usuli', p: "Tenglamalarni qo'shib bir o'zgaruvchini yo'qotamiz: (x + y = 5) + (x − y = 1) → 2x = 6 → x = 3, y = 2. SAT'da eng tez yo'l ko'pincha kalkulyatorda ikki chiziqni chizib kesishishni bosish." }],
    { q: 'x + y = 10, x − y = 4', steps: ["Tenglamalarni qo'shamiz: 2x = 14, x = 7.", 'y = 10 − 7 = 3.', 'Javob: (7, 3).'] }, ['sys'], ['y=10-x', 'y=x-4']);
  add(1, 'word', "So'zli masalalar", 'Word problems', [
    { h: 'Matndan tenglamaga', p: "1) Noma'lumni harf bilan belgilang. 2) Har bir jumlani matematik ifodaga aylantiring. 3) Tenglama tuzib yeching. 4) Javob savolga mosligini tekshiring." },
    { h: 'Kalit so\'zlar', p: '', v: { t: 'table', head: ["Matnda", "Matematikada"], rows: [["ko'proq, katta, oshdi", '+'], ['kam, kichik, kamaydi', '−'], ['marta, har biri', '×'], ['teng, bo\'ldi, bo\'ladi', '='], ['har … uchun', 'qiyalik (m)']] } },
    { h: 'Namuna turi', p: "\"Abonent to'lovi 30 ming, har GB 5 ming\" → narx = 30 + 5g. Bu y = mx + b: b = 30 (boshlang'ich), m = 5 (har birlik)." }],
    { q: "Kitob do'koni har bir kitobga 12 ming so'm oladi, yetkazib berish 10 ming. Jami 70 ming to'landi. Nechta kitob?", steps: ['Kitoblar soni — k.', '12k + 10 = 70.', '12k = 60, k = 5.'] }, ['word']);
  // 2. Advanced Math
  add(2, 'factor', "Qavsni ochish va ko'paytuvchilarga ajratish", 'Expanding and factoring', [
    { h: 'Ikki qavsni ko\'paytirish', p: "(x + a)(x + b) da birinchi qavsning har bir hadi ikkinchisining har bir hadiga ko'paytiriladi.", v: { t: 'f', f: '(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6' } },
    { h: 'Teskari yo\'l: ajratish', p: "x² + bx + c ni ajratish uchun ko'paytmasi c, yig'indisi b bo'lgan ikki son izlaymiz. x² + 5x + 6: 2 × 3 = 6, 2 + 3 = 5 → (x + 2)(x + 3)." },
    { h: 'Maxsus formulalar', p: 'a² − b² = (a − b)(a + b). (a + b)² = a² + 2ab + b². Bu formulalar SAT\'da tez-tez uchraydi.' }],
    { q: 'x² − x − 12 ni ajrating', steps: ['Ko\'paytmasi −12, yig\'indisi −1: −4 va 3.', '(x − 4)(x + 3).'] }, ['factor'], ['y=x^2-x-12']);
  add(2, 'quad', 'Kvadrat tenglamalar va parabola', 'Quadratics and parabolas', [
    { h: 'Parabola', p: "y = ax² + bx + c grafigi — parabola. a > 0 — tepaga ochiladi (kosacha), a < 0 — pastga. Uchi (vertex) — eng past yoki eng yuqori nuqta.", v: { t: 'graph', exprs: ['y=x^2-2x-3', 'y=-0.5x^2+4'], view: { x: 0, y: 0, s: 20 } } },
    { h: 'Ildizlar', p: "Ildizlar — parabola x o'qini kesgan nuqtalar (y = 0). Topish yo'llari: ko'paytuvchilarga ajratish, formula yoki kalkulyatorda grafikni chizib kesishishni bosish.", v: { t: 'f', f: 'x = (−b ± √(b² − 4ac)) / 2a' } },
    { h: 'Diskriminant', p: 'D = b² − 4ac. D > 0 — ikki ildiz, D = 0 — bitta (parabola o\'qqa tegib o\'tadi), D < 0 — haqiqiy ildiz yo\'q.' }],
    { q: 'x² − 2x − 3 = 0', steps: ["Ko'paytmasi −3, yig'indisi −2: −3 va 1.", '(x − 3)(x + 1) = 0.', 'x = 3 yoki x = −1.'] }, ['quad'], ['y=x^2-2x-3']);
  add(2, 'func', 'Funksiyalar', 'Functions', [
    { h: 'f(x) yozuvi', p: "f(x) — \"x dan f\": har bir x ga bitta qiymat mos keladi. f(x) = 2x + 1 da f(3) = 2·3 + 1 = 7. Qavs ichidagi narsani x o'rniga qo'yasiz." },
    { h: 'Funksiya ichida funksiya', p: "f(g(x)) — avval g(x) ni hisoblang, natijani f ga qo'ying. Ichkaridan tashqariga." },
    { h: 'Jadval va grafik', p: "Funksiya jadval yoki grafik bilan ham berilishi mumkin. Grafikda f(2) — x = 2 dagi nuqtaning balandligi.", v: { t: 'graph', exprs: ['f(x)=x^2-1', '(2,3)'], view: { x: 0, y: 2, s: 22 } } }],
    { q: 'f(x) = x² − 1, f(2) = ?', steps: ["x o'rniga 2: 2² − 1.", '= 4 − 1 = 3. Grafikda (2, 3) nuqta.'] }, ['func'], ['f(x)=x^2-1']);
  add(2, 'expo', "Ko'rsatkichli o'sish va kamayish", 'Exponential growth and decay', [
    { h: 'Chiziqli va ko\'rsatkichli', p: "Chiziqli o'sishda har qadamda bir xil SON qo'shiladi (+5, +5…). Ko'rsatkichli o'sishda har qadamda bir xil SONGA ko'paytiriladi (×2, ×2…).", v: { t: 'graph', exprs: ['y=2x+1', 'y=2^x'], view: { x: 2, y: 6, s: 22 } } },
    { h: 'Formula', p: "y = a·(1 + r)ᵗ — o'sish, y = a·(1 − r)ᵗ — kamayish. a — boshlang'ich qiymat, r — foiz (o'nli kasrda), t — vaqt.", v: { t: 'f', f: 'y = 1000 · (1.05)ᵗ' } },
    { h: 'Asosni o\'qish', p: "1.05 — har yili 5% o'sish. 0.8 — har yili 20% kamayish (1 − 0.8 = 0.2). 2 — har safar ikki baravar." }],
    { q: 'y = 800(0.75)ᵗ. Har yili necha foiz kamayadi?', steps: ['Asos 0.75 < 1 — kamayish.', '1 − 0.75 = 0.25 = 25%.'] }, ['expo'], ['y=10(0.75)^x', 'y=10(1.2)^x']);
  add(2, 'rules', 'Daraja qoidalari', 'Exponent rules', [
    { h: 'Uchta asosiy qoida', p: '', v: { t: 'table', head: ['Qoida', 'Misol'], rows: [['xᵃ · xᵇ = xᵃ⁺ᵇ', 'x³ · x⁴ = x⁷'], ['xᵃ / xᵇ = xᵃ⁻ᵇ', 'x⁶ / x² = x⁴'], ['(xᵃ)ᵇ = xᵃᵇ', '(x²)⁵ = x¹⁰']] } },
    { h: 'Kasr ko\'rsatkich', p: "x^(m/n) — n-darajali ildizdan keyin m-daraja: 8^(2/3) = (∛8)² = 2² = 4. x^(1/2) = √x." },
    { h: 'Tuzoq', p: "(x + y)² ≠ x² + y². Daraja qoidalari faqat ko'paytirish va bo'lishga taalluqli, qo'shishga emas." }],
    { q: '27^(2/3) = ?', steps: ['Maxraj 3 — kub ildiz: ∛27 = 3.', 'Surat 2 — kvadrat: 3² = 9.'] }, ['rules']);
  // 3. Ma'lumotlar
  add(3, 'ratio', 'Nisbat, proporsiya va birliklar', 'Ratios, rates and units', [
    { h: 'Nisbat', p: "3 : 2 nisbat — har 3 ta birinchisiga 2 ta ikkinchisi. Jami 5 qism. 40 ta o'quvchi 3 : 2 bo'linsa: 24 va 16." },
    { h: 'Proporsiya', p: 'Ikki nisbat tengligi: a/b = c/d. Ko\'ndalang ko\'paytirish: a·d = b·c.', v: { t: 'f', f: '3/4 = x/20 → 4x = 60 → x = 15' } },
    { h: 'Birliklar', p: "1 km = 1000 m, 1 m = 100 sm, 1 soat = 60 daqiqa. Masofa = tezlik × vaqt. Birliklar bir xil ekaniga doim e'tibor bering." }],
    { q: '5 ta daftar 35 ming so\'m. 8 ta daftar?', steps: ['1 ta daftar: 35 ÷ 5 = 7 ming.', '8 ta: 8 × 7 = 56 ming so\'m.'] }, ['ratio']);
  add(3, 'pchg', "Foiz o'zgarishi", 'Percent change', [
    { h: 'Oshish va kamayish', p: "x% oshish — (1 + x/100) ga ko'paytirish. x% kamayish — (1 − x/100) ga. 20% chegirma: narx × 0.8." },
    { h: 'Foiz o\'zgarish', p: 'Foiz o\'zgarish = (yangi − eski) / ESKI × 100%. Maxrajda doim boshlang\'ich qiymat.', v: { t: 'f', f: '(60 − 50) / 50 × 100% = 20%' } },
    { h: 'Ketma-ket o\'zgarishlar', p: "20% oshib, keyin 20% kamaysa, boshlang'ich narxga qaytmaydi: 100 → 120 → 96. Ko'paytuvchilarni ko'paytiring: 1.2 × 0.8 = 0.96." }],
    { q: 'Narx 80 dan 68 ga tushdi. Necha foiz kamaydi?', steps: ['O\'zgarish: 68 − 80 = −12.', '−12 / 80 = −0.15 = 15% kamayish.'] }, ['pchg']);
  add(3, 'stats', 'Statistika: o\'rtacha, mediana, oraliq', 'Mean, median, range', [
    { h: 'O\'rtacha (mean)', p: "Barcha qiymatlar yig'indisi ÷ ularning soni. 4, 7, 10 → (4 + 7 + 10)/3 = 7." },
    { h: 'Mediana', p: "Tartiblangan ro'yxatning o'rtasidagi son. Juft sonda — o'rtadagi ikkitasining o'rtachasi. Mediana juda katta yoki kichik qiymatlarga (chetga chiqqan qiymat) kam ta'sirlanadi.", v: { t: 'f', f: '2, 3, 5, 9, 40 → mediana 5, o\'rtacha 11.8' } },
    { h: 'Moda va oraliq', p: "Moda — eng ko'p takrorlangan qiymat. Oraliq (range) = eng katta − eng kichik." }],
    { q: '3, 8, 5, 12, 7 ning medianasi', steps: ['Tartiblaymiz: 3, 5, 7, 8, 12.', "O'rtadagisi (3-) son: 7."] }, ['stats']);
  add(3, 'prob', 'Ehtimollik', 'Probability', [
    { h: 'Asosiy formula', p: 'P = qulay holatlar soni / barcha holatlar soni. Ehtimollik 0 (bo\'lmaydi) dan 1 (aniq bo\'ladi) gacha.', v: { t: 'f', f: 'P(ko\'k) = 3 / 10' } },
    { h: 'Ikki tomonlama jadval', p: "SAT'da ko'pincha jadval beriladi. \"… bo'lsa\" degan shart bo'lsa, faqat o'sha qator yoki ustunga qaraymiz — maxraj o'zgaradi.", v: { t: 'table', head: ['', 'Ha', "Yo'q", 'Jami'], rows: [["O'g'il", 12, 8, 20], ['Qiz', 15, 5, 20], ['Jami', 27, 13, 40]] } },
    { h: 'Misol', p: "Jadvaldan: qiz bo'lsa, \"Ha\" deyish ehtimoli = 15/20 = 3/4. Barcha o'quvchilardan \"Ha\" degan qiz = 15/40." }],
    { q: "Jadvaldan: \"Ha\" deganlar orasidan tasodifan tanlangan o'g'il bola bo'lish ehtimoli?", steps: ["Shart — \"Ha\" deganlar: jami 27.", "Ulardan o'g'il: 12.", 'P = 12/27 = 4/9.'] }, ['prob']);
  add(3, 'data', "Grafik va diagrammalarni o'qish", 'Reading data', [
    { h: 'Diagrammalar', p: "Ustunli diagrammada ustun balandligi — qiymat. Avval o'qlardagi birliklar va shkalaga qarang." },
    { h: 'Sochilma grafik va eng mos chiziq', p: "Nuqtalar orasidan o'tkazilgan chiziq (line of best fit) tendensiyani ko'rsatadi. Uning tenglamasi bilan bashorat qilinadi: x ni qo'yib y ni topamiz.", v: { t: 'graph', exprs: ['(1,3),(2,4.5),(3,6.8),(4,8.1),(5,10.6),(6,12.2)', 'y=1.8x+1.2'], view: { x: 3.5, y: 7, s: 26 } } },
    { h: 'Qiyalik ma\'nosi', p: "y = 1.8x + 1.2 da 1.8 — x bir birlikka oshganda y o'rtacha 1.8 ga oshadi. SAT bu ma'noni so'z bilan so'raydi." }],
    { q: 'y = 1.8x + 1.2 bo\'yicha x = 10 da bashorat', steps: ['y = 1.8 × 10 + 1.2.', '= 18 + 1.2 = 19.2.'] }, ['data'], ['y=1.8x+1.2']);
  // 4. Geometriya
  add(4, 'ang', 'Burchaklar va parallel chiziqlar', 'Angles and lines', [
    { h: 'Asosiy faktlar', p: '', v: { t: 'table', head: ['Holat', 'Qoida'], rows: [["To'g'ri chiziqdagi qo'shni burchaklar", "yig'indisi 180°"], ['Vertikal burchaklar', 'teng'], ['Uchburchak burchaklari', "yig'indisi 180°"], ["To'liq aylana", '360°']] } },
    { h: 'Parallel chiziqlar', p: "Ikki parallel chiziqni kesuvchi kesganda 8 ta burchak hosil bo'ladi. Ular faqat ikki xil qiymatga ega: o'tkir va o'tmas burchaklar, yig'indisi 180°.", v: { t: 'angles', labels: [[1, 'tr', '60°'], [1, 'tl', '120°', '#94A3B8'], [2, 'tr', '60°'], [2, 'br', '120°', '#94A3B8']] } },
    { h: 'Qanday aniqlash', p: "Ikki burchak bir xil ko'rinsa (ikkalasi o'tkir yoki o'tmas) — teng. Biri o'tkir, biri o'tmas bo'lsa — yig'indisi 180°." }],
    { q: 'Uchburchakda burchaklar 2x, 3x va 4x. x = ?', steps: ['2x + 3x + 4x = 180.', '9x = 180, x = 20.'] }, ['ang']);
  add(4, 'pyth', 'Pifagor teoremasi', 'Right triangles', [
    { h: 'Teorema', p: "To'g'ri burchakli uchburchakda katetlar kvadratlari yig'indisi gipotenuza kvadratiga teng. Gipotenuza — to'g'ri burchak qarshisidagi eng uzun tomon.", v: { t: 'tri', a: 'a = 4', b: 'b = 3', c: 'c = 5', w: 240, h: 180 } },
    { h: 'Mashhur uchliklar', p: '3-4-5, 5-12-13, 8-15-17, 7-24-25 va ularning karralilari (6-8-10). Bularni bilsangiz, hisoblash shart emas.', v: { t: 'f', f: 'a² + b² = c²' } },
    { h: 'Maxsus uchburchaklar', p: "45°-45°-90°: tomonlar 1 : 1 : √2. 30°-60°-90°: 1 : √3 : 2. Bu nisbatlar SAT formulalar varag'ida ham berilgan." }],
    { q: 'Katetlar 6 va 8. Gipotenuza?', steps: ['6² + 8² = 36 + 64 = 100.', 'c = √100 = 10. (3-4-5 ning 2 baravari)'] }, ['pyth']);
  add(4, 'area', 'Yuza va hajm', 'Area and volume', [
    { h: 'Yuzalar', p: '', v: { t: 'table', head: ['Shakl', 'Yuza'], rows: [["To'g'ri to'rtburchak", 'bo\'y × en'], ['Uchburchak', '(asos × balandlik) / 2'], ['Doira', 'πr²'], ['Trapetsiya', '(a + b)/2 × h']] } },
    { h: 'Hajmlar', p: "Prizma va silindr: asos yuzasi × balandlik. Quti: l × w × h. Silindr: πr²h. Konus va piramida — shuning 1/3 qismi.", v: { t: 'box', l: 'l', w: 'w', h: 'h' } },
    { h: 'π bilan javob', p: "SAT ko'pincha javobni π bilan qoldiradi: radius 3 bo'lsa, yuza 9π. π ni 3.14 ga aylantirmang, variantlarda π bo'lsa." }],
    { q: 'Radius 4, balandlik 5 bo\'lgan silindr hajmi', steps: ['V = πr²h.', 'π × 16 × 5 = 80π.'] }, ['area']);
  add(4, 'circle', 'Aylana', 'Circles', [
    { h: 'Asosiy formulalar', p: "Aylana uzunligi C = 2πr, doira yuzasi A = πr². Diametr d = 2r.", v: { t: 'circle', r: 'r', d: 'd = 2r' } },
    { h: 'Yoy va sektor', p: 'Markaziy burchak a° bo\'lsa, yoy — butun aylananing a/360 qismi, sektor yuzasi ham.', v: { t: 'circle', arc: 90, r: 'r' } },
    { h: 'Koordinatalarda', p: "(x − h)² + (y − k)² = r² — markazi (h, k), radiusi r bo'lgan aylana. Qavs ichidagi ishora teskari olinadi.", v: { t: 'graph', exprs: ['(x-2)^2+(y+1)^2=9', '(2,-1)'], view: { x: 2, y: -1, s: 22 } } }],
    { q: '(x + 3)² + (y − 2)² = 16 markazi va radiusi', steps: ['x + 3 = x − (−3) → h = −3.', 'y − 2 → k = 2.', 'r² = 16 → r = 4. Markaz (−3, 2).'] }, ['circle'], ['(x+3)^2+(y-2)^2=16']);
  add(4, 'trig', 'Trigonometriya: sin, cos, tan', 'Right-triangle trigonometry', [
    { h: 'SOH-CAH-TOA', p: "O'tkir burchak A uchun: sin A = qarshi katet / gipotenuza, cos A = yondosh katet / gipotenuza, tan A = qarshi / yondosh.", v: { t: 'tri', a: 'yondosh', b: 'qarshi', c: 'gipotenuza', ang: 'A', w: 260, h: 160 } },
    { h: 'Misol', p: '3-4-5 uchburchakda, A burchakka qarshi katet 3 bo\'lsa: sin A = 3/5, cos A = 4/5, tan A = 3/4.', v: { t: 'f', f: 'sin A = 3/5 · cos A = 4/5 · tan A = 3/4' } },
    { h: 'Bog\'liqlik', p: "Ikki o'tkir burchak yig'indisi 90° bo'lgani uchun sin x = cos(90° − x). SAT bu faktni tez-tez so'raydi." }],
    { q: 'sin 30° = cos k°. k = ?', steps: ['sin x = cos(90° − x).', 'k = 90 − 30 = 60.'] }, ['trig']);

  const CV = { lin1: { x: 5, y: 14, s: 12 }, sys: { x: 6, y: 3, s: 24 }, factor: { x: 0.5, y: -5, s: 18 }, expo: { x: 2, y: 8, s: 24 }, circle: { x: -3, y: 2, s: 26 }, twopt: { x: 0, y: 1, s: 26 } };
  L.forEach((l) => { if (CV[l.id]) l.cv = CV[l.id]; });
  const UNITS = [
    { id: 0, t: 'Noldan asoslar', en: 'Foundations' }, { id: 1, t: 'Algebra', en: 'Algebra' }, { id: 2, t: 'Advanced Math', en: 'Advanced Math' },
    { id: 3, t: "Ma'lumotlar tahlili", en: 'Problem-Solving & Data Analysis' }, { id: 4, t: 'Geometriya va trigonometriya', en: 'Geometry & Trigonometry' },
  ];
  function make(id) { const g = G[id]; if (!g) throw new Error('gen ' + id); const q = g(); q.gen = id; return q; }
  window.WDMath = { units: UNITS, lessons: L, make, vis, check, showAns, parseNum, _G: G };
})();
