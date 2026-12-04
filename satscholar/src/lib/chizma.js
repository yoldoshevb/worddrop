// Chizma: rasmni sahifaga moslash, PNG karta yasash va havola orqali ulashish.
import { drawItem, bounds, texPlain, CELL } from './shapes.js';
import { sb } from './supabase.js';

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
  return items.filter((it) => !it.er).map((it) => { const o = Object.assign({}, it); delete o.id; delete o.name; if (o.pts) o.pts = o.pts.map((p) => [round(p[0]), round(p[1])]); if (o.p) o.p = o.p.map((p) => [round(p[0]), round(p[1])]); if (o.c) o.c = [round(o.c[0]), round(o.c[1])]; return o; });
}
export async function createShare(d) {
  const payload = { v: 1, items: pack(d.items), measure: !!d.measure, q: d.q || '', opts: d.kind === 'test' ? d.opts : undefined, note: d.kind === 'plain' ? d.note || '' : undefined };
  const { data, error } = await sb().rpc('sat_share_create', { p_kind: d.kind, p_data: payload, p_correct: d.kind === 'test' ? d.correct : null });
  if (error) throw new Error(/busy/.test(error.message) ? "Hozir juda ko'p so'rov bor. Bir daqiqadan keyin urinib ko'ring." : "Havola yaratib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.");
  return data;
}
export async function getShare(id) { const { data, error } = await sb().rpc('sat_share_get', { p_id: id }); if (error) throw error; return data; }
export async function answerShare(id, choice) { const { data, error } = await sb().rpc('sat_share_answer', { p_id: id, p_choice: choice }); if (error) throw error; return data; }
export const tgShare = (url, text) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
