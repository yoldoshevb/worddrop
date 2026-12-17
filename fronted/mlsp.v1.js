/* =====================================================================
   WordDrop — Multilevel Listening · Part 3 (speakerlar) — v1
   ---------------------------------------------------------------------
   Lobbi:   5 ta to'plam · rejim (Mashq / Imtihon) · Darslik · Tuzoq mashqlari
   Tinglash: A–F gaplar, Speaker 1–4 uchun A–F tugmalari (har harf bir marta).
            Mashq: pauza, orqaga, tezlik, speaker tanlash, matn, o'zbekcha.
            Imtihon: ko'rsatma → 30 s o'qish → 4 speaker → yana bir marta, to'xtamaydi.
   Natija:  har speaker kartasi — ovoz so'zma-so'z yonadi; kalit ibora yashil,
            tuzoqlar to'q sariq (bosilsa: qaysi gapga o'xshaydi va nega mos emas),
            o'zbekcha tarjima, ortiqcha 2 gap izohi. «Hammasini ketma-ket».
   Darslik: strategiya, parafraza, his-tuyg'u, signal so'zlar, tuzoq turlari, test.
   Tuzoq mashqlari: 24 ta qisqa klip — «mos» yoki «tuzoq».
   Ma'lumot: ml-sp/index.v1.json, ml-sp/<id>.v1.json (+mp3), ml-sp/guide.v1.json (+mp3)
             tools/mlsp_content.py, tools/mlsp_guide_content.py, tools/mlsp_audio.py (Kokoro)
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLSp) return;
const LS='wd_mlsp_v1', BASE='ml-sp/', HASH='#mlsp';
const LET='ABCDEF';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const fmt=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,'0')}`;
const day=()=>new Date().toLocaleDateString('en-CA');
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const I={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.3"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.3"/></svg>',
  b5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7 6 12l5 5"/><path d="M18 7l-5 5 5 5"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  no:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  vol:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
  trap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19z"/><path d="M12 9.5v5M12 17.6v.2"/></svg>'
};
const ico=(k,s)=>I[k].replace('<svg',`<svg width="${s||20}" height="${s||20}"`);
const FACE=['#F2B48A','#C98B5E','#F5CBA7','#8D5A3B'], SPC=['#2F6FED','#E0702B','#16A34A','#8B5CF6'];
/* speaker avatari: oddiy, xushbichim — bosh, yelka, nutq to'lqini */
const avatar=(i,sz)=>`<svg viewBox="0 0 48 48" width="${sz||44}" height="${sz||44}" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${SPC[i]}" opacity=".14"/><path d="M9 44c1.5-9 7.6-13 15-13s13.5 4 15 13" fill="${SPC[i]}"/><circle cx="24" cy="19" r="8.4" fill="${FACE[i]}"/><path d="M15.6 17.6c.4-6 4.2-9 8.6-9 4.8 0 8.4 3.2 8.2 8.6-2.2-2-5.6-3.2-9-3.2-3 0-5.8 1.4-7.8 3.6z" fill="#2B2018"/><text x="24" y="42.6" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="9" fill="#fff">${i+1}</text></svg>`;

/* =====================================================================
   CSS
   ===================================================================== */
const CSS=`
.spz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;--mb:var(--b6,#2F6FED);--mok:#16A34A;--mbad:#E4484E;--mam:#E0702B;--msoft:var(--b1,#E8F0FF);--sur2:var(--sur,#fff);--ln:var(--line,#E5E9F2);--i5c:var(--i5,#6B7488);--i7c:var(--i7,#31384F)}
.spz *{box-sizing:border-box;min-width:0}.spz [hidden]{display:none!important}
.spz button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
.spz :focus-visible{outline:2px solid var(--mb);outline-offset:2px}
.sp-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:var(--sur2);border-bottom:1px solid var(--ln);flex:none}
.sp-ib{width:44px;height:44px;border:none;border-radius:12px;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
.sp-ib:hover{background:var(--ln)}.sp-ib svg{width:22px;height:22px}
.sp-tt{flex:1;line-height:1.2}.sp-tt small{display:block;font-size:12px;color:var(--i5c);font-weight:600}.sp-tt b{font-size:16px;font-weight:800;letter-spacing:-.01em}
.sp-pill{font-size:12.5px;font-weight:700;padding:6px 11px;border-radius:99px;background:var(--msoft);color:var(--mb);white-space:nowrap}
.sp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid var(--ln);background:var(--sur2);border-radius:14px;min-height:46px;padding:0 18px;font-size:15px;font-weight:700;cursor:pointer}
.sp-btn.pri{background:var(--mb);border-color:var(--mb);color:#fff}.sp-btn.dark{background:var(--i9,#12172B);border-color:var(--i9,#12172B);color:var(--sur2)}
.sp-btn:disabled{opacity:.45;cursor:default}.sp-btn svg{width:18px;height:18px}
.sp-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.sp-wrap{max-width:1000px;margin:0 auto;padding:22px 18px calc(48px + env(safe-area-inset-bottom,0px))}
/* lobbi */
.sp-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:24px;align-items:center;background:var(--sur2);border:1px solid var(--ln);border-radius:24px;padding:24px;overflow:hidden}
.sp-hero h1{font-size:clamp(25px,3.4vw,34px);line-height:1.08;font-weight:800;letter-spacing:-.025em;margin:6px 0 10px}
.sp-hero p{color:var(--i7c);font-size:15px;line-height:1.55;margin:0}
.sp-kick{font-size:12.5px;font-weight:700;color:var(--mb)}
.sp-art{border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#EEF4FF,#F8FAFF);border:1px solid var(--ln)}.sp-art svg{display:block;width:100%;height:auto}
.sp-h2{font-size:17px;font-weight:800;margin:28px 0 12px;display:flex;align-items:center;gap:8px}
.sp-sets{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.sp-set{display:flex;flex-direction:column;gap:10px;text-align:left;background:var(--sur2);border:2px solid var(--ln);border-radius:18px;padding:16px;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.sp-set:hover{box-shadow:0 8px 22px rgba(18,23,43,.07)}.sp-set[aria-pressed=true]{border-color:var(--mb);box-shadow:0 0 0 4px var(--msoft)}
.sp-set .hd{display:flex;align-items:center;gap:12px}.sp-set .n{width:42px;height:42px;border-radius:13px;background:var(--msoft);color:var(--mb);display:grid;place-items:center;font-weight:800;font-size:17px;flex:none}
.sp-set b{display:block;font-size:16px;line-height:1.25}.sp-set small{display:block;color:var(--i5c);font-size:13px;margin-top:2px}
.sp-set .av{display:flex;gap:4px}.sp-set .ft{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:var(--i5c);font-weight:600}
.sp-set .sc{font-size:13px;font-weight:800;color:var(--i9,#12172B)}.sp-set .sc.full{color:var(--mok)}
.sp-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sp-mode{text-align:left;background:var(--sur2);border:2px solid var(--ln);border-radius:18px;padding:14px 16px;cursor:pointer}
.sp-mode[aria-pressed=true]{border-color:var(--mb);background:var(--msoft)}
.sp-mode b{display:flex;align-items:center;gap:8px;font-size:15.5px}.sp-mode b i{width:10px;height:10px;border-radius:50%;border:2px solid var(--ln)}
.sp-mode[aria-pressed=true] b i{background:var(--mb);border-color:var(--mb)}
.sp-mode span{display:block;color:var(--i7c);font-size:13.5px;line-height:1.45;margin-top:6px}
.sp-start{width:100%;margin-top:14px;min-height:54px;font-size:16.5px}
.sp-more{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.sp-mc{display:flex;gap:14px;align-items:center;text-align:left;border:0;border-radius:20px;padding:16px 18px;cursor:pointer;background:var(--i9,#12172B);color:var(--sur2)}
.sp-mc.tr{background:#FFF4EC;color:#5A2A0C;border:1.5px solid #F7C9A6}
.sp-mc .ic{flex:none;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:rgba(255,255,255,.12)}.sp-mc.tr .ic{background:#FFE2CC;color:#C2410C}
.sp-mc .ic svg{width:28px;height:28px}.sp-mc b{display:block;font-size:17px}.sp-mc small{display:block;opacity:.8;font-size:13.5px;line-height:1.45;margin-top:3px}
.sp-how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}
.sp-how li{background:var(--sur2);border:1px solid var(--ln);border-radius:16px;padding:14px;font-size:13.5px;line-height:1.45;color:var(--i7c)}
.sp-how b{display:block;color:var(--i9,#12172B);font-size:14.5px;margin-bottom:3px}
@media(max-width:760px){.sp-hero{grid-template-columns:1fr;padding:18px}.sp-modes,.sp-more,.sp-how{grid-template-columns:1fr}}
/* tinglash */
.st{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 410px;min-height:0}
@media(max-width:980px){.st{display:block;overflow-y:auto;-webkit-overflow-scrolling:touch}}
.st-l{overflow-y:auto;padding:18px;min-height:0}.st-r{border-left:1px solid var(--ln);background:var(--sur2);display:flex;flex-direction:column;min-height:0}
@media(max-width:980px){.st-l{overflow:visible;padding:12px}.st-r{border-left:0;border-top:1px solid var(--ln)}}
.st-ins{font-size:14px;color:var(--i7c);line-height:1.5;margin:0 0 12px}.st-ins b{color:var(--i9,#12172B)}
.st-opts{background:var(--sur2);border:1px solid var(--ln);border-radius:20px;overflow:hidden}
.st-opt{display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;align-items:start;padding:13px 16px;border-top:1px solid var(--ln)}
.st-opt:first-child{border-top:0}.st-opt .L{width:34px;height:34px;border-radius:10px;background:var(--i9,#12172B);color:var(--sur2);display:grid;place-items:center;font-weight:800;font-size:15px}
.st-opt p{margin:6px 0 0;font-size:16px;line-height:1.45;font-weight:500}.st-opt .uz{display:block;color:var(--i5c);font-size:13.5px;margin-top:3px;font-weight:500}
.st-opt.used .L{background:var(--mb)}.st-opt .who{display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle}
.st-opt .who i{font-style:normal;font-size:11px;font-weight:800;background:var(--msoft);color:var(--mb);border-radius:6px;padding:2px 6px}
.st-tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.st-tg{border:1.5px solid var(--ln);background:var(--sur2);border-radius:99px;min-height:38px;padding:0 14px;font-size:13.5px;font-weight:700;cursor:pointer}
.st-tg[aria-pressed=true]{background:var(--i9,#12172B);border-color:var(--i9,#12172B);color:var(--sur2)}
.st-scr{margin-top:12px;background:var(--sur2);border:1px solid var(--ln);border-radius:18px;padding:14px 16px;font-size:16px;line-height:1.7}
.st-scr .hd{font-size:12.5px;font-weight:800;color:var(--i5c);margin-bottom:4px}
.st-ans{flex:1;overflow-y:auto;padding:16px}
@media(max-width:980px){.st-ans{overflow:visible;padding:12px}}
.st-sp{border:1.5px solid var(--ln);border-radius:18px;padding:12px;margin-bottom:10px;background:var(--sur2);transition:border-color .2s,box-shadow .2s}
.st-sp.now{border-color:var(--mb);box-shadow:0 0 0 4px var(--msoft)}
.st-sp .hd{display:flex;align-items:center;gap:10px;margin-bottom:10px}.st-sp .hd b{font-size:15.5px}.st-sp .hd small{display:block;font-size:12px;color:var(--i5c);font-weight:600}
.st-sp .hd .q{margin-left:auto;font-size:12px;font-weight:800;color:var(--i5c);background:var(--bg,#F6F8FC);border-radius:8px;padding:4px 8px}
.st-sp .eq{display:none;gap:2px;align-items:flex-end;height:14px;margin-left:4px}.st-sp.now .eq{display:inline-flex}
.st-sp .eq i{width:3px;background:var(--mb);border-radius:2px;animation:speq .9s ease-in-out infinite}.st-sp .eq i:nth-child(2){animation-delay:.15s}.st-sp .eq i:nth-child(3){animation-delay:.3s}
@keyframes speq{0%,100%{height:4px}50%{height:14px}}
.st-ch{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.st-c{min-height:46px;border-radius:12px;border:1.5px solid var(--ln);background:var(--sur2);font-size:17px;font-weight:800;cursor:pointer;position:relative}
.st-c:hover{border-color:var(--mb)}.st-c.on{background:var(--mb);border-color:var(--mb);color:#fff}
.st-c.tk:not(.on){color:var(--i5c);background:var(--bg,#F6F8FC)}.st-c.tk:not(.on)::after{content:'';position:absolute;right:5px;top:5px;width:6px;height:6px;border-radius:50%;background:var(--mb);opacity:.55}
.st-foot{padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--ln);display:flex;gap:8px;align-items:center;background:var(--sur2)}
.st-foot .cnt{font-size:13px;color:var(--i5c);font-weight:700;flex:1}
@media(max-width:980px){.st-foot{position:sticky;bottom:0}}
/* pleer */
.pl{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--i9,#12172B);color:var(--sur2);flex:none}
.pl .pb{width:46px;height:46px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.pl .pb svg{width:22px;height:22px}
.pl .sb{width:40px;height:40px;border-radius:12px;border:0;background:rgba(255,255,255,.1);color:var(--sur2);display:grid;place-items:center;cursor:pointer;flex:none;font-weight:800;font-size:12.5px}.pl .sb svg{width:18px;height:18px}
.pl .tr{flex:1;display:flex;flex-direction:column;gap:6px}
.pl .lb{display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;opacity:.9}
.pl .bar{position:relative;height:26px;cursor:pointer}
.pl .bar .bg{position:absolute;left:0;right:0;top:11px;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}
.pl .bar .fg{position:absolute;left:0;top:11px;height:4px;border-radius:2px;background:var(--mb)}
.pl .bar .mk{position:absolute;top:2px;transform:translateX(-50%);font-size:10.5px;font-weight:800;background:rgba(255,255,255,.14);border-radius:6px;padding:1px 5px;border:0;color:inherit;cursor:pointer}
.pl .bar .mk.on{background:var(--mb)}
.ban{display:flex;align-items:center;gap:12px;background:var(--i9,#12172B);color:var(--sur2);padding:10px 14px;flex:none;font-size:14.5px;font-weight:600}
.ban b{font-size:24px;font-variant-numeric:tabular-nums;min-width:44px}.ban span{flex:1}
.ban button{border:0;background:var(--sur2);color:var(--i9,#12172B);border-radius:10px;min-height:40px;padding:0 14px;font-weight:700;cursor:pointer}
/* karaoke */
.kw{border-radius:4px;transition:background .12s,color .12s}.kw.on{background:var(--mb);color:#fff}
.kfut .kw{color:var(--i5c)}.kfut .kw.past{color:var(--i9,#12172B)}.kfut .kw.on{color:#fff}
.mk-k{background:linear-gradient(transparent 62%,rgba(22,163,74,.28) 0);border-radius:2px}
.mk-t{background:linear-gradient(transparent 62%,rgba(224,112,43,.32) 0);border-radius:2px;cursor:pointer}
.mk-t.sel{background:rgba(224,112,43,.25)}
.tg{display:inline-block;font-size:10.5px;font-weight:800;border-radius:6px;padding:1px 5px;margin:0 2px;vertical-align:2px;line-height:1.3}
.tg.k{background:var(--mok);color:#fff}.tg.t{background:var(--mam);color:#fff}
/* natija */
.rs-hd{display:flex;align-items:center;gap:18px;background:var(--sur2);border:1px solid var(--ln);border-radius:24px;padding:20px}
.rs-sc{width:96px;height:96px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:800;font-size:28px;background:conic-gradient(var(--mok) calc(var(--p)*1%),var(--ln) 0)}
.rs-sc span{width:78px;height:78px;border-radius:50%;background:var(--sur2);display:grid;place-items:center}
.rs-hd h2{margin:0 0 4px;font-size:22px}.rs-hd p{margin:0;color:var(--i7c);font-size:14.5px;line-height:1.5}
.rs-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.rs-tab{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}
.rs-tab div{background:var(--sur2);border:1.5px solid var(--ln);border-radius:14px;padding:10px;text-align:center;font-size:12.5px;font-weight:700;color:var(--i5c)}
.rs-tab div b{display:block;font-size:20px;color:var(--i9,#12172B);margin-top:2px}.rs-tab div.ok{border-color:#A7E0BC;background:#F0FBF4}.rs-tab div.bad{border-color:#F5B5B7;background:#FFF5F5}
.rs-tab div b s{color:var(--mbad);font-size:15px;margin-right:4px}.rs-tab .sn{display:none}
@media(max-width:600px){.rs-hd{flex-direction:column;align-items:flex-start;gap:12px;padding:16px}.rs-sc{width:80px;height:80px;font-size:24px}.rs-sc span{width:64px;height:64px}.rs-hd h2{font-size:19px}.rs-acts .sp-btn{flex:1 1 auto}.rs-tab .sw{display:none}.rs-tab .sn{display:inline}.ex{padding:13px}.ex-hd{flex-wrap:wrap;gap:10px}.ex-hd .tx{flex:1 1 150px}.ex-hd svg[width="46"]{width:38px;height:38px}.ex-tx{font-size:16px}}
.ex{background:var(--sur2);border:1.5px solid var(--ln);border-radius:22px;padding:16px;margin-top:14px;transition:border-color .2s,box-shadow .2s}
.ex.now{border-color:var(--mb);box-shadow:0 0 0 4px var(--msoft)}
.ex-hd{display:flex;align-items:center;gap:12px}.ex-hd .tx{flex:1}.ex-hd b{font-size:17px;display:block}.ex-hd small{font-size:13px;color:var(--i5c);font-weight:600}
.ex-v{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:13.5px;border-radius:99px;padding:6px 11px}
.ex-v.ok{background:#E3F7EA;color:#0E7A3E}.ex-v.bad{background:#FDE7E8;color:#B4232A}.ex-v svg{width:15px;height:15px}
.ex-pb{width:48px;height:48px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.ex-pb svg{width:22px;height:22px}
.ex-st{margin-top:12px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;background:#F0FBF4;border:1px solid #BDE8CC;border-radius:14px;padding:10px 12px}
.ex-st .L{width:30px;height:30px;border-radius:9px;background:var(--mok);color:#fff;display:grid;place-items:center;font-weight:800}
.ex-st p{margin:0;font-size:15px;font-weight:600;line-height:1.4}.ex-st small{display:block;color:#2F6A47;font-size:13px;font-weight:500;margin-top:2px}
.ex-tx{margin-top:12px;font-size:17px;line-height:1.75;padding:2px 2px}
.ex-why{margin-top:10px;font-size:14.5px;line-height:1.55;color:var(--i7c);background:var(--bg,#F6F8FC);border-radius:14px;padding:11px 13px}
.ex-why b{color:var(--i9,#12172B)}.ex-why.no{background:#FFF5F5;color:#7A1F24}.ex-why.no b{color:#B4232A}body.dark .ex-why.no{background:#2E1416;color:#F5C2C4}body.dark .ex-why.no b{color:#FF9CA0}
.ex-trs{margin-top:10px;display:grid;gap:8px}
.ex-tr{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;border:1px solid #F7C9A6;background:#FFF8F2;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.5;color:#5A2A0C;cursor:pointer}
.ex-tr .L{min-width:30px;height:30px;border-radius:9px;background:var(--mam);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;padding:0 6px}
.ex-tr q{font-style:italic;font-weight:600;color:#3A1A06}.ex-tr.sel{box-shadow:0 0 0 3px rgba(224,112,43,.3)}
.ex-uz{margin-top:8px}.ex-uz summary{cursor:pointer;font-size:13.5px;font-weight:700;color:var(--mb);padding:6px 0}.ex-uz p{margin:4px 0 0;font-size:14.5px;line-height:1.6;color:var(--i7c)}
.ex-extra{margin-top:14px;background:#FFF8F2;border:1.5px solid #F7C9A6;border-radius:22px;padding:16px}
.ex-extra h3{margin:0 0 8px;font-size:16px}.ex-extra .r{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;margin-top:10px;font-size:14.5px;line-height:1.5}
.ex-extra .r .L{width:30px;height:30px;border-radius:9px;background:#5A2A0C;color:#fff;display:grid;place-items:center;font-weight:800}
.ex-extra .r p{margin:0}.ex-extra .r p i{display:block;color:#7A4A2A;font-style:normal;font-weight:600}
.leg{display:flex;flex-wrap:wrap;gap:10px 18px;font-size:13px;font-weight:600;color:var(--i7c);margin-top:12px}
.leg span{display:inline-flex;align-items:center;gap:7px}.leg i{width:22px;height:10px;border-radius:3px;display:inline-block}
/* darslik */
.gd-tabs{display:flex;gap:6px;overflow-x:auto;padding:10px 12px;background:var(--sur2);border-bottom:1px solid var(--ln);flex:none;scrollbar-width:none}
.gd-tabs::-webkit-scrollbar{display:none}
.gd-tab{flex:none;border:1.5px solid var(--ln);background:var(--sur2);border-radius:99px;min-height:40px;padding:0 15px;font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:7px}
.gd-tab[aria-selected=true]{background:var(--i9,#12172B);border-color:var(--i9,#12172B);color:var(--sur2)}
.gd-tab i{font-style:normal;font-size:11.5px;background:var(--msoft);color:var(--mb);border-radius:99px;padding:1px 7px}
.gd-h{display:flex;flex-direction:column;gap:2px;margin-bottom:16px}.gd-h h2{margin:0;font-size:24px;letter-spacing:-.02em}.gd-h h2 small{font-size:15px;color:var(--i5c);font-weight:600;margin-left:6px}
.gd-h p{margin:6px 0 0;color:var(--i7c);font-size:14.5px;line-height:1.5;max-width:760px}
.gd-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.gd-step{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;background:var(--sur2);border:1px solid var(--ln);border-radius:18px;padding:16px}
.gd-step .n{width:40px;height:40px;border-radius:12px;background:var(--mb);color:#fff;display:grid;place-items:center;font-weight:800;font-size:17px}
.gd-step b{display:block;font-size:15.5px;margin-bottom:4px}.gd-step p{margin:0;font-size:14px;line-height:1.55;color:var(--i7c)}
.gd-demo{margin-top:16px;background:var(--sur2);border:1px solid var(--ln);border-radius:22px;padding:18px}
.gd-demo h3{margin:0 0 4px;font-size:17px}.gd-demo>p{margin:0 0 12px;color:var(--i7c);font-size:14px}
.pp{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.pp-c{background:var(--sur2);border:1.5px solid var(--ln);border-radius:20px;padding:14px;display:flex;flex-direction:column;gap:10px}
.pp-c.seen{border-color:#BDE8CC}
.pp-q{display:flex;gap:10px;align-items:flex-start}.pp-q .tag{flex:none;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;color:var(--i5c);background:var(--bg,#F6F8FC);border-radius:8px;padding:4px 7px;margin-top:2px}
.pp-q p{margin:0;font-size:16px;font-weight:700;line-height:1.4}
.pp-a{display:flex;gap:10px;align-items:center;background:var(--msoft);border-radius:14px;padding:8px 10px}
.pp-a .pb{width:40px;height:40px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.pp-a .pb svg{width:18px;height:18px}
.pp-a .h{font-size:15px;line-height:1.45;font-style:italic}.pp-a .h.hid{filter:blur(5px);user-select:none;cursor:pointer}
.pp-n{font-size:13.5px;color:var(--i7c);line-height:1.45}.pp-n b{color:var(--mok)}
.fl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.fl-c{background:var(--sur2);border:1.5px solid var(--ln);border-radius:20px;padding:14px;display:flex;flex-direction:column;gap:8px}
.fl-c .t{display:flex;align-items:center;gap:10px}.fl-c .t b{font-size:19px;letter-spacing:-.01em;flex:1}
.fl-c .sb{width:36px;height:36px;border-radius:50%;border:0;background:var(--msoft);color:var(--mb);display:grid;place-items:center;cursor:pointer;flex:none}.fl-c .sb svg{width:17px;height:17px}
.fl-c .uz{font-size:14px;color:var(--i5c);font-weight:600}
.fl-c .sy{display:flex;flex-wrap:wrap;gap:5px}.fl-c .sy i{font-style:normal;font-size:12.5px;font-weight:700;background:#F0FBF4;color:#0E7A3E;border:1px solid #BDE8CC;border-radius:8px;padding:3px 7px}
.fl-c .ex{all:unset;display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.45;font-style:italic;color:var(--i7c);cursor:pointer;border-top:1px dashed var(--ln);padding-top:8px;margin-top:2px}
.fl-c .ex svg{flex:none;width:16px;height:16px;color:var(--mb);margin-top:2px}
.sg{display:grid;gap:10px}
.sg-r{display:grid;grid-template-columns:200px minmax(0,1fr) auto;gap:14px;align-items:center;background:var(--sur2);border:1.5px solid var(--ln);border-radius:18px;padding:12px 14px}
.sg-r b{font-size:17px;color:var(--mb)}.sg-r p{margin:0;font-size:14px;color:var(--i7c);line-height:1.45}.sg-r p i{display:block;color:var(--i9,#12172B);font-weight:600;margin-top:3px}
.sg-r .pb{width:42px;height:42px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer}.sg-r .pb svg{width:18px;height:18px}
@media(max-width:640px){.sg-r{grid-template-columns:minmax(0,1fr) auto}.sg-r b{grid-column:1/-1}}
.tp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tp-c{background:var(--sur2);border:1.5px solid var(--ln);border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:10px}
.tp-c .hd{display:flex;align-items:center;gap:10px}.tp-c .hd .n{width:34px;height:34px;border-radius:10px;background:#FFE2CC;color:#C2410C;display:grid;place-items:center;font-weight:800}
.tp-c .hd b{font-size:16.5px}.tp-c>p{margin:0;font-size:14px;color:var(--i7c);line-height:1.5}
.tp-ex{background:var(--bg,#F6F8FC);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px}
.tp-ex .ts{font-size:14.5px;font-weight:700}.tp-ex .ts span{font-size:11px;font-weight:800;color:var(--i5c);text-transform:uppercase;letter-spacing:.04em;margin-right:6px}
.tp-ex .au{display:flex;gap:10px;align-items:center}.tp-ex .au .pb{width:40px;height:40px;border-radius:50%;border:0;background:var(--mam);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.tp-ex .au .pb svg{width:18px;height:18px}
.tp-ex .au q{font-size:14.5px;line-height:1.5;font-style:italic}
.tp-ex .vd{font-size:13.5px;line-height:1.5;color:#7A2E06;background:#FFF1E6;border-radius:10px;padding:8px 10px}.tp-ex .vd b{color:#C2410C}
@media(max-width:760px){.gd-steps,.tp{grid-template-columns:1fr}}
/* test / tuzoq mashqi */
.qz{max-width:680px;margin:0 auto}
.qz-pr{display:flex;align-items:center;gap:12px;margin-bottom:14px}.qz-pr .bar{flex:1;height:8px;border-radius:4px;background:var(--ln);overflow:hidden}.qz-pr .bar i{display:block;height:100%;background:var(--mb);border-radius:4px;transition:width .3s}
.qz-pr span{font-size:13px;font-weight:800;color:var(--i5c)}
.qz-card{background:var(--sur2);border:1.5px solid var(--ln);border-radius:24px;padding:20px}
.qz-k{font-size:12px;font-weight:800;color:var(--i5c);text-transform:uppercase;letter-spacing:.05em}
.qz-st{font-size:clamp(20px,3vw,26px);font-weight:800;line-height:1.3;letter-spacing:-.015em;margin:6px 0 16px}
.qz-play{display:flex;align-items:center;gap:14px;background:var(--msoft);border-radius:18px;padding:12px 14px}
.qz-play .pb{width:56px;height:56px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.qz-play .pb svg{width:24px;height:24px}
.qz-play .tx{font-size:15px;line-height:1.5;color:var(--i7c)}.qz-play .tx.rev{color:var(--i9,#12172B);font-style:italic;font-size:16px}
.qz-bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.qz-b{min-height:64px;border-radius:18px;border:2px solid var(--ln);background:var(--sur2);font-size:17px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.qz-b svg{width:22px;height:22px}.qz-b.y{color:#0E7A3E}.qz-b.n{color:#C2410C}
.qz-b.y:hover{border-color:var(--mok)}.qz-b.n:hover{border-color:var(--mam)}
.qz-b.right{background:var(--mok);border-color:var(--mok);color:#fff}.qz-b.wrong{background:var(--mbad);border-color:var(--mbad);color:#fff}
.qz-b:disabled{cursor:default}
.qz-fb{margin-top:14px;border-radius:18px;padding:14px;font-size:15px;line-height:1.55}
.qz-fb.ok{background:#E9F8EF;color:#0E5A30}.qz-fb.bad{background:#FFF1E6;color:#6B2A06}
.qz-fb b{display:block;font-size:16px;margin-bottom:4px}.qz-fb .ty{display:inline-block;font-size:12px;font-weight:800;background:var(--mam);color:#fff;border-radius:8px;padding:3px 8px;margin-bottom:6px}
.qz-opts{display:grid;gap:8px;margin-top:16px}
.qz-o{text-align:left;min-height:56px;border-radius:16px;border:2px solid var(--ln);background:var(--sur2);font-size:15.5px;font-weight:700;padding:10px 14px;cursor:pointer;line-height:1.35}
.qz-o:hover{border-color:var(--mb)}.qz-o.right{background:#E9F8EF;border-color:var(--mok);color:#0E5A30}.qz-o.wrong{background:#FDE7E8;border-color:var(--mbad);color:#8E1C22}
.qz-nx{width:100%;margin-top:14px}
.qz-end{text-align:center;padding:28px 18px}.qz-end .big{font-size:56px;font-weight:800;letter-spacing:-.03em}.qz-end p{color:var(--i7c);font-size:15px}
body.dark .ex-st{background:#10291B;border-color:#1F5A37}body.dark .ex-st small{color:#9FD9B5}
body.dark .ex-tr,body.dark .ex-extra{background:#2A1A10;border-color:#6B3A1A;color:#F5D2B8}body.dark .ex-tr q{color:#FFE7D4}body.dark .ex-extra .r .L{background:#C2410C}body.dark .ex-extra .r p i{color:#F0B98F}
body.dark .sp-mc.tr{background:#2A1A10;color:#F5D2B8;border-color:#6B3A1A}
body.dark .tp-ex .vd{background:#2A1A10;color:#F5D2B8}body.dark .qz-fb.ok{background:#10291B;color:#BFEACE}body.dark .qz-fb.bad{background:#2A1A10;color:#F5D2B8}
body.dark .rs-tab div.ok{background:#10291B;border-color:#1F5A37}body.dark .rs-tab div.bad{background:#2E1416;border-color:#6B2A2E}
body.dark .fl-c .sy i{background:#10291B;color:#9FD9B5;border-color:#1F5A37}body.dark .ex-v.ok{background:#10291B;color:#9FD9B5}body.dark .ex-v.bad{background:#2E1416;color:#F5A8AB}
`;
function css(){ const o=document.getElementById('spCss'); if(o&&o.dataset.v==='1') return; if(o) o.remove(); const s=document.createElement('style'); s.id='spCss'; s.dataset.v='1'; s.textContent=CSS; document.head.appendChild(s); }

/* =====================================================================
   SAQLASH / XP
   ===================================================================== */
function store(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function save(d){ try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){} }
function xp(n){ if(!n) return; try{ if(typeof addXP==='function') addXP(n); }catch(e){} }
function record(id,mode,score){ const d=store(); const r=(d.sets=d.sets||{})[id]||(d.sets[id]={});
  r.best=Math.max(r.best||0,score); r.last=score; let x=0; const k='xp_'+mode;
  if(r[k]!==day()&&score>0){ x=score*(mode==='exam'?6:4); r[k]=day(); } save(d); xp(x); return x; }
function dailyXP(key,n){ const d=store(); d.xp=d.xp||{}; if(d.xp[key]===day()||!n) return 0; d.xp[key]=day(); save(d); xp(n); return n; }

/* =====================================================================
   AUDIO — blob orqali (aniq siljitish), oraliq ijrosi
   ===================================================================== */
class Clip{
  constructor(src){ this.a=new Audio(); this.a.preload='auto'; this.a.src=src; this.stopAt=null; this.raf=0; this.on=null; this.end=null; }
  play(t0,t1,{on,end,rate}={}){ const a=this.a; this.stop(true); this.stopAt=t1; this.on=on||null; this.end=end||null; a.playbackRate=rate||1;
    a.currentTime=t0; const p=a.play(); if(p&&p.catch) p.catch(()=>{}); this.tick(); }
  tick(){ cancelAnimationFrame(this.raf); const f=()=>{ const a=this.a, t=a.currentTime; if(this.on) this.on(t);
      if(this.stopAt!=null&&t>=this.stopAt){ a.pause(); const e=this.end; this.stopAt=null; this.on=null; this.end=null; if(e) e(); return; }
      if(a.paused&&a.ended){ const e=this.end; this.end=null; if(e) e(); return; }
      this.raf=requestAnimationFrame(f); }; this.raf=requestAnimationFrame(f); }
  pause(){ this.a.pause(); cancelAnimationFrame(this.raf); }
  resume(){ const p=this.a.play(); if(p&&p.catch) p.catch(()=>{}); this.tick(); }
  stop(silent){ this.a.pause(); cancelAnimationFrame(this.raf); if(!silent){ this.stopAt=null; this.on=null; this.end=null; } }
  get playing(){ return !this.a.paused; }
  destroy(){ this.stop(); try{ this.a.removeAttribute('src'); this.a.load(); }catch(e){} }
}
async function blobURL(url,prog){
  const r=await fetch(url); if(!r.ok) throw new Error('audio');
  const len=+r.headers.get('content-length')||0; if(!r.body||!len||!prog) return URL.createObjectURL(await r.blob());
  const rd=r.body.getReader(), ch=[]; let got=0; for(;;){ const {done,value}=await rd.read(); if(done) break; ch.push(value); got+=value.length; prog(got/len); }
  return URL.createObjectURL(new Blob(ch,{type:'audio/mpeg'}));
}

/* =====================================================================
   MATNNI BELGILASH — so'zlar (karaoke) + kalit / tuzoq oraliqlari
   ===================================================================== */
function marked(S,{marks=true}={}){
  const t=S.t, R=[]; // [a,b,cls,data]
  if(marks){ (S.key||[]).forEach(p=>{ const i=t.indexOf(p); if(i>=0) R.push([i,i+p.length,'k',-1]); });
    (S.traps||[]).forEach((tr,j)=>{ const i=t.indexOf(tr.p); if(i>=0) R.push([i,i+tr.p.length,'t',j]); }); }
  const cls=(a,b)=>{ for(const r of R) if(a<r[1]&&b>r[0]) return r; return null; };
  const ends=new Set(R.map(r=>r[1])); let h='', pos=0, wi=0;
  const W=S.w||[];
  const put=(a,b,isW)=>{ if(a>=b) return; const r=cls(a,b); const txt=esc(t.slice(a,b));
    const c=r?(r[2]==='k'?' mk-k':` mk-t" data-tr="${r[3]}`):'';
    h+= isW?`<span class="kw${c}" data-i="${wi}">${txt}</span>`:(r?`<span class="${c.trim()}">${txt}</span>`:txt); };
  for(const w of W){ // so'z orasidagi bo'shliqlarni oraliq chegaralarida bo'lamiz
    let a=pos; const cuts=[...R.flatMap(r=>[r[0],r[1]])].filter(x=>x>a&&x<w[0]).sort((x,y)=>x-y);
    for(const c of cuts){ put(a,c,false); a=c; if(ends.has(c)) h+=tagAt(c); }
    put(a,w[0],false); put(w[0],w[1],true); wi++; pos=w[1]; if(ends.has(pos)) h+=tagAt(pos); }
  put(pos,t.length,false);
  function tagAt(c){ const r=R.find(r=>r[1]===c); if(!r) return ''; return r[2]==='k'?`<span class="tg k">${LET[S.a]}</span>`:`<span class="tg t">${r[3]==null||S.traps[r[3]].o==null?'!':LET[S.traps[r[3]].o]}</span>`; }
  return h;
}
function karaokeOn(root,W,t){ // W=[[a,b,t0,t1],...]
  const sp=root._kw||(root._kw=$$(root,'.kw')); let cur=-1;
  for(let i=0;i<W.length;i++){ if(t>=W[i][2]-.02) cur=i; else break; }
  if(cur===root._cur) return; root._cur=cur;
  sp.forEach((s,i)=>{ s.classList.toggle('on',i===cur); s.classList.toggle('past',i<cur); });
}
function karaokeOff(root){ (root._kw||$$(root,'.kw')).forEach(s=>s.classList.remove('on','past')); root._cur=-2; }

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,index:null,sel:null,mode:'practice',view:null,cache:{},guide:null};
async function open(o){ o=o||{}; css(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='spz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdsp:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop); lobby(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill();
  for(const k in S.cache){ const c=S.cache[k]; if(c&&c.src) try{ URL.revokeObjectURL(c.src); }catch(e){} } S.cache={}; S.guide=null;
  if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub,right){ return `<div class="sp-top"><button class="sp-ib" data-back aria-label="Orqaga">${I.back}</button><div class="sp-tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div>${right||''}</div>`; }

async function loadIndex(){ if(S.index) return S.index; try{ S.index=(await (await fetch(BASE+'index.v1.json',{cache:'no-cache'})).json()).tests; }catch(e){ S.index=null; } return S.index; }
async function loadSet(meta,prog){ if(S.cache[meta.id]) return S.cache[meta.id];
  const T=await (await fetch(meta.file)).json(); T.src=await blobURL(T.audio,prog); S.cache[meta.id]=T; return T; }
async function loadGuide(prog){ if(S.guide) return S.guide; const G=await (await fetch(BASE+'guide.v1.json')).json(); G.src=await blobURL(G.audio,prog); S.guide=G; return G; }

/* =====================================================================
   LOBBI
   ===================================================================== */
const MODES={practice:{t:'Mashq',d:"Pauza, orqaga qaytish, tezlik, speakerni tanlash, matn va o'zbekcha tarjima."},
  exam:{t:'Imtihon sharoiti',d:"Ko'rsatma, 30 soniya o'qish, 4 speaker ikki marta — to'xtatib bo'lmaydi, matnsiz."}};
const HERO_ART=`<svg viewBox="0 0 360 230" role="img" aria-label="4 speaker va A–F gaplar"><defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#2F6FED"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs>
${[0,1,2,3].map(i=>`<g transform="translate(18 ${16+i*52})">${avatar(i,42).replace('<svg ','<svg x="0" y="0" ')}<rect x="52" y="6" width="${[96,80,104,88][i]}" height="30" rx="15" fill="#fff" stroke="#DCE3F0"/>${[0,1,2,3,4].map(k=>`<rect x="${64+k*8}" y="${21-[5,9,6,11,4][(k+i)%5]/1}" width="4" height="${[10,18,12,22,8][(k+i)%5]}" rx="2" fill="${SPC[i]}" opacity=".85"/>`).join('')}</g>`).join('')}
${[0,1,2,3,4,5].map(k=>`<g transform="translate(252 ${12+k*35})"><rect width="92" height="28" rx="9" fill="${[4,2,1,5].includes(k)?'#fff':'#F3F5F9'}" stroke="${[4,2,1,5].includes(k)?'#C9D6F2':'#E2E6EE'}"/><rect x="5" y="5" width="18" height="18" rx="5" fill="#12172B"/><text x="14" y="15" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#fff">${LET[k]}</text><rect x="30" y="9" width="${[50,40,54,44,48,36][k]}" height="4" rx="2" fill="#C5CDDA"/><rect x="30" y="16" width="${[30,46,26,40,22,34][k]}" height="4" rx="2" fill="#DDE2EA"/></g>`).join('')}
${[[0,4],[1,2],[2,1],[3,5]].map(([i,k])=>`<path d="M${70+[96,80,104,88][i]+2} ${37+i*52}C220 ${37+i*52} 220 ${26+k*35} 250 ${26+k*35}" fill="none" stroke="${SPC[i]}" stroke-width="2.4" stroke-dasharray="${i===3?'5 5':'0'}" opacity=".9"/><circle cx="250" cy="${26+k*35}" r="3.6" fill="${SPC[i]}"/>`).join('')}</svg>`;
async function lobby(){
  kill(); const el=S.el; if(!el) return;
  el.innerHTML=top('Part 3 · Speakerlar','Multilevel · Listening')+`<div class="sp-sc"><div class="sp-wrap">
   <section class="sp-hero"><div><div class="sp-kick">Savollar 15–18 · 4 speaker · 6 gap (A–F)</div><h1>Kim nima dedi? Parafraza va tuzoqlarni taniymiz</h1>
     <p>Imtihondagidek tinglang va har speakerga bitta gapni tanlang. Topshirgach, har speakerning ovozi so'zma-so'z qayta yonadi: javobni isbotlovchi ibora <b style="color:var(--mok)">yashil</b>, tuzoqlar <b style="color:var(--mam)">to'q sariq</b> bilan belgilanadi va o'zbekcha tushuntiriladi.</p></div>
     <div class="sp-art">${HERO_ART}</div></section>
   <h2 class="sp-h2">Mashq to'plamlari</h2><div class="sp-sets" id="spSets"><div class="sp-set" style="opacity:.6">Yuklanmoqda…</div></div>
   <h2 class="sp-h2">Rejim</h2><div class="sp-modes">${Object.entries(MODES).map(([k,m])=>`<button class="sp-mode" data-mode="${k}" aria-pressed="${S.mode===k}"><b><i></i>${m.t}</b><span>${m.d}</span></button>`).join('')}</div>
   <button class="sp-btn pri sp-start" id="spGo" disabled>Boshlash</button>
   <h2 class="sp-h2">O'rganish</h2>
   <div class="sp-more"><button class="sp-mc" id="spGuide"><span class="ic">${ico('book',28)}</span><span><b>Part 3 darsligi</b><small>Strategiya, 30 ta parafraza, 28 ta his-tuyg'u iborasi, signal so'zlar, 8 ta tuzoq turi va test — hammasi ovoz bilan.</small></span></button>
     <button class="sp-mc tr" id="spDrill"><span class="ic">${ico('trap',28)}</span><span><b>Tuzoq mashqlari · 24 ta</b><small>Qisqa klipni tinglang: gapga mos keladimi yoki tuzoqmi? Har javobdan keyin tuzoq turi va sababi.</small></span></button></div>
   <h2 class="sp-h2">Qanday ishlaydi</h2>
   <ul class="sp-how"><li><b>1. Gaplarni o'qing</b>Kalit fikrni belgilang: his-tuyg'u, sabab, vaqt. 2 ta gap ortiqcha.</li><li><b>2. Tinglang va tanlang</b>Speaker gapdagi so'zlarni aytmaydi — ma'noni boshqacha aytadi.</li><li><b>3. Tushuntirishni ko'ring</b>Har javob ibora bilan isbotlanadi, har tuzoq qayerda ekani ko'rsatiladi.</li></ul>
  </div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  $$(el,'.sp-mode').forEach(b=>b.onclick=()=>{ S.mode=b.dataset.mode; $$(el,'.sp-mode').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $(el,'#spGuide').onclick=()=>guide();
  $(el,'#spDrill').onclick=()=>drills();
  const T=await loadIndex(); const box=$(el,'#spSets'); if(!box) return;
  if(!T||!T.length){ box.innerHTML=`<div class="sp-set">Mashqlar yuklanmadi. Internetni tekshiring.</div>`; return; }
  const st=(store().sets)||{}; if(!S.sel||!T.find(t=>t.id===S.sel)){ const nx=T.find(t=>!(st[t.id]&&st[t.id].best>=4)); S.sel=(nx||T[0]).id; }
  box.innerHTML=T.map((t,i)=>{ const r=st[t.id]; return `<button class="sp-set" data-id="${t.id}" aria-pressed="${S.sel===t.id}"><span class="hd"><span class="n">${i+1}</span><span><b>${esc(t.title)}</b><small>${esc(t.uz)} · ${fmt(t.dur)}</small></span></span><span class="ft"><span class="av">${[0,1,2,3].map(k=>avatar(k,24)).join('')}</span><span class="sc ${r&&r.best>=4?'full':''}">${r?`Eng yaxshi: ${r.best}/4`:'Yangi'}</span></span></button>`; }).join('');
  $$(box,'.sp-set').forEach(b=>b.onclick=()=>{ S.sel=b.dataset.id; $$(box,'.sp-set').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  const go=$(el,'#spGo'); go.disabled=false;
  go.onclick=async()=>{ const meta=T.find(t=>t.id===S.sel); go.disabled=true; go.textContent='Yuklanmoqda… 0%';
    try{ const D=await loadSet(meta,p=>{ go.textContent=`Yuklanmoqda… ${Math.round(p*100)}%`; }); test(meta,D,S.mode); }
    catch(e){ go.disabled=false; go.textContent='Boshlash'; toast("Yozuv yuklanmadi. Internetni tekshiring."); } };
}

/* =====================================================================
   1) TINGLASH
   ===================================================================== */
function test(meta,T,mode){
  kill(); const el=S.el; const ex=mode==='exam';
  const ans=[null,null,null,null]; let uz=false, scr=false, rate=1;
  el.innerHTML=top(T.title,`Part 3 · ${MODES[mode].t}`,`<span class="sp-pill">15–18</span>`)+
   (ex?`<div class="ban" id="stBan"><b id="stBt">—</b><span id="stBs">Ko'rsatma tinglanmoqda…</span><button id="stSkip" hidden>Tayyorman</button></div>`:'')+
   `<div class="st"><div class="st-l"><p class="st-ins"><b>You will hear four people talking about ${esc(T.topic)}.</b> For questions 15–18, choose from the list <b>A–F</b> what each speaker says. Use each letter only once. There are <b>two extra letters</b> which you do not need to use.</p>
     <div class="st-opts" id="stOpts"></div>
     ${ex?'':`<div class="st-tools"><button class="st-tg" id="tgUz" aria-pressed="false">O'zbekcha tarjima</button><button class="st-tg" id="tgScr" aria-pressed="false">Matnni ko'rsatish</button></div><div class="st-scr" id="stScr" hidden></div>`}
    </div><div class="st-r"><div class="st-ans" id="stAns"></div><div class="st-foot"><span class="cnt" id="stCnt">0 / 4 javob</span><button class="sp-btn pri" id="stDone">Topshirish</button></div></div></div>`+
   (ex?'':`<div class="pl" id="pl"><button class="pb" id="plP" aria-label="Ijro">${I.play}</button><button class="sb" id="plB" aria-label="5 soniya orqaga">${I.b5}</button><div class="tr"><div class="lb"><span id="plN">Ko'rsatma</span><span id="plT">0:00 / ${fmt(T.dur)}</span></div><div class="bar" id="plBar"><div class="bg"></div><div class="fg" id="plF"></div>${['intro',0,1,2,3].map(k=>{ const t=k==='intro'?0:T.speakers[k].start; return `<button class="mk" data-t="${t}" style="left:${Math.max(3,t/T.dur*100)}%">${k==='intro'?'▶':'S'+(k+1)}</button>`; }).join('')}</div></div><button class="sb" id="plR" aria-label="Tezlik">1×</button></div>`);
  const opts=$(el,'#stOpts'), box=$(el,'#stAns');
  const renderOpts=()=>{ opts.innerHTML=T.opts.map((o,k)=>{ const who=ans.map((a,i)=>a===k?i:-1).filter(i=>i>=0);
    return `<div class="st-opt ${who.length?'used':''}"><span class="L">${LET[k]}</span><p>${esc(o)}${who.map(i=>`<span class="who"><i>S${i+1}</i></span>`).join('')}${uz?`<span class="uz">${esc(T.opts_uz[k])}</span>`:''}</p></div>`; }).join(''); };
  const renderAns=()=>{ box.innerHTML=T.speakers.map((s,i)=>`<div class="st-sp" data-i="${i}"><div class="hd">${avatar(i,40)}<span><b>Speaker ${i+1}<span class="eq"><i></i><i></i><i></i></span></b><small>${ans[i]==null?'Javob tanlanmagan':`Tanlandi: ${LET[ans[i]]}`}</small></span><span class="q">${15+i}</span></div><div class="st-ch">${[...LET].map((L,k)=>`<button class="st-c ${ans[i]===k?'on':''} ${ans.includes(k)&&ans[i]!==k?'tk':''}" data-k="${k}" aria-label="Speaker ${i+1}: ${L}" aria-pressed="${ans[i]===k}">${L}</button>`).join('')}</div></div>`).join('');
    $$(box,'.st-c').forEach(b=>b.onclick=()=>{ const i=+b.closest('.st-sp').dataset.i, k=+b.dataset.k;
      if(ans[i]===k) ans[i]=null; else { const j=ans.indexOf(k); if(j>=0) ans[j]=null; ans[i]=k; }
      renderAns(); renderOpts(); markNow(cur); $(el,'#stCnt').textContent=`${ans.filter(a=>a!=null).length} / 4 javob`; }); };
  let cur=-1; const markNow=i=>{ $$(box,'.st-sp').forEach((x,j)=>x.classList.toggle('now',j===i)); };
  renderOpts(); renderAns();
  const A=new Clip(T.src); let dead=false;
  const spAt=t=>{ for(let i=3;i>=0;i--) if(t>=T.speakers[i].start-.05) return i; return -1; };
  const view={destroy(){ dead=true; A.destroy(); clearInterval(view.iv); }}; S.view=view;
  $(el,'[data-back]').onclick=()=>{ if(ans.some(a=>a!=null)&&!confirm("Mashqdan chiqasizmi? Javoblar saqlanmaydi.")) return; lobby(); };
  const finish=()=>{ A.stop(); result(meta,T,ans,mode); };
  $(el,'#stDone').onclick=()=>{ if(ans.some(a=>a==null)&&!confirm("Hamma speakerga javob berilmagan. Baribir topshirasizmi?")) return; finish(); };
  if(ex){ // imtihon: ko'rsatma → 30 s → 1-tinglash → 2-tinglash
    const bt=$(el,'#stBt'), bs=$(el,'#stBs'), sk=$(el,'#stSkip');
    const playRange=(t0,t1,label)=>new Promise(res=>{ bs.textContent=label; A.play(t0,t1,{on:t=>{ const i=spAt(t); if(i!==cur){ cur=i; markNow(i); } bt.textContent=fmt(Math.max(0,t1-t)); },end:res}); });
    const wait=(n,label)=>new Promise(res=>{ let k=n; bs.textContent=label; bt.textContent=k+'s'; sk.hidden=false; const f=()=>{ clearInterval(view.iv); sk.hidden=true; res(); };
      sk.onclick=f; view.iv=setInterval(()=>{ if(dead) return f(); k--; bt.textContent=k+'s'; if(k<=0) f(); },1000); });
    (async()=>{ await playRange(0,T.sec.intro[1],"Ko'rsatma"); if(dead) return; await wait(30,"Gaplarni o'qing"); if(dead) return;
      const s0=T.speakers[0].start, s1=T.dur;
      await playRange(s0,s1,'1-tinglash'); if(dead) return; cur=-1; markNow(-1); await wait(5,'Endi yana bir marta tinglaysiz'); if(dead) return;
      await playRange(s0,s1,'2-tinglash'); if(dead) return; cur=-1; markNow(-1);
      bs.textContent="Yozuv tugadi. Javoblarni tekshirib, topshiring."; bt.textContent='✓'; })();
    return; }
  // mashq pleyeri
  const P=$(el,'#plP'), F=$(el,'#plF'), N=$(el,'#plN'), Tm=$(el,'#plT'), scrBox=$(el,'#stScr');
  const showScr=i=>{ if(!scr) return; if(i<0){ scrBox.innerHTML=`<div class="hd">Ko'rsatma</div>${esc(T.intro)}`; scrBox._i=-1; return; }
    if(scrBox._i===i) return; scrBox._i=i; const s=T.speakers[i]; scrBox.innerHTML=`<div class="hd">Speaker ${i+1}</div><div class="kfut">${marked(s,{marks:false})}</div>${uz?`<p style="margin:8px 0 0;font-size:14px;color:var(--i5c);line-height:1.55">${esc(s.uz)}</p>`:''}`; scrBox._kw=null; };
  const on=t=>{ F.style.width=(t/T.dur*100)+'%'; Tm.textContent=`${fmt(t)} / ${fmt(T.dur)}`; const i=spAt(t);
    if(i!==cur){ cur=i; markNow(i); N.textContent=i<0?"Ko'rsatma":`Speaker ${i+1}`; $$(el,'.pl .mk').forEach((m,j)=>m.classList.toggle('on',j===i+1)); }
    if(scr){ showScr(i); if(i>=0) karaokeOn(scrBox,T.speakers[i].w,t); } };
  const playFrom=t=>{ A.play(t,T.dur,{on,end:()=>{ P.innerHTML=I.play; },rate}); P.innerHTML=I.pause; };
  P.onclick=()=>{ if(A.playing){ A.pause(); P.innerHTML=I.play; } else if(A.stopAt!=null){ A.resume(); P.innerHTML=I.pause; } else playFrom(A.a.currentTime>=T.dur-.3?0:A.a.currentTime); };
  $(el,'#plB').onclick=()=>playFrom(Math.max(0,A.a.currentTime-5));
  $(el,'#plR').onclick=e=>{ rate=rate===1?.85:rate===.85?1.15:1; e.currentTarget.textContent=rate+'×'; A.a.playbackRate=rate; };
  $$(el,'.pl .mk').forEach(m=>m.onclick=e=>{ e.stopPropagation(); playFrom(+m.dataset.t); });
  $(el,'#plBar').onclick=e=>{ const r=e.currentTarget.getBoundingClientRect(); playFrom(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*T.dur); };
  $(el,'#tgUz').onclick=e=>{ uz=!uz; e.currentTarget.setAttribute('aria-pressed',uz); renderOpts(); scrBox._i=null; on(A.a.currentTime); };
  $(el,'#tgScr').onclick=e=>{ scr=!scr; e.currentTarget.setAttribute('aria-pressed',scr); scrBox.hidden=!scr; scrBox._i=null; on(A.a.currentTime); };
}

/* =====================================================================
   2) NATIJA + TUSHUNTIRISH
   ===================================================================== */
function result(meta,T,ans,mode){
  kill(); const el=S.el; const sc=T.speakers.reduce((n,s,i)=>n+(ans[i]===s.a?1:0),0); const x=record(meta.id,mode,sc);
  const msg=sc===4?"A'lo! Hamma speaker to'g'ri.":sc===3?"Juda yaxshi — bitta tuzoqqa tushdingiz.":sc>=2?"Yomon emas. Quyidagi tushuntirishlarni diqqat bilan ko'ring.":"Part 3 qiyin — tuzoqlar aynan shunday ishlaydi. Pastda har birini ko'rib chiqamiz.";
  const unused=[...LET].map((_,k)=>k).filter(k=>!T.speakers.some(s=>s.a===k));
  el.innerHTML=top('Natija va tushuntirish',T.title)+`<div class="sp-sc"><div class="sp-wrap">
   <div class="rs-hd"><div class="rs-sc" style="--p:${sc*25}"><span>${sc}/4</span></div><div><h2>${msg}</h2><p>${x?`+${x} XP. `:''}Har kartada ▶ ni bosing: ovoz so'zma-so'z yonadi. Yashil ibora — javob isboti, to'q sariq — tuzoq (bosing).</p>
     <div class="rs-acts"><button class="sp-btn pri" id="rsAll">${ico('play',18)} Hammasini ketma-ket</button><button class="sp-btn" id="rsAgain">Qayta ishlash</button><button class="sp-btn" id="rsLob">Boshqa to'plam</button></div></div></div>
   <div class="rs-tab">${T.speakers.map((s,i)=>{ const ok=ans[i]===s.a; return `<div class="${ok?'ok':'bad'}"><span class="sw">Speaker </span><span class="sn">S</span>${i+1}<b>${ok?'':`<s>${ans[i]==null?'—':LET[ans[i]]}</s>`}${LET[s.a]}</b></div>`; }).join('')}</div>
   <div class="leg"><span><i style="background:rgba(22,163,74,.35)"></i>Kalit ibora (javob)</span><span><i style="background:rgba(224,112,43,.4)"></i>Tuzoq — bosing</span><span><i style="background:var(--mb)"></i>Hozir aytilayotgan so'z</span></div>
   ${T.speakers.map((s,i)=>{ const ok=ans[i]===s.a; return `<article class="ex" data-i="${i}"><div class="ex-hd">${avatar(i,46)}<div class="tx"><b>Speaker ${i+1} · savol ${15+i}</b><small>Sizning javobingiz: ${ans[i]==null?'—':LET[ans[i]]}</small></div><span class="ex-v ${ok?'ok':'bad'}">${ok?I.ok+"To'g'ri":I.no+"Noto'g'ri"}</span><button class="ex-pb" data-play="${i}" aria-label="Speaker ${i+1} ni tinglash">${I.play}</button></div>
     <div class="ex-st"><span class="L">${LET[s.a]}</span><p>${esc(T.opts[s.a])}<small>${esc(T.opts_uz[s.a])}</small></p></div>
     <div class="ex-tx">${marked(s)}</div>
     <div class="ex-why"><b>Nega ${LET[s.a]}?</b> ${esc(s.why)}</div>
     ${!ok&&ans[i]!=null?`<div class="ex-why no"><b>Nega ${LET[ans[i]]} emas?</b> ${esc(whyNot(T,s,ans[i]))}</div>`:''}
     ${s.traps.length?`<div class="ex-trs">${s.traps.map((tr,j)=>`<div class="ex-tr" data-tr="${j}"><span class="L">${tr.o==null?'!':LET[tr.o]}</span><div><q>${esc(tr.p)}</q> — ${esc(tr.why)}</div></div>`).join('')}</div>`:''}
     <details class="ex-uz"><summary>O'zbekcha tarjima</summary><p>${esc(s.uz)}</p></details></article>`; }).join('')}
   <section class="ex-extra"><h3>Ortiqcha gaplar: ${unused.map(k=>LET[k]).join(' va ')}</h3><p style="margin:0;font-size:14px;color:#7A4A2A">Bu gaplar hech kimga mos emas — lekin ular ataylab tuzoq sifatida tilga olingan.</p>
     ${unused.map(k=>`<div class="r"><span class="L">${LET[k]}</span><p><i>${esc(T.opts[k])}</i>${esc(T.extra[LET[k]]||'')}</p></div>`).join('')}</section>
  </div></div>`;
  const A=new Clip(T.src); let playing=-1, chain=false;
  const view={destroy(){ A.destroy(); }}; S.view=view;
  const cards=$$(el,'.ex');
  const stopUI=()=>{ cards.forEach(c=>{ c.classList.remove('now'); $(c,'.ex-pb').innerHTML=I.play; karaokeOff($(c,'.ex-tx')); }); };
  const play=i=>{ const s=T.speakers[i], c=cards[i], tx=$(c,'.ex-tx'); stopUI(); playing=i; c.classList.add('now'); $(c,'.ex-pb').innerHTML=I.pause;
    if(chain) c.scrollIntoView({behavior:'smooth',block:'start'});
    A.play(s.t0-.05,s.end,{on:t=>karaokeOn(tx,s.w,t),end:()=>{ const nx=playing+1; stopUI(); playing=-1; if(chain&&nx<4) setTimeout(()=>play(nx),700); else chain=false; }}); };
  $$(el,'[data-play]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.play; chain=false; if(playing===i){ A.stop(); stopUI(); playing=-1; } else play(i); });
  $(el,'#rsAll').onclick=()=>{ chain=true; play(0); };
  // tuzoq: matndagi belgini yoki kartani bosganda ikkalasi ham ajraladi
  cards.forEach(c=>{ const sel=j=>{ $$(c,'.mk-t').forEach(x=>x.classList.toggle('sel',x.dataset.tr==j)); $$(c,'.ex-tr').forEach(x=>x.classList.toggle('sel',x.dataset.tr==j)); };
    $$(c,'.mk-t').forEach(x=>x.onclick=()=>{ sel(x.dataset.tr); const k=$(c,`.ex-tr[data-tr="${x.dataset.tr}"]`); if(k) k.scrollIntoView({behavior:'smooth',block:'nearest'}); });
    $$(c,'.ex-tr').forEach(x=>x.onclick=()=>sel(x.dataset.tr)); });
  $(el,'[data-back]').onclick=()=>lobby();
  $(el,'#rsLob').onclick=()=>lobby();
  $(el,'#rsAgain').onclick=()=>test(meta,T,mode);
}
function whyNot(T,s,k){
  const tr=s.traps.find(t=>t.o===k); if(tr) return `Speaker «${tr.p}» deydi — ${tr.why}`;
  const owner=T.speakers.findIndex(x=>x.a===k); if(owner>=0) return `${LET[k]} — ${owner+1}-speakerning javobi. Har harf faqat bir marta ishlatiladi; bu speaker ${LET[k]} haqida gapirmaydi.`;
  return T.extra[LET[k]]||`Bu speaker «${T.opts[k]}» haqida gapirmaydi.`;
}

/* =====================================================================
   3) DARSLIK
   ===================================================================== */
async function guide(tab){
  kill(); const el=S.el; el.innerHTML=top('Part 3 darsligi','Multilevel · Listening')+`<div class="sp-sc"><div class="sp-wrap" style="text-align:center;padding-top:60px;color:var(--i5c);font-weight:700" id="gdL">Yuklanmoqda… 0%</div></div>`;
  $(el,'[data-back]').onclick=()=>lobby();
  let G; try{ G=await loadGuide(p=>{ const l=$(el,'#gdL'); if(l) l.textContent=`Yuklanmoqda… ${Math.round(p*100)}%`; }); }catch(e){ toast("Darslik yuklanmadi. Internetni tekshiring."); lobby(); return; }
  if(!S.el) return;
  const A=new Clip(G.src); const view={destroy(){ A.destroy(); }}; S.view=view;
  const d=store(); const seen=new Set(d.seen||[]); const mark=id=>{ if(seen.has(id)) return; seen.add(id); const s=store(); s.seen=[...seen]; save(s); };
  const sec=id=>G.sections.find(s=>s.id===id);
  const TABS=[['how','Strategiya'],['para','Parafraza',sec('para').items.length],['feel',"His-tuyg'u",sec('feel').items.length],['signal',"Signal so'zlar",sec('signal').items.length],['trap','Tuzoq turlari',sec('trap').items.length],['quiz','Test · 10']];
  tab=tab||'how';
  el.innerHTML=top('Part 3 darsligi','Multilevel · Listening')+`<div class="gd-tabs" role="tablist">${TABS.map(([k,t,n])=>`<button class="gd-tab" role="tab" data-tab="${k}" aria-selected="${k===tab}">${t}${n?`<i>${n}</i>`:''}</button>`).join('')}</div><div class="sp-sc" id="gdSc"><div class="sp-wrap" id="gdW"></div></div>`;
  $(el,'[data-back]').onclick=()=>lobby();
  const W=$(el,'#gdW');
  let btn=null; const reset=()=>{ if(btn){ btn.innerHTML=btn._ic||I.play; btn=null; } };
  const say=(id,b,after)=>{ const c=G.clips[id]; if(!c) return; if(btn===b&&A.playing){ A.stop(); reset(); return; } reset(); btn=b||null; if(b){ b._ic=b._ic||b.innerHTML; b.innerHTML=I.pause; } A.play(c[0],c[1],{end:()=>{ reset(); if(after) after(); }}); };
  const show=k=>{ A.stop(); reset(); tab=k; $$(el,'.gd-tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===k)); $(el,'#gdSc').scrollTop=0; R[k](); };
  $$(el,'.gd-tab').forEach(b=>b.onclick=()=>show(b.dataset.tab));
  const head=(s)=>`<div class="gd-h"><div><h2>${esc(s.t)}<small>${esc(s.en)}</small></h2></div><p>${esc(s.d)}</p></div>`;
  const R={
   how(){ const ex=sec('para').items.slice(0,3);
     W.innerHTML=`<div class="gd-h"><div><h2>Strategiya<small>How to do Part 3</small></h2></div><p>Part 3 da 4 kishi bir mavzuda gapiradi. Siz har biriga A–F dan bitta gapni tanlaysiz, 2 tasi ortiqcha. Asosiy qiyinchilik — parafraza va tuzoqlar.</p></div>
      <div class="gd-steps">${G.steps.map((s,i)=>`<div class="gd-step"><span class="n">${i+1}</span><div><b>${esc(s.t)}</b><p>${esc(s.d)}</p></div></div>`).join('')}</div>
      <div class="gd-demo"><h3>Parafraza qanday ishlaydi — 3 ta misol</h3><p>Chapda — savol varag'idagi gap. ▶ ni bosing: speaker xuddi shu ma'noni butunlay boshqa so'zlar bilan aytadi.</p><div class="pp">${ex.map(it=>ppCard(it,false)).join('')}</div></div>
      <div class="gd-demo"><h3>Eng ko'p uchraydigan tuzoq</h3><p>Speaker gapdagi so'zni aytadi — lekin keyin rad etadi. Tinglang:</p>${trapEx(sec('trap').items[0])}</div>`;
     bindPP(); bindTrap(); },
   para(){ const s=sec('para'); W.innerHTML=head(s)+`<div class="pp">${s.items.map(it=>ppCard(it,true)).join('')}</div>`; bindPP(); },
   feel(){ const s=sec('feel'); W.innerHTML=head(s)+`<div class="fl">${s.items.map(it=>`<div class="fl-c"><div class="t"><b>${esc(it.en)}</b><button class="sb" data-say="${it.id}t" aria-label="Talaffuz">${ico('vol',17)}</button></div><div class="uz">${esc(it.uz)}</div><div class="sy">${it.syn.split(', ').map(x=>`<i>${esc(x)}</i>`).join('')}</div><button class="ex" data-say="${it.id}">${ico('play',16)}<span>${esc(it.ex)}</span></button></div>`).join('')}</div>`;
     $$(W,'[data-say]').forEach(b=>b.onclick=()=>{ say(b.dataset.say,b.classList.contains('sb')?b:null); mark(b.dataset.say.replace(/t$/,'')); }); },
   signal(){ const s=sec('signal'); W.innerHTML=head(s)+`<div class="sg">${s.items.map(it=>`<div class="sg-r"><b>${esc(it.en)}</b><p>${esc(it.uz)}<i>${esc(it.ex)}</i></p><button class="pb" data-say="${it.id}" aria-label="Tinglash">${I.play}</button></div>`).join('')}</div>`;
     $$(W,'[data-say]').forEach(b=>b.onclick=()=>{ say(b.dataset.say,b); mark(b.dataset.say); }); },
   trap(){ const s=sec('trap'); W.innerHTML=head(s)+`<div class="tp">${s.items.map((it,i)=>`<div class="tp-c"><div class="hd"><span class="n">${i+1}</span><b>${esc(it.t)}</b></div><p>${esc(it.d)}</p>${trapEx(it)}</div>`).join('')}</div>
     <div style="margin-top:16px;text-align:center"><button class="sp-btn pri" id="gdDr">${ico('trap',18)} Tuzoq mashqlariga o'tish (24 ta)</button></div>`; bindTrap(); $(W,'#gdDr').onclick=()=>drills(); },
   quiz(){ quizPara(); }
  };
  function ppCard(it,mk){ return `<div class="pp-c ${seen.has(it.id)?'seen':''}" data-id="${it.id}"><div class="pp-q"><span class="tag">Savol</span><p>${esc(it.s)}</p></div><div class="pp-a"><button class="pb" data-pp="${it.id}" aria-label="Tinglash">${I.play}</button><span class="h ${seen.has(it.id)?'':'hid'}">${esc(it.h)}</span></div><div class="pp-n" ${seen.has(it.id)?'':'hidden'}><b>Kalit:</b> ${esc(it.uz)}</div></div>`; }
  function bindPP(){ $$(W,'.pp-c').forEach(c=>{ const id=c.dataset.id, open=()=>{ $(c,'.h').classList.remove('hid'); $(c,'.pp-n').hidden=false; c.classList.add('seen'); mark(id); };
    $(c,'[data-pp]').onclick=e=>{ say(id,e.currentTarget); open(); }; $(c,'.h').onclick=open; }); }
  function trapEx(it){ return `<div class="tp-ex" data-id="${it.id}"><div class="ts"><span>Gap</span>${esc(it.st)}</div><div class="au"><button class="pb" aria-label="Tinglash">${I.play}</button><q>${esc(it.ex)}</q></div><div class="vd"><b>Tuzoq ✗</b> — ${esc(it.why)}</div></div>`; }
  function bindTrap(){ $$(W,'.tp-ex').forEach(c=>{ $(c,'.pb').onclick=e=>{ say(c.dataset.id,e.currentTarget); mark(c.dataset.id); }; }); }
  function quizPara(){ const P=sec('para').items, Q=shuffle(P).slice(0,10); let i=0, sc=0;
    const one=()=>{ if(i>=Q.length){ const x=sc>=6?dailyXP('quiz',sc*2):0; W.innerHTML=`<div class="qz"><div class="qz-card qz-end"><div class="big">${sc}/10</div><p>${sc>=8?"Zo'r! Parafrazani yaxshi taniysiz.":sc>=6?"Yaxshi. «Parafraza» bo'limini yana ko'rib chiqing.":"Avval «Parafraza» bo'limini tinglab chiqing, keyin qayta urinib ko'ring."}${x?` +${x} XP.`:''}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="sp-btn pri" id="qzA">Qayta</button><button class="sp-btn" id="qzP">Parafraza bo'limi</button></div></div></div>`; $(W,'#qzA').onclick=()=>quizPara(); $(W,'#qzP').onclick=()=>show('para'); return; }
      const it=Q[i], wrong=shuffle(P.filter(x=>x!==it)).slice(0,3), ops=shuffle([it,...wrong]);
      W.innerHTML=`<div class="qz"><div class="qz-pr"><div class="bar"><i style="width:${i*10}%"></i></div><span>${i+1}/10</span></div><div class="qz-card"><div class="qz-k">Tinglang: speaker qaysi gapni aytmoqchi?</div><div class="qz-play" style="margin-top:12px"><button class="pb" id="qzPl" aria-label="Tinglash">${I.play}</button><span class="tx" id="qzTx">Ovozni tinglang. Matn javobdan keyin ko'rinadi.</span></div><div class="qz-opts">${ops.map((o,k)=>`<button class="qz-o" data-k="${k}">${esc(o.s)}</button>`).join('')}</div><div id="qzFb"></div></div></div>`;
      const pl=$(W,'#qzPl'); pl.onclick=()=>say(it.id,pl); setTimeout(()=>{ if(S.view===view) say(it.id,pl); },300);
      $$(W,'.qz-o').forEach(b=>b.onclick=()=>{ const ok=ops[+b.dataset.k]===it; if(ok) sc++; $$(W,'.qz-o').forEach(x=>{ x.disabled=true; if(ops[+x.dataset.k]===it) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
        const t=$(W,'#qzTx'); t.textContent='«'+it.h+'»'; t.classList.add('rev');
        $(W,'#qzFb').innerHTML=`<div class="qz-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri!":"Noto'g'ri"}</b>${esc(it.uz)}</div><button class="sp-btn pri qz-nx" id="qzN">${i<9?'Keyingisi':'Natija'} ${ico('next',18)}</button>`; $(W,'#qzN').onclick=()=>{ i++; one(); }; }); };
    one(); }
  R[tab]();
}

/* =====================================================================
   4) TUZOQ MASHQLARI
   ===================================================================== */
async function drills(){
  kill(); const el=S.el; el.innerHTML=top('Tuzoq mashqlari','Part 3 · 24 ta klip')+`<div class="sp-sc"><div class="sp-wrap" style="text-align:center;padding-top:60px;color:var(--i5c);font-weight:700" id="drL">Yuklanmoqda… 0%</div></div>`;
  $(el,'[data-back]').onclick=()=>lobby();
  let G; try{ G=await loadGuide(p=>{ const l=$(el,'#drL'); if(l) l.textContent=`Yuklanmoqda… ${Math.round(p*100)}%`; }); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); lobby(); return; }
  if(!S.el) return;
  const A=new Clip(G.src); const view={destroy(){ A.destroy(); }}; S.view=view;
  const TT={}; G.sections.find(s=>s.id==='trap').items.forEach(t=>TT[t.k]=t.t);
  const D=shuffle(G.drills); let i=0, sc=0, wrongs=[];
  const W=$(el,'.sp-wrap'); W.removeAttribute('style'); W.removeAttribute('id');
  let btn=null; const say=(id,b)=>{ const c=G.clips[id]; if(btn) btn.innerHTML=I.play; btn=b; b.innerHTML=I.pause; A.play(c[0],c[1],{end:()=>{ b.innerHTML=I.play; btn=null; }}); };
  const one=()=>{ A.stop(); if(i>=D.length){ const x=dailyXP('drill',sc>=12?sc:0);
      W.innerHTML=`<div class="qz"><div class="qz-card qz-end"><div class="big">${sc}/${D.length}</div><p>${sc>=20?"Ajoyib! Tuzoqlarni yaxshi taniysiz.":sc>=15?"Yaxshi natija. Xatolaringizni quyida ko'ring.":"Tuzoqlar hali chalg'itmoqda. «Tuzoq turlari» bo'limini o'qib, qayta urining."}${x?` +${x} XP.`:''}</p>
       ${wrongs.length?`<div style="text-align:left;margin-top:12px">${wrongs.map(d=>`<div class="ex-tr" style="cursor:default;margin-top:8px"><span class="L">${d.ok?'✓':'✗'}</span><div><b>${esc(d.st)}</b><br><q>${esc(d.ex)}</q><br>${esc(d.why)}</div></div>`).join('')}</div>`:''}
       <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:16px"><button class="sp-btn pri" id="drA">Qayta boshlash</button><button class="sp-btn" id="drG">Tuzoq turlari</button></div></div></div>`;
      $(W,'#drA').onclick=()=>drills(); $(W,'#drG').onclick=()=>guide('trap'); return; }
    const d=D[i];
    W.innerHTML=`<div class="qz"><div class="qz-pr"><div class="bar"><i style="width:${i/D.length*100}%"></i></div><span>${i+1}/${D.length} · ${sc} to'g'ri</span></div><div class="qz-card"><div class="qz-k">Savol varag'idagi gap</div><div class="qz-st">${esc(d.st)}</div>
      <div class="qz-play"><button class="pb" id="drP" aria-label="Tinglash">${I.play}</button><span class="tx" id="drT">Tinglang: speaker shu gapni aytyaptimi?</span></div>
      <div class="qz-bt"><button class="qz-b y" data-v="1">${I.ok} Mos keladi</button><button class="qz-b n" data-v="0">${I.trap.replace('<svg','<svg width="22" height="22"')} Tuzoq</button></div><div id="drF"></div></div></div>`;
    const p=$(W,'#drP'); p.onclick=()=>say(d.id,p); setTimeout(()=>{ if(S.view===view&&p.isConnected) say(d.id,p); },300);
    $$(W,'.qz-b').forEach(b=>b.onclick=()=>{ const v=b.dataset.v==='1', ok=v===d.ok; if(ok) sc++; else wrongs.push(d);
      $$(W,'.qz-b').forEach(x=>{ x.disabled=true; if((x.dataset.v==='1')===d.ok) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
      const t=$(W,'#drT'); t.textContent='«'+d.ex+'»'; t.classList.add('rev');
      $(W,'#drF').innerHTML=`<div class="qz-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri!":"Noto'g'ri"} — ${d.ok?'bu gap MOS keladi':'bu TUZOQ'}</b>${d.k?`<span class="ty">${esc(TT[d.k]||'')}</span><br>`:''}${esc(d.why)}</div><button class="sp-btn pri qz-nx" id="drN">${i<D.length-1?'Keyingisi':'Natija'} ${ico('next',18)}</button>`;
      $(W,'#drN').onclick=()=>{ i++; one(); }; }); };
  one();
}

window.WDMLSp={open,close};
})();
