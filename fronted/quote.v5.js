/* =====================================================================
   Iqtibos rasmi (v5) — «Adabiyot» o'quvchisida belgilangan matndan rasm.
   v2: kitob sahifasi 3D (egilgan varaq, muqova orasidagi soya, yorug'lik),
   marker va qalam belgilari qo'lda chizilgandek — notekis, qiyshiq, bosimi o'zgaruvchan.
   v5: ichki dialog qo'shtirnoqlari ‘…’ ga aylanadi, oxiridagi vergul olinadi.
   v4: yarim belgilangan ichki qo'shtirnoqlar olib tashlanadi.
   v3: sahifa raqami haqiqiy: bob sahifalarga bo'linadi, tanlangan joy tushgan sahifa va uning raqami chiqadi.
   ---------------------------------------------------------------------
   WDQuote.open(Q) — Q: {text, author, title, retold, chap:{n,title},
     paras:[...], p0,o0,p1,o1 (tanlov xatboshi/belgi o'rni), page, wpp, bleed}
   Rasmda faqat inglizcha matn va asar ma'lumoti bo'ladi — ilova nomi yo'q.
   Hammasi brauzerda (canvas) chiziladi. Ulashish: PNG yuklab olish,
   tizim «Ulashish» oynasi, Telegram hikoyasi va Drop AI botga yuborish
   (lit-share funksiyasi).
   ===================================================================== */
(function(){
'use strict';
if(window.WDQuote) return;

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=m=>{ try{ window.showToast?showToast(m,(window.IC&&IC.info)||''):console.log(m); }catch(e){} };
const TG=()=>{ const W=window.Telegram&&window.Telegram.WebApp; return W&&W.initData?W:null; };
const tgAtLeast=v=>{ const W=TG(); try{ return !!(W&&W.isVersionAtLeast&&W.isVersionAtLeast(v)); }catch(e){ return false; } };

/* ---------- shriftlar (namuna rasmlardagi shriftlarga eng yaqin ochiq shriftlar) ---------- */
// Tinos = Times New Roman, Gelasio = Georgia, Arimo = Arial (o'lchamlari bir xil)
const FONT_CSS='https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400&family=Gelasio:ital,wght@0,400;0,700;1,400&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Sorts+Mill+Goudy:ital@0;1&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Arimo:ital,wght@0,400;0,700;1,400&display=swap';
const FACES=['400 20px Tinos','700 20px Gelasio','400 20px Gelasio','400 20px "Libre Baskerville"','400 20px "Sorts Mill Goudy"','400 20px "Source Serif 4"','400 20px "EB Garamond"','400 20px Arimo','700 20px Arimo','italic 400 20px Arimo'];
let fontsP=null;
function fontsReady(){
  if(fontsP) return fontsP;
  if(!document.getElementById('wqFonts')){ const l=document.createElement('link'); l.id='wqFonts'; l.rel='stylesheet'; l.href=FONT_CSS; document.head.appendChild(l); }
  const t=new Promise(r=>setTimeout(r,6000));
  fontsP=Promise.race([t,new Promise(r=>{ const l=document.getElementById('wqFonts');
    const go=()=>Promise.all(FACES.map(f=>document.fonts.load(f,'Aa“”').catch(()=>{}))).then(r);
    if(l.sheet) go(); else { l.addEventListener('load',go); l.addEventListener('error',r); } })]);
  return fontsP;
}
const F={
  tinos:(s,st)=>`${st||''} 400 ${s}px Tinos, "Times New Roman", Times, serif`,
  gel:(s,st,w)=>`${st||''} ${w||400} ${s}px Gelasio, Georgia, serif`,
  bask:(s,st,w)=>`${st||''} ${w||400} ${s}px "Libre Baskerville", Baskerville, Georgia, serif`,
  goudy:(s,st)=>`${st||''} 400 ${s}px "Sorts Mill Goudy", "Goudy Old Style", Garamond, serif`,
  src:(s,st)=>`${st||''} 400 ${s}px "Source Serif 4", "Source Serif Pro", Georgia, serif`,
  gara:(s,st,w)=>`${st||''} ${w||400} ${s}px "EB Garamond", Garamond, "Times New Roman", serif`,
  ari:(s,st,w)=>`${st||''} ${w||400} ${s}px Arimo, Arial, Helvetica, sans-serif`
};

/* ---------- yordamchilar ---------- */
function seeded(str){ let h=1779033703^str.length; for(let i=0;i<str.length;i++){ h=Math.imul(h^str.charCodeAt(i),3432918353); h=h<<13|h>>>19; }
  return ()=>{ h=Math.imul(h^h>>>16,2246822507); h=Math.imul(h^h>>>13,3266489909); return ((h^=h>>>16)>>>0)/4294967296; }; }
function clean(t){ return String(t||'').replace(/\s+/g,' ').trim(); }
function stripQ(t){ t=clean(t); const m=t.match(/^["“”'‘’]+(.*?)["“”'‘’]+$/); if(m&&m[1].length>3) t=m[1];
  // yarmi belgilangan ichki iqtibos: ochilib yopilmagan qo'shtirnoqlarni olib tashlaymiz
  if((t.match(/“/g)||[]).length!==(t.match(/”/g)||[]).length) t=t.replace(/[“”]/g,'');
  if(((t.match(/"/g)||[]).length)%2) t=t.replace(/"/g,'');
  // ichki dialog: tashqi qo'shtirnoq bilan to'qnashmasin — “…” → ‘…’ (kitob qoidasi)
  t=t.replace(/“/g,'‘').replace(/”/g,'’').replace(/"([^"]*)"/g,'‘$1’');
  // iqtibos oxirida qolgan vergul, nuqtali vergul, tire
  t=t.replace(/[\s,;:—–-]+$/,'');
  return clean(t); }
function wordsOf(t){ return clean(t).split(' ').filter(Boolean).length; }
// matn → so'zlar (belgilangan qism, xatboshi boshi bilan)
function toks(text,o){ o=o||{}; return clean(text).split(' ').filter(Boolean).map((w,i)=>({w,sel:!!o.sel,ps:i===0&&!!o.ps,ind:i===0&&!!o.ind})); }
function setFont(ctx,f){ ctx.font=f; }

// so'zlarni qatorlarga bo'lish (ochko'z usul), xatboshi boshida yangi qator
function wrap(ctx,list,maxW,indent){
  const sp=ctx.measureText(' ').width; const lines=[]; let cur=null;
  const nl=ind=>{ if(cur) cur.end=cur.end||false; cur={t:[],w:0,ind:ind?indent||0:0,end:false}; lines.push(cur); };
  for(const k of list){
    k.tw=ctx.measureText(k.w).width;
    if(!cur){ nl(k.ind); }
    else if(k.ps&&cur.t.length){ cur.end=true; nl(k.ind); }
    const add=(cur.t.length?sp:0)+k.tw;
    if(cur.t.length&&cur.ind+cur.w+add>maxW+0.5){ nl(false); }
    if(!cur.t.length&&k.tw>maxW-cur.ind){ // bitta so'z qatordan uzun — harflab bo'lamiz
      let s=k.w; while(s.length){ let n=s.length; while(n>1&&ctx.measureText(s.slice(0,n)).width>maxW-cur.ind) n--;
        const part={...k,w:s.slice(0,n)}; part.tw=ctx.measureText(part.w).width; cur.t.push(part); cur.w=part.tw; s=s.slice(n); if(s.length) nl(false); }
      continue;
    }
    cur.t.push(k); cur.w+=add;
  }
  if(cur) cur.end=true;
  return {lines,sp};
}
// qatorlarni muvozanatlash: qator soni o'zgarmasin, eng tor kenglik (text-wrap: balance kabi)
function balanced(ctx,list,maxW){
  let r=wrap(ctx,list,maxW); const n=r.lines.length; if(n<2) return {...r,mw:maxW};
  let lo=maxW*0.45, hi=maxW, best=r;
  for(let k=0;k<12;k++){ const mid=(lo+hi)/2; const t=wrap(ctx,list.map(x=>({...x})),mid); if(t.lines.length<=n){ hi=mid; best=t; } else lo=mid; }
  return {...best,mw:hi};
}
// qator so'zlarining x o'rinlari (justify, center, left)
function place(L,x,maxW,align,sp){
  const n=L.t.length, ww=L.t.reduce((a,k)=>a+k.tw,0); let gap=sp, x0=x+L.ind;
  if(align==='justify'&&!L.end&&n>1){ const g=(maxW-L.ind-ww)/(n-1); if(g<sp*3.2) gap=g; }
  else if(align==='center') x0=x+(maxW-L.w)/2;
  else if(align==='right') x0=x+maxW-L.w;
  let cx=x0; return L.t.map(k=>{ const p={k,x:cx,w:k.tw}; cx+=k.tw+gap; return p; });
}
function drawLines(ctx,lines,x,y,maxW,L,align,sp,base){
  const out=[]; lines.forEach((ln,i)=>{ const by=y+i*L+base; const ps=place(ln,x,maxW,align,sp); ps.forEach(p=>ctx.fillText(p.k.w,p.x,by)); out.push({by,ps}); }); return out;
}
// bir nechta uslubdagi qator (muallif qalin, manba kursiv kulrang...)
function rich(ctx,segs,maxW){
  const items=[]; segs.forEach(sg=>{ String(sg.t).split(/(\s+)/).forEach(p=>{ if(p==='') return; items.push({t:p,f:sg.f,c:sg.c,sp:/^\s+$/.test(p),nb:sg.nb}); }); });
  const lines=[]; let cur={it:[],w:0}; lines.push(cur);
  items.forEach(it=>{ ctx.font=it.f; it.w=ctx.measureText(it.sp?' ':it.t).width; if(it.sp) it.t=' ';
    if(!it.sp&&cur.w+it.w>maxW&&cur.it.length){ while(cur.it.length&&cur.it[cur.it.length-1].sp){ cur.w-=cur.it.pop().w; } cur={it:[],w:0}; lines.push(cur); }
    if(it.sp&&!cur.it.length) return; cur.it.push(it); cur.w+=it.w; });
  lines.forEach(l=>{ while(l.it.length&&l.it[l.it.length-1].sp) l.w-=l.it.pop().w; });
  return lines.filter(l=>l.it.length);
}
function drawRich(ctx,lines,x,y,maxW,L,align,base){ lines.forEach((ln,i)=>{ let cx=align==='center'?x+(maxW-ln.w)/2:align==='right'?x+maxW-ln.w:x; const by=y+i*L+base;
  ln.it.forEach(it=>{ ctx.font=it.f; ctx.fillStyle=it.c; if(!it.sp) ctx.fillText(it.t,cx,by); cx+=it.w; }); }); }
function spaced(ctx,t,x,y,ls,align){ // harflar oralig'i bilan (sarlavha)
  const ws=[...t].map(ch=>ctx.measureText(ch).width); const tw=ws.reduce((a,b)=>a+b,0)+ls*(ws.length-1);
  let cx=align==='center'?x-tw/2:align==='right'?x-tw:x; [...t].forEach((ch,i)=>{ ctx.fillText(ch,cx,y); cx+=ws[i]+ls; }); return tw; }

/* ---------- qog'oz, marker, qalam ---------- */
const noiseCache={};
function noise(alpha){ const k=alpha; if(noiseCache[k]) return noiseCache[k]; const c=document.createElement('canvas'); c.width=c.height=192; const x=c.getContext('2d');
  const d=x.createImageData(192,192); const r=seeded('paper'+k); for(let i=0;i<d.data.length;i+=4){ const v=110+r()*140; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=255*alpha*(0.4+r()*0.6); } x.putImageData(d,0,0); return noiseCache[k]=c; }
function paper(ctx,W,H,o){
  ctx.fillStyle=o.base; ctx.fillRect(0,0,W,H);
  if(o.grad){ const g=ctx.createLinearGradient(0,0,W,H); g.addColorStop(0,o.grad[0]); g.addColorStop(1,o.grad[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
  if(o.noise){ ctx.save(); ctx.globalCompositeOperation='multiply'; ctx.fillStyle=ctx.createPattern(noise(o.noise),'repeat'); ctx.fillRect(0,0,W,H); ctx.restore(); }
  if(o.fiber){ const r=seeded('fiber'+W+H); ctx.save(); ctx.globalAlpha=o.fiber; ctx.strokeStyle='#7d7465'; ctx.lineWidth=1;
    for(let i=0;i<W*H/9000;i++){ const x=r()*W,y=r()*H,a=r()*Math.PI,l=4+r()*14; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l); ctx.stroke(); } ctx.restore(); }
  if(o.vig){ const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.35,W/2,H/2,Math.hypot(W,H)*0.62); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,`rgba(40,30,20,${o.vig})`); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); }
}
// orqa sahifadan sizib o'tgan matn (ko'zgu aksida, xira)
function bleed(ctx,W,H,text,font,s,L,mx,top,alpha){
  if(!text) return; const k=0.4, B=document.createElement('canvas'); B.width=Math.ceil(W*k); B.height=Math.ceil(H*k); const b=B.getContext('2d');
  b.scale(k,k); b.font=font(s); b.fillStyle='#000'; const {lines,sp}=wrap(b,toks(text),W-2*mx);
  const n=Math.floor((H-top-L)/L); drawLines(b,lines.slice(0,n),mx,top,W-2*mx,L,'justify',sp,(L-s)/2+0.8*s);
  // kichik o'lchamda chizib kattalashtiramiz — tabiiy xiralik, filtrsiz (tez)
  ctx.save(); ctx.translate(W,0); ctx.scale(-1,1); ctx.globalAlpha=alpha; ctx.imageSmoothingQuality='high'; ctx.drawImage(B,0,0,W,H); ctx.restore(); }
/* ---------- qo'lda chizilgan belgilar ---------- */
// sekin o'zgaruvchi tebranish: qo'l titrashi, bosim, chiziqning og'ishi
function wob(rnd,amp,k){ k=k||3; const fs=[]; let nm=0; for(let i=0;i<k;i++){ const a=1/(i+1); nm+=a; fs.push([(0.6+rnd()*1.4)*Math.pow(2.3,i),rnd()*6.283,a]); }
  return t=>amp*fs.reduce((v,f)=>v+f[2]*Math.sin(f[0]*t*6.283+f[1]),0)/nm; }
function layer(W,H){ const c=document.createElement('canvas'); c.width=Math.ceil(W); c.height=Math.ceil(H); return c; }
// marker: qiya uchli (chisel) uch, yuqori-pastki qirra notekis, qator bo'ylab og'adi, ba'zan kech boshlanadi yoki so'zdan oshib ketadi,
// ikki marta o'tilgan joy to'qroq, boshida siyoh yig'iladi, ichida och chiziqlar (quruq marker izi)
function hiHuman(L,x,by,w,s,rgb,rnd){
  const col=a=>`rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
  const late=rnd()<0.22?s*(0.12+rnd()*0.3):0;
  const sx=x-s*(0.04+rnd()*0.24)+late, ex=x+w+s*(-0.14+rnd()*0.46);
  const len=Math.max(s,ex-sx), yc=by-0.31*s+(rnd()-0.5)*s*0.18, drift=(rnd()-0.5)*s*0.26, hh=s*(0.48+rnd()*0.08);
  const tw=wob(rnd,s*0.055,3), bw=wob(rnd,s*0.055,3), pw=wob(rnd,0.13,2), u=t=>t*len/(s*7);
  const tip=s*(0.12+rnd()*0.14), n=Math.max(10,Math.ceil(len/8)); const top=[],bot=[];
  for(let i=0;i<=n;i++){ const t=i/n, xx=sx+len*t, yy=yc+drift*(t-0.5), h=hh*(1+pw(u(t)));
    top.push([xx,yy-h+tw(u(t))+(rnd()-0.5)*s*0.012]); bot.push([xx,yy+h+bw(u(t))+(rnd()-0.5)*s*0.012]); }
  top[0][0]+=tip; bot[n][0]-=tip*(0.4+rnd()*0.6);
  L.save(); L.fillStyle=col(0.5);
  L.beginPath(); L.moveTo(top[0][0],top[0][1]); top.forEach(q=>L.lineTo(q[0],q[1])); for(let i=n;i>=0;i--) L.lineTo(bot[i][0],bot[i][1]); L.closePath(); L.fill();
  if(rnd()<0.75){ const a=Math.floor(rnd()*n*0.55), b=Math.min(n,a+Math.max(2,Math.floor(n*(0.15+rnd()*0.4)))), o1=s*(0.02+rnd()*0.06)*(rnd()<0.5?1:-1);
    L.beginPath(); for(let i=a;i<=b;i++) L.lineTo(top[i][0],top[i][1]+o1); for(let i=b;i>=a;i--) L.lineTo(bot[i][0],bot[i][1]+o1); L.closePath(); L.fillStyle=col(0.2); L.fill(); }
  L.fillStyle=col(0.16); L.beginPath(); L.ellipse(sx+tip*0.7,yc-drift*0.5,s*0.14,hh*0.92,-0.15,0,6.283); L.fill();
  L.strokeStyle=col(0.16); L.lineWidth=s*0.03; [top,bot].forEach(e=>{ L.beginPath(); e.forEach((q,i)=>i?L.lineTo(q[0],q[1]):L.moveTo(q[0],q[1])); L.stroke(); });
  L.globalCompositeOperation='destination-out'; const k=2+Math.floor(rnd()*4);
  for(let j=0;j<k;j++){ const off=(rnd()-0.5)*hh*1.5, i0=Math.floor(rnd()*0.35*n), i1=Math.floor((0.5+rnd()*0.5)*n);
    L.strokeStyle=`rgba(0,0,0,${0.1+rnd()*0.2})`; L.lineWidth=s*(0.012+rnd()*0.03); L.beginPath();
    for(let i=i0;i<=i1;i++){ const t=i/n, xx=sx+len*t, yy=yc+drift*(t-0.5)+off+tw(u(t))*0.5; i===i0?L.moveTo(xx,yy):L.lineTo(xx,yy); } L.stroke(); }
  L.restore(); }
// qo'lda tortilgan chiziq nuqtalari: egilish, sekin tebranish va mayda titrash
function hand(rnd,x0,y0,x1,y1,s,o){ o=o||{}; const len=Math.hypot(x1-x0,y1-y0)||1, n=Math.max(6,Math.ceil(len/5)), nx=-(y1-y0)/len, ny=(x1-x0)/len;
  const bow=(rnd()-0.5)*(o.bow||s*0.12), lw=wob(rnd,o.wob||s*0.04,3), tr=o.trem||s*0.01; const out=[];
  for(let i=0;i<=n;i++){ const t=i/n, d=bow*Math.sin(Math.PI*t)+lw(t*len/(s*5))+(rnd()-0.5)*tr; out.push([x0+(x1-x0)*t+nx*d,y0+(y1-y0)*t+ny*d]); } return out; }
// siyoh chizig'i: bosim bilan qalinligi o'zgaradi, boshi to'mtoq, oxiri ingichkalashadi
function ink(L,pts,w,rnd){ const pr=wob(rnd,0.3,2), n=pts.length; L.save(); L.lineCap='round'; L.lineJoin='round'; L.strokeStyle='#1b1d2a';
  for(let i=0;i<n-1;i++){ const t=i/(n-1), tp=Math.min(1,t/0.05+0.55,(1-t)/0.14+0.12); L.lineWidth=Math.max(0.7,w*(1+pr(t*3))*tp);
    L.beginPath(); L.moveTo(pts[i][0],pts[i][1]); L.lineTo(pts[i+1][0],pts[i+1][1]); L.stroke(); } L.restore(); }
function underHuman(L,x,by,w,s,rnd,last){ const y=by+s*(0.15+rnd()*0.1);
  const x0=x-s*(rnd()*0.4-0.08), x1=x+w*(last&&rnd()<0.4?0.7+rnd()*0.25:1)+s*(rnd()*0.55-0.25), y1=y+(rnd()-0.5)*s*0.22;
  const pts=hand(rnd,x0,y,x1,y1,s,{bow:s*0.12,wob:s*0.035,trem:s*0.012});
  if(rnd()<0.6){ const e=pts[pts.length-1]; pts.push([e[0]+s*0.1,e[1]-s*(0.04+rnd()*0.12)]); }
  ink(L,pts,Math.max(1.4,s*0.05),rnd);
  if(rnd()<0.3){ const a=Math.floor(pts.length*rnd()*0.4), b=Math.min(pts.length,a+Math.floor(pts.length*(0.25+rnd()*0.4))); ink(L,pts.slice(a,b).map(q=>[q[0]+(rnd()-0.5),q[1]+s*(0.02+rnd()*0.03)]),Math.max(1.1,s*0.035),rnd); } }
function bracketHuman(L,side,x,y0,y1,s,rnd){ const d=side==='l'?1:-1, lean=(rnd()-0.5)*s*0.4;
  const h1=s*(0.28+rnd()*0.32), h2=s*(0.22+rnd()*0.38), ty=y0+(rnd()-0.5)*s*0.25, by=y1+(rnd()-0.5)*s*0.3, xt=x+(rnd()-0.5)*s*0.12, xb=x+lean;
  let pts=hand(rnd,xt+d*h1,ty+(rnd()-0.5)*s*0.14,xt+d*s*0.07,ty,s,{bow:s*0.06,wob:s*0.02});
  pts.push([xt+d*s*0.015,ty+s*0.05]); pts=pts.concat(hand(rnd,xt,ty+s*0.11,xb,by-s*0.09,s,{bow:s*0.22,wob:s*0.05,trem:s*0.014}));
  pts.push([xb+d*s*0.025,by]); if(rnd()<0.3) pts.push([xb-d*s*0.02,by+s*0.12],[xb+d*s*0.06,by+s*0.03]);
  pts=pts.concat(hand(rnd,xb+d*s*0.08,by+s*0.01,xb+d*h2,by+(rnd()-0.5)*s*0.16,s,{bow:s*0.05,wob:s*0.02}));
  ink(L,pts,Math.max(1.7,s*0.068),rnd);
  if(rnd()<0.35){ const m=hand(rnd,xt+(rnd()-0.5)*s*0.06,ty+(y1-y0)*0.08,xb+(rnd()-0.5)*s*0.06,ty+(y1-y0)*(0.45+rnd()*0.4),s,{bow:s*0.16,wob:s*0.05}); ink(L,m,Math.max(1.1,s*0.042),rnd); } }
// qatlamni sahifaga: marker — multiply, siyoh — biroz shaffof
function put(c,Lc,W,H,mode,alpha){ c.save(); c.globalCompositeOperation=mode||'multiply'; c.globalAlpha=alpha||1; c.drawImage(Lc,0,0,W,H); c.restore(); }

/* ---------- haqiqiy kitob: egilgan varaq, muqova orasidagi soya, yorug'lik ---------- */
// o: {spine:'l'|'r'|null, curl, lift, persp, rot, base}
function bookWarp(src,W,H,o,rnd){
  const st=2, r=o.curl||0, c0=0.2;
  const A=layer(W,H), a=A.getContext('2d'); a.fillStyle=o.base; a.fillRect(0,0,W,H);
  if(!o.spine){ a.drawImage(src,0,0); }
  else for(let sx=0;sx<W;sx+=st){ // ustunlar: muqova tomonga yaqin joy qisqaradi (egilish), kattalashadi va ko'tariladi
    const f=us=>{ const z=r?Math.max(0,1-us/r):0; return us+c0*r*z*z; };
    const us0=(o.spine==='r'?W-sx-st:sx)/W, us1=us0+st/W, d0=f(us0)*W, d1=f(us1)*W;
    const z=r?Math.max(0,1-us0/r):0, k=1+(o.lift||0.012)*z*z*z, dy=-H*0.003*z*z;
    const X=o.spine==='r'?W-d1:d0; a.drawImage(src,sx,0,st,H,X,H/2-H/2*k+dy,Math.max(0.6,d1-d0)+0.7,H*k); }
  const B=layer(W,H), b=B.getContext('2d'); b.fillStyle=o.base; b.fillRect(0,0,W,H); const p=o.persp||0;
  for(let y=0;y<H;y+=st){ const sr=1-p*(1-y/H)*2; b.drawImage(A,0,y,W,st,(W-W*sr)/2,y,W*sr,st+0.7); }
  const C=layer(W,H), c=C.getContext('2d'); c.fillStyle=o.base; c.fillRect(0,0,W,H);
  c.save(); c.translate(W/2,H/2); c.rotate(o.rot||0); c.scale(1.022,1.022); try{ c.filter='blur(0.45px)'; }catch(e){} c.drawImage(B,-W/2,-H/2); c.restore();
  // yorug'lik: muqova orasidagi chuqur soya, egilgan joyda yaltirash, notekis yoritish
  if(o.spine){ const L0=o.spine==='l'?0:W, d=o.spine==='l'?1:-1, g=c.createLinearGradient(L0,0,L0+d*W*0.32,0);
    g.addColorStop(0,'rgba(18,12,6,.85)'); g.addColorStop(0.012,'rgba(25,18,10,.6)'); g.addColorStop(0.04,'rgba(30,22,14,.32)'); g.addColorStop(0.1,'rgba(40,30,20,.14)'); g.addColorStop(0.28,'rgba(40,30,20,.04)'); g.addColorStop(1,'rgba(0,0,0,0)');
    c.save(); c.globalCompositeOperation='multiply'; c.fillStyle=g; c.fillRect(0,0,W,H); c.restore();
    const hx=L0+d*W*(0.12+rnd()*0.03), g2=c.createLinearGradient(hx-W*0.05,0,hx+W*0.05,0); g2.addColorStop(0,'rgba(255,255,255,0)'); g2.addColorStop(0.5,'rgba(255,252,245,.14)'); g2.addColorStop(1,'rgba(255,255,255,0)');
    c.save(); c.globalCompositeOperation='screen'; c.fillStyle=g2; c.fillRect(0,0,W,H); c.restore(); }
  const lx=o.spine==='r'?W*0.1:W*0.9, g3=c.createRadialGradient(lx,-H*0.1,H*0.1,lx,-H*0.1,H*1.35); g3.addColorStop(0,'rgba(255,250,240,.10)'); g3.addColorStop(1,'rgba(255,250,240,0)');
  c.save(); c.globalCompositeOperation='screen'; c.fillStyle=g3; c.fillRect(0,0,W,H); c.restore();
  const g4=c.createLinearGradient(0,0,0,H); g4.addColorStop(0,'rgba(0,0,0,0)'); g4.addColorStop(0.7,'rgba(50,40,30,.04)'); g4.addColorStop(1,'rgba(50,40,30,.13)');
  const g5=c.createRadialGradient(W/2,H*0.45,Math.min(W,H)*0.45,W/2,H*0.45,Math.hypot(W,H)*0.6); g5.addColorStop(0,'rgba(0,0,0,0)'); g5.addColorStop(1,'rgba(40,30,20,.14)');
  c.save(); c.globalCompositeOperation='multiply'; c.fillStyle=g4; c.fillRect(0,0,W,H); c.fillStyle=g5; c.fillRect(0,0,W,H); c.restore();
  c.save(); c.globalCompositeOperation='multiply'; c.fillStyle=c.createPattern(noise(0.07),'repeat'); c.fillRect(0,0,W,H); c.restore();
  return C; }

/* ---------- asar ma'lumoti (rasm ostidagi imzo) ---------- */
function src(Q,mode){ const work=Q.title+(Q.retold?' (retold)':''); if(mode==='author'&&!Q.retold) return '';
  return mode==='chapter'&&Q.chap&&Q.chap.n?`${work}, Chapter ${Q.chap.n}`:work; }

/* ---------- uslublar ---------- */
// har biri: plan(Q,opt,ctx) → {W,H,draw(ctx)} yoki null (matn sig'masa)
const TPL=[];
const defT=o=>TPL.push(o);

// 1. Oddiy — oq fon, Times, markazda; pastda "-Muallif"
defT({id:'plain',name:'Oddiy',hint:'Qisqa fikrlar uchun',
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1470,H=820, mx=120, txt='“'+Q.q+'”', s0=src(Q,opt.attr);
    const attr='-'+Q.author+(s0?', '+s0:'');
    for(let s=86;s>=42;s-=2){ ctx.font=F.tinos(s); const r=balanced(ctx,toks(txt),W-2*mx); const L=s*1.2;
      const ar=rich(ctx,[{t:attr,f:F.tinos(s*0.96),c:'#111'}],W-2*mx); const gh=s*1.15, h=r.lines.length*L+gh+ar.length*L;
      if(h<=H-2*64&&r.lines.length<=6) return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-h)/2-s*0.08; c.fillStyle='#111'; c.font=F.tinos(s);
        drawLines(c,r.lines,(W-r.mw)/2,y,r.mw,L,'center',r.sp,(L-s)/2+0.8*s); drawRich(c,ar,mx,y+r.lines.length*L+gh,W-2*mx,L,'center',(L-s)/2+0.8*s); }}; }
    return null; } });

// 2. Portret — Georgia, katta, chapga tekislangan; "—  Muallif" kulrang sans
defT({id:'portrait',name:'Portret',hint:"Katta harf, bir-ikki jumla",
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1260, H0=1680, Hmax=2240, mx=66, txt='“'+Q.q+'”', s0=src(Q,opt.attr);
    const fit=s=>{ ctx.font=F.gel(s); const r=wrap(ctx,toks(txt),W-2*mx); const L=s*1.21; const as=Math.max(30,s*0.43);
      const ar=rich(ctx,[{t:'—  '+Q.author+(s0?', '+s0:''),f:F.ari(as),c:'#555'}],W-2*mx); const gh=s*0.62; return {s,r,L,as,ar,gh,h:r.lines.length*L+gh+ar.length*as*1.4}; };
    let m=null; for(let s=108;s>=60;s-=2){ const t=fit(s); if(t.h<=H0-2*130){ m=t; break; } }
    if(!m) for(let s=60;s>=50;s-=2){ const t=fit(s); if(t.h<=Hmax-2*130){ m=t; break; } }
    if(!m) return null; const H=Math.max(H0,Math.ceil(m.h+2*130));
    return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-m.h)/2; c.fillStyle='#3a3a3a'; c.font=F.gel(m.s);
      drawLines(c,m.r.lines,mx,y,W-2*mx,m.L,'left',m.r.sp,(m.L-m.s)/2+0.8*m.s); drawRich(c,m.ar,mx,y+m.r.lines.length*m.L+m.gh,W-2*mx,m.as*1.4,'left',m.as*1.02); }}; } });

// 3. Kitobxon — Baskerville, ostida "— Muallif, Manba" (qalin + kursiv kulrang)
defT({id:'reader',name:'Kitobxon',hint:"O'rtacha iqtibos, imzo bilan",
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1280, mx=76, txt='“'+Q.q+'”', s0=src(Q,opt.attr==='author'&&!Q.retold?'work':opt.attr);
    for(let s=72;s>=40;s-=2){ ctx.font=F.bask(s); const r=wrap(ctx,toks(txt),W-2*mx); const L=s*1.42, as=Math.round(s*0.6);
      const ar=rich(ctx,[{t:'— ',f:F.ari(as,'',700),c:'#181818'},{t:Q.author,f:F.ari(as,'',700),c:'#181818'},...(s0?[{t:', ',f:F.ari(as,'italic'),c:'#888'},{t:s0,f:F.ari(as,'italic'),c:'#888'}]:[])],W-2*mx);
      const gh=s*0.95, h=r.lines.length*L+gh+ar.length*as*1.5, pad=s*1.05;
      const H=Math.round(Math.max(1030,h+2*pad)); if(H>2276) continue;
      return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-h)/2; c.fillStyle='#1b1b1b'; c.font=F.bask(s);
        drawLines(c,r.lines,mx,y,W-2*mx,L,'left',r.sp,(L-s)/2+0.8*s); drawRich(c,ar,mx,y+r.lines.length*L+gh,W-2*mx,as*1.5,'left',as*1.05); }}; }
    return null; } });

// 4. Marker — qog'oz ustida sariq-yashil marker bilan belgilangan qatorlar
defT({id:'marker',name:'Marker',hint:"Qisqa, ta'sirli jumla",
  bg:{base:'#e9e6e0',noise:.16,vig:.16,fiber:.05},
  plan(Q,opt,ctx){ const W=1472,H=1472, mx=150, txt='“'+Q.q+'”', s0=src(Q,opt.attr);
    for(let s=90;s>=46;s-=2){ ctx.font=F.tinos(s); const r=balanced(ctx,toks(txt),W-2*mx); const L=s*1.16, as=Math.round(s*0.66);
      const ar=rich(ctx,[{t:'— '+Q.author+(s0?', '+s0:''),f:F.tinos(as),c:'#1c1c1c'}],W-2*mx); const gh=s*0.95, h=r.lines.length*L+gh+ar.length*as*1.35;
      if(h<=H-2*150&&r.lines.length<=8) return {W,H,draw(c){ paper(c,W,H,this.bgo); bleed(c,W,H,Q.bleed,x=>F.tinos(x),30,42,110,90,0.032);
        const y=(H-h)/2; const rnd=seeded(Q.q); c.font=F.tinos(s); const base=(L-s)/2+0.8*s;
        const HL=layer(W,H), hl=HL.getContext('2d');
        r.lines.forEach((ln,i)=>{ const ps=place(ln,(W-r.mw)/2,r.mw,'center',r.sp); const a=ps[0], b=ps[ps.length-1]; hiHuman(hl,a.x,y+i*L+base,b.x+b.w-a.x,s,[206,228,28],rnd); });
        put(c,HL,W,H,'multiply',1);
        c.fillStyle='#141414'; drawLines(c,r.lines,(W-r.mw)/2,y,r.mw,L,'center',r.sp,base);
        drawRich(c,ar,mx,y+r.lines.length*L+gh,W-2*mx,as*1.35,'center',as*1.02); }}; }
    return null; } });

// 5. She'r — Goudy, ibora-ibora qatorlar, chapga tekis blok
defT({id:'verse',name:"She'r",hint:"Ibora-ibora, she'riy",
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1472,H=1472, mx=104, s0=src(Q,opt.attr);
    const chunks=Q.q.split(/(?<=[,;:.!?—–])\s+/).map(clean).filter(Boolean);
    for(let s=78;s>=44;s-=2){ ctx.font=F.goudy(s); const mw=W-2*mx; let lines=[]; let sp=0;
      chunks.forEach(ch=>{ const r=wrap(ctx,toks(ch),mw*0.86); sp=r.sp; r.lines.forEach(l=>{ l.end=true; lines.push(l); }); });
      const L=s*1.34, as=Math.round(s*0.74); const ar=rich(ctx,[{t:Q.author+(s0?', '+s0:''),f:F.goudy(as),c:'#1b1b1b'}],mw-s*1.1);
      const gh=s*1.25, h=lines.length*L+gh+ar.length*as*1.3;
      if(h<=H-2*120&&lines.length<=13){ const bw=Math.max(...lines.map(l=>l.w)), x=Math.max(mx,(W-bw)/2-s*0.4);
        return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-h)/2; c.fillStyle='#161616'; c.font=F.goudy(s);
          drawLines(c,lines,x,y,mw,L,'left',sp,(L-s)/2+0.8*s); drawRich(c,ar,x+s*1.1,y+lines.length*L+gh,mw,as*1.3,'left',as*1.0); }}; }
    }
    return null; } });

// 6. Parcha — uzun matn, chapda katta qo'shtirnoq, ostida "Muallif, Manba"
defT({id:'passage',name:'Parcha',hint:'Uzun parcha uchun',
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1470,H0=1960,Hmax=2613, x0=140, mr=88, s0=src(Q,opt.attr==='author'&&!Q.retold?'work':opt.attr);
    const fit=s=>{ ctx.font=F.tinos(s); const r=wrap(ctx,toks(Q.q),W-x0-mr); const L=s*1.29, as=Math.round(s*0.86);
      const ar=rich(ctx,[{t:Q.author+(s0?',':''),f:F.ari(as),c:'#141414'},...(s0?[{t:' '+s0,f:F.ari(as),c:'#777'}]:[])],W-x0-mr);
      const gh=s*1.45; return {s,r,L,as,ar,gh,h:r.lines.length*L+gh+ar.length*as*1.35}; };
    let m=null; for(let s=78;s>=40;s-=2){ const t=fit(s); if(t.h<=H0-2*190&&t.r.lines.length>=Math.min(9,Q.n/6)){ m=t; break; } }
    if(!m) for(let s=40;s>=32;s-=2){ const t=fit(s); if(t.h<=Hmax-2*170){ m=t; break; } }
    if(!m) return null; const H=Math.max(H0,Math.ceil(m.h+2*170));
    return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-m.h)/2-m.s*0.3; const base=(m.L-m.s)/2+0.8*m.s;
      c.fillStyle='#1d1d1d'; c.font=F.gel(m.s*2.3,'',700); c.fillText('“',x0-m.s*1.62,y+base+m.s*0.98);
      c.font=F.tinos(m.s); drawLines(c,m.r.lines,x0,y,W-x0-mr,m.L,'left',m.r.sp,base);
      drawRich(c,m.ar,x0,y+m.r.lines.length*m.L+m.gh,W-x0-mr,m.as*1.35,'left',m.as*1.0); }}; } });

// 7. Maktub — Source Serif, to'g'ri qo'shtirnoq, qalin muallif + kursiv manba
defT({id:'letter',name:'Maktub',hint:"Xat va o'ylar uchun",
  bg:{base:'#ffffff'},
  plan(Q,opt,ctx){ const W=1440,H0=2240,Hmax=2560, mx=66, txt='"'+Q.q+'"', s0=src(Q,opt.attr==='author'&&!Q.retold?'work':opt.attr);
    const fit=s=>{ ctx.font=F.src(s); const r=wrap(ctx,toks(txt),W-2*mx); const L=s*1.31, as=Math.round(s*0.6);
      const a1=rich(ctx,[{t:Q.author+(s0?' –':''),f:F.ari(as,'',700),c:'#121212'}],W-2*mx), a2=s0?rich(ctx,[{t:s0,f:F.ari(as,'italic'),c:'#2a2a2a'}],W-2*mx):[];
      const ar=a1.concat(a2), gh=s*0.78; return {s,r,L,as,ar,gh,h:r.lines.length*L+gh+ar.length*as*1.45}; };
    let m=null; for(let s=116;s>=50;s-=2){ const t=fit(s); if(t.h<=H0-2*150){ m=t; break; } }
    if(!m) for(let s=50;s>=40;s-=2){ const t=fit(s); if(t.h<=Hmax-2*130){ m=t; break; } }
    if(!m) return null; const H=Math.max(H0,Math.ceil(m.h+2*130));
    return {W,H,draw(c){ paper(c,W,H,this.bgo); const y=(H-m.h)/2; c.fillStyle='#181818'; c.font=F.src(m.s);
      drawLines(c,m.r.lines,mx,y,W-2*mx,m.L,'left',m.r.sp,(m.L-m.s)/2+0.8*m.s); drawRich(c,m.ar,mx,y+m.r.lines.length*m.L+m.gh,W-2*mx,m.as*1.45,'left',m.as*1.05); }}; } });

// 8–9. Kitob sahifasi — o'qilayotgan joyning o'zi: atrofdagi matn bilan, tanlov belgilangan
const FRONT=2; // kitob boshidagi sarlavha va nashr sahifalari — 1-bob 3-sahifadan boshlanadi
function pagePlan(Q,opt,ctx,o){
  if(!Q.paras||Q.p0==null) return null;
  const W=1470,H=1960, mx=126, mw=W-2*mx;
  const work=(Q.title+(Q.retold?' (retold)':'')).toUpperCase(), auth=Q.author.toUpperCase();
  // sahifa boshlanishi mumkin bo'lgan joylar: oldingi xatboshilar boshi va tanlovgacha bo'lgan gaplar boshi
  const cands=[]; for(let p=Math.max(0,Q.p0-2);p<=Q.p0;p++){ const t=Q.paras[p]||''; cands.push([p,0]);
    const lim=p===Q.p0?Q.o0:t.length; const re=/[.!?]["”’)]?\s+(?=\S)/g; let m; while((m=re.exec(t))&&m.index+m[0].length<=lim) cands.push([p,m.index+m[0].length]); }
  if(!cands.some(c=>c[0]===Q.p0&&c[1]===Q.o0)) cands.push([Q.p0,Q.o0]);
  const build=(p,off,all)=>{ const out=[]; for(let i=p;i<Math.min(Q.paras.length,all?Q.paras.length:p+8);i++){ let t=Q.paras[i]||''; let base=0; if(i===p&&off){ t=t.slice(off); base=off; }
      // so'zlar va ularning belgi o'rni
      const re=/\S+/g; let m, first=true; while((m=re.exec(t))){ const a=base+m.index, b=a+m[0].length;
        const sel=(i>Q.p0||(i===Q.p0&&b>Q.o0))&&(i<Q.p1||(i===Q.p1&&a<Q.o1));
        out.push({w:m[0],sel,ps:first&&!(i===p&&off),ind:first&&!(i===p&&off)&&!(i===0)}); first=false; } }
    return out; };
  for(let s=40;s>=32;s-=2){ ctx.font=F.gara(s); const L=s*1.36, ind=s*1.45;
    const chapStart=s0=>s0[0]===0&&s0[1]===0;
    let best=null;
    // butun bobni shu shriftda qatorlarga bo'lib, sahifalarga ajratamiz (1-sahifada bob sarlavhasi bor — qatorlar kamroq)
    const AL=wrap(ctx,build(0,0,true),mw,ind), av1=Math.floor((H*0.915-H*0.205)/L), av=Math.floor((H*0.915-H*0.1)/L);
    const pageOf=i=>i<av1?0:1+Math.floor((i-av1)/av); const hasSel=l=>l.t.some(k=>k.sel);
    const A0=AL.lines.findIndex(hasSel); let B0=-1; AL.lines.forEach((l,i)=>{ if(hasSel(l)) B0=i; });
    if(A0<0) continue;
    const pa=pageOf(A0), pb=pageOf(B0);
    // oldingi boblar: har biri yangi sahifadan boshlanadi; sahifadagi so'zlar shu bobning o'zidan o'lchanadi
    const tw=AL.lines.reduce((n,l)=>n+l.t.length,0), wpl=tw/Math.max(1,AL.lines.length), wpp=wpl*av, wpp1=wpl*av1;
    const prev=Q.prevWords?Q.prevWords.reduce((n,w)=>n+1+Math.max(0,Math.ceil((w-wpp1)/wpp)),0):Math.ceil((Q.wBefore||0)/wpp);
    const pg=FRONT+prev+pa+1;
    if(pa===pb){ const st=pa===0?0:av1+(pa-1)*av; best={lines:AL.lines.slice(st,st+(pa===0?av1:av)),sp:AL.sp,head:pa===0?H*0.205:H*0.1,chap:pa===0,pg}; }
    else for(const c0 of cands){ const head=chapStart(c0)?H*0.205:H*0.1; const avail=Math.floor((H*0.915-head)/L);
      const list=build(c0[0],c0[1]); const {lines,sp}=wrap(ctx,list,mw,ind);
      const a=lines.findIndex(l=>l.t.some(k=>k.sel)); let b=-1; lines.forEach((l,i)=>{ if(l.t.some(k=>k.sel)) b=i; });
      if(a<0||b>=avail) continue; const target=Math.max(0,Math.round((avail-(b-a+1))/3)); const score=Math.abs(a-target)+(a>target?0.5:0);
      if(!best||score<best.score) best={score,c0,lines:lines.slice(0,avail),sp,head,a,b,chap:chapStart(c0),pg}; }
    if(!best) continue;
    const B=best, bgo=TPL.find(t=>t.id===(o.hl?'page-hl':'page-pen')).bg; let cache=null;
    return {W,H,pg,draw(c0){ if(!cache){ const FC=layer(W,H), c=FC.getContext('2d'); c.textBaseline='alphabetic'; paper(c,W,H,bgo);
      if(o.bleed) bleed(c,W,H,Q.bleed,x=>F.gara(x),s,L,mx,B.head,0.05);
      const rnd=seeded(Q.q+o.id); const base=(L-s)/2+0.8*s;
      if(B.chap){ c.fillStyle='#1d1d1d'; c.font=F.gara(s*1.95); c.textAlign='center'; c.fillText(String(Q.chap.n),W/2,H*0.098); c.textAlign='left'; }
      else { c.fillStyle='#3a3a3a'; c.font=F.gara(s*0.62); spaced(c,work,W/2,H*0.055,s*0.16,'center'); }
      c.font=F.gara(s); const pos=B.lines.map((ln,i)=>({by:B.head+i*L+base,ps:place(ln,mx,mw,'justify',B.sp)}));
      const selRows=pos.map(r=>{ const sp=r.ps.filter(p=>p.k.sel); return sp.length?{by:r.by,x:sp[0].x,w:sp[sp.length-1].x+sp[sp.length-1].w-sp[0].x}:null; });
      if(o.hl){ const HL=layer(W,H), hl=HL.getContext('2d'); selRows.forEach(r=>{ if(r) hiHuman(hl,r.x,r.by,r.w,s,[246,128,178],rnd); }); put(c,HL,W,H,'multiply',0.95); }
      c.fillStyle='#1c1c1c'; pos.forEach(r=>r.ps.forEach(p=>c.fillText(p.k.w,p.x,r.by)));
      const rows=selRows.filter(Boolean), y0=rows[0].by-0.95*s, y1=rows[rows.length-1].by+0.38*s;
      const PL=layer(W,H), pl=PL.getContext('2d');
      if(o.hl){ rows.forEach((r,i)=>underHuman(pl,r.x,r.by,r.w,s,rnd,i===rows.length-1)); bracketHuman(pl,'l',mx-s*0.55,y0,y1,s,rnd); bracketHuman(pl,'r',W-mx+s*0.55,y0,y1,s,rnd); }
      else bracketHuman(pl,'r',W-mx+s*0.7,y0,y1,s,rnd);
      put(c,PL,W,H,'multiply',0.9);
      // pastki qator: asar · sahifa · muallif
      c.fillStyle='#2b2b2b'; c.font=F.gara(s*0.78); c.textAlign='center'; c.fillText(String(pg),W/2,H*0.958); c.textAlign='left';
      c.fillStyle='#555'; c.font=F.gara(s*0.5); spaced(c,work,mx,H*0.958,s*0.1,'left'); spaced(c,auth,W-mx,H*0.958,s*0.1,'right');
      // toq sahifa o'ngda turadi — muqova (bog'lanish) chap tomonda
      const rr=seeded(Q.q+o.id+'warp'); cache=bookWarp(FC,W,H,{spine:pg%2?'l':'r',curl:0.26,lift:0.014,persp:0.012,rot:(rr()-0.5)*0.012,base:bgo.base,gut:'#4a4238'},rr); }
      c0.drawImage(cache,0,0,W,H); }}; }
  return null;
}
defT({id:'page-hl',name:'Kitob · marker',hint:"O'qigan joyingiz, pushti marker",page:true,
  bg:{base:'#f3f2ef',grad:['rgba(255,255,255,.35)','rgba(120,110,100,.06)'],noise:.1,vig:.1},
  plan(Q,opt,ctx){ return pagePlan(Q,opt,ctx,{id:'hl',hl:true}); } });
defT({id:'page-pen',name:'Kitob · qalam',hint:"O'qigan joyingiz, qalam belgisi",page:true,
  bg:{base:'#f7f6f2',noise:.08,vig:.07},
  plan(Q,opt,ctx){ return pagePlan(Q,opt,ctx,{id:'pen',bleed:true}); } });

// 10. Sahifa — kulrang qog'oz, tepada muallif ismi (bosh harflar), eni bo'yicha tekis
defT({id:'leaf',name:'Sahifa',hint:'Uzun parcha, kitob ruhida',
  bg:{base:'#dcdad5',noise:.18,vig:.2,fiber:.06},
  plan(Q,opt,ctx){ const W=1470,H0=1800,Hmax=2613, mx=74, s0=src(Q,'work');
    const fit=s=>{ ctx.font=F.bask(s); const r=wrap(ctx,toks(Q.q),W-2*mx); const L=s*1.55; return {s,r,L,h:r.lines.length*L}; };
    const top=150, bot=150;
    let m=null; for(let s=48;s>=31;s-=1){ const t=fit(s); if(t.h<=H0-top-bot&&(s<=40||t.r.lines.length>=8)){ m=t; break; } }
    if(!m) for(let s=31;s>=27;s-=1){ const t=fit(s); if(t.h<=Hmax-top-bot){ m=t; break; } }
    if(!m) return null; const H=Math.max(1000,Math.ceil(m.h+top+bot));
    const bgo=this.bg; let cache=null;
    return {W,H,draw(c0){ if(!cache){ const FC=layer(W,H), c=FC.getContext('2d'); c.textBaseline='alphabetic'; paper(c,W,H,bgo); c.fillStyle='#1e1e1e'; c.font=F.bask(m.s*0.95); spaced(c,Q.author.toUpperCase(),W/2,top*0.62,m.s*0.13,'center');
      c.font=F.bask(m.s); drawLines(c,m.r.lines,mx,top,W-2*mx,m.L,'justify',m.r.sp,(m.L-m.s)/2+0.8*m.s);
      c.fillStyle='#4a4a4a'; c.font=F.bask(m.s*0.62,'italic'); c.textAlign='center'; c.fillText(s0,W/2,H-bot*0.42); c.textAlign='left';
      const rr=seeded(Q.q+'leaf'); cache=bookWarp(FC,W,H,{spine:null,persp:0.008,rot:(rr()-0.5)*0.008,base:bgo.base},rr); }
      c0.drawImage(cache,0,0,W,H); }}; } });

/* ---------- tavsiya: matn uzunligiga qarab ---------- */
function ranking(n){
  if(n<=14) return ['marker','plain','portrait','verse','reader','letter','page-hl','page-pen','passage','leaf'];
  if(n<=40) return ['reader','letter','portrait','verse','marker','page-hl','plain','page-pen','passage','leaf'];
  if(n<=95) return ['passage','page-hl','letter','page-pen','leaf','reader','portrait','verse','marker','plain'];
  return ['passage','leaf','page-hl','page-pen','letter','reader'];
}

/* ---------- chizish ---------- */
const mctx=(()=>{ let c; return ()=>(c||(c=document.createElement('canvas').getContext('2d'))); })();
const MINW={passage:25,leaf:20,letter:8};
function planAll(Q,opt){ const ctx=mctx(); const out=[];
  ranking(Q.n).forEach(id=>{ const t=TPL.find(x=>x.id===id); if(!t||Q.n<(MINW[id]||0)) return; let p=null; try{ p=t.plan(Q,opt,ctx); }catch(e){ console.warn('[quote]',id,e); }
    if(p){ p.bgo=t.bg; p.t=t; out.push(p); } }); return out; }
function render(p,scale){ const c=document.createElement('canvas'); c.width=Math.round(p.W*scale); c.height=Math.round(p.H*scale); const x=c.getContext('2d');
  x.scale(scale,scale); x.textBaseline='alphabetic'; p.draw(x); return c; }
function story(p){ // 1080×1920 — hikoya uchun: fon davom etadi, rasm markazda
  const W=1080,H=1920, c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  if(p.t.page) paper(x,W,H,{base:'#cfc9bf',noise:.14,vig:.32}); else paper(x,W,H,p.bgo); const pad=p.t.page?70:40, k=Math.min((W-2*pad)/p.W,(H-2*pad)/p.H); const w=p.W*k, h=p.H*k;
  const card=render(p,Math.min(1,k*1.6));
  if(p.t.page){ x.save(); x.shadowColor='rgba(30,20,10,.35)'; x.shadowBlur=46; x.shadowOffsetY=16; x.fillStyle=p.bgo.base; x.fillRect((W-w)/2,(H-h)/2,w,h); x.restore(); }
  x.imageSmoothingQuality='high'; x.drawImage(card,(W-w)/2,(H-h)/2,w,h); return c; }
const blobOf=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));

/* ---------- ulashish ---------- */
async function session(){ try{ await window.__sbReady; }catch(e){} try{ const {data}=await window.__sb.auth.getSession(); return data&&data.session; }catch(e){ return null; } }
async function callShare(fd){
  const ses=await session(); if(!ses) return {error:'auth',msg:'Buning uchun hisobingizga kiring.'};
  try{ const url=(window.__sb.functionsUrl&&String(window.__sb.functionsUrl))||(window.__sb.supabaseUrl+'/functions/v1');
    const r=await fetch(url.replace(/\/$/,'')+'/lit-share',{method:'POST',headers:{Authorization:'Bearer '+ses.access_token,apikey:window.__sb.supabaseKey||''},body:fd});
    return await r.json().catch(()=>({error:'net'})); }
  catch(e){ return {error:'net',msg:"Internet bilan bog'lanib bo'lmadi."}; }
}
async function upload(blob,name){ const fd=new FormData(); fd.append('action','upload'); fd.append('file',blob,name); return callShare(fd); }
function fileName(Q,ext){ return (`${Q.author} - ${Q.title} quote`).replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,70)+'.'+ext; }
function openLink(u){ const W=TG(); if(W&&/^https:\/\/t\.me\//.test(u)&&W.openTelegramLink) W.openTelegramLink(u); else if(W&&W.openLink) W.openLink(u); else window.open(u,'_blank','noopener'); }

/* ---------- oyna ---------- */
let UI=null;
function css(){ if(document.getElementById('wqCss')) return; const s=document.createElement('style'); s.id='wqCss'; s.textContent=`
.wq{position:fixed;inset:0;z-index:4200;background:#0e0f12;color:#f2f2f2;display:flex;flex-direction:column;font:15px/1.35 Inter,system-ui,-apple-system,sans-serif;opacity:0;transform:translateY(14px);transition:opacity .2s,transform .2s}
.wq.in{opacity:1;transform:none}
.wq-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 12px 8px}
.wq-top b{flex:1;font-size:16px;font-weight:650}.wq-top small{opacity:.6;font-size:13px}
.wq-x{width:38px;height:38px;border-radius:12px;border:0;background:#1f2127;color:#fff;font-size:20px;cursor:pointer}
.wq-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px 16px}
.wq-stage canvas{max-width:100%;max-height:100%;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45);background:#fff}
.wq-wait{width:28px;height:28px;border:3px solid #333;border-top-color:#fff;border-radius:50%;animation:wqs 1s linear infinite}@keyframes wqs{to{transform:rotate(1turn)}}
.wq-fm{display:flex;gap:10px;overflow-x:auto;padding:8px 14px 4px;scrollbar-width:none}.wq-fm::-webkit-scrollbar{display:none}
.wq-c{flex:0 0 auto;width:86px;border:0;background:none;color:#cfd2d8;padding:0;cursor:pointer;text-align:center;font-size:12px}
.wq-c i{display:flex;align-items:center;justify-content:center;height:96px;border-radius:10px;background:#1b1d22;border:2px solid transparent;margin-bottom:5px;position:relative;overflow:hidden}
.wq-c i canvas{max-width:72px;max-height:84px;border-radius:2px}
.wq-c.on i{border-color:#7aa2ff}.wq-c.on{color:#fff;font-weight:600}
.wq-c em{position:absolute;top:4px;left:4px;font-style:normal;font-size:9.5px;font-weight:700;background:#7aa2ff;color:#0b1020;border-radius:6px;padding:1px 5px}
.wq-hint{padding:2px 16px 0;font-size:12.5px;opacity:.62;min-height:18px}
.wq-seg{display:flex;gap:6px;margin:8px 14px 0;background:#1b1d22;border-radius:12px;padding:4px}
.wq-seg button{flex:1;border:0;background:none;color:#cfd2d8;padding:8px 4px;border-radius:9px;font:inherit;font-size:13px;cursor:pointer}.wq-seg button.on{background:#2c3040;color:#fff;font-weight:600}
.wq-act{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 14px calc(12px + env(safe-area-inset-bottom))}
.wq-act button{border:0;border-radius:14px;background:#1f2127;color:#fff;font:inherit;font-size:12.5px;font-weight:600;padding:10px 4px 9px;display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer}
.wq-act button svg{width:22px;height:22px}.wq-act button.pri{background:#3d6bff}.wq-act button[disabled]{opacity:.45}
.wq-note{margin:6px 14px 0;font-size:12.5px;background:#1b1d22;border-radius:10px;padding:8px 10px;opacity:.85}
@media (min-width:820px){.wq{flex-direction:row;flex-wrap:wrap}.wq-top{width:100%}.wq-stage{width:60%;height:calc(100% - 64px)}.wq-side{width:40%;max-width:440px;display:flex;flex-direction:column;justify-content:center}.wq-fm{flex-wrap:wrap}}
`; document.head.appendChild(s); }
const IC={
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',
  bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4 3 11l6 2.4M21 4l-3 16-8.6-6.6M21 4 9.4 13.4V19l3.1-3.3"/></svg>',
  story:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 0 1 0 18" stroke-dasharray="2.6 2.6"/><path d="M12 21a9 9 0 0 1 0-18"/><path d="M12 8v8M8 12h8"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/></svg>'
};

async function open(input){
  css(); close(true);
  const Q={...input}; Q.q=stripQ(Q.text); Q.n=wordsOf(Q.q); Q.author=clean(Q.author)||'Unknown'; Q.title=clean(Q.title);
  if(Q.n<2){ toast("Kamida ikki so'z belgilang"); return; }
  const opt={attr:'work',id:null};
  const el=document.createElement('div'); el.className='wq'; el.setAttribute('role','dialog');
  const canShare=(()=>{ try{ return !!(navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'],{type:'image/png'})],'a.png',{type:'image/png'})]})); }catch(e){ return false; } })();
  const W=TG();
  el.innerHTML=`<div class="wq-top"><button class="wq-x" data-x aria-label="Yopish">×</button><b>Iqtibos rasmi</b><small>${Q.n} so'z</small></div>
    <div class="wq-stage"><span class="wq-wait"></span></div>
    <div class="wq-side"><div class="wq-fm"></div><div class="wq-hint"></div>
    <div class="wq-seg">${[['author','Muallif'],['work','Asar'],['chapter','Bob bilan']].map(([k,l])=>`<button data-a="${k}" class="${k===opt.attr?'on':''}">${l}</button>`).join('')}</div>
    <div class="wq-act"><button class="pri" data-dl>${IC.dl}Yuklab olish</button><button data-bot>${IC.bot}Drop AI'ga</button><button data-story>${IC.story}Hikoyaga</button><button data-share ${canShare||W?'':'disabled'}>${IC.share}Ulashish</button></div></div>`;
  document.body.appendChild(el); requestAnimationFrame(()=>el.classList.add('in'));
  UI={el,Q,opt,plans:[],cur:null};
  const back=()=>close(); el.querySelector('[data-x]').onclick=back;
  UI.onKey=e=>{ if(e.key==='Escape') back(); }; document.addEventListener('keydown',UI.onKey);
  if(W&&W.BackButton){ try{ UI.tgBack=back; W.BackButton.onClick(back); W.BackButton.show(); }catch(e){} }
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ opt.attr=b.dataset.a; el.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('on',x===b)); rebuild(); });
  el.querySelector('[data-dl]').onclick=()=>act('dl'); el.querySelector('[data-bot]').onclick=()=>act('bot');
  el.querySelector('[data-story]').onclick=()=>act('story'); el.querySelector('[data-share]').onclick=()=>act('share');
  await fontsReady(); if(UI&&UI.el===el) rebuild();
}
function rebuild(){ if(!UI) return; const {el,Q,opt}=UI;
  UI.plans=planAll(Q,opt); const fm=el.querySelector('.wq-fm');
  if(!UI.plans.length){ el.querySelector('.wq-stage').innerHTML=`<div class="wq-note">Bu parcha juda uzun (${Q.n} so'z). Rasm aniq chiqishi uchun 200 so'zdan qisqaroq qismini belgilang.</div>`; fm.innerHTML=''; return; }
  if(!UI.plans.some(p=>p.t.id===opt.id)) opt.id=UI.plans[0].t.id;
  fm.innerHTML=UI.plans.map((p,i)=>`<button class="wq-c${p.t.id===opt.id?' on':''}" data-id="${p.t.id}"><i>${i<3?'<em>Tavsiya</em>':''}</i>${esc(p.t.name)}</button>`).join('');
  UI.plans.forEach(p=>{ const b=fm.querySelector(`[data-id="${p.t.id}"]`); const th=render(p,Math.min(144/p.W,168/p.H)); b.querySelector('i').appendChild(th);
    b.onclick=()=>{ opt.id=p.t.id; fm.querySelectorAll('.wq-c').forEach(x=>x.classList.toggle('on',x===b)); show(); }; });
  show();
}
function show(){ const {el,opt}=UI; const p=UI.plans.find(x=>x.t.id===opt.id); UI.cur=p; const st=el.querySelector('.wq-stage');
  st.innerHTML=''; st.appendChild(render(p,1)); el.querySelector('.wq-hint').textContent=p.t.hint+(p.t.page?" · sahifa raqami taxminiy":''); }
function close(silent){ if(!UI) return; const u=UI; UI=null; document.removeEventListener('keydown',u.onKey);
  const W=TG(); if(W&&u.tgBack&&W.BackButton){ try{ W.BackButton.offClick(u.tgBack); W.BackButton.hide(); }catch(e){} }
  u.el.classList.remove('in'); setTimeout(()=>u.el.remove(),silent?0:200); }

let busy=false;
async function act(kind){ if(!UI||!UI.cur||busy) return; busy=true; const {Q}=UI, p=UI.cur; const btn=UI.el.querySelector(`[data-${kind}]`); if(btn) btn.disabled=true;
  try{
    const W=TG();
    if(kind==='dl'){ const blob=await blobOf(render(p,1),'image/png'); const name=fileName(Q,'png');
      if(W){ // Telegram ichida brauzer yuklab olishi ishlamaydi
        if(tgAtLeast('8.0')&&W.downloadFile){ const r=await upload(blob,name); if(r.url){ W.downloadFile({url:r.url,file_name:name}); return; } if(r.msg) toast(r.msg); }
        return sendBot(blob,true); }
      const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); toast('Rasm yuklab olindi'); return; }
    if(kind==='bot'){ return sendBot(await blobOf(render(p,1),'image/png')); }
    if(kind==='story'){ const sc=story(p);
      if(W&&tgAtLeast('7.8')&&W.shareToStory){ const blob=await blobOf(sc,'image/jpeg',0.93); const r=await upload(blob,fileName(Q,'jpg'));
        if(!r.url){ toast(r.msg||"Hikoya uchun rasmni tayyorlab bo'lmadi"); return; } W.shareToStory(r.url); return; }
      const blob=await blobOf(sc,'image/png'); const f=new File([blob],fileName(Q,'png'),{type:'image/png'});
      try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f]}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
      const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); toast("Hikoya o'lchamidagi rasm (9:16) yuklab olindi"); return; }
    if(kind==='share'){ const blob=await blobOf(render(p,1),'image/png'); const f=new File([blob],fileName(Q,'png'),{type:'image/png'});
      try{ if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f]}); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
      if(W){ return sendBot(blob); } toast("Bu qurilmada ulashish oynasi yo'q — rasmni yuklab oling"); return; }
  } finally { busy=false; if(btn) btn.disabled=false; }
}
async function sendBot(blob,asDownload){ const {Q}=UI||{}; if(!Q) return;
  const fd=new FormData(); fd.append('action','send'); fd.append('file',blob,fileName(Q,'png')); fd.append('title',Q.title); fd.append('author',Q.author);
  toast('Yuborilmoqda…'); const r=await callShare(fd);
  if(r.ok){ toast(asDownload?"Rasm Drop AI chatiga yuborildi — u yerdan saqlang":"Rasm Drop AI chatiga yuborildi"); return; }
  if(r.error==='not_linked'&&r.link){ toast(r.msg||"Avval Telegram'ni ulang"); setTimeout(()=>openLink(r.link),600); return; }
  toast(r.msg||"Yuborib bo'lmadi. Qayta urinib ko'ring."); }

window.WDQuote={open,close,_plan:planAll,_render:render,_story:story,_fonts:fontsReady};
})();
