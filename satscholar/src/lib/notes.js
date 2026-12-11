// «Daftar» ma'lumot qatlami: yozuvlar brauzerning IndexedDB'sida turadi (internetsiz ishlaydi),
// hisobga kirilgan bo'lsa Supabase'dagi sat_notes jadvali bilan sinxronlanadi.
//
// Yozuv: { id, rev, deleted, synced, owner, data: { title, tags[], topic, blocks[], srs, from, created } }
//   rev     — oxirgi o'zgarish vaqti (ms). Ikki qurilmada bir yozuv o'zgarsa, kattaroq rev yutadi.
//   owner   — hisob ID (mehmon uchun null). Boshqa hisob kirganda yozuvlar aralashmaydi.
//   synced  — bulutga yetib borganmi. Yetib bormagan yozuv hech qachon o'chirilmaydi.
import { sb } from './supabase.js';

const DB = 'satscholar-daftar', VER = 1;
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => ((Math.random() * 16) | 0).toString(16)));
export const bid = () => Math.random().toString(36).slice(2, 10);

let dbP = null;
function db() {
  return (dbP ||= new Promise((res, rej) => {
    const r = indexedDB.open(DB, VER);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('notes')) d.createObjectStore('notes', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
}
const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function tx(store, mode, fn) {
  const d = await db(), t = d.transaction(store, mode), s = t.objectStore(store);
  const out = await fn(s);
  await new Promise((res, rej) => { t.oncomplete = res; t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); });
  return out;
}
const getMeta = (k) => tx('meta', 'readonly', (s) => req(s.get(k)));
const setMeta = (k, v) => tx('meta', 'readwrite', (s) => req(s.put(v, k)));

/* ───────── kim? (internetsiz ham: sessiya brauzerda saqlangan) ───────── */
export async function owner() {
  try { const { data } = await sb().auth.getSession(); return data?.session?.user?.id || null; } catch (e) { return null; }
}

/* ───────── o'qish / yozish ───────── */
const listeners = new Set();
export const onChange = (f) => { listeners.add(f); return () => listeners.delete(f); };
const emit = () => listeners.forEach((f) => { try { f(); } catch (e) {} });

export async function all() {
  const me = await owner();
  const list = await tx('notes', 'readonly', (s) => req(s.getAll()));
  return list.filter((n) => !n.deleted && (n.owner || null) === me);
}
export async function get(id) { return tx('notes', 'readonly', (s) => req(s.get(id))); }

export async function save(note) {
  const me = await owner();
  const n = Object.assign({}, note, { id: note.id || uuid(), rev: Math.max(Date.now(), (note.rev || 0) + 1), synced: false, owner: me });
  n.data = Object.assign({ title: '', tags: [], blocks: [], created: Date.now() }, n.data);
  await tx('notes', 'readwrite', (s) => req(s.put(n)));
  emit(); schedule();
  return n;
}
export async function remove(id) {
  const n = await get(id); if (!n) return;
  await save(Object.assign({}, n, { deleted: true }));
}
export function blank(extra = {}) {
  return { id: uuid(), rev: 0, deleted: false, data: Object.assign({ title: '', tags: [], topic: '', blocks: [{ id: bid(), t: 'text', md: '' }], created: Date.now(), srs: null }, extra) };
}

/* ───────── takrorlash (unutmaslik uchun): 1 → 3 → 7 → 21 → 60 kun ───────── */
const DAY = 864e5, INT = [1, 3, 7, 21, 60];
export const isDue = (n, now = Date.now()) => !!(n.data.srs && n.data.srs.on && n.data.srs.due <= now);
export function srsOn(n) { return Object.assign({}, n, { data: Object.assign({}, n.data, { srs: { on: true, box: 0, due: Date.now() + DAY, n: 0 } }) }); }
export function srsOff(n) { return Object.assign({}, n, { data: Object.assign({}, n.data, { srs: null }) }); }
// rate: 2 — oson esladim, 1 — qiynalib esladim, 0 — unutibman
export function srsRate(n, rate) {
  const s = Object.assign({ on: true, box: 0, n: 0 }, n.data.srs);
  const box = rate === 2 ? Math.min(INT.length - 1, s.box + 1) : rate === 1 ? s.box : 0;
  const days = rate === 0 ? 1 : INT[box] * (rate === 1 ? 0.6 : 1);
  return Object.assign({}, n, { data: Object.assign({}, n.data, { srs: { on: true, box, due: Date.now() + Math.max(1, days) * DAY, n: s.n + 1, last: Date.now() } }) });
}

/* ───────── sinxron ───────── */
let timer = null, running = null;
export const status = { state: 'local', at: 0, err: '' };   // local | syncing | ok | offline | noTable
function schedule() { clearTimeout(timer); timer = setTimeout(() => sync().catch(() => {}), 1500); }
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => schedule());
}

// Mehmon yozuvlari hisobga kirganda shu hisobga o'tadi (boshqa hisobniki emas)
async function adopt(me) {
  if (!me) return;
  const list = await tx('notes', 'readonly', (s) => req(s.getAll()));
  const guest = list.filter((n) => !n.owner);
  if (!guest.length) return;
  await tx('notes', 'readwrite', (s) => Promise.all(guest.map((n) => req(s.put(Object.assign({}, n, { owner: me, synced: false }))))));
}

export function sync() { return (running ||= doSync().finally(() => { running = null; })); }
async function doSync() {
  const me = await owner();
  if (!me) { status.state = 'local'; emit(); return; }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) { status.state = 'offline'; emit(); return; }
  status.state = 'syncing'; emit();
  try {
    await adopt(me);
    const c = sb();
    // 1) yuborish
    const local = await tx('notes', 'readonly', (s) => req(s.getAll()));
    const out = local.filter((n) => n.owner === me && !n.synced);
    for (let i = 0; i < out.length; i += 50) {
      const part = out.slice(i, i + 50);
      const { error } = await c.from('sat_notes').upsert(part.map((n) => ({ id: n.id, rev: n.rev, deleted: !!n.deleted, data: n.data })), { onConflict: 'id' });
      if (error) throw error;
      await tx('notes', 'readwrite', (s) => Promise.all(part.map(async (n) => {
        const cur = await req(s.get(n.id));
        if (cur && cur.rev === n.rev) return req(s.put(Object.assign({}, cur, { synced: true })));
      })));
    }
    // 2) tortib olish (oxirgi marta olingandan beri o'zgarganlar)
    const ck = 'cursor:' + me;
    let cursor = (await getMeta(ck)) || '1970-01-01T00:00:00Z';
    for (let page = 0; page < 20; page++) {
      const { data, error } = await c.from('sat_notes').select('id,rev,deleted,data,updated_at').gt('updated_at', cursor).order('updated_at', { ascending: true }).limit(200);
      if (error) throw error;
      if (!data || !data.length) break;
      await tx('notes', 'readwrite', (s) => Promise.all(data.map(async (r) => {
        const cur = await req(s.get(r.id));
        if (cur && cur.rev > r.rev && !cur.synced) return;            // mahalliy nusxa yangiroq — keyingi yuborishda ketadi
        return req(s.put({ id: r.id, rev: Number(r.rev), deleted: r.deleted, data: r.data, synced: true, owner: me }));
      })));
      cursor = data[data.length - 1].updated_at;
      await setMeta(ck, cursor);
      if (data.length < 200) break;
    }
    status.state = 'ok'; status.at = Date.now(); status.err = '';
  } catch (e) {
    const msg = String(e?.message || e?.code || e);
    // Jadval hali yaratilmagan bo'lsa — yozuvlar shunchaki shu qurilmada qoladi
    status.state = /sat_notes|PGRST205|42P01|schema cache/i.test(msg) ? 'noTable' : (navigator.onLine === false ? 'offline' : 'err');
    status.err = msg;
  }
  emit();
}
