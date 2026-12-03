/* WordDrop — saytda Telegram orqali kirish (v2: rasmiy Telegram ilovasi, to'liq ekranli oyna).
   window.__wdTgLogin() — oynani ochadi: bir martalik so'rov, ikki xonali raqam, botni ochish tugmasi va kutish.
   Bot foydalanuvchiga uchta raqam ko'rsatadi; saytdagisini tanlasa — kirish tasdiqlanadi (fishingdan himoya).
   Tasdiqlangach sb.auth.verifyOtp({token_hash}) bilan sessiya olinadi; mehmon progressi Google'dagi kabi ulanadi.
   Telegram Mini App ichida ishlatilmaydi — u yerda kirish avtomatik. Barcha klasslar wdtg- bilan boshlanadi. */
(function () {
  'use strict';
  const TG = '<svg class="wdtg-logo" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path fill="#229ED9" d="M5.43 11.87l10.4-4.01c.48-.17.9.12.74.85l-1.77 8.34c-.13.59-.48.74-.98.46l-2.7-1.99-1.3 1.25c-.14.14-.27.27-.55.27l.19-2.75 5-4.52c.22-.19-.05-.3-.34-.11l-6.18 3.89-2.66-.83c-.58-.18-.59-.58.15-.86z"/></svg>';
  const CSS = `
.wdtg-b{background:#229ED9!important;color:#fff!important;border-color:#229ED9!important}
.wdtg-b:hover{background:#1E8FC5!important}
.wdtg-b .wdtg-logo{width:22px;height:22px;flex:none;display:block}
.wdtg-ov{position:fixed;inset:0;z-index:10050;background:rgba(15,27,61,.55);display:flex;align-items:stretch;justify-content:center;opacity:0;transition:opacity .2s;font-family:var(--font,Inter,system-ui,sans-serif)}
.wdtg-ov.wdtg-on{opacity:1}
.wdtg-card{position:relative;width:100%;max-width:none;min-height:100%;display:flex;flex-direction:column;background:var(--sur,#fff);color:var(--i9,#12172B);padding:calc(14px + env(safe-area-inset-top)) 22px calc(22px + env(safe-area-inset-bottom));transform:translateY(24px);transition:transform .22s;overflow-y:auto;box-sizing:border-box}
@media(min-width:600px){.wdtg-ov{align-items:center}.wdtg-card{max-width:460px;min-height:0;border-radius:28px;padding:26px 28px 26px;box-shadow:0 20px 60px rgba(15,27,61,.25)}}
.wdtg-ov.wdtg-on .wdtg-card{transform:none}
.wdtg-top{display:flex;align-items:center;justify-content:flex-end;min-height:40px}
.wdtg-x{width:42px;height:42px;margin:0;padding:0;border:none;border-radius:14px;background:var(--b0,#F1F4FA);color:var(--i7,#374151);font-size:26px;line-height:1;cursor:pointer}
.wdtg-main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:0;max-width:420px;width:100%;margin:0 auto}
.wdtg-ic{width:76px;height:76px;border-radius:24px;background:#229ED9;display:grid;place-items:center;margin:0 auto 16px;box-shadow:0 10px 24px rgba(34,158,217,.3)}
.wdtg-ic svg{width:46px;height:46px;display:block}
.wdtg-h{margin:0 0 6px;text-align:center;font:800 24px/1.2 var(--disp,Inter);letter-spacing:-.4px}
.wdtg-sub{margin:0 0 22px;text-align:center;font-size:15px;line-height:1.5;color:var(--i5,#6B7280)}
.wdtg-lbl{margin:0 0 10px;text-align:center;font:700 13px/1.3 var(--font,Inter);letter-spacing:.6px;text-transform:uppercase;color:var(--i5,#6B7280)}
.wdtg-code{display:flex;justify-content:center;gap:12px;margin:0 0 24px}
.wdtg-code span{width:88px;height:108px;border-radius:22px;background:var(--b0,#F1F4FA);border:2.5px solid #229ED9;display:grid;place-items:center;font:800 64px/1 var(--disp,Inter);color:var(--i9,#12172B);font-variant-numeric:tabular-nums}
.wdtg-open{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin:0;padding:18px 16px;border:none;border-radius:18px;background:#229ED9;color:#fff;font:800 17px/1 var(--font,Inter);text-decoration:none;cursor:pointer;box-shadow:0 8px 20px rgba(34,158,217,.28);box-sizing:border-box}
.wdtg-open:active{transform:translateY(1px)}
.wdtg-open svg{width:26px;height:26px;display:block}
.wdtg-alt{display:block;margin:12px auto 0;padding:6px;border:none;background:none;color:var(--i5,#6B7280);font:600 13.5px/1.3 var(--font,Inter);text-decoration:underline;text-underline-offset:3px;cursor:pointer;text-align:center}
.wdtg-steps{margin:20px 0 0;padding:14px 16px;list-style:none;font-size:14.5px;line-height:1.5;background:var(--b0,#F7F9FD);border-radius:16px}
.wdtg-steps li{display:flex;gap:10px;margin:0 0 8px}.wdtg-steps li:last-child{margin:0}
.wdtg-steps li i{flex:none;width:24px;height:24px;border-radius:8px;background:#229ED9;color:#fff;font:800 12.5px/24px var(--font,Inter);font-style:normal;text-align:center}
.wdtg-st{display:flex;align-items:center;justify-content:center;gap:10px;margin:18px 0 0;min-height:24px;font-size:15px;font-weight:600;color:var(--i7,#374151);text-align:center}
.wdtg-st.wdtg-err{color:#E8374A}
.wdtg-st.wdtg-ok{color:#12A26A;font-weight:800;font-size:19px}
.wdtg-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(34,158,217,.25);border-top-color:#229ED9;animation:wdtgSpin .8s linear infinite;flex:none}
@keyframes wdtgSpin{to{transform:rotate(360deg)}}
.wdtg-retry{display:block;margin:16px auto 0;padding:14px 22px;border:none;border-radius:16px;background:#229ED9;color:#fff;font:800 15px/1 var(--font,Inter);cursor:pointer}
.wdtg-note{margin:16px 0 0;font-size:12.5px;line-height:1.55;color:var(--i5,#6B7280);text-align:center}
@media(max-height:640px){.wdtg-ic{width:56px;height:56px;border-radius:18px;margin-bottom:10px}.wdtg-ic svg{width:34px;height:34px}.wdtg-h{font-size:21px}.wdtg-sub{margin-bottom:14px}.wdtg-code span{width:72px;height:88px;font-size:52px}.wdtg-code{margin-bottom:16px}.wdtg-steps{display:none}}
body.dark .wdtg-card{background:#151C2C;color:#E5E7EB}body.dark .wdtg-code span{background:#1D2638;color:#E5E7EB}body.dark .wdtg-steps{background:#1D2638}body.dark .wdtg-x{background:#1D2638;color:#E5E7EB}`;
  function css() { if (!document.getElementById('wdtgCss')) { const s = document.createElement('style'); s.id = 'wdtgCss'; s.textContent = CSS; document.head.appendChild(s); } }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  async function call(body) {
    const sb = window.__sb; if (!sb) throw new Error("Ulanish yo'q");
    const { data, error } = await sb.functions.invoke('tg-bot', { body });
    if (error) { let j = null; try { j = await error.context.json(); } catch (e) {} if (j) return j; throw error; }
    return data;
  }
  function afterSignIn() {
    ['__wdOnbGate', '__wdCloudRestore', '__wdRefreshStatus', '__wdRefreshBoard'].forEach((k) => { try { if (window[k]) window[k](); } catch (e) {} });
    try { if (window.__wdSyncProfile) window.__wdSyncProfile(true); } catch (e) {}
    try { if (typeof window.renderProfile === 'function') window.renderProfile(); } catch (e) {}
    try { if (window.renderAll) window.renderAll(); } catch (e) {}
  }
  let open = null;
  function tgLogin(opts) {
    opts = opts || {};
    if (open) return open;
    css();
    const ov = document.createElement('div'); ov.className = 'wdtg-ov';
    const ICON = TG.replace('<circle cx="12" cy="12" r="12" fill="#fff"/>', '').replace('fill="#229ED9"', 'fill="#fff"');
    ov.innerHTML = `<div class="wdtg-card" role="dialog" aria-modal="true" aria-label="Telegram orqali kirish"><div class="wdtg-top"><button class="wdtg-x" aria-label="Yopish">×</button></div>
      <div class="wdtg-main"><div class="wdtg-ic">${ICON}</div><h2 class="wdtg-h">Telegram orqali kirish</h2>
      <div class="wdtg-body"><div class="wdtg-st"><span class="wdtg-spin"></span>Tayyorlanmoqda…</div></div></div></div>`;
    document.body.appendChild(ov); requestAnimationFrame(() => ov.classList.add('wdtg-on'));
    const body = ov.querySelector('.wdtg-body');
    let token = null, timer = null, poller = null, deadline = 0, closed = false, busy = false;
    const stop = () => { clearInterval(timer); clearTimeout(poller); timer = poller = null; };
    const close = () => { if (closed) return; closed = true; stop(); document.removeEventListener('visibilitychange', onVis); document.removeEventListener('keydown', onKey, true); ov.classList.remove('wdtg-on'); setTimeout(() => ov.remove(), 220); open = null; };
    const onVis = () => { if (!document.hidden && token && !closed) { clearTimeout(poller); poll(); } };
    const onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('visibilitychange', onVis); document.addEventListener('keydown', onKey, true);
    ov.querySelector('.wdtg-x').onclick = close;
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    const status = (cls, html) => { const st = body.querySelector('.wdtg-st'); if (st) { st.className = 'wdtg-st ' + (cls || ''); st.innerHTML = html; } };
    const failView = (msg) => { stop(); token = null; body.innerHTML = `<div class="wdtg-st wdtg-err">${esc(msg)}</div><button class="wdtg-retry">Qayta urinish</button>`; body.querySelector('.wdtg-retry').onclick = start; };
    async function start() {
      stop(); token = null;
      body.innerHTML = `<div class="wdtg-st"><span class="wdtg-spin"></span>Tayyorlanmoqda…</div>`;
      let r = null; try { r = await call({ action: 'tgw_start', ua: navigator.userAgent }); } catch (e) {}
      if (closed) return;
      if (!r || !r.token) return failView((r && r.error) || "So'rov yaratilmadi. Internetni tekshirib, qayta urinib ko'ring.");
      token = r.token; deadline = Date.now() + (r.ttl || 600) * 1000;
      const android = /Android/i.test(navigator.userAgent), payload = r.url.split('?start=')[1] || '';
      // Android'da t.me havolasini tizim qaysi ilovaga berishini oldindan bilib bo'lmaydi (masalan, Telegram X).
      // Shuning uchun asosiy tugma rasmiy Telegram ilovasini (org.telegram.messenger) ochadi; u yo'q bo'lsa — oddiy t.me havolasi.
      const official = android ? `intent://resolve?domain=${encodeURIComponent(r.bot)}&start=${encodeURIComponent(payload)}#Intent;scheme=tg;package=org.telegram.messenger;S.browser_fallback_url=${encodeURIComponent(r.url)};end` : r.url;
      body.innerHTML = `<p class="wdtg-sub">Botda <b>aynan shu raqamni</b> tanlang:</p>
        <div class="wdtg-code" aria-label="Tasdiqlash raqami ${esc(r.code)}">${String(r.code).split('').map((d) => `<span>${esc(d)}</span>`).join('')}</div>
        <a class="wdtg-open" href="${esc(official)}" ${android ? '' : 'target="_blank" rel="noopener"'}>${TG}<span>Telegram'da tasdiqlash</span></a>
        ${android ? `<a class="wdtg-alt" href="${esc(r.url)}">Boshqa Telegram ilovasida ochish</a>` : ''}
        <div class="wdtg-st"><span class="wdtg-spin"></span><span class="wdtg-left">Tasdiqlash kutilmoqda…</span></div>
        <ol class="wdtg-steps"><li><i>1</i><span>Tugmani bosing — <b>@${esc(r.bot)}</b> ochiladi, <b>Start</b> ni bosing.</span></li><li><i>2</i><span>Botda <b>${esc(r.code)}</b> raqamini tanlang.</span></li><li><i>3</i><span>Shu sahifaga qayting — kirish o'zi yakunlanadi.</span></li></ol>
        <p class="wdtg-note">Raqamni hech kimga aytmang. Telegram hisobingiz WordDrop'ga ulangan bo'lsa, o'sha hisobga kirasiz; aks holda yangi hisob ochiladi va hozirgi progressingiz unga o'tadi.</p>`;
      const tick = () => { const s = Math.max(0, Math.round((deadline - Date.now()) / 1000)); const el = body.querySelector('.wdtg-left'); if (el) el.textContent = `Tasdiqlash kutilmoqda… ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) failView("Vaqt tugadi. Qaytadan urinib ko'ring."); };
      tick(); timer = setInterval(tick, 1000);
      poller = setTimeout(poll, 2500);
    }
    async function poll() {
      if (closed || !token || busy) return;
      busy = true; let r = null;
      try { r = await call({ action: 'tgw_poll', token }); } catch (e) {}
      busy = false;
      if (closed || !token) return;
      const st = r && r.status;
      if (st === 'ok' && r.token_hash) return finish(r);
      if (st === 'expired') return failView("Vaqt tugadi. Qaytadan urinib ko'ring.");
      if (st === 'denied') return failView("So'rov botda rad etildi yoki raqam mos kelmadi.");
      if (st === 'blocked') { stop(); try { window.wdShowBlocked && window.wdShowBlocked(); } catch (e) {} return failView(r.error || "Bu hisob bilan kirish imkoni yo'q."); }
      if (st === 'used') return failView("Bu so'rov allaqachon ishlatilgan. Qaytadan urinib ko'ring.");
      poller = setTimeout(poll, document.hidden ? 4000 : 2000);
    }
    async function finish(r) {
      stop(); token = null;
      status('', '<span class="wdtg-spin"></span>Kirilmoqda…');
      const sb = window.__sb;
      try {
        const cu = window.__sbUser;
        if (cu && cu.is_anonymous) { try { localStorage.setItem('wd_guest_uid', cu.id); } catch (e) {} }
        const v = await sb.auth.verifyOtp({ token_hash: r.token_hash, type: 'magiclink' });
        if (v.error || !v.data || !v.data.session) throw v.error || new Error('session');
        window.__sbUser = v.data.session.user;
        try { localStorage.setItem('wd_tg_bind', String(r.tg_id) + ':' + v.data.session.user.id); } catch (e) {}
      } catch (e) { return failView("Kirish yakunlanmadi. Qaytadan urinib ko'ring."); }
      body.innerHTML = `<div class="wdtg-st wdtg-ok">Xush kelibsiz${r.name ? ', ' + esc(r.name) : ''}!</div>`;
      afterSignIn();
      try { if (typeof opts.onDone === 'function') opts.onDone(r); } catch (e) {}
      try { window.showToast && window.showToast(r.fresh ? 'Telegram orqali hisob ochildi' : 'Telegram orqali kirdingiz'); } catch (e) {}
      setTimeout(close, 1100);
    }
    start();
    open = { close };
    return open;
  }
  window.__wdTgLogin = tgLogin;
  window.__wdTgLogo = TG;
  window.__wdTgCss = css;
})();
