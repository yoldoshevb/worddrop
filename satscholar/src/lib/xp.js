// XP, daraja va seriya: mashq urinishlaridan hisoblanadi (to'g'ri javob 10, xato 2, kunning savoli 5).
import { attempts } from './store.js';
export const LEVELS = [[0, 'Boshlovchi'], [150, 'Izlanuvchi'], [400, 'Bilimdon'], [800, 'Tadqiqotchi'], [1400, 'Mohir'], [2200, 'Ustoz'], [3200, 'Ekspert'], [4500, 'Olim'], [6000, 'Akademik'], [8000, 'Scholar']];
export const GOAL = 60;
const dk = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function tamirKunlari(dk) {
  const s = new Set(); let h = null; try { h = JSON.parse(localStorage.getItem('wd_tamir') || 'null'); } catch { /* server yoki yopiq xotira */ }
  for (const [a, b] of h?.davr || []) { const z = Math.min(b ? Date.parse(b) : Date.now(), Date.now()); for (let t = Date.parse(a); t < z; t += 864e5) s.add(dk(t)); if (z > Date.parse(a)) s.add(dk(z)); }
  return s;
}
export function stats(extraToday = 0) {
  const ats = attempts(); let xp = 0, today = 0; const days = new Set(); const t0 = dk(Date.now());
  ats.forEach((a) => { const g = (a.items || []).reduce((s, it) => s + (it.c ? 10 : 2), 0); xp += g; days.add(dk(a.ts)); if (dk(a.ts) === t0) today += g; });
  xp += extraToday; today += extraToday; if (extraToday) days.add(t0);
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const lo = LEVELS[i][0], hi = LEVELS[i + 1] ? LEVELS[i + 1][0] : lo;
  // Sayt ta'mirda yopiq bo'lgan kunlar seriyani uzmaydi, lekin unga qo'shilmaydi ham (tamir.v1.js)
  const yopiq = tamirKunlari(dk);
  let streak = 0, t = Date.now(); if (!days.has(dk(t))) t -= 864e5; while (days.has(dk(t)) || yopiq.has(dk(t))) { if (days.has(dk(t))) streak++; t -= 864e5; }
  return { xp, today, level: i + 1, name: LEVELS[i][1], prog: hi > lo ? (xp - lo) / (hi - lo) : 1, toNext: hi - xp, streak, days };
}
