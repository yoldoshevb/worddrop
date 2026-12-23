// Ertalabki dayjest testi (tarmoqsiz, Telegram'siz):   node scripts/qa/digest_test.mjs   (Node 22.18+)
//   SAMPLE=1 node scripts/qa/digest_test.mjs   — tayyor xabar matnini ham chiqaradi.
// Xabarlar va harorat 2026-yil 22-dekabrdagi haqiqiy O'zA va MET Norway ma'lumotidan (xabar matni qisqartirilgan). AI javobi — qo'lda yozilgan namuna.
import assert from 'node:assert/strict';
import * as M from '../../backend/supabase/functions/tg-bot/digest.ts';

const DAY = '2026-12-23', at = (hm, day = DAY) => Date.parse(`${day}T${hm}:00+05:00`);
const P = 'https://uza.uz/oz/posts/';
const FEED = [
  ['Qiş mavsumida elektr taʼminoti barqarorligi qanday taʼminlanmoqda?', 'qish-mavsumida-elektr-taminoti-barqarorligi-qanday-taminlanmoqda_962867', 'Jamiyat', '14:52', 'Aholi va ijtimoiy soha obyektlarini uzluksiz elektr bilan taʼminlaş uçun 6 ming 670 nafardan ortiq xodimdan iborat 1 200 ta avariya-tiklaş brigadasi kecayu kunduz navbatçilik qilmoqda. Mavsumga tayyorgarlik doirasida 7 ming 700 kilometr elektr tarmogʻi va 2 ming 77 ta transformator yangilandi, 29 ming 683 kilometr tarmoq taʼmirlandi.'],
  ['Xitoyda MERS koronavirusi aniqlandi', 'xitoyda-mers-koronavirusi-aniqlandi-grenlandiya-bosh-vaziri-aqsh-tomonidan-ogirlab-ketilishi-ehtimolini-muhokama-qilgan_962893', 'Jahon', '15:54', 'Xitoyda 2015-yildan buyon ilk bor MERS koronavirusini yuqtiriş holatlari qayd etilgani va bir bemor vafot etgani maʼlum qilindi. Bu haqda xorijiy ommaviy axborot vositalari xabarlari şarhida aytiladi.'],
  ['Ikki buyuk şoir – bir millat qalbi: Toşkentda unutilmas adabiy xotira keçasi', 'ikki-buyuk-shoir-bir-millat-qalbi-toshkentda-unutilmas-adabiy-xotira-kechasi_962861', 'Madaniyat', '14:46', 'Alişer Navoiy nomidagi davlat akademik katta teatrida Erkin Vohidov tavalludining 90 yilligi va Abdulla Oripov tavalludining 85 yilligiga bagʻişlangan adabiy xotira keçasi boʻlib oʻtdi. Mehmonlar avval “Rubobim tori ikkidur” hujjatli filmini koʻrdi.'],
  ['Falsafa doktori dissertatsiyasi himoyasi', 'dissertatsiya_1', 'Ilmiy iş eʼlonlari', '15:00', 'Falsafa doktori ilmiy darajasini olish uchun dissertatsiya himoyasi boʻlib oʻtadi. Himoya ilmiy kengash majlisida oʻtkaziladi, istagan mutaxassislar qatnaşişi mumkin.'],
];
const rss = (rows = FEED) => `<?xml version="1.0"?><rss><channel>${rows.map(([t, u, c, h, d]) => `<item><title>${t.replace(/'/g, '&apos;')}</title><link>${u.startsWith('http') ? u : P + u}</link><category>${c}</category><pubDate>${new Date(`2026-12-22T${h}:00Z`).toUTCString()}</pubDate><description><![CDATA[<p>${d}</p>]]></description></item>`).join('')}</channel></rss>`;
const TEMPS = { '2026-12-22': { 19: -6.6, 20: -6.6, 21: -6.7, 22: -7, 23: -7.4 }, [DAY]: { 0: -8, 1: -8.4, 2: -8.8, 3: -9, 4: -7.2, 5: -4.4, 6: -2.4, 7: -1, 8: -.2, 9: .2, 10: .1, 11: -.8, 12: -3, 13: -3.9, 14: -4.4, 15: -4.8, 16: -5.2, 17: -5.7, 18: -6.1 } };
const met = (over = () => ({})) => ({ properties: { timeseries: Object.entries(TEMPS).flatMap(([d, hs]) => Object.entries(hs).map(([h, t]) => { const o = over(Number(h) + 5); return { time: `${d}T${String(h).padStart(2, '0')}:00:00Z`, data: { instant: { details: { air_temperature: t, wind_speed: o.wind ?? 1.2 } }, next_1_hours: { summary: { symbol_code: o.sym ?? 'clearsky_day' }, details: { precipitation_amount: o.mm ?? 0 } } } }; })) } });
const items = M.candidates(M.parseRss(rss()), at('07:30'));
const idx = (s) => items.findIndex((x) => x.title.includes(s));
const AI = {
  news: [
    { n: idx('elektr'), title: "Elektr tarmog'i qishga qanday tayyorlandi", text: "Uzilishlarni tezda bartaraf etish uchun 6 670 dan ortiq xodim 1 200 ta brigadada kechayu kunduz navbatda turibdi. Mavsum oldidan 7 700 kilometr tarmoq yangilangan." },
    { n: idx('MERS'), title: "Xitoyda MERS koronavirusi aniqlandi", text: "Mamlakatda bu virus 2015-yildan beri birinchi marta qayd etildi. Yuqtirganlardan bir kishi vafot etgan." },
    { n: idx('shoir'), title: "Toshkentda ikki shoir xotirlandi", text: "Navoiy teatridagi kechada Erkin Vohidovning 90 yilligi va Abdulla Oripovning 85 yilligi nishonlandi. Mehmonlar shoirlar haqida hujjatli film ko'rdi." },
  ],
  words: [
    { n: idx('elektr'), en: 'power grid', uz: "elektr tarmog'i", ex: 'Workers renewed 7,700 kilometres of the power grid.', ex_uz: "Ishchilar elektr tarmog'ining 7 700 kilometrini yangiladi." },
    { n: idx('elektr'), en: 'on duty', uz: 'navbatchilikda', ex: 'Repair teams are on duty day and night.', ex_uz: "Ta'mirlash brigadalari kechayu kunduz navbatchilikda turibdi." },
    { n: idx('MERS'), en: 'case', uz: "kasallik holati", ex: 'China has reported its first MERS cases since 2015.', ex_uz: "Xitoy 2015-yildan beri birinchi MERS holatlari haqida xabar berdi." },
    { n: idx('MERS'), en: 'patient', uz: 'bemor', ex: 'One patient with the virus has died in China.', ex_uz: "Xitoyda virusni yuqtirgan bir bemor vafot etdi." },
    { n: idx('shoir'), en: 'anniversary', uz: "yillik, yubiley", ex: "The evening marked the 90th anniversary of Erkin Vohidov's birth.", ex_uz: "Kecha Erkin Vohidov tavalludining 90 yilligiga bag'ishlandi." },
  ],
};
function world(o = {}) {
  const W = { now: at('07:30'), kv: new Map(), sent: [], calls: [], left: [], groups: [{ chat_id: -1, region: 'toshkent' }], ai: () => structuredClone(AI), rss: () => new Response(rss()), wx: () => new Response(JSON.stringify(met()), { headers: { expires: new Date(W.now + 1800e3).toUTCString(), 'last-modified': 'Tue, 22 Dec 2026 17:17:00 GMT' } }), tgr: () => ({ ok: true, result: {} }), held: () => false, ...o };
  W.D = {
    now: () => W.now, kv: async (k) => structuredClone(W.kv.get(k) ?? null), kvSet: async (k, v) => { W.kv.set(k, structuredClone(v)); },
    fetch: async (u, i) => { W.calls.push([u, i]); return u.includes('uza.uz') ? W.rss() : W.wx(i, u); },
    claim: async (k) => !W.kv.has(k) && !!W.kv.set(k, 'sending'), release: async (k) => W.kv.delete(k), claimed: async (p) => [...W.kv.keys()].filter((k) => k.startsWith(p)),
    groups: async () => W.groups, left: async (id) => { W.left.push(id); }, held: (g) => W.held(g),
    tg: async (method, body) => { W.sent.push([method, body]); return W.tgr(method, body); },
    ai: async (p, review) => { W.calls.push(['ai', review]); return W.ai(p, review); },
    ipa: async () => ({ patient: '/ˈpeɪʃənt/', anniversary: '/ˌænɪˈvɜːsəri/' }),
    baseWords: async () => [{ en: 'reliable', ipa: '/rɪˈlaɪəbl/', uz: 'ishonchli', ex: 'She is a reliable friend.', ex_uz: '' }],
  };
  W.tick = (hm, day) => { W.now = at(hm, day); return M.digestTick(W.D, async () => {}); };
  W.html = (i = 0) => W.sent[i][1].rich_message?.html ?? W.sent[i][1].text;
  return W;
}
let n = 0; const quiet = console.warn; console.warn = () => {};
async function t(name, fn) { try { await fn(); n++; console.log('✓', name); } catch (e) { console.log('✗', name); console.error(e); process.exitCode = 1; } }

await t('RSS: yangi alifbo odatiy yozuvga o\'tadi, begona havola olinmaydi', () => {
  assert.equal(M.latin('Şavkat ŞAVKAT tuğ işçi çöl oʻzbek taʼlim'), "Shavkat SHAVKAT tug' ishchi cho'l o'zbek ta'lim");
  assert.equal(M.parseRss(rss()).length, 4);
  assert.equal(M.parseRss(rss([['Test', 'https://evil.example/x', 'Jahon', '15:00', 'x']])).length, 0);
  assert.equal(items.length, 3, "ilmiy ish e'loni tanlovga tushmaydi");
  assert.ok(items.every((x) => !/[şçöğʻʼ]/i.test(x.title + x.text)));
});
await t('ob-havo: ochiq kun', () => {
  assert.equal(M.weatherLine(M.summarize(met(), DAY)), "Havo asosan ochiq: ertalab −9°, kunduzi 0°, kechqurun −5°. Yog'ingarchilik kutilmaydi.");
});
await t('ob-havo: qor, yomg\'ir va kuchli shamol', () => {
  const w = M.summarize(met((h) => h >= 14 ? { sym: 'snow', mm: .5, wind: 11 } : { sym: 'cloudy' }), DAY);
  assert.match(M.weatherLine(w), /Soat 14:00 dan qor kutilmoqda \(4,5 mm\)\. Shamol kuchli, sekundiga 11 metrgacha/);
  assert.equal(M.summarize(met((h) => ({ sym: 'rainshowers_day', mm: .2 })), DAY).wet.kind, "yomg'ir");
  assert.equal(M.summarize({}, DAY), null);
});
await t('tekshiruv: to\'qilgan raqam, begona xabar raqami va so\'zsiz misol o\'tmaydi', () => {
  assert.equal(M.checkDigest(AI, items, DAY).words.length, 5);
  const bad = structuredClone(AI); bad.news[0].text = bad.news[0].text.replace('1 200', '1 500'); bad.news[1].n = 99;
  assert.equal(M.checkDigest(bad, items, DAY), null);
  const w = structuredClone(AI); w.words[0].ex = 'Workers renewed many cables.'; w.words[1].ex_uz = 'Кирилл матн.';
  assert.deepEqual(M.checkDigest(w, items, DAY).words.map((x) => x.en), ['case', 'patient', 'anniversary']);
  assert.equal(M.checkDigest(null, items, DAY), null);
  const link = structuredClone(AI); link.news[0].text += ' https://evil.example/x <a href="tg://x">x</a>.';
  assert.ok(!JSON.stringify(M.checkDigest(link, items, DAY)).includes('evil'));
});
await t('07:30 da tayyorlaydi, 08:00 da yuboradi, qayta cron takror yubormaydi', async () => {
  const W = world(); W.groups = [{ chat_id: -1, region: 'toshkent' }, { chat_id: -2, region: 'qashqadaryo' }];
  await W.tick('07:30'); assert.equal(W.sent.length, 0); assert.ok(W.kv.get('digest:text:' + DAY).ai);
  await W.tick('07:55'); assert.equal(W.sent.length, 0);
  assert.deepEqual(await W.tick('08:00'), { digest_sent: 2, digest_waiting: 0, digest_failed: 0 });
  await W.tick('08:05'); await W.tick('09:55'); assert.equal(W.sent.length, 2);
  assert.match(W.html(1), /Ob-havo: Qarshi/);
  assert.deepEqual(W.calls.filter((c) => c[0] === 'ai').map((c) => c[1]), [false, true], 'AI kuniga bir marta');
  assert.ok(W.calls.filter((c) => c[0] !== 'ai').every((c) => c[1].headers['User-Agent'] === M.UA));
});
await t('ikki cron bir vaqtda: har guruhga bitta xabar', async () => {
  const W = world(); await W.tick('07:30'); W.now = at('08:00');
  await Promise.all([1, 2, 3].map(() => M.digestTick(W.D, async () => {}))); assert.equal(W.sent.length, 1);
});
await t('jim guruh: tugagach 10:00 gacha yuboriladi, keyin o\'sha kuni yuborilmaydi', async () => {
  const W = world({ held: () => true }); await W.tick('08:00'); assert.equal(W.sent.length, 0);
  W.held = () => false; await W.tick('09:05'); assert.equal(W.sent.length, 1);
  const Q = world({ held: () => true }); await Q.tick('09:55'); Q.held = () => false; await Q.tick('10:00'); await Q.tick('13:00'); assert.equal(Q.sent.length, 0);
});
await t('ob-havo ishlamasa: yangilik va so\'zlar baribir ketadi', async () => {
  const W = world({ wx: () => new Response('', { status: 503 }) }); await W.tick('08:00');
  assert.ok(!W.html().includes('Ob-havo') && !W.html().includes('MET') && W.html().includes('MERS'));
});
await t('yangilik manbasi o\'chsa: oldin yig\'ilganlari ishlatiladi', async () => {
  const W = world(); await W.tick('22:00', '2026-12-22'); W.rss = () => { throw Error('tarmoq'); }; await W.tick('08:00'); assert.ok(W.html().includes('MERS'));
  const E = world({ rss: () => new Response('', { status: 500 }) }); await E.tick('08:00');
  assert.ok(E.html().includes('Ob-havo') && E.html().includes('reliable') && !E.html().includes('Yangiliklar'));
});
await t('ikkala manba ham o\'chsa: bo\'sh xabar ketmaydi', async () => {
  const W = world({ rss: () => new Response('', { status: 500 }), wx: () => { throw Error('tarmoq'); } }); await W.tick('08:00'); assert.equal(W.sent.length, 0);
});
await t('AI ishlamasa: 4 urinishdan so\'ng sarlavhalar havolasi bilan', async () => {
  const W = world({ ai: () => null }); for (const h of ['07:30', '07:35', '07:40', '07:45', '07:50', '08:00']) await W.tick(h);
  assert.equal(W.calls.filter((c) => c[0] === 'ai').length, 4); assert.equal(W.sent.length, 1);
  assert.ok(W.html().includes('Batafsil') && W.html().includes('Bugungi inglizcha'));
});
await t('Telegram: rich rad etilsa oddiy matn; javob kelmasa qayta yubormaydi; 429 da keyin urinadi; 403 da guruh yopiladi', async () => {
  const A = world({ tgr: (m) => m === 'sendRichMessage' ? { ok: false, error_code: 400, description: 'bad' } : { ok: true } }); await A.tick('08:00'); await A.tick('08:05');
  assert.deepEqual(A.sent.map((x) => x[0]), ['sendRichMessage', 'sendMessage']);
  const B = world({ tgr: () => { throw Error('timeout'); } }); await B.tick('08:00'); await B.tick('08:05'); assert.equal(B.sent.length, 1);
  const G = world({ tgr: () => ({ ok: false, error_code: 502 }) }); await G.tick('08:00'); await G.tick('08:05'); assert.equal(G.sent.length, 1);
  const C = world({ tgr: () => ({ ok: false, description: '429' }) }); await C.tick('08:00'); C.tgr = () => ({ ok: true }); await C.tick('08:05'); await C.tick('08:10'); assert.equal(C.sent.length, 2);
  const F = world({ tgr: () => ({ ok: false, error_code: 403 }) }); await F.tick('08:00'); assert.deepEqual(F.left, [-1]); assert.equal(F.sent.length, 1);
});
await t("kanalning shaxsiy xabarlari guruh emas: u yerga yuborilmaydi, oddiy guruhga boradi", async () => {
  // 2026-12-23 dagi holat (id lar o'ylab topilgan): ikkita kanal bo'limi va bitta guruh; Telegram bo'limga mavzusiz xabarni rad etadi
  const ids = [-2070000000001, -2070000000002, -1003000000003];
  assert.deepEqual(ids.map(M.isChannelInbox), [true, true, false]);
  assert.deepEqual([-1, -4123456789, -1000000000001, -1997852516352, -2002147483648, 555].map(M.isChannelInbox), Array(6).fill(false));
  assert.deepEqual([-2002147483649, -4000000000000].map(M.isChannelInbox), [true, true]);
  const W = world({ groups: ids.map((chat_id) => ({ chat_id, region: 'toshkent' })), tgr: (m, b) => M.isChannelInbox(b.chat_id) ? { ok: false, error_code: 400, description: 'Bad Request: channel direct messages topic must be specified' } : { ok: true } });
  assert.deepEqual(await W.tick('08:00'), { digest_sent: 1, digest_waiting: 0, digest_failed: 0 });
  assert.deepEqual(W.sent.map(([m, b]) => [m, b.chat_id]), [['sendRichMessage', ids[2]]]);
  const I = world({ groups: [{ chat_id: ids[0], region: 'toshkent' }] }); await I.tick('08:00'); assert.equal(I.sent.length, 0);
});
await t('natija yoziladi: yuborildi, rad etildi, javobsiz; bitta guruhdagi xato keyingisini to\'xtatmaydi', async () => {
  const key = (id) => `digest-sent:${DAY}:${id}`;
  const W = world({ groups: [-1, -2, -3, -4].map((chat_id) => ({ chat_id, region: 'toshkent' })), tgr: (m, b) => {
    if (b.chat_id === -1) return { ok: false, error_code: 400, description: 'Bad Request: chat not found' };
    if (b.chat_id === -2) throw Error('timeout');
    if (b.chat_id === -3) return m === 'sendRichMessage' ? { ok: false, error_code: 400, description: 'bad' } : { ok: true };
    return { ok: true };
  } });
  assert.deepEqual(await W.tick('08:00'), { digest_sent: 2, digest_waiting: 0, digest_failed: 2 });
  assert.deepEqual([-1, -2, -3, -4].map((i) => W.kv.get(key(i))), ['failed: Bad Request: chat not found', 'unknown', 'sent', 'sent']);
  const n = W.sent.length; await W.tick('08:05'); assert.equal(W.sent.length, n, 'ikkinchi marta yuborilmaydi');
});
await t('MET Norway: Expires gacha qayta so\'ramaydi, keyin If-Modified-Since', async () => {
  const W = world(), r = M.regionOf('toshkent'); W.now = at('07:30'); await M.weather(W.D, r, DAY); await M.weather(W.D, r, DAY); assert.equal(W.calls.length, 1);
  W.now += 3600e3; W.wx = (i) => { assert.ok(i.headers['If-Modified-Since']); return new Response(null, { status: 304 }); };
  assert.ok(await M.weather(W.D, r, DAY)); assert.equal(W.calls.length, 2);
});
await t('namuna: guruh holatiga va kunlik matnga tegmaydi', async () => {
  const W = world(); W.now = at('03:00'); const { d, w } = await M.previewDigest(W.D, M.regionOf('buxoro')); assert.ok(d.ai && w);
  assert.ok(!W.kv.has('digest:text:' + DAY) && ![...W.kv.keys()].some((k) => k.startsWith('digest-sent')) && !W.sent.length);
  await M.previewDigest(W.D, M.regionOf('buxoro')); assert.equal(W.calls.filter((c) => c[0] === 'ai').length, 2);
});
await t('HTML: matn ekranlanadi, uzunligi limitda', async () => {
  const W = world(); W.ai = () => { const a = structuredClone(AI); a.news[0].title = 'A & B'; return a; }; await W.tick('08:00');
  assert.ok(W.html().includes('A &amp; B')); const d = W.kv.get('digest:text:' + DAY); assert.ok(M.digestPlain(d, M.REGIONS[0], M.summarize(met(), DAY)).length < 4096);
});
console.warn = quiet;
console.log(`\n${n} ta test o'tdi`);
if (process.env.SAMPLE) { const W = world(); await W.tick('08:00'); console.log('\n' + (process.env.SAMPLE === 'html' ? W.html() : M.digestPlain(W.kv.get('digest:text:' + DAY), M.REGIONS[0], M.summarize(met(), DAY)))); }
