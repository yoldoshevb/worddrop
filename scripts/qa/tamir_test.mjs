// Vaqtinchalik yopilish sinovi (tarmoqsiz):   node scripts/qa/tamir_test.mjs   (Node 22.18+)
// Darvoza (tamir.v1.js), bot qarori (tg-v101/tamir.ts), nusxalar bir xilligi va sahifalardagi ulanish.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as B from '../../backend/supabase/functions/tg-v101/tamir.ts';
const o = (p) => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');

// 1) nusxalar va ulanish
for (const f of ['tamir.v1.js', 'tamir/index.html']) assert.equal(o('fronted/' + f), o('satscholar/public/' + f), f + ' ikki joyda bir xil emas');
for (const f of ['index', 'app', 'onboarding', 'about', 'faq', 'community', 'typing']) {
  const src = [...o(`fronted/${f}.html`).matchAll(/<script(?:\s[^>]*src="([^"]+)")?/g)].map((m) => m[1]);
  assert.deepEqual(src.slice(0, 2), ['/domain.v1.js', '/tamir.v1.js'], f + '.html: darvoza ikkinchi skript bo‘lishi kerak');
}
for (const f of ['privacy', 'terms', 'verify']) assert(!o(`fronted/${f}.html`).includes('tamir.v1.js'), f + ' ochiq qoladi');
assert(o('satscholar/src/components/Head.astro').includes('src="/tamir.v1.js"'));

// 2) darvoza
const GATE = o('fronted/tamir.v1.js'), WD = 'sb-jgeycbyaoiybpudakgmk-auth-token';
async function och(url, { ls = {}, ss = {}, server = { on: false }, status = 200, ua = 'Mozilla/5.0 Android', koz = '' } = {}) {
  const u = new URL(url), xot = (d) => ({ getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; } });
  const r = { ketdi: null, ls, ss, sorov: 0 };
  const doc = { documentElement: { style: { visibility: koz } }, addEventListener() {}, hidden: false };
  const w = { document: doc, navigator: { userAgent: ua }, localStorage: xot(ls), sessionStorage: xot(ss), console, Date, JSON, Math, encodeURIComponent, setTimeout,
    location: { hostname: u.hostname, pathname: u.pathname, search: u.search, hash: u.hash, replace: (x) => { r.ketdi ??= x; } },
    fetch: async () => { r.sorov++; if (server === 'yoq') throw new Error('net'); return { ok: status === 200, status, json: async () => server }; } };
  w.window = w; vm.runInNewContext(GATE, w); await new Promise((z) => setTimeout(z, 5)); r.w = w; return r;
}
const ON = { on: true, lib: B.LIB, until: '2027-01-13T10:00:00Z', davr: [['2026-12-30T10:00:00Z', null]] };
let r;
r = await och('https://worddrop.uz/app.html'); assert.equal(r.ketdi, null); assert.equal(JSON.parse(r.ls.wd_tamir).on, false);
r = await och('https://worddrop.uz/app.html?x=1#ml', { server: ON }); assert.equal(r.ketdi, '/tamir/?d=%2Fapp.html%3Fx%3D1#ml');
r = await och('https://sat.worddrop.uz/daftar/', { server: ON }); assert.equal(r.ketdi, '/tamir/?d=%2Fdaftar%2F');
r = await och('https://worddrop.uz/app.html', { server: 'yoq', ls: { wd_tamir: JSON.stringify(ON) } }); assert(r.ketdi, 'internetsiz ham oxirgi holat ishlaydi');
r = await och('https://worddrop.uz/app.html', { server: 'yoq' }); assert.equal(r.ketdi, null);
r = await och('https://worddrop.uz/app.html', { status: 404, ls: { wd_tamir: JSON.stringify(ON) }, ss: {} }); assert.equal(JSON.parse(r.ls.wd_tamir).on, false);
r = await och('https://worddrop.uz/app.html', { status: 500 }); assert.equal(r.ketdi, null);
const adm = { wd_tamir_admin: '"u1"', [WD]: JSON.stringify({ user: { id: 'u1' } }) };
r = await och('https://worddrop.uz/app.html', { server: ON, ls: { ...adm } }); assert.equal(r.ketdi, null, 'admin o‘tadi');
r = await och('https://worddrop.uz/app.html', { server: ON, ls: { ...adm, [WD]: JSON.stringify({ user: { id: 'u2' } }) } }); assert(r.ketdi, 'boshqa hisob o‘tmaydi');
r = await och('https://sat.worddrop.uz/', { server: ON, ls: { ...adm } }); assert(r.ketdi, 'SAT o‘z kirishini tekshiradi');
r = await och('https://worddrop.uz/tamir/?d=/', { server: ON }); assert.equal(r.ketdi, null); assert.equal(r.sorov, 0);
r = await och('https://worddrop.uz/', { server: ON, ua: 'Googlebot/2.1' }); assert.equal(r.ketdi, null);
r = await och('https://worddrop-app.uz/app.html', { server: ON }); assert.equal(r.ketdi, null, 'eski domen avval ko‘chiradi');
r = await och('https://worddrop-app.uz/app.html#tgWebAppData=q', { server: ON }); assert(r.ketdi, 'eski domen Telegram ichida');
r = await och('https://worddrop.uz/app.html', { server: ON, koz: 'hidden' }); assert.equal(r.ketdi, null, 'ma’lumot ko‘chirish uzilmaydi');
r = await och('https://tamir-yopilish.yoldoshev.pages.dev/'); assert(r.ketdi); assert.equal(r.sorov, 0);
{ const ss = {}; let n = 0; for (let i = 0; i < 9; i++) if ((await och('https://worddrop.uz/', { server: ON, ss })).ketdi) n++; assert.equal(n, 5, 'aylanib qolmaydi'); }

// 3) yopiq kunlar soni (streak)
r = await och('https://worddrop.uz/app.html', { server: { on: false, davr: [['2026-12-30T10:00:00Z', '2027-01-13T10:00:00Z']] } });
const kun = r.w.__wdTamirKun;
assert.equal(kun('Tue Dec 29 2026', 'Thu Jan 14 2027'), 15); assert.equal(kun('Wed Dec 30 2026', 'Wed Jan 13 2027'), 13);
assert.equal(kun('Mon Dec 21 2026', 'Thu Jan 14 2027'), 15, 'yopilishdan oldingi kunlar hisobga olinmaydi');
assert.equal(kun('Wed Jan 13 2027', 'Thu Jan 14 2027'), 0); assert.equal(kun('x', 'y'), 0);

// 4) bot
const xb = (text, type = 'private', q = {}) => ({ message: { chat: { id: 1, type }, from: { id: 1 }, text, ...q } });
const T = 'A'.repeat(32);
for (const [u, y, sup] of [
  [xb('/start wl_' + T), 'otkaz'], [xb('/start'), 'xabar'], [xb('/start wl_x'), 'xabar'], [xb('/start r_' + 'a'.repeat(32)), 'xabar'], [xb('salom'), 'xabar'], [xb('/pro'), 'xabar'],
  [xb(undefined, 'private', { voice: {} }), 'xabar'], [xb('/paysupport'), 'otkaz'], [xb('/terms'), 'otkaz'], [xb('pul yechildi', 'private'), 'otkaz', true], [xb('/quiz'), 'xabar', true],
  [xb(undefined, 'private', { successful_payment: {} }), 'otkaz'], [xb('drop salom', 'supergroup'), 'jim'], [{ my_chat_member: {} }, 'otkaz'], [{ pre_checkout_query: {} }, 'tolov'],
  [{ callback_query: { data: 'wl:42:' + T } }, 'otkaz'], [{ callback_query: { data: 'q' } }, 'ogohlantir'], [{ callback_query: {} }, 'ogohlantir'], [{}, 'jim'],
]) assert.equal(B.tamirYol(u, sup), y, JSON.stringify(u));
const now = Date.parse('2026-12-31T00:00:00Z');
assert.equal(B.muddat('2027-01-13T20:00:00Z', now), '14-yanvargacha '); assert.equal(B.muddat(null, now), 'Hozircha '); assert.equal(B.muddat('2026-12-01', now), 'Hozircha ');
assert.equal(B.tamirXabar({ lib: 'javascript:1' }, now).reply_markup.inline_keyboard[0][0].web_app.url, B.LIB);
assert(B.tamirQisqa(ON, now).length < 200);
console.log('tamir: hammasi joyida');
