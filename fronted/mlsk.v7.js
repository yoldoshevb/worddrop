/* =====================================================================
   WordDrop — Multilevel Speaking · Part 1.1, 1.2, 2 va 3 — v6 (imtihon oldi reja, qoliplar, soya mashqi; har ekran bitta oynada, sahifa cho'zilmaydi)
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
const ROLEC={a:'rc-a',r:'rc-r',e:'rc-e',w:'rc-w',o:'rc-a',x:'rc-r',y:'rc-e',c:'rc-c',i:'rc-a',f:'rc-r',g:'rc-e',z:'rc-w','1':'rc-a','2':'rc-r','3':'rc-e'};

/* =====================================================================
   CSS — har ekran bitta oynaga sig'adi (sahifa pastga cho'zilmaydi)
   ===================================================================== */
const CSS=`
.skz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden;-webkit-font-smoothing:antialiased;
 --wb:var(--b6,#2F6FED);--wsoft:var(--b1,#E8F0FF);--wsur:var(--sur,#fff);--wln:var(--line,#E5E9F2);--w5:var(--i5,#6B7488);--w7:var(--i7,#31384F);--wok:#16A34A;--wwarn:#D97706;--rec:#E4484E;--ink:var(--i9,#12172B);
 --shd:0 1px 2px rgba(18,23,43,.05),0 12px 28px -18px rgba(18,23,43,.25);--serif:'Literata',Georgia,serif}
body.dark .skz{--shd:0 1px 2px rgba(0,0,0,.4),0 12px 28px -18px rgba(0,0,0,.7)}
.skz *{box-sizing:border-box}.skz button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.skz button:disabled{cursor:default}
.skz .top{display:flex;align-items:center;gap:6px;padding:calc(env(safe-area-inset-top,0px) + 6px) 8px 6px;flex:none}
.skz .ib{width:44px;height:44px;border:0;border-radius:12px;background:transparent;display:grid;place-items:center;flex:none}
.skz .tt{flex:1;min-width:0;line-height:1.2}.skz .tt small{display:block;font-size:12px;color:var(--w5);font-weight:600}.skz .tt b{display:block;font-size:17px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skz .sc{flex:1;min-height:0;display:flex}
.skz .k-pg{flex:1;min-height:0;width:100%;max-width:560px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding:4px 16px calc(14px + env(safe-area-inset-bottom,0px))}
.skz .k-card{background:var(--wsur);border-radius:24px;box-shadow:var(--shd)}
.skz .grow{flex:1;min-height:0}.skz .scr{overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.skz .serif{font-family:var(--serif)}
/* tugmalar */
.skz .k-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 18px;border:0;border-radius:16px;font-size:15px;font-weight:700;background:var(--wsur);box-shadow:var(--shd)}
.skz .k-btn.k-pri{background:var(--wb);color:#fff;box-shadow:0 3px 0 #1E4FC2}.skz .k-btn.k-pri:active{transform:translateY(2px);box-shadow:0 1px 0 #1E4FC2}
.skz .k-btn.k-gh{background:transparent;box-shadow:inset 0 0 0 1.5px var(--wln)}
.skz .k-btn:disabled{opacity:.45}
.skz .lnk{border:0;background:transparent;font-weight:700;color:var(--wb);font-size:14px;padding:10px 2px;flex:none}
.skz .rb{width:44px;height:44px;border-radius:50%;border:0;background:var(--wsoft);color:var(--wb);display:grid;place-items:center;flex:none}
.skz .rb.on{background:var(--wb);color:#fff}.skz .rb:disabled{opacity:.35}
.skz .mic{width:64px;height:64px;border-radius:50%;border:0;background:var(--wb);color:#fff;display:grid;place-items:center;flex:none;box-shadow:0 0 0 6px color-mix(in srgb,var(--wb) 13%,transparent),0 12px 24px -10px rgba(47,111,237,.9)}
.skz .mic:active{transform:scale(.96)}
.skz .dock{display:flex;align-items:center;gap:14px;flex:none;min-height:64px}
.skz .dock .k-dl{flex:1;min-width:0;line-height:1.3}.skz .dock .k-dl b{display:block;font-size:15.5px;font-weight:800}.skz .dock .k-dl small{display:block;font-size:12.5px;color:var(--w5);font-weight:600;margin-top:1px}
/* bosh sahifa */
.skz .k-hd h1{font-family:var(--serif);font-weight:600;font-size:clamp(30px,8.4vw,40px);letter-spacing:-.02em;line-height:1.05;margin:2px 0 4px}
.skz .k-hd p{margin:0;font-size:14px;color:var(--w5)}
.skz .k-tl{display:flex;gap:4px;height:62px;flex:none}
.skz .k-tl button{min-width:0;border:0;border-radius:14px;background:var(--wsur);box-shadow:var(--shd);display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;padding:9px 10px;text-align:left;transition:background .15s}
.skz .k-tl b{font-size:15px;font-weight:800}.skz .k-tl small{font-size:11.5px;color:var(--w5);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.skz .k-tl button[aria-pressed="true"]{background:var(--wb);color:#fff;box-shadow:0 10px 20px -12px rgba(47,111,237,.9)}.skz .k-tl button[aria-pressed="true"] small{color:rgba(255,255,255,.8)}
.skz .tlx{display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:var(--w5);margin:-6px 2px 0;flex:none}
.skz .pnl{flex:1;min-height:0;padding:22px 20px 18px;display:flex;flex-direction:column}
.skz .pnl .k-k{font-size:13px;font-weight:700;color:var(--wb)}
.skz .pnl h2{font-family:var(--serif);font-weight:600;font-size:clamp(24px,6.6vw,30px);line-height:1.15;margin:6px 0 8px;letter-spacing:-.01em}
.skz .pnl p{margin:0;font-size:15px;line-height:1.55;color:var(--w7)}
.skz .spec{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:auto;padding-top:14px}
.skz .spec div{border-top:1.5px solid var(--wln);padding-top:10px}.skz .spec b{display:block;font-size:clamp(20px,5.4vw,24px);font-weight:800;letter-spacing:-.02em}.skz .spec small{display:block;font-size:12px;color:var(--w5);font-weight:600;line-height:1.3;margin-top:2px}
.skz .k-bar{height:6px;border-radius:3px;background:var(--wln);overflow:hidden;margin:14px 0 6px}.skz .k-bar i{display:block;height:100%;background:var(--wok);border-radius:3px}
.skz .bart{font-size:12.5px;color:var(--w5);font-weight:600}
.skz .pnl .k-btn{margin-top:14px;width:100%}
/* segment */
.skz .seg{display:flex;gap:4px;background:color-mix(in srgb,var(--wln) 70%,transparent);border-radius:14px;padding:4px;flex:none}
.skz .seg button{flex:1;border:0;background:transparent;border-radius:10px;min-height:38px;font-size:14.5px;font-weight:700;color:var(--w5)}
.skz .seg button[aria-pressed="true"]{background:var(--wsur);color:var(--ink);box-shadow:0 1px 3px rgba(18,23,43,.12)}
/* almashtirgich */
.skz .k-sw{display:flex;align-items:center;gap:8px;flex:none}
.skz .k-sw .ar{width:40px;height:40px;border-radius:12px;border:0;background:var(--wsur);box-shadow:var(--shd);display:grid;place-items:center;flex:none}
.skz .k-sw .k-nm{flex:1;min-width:0;text-align:center;line-height:1.25}.skz .k-sw .k-nm b{display:block;font-size:15.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.skz .k-sw .k-nm small{font-size:12px;color:var(--w5);font-weight:700}
/* savol kartasi */
.skz .qcd{flex:1;min-height:0;display:flex;flex-direction:column;padding:20px 18px 14px;touch-action:pan-y}
.skz .qcd .qtx{font-family:var(--serif);font-size:clamp(21px,5.9vw,26px);line-height:1.32;margin:0;letter-spacing:-.005em}
.skz .qcd .meta{font-size:13px;color:var(--w5);font-weight:600;margin-top:8px}
.skz .qcd .mid{flex:1;min-height:0;overflow-y:auto;margin:14px -4px 10px;padding:0 4px}
.skz .qcd .ft{display:flex;align-items:center;gap:10px;flex:none}
.skz .dots{flex:1;display:flex;justify-content:center;gap:5px}.skz .dots i{width:6px;height:6px;border-radius:3px;background:var(--wln);transition:width .2s}.skz .dots i.on{width:18px;background:var(--wb)}.skz .dots i.dn{background:var(--wok)}
.skz .k-tg{border:0;border-radius:12px;padding:10px 14px;font-size:14px;font-weight:700;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);flex:none}
.skz .k-tg[aria-pressed="true"]{background:var(--wsoft);color:var(--wb);box-shadow:none}
.skz .guide{display:flex;flex-direction:column;justify-content:flex-end;height:100%;gap:8px}
.skz .gbar{display:flex;gap:3px}.skz .gbar div{border-radius:9px;padding:8px 8px 7px;min-width:0}.skz .gbar b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.skz .gbar small{font-size:11px;font-weight:700;opacity:.75}
.skz .guide p{margin:0;font-size:13px;color:var(--w5);line-height:1.45}
.skz .rc-a{background:rgba(47,111,237,.13)}.skz .rc-r{background:rgba(22,163,74,.14)}.skz .rc-e{background:rgba(234,120,40,.16)}.skz .rc-w{background:rgba(139,92,246,.14)}.skz .rc-c{background:rgba(236,72,153,.14)}
.skz .gbar .rc-a b{color:#2457C7}.skz .gbar .rc-r b{color:#127A3A}.skz .gbar .rc-e b{color:#B4570F}.skz .gbar .rc-w b{color:#6D3FD1}.skz .gbar .rc-c b{color:#BE2E77}
body.dark .skz .gbar .rc-a b{color:#8FB0FF}body.dark .skz .gbar .rc-r b{color:#6EDC97}body.dark .skz .gbar .rc-e b{color:#F5A86B}body.dark .skz .gbar .rc-w b{color:#B79BFF}body.dark .skz .gbar .rc-c b{color:#F59AC6}
.skz .mtext{font-family:var(--serif);font-size:16px;line-height:1.8}
.skz .mtext .sg{border-radius:4px;padding:1px 0;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.skz .mtext .rc-a{background:rgba(47,111,237,.08)}.skz .mtext .rc-r{background:rgba(22,163,74,.09)}.skz .mtext .rc-e{background:rgba(234,120,40,.1)}.skz .mtext .rc-w{background:rgba(139,92,246,.09)}.skz .mtext .rc-c{background:rgba(236,72,153,.09)}
.skz .mtext .wd.now{color:var(--wb);text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}
.skz .keys{margin-top:10px;font-size:13px;color:var(--w5);line-height:1.5}.skz .keys b{color:var(--wb);font-weight:700}
/* 1.2 rasmlar */
.skz .pics{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none}
.skz .pic{position:relative;border:0;padding:0;border-radius:16px;overflow:hidden;background:var(--wln);aspect-ratio:4/3;box-shadow:var(--shd)}
.skz .pic img{width:100%;height:100%;object-fit:cover;display:block}
.skz .pic span{position:absolute;left:7px;top:7px;width:22px;height:22px;border-radius:7px;background:rgba(255,255,255,.92);color:#12172B;font-size:12px;font-weight:800;display:grid;place-items:center}
.skz .ql{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.skz .qr{display:flex;align-items:center;gap:12px;width:100%;border:0;text-align:left;background:var(--wsur);border-radius:18px;box-shadow:var(--shd);padding:12px 14px;flex:none}
.skz .qr .nn{font-size:13px;font-weight:800;color:var(--wb);width:16px;flex:none}
.skz .qr .k-t{flex:1;min-width:0;font-family:var(--serif);font-size:15.5px;line-height:1.35}.skz .qr .k-t small{display:block;font-family:'Inter',sans-serif;font-size:12px;color:var(--w5);font-weight:600;margin-top:3px}
.skz .qr .k-ch{opacity:.4;flex:none;display:grid}
/* pastki varaq */
.skz .sht{position:absolute;inset:0;z-index:6;background:rgba(10,12,24,.42);display:flex;align-items:flex-end;animation:skf .18s}
.skz .sht .k-bd{width:100%;max-width:560px;margin:0 auto;background:var(--wsur);border-radius:26px 26px 0 0;max-height:86%;display:flex;flex-direction:column;padding:10px 18px calc(16px + env(safe-area-inset-bottom,0px));animation:sku .24s cubic-bezier(.2,.8,.2,1)}
.skz .sht .hdl{width:38px;height:4px;border-radius:2px;background:var(--wln);margin:0 auto 12px;flex:none}
.skz .sht .k-bx{overflow-y:auto;min-height:0;flex:1}
.skz .sht h3{font-family:var(--serif);font-weight:600;font-size:19px;line-height:1.35;margin:0 0 6px}
.skz .sht .k-row{display:flex;gap:8px;align-items:center;margin:8px 0 12px;flex:none}
@keyframes skf{from{opacity:0}}@keyframes sku{from{transform:translateY(40px);opacity:.4}}
.skz .voc{display:grid;grid-template-columns:1fr 1fr;gap:6px}.skz .voc span{background:var(--bg,#F6F8FC);border-radius:12px;padding:9px 11px;font-size:13px;color:var(--w5);line-height:1.35}
.skz .voc b{display:block;font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--ink)}
/* usul sahifalari */
.skz .pgr{flex:1;min-height:0;padding:20px 18px;display:flex;flex-direction:column}
.skz .pgr .k-k{font-size:13px;font-weight:700;color:var(--wb);flex:none}
.skz .pgr h3{font-family:var(--serif);font-weight:600;font-size:clamp(21px,5.8vw,25px);line-height:1.25;margin:6px 0 10px;flex:none}
.skz .pgr .k-bx{flex:1;min-height:0;overflow-y:auto}
.skz .pgr p{margin:0 0 12px;font-size:15px;line-height:1.6;color:var(--w7)}
.skz .rl{display:grid;gap:10px}.skz .rl div{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:baseline;font-size:14px;line-height:1.45;color:var(--w7)}
.skz .rl i{font-style:normal;font-size:12.5px;font-weight:800;border-radius:7px;padding:3px 8px;white-space:nowrap;color:var(--ink)}
.skz .tp2{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px}.skz .tp2 div b{display:block;font-size:14px}.skz .tp2 div span{display:block;font-family:var(--serif);font-size:13.5px;color:var(--wb);line-height:1.4;margin-top:2px}.skz .tp2 div small{display:block;font-size:12px;color:var(--w5);line-height:1.4;margin-top:3px}
.skz .phl{display:grid;gap:12px}.skz .phl b{display:block;font-size:13px;color:var(--w5);margin-bottom:3px}.skz .phl span{font-family:var(--serif);font-size:15px;line-height:1.55}
.skz .pnav{display:flex;align-items:center;gap:10px;flex:none}
.skz .k-opts{display:grid;gap:8px}
.skz .k-opt{border:0;border-radius:14px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);text-align:left;padding:12px 14px;font-size:14.5px;line-height:1.45}
.skz .k-opt.right{background:rgba(22,163,74,.13);box-shadow:inset 0 0 0 2px var(--wok)}.skz .k-opt.wrong{background:rgba(228,72,78,.1);box-shadow:inset 0 0 0 2px #E4484E}
.skz .k-fb{margin-top:12px;font-size:14px;line-height:1.5;color:var(--w7)}.skz .k-fb b{display:block;font-size:15px;margin-bottom:2px}.skz .k-fb.ok b{color:var(--wok)}.skz .k-fb.bad b{color:#E4484E}
.skz .qq{font-weight:700;font-size:15px;margin:2px 0 10px;line-height:1.45}
/* mashq plitkalari */
.skz .k-dg{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-content:start}.skz .k-dg.one{grid-template-columns:1fr}
.skz .k-dt{border:0;text-align:left;padding:16px;display:flex;flex-direction:column;min-height:128px}
.skz .k-dt b{font-size:16px;font-weight:800;line-height:1.25}.skz .k-dt small{font-size:13px;color:var(--w5);line-height:1.4;margin-top:5px}.skz .k-dt .s2{margin-top:auto;padding-top:8px;font-size:13px;font-weight:800;color:var(--wb)}
.skz .dpr{height:5px;border-radius:3px;background:var(--wln);overflow:hidden;flex:none}.skz .dpr i{display:block;height:100%;background:var(--wb);transition:width .3s}
.skz .k-dc{flex:1;min-height:0;padding:18px;display:flex;flex-direction:column}
.skz .k-dc .k-k{font-size:13px;font-weight:700;color:var(--w5);display:flex;justify-content:space-between;flex:none;margin-bottom:8px}
.skz .k-dc .k-bx{flex:1;min-height:0;overflow-y:auto}
.skz .k-dc .k-q{font-family:var(--serif);font-size:19px;line-height:1.45;margin:0 0 12px}
.skz .gap{display:inline-block;min-width:66px;border-bottom:2px solid var(--wb);text-align:center;color:var(--wb)}.skz .gap.f{border-bottom-color:var(--wok);color:var(--wok)}
.skz .bld{display:grid;gap:6px;margin-bottom:10px}
.skz .bld .k-sl{border-radius:11px;padding:9px 11px;font-family:var(--serif);font-size:14.5px;line-height:1.45}.skz .bld .k-sl.k-ph{border:1.5px dashed var(--wln);color:var(--w5);font-family:'Inter',sans-serif;font-size:13px;padding:7px 11px}
.skz .pool{display:grid;gap:6px}.skz .pool button{border:0;border-radius:11px;padding:9px 11px;font-family:var(--serif);font-size:14.5px;line-height:1.45;text-align:left;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln)}.skz .pool button:disabled{display:none}
.skz .dend{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.skz .dend b{font-size:56px;font-weight:800;letter-spacing:-.03em}.skz .dend p{color:var(--w7);font-size:15px;margin:6px 0 18px}
/* imtihon */
.skz .k-ex{flex:1;min-height:0;padding:18px 18px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px}
.skz .k-ex .stp{display:flex;gap:5px;justify-content:center;flex:none;margin-bottom:6px}.skz .k-ex .stp i{width:22px;height:5px;border-radius:3px;background:var(--wln)}.skz .k-ex .stp i.d{background:var(--wok)}.skz .k-ex .stp i.k-c{background:var(--wb)}
.skz .k-ex .pics{width:100%;margin-bottom:6px}
.skz .k-ex .k-k{font-size:13px;font-weight:700;color:var(--w5)}
.skz .k-ex .k-q{font-family:var(--serif);font-size:clamp(20px,5.8vw,24px);line-height:1.38;margin:2px 0 10px}.skz .k-ex .k-q.k-s{font-size:clamp(17px,4.8vw,20px)}
.skz .k-ex p{font-size:14.5px;line-height:1.55;color:var(--w7);margin:0 0 14px}
.skz .k-ring{position:relative;width:clamp(116px,24vh,176px);aspect-ratio:1;flex:none}
.skz .k-ring.k-s{width:clamp(100px,17vh,140px)}
.skz .k-ring .halo{position:absolute;inset:8%;border-radius:50%;background:var(--rec);opacity:0;transition:transform .08s,opacity .2s}
.skz .k-ring.rec .halo{opacity:.12}
.skz .k-ring svg{position:relative;width:100%;height:100%;transform:rotate(-90deg)}
.skz .k-ring circle{fill:none;stroke-width:8}.skz .k-ring .bg{stroke:var(--wln)}.skz .k-ring .fg{stroke:var(--wb);stroke-linecap:round;transition:stroke-dashoffset .25s linear}.skz .k-ring.rec .fg{stroke:var(--rec)}
.skz .k-ring .k-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.skz .k-ring .k-c b{font-size:clamp(32px,7vh,44px);font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1}.skz .k-ring .k-c small{font-size:12.5px;font-weight:700;color:var(--w5);margin-top:4px}.skz .k-ring.rec .k-c small{color:var(--rec)}
/* natija */
.skz .tabs{display:flex;gap:6px;flex:none}
.skz .tabs button{flex:1;min-width:0;border:0;border-radius:12px;min-height:44px;background:var(--wsur);box-shadow:var(--shd);font-weight:800;font-size:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.skz .tabs button small{font-size:11px;font-weight:700;color:var(--w5);margin-top:2px}
.skz .tabs button[aria-pressed="true"]{background:var(--wb);color:#fff}.skz .tabs button[aria-pressed="true"] small{color:rgba(255,255,255,.8)}
.skz .rp{flex:1;min-height:0;padding:16px;display:flex;flex-direction:column;gap:10px}
.skz .rp .k-k{font-size:12.5px;font-weight:700;color:var(--w5);flex:none}
.skz .rp h3{font-family:var(--serif);font-weight:600;font-size:17px;line-height:1.35;margin:-4px 0 0;flex:none}
.skz .rp .k-row{display:flex;gap:8px;flex:none}
.skz .k-pl{border:0;border-radius:12px;padding:9px 12px;font-size:13.5px;font-weight:700;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);display:inline-flex;gap:6px;align-items:center}
.skz .k-met{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;flex:none}
.skz .k-met div{background:var(--bg,#F6F8FC);border-radius:12px;padding:8px 4px;text-align:center}.skz .k-met b{display:block;font-size:17px;font-variant-numeric:tabular-nums}.skz .k-met small{display:block;font-size:11px;color:var(--w5);font-weight:600}
.skz .k-met .ok b{color:var(--wok)}.skz .k-met .no b{color:var(--wwarn)}
.skz .k-tr{flex:1;min-height:56px;overflow-y:auto;font-family:var(--serif);font-size:15.5px;line-height:1.6;background:var(--bg,#F6F8FC);border-radius:14px;padding:10px 12px}
.skz .k-tr.none{font-family:'Inter',sans-serif;font-size:14px;color:var(--w5)}
.skz .iss{flex:none;display:grid;gap:6px}
.skz .ck{display:flex;gap:9px;font-size:13.5px;line-height:1.4;color:var(--w7)}.skz .ck .k-s{flex:none;width:18px;height:18px;border-radius:6px;display:grid;place-items:center;margin-top:1px}
.skz .ck.ok .k-s{background:rgba(22,163,74,.14);color:var(--wok)}.skz .ck.no .k-s{background:rgba(217,119,6,.14);color:var(--wwarn)}
.skz .lvl{display:flex;align-items:baseline;gap:12px;flex:none}.skz .lvl b{font-size:48px;font-weight:800;color:var(--wb);letter-spacing:-.03em;line-height:1}.skz .lvl span{font-size:14px;color:var(--w7);line-height:1.5}
.skz .air{display:flex;align-items:center;gap:12px;width:100%;border:0;text-align:left;background:var(--bg,#F6F8FC);border-radius:14px;padding:10px 12px}
.skz .air .k-m{font-size:22px;font-weight:800;color:var(--wb);width:42px;flex:none}.skz .air .k-m small{font-size:12px;color:var(--w5)}
.skz .air .k-t{flex:1;min-width:0;font-size:13.5px;line-height:1.4;color:var(--w7)}.skz .air .k-t b{display:block;font-family:var(--serif);font-size:14.5px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skz .crit{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:4px 0 12px}.skz .crit div{background:var(--bg,#F6F8FC);border-radius:10px;padding:8px 2px;text-align:center}.skz .crit b{display:block;font-size:16px}.skz .crit small{display:block;font-size:10.5px;color:var(--w5);font-weight:600}
.skz .k-lab{font-weight:800;font-size:13px;margin:12px 0 4px;color:var(--w7)}
.skz .k-cr{padding:4px 0;font-size:14px}.skz .k-cr s{color:#E4484E}.skz .k-cr ins{color:var(--wok);text-decoration:none;font-weight:700}.skz .k-cr small{display:block;color:var(--w5);font-size:12.5px}
.skz .k-spin{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:sksp .8s linear infinite;vertical-align:-3px}@keyframes sksp{to{transform:rotate(360deg)}}
.skz .hl{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.skz .hr{padding:12px 14px;display:flex;gap:12px;align-items:center;flex:none}.skz .hr b.k-l{font-size:15px;font-weight:800;color:var(--wb);min-width:34px}.skz .hr .k-t{flex:1;min-width:0;font-size:14px;line-height:1.35}.skz .hr .k-t small{display:block;font-size:12px;color:var(--w5);margin-top:2px}
.skz .k-empty{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--w5);font-size:14.5px;line-height:1.5;padding:20px}
.skv{position:absolute;inset:0;z-index:7;background:rgba(8,10,20,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px}
.skv img{max-width:100%;max-height:78%;border-radius:14px;object-fit:contain}.skv .cap{color:#E6E9F2;font-size:14px;margin-top:12px;text-align:center;max-width:560px;line-height:1.5}
.skv .k-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;width:44px;height:44px;border:0;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;display:grid;place-items:center}
.skz .lt-card{flex:1;min-height:0;padding:16px;display:flex;flex-direction:column;overflow-y:auto}
.skz .lt{display:flex;flex-direction:column;gap:10px;width:100%;text-align:left}
.skz .lt-k{font-size:12.5px;font-weight:700;color:var(--w5)}
.skz .lt-s{font-family:var(--serif);font-weight:600;font-size:clamp(18px,5vw,21px);line-height:1.35;margin:0}
.skz .lt-c{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.skz .lt-c>div{display:flex;flex-direction:column;gap:6px}
.skz .lt-f,.skz .lt-a{font-size:11.5px;font-weight:800;letter-spacing:.04em;padding:2px 0}.skz .lt-f{color:var(--wok)}.skz .lt-a{color:#D9485F}
.skz .lt-i{border:0;text-align:left;border-radius:11px;padding:8px 9px;font-size:13px;line-height:1.35;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);color:var(--ink)}
.skz .lt-c>div:first-child .lt-i.on{background:rgba(22,163,74,.12);box-shadow:inset 0 0 0 2px var(--wok)}
.skz .lt-c>div:last-child .lt-i.on{background:rgba(217,72,95,.1);box-shadow:inset 0 0 0 2px #D9485F}
.skz .lt-h{font-size:12.5px;color:var(--w5);margin-top:auto;padding-top:10px}
.skz .pic1{border:0;padding:0;border-radius:16px;overflow:hidden;background:var(--wln);box-shadow:var(--shd);width:100%;aspect-ratio:16/10;flex:none}
.skz .pic1 img{width:100%;height:100%;object-fit:cover;display:block}
.skz .lt-q{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-family:var(--serif);font-size:15.5px;line-height:1.4}
.skz .lt-q li::marker{font-family:'Inter',sans-serif;font-weight:800;color:var(--wb);font-size:13px}
.skz .k-ex .lt{margin-bottom:6px}.skz .k-ex .lt-s{font-size:clamp(16px,4.6vw,19px)}.skz .k-ex .lt-i{font-size:12px;padding:6px 8px}.skz .k-ex .pic1{aspect-ratio:16/9}.skz .k-ex .lt-q{font-size:14.5px}
.skz .lvs{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:6px;flex:none}.skz .lvs div{background:var(--bg,#F6F8FC);border-radius:12px;padding:8px 4px;text-align:center}.skz .lvs b{display:block;font-size:24px;font-weight:800;color:var(--wb);letter-spacing:-.02em}.skz .lvs small{display:block;font-size:11px;font-weight:700;color:var(--w5)}
.skz .lvt{margin:0;font-size:13.5px;line-height:1.5;color:var(--w7);flex:none}
.skz .pln{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;background:var(--wsur);border-radius:20px;box-shadow:var(--shd);padding:12px 14px;flex:none}
.skz .pln-r{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(var(--wok) calc(var(--p)*1%),var(--wln) 0);position:relative}
.skz .pln-r::before{content:'';position:absolute;inset:5px;border-radius:50%;background:var(--wsur)}
.skz .pln-r b{position:relative;font-size:13px;font-weight:800}
.skz .pln-t{flex:1;min-width:0;line-height:1.3}.skz .pln-t b{display:block;font-size:15.5px;font-weight:800}.skz .pln-t small{display:block;font-size:12.5px;color:var(--w5);font-weight:600;margin-top:1px}
.skz .pln>svg{opacity:.4;flex:none}
.skz .tml{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;position:relative;padding:2px 0}
.skz .tm{display:flex;align-items:center;gap:12px;width:100%;border:0;background:transparent;text-align:left;padding:7px 4px;position:relative;flex:1;min-height:52px;max-height:74px}
.skz .tm:not(:last-child)::after{content:'';position:absolute;left:19px;top:calc(50% + 17px);bottom:calc(-50% + 17px);width:2px;background:var(--wln)}
.skz .tm.dn:not(:last-child)::after{background:var(--wok)}
.skz .tm-d{width:32px;height:32px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:13px;font-weight:800;background:var(--wsur);box-shadow:inset 0 0 0 2px var(--wln);color:var(--w5);position:relative;z-index:1}
.skz .tm.dn .tm-d{background:var(--wok);color:#fff;box-shadow:none}.skz .tm.nx .tm-d{background:var(--wb);color:#fff;box-shadow:0 0 0 5px color-mix(in srgb,var(--wb) 16%,transparent)}
.skz .tm-t{flex:1;min-width:0;line-height:1.3}.skz .tm-t b{display:block;font-size:15px;font-weight:700}.skz .tm-t small{display:block;font-size:12.5px;color:var(--w5);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skz .tm.dn .tm-t b{color:var(--w5)}.skz .tm-m{font-size:12.5px;font-weight:700;color:var(--w5);flex:none}
.skz .pl-ok{flex:none;text-align:center;font-weight:700;color:var(--wok);padding:12px}
.skz .tpl{font-family:var(--serif);font-size:16.5px;line-height:1.75}
.skz .sl2{background:var(--wsoft);color:var(--wb);border-radius:6px;padding:1px 6px;font-family:'Inter',sans-serif;font-size:13px;font-weight:700;white-space:nowrap}
.skz .tpx{font-family:var(--serif);font-size:15px;line-height:1.6;color:var(--w7);border-left:3px solid var(--wln);padding-left:12px}
.skz .tpn{font-size:13.5px;color:var(--w5);line-height:1.5;margin:14px 0 0}
.skz .tpb{font-size:17px;line-height:1.65;color:var(--ink);margin:0}
.skz .shd{flex:1;min-height:0;padding:20px 18px;display:flex;flex-direction:column;justify-content:center}
.skz .shd .k-k{align-self:flex-start;text-align:left;font-size:13px;font-weight:700;color:var(--w5)}
.skz .shx{color:var(--ink);text-align:left;font-family:var(--serif);font-size:clamp(20px,5.6vw,25px);line-height:1.5;margin:10px 0 18px}
.skz .shx .wd.now{color:var(--wb);text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}
.skz .sh-r{display:flex;gap:8px;align-self:flex-start}.skz .shd .tpn{text-align:left}.skz .k-pl:disabled{opacity:.4}
.skz .mic.rec{background:var(--rec);box-shadow:0 0 0 8px color-mix(in srgb,var(--rec) 18%,transparent)}
@media (max-height:700px){ .skz .k-hd h1{font-size:28px} .skz .pln{padding:9px 12px}  .skz .k-pg{gap:9px} .skz .pnl{padding:16px 16px 14px} .skz .qcd{padding:16px 16px 12px} .skz .k-tl{height:54px} .skz .mic{width:56px;height:56px} .skz .dock{min-height:56px} .skz .rp{padding:13px;gap:8px} .skz .k-hd p{display:none} }

/* v4: umumiy sarlavha, past va keng ekranlar */
.skz .top{background:var(--wsur);box-shadow:0 1px 0 var(--wln);padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px}
.skz .k-pg{padding-top:14px}
.skz :focus-visible{outline:2px solid var(--wb);outline-offset:2px}
.skz .k-tl small,.skz .tlx,.skz .gbar small{font-size:12px}
.skz .k-bar,.skz .bart,.skz .spec{flex:none}
.skz .dock{margin-top:auto}
.skz .pnl{flex:0 1 auto}.skz .spec{margin-top:22px}
@media (min-width:700px) and (min-height:600px){ .skz .k-pg{max-width:680px;padding-top:24px} .skz .dock{margin-top:6px} .skz .hub{flex:none} .skz .ent{flex:none} }
@media (max-height:700px){ .skz .k-pg{padding-top:10px} .skz .pnl h2{font-size:23px;margin:3px 0 5px} .skz .pnl p{font-size:14.5px;line-height:1.45} .skz .spec{margin-top:12px;padding-top:0} .skz .k-bar{margin:10px 0 5px} .skz .pnl .k-btn{margin-top:10px} }
@media (max-height:560px){ .skz .sc{display:block;overflow-y:auto;-webkit-overflow-scrolling:touch} .skz .k-pg{flex:none;min-height:100%;max-width:680px} .skz .k-pg>*{flex-shrink:0} .skz .k-pg .grow,.skz .k-pg .qcd,.skz .k-pg .mid{flex:none;min-height:auto} .skz .dock{position:sticky;bottom:0;z-index:2;background:var(--bg,#F6F8FC);padding:6px 0 6px 6px} }
body.dark .skz .ent .ic.b,body.dark .skz .pnl .k-k{color:#A9C2FF}
@media (min-width:700px) and (min-height:600px){ .skz .k-pg>.hub{flex:none} .skz .k-pg>.hub>.ent{flex:none} }
@media (max-height:560px){ .skz .k-pg>.dock{position:static;background:none;padding:0 0 0 6px} }
@media (min-width:700px) and (min-height:900px){ .skz .k-pg{max-height:860px} }
@media (max-width:380px){ .skz .gbar div{padding:8px 5px 7px} .skz .gbar b{font-size:12px;letter-spacing:-.02em} }
`;
function css(){ const o=document.getElementById('skCss'); if(o&&o.dataset.v==='4') return; if(o) o.remove(); const s=document.createElement('style'); s.id='skCss'; s.dataset.v='4'; s.textContent=CSS; document.head.appendChild(s);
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
const S={el:null,D:null,A:null,P:null,PA:null,T3:null,TA3:null,T2:null,TA2:null,view:null};
async function open(o){ css(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='skz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdsk:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Speaking','Multilevel')+`<div class="sc"><div class="k-pg"><div class="k-empty">Yuklanmoqda…</div></div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  const J=u=>fetch(u).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); });
  try{ const [a,b,c,d,e,f,g,h]=await Promise.all([S.D||J(BASE+'p11.v1.json'),S.A||J(BASE+'p11.audio.v1.json'),S.P||J(BASE+'p12.v1.json'),S.PA||J(BASE+'p12.audio.v1.json').catch(()=>({})),
      S.T3||J(BASE+'p3.v1.json'),S.TA3||J(BASE+'p3.audio.v1.json').catch(()=>({})),S.T2||J(BASE+'p2.v1.json').catch(()=>null),S.TA2||J(BASE+'p2.audio.v1.json').catch(()=>({}))]);
    S.D=a; S.A=b; S.P=c; S.PA=d; S.T3=e; S.TA3=f; S.T2=g; S.TA2=h; }
  catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  if(S.el!==el) return; const g=o&&o.go, f={'1.1':hub11,'1.2':hub12,'2':hub2,'3':hub3,plan}[g]; if(f) f(()=>home(g==='plan'?undefined:g)); else home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ stopAudio(); if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); releaseMic(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub){ return `<div class="top"><button class="ib" data-back aria-label="Orqaga">${I.back}</button><div class="tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div></div>`; }
function page(title,sub,body,back){ kill(); const el=S.el; el.innerHTML=top(title,sub)+`<div class="sc"><div class="k-pg">${body}</div></div>`; $(el,'[data-back]').onclick=back; return el; }
function sheet(html,bind){ const s=document.createElement('div'); s.className='sht'; s.innerHTML=`<div class="k-bd"><div class="hdl"></div><div class="k-bx">${html}</div></div>`; S.el.appendChild(s);
  const cl=()=>{ stopAudio(); s.remove(); }; s.onclick=e=>{ if(e.target===s) cl(); }; if(bind) bind($(s,'.k-bx'),cl); return cl; }
function swipe(node,fn){ let x0=null,y0=0; node.addEventListener('touchstart',e=>{ x0=e.touches[0].clientX; y0=e.touches[0].clientY; },{passive:true});
  node.addEventListener('touchend',e=>{ if(x0==null) return; const dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0; x0=null; if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5) fn(dx<0?1:-1); },{passive:true}); }
const segH=(tabs,cur)=>`<div class="seg">${tabs.map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===cur}">${n}</button>`).join('')}</div>`;
const qOf=id=>S.D.qs.find(q=>q.id===id), topicName=id=>(S.D.topics.find(t=>t.id===id)||{}).t||id, pairOf=id=>S.P.pairs.find(p=>p.id===id);
function it11(q){ const A=(S.A||{})[q.id]; return {part:'1.1',id:q.id,q:q.q,sec:30,label:topicName(q.tp),qt:q.qt,m:q.m,k:q.k,n:q.n,A:A?{a:A.a,q:A.q,m:A.m,w:A.w}:null,src:q}; }
function it12(p,i){ const A=(S.PA||{})[p.id]; return {part:'1.2',id:p.id+':'+i,q:p.qs[i],sec:p.sec[i],label:p.topic,qt:i===0?'cmp':'opin',m:p.m[i],k:i===0?p.k:[],n:p.n[i],A:A?{a:A.a,q:A.q[i],m:A.m[i],w:A.w[i]}:null,pair:p,i}; }
function it3(x){ const A=(S.TA3||{})[x.id]; return {part:'3',id:'p3:'+x.id,q:x.t,sec:S.T3.sec[1],prep:S.T3.sec[0],label:'Munozara',qt:'arg',m:x.m,k:x.k,n:x.n,A:A?{a:A.a,q:A.q,m:A.m,w:A.w}:null,topic:x}; }
function it2(x){ const A=(S.TA2||{})[x.id]; return {part:'2',id:'p2:'+x.id,q:x.qs.join(' '),qs:x.qs,sec:S.T2.sec[1],prep:S.T2.sec[0],label:x.topic,qt:'long',m:x.m,k:x.k||[],n:x.n,A:A?{a:A.a,q:A.q,m:A.m,w:A.w}:null,ph:x}; }
function itemOf(id){ if(id.startsWith('p3:')){ const x=S.T3&&S.T3.topics.find(y=>y.id===id.slice(3)); return x?it3(x):null; }
  if(id.startsWith('p2:')){ const x=S.T2&&S.T2.pics.find(y=>y.id===id.slice(3)); return x?it2(x):null; }
  if(id.includes(':')){ const [p,i]=id.split(':'); const P=pairOf(p); return P?it12(P,+i):null; } const q=qOf(id); return q?it11(q):null; }

/* =====================================================================
   BOSH SAHIFA — imtihonning o'zi navigatsiya: 4 qism vaqtiga mos chiziq
   ===================================================================== */
const SHORT={a:'Javob',r:'Sabab',e:'Misol',w:'Yakun',o:'Umumiy',x:'A rasm',y:'B rasm',c:'Farq',i:'Kirish',f:'Tarafdor',g:'Qarshi',z:'Xulosa','1':'1-savol','2':'2-savol','3':'3-savol'};
const PARTS=[
 {id:'1.1',min:1.5,name:'Shaxsiy savollar',tm:'90 s',txt:"Imtihonchi siz haqingizda 3 ta qisqa savol beradi. Tayyorlanish vaqti yo'q — darhol javob berasiz.",spec:[['3','savol'],['30 s','har biriga'],['0 s','tayyorlanish']]},
 {id:'1.2',min:1.75,name:'Ikki rasm',tm:'105 s',txt:"Ikki rasmni tasvirlab, taqqoslaysiz, keyin shu mavzuda ikki savolga fikringizni aytasiz.",spec:[['45 s','taqqoslash'],['2 × 30 s','fikr savoli'],['20','juft rasm']]},
 {id:'2',min:3,name:'Rasm va 3 savol',tm:'3 daq',txt:"Bitta rasm va uchta savol. 1 daqiqa tayyorlanib, 2 daqiqa uzluksiz gapirasiz.",spec:[['1 daq','tayyorlanish'],['2 daq','gapirish'],['3','savol']]},
 {id:'3',min:3,name:'Munozara',tm:'3 daq',txt:"Mavzu bo'yicha tarafdor va qarshi dalillar beriladi. Ikkala tomonni muhokama qilib, xulosa qilasiz.",spec:[['1 daq','tayyorlanish'],['2 daq','gapirish'],['2','tomon']]}];
function home(sel){ const st=store(), H=st.hist||[], qd=st.qd||{}; sel=sel||st.sel||'1.1';
  const prog=id=>id==='1.1'?[S.D.qs.filter(q=>qd[q.id]).length,S.D.qs.length,'savol']:id==='1.2'?[S.P.pairs.filter(p=>qd[p.id+':0']).length,S.P.pairs.length,'juftlik']
    :id==='3'?[S.T3.topics.filter(x=>qd['p3:'+x.id]).length,S.T3.topics.length,'mavzu']:id==='2'&&S.T2?[S.T2.pics.filter(x=>qd['p2:'+x.id]).length,S.T2.pics.length,'rasm']:null;
  const el=page('Speaking','Multilevel',`
   <button class="pln" id="hPl"><span class="pln-r" style="--p:${planPct()}"><b>${planDone()}/${PLAN.length}</b></span><span class="pln-t"><b>Imtihonga tayyorgarlik</b><small>Bir kechalik reja · ~95 daqiqa</small></span>${I.next}</button>
   <div class="k-tl">${PARTS.map(p=>`<button data-p="${p.id}" aria-pressed="${p.id===sel}" style="flex:${p.min}"><b>${p.id}</b><small>${p.tm}</small></button>`).join('')}</div>
   <div class="tlx"><span>0</span><span>~9 daq</span></div>
   <div class="k-card pnl" id="hPn"></div>
   <div class="dock"><button class="mic" id="hEx" aria-label="To'liq Part 1">${I.mic}</button><div class="k-dl"><b>To'liq imtihon</b><small>${S.T2?'4 qism · ~14 daqiqa':'1.1, 1.2 va 3 · ~10 daqiqa'}</small></div>${H.length?`<button class="lnk" id="hHi">Natijalar</button>`:''}</div>`,()=>close());
  const draw=id=>{ const p=PARTS.find(x=>x.id===id), pr=prog(id);
    $(el,'#hPn').innerHTML=`<div class="k-k">Part ${p.id}</div><h2>${esc(p.name)}</h2><p>${esc(p.txt)}</p>
     <div class="spec">${p.spec.map(([b,s])=>`<div><b>${esc(b)}</b><small>${esc(s)}</small></div>`).join('')}</div>
     ${pr?`<div class="k-bar"><i style="width:${Math.round(pr[0]/pr[1]*100)}%"></i></div><div class="bart">${pr[0]} / ${pr[1]} ${pr[2]} mashq qilingan</div><button class="k-btn k-pri" id="hGo">Mashq qilish ${I.next}</button>`
       :`<button class="k-btn k-gh" disabled>Rasmlar yuklanmoqda</button>`}`;
    const g=$(el,'#hGo'); if(g) g.onclick=()=>{ const b=()=>home(id); if(id==='1.1') hub11(b); else if(id==='1.2') hub12(b); else if(id==='2') hub2(b); else hub3(b); }; };
  $$(el,'.k-tl button').forEach(b=>b.onclick=()=>{ $$(el,'.k-tl button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); const d=store(); d.sel=b.dataset.p; save(d); draw(b.dataset.p); });
  draw(sel); $(el,'#hPl').onclick=()=>plan(()=>home(sel)); $(el,'#hEx').onclick=()=>examFull(()=>home(sel)); const hh=$(el,'#hHi'); if(hh) hh.onclick=()=>history_(()=>home(sel)); }

/* =====================================================================
   IMTIHON OLDI REJA — bir kecha: qoliplar → soya → har qism → to'liq sinov → eslatma
   ===================================================================== */
const PLAN=[
 ['tpl','Javob qoliplarini yodlang',"Har qism uchun bitta tayyor tuzilma — imtihonda o'ylab o'tirmaysiz",10],
 ['sh','Soya mashqi',"Namunani tinglab, xuddi shunday takrorlang — ravonlik va talaffuz",10],
 ['p11','Part 1.1 · 3 savol',"Qolip bilan 30 soniyani to'liq to'ldiring",8],
 ['p12','Part 1.2 · ikki rasm',"«whereas» bilan taqqoslash, keyin 2 fikr",8],
 ['p2','Part 2 · rasm va 3 savol',"1 daqiqa reja, 2 daqiqa hikoya",10],
 ['p3','Part 3 · munozara',"2 tarafdor, 2 qarshi, xulosa",10],
 ['full',"To'liq sinov imtihoni","Hammasi ketma-ket, AI bahosi bilan",25],
 ['tips','Ertangi kun uchun eslatma',"Imtihon xonasida nimalarga e'tibor berish",5]];
const planDone=()=>{ const d=store().plan||{}; return PLAN.filter(x=>d[x[0]]).length; };
const planPct=()=>Math.round(planDone()/PLAN.length*100);
function markPlan(k){ const d=store(); d.plan=d.plan||{}; if(!d.plan[k]){ d.plan[k]=1; xp(5); } save(d); }
function plan(back){ const d=store().plan||{}, me=()=>plan(back), nxt=PLAN.findIndex(x=>!d[x[0]]);
  const el=page('Imtihonga tayyorgarlik','Speaking',`<div class="tml">${PLAN.map(([k,t,s,m],i)=>`<button class="tm${d[k]?' dn':''}${i===nxt?' nx':''}" data-k="${k}"><span class="tm-d">${d[k]?I.ok:i+1}</span><span class="tm-t"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="tm-m">${m}′</span></button>`).join('')}</div>
   ${nxt>=0?`<button class="k-btn k-pri" id="plGo" style="flex:none">${nxt===0?'Boshlash':'Davom etish'}: ${esc(PLAN[nxt][1])} ${I.next}</button>`:`<div class="pl-ok">Reja bajarildi. Endi dam oling va yaxshi uxlang.</div>`}`,back);
  const run=k=>{ const bk=me, dn=()=>markPlan(k);
    if(k==='tpl') return templates(bk,0);
    if(k==='sh') return shadow(bk);
    if(k==='tips') return tips(bk);
    const o={title:PLAN.find(x=>x[0]===k)[1],done:dn};
    if(k==='p11') return examRun(pick11(3),bk,Object.assign(o,{again:()=>run(k)}));
    if(k==='p12') return examRun(pick12(),bk,Object.assign(o,{again:()=>run(k)}));
    if(k==='p2'){ const x=pick2(); return x?examRun([x],bk,Object.assign(o,{again:()=>run(k)})):toast("Part 2 rasmlari yuklanmadi."); }
    if(k==='p3') return examRun([pick3()],bk,Object.assign(o,{again:()=>run(k)}));
    if(k==='full') return examRun(pick11(3).concat(pick12(),[pick2(),pick3()].filter(Boolean)),bk,Object.assign(o,{title:"To'liq sinov imtihoni",again:()=>run(k)})); };
  $$(el,'.tm').forEach(b=>b.onclick=()=>run(b.dataset.k)); const g=$(el,'#plGo'); if(g) g.onclick=()=>run(PLAN[nxt][0]); }

/* Qoliplar: [qism, sarlavha, qolip (… = o'zingiz to'ldirasiz), misol, izoh] */
const TPL=[
 ['Part 1.1','30 soniya · har savolga',
  "Well, [to'g'ridan-to'g'ri javob]. Mainly because [sabab]. For example, [qachon/qayerda — aniq misol]. So [yakun gapi].",
  "Well, I usually spend my weekends with my family. Mainly because it's the only time we're all at home. For example, last Sunday we cooked plov together and watched a film. So weekends are really special for me.",
  "Javob 4 gap bo'lsa, 30 soniya to'ladi. Savol o'tgan zamonda bo'lsa — javob ham o'tgan zamonda."],
 ['Part 1.2','4-savol · 45 soniya',
  "Both pictures show [umumiy mavzu]. In the first picture, [kim] is [-ing]… In the second one, [kim] is [-ing]… The main difference is that [A], whereas [B]. Personally, I'd rather [tanlov], because [sabab].",
  "Both pictures show people having lunch. In the first picture, a family is sitting around a table and chatting. In the second one, a man is eating alone at his desk. The main difference is that lunch is social for the family, whereas for the man it's just a quick break. Personally, I'd rather eat with my family.",
  "«whereas» so'zini albatta ayting — bu taqqoslash bali. 5–6-savollarga Part 1.1 qolipi."],
 ['Part 2','2 daqiqa · 3 savol bitta javobda',
  "I'd like to talk about the time when [voqea]. It happened about [qachon] in [qayerda]. At first, I was [his], but then [nima bo'ldi]. … As for how it affected me, since then I've [o'zgarish]. It taught me that [saboq]. … In general, I think people [umumiy fikr]. The biggest factor is [1-omil], but [2-omil] also matters. So overall, [yakun].",
  "I'd like to talk about the time when I gave a presentation at school. … Since then, I've become much more confident. It taught me that preparation beats nervousness. … In general, I think schools should give students more chances to speak. The biggest factor is practice, but kind feedback also matters.",
  "Rasmni tasvirlamang. Uchta savolga ketma-ket o'ting: «As for …» va «In general, …» o'tish so'zlari."],
 ['Part 3','2 daqiqa · munozara',
  "This is quite a controversial issue, so I'd like to look at both sides. To begin with, supporters argue that [FOR 1], because [sabab]. For example, [misol]. Moreover, [FOR 2]… On the other hand, opponents point out that [AGAINST 1]… What's more, [AGAINST 2]… Having considered both sides, I believe [pozitsiya], because [sabab].",
  "… To begin with, supporters argue that phones distract students, because they keep checking notifications. … On the other hand, opponents point out that parents need to contact their children. … Having considered both sides, I believe phones should stay in bags during lessons.",
  "Har ro'yxatdan 2 tadan band — jami 4 dalil + xulosa. Bandni o'qib qo'ymang: sabab va misol qo'shing."],
 ['Qutqaruvchi iboralar','Qotib qolganda',
  "That's an interesting question — I've never really thought about it, but I'd say … · Let me think for a second … · What I mean is … · I'm not sure of the exact word, but it's a kind of … · Sorry, could you repeat the question, please?",
  "Hmm, I'm not sure of the exact word, but it's a kind of machine that cleans the air in a room.",
  "Jim turishdan ko'ra shu iboralardan birini ayting — ravonlik bali saqlanadi. So'zni bilmasangiz, uni tushuntirib bering."]];
function templates(back,i){ i=i||0; const x=TPL[i];
  const fr=esc(x[2]).replace(/\[([^\]]+)\]/g,'<span class="sl2">$1</span>').replace(/ · /g,'<br>');
  const el=page('Javob qoliplari','Imtihonga tayyorgarlik',`<div class="k-card pgr"><div class="k-k">${i+1} / ${TPL.length} · ${esc(x[1])}</div><h3>${esc(x[0])}</h3>
    <div class="k-bx"><div class="tpl">${fr}</div><div class="k-lab">Misol</div><div class="tpx">${esc(x[3])}</div><p class="tpn">${esc(x[4])}</p></div></div>
   <div class="pnav"><button class="ar rb" data-n="-1" ${i?'':'disabled'} aria-label="Oldingi">${I.back}</button><div class="dots">${TPL.map((y,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><button class="ar rb" data-n="1" aria-label="Keyingi">${I.next}</button></div>`,back);
  const go=n=>{ const j=i+n; if(j>=TPL.length){ markPlan('tpl'); return back(); } if(j>=0) templates(back,j); };
  $$(el,'[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n)); swipe($(el,'.pgr'),go); }

/* Soya mashqi: namuna gapini tinglash → darhol takrorlash (yozib olinadi) → solishtirish */
function shadowPool(){ const L=[]; const add=it=>{ if(!it||!it.A) return; let c=0; it.m.forEach(([r,s],si)=>{ if(si) c++; const a=c, b=c+s.length; c=b;
    const W=it.A.w.filter(w=>w[0]>=a&&w[0]<b); if(W.length<5||W.length>34) return; L.push({it,text:s,r,t0:Math.max(0,W[0][2]-.05),t1:W[W.length-1][3]+.15,W,off:a}); }); };
  shuffle(S.D.qs).slice(0,4).forEach(q=>add(it11(q))); add(pick12()[0]); const p2=pick2(); add(p2); add(pick3());
  const by={}; L.forEach(x=>{ (by[x.it.part]=by[x.it.part]||[]).push(x); });
  return shuffle(Object.values(by).flatMap(g=>shuffle(g).slice(0,2))).slice(0,8); }
function shadow(back){ const L=shadowPool(); let i=0, mine=null, aud=null, busy=false;
  const el=page('Soya mashqi','Imtihonga tayyorgarlik',`<div class="dpr"><i></i></div><div class="k-card shd" id="sC"></div>
   <div class="dock"><button class="mic" id="sM" aria-label="Tinglash va takrorlash">${I.mic}</button><div class="k-dl"><b id="sL">Tinglang, keyin takrorlang</b><small id="sS">Gap o'qiladi, signaldan keyin xuddi shunday ayting</small></div><button class="lnk" id="sN">Keyingi</button></div>`,back);
  S.view={destroy(){ busy=false; if(aud) aud.pause(); if(mine) URL.revokeObjectURL(mine); }};
  const C=$(el,'#sC');
  const draw=()=>{ stopAudio(); if(aud) aud.pause(); if(mine){ URL.revokeObjectURL(mine); mine=null; }
    if(i>=L.length){ markPlan('sh'); C.innerHTML=`<div class="dend"><b>${L.length}</b><p>gap takrorlandi. Ertalab imtihondan oldin yana 5 daqiqa shunday qiling — og'iz «isiydi».</p></div>`; $(el,'#sM').disabled=true; $(el,'#sN').textContent='Tayyor'; $(el,'#sN').onclick=back; return; }
    $(el,'.dpr i').style.width=(i/L.length*100)+'%'; const x=L[i];
    C.innerHTML=`<div class="k-k">${i+1} / ${L.length} · Part ${esc(x.it.part)} · ${esc(SHORT[x.r]||'')}</div><p class="shx">${x.text.split(/(\s+)/).map((w,j,a)=>{ const s=x.off+a.slice(0,j).join('').length; return w.trim()?`<span class="wd" data-c="${s}">${esc(w)}</span>`:w; }).join('')}</p>
     <div class="sh-r"><button class="k-pl" id="sP">${I.play} Namuna</button><button class="k-pl" id="sY" ${mine?'':'disabled'}>${I.play} Meniki</button></div>
     <p class="tpn">Urg'u, pauza va tezlikni ham ko'chiring. Matnga qaramasdan aytishga harakat qiling.</p>`;
    $(el,'#sL').textContent='Tinglang, keyin takrorlang'; $(el,'#sS').textContent="Gap o'qiladi, signaldan keyin xuddi shunday ayting";
    $(C,'#sP').onclick=()=>playSeg(x); };
  const playSeg=(x,end)=>{ const W=$$(C,'.shx .wd'), Cc=W.map(w=>+w.dataset.c);
    playRange(x.it.A.a,x.t0,x.t1,{tick:t=>{ let k=-1; for(let j=0;j<x.W.length;j++){ if(x.W[j][2]<=t) k=j; else break; } const y=x.W[k]; W.forEach((w,j)=>w.classList.toggle('now',!!y&&Cc[j]<y[1]&&Cc[j]+w.textContent.length>y[0])); },end:()=>{ W.forEach(w=>w.classList.remove('now')); if(end) end(); }}); };
  $(el,'#sM').onclick=async()=>{ if(busy) return; busy=true; const x=L[i]; let st;
    try{ st=await micStream(); }catch(e){ busy=false; toast("Mikrofonga ruxsat bering."); return; }
    $(el,'#sL').textContent='Tinglang…'; $(el,'#sS').textContent=''; await new Promise(r=>playSeg(x,r)); if(!busy) return;
    await chime(); if(!busy) return; const sec=Math.min(14,(x.t1-x.t0)*1.25+1.2);
    $(el,'#sM').classList.add('rec'); $(el,'#sL').textContent='Endi siz ayting'; 
    const r=await record(st,window.__skSec?Math.min(window.__skSec,sec):sec,{tick:s=>{ $(el,'#sS').textContent=Math.max(0,Math.ceil(sec-s))+' s'; }});
    $(el,'#sM').classList.remove('rec'); busy=false; if(!S.el) return;
    mine=URL.createObjectURL(r.blob); $(el,'#sL').textContent=r.voiced>=(x.t1-x.t0)*.55?'Yaxshi — endi solishtiring':"Ovoz kam eshitildi — qaytadan urinib ko'ring"; $(el,'#sS').textContent='«Meniki» va «Namuna» ni ketma-ket tinglang';
    const y=$(C,'#sY'); y.disabled=false; y.onclick=()=>{ stopAudio(); if(aud) aud.pause(); aud=new Audio(mine); aud.play().catch(()=>{}); }; };
  $(el,'#sN').onclick=()=>{ i++; draw(); }; draw(); }

/* Imtihon kuni eslatmalari */
const TIPS=[
 ["Vaqtni to'liq to'ldiring","Javobni erta tugatmang. Vaqt qolsa — yana bitta misol yoki «So overall, …» bilan yakun qo'shing. Erta jim qolish ravonlik balini tushiradi."],
 ["Qolip bor, yodlangan matn yo'q","Qoliplarni ishlating, lekin tayyor matnni so'zma-so'z aytmang — imtihonchi buni sezadi va baho tushadi. Har safar o'z misolingizni qo'shing."],
 ["Qotib qolsangiz","«Let me think for a second…» deng va davom eting. So'zni bilmasangiz — tushuntiring: «it's a kind of…». Xatoni bir marta tez tuzatish mumkin, lekin to'xtab qolmang."],
 ["Zamonlarni aralashtiring","Bir javobda o'tgan zamon (last year I went…), Present Perfect (since then I've…) va kelajak (I'd like to…) — grammatika bali uchun eng tez yo'l."],
 ["Har qismning «kaliti»","1.2 — «whereas». Part 2 — uchala savol, rasm tasviri emas. Part 3 — 2+2 band va xulosa. Shularni unutmasangiz, tuzilma bali joyida."],
 ["Ovoz va tezlik","Biroz sekinroq va baland gapiring. Mikrofonga yaqin, aniq talaffuz bilan. Shoshilish ko'proq xato beradi."],
 ["Ertalab","Yaxshi uxlang. Imtihondan oldin 5–10 daqiqa ovoz chiqarib inglizcha gapiring yoki namuna o'qing — birinchi savolga «isingan» holda kirasiz."]];
function tips(back){ let i=0;
  const draw=()=>{ const x=TIPS[i]; const el=page('Ertangi kun','Imtihonga tayyorgarlik',`<div class="k-card pgr"><div class="k-k">${i+1} / ${TIPS.length}</div><h3>${esc(x[0])}</h3><div class="k-bx"><p class="tpb">${esc(x[1])}</p></div></div>
     <div class="pnav"><button class="ar rb" data-n="-1" ${i?'':'disabled'} aria-label="Oldingi">${I.back}</button><div class="dots">${TIPS.map((y,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><button class="ar rb" data-n="1" aria-label="Keyingi">${I.next}</button></div>`,back);
    const go=n=>{ const j=i+n; if(j>=TIPS.length){ markPlan('tips'); return back(); } if(j>=0){ i=j; draw(); } };
    $$(el,'[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n)); swipe($(el,'.pgr'),go); };
  draw(); }

/* =====================================================================
   PART 1.1
   ===================================================================== */
function hub11(back,tab,pos){ tab=tab||'q'; const me=t=>hub11(back,t);
  const el=page('Part 1.1','Speaking',segH([['q','Savollar'],['u','Usul'],['d','Mashq']],tab)+`<div id="hB" class="grow" style="display:flex;flex-direction:column;gap:12px"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>me(b.dataset.tab)); const B=$(el,'#hB');
  if(tab==='q') questions11(B,()=>hub11(back,'q'),pos);
  else if(tab==='u') pager(B,pages11(),'method',()=>hub11(back,'u'));
  else drillGrid(B,[['build','Javobni qurish',"Namunaning 4 qismini to'g'ri tartibga qo'ying"],['ext','Kengaytiring',"Qisqa javobga eng yaxshi davomni tanlang"],['tense','Zamon',"Savolga mos zamonda boshlang"]],()=>hub11(back,'d'),1); }
function questions11(B,back,pos){ const D=S.D, st=store(); let ti=pos?pos[0]:(st.p11||[0,0])[0], qi=pos?pos[1]:(st.p11||[0,0])[1], open=false;
  B.innerHTML=`<div class="k-sw"><button class="ar" data-d="-1" aria-label="Oldingi mavzu">${I.back}</button><div class="k-nm"><b id="tN"></b><small id="tC"></small></div><button class="ar" data-d="1" aria-label="Keyingi mavzu">${I.next}</button></div>
   <div class="k-card qcd" id="qC"></div>
   <div class="dock"><button class="mic" id="qM" aria-label="Javob berish">${I.mic}</button><div class="k-dl"><b>Javob bering</b><small>30 soniya · yozib olinadi</small></div><button class="lnk" id="qE">3 savollik imtihon</button></div>`;
  const C=$(B,'#qC');
  const draw=()=>{ stopAudio(); const T=D.topics[ti], Q=D.qs.filter(q=>q.tp===T.id), it=it11(Q[qi]), qd=store().qd||{};
    const d=store(); d.p11=[ti,qi]; save(d);
    $(B,'#tN').textContent=T.t; $(B,'#tC').textContent=`mavzu ${ti+1} / ${D.topics.length}`;
    C.innerHTML=`<p class="qtx">${esc(it.q)}</p><div class="meta">${esc(D.qt[it.qt][0])}${qd[it.id]?` · ${qd[it.id]} marta`:''}</div>
     <div class="mid">${open?modelHTML(it):guide11(it)}</div>
     <div class="ft"><button class="rb" data-pq aria-label="Savolni tinglash">${I.play}</button><div class="dots">${Q.map((q,j)=>`<i class="${j===qi?'on':qd[q.id]?'dn':''}"></i>`).join('')}</div><button class="k-tg" id="qT" aria-pressed="${open}">Namuna</button></div>`;
    bindPlayQ($(C,'[data-pq]'),it); if(open) bindModel(C,it);
    $(C,'#qT').onclick=()=>{ open=!open; draw(); };
    $(B,'#qM').onclick=()=>examRun([it],back,{single:1});
    $(B,'#qE').onclick=()=>examRun(shuffle(Q).slice(0,3).map(it11),back,{title:'Part 1.1 · Imtihon',again:()=>examStart(back)}); };
  $$(B,'.k-sw .ar').forEach(b=>b.onclick=()=>{ ti=(ti+ +b.dataset.d+D.topics.length)%D.topics.length; qi=0; open=false; draw(); });
  swipe(C,d=>{ qi+=d; if(qi>4){ qi=0; ti=(ti+1)%D.topics.length; } if(qi<0){ ti=(ti-1+D.topics.length)%D.topics.length; qi=4; } open=false; draw(); });
  draw(); }
function guide11(it){ const R=S.D.roles; return `<div class="guide"><div class="gbar">${['a','r','e','w'].map((r,j)=>`<div class="${ROLEC[r]}" style="flex:${[1,2,2,1][j]}"><b>${SHORT[r]}</b><small>${['5 s','10 s','10 s','5 s'][j]}</small></div>`).join('')}</div><p>${esc(S.D.qt[it.qt][1])}</p></div>`; }
function modelHTML(it){ let c=0;
  const txt=it.m.map(([r,t],si)=>{ if(si) c++; return `<span class="sg ${ROLEC[r]}">${t.split(/(\s+)/).map(p=>{ const s=c; c+=p.length; return p.trim()?`<span class="wd" data-c="${s}">${esc(p)}</span>`:p; }).join('')}</span>`; }).join(' ');
  return `<div style="display:flex;gap:10px;align-items:flex-start"><button class="rb" data-pm aria-label="Namunani tinglash" ${it.A?'':'disabled'}>${I.play}</button><div class="mtext">${txt}</div></div>${(it.k||[]).length?`<div class="keys">Iboralar: ${it.k.map(k=>`<b>${esc(k)}</b>`).join(' · ')}</div>`:''}`; }
function bindPlayQ(b,it){ if(!b) return; b.onclick=()=>{ if(b.classList.contains('on')){ stopAudio(); b.classList.remove('on'); b.innerHTML=I.play; return; } if(!it.A) return toast("Ovoz hali tayyor emas.");
  b.classList.add('on'); b.innerHTML=I.pause; playRange(it.A.a,it.A.q[0],it.A.q[1],{end:()=>{ b.classList.remove('on'); b.innerHTML=I.play; }}); }; }
function bindModel(root,it){ const A=it.A, b=$(root,'[data-pm]'); if(!b||!A) return; const W=$$(root,'.mtext .wd'), C=W.map(w=>+w.dataset.c);
  const off=()=>{ b.classList.remove('on'); b.innerHTML=I.play; W.forEach(w=>w.classList.remove('now')); };
  b.onclick=()=>{ if(b.classList.contains('on')){ stopAudio(); off(); return; } b.classList.add('on'); b.innerHTML=I.pause; let cur=-1;
    playRange(A.a,A.m[0],A.m[1],{tick:t=>{ let k=-1; for(let i=0;i<A.w.length;i++){ if(A.w[i][2]<=t) k=i; else break; } if(k!==cur){ cur=k; const x=A.w[k]; W.forEach((w,j)=>w.classList.toggle('now',!!x&&C[j]<x[1]&&C[j]+w.textContent.length>x[0])); } },end:off}); }; }

/* Usul sahifalari: [sarlavha, html, quiz?] */
function pages11(){ const D=S.D, R=D.roles;
  return [
   ['30 soniyalik qolip',`<p>30 soniya — 3–4 gap, taxminan 55–75 so'z. Har javob bir xil to'rt qismdan quriladi:</p><div class="gbar" style="margin-bottom:14px">${['a','r','e','w'].map((r,j)=>`<div class="${ROLEC[r]}" style="flex:${[1,2,2,1][j]}"><b>${SHORT[r]}</b><small>${['5 s','10 s','10 s','5 s'][j]}</small></div>`).join('')}</div>
     <div class="rl">${['a','r','e','w'].map(r=>`<div><i class="${ROLEC[r]}">${esc(R[r][0])}</i><span>${esc(R[r][1])}</span></div>`).join('')}</div>`],
   ['Savol turi zamonni aytadi',`<div class="tp2">${Object.values(D.qt).map(([t,g,ex])=>`<div><b>${esc(t)}</b><span>${esc(ex)}</span><small>${esc(g)}</small></div>`).join('')}</div>`],
   ["O'ylash uchun vaqt yutish",`<p>Bu iboralar 1–2 soniya beradi. Har javobda bittadan ortiq ishlatmang.</p><div class="phl"><span>${D.fill.map(esc).join('<br>')}</span></div>`]
  ].concat(D.method.map(m=>[m[0],`<p>${esc(m[1])}</p>`,m[2]])); }
function pages12(){ const P=S.P, R=P.roles;
  return [
   ['45 soniyalik taqqoslash',`<p>4-savol: taxminan 85–100 so'z. Avval umumiy gap, keyin har rasm, so'ng eng muhimi — farq.</p><div class="gbar" style="margin-bottom:14px">${['o','x','y','c','w'].map((r,j)=>`<div class="${ROLEC[r]}" style="flex:${[1,2.2,2,2.2,1.2][j]}"><b>${SHORT[r]}</b><small>${['5 s','12 s','10 s','12 s','6 s'][j]}</small></div>`).join('')}</div>
     <div class="rl">${['o','x','y','c','w'].map(r=>`<div><i class="${ROLEC[r]}">${esc(R[r][0])}</i><span>${esc(R[r][1])}</span></div>`).join('')}</div><p style="margin-top:12px">5–6-savollar (30 s) — Part 1.1 qolipi: javob, sabab, misol, yakun.</p>`],
   ['Kerakli iboralar',`<div class="phl">${P.phr.map(([t,L])=>`<div><b>${esc(t)}</b><span>${L.map(esc).join(' · ')}</span></div>`).join('')}</div>`]
  ].concat(P.method.map(m=>[m[0],`<p>${esc(m[1])}</p>`,m[2]])); }
function pager(B,PG,key,again,i){ i=i||0; const p=PG[i], dn=store()[key+'P']||[];
  B.innerHTML=`<div class="k-card pgr"><div class="k-k">${i+1} / ${PG.length}</div><h3>${esc(p[0])}</h3><div class="k-bx">${p[1]}${p[2]?`<div class="qq">${esc(p[2][0])}</div><div class="k-opts">${shuffle(p[2][1].map((x,j)=>j)).map(j=>`<button class="k-opt" data-j="${j}">${esc(p[2][1][j])}</button>`).join('')}</div><div id="mF"></div>`:''}</div></div>
   <div class="pnav"><button class="ar rb" data-n="-1" ${i?'':'disabled'} aria-label="Oldingi">${I.back}</button><div class="dots">${PG.map((x,j)=>`<i class="${j===i?'on':dn[j]?'dn':''}"></i>`).join('')}</div><button class="ar rb" data-n="1" ${i<PG.length-1?'':'disabled'} aria-label="Keyingi">${I.next}</button></div>`;
  const go=n=>{ const j=i+n; if(j>=0&&j<PG.length) pager(B,PG,key,again,j); };
  $$(B,'[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n)); swipe($(B,'.pgr'),go);
  if(!p[2]){ const d=store(); d[key+'P']=d[key+'P']||[]; d[key+'P'][i]=1; save(d); return; }
  $$(B,'.k-opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===p[2][2]; $$(B,'.k-opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===p[2][2]) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
    if(ok){ const d=store(); d[key+'P']=d[key+'P']||[]; if(!d[key+'P'][i]) xp(2); d[key+'P'][i]=1; save(d); }
    $(B,'#mF').innerHTML=`<div class="k-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${esc(p[2][3])}</div>`;
    const bx=$(B,'.pgr .k-bx'); bx.scrollTop=bx.scrollHeight; }); }

/* =====================================================================
   PART 1.2
   ===================================================================== */
function hub12(back,tab,pi){ tab=tab||'p'; const me=t=>hub12(back,t);
  const el=page('Part 1.2','Speaking',segH([['p','Rasmlar'],['u','Usul'],['d','Mashq']],tab)+`<div id="hB" class="grow" style="display:flex;flex-direction:column;gap:12px"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>me(b.dataset.tab)); const B=$(el,'#hB');
  if(tab==='p') pairs12(B,back,pi);
  else if(tab==='u') pager(B,pages12(),'m12',()=>hub12(back,'u'));
  else drillGrid(B,[['conn',"Taqqoslash so'zlari","whereas, while, both, unlike"],['tense12',"Rasmda nima bo'lyapti","Present Continuous bilan tasvir"],['spec','Taxmin qiling',"seems, looks, probably, might"],['build12','Taqqoslashni qurish',"5 qismni tartiblang"]],()=>hub12(back,'d')); }
function picsHTML(p){ return `<div class="pics">${p.pics.map((x,j)=>`<button class="pic" data-pic="${j}" aria-label="Rasmni kattalashtirish"><img src="${esc(x.url)}" alt="${esc(x.desc)}" decoding="async"><span>${j?'B':'A'}</span></button>`).join('')}</div>`; }
function bindPics(root,p){ $$(root,'[data-pic]').forEach(b=>b.onclick=()=>viewer(p,+b.dataset.pic)); }
function viewer(p,j){ const v=document.createElement('div'); v.className='skv'; v.innerHTML=`<img src="${esc(p.pics[j].url)}" alt="${esc(p.pics[j].desc)}"><div class="cap">${j?'B':'A'} · ${esc(p.pics[j].desc)}</div><button class="k-x" aria-label="Yopish">${SV('<path d="M6 6l12 12M18 6L6 18"/>',22)}</button>`;
  S.el.appendChild(v); v.onclick=()=>v.remove(); }
function pairs12(B,back,pi){ const P=S.P; let i=pi!=null?pi:(store().p12||0);
  B.innerHTML=`<div class="k-sw"><button class="ar" data-d="-1" aria-label="Oldingi">${I.back}</button><div class="k-nm"><b id="pN"></b><small id="pC"></small></div><button class="ar" data-d="1" aria-label="Keyingi">${I.next}</button></div>
   <div id="pP"></div><div class="ql" id="pQ"></div>
   <div class="dock"><button class="mic" id="pM" aria-label="Imtihon">${I.mic}</button><div class="k-dl"><b>Shu rasmlar bilan imtihon</b><small>3 savol · 45 / 30 / 30 s</small></div><button class="lnk" id="pV">So'zlar</button></div>`;
  const draw=()=>{ stopAudio(); const p=P.pairs[i], qd=store().qd||{}; const d=store(); d.p12=i; save(d);
    $(B,'#pN').textContent=p.topic; $(B,'#pC').textContent=`${i+1} / ${P.pairs.length}`;
    $(B,'#pP').innerHTML=picsHTML(p); bindPics(B,p);
    $(B,'#pQ').innerHTML=[0,1,2].map(j=>{ const it=it12(p,j); return `<button class="qr" data-q="${j}"><span class="nn">${j+4}</span><span class="k-t">${esc(it.q)}<small>${j?'Fikr':'Tasvirlash va taqqoslash'} · ${it.sec} s${qd[it.id]?` · ${qd[it.id]} marta`:''}</small></span><span class="k-ch">${I.next}</span></button>`; }).join('');
    $$(B,'.qr').forEach(b=>b.onclick=()=>qSheet(it12(p,+b.dataset.q),()=>hub12(back,'p',i)));
    $(B,'#pM').onclick=()=>examRun([0,1,2].map(j=>it12(p,j)),()=>hub12(back,'p',i),{title:'Part 1.2 · Imtihon'});
    $(B,'#pV').onclick=()=>sheet(`<h3>Rasmdagi so'zlar</h3><div class="voc" style="margin-top:10px">${p.v.map(([e,u])=>`<span><b>${esc(e)}</b>${esc(u)}</span>`).join('')}</div>`); };
  $$(B,'.k-sw .ar').forEach(b=>b.onclick=()=>{ i=(i+ +b.dataset.d+P.pairs.length)%P.pairs.length; draw(); });
  swipe($(B,'#pP'),d=>{ i=(i+d+P.pairs.length)%P.pairs.length; draw(); });
  draw(); }
function qSheet(it,back){ sheet(`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">${it.i+4}-savol · ${it.sec} s</div><h3>${esc(it.q)}</h3>
   <div class="k-row"><button class="rb" data-pq aria-label="Savolni tinglash">${I.play}</button><span style="flex:1;font-size:13px;color:var(--w5)">Savolni tinglang</span><button class="k-btn k-pri" data-pr style="min-height:44px">${I.mic} Javob berish</button></div>
   <div class="k-lab">Namuna · ${it.n} so'z</div>${modelHTML(it)}`,(bx,cl)=>{ bindPlayQ($(bx,'[data-pq]'),it); bindModel(bx,it); $(bx,'[data-pr]').onclick=()=>{ cl(); examRun([it],back,{single:1}); }; }); }

/* =====================================================================
   MASHQ PLITKALARI
   ===================================================================== */
function drillGrid(B,L,back,one){ const b=store().best||{};
  B.innerHTML=`<div class="k-dg${one?' one':''}">${L.map(([k,t,s])=>`<button class="k-card k-dt" data-d="${k}"><b>${esc(t)}</b><small>${esc(s)}</small><span class="s2">${b[k]?`Oxirgi: ${b[k]}`:'Boshlash'}</span></button>`).join('')}</div>`;
  $$(B,'[data-d]').forEach(x=>x.onclick=()=>drill(x.dataset.d,back)); }
const DR={side:"Qaysi tomon?",extend:"Bandni kengaytiring",link:"Bog'lovchilar",build3:"Javobni qurish",build2:"Javobni qurish",build:"Javobni qurish",ext:"Kengaytiring",tense:"Zamon",build12:"Taqqoslashni qurish",conn:"Taqqoslash so'zlari",tense12:"Rasmda nima bo'lyapti",spec:"Taxmin qiling"};
function drill(kind,back){ const D=S.D, P=S.P; let i=0, sc=0;
  const items=kind==='build'?shuffle(D.qs.filter(q=>q.m.length===4)).slice(0,8).map(q=>({q:q.q,m:q.m,R:D.roles}))
    :kind==='build12'?shuffle(P.pairs).slice(0,6).map(p=>({q:p.topic+' — '+p.qs[0],m:p.m[0],R:P.roles}))
    :kind==='build3'?shuffle(S.T3.topics).slice(0,5).map(x=>({q:x.t,m:x.m,R:S.T3.roles}))
    :kind==='build2'?shuffle(S.T2.pics).slice(0,5).map(x=>({q:x.topic,m:x.m,R:S.T2.roles}))
    :kind==='side'?shuffle(S.T3.side).slice(0,10).map(([b,s,a])=>['«'+s+'»\n'+b,['FOR — tarafdor','AGAINST — qarshi'],a])
    :kind==='extend'?shuffle(S.T3.extend):kind==='link'?shuffle(S.T3.link)
    :S.T2&&S.T2.drills&&S.T2.drills[kind]?shuffle(S.T2.drills[kind]).slice(0,10)
    :shuffle(kind==='ext'?D.ext:kind==='tense'?D.tense:kind==='conn'?P.conn:kind==='tense12'?P.tense:P.spec);
  const el=page(DR[kind],'Speaking · mashq',`<div class="dpr"><i></i></div><div class="k-card k-dc" id="dW"></div><div class="dock" id="dK" style="min-height:52px"></div>`,back);
  const W=$(el,'#dW'), K=$(el,'#dK');
  const pr=()=>$(el,'.dpr i').style.width=(i/items.length*100)+'%';
  const nx=()=>{ K.innerHTML=`<button class="k-btn k-pri" style="flex:1" id="dN">${i<items.length-1?'Keyingisi':'Natija'} ${I.next}</button>`; $(K,'#dN').onclick=()=>{ i++; one(); }; };
  function one(){ pr(); K.innerHTML=''; if(i>=items.length) return end(); const it=items[i], hd=`<div class="k-k"><span>${i+1} / ${items.length}</span><span>${sc} to'g'ri</span></div>`;
    if(kind.startsWith('build')){ const parts=it.m, order=shuffle(parts.map((p,j)=>j)); const got=[];
      W.innerHTML=`${hd}<div class="k-bx"><div class="k-q" style="font-size:17px">${esc(it.q)}</div><div class="bld">${parts.map(()=>`<div class="k-sl k-ph">…</div>`).join('')}</div><div class="pool">${order.map(j=>`<button data-j="${j}">${esc(parts[j][1])}</button>`).join('')}</div><div id="dF"></div></div>`;
      $$(W,'.pool button').forEach(b=>b.onclick=()=>{ const j=+b.dataset.j; b.disabled=true; got.push(j); const sl=$$(W,'.bld .k-sl')[got.length-1]; sl.className='k-sl '+ROLEC[parts[j][0]]; sl.textContent=parts[j][1];
        if(got.length===parts.length){ const ok=got.every((g,k)=>g===k); if(ok) sc++;
          $(W,'#dF').innerHTML=`<div class="k-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri tartib":"Tartib boshqacha"}</b>${parts.map(p=>it.R[p[0]][0]).join(' → ')}.</div>`; nx(); } }); return; }
    let q,opts,a,pre,why;
    if(kind==='ext'){ q=it[0]; opts=it[2]; a=it[3]; pre='Eng yaxshi davomni tanlang'; why="Yaxshi davom sabab yoki aniq misol qo'shadi va gapni takrorlamaydi."; }
    else if(kind==='tense'){ q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi boshlanish to'g'ri zamonda?"; why='Savoldagi zamon belgisi (usually / last / would like) javob zamonini belgilaydi.'; }
    else if(kind==='conn'){ q=it[0]; opts=it[1]; a=it[2]; pre="Bo'shliqqa mos so'z"; why="«whereas / while» bir gapda ikki rasmni qarama-qarshi qo'yadi; «both» o'xshashlik uchun."; }
    else if(kind==='side'){ q=it[0]; opts=it[1]; a=it[2]; pre="Bu band mavzuga tarafdormi yoki qarshi?"; why="Tarafdor band mavzudagi fikrni qo'llaydi, qarshi band unga e'tiroz bildiradi."; }
    else if(kind==='extend'){ q=it[0]; opts=it[1]; a=it[2]; pre="Bandni qaysi gap to'g'ri kengaytiradi?"; why="Yaxshi kengaytirish sabab va aniq misol yoki natija qo'shadi — takrorlamaydi."; }
    else if(kind==='link'){ q=it[0]; opts=it[1]; a=it[2]; pre="Bo'shliqqa mos bog'lovchi"; why="Bir tomonda: Moreover / In addition. Tomon almashganda: On the other hand / However. Oxirida: Having considered …"; }
    else if(S.T2&&S.T2.drills&&S.T2.drills[kind]){ q=it[0]; opts=it[1]; a=it[2]; pre=(S.T2.drillPre||{})[kind]||''; why=it[3]||''; }
    else if(kind==='tense12'){ q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi gap rasmni to'g'ri tasvirlaydi?"; why="Rasm — bir lahza: is/are + -ing."; }
    else { q=it[0]; opts=it[1]; a=it[2]; pre="Qaysi taxmin tabiiy?"; why="«seems / looks / might / probably» — bilmagan narsani ishonchli aytish usuli."; }
    W.innerHTML=`${hd}<div class="k-bx"><p class="wp" style="margin:0 0 6px;font-size:13.5px;color:var(--w5)">${pre}</p><div class="k-q">${kind==='conn'||kind==='link'||/____/.test(q)?esc(q).replace('____','<span class="gap">____</span>'):esc(q).replace(/\n/g,'<br>')}${kind==='ext'?`<br><span style="color:var(--w5);font-size:16px">— ${esc(it[1])} …</span>`:''}</div><div class="k-opts">${shuffle(opts.map((x,j)=>j)).map(j=>`<button class="k-opt" data-j="${j}">${esc(opts[j])}</button>`).join('')}</div><div id="dF"></div></div>`;
    $$(W,'.k-opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===a; if(ok) sc++; $$(W,'.k-opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===a) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
      if($(W,'.gap')){ const g=$(W,'.gap'); if(g){ g.textContent=opts[a]; g.classList.add('f'); } }
      $(W,'#dF').innerHTML=`<div class="k-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${why}</div>`; const bx=$(W,'.k-bx'); bx.scrollTop=bx.scrollHeight; nx(); }); }
  function end(){ pr(); const d=store(); d.best=d.best||{}; d.best[kind]=`${sc}/${items.length}`; save(d); if(sc/items.length>=.6) xp(Math.round(sc/2));
    W.innerHTML=`<div class="dend"><b>${sc}/${items.length}</b><p>${sc/items.length>=.8?"Ajoyib.":"Yana bir marta urinib ko'ring — savollar aralashadi."}</p></div>`;
    K.innerHTML=`<button class="k-btn k-gh" style="flex:1" id="dH">Orqaga</button><button class="k-btn k-pri" style="flex:1" id="dA">Qayta</button>`;
    $(K,'#dA').onclick=()=>drill(kind,back); $(K,'#dH').onclick=back; }
  one(); }

/* =====================================================================
   PART 2 va PART 3 — uzun javob (1 daq tayyorlanish + 2 daq)
   ===================================================================== */
function longHTML(it,o){ o=o||{};
  if(it.part==='3'){ const x=it.topic, mk=o.mk||[];
    return `<div class="lt"><div class="lt-k">Part 3 · har ro'yxatdan 2 tadan tanlang</div><p class="lt-s">${esc(x.t)}</p>
     <div class="lt-c"><div><b class="lt-f">FOR</b>${x.F.map((s,j)=>`<button class="lt-i${mk.includes('F'+j)?' on':''}" data-mk="F${j}">${esc(s)}</button>`).join('')}</div>
     <div><b class="lt-a">AGAINST</b>${x.A.map((s,j)=>`<button class="lt-i${mk.includes('A'+j)?' on':''}" data-mk="A${j}">${esc(s)}</button>`).join('')}</div></div></div>`; }
  const x=it.ph; return `<div class="lt"><button class="pic1" data-pic1 aria-label="Rasmni kattalashtirish"><img src="${esc(x.pic.url)}" alt="${esc(x.pic.desc)}"></button>
   <ol class="lt-q">${x.qs.map(q=>`<li>${esc(q)}</li>`).join('')}</ol></div>`; }
function bindLong(root,it){ $$(root,'[data-mk]').forEach(b=>b.onclick=()=>{ const side=b.dataset.mk[0], on=$$(root,`[data-mk^="${side}"].on`).length;
    if(b.classList.contains('on')) b.classList.remove('on'); else if(on<2) b.classList.add('on'); });
  const p=$(root,'[data-pic1]'); if(p) p.onclick=()=>viewer({pics:[it.ph.pic]},0); }
function hub3(back,tab,ti){ tab=tab||'t'; const me=t=>hub3(back,t);
  const el=page('Part 3','Speaking',segH([['t','Mavzular'],['u','Usul'],['d','Mashq']],tab)+`<div id="hB" class="grow" style="display:flex;flex-direction:column;gap:12px"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>me(b.dataset.tab)); const B=$(el,'#hB');
  if(tab==='t') topics3(B,back,ti);
  else if(tab==='u') pager(B,pages3(),'m3',()=>hub3(back,'u'));
  else drillGrid(B,[['side',"Qaysi tomon?","Bandni FOR yoki AGAINST ga ajrating"],['extend','Bandni kengaytiring',"Eng yaxshi davomni tanlang"],['link',"Bog'lovchilar","Moreover, On the other hand, Having considered"],['build3','Javobni qurish',"6 qismni tartiblang"]],()=>hub3(back,'d')); }
function topics3(B,back,ti){ const T=S.T3.topics; let i=ti!=null?ti:(store().p3||0);
  B.innerHTML=`<div class="k-sw"><button class="ar" data-d="-1" aria-label="Oldingi">${I.back}</button><div class="k-nm"><b>Munozara mavzusi</b><small id="tC"></small></div><button class="ar" data-d="1" aria-label="Keyingi">${I.next}</button></div>
   <div class="k-card lt-card" id="tP"></div>
   <div class="dock"><button class="mic" id="tM" aria-label="Imtihon">${I.mic}</button><div class="k-dl"><b>Shu mavzu bilan imtihon</b><small>1 daq tayyorlanish · 2 daq</small></div><button class="lnk" id="tN">Namuna</button></div>`;
  const draw=()=>{ stopAudio(); const x=T[i], it=it3(x), qd=store().qd||{}; const d=store(); d.p3=i; save(d);
    $(B,'#tC').textContent=`${i+1} / ${T.length}${qd[it.id]?' · '+qd[it.id]+' marta':''}`;
    const mk=x.use[0].map(j=>'F'+j).concat(x.use[1].map(j=>'A'+j));
    $(B,'#tP').innerHTML=longHTML(it)+`<div class="lt-h">Bandni bosib, o'zingiz gapiradigan 2+2 tasini belgilang.</div>`; bindLong($(B,'#tP'),it);
    $(B,'#tM').onclick=()=>examRun([it],()=>hub3(back,'t',i),{title:'Part 3 · Imtihon'});
    $(B,'#tN').onclick=()=>sheet(`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">Namuna · ${it.n} so'z · ~${it.A?Math.round(it.A.m[1]-it.A.m[0]):100} s</div><h3>${esc(x.t)}</h3>
      <div class="k-lab">Tanlangan bandlar</div><div style="font-size:13.5px;line-height:1.5;color:var(--w7)">FOR: ${x.use[0].map(j=>esc(x.F[j])).join(' · ')}<br>AGAINST: ${x.use[1].map(j=>esc(x.A[j])).join(' · ')}</div>
      <div class="k-lab">Javob</div>${modelHTML(it)}`,bx=>bindModel(bx,it)); };
  $$(B,'.k-sw .ar').forEach(b=>b.onclick=()=>{ i=(i+ +b.dataset.d+T.length)%T.length; draw(); });
  swipe($(B,'#tP'),d=>{ i=(i+d+T.length)%T.length; draw(); });
  draw(); }
function pages3(){ const P=S.T3, R=P.roles;
  return [['2 daqiqalik munozara',`<p>1 daqiqa tayyorlanasiz, keyin 2 daqiqa gapirasiz — taxminan 200–250 so'z. Har ro'yxatdan 2 tadan band tanlanadi:</p><div class="gbar" style="margin-bottom:14px">${['i','f','g','z'].map((r,j)=>`<div class="${ROLEC[r]}" style="flex:${[1,3,3,1.3][j]}"><b>${['Kirish','2 × tarafdor','2 × qarshi','Xulosa'][j]}</b><small>${['10 s','50 s','50 s','15 s'][j]}</small></div>`).join('')}</div>
     <div class="rl">${['i','f','g','z'].map(r=>`<div><i class="${ROLEC[r]}">${esc(R[r][0])}</i><span>${esc(R[r][1])}</span></div>`).join('')}</div>`],
   ['Kerakli iboralar',`<div class="phl">${P.phr.map(([t,L])=>`<div><b>${esc(t)}</b><span>${L.map(esc).join(' · ')}</span></div>`).join('')}</div>`]
  ].concat(P.method.map(m=>[m[0],`<p>${esc(m[1])}</p>`,m[2]])); }
function hub2(back,tab,pi){ if(!S.T2){ page('Part 2','Speaking',`<div class="k-empty">Part 2 rasmlari tez orada qo'shiladi.</div>`,back); return; }
  tab=tab||'p'; const me=t=>hub2(back,t);
  const el=page('Part 2','Speaking',segH([['p','Rasmlar'],['u','Usul'],['d','Mashq']],tab)+`<div id="hB" class="grow" style="display:flex;flex-direction:column;gap:12px"></div>`,back);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>me(b.dataset.tab)); const B=$(el,'#hB');
  if(tab==='p') pics2(B,back,pi);
  else if(tab==='u') pager(B,pages2(),'m2',()=>hub2(back,'u'));
  else drillGrid(B,(S.T2.drillList||[]).concat([['build2','Javobni qurish',"Namuna qismlarini tartiblang"]]),()=>hub2(back,'d')); }
function pics2(B,back,pi){ const T=S.T2.pics; let i=pi!=null?pi:(store().p2||0);
  B.innerHTML=`<div class="k-sw"><button class="ar" data-d="-1" aria-label="Oldingi">${I.back}</button><div class="k-nm"><b id="pN"></b><small id="pC"></small></div><button class="ar" data-d="1" aria-label="Keyingi">${I.next}</button></div>
   <div class="k-card lt-card" id="pP"></div>
   <div class="dock"><button class="mic" id="pM" aria-label="Imtihon">${I.mic}</button><div class="k-dl"><b>Shu rasm bilan imtihon</b><small>1 daq tayyorlanish · 2 daq</small></div><button class="lnk" id="pS">Namuna</button></div>`;
  const draw=()=>{ stopAudio(); const x=T[i], it=it2(x), qd=store().qd||{}; const d=store(); d.p2=i; save(d);
    $(B,'#pN').textContent=x.topic; $(B,'#pC').textContent=`${i+1} / ${T.length}${qd[it.id]?' · '+qd[it.id]+' marta':''}`;
    $(B,'#pP').innerHTML=longHTML(it); bindLong($(B,'#pP'),it);
    $(B,'#pM').onclick=()=>examRun([it],()=>hub2(back,'p',i),{title:'Part 2 · Imtihon'});
    $(B,'#pS').onclick=()=>sheet(`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">Namuna · ${it.n} so'z</div><h3>${esc(x.topic)}</h3>
      ${(x.v||[]).length?`<div class="voc" style="margin:8px 0 4px">${x.v.map(([e,u])=>`<span><b>${esc(e)}</b>${esc(u)}</span>`).join('')}</div>`:''}<div class="k-lab">Javob</div>${modelHTML(it)}`,bx=>bindModel(bx,it)); };
  $$(B,'.k-sw .ar').forEach(b=>b.onclick=()=>{ i=(i+ +b.dataset.d+T.length)%T.length; draw(); });
  swipe($(B,'#pP'),d=>{ i=(i+d+T.length)%T.length; draw(); });
  draw(); }
function pages2(){ const P=S.T2, R=P.roles;
  return [['2 daqiqa, 3 savol',`<p>Rasmni tasvirlamaysiz — u faqat mavzuni beradi. 1 daqiqada har savolga 2–3 kalit so'z belgilang, keyin uchala savolga ketma-ket javob bering (~200–250 so'z).</p><div class="gbar" style="margin-bottom:14px">${['1','2','3'].map((r,j)=>`<div class="${ROLEC[r]}" style="flex:1"><b>${SHORT[r]}</b><small>~40 s</small></div>`).join('')}</div>
     <div class="rl">${Object.keys(R).map(r=>`<div><i class="${ROLEC[r]}">${esc(R[r][0])}</i><span>${esc(R[r][1])}</span></div>`).join('')}</div>`],
   ['Kerakli iboralar',`<div class="phl">${P.phr.map(([t,L])=>`<div><b>${esc(t)}</b><span>${L.map(esc).join(' · ')}</span></div>`).join('')}</div>`]
  ].concat(P.method.map(m=>[m[0],`<p>${esc(m[1])}</p>`,m[2]])); }

/* =====================================================================
   IMTIHON REJIMI
   ===================================================================== */
function pick11(n){ const D=S.D, qd=store().qd||{}; return shuffle(D.topics.map(t=>t.id)).slice(0,n).map(tp=>{ const Q=D.qs.filter(q=>q.tp===tp), f=Q.filter(q=>!qd[q.id]); return it11(shuffle(f.length?f:Q)[0]); }); }
function pick12(){ const P=S.P, qd=store().qd||{}, f=P.pairs.filter(p=>!qd[p.id+':0']), p=shuffle(f.length?f:P.pairs)[0]; return [0,1,2].map(i=>it12(p,i)); }
function examStart(back){ examRun(pick11(3),back,{title:'Part 1.1 · Imtihon',again:()=>examStart(back)}); }
function pick3(){ const T=S.T3.topics, qd=store().qd||{}, f=T.filter(x=>!qd['p3:'+x.id]); return it3(shuffle(f.length?f:T)[0]); }
function pick2(){ if(!S.T2) return null; const T=S.T2.pics, qd=store().qd||{}, f=T.filter(x=>!qd['p2:'+x.id]); return it2(shuffle(f.length?f:T)[0]); }
function examFull(back){ examRun(pick11(3).concat(pick12(),[pick2(),pick3()].filter(Boolean)),back,{title:"To'liq imtihon",again:()=>examFull(back)}); }
async function examRun(Q,back,o){ o=o||{}; const single=!!o.single; let abort=false; const ctrl={};
  const el=page(single?'Javob':(o.title||'Imtihon'),'Speaking',`<div class="k-card k-ex" id="xB"><div class="k-k">Mikrofon tayyorlanmoqda…</div></div>`,()=>{ abort=true; if(ctrl.stop) ctrl.stop(); back(); });
  S.view={destroy(){ abort=true; if(ctrl.stop) ctrl.stop(); }};
  const B=$(el,'#xB'); let stream;
  try{ stream=await micStream(); }catch(e){ B.innerHTML=`<div class="k-k">Mikrofon</div><div class="k-q">Mikrofonga ruxsat berilmadi</div><p>Brauzer yoki Telegram sozlamalarida mikrofonga ruxsat bering. Telegram ichida ishlamasa, worddrop.uz ni Chrome yoki Safari'da oching.</p><button class="k-btn k-pri" id="xR">Qayta urinish</button>`; $(B,'#xR').onclick=()=>examRun(Q,back,o); return; }
  if(abort) return;
  const has11=Q.some(x=>x.part==='1.1'), has12=Q.some(x=>x.part==='1.2'), parts=[...new Set(Q.map(x=>x.part))];
  if(!single){ const txt=parts.length>2?"Qismlar ketma-ket: shaxsiy savollar, ikki rasm"+(parts.includes('2')?", rasm va 3 savol":"")+" va munozara. 2- va 3-qismlarda 1 daqiqa tayyorlanasiz.":has11&&has12?"Avval 3 ta shaxsiy savol, keyin ikki rasm va 3 ta savol.":has12?"Rasmlar uchala savolda ekranda turadi.":parts[0]==='3'?"1 daqiqa tayyorlaning: har ro'yxatdan 2 tadan band tanlang. Keyin 2 daqiqa gapirasiz.":parts[0]==='2'?"1 daqiqa tayyorlaning, keyin uchala savolga 2 daqiqa davomida javob bering. Rasmni tasvirlamang.":"Uchta qisqa savol, har biriga 30 soniya.";
    B.innerHTML=`<div class="k-k">${parts.length>2?"To'liq imtihon":has11&&has12?'Part 1':'Part '+parts[0]}</div><div class="k-q">${txt}</div><p>Signaldan keyin gapiring. Vaqt tugaganda yozuv o'zi to'xtaydi.</p><button class="mic" id="xGo" aria-label="Boshlash">${I.mic}</button><div class="k-k" style="margin-top:10px">Boshlash</div>`;
    await new Promise(r=>$(B,'#xGo').onclick=r); if(abort) return; }
  const R=[];
  for(let i=0;i<Q.length;i++){ const it=Q[i], A=it.A, SEC=window.__skSec||it.sec, num=it.part==='1.2'?it.i+4:(Q.length>1?i+1:0);
    if(i>0&&Q[i-1].part!==it.part){ const nx={'1.2':'Endi ikki rasmga qarang.','2':'Part 2: rasm va uchta savol. 1 daqiqa tayyorlanasiz.','3':"Part 3: munozara. Har ro'yxatdan 2 tadan band tanlang."}[it.part]; if(nx){ B.innerHTML=`<div class="k-k">Part ${it.part}</div><div class="k-q">${nx}</div>`; await new Promise(r=>setTimeout(r,1800)); if(abort) return; } }
    const stp=Q.length>1?`<div class="stp">${Q.map((x,j)=>`<i class="${j<i?'d':j===i?'k-c':''}"></i>`).join('')}</div>`:'';
    const lng=it.part==='2'||it.part==='3';
    B.innerHTML=`${stp}${it.part==='1.2'?picsHTML(it.pair):''}${lng?longHTML(it):`<div class="k-k">${num?`${num}-savol`:esc(it.label)}</div><div class="k-q${it.part==='1.2'?' k-s':''}">${esc(it.q)}</div>`}
      <div class="k-ring${it.part==='1.2'||lng?' k-s':''}" id="xRg"><div class="halo"></div><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><div class="k-c"><b id="xT">${SEC}</b><small id="xS">savol o'qilmoqda</small></div></div><div id="xC" style="width:100%"></div>`;
    if(it.part==='1.2') bindPics(B,it.pair); if(lng) bindLong(B,it);
    if(A) await new Promise(r=>playRange(A.a,A.q[0],A.q[1],{end:r})); else await new Promise(r=>setTimeout(r,1500));
    if(abort) return;
    if(it.prep){ const PS=window.__skPrep||it.prep, fg0=$(B,'.k-ring .fg'), T0=$(B,'#xT'), S0=$(B,'#xS'); S0.textContent="o'ylang"; T0.textContent=PS;
      $(B,'#xC').innerHTML=`<button class="k-btn k-gh" id="xRdy" style="margin-top:10px;width:100%">Tayyorman</button>`;
      await new Promise(res=>{ const t0=performance.now(); let done=false; const fin=()=>{ if(done) return; done=true; clearInterval(iv); res(); };
        const iv=setInterval(()=>{ if(abort) return fin(); const s=(performance.now()-t0)/1000; T0.textContent=Math.max(0,Math.ceil(PS-s)); fg0.setAttribute('stroke-dashoffset',String(276.5*Math.min(1,s/PS))); if(s>=PS) fin(); },200);
        $(B,'#xRdy').onclick=fin; });
      if(abort) return; $(B,'#xC').innerHTML=''; fg0.setAttribute('stroke-dashoffset','0'); T0.textContent=SEC; }
    await chime(); if(abort) return;
    const rg=$(B,'#xRg'), fg=$(B,'.k-ring .fg'), T=$(B,'#xT'), Ss=$(B,'#xS'), H=$(B,'.halo'); rg.classList.add('rec'); Ss.textContent='gapiring';
    if(single){ $(B,'#xC').innerHTML=`<button class="k-btn k-gh" id="xStop" style="margin-top:12px;width:100%">Tugatdim</button>`; $(B,'#xStop').onclick=()=>{ if(ctrl.stop) ctrl.stop(); }; }
    const res=await record(stream,SEC,{ctrl,tick:s=>{ T.textContent=Math.max(0,Math.ceil(SEC-s)); fg.setAttribute('stroke-dashoffset',String(276.5*Math.min(1,s/SEC))); },level:l=>{ H.style.transform=`scale(${1+l*.32})`; }});
    if(abort) return; R.push({it,...res});
    if(i<Q.length-1){ Ss.textContent='keyingi savol'; await new Promise(r=>setTimeout(r,900)); } }
  const d=store(); d.qd=d.qd||{}; Q.forEach(x=>d.qd[x.id]=(d.qd[x.id]||0)+1); save(d); xp(single?3:Q.length*3);
  if(o.done) try{ o.done(); }catch(e){}
  results(R,back,{single,again:o.again||(()=>examRun(Q,back,o))}); }

/* =====================================================================
   NATIJA — har savol o'z sahifasida, AI alohida
   ===================================================================== */
const PAST=/\b(was|were|went|had|did|got|came|saw|made|took|gave|felt|left|met|bought|told|spent|started|stayed|visited|played|watched|lived|moved|tried|helped|learned|learnt|decided|remember(?:ed)?|used to|ago|last (?:year|week|month|summer|weekend))\b/i;
const FUT=/\b(would|will|'d|going to|planning|plan to|hope|hoping|want to|someday|in the future|next (?:year|month|summer))\b/i;
const HAB=/\b(usually|often|always|sometimes|every|normally|tend to|most days|on weekdays|at weekends|twice|once a)\b/i;
const REAS=/\b(because|since|as|so|that's why|the reason|mainly|which means)\b/i, EXM=/\b(for example|for instance|like|once|last|when i|i remember|recently|especially)\b/i;
const FILL=/\b(um+|uh+|er+|erm+|ah+|hmm+)\b/gi;
const CMP=/\b(whereas|while|both|unlike|in contrast|on the other hand|difference|similar|compared|but in the (?:first|second))\b/i, CONT=/\b(?:is|are|'s|'re)\s+(?:\w+\s+)?\w+ing\b/i, SPC=/\b(seems?|looks?|might|may|probably|perhaps|as if|maybe|must be)\b/i, BOTHP=/\b(first|second|other|left|right|both)\b/i;
function checks(it,text,r){ const n=words(text), L=[]; const add=(ok,m)=>L.push([ok,m]);
  if(!text) return [[false,"Javob eshitilmadi yoki matnga o'girilmadi."]];
  if(it.part==='2'||it.part==='3'){
    if(n<110) add(false,`Juda qisqa: <b>${n}</b> so'z. 2 daqiqada 200–250 so'z maqsad.`); else if(n<180) add(false,`Biroz qisqa: ${n} so'z. Har fikrga misol qo'shing (maqsad 200–250).`); else if(n>320) add(false,`${n} so'z — juda tez.`); else add(true,`Hajm mos: ${n} so'z.`);
    if(it.part==='3'){
      if(!/\b(on the other hand|however|opponents|critics|having said that|nevertheless|on the contrary|but some people)\b/i.test(text)) add(false,"Qarshi tomonga o'tish eshitilmadi: <b>On the other hand, opponents argue that …</b>"); else add(true,"Ikkala tomon bor.");
      if(!/\b(moreover|in addition|furthermore|what's more|besides|another|also|secondly|firstly|to begin with)\b/i.test(text)) add(false,"Dalillarni bog'lang: <b>Moreover, … / Another point is …</b>"); else add(true,"Dalillar bog'langan.");
      if(!/\b(in conclusion|to sum up|overall|on balance|all things considered|having considered|weighing|personally|in my (?:view|opinion)|i believe|to conclude|all in all)\b/i.test(text)) add(false,"Xulosa yo'q: <b>Having considered both sides, I believe …</b>"); else add(true,"Xulosa va pozitsiya bor.");
      if(!EXM.test(text)) add(false,"Misol yo'q: dalilni <b>For example, …</b> bilan kuchaytiring."); else add(true,"Misol bor.");
    } else {
      if(!PAST.test(text)) add(false,"1-savol tajriba haqida — voqeani o'tgan zamonda aytib bering (I decided, it was …)."); else add(true,"Tajriba o'tgan zamonda aytilgan.");
      if(!/\b(changed|influenced|affected|helped|taught|since then|made me|became|learn(?:ed|t)|realis|realiz)\b/i.test(text)) add(false,"2-savol: ta'sirni ayting — <b>Since then, … / It taught me …</b>"); else add(true,"Ta'sir haqida gapirilgan.");
      if(!/\b(people|most|factor|depends|generally|in general|important|usually|many)\b/i.test(text)) add(false,"3-savol umumiy: <b>In general, people … The most important factor is …</b>"); else add(true,"Umumiy fikr bor.");
      if(!REAS.test(text)) add(false,"Sabab qo'shing: <b>…, mainly because …</b>"); else add(true,"Sabab bor.");
    }
  } else if(it.qt==='cmp'){
    if(n<55) add(false,`Juda qisqa: <b>${n}</b> so'z. 45 soniyada 85–100 so'z maqsad.`); else if(n<78) add(false,`Biroz qisqa: ${n} so'z. Har rasmga bitta tafsilot qo'shing.`); else if(n>130) add(false,`${n} so'z — juda tez.`); else add(true,`Hajm mos: ${n} so'z.`);
    if(!BOTHP.test(text)) add(false,"Rasmlar ajratilmagan: «In the first picture … In the second one …»."); else add(true,"Ikkala rasm tasvirlangan.");
    if(!CMP.test(text)) add(false,"Taqqoslash yo'q: <b>The main difference is that …, whereas …</b>"); else add(true,"Taqqoslash bor.");
    if(!CONT.test(text)) add(false,"Rasmdagi harakat: <b>she is watering …</b>"); else add(true,"Present Continuous bor.");
    if(!SPC.test(text)) add(false,"Taxmin qo'shing: <b>she seems to be …, probably …</b>"); else add(true,"Taxmin bor.");
  } else {
    if(n<30) add(false,`Juda qisqa: <b>${n}</b> so'z. 30 soniyada 55–75 so'z maqsad.`); else if(n<50) add(false,`Biroz qisqa: ${n} so'z. Yana bitta tafsilot qo'shing.`); else if(n>95) add(false,`${n} so'z — juda tez.`); else add(true,`Hajm mos: ${n} so'z.`);
    const qt=it.qt; if(qt==='past'&&!PAST.test(text)) add(false,"Savol o'tgan zamonda — Past Simple ishlating (went, was, did…)."); else if(qt==='future'&&!FUT.test(text)) add(false,"Kelajak haqida: I'd like to / I'm planning to …"); else if(qt==='habit'&&!HAB.test(text)) add(false,"Odat haqida: usually / every … / often."); else if(it.part==='1.1') add(true,"Zamon mos.");
    if(!REAS.test(text)) add(false,"Sabab yo'q: <b>…, mainly because …</b>"); else add(true,"Sabab bor.");
    if(!EXM.test(text)) add(false,"Misol yo'q: <b>For example, last month …</b>"); else add(true,"Misol bor.");
  }
  const f=(text.match(FILL)||[]).length; if(f>=3) add(false,`«um / uh» ${f} marta — «Well, …» bilan almashtiring.`);
  if(r&&r.pauses>=3) add(false,`${r.pauses} ta uzun pauza.`);
  if(r&&r.voiced&&r.voiced<it.sec/2) add(false,`Ovozli vaqt ${Math.round(r.voiced)} s — ${it.sec} soniyadan to'liq foydalaning.`);
  return L; }
function results(R,back,o){ let cur=0, AI=null, aiState='wait';
  const el=page('Natija','Speaking',`<div class="tabs" id="rT"></div><div class="k-card rp" id="rP"></div>
   <div class="dock" style="min-height:52px"><button class="k-btn k-gh" id="rB" style="flex:1">Orqaga</button><button class="k-btn k-pri" id="rA" style="flex:1">Yana urinish</button></div>`,back);
  const urls=R.map(x=>URL.createObjectURL(x.blob)); let aud=null;
  S.view={destroy(){ if(aud){ aud.pause(); aud=null; } urls.forEach(u=>URL.revokeObjectURL(u)); }};
  const numOf=(x,i)=>x.it.part==='1.2'?x.it.i+4:x.it.part==='2'?'P2':x.it.part==='3'?'P3':i+1;
  const tabs=()=>{ $(el,'#rT').innerHTML=R.map((x,i)=>`<button data-t="${i}" aria-pressed="${cur===i}">${numOf(x,i)}<small>${x.mark!=null?x.mark+'/5':x.sec+' s'}</small></button>`).join('')+`<button data-t="ai" aria-pressed="${cur==='ai'}">AI<small>${AI?(AI.length>1?AI.length+' qism':esc(AI[0].level)):aiState==='load'?'…':'—'}</small></button>`;
    $$(el,'#rT button').forEach(b=>b.onclick=()=>{ cur=b.dataset.t==='ai'?'ai':+b.dataset.t; draw(); }); };
  const draw=()=>{ stopAudio(); if(aud) aud.pause(); tabs(); const P=$(el,'#rP');
    if(cur==='ai') return drawAI(P);
    const x=R[cur], it=x.it, i=cur;
    const iss=x.text!=null?checks(it,x.text,x):null, bad=iss?iss.filter(c=>!c[0]):[];
    P.innerHTML=`<div class="k-k">${esc(it.label)} · ${it.sec} s</div><h3>${esc(it.q)}</h3>
     <div class="k-row"><button class="k-pl" data-my>${I.play} Javobim</button>${it.A?`<button class="k-pl" data-mm>${I.play} Namuna</button>`:''}<button class="k-pl" data-mt>Matn</button></div>
     <div class="k-met"><div><b>${x.sec}</b><small>soniya</small></div><div class="${x.voiced>=it.sec*.65?'ok':'no'}"><b>${x.voiced}</b><small>ovozli s</small></div><div class="${x.pauses<=2?'ok':'no'}"><b>${x.pauses}</b><small>pauza</small></div><div><b>${x.text!=null?words(x.text):'…'}</b><small>so'z</small></div></div>
     <div class="k-tr${x.text?'':' none'}">${x.text?esc(x.text):x.err?esc(x.err):x.text===''?"Ovoz eshitilmadi — mikrofonni tekshiring.":'<span class="k-spin"></span> Matnga o\'girilmoqda…'}</div>
     ${iss?`<div class="iss">${(bad.length?bad.slice(0,3):[[true,'Asosiy talablar bajarilgan.']]).map(([ok,m])=>`<div class="ck ${ok?'ok':'no'}"><span class="k-s">${ok?I.ok:I.warn}</span><span>${m}</span></div>`).join('')}</div>`:''}`;
    $(P,'[data-my]').onclick=()=>{ stopAudio(); if(aud) aud.pause(); aud=new Audio(urls[i]); aud.play().catch(()=>toast("Yozuvni qo'yib bo'lmadi.")); };
    const mm=$(P,'[data-mm]'); if(mm) mm.onclick=()=>{ if(aud) aud.pause(); playRange(it.A.a,it.A.m[0],it.A.m[1]); };
    $(P,'[data-mt]').onclick=()=>sheet(`<h3>${esc(it.q)}</h3><div class="k-lab">Namuna · ${it.n} so'z</div>${modelHTML(it)}`,bx=>bindModel(bx,it)); };
  const drawAI=P=>{ if(aiState==='anon'){ P.innerHTML=`<div class="k-empty">Matnga o'girish va AI baholash uchun WordDrop hisobingizga kiring.</div>`; return; }
    if(aiState==='load'||aiState==='wait'){ P.innerHTML=`<div class="k-empty"><span><span class="k-spin"></span> AI imtihonchi tinglayapti… (20–40 soniya)</span></div>`; return; }
    if(aiState==='err'){ P.innerHTML=`<div class="k-empty"><span>${esc(o.err||'AI javob bermadi')}${o.pro?`<br><br><button class="k-btn k-pri" id="aPro">Pro'ni ko'rish</button>`:''}</span></div>`; const ap=$(P,'#aPro'); if(ap) ap.onclick=()=>{ if(window.__wdOpenPro) window.__wdOpenPro(); }; return; }
    if(aiState==='none'){ P.innerHTML=`<div class="k-empty">Javob matnga o'girilmadi, shuning uchun AI baholay olmaydi.</div>`; return; }
    P.innerHTML=(AI.length>1?`<div class="lvs">${AI.map(a=>`<div><b>${esc(a.level)}</b><small>${esc(a.part)}</small></div>`).join('')}</div><p class="lvt">${esc(AI.map(a=>a.summary_uz).filter(Boolean)[0]||'')}</p>`
      :AI.map(a=>`<div class="lvl"><b>${esc(a.level)}</b><span>${esc(a.summary_uz||'')}</span></div>`).join(''))+
     `<div class="scr grow" style="display:flex;flex-direction:column;gap:6px">${R.map((x,i)=>x.ai?`<button class="air" data-i="${i}"><span class="k-m">${x.ai.mark}<small>/5</small></span><span class="k-t"><b>${numOf(x,i)}. ${esc(x.it.q)}</b>${esc(x.ai.fix_uz||x.ai.good_uz||'')}</span><span class="k-ch" style="opacity:.4">${I.next}</span></button>`:'').join('')}</div>
     <p style="margin:0;font-size:12px;color:var(--w5);flex:none">Taxminiy baho, rasmiy natija emas.${AI.left<99?` Bugun yana ${AI.left} ta AI tekshiruv.`:''}</p>`;
    $$(P,'.air').forEach(b=>b.onclick=()=>{ const x=R[+b.dataset.i], y=x.ai, lab=[['rel','Javob'],['dev','Rivoj'],['flu','Ravonlik'],['lex',"Lug'at"],['gram','Grammatika']];
      sheet(`<h3>${esc(x.it.q)}</h3><div class="crit">${lab.map(([k,n])=>`<div><b>${y[k]}</b><small>${n}</small></div>`).join('')}</div>
       ${y.good_uz?`<div class="k-lab">Yaxshi tomoni</div><div style="font-size:14.5px;line-height:1.55">${esc(y.good_uz)}</div>`:''}${y.fix_uz?`<div class="k-lab">Tuzatish</div><div style="font-size:14.5px;line-height:1.55">${esc(y.fix_uz)}</div>`:''}
       ${(y.corr||[]).length?`<div class="k-lab">Xatolar</div>${y.corr.map(c=>`<div class="k-cr"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.uz)}</small></div>`).join('')}`:''}
       ${y.better?`<div class="k-lab">Shunday aytish mumkin edi</div><div class="k-tr" style="flex:none">${esc(y.better)}</div>`:''}`); }); };
  $(el,'#rB').onclick=back; $(el,'#rA').onclick=o.again; draw();
  (async()=>{ const signed=await isSigned();
    if(!signed){ R.forEach(x=>{ x.text=null; x.err="Matnga o'girish uchun WordDrop hisobingizga kiring. Yozuvingizni tinglab, namuna bilan solishtiring."; }); aiState='anon'; draw(); saveHist(R,null); return; }
    aiState='load'; tabs();
    const T=await Promise.all(R.map(x=>stt(x.blob)));
    T.forEach((t,i)=>{ R[i].text=t.text||''; if(t.err){ R[i].text=null; R[i].err=t.err; } }); if(!$(el,'#rP')) return; draw();
    if(!R.some(x=>words(x.text)>=3)){ aiState='none'; tabs(); if(cur==='ai') draw(); saveHist(R,null); return; }
    const groups=['1.1','1.2','2','3'].map(p=>[p,R.filter(x=>x.it.part===p)]).filter(g=>g[1].length);
    const extraOf=(p,G)=>p==='3'?`Statement: ${G[0].it.q}\nFOR: ${G[0].it.topic.F.join('; ')}\nAGAINST: ${G[0].it.topic.A.join('; ')}`:p==='2'?`Questions: ${G[0].it.qs.map((q,i)=>(i+1)+') '+q).join(' ')}`:undefined;
    const reqs=groups.map(([part,G])=>({part,extra:extraOf(part,G),pics:part==='1.2'?G[0].it.pair.pics.map(p=>p.desc):part==='2'?[G[0].it.ph.pic.desc]:undefined,items:G.map(x=>({q:x.it.q,text:x.text||'',sec:x.sec,limit:x.it.sec,voiced:x.voiced,pauses:x.pauses}))}));
    let out;
    if(reqs.length>1){ const r=await spApi({mode:'sp_score',parts:reqs}); out=(r&&!r.__error&&r.parts)?r.parts.map(x=>x&&x.error?{__error:true,msg:x.error}:Object.assign({},x,{left:r.left})):[r||{__error:true}]; }
    else out=[await spApi(Object.assign({mode:'sp_score'},reqs[0]))];
    const bad=out.find(r=>!r||r.__error);
    if(bad){ aiState='err'; o.err=bad&&bad.msg; o.pro=bad&&bad.quota&&!bad.pro; tabs(); if(cur==='ai') draw(); saveHist(R,null); return; }
    groups.forEach(([p,G],gi)=>G.forEach((x,j)=>{ const y=out[gi].items&&out[gi].items[j]; if(y){ x.ai=y; x.mark=y.mark; } }));
    AI=out.map((r,gi)=>({part:'Part '+groups[gi][0],level:r.level,summary_uz:r.summary_uz})); AI.left=Math.min(...out.map(r=>r.left==null?99:r.left));
    aiState='ok'; cur='ai'; draw(); saveHist(R,{level:AI.map(a=>a.level).join(' / ')}); xp(5); })(); }
async function isSigned(){ try{ await window.__sbReady; }catch(e){} try{ const {data}=await window.__sb.auth.getSession(); return !!(data&&data.session); }catch(e){ return false; } }
const SB_URL='https://jgeycbyaoiybpudakgmk.supabase.co', SB_KEY='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
async function spApi(p){ if(window.__wdSkApi) return window.__wdSkApi(p); let tk=null; try{ const {data}=await window.__sb.auth.getSession(); tk=data&&data.session?data.session.access_token:null; }catch(e){}
  const ctrl=new AbortController(), tm=setTimeout(()=>ctrl.abort(),110000);
  try{ const r=await fetch(SB_URL+'/functions/v1/ml-wr',{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(tk||SB_KEY)},body:JSON.stringify(p)}); clearTimeout(tm);
    const j=await r.json().catch(()=>null); if(!r.ok||!j) return {__error:true,msg:(j&&j.error)||'Server javob bermadi',quota:j&&j.quota,pro:j&&j.pro}; return j; }
  catch(e){ clearTimeout(tm); return {__error:true,msg:e&&e.name==='AbortError'?'Javob kechikdi':'Internet aloqasini tekshiring'}; } }
function saveHist(R,r){ const d=store(); d.hist=d.hist||[]; d.hist.push({at:Date.now(),qs:R.map(x=>x.it.id),words:R.reduce((a,x)=>a+words(x.text||''),0),voiced:Math.round(R.reduce((a,x)=>a+x.voiced,0)),level:r&&r.level,marks:R.some(x=>x.mark!=null)?R.map(x=>x.mark==null?'—':x.mark):null,texts:R.map(x=>x.text||'')}); d.hist=d.hist.slice(-40); save(d); }
function history_(back){ const H=(store().hist||[]).slice().reverse();
  page('Natijalar','Speaking',H.length?`<div class="hl">${H.map(h=>{ const its=h.qs.map(itemOf).filter(Boolean), p12=its.find(x=>x.part==='1.2'), p11=its.filter(x=>x.part==='1.1');
    const t=[p11.length?`1.1 · ${p11.map(x=>x.label).join(', ')}`:'',p12?`1.2 · ${p12.label}`:''].filter(Boolean).join('  ');
    return `<div class="k-card hr"><b class="k-l">${esc(h.level||'—')}</b><span class="k-t">${esc(t)}<small>${new Date(h.at).toLocaleDateString('uz-UZ')} · ${h.words} so'z · ${h.voiced} s${h.marks?` · ${h.marks.join(', ')}`:''}</small></span></div>`; }).join('')}</div>`:`<div class="k-empty">Hali urinish yo'q.</div>`,back); }

window.WDMLSk={open,close};
})();
