/* =====================================================================
   WordDrop — Multilevel Writing · Task 1.1 · Task 1.2 · Part 2 — v1
   ---------------------------------------------------------------------
   Tuzilma (listening kursidan farqli — markazda yozish stoli):
     Bosh sahifa: imtihon varag'i xaritasi (Part 1: bitta xat → 1.1 / 1.2, Part 2: forum posti),
                  60 daqiqalik to'liq mashq, baholash, mashqlar, iboralar, qoralamalar.
     Ustaxona (har topshiriq): Tuzilish (skelet + rangli namuna anatomiyasi, 1.2 da savollarni topish),
                  Iboralar, Yozish (6 ta topshiriq).
     Yozish stoli: topshiriq + javob talab qiladigan nuqtalar, varaq ko'rinishidagi maydon,
                  so'z o'lchagich, jonli «imtihonchi ko'zi» tekshiruvlari, iboralarni kursorga qo'yish,
                  namuna bilan solishtirish, o'zini 0–5 baholash, AI tekshiruv (Pro / admin).
     Mashqlar: xatolar klinikasi (xato so'zni toping), rasmiy/norasmiy, rasmiylashtirish,
                  pozitsiya, bog'lovchilar.
   Format: UZBMB «Yozma ish yangi format namuna» (2025-yil oktabr). Ma'lumot: ml-wr/data.v1.json
           (tools/mlwr_content.py). Saqlash: localStorage wd_mlwr_v1.
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLWr) return;
const LS='wd_mlwr_v1', BASE='ml-wr/', HASH='#mlwr';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const words=s=>(String(s||'').match(/[A-Za-z0-9'’-]+/g)||[]).length;
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function store(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function save(d){ try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){} }
function xp(n){ if(!n) return; try{ if(typeof addXP==='function') addXP(n); }catch(e){} }

const SV=(p,w)=>`<svg viewBox="0 0 24 24" width="${w||20}" height="${w||20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={
  back:SV('<path d="M15 18l-6-6 6-6"/>',22), next:SV('<path d="M9 18l6-6-6-6"/>',18),
  ok:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>',16), warn:SV('<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',16),
  mail:SV('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'), chat:SV('<path d="M4 5h16v11H9l-5 4z"/>'),
  clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',18), copy:SV('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',16),
  plus:SV('<path d="M12 5v14M5 12h14"/>',16), x:SV('<path d="M6 6l12 12M18 6 6 18"/>',18)
};
const TN={'1.1':'Task 1.1','1.2':'Task 1.2','2':'Part 2'};
const TD={'1.1':'Do\'stga xat','1.2':'Rasmiy xat','2':'Forum posti'};
const TW={'1.1':[40,60,50],'1.2':[120,150,135],'2':[180,200,190]};   // [min,max,ideal]
const TM={'1.1':10,'1.2':20,'2':30};
const TL={'1.1':'B1','1.2':'B2','2':'C1'};

/* =====================================================================
   CSS
   ===================================================================== */
const CSS=`
.wrz{position:fixed;inset:0;z-index:3700;background:var(--bg,#F6F8FC);color:var(--i9,#12172B);font-family:'Inter',system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;
 --wb:var(--b6,#2F6FED);--wsoft:var(--b1,#E8F0FF);--wsur:var(--sur,#fff);--wln:var(--line,#E5E9F2);--w5:var(--i5,#6B7488);--w7:var(--i7,#31384F);--wok:#16A34A;--wwarn:#D97706;
 --paper:#FFFDF7;--rule:rgba(47,111,237,.10);--margin:rgba(228,72,78,.28);--shd:0 1px 2px rgba(18,23,43,.05),0 10px 26px -16px rgba(18,23,43,.22)}
body.dark .wrz{--paper:#1B1F2C;--rule:rgba(140,170,255,.09);--margin:rgba(255,120,120,.22);--shd:0 1px 2px rgba(0,0,0,.4),0 10px 26px -16px rgba(0,0,0,.6)}
.wrz *{box-sizing:border-box}
.wrz button{font:inherit;color:inherit;cursor:pointer}
.wrz-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px;background:var(--wsur);box-shadow:0 1px 0 var(--wln);flex:none;position:relative;z-index:2}
.wrz-ib{width:44px;height:44px;border:0;border-radius:12px;background:transparent;display:grid;place-items:center;flex:none}
.wrz-ib:hover{background:var(--wln)}
.wrz-tt{flex:1;min-width:0;line-height:1.2}
.wrz-tt small{display:block;font-size:12.5px;color:var(--w5);font-weight:600}
.wrz-tt b{display:block;font-size:17px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wrz-tr{font-size:14px;font-weight:700;color:var(--w5);padding:0 8px;display:flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums}
.wrz-tr.low{color:#E4484E}
.wrz-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.wrz-w{max-width:720px;margin:0 auto;padding:20px 16px calc(56px + env(safe-area-inset-bottom,0px))}
.wrz h2.wh{font-size:15px;font-weight:800;margin:28px 2px 10px;color:var(--w7)}
.wrz p.wp{font-size:14.5px;line-height:1.6;color:var(--w7);margin:6px 2px}
.wrz .wbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;border:0;border-radius:14px;font-size:15.5px;font-weight:700;background:var(--wsur);box-shadow:var(--shd)}
.wrz .wbtn.pri{background:var(--wb);color:#fff;box-shadow:0 3px 0 #1E4FC2}
.wrz .wbtn.pri:active{transform:translateY(2px);box-shadow:0 1px 0 #1E4FC2}
.wrz .wbtn:disabled{opacity:.45;cursor:default}
.wrz .wfull{width:100%}
/* ---- imtihon varag'i xaritasi ---- */
.wrz .mp{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:18px 16px 8px}
.wrz .mp-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 2px 12px}
.wrz .mp-h b{font-size:18px;font-weight:800}
.wrz .mp-h span{font-size:13px;color:var(--w5);font-weight:600}
.wrz .mp-part{position:relative;padding:0 0 10px}
.wrz .mp-part+.mp-part{border-top:1px dashed var(--wln);padding-top:14px}
.wrz .mp-src{display:flex;align-items:center;gap:12px;padding:4px 2px 8px}
.wrz .mp-src .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--wsoft);color:var(--wb);flex:none}
.wrz .mp-src b{display:block;font-size:14.5px}
.wrz .mp-src small{display:block;font-size:13px;color:var(--w5)}
.wrz .mp-br{position:relative;margin-left:21px;padding-left:22px}
.wrz .mp-br::before{content:'';position:absolute;left:0;top:-6px;bottom:30px;border-left:2px solid var(--wln)}
.wrz .mp-t{position:relative;width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:0;background:transparent;padding:10px 6px 10px 4px;border-radius:14px}
.wrz .mp-t::before{content:'';position:absolute;left:-22px;top:50%;width:18px;border-top:2px solid var(--wln)}
.wrz .mp-t:hover{background:color-mix(in srgb,var(--wln) 40%,transparent)}
.wrz .mp-n{font-size:22px;font-weight:800;letter-spacing:-.02em;color:var(--wb);width:46px;flex:none;font-variant-numeric:tabular-nums}
.wrz .mp-x{flex:1;min-width:0}
.wrz .mp-x b{display:block;font-size:15.5px;font-weight:700}
.wrz .mp-x small{display:block;font-size:13px;color:var(--w5);margin-top:1px}
.wrz .mp-m{text-align:right;flex:none;font-size:13px;color:var(--w5);font-weight:600;line-height:1.35}
.wrz .mp-m b{display:block;color:var(--i9,#12172B);font-size:14px}
.wrz .mp-f{font-size:13px;color:var(--w5);padding:10px 2px 6px;border-top:1px solid var(--wln);margin-top:4px}
/* ---- ro'yxatlar ---- */
.wrz .lg{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);overflow:hidden}
.wrz .lr{width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:0;background:transparent;padding:14px 14px}
.wrz .lg .lr+.lr{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .lr:hover{background:color-mix(in srgb,var(--wln) 35%,transparent)}
.wrz .lr .n{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:var(--wsoft);color:var(--wb);font-weight:800;font-size:14px;flex:none}
.wrz .lr .tx{flex:1;min-width:0}
.wrz .lr b{display:block;font-size:15.5px;font-weight:700}
.wrz .lr small{display:block;font-size:13px;color:var(--w5);margin-top:1px}
.wrz .lr .r{font-size:13px;font-weight:700;color:var(--w5);flex:none}
.wrz .lr .r.ok{color:var(--wok)}
.wrz .lr .ch{opacity:.45;flex:none;display:grid}
.wrz .mock{width:100%;display:flex;align-items:center;gap:16px;text-align:left;border:0;border-radius:20px;padding:18px 18px;background:var(--wb);color:#fff;box-shadow:0 14px 28px -16px rgba(47,111,237,.8);margin-top:14px}
.wrz .mock .tx{flex:1}.wrz .mock b{display:block;font-size:18px;font-weight:800}.wrz .mock small{display:block;font-size:13.5px;opacity:.85;margin-top:2px}
.wrz .mock .t{font-size:28px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
/* ---- segment ---- */
.wrz .seg{display:flex;gap:4px;background:color-mix(in srgb,var(--wln) 70%,transparent);border-radius:14px;padding:4px;margin-bottom:16px}
.wrz .seg button{flex:1;border:0;background:transparent;border-radius:10px;min-height:40px;font-size:14.5px;font-weight:700;color:var(--w5)}
.wrz .seg button[aria-pressed="true"]{background:var(--wsur);color:var(--i9,#12172B);box-shadow:0 1px 3px rgba(18,23,43,.12)}
/* ---- varaq ---- */
.wrz .paper{background:var(--paper);border-radius:6px 6px 18px 18px;box-shadow:var(--shd);padding:22px 18px 22px 30px;position:relative;
 background-image:linear-gradient(90deg,transparent 18px,var(--margin) 18px,var(--margin) 19.5px,transparent 19.5px),repeating-linear-gradient(transparent 0 29px,var(--rule) 29px 30px);background-position:0 0,0 14px;
 font-size:16px;line-height:30px}
.wrz .paper p{margin:0 0 0}
.wrz .paper p+p{margin-top:6px}
.wrz .seg-r{border-radius:4px;padding:2px 1px;cursor:pointer;transition:background .15s;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.wrz .seg-r.on{outline:2px solid currentColor;outline-offset:1px}
.wrz .rc-g,.wrz .rc-e{background:rgba(120,135,165,.16)}
.wrz .rc-o,.wrz .rc-p,.wrz .rc-st{background:rgba(47,111,237,.14)}
.wrz .rc-f,.wrz .rc-cn{background:rgba(234,120,40,.17)}
.wrz .rc-s,.wrz .rc-a1,.wrz .rc-r1{background:rgba(22,163,74,.15)}
.wrz .rc-a2,.wrz .rc-r2{background:rgba(139,92,246,.15)}
.wrz .rc-a3,.wrz .rc-cl{background:rgba(234,179,8,.22)}
.wrz .rc-q,.wrz .rc-c{background:rgba(20,184,166,.16)}
.wrz .dot{display:inline-block;width:10px;height:10px;border-radius:3px;flex:none}
.wrz .note{background:var(--wsur);border-radius:16px;box-shadow:var(--shd);padding:14px 16px;margin-top:12px;font-size:14.5px;line-height:1.55;min-height:74px}
.wrz .note b{display:flex;align-items:center;gap:8px;font-size:15px;margin-bottom:2px}
.wrz .note .dim{color:var(--w5)}
.wrz .skel{display:grid;gap:0;background:var(--wsur);border-radius:18px;box-shadow:var(--shd);overflow:hidden}
.wrz .sk{display:flex;align-items:center;gap:12px;padding:11px 14px;border:0;background:transparent;text-align:left;width:100%}
.wrz .sk+.sk{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .sk .tx{flex:1;min-width:0}.wrz .sk b{display:block;font-size:14.5px}.wrz .sk small{display:block;font-size:13px;color:var(--w5);line-height:1.45}
.wrz .sk .wn{font-size:12.5px;font-weight:700;color:var(--w5);flex:none}
.wrz .nav2{display:flex;justify-content:space-between;align-items:center;margin:12px 2px 0;font-size:13.5px;color:var(--w5);font-weight:600}
.wrz .nav2 button{border:0;background:transparent;color:var(--wb);font-weight:700;display:flex;align-items:center;gap:4px;padding:8px 0}
/* ---- kiruvchi xat ---- */
.wrz .inmail{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);padding:16px 16px 14px}
.wrz .inmail .ctx{font-size:13.5px;color:var(--w5);margin-bottom:10px;line-height:1.5}
.wrz .inmail .body{font-family:Georgia,'Times New Roman',serif;font-size:16px;line-height:1.55;white-space:pre-line}
.wrz .inmail .s{border-radius:4px;transition:background .15s}
.wrz .inmail.find .s{cursor:pointer}
.wrz .inmail .s.hit{background:rgba(22,163,74,.18)}
.wrz .inmail .s.miss{background:rgba(228,72,78,.14);text-decoration:line-through;text-decoration-color:rgba(228,72,78,.6)}
.wrz .inmail .ins{margin-top:12px;padding-top:12px;border-top:1px solid var(--wln);font-size:14.5px;line-height:1.55;color:var(--w7)}
.wrz .inmail .ins b{color:var(--i9,#12172B)}
.wrz .fcount{font-size:13.5px;font-weight:700;color:var(--w5);margin:10px 2px 0}
.wrz .fcount.done{color:var(--wok)}
/* ---- iboralar ---- */
.wrz .phg{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);overflow:hidden;margin-bottom:12px}
.wrz .phg h3{font-size:13.5px;font-weight:800;color:var(--w5);margin:0;padding:12px 14px 4px}
.wrz .ph{width:100%;display:flex;align-items:center;gap:12px;border:0;background:transparent;text-align:left;padding:10px 14px}
.wrz .ph+.ph{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .ph .tx{flex:1}.wrz .ph b{display:block;font-size:15px;font-weight:600}.wrz .ph small{display:block;font-size:13px;color:var(--w5)}
.wrz .ph .ic{opacity:.45;flex:none}
/* ---- yozish stoli ---- */
.wrz .ed-p{margin-bottom:12px}
.wrz .ed-p summary{list-style:none;cursor:pointer}
.wrz .ed-p summary::-webkit-details-marker{display:none}
.wrz .ed-ps{display:flex;align-items:center;gap:10px;font-size:14.5px;font-weight:700;padding:4px 2px 10px}
.wrz .ed-ps span{flex:1}.wrz .ed-ps small{font-weight:600;color:var(--wb)}
.wrz .pts{display:grid;gap:2px;margin:12px 0 0}
.wrz .pth{font-size:13px;font-weight:700;color:var(--w5);margin:0 2px 4px}
.wrz .pt{display:flex;align-items:flex-start;gap:10px;font-size:14px;line-height:1.45;color:var(--w7);padding:4px 2px}
.wrz .pt i{width:20px;height:20px;border-radius:7px;flex:none;display:grid;place-items:center;background:var(--wln);color:transparent;margin-top:-1px}
.wrz .pt.on i{background:var(--wok);color:#fff}
.wrz .pt.on{color:var(--i9,#12172B)}
.wrz textarea.ta{width:100%;min-height:270px;resize:none;border:0;outline:0;color:inherit;font:inherit;font-size:16.5px;line-height:30px;background:transparent;padding:0;margin:0;display:block}
.wrz .paper.ed{padding-top:14px;padding-bottom:14px}
.wrz .meter{display:flex;align-items:center;gap:12px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--w5)}
.wrz .meter .bar{flex:1;height:8px;border-radius:4px;background:var(--wln);position:relative;overflow:hidden}
.wrz .meter .bar .zone{position:absolute;top:0;bottom:0;background:rgba(22,163,74,.22)}
.wrz .meter .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--wb);transition:width .2s}
.wrz .meter .bar i.ok{background:var(--wok)}.wrz .meter .bar i.over{background:var(--wwarn)}
.wrz .meter b{color:var(--i9,#12172B);font-variant-numeric:tabular-nums}
.wrz .tools{display:flex;gap:8px;margin:12px 0 0;flex-wrap:wrap}
.wrz .tools button{border:0;background:var(--wsur);box-shadow:var(--shd);border-radius:12px;min-height:40px;padding:0 14px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px}
.wrz .tools button[aria-pressed="true"]{background:var(--wsoft);color:var(--wb);box-shadow:none}
.wrz .phbar{margin-top:10px;background:var(--wsur);border-radius:16px;box-shadow:var(--shd);padding:8px;max-height:240px;overflow:auto}
.wrz .phbar .gt{font-size:12.5px;font-weight:800;color:var(--w5);padding:8px 8px 4px}
.wrz .phbar button{display:block;width:100%;text-align:left;border:0;background:transparent;border-radius:10px;padding:8px 10px;font-size:14.5px}
.wrz .phbar button:hover{background:var(--wsoft)}
.wrz .eye{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);margin-top:14px;overflow:hidden}
.wrz .eye h3{font-size:14px;font-weight:800;margin:0;padding:14px 16px 6px;display:flex;justify-content:space-between}
.wrz .eye h3 small{font-weight:600;color:var(--w5);font-size:12.5px}
.wrz .ck{display:flex;gap:10px;padding:9px 16px;font-size:14px;line-height:1.45;color:var(--w7)}
.wrz .ck+.ck{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .ck .s{flex:none;width:20px;height:20px;border-radius:7px;display:grid;place-items:center;margin-top:0}
.wrz .ck.ok .s{background:rgba(22,163,74,.14);color:var(--wok)}
.wrz .ck.no .s{background:rgba(217,119,6,.14);color:var(--wwarn)}
.wrz .ck.ok{color:var(--w5)}
.wrz .ck b{color:var(--i9,#12172B);font-weight:700}
.wrz .acts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.wrz .acts .wbtn{padding:0 12px;font-size:14.5px}
.wrz .acts .wide{grid-column:1/-1}
/* ---- baholash ---- */
.wrz .mk{width:100%;display:flex;gap:14px;align-items:flex-start;text-align:left;border:0;background:transparent;padding:12px 14px}
.wrz .lg .mk+.mk{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .mk .v{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:18px;font-weight:800;background:var(--wsoft);color:var(--wb);flex:none}
.wrz .mk b{display:block;font-size:15px}.wrz .mk small{display:block;font-size:13.5px;line-height:1.5;color:var(--w5);margin-top:2px}
.wrz .mk[aria-pressed="true"]{background:var(--wsoft)}
.wrz .mk[aria-pressed="true"] .v{background:var(--wb);color:#fff}
.wrz .sum{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.wrz .sum div{background:var(--wsur);border-radius:16px;box-shadow:var(--shd);padding:14px 12px;text-align:center}
.wrz .sum b{display:block;font-size:24px;font-weight:800;letter-spacing:-.02em}
.wrz .sum small{display:block;font-size:12.5px;color:var(--w5);font-weight:600;margin-top:2px}
.wrz .tip{display:flex;gap:10px;font-size:14.5px;line-height:1.5;padding:10px 16px;color:var(--w7)}
.wrz .tip+.tip{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .tip .s{flex:none;color:var(--wwarn);margin-top:2px}
.wrz .src{font-size:12.5px;color:var(--w5);margin:14px 2px 0;line-height:1.5}
/* ---- AI ---- */
.wrz .ai{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);padding:16px;margin-top:14px;font-size:14.5px;line-height:1.55}
.wrz .ai h3{font-size:15px;margin:0 0 10px;display:flex;justify-content:space-between;gap:8px}
.wrz .ai h3 small{color:var(--w5);font-weight:600;font-size:12.5px}
.wrz .crit{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
.wrz .crit div{background:var(--bg,#F6F8FC);border-radius:12px;padding:10px 6px;text-align:center}
.wrz .crit b{display:block;font-size:18px}.wrz .crit small{display:block;font-size:11.5px;color:var(--w5);font-weight:600}
.wrz .ai .lab{font-weight:800;font-size:13.5px;margin-top:10px;color:var(--w7)}
.wrz .cr{padding:8px 0;font-size:14px}
.wrz .cr+.cr{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .cr s{color:#E4484E}.wrz .cr ins{color:var(--wok);text-decoration:none;font-weight:700}
.wrz .cr small{display:block;color:var(--w5);font-size:13px}
.wrz .spin{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:wrsp .8s linear infinite;vertical-align:-3px}
@keyframes wrsp{to{transform:rotate(360deg)}}
/* ---- mashqlar ---- */
.wrz .dpr{height:6px;border-radius:3px;background:var(--wln);overflow:hidden;margin-bottom:14px}
.wrz .dpr i{display:block;height:100%;background:var(--wb);border-radius:3px;transition:width .3s}
.wrz .dc{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:20px 18px}
.wrz .dc .k{font-size:13.5px;font-weight:700;color:var(--w5);margin-bottom:8px;display:flex;justify-content:space-between}
.wrz .dc .q{font-family:Georgia,'Times New Roman',serif;font-size:21px;line-height:1.45;margin:2px 0 16px}
.wrz .dc .q .tk{border-radius:6px;padding:1px 2px;cursor:pointer;transition:background .12s}
.wrz .dc .q .tk:hover{background:var(--wsoft)}
.wrz .dc .q .tk.bad{background:rgba(228,72,78,.18);text-decoration:line-through;text-decoration-color:#E4484E}
.wrz .dc .q .tk.miss{background:rgba(228,72,78,.18)}
.wrz .dc .q .tk.no{background:rgba(120,135,165,.18)}
.wrz .dc .q .gap{display:inline-block;min-width:70px;border-bottom:2px solid var(--wb);text-align:center;color:var(--wb);font-family:'Inter',sans-serif;font-weight:700;font-size:16px}
.wrz .opts{display:grid;gap:10px}
.wrz .opts.two{grid-template-columns:1fr 1fr}
.wrz .opt{border:0;border-radius:14px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);text-align:left;padding:13px 14px;font-size:15px;line-height:1.45;min-height:52px}
.wrz .opts.two .opt{text-align:center;font-weight:700}
.wrz .opt:not(:disabled):hover{box-shadow:inset 0 0 0 1.5px var(--wb)}
.wrz .opt.right{background:rgba(22,163,74,.14);box-shadow:inset 0 0 0 2px var(--wok)}
.wrz .opt.wrong{background:rgba(228,72,78,.12);box-shadow:inset 0 0 0 2px #E4484E}
.wrz .opt:disabled{cursor:default}
.wrz .fb{margin-top:14px;font-size:14.5px;line-height:1.55;color:var(--w7)}
.wrz .fb b{display:block;font-size:15.5px;margin-bottom:2px}
.wrz .fb.ok b{color:var(--wok)}.wrz .fb.bad b{color:#E4484E}
.wrz .fb .fix{font-family:Georgia,serif;font-size:17px;color:var(--i9,#12172B);margin:4px 0}
.wrz .fb .fix ins{text-decoration:none;color:var(--wok);font-weight:700}
.wrz .dend{text-align:center;padding:30px 10px}
.wrz .dend b{display:block;font-size:56px;font-weight:800;letter-spacing:-.03em}
.wrz .dend p{color:var(--w7);font-size:15px;margin:8px 0 18px}
/* ---- mock ---- */
.wrz .mtabs{display:flex;gap:4px;background:color-mix(in srgb,var(--wln) 70%,transparent);border-radius:14px;padding:4px;margin-bottom:14px}
.wrz .mtabs button{flex:1;border:0;background:transparent;border-radius:10px;padding:7px 4px;font-weight:700;font-size:14px;color:var(--w5);line-height:1.25}
.wrz .mtabs button small{display:block;font-size:12px;font-weight:600}
.wrz .mtabs button[aria-pressed="true"]{background:var(--wsur);color:var(--i9,#12172B);box-shadow:0 1px 3px rgba(18,23,43,.12)}
.wrz .mtabs button.ok small{color:var(--wok)}
@media (min-width:900px){ .wrz .wrz-w{max-width:780px} }
`;
function css(){ const o=document.getElementById('wrCss'); if(o&&o.dataset.v==='1') return; if(o) o.remove(); const s=document.createElement('style'); s.id='wrCss'; s.dataset.v='1'; s.textContent=CSS; document.head.appendChild(s); }

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,D:null,view:null};
async function open(){ css(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='wrz'; document.body.appendChild(el); S.el=el;
  try{ if(location.hash!==HASH) history.pushState({wdwr:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Writing','Multilevel')+`<div class="wrz-sc"><div class="wrz-w" style="text-align:center;padding-top:60px;color:var(--w5);font-weight:700">Yuklanmoqda…</div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  try{ S.D=S.D||await (await fetch(BASE+'data.v1.json')).json(); }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  if(S.el===el) home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub,right){ return `<div class="wrz-top"><button class="wrz-ib" data-back aria-label="Orqaga">${I.back}</button><div class="wrz-tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div>${right||''}</div>`; }
function page(title,sub,body,back,right){ kill(); const el=S.el; el.innerHTML=top(title,sub,right)+`<div class="wrz-sc"><div class="wrz-w">${body}</div></div>`; $(el,'[data-back]').onclick=back; $(el,'.wrz-sc').scrollTop=0; return el; }

/* =====================================================================
   BOSH SAHIFA
   ===================================================================== */
function home(){
  const D=S.D, st=store(), dr=st.dr||{}, drafts=Object.entries(dr).filter(([,v])=>v&&v.txt&&words(v.txt)>0).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).slice(0,4);
  const drow=(id,n,t,s)=>{ const b=(st.best||{})[id]; return `<button class="lr" data-d="${id}"><span class="n">${n}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${b!=null?`<span class="r${b.p>=.8?' ok':''}">${b.s}/${b.n}</span>`:''}<span class="ch">${I.next}</span></button>`; };
  const el=page('Writing · Task 1 va 2','Multilevel',`
   <section class="mp">
    <div class="mp-h"><b>Imtihon varag'i</b><span>60 daqiqa · 3 topshiriq</span></div>
    <div class="mp-part">
     <div class="mp-src"><span class="ic">${I.mail}</span><span><b>Part 1 · bitta kiruvchi xat</b><small>Tashkilot yoki menejerdan; ichida 2–3 ta savol bor</small></span></div>
     <div class="mp-br">
      <button class="mp-t" data-t="1.1"><span class="mp-n">1.1</span><span class="mp-x"><b>Do'stga xat</b><small>Norasmiy · his-tuyg'u va taklif</small></span><span class="mp-m"><b>~50 so'z</b>${TM['1.1']} daq</span></button>
      <button class="mp-t" data-t="1.2"><span class="mp-n">1.2</span><span class="mp-x"><b>Xat egasiga javob</b><small>Rasmiy · har bir savolga javob</small></span><span class="mp-m"><b>120–150</b>${TM['1.2']} daq</span></button>
     </div></div>
    <div class="mp-part">
     <div class="mp-src"><span class="ic">${I.chat}</span><span><b>Part 2 · onlayn munozara savoli</b><small>Umumiy mavzu: ta'lim, ish, shahar, texnologiya</small></span></div>
     <div class="mp-br">
      <button class="mp-t" data-t="2"><span class="mp-n">2</span><span class="mp-x"><b>Forum posti</b><small>Aniq pozitsiya · sabab va misollar</small></span><span class="mp-m"><b>180–200</b>${TM['2']} daq</span></button>
     </div></div>
    <div class="mp-f">Har topshiriq 0–5 ball. Vaqt taqsimoti — tavsiya.</div>
   </section>
   <button class="mock" id="wMock"><span class="tx"><b>To'liq mashq</b><small>Imtihondagidek: bitta xat, ikki javob va post — taymer bilan</small></span><span class="t">60:00</span></button>
   ${drafts.length?`<h2 class="wh">Qoralamalar</h2><div class="lg">${drafts.map(([k,v])=>{ const [sid,t]=k.split(':'); const s=D.sets.find(x=>x.id===sid); if(!s) return ''; return `<button class="lr" data-dr="${esc(k)}"><span class="n">${t==='2'?'2':t}</span><span class="tx"><b>${esc(s.t)}</b><small>${TN[t]} · ${words(v.txt)} so'z</small></span><span class="ch">${I.next}</span></button>`; }).join('')}</div>`:''}
   <h2 class="wh">Mashqlar</h2>
   <div class="lg">
    ${drow('clinic','✎',"Xatolar klinikasi",`${D.clinic.length} gap: xato so'zni toping`)}
    ${drow('reg','Aa',"Rasmiy yoki norasmiy?",`${D.reg.length} gap: 1.1 va 1.2 uslubi`)}
    ${drow('regx','→',"Rasmiylashtiring",`${D.regx.length} gap: og'zakidan rasmiyga`)}
    ${drow('stance','!',"Pozitsiya aniqmi?",`${D.stance.length} kirish: Part 2 uchun`)}
    ${drow('link','+',"Bog'lovchilar",`${D.link.length} gap: However, Although, Therefore…`)}
   </div>
   <h2 class="wh">Ma'lumot</h2>
   <div class="lg">
    <button class="lr" id="wRub"><span class="n">0–5</span><span class="tx"><b>Qanday baholanadi</b><small>Ball mezonlari va nima ball tushiradi</small></span><span class="ch">${I.next}</span></button>
    <button class="lr" id="wPh"><span class="n">“ ”</span><span class="tx"><b>Iboralar banki</b><small>Har topshiriq uchun tayyor iboralar</small></span><span class="ch">${I.next}</span></button>
   </div>`,()=>close());
  $$(el,'.mp-t').forEach(b=>b.onclick=()=>workshop(b.dataset.t));
  $(el,'#wMock').onclick=()=>mockPick();
  $$(el,'[data-d]').forEach(b=>b.onclick=()=>drill(b.dataset.d));
  $$(el,'[data-dr]').forEach(b=>b.onclick=()=>{ const [sid,t]=b.dataset.dr.split(':'); editor(sid,t,{back:home}); });
  $(el,'#wRub').onclick=()=>rubric(home);
  $(el,'#wPh').onclick=()=>phrases(home);
}

/* =====================================================================
   USTAXONA (har topshiriq)
   ===================================================================== */
const ABOUT={
 '1.1':"Do'stingiz ham xuddi shu xatni olgan. Unga yangilik haqida his-tuyg'ularingizni va nima qilish kerakligini qisqa, jonli tilda yozasiz. Qisqartmalar (I'm, they're) bu yerda tabiiy.",
 '1.2':"Xat egasiga rasmiy javob. Eng ko'p ball xatdagi har savolga alohida, aniq javob berishdan keladi. Qisqartmalar va og'zaki so'zlar ishlatilmaydi.",
 '2':"Forumdagi savolga post. Birinchi gapdayoq pozitsiyangizni ayting, ikki sababni misol bilan oching, qarshi fikrga javob bering. Uslub — yarim rasmiy, o'quvchilarga murojaat qilsa bo'ladi."
};
function workshop(t,tab,si){
  const D=S.D; tab=tab||'tz'; si=si||0;
  const el=page(`${TN[t]} · ${TD[t]}`,`Writing · ${TL[t]} darajasi`,`<div class="seg">${[['tz','Tuzilish'],['ib','Iboralar'],['yz','Yozish']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><div id="wTab"></div>`,home);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>workshop(t,b.dataset.tab,si));
  const W=$(el,'#wTab');
  if(tab==='ib'){ W.innerHTML=phraseGroups(t); bindCopy(W); return; }
  if(tab==='yz'){ const st=store(), dr=st.dr||{}, dn=st.self||{};
    W.innerHTML=`<p class="wp" style="margin-bottom:12px">${t==='2'?"Savolni tanlang — yozish stoli ochiladi.":"Xatni tanlang — yozish stoli ochiladi."}</p><div class="lg">${D.sets.map((s,i)=>{ const k=s.id+':'+t, w=dr[k]?words(dr[k].txt):0, m=dn[k];
      return `<button class="lr" data-s="${s.id}"><span class="n">${i+1}</span><span class="tx"><b>${esc(t==='2'?s.t2.q:s.t)}</b><small>${t==='2'?TW[t][0]+'–'+TW[t][1]+" so'z":esc(s.from)}</small></span>${m!=null?`<span class="r ok">${m}/5</span>`:w?`<span class="r">${w} so'z</span>`:''}<span class="ch">${I.next}</span></button>`; }).join('')}</div>`;
    $$(W,'[data-s]').forEach(b=>b.onclick=()=>editor(b.dataset.s,t,{back:()=>workshop(t,'yz',si)})); return; }
  // Tuzilish
  const R=D.roles[t], s=D.sets[si], M=s.m[t], order=[...new Set(M.flat().map(x=>x[0]))];
  const budget=roleWords(M);
  W.innerHTML=`<p class="wp">${esc(ABOUT[t])}</p>
   ${t==='1.2'?`<h2 class="wh">1. Xatdagi savollarni toping</h2><p class="wp" style="margin-bottom:10px">Javob talab qiladigan gaplarni bosing.</p>${inmail(s,{find:true})}<div class="fcount" id="wFc"></div>`:''}
   <h2 class="wh">${t==='1.2'?'2. ':''}Skelet</h2>
   <div class="skel">${order.map(r=>`<button class="sk" data-r="${r}"><span class="dot rc-${r}"></span><span class="tx"><b>${esc(R[r][0])}</b><small>${esc(R[r][1])}</small></span><span class="wn">~${budget[r]} so'z</span></button>`).join('')}</div>
   <h2 class="wh">${t==='1.2'?'3. ':''}Namuna anatomiyasi</h2>
   <p class="wp" style="margin-bottom:10px">Rangli bo'lakni bosing — u nima vazifani bajarishi chiqadi.</p>
   ${t!=='1.2'?`<details class="ed-p"><summary class="ed-ps"><span>Topshiriq: ${esc(t==='2'?s.t2.q:s.t)}</span><small>ko'rish</small></summary>${t==='2'?forumCard(s):inmail(s)}</details>`:''}
   <div class="paper" id="wAn">${paperHTML(M)}</div>
   <div class="note" id="wNote"><span class="dim">Bo'lakni bosing.</span></div>
   <div class="nav2"><span>Namuna ${si+1}/${D.sets.length} · ${s.w[t]} so'z</span><button id="wNx">Boshqa namuna ${I.next}</button></div>
   <button class="wbtn pri wfull" style="margin-top:16px" id="wGo">Shu topshiriqni yozish</button>`;
  const note=$(W,'#wNote'), an=$(W,'#wAn');
  const show=r=>{ $$(an,'.seg-r').forEach(x=>x.classList.toggle('on',x.dataset.r===r)); note.innerHTML=`<b><span class="dot rc-${r}"></span>${esc(R[r][0])}</b>${esc(R[r][1])}`; };
  $$(an,'.seg-r').forEach(x=>x.onclick=()=>show(x.dataset.r));
  $$(W,'.sk').forEach(x=>x.onclick=()=>{ show(x.dataset.r); const f=$(an,`.seg-r[data-r="${x.dataset.r}"]`); if(f) f.scrollIntoView({block:'center',behavior:'smooth'}); });
  $(W,'#wNx').onclick=()=>workshop(t,'tz',(si+1)%D.sets.length);
  $(W,'#wGo').onclick=()=>editor(s.id,t,{back:()=>workshop(t,'tz',si)});
  if(t==='1.2') findQs(W,s);
}
function roleWords(M){ const o={}; M.flat().forEach(([r,x])=>o[r]=(o[r]||0)+words(x)); for(const k in o) o[k]=Math.max(2,Math.round(o[k]/5)*5||o[k]); return o; }
function paperHTML(M){ return M.map(p=>`<p>${p.map(([r,x])=>`<span class="seg-r rc-${r}" data-r="${r}">${esc(x)}</span>`).join(' ')}</p>`).join(''); }
function inmail(s,o){ o=o||{}; return `<div class="inmail${o.find?' find':''}"><div class="ctx">${esc(s.ctx)}</div><div class="body">${s.msg.map((m,i)=>`<span class="s" data-i="${i}">${esc(m[0])}</span>`).map((h,i,A)=>i===0?h+'\n':i===A.length-1?'\n'+h:h+' ').join('')}</div>${o.ins?`<div class="ins">${o.ins}</div>`:''}</div>`; }
function forumCard(s,o){ o=o||{}; return `<div class="inmail"><div class="ctx">${esc(s.t2.intro)}</div><div class="body">The question is: <b>“${esc(s.t2.q)}”</b></div><div class="ins">${esc(s.t2.ask)}</div></div>`; }
function findQs(W,s){ const need=s.msg.map((m,i)=>m[1]?i:-1).filter(i=>i>=0); let found=new Set(), miss=0; const fc=$(W,'#wFc');
  const upd=()=>{ fc.textContent=found.size===need.length?`Hammasi topildi: ${need.length} ta savol — 1.2 da har biriga alohida paragraf yozasiz.`:`Topildi: ${found.size}/${need.length}${miss?` · ${miss} ta noto'g'ri`:''}`; fc.classList.toggle('done',found.size===need.length); };
  $$(W,'.inmail.find .s').forEach(x=>x.onclick=()=>{ const i=+x.dataset.i; if(x.classList.contains('hit')||x.classList.contains('miss')) return;
    if(s.msg[i][1]){ x.classList.add('hit'); found.add(i); } else { x.classList.add('miss'); miss++; setTimeout(()=>{ x.classList.remove('miss'); },900); } upd(); });
  upd(); }

/* =====================================================================
   IBORALAR
   ===================================================================== */
function phraseGroups(t){ return S.D.ph[t].map(([g,L])=>`<div class="phg"><h3>${esc(g)}</h3>${L.map(([en,uz])=>`<button class="ph" data-c="${esc(en)}"><span class="tx"><b>${esc(en)}</b><small>${esc(uz)}</small></span><span class="ic">${I.copy}</span></button>`).join('')}</div>`).join(''); }
function bindCopy(W){ $$(W,'.ph').forEach(b=>b.onclick=()=>{ const v=b.dataset.c; try{ navigator.clipboard.writeText(v).then(()=>toast('Nusxalandi'),()=>toast(v)); }catch(e){ toast(v); } }); }
function phrases(back){ const el=page('Iboralar banki','Writing',`${['1.1','1.2','2'].map(t=>`<h2 class="wh">${TN[t]} · ${TD[t]}</h2>${phraseGroups(t)}`).join('')}`,back); bindCopy(el); }

/* =====================================================================
   JONLI TEKSHIRUV («imtihonchi ko'zi»)
   ===================================================================== */
const RX=(a)=>new RegExp('\\b('+a.join('|')+')\\b','i');
const FEEL=RX(["disappointed","happy","sad","upset","excited","worried","concerned","glad","pleased","annoyed","angry","shocked","surprised","thrilled","gutted","can't believe","cannot believe","shame","unhappy","frustrated","delighted","nervous","relieved","exhausted","love","hate","welcome","appreciate","understand","support","sorry"]);
const SUGG=RX(["should","could","suggest","recommend","why don't","it'd be","it would be","hope they","maybe","perhaps","would like","would be grateful","need to","must"]);
const LINKS=["however","although","though","while","whereas","moreover","furthermore","in addition","also","therefore","as a result","because","since","as","so that","for example","for instance","such as","on the other hand","nevertheless","admittedly","that said","firstly","secondly","finally","in conclusion","to sum up","overall","all things considered","as for","regarding","in terms of","as far as","in my view","in my opinion","despite","even though","besides","otherwise","yet"];
const STANCE=RX(["in my view","in my opinion","i believe","i think","i am convinced","i'm convinced","i strongly","personally","i agree","i disagree","i would argue","i feel that","there is no doubt"]);
const EXAMPLE=RX(["for example","for instance","such as","when i","my friend","my cousin","in my town","in my city","at my school","in my country","a friend of mine","in my experience","for one thing"]);
const CONC=RX(["admittedly","although","on the other hand","it is true","it's true","while some","critics","that said","nevertheless","of course","some people (?:argue|believe|say|think|worry)","opponents"]);
const CONCL=RX(["in conclusion","to sum up","overall","all things considered","in short","to conclude","on balance","in summary"]);
const INFORMAL=RX(["gonna","wanna","gotta","guys","stuff","kinda","awesome","cool","cheers","thanks a lot","loads of","lots of","yeah","ok","okay","btw","hey","hi"]);
const CONTR=/\b([A-Za-z]+(?:'|’)(?:m|re|s|ve|ll|d|t))\b/g;
const STOP=new Set("about after again also because before being between could doing during every first from have having here into just like many more most much other over really should since some still such than that their them then there these they thing think this those through very want were what when where which while with would your yours shall will been does didn't doesn't don't".split(' '));
const ERR=[[/\bfeel myself\b/i,"«feel myself» → «feel»"],[/\bam agree\b|\bis agree\b|\bare agree\b/i,"«am agree» → «agree»"],[/\bmore (clean|cheap|big|small|fast|strong|safe|quiet|nice|cold|hot)\b/i,"bir bo'g'inli sifat: «more clean» → «cleaner»"],
  [/\blook(?:ing)? forward to (?!hearing|seeing|meeting|getting|receiving|your|the|it|our|this)[a-z]+\b/i,"«look forward to» + -ing"],[/\bthank you for (?!your|the|this|our|letting|informing|asking|listening|reading|considering|consulting|taking|giving|sending)[a-z]+\b/i,"«thank you for» + -ing yoki ot"],
  [/\bdiscuss(?:ed)? about\b/i,"«discuss about» → «discuss»"],[/\bdepends? of\b/i,"«depend of» → «depend on»"],[/\bdespite of\b/i,"«despite of» → «despite»"],[/\binformations\b|\badvices\b|\bequipments\b/i,"sanalmaydigan ot -s olmaydi"],
  [/\bin my opinion,? i think\b/i,"«In my opinion I think» — takror"],[/\bdidn'?t (went|came|saw|did|made|took)\b/i,"«did» dan keyin 1-shakl"],[/\bi am interesting\b/i,"«interesting» → «interested»"],[/\bmost of people\b/i,"«most of people» → «most people»"],[/\bsay me\b/i,"«say me» → «tell me»"]];
function analyze(t,txt,s){
  const R=[], low=txt.toLowerCase(), lines=txt.split(/\n/).map(x=>x.trim()).filter(Boolean), n=words(txt), first=lines[0]||'', last=lines.slice(-2).join(' ');
  const add=(ok,msg)=>R.push([ok,msg]);
  if(!n) return {R,pts:[],n};
  const [mn,mx]=TW[t];
  if(n<mn*.9) add(false,`So'z soni kam: <b>${n}</b>. Maqsad — ${t==='1.1'?'taxminan 50':mn+'–'+mx}.`);
  else if(n>mx*1.15) add(false,`Juda uzun: <b>${n}</b> so'z. Chegaradan ancha oshsa, vaqt va aniqlik yo'qoladi.`);
  else add(true,`So'z soni mos: ${n}.`);
  if(t!=='2'){
    const gr=/^(hi|hello|hey|dear)\b/i.test(first);
    if(!gr) add(false,"Salomlashish yo'q: xat «"+(t==='1.1'?'Hi …,':'Dear …,')+"» bilan boshlanadi.");
    else if(t==='1.2'&&/^(hi|hello|hey)\b/i.test(first)) add(false,"Rasmiy xat «Hi» bilan boshlanmaydi: <b>Dear Mr/Mrs …,</b> yoki <b>Dear Sir or Madam,</b>");
    else if(t==='1.1'&&/^dear (sir|madam)/i.test(first)) add(false,"Do'stga «Dear Sir or Madam» emas — <b>Hi + ism</b>.");
    else add(true,"Salomlashish bor.");
    const so=t==='1.1'?/\b(best|cheers|take care|see you|love|bye|talk soon|all the best|regards)\b/i:/\b(yours sincerely|yours faithfully|kind regards|best regards|regards)\b/i;
    if(!so.test(last)) add(false,t==='1.1'?"Xayrlashish yo'q: <b>Best, / Take care,</b> + ism.":"Rasmiy yakun yo'q: <b>Yours sincerely / Yours faithfully,</b> + to'liq ism.");
    else if(t==='1.2'&&/dear (sir|madam)/i.test(first)&&/sincerely/i.test(last)) add(false,"«Dear Sir or Madam» bilan <b>Yours faithfully</b> ishlatiladi.");
    else if(t==='1.2'&&/dear (mr|mrs|ms|miss|dr)\b/i.test(first)&&/faithfully/i.test(last)) add(false,"Ism bilan murojaat qilsangiz — <b>Yours sincerely</b>.");
    else add(true,"Xat to'g'ri yakunlangan.");
  }
  if(t==='1.2'){
    const c=[...new Set((txt.match(CONTR)||[]).map(x=>x.toLowerCase()))];
    if(c.length) add(false,`Rasmiy xatda qisqartma: <b>${esc(c.slice(0,4).join(', '))}</b> → to'liq shakl (I am, do not…).`); else add(true,"Qisqartmalar yo'q — rasmiy uslub.");
    const inf=low.match(new RegExp(INFORMAL.source,'gi')); const bad=inf?[...new Set(inf.map(x=>x.toLowerCase()))].filter(x=>!(x==='hi'&&!/^hi\b/i.test(first))):[];
    if(bad.length) add(false,`Og'zaki so'zlar: <b>${esc(bad.slice(0,4).join(', '))}</b>.`);
    if(lines.length<5) add(false,"Paragraflar kam: har savolga alohida qator/paragraf ajrating."); else add(true,`Paragraflar: ${lines.length} ta qator.`);
  }
  if(t==='1.1'){ if(!FEEL.test(txt)) add(false,"His-tuyg'u ko'rinmayapti (disappointed, can't believe, happy…)."); else add(true,"His-tuyg'u bor.");
    if(!SUGG.test(txt)) add(false,"Taklif yo'q: <b>They should… / It'd be great if…</b>"); else add(true,"Taklif bor."); }
  if(t==='2'){ const paras=txt.split(/\n\s*\n|\n/).map(x=>x.trim()).filter(Boolean), p1=paras[0]||'';
    if(!STANCE.test(p1)) add(false,"Birinchi paragrafda pozitsiya yo'q: <b>In my view, … / I strongly believe that …</b>"); else add(true,"Pozitsiya boshida aytilgan.");
    if(!EXAMPLE.test(txt)) add(false,"Misol yo'q: <b>For instance, … / When I …</b>"); else add(true,"Misol bor.");
    if(!CONC.test(txt)) add(false,"Qarshi fikr ko'rib chiqilmagan: <b>Admittedly, …; however, …</b> (C1 belgisi)."); else add(true,"Qarshi fikrga javob bor.");
    if(!CONCL.test(paras.slice(-1)[0]||'')) add(false,"Xulosa belgisi yo'q: <b>To sum up / All things considered</b>."); else add(true,"Xulosa bor.");
    if(paras.length<4) add(false,`Paragraflar: ${paras.length}. Tavsiya — 4–5 ta (kirish, 2 sabab, e'tiroz, xulosa).`); else add(true,`Paragraflar: ${paras.length}.`);
  }
  if(t!=='1.1'){ const used=LINKS.filter(l=>new RegExp('\\b'+l.replace(/ /g,'\\s+')+'\\b','i').test(txt));
    if(used.length<3) add(false,`Bog'lovchilar kam (${used.length}). However, As for, Therefore kabilarni qo'shing.`); else add(true,`Bog'lovchilar: ${used.slice(0,5).join(', ')}${used.length>5?'…':''}`); }
  const freq={}; (low.match(/[a-z']{5,}/g)||[]).forEach(w=>{ if(!STOP.has(w)) freq[w]=(freq[w]||0)+1; });
  const rep=Object.entries(freq).filter(([,c])=>c>=(t==='1.1'?3:4)).sort((a,b)=>b[1]-a[1]).slice(0,3);
  if(rep.length) add(false,`Takror so'zlar: ${rep.map(([w,c])=>`<b>${esc(w)}</b> ×${c}`).join(', ')} — sinonim toping.`);
  const longS=txt.split(/[.!?]+/).filter(x=>words(x)>40).length; if(longS) add(false,`${longS} ta juda uzun gap (40+ so'z) — ikkiga bo'ling.`);
  ERR.forEach(([re,m])=>{ const mm=txt.match(re); if(mm) add(false,`Ehtimoliy xato: «${esc(mm[0])}» — ${esc(m)}.`); });
  let pts=[];
  if(t==='1.2') pts=s.pts.map(p=>({uz:p.uz,on:p.kw.some(k=>low.includes(k.toLowerCase()))})).concat([{uz:"His-tuyg'u / munosabat",on:FEEL.test(txt)}]);
  if(t==='1.1') pts=[{uz:"Xabarga ishora",on:/\b(email|message|letter|note|news|heard|seen|see|did you|have you|guess)\b/i.test(txt)},{uz:"His-tuyg'u",on:FEEL.test(txt)},{uz:"Nima qilish kerak (taklif)",on:SUGG.test(txt)}];
  if(t==='2'){ const paras=txt.split(/\n/).map(x=>x.trim()).filter(Boolean); pts=[{uz:"Pozitsiya (boshida)",on:STANCE.test(paras[0]||'')},{uz:"Sabab + misol",on:EXAMPLE.test(txt)},{uz:"Ikkinchi sabab",on:paras.length>=3},{uz:"E'tiroz va javob",on:CONC.test(txt)},{uz:"Xulosa",on:CONCL.test(paras.slice(-1)[0]||'')}]; }
  return {R,pts,n};
}

/* =====================================================================
   YOZISH STOLI
   ===================================================================== */
function editor(sid,t,o){ o=o||{}; const D=S.D, s=D.sets.find(x=>x.id===sid); if(!s) return home();
  const key=sid+':'+t, st=store(), prev=((st.dr||{})[key]||{}).txt||'';
  const ins=t==='1.1'?s.t11:t==='1.2'?s.t12:'';
  const el=page(`${TN[t]} · ${t==='2'?'Forum posti':esc(s.t)}`,`Writing · ${TD[t]}`,`
   <details class="ed-p" ${prev?'':'open'}><summary class="ed-ps"><span>Topshiriq</span><small>ochish / yopish</small></summary>${t==='2'?forumCard(s):inmail(s,{ins:esc(ins)})}</details>
   <div class="pts" id="ePts"></div>
   <div class="paper ed" style="margin-top:14px"><textarea class="ta" id="eTa" spellcheck="false" autocapitalize="sentences" placeholder="${t==='2'?'In my view, …':t==='1.1'?'Hi …,':'Dear …,'}">${esc(prev)}</textarea></div>
   <div class="meter"><span class="bar"><span class="zone"></span><i></i></span><span><b id="eN">0</b> / ${t==='1.1'?'~50':TW[t][0]+'–'+TW[t][1]}</span></div>
   <div class="tools"><button id="ePh" aria-pressed="false">${I.plus} Iboralar</button><button id="eMd" aria-pressed="false">Namuna</button></div>
   <div id="ePhB"></div><div id="eMdB"></div>
   <div class="eye"><h3>Imtihonchi ko'zi <small>avtomatik · taxminiy</small></h3><div id="eEye"></div></div>
   <div class="acts"><button class="wbtn" id="eSelf">O'zimni baholash</button><button class="wbtn pri" id="eAI">AI tekshiruv</button></div>
   <div id="eOut"></div>`,o.back||home,`<span class="wrz-tr" id="eT">${I.clock}<span>0:00</span></span>`);
  const ta=$(el,'#eTa'), [mn,mx]=TW[t], cap=mx*1.3;
  const zone=$(el,'.meter .zone'); zone.style.left=(mn/cap*100)+'%'; zone.style.width=((mx-mn)/cap*100)+'%';
  let tmr=0, t0=Date.now(), sv=0;
  const grow=()=>{ ta.style.height='auto'; ta.style.height=Math.max(270,ta.scrollHeight)+'px'; };
  const upd=()=>{ const txt=ta.value, A=analyze(t,txt,s);
    $(el,'#eN').textContent=A.n; const bi=$(el,'.meter i'); bi.style.width=Math.min(100,A.n/cap*100)+'%'; bi.className=A.n>mx*1.1?'over':A.n>=mn*.9?'ok':'';
    $(el,'#ePts').innerHTML=(A.pts.length?`<div class="pth">${t==='2'?'Postda bo\'lishi kerak':'Javobda bo\'lishi kerak'}</div>`:'')+A.pts.map(p=>`<div class="pt${p.on?' on':''}"><i>${I.ok}</i><span>${esc(p.uz)}</span></div>`).join('');
    $(el,'#eEye').innerHTML=A.R.length?A.R.sort((a,b)=>a[0]-b[0]).map(([ok,m])=>`<div class="ck ${ok?'ok':'no'}"><span class="s">${ok?I.ok:I.warn}</span><span>${m}</span></div>`).join(''):`<div class="ck ok"><span class="s">${I.ok}</span><span>Yozishni boshlang — tekshiruvlar shu yerda chiqadi.</span></div>`;
    clearTimeout(sv); sv=setTimeout(()=>{ const d=store(); d.dr=d.dr||{}; d.dr[key]={txt:ta.value,at:Date.now()}; save(d); },400); };
  ta.addEventListener('input',()=>{ grow(); upd(); });
  tmr=setInterval(()=>{ const e=$(el,'#eT span'); if(e) e.textContent=mmss((Date.now()-t0)/1000); },1000);
  S.view={destroy(){ clearInterval(tmr); clearTimeout(sv); const d=store(); d.dr=d.dr||{}; d.dr[key]={txt:ta.value,at:Date.now()}; save(d); }};
  // iboralar — kursorga qo'yish
  $(el,'#ePh').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); const P=$(el,'#ePhB');
    if(!on){ P.innerHTML=''; return; }
    P.innerHTML=`<div class="phbar">${D.ph[t].map(([g,L])=>`<div class="gt">${esc(g)}</div>${L.map(([en])=>`<button data-p="${esc(en)}">${esc(en)}</button>`).join('')}`).join('')}</div>`;
    $$(P,'[data-p]').forEach(x=>x.onclick=()=>{ let v=x.dataset.p.replace(/\s*\/\s*Yours faithfully,$/,''); v=v.replace(/ …$/,' ').replace(/…/g,''); const a=ta.selectionStart??ta.value.length, z=ta.selectionEnd??a;
      const pre=ta.value.slice(0,a), sp=pre&&!/[\s\n]$/.test(pre)?' ':''; ta.value=pre+sp+v+ta.value.slice(z); const c=(pre+sp+v).length; ta.focus(); try{ ta.setSelectionRange(c,c); }catch(_){} grow(); upd(); }); };
  // namuna
  $(el,'#eMd').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); const P=$(el,'#eMdB');
    if(!on){ P.innerHTML=''; return; } const R=D.roles[t];
    P.innerHTML=`<h2 class="wh">Namuna · ${s.w[t]} so'z</h2><div class="paper">${paperHTML(s.m[t])}</div><div class="note" id="eNote"><span class="dim">Rangli bo'lakni bosing — vazifasi chiqadi.</span></div>`;
    const n=$(P,'#eNote'); $$(P,'.seg-r').forEach(x=>x.onclick=()=>{ $$(P,'.seg-r').forEach(y=>y.classList.toggle('on',y.dataset.r===x.dataset.r)); n.innerHTML=`<b><span class="dot rc-${x.dataset.r}"></span>${esc(R[x.dataset.r][0])}</b>${esc(R[x.dataset.r][1])}`; }); };
  $(el,'#eSelf').onclick=()=>selfRate($(el,'#eOut'),key,t);
  $(el,'#eAI').onclick=()=>aiCheck($(el,'#eOut'),s,{[t]:ta.value});
  grow(); upd();
}

/* ---------- o'zini baholash ---------- */
function selfRate(box,key,t,cb){ const d=store(), cur=(d.self||{})[key];
  box.innerHTML=`<h2 class="wh">O'zimni baholash · ${TN[t]}</h2><p class="wp" style="margin-bottom:10px">Matningizni ${TL[t]} talabi bilan solishtiring va mos ballni tanlang.</p>
   <div class="lg">${S.D.rubric.map(([v,n,d2])=>`<button class="mk" data-v="${v}" aria-pressed="${cur===v}"><span class="v">${v}</span><span><b>${esc(n)}</b><small>${esc(d2)}</small></span></button>`).join('')}</div>`;
  $$(box,'.mk').forEach(b=>b.onclick=()=>{ const v=+b.dataset.v, d=store(); d.self=d.self||{}; const first=d.self[key]==null; d.self[key]=v; save(d); if(first) xp(5);
    $$(box,'.mk').forEach(x=>x.setAttribute('aria-pressed',x===b)); toast(`Saqlandi: ${v}/5`); if(cb) cb(v); });
  box.scrollIntoView({block:'start',behavior:'smooth'}); }

/* ---------- AI tekshiruv (mavjud ml-exam baholovchisi; faqat Pro / admin) ---------- */
async function aiCheck(box,s,ans){
  const has=Object.entries(ans).filter(([,v])=>words(v)>=10);
  if(!has.length){ toast("Avval kamida bir necha gap yozing."); return; }
  if(!window.__wdMLApi&&window.__wdLoadML){ try{ await window.__wdLoadML(); }catch(e){} }
  const api=window.__wdMLApi; if(!api){ box.innerHTML=`<div class="ai">AI tekshiruv hozir mavjud emas. Sahifani yangilab ko'ring.</div>`; return; }
  box.innerHTML=`<div class="ai"><span class="spin"></span> Tekshirilmoqda… (30–60 soniya)</div>`; box.scrollIntoView({block:'nearest',behavior:'smooth'});
  const A=await api({mode:'ml_access'},20000);
  if(A&&!A.__error&&!A.signed){ box.innerHTML=`<div class="ai">AI tekshiruv uchun WordDrop hisobingizga kiring.</div>`; return; }
  if(!A||A.__error||!(A.admin||A.pro)){ box.innerHTML=`<div class="ai"><h3>AI tekshiruv — WordDrop Pro'da</h3>Avtomatik tekshiruv, namuna va o'zini baholash bepul. AI imtihonchi 4 mezon bo'yicha ball, xatolar tuzatishi va namunaviy javob beradi.<div style="margin-top:12px"><button class="wbtn pri" id="aPro">Pro'ni ko'rish</button></div></div>`;
    const b=$(box,'#aPro'); if(b) b.onclick=()=>{ if(window.__wdOpenPro) window.__wdOpenPro(); }; return; }
  const test={from:s.from,situation:s.ctx+'\n'+s.msg.map(m=>m[0]).join('\n'),t11:s.t11,t12:s.t12,t2:{intro:s.t2.intro+' '+s.t2.ask,q:s.t2.q}};
  const r=await api({mode:'ml_score_writing',test,answers:{t11:ans['1.1']||'',t12:ans['1.2']||'',t2:ans['2']||''}},150000);
  if(!r||r.__error){ box.innerHTML=`<div class="ai">Tekshirib bo'lmadi: ${esc((r&&r.msg)||'server javob bermadi')}. Keyinroq qayta urinib ko'ring.</div>`; return; }
  const got=(r.tasks||[]).filter(x=>words(ans[x.id]||'')>=10);
  box.innerHTML=got.map(x=>`<div class="ai"><h3>${TN[x.id]} · AI imtihonchi <small>${x.words} so'z</small></h3>
    ${x.task!=null?`<div class="crit"><div><b>${x.task}/6</b><small>Vazifa</small></div><div><b>${x.org}/6</b><small>Tuzilish</small></div><div><b>${x.lex}/6</b><small>Lug'at</small></div><div><b>${x.gram}/6</b><small>Grammatika</small></div></div>`:''}
    ${x.good_uz?`<div class="lab">Yaxshi tomoni</div><div>${esc(x.good_uz)}</div>`:''}
    ${x.fix_uz?`<div class="lab">Eng muhim tuzatish</div><div>${esc(x.fix_uz)}</div>`:''}
    ${(x.corr||[]).length?`<div class="lab">Xatolar</div>${x.corr.map(c=>`<div class="cr"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.uz)}</small></div>`).join('')}`:''}
    ${x.model?`<div class="lab">AI namunasi</div><div class="paper" style="margin-top:8px;font-size:15px">${esc(x.model).replace(/\n/g,'<br>')}</div>`:''}</div>`).join('')+`<p class="src">AI baholash taxminiy va mashq uchun; rasmiy ball emas.</p>`;
  xp(10);
}

/* =====================================================================
   BAHOLASH
   ===================================================================== */
function rubric(back){
  page('Qanday baholanadi','Writing',`
   <div class="sum"><div><b>0–5</b><small>Task 1.1</small></div><div><b>0–5</b><small>Task 1.2</small></div><div><b>0–5</b><small>Part 2</small></div></div>
   <p class="wp" style="margin-top:14px">Har topshiriqqa bitta umumiy ball qo'yiladi: mazmun, uslub, lug'at, grammatika va bog'lanish birga ko'riladi. Uch ball yig'indisi (0–15) 75 ballik standart shkalaga o'tkaziladi. Rasmiy namunada <b>8 ball → 47 (B1)</b>, <b>12 ball → 61 (B2)</b>.</p>
   <p class="wp">Har topshiriq o'z darajasiga qarab baholanadi: 1.1 — B1, 1.2 — B2, Part 2 — C1.</p>
   <h2 class="wh">Ballar</h2>
   <div class="lg">${S.D.rubric.map(([v,n,d])=>`<div class="mk"><span class="v">${v}</span><span><b>${esc(n)}</b><small>${esc(d)}</small></span></div>`).join('')}</div>
   <h2 class="wh">Nima ball tushiradi</h2>
   <div class="lg">${["Xatdagi savollardan biri javobsiz qolishi (1.2 da eng ko'p uchraydi).","Uslub aralashishi: «Hi» bilan boshlab, «Yours faithfully» bilan tugatish; rasmiy xatda I'm, gonna.","Part 2 da pozitsiya noaniq: rasmiy namunada «stance is not clear» uchun 2 ball qo'yilgan.","So'z soni chegaradan ancha past yoki ancha yuqori.","Yodlangan shablon — mavzuga moslashtirilmagan umumiy gaplar.","Grammatika va so'z tanlash xatolari tushunmovchilik keltirishi."].map(x=>`<div class="tip"><span class="s">${I.warn}</span><span>${esc(x)}</span></div>`).join('')}</div>
   <p class="src">Manba: ${esc(S.D.src)}. Mezonlar tavsifi namunadagi imtihonchi izohlari asosida qisqartirib berilgan.</p>`,back);
}

/* =====================================================================
   MASHQLAR
   ===================================================================== */
const DN={clinic:"Xatolar klinikasi",reg:"Rasmiy yoki norasmiy?",regx:"Rasmiylashtiring",stance:"Pozitsiya aniqmi?",link:"Bog'lovchilar"};
function drill(kind){
  const D=S.D; let items=shuffle(D[kind]), i=0, sc=0;
  const el=page(DN[kind],'Writing · mashq',`<div class="dpr"><i></i></div><div id="dW"></div>`,home); const W=$(el,'#dW');
  const pr=()=>{ $(el,'.dpr i').style.width=(i/items.length*100)+'%'; };
  const nextBtn=()=>`<button class="wbtn pri wfull" style="margin-top:16px" id="dN">${i<items.length-1?'Keyingisi':'Natija'} ${I.next}</button>`;
  const go=()=>{ $(W,'#dN').onclick=()=>{ i++; one(); }; $(W,'#dN').scrollIntoView({block:'nearest',behavior:'smooth'}); };
  const fb=(ok,h)=>`<div class="fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${h}</div>`;
  function one(){ pr(); if(i>=items.length) return end(); const it=items[i];
    const K=`<div class="k"><span>${i+1} / ${items.length}</span><span>${sc} to'g'ri</span></div>`;
    if(kind==='clinic'){ const [s0,w,r,uz]=it, a=s0.indexOf(w), b=a+w.length; let toks=[]; const re=/\S+/g; let m; while((m=re.exec(s0))) toks.push([m.index,m.index+m[0].length,m[0]]);
      W.innerHTML=`<div class="dc">${K}<div class="q">${toks.map(([x,y,tx],j)=>`<span class="tk" data-j="${j}" data-w="${x<b&&y>a?1:0}">${esc(tx)}</span>`).join(' ')}</div><p class="wp">Xato so'zni bosing.</p><div id="dF"></div></div>`;
      let done=false; $$(W,'.tk').forEach(x=>x.onclick=()=>{ if(done) return; done=true; const ok=x.dataset.w==='1'; if(ok) sc++;
        $$(W,'.tk').forEach(y=>{ if(y.dataset.w==='1') y.classList.add(ok?'bad':'miss'); }); if(!ok) x.classList.add('no');
        $(W,'#dF').innerHTML=fb(ok,`<div class="fix">${esc(s0.slice(0,a))}<ins>${esc(r)}</ins>${esc(s0.slice(b))}</div>${esc(uz)}`)+nextBtn(); go(); });
      return; }
    if(kind==='reg'){ const [s0,f]=it;
      W.innerHTML=`<div class="dc">${K}<div class="q">${esc(s0)}</div><div class="opts two"><button class="opt" data-v="0">Norasmiy · 1.1</button><button class="opt" data-v="1">Rasmiy · 1.2</button></div><div id="dF"></div></div>`;
      $$(W,'.opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.v===f; if(ok) sc++; $$(W,'.opt').forEach(y=>{ y.disabled=true; if(+y.dataset.v===f) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
        $(W,'#dF').innerHTML=fb(ok,f?"Rasmiy: to'liq shakllar, neytral so'zlar, odobli so'rov.":"Norasmiy: qisqartmalar, og'zaki iboralar, his-tuyg'u ochiq.")+nextBtn(); go(); });
      return; }
    // tanlov: regx / stance / link
    let q,opts,a,uz,lab;
    if(kind==='regx'){ q=it[0]; opts=it[1]; a=0; uz=it[2]; lab="Rasmiy xatga mos variantni tanlang"; }
    if(kind==='stance'){ q='“'+it[0]+'”'; opts=it[1]; a=it[2]; uz=it[3]; lab="Qaysi kirishda pozitsiya aniq?"; }
    if(kind==='link'){ q=it[0]; opts=it[1]; a=it[2]; uz=it[3]; lab="Bo'sh joyga mosini tanlang"; }
    const ord=shuffle(opts.map((x,j)=>j));
    W.innerHTML=`<div class="dc">${K}<p class="wp" style="margin:0 0 6px">${lab}</p><div class="q">${kind==='link'?esc(q).replace('___','<span class="gap">?</span>'):esc(q)}</div><div class="opts">${ord.map(j=>`<button class="opt" data-j="${j}">${esc(opts[j])}</button>`).join('')}</div><div id="dF"></div></div>`;
    $$(W,'.opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===a; if(ok) sc++; $$(W,'.opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===a) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
      if(kind==='link'){ const g=$(W,'.gap'); if(g) g.textContent=opts[a]; }
      $(W,'#dF').innerHTML=fb(ok,esc(uz))+nextBtn(); go(); });
  }
  function end(){ pr(); const d=store(); d.best=d.best||{}; const p=sc/items.length; const b=d.best[kind]; if(!b||sc>b.s) d.best[kind]={s:sc,n:items.length,p}; save(d); if(p>=.6) xp(Math.round(sc/2));
    W.innerHTML=`<div class="dend"><b>${sc}/${items.length}</b><p>${p>=.9?"Ajoyib natija.":p>=.7?"Yaxshi. Xatolarni yana bir ko'rib chiqing.":"Yana bir marta urinib ko'ring — savollar aralashib chiqadi."}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="wbtn pri" id="dA">Qayta</button><button class="wbtn" id="dH">Bosh sahifa</button></div></div>`;
    $(W,'#dA').onclick=()=>drill(kind); $(W,'#dH').onclick=home; }
  one();
}

/* =====================================================================
   TO'LIQ MASHQ (60 daqiqa)
   ===================================================================== */
function mockPick(){ const D=S.D, d=store(), mk=d.mock||{};
  const el=page("To'liq mashq",'Writing · 60 daqiqa',`<p class="wp" style="margin-bottom:12px">Topshiriqni tanlang. Taymer 60 daqiqadan boshlanadi; vaqt tugasa, javoblar avtomatik topshiriladi. Tavsiya: 1.1 — ${TM['1.1']}, 1.2 — ${TM['1.2']}, Part 2 — ${TM['2']} daqiqa.</p>
   <div class="lg">${D.sets.map((s,i)=>{ const m=mk[s.id]; return `<button class="lr" data-s="${s.id}"><span class="n">${i+1}</span><span class="tx"><b>${esc(s.t)}</b><small>Part 2: ${esc(s.t2.q)}</small></span>${m&&m.res?`<span class="r ok">${m.res}/15</span>`:m&&m.left!=null?`<span class="r">${mmss(m.left)}</span>`:''}<span class="ch">${I.next}</span></button>`; }).join('')}</div>`,home);
  $$(el,'[data-s]').forEach(b=>b.onclick=()=>mock(b.dataset.s)); }
function mock(sid){ const D=S.D, s=D.sets.find(x=>x.id===sid), d=store(); d.mock=d.mock||{};
  let M=d.mock[sid]; if(!M||M.res!=null) M=d.mock[sid]={a:{'1.1':'','1.2':'','2':''},left:3600};
  let cur='1.1', left=M.left, last=Date.now(), finished=false;
  const el=page(s.t,"To'liq mashq",`<div class="mtabs" id="mT"></div><div id="mB"></div>
   <button class="wbtn pri wfull" style="margin-top:16px" id="mEnd">Topshirish</button>`,()=>{ persist(); mockPick(); },`<span class="wrz-tr" id="mClk">${I.clock}<span>${mmss(left)}</span></span>`);
  const persist=()=>{ const d2=store(); d2.mock=d2.mock||{}; d2.mock[sid]={a:M.a,left:Math.max(0,Math.round(left))}; save(d2); };
  const tabs=()=>{ $(el,'#mT').innerHTML=['1.1','1.2','2'].map(t=>{ const n=words(M.a[t]), ok=n>=TW[t][0]*.9; return `<button data-t="${t}" aria-pressed="${t===cur}" class="${ok?'ok':''}">${TN[t]}<small>${n} so'z</small></button>`; }).join('');
    $$(el,'#mT button').forEach(b=>b.onclick=()=>{ cur=b.dataset.t; body(); tabs(); }); };
  const body=()=>{ const B=$(el,'#mB'), t=cur;
    B.innerHTML=`${t==='2'?forumCard(s):inmail(s,{ins:esc(t==='1.1'?s.t11:s.t12)})}
     <div class="paper ed" style="margin-top:14px"><textarea class="ta" id="mTa" spellcheck="false" placeholder="${t==='2'?'In my view, …':t==='1.1'?'Hi …,':'Dear …,'}">${esc(M.a[t])}</textarea></div>
     <div class="meter"><span class="bar"><i></i></span><span><b id="mN">${words(M.a[t])}</b> / ${t==='1.1'?'~50':TW[t][0]+'–'+TW[t][1]}</span></div>`;
    const ta=$(B,'#mTa'), cap=TW[t][1]*1.3; const grow=()=>{ ta.style.height='auto'; ta.style.height=Math.max(270,ta.scrollHeight)+'px'; };
    const u=()=>{ const n=words(ta.value); $(B,'#mN').textContent=n; const i=$(B,'.meter i'); i.style.width=Math.min(100,n/cap*100)+'%'; i.className=n>TW[t][1]*1.1?'over':n>=TW[t][0]*.9?'ok':''; };
    ta.addEventListener('input',()=>{ M.a[t]=ta.value; grow(); u(); tabs(); }); grow(); u(); };
  tabs(); body();
  const tick=setInterval(()=>{ const now=Date.now(); left-=(now-last)/1000; last=now; const c=$(el,'#mClk'); if(c){ c.querySelector('span').textContent=mmss(Math.max(0,left)); c.classList.toggle('low',left<300); }
    if(Math.round(left)%10===0) persist(); if(left<=0&&!finished){ toast("Vaqt tugadi — javoblar topshirildi."); done(); } },1000);
  S.view={destroy(){ clearInterval(tick); if(!finished) persist(); }};
  $(el,'#mEnd').onclick=()=>{ const empty=['1.1','1.2','2'].filter(t=>!words(M.a[t])); if(empty.length&&!confirm(`${empty.map(t=>TN[t]).join(', ')} yozilmagan. Baribir topshirasizmi?`)) return; done(); };
  function done(){ finished=true; clearInterval(tick); const used=3600-Math.max(0,left); mockResult(s,M.a,used); }
}
function mockResult(s,a,used){ const st=store(); st.mock=st.mock||{}; st.mock[s.id]={a,left:0,res:null}; save(st);
  const marks={};
  const el=page('Natija',`To'liq mashq · ${s.t}`,`
   <div class="sum">${['1.1','1.2','2'].map(t=>`<div><b>${words(a[t])}</b><small>${TN[t]} · so'z</small></div>`).join('')}</div>
   <p class="wp" style="margin-top:12px">Sarflangan vaqt: <b>${mmss(used)}</b>. Har topshiriqni ko'rib chiqing, namunaga solishtiring va o'zingizni baholang.</p>
   ${['1.1','1.2','2'].map(t=>{ const A=analyze(t,a[t]||'',s), bad=A.R.filter(x=>!x[0]);
     return `<h2 class="wh">${TN[t]} · ${TD[t]}</h2><div class="eye" style="margin-top:0">${a[t]&&words(a[t])?(bad.length?bad.slice(0,5).map(([,m])=>`<div class="ck no"><span class="s">${I.warn}</span><span>${m}</span></div>`).join(''):`<div class="ck ok"><span class="s">${I.ok}</span><span>Avtomatik tekshiruvda muammo topilmadi.</span></div>`):`<div class="ck no"><span class="s">${I.warn}</span><span>Javob yozilmagan — 0 ball.</span></div>`}</div>
       <div class="tools"><button data-sh="${t}">Namuna</button><button data-rt="${t}">Baholash</button></div><div id="mx${t.replace('.','')}"></div>`; }).join('')}
   <div class="sum" style="margin-top:22px"><div style="grid-column:1/-1"><b id="mTot">–/15</b><small>O'zingiz qo'ygan ballar yig'indisi</small></div></div>
   <div class="acts"><button class="wbtn" id="mAgain">Yangi mashq</button><button class="wbtn pri" id="mAI">AI tekshiruv</button></div><div id="mOut"></div>`,mockPick);
  const tot=()=>{ const v=['1.1','1.2','2'].map(t=>marks[t]); if(v.every(x=>x!=null)){ const sum=v.reduce((x,y)=>x+y,0); $(el,'#mTot').textContent=sum+'/15'; const d=store(); d.mock=d.mock||{}; d.mock[s.id]={a,left:0,res:sum}; save(d); } else $(el,'#mTot').textContent=`${v.filter(x=>x!=null).reduce((x,y)=>x+y,0)} / 15 · ${v.filter(x=>x==null).length} ta qoldi`; };
  $$(el,'[data-sh]').forEach(b=>b.onclick=()=>{ const t=b.dataset.sh, B=$(el,'#mx'+t.replace('.','')); B.innerHTML=`<div class="paper" style="margin-top:10px">${paperHTML(s.m[t])}</div>`; });
  $$(el,'[data-rt]').forEach(b=>b.onclick=()=>{ const t=b.dataset.rt, B=$(el,'#mx'+t.replace('.',''));
    B.innerHTML=`<div class="lg" style="margin-top:10px">${S.D.rubric.map(([v,n])=>`<button class="mk" data-v="${v}" aria-pressed="${marks[t]===v}"><span class="v">${v}</span><span><b>${esc(n)}</b></span></button>`).join('')}</div>`;
    $$(B,'.mk').forEach(x=>x.onclick=()=>{ marks[t]=+x.dataset.v; $$(B,'.mk').forEach(y=>y.setAttribute('aria-pressed',y===x)); tot(); }); });
  $(el,'#mAgain').onclick=mockPick;
  $(el,'#mAI').onclick=()=>aiCheck($(el,'#mOut'),s,a);
  xp(15); tot();
}

window.WDMLWr={open,close};
})();
