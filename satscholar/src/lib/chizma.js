// Chizma: rasmni sahifaga moslash, PNG karta yasash va havola orqali ulashish.
import { drawItem, bounds, texPlain, CELL, dist, angleAt } from './shapes.js';
import { sb, SB_URL, SB_KEY } from './supabase.js';
import { figItem } from './fig.js';

export const SITE = 'https://sat.worddrop.uz';
export const shareUrl = (id) => `${(typeof location !== 'undefined' && /worddrop|workers\.dev|localhost/.test(location.host) ? location.origin : SITE)}/s?c=${id}`;

// Shakllarni berilgan to'rtburchakka sig'dirib chizish (o'lcham saqlanadi, markazlanadi)
export function drawFit(c, items, box, opt = {}) {
  const b = bounds(items); if (!b) return 1;
  const pad = opt.pad == null ? 28 : opt.pad, w = b.x1 - b.x0 + pad * 2, h = b.y1 - b.y0 + pad * 2;
  const k = Math.min(box.w / w, box.h / h, opt.maxScale || 2);
  const ox = box.x + (box.w - w * k) / 2 - (b.x0 - pad) * k, oy = box.y + (box.h - h * k) / 2 - (b.y0 - pad) * k;
  c.save(); c.translate(ox, oy); c.scale(k, k);
  items.forEach((it) => drawItem(c, it, { measure: opt.measure }));
  c.restore();
  return k;
}
function wrap(c, text, maxW) {
  const out = []; String(text).split('\n').forEach((para) => {
    let line = ''; para.split(/\s+/).forEach((w) => { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
    out.push(line);
  });
  return out;
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// Ulashish uchun PNG karta: tepada chizma (katakli fon), pastda masala va (test bo'lsa) variantlar.
export async function cardPng(d) {
  try { await document.fonts.ready; } catch (e) {}
  const W = 1080, P = 56, inner = W - P * 2;
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = '600 38px Inter, system-ui, sans-serif';
  const qLines = d.q ? wrap(meas, texPlain(d.q), inner - 8) : [];
  meas.font = '600 32px Inter, system-ui, sans-serif';
  const opts = d.kind === 'test' ? (d.opts || []).map((o, i) => wrap(meas, `${'ABCD'[i]})  ${texPlain(o)}`, inner - 60)) : [];
  const drawH = 620, qH = qLines.length ? qLines.length * 52 + 40 : 0, oH = opts.reduce((s, l) => s + l.length * 44 + 34, 0) + (opts.length ? 16 : 0);
  const H = P + 70 + drawH + 30 + qH + oH + 110;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = '#F6F8FC'; c.fillRect(0, 0, W, H);
  // sarlavha
  c.fillStyle = '#2F6FED'; rr(c, P, P, 44, 44, 12); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(P + 15, P + 22, 7, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(P + 30, P + 22, 7, 0, 7); c.stroke();
  c.fillStyle = '#12172B'; c.font = '800 30px Inter, system-ui, sans-serif'; c.textBaseline = 'middle'; c.fillText('SATScholar', P + 58, P + 23);
  c.fillStyle = '#5F6880'; c.font = '600 24px Inter, system-ui, sans-serif'; c.textAlign = 'right'; c.fillText(d.kind === 'test' ? 'Test savoli' : 'Chizma', W - P, P + 23); c.textAlign = 'left';
  // chizma maydoni
  const y0 = P + 70; c.save(); rr(c, P, y0, inner, drawH, 28); c.clip(); c.fillStyle = '#FDFEFF'; c.fillRect(P, y0, inner, drawH);
  c.strokeStyle = 'rgba(47,111,237,.14)'; c.lineWidth = 1.5; const g = CELL * 1.6;
  for (let x = P; x < P + inner; x += g) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + drawH); c.stroke(); }
  for (let y = y0; y < y0 + drawH; y += g) { c.beginPath(); c.moveTo(P, y); c.lineTo(P + inner, y); c.stroke(); }
  drawFit(c, d.items || [], { x: P + 20, y: y0 + 20, w: inner - 40, h: drawH - 40 }, { measure: d.measure, maxScale: 2.6 });
  c.restore(); c.strokeStyle = '#E5E9F2'; c.lineWidth = 2; rr(c, P, y0, inner, drawH, 28); c.stroke();
  // masala
  let y = y0 + drawH + 46; c.textBaseline = 'alphabetic';
  if (qLines.length) { c.fillStyle = '#12172B'; c.font = '600 38px Inter, system-ui, sans-serif'; qLines.forEach((l) => { c.fillText(l, P + 4, y + 30); y += 52; }); y += 24; }
  opts.forEach((lines) => {
    const h = lines.length * 44 + 22; c.fillStyle = '#fff'; rr(c, P, y, inner, h, 20); c.fill(); c.strokeStyle = '#D6DCE8'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#12172B'; c.font = '600 32px Inter, system-ui, sans-serif'; lines.forEach((l, k) => c.fillText(l, P + 28, y + 44 + k * 44)); y += h + 12;
  });
  c.fillStyle = '#5F6880'; c.font = '600 24px Inter, system-ui, sans-serif'; c.fillText(d.kind === 'test' ? `Javobingizni tekshiring: ${d.url || SITE}` : (d.url || SITE), P, H - 52);
  return new Promise((res) => cv.toBlob((b) => res(b), 'image/png'));
}
export async function downloadPng(d, name) {
  const b = await cardPng(d); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name || 'satscholar-chizma.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ───────── havola ───────── */
const round = (v) => Math.round(v * 10) / 10;
export function pack(items) {   // hajmni kamaytirish: koordinatalarni yaxlitlash, keraksizlarni tashlash
  return items.filter((it) => !it.er).map(function one(it) {
    if (it.t === 'fig') return { t: 'fig', fig: it.fig, parts: it.parts.map(one) };   // o'lchamlar (javob bo'lishi mumkin) havolaga chiqmaydi
    const o = Object.assign({}, it); delete o.id; delete o.name; if (o.pts) o.pts = o.pts.map((p) => [round(p[0]), round(p[1])]); if (o.p) o.p = o.p.map((p) => [round(p[0]), round(p[1])]); if (o.c) o.c = [round(o.c[0]), round(o.c[1])]; ['x', 'y', 'rx', 'ry', 'rad'].forEach((k) => { if (typeof o[k] === 'number') o[k] = round(o[k]); }); return o; });
}
export async function createShare(d) {
  const payload = { v: 1, items: pack(d.items), measure: !!d.measure, q: d.q || '', opts: d.kind === 'test' ? d.opts : undefined, note: d.kind === 'plain' ? d.note || '' : undefined };
  // yechim alohida saqlanadi: test'da faqat javob berilgandan keyin qaytadi
  const { data, error } = await sb().rpc('sat_share_create', { p_kind: d.kind, p_data: payload, p_correct: d.kind === 'test' ? d.correct : null, p_sol: (d.sol || '').trim() || null });
  if (error) throw new Error(/busy/.test(error.message) ? "Hozir juda ko'p so'rov bor. Bir daqiqadan keyin urinib ko'ring." : "Havola yaratib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.");
  return data;
}
export async function getShare(id) { const { data, error } = await sb().rpc('sat_share_get', { p_id: id }); if (error) throw error; return data; }
export async function answerShare(id, choice) { const { data, error } = await sb().rpc('sat_share_answer', { p_id: id, p_choice: choice }); if (error) throw error; return data; }

/* ───────── Mentor (AI) ───────── */
const NAMES = { poly: (n) => (n === 3 ? 'Uchburchak' : n === 4 ? "To'rtburchak" : n === 5 ? 'Beshburchak' : n === 6 ? 'Oltiburchak' : `${n}-burchak`) };
const r1 = (v) => Math.round(v * 10) / 10;
// Chizmani AI tushunadigan matnga aylantiradi: koordinatalar katakda, uchlar nomi (yaqindagi harflar), tomon yozuvlari, burchaklar.
export function figureText(items) {
  const its = items.filter((it) => !it.er), b = bounds(its); if (!b) return '';
  const ox = Math.floor(b.x0 / CELL) - 1, oy = Math.floor(b.y0 / CELL) - 1;
  const C = (p) => [r1(p[0] / CELL - ox), r1(p[1] / CELL - oy)], fmt = (p) => `(${C(p).join('; ')})`;
  const segD = (p, a, c) => { const dx = c[0] - a[0], dy = c[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0; t = Math.max(0.1, Math.min(0.9, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
  // har bir yozuvni eng yaqin elementga (uch, tomon, burchak, aylana markazi/chizig'i) biriktiramiz — barcha shakllar bo'yicha
  const feats = [];
  its.forEach((it, k) => {
    if (it.t === 'arc') {   // yozuv burchak ichida (ikki nur orasida) bo'lsa — aniq shu burchakniki
      const [A, O, B] = it.p, wedge = (p) => { const t = (q) => Math.atan2(q[1] - O[1], q[0] - O[0]); let d = t(B) - t(A), e = t(p) - t(A); const n = (x) => ((x % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; d = n(d); e = n(e); return d >= 0 ? e >= -0.15 && e <= d + 0.15 : e <= 0.15 && e >= d - 0.15; };
      feats.push({ k, kind: 'a', i: 1, at: (p) => dist(p, O) * (wedge(p) ? 0.25 : 1.6) }); return;
    }
    if (it.p) { const n = it.p.length, m = it.p.length === 1 ? 0 : it.t === 'poly' ? n : n - 1;
      it.p.forEach((v, i) => feats.push({ k, kind: 'v', i, at: (p) => dist(p, v) }));
      for (let i = 0; i < m; i++) { const a = it.p[i], c = it.p[(i + 1) % n]; feats.push({ k, kind: 's', i, at: (p) => segD(p, a, c) }); } }
    if (it.t === 'ell') { feats.push({ k, kind: 'c', at: (p) => dist(p, it.c) }); feats.push({ k, kind: 'r', at: (p) => Math.abs(dist(p, it.c) - it.rx) }); }
    if (it.t === 'fig') (it.feats || []).forEach((f, i) => feats.push({ k, kind: 'f', i, at: (p) => (f.p ? dist(p, f.p) * 0.8 : f.c ? Math.abs(dist(p, f.c) - f.r) : segD(p, f.a, f.b)) }));
  });
  const tag = new Map();   // "k:kind:i" -> [yozuvlar]
  const free = [];
  its.filter((it) => it.t === 'text').forEach((t) => {
    const s = String(t.s).trim(), p = [t.x, t.y], letter = /^[A-Z]'?$/.test(s), deg = /°/.test(s);   // katta harf — nuqta nomi; kichik (l, m, x) — chiziq nomi yoki noma'lum
    let best = null, bd = Infinity;
    feats.forEach((f) => {
      let d = f.at(p) / CELL;
      if (letter && (f.kind === 'v' || f.kind === 'c')) d *= 0.6;          // harf — odatda uch yoki markaz nomi
      if (!letter && !deg && f.kind === 's') d *= 0.8;                     // son — odatda tomon uzunligi
      if (deg && f.kind === 's') d *= 3;                                   // gradus tomonga emas
      if (deg && (f.kind === 'v' || f.kind === 'a')) d *= f.kind === 'a' ? 0.5 : 0.7;   // gradus — burchak (yoy belgisi bo'lsa — unga)
      if (d < bd) { bd = d; best = f; }
    });
    if (best && bd < 2.4) { const key = `${best.k}:${best.kind === 'v' && !letter && its[best.k].t !== 'line' ? 'a' : best.kind}:${best.i ?? 0}`; (tag.get(key) || tag.set(key, []).get(key)).push(s); }
    else free.push(`Alohida yozuv «${s}» ${fmt(p)} nuqtada.`);
  });
  const get = (k, kind, i) => tag.get(`${k}:${kind}:${i ?? 0}`) || [];
  const out = [];
  its.forEach((it, k) => {
    if (it.t === 'fig') {
      const lab = (it.feats || []).map((f, i) => [f.n, get(k, 'f', i)]).filter(([, l]) => l.length).map(([n, l]) => `«${l.join(', ')}» — ${n} yonida`);
      out.push(`${it.ai ? 'Shakl' : "Shakl (tayyor shakllardan qo'yilgan; o'lchamlari faqat chizmadagi nisbat, o'quvchi yozuvlari ustun)"}: ${it.desc || it.name || it.fig}${lab.length ? ` O'quvchi yozuvlari: ${lab.join('; ')}.` : ''}`);
      return;
    }
    if (it.t === 'arc') { const lab = get(k, 'a', 1).concat(get(k, 'v', 1)); out.push(`Burchak belgisi (yoy): uchi ${fmt(it.p[1])}, chizmada ≈${Math.round(angleAt(it.p[0], it.p[1], it.p[2]))}°${lab.length ? `, yozuv «${lab.join(', ')}»` : ''}.`); return; }
    if (it.p) {
      const n = it.p.length, names = it.p.map((_, i) => get(k, 'v', i).find((x) => /^[A-Z]'?$/.test(x)) || null);
      const nm = (i) => names[i] || `${i + 1}-uch`;
      const head = it.t === 'poly' ? NAMES.poly(n) : it.t === 'line' ? 'Kesma' : it.t === 'arc' ? 'Burchak belgisi (yoy)' : n === 3 ? 'Burchak' : 'Siniq chiziq';
      const lines = [`${head}${names.every(Boolean) ? ' ' + names.join('') : ''}: uchlari ${it.p.map((v, i) => `${nm(i)}${fmt(v)}`).join(', ')}.`];
      const sides = [], m = it.t === 'poly' ? n : n - 1;
      for (let i = 0; i < m; i++) { const lab = get(k, 's', i); sides.push(`${nm(i)}${nm((i + 1) % n)}: ${lab.length ? `yozuv «${lab.join(', ')}»` : 'yozuvsiz'} (chizmada ≈${r1(dist(it.p[i], it.p[(i + 1) % n]) / CELL)} katak)`); }
      lines.push((it.t === 'line' ? 'Uzunligi — ' : 'Tomonlar: ') + sides.join('; ') + '.');
      if (it.t !== 'line') {
        const ang = [];
        for (let i = 0; i < n; i++) { if (it.t !== 'poly' && (i === 0 || i === n - 1)) continue; const lab = get(k, 'a', i); ang.push(`${nm(i)} ≈ ${Math.round(angleAt(it.p[(i + n - 1) % n], it.p[i], it.p[(i + 1) % n]))}° chizmada${it.right && it.right.includes(i) ? " (to'g'ri burchak belgisi bor)" : ''}${lab.length ? `, yozuv «${lab.join(', ')}»` : ''}`); }
        if (ang.length) lines.push('Burchaklar: ' + ang.join('; ') + '.');
      }
      const extra = it.p.flatMap((_, i) => get(k, 'v', i).filter((x) => x !== names[i]));   // uch yonidagi boshqa yozuvlar (masalan chiziq nomi «l»)
      if (extra.length) lines.push(`${it.t === 'line' ? 'Chiziq nomi/yozuvi' : 'Uchlar yonidagi yozuvlar'}: «${extra.join('», «')}».`);
      if (it.fill) lines.push("Ichi bo'yalgan.");
      out.push(lines.join(' '));
    } else if (it.t === 'ell') {
      const cl = get(k, 'c'), rl = get(k, 'r'), cn = cl.find((x) => /^[A-Z]$/.test(x)), other = cl.filter((x) => x !== cn).concat(rl);
      const round = Math.abs(it.rx - it.ry) < 1;
      out.push(round ? `Aylana: markazi${cn ? ' ' + cn : ''}${fmt(it.c)}, radiusi chizmada ≈${r1(it.rx / CELL)} katak${other.length ? `, yonida yozuv «${other.join(', ')}»` : ''}${it.fill ? ", ichi bo'yalgan" : ''}.`
        : `Ellips: markazi${cn ? ' ' + cn : ''}${fmt(it.c)}, yarim o'qlari ≈${r1(it.rx / CELL)} va ${r1(it.ry / CELL)} katak.`);
    } else if (it.t === 'free') out.push(`Qo'lda chizilgan egri chiziq (tanilmagan), ${fmt(it.pts[0])} dan ${fmt(it.pts[it.pts.length - 1])} gacha.`);
  });
  return out.concat(free).join('\n');
}
const FILLMAP = { blue: '#BFD4FF', pink: '#FFD3EC', green: '#C6F0D8', yellow: '#FFE3A6', purple: '#DDD2FF', orange: '#FFD0D0' };
// AI qaytargan shakllarni (katak birligida) varaq o'rtasiga joylab, chizma elementlariga aylantiradi.
export function fromShapes(shapes, W, H) {
  const pts = []; shapes.forEach((s) => { if (s.p) pts.push(...s.p); if (s.c) { pts.push([s.c[0] - s.r, s.c[1] - s.r], [s.c[0] + s.r, s.c[1] + s.r]); } if (s.t === 'label') pts.push([s.x, s.y]); });
  if (!pts.length) return [];
  const x0 = Math.min(...pts.map((p) => p[0])), x1 = Math.max(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1])), y1 = Math.max(...pts.map((p) => p[1]));
  const cols = Math.floor(W / CELL), rows = Math.floor(H / CELL);
  let k = 1; const fitK = Math.min((cols - 2) / Math.max(1, x1 - x0), (rows - 2) / Math.max(1, y1 - y0)); if (fitK < 1) k = Math.max(0.25, Math.floor(fitK * 4) / 4);   // sig'masa kichraytirish
  const dx = Math.round((cols - (x1 - x0) * k) / 2 - x0 * k), dy = Math.round((rows - (y1 - y0) * k) / 2 - y0 * k);
  const P = (p) => [(p[0] * k + dx) * CELL, (p[1] * k + dy) * CELL], ink = '#12172B';
  return shapes.map((s) => {
    if (s.t === 'poly') return { t: 'poly', p: s.p.map(P), ...(s.right ? { right: s.right } : {}), col: ink, w: 2.8, ...(s.fill ? { fill: FILLMAP[s.fill] } : {}) };
    if (s.t === 'line') return { t: 'line', p: s.p.map(P), col: ink, w: 2.6 };
    if (s.t === 'angle') return { t: 'arc', p: s.p.map(P), col: '#6A4CE0', w: 2 };
    if (s.t === 'circle') { const c = P(s.c); return { t: 'ell', c, rx: s.r * k * CELL, ry: s.r * k * CELL, col: ink, w: 2.8, ...(s.fill ? { fill: FILLMAP[s.fill] } : {}) }; }
    if (s.t === 'label') { const [x, y] = P([s.x, s.y]), v = String(s.s), letter = /^[A-Z]'?$/.test(v), unk = /^(x|y|\?)$/i.test(v); return { t: 'text', x, y, s: v, size: letter ? 20 : 18, col: unk ? '#C8333A' : letter ? ink : '#1B4FCB', b: 1 }; }
    return null;
  }).filter(Boolean);
}
// AI yoki menyu bergan shakl tavsifini (fig) varaq o'rtasiga aniq chizma qilib joylaydi
export function fromFig(spec, W, H, opt = {}) {
  const fr = opt.frac || 1, w = (W - CELL * 2) * fr, h = (H - CELL * 2) * fr;
  const { res, item } = figItem(spec, { x: (W - w) / 2, y: (H - h) / 2, w, h }, { maxK: opt.maxK || 34 });
  if (item && opt.ai) item.ai = 1;
  return { item, errors: res.errors };
}
export async function aiChizma(payload) {
  let token = SB_KEY;
  try { const { data } = await sb().auth.getSession(); if (data?.session?.access_token) token = data.session.access_token; } catch (e) {}
  let r;
  try { r = await fetch(`${SB_URL}/functions/v1/sat-api`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY, Authorization: `Bearer ${token}` }, body: JSON.stringify(Object.assign({ action: 'chizma' }, payload)) }); }
  catch (e) { throw new Error("Internetga ulanib bo'lmadi. Qayta urinib ko'ring."); }
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.msg || "Mentor hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring.");
  return d;
}
export const tgShare = (url, text) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
