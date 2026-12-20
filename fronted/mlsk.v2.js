/* =====================================================================
   WordDrop — Multilevel Speaking · Part 1.1 va 1.2 — v2
   ---------------------------------------------------------------------
   Format: 3 ta shaxsiy savol, har biriga 30 soniya, tayyorlanishsiz (oliygoh.uz namunasi).
   Tuzilma (gapirishga moslangan — listening/writing'dan farqli):
     Bosh sahifa: Speaking imtihon xaritasi (Part 1.1 faol; 1.2 / 2 / 3 keyin), imtihon rejimi, natijalar.
     Usul: 30 soniyalik formula (javob → sabab → misol → yakun) vaqt byudjeti bilan, 6 savol turi
           va zamonlar, vaqt yutish iboralari, 5 qadam + mini-savol.
     Savollar banki: 16 mavzu × 5 savol; har savol ovozi, namuna javob (ovoz + so'zma-so'z yonish,
           qismlar rangi), qayta ishlatiladigan iboralar.
     Mashq: imtihon rejimi (savol ovozi → signal → 30 s yozuv, to'xtatib bo'lmaydi) va bitta savol;
           yozuvni tinglash, ovozli vaqt va pauzalar (brauzerda o'lchanadi), matnga o'girish (STT),
           avtomatik tekshiruv va AI imtihonchi (ml-wr · sp_score).
     Mashqlar: javobni qurish (qismlarni tartiblash), kengaytirish, zamon.
   Part 1.2: 20 juft rasm (ml-speaking/p12/v1), 45 s taqqoslash (umumiy → A → B → farq → yakun) + 2 fikr savoli 30 s,
           rasmdagi so'zlar, namuna ovozlari (ml-sk/p12.audio.v1.json + a2/*.mp3), 4 mashq, imtihon rejimi va AI (part:'1.2').
   Ma'lumot: ml-sk/p11.v1.json, ml-sk/p12.v1.json (tools/mlsk_p12.py), (tools/mlsk_content.py), ovoz: ml-sk/p11.audio.v1.json + ml-sk/a1/*.mp3
   (tools/mlsk_audio.py, Kokoro). Saqlash: localStorage wd_mlsk_v1.
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLSk) return;
const LS='wd_mlsk_v1', BASE='ml-sk/', HASH='#mlsk';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const words=s=>(String(s||'').match(/[A-Za-z0-9'’-]+/g)||[]).length;
function store(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function save(d){ try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){} }
function xp(n){ if(!n) return; try{ if(typeof addXP==='function') addXP(n); }catch(e){} }
const SV=(p,w)=>`<svg viewBox="0 0 24 24" width="${w||20}" height="${w||20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={ back:SV('<path d="M15 18l-6-6 6-6"/>',22), next:SV('<path d="M9 18l6-6-6-6"/>',18), ok:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>',16), warn:SV('<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',16),
  play:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>', pause:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>',
  mic:SV('<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',22) };
const ROLEC={a:'rc-a',r:'rc-r',e:'rc-e',w:'rc-w',o:'rc-a',x:'rc-r',y:'rc-e',c:'rc-c'};

/* =====================================================================
   CSS
   ===================================================================== */
const CSS=`
.skz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;
 --wb:var(--b6,#2F6FED);--wsoft:var(--b1,#E8F0FF);--wsur:var(--sur,#fff);--wln:var(--line,#E5E9F2);--w5:var(--i5,#6B7488);--w7:var(--i7,#31384F);--wok:#16A34A;--wwarn:#D97706;--rec:#E4484E;
 --shd:0 1px 2px rgba(18,23,43,.05),0 10px 26px -16px rgba(18,23,43,.22)}
body.dark .skz{--shd:0 1px 2px rgba(0,0,0,.4),0 10px 26px -16px rgba(0,0,0,.6)}
.skz *{box-sizing:border-box}.skz button{font:inherit;color:inherit;cursor:pointer}
.skz .top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;background:var(--wsur);box-shadow:0 1px 0 var(--wln);flex:none;z-index:2}
.skz .ib{width:44px;height:44px;border:0;border-radius:12px;background:transparent;display:grid;place-items:center;flex:none}.skz .ib:hover{background:var(--wln)}
.skz .tt{flex:1;min-width:0;line-height:1.2}.skz .tt small{display:block;font-size:12.5px;color:var(--w5);font-weight:600}.skz .tt b{display:block;font-size:17px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skz .sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.skz .w{max-width:680px;margin:0 auto;padding:20px 16px calc(56px + env(safe-area-inset-bottom,0px))}
.skz h2.wh{font-size:15px;font-weight:800;margin:26px 2px 10px;color:var(--w7)}
.skz p.wp{font-size:14.5px;line-height:1.6;color:var(--w7);margin:6px 2px}
.skz .hint{font-size:13px;color:var(--w5);margin:10px 2px 0;line-height:1.5}
.skz .wbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;border:0;border-radius:14px;font-size:15.5px;font-weight:700;background:var(--wsur);box-shadow:var(--shd)}
.skz .wbtn.pri{background:var(--wb);color:#fff;box-shadow:0 3px 0 #1E4FC2}.skz .wbtn.pri:active{transform:translateY(2px);box-shadow:0 1px 0 #1E4FC2}
.skz .wbtn:disabled{opacity:.45;cursor:default}.skz .wfull{width:100%}
.skz .lg{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);overflow:hidden}
.skz .lr{width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:0;background:transparent;padding:14px}
.skz .lg .lr+.lr,.skz .lg .lr+.qc,.skz .lg .qc+.qc,.skz .lg .qc+.lr{box-shadow:inset 0 1px 0 var(--wln)}
.skz .lr:hover:not(:disabled){background:color-mix(in srgb,var(--wln) 35%,transparent)}
.skz .lr .n{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--wsoft);color:var(--wb);font-weight:800;font-size:13.5px;flex:none}
.skz .lr .tx{flex:1;min-width:0}.skz .lr b{display:block;font-size:15.5px;font-weight:700}.skz .lr small{display:block;font-size:13px;color:var(--w5);margin-top:1px;line-height:1.4}
.skz .lr .r{font-size:13px;font-weight:700;color:var(--w5);flex:none}.skz .lr .r.ok{color:var(--wok)}.skz .lr .ch{opacity:.45;flex:none;display:grid}
.skz .lr:disabled{cursor:default}.skz .lr:disabled .tx{opacity:.55}
.skz .soon{font-size:12px;font-weight:700;color:var(--w5);background:var(--bg,#F6F8FC);border-radius:8px;padding:4px 8px;flex:none}
.skz .hero{width:100%;display:flex;align-items:center;gap:16px;text-align:left;border:0;border-radius:22px;padding:18px 18px 18px 20px;background:var(--wb);color:#fff;box-shadow:0 14px 28px -16px rgba(47,111,237,.8);margin-top:14px}
.skz .hero .tx{flex:1}.skz .hero small{display:block;font-size:13px;font-weight:600;opacity:.82}.skz .hero b{display:block;font-size:19px;font-weight:800;margin-top:2px}.skz .hero span.s{display:block;font-size:13.5px;opacity:.85;margin-top:3px;line-height:1.4}
.skz .hero .go{width:48px;height:48px;border-radius:16px;background:#fff;color:var(--wb);display:grid;place-items:center;flex:none;box-shadow:0 3px 0 rgba(10,30,90,.25)}
.skz .seg{display:flex;gap:4px;background:color-mix(in srgb,var(--wln) 70%,transparent);border-radius:14px;padding:4px;margin-bottom:16px}
.skz .seg button{flex:1;border:0;background:transparent;border-radius:10px;min-height:40px;font-size:14.5px;font-weight:700;color:var(--w5)}
.skz .seg button[aria-pressed="true"]{background:var(--wsur);color:var(--i9,#12172B);box-shadow:0 1px 3px rgba(18,23,43,.12)}
/* formula */
.skz .fx{display:grid;grid-template-columns:1fr 2fr 2fr 1fr;gap:4px;margin:4px 0 6px}
.skz .fx div{border-radius:12px;padding:10px 8px;min-height:74px;display:flex;flex-direction:column;justify-content:space-between}
.skz .fx b{font-size:13.5px}.skz .fx small{font-size:12px;opacity:.8;font-weight:700}
.skz .rc-a{background:rgba(47,111,237,.13)}.skz .rc-r{background:rgba(22,163,74,.14)}.skz .rc-e{background:rgba(234,120,40,.16)}.skz .rc-w{background:rgba(139,92,246,.14)}
.skz .fx .rc-a b{color:#2457C7}.skz .fx .rc-r b{color:#127A3A}.skz .fx .rc-e b{color:#B4570F}.skz .fx .rc-w b{color:#6D3FD1}
body.dark .skz .fx .rc-a b{color:#8FB0FF}body.dark .skz .fx .rc-r b{color:#6EDC97}body.dark .skz .fx .rc-e b{color:#F5A86B}body.dark .skz .fx .rc-w b{color:#B79BFF}
.skz .fxl{display:flex;justify-content:space-between;font-size:12px;color:var(--w5);font-weight:700;margin:0 2px}
.skz .qtr{padding:12px 16px;display:grid;gap:2px}.skz .lg .qtr+.qtr{box-shadow:inset 0 1px 0 var(--wln)}
.skz .qtr b{font-size:15px}.skz .qtr .qx{font-family:'Literata',Georgia,serif;font-size:14px;color:var(--wb)}.skz .qtr small{font-size:13px;color:var(--w5);line-height:1.5}
.skz .chips{display:flex;flex-wrap:wrap;gap:6px}.skz .chips span{font-family:'Literata',Georgia,serif;font-size:14px;background:var(--wsur);box-shadow:var(--shd);border-radius:10px;padding:7px 10px}
/* savol kartasi */
.skz .qc{padding:14px 16px}
.skz .qc .q{display:flex;gap:12px;align-items:flex-start}
.skz .pb{width:40px;height:40px;border-radius:13px;border:0;background:var(--wsoft);color:var(--wb);display:grid;place-items:center;flex:none}
.skz .pb.on{background:var(--wb);color:#fff}
.skz .qc .qt{display:block;flex:1;font-family:'Literata',Georgia,serif;font-size:17px;line-height:1.45;padding-top:7px}
.skz .qc .qt small{display:block;font-family:'Inter',sans-serif;font-size:12.5px;color:var(--w5);margin-top:3px}
.skz .qc .acts{display:flex;gap:8px;margin:10px 0 0 52px;flex-wrap:wrap}
.skz .qc .acts button{border:0;border-radius:11px;padding:8px 12px;font-size:13.5px;font-weight:700;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1px var(--wln)}
.skz .qc .acts button.pri{background:var(--wb);color:#fff;box-shadow:none}
.skz .model{margin:12px 0 0 52px}
.skz .mtext{font-family:'Literata',Georgia,serif;font-size:16.5px;line-height:1.85}
.skz .mtext .rc-a{background:rgba(47,111,237,.08)}.skz .mtext .rc-r{background:rgba(22,163,74,.09)}.skz .mtext .rc-e{background:rgba(234,120,40,.1)}.skz .mtext .rc-w{background:rgba(139,92,246,.09)}
.skz .mtext .sg{border-radius:4px;padding:1px 0;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.skz .mtext .wd{transition:color .1s}.skz .mtext .wd.now{color:var(--wb);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.skz .keys{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.skz .keys span{font-size:13px;background:var(--wsoft);color:var(--wb);border-radius:8px;padding:5px 9px;font-weight:600}
.skz .leg{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;font-size:12px;color:var(--w5);font-weight:600}.skz .leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
/* imtihon ekrani */
.skz .ex{background:var(--wsur);border-radius:24px;box-shadow:var(--shd);padding:22px 18px;text-align:center}
.skz .ex .k{font-size:13px;font-weight:700;color:var(--w5)}
.skz .ex .q{font-family:'Literata',Georgia,serif;font-size:23px;line-height:1.4;margin:10px 0 18px}
.skz .ring{position:relative;width:176px;height:176px;margin:6px auto 4px}
.skz .ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.skz .ring circle{fill:none;stroke-width:9}.skz .ring .bg{stroke:var(--wln)}.skz .ring .fg{stroke:var(--wb);stroke-linecap:round;transition:stroke-dashoffset .25s linear}
.skz .ring.rec .fg{stroke:var(--rec)}
.skz .ring .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.skz .ring .c b{font-size:44px;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.skz .ring .c small{font-size:13px;font-weight:700;color:var(--w5)}
.skz .ring.rec .c small{color:var(--rec)}
.skz .lvl{display:flex;align-items:flex-end;justify-content:center;gap:3px;height:28px;margin:8px 0 4px}
.skz .lvl i{width:5px;border-radius:3px;background:var(--rec);opacity:.85;height:4px;transition:height .08s}
.skz .stp{display:flex;gap:6px;justify-content:center;margin-bottom:14px}.skz .stp i{width:28px;height:5px;border-radius:3px;background:var(--wln)}.skz .stp i.d{background:var(--wok)}.skz .stp i.c{background:var(--wb)}
/* natija */
.skz .res{background:var(--wsur);border-radius:20px;box-shadow:var(--shd);padding:16px;margin-bottom:14px}
.skz .res h3{margin:0 0 4px;font-size:16px;font-family:'Literata',Georgia,serif;font-weight:600;line-height:1.4}
.skz .met{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
.skz .met div{background:var(--bg,#F6F8FC);border-radius:12px;padding:9px 6px;text-align:center}
.skz .met b{display:block;font-size:18px;font-variant-numeric:tabular-nums}.skz .met small{display:block;font-size:11.5px;color:var(--w5);font-weight:600}
.skz .met .ok b{color:var(--wok)}.skz .met .no b{color:var(--wwarn)}
.skz .tr{font-family:'Literata',Georgia,serif;font-size:16px;line-height:1.65;background:var(--bg,#F6F8FC);border-radius:12px;padding:10px 12px;margin-top:6px}
.skz .tr.none{font-family:'Inter',sans-serif;font-size:14px;color:var(--w5)}
.skz .ck{display:flex;gap:10px;padding:7px 0;font-size:14px;line-height:1.45;color:var(--w7)}
.skz .ck .s{flex:none;width:20px;height:20px;border-radius:7px;display:grid;place-items:center}
.skz .ck.ok .s{background:rgba(22,163,74,.14);color:var(--wok)}.skz .ck.no .s{background:rgba(217,119,6,.14);color:var(--wwarn)}
.skz .lab{font-weight:800;font-size:13.5px;margin-top:12px;color:var(--w7)}
.skz .aim{display:flex;align-items:baseline;gap:6px}.skz .aim b{font-size:38px;font-weight:800;color:var(--wb);letter-spacing:-.03em;line-height:1}.skz .aim span{font-size:17px;font-weight:800;color:var(--w5)}
.skz .crit{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:10px 0}
.skz .crit div{background:var(--bg,#F6F8FC);border-radius:10px;padding:8px 4px;text-align:center}.skz .crit b{display:block;font-size:16px}.skz .crit small{display:block;font-size:11px;color:var(--w5);font-weight:600}
.skz .cr{padding:6px 0;font-size:14px}.skz .cr s{color:#E4484E}.skz .cr ins{color:var(--wok);text-decoration:none;font-weight:700}.skz .cr small{display:block;color:var(--w5);font-size:13px}
.skz .spin{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:sksp .8s linear infinite;vertical-align:-3px}
@keyframes sksp{to{transform:rotate(360deg)}}
.skz .rbtn{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.skz .rbtn button{border:0;border-radius:11px;padding:9px 12px;font-size:13.5px;font-weight:700;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1px var(--wln);display:inline-flex;gap:6px;align-items:center}
.skz .lvlb{text-align:center;padding:18px 10px 6px}.skz .lvlb b{display:block;font-size:46px;font-weight:800;letter-spacing:-.03em;color:var(--wb)}.skz .lvlb span{display:block;font-size:14.5px;color:var(--w7);margin-top:4px;line-height:1.5}
/* mashqlar */
.skz .dpr{height:6px;border-radius:3px;background:var(--wln);overflow:hidden;margin-bottom:14px}.skz .dpr i{display:block;height:100%;background:var(--wb);transition:width .3s}
.skz .dc{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:20px 18px}
.skz .dc .k{font-size:13px;font-weight:700;color:var(--w5);margin-bottom:8px;display:flex;justify-content:space-between}
.skz .dc .q{font-family:'Literata',Georgia,serif;font-size:20px;line-height:1.45;margin:0 0 14px}
.skz .opts{display:grid;gap:10px}
.skz .opt{border:0;border-radius:14px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);text-align:left;padding:13px 14px;font-size:15px;line-height:1.45;min-height:52px}
.skz .opt:not(:disabled):hover{box-shadow:inset 0 0 0 1.5px var(--wb)}
.skz .opt.right{background:rgba(22,163,74,.13);box-shadow:inset 0 0 0 2px var(--wok)}.skz .opt.wrong{background:rgba(228,72,78,.1);box-shadow:inset 0 0 0 2px #E4484E}
.skz .opt:disabled{cursor:default}
.skz .fb{margin-top:14px;font-size:14.5px;line-height:1.55;color:var(--w7)}.skz .fb b{display:block;font-size:15.5px;margin-bottom:2px}.skz .fb.ok b{color:var(--wok)}.skz .fb.bad b{color:#E4484E}
.skz .bld{display:grid;gap:8px;margin-bottom:12px;min-height:40px}
.skz .bld .sl{border-radius:12px;padding:11px 12px;font-family:'Literata',Georgia,serif;font-size:15.5px;line-height:1.5;text-align:left;border:0}
.skz .bld .sl.ph{background:transparent;box-shadow:inset 0 0 0 1.5px dashed var(--wln);color:var(--w5);font-family:'Inter',sans-serif;font-size:13.5px;border:1.5px dashed var(--wln)}
.skz .pool{display:grid;gap:8px}
.skz .pool button{border:0;border-radius:12px;padding:11px 12px;font-family:'Literata',Georgia,serif;font-size:15.5px;line-height:1.5;text-align:left;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln)}
.skz .pool button:disabled{display:none}
.skz .dend{text-align:center;padding:28px 10px}.skz .dend b{display:block;font-size:54px;font-weight:800;letter-spacing:-.03em}.skz .dend p{color:var(--w7);font-size:15px;margin:8px 0 18px}
.skz .mth{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:20px 18px}
.skz .mth .k{font-size:13px;font-weight:700;color:var(--w5);margin-bottom:6px}.skz .mth h3{font-size:20px;margin:0 0 8px}.skz .mth p{font-size:15px;line-height:1.6;color:var(--w7);margin:0 0 16px}.skz .mth .qq{font-weight:700;font-size:15px;margin:0 0 10px}
.skz .stg{display:flex;gap:4px;margin:0 0 16px}.skz .stg button{flex:1;border:0;background:transparent;padding:0;display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:var(--w5)}
.skz .stg button i{height:5px;border-radius:3px;background:var(--wln)}.skz .stg button.done i{background:var(--wok)}.skz .stg button.on{color:var(--i9,#12172B)}.skz .stg button.on i{background:var(--wb)}
.skz .src{font-size:12.5px;color:var(--w5);margin:14px 2px 0;line-height:1.5}
.skz .rc-c{background:rgba(236,72,153,.13)}.skz .fx .rc-c b{color:#BE2E77}body.dark .skz .fx .rc-c b{color:#F59AC6}.skz .mtext .rc-c{background:rgba(236,72,153,.09)}
.skz .fx.f5{grid-template-columns:1fr 2.4fr 2fr 2.4fr 1.2fr}.skz .fx.f5 b{font-size:12.5px}
.skz .pics{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.skz .pic{position:relative;border:0;padding:0;border-radius:14px;overflow:hidden;background:var(--wln);aspect-ratio:4/3;box-shadow:var(--shd)}
.skz .pic img{width:100%;height:100%;object-fit:cover;display:block}
.skz .pic span{position:absolute;left:8px;top:8px;width:24px;height:24px;border-radius:8px;background:rgba(255,255,255,.92);color:#12172B;font-size:12.5px;font-weight:800;display:grid;place-items:center}
.skz .ex .pics{margin:2px 0 14px}.skz .ex .q.s{font-size:19px;margin:6px 0 12px}
.skz .ring.s{width:132px;height:132px}.skz .ring.s .c b{font-size:34px}
.skz .res .pics{margin-bottom:12px}.skz .dc .pics{margin-bottom:12px}
.skz .pgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.skz .pc{border:0;padding:0;text-align:left;background:var(--wsur);border-radius:16px;overflow:hidden;box-shadow:var(--shd)}
.skz .pc .th{display:grid;grid-template-columns:1fr 1fr;gap:2px;aspect-ratio:8/3;background:var(--wln)}.skz .pc .th img{width:100%;height:100%;object-fit:cover;display:block}
.skz .pc .pt{display:block;padding:9px 11px 11px}.skz .pc b{display:block;font-size:14px;font-weight:700;line-height:1.3}.skz .pc small{display:block;font-size:12px;color:var(--w5);margin-top:2px;font-weight:600}
.skz .voc{display:grid;grid-template-columns:1fr 1fr;gap:6px}.skz .voc span{background:var(--wsur);box-shadow:var(--shd);border-radius:12px;padding:8px 11px;font-size:13px;color:var(--w5);line-height:1.35}
.skz .voc b{display:block;font-family:'Literata',Georgia,serif;font-size:15px;font-weight:600;color:var(--i9,#12172B)}
.skz .qn{display:inline-grid;place-items:center;min-width:22px;height:22px;border-radius:7px;background:var(--wsoft);color:var(--wb);font-family:'Inter',sans-serif;font-size:12px;font-weight:800;margin-right:7px;vertical-align:2px}
.skz .mtx{margin-top:10px}.skz .gap{display:inline-block;min-width:70px;border-bottom:2px solid var(--wb);text-align:center;color:var(--wb)}.skz .gap.f{border-bottom-color:var(--wok);color:var(--wok)}
.skv{position:absolute;inset:0;z-index:5;background:rgba(8,10,20,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}
.skv img{max-width:100%;max-height:78vh;border-radius:14px;object-fit:contain}.skv .cap{color:#E6E9F2;font-size:14px;margin-top:12px;text-align:center;max-width:560px;line-height:1.5}
.skv .x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;width:44px;height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;display:grid;place-items:center}
@media (max-width:380px){ .skz .ex .q{font-size:20px} .skz .crit{grid-template-columns:repeat(3,1fr)} .skz .met{grid-template-columns:repeat(2,1fr)} }
`;
function css(){ const o=document.getElementById('skCss'); if(o&&o.dataset.v==='2') return; if(o) o.remove(); const s=document.createElement('style'); s.id='skCss'; s.dataset.v='2'; s.textContent=CSS; document.head.appendChild(s);
  if(!document.getElementById('wrFont')){ const l=document.createElement('link'); l.id='wrFont'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap'; document.head.appendChild(l); } }

/* =====================================================================
   OVOZ: Web Audio (Telegram WebView'da ham — birinchi bosishda ochiladi)
   ===================================================================== */
const AU={ctx:null,ok:false,buf:{},node:null,raf:0,gen:0};
function actx(){ if(AU.ctx) return AU.ctx; const K=window.AudioContext||window.webkitAudioContext; if(!K) return null; try{ AU.ctx=new K(); }catch(e){ return null; } return AU.ctx; }
function unlock(){ const c=actx(); if(!c) return; try{ if(c.state!=='running') c.resume(); }catch(e){} if(!AU.ok){ try{ const b=c.createBuffer(1,1,22050), s=c.createBufferSource(); s.buffer=b; s.connect(c.destination); s.start(0); AU.ok=true; }catch(e){} } }
['pointerdown','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{capture:true,passive:true}));
function decode(c,ab){ return new Promise((res,rej)=>{ let d=false; const p=c.decodeAudioData(ab,x=>{ d=true; res(x); },e=>{ d=true; rej(e); }); if(p&&p.then) p.then(x=>{ if(!d) res(x); },e=>{ if(!d) rej(e); }); }); }
function loadBuf(url){ if(AU.buf[url]) return AU.buf[url]; const c=actx(); AU.buf[url]=fetch(url).then(r=>r.arrayBuffer()).then(ab=>decode(c,ab)); AU.buf[url].catch(()=>{ delete AU.buf[url]; }); return AU.buf[url]; }
function stopAudio(){ AU.gen++; cancelAnimationFrame(AU.raf); if(AU.node){ try{ AU.node.onended=null; AU.node.stop(); }catch(e){} AU.node=null; } }
async function playRange(url,s,e,o){ o=o||{}; stopAudio(); const g=AU.gen, c=actx(); if(!c){ if(o.end) o.end(); return; } unlock();
  let b; try{ b=await loadBuf(url); }catch(err){ toast("Ovoz yuklanmadi. Internetni tekshiring."); if(o.end) o.end(); return; }
  if(g!==AU.gen) return; const n=c.createBufferSource(); n.buffer=b; n.connect(c.destination); const t0=c.currentTime; n.start(0,s,Math.max(.05,e-s)); AU.node=n;
  n.onended=()=>{ if(g!==AU.gen) return; AU.node=null; cancelAnimationFrame(AU.raf); if(o.end) o.end(); };
  if(o.tick){ const f=()=>{ if(g!==AU.gen) return; o.tick(s+(c.currentTime-t0)); AU.raf=requestAnimationFrame(f); }; AU.raf=requestAnimationFrame(f); } }
function chime(){ const c=actx(); if(!c) return Promise.resolve(); unlock(); const t=c.currentTime;
  [[880,0],[1318.5,.16]].forEach(([f,d])=>{ const o=c.createOscillator(), g=c.createGain(); o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t+d); g.gain.linearRampToValueAtTime(.22,t+d+.02); g.gain.exponentialRampToValueAtTime(.001,t+d+.5); o.connect(g); g.connect(c.destination); o.start(t+d); o.stop(t+d+.55); });
  return new Promise(r=>setTimeout(r,650)); }

/* =====================================================================
   YOZUV: MediaRecorder + ovozli vaqt va pauzalarni o'lchash
   ===================================================================== */
const MIC={stream:null};
async function micStream(){ if(MIC.stream&&MIC.stream.active) return MIC.stream;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia) throw new Error('nomic');
  MIC.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}); return MIC.stream; }
function releaseMic(){ if(MIC.stream){ MIC.stream.getTracks().forEach(t=>t.stop()); MIC.stream=null; } }
function record(stream,sec,o){ o=o||{}; const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(m=>{ try{ return MediaRecorder.isTypeSupported(m); }catch(e){ return false; } })||'';
  const rec=mt?new MediaRecorder(stream,{mimeType:mt}):new MediaRecorder(stream), ch=[]; rec.ondataavailable=e=>{ if(e.data&&e.data.size) ch.push(e.data); };
  const c=actx(); let an=null, src=null, data=null; try{ src=c.createMediaStreamSource(stream); an=c.createAnalyser(); an.fftSize=1024; src.connect(an); data=new Float32Array(an.fftSize); }catch(e){}
  let voiced=0, pauses=0, sil=0, started=false, last=performance.now(), raf=0, done=false; const t0=performance.now();
  const loop=()=>{ const now=performance.now(), dt=(now-last)/1000; last=now; let lv=0;
    if(an){ an.getFloatTimeDomainData(data); let s=0; for(let i=0;i<data.length;i++) s+=data[i]*data[i]; lv=Math.sqrt(s/data.length); }
    const on=lv>0.018; if(on){ voiced+=dt; if(started&&sil>=1.6) pauses++; sil=0; started=true; } else if(started) sil+=dt;
    if(o.level) o.level(Math.min(1,lv*9)); if(o.tick) o.tick((now-t0)/1000);
    if(!done) raf=requestAnimationFrame(loop); };
  return new Promise(res=>{ rec.onstop=()=>{ done=true; cancelAnimationFrame(raf); try{ src&&src.disconnect(); }catch(e){} const used=Math.min(sec,(performance.now()-t0)/1000);
      res({blob:new Blob(ch,{type:rec.mimeType||mt||'audio/webm'}),sec:Math.round(used*10)/10,voiced:Math.round(voiced*10)/10,pauses}); };
    rec.start(250); raf=requestAnimationFrame(loop);
    const tm=setTimeout(()=>{ if(rec.state!=='inactive') rec.stop(); },sec*1000);
    if(o.ctrl) o.ctrl.stop=()=>{ clearTimeout(tm); if(rec.state!=='inactive') rec.stop(); }; }); }
async function stt(blob){ if(!window.__wdDPAuth) return {err:"Matnga o'girish uchun ilovani yangilang."};
  const b64=await new Promise(r=>{ const fr=new FileReader(); fr.onload=()=>r(String(fr.result).split(',')[1]||''); fr.readAsDataURL(blob); });
  try{ const j=await window.__wdDPAuth({mode:'stt',audio:b64,mime:blob.type,lang:'en'},60000); if(!j||j.__error) return {err:(j&&(j.msg||j.error))||"Matnga o'girib bo'lmadi"}; return {text:String(j.text||'').trim()}; }catch(e){ return {err:"Internet aloqasini tekshiring"}; } }

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,D:null,A:null,P:null,PA:null,view:null};
async function open(){ css(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='skz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdsk:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Speaking','Multilevel')+`<div class="sc"><div class="w" style="text-align:center;padding-top:60px;color:var(--w5);font-weight:700">Yuklanmoqda…</div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  const J=u=>fetch(u).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); });
  try{ const [a,b,c,d]=await Promise.all([S.D||J(BASE+'p11.v1.json'),S.A||J(BASE+'p11.audio.v1.json'),S.P||J(BASE+'p12.v1.json'),S.PA||J(BASE+'p12.audio.v1.json').catch(()=>({}))]); S.D=a; S.A=b; S.P=c; S.PA=d; }
  catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  if(S.el===el) home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ stopAudio(); if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); releaseMic(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub){ return `<div class="top"><button class="ib" data-back aria-label="Orqaga">${I.back}</button><div class="tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div></div>`; }
function page(title,sub,body,back){ kill(); const el=S.el; el.innerHTML=top(title,sub)+`<div class="sc"><div class="w">${body}</div></div>`; $(el,'[data-back]').onclick=back; $(el,'.sc').scrollTop=0; return el; }
const qOf=id=>S.D.qs.find(q=>q.id===id), topicName=id=>(S.D.topics.find(t=>t.id===id)||{}).t||id, pairOf=id=>S.P.pairs.find(p=>p.id===id);

/* Bitta "savol" ikki qismda ham bir xil ko'rinishda:
   {part, id, q, sec, label, qt, m:[[rol,matn]…], k, A:{a,q:[s,e],m:[s,e],w}, pair?, i?} */
function it11(q){ const A=(S.A||{})[q.id]; return {part:'1.1',id:q.id,q:q.q,sec:30,label:topicName(q.tp),qt:q.qt,m:q.m,k:q.k,n:q.n,A:A?{a:A.a,q:A.q,m:A.m,w:A.w}:null,src:q}; }
function it12(p,i){ const A=(S.PA||{})[p.id]; return {part:'1.2',id:p.id+':'+i,q:p.qs[i],sec:p.sec[i],label:p.topic,qt:i===0?'cmp':'opin',m:p.m[i],k:i===0?p.k:[],n:p.n[i],A:A?{a:A.a,q:A.q[i],m:A.m[i],w:A.w[i]}:null,pair:p,i}; }
function itemOf(id){ if(id.includes(':')){ const [p,i]=id.split(':'); const P=pairOf(p); return P?it12(P,+i):null; } const q=qOf(id); return q?it11(q):null; }
const roleName=(it,r)=>((it.part==='1.2'&&it.i===0?S.P.roles:S.D.roles)[r]||[r])[0];

/* =====================================================================
   BOSH SAHIFA
   ===================================================================== */
function home(){ const D=S.D, st=store(), H=st.hist||[], qd=st.qd||{}, d11=D.qs.filter(q=>qd[q.id]).length, d12=S.P.pairs.filter(p=>qd[p.id+':0']).length, last=H[H.length-1];
  const el=page('Speaking','Multilevel',`
   <div class="lg">
    <button class="lr" id="hP11"><span class="n">1.1</span><span class="tx"><b>Part 1.1 · Shaxsiy savollar</b><small>3 savol · har biri 30 s · tayyorlanishsiz</small></span><span class="r">${d11}/${D.qs.length}</span><span class="ch">${I.next}</span></button>
    <button class="lr" id="hP12"><span class="n">1.2</span><span class="tx"><b>Part 1.2 · Ikki rasm</b><small>Tasvirlash va taqqoslash 45 s · 2 fikr savoli 30 s</small></span><span class="r">${d12}/${S.P.pairs.length}</span><span class="ch">${I.next}</span></button>
    <button class="lr" disabled><span class="n">2</span><span class="tx"><b>Part 2 · Rasm va 3 savol</b><small>1 daq tayyorlanish · 2 daq gapirish</small></span><span class="soon">keyin</span></button>
    <button class="lr" disabled><span class="n">3</span><span class="tx"><b>Part 3 · Munozara</b><small>Tarafdor va qarshi dalillar · 1 + 2 daq</small></span><span class="soon">keyin</span></button>
   </div>
   <button class="hero" id="hEx"><span class="tx"><small>Part 1 · to'liq imtihon</small><b>3 shaxsiy savol + ikki rasm</b><span class="s">${last?`Oxirgi natija: ${last.level?last.level+' · ':''}${last.words} so'z`:'1.1 va 1.2 ketma-ket, imtihondagi vaqt bilan.'}</span></span><span class="go">${I.mic}</span></button>
   ${H.length?`<div class="lg" style="margin-top:14px"><button class="lr" id="hHi"><span class="n">${H.length}</span><span class="tx"><b>Natijalarim</b><small>Oxirgi urinishlar, matnlar va baholar</small></span><span class="ch">${I.next}</span></button></div>`:''}
   <p class="src">Format manbasi: ${esc(D.src)}. Namunalar, savollar va rasmlar WordDrop uchun tayyorlangan.</p>`,()=>close());
  $(el,'#hP11').onclick=()=>hub11(home); $(el,'#hP12').onclick=()=>hub12(home); $(el,'#hEx').onclick=()=>examFull(home);
  const hh=$(el,'#hHi'); if(hh) hh.onclick=()=>history_(home); }
function hub11(back){ const D=S.D, st=store(), qd=st.qd||{}, done=D.qs.filter(q=>qd[q.id]).length;
  const el=page('Part 1.1','Speaking',`
   <button class="hero" id="hEx" style="margin-top:0"><span class="tx"><small>Imtihon rejimi</small><b>3 ta savol, har biriga 30 soniya</b><span class="s">Savol eshitiladi, signaldan keyin javob yoziladi.</span></span><span class="go">${I.mic}</span></button>
   <div class="lg" style="margin-top:14px">
    <button class="lr" id="hUs"><span class="n">1</span><span class="tx"><b>Usul</b><small>30 soniyalik formula, savol turlari va zamonlar</small></span>${(st.method||[]).filter(Boolean).length>=5?`<span class="r ok">${I.ok}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" id="hQb"><span class="n">2</span><span class="tx"><b>Savollar banki</b><small>${D.topics.length} mavzu · ${D.qs.length} savol · namuna ovozlari bilan</small></span><span class="r">${done}/${D.qs.length}</span><span class="ch">${I.next}</span></button>
    <button class="lr" id="hDr"><span class="n">3</span><span class="tx"><b>Mashqlar</b><small>Javobni qurish · kengaytirish · zamon</small></span><span class="ch">${I.next}</span></button>
   </div>`,back);
  const me=()=>hub11(back);
  $(el,'#hUs').onclick=()=>usul(me); $(el,'#hQb').onclick=()=>bank(me); $(el,'#hDr').onclick=()=>drills(me); $(el,'#hEx').onclick=()=>examStart(me); }

/* =====================================================================
   PART 1.1 — USUL
   ===================================================================== */
function usul(back,tab){ const D=S.D; tab=tab||'f';
  const el=page('Part 1.1 · Usul','Speaking',`<div class="seg">${[['f','Formula'],['t','Savol turlari'],['m','5 qadam']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><div id="uT"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>usul(back,b.dataset.tab)); const W=$(el,'#uT');
  if(tab==='f'){ const ex=it11(qOf('home1'));
    W.innerHTML=`<p class="wp">30 soniya — bu 3–4 gap, taxminan 55–75 so'z. Har javobni bir xil qolipda quring:</p>
     <div class="fx">${['a','r','e','w'].map(r=>`<div class="${ROLEC[r]}"><b>${esc(D.roles[r][0])}</b><small>${{a:'~5 s',r:'~10 s',e:'~10 s',w:'~5 s'}[r]}</small></div>`).join('')}</div><div class="fxl"><span>0 s</span><span>30 s</span></div>
     <div class="lg" style="margin-top:14px">${['a','r','e','w'].map(r=>`<div class="qtr"><b><span class="${ROLEC[r]}" style="padding:1px 6px;border-radius:5px">${esc(D.roles[r][0])}</span></b><small>${esc(D.roles[r][1])}</small></div>`).join('')}</div>
     <h2 class="wh">Namuna: «${esc(ex.q)}»</h2><div class="lg">${qcard(ex,{open:1,noPr:1})}</div>
     <h2 class="wh">Vaqt yutish iboralari</h2><div class="chips">${D.fill.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
     <p class="hint">Bular o'ylash uchun 1–2 soniya beradi, lekin har javobda bittadan ortiq ishlatmang.</p>`; bindQ(W); return; }
  if(tab==='t'){ W.innerHTML=`<p class="wp" style="margin-bottom:12px">Savolning turi qaysi zamonda javob berishni aytadi. Zamon xatosi — Part 1.1 dagi eng ko'p uchraydigan grammatik xato.</p>
     <div class="lg">${Object.entries(D.qt).map(([k,[t,g,ex]])=>`<div class="qtr"><b>${esc(t)}</b><span class="qx">${esc(ex)}</span><small>${esc(g)}</small></div>`).join('')}</div>`; return; }
  method(W,D.method,'method',i=>usul(back,'m'),()=>examStart(()=>usul(back,'m'))); }
function method(W,M,key,again,fin,i){ i=i||0; const m=M[i], dn=store()[key]||[];
  W.innerHTML=`<div class="stg">${M.map((x,j)=>`<button class="${dn[j]?'done':''} ${j===i?'on':''}" data-j="${j}"><i></i>${j+1}</button>`).join('')}</div>
   <div class="mth"><div class="k">${i+1}-qadam</div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p><div class="qq">${esc(m[2][0])}</div><div class="opts">${shuffle(m[2][1].map((x,j)=>j)).map(j=>`<button class="opt" data-j="${j}">${esc(m[2][1][j])}</button>`).join('')}</div><div id="mF"></div></div>`;
  $$(W,'.stg button').forEach(b=>b.onclick=()=>method(W,M,key,again,fin,+b.dataset.j));
  $$(W,'.opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===m[2][2]; $$(W,'.opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===m[2][2]) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
    if(ok){ const d2=store(); d2[key]=d2[key]||[]; if(!d2[key][i]){ d2[key][i]=1; xp(2); } save(d2); }
    const last=i===M.length-1;
    $(W,'#mF').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${esc(m[2][3])}</div><button class="wbtn ${ok?'pri':''} wfull" style="margin-top:14px" id="mN">${ok?(last?"Imtihon rejimida sinab ko'rish":'Keyingi qadam'):'Qayta urinish'} ${I.next}</button>`;
    $(W,'#mN').onclick=()=>{ if(!ok) return method(W,M,key,again,fin,i); if(last) fin(); else method(W,M,key,again,fin,i+1); }; }); }

/* =====================================================================
   PART 1.1 — SAVOLLAR BANKI
   ===================================================================== */
function bank(back){ const D=S.D, qd=store().qd||{};
  const el=page('Savollar banki','Speaking · Part 1.1',`<p class="wp" style="margin-bottom:12px">Har savolning ovozi va 30 soniyalik namunasi bor. Namunani tinglang, iboralarni o'rganing va o'zingiz gapirib ko'ring.</p>
   <div class="lg">${D.topics.map((t,i)=>{ const Q=D.qs.filter(q=>q.tp===t.id), n=Q.filter(q=>qd[q.id]).length; return `<button class="lr" data-t="${t.id}"><span class="n">${i+1}</span><span class="tx"><b>${esc(t.t)}</b><small>${esc(Q[0].q)}</small></span><span class="r${n===Q.length?' ok':''}">${n}/${Q.length}</span><span class="ch">${I.next}</span></button>`; }).join('')}</div>`,back);
  $$(el,'[data-t]').forEach(b=>b.onclick=()=>topic(b.dataset.t,()=>bank(back))); }
function topic(tid,back){ const D=S.D, Q=D.qs.filter(q=>q.tp===tid).map(it11);
  const me=()=>topic(tid,back);
  const el=page(topicName(tid),'Savollar banki',`<div class="lg">${Q.map(q=>qcard(q)).join('')}</div>${legend(['a','r','e','w'],D.roles)}
   <button class="wbtn pri wfull" style="margin-top:16px" id="tEx">Shu mavzudan 3 ta savol — imtihon rejimi</button>`,back);
  bindQ(el,me); $(el,'#tEx').onclick=()=>examRun(shuffle(Q).slice(0,3),me,{title:'Part 1.1 · Imtihon rejimi'}); }
const legend=(rs,R)=>`<div class="leg">${rs.map(r=>`<span><i class="${ROLEC[r]}"></i>${esc(R[r][0])}</span>`).join('')}</div>`;
function qcard(it,o){ o=o||{}; const qd=store().qd||{}, sub=it.part==='1.1'?S.D.qt[it.qt][0]:(it.i===0?'Tasvirlash va taqqoslash':'Fikr savoli');
  return `<div class="qc" data-q="${esc(it.id)}"><div class="q"><button class="pb" data-pq aria-label="Savolni tinglash">${I.play}</button><div class="qt">${o.num?`<span class="qn">${o.num}</span>`:''}${esc(it.q)}<small>${esc(sub)} · ${it.sec} s${qd[it.id]?` · ${qd[it.id]} marta mashq`:''}</small></div></div>
   <div class="acts"><button data-sm>${o.open?'Namunani yopish':'Namuna'}</button>${o.noPr?'':`<button class="pri" data-pr>Gapirib ko'rish</button>`}</div>
   <div class="model" ${o.open?'':'hidden'}>${modelHTML(it)}</div></div>`; }
function modelHTML(it){ let c=0; const A=it.A;
  const txt=it.m.map(([r,t],si)=>{ if(si) c++; return `<span class="sg ${ROLEC[r]}">${t.split(/(\s+)/).map(p=>{ const s=c; c+=p.length; return p.trim()?`<span class="wd" data-c="${s}">${esc(p)}</span>`:p; }).join('')}</span>`; }).join(' ');
  return `<div style="display:flex;gap:12px;align-items:flex-start"><button class="pb" data-pm aria-label="Namunani tinglash" ${A?'':'disabled'}>${I.play}</button><div class="mtext">${txt}</div></div>${(it.k||[]).length?`<div class="keys">${it.k.map(k=>`<span>${esc(k)}</span>`).join('')}</div>`:''}<p class="hint">${it.n} so'z · namuna ~${A?Math.round(A.m[1]-A.m[0]):it.sec-8} s. Sizda ${it.sec} soniya bor.</p>`; }
function bindQ(root,back){ $$(root,'.qc').forEach(card=>{ const it=itemOf(card.dataset.q); if(!it) return; const A=it.A;
  const pq=$(card,'[data-pq]'), sm=$(card,'[data-sm]'), pr=$(card,'[data-pr]');
  const reset=()=>{ $$(root,'.pb.on').forEach(b=>{ b.classList.remove('on'); b.innerHTML=I.play; }); $$(root,'.wd.now').forEach(w=>w.classList.remove('now')); };
  pq.onclick=()=>{ if(pq.classList.contains('on')){ stopAudio(); reset(); return; } reset(); if(!A) return toast("Ovoz hali tayyor emas."); pq.classList.add('on'); pq.innerHTML=I.pause; playRange(A.a,A.q[0],A.q[1],{end:()=>{ pq.classList.remove('on'); pq.innerHTML=I.play; }}); };
  sm.onclick=()=>{ const m=$(card,'.model'); m.hidden=!m.hidden; sm.textContent=m.hidden?'Namuna':'Namunani yopish'; if(!m.hidden) bindModel(card,it,reset); };
  if(!$(card,'.model').hidden) bindModel(card,it,reset);
  if(pr) pr.onclick=()=>examRun([it],back||(()=>home()),{single:1}); }); }
function bindModel(card,it,reset){ const A=it.A, b=$(card,'[data-pm]'); if(!b||b._b||!A) return; b._b=1; const W=$$(card,'.mtext .wd'), C=W.map(w=>+w.dataset.c);
  b.onclick=()=>{ if(b.classList.contains('on')){ stopAudio(); reset(); return; } reset(); b.classList.add('on'); b.innerHTML=I.pause; let cur=-1;
    playRange(A.a,A.m[0],A.m[1],{tick:t=>{ let k=-1; for(let i=0;i<A.w.length;i++){ if(A.w[i][2]<=t) k=i; else break; } if(k!==cur){ cur=k; const x=A.w[k]; W.forEach((w,j)=>w.classList.toggle('now',!!x&&C[j]<x[1]&&C[j]+w.textContent.length>x[0])); } },
      end:()=>{ b.classList.remove('on'); b.innerHTML=I.play; W.forEach(w=>w.classList.remove('now')); }}); }; }

/* =====================================================================
   PART 1.2 — IKKI RASM
   ===================================================================== */
function picsHTML(p,o){ o=o||{}; return `<div class="pics${o.sm?' sm':''}">${p.pics.map((x,j)=>`<button class="pic" data-pic="${j}" aria-label="Rasmni kattalashtirish"><img src="${esc(x.url)}" alt="${esc(x.desc)}" loading="${o.eager?'eager':'lazy'}" decoding="async"><span>${j?'B':'A'}</span></button>`).join('')}</div>`; }
function bindPics(root,p){ $$(root,'[data-pic]').forEach(b=>b.onclick=()=>viewer(p,+b.dataset.pic)); }
function viewer(p,j){ const v=document.createElement('div'); v.className='skv'; v.innerHTML=`<img src="${esc(p.pics[j].url)}" alt="${esc(p.pics[j].desc)}"><div class="cap">${j?'B':'A'} · ${esc(p.pics[j].desc)}</div><button class="x" aria-label="Yopish">${SV('<path d="M6 6l12 12M18 6L6 18"/>',22)}</button>`;
  S.el.appendChild(v); const cl=()=>v.remove(); v.onclick=cl; }
function hub12(back){ const P=S.P, st=store(), qd=st.qd||{}, done=P.pairs.filter(p=>qd[p.id+':0']).length;
  const me=()=>hub12(back);
  const el=page('Part 1.2','Speaking',`
   <button class="hero" id="hEx" style="margin-top:0"><span class="tx"><small>Imtihon rejimi</small><b>Ikki rasm · 45 / 30 / 30 s</b><span class="s">Rasmlar uchala savolda ekranda turadi.</span></span><span class="go">${I.mic}</span></button>
   <div class="lg" style="margin-top:14px">
    <button class="lr" id="hUs"><span class="n">1</span><span class="tx"><b>Usul</b><small>45 soniyalik taqqoslash tuzilmasi, 5 qadam, iboralar</small></span>${(st.m12||[]).filter(Boolean).length>=5?`<span class="r ok">${I.ok}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" id="hDr"><span class="n">2</span><span class="tx"><b>Mashqlar</b><small>Taqqoslash so'zlari · rasmdagi zamon · taxmin · tartib</small></span><span class="ch">${I.next}</span></button>
   </div>
   <h2 class="wh">Rasmlar banki · ${done}/${P.pairs.length}</h2>
   <div class="pgrid">${P.pairs.map((p,i)=>`<button class="pc" data-p="${p.id}"><span class="th"><img src="${esc(p.pics[0].url)}" alt="" loading="lazy"><img src="${esc(p.pics[1].url)}" alt="" loading="lazy"></span><span class="pt"><b>${esc(p.topic)}</b><small>${i+1}${qd[p.id+':0']?' · '+qd[p.id+':0']+' marta':''}</small></span></button>`).join('')}</div>`,back);
  $(el,'#hEx').onclick=()=>exam12(me);
  $(el,'#hUs').onclick=()=>usul12(me); $(el,'#hDr').onclick=()=>drills12(me);
  $$(el,'[data-p]').forEach(b=>b.onclick=()=>pair(b.dataset.p,me)); }
function exam12(back){ const P=S.P, qd=store().qd||{}, fresh=P.pairs.filter(p=>!qd[p.id+':0']), p=shuffle(fresh.length?fresh:P.pairs)[0];
  examRun([0,1,2].map(i=>it12(p,i)),back,{title:'Part 1.2 · Imtihon rejimi',again:()=>exam12(back)}); }
function pair(id,back){ const p=pairOf(id), Q=[0,1,2].map(i=>it12(p,i)), me=()=>pair(id,back);
  const el=page(p.topic,'Part 1.2 · Rasmlar',`${picsHTML(p,{eager:1})}<p class="hint" style="margin-top:6px">Rasmni bosing — kattalashadi.</p>
   <h2 class="wh">Rasmdagi so'zlar</h2><div class="voc">${p.v.map(([e,u])=>`<span><b>${esc(e)}</b>${esc(u)}</span>`).join('')}</div>
   <h2 class="wh">Savollar</h2><div class="lg">${Q.map((it,i)=>qcard(it,{num:i+4})).join('')}</div>
   ${legend(['o','x','y','c','w'],S.P.roles)}
   <button class="wbtn pri wfull" style="margin-top:16px" id="pEx">Shu rasmlar bilan imtihon rejimi</button>`,back);
  bindPics(el,p); bindQ(el,me); $(el,'#pEx').onclick=()=>examRun(Q,me,{title:'Part 1.2 · Imtihon rejimi'}); }
function usul12(back,tab){ const P=S.P; tab=tab||'f';
  const el=page('Part 1.2 · Usul','Speaking',`<div class="seg">${[['f','Tuzilma'],['p','Iboralar'],['m','5 qadam']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><div id="uT"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>usul12(back,b.dataset.tab)); const W=$(el,'#uT');
  if(tab==='f'){ const p=pairOf('09-meals'), it=it12(p,0);
    W.innerHTML=`<p class="wp">4-savol — 45 soniya, taxminan 85–100 so'z. Avval umumiy gap, keyin har rasm, so'ng eng muhimi — farq:</p>
     <div class="fx f5">${['o','x','y','c','w'].map(r=>`<div class="${ROLEC[r]}"><b>${esc(P.roles[r][0])}</b><small>${{o:'~5 s',x:'~12 s',y:'~10 s',c:'~12 s',w:'~6 s'}[r]}</small></div>`).join('')}</div><div class="fxl"><span>0 s</span><span>45 s</span></div>
     <div class="lg" style="margin-top:14px">${['o','x','y','c','w'].map(r=>`<div class="qtr"><b><span class="${ROLEC[r]}" style="padding:1px 6px;border-radius:5px">${esc(P.roles[r][0])}</span></b><small>${esc(P.roles[r][1])}</small></div>`).join('')}</div>
     <p class="wp" style="margin-top:14px">5- va 6-savollar — 30 soniya: Part 1.1 formulasi (javob → sabab → misol → yakun). Rasmni qayta tasvirlamang.</p>
     <h2 class="wh">Namuna: ${esc(p.topic)}</h2>${picsHTML(p,{sm:1})}<div class="lg" style="margin-top:10px">${qcard(it,{open:1,noPr:1,num:4})}</div>`; bindPics(W,p); bindQ(W); return; }
  if(tab==='p'){ W.innerHTML=P.phr.map(([t,L])=>`<h2 class="wh" style="margin-top:14px">${esc(t)}</h2><div class="chips">${L.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')+`<p class="hint" style="margin-top:14px">Har javobda bitta «whereas / while» va bitta taxmin («seems / probably») bo'lsa — taqqoslash to'liq eshitiladi.</p>`; return; }
  method(W,P.method,'m12',()=>usul12(back,'m'),()=>hub12(()=>home())); }
function drills12(back){ const b=store().best||{};
  const el=page('Mashqlar','Speaking · Part 1.2',`<div class="lg">
    <button class="lr" data-d="conn"><span class="n">1</span><span class="tx"><b>Taqqoslash so'zlari</b><small>whereas, while, both, unlike — bo'shliqni to'ldiring</small></span>${b.conn?`<span class="r">${b.conn}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" data-d="tense"><span class="n">2</span><span class="tx"><b>Rasmda nima bo'lyapti</b><small>Present Continuous bilan to'g'ri tasvir</small></span>${b.tense12?`<span class="r">${b.tense12}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" data-d="spec"><span class="n">3</span><span class="tx"><b>Taxmin qiling</b><small>seems, looks, probably, might</small></span>${b.spec?`<span class="r">${b.spec}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" data-d="build12"><span class="n">4</span><span class="tx"><b>Taqqoslashni qurish</b><small>5 qismni tartiblang: umumiy → A → B → farq → yakun</small></span>${b.build12?`<span class="r">${b.build12}</span>`:''}<span class="ch">${I.next}</span></button>
   </div>`,back);
  $$(el,'[data-d]').forEach(x=>x.onclick=()=>drill(x.dataset.d==='tense'?'tense12':x.dataset.d,()=>drills12(back))); }

/* =====================================================================
   IMTIHON REJIMI (ikkala qism uchun)
   ===================================================================== */
function examStart(back){ const D=S.D, tps=shuffle(D.topics.map(t=>t.id)).slice(0,3), qd=store().qd||{};
  const pick=tps.map(tp=>{ const Q=D.qs.filter(q=>q.tp===tp); const fresh=Q.filter(q=>!qd[q.id]); return it11(shuffle(fresh.length?fresh:Q)[0]); });
  examRun(pick,back,{title:'Part 1.1 · Imtihon rejimi',again:()=>examStart(back)}); }
function examFull(back){ const D=S.D, P=S.P, qd=store().qd||{}, tps=shuffle(D.topics.map(t=>t.id)).slice(0,3);
  const a=tps.map(tp=>{ const Q=D.qs.filter(q=>q.tp===tp), f=Q.filter(q=>!qd[q.id]); return it11(shuffle(f.length?f:Q)[0]); });
  const fp=P.pairs.filter(p=>!qd[p.id+':0']), p=shuffle(fp.length?fp:P.pairs)[0];
  examRun(a.concat([0,1,2].map(i=>it12(p,i))),back,{title:'Part 1 · To\'liq imtihon',again:()=>examFull(back)}); }
async function examRun(Q,back,o){ o=o||{}; const single=!!o.single;
  let abort=false; const ctrl={};
  const el=page(single?"Gapirib ko'ring":(o.title||'Imtihon rejimi'),'Speaking',`<div class="ex" id="xB"><div class="k">Mikrofon tayyorlanmoqda…</div></div>`,()=>{ abort=true; if(ctrl.stop) ctrl.stop(); back(); });
  S.view={destroy(){ abort=true; if(ctrl.stop) ctrl.stop(); }};
  const B=$(el,'#xB'); let stream;
  try{ stream=await micStream(); }catch(e){ B.innerHTML=`<div class="k">Mikrofon</div><div class="q" style="font-size:18px">Mikrofonga ruxsat berilmadi</div><p class="wp" style="text-align:left">Brauzer yoki Telegram sozlamalarida mikrofonga ruxsat bering. Telegram ichida ishlamasa, worddrop.uz ni Chrome yoki Safari'da oching.</p><button class="wbtn pri wfull" id="xR">Qayta urinish</button>`; $(B,'#xR').onclick=()=>examRun(Q,back,o); return; }
  if(abort) return;
  const has11=Q.some(x=>x.part==='1.1'), has12=Q.some(x=>x.part==='1.2');
  if(!single){ const txt=has11&&has12?"Avval 3 ta shaxsiy savol (30 s), keyin ikki rasm: tasvirlash va taqqoslash (45 s) va 2 ta savol (30 s).":has12?"Ikki rasm uchala savolda ekranda turadi. 4-savolga 45 soniya, 5–6-savollarga 30 soniyadan.":"Uchta qisqa savol. Har biriga 30 soniya.";
    B.innerHTML=`<div class="k">${has11&&has12?'Part 1':has12?'Part 1.2':'Part 1.1'}</div><div class="q" style="font-size:19px">${txt}</div><p class="wp" style="text-align:center">Signaldan keyin gapiring. Yozuv vaqt tugaganda o'zi to'xtaydi — xuddi imtihondagidek.</p><button class="wbtn pri wfull" id="xGo">Boshlash</button>`;
    await new Promise(r=>$(B,'#xGo').onclick=r); if(abort) return; }
  const R=[]; let shownPair=null;
  for(let i=0;i<Q.length;i++){ const it=Q[i], A=it.A, SEC=window.__skSec||it.sec, num=it.part==='1.2'?it.i+4:(Q.length>1?i+1:0);
    if(it.part==='1.2'&&shownPair!==it.pair.id&&!single&&i>0&&Q[i-1].part==='1.1'){ B.innerHTML=`<div class="k">Part 1.2</div><div class="q" style="font-size:19px">Endi ikki rasmga qarang.</div>`; await new Promise(r=>setTimeout(r,1400)); if(abort) return; }
    const stp=Q.length>1?`<div class="stp">${Q.map((x,j)=>`<i class="${j<i?'d':j===i?'c':''}"></i>`).join('')}</div>`:'';
    B.innerHTML=`${stp}${it.part==='1.2'?picsHTML(it.pair,{eager:1,sm:1}):''}<div class="k">${num?`${num}-savol`:esc(it.label)}</div><div class="q${it.part==='1.2'?' s':''}">${esc(it.q)}</div>
      <div class="ring${it.part==='1.2'?' s':''}" id="xRg"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><div class="c"><b id="xT">${SEC}</b><small id="xS">savol o'qilmoqda</small></div></div>
      <div class="lvl" id="xL">${'<i></i>'.repeat(17)}</div><div id="xC"></div>`;
    if(it.part==='1.2'){ bindPics(B,it.pair); shownPair=it.pair.id; }
    if(A) await new Promise(r=>playRange(A.a,A.q[0],A.q[1],{end:r})); else await new Promise(r=>setTimeout(r,1500));
    if(abort) return; await chime(); if(abort) return;
    const rg=$(B,'#xRg'), fg=$(B,'.ring .fg'), T=$(B,'#xT'), Ss=$(B,'#xS'), Lb=$$(B,'#xL i'); rg.classList.add('rec'); Ss.textContent='gapiring';
    if(single) $(B,'#xC').innerHTML=`<button class="wbtn wfull" id="xStop" style="margin-top:10px">Tugatdim</button>`;
    const st=$(B,'#xStop'); if(st) st.onclick=()=>{ if(ctrl.stop) ctrl.stop(); };
    const res=await record(stream,SEC,{ctrl,tick:s=>{ T.textContent=Math.max(0,Math.ceil(SEC-s)); fg.setAttribute('stroke-dashoffset',String(276.5*Math.min(1,s/SEC))); },
      level:l=>{ Lb.forEach((x,k)=>{ x.style.height=(4+Math.max(0,l*24*(1-Math.abs(k-8)/9)+Math.random()*4*l))+'px'; }); }});
    if(abort) return; R.push({it,...res});
    if(i<Q.length-1){ Ss.textContent='keyingi savol'; await new Promise(r=>setTimeout(r,900)); } }
  const d=store(); d.qd=d.qd||{}; Q.forEach(x=>d.qd[x.id]=(d.qd[x.id]||0)+1); save(d); xp(single?3:Q.length*3);
  results(R,back,{single,again:o.again||(()=>examRun(single?Q:Q,back,o))}); }

/* =====================================================================
   NATIJA: tinglash, matn, tekshiruv, AI
   ===================================================================== */
const PAST=/\b(was|were|went|had|did|got|came|saw|made|took|gave|felt|left|met|bought|told|spent|started|stayed|visited|played|watched|lived|moved|tried|helped|learned|learnt|decided|remember(?:ed)?|used to|ago|last (?:year|week|month|summer|weekend))\b/i;
const FUT=/\b(would|will|'d|going to|planning|plan to|hope|hoping|want to|someday|in the future|next (?:year|month|summer))\b/i;
const HAB=/\b(usually|often|always|sometimes|every|normally|tend to|most days|on weekdays|at weekends|twice|once a)\b/i;
const REAS=/\b(because|since|as|so|that's why|the reason|mainly|which means)\b/i, EXM=/\b(for example|for instance|like|once|last|when i|i remember|recently|especially)\b/i;
const FILL=/\b(um+|uh+|er+|erm+|ah+|hmm+)\b/gi;
const CMP=/\b(whereas|while|both|unlike|in contrast|on the other hand|difference|similar|compared|but in the (?:first|second))\b/i, CONT=/\b(?:is|are|'s|'re)\s+(?:\w+\s+)?\w+ing\b/i, SPEC=/\b(seems?|looks?|might|may|probably|perhaps|as if|maybe|must be)\b/i, BOTHP=/\b(first|second|other|left|right|both)\b/i;
function checks(it,text,r){ const n=words(text), L=[]; const add=(ok,m)=>L.push([ok,m]);
  if(!text) return [[false,"Javob eshitilmadi yoki matnga o'girilmadi."]];
  if(it.qt==='cmp'){
    if(n<55) add(false,`Juda qisqa: <b>${n}</b> so'z. 45 soniyada 85–100 so'z maqsad — ikkala rasm va farqni ayting.`); else if(n<78) add(false,`Biroz qisqa: ${n} so'z. Har rasmga bitta tafsilot qo'shing (maqsad 85–100).`); else if(n>130) add(false,`${n} so'z — juda tez, aniqlik pasayishi mumkin.`); else add(true,`Hajm mos: ${n} so'z.`);
    if(!BOTHP.test(text)) add(false,"Ikkala rasm aniq ajratilmagan: «In the first picture … In the second one …»."); else add(true,"Ikkala rasm alohida tasvirlangan.");
    if(!CMP.test(text)) add(false,"Taqqoslash yo'q: <b>The main difference is that …, whereas …</b>"); else add(true,"Taqqoslash so'zlari bor.");
    if(!CONT.test(text)) add(false,"Rasmdagi harakat Present Continuous bilan: <b>she is watering …</b>"); else add(true,"Present Continuous ishlatilgan.");
    if(!SPEC.test(text)) add(false,"Taxmin qo'shing: <b>she seems to be …, probably …</b>"); else add(true,"Taxmin bor.");
  } else {
    if(n<30) add(false,`Juda qisqa: <b>${n}</b> so'z. 30 soniyada 55–75 so'z maqsad — sabab va misol qo'shing.`); else if(n<50) add(false,`Biroz qisqa: ${n} so'z. Yana bitta tafsilot yoki yakun gapi qo'shing (maqsad 55–75).`); else if(n>95) add(false,`${n} so'z — juda tez gapirgansiz, aniqlik pasayishi mumkin.`); else add(true,`Hajm mos: ${n} so'z.`);
    const qt=it.qt; if(qt==='past'&&!PAST.test(text)) add(false,"Savol o'tgan zamonda — javobda Past Simple ko'rinmayapti (went, was, did…)."); else if(qt==='future'&&!FUT.test(text)) add(false,"Savol kelajak haqida — I'd like to / I'm planning to / I hope to ishlating."); else if(qt==='habit'&&!HAB.test(text)) add(false,"Odat haqidagi savol — usually / every … / often bilan javob bering."); else if(it.part==='1.1') add(true,"Zamon savolga mos ko'rinadi.");
    if(!REAS.test(text)) add(false,"Sabab yo'q: <b>…, mainly because …</b>"); else add(true,"Sabab bor.");
    if(!EXM.test(text)) add(false,"Misol yo'q: <b>For example, last month …</b>"); else add(true,"Misol bor.");
  }
  const f=(text.match(FILL)||[]).length; if(f>=3) add(false,`«um / uh» ${f} marta — ularni «Well, …», «Actually, …» bilan almashtiring.`);
  if(r&&r.pauses>=3) add(false,`${r.pauses} ta uzun pauza (1,6 s+). Vaqt yutish iboralaridan foydalaning.`);
  if(r&&r.voiced&&r.voiced<it.sec/2) add(false,`Ovozli vaqt atigi ${Math.round(r.voiced)} s — ${it.sec} soniyadan to'liq foydalaning.`);
  return L; }
function results(R,back,o){ const single=o.single;
  const el=page(single?'Natija':'Natija','Speaking',`${R.map((x,i)=>{ const it=x.it, num=it.part==='1.2'?it.i+4:(R.length>1?i+1:0); return `<div class="res" data-i="${i}">${it.part==='1.2'&&(i===0||R[i-1].it.pair!==it.pair)?picsHTML(it.pair,{sm:1}):''}<div class="k" style="font-size:12.5px;font-weight:700;color:var(--w5)">${num?`${num}-savol · `:''}${esc(it.label)} · ${it.sec} s</div><h3>${esc(it.q)}</h3>
     <div class="rbtn"><button data-my>${I.play} Mening javobim</button>${it.A?`<button data-mm>${I.play} Namuna</button>`:''}<button data-mt>Namuna matni</button></div><div class="mtx" hidden>${modelHTML(it)}</div>
     <div class="met"><div><b>${x.sec}</b><small>soniya</small></div><div class="${x.voiced>=it.sec*.65?'ok':'no'}"><b>${x.voiced}</b><small>ovozli s</small></div><div class="${x.pauses<=2?'ok':'no'}"><b>${x.pauses}</b><small>uzun pauza</small></div><div data-wc><b>…</b><small>so'z</small></div></div>
     <div class="lab">Matn</div><div class="tr none" data-tr><span class="spin"></span> Matnga o'girilmoqda…</div><div data-ck></div><div data-ai></div></div>`; }).join('')}
   <div class="lab" style="margin:0 2px 8px">AI imtihonchi</div><div id="rAI"></div>
   <div style="display:flex;gap:10px;margin-top:16px"><button class="wbtn" id="rB" style="flex:1">Orqaga</button><button class="wbtn pri" id="rA" style="flex:1">Yana urinish</button></div>`,back);
  const urls=R.map(x=>URL.createObjectURL(x.blob)); let aud=null;
  S.view={destroy(){ if(aud){ aud.pause(); aud=null; } urls.forEach(u=>URL.revokeObjectURL(u)); }};
  $$(el,'.res').forEach(card=>{ const i=+card.dataset.i, x=R[i], A=x.it.A; if(x.it.pair) bindPics(card,x.it.pair);
    $(card,'[data-my]').onclick=()=>{ stopAudio(); if(aud) aud.pause(); aud=new Audio(urls[i]); aud.play().catch(()=>toast("Yozuvni qo'yib bo'lmadi.")); };
    const mm=$(card,'[data-mm]'); if(mm) mm.onclick=()=>{ if(aud) aud.pause(); playRange(A.a,A.m[0],A.m[1]); };
    $(card,'[data-mt]').onclick=e=>{ const m=$(card,'.mtx'); m.hidden=!m.hidden; e.currentTarget.textContent=m.hidden?'Namuna matni':'Matnni yopish'; if(!m.hidden) bindModel(m,x.it,()=>{ stopAudio(); $$(el,'.pb.on').forEach(b=>{ b.classList.remove('on'); b.innerHTML=I.play; }); }); }; });
  $(el,'#rB').onclick=back; $(el,'#rA').onclick=o.again;
  (async()=>{ const signed=await isSigned();
    if(!signed){ $$(el,'[data-tr]').forEach(t=>{ t.className='tr none'; t.innerHTML="Matnga o'girish va AI baholash uchun WordDrop hisobingizga kiring. Yozuvingizni tinglab, namuna bilan solishtiring."; });
      $$(el,'[data-wc] b').forEach(b=>b.textContent='—'); $(el,'#rAI').innerHTML=`<div class="res">Hisobga kirgach, AI har javobni 5 mezon bo'yicha baholaydi va yaxshilangan variantini beradi.</div>`; saveHist(R,null); return; }
    const T=await Promise.all(R.map(x=>stt(x.blob)));
    T.forEach((t,i)=>{ const card=$(el,`.res[data-i="${i}"]`); if(!card) return; R[i].text=t.text||''; const tr=$(card,'[data-tr]');
      if(t.err){ tr.className='tr none'; tr.textContent=t.err; } else if(!t.text){ tr.className='tr none'; tr.textContent="Ovoz eshitilmadi — mikrofonni tekshiring."; } else { tr.className='tr'; tr.textContent=t.text; }
      $(card,'[data-wc] b').textContent=words(R[i].text);
      $(card,'[data-ck]').innerHTML=checks(R[i].it,R[i].text,R[i]).sort((a,b)=>a[0]-b[0]).map(([ok,m])=>`<div class="ck ${ok?'ok':'no'}"><span class="s">${ok?I.ok:I.warn}</span><span>${m}</span></div>`).join(''); });
    if(!R.some(x=>words(x.text)>=3)){ $(el,'#rAI').innerHTML=`<div class="res">Javob matnga o'girilmadi, shuning uchun AI baholay olmaydi.</div>`; saveHist(R,null); return; }
    const box=$(el,'#rAI'); box.innerHTML=`<div class="res"><span class="spin"></span> AI imtihonchi tinglayapti… (20–40 soniya)</div>`;
    const groups=[['1.1',R.filter(x=>x.it.part==='1.1')],['1.2',R.filter(x=>x.it.part==='1.2')]].filter(g=>g[1].length);
    const out=await Promise.all(groups.map(([part,G])=>spApi({mode:'sp_score',part,pics:part==='1.2'?G[0].it.pair.pics.map(p=>p.desc):undefined,
      items:G.map(x=>({q:x.it.q,text:x.text||'',sec:x.sec,limit:x.it.sec,voiced:x.voiced,pauses:x.pauses}))})));
    const bad=out.find(r=>!r||r.__error);
    if(bad){ box.innerHTML=`<div class="res">${esc((bad&&bad.msg)||'AI javob bermadi')}${bad&&bad.quota&&!bad.pro?`<div style="margin-top:10px"><button class="wbtn pri" id="aPro">Pro'ni ko'rish</button></div>`:''}</div>`; const ap=$(box,'#aPro'); if(ap) ap.onclick=()=>{ if(window.__wdOpenPro) window.__wdOpenPro(); }; saveHist(R,null); return; }
    const all=[]; groups.forEach(([p,G],gi)=>G.forEach((x,j)=>all.push([x,out[gi].items&&out[gi].items[j]])));
    const left=Math.min(...out.map(r=>r.left==null?99:r.left));
    box.innerHTML=out.map((r,gi)=>`<div class="res"><div class="lvlb">${groups.length>1?`<small style="display:block;font-size:13px;font-weight:700;color:var(--w5)">Part ${groups[gi][0]}</small>`:''}<b>${esc(r.level)}</b><span>${esc(r.summary_uz||'')}</span></div></div>`).join('')+`<p class="src" style="text-align:center">Taxminiy baho, rasmiy natija emas.${left<99?` Bugun yana ${left} ta AI tekshiruv mumkin.`:''}</p>`;
    all.forEach(([x,y])=>{ const card=$(el,`.res[data-i="${R.indexOf(x)}"]`); if(!card||!y) return; const lab=[['rel','Javob'],['dev','Rivoj'],['flu','Ravonlik'],['lex',"Lug'at"],['gram','Grammatika']];
      $(card,'[data-ai]').innerHTML=`<div class="lab">AI baho</div><div class="aim"><b>${y.mark}</b><span>/5</span></div><div class="crit">${lab.map(([k,n])=>`<div><b>${y[k]}</b><small>${n}</small></div>`).join('')}</div>
       ${y.good_uz?`<div class="lab">Yaxshi tomoni</div><div style="font-size:14.5px;line-height:1.55">${esc(y.good_uz)}</div>`:''}${y.fix_uz?`<div class="lab">Tuzatish</div><div style="font-size:14.5px;line-height:1.55">${esc(y.fix_uz)}</div>`:''}
       ${(y.corr||[]).length?`<div class="lab">Xatolar</div>${y.corr.map(c=>`<div class="cr"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.uz)}</small></div>`).join('')}`:''}
       ${y.better?`<div class="lab">Shunday aytish mumkin edi</div><div class="tr">${esc(y.better)}</div>`:''}`; x.mark=y.mark; });
    saveHist(R,{level:out.map(r=>r.level).join(' / ')}); xp(5); })(); }
async function isSigned(){ try{ await window.__sbReady; }catch(e){} try{ const {data}=await window.__sb.auth.getSession(); return !!(data&&data.session); }catch(e){ return false; } }
const SB_URL='https://jgeycbyaoiybpudakgmk.supabase.co', SB_KEY='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
async function spApi(p){ if(window.__wdSkApi) return window.__wdSkApi(p); let tk=null; try{ const {data}=await window.__sb.auth.getSession(); tk=data&&data.session?data.session.access_token:null; }catch(e){}
  const ctrl=new AbortController(), tm=setTimeout(()=>ctrl.abort(),110000);
  try{ const r=await fetch(SB_URL+'/functions/v1/ml-wr',{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(tk||SB_KEY)},body:JSON.stringify(p)}); clearTimeout(tm);
    const j=await r.json().catch(()=>null); if(!r.ok||!j) return {__error:true,msg:(j&&j.error)||'Server javob bermadi',quota:j&&j.quota,pro:j&&j.pro}; return j; }
  catch(e){ clearTimeout(tm); return {__error:true,msg:e&&e.name==='AbortError'?'Javob kechikdi':'Internet aloqasini tekshiring'}; } }
function saveHist(R,r){ const d=store(); d.hist=d.hist||[]; d.hist.push({at:Date.now(),qs:R.map(x=>x.it.id),words:R.reduce((a,x)=>a+words(x.text||''),0),voiced:Math.round(R.reduce((a,x)=>a+x.voiced,0)),level:r&&r.level,marks:R.some(x=>x.mark!=null)?R.map(x=>x.mark==null?'—':x.mark):null,texts:R.map(x=>x.text||'')}); d.hist=d.hist.slice(-40); save(d); }
function history_(back){ const H=(store().hist||[]).slice().reverse();
  page('Natijalarim','Speaking',`<div class="lg">${H.map(h=>{ const its=h.qs.map(itemOf).filter(Boolean), p12=its.find(x=>x.part==='1.2'), p11=its.filter(x=>x.part==='1.1');
    const t=[p11.length?`1.1: ${p11.map(x=>x.label).join(', ')}`:'',p12?`1.2: ${p12.label}`:''].filter(Boolean).join(' · ');
    return `<div class="lr"><span class="n" style="width:auto;min-width:36px;padding:0 6px">${esc(h.level||'—')}</span><span class="tx"><b>${esc(t)}</b><small>${new Date(h.at).toLocaleDateString('uz-UZ')} · ${h.words} so'z · ${h.voiced} s ovoz${h.marks?` · baholar: ${h.marks.join(', ')}`:''}</small></span></div>`; }).join('')}</div>
   <p class="hint">Yozuvlarning o'zi saqlanmaydi — faqat matn va ko'rsatkichlar.</p>`,back); }

/* =====================================================================
   MASHQLAR
   ===================================================================== */
function drills(back){ const b=store().best||{};
  const el=page('Mashqlar','Speaking · Part 1.1',`<div class="lg">
    <button class="lr" data-d="build"><span class="n">1</span><span class="tx"><b>Javobni qurish</b><small>Namuna qismlarini tartiblang: javob → sabab → misol → yakun</small></span>${b.build?`<span class="r">${b.build}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" data-d="ext"><span class="n">2</span><span class="tx"><b>Kengaytiring</b><small>Qisqa javobga eng yaxshi davomni tanlang</small></span>${b.ext?`<span class="r">${b.ext}</span>`:''}<span class="ch">${I.next}</span></button>
    <button class="lr" data-d="tense"><span class="n">3</span><span class="tx"><b>Zamon</b><small>Savolga mos zamonda boshlang</small></span>${b.tense?`<span class="r">${b.tense}</span>`:''}<span class="ch">${I.next}</span></button>
   </div>`,back);
  $$(el,'[data-d]').forEach(x=>x.onclick=()=>drill(x.dataset.d,()=>drills(back))); }
const DR={build:"Javobni qurish",ext:"Kengaytiring",tense:"Zamon",build12:"Taqqoslashni qurish",conn:"Taqqoslash so'zlari",tense12:"Rasmda nima bo'lyapti",spec:"Taxmin qiling"};
function drill(kind,back){ const D=S.D, P=S.P; let i=0, sc=0;
  const items=kind==='build'?shuffle(D.qs.filter(q=>q.m.length===4)).slice(0,8).map(q=>({q:q.q,m:q.m,R:D.roles}))
    :kind==='build12'?shuffle(P.pairs).slice(0,6).map(p=>({q:p.qs[0],m:p.m[0],R:P.roles,p}))
    :shuffle(kind==='ext'?D.ext:kind==='tense'?D.tense:kind==='conn'?P.conn:kind==='tense12'?P.tense:P.spec);
  const el=page(DR[kind],'Speaking · mashq',`<div class="dpr"><i></i></div><div id="dW"></div>`,back); const W=$(el,'#dW');
  const pr=()=>$(el,'.dpr i').style.width=(i/items.length*100)+'%';
  const nx=()=>`<button class="wbtn pri wfull" style="margin-top:16px" id="dN">${i<items.length-1?'Keyingisi':'Natija'} ${I.next}</button>`;
  const go=()=>{ $(W,'#dN').onclick=()=>{ i++; one(); }; };
  function one(){ pr(); if(i>=items.length) return end(); const it=items[i], K=`<div class="k"><span>${i+1} / ${items.length}</span><span>${sc} to'g'ri</span></div>`;
    if(kind==='build'||kind==='build12'){ const parts=it.m, order=shuffle(parts.map((p,j)=>j)); const got=[];
      W.innerHTML=`<div class="dc">${K}${it.p?picsHTML(it.p,{sm:1}):''}<div class="q">${esc(it.q)}</div><div class="bld">${parts.map(()=>`<div class="sl ph">…</div>`).join('')}</div><div class="pool">${order.map(j=>`<button data-j="${j}">${esc(parts[j][1])}</button>`).join('')}</div><div id="dF"></div></div>`;
      if(it.p) bindPics(W,it.p);
      $$(W,'.pool button').forEach(b=>b.onclick=()=>{ const j=+b.dataset.j; b.disabled=true; got.push(j); const sl=$$(W,'.bld .sl')[got.length-1]; sl.className='sl '+ROLEC[parts[j][0]]; sl.textContent=parts[j][1];
        if(got.length===parts.length){ const ok=got.every((g,k)=>g===k); if(ok) sc++;
          $(W,'#dF').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri tartib":"Tartib boshqacha"}</b>${parts.map(p=>it.R[p[0]][0]).join(' → ')}.</div>${nx()}`; go(); } }); return; }
    let q,opts,a,pre,why;
    if(kind==='ext'){ q=it[0]; opts=it[2]; a=it[3]; pre='Eng yaxshi davomni tanlang'; why="Yaxshi davom sabab yoki aniq misol qo'shadi va gapni takrorlamaydi."; }
    else if(kind==='tense'){ q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi boshlanish to'g'ri zamonda?"; why='Savoldagi zamon belgisi (usually / last / would like) javob zamonini belgilaydi.'; }
    else if(kind==='conn'){ q=it[0].replace('____','<span class="gap">____</span>'); opts=it[1]; a=it[2]; pre="Bo'shliqqa mos so'z"; why="«whereas / while» bir gapda ikki rasmni qarama-qarshi qo'yadi; «both» o'xshashlik uchun."; }
    else if(kind==='tense12'){ q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi gap rasmni to'g'ri tasvirlaydi?"; why="Rasm — bir lahza: is/are + -ing."; }
    else { q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi taxmin tabiiy?"; why="«seems / looks / might / probably» — bilmagan narsangizni ishonchli aytish usuli."; }
    W.innerHTML=`<div class="dc">${K}<p class="wp" style="margin:0 0 6px">${pre}</p><div class="q">${kind==='conn'?q:esc(q)}${kind==='ext'?`<br><span style="color:var(--w5);font-size:17px">— ${esc(it[1])} …</span>`:''}</div><div class="opts">${shuffle(opts.map((x,j)=>j)).map(j=>`<button class="opt" data-j="${j}">${esc(opts[j])}</button>`).join('')}</div><div id="dF"></div></div>`;
    $$(W,'.opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===a; if(ok) sc++; $$(W,'.opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===a) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
      if(kind==='conn'){ const g=$(W,'.gap'); if(g){ g.textContent=opts[a]; g.classList.add('f'); } }
      $(W,'#dF').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${why}</div>${nx()}`; go(); }); }
  function end(){ pr(); const d=store(); d.best=d.best||{}; d.best[kind]=`${sc}/${items.length}`; save(d); if(sc/items.length>=.6) xp(Math.round(sc/2));
    W.innerHTML=`<div class="dend"><b>${sc}/${items.length}</b><p>${sc/items.length>=.8?"Ajoyib.":"Yana bir marta urinib ko'ring — savollar aralashadi."}</p><div style="display:flex;gap:10px;justify-content:center"><button class="wbtn pri" id="dA">Qayta</button><button class="wbtn" id="dH">Orqaga</button></div></div>`;
    $(W,'#dA').onclick=()=>drill(kind,back); $(W,'#dH').onclick=back; }
  one(); }

window.WDMLSk={open,close};
})();
