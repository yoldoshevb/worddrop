/* =====================================================================
   WordDrop — Multilevel Listening · Part 5 — v2 (darslar, testlar, tuzoq mashqi)
   3 extract × 2 savol (A/B/C), ikki marta. Mashq (pauza, −5 s, darhol tekshirish) va Imtihon (15 s o'qish, 2×, to'xtamaydi).
   Har savol: dalil iborasi matnda sariq, «Dalilni eshitish», har noto'g'ri variant — tuzoq turi va izoh. «Tuzoqlarim» — shaxsiy tuzoq profili.
   Ma'lumot: ml-p5/tests.v1.json (tools/mlp5_content.py + tools/mlp5_audio.py), dizayn tizimi mlsk bilan umumiy (k- klasslar).
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLP5) return;
const LS='wd_mlp5_v1', BASE='ml-p5/', HASH='#mlp5';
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
.skz .crit{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:4px 0 12px}.skz .crit div{background:var(--bg,#F6F8FC);border-radius:10px;padding:8px 2px;text-align:center}.skz .crit b{display:block;font-size:16px}.skz .crit small{display:block;font-size:12px;color:var(--w5);font-weight:600}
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
/* =====================================================================
   LISTENING PART 5 — v2: darslar (savol turlari) · testlar · tuzoq mashqi
   ===================================================================== */
const P5CSS=`
.skz .hub{display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}
.skz .sum{display:flex;align-items:center;gap:16px;padding:16px;flex:none}
.skz .ring5{width:64px;height:64px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(var(--wb) calc(var(--p)*1%),var(--wln) 0);position:relative}
.skz .ring5::before{content:'';position:absolute;inset:6px;border-radius:50%;background:var(--wsur)}
.skz .ring5 b{position:relative;font-size:16px;font-weight:800;line-height:1;text-align:center}.skz .ring5 b small{display:block;font-size:12px;color:var(--w5);font-weight:700;margin-top:2px}
.skz .sum .tx{flex:1;min-width:0;line-height:1.4}.skz .sum .tx b{display:block;font-size:15px;font-weight:800}.skz .sum .tx span{display:block;font-size:13px;color:var(--w5);margin-top:2px}
.skz .sum .tx em{font-style:normal;color:#D9485F;font-weight:700}
.skz .ent{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;padding:16px;flex:1;min-height:76px;max-height:112px}
.skz .ent .ic{width:44px;height:44px;border-radius:14px;flex:none;display:grid;place-items:center}
.skz .ent .ic.b{background:var(--wsoft);color:var(--wb)}.skz .ent .ic.g{background:rgba(22,163,74,.12);color:var(--wok)}.skz .ent .ic.r{background:rgba(217,72,95,.12);color:#D9485F}
.skz .ent .tx{flex:1;min-width:0;line-height:1.35}.skz .ent .tx b{display:block;font-size:16px;font-weight:800}.skz .ent .tx span{display:block;font-size:13px;color:var(--w5);margin-top:3px}
.skz .ent .pr{font-size:13px;font-weight:800;color:var(--w5);flex:none}
.skz .lst5{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.skz .tr5{padding:14px 16px;flex:none;display:flex;flex-direction:column;gap:10px}
.skz .tr5 .hd5{display:flex;align-items:baseline;gap:10px}.skz .tr5 .hd5 b{font-size:16px;font-weight:800;flex:1}
.skz .tr5 .tp{font-size:13px;line-height:1.5;color:var(--w5)}
.skz .dots6{display:flex;gap:3px}.skz .dots6 i{width:8px;height:8px;border-radius:50%;background:var(--wln)}.skz .dots6 i.ok{background:var(--wok)}
.skz .tr5 .bt{display:flex;gap:8px}.skz .tr5 .bt button{flex:1;min-height:42px;border-radius:12px;border:0;font-weight:800;font-size:14px}
.skz .tr5 .bt .g{background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln)}.skz .tr5 .bt .p{background:var(--wb);color:#fff}
.skz .lt5{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;padding:14px 16px;flex:none}
.skz .lt5 .tx{flex:1;min-width:0;line-height:1.35}.skz .lt5 .tx b{display:block;font-size:15.5px;font-weight:800}.skz .lt5 .tx span{display:block;font-size:13px;color:var(--w5);margin-top:2px}
.skz .lt5 .pc{font-size:13px;font-weight:800;color:var(--w5);flex:none}.skz .lt5 .pc.ok{color:var(--wok)}
.skz .stp5{display:flex;gap:6px;flex:none}
.skz .stp5 button{flex:1;border:0;background:transparent;padding:0;display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;color:var(--w5);text-align:left}
.skz .stp5 button i{height:4px;border-radius:2px;background:var(--wln)}.skz .stp5 button.dn i{background:var(--wok)}.skz .stp5 button.on{color:var(--ink)}.skz .stp5 button.on i{background:var(--wb)}
.skz .stp5 button:disabled{cursor:default}
.skz .pl5{padding:14px 16px;flex:none;display:flex;flex-direction:column;gap:10px}
.skz .pl5 .r1{display:flex;align-items:center;gap:12px}
.skz .pl5 .pbt{width:48px;height:48px;border-radius:50%;border:0;background:var(--wb);color:#fff;display:grid;place-items:center;flex:none;box-shadow:0 8px 18px -10px rgba(47,111,237,.9)}
.skz .pl5 .pbt:disabled{background:var(--wln);color:var(--w5);box-shadow:none}
.skz .pl5 .in{flex:1;min-width:0;font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.4;color:var(--w7)}
.skz .pl5 .bk{border:0;border-radius:11px;width:44px;height:40px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);font-size:13px;font-weight:800;flex:none}
.skz .pl5 .r2{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;color:var(--w5)}
.skz .pl5 .bar5{flex:1;height:5px;border-radius:3px;background:var(--wln);overflow:hidden}.skz .pl5 .bar5 i{display:block;height:100%;width:0;background:var(--wb)}
.skz .pl5 .ph{font-size:13px;font-weight:800;color:var(--wb)}.skz .pl5 .ph.rd{color:var(--wwarn)}
.skz .pl5 .lnk2{border:0;background:transparent;color:var(--wb);font-weight:700;font-size:13px;padding:0}
.skz .qa5{flex:1;min-height:0;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:18px}
.skz .q5 .qq{font-weight:700;font-size:15.5px;line-height:1.4;margin:0 0 10px;display:flex;gap:8px}.skz .q5 .qq i{font-style:normal;color:var(--wb);font-weight:800;flex:none}
.skz .o5{display:flex;gap:10px;align-items:center;width:100%;border:0;text-align:left;border-radius:13px;padding:11px 12px;margin-bottom:6px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);font-size:14.5px;line-height:1.35;color:var(--ink)}
.skz .o5 .L{width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;font-size:12.5px;font-weight:800;background:var(--wsur);box-shadow:inset 0 0 0 1.5px var(--wln)}
.skz .o5.sel{box-shadow:inset 0 0 0 2px var(--wb);background:var(--wsoft)}.skz .o5.sel .L{background:var(--wb);color:#fff;box-shadow:none}
.skz .o5.right{box-shadow:inset 0 0 0 2px var(--wok);background:rgba(22,163,74,.1)}.skz .o5.right .L{background:var(--wok);color:#fff;box-shadow:none}
.skz .o5.wrong{box-shadow:inset 0 0 0 2px #E4484E;background:rgba(228,72,78,.08)}.skz .o5.wrong .L{background:#E4484E;color:#fff;box-shadow:none}
.skz .o5.dim{opacity:.55}.skz .o5:disabled{cursor:default}
.skz .fx5{border-radius:13px;background:var(--bg,#F6F8FC);padding:11px 12px;font-size:13.5px;line-height:1.5;color:var(--w7);margin-top:2px}
.skz .fx5 b{color:var(--ink)}.skz .fx5 .tg5{display:block;font-size:12px;font-weight:800;color:#D9485F;margin-bottom:2px}.skz .fx5 .tg5.ok{color:var(--wok)}
.skz .fx5 .ev5{display:block;font-family:var(--serif);font-style:italic;color:var(--ink);margin:6px 0}
.skz .fx5 .act{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px}.skz .fx5 .act button{border:0;background:transparent;padding:0;color:var(--wb);font-weight:700;font-size:13px;display:inline-flex;gap:4px;align-items:center;white-space:nowrap}
.skz .cta{flex:none;display:flex;gap:8px}.skz .cta .k-btn{flex:1}
.skz .lsn{flex:1;min-height:0;padding:20px 18px;display:flex;flex-direction:column}
.skz .lsn .k{font-size:13px;font-weight:700;color:var(--wb)}.skz .lsn h3{font-family:var(--serif);font-weight:600;font-size:23px;line-height:1.25;margin:6px 0 12px}
.skz .lsn .bxx{flex:1;min-height:0;overflow-y:auto}
.skz .lsn dl{margin:0;display:grid;gap:12px}.skz .lsn dt{font-size:12.5px;font-weight:800;color:var(--w5);margin-bottom:2px}.skz .lsn dd{margin:0;font-size:14.5px;line-height:1.55;color:var(--ink)}
.skz .lsn dd em{font-style:normal;font-family:var(--serif);color:var(--wb)}
.skz .tx5 p{margin:0 0 8px;font-family:var(--serif);font-size:15.5px;line-height:1.6}.skz .tx5 p b{font-family:'Inter',sans-serif;font-size:12px;font-weight:800;color:var(--w5);margin-right:6px}
.skz .tx5 .ev{background:rgba(250,204,21,.35);border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.skz .tx5 .wd.now{color:var(--wb);text-decoration:underline;text-underline-offset:4px}
.skz .tw{display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--wln);font-size:14px;line-height:1.45}.skz .tw:first-of-type{border-top:0}
.skz .tw .L{width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;font-size:12.5px;font-weight:800;background:var(--bg,#F6F8FC)}
.skz .tw.ok .L{background:var(--wok);color:#fff}.skz .tw small{display:block;font-size:11.5px;font-weight:800;color:#D9485F;margin-bottom:1px}
.skz .rs5{display:flex;align-items:center;gap:16px;padding:16px;flex:none}.skz .rs5 .tx{flex:1;font-size:14.5px;line-height:1.5;color:var(--w7)}
.skz .rq{display:flex;align-items:center;gap:12px;width:100%;border:0;text-align:left;padding:12px 14px;flex:none}
.skz .rq .mk{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:none;color:#fff}.skz .rq .mk.ok{background:var(--wok)}.skz .rq .mk.no{background:#E4484E}
.skz .rq .tx{flex:1;min-width:0;font-size:14px;line-height:1.35}.skz .rq .tx small{display:block;font-size:12.5px;color:var(--w5);margin-top:2px}.skz .rq .tx small em{font-style:normal;color:#D9485F;font-weight:700}
.skz .trq{flex:1;min-height:0;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px}
.skz .trq .qq{font-weight:700;font-size:15px;line-height:1.4;margin:0}.skz .trq .pair{display:grid;gap:6px}
.skz .trq .pair div{border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.4}.skz .trq .pair .w{background:rgba(228,72,78,.08);box-shadow:inset 0 0 0 1.5px rgba(228,72,78,.5)}.skz .trq .pair .r{background:rgba(22,163,74,.08);box-shadow:inset 0 0 0 1.5px rgba(22,163,74,.5)}
.skz .trq .pair small{display:block;font-size:11.5px;font-weight:800;color:var(--w5);margin-bottom:2px}
.skz .trq .ask{font-size:14px;font-weight:800;margin:4px 0 0}
`;
const ICN={book:SV('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',22),
  head:SV('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',22),
  trap:SV('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',22),
  x:SV('<path d="M7 7l10 10M17 7L7 17"/>',14)};
function css5(){ css(); const o=document.getElementById('p5Css'); if(o&&o.dataset.v==='2') return; if(o) o.remove(); const s=document.createElement('style'); s.id='p5Css'; s.dataset.v='2'; s.textContent=P5CSS; document.head.appendChild(s); }
const LET='ABC';
const S={el:null,D:null,view:null};
async function open(){ css5(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='skz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdp5:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Part 5','Listening')+`<div class="sc"><div class="k-pg"><div class="k-empty">Yuklanmoqda…</div></div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  try{ S.D=S.D||await (await fetch(BASE+'tests.v1.json')).json(); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  S.D.tests.forEach(t=>t.ex.forEach((E,i)=>{ E.t=t; E.i=i; E.qs.forEach((q,k)=>{ q.E=E; q.k=k; q.id=t.id+':'+i+':'+k; }); }));
  if(S.el===el) home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ stopAudio(); if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub){ return `<div class="top"><button class="ib" data-back aria-label="Orqaga">${I.back}</button><div class="tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div></div>`; }
function page(title,sub,body,back){ kill(); const el=S.el; el.innerHTML=top(title,sub)+`<div class="sc"><div class="k-pg">${body}</div></div>`; $(el,'[data-back]').onclick=back; return el; }
function sheet(html,bind){ const s=document.createElement('div'); s.className='sht'; s.innerHTML=`<div class="k-bd"><div class="hdl"></div><div class="k-bx">${html}</div></div>`; S.el.appendChild(s);
  const cl=()=>{ stopAudio(); s.remove(); }; s.onclick=e=>{ if(e.target===s) cl(); }; if(bind) bind($(s,'.k-bx'),cl); return cl; }
const allQ=()=>S.D.tests.flatMap(t=>t.ex.flatMap(E=>E.qs));
const full=E=>E.lines.map(l=>l[1]).join(' ');
const qnum=q=>24+q.E.i*2+q.k;
function evRange(q){ const F=full(q.E), out=[]; q.key.split(' / ').forEach(p=>{ const i=F.indexOf(p); if(i>=0) out.push([i,i+p.length]); }); return out; }
function evWords(q){ const ev=evRange(q); return q.E.L.flatMap(l=>l[2]).filter(w=>ev.some(([x,y])=>w[0]<y&&w[1]>x)); }
function playEv(q,end){ const W=evWords(q); if(!W.length) return; playRange(q.E.t.audio,Math.max(0,W[0][2]-.35),W[W.length-1][3]+.35,{end}); }
/* natijalarni saqlash: har savol bo'yicha oxirgi javob (darslar progressi uchun) */
function noteAns(q,a){ const d=store(); d.qa=d.qa||{}; d.qa[q.id]=a===q.a?1:0;
  if(a!=null&&a!==q.a&&q.w[String(a)]){ d.trap=d.trap||{}; const k=q.w[String(a)][0]; d.trap[k]=(d.trap[k]||0)+1; } save(d); }

/* ---------- Bosh sahifa ---------- */
const LESS=[
 ['att',"Fikr va munosabat","What does he think / feel about…? What did she dislike?",
  [["Nima so'raladi","Gapiruvchining biror narsaga bahosi: yoqdi-yoqmadi, nimadan norozi, nimani maqtadi."],
   ["Savol shakllari","<em>What does the man think about…? What did she like most? What is her main concern?</em>"],
   ["Audioda qayerda","Baho ko'pincha <em>but, actually, the problem was, what I really…</em> dan keyin keladi. Birinchi aytilgan fikr ko'pincha tuzoq."],
   ["Strategiya","Variantni «ijobiy / salbiy» deb belgilang. Keyin gapiruvchi ohangi va «but» dan keyingi gapga qarang."]]],
 ['pur',"Maqsad va sabab","Why did he…? Why has she contacted…?",
  [["Nima so'raladi","Nega biror ish qilingani: sabab yoki maqsad."],
   ["Savol shakllari","<em>Why did he decide to…? Why does she work in cafés? Why might he contact…?</em>"],
   ["Audioda qayerda","<em>because, so, mainly, the reason is, that's why, I wanted to…</em>. Ehtiyot bo'ling: «people assume it's X, but really it's Y» — javob Y."],
   ["Strategiya","Boshqa odamlarning taxminini emas, gapiruvchining o'z sababini toping."]]],
 ['det',"Tafsilot (parafraza)","What did she mostly do? What has he changed?",
  [["Nima so'raladi","Aniq fakt, lekin variantda boshqa so'zlar bilan (parafraza)."],
   ["Savol shakllari","<em>What did she mostly do? What problem does he mention? What will he do differently?</em>"],
   ["Audioda qayerda","«unpacked boxes and cleaned shelves» → variantda «stock and cleaning». So'z emas, ma'no mos keladi."],
   ["Strategiya","Audioda variantdagi so'zning aynan o'zi eshitilsa — ehtiyot bo'ling, bu ko'pincha tuzoq."]]],
 ['agr',"Kelishish","What do they both agree about?",
  [["Nima so'raladi","Ikki gapiruvchi BIRGALIKDA qo'shilgan fikr."],
   ["Savol shakllari","<em>What do the friends agree about? What do they both think?</em>"],
   ["Audioda qayerda","<em>Same for me. I'll give you that. That part I agree with. Exactly. True.</em> — kelishish belgilari. <em>Maybe, but… Really? I thought…</em> — kelishmaslik."],
   ["Strategiya","Bitta odamning fikrini tanlamang: ikkinchisining javobini albatta tekshiring."]]],
 ['feel',"His-tuyg'u va o'zgarish","How did she feel at first? How does she feel now?",
  [["Nima so'raladi","His-tuyg'u — ko'pincha MA'LUM VAQTDA: at first / now / afterwards."],
   ["Savol shakllari","<em>How did she feel when she started? How does she feel about her result now?</em>"],
   ["Audioda qayerda","<em>at first… but now…, I used to…, looking back…</em> — fikr o'zgaradi. Savoldagi vaqtni tekshiring."],
   ["Strategiya","Savoldagi «at first» yoki «now» ni belgilang: ikkala his ham audioda bo'ladi, faqat bittasi javob."]]]];
function trapTop(){ const t=store().trap||{}; const k=Object.keys(t).sort((a,b)=>t[b]-t[a])[0]; return k?[k,t[k]]:null; }
function home(){ const d=store(), best=d.best||{}, qa=d.qa||{};
  const tot=S.D.tests.reduce((a,t)=>a+(best[t.id]||0),0), max=S.D.tests.length*6, tp=trapTop();
  const lessonDone=LESS.filter(([k])=>{ const Q=allQ().filter(q=>q.qt===k); return Q.length&&Q.every(q=>qa[q.id]===1); }).length;
  const nextT=S.D.tests.find(t=>best[t.id]==null)||S.D.tests.slice().sort((a,b)=>(best[a.id]||0)-(best[b.id]||0))[0];
  const el=page('Part 5','Listening',`<div class="hub">
   <div class="k-card sum"><span class="ring5" style="--p:${Math.round(tot/max*100)}"><b>${tot}<small>/ ${max}</small></b></span><span class="tx"><b>${tot?'Testlardagi eng yaxshi natija':'3 extract · 6 savol · ikki marta'}</b><span>${tp?`Ko'p tushadigan tuzog'ingiz: <em>${esc(S.D.trap[tp[0]])}</em>`:"Avval darslarni ko'ring, keyin testni imtihon rejimida ishlang."}</span></span></div>
   <button class="k-card ent" id="hL"><span class="ic g">${ICN.book}</span><span class="tx"><b>Savol turlari</b><span>5 dars: fikr, maqsad, tafsilot, kelishish, his-tuyg'u</span></span><span class="pr">${lessonDone}/5</span></button>
   <button class="k-card ent" id="hT"><span class="ic b">${ICN.head}</span><span class="tx"><b>To'liq testlar</b><span>Imtihon yoki mashq rejimi, izohlar bilan</span></span><span class="pr">${S.D.tests.filter(t=>best[t.id]!=null).length}/${S.D.tests.length}</span></button>
   <button class="k-card ent" id="hR"><span class="ic r">${ICN.trap}</span><span class="tx"><b>Tuzoq mashqi</b><span>Noto'g'ri variant nega noto'g'ri — tuzoqni taniy olish</span></span><span class="pr">${d.trapBest!=null?d.trapBest+'/10':''}</span></button>
   </div>
   <button class="k-btn k-pri" id="hGo" style="flex:none">Imtihon rejimi: ${esc(nextT.title)} ${I.next}</button>`,()=>close());
  $(el,'#hL').onclick=()=>lessons(home); $(el,'#hT').onclick=()=>tests(home); $(el,'#hR').onclick=()=>trapDrill(home);
  $(el,'#hGo').onclick=()=>run(nextT,'exam',home); }

/* ---------- Testlar ---------- */
function tests(back){ const d=store(), best=d.best||{}, qa=d.qa||{};
  const el=page("To'liq testlar",'Listening · Part 5',`<div class="lst5">${S.D.tests.map(t=>{ const Q=t.ex.flatMap(E=>E.qs); return `<div class="k-card tr5"><div class="hd5"><b>${esc(t.title)}</b><span class="dots6">${Q.map(q=>`<i class="${qa[q.id]===1?'ok':''}"></i>`).join('')}</span></div>
     <div class="tp">${t.ex.map((E,i)=>`${i+1}. ${esc(E.intro.replace(/^You will hear /,'').replace(/\.$/,''))}`).join('<br>')}</div>
     <div class="bt"><button class="g" data-p="${t.id}">Mashq</button><button class="p" data-x="${t.id}">Imtihon${best[t.id]!=null?' · '+best[t.id]+'/6':''}</button></div></div>`; }).join('')}</div>`,back);
  const T=id=>S.D.tests.find(t=>t.id===id), me=()=>tests(back);
  $$(el,'[data-p]').forEach(b=>b.onclick=()=>run(T(b.dataset.p),'prac',me)); $$(el,'[data-x]').forEach(b=>b.onclick=()=>run(T(b.dataset.x),'exam',me)); }

/* ---------- Savol ko'rinishi (test, dars va natijada umumiy) ---------- */
function qHTML(q,a,checked,o){ o=o||{};
  const opts=q.o.map((x,j)=>{ let c=''; if(checked){ c=j===q.a?' right':j===a?' wrong':' dim'; } else if(a===j) c=' sel';
    return `<button class="o5${c}" data-q="${q.id}" data-j="${j}" ${checked?'disabled':''}><span class="L">${LET[j]}</span><span>${esc(x)}</span></button>`; }).join('');
  let fb=''; if(checked){ const ok=a===q.a, w=a!=null&&!ok?q.w[String(a)]:null;
    fb=`<div class="fx5">${ok?`<span class="tg5 ok">To'g'ri</span>`:a==null?`<span class="tg5">Javob berilmadi</span>`:`<span class="tg5">${esc(S.D.trap[w?w[0]:'gen'])}</span>${w?esc(w[1])+'<br>':''}`}
      <span class="ev5">«${esc(q.key.split(' / ')[0])}»</span>${esc(q.why)}
      <span class="act"><button data-ev="${q.id}">${I.play} Dalilni eshitish</button><button data-all="${q.id}">To'liq izoh va matn</button></span></div>`; }
  return `<div class="q5"><p class="qq"><i>${o.num||qnum(q)}</i>${esc(q.q)}</p>${opts}${fb}</div>`; }
function bindQ(root,onPick){ $$(root,'.o5').forEach(b=>b.onclick=()=>onPick(b.dataset.q,+b.dataset.j));
  $$(root,'[data-ev]').forEach(b=>b.onclick=()=>{ const q=allQ().find(x=>x.id===b.dataset.ev); playEv(q); });
  $$(root,'[data-all]').forEach(b=>b.onclick=()=>{ const q=allQ().find(x=>x.id===b.dataset.all); explain(q); }); }
/* Pleyer kartasi: mashqda boshqariladi, imtihonda faqat holat */
function playerHTML(E,o){ return `<div class="k-card pl5"><div class="r1">${o.exam?'':`<button class="pbt" id="pP" aria-label="Tinglash">${I.play}</button>`}<span class="in">${esc(E.intro)}</span>${o.exam?'':`<button class="bk" id="pR" aria-label="5 soniya orqaga">−5</button>`}</div>
  <div class="r2">${o.exam?`<span class="ph" id="pH">…</span>`:''}<span class="bar5"><i id="pB"></i></span><span id="pT">${o.exam?'':'0:00'}</span>${o.exam?'':`<button class="lnk2" id="pX">Matn</button>`}</div></div>`; }
function bindPlayer(root,E,st){ const dur=E.e-E.n[0], fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const upd=t=>{ st.pos=t; const b=$(root,'#pB'); if(b) b.style.width=Math.min(100,(t-E.n[0])/dur*100)+'%'; const tt=$(root,'#pT'); if(tt) tt.textContent=`${fmt(Math.max(0,t-E.n[0]))} / ${fmt(dur)}`; };
  const btn=$(root,'#pP'); if(!btn) return;
  const go=f=>{ st.playing=true; btn.innerHTML=I.pause; playRange(E.t.audio,f,E.e,{tick:upd,end:()=>{ st.playing=false; st.pos=null; btn.innerHTML=I.play; st.plays=(st.plays||0)+1; }}); };
  btn.onclick=()=>{ if(st.playing){ stopAudio(); st.playing=false; btn.innerHTML=I.play; } else go(st.pos!=null&&st.pos<E.e-.5?st.pos:E.n[0]); };
  $(root,'#pR').onclick=()=>{ const f=Math.max(E.n[0],(st.pos||E.n[0])-5); if(st.playing) go(f); else upd(f); };
  $(root,'#pX').onclick=()=>transcript(E); if(st.pos!=null) upd(st.pos); }

/* ---------- Test: mashq yoki imtihon ---------- */
function run(T,mode,back){ const ans={}, chk=[false,false,false]; let ei=0, abort=false, exDone=false; const st={};
  const el=page(T.title,mode==='exam'?'Imtihon rejimi':'Mashq rejimi',`<div class="stp5" id="eS"></div><div id="eP"></div><div class="k-card qa5" id="eQ"></div><div class="cta" id="eC"></div>`,()=>{ abort=true; back(); });
  S.view={destroy(){ abort=true; }};
  const steps=()=>{ $(el,'#eS').innerHTML=T.ex.map((E,i)=>`<button data-e="${i}" class="${i===ei?'on':chk[i]?'dn':''}" ${mode==='exam'&&!exDone?'disabled':''}><i></i>Extract ${i+1}</button>`).join('');
    $$(el,'#eS button').forEach(b=>b.onclick=()=>{ stopAudio(); st.playing=false; st.pos=null; ei=+b.dataset.e; draw(); }); };
  const qs=()=>{ const E=T.ex[ei]; $(el,'#eQ').innerHTML=E.qs.map(q=>qHTML(q,ans[q.id],chk[ei])).join(''); $(el,'#eQ').scrollTop=0;
    bindQ($(el,'#eQ'),(id,j)=>{ ans[id]=j; const s=$(el,'#eQ').scrollTop; qs(); $(el,'#eQ').scrollTop=s; cta(); }); };
  const cta=()=>{ const C=$(el,'#eC'), E=T.ex[ei], all=E.qs.every(q=>ans[q.id]!=null);
    if(mode==='exam'&&!exDone){ C.innerHTML=''; return; }
    if(!chk[ei]) C.innerHTML=`<button class="k-btn k-pri" id="cK" ${all?'':'disabled'}>${all?'Tekshirish':'Ikkala savolga javob bering'}</button>`;
    else if(chk.every(Boolean)) C.innerHTML=`<button class="k-btn k-pri" id="cR">Natija: ${score()}/6 ${I.next}</button>`;
    else C.innerHTML=`<button class="k-btn k-pri" id="cN">Keyingi extract ${I.next}</button>`;
    const k=$(C,'#cK'); if(k) k.onclick=()=>{ stopAudio(); st.playing=false; chk[ei]=true; E.qs.forEach(q=>noteAns(q,ans[q.id])); if(chk.every(Boolean)) saveBest(); draw(); };
    const n=$(C,'#cN'); if(n) n.onclick=()=>{ stopAudio(); st.playing=false; st.pos=null; ei=chk.findIndex(x=>!x); draw(); };
    const r=$(C,'#cR'); if(r) r.onclick=()=>results(T,ans,back); };
  const score=()=>T.ex.flatMap(E=>E.qs).filter(q=>ans[q.id]===q.a).length;
  const saveBest=()=>{ const d=store(); d.best=d.best||{}; d.best[T.id]=Math.max(d.best[T.id]||0,score()); save(d); xp(score()); };
  const draw=()=>{ steps(); const E=T.ex[ei]; $(el,'#eP').innerHTML=playerHTML(E,{exam:mode==='exam'&&!exDone}); if(!(mode==='exam'&&!exDone)) bindPlayer(el,E,st); qs(); cta(); };
  draw();
  if(mode==='exam') (async()=>{
    const ph=(t,cls)=>{ const h=$(el,'#pH'); if(h){ h.textContent=t; h.className='ph'+(cls?' '+cls:''); } };
    const bar=p=>{ const b=$(el,'#pB'); if(b) b.style.width=Math.min(100,p*100)+'%'; };
    const wait=(sec,lab)=>new Promise(r=>{ const t0=performance.now(); const iv=setInterval(()=>{ if(abort){ clearInterval(iv); return r(); } const s=(performance.now()-t0)/1000; bar(s/sec); ph(`${lab} · ${Math.max(0,Math.ceil(sec-s))} s`,'rd'); if(s>=sec){ clearInterval(iv); r(); } },200); });
    for(let i=0;i<3&&!abort;i++){ ei=i; draw(); const E=T.ex[i];
      await wait(window.__p5Read||15,"Savollarni o'qing"); if(abort) return;
      for(let k=0;k<2&&!abort;k++){ ph(k?'2-tinglash':'1-tinglash');
        await new Promise(r=>playRange(T.audio,E.n[0],E.e,{tick:t=>bar((t-E.n[0])/(E.e-E.n[0])),end:r}));
        if(abort) return; if(!k) await wait(window.__p5Gap||3,'Yana bir marta'); } }
    if(abort) return; exDone=true; chk.fill(true); T.ex.forEach(E=>E.qs.forEach(q=>noteAns(q,ans[q.id]))); saveBest(); results(T,ans,back); })(); }

/* ---------- Natija ---------- */
function results(T,ans,back){ const Q=T.ex.flatMap(E=>E.qs), sc=Q.filter(q=>ans[q.id]===q.a).length, wrong=Q.filter(q=>ans[q.id]!==q.a);
  const el=page(T.title+' · natija','Listening · Part 5',`<div class="k-card rs5"><span class="ring5" style="--p:${Math.round(sc/6*100)}"><b>${sc}<small>/ 6</small></b></span><span class="tx">${sc===6?"Hammasi to'g'ri.":sc>=4?"Yaxshi natija. Xatolarning tuzog'ini ko'rib chiqing.":"Har xatoni oching: qaysi tuzoqqa tushganingiz yozilgan."}</span></div>
   <div class="lst5">${(wrong.length?wrong:[]).concat(Q.filter(q=>ans[q.id]===q.a)).map(q=>{ const a=ans[q.id], ok=a===q.a, w=!ok&&a!=null?q.w[String(a)]:null;
     return `<button class="k-card rq" data-q="${q.id}"><span class="mk ${ok?'ok':'no'}">${ok?I.ok:ICN.x}</span><span class="tx">${qnum(q)}. ${esc(q.q)}<small>${ok?'To\'g\'ri: '+LET[q.a]:a==null?'Javob berilmadi · to\'g\'ri: '+LET[q.a]:`Siz: ${LET[a]} · to'g'ri: ${LET[q.a]} · <em>${esc(S.D.trap[w?w[0]:'gen'])}</em>`}</small></span><span style="opacity:.4;display:grid">${I.next}</span></button>`; }).join('')}</div>
   <div class="cta"><button class="k-btn k-gh" id="rB">Orqaga</button><button class="k-btn k-pri" id="rA">Mashqda qayta</button></div>`,back);
  $$(el,'[data-q]').forEach(b=>b.onclick=()=>explain(allQ().find(q=>q.id===b.dataset.q),ans[b.dataset.q]));
  $(el,'#rB').onclick=back; $(el,'#rA').onclick=()=>run(T,'prac',back); }

/* ---------- Izoh va matn ---------- */
function transcriptHTML(E,ev){ let off=0; return E.lines.map(([who,txt])=>{ const base=off; off+=txt.length+1;
  const h=txt.split(/(\s+)/).map((w,j,arr)=>{ if(!w.trim()) return w; const s=base+arr.slice(0,j).join('').length, e=s+w.length, inEv=(ev||[]).some(([x,y])=>s<y&&e>x);
    return `<span class="wd${inEv?' ev':''}" data-c="${s}">${esc(w)}</span>`; }).join('');
  return `<p>${who==='S'?'':`<b>${who==='W'?'Ayol':'Erkak'}</b>`}${h}</p>`; }).join(''); }
function karaoke(bx,E){ const S2=$$(bx,'.tx5 .wd'), C=S2.map(w=>+w.dataset.c), W=E.L.flatMap(l=>l[2]);
  return {tick:t=>{ let x=null; for(const w of W){ if(w[2]<=t) x=w; else break; } S2.forEach((s,j)=>s.classList.toggle('now',!!x&&C[j]<x[1]&&C[j]+s.textContent.length>x[0])); },end:()=>S2.forEach(s=>s.classList.remove('now'))}; }
function transcript(E){ sheet(`<h3>Extract ${E.i+1} · matn</h3><p class="tpn" style="margin:2px 0 10px">${esc(E.intro)}</p><div style="margin-bottom:10px"><button class="k-pl" id="tA">${I.play} Tinglash</button></div><div class="tx5">${transcriptHTML(E)}</div>`,
  bx=>{ $(bx,'#tA').onclick=()=>playRange(E.t.audio,E.s,E.e,karaoke(bx,E)); }); }
function explain(q,a){ const E=q.E;
  sheet(`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">${qnum(q)}-savol · ${esc(S.D.qt[q.qt]||'')}</div><h3>${esc(q.q)}</h3>
   ${q.o.map((o,j)=>`<div class="tw${j===q.a?' ok':''}"><span class="L">${LET[j]}</span><span>${j!==q.a&&q.w[j]?`<small>${esc(S.D.trap[q.w[j][0]])}${j===a?' · siz shuni tanladingiz':''}</small>`:''}<b style="font-weight:700">${esc(o)}</b><br>${esc(j===q.a?q.why:(q.w[j]||['',''])[1])}</span></div>`).join('')}
   <div class="k-row" style="display:flex;gap:8px;margin:12px 0 8px"><button class="k-pl" id="xE">${I.play} Dalil</button><button class="k-pl" id="xA">${I.play} Butun extract</button></div>
   <div class="tx5">${transcriptHTML(E,evRange(q))}</div>`,bx=>{ const K=karaoke(bx,E); const W=evWords(q);
    $(bx,'#xE').onclick=()=>playRange(E.t.audio,Math.max(0,W[0][2]-.35),W[W.length-1][3]+.35,K);
    $(bx,'#xA').onclick=()=>playRange(E.t.audio,E.s,E.e,K); }); }

/* ---------- Darslar: savol turi → tushuntirish → shu turdagi savollar ---------- */
function lessons(back){ const qa=store().qa||{};
  const el=page('Savol turlari','Listening · Part 5',`<div class="lst5">${LESS.map(([k,t,s])=>{ const Q=allQ().filter(q=>q.qt===k), ok=Q.filter(q=>qa[q.id]===1).length;
    return `<button class="k-card lt5" data-l="${k}"><span class="tx"><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="pc${ok===Q.length?' ok':''}">${ok}/${Q.length}</span></button>`; }).join('')}</div>
   <p class="tpn" style="margin:0;flex:none">Har dars: qisqa tushuntirish, keyin testlardagi shu turdagi savollar — extract bilan, darhol izoh.</p>`,back);
  $$(el,'[data-l]').forEach(b=>b.onclick=()=>lesson(b.dataset.l,()=>lessons(back))); }
function lesson(k,back){ const L=LESS.find(x=>x[0]===k), Q=shuffle(allQ().filter(q=>q.qt===k));
  const el=page(L[1],'Dars',`<div class="k-card lsn"><div class="k">Savol turi</div><h3>${esc(L[1])}</h3><div class="bxx"><dl>${L[3].map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div>
   <button class="k-btn k-pri" id="lG" style="flex:none">Mashq: ${Q.length} ta savol ${I.next}</button>`,back);
  $(el,'#lG').onclick=()=>single(Q,0,0,L[1],back); }
function single(Q,i,sc,title,back){ if(i>=Q.length){ const el=page(title,'Dars',`<div class="k-card rs5"><span class="ring5" style="--p:${Math.round(sc/Q.length*100)}"><b>${sc}<small>/ ${Q.length}</small></b></span><span class="tx">${sc===Q.length?"Bu savol turini o'zlashtirdingiz.":"Xatolar bo'lgan savollarga testda yana duch kelasiz."}</span></div><div class="grow"></div><div class="cta"><button class="k-btn k-pri" id="sB">Darslarga qaytish</button></div>`,back); $(el,'#sB').onclick=back; return; }
  const q=Q[i], E=q.E, st={}; let a=null, ch=false;
  const el=page(title,`${i+1} / ${Q.length} · ${E.t.title}, extract ${E.i+1}`,`<div id="eP"></div><div class="k-card qa5" id="eQ"></div><div class="cta" id="eC"></div>`,()=>{ back(); });
  $(el,'#eP').innerHTML=playerHTML(E,{}); bindPlayer(el,E,st);
  const draw=()=>{ $(el,'#eQ').innerHTML=qHTML(q,a,ch,{num:i+1}); bindQ($(el,'#eQ'),(id,j)=>{ a=j; draw(); });
    $(el,'#eC').innerHTML=ch?`<button class="k-btn k-pri" id="cN">${i<Q.length-1?'Keyingi savol':'Yakunlash'} ${I.next}</button>`:`<button class="k-btn k-pri" id="cK" ${a==null?'disabled':''}>${a==null?'Avval tinglang va tanlang':'Tekshirish'}</button>`;
    const k=$(el,'#cK'); if(k) k.onclick=()=>{ stopAudio(); ch=true; noteAns(q,a); if(a===q.a){ sc++; xp(1); } draw(); };
    const n=$(el,'#cN'); if(n) n.onclick=()=>single(Q,i+1,sc,title,back); };
  draw(); }

/* ---------- Tuzoq mashqi: noto'g'ri variant + to'g'ri javob → tuzoq turini toping ---------- */
function trapDrill(back){ const pool=shuffle(allQ().flatMap(q=>Object.entries(q.w).map(([j,w])=>({q,j:+j,w})))).slice(0,10); let i=0, sc=0;
  const el=page('Tuzoq mashqi','Listening · Part 5',`<div class="dpr"><i></i></div><div class="k-card trq" id="tQ"></div><div class="cta" id="tC"></div>`,back);
  const draw=()=>{ $(el,'.dpr i').style.width=(i/pool.length*100)+'%';
    if(i>=pool.length){ const d=store(); d.trapBest=Math.max(d.trapBest||0,sc); save(d); xp(sc);
      $(el,'#tQ').innerHTML=`<div class="dend"><b>${sc}/${pool.length}</b><p>${sc>=8?"Tuzoqlarni yaxshi taniysiz.":"Tuzoq nomlarini «Savol turlari» darslarida qayta ko'ring."}</p></div>`;
      $(el,'#tC').innerHTML=`<button class="k-btn k-gh" id="tB">Orqaga</button><button class="k-btn k-pri" id="tA">Yana 10 ta</button>`; $(el,'#tB').onclick=back; $(el,'#tA').onclick=()=>trapDrill(back); return; }
    const x=pool[i], ks=Object.keys(S.D.trap), opts=shuffle([x.w[0],...shuffle(ks.filter(k=>k!==x.w[0])).slice(0,2)]); let done=false;
    $(el,'#tQ').innerHTML=`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">${i+1} / ${pool.length} · ${esc(x.q.E.intro.replace(/^You will hear /,''))}</div><p class="qq">${esc(x.q.q)}</p>
      <div class="pair"><div class="r"><small>To'g'ri javob</small>${esc(x.q.o[x.q.a])}</div><div class="w"><small>Noto'g'ri variant</small>${esc(x.q.o[x.j])}</div></div>
      <div><button class="k-pl" id="tE">${I.play} Dalilni eshitish</button></div>
      <p class="ask">Bu variant nega noto'g'ri?</p><div class="k-opts">${opts.map(k=>`<button class="k-opt" data-k="${k}">${esc(S.D.trap[k])}</button>`).join('')}</div><div id="tF"></div>`;
    $(el,'#tC').innerHTML='';
    $(el,'#tE').onclick=()=>playEv(x.q);
    $$(el,'#tQ .k-opt').forEach(b=>b.onclick=()=>{ if(done) return; done=true; const ok=b.dataset.k===x.w[0]; if(ok) sc++;
      $$(el,'#tQ .k-opt').forEach(y=>{ y.disabled=true; if(y.dataset.k===x.w[0]) y.classList.add('right'); }); if(!ok) b.classList.add('wrong');
      $(el,'#tF').innerHTML=`<div class="fx5"><span class="tg5${ok?' ok':''}">${ok?"To'g'ri":esc(S.D.trap[x.w[0]])}</span>${esc(x.w[1])}</div>`; const Q=$(el,'#tQ'); Q.scrollTop=Q.scrollHeight;
      $(el,'#tC').innerHTML=`<button class="k-btn k-pri" id="tN">${i<pool.length-1?'Keyingisi':'Natija'} ${I.next}</button>`; $(el,'#tN').onclick=()=>{ stopAudio(); i++; draw(); }; }); };
  draw(); }

window.WDMLP5={open,close};
})();
