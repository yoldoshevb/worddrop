/* =====================================================================
   WordDrop — Multilevel Writing · Task 1.1 · Task 1.2 · Part 2 — v10 (Part 2: 84 savol, 7 savol turi; namunalar ro'yxati; so'z tanlash va «So'zlar bog'i» — mlwords.v1.js)
   ---------------------------------------------------------------------
   Tizim yozish jarayoni atrofida qurilgan (listening kursidan farqli):
     Bosh sahifa: «Keyingi qadam» (tavsiya mexanizmi), har topshiriq bo'yicha darajangiz,
                  takrorlanayotgan xatolar → tegishli mashq, Ishlarim (portfel), to'liq mashq.
     Topshiriq markazi: Usul (5 qadam + mini-savol) · Namunalar (rangli anatomiya, 20 ta) ·
                  Yozish (20 ta topshiriq holati bilan) · Iboralar.
     Yozish jarayoni (5 bosqich): 1 Tahlil → 2 Reja → 3 Yozish → 4 Tekshirish → 5 Baholash,
                  so'ng qayta yozish (versiyalar) va v1↔v2 farqi.
     AI imtihonchi: ml-wr funksiyasi — rasmiy 0–5 ball, 4 mezon, savollar qamrovi, tuzatishlar,
                  yaxshilangan versiya (farqi bilan) va keyingi mashq yo'nalishi (faqat Pro / admin).
     Kuzatuv: har versiyadagi avtomatik tekshiruv xatolari saqlanadi; tez-tez takrorlanganlari
                  bosh sahifada mashq bilan ko'rsatiladi.
     Mashqlar: xatolar klinikasi, rasmiy/norasmiy, rasmiylashtirish, pozitsiya, bog'lovchilar,
                  darajani ko'tarish (C1 tuzilmalar); mavzu lug'ati.
   Format: UZBMB «Yozma ish yangi format namuna» (2025-yil oktabr). Ma'lumot: ml-wr/data.v2.json
           (tools/mlwr_content.py + tools/mlwr_sets2.py). Saqlash: localStorage wd_mlwr_v1 (v1 qoralamalari ko'chiriladi).
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLWr) return;
const LS='wd_mlwr_v1', BASE='ml-wr/', HASH='#mlwr', DATA='data.v4.json';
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
  plus:SV('<path d="M12 5v14M5 12h14"/>',16), pen:SV('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',20)
};
const TS=['1.1','1.2','2'];
const TN={'1.1':'Task 1.1','1.2':'Task 1.2','2':'Part 2'};
const TD={'1.1':"Do'stga xat",'1.2':'Rasmiy xat','2':'Forum posti'};
const TW={'1.1':[40,60,50],'1.2':[120,150,135],'2':[180,200,190]};
const TM={'1.1':10,'1.2':20,'2':30};
const TL={'1.1':'B1','1.2':'B2','2':'C1'};
const STG=['Tahlil','Reja','Yozish','Tekshirish','Baholash'];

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
.wrz .inmail .body{font-family:'Literata',Georgia,serif;font-size:16px;line-height:1.55;white-space:pre-line}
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
.wrz .dc .q{font-family:'Literata',Georgia,serif;font-size:21px;line-height:1.45;margin:2px 0 16px}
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
.wrz .fb .fix{font-family:'Literata',Georgia,serif;font-size:17px;color:var(--i9,#12172B);margin:4px 0}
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

.wrz .mock{background:var(--wsur);color:inherit;box-shadow:var(--shd)}.wrz .mock small{color:var(--w5);opacity:1}.wrz .mock .t{color:var(--wb)}
.wrz .nx{width:100%;display:flex;align-items:center;gap:16px;text-align:left;border:0;border-radius:22px;padding:18px 18px 18px 20px;background:var(--wb);color:#fff;box-shadow:0 14px 28px -16px rgba(47,111,237,.8)}
.wrz .nx .tx{flex:1;min-width:0}
.wrz .nx small{display:block;font-size:13px;font-weight:600;opacity:.82}
.wrz .nx b{display:block;font-size:19px;font-weight:800;margin-top:2px;letter-spacing:-.01em}
.wrz .nx span.s{display:block;font-size:13.5px;opacity:.85;margin-top:3px;line-height:1.4}
.wrz .nx .go{width:46px;height:46px;border-radius:15px;background:#fff;color:var(--wb);display:grid;place-items:center;flex:none;box-shadow:0 3px 0 rgba(10,30,90,.25)}
.wrz .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.wrz .tile{border:0;background:var(--wsur);border-radius:18px;box-shadow:var(--shd);padding:14px 12px 12px;text-align:left;display:flex;flex-direction:column;gap:2px;min-height:118px}
.wrz .tile .n{font-size:13px;font-weight:800;color:var(--wb)}
.wrz .tile b{font-size:14.5px;font-weight:700;line-height:1.25}
.wrz .tile .m{margin-top:auto;font-size:24px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.wrz .tile .m small{font-size:13px;color:var(--w5);font-weight:700;letter-spacing:0}
.wrz .tile .c{font-size:12.5px;color:var(--w5);font-weight:600}
.wrz .stg{display:flex;gap:4px;margin:0 0 16px}
.wrz .stg button{flex:1;border:0;background:transparent;padding:0;display:flex;flex-direction:column;gap:6px;align-items:stretch;text-align:center;font-size:12px;font-weight:700;color:var(--w5)}
.wrz .stg button i{height:5px;border-radius:3px;background:var(--wln)}
.wrz .stg button.done i{background:var(--wok)}
.wrz .stg button.on{color:var(--i9,#12172B)}
.wrz .stg button.on i{background:var(--wb)}
.wrz .sth{font-size:20px;font-weight:800;margin:0 2px 4px;letter-spacing:-.01em}
.wrz .stp{font-size:14.5px;line-height:1.55;color:var(--w7);margin:0 2px 14px}
.wrz .fld{background:var(--wsur);border-radius:16px;box-shadow:var(--shd);padding:12px 14px;margin-bottom:10px}
.wrz .fld label{display:block;font-size:13.5px;font-weight:700;color:var(--w7);margin-bottom:6px}
.wrz .fld label small{font-weight:600;color:var(--w5)}
.wrz .fld textarea,.wrz .fld input{width:100%;border:0;outline:0;background:var(--bg,#F6F8FC);border-radius:10px;padding:9px 11px;font:inherit;font-size:15px;line-height:1.45;color:inherit;resize:none}
.wrz .fld textarea{min-height:44px}
.wrz .chs{display:flex;gap:8px;flex-wrap:wrap}
.wrz .chs button{border:0;border-radius:12px;padding:10px 14px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);font-weight:700;font-size:14.5px}
.wrz .chs button[aria-pressed="true"]{background:var(--wsoft);box-shadow:inset 0 0 0 2px var(--wb);color:var(--wb)}
.wrz .pair{font-size:14px;line-height:1.5;color:var(--w7);margin-top:8px}
.wrz .pair b{color:var(--i9,#12172B)}
.wrz .plan{background:var(--wsur);border-radius:16px;box-shadow:var(--shd);margin-bottom:12px}
.wrz .plan summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;padding:12px 14px;font-size:14px;font-weight:800}
.wrz .plan summary::-webkit-details-marker{display:none}
.wrz .plan summary small{color:var(--wb);font-weight:700}
.wrz .plan .pl{padding:0 14px 12px;display:grid;gap:6px}
.wrz .plan .pl div{font-size:14px;line-height:1.45;color:var(--w7)}
.wrz .plan .pl b{color:var(--i9,#12172B);font-weight:700}
.wrz .rv{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:0;background:transparent;padding:12px 16px;font-size:14.5px;line-height:1.45}
.wrz .rv+.rv{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .rv i{width:24px;height:24px;border-radius:8px;flex:none;display:grid;place-items:center;background:var(--wln);color:transparent}
.wrz .rv[aria-pressed="true"] i{background:var(--wok);color:#fff}
.wrz .bar2{display:flex;gap:10px;margin-top:16px}
.wrz .bar2 .wbtn{flex:1}
.wrz .mth{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:20px 18px}
.wrz .mth .k{font-size:13.5px;font-weight:700;color:var(--w5);margin-bottom:6px}
.wrz .mth h3{font-size:21px;margin:0 0 8px;letter-spacing:-.01em}
.wrz .mth p{font-size:15px;line-height:1.6;color:var(--w7);margin:0 0 16px}
.wrz .mth .qq{font-weight:700;font-size:15px;margin:0 0 10px}
.wrz .diff{font-size:15.5px;line-height:30px}
.wrz .diff del{background:rgba(228,72,78,.14);color:#C2363C;text-decoration:line-through}
.wrz .diff ins{background:rgba(22,163,74,.16);color:#127A3A;text-decoration:none}
.wrz .vtab{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}
.wrz .vtab button{border:0;border-radius:10px;padding:7px 12px;font-weight:700;font-size:13.5px;background:var(--wsur);box-shadow:var(--shd)}
.wrz .vtab button[aria-pressed="true"]{background:var(--wb);color:#fff}
.wrz .voc{display:grid;grid-template-columns:1fr;gap:0}
.wrz .hint{font-size:13px;color:var(--w5);margin:8px 2px 0;line-height:1.5}
.wrz .ndot{display:inline-block;min-width:22px;height:22px;border-radius:7px;background:rgba(217,119,6,.14);color:var(--wwarn);font-size:12.5px;font-weight:800;text-align:center;line-height:22px;padding:0 6px}
.wrz .aim{display:flex;align-items:baseline;gap:6px;margin:2px 0 12px}.wrz .aim b{font-size:46px;font-weight:800;letter-spacing:-.03em;line-height:1;color:var(--wb)}.wrz .aim span{font-size:20px;font-weight:800;color:var(--w5)}.wrz .aim small{display:block;font-size:13px;font-weight:600;margin-top:2px}

/* v4: javob varag'i */
.wrz .paper{--lh:32px;position:relative;border-radius:3px 3px 12px 12px;padding:24px 18px 26px 52px;color:#1D2130;font-family:'Literata',Georgia,'Times New Roman',serif;font-size:16.5px;line-height:var(--lh);
 background-color:#FFFCF5;background-image:linear-gradient(90deg,transparent 38px,rgba(214,74,82,.42) 38px,rgba(214,74,82,.42) 39px,transparent 39px,transparent 41px,rgba(214,74,82,.30) 41px,rgba(214,74,82,.30) 42px,transparent 42px),repeating-linear-gradient(to bottom,transparent 0 calc(var(--lh) - 1px),rgba(64,104,196,.17) calc(var(--lh) - 1px) var(--lh)),url(ml-wr/paper.v1.webp);
 background-origin:border-box,content-box,border-box;background-clip:border-box,content-box,border-box;background-position:0 0,0 0,0 0;background-size:auto,auto,256px 256px;
 box-shadow:0 1px 2px rgba(70,50,20,.10),0 0 0 1px rgba(70,50,20,.05),5px 6px 0 -1px #F2ECDF,5px 6px 0 0 rgba(70,50,20,.08),0 22px 36px -24px rgba(50,35,10,.45);-webkit-user-select:none;user-select:none}
.wrz .paper p{margin:0}.wrz .paper p+p{margin-top:0}
.wrz .paper.ed{padding-top:12px;padding-bottom:18px;-webkit-user-select:text;user-select:text}
.wrz .pp-h{display:flex;justify-content:space-between;align-items:center;height:var(--lh);font-family:'Inter',system-ui,sans-serif;font-size:12.5px;font-weight:700;color:#8C8577;letter-spacing:.01em}
.wrz .pp-h b{color:#5B5546;font-weight:700}
.wrz .pp-h .n{font-variant-numeric:tabular-nums}
.wrz .pp-h .n.ok{color:#15803D}.wrz .pp-h .n.over{color:#B45309}
.wrz textarea.ta{font-family:'Literata',Georgia,'Times New Roman',serif;font-size:16.5px;line-height:var(--lh,32px);min-height:calc(var(--lh,32px)*9);caret-color:#2F6FED;color:#1D2130;-webkit-user-select:text;user-select:text}
.wrz textarea.ta::placeholder{color:#B3AB9C;font-style:italic}
.wrz textarea.ta::selection,.wrz .paper ::selection{background:rgba(47,111,237,.18)}
.wrz .paper .seg-r{padding:3px 1px}
.wrz .paper.diff del,.wrz .paper.diff ins{padding:1px 1px;border-radius:3px}
body.dark .wrz .paper{color:#E6E8F0;background-color:#1D2130;background-image:linear-gradient(90deg,transparent 38px,rgba(255,120,120,.30) 38px,rgba(255,120,120,.30) 39px,transparent 39px,transparent 41px,rgba(255,120,120,.20) 41px,rgba(255,120,120,.20) 42px,transparent 42px),repeating-linear-gradient(to bottom,transparent 0 calc(var(--lh) - 1px),rgba(140,170,255,.14) calc(var(--lh) - 1px) var(--lh)),linear-gradient(transparent,transparent);
 box-shadow:0 1px 2px rgba(0,0,0,.4),0 0 0 1px rgba(255,255,255,.04),5px 6px 0 -1px #171A24,0 22px 36px -24px rgba(0,0,0,.7)}
body.dark .wrz textarea.ta{color:#E6E8F0}body.dark .wrz textarea.ta::placeholder{color:#6E7486}
body.dark .wrz .pp-h{color:#7E8496}body.dark .wrz .pp-h b{color:#A8AEBF}
@media (max-width:420px){ .wrz .paper{padding-left:48px;padding-right:14px;font-size:16px} .wrz textarea.ta{font-size:16px} .wrz .paper{background-image:linear-gradient(90deg,transparent 34px,rgba(214,74,82,.42) 34px,rgba(214,74,82,.42) 35px,transparent 35px,transparent 37px,rgba(214,74,82,.30) 37px,rgba(214,74,82,.30) 38px,transparent 38px),repeating-linear-gradient(to bottom,transparent 0 calc(var(--lh) - 1px),rgba(64,104,196,.17) calc(var(--lh) - 1px) var(--lh)),url(ml-wr/paper.v1.webp)} body.dark .wrz .paper{background-image:linear-gradient(90deg,transparent 34px,rgba(255,120,120,.30) 34px,rgba(255,120,120,.30) 35px,transparent 35px),repeating-linear-gradient(to bottom,transparent 0 calc(var(--lh) - 1px),rgba(140,170,255,.14) calc(var(--lh) - 1px) var(--lh)),linear-gradient(transparent,transparent)} }
.wrz .ph .ic{display:none}


/* v7: savol turlari, g'oya banki */
.wrz .qt{padding:12px 16px;display:grid;grid-template-columns:1fr auto;gap:2px 10px}
.wrz .lg .qt+.qt{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .qt b{font-size:15px}.wrz .qt .ex{grid-column:1;font-family:'Literata','Literata',Georgia,serif;font-size:14px;color:var(--wb)}
.wrz .qt small{grid-column:1/-1;font-size:13px;color:var(--w5);line-height:1.5;margin-top:2px}
.wrz .qt .n{grid-column:2;grid-row:1;font-size:12.5px;font-weight:700;color:var(--w5)}
.wrz .ideas{background:var(--wsur);border-radius:16px;box-shadow:var(--shd);margin:0 0 10px}
.wrz .ideas summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;padding:12px 14px;font-size:14px;font-weight:800}
.wrz .ideas summary::-webkit-details-marker{display:none}.wrz .ideas summary small{color:var(--wb);font-weight:700}
.wrz .id-b{padding:0 14px 12px}
.wrz .id-g{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.wrz .id-g b{width:100%;font-size:12.5px;color:var(--w5);font-weight:800}
.wrz .id-g button,.wrz .id-g span{border:0;border-radius:10px;padding:7px 10px;font-size:13.5px;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1px var(--wln);text-align:left;line-height:1.35}
.wrz .id-g button.used{background:var(--wsoft);box-shadow:inset 0 0 0 1.5px var(--wb);color:var(--wb)}
.wrz .id-g span{color:var(--w7)}
/* v6: til mashg'uloti */
.wrz .tr-hero{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:18px 18px 16px;display:grid;grid-template-columns:1fr auto;gap:12px 14px;align-items:center}
.wrz .tr-hl b{display:block;font-size:18px;font-weight:800}.wrz .tr-hl span{display:block;font-size:13.5px;color:var(--w5);margin-top:3px;line-height:1.4}
.wrz .tr-meter{grid-column:1/-1}
.wrz .tr-meter span,.wrz .tr-ub{display:flex;height:7px;border-radius:4px;background:var(--wln);overflow:hidden}
.wrz .tr-meter i,.wrz .tr-ub i{display:block;height:100%;background:var(--wok)}.wrz .tr-meter i.s,.wrz .tr-ub i.s{background:color-mix(in srgb,var(--wok) 40%,transparent)}
.wrz .tr-meter small{display:block;font-size:12.5px;color:var(--w5);margin-top:6px}.wrz .tr-meter small b{color:var(--i9,#12172B)}
.wrz .tr-ub{height:4px;margin-top:8px;max-width:180px}
.wrz .tr-row{display:flex;gap:12px;align-items:flex-start;padding:11px 16px;font-size:15px;line-height:1.5}
.wrz .lg .tr-row+.tr-row,.wrz .lg .tr-row+.lr{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .tr-s{flex:1;min-width:0;font-family:'Literata','Literata',Georgia,serif}.wrz .tr-s small{display:block;font-family:'Inter',system-ui,sans-serif;font-size:13px;color:var(--w5);margin-top:2px;line-height:1.45}
.wrz .tr-a{color:var(--wb);font-weight:700;background:color-mix(in srgb,var(--wb) 10%,transparent);border-radius:5px;padding:0 4px}
.wrz .tr-z{color:var(--w5);font-weight:700;padding:0 4px}
.wrz .tr-dot{display:inline-block;width:9px;height:9px;border-radius:50%;flex:none;margin-top:8px;background:var(--wln)}
.wrz .tr-dot.bm{background:color-mix(in srgb,var(--wok) 45%,transparent)}.wrz .tr-dot.bs{background:var(--wok)}
.wrz .hint .tr-dot{margin:0 4px 0 8px;vertical-align:0}
.wrz .tr-rule{background:var(--wsur);border-radius:18px;box-shadow:var(--shd);overflow:hidden;margin-bottom:14px}
.wrz .tr-rule div{display:grid;grid-template-columns:96px 1fr;gap:12px;padding:11px 16px;font-size:14px;line-height:1.5}
.wrz .tr-rule div+div{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .tr-rule b{color:var(--wb)}.wrz .tr-rule span{color:var(--w7)}
.wrz .tr-card{background:var(--wsur);border-radius:22px;box-shadow:var(--shd);padding:20px 18px 18px}
.wrz .tr-k{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--w5);margin-bottom:14px}
.wrz .tr-big{font-family:'Literata','Literata',Georgia,serif;font-size:22px;line-height:1.5;margin:4px 0 12px}
.wrz .tr-uz{font-size:15px;line-height:1.55;color:var(--w7)}
.wrz .tr-ex{font-family:'Literata','Literata',Georgia,serif;font-size:16.5px;line-height:1.55;margin-top:12px;color:var(--w7)}
.wrz .tr-no{display:grid;gap:4px;margin-top:12px;font-family:'Literata','Literata',Georgia,serif;font-size:15px;color:#B4484E}
.wrz .tr-no s{text-decoration-thickness:1.5px}
.wrz .tr-q{font-family:'Literata','Literata',Georgia,serif;font-size:21px;line-height:1.7;margin:2px 0 14px}
.wrz .tr-gap{display:inline-block;min-width:64px;border-bottom:2px solid var(--wb);text-align:center;padding:0 4px;line-height:1.3;color:var(--wb);font-weight:700}
.wrz .tr-gap.ok{border-color:var(--wok);color:var(--wok)}.wrz .tr-gap.bad{border-color:#E4484E}
.wrz .tr-gap s{color:#E4484E;font-weight:600}.wrz .tr-gap .ok{color:var(--wok)}
.wrz .tr-in{border:0;outline:0;background:transparent;font:inherit;font-weight:700;color:var(--wb);width:5.5ch;text-align:center;padding:0;line-height:1.3}
.wrz .tr-in.w{width:9ch}
.wrz .tr-fixin{margin:-4px 0 12px}.wrz .tr-fixin .tr-in{width:100%;text-align:left;border-bottom:2px solid var(--wb);font-family:'Literata','Literata',Georgia,serif;font-size:20px;padding:4px 2px}
.wrz .tr-wr{color:#E4484E;font-weight:700;background:rgba(228,72,78,.1);border-radius:5px;padding:0 4px}
.wrz .tr-lab{font-size:14px;color:var(--w5);margin:0 0 6px}
.wrz .tr-uz2{font-size:14.5px;color:var(--w7);margin:-4px 0 8px;line-height:1.5}
.wrz .tr-hint{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:16px;letter-spacing:.18em;color:var(--w5);margin-bottom:10px}
.wrz .tr-hint small{font-family:'Inter',sans-serif;letter-spacing:0;font-size:12.5px;margin-left:6px}
.wrz .tr-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.wrz .tr-o{border:0;border-radius:14px;min-height:56px;font-size:18px;font-weight:700;background:var(--bg,#F6F8FC);box-shadow:inset 0 0 0 1.5px var(--wln);font-family:'Literata','Literata',Georgia,serif}
.wrz .tr-o:not(:disabled):hover{box-shadow:inset 0 0 0 1.5px var(--wb)}
.wrz .tr-o.right{background:rgba(22,163,74,.13);box-shadow:inset 0 0 0 2px var(--wok);color:var(--wok)}
.wrz .tr-o.wrong{background:rgba(228,72,78,.1);box-shadow:inset 0 0 0 2px #E4484E;color:#C2363C}
.wrz .tr-act{display:flex;gap:8px;flex-wrap:wrap}
.wrz .tr-act .wbtn{flex:1;min-width:0;padding:0 10px;font-size:14.5px}
.wrz .tr-act .wbtn.pri{flex:1.3}
.wrz .tr-fb{margin-top:16px;font-size:14.5px;line-height:1.55;color:var(--w7)}
.wrz .tr-fb b{display:block;font-size:15.5px;margin-bottom:2px}
.wrz .tr-fb.ok>b{color:var(--wok)}.wrz .tr-fb.bad>b{color:#C2363C}
.wrz .tr-end{text-align:center;padding:26px 10px 10px}.wrz .tr-end b{display:block;font-size:54px;font-weight:800;letter-spacing:-.03em}.wrz .tr-end span{display:block;font-size:14.5px;color:var(--w7);margin-top:4px}
.wrz .tr-pe{padding:8px 16px 12px;box-shadow:inset 0 1px 0 var(--wln)}
.wrz .tr-pe .lab{font-weight:800;font-size:13.5px;margin:6px 0 2px;color:var(--w7)}
@media (max-width:380px){ .wrz .tr-q{font-size:19px} .wrz .tr-o{font-size:16px} }
@media (max-width:380px){ .wrz .tile b{font-size:13.5px} .wrz .tile .m{font-size:21px} }
.wrz .tiles{grid-template-columns:repeat(3,minmax(0,1fr))}.wrz .tile{min-width:0}
@media (max-width:380px){ .wrz .tiles{gap:8px} .wrz .tile{padding:12px 10px} }
@media (max-width:420px){ .wrz .wbtn{padding:0 12px;font-size:15px} }
body.dark .wrz .lr .n,body.dark .wrz .tile .n{color:#A9C2FF}
.wrz .nmh{position:sticky;top:0;z-index:3;display:flex;align-items:stretch;background:var(--wsur);border-radius:16px;box-shadow:var(--shd),0 0 0 1px var(--wln);margin:14px 0 0;overflow:hidden}
.wrz .nmh .ar{width:46px;flex:none;border:0;background:transparent;color:var(--wb);display:grid;place-items:center}.wrz .nmh .ar:active,.wrz .nmh .ct:active{background:var(--wsoft)}
.wrz .nmh .ct{flex:1;min-width:0;border:0;background:transparent;text-align:center;padding:9px 4px 10px}
.wrz .nmh small{display:block;font-size:12.5px;font-weight:600;color:var(--w5)}.wrz .nmh b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:15.5px;font-weight:750;line-height:1.3;margin:2px 0 3px}.wrz .nmh .dn{font-size:13px;font-weight:700;color:var(--wb)}
.wrz .hintp{color:var(--w5);font-size:13.5px;margin-top:12px}
.nmsh{position:absolute;inset:0;z-index:8;background:rgba(12,16,32,.5);display:flex;align-items:flex-end;justify-content:center;animation:nmF .18s}@keyframes nmF{from{opacity:0}}
.nmsh .bx{width:100%;max-width:640px;height:86%;background:var(--wsur);border-radius:22px 22px 0 0;display:flex;flex-direction:column;overflow:hidden;animation:nmU .24s cubic-bezier(.2,.8,.3,1)}@keyframes nmU{from{transform:translateY(60px)}}
.nmsh .hd{display:flex;align-items:center;padding:10px 8px 4px 20px}.nmsh .hd b{flex:1;font-size:18px;font-weight:800}
.nmsh input{margin:4px 16px 0;height:46px;border:1.5px solid var(--wln);border-radius:13px;background:transparent;color:inherit;font:inherit;font-size:16px;padding:0 14px;flex:none;-webkit-appearance:none;appearance:none}
.nmsh .fl{display:flex;gap:6px;overflow-x:auto;padding:10px 16px;flex:none;scrollbar-width:none}.nmsh .fl::-webkit-scrollbar{display:none}
.nmsh .fl button{flex:none;border:0;border-radius:11px;min-height:40px;padding:0 13px;background:var(--bg,#F6F8FC);font-size:14px;font-weight:650}.nmsh .fl i{font-style:normal;opacity:.6;font-weight:600}.nmsh .fl [aria-pressed=true]{background:var(--wb);color:#fff}
.nmsh .ls{flex:1;overflow-y:auto;padding:0 8px calc(16px + env(safe-area-inset-bottom,0px))}
.nmsh .ls button{width:100%;display:flex;gap:10px;align-items:flex-start;text-align:left;border:0;background:transparent;border-radius:14px;padding:12px}.nmsh .ls .cur{background:var(--wsoft)}
.nmsh .ck{width:20px;flex:none;color:var(--wok);margin-top:1px}.nmsh .ck svg{width:18px;height:18px}.nmsh .tx{flex:1;min-width:0}.nmsh .ls b{display:block;font-size:15.5px;font-weight:650;line-height:1.35}.nmsh .ls small{display:block;font-size:13px;color:var(--w5);margin-top:2px}.nmsh em{font-style:normal;color:#B45309;font-weight:650}body.dark .nmsh em{color:#F5B65B}
.nmsh .ls p{font-size:13.5px;color:var(--w5);line-height:1.5;padding:10px 12px;margin:0}
`;
function css(){ const o=document.getElementById('wrCss'); if(o&&o.dataset.v==='9') return; if(o) o.remove(); const s=document.createElement('style'); s.id='wrCss'; s.dataset.v='9'; s.textContent=CSS; document.head.appendChild(s);
  if(!document.getElementById('wrFont')){ const l=document.createElement('link'); l.id='wrFont'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap'; document.head.appendChild(l); } }

/* =====================================================================
   OCHISH / YOPISH
   ===================================================================== */
const S={el:null,D:null,L:null,PD:null,view:null};
async function open(o){ css(); if(S.el) close(true);
  const el=document.createElement('div'); el.className='wrz'; document.body.appendChild(el); S.el=el;
  ['copy','cut'].forEach(ev=>el.addEventListener(ev,e=>{ e.preventDefault(); npToast(); }));
  try{ if(location.hash!==HASH) history.pushState({wdwr:1},'',HASH); }catch(e){}
  window.addEventListener('popstate',onPop);
  el.innerHTML=top('Writing','Multilevel')+`<div class="wrz-sc"><div class="wrz-w" style="text-align:center;padding-top:60px;color:var(--w5);font-weight:700">Yuklanmoqda…</div></div>`;
  $(el,'[data-back]').onclick=()=>close();
  try{ const [a,b]=await Promise.all([S.D||fetch(BASE+DATA).then(r=>r.json()),S.L||fetch(BASE+'lang.v2.json').then(r=>r.json())]); S.D=a; S.L=b; S.PD=null; }catch(e){ toast("Yuklanmadi. Internetni tekshiring."); close(); return; }
  migrate(); if(S.el!==el) return; const g=o&&o.go; if(TS.includes(g)) hub(g); else if(g==='mock') mockPick(); else home(); }
function onPop(){ if(location.hash===HASH) return; close(true); }
function kill(){ if(S.view){ try{ S.view.destroy(); }catch(e){} S.view=null; } }
function close(fromPop){ window.removeEventListener('popstate',onPop); kill(); if(S.el){ S.el.remove(); S.el=null; } if(!fromPop){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
function top(title,sub,right){ return `<div class="wrz-top"><button class="wrz-ib" data-back aria-label="Orqaga">${I.back}</button><div class="wrz-tt"><small>${esc(sub)}</small><b>${esc(title)}</b></div>${right||''}</div>`; }
function page(title,sub,body,back,right){ kill(); const el=S.el; el.innerHTML=top(title,sub,right)+`<div class="wrz-sc"><div class="wrz-w">${body}</div></div>`; $(el,'[data-back]').onclick=back; $(el,'.wrz-sc').scrollTop=0; return el; }
const setOf=sid=>S.D.sets.find(x=>x.id===sid)||(S.D.p2||[]).find(x=>x.id===sid);
const setsFor=t=>t==='2'?S.D.sets.concat(S.D.p2||[]):S.D.sets;
const qtOf=s=>S.D.qtypes[s.qt]||S.D.qtypes.opinion;
const tpName=s=>(S.D.ideas[s.tp]||[''])[0];

/* =====================================================================
   MA'LUMOT MODELI: ishlar (works), versiyalar, xatolar
   ===================================================================== */
// work: {wid,sid,t,mock?,stage,plan:{},rv:{},cur,vers:[{txt,n,fl,self,ai,at}],at}
function migrate(){ const d=store(); if(d.v2) return; d.works=d.works||{};
  for(const [k,v] of Object.entries(d.dr||{})){ if(!v||!v.txt||d.works[k]) continue; const [sid,t]=k.split(':'); if(!setOf(sid)) continue;
    const w=d.works[k]={wid:k,sid,t,stage:3,plan:{},rv:{},cur:v.txt,vers:[],at:v.at||Date.now()};
    const m=(d.self||{})[k]; if(m!=null){ w.vers.push({txt:v.txt,n:words(v.txt),fl:analyze(t,v.txt,setOf(sid)).fl,self:m,at:v.at||Date.now()}); w.stage=5; } }
  d.v2=1; save(d); }
function getWork(wid,sid,t){ const d=store(); d.works=d.works||{}; return d.works[wid]||{wid,sid,t,stage:1,plan:{},rv:{},cur:'',vers:[],at:Date.now()}; }
function putWork(w){ const d=store(); d.works=d.works||{}; w.at=Date.now(); d.works[w.wid]=w; save(d); }
const markOf=v=>v?(v.self!=null?v.self:v.ai&&v.ai.mark!=null?v.ai.mark:v.ai&&v.ai.task!=null?Math.round((v.ai.task+v.ai.org+v.ai.lex+v.ai.gram)/24*5*10)/10:null):null;
function stats(){ const d=store(), W=Object.values(d.works||{}), o={};
  TS.forEach(t=>{ const vs=W.filter(w=>w.t===t).map(w=>w.vers[w.vers.length-1]).filter(Boolean).sort((a,b)=>b.at-a.at); const ms=vs.map(markOf).filter(x=>x!=null).slice(0,3);
    o[t]={n:W.filter(w=>w.t===t&&w.vers.length).length,avg:ms.length?Math.round(ms.reduce((a,b)=>a+b,0)/ms.length*10)/10:null,inprog:W.filter(w=>w.t===t&&!w.vers.length&&words(w.cur)>0).length}; });
  return o; }
function recurring(){ const d=store(), V=Object.values(d.works||{}).flatMap(w=>w.vers.map(v=>({...v,t:w.t}))).sort((a,b)=>b.at-a.at).slice(0,8), c={};
  V.forEach(v=>(v.fl||[]).forEach(f=>c[f]=(c[f]||0)+1));
  return Object.entries(c).filter(([f,n])=>n>=2&&FL[f]).sort((a,b)=>b[1]-a[1]).slice(0,3); }
const methodDone=t=>{ const m=(store().method||{})[t]||[]; return m.filter(Boolean).length; };

/* xato turlari → nima mashq qilish kerak */
const FL={
 len_low:["So'z soni kam",{m:['1.1',4]}], len_high:["Juda uzun javoblar",{m:['1.1',4]}],
 greet:["Salomlashish xatosi",{m:['1.2',1]}], sign:["Yakun / imzo xatosi",{m:['1.2',1]}],
 formal:["Rasmiy xatda og'zaki uslub",{d:'regx'}], paras:["Paragraflash",{m:['1.2',0]}],
 pts:["Savolga javob berilmagan",{m:['1.2',3]}], feel:["His-tuyg'u yozilmagan",{m:['1.1',1]}], sugg:["Taklif yozilmagan",{m:['1.1',2]}],
 stance:["Pozitsiya noaniq",{d:'stance'}], example:["Misol yo'q",{m:['2',2]}], conc:["Qarshi fikr ko'rilmagan",{m:['2',3]}], concl:["Xulosa yo'q",{m:['2',4]}],
 prep:["Predlog xatolari",{tr:'prep'}], links:["Bog'lovchilar kam",{d:'link'}], simple:["Gaplar juda oddiy",{d:'upg'}], copy:["Xatdan gap ko'chirilgan",{m:['1.2',3]}], spell:["Imlo va bosh harf",{d:'clinic'}], rep:["Takror so'zlar",{v:1}], long:["Juda uzun gaplar",{d:'upg'}], err:["Grammatik xatolar",{tr:'gram'}]
};
function goFix(f){ const x=FL[f][1]; if(x.tr) return trainer(x.tr,home); if(x.d) return drill(x.d); if(x.m) return method(x.m[0],x.m[1],home); if(x.v) return trainer('lex',home); }

/* =====================================================================
   KEYINGI QADAM (tavsiya)
   ===================================================================== */
function nextUnwritten(t){ const d=store(), W=d.works||{}, L2=setsFor(t); return L2.find(s=>!(W[s.id+':'+t]&&W[s.id+':'+t].vers.length))||L2[0]; }
function nextStep(){ const d=store(), W=Object.values(d.works||{}), st=stats();
  const ip=W.filter(w=>!w.mock&&!w.vers.length&&(words(w.cur)>0||w.stage>1)).sort((a,b)=>b.at-a.at)[0];
  if(ip){ const s=setOf(ip.sid); if(s) return {k:'Davom eting',b:`${TN[ip.t]} · ${ip.t==='2'?s.t2.q:s.t}`,s:`${ip.stage}-bosqich: ${STG[ip.stage-1]}`,go:()=>flow(ip.sid,ip.t,{back:home})}; }
  { const pe=errList().length, du=TRS.reduce((a,k)=>a+dueList(k).length,0); if(pe>=3) return {k:'Til mashg\'uloti',b:`Predlog xatolaringiz: ${pe} ta`,s:"Yozuvingizda uchragan predloglarni 3 daqiqada mustahkamlang.",go:()=>trainer('prep',home)}; if(du>=10) return {k:'Takrorlash vaqti',b:`${du} ta element takrorlanadi`,s:"Esdan chiqmasidan oldin takrorlang — taxminan 5 daqiqa.",go:()=>trainer(TRS.slice().sort((a,b)=>dueList(b).length-dueList(a).length)[0],home)}; }
  for(const t of TS){ if(methodDone(t)<5&&st[t].n<2) return {k:'Keyingi qadam',b:`${TN[t]} usuli: 5 qadam`,s:`${TD[t]} qanday yoziladi — har qadamda bitta savol. ~5 daqiqa.`,go:()=>method(t,methodDone(t)%5,home)};
    if(st[t].n<2){ const s=nextUnwritten(t); return {k:'Keyingi qadam',b:`${TN[t]} · ${t==='2'?s.t2.q:s.t}`,s:`Tahlildan baholashgacha — 5 bosqichda yozing. ${TW[t][0]===40?'~50':TW[t][0]+'–'+TW[t][1]} so'z.`,go:()=>flow(s.id,t,{back:home})}; } }
  const rec=recurring(); if(rec.length){ const [f,n]=rec[0]; return {k:'Takrorlanayotgan xato',b:FL[f][0],s:`Oxirgi ishlaringizda ${n} marta uchradi — qisqa mashq bilan tuzatamiz.`,go:()=>goFix(f)}; }
  const lastMock=Math.max(0,...Object.values(d.mock||{}).map(m=>m.at||0));
  if(Date.now()-lastMock>7*864e5) { const s=S.D.sets[Object.keys(d.mock||{}).length%S.D.sets.length]; return {k:'Imtihon sharoitida',b:"To'liq mashq · 60 daqiqa",s:"Uch topshiriqni birga yozib, vaqtni taqsimlashni sinab ko'ring.",go:()=>mock(s.id)}; }
  const weak=TS.slice().sort((a,b)=>(st[a].avg??9)-(st[b].avg??9))[0], s=nextUnwritten(weak);
  return {k:'Eng past natija',b:`${TN[weak]} · ${weak==='2'?s.t2.q:s.t}`,s:`O'rtacha ballingiz shu topshiriqda pastroq.`,go:()=>flow(s.id,weak,{back:home})}; }

/* =====================================================================
   BOSH SAHIFA
   ===================================================================== */
function home(){
  const D=S.D, d=store(), st=stats(), nx=nextStep(), rec=recurring();
  const works=Object.values(d.works||{}).filter(w=>w.vers.length||words(w.cur)>0).sort((a,b)=>b.at-a.at);
  const drow=(id,n,t,s)=>{ const b=(d.best||{})[id]; return `<button class="lr" data-d="${id}"><span class="n">${n}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${b!=null?`<span class="r${b.p>=.8?' ok':''}">${b.s}/${b.n}</span>`:''}<span class="ch">${I.next}</span></button>`; };
  const el=page('Writing · Task 1 va 2','Multilevel',`
   <button class="nx" id="hNx"><span class="tx"><small>${esc(nx.k)}</small><b>${esc(nx.b)}</b><span class="s">${esc(nx.s)}</span></span><span class="go">${I.next}</span></button>
   <button class="mock" id="wPost" style="margin-bottom:4px"><span class="tx"><b>Writing pochtasi</b><small>Iboralar, kuchli gaplar, muammo va yechim insholari: o'yin ko'rinishida</small></span><span class="go">${I.next}</span></button>
   <h2 class="wh">Til mashg'uloti</h2>
   <div class="lg">${TRS.map(k=>{ const q=trStats(k), todo=q.due+(k==='prep'?q.err:0); return `<button class="lr" data-tr="${k}"><span class="n">${k==='prep'?'in':k==='gram'?'the':'Aa'}</span><span class="tx"><b>${TRK[k].t}</b><small>${q.seen?`${q.seen}/${q.n} o'rganilmoqda · ${q.strong} mustahkam`:`${q.n} ta · ${TRK[k].sub}`}${q.err?` · ${q.err} ta yozuvingizdagi xato`:''}</small></span>${todo?`<span class="ndot">${todo}</span>`:''}<span class="ch">${I.next}</span></button>`; }).join('')}</div>
   <h2 class="wh">Topshiriqlar</h2>
   <div class="tiles">${TS.map(t=>`<button class="tile" data-t="${t}"><span class="n">${TN[t]}</span><b>${TD[t]}</b><span class="m">${st[t].avg!=null?st[t].avg+'<small> /5</small>':'—'}</span><span class="c">${st[t].n?`${st[t].n} ta ish`:methodDone(t)?`usul ${methodDone(t)}/5`:'yangi'}</span></button>`).join('')}</div>
   ${rec.length?`<h2 class="wh">Takrorlanayotgan xatolar</h2><div class="lg">${rec.map(([f,n])=>`<button class="lr" data-f="${f}"><span class="ndot">×${n}</span><span class="tx"><b>${esc(FL[f][0])}</b><small>${FL[f][1].tr?`${TRK[FL[f][1].tr].t} mashg'uloti`:FL[f][1].d?'Mashq: '+DN[FL[f][1].d]:FL[f][1].m?`${TN[FL[f][1].m[0]]} usuli, ${FL[f][1].m[1]+1}-qadam`:"Iboralar va lug'at"}</small></span><span class="ch">${I.next}</span></button>`).join('')}</div>`:''}
   ${works.length?`<h2 class="wh">Ishlarim</h2><div class="lg">${works.slice(0,4).map(workRow).join('')}${works.length>4?`<button class="lr" id="hAll"><span class="tx"><b>Hammasi · ${works.length} ta</b></span><span class="ch">${I.next}</span></button>`:''}</div>`:''}
   <button class="mock" id="wMock"><span class="tx"><b>To'liq mashq</b><small>Bitta xat, ikki javob va post — imtihondagidek taymer bilan</small></span><span class="t">60:00</span></button>
   <h2 class="wh">Mashqlar</h2>
   <div class="lg">
    ${drow('clinic','✎',"Xatolar klinikasi",`${D.clinic.length} gap: xato so'zni toping`)}
    ${drow('reg','Aa',"Rasmiy yoki norasmiy?",`${D.reg.length} gap: 1.1 va 1.2 uslubi`)}
    ${drow('regx','→',"Rasmiylashtiring",`${D.regx.length} gap: og'zakidan rasmiyga`)}
    ${drow('stance','!',"Pozitsiya aniqmi?",`${D.stance.length} kirish: Part 2 uchun`)}
    ${drow('link','+',"Bog'lovchilar",`${D.link.length} gap: However, Although, Therefore…`)}
    ${drow('upg','C1',"Darajani ko'tarish",`${D.upg.length} gap: inversiya, cleft, sifatdosh oborot`)}
   </div>
   <h2 class="wh">Ma'lumot</h2>
   <div class="lg">
    <button class="lr" id="wFmt"><span class="n">60'</span><span class="tx"><b>Imtihon formati</b><small>Varaq tuzilishi, so'z soni va vaqt</small></span><span class="ch">${I.next}</span></button>
    <button class="lr" id="wRub"><span class="n">0–5</span><span class="tx"><b>Qanday baholanadi</b><small>Ball mezonlari va nima ball tushiradi</small></span><span class="ch">${I.next}</span></button>
   </div>`,()=>close());
  $(el,'#hNx').onclick=nx.go;
  $$(el,'.tile').forEach(b=>b.onclick=()=>hub(b.dataset.t)); $$(el,'[data-tr]').forEach(b=>b.onclick=()=>trainer(b.dataset.tr,home));
  $$(el,'[data-f]').forEach(b=>b.onclick=()=>goFix(b.dataset.f));
  $$(el,'[data-w]').forEach(b=>b.onclick=()=>workView(b.dataset.w,home));
  const ha=$(el,'#hAll'); if(ha) ha.onclick=portfolio;
  $(el,'#wMock').onclick=()=>mockPick(); $(el,'#wPost').onclick=()=>{ if(window.__wdOpenMLPost) window.__wdOpenMLPost(); };
  $$(el,'[data-d]').forEach(b=>b.onclick=()=>drill(b.dataset.d));
  $(el,'#wFmt').onclick=()=>format(home); $(el,'#wRub').onclick=()=>rubric(home);
}
function workRow(w){ const s=setOf(w.sid); if(!s) return ''; const v=w.vers[w.vers.length-1], m=markOf(v);
  return `<button class="lr" data-w="${esc(w.wid)}"><span class="n">${w.t}</span><span class="tx"><b>${esc(w.t==='2'?s.t2.q:s.t)}</b><small>${w.mock?"To'liq mashq · ":''}${v?`${w.vers.length} versiya · ${v.n} so'z`:`${STG[(w.stage||1)-1]} bosqichida · ${words(w.cur)} so'z`}</small></span>${m!=null?`<span class="r ok">${m}/5</span>`:''}<span class="ch">${I.next}</span></button>`; }
function portfolio(){ const d=store(), W=Object.values(d.works||{}).filter(w=>w.vers.length||words(w.cur)>0).sort((a,b)=>b.at-a.at);
  const el=page('Ishlarim','Writing',TS.map(t=>{ const L=W.filter(w=>w.t===t); return L.length?`<h2 class="wh">${TN[t]} · ${TD[t]}</h2><div class="lg">${L.map(workRow).join('')}</div>`:''; }).join('')||`<p class="wp">Hali ish yo'q.</p>`,home);
  $$(el,'[data-w]').forEach(b=>b.onclick=()=>workView(b.dataset.w,portfolio)); }

/* =====================================================================
   TOPSHIRIQ MARKAZI
   ===================================================================== */
const ABOUT={
 '1.1':"Do'stingiz ham xuddi shu xatni olgan. Unga yangilik haqida his-tuyg'ularingizni va nima qilish kerakligini qisqa, jonli tilda yozasiz. Qisqartmalar (I'm, they're) bu yerda tabiiy.",
 '1.2':"Xat egasiga rasmiy javob. Eng ko'p ball xatdagi har savolga alohida, aniq javob berishdan keladi. Qisqartmalar va og'zaki so'zlar ishlatilmaydi.",
 '2':"Forumdagi savolga post. Birinchi gapdayoq pozitsiyangizni ayting, ikki sababni misol bilan oching, qarshi fikrga javob bering. Uslub — yarim rasmiy."
};
function hub(t,tab,si){ const D=S.D; tab=tab||'us'; si=si||0;
  const el=page(`${TN[t]} · ${TD[t]}`,`Writing · ${TL[t]} darajasi · ${TW[t][0]===40?'~50':TW[t][0]+'–'+TW[t][1]} so'z · ~${TM[t]} daq`,`<div class="seg">${[['us','Usul'],['nm','Namunalar'],['yz','Yozish'],['ib','Iboralar']].map(([k,n])=>`<button data-tab="${k}" aria-pressed="${k===tab}">${n}</button>`).join('')}</div><div id="wTab"></div>`,home);
  $$(el,'[data-tab]').forEach(b=>b.onclick=()=>{ const id=((store().nm||{})[t]), k=setsFor(t).findIndex(s=>s.id===id); hub(t,b.dataset.tab,b.dataset.tab==='nm'&&!si&&k>0?k:si); });
  const W=$(el,'#wTab');
  if(tab==='us'){ const M=D.method[t], done=(store().method||{})[t]||[];
    W.innerHTML=`<p class="wp">${esc(ABOUT[t])}</p><h2 class="wh">5 qadam</h2><div class="skel">${M.map((m,i)=>`<button class="sk" data-i="${i}"><span class="n" style="width:28px;height:28px;border-radius:9px;display:grid;place-items:center;flex:none;font-weight:800;font-size:13px;${done[i]?'background:var(--wok);color:#fff':'background:var(--wsoft);color:var(--wb)'}">${done[i]?I.ok:i+1}</span><span class="tx"><b>${esc(m[0])}</b><small>${esc(m[1])}</small></span></button>`).join('')}</div>
     ${t==='2'?`<h2 class="wh">${Object.keys(D.qtypes).length} xil savol turi</h2><div class="lg">${Object.entries(D.qtypes).map(([k,q])=>{ const n=setsFor('2').filter(s=>s.qt===k).length; return `<div class="qt"><b>${esc(q.t)}</b><span class="ex">${esc(q.ex)}</span><small>${esc(q.how)}</small><span class="n">${n} ta savol</span></div>`; }).join('')}</div>`:''}
     <button class="wbtn pri wfull" style="margin-top:16px" id="uGo">${done.filter(Boolean).length>=5?'Usulni takrorlash':done.filter(Boolean).length?'Davom etish':'Usulni boshlash'}</button>`;
    $$(W,'.sk').forEach(b=>b.onclick=()=>method(t,+b.dataset.i,()=>hub(t,'us')));
    $(W,'#uGo').onclick=()=>method(t,done.filter(Boolean).length%5,()=>hub(t,'us')); return; }
  if(tab==='ib'){ trUnit('lex','g'+t,()=>hub(t,'us')); return; }
  if(tab==='yz'){ const d=store(), Wk=d.works||{};
    W.innerHTML=`<p class="wp" style="margin-bottom:12px">Har topshiriq 5 bosqichda yoziladi: tahlil, reja, yozish, tekshirish, baholash.${t==='2'?` ${setsFor('2').length} ta savol, ${Object.keys(D.qtypes).length} xil turda.`:''}</p><div class="lg">${setsFor(t).map((s,i)=>{ const w=Wk[s.id+':'+t], v=w&&w.vers[w.vers.length-1], m=markOf(v);
      return `<button class="lr" data-s="${s.id}"><span class="n">${i+1}</span><span class="tx"><b>${esc(t==='2'?s.t2.q:s.t)}</b><small>${t==='2'?`${esc(qtOf(s).t)} · ${esc(tpName(s))}`:esc(s.from)}</small></span>${m!=null?`<span class="r ok">${m}/5</span>`:w&&(words(w.cur)||w.stage>1)?`<span class="r">${STG[(w.stage||1)-1]}</span>`:''}<span class="ch">${I.next}</span></button>`; }).join('')}</div>`;
    $$(W,'[data-s]').forEach(b=>b.onclick=()=>flow(b.dataset.s,t,{back:()=>hub(t,'yz')})); return; }
  // namunalar
  const SL=setsFor(t); si=si%SL.length; const s=SL[si], R=rolesOf(s,t), M=s.m[t], order=[...new Set(M.flat().map(x=>x[0]))], budget=roleWords(M);
  { const d=store(); d.nm=d.nm||{}; d.nm[t]=s.id; d.seen=d.seen||{}; d.seen[s.id+':'+t]=1; save(d); }
  const FLt=nmList(t), fi=FLt.indexOf(s), LS2=fi<0?SL:FLt, at=fi<0?si:fi, go=k=>hub(t,'nm',SL.indexOf(LS2[(at+k+LS2.length)%LS2.length]));
  W.innerHTML=`<div class="nmh"><button class="ar" id="wPv" aria-label="Oldingi namuna">${I.back}</button><button class="ct" id="wPk" aria-haspopup="dialog"><small>${t==='2'?esc(qtOf(s).t):'Namuna'} · ${at+1}/${LS2.length}</small><b>${esc(t==='2'?s.t2.q:s.t)}</b><span class="dn">Barcha namunalar</span></button><button class="ar" id="wNx" aria-label="Keyingi namuna">${I.next}</button></div>
   <div id="wStrip"></div>
   ${t==='1.2'?`<p class="wp" style="margin:14px 2px 10px">Avval xatdagi javob kutilayotgan savollarni bosing.</p>${inmail(s,{find:true})}<div class="fcount" id="wFc"></div>`:`<details class="ed-p" style="margin:12px 0 4px"><summary class="ed-ps"><span>Topshiriq matni</span><small>ko'rish</small></summary>${t==='2'?forumCard(s):inmail(s,{ins:esc(s.t11)})}</details>`}
   <h2 class="wh" style="margin-top:14px">Namuna · ${s.w[t]} so'z</h2>
   <div class="paper pick" id="wAn">${paperHTML(M)}</div>
   <p class="wp hintp">So'zga bosing yoki iborani bosib turib belgilang: tarjimasi va «Qo'shish» chiqadi.</p>
   <h2 class="wh">Skelet</h2>
   <div class="skel">${order.map(r=>`<button class="sk" data-r="${r}"><span class="dot rc-${r}"></span><span class="tx"><b>${esc(R[r][0])}</b><small>${esc(R[r][1])}</small></span><span class="wn">~${budget[r]} so'z</span></button>`).join('')}</div>
   <button class="wbtn pri wfull" style="margin-top:16px" id="wGo">Shu topshiriqni yozish</button>`;
  const an=$(W,'#wAn');
  $$(W,'.sk').forEach(x=>x.onclick=()=>{ $$(an,'.seg-r').forEach(y=>y.classList.toggle('on',y.dataset.r===x.dataset.r)); const f=$(an,`.seg-r[data-r="${x.dataset.r}"]`); if(f) f.scrollIntoView({block:'center',behavior:'smooth'}); });
  $(W,'#wNx').onclick=()=>go(1); $(W,'#wPv').onclick=()=>go(-1); $(W,'#wPk').onclick=()=>nmSheet(t,s.id);
  $(W,'#wGo').onclick=()=>flow(s.id,t,{back:()=>hub(t,'nm',si)});
  if(t==='1.2') findQs(W,s);
  wordsMod().then(m=>{ if(!an.isConnected) return; const st=$(W,'#wStrip'); st.innerHTML=m.strip(); $(st,'#gStrip').onclick=()=>m.garden(()=>hub(t,'nm',si)); m.attach(an,s.id+':'+t); }).catch(()=>{ const h=$(W,'.hintp'); if(h) h.textContent="Lug'at yuklanmadi. Internetni tekshirib, sahifani qayta oching."; });
}
/* savol turiga mos rol izohlari (roleq), qolganlari umumiy */
const rolesOf=(s,t)=>t==='2'?Object.assign({},S.D.roles['2'],(S.D.roleq||{})[s.qt]||{}):S.D.roles[t];
/* namunalar ro'yxati: filtr va qidiruv */
const NMF=[['all','Hammasi',()=>true],['ps','Muammo va yechim',s=>s.qt==='problem'||s.qt==='cause'],['both','Ikki fikr',s=>s.qt==='both'],['rep','Tushgan mavzular',s=>!!s.rep],['opinion','Fikr',s=>s.qt==='opinion'],['choice','Tanlov',s=>s.qt==='choice'],['advdis','Afzallik va kamchilik',s=>s.qt==='advdis'],['predict','Bashorat',s=>s.qt==='predict']];
function nmList(t){ const f=t==='2'&&NMF.find(x=>x[0]===S.nmf); return f?setsFor(t).filter(f[2]):setsFor(t); }
function nmSheet(t,cur){ const SL=setsFor(t), seen=store().seen||{}, sh=document.createElement('div'); let q='';
  sh.className='nmsh'; sh.innerHTML=`<div class="bx" role="dialog" aria-modal="true" aria-label="Barcha namunalar"><div class="hd"><b>Barcha namunalar</b><button class="wrz-ib" data-x aria-label="Yopish">${SV('<path d="M6 6l12 12M18 6L6 18"/>',22)}</button></div>
    ${t==='2'?`<input id="nQ" type="search" placeholder="Savol yoki mavzuni qidiring" aria-label="Qidirish" autocomplete="off"><div class="fl">${NMF.map(([k,n,f])=>`<button data-f="${k}">${n} <i>${SL.filter(f).length}</i></button>`).join('')}</div>`:''}<div class="ls" id="nL"></div></div>`;
  S.el.appendChild(sh); const close2=()=>sh.remove(); sh.onclick=e=>{ if(e.target===sh) close2(); }; $(sh,'[data-x]').onclick=close2; sh.onkeydown=e=>{ if(e.key==='Escape'){ e.stopPropagation(); close2(); } };
  const draw=sc=>{ const k=S.nmf||'all'; $$(sh,'[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k)); const z=q.toLowerCase(), L2=nmList(t).filter(s=>!z||(t==='2'?s.t2.q+' '+tpName(s)+' '+qtOf(s).t:s.t).toLowerCase().includes(z));
    $(sh,'#nL').innerHTML=L2.map(s=>`<button data-s="${s.id}"${s.id===cur?' class="cur"':''}><span class="ck">${seen[s.id+':'+t]?I.ok:''}</span><span class="tx"><b>${esc(t==='2'?s.t2.q:s.t)}</b><small>${t==='2'?`${esc(qtOf(s).t)} · ${esc(tpName(s))}`:esc(s.from)}${s.rep?` · <em>${esc(s.rep)} da tushgan</em>`:''}</small></span></button>`).join('')+(L2.length?'':'<p>Bunday namuna topilmadi.</p>')+(k==='rep'?"<p>Sanalar imtihon topshirganlar Telegram kanallarida yozgan xabarlardan olingan, rasmiy ro'yxat emas. Namunalar o'zimizniki.</p>":'');
    $$(sh,'[data-s]').forEach(b=>b.onclick=()=>{ close2(); hub(t,'nm',SL.findIndex(s=>s.id===b.dataset.s)); }); if(sc){ const c=$(sh,'.cur'); if(c) c.scrollIntoView({block:'center'}); else $(sh,'#nL').scrollTop=0; } };
  $$(sh,'[data-f]').forEach(b=>b.onclick=()=>{ S.nmf=b.dataset.f; draw(true); b.scrollIntoView({inline:'center',block:'nearest'}); }); const i=$(sh,'#nQ'); if(i) i.oninput=()=>{ q=i.value.trim(); draw(); }; draw(true); }
/* «So'zlar bog'i» moduli — birinchi kerak bo'lganda yuklanadi */
let wmP=null; function wordsMod(){ if(!wmP) wmP=(window.WDMLWords?Promise.resolve():new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='mlwords.v1.js'; s.onload=ok; s.onerror=no; document.head.appendChild(s); })).then(()=>window.WDMLWords.init({root:()=>S.el,page:(a,b,c,d)=>page(a,b,c,d),toast,xp,api:p=>wrApi(p,30000),sents})).then(()=>window.WDMLWords).catch(e=>{ wmP=null; throw e; }); return wmP; }
function sents(q){ const i=q.lastIndexOf(':'), s=setOf(q.slice(0,i)), m=s&&s.m[q.slice(i+1)]; return m?m.flatMap(p=>p.map(x=>x[1]).join(' ').match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g)||[]).map(x=>x.trim()):[]; }
function roleWords(M){ const o={}; M.flat().forEach(([r,x])=>o[r]=(o[r]||0)+words(x)); for(const k in o) o[k]=Math.max(2,Math.round(o[k]/5)*5||o[k]); return o; }
function paperHTML(M){ return M.map(p=>`<p>${p.map(([r,x])=>`<span class="seg-r rc-${r}" data-r="${r}">${esc(x)}</span>`).join(' ')}</p>`).join(''); }
function inmail(s,o){ o=o||{}; return `<div class="inmail${o.find?' find':''}"><div class="ctx">${esc(s.ctx)}</div><div class="body">${s.msg.map((m,i)=>`<span class="s" data-i="${i}">${esc(m[0])}</span>`).map((h,i,A)=>i===0?h+'\n':i===A.length-1?'\n'+h:h+' ').join('')}</div>${o.ins?`<div class="ins">${o.ins}</div>`:''}</div>`; }
function forumCard(s){ return `<div class="inmail"><div class="ctx">${esc(s.t2.intro)}</div><div class="body">The question is: <b>“${esc(s.t2.q)}”</b></div><div class="ins">${esc(s.t2.ask)}</div></div>`; }
function findQs(W,s,cb){ const need=s.msg.map((m,i)=>m[1]?i:-1).filter(i=>i>=0); let found=new Set(), miss=0; const fc=$(W,'#wFc');
  const upd=()=>{ const all=found.size===need.length; fc.textContent=all?`Hammasi topildi: ${need.length} ta savol — har biriga alohida paragraf.`:`Topildi: ${found.size}/${need.length}${miss?` · ${miss} ta noto'g'ri`:''}`; fc.classList.toggle('done',all); if(all&&cb) cb(); };
  $$(W,'.inmail.find .s').forEach(x=>x.onclick=()=>{ const i=+x.dataset.i; if(x.classList.contains('hit')) return;
    if(s.msg[i][1]){ x.classList.add('hit'); found.add(i); } else { x.classList.add('miss'); miss++; setTimeout(()=>x.classList.remove('miss'),900); } upd(); });
  upd(); }

/* =====================================================================
   USUL (5 qadam, har qadamda mini-savol)
   ===================================================================== */
function method(t,i,back){ const M=S.D.method[t], m=M[i]; if(!m) return (back||home)();
  const el=page(`${TN[t]} usuli`,`Writing · ${TD[t]}`,`<div class="stg">${M.map((x,j)=>`<button class="${j<i?'done':''} ${j===i?'on':''}" data-j="${j}"><i></i>${j+1}</button>`).join('')}</div>
   <div class="mth"><div class="k">${i+1}-qadam</div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p><div class="qq">${esc(m[2][0])}</div>
    <div class="opts">${shuffle(m[2][1].map((x,j)=>j)).map(j=>`<button class="opt" data-j="${j}">${esc(m[2][1][j])}</button>`).join('')}</div><div id="mF"></div></div>`,back||home);
  $$(el,'.stg button').forEach(b=>b.onclick=()=>method(t,+b.dataset.j,back));
  $$(el,'.opt').forEach(x=>x.onclick=()=>{ const ok=+x.dataset.j===m[2][2]; $$(el,'.opt').forEach(y=>{ y.disabled=true; if(+y.dataset.j===m[2][2]) y.classList.add('right'); }); if(!ok) x.classList.add('wrong');
    if(ok){ const d=store(); d.method=d.method||{}; const a=d.method[t]=d.method[t]||[]; if(!a[i]){ a[i]=1; xp(2); } save(d); }
    const last=i===M.length-1;
    $(el,'#mF').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?"To'g'ri":"Noto'g'ri"}</b>${esc(m[2][3])}</div>${ok?`<button class="wbtn pri wfull" style="margin-top:16px" id="mN">${last?'Endi yozib ko\'ring':'Keyingi qadam'} ${I.next}</button>`:`<button class="wbtn wfull" style="margin-top:16px" id="mR">Qayta urinish</button>`}`;
    const n=$(el,'#mN'); if(n) n.onclick=()=>{ if(last){ const s=nextUnwritten(t); flow(s.id,t,{back:home}); } else method(t,i+1,back); };
    const r=$(el,'#mR'); if(r) r.onclick=()=>method(t,i,back); });
}

/* =====================================================================
   IBORALAR · LUG'AT
   ===================================================================== */
function phraseGroups(t){ return S.D.ph[t].map(([g,L])=>`<div class="phg"><h3>${esc(g)}</h3>${L.map(([en,uz])=>`<button class="ph" data-c="${esc(en)}"><span class="tx"><b>${esc(en)}</b><small>${esc(uz)}</small></span><span class="ic">${I.copy}</span></button>`).join('')}</div>`).join(''); }
function bindCopy(W){ $$(W,'.ph').forEach(b=>{ b.style.cursor='default'; b.onclick=null; }); }
function phrases(back){ const el=page('Iboralar banki','Writing',`${TS.map(t=>`<h2 class="wh">${TN[t]} · ${TD[t]}</h2>${phraseGroups(t)}`).join('')}`,back); bindCopy(el); }
function vocab(back){ const el=page("Mavzu lug'ati",'Writing · Part 2',`<p class="wp" style="margin-bottom:12px">Part 2 da tez-tez chiqadigan mavzular uchun tayyor birikmalar. Yozish paytida «Iboralar» tugmasi orqali qo'yiladi.</p>${S.D.vocab.map(([g,L])=>`<div class="phg"><h3>${esc(g)}</h3>${L.map(([en,uz])=>`<button class="ph" data-c="${esc(en)}"><span class="tx"><b>${esc(en)}</b><small>${esc(uz)}</small></span><span class="ic">${I.copy}</span></button>`).join('')}</div>`).join('')}`,back); bindCopy(el); }

/* =====================================================================
   AVTOMATIK TEKSHIRUV («imtihonchi ko'zi») — har natija xato turi (id) bilan
   ===================================================================== */
const RX=(a)=>new RegExp('\\b('+a.join('|')+')\\b','i');
const FEEL=RX(["disappointed","happy","sad","upset","excited","worried","concerned","glad","pleased","annoyed","angry","shocked","surprised","thrilled","gutted","can't believe","cannot believe","shame","unhappy","frustrated","delighted","nervous","relieved","exhausted","love","hate","welcome","appreciate","understand","support","sorry","stressed","dreading","must say","must admit","value","grateful","too strict","terrible","amazing","great","unfair","fair","bad news","good news","annoying","shame","impossible","not sure","dread"]);
const SUGG=RX(["should","could","suggest","recommend","why don't","it'd be","it would be","hope they","maybe","perhaps","would like","would be grateful","need to","must","let's","shall we","i hope","hopefully"]);
const LINKS=["but","so","as","after","to make","in future","if","instead","especially","first of all","perhaps","however","although","though","while","whereas","moreover","furthermore","in addition","also","therefore","as a result","because","since","so that","for example","for instance","such as","on the other hand","nevertheless","admittedly","that said","firstly","secondly","finally","in conclusion","to sum up","overall","all things considered","as for","regarding","in terms of","as far as","in my view","in my opinion","despite","even though","besides","otherwise","yet"];
const STANCE=RX(["in my view","in my opinion","i believe","i think","i am convinced","i'm convinced","i strongly","personally","i agree","i disagree","i would argue","i feel that","there is no doubt","i do not believe","i don't believe","i do not think","i don't think"]);
const EXAMPLE=RX(["example","in my own","i have noticed","i have seen","i remember","when (?:i|my|we|several|a new)","my (?:own )?(?:friend|cousin|sister|brother|uncle|aunt|parents|grandfather|grandmother|family|town|city|school|university|neighbour|hometown)","in (?:my region|our region|our city|our town)","tashkent","samarkand","bukhara","khiva","tallinn","i know","i met","research","for example","for instance","such as","when i","my friend","my cousin","my sister","my brother","my uncle","in my town","in my city","at my school","in my country","a friend of mine","in my experience","last year","in my first year"]);
const CONC=RX(["admittedly","although","on the other hand","it is true","it's true","while some","critics","that said","nevertheless","of course","some people (?:argue|believe|say|think|worry)","opponents","some parents"]);
const CONCL=RX(["in conclusion","to sum up","overall","all things considered","in short","to conclude","on balance","in summary","all in all"]);
const INFORMAL=RX(["gonna","wanna","gotta","guys","stuff","kinda","awesome","cool","cheers","thanks a lot","loads of","yeah","btw","okay"]);
const CONTR=/\b(i'm|i've|i'll|i'd|you're|you've|you'll|you'd|we're|we've|we'll|we'd|they're|they've|they'll|they'd|he's|she's|it's|that's|there's|here's|what's|who's|let's|isn't|aren't|wasn't|weren't|don't|doesn't|didn't|can't|couldn't|won't|wouldn't|shouldn't|haven't|hasn't|hadn't|mustn't|he'll|she'll|it'll|he'd|she'd)\b/gi;
const STOP=new Set("about after again also because before being between could doing during every first from have having here into just like many more most much other over really should since some still such than that their them then there these they thing think this those through very want were what when where which while with would your yours shall will been does didn't doesn't don't people".split(' '));
const ERR=[[/\bfeel myself\b/i,"«feel myself» → «feel»"],[/\b(am|is|are) agree\b/i,"«am agree» → «agree»"],[/\bmore (clean|cheap|big|small|fast|strong|safe|quiet|nice|cold|hot|long|short)\b/i,"bir bo'g'inli sifat: «more clean» → «cleaner»"],
  [/\blook(?:ing)? forward to (?!hearing|seeing|meeting|getting|receiving|your|the|it|our|this|working|visiting)[a-z]+\b/i,"«look forward to» + -ing"],[/\bthank you for (?!your|the|this|our|letting|informing|asking|listening|reading|considering|consulting|taking|giving|sending|organising|organizing)[a-z]+\b/i,"«thank you for» + -ing yoki ot"],
  [/\binformations\b|\badvices\b|\bequipments\b/i,"sanalmaydigan ot -s olmaydi"],
  [/\bin my opinion,? i think\b/i,"«In my opinion I think» — takror"],[/\bdidn'?t (went|came|saw|did|made|took)\b/i,"«did» dan keyin 1-shakl"],[/\bi am interesting\b/i,"«interesting» → «interested»"],[/\bmost of people\b/i,"«most of people» → «most people»"],[/\bsay me\b/i,"«say me» → «tell me»"],[/\bthere is many\b|\bthere isn'?t many\b/i,"ko'plik bilan «there are»"],[/\b(like|love|hate|enjoy|prefer) (go|come|play|watch|read|swim|eat|study|work|live|travel)\b/i,"like/love + -ing: «like go» → «like going»"],[/\bnothing happen\b|\beverything go\b|\beverybody know\b|\bsomebody know\b/i,"nothing/everything + fe'l-s"],[/\bmore relax\b/i,"«more relax» → «more relaxed»"],[/\b(?!(?:do|does|did|will|would|can|could|should|may|might|must|to|not|and|or|i|we|they|you|least|better|why|please)\b)[a-z]+ not (?:work|open|like|know|want)s?\b/i,"inkor uchun do/does: «does not work»"]];
function analyze(t,txt,s){
  const R=[], fl=[], low=txt.toLowerCase(), lines=txt.split(/\n/).map(x=>x.trim()).filter(Boolean), n=words(txt), first=lines[0]||'', last=lines.slice(-2).join(' ');
  const add=(ok,msg,id)=>{ R.push([ok,msg]); if(!ok&&id&&!fl.includes(id)) fl.push(id); };
  if(!n) return {R,pts:[],n,fl};
  const [mn,mx]=TW[t];
  if(n<mn*.9) add(false,`So'z soni kam: <b>${n}</b>. Maqsad — ${t==='1.1'?'taxminan 50':mn+'–'+mx}.`,'len_low');
  else if(n>mx*1.15) add(false,`Juda uzun: <b>${n}</b> so'z. Chegaradan ancha oshsa, vaqt va aniqlik yo'qoladi.`,'len_high');
  else add(true,`So'z soni mos: ${n}.`);
  if(t!=='2'){
    const gr=/^(hi|hello|hey|dear)\b/i.test(first);
    if(!gr) add(false,"Salomlashish yo'q: xat «"+(t==='1.1'?'Hi …,':'Dear …,')+"» bilan boshlanadi.",'greet');
    else if(t==='1.2'&&/^(hi|hello|hey)\b/i.test(first)) add(false,"Rasmiy xat «Hi» bilan boshlanmaydi: <b>Dear Mr/Mrs …,</b> yoki <b>Dear Sir or Madam,</b>",'greet');
    else if(t==='1.1'&&/^dear (sir|madam)/i.test(first)) add(false,"Do'stga «Dear Sir or Madam» emas — <b>Hi + ism</b>.",'greet');
    else add(true,"Salomlashish bor.");
    const so=t==='1.1'?/\b(best|cheers|take care|see you|love|bye|talk soon|all the best|regards|thanks)\b/i:/\b(yours sincerely|yours faithfully|kind regards|best regards|regards)\b/i;
    if(!so.test(last)) add(false,t==='1.1'?"Xayrlashish yo'q: <b>Best, / Take care,</b> + ism.":"Rasmiy yakun yo'q: <b>Yours sincerely / Yours faithfully,</b> + to'liq ism.",'sign');
    else if(t==='1.2'&&/dear (sir|madam)/i.test(first)&&/sincerely/i.test(last)) add(false,"«Dear Sir or Madam» bilan <b>Yours faithfully</b> ishlatiladi.",'sign');
    else if(t==='1.2'&&/dear (mr|mrs|ms|miss|dr)\b/i.test(first)&&/faithfully/i.test(last)) add(false,"Ism bilan murojaat qilsangiz — <b>Yours sincerely</b>.",'sign');
    else add(true,"Xat to'g'ri yakunlangan.");
  }
  if(t==='1.2'){
    const c=[...new Set((txt.replace(/’/g,"'").match(CONTR)||[]).map(x=>x.toLowerCase()))];
    if(c.length) add(false,`Rasmiy xatda qisqartma: <b>${esc(c.slice(0,4).join(', '))}</b> → to'liq shakl (I am, do not…).`,'formal'); else add(true,"Qisqartmalar yo'q — rasmiy uslub.");
    const inf=txt.match(new RegExp(INFORMAL.source,'gi')); if(inf) add(false,`Og'zaki so'zlar: <b>${esc([...new Set(inf.map(x=>x.toLowerCase()))].slice(0,4).join(', '))}</b>.`,'formal');
    if(lines.length<5) add(false,"Paragraflar kam: har savolga alohida paragraf ajrating.",'paras'); else add(true,`Paragraflar: ${lines.length} ta qator.`);
    const miss=s.pts.filter(p=>!p.kw.some(k=>low.includes(k.toLowerCase())));
    if(miss.length&&n>=60) add(false,`Javob ko'rinmayapti: <b>${esc(miss.map(p=>p.uz).join('; '))}</b>.`,'pts'); else if(!miss.length) add(true,"Xatdagi barcha savollarga to'xtalingan.");
    if(!FEEL.test(txt)) add(false,"His-tuyg'u / munosabat yo'q: <b>While I understand…, I am concerned…</b>",'feel');
  }
  if(t==='1.1'){ if(!FEEL.test(txt)) add(false,"His-tuyg'u ko'rinmayapti (disappointed, can't believe, happy…).",'feel'); else add(true,"His-tuyg'u bor.");
    if(!SUGG.test(txt)) add(false,"Taklif yo'q: <b>They should… / It'd be great if…</b>",'sugg'); else add(true,"Taklif bor."); }
  if(t==='2'){ const paras=txt.split(/\n/).map(x=>x.trim()).filter(Boolean), p1=paras[0]||'';
    if(!STANCE.test(p1)) add(false,"Birinchi paragrafda pozitsiya yo'q: <b>In my view, … / I strongly believe that …</b>",'stance'); else if(/\b(both (?:have|has) (?:good|bad|advantages)|advantages and disadvantages|pros and cons|there are many (?:opinions|views)|it depends|everyone has (?:their|his) own)\b/i.test(p1)&&!/\b(provided|as long as|but i (?:believe|think)|however, i)\b/i.test(p1)) add(false,"Pozitsiya ikkilanib qolgan: «both have good and bad sides» kabi gaplar tomoningizni yashiradi.",'stance'); else add(true,"Pozitsiya boshida aytilgan.");
    if(!EXAMPLE.test(txt)) add(false,"Misol yo'q: <b>For instance, … / When I …</b>",'example'); else add(true,"Misol bor.");
    if(!CONC.test(txt)) add(false,"Qarshi fikr ko'rib chiqilmagan: <b>Admittedly, …; however, …</b> (C1 belgisi).",'conc'); else add(true,"Qarshi fikrga javob bor.");
    if(!CONCL.test(paras.slice(-1)[0]||'')) add(false,"Xulosa belgisi yo'q: <b>To sum up / All things considered</b>.",'concl'); else add(true,"Xulosa bor.");
    if(paras.length<4) add(false,`Paragraflar: ${paras.length}. Tavsiya — 4–5 ta (kirish, 2 sabab, e'tiroz, xulosa).`,'paras'); else add(true,`Paragraflar: ${paras.length}.`);
  }
  if(t!=='1.1'){ const used=LINKS.filter(l=>new RegExp('\\b'+l.replace(/ /g,'\\s+')+'\\b','i').test(txt));
    if(used.length<3) add(false,`Bog'lovchilar kam (${used.length}). However, As for, Therefore kabilarni qo'shing.`,'links'); else add(true,`Bog'lovchilar: ${used.slice(0,5).join(', ')}${used.length>5?'…':''}`); }
  const topicW=new Set(((t==='2'?s.t2.q:s.msg.map(m=>m[0]).join(' ')).toLowerCase().match(/[a-z']{4,}/g)||[]).flatMap(w=>[w,w+'s',w.replace(/s$/,'')]));
  const freq={}; (low.match(/[a-z']{5,}/g)||[]).forEach(w=>{ if(!STOP.has(w)&&!topicW.has(w)) freq[w]=(freq[w]||0)+1; });
  const rep=Object.entries(freq).filter(([,c])=>c>=(t==='1.1'?3:t==='2'?5:4)).sort((a,b)=>b[1]-a[1]).slice(0,3);
  if(rep.length) add(false,`Takror so'zlar: ${rep.map(([w,c])=>`<b>${esc(w)}</b> ×${c}`).join(', ')} — sinonim toping.`,'rep');
  const longS=txt.split(/[.!?]+/).filter(x=>words(x)>40).length; if(longS) add(false,`${longS} ta juda uzun gap (40+ so'z) — ikkiga bo'ling.`,'long');
  ERR.forEach(([re,m])=>{ const mm=txt.match(re); if(mm) add(false,`Ehtimoliy xato: «${esc(mm[0])}» — ${esc(m)}.`,'err'); });
  // texnik elementlar: imlo, bosh harf, tinish belgilari
  const SP={recieve:'receive',beleive:'believe',definately:'definitely',untill:'until',wich:'which',becouse:'because',freind:'friend',enviroment:'environment',goverment:'government',ofcourse:'of course',alot:'a lot',tommorow:'tomorrow',tomorow:'tomorrow',accomodation:'accommodation',oppinion:'opinion',sincerly:'sincerely',faithfuly:'faithfully',adress:'address',wether:'whether',beggining:'beginning',sucessful:'successful',neccessary:'necessary',necesary:'necessary',occured:'occurred',arguement:'argument',comming:'coming',writting:'writing',studing:'studying',peoples:'people',realy:'really',finaly:'finally',begining:'beginning',intresting:'interesting',libary:'library',buisness:'business',differend:'different',importand:'important',thier:'their',truely:'truly',grammer:'grammar',pieceful:'peaceful',beautifull:'beautiful',wonderfull:'wonderful',succesful:'successful',recomend:'recommend',reccomend:'recommend',acces:'access',experiance:'experience',excercise:'exercise'};
  const spl=[...new Set((low.match(/[a-z]+/g)||[]).filter(w=>SP[w]))].slice(0,4);
  if(spl.length) add(false,`Imlo: ${spl.map(w=>`<b>${esc(w)}</b> → ${esc(SP[w])}`).join(', ')}.`,'spell');
  const sents=txt.replace(/\b([ap])\.m\./gi,'$1m').replace(/\b(Mr|Mrs|Ms|Dr|e\.g|i\.e)\./g,'$1').replace(/([.!?])\s+/g,'$1\n').split(/\n+/).map(x=>x.trim()).filter(x=>words(x)>2);
  const lowStart=sents.filter(x=>/^[a-z]/.test(x)).length, lowI=(txt.match(/(^|[\s,])i(?=[\s,'’])/g)||[]).length, noEnd=sents.filter(x=>words(x)>5&&!/[.!?,:;)”"]$/.test(x)).length;
  if(lowStart||lowI) add(false,`Bosh harf: ${lowStart?`${lowStart} ta gap kichik harf bilan boshlangan`:''}${lowStart&&lowI?'; ':''}${lowI?`«i» → «I» (${lowI} marta)`:''}.`,'spell');
  if(noEnd>1) add(false,`${noEnd} ta gap oxirida tinish belgisi yo'q.`,'spell');
  if(/ [,.!?]/.test(txt)||/[,.!?][A-Za-z]/.test(txt.replace(/\b(?:p\.m|a\.m|e\.g|i\.e|Mr|Mrs|Ms|Dr)\./g,'').replace(/\d[.,]\d/g,''))) add(false,"Tinish belgisi atrofida bo'sh joy xatosi (vergul/nuqtadan keyin bo'sh joy, oldidan emas).",'spell');
  if(/\b(\w+) \1\b/i.test(txt.replace(/\b(that that|had had)\b/gi,''))) add(false,`Takrorlangan so'z: «${esc(txt.match(/\b(\w+) \1\b/i)[0])}».`,'err');
  // grammatika: qo'shimcha naqshlar
  const G2=[[/\b(he|she|it) (go|want|like|need|have|do|think|work|live)\b/i,"he/she/it + fe'l-s: «she go» → «she goes»"],[/\bpeople (is|was|has)\b/i,"people — ko'plik: «people are»"],[/\ba (apple|hour|honest|idea|interesting|important|online|old|excellent|English|unusual|area|event|opinion)\b/i,"unli tovush oldidan «an»"],[/\b(should|can|must|could|would|will) to\b/i,"modal fe'ldan keyin «to» kerak emas"],[/\bmore (better|worse|easier|cheaper|bigger)\b/i,"«more better» — takror qiyosiy"],[/\b(want|need|decided|plan|hope) (going|coming|doing|having|seeing|buying)\b/i,"want/need + to + fe'l"],[/\b(enjoy|avoid|finish|suggest|recommend|mind) to\b/i,"enjoy/suggest + -ing"],[/\bevery (days|weeks|people|students)\b/i,"every + birlik ot"],[/\b(a|one) (lot) (people|students)\b/i,"«a lot of people»"],[/\bmany (information|advice|money|homework|equipment|furniture|traffic)\b/i,"sanalmaydigan otga «much / a lot of»"]];
  const txG=txt.replace(/\b(would|will|does|did|do|can|could|should|might|may|must|to|make|let|help|helps|makes|made|see|saw|watch)\s+(he|she|it)\b/gi,'X');
  G2.forEach(([re,m])=>{ const mm=txG.match(re); if(mm) add(false,`Ehtimoliy xato: «${esc(mm[0])}» — ${esc(m)}.`,'err'); });
  // gap xilma-xilligi (1.2 va Part 2)
  if(t!=='1.1'&&n>=80){ const cx=(txt.match(/\b(which|who|whom|whose|where|although|though|whereas|unless|provided|if|when|while|since|because|as long as|so that|until|rather than|not only|what matters|would|could|might|having|being)\b|,\s*\w+ing\b|\b(?:is|are|was|were|be|been|being)\s+\w+ed\b/gi)||[]).length;
    if(cx<(t==='2'?5:3)) add(false,`Murakkab tuzilmalar kam (${cx}). which/who, although, if, -ing oborotlari darajani ko'rsatadi.`,'simple'); else add(true,`Murakkab tuzilmalar: ${cx} ta.`); }
  // kiruvchi xatdan ko'chirish
  if(t!=='2'&&s.msg){ const src=s.msg.map(m=>m[0]).join(' ').toLowerCase().match(/[a-z']+/g)||[], set=new Set(); for(let i=0;i+9<=src.length;i++) set.add(src.slice(i,i+9).join(' '));
    const me=low.match(/[a-z']+/g)||[]; let hit=0; for(let i=0;i+9<=me.length;i++) if(set.has(me.slice(i,i+9).join(' '))) hit++;
    if(hit>=3) add(false,"Kiruvchi xatdan uzun bo'lak deyarli so'zma-so'z ko'chirilgan — o'z so'zlaringiz bilan ayting.",'copy'); }
  // 1.1 da ortiqcha rasmiylik
  if(t==='1.1'&&/\b(yours faithfully|yours sincerely|i am writing to|dear sir|dear madam)\b/i.test(txt)) add(false,"Do'stga xat juda rasmiy: «I am writing to…», «Yours sincerely» o'rniga jonli til.",'greet');
  // predloglar (til mashg'uloti bazasidagi 147 ta aniq xato naqshi)
  const pi=[]; if(!S.PD&&S.L) S.PD=S.L.prep.filter(x=>x.d).map(x=>{ try{ return [x,new RegExp(x.d,'gi')]; }catch(e){ return null; } }).filter(Boolean);
  (S.PD||[]).forEach(([x,re])=>{ re.lastIndex=0; const m=re.exec(txt); if(m){ pi.push({id:x.id,m:m[0],ok:x.s.replace('___',x.p===''?'':x.p).replace(/\s+/g,' ')}); } });
  if(pi.length) add(false,`Predlog xatolari (${pi.length}): ${pi.slice(0,4).map(p=>`«${esc(p.m)}»`).join(', ')}${pi.length>4?'…':''} — to'g'risi mashg'ulotda.`,'prep');
  let pts=[];
  if(t==='1.2') pts=s.pts.map(p=>({uz:p.uz,on:p.kw.some(k=>low.includes(k.toLowerCase()))})).concat([{uz:"His-tuyg'u / munosabat",on:FEEL.test(txt)}]);
  if(t==='1.1') pts=[{uz:"Xabarga ishora",on:/\b(email|message|letter|note|news|heard|seen|see|did you|have you|guess)\b/i.test(txt)},{uz:"His-tuyg'u",on:FEEL.test(txt)},{uz:"Nima qilish kerak (taklif)",on:SUGG.test(txt)}];
  if(t==='2'){ const paras=txt.split(/\n/).map(x=>x.trim()).filter(Boolean); pts=[{uz:"Pozitsiya (boshida)",on:STANCE.test(paras[0]||'')},{uz:"Sabab + misol",on:EXAMPLE.test(txt)},{uz:"Ikkinchi sabab",on:paras.length>=3},{uz:"E'tiroz va javob",on:CONC.test(txt)},{uz:"Xulosa",on:CONCL.test(paras.slice(-1)[0]||'')}]; }
  return {R,pts,n,fl,pi};
}
const prepHTML=A=>(A.pi&&A.pi.length)?`<div class="tr-pe"><div class="lab">Predloglar</div>${A.pi.map(p=>`<div class="cr"><s>${esc(p.m)}</s><small>${esc((S.L.prep.find(x=>x.id===p.id)||{}).uz||'')}</small></div>`).join('')}<button class="lr" data-trp style="padding-left:0;padding-right:0;margin-top:4px"><span class="ndot">${A.pi.length}</span><span class="tx"><b>Shu predloglarni mashq qilish</b><small>Saqlaganingizda takrorlash navbatiga avtomatik qo'shiladi</small></span><span class="ch">${I.next}</span></button></div>`:'';
const eyeHTML=A=>A.R.length?A.R.slice().sort((a,b)=>a[0]-b[0]).map(([ok,m])=>`<div class="ck ${ok?'ok':'no'}"><span class="s">${ok?I.ok:I.warn}</span><span>${m}</span></div>`).join(''):`<div class="ck ok"><span class="s">${I.ok}</span><span>Matn yo'q.</span></div>`;


/* ---------- nusxa qo'yish yopiq: imtihondagidek faqat o'zingiz yozasiz ---------- */
const NOPASTE="Imtihondagidek: matnni nusxa qilib qo'yib bo'lmaydi — o'zingiz yozing.";
let npT=0; const npToast=()=>{ if(Date.now()-npT<2500) return; npT=Date.now(); toast(NOPASTE); };
function noPaste(ta){ ta._last=ta.value; if(window.__wrNoGuard) return;
  ['autocorrect','autocomplete'].forEach(a=>ta.setAttribute(a,'off')); ta.setAttribute('data-gramm','false'); ta.setAttribute('data-enable-grammarly','false');
  const no=e=>{ e.preventDefault(); e.stopImmediatePropagation&&e.stopImmediatePropagation(); npToast(); };
  ta.addEventListener('paste',no); ta.addEventListener('drop',no); ta.addEventListener('dragover',e=>e.preventDefault());
  ta.addEventListener('copy',e=>e.preventDefault()); ta.addEventListener('cut',e=>e.preventDefault());
  ta.addEventListener('beforeinput',e=>{ if(/^insertFrom(Paste|PasteAsQuotation|Drop|Yank)$/.test(e.inputType)) no(e); });
  ta.addEventListener('input',e=>{ const d=ta.value.length-(ta._last||'').length;
    if(d>40&&!/^insertReplacementText$/.test(e.inputType||'')){ const p=ta.selectionStart; ta.value=ta._last; try{ ta.setSelectionRange(Math.max(0,p-d),Math.max(0,p-d)); }catch(_){} e.stopImmediatePropagation(); npToast(); return; }
    ta._last=ta.value; }); }

/* =====================================================================
   YOZISH JARAYONI: 1 Tahlil → 2 Reja → 3 Yozish → 4 Tekshirish → 5 Baholash
   ===================================================================== */
const PLAN={
 '1.1':[['feel',"His-tuyg'u va sababi","masalan: annoyed — 9-qavatda yashayman"],['sugg',"Taklif","nima qilish kerak?"],['ask',"Do'stga savol","yakunda nima so'raysiz?"]],
 '2':[['st',"Pozitsiya (bir gap)","ha / yo'q / shartli ha — nega?"],['r1',"1-sabab",""],['e1',"Misol",""],['r2',"2-sabab",""],['e2',"Misol",""],['cn',"Qarshi fikr va javob","Admittedly … However …"],['cl',"Xulosa + forumga savol",""]]
};
const REVIEW={
 '1.1':["Do'stimga yozganday tabiiy ohangda yozdim","His-tuyg'u va sababini aytdim","Aniq taklif berdim","Salomlashish va xayrlashish bor"],
 '1.2':["Xatdagi har bir savolga alohida javob berdim","Murojaat va imzo juftligi to'g'ri (sincerely / faithfully)","Qisqartma va og'zaki so'z yo'q","Imlo, bosh harf va tinish belgilarini tekshirdim"],
 '2':["Pozitsiyam birinchi gapda va oxirigacha bir xil","Har sababga aniq misol keltirdim","Qarshi fikrni tan olib, javob berdim","Imlo, bosh harf va tinish belgilarini tekshirdim"]
};
function greetFor(s){ const m=s.from.match(/^(Mr|Mrs|Ms|Miss|Dr)\.?\s+([A-Z][\w'’-]+)/); const named=!!m||/team$/i.test(s.from);
  return m?{g:`Dear ${m[1]} ${m[2]},`,e:'Yours sincerely,',named:true}:/team$/i.test(s.from)?{g:`Dear ${s.from.replace(/^The\s+/,'')},`,e:'Kind regards,',named:true}:{g:'Dear Sir or Madam,',e:'Yours faithfully,',named:false}; }
function flow(sid,t,o,wid){ o=o||{}; const s=setOf(sid); if(!s) return home(); wid=wid||sid+':'+t;
  const w=getWork(wid,sid,t); putWork(w); render(w.stage||1);
  function render(k){ kill(); const w=getWork(wid,sid,t); w.stage=k; putWork(w);
    const bar=`<div class="stg">${STG.map((n,j)=>`<button class="${j+1<k?'done':''} ${j+1===k?'on':''}" data-k="${j+1}"><i></i>${n}</button>`).join('')}</div>`;
    const el=page(`${TN[t]} · ${t==='2'?'Forum posti':s.t}`,`Writing · ${TD[t]} · ${w.vers.length?`v${w.vers.length+1}`:'yangi ish'}`,bar+`<div id="fB"></div>`,o.back||home,k===3?`<span class="wrz-tr" id="eT">${I.clock}<span>0:00</span></span>`:'');
    $$(el,'.stg button').forEach(b=>b.onclick=()=>render(+b.dataset.k));
    const B=$(el,'#fB'), go=n=>{ render(n); };
    if(k===1) stAnalyze(B,w,s,t,go); else if(k===2) stPlan(B,w,s,t,go); else if(k===3) stWrite(el,B,w,s,t,go); else if(k===4) stCheck(B,w,s,t,go); else stRate(B,w,s,t,go,o);
  } }
function stAnalyze(B,w,s,t,go){
  const P=w.plan||{};
  if(t==='2'){ const Q=qtOf(s), SD=SIDES[s.qt]||[];
    B.innerHTML=`<div class="sth">Savolni tahlil qiling</div>${forumCard(s)}
     <div class="fld" style="margin-top:12px"><label>Savol turi: <span style="color:var(--wb)">${esc(Q.t)}</span> <small>· ${esc(tpName(s))}</small></label><div class="pair">${esc(Q.how)}</div></div>
     ${SD.length?`<div class="fld"><label>${s.qt==='advdis'?'Qaysi tomon og\'irroq?':s.qt==='predict'?'Bashoratim':'Mening pozitsiyam'}</label><div class="chs">${SD.map(([k,n])=>`<button data-c="${k}" aria-pressed="${P.side===k}">${n}</button>`).join('')}</div><div class="pair" id="aHint">${P.side?sideHint(P.side,s):''}</div></div>`:''}
     ${ideasHTML(s)}
     <button class="wbtn pri wfull" style="margin-top:6px" id="aGo" ${SD.length&&!P.side?'disabled':''}>Rejaga o'tish ${I.next}</button>`;
    $$(B,'[data-c]').forEach(b=>b.onclick=()=>{ const w2=getWork(w.wid,w.sid,t); w2.plan=w2.plan||{}; w2.plan.side=b.dataset.c; putWork(w2); $$(B,'[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b)); $(B,'#aHint').innerHTML=sideHint(b.dataset.c,s); $(B,'#aGo').disabled=false; });
    $$(B,'[data-idea]').forEach(b=>b.onclick=()=>{ b.classList.toggle('used'); });
    $(B,'#aGo').onclick=()=>go(2); return; }
  if(t==='1.2'){ B.innerHTML=`<div class="sth">Xatni tahlil qiling</div><p class="stp">Javob kutilayotgan savollarni bosing — har biri javobingizda alohida paragraf bo'ladi.</p>${inmail(s,{find:true,ins:esc(s.t12)})}<div class="fcount" id="wFc"></div>
     <button class="wbtn pri wfull" style="margin-top:14px" id="aGo">Rejaga o'tish ${I.next}</button>`;
    findQs(B,s); $(B,'#aGo').onclick=()=>go(2); return; }
  B.innerHTML=`<div class="sth">Yangilikni toping</div><p class="stp">Do'stingizga xatdagi asosiy yangilik haqida yozasiz. Shu gapni bosing.</p>${inmail(s,{find:true,ins:esc(s.t11)})}<div class="fcount" id="wFc">Yangilik qaysi gapda?</div>
   <button class="wbtn pri wfull" style="margin-top:14px" id="aGo">Rejaga o'tish ${I.next}</button>`;
  $$(B,'.inmail.find .s').forEach(x=>x.onclick=()=>{ const i=+x.dataset.i, ok=i===1; x.classList.add(ok?'hit':'miss'); if(!ok) setTimeout(()=>x.classList.remove('miss'),900);
    const fc=$(B,'#wFc'); fc.textContent=ok?"To'g'ri — bu asosiy yangilik. Unga munosabatingizni yozasiz.":"Bu yangilik emas — boshqasini sinab ko'ring."; fc.classList.toggle('done',ok); });
  $(B,'#aGo').onclick=()=>go(2); }
const SIDES={opinion:[['yes','Ha'],['no',"Yo'q"],['cond','Shartli ha']],predict:[['yes','Ha'],['no',"Yo'q"],['part','Qisman']],advdis:[['adv',"Afzalliklari ko'p"],['dis',"Kamchiliklari ko'p"]],choice:[]};
function sideHint(k,s){ const H={yes:"Boshlanish: <b>I strongly believe that …</b>",no:"Boshlanish: <b>I do not believe that …, because …</b>",cond:"Boshlanish: <b>In my view, …, provided that …</b> — bu ham aniq pozitsiya.",part:"Boshlanish: <b>I do not think … will completely …, although it will certainly …</b>",adv:"Boshlanish: <b>In my opinion, … has more advantages than disadvantages, especially …</b>",dis:"Boshlanish: <b>Although … has some benefits, I believe it does more harm than good, mainly because …</b>"};
  if(s&&s.qt==='predict'&&k==='yes') return "Boshlanish: <b>I believe that … is likely to … in the near future, because …</b>"; return H[k]||''; }
function ideasHTML(s){ const I2=S.D.ideas[s.tp]; if(!I2) return ''; return `<details class="ideas"><summary>G'oyalar banki · ${esc(I2[0])} <small>ochish</small></summary><div class="id-b"><div class="id-g"><b>Tarafdor dalillar</b>${I2[1].map(x=>`<button data-idea="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div><div class="id-g"><b>Qarshi dalillar</b>${I2[2].map(x=>`<button data-idea="${esc(x)}">− ${esc(x)}</button>`).join('')}</div><div class="id-g"><b>Misol qayerdan olinadi</b>${I2[3].map(x=>`<span>${esc(x)}</span>`).join('')}</div><p class="hint" style="margin:6px 0 0">Bosilgan g'oya rejaga qo'shiladi. Uni o'z so'zlaringiz va aniq misol bilan kengaytiring.</p></div></details>`; }
function stPlan(B,w,s,t,go){ const P=w.plan||{};
  const fields=t==='1.2'?s.pts.map((p,i)=>['p'+i,`${i+1}-savol: ${p.uz}`,"qisqa javob va sabab"]).concat([['feel',"Munosabat (birinchi paragraf)","masalan: tushunaman, lekin xavotirdaman"]]):planFields(s,t);
  const G=t==='2'?{}:greetFor(s);
  B.innerHTML=`<div class="sth">Reja tuzing</div><p class="stp">Qisqa yozing — o'zbekcha ham bo'ladi. Reja yozish paytida tepada turadi.</p>
   ${t==='1.2'?`<div class="fld"><label>Murojaat va imzo</label><div class="pair">Xat egasi: <b>${esc(s.from)}</b><br>Murojaat: <b>${esc(G.g)}</b> → yakun: <b>${esc(G.e)}</b>${G.named?'':' (ism noma\'lum)'}</div></div>`:''}
   ${t==='2'&&P.side?`<div class="fld"><label>Tanlangan pozitsiya</label><div class="pair">${sideHint(P.side,s)}</div></div>`:''}
   ${t==='2'?ideasHTML(s):''}
   ${fields.map(([k,l,ph])=>`<div class="fld"><label>${esc(l)}</label><textarea rows="1" data-k="${k}" placeholder="${esc(ph)}">${esc(P[k]||'')}</textarea></div>`).join('')}
   <div class="bar2"><button class="wbtn" id="pB">${I.back.replace(/22/g,'18')} Tahlil</button><button class="wbtn pri" id="pGo">Yozishga o'tish ${I.next}</button></div>`;
  const grow=x=>{ x.style.height='auto'; x.style.height=x.scrollHeight+'px'; };
  let lastTa=null;
  $$(B,'textarea').forEach(x=>{ grow(x); x.addEventListener('focus',()=>lastTa=x); x.addEventListener('input',()=>{ grow(x); const w2=getWork(w.wid,w.sid,t); w2.plan=w2.plan||{}; w2.plan[x.dataset.k]=x.value; putWork(w2); }); });
  $$(B,'[data-idea]').forEach(b=>b.onclick=()=>{ const x=lastTa||$(B,'textarea[data-k="r1"]')||$(B,'.fld textarea'); if(!x) return; x.value=(x.value.trim()?x.value.trim()+'; ':'')+b.dataset.idea; x.dispatchEvent(new Event('input')); b.classList.add('used'); x.focus(); });
  $(B,'#pB').onclick=()=>go(1); $(B,'#pGo').onclick=()=>go(3); }
const planFields=(s,t)=>t==='2'?qtOf(s).plan:PLAN[t];
function planSummary(w,s,t){ const P=w.plan||{}; const L=t==='1.2'?s.pts.map((p,i)=>[`${i+1}-savol`,P['p'+i]]).concat([["Munosabat",P.feel]]):planFields(s,t).map(([k,l])=>[l,P[k]]);
  const f=L.filter(x=>x[1]&&x[1].trim()); return f.length?`<details class="plan"><summary>Rejam <small>${f.length} ta band</small></summary><div class="pl">${f.map(([l,v])=>`<div><b>${esc(l)}:</b> ${esc(v)}</div>`).join('')}</div></details>`:''; }
function stWrite(el,B,w,s,t,go){ const D=S.D, G=t==='2'?{g:'',e:''}:greetFor(s), [mn,mx]=TW[t], cap=mx*1.3;
  const ins=t==='1.1'?s.t11:t==='1.2'?s.t12:'';
  B.innerHTML=`<details class="ed-p"><summary class="ed-ps"><span>Topshiriq</span><small>ochish / yopish</small></summary>${t==='2'?forumCard(s):inmail(s,{ins:esc(ins)})}</details>
   ${planSummary(w,s,t)}
   <div class="pts" id="ePts"></div>
   <div class="paper ed" style="margin-top:12px"><div class="pp-h"><span><b>${TN[t]}</b> · javob varag'i</span><span class="n" id="eN2">0 so'z</span></div><textarea class="ta" id="eTa" spellcheck="false" autocapitalize="sentences" placeholder="${t==='2'?'In my view, …':t==='1.1'?'Hi …,':esc(G.g)}">${esc(w.cur||'')}</textarea></div>
   <div class="meter"><span class="bar"><span class="zone"></span><i></i></span><span><b id="eN">0</b> / ${t==='1.1'?'~50':mn+'–'+mx}</span></div>
   <div class="tools">${t!=='2'?`<button id="eSk">Skelet qo'yish</button>`:''}<button id="ePh" aria-pressed="false">${I.plus} Iboralar</button><button id="eMd" aria-pressed="false">Namuna</button></div>
   <div id="ePhB"></div><div id="eMdB"></div>
   <div class="bar2"><button class="wbtn" id="eB">${I.back.replace(/22/g,'18')} Reja</button><button class="wbtn pri" id="eGo">Tekshirish ${I.next}</button></div>`;
  const ta=$(B,'#eTa'); noPaste(ta); const zone=$(B,'.meter .zone'); zone.style.left=(mn/cap*100)+'%'; zone.style.width=((mx-mn)/cap*100)+'%';
  let sv=0; const t0=Date.now();
  const grow=()=>{ ta.style.height='auto'; ta.style.height=Math.max(288,Math.ceil(ta.scrollHeight/32)*32)+'px'; };
  const persist=()=>{ const w2=getWork(w.wid,w.sid,t); w2.cur=ta.value; putWork(w2); };
  const upd=()=>{ const A=analyze(t,ta.value,s);
    $(B,'#eN').textContent=A.n; const n2=$(B,'#eN2'); n2.textContent=A.n+" so'z"; n2.className='n'+(A.n>mx*1.1?' over':A.n>=mn*.9?' ok':''); const bi=$(B,'.meter i'); bi.style.width=Math.min(100,A.n/cap*100)+'%'; bi.className=A.n>mx*1.1?'over':A.n>=mn*.9?'ok':'';
    $(B,'#ePts').innerHTML=(A.pts.length?`<div class="pth">${t==='2'?"Postda bo'lishi kerak":"Javobda bo'lishi kerak"}</div>`:'')+A.pts.map(p=>`<div class="pt${p.on?' on':''}"><i>${I.ok}</i><span>${esc(p.uz)}</span></div>`).join('');
    clearTimeout(sv); sv=setTimeout(persist,400); };
  ta.addEventListener('input',()=>{ grow(); upd(); });
  const tmr=setInterval(()=>{ const e=$(el,'#eT span'); if(e) e.textContent=mmss((Date.now()-t0)/1000); },1000);
  S.view={destroy(){ clearInterval(tmr); clearTimeout(sv); persist(); }};
  const sk=$(B,'#eSk'); if(sk) sk.onclick=()=>{ if(words(ta.value)>3&&!confirm("Matn bor. Skelet oxiriga qo'shilsinmi?")) return;
    const name=t==='1.1'?(s.t11.match(/friend/)?'':''):''; void name;
    const sk1=t==='1.1'?`Hi ,\n\n\n\nBest,\n`:`${G.g}\n${/team$/i.test(s.from)||/^Mr|^Mrs|^Ms/.test(s.from)?'Thank you for your email about ':'I am writing in response to your message about '}\n\n\n\n\n${G.e}\n`;
    ta.value=(ta.value.trim()?ta.value.trim()+'\n\n':'')+sk1; ta._last=ta.value; ta.focus(); const c=t==='1.1'?3:ta.value.indexOf('\n',ta.value.indexOf(G.g)+G.g.length+1); try{ ta.setSelectionRange(c,c); }catch(_){} grow(); upd(); };
  $(B,'#ePh').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); const P=$(B,'#ePhB');
    if(!on){ P.innerHTML=''; return; }
    P.innerHTML=`<div class="phbar">${D.ph[t].concat(t==='2'?D.vocab:[]).map(([g,L])=>`<div class="gt">${esc(g)}</div>${L.map(([en])=>`<button data-p="${esc(en)}">${esc(en)}</button>`).join('')}`).join('')}</div>`;
    $$(P,'[data-p]').forEach(x=>x.onclick=()=>{ let v=x.dataset.p.replace(/\s*\/\s*Yours faithfully,$/,'').replace(/ …$/,' ').replace(/…/g,''); const a=ta.selectionStart??ta.value.length, z=ta.selectionEnd??a;
      const pre=ta.value.slice(0,a), sp=pre&&!/[\s\n]$/.test(pre)?' ':''; ta.value=pre+sp+v+ta.value.slice(z); ta._last=ta.value; const c=(pre+sp+v).length; ta.focus(); try{ ta.setSelectionRange(c,c); }catch(_){} grow(); upd(); }); };
  $(B,'#eMd').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); modelBox($(B,'#eMdB'),s,t,on); };
  $(B,'#eB').onclick=()=>go(2); $(B,'#eGo').onclick=()=>go(4);
  grow(); upd(); }
function modelBox(P,s,t,on){ if(!on){ P.innerHTML=''; return; } const R=rolesOf(s,t);
  P.innerHTML=`<h2 class="wh">Namuna · ${s.w[t]} so'z</h2><div class="paper">${paperHTML(s.m[t])}</div><div class="note" id="eNote"><span class="dim">Rangli bo'lakni bosing — vazifasi chiqadi.</span></div>`;
  const n=$(P,'#eNote'); $$(P,'.seg-r').forEach(x=>x.onclick=()=>{ $$(P,'.seg-r').forEach(y=>y.classList.toggle('on',y.dataset.r===x.dataset.r)); n.innerHTML=`<b><span class="dot rc-${x.dataset.r}"></span>${esc(R[x.dataset.r][0])}</b>${esc(R[x.dataset.r][1])}`; }); }
function stCheck(B,w,s,t,go){ const A=analyze(t,w.cur||'',s), rv=w.rv||{}, bad=A.R.filter(x=>!x[0]).length;
  B.innerHTML=`<div class="sth">Tekshiring</div><p class="stp">${A.n?`${A.n} so'z. Avtomatik tekshiruv ${bad?`<b>${bad}</b> ta joyni`:'muammo'} ${bad?'belgiladi':'topmadi'}. Keyin o'zingiz ham tekshiring.`:"Hali matn yo'q — yozish bosqichiga qayting."}</p>
   <div class="eye" style="margin-top:0"><h3>Imtihonchi ko'zi <small>avtomatik · taxminiy</small></h3>${eyeHTML(A)}${prepHTML(A)}</div>
   <div id="cAI"></div>
   <h2 class="wh">O'zim tekshirdim</h2><div class="lg">${REVIEW[t].map((q,i)=>`<button class="rv" data-i="${i}" aria-pressed="${!!rv[i]}"><i>${I.ok}</i><span>${esc(q)}</span></button>`).join('')}</div>
   <div class="bar2"><button class="wbtn" id="cB">${I.back.replace(/22/g,'18')} Tuzatish</button><button class="wbtn pri" id="cGo" ${A.n?'':'disabled'}>Baholash ${I.next}</button></div>`;
  $$(B,'.rv').forEach(b=>b.onclick=()=>{ const w2=getWork(w.wid,w.sid,t); w2.rv=w2.rv||{}; const i=b.dataset.i; w2.rv[i]=!w2.rv[i]; putWork(w2); b.setAttribute('aria-pressed',!!w2.rv[i]); });
  $(B,'#cB').onclick=()=>go(3); $(B,'#cGo').onclick=()=>go(5);
  const tp=$(B,'[data-trp]'); if(tp) tp.onclick=()=>{ noteErrors((A.pi||[]).map(p=>p.id)); trainer('prep',()=>flow(w.sid,t,{},w.wid)); };
  if(A.n>=10) autoAI($(B,'#cAI'),w,s,t); }
function stRate(B,w,s,t,go,o){ const A=analyze(t,w.cur||'',s), cur=w._self;
  B.innerHTML=`<div class="sth">Baholang</div><p class="stp">Matningizni ${TL[t]} talabi va namuna bilan solishtirib, mos ballni tanlang. Ball tanlanganda ish versiya sifatida saqlanadi.</p>
   <div class="tools" style="margin:0 0 12px"><button id="rMd" aria-pressed="false">Namuna bilan solishtirish</button><button id="rTx" aria-pressed="false">Mening matnim</button></div><div id="rBox"></div>
   <div class="lg">${S.D.rubric.map(([v,n,d2])=>`<button class="mk" data-v="${v}" aria-pressed="${cur===v}"><span class="v">${v}</span><span><b>${esc(n)}</b><small>${esc(d2)}</small></span></button>`).join('')}</div>
   <div class="acts"><button class="wbtn" id="rAI">AI tekshiruv</button><button class="wbtn pri" id="rSave" disabled>Saqlash</button></div>
   <div id="rOut"></div><div id="rNext"></div>`;
  let mark=null, ai=null; const C0=aiCached(w);
  if(C0){ ai={mark:C0.mark,task:C0.task,org:C0.org,lex:C0.lex,gram:C0.gram,focus:C0.focus}; mark=C0.mark; setTimeout(()=>{ $$(B,'.mk').forEach(y=>y.setAttribute('aria-pressed',+y.dataset.v===mark)); $(B,'#rSave').disabled=false; const o=$(B,'#rOut'); o.innerHTML=aiCard(C0,t,w.cur||'')+aiFoot(C0); bindAi(o,[{t,text:w.cur||'',x:C0}]); $(B,'#rAI').textContent='AI qayta tekshirsin'; },0); }
  $(B,'#rMd').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); $(B,'#rTx').setAttribute('aria-pressed',false); modelBox($(B,'#rBox'),s,t,on); };
  $(B,'#rTx').onclick=e=>{ const b=e.currentTarget, on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); $(B,'#rMd').setAttribute('aria-pressed',false); $(B,'#rBox').innerHTML=on?`<div class="paper" style="margin-bottom:12px;white-space:pre-wrap">${esc(w.cur||'')}</div>`:''; };
  $$(B,'.mk').forEach(b=>b.onclick=()=>{ mark=+b.dataset.v; $$(B,'.mk').forEach(x=>x.setAttribute('aria-pressed',x===b)); $(B,'#rSave').disabled=false; });
  $(B,'#rAI').onclick=async()=>{ const r=await aiCheck($(B,'#rOut'),s,{[t]:w.cur||''},getWork(w.wid,w.sid,t)); if(r&&r[0]){ const x=r[0].x; aiStore(w,x); mark=null; ai={mark:x.mark,task:x.task,org:x.org,lex:x.lex,gram:x.gram,focus:x.focus}; if(mark==null){ mark=x.mark; $$(B,'.mk').forEach(y=>y.setAttribute('aria-pressed',+y.dataset.v===mark)); $(B,'#rSave').disabled=false; toast(`AI bahosi tanlandi: ${mark}/5 — o'zgartirishingiz mumkin.`); } } };
  $(B,'#rSave').onclick=()=>{ if(mark==null) return; const w2=getWork(w.wid,w.sid,t);
    noteErrors((A.pi||[]).map(p=>p.id)); const fl=A.fl.slice(); if(ai&&ai.focus&&!fl.includes(ai.focus)) fl.push(ai.focus); w2.vers.push({txt:w2.cur||'',n:A.n,fl,self:mark,ai,at:Date.now()}); w2.stage=5; putWork(w2); xp(w2.vers.length===1?10:5);
    const prev=w2.vers.length>1?w2.vers[w2.vers.length-2]:null;
    $(B,'#rSave').disabled=true; $(B,'#rSave').textContent='Saqlandi';
    $(B,'#rNext').innerHTML=`<h2 class="wh">v${w2.vers.length} saqlandi · ${mark}/5</h2>${prev?`<p class="wp">Oldingi versiya: ${markOf(prev)}/5, ${prev.n} so'z → hozir ${A.n} so'z.</p>`:''}
      ${A.fl.length?`<p class="wp">Shu ishda qayd etilgan: ${A.fl.map(f=>FL[f]?FL[f][0]:f).join(', ')}.</p>`:''}
      <div class="lg"><button class="lr" id="nRe"><span class="n">v${w2.vers.length+1}</span><span class="tx"><b>Qayta yozish</b><small>Xatolarni tuzatib, yangi versiya yarating — farqi ko'rsatiladi</small></span><span class="ch">${I.next}</span></button>
       ${prev?`<button class="lr" id="nDf"><span class="n">±</span><span class="tx"><b>v${w2.vers.length-1} → v${w2.vers.length} farqi</b><small>Nima o'zgardi</small></span><span class="ch">${I.next}</span></button>`:''}
       <button class="lr" id="nNx"><span class="n">→</span><span class="tx"><b>Keyingi topshiriq</b><small>${esc(TN[t])} · ${esc((()=>{ const n=nextUnwritten(t); return t==='2'?n.t2.q:n.t; })())}</small></span><span class="ch">${I.next}</span></button>
       <button class="lr" id="nH"><span class="n">⌂</span><span class="tx"><b>Bosh sahifa</b><small>Keyingi tavsiya</small></span><span class="ch">${I.next}</span></button></div>`;
    $(B,'#nRe').onclick=()=>go(3);
    const df=$(B,'#nDf'); if(df) df.onclick=()=>workView(w2.wid,home,'diff');
    $(B,'#nNx').onclick=()=>{ const n=nextUnwritten(t); flow(n.id,t,o); };
    $(B,'#nH').onclick=home;
    $(B,'#rNext').scrollIntoView({block:'start',behavior:'smooth'}); };
}

/* ---------- ish ko'rinishi: versiyalar va farq ---------- */
function diffWords(a,b){ const tk=s=>String(s||'').match(/\S+\s*/g)||[], A=tk(a), B2=tk(b), n=A.length, m=B2.length, k=x=>x.trim();
  if(n*m>250000) return esc(b);
  const L=Array.from({length:n+1},()=>new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) L[i][j]=k(A[i])===k(B2[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ws=x=>esc(x.slice(x.trimEnd().length)), del=x=>`<del>${esc(k(x))}</del>${ws(x)||' '}`, ins=x=>`<ins>${esc(k(x))}</ins>${ws(x)}`;
  let i=0,j=0,o='';
  const sp=()=>o&&!/\s$/.test(o.replace(/<[^>]+>/g,''))?' ':'';
  while(i<n&&j<m){ if(k(A[i])===k(B2[j])){ o+=esc(B2[j]); i++; j++; } else if(L[i+1][j]>=L[i][j+1]){ o+=sp()+del(A[i]); i++; } else { o+=sp()+ins(B2[j]); j++; } }
  while(i<n){ o+=sp()+del(A[i]); i++; } while(j<m){ o+=sp()+ins(B2[j]); j++; }
  return o; }
function workView(wid,back,mode){ const d=store(), w=(d.works||{})[wid]; if(!w) return (back||home)(); const s=setOf(w.sid); if(!s) return (back||home)();
  const V=w.vers; let sel=mode==='diff'&&V.length>1?'diff':V.length?V.length-1:'cur';
  const el=page(w.t==='2'?s.t2.q:s.t,`${TN[w.t]} · ${w.mock?"To'liq mashq":`${V.length} versiya`}`,`<div class="vtab" id="vT"></div><div id="vB"></div>
   <div class="bar2">${w.mock?'':`<button class="wbtn pri" id="vGo">${V.length?'Qayta yozish':'Davom ettirish'}</button>`}</div>`,back||home);
  const tabs=()=>{ $(el,'#vT').innerHTML=V.map((v,i)=>`<button data-v="${i}" aria-pressed="${sel===i}">v${i+1}${markOf(v)!=null?` · ${markOf(v)}`:''}</button>`).join('')+(V.length>1?`<button data-v="diff" aria-pressed="${sel==='diff'}">Farq</button>`:'')+(!V.length||words(w.cur)&&w.cur!==(V[V.length-1]||{}).txt?`<button data-v="cur" aria-pressed="${sel==='cur'}">Qoralama</button>`:'');
    $$(el,'#vT button').forEach(b=>b.onclick=()=>{ sel=b.dataset.v==='diff'||b.dataset.v==='cur'?b.dataset.v:+b.dataset.v; tabs(); body(); }); };
  const body=()=>{ const B=$(el,'#vB');
    if(sel==='diff'){ const a=V[V.length-2], b=V[V.length-1]; B.innerHTML=`<p class="wp" style="margin-bottom:10px">v${V.length-1} (${a.n} so'z${markOf(a)!=null?`, ${markOf(a)}/5`:''}) → v${V.length} (${b.n} so'z${markOf(b)!=null?`, ${markOf(b)}/5`:''}). <ins style="background:rgba(22,163,74,.16);text-decoration:none">yangi</ins> · <del style="background:rgba(228,72,78,.14)">olib tashlangan</del></p><div class="paper diff" style="white-space:pre-wrap">${diffWords(a.txt,b.txt)}</div>`; return; }
    const v=sel==='cur'?{txt:w.cur,n:words(w.cur)}:V[sel]; const A=analyze(w.t,v.txt||'',s);
    B.innerHTML=`<div class="paper" style="white-space:pre-wrap">${esc(v.txt||'')}</div>${v.fl&&v.fl.length?`<p class="hint">Qayd etilgan: ${v.fl.map(f=>FL[f]?FL[f][0]:f).join(', ')}.</p>`:''}<div class="eye"><h3>Imtihonchi ko'zi <small>${v.n} so'z</small></h3>${eyeHTML(A)}</div>`; };
  tabs(); body();
  const g=$(el,'#vGo'); if(g) g.onclick=()=>{ const w2=getWork(w.wid,w.sid,w.t); if(V.length&&w2.stage===5) w2.stage=3; putWork(w2); flow(w.sid,w.t,{back:()=>workView(wid,back)}); };
}

/* ---------- AI imtihonchi (ml-wr: rasmiy 0–5, faqat Pro / admin) ---------- */
const SB_URL='https://jgeycbyaoiybpudakgmk.supabase.co', SB_KEY='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J', WR_URL=SB_URL+'/functions/v1/ml-wr';
async function tok(){ try{ await window.__sbReady; }catch(e){} try{ const {data}=await window.__sb.auth.getSession(); return data&&data.session?data.session.access_token:null; }catch(e){ return null; } }
async function wrApi(payload,ms){ if(window.__wdWrApi) return window.__wdWrApi(payload);
  const tk=await tok(); const ctrl=new AbortController(); const tm=setTimeout(()=>ctrl.abort(),ms||60000);
  try{ const r=await fetch(WR_URL,{method:'POST',signal:ctrl.signal,headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(tk||SB_KEY)},body:JSON.stringify(payload)});
    clearTimeout(tm); const j=await r.json().catch(()=>null); if(!r.ok||!j) return {__error:true,status:r.status,msg:(j&&j.error)||'Server javob bermadi',pro:j&&j.pro,signed:j&&j.signed,quota:j&&j.quota}; return j; }
  catch(e){ clearTimeout(tm); return {__error:true,msg:e&&e.name==='AbortError'?'Javob kechikdi':'Internet aloqasini tekshiring'}; } }
function setPayload(s,t){ return t==='2'?{q:s.t2.q}:{from:s.from,ctx:s.ctx,msg:s.msg.map(m=>m[0]).join('\n'),t11:s.t11,t12:s.t12}; }
function planText(w,s,t){ const P=(w&&w.plan)||{}; return Object.entries(P).filter(([k,v])=>v&&k!=='side').map(([k,v])=>`${k}: ${v}`).join('; ')+(P.side?`; side: ${P.side}`:''); }
async function aiOne(s,t,text,w){ return wrApi({mode:'wr_score',task:t,set:setPayload(s,t),text,plan:planText(w,s,t)},130000); }
function aiCard(x,t,text){ const lab=['Vazifa','Tuzilish',"Lug'at",'Grammatika'];
  return `<div class="ai"><h3>${TN[t]} · AI imtihonchi <small>${x.words} so'z</small></h3>
   <div class="aim"><b>${x.mark}</b><span>/5<small>${esc(S.D.rubric.find(r=>r[0]===x.mark)[1])} · ${TL[t]} talabiga nisbatan</small></span></div>
   <div class="crit">${['task','org','lex','gram'].map((k,i)=>`<div><b>${x[k]}/5</b><small>${lab[i]}</small></div>`).join('')}</div>
   ${(x.points||[]).length?`<div class="lab">Xatdagi savollar</div>${x.points.map(p=>`<div class="cr"><b style="color:${p.ok?'var(--wok)':'#E4484E'}">${p.ok?'✓':'✗'}</b> ${esc(p.q)}${p.uz?`<small>${esc(p.uz)}</small>`:''}</div>`).join('')}`:''}
   ${t==='2'?`<div class="lab">Pozitsiya</div><div>${x.stance==='clear'?'Aniq — butun post davomida saqlangan.':'Noaniq — birinchi gapda tomoningizni ayting.'}</div>`:''}
   ${x.good_uz?`<div class="lab">Yaxshi tomoni</div><div>${esc(x.good_uz)}</div>`:''}
   ${x.fix_uz?`<div class="lab">Eng muhim tuzatish</div><div>${esc(x.fix_uz)}</div>`:''}
   ${(x.corr||[]).length?`<div class="lab">Xatolar</div>${x.corr.map(c=>`<div class="cr"><s>${esc(c.wrong)}</s> → <ins>${esc(c.right)}</ins><small>${esc(c.uz)}</small></div>`).join('')}`:''}
   ${x.better?`<div class="lab">Yaxshilangan versiya</div><div class="tools" style="margin-top:6px"><button data-bv="d" aria-pressed="true">Farqi bilan</button><button data-bv="p" aria-pressed="false">Toza matn</button></div><div class="paper diff" style="margin-top:8px;white-space:pre-wrap" data-bb>${diffWords(text,x.better)}</div>`:''}
   ${x.focus&&FL[x.focus]?`<button class="lr" data-fx="${x.focus}" style="margin-top:12px;padding-left:0;padding-right:0"><span class="ndot">!</span><span class="tx"><b>Keyingi mashq: ${esc(FL[x.focus][0])}</b><small>AI tavsiyasi</small></span><span class="ch">${I.next}</span></button>`:''}
  </div>`; }
function bindAi(box,list){ $$(box,'[data-fx]').forEach(b=>b.onclick=()=>goFix(b.dataset.fx));
  $$(box,'.ai').forEach((card,i)=>{ const it=list[i]; if(!it) return; $$(card,'[data-bv]').forEach(b=>b.onclick=()=>{ $$(card,'[data-bv]').forEach(y=>y.setAttribute('aria-pressed',y===b)); const P=$(card,'[data-bb]'); P.innerHTML=b.dataset.bv==='d'?diffWords(it.text,it.x.better):esc(it.x.better); }); }); }
function aiGate(box,r){ if(r.quota){ box.innerHTML=`<div class="ai"><h3>AI tekshiruv</h3>${esc(r.msg)}${r.pro?'':`<div style="margin-top:12px"><button class="wbtn pri" id="aPro">Pro'ni ko'rish</button></div>`}</div>`; const b=$(box,'#aPro'); if(b) b.onclick=()=>{ if(window.__wdOpenPro) window.__wdOpenPro(); }; return true; } if(r.status===401||r.signed===false){ box.innerHTML=`<div class="ai">AI tekshiruv uchun WordDrop hisobingizga kiring.</div>`; return true; }
  if(r.status===403||r.pro===false){ box.innerHTML=`<div class="ai"><h3>AI tekshiruv — WordDrop Pro'da</h3>Avtomatik tekshiruv, namuna va o'zini baholash bepul. AI imtihonchi rasmiy 0–5 ball, 4 mezon, xatdagi savollar qamrovi, tuzatishlar va matningizning yaxshilangan versiyasini beradi.<div style="margin-top:12px"><button class="wbtn pri" id="aPro">Pro'ni ko'rish</button></div></div>`;
    const b=$(box,'#aPro'); if(b) b.onclick=()=>{ if(window.__wdOpenPro) window.__wdOpenPro(); }; return true; } return false; }
const hsh=s=>{ let h=5381; for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return String(h>>>0); };
function aiCached(w){ const w2=getWork(w.wid,w.sid,w.t); return w2.aiC&&w2.aiC.h===hsh(w2.cur||'')?w2.aiC.x:null; }
function aiStore(w,x){ const w2=getWork(w.wid,w.sid,w.t); w2.aiC={h:hsh(w2.cur||''),x}; putWork(w2); }
const aiFoot=x=>x&&x.left!=null?`<p class="src">AI baholash rasmiy namunadagi mezonlarga moslangan, lekin taxminiy. Bugun yana ${x.left} ta AI tekshiruv mumkin.</p>`:'';
async function autoAI(box,w,s,t){ const c=aiCached(w); if(c){ box.innerHTML=aiCard(c,t,w.cur||'')+aiFoot(c); bindAi(box,[{t,text:w.cur||'',x:c}]); return; }
  const r=await aiCheck(box,s,{[t]:getWork(w.wid,w.sid,t).cur||''},getWork(w.wid,w.sid,t),true); if(r&&r[0]) aiStore(w,r[0].x); }
/* ans: {t: text}; w: work (reja uchun). Natija: [{t,x}] */
async function aiCheck(box,s,ans,w,quiet){
  const has=Object.entries(ans).filter(([,v])=>words(v)>=10);
  if(!has.length){ if(!quiet) toast("Avval kamida bir necha gap yozing."); return null; }
  box.innerHTML=`<div class="ai"><span class="spin"></span> AI imtihonchi o'qiyapti… (20–60 soniya)</div>`; if(!quiet) box.scrollIntoView({block:'nearest',behavior:'smooth'});
  const out=[];
  for(const [t,text] of has){ const r=await aiOne(s,t,text,w);
    if(r&&r.__error){ if(aiGate(box,r)) return null; box.innerHTML=`<div class="ai">Tekshirib bo'lmadi: ${esc(r.msg)}. Keyinroq qayta urinib ko'ring.</div>`+(out.length?'':''); if(!out.length) return null; break; }
    out.push({t,text,x:r}); }
  box.innerHTML=out.map(o=>aiCard(o.x,o.t,o.text)).join('')+aiFoot(out[out.length-1]&&out[out.length-1].x);
  bindAi(box,out); xp(5); return out; }

/* =====================================================================
   TIL MASHG'ULOTI: predloglar · iboralar · mavzu birikmalari (oraliq takrorlash)
   ---------------------------------------------------------------------
   Har element «quti»da: 0 yangi → 1 tanish → 2 (1 kun) → 3 (3 kun) → 4 (7 kun) → 5 (16 kun) → 6 (40 kun).
   Mashq turi qutiga qarab qiyinlashadi: o'rganish kartasi → tanlash → o'zi yozish → xatoni tuzatish.
   Yozuvdagi predlog xatolari (analyze → A.pi) «xatolarimdan» navbatiga tushadi va birinchi o'rganiladi.
   ===================================================================== */
const DAY=864e5, BOXD=[0,0,1,3,7,16,40], NEW_PER=8, SES_MAX=20;
const TRK={prep:{t:'Predloglar',sub:"Writing'dagi eng ko'p xato manbai"},gram:{t:'Artikl va grammatika',sub:"a/an/the, fe'l shakllari, zamonlar"},lex:{t:"Iboralar va lug'at",sub:"Xat iboralari va 16 mavzu birikmalari"}};
const TRS=['prep','gram','lex'], SENT=tr=>tr==='prep'||tr==='gram';
function L(){ return S.L||{prep:[],gram:[],phr:[],col:[],units:[],gunits:[]}; }
const keyOf=(k,x)=>(k==='prep'?'P:':x.en?'C:':'L:')+x.id;
function itemsOf(tr){ const D=L(); if(tr==='gram') return D.gram.map(x=>({k:'G:'+x.id,tr,x,u:x.u})); return tr==='prep'?D.prep.map(x=>({k:'P:'+x.id,tr,x,u:x.u})):D.phr.map(x=>({k:'L:'+x.id,tr,x,u:'g'+x.g})).concat(D.col.map(x=>({k:'C:'+x.id,tr,x,u:x.g}))); }
function srs(){ const d=store(); return d.srs||{}; }
function boxOf(k){ const r=srs()[k]; return r?r[0]:0; }
function dueList(tr){ const S2=srs(), now=Date.now(); return itemsOf(tr).filter(i=>S2[i.k]&&S2[i.k][0]>0&&S2[i.k][1]<=now).sort((a,b)=>S2[a.k][1]-S2[b.k][1]); }
function errList(){ const d=store(), E=d.perr||{}, S2=d.srs||{}; return Object.entries(E).filter(([k])=>!(S2[k]&&S2[k][0]>=4)).sort((a,b)=>b[1].n-a[1].n||b[1].t-a[1].t).map(([k,v])=>({k,n:v.n})); }
const today=()=>new Date(Date.now()+5*3600e3).toISOString().slice(0,10);
function newToday(tr){ const d=store(); return d.srsDay&&d.srsDay.d===today()&&d.srsDay.n&&typeof d.srsDay.n==='object'?(d.srsDay.n[tr]||0):0; }
function trStats(tr){ const I2=itemsOf(tr), S2=srs(); let seen=0, strong=0; I2.forEach(i=>{ const b=S2[i.k]?S2[i.k][0]:0; if(b>=1) seen++; if(b>=4) strong++; }); return {n:I2.length,seen,strong,due:dueList(tr).length,err:tr==='prep'?errList().length:0}; }
function grade(k,ok,isNew){ const d=store(); d.srs=d.srs||{}; const r=d.srs[k]||[0,0,0]; const now=Date.now();
  if(ok){ const b=Math.min(6,(r[0]||0)+(isNew?2:1)); d.srs[k]=[b,now+BOXD[b]*DAY-36e5,r[2]||0]; }
  else d.srs[k]=[1,now+6e5,(r[2]||0)+1];
  if(isNew){ const t=today(), tr=k.startsWith('P:')?'prep':k.startsWith('G:')?'gram':'lex'; if(!(d.srsDay&&d.srsDay.d===t&&typeof d.srsDay.n==='object')) d.srsDay={d:t,n:{}}; d.srsDay.n[tr]=(d.srsDay.n[tr]||0)+1; }
  save(d); }
function noteErrors(ids){ if(!ids||!ids.length) return; const d=store(); d.perr=d.perr||{}; ids.forEach(id=>{ const k='P:'+id, e=d.perr[k]||{n:0,t:0}; e.n++; e.t=Date.now(); d.perr[k]=e;
  if(d.srs&&d.srs[k]&&d.srs[k][0]>=2){ d.srs[k]=[1,Date.now(),(d.srs[k][2]||0)+1]; } }); save(d); }
function buildSession(tr,o){ o=o||{}; const S2=srs(), all=itemsOf(tr).filter(i=>!o.unit||i.u===o.unit), byK=Object.fromEntries(all.map(i=>[i.k,i]));
  let q=[]; const push=i=>{ if(i&&!q.find(z=>z.k===i.k)) q.push(i); };
  if(tr==='prep'&&!o.unit) errList().forEach(e=>push(byK[e.k]));
  if(o.errOnly) return q.slice(0,SES_MAX);
  const due=all.filter(i=>S2[i.k]&&S2[i.k][0]>0&&S2[i.k][1]<=Date.now()).sort((a,b)=>S2[a.k][1]-S2[b.k][1]); due.forEach(push);
  const lim=o.unit?12:Math.max(0,NEW_PER-newToday(tr))+(q.length?0:4);
  let added=0; for(const i of all){ if(q.length>=SES_MAX||added>=lim) break; if(!S2[i.k]){ push(i); added++; } }
  if(!q.length&&o.unit) all.slice().sort(()=>Math.random()-.5).slice(0,10).forEach(push);
  return q.slice(0,SES_MAX); }

/* ---------- ko'rinish yordamchilari ---------- */
const ZERO='—';
const shownP=p=>p===''?ZERO:p;
function prepFilled(x){ return esc(x.s).replace('___',x.p===''?`<span class="tr-z">—</span>`:`<b class="tr-a">${esc(x.p)}</b>`); }
function gapHTML(s,inner){ return esc(s).replace(/\[[^\]]+\]|___/,`<span class="tr-gap">${inner}</span>`); }
function lexKey(x){ return x.k; }
function lexFilled(x){ return esc(x.s).replace(/\[([^\]]+)\]/,'<b class="tr-a">$1</b>'); }
function lev(a,b){ a=a.toLowerCase(); b=b.toLowerCase(); const m=a.length,n=b.length, d=Array.from({length:m+1},(_,i)=>[i]); for(let j=1;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[m][n]; }

/* ---------- mashg'ulot markazi ---------- */
function trainer(tr,back){ back=back||home; const D=L(), st=trStats(tr);
  const nDue=st.due, nNew=Math.max(0,Math.min(NEW_PER-newToday(tr),st.n-st.seen)), nErr=st.err;
  const units=tr==='prep'?D.units.map(u=>({id:u.id,t:u.t,sub:u.sub})):tr==='gram'?D.gunits.map(u=>({id:u.id,t:u.t,sub:u.sub})):[{id:'g1.1',t:"Task 1.1 iboralari",sub:"Do'stga xat"},{id:'g1.2',t:"Task 1.2 iboralari",sub:'Rasmiy xat'},{id:'g2',t:"Part 2 iboralari",sub:'Forum posti'}].concat([...new Set(D.col.map(c=>c.g))].map(g=>({id:g,t:g,sub:"Mavzu birikmalari"})));
  const S2=srs(), I2=itemsOf(tr);
  const el=page(TRK[tr].t,`Writing · til mashg'uloti`,`
   <section class="tr-hero">
    <div class="tr-hl"><b>Bugungi mashg'ulot</b><span>${nErr?`${nErr} ta yozuvingizdagi xato · `:''}${nDue} ta takrorlash · ${nNew} ta yangi</span></div>
    <button class="wbtn pri" id="tGo" ${nDue+nNew+nErr?'':'disabled'}>${nDue+nNew+nErr?'Boshlash':'Bugun tugadi'}</button>
    <div class="tr-meter"><span><i style="width:${st.strong/st.n*100}%"></i><i class="s" style="width:${(st.seen-st.strong)/st.n*100}%"></i></span><small><b>${st.strong}</b> mustahkam · <b>${st.seen}</b> ko'rilgan · ${st.n} ta</small></div>
   </section>
   ${tr==='prep'&&nErr?`<h2 class="wh">Yozuvingizdagi predlog xatolari</h2><div class="lg">${errList().slice(0,6).map(e=>{ const x=I2.find(i=>i.k===e.k); return x?`<div class="tr-row"><span class="tr-s">${prepFilled(x.x)}</span><span class="ndot">×${e.n}</span></div>`:''; }).join('')}<button class="lr" id="tErr"><span class="tx"><b>Faqat shu xatolarni mashq qilish</b><small>${nErr} ta</small></span><span class="ch">${I.next}</span></button></div>`:''}
   <h2 class="wh">${tr!=='lex'?"Bo'limlar":'Guruhlar'}</h2>
   <div class="lg">${units.map(u=>{ const U=I2.filter(i=>i.u===u.id), sg=U.filter(i=>(S2[i.k]?S2[i.k][0]:0)>=4).length, sn=U.filter(i=>S2[i.k]).length;
     return `<button class="lr" data-u="${esc(u.id)}"><span class="tx"><b>${esc(u.t)}</b><small>${esc(u.sub)}</small><span class="tr-ub"><i style="width:${sg/U.length*100}%"></i><i class="s" style="width:${(sn-sg)/U.length*100}%"></i></span></span><span class="r">${sn}/${U.length}</span><span class="ch">${I.next}</span></button>`; }).join('')}</div>
   <p class="hint">Har element o'z vaqtida qaytib keladi: 1, 3, 7, 16 va 40 kundan keyin. Xato qilsangiz — ertaga yana.</p>`,back);
  $(el,'#tGo').onclick=()=>session(tr,buildSession(tr),()=>trainer(tr,back));
  const te=$(el,'#tErr'); if(te) te.onclick=()=>session(tr,buildSession(tr,{errOnly:1}),()=>trainer(tr,back));
  $$(el,'[data-u]').forEach(b=>b.onclick=()=>trUnit(tr,b.dataset.u,()=>trainer(tr,back))); }
function trUnit(tr,uid,back){ const D=L(), S2=srs(), U=itemsOf(tr).filter(i=>i.u===uid);
  const meta=tr==='prep'?D.units.find(u=>u.id===uid):tr==='gram'?D.gunits.find(u=>u.id===uid):null, title=meta?meta.t:uid.startsWith('g')?`${TN[uid.slice(1)]} iboralari`:uid;
  const dot=k=>{ const b=S2[k]?S2[k][0]:0; return `<span class="tr-dot b${b>=4?'s':b>=1?'m':'0'}" title="${b}"></span>`; };
  const el=page(title,TRK[tr].t,`
   ${meta?`<div class="tr-rule">${meta.rule.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`:''}
   <button class="wbtn pri wfull" id="uGo" style="margin:4px 0 6px">Shu ${tr!=='lex'?"bo'limni":'guruhni'} mashq qilish</button>
   <div class="lg" style="margin-top:12px">${U.map(i=>SENT(tr)?`<div class="tr-row">${dot(i.k)}<span class="tr-s">${prepFilled(i.x)}<small>${esc(i.x.uz)}</small></span></div>`:`<div class="tr-row">${dot(i.k)}<span class="tr-s">${i.x.en?`<b>${esc(i.x.en)}</b> — ${esc(i.x.uz)}<small>${lexFilled(i.x)}</small>`:`${lexFilled(i.x)}<small>${esc(i.x.uz)}</small>`}</span></div>`).join('')}</div>
   <p class="hint"><span class="tr-dot bs"></span> mustahkam · <span class="tr-dot bm"></span> o'rganilmoqda · <span class="tr-dot b0"></span> yangi</p>`,back);
  $(el,'#uGo').onclick=()=>session(tr,buildSession(tr,{unit:uid}),()=>trUnit(tr,uid,back)); }

/* ---------- mashg'ulot jarayoni ---------- */
function session(tr,Q,back){ if(!Q.length){ toast("Hozircha mashq qiladigan element yo'q."); return back(); }
  const plan=Q.map(i=>({i,isNew:!srs()[i.k],step:0})); let pos=0, ok=0, tot=0; const wrong=[], up=new Set();
  const el=page(TRK[tr].t,"Mashg'ulot",`<div class="dpr"><i></i></div><div id="sW"></div>`,()=>back()); const W=$(el,'#sW');
  const onKey=e=>{ if(e.key==='Enter'){ const n=$(W,'#sN'); if(n){ e.preventDefault(); n.click(); } else { const c=$(W,'#sC'); if(c&&document.activeElement&&document.activeElement.id==='sIn'){ e.preventDefault(); c.click(); } } } };
  document.addEventListener('keydown',onKey); S.view={destroy(){ document.removeEventListener('keydown',onKey); }};
  const pr=()=>{ $(el,'.dpr i').style.width=Math.min(100,pos/plan.length*100)+'%'; };
  function next(){ pos++; one(); }
  function one(){ pr(); if(pos>=plan.length) return end(); const P=plan[pos], it=P.i, x=it.x, b=boxOf(it.k);
    let mode = P.isNew&&P.step===0?'learn': P.step===1?'type' : b<=1?'choose' : (SENT(tr)&&b>=3&&x.w.length&&Math.random()<.4)?'fix':'type';
    if(P.isNew&&P.step===1) mode='choose2type';
    render(P,mode); }
  function done(P,isOk,mode){ tot++; if(isOk) ok++;
    if(P.isNew&&P.step===0){ P.step=1; if(isOk) plan.push(P); else { grade(P.i.k,false,true); plan.push({...P,isNew:false,step:9}); wrong.push(P.i); } return; }
    if(P.isNew&&P.step===1){ grade(P.i.k,isOk,true); if(isOk) up.add(P.i.k); else wrong.push(P.i); return; }
    if(P.step===9){ return; }
    grade(P.i.k,isOk,false); if(isOk) up.add(P.i.k); else { wrong.push(P.i); plan.push({...P,step:9}); } }
  function head(P,lab){ return `<div class="tr-k"><span>${esc(lab)}</span><span>${pos+1} / ${plan.length}</span></div>`; }
  function render(P,mode){ const it=P.i, x=it.x, isP=SENT(tr), zl=tr==='prep'?'Predlog kerak emas':'Hech narsa kerak emas', canZ=tr==='prep'||x.p===''||(x.w||[]).includes('')||['aan','the','zero'].includes(x.u);
    if(mode==='learn'){
      W.innerHTML=`<div class="tr-card">${head(P,'Yangi')}${isP?`<div class="tr-big">${prepFilled(x)}</div><div class="tr-uz">${esc(x.uz)}</div>${x.w.length?`<div class="tr-no">${x.w.filter(w=>w!=='').slice(0,2).map(w=>`<span><s>${esc(x.s.replace('___',w))}</s></span>`).join('')}${x.p!==''&&x.w.includes('')?`<span><s>${esc(x.s.replace(' ___',''))}</s></span>`:''}</div>`:''}`
        :`<div class="tr-big">${x.en?`<b>${esc(x.en)}</b>`:lexFilled(x)}</div><div class="tr-uz">${esc(x.uz)}</div>${x.en?`<div class="tr-ex">${lexFilled(x)}</div>`:''}`}
        <button class="wbtn pri wfull" id="sN" style="margin-top:18px">Tushundim ${I.next}</button></div>`;
      $(W,'#sN').onclick=()=>{ P.step=0; render(P,'choose'); }; return; }
    if(mode==='choose'||mode==='choose2type'){
      if(mode==='choose2type') return render(P,'type');
      let opts, ans;
      if(isP){ ans=x.p; opts=shuffle([x.p,...x.w.slice(0,2)]); if(opts.length<3){ const pool=(tr==='prep'?['in','on','at','for','to','of','with','from','about']:itemsOf(tr).filter(i=>i.u===it.u).map(i=>i.x.p)).filter(z=>z!==x.p&&!opts.includes(z)); opts=shuffle(opts.concat([...new Set(pool)].slice(0,3-opts.length))); } }
      else { ans=x.k; const pool=itemsOf('lex').filter(i=>i.k!==it.k&&i.u===it.u).map(i=>i.x.k).filter(k=>k.toLowerCase()!==ans.toLowerCase()); opts=shuffle([ans,...shuffle(pool).slice(0,2)]); }
      W.innerHTML=`<div class="tr-card">${head(P,P.isNew?'Yangi · tanlang':'Tanlang')}<div class="tr-q">${gapHTML(isP?x.s:x.s,'&nbsp;')}</div>${!isP&&x.en?`<div class="tr-uz2">${esc(x.uz)}</div>`:''}
        <div class="tr-opts">${opts.map(o=>`<button class="tr-o" data-v="${esc(o)}">${esc(shownP(o))}</button>`).join('')}</div><div id="sF"></div></div>`;
      $$(W,'.tr-o').forEach(btn=>btn.onclick=()=>{ const v=btn.dataset.v, good=v.toLowerCase()===ans.toLowerCase()||(isP&&(x.alt||[]).includes(v));
        $$(W,'.tr-o').forEach(y=>{ y.disabled=true; if(y.dataset.v.toLowerCase()===ans.toLowerCase()) y.classList.add('right'); }); if(!good) btn.classList.add('wrong');
        $(W,'.tr-gap').innerHTML=esc(shownP(ans)); $(W,'.tr-gap').classList.add(good?'ok':'bad');
        feedback(P,good,mode); }); return; }
    // type / fix
    const fix=mode==='fix', wr=fix?x.w[0]:null;
    const iw=`style="width:${Math.max(5.5,(x.p||x.k||'').length+1.5)}ch"`;
    const sent=isP?(fix?esc(x.s).replace('___',`<span class="tr-wr">${esc(wr===''?'∅':wr)}</span>`):gapHTML(x.s,`<input id="sIn" class="tr-in" ${iw} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="javob">`)):gapHTML(x.s,`<input id="sIn" class="tr-in w" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="javob">`);
    const hint=!isP?`<div class="tr-uz2">${esc(x.uz)}${x.en?` · <b>${esc(x.en.replace(new RegExp(x.k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),x.k[0]+'…'))}</b>`:''}</div><div class="tr-hint">${esc(x.k[0])}${'·'.repeat(Math.max(0,x.k.length-1))} <small>${x.k.length} harf</small></div>`:'';
    W.innerHTML=`<div class="tr-card">${head(P,fix?'Xatoni tuzating':'Yozing')}${fix?`<p class="tr-lab">${tr==='prep'?"Gapdagi predlog xato.":"Belgilangan qism xato."} To'g'risini yozing:</p>`:''}<div class="tr-q">${sent}</div>${fix?`<div class="tr-fixin"><input id="sIn" class="tr-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="to'g'ri variant"></div>`:''}${hint}
      <div class="tr-act">${isP&&canZ?`<button class="wbtn" id="sZ">${zl}</button>`:''}<button class="wbtn" id="sI">Bilmayman</button><button class="wbtn pri" id="sC">Tekshirish</button></div><div id="sF"></div></div>`;
    const inp=$(W,'#sIn'); setTimeout(()=>{ try{ inp.focus({preventScroll:true}); }catch(e){ inp.focus(); } },60);
    const ans=isP?x.p:x.k;
    const check=(v)=>{ v=v.trim().replace(/\s+/g,' '); let good, near=false;
      if(isP){ const z=['','-','—','–','0','x','no'].includes(v.toLowerCase()); good=x.p===''?z:v.toLowerCase()===x.p.toLowerCase()||(x.alt||[]).map(a=>a.toLowerCase()).includes(v.toLowerCase()); }
      else { good=v.toLowerCase()===ans.toLowerCase(); if(!good&&ans.length>=6&&lev(v,ans)===1){ good=true; near=true; } }
      $$(W,'#sZ,#sI,#sC').forEach(b=>b.disabled=true); inp.disabled=true;
      const g=$(W,'.tr-gap'); if(g){ g.innerHTML=good?`<b class="ok">${esc(near?ans:(isP?shownP(x.p):v))}</b>`:`${v?`<s>${esc(v)}</s> `:''}<b class="ok">${esc(shownP(ans))}</b>`; g.classList.add(good?'ok':'bad'); }
      if(fix){ const q=$(W,'.tr-wr'); q.outerHTML=good?`<b class="tr-a">${esc(shownP(x.p))}</b>`:`<s class="tr-wr">${esc(wr===''?'∅':wr)}</s> <b class="tr-a">${esc(shownP(x.p))}</b>`; }
      feedback(P,good,mode,near?`Imlo: to'g'risi «${ans}».`:''); };
    $(W,'#sC').onclick=()=>{ if(!inp.value.trim()&&!(isP&&x.p==='')){ inp.focus(); return; } check(inp.value); };
    const z=$(W,'#sZ'); if(z) z.onclick=()=>check('—');
    $(W,'#sI').onclick=()=>check(''); }
  function feedback(P,good,mode,extra){ const x=P.i.x, isP=tr==='prep';
    done(P,good,mode);
    $(W,'#sF').innerHTML=`<div class="tr-fb ${good?'ok':'bad'}"><b>${good?"To'g'ri":"Esda tuting"}</b>${isP?esc(x.uz):`${x.en?`<b>${esc(x.en)}</b> — `:''}${esc(x.uz)}`}${extra?`<div>${esc(extra)}</div>`:''}</div><button class="wbtn pri wfull" id="sN" style="margin-top:14px">Davom etish ${I.next}</button>`;
    $(W,'#sN').onclick=next; setTimeout(()=>{ const n=$(W,'#sN'); if(n) try{ n.focus({preventScroll:true}); }catch(e){} },30); }
  function end(){ pr(); kill(); const pct=tot?Math.round(ok/tot*100):0; xp(Math.round(ok/2)); const W2=[...new Map(wrong.map(i=>[i.k,i])).values()];
    W.innerHTML=`<div class="tr-end"><b>${pct}%</b><span>${ok} / ${tot} to'g'ri · ${up.size} ta element keyingi bosqichga o'tdi</span></div>
      ${W2.length?`<h2 class="wh">Qayta ko'rish kerak</h2><div class="lg">${W2.map(i=>`<div class="tr-row"><span class="tr-s">${SENT(tr)?prepFilled(i.x):lexFilled(i.x)}<small>${esc(i.x.uz)}</small></span></div>`).join('')}</div><p class="hint">Bular ertaga yana chiqadi.</p>`:`<p class="hint" style="text-align:center">Xatosiz. Keyingi takrorlash — o'z vaqtida.</p>`}
      <div class="bar2"><button class="wbtn" id="sB">Orqaga</button><button class="wbtn pri" id="sA">Yana mashq</button></div>`;
    $(W,'#sB').onclick=()=>back(); $(W,'#sA').onclick=()=>{ const q=buildSession(tr); if(q.length) session(tr,q,back); else { toast("Bugungi elementlar tugadi — ertaga yangilari."); back(); } }; }
  one();
}

/* =====================================================================
   FORMAT · BAHOLASH
   ===================================================================== */
function format(back){ const el=page('Imtihon formati','Writing',`
   <section class="mp">
    <div class="mp-h"><b>Imtihon varag'i</b><span>60 daqiqa · 3 topshiriq</span></div>
    <div class="mp-part"><div class="mp-src"><span class="ic">${I.mail}</span><span><b>Part 1 · bitta kiruvchi xat</b><small>Tashkilot yoki menejerdan; ichida 2–3 ta savol bor</small></span></div>
     <div class="mp-br">
      <button class="mp-t" data-t="1.1"><span class="mp-n">1.1</span><span class="mp-x"><b>Do'stga xat</b><small>Norasmiy · his-tuyg'u va taklif</small></span><span class="mp-m"><b>~50 so'z</b>${TM['1.1']} daq</span></button>
      <button class="mp-t" data-t="1.2"><span class="mp-n">1.2</span><span class="mp-x"><b>Xat egasiga javob</b><small>Rasmiy · har bir savolga javob</small></span><span class="mp-m"><b>120–150</b>${TM['1.2']} daq</span></button>
     </div></div>
    <div class="mp-part"><div class="mp-src"><span class="ic">${I.chat}</span><span><b>Part 2 · onlayn munozara savoli</b><small>Umumiy mavzu: ta'lim, ish, shahar, texnologiya</small></span></div>
     <div class="mp-br"><button class="mp-t" data-t="2"><span class="mp-n">2</span><span class="mp-x"><b>Forum posti</b><small>Aniq pozitsiya · sabab va misollar</small></span><span class="mp-m"><b>180–200</b>${TM['2']} daq</span></button></div></div>
    <div class="mp-f">Har topshiriq 0–5 ball. Vaqt taqsimoti — tavsiya.</div>
   </section>
   <p class="wp" style="margin-top:14px">1.1 va 1.2 bitta xatga yoziladi, lekin uslubi butunlay boshqa: do'stga — jonli, xat egasiga — rasmiy. Part 2 alohida mavzuda bo'lib, eng ko'p so'z va vaqt talab qiladi.</p>
   <p class="wp">Part 2 savoli ikki shaklda uchraydi: bitta to'g'ridan-to'g'ri savol yoki «Some people think…, while others… Discuss both views». Ikkinchisida har ikki tomonga alohida paragraf yoziladi, o'z fikringiz ham aniq aytiladi.</p>
   <p class="src">Manba: ${esc(S.D.src)}.</p>`,back); $$(el,'.mp-t').forEach(b=>b.onclick=()=>hub(b.dataset.t)); }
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
const DN={clinic:"Xatolar klinikasi",reg:"Rasmiy yoki norasmiy?",regx:"Rasmiylashtiring",stance:"Pozitsiya aniqmi?",link:"Bog'lovchilar",upg:"Darajani ko'tarish"};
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
    let q,opts,a,uz,lab;
    if(kind==='regx'){ q=it[0]; opts=it[1]; a=0; uz=it[2]; lab="Rasmiy xatga mos variantni tanlang"; }
    if(kind==='upg'){ q=it[0]; opts=it[1]; a=0; uz=it[2]; lab="Eng yuqori darajadagi to'g'ri variantni tanlang"; }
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
   TO'LIQ MASHQ (60 daqiqa) — natijalar «Ishlarim»ga tushadi
   ===================================================================== */
function mockPick(){ const D=S.D, d=store(), mk=d.mock||{};
  const el=page("To'liq mashq",'Writing · 60 daqiqa',`<p class="wp" style="margin-bottom:12px">Topshiriqni tanlang. Taymer 60 daqiqadan boshlanadi; vaqt tugasa, javoblar avtomatik topshiriladi. Tavsiya: 1.1 — ${TM['1.1']}, 1.2 — ${TM['1.2']}, Part 2 — ${TM['2']} daqiqa.</p>
   <div class="lg">${D.sets.map((s,i)=>{ const m=mk[s.id]; return `<button class="lr" data-s="${s.id}"><span class="n">${i+1}</span><span class="tx"><b>${esc(s.t)}</b><small>Part 2: ${esc(s.t2.q)}</small></span>${m&&m.res!=null?`<span class="r ok">${m.res}/15</span>`:m&&m.left!=null&&m.left>0?`<span class="r">${mmss(m.left)}</span>`:''}<span class="ch">${I.next}</span></button>`; }).join('')}</div>`,home);
  $$(el,'[data-s]').forEach(b=>b.onclick=()=>mock(b.dataset.s)); }
function mock(sid){ const s=setOf(sid), d=store(); d.mock=d.mock||{};
  let M=d.mock[sid]; if(!M||M.res!=null||!M.a||M.left<=0) M=d.mock[sid]={a:{'1.1':'','1.2':'','2':''},left:3600,cur:0};
  let ci=Math.min(2,M.cur||0), left=M.left, last=Date.now(), finished=false;
  const el=page(s.t,"To'liq mashq",`<div class="stg" id="mT"></div><div id="mB"></div><div id="mF"></div>`,()=>{ persist(); mockPick(); },`<span class="wrz-tr" id="mClk">${I.clock}<span>${mmss(left)}</span></span>`);
  const persist=()=>{ const d2=store(); d2.mock=d2.mock||{}; d2.mock[sid]={a:M.a,left:Math.max(0,Math.round(left)),cur:ci,at:Date.now()}; save(d2); };
  const bar=()=>{ $(el,'#mT').innerHTML=TS.map((t,j)=>`<button class="${j<ci?'done':''} ${j===ci?'on':''}" tabindex="-1" style="cursor:default"><i></i>${TN[t]}</button>`).join(''); };
  const body=()=>{ const B=$(el,'#mB'), t=TS[ci];
    B.innerHTML=`<div class="sth">${TN[t]} · ${TD[t]}</div><p class="stp">${t==='1.1'?`Avval do'stingizga qisqa xat. Tavsiya: ~${TM[t]} daqiqa.`:t==='1.2'?`Endi xat egasiga rasmiy javob. Tavsiya: ~${TM[t]} daqiqa.`:`Oxirgi topshiriq — forum posti. Tavsiya: ~${TM[t]} daqiqa.`}</p>
     ${t==='2'?forumCard(s):inmail(s,{ins:esc(t==='1.1'?s.t11:s.t12)})}
     <div class="paper ed" style="margin-top:14px"><div class="pp-h"><span><b>${TN[t]}</b> · javob varag'i</span><span class="n" id="mN2">0 so'z</span></div><textarea class="ta" id="mTa" spellcheck="false" placeholder="${t==='2'?'In my view, …':t==='1.1'?'Hi …,':'Dear …,'}">${esc(M.a[t])}</textarea></div>
     <div class="meter"><span class="bar"><i></i></span><span><b id="mN">${words(M.a[t])}</b> / ${t==='1.1'?'~50':TW[t][0]+'–'+TW[t][1]}</span></div>`;
    $(el,'#mF').innerHTML=`<button class="wbtn pri wfull" style="margin-top:16px" id="mGo">${ci<2?`Tugatdim — ${TN[TS[ci+1]]} ga o'tish`:'Topshirish'} ${I.next}</button>${ci<2?`<p class="hint" style="text-align:center">Keyingi topshiriqqa o'tgach, bu javobga qaytib bo'lmaydi.</p>`:''}`;
    const ta=$(B,'#mTa'), cap=TW[t][1]*1.3; noPaste(ta); const grow=()=>{ ta.style.height='auto'; ta.style.height=Math.max(288,Math.ceil(ta.scrollHeight/32)*32)+'px'; };
    const u=()=>{ const n=words(ta.value); $(B,'#mN').textContent=n; const n2=$(B,'#mN2'); n2.textContent=n+" so'z"; const st=n>TW[t][1]*1.1?'over':n>=TW[t][0]*.9?'ok':''; n2.className='n '+st; const i=$(B,'.meter i'); i.style.width=Math.min(100,n/cap*100)+'%'; i.className=st; };
    ta.addEventListener('input',()=>{ M.a[t]=ta.value; grow(); u(); }); grow(); u();
    $(el,'#mGo').onclick=()=>{ const n=words(M.a[t]);
      if(n<TW[t][0]*.6&&!confirm(n?`${TN[t]} da atigi ${n} so'z. Baribir keyingisiga o'tasizmi?`:`${TN[t]} yozilmagan. Baribir o'tasizmi?`)) return;
      if(ci<2){ ci++; persist(); bar(); body(); $(el,'.wrz-sc').scrollTop=0; } else done(); }; };
  bar(); body();
  const tick=setInterval(()=>{ const now=Date.now(); left-=(now-last)/1000; last=now; const c=$(el,'#mClk'); if(c){ c.querySelector('span').textContent=mmss(Math.max(0,left)); c.classList.toggle('low',left<300); }
    if(Math.round(left)%10===0) persist(); if(left<=0&&!finished){ toast("Vaqt tugadi — javoblar topshirildi."); done(); } },1000);
  S.view={destroy(){ clearInterval(tick); if(!finished) persist(); }};
  function done(){ finished=true; clearInterval(tick); const used=3600-Math.max(0,left); mockResult(s,M.a,used); }
}
function mockResult(s,a,used){ const st=store(); st.mock=st.mock||{}; st.mock[s.id]={a,left:0,res:null,at:Date.now()}; save(st);
  const marks={}, An={}; TS.forEach(t=>An[t]=analyze(t,a[t]||'',s));
  const el=page('Natija',`To'liq mashq · ${s.t}`,`
   <div class="sum">${TS.map(t=>`<div><b>${words(a[t])}</b><small>${TN[t]} · so'z</small></div>`).join('')}</div>
   <p class="wp" style="margin-top:12px">Sarflangan vaqt: <b>${mmss(used)}</b>. Har topshiriqni ko'rib chiqing, namunaga solishtiring va baholang — ishlar «Ishlarim»ga saqlanadi.</p>
   ${TS.map(t=>{ const A=An[t], bad=A.R.filter(x=>!x[0]);
     return `<h2 class="wh">${TN[t]} · ${TD[t]}</h2><div class="eye" style="margin-top:0">${a[t]&&words(a[t])?(bad.length?bad.slice(0,5).map(([,m])=>`<div class="ck no"><span class="s">${I.warn}</span><span>${m}</span></div>`).join(''):`<div class="ck ok"><span class="s">${I.ok}</span><span>Avtomatik tekshiruvda muammo topilmadi.</span></div>`):`<div class="ck no"><span class="s">${I.warn}</span><span>Javob yozilmagan — 0 ball.</span></div>`}</div>
       ${prepHTML(A).replace('data-trp','data-trp2')}<div class="tools"><button data-sh="${t}">Namuna</button><button data-rt="${t}">Baholash</button></div><div id="mx${t.replace('.','')}"></div>`; }).join('')}
   <div class="sum" style="margin-top:22px"><div style="grid-column:1/-1"><b id="mTot">–/15</b><small>O'zingiz qo'ygan ballar yig'indisi</small></div></div>
   <h2 class="wh">AI imtihonchi</h2><div id="mOut"></div><div class="acts"><button class="wbtn" id="mAgain">Yangi mashq</button><button class="wbtn pri" id="mAI">AI qayta tekshirsin</button></div>`,mockPick);
  const keep=(t,v)=>{ if(!words(a[t])) return; if(!keep['_'+t]){ keep['_'+t]=1; noteErrors((An[t].pi||[]).map(p=>p.id)); } const wid='m:'+s.id+':'+t, w=getWork(wid,s.id,t); w.mock=1; w.cur=a[t]; w.stage=5;
    const last=w.vers[w.vers.length-1]; if(last&&last.txt===a[t]) last.self=v; else w.vers.push({txt:a[t],n:An[t].n,fl:An[t].fl,self:v,at:Date.now()}); putWork(w); };
  const tot=()=>{ const v=TS.map(t=>marks[t]); if(v.every(x=>x!=null)){ const sum=v.reduce((x,y)=>x+y,0); $(el,'#mTot').textContent=sum+'/15'; const d=store(); d.mock=d.mock||{}; d.mock[s.id]={a,left:0,res:sum,at:Date.now()}; save(d); } else $(el,'#mTot').textContent=`${v.filter(x=>x!=null).reduce((x,y)=>x+y,0)} / 15 · ${v.filter(x=>x==null).length} ta qoldi`; };
  $$(el,'[data-sh]').forEach(b=>b.onclick=()=>{ const t=b.dataset.sh, B=$(el,'#mx'+t.replace('.','')); B.innerHTML=`<div class="paper" style="margin-top:10px">${paperHTML(s.m[t])}</div>`; });
  $$(el,'[data-rt]').forEach(b=>b.onclick=()=>{ const t=b.dataset.rt, B=$(el,'#mx'+t.replace('.',''));
    B.innerHTML=`<div class="lg" style="margin-top:10px">${S.D.rubric.map(([v,n])=>`<button class="mk" data-v="${v}" aria-pressed="${marks[t]===v}"><span class="v">${v}</span><span><b>${esc(n)}</b></span></button>`).join('')}</div>`;
    $$(B,'.mk').forEach(x=>x.onclick=()=>{ marks[t]=+x.dataset.v; keep(t,marks[t]); $$(B,'.mk').forEach(y=>y.setAttribute('aria-pressed',y===x)); tot(); }); });
  $(el,'#mAgain').onclick=mockPick; $$(el,'[data-trp2]').forEach(b=>b.onclick=()=>{ TS.forEach(t=>noteErrors((An[t].pi||[]).map(p=>p.id))); trainer('prep',mockPick); });
  const runAI=async()=>{ const r=await aiCheck($(el,'#mOut'),s,a,null,true); if(r) r.forEach(o=>{ if(marks[o.t]==null){ marks[o.t]=o.x.mark; keep(o.t,o.x.mark); } }); tot(); };
  $(el,'#mAI').onclick=runAI; if(TS.some(t=>words(a[t])>=10)) runAI();
  xp(15); tot();
}

window.WDMLWr={open,close};
})();
