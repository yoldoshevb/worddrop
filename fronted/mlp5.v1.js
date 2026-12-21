/* =====================================================================
   WordDrop — Multilevel Listening · Part 5 — v1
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
`;
function css(){ const o=document.getElementById('skCss'); if(o&&o.dataset.v==='3') return; if(o) o.remove(); const s=document.createElement('style'); s.id='skCss'; s.dataset.v='3'; s.textContent=CSS; document.head.appendChild(s);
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
   LISTENING PART 5 — 3 extract × 2 savol, ikki marta eshitiladi
   ===================================================================== */
const P5CSS=`
.skz .p5r{display:flex;align-items:center;gap:14px;width:100%;border:0;text-align:left;padding:14px 16px;flex:none}
.skz .p5r .nn5{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--wsoft);color:var(--wb);font-weight:800;font-size:15px;flex:none}
.skz .p5r .nn5.ok{background:rgba(22,163,74,.13);color:var(--wok)}
.skz .p5r .tt5{flex:1;min-width:0}.skz .p5r .tt5 b{display:block;font-size:15.5px;font-weight:800}.skz .p5r .tt5 small{display:block;font-size:12.5px;color:var(--w5);font-weight:600;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.skz .p5r .scr5{font-size:14px;font-weight:800;color:var(--w5);flex:none}.skz .p5r .scr5.ok{color:var(--wok)}
.skz .p5l{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.skz .trp{display:flex;align-items:center;gap:12px;padding:12px 14px;flex:none}
.skz .trp .tb{flex:1;min-width:0;line-height:1.35}.skz .trp b{display:block;font-size:14px;font-weight:800}.skz .trp small{display:block;font-size:12.5px;color:var(--w5)}
.skz .trp .bar2{width:64px;height:6px;border-radius:3px;background:var(--wln);overflow:hidden;flex:none}.skz .trp .bar2 i{display:block;height:100%;background:#D9485F}
.skz .x5{flex:1;min-height:0;padding:16px;display:flex;flex-direction:column;overflow-y:auto}
.skz .x5 .in{font-family:var(--serif);font-style:italic;font-size:15.5px;line-height:1.45;color:var(--w7);margin:0 0 12px}
.skz .q5{margin-bottom:14px}.skz .q5:last-child{margin-bottom:0}
.skz .q5 .qq{font-weight:700;font-size:15px;line-height:1.4;margin:0 0 8px;display:flex;gap:8px}.skz .q5 .qq i{font-style:normal;color:var(--wb);font-weight:800}
.skz .o5{display:flex;gap:10px;align-items:center;width:100%;border:0;text-align:left;border-radius:13px;padding:10px 12px;margin-bottom:6px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);font-size:14.5px;line-height:1.35;color:var(--ink)}
.skz .o5 .L{width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;font-size:12.5px;font-weight:800;background:var(--wsur);box-shadow:inset 0 0 0 1.5px var(--wln)}
.skz .o5.sel{box-shadow:inset 0 0 0 2px var(--wb);background:var(--wsoft)}.skz .o5.sel .L{background:var(--wb);color:#fff;box-shadow:none}
.skz .o5.right{box-shadow:inset 0 0 0 2px var(--wok);background:rgba(22,163,74,.1)}.skz .o5.right .L{background:var(--wok);color:#fff;box-shadow:none}
.skz .o5.wrong{box-shadow:inset 0 0 0 2px #E4484E;background:rgba(228,72,78,.08)}.skz .o5.wrong .L{background:#E4484E;color:#fff;box-shadow:none}
.skz .o5:disabled{cursor:default}
.skz .why5{display:inline-flex;align-items:center;gap:2px;border:0;background:transparent;color:var(--wb);font-weight:700;font-size:13.5px;padding:2px 0 0}
.skz .ply{display:flex;align-items:center;gap:10px;flex:none;min-height:56px}
.skz .ply .pb2{width:52px;height:52px;border-radius:50%;border:0;background:var(--wb);color:#fff;display:grid;place-items:center;flex:none;box-shadow:0 10px 20px -10px rgba(47,111,237,.9)}
.skz .ply .tr2{flex:1;min-width:0}.skz .ply .tr2 b{display:block;font-size:13.5px;font-weight:700}.skz .ply .tr2 small{display:block;font-size:12px;color:var(--w5);font-weight:600}
.skz .ply .bar3{height:5px;border-radius:3px;background:var(--wln);overflow:hidden;margin:6px 0 4px}.skz .ply .bar3 i{display:block;height:100%;background:var(--wb);width:0}
.skz .ply .sm{border:0;border-radius:11px;min-width:44px;height:40px;background:var(--wsur);box-shadow:var(--shd);font-size:13px;font-weight:800;flex:none}
.skz .ply .ck2{border:0;border-radius:14px;height:44px;padding:0 16px;background:var(--wb);color:#fff;font-weight:800;font-size:14.5px;flex:none}.skz .ply .ck2:disabled{opacity:.4}
.skz .tx5 p{margin:0 0 8px;font-family:var(--serif);font-size:15.5px;line-height:1.6}.skz .tx5 p b{font-family:'Inter',sans-serif;font-size:12px;font-weight:800;color:var(--w5);margin-right:6px}
.skz .tx5 .ev{background:rgba(250,204,21,.35);border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.skz .tx5 .wd.now{color:var(--wb);text-decoration:underline;text-underline-offset:4px}
.skz .tw{display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--wln);font-size:14px;line-height:1.45}.skz .tw:first-of-type{border-top:0}
.skz .tw .L{width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;font-size:12.5px;font-weight:800;background:var(--bg,#F6F8FC)}
.skz .tw.ok .L{background:var(--wok);color:#fff}.skz .tw small{display:block;font-size:11.5px;font-weight:800;color:#D9485F;margin-bottom:1px}
.skz .rs5{display:flex;align-items:baseline;gap:12px;flex:none}.skz .rs5 b{font-size:52px;font-weight:800;letter-spacing:-.03em;color:var(--wb);line-height:1}.skz .rs5 span{font-size:14.5px;color:var(--w7);line-height:1.5}
.skz .rq{display:flex;align-items:center;gap:12px;width:100%;border:0;text-align:left;background:var(--bg,#F6F8FC);border-radius:14px;padding:10px 12px;flex:none}
.skz .rq .mm5{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:none;color:#fff}.skz .rq .mm5.ok{background:var(--wok)}.skz .rq .mm5.no{background:#E4484E}
.skz .rq .tt5{flex:1;min-width:0;font-size:14px;line-height:1.35}.skz .rq .tt5 small{display:block;font-size:12px;color:var(--w5)}
.skz .k-ex .x5r{width:100%;text-align:left}
`;
function css5(){ css(); if(document.getElementById('p5Css')) return; const s=document.createElement('style'); s.id='p5Css'; s.textContent=P5CSS; document.head.appendChild(s); }
const LET='ABC';
const S={el:null,D:null,view:null};
async function open(){ css5(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='skz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdp5:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Part 5','Listening')+`<div class="sc"><div class="k-pg"><div class="k-empty">Yuklanmoqda…</div></div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  try{ S.D=S.D||await (await fetch(BASE+'tests.v1.json')).json(); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  if(S.el===el) home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ stopAudio(); if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub){ return `<div class="top"><button class="ib" data-back aria-label="Orqaga">${I.back}</button><div class="tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div></div>`; }
function page(title,sub,body,back){ kill(); const el=S.el; el.innerHTML=top(title,sub)+`<div class="sc"><div class="k-pg">${body}</div></div>`; $(el,'[data-back]').onclick=back; return el; }
function sheet(html,bind){ const s=document.createElement('div'); s.className='sht'; s.innerHTML=`<div class="k-bd"><div class="hdl"></div><div class="k-bx">${html}</div></div>`; S.el.appendChild(s);
  const cl=()=>{ stopAudio(); s.remove(); }; s.onclick=e=>{ if(e.target===s) cl(); }; if(bind) bind($(s,'.k-bx'),cl); return cl; }
const segH=(tabs,cur)=>`<div class="seg">${tabs.map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===cur}">${n}</button>`).join('')}</div>`;
const full=E=>E.lines.map(l=>l[1]).join(' ');

/* tuzoq profili: qaysi tuzoqqa ko'p tushasiz */
function trapStats(){ const d=store(), t=d.trap||{}, all=Object.values(t).reduce((a,b)=>a+b,0); return {t,all}; }
function home(tab){ tab=tab||'t'; const d=store(), best=d.best||{};
  const el=page('Part 5','Listening',`<div class="k-hd"><h1>Part 5</h1></div>`+segH([['t','Testlar'],['u','Usul'],['p','Tuzoqlarim']],tab)+`<div id="hB" class="grow" style="display:flex;flex-direction:column;gap:10px"></div>`,()=>close());
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>home(b.dataset.tab)); const B=$(el,'#hB');
  if(tab==='t'){
    B.innerHTML=`<div class="p5l">${S.D.tests.map((t,i)=>{ const b=best[t.id]; return `<button class="k-card p5r" data-t="${i}"><span class="nn5${b===6?' ok':''}">${i+1}</span><span class="tt5"><b>${esc(t.title)}</b><small>${t.ex.map(e=>esc(e.intro.replace(/^You will hear /,'').replace(/\.$/,''))).join(' · ')}</small></span><span class="scr5${b===6?' ok':''}">${b!=null?b+'/6':''}</span></button>`; }).join('')}</div>
     <p class="tpn" style="margin:0;flex:none">Har test: 3 extract, 6 savol. «Mashq» — to'xtatib, qayta tinglab, darhol izoh. «Imtihon» — haqiqiy tartib, ikki marta.</p>`;
    $$(B,'[data-t]').forEach(b=>b.onclick=()=>{ const t=S.D.tests[+b.dataset.t];
      sheet(`<h3>${esc(t.title)}</h3><p class="tpn" style="margin:4px 0 14px">${t.ex.map((e,i)=>`${i+1}. ${esc(e.intro)}`).join('<br>')}</p>
        <div style="display:grid;gap:8px"><button class="k-btn k-pri" data-m="x">Imtihon rejimi · ikki marta, to'xtamaydi</button><button class="k-btn k-gh" data-m="p">Mashq rejimi · pauza va izohlar</button></div>`,(bx,cl)=>{
        $$(bx,'[data-m]').forEach(m=>m.onclick=()=>{ cl(); run(t,m.dataset.m==='x'?'exam':'prac',()=>home('t')); }); }); });
    return; }
  if(tab==='u'){ pager5(B,0); return; }
  const {t,all}=trapStats(); const ks=Object.keys(S.D.trap).sort((a,b)=>(t[b]||0)-(t[a]||0));
  B.innerHTML=all?`<p class="tpn" style="margin:0;flex:none">Noto'g'ri javoblaringiz qaysi tuzoqdan kelgani (${all} ta xato):</p><div class="p5l">${ks.map(k=>`<div class="k-card trp"><span class="tb"><b>${esc(S.D.trap[k])}</b><small>${t[k]||0} marta</small></span><span class="bar2"><i style="width:${Math.round((t[k]||0)/all*100)}%"></i></span></div>`).join('')}</div>
    <p class="tpn" style="margin:0;flex:none">Eng ko'p tushgan tuzog'ingizni «Usul» bo'limida qayta o'qing.</p>`
   :`<div class="k-empty">Bir nechta test ishlaganingizdan keyin bu yerda qaysi tuzoqlarga ko'p tushishingiz ko'rinadi.</div>`; }
function pager5(B,i){ const M=S.D.method, m=M[i];
  B.innerHTML=`<div class="k-card pgr"><div class="k-k">${i+1} / ${M.length}</div><h3>${esc(m[0])}</h3><div class="k-bx"><p>${esc(m[1])}</p><div class="qq" style="font-weight:700;font-size:15px;margin:2px 0 10px">${esc(m[2][0])}</div><div class="k-opts">${m[2][1].map((x,j)=>`<button class="k-opt" data-j="${j}">${esc(x)}</button>`).join('')}</div><div id="mF"></div></div></div>
   <div class="pnav"><button class="ar rb" data-n="-1" ${i?'':'disabled'} aria-label="Oldingi">${I.back}</button><div class="dots">${M.map((x,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><button class="ar rb" data-n="1" ${i<M.length-1?'':'disabled'} aria-label="Keyingi">${I.next}</button></div>`;
  $$(B,'[data-n]').forEach(b=>b.onclick=()=>pager5(B,i+ +b.dataset.n));
  $$(B,'.k-opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===m[2][2]; $$(B,'.k-opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===m[2][2]) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
    $(B,'#mF').innerHTML=`<div class="k-fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${esc(m[2][3])}</div>`; }); }

/* Test: practice (prac) yoki exam */
function run(T,mode,back){ const ans=[[null,null],[null,null],[null,null]], chk=[false,false,false]; let ei=0, playing=false, pos=null, exDone=false, abort=false;
  const el=page(T.title+(mode==='exam'?' · Imtihon':' · Mashq'),'Listening · Part 5',`<div class="tabs" id="eT"></div><div class="k-card x5" id="eC"></div><div class="ply" id="eP"></div>`,()=>{ abort=true; back(); });
  S.view={destroy(){ abort=true; }};
  const tabs=()=>{ $(el,'#eT').innerHTML=T.ex.map((e,i)=>`<button data-e="${i}" aria-pressed="${i===ei}" ${mode==='exam'&&!exDone?'disabled':''}>${i+1}<small>${ans[i].filter(x=>x!=null).length}/2</small></button>`).join('');
    $$(el,'#eT button').forEach(b=>b.onclick=()=>{ stopAudio(); playing=false; pos=null; ei=+b.dataset.e; draw(); }); };
  const draw=()=>{ tabs(); const E=T.ex[ei];
    $(el,'#eC').innerHTML=`<p class="in">${esc(E.intro)}</p>${E.qs.map((q,k)=>`<div class="q5"><p class="qq"><i>${24+ei*2+k}</i>${esc(q.q)}</p>${q.o.map((o,j)=>{ const sel=ans[ei][k]===j; const c=chk[ei]?(j===q.a?' right':sel?' wrong':''):(sel?' sel':''); return `<button class="o5${c}" data-k="${k}" data-j="${j}" ${chk[ei]?'disabled':''}><span class="L">${LET[j]}</span><span>${esc(o)}</span></button>`; }).join('')}${chk[ei]?`<button class="why5" data-w="${k}">Nega ${LET[q.a]}? Dalil va tuzoqlar ${I.next}</button>`:''}</div>`).join('')}`;
    $$(el,'#eC .o5').forEach(b=>b.onclick=()=>{ ans[ei][+b.dataset.k]=+b.dataset.j; draw(); });
    $$(el,'#eC [data-w]').forEach(b=>b.onclick=()=>explain(T,ei,+b.dataset.w,ans[ei][+b.dataset.w]));
    if(mode==='prac') player(); };
  const player=()=>{ const E=T.ex[ei], P=$(el,'#eP'), dur=E.e-E.n[0];
    P.innerHTML=`<button class="pb2" id="pP" aria-label="Tinglash">${playing?I.pause:I.play}</button><div class="tr2"><b>Extract ${ei+1}</b><div class="bar3"><i id="pB"></i></div><small id="pT">${pos!=null?Math.round(pos-E.n[0]):0} / ${Math.round(dur)} s</small></div>
      <button class="sm" id="pR" aria-label="5 soniya orqaga">−5</button><button class="ck2" id="pC" ${ans[ei].some(x=>x==null)||chk[ei]?'disabled':''}>${chk[ei]?'Tekshirildi':'Tekshirish'}</button>`;
    const upd=t=>{ pos=t; $(P,'#pB').style.width=Math.min(100,(t-E.n[0])/dur*100)+'%'; $(P,'#pT').textContent=`${Math.round(t-E.n[0])} / ${Math.round(dur)} s`; };
    if(pos!=null) upd(pos);
    const go=from=>{ playing=true; $(P,'#pP').innerHTML=I.pause; playRange(T.audio,from,E.e,{tick:upd,end:()=>{ playing=false; pos=null; $(P,'#pP').innerHTML=I.play; upd(E.e); }}); };
    $(P,'#pP').onclick=()=>{ if(playing){ stopAudio(); playing=false; $(P,'#pP').innerHTML=I.play; } else go(pos!=null&&pos<E.e-.5?pos:E.n[0]); };
    $(P,'#pR').onclick=()=>{ const f=Math.max(E.n[0],(pos||E.n[0])-5); if(playing) go(f); else upd(f); };
    $(P,'#pC').onclick=()=>{ stopAudio(); playing=false; chk[ei]=true; T.ex[ei].qs.forEach((q,k)=>noteTrap(q,ans[ei][k])); draw();
      if(chk.every(Boolean)) finish(); }; };
  const finish=()=>{ const sc=T.ex.reduce((a,E,i)=>a+E.qs.filter((q,k)=>ans[i][k]===q.a).length,0); const d=store(); d.best=d.best||{}; d.best[T.id]=Math.max(d.best[T.id]||0,sc); save(d); xp(sc);
    if(mode==='exam') results(T,ans,back); else $(el,'#eP').innerHTML=`<button class="k-btn k-gh" style="flex:1" id="fB">Testlar</button><button class="k-btn k-pri" style="flex:1" id="fR">Natija: ${sc}/6</button>`,$(el,'#fB').onclick=back,$(el,'#fR').onclick=()=>results(T,ans,back); };
  draw();
  if(mode==='exam') (async()=>{ const P=$(el,'#eP'); const say=(b,s)=>{ P.innerHTML=`<div class="tr2" style="flex:1"><b>${b}</b><div class="bar3"><i id="pB"></i></div><small id="pT">${s||''}</small></div>`; };
    const wait=sec=>new Promise(r=>{ const t0=performance.now(); const iv=setInterval(()=>{ if(abort){ clearInterval(iv); return r(); } const s=(performance.now()-t0)/1000; const b=$(P,'#pB'); if(b) b.style.width=Math.min(100,s/sec*100)+'%'; const tt=$(P,'#pT'); if(tt) tt.textContent=Math.max(0,Math.ceil(sec-s))+' s'; if(s>=sec){ clearInterval(iv); r(); } },200); });
    for(let i=0;i<3&&!abort;i++){ ei=i; draw(); const E=T.ex[i];
      say(`Extract ${i+1} · savollarni o'qing`); await wait(window.__p5Read||15); if(abort) return;
      for(let k=0;k<2&&!abort;k++){ say(`Extract ${i+1} · ${k?'ikkinchi':'birinchi'} marta`);
        await new Promise(r=>playRange(T.audio,E.n[0],E.e,{tick:t=>{ const b=$(P,'#pB'); if(b) b.style.width=Math.min(100,(t-E.n[0])/(E.e-E.n[0])*100)+'%'; },end:r}));
        if(abort) return; if(!k){ say(`Extract ${i+1}`,'yana bir marta…'); await wait(window.__p5Gap||3); } } }
    if(abort) return; exDone=true; T.ex.forEach((E,i)=>{ chk[i]=true; E.qs.forEach((q,k)=>noteTrap(q,ans[i][k])); }); finish(); })();
}
function noteTrap(q,a){ if(a==null||a===q.a) return; const w=q.w[String(a)]; if(!w) return; const d=store(); d.trap=d.trap||{}; d.trap[w[0]]=(d.trap[w[0]]||0)+1; save(d); }
function results(T,ans,back){ const rows=[]; T.ex.forEach((E,i)=>E.qs.forEach((q,k)=>rows.push([i,k,q,ans[i][k]]))); const sc=rows.filter(r=>r[3]===r[2].a).length;
  const el=page(T.title+' · Natija','Listening · Part 5',`<div class="k-card x5" style="gap:8px"><div class="rs5"><b>${sc}/6</b><span>${sc>=5?"Zo'r natija — imtihonda ham shunday.":sc>=3?"Yaxshi. Xatolar ostidagi tuzoqni o'qing.":"Har xatoning izohini oching — qaysi tuzoq ekanini ko'ring."}</span></div>
   ${rows.map(([i,k,q,a])=>`<button class="rq" data-i="${i}" data-k="${k}"><span class="mm5 ${a===q.a?'ok':'no'}">${a===q.a?I.ok:SV('<path d="M7 7l10 10M17 7L7 17"/>',14)}</span><span class="tt5">${24+i*2+k}. ${esc(q.q)}<small>${a==null?'Javob berilmadi':'Siz: '+LET[a]}${a!==q.a?' · To\'g\'ri: '+LET[q.a]:''}${a!=null&&a!==q.a&&q.w[a]?' · '+esc(S.D.trap[q.w[a][0]]):''}</small></span><span style="opacity:.4;display:grid">${I.next}</span></button>`).join('')}</div>
   <div class="dock" style="min-height:52px"><button class="k-btn k-gh" style="flex:1" id="rB">Testlar</button><button class="k-btn k-pri" style="flex:1" id="rA">Mashqda qayta</button></div>`,back);
  $$(el,'.rq').forEach(b=>b.onclick=()=>explain(T,+b.dataset.i,+b.dataset.k,ans[+b.dataset.i][+b.dataset.k]));
  $(el,'#rB').onclick=back; $(el,'#rA').onclick=()=>run(T,'prac',back); }
/* Izoh: dalil (matnda sariq) + karaoke + har variant nega */
function explain(T,ei,k,a){ const E=T.ex[ei], q=E.qs[k], F=full(E);
  const ev=[]; q.key.split(' / ').forEach(p=>{ const i=F.indexOf(p); if(i>=0) ev.push([i,i+p.length]); });
  let off=0; const lines=E.lines.map(([who,txt])=>{ const base=off; off+=txt.length+1;
    const h=txt.split(/(\s+)/).map((w,j,arr)=>{ if(!w.trim()) return w; const s=base+arr.slice(0,j).join('').length, e=s+w.length, inEv=ev.some(([x,y])=>s<y&&e>x);
      return `<span class="wd${inEv?' ev':''}" data-c="${s}">${esc(w)}</span>`; }).join('');
    return `<p><b>${who==='S'?'':who==='W'?'Ayol':'Erkak'}</b>${h}</p>`; }).join('');
  const W=E.L.flatMap(l=>l[2]), evW=W.filter(w=>ev.some(([x,y])=>w[0]<y&&w[1]>x));
  sheet(`<div class="k-k" style="font-size:13px;font-weight:700;color:var(--w5)">${24+ei*2+k}-savol · ${esc(S.D.qt[q.qt]||'')}</div><h3>${esc(q.q)}</h3>
   ${q.o.map((o,j)=>`<div class="tw${j===q.a?' ok':''}"><span class="L">${LET[j]}</span><span>${j!==q.a&&q.w[j]?`<small>${esc(S.D.trap[q.w[j][0]])}${j===a?' · siz shuni tanladingiz':''}</small>`:''}<b style="font-weight:700">${esc(o)}</b><br>${esc(j===q.a?q.why:(q.w[j]||['',''])[1])}</span></div>`).join('')}
   <div class="k-row" style="display:flex;gap:8px;margin:12px 0 8px"><button class="k-pl" id="xE" ${evW.length?'':'disabled'}>${I.play} Dalilni eshitish</button><button class="k-pl" id="xA">${I.play} Butun extract</button></div>
   <div class="tx5">${lines}</div>`,bx=>{
    const S2=$$(bx,'.tx5 .wd'), C=S2.map(w=>+w.dataset.c);
    const kar=t=>{ let x=null; for(const w of W){ if(w[2]<=t) x=w; else break; } S2.forEach((s,j)=>s.classList.toggle('now',!!x&&C[j]<x[1]&&C[j]+s.textContent.length>x[0])); };
    const off2=()=>S2.forEach(s=>s.classList.remove('now'));
    $(bx,'#xE').onclick=()=>playRange(T.audio,Math.max(0,evW[0][2]-.3),evW[evW.length-1][3]+.3,{tick:kar,end:off2});
    $(bx,'#xA').onclick=()=>playRange(T.audio,E.s,E.e,{tick:kar,end:off2}); }); }

window.WDMLP5={open,close};
})();
