// «Dars o'qildi» belgilari: har hisob uchun alohida va qurilmalar orasida sinxron (Supabase user_metadata.sat_seen).
// Mehmonniki — umumiy kalitda; hisobga kirilganda o'sha hisobga qo'shiladi.
import { sb } from './supabase.js';
const GUEST = 'satscholar-seen-lessons';
const key = (uid) => (uid ? `${GUEST}:${uid}` : GUEST);
const rd = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* joy yo'q */ } };
let uid = null, ready = null;
const merge = (...ms) => { const o = {}; ms.forEach((m) => Object.entries(m || {}).forEach(([k, t]) => { if (!o[k] || t < o[k]) o[k] = t; })); return o; };

// Darhol (sinxron) — oxirgi ma'lum hisob uchun mahalliy nusxa
export function seenNow() { return rd(key(uid)); }
// Bulut bilan birlashtirib qaytaradi (sahifa ochilganda bir marta)
export function loadSeen() {
  return (ready ||= (async () => {
    let u = null; try { const { data } = await sb().auth.getUser(); u = data?.user; } catch (e) { /* tarmoq */ }
    if (!u || u.is_anonymous) { uid = null; return rd(GUEST); }
    uid = u.id;
    const cloud = (u.user_metadata && u.user_metadata.sat_seen) || {}, guest = rd(GUEST), mine = rd(key(uid));
    const all = merge(cloud, mine, guest);
    wr(key(uid), all);
    if (Object.keys(guest).length) { try { localStorage.removeItem(GUEST); } catch (e) { /* yo'q */ } }
    if (Object.keys(all).length > Object.keys(cloud).length) { try { await sb().auth.updateUser({ data: { sat_seen: all } }); } catch (e) { /* keyin */ } }
    return all;
  })());
}
export async function markSeen(id) {
  await loadSeen().catch(() => {});
  const k = key(uid), v = rd(k); if (v[id]) return v;
  v[id] = Date.now(); wr(k, v);
  if (uid) { try { await sb().auth.updateUser({ data: { sat_seen: v } }); } catch (e) { /* keyingi safar loadSeen yuboradi */ } }
  return v;
}
