/* =====================================================================
   WordDrop — Multilevel Listening · Part 4 (xarita) mashqi  — v3
   v3: umumiy xarita formati (10 ta xarita), darslik (mlguide.v1.js)
   ---------------------------------------------------------------------
   Oqim:  1) TINGLASH — imtihondagidek aniq 2D xarita, har savolda A–H
             tugmalari (xaritadagi harfni bosish ham mumkin).
             Mashq: pauza, orqaga, tezlik, matn. Imtihon: ko'rsatma →
             30 s xaritaga qarash → yozuv 2 marta, to'xtatilmaydi.
          2) TOPSHIRISH — ball, XP.
          3) 3D TUSHUNTIRISH — har savol alohida: o'sha qism eshittiriladi,
             so'zlar yonadi, kamera aytilgan joyga uchadi, yo'l chiziladi,
             javob va sabab katta kartada. Oldingi / keyingi / avto.
   Ma'lumot: ml-map/index.v1.json → ml-map/<id>.v<N>.json (+ .mp3),
             tools/mlmap_audio.py bilan yaratiladi (Kokoro, so'z vaqtlari).
   3D: three@0.160 (app.html importmap) + OrbitControls.
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLMap) return;
const LS='wd_mlmap_v1';
const BASE='ml-map/';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const rad=d=>d*Math.PI/180;
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const fmt=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,'0')}`;
const MODES={
  practice:{t:'Mashq',d:"Imtihondagi 2D xarita. Pauza, orqaga qaytish, tezlik va matnni ko'rish mumkin."},
  exam:{t:'Imtihon sharoiti',d:"Ko'rsatma, 30 soniya xaritaga qarash, yozuv ikki marta — to'xtatib bo'lmaydi, matnsiz."}
};
const I={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.3"/></svg>',
  rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
  b5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7 6 12l5 5"/><path d="M18 7l-5 5 5 5"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  fit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5a2 2 0 0 1 2-2h2l1.5-2h7L17 6.5h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.6"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>'
};
const ico=(k,s)=>I[k].replace('<svg',`<svg width="${s||20}" height="${s||20}"`);

/* =====================================================================
   CSS — WordDrop tokenlari: --b6 ko'k, --i9 matn, --sur, --bg, --line
   ===================================================================== */
const CSS=`
.mmz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;--mb:var(--b6,#2F6FED);--mok:var(--ok,#1FAE6B);--mbad:var(--bad,#E4484E);--mam:#E0A429;--msoft:var(--b1,#E8F0FF);--sur2:var(--sur,#fff)}
.mmz *{box-sizing:border-box;min-width:0}
.mmz [hidden]{display:none!important}
.mmz button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
.mmz :focus-visible{outline:2px solid var(--mb);outline-offset:2px}
.mm-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:var(--sur2);border-bottom:1px solid var(--line,#E5E9F2);flex:none}
.mm-ib{width:44px;height:44px;border:none;border-radius:12px;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.mm-ib:hover{background:var(--line,#E5E9F2)}.mm-ib svg{width:22px;height:22px}
.mm-tt{flex:1;line-height:1.2}.mm-tt small{display:block;font-size:12px;color:var(--i5,#6B7488);font-weight:600}.mm-tt b{font-size:16px;font-weight:800;letter-spacing:-.01em}
.mm-pill{font-size:12.5px;font-weight:700;padding:6px 11px;border-radius:99px;background:var(--msoft);color:var(--mb);white-space:nowrap}
.mm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur2);border-radius:14px;min-height:46px;padding:0 18px;font-size:15px;font-weight:700;cursor:pointer}
.mm-btn.pri{background:var(--mb);border-color:var(--mb);color:#fff}
.mm-btn:disabled{opacity:.5;cursor:default}
.mm-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
/* ---------- lobby ---------- */
.mm-lob{max-width:980px;margin:0 auto;padding:22px 18px calc(40px + env(safe-area-inset-bottom,0px))}
.mm-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:22px;align-items:center;background:var(--sur2);border:1px solid var(--line,#E5E9F2);border-radius:22px;padding:22px;overflow:hidden}
.mm-hero h1{font-size:clamp(25px,3.4vw,34px);line-height:1.08;font-weight:800;letter-spacing:-.025em;margin:6px 0 10px}
.mm-hero p{color:var(--i7,#31384F);font-size:15px;line-height:1.55;margin:0}
.mm-kick{font-size:12.5px;font-weight:700;color:var(--mb)}
.mm-art{border-radius:16px;overflow:hidden;border:1px solid var(--line,#E5E9F2);background:#FBFAF6}
.mm-art svg{display:block;width:100%;height:auto}
.mm-h2{font-size:17px;font-weight:800;margin:26px 0 10px}
.mm-tests{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.mm-test{flex-direction:column;align-items:stretch!important;padding:0!important;overflow:hidden;gap:0!important}
.mm-test .pv{position:relative;display:block;aspect-ratio:840/560;background:#FBFAF6;border-bottom:1px solid var(--line,#E5E9F2)}
.mm-test .pv svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.mm-test .pv .tn{position:absolute;left:8px;top:8px;z-index:1;width:30px!important;height:30px!important;border-radius:10px!important;font-size:13px;box-shadow:0 2px 8px rgba(18,23,43,.15)}
.mm-test .tx{padding:10px 12px 0}.mm-test .bs{margin:0!important;padding:4px 12px 12px;text-align:left!important}
.mm-guide{display:flex;align-items:center;gap:16px;width:100%;margin-top:14px;text-align:left;background:var(--i9,#12172B);color:var(--sur2)!important;border:0;border-radius:20px;padding:14px 18px;cursor:pointer}
.mm-guide .gi{flex:none;width:72px;height:72px;border-radius:18px;background:#FBFAF6;display:grid;place-items:center}
.mm-guide .gt{flex:1}.mm-guide b{display:block;font-size:18px}.mm-guide small{display:block;opacity:.75;font-size:13.5px;line-height:1.45;margin-top:3px}
.mm-guide .gg{flex:none;background:var(--mb);color:#fff;border-radius:12px;padding:10px 14px;font-weight:800;font-size:14px}
@media(max-width:600px){.mm-guide .gg{display:none}.mm-guide .gi{width:56px;height:56px}}
.mm-test{display:flex;gap:14px;align-items:center;text-align:left;width:100%;background:var(--sur2);border:2px solid var(--line,#E5E9F2);border-radius:18px;padding:14px 16px;cursor:pointer}
.mm-test[aria-pressed=true]{border-color:var(--mb)}
.mm-test .tn{width:46px;height:46px;border-radius:14px;background:var(--msoft);color:var(--mb);display:grid;place-items:center;font-weight:800;flex:none}
.mm-test b{display:block;font-size:16px}.mm-test small{display:block;color:var(--i5,#6B7488);font-size:13px;margin-top:2px}
.mm-test .bs{margin-left:auto;text-align:right;font-size:12.5px;color:var(--i5,#6B7488);flex:none}.mm-test .bs b{font-size:18px;color:var(--i9,#12172B)}
.mm-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mm-mode{text-align:left;background:var(--sur2);border:2px solid var(--line,#E5E9F2);border-radius:18px;padding:14px 16px;cursor:pointer}
.mm-mode[aria-pressed=true]{border-color:var(--mb);background:var(--msoft)}
.mm-mode b{display:flex;align-items:center;gap:8px;font-size:15.5px}.mm-mode b i{width:9px;height:9px;border-radius:50%;background:var(--line,#E5E9F2)}
.mm-mode[aria-pressed=true] b i{background:var(--mb)}
.mm-mode span{display:block;color:var(--i7,#31384F);font-size:13.5px;line-height:1.45;margin-top:6px}
.mm-start{width:100%;margin-top:16px;min-height:54px;font-size:16.5px}
.mm-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}
.mm-steps li{background:var(--sur2);border:1px solid var(--line,#E5E9F2);border-radius:16px;padding:14px;font-size:13.5px;line-height:1.45;color:var(--i7,#31384F)}
.mm-steps b{display:block;color:var(--i9,#12172B);font-size:14.5px;margin-bottom:3px}
.mm-note{font-size:12.5px;color:var(--i5,#6B7488);margin-top:16px;line-height:1.5}
.mm-help{font-size:13px;color:var(--i5,#6B7488);margin:0;line-height:1.5}
@media(max-width:760px){.mm-hero{grid-template-columns:1fr;padding:18px}.mm-modes,.mm-steps{grid-template-columns:1fr}}
/* ---------- 1) TINGLASH: 2D xarita + savollar ---------- */
.mt{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 392px;min-height:0}
@media(max-width:980px){.mt{display:block;overflow-y:auto;-webkit-overflow-scrolling:touch}}
.mt-l{display:flex;flex-direction:column;min-height:0;padding:14px;gap:10px}
@media(max-width:980px){.mt-l{padding:10px 10px 0}}
.mt-card{position:relative;flex:1;min-height:0;background:#FBFAF6;border:1px solid #DDD8CB;border-radius:18px;overflow:hidden;display:flex;align-items:center;justify-content:center}
@media(max-width:980px){.mt-card{flex:none;aspect-ratio:840/560}}
.mt-svg{display:block;width:100%;height:100%;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.mt-zoom{position:absolute;left:10px;top:10px;display:flex;gap:5px}
.mt-zoom button{width:36px;height:36px;border-radius:11px;border:1px solid #D5CFBF;background:rgba(255,255,255,.95);color:#12172B;display:grid;place-items:center;cursor:pointer;padding:0}
.mt-zoom svg{width:18px;height:18px}
.mt-ban{display:flex;align-items:center;gap:12px;background:var(--i9,#12172B);color:var(--sur2);border-radius:13px;padding:8px 10px 8px 14px;font-size:14.5px;font-weight:600;margin-bottom:10px}
.mt-ban b{font-size:24px;font-variant-numeric:tabular-nums;min-width:38px}
.mt-ban span{flex:1}
.mt-ban button{border:0;background:var(--sur2);color:var(--i9,#12172B);border-radius:10px;min-height:40px;padding:0 14px;font-weight:700;cursor:pointer}
/* 2D xarita elementlari */
.m2-L{cursor:pointer}
.m2-L .c{fill:#fff;stroke:#1C2333;stroke-width:2.4;transition:fill .15s}
.m2-L .sh{fill:#1C2333;opacity:.22;pointer-events:none}
@media(max-width:600px){.mt-card .m2-L .c,.mt-card .m2-L .sh{r:27px}.mt-card .m2-L .c{stroke-width:3}.mt-card .m2-L text.l{font-size:28px}.mt-card .m2-lb{font-size:19px}.mt-card .m2-lb.sm{font-size:16px}.mt-card .m2-lb.it{font-size:20px}.mt-zoom{left:6px;top:6px;gap:4px}.mt-zoom button{width:34px;height:34px;border-radius:9px}.mt-zoom svg{width:16px;height:16px}}
.m2-L text.l{font:800 21px Inter,sans-serif;fill:#1C2333;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.m2-L:hover .c{fill:#FFF3D1}
.m2-L.sel .c{fill:#2F6FED;stroke:#2F6FED}.m2-L.sel text.l{fill:#fff}
.m2-L .bd{display:none}.m2-L.sel .bd{display:inline}
.m2-L .bd rect{fill:#1C2333}.m2-L .bd text{font:800 12px Inter,sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central}
.m2-L.hint .c{stroke:#E0A429;stroke-width:4}
.m2-lb{font:600 13px Inter,sans-serif;fill:#2E3542;letter-spacing:.01em}
.m2-lb.bl{font-weight:700;font-size:12.5px;fill:#1F2532}
.m2-lb.it{font-style:italic;font-weight:600;fill:#2A6F9C;font-size:15px;letter-spacing:.04em}
.m2-lb.sm{font-size:11.5px;fill:#4F5664}
@media(max-width:600px){.mt-card .m2-lb.bl{font-size:16.5px}}
/* ovoz paneli */
.mt-au{flex:none;background:var(--sur2);border:1px solid var(--line,#E5E9F2);border-radius:18px;padding:10px 12px}
@media(max-width:980px){.mt-au{position:sticky;bottom:0;z-index:2;border-radius:16px 16px 0 0;margin:0 -10px;border-left:0;border-right:0;border-bottom:0;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 20px rgba(18,23,43,.08)}}
.mt-cap{font-size:16px;line-height:1.5;font-weight:600;margin:0 0 8px;padding:0 2px}
.mt-cap span{color:var(--i3,#A6ADBC)}.mt-cap span.p{color:var(--i9,#12172B)}.mt-cap span.n{color:#fff;background:var(--mb);border-radius:5px;box-shadow:0 0 0 2px var(--mb)}
.mt-row{display:flex;align-items:center;gap:8px}
.mt-row button,.mt-row select{border:1.5px solid var(--line,#E5E9F2);background:var(--sur2);border-radius:12px;min-height:44px;min-width:44px;display:grid;place-items:center;font-size:14px;font-weight:700;cursor:pointer;padding:0 10px}
.mt-row .pl{background:var(--mb);border-color:var(--mb);color:#fff;width:48px;padding:0}
.mt-row select{font-size:15px;padding:0 6px;color:var(--i9,#12172B)}
.mt-row button[aria-pressed=true]{background:var(--i9,#12172B);color:var(--sur2);border-color:var(--i9,#12172B)}
.mt-row :disabled{opacity:.4;cursor:default}
.mt-bar{flex:1;position:relative;height:32px;display:flex;align-items:center;cursor:pointer}
.mt-bar i{position:absolute;left:0;right:0;height:6px;border-radius:3px;background:var(--line,#E5E9F2);overflow:hidden}
.mt-bar i::after{content:"";position:absolute;inset:0;width:var(--p,0%);background:var(--mb)}
.mt-bar em{position:absolute;top:10px;width:2px;height:12px;background:var(--i3,#A6ADBC)}
.mt-bar.lock{cursor:default}
.mt-tm{font-size:12.5px;font-variant-numeric:tabular-nums;color:var(--i5,#6B7488);min-width:76px;text-align:right}
.mt-st{font-size:13px;color:var(--i5,#6B7488);margin:8px 2px 0;min-height:1.4em}
@media(max-width:600px){.mt-row{flex-wrap:wrap}.mt-bar{flex-basis:100%;order:-1;height:24px}.mt-tm{margin-left:auto}}
/* savollar */
.mt-p{background:var(--sur2);border-left:1px solid var(--line,#E5E9F2);padding:16px;display:flex;flex-direction:column;gap:10px;overflow-y:auto}
@media(max-width:980px){.mt-p{border-left:0;border-top:1px solid var(--line,#E5E9F2);overflow:visible;margin-top:10px;padding-bottom:28px}}
.mt-p h2{margin:0;font-size:18px;font-weight:800}
.mt-p .ins{margin:2px 0 0;color:var(--i7,#31384F);font-size:13.5px;line-height:1.45}
.mq{list-style:none;border:2px solid var(--line,#E5E9F2);border-radius:16px;padding:10px;transition:border-color .2s,background .2s;cursor:pointer}
.mq.act{border-color:var(--mb);background:rgba(47,111,237,.04)}
.mq-h{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.mq-n{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--bg,#F6F8FC);font-weight:800;font-size:14px;flex:none}
.mq.act .mq-n{background:var(--mb);color:#fff}
.mq-t{font-weight:700;font-size:15px;line-height:1.25;flex:1}.mq-t small{display:block;color:var(--i5,#6B7488);font-weight:500;font-size:12.5px}
.mq-a{font-size:13px;font-weight:700;color:var(--i5,#6B7488);flex:none}.mq-a b{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:var(--mb);color:#fff;margin-left:4px}
.mq-c{display:grid;grid-template-columns:repeat(var(--n,8),minmax(0,1fr));gap:5px}
.mq-c button{min-height:40px;border-radius:10px;border:1.5px solid var(--line,#D5DCE8);background:var(--sur2);font-size:15.5px;font-weight:800;cursor:pointer;padding:0;position:relative}
.mq-c button:hover{border-color:var(--mb)}
.mq-c button.on{background:var(--mb);border-color:var(--mb);color:#fff}
.mq-c button.used:not(.on){color:var(--i3,#A6ADBC)}
.mq-c button.used:not(.on)::after{content:"";position:absolute;right:4px;top:4px;width:5px;height:5px;border-radius:50%;background:var(--i3,#A6ADBC)}
.mt-sub{min-height:52px;font-size:16px;margin-top:4px}
.mt-sub.go{box-shadow:0 0 0 4px rgba(47,111,237,.25)}
/* modal */
.mm-modal{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:16px;background:rgba(12,16,28,.4);backdrop-filter:blur(3px)}
.mm-mc{background:var(--sur2);color:var(--i9,#12172B);border-radius:22px;padding:24px;max-width:520px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.3);max-height:calc(100% - 20px);overflow:auto}
.mm-mc h2{margin:0 0 6px;font-size:clamp(22px,3vw,28px);line-height:1.1;letter-spacing:-.02em}
.mm-mc p{margin:0 0 16px;color:var(--i7,#31384F);font-size:15px;line-height:1.5}
.mm-row{display:flex;gap:10px;flex-wrap:wrap}.mm-row .mm-btn{flex:1}
.mm-load{position:absolute;inset:0;display:grid;place-items:center;z-index:30;background:var(--bg,#F6F8FC);color:var(--i7,#31384F);font-size:14.5px;font-weight:600}
.mm-load>div{display:grid;gap:12px;justify-items:center;width:min(280px,80%);text-align:center}
.mm-load i{display:block;width:100%;height:6px;border-radius:3px;background:var(--line,#E5E9F2);overflow:hidden}
.mm-load i::after{content:"";display:block;height:100%;width:var(--p,8%);background:var(--mb);transition:width .3s}
/* ---------- 3) 3D TUSHUNTIRISH ---------- */
.mx{flex:1;position:relative;overflow:hidden;background:linear-gradient(#D9EAF3,#EEF2EA 70%)}
body.dark .mx{background:linear-gradient(#17223A,#0F1420 70%)}
.mx-gl{position:absolute;inset:0}.mx-gl canvas{display:block;width:100%!important;height:100%!important;touch-action:none}
.mx-anc{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.mx-a{position:absolute;left:0;top:0;will-change:transform;visibility:hidden}
.mx-a>*{position:absolute;transform:translate(-50%,-100%)}
.mx-tag{bottom:8px;white-space:nowrap;background:rgba(18,23,43,.88);color:#fff;font-size:14.5px;font-weight:700;padding:7px 14px 7px 11px;border-radius:99px;display:flex;align-items:center;gap:7px;opacity:0;scale:.6;transition:opacity .35s,scale .35s}
.mx-tag::before{content:"";width:9px;height:9px;border-radius:50%;background:#7FA8FF}
.mx-tag.here::before{background:var(--mam)}.mx-tag.warn{background:var(--mbad)}.mx-tag.warn::before{background:#fff}
.mx-a.on>.mx-tag{opacity:1;scale:1}
.mx-pin{width:56px;height:66px;opacity:0;scale:0;transform-origin:50% 100%;transition:opacity .3s,scale .45s cubic-bezier(.3,1.6,.5,1)}
.mx-a.on>.mx-pin{opacity:1;scale:1}
.mx-pin b{position:absolute;left:0;top:0;width:56px;height:56px;border-radius:50%;background:#fff;border:3.5px solid #12172B;display:grid;place-items:center;font-size:25px;font-weight:800;color:#12172B;box-shadow:0 8px 18px rgba(18,23,43,.28);transition:background .25s,color .25s,border-color .25s,opacity .25s}
.mx-pin::after{content:"";position:absolute;left:22px;top:53px;border:6px solid transparent;border-top:12px solid #12172B}
.mx-pin i{position:absolute;left:36px;top:-14px;font-style:normal;font-size:13px;font-weight:800;background:#12172B;color:#fff;border-radius:99px;padding:3px 9px;white-space:nowrap;display:none}
.mx-pin.has i{display:block}
.mx-pin.dim b{opacity:.55}
.mx-pin.pulse b{animation:mxRing 1s ease-out infinite;border-color:var(--mam)}
@keyframes mxRing{0%{box-shadow:0 0 0 0 rgba(224,164,41,.8)}100%{box-shadow:0 0 0 28px rgba(224,164,41,0)}}
.mx-pin.you b{background:var(--mb);border-color:var(--mb);color:#fff}
.mx-pin.ok b{background:var(--mok);border-color:var(--mok);color:#fff}
.mx-pin.bad b{background:var(--mbad);border-color:var(--mbad);color:#fff;text-decoration:line-through}
.mx-pin.x b{background:#8C95A6;border-color:#8C95A6;color:#fff;text-decoration:line-through}
.mx-pin.big{scale:1.18}
.mx-comp{position:absolute;right:14px;top:72px;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.94);box-shadow:0 4px 14px rgba(18,23,43,.15);display:grid;place-items:center;transition:box-shadow .3s}
.mx-comp.flash{box-shadow:0 0 0 6px var(--mam)}.mx-comp svg{width:58px;height:58px}
.mx-qs{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;justify-content:center;padding:12px 12px 0;flex-wrap:wrap}
.mx-qs button{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 13px 0 8px;border-radius:99px;border:2px solid transparent;background:rgba(255,255,255,.95);box-shadow:0 4px 14px rgba(18,23,43,.12);font-size:14px;font-weight:800;cursor:pointer;color:#12172B}
.mx-qs button i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;color:#fff;font-size:13px;background:var(--mbad)}
.mx-qs button.ok i{background:var(--mok)}
.mx-qs button[aria-current=true]{border-color:var(--mb)}
.mx-tool{position:absolute;left:14px;top:72px;display:flex;flex-direction:column;gap:8px}
.mx-tool button{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 13px;border-radius:12px;border:0;background:rgba(18,23,43,.86);color:#fff;font-size:13.5px;font-weight:700;cursor:pointer}
.mx-card{position:absolute;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(820px,calc(100% - 20px));background:var(--sur2);color:var(--i9,#12172B);border-radius:22px;box-shadow:0 18px 50px rgba(18,23,43,.25);padding:16px 18px;max-height:56%;overflow:auto}
.mx-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.mx-n{width:44px;height:44px;border-radius:14px;background:var(--mb);color:#fff;display:grid;place-items:center;font-size:18px;font-weight:800;flex:none}
.mx-t{flex:1;line-height:1.2}.mx-t b{display:block;font-size:19px;font-weight:800;letter-spacing:-.01em}.mx-t small{font-size:13px;color:var(--i5,#6B7488);font-weight:600}
.mx-res{display:flex;gap:6px;flex-wrap:wrap}
.mx-res span{font-size:13px;font-weight:700;padding:6px 10px;border-radius:10px;background:var(--bg,#F6F8FC)}
.mx-res span b{font-size:15px}
.mx-res .ok{background:var(--ok-bg,#E7F8EF);color:var(--mok)}.mx-res .bad{background:var(--bad-bg,#FCEAEB);color:var(--mbad)}
.mx-cap{font-size:clamp(17px,2vw,21px);line-height:1.5;font-weight:600;margin:12px 0 4px;min-height:3em}
.mx-cap span{color:var(--i3,#A6ADBC);border-radius:5px}.mx-cap span.p{color:var(--i9,#12172B)}.mx-cap span.n{color:#fff;background:var(--mb);box-shadow:0 0 0 3px var(--mb)}
.mx-cap mark{background:rgba(224,164,41,.22);color:inherit;border-radius:4px}
.mx-uz{font-size:14px;color:var(--i5,#6B7488);min-height:1.4em}
.mx-why{margin-top:10px;padding:12px 14px;border-radius:14px;background:var(--msoft);border-left:5px solid var(--mb);font-size:14.5px;line-height:1.5;opacity:0;max-height:0;overflow:hidden;transition:opacity .35s,max-height .35s,padding .35s;padding-top:0;padding-bottom:0}
.mx-why.on{opacity:1;max-height:260px;padding-top:12px;padding-bottom:12px}
.mx-why b{display:block;font-size:15.5px;margin-bottom:2px}
.mx-ctr{display:flex;gap:8px;align-items:center;margin-top:12px}
.mx-ctr button{min-height:46px;min-width:46px;border-radius:13px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur2);display:grid;place-items:center;font-size:14px;font-weight:700;cursor:pointer;padding:0 12px}
.mx-ctr .pl{background:var(--mb);border-color:var(--mb);color:#fff}
.mx-ctr .nx{margin-left:auto;display:flex;gap:6px;background:var(--i9,#12172B);border-color:var(--i9,#12172B);color:var(--sur2)}
.mx-ctr button[aria-pressed=true]{background:var(--msoft);border-color:var(--mb);color:var(--mb)}
.mx-min{flex:none;width:40px;height:40px;border-radius:12px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur2);font-size:18px;cursor:pointer;color:var(--i9,#12172B)}
.mx-card.min .mx-cap,.mx-card.min .mx-uz,.mx-card.min .mx-why{display:none}
.mx-card.min .mx-min{transform:rotate(180deg)}
.mx-prog{height:4px;border-radius:2px;background:var(--line,#E5E9F2);margin-top:12px;overflow:hidden}.mx-prog i{display:block;height:100%;width:var(--p,0%);background:var(--mb)}
@media(max-width:600px){.mx-card{padding:12px 14px;border-radius:18px;max-height:50%;width:calc(100% - 12px);bottom:calc(6px + env(safe-area-inset-bottom,0px))}.mx-h{gap:8px}.mx-n{width:38px;height:38px;font-size:16px;border-radius:12px}.mx-t b{font-size:16.5px}.mx-t small{display:none}.mx-res{width:100%}.mx-res span{font-size:12.5px;padding:5px 9px}.mx-cap{font-size:16px;margin-top:8px;min-height:0}.mx-uz{font-size:13px}.mx-why{font-size:13.5px;margin-top:8px}.mx-why.on{padding-top:9px;padding-bottom:9px}.mx-ctr{margin-top:10px;gap:6px}.mx-ctr button{min-height:44px;min-width:44px;padding:0 10px}.mx-qs{gap:5px;padding:8px 6px 0;flex-wrap:nowrap}.mx-qs button{padding:0 8px 0 5px;font-size:13px;min-height:40px;gap:5px}.mx-qs button i{width:24px;height:24px;font-size:12px}.mx-qs button span{display:none}.mx-tool{top:58px;left:8px}.mx-tool button{padding:0 12px;font-size:0;gap:0}.mx-comp{top:58px;right:8px;width:46px;height:46px}.mx-comp svg{width:46px;height:46px}.mx-pin{scale:.8}.mx-a.on>.mx-pin{scale:.82}.mx-tag{font-size:13px}}
.mm-tx{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.mm-tx li{padding:8px 10px;border-radius:12px;background:var(--bg,#F6F8FC);font-size:14.5px;line-height:1.45;cursor:pointer}
.mm-tx li small{display:block;color:var(--i5,#6B7488);font-size:13px;margin-top:2px}
.mm-tx li.k{background:rgba(224,164,41,.14)}
.mm-tx li em{font-style:normal;font-size:11.5px;font-weight:800;background:var(--mb);color:#fff;border-radius:6px;padding:1px 6px;margin-right:6px}

/* v7: doim ko'rinib turadigan boshlash paneli */
.mm-bar{flex:none;background:var(--sur2);border-top:1px solid var(--line,#E5E9F2);padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px))}
.mm-bar .in{max-width:944px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 10px;align-items:center}
.mm-bar .md{grid-column:1/-1;font-size:13px;line-height:1.4;color:var(--i5,#6B7488);margin:0}
.mm-bar .mm-modes{display:flex;gap:4px;background:var(--bg,#F6F8FC);border:1px solid var(--line,#E5E9F2);border-radius:14px;padding:3px}
.mm-bar .mm-mode{flex:1;border:0;background:transparent;border-radius:11px;min-height:44px;padding:0 6px;text-align:center;font-size:14.5px;font-weight:700;color:var(--i5,#6B7488)}
.mm-bar .mm-mode[aria-pressed=true]{background:var(--mb);color:#fff}
.mm-bar .mm-start{margin:0;min-height:52px;font-size:16px}
@media(min-width:761px){.mm-bar .in{grid-template-columns:minmax(0,1fr) 230px 200px}.mm-bar .md{grid-column:auto}}
@media(max-height:480px){.mm-bar .md{display:none}.mm-bar .in{grid-template-columns:1fr 1fr}.mm-bar{padding-top:6px}}
@media(max-width:760px){.mm-hero{background:transparent!important;border:0!important;border-radius:0!important;padding:0 2px!important}.mm-hero .mm-art{display:none}.mm-hero h1{font-size:25px;margin:0 0 6px}}
.mm-hero h1{margin-top:0}

.mm-guide{background:var(--msoft);color:var(--i9,#12172B)!important;gap:14px;padding:12px 16px}
.mm-guide .gi{width:56px;height:56px;border-radius:16px;overflow:hidden}.mm-guide .gi svg{width:46px;height:46px}
.mm-guide b{font-size:17px}.mm-guide small{opacity:1;color:var(--i7,#31384F)}
@media(max-width:600px){.mm-tests{grid-template-columns:1fr 1fr;gap:10px}.mm-test b{font-size:14.5px;line-height:1.25}.mm-test .tx{padding:9px 10px 0}.mm-test .bs{padding:3px 10px 10px;margin-top:auto!important}.mm-test small{font-size:12.5px;line-height:1.35}}

.mm-bar .mm-modes{background:color-mix(in srgb,var(--line,#E5E9F2) 70%,transparent);border-color:transparent}
.mm-bar .mm-mode[aria-pressed=true]{background:var(--sur2);color:var(--i9,#12172B);box-shadow:0 1px 3px rgba(18,23,43,.16)}
body.dark .mm-bar .mm-mode[aria-pressed=true]{background:#39425A}
.mm-hero{display:block;background:transparent;border:0;border-radius:0;padding:0 2px}
.mm-hero h1{font-size:clamp(25px,3vw,30px);margin:0 0 6px}
body.dark .mm-test .tn{color:#A9C2FF}
`;
function css(){ const old=document.getElementById('mmCss'); if(old&&old.dataset.v==='7') return; if(old) old.remove(); const s=document.createElement('style'); s.id='mmCss'; s.dataset.v='7'; s.textContent=CSS; document.head.appendChild(s); }

/* =====================================================================
   SAQLASH — eng yaxshi natija; XP har rejimda kuniga bir marta
   ===================================================================== */
function store(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function record(id,mode,score,total){
  const d=store(); const r=d[id]||(d[id]={});
  const day=new Date().toLocaleDateString('en-CA');
  r.best=Math.max(r.best||0,score); r.last={mode,score,total,at:Date.now()};
  r.modes=r.modes||{}; r.modes[mode]=Math.max(r.modes[mode]||0,score);
  let xp=0; const k='xp_'+mode;
  if(r[k]!==day&&score>0){ xp=score*(mode==='exam'?6:4); r[k]=day; }
  try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){}
  if(xp){ try{ if(typeof addXP==='function') addXP(xp); }catch(e){} }
  return xp;
}

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,index:null,sel:null,mode:'practice',view:null,cache:{}};
async function open(o){
  o=o||{}; css();
  if(S.el) close(true);
  const el=document.createElement('div'); el.className='mmz'; el.id='mmz'; document.body.appendChild(el); S.el=el;
  if(o.mode&&MODES[o.mode]) S.mode=o.mode;
  try{ if(location.hash!=='#mlmap') history.pushState({wdmm:1},'','#mlmap'); }catch(e){}
  window.addEventListener('popstate',onPop);
  if(o.go==='guide') openGuide(); else lobby(o.id);
}
function onPop(){ if(location.hash==='#mlmap') return; close(true); }
function kill(){ if(S.view){ S.view.destroy(); S.view=null; } }
function close(fromPop){
  window.removeEventListener('popstate',onPop); kill(); if(window.WDMLGuide){ WDMLGuide.stop(); const sh=document.querySelector('.mg-sheet'); if(sh) sh.remove(); }
  for(const k in S.cache){ const T=S.cache[k]; if(T._src) try{ URL.revokeObjectURL(T._src); }catch(e){} } S.cache={};
  if(S.el){ S.el.remove(); S.el=null; }
  if(!fromPop){ try{ if(location.hash==='#mlmap') history.back(); }catch(e){} }
}
function top(title,sub,right){ return `<div class="mm-top"><button class="mm-ib" data-back aria-label="Orqaga">${I.back}</button><div class="mm-tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div>${right||''}</div>`; }

/* =====================================================================
   UMUMIY XARITA GEOMETRIYASI — content/ml-map/README.md dagi format
   areas (water, grass, field, garden, woods, sand, hill, paved, car, tents)
   water (chiziqli daryo/kanal), roads (road, path, dashed, pier, rail),
   bridges, walls (qal'a devori), buildings, icons, trees, labels, slots
   ===================================================================== */
const lets=M=>Object.keys(M.slots).sort();
function ell(cx,cy,rx,ry,n){ n=n||48; const o=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; o.push([+(cx+Math.cos(a)*rx).toFixed(1),+(cy+Math.sin(a)*ry).toFixed(1)]); } return o; }
function apoly(a){ if(a.poly) return a.poly; if(a.rect){ const[x,y,w,h]=a.rect; return[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]; } if(a.circle){ const[cx,cy,r]=a.circle; return ell(cx,cy,r,r); } if(a.ellipse){ const[cx,cy,rx,ry]=a.ellipse; return ell(cx,cy,rx,ry); } return []; }
function bbox(p){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; p.forEach(([x,y])=>{ x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); }); return [x0,y0,x1,y1]; }
function inPoly(x,y,p){ let c=false; for(let i=0,j=p.length-1;i<p.length;j=i++){ const[xi,yi]=p[i],[xj,yj]=p[j]; if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi)) c=!c; } return c; }
/* Catmull-Rom → kubik Bezier (silliq) yoki to'g'ri chiziqlar */
function pathD(p,smooth,closed){
  if(!p||!p.length) return '';
  if(!smooth||p.length<3){ return 'M'+p.map(q=>q.join(' ')).join(' L')+(closed?'Z':''); }
  const P=closed?[p[p.length-1],...p,p[0],p[1]]:[p[0],...p,p[p.length-1]];
  let d=`M${P[1][0]} ${P[1][1]}`;
  for(let i=1;i<P.length-2;i++){ const[a,b,c,e]=[P[i-1],P[i],P[i+1],P[i+2]];
    d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)}, ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)}, ${c[0]} ${c[1]}`; }
  return d+(closed?'Z':'');
}
/* uylar o'lchami (eni × chuqurligi) — harf turi 2D da oshkor qilinmaydi */
const FOOT={play:[88,56],shed:[64,42],cafe:[74,46],office:[74,46],wc:[54,38],hall:[82,50],boat:[60,34],hide:[44,28],kiosk:[40,30],shop:[60,40],house:[56,40],tower:[44,44],hut:[46,32],gallery:[84,52],tent:[40,32],stall:[40,28]};
const OPEN={statue:1,garden:1,gate:1,spot:1};
/* ---------- 2D xarita: kartografik illyustratsiya uslubi ----------
   Hammasi oddiy SVG shakllar (filtrsiz): telefonda ham surish/kattalashtirish silliq.
   Soyalar — siljitilgan yarim shaffof nusxalar; tom — 4 tekislikli (hip) yoki 2 tekislikli (gable). */
let M2N=0;
const hx=h=>{ h=h.replace('#',''); return [0,2,4].map(i=>parseInt(h.substr(i,2),16)); };
const shade=(h,f)=>{ const c=hx(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f))); return '#'+c.map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join(''); };
const rnd=n=>{ const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const F1=v=>+(+v).toFixed(1);
const ROOF_N=['#C98D6E','#8D9DB0','#B7A383','#9DB089','#C4A36E'];
const ROOF_SLOT='#E4DED2';
const LAND={park:'#E3ECD3',town:'#EEEAE1'};
/* tom: markazi (x,y), eni w, chuqurligi d, rangi c, turi 'hip'|'gable' */
function roof(x,y,w,d,c,kind,rot,uid){
  const x0=F1(x-w/2), y0=F1(y-d/2), x1=F1(x+w/2), y1=F1(y+d/2), cx=F1(x), cy=F1(y);
  const L=shade(c,.34), Ls=shade(c,.14), Dm=shade(c,-.07), D=shade(c,-.17), O=shade(c,-.5);
  const tr=rot?` transform="rotate(${rot} ${x} ${y})"`:'';
  let s=`<g${tr}><rect x="${F1(x0+3)}" y="${F1(y0+4.5)}" width="${F1(w)}" height="${F1(d)}" rx="2" fill="#2E3A28" opacity=".17"/>`;
  if(kind==='gable'){ // tizma uzun o'q bo'ylab
    if(w>=d) s+=`<path d="M${x0} ${y0}H${x1}V${cy}H${x0}Z" fill="${L}"/><path d="M${x0} ${cy}H${x1}V${y1}H${x0}Z" fill="${D}"/><path d="M${x0} ${cy}H${x1}" stroke="${O}" stroke-width="1.1" opacity=".55"/>`;
    else s+=`<path d="M${x0} ${y0}H${cx}V${y1}H${x0}Z" fill="${Ls}"/><path d="M${cx} ${y0}H${x1}V${y1}H${cx}Z" fill="${Dm}"/><path d="M${cx} ${y0}V${y1}" stroke="${O}" stroke-width="1.1" opacity=".55"/>`;
  } else {
    const r=Math.min(w,d)/2;
    if(w>=d){ const a=F1(x0+r), b=F1(x1-r);
      s+=`<path d="M${x0} ${y0}H${x1}L${b} ${cy}H${a}Z" fill="${L}"/><path d="M${x0} ${y1}H${x1}L${b} ${cy}H${a}Z" fill="${D}"/><path d="M${x0} ${y0}L${a} ${cy}L${x0} ${y1}Z" fill="${Ls}"/><path d="M${x1} ${y0}L${b} ${cy}L${x1} ${y1}Z" fill="${Dm}"/>`;
      s+=`<path d="M${x0} ${y0}L${a} ${cy}L${x0} ${y1}M${x1} ${y0}L${b} ${cy}L${x1} ${y1}M${a} ${cy}H${b}" fill="none" stroke="${O}" stroke-width="1" opacity=".45"/>`;
    } else { const a=F1(y0+r), b=F1(y1-r);
      s+=`<path d="M${x0} ${y0}H${x1}L${cx} ${a}Z" fill="${L}"/><path d="M${x0} ${y1}H${x1}L${cx} ${b}Z" fill="${D}"/><path d="M${x0} ${y0}L${cx} ${a}V${b}L${x0} ${y1}Z" fill="${Ls}"/><path d="M${x1} ${y0}L${cx} ${a}V${b}L${x1} ${y1}Z" fill="${Dm}"/>`;
      s+=`<path d="M${x0} ${y0}L${cx} ${a}L${x1} ${y0}M${x0} ${y1}L${cx} ${b}L${x1} ${y1}M${cx} ${a}V${b}" fill="none" stroke="${O}" stroke-width="1" opacity=".45"/>`;
    }
  }
  return s+`<rect x="${x0}" y="${y0}" width="${F1(w)}" height="${F1(d)}" rx="1.5" fill="none" stroke="${O}" stroke-width="1.5"/></g>`;
}
function roundRoof(x,y,r,c,uid){
  const O=shade(c,-.52); let s=`<circle cx="${x+3}" cy="${y+4.5}" r="${r}" fill="#2E3A28" opacity=".17"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${uid}cone)"/>`;
  s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".55"/>`;
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; s+=`<path d="M${x} ${y}L${F1(x+Math.cos(a)*r)} ${F1(y+Math.sin(a)*r)}" stroke="${O}" stroke-width=".8" opacity=".22"/>`; }
  return s+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="3" fill="${shade(c,-.3)}"/>`;
}
function tree2(x,y,sz,v,uid){
  const k=v===3?3:v%3, r=11*sz, g=`url(#${uid}t${k})`, o=['#5E8C48','#4F8146','#6C9152','#3F6B3E'][k];
  return `<ellipse cx="${F1(x+r*.38)}" cy="${F1(y+r*.5)}" rx="${F1(r*1.02)}" ry="${F1(r*.86)}" fill="#2E4A24" opacity=".2"/>`+
    `<circle cx="${F1(x-r*.34)}" cy="${F1(y+r*.16)}" r="${F1(r*.72)}" fill="${g}" stroke="${o}" stroke-width=".9" stroke-opacity=".55"/>`+
    `<circle cx="${F1(x+r*.36)}" cy="${F1(y+r*.12)}" r="${F1(r*.7)}" fill="${g}" stroke="${o}" stroke-width=".9" stroke-opacity=".55"/>`+
    `<circle cx="${F1(x)}" cy="${F1(y-r*.28)}" r="${F1(r*.78)}" fill="${g}" stroke="${o}" stroke-width=".9" stroke-opacity=".55"/>`+
    `<circle cx="${F1(x-r*.22)}" cy="${F1(y-r*.46)}" r="${F1(r*.26)}" fill="#fff" opacity=".22"/>`;
}
function conifer(x,y,sz,uid){
  const r=10*sz; let p=''; for(let i=0;i<10;i++){ const a=i/10*Math.PI*2-Math.PI/2, rr=i%2?r*.62:r; p+=(i?'L':'M')+F1(x+Math.cos(a)*rr)+' '+F1(y+Math.sin(a)*rr); }
  return `<ellipse cx="${F1(x+r*.4)}" cy="${F1(y+r*.5)}" rx="${F1(r)}" ry="${F1(r*.8)}" fill="#2E4A24" opacity=".2"/><path d="${p}Z" fill="url(#${uid}t3)" stroke="#3F6B3E" stroke-width=".9" stroke-linejoin="round"/><path d="M${x} ${F1(y-r*.6)}V${F1(y+r*.6)}M${F1(x-r*.6)} ${y}H${F1(x+r*.6)}" stroke="#355E35" stroke-width=".8" opacity=".5"/>`;
}
function map2d(M,{lobby=false}={}){
  const uid='m2'+(++M2N)+'_', P=20, W=M.w, H=M.h, town=M.style==='town', land=town?LAND.town:LAND.park;
  const halo=land;
  let d=`<defs>
<clipPath id="${uid}clip"><rect x="0" y="0" width="${W}" height="${H}" rx="12"/></clipPath>
<pattern id="${uid}grass" width="46" height="40" patternUnits="userSpaceOnUse"><path d="M6 9l1.5-4 1.2 4M27 24l1.4-4 1.3 4M38 6l1.2-3.4 1.1 3.4M14 33l1.3-3.6 1.2 3.6" stroke="#CCDCB8" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="20" cy="13" r=".9" fill="#CDDDBA"/><circle cx="40" cy="31" r=".9" fill="#CDDDBA"/></pattern>
<pattern id="${uid}town" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r=".8" fill="#DDD7CA"/><circle cx="17" cy="18" r=".8" fill="#DDD7CA"/></pattern>
<pattern id="${uid}pave" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#EDE8DE"/><path d="M0 0H16M0 5H16M4 0V5M12 5V10" stroke="#DCD5C7" stroke-width=".9"/></pattern>
<pattern id="${uid}crop" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><rect width="10" height="10" fill="#EFE6C0"/><path d="M0 2.5H10" stroke="#DED19E" stroke-width="2.2"/><path d="M0 7.5H10" stroke="#E7DCAF" stroke-width="1"/></pattern>
<pattern id="${uid}sand" width="18" height="16" patternUnits="userSpaceOnUse"><rect width="18" height="16" fill="#F3E6C2"/><circle cx="4" cy="4" r=".9" fill="#DCC793"/><circle cx="13" cy="11" r=".8" fill="#E2CF9E"/><circle cx="9" cy="2" r=".6" fill="#E6D6AA"/></pattern>
<pattern id="${uid}marsh" width="30" height="26" patternUnits="userSpaceOnUse"><rect width="30" height="26" fill="#DCE9D5"/><path d="M4 9l1.5-5M7 9l.3-6M10 9l-1-5M18 22l1.5-5M21 22l.3-6M24 22l-1-5" stroke="#9DBFA2" stroke-width="1" stroke-linecap="round"/><path d="M2 10H12M16 23H26" stroke="#A8C9D6" stroke-width="1.2" stroke-linecap="round"/></pattern>
<pattern id="${uid}tentg" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#E8EBD5"/><circle cx="3" cy="3" r=".8" fill="#D2D8B6"/></pattern>
<linearGradient id="${uid}wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3EB"/><stop offset="1" stop-color="#8EC2E2"/></linearGradient>
<radialGradient id="${uid}hill" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#F1EBD8"/><stop offset="1" stop-color="#D9CEAE"/></radialGradient>
<radialGradient id="${uid}cone" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
<radialGradient id="${uid}t0" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#C4E0A5"/><stop offset="1" stop-color="#7FAF5F"/></radialGradient>
<radialGradient id="${uid}t1" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#B5D99A"/><stop offset="1" stop-color="#6CA25A"/></radialGradient>
<radialGradient id="${uid}t2" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#D0E4A6"/><stop offset="1" stop-color="#8DB067"/></radialGradient>
<radialGradient id="${uid}t3" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#9CC48C"/><stop offset="1" stop-color="#4F8A55"/></radialGradient>
<radialGradient id="${uid}fw" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#DDF0FA"/><stop offset="1" stop-color="#8EC2E2"/></radialGradient>
<radialGradient id="${uid}beam" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE38A" stop-opacity=".85"/><stop offset="1" stop-color="#FFE38A" stop-opacity="0"/></radialGradient>
</defs>`;
  let s=`<svg class="mt-svg" viewBox="${-P} ${-P} ${W+2*P} ${H+2*P}" role="img" aria-label="${esc(M.title||'Xarita')}, harflar bilan" preserveAspectRatio="xMidYMid meet" style="stroke:none">${d}<g class="vp">`;
  s+=`<rect x="${-P}" y="${-P}" width="${W+2*P}" height="${H+2*P}" fill="#F8F5EE"/>`;
  s+=`<rect x="-7" y="-7" width="${W+14}" height="${H+14}" rx="17" fill="#FFFDF8" stroke="#D6CEB9" stroke-width="1.4"/>`;
  s+=`<g clip-path="url(#${uid}clip)">`;
  s+=`<rect width="${W}" height="${H}" fill="${land}"/><rect width="${W}" height="${H}" fill="url(#${uid}${town?'town':'grass'})"/>`;
  // tabiiy rang dog'lari (bir xil emas, jonli ko'rinsin)
  for(let i=0;i<7;i++){ s+=`<ellipse cx="${F1(rnd(i+3)*W)}" cy="${F1(rnd(i+11)*H)}" rx="${F1(80+rnd(i+5)*120)}" ry="${F1(50+rnd(i+7)*70)}" fill="${town?'#F6F3EC':'#EAF2DC'}" opacity=".55"/>`; }

  const ord=['field','grass','garden','woods','sand','marsh','hill','paved','car','tents','water'];
  const areas=(M.areas||[]).slice().sort((a,b)=>ord.indexOf(a.kind)-ord.indexOf(b.kind));
  let wc=0;
  areas.forEach((a,ai)=>{ const p=apoly(a), sm=a.smooth||!!(a.circle||a.ellipse), D=pathD(p,sm,true), [x0,y0,x1,y1]=bbox(p), k=a.kind;
    if(k==='water'){ const id=uid+'wc'+(wc++);
      s+=`<clipPath id="${id}"><path d="${D}"/></clipPath>`;
      s+=`<path d="${D}" fill="none" stroke="${town?'#CFC6AE':'#C9D7AE'}" stroke-width="9" stroke-linejoin="round"/>`;
      s+=`<path d="${D}" fill="url(#${uid}wat)"/>`;
      s+=`<g clip-path="url(#${id})"><path d="${D}" fill="none" stroke="#D3EAF6" stroke-width="12" opacity=".75"/><path d="${D}" fill="none" stroke="#BEDFF0" stroke-width="26" opacity=".45"/>`;
      if(!a.still) for(let i=0;i<Math.max(3,((x1-x0)*(y1-y0))/9000);i++){ const rx=x0+rnd(i*3+ai)*(x1-x0), ry=y0+rnd(i*5+ai+1)*(y1-y0); s+=`<path d="M${F1(rx)} ${F1(ry)}q5 -3 10 0t10 0" fill="none" stroke="#E4F3FB" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>`; }
      s+=`</g><path d="${D}" fill="none" stroke="${a.edge&&a.still?'#8E887A':'#6FA6C8'}" stroke-width="${a.edge&&a.still?2.6:1.5}" stroke-linejoin="round"/>`;
      return; }
    if(k==='woods'){ s+=`<path d="${D}" fill="#CFE2BA" stroke="#A9C690" stroke-width="1.6"/>`;
      const pts=[]; let i=0; for(let y=y0+8;y<y1+4;y+=15) for(let x=x0+8+((Math.round(y)/15)%2)*8;x<x1+4;x+=16){ i++; const xx=x+(rnd(i)-.5)*7, yy=y+(rnd(i+99)-.5)*6; if(inPoly(xx,yy,p)) pts.push([xx,yy,i]); }
      pts.forEach(([x,y,i])=>{ s+= tree2(x,y,.8+rnd(i+3)*.4,rnd(i+7)<.35?3:i,uid); });
      return; }
    if(k==='hill'){ const cx=(x0+x1)/2, cy=(y0+y1)/2, rx=(x1-x0)/2, ry=(y1-y0)/2;
      s+=`<path d="${D}" fill="url(#${uid}hill)" stroke="#BDB08C" stroke-width="1.4"/>`;
      [.78,.56,.34].forEach((f,j)=>{ s+=`<ellipse cx="${F1(cx-rx*(1-f)*.12)}" cy="${F1(cy-ry*(1-f)*.16)}" rx="${F1(rx*f)}" ry="${F1(ry*f)}" fill="${shade('#EFE8D2',.15*(j+1))}" stroke="#C6B994" stroke-width="1.1"/>`; });
      // tog' soyasi (janubi-sharq tomoni)
      s+=`<path d="M${F1(cx+rx*.9)} ${F1(cy+ry*.2)}A${F1(rx)} ${F1(ry)} 0 0 1 ${F1(cx-rx*.2)} ${F1(cy+ry*.96)}" fill="none" stroke="#B4A47C" stroke-width="5" opacity=".35" stroke-linecap="round"/>`;
      s+=`<path d="M${F1(cx-rx*.12-5)} ${F1(cy-ry*.18+4)}l5 -8l5 8z" fill="#8E8470"/>`;
      return; }
    if(k==='field'){ s+=`<path d="${D}" fill="url(#${uid}crop)"/><path d="${D}" fill="none" stroke="#9FBE84" stroke-width="4" stroke-linejoin="round" stroke-dasharray="1 5.5" stroke-linecap="round"/><path d="${D}" fill="none" stroke="#B9CE9E" stroke-width="1.2"/>`; return; }
    if(k==='garden'){ s+=`<path d="${D}" fill="#DCEBC8"/><path d="${D}" fill="none" stroke="#86AE6C" stroke-width="5" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#A7C98D" stroke-width="2" stroke-linejoin="round"/>`;
      const fc=['#E79AAE','#F0C65A','#B79BE0','#F2A36B']; let i=0;
      for(let y=y0+22;y<y1-14;y+=36) for(let x=x0+24;x<x1-18;x+=40){ i++; if(!inPoly(x,y,p)) continue; s+=`<ellipse cx="${x}" cy="${y}" rx="13" ry="8" fill="#B8D59C" stroke="#8DB474" stroke-width="1"/>`; for(let j=0;j<5;j++) s+=`<circle cx="${F1(x-8+j*4)}" cy="${F1(y+(j%2?2:-2))}" r="1.9" fill="${fc[(i+j)%4]}"/>`; }
      return; }
    if(k==='sand'){ s+=`<path d="${D}" fill="url(#${uid}sand)" stroke="#DDC995" stroke-width="1.4"/>`; return; }
    if(k==='marsh'){ s+=`<path d="${D}" fill="url(#${uid}marsh)" stroke="#9DBBA4" stroke-width="1.4" stroke-dasharray="4 3"/>`;
      for(let i=0;i<4;i++){ const ex=x0+(x1-x0)*(.2+rnd(i+40)*.6), ey=y0+(y1-y0)*(.2+rnd(i+50)*.6); if(inPoly(ex,ey,p)) s+=`<ellipse cx="${F1(ex)}" cy="${F1(ey)}" rx="${F1(10+rnd(i)*8)}" ry="${F1(5+rnd(i+1)*3)}" fill="#B7D9E8" stroke="#8EC2E2" stroke-width=".8"/>`; }
      return; }
    if(k==='paved'){ s+=`<path d="${D}" fill="url(#${uid}pave)" stroke="#C9C1B0" stroke-width="1.6"/>`; return; }
    if(k==='car'){ s+=`<path d="${D}" fill="#D3D5D8" stroke="#A9ADB3" stroke-width="2"/><path d="${D}" fill="none" stroke="#E3E5E8" stroke-width="1" transform="translate(0 0)"/>`;
      const bw=15, dep=Math.min(22,(y1-y0)/3.2);
      for(let x=x0+6;x<=x1-6;x+=bw){ s+=`<path d="M${F1(x)} ${F1(y0+3)}v${F1(dep)}M${F1(x)} ${F1(y1-3)}v${F1(-dep)}" stroke="#FFFFFF" stroke-width="1.4"/>`; }
      s+=`<path d="M${F1(x0+6)} ${F1((y0+y1)/2)}H${F1(x1-6)}" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="6 5"/>`;
      // bir nechta mashina
      for(let i=0;i<6;i++){ const n=Math.floor(rnd(i+ai*7)*Math.floor((x1-x0-12)/bw)); const top=rnd(i+20)<.5; const cx=x0+6+n*bw+bw/2, cy=top?y0+3+dep/2:y1-3-dep/2; s+=`<rect x="${F1(cx-5)}" y="${F1(cy-dep*.36)}" width="10" height="${F1(dep*.72)}" rx="2.6" fill="${['#E86A5B','#4C7FD9','#F2F2F2','#5B6472','#E3B341'][i%5]}" stroke="#4A5160" stroke-width=".7"/><rect x="${F1(cx-3.6)}" y="${F1(cy-dep*.12)}" width="7.2" height="${F1(dep*.22)}" rx="1" fill="#2B3140" opacity=".45"/>`; }
      const px=x1-16, py=y0+16; s+=`<rect x="${px-11}" y="${py-11}" width="22" height="22" rx="5" fill="#2F6FED" stroke="#fff" stroke-width="1.6"/><text x="${px}" y="${py+1}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#fff">P</text>`;
      return; }
    if(k==='tents'){ s+=`<path d="${D}" fill="url(#${uid}tentg)" stroke="#BFC59E" stroke-width="1.4" stroke-dasharray="5 4"/>`;
      const tc=['#E9874F','#3FA6A0','#E6B83E','#6C8BD8','#D9665E']; let i=0;
      for(let y=y0+24;y<y1-8;y+=30) for(let x=x0+20;x<x1-10;x+=32){ i++; if(!inPoly(x,y,p)) continue; const c=tc[(i+ai)%5];
        s+=`<path d="M${x-10+3} ${y+9+3}L${x+3} ${y-10+3}L${x+10+3} ${y+9+3}Z" fill="#2E3A28" opacity=".16"/><path d="M${x-10} ${y+9}L${x} ${y-10}L${x} ${y+9}Z" fill="${shade(c,.2)}"/><path d="M${x} ${y-10}L${x+10} ${y+9}L${x} ${y+9}Z" fill="${shade(c,-.15)}"/><path d="M${x-10} ${y+9}L${x} ${y-10}L${x+10} ${y+9}Z" fill="none" stroke="${shade(c,-.45)}" stroke-width="1.1" stroke-linejoin="round"/><path d="M${x} ${y-10}V${y+9}" stroke="${shade(c,-.45)}" stroke-width=".9"/>`; }
      return; }
    // grass
    s+=`<path d="${D}" fill="#D6E7C2" stroke="#AFCB94" stroke-width="1.6"/><path d="${D}" fill="url(#${uid}grass)" opacity=".8"/>`;
  });
  // daryo / kanal / soy
  (M.water||[]).forEach(r=>{ const D=pathD(r.pts,r.smooth!==false,false), w=r.w, canal=r.kind==='canal';
    if(canal){ s+=`<path d="${D}" fill="none" stroke="#B5AE9C" stroke-width="${w+9}"/><path d="${D}" fill="none" stroke="#8E887A" stroke-width="${w+3}"/>`; }
    else s+=`<path d="${D}" fill="none" stroke="${town?'#CFC6AE':'#C2D4A4'}" stroke-width="${w+10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#6FA6C8" stroke-width="${w+3}" stroke-linecap="round" stroke-linejoin="round"/>`;
    s+=`<path d="${D}" fill="none" stroke="#9ACAE6" stroke-width="${w}" stroke-linecap="${canal?'butt':'round'}" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#B5DBEF" stroke-width="${F1(w*.62)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#C9E6F5" stroke-width="${F1(w*.28)}" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`;
    s+=`<path d="${D}" fill="none" stroke="#EAF6FC" stroke-width="1.5" stroke-dasharray="9 26" stroke-linecap="round" transform="translate(0 ${F1(-w*.18)})"/><path d="${D}" fill="none" stroke="#EAF6FC" stroke-width="1.3" stroke-dasharray="6 31" stroke-dashoffset="14" stroke-linecap="round" transform="translate(0 ${F1(w*.2)})"/>`;
  });
  // qal'a devori
  (M.walls||[]).forEach(wl=>{ const[cx,cy,r,w]=wl.ring;
    s+=`<circle cx="${cx}" cy="${cy}" r="${r-w/2}" fill="url(#${uid}pave)"/>`;
    s+=`<circle cx="${cx+3}" cy="${cy+5}" r="${r}" fill="none" stroke="#2E3A28" stroke-width="${w}" opacity=".18"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7C7466" stroke-width="${w+2}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#B3AA97" stroke-width="${w-3}"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${r+w/2-2.5}" fill="none" stroke="#8D8473" stroke-width="4" stroke-dasharray="5 4"/>`;
    s+=`<circle cx="${cx}" cy="${cy}" r="${r-1}" fill="none" stroke="#C8C0AE" stroke-width="1" stroke-dasharray="3 6"/>`; });
  // yo'llar: avval soya va chekka, keyin ustki qatlam (chorrahalar toza qo'shilsin)
  const RD=(M.roads||[]).map(r=>({r,D:pathD(r.pts,!!r.smooth,!!r.closed)}));
  const cap=r=>r.cap||'butt';
  if(town){ RD.forEach(({r,D})=>{ if(r.kind==='road') s+=`<path d="${D}" fill="none" stroke="#DCD5C6" stroke-width="${r.w+17}" stroke-linecap="${cap(r)}" stroke-linejoin="round"/>`; }); RD.forEach(({r,D})=>{ if(r.kind==='road') s+=`<path d="${D}" fill="none" stroke="#F3EFE6" stroke-width="${r.w+14}" stroke-linecap="${cap(r)}" stroke-linejoin="round"/>`; }); }
  RD.forEach(({r,D})=>{ if(r.kind==='rail'||r.kind==='pier') return;
    if(r.kind==='road') s+=`<path d="${D}" fill="none" stroke="#2E3A28" opacity=".1" stroke-width="${r.w+6}" stroke-linecap="${cap(r)}" stroke-linejoin="round" transform="translate(1.5 2.5)"/>`;
    const cas=r.kind==='road'?'#A9A291':r.kind==='path'?'#D2C29C':'#CDBF9C';
    s+=`<path d="${D}" fill="none" stroke="${cas}" stroke-width="${r.w+(r.kind==='road'?4:3)}" stroke-linecap="${cap(r)}" stroke-linejoin="round"/>`; });
  RD.forEach(({r,D})=>{ const c=cap(r);
    if(r.kind==='rail'){ s+=`<path d="${D}" fill="none" stroke="#B8AF9B" stroke-width="16" stroke-linecap="butt"/><path d="${D}" fill="none" stroke="#8B6E50" stroke-width="12" stroke-dasharray="2.6 5.4"/><path d="${D}" fill="none" stroke="#565C66" stroke-width="7"/><path d="${D}" fill="none" stroke="#B8AF9B" stroke-width="4.2"/>`; return; }
    if(r.kind==='pier'){ s+=`<path d="${D}" fill="none" stroke="#2E3A28" opacity=".16" stroke-width="${r.w+2}" stroke-linecap="butt" transform="translate(2 3.5)"/><path d="${D}" fill="none" stroke="#7A5A3A" stroke-width="${r.w+3}" stroke-linecap="butt"/><path d="${D}" fill="none" stroke="#D2AE7C" stroke-width="${r.w}" stroke-linecap="butt"/><path d="${D}" fill="none" stroke="#A9814F" stroke-width="${r.w}" stroke-dasharray="1.1 5"/>`; return; }
    if(r.kind==='road'){ s+=`<path d="${D}" fill="none" stroke="#FFFFFF" stroke-width="${r.w}" stroke-linecap="${c}" stroke-linejoin="round"/>`; if(r.w>=16) s+=`<path d="${D}" fill="none" stroke="#D8CFB8" stroke-width="1.4" stroke-dasharray="9 9"/>`; return; }
    if(r.kind==='path'){ s+=`<path d="${D}" fill="none" stroke="#F4ECD8" stroke-width="${r.w}" stroke-linecap="${c}" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#E5D7B6" stroke-width="${F1(r.w*.5)}" stroke-dasharray=".6 4.4" stroke-linecap="round"/>`; return; }
    // dashed: tabiat so'qmoq yo'li
    s+=`<path d="${D}" fill="none" stroke="#F4ECD8" stroke-width="${r.w}" stroke-linecap="${c}" stroke-linejoin="round"/><path d="${D}" fill="none" stroke="#A8977A" stroke-width="2.2" stroke-dasharray="5 5" stroke-linecap="round"/>`;
  });
  // ko'priklar
  (M.bridges||[]).forEach(b=>{ const[[x1,y1],[x2,y2]]=b.pts, w=b.w||16, dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L, nx=-uy*w/2, ny=ux*w/2, e=3;
    const q=(f,k)=>`${F1(x1-ux*e+(dx+2*ux*e)*f+nx*k)} ${F1(y1-uy*e+(dy+2*uy*e)*f+ny*k)}`;
    s+=`<path d="M${q(0,1)}L${q(1,1)}L${q(1,-1)}L${q(0,-1)}Z" fill="#2E3A28" opacity=".2" transform="translate(3 5)"/>`;
    s+=`<path d="M${q(0,1)}L${q(1,1)}L${q(1,-1)}L${q(0,-1)}Z" fill="#EDE6D6" stroke="#5E5A52" stroke-width="1.6" stroke-linejoin="round"/>`;
    s+=`<path d="M${q(0,.72)}L${q(1,.72)}M${q(0,-.72)}L${q(1,-.72)}" stroke="#8D8576" stroke-width="2"/>`;
    for(let f=0;f<=1.001;f+=1/Math.max(2,Math.round(L/12))) s+=`<circle cx="${q(f,.72).split(' ')[0]}" cy="${q(f,.72).split(' ')[1]}" r="1.4" fill="#5E5A52"/><circle cx="${q(f,-.72).split(' ')[0]}" cy="${q(f,-.72).split(' ')[1]}" r="1.4" fill="#5E5A52"/>`; });
  // belgilar (yo'l ustidagilar — daraxtdan oldin)
  (M.icons||[]).forEach(ic=>{ const{x,y}=ic;
    if(ic.k==='roundabout'){ const R=ic.r||44, rw=Math.max(14,R*.42);
      s+=`<circle cx="${x}" cy="${y}" r="${F1(R-rw/2)}" fill="none" stroke="#A9A291" stroke-width="${F1(rw+4)}"/><circle cx="${x}" cy="${y}" r="${F1(R-rw/2)}" fill="none" stroke="#FFFFFF" stroke-width="${F1(rw)}"/><circle cx="${x}" cy="${y}" r="${F1(R-rw/2)}" fill="none" stroke="#D8CFB8" stroke-width="1.3" stroke-dasharray="7 7"/>`;
      const ir=R-rw-2; s+=`<circle cx="${x}" cy="${y}" r="${F1(ir)}" fill="#CFE3B8" stroke="#8DB474" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="${F1(ir*.55)}" fill="#DCEBC8" stroke="#A7C98D" stroke-width="1" stroke-dasharray="2 3"/>`;
      for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; s+=`<circle cx="${F1(x+Math.cos(a)*ir*.78)}" cy="${F1(y+Math.sin(a)*ir*.78)}" r="1.8" fill="${['#E79AAE','#F0C65A'][i%2]}"/>`; }
      // aylanish yo'nalishi (soat mili bo'yicha, UK)
      for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+Math.PI/4, rr=R-rw/2, ax=x+Math.cos(a)*rr, ay=y+Math.sin(a)*rr, t=a+Math.PI/2; s+=`<path d="M${F1(ax-Math.cos(t)*4-Math.cos(a)*3.5)} ${F1(ay-Math.sin(t)*4-Math.sin(a)*3.5)}L${F1(ax+Math.cos(t)*4)} ${F1(ay+Math.sin(t)*4)}L${F1(ax-Math.cos(t)*4+Math.cos(a)*3.5)} ${F1(ay-Math.sin(t)*4+Math.sin(a)*3.5)}" fill="none" stroke="#B9B09A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`; }
    }
    else if(ic.k==='zebra'){ const h=ic.h||11; s+=`<g transform="rotate(${ic.rot||0} ${x} ${y})">`; for(let i=-2;i<=2;i++) s+=`<rect x="${F1(x+i*6-1.8)}" y="${y-h+1}" width="3.6" height="${2*h-2}" rx=".6" fill="#3A4252"/>`; s+=`<circle cx="${x-17}" cy="${y-h-3}" r="3" fill="#F0B63C" stroke="#3A4252" stroke-width="1"/><circle cx="${x+17}" cy="${y+h+3}" r="3" fill="#F0B63C" stroke="#3A4252" stroke-width="1"/></g>`; }
  });
  // daraxtlar
  (M.trees||[]).slice().sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{ s+=tree2(x,y,.95+rnd(x+y)*.25,Math.round(x+y),uid); });
  // boshqa belgilar
  (M.icons||[]).forEach(ic=>{ const{x,y}=ic;
    if(ic.k==='fountain'){ const R=ic.r||22; s+=`<circle cx="${x+2}" cy="${y+3}" r="${R+3}" fill="#2E3A28" opacity=".14"/><circle cx="${x}" cy="${y}" r="${R+3}" fill="#E7E1D3" stroke="#A39B88" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${R-1}" fill="url(#${uid}fw)" stroke="#6FA6C8" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${F1(R*.62)}" fill="none" stroke="#E4F3FB" stroke-width="1.2" opacity=".9"/><circle cx="${x}" cy="${y}" r="${F1(R*.34)}" fill="#E7E1D3" stroke="#A39B88" stroke-width="1.2"/>`;
      for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; s+=`<circle cx="${F1(x+Math.cos(a)*R*.5)}" cy="${F1(y+Math.sin(a)*R*.5)}" r="1.5" fill="#fff"/>`; } s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`; }
    else if(ic.k==='boat'){ const a=ic.rot||0; s+=`<g transform="rotate(${a} ${x} ${y})"><path d="M${x-15} ${y-6}H${x+8}Q${x+17} ${y} ${x+8} ${y+6}H${x-15}Z" fill="#2E3A28" opacity=".18" transform="translate(2 3)"/><path d="M${x-15} ${y-6}H${x+8}Q${x+17} ${y} ${x+8} ${y+6}H${x-15}Z" fill="#FFFFFF" stroke="#4A5160" stroke-width="1.3" stroke-linejoin="round"/><path d="M${x-12} ${y-3.4}H${x+7}Q${x+12} ${y} ${x+7} ${y+3.4}H${x-12}Z" fill="#C99A63"/><path d="M${x-5} ${y-3.4}V${y+3.4}M${x+2} ${y-3.4}V${y+3.4}" stroke="#8E6638" stroke-width="1.2"/></g>`; }
    else if(ic.k==='reeds'){ for(let i=0;i<(ic.n||14);i++){ const xx=F1(x-45+((i*37)%96)), yy=F1(y-12+((i*23)%28)); s+=`<path d="M${xx} ${yy}l-4 -12M${xx} ${yy}l.5 -15M${xx} ${yy}l5 -12M${xx} ${yy}l-7 -7" stroke="#6E9A57" stroke-width="1.5" stroke-linecap="round" fill="none"/><ellipse cx="${F1(+xx+.5)}" cy="${F1(yy-15)}" rx="1.6" ry="3.4" fill="#8A5A3A"/>`; } }
    else if(ic.k==='gate'){ s+=`<g transform="rotate(${ic.rot||0} ${x} ${y})"><rect x="${x-7+2}" y="${y-19+3}" width="14" height="38" fill="#2E3A28" opacity=".16"/><rect x="${x-6}" y="${y-19}" width="12" height="9" rx="1.5" fill="#B7AE9B" stroke="#5E5A52" stroke-width="1.3"/><rect x="${x-6}" y="${y+10}" width="12" height="9" rx="1.5" fill="#B7AE9B" stroke="#5E5A52" stroke-width="1.3"/><path d="M${x} ${y-10}V${y+10}" stroke="#3A4252" stroke-width="2.4"/><path d="M${x-2.5} ${y-8}V${y+8}M${x+2.5} ${y-8}V${y+8}" stroke="#3A4252" stroke-width=".9" stroke-dasharray="1.6 2"/></g>`; }
    else if(ic.k==='statue'){ s+=`<rect x="${x-10+2.5}" y="${y-10+3.5}" width="20" height="20" rx="2" fill="#2E3A28" opacity=".18"/><rect x="${x-10}" y="${y-10}" width="20" height="20" rx="2" fill="#E2DCCD" stroke="#6E685C" stroke-width="1.4"/><rect x="${x-6}" y="${y-6}" width="12" height="12" rx="1.5" fill="#CFC7B4"/><circle cx="${x}" cy="${y}" r="4.2" fill="#6C7480"/><circle cx="${x-1.2}" cy="${y-1.2}" r="1.4" fill="#A3AAB4"/>`; }
    else if(ic.k==='bus'){ s+=`<path d="M${x} ${y+10}V${y+2}" stroke="#4A5160" stroke-width="1.6"/><rect x="${x-12}" y="${y-11}" width="24" height="15" rx="3.5" fill="#2F6FED" stroke="#fff" stroke-width="1.3"/><text x="${x}" y="${y-3.2}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="800" font-size="8.5" fill="#fff">BUS</text><rect x="${x-14}" y="${y+8}" width="28" height="6" rx="1.5" fill="#C9CDD3" stroke="#8E949C" stroke-width=".8"/>`; }
    else if(ic.k==='lights'){ s+=`<rect x="${x-5+2}" y="${y-12+2.5}" width="10" height="24" rx="3" fill="#2E3A28" opacity=".2"/><rect x="${x-5}" y="${y-12}" width="10" height="24" rx="3" fill="#2B3140" stroke="#11151F" stroke-width=".8"/><circle cx="${x}" cy="${y-6.5}" r="2.6" fill="#F0544F"/><circle cx="${x}" cy="${y}" r="2.6" fill="#F2B33D" opacity=".55"/><circle cx="${x}" cy="${y+6.5}" r="2.6" fill="#2BC47B" opacity=".55"/>`; }
    else if(ic.k==='lighthouse'){ s+=`<circle cx="${x}" cy="${y}" r="36" fill="url(#${uid}beam)"/><circle cx="${x+3}" cy="${y+4}" r="15" fill="#2E3A28" opacity=".2"/><circle cx="${x}" cy="${y}" r="15" fill="#FFFFFF" stroke="#4A5160" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#E4484E" stroke-width="4"/><circle cx="${x}" cy="${y}" r="5" fill="#FFD54F" stroke="#B88A12" stroke-width="1"/>`; }
  });
  // binolar (nomli)
  const lab=[];
  (M.buildings||[]).forEach((b,i)=>{ const c=b.color||(b.label?ROOF_N[i%ROOF_N.length]:'#CFC6B5');
    if(b.shape==='round') s+=roundRoof(b.x,b.y,b.r,c,uid);
    else s+=roof(b.x,b.y,b.w,b.d,c,b.roof==='gable'?'gable':'hip',b.rot,uid);
    if(b.label) lab.push(b); });
  // harfli binolar — hammasi bir xil neytral tom (turi oshkor qilinmaydi)
  lets(M).forEach(L=>{ const b=M.slots[L]; if(OPEN[b.kind]||b.open) return; let f=b.w?[b.w,b.d]:(FOOT[b.kind]||[56,40]); f=[Math.max(f[0],46),Math.max(f[1],38)]; s+=roof(b.x,b.y,f[0],f[1],ROOF_SLOT,'hip',b.rot,uid); });
  s+=`</g>`; // clip tugadi
  // yozuvlar
  lab.forEach(b=>{ const ln=String(b.label).split('\n'); ln.forEach((t,i)=>{ s+=`<text class="m2-lb bl" x="${b.x}" y="${F1(b.y+(i-(ln.length-1)/2)*15+1)}" text-anchor="middle" dominant-baseline="central" paint-order="stroke" stroke="#FFFFFF" stroke-width="4.2" stroke-linejoin="round" stroke-opacity=".92"${b.rot?` transform="rotate(${b.rot} ${b.x} ${b.y})"`:''}>${esc(t)}</text>`; }); });
  (M.labels||[]).forEach(l=>{ const it=/\bit\b/.test(l.c||''); s+=`<text class="m2-lb ${l.c||''}" x="${l.x}" y="${l.y}" text-anchor="${l.a||'middle'}"${l.rot?` transform="rotate(${l.rot} ${l.x} ${l.y})"`:''} paint-order="stroke" stroke="${it?'#E4F2FA':halo}" stroke-width="${it?3.5:4.5}" stroke-linejoin="round" stroke-opacity=".95">${esc(l.t)}</text>`; });
  // kompas
  const[cx,cy]=M.compass||[W-34,34];
  s+=`<g transform="translate(${cx} ${cy})"><circle r="25" cx="1.5" cy="2.5" fill="#2E3A28" opacity=".15"/><circle r="25" fill="#FFFFFF" stroke="#3A4252" stroke-width="1.5"/><circle r="20.5" fill="none" stroke="#C9CDD3" stroke-width="1"/>`;
  for(let i=0;i<4;i++) s+=`<path d="M0 -13L2.6 0H-2.6Z" fill="#B7BDC6" transform="rotate(${45+i*90})"/>`;
  s+=`<path d="M0 -19L5 0H-5Z" fill="#E4484E"/><path d="M0 -19L0 0H-5Z" fill="#B82F35"/><path d="M0 19L5 0H-5Z" fill="#FFFFFF" stroke="#3A4252" stroke-width=".9"/><path d="M-19 0L0 4V-4Z" fill="#D5D9DF"/><path d="M19 0L0 4V-4Z" fill="#D5D9DF"/><circle r="2.4" fill="#3A4252"/>`;
  s+=`<text x="0" y="-29" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#1C2333" paint-order="stroke" stroke="#FFFDF8" stroke-width="3">N</text></g>`;
  // harflar
  lets(M).forEach(L=>{ const b=M.slots[L]; s+=`<g class="m2-L" data-l="${L}" role="button" tabindex="${lobby?-1:0}" aria-label="Harf ${L}"><circle class="sh" cx="${b.x+1}" cy="${b.y+2.5}" r="19"/><circle class="c" cx="${b.x}" cy="${b.y}" r="19"/><text class="l" x="${b.x}" y="${b.y+1}">${L}</text><g class="bd"><rect x="${b.x+10}" y="${b.y-33}" width="30" height="20" rx="10"/><text x="${b.x+25}" y="${b.y-22.5}"></text></g></g>`; });
  return s+'</g></svg>';
}

/* =====================================================================
   LOBBY
   ===================================================================== */
async function loadIndex(){ if(S.index) return S.index; try{ S.index=await (await fetch(BASE+'index.v1.json',{cache:'no-cache'})).json(); }catch(e){ S.index=null; } return S.index; }
async function loadTest(meta,prog){
  if(S.cache[meta.id]) return S.cache[meta.id];
  const T=await (await fetch(meta.file,{cache:'force-cache'}).then(r=>{ if(!r.ok) throw 0; return r; })).json(); prog&&prog(45);
  const ar=await fetch(T.audio,{cache:'force-cache'}); if(!ar.ok) throw 0;
  T._src=URL.createObjectURL(await ar.blob()); prog&&prog(80);
  S.cache[meta.id]=T; return T;
}
const GUIDE_IC='<svg viewBox="0 0 48 48" width="58" height="58"><circle cx="24" cy="24" r="19" fill="#fff" stroke="#3A4252" stroke-width="1.4"/><path d="M24 24L28 12L20 12Z" fill="#2F6FED"/></svg>';
let guideP=null;
function loadGuide(){ if(window.WDMLGuide) return Promise.resolve(); if(guideP) return guideP; guideP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='mlguide.v3.js'; s.onload=()=>res(); s.onerror=()=>{ guideP=null; rej(); }; document.head.appendChild(s); }); return guideP; }
async function openGuide(){ kill(); try{ await loadGuide(); }catch(e){ toast("Darslik yuklanmadi. Internetni tekshiring."); return; } if(S.el) WDMLGuide.render(S.el,()=>lobby()); }
async function lobby(want){
  kill(); if(window.WDMLGuide) WDMLGuide.stop();
  const el=S.el;
  el.innerHTML=top("Xarita mashqi","Multilevel · Listening Part 4")+`<div class="mm-sc"><div class="mm-lob" id="mmLob"><p class="mm-help">Yuklanmoqda…</p></div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  const ix=await loadIndex();
  const L=$(el,'#mmLob'); if(!L) return;
  if(!ix||!ix.tests||!ix.tests.length){ L.innerHTML=`<p class="mm-help">Mashqlar ro'yxati yuklanmadi. Internetni tekshirib, qayta oching.</p><p><button class="mm-btn" id="mmRe">Qayta urinish</button></p>`; $(L,'#mmRe').onclick=()=>lobby(want); return; }
  const T=ix.tests; const st=store();
  if(want&&T.find(t=>t.id===want)) S.sel=want; else if(!S.sel||!T.find(t=>t.id===S.sel)) S.sel=T[0].id;
  if(!S.el) return;
  L.innerHTML=`<section class="mm-hero"><div><h1>Xaritani eshitib belgilang</h1><p>${T.length} ta xarita. Tinglab harflarni belgilaysiz, keyin har bir javob 3D xaritada tushuntiriladi.</p></div></section>
    <button class="mm-guide" id="mmGuide"><span class="gi">${window.WDMLGuide?WDMLGuide.icon('rd:round',58):GUIDE_IC}</span><span class="gt"><b>Map labelling darsligi</b><small>130+ so'z va ibora: rasm, ovoz, misol va testlar</small></span><span class="gg">Ochish</span></button>
    <h2 class="mm-h2">Xaritani tanlang</h2>
    <div class="mm-tests">${T.map((t,i)=>{ const r=st[t.id]; return `<button class="mm-test" data-id="${esc(t.id)}" aria-pressed="${t.id===S.sel}"><span class="pv" data-pv="${esc(t.id)}"><span class="tn">${i+1}</span></span><span class="tx"><b>${esc(t.title)}</b><small>${esc(t.type||'')} · ${esc(t.level)} · ${fmt(t.dur||0)}</small></span><span class="bs">${r&&r.best!=null?`<b>${r.best}/5</b>`:'Yangi'}</span></button>`; }).join('')}</div>
    <h2 class="mm-h2">Qanday ishlaydi</h2>
    <ol class="mm-steps"><li><b>1. Tinglang va belgilang</b>Har savol ostidagi harf tugmasini bosing yoki savolni tanlab, xaritadagi harfni bosing.</li><li><b>2. Topshiring</b>Ball va har savol bo'yicha to'g'ri/noto'g'ri darhol ko'rinadi.</li><li><b>3. 3D tushuntirish</b>Har savolning kalit qismi eshittiriladi; kamera, yo'l va izoh javob qanday topilishini ko'rsatadi.</li></ol>
    <p class="mm-note">Matn va xaritalar WordDrop uchun yozilgan original mashqlar; ovoz Kokoro neyron TTS bilan yaratilgan (britancha va amerikancha ovozlar). Klaviatura: 1–5 savol, harf — javob, probel — pauza.</p>`;
  el.insertAdjacentHTML('beforeend',`<div class="mm-bar"><div class="in"><p class="md" id="mmMd">${MODES[S.mode].d}</p><div class="mm-modes" role="group" aria-label="Rejim">${Object.keys(MODES).map(k=>`<button class="mm-mode" data-m="${k}" aria-pressed="${k===S.mode}">${k==='exam'?'Imtihon':'Mashq'}</button>`).join('')}</div><button class="mm-btn pri mm-start" id="mmGo">Boshlash</button></div></div>`);
  $(L,'#mmGuide').onclick=()=>openGuide();
  T.forEach(t=>{ (S.cache[t.id]?Promise.resolve(S.cache[t.id]):fetch(t.file,{cache:'force-cache'}).then(r=>r.json())).then(d=>{ const pv=$(L,`[data-pv="${t.id}"]`); if(pv) pv.insertAdjacentHTML('afterbegin',map2d(d.map,{lobby:true})); }).catch(()=>{}); });
  $$(L,'.mm-test').forEach(b=>b.onclick=()=>{ S.sel=b.dataset.id; $$(L,'.mm-test').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $$(el,'.mm-mode').forEach(b=>b.onclick=()=>{ S.mode=b.dataset.m; $(el,'#mmMd').textContent=MODES[S.mode].d; $$(el,'.mm-mode').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $(el,'#mmGo').onclick=()=>{ const t=T.find(x=>x.id===S.sel); if(t) startTest(t,S.mode); };
}

/* =====================================================================
   1) TINGLASH EKRANI
   ===================================================================== */
async function startTest(meta,mode){
  kill();
  const el=S.el;
  el.innerHTML=top(meta.title,'Part 4 · '+MODES[mode].t,`<span class="mm-pill">${esc(MODES[mode].t)}</span>`)+`<div class="mt" style="position:relative"><div class="mm-load"><div><span class="lt">Yuklanmoqda…</span><i></i></div></div></div>`;
  $(el,'[data-back]').onclick=()=>lobby(meta.id);
  const ld=$(el,'.mm-load'), prog=p=>ld.style.setProperty('--p',p+'%');
  let T; try{ prog(10); T=await loadTest(meta,prog); }catch(e){ $(ld,'.lt').textContent="Yuklanmadi. Internetni tekshirib, qayta urinib ko'ring."; const b=document.createElement('button'); b.className='mm-btn'; b.textContent='Qayta urinish'; b.onclick=()=>startTest(meta,mode); $(ld,'div').appendChild(b); return; }
  if(!S.el) return;
  S.view=new Test(el,T,meta,mode);
}

class Test{
constructor(root,T,meta,mode){
  this.root=root; this.T=T; this.meta=meta; this.mode=mode; this.ex=mode==='exam';
  this.ans={}; this.active=T.questions[0].n; this.pass=0; this.phase='ready'; this.showTx=false; this.dead=false; this.L=lets(T.map);
  this.render(); this.bind();
  this.audio=new Audio(); this.audio.preload='auto'; this.audio.src=T._src; try{ this.audio.preservesPitch=true; }catch(e){}
  this.audio.addEventListener('ended',()=>this.onEnded());
  this.raf=requestAnimationFrame(t=>this.tick(t));
  this.modal(`<h2>${esc(T.title)}</h2><p>${this.ex?"Ko'rsatmadan keyin xaritaga qarash uchun 30 soniya beriladi. Yozuv ikki marta eshittiriladi, uni to'xtatib bo'lmaydi.":"Yozuvni tinglab, har savol ostidagi A–H tugmasini bosing. Istalgan paytda pauza qilishingiz yoki orqaga qaytishingiz mumkin."}</p><div class="mm-row"><button class="mm-btn pri" id="mmStart">Tinglashni boshlash</button></div>`);
  $(root,'#mmStart').onclick=()=>this.start();
}
render(){
  const T=this.T, r=this.root;
  $(r,'.mt').innerHTML=`<div class="mt-l">
      <div class="mt-card">${map2d(T.map)}
        <div class="mt-zoom"><button data-z="in" aria-label="Kattalashtirish">${I.plus}</button><button data-z="out" aria-label="Kichraytirish">${I.minus}</button><button data-z="fit" aria-label="Butun xarita">${I.fit}</button></div>
      </div>
      <div class="mt-au">
        <div class="mt-ban" hidden></div>
        <p class="mt-cap" hidden></p>
        <div class="mt-row">
          <button class="pl" aria-label="Ijro yoki pauza">${I.play}</button>
          <button class="b5" aria-label="5 soniya orqaga">${I.b5}</button>
          <div class="mt-bar" role="slider" tabindex="0" aria-label="Yozuv" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em style="left:${(T.sections.main[0]/T.dur*100).toFixed(2)}%"></em></div>
          <span class="mt-tm">0:00 / ${fmt(T.dur)}</span>
          <button class="tx" aria-pressed="false">Matn</button>
          <select class="rt" aria-label="Tezlik"><option value=".85">0.85×</option><option value="1" selected>1×</option><option value="1.1">1.1×</option></select>
          <button class="sk" hidden>Ko'rsatmani o'tkazish</button>
        </div>
        <p class="mt-st"></p>
      </div>
    </div>
    <aside class="mt-p" aria-label="Savollar">
      <div><h2>Savollar 19–23</h2><p class="ins">Label the map. Choose the correct letter, <b>${this.L[0]}–${this.L[this.L.length-1]}</b>. ${['','One','Two','Three','Four','Five'][this.L.length-T.questions.length]||''} letters are not used.</p></div>
      <ol style="margin:0;padding:0;display:grid;gap:8px">${T.questions.map(q=>`<li class="mq" data-n="${q.n}"><div class="mq-h"><span class="mq-n">${q.n}</span><span class="mq-t">${esc(q.t)}<small>${esc(q.uz)}</small></span><span class="mq-a"></span></div><div class="mq-c" style="--n:${this.L.length}" role="radiogroup" aria-label="Savol ${q.n} javobi">${this.L.map(L=>`<button role="radio" aria-checked="false" data-l="${L}" aria-label="Savol ${q.n}: ${L}">${L}</button>`).join('')}</div></li>`).join('')}</ol>
      <button class="mm-btn pri mt-sub">Javoblarni topshirish</button>
      <p class="mm-help">Har savol ostidagi harfni bosing yoki savolni tanlab, xaritadagi harfni bosing. Bitta harf faqat bitta savolga beriladi.</p>
    </aside>`;
  if(this.ex){ $(r,'.b5').hidden=true; $(r,'.tx').hidden=true; $(r,'.rt').hidden=true; $(r,'.mt-bar').classList.add('lock'); }
  this.svg=$(r,'.mt-svg'); this.vp=$(this.svg,'.vp'); this.z={k:1,x:0,y:0};
  this.paint();
}
bind(){
  const r=this.root;
  $(r,'.mt-p').addEventListener('click',e=>{
    const li=e.target.closest('.mq'); if(!li) return; const n=+li.dataset.n;
    const b=e.target.closest('.mq-c button'); this.active=n;
    if(b){ this.set(n,b.dataset.l); return; }
    this.paint();
  });
  $(r,'.mt-sub').onclick=()=>this.submitAsk();
  // xaritadagi harflar + kattalashtirish/surish
  const svg=this.svg; let drag=null;
  const toSvg=(cx,cy)=>{ const p=svg.createSVGPoint(); p.x=cx; p.y=cy; return p.matrixTransform(this.vp.getScreenCTM().inverse()); };
  svg.addEventListener('pointerdown',e=>{ drag={x:e.clientX,y:e.clientY,zx:this.z.x,zy:this.z.y,m:false,L:e.target.closest('.m2-L')}; });
  svg.addEventListener('pointermove',e=>{ if(!drag) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.hypot(dx,dy)>6) drag.m=true; if(drag.m&&this.z.k>1){ const sc=svg.getScreenCTM().a; this.z.x=drag.zx+dx/sc; this.z.y=drag.zy+dy/sc; this.applyZ(); } });
  svg.addEventListener('pointerup',()=>{ if(drag&&!drag.m&&drag.L) this.pickMap(drag.L.dataset.l); drag=null; });
  svg.addEventListener('pointercancel',()=>{ drag=null; });
  svg.addEventListener('keydown',e=>{ const g=e.target.closest('.m2-L'); if(g&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); e.stopPropagation(); this.pickMap(g.dataset.l); } });
  svg.addEventListener('wheel',e=>{ e.preventDefault(); const p=toSvg(e.clientX,e.clientY); this.zoom(e.deltaY<0?1.18:1/1.18,p.x,p.y); },{passive:false});
  $$(r,'[data-z]').forEach(b=>b.onclick=()=>{ const z=b.dataset.z; if(z==='fit'){ this.z={k:1,x:0,y:0}; this.applyZ(); } else this.zoom(z==='in'?1.35:1/1.35,400,260); });
  // audio
  $(r,'.mt-row .pl').onclick=()=>{ if(this.phase==='ready') return this.start(); if(this.ex) return; if(this.audio.paused){ if(this.audio.ended){ this.audio.currentTime=0; } this.play(); } else{ this.audio.pause(); this.ui(); } };
  $(r,'.b5').onclick=()=>{ this.audio.currentTime=Math.max(0,this.audio.currentTime-5); };
  $(r,'.sk').onclick=()=>{ this.audio.currentTime=this.T.sections.main[0]-.3; this.play(); };
  $(r,'.rt').onchange=e=>{ this.audio.playbackRate=+e.target.value; };
  const tx=$(r,'.tx'); tx.onclick=()=>{ this.showTx=!this.showTx; tx.setAttribute('aria-pressed',this.showTx); $(r,'.mt-cap').hidden=!this.showTx; this.capI=-1; };
  const bar=$(r,'.mt-bar');
  bar.addEventListener('click',e=>{ if(this.ex||this.phase==='ready') return; const b=bar.getBoundingClientRect(); this.audio.currentTime=Math.max(0,Math.min(this.T.dur-.2,(e.clientX-b.left)/b.width*this.T.dur)); if(this.audio.paused) this.play(); });
  bar.addEventListener('keydown',e=>{ if(this.ex) return; if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); this.audio.currentTime=Math.max(0,this.audio.currentTime+(e.key==='ArrowRight'?5:-5)); } });
  this.key=e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)) return; const md=$(this.root,'.mm-modal'); if(md&&!md.hidden) return;
    const k=e.key.toUpperCase(), qs=this.T.questions;
    if(k===' '&&e.target.tagName!=='BUTTON'){ e.preventDefault(); $(r,'.mt-row .pl').click(); return; }
    if(/^[1-9]$/.test(k)&&qs[+k-1]){ this.active=qs[+k-1].n; this.paint(); }
    else if(this.L.includes(k)) this.pickMap(k);
    else if(e.key==='Backspace'){ this.set(this.active,null); }
  };
  document.addEventListener('keydown',this.key);
}
zoom(f,cx,cy){ const k=this.z.k, k2=Math.min(3.5,Math.max(1,k*f)); this.z.x+=(k-k2)*cx; this.z.y+=(k-k2)*cy; this.z.k=k2; this.applyZ(); }
applyZ(){ const M=this.T.map, z=this.z, P=20; z.x=Math.min(P*(z.k-1),Math.max((M.w+P)*(1-z.k),z.x)); z.y=Math.min(P*(z.k-1),Math.max((M.h+P)*(1-z.k),z.y)); if(z.k===1){ z.x=0; z.y=0; } this.vp.setAttribute('transform',`translate(${z.x} ${z.y}) scale(${z.k})`); this.svg.style.touchAction=z.k>1?'none':'pan-y'; }
pickMap(L){ if(!this.active) this.active=this.T.questions[0].n; this.set(this.active,this.ans[this.active]===L?null:L,true); }
set(n,L,fromMap){
  if(this.phase==='done') return;
  if(L) for(const k in this.ans) if(this.ans[k]===L&&+k!==n) delete this.ans[k];
  if(L&&this.ans[n]===L&&!fromMap) L=null;
  if(L) this.ans[n]=L; else delete this.ans[n];
  if(L){ const nx=this.T.questions.find(q=>!this.ans[q.n]&&q.n>n)||this.T.questions.find(q=>!this.ans[q.n]); if(nx) this.active=nx.n; }
  this.paint();
}
paint(){
  const used={}; for(const k in this.ans) used[this.ans[k]]=k;
  $$(this.root,'.mq').forEach(li=>{ const n=+li.dataset.n, a=this.ans[n];
    li.classList.toggle('act',n===this.active);
    $(li,'.mq-a').innerHTML=a?`Javob <b>${a}</b>`:'';
    $$(li,'.mq-c button').forEach(b=>{ const on=b.dataset.l===a; b.classList.toggle('on',on); b.setAttribute('aria-checked',on); b.classList.toggle('used',!!used[b.dataset.l]); }); });
  $$(this.svg,'.m2-L').forEach(g=>{ const L=g.dataset.l, q=used[L]; g.classList.toggle('sel',!!q); $(g,'.bd text').textContent=q||''; });
  const all=Object.keys(this.ans).length===this.T.questions.length;
  $(this.root,'.mt-sub').classList.toggle('go',all&&this.phase==='end');
}
/* --- ovoz --- */
async play(){ try{ await this.audio.play(); }catch(e){ toast("Ovozni yoqish uchun ekranga bir marta bosing"); } this.ui(); }
ui(){ const p=$(this.root,'.mt-row .pl'); const on=!this.audio.paused; p.innerHTML=on?I.pause:I.play; p.disabled=this.ex&&this.phase!=='ready'; }
status(t){ $(this.root,'.mt-st').textContent=t||''; }
start(){
  this.modal(null); this.phase='intro'; this.pass=this.ex?0:1; this.audio.currentTime=0; this.play();
  this.status(this.ex?"Ko'rsatma eshittirilmoqda…":"Ko'rsatma. O'tkazib yuborishingiz mumkin.");
}
tick(){
  if(this.dead) return; this.raf=requestAnimationFrame(t=>this.tick(t));
  const a=this.audio, t=a.currentTime, T=this.T;
  if(this.phase==='intro'&&t>=T.sections.main[0]-.35){ this.phase='main'; if(!this.ex) this.status('Gid gapirmoqda — javoblarni belgilang.'); }
  if(this.ex&&this.phase==='intro'&&this.pass===0&&t>=T.sections.intro[1]+.15){ a.pause(); this.look(); }
  $(this.root,'.sk').hidden=!(this.phase==='intro'&&!this.ex);
  if(this.showTx&&!this.ex){ const i=sIdx(T.script,t); if(i!==this.capI){ this.capI=i; this.spans=captionInto($(this.root,'.mt-cap'),T.script[i]); this.wk=-9; } this.wk=karaoke(this.spans,T.script[i],t,this.wk); }
  if(!this.lastT||Math.abs(this.lastT-t)>.05){ this.lastT=t; const bar=$(this.root,'.mt-bar'); bar.querySelector('i').style.setProperty('--p',(t/T.dur*100).toFixed(2)+'%'); bar.setAttribute('aria-valuenow',Math.round(t/T.dur*100)); $(this.root,'.mt-tm').textContent=`${fmt(t)} / ${fmt(T.dur)}`; }
}
ban(html){ const b=$(this.root,'.mt-ban'); if(!html){ b.hidden=true; return null; } b.innerHTML=html; b.hidden=false; return b; }
look(){
  this.phase='look'; let n=30; this.status('Xaritani o\'rganing. Keyin yozuv ikki marta eshittiriladi.');
  const go=()=>{ clearInterval(this.lk); if(this.dead) return; this.ban(null); this.phase='main'; this.pass=1; this.audio.currentTime=this.T.sections.main[0]-.3; this.play(); this.status('Yozuv · 1-marta'); };
  const b=this.ban(`<b>30</b><span>Xaritani o'rganing: joylar va harflarga qarang</span><button>Tayyorman</button>`); $(b,'button').onclick=go;
  this.lk=setInterval(()=>{ n--; const x=$(this.root,'.mt-ban b'); if(x) x.textContent=n; if(n<=0) go(); },1000);
}
onEnded(){
  if(this.ex&&this.pass===1){ this.pass=2; let n=5; this.status('Yozuv · 2-marta');
    this.ban(`<b>5</b><span>Yozuv yana bir marta eshittiriladi</span>`);
    this.lk=setInterval(()=>{ if(this.dead){ clearInterval(this.lk); return; } n--; const x=$(this.root,'.mt-ban b'); if(x) x.textContent=n; if(n<=0){ clearInterval(this.lk); this.ban(null); this.audio.currentTime=this.T.sections.main[0]-.3; this.play(); } },1000); return; }
  this.phase='end'; this.ui(); this.paint();
  const n=Object.keys(this.ans).length;
  this.status(n<5?`Yozuv tugadi. ${5-n} ta savol javobsiz — belgilab, topshiring.`:'Yozuv tugadi. Javoblaringizni topshiring.');
  if(innerWidth<980) $(this.root,'.mt-sub').scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});
}
submitAsk(){
  const n=Object.keys(this.ans).length;
  if(n<this.T.questions.length){ this.modal(`<h2>${this.T.questions.length-n} ta savol javobsiz</h2><p>Javobsiz savol noto'g'ri hisoblanadi. Shunday topshirasizmi?</p><div class="mm-row"><button class="mm-btn pri" id="mmY">Topshirish</button><button class="mm-btn" id="mmN">Qaytish</button></div>`); $(this.root,'#mmY').onclick=()=>this.submit(); $(this.root,'#mmN').onclick=()=>this.modal(null); return; }
  this.submit();
}
submit(){
  this.modal(null); this.audio.pause(); clearInterval(this.lk); this.phase='done';
  const T=this.T, ans={...this.ans}; let sc=0; T.questions.forEach(q=>{ if(ans[q.n]===q.a) sc++; });
  const xp=record(T.id,this.mode,sc,T.questions.length);
  this.modal(`<h2>Natija: ${sc} / ${T.questions.length}</h2><p>${sc===5?"A'lo! Hammasi to'g'ri.":sc>=3?'Yaxshi natija.':"Bu bo'lim mashq talab qiladi."}${xp?` +${xp} XP.`:''} Endi har bir savolni 3D'da ko'rib chiqamiz: kalit qism qayta eshittiriladi va javob qanday topilishi ko'rsatiladi.</p>
    <div style="display:grid;gap:6px;margin:0 0 16px">${T.questions.map(q=>{ const ok=ans[q.n]===q.a; return `<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:${ok?'var(--ok-bg,#E7F8EF)':'var(--bad-bg,#FCEAEB)'}"><b style="width:28px">${q.n}</b><span style="flex:1;font-size:14px;font-weight:600">${esc(q.t)}</span><span style="font-size:13.5px;font-weight:700;color:${ok?'var(--mok)':'var(--mbad)'}">${ok?`✓ ${q.a}`:`${ans[q.n]||'—'} → ${q.a}`}</span></div>`; }).join('')}</div>
    <div class="mm-row"><button class="mm-btn pri" id="mmX">3D tushuntirishni boshlash</button><button class="mm-btn" id="mmL">Ro'yxatga qaytish</button></div>`);
  $(this.root,'#mmX').onclick=()=>{ const meta=this.meta, mode=this.mode; kill(); startExplain(meta,T,ans,mode); };
  $(this.root,'#mmL').onclick=()=>lobby(T.id);
}
modal(html){
  let m=$(this.root,'.mt>.mm-modal');
  if(!m){ m=document.createElement('div'); m.className='mm-modal'; m.innerHTML='<div class="mm-mc"></div>'; $(this.root,'.mt').appendChild(m); }
  if(!html){ m.hidden=true; return; } $(m,'.mm-mc').innerHTML=html; m.hidden=false;
}
destroy(){ this.dead=true; cancelAnimationFrame(this.raf); clearInterval(this.lk); document.removeEventListener('keydown',this.key); try{ this.audio.pause(); this.audio.removeAttribute('src'); this.audio.load(); }catch(e){} }
}

/* matn ↔ ovoz yordamchilari */
function sIdx(S,t){ let lo=0,hi=S.length-1,r=0; while(lo<=hi){ const m=(lo+hi)>>1; if(S[m].start-0.12<=t){ r=m; lo=m+1; } else hi=m-1; } return r; }
function captionInto(el,s){
  let h='',p=0;
  s.w.forEach((w,k)=>{ h+=esc(s.t.slice(p,w[0]))+`<span data-k="${k}">${esc(s.t.slice(w[0],w[1]))}</span>`; p=w[1]; }); h+=esc(s.t.slice(p));
  el.innerHTML=h;
  return $$(el,'span');
}
function karaoke(spans,s,t,prev){
  if(!spans||!s) return prev;
  let k=-1; for(let j=0;j<s.w.length;j++){ if(s.w[j][2]<=t) k=j; else break; }
  const kk=k>=0&&t>s.w[k][3]+.12?k+.5:k; if(t>s.end+.05){ if(prev!==99){ spans.forEach(x=>x.className='p'); } return 99; }
  if(kk!==prev) spans.forEach((sp,j)=>{ sp.className=j<k||(j===k&&kk!==k)?'p':j===k?'n':''; });
  return kk;
}

/* =====================================================================
   3) 3D TUSHUNTIRISH
   ===================================================================== */
let THREE=null, OrbitControls=null;
async function loadThree(){ if(THREE) return; THREE=await import('three'); ({OrbitControls}=await import('three/addons/controls/OrbitControls.js')); }
async function startExplain(meta,T,ans,mode){
  kill();
  const el=S.el;
  el.innerHTML=top(meta.title,'Part 4 · 3D tushuntirish',`<span class="mm-pill">${Object.values(ans).length?T.questions.filter(q=>ans[q.n]===q.a).length:0}/5</span>`)+`<div class="mx"><div class="mm-load"><div><span class="lt">3D xarita tayyorlanmoqda…</span><i></i></div></div></div>`;
  $(el,'[data-back]').onclick=()=>lobby(meta.id);
  const ld=$(el,'.mm-load'); ld.style.setProperty('--p','30%');
  try{ await loadThree(); }catch(e){ $(ld,'.lt').textContent="3D grafika yuklanmadi. Internetni tekshiring."; const b=document.createElement('button'); b.className='mm-btn'; b.textContent='Qayta urinish'; b.onclick=()=>startExplain(meta,T,ans,mode); $(ld,'div').appendChild(b); return; }
  if(!S.el) return;
  try{ S.view=new Explain(el,T,meta,ans,mode); }catch(e){ console.error(e); $(ld,'.lt').textContent="3D grafika bu qurilmada ishga tushmadi."; }
}

class Explain{
constructor(root,T,meta,ans,mode){
  this.root=root; this.T=T; this.meta=meta; this.ans=ans; this.mode=mode; this.M=T.map; this.dead=false; this.L=lets(T.map);
  this.qi=-1; this.auto=true; this.autoCam=true; this.routes={}; this.anchors=[]; this.pins={}; this.tags={};
  this.tw=null; this.follow=null; this.curRoute=null; this.lastShot=null; this.stopAt=null;
  this.sid={}; T.script.forEach((s,i)=>this.sid[s.id]=i);
  this.prepCues();
  const mx=$(root,'.mx');
  mx.insertAdjacentHTML('beforeend',`<div class="mx-gl"></div><div class="mx-anc"></div>
    <div class="mx-qs" role="tablist" aria-label="Savollar">${T.questions.map((q,i)=>{ const ok=ans[q.n]===q.a; return `<button role="tab" data-i="${i}" class="${ok?'ok':''}" aria-label="Savol ${q.n}, ${ok?"to'g'ri":"noto'g'ri"}"><i>${ok?'✓':'✗'}</i>${q.n}<span>&nbsp;${esc(q.t)}</span></button>`; }).join('')}</div>
    <div class="mx-comp" aria-hidden="true"><svg viewBox="-28 -28 56 56"><g class="nd"><path d="M0 -19 L7 2 L0 -2 L-7 2Z" fill="#E4484E"/><path d="M0 19 L7 -2 L0 2 L-7 -2Z" fill="#12172B" opacity=".3"/><text y="-20.5" font-size="8.5" font-weight="800" text-anchor="middle" fill="#12172B" font-family="Inter,sans-serif">N</text></g></svg></div>
    <div class="mx-tool"><button class="mx-free" hidden>${ico('cam',18)}Avto kamera</button><button class="mx-txb">${ico('doc',18)}To'liq matn</button></div>
    <div class="mx-card" aria-live="polite">
      <div class="mx-h"><span class="mx-n"></span><span class="mx-t"><b></b><small></small></span><span class="mx-res"></span><button class="mx-min" aria-pressed="false" aria-label="Kartani yig'ish" title="Kartani yig'ish — 3D xaritani kattaroq ko'rish">▾</button></div>
      <div class="mx-cap"></div><div class="mx-uz"></div>
      <div class="mx-why"></div>
      <div class="mx-ctr">
        <button class="pv" aria-label="Oldingi savol">${ico('prev')}</button>
        <button class="pl" aria-label="Ijro yoki pauza">${ico('pause')}</button>
        <button class="rp" aria-label="Shu qismni qayta eshitish">${ico('rep')}</button>
        <button class="au" aria-pressed="true">Avto</button>
        <button class="nx">Keyingi savol ${ico('next',18)}</button>
      </div>
      <div class="mx-prog"><i></i></div>
    </div>`);
  this.build3d(mx);
  this.audio=new Audio(); this.audio.src=T._src; this.audio.preload='auto'; try{ this.audio.preservesPitch=true; }catch(e){}
  this.bind();
  $(mx,'.mm-load').remove();
  this.overview();
}
/* ---------- cues ---------- */
prepCues(){
  const all=[];
  this.T.script.forEach((s,i)=>{
    if(s.on) all.push({t:s.start-0.06,a:s.on,i});
    (s.c||[]).forEach(([ph,a])=>{ const at=s.t.indexOf(ph); if(at<0) return; const w=s.w.find(w=>w[1]>at)||s.w[s.w.length-1]; all.push({t:w?w[2]:s.start,a,i}); });
  });
  all.sort((x,y)=>x.t-y.t); this.cues=all; this.cp=0;
}
acts(str){
  if(!str) return;
  str.split(';').forEach(a=>{ a=a.trim(); if(!a) return; if(a.startsWith('g:')) a=a.slice(2); const [k,v,w]=a.split(' '); const f=this.ACT[k]; if(f) f.call(this,v,w); });
}
get ACT(){ return {
  shot(n){ this.camTo(this.shot(n)); },
  route(n){ this.drawRoute(n); },
  tag(n){ const t=(this.M.tags||{})[n]; if(t&&t.hides) this.show(this.tags[t.hides],false); this.show(this.tags[n],true); },
  pins(){},
  focus(){},
  pulse(L){ this.L.forEach(x=>this.pins[x].b.classList.remove('pulse')); if(this.pins[L]) this.pins[L].b.classList.add('pulse'); },
  reveal(n){ if(this.q&&+n===this.q.n) this.revealNow(); },
  cross(L,t){ const b=this.pins[L].b; b.classList.remove('pulse','you'); b.classList.add('x'); if(t&&this.tags[t]) this.show(this.tags[t],true); },
  compass(){ const c=$(this.root,'.mx-comp'); c.classList.add('flash'); setTimeout(()=>c.classList.remove('flash'),1400); },
  panel(){}
}; }
shot(n){ const M=this.M, S=M.shots||{}; if(S[n]) return S[n]; if(n==='overview') return {p:[M.w/2,M.h/2+20],d:820,pol:50,az:0}; const q=(M.points||{})[n]; if(q) return {p:q,d:q[2]||380,pol:48,az:q[0]<M.w/2?-18:18}; const p=M.slots[n]; if(p) return {p:[p.x,p.y+10],h:(p.top3||30)*.75,d:400,pol:44,az:p.x<M.w/2?-18:18}; return null; }
/* ---------- qadamlar ---------- */
overview(){
  const T=this.T, sc=T.questions.filter(q=>this.ans[q.n]===q.a).length;
  this.q=null; this.qi=-1;
  this.L.forEach(L=>this.show(this.pins[L],true));
  (this.M.fixed||[]).forEach(k=>this.show(this.tags[k],true));
  this.setPins();
  this.camTo(this.shot('overview'),1400);
  $(this.root,'.mx-n').textContent=sc+'/5'; $(this.root,'.mx-t b').textContent='3D tushuntirish';
  $(this.root,'.mx-t small').textContent="Har bir savol: kalit qism eshittiriladi, kamera joyga uchadi, javob sababi ko'rsatiladi";
  $(this.root,'.mx-res').innerHTML='';
  $(this.root,'.mx-cap').innerHTML=`<span class="p">Xaritadagi ko'k harflar — sizning javoblaringiz.</span>`;
  $(this.root,'.mx-uz').textContent="«Keyingi savol» tugmasini bosing yoki tepadan savolni tanlang. «Avto» yoqilgan bo'lsa, savollar ketma-ket ko'rsatiladi.";
  $(this.root,'.mx-why').classList.remove('on');
  $(this.root,'.nx').innerHTML=`19-savoldan boshlash ${ico('next',18)}`;
  this.ui();
}
setPins(done){
  const used={}; for(const k in this.ans) used[this.ans[k]]=(used[this.ans[k]]||[]).concat(k);
  this.L.forEach(L=>{ const b=this.pins[L].b; b.className='mx-pin'; const qs=used[L]; if(qs){ b.classList.add('you','has'); $(b,'i').textContent='Siz: '+qs.join(','); } else $(b,'i').textContent=''; });
  (done||[]).forEach(q=>{ const b=this.pins[q.a].b; b.className='mx-pin ok has dim'; $(b,'i').textContent=String(q.n); });
}
step(i){
  const T=this.T, q=T.questions[i]; if(!q) return;
  this.audio.pause(); this.qi=i; this.q=q; this.revealed=false; this.txPlay=null;
  $$(this.root,'.mx-qs button').forEach((b,j)=>b.setAttribute('aria-current',j===i));
  // tozalash: oldingi yo'llar, belgilar
  for(const k in this.routes){ this.scene.remove(this.routes[k].mesh,this.routes[k].cone); } this.routes={}; this.walker.visible=false; this.curRoute=null; this.follow=null;
  const fx=this.M.fixed||[]; for(const k in this.tags) this.show(this.tags[k],fx.includes(k));
  this.setPins(T.questions.slice(0,i));
  // shu savoldagi o'quvchi javobi
  const ua=this.ans[q.n], ok=ua===q.a;
  if(ua&&!ok){ const b=this.pins[ua].b; b.className='mx-pin you has'; $(b,'i').textContent='Siz: '+q.n; }
  // karta
  $(this.root,'.mx-n').textContent=q.n; $(this.root,'.mx-t b').textContent=q.t; $(this.root,'.mx-t small').textContent=q.uz+' · kalit qismni tinglang';
  $(this.root,'.mx-res').innerHTML=`<span class="${ok?'ok':'bad'}">Siz: <b>${ua||'—'}</b>${ok?' ✓':' ✗'}</span><span>To'g'ri: <b>?</b></span>`;
  const w=$(this.root,'.mx-why'); w.classList.remove('on'); w.innerHTML='';
  $(this.root,'.nx').innerHTML=i<T.questions.length-1?`Keyingi savol ${ico('next',18)}`:`Yakunlash ${ico('next',18)}`;
  // ovoz: kalit gaplar
  const a=this.sid[q.k[0]], b=this.sid[q.k[1]], s0=T.script[a];
  this.segA=a; this.segB=b; this.stopAt=T.script[b].end+.25;
  this.cp=this.cues.findIndex(c=>c.i>=a); if(this.cp<0) this.cp=this.cues.length;
  this.capI=-1;
  this.camTo(this.shot('overview'),900);
  this.audio.currentTime=Math.max(0,s0.start-.2);
  clearTimeout(this.nt); clearTimeout(this.st);
  this.st=setTimeout(()=>{ if(!this.dead&&this.qi===i) this.play(); },RM?0:700);
  this.ui();
}
revealNow(){
  if(this.revealed||!this.q) return; this.revealed=true;
  const q=this.q, ua=this.ans[q.n], ok=ua===q.a;
  this.L.forEach(x=>this.pins[x].b.classList.remove('pulse'));
  const b=this.pins[q.a].b; b.className='mx-pin ok has big'; $(b,'i').textContent=`${q.n} ✓`;
  if(ua&&!ok){ const w=this.pins[ua].b; w.className='mx-pin bad has'; $(w,'i').textContent='Siz: '+q.n; }
  $(this.root,'.mx-res').innerHTML=`<span class="${ok?'ok':'bad'}">Siz: <b>${ua||'—'}</b>${ok?' ✓':' ✗'}</span><span class="ok">To'g'ri: <b>${q.a}</b></span>`;
  const w=$(this.root,'.mx-why'); w.innerHTML=`<b>Kalit: “${esc(q.key)}”</b>${esc(q.why)}`; w.classList.add('on');
}
segDone(){
  this.audio.pause(); this.stopAt=null; this.revealNow(); this.camTo(this.shot(this.q.a),1300); this.ui();
  if(this.auto){ const i=this.qi; this.nt=setTimeout(()=>{ if(!this.dead&&this.auto&&this.qi===i&&this.audio.paused) this.next(); },RM?3500:5200); }
}
next(){ clearTimeout(this.nt); if(this.qi<this.T.questions.length-1) this.step(this.qi+1); else this.finish(); }
prev(){ clearTimeout(this.nt); if(this.qi>0) this.step(this.qi-1); else this.overview(); }
finish(){
  this.audio.pause(); clearTimeout(this.nt); this.q=null;
  this.setPins(this.T.questions); this.camTo(this.shot('overview'),1600);
  const sc=this.T.questions.filter(q=>this.ans[q.n]===q.a).length;
  $$(this.root,'.mx-qs button').forEach(b=>b.setAttribute('aria-current',false));
  $(this.root,'.mx-n').textContent=sc+'/5'; $(this.root,'.mx-t b').textContent='Tushuntirish tugadi'; $(this.root,'.mx-t small').textContent='Yashil harflar — barcha to\'g\'ri javoblar';
  $(this.root,'.mx-res').innerHTML=''; $(this.root,'.mx-uz').textContent='';
  $(this.root,'.mx-cap').innerHTML=`<span class="p">Asosiy qoida: yo'nalish so'zini gid qaysi tomonga qarab ketayotganiga qarab tushuning — sharqqa yurganda «chap» = shimol, shimolga yurganda «chap» = g'arb. Va «but», «actually» dan keyingi gapga ishoning.</span>`;
  const w=$(this.root,'.mx-why'); w.innerHTML=`<div class="mm-row" style="margin-top:2px"><button class="mm-btn pri" id="mxAgain">Qayta ishlash</button><button class="mm-btn" id="mxList">Ro'yxatga qaytish</button></div>`; w.classList.add('on');
  $(this.root,'#mxAgain').onclick=()=>startTest(this.meta,this.mode); $(this.root,'#mxList').onclick=()=>lobby(this.meta.id);
  $(this.root,'.nx').innerHTML=`Boshidan ${ico('next',18)}`; this.qi=this.T.questions.length; this.ui();
}
async play(){ try{ await this.audio.play(); }catch(e){} this.ui(); }
ui(){ const p=$(this.root,'.mx-ctr .pl'); const on=this.audio&&!this.audio.paused; p.innerHTML=ico(on?'pause':'play'); p.disabled=!this.q; $(this.root,'.mx-ctr .rp').disabled=!this.q; $(this.root,'.pv').disabled=this.qi<0; }
bind(){
  const r=this.root;
  $(r,'.nx').onclick=()=>{ if(this.qi>=this.T.questions.length) return this.step(0); this.next(); };
  $(r,'.pv').onclick=()=>this.prev();
  $(r,'.mx-ctr .pl').onclick=()=>{ if(!this.q) return; if(this.audio.paused){ clearTimeout(this.nt); if(this.stopAt==null) return this.step(this.qi); this.play(); } else { this.audio.pause(); this.ui(); } };
  $(r,'.mx-ctr .rp').onclick=()=>{ if(this.q) this.step(this.qi); };
  const au=$(r,'.au'); au.onclick=()=>{ this.auto=!this.auto; au.setAttribute('aria-pressed',this.auto); if(!this.auto) clearTimeout(this.nt); };
  $(r,'.mx-qs').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) this.step(+b.dataset.i); });
  $(r,'.mx-free').onclick=()=>{ this.syncCur(); this.autoCam=true; $(r,'.mx-free').hidden=true; this.camTo(this.lastShot||this.shot('overview'),1200); };
  $(r,'.mx-txb').onclick=()=>this.transcript();
  const mn=$(r,'.mx-min'); mn.onclick=()=>{ const c=$(r,'.mx-card'); const on=!c.classList.contains('min'); c.classList.toggle('min',on); mn.setAttribute('aria-pressed',on); mn.setAttribute('aria-label',on?"Kartani ochish":"Kartani yig'ish"); };
  this.key=e=>{ if(e.ctrlKey||e.metaKey||e.altKey) return; if(e.key==='ArrowRight'){ $(r,'.nx').click(); } else if(e.key==='ArrowLeft'){ this.prev(); } else if(e.key===' '&&e.target.tagName!=='BUTTON'){ e.preventDefault(); $(r,'.mx-ctr .pl').click(); } };
  document.addEventListener('keydown',this.key);
}
transcript(){
  this.audio.pause(); clearTimeout(this.nt); this.ui();
  const keys=new Set(); this.T.questions.forEach(q=>{ for(let i=this.sid[q.k[0]];i<=this.sid[q.k[1]];i++) keys.add(i); });
  const qAt={}; this.T.questions.forEach(q=>qAt[this.sid[q.k[0]]]=q.n);
  let m=$(this.root,'.mx>.mm-modal'); if(!m){ m=document.createElement('div'); m.className='mm-modal'; m.innerHTML='<div class="mm-mc"></div>'; $(this.root,'.mx').appendChild(m); }
  $(m,'.mm-mc').innerHTML=`<h2>To'liq matn</h2><p>Sariq — javob aytilgan gaplar. Gapni bossangiz, o'sha joydan eshittiriladi.</p><ol class="mm-tx">${this.T.script.map((s,i)=>`<li data-i="${i}" class="${keys.has(i)?'k':''}">${qAt[i]?`<em>${qAt[i]}</em>`:''}${esc(s.t)}<small>${esc(s.uz)}</small></li>`).join('')}</ol><div class="mm-row" style="margin-top:14px"><button class="mm-btn" id="mxTc">Yopish</button></div>`;
  m.hidden=false; $(m,'#mxTc').onclick=()=>{ m.hidden=true; this.txPlay=null; this.audio.pause(); this.ui(); };
  $$(m,'.mm-tx li').forEach(li=>li.onclick=()=>{ const s=this.T.script[+li.dataset.i]; this.stopAt=s.end+.2; this.txPlay=true; this.cp=this.cues.length; this.audio.currentTime=Math.max(0,s.start-.1); this.play(); });
}
/* ---------- 3D sahna ---------- */
W(x,y,h){ return new THREE.Vector3(x-this.M.w/2,h||0,y-this.M.h/2); }
build3d(mx){
  const T3=THREE, box=$(mx,'.mx-gl'), M=this.M;
  const R=this.R=new T3.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(devicePixelRatio,2)); R.shadowMap.enabled=true; R.shadowMap.type=T3.PCFSoftShadowMap;
  box.appendChild(R.domElement);
  const sc=this.scene=new T3.Scene();
  const cam=this.cam=new T3.PerspectiveCamera(36,1,1,5000);
  const ctl=this.ctl=new OrbitControls(cam,R.domElement); ctl.enableDamping=true; ctl.maxPolarAngle=1.35; ctl.minDistance=150; ctl.maxDistance=1500;
  ctl.addEventListener('start',()=>{ if(this.autoCam){ this.autoCam=false; this.tw=null; this.follow=null; $(this.root,'.mx-free').hidden=false; } });
  this.cur={tg:this.W(M.w/2,M.h/2+20),r:900,phi:rad(44),th:0};
  sc.add(new T3.HemisphereLight(0xEAF2FF,0x8A7A5A,1.7));
  const sun=new T3.DirectionalLight(0xFFF2DC,2.1); sun.position.set(-340,640,300); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0006;
  Object.assign(sun.shadow.camera,{left:-470,right:470,top:350,bottom:-350,near:10,far:1700}); sc.add(sun);
  const mats={}, lam=(c,o)=>mats[c+(o?JSON.stringify(o):'')]||(mats[c+(o?JSON.stringify(o):'')]=new T3.MeshLambertMaterial(Object.assign({color:c},o||{})));
  const W2=M.w/2, H2=M.h/2, LEAF=['#5C9E5A','#6AAD62','#4F8F52','#79B86A'];
  const put=(m,x,y,y0,cast=true)=>{ m.position.copy(this.W(x,y,y0)); m.castShadow=cast; m.receiveShadow=true; sc.add(m); return m; };
  const rshape=(w,d,r)=>{ const s=new T3.Shape(),X=-w/2,Y=-d/2; r=Math.min(r,w/2,d/2); s.moveTo(X+r,Y);s.lineTo(X+w-r,Y);s.quadraticCurveTo(X+w,Y,X+w,Y+r);s.lineTo(X+w,Y+d-r);s.quadraticCurveTo(X+w,Y+d,X+w-r,Y+d);s.lineTo(X+r,Y+d);s.quadraticCurveTo(X,Y+d,X,Y+d-r);s.lineTo(X,Y+r);s.quadraticCurveTo(X,Y,X+r,Y); return s; };
  const rbox=(w,d,h,r,c,x,y,y0=0,cast=true,rot=0)=>{ const g=new T3.ExtrudeGeometry(rshape(w,d,r),{depth:h,bevelEnabled:false,curveSegments:5}); g.rotateX(-Math.PI/2); const m=put(new T3.Mesh(g,lam(c)),x,y,y0,cast); if(rot) m.rotation.y=-rad(rot); return m; };
  const roof=(w,d,rh,c,x,y,y0,rot=0)=>{ const s=new T3.Shape(); s.moveTo(-w/2-4,0); s.lineTo(w/2+4,0); s.lineTo(0,rh); s.lineTo(-w/2-4,0); const g=new T3.ExtrudeGeometry(s,{depth:d+8,bevelEnabled:false}); g.translate(0,0,-(d+8)/2); const m=put(new T3.Mesh(g,lam(c)),x,y,y0); if(rot) m.rotation.y=-rad(rot); return m; };
  const cyl=(rt,rb,h,c,x,y,y0=0,seg=16)=>put(new T3.Mesh(new T3.CylinderGeometry(rt,rb,h,seg),lam(c)),x,y,y0+h/2);
  const flat=(pts,c,h,shiny)=>{ const sh=new T3.Shape(); pts.forEach(([x,y],i)=>{ const X=x-W2, Y=-(y-H2); i?sh.lineTo(X,Y):sh.moveTo(X,Y); }); const g=new T3.ShapeGeometry(sh); g.rotateX(-Math.PI/2); const m=new T3.Mesh(g,shiny?new T3.MeshPhongMaterial({color:c,shininess:90,specular:0xffffff}):lam(c)); m.position.y=h; m.receiveShadow=true; sc.add(m); return m; };
  const smoothPts=(p,closed)=>{ if(p.length<3) return p; const c=new T3.CatmullRomCurve3(p.map(([x,y])=>new T3.Vector3(x,0,y)),!!closed,'centripetal'); return c.getSpacedPoints(Math.max(24,p.length*14)).map(v=>[v.x,v.z]); };
  const curveOf=(pts,smooth,h,closed)=>{ const V=pts.map(([x,y])=>this.W(x,y,h)); if(smooth&&V.length>2) return new T3.CatmullRomCurve3(V,!!closed,'centripetal'); const cp=new T3.CurvePath(); for(let i=0;i<V.length-1;i++) cp.add(new T3.LineCurve3(V[i],V[i+1])); return cp; };
  const ribbon=(pts,smooth,w,c,h,shiny,round,closed)=>{ const cv=curveOf(pts,smooth,0,closed); const len=cv.getLength(); const g=new T3.TubeGeometry(cv,Math.max(8,Math.round(len/5)),w/2,8,!!closed); const m=new T3.Mesh(g,shiny?new T3.MeshPhongMaterial({color:c,shininess:90,specular:0xffffff}):lam(c)); m.scale.y=.04; m.position.y=h; m.receiveShadow=true; sc.add(m);
    if(!smooth||round) pts.forEach(([x,y])=>{ const d=new T3.Mesh(new T3.CylinderGeometry(w/2,w/2,.2,20),m.material); d.position.copy(this.W(x,y,h)); d.receiveShadow=true; sc.add(d); }); return m; };
  // orol va asosiy yer
  rbox(M.w+48,M.h+48,26,34,'#8B6B4A',W2,H2,-27,false);
  rbox(M.w+30,M.h+30,1.2,28,M.style==='town'?'#C9CDBE':'#A8D58E',W2,H2,-1,false);
  // maydonlar
  const A3={grass:'#93C77B',field:'#D7D88E',garden:'#9DCB80',woods:'#8EBE76',sand:'#EBDDB0',hill:'#9CC77F',paved:'#E4DDCE',car:'#C3C7CD',tents:'#C9D99F',marsh:'#9DC1A0'};
  this.waters=[];
  (M.areas||[]).forEach(a=>{ let p=apoly(a); if(a.smooth) p=smoothPts(p,true); const[x0,y0,x1,y1]=bbox(p), cx=(x0+x1)/2, cy=(y0+y1)/2;
    if(a.kind==='water'){ flat(p.map(([x,y])=>[x,y]),'#E7D7AE',.35); const sh=p.map(([x,y])=>[cx+(x-cx)*.985,cy+(y-cy)*.985]); this.waters.push(flat(a.edge?p:sh,'#56B0DC',.9,true)); return; }
    if(a.kind==='hill'){ const rx=(x1-x0)/2, ry=(y1-y0)/2; ['#A9CC86','#9BC27A','#8DB86F'].forEach((c,i)=>{ const k=1-i*.3; flat(ell(cx,cy,rx*k,ry*k,48),c,.5+i*.55); });
      [[.52,.1,16],[.66,-.12,12],[.42,-.22,10]].forEach(([fx,fy,s])=>{ const r=new T3.Mesh(new T3.ConeGeometry(s,s*1.6,6),lam('#9A9384',{flatShading:true})); put(r,cx+rx*fx,cy+ry*fy,s*.8); }); return; }
    flat(p,A3[a.kind]||A3.grass,a.kind==='paved'||a.kind==='car'?.55:.3);
    if(a.kind==='car') for(let x=x0+14;x<x1-8;x+=26){ const car=rbox(12,20,7,3,['#E4484E','#2F6FED','#FFFFFF','#3A4252','#E0A429'][Math.round(x)%5],x,y0+(Math.round(x)%2?16:y1-y0-16),.6); }
    if(a.kind==='woods') for(let x=x0+14;x<x1;x+=30) for(let y=y0+14;y<y1;y+=28){ const xx=x+((y*7)%11)-5; if(inPoly(xx,y,p)) tree(xx,y,.8+((xx+y)%3)*.12); }
    if(a.kind==='tents') for(let x=x0+16;x<x1-6;x+=28) for(let y=y0+20;y<y1-4;y+=26){ if(inPoly(x,y,p)){ const t=new T3.Mesh(new T3.ConeGeometry(10,16,4),lam(['#E8664A','#2F6FED','#E0A429','#1FAE6B'][(x+y)%4])); t.rotation.y=Math.PI/4; put(t,x,y,8); } }
    if(a.kind==='garden') for(let x=x0+10;x<x1;x+=18) for(let y=y0+10;y<y1;y+=16){ if(inPoly(x,y,p)&&(x+y)%2===0) cyl(2.2,2.2,3,['#E7A9B8','#F2CD72','#FFFFFF','#C9A3E6'][(x*3+y)%4],x,y,.3,6); }
  });
  // daryo / kanal chiziqlari
  (M.water||[]).forEach(r=>{ ribbon(r.pts,r.smooth!==false,r.w+12,'#E7D7AE',.35); this.waters.push(ribbon(r.pts,r.smooth!==false,r.w,'#56B0DC',.9,true)); });
  // qal'a devori
  (M.walls||[]).forEach(wl=>{ const[cx,cy,r,w]=wl.ring, h=wl.h||26; const s=new T3.Shape(); s.absarc(0,0,r+w/2,0,Math.PI*2,false); const hole=new T3.Path(); hole.absarc(0,0,r-w/2,0,Math.PI*2,true); s.holes.push(hole); const g=new T3.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:64}); g.rotateX(-Math.PI/2); put(new T3.Mesh(g,lam('#B5AC9A')),cx,cy,0);
    for(let i=0;i<48;i++){ const a=i/48*Math.PI*2; if(i%2) continue; const m=new T3.Mesh(new T3.BoxGeometry(6,6,w),lam('#A39A87')); m.position.copy(this.W(cx+Math.cos(a)*r,cy+Math.sin(a)*r,h+3)); m.rotation.y=-a; m.castShadow=true; sc.add(m); } });
  // yo'llar
  const RC={road:'#E9E5DC',path:'#F0E3C3',dashed:'#EFE6CF',pier:'#B08A5E',rail:'#6B6F78'};
  (M.roads||[]).forEach(r=>{ if(r.kind==='pier'){ const cv=curveOf(r.pts,!!r.smooth,0); const len=cv.getLength(); const g=new T3.TubeGeometry(cv,Math.max(6,Math.round(len/5)),r.w/2,4,false); const m=new T3.Mesh(g,lam('#B08A5E')); m.scale.y=.12; m.position.y=3; m.castShadow=true; sc.add(m); r.pts.forEach(([x,y])=>cyl(1.6,1.6,6,'#6D5034',x,y,-2,6)); return; }
    if(r.kind==='road') ribbon(r.pts,!!r.smooth,r.w+4,'#CFC6B2',2.1,false,false,r.closed);
    ribbon(r.pts,!!r.smooth,r.kind==='rail'?8:r.w,RC[r.kind]||RC.road,r.kind==='road'?2.3:2.2,false,!r.closed,r.closed); });
  // ko'priklar
  (M.bridges||[]).forEach(b=>{ const[[x1,y1],[x2,y2]]=b.pts, w=b.w||16, L=Math.hypot(x2-x1,y2-y1), a=Math.atan2(y2-y1,x2-x1);
    const g=new T3.BoxGeometry(L+8,4,w); const m=new T3.Mesh(g,lam('#D9D2C2')); m.position.copy(this.W((x1+x2)/2,(y1+y2)/2,5)); m.rotation.y=-a; m.castShadow=true; m.receiveShadow=true; sc.add(m);
    [-1,1].forEach(sg=>{ const rl=new T3.Mesh(new T3.BoxGeometry(L+8,4,1.6),lam('#8C7B64')); rl.position.copy(this.W((x1+x2)/2-Math.sin(a)*sg*w/2,(y1+y2)/2+Math.cos(a)*sg*w/2,9)); rl.rotation.y=-a; sc.add(rl); }); });
  // ikonkalar
  (M.icons||[]).forEach(ic=>{ const{x,y}=ic;
    if(ic.k==='fountain'){ const r=ic.r||22; cyl(r+18,r+18,1.6,'#E8DCC4',x,y,0,40); cyl(r+5,r+7,6,'#D9DFE2',x,y,0,32); put(new T3.Mesh(new T3.CylinderGeometry(r-2,r-2,1,32),new T3.MeshPhongMaterial({color:0x7CC8EA,shininess:100})),x,y,6.2,false); cyl(3,4,18,'#C7CFD3',x,y,6,10); cyl(9,4,3,'#D9DFE2',x,y,22,20); }
    else if(ic.k==='boat'){ rbox(26,11,4,5,ic.c||'#FFFFFF',x,y,.8); }
    else if(ic.k==='reeds'){ for(let i=0;i<(ic.n||14)*2;i++){ const xx=x-45+((i*37)%96), yy=y-12+((i*23)%28); cyl(.8,1.2,10+(i%4)*3,'#5D8A3E',xx,yy,0,4); } }
    else if(ic.k==='gate'){ if(ic.rot===90){ rbox(10,10,26,2,'#556259',x-14,y); rbox(10,10,26,2,'#556259',x+14,y); } else { rbox(10,10,26,2,'#556259',x,y-14); rbox(10,10,26,2,'#556259',x,y+14); } }
    else if(ic.k==='roundabout'){ const r=ic.r||44; cyl(r,r,1.2,'#E9E5DC',x,y,0,48); cyl(r*.42,r*.42,2.6,'#93C77B',x,y,0,32); tree(x,y,.7); }
    else if(ic.k==='statue'){ rbox(16,16,8,2,'#D9DFE2',x,y); cyl(3,4,16,'#8C95A6',x,y,8,10); }
    else if(ic.k==='bus'){ cyl(1,1,22,'#3D4752',x,y,0,6); rbox(12,3,8,1,'#2F6FED',x,y,18); }
    else if(ic.k==='lights'){ cyl(1,1,24,'#3D4752',x,y,0,6); rbox(5,5,10,1,'#3D4752',x,y,22); }
    else if(ic.k==='lighthouse'){ cyl(9,13,52,'#FFFFFF',x,y,0,20); cyl(9.5,9.5,8,'#E4484E',x,y,18,20); cyl(9.5,9.5,8,'#E4484E',x,y,36,20); cyl(7,7,8,'#FFF3C4',x,y,52,16); const c=new T3.Mesh(new T3.ConeGeometry(10,10,16),lam('#E4484E')); put(c,x,y,65); }
    else if(ic.k==='zebra'){ for(let i=-2;i<=2;i++){ const m=new T3.Mesh(new T3.BoxGeometry(3.4,.3,2*(ic.h||11)),lam('#FFFFFF')); m.position.copy(this.W(x+i*6,y,1.1)); m.rotation.y=-rad(ic.rot||0); sc.add(m); } }
  });
  // nomli binolar
  (M.buildings||[]).forEach(b=>{ const h=b.h||24, c=b.c||(b.label?'#E0E8DC':'#E6DDCC');
    if(b.shape==='round'){ cyl(b.r,b.r,h,c,b.x,b.y,0,28); const cn=new T3.Mesh(new T3.ConeGeometry(b.r+3,b.r*.9,28),lam(b.roofc||'#6F8379')); put(cn,b.x,b.y,h+b.r*.45); return; }
    rbox(b.w,b.d,h,5,c,b.x,b.y,0,true,b.rot||0);
    if(b.roof==='gable') roof(b.w,b.d,b.w*.28,b.roofc||'#8F4F3A',b.x,b.y,h,b.rot||0); else rbox(b.w+10,b.d+10,3,7,b.roofc||'#6F8379',b.x,b.y,h,true,b.rot||0); });
  // harfli joylar — turiga qarab model
  function tree(x,y,s){ cyl(2.2*s,2.8*s,11*s,'#7A5A3A',x,y,0,6); const m=new T3.Mesh(new T3.IcosahedronGeometry(12*s,0),lam(LEAF[Math.round(x+y)%4],{flatShading:true})); put(m,x,y,20*s); const m2=m.clone(); m2.scale.setScalar(.65); put(m2,x+5*s,y-3*s,30*s); }
  lets(M).forEach(L=>{ const s=M.slots[L], x=s.x, y=s.y, f=s.w?[s.w,s.d]:(FOOT[s.kind]||[56,40]), [w,d]=f, k=s.kind;
    let top=24;
    if(k==='play'){ rbox(w,d,1.6,10,'#F2CD72',x,y,0,false); [[-24,-10],[-12,-10],[-24,2],[-12,2]].forEach(([dx,dy])=>cyl(1.3,1.3,15,'#4A5568',x+dx,y+dy,0,6)); rbox(16,16,2.5,2,'#2F6FED',x-18,y-4,15); const sl=new T3.Mesh(new T3.BoxGeometry(7,1.6,30),lam('#E4484E')); sl.rotation.x=-.5; put(sl,x-18,y+18,8); put(new T3.Mesh(new T3.SphereGeometry(11,18,10,0,Math.PI*2,0,Math.PI/2),lam('#2FB5A3')),x+20,y+6,0); top=22; }
    else if(k==='cafe'){ rbox(w,d,24,5,'#F6D6BB',x,y); rbox(w+10,d+10,3,6,'#E8664A',x,y,24); rbox(w+2,10,1.5,2,'#E8664A',x,y+d/2+7,16); [-24,0,24].forEach(dx=>{ cyl(5,5,1.2,'#FFFFFF',x+dx,y+d/2+19,7); cyl(.9,.9,7,'#4A5568',x+dx,y+d/2+19,0,6); }); top=30; }
    else if(k==='office'){ rbox(w,d,40,4,'#CFC2AC',x,y); rbox(w+4,d+4,3,5,'#7B6F62',x,y,40); top=46; }
    else if(k==='wc'){ rbox(w,d,20,4,'#CDD7DE',x,y); roof(w,d,11,'#6D7F8C',x,y,20); top=32; }
    else if(k==='hall'||k==='gallery'){ rbox(w,d,34,4,k==='gallery'?'#EBD9C7':'#E3C7AC',x,y); roof(w,d,18,'#8F4F3A',x,y,34); top=54; }
    else if(k==='boat'){ rbox(w,d,18,4,'#BFD9E6',x,y); roof(w,d,11,'#3F6F8A',x,y,18); top=30; }
    else if(k==='hide'||k==='hut'){ rbox(w,d,14,3,'#A7845C',x,y); roof(w,d,9,'#5A4632',x,y,14); top=24; }
    else if(k==='shed'){ rbox(w,d,22,4,'#DCCAA6',x,y); roof(w,d,13,'#9A6B4A',x,y,22); top=36; }
    else if(k==='kiosk'||k==='stall'){ rbox(w,d,16,3,'#F3E3C7',x,y); rbox(w+8,d+8,3,4,'#2F6FED',x,y,16); top=22; }
    else if(k==='shop'){ rbox(w,d,26,4,'#EFE2CF',x,y); rbox(w+6,d+6,3,5,'#596A86',x,y,26); rbox(w,8,1.5,2,'#2FB5A3',x,y+d/2+5,15); top=32; }
    else if(k==='house'){ rbox(w,d,22,3,'#F0E6D6',x,y); roof(w,d,15,'#B5563D',x,y,22); top=40; }
    else if(k==='tower'){ cyl(w/2,w/2+2,50,'#D9D2C2',x,y,0,24); const c=new T3.Mesh(new T3.ConeGeometry(w/2+4,22,24),lam('#5A6A7E')); put(c,x,y,61); top=74; }
    else if(k==='tent'){ const t=new T3.Mesh(new T3.ConeGeometry(18,26,4),lam('#E0A429')); t.rotation.y=Math.PI/4; put(t,x,y,13); top=28; }
    else if(k==='statue'){ rbox(22,22,10,3,'#D9DFE2',x,y); cyl(4,5,20,'#8C95A6',x,y,10,10); top=32; }
    else if(k==='garden'){ cyl(26,26,2,'#9DCB80',x,y,0,28); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; cyl(2.6,2.6,4,['#E7A9B8','#F2CD72','#FFFFFF'][i%3],x+Math.cos(a)*16,y+Math.sin(a)*16,1,6); } top=10; }
    else if(k==='gate'){ rbox(10,10,30,2,'#8C8475',x-12,y); rbox(10,10,30,2,'#8C8475',x+12,y); rbox(34,10,6,2,'#8C8475',x,y,30); top=40; }
    else if(k==='spot'){ top=4; }
    else { rbox(w,d,22,3,'#F0E6D6',x,y); roof(w,d,13,'#8F4F3A',x,y,22); top=36; }
    s.top3=s.top!=null?s.top:top; });
  (M.trees||[]).forEach(([x,y],i)=>tree(x,y,.85+(i%3)*.15));
  // yuruvchi nuqta
  const wk=this.walker=new T3.Group();
  const wb=new T3.Mesh(new T3.SphereGeometry(7,18,12),new T3.MeshPhongMaterial({color:0xE0A429,emissive:0x5A3A00})); wb.position.y=11; wb.castShadow=true; wk.add(wb);
  const wr=this.wring=new T3.Mesh(new T3.RingGeometry(10,14,32),new T3.MeshBasicMaterial({color:0xE0A429,transparent:true,opacity:.55,side:T3.DoubleSide})); wr.rotation.x=-Math.PI/2; wr.position.y=2; wk.add(wr);
  wk.visible=false; sc.add(wk);
  const anc=$(mx,'.mx-anc');
  const mk=p=>{ const el=document.createElement('div'); el.className='mx-a'; anc.appendChild(el); const a={el,p,on:false}; this.anchors.push(a); return a; };
  this.L.forEach(L=>{ const s=M.slots[L], a=mk(this.W(s.x,s.y,s.top3+6)); a.el.innerHTML=`<div class="mx-pin" aria-label="Harf ${L}"><b>${L}</b><i></i></div>`; a.b=a.el.firstChild; this.pins[L]=a; });
  for(const k in (M.tags||{})){ const t=M.tags[k], a=mk(this.W(t.p[0],t.p[1],t.h==null?20:t.h)); a.el.innerHTML=`<span class="mx-tag ${t.c||''}">${esc(t.t)}</span>`; this.tags[k]=a; }
  const card=$(mx,'.mx-card'), qs=$(mx,'.mx-qs');
  const fit=()=>{ const w=box.clientWidth,h=box.clientHeight; if(!w||!h) return; R.setSize(w,h,false); cam.aspect=w/h; cam.fov=w<600?50:38; const off=(card.offsetHeight-qs.offsetHeight)/2; cam.setViewOffset(w,h,0,Math.max(0,off*.8),w,h); cam.updateProjectionMatrix(); };
  this.ro=new ResizeObserver(fit); this.ro.observe(box); this.ro.observe(card); fit();
  this.applyCam(); this.v3=new T3.Vector3(); this.last=0;
  this.needle=$(mx,'.mx-comp .nd');
  this.raf=requestAnimationFrame(t=>this.frame(t));
}
show(a,on){ if(!a) return; a.on=on; a.el.classList.toggle('on',on); a.el.style.visibility=on?'visible':'hidden'; }
applyCam(){ this.cam.position.setFromSphericalCoords(this.cur.r,this.cur.phi,this.cur.th).add(this.cur.tg); this.cam.lookAt(this.cur.tg); this.ctl.target.copy(this.cur.tg); }
syncCur(){ const sp=new THREE.Spherical().setFromVector3(this.cam.position.clone().sub(this.ctl.target)); this.cur.tg=this.ctl.target.clone(); this.cur.r=sp.radius; this.cur.phi=sp.phi; this.cur.th=sp.theta; }
camTo(sh,dur){
  if(!sh) return; this.lastShot=sh; if(!this.autoCam) return;
  dur=RM?1:(dur||1700);
  let th=rad(sh.az); while(th-this.cur.th>Math.PI) th-=2*Math.PI; while(th-this.cur.th<-Math.PI) th+=2*Math.PI;
  const k=this.cam.aspect<1.25?Math.pow(1.25/this.cam.aspect,.8):1;
  this.tw={t:performance.now(),dur,a:{tg:this.cur.tg.clone(),r:this.cur.r,phi:this.cur.phi,th:this.cur.th},b:{tg:this.W(sh.p[0],sh.p[1],sh.h||0),r:sh.d*k,phi:rad(sh.pol),th}};
  this.follow=null; this.curRoute=null;
}
drawRoute(n){
  const T3=THREE, pts0=this.M.routes[n]; if(!pts0) return;
  if(this.routes[n]) this.scene.remove(this.routes[n].mesh,this.routes[n].cone);
  const pts=pts0.map(([x,y])=>this.W(x,y,5)), curve=new T3.CatmullRomCurve3(pts,false,'catmullrom',.25);
  const seg=90, rd=10, geo=new T3.TubeGeometry(curve,seg,4.2,rd,false);
  const mat=()=>new T3.MeshPhongMaterial({color:0x2F6FED,emissive:0x0B2E8A});
  const mesh=new T3.Mesh(geo,mat()); geo.setDrawRange(0,0); this.scene.add(mesh);
  const cone=new T3.Mesh(new T3.ConeGeometry(10,20,16),mat()); const end=curve.getPointAt(1), tan=curve.getTangentAt(1);
  cone.position.copy(end).add(tan.clone().multiplyScalar(8)); cone.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),tan); cone.visible=false; this.scene.add(cone);
  const r={mesh,geo,cone,curve,seg,rad:rd,t:performance.now()+(RM?0:450),dur:RM?10:2800,done:false};
  this.routes[n]=r; this.walker.visible=true; this.walker.position.copy(pts[0]).setY(0);
  this.camTo({p:pts0[0],d:340,pol:50,az:this.cur.th*180/Math.PI},800);
  setTimeout(()=>{ if(!this.dead&&this.routes[n]===r&&!r.done&&this.autoCam) this.curRoute=r; },RM?0:820);
}
frame(now){
  if(this.dead) return; this.raf=requestAnimationFrame(t=>this.frame(t));
  const dt=Math.min(60,now-(this.last||now)); this.last=now;
  for(const k in this.routes){ const r=this.routes[k]; if(r.done) continue; const q=Math.max(0,Math.min(1,(now-r.t)/r.dur)), e=ease(q);
    r.geo.setDrawRange(0,Math.floor(e*r.seg)*r.rad*6); const p=r.curve.getPointAt(e); this.walker.position.set(p.x,0,p.z);
    if(r===this.curRoute) this.follow=p;
    if(q>=1){ r.done=true; r.cone.visible=true; if(r===this.curRoute){ this.curRoute=null; this.follow=null; } } }
  this.wring.scale.setScalar(1+.25*Math.sin(now/180));
  const a=this.audio, playing=a&&!a.paused;
  if(this.autoCam){
    const c=this.cur, tw=this.tw;
    if(tw){ const k=Math.min(1,(now-tw.t)/tw.dur), e=ease(k); c.tg.lerpVectors(tw.a.tg,tw.b.tg,e); c.r=tw.a.r+(tw.b.r-tw.a.r)*e; c.phi=tw.a.phi+(tw.b.phi-tw.a.phi)*e; c.th=tw.a.th+(tw.b.th-tw.a.th)*e; if(k>=1) this.tw=null; }
    else{ if(this.follow){ c.tg.x+=(this.follow.x-c.tg.x)*.07; c.tg.z+=(this.follow.z-c.tg.z)*.07; } if(!RM) c.th+=dt*(playing?.00003:.000045); }
    this.applyCam();
  } else this.ctl.update();
  const wl=.6+Math.sin(now/900)*.018; this.waters.forEach(m=>m.material.color.setHSL(.555,.62,wl));
  this.R.render(this.scene,this.cam);
  const el=this.R.domElement, w=el.clientWidth, h=el.clientHeight, v=this.v3;
  for(const an of this.anchors){ if(!an.on) continue; v.copy(an.p).project(this.cam); an.el.style.transform=`translate3d(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px,0)`; an.el.style.visibility=v.z<1?'visible':'hidden'; }
  const th=Math.atan2(this.cam.position.x-this.ctl.target.x,this.cam.position.z-this.ctl.target.z);
  this.needle.setAttribute('transform',`rotate(${(th*180/Math.PI).toFixed(1)})`);
  // ovoz sinxroni
  if(a&&this.stopAt!=null){
    const t=a.currentTime, S0=this.T.script;
    if(playing||this.capI<0){
      const i=Math.max(this.txPlay?0:this.segA,Math.min(this.txPlay?S0.length-1:this.segB,sIdx(S0,t)));
      if(i!==this.capI){ this.capI=i; this.spans=captionInto($(this.root,'.mx-cap'),S0[i]); $(this.root,'.mx-uz').textContent=S0[i].uz; this.wk=-9; }
      this.wk=karaoke(this.spans,S0[i],t,this.wk);
      if(!this.txPlay) while(this.cp<this.cues.length&&this.cues[this.cp].t<=t&&this.cues[this.cp].i<=this.segB){ const c=this.cues[this.cp++]; this.acts(c.a); }
      if(this.q&&!this.txPlay){ const S1=S0[this.segA]; $(this.root,'.mx-prog i').style.setProperty('--p',Math.min(100,Math.max(0,(t-S1.start)/(this.stopAt-S1.start)*100)).toFixed(1)+'%'); }
    }
    if(playing&&t>=this.stopAt){ if(this.txPlay){ a.pause(); this.stopAt=null; this.ui(); } else this.segDone(); }
  }
}
destroy(){
  this.dead=true; cancelAnimationFrame(this.raf); clearTimeout(this.nt); clearTimeout(this.st);
  try{ this.audio.pause(); this.audio.removeAttribute('src'); this.audio.load(); }catch(e){}
  document.removeEventListener('keydown',this.key);
  try{ this.ro.disconnect(); }catch(e){}
  try{ this.ctl.dispose(); this.scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material) [].concat(o.material).forEach(m=>m.dispose()); }); this.R.dispose(); this.R.forceContextLoss(); }catch(e){}
}
}

window.WDMLMap={open,close,_map2d:map2d,_css:css};
})();
