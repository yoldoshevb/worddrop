/* WordDrop — saytda Telegram orqali kirish (v1).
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
.wdtg-ov{position:fixed;inset:0;z-index:10050;background:rgba(15,27,61,.5);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .2s;font-family:var(--font,Inter,system-ui,sans-serif)}
.wdtg-ov.wdtg-on{opacity:1}
@media(min-width:600px){.wdtg-ov{align-items:center}}
.wdtg-card{position:relative;width:100%;max-width:420px;background:var(--sur,#fff);color:var(--i9,#12172B);border-radius:26px 26px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom));transform:translateY(24px);transition:transform .22s;box-shadow:0 -10px 40px rgba(15,27,61,.18)}
@media(min-width:600px){.wdtg-card{border-radius:26px}}
.wdtg-ov.wdtg-on .wdtg-card{transform:none}
.wdtg-x{position:absolute;right:12px;top:12px;width:38px;height:38px;margin:0;padding:0;border:none;border-radius:12px;background:transparent;color:var(--i5,#6B7280);font-size:24px;line-height:1;cursor:pointer}
.wdtg-hd{display:flex;align-items:center;gap:12px;margin:0 0 14px}
.wdtg-hd .wdtg-ic{width:46px;height:46px;border-radius:14px;background:#229ED9;display:grid;place-items:center;flex:none}
.wdtg-hd .wdtg-ic svg{width:30px;height:30px;display:block}
.wdtg-hd b{display:block;font:800 18px/1.2 var(--disp,Inter);letter-spacing:-.2px}
.wdtg-hd span{display:block;font-size:13px;color:var(--i5,#6B7280);margin-top:2px}
.wdtg-steps{margin:0 0 14px;padding:0;list-style:none;font-size:14.5px;line-height:1.5}
.wdtg-steps li{display:flex;gap:10px;margin:0 0 8px}
.wdtg-steps li i{flex:none;width:22px;height:22px;border-radius:7px;background:var(--b1,#EEF2FF);color:var(--me,#2F6FED);font:800 12px/22px var(--font,Inter);font-style:normal;text-align:center}
.wdtg-code{display:flex;justify-content:center;gap:8px;margin:6px 0 16px}
.wdtg-code span{width:58px;height:70px;border-radius:16px;background:var(--b0,#F1F4FA);border:2px solid var(--line,#E5E9F2);display:grid;place-items:center;font:800 38px/1 var(--disp,Inter);color:var(--i9,#12172B)}
.wdtg-open{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin:0;padding:15px 16px;border:none;border-radius:100px;background:#229ED9;color:#fff;font:700 15.5px/1 var(--font,Inter);text-decoration:none;cursor:pointer}
.wdtg-open:active{transform:translateY(1px)}
.wdtg-open svg{width:22px;height:22px;display:block}
.wdtg-st{display:flex;align-items:center;justify-content:center;gap:8px;margin:14px 0 0;min-height:22px;font-size:13.5px;color:var(--i5,#6B7280);text-align:center}
.wdtg-st.wdtg-err{color:#E8374A}
.wdtg-st.wdtg-ok{color:#12A26A;font-weight:700}
.wdtg-spin{width:15px;height:15px;border-radius:50%;border:2.2px solid rgba(34,158,217,.25);border-top-color:#229ED9;animation:wdtgSpin .8s linear infinite;flex:none}
@keyframes wdtgSpin{to{transform:rotate(360deg)}}
.wdtg-retry{display:block;margin:10px auto 0;padding:10px 16px;border:1px solid var(--line,#E5E9F2);border-radius:100px;background:transparent;color:var(--i9,#12172B);font:700 13.5px/1 var(--font,Inter);cursor:pointer}
.wdtg-note{margin:14px 0 0;font-size:12px;line-height:1.5;color:var(--i5,#6B7280);text-align:center}
body.dark .wdtg-card{background:#151C2C;color:#E5E7EB}body.dark .wdtg-code span{background:#1D2638;border-color:#2C3448;color:#E5E7EB}`;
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
    ov.innerHTML = `<div class="wdtg-card" role="dialog" aria-modal="true" aria-label="Telegram orqali kirish"><button class="wdtg-x" aria-label="Yopish">×</button>
      <div class="wdtg-hd"><div class="wdtg-ic">${TG.replace('<circle cx="12" cy="12" r="12" fill="#fff"/>', '').replace('fill="#229ED9"', 'fill="#fff"')}</div><div><b>Telegram orqali kirish</b><span>Parol va email kerak emas</span></div></div>
      <div class="wdtg-body"><div class="wdtg-st"><span class="wdtg-spin"></span>Tayyorlanmoqda…</div></div></div>`;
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
      body.innerHTML = `<ol class="wdtg-steps"><li><i>1</i><span>Tugmani bosing — Telegram'da <b>@${esc(r.bot)}</b> ochiladi.</span></li><li><i>2</i><span><b>Start</b> ni bosing va botda shu raqamni tanlang:</span></li></ol>
        <div class="wdtg-code" aria-label="Tasdiqlash raqami ${esc(r.code)}">${String(r.code).split('').map((d) => `<span>${esc(d)}</span>`).join('')}</div>
        <a class="wdtg-open" href="${esc(r.url)}" target="_blank" rel="noopener">${TG}<span>Telegram'ni ochish</span></a>
        <div class="wdtg-st"><span class="wdtg-spin"></span><span class="wdtg-left">Tasdiqlash kutilmoqda…</span></div>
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
      body.innerHTML = `<div class="wdtg-st wdtg-ok" style="font-size:16px">Xush kelibsiz${r.name ? ', ' + esc(r.name) : ''}!</div>`;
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
