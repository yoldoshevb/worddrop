/* =====================================================================
   WordDrop — Multilevel Listening · Part 3 (speakerlar) — v2 (kurs)
   ---------------------------------------------------------------------
   Lobbi:   5 ta to'plam · rejim (Mashq / Imtihon) · Darslik · Tuzoq mashqlari
   Tinglash: A–F gaplar, Speaker 1–4 uchun A–F tugmalari (har harf bir marta).
            Mashq: pauza, orqaga, tezlik, speaker tanlash, matn, o'zbekcha.
            Imtihon: ko'rsatma → 30 s o'qish → 4 speaker → yana bir marta, to'xtamaydi.
   Natija:  har speaker kartasi — ovoz so'zma-so'z yonadi; kalit ibora yashil,
            tuzoqlar to'q sariq (bosilsa: qaysi gapga o'xshaydi va nega mos emas),
            o'zbekcha tarjima, ortiqcha 2 gap izohi. «Hammasini ketma-ket».
   Kurs:    3 bosqich · 18 bo'lim · 79 dars (ml-sp/course.v1.json + ml-sp/c1/<bo'lim>.mp3),
            9 xil mashq, Leitner takrorlash, kunlik maqsad, konspekt + qidiruv.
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
  rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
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
.sp-more{display:grid;gap:12px;margin-top:12px}
.spz .lc{position:relative;display:flex;align-items:stretch;gap:12px;text-align:left;width:100%;border:1.5px solid var(--ln);background:var(--sur2);color:var(--i9,#12172B);border-radius:24px;padding:22px 22px 22px 24px;cursor:pointer;overflow:hidden;transition:border-color .15s,box-shadow .15s,transform .15s}
.spz .lc::before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,#12172B,#2F6FED 50%,#F2B33D)}
.spz .lc:hover{border-color:#C9D6F2;box-shadow:0 14px 30px -14px rgba(18,23,43,.25)}.spz .lc:active{transform:scale(.99)}
.lc-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.lc-k{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--i5c)}
.lc-k em{font-style:normal;background:#12172B;color:#fff;border-radius:99px;padding:3px 9px;letter-spacing:.06em}
.lc-tx>b{font-size:24px;letter-spacing:-.025em;line-height:1.1}
.lc-d{font-size:14.5px;line-height:1.5;color:var(--i7c);max-width:440px}
.lc-pr{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;width:100%;max-width:440px;font-size:13px;font-weight:700;color:var(--i7c);margin-top:2px}
.lc-pr .bar{flex:1 1 140px;height:8px;border-radius:4px;background:var(--ln);overflow:hidden}.lc-pr .bar i{display:block;height:100%;border-radius:4px;background:var(--mb)}
.lc-pr .rv{background:#FFF4EC;color:#C2410C;border-radius:99px;padding:3px 9px;font-size:12px}
.lc-go{display:inline-flex;align-items:center;gap:6px;margin-top:6px;background:var(--mb);color:#fff;font-weight:800;font-size:14.5px;border-radius:12px;padding:10px 16px}
.lc-art{flex:none;width:210px;align-self:center;height:auto}
.spz .lt{display:flex;align-items:center;gap:14px;text-align:left;width:100%;border:1.5px solid var(--ln);background:var(--sur2);color:var(--i9,#12172B);border-radius:20px;padding:14px 16px;cursor:pointer;transition:border-color .15s}
.spz .lt:hover{border-color:#F7C9A6}
.lt .ic{width:48px;height:48px;border-radius:14px;background:#FFF1E6;color:#C2410C;display:grid;place-items:center;flex:none}
.lt .tx{flex:1;min-width:0}.lt b{display:block;font-size:16px}.lt small{display:block;color:var(--i5c);font-size:13.5px;margin-top:2px;line-height:1.4}
.lt .go{width:36px;height:36px;border-radius:50%;background:var(--bg,#F6F8FC);display:grid;place-items:center;flex:none;color:var(--i7c)}
@media(max-width:600px){.spz .lc{flex-direction:column;padding:18px 18px 18px 22px}.lc-art{width:100%;max-width:220px;align-self:center;order:-1;margin:-6px 0 0}.lc-tx>b{font-size:22px}}
body.dark .lc-k em{background:#E8ECF5;color:#12172B}body.dark .lt .ic{background:#2A1A10;color:#F59E5B}body.dark .lc-pr .rv{background:#2A1A10;color:#F59E5B}
.spz .sp-mc{display:flex;gap:14px;align-items:center;text-align:left;border:0;border-radius:20px;padding:16px 18px;cursor:pointer;background:linear-gradient(135deg,#1B2440 0%,#2F3F8F 100%);color:#fff;box-shadow:0 10px 24px rgba(27,36,64,.18)}
.spz .sp-mc.tr{background:#FFF4EC;color:#5A2A0C;border:1.5px solid #F7C9A6;box-shadow:none}
.sp-mc .ic{flex:none;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff}.sp-mc.tr .ic{background:#FFE2CC;color:#C2410C}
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
body.dark .spz .sp-mc.tr{background:#2A1A10;color:#F5D2B8;border-color:#6B3A1A}
body.dark .tp-ex .vd{background:#2A1A10;color:#F5D2B8}body.dark .qz-fb.ok{background:#10291B;color:#BFEACE}body.dark .qz-fb.bad{background:#2A1A10;color:#F5D2B8}
body.dark .rs-tab div.ok{background:#10291B;border-color:#1F5A37}body.dark .rs-tab div.bad{background:#2E1416;border-color:#6B2A2E}
/* ---------- KURS ---------- */
.hm{margin-left:2px}@media(max-width:600px){.hm{display:none}}
.cp-hd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:22px;align-items:center;background:var(--sur2);border:1px solid var(--ln);border-radius:24px;padding:22px}
.cp-goal{width:104px;height:104px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--mok) calc(var(--p)*1%),var(--ln) 0)}
.cp-goal span{width:84px;height:84px;border-radius:50%;background:var(--sur2);display:grid;place-items:center;text-align:center;line-height:1.1}
.cp-goal b{font-size:24px;display:block}.cp-goal small{font-size:12px;color:var(--i5c);font-weight:700}
.cp-hx h1{margin:0 0 6px;font-size:clamp(21px,2.6vw,27px);letter-spacing:-.02em;line-height:1.15}.cp-hx p{margin:0;color:var(--i7c);font-size:14.5px;line-height:1.5}
.cp-st{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px;font-size:13.5px;color:var(--i7c);font-weight:600}
.cp-acts{display:flex;flex-direction:column;gap:8px;min-width:230px}
.cp-acts .sp-btn{flex-direction:column;align-items:flex-start;gap:1px;padding:10px 16px;min-height:58px;text-align:left}
.cp-acts .sp-btn small{font-size:12px;font-weight:600;opacity:.8;max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cp-acts .sp-btn>svg{display:none}
.cp-all{font-weight:800;font-size:16px;padding:12px}
.cp-sd{margin:-6px 0 12px;color:var(--i5c);font-size:14px}
.cp-units{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
.cp-u{display:flex;align-items:center;gap:14px;text-align:left;background:var(--sur2);border:1.5px solid var(--ln);border-radius:18px;padding:12px 14px;cursor:pointer;transition:box-shadow .15s,border-color .15s}
.cp-u:hover{border-color:var(--uc);box-shadow:0 8px 20px rgba(18,23,43,.07)}
.cp-u .ic{width:50px;height:50px;border-radius:15px;display:grid;place-items:center;flex:none;color:#fff;background:var(--uc)}
.cp-u .tx{flex:1}.cp-u b{display:block;font-size:15.5px}.cp-u small{display:block;color:var(--i5c);font-size:12.5px;margin-top:1px}
.cp-u .pb{display:block;height:6px;border-radius:3px;background:var(--ln);margin-top:8px;overflow:hidden}.cp-u .pb i{display:block;height:100%;background:var(--uc);border-radius:3px}
.cp-u .sc{font-size:12.5px;font-weight:800;color:var(--i5c);flex:none}.cp-u.full .sc{color:#CA8A04}
.cp-more{margin-top:18px}
.nx{position:relative;background:var(--sur2);border:1.5px solid var(--ln);border-radius:24px;padding:22px 22px 18px;overflow:hidden}
.nx::before{content:'';position:absolute;left:0;top:0;right:0;height:5px;background:var(--uc,var(--mb))}
.nx-k{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--i5c);text-transform:uppercase;letter-spacing:.05em}
.nx-k .d{width:9px;height:9px;border-radius:50%;background:var(--uc,var(--mb))}
.nx h1{margin:6px 0 8px;font-size:clamp(24px,3.4vw,30px);letter-spacing:-.025em;line-height:1.1}
.nx-m{display:flex;flex-wrap:wrap;gap:6px}.nx-m span{font-size:12.5px;font-weight:700;color:var(--i7c);background:var(--bg,#F6F8FC);border:1px solid var(--ln);border-radius:99px;padding:4px 10px}
.nx-g{margin:12px 0 0;font-size:15px;line-height:1.55;color:var(--i7c);max-width:620px}
.nx-ex{margin-top:14px;border-radius:18px;background:var(--bg,#F6F8FC);border:1px solid var(--ln);padding:14px 16px;max-width:620px}
.nx-ex .lb{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--uc,var(--mb));margin-bottom:6px}
.nx-ex .a{font-size:16.5px;font-weight:800;line-height:1.35}
.nx-ex .b{display:flex;align-items:center;gap:10px;margin-top:8px;font-size:15px;font-style:italic;line-height:1.45;color:var(--i7c)}
.nx-ex .n{margin-top:8px;font-size:13.5px;line-height:1.5;color:var(--i5c)}
.nx-go{margin-top:16px;min-height:54px;font-size:16px;padding:0 22px}
.nx-stats{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:14px;padding-top:12px;border-top:1px solid var(--ln);font-size:13.5px;color:var(--i7c);font-weight:600}
.nx-stats b{color:var(--i9,#12172B)}.nx-stats .g{display:inline-flex;align-items:center;gap:6px}
.nx-stats .g i{width:16px;height:16px;border-radius:50%;background:conic-gradient(var(--mok) calc(var(--p)*1%),var(--ln) 0)}
.nx-rv{margin-top:12px;width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:0;border-radius:20px;padding:14px 16px;cursor:pointer;background:#12172B;color:#fff}
.spz .nx-rv{color:#fff}.nx-rv .ic{width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.14);display:grid;place-items:center;flex:none}
.nx-rv>span:nth-child(2){flex:1}.nx-rv b{display:block;font-size:16px}.nx-rv small{display:block;opacity:.75;font-size:13px;margin-top:2px;line-height:1.4}
.nx-nr{margin:12px 2px 0;font-size:13.5px;color:var(--i5c)}.nx-nr b{color:var(--i9,#12172B)}
.nx-map{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.nx-map>div{position:relative;background:var(--sur2);border:1.5px solid var(--ln);border-radius:16px;padding:10px 12px 14px;overflow:hidden}
.nx-map>div.cur{border-color:var(--mb)}.nx-map b{display:block;font-size:14px}.nx-map small{font-size:12px;color:var(--i5c);font-weight:700}
.nx-map i{position:absolute;left:0;bottom:0;height:4px;width:var(--w);background:var(--mb)}.nx-map>div.full i{background:var(--mok)}
.cp-u.cur{border-color:var(--uc);box-shadow:0 0 0 3px color-mix(in srgb,var(--uc) 15%,transparent)}
.cp-u small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.dark .nx-rv{background:#2A3350}

@media(max-width:760px){.cp-hd{grid-template-columns:auto minmax(0,1fr);padding:16px;gap:14px}.cp-acts{grid-column:1/-1;min-width:0}.cp-goal{width:84px;height:84px}.cp-goal span{width:68px;height:68px}.cp-goal b{font-size:20px}}
.cu-hd{display:flex;align-items:center;gap:16px;background:var(--uc);color:#fff;border-radius:24px;padding:20px 22px}
.cu-hd .ic{width:64px;height:64px;border-radius:18px;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.cu-hd h1{margin:0;font-size:clamp(22px,3vw,28px);letter-spacing:-.02em}.cu-hd p{margin:4px 0 0;opacity:.85;font-size:14px;font-weight:600}
.cu-rule{margin-top:12px;background:#FFFBEB;border:1.5px solid #FCE7A6;border-radius:18px;padding:12px 16px;color:#5C4306}
.cu-rule b{display:block;font-size:13px;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px;color:#A16207}
.cu-rule p{margin:4px 0 0;font-size:14.5px;line-height:1.5}
.cu-ls{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px;position:relative}
.cu-l{width:100%;display:flex;align-items:center;gap:14px;text-align:left;background:var(--sur2);border:1.5px solid var(--ln);border-radius:18px;padding:12px 14px;cursor:pointer}
.cu-l .n{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:800;font-size:16px;border:2.5px solid var(--uc);color:var(--uc)}
.cu-l.done .n{background:var(--uc);color:#fff}.cu-l.done .n svg{width:20px;height:20px}
.cu-l.nx{border-color:var(--uc);box-shadow:0 0 0 4px color-mix(in srgb,var(--uc) 16%,transparent)}
.cu-l .tx{flex:1}.cu-l b{display:block;font-size:15.5px}.cu-l small{display:block;color:var(--i5c);font-size:13px;margin-top:2px}
.cu-l .cs{font-size:14px;color:#CA8A04;font-weight:800;letter-spacing:1px;flex:none}.cu-l.nx .cs{color:var(--uc);letter-spacing:0;font-size:12.5px}
body.dark .cu-rule{background:#2A230C;border-color:#5C4A12;color:#F5E2A8}body.dark .cu-rule b{color:#F2C94C}
/* dars */
.ls-top{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 8px;background:var(--sur2);border-bottom:1px solid var(--ln);flex:none}
.ls-pr{flex:1;height:10px;border-radius:5px;background:var(--ln);overflow:hidden}.ls-pr i{display:block;height:100%;border-radius:5px;transition:width .3s;width:0}
.ls-n{font-size:12.5px;font-weight:800;color:var(--i5c);min-width:40px;text-align:right}
.ls-w{max-width:640px;margin:0 auto;padding:22px 18px 30px}
.ls-k{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--i5c)}
.ls-h{font-size:clamp(19px,2.6vw,23px);line-height:1.3;letter-spacing:-.015em;margin:6px 0 14px}
.ls-p{font-size:15px;line-height:1.55;color:var(--i7c);margin:0 0 12px}
.ls-st{background:var(--sur2);border:1.5px solid var(--ln);border-radius:18px;padding:14px 16px;font-size:19px;font-weight:800;line-height:1.35;margin:8px 0 12px}
.ls-st small{display:block;font-size:12px;color:var(--i5c);font-weight:700;margin-bottom:3px}
.ls-say{display:flex;align-items:center;gap:14px;background:var(--msoft);border-radius:18px;padding:12px 14px;margin:8px 0}
.ls-say small{display:block;font-size:12px;font-weight:700;color:var(--i5c)}.ls-say .h{margin:0;font-size:16.5px;line-height:1.5;font-style:italic}
.ls-say .h.dim{font-style:normal;color:var(--i5c);font-size:14px}.ls-say .h.hid{filter:blur(6px);cursor:pointer;user-select:none}
.ls-say.sm{padding:8px 10px}.ls-say.sm .h{font-size:14.5px}
.ls-pb{width:48px;height:48px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}.ls-pb svg{width:21px;height:21px}
.ls-pb.big{width:60px;height:60px}.ls-pb.big svg{width:26px;height:26px}.ls-pb.sm{width:38px;height:38px}.ls-pb.sm svg{width:17px;height:17px}.ls-pb.or{background:var(--mam)}
.ls-note{background:#F0FBF4;border:1px solid #BDE8CC;border-radius:14px;padding:11px 13px;font-size:14.5px;line-height:1.5;color:#0E5A30;margin-top:8px}
.ls-note.tr{background:#FFF1E6;border-color:#F7C9A6;color:#6B2A06}
.ls-steps{display:grid;gap:10px}.ls-steps>div{display:flex;gap:12px;background:var(--sur2);border:1px solid var(--ln);border-radius:16px;padding:12px 14px}
.ls-steps span{width:32px;height:32px;border-radius:10px;background:var(--mb);color:#fff;display:grid;place-items:center;font-weight:800;flex:none}
.ls-steps p{margin:0;font-size:14px;line-height:1.5;color:var(--i7c)}.ls-steps b{display:block;color:var(--i9,#12172B);font-size:15px}
.ls-rules p{background:#FFFBEB;border:1.5px solid #FCE7A6;border-radius:14px;padding:12px 14px;margin:0 0 10px;font-size:15.5px;line-height:1.5;color:#5C4306}
.ls-voc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.ls-voc button{text-align:left;background:var(--sur2);border:1.5px solid var(--ln);border-radius:14px;padding:10px 12px;cursor:pointer}
.ls-voc button.on{border-color:var(--mb);background:var(--msoft)}.ls-voc b{display:block;font-size:15.5px}.ls-voc span{font-size:13px;color:var(--i5c);font-weight:600}
.ls-fe{background:var(--sur2);border:1.5px solid var(--ln);border-radius:20px;padding:16px}
.ls-fe .t{display:flex;align-items:center;gap:10px}.ls-fe .t b{font-size:26px;letter-spacing:-.02em;flex:1}
.ls-fe .uz{font-size:15px;color:var(--i5c);font-weight:600;margin:2px 0 10px}
.ls-fe .sy{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px}.ls-fe .sy small{width:100%;font-size:12px;font-weight:700;color:var(--i5c)}
.ls-fe .sy i{font-style:normal;font-size:13.5px;font-weight:700;background:#F0FBF4;color:#0E7A3E;border:1px solid #BDE8CC;border-radius:9px;padding:4px 9px}
.ls-ops{display:grid;gap:8px;margin-top:12px}.ls-ops.grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.ls-ops button{text-align:left;min-height:54px;border-radius:16px;border:2px solid var(--ln);background:var(--sur2);font-size:15.5px;font-weight:700;padding:10px 14px;cursor:pointer;line-height:1.35}
.ls-ops button:hover:not(:disabled){border-color:var(--mb)}.ls-ops button:disabled{cursor:default}
.ls-ops button.right,.ls-yn button.right{background:#E9F8EF;border-color:var(--mok);color:#0E5A30}.ls-ops button.wrong,.ls-yn button.wrong{background:#FDE7E8;border-color:var(--mbad);color:#8E1C22}
.ls-aop{display:grid;gap:8px;margin-top:8px}.ls-aop .ao{display:flex;align-items:center;gap:12px;background:var(--sur2);border:2px solid var(--ln);border-radius:16px;padding:10px 12px}
.ls-aop .ao span{flex:1;font-weight:800;font-size:16px}.ls-aop .ao em{display:block;font-weight:500;font-size:14px;color:var(--i7c);margin-top:2px}
.ls-aop .pk{border:1.5px solid var(--ln);background:var(--sur2);border-radius:12px;min-height:40px;padding:0 14px;font-weight:800;cursor:pointer}.ls-aop .pk:hover:not(:disabled){border-color:var(--mb);color:var(--mb)}
.ls-aop .ao.right{border-color:var(--mok);background:#F0FBF4}.ls-aop .ao.wrong{border-color:var(--mbad);background:#FFF5F5}.ls-aop .ao.off{opacity:.75}
.ls-cz{background:var(--sur2);border:1.5px solid var(--ln);border-radius:18px;padding:16px;font-size:19px;line-height:1.6;font-weight:600}
.ls-cz .gap{display:inline-block;min-width:90px;border-bottom:3px solid var(--mb);color:var(--mb);text-align:center;font-weight:800;padding:0 6px}.ls-cz .gap.ok{border-color:var(--mok);color:var(--mok)}
.ls-yn{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.ls-yn button{min-height:62px;border-radius:18px;border:2px solid var(--ln);background:var(--sur2);font-size:16.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.ls-yn button svg{width:20px;height:20px}.ls-yn .y{color:#0E7A3E}.ls-yn .n{color:#C2410C}.ls-yn button:disabled{cursor:default}
.ls-mg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ls-mg>div{display:grid;gap:8px;align-content:start}
.ls-mg button{min-height:52px;border-radius:14px;border:2px solid var(--ln);background:var(--sur2);font-size:14.5px;font-weight:700;padding:8px 10px;cursor:pointer;line-height:1.3;transition:opacity .25s,transform .1s}
.ls-mg button.sel{border-color:var(--mb);background:var(--msoft)}.ls-mg button.done{border-color:var(--mok);background:#E9F8EF;color:#0E5A30;opacity:.55;cursor:default}
.ls-mg button.shake{animation:lsh .4s;border-color:var(--mbad)}@keyframes lsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.ls-mo{display:grid;gap:6px;margin-bottom:12px}.ls-mo>div{display:flex;gap:10px;align-items:center;background:var(--sur2);border:1px solid var(--ln);border-radius:12px;padding:8px 10px;font-size:14.5px;font-weight:600}
.ls-mo span{width:26px;height:26px;border-radius:8px;background:var(--i9,#12172B);color:var(--sur2);display:grid;place-items:center;font-weight:800;flex:none;font-size:13px}
.ls-ms{display:grid;gap:10px}.ls-ms .r{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;background:var(--sur2);border:2px solid var(--ln);border-radius:18px;padding:12px}
.ls-ms .r b{font-size:15px}.ls-ms .ch{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.ls-ms .ch button{min-height:44px;border-radius:12px;border:1.5px solid var(--ln);background:var(--sur2);font-weight:800;font-size:16px;cursor:pointer}
.ls-ms .ch button.on{background:var(--mb);border-color:var(--mb);color:#fff}.ls-ms .ch button.tk:not(.on){color:var(--i5c);background:var(--bg,#F6F8FC)}
.ls-ms .ch button.ans{box-shadow:0 0 0 3px var(--mok)}.ls-ms .r.right{border-color:var(--mok)}.ls-ms .r.wrong{border-color:var(--mbad)}
.ls-ms .tx{grid-column:1/-1;margin:4px 0 0;font-size:14.5px;line-height:1.5;font-style:italic}.ls-ms .tx em{display:block;font-style:normal;color:var(--i7c);margin-top:4px;font-size:14px}
.ls-ft{flex:none;border-top:1px solid var(--ln);background:var(--sur2);padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:10px;align-items:stretch}
.ls-ft:empty{display:none}.ls-ft>*{max-width:640px;width:100%;margin:0 auto}
.ls-ft.okf{background:#E9F8EF;border-color:#BDE8CC}.ls-ft.badf{background:#FFF1F1;border-color:#F5C2C4}
.ls-go{width:100%;min-height:52px;font-size:16px}
.ls-hint{text-align:center;color:var(--i5c);font-size:13.5px;font-weight:700;padding:6px 0}
.ls-fb{display:flex;gap:12px;align-items:flex-start}.ls-fb .ic{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none;color:#fff}.ls-fb .ic svg{width:18px;height:18px}
.ls-fb.ok .ic{background:var(--mok)}.ls-fb.bad .ic{background:var(--mbad)}
.ls-fb b{display:block;font-size:17px}.ls-fb.ok b{color:#0E7A3E}.ls-fb.bad b{color:#B4232A}.ls-fb p{margin:3px 0 0;font-size:14.5px;line-height:1.5;color:var(--i7c)}.ls-fb small{display:block;margin-top:4px;font-size:12.5px;color:var(--i5c);font-weight:600}
.ls-end{text-align:center;padding:30px 10px}.ls-end .stars{font-size:52px;letter-spacing:6px;color:var(--ln)}.ls-end .stars .on{color:#F2B33D}
.ls-end h2{font-size:28px;margin:8px 0 4px}.ls-end p{color:var(--i7c);font-size:15px;margin:0}
.ls-gl{display:inline-block;margin-top:14px;background:var(--msoft);color:var(--mb);font-weight:800;border-radius:99px;padding:8px 14px;font-size:14px}
.ls-eb{display:flex;flex-direction:column;gap:8px;max-width:360px;margin:22px auto 0}
body.dark .ls-note{background:#10291B;border-color:#1F5A37;color:#BFEACE}body.dark .ls-note.tr{background:#2A1A10;border-color:#6B3A1A;color:#F5D2B8}
body.dark .ls-rules p{background:#2A230C;border-color:#5C4A12;color:#F5E2A8}body.dark .ls-fe .sy i{background:#10291B;color:#9FD9B5;border-color:#1F5A37}
body.dark .ls-ft.okf{background:#10291B;border-color:#1F5A37}body.dark .ls-ft.badf{background:#2E1416;border-color:#6B2A2E}
body.dark .ls-ops button.right,body.dark .ls-yn button.right,body.dark .ls-mg button.done{background:#10291B;color:#BFEACE}body.dark .ls-ops button.wrong,body.dark .ls-yn button.wrong{background:#2E1416;color:#F5C2C4}
body.dark .ls-aop .ao.right{background:#10291B}body.dark .ls-aop .ao.wrong{background:#2E1416}
/* konspekt */
.kn-bar{flex:none;background:var(--sur2);border-bottom:1px solid var(--ln);padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.kn-bar input{width:100%;max-width:976px;margin:0 auto;min-height:46px;border-radius:14px;border:1.5px solid var(--ln);background:var(--bg,#F6F8FC);color:inherit;font:inherit;font-size:15px;padding:0 14px}
.kn-ch{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;max-width:976px;margin:0 auto;width:100%}.kn-ch::-webkit-scrollbar{display:none}
.kn-ch button{flex:none;border:1.5px solid var(--ln);background:var(--sur2);border-radius:99px;min-height:34px;padding:0 12px;font-size:13px;font-weight:700;cursor:pointer}
.kn-ch button[aria-pressed=true]{background:var(--i9,#12172B);color:var(--sur2);border-color:var(--i9,#12172B)}
.kn-u{margin-bottom:22px}.kn-u h2{display:flex;align-items:center;gap:10px;font-size:18px;margin:0 0 10px}
.kn-u h2 .ic{width:34px;height:34px;border-radius:10px;background:var(--uc);color:#fff;display:grid;place-items:center}
.kn-rule{background:#FFFBEB;border:1.5px solid #FCE7A6;border-radius:14px;padding:4px 12px 10px;margin-bottom:8px;color:#5C4306}.kn-rule p{margin:6px 0 0;font-size:14px;line-height:1.5}
.kn-r{display:grid;grid-template-columns:40px minmax(0,1fr);gap:10px;align-items:start;padding:9px 2px;border-bottom:1px solid var(--ln)}
.kn-r b{display:block;font-size:15px}.kn-r span{font-size:14px;color:var(--i7c);line-height:1.45}.kn-r i{color:var(--i9,#12172B)}
.kn-pb{width:36px;height:36px;border-radius:50%;border:0;background:var(--msoft);color:var(--mb);display:grid;place-items:center;cursor:pointer}.kn-pb svg{width:16px;height:16px}
.kn-voc{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.kn-voc button{border:1px solid var(--ln);background:var(--sur2);border-radius:10px;padding:6px 10px;font-size:13.5px;cursor:pointer;color:var(--i7c)}.kn-voc b{color:var(--i9,#12172B)}
body.dark .kn-rule{background:#2A230C;border-color:#5C4A12;color:#F5E2A8}
body.dark .fl-c .sy i{background:#10291B;color:#9FD9B5;border-color:#1F5A37}body.dark .ex-v.ok{background:#10291B;color:#9FD9B5}body.dark .ex-v.bad{background:#2E1416;color:#F5A8AB}
.spz .k7{max-width:620px}
.spz .k7-go{width:100%;display:flex;align-items:center;gap:16px;text-align:left;background:var(--uc);color:#fff;border:0;border-radius:20px;padding:18px 18px 18px 20px;cursor:pointer;margin-top:4px}
.spz .k7-go .tx{flex:1;min-width:0}
.spz .k7-go small{display:block;font-size:13px;font-weight:600;opacity:.8}
.spz .k7-go b{display:block;font-size:22px;font-weight:800;letter-spacing:-.01em;margin-top:2px}
.spz .k7-go .u{display:block;font-size:13.5px;opacity:.8;margin-top:2px}
.spz .k7-go .pl{width:52px;height:52px;border-radius:50%;background:#fff;color:var(--uc);display:grid;place-items:center;flex:none}
.spz .k7-go .pl svg{width:22px;height:22px;margin-left:2px}
.spz .k7-go:active{transform:scale(.99)}
.spz .k7-end{background:var(--sur2);border:1px solid var(--ln);border-radius:20px;padding:18px 20px}
.spz .k7-end b{display:block;font-size:20px}.spz .k7-end span{color:var(--i5c);font-size:14px}
.spz .k7-pr{display:flex;align-items:center;gap:12px;margin:14px 2px 6px;font-size:13px;color:var(--i5c);font-weight:600}
.spz .k7-pr .bar{flex:0 0 72px;height:5px;border-radius:3px;background:var(--ln);overflow:hidden}
.spz .k7-pr .bar i{display:block;height:100%;background:var(--mok);border-radius:3px}
.spz .k7-h{font-size:13px;font-weight:700;color:var(--i5c);margin:26px 4px 8px;letter-spacing:0}
.spz .k7-g{background:var(--sur2);border:1px solid var(--ln);border-radius:18px;overflow:hidden}
.spz .k7-r{width:100%;display:flex;align-items:center;gap:14px;text-align:left;background:transparent;border:0;padding:13px 14px;cursor:pointer;color:inherit}
.spz .k7-g .k7-r+.k7-r{border-top:1px solid var(--ln)}
.spz .k7-r:hover{background:color-mix(in srgb,var(--ln) 35%,transparent)}
.spz .k7-r .ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none;color:var(--uc);background:color-mix(in srgb,var(--uc) 13%,transparent)}
.spz .k7-r .tx{flex:1;min-width:0}
.spz .k7-r b{display:block;font-size:15.5px;font-weight:700}
.spz .k7-r small{display:block;color:var(--i5c);font-size:13px;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.spz .k7-r .n{font-size:13px;font-weight:700;color:var(--i5c);flex:none}
.spz .k7-r .n.ok{color:var(--mok)}.spz .k7-r .n svg{width:18px;height:18px}
.spz .k7-r .ch{color:var(--i5c);opacity:.5;flex:none;display:grid}
.spz .k7-r.cur b{color:var(--uc)}
.spz .k7-rv{background:var(--sur2);border:1px solid var(--ln);border-radius:18px;margin-top:12px;--uc:var(--mb)}

.spz .l8c{width:100%;display:flex;align-items:center;gap:16px;text-align:left;border:0;border-radius:22px;padding:20px 18px 20px 22px;cursor:pointer;background:var(--msoft);color:var(--i9,#12172B)}
.spz .l8c .tx{flex:1;min-width:0}
.spz .l8c b{display:block;font-size:21px;font-weight:800;letter-spacing:-.01em}
.spz .l8c .d{display:block;font-size:14px;color:var(--i7c);margin-top:3px}
.spz .l8c .bar{display:block;height:5px;border-radius:3px;background:color-mix(in srgb,var(--mb) 18%,transparent);margin-top:12px;overflow:hidden;max-width:220px}
.spz .l8c .bar i{display:block;height:100%;background:var(--mb);border-radius:3px}
.spz .l8c .pl{width:54px;height:54px;border-radius:50%;background:var(--mb);color:#fff;display:grid;place-items:center;flex:none}
.spz .l8c .pl svg{width:22px;height:22px;margin-left:2px}
.spz .l8c:active,.spz .l8t:active{transform:scale(.99)}
.spz .l8t{width:100%;display:block;text-align:left;border:1px solid var(--ln);border-radius:22px;padding:18px 20px;cursor:pointer;background:var(--sur2);color:var(--i9,#12172B)}
.spz .l8t .hd{display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;color:var(--mam)}
.spz .l8t .hd span+span{color:var(--i5c);font-weight:600}
.spz .l8t .q{display:block;font-family:Georgia,'Times New Roman',serif;font-size:23px;line-height:1.3;margin:12px 0 14px;letter-spacing:-.005em}
.spz .l8t .q::before{content:'“'}.spz .l8t .q::after{content:'”'}
.spz .l8t .ft{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px;color:var(--i5c)}
.spz .l8t .go{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--mam) 14%,transparent);color:var(--mam);flex:none}
.spz .dz{max-width:600px}
.spz .dz-tk{display:flex;gap:3px;margin:2px 0 10px}
.spz .dz-tk i{flex:1;height:6px;border-radius:3px;background:var(--ln)}
.spz .dz-tk i.ok{background:var(--mok)}.spz .dz-tk i.bad{background:var(--mbad)}.spz .dz-tk i.now{background:var(--mb)}
.spz .dz-top{display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;color:var(--i5c);margin-bottom:14px}
.spz .dz-top .run{color:var(--mok)}
.spz .dz-c{background:var(--sur2);border:1px solid var(--ln);border-radius:24px;padding:22px 20px}
.spz .dz-l{font-size:13px;font-weight:600;color:var(--i5c)}
.spz .dz-st{font-family:Georgia,'Times New Roman',serif;font-size:clamp(24px,4vw,30px);line-height:1.25;margin:6px 0 18px}
.spz .dz-sp{display:flex;align-items:center;gap:14px;background:var(--bg,#F6F8FC);border-radius:18px;padding:12px 14px 12px 12px}
.spz .dz-sp .pb{width:52px;height:52px;border-radius:50%;border:0;background:var(--mb);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}
.spz .dz-sp .pb svg{width:22px;height:22px}
.spz .dz-sp .body{flex:1;min-width:0}
.spz .dz-wv{display:flex;align-items:center;gap:3px;height:34px}
.spz .dz-wv i{flex:1;max-width:5px;height:calc(var(--h)*100%);border-radius:3px;background:color-mix(in srgb,var(--mb) 35%,transparent);transform-origin:center}
.spz .dz-sp.on .dz-wv i{background:var(--mb);animation:dzw .7s ease-in-out var(--d) infinite alternate}
@keyframes dzw{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.spz .dz-sp.tx q{display:block;font-size:16px;line-height:1.5;font-style:italic;color:var(--i9,#12172B);quotes:'«' '»'}
.spz .dz-q{text-align:center;font-size:14px;color:var(--i5c);margin:18px 0 10px}
.spz .dz-bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.spz .dz-q+.dz-bt{margin-top:0}
.spz .dz-bt button{min-height:58px;border-radius:16px;border:1.5px solid var(--ln);background:var(--sur2);font-size:16.5px;font-weight:700;cursor:pointer}
.spz .dz-bt .y{color:#0E7A3E}.spz .dz-bt .n{color:#C2410C}
.spz .dz-bt .y:hover{border-color:var(--mok)}.spz .dz-bt .n:hover{border-color:var(--mam)}
.spz .dz-bt button.right{background:var(--mok);border-color:var(--mok);color:#fff}
.spz .dz-bt button.wrong{background:var(--mbad);border-color:var(--mbad);color:#fff}
.spz .dz-bt button:disabled{cursor:default}
.spz .dz-bt button:disabled:not(.right):not(.wrong){opacity:.45}
.spz .dz-fb{margin-top:16px;font-size:15px;line-height:1.55;color:var(--i7c)}
.spz .dz-fb b{display:block;font-size:16px;margin-bottom:2px}
.spz .dz-fb.ok b{color:#0E7A3E}.spz .dz-fb.bad b{color:var(--mbad)}
.spz .dz-fb p{margin:0}
.spz .dz-nx{width:100%;margin-top:16px;justify-content:center}
.spz .dz-end{text-align:center;padding:26px 8px 6px}
.spz .dz-end .sc{font-size:64px;font-weight:800;letter-spacing:-.03em;line-height:1}
.spz .dz-end .sc span{font-size:28px;color:var(--i5c);font-weight:700}
.spz .dz-end p{font-size:15.5px;color:var(--i7c);margin:12px auto 18px;max-width:420px;line-height:1.5}
.spz .dz-ac{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.spz .dz-w{padding:14px 16px;font-size:14.5px;line-height:1.5}
.spz .dz-w+.dz-w{border-top:1px solid var(--ln)}
.spz .dz-w b{display:block;font-size:15.5px}
.spz .dz-w q{display:block;font-style:italic;color:var(--i7c);margin:2px 0 4px;quotes:'«' '»'}
.spz .dz-w p{margin:0;color:var(--i5c)}

/* v9: chegarasiz yuzalar, taktil tugmalar, pushti aksent */
.spz{--pk:#EC4899;--pkd:#C0267A;--pk2:#F9A8D4;--pks:#FDF0F6;--shd:0 1px 2px rgba(18,23,43,.05),0 10px 28px -14px rgba(18,23,43,.18)}
body.dark .spz{--pks:#2A1724;--shd:0 1px 2px rgba(0,0,0,.4),0 10px 28px -14px rgba(0,0,0,.6)}
.spz .l8c{position:relative;overflow:hidden;color:#fff;border-radius:22px;padding:22px 18px 22px 22px;
 background:radial-gradient(90% 120% at 100% 0%,rgba(244,114,182,.75) 0,rgba(244,114,182,0) 55%),linear-gradient(135deg,#2448C8 0%,#3366F0 70%);box-shadow:0 18px 34px -18px rgba(36,72,200,.7)}
.spz .l8c .tx,.spz .l8c .pl{position:relative;z-index:1}
.spz .l8c .d{color:rgba(255,255,255,.82)}
.spz .l8c .bar{background:rgba(255,255,255,.22)}
.spz .l8c .bar i{background:var(--pk2)}
.spz .l8c .pl{border-radius:17px;background:#fff;color:#2448C8;box-shadow:0 4px 0 rgba(10,20,80,.25)}
.spz .l8c .art{position:absolute;right:0;top:0;width:170px;height:170px;fill:none;stroke:rgba(255,255,255,.16);stroke-width:1.2;z-index:0}
.spz .l8t{position:relative;overflow:hidden;border:0;box-shadow:var(--shd);border-radius:22px}
.spz .l8t::before{content:'“';position:absolute;right:96px;top:-30px;font:700 150px/1 Georgia,serif;color:var(--pk);opacity:.13;pointer-events:none}
.spz .l8t .hd{color:var(--pkd)}
body.dark .spz .l8t .hd{color:var(--pk2)}
.spz .l8t .q{position:relative;background:linear-gradient(transparent 62%,var(--pks) 62%);display:inline;padding:0 2px;line-height:1.5}
.spz .l8t .ft{margin-top:14px}
.spz .l8t .go{border-radius:12px;background:var(--pk);color:#fff;box-shadow:0 3px 0 var(--pkd)}
/* kurs sahifasi */
.spz .k7-go{position:relative;overflow:hidden;background:radial-gradient(80% 130% at 100% 0%,rgba(244,114,182,.7) 0,rgba(244,114,182,0) 55%),var(--uc);box-shadow:0 16px 30px -18px var(--uc)}
.spz .k7-go .pl{border-radius:16px;box-shadow:0 4px 0 rgba(0,0,0,.18)}
.spz .k7-g,.spz .k7-rv,.spz .k7-end{border:0;box-shadow:var(--shd)}
.spz .k7-g .k7-r+.k7-r{border-top:0;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ln) 70%,transparent)}
.spz .k7-r .ic{border-radius:12px}
.spz .k7-pr .bar i{background:linear-gradient(90deg,var(--mb),var(--pk))}
.spz .k7-h{display:flex;align-items:center;gap:8px}
.spz .k7-h::before{content:'';width:6px;height:6px;border-radius:2px;background:var(--pk);transform:rotate(45deg)}
/* tuzoq o'yini */
.spz .dz-tk i{height:5px;border-radius:2px}
.spz .dz-tk i.now{background:var(--pk)}
.spz .dz-top .run{color:var(--pkd)}
.spz .dz-c{position:relative;overflow:hidden;border:0;box-shadow:var(--shd);border-radius:24px}
.spz .dz-c::before{content:'“';position:absolute;right:10px;top:-40px;font:700 170px/1 Georgia,serif;color:var(--pk);opacity:.11;pointer-events:none}
.spz .dz-l{color:var(--pkd);font-weight:700}
body.dark .spz .dz-l{color:var(--pk2)}
.spz .dz-sp{background:linear-gradient(110deg,color-mix(in srgb,var(--mb) 7%,var(--sur2)),var(--pks));border-radius:16px}
.spz .dz-sp .pb{border-radius:15px;background:var(--mb);box-shadow:0 4px 0 #1E4FC2}
.spz .dz-sp .pb:active{transform:translateY(3px);box-shadow:0 1px 0 #1E4FC2}
.spz .dz-wv i{background:var(--c);opacity:.35}
.spz .dz-sp.on .dz-wv i{background:var(--c);opacity:1}
.spz .dz-bt{gap:12px}
.spz .dz-bt button{position:relative;border:0;border-radius:14px;min-height:60px;display:flex;align-items:center;justify-content:center;gap:10px;background:var(--sur2);
 box-shadow:0 0 0 1.5px color-mix(in srgb,currentColor 22%,transparent) inset,0 4px 0 color-mix(in srgb,currentColor 28%,transparent);transition:transform .08s,box-shadow .08s}
.spz .dz-bt button:not(:disabled):active{transform:translateY(3px);box-shadow:0 0 0 1.5px color-mix(in srgb,currentColor 22%,transparent) inset,0 1px 0 color-mix(in srgb,currentColor 28%,transparent)}
.spz .dz-bt .k{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:15px;background:color-mix(in srgb,currentColor 13%,transparent)}
.spz .dz-bt .k svg{width:16px;height:16px}
.spz .dz-bt .n{color:var(--pkd)}
body.dark .spz .dz-bt .n{color:var(--pk2)}
.spz .dz-bt button.right{background:var(--mok);color:#fff;box-shadow:0 4px 0 #0E7A3E}
.spz .dz-bt button.wrong{background:var(--mbad);color:#fff;box-shadow:0 4px 0 #A92F34}
.spz .dz-bt button.right .k,.spz .dz-bt button.wrong .k{background:rgba(255,255,255,.22)}
.spz .dz-fb{position:relative;padding-left:14px}
.spz .dz-fb::before{content:'';position:absolute;left:0;top:3px;bottom:3px;width:3px;border-radius:2px;background:var(--mok)}
.spz .dz-fb.bad::before{background:var(--pk)}
.spz .dz-nx,.spz .dz-ac .sp-btn{border:0;border-radius:14px;min-height:54px}
.spz .dz-nx,.spz .dz-ac .sp-btn.pri{background:#12172B;color:#fff;box-shadow:0 4px 0 #000}
body.dark .spz .dz-nx,body.dark .spz .dz-ac .sp-btn.pri{background:#F1F3F9;color:#12172B;box-shadow:0 4px 0 #9AA3B8}
.spz .dz-ac .sp-btn:not(.pri){background:var(--sur2);box-shadow:var(--shd)}
.spz .dz-nx:active,.spz .dz-ac .sp-btn.pri:active{transform:translateY(3px);box-shadow:0 1px 0 #000}
.spz .dz-end .sc{background:linear-gradient(120deg,var(--mb),var(--pk));-webkit-background-clip:text;background-clip:text;color:transparent}
.spz .dz-end .sc span{-webkit-text-fill-color:var(--i5c)}
.spz .dz .k7-g{border:0;box-shadow:var(--shd)}
.spz .dz-w+.dz-w{border-top:0;box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ln) 70%,transparent)}

/* v10: tuzoq o'yini — tungi akvarel */
.spz.dzn{--wp:#FF38A0;--wpl:#FF8CCB;--wb:#3A2EFF;--wbl:#9C96FF;background:#0A0610 url(ml-sp/dz-wc.v1.webp) center/cover no-repeat;color:#F4EEFF}
.spz.dzn .sp-top{position:relative;z-index:1;background:linear-gradient(#0A0610,rgba(10,6,16,0));border:0;color:#fff}
.spz.dzn .sp-tt small{color:rgba(255,255,255,.6)}
.spz.dzn .sp-ib{color:#fff}.spz.dzn .sp-ib:hover{background:rgba(255,255,255,.1)}
.spz.dzn .sp-sc{position:relative;z-index:1}
.spz.dzn #drL{color:rgba(255,255,255,.7)!important}
.spz .dz-stars{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.spz .dz-stars path{fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.9}
.spz .dz-stars .p{stroke:var(--wp)}.spz .dz-stars .b{stroke:#4B44FF}
.spz.dzn .dz-tk i{background:rgba(255,255,255,.13);height:5px}
.spz.dzn .dz-tk i.ok{background:var(--wb);box-shadow:0 0 8px rgba(58,46,255,.8)}
.spz.dzn .dz-tk i.bad{background:var(--wp);opacity:.45}
.spz.dzn .dz-tk i.now{background:#fff}
.spz.dzn .dz-top{color:rgba(255,255,255,.65)}
.spz.dzn .dz-top .run{color:var(--wpl)}
.spz.dzn .dz-c{background:rgba(13,8,24,.78);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:30px 26px 32px 24px;
 box-shadow:-6px 6px 0 rgba(255,56,160,.6),6px -5px 0 rgba(58,46,255,.6),0 30px 60px -20px #000;margin:6px}
.spz.dzn .dz-c::before{color:var(--wp);opacity:.28}
.spz.dzn .dz-l{color:var(--wpl)}
.spz.dzn .dz-st{color:#fff}
.spz.dzn .dz-sp{background:linear-gradient(110deg,rgba(58,46,255,.32),rgba(255,56,160,.24));border-radius:22px 16px 24px 14px}
.spz.dzn .dz-sp .pb{background:var(--wb);border-radius:46% 54% 42% 58% / 55% 45% 55% 45%;box-shadow:-3px 3px 0 var(--wp)}
.spz.dzn .dz-sp .pb:active{transform:translate(-2px,2px);box-shadow:-1px 1px 0 var(--wp)}
.spz.dzn .dz-wv i{opacity:.5}.spz.dzn .dz-sp.on .dz-wv i{opacity:1;box-shadow:0 0 6px var(--c)}
.spz.dzn .dz-sp.tx q{color:#fff}
.spz.dzn .dz-q{color:rgba(255,255,255,.62)}
.spz.dzn .dz-bt{gap:16px;padding:0 4px}
.spz.dzn .dz-bt button{color:#fff;font-weight:800;min-height:62px}
.spz.dzn .dz-bt .y{background:var(--wb);border-radius:20px 26px 18px 24px;box-shadow:-4px 4px 0 var(--wp)}
.spz.dzn .dz-bt .n{background:var(--wp);border-radius:26px 18px 24px 20px;box-shadow:4px 4px 0 var(--wb)}
.spz.dzn .dz-bt button:not(:disabled):active{transform:translate(0,3px);box-shadow:none}
.spz.dzn .dz-bt .k{background:rgba(255,255,255,.22);color:#fff}
.spz.dzn .dz-bt button:disabled:not(.right):not(.wrong){opacity:.28}
.spz.dzn .dz-bt button.right{box-shadow:0 0 0 3px #fff,0 0 24px rgba(255,255,255,.35)}
.spz.dzn .dz-bt .y.right{background:var(--wb)}.spz.dzn .dz-bt .n.right{background:var(--wp)}
.spz.dzn .dz-bt button.wrong{opacity:.5;text-decoration:line-through;text-decoration-thickness:2px;box-shadow:none}
.spz.dzn .dz-bt .y.wrong{background:var(--wb)}.spz.dzn .dz-bt .n.wrong{background:var(--wp)}
.spz.dzn .dz-fb{color:rgba(255,255,255,.82)}
.spz.dzn .dz-fb::before{background:var(--wbl)}.spz.dzn .dz-fb.bad::before{background:var(--wp)}
.spz.dzn .dz-fb.ok b{color:var(--wbl)}.spz.dzn .dz-fb.bad b{color:var(--wpl)}
.spz.dzn .dz-nx,.spz.dzn .dz-ac .sp-btn.pri{background:#fff;color:#0A0610;border-radius:22px 18px 24px 16px;box-shadow:-4px 4px 0 var(--wp),4px 4px 0 var(--wb)}
.spz.dzn .dz-nx:active,.spz.dzn .dz-ac .sp-btn.pri:active{transform:translateY(3px);box-shadow:-2px 1px 0 var(--wp),2px 1px 0 var(--wb)}
.spz.dzn .dz-ac{gap:14px}
.spz.dzn .dz-ac .sp-btn:not(.pri){background:rgba(255,255,255,.1);color:#fff;box-shadow:none;border-radius:18px 22px 16px 24px}
.spz.dzn .dz-end .sc{background:linear-gradient(120deg,var(--wbl),var(--wpl));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(-3px 3px 0 rgba(255,56,160,.35))}
.spz.dzn .dz-end .sc span{-webkit-text-fill-color:rgba(255,255,255,.55)}
.spz.dzn .dz-end p{color:rgba(255,255,255,.8)}
.spz.dzn .k7-h{color:rgba(255,255,255,.7)}.spz.dzn .k7-h::before{background:var(--wp)}
.spz.dzn .k7-g{background:rgba(13,8,24,.78);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:26px 22px 28px 20px;box-shadow:-5px 5px 0 rgba(255,56,160,.5),5px -4px 0 rgba(58,46,255,.5)}
.spz.dzn .dz-w b{color:#fff}.spz.dzn .dz-w q{color:rgba(255,255,255,.78)}.spz.dzn .dz-w p{color:rgba(255,255,255,.55)}
.spz.dzn .dz-w+.dz-w{box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}


/* v7: doim ko'rinib turadigan boshlash paneli */
.sp-bar{flex:none;background:var(--sur2);border-top:1px solid var(--line,#E5E9F2);padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px))}
.sp-bar .in{max-width:964px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px 10px;align-items:center}
.sp-bar .md{grid-column:1/-1;font-size:13px;line-height:1.4;color:var(--i5,#6B7488);margin:0}
.sp-bar .sp-modes{display:flex;gap:4px;background:var(--bg,#F6F8FC);border:1px solid var(--line,#E5E9F2);border-radius:14px;padding:3px}
.sp-bar .sp-mode{flex:1;border:0;background:transparent;border-radius:11px;min-height:44px;padding:0 6px;text-align:center;font-size:14.5px;font-weight:700;color:var(--i5,#6B7488)}
.sp-bar .sp-mode[aria-pressed=true]{background:var(--mb);color:#fff}
.sp-bar .sp-start{margin:0;min-height:52px;font-size:16px}
@media(min-width:761px){.sp-bar .in{grid-template-columns:minmax(0,1fr) 230px 200px}.sp-bar .md{grid-column:auto}}
@media(max-height:480px){.sp-bar .md{display:none}.sp-bar .in{grid-template-columns:1fr 1fr}.sp-bar{padding-top:6px}}
@media(max-width:760px){.sp-hero{background:transparent!important;border:0!important;border-radius:0!important;padding:0 2px!important}.sp-hero .sp-art{display:none}.sp-hero h1{font-size:25px;margin:0 0 6px}}
.sp-hero h1{margin-top:0}

.sp-set .hd{flex:1;min-width:0}.sp-set{flex-direction:row;align-items:center;gap:12px;padding:12px 14px}.sp-set .ft{flex:none}
.sp-set[aria-pressed=true]{box-shadow:none;background:var(--msoft)}.sp-set[aria-pressed=true] .n{background:var(--mb);color:#fff}
.sp-set .sc{color:var(--i5c);font-weight:700}
.sp-hero+.sp-more{margin-top:18px}
@media(min-width:761px){.sp-more{grid-template-columns:1fr 1fr}.sp-sets{grid-template-columns:repeat(auto-fill,minmax(290px,1fr))}}
@media(max-width:600px){.sp-sets{gap:8px}.spz .l8c{padding:16px 16px 16px 18px}.spz .l8t{padding:14px 16px}.spz .l8t .q{font-size:20px;margin:8px 0 10px}}

.sp-bar .sp-modes{background:color-mix(in srgb,var(--line,#E5E9F2) 70%,transparent);border-color:transparent}
.sp-bar .sp-mode[aria-pressed=true]{background:var(--sur2);color:var(--i9,#12172B);box-shadow:0 1px 3px rgba(18,23,43,.16)}
body.dark .sp-bar .sp-mode[aria-pressed=true]{background:#39425A}
.sp-hero{display:block;background:transparent;border:0;border-radius:0;padding:0 2px}
.sp-hero h1{font-size:clamp(25px,3vw,30px);margin:0 0 6px}
body.dark .sp-set .n{color:#A9C2FF}
`;
function css(){ const o=document.getElementById('spCss'); if(o&&o.dataset.v==='11') return; if(o) o.remove(); const s=document.createElement('style'); s.id='spCss'; s.dataset.v='11'; s.textContent=CSS; document.head.appendChild(s); }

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
/* Ovoz: Web Audio. Telegram/WebView ichida play() faqat bosish paytida ruxsat etiladi,
   fetch/await dan keyin esa bloklanadi. AudioContext birinchi bosishda bir marta "ochiladi" —
   keyin har qanday paytda ijro etsa bo'ladi. AudioContext yo'q bo'lsa — eski <audio>. */
const AU={ctx:null,ok:false};
function actx(){ if(AU.ctx) return AU.ctx; const K=window.AudioContext||window.webkitAudioContext; if(!K) return null;
  try{ AU.ctx=new K(); }catch(e){ return null; }
  try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
  return AU.ctx; }
function auUnlock(){ const c=actx(); if(!c) return;
  try{ if(c.state!=='running') c.resume(); }catch(e){}
  if(!AU.ok){ try{ const b=c.createBuffer(1,1,22050), s=c.createBufferSource(); s.buffer=b; s.connect(c.destination); s.start(0); AU.ok=true; }catch(e){} } }
['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,auUnlock,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&AU.ctx&&AU.ctx.state!=='running'&&AU.ok) try{ AU.ctx.resume(); }catch(e){} });
function decode(c,ab){ return new Promise((res,rej)=>{ let d=false; const p=c.decodeAudioData(ab,x=>{ d=true; res(x); },e=>{ d=true; rej(e||new Error('decode')); }); if(p&&p.then) p.then(x=>{ if(!d) res(x); },e=>{ if(!d) rej(e); }); }); }

class WClip{
  constructor(src){ this.c=actx(); this.buf=null; this.node=null; this.pos=0; this.t0=0; this.at=0; this.rate=1; this.run=false; this.gen=0;
    this.stopAt=null; this.on=null; this.end=null; this.raf=0;
    this.ready=fetch(src).then(r=>r.arrayBuffer()).then(ab=>decode(this.c,ab)).then(b=>{ this.buf=b; return b; }); this.ready.catch(()=>{}); }
  get time(){ return this.run? this.t0+(this.c.currentTime-this.at)*this.rate : this.pos; }
  get playing(){ return this.run; }
  _kill(){ this.gen++; if(this.node){ try{ this.node.onended=null; this.node.stop(); }catch(e){} try{ this.node.disconnect(); }catch(e){} this.node=null; } cancelAnimationFrame(this.raf); }
  _start(t0){ const c=this.c, g=++this.gen; auUnlock();
    const go=()=>{ if(g!==this.gen) return; const b=this.buf; t0=Math.max(0,Math.min(t0,b.duration-.01));
      const n=c.createBufferSource(); n.buffer=b; n.playbackRate.value=this.rate; n.connect(c.destination);
      const dur=this.stopAt!=null? Math.max(.01,this.stopAt-t0) : undefined;
      try{ dur!=null? n.start(0,t0,dur) : n.start(0,t0); }catch(e){ return; }
      this.node=n; this.t0=t0; this.at=c.currentTime; this.run=true;
      n.onended=()=>{ if(g!==this.gen) return; this._done(); };
      this.tick();
      setTimeout(()=>{ if(g===this.gen&&c.state!=='running'){ this._kill(); this.run=false; this.pos=t0; const f=this.end; this.end=null; if(f) f(); blockedHint(); } },700); };
    if(this.buf) go(); else this.ready.then(go,()=>{ if(g!==this.gen) return; const f=this.end; this.end=null; if(f) f(); toast("Ovoz yuklanmadi. Internetni tekshiring."); }); }
  _done(){ this._kill(); this.run=false; this.pos=this.stopAt!=null?this.stopAt:(this.buf?this.buf.duration:0); const e=this.end; this.stopAt=null; this.on=null; this.end=null; if(e) e(); }
  tick(){ cancelAnimationFrame(this.raf); const f=()=>{ if(!this.run) return; const t=this.time; if(this.on) this.on(t);
      if(this.stopAt!=null&&t>=this.stopAt+.05){ this._done(); return; } this.raf=requestAnimationFrame(f); }; this.raf=requestAnimationFrame(f); }
  play(t0,t1,{on,end,rate}={}){ this.stop(true); this.stopAt=t1==null?null:t1; this.on=on||null; this.end=end||null; this.rate=rate||1; this._start(t0||0); }
  pause(){ if(!this.run) return; this.pos=this.time; this._kill(); this.run=false; }
  resume(){ if(this.run) return; this._start(this.pos); }
  stop(silent){ if(this.run) this.pos=this.time; this._kill(); this.run=false; if(!silent){ this.stopAt=null; this.on=null; this.end=null; } }
  setRate(r){ if(this.run){ const t=this.time; this.rate=r; this._kill(); this.run=false; this._start(t); } else this.rate=r; }
  destroy(){ this.stop(); this.buf=null; }
}
class HClip{
  constructor(src){ this.a=new Audio(); this.a.preload='auto'; this.a.src=src; this.stopAt=null; this.raf=0; this.on=null; this.end=null;
    this.ready=new Promise(res=>{ const f=()=>{ this.a.removeEventListener('loadeddata',f); res(); }; this.a.addEventListener('loadeddata',f); setTimeout(res,4000); }); }
  get time(){ return this.a.currentTime; }
  play(t0,t1,{on,end,rate}={}){ const a=this.a; this.stop(true); this.stopAt=t1; this.on=on||null; this.end=end||null; a.playbackRate=rate||1;
    const go=()=>{ try{ a.currentTime=t0; }catch(e){} const p=a.play(); if(p&&p.catch) p.catch(e=>{ if(e&&e.name==='NotAllowedError'){ const f=this.end; this.stop(); if(f) f(); blockedHint(); } }); this.tick(); };
    if(a.readyState>=1) go(); else { const f=()=>{ a.removeEventListener('loadedmetadata',f); go(); }; a.addEventListener('loadedmetadata',f); try{ a.load(); }catch(e){} const p=a.play(); if(p&&p.catch) p.catch(()=>{}); } }
  tick(){ cancelAnimationFrame(this.raf); const f=()=>{ const a=this.a, t=a.currentTime; if(this.on) this.on(t);
      if(this.stopAt!=null&&t>=this.stopAt){ a.pause(); const e=this.end; this.stopAt=null; this.on=null; this.end=null; if(e) e(); return; }
      if(a.paused&&a.ended){ const e=this.end; this.end=null; if(e) e(); return; }
      this.raf=requestAnimationFrame(f); }; this.raf=requestAnimationFrame(f); }
  pause(){ this.a.pause(); cancelAnimationFrame(this.raf); }
  resume(){ const p=this.a.play(); if(p&&p.catch) p.catch(()=>{}); this.tick(); }
  stop(silent){ this.a.pause(); cancelAnimationFrame(this.raf); if(!silent){ this.stopAt=null; this.on=null; this.end=null; } }
  setRate(r){ this.a.playbackRate=r; }
  get playing(){ return !this.a.paused; }
  destroy(){ this.stop(); try{ this.a.removeAttribute('src'); this.a.load(); }catch(e){} }
}
const Clip=function(src){ return actx()? new WClip(src) : new HClip(src); };
let hinted=0; function blockedHint(){ if(Date.now()-hinted<8000) return; hinted=Date.now(); toast("Ovozni yoqish uchun ▶ tugmasini bosing (telefon ovozi yoqilganini tekshiring)."); }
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
  window.addEventListener('popstate',onPop); if(o.go==='course') course(); else lobby(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill();
  for(const k in S.cache){ const c=S.cache[k]; if(c&&c.src) try{ URL.revokeObjectURL(c.src); }catch(e){} } S.cache={}; S.guide=null; S.uready={}; for(const k in (S.ua||{})) Promise.resolve(S.ua[k]).then(a=>{ if(a){ a.clip.destroy(); try{ URL.revokeObjectURL(a.src); }catch(e){} } }).catch(()=>{}); S.ua={};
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
async function lobby(){
  kill(); const el=S.el; if(!el) return;
  el.innerHTML=top('Part 3 · Speakerlar','Multilevel · Listening')+`<div class="sp-sc"><div class="sp-wrap">
   <section class="sp-hero"><div><h1>Kim nima dedi?</h1>
     <p>4 speakerni tinglab, har biriga mos gapni tanlang. Keyin javobning isboti va tuzoqlar ko'rsatiladi.</p></div></section>
   <div class="sp-more">${(()=>{ const s=store(), c=s.c||{ls:{},rv:{}}, done=Object.keys(c.ls||{}).filter(k=>k!=='review').length, now=Date.now(), due=Object.values(c.rv||{}).filter(v=>v[1]<=now).length, N=79, best=s.drb;
     const Q=["I joined for health reasons.","I nearly gave up.","The food was disappointing.","I miss my old job.","It was a waste of money.","I used to live abroad."], q=Q[Math.floor(Math.random()*Q.length)];
     return `<button class="l8c" id="spGuide"><span class="tx"><b>Part 3 kursi</b>
        <span class="d">${done?`${done}/${N} dars o'tildi${due?` · ${due} ta takrorlash`:''}`:`${N} ta qisqa dars: asoslardan 12 mavzugacha`}</span>
        ${done?`<span class="bar"><i style="width:${Math.max(2,done/N*100)}%"></i></span>`:''}</span>
        <span class="pl">${I.play}</span><svg class="art" viewBox="0 0 160 160" aria-hidden="true"><circle cx="160" cy="0" r="40"/><circle cx="160" cy="0" r="72"/><circle cx="160" cy="0" r="104"/><circle cx="160" cy="0" r="136"/></svg></button>
      <button class="l8t" id="spDrill"><span class="hd"><span>Tuzoq mashqlari</span><span>${best!=null?`rekord ${best}/24`:'24 klip'}</span></span>
        <span class="q">${esc(q)}</span>
        <span class="ft"><span>Speaker shuni aytdimi yoki bu tuzoq?</span><span class="go">${ico('next',18)}</span></span></button>`; })()}</div>
   <h2 class="sp-h2">Mashq to'plamlari</h2><div class="sp-sets" id="spSets"><div class="sp-set" style="opacity:.6">Yuklanmoqda…</div></div>
   <h2 class="sp-h2">Qanday ishlaydi</h2>
   <ul class="sp-how"><li><b>1. Gaplarni o'qing</b>Kalit fikrni belgilang: his-tuyg'u, sabab, vaqt. 2 ta gap ortiqcha.</li><li><b>2. Tinglang va tanlang</b>Speaker gapdagi so'zlarni aytmaydi — ma'noni boshqacha aytadi.</li><li><b>3. Tushuntirishni ko'ring</b>Har javob ibora bilan isbotlanadi, har tuzoq qayerda ekani ko'rsatiladi.</li></ul>
  </div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  el.insertAdjacentHTML('beforeend',`<div class="sp-bar"><div class="in"><p class="md" id="spMd">${MODES[S.mode].d}</p><div class="sp-modes" role="group" aria-label="Rejim">${Object.keys(MODES).map(k=>`<button class="sp-mode" data-mode="${k}" aria-pressed="${k===S.mode}">${k==='exam'?'Imtihon':'Mashq'}</button>`).join('')}</div><button class="sp-btn pri sp-start" id="spGo" disabled>Boshlash</button></div></div>`);
  $$(el,'.sp-mode').forEach(b=>b.onclick=()=>{ S.mode=b.dataset.mode; $(el,'#spMd').textContent=MODES[S.mode].d; $$(el,'.sp-mode').forEach(x=>x.setAttribute('aria-pressed',x===b)); });
  $(el,'#spGuide').onclick=()=>course();
  $(el,'#spDrill').onclick=()=>drills();
  const T=await loadIndex(); const box=$(el,'#spSets'); if(!box) return;
  if(!T||!T.length){ box.innerHTML=`<div class="sp-set">Mashqlar yuklanmadi. Internetni tekshiring.</div>`; return; }
  const st=(store().sets)||{}; if(!S.sel||!T.find(t=>t.id===S.sel)){ const nx=T.find(t=>!(st[t.id]&&st[t.id].best>=4)); S.sel=(nx||T[0]).id; }
  box.innerHTML=T.map((t,i)=>{ const r=st[t.id]; return `<button class="sp-set" data-id="${t.id}" aria-pressed="${S.sel===t.id}"><span class="hd"><span class="n">${i+1}</span><span><b>${esc(t.title)}</b><small>${esc(t.uz)} · ${fmt(t.dur)}</small></span></span><span class="ft"><span class="sc ${r&&r.best>=4?'full':''}">${r?`${r.best}/4`:'Yangi'}</span></span></button>`; }).join('');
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
  P.onclick=()=>{ if(A.playing){ A.pause(); P.innerHTML=I.play; } else if(A.stopAt!=null){ A.resume(); P.innerHTML=I.pause; } else playFrom(A.time>=T.dur-.3?0:A.time); };
  $(el,'#plB').onclick=()=>playFrom(Math.max(0,A.time-5));
  $(el,'#plR').onclick=e=>{ rate=rate===1?.85:rate===.85?1.15:1; e.currentTarget.textContent=rate+'×'; A.setRate(rate); };
  $$(el,'.pl .mk').forEach(m=>m.onclick=e=>{ e.stopPropagation(); playFrom(+m.dataset.t); });
  $(el,'#plBar').onclick=e=>{ const r=e.currentTarget.getBoundingClientRect(); playFrom(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*T.dur); };
  $(el,'#tgUz').onclick=e=>{ uz=!uz; e.currentTarget.setAttribute('aria-pressed',uz); renderOpts(); scrBox._i=null; on(A.time); };
  $(el,'#tgScr').onclick=e=>{ scr=!scr; e.currentTarget.setAttribute('aria-pressed',scr); scrBox.hidden=!scr; scrBox._i=null; on(A.time); };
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
   3) KURS — bosqichlar → bo'limlar → 3–4 daqiqalik darslar
   Dars = o'rganish kartalari + mashqlar. Xato javob dars oxirida qayta so'raladi.
   Takrorlash: Leitner qutilari (1→5), muddati kelgan elementlar aralash mashq bo'lib qaytadi.
   Konspekt: hamma qoidalar, iboralar va so'zlar bir sahifada, qidiruv bilan.
   ===================================================================== */
const UI_IC={
 asos:'<circle cx="5" cy="7" r="2.4"/><circle cx="5" cy="17" r="2.4"/><path d="M14 5h7M14 12h7M14 19h7M7.4 7.6 14 11.6M7.4 16.4 14 5.4"/>',
 para:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
 feel:'<circle cx="12" cy="12" r="9"/><path d="M8 14.5c1 1.4 2.3 2 4 2s3-.6 4-2M9 9.5h.01M15 9.5h.01"/>',
 signal:'<path d="M12 3v18M12 5h7l2 2.5-2 2.5h-7M12 12H5l-2 2.5L5 17h7"/>',
 gram:'<path d="M4 19 9.5 5h1L16 19M6.2 14h7.6M17 8h4M19 6v4"/>',
 trap:'<path d="M12 3 2.5 20h19z"/><path d="M12 9.5v5M12 17.6v.2"/>',
 edu:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
 work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
 travel:'<path d="M10.5 3.5c.8-.8 2.2-.8 3 0s.8 2.2 0 3L11 9l2 9-2 2-3.5-7L5 15.5V18l-1.5 1.5-1-3.5-3.5-1L.5 13.5H3L5.5 11l-7-3.5 2-2 9 2z" transform="translate(3 1)"/>',
 tech:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
 health:'<path d="M20.8 5.6a5.5 5.5 0 0 0-8.8 1 5.5 5.5 0 0 0-8.8-1C.8 8 2 11.6 12 20c10-8.4 11.2-12 8.8-14.4z"/><path d="M6 12h3l1.5-3 3 6 1.5-3h3"/>',
 food:'<path d="M7 2v8a2 2 0 0 0 2 2v10M5 2v5M9 2v5M17 2c-2 2-3 5-3 8h3v12"/>',
 env:'<path d="M5 19c0-8 5-14 15-15 0 10-6 15-14 15zM5 19l7-7"/>',
 shop:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
 family:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 20c0-3 1.5-5 3.5-5S22 17 22 20"/>',
 media:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5l2 4M12 5l2 4M17 5l2 4"/>',
 hobby:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
 city:'<path d="M3 21h18M5 21V8l5-3v16M10 21V3h9v18M13 7h3M13 11h3M13 15h3"/>'
};
const uic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||24}" height="${s||24}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI_IC[k]||UI_IC.asos}</svg>`;
const DAYMS=864e5, BOXI=[0,0,DAYMS,3*DAYMS,7*DAYMS,16*DAYMS], GOAL=2;
const TRAPN={rejected:"Aytib, keyin rad etish",other:"Boshqa odamning fikri",time:"O'tmish va hozir",expect:"Kutish va haqiqat",same:"Bir xil so'z, boshqa ma'no",partial:"Qisman mos",neg:"Inkor va yarim inkor",degree:"Daraja farqi"};

async function loadCourse(prog){ if(S.course) return S.course; const C=await (await fetch(BASE+'course.v1.json')).json(); S.course=C; S.ua={}; return C; }
function unitOf(C,id){ return C.skills[id]||C.topics.find(u=>u.id===id); }
async function unitAudio(C,uid){ S.ua=S.ua||{}; if(S.ua[uid]) return S.ua[uid]; const U=unitOf(C,uid); if(!U.clips) return null;
  const p=(async()=>{ const src=await blobURL(C.audio+uid+'.mp3'); const clip=new Clip(src); await clip.ready; S.uready=S.uready||{}; S.uready[uid]={src,clip}; return {src,clip}; })(); S.ua[uid]=p; try{ return await p; }catch(e){ delete S.ua[uid]; throw e; } }
function stopAllUnits(){ for(const k in (S.uready||{})) S.uready[k].clip.stop(); }
async function sayC(C,uid,cid,btn,after){ const U=unitOf(C,uid), c=U&&U.clips&&U.clips[cid]; if(!c) return;
  let A=S.uready&&S.uready[uid]; if(!A){ try{ A=await unitAudio(C,uid); }catch(e){ toast("Ovoz yuklanmadi. Internetni tekshiring."); return; } }
  if(S._btn===btn&&btn&&A.clip.playing){ A.clip.stop(); btn.innerHTML=btn._ic; S._btn=null; return; }
  stopAllUnits(); if(S._btn){ S._btn.innerHTML=S._btn._ic; S._btn=null; }
  if(btn){ btn._ic=btn._ic||btn.innerHTML; btn.innerHTML=I.pause; S._btn=btn; }
  A.clip.play(c[0],c[1],{end:()=>{ if(btn){ btn.innerHTML=btn._ic; if(S._btn===btn) S._btn=null; } if(after) after(); }}); }

/* ---------- darslar ro'yxati (ma'lumotdan yig'iladi) ---------- */
const chunk=(a,n)=>{ const o=[]; for(let i=0;i<a.length;i+=n) o.push(a.slice(i,i+n)); return o; };
function lessonsOf(C,uid){
  const U=unitOf(C,uid), L=[]; const add=(t,sub,steps)=>L.push({id:`${uid}:${L.length}`,uid,n:L.length,t,sub,steps});
  if(uid==='asos'){ add("Strategiya",`${U.steps.length} qadam + ${U.qs.length} savol`,[{k:'steps',items:U.steps},...U.qs.map((q,i)=>fromRid(C,`a:${i}`))]); return L; }
  if(uid==='para'){ chunk(U.items.map((x,i)=>({x,i})),6).forEach((g,j)=>add(`Parafraza ${j+1}`,`${g.length} ta ibora`,[...g.map(({x,i})=>({k:'pairL',x,c:[uid,'p'+i]})),
      ...shuffle(g).map(({x,i},m)=>m%2?aoptsStep(uid,U.items,i):listenStep(uid,U.items,i))])); return L; }
  if(uid==='feel'){ chunk(U.items.map((x,i)=>({x,i})),7).forEach((g,j)=>add(`His-tuyg'u ${j+1}`,g.map(({x})=>x.en).slice(0,3).join(', ')+'…',[...g.map(({x,i})=>({k:'feelL',x,c:[uid,'f'+i],ct:[uid,'f'+i+'t']})),
      {k:'match',title:"Inglizcha so'zni o'zbekchasi bilan juftlang",pairs:shuffle(g).slice(0,6).map(({x})=>[x.en,x.uz.split(',')[0]])},
      ...shuffle(g).slice(0,4).map(({i})=>feelStep(U,i)),
      {k:'match',title:"So'zni uning boshqacha aytilishi bilan juftlang",pairs:shuffle(g).slice(0,6).map(({x})=>[x.en,x.syn.split(', ')[0]])}])); return L; }
  if(uid==='signal'){ chunk(U.items.map((x,i)=>({x,i})),8).forEach((g,j)=>add(`Signal so'zlar ${j+1}`,g.map(({x})=>x.en).slice(0,3).join(', ')+'…',[...g.map(({x,i})=>({k:'sigL',x,c:[uid,'s'+i]})),...shuffle(g).map(({i})=>clozeStep(U,i))])); return L; }
  if(uid==='gram'){ chunk(U.items.map((x,i)=>({x,i})),7).forEach((g,j)=>add(`Ma'no grammatikasi ${j+1}`,g.map(({x})=>x.en).slice(0,2).join(', ')+'…',[...g.map(({x,i})=>({k:'gramL',x,c:[uid,'g'+i]})),...shuffle(g).map(({i})=>meanStep(U,i))])); return L; }
  if(uid==='trap'){ const D=U.drills.map((x,i)=>({x,i}));
    add("Tuzoqlar 1–4","Rad etish, boshqa odam, o'tmish, kutish",[...U.items.slice(0,4).map((x,i)=>({k:'trapL',x,c:[uid,'y'+i]})),...D.slice(0,6).map(({i})=>judgeStep(uid,U.drills[i],'d'+i,`j:trap:${i}`))]);
    add("Tuzoqlar 5–8","Bir xil so'z, qisman, inkor, daraja",[...U.items.slice(4,8).map((x,i)=>({k:'trapL',x,c:[uid,'y'+(i+4)]})),...D.slice(6,12).map(({i})=>judgeStep(uid,U.drills[i],'d'+i,`j:trap:${i}`))]);
    add("Tuzoq ovi 1","6 ta klip: mos yoki tuzoq?",D.slice(12,18).map(({i})=>judgeStep(uid,U.drills[i],'d'+i,`j:trap:${i}`)));
    add("Tuzoq ovi 2","6 ta klip: mos yoki tuzoq?",D.slice(18,24).map(({i})=>judgeStep(uid,U.drills[i],'d'+i,`j:trap:${i}`))); return L; }
  // mavzu
  add("So'zlar va iboralar",`${U.vocab.length} ta so'z`,[{k:'vocab',items:U.vocab,uid},{k:'match',title:"So'zlarni juftlang",pairs:U.vocab.slice(0,5).map(v=>[v.en,v.uz]),rids:[0,1,2,3,4].map(i=>`v:${uid}:${i}`)},{k:'match',title:"Yana 5 ta",pairs:U.vocab.slice(5,10).map(v=>[v.en,v.uz]),rids:[5,6,7,8,9].map(i=>`v:${uid}:${i}`)},...shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,3).map(i=>vocabStep(U,i))]);
  add("Parafraza 1","5 ta gap: tinglab toping",[...U.pairs.slice(0,5).map((x,i)=>({k:'pairL',x,c:[uid,'p'+i]})),...shuffle([0,1,2,3,4]).map(i=>listenStep(uid,U.pairs,i))]);
  add("Parafraza 2","5 ta gap: to'g'ri ovozni tanlang",[...U.pairs.slice(5,10).map((x,i)=>({k:'pairL',x,c:[uid,'p'+(i+5)]})),...shuffle([5,6,7,8,9]).map(i=>aoptsStep(uid,U.pairs,i))]);
  add("Tuzoqlar","6 ta klip + esda tut",[{k:'rules',items:U.rules,title:`${U.t}: esda tuting`},...shuffle(U.traps.map((x,i)=>i)).map(i=>judgeStep(uid,U.traps[i],'t'+i,`j:${uid}:${i}`))]);
  add("Mini Part 3","3 speaker ↔ 4 gap",[{k:'mini',uid,m:U.match}]);
  return L;
}
function listenStep(uid,arr,i){ const others=shuffle(arr.map((x,j)=>j).filter(j=>j!==i)).slice(0,3), ops=shuffle([i,...others]);
  return {k:'listen',c:[uid,'p'+i],o:ops.map(j=>arr[j].s),a:ops.indexOf(i),x:arr[i],rid:`p:${uid}:${i}`}; }
function aoptsStep(uid,arr,i){ const others=shuffle(arr.map((x,j)=>j).filter(j=>j!==i)).slice(0,2), ops=shuffle([i,...others]);
  return {k:'aopts',s:arr[i].s,cs:ops.map(j=>[uid,'p'+j]),hs:ops.map(j=>arr[j].h),a:ops.indexOf(i),x:arr[i],rid:`p:${uid}:${i}`}; }
function feelStep(U,i){ const it=U.items, others=shuffle(it.map((x,j)=>j).filter(j=>j!==i)).slice(0,3), ops=shuffle([i,...others]);
  return {k:'feelQ',c:['feel','f'+i],o:ops.map(j=>it[j].en),a:ops.indexOf(i),x:it[i],rid:`f:${i}`}; }
function clozeStep(U,i){ const x=U.items[i], ops=shuffle(x.cz.o.map((o,j)=>j)); return {k:'cloze',t:x.cz.t,o:ops.map(j=>x.cz.o[j]),a:ops.indexOf(0),x,c:['signal','s'+i],rid:`s:${i}`}; }
function meanStep(U,i){ const x=U.items[i], ops=shuffle(x.o.map((o,j)=>j)); return {k:'mean',q:x.q,o:ops.map(j=>x.o[j]),a:ops.indexOf(0),x,c:['gram','g'+i],rid:`g:${i}`}; }
function judgeStep(uid,x,cid,rid){ return {k:'judge',st:x.st,ex:x.ex,ok:x.ok,kn:x.k?TRAPN[x.k]:'',why:x.why,c:[uid,cid],rid}; }
function vocabStep(U,i){ const others=shuffle(U.vocab.map((x,j)=>j).filter(j=>j!==i)).slice(0,3), ops=shuffle([i,...others]);
  return {k:'mcq',q:`«${U.vocab[i].en}» nimani anglatadi?`,o:ops.map(j=>U.vocab[j].uz),a:ops.indexOf(i),why:`${U.vocab[i].en} — ${U.vocab[i].uz}`,c:[U.id,'v'+i],rid:`v:${U.id}:${i}`}; }
function fromRid(C,rid){ const p=rid.split(':');
  if(p[0]==='p'){ const U=unitOf(C,p[1]); return listenStep(p[1],U.items||U.pairs,+p[2]); }
  if(p[0]==='f') return feelStep(C.skills.feel,+p[1]);
  if(p[0]==='s') return clozeStep(C.skills.signal,+p[1]);
  if(p[0]==='g') return meanStep(C.skills.gram,+p[1]);
  if(p[0]==='j'){ const U=unitOf(C,p[1]); return p[1]==='trap'?judgeStep('trap',U.drills[+p[2]],'d'+p[2],rid):judgeStep(p[1],U.traps[+p[2]],'t'+p[2],rid); }
  if(p[0]==='v') return vocabStep(unitOf(C,p[1]),+p[2]);
  if(p[0]==='a'){ const q=C.skills.asos.qs[+p[1]], ops=shuffle(q.o.map((o,j)=>j)); return {k:'mcq',q:q.q,o:ops.map(j=>q.o[j]),a:ops.indexOf(0),why:q.why,rid}; }
  return null; }

/* ---------- saqlash: darslar, kunlar, takrorlash ---------- */
const cst=()=>{ const d=store(); d.c=d.c||{ls:{},days:{},rv:{}}; return d; };
function seenRid(rid,ok){ const d=cst(), r=d.c.rv[rid]; const now=Date.now();
  if(!r) d.c.rv[rid]=ok?[2,now+BOXI[2]]:[1,now];
  else { const b=ok?Math.min(5,r[0]+1):1; d.c.rv[rid]=[b,now+BOXI[b]]; } save(d); }
const dueList=()=>{ const rv=cst().c.rv, now=Date.now(); return Object.entries(rv).filter(([k,v])=>v[1]<=now).sort((a,b)=>a[1][1]-b[1][1]).map(([k])=>k); };
function streak(days){ const k=n=>new Date(Date.now()-n*DAYMS).toLocaleDateString('en-CA'); let n=days[k(0)]?0:1, c=0; while(days[k(n)]){ c++; n++; } return c; }

/* ---------- KURS BOSH SAHIFASI ---------- */
/* bo'lim kartasidagi aniq tarkib (umumiy «Basics · 1 dars» o'rniga) */
function unitHint(C,uid){ const U=unitOf(C,uid);
  const H={asos:"Savol tuzilishi va yechish tartibi",para:"Bir fikr — boshqa so'zlar bilan",feel:"Speaker nimani his qilyapti",signal:"However, actually — fikr burilishi",gram:"I wish, used to kabi shakllar",trap:"Eshitilgan so'z — hali javob emas"};
  return H[uid]||U.vocab.slice(0,3).map(x=>x.en).join(', '); }
/* keyingi dars: nima o'rganiladi + jonli misol */
function lessonInfo(C,l){ const U=unitOf(C,l.uid), S0=l.steps, learn=S0.filter(s=>/L$|^steps$|^vocab$|^rules$/.test(s.k)).length, ex=S0.length-learn, min=Math.max(2,Math.round(learn*.35+ex*.4));
  let goal='', e=null; const f=k=>S0.find(s=>s.k===k);
  if(l.uid==='asos'){ const tr=C.skills.trap.items[0]; goal="Part 3 qanday tuzilgani va 6 qadamli strategiya. Eng muhimi: gapdagi so'z eshitilsa — bu ko'pincha tuzoq."; e={lab:"Tuzoq misoli",a:tr.st,b:tr.ex,note:tr.why,c:['trap','y0']}; }
  else if(f('pairL')){ const s=f('pairL'); goal=`${S0.filter(x=>x.k==='pairL').length} ta gap: savol varag'idagi so'z bilan speaker aytgan so'z farq qiladi — ma'noni tanishni o'rganasiz.`; e={lab:"Shu darsdan",a:s.x.s,b:s.x.h,note:s.x.uz,c:s.c}; }
  else if(f('feelL')){ const s=f('feelL'); goal=`${S0.filter(x=>x.k==='feelL').map(x=>x.x.en).join(', ')} — har birining speaker og'zidagi 3–4 xil shakli.`; e={lab:s.x.en+' — '+s.x.uz,a:s.x.syn,b:s.x.ex,c:s.c}; }
  else if(f('sigL')){ const s=f('sigL'); goal=`${S0.filter(x=>x.k==='sigL').map(x=>x.x.en).slice(0,4).join(', ')}… — bu so'zlardan keyin speakerning haqiqiy fikri keladi.`; e={lab:s.x.en,a:s.x.uz,b:s.x.ex,c:s.c}; }
  else if(f('gramL')){ const s=f('gramL'); goal="Bu shakllar speaker nima qilgan va nima qilmaganini o'zgartiradi — eshitib, ma'nosini topasiz."; e={lab:s.x.en,a:s.x.uz,b:s.x.ex,c:s.c}; }
  else if(f('trapL')){ const s=f('trapL'); goal=`Tuzoq turlari: ${S0.filter(x=>x.k==='trapL').map(x=>x.x.t.toLowerCase()).join(', ')}.`; e={lab:s.x.t,a:s.x.st,b:s.x.ex,note:s.x.why,c:s.c}; }
  else if(f('vocab')){ const v=U.vocab; goal=`${v.length} ta so'z: ${v.slice(0,4).map(x=>x.en).join(', ')}… — Part 3 da shu mavzuda tez-tez uchraydi.`; e={lab:"So'zlar",a:v.slice(0,3).map(x=>x.en+' — '+x.uz).join(' · ')}; }
  else if(f('mini')){ const m=f('mini').m; goal=`Imtihondagidek: 3 speaker «${m.topic}» haqida gapiradi, 4 gapdan birini tanlaysiz (bittasi ortiqcha).`; e={lab:"Gaplardan biri",a:m.opts[0],b:m.sp[0].t,c:[l.uid,'m0']}; }
  else if(f('judge')){ const s=f('judge'); goal=`${S0.filter(x=>x.k==='judge').length} ta qisqa klip: speaker gapni rostdan aytyaptimi yoki bu tuzoqmi?`; e={lab:"Gap",a:s.st,b:'— tinglang va hal qiling',c:null}; }
  return {U,learn,ex,min,goal,e}; }
function relTime(ms){ const d=Math.round((ms-Date.now())/DAYMS); return d<=0?'bugun':d===1?'ertaga':`${d} kundan keyin`; }
async function course(){
  kill(); const el=S.el; el.innerHTML=top('Part 3 kursi','Multilevel · Listening')+`<div class="sp-sc"><div class="sp-wrap" style="text-align:center;padding-top:60px;color:var(--i5c);font-weight:700">Yuklanmoqda…</div></div>`;
  $(el,'[data-back]').onclick=()=>lobby();
  let C; try{ C=await loadCourse(); }catch(e){ toast("Kurs yuklanmadi. Internetni tekshiring."); lobby(); return; }
  if(!S.el) return; S.view={destroy(){ stopAllUnits(); }};
  const d=cst().c, all=[]; const LS={};
  C.stages.forEach(st=>st.units.forEach(u=>{ LS[u]=lessonsOf(C,u); all.push(...LS[u]); }));
  const done=all.filter(l=>d.ls[l.id]).length, next=all.find(l=>!d.ls[l.id]), today=d.days[day()]||0, due=dueList().length, stk=streak(d.days);
  const NU=next?unitOf(C,next.uid):null;
  const line=[today?`bugun ${today} ta dars`:'', stk>1?`${stk} kun ketma-ket`:''].filter(Boolean).join(' · ');
  const row=(uid)=>{ const U=unitOf(C,uid), L=LS[uid], n=L.filter(l=>d.ls[l.id]).length, full=n===L.length, cur=next&&next.uid===uid;
    return `<button class="k7-r${cur?' cur':''}" data-u="${uid}" style="--uc:${U.col}"><span class="ic">${uic(U.ic,20)}</span><span class="tx"><b>${esc(U.t)}</b><small>${esc(unitHint(C,uid))}</small></span><span class="n${full?' ok':''}">${full?I.ok:`${n}/${L.length}`}</span><span class="ch">${ico('next',16)}</span></button>`; };
  el.innerHTML=top('Part 3 kursi','Multilevel · Listening',`<button class="sp-btn" id="cKon" style="min-height:40px;padding:0 12px">${ico('doc',18)}<span class="hm">Konspekt</span></button>`)+`<div class="sp-sc"><div class="sp-wrap k7">
   ${next?`<button class="k7-go" id="cNext" style="--uc:${NU.col}">
      <span class="tx"><small>${done?'Davom etish':'Boshlash'}</small><b>${esc(next.t)}</b><span class="u">${esc(NU.t)}</span></span>
      <span class="pl">${I.play}</span></button>`
     :`<div class="k7-end"><b>Kurs tugadi</b><span>Hamma ${all.length} dars o'tildi.</span></div>`}
   <div class="k7-pr"><span class="bar"><i style="width:${done/all.length*100}%"></i></span><span>${done}/${all.length} dars${line?' · '+line:''}</span></div>
   ${due?`<button class="k7-r k7-rv" id="cRev"><span class="ic">${ico('rep',20)}</span><span class="tx"><b>Takrorlash</b><small>${due} ta ibora esdan chiqish arafasida</small></span><span class="ch">${ico('next',16)}</span></button>`:''}
   ${C.stages.map((st,si)=>`<h2 class="k7-h">${esc(st.t.split('·').pop().trim())}</h2><div class="k7-g">${st.units.map(row).join('')}</div>`).join('')}
   <h2 class="k7-h">Qo'shimcha</h2><div class="k7-g"><button class="k7-r" id="cDr" style="--uc:#E0702B"><span class="ic">${ico('trap',20)}</span><span class="tx"><b>Tuzoq mashqlari</b><small>24 ta qisqa klip: mos keladimi yoki tuzoqmi?</small></span><span class="ch">${ico('next',16)}</span></button></div>
  </div></div>`;
  $(el,'[data-back]').onclick=()=>lobby();
  $$(el,'.k7-r[data-u]').forEach(b=>b.onclick=()=>unitPage(C,b.dataset.u));
  if(next) $(el,'#cNext').onclick=()=>runLesson(C,next);
  const cr=$(el,'#cRev'); if(cr) cr.onclick=()=>review(C);
  $(el,'#cKon').onclick=()=>konspekt(C);
  $(el,'#cDr').onclick=()=>drills();
}
function unitPage(C,uid){
  kill(); const el=S.el, U=unitOf(C,uid), L=lessonsOf(C,uid), d=cst().c; S.view={destroy(){ stopAllUnits(); }};
  const nx=L.find(l=>!d.ls[l.id]);
  el.innerHTML=top(U.t,`Part 3 kursi · ${U.en}`,`<button class="sp-btn" id="uKon" style="min-height:40px;padding:0 12px">${ico('doc',18)}<span class="hm">Konspekt</span></button>`)+`<div class="sp-sc"><div class="sp-wrap">
   <section class="cu-hd" style="--uc:${U.col}"><span class="ic">${uic(U.ic,34)}</span><div><h1>${esc(U.t)}</h1><p>${L.length} ta dars · taxminan ${L.length*3} daqiqa</p></div></section>
   <div class="cu-rule"><b>Esda tuting</b>${U.rules.map(r=>`<p>${esc(r)}</p>`).join('')}</div>
   <ol class="cu-ls">${L.map((l,i)=>{ const r=d.ls[l.id]; return `<li><button class="cu-l ${r?'done':''} ${l===nx?'nx':''}" data-i="${i}" style="--uc:${U.col}"><span class="n">${r?I.ok:i+1}</span><span class="tx"><b>${esc(l.t)}</b><small>${esc(l.sub)}</small></span><span class="cs">${r?'★'.repeat(r.s)+'☆'.repeat(3-r.s):l===nx?'Keyingisi':''}</span></button></li>`; }).join('')}</ol>
  </div></div>`;
  $(el,'[data-back]').onclick=()=>course();
  $(el,'#uKon').onclick=()=>konspekt(C,uid);
  $$(el,'.cu-l').forEach(b=>b.onclick=()=>runLesson(C,L[+b.dataset.i]));
}

/* ---------- DARS DVIGATELI ---------- */
function runLesson(C,lesson,opt){
  opt=opt||{}; kill(); const el=S.el; const U=lesson.uid?unitOf(C,lesson.uid):null; const col=U?U.col:'#12172B';
  const steps=lesson.steps.slice(); const isEx=s=>!['steps','pairL','feelL','sigL','gramL','trapL','vocab','rules'].includes(s.k);
  const total=steps.filter(isEx).length; let i=0, first=0, answered=0, retry=new Set();
  S.view={destroy(){ stopAllUnits(); }};
  if(!opt._ready){ const us=new Set(); const scan=o=>{ if(!o||typeof o!=='object') return; if(Array.isArray(o)){ if(o.length===2&&typeof o[0]==='string'&&typeof o[1]==='string'&&unitOf(C,o[0])&&unitOf(C,o[0]).clips&&unitOf(C,o[0]).clips[o[1]]) us.add(o[0]); else o.forEach(scan); return; } for(const k in o) if(k!=='x'&&k!=='m') scan(o[k]); if(o.k==='mini'||o.k==='vocab') us.add(o.uid); };
    lesson.steps.forEach(scan);
    el.innerHTML=`<div class="ls-top"><button class="sp-ib" data-x aria-label="Yopish">${I.no}</button><div class="ls-pr"><i></i></div></div><div class="sp-sc"><div class="ls-w" style="text-align:center;padding-top:80px;color:var(--i5c);font-weight:700">Ovoz yuklanmoqda…</div></div>`;
    $(el,'[data-x]').onclick=()=>{ opt.back?opt.back():lesson.uid?unitPage(C,lesson.uid):course(); };
    Promise.all([...us].map(u=>unitAudio(C,u))).then(()=>{ if(S.el===el&&$(el,'.ls-w')) runLesson(C,lesson,Object.assign({},opt,{_ready:true})); }).catch(()=>{ toast("Ovoz yuklanmadi. Internetni tekshiring."); if(S.el===el) runLesson(C,lesson,Object.assign({},opt,{_ready:true})); });
    return; }
  el.innerHTML=`<div class="ls-top"><button class="sp-ib" data-x aria-label="Yopish">${I.no}</button><div class="ls-pr"><i id="lsP" style="background:${col}"></i></div><span class="ls-n" id="lsN"></span></div><div class="sp-sc" id="lsSc"><div class="ls-w" id="lsW"></div></div><div class="ls-ft" id="lsF"></div>`;
  $(el,'[data-x]').onclick=()=>{ if(i>0&&i<steps.length&&!confirm("Darsdan chiqasizmi? Natija saqlanmaydi.")) return; opt.back?opt.back():lesson.uid?unitPage(C,lesson.uid):course(); };
  const W=$(el,'#lsW'), F=$(el,'#lsF');
  const prog=()=>{ $(el,'#lsP').style.width=(i/steps.length*100)+'%'; $(el,'#lsN').textContent=`${Math.min(i+1,steps.length)}/${steps.length}`; };
  const foot=(html)=>{ F.innerHTML=html; F.className='ls-ft'; };
  const cont=(label,cls)=>{ foot(`<button class="sp-btn pri ls-go" id="lsGo">${label||'Davom etish'}</button>`); if(cls) F.classList.add(cls); $(F,'#lsGo').onclick=()=>{ i++; show(); }; };
  const feedback=(ok,html,s)=>{ answered++; if(!s._re) first+=(s._score!=null?s._score:(ok?1:0)); if(s.rid&&!opt.nosrs) seenRid(s.rid,ok); if(opt.onAnswer) opt.onAnswer(s,ok);
    if(!ok&&!s._re&&!s._noRetry&&!retry.has(s)){ retry.add(s); const c=Object.assign({},s.k==='listen'&&s.rid?fromRid(C,s.rid)||s:s,{_re:true}); steps.push(c); }
    F.innerHTML=`<div class="ls-fb ${ok?'ok':'bad'}"><span class="ic">${ok?I.ok:I.no}</span><div><b>${ok?pick(["To'g'ri!","Zo'r!","Barakalla!","Aynan!"]):"Noto'g'ri"}</b>${html?`<p>${html}</p>`:''}${!ok&&!s._re&&!s._noRetry?'<small>Bu savol dars oxirida yana chiqadi.</small>':''}</div></div><button class="sp-btn pri ls-go" id="lsGo">Davom etish</button>`;
    F.className='ls-ft '+(ok?'okf':'badf'); $(F,'#lsGo').onclick=()=>{ i++; show(); }; $(F,'#lsGo').focus(); };
  const pb=(c,cls)=>`<button class="ls-pb ${cls||''}" data-c="${c[0]}|${c[1]}" aria-label="Tinglash">${I.play}</button>`;
  const bindPb=(auto)=>{ const bs=$$(W,'[data-c]'); bs.forEach(b=>b.onclick=()=>{ const [u,c]=b.dataset.c.split('|'); sayC(C,u,c,b); }); if(auto&&bs[0]) bs[0].click(); };
  function show(){
    stopAllUnits(); prog(); $(el,'#lsSc').scrollTop=0;
    if(i>=steps.length) return finish();
    const s=steps[i]; W.innerHTML=''; F.innerHTML='';
    const H=(k,t)=>`<div class="ls-k">${k}</div>${t?`<h2 class="ls-h">${t}</h2>`:''}`;
    switch(s.k){
     case 'steps': W.innerHTML=H("Strategiya","Part 3: 6 qadam")+`<div class="ls-steps">${s.items.map((x,j)=>`<div><span>${j+1}</span><p><b>${esc(x.t)}</b>${esc(x.d)}</p></div>`).join('')}</div>`; cont(); break;
     case 'rules': W.innerHTML=H("Esda tuting",esc(s.title))+`<div class="ls-rules">${s.items.map(r=>`<p>${esc(r)}</p>`).join('')}</div>`; cont('Tushunarli'); break;
     case 'vocab': W.innerHTML=H("Yangi so'zlar","Bosing — talaffuzini eshiting")+`<div class="ls-voc">${s.items.map((v,j)=>`<button data-c="${s.uid}|v${j}"><b>${esc(v.en)}</b><span>${esc(v.uz)}</span></button>`).join('')}</div>`;
       $$(W,'[data-c]').forEach(b=>b.onclick=()=>{ const [u,c]=b.dataset.c.split('|'); $$(W,'.ls-voc button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); sayC(C,u,c,null); }); cont("Mashqqa o'tish"); break;
     case 'pairL': W.innerHTML=H("Parafraza","Savol varag'ida:")+`<div class="ls-st">${esc(s.x.s)}</div><div class="ls-say">${pb(s.c,'big')}<div><small>Speaker aytadi:</small><p class="h hid">${esc(s.x.h)}</p></div></div><div class="ls-note" hidden><b>Kalit:</b> ${esc(s.x.uz)}</div>`;
       { const hh=$(W,'.h'), nn=$(W,'.ls-note'); let op=false; const open=()=>{ if(op||!hh.isConnected) return; op=true; hh.classList.remove('hid'); nn.hidden=false; cont(); }; $(W,'[data-c]').onclick=e=>{ sayC(C,s.c[0],s.c[1],e.currentTarget,open); setTimeout(open,1600); }; $(W,'.h').onclick=open;
         foot(`<button class="sp-btn ls-go" id="lsSk">Tinglamasdan ko'rsatish</button>`); $(F,'#lsSk').onclick=open; $(W,'[data-c]').click(); } break;
     case 'feelL': W.innerHTML=H("His-tuyg'u")+`<div class="ls-fe"><div class="t"><b>${esc(s.x.en)}</b>${pb(s.ct,'sm')}</div><div class="uz">${esc(s.x.uz)}</div><div class="sy"><small>Speaker shunday aytishi mumkin:</small>${s.x.syn.split(', ').map(z=>`<i>${esc(z)}</i>`).join('')}</div><div class="ls-say">${pb(s.c)}<p class="h">${esc(s.x.ex)}</p></div></div>`; bindPb(); cont(); break;
     case 'sigL': W.innerHTML=H("Signal so'z")+`<div class="ls-fe"><div class="t"><b>${esc(s.x.en)}</b></div><div class="uz">${esc(s.x.uz)}</div><div class="ls-say">${pb(s.c)}<p class="h">${esc(s.x.ex)}</p></div></div>`; bindPb(true); cont(); break;
     case 'gramL': W.innerHTML=H("Ma'no grammatikasi")+`<div class="ls-fe"><div class="t"><b>${esc(s.x.en)}</b></div><div class="uz">${esc(s.x.uz)}</div><div class="ls-say">${pb(s.c)}<p class="h">${esc(s.x.ex)}</p></div></div>`; bindPb(true); cont(); break;
     case 'trapL': W.innerHTML=H("Tuzoq turi",esc(s.x.t))+`<p class="ls-p">${esc(s.x.d)}</p><div class="ls-st"><small>Gap:</small>${esc(s.x.st)}</div><div class="ls-say">${pb(s.c,'or')}<p class="h">${esc(s.x.ex)}</p></div><div class="ls-note tr"><b>Tuzoq ✗</b> ${esc(s.x.why)}</div>`; bindPb(true); cont(); break;
     case 'mcq': W.innerHTML=H("Savol",esc(s.q))+(s.c?`<div class="ls-say sm">${pb(s.c,'sm')}<p class="h">Talaffuz</p></div>`:'')+`<div class="ls-ops">${s.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}</div>`; if(s.c) bindPb();
       $$(W,'.ls-ops button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.j===s.a; mark(b,ok,s.a); feedback(ok,esc(s.why||''),s); }); break;
     case 'listen': W.innerHTML=H("Tinglang","Speaker qaysi gapni aytmoqchi?")+`<div class="ls-say">${pb(s.c,'big')}<p class="h dim">Matn javobdan keyin ko'rinadi</p></div><div class="ls-ops">${s.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}</div>`; bindPb(true);
       $$(W,'.ls-ops button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.j===s.a; mark(b,ok,s.a); const h=$(W,'.h'); h.textContent='«'+s.x.h+'»'; h.classList.remove('dim'); feedback(ok,esc(s.x.uz),s); }); break;
     case 'aopts': W.innerHTML=H("Qaysi ovoz?","Quyidagi gapni qaysi speaker aytmoqda?")+`<div class="ls-st">${esc(s.s)}</div><div class="ls-aop">${s.cs.map((c,j)=>`<div class="ao" data-j="${j}">${pb(c)}<span>${LET[j]}</span><button class="pk" data-j="${j}">Shu</button></div>`).join('')}</div>`; bindPb();
       $$(W,'.pk').forEach(b=>b.onclick=()=>{ const j=+b.dataset.j, ok=j===s.a; $$(W,'.ao').forEach((a,k)=>{ a.classList.add(k===s.a?'right':k===j?'wrong':'off'); $(a,'span').innerHTML=`${LET[k]} <em>«${esc(s.hs[k])}»</em>`; }); $$(W,'.pk').forEach(x=>x.disabled=true); feedback(ok,esc(s.x.uz),s); }); break;
     case 'feelQ': W.innerHTML=H("Tinglang","Speaker qanday his-tuyg'uni ifodalayapti?")+`<div class="ls-say">${pb(s.c,'big')}<p class="h dim">Matn javobdan keyin ko'rinadi</p></div><div class="ls-ops grid">${s.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}</div>`; bindPb(true);
       $$(W,'.ls-ops button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.j===s.a; mark(b,ok,s.a); const h=$(W,'.h'); h.textContent='«'+s.x.ex+'»'; h.classList.remove('dim'); feedback(ok,`<b>${esc(s.x.en)}</b> — ${esc(s.x.uz)}. Boshqacha: ${esc(s.x.syn)}`,s); }); break;
     case 'cloze': W.innerHTML=H("Bo'shliqni to'ldiring","Qaysi signal so'z mos keladi?")+`<div class="ls-cz">${esc(s.t).replace('___','<span class="gap">?</span>')}</div><div class="ls-ops">${s.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
       $$(W,'.ls-ops button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.j===s.a; mark(b,ok,s.a); $(W,'.gap').textContent=s.o[s.a]; $(W,'.gap').classList.add('ok'); W.insertAdjacentHTML('beforeend',`<div class="ls-say sm">${pb(s.c,'sm')}<p class="h">${esc(s.x.ex)}</p></div>`); bindPb(true); feedback(ok,`<b>${esc(s.x.en)}</b> — ${esc(s.x.uz)}`,s); }); break;
     case 'mean': W.innerHTML=H("Ma'noni toping")+`<div class="ls-say">${pb(s.c,'big')}<p class="h">${esc(s.x.ex)}</p></div><h2 class="ls-h" style="margin-top:14px">${esc(s.q)}</h2><div class="ls-ops">${s.o.map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join('')}</div>`; bindPb(true);
       $$(W,'.ls-ops button').forEach(b=>b.onclick=()=>{ const ok=+b.dataset.j===s.a; mark(b,ok,s.a); feedback(ok,`<b>${esc(s.x.en)}</b> — ${esc(s.x.uz)}`,s); }); break;
     case 'judge': W.innerHTML=H("Mos yoki tuzoq?","Savol varag'idagi gap:")+`<div class="ls-st">${esc(s.st)}</div><div class="ls-say">${pb(s.c,'big or')}<p class="h dim">Tinglang: speaker shu gapni aytyaptimi?</p></div><div class="ls-yn"><button class="y" data-v="1">${I.ok} Mos keladi</button><button class="n" data-v="0">${I.trap.replace('<svg','<svg width="20" height="20"')} Tuzoq</button></div>`; bindPb(true);
       $$(W,'.ls-yn button').forEach(b=>b.onclick=()=>{ const v=b.dataset.v==='1', ok=v===s.ok; $$(W,'.ls-yn button').forEach(x=>{ x.disabled=true; if((x.dataset.v==='1')===s.ok) x.classList.add('right'); }); if(!ok) b.classList.add('wrong'); const h=$(W,'.h'); h.textContent='«'+s.ex+'»'; h.classList.remove('dim');
         feedback(ok,`${s.ok?'Bu gap MOS keladi.':`Bu TUZOQ${s.kn?` — <b>${esc(s.kn)}</b>`:''}.`} ${esc(s.why)}`,s); }); break;
     case 'match': matchGame(s); break;
     case 'mini': miniGame(s); break;
    }
    if(!F.innerHTML&&isEx(s)) foot(`<div class="ls-hint">Javobni tanlang</div>`);
  }
  function mark(b,ok,a){ $$(W,'.ls-ops button').forEach((x,j)=>{ x.disabled=true; if(j===a) x.classList.add('right'); }); if(!ok) b.classList.add('wrong'); }
  function matchGame(s){ const L=s.pairs.map((p,j)=>({j,t:p[0]})), R=shuffle(s.pairs.map((p,j)=>({j,t:p[1]}))); let sel=null, left=L.length, err=0;
    W.innerHTML=`<div class="ls-k">Juftlash</div><h2 class="ls-h">${esc(s.title)}</h2><div class="ls-mg"><div>${L.map(x=>`<button data-s="L" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div><div>${R.map(x=>`<button data-s="R" data-j="${x.j}">${esc(x.t)}</button>`).join('')}</div></div>`;
    foot(`<div class="ls-hint">Chapdan va o'ngdan bittadan bosing</div>`);
    $$(W,'.ls-mg button').forEach(b=>b.onclick=()=>{ if(b.classList.contains('done')) return; if(!sel||sel.dataset.s===b.dataset.s){ if(sel) sel.classList.remove('sel'); sel=b; b.classList.add('sel'); return; }
      const ok=sel.dataset.j===b.dataset.j; const a=sel; sel=null; a.classList.remove('sel');
      if(ok){ a.classList.add('done'); b.classList.add('done'); left--; if(s.rids) seenRid(s.rids[+b.dataset.j],true); if(!left){ s._score=err?.5:1; s.rid=null; feedback(true,err?`${err} ta xato bilan. Yaxshi!`:'Hammasi birinchi urinishda!',s); } }
      else { err++; [a,b].forEach(x=>{ x.classList.add('shake'); setTimeout(()=>x.classList.remove('shake'),450); }); if(s.rids) seenRid(s.rids[+a.dataset.j],false); } }); }
  function miniGame(s){ const m=s.m, ans=[null,null,null];
    W.innerHTML=`<div class="ls-k">Mini Part 3</div><h2 class="ls-h">You will hear three people talking about ${esc(m.topic)}.</h2><p class="ls-p">Har speakerga A–D dan bittasini tanlang. Bitta gap ortiqcha.</p>
     <div class="ls-mo">${m.opts.map((o,k)=>`<div><span>${LET[k]}</span>${esc(o)}</div>`).join('')}</div>
     <div class="ls-ms">${m.sp.map((x,j)=>`<div class="r" data-j="${j}">${pb([s.uid,'m'+j])}<b>Speaker ${j+1}</b><div class="ch">${m.opts.map((o,k)=>`<button data-k="${k}">${LET[k]}</button>`).join('')}</div><p class="tx" hidden></p></div>`).join('')}</div>`;
    bindPb(); foot(`<button class="sp-btn pri ls-go" id="lsChk" disabled>Tekshirish</button>`);
    $$(W,'.ls-ms .ch button').forEach(b=>b.onclick=()=>{ const r=b.closest('.r'), j=+r.dataset.j, k=+b.dataset.k; const o=ans.indexOf(k); if(o>=0&&o!==j) ans[o]=null; ans[j]=ans[j]===k?null:k;
      $$(W,'.ls-ms .r').forEach((rr,jj)=>$$(rr,'.ch button').forEach(bb=>{ bb.classList.toggle('on',ans[jj]===+bb.dataset.k); bb.classList.toggle('tk',ans.includes(+bb.dataset.k)&&ans[jj]!==+bb.dataset.k); }));
      $(F,'#lsChk').disabled=ans.includes(null); });
    $(F,'#lsChk').onclick=()=>{ let n=0; $$(W,'.ls-ms .r').forEach((r,j)=>{ const ok=ans[j]===m.sp[j].a; if(ok) n++; r.classList.add(ok?'right':'wrong'); $$(r,'.ch button').forEach(bb=>{ bb.disabled=true; if(+bb.dataset.k===m.sp[j].a) bb.classList.add('ans'); });
        const tx=$(r,'.tx'); tx.hidden=false; tx.innerHTML=`«${esc(m.sp[j].t)}»<em>${esc(m.sp[j].why)}</em>`; });
      W.insertAdjacentHTML('beforeend',`<div class="ls-note">${esc(m.extra)}</div>`);
      s._score=n/3; s._noRetry=true; s.rid=null; feedback(n===3,`${n}/3 to'g'ri. Har speaker ostidagi izohni o'qing.`,s); };
  }
  function finish(){
    const acc=total?first/total:1, stars=acc>=.9?3:acc>=.7?2:1; let x=0;
    if(opt.onDone){ opt.onDone({acc,first,total,el,W,F}); return; }
    const d=cst(); const old=d.c.ls[lesson.id]; d.c.ls[lesson.id]={s:Math.max(stars,old?old.s:0),at:Date.now()}; d.c.days[day()]=(d.c.days[day()]||0)+1; save(d);
    if(!old){ x=10+stars*2; xp(x); }
    const L=lessonsOf(C,lesson.uid), nx=L[lesson.n+1], today=d.c.days[day()];
    F.innerHTML=''; F.className='ls-ft';
    W.innerHTML=`<div class="ls-end"><div class="stars">${[0,1,2].map(k=>`<span class="${k<stars?'on':''}">★</span>`).join('')}</div><h2>${stars===3?"Ajoyib!":stars===2?"Yaxshi!":"Dars tugadi"}</h2><p>${Math.round(acc*100)}% birinchi urinishda to'g'ri${x?` · +${x} XP`:''}</p>
     <div class="ls-gl">${today>=GOAL?`🎯 Bugungi maqsad bajarildi (${today}/${GOAL})`:`Bugun: ${today}/${GOAL} dars`}</div>
     <div class="ls-eb">${nx?`<button class="sp-btn pri" id="eNx">Keyingi dars: ${esc(nx.t)}</button>`:`<button class="sp-btn pri" id="eCo">Kursga qaytish</button>`}<button class="sp-btn" id="eUn">Bo'limga qaytish</button></div></div>`;
    $(el,'#lsP').style.width='100%';
    if(nx) $(W,'#eNx').onclick=()=>runLesson(C,nx); else $(W,'#eCo').onclick=()=>course();
    $(W,'#eUn').onclick=()=>unitPage(C,lesson.uid);
  }
  show();
}
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- TAKRORLASH ---------- */
function review(C){
  const ids=dueList().slice(0,12); if(!ids.length){ toast("Hozircha takrorlash yo'q."); return; }
  const steps=shuffle(ids).map(r=>fromRid(C,r)).filter(Boolean);
  let ok=0;
  runLesson(C,{id:'review',uid:null,t:'Takrorlash',steps},{back:()=>course(),onAnswer:(s,v)=>{ if(v&&!s._re) ok++; },onDone:({acc,W,F,el})=>{ const x=ok; xp(x); const left=dueList().length;
    W.innerHTML=`<div class="ls-end"><div class="stars"><span class="on">↻</span></div><h2>Takrorlash tugadi</h2><p>${Math.round(acc*100)}% to'g'ri${x?` · +${x} XP`:''}</p><div class="ls-gl">${left?`Yana ${left} ta element kutmoqda`:"Hamma muddati kelganlar takrorlandi — keyingisi bir necha kundan so'ng."}</div><div class="ls-eb">${left?`<button class="sp-btn pri" id="eAg">Yana takrorlash</button>`:''}<button class="sp-btn" id="eCo">Kursga qaytish</button></div></div>`;
    $(el,'#lsP').style.width='100%'; F.innerHTML=''; if(left) $(W,'#eAg').onclick=()=>review(C); $(W,'#eCo').onclick=()=>course(); }});
}

/* ---------- KONSPEKT (hammasi bitta sahifada, qidiruv bilan) ---------- */
function konspekt(C,only){
  kill(); const el=S.el; S.view={destroy(){ stopAllUnits(); }};
  const ids=[...C.stages.flatMap(s=>s.units)];
  el.innerHTML=top('Konspekt',only?unitOf(C,only).t:"Part 3 kursi · hamma qoidalar va iboralar")+`<div class="kn-bar"><input id="knQ" type="search" placeholder="Qidirish: masalan «regret», «afsus», «cheap»…" autocomplete="off"><div class="kn-ch" id="knC">${ids.map(u=>`<button data-u="${u}" aria-pressed="${only===u}">${esc(unitOf(C,u).t)}</button>`).join('')}</div></div><div class="sp-sc" id="knSc"><div class="sp-wrap" id="knW"></div></div>`;
  $(el,'[data-back]').onclick=()=>only?unitPage(C,only):course();
  let sel=only||null; const W=$(el,'#knW'), Q=$(el,'#knQ');
  const row=(a,b,c)=>`<div class="kn-r">${c?`<button class="kn-pb" data-c="${c[0]}|${c[1]}" aria-label="Tinglash">${I.play}</button>`:'<span></span>'}<div><b>${a}</b><span>${b}</span></div></div>`;
  function render(){ const q=Q.value.trim().toLowerCase(); const hit=t=>!q||String(t).toLowerCase().includes(q); let html='', n=0;
    ids.filter(u=>!sel||u===sel).forEach(uid=>{ const U=unitOf(C,uid); let r='';
      const rules=(U.rules||[]).filter(hit); if(rules.length) r+=`<div class="kn-rule">${rules.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`;
      if(U.steps) U.steps.filter(x=>hit(x.t+x.d)).forEach(x=>{ r+=row(esc(x.t),esc(x.d)); n++; });
      const pairs=U.pairs||(uid==='para'?U.items:null); if(pairs) pairs.forEach((x,i)=>{ if(hit(x.s+x.h+x.uz)){ r+=row(esc(x.s),`<i>${esc(x.h)}</i> — ${esc(x.uz)}`,[uid,'p'+i]); n++; } });
      if(uid==='feel') U.items.forEach((x,i)=>{ if(hit(x.en+x.uz+x.syn+x.ex)){ r+=row(`${esc(x.en)} — ${esc(x.uz)}`,`${esc(x.syn)} · <i>${esc(x.ex)}</i>`,[uid,'f'+i]); n++; } });
      if(uid==='signal'||uid==='gram') U.items.forEach((x,i)=>{ if(hit(x.en+x.uz+x.ex)){ r+=row(esc(x.en),`${esc(x.uz)} · <i>${esc(x.ex)}</i>`,[uid,(uid==='signal'?'s':'g')+i]); n++; } });
      if(uid==='trap') U.items.forEach((x,i)=>{ if(hit(x.t+x.d+x.ex)){ r+=row(esc(x.t),`${esc(x.d)} · <i>${esc(x.ex)}</i>`,[uid,'y'+i]); n++; } });
      if(U.vocab){ const v=U.vocab.map((x,i)=>({x,i})).filter(({x})=>hit(x.en+x.uz)); if(v.length) r+=`<div class="kn-voc">${v.map(({x,i})=>`<button data-c="${uid}|v${i}"><b>${esc(x.en)}</b> ${esc(x.uz)}</button>`).join('')}</div>`; n+=v.length; }
      if(r) html+=`<section class="kn-u" style="--uc:${U.col}"><h2><span class="ic">${uic(U.ic,20)}</span>${esc(U.t)}</h2>${r}</section>`; });
    W.innerHTML=html||`<p style="text-align:center;color:var(--i5c);padding:40px 0">Hech narsa topilmadi.</p>`;
    $$(W,'[data-c]').forEach(b=>b.onclick=()=>{ const [u,c]=b.dataset.c.split('|'); sayC(C,u,c,b.classList.contains('kn-pb')?b:null); }); }
  Q.oninput=()=>render();
  $$(el,'.kn-ch button').forEach(b=>b.onclick=()=>{ sel=sel===b.dataset.u?null:b.dataset.u; $$(el,'.kn-ch button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.u===sel)); render(); });
  render();
}

/* =====================================================================
   4) TUZOQ MASHQLARI
   ===================================================================== */
const mixC=f=>{ const a=[58,46,255], b=[255,56,160]; return 'rgb('+a.map((x,i)=>Math.round(x+(b[i]-x)*f)).join(',')+')'; };
function scribStars(){ let sd=11; const r=()=>{ sd=(sd*9301+49297)%233280; return sd/233280; };
  const P=[[90,4,4,'b'],[70,13,3,'p'],[5,62,4.5,'b'],[95,90,4,'p'],[10,128,5,'p'],[92,146,5.5,'b'],[18,170,4,'b'],[55,188,4,'p'],[80,178,3,'p']];
  const star=(x,y,R)=>{ const rot=r()*1.2-.6, pts=[]; for(let k=0;k<=5;k++){ const a=rot-Math.PI/2+k*4*Math.PI/5; pts.push([x+R*Math.cos(a)+(r()-.5)*R*.22,y+R*Math.sin(a)+(r()-.5)*R*.22]); }
    const a=rot-Math.PI/2, ov=[x+R*1.18*Math.cos(a)+R*.15,y+R*1.18*Math.sin(a)]; return 'M'+pts.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join('L')+'L'+ov.map(v=>v.toFixed(2)).join(' '); };
  return `<svg class="dz-stars" viewBox="0 0 100 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${P.map(([x,y,R,c])=>`<path d="${star(x,y,R)}" class="${c}"/>`).join('')}</svg>`; }
async function drills(){
  kill(); const el=S.el; el.classList.add('dzn'); el.innerHTML=scribStars()+top('Tuzoq mashqlari','Part 3 · 24 ta klip')+`<div class="sp-sc"><div class="sp-wrap" style="text-align:center;padding-top:60px;color:var(--i5c);font-weight:700" id="drL">Yuklanmoqda… 0%</div></div>`;
  $(el,'[data-back]').onclick=()=>{ el.classList.remove('dzn'); lobby(); };
  let G; try{ G=await loadGuide(p=>{ const l=$(el,'#drL'); if(l) l.textContent=`Yuklanmoqda… ${Math.round(p*100)}%`; }); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); el.classList.remove('dzn'); lobby(); return; }
  if(!S.el) return;
  const A=new Clip(G.src); const view={destroy(){ A.destroy(); el.classList.remove('dzn'); const s=$(el,'.dz-stars'); if(s) s.remove(); }}; S.view=view;
  const TT={}; G.sections.find(s=>s.id==='trap').items.forEach(t=>TT[t.k]=t.t);
  const D=shuffle(G.drills), R=[]; let i=0, sc=0, run=0;
  const W=$(el,'.sp-wrap'); W.removeAttribute('style'); W.removeAttribute('id'); W.classList.add('dz');
  const ticks=()=>`<div class="dz-tk">${D.map((_,k)=>`<i class="${k<R.length?(R[k]?'ok':'bad'):k===i?'now':''}"></i>`).join('')}</div>`;
  const wave=`<span class="dz-wv" aria-hidden="true">${Array.from({length:26},(_,k)=>`<i style="--h:${[.35,.6,.9,.5,.75,.4,1,.55,.8,.3,.65,.95,.45][k%13]};--d:${(k%7)*.09}s;--c:${mixC(k/25)}"></i>`).join('')}</span>`;
  const say=(id,box)=>{ const c=G.clips[id], b=$(box,'.pb'); if(A.playing){ A.stop(); box.classList.remove('on'); b.innerHTML=I.play; return; }
    box.classList.add('on'); b.innerHTML=I.pause; A.play(c[0],c[1],{end:()=>{ box.classList.remove('on'); b.innerHTML=I.play; }}); };
  const one=()=>{ A.stop(); if(i>=D.length) return end();
    const d=D[i];
    W.innerHTML=`${ticks()}<div class="dz-top"><span>${i+1} / ${D.length}</span>${run>=3?`<span class="run">${run} ta ketma-ket to'g'ri</span>`:''}</div>
     <div class="dz-c"><div class="dz-l">Savol varag'ida</div><div class="dz-st">${esc(d.st)}</div>
      <div class="dz-sp" id="drS"><button class="pb" aria-label="Tinglash">${I.play}</button><span class="body">${wave}</span></div>
      <div class="dz-q">Speaker shuni aytdimi?</div>
      <div class="dz-bt"><button class="y" data-v="1"><span class="k">${I.ok}</span>Ha, mos</button><button class="n" data-v="0"><span class="k">!</span>Yo'q, tuzoq</button></div>
      <div id="drF"></div></div>`;
    const box=$(W,'#drS'); $(box,'.pb').onclick=()=>say(d.id,box); setTimeout(()=>{ if(S.view===view&&box.isConnected&&!A.playing) say(d.id,box); },350);
    $$(W,'.dz-bt button').forEach(b=>b.onclick=()=>{ const ok=(b.dataset.v==='1')===d.ok; R.push(ok); if(ok){ sc++; run++; } else run=0;
      $$(W,'.dz-bt button').forEach(x=>{ x.disabled=true; if((x.dataset.v==='1')===d.ok) x.classList.add('right'); }); if(!ok) b.classList.add('wrong');
      $(W,'.dz-tk').outerHTML=ticks(); $(W,'.dz-q').remove();
      $(box,'.body').innerHTML=`<q>${esc(d.ex)}</q>`; box.classList.add('tx');
      $(W,'#drF').innerHTML=`<div class="dz-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri.":"Xato."} ${d.ok?'Gap mos keladi.':'Bu tuzoq'+(d.k&&TT[d.k]?`: ${esc(TT[d.k].toLowerCase())}.`:'.')}</b><p>${esc(d.why)}</p></div><button class="sp-btn pri dz-nx" id="drN">${i<D.length-1?'Keyingisi':'Natija'} ${ico('next',18)}</button>`;
      $(W,'#drN').onclick=()=>{ i++; one(); }; $(W,'#drN').scrollIntoView({block:'nearest',behavior:'smooth'}); }); };
  const end=()=>{ const x=dailyXP('drill',sc>=12?sc:0); const s=store(), prev=s.drb; if(prev==null||sc>prev){ s.drb=sc; save(s); }
    const wr=D.filter((_,k)=>!R[k]);
    W.innerHTML=`${ticks()}<div class="dz-end"><div class="sc">${sc}<span>/${D.length}</span></div>
      <p>${sc>=20?"Tuzoqlarni yaxshi taniysiz.":sc>=15?"Yaxshi. Xato qilganlaringizni pastda qayta ko'ring.":"Tuzoqlar hali chalg'itmoqda. Kursdagi «Tuzoq turlari» bo'limi yordam beradi."}${prev!=null&&sc>prev?` Yangi rekord!`:''}${x?` +${x} XP`:''}</p>
      <div class="dz-ac"><button class="sp-btn pri" id="drA">Qayta o'ynash</button><button class="sp-btn" id="drG">Kursga o'tish</button></div></div>
      ${wr.length?`<h2 class="k7-h">Xatolar</h2><div class="k7-g">${wr.map(d=>`<div class="dz-w"><b>${esc(d.st)}</b><q>${esc(d.ex)}</q><p>${d.ok?'':'Tuzoq. '}${esc(d.why)}</p></div>`).join('')}</div>`:''}`;
    $(W,'#drA').onclick=()=>drills(); $(W,'#drG').onclick=()=>course(); };
  one();
}

window.WDMLSp={open,close};
})();
