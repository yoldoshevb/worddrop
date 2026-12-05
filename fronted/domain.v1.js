/* WordDrop: domen ko'chishi  worddrop.uz → worddrop.uz
   ------------------------------------------------------------------
   Brauzer ma'lumotlari (localStorage: progress, sozlamalar, kirish sessiyasi) har domenda alohida.
   Shuning uchun:
   • Eski domen (worddrop-app.uz, www.worddrop-app.uz, www.worddrop.uz): ma'lumotlar URL #wdmove= ichida
     yangi domenga olib o'tiladi va sahifa https://worddrop.uz/<shu yo'l> ga almashadi.
   • Yangi domen: #wdmove= qabul qilinadi — faqat bu brauzerda hali yo'q kalitlar yoziladi, keyin #… tozalanadi.
   • Yangi domendagi app.html bo'sh bo'lsa (birinchi kirish) — bir marta eski domendan so'raladi (wdpull):
     www.worddrop-app.uz → worddrop-app.uz → qaytib worddrop.uz.
   Telegram Mini App ichida, iframe'da va qidiruv botlari uchun hech narsa qilinmaydi (Google toza sahifani ko'radi).
   Sinxron ishlaydi: <head> dagi BIRINCHI skript bo'lishi kerak (ilova storage'ni o'qishidan oldin).
   Cloudflare Redirect Rule /app.html va /sw.js ni eski domenda yo'naltirmasligi kerak (docs/DOMEN.md). */
(function () {
  var NEW = 'worddrop.uz', P = 'wdmove=', h = location.hostname, ua = navigator.userAgent || '';
  var old = /(^|\.)worddrop-app\.uz$/.test(h) || h === 'www.' + NEW;
  if (!old && h !== NEW) return;
  var bot = /bot|crawl|spider|slurp|lighthouse|google|bing|yandex|baidu|duckduck|facebookexternalhit|preview|headless/i.test(ua);
  var tg = false; try { tg = /(^|[#&])tgWebAppData=/.test(location.hash) || !!sessionStorage.getItem('wd_tg_init') || !!window.TelegramWebviewProxy || window.top !== window.self; } catch (e) { tg = true; }
  if (bot || tg) return;
  var ls = null; try { ls = window.localStorage; ls.setItem('__wd', '1'); ls.removeItem('__wd'); } catch (e) { ls = null; }

  function enc(o) {
    var b = new TextEncoder().encode(JSON.stringify(o)), s = '';
    for (var i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function dec(t) {
    var s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(b));
  }
  function hashRest(extra) {   // #… dan bizning belgilarimizni olib tashlash
    return (extra || location.hash).replace(/^#/, '').split('&').filter(function (x) { return x && x.indexOf(P) !== 0 && x !== 'wdpulled=1'; }).join('&');
  }
  function go(url) { try { document.documentElement.style.visibility = 'hidden'; } catch (e) {} location.replace(url); }

  if (old) {
    var q = location.search, pull = /[?&]wdpull=1(&|$)/.test(q), hop = /[?&]hop=1(&|$)/.test(q);
    var data = {}, keys = [];
    if (ls) { try { for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k && k !== 'wd_moved_at') { data[k] = ls.getItem(k); keys.push(k); } } } catch (e) {} }
    // so'rov (pull) www'ga keldi, lekin bu yerda ma'lumot yo'q — apex eski domenni ham tekshiramiz
    if (pull && !keys.length && h === 'www.worddrop-app.uz' && !hop) { go('https://worddrop-app.uz' + location.pathname + q + '&hop=1'); return; }
    var payload = '';
    if (keys.length && (pull || !(ls && ls.getItem('wd_moved_at')))) {
      var keep = /^(sb-|wd_guest_uid|worddrop_state|wd_profile|wd_tg_bind)/;   // juda katta bo'lsa ham albatta o'tadigan kalitlar
      keys.sort(function (a, b) { return (data[b] || '').length - (data[a] || '').length; });
      payload = enc(data);
      for (var j = 0; payload.length > 1200000 && j < keys.length; j++) if (!keep.test(keys[j])) { delete data[keys[j]]; payload = enc(data); }
      if (payload.length > 1200000) payload = '';
      try { ls.setItem('wd_moved_at', String(Date.now())); } catch (e) {}
    }
    var path = location.pathname + q, th = '';
    if (pull) {
      var m = q.match(/[?&]to=([^&]*)/), t = '/app.html';
      try { if (m) t = decodeURIComponent(m[1]); } catch (e) {}
      if (t.charAt(0) !== '/' || t.charAt(1) === '/') t = '/app.html';
      var hi = t.indexOf('#'); if (hi >= 0) { th = t.slice(hi + 1); t = t.slice(0, hi); }
      path = t;
    }
    var hs = [pull ? 'wdpulled=1' : '', pull ? hashRest('#' + th) : hashRest(), payload ? P + payload : ''].filter(Boolean).join('&');
    go('https://' + NEW + path + (hs ? '#' + hs : ''));
    return;
  }

  // ── yangi domen ──
  var mm = location.hash.match(/(?:^#|&)wdmove=([^&]*)/), pulled = /(?:^#|&)wdpulled=1(&|$)/.test(location.hash);
  if (mm || pulled) {
    if (mm && mm[1] && ls) {
      try {
        var d = dec(mm[1]), n = 0;
        for (var key in d) if (Object.prototype.hasOwnProperty.call(d, key) && typeof d[key] === 'string' && ls.getItem(key) == null) { ls.setItem(key, d[key]); n++; }
        if (n) ls.setItem('wd_from_old', String(Date.now()));
      } catch (e) {}
    }
    try { if (ls) ls.setItem('wd_pull_done', '1'); } catch (e) {}
    var rest = hashRest();
    try { history.replaceState(history.state, '', location.pathname + location.search + (rest ? '#' + rest : '')); } catch (e) {}
    return;
  }
  // birinchi marta app.html — bu brauzerda yangi domenda hech narsa yo'q: eski domendan bir marta so'raymiz
  if (ls && /^\/app(\.html)?$/.test(location.pathname) && ls.length === 0 && Date.now() < Date.UTC(2027, 11, 31)) {
    try { ls.setItem('wd_pull_done', '1'); } catch (e) { return; }
    go('https://www.worddrop-app.uz/app.html?wdpull=1&to=' + encodeURIComponent(location.pathname + location.search + location.hash));
  }
})();
