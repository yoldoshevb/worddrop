/* WordDrop — kanal post rasmlari (1080×1350), v1.
   9 ta kompozitsiya × 13 ta rang palitrasi × 8 ta shrift juftligi, har biri seed bilan o'zgaradigan bezaklar.
   window.WDPostArt.render(kind, card, style, extra) → Promise<HTMLCanvasElement>
   window.WDPostArt.auto(kind, card, seed) → style {layout, palette, font, seed}
   card: {title, big, ipa, pos, sub, lines[], cta, mood}; extra: {poll:{question, options[], correct}} */
(function () {
  'use strict';
  const W = 1080, H = 1350, M = 88;

  /* ───────── Palitralar ───────── */
  const PALETTES = {
    ink:      { n: 'Siyoh',    bg: '#0F1B3D', bg2: '#1B2C63', fg: '#FFFFFF', mute: 'rgba(255,255,255,.66)', rule: 'rgba(255,255,255,.18)', acc: '#7EA4FF', acc2: '#F5D547', panel: '#16264F', dark: true },
    paper:    { n: "Qog'oz",   bg: '#F5F1E8', bg2: '#ECE5D6', fg: '#1C1B19', mute: '#6B6457', rule: '#D9D0BE', acc: '#2F6FED', acc2: '#E8374A', panel: '#FFFFFF' },
    electric: { n: 'Elektr',   bg: '#2F6FED', bg2: '#1E4FC4', fg: '#FFFFFF', mute: 'rgba(255,255,255,.78)', rule: 'rgba(255,255,255,.28)', acc: '#FFFFFF', acc2: '#C6F36B', panel: '#FFFFFF', panelFg: '#0F1B3D', dark: true },
    signal:   { n: 'Signal',   bg: '#E8374A', bg2: '#C21F33', fg: '#FFFFFF', mute: 'rgba(255,255,255,.8)', rule: 'rgba(255,255,255,.3)', acc: '#FFE8A3', acc2: '#0F1B3D', panel: '#FFFFFF', panelFg: '#2B0A10', dark: true },
    forest:   { n: "O'rmon",   bg: '#0E3B2E', bg2: '#145240', fg: '#F2F7EE', mute: 'rgba(242,247,238,.68)', rule: 'rgba(242,247,238,.18)', acc: '#C6F36B', acc2: '#FFB86B', panel: '#134A3A', dark: true },
    sunset:   { n: 'Shafaq',   bg: '#FF7A59', bg2: '#FFB86B', fg: '#2A0E05', mute: 'rgba(42,14,5,.68)', rule: 'rgba(42,14,5,.2)', acc: '#2A0E05', acc2: '#FFF3E0', panel: '#FFF6EC', grad: true },
    lilac:    { n: 'Lavanda',  bg: '#EDE7FF', bg2: '#DCD2FF', fg: '#22174F', mute: '#5E5490', rule: '#CBC0F5', acc: '#7C5CFF', acc2: '#FF7AB6', panel: '#FFFFFF' },
    mint:     { n: 'Yalpiz',   bg: '#DDF5EA', bg2: '#C4EDD9', fg: '#0B3B2C', mute: '#3F6F5D', rule: '#B3DFC9', acc: '#12A26A', acc2: '#0B3B2C', panel: '#FFFFFF' },
    sand:     { n: 'Qum',      bg: '#F2E3C9', bg2: '#E8D3AE', fg: '#3B2A14', mute: '#7A6447', rule: '#DCC6A0', acc: '#C2552B', acc2: '#2F5D50', panel: '#FBF4E6' },
    noir:     { n: 'Tun',      bg: '#0B0B0F', bg2: '#1A1A22', fg: '#F4F4F6', mute: 'rgba(244,244,246,.6)', rule: 'rgba(244,244,246,.16)', acc: '#F5D547', acc2: '#7EA4FF', panel: '#16161D', dark: true },
    lemon:    { n: 'Limon',    bg: '#FFF27A', bg2: '#FFE94D', fg: '#141414', mute: 'rgba(20,20,20,.66)', rule: 'rgba(20,20,20,.18)', acc: '#141414', acc2: '#2F6FED', panel: '#FFFFFF' },
    ocean:    { n: 'Okean',    bg: '#0B4F8A', bg2: '#13A3B5', fg: '#FFFFFF', mute: 'rgba(255,255,255,.74)', rule: 'rgba(255,255,255,.22)', acc: '#A6F4FF', acc2: '#FFD166', panel: '#FFFFFF', panelFg: '#08355C', grad: true, dark: true },
    cherry:   { n: 'Gilos',    bg: '#3A0B1A', bg2: '#5A1229', fg: '#FFF1F4', mute: 'rgba(255,241,244,.66)', rule: 'rgba(255,241,244,.18)', acc: '#FF8FA3', acc2: '#FFD6A5', panel: '#4A1022', dark: true },
  };

  /* ───────── Shrift juftliklari: d — sarlavha, b — matn ───────── */
  const FONTS = {
    grotesk: { n: 'Grotesk',    d: '"Bricolage Grotesque"', dw: 800, b: '"Inter"', ds: '' },
    serif:   { n: 'Nafis',      d: '"Instrument Serif"', dw: 400, b: '"Inter"', ds: '' },
    fraunces:{ n: 'Klassik',    d: '"Fraunces"', dw: 800, b: '"Inter"', ds: '' },
    space:   { n: 'Texno',      d: '"Space Grotesk"', dw: 700, b: '"Space Grotesk"', ds: '' },
    unbound: { n: 'Keng',       d: '"Unbounded"', dw: 800, b: '"Manrope"', ds: '' },
    play:    { n: 'Jurnal',     d: '"Playfair Display"', dw: 700, b: '"DM Sans"', ds: 'italic' },
    dm:      { n: 'Muloyim',    d: '"DM Serif Display"', dw: 400, b: '"DM Sans"', ds: '' },
    mono:    { n: 'Kod',        d: '"JetBrains Mono"', dw: 700, b: '"JetBrains Mono"', ds: '' },
    hand:    { n: "Qo'lyozma",  d: '"Caveat"', dw: 700, b: '"Inter"', ds: '' },
  };
  const EXTRA_CSS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Space+Grotesk:wght@500;700&family=Unbounded:wght@600;800&family=Manrope:wght@500;700;800&family=Playfair+Display:ital,wght@0,700;1,700&family=DM+Serif+Display&family=DM+Sans:wght@400;500;700&display=swap';

  /* ───────── Kompozitsiyalar ───────── */
  const LAYOUTS = {
    classic:   { n: 'Klassik' },
    poster:    { n: 'Afisha' },
    dictionary:{ n: "Lug'at" },
    split:     { n: 'Ikki qism' },
    card:      { n: 'Kartochka' },
    editorial: { n: 'Jurnal' },
    list:      { n: "Ro'yxat" },
    quote:     { n: 'Iqtibos' },
    quiz:      { n: 'Savol' },
  };
  const KIND_LBL = { word: "Kun so'zi", grammar: 'Grammatika', quiz: 'Viktorina', promo: 'WordDrop', motivation: 'Motivatsiya', tip: 'Maslahat', custom: 'WordDrop' };
  /* Har tur uchun mos kompozitsiyalar — auto() shulardan tanlaydi */
  const KIND_LAYOUTS = {
    word: ['dictionary', 'poster', 'split', 'card', 'editorial'],
    grammar: ['list', 'split', 'editorial', 'card', 'classic'],
    quiz: ['quiz', 'card', 'split'],
    promo: ['poster', 'classic', 'split', 'card'],
    motivation: ['quote', 'poster', 'editorial'],
    tip: ['list', 'card', 'classic', 'editorial'],
    custom: ['classic', 'poster', 'card', 'split', 'editorial'],
  };
  const MOOD = {
    calm: { pal: ['paper', 'mint', 'lilac', 'sand', 'ink'], font: ['serif', 'dm', 'fraunces', 'grotesk'] },
    bold: { pal: ['electric', 'signal', 'lemon', 'noir', 'sunset'], font: ['grotesk', 'unbound', 'space'] },
    playful: { pal: ['lemon', 'lilac', 'sunset', 'mint', 'electric'], font: ['hand', 'unbound', 'grotesk'] },
    academic: { pal: ['paper', 'ink', 'sand', 'forest', 'noir'], font: ['fraunces', 'play', 'serif', 'mono'] },
    warm: { pal: ['sand', 'sunset', 'cherry', 'paper', 'forest'], font: ['dm', 'play', 'fraunces', 'serif'] },
  };

  /* ───────── Yordamchilar ───────── */
  function rng(seed) { let a = (seed >>> 0) || 1; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const pick = (R, a) => a[Math.floor(R() * a.length) % a.length];
  const S = (v) => String(v == null ? '' : v).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  function font(c, w, size, fam, style) { c.font = `${style || ''} ${w} ${Math.round(size)}px ${fam}, "Inter", sans-serif`.trim(); }
  function spacing(c, px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
  function wrap(c, text, maxW) {
    const out = []; let line = '';
    for (let w of S(text).split(' ')) {
      if (!w) continue;
      while (c.measureText(w).width > maxW && w.length > 3) {   // juda uzun so'z — bo'lib yuboramiz
        let k = w.length - 1; while (k > 2 && c.measureText(w.slice(0, k) + '-').width > maxW) k--;
        if (line) { out.push(line); line = ''; }
        out.push(w.slice(0, k) + '-'); w = w.slice(k);
      }
      const t = line ? line + ' ' + w : w;
      if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    return out;
  }
  /* Matnni berilgan qutiga sig'diradi: eng katta o'lcham, kerak bo'lsa oxirgi qatorni qisqartiradi */
  function fit(c, text, o) {
    const lh = o.lh || 1.12, step = o.step || 4;
    const mk = (s, lines) => ({ s, lines, lh, h: lines.length * s * lh, w: o.w, fam: o.fam, style: o.style, track: (o.track || 0) * s });
    for (let s = o.max; s >= o.min; s -= step) {
      font(c, o.w, s, o.fam, o.style); spacing(c, (o.track || 0) * s);
      const lines = wrap(c, text, o.maxW);
      const split = lines.some((l) => /[^\s]-$/.test(l)) && !/-/.test(S(text));   // so'z bo'lingan — kichikroq o'lchamni sinaymiz
      if (!split && lines.length <= (o.lines || 99) && lines.length * s * lh <= o.maxH) return mk(s, lines);
    }
    const s = o.min; font(c, o.w, s, o.fam, o.style); spacing(c, (o.track || 0) * s);
    let lines = wrap(c, text, o.maxW);
    const maxL = Math.max(1, Math.min(o.lines || 99, Math.floor(o.maxH / (s * lh))));
    if (lines.length > maxL) { lines = lines.slice(0, maxL); let l = lines[maxL - 1]; while (l.length > 1 && c.measureText(l + '…').width > o.maxW) l = l.slice(0, -1); lines[maxL - 1] = l.replace(/[\s,.;:]+$/, '') + '…'; }
    return mk(s, lines);
  }
  function lines(c, f, x, y, color, align) {   // y — birinchi qatorning yuqori cheti
    font(c, f.w, f.s, f.fam, f.style); spacing(c, f.track || 0);
    c.fillStyle = color; c.textAlign = align || 'left'; c.textBaseline = 'alphabetic';
    f.lines.forEach((l, i) => c.fillText(l, x, y + f.s * 0.86 + i * f.s * f.lh));
    c.textAlign = 'left'; spacing(c, 0);
    return y + f.h;
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function drop(c, x, y, s, col) { const k = s / 70; c.beginPath(); c.moveTo(x + 32 * k, y + 4 * k); c.bezierCurveTo(x + 32 * k, y + 4 * k, x + 9 * k, y + 30 * k, x + 9 * k, y + 43 * k); c.bezierCurveTo(x + 9 * k, y + 56 * k, x + 19 * k, y + 66 * k, x + 32 * k, y + 66 * k); c.bezierCurveTo(x + 45 * k, y + 66 * k, x + 55 * k, y + 56 * k, x + 55 * k, y + 43 * k); c.bezierCurveTo(x + 55 * k, y + 30 * k, x + 32 * k, y + 4 * k, x + 32 * k, y + 4 * k); c.closePath(); c.fillStyle = col; c.fill(); }
  function bg(c, T, R) {
    if (T.grad) { const g = c.createLinearGradient(0, 0, W * (0.6 + R() * 0.4), H); g.addColorStop(0, T.bg); g.addColorStop(1, T.bg2); c.fillStyle = g; }
    else c.fillStyle = T.bg;
    c.fillRect(0, 0, W, H);
  }
  /* Nozik don (grain) — rasmga "bosma" his beradi */
  let GRAIN = null;
  function grain(c, T) {
    if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 180; const g = GRAIN.getContext('2d'); const d = g.createImageData(180, 180); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    c.save(); c.globalAlpha = T.dark ? 0.05 : 0.035; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(GRAIN, 'repeat'); c.fillRect(0, 0, W, H); c.restore();
  }

  /* ───────── Bezaklar ───────── */
  const DECOS = {
    dots(c, T, R, box) { const gap = 34 + Math.floor(R() * 14); c.fillStyle = T.rule; for (let x = box.x; x < box.x + box.w; x += gap) for (let y = box.y; y < box.y + box.h; y += gap) { c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); } },
    grid(c, T, R, box) { const gap = 60 + Math.floor(R() * 30); c.strokeStyle = T.rule; c.lineWidth = 1.5; for (let x = box.x; x <= box.x + box.w; x += gap) { c.beginPath(); c.moveTo(x, box.y); c.lineTo(x, box.y + box.h); c.stroke(); } for (let y = box.y; y <= box.y + box.h; y += gap) { c.beginPath(); c.moveTo(box.x, y); c.lineTo(box.x + box.w, y); c.stroke(); } },
    stripes(c, T, R, box) { c.save(); c.beginPath(); c.rect(box.x, box.y, box.w, box.h); c.clip(); c.strokeStyle = T.rule; c.lineWidth = 14; const gap = 46; for (let i = -box.h; i < box.w + box.h; i += gap) { c.beginPath(); c.moveTo(box.x + i, box.y); c.lineTo(box.x + i - box.h, box.y + box.h); c.stroke(); } c.restore(); },
    rings(c, T, R, box) { const cx = box.x + box.w * (0.55 + R() * 0.4), cy = box.y + box.h * (R() * 0.5); c.strokeStyle = T.acc; c.globalAlpha = 0.5; c.lineWidth = 3; for (let r = 60; r < 520; r += 46) { c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); } c.globalAlpha = 1; },
    blob(c, T, R, box) { const cx = box.x + box.w * (0.6 + R() * 0.35), cy = box.y + box.h * (0.1 + R() * 0.3), r = 230 + R() * 120; c.beginPath(); const n = 7; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, rr2 = r * (0.82 + R() * 0.3), x = cx + Math.cos(a) * rr2, y = cy + Math.sin(a) * rr2; if (!i) c.moveTo(x, y); else { const pa = ((i - 0.5) / n) * Math.PI * 2; c.quadraticCurveTo(cx + Math.cos(pa) * r * 1.15, cy + Math.sin(pa) * r * 1.15, x, y); } } c.closePath(); c.fillStyle = T.acc; c.globalAlpha = T.dark ? 0.22 : 0.2; c.fill(); c.globalAlpha = 1; },
    sparkle(c, T, R, box) { c.fillStyle = T.acc2 || T.acc; for (let i = 0; i < 5; i++) { const x = box.x + R() * box.w, y = box.y + R() * box.h, s = 14 + R() * 26; c.beginPath(); c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); c.fill(); } },
    arc(c, T, R) { c.beginPath(); c.arc(W + 40, -40, 420 + R() * 120, 0, 7); c.fillStyle = T.acc; c.globalAlpha = T.dark ? 0.16 : 0.14; c.fill(); c.globalAlpha = 1; },
  };
  const DECO_KEYS = Object.keys(DECOS);

  /* ───────── Brend qatorlari ───────── */
  function header(c, T, F, kind, o) {
    o = o || {}; const y = o.y || 96, fg = o.fg || T.fg, acc = o.acc || T.acc;
    drop(c, M, y - 44, 52, fg); font(c, 700, 38, '"Bricolage Grotesque"'); c.fillStyle = fg; c.textAlign = 'left'; c.fillText('WordDrop', M + 58, y);
    const lbl = (o.label || KIND_LBL[kind] || 'WordDrop').toUpperCase();
    font(c, 700, 24, F.b); spacing(c, 3); const tw = c.measureText(lbl).width + 40;
    rr(c, W - M - tw, y - 36, tw, 50, 25); c.strokeStyle = acc; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = acc; c.textAlign = 'center'; c.fillText(lbl, W - M - tw / 2, y - 2); c.textAlign = 'left'; spacing(c, 0);
  }
  function footer(c, T, F, card, o) {
    o = o || {}; const y = o.y || H - 96, fg = o.fg || T.fg, mute = o.mute || T.mute, acc = o.acc || T.acc;
    if (o.rule !== false) { c.strokeStyle = o.ruleC || T.rule; c.lineWidth = 2; c.beginPath(); c.moveTo(M, y - 64); c.lineTo(W - M, y - 64); c.stroke(); }
    const cta = S(card.cta) || "Bepul o'rganing";
    font(c, 700, 28, F.b); const uw = c.measureText('worddrop-app.uz \u2192').width;
    c.fillStyle = acc; c.textAlign = 'right'; c.fillText('worddrop-app.uz \u2192', W - M, y + 10); c.textAlign = 'left';
    const f = fit(c, cta, { max: 36, min: 26, w: 700, fam: F.b, maxW: W - 2 * M - uw - 40, maxH: 44, lines: 1, step: 2 });
    lines(c, f, M, y - 8 - f.s * 0.86, fg);
    font(c, 500, 26, F.b); c.fillStyle = mute; c.fillText('@worddrop_uz', M, y + 34);
  }
  function chip(c, text, x, y, o) {   // y — yuqori chet; qaytaradi: keyingi x
    font(c, o.w || 600, o.size || 28, o.fam); const tw = c.measureText(text).width, h = (o.size || 28) * 1.75, pad = (o.size || 28) * 0.8;
    rr(c, x, y, tw + pad * 2, h, h / 2);
    if (o.fill) { c.fillStyle = o.fill; c.fill(); } if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = 2.5; c.stroke(); }
    c.fillStyle = o.color; c.fillText(text, x + pad, y + h * 0.66);
    return x + tw + pad * 2 + 14;
  }

  /* ───────── Kompozitsiyalar ───────── */
  const L = {};
  L.classic = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['dots', 'rings', 'arc', 'blob'])](c, T, R, { x: W * 0.5, y: 0, w: W * 0.5, h: H * 0.45 });
    header(c, T, F, d.kind);
    let y = 250;
    if (d.title) { const f = fit(c, d.title, { max: 46, min: 32, w: 600, fam: F.b, maxW: W - 2 * M, maxH: 120, lines: 2 }); y = lines(c, f, M, y, T.mute) + 24; }
    const big = fit(c, d.big || d.title || 'WordDrop', { max: 230, min: 80, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: 470, lines: 3, lh: 1.0, track: -0.02 });
    y = lines(c, big, M - 4, y, T.fg) + 26;
    if (d.ipa || d.pos) { let x = M; if (d.pos) x = chip(c, d.pos, x, y, { color: T.bg, fill: T.acc, fam: F.b, size: 26 }); if (d.ipa) chip(c, d.ipa, x, y, { color: T.fg, stroke: T.rule, fam: F.b, size: 26, w: 500 }); y += 76; }
    if (d.sub) { const f = fit(c, d.sub, { max: 44, min: 32, w: 500, fam: F.b, maxW: W - 2 * M, maxH: 170, lines: 3, lh: 1.3 }); y = lines(c, f, M, y, T.fg) + 26; }
    const ls = d.lines.slice(0, 3); const room = H - 250 - y;
    if (ls.length && room > 120) { c.strokeStyle = T.rule; c.lineWidth = 2; const per = Math.min(130, room / ls.length);
      ls.forEach((l) => { c.beginPath(); c.moveTo(M, y); c.lineTo(W - M, y); c.stroke(); const f = fit(c, l, { max: 36, min: 26, w: 500, fam: F.b, maxW: W - 2 * M, maxH: per - 30, lines: 2, lh: 1.25 }); lines(c, f, M, y + 18, T.fg); y += per; }); }
    footer(c, T, F, d);
  };
  L.poster = (c, T, F, R, d) => {
    bg(c, T, R);
    const k = pick(R, [0, 1, 2]);
    c.fillStyle = T.acc === T.fg ? (T.acc2 || T.acc) : T.acc; c.globalAlpha = T.dark ? 0.9 : 1;
    if (k === 0) { c.beginPath(); c.arc(W - 150, 420, 290, 0, 7); c.fill(); }
    else if (k === 1) { rr(c, W - 500, 180, 410, 410, 60); c.fill(); }
    else { c.beginPath(); c.moveTo(W, 150); c.lineTo(W, 660); c.lineTo(W - 520, 150); c.closePath(); c.fill(); }
    c.globalAlpha = 1; DECOS.sparkle(c, T, R, { x: M, y: 200, w: W - 2 * M, h: 300 });
    header(c, T, F, d.kind);
    const below = (d.sub ? 150 : 0) + (d.ipa ? 50 : 0);
    const big = fit(c, d.big || 'WordDrop', { max: 260, min: 90, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: Math.max(180, H - 250 - below - 730), lines: 3, lh: 0.96, track: -0.03 });
    let y = H - 250 - big.h - below;
    if (d.title) { font(c, 700, 30, F.b); spacing(c, 4); c.fillStyle = T.fg; c.fillText(S(d.title).toUpperCase().slice(0, 40), M, y - 30); spacing(c, 0); }
    y = lines(c, big, M - 6, y, T.fg) + 20;
    if (d.ipa) { font(c, 500, 34, F.b); c.fillStyle = T.mute; c.fillText(d.ipa, M, y + 30); y += 50; }
    if (d.sub) { const f = fit(c, d.sub, { max: 42, min: 30, w: 500, fam: F.b, maxW: W - 2 * M - 80, maxH: 120, lines: 2, lh: 1.3 }); lines(c, f, M, y + 10, T.fg); }
    footer(c, T, F, d, { rule: false });
  };
  L.dictionary = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['grid', 'dots'])](c, T, R, { x: 0, y: 0, w: W, h: 210 });
    header(c, T, F, d.kind);
    let y = 260;
    font(c, 600, 26, F.b); spacing(c, 3); c.fillStyle = T.acc; c.fillText((S(d.title) || 'ENGLISH — UZBEK').toUpperCase().slice(0, 44), M, y); spacing(c, 0); y += 30;
    const big = fit(c, d.big || 'word', { max: 210, min: 84, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: 380, lines: 2, lh: 1.0, track: -0.02 });
    y = lines(c, big, M - 4, y, T.fg) + 18;
    let x = M; if (d.ipa) x = chip(c, d.ipa, x, y, { color: T.fg, stroke: T.rule, fam: F.b, size: 28, w: 500 }); if (d.pos) chip(c, d.pos, x, y, { color: T.dark ? T.bg : '#FFFFFF', fill: T.acc, fam: F.b, size: 28 });
    if (d.ipa || d.pos) y += 82;
    c.fillStyle = T.acc; c.fillRect(M, y, 8, 0);
    if (d.sub) { font(c, 800, 34, F.b); c.fillStyle = T.acc; c.fillText('1', M, y + 44); const f = fit(c, d.sub, { max: 50, min: 34, w: 600, fam: F.b, maxW: W - 2 * M - 60, maxH: 200, lines: 3, lh: 1.25 }); y = lines(c, f, M + 60, y + 4, T.fg) + 34; }
    const ls = d.lines.slice(0, 3); const room = H - 270 - y;
    if (ls.length && room > 100) { const per = Math.min(140, room / ls.length);
      ls.forEach((l) => { c.fillStyle = T.acc; c.fillRect(M, y + 6, 6, per - 40); const f = fit(c, l, { max: 34, min: 26, w: 400, fam: F.b, style: 'italic', maxW: W - 2 * M - 40, maxH: per - 34, lines: 2, lh: 1.3 }); lines(c, f, M + 34, y, T.fg); y += per; }); }
    footer(c, T, F, d);
  };
  L.split = (c, T, F, R, d) => {
    const cut = 640 + Math.floor(R() * 60);
    bg(c, T, R); DECOS[pick(R, ['rings', 'blob', 'stripes', 'dots'])](c, T, R, { x: 0, y: 0, w: W, h: cut });
    const pf = T.panelFg || (T.panel === '#FFFFFF' || !T.dark ? '#141414' : T.fg);
    c.fillStyle = T.panel; rr(c, 40, cut - 20, W - 80, H - cut - 20, 44); c.fill();
    header(c, T, F, d.kind);
    let y = 220;
    if (d.title) { font(c, 600, 30, F.b); spacing(c, 3); c.fillStyle = T.mute; c.fillText(S(d.title).toUpperCase().slice(0, 44), M, y); spacing(c, 0); y += 24; }
    const big = fit(c, d.big || 'WordDrop', { max: 230, min: 84, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: cut - y - 70, lines: 3, lh: 0.98, track: -0.02 });
    lines(c, big, M - 4, cut - 60 - big.h, T.fg);
    y = cut + 40;
    if (d.ipa) { font(c, 500, 30, F.b); c.fillStyle = T.acc === '#FFFFFF' ? '#2F6FED' : T.acc; c.fillText(d.ipa + (d.pos ? '  ·  ' + d.pos : ''), M + 20, y + 24); y += 50; }
    if (d.sub) { const f = fit(c, d.sub, { max: 44, min: 30, w: 700, fam: F.b, maxW: W - 2 * M - 40, maxH: 130, lines: 2, lh: 1.25 }); y = lines(c, f, M + 20, y, pf) + 20; }
    const ls = d.lines.slice(0, 3); const room = H - 210 - y;
    if (ls.length && room > 70) { const per = Math.min(96, room / ls.length);
      ls.forEach((l) => { c.fillStyle = T.acc === '#FFFFFF' ? '#2F6FED' : T.acc; c.beginPath(); c.arc(M + 30, y + 22, 8, 0, 7); c.fill(); const f = fit(c, l, { max: 32, min: 24, w: 500, fam: F.b, maxW: W - 2 * M - 80, maxH: per - 14, lines: 2, lh: 1.2 }); lines(c, f, M + 56, y, pf); y += per; }); }
    footer(c, T, F, d, { fg: pf, mute: T.dark && T.panel !== '#FFFFFF' ? T.mute : 'rgba(20,20,20,.55)', acc: T.acc === '#FFFFFF' ? '#2F6FED' : T.acc, ruleC: T.dark && T.panel !== '#FFFFFF' ? T.rule : 'rgba(20,20,20,.12)', y: H - 110 });
  };
  L.card = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['dots', 'grid', 'stripes'])](c, T, R, { x: 0, y: 0, w: W, h: H });
    header(c, T, F, d.kind);
    const pf = T.panelFg || (T.dark && T.panel !== '#FFFFFF' ? T.fg : '#141414');
    const cx = 64, cy = 200, cw = W - 128, ch = H - 420;
    c.save(); c.shadowColor = 'rgba(0,0,0,.22)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = T.panel; rr(c, cx, cy, cw, ch, 48); c.fill(); c.restore();
    // burchakdagi stiker
    c.save(); c.translate(cx + cw - 150, cy + 8); c.rotate(0.12); c.fillStyle = T.acc2 || T.acc; rr(c, 0, -30, 200, 64, 32); c.fill();
    font(c, 800, 22, F.b); spacing(c, 2); c.fillStyle = /^#(F|E|D|C|A)/i.test(T.acc2 || T.acc) ? '#141414' : '#FFFFFF'; c.textAlign = 'center'; c.fillText((KIND_LBL[d.kind] || 'WordDrop').toUpperCase().slice(0, 12), 100, 11); c.restore(); c.textAlign = 'left';
    const ix = cx + 56, iw = cw - 112, accC = T.acc === '#FFFFFF' ? '#2F6FED' : T.acc;
    const big = fit(c, d.big || 'WordDrop', { max: 170, min: 70, w: F.dw, fam: F.d, style: F.ds, maxW: iw, maxH: 330, lines: 3, lh: 1.0, track: -0.02 });
    const meta = [d.ipa, d.pos].filter(Boolean).join('  \u00B7  ');
    const sub = d.sub ? fit(c, d.sub, { max: 42, min: 30, w: 600, fam: F.b, maxW: iw, maxH: 150, lines: 3, lh: 1.28 }) : null;
    const ls = d.lines.slice(0, d.kind === 'quiz' ? 4 : 3);
    const fixedH = big.h + 14 + (meta ? 56 : 0) + 36 + (sub ? sub.h + 24 : 0);
    const per = ls.length ? Math.max(70, Math.min(118, (ch - 150 - fixedH) / ls.length)) : 0;
    const total = fixedH + per * ls.length;
    let y = cy + Math.max(90, (ch - total) / 2);
    y = lines(c, big, ix, y, pf) + 14;
    if (meta) { font(c, 500, 30, F.b); c.fillStyle = accC; c.fillText(meta, ix, y + 26); y += 56; }
    c.strokeStyle = T.dark && T.panel !== '#FFFFFF' ? T.rule : 'rgba(0,0,0,.1)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ix, y + 10); c.lineTo(ix + iw, y + 10); c.stroke(); y += 36;
    if (sub) y = lines(c, sub, ix, y, pf) + 24;
    ls.forEach((l, i) => { font(c, 800, 30, F.b); c.fillStyle = accC; c.fillText(d.kind === 'quiz' ? 'ABCD'[i] : String(i + 1).padStart(2, '0'), ix, y + 32); const f = fit(c, l, { max: 36, min: 24, w: 500, fam: F.b, maxW: iw - 70, maxH: per - 14, lines: 2, lh: 1.22 }); lines(c, f, ix + 64, y, pf); y += per; });
    footer(c, T, F, d, { rule: false });
  };
  L.editorial = (c, T, F, R, d) => {
    bg(c, T, R);
    const MON = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
    const now = new Date(), no = 1 + Math.floor(R() * 300), date = `${now.getDate()}-${MON[now.getMonth()]}, ${now.getFullYear()}`;
    font(c, 700, 26, F.b); spacing(c, 4); c.fillStyle = T.fg; c.fillText('WORDDROP', M, 104); c.textAlign = 'right'; c.fillStyle = T.mute; c.fillText(`\u2116 ${no}`, W - M, 104); c.textAlign = 'left'; spacing(c, 0);
    c.fillStyle = T.fg; c.fillRect(M, 128, W - 2 * M, 4); c.fillRect(M, 140, W - 2 * M, 1.5);
    font(c, 500, 24, F.b); c.fillStyle = T.mute; c.fillText(date, M, 184); c.textAlign = 'right'; c.fillStyle = T.acc; c.fillText((KIND_LBL[d.kind] || 'WordDrop').toUpperCase(), W - M, 184); c.textAlign = 'left';
    let y = 250;
    const big = fit(c, d.big || d.title || 'WordDrop', { max: 200, min: 80, w: F.dw === 400 ? 400 : 700, fam: F.d, style: F.ds || 'italic', maxW: W - 2 * M, maxH: 440, lines: 3, lh: 1.0, track: -0.02 });
    y = lines(c, big, M - 4, y, T.fg) + 20;
    if (d.title && d.big) { font(c, 500, 30, F.d, 'italic'); c.fillStyle = T.acc; c.fillText(S(d.title).slice(0, 50), M, y + 26); y += 56; }
    if (d.ipa) { font(c, 500, 28, F.b); c.fillStyle = T.mute; c.fillText(d.ipa + (d.pos ? ' — ' + d.pos : ''), M, y + 26); y += 50; }
    c.fillStyle = T.rule; c.fillRect(M, y + 6, W - 2 * M, 2); y += 40;
    if (d.sub) { // bosh harf (drop cap)
      const t = S(d.sub); const first = t.charAt(0).toUpperCase(), rest = t.slice(1);
      font(c, F.dw, 120, F.d); c.fillStyle = T.acc; c.fillText(first, M - 4, y + 100); const dcw = c.measureText(first).width + 18;
      const f = fit(c, rest, { max: 38, min: 28, w: 500, fam: F.b, maxW: W - 2 * M - dcw, maxH: 190, lines: 4, lh: 1.32 }); y = Math.max(lines(c, f, M + dcw, y + 8, T.fg), y + 126) + 26;
    }
    const ls = d.lines.slice(0, 4); const room = H - 230 - y;
    if (ls.length && room > 80) { const colW = (W - 2 * M - 50) / 2; const per = Math.min(150, room / Math.ceil(ls.length / 2));
      ls.forEach((l, i) => { const x = M + (i % 2) * (colW + 50), yy = y + Math.floor(i / 2) * per; font(c, 800, 26, F.b); c.fillStyle = T.acc; c.fillText('— ' + (i + 1), x, yy + 26); const f = fit(c, l, { max: 30, min: 22, w: 500, fam: F.b, maxW: colW, maxH: per - 50, lines: 3, lh: 1.25 }); lines(c, f, x, yy + 40, T.fg); }); }
    footer(c, T, F, d);
  };
  L.list = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['arc', 'blob', 'rings'])](c, T, R, { x: W * 0.4, y: 0, w: W * 0.6, h: H * 0.4 });
    header(c, T, F, d.kind);
    let y = 230;
    const head = fit(c, d.big || d.title || 'Maslahatlar', { max: 120, min: 60, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: 270, lines: 2, lh: 1.02, track: -0.02 });
    y = lines(c, head, M - 4, y, T.fg) + 14;
    if (d.sub) { const f = fit(c, d.sub, { max: 36, min: 28, w: 500, fam: F.b, maxW: W - 2 * M, maxH: 100, lines: 2, lh: 1.28 }); y = lines(c, f, M, y, T.mute) + 26; }
    const ls = d.lines.length ? d.lines.slice(0, 4) : [S(d.title)].filter(Boolean);
    const room = H - 250 - y, per = Math.min(190, room / Math.max(1, ls.length));
    ls.forEach((l, i) => {
      c.fillStyle = T.dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.045)'; rr(c, M - 20, y, W - 2 * M + 40, per - 18, 28); c.fill();
      font(c, F.dw, 74, F.d, F.ds); c.fillStyle = T.acc; c.fillText(String(i + 1).padStart(2, '0'), M + 4, y + (per - 18) / 2 + 26);
      const f = fit(c, l, { max: 38, min: 24, w: 600, fam: F.b, maxW: W - 2 * M - 150, maxH: per - 48, lines: 3, lh: 1.22 });
      lines(c, f, M + 140, y + (per - 18 - f.h) / 2, T.fg); y += per;
    });
    footer(c, T, F, d);
  };
  L.quote = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['sparkle', 'rings', 'dots'])](c, T, R, { x: 0, y: H * 0.55, w: W, h: H * 0.3 });
    header(c, T, F, d.kind);
    font(c, 700, 420, '"Playfair Display"'); c.fillStyle = T.acc; c.globalAlpha = 0.9; c.fillText('\u201C', M - 30, 500); c.globalAlpha = 1;
    const q = S(d.sub) || S(d.big) || S(d.title);
    const f = fit(c, q, { max: 86, min: 44, w: F.dw === 400 ? 400 : 700, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: 560, lines: 6, lh: 1.14, track: -0.01 });
    let y = lines(c, f, M, 480, T.fg) + 40;
    const by = S(d.sub) ? S(d.big) : S(d.title);
    if (by) { c.fillStyle = T.acc; c.fillRect(M, y + 4, 60, 5); font(c, 600, 32, F.b); c.fillStyle = T.mute; c.fillText(by.slice(0, 44), M + 80, y + 20); }
    footer(c, T, F, d);
  };
  L.quiz = (c, T, F, R, d) => {
    bg(c, T, R); DECOS[pick(R, ['grid', 'dots'])](c, T, R, { x: 0, y: 0, w: W, h: H });
    header(c, T, F, 'quiz');
    const poll = d.poll || null;
    const opts = (poll && poll.options && poll.options.length ? poll.options : d.lines).slice(0, 4).map(S).filter(Boolean);
    let y = 230;
    font(c, 800, 30, F.b); spacing(c, 3); c.fillStyle = T.acc; c.fillText('SAVOL', M, y + 10); spacing(c, 0); y += 40;
    const qt = S(poll && poll.question) || S(d.big) || S(d.title);
    const qf = fit(c, qt, { max: 88, min: 44, w: F.dw, fam: F.d, style: F.ds, maxW: W - 2 * M, maxH: 360, lines: 4, lh: 1.08, track: -0.01 });
    y = lines(c, qf, M, y, T.fg) + 40;
    const room = H - 260 - y, per = Math.min(150, room / Math.max(1, opts.length));
    const pf = T.panelFg || (T.dark && T.panel !== '#FFFFFF' ? T.fg : '#141414');
    opts.forEach((o, i) => {
      c.fillStyle = T.panel; rr(c, M, y, W - 2 * M, per - 22, 30); c.fill();
      c.fillStyle = T.acc === '#FFFFFF' ? '#2F6FED' : T.acc; rr(c, M + 18, y + (per - 22) / 2 - 34, 68, 68, 20); c.fill();
      font(c, 800, 34, F.b); c.fillStyle = T.dark && T.acc !== '#FFFFFF' ? T.bg : '#FFFFFF'; if (/^#(F|E)/i.test(T.acc)) c.fillStyle = '#141414'; c.textAlign = 'center'; c.fillText('ABCD'[i], M + 52, y + (per - 22) / 2 + 12); c.textAlign = 'left';
      const f = fit(c, o, { max: 38, min: 24, w: 600, fam: F.b, maxW: W - 2 * M - 140, maxH: per - 40, lines: 2, lh: 1.18 });
      lines(c, f, M + 112, y + (per - 22 - f.h) / 2, pf); y += per;
    });
    footer(c, T, F, Object.assign({}, d, { cta: S(d.cta) || 'Javobni kanalda belgilang' }));
  };

  /* ───────── Shriftlarni yuklash ───────── */
  let cssP = null;
  function loadFonts(F) {
    if (!cssP) cssP = new Promise((res) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = EXTRA_CSS; l.onload = res; l.onerror = res; document.head.appendChild(l); setTimeout(res, 2500); });
    return cssP.then(() => Promise.race([
      Promise.all([`${F.ds} ${F.dw} 100px ${F.d}`, `500 40px ${F.b}`, `700 40px ${F.b}`, `800 40px "Bricolage Grotesque"`, `700 100px "Playfair Display"`].map((f) => document.fonts.load(f.trim()).catch(() => null))),
      new Promise((r) => setTimeout(r, 2500)),
    ]));
  }

  /* ───────── Avtomatik uslub ───────── */
  function auto(kind, card, seed) {
    const R = rng(seed || Date.now());
    const mood = MOOD[card && card.mood] || null;
    const lays = KIND_LAYOUTS[kind] || KIND_LAYOUTS.custom;
    let recent = []; try { recent = JSON.parse(localStorage.getItem('wd_post_recent') || '[]'); } catch (e) {}
    const choose = (list, slot) => { const fresh = list.filter((k) => !recent.some((r) => r[slot] === k)); return pick(R, fresh.length ? fresh : list); };
    const s = {
      layout: choose(lays, 'layout'),
      palette: choose(mood && R() < 0.7 ? mood.pal : Object.keys(PALETTES), 'palette'),
      font: choose(mood && R() < 0.7 ? mood.font : Object.keys(FONTS), 'font'),
      seed: Math.floor(R() * 1e9),
    };
    if (s.font === 'hand' && !/playful|warm/.test((card && card.mood) || '') && R() < 0.6) s.font = 'grotesk';
    try { recent.unshift(s); localStorage.setItem('wd_post_recent', JSON.stringify(recent.slice(0, 4))); } catch (e) {}
    return s;
  }

  async function render(kind, card, style, extra) {
    card = card || {}; style = style || auto(kind, card);
    const T = PALETTES[style.palette] || PALETTES.ink, F = FONTS[style.font] || FONTS.grotesk;
    const draw = L[style.layout] || L.classic;
    await loadFonts(F);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    const d = {
      kind, title: S(card.title), big: S(card.big), ipa: S(card.ipa), pos: S(card.pos), sub: S(card.sub),
      lines: (Array.isArray(card.lines) ? card.lines : []).map(S).filter(Boolean), cta: S(card.cta), poll: extra && extra.poll,
    };
    const R = rng(style.seed || 1);
    draw(c, T, F, R, d);
    grain(c, T);
    return cv;
  }

  window.WDPostArt = {
    render, auto, W, H,
    LAYOUTS: Object.entries(LAYOUTS).map(([k, v]) => [k, v.n]),
    PALETTES: Object.entries(PALETTES).map(([k, v]) => [k, v.n, v.bg, v.acc]),
    FONTS: Object.entries(FONTS).map(([k, v]) => [k, v.n, v.d, v.dw, v.ds]),
    loadFonts: () => loadFonts(FONTS.grotesk),
  };
})();
