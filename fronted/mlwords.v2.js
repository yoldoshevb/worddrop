/* WordDrop · Multilevel Writing — «So'zlar bog'i» (2026-12-22)
   Namunadan so'z, ibora yoki gap tanlash → LUG'AVIY tarjimasi bilan saqlash → bog'da takrorlash.
   Tarjima: ml-wr/dict.v1.json (tools/mlwr_dict.py); lug'atda yo'q ibora va gaplar — ml-wr `wr_dict`.
   Saqlash: localStorage wd_mlwords_v1 + hisob holatidagi mlWords maydoni (wd_state). mlwr.v10.js chaqiradi. */
(function(){
'use strict';
const LS='wd_mlwords_v1', DICT='ml-wr/dict.v1.json', DAYS=[1,3,7,21,60], MAX=800, SES=10;
let X=null, D={}, G=null, PX=null;            /* X: mlwr bergan yordamchilar, D: so'zlar, G: lug'at */
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const today=()=>{ const d=new Date(); return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5); };
const hash=s=>{ let h=7; for(const c of s) h=(h*31+c.charCodeAt(0))>>>0; return h; };
const nw=s=>(s.match(/[A-Za-z0-9é'’-]+/g)||[]).length;
const ic=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SND=ic('<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), CLS=ic('<path d="M6 6l12 12M18 6L6 18"/>');

/* ================= SAQLASH ================= */
/* yozuv: {en,uz,f:matndagi shakli,q:namuna id,b:-1…4,d:qaysi kuni,at,x?:o'chirilgan} */
function merge(a,b){ const o=Object.assign({},a||{}); for(const k in b||{}) if(!o[k]||(b[k].at||0)>(o[k].at||0)) o[k]=b[k]; return o; }
function read(){ let l=null,c=null; try{ l=JSON.parse(localStorage.getItem(LS)); }catch(e){} try{ c=typeof SAVED_STATE!=='undefined'?SAVED_STATE.mlWords:null; }catch(e){} D=merge(l,c); window.__wdMlWords=D; }
function write(){ try{ localStorage.setItem(LS,JSON.stringify(D)); }catch(e){} window.__wdMlWords=D; try{ if(typeof saveState==='function') saveState(); }catch(e){} }
const keyOf=en=>en.toLowerCase().replace(/[^a-z0-9é' -]/g,'').replace(/\s+/g,' ').trim();
const list=()=>Object.keys(D).filter(k=>!D[k].x).map(k=>Object.assign({k},D[k]));
const has=en=>{ const r=D[keyOf(en)]; return !!r&&!r.x; };
const due=()=>list().filter(w=>w.b<0||w.d<=today()).sort((a,b)=>(a.b<0)-(b.b<0)||a.d-b.d||a.at-b.at);
function add(o){ const k=keyOf(o.en); if(!k||has(o.en)) return false; if(list().length>=MAX){ X.toast(`Bog' to'ldi: ${MAX} ta. Avval keraksizlarini olib tashlang.`); return false; }
  D[k]={en:o.en,uz:o.uz,f:o.f||'',q:o.q||'',b:-1,d:today(),at:Date.now()}; write(); return true; }
function drop(k){ if(!D[k]) return; D[k]={en:D[k].en,uz:'',x:1,b:-1,d:0,at:Date.now()}; write(); }
/* toza eslansa oraliq uzayadi (1, 3, 7, 21, 60 kun), xato bo'lsa ertaga qaytadi */
function grade(k,ok){ const r=D[k]; if(!r) return; if(ok&&r.b>=0&&r.d>today()) return; r.b=ok?Math.min(r.b+1,4):0; r.d=today()+DAYS[r.b]; r.at=Date.now(); write(); }

/* ================= LUG'AT ================= */
function lemma(w){ const f=w.toLowerCase().replace(/’/g,"'").replace(/'s$/,'').replace(/^'+|'+$/g,''); if(!G) return f;
  if(G.w[f]) return f; if(G.f[f]) return G.f[f];
  for(const [r,s] of [[/ies$/,'y'],[/ied$/,'y'],[/es$/,''],[/s$/,''],[/ed$/,''],[/ed$/,'e'],[/ing$/,''],[/ing$/,'e'],[/ly$/,'']]) if(r.test(f)&&G.w[f.replace(r,s)]) return f.replace(r,s);
  return f; }
function phraseIndex(){ PX={}; for(const p in G.p){ const t=p.split(' '), L=t.map(lemma); (PX[L[0]]=PX[L[0]]||[]).push({p,t,L}); } }
/* W: bir paragrafdagi so'zlar, i: bosilgan so'z → uni o'z ichiga olgan eng uzun turg'un ibora */
function phraseAt(W,i){ let best=null; for(let a=Math.max(0,i-6);a<=i;a++) for(const c of PX[lemma(W[a])]||[]){ const n=c.t.length; if(a+n<=i||a+n>W.length) continue;
    if(c.t.every((t,j)=>{ const w=W[a+j].toLowerCase(); return w===t||lemma(w)===c.L[j]; })&&(!best||n>best.n)) best={p:c.p,a,n}; } return best; }
async function init(ctx){ X=ctx; css(); read(); if(!G){ G=await fetch(DICT).then(r=>r.json()); phraseIndex(); } }
const say=t=>{ if(window.__wdVoice){ window.__wdVoice.speak(t); return; } try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='en-GB'; u.rate=.92; speechSynthesis.speak(u); }catch(e){} };

/* ================= O'SIMLIK (SVG) ================= */
const HUE=[['#F2617A','#D93E5C','#FFB3C0'],['#FFB627','#F08A00','#FFE08A'],['#8F6BF0','#6B45D6','#CDBBFF'],['#FF8A5C','#EE5F2B','#FFC9B0'],['#3FA7F5','#1C7ED6','#B4DEFF'],['#FF7BC0','#E24A9A','#FFC4E3']];
const POT=[['#D9774A','#B95A30'],['#4C8FD6','#2F6CB0'],['#E0A63A','#BC821C'],['#5FA98A','#3F8468']];
function head(sp,c,r){ const o=[]; if(sp===0){ return `<path d="M${-r} ${-r*.2}Q${-r*1.050} ${r} 0 ${r}T${r} ${-r*.2}L${r*.95} ${-r}L${r*.45} ${-r*.35}L0 ${-r*1.150}L${-r*.45} ${-r*.35}L${-r*.95} ${-r}Z" fill="${c[0]}"/><path d="M0 ${-r*1.150}L${r*.45} ${-r*.35}Q${r*.5} ${r*.6} 0 ${r}Q${-r*.5} ${r*.6} ${-r*.45} ${-r*.35}Z" fill="${c[1]}" opacity=".55"/>`; }
  if(sp===1){ for(let i=0;i<11;i++) o.push(`<ellipse cx="0" cy="${-r*.72}" rx="${r*.24}" ry="${r*.5}" transform="rotate(${i*360/11})" fill="${i%2?c[0]:c[2]}"/>`); return o.join('')+`<circle r="${r*.36}" fill="#FFC93C"/><circle r="${r*.2}" fill="#F0A202"/>`; }
  if(sp===2){ for(let i=0;i<6;i++) o.push(`<circle cx="0" cy="${-r*.58}" r="${r*.44}" transform="rotate(${i*60})" fill="${c[0]}"/>`); return o.join('')+`<circle r="${r*.5}" fill="${c[1]}"/><circle r="${r*.24}" fill="${c[2]}"/>`; }
  if(sp===3){ for(let i=0;i<5;i++) o.push(`<path d="M0 0Q${-r*.75} ${-r*.6} 0 ${-r*1.080}Q${r*.75} ${-r*.6} 0 0Z" transform="rotate(${i*72})" fill="${c[0]}" stroke="${c[1]}" stroke-width=".8"/>`); return o.join('')+`<circle r="${r*.2}" fill="#FFF3C4"/>`; }
  return `<circle r="${r}" fill="${c[1]}"/><path d="M0 ${-r}A${r} ${r} 0 0 1 ${r} 0Q${r*.4} ${-r*.6} 0 ${-r}ZM${r} 0A${r} ${r} 0 0 1 0 ${r}Q${r*.7} ${r*.4} ${r} 0ZM0 ${r}A${r} ${r} 0 0 1 ${-r} 0Q${-r*.4} ${r*.6} 0 ${r}ZM${-r} 0A${r} ${r} 0 0 1 0 ${-r}Q${-r*.7} ${-r*.4} ${-r} 0Z" fill="${c[0]}"/><circle r="${r*.52}" fill="${c[0]}"/><path d="M${-r*.3} 0a${r*.3} ${r*.3} 0 1 1 ${r*.3} ${r*.3}a${r*.18} ${r*.18} 0 1 1 ${-r*.12} ${-r*.3}" fill="none" stroke="${c[2]}" stroke-width="${r*.12}" stroke-linecap="round"/>`; }
const leaf=(x,y,s,d,f)=>`<path d="M${x} ${y}q${d*8*s} ${-11*s} ${d*21*s} ${-7*s}q${-d*5*s} ${11*s} ${-d*21*s} ${7*s}z" fill="${f||'#46A758'}"/>`;
/* st: 0 urug', 1 nihol, 2 yosh, 3 g'uncha, 4 gul, 5 to'liq gullagan */
function plant(k,b,dry){ const h=hash(k), c=HUE[h%6], sp=(h>>>4)%5, p=POT[(h>>>8)%4], st=b+1, g='#3C9A50';
  const H=[0,14,34,46,54,60][st], ty=96-H, bend=dry?11:(h>>>11)%2?3:-3, tx=50+bend; let s='';
  if(st>0) s+=`<path d="M50 97Q${50-bend*.6} ${96-H*.55} ${tx} ${ty}" fill="none" stroke="${g}" stroke-width="${st>2?3.6:3}" stroke-linecap="round"/>`;
  if(st===1) s+=leaf(tx,ty+2,.62,-1)+leaf(tx,ty+2,.62,1,'#5BBB6B');
  if(st>=2) s+=leaf(50,86,.95,-1)+leaf(50,80,.9,1,'#5BBB6B');
  if(st>=3) s+=leaf(50-bend*.2,70,.75,-1,'#5BBB6B');
  if(st===2) s+=leaf(tx,ty+2,.7,-1,'#5BBB6B')+leaf(tx,ty+2,.7,1);
  const hd=(r,x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${head(sp,c,r)}</g>`;
  if(st===3) s+=`<g transform="translate(${tx} ${ty-5}) rotate(${dry?38:4})"><path d="M-7 5Q-9-8 0-14Q9-8 7 5Q0 10-7 5Z" fill="${c[0]}"/><path d="M-7 5Q-8-3-3-6L0 1L3-6Q8-3 7 5Q0 10-7 5Z" fill="${g}"/></g>`;
  if(st===4) s+=hd(16,tx,ty-8,dry?36:0);
  if(st===5) s+=`<path d="M50 80Q38 66 28 62M50 76Q62 62 73 58" fill="none" stroke="${g}" stroke-width="2.800" stroke-linecap="round"/>`+hd(10,27,58,dry?30:-14)+hd(10,74,54,dry?40:14)+hd(18,tx,ty-8,dry?26:0);
  return `<svg class="gp${dry?' dry':''}" viewBox="0 ${[70,58,34,18,8,8][st]} 100 ${132-[70,58,34,18,8,8][st]}" aria-hidden="true"><ellipse cx="50" cy="127" rx="27" ry="3.500" fill="rgba(20,30,50,.16)"/><g class="gs">${s}</g>
   ${st===0?`<path d="M36 97q14-13 28 0z" fill="#6B452E"/><path d="M50 84q7 5 0 12q-7-7 0-12z" fill="#E8C27A" stroke="#B98A3E" stroke-width="1"/>`:''}
   <path d="M29 98h42l-5 27q-.6 3-4 3H38q-3.400 0-4-3z" fill="${p[0]}"/><path d="M58 98h13l-5 27q-.6 3-4 3h-6z" fill="${p[1]}" opacity=".5"/><rect x="26" y="93" width="48" height="8" rx="3" fill="${p[0]}"/><path d="M29 100.500h42" stroke="${p[1]}" stroke-width="1.500" opacity=".7"/></svg>`; }
const DROP='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1.500C12 1.500 2.500 12.800 2.500 19a9.500 9.500 0 0 0 19 0C21.500 12.800 12 1.500 12 1.500z" fill="#3B9DF8"/><path d="M7 18.500a5 5 0 0 0 4 5.500" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/></svg>';
const CLOUD='<svg class="cl" viewBox="0 0 120 56" aria-hidden="true"><path d="M24 50a17 17 0 0 1 1-34 25 25 0 0 1 47-5 20 20 0 0 1 28 17 11.500 11.500 0 0 1-3 22z" fill="var(--cl)"/></svg>';
const STN=['Urug\'','Nihol','Yosh ko\'chat','G\'uncha','Gul','To\'liq gullagan'];

/* ================= NAMUNADA SO'Z TANLASH ================= */
function attach(paper,q){
  const host=X.root(), P=[]; let cur=null, bar=null, req=0;
  $$(paper,'p').forEach((p,pi)=>{ const W=[]; let sn=0; const S=['']; P.push({W,S});
    $$(p,'.seg-r').forEach(seg=>{ const t=seg.textContent; seg.textContent='';
      if(S[sn]) S[sn]+=' ';
      t.split(/([A-Za-zé0-9][A-Za-zé0-9'’-]*)/).forEach((x,i)=>{ if(!x) return;
        if(i%2){ const e=document.createElement('i'); e.className='w'; e.textContent=x; e.dataset.p=pi; e.dataset.i=W.length; W.push({t:x,e,s:sn}); seg.appendChild(e); S[sn]+=x; }
        else { seg.appendChild(document.createTextNode(x)); const m=x.match(/^([^.!?]*[.!?]["”']?)(\s+[\s\S]*)?$/); if(m&&m[2]!==undefined){ S[sn]+=m[1]; sn++; S[sn]=m[2].trim(); } else S[sn]+=x; } }); }); });
  const mark=()=>P.forEach(({W})=>{ const T=W.map(w=>w.t); W.forEach((w,i)=>w.e.classList.toggle('sv',has(lemma(w.t))||(()=>{ const c=phraseAt(T,i); return !!c&&has(c.p); })())); });
  const lit=(p,a,b)=>{ $$(paper,'.w.on').forEach(e=>e.classList.remove('on')); if(p!=null) for(let i=a;i<=b;i++) P[p].W[i].e.classList.add('on'); };
  const off=()=>{ lit(); cur=null; req++; if(bar){ bar.remove(); bar=null; } };
  function pickRange(p,a,b){ const W=P[p].W, one=a===b, T=W.map(w=>w.t), ph=phraseAt(T,a), sn=W[a].s;
    let sa=a,sb=b; while(sa>0&&W[sa-1].s===sn) sa--; while(sb<W.length-1&&W[sb+1].s===W[b].s) sb++;
    const raw=raw0(p,a,b); cur={p,a,b,sa,sb,ph:ph&&ph.a<=a&&ph.a+ph.n>b&&!(ph.a===a&&ph.a+ph.n-1===b)?ph:null,raw}; lit(p,a,b);
    if(one){ const l=lemma(raw); if(G.w[l]) return show({en:l,uz:G.w[l],f:raw}); }
    if(ph&&ph.a===a&&ph.a+ph.n-1===b) return show({en:ph.p,uz:G.p[ph.p],f:raw});
    ask(raw); }
  /* tanlangan bo'lakning asl matni (tinish belgilari bilan) */
  function raw0(p,a,b){ const W=P[p].W; if(a===b) return W[a].t; const r=document.createRange(); r.setStartBefore(W[a].e); r.setEndAfter(W[b].e); let s=r.toString().replace(/\s+/g,' ').trim(); if(nw(s)>6){ const n=W[b].e.nextSibling, m=n&&n.nodeType===3&&n.data.match(/^[.!?]/); if(m) s+=m[0]; } return s; }
  async function ask(raw){ const id=++req; const old=D[keyOf(raw)]; if(old&&!old.x) return show({en:old.en,uz:old.uz,f:raw}); show({en:raw,f:raw,wait:1});
    const r=await X.api({mode:'wr_dict',text:raw}); if(id!==req||!bar) return;
    if(r&&r.uz) show({en:nw(raw)>6?raw:(r.en||raw),uz:r.uz,f:raw}); else show({en:raw,f:raw,err:(r&&r.msg)||'Tarjima topilmadi'}); }
  function show(o){ cur.o=o; if(!bar){ bar=document.createElement('div'); bar.className='wbar'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-label',"So'z"); host.appendChild(bar); }
    const c=cur, sv=has(o.en), long=nw(o.en)>6, whole=c.a===c.sa&&c.b===c.sb;
    bar.innerHTML=`<div class="wb-t"><div class="tx"><b class="${long?'lng':''}">${esc(o.en)}</b>${o.wait?'<span class="uz wt">Tarjima qilinmoqda…</span>':o.err?`<span class="er">${esc(o.err)}</span><input id="bUz" maxlength="200" placeholder="Tarjimasini o'zingiz yozing" aria-label="Tarjima">`:`<span class="uz">${esc(o.uz)}</span>`}</div><button class="ib" data-say aria-label="Tinglash">${SND}</button><button class="ib" data-x aria-label="Yopish">${CLS}</button></div>
     <div class="wb-b">${c.ph?`<button class="alt" data-ph>${esc(c.ph.p)}</button>`:''}${whole?'':`<button class="alt" data-st>Butun gap</button>`}<button class="wbtn pri" data-add ${o.wait||sv?'disabled':''}>${sv?"Bog'ingizda bor":"Qo'shish"}</button></div>`;
    $(bar,'[data-x]').onclick=()=>{ try{ getSelection().removeAllRanges(); }catch(e){} off(); }; $(bar,'[data-say]').onclick=()=>say(o.en);
    const ph=$(bar,'[data-ph]'); if(ph) ph.onclick=()=>pickRange(c.p,c.ph.a,c.ph.a+c.ph.n-1);
    const st=$(bar,'[data-st]'); if(st) st.onclick=()=>{ try{ getSelection().removeAllRanges(); }catch(e){} pickRange(c.p,c.sa,c.sb); };
    $(bar,'[data-add]').onclick=()=>{ const i=$(bar,'#bUz'), uz=o.uz||(i?i.value.trim():''); if(!uz){ if(i) i.focus(); return; }
      if(add({en:o.en,uz,f:o.f,q})){ seedFly(bar,()=>{ refresh(); }); mark(); try{ getSelection().removeAllRanges(); }catch(e){} setTimeout(off,calm()?0:420); } };
    const w=P[c.p].W[c.b].e, r=w.getBoundingClientRect(), br=bar.getBoundingClientRect(); if(r.bottom>br.top-8){ const sc=paper.closest('.wrz-sc'); if(sc) sc.scrollBy({top:r.bottom-br.top+40,behavior:calm()?'auto':'smooth'}); } }
  paper.addEventListener('click',e=>{ const w=e.target.closest('.w'); if(!w) return; let s; try{ s=getSelection(); }catch(_){} if(s&&!s.isCollapsed) return; if(cur&&cur.a===cur.b&&P[cur.p].W[cur.a].e===w) return off(); pickRange(+w.dataset.p,+w.dataset.i,+w.dataset.i); });
  let tm=0; const sel=()=>{ if(!paper.isConnected){ document.removeEventListener('selectionchange',sel); return; } clearTimeout(tm); tm=setTimeout(()=>{ let s; try{ s=getSelection(); }catch(e){ return; } if(!s||s.isCollapsed||!s.rangeCount) return; const r=s.getRangeAt(0); if(!paper.contains(r.commonAncestorContainer)) return;
      const H=$$(paper,'.w').filter(e=>r.intersectsNode(e)&&!(r.endContainer===e.firstChild&&r.endOffset===0)&&!(r.startContainer===e.firstChild&&r.startOffset===e.textContent.length)); if(!H.length) return; const p=+H[0].dataset.p, L=H.filter(e=>+e.dataset.p===p), a=+L[0].dataset.i, b=Math.min(+L[L.length-1].dataset.i,a+44);
      if(cur&&cur.p===p&&cur.a===a&&cur.b===b) return; pickRange(p,a,b); },380); };
  document.addEventListener('selectionchange',sel); mark(); }
function seedFly(bar,cb){ const to=$(X.root(),'#gStrip'); cb(); if(calm()||!to) return; const a=$(bar,'[data-add]').getBoundingClientRect(), b=to.getBoundingClientRect(), e=document.createElement('span'); e.className='seedf'; e.innerHTML=DROP; e.style.left=a.left+a.width/2-10+'px'; e.style.top=a.top+'px'; X.root().appendChild(e);
  const y=Math.max(60,b.top+20)-a.top, x=b.left+36-(a.left+a.width/2); e.animate([{transform:'none',opacity:1},{transform:`translate(${x*.5}px,${y*.7-60}px) scale(1.300)`,opacity:1,offset:.5},{transform:`translate(${x}px,${y}px) scale(.5)`,opacity:.2}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=()=>e.remove(); }

/* namunalar tepasidagi yo'lak */
function strip(){ const L=list(), d=due().length; return `<button class="gstrip" id="gStrip"><span class="pl">${L.length?L.slice(-3).map(w=>plant(w.k,w.b,w.b>=0&&w.d<=today())).join(''):plant('seed',-1)}</span><span class="tx"><b>So'zlar bog'i</b><small>${!L.length?"Matndagi so'zga bosib, ekib boring":d?`${L.length} ta so'z · ${d} tasi chanqagan`:`${L.length} ta so'z · hammasi sug'orilgan`}</small></span>${d?`<span class="ndot">${d}</span>`:''}</button>`; }
function refresh(){ const e=$(X.root(),'#gStrip'); if(!e) return; const f=e.onclick; e.outerHTML=strip(); $(X.root(),'#gStrip').onclick=f; }

/* ================= BOG' ================= */
function garden(back){
  const L=list().sort((a,b)=>b.at-a.at), Q=due(), isDry=w=>w.b>=0&&w.d<=today(), show=Q.concat(L.filter(w=>!Q.find(z=>z.k===w.k))).slice(0,8), bl=L.filter(w=>w.b>=3).length;
  if(!L.length){ X.page("So'zlar bog'i",'Writing',`<div class="gsc">${CLOUD}<div class="gshelf">${['a','ibora','gul'].map((k,i)=>`<div class="gi">${plant(k,[-1,1,3][i])}</div>`).join('')}</div></div>
     <div class="gemp"><b>Hozircha bo'sh</b><p>Namunani o'qiyotganda bilmagan so'zingizga bosing yoki iborani belgilang. Pastda asosiy tarjimasi va «Qo'shish» tugmasi chiqadi. Har so'z shu yerda urug'dan gulgacha o'sadi.</p><button class="wbtn pri wfull" id="gBk">Namunalarga o'tish</button></div>`,back); $(X.root(),'#gBk').onclick=back; return; }
  const el=X.page("So'zlar bog'i",'Writing',`<div class="gsc">${CLOUD}<div class="gshelf">${show.map(w=>`<div class="gi">${isDry(w)||w.b<0?`<span class="dp">${DROP}</span>`:''}${plant(w.k,w.b,isDry(w))}<span>${esc(w.en.length>18?w.en.slice(0,16)+'…':w.en)}</span></div>`).join('')}</div></div>
   <button class="wbtn pri wfull" id="gGo">${Q.length?`Sug'orish · ${Math.min(Q.length,SES)} ta so'z`:"Yana bir aylanib chiqish"}</button>
   <button class="grain" id="gRn" ${L.length<4?'disabled':''}><span class="ri">${DROP}${DROP}</span><span class="tx"><b>Yomg'ir</b><small>${L.length<4?`Yana ${4-L.length} ta so'z qo'shsangiz ochiladi`:`Tomchi yerga tushguncha gulini toping${rec()?` · rekord ${rec()}`:''}`}</small></span></button>
   <h2 class="wh">Barcha so'zlar · ${L.length}${bl?` <span class="gn">${bl} tasi gullagan</span>`:''}</h2>
   <div class="lg glist">${L.map(w=>`<details class="gw" data-k="${esc(w.k)}"><summary><span class="mpl">${plant(w.k,w.b,isDry(w))}</span><span class="tx"><b>${esc(w.en)}</b><small>${esc(w.uz)}</small></span></summary><div class="gd"></div></details>`).join('')}</div>`,back);
  $(el,'#gGo').onclick=()=>session(Q.length?Q.slice(0,SES):shuf(L).slice(0,SES),back); $(el,'#gRn').onclick=()=>rain(back);
  $$(el,'.gw').forEach(d=>d.ontoggle=()=>{ if(!d.open) return; const w=D[d.dataset.k], s=sentOf(w), n=w.d-today(); $(d,'.gd').innerHTML=`${s?`<p>${hi(s,w.f)}</p>`:''}<small>${STN[w.b+1]} · ${w.b<0?'hali takrorlanmagan':n<=0?'bugun suv kerak':n===1?'ertaga suv kerak':`${n} kundan keyin`}</small><div><button data-s>${SND} Tinglash</button><button data-d>Olib tashlash</button></div>`;
    $(d,'[data-s]').onclick=()=>say(w.en); $(d,'[data-d]').onclick=()=>{ drop(d.dataset.k); garden(back); }; }); }
function sentOf(w){ if(!w.q||!w.f||nw(w.en)>6) return ''; const f=w.f.replace(/\s+/g,' '); return X.sents(w.q).find(s=>find(s,f))||''; }
const find=(s,f)=>s.match(new RegExp('(^|[^A-Za-z])('+f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z])'));
const hi=(s,f)=>{ const m=find(s,f); if(!m) return esc(s); const i=m.index+m[1].length; return esc(s.slice(0,i))+'<mark>'+esc(m[2])+'</mark>'+esc(s.slice(i+m[2].length)); };

/* ================= SUG'ORISH (takrorlash) ================= */
const LONG=[["Few people notice how quickly small habits change their lives.","Kichik odatlar hayotni qanchalik tez o'zgartirishini kam odam payqaydi."],["Every city needs quiet places where people can rest.","Har bir shaharga odamlar dam oladigan sokin joylar kerak."],["Good advice is useless if nobody is ready to follow it.","Hech kim amal qilishga tayyor bo'lmasa, yaxshi maslahatdan foyda yo'q."],["Young people learn faster when they enjoy what they do.","Yoshlar o'zi yoqtirgan ish bilan shug'ullansa, tezroq o'rganadi."],["The price of a product does not always show its quality.","Mahsulot narxi har doim ham uning sifatini ko'rsatmaydi."],["Teachers and parents should work together on this problem.","Bu muammo ustida o'qituvchilar va ota-onalar birga ishlashi kerak."]].map(([en,uz])=>({en,uz}));
const uzS=u=>{ const x=u.length>46&&nw(u)<9?u.split(';')[0]:u; return x.length>130?x.slice(0,x.lastIndexOf(' ',126))+'…':x; };
function others(w,n,f){ const seen=new Set([f(w).toLowerCase()]), out=[], verb=/moq\b/.test(w.uz), long=nw(w.en)>6;
  const take=a=>{ for(const z of a){ if(out.length>=n) break; const v=f(z), l=v.toLowerCase(); if(!v||seen.has(l)||z.en===w.en||(!long&&/[^ ]{17}/.test(v))) continue; if(uzS(z.uz).split(/[;,]/)[0].trim()===uzS(w.uz).split(/[;,]/)[0].trim()) continue; seen.add(l); out.push(v); } };
  const own=shuf(list()); take(own.filter(z=>(nw(z.en)>6)===long&&/moq\b/.test(z.uz)===verb).slice(0,2));
  if(long){ take(own.filter(z=>nw(z.en)>6)); take(shuf(LONG)); return out; }
  const src=nw(w.en)>1?G.p:G.w; take(shuf(Object.keys(src)).slice(0,500).filter(e=>e.length>3&&!/^-|\(/.test(src[e])&&/moq\b/.test(src[e])===verb).map(e=>({en:e,uz:src[e]}))); return out; }
function modes(w){ const long=nw(w.en)>6, gap=!!sentOf(w); if(w.b<0) return ['uz',long?'bd':'en']; return [[long?'bd':'en'],[gap?'gp':'uz'],['bd'],[gap?'gp':'en'],['bd']][w.b]; }
function session(L,back){ const Qs=[]; L.forEach(w=>Qs.push({w,m:modes(w)[0]})); L.forEach(w=>{ const m=modes(w); if(m[1]) Qs.push({w,m:m[1]}); });
  const R={}; L.forEach(w=>R[w.k]={b0:w.b,left:Qs.filter(q=>q.w===w).length,bad:0,graded:0}); let i=0, tot=Qs.length;
  const nowB=k=>D[k]?D[k].b:-1;
  function done(){ const ok=L.filter(w=>!R[w.k].bad).length; X.xp(L.length*2+ok); const el=X.page("Sug'orildi",'So\'zlar bog\'i',`<div class="gsc big">${CLOUD}<div class="gshelf">${L.map(w=>`<div class="gi pop">${plant(w.k,nowB(w.k))}<span>${esc(w.en.length>18?w.en.slice(0,16)+'…':w.en)}</span></div>`).join('')}</div></div>
     <div class="gemp"><b>${ok===L.length?'Hammasi birinchi urinishda!':`${L.length} tadan ${ok} tasi birinchi urinishda`}</b><p>${due().length?`Yana ${due().length} ta so'z suv kutyapti.`:"To'g'ri eslagan so'zlaringiz har safar kechroq qaytadi: 1, 3, 7, 21, 60 kun."}</p><button class="wbtn pri wfull" id="gN">${due().length?'Davom etish':"Bog'ga qaytish"}</button></div>`,()=>garden(back));
    $(el,'#gN').onclick=()=>{ const d=due(); d.length?session(d.slice(0,SES),back):garden(back); }; }
  function next(){ if(i>=Qs.length) return done(); const {w,m}=Qs[i], st=nowB(w.k)<0&&R[w.k].up?0:nowB(w.k), long=nw(w.en)>6;
    const el=X.page("Sug'orish",`${i+1} / ${Qs.length}`,`<div class="gprog"><i style="width:${i/Qs.length*100}%"></i></div><div class="gsc one">${CLOUD}<div class="pw" id="gP">${plant(w.k,st,w.b>=0)}</div></div><div class="gq" id="gQ"></div>`,()=>garden(back)); const box=$(el,'#gQ'); let slip=0, over=false;
    function end(ok){ if(over) return; over=true; const r=R[w.k]; r.left--; if(!ok){ r.bad++; if(r.bad<4){ Qs.splice(Math.min(Qs.length,i+3),0,{w,m:'uz'}); r.left++; } }
      if(!r.left&&!r.graded){ r.graded=1; grade(w.k,!r.bad); }
      const P=$(el,'#gP'), nb=Math.max(0,r.left?st:nowB(w.k)); if(ok){ r.up=1; const d=document.createElement('span'); d.className='fall'; d.innerHTML=DROP; P.appendChild(d); setTimeout(()=>{ if(P.isConnected){ P.innerHTML=plant(w.k,nb); P.classList.add('grow'); } },calm()?0:430); } else { P.innerHTML=plant(w.k,st,true); P.classList.add('sad'); }
      i++; if(ok&&!slip) setTimeout(()=>{ if(box.isConnected) next(); },calm()?500:1150); else { const s=sentOf(w); box.insertAdjacentHTML('beforeend',`<div class="gans"><b>${esc(w.en)}</b> — ${esc(w.uz)}${s?`<p>${hi(s,w.f)}</p>`:''}<button class="wbtn pri wfull" id="gNx">Davom etish</button></div>`); $(box,'#gNx').onclick=next; $(box,'.gans').scrollIntoView({block:'end',behavior:calm()?'auto':'smooth'}); } }
    const choice=(q,right,O,cls)=>{ box.innerHTML=`${q}<div class="gopts ${cls||''}">${shuf([right,...O]).map(o=>`<button data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`; $$(box,'[data-o]').forEach(b=>b.onclick=()=>{ if(over) return; const ok=b.dataset.o===right; b.classList.add(ok?'ok':'no'); if(!ok) $$(box,'[data-o]').forEach(z=>z.dataset.o===right&&z.classList.add('ok')); $$(box,'[data-o]').forEach(z=>z.disabled=true); if(ok) say(w.en); end(ok); }); };
    if(m==='uz') choice(`<p class="gl">Tarjimasi qaysi?</p><h3 class="${long?'lng':''}">${esc(w.en)}</h3>`,uzS(w.uz),others(w,3,z=>uzS(z.uz)),long?'col':'');
    else if(m==='en') choice(`<p class="gl">Inglizchasi qaysi?</p><h3>${esc(uzS(w.uz))}</h3>`,w.en,others(w,3,z=>z.en));
    else if(m==='gp'){ const s=sentOf(w), z=find(s,w.f), a=z.index+z[1].length; choice(`<p class="gl">Qaysi biri tushib qolgan?</p><p class="gsen">${esc(s.slice(0,a))}<span class="gapx"></span>${esc(s.slice(a+z[2].length))}</p>`,w.en,others(w,3,x=>x.en)); }
    else { const multi=w.en.includes(' '); let T=multi?w.en.split(' '):[...w.en]; if(T.length>9&&multi){ const n=Math.ceil(T.length/8), U=[]; for(let a=0;a<T.length;a+=n) U.push(T.slice(a,a+n).join(' ')); T=U; }
      let at=0; box.innerHTML=`<p class="gl">${multi?"Tartib bilan yig'ing":"Harflardan yig'ing"}</p><h3 class="${long?'lng':''}">${esc(uzS(w.uz))}</h3><div class="gslot ${multi?'ws':''}">${T.map(()=>'<i></i>').join('')}</div><div class="gtl ${multi?'ws':''}">${shuf(T.map((t,x)=>x)).map(x=>`<button data-t="${esc(T[x])}">${esc(T[x])}</button>`).join('')}</div><button class="gskip" id="gSk">Eslay olmadim</button>`;
      const S=$$(box,'.gslot i'); $(box,'#gSk').onclick=()=>{ $$(box,'button').forEach(b=>b.disabled=true); $(box,'#gSk').hidden=true; end(false); };
      $$(box,'[data-t]').forEach(b=>b.onclick=()=>{ if(over) return; if(b.dataset.t.toLowerCase()===T[at].toLowerCase()){ S[at].textContent=T[at]; S[at].className='f'; b.style.visibility='hidden'; at++; if(at===T.length){ $(box,'#gSk').hidden=true; say(w.en); end(slip<2); } } else { slip++; b.classList.remove('shk'); void b.offsetWidth; b.classList.add('shk'); } }); } }
  next(); }

/* ================= YOMG'IR (tezkor o'yin) ================= */
const RK='wd_mlwords_rain'; function rec(){ try{ return +localStorage.getItem(RK)||0; }catch(e){ return 0; } }
function rain(back){ let sc=0, life=3, run=true, raf=0, bag=[], miss=[]; const L=list().filter(w=>nw(w.en)<=6);
  if(L.length<4){ X.toast("Yomg'ir uchun kamida 4 ta so'z yoki ibora kerak."); return; }
  const el=X.page("Yomg'ir","So'zlar bog'i",`<div class="grn" id="gR"><div class="hud"><b id="rS">0</b><span id="rL">${DROP.repeat(3)}</span></div>${CLOUD}<div class="rd" id="rD"></div><div class="rp" id="rP"></div></div>`,()=>{ run=false; cancelAnimationFrame(raf); garden(back); });
  const A=$(el,'#gR'), d=$(el,'#rD'), pots=$(el,'#rP');
  function round(){ if(!run||!A.isConnected) return; if(!bag.length) bag=shuf(L); const w=bag.pop(), opt=shuf([w.en,...shuf(L.filter(z=>z.k!==w.k&&uzS(z.uz)!==uzS(w.uz))).slice(0,2).map(z=>z.en)]);
    pots.innerHTML=opt.map(o=>`<button data-o="${esc(o)}">${plant(keyOf(o),D[keyOf(o)]?Math.max(1,D[keyOf(o)].b):1)}<span>${esc(o)}</span></button>`).join(''); d.innerHTML=`<span>${esc(uzS(w.uz))}</span>`;
    const T=Math.max(2600,6200-sc*150), t0=performance.now(), H=A.clientHeight-pots.offsetHeight-d.offsetHeight-70; let over=false;
    const step=t=>{ if(over||!run) return; if(!A.isConnected){ run=false; return; } const p=(t-t0)/T; d.style.transform=`translate(-50%,${Math.min(1,Math.max(0,p))*H}px)`; if(p>=1) return fin(null); raf=requestAnimationFrame(step); };
    function fin(b){ over=true; cancelAnimationFrame(raf); const ok=b&&b.dataset.o===w.en, R0=$$(pots,'button').find(z=>z.dataset.o===w.en); $$(pots,'button').forEach(z=>z.disabled=true);
      if(ok){ sc++; $(el,'#rS').textContent=sc; $(R0,'svg').outerHTML=plant(keyOf(w.en),4); R0.classList.add('ok'); d.innerHTML=''; } else { life--; if(!miss.find(z=>z.k===w.k)) miss.push(w); if(b) b.classList.add('no'); R0.classList.add('ok'); const li=$$(el,'#rL svg'); if(li[life]) li[life].style.opacity=.2; }
      setTimeout(()=>life>0?round():over2(),ok?480:1300); }
    $$(pots,'button').forEach(b=>b.onclick=()=>{ if(!over) fin(b); }); raf=requestAnimationFrame(step); }
  function over2(){ if(!run||!A.isConnected) return; run=false; const best=sc>rec(); if(best) try{ localStorage.setItem(RK,sc); }catch(e){} X.xp(Math.min(20,sc));
    const e2=X.page("Yomg'ir tindi","So'zlar bog'i",`<div class="gsc">${CLOUD}<div class="gscore"><b>${sc}</b><span>${best?'Yangi rekord!':`Rekord: ${rec()}`}</span></div></div>${miss.length?`<h2 class="wh">Shularni yana ko'ring</h2><div class="lg">${miss.map(w=>`<div class="gm"><b>${esc(w.en)}</b><small>${esc(w.uz)}</small></div>`).join('')}</div>`:''}<button class="wbtn pri wfull" style="margin-top:16px" id="rA">Yana bir marta</button><button class="wbtn wfull" style="margin-top:10px" id="rB">Bog'ga qaytish</button>`,()=>garden(back));
    $(e2,'#rA').onclick=()=>rain(back); $(e2,'#rB').onclick=()=>garden(back); }
  setTimeout(round,300); }

/* ================= USLUB ================= */
function css(){ const o=document.getElementById('mwCss'); if(o) return; const s=document.createElement('style'); s.id='mwCss'; s.textContent=`
.wrz{--sk1:#CDE8FF;--sk2:#F3FAFF;--hl:#BFE3B4;--hl2:#A5D59A;--cl:#fff;--pk:#C99762;--pk2:#A97843;--plab:#5B3A1B}
body.dark .wrz{--sk1:#141C3A;--sk2:#27345C;--hl:#24473B;--hl2:#1C3930;--cl:#4A5A8A;--pk:#6E5034;--pk2:#523A25;--plab:#F3E3CF}
.wrz .paper.pick{-webkit-user-select:text;user-select:text;-webkit-touch-callout:none}
.wrz .paper .w{font-style:normal;cursor:pointer;border-radius:4px}
.wrz .paper .w.sv{text-decoration:underline;text-decoration-color:#2FA04E;text-decoration-thickness:2px;text-underline-offset:5px}
.wrz .paper .w.on{background:#2F6FED;color:#fff;box-shadow:0 0 0 2px #2F6FED;text-decoration:none}
.wbar{position:absolute;left:0;right:0;bottom:0;z-index:6;background:var(--wsur);border-radius:20px 20px 0 0;box-shadow:0 -10px 34px -10px rgba(18,23,43,.32);padding:16px 14px calc(14px + env(safe-area-inset-bottom,0px)) 18px;animation:mwUp .22s cubic-bezier(.2,.8,.3,1)}
@keyframes mwUp{from{transform:translateY(40px);opacity:0}}
.wb-t{display:flex;gap:2px;align-items:flex-start}.wb-t .tx{flex:1;min-width:0;max-height:34vh;overflow:auto}
.wb-t b{display:block;font-size:20px;font-weight:800;line-height:1.25;overflow-wrap:anywhere}.wb-t b.lng{font-size:15.5px;font-weight:600;line-height:1.45}
.wb-t .uz{display:block;font-size:16px;line-height:1.45;margin-top:4px;color:var(--w7)}.wb-t .wt{color:var(--w5)}.wb-t .er{display:block;font-size:14px;color:var(--w5);margin-top:4px}
.wb-t input{width:100%;height:46px;margin-top:8px;border:1.5px solid var(--wln);border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:16px;padding:0 12px}
.wbar .ib{width:44px;height:44px;border:0;background:transparent;border-radius:12px;display:grid;place-items:center;color:var(--w5);flex:none;margin-top:-8px}
.wb-b{display:flex;gap:8px;margin-top:14px;align-items:center}.wb-b .wbtn{flex:1;min-width:120px}
.wbar .alt{border:1.5px solid var(--wln);background:transparent;border-radius:14px;min-height:48px;padding:4px 13px;font-size:14.5px;font-weight:650;color:var(--wb);max-width:46%;line-height:1.2}
.seedf{position:fixed;z-index:9;width:20px;pointer-events:none}.seedf svg{width:20px}
.wrz .gstrip{width:100%;display:flex;align-items:center;gap:12px;text-align:left;border:0;border-radius:18px;padding:0 16px 0 12px;height:72px;margin:14px 0 0;background:linear-gradient(var(--sk1),var(--sk2) 68%,var(--hl) 69%,var(--hl2));box-shadow:var(--shd);overflow:hidden}
.wrz .gstrip .pl{display:flex;align-self:flex-end;margin-bottom:5px;flex:none}.wrz .gstrip .pl{align-items:flex-end}.wrz .gstrip .pl svg{width:46px;height:auto;max-height:62px;margin-right:-8px}
.wrz .gstrip .tx{flex:1;min-width:0;margin-top:-10px}.wrz .gstrip b{display:block;font-size:15.5px;font-weight:800}.wrz .gstrip small{display:block;font-size:13px;color:var(--w7);line-height:1.3}
.gp{display:block;overflow:visible}.gp.dry .gs{filter:saturate(.5) brightness(1.050)}
.wrz .gsc{position:relative;border-radius:22px;overflow:hidden;background:linear-gradient(var(--sk1),var(--sk2));padding:44px 12px 14px;margin-bottom:14px}
.wrz .cl{position:absolute;width:92px;top:10px;left:14px;opacity:.95}
.wrz .gshelf{display:grid;grid-template-columns:repeat(4,1fr);row-gap:14px;position:relative;align-items:end}
.wrz .gi{position:relative;text-align:center;padding-bottom:30px;min-width:0}
.wrz .gi:before{content:"";position:absolute;left:0;right:0;bottom:6px;height:24px;background:linear-gradient(var(--pk) 78%,var(--pk2) 79%)}
.wrz .gi:first-child:before,.wrz .gi:nth-child(4n+1):before{border-radius:6px 0 0 6px}.wrz .gi:nth-child(4n):before,.wrz .gi:last-child:before{border-radius:0 6px 6px 0}
.wrz .gi .gp{width:min(100%,76px);margin:0 auto -3px;position:relative}
.wrz .gi>span:last-child{position:absolute;left:3px;right:3px;bottom:9px;font-size:12px;font-weight:700;color:var(--plab);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:18px}
.wrz .gi .dp{position:absolute;right:10%;top:-12px;width:13px;z-index:1;animation:mwBob 1.8s ease-in-out infinite}
@keyframes mwBob{50%{transform:translateY(-4px)}}
.wrz .gi.pop .gp{animation:mwPop .5s backwards cubic-bezier(.2,1.500,.4,1)}@keyframes mwPop{from{transform:scale(.6) translateY(20px);opacity:0}}
.wrz .gemp{text-align:center;padding:6px 8px}.wrz .gemp b{font-size:19px;font-weight:800}.wrz .gemp p{font-size:15px;line-height:1.55;color:var(--w7);margin:8px 0 18px}
.wrz .grain{width:100%;display:flex;align-items:center;gap:14px;text-align:left;border:0;border-radius:18px;margin-top:12px;padding:14px 16px;background:linear-gradient(100deg,#1E3C78,#3E7FD9);color:#fff}.wrz .grain:disabled{opacity:.55;cursor:default}
.wrz .grain b{display:block;font-size:16px;font-weight:800}.wrz .grain small{display:block;font-size:13px;opacity:.9;margin-top:1px}.wrz .ri{display:flex;flex:none}.wrz .ri svg{width:18px}.wrz .ri svg+svg{width:12px;margin:9px 0 0 -1px;opacity:.75}
.wrz .gn{font-weight:600;color:var(--wok);font-size:13px;margin-left:6px}
.wrz .gw+.gw{box-shadow:inset 0 1px 0 var(--wln)}.wrz .gw summary{display:flex;align-items:center;gap:12px;padding:9px 14px;cursor:pointer;list-style:none}.wrz .gw summary::-webkit-details-marker{display:none}
.wrz .mpl{width:36px;flex:none}.wrz .mpl svg{width:36px}.wrz .gw .tx{min-width:0;flex:1}.wrz .gw b,.wrz .gm b{display:block;font-size:15.5px;font-weight:700;overflow-wrap:anywhere}.wrz .gw small,.wrz .gm small{display:block;font-size:13.5px;color:var(--w5);line-height:1.4}
.wrz .gd{padding:0 14px 12px 62px}.wrz .gd p{font-family:'Literata',Georgia,serif;font-size:14.5px;line-height:1.55;margin:0 0 6px;color:var(--w7)}
.wrz .gd div{display:flex;gap:18px}.wrz .gd button{border:0;background:transparent;color:var(--wb);font-weight:700;font-size:14px;display:flex;align-items:center;gap:5px;min-height:44px;padding:0}.wrz .gd button[data-d]{color:#D43D46}
.wrz mark{background:rgba(47,160,78,.22);color:inherit;border-radius:4px;padding:0 2px;font-weight:700}
.wrz .gm{padding:12px 16px}.wrz .gm+.gm{box-shadow:inset 0 1px 0 var(--wln)}
.wrz .gprog{height:6px;border-radius:6px;background:var(--wln);overflow:hidden;margin:-6px 0 12px}.wrz .gprog i{display:block;height:100%;background:#3B9DF8;border-radius:6px}
.wrz .gsc.one{height:188px;padding:0;margin-bottom:12px;background:radial-gradient(120% 70px at 50% 100%,var(--hl2) 98%,transparent),radial-gradient(90% 96px at 14% 104%,var(--hl) 98%,transparent),linear-gradient(var(--sk1),var(--sk2))}
.wrz .gsc.one .cl{left:50%;margin-left:-46px;top:6px}.wrz .pw{position:absolute;left:50%;bottom:10px;width:112px;margin-left:-56px;transform-origin:50% 100%}
.wrz .fall{position:absolute;left:50%;top:-14px;width:18px;margin-left:-9px;animation:mwFall .43s cubic-bezier(.6,0,1,.8) forwards}@keyframes mwFall{from{transform:translateY(-6px);opacity:.4}to{transform:translateY(62px) scale(.8);opacity:1}}
.wrz .pw.grow{animation:mwGrow .55s cubic-bezier(.2,1.600,.4,1)}@keyframes mwGrow{0%{transform:scale(.86,.8)}60%{transform:scale(1.080,1.100)}}
.wrz .pw.sad{animation:mwSad .4s}@keyframes mwSad{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
.wrz .gl{margin:0;text-align:center;font-size:14px;font-weight:600;color:var(--w5)}.wrz .gq h3{margin:4px 0 14px;text-align:center;font-size:24px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}.wrz .gq h3.lng{font-size:17px;font-weight:650;line-height:1.5}
.wrz .gsen{font-family:'Literata',Georgia,serif;font-size:17px;line-height:1.6;text-align:center;margin:6px 0 14px}.wrz .gapx{display:inline-block;width:76px;border-bottom:2.500px solid var(--wb);margin:0 3px}
.wrz .gopts{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wrz .gopts.col{grid-template-columns:1fr}
.wrz .gopts button{min-height:62px;border:1.5px solid var(--wln);border-radius:16px;background:var(--wsur);font-size:15.5px;font-weight:650;line-height:1.3;padding:8px 10px;overflow-wrap:anywhere}.wrz .gopts.col button{text-align:left;font-size:14.5px;font-weight:500;padding:10px 14px}
.wrz .gopts .ok{background:#DDF5E3;border-color:#2FA04E;color:#14532D}.wrz .gopts .no{background:#FDE4E4;border-color:#E5484D;color:#7F1D1D}
.wrz .gans{margin-top:14px;background:var(--wsoft);border-radius:16px;padding:14px 16px;font-size:15px;line-height:1.5}.wrz .gans p{font-family:'Literata',Georgia,serif;font-size:14.5px;margin:6px 0 0}.wrz .gans .wbtn{margin-top:12px}
.wrz .gslot{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:16px}.wrz .gslot i{font-style:normal;min-width:24px;height:38px;border-bottom:3px solid var(--wln);font-size:22px;font-weight:800;text-align:center;line-height:36px}.wrz .gslot.ws i{min-width:44px;font-size:16px;font-weight:700;padding:0 4px}.wrz .gslot .f{border-color:#2FA04E}
.wrz .gtl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.wrz .gtl button{min-width:46px;height:48px;border:0;border-radius:13px;background:var(--wsur);box-shadow:0 3px 0 var(--wln),0 0 0 1.5px var(--wln);font-size:19px;font-weight:750;padding:0 10px}.wrz .gtl.ws button{font-size:15.5px;padding:0 14px}
.wrz .shk{animation:mwSh .3s;background:#FDE4E4!important;color:#7F1D1D!important}@keyframes mwSh{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.wrz .gskip{display:block;margin:14px auto 0;border:0;background:transparent;color:var(--w5);font-weight:650;font-size:14.5px;min-height:44px;padding:0 14px}.wrz .gskip[hidden]{display:none}
.wrz .grn{position:relative;height:min(640px,calc(100dvh - 124px));min-height:300px;border-radius:22px;overflow:hidden;background:linear-gradient(#9CC4EE,#DCEEFF 74%,var(--hl) 74.500%,var(--hl2))}body.dark .wrz .grn{background:linear-gradient(#0F1733,#2A3966 74%,var(--hl) 74.500%,var(--hl2))}
.wrz .grn .cl{left:50%;margin-left:-70px;width:140px;top:2px;z-index:1}.wrz .hud{position:absolute;left:16px;right:16px;top:12px;display:flex;justify-content:space-between;z-index:2}.wrz .hud b{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums}.wrz .hud span{display:flex}.wrz .hud svg{width:15px;margin-left:4px}
.wrz .rd{position:absolute;left:50%;top:70px;width:min(78%,300px);transform:translate(-50%,0)}.wrz .rd span{display:block;background:#2F7FE6;color:#fff;font-weight:750;font-size:17px;line-height:1.3;text-align:center;padding:13px 16px;border-radius:26px 26px 26px 26px;box-shadow:0 10px 20px -10px rgba(10,40,90,.6)}.wrz .rd span:before{content:"";position:absolute;left:50%;top:-9px;width:22px;height:22px;margin-left:-11px;background:#2F7FE6;transform:rotate(45deg);border-radius:4px 0 0 0;z-index:-1}
.wrz .rp{position:absolute;left:6px;right:6px;bottom:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-items:end}.wrz .rp button{border:0;background:transparent;padding:0;min-width:0}.wrz .rp .gp{width:min(82%,104px);max-height:22vh;margin:0 auto -4px}.wrz .rp span{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:13px;background:var(--wsur);font-size:14.5px;font-weight:750;line-height:1.2;padding:4px 6px;overflow-wrap:anywhere;box-shadow:var(--shd);position:relative}
.wrz .rp .ok span{background:#2FA04E;color:#fff}.wrz .rp .no span{background:#E5484D;color:#fff}.wrz .rp .ok .gp{animation:mwGrow .5s}
.wrz .gscore{text-align:center;padding:8px 0 20px}.wrz .gscore b{display:block;font-size:64px;font-weight:800;line-height:1}.wrz .gscore span{font-size:15px;font-weight:700;color:var(--w7)}
@media (min-width:700px){ .wrz .gshelf{grid-template-columns:repeat(8,1fr)}.wrz .gi:nth-child(4n+1):before,.wrz .gi:nth-child(4n):before{border-radius:0}.wrz .gi:first-child:before{border-radius:6px 0 0 6px}.wrz .gi:last-child:before{border-radius:0 6px 6px 0}
 .wbar{left:50%;right:auto;width:560px;margin-left:-280px;bottom:20px;border-radius:20px;padding-bottom:16px} .wrz .gopts{grid-template-columns:1fr 1fr} }
@media (max-height:700px){ .wrz .gsc.one{height:150px}.wrz .pw{width:92px;margin-left:-46px} }
@media (max-height:500px){ .wrz .gsc.one{height:104px}.wrz .pw{width:72px;margin-left:-36px} .wrz .gopts:not(.col){grid-template-columns:repeat(4,1fr)}.wrz .gopts button{min-height:50px}.wrz .rd{top:44px}.wrz .grn{height:calc(100dvh - 90px);min-height:250px}.wrz .rp .gp{max-height:70px} }
@media (prefers-reduced-motion:reduce){ .wbar,.wrz .gi .dp,.wrz .gi.pop .gp,.wrz .pw,.wrz .fall,.wrz .shk{animation:none!important} }
`; document.head.appendChild(s); }

window.WDMLWords={init,attach,strip,garden,count:()=>list().length,due:()=>due().length,_:{add,list,lemma,phraseAt,plant,grade,get D(){return D;}}};
})();
