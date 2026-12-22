/* WordDrop · Multilevel Writing — «Writing pochtasi» (2026-12-22)
   Ikki dunyo: pochta yo'li (1.1, 1.2, Part 2) va tungi shahar (Muammo va yechim insholari).
   Mazmun mlpost.data.v1.js da, rasmlar mlpost.art.v1.js da. Har mashq yangi kombinatsiya oladi.
   Saqlash: localStorage wd_mlpost_v1 + hisob holatidagi mlPost maydoni (wd_state). */
(function(){
'use strict';
const HASH='#mlpost', LS='wd_mlpost_v1', DAYS=[1,3,7,21,60], SOLO=!!window.__WP_SOLO;
let R=null, D0=null, A=null, C=null; /* R: ildiz, D0: mazmun, A: rasmlar, C: joriy seans */
const $=s=>R.querySelector(s), $$=s=>[...R.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ');
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const pick=a=>a[Math.floor(Math.random()*a.length)], shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const cap=s=>s[0].toUpperCase()+s.slice(1), dot=s=>cap(s)+'.';

/* ================= SAQLASH ================= */
const blank=()=>({ph:{},rt:[],sx:{},done:{},st:{},trips:0,open:'1.1'});
let D=blank();
function merge(a,b){ const o=Object.assign(blank(),a||{}); if(!b) return o; o.ph=Object.assign({},o.ph); for(const k in b.ph||{}){ const x=o.ph[k],y=b.ph[k]; if(!x||y.d>x.d||(y.d===x.d&&y.b>x.b)) o.ph[k]=y; } for(const f of ['done','st']){ o[f]=Object.assign({},o[f]); for(const k in b[f]||{}) o[f][k]=Math.max(o[f][k]||0,b[f][k]); } o.trips=Math.max(o.trips||0,b.trips||0); return o; }
function load(){ let l=null,c=null; try{ l=JSON.parse(localStorage.getItem(LS)); }catch(e){} try{ c=typeof SAVED_STATE!=='undefined'?SAVED_STATE.mlPost:null; }catch(e){} D=merge(l,c); }
function save(){ try{ localStorage.setItem(LS,JSON.stringify(D)); }catch(e){} window.__wdMlPost={ph:D.ph,done:D.done,st:D.st,trips:D.trips}; try{ if(typeof saveState==='function') saveState(); }catch(e){} }
const today=()=>{ const d=new Date(); return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5); };
/* toza eslansa oraliq uzayadi (1, 3, 7, 21, 60 kun), xato yoki ishora bo'lsa ertaga qaytadi */
function grade(k,ok){ const p=D.ph[k]?Object.assign({},D.ph[k]):{b:-1,d:0}; if(ok&&p.d>today()) return; p.b=ok?Math.min(p.b+1,4):0; p.d=today()+DAYS[p.b]; D.ph[k]=p; save(); }
const phr=k=>{ const [m,s,i]=k.split(':'); return D0.P[m]&&D0.P[m][s]&&D0.P[m][s][i]; };
const dueKeys=()=>Object.keys(D.ph).filter(k=>phr(k)&&D.ph[k].d<=today());
const xp=n=>{ try{ if(typeof addXP==='function') addXP(n); }catch(e){} };

/* ================= KOMBINATSIYA ================= */
/* mavzu: oxirgi 9 tasi takrorlanmaydi */
function topic(ps){ const L=ps?D0.Q:D0.T, seen=D.rt.slice(-(ps?6:9)), a=L.filter(t=>!seen.includes(t.id)); const t=pick(a.length?a:L); D.rt=D.rt.concat(t.id).slice(-20); return t; }
/* ibora: avval muddati kelgan, keyin yangi, keyin eng zaif */
function phrase(m,s){ const L=D0.P[m][s].map((p,i)=>`${m}:${s}:${i}`), t=today(), w=k=>{ const x=D.ph[k]; return !x?1:x.d<=t?0:2+x.b; }; return shuf(L).sort((a,b)=>w(a)-w(b))[0]; }
/* tuzilma: eng kam ishlatilgani */
function struct(ps,used){ const L=ps?D0.XQ:D0.X; return shuf(L.filter(x=>!used.includes(x.id))).sort((a,b)=>(D.sx[a.id]||0)-(D.sx[b.id]||0))[0]; }
function sentence(ps,used,t){ const x=struct(ps,used); used.push(x.id); D.sx[x.id]=(D.sx[x.id]||0)+1; let tp=t; while(x.no&&x.no.includes(tp.id)) tp=topic(ps); const w=pick(tp.w), c=ps?pick(tp.c):0, e=ps?pick(tp.e):0;
 const m=Object.assign({},x.m); if(x.vb) m[nz(w[0])]=`${x.vb}: ${w[1]}`; return {src:x.s(tp,w,c,e).map(dot),w:dot(x.w(tp,w,c,e)),f:x.f,uz:x.uz,r:x.r,m}; }
const WHO={'1.1':['Jasur','Malika','Sardor','Nilufar','Kamron','Dilnoza'],'1.2':['Mrs Karimova','Mr Aliev','Ms Rahimova','Dr Yusupov','Sir or Madam']};
function letterOf(m){ const ps=m==='ps', t=topic(ps), k=[0,1,2].map(s=>phrase(m,s)), p=k.map(phr), w=pick(t.w), v=D0.vp(w); let l;
 if(m==='1.1'){ const n=pick(WHO[m]); l=[`Hi ${n},`,`{0} ${t.s}${p[0][4]} The trouble is that ${t.B}, so ${t.E}.`,`{1} ${v}${p[1][4]}`,`{2}${p[2][4]}`,"Take care,|Aziz"]; }
 else if(m==='1.2'){ const n=pick(WHO[m]); l=[`Dear ${n},`,`{0} ${t.s}${p[0][4]} Unfortunately, ${t.B}, and ${t.E}.`,`{1} ${v}${p[1][4]}`,`{2}${p[2][4]}`,(n==='Sir or Madam'?'Yours faithfully':'Yours sincerely')+",|Aziz Karimov"]; }
 else if(m==='2') l=[`{0} ${t.s}${p[0][4]}`,`I understand why some people like it: ${t.G}. However, I think they should ${v}.`,`{1} ${t.B}${p[1][4]}`,`{2}${p[2][4]}`];
 else l=[`{0} ${t.p}${p[0][4]}`,`{1} ${pick(t.c)}${p[1][4]} As a result, ${pick(t.e)}.`,`{2} ${v}${p[2][4]} If this happened, ${t.r}.`];
 return {t,k,p,l}; }

/* ================= OVOZ ================= */
let AC=null,on=true;
function hit(f,d,type,v,to){ if(!on) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(); o.type=type||'sine'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*(to||.6),t+d); g.gain.setValueAtTime(v||.16,t); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+d); }catch(e){} }
const tok=()=>hit(300+Math.random()*90,.12,'triangle',.3), bad=()=>hit(130,.22,'sawtooth',.06), thud=()=>hit(110,.25,'sine',.5), key=()=>hit(1500+Math.random()*500,.03,'square',.012), bell=()=>{ hit(1320,.5,'sine',.14,.98); setTimeout(()=>hit(1760,.6,'sine',.1,.98),90); }, win=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>hit(f,.45,'triangle',.15,.98),i*110)), hoot=()=>{ hit(392,.5,'triangle',.13,.98); hit(494,.5,'triangle',.1,.98); }, zap=()=>{ hit(880,.07,'square',.05,1.8); setTimeout(()=>hit(1500,.12,'sine',.08),60); };

/* ================= KO'RINISH ================= */
const CSS=`
.wpz{--red:#E5484D;--sun:#FFC83D;--ink:#17203F;--soft:#5A648A;--ln:#DDE2F0;--sf:#fff;--s2:#F3F5FB;--fx:#F8F9FE;--ok:#15803D;--no:#C2272D;--tx:var(--ac);position:fixed;inset:0;z-index:3750;background:#142C7C;color:var(--ink);font:500 16px/1.5 Inter,system-ui,sans-serif;overflow:hidden;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased}
body.dark .wpz{--ink:#F1F4FF;--soft:#A9B3D6;--ln:#333D66;--sf:#171E3E;--s2:#222B52;--fx:#1D2549;--ok:#5DDBA0;--no:#FF8A8F;--tx:#B9C9FF}
.wpz *{box-sizing:border-box;min-width:0;margin:0}
.wpz [hidden]{display:none!important}
.wpz button,.wpz input,.wpz textarea{font:inherit;color:inherit}
.wpz button{cursor:pointer;-webkit-tap-highlight-color:transparent}
.wpz :focus-visible{outline:3px solid var(--sun);outline-offset:2px}
.wpz .hm{position:relative;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--s2)}
.wpz .top{position:absolute;z-index:3;left:14px;top:calc(10px + env(safe-area-inset-top,0px))}
.wpz.solo .top{display:none}
.wpz .hero{overflow:hidden;height:clamp(170px,30vh,300px)}
.wpz .hero svg{display:block;width:100%;height:100%;overflow:visible}
.wpz .sh{position:relative;background:var(--s2);border-radius:26px 26px 0 0;margin-top:-26px;padding:20px 16px calc(28px + env(safe-area-inset-bottom,0px));max-width:680px;margin-left:auto;margin-right:auto}
.wpz .hd{padding:0 4px 14px}
.wpz .hd h1{font-size:27px;line-height:1.1;font-weight:800;letter-spacing:-.025em}
.wpz .hd p{font-size:15px;color:var(--soft);margin-top:5px}
.wpz .rv{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;border:0;border-radius:16px;padding:0 16px;background:var(--sun);color:#17203F!important;margin-bottom:10px;text-align:left}
.wpz .rv span{flex:1;font-size:14.5px}
.wpz .acc section{background:var(--sf);border-radius:18px;margin-bottom:8px;overflow:hidden}
.wpz .ah{display:flex;align-items:center;gap:13px;width:100%;min-height:68px;padding:10px 14px;border:0;background:transparent;text-align:left}
.wpz .mi{width:46px;height:46px;border-radius:14px;flex:none}
.wpz .tx{flex:1}
.wpz .tx b{display:block;font-size:16.5px;font-weight:700;line-height:1.25}
.wpz .tx small{display:block;font-size:13.5px;color:var(--soft);margin-top:1px}
.wpz .ch{color:var(--soft);display:grid;transition:transform .18s}
.wpz .op .ch{transform:rotate(90deg)}
.wpz .ab{padding:2px 14px 14px}
.wpz .ab .go{width:100%;height:52px;flex:none}
.wpz .ls{display:grid;margin-top:12px}
.wpz .ls button{display:flex;align-items:center;gap:12px;min-height:54px;border:0;border-top:1px solid var(--ln);background:transparent;text-align:left;padding:7px 2px}
.wpz .ls button:first-child{border-top:0}
.wpz .ls i{width:36px;height:36px;border-radius:11px;background:var(--s2);color:var(--tx);display:grid;place-items:center;flex:none}
.wpz .ls b{display:block;font-size:15px;font-weight:700;line-height:1.25}
.wpz .ls small{display:block;font-size:13.5px;color:var(--soft);line-height:1.35}
.wpz .alb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;color:var(--soft);padding-top:4px}
.wpz .alb div{position:relative}
.wpz .alb em{position:absolute;right:-2px;top:-6px;background:var(--red);color:#fff;font-style:normal;font-weight:700;font-size:12px;border-radius:9px;padding:1px 6px}
.wpz nav{position:absolute;top:0;left:0;right:0;z-index:6;display:flex;align-items:center;gap:12px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;max-width:760px;margin:0 auto}
.wpz .ib{width:44px;height:44px;border:0;border-radius:50%;background:rgba(10,16,50,.42);color:#fff!important;display:grid;place-items:center;flex:none}
.wpz .dots{flex:1;display:flex;gap:5px}
.wpz .dots i{flex:1;height:7px;border-radius:4px;background:rgba(255,255,255,.38)}
.wpz .dots i.ok{background:#fff}
.wpz .dots i.on{background:var(--sun)}
.wpz #stage{display:flex;flex-direction:column;flex:1;min-height:0}
.wpz .dock{flex:0 1 auto;max-height:76%;overflow-y:auto;background:var(--sf);border-radius:26px 26px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom,0px));position:relative;z-index:4;margin-top:-26px;box-shadow:0 -10px 30px rgba(10,14,50,.25)}
.wpz .dock>div{max-width:640px;margin:0 auto}
.wpz .ask{font-size:17px;font-weight:600;line-height:1.35}
.wpz .ask small{font-size:14px;font-weight:500;color:var(--soft)}
.wpz .tip{font-size:14.5px;line-height:1.4;color:var(--soft);min-height:21px;margin-top:4px}
.wpz .tip.bad{color:var(--no)}
.wpz .tip.good{color:var(--ok)}
.wpz .row{display:flex;gap:10px;margin-top:12px}
.wpz .row input{flex:1;height:54px;border:2px solid var(--ln);border-radius:16px;padding:0 16px;font:400 20px Kalam,cursive;color:var(--tx);background:var(--fx)}
.wpz .row input:focus{outline:0;border-color:var(--tx)}
.wpz .row input.bad{border-color:var(--red);color:var(--no);animation:wpshk .28s}
.wpz .go{flex:1;height:56px;border:0;border-radius:18px;background:var(--red);color:#fff!important;font-size:17px;font-weight:700;box-shadow:0 4px 0 #A92C31}
.wpz .go:active{transform:translateY(3px);box-shadow:0 1px 0 #A92C31}
.wpz .sec{height:54px;border:0;border-radius:16px;padding:0 16px;background:var(--s2);color:var(--tx)!important;font-weight:700;font-size:15px;flex:none}
.wpz .desk{flex:1;min-height:0;position:relative;display:grid;place-items:center;padding:calc(66px + env(safe-area-inset-top,0px)) 18px 44px;background:radial-gradient(90% 60% at 72% 8%,var(--d1),var(--d2));overflow:hidden}
.wpz .desk.nt{background:radial-gradient(90% 60% at 72% 8%,#35408F,#0D1338)}
.wpz .thing{position:absolute;pointer-events:none}
.wpz .pen{right:max(-34px,calc(50% - 440px));bottom:26px;width:150px;transform:rotate(8deg)}
.wpz .pc{left:max(-76px,calc(50% - 470px));top:58px;width:200px;height:140px;transform:rotate(-13deg);border:7px solid #fff;box-shadow:0 10px 24px rgba(10,14,50,.35)}
.wpz .paper{position:relative;width:min(100%,520px);max-height:100%;overflow-y:auto;background:#fff;color:#17203F;padding:32px 22px 20px;transform:rotate(-1.1deg);box-shadow:0 26px 44px -14px rgba(5,8,40,.65);font:500 clamp(15.5px,4.2vw,18.5px)/1.68 Literata,Georgia,serif;transition:transform .7s cubic-bezier(.5,0,.3,1),opacity .4s .45s;scrollbar-width:none}
.wpz .paper::before{content:'';position:absolute;inset:0 0 auto;height:10px;background:repeating-linear-gradient(115deg,#E5484D 0 16px,#fff 16px 26px,var(--ac) 26px 42px,#fff 42px 52px)}
.wpz .nt .paper::before{background:repeating-linear-gradient(115deg,#FFC83D 0 16px,#17203F 16px 32px)}
.wpz .paper h3{font-size:1em;line-height:1.35;font-weight:600;margin-bottom:9px}
.wpz .paper p+p{margin-top:9px}
.wpz .g{border-radius:4px}
.wpz .g i{font-style:normal;transition:opacity .5s,color .3s;transition-delay:calc(var(--d)*18ms)}
.wpz .g.out{border-bottom:2px dashed #AAB6DC}
.wpz .g.out i{opacity:0}
.wpz .g.out.on{background:#FFF1C4;border-bottom-color:var(--ac)}
.wpz .g.out i.w{opacity:1;color:var(--ac);transition:none;font-family:Kalam,cursive}
.wpz .g.full{border-bottom:0}
.wpz .g.full i{color:var(--ac);transition:none}
.wpz .blot{position:absolute;width:26px;height:26px;fill:var(--ac);opacity:.85;pointer-events:none;animation:wppop .2s}
.wpz .env{position:absolute;left:50%;top:54%;width:min(86vw,400px);transform:translate(-50%,190%);transition:transform .7s cubic-bezier(.3,1.2,.5,1)}
.wpz .done .env{transform:translate(-50%,-50%)}
.wpz .done .paper{transform:translateY(30px) scale(.45,.2);opacity:0}
.wpz .seal{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(2.4)}
.wpz .done .seal{opacity:1;transform:none;transition:transform .25s .95s cubic-bezier(.6,0,.9,.4),opacity .1s .95s}
.wpz .big{font:400 clamp(24px,7vw,34px)/1.3 Kalam,cursive;color:var(--ac);background:#fff;width:min(100%,520px);min-height:210px;padding:44px 24px 24px;position:relative;box-shadow:0 26px 44px -14px rgba(5,8,40,.65);transform:rotate(-1deg);display:grid;align-content:end}
.wpz .big::before{content:'';position:absolute;inset:0;border:10px solid;border-image:repeating-linear-gradient(115deg,#E5484D 0 14px,#fff 14px 22px,var(--ac) 22px 36px,#fff 36px 44px) 10}
.wpz .big .stp{position:absolute;right:20px;top:20px;width:70px}
.wpz .big span{border-bottom:2px dashed #AAB6DC;min-height:1.3em;overflow-wrap:anywhere}
.wpz .big.ce{align-content:center;text-align:center;font-size:52px}
.wpz .view{flex:1;min-height:0;position:relative;overflow:hidden}
.wpz .view svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wpz .pl{animation:wpdrop .42s cubic-bezier(.4,0,.6,1)}
.wpz .bkn{animation:wpfall .9s cubic-bezier(.5,0,1,.6) forwards}
.wpz .pl,.wpz .bkn{transform-box:fill-box;transform-origin:center}
.wpz .wn{fill:#36417F;transition:fill .35s}
.wpz .wn.l{fill:#FFD873}
.wpz .lm{transition:opacity .6s}
.wpz .bl.on .bb{fill:#FFE9A8;stroke:#FFC83D}
.wpz .bl.on .gw{opacity:.38}
.wpz .bl.sp .bb{fill:#E5484D}
.wpz .bl.sp .gw{opacity:.6;fill:#E5484D}
.wpz .src{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.wpz .src span{background:#FFE9B0;color:#17203F;border-radius:12px;padding:9px 12px;font:500 15px/1.35 Literata,Georgia,serif}
.wpz .src span+span{background:#FFD9E0}
.wpz .fr{margin-top:10px;font-size:15px;line-height:1.4;color:var(--soft)}
.wpz .fr b{color:var(--ink);font-weight:700}
.wpz .line{min-height:54px;margin-top:8px;font:600 clamp(17px,4.6vw,20px)/1.35 Literata,Georgia,serif;color:var(--tx)}
.wpz .line u{display:inline-block;width:46px;height:3px;background:var(--red);vertical-align:-3px;border-radius:2px}
.wpz .door{transform-box:fill-box;transform-origin:left center;transition:transform .5s}
.wpz .open .door{transform:scaleX(.14)}
.wpz .per{opacity:0;transition:opacity .3s .25s}
.wpz .open .per{opacity:1}
.wpz .open .win{fill:#FFE08A}
.wpz .card{margin-top:10px;min-height:74px;display:grid;place-items:center;text-align:center;background:#FFE9B0;color:#17203F;border-radius:16px;padding:12px 16px;font:600 18px/1.35 Literata,Georgia,serif}
.wpz .card.in{animation:wpin .25s}
.wpz .tri{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.wpz .tri button{height:56px;border:2px solid var(--ln);border-radius:16px;background:var(--fx);font-weight:700}
.wpz .tri button.ok{animation:wpok .5s}
.wpz .tri button.no,.wpz .opt button.no{border-color:var(--red);animation:wpshk .28s}
.wpz .opt{display:grid;gap:8px;margin-top:8px}
.wpz .opt button{min-height:52px;border:2px solid var(--ln);border-radius:14px;background:var(--fx);text-align:left;padding:9px 14px;font:500 15.5px/1.35 Literata,Georgia,serif}
.wpz .bx{margin-top:10px;max-height:190px;overflow-y:auto;background:var(--fx);border-radius:14px;padding:12px 14px;font:500 15.5px/1.5 Literata,Georgia,serif}
.wpz .bx p+p{margin-top:7px}
.wpz .bx small{display:block;font:500 13.5px/1.4 Inter,system-ui,sans-serif;color:var(--soft)}
.wpz .bx s{color:var(--no)}
.wpz .aib{width:100%;min-height:48px;margin-top:10px;border:2px solid var(--ln);border-radius:16px;background:transparent;font-weight:700;font-size:15px;color:var(--tx)!important}
.wpz textarea{width:100%;height:112px;resize:none;border:2px solid var(--ln);border-radius:16px;padding:12px 14px;font:500 17px/1.5 Literata,Georgia,serif;background:var(--fx);margin-top:10px;display:block}
.wpz textarea:focus{outline:0;border-color:var(--tx)}
.wpz .clock{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.wpz .clock b{font-size:20px;font-weight:800;font-variant-numeric:tabular-nums}
.wpz .end{display:flex;align-items:center;gap:18px}
.wpz .end .stp{width:92px;flex:none;animation:wpst .3s cubic-bezier(.6,0,.9,.4)}
.wpz .stp:not(.off){filter:drop-shadow(0 2px 3px rgba(20,30,90,.35))}
@media(max-height:620px){.wpz .paper{font-size:15px;line-height:1.6;padding-top:24px}.wpz .thing{display:none}.wpz .line{min-height:26px;margin-top:4px}.wpz .fr{margin-top:6px}.wpz .src span{padding:6px 10px;font-size:14px}.wpz textarea{height:84px}.wpz .big{min-height:130px;padding-top:30px}.wpz .big .stp{width:44px}.wpz .dock{padding-top:12px;padding-bottom:12px}.wpz .row{margin-top:8px}.wpz .card{min-height:56px}.wpz .opt button{min-height:44px;padding:7px 12px;font-size:14.5px}}
@media(prefers-reduced-motion:reduce){.wpz *{animation:none!important;transition:none!important}}
@keyframes wpshk{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes wppop{from{transform:scale(.2)}}
@keyframes wpin{from{transform:translateY(-12px);opacity:0}}
@keyframes wpok{30%{background:#FFD873;border-color:#FFC83D}}
@keyframes wpdrop{0%{transform:translateY(-110px) rotate(-14deg)}65%{transform:translateY(5px)}82%{transform:translateY(-4px)}}
@keyframes wpfall{0%{transform:translateY(-70px)}35%{transform:none}100%{transform:translateY(190px) rotate(120deg);opacity:0}}
@keyframes wpst{from{transform:scale(2.2) rotate(-16deg);opacity:0}}
`;
function css(){ if(document.getElementById('wpCss')) return; const s=document.createElement('style'); s.id='wpCss'; s.textContent=CSS; document.head.appendChild(s); const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Kalam:wght@400&family=Literata:wght@500;600&display=swap'; document.head.appendChild(l); }
const IC={back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',snd:'<path d="M4 9.500v5h4l5 4v-13l-5 4z"/><path class="sw" d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',ink:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>',brg:'<path d="M3 8v11M21 8v11M3 10q9 9 18 0M8 13.500V19M12 14.500V19M16 13.500V19"/>',house:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',train:'<path d="M5 17V6q0-2 2-2h10q2 0 2 2v11zM5 11h14M8 20l2-3M16 20l-2-3"/>',sort:'<path d="M4 6h7M4 12h11M4 18h16"/>',wire:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 11q.5.500.5 1.500h6q0-1 .5-1.500A6 6 0 0 0 12 3z"/>',order:'<path d="M5 20V9h6v11M11 20V4h8v16M14 8h2M14 12h2M8 13v.1"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'};
const ico=(n,w)=>`<svg viewBox="0 0 24 24" width="${w||22}" height="${w||22}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
let run=0,ro=null; const alive=r=>R&&r===run, qa=o=>{ if(window.__wpT) window.__wpQ=o; }; /* faqat scripts/qa/mlpost.py uchun */
const skin=id=>{ const P=A.PAL[id]; R.style.setProperty('--ac',P.ac); R.style.setProperty('--acd',P.sky[1]); R.style.setProperty('--d1',P.desk[0]); R.style.setProperty('--d2',P.desk[1]); };
const inp=(id,l,b)=>`<div class="row"><input id="${id}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${l}"><button class="sec" id="hb">${b||'Ishora'}</button></div>`;
const focus=s=>{ const e=$(s); if(e) e.focus({preventScroll:true}); };
const tip=(t,c)=>{ const e=$('#tp'); if(e){ e.textContent=t; e.className='tip '+(c||''); } };
const cta=(t,f,x)=>{ $('#ct').innerHTML=`<div class="row">${x||''}<button class="go" id="b">${t}</button></div>`; $('#b').onclick=f; };
const man=(x,y,a)=>{ const m=$('#man'); if(!m) return; m.setAttribute('transform',`translate(${x} ${y}) rotate(${a||0})`); $$('.wh').forEach(e=>e.style.cssText=`transform-box:fill-box;transform-origin:center;transform:rotate(${x*6}deg)`); $$('.lg').forEach(e=>e.style.cssText=`transform-box:fill-box;transform-origin:center top;transform:rotate(${Math.sin(x/5)*(e.classList.contains('a')?17:-17)}deg)`); };
function ride(from,to,ms,at,end){ const me=run,t0=performance.now(),q=calm(); const f=t=>{ if(!alive(me)) return; const k=q?1:Math.max(0,Math.min(1,(t-t0)/ms)),z=k<.5?2*k*k:1-2*(1-k)*(1-k); at(from+z*(to-from)); if(k<1) requestAnimationFrame(f); else if(end) end(); }; requestAnimationFrame(f); }
function fit(small){ if(ro) ro.disconnect(); const v=$('.view'),s=v.querySelector('svg'); ro=new ResizeObserver(()=>s.setAttribute('viewBox',v.clientHeight<310?small:'0 0 400 330')); ro.observe(v); }
const scene=(bg,inner,dock)=>{ stage().innerHTML=`<div class="view" style="background:${bg}"><svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inner}</svg></div><div class="dock"><div id="dk">${dock}</div></div>`; };
const stage=()=>$('#stage');
function dots(n,k){ $('#dots').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<k?'ok':i===k?'on':''}"></i>`).join(''); }

/* ================= BOSH SAHIFA ================= */
const M=['1.1','1.2','2','ps'];
const INFO={'1.1':["Do'stga xat",'Task 1.1'],'1.2':['Rasmiy xat','Task 1.2'],'2':['Forum posti','Part 2'],ps:['Muammo va yechim','Part 2 inshosi']};
const G={ink:['Xat','ink',"Uchta ibora o'chadi, yoddan yozasiz"],brg:["Ko'prik",'brg',"Ikki gapdan bitta kuchli gap"],house:['Uylar','house',"Bitta qolip, to'rt vaziyat"],train:['Poyezd','train',"90 soniya to'xtamay yozish"],
 sort:['Nosozlik','sort',"Sabab, oqibat va yechimni ajratish"],pink:['Hisobot','ink',"Insho iboralarini yoddan yozish"],wire:['Sim','wire',"Har so'z bitta chiroqni yoqadi"],order:['Bino','order',"Inshoni to'g'ri tartibda yig'ish"],surge:['Tok','bolt',"2,5 daqiqa to'xtamay yozish"]};
const PLAN={post:['ink','brg','brg','house','brg','train'],ps:['sort','pink','wire','order','wire','surge']}, LIST={post:['ink','brg','house','train'],ps:['sort','pink','wire','order','surge']};
const kind=m=>m==='ps'?'ps':'post', nPh=m=>D0.P[m].reduce((n,s)=>n+s.length,0), known=m=>Object.keys(D.ph).filter(k=>k.split(':')[0]===m&&phr(k)&&D.ph[k].b>=1).length;
const city=()=>A.CITY[D.trips%A.CITY.length][0];
const MINI={'1.1':'<path d="M7 9h34v30H7z" fill="#fff" transform="rotate(-8 24 24)"/><path d="M10 13h28v16H10z" fill="#8FD0F5" transform="rotate(-8 24 24)"/><path d="M10 29l9-9 7 6 5-4 7 7z" fill="#43B581" transform="rotate(-8 24 24)"/><circle cx="32" cy="15" r="3" fill="#FFC83D"/>','1.2':'<path d="M6 13h36v24H6z" fill="#fff"/><path d="M6 13l18 14 18-14" fill="none" stroke="#B9C4E6" stroke-width="2"/><circle cx="24" cy="27" r="6.500" fill="#E5484D"/><path d="M21 27l2 2.500 4-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>','2':'<path d="M6 9h26v17H17l-6 6v-6H6z" fill="#fff"/><path d="M20 22h22v14h-4v5l-5-5H20z" fill="#FFC83D"/><path d="M11 15h16M11 20h10" stroke="#B9C4E6" stroke-width="2.500" stroke-linecap="round"/>',ps:'<path d="M6 41V20h10v21zM18 41V11h12v30zM32 41V24h10v17z" fill="#3A478F"/><path d="M9 24h4v4H9zM21 15h2.500v4H21zM25 15h2.500v4H25zM21 23h2.500v4H21zM25 31h2.500v4H25zM35 28h4v4h-4zM9 32h4v4H9z" fill="#FFD873"/>'};
const MBG={'1.1':'#4C8DF0','1.2':'#1D3FA8','2':'#E0708F',ps:'#141B40'};
function home(){ run++; C=null; const c=city(), du=dueKeys(), P=A.PAL[c]; skin(c); save();
 const got=A.CITY.filter(x=>D.st[x[0]]).length;
 R.innerHTML=`<div class="hm"><div class="top"><button class="ib" id="bk" aria-label="Orqaga">${ico('back')}</button></div>
 <div class="hero"><svg viewBox="0 20 400 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${A.card(c,276)}<path d="M-900 214Q300 206 1400 216v8Q300 214-900 222z" fill="#fff" opacity=".45"/><g id="man" transform="translate(110 218)">${A.rider(c)}</g></svg></div>
 <div class="sh"><div class="hd"><h1>Writing pochtasi</h1><p>${D.trips?`${D.trips} yo'l bosildi. Hozir ${A.cname(c)}.`:"Iboralar yodda qoladi, murakkab gaplar qo'lga o'rganadi."}</p></div>
 ${du.length?`<button class="rv" id="rv"><b>Takrorlash</b><span>${du.length} ta ibora vaqti keldi</span>${ico('next',18)}</button>`:''}
 <div class="acc">${M.map(m=>{ const o=D.open===m, n=nPh(m), k=known(m), g=kind(m); return `<section class="${o?'op':''}"><button class="ah" data-m="${m}" aria-expanded="${o}"><svg class="mi" viewBox="0 0 48 48" aria-hidden="true" style="background:${MBG[m]}">${MINI[m]}</svg><span class="tx"><b>${INFO[m][0]}</b><small>${INFO[m][1]}${k?` · ${k}/${n} ibora yodda`:''}</small></span><i class="ch">${ico('next',18)}</i></button>
  <div class="ab" ${o?'':'hidden'}><button class="go" data-go="${m}">${g==='ps'?'Shaharni yoritish':"Yo'lga chiqish"}</button><div class="ls">${LIST[g].map(x=>`<button data-x="${x}" data-m="${m}"><i>${ico(G[x][1],20)}</i><span><b>${G[x][0]}</b><small>${G[x][2]}</small></span></button>`).join('')}</div></div></section>`; }).join('')}
 <section class="${D.open==='alb'?'op':''}"><button class="ah" data-m="alb" aria-expanded="${D.open==='alb'}"><svg class="mi" viewBox="0 0 48 48" aria-hidden="true" style="background:#17A6B8"><path d="M12 7h24v34H12z" fill="#fff" stroke="#fff" stroke-width="3" stroke-dasharray="0 4.500" stroke-linecap="round"/><path d="M15 11h18v20H15z" fill="#FFC83D"/><path d="M15 31v-6l6-6 5 5 3-3 4 4v6z" fill="#E5484D"/></svg><span class="tx"><b>Marka albomi</b><small>${got} / ${A.CITY.length} shahar</small></span><i class="ch">${ico('next',18)}</i></button><div class="ab" ${D.open==='alb'?'':'hidden'}><div class="alb">${A.CITY.map(x=>`<div>${A.stamp(x[0],!!D.st[x[0]])}${D.st[x[0]]>1?`<em>×${D.st[x[0]]}</em>`:''}</div>`).join('')}</div></div></section></div></div></div>`;
 $('#bk').onclick=()=>close(); if($('#rv')) $('#rv').onclick=()=>review(du);
 $$('.ah').forEach(b=>b.onclick=()=>{ const s=b.parentNode, o=!s.classList.contains('op'); $$('.acc section').forEach(x=>{ const y=x===s&&o; x.classList.toggle('op',y); x.querySelector('.ab').hidden=!y; x.querySelector('.ah').setAttribute('aria-expanded',y); }); D.open=o?b.dataset.m:''; save(); if(o) s.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'}); });
 $$('[data-go]').forEach(b=>b.onclick=()=>begin(b.dataset.go,PLAN[kind(b.dataset.go)],true)); $$('[data-x]').forEach(b=>b.onclick=()=>begin(b.dataset.m,[b.dataset.x],false)); }

/* ================= SEANS ================= */
function shell(){ R.innerHTML=`<nav><button class="ib" id="bk" aria-label="Orqaga">${ico('back')}</button><div class="dots" id="dots"></div><button class="ib" id="snd" aria-label="Ovoz" aria-pressed="${on}">${ico('snd')}</button></nav><div id="stage"></div>`; $('#bk').onclick=home; const s=()=>{ $('.sw').style.display=on?'':'none'; $('#snd').setAttribute('aria-pressed',on); }; s(); $('#snd').onclick=()=>{ on=!on; s(); }; }
function begin(m,steps,trip){ C={m,steps,trip,i:0,used:[],bn:0,lt:0,c:trip?city():pick(A.CITY)[0]}; shell(); skin(C.c); if(!trip&&m!=='ps') C.c=city(); skin(C.c); step(); }
const GAME={ink:()=>letter(C.m),pink:()=>letter('ps'),brg:()=>bridge(false),wire:()=>bridge(true),house:()=>houses(),train:()=>sprint(false),surge:()=>sprint(true),sort:()=>sorter(),order:()=>order()};
function step(){ run++; dots(C.steps.length,C.i); GAME[C.steps[C.i]](); }
/* mashq tugadi: yo'lda keyingisi, yakka mashqda yana bittasi */
function done(){ const g=C.steps[C.i]; D.done[g]=(D.done[g]||0)+1; save(); xp(4); }
function after(label){ const last=C.i===C.steps.length-1; if(!C.trip) return [`Yana bitta`,()=>{ C.used=C.used.slice(-8); step(); },`<button class="sec" id="mp">Ro'yxat</button>`]; return [last?'Yakunlash':label,()=>{ C.i++; if(C.i<C.steps.length) step(); else finish(); },'']; }
function next(label){ const [t,f,x]=after(label); cta(t,f,x); if($('#mp')) $('#mp').onclick=home; }
function finish(){ run++; const c=C.c,m=C.m; D.st[c]=(D.st[c]||0)+1; D.trips++; save(); xp(15); dots(C.steps.length,C.steps.length); const P=A.PAL[c],n=A.CITY[D.trips%A.CITY.length][1];
 scene(A.skyCss(P),`${A.sky(P,320,40)}${A.hills(P)}<g transform="translate(200 236) scale(1.7)">${A.LM[c]}</g><path d="M-900 236H1400V420H-900z" fill="${P.g[0]}"/><path d="M-900 236H1400v6H-900z" fill="${P.g[1]}"/>`,`<div class="end">${A.stamp(c)}<div><div class="ask">${A.cname(c)} markasi olindi</div><div class="tip">Bugungi iboralar ertadan boshlab takrorga chiqadi. Keyingi manzil: ${n}.</div></div></div><div id="ct"></div>`); $('.view svg').setAttribute('viewBox','0 0 400 330'); setTimeout(thud,250); win(); cta('Davom etish',()=>begin(m,PLAN[kind(m)],true),`<button class="sec" id="mp">Ro'yxat</button>`); $('#mp').onclick=home; }

/* ================= XAT / HISOBOT ================= */
const ENV=id=>`<svg class="env" viewBox="0 0 400 260" aria-hidden="true"><rect y="8" width="400" height="252" rx="10" fill="#0A1038" opacity=".35"/><rect width="400" height="250" rx="10" fill="#fff"/><path d="M0 240L160 118h80L400 240a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10z" fill="#E8EDFB"/><path d="M0 10A10 10 0 0 1 10 0h380a10 10 0 0 1 10 10L214 142q-14 10-28 0z" fill="#F7F9FF"/><path d="M0 10L186 142q14 10 28 0L400 10" fill="none" stroke="#C3CDEB" stroke-width="2.500"/><g stroke-width="9" stroke-dasharray="26 40"><path d="M0 4.500h400M0 245.500h400" stroke="#E5484D"/><path d="M33 4.500h367M33 245.500h367" stroke="${A.PAL[id].ac}"/></g><g class="seal"><path d="M200 98c12-5 18 4 28 8s16 14 14 24 5 20-4 28-18 8-26 13-20 4-28-2-20-8-23-18 0-18 0-28 8-17 17-20 14-2 22-5z" fill="#C2272D"/><circle cx="200" cy="136" r="26" fill="#E5484D"/><path d="M187 137l9 10 18-21" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const chars=(s,o)=>[...s].map((c,j)=>`<i style="--d:${j+(o||0)}">${c===' '?' ':esc(c)}</i>`).join('');
/* yozilgan harflar varaqning o'zida siyoh bo'lib chiqadi */
function writer(input,els,target,ok){ const T=nz(target).trim(), map=[]; [...target].forEach((c,j)=>{ if(nz(c)) map.push(j); }); let miss=0,help=0;
 const step=()=>{ const v=nz(input.value).replace(/^ /,''); let n=0; while(n<v.length&&n<T.length&&v[n]===T[n]) n++; const upto=n?(n===T.length?target.length:map[n-1]+1):0; els.forEach((e,j)=>e.classList.toggle('w',j<upto)); const err=v.length>n&&n<T.length;
  if(err&&!input.classList.contains('bad')){ bad(); miss++; if(ok.miss) ok.miss(els[Math.max(0,upto-1)]); if(miss>1) tip(`Shu yergacha to'g'ri: «${target.slice(0,upto).trim()||'…'}»`,'bad'); }
  input.classList.toggle('bad',err); if(!err&&n) key(); if(n===T.length){ input.oninput=null; input.classList.remove('bad'); tok(); ok(miss<2&&!help); } };
 input.oninput=step; $('#hb').onclick=()=>{ help++; const v=nz(input.value).replace(/^ /,''); let n=0; while(n<v.length&&v[n]===T[n]) n++; const e=T.indexOf(' ',n+1); input.value=T.slice(0,e<0?T.length:e+1); focus('#'+input.id); step(); }; }
function letter(m){ const L=letterOf(m), ps=m==='ps', c=C.c, me=run; let rd=0,gi=0; const rng=k=>{ const [f,a,b]=L.p[k],w=f.split(' '),x=w.slice(0,a).join(' ').length+(a?1:0); return [x,x+w.slice(a,b).join(' ').length]; };
 stage().innerHTML=`<div class="desk${ps?' nt':''}" id="desk"><svg class="thing pc" viewBox="100 40 200 140" preserveAspectRatio="xMidYMid slice">${A.card(c)}</svg><div class="paper" id="paper"></div><svg class="thing pen" viewBox="0 0 150 150"><path d="M20 138l12-28 18 17z" fill="#FFC83D"/><path d="M20 138l15-19" stroke="#17203F" stroke-width="2"/><path d="M32 110L112 22l20 19-82 86z" fill="#E5484D"/><path d="M44 121l82-86 6 6-82 86z" fill="#B93238"/><path d="M72 66l20 19-7 7-19-19z" fill="#FFC83D"/><path d="M112 22l9-9q6-5 13 2t2 14l-4 12z" fill="#17203F"/></svg>${ENV(c)}</div><div class="dock"><div><div class="ask" id="ak"></div><div class="tip" id="tp" role="status"></div><div id="ct"></div></div></div>`;
 const draw=()=>{ $('#paper').innerHTML=(ps?`<h3>What causes ${esc(L.t.p)}, and what can be done about it?</h3>`:'')+L.l.map(l=>'<p>'+esc(l).replace('|','<br>').replace(/\{(\d)\}/g,(_,k)=>{ const f=L.p[k][0],[x,y]=rng(k); return `<span class="g" id="g${k}"><span>${chars(f.slice(0,x))}</span><span class="g">${chars(f.slice(x,y),x)}</span><span>${chars(f.slice(y),y)}</span></span>`; })+'</p>').join(''); };
 const box=k=>rd===1?$(`#g${k}>.g`):$('#g'+k);
 const round=n=>{ rd=n; gi=0; draw(); void $('#paper').offsetWidth; L.p.forEach((_,k)=>box(k).classList.add('out')); hit(620,.5,'sine',.06); gap(); };
 const gap=()=>{ const g=box(gi),[x,y]=rng(gi),f=L.p[gi][0]; L.p.forEach((_,k)=>box(k).classList.toggle('on',k===gi)); $('#ak').textContent=UZ(L.p[gi]); tip(rd===1?"Bo'sh joyni to'ldiring":'Iborani boshidan oxirigacha yozing'); if(!$('#i1')) $('#ct').innerHTML=inp('i1','Iborani yozing'); $('#i1').value=''; focus('#i1'); const p=$('#paper'); p.scrollTop=g.offsetTop-p.clientHeight/2;
  const ok=clean=>{ g.classList.remove('on','out'); g.classList.add('full'); if(rd===2) grade(L.k[gi],clean); gi++; if(gi<3) gap(); else fin(); }; ok.miss=blot; writer($('#i1'),[...g.querySelectorAll('i')],rd===1?f.slice(x,y):f,ok); };
 const blot=e=>{ const p=$('#paper'),a=e.getBoundingClientRect(),b=p.getBoundingClientRect(),v=document.createElementNS(NS,'svg'); v.setAttribute('viewBox','0 0 26 26'); v.setAttribute('class','blot'); v.innerHTML='<path d="M12 4c5-2 9 2 8 7s2 7-3 9-11 1-12-4S7 6 12 4z"/><circle cx="23" cy="6" r="1.800"/><circle cx="3" cy="21" r="1.400"/>'; v.style.left=a.right-b.left+'px'; v.style.top=a.top-b.top+p.scrollTop+'px'; p.append(v); setTimeout(()=>v.remove(),650); };
 const fin=()=>{ if(rd===1){ $('#ak').textContent="Endi iboralar butunlay o'chadi"; tip("Faqat o'zbekcha ma'nosi qoladi."); cta("Hammasini o'chirish",()=>round(2)); return; }
  $('#i1').blur(); $('#desk').classList.add('done'); setTimeout(()=>alive(me)&&thud(),1150); setTimeout(()=>alive(me)&&win(),1400); $('#ak').textContent='Uchala ibora yoddan yozildi'; tip(L.p.map(p=>p[0]).join(' · ')); done(); next(ps?'Simlarni ulash':"Yo'lga chiqish"); };
 draw(); $('#ak').textContent=ps?"Inshoni o'qing":"Xatni o'qing"; tip("Hozir undagi uchta ibora o'chadi, siz ularni yoddan yozasiz."); cta("Siyohni o'chirish",()=>round(1)); }
const UZ=p=>p[3];

/* ================= KO'PRIK / SIM ================= */
const X0=98,X1=302,cy=t=>228+72*t*(1-t),NS='http://www.w3.org/2000/svg';
const land=P=>`<path d="M88 420V214h224v206z" fill="${P.c[0]}"/><path d="M150 420q-30-80-8-140 26 34 58 34t60-40q20 80-10 146z" fill="${P.c[1]}"/><path d="M182 420q8-70 18-104 12 60 20 104z" fill="${P.c[2]}"/><path d="M-900 236H92q12 10 4 28t8 40-8 40 6 80H-900z" fill="${P.k[0]}"/><path d="M-900 276H96q10 14 4 26H-900zM-900 330H98q4 12 0 22H-900z" fill="${P.k[1]}"/><path d="M-900 224H96q10 6 2 16-20 10-46 4t-60 4H-900z" fill="${P.g[0]}"/><path d="M-900 224H98l-2 5H-900z" fill="${P.g[1]}"/><path d="M1300 236H308q-12 10-4 28t-8 40 8 40-6 80h1002z" fill="${P.k[0]}"/><path d="M1300 276H304q-10 14-4 26h1000zM1300 330H302q-4 12 0 22h998z" fill="${P.k[1]}"/><path d="M1300 224H304q-10 6-2 16 20 10 46 4t60 4h892z" fill="${P.g[0]}"/><path d="M1300 224H302l2 5h996z" fill="${P.g[1]}"/>`;
const MAIL='<path d="M334 226v-24" stroke="#17203F" stroke-width="4"/><path d="M323 204v-10a8 8 0 0 1 8-8h12v18z" fill="#E5484D"/><path d="M343 186a7 7 0 0 1 7 7v11h-14v-11a7 7 0 0 1 7-7z" fill="#A92C31"/><path id="flag" d="M328 196h-12v-6h12z" fill="#FFC83D" style="transform-origin:328px 193px;transition:transform .4s"/>';
const BAL='<path d="M62-8q-28-34-28-62a34 34 0 0 1 68 0q0 28-28 62z" fill="#E5484D"/><path d="M62-8q-12-34-12-62t18-34q18 4 18 34t-12 62z" fill="#fff"/><path d="M66-8q-3-34-3-62t5-34q5 6 5 34t-3 62z" fill="#FFC83D"/><path d="M60-6v10M76-6v10" stroke="#5B3420" stroke-width="1.500"/><rect x="57" y="4" width="22" height="14" rx="3" fill="#8A5530"/><path d="M61 6h14v9H61z" fill="#fff"/>';
function plank(i,n,cls,par,fill){ const t=(i+.5)/n,wd=(X1-X0)/n,g=document.createElementNS(NS,'g'); g.setAttribute('transform',`translate(${X0+t*(X1-X0)} ${cy(t)}) rotate(${Math.atan(72*(1-2*t)/(X1-X0))*57.3})`); g.innerHTML=cls==='gh'?`<rect x="${-wd/2+1}" y="-3" width="${wd-2}" height="7" rx="2" fill="none" stroke="#fff" stroke-width="1.200" stroke-dasharray="3 3" opacity=".75"/>`:`<g class="${cls}"><rect x="${-wd/2+.6}" y="-3.500" width="${wd-1.2}" height="8" rx="2" fill="${fill||'#A9652F'}"/><rect x="${-wd/2+.6}" y="-3.500" width="${wd-1.2}" height="3" rx="1.500" fill="#F0BC80"/></g>`; $(par).append(g); return g; }
/* shahar chiroqlari: f — yonganlar ulushi */
let TW=null; const lights=f=>{ if(!TW) return; const n=Math.round(TW.length*Math.max(0,Math.min(1,f))); TW.forEach((e,i)=>e.classList.toggle('l',i<n)); const lm=$('.lm'); if(lm) lm.style.opacity=.28+.72*Math.min(1,f*1.15); };
const cityScene=(extra)=>{ const t=A.town(C.c); return `${A.night()}${t.svg}<path d="M-900 238H1400V420H-900z" fill="#10163A"/><path d="M-900 238H1400v4H-900z" fill="#2C3878"/><path d="M-900 292H1400" stroke="#FFD873" stroke-width="3" stroke-dasharray="22 18" opacity=".35"/>${extra||''}`; };
const NIGHT='linear-gradient(#0A1034,#1A2566 55%,#3A3F8C)', grab=()=>{ TW=shuf($$('.wn')); C.lt=C.trip?C.lt:0.06; lights(C.lt); };
const bulbs=n=>{ const by=t=>150+4*34*t*(1-t); return {by,svg:`<g stroke="#8893C9" stroke-width="5" stroke-linecap="round"><path d="M64 292V138M336 292V138"/><path d="M50 146h28M322 146h28" stroke-width="4"/></g><path d="M64 150Q200 218 336 150" fill="none" stroke="#C6CEF2" stroke-width="2.200"/>${Array.from({length:n},(_,i)=>{ const t=(i+.5)/n,x=64+272*t,y=by(t); return `<g class="bl" id="bl${i}" transform="translate(${x} ${y})"><circle class="gw" r="15" cy="9" fill="#FFD873" opacity="0"/><path d="M-2.500 0h5v4h-5z" fill="#8893C9"/><circle class="bb" cy="9" r="5.500" fill="#2C3878" stroke="#8893C9" stroke-width="1.300"/></g>`; }).join('')}<circle id="pl" r="4.500" fill="#fff" opacity="0"/>`}; };
function bridge(ps){ const q=sentence(ps,C.used,topic(ps)),W=q.w.split(' '),n=W.length,me=run,v=C.bn++%3,P=A.PAL[C.c]; let wi=0,miss=0,base=0; qa({w:q.w});
 const dock=`<div class="src"><span>${esc(q.src[0])}</span><span>${esc(q.src[1])}</span></div><div class="fr">Bitta gapga ulang: <b>${esc(q.f)}</b></div><div class="line" id="ln"></div><div class="tip" id="tp" role="status">${esc(q.uz)}</div>${inp('i2',"Keyingi so'z")}`;
 if(ps){ const b=bulbs(n); scene(NIGHT,cityScene(b.svg+`<g transform="translate(-4 292) scale(.9)">${A.TRUCK}</g>`),dock); fit('0 118 400 182'); grab(); base=C.lt; }
 else { scene(A.skyCss(P),`${A.sky(P,330,34)}${v===1?BAL:''}${A.hills(P)}<g transform="translate(200 206) scale(${[1.02,.78,1.2][v]})">${A.LM[C.c]}</g>${land(P)}${MAIL}<g stroke="#5B3420" stroke-width="5" stroke-linecap="round"><path d="M98 228v-32M302 228v-32"/></g><path d="M98 198Q200 246 302 198" fill="none" stroke="#5B3420" stroke-width="2.500"/><g stroke="#5B3420" stroke-width="1.300">${W.slice(1).map((_,i)=>{ const t=(i+1)/n; return `<path d="M${X0+t*(X1-X0)} ${198+48*2*t*(1-t)}V${cy(t)}"/>`; }).join('')}</g><g id="gh"></g><g id="pls"></g><g id="man">${A.rider(C.c)}</g>`,dock); fit('20 106 360 162'); W.forEach((_,i)=>plank(i,n,'gh','#gh')); }
 const at=x=>{ const t=(x-X0)/(X1-X0),b=t>0&&t<1; man(x,b?cy(t)-3:225,b?Math.atan(72*(1-2*t)/(X1-X0))*57.3:0); }; if(!ps) at(46);
 const draw=()=>{ $('#ln').innerHTML=esc(W.slice(0,wi).join(' '))+(wi<n?' <u></u>':''); }; draw(); focus('#i2');
 const good=()=>{ if(ps){ $('#bl'+wi).classList.add('on'); zap(); lights(base+(wi+1)/n*.12); } else { plank(wi,n,'pl','#pls'); setTimeout(tok,260); } };
 const wrong=()=>{ bad(); if(ps){ const b=$('#bl'+wi); b.classList.remove('sp'); void b.getBoundingClientRect(); b.classList.add('sp'); setTimeout(()=>b.classList.remove('sp'),500); } else { const p=plank(wi,n,'bkn','#pls','#E5484D'); setTimeout(()=>p.remove(),900); } };
 const eat=v=>{ const g=nz(v).trim(),w=nz(W[wi]).trim(); if(g===w){ good(); wi++; miss=0; draw(); tip(''); if(wi===n) cross(); return true; } miss++; wrong(); const h=Object.prototype.hasOwnProperty.call(q.m,g)?q.m[g]:null; tip(miss>1?`Bu yerda «${W[wi].replace(/[.,]/g,'')}» kerak`:h||q.r,'bad'); return false; };
 const I=$('#i2'); I.oninput=()=>{ if(wi>=n){ I.value=''; return; } I.classList.remove('bad'); const bits=I.value.replace(/^\s+/,'').split(/\s+/); while(bits.length>1){ const x=bits.shift(); if(!nz(x).trim()) continue; if(!eat(x)){ I.value=''; void I.offsetWidth; I.classList.add('bad'); return; } if(wi>=n){ I.value=''; return; } }
  if(wi===n-1&&nz(bits[0]||'').trim()===nz(W[wi]).trim()){ eat(bits[0]); bits[0]=''; } if(I.value!==(bits[0]||'')) I.value=bits[0]||''; };
 I.onkeydown=e=>{ if(e.key==='Enter'){ I.value+=' '; I.oninput(); } };
 $('#hb').onclick=()=>{ if(wi<n){ const w=nz(W[wi]).trim(); tip(`«${w[0]}» bilan boshlanadi, ${w.length} harf`); } focus('#i2'); };
 const end=t=>{ done(); $('#dk').innerHTML=`<div class="ask">${t}</div><p class="line">${esc(q.w)}</p><div class="tip">${esc(q.uz)}</div><div id="ct"></div>`; next(ps?'Keyingi simga':"Yo'lda davom etish"); };
 const cross=()=>{ I.blur(); setTimeout(()=>{ if(!alive(me)) return; if(ps){ C.lt=base+.14; const p=$('#pl'),b=t=>150+4*34*t*(1-t); p.setAttribute('opacity',1); ride(0,1,900,t=>{ p.setAttribute('cx',64+272*t); p.setAttribute('cy',b(t)); },()=>{ p.setAttribute('opacity',0); lights(C.lt); bell(); end('Sim ulandi, yana bir mahalla yorishdi'); }); }
   else ride(46,296,2400,at,()=>{ $('#flag').style.transform='rotate(90deg)'; bell(); end('Xat narigi tomonga yetdi'); }); },calm()?0:600); }; }

/* ================= UYLAR ================= */
const PEO=['#F2B48C','#D99A6C','#F6C7A4','#C98A5E'], stem=x=>x.replace(/(ing|ed|es|s)$/,'');
function houses(){ const P=A.PAL[C.c],h=pick(D0.F[C.m]),me=run,ts=[0,1,2,3].map(()=>{ const t=topic(false),w=h[1]==='cl'?0:pick(t.w); return {t,w}; }); let k=0,miss=0; const wall=['#FFF3DC','#F7D9B0','#FBE6EC','#DCEBFB'],roof=['#C8584A',P.ac,'#D98A3A','#3C8D6B'],dr=[P.ac,'#C8584A','#2F7E74','#8A4B9E'], ans=x=>h[1]==='ing'?D0.ing(x.w):D0.vp(x.w); qa({h:ts.map(x=>h[0]+' '+ans(x))});
 scene(A.skyCss(P),`${A.sky(P,340,30)}${A.hills(P)}<g transform="translate(200 168) scale(.8)" opacity=".9">${A.LM[C.c]}</g><path d="M-900 200Q200 168 1400 200V420H-900z" fill="${P.g[0]}"/>${[0,1,2,3].map(i=>`<g class="hs" id="h${i}" transform="translate(${14+i*96} 266)"><path d="M0 0v-72h84V0z" fill="${wall[i]}"/><path d="M66 0v-72h18V0z" fill="#17203F" opacity=".09"/>${i%2?`<path d="M-5-72h94v-9H-5z" fill="${roof[i]}"/><path d="M4-81v-7M20-81v-7M36-81v-7M52-81v-7M68-81v-7" stroke="${roof[i]}" stroke-width="7"/>`:`<path d="M-8-70L42-104 92-70z" fill="${roof[i]}"/><path d="M42-104l50 34H70z" fill="#17203F" opacity=".14"/>`}<path d="M8 0v-36q0-16 16-16t16 16V0z" fill="#FFE08A"/><g class="per"><circle cx="24" cy="-31" r="7.500" fill="${PEO[i]}"/><path d="M12 0v-12q0-10 12-10t12 10V0z" fill="${dr[(i+1)%4]}"/><path d="M16-33q1-8 8-8t8 8q-8-4-16 0z" fill="${i%2?'#3A2210':'#17203F'}"/></g><path class="door" d="M8 0v-36q0-16 16-16t16 16V0z" fill="${dr[i]}"/><rect class="win" x="51" y="-50" width="20" height="22" rx="3" fill="#8FB7DA"/><path d="M61-50v22M51-39h20" stroke="#fff" stroke-width="2"/></g>`).join('')}<path d="M-900 266H1400V420H-900z" fill="${P.k[0]}"/><path d="M-900 266H1400v6H-900z" fill="${P.g[1]}"/><path d="M-900 300H1400" stroke="#fff" stroke-width="3" stroke-dasharray="22 18" opacity=".5"/><g id="man">${A.rider(C.c)}</g>`,
 `<div class="ask" id="ak"></div><div class="fr" id="fr"></div><div class="tip" id="tp" role="status"></div>${inp('i3','Butun gapni yozing','Namuna')}<div class="row"><button class="go" id="b">Eshikni taqillatish</button></div>`);
 fit('0 138 400 178'); const at=x=>man(x,284); let pos=-40; at(pos);
 const ask=()=>{ miss=0; const x=ts[k]; $('#ak').textContent=`${h[2]}: ${x.w[3]}`; const w=h[0].split(' '); $('#fr').innerHTML=`Qolip: <b>${k===0?h[0]+' …':k===1?w.map((y,i)=>i%2?'___':y).join(' ')+' …':k===2?w.map(y=>y[0]+'…').join(' '):'endi yoddan'}</b>`; tip(k===0?"Qolipni davom ettirib, butun gapni yozing":''); const I=$('#i3'); I.value=''; I.classList.remove('bad'); ride(pos,38+k*96,900,at); pos=38+k*96; focus('#i3'); };
 const I=$('#i3'),F=nz(h[0]); I.oninput=()=>{ const v=nz(I.value).replace(/^ /,''),n=Math.min(v.length,F.length),e=v.slice(0,n)!==F.slice(0,n); if(e&&!I.classList.contains('bad')) bad(); I.classList.toggle('bad',e); if(!e) key(); };
 const no=t=>{ miss++; bad(); void I.offsetWidth; tip(t,'bad'); focus('#i3'); };
 const knock=()=>{ if(k>3) return; const v=nz(I.value).trim(),x=ts[k]; if(!v) return focus('#i3'); if(!v.startsWith(F)) return no(miss?`Qolip shunday: ${h[0]} …`:'Gap qolip bilan boshlanishi kerak'); const rest=v.slice(F.length).trim(),Q=rest.split(' ');
  if(!rest) return no("Endi mazmunini yozing"); if(h[1]==='ing'&&!/ing$/.test(Q[0])) return no("Bu qolipdan keyin fe'l -ing bilan keladi"); if(h[1]==='vp'&&/ing$/.test(Q[0])) return no("Bu qolipdan keyin fe'lning asosiy shakli keladi");
  const lack=x.w[4].filter(y=>!Q.some(r=>r===y||(r.length>3&&stem(r)===stem(y)))); if(lack.length) return no(miss?`Masalan: … ${ans(x)}`:"Ma'no to'liq chiqmadi, o'zbekchasiga yana qarang");
  const dn=k; thud(); setTimeout(thud,180); setTimeout(()=>{ if(alive(me)){ $('#h'+dn).classList.add('open'); bell(); } },380); tip('Xat topshirildi','good'); k++; I.value=''; setTimeout(()=>{ if(!alive(me)) return; if(k<4) ask(); else fin(); },calm()?300:1400); };
 $('#b').onclick=knock; I.onkeydown=e=>{ if(e.key==='Enter') knock(); }; $('#hb').onclick=()=>{ if(k<4) tip(`${h[0]} ${ans(ts[k])}`); focus('#i3'); };
 const fin=()=>{ I.blur(); win(); done(); $('#dk').innerHTML=`<div class="ask">To'rtta eshik ham ochildi</div><p class="line">${esc(h[0])} …</p><div id="ct"></div>`; next("Yo'lda davom etish"); }; ask(); }

/* ================= NOSOZLIK: sabab / oqibat / yechim ================= */
function sorter(){ const t=topic(true),me=run,K=['Sabab','Oqibat','Yechim'],why=["Bu muammoni keltirib chiqaradigan narsa: sabab","Bu muammodan keyin bo'ladigan ish: oqibat","Bu nima qilish kerakligini aytadi: yechim"]; const L=shuf(t.c.map(x=>[cap(x),0]).concat(t.e.map(x=>[cap(x),1]),t.w.map(x=>[cap(D0.vp(x)),2]))); let i=0; qa({s:L.map(x=>x[1])});
 scene(NIGHT,cityScene(`<g id="man" transform="translate(40 292)">${A.TRUCK}</g>`),`<div class="ask">${esc(cap(t.p))} <small>(${esc(t.uz)})</small></div><div class="card" id="cd"></div><div class="tip" id="tp" role="status"></div><div class="tri" id="ct">${K.map((k,j)=>`<button data-j="${j}">${k}</button>`).join('')}</div>`); fit('0 118 400 182'); grab(); const base=C.lt;
 const show=()=>{ const c=$('#cd'); c.textContent=L[i][0]; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); }; show(); tip("Bu nima: sabab, oqibat yoki yechim?");
 $$('.tri button').forEach(b=>b.onclick=()=>{ if(i>=L.length) return; const j=+b.dataset.j; if(j!==L[i][1]){ bad(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tip(why[L[i][1]].split(':')[0],'bad'); return; } zap(); i++; lights(base+i/6*.14); b.classList.remove('ok'); void b.offsetWidth; b.classList.add('ok'); tip(`${i} / 6`,'good'); man(40+i*44,292); if(i<L.length) show(); else { C.lt=base+.15; done(); win(); $('#cd').outerHTML=`<p class="line">${esc(cap(t.p))}: ${esc(t.c[0])} → ${esc(t.e[0])} → ${esc(D0.vp(t.w[0]))}</p>`; tip('Reja tayyor: sabab, oqibat, yechim','good'); $('#ct').className=''; next('Hisobotga'); } }); }

/* ================= BINO: insho tartibi ================= */
function order(){ const t=topic(true),k=[0,1,2].map(s=>phrase('ps',s)),p=k.map(phr),pt=p[1][0].startsWith('The situation')?'This is mainly caused by':p[1][0]; const w=t.w;
 const L=[['Kirish',`${p[0][0]} ${t.p}.`],['Sabab',`${pt} ${t.c[0]}.`],['Ikkinchi sabab',`Another factor is ${t.c[1]}.`],['Oqibat',`As a result, ${t.e[0]}.`],['Yechim',`${p[2][0]} ${D0.vp(w[0])}.`],["Qo'shimcha yechim",`In addition, we could ${D0.vp(w[1])}.`],['Xulosa',`If these steps were taken, ${t.r}.`]]; let i=0; qa({o:L.map(x=>x[1])});
 scene(NIGHT,cityScene(),`<div class="ask" id="ak"></div><div class="tip" id="tp" role="status"></div><div class="opt" id="op"></div><div id="ct"></div>`); fit('0 118 400 182'); grab(); const base=C.lt;
 const ask=()=>{ $('#ak').textContent=i?`${i+1}-gap qaysi?`:`${cap(t.uz)}: insho qaysi gapdan boshlanadi?`; const o=shuf([i].concat(shuf(L.map((_,j)=>j).filter(j=>j>i)).slice(0,2))); if(o.length<3&&i) o.push(...shuf(L.map((_,j)=>j).filter(j=>j<i)).slice(0,3-o.length)); $('#op').innerHTML=shuf(o).map(j=>`<button data-j="${j}">${esc(L[j][1])}</button>`).join('');
  $$('#op button').forEach(b=>b.onclick=()=>{ const j=+b.dataset.j; if(j!==i){ bad(); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tip(`Bu gap: ${L[j][0].toLowerCase()}. Hozir ${L[i][0].toLowerCase()} kerak`,'bad'); return; } zap(); i++; lights(base+i/7*.15); tip(L[i-1][0],'good'); if(i<L.length) ask(); else fin(); }); };
 const fin=()=>{ C.lt=base+.16; done(); win(); $('#ak').textContent="Insho skeleti yig'ildi"; $('#op').outerHTML=`<div class="bx">${L.map(x=>`<p>${esc(x[1])}</p>`).join('')}</div>`; tip('Kirish, sabablar, oqibat, yechimlar, xulosa'); next('Oxirgi simga'); }; tip(''); ask(); }

/* ================= POYEZD / TOK ================= */
const wheels=a=>a.map(x=>`<circle cx="${x}" cy="-6" r="6" fill="#17203F"/><circle cx="${x}" cy="-6" r="2.200" fill="#FFC83D"/>`).join('');
const LOCO=`<path d="M0-10h74v-20q0-6-6-6H34v-20H0z" fill="#E5484D"/><path d="M0-10h74v-7H0z" fill="#A92C31"/><path d="M-4-56h42v-6H-4z" fill="#17203F"/><path d="M8-50h18v14H8z" fill="#CFE8FF"/><path d="M56-36v-16h10v16z" fill="#17203F"/><path d="M53-52h16v-5H53z" fill="#FFC83D"/><circle cx="74" cy="-26" r="4" fill="#FFE9A8"/><path d="M74-10h10l-8 8h-8z" fill="#17203F"/>${wheels([12,32,54])}`, WAG=c=>`<path d="M63-8h-8" stroke="#17203F" stroke-width="3"/><path d="M2-10h56v-32H2z" fill="${c}"/><path d="M0-42h60v-5H0z" fill="#17203F"/><path d="M14-34h32v17H14z" fill="#fff"/><path d="M14-34l16 11 16-11" fill="none" stroke="#E5484D" stroke-width="2"/>${wheels([14,46])}`;
const wc=s=>(s.match(/[A-Za-z0-9'’-]+/g)||[]).length;
function sprint(ps){ const m=ps?'ps':C.m,t=topic(ps),K=[0,1,2].map(s=>phrase(m,s)),p=K.map(phr),SEC=window.__wpT?6:ps?150:90,P=A.PAL[C.c],me=run,got=[false,false,false]; qa({t:p.map(x=>x[0])}); let left=SEC,started=false,over=false,v=0,x=0,last=0,tl=0,smoke=0;
 const ask=ps?`${cap(t.uz)}: sabab va yechimni yozing`:m==='2'?`${cap(t.uz)} haqida fikringizni yozing`:`${m==='1.1'?"Do'stingizga":'Rahbariyatga'} yozing: ${t.uz}`, fmt=c=>`${Math.floor(c/60)}:${String(c%60).padStart(2,'0')}`;
 const dock=`<div class="clock"><div class="ask">${esc(ask)}</div><b id="ck">${fmt(SEC)}</b></div><div class="tip" id="tp" role="status">${ps?"Yozsangiz, shahar yorishadi. To'xtasangiz, chiroqlar xiralashadi.":"Yozsangiz, poyezd yuradi. To'xtasangiz, sekinlashadi."}</div><textarea id="ta" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Matn"></textarea>`;
 const strip=o=>`<g transform="translate(${o} 0)"><path d="M0 210q60-34 130-8t130-14 140 22v220H0z" fill="${P.h2}"/><g transform="translate(120 214) scale(.75)">${A.LM[C.c]}</g>${[30,226,300,366].map((q,i)=>`<path d="M${q} 236v-16" stroke="#5B3A22" stroke-width="4"/><ellipse cx="${q}" cy="${206-i%2*6}" rx="${11+i%2*3}" ry="${20+i%2*6}" fill="${P.g[0]}"/><ellipse cx="${q-3}" cy="${202-i%2*6}" rx="5" ry="13" fill="${P.g[1]}"/>`).join('')}</g>`;
 if(ps){ scene(NIGHT,cityScene(bulbs(3).svg),dock); fit('0 118 400 182'); TW=shuf($$('.wn')); lights(.1); v=.1; }
 else { scene(A.skyCss(P),`${A.sky(P,330,34)}<path d="M-900 200L-500 128-200 186-60 134 30 166 110 124 200 170 290 128 370 162 470 118 700 186 1000 134 1400 190V420H-900z" fill="${P.h1}"/><g id="mv">${[-1200,-800,-400,0,400,800,1200].map(strip).join('')}</g><path d="M-900 234H1400V420H-900z" fill="${P.g[0]}"/><path d="M-900 262H1400V420H-900z" fill="${P.k[1]}"/><g id="tie" stroke="#5B3420" stroke-width="7">${Array.from({length:96},(_,i)=>`<path d="M${-900+i*24} 264v9"/>`).join('')}</g><path d="M-900 263H1400" stroke="#DDE3EE" stroke-width="4"/><g id="smk"></g><g id="tr" transform="translate(300 261)">${LOCO}<g id="wg"></g></g>`,dock); fit('0 150 400 150'); }
 focus('#ta'); const nx=()=>{ const j=got.indexOf(false); tip(j<0?'Uchala ibora ishladi. Endi erkin yozing':`Shu iborani ishlating: «${UZ(p[j])}»`,j<0?'good':''); };
 $('#ta').oninput=e=>{ if(over) return; if(!started){ started=true; ps?zap():hoot(); nx(); } tl=performance.now(); v=ps?Math.min(1,v+.012):Math.min(v+.55,4.2); const tx=nz(e.target.value.replace(/\n/g,' '));
  p.forEach(([f],j)=>{ if(got[j]||!tx.includes(nz(f).trim())) return; got[j]=true; const c=got.filter(Boolean).length; if(ps) $('#bl'+j).classList.add('on'); else { const g=document.createElementNS(NS,'g'); g.setAttribute('transform',`translate(${-66*c} 0)`); g.innerHTML=WAG(['#2F6FED','#3FA66B','#8B5CD6'][c-1]); $('#wg').append(g); setTimeout(hoot,150); } tok(); grade(K[j],true); nx(); }); };
 const q=calm(); const loop=n=>{ if(!alive(me)||over) return; const dt=last?Math.min(.05,(n-last)/1e3):0; last=n; if(started){ left-=dt; $('#ck').textContent=fmt(Math.max(0,Math.ceil(left))); if(left<=0) return fin(); }
  if(n-tl>(ps?1600:700)) v=Math.max(ps?.08:0,v-dt*(ps?.12:2.2));
  if(ps){ if(!loop.k||n-loop.k>160){ loop.k=n; lights(v); } } else { x+=v*dt*60; if(!q){ $('#mv').setAttribute('transform',`translate(${-(x%400)} 0)`); $('#tie').setAttribute('transform',`translate(${-(x*1.6%24)} 0)`); } $('#tr').setAttribute('transform',`translate(300 ${261+(v>.4?Math.sin(n/60)*.5:0)})`);
   if(!q&&v>.6&&n-smoke>260){ smoke=n; const o=document.createElementNS(NS,'circle'); for(const [a,b] of [['r',4],['cx',361],['cy',200],['fill','#fff'],['opacity','.8']]) o.setAttribute(a,b); $('#smk').append(o); if(o.animate) o.animate([{transform:'translate(0,0)',opacity:.8},{transform:`translate(${-60-v*22}px,-44px)`,opacity:0}],{duration:1300,fill:'forwards'}).onfinish=()=>o.remove(); else o.remove(); } }
  requestAnimationFrame(loop); }; requestAnimationFrame(loop);
 const fin=()=>{ over=true; const txt=$('#ta').value.trim(),n=wc(txt),c=got.filter(Boolean).length; $('#ta').blur(); if(ps) lights(1); win(); done(); K.forEach((k,j)=>{ if(!got[j]) grade(k,false); });
  $('#dk').innerHTML=`<div class="ask">${n} so'z, ${c} / 3 ibora</div><div class="tip">${c<3?"Ishlatilmagan iboralar ertaga takrorda chiqadi.":"Uchala ibora ham ishladi."}</div>${txt?`<div class="bx" id="mt"><p>${esc(txt)}</p></div>`:''}<div id="ai"></div><div id="ct"></div>`; next('Yakunlash');
  if(!SOLO&&n>=10){ $('#ai').innerHTML=`<button class="aib" id="ab">AI bilan xatolarni ko'rish</button>`; $('#ab').onclick=()=>check(m,t,txt); } }; }

/* ================= AI: matndagi xatolar (ml-wr, kunlik limit umumiy) ================= */
const SB='https://jgeycbyaoiybpudakgmk.supabase.co', SK='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
async function api(body){ if(window.__wdWrApi) return window.__wdWrApi(body); try{ await window.__sbReady; }catch(e){} let tk=null; try{ const r=await window.__sb.auth.getSession(); tk=r.data&&r.data.session&&r.data.session.access_token; }catch(e){} const ab=new AbortController(),tm=setTimeout(()=>ab.abort(),130000);
 try{ const r=await fetch(SB+'/functions/v1/ml-wr',{method:'POST',signal:ab.signal,headers:{'Content-Type':'application/json',apikey:SK,Authorization:'Bearer '+(tk||SK)},body:JSON.stringify(body)}); const j=await r.json().catch(()=>null); return r.ok&&j?j:{__error:true,msg:(j&&j.error)||'Server javob bermadi'}; }catch(e){ return {__error:true,msg:e&&e.name==='AbortError'?'Javob kechikdi':'Internet aloqasini tekshiring'}; }finally{ clearTimeout(tm); } }
async function check(m,t,txt){ const me=run,box=$('#ai'); box.innerHTML='<div class="tip">AI o\'qiyapti, 20–60 soniya…</div>'; const two=m==='2'||m==='ps', set=m==='ps'?{q:`What causes ${t.p}, and what can be done about it?`}:m==='2'?{q:`What do you think about ${t.s}?`}:{from:'the manager',ctx:cap(t.s),msg:`${cap(t.B)}. What do you think about it, and what should we change?`,t11:`Write to your friend about ${t.s}.`,t12:`Write to the manager about ${t.s}.`};
 const r=await api({mode:'wr_score',task:two?'2':m,set,text:txt,plan:'Timed fluency drill: a short, unfinished text is expected.'}); if(!alive(me)||!$('#ai')) return; if(r.__error){ box.innerHTML=`<div class="tip bad">${esc(r.msg)}</div>`; return; }
 box.innerHTML=`<div class="bx">${(r.corr||[]).length?r.corr.map(c=>`<p><s>${esc(c.wrong)}</s> → <b>${esc(c.right)}</b><small>${esc(c.uz)}</small></p>`).join(''):"<p>Aniq xato topilmadi.</p>"}${r.fix_uz?`<p><small>${esc(r.fix_uz)}</small></p>`:''}${r.better?`<p><b>Yaxshilangan matn</b><br>${esc(r.better)}</p>`:''}</div>${r.left!=null?`<div class="tip">Bugun yana ${r.left} ta AI tekshiruv qoldi.</div>`:''}`; if($('#mt')) $('#mt').remove(); }

/* ================= TAKRORLASH ================= */
function review(list){ run++; const L=shuf(list).slice(0,12); let i=0,good=0; C={m:'rv',steps:L,i:0,c:city()}; shell();
 const one=()=>{ run++; if(i>=L.length) return end(); const p=phr(L[i]),c=A.CITY[i%A.CITY.length][0]; skin(c); dots(L.length,i); stage().innerHTML=`<div class="desk"><div class="big">${A.stamp(c)}<span class="g out" id="rg">${chars(p[0])}</span></div></div><div class="dock"><div><div class="ask">${esc(UZ(p))}</div><div class="tip" id="tp" role="status">Iborani yoddan yozing</div>${inp('i1','Iborani yozing')}</div></div>`; focus('#i1');
  writer($('#i1'),$$('#rg i'),p[0],clean=>{ grade(L[i],clean); if(clean) good++; i++; bell(); const r=run; setTimeout(()=>alive(r)&&one(),700); }); };
 const end=()=>{ dots(L.length,L.length); win(); xp(6); stage().innerHTML=`<div class="desk"><div class="big ce">${good} / ${L.length}</div></div><div class="dock"><div><div class="ask">Takrorlash tugadi</div><div class="tip">Toza yozilganlari bir necha kundan keyin, qolganlari ertaga qaytadi.</div><div class="row"><button class="go" id="b">Ro'yxatga</button></div></div></div>`; $('#b').onclick=home; }; one(); }

/* ================= OCHISH / YOPISH ================= */
const js=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
const vv=window.visualViewport, size=()=>{ if(R&&vv){ const k=vv.height<innerHeight-80; R.style.height=k?vv.height+'px':''; R.style.top=k?vv.offsetTop+'px':''; } };
function onPop(){ if(location.hash!==HASH) close(true); }
function close(pop){ run++; window.removeEventListener('popstate',onPop); if(vv){ vv.removeEventListener('resize',size); vv.removeEventListener('scroll',size); } if(ro) ro.disconnect(); if(R){ R.remove(); R=null; } if(!pop&&!SOLO){ try{ if(location.hash===HASH) history.back(); }catch(e){} } }
async function open(o){ css(); if(R) close(true); R=document.createElement('div'); R.className='wpz'+(SOLO?' solo':''); document.body.appendChild(R); const me=R; if(!SOLO){ try{ if(location.hash!==HASH) history.pushState({wdpost:1},'',HASH); }catch(e){} window.addEventListener('popstate',onPop); } if(vv){ vv.addEventListener('resize',size); vv.addEventListener('scroll',size); }
 try{ if(!window.WPD||!window.WPArt) await Promise.all([js('mlpost.data.v1.js'),js('mlpost.art.v1.js')]); }catch(e){ close(); try{ showToast('Yuklanmadi. Internetni tekshiring.'); }catch(_){} return; }
 if(R!==me) return; D0=window.WPD; A=window.WPArt; load(); if(o&&o.go&&(INFO[o.go])) D.open=o.go; home(); }
window.WDMLPost={open,close};
})();
