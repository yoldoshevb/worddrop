/* WordDrop — SAT tayyorgarlik (v2): Reading & Writing uchun so'zlar va Writing qoidalari.
   window.WDSAT.open({tab:'words'|'rules'}). Kontent: sat/words.v1.json, sat/rules.v1.json.
   Holat localStorage'da (wd_sat_v1): so'zlar Leitner qutilari bilan takrorlanadi, qoidalar bo'yicha eng yaxshi natija. */
(function () {
  'use strict';
  const LS = 'wd_sat_v1';
  const DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];          // Leitner qutilari: necha kundan keyin takrorlash
  const POS = { n: 'ot', v: "fe'l", adj: 'sifat', adv: 'ravish' };
  const DOUBLE = { omit: 'omitted', deter: 'deterred', infer: 'inferred' };   // undoshi ikkilanadigan fe'llar
  const S = { el: null, words: null, rules: null, tab: 'words', st: load(), stack: [] };

  /* ───────── yordamchilar ───────── */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (r, q) => r.querySelector(q), $$ = (r, q) => Array.from(r.querySelectorAll(q));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function load() { try { const s = JSON.parse(localStorage.getItem(LS) || '{}'); return { w: s.w || {}, r: s.r || {}, days: s.days || {} }; } catch (e) { return { w: {}, r: {}, days: {} }; } }
  function save() { try { localStorage.setItem(LS, JSON.stringify(S.st)); } catch (e) {} }
  function toast(m) { try { window.showToast ? window.showToast(m) : null; } catch (e) {} }
  function markDay() { const d = new Date().toISOString().slice(0, 10); S.st.days[d] = (S.st.days[d] || 0) + 1; }
  const ws = (w) => S.st.w[w] || { b: 0, due: 0 };
  function grade(w, ok) {
    const s = ws(w);
    s.b = ok ? Math.min(5, (s.b || 0) + 1) : 1;
    s.due = ok ? Date.now() + GAPS[s.b] * DAY : Date.now();   // xato — darhol takrorlashga
    S.st.w[w] = s; markDay(); save();
  }
  const learned = (w) => (ws(w).b || 0) >= 3;
  const due = (w) => { const s = S.st.w[w]; return s && s.b > 0 && s.due <= Date.now(); };
  function allWords() { return S.words.sets.flatMap((set, si) => set.w.map((x) => ({ w: x[0], pos: x[1], ipa: x[2], uz: x[3], def: x[4], ex: x[5], d: x[6] || [], set: si }))); }

  let voice = null;
  function say(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      if (!voice) { const vs = speechSynthesis.getVoices(); voice = vs.find((v) => /en-US/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null; }
      const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = 0.92; speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ───────── uslub ───────── */
  const CSS = `
.satx{position:fixed;inset:0;z-index:9000;background:var(--bg,#F6F7FB);color:var(--i9,#12172B);font-family:var(--font,Inter,system-ui,sans-serif);display:flex;flex-direction:column;transform:translateY(12px);opacity:0;transition:.28s var(--ez,ease)}
.satx.on{transform:none;opacity:1}
.sat-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:var(--sur,#fff);border-bottom:1px solid var(--line,#E5E9F2)}
.sat-top b{font:800 17px/1.2 var(--disp,Inter);letter-spacing:-.3px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sat-ib{width:38px;height:38px;border-radius:12px;border:none;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}
.sat-ib:active{background:var(--b1,#EEF2FF)}
.sat-tabs{display:flex;gap:6px;padding:10px 14px 0;background:var(--sur,#fff)}
.sat-tab{flex:1;border:none;background:transparent;padding:10px 0 12px;font:700 14.5px/1 var(--font,Inter);color:var(--i5,#6B7280);border-bottom:2.5px solid transparent;cursor:pointer}
.sat-tab.on{color:var(--i9,#12172B);border-bottom-color:var(--me,#2F6FED)}
.sat-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:16px 16px calc(28px + env(safe-area-inset-bottom))}
.sat-wrap{max-width:720px;margin:0 auto}
.sat-hero{background:linear-gradient(135deg,#0F1B3D,#1E3A8A);color:#fff;border-radius:22px;padding:20px;display:flex;gap:18px;align-items:center;margin-bottom:16px}
.sat-ring{width:86px;height:86px;flex:none;position:relative}
.sat-ring svg{transform:rotate(-90deg)}
.sat-ring b{position:absolute;inset:0;display:grid;place-items:center;font:800 20px/1 var(--disp,Inter)}
.sat-hero h2{margin:0 0 4px;font:800 19px/1.2 var(--disp,Inter);letter-spacing:-.3px}
.sat-hero p{margin:0 0 12px;font-size:13.5px;opacity:.78;line-height:1.45}
.sat-btn{border:none;border-radius:14px;padding:12px 16px;font:700 14.5px/1.1 var(--font,Inter);cursor:pointer;background:var(--me,#2F6FED);color:#fff;display:inline-flex;align-items:center;gap:8px;justify-content:center}
.sat-btn.w{background:#fff;color:#0F1B3D}
.sat-btn.ghost{background:var(--sur,#fff);color:var(--i9,#12172B);border:1px solid var(--line,#E5E9F2)}
.sat-btn:disabled{opacity:.45;cursor:default}
.sat-btn:active:not(:disabled){transform:scale(.98)}
.sat-lbl{font-size:11.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--i5,#6B7280);margin:18px 2px 10px}
.sat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
@media(min-width:620px){.sat-grid{grid-template-columns:repeat(3,1fr)}}
.sat-card{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:18px;padding:14px;text-align:left;cursor:pointer;color:inherit;font:inherit}
.sat-card:active{transform:scale(.985)}
.sat-card .k{font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--i5,#6B7280)}
.sat-card .t{font:800 16px/1.25 var(--disp,Inter);margin:4px 0 10px;letter-spacing:-.2px}
.sat-bar{height:6px;border-radius:6px;background:var(--line,#E5E9F2);overflow:hidden}
.sat-bar i{display:block;height:100%;background:var(--ok,#1FAE6B);border-radius:6px}
.sat-card .s{font-size:12.5px;color:var(--i5,#6B7280);margin-top:7px}
.sat-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:14px;margin-bottom:8px}
.sat-row .w{font:700 15.5px/1.2 var(--font,Inter)}
.sat-row .u{font-size:13px;color:var(--i5,#6B7280);margin-top:2px}
.sat-row .m{flex:1;min-width:0}
.sat-dots{display:flex;gap:3px}
.sat-dots i{width:6px;height:6px;border-radius:50%;background:var(--line,#E5E9F2)}
.sat-dots i.on{background:var(--ok,#1FAE6B)}
.sat-acts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 16px}
.sat-acts .sat-btn{padding:12px 8px;font-size:13.5px;flex-direction:column;gap:6px}
.sat-fc{perspective:1200px;margin:6px auto 16px;max-width:520px}
.sat-fc-in{position:relative;min-height:330px;transition:transform .5s var(--ez,ease);transform-style:preserve-3d;cursor:pointer}
.sat-fc.flip .sat-fc-in{transform:rotateY(180deg)}
.sat-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:24px;padding:26px 22px;display:flex;flex-direction:column;justify-content:center;box-shadow:var(--sh1,none)}
.sat-face.back{transform:rotateY(180deg)}
.sat-face .big{font:800 38px/1.05 var(--disp,Inter);letter-spacing:-1px;text-align:center}
.sat-face .meta{text-align:center;color:var(--i5,#6B7280);margin-top:10px;font-size:15px}
.sat-face .hint{text-align:center;color:var(--i5,#6B7280);font-size:12.5px;margin-top:22px}
.sat-face .uz{font:800 24px/1.2 var(--disp,Inter);letter-spacing:-.4px;margin-bottom:10px}
.sat-face .def{font-size:15px;color:var(--i7,#374151);line-height:1.5;margin-bottom:14px}
.sat-face .ex{font-size:15.5px;line-height:1.55;padding:12px 14px;border-left:3px solid var(--me,#2F6FED);background:var(--b0,#F4F7FF);border-radius:0 12px 12px 0}
.sat-face .ex b{color:var(--me,#2F6FED)}
.sat-say{margin:14px auto 0;border:1px solid var(--line,#E5E9F2);background:transparent;color:inherit;border-radius:999px;padding:8px 14px;font:600 13.5px/1 var(--font,Inter);display:flex;gap:6px;align-items:center;cursor:pointer}
.sat-two{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:0 auto}
.sat-two .sat-btn{padding:15px}
.sat-bad{background:#FDECEE!important;color:#B4232F!important}
.sat-good{background:#E7F7EF!important;color:#0F7A47!important}
body.dark .sat-bad{background:rgba(232,55,74,.16)!important;color:#FF8A96!important}
body.dark .sat-good{background:rgba(31,174,107,.16)!important;color:#5BE0A0!important}
.sat-prog{display:flex;align-items:center;gap:10px;margin-bottom:14px;font-size:13px;color:var(--i5,#6B7280)}
.sat-prog .sat-bar{flex:1}
.sat-prog .sat-bar i{background:var(--me,#2F6FED)}
.sat-q{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:20px;padding:18px;margin-bottom:12px}
.sat-q .ask{font-size:12.5px;color:var(--i5,#6B7280);margin-bottom:10px;line-height:1.45}
.sat-q .txt{font-size:17px;line-height:1.6}
.sat-q .txt u{text-decoration:none;border-bottom:2px solid var(--me,#2F6FED);padding:0 2px;font-weight:700;color:var(--me,#2F6FED);white-space:pre-wrap}
.sat-q .head{font:800 26px/1.15 var(--disp,Inter);letter-spacing:-.5px}
.sat-opts{display:flex;flex-direction:column;gap:8px}
.sat-opt{display:flex;gap:12px;align-items:center;text-align:left;border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);color:inherit;border-radius:14px;padding:13px 14px;font:500 15.5px/1.35 var(--font,Inter);cursor:pointer}
.sat-opt i{flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px;background:var(--b0,#F1F4FA);color:var(--i7,#374151)}
.sat-opt.ok{border-color:var(--ok,#1FAE6B);background:#E7F7EF}
.sat-opt.ok i{background:var(--ok,#1FAE6B);color:#fff}
.sat-opt.no{border-color:#E8374A;background:#FDECEE}
.sat-opt.no i{background:#E8374A;color:#fff}
body.dark .sat-opt.ok{background:rgba(31,174,107,.14)}
body.dark .sat-opt.no{background:rgba(232,55,74,.14)}
.sat-why{margin-top:12px;padding:14px;border-radius:14px;background:var(--b0,#F4F7FF);font-size:14.5px;line-height:1.5}
.sat-why>b{display:block;margin-bottom:4px}
.sat-next{position:sticky;bottom:0;padding-top:12px;background:linear-gradient(transparent,var(--bg,#F6F7FB) 30%)}
.sat-next .sat-btn{width:100%;padding:15px}
.sat-res{text-align:center;padding:26px 10px}
.sat-res .n{font:800 56px/1 var(--disp,Inter);letter-spacing:-2px}
.sat-res p{color:var(--i5,#6B7280);margin:8px 0 22px;line-height:1.5}
.sat-rule-h{font:800 24px/1.2 var(--disp,Inter);letter-spacing:-.4px;margin:4px 0 4px}
.sat-rule-en{color:var(--i5,#6B7280);font-size:13.5px;margin-bottom:14px}
.sat-sum{font-size:15.5px;line-height:1.6;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:18px;padding:16px;margin-bottom:12px}
.sat-pt{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:14px;margin-bottom:10px}
.sat-pt .h{font-weight:700;font-size:14.5px;margin-bottom:8px}
.sat-pt .x,.sat-pt .v{font-size:14.5px;line-height:1.45;padding:8px 10px;border-radius:10px;display:flex;gap:8px}
.sat-pt .x{background:#FDECEE;color:#9F1D29;margin-bottom:6px}
.sat-pt .v{background:#E7F7EF;color:#0F6B3F}
body.dark .sat-pt .x{background:rgba(232,55,74,.14);color:#FF9AA4}
body.dark .sat-pt .v{background:rgba(31,174,107,.14);color:#6EE7B0}
.sat-sc-badge{font:800 13px/1 var(--font,Inter);padding:6px 9px;border-radius:999px;background:var(--b0,#F1F4FA);color:var(--i7,#374151);white-space:nowrap}
.sat-sc-badge.full{background:#E7F7EF;color:#0F7A47}
.sat-note{font-size:11.5px;color:var(--i5,#6B7280);line-height:1.5;text-align:center;margin:26px 6px 0}
.sat-empty{text-align:center;color:var(--i5,#6B7280);padding:20px;font-size:14px}
.sat-chips{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 12px}
.sat-chips span{font-size:12px;font-weight:600;padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.12)}
.sat-cont{width:100%;display:flex;align-items:center;gap:12px;text-align:left;border:1.5px solid var(--me,#2F6FED);background:var(--sur,#fff);color:inherit;border-radius:18px;padding:14px 16px;margin-bottom:4px;cursor:pointer;font:inherit}
.sat-cont>div{flex:1;min-width:0}
.sat-cont .k{font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--me,#2F6FED)}
.sat-cont .t{font:800 17px/1.25 var(--disp,Inter);margin:3px 0 2px;letter-spacing:-.2px}
.sat-cont .s{font-size:13px;color:var(--i5,#6B7280)}
.sat-cont.done{border-color:var(--ok,#1FAE6B);cursor:default}
.sat-cont.done .k{color:var(--ok,#1FAE6B)}
.sat-go{font:800 20px/1 var(--font,Inter);color:var(--me,#2F6FED)}
.sat-sethead{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:2px 2px 14px}
.sat-sethead .k{font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:var(--i5,#6B7280)}
.sat-sethead .t{font:800 17px/1.2 var(--disp,Inter)}
.sat-item{margin-bottom:8px}
.sat-item .sat-row{margin-bottom:0;cursor:pointer}
.sat-item .p{font-weight:500;color:var(--i5,#6B7280);font-size:12.5px}
.sat-det{display:none;margin:-6px 0 0;padding:16px 14px 12px;border:1px solid var(--line,#E5E9F2);border-top:none;border-radius:0 0 14px 14px;background:var(--sur,#fff);font-size:14.5px;line-height:1.5}
.sat-item.open .sat-row{border-radius:14px 14px 0 0}
.sat-item.open .sat-det{display:block}
.sat-det .ipa{color:var(--i5,#6B7280);font-size:13px;margin-bottom:4px}
.sat-det .def{color:var(--i7,#374151);margin-bottom:8px}
.sat-det .ex{padding:10px 12px;border-left:3px solid var(--me,#2F6FED);background:var(--b0,#F4F7FF);border-radius:0 10px 10px 0}
.sat-det .ex b{color:var(--me,#2F6FED)}
.sat-score{font-weight:700;color:var(--ok,#1FAE6B)}
.sat-mini{border:none;background:var(--b0,#F1F4FA);color:inherit;border-radius:10px;width:34px;height:34px;display:inline-grid;place-items:center;vertical-align:middle;cursor:pointer;margin-left:6px}
.sat-q .head.uzh{font-size:23px}
.sat-opt:disabled{cursor:default;opacity:1}
.sat-why.good{background:#E7F7EF}
.sat-why.bad{background:#FFF4E5}
body.dark .sat-why.good{background:rgba(31,174,107,.12)}
body.dark .sat-why.bad{background:rgba(245,158,11,.12)}
.sat-why .wd{font-weight:800}
.sat-why .df{color:var(--i5,#6B7280);font-size:13.5px;margin-top:4px}
.sat-why .exx{margin-top:8px;font-size:14px}
.sat-why .exx b{color:var(--me,#2F6FED)}
.sat-kbd{display:none;text-align:center;font-size:12px;color:var(--i5,#6B7280);margin-top:14px}
@media(hover:hover) and (pointer:fine){.sat-kbd{display:block}}
.sat-res .tone{font:800 15px/1 var(--font,Inter);color:var(--me,#2F6FED);margin-bottom:10px}
.sat-res .n span{font-size:28px;color:var(--i5,#6B7280)}
.sat-bar.big{height:10px;max-width:320px;margin:14px auto 0}
.sat-miss{text-align:left;background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:12px 14px;margin:0 0 14px}
.sat-miss .h{font-size:11.5px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#E8374A;margin-bottom:6px}
.sat-miss .r{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid var(--line,#E5E9F2);font-size:14px}
.sat-miss .r:first-of-type{border-top:none}
.sat-miss .r span{color:var(--i5,#6B7280);text-align:right}`;

  const IC = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    spk: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    cards: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="14" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/></svg>',
    quiz: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5h.01"/></svg>',
    ctx: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h6M14 12h6M4 17h16"/></svg>',
  };

  /* ───────── qobiq ───────── */
  function shell() {
    if (!document.getElementById('satCss')) { const st = document.createElement('style'); st.id = 'satCss'; st.textContent = CSS; document.head.appendChild(st); }
    const el = document.createElement('div'); el.className = 'satx'; el.id = 'satx';
    el.innerHTML = `<div class="sat-top"><button class="sat-ib" data-back aria-label="Orqaga">${IC.back}</button><b id="satTitle">SAT tayyorgarlik</b><button class="sat-ib" data-close aria-label="Yopish">${IC.close}</button></div>
      <div class="sat-tabs" id="satTabs"><button class="sat-tab" data-tab="words">So'zlar</button><button class="sat-tab" data-tab="rules">Qoidalar</button></div>
      <div class="sat-sc" id="satSc"><div class="sat-wrap" id="satW"><div class="sat-empty">Yuklanmoqda…</div></div></div>`;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    $(el, '[data-close]').onclick = () => close();
    $(el, '[data-back]').onclick = () => back();
    $$(el, '[data-tab]').forEach((b) => (b.onclick = () => { S.tab = b.dataset.tab; S.stack = []; home(); }));
    return el;
  }
  function view(title, html, tabs) {
    $(S.el, '#satTitle').textContent = title;
    $(S.el, '#satTabs').style.display = tabs ? '' : 'none';
    $$(S.el, '[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === S.tab));
    S.keys = null;
    $(S.el, '#satW').innerHTML = html; $(S.el, '#satSc').scrollTop = 0;
    return $(S.el, '#satW');
  }
  function push(fn) { S.atHome = false; S.stack.push(fn); fn(); }
  function back() { try { speechSynthesis.cancel(); } catch (e) {} S.stack.pop(); const f = S.stack[S.stack.length - 1]; if (f) f(); else if (S.atHome) close(); else home(); }
  function onPop() { if (S.el) close(true); }
  function onKey(e) {
    if (!S.el || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test((e.target && e.target.tagName) || '')) return;
    if (e.key === 'Escape') { e.preventDefault(); back(); return; }
    if (S.keys) S.keys(e);
  }
  function close(fromPop) {
    try { speechSynthesis.cancel(); } catch (e) {}
    window.removeEventListener('popstate', onPop);
    document.removeEventListener('keydown', onKey);
    if (S.el) { const el = S.el; el.classList.remove('on'); setTimeout(() => el.remove(), 260); S.el = null; }
    if (!fromPop) { try { if (location.hash === '#sat') history.back(); } catch (e) {} }
    try { window.renderAll && window.renderAll(); } catch (e) {}
  }
  const NOTE = `<div class="sat-note">SAT® — College Board'ning ro'yxatdan o'tgan savdo belgisi. WordDrop College Board bilan bog'liq emas; barcha mashqlar original.</div>`;

  /* ───────── bosh sahifalar ───────── */
  function home() { S.stack = []; S.atHome = true; S.tab === 'rules' ? rulesHome() : wordsHome(); }
  function streak() {
    let n = 0; const d = new Date();
    if (!S.st.days[d.toISOString().slice(0, 10)]) d.setDate(d.getDate() - 1);   // bugun hali mashq qilinmagan bo'lsa, kechadan sanaymiz
    while (S.st.days[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function wordsHome() {
    const all = allWords(), n = all.length, lw = all.filter((x) => learned(x.w)).length, dueN = all.filter((x) => due(x.w)).length, seen = all.filter((x) => ws(x.w).b > 0).length;
    const C = 2 * Math.PI * 36, pct = n ? lw / n : 0, st = streak();
    const nx = S.words.sets.findIndex((s) => s.w.some((x) => !learned(x[0])));
    const nxL = nx >= 0 ? S.words.sets[nx].w.filter((x) => learned(x[0])).length : 0;
    const w = view('SAT tayyorgarlik', `
      <div class="sat-hero"><div class="sat-ring"><svg width="86" height="86"><circle cx="43" cy="43" r="36" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="9"/><circle cx="43" cy="43" r="36" fill="none" stroke="#7CF0B2" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg><b>${lw}</b></div>
        <div><h2>${lw} / ${n} so'z o'rganildi</h2>
        <div class="sat-chips"><span>🔥 ${st} kun</span><span>👁 ${seen} ko'rilgan</span><span>⏱ ${dueN} takrorlash</span></div>
        <button class="sat-btn w" id="satDue" ${dueN ? '' : 'disabled'}>Takrorlash${dueN ? ` · ${dueN}` : ''}</button></div></div>
      ${nx >= 0 ? `<button class="sat-cont" id="satCont"><div><div class="k">${seen ? 'Davom ettirish' : 'Boshlash'}</div><div class="t">${esc(S.words.sets[nx].n)} · ${nxL} / ${S.words.sets[nx].w.length}</div><div class="s">${nxL ? "Kartochkalar bilan qolgan so'zlarni o'rganing" : "20 ta yangi so'z — avval kartochkalar, keyin test"}</div></div><span class="sat-go">→</span></button>` : `<div class="sat-cont done"><div><div class="k">Barakalla!</div><div class="t">Barcha 200 so'z o'rganildi</div><div class="s">Takrorlashni davom ettiring — so'zlar yodda mustahkam qoladi.</div></div></div>`}
      <div class="sat-lbl">To'plamlar · har birida 20 so'z</div>
      <div class="sat-grid">${S.words.sets.map((s, i) => { const l = s.w.filter((x) => learned(x[0])).length; return `<button class="sat-card" data-set="${i}"><div class="k">${esc(s.lv)}</div><div class="t">${esc(s.n)}</div><div class="sat-bar"><i style="width:${(l / s.w.length) * 100}%"></i></div><div class="s">${l} / ${s.w.length} o'rganildi</div></button>`; }).join('')}</div>
      <div class="sat-lbl">Aralash mashq</div>
      <button class="sat-row sat-card" id="satMixW" style="width:100%"><div class="m"><div class="w">20 savollik aralash test</div><div class="u">Ko'rilgan so'zlardan: ma'no, tarjima va kontekst savollari</div></div><span class="sat-go">→</span></button>
      ${NOTE}`, true);
    $(w, '#satDue').onclick = () => { const list = shuffle(allWords().filter((x) => due(x.w))).slice(0, 20); push(() => quiz(list, 'mix', 'Takrorlash')); };
    const cont = $(w, '#satCont'); if (cont) cont.onclick = () => { const list = allWords().filter((x) => x.set === nx); push(() => setView(nx)); push(() => cards(list.filter((x) => !learned(x.w)), S.words.sets[nx].n)); };
    $(w, '#satMixW').onclick = () => { const pool = allWords().filter((x) => ws(x.w).b > 0); const list = shuffle(pool.length >= 8 ? pool : allWords().filter((x) => x.set === Math.max(0, nx))).slice(0, 20); push(() => quiz(list, 'mix', 'Aralash test')); };
    $$(w, '[data-set]').forEach((b) => (b.onclick = () => push(() => setView(+b.dataset.set))));
  }
  function rulesHome() {
    const total = S.rules.rules.length, done = S.rules.rules.filter((r) => (S.st.r[r.id] || 0) >= r.qs.length - 1).length;
    const w = view('SAT tayyorgarlik', `
      <div class="sat-hero"><div class="sat-ring"><svg width="86" height="86"><circle cx="43" cy="43" r="36" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="9"/><circle cx="43" cy="43" r="36" fill="none" stroke="#7CF0B2" stroke-width="9" stroke-linecap="round" stroke-dasharray="${2 * Math.PI * 36}" stroke-dashoffset="${2 * Math.PI * 36 * (1 - done / total)}"/></svg><b>${done}</b></div>
        <div><h2>Writing qoidalari</h2><p>SAT'dagi grammatika va tinish belgilari savollari shu ${total} ta qoidaga tayanadi. Har birida qisqa tushuntirish va 8 ta mashq.</p>
        <button class="sat-btn w" id="satMix">Aralash test · 15 savol</button></div></div>
      <div class="sat-lbl">Qoidalar</div>
      ${S.rules.rules.map((r, i) => { const b = S.st.r[r.id]; return `<button class="sat-row sat-card" data-rule="${i}" style="width:100%"><div class="m"><div class="w">${i + 1}. ${esc(r.t)}</div><div class="u">${esc(r.en)}</div></div><span class="sat-sc-badge ${b === r.qs.length ? 'full' : ''}">${b == null ? 'Yangi' : `${b} / ${r.qs.length}`}</span></button>`; }).join('')}
      ${NOTE}`, true);
    $(w, '#satMix').onclick = () => { const qs = shuffle(S.rules.rules.flatMap((r) => r.qs.map((q) => ({ ...q, rule: r })))).slice(0, 15); S.atHome = false; push(() => ruleQuiz(qs, 'Aralash test', null)); };
    $$(w, '[data-rule]').forEach((b) => (b.onclick = () => { S.atHome = false; push(() => ruleView(+b.dataset.rule)); }));
  }

  /* ───────── so'zlar ───────── */
  function setView(si) {
    const set = S.words.sets[si], list = allWords().filter((x) => x.set === si);
    const l = list.filter((x) => learned(x.w)).length;
    const w = view(set.n, `
      <div class="sat-sethead"><div><div class="k">${esc(set.lv)}</div><div class="t">${l} / ${list.length} o'rganildi</div></div><div class="sat-bar" style="flex:1;max-width:180px"><i style="width:${(l / list.length) * 100}%"></i></div></div>
      <div class="sat-acts"><button class="sat-btn" data-a="cards">${IC.cards}Kartochkalar</button><button class="sat-btn ghost" data-a="mean">${IC.quiz}Ma'no testi</button><button class="sat-btn ghost" data-a="ctx">${IC.ctx}Kontekst testi</button></div>
      ${list.map((x, k) => { const b = ws(x.w).b || 0; return `<div class="sat-item" data-item="${k}"><div class="sat-row"><button class="sat-ib" data-say="${esc(x.w)}" aria-label="Talaffuz">${IC.spk}</button><div class="m"><div class="w">${esc(x.w)} <span class="p">${esc(POS[x.pos] || x.pos)}</span></div><div class="u">${esc(x.uz)}</div></div><div class="sat-dots" title="${b} / 5">${[1, 2, 3, 4, 5].map((j) => `<i class="${b >= j ? 'on' : ''}"></i>`).join('')}</div></div>
        <div class="sat-det"><div class="ipa">${esc(x.ipa)}</div><div class="def">${esc(x.def)}</div><div class="ex">${exHtml(x)}</div></div></div>`; }).join('')}`);
    $$(w, '[data-say]').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); say(b.dataset.say); }));
    $$(w, '[data-item]').forEach((it) => ($(it, '.sat-row').onclick = () => it.classList.toggle('open')));
    $(w, '[data-a=cards]').onclick = () => push(() => cards(list, set.n));
    $(w, '[data-a=mean]').onclick = () => push(() => quiz(shuffle(list).slice(0, 10), 'mean', "Ma'no testi"));
    $(w, '[data-a=ctx]').onclick = () => push(() => quiz(shuffle(list).slice(0, 10), 'ctx', 'Kontekst testi'));
  }
  function exHtml(x) { const re = new RegExp(`\\b(${x.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*)`, 'i'); return esc(x.ex).replace(re, '<b>$1</b>'); }
  const vib = () => { try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} };
  function cards(list, title) {
    const order = shuffle(list).sort((a, b) => (ws(a.w).b || 0) - (ws(b.w).b || 0));
    let i = 0, known = 0; const miss = [];
    const draw = () => {
      if (i >= order.length) return result({ n: known, of: order.length, msg: known === order.length ? "Barcha so'zlarni bilasiz! Endi testda mustahkamlang." : "Bilmagan so'zlaringiz takrorlashga qo'shildi.", miss: miss.map((x) => ({ a: x.w, b: x.uz })), again: () => cards(list, title), redo: miss.length ? () => cards(miss, title) : null });
      const x = order[i];
      const w = view(title, `
        <div class="sat-prog"><span>${i + 1} / ${order.length}</span><div class="sat-bar"><i style="width:${(i / order.length) * 100}%"></i></div></div>
        <div class="sat-fc" id="fc"><div class="sat-fc-in">
          <div class="sat-face"><div class="big">${esc(x.w)}</div><div class="meta">${esc(POS[x.pos] || x.pos)} · ${esc(x.ipa)}</div><button class="sat-say" data-say>${IC.spk} Tinglash</button><div class="hint">Ma'nosini eslang, so'ng kartani bosing</div></div>
          <div class="sat-face back"><div class="uz">${esc(x.uz)}</div><div class="def">${esc(x.def)}</div><div class="ex">${exHtml(x)}</div></div>
        </div></div>
        <div class="sat-two"><button class="sat-btn sat-bad" data-k="0">Bilmayman</button><button class="sat-btn sat-good" data-k="1">Bilaman</button></div>
        <div class="sat-kbd">Probel — aylantirish · 1 / ← bilmayman · 2 / → bilaman</div>`);
      const fc = $(w, '#fc');
      const flip = () => fc.classList.toggle('flip');
      const mark = (ok) => { grade(x.w, ok); if (ok) known++; else { miss.push(x); vib(); } i++; draw(); };
      fc.onclick = (e) => { if (e.target.closest('[data-say]')) return; flip(); };
      $(w, '[data-say]').onclick = () => say(x.w);
      $$(w, '[data-k]').forEach((b) => (b.onclick = () => mark(b.dataset.k === '1')));
      S.keys = (e) => { if (e.key === ' ') { e.preventDefault(); flip(); } else if (e.key === '1' || e.key === 'ArrowLeft') mark(false); else if (e.key === '2' || e.key === 'ArrowRight') mark(true); };
      say(x.w);
    };
    draw();
  }
  /* Savol turlari: mean — so'z → o'zbekcha ma'no; rev — o'zbekcha → so'z; ctx — gapdagi bo'sh joy.
     Chalg'ituvchilar qo'lda tanlangan (x.d): ma'nosi farq qiladi va misol gapga mos kelmaydi. */
  function distr(x) { const all = allWords(); const by = (w) => all.find((y) => y.w === w); const d = (x.d || []).map(by).filter(Boolean); return d.length === 3 ? d : shuffle(all.filter((y) => y.w !== x.w && y.pos === x.pos)).slice(0, 3); }
  function makeQ(x, mode) {
    const type = mode === 'mix' ? pickOne(['mean', 'rev', 'ctx']) : mode === 'mean' ? pickOne(['mean', 'rev']) : mode;
    const d = distr(x);
    if (type === 'mean') return { kind: 'mean', head: x.w, sub: `${POS[x.pos] || x.pos} · ${x.ipa}`, opts: shuffle([x.uz, ...d.map((y) => y.uz)]), ans: x.uz, x };
    if (type === 'rev') return { kind: 'rev', head: x.uz, sub: POS[x.pos] || x.pos, opts: shuffle([x.w, ...d.map((y) => y.w)]), ans: x.w, x };
    const re = new RegExp(`\\b${x.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*`, 'i');
    const m = x.ex.match(re); const used = m ? m[0] : x.w;
    const form = (base) => { // so'z shaklini moslash (-s, -ed, -ing) — oddiy qoidalar
      let suf = used.slice(x.w.length).toLowerCase(); if (!suf) return base;
      if (suf === x.w.slice(-1) + 'ed') suf = 'ed';            // omit → omitted
      if ((suf === 'ed' || suf === 'd') && DOUBLE[base]) return DOUBLE[base];
      if (suf === 's' || suf === 'es') return /(s|x|z|ch|sh)$/.test(base) ? base + 'es' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ies' : base + 's';
      if (suf === 'd' || suf === 'ed' || suf === 'ied') return /e$/.test(base) ? base + 'd' : /[^aeiou]y$/.test(base) ? base.slice(0, -1) + 'ied' : base + 'ed';
      if (suf === 'ing') return /e$/.test(base) && !/ee$/.test(base) ? base.slice(0, -1) + 'ing' : base + 'ing';
      return base + suf;
    };
    const right = used;
    const cap = (t) => (/^[A-Z]/.test(right) ? t.charAt(0).toUpperCase() + t.slice(1) : t);
    return { kind: 'ctx', text: x.ex.replace(re, '______'), opts: shuffle([right, ...d.map((y) => cap(form(y.w)))]), ans: right, x };
  }
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
  /* Umumiy savol ekrani: variantlar, klaviatura (1–4 / A–D, Enter), izoh va "Keyingisi" */
  function askScreen(o) {
    let done = false;
    const w = view(o.title, `
      <div class="sat-prog"><span>${o.i + 1} / ${o.n}</span><div class="sat-bar"><i style="width:${(o.i / o.n) * 100}%"></i></div><span class="sat-score">✓ ${o.score}</span></div>
      <div class="sat-q">${o.qHtml}</div>
      <div class="sat-opts">${o.opts.map((t, k) => `<button class="sat-opt" data-o="${k}"><i>${'ABCD'[k]}</i><span>${esc(t)}</span></button>`).join('')}</div>
      <div id="satWhy"></div><div class="sat-kbd">1–4 yoki A–D — javob · Enter — keyingisi</div>`);
    const answer = (k) => {
      if (done || k < 0 || k >= o.opts.length) return; done = true;
      const ok = k === o.right; if (!ok) vib();
      $$(w, '[data-o]').forEach((b) => { const j = +b.dataset.o; b.disabled = true; if (j === o.right) b.classList.add('ok'); else if (j === k) b.classList.add('no'); });
      const res = o.onAnswer(ok);
      $(w, '#satWhy').innerHTML = `<div class="sat-why ${ok ? 'good' : 'bad'}"><b>${ok ? "To'g'ri!" : "To'g'ri javob: " + esc(o.opts[o.right])}</b>${res}</div>
        <div class="sat-next"><button class="sat-btn" id="satNext">${o.i + 1 < o.n ? 'Keyingisi' : 'Natijani ko\'rish'}</button></div>`;
      $(w, '#satNext').onclick = o.next;
      setTimeout(() => { const nb = $(w, '#satNext'); if (nb) nb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
    };
    $$(w, '[data-o]').forEach((b) => (b.onclick = () => answer(+b.dataset.o)));
    S.keys = (e) => {
      if (!done) { const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(String(e.key).toLowerCase()); if (k >= 0) answer(k); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.next(); }
    };
    return w;
  }
  function quiz(list, mode, title) {
    if (!list.length) { toast("Takrorlash uchun so'z yo'q"); return back(); }
    const qs = list.map((x) => makeQ(x, mode)); let i = 0, score = 0; const miss = [];
    const draw = () => {
      if (i >= qs.length) {
        const ms = miss.map((q) => q.x);
        return result({ n: score, of: qs.length, msg: score === qs.length ? "A'lo! Hammasi to'g'ri." : "Xato qilingan so'zlar takrorlash ro'yxatiga qo'shildi.", miss: ms.map((x) => ({ a: x.w, b: x.uz })), again: () => quiz(shuffle(list), mode, title), redo: ms.length ? () => quiz(ms, mode, title) : null });
      }
      const q = qs[i];
      const qHtml = q.kind === 'mean' ? `<div class="ask">Bu so'z nimani anglatadi?</div><div class="head">${esc(q.head)} <button class="sat-mini" data-say>${IC.spk}</button></div><div class="ask" style="margin:6px 0 0">${esc(q.sub)}</div>`
        : q.kind === 'rev' ? `<div class="ask">Qaysi inglizcha so'z shu ma'noni beradi?</div><div class="head uzh">${esc(q.head)}</div><div class="ask" style="margin:6px 0 0">${esc(q.sub)}</div>`
        : `<div class="ask">Which choice completes the text with the most logical and precise word or phrase?</div><div class="txt">${esc(q.text).replace('______', '<u>          </u>')}</div>`;
      const w = askScreen({ title, i, n: qs.length, score, qHtml, opts: q.opts, right: q.opts.indexOf(q.ans),
        onAnswer: (ok) => {
          if (ok) score++; else miss.push(q); grade(q.x.w, ok);
          if (q.kind === 'ctx') { const u = $(w, '.txt u'); if (u) u.textContent = q.ans; }
          say(q.x.w);
          return `<span class="wd">${esc(q.x.w)}</span> — ${esc(q.x.uz)}<div class="df">${esc(q.x.def)}</div>${q.kind !== 'ctx' ? `<div class="exx">${exHtml(q.x)}</div>` : ''}`;
        },
        next: () => { i++; draw(); } });
      const sb = $(w, '[data-say]'); if (sb) sb.onclick = () => say(q.x.w);
    };
    draw();
  }
  function result(o) {
    const pct = o.of ? Math.round((o.n / o.of) * 100) : 0;
    const tone = pct === 100 ? 'Mukammal!' : pct >= 80 ? 'Juda yaxshi!' : pct >= 50 ? 'Yaxshi boshlanish' : "Yana bir urinib ko'ring";
    const w = view('Natija', `<div class="sat-res"><div class="tone">${tone}</div><div class="n">${o.n}<span> / ${o.of}</span></div>
      <div class="sat-bar big"><i style="width:${pct}%"></i></div><p>${esc(o.msg)}</p>
      ${o.miss && o.miss.length ? `<div class="sat-miss"><div class="h">Xatolar · ${o.miss.length}</div>${o.miss.slice(0, 12).map((m) => `<div class="r"><b>${esc(m.a)}</b><span>${esc(m.b)}</span></div>`).join('')}</div>` : ''}
      ${o.redo ? `<button class="sat-btn" id="satRedo" style="width:100%;margin-bottom:10px">Xatolar ustida ishlash · ${o.miss.length}</button>` : ''}
      <div class="sat-two"><button class="sat-btn ghost" id="satBk">Orqaga</button><button class="sat-btn ${o.redo ? 'ghost' : ''}" id="satAg">Qayta</button></div></div>`);
    $(w, '#satBk').onclick = () => back();
    $(w, '#satAg').onclick = () => o.again();
    const rd = $(w, '#satRedo'); if (rd) rd.onclick = () => o.redo();
    S.keys = (e) => { if (e.key === 'Enter') (o.redo || o.again)(); };
  }

  /* ───────── qoidalar ───────── */
  function ruleView(ri) {
    const r = S.rules.rules[ri], best = S.st.r[r.id];
    const w = view(r.t, `
      <div class="sat-rule-h">${esc(r.t)}</div><div class="sat-rule-en">${esc(r.en)} · Qoida ${ri + 1} / ${S.rules.rules.length}${best != null ? ` · eng yaxshi natija ${best} / ${r.qs.length}` : ''}</div>
      <div class="sat-sum">${esc(r.sum)}</div>
      ${r.pts.map((p) => `<div class="sat-pt"><div class="h">${esc(p.uz)}</div><div class="x"><span>✗</span><span>${esc(p.bad)}</span></div><div class="v"><span>✓</span><span>${esc(p.ok)}</span></div></div>`).join('')}
      <div class="sat-next"><button class="sat-btn" id="satGo">Mashq qilish · ${r.qs.length} savol</button></div>`);
    $(w, '#satGo').onclick = () => push(() => ruleQuiz(shuffle(r.qs.map((q) => ({ ...q, rule: r }))), r.t, r));
    S.keys = (e) => { if (e.key === 'Enter') $(w, '#satGo').click(); };
  }
  function ruleQuiz(qs, title, rule) {
    let i = 0, score = 0; const miss = [];
    const draw = () => {
      if (i >= qs.length) {
        if (rule) { S.st.r[rule.id] = Math.max(S.st.r[rule.id] || 0, score); save(); }
        const cnt = {}; miss.forEach((q) => (cnt[q.rule.t] = (cnt[q.rule.t] || 0) + 1));
        const weak = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);
        return result({ n: score, of: qs.length, msg: !miss.length ? "A'lo! Barcha savollar to'g'ri." : rule ? "Izohlarni qayta o'qing va xatolar ustida ishlang." : `Qayta ko'rib chiqing: ${weak.join(', ')}.`,
          miss: miss.map((q) => ({ a: q.o[0], b: q.rule.t })), again: () => ruleQuiz(shuffle(qs), title, rule), redo: miss.length ? () => ruleQuiz(shuffle(miss), title, null) : null });
      }
      const q = qs[i], opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 })));
      const parts = esc(q.q).split('______');
      const w = askScreen({ title, i, n: qs.length, score, opts: opts.map((x) => x.t), right: opts.findIndex((x) => x.ok),
        qHtml: `<div class="ask">${esc(S.rules.ask)}</div><div class="txt">${parts[0]}<u>          </u>${parts[1] || ''}</div>`,
        onAnswer: (ok) => {
          if (ok) score++; else miss.push(q);
          markDay(); save();
          const u = $(w, '.txt u'); if (u) u.textContent = q.o[0];
          return `${esc(q.why)}${rule ? '' : `<div class="df">Qoida: ${esc(q.rule.t)}</div>`}`;
        },
        next: () => { i++; draw(); } });
    };
    draw();
  }

  /* ───────── kirish ───────── */
  async function data() {
    if (S.words && S.rules) return true;
    try {
      const [a, b] = await Promise.all([fetch('sat/words.v1.json').then((r) => r.json()), fetch('sat/rules.v1.json').then((r) => r.json())]);
      S.words = a; S.rules = b; return true;
    } catch (e) { return false; }
  }
  async function open(o) {
    o = o || {};
    if (S.el) close(true);
    S.tab = o.tab === 'rules' ? 'rules' : 'words'; S.st = load();
    S.el = shell();
    try { if (location.hash !== '#sat') history.pushState({ sat: 1 }, '', '#sat'); } catch (e) {}
    window.addEventListener('popstate', onPop);
    document.addEventListener('keydown', onKey);
    if (!(await data())) { view('SAT tayyorgarlik', `<div class="sat-empty">Ma'lumot yuklanmadi. Internetni tekshirib, qayta oching.</div>`, false); return; }
    home();
  }
  window.WDSAT = { open, close, _t: { makeQ: (...a) => makeQ(...a), allWords: () => allWords(), ready: () => data() } };
})();
