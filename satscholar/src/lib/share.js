// Daftar yozuvini fayl qilish (PNG / PDF / HTML), yuklab olish va Drop AI botga (Telegram) yuborish.
// Telegram Mini App ichida ochilganda (bot tugmasi orqali) — initData bilan avtomatik kirish.
import { sb, SB_URL, SB_KEY } from './supabase.js';

const fname = (t, ext) => ((t || 'daftar').replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) || 'daftar') + '.' + ext;
// rasmga tushmaydiganlar: tahrir asboblari, kattalashtirish tugmalari, «ifoda qo'shish», o'chirish, namunalar
const HIDE = ['no-export', 'p3-zoom', 'gl-add', 'gl-x', 'gl-ex', 'gl-dot', 'mx-wait'];
const filter = (el) => !(el.classList && HIDE.some((c) => el.classList.contains(c)));
let fontCss = null;
async function canvasOf(paper) {
  const [{ toCanvas }, { katexCss }] = await Promise.all([import('html-to-image'), import('./exportHtml.js')]);
  // KaTeX shriftlari aniq og'irligi/uslubi bilan (aks holda formulalar qalin chiqib qolardi)
  if (!fontCss) fontCss = (await katexCss()).match(/@font-face\{[^}]+\}/g).join('');
  return toCanvas(paper, { pixelRatio: 2, backgroundColor: '#ffffff', filter, fontEmbedCSS: fontCss });
}
export async function makeFile(kind, { note, paper, M }) {
  const title = note.data.title || 'Daftar yozuvi';
  if (kind === 'html') {
    const { buildHtml } = await import('./exportHtml.js');
    return { blob: await buildHtml({ note, paper, M }), name: fname(title, 'html') };
  }
  const c = await canvasOf(paper);
  if (kind === 'png') return { blob: await new Promise((r) => c.toBlob(r, 'image/png')), name: fname(title, 'png') };
  // PDF: A4 sahifalar; uzun yozuv sahifalarga bo'linadi (kesish joyi — bo'sh qatorga yaqin)
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const PW = pdf.internal.pageSize.getWidth(), PH = pdf.internal.pageSize.getHeight(), M0 = 32;
  const w = PW - 2 * M0, scale = w / c.width, pageH = Math.floor((PH - 2 * M0) / scale);
  const g = c.getContext('2d');
  let y = 0, first = true;
  while (y < c.height - 4) {
    let h = Math.min(pageH, c.height - y);
    if (y + h < c.height) {                      // matn qatorini o'rtasidan kesmaslik: pastdan yuqoriga oq qator qidiramiz
      const look = Math.min(260, Math.floor(h / 3)), data = g.getImageData(0, y + h - look, c.width, look).data;
      for (let r = look - 1; r > 0; r--) { let white = true; for (let x = 0; x < c.width; x += 6) { const k = (r * c.width + x) * 4; if (data[k] < 245 || data[k + 1] < 245 || data[k + 2] < 245) { white = false; break; } } if (white) { h = h - look + r; break; } }
    }
    const part = document.createElement('canvas'); part.width = c.width; part.height = h;
    part.getContext('2d').drawImage(c, 0, y, c.width, h, 0, 0, c.width, h);
    if (!first) pdf.addPage(); first = false;
    pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', M0, M0, w, h * scale);
    y += h;
  }
  pdf.setProperties({ title, creator: 'SATScholar Daftar' });
  return { blob: pdf.output('blob'), name: fname(title, 'pdf') };
}
export function download({ blob, name }) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function token() { try { const { data } = await sb().auth.getSession(); return data?.session?.access_token || null; } catch (e) { return null; } }

// Natija: { ok } | { error:'not_linked', link } | { error:'auth' } | xato (Error)
export async function sendTg(kind, file, note) {
  const t = await token();
  if (!t) return { error: 'auth', msg: "Telegram'ga yuborish uchun hisobingizga kiring." };
  const fd = new FormData();
  fd.append('action', 'tg-send'); fd.append('kind', kind); fd.append('title', note.data.title || 'Daftar yozuvi'); fd.append('id', note.id);
  fd.append('file', new File([file.blob], file.name, { type: file.blob.type }));
  const r = await fetch(`${SB_URL}/functions/v1/sat-api`, { method: 'POST', headers: { apikey: SB_KEY, Authorization: `Bearer ${t}` }, body: fd });
  const d = await r.json().catch(() => ({}));
  if (r.ok) return d;
  if (d.error === 'not_linked' || d.error === 'auth') return d;
  throw new Error(d.msg || "Telegram'ga yuborib bo'lmadi. Birozdan keyin qayta urinib ko'ring.");
}

/* ───────── Telegram Mini App ───────── */
export const inTelegram = () => typeof window !== 'undefined' && !!(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData);
export function loadTgScript() {
  if (window.Telegram && window.Telegram.WebApp) return Promise.resolve();
  return new Promise((res) => { const s = document.createElement('script'); s.src = 'https://telegram.org/js/telegram-web-app.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); setTimeout(res, 4000); });
}
// Bot tugmasidan ochilganda: sessiya bo'lmasa — Telegram imzosi bilan kirish (ulangan WordDrop hisobi)
export async function tgLogin() {
  await loadTgScript();
  if (!inTelegram()) return false;
  try { window.Telegram.WebApp.ready(); window.Telegram.WebApp.expand(); } catch (e) {}
  if (await token()) return true;
  const r = await fetch(`${SB_URL}/functions/v1/tg-bot`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }, body: JSON.stringify({ action: 'tg_login', init: window.Telegram.WebApp.initData }) });
  const d = await r.json().catch(() => ({}));
  if (!d.token_hash) return false;
  const { error } = await sb().auth.verifyOtp({ token_hash: d.token_hash, type: 'magiclink' });
  return !error;
}
