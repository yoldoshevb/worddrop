// Vaqtinchalik yopilish sinovi (tarmoqsiz):   node scripts/qa/tamir_test.mjs   (Node 22.18+)
// Darvoza (tamir.v1.js), bot qarori (tg-v101/tamir.ts), nusxalar bir xilligi va sahifalardagi ulanish.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as B from '../../backend/supabase/functions/tg-v101/tamir.ts';
const o = (p) => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');

// 1) nusxalar va ulanish
for (const f of ['tamir.v1.js', 'tamir/index.html']) assert.equal(o('fronted/' + f), o('satscholar/public/' + f), f + ' ikki joyda bir xil emas');
for (const f of ['index', 'app', 'onboarding', 'community', 'typing']) {
  const src = [...o(`fronted/${f}.html`).matchAll(/<script(?:\s[^>]*src="([^"]+)")?/g)].map((m) => m[1]);
  if (f === 'app') src.shift(); // parol tiklash belgisini eslab qoladigan qisqa skript eng birinchi turadi
  assert.deepEqual(src.slice(0, 2), ['/domain.v1.js', '/tamir.v1.js'], f + '.html: darvoza ikkinchi skript bo‘lishi kerak');
}
for (const f of ['privacy', 'terms', 'faq', 'about', 'verify']) assert(!o(`fronted/${f}.html`).includes('tamir.v1.js'), f + ' ochiq qoladi');
{ // xatlar haqidagi xabar yopiq paytda ham adminga boradi, keyin bot jim turadi
  const c = o('backend/supabase/functions/tg-bot/index.ts').split('async function cron()')[1];
  assert(c.indexOf('xatTick()') > 0 && c.indexOf('xatTick()') < c.indexOf('kv("tamir"'), 'xatTick yopilishdan oldin turadi'); assert(c.indexOf('kv("tamir"') < c.indexOf('wd_tg_posts')); }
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
  [xb('/start wl_' + T), 'otkaz'], [xb('/start'), 'xabar'], [xb('/start wl_x'), 'xabar'], [xb('/start 0123456789abcdef'), 'otkaz'], [xb('/start 0123456789abcdeg'), 'xabar'], [xb('/start level'), 'xabar'], [xb('/start r_' + 'a'.repeat(32)), 'xabar'], [xb('salom'), 'xabar'], [xb('/pro'), 'xabar'],
  [xb(undefined, 'private', { voice: {} }), 'xabar'], [xb('/paysupport'), 'otkaz'], [xb('/terms'), 'otkaz'], [xb('pul yechildi', 'private'), 'otkaz', true], [xb('/quiz'), 'xabar', true],
  [xb(undefined, 'private', { successful_payment: {} }), 'otkaz'], [xb('drop salom', 'supergroup'), 'jim'], [{ my_chat_member: {} }, 'otkaz'], [{ pre_checkout_query: {} }, 'tolov'],
  [{ callback_query: { data: 'wl:42:' + T } }, 'otkaz'], [{ callback_query: { data: 'q' } }, 'ogohlantir'], [{ callback_query: {} }, 'ogohlantir'], [{}, 'jim'],
]) assert.equal(B.tamirYol(u, sup), y, JSON.stringify(u));
const now = Date.parse('2026-12-31T00:00:00Z');
assert.equal(B.muddat('2027-01-13T20:00:00Z', now), '14-yanvargacha '); assert.equal(B.muddat(null, now), 'Hozircha '); assert.equal(B.muddat('2026-12-01', now), 'Hozircha ');
assert.equal(B.tamirXabar({ lib: 'javascript:1' }, now).reply_markup.inline_keyboard[0][0].web_app.url, B.LIB);
assert(B.tamirQisqa(ON, now).length < 200);
// 5) e'lon sahifasi: parol tiklash yopiq paytda (soxta DOM va tarmoq; haqiqiy hisob ishlatilmaydi)
const JS = [...o('fronted/tamir/index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
async function sahifa(url, { admin = false, tirik = true } = {}) {
  const u = new URL(url), el = {}, ls = {}, r = { ketdi: null, put: null, el, parol(v) { E('pP').value = v; E('par>').L.submit({ preventDefault() {} }); } };
  const E = (id) => (el[id] ??= { id, hidden: true, textContent: '', value: '', href: '', L: {}, addEventListener(n, f) { this.L[n] = f; }, get firstElementChild() { return E(id + '>'); }, classList: { add() {}, remove() {} } });
  const st = (d) => ({ getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; } });
  const j = (status, b) => ({ ok: status < 300, status, json: async () => b });
  const w = { document: { getElementById: E, querySelector: () => E('svg'), body: E('body'), addEventListener() {}, hidden: false, title: '' }, navigator: {}, localStorage: st(ls), sessionStorage: st({}), URLSearchParams, URL, Date, JSON, Math, Promise, console, encodeURIComponent,
    matchMedia: () => ({ matches: false }), history: { replaceState() {} }, location: { hostname: u.hostname, pathname: u.pathname, search: u.search, hash: u.hash, origin: u.origin, replace: (x) => { r.ketdi ??= x; } },
    fetch: async (a, q = {}) => { if (/auth\/v1\/user$/.test(a)) { if (q.method === 'PUT') { r.put = { b: JSON.parse(q.body), t: q.headers.Authorization }; return j(200, {}); } return tirik ? j(200, { id: 'u1' }) : j(403, {}); }
      if (/wd_is_admin$/.test(a)) return j(200, admin); if (/rpc\/wd_tamir$/.test(a)) return j(200, ON); return j(404, {}); } };
  w.window = w; w.parent = w; vm.runInNewContext(JS, w); r.kut = () => new Promise((z) => setTimeout(z, 15)); await r.kut(); return r;
}
const TOK = 'access_token=AT&expires_in=3600&refresh_token=RT&sb=&token_type=bearer&type=recovery';
// Supabase qaytish manzilidagi # ustiga yana # qo'shadi: ikkala ko'rinish ham o'qilsin
for (const x of ['#' + TOK, '#type=recovery#' + TOK]) for (const admin of [false, true]) {
  r = await och('https://worddrop.uz/app.html' + x, { server: ON }); assert(r.ketdi.endsWith(x), 'darvoza havolani yo‘qotmaydi');
  const p = await sahifa('https://worddrop.uz' + r.ketdi, { admin });
  assert.equal(p.el.par.hidden, false, 'yangi parol oynasi ochiladi'); assert.equal(p.ketdi, null, 'parol yozilguncha ketib qolmaydi');
  p.parol('12'); assert.equal(p.put, null);
  p.parol('yangi-parol'); await p.kut();
  assert.deepEqual(JSON.parse(JSON.stringify(p.put)), { b: { password: 'yangi-parol' }, t: 'Bearer AT' }); assert.equal(p.el.par.hidden, true); assert.match(p.el.gap.textContent, /saqlandi.*Bookshelf/);
  assert.equal(p.ketdi, admin ? '/app.html' : null);
}
{ // ilova belgini darvozadan oldin o'qib, manzildan o'chirgan holat
  const u = 'https://worddrop.uz/app.html?type=recovery#' + TOK, ls = {}, s = { on: true };
  const rr = await och(u, { server: { get on() { return s.on; } }, ls }); assert(rr.ketdi.includes('access_token=AT')); }
{ // haqiqiy zanjir: app.html dagi birinchi skript manzilni to'g'rilaydi, keyin darvoza, keyin e'lon sahifasi
  const bosh = o('fronted/app.html').match(/<head><script>([\s\S]*?)<\/script>/)[1];
  for (const x of ['?type=recovery#' + TOK, '#type=recovery#' + TOK, '?type=recovery#error=access_denied&error_code=otp_expired']) {
    const loc = new URL('https://worddrop.uz/app.html' + x), ls = {}, w = { localStorage: { length: 0, setItem: (k, v) => { ls[k] = v; } }, location: loc, history: { replaceState: (a, b, c) => { w.location = loc.href = new URL(c, loc).href; } } };
    w.window = w; vm.runInNewContext(bosh, w);
    const g = await och(loc.href, { server: ON, ls }), q = await sahifa('https://worddrop.uz' + g.ketdi);
    if (x.includes('error')) assert.match(q.el.gap.textContent, /eskirgan/); else assert.equal(q.el.par.hidden, false, x);
  } }
let p = await sahifa('https://worddrop.uz/tamir/?d=%2Fapp.html#type=recovery#' + TOK, { tirik: false }); assert.match(p.el.gap.textContent, /eskirgan/); assert.notEqual(p.el.par?.hidden, false);
p = await sahifa('https://worddrop.uz/tamir/?d=%2F#error=access_denied&error_code=otp_expired'); assert.match(p.el.gap.textContent, /eskirgan/);
p = await sahifa('https://worddrop.uz/tamir/?d=%2F'); assert.equal(p.el.gap?.textContent ?? '', ''); assert.equal(p.el.kut.href, B.LIB); assert.equal(p.ketdi, null);
p = await sahifa('https://worddrop.uz/tamir/?d=%2Fapp.html%3Ftype%3Drecovery%26a%3D1%26b%3D2#' + TOK, { admin: true }); p.parol('yangi-parol'); await p.kut(); assert.equal(p.ketdi, '/app.html?a=1&b=2');
for (const f of ['fronted/tamir/index.html', 'backend/supabase/functions/tg-v101/tamir.ts', 'backend/supabase/migrations/20261230010000_wd_tamir.sql']) assert(!o(f).includes('kutubxona.worddrop.uz') && o(f).includes(B.LIB), f + ': eski manzil');
console.log('tamir: hammasi joyida');
