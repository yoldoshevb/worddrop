/* SATScholar service worker — internetsiz ishlash (birinchi navbatda Daftar uchun).
   Sahifalar: avval tarmoq, bo'lmasa keshdagi oxirgi nusxa (har doim yangi versiya ustun).
   /assets, /core, /vendor fayllari nomida xesh bor (o'zgarmaydi): avval kesh, bo'lmasa tarmoq.
   Sahifa {type:'warm', urls} yuborsa — o'sha fayllar (va CSS ichidagi shriftlar) oldindan keshlanadi. */
const V = 'sat-v1';
const PAGES = 'sat-pages-' + V, FILES = 'sat-files-' + V;
const PRE = ['/daftar/', '/tamir/'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(PRE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sat-') && !k.endsWith(V)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const immutable = (u) => /^\/(assets|vendor)\//.test(u.pathname) || (/^\/core\//.test(u.pathname) && !u.pathname.endsWith('manifest.json'));

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(page(r)); return; }
  if (immutable(u)) { e.respondWith(cacheFirst(r)); return; }
  if (u.pathname === '/core/manifest.json' || u.pathname.startsWith('/export/') || /\.(svg|png|ico|webmanifest|woff2?)$/.test(u.pathname) || u.pathname === '/tamir.v1.js') e.respondWith(netFirst(r, FILES));
});

async function page(r) {
  const c = await caches.open(PAGES);
  try {
    const res = await fetchT(r, 6000);
    if (res.ok) c.put(new URL(r.url).pathname.replace(/\/?$/, '/'), res.clone());
    return res;
  } catch (err) {
    const key = new URL(r.url).pathname.replace(/\/?$/, '/');
    return (await c.match(key)) || (await c.match('/daftar/')) || new Response('<h1>Internet yo\'q</h1><p>Bu sahifa hali shu qurilmada saqlanmagan. <a href="/daftar/">Daftar</a> internetsiz ishlaydi.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
}
async function cacheFirst(r) {
  const c = await caches.open(FILES), hit = await c.match(r, { ignoreSearch: false });
  if (hit) return hit;
  const res = await fetch(r);
  if (res.ok) c.put(r, res.clone());
  return res;
}
async function netFirst(r, name) {
  const c = await caches.open(name);
  try { const res = await fetchT(r, 5000); if (res.ok) c.put(r, res.clone()); return res; }
  catch (err) { const hit = await c.match(r); if (hit) return hit; throw err; }
}
function fetchT(r, ms) {
  return new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); fetch(r).then((x) => { clearTimeout(t); res(x); }, (e2) => { clearTimeout(t); rej(e2); }); });
}

// Oldindan keshlash: Daftar ochilganda kerakli fayllar (shriftlar, formula muharriri) internet borida yuklab qo'yiladi
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type !== 'warm' || !Array.isArray(d.urls)) return;
  e.waitUntil((async () => {
    const c = await caches.open(FILES);
    for (const url of d.urls.slice(0, 80)) {
      try {
        const u = new URL(url, location.origin); if (u.origin !== location.origin) continue;
        let res = await c.match(u.href);
        if (!res) { res = await fetch(u.href); if (!res.ok) continue; await c.put(u.href, res.clone()); }
        if (u.pathname.endsWith('.css')) {
          const css = await res.text();
          const fonts = [...css.matchAll(/url\(([^)]+\.woff2)\)/g)].map((m) => new URL(m[1].replace(/["']/g, ''), u.href).href);
          for (const f of fonts) { if (!(await c.match(f))) { try { const fr = await fetch(f); if (fr.ok) await c.put(f, fr); } catch (x) {} } }
        }
      } catch (x) { /* keyingisi */ }
    }
  })());
});
