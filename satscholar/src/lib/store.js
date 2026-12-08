// Mashq natijalari: brauzerda saqlanadi, hisobga kirilgan bo'lsa Supabase'dagi sat_attempts bilan sinxronlanadi.
import { sb, currentUser } from './supabase.js';
const KEY = 'satscholar-attempts-v1';
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return Array.isArray(v.a) ? { a: v.a, owner: v.owner || null } : { a: [], owner: null }; } catch (e) { return { a: [], owner: null }; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16)));

export function attempts() { return read().a.slice().sort((x, y) => x.ts - y.ts); }
// Ko'nikma modeli uchun javoblar oqimi: [{ k, c, t }]
export function answerLog() { const out = []; attempts().forEach((a) => (a.items || []).forEach((it, i) => out.push({ k: it.k, c: it.c ? 1 : 0, t: a.ts + i }))); return out; }

// Mahalliy natijalar egasi: v.owner — hisob ID (null — mehmon). Boshqa hisob kirganda natijalar aralashmasin.
// Hali bulutga yetmagan natijalar HECH QACHON o'chirilmaydi: egasi uchun alohida «kutish qutisi»ga olinadi
// va o'sha hisob qayta kirganda yuboriladi.
const STASH = (uid) => 'satscholar-pending-' + uid;
function stash(owner, list) {
  if (!owner || !list.length) return;
  try { const k = STASH(owner), old = JSON.parse(localStorage.getItem(k) || '[]'), ids = new Set(old.map((a) => a.id)); localStorage.setItem(k, JSON.stringify(old.concat(list.filter((a) => !ids.has(a.id))))); } catch (e) { /* joy yo'q */ }
}
function unstash(uid, v) {
  try { const k = STASH(uid), list = JSON.parse(localStorage.getItem(k) || '[]'); if (!list.length) return; const ids = new Set(v.a.map((a) => a.id)); list.forEach((a) => { if (!ids.has(a.id)) v.a.push(a); }); localStorage.removeItem(k); } catch (e) { /* buzilgan */ }
}
// Hisob almashganda: avvalgi egasining yuborilmagan natijalari kutish qutisiga, yuborilganlari tashlanadi (ular bulutda)
function switchOwner(v, uid) {
  if (v.owner && v.owner !== uid) { stash(v.owner, v.a.filter((a) => !a.synced)); v.a = []; }
  v.owner = uid; unstash(uid, v);
  return v;
}
export async function adoptLocal(uid) {
  if (!uid) return;
  write(switchOwner(read(), uid));
  await pushPending().catch(() => {});
}
// Chiqish: avval saqlanmaganlarini bulutga yuboradi; yetib bormaganlari egasi uchun saqlanadi, so'ng nusxa tozalanadi
export async function signOutClean(scope) {
  await pushPending().catch(() => {});
  const v = read();
  if (v.owner) { stash(v.owner, v.a.filter((a) => !a.synced)); write({ a: [], owner: null }); }
  else write({ a: v.a.filter((a) => !a.synced), owner: null });
  try { await sb().auth.signOut(scope ? { scope } : undefined); } catch (e) { /* tarmoq */ }
}
export async function saveAttempt(at) {
  const v = read(); const rec = Object.assign({ id: uuid(), ts: Date.now(), synced: false }, at);
  v.a.push(rec); if (v.a.length > 400) v.a = v.a.slice(-400); write(v);
  pushPending().catch(() => {});
  return rec;
}
async function pushPending() {
  const u = await currentUser(); if (!u || u.is_anonymous) return;
  let v = read();
  if (v.owner !== u.id) { write(switchOwner(v, u.id)); v = read(); }
  const todo = v.a.filter((a) => !a.synced);
  for (const a of todo) {
    const { error } = await sb().from('sat_attempts').insert({ id: a.id, user_id: u.id, created_at: new Date(a.ts).toISOString(), section: a.sec, mode: a.mode, n: a.n, correct: a.c, dur_s: Math.round(a.dur || 0), items: (a.items || []).map((it) => ({ k: it.k, c: it.c ? 1 : 0, ms: it.ms || 0 })) });
    if (!error || /duplicate/i.test(error.message || '')) a.synced = true; else break;
  }
  write(v);
}
// Serverdagi urinishlarni yuklab, mahalliy ro'yxat bilan birlashtiradi (boshqa qurilmadagi mashqlar ham hisobga kiradi).
export async function syncAttempts() {
  const u = await currentUser(); if (!u || u.is_anonymous) return false;
  await pushPending().catch(() => {});
  const { data, error } = await sb().from('sat_attempts').select('id,created_at,section,mode,n,correct,dur_s,items').order('created_at', { ascending: true }).limit(1000);
  if (error || !data) return false;
  const v = read(), have = new Set(v.a.map((a) => a.id));
  data.forEach((r) => { if (!have.has(r.id)) v.a.push({ id: r.id, ts: Date.parse(r.created_at), sec: r.section, mode: r.mode, n: r.n, c: r.correct, dur: r.dur_s, items: r.items, synced: true }); else { const a = v.a.find((x) => x.id === r.id); a.synced = true; } });
  write(v); return true;
}
