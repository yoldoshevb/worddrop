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
export async function adoptLocal(uid) {
  if (!uid) return;
  const v = read();
  if (v.owner && v.owner !== uid) { v.a = []; }   // boshqa hisobniki — ular o'sha hisobning bulutida
  v.owner = uid; write(v);
  await pushPending().catch(() => {});
}
// Chiqish: avval saqlanmaganlarini bulutga yuboradi, so'ng shu brauzerdagi nusxani tozalaydi
export async function signOutClean(scope) {
  await pushPending().catch(() => {});
  const v = read(); write({ a: v.a.filter((a) => !a.synced && !v.owner), owner: null });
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
  if (v.owner !== u.id) { if (v.owner) { v.a = []; } v.owner = u.id; write(v); v = read(); }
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
