/* Vaqtinchalik yopilish darvozasi. <head> da domain.v1.js dan keyin turadi (satscholar'da Head.astro ning birinchi skripti).
   Yoqish va o'chirish bazada: select public.wd_tamir_set(true) yoki (false). Tartibi: docs/TAMIR.md.
   • Yopiq bo'lsa hamma /tamir/ e'loniga o'tadi. Admin o'tadi: uning hisobini /tamir/ sahifasi bir marta wd_is_admin bilan tekshiradi.
   • Holat o'qilmasa (internet yo'q, funksiya hali yo'q) sayt ochiq qoladi. Hech qanday ma'lumot o'chirilmaydi.
   • Bu ko'rinish darvozasi: ma'lumotlar himoyasi bazadagi RLS qoidalarida.
   Bitta fayl: fronted/ va satscholar/public/ da AYNAN bir xil. O'zgarsa — nomi v2 (JS bir yil keshlanadi). */
(function () {
  var U = 'https://jgeycbyaoiybpudakgmk.supabase.co/rest/v1/rpc/wd_tamir', K = 'sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
  var h = location.hostname, ua = navigator.userAgent || '', D = document.documentElement;
  var SINOV = /^tamir-yopilish[.-]/.test(h) || h === 'localhost' || h === '127.0.0.1';
  function ol(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var hol = ol('wd_tamir') || {};
  var H = location.hash;   // ilova parol havolasidagi belgini o'qib, manzildan o'chirishi mumkin: birinchi holati saqlanadi

  /* Yopiq kunlar streakni uzmaydi. a dan b gacha (ikkalasi ham kirmaydi) nechta kun yopiq edi; kun — brauzerning o'z kuni */
  function kun(t) { var x = new Date(t); return Math.round(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5); }
  window.__wdTamirKun = function (a, b) {
    var n = 0, x = kun(a), y = kun(b), L = (ol('wd_tamir') || {}).davr || [];
    if (!(y - x > 1 && y - x < 4000)) return 0;
    for (var d = x + 1; d < y; d++) for (var i = 0; i < L.length; i++) if (d >= kun(L[i][0]) && d <= kun(L[i][1] || Date.now())) { n++; break; }
    return n;
  };

  if (/bot|crawl|spider|slurp|lighthouse|google|bing|yandex|baidu|duckduck|facebookexternalhit|preview|headless/i.test(ua) && !SINOV) return;
  if (/^\/tamir(\/|$)/.test(location.pathname)) return;
  if (D.style.visibility === 'hidden') return;                     // domain.v1.js boshqa domenga o'tkazyapti
  var tg = false; try { tg = /(^|[#&])tgWebAppData=/.test(location.hash) || !!sessionStorage.getItem('wd_tg_init'); } catch (e) {}
  if (!tg && (/(^|\.)worddrop-app\.uz$/.test(h) || h === 'www.worddrop.uz')) return;

  function admin() {
    var a = ol('wd_tamir_admin'), s = ol(/^sat\./.test(h) || /satscholar/.test(h) ? 'satscholar-auth' : 'sb-jgeycbyaoiybpudakgmk-auth-token');
    return !!(a && s && s.user && s.user.id === a);
  }
  function yop() {
    if (admin()) return;
    try {   // sahifa ikki manzil orasida aylanib qolmasin
      var n = JSON.parse(sessionStorage.getItem('wd_tamir_n') || '[]').filter(function (t) { return Date.now() - t < 15000; });
      if (n.length > 4) return;
      n.push(Date.now()); sessionStorage.setItem('wd_tamir_n', JSON.stringify(n));
    } catch (e) {}
    D.style.visibility = 'hidden';
    location.replace('/tamir/?d=' + encodeURIComponent(location.pathname + location.search) + (/(access_token|error_code)=/.test(H) ? H : location.hash));
  }
  if (SINOV) { yop(); return; }
  if (hol.on) yop();
  var oxir = 0;
  function sora() {
    if (Date.now() - oxir < 3e5) return; oxir = Date.now();
    fetch(U, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: K, Authorization: 'Bearer ' + K }, body: '{}' })
      .then(function (r) { if (r.status === 404) return { on: false }; if (!r.ok) throw 0; return r.json(); })
      .then(function (s) { s = s || { on: false }; s.at = Date.now(); try { localStorage.setItem('wd_tamir', JSON.stringify(s)); } catch (e) {} if (s.on) yop(); })
      .catch(function () { oxir = 0; });
  }
  sora();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) sora(); });
})();
