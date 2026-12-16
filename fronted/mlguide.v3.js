/* =====================================================================
   WordDrop — Map labelling darsligi (Multilevel Listening Part 4)
   ---------------------------------------------------------------------
   mlmap.v3.js lobbisidan ochiladi: WDMLGuide.render(rootEl, onBack)
   Ma'lumot: ml-map/guide.v1.json (+ guide.v1.mp3 — Kokoro, bitta «sprite»)
             manba: content/ml-map/guide.json, ovoz: tools/mlmap_guide_audio.py
   Bo'limlar: Kompas · Joylashuv · Harakat · Yo'llar · Joylar · Tuzoqlar · Amaliyot
   Har so'z: ikonka (shu faylda chiziladi), inglizcha, o'zbekcha, misol gap, 2 ta audio.
   Test (10 savol: rasm→so'z, ovoz→rasm, o'zbekcha→inglizcha), «Chap yoki o'ng?»
   simulyatori va «Ko'rsatma bo'yicha yuring» (audio + xarita) mashqlari.
   ===================================================================== */
(function(){
'use strict';
if(window.WDMLGuide) return;
const LS='wd_mlguide_v1';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function st(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}')||{}; }catch(e){ return {}; } }
function save(d){ try{ localStorage.setItem(LS,JSON.stringify(d)); }catch(e){} }

/* =====================================================================
   IKONKALAR — 48×48 sahna, xaritadagi uslubda: ko'k tomli bino = javob (nishon),
   kulrang tomli bino = mo'ljal, to'q sariq strelka = harakat yo'nalishi.
   Har ikonka o'z foniga ega (yer yoki qog'oz), shuning uchun kontrast hamma joyda bir xil.
   ===================================================================== */
const C={ink:'#1F2633',ref:'#D3CBBB',bl:'#2563EB',am:'#F07A12',w:'#A3D0EC',ws:'#3B82B8',g:'#86B96A',gs:'#4E8A44',rd:'#857E6E',
  ground:'#E1EBD0',paper:'#F5F1E7'};
const hx2=h=>{ h=h.replace('#',''); return [0,2,4].map(i=>parseInt(h.substr(i,2),16)); };
const sh=(h,f)=>'#'+hx2(h).map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f))).map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');
const f1=v=>+(+v).toFixed(2);
const rect=(x,y,w,h,f,s,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx==null?2:rx}" fill="${f||C.ref}" stroke="${s||C.ink}" stroke-width="1.3"/>`;
/* tepadan ko'rinish: 4 tekislikli tom + soya */
function bld(x,y,w,h,c,o,lw,so){ lw=lw||1; so=so||1; const x1=x+w, y1=y+h, cy=y+h/2, cx=x+w/2, r=Math.min(w,h)/2;
  const L=sh(c,.32), Ls=sh(c,.12), Dm=sh(c,-.08), D=sh(c,-.2);
  let s=`<rect x="${f1(x+(w*.06+.8)*so)}" y="${f1(y+1.4*so)}" width="${w}" height="${h}" rx=".8" fill="#17202A" opacity=".2"/>`;
  if(w>=h){ const a=f1(x+r), b=f1(x1-r); s+=`<path d="M${x} ${y}H${x1}L${b} ${cy}H${a}Z" fill="${L}"/><path d="M${x} ${y1}H${x1}L${b} ${cy}H${a}Z" fill="${D}"/><path d="M${x} ${y}L${a} ${cy}L${x} ${y1}Z" fill="${Ls}"/><path d="M${x1} ${y}L${b} ${cy}L${x1} ${y1}Z" fill="${Dm}"/>`; }
  else { const a=f1(y+r), b=f1(y1-r); s+=`<path d="M${x} ${y}H${x1}L${cx} ${a}Z" fill="${L}"/><path d="M${x} ${y1}H${x1}L${cx} ${b}Z" fill="${D}"/><path d="M${x} ${y}L${cx} ${a}V${b}L${x} ${y1}Z" fill="${Ls}"/><path d="M${x1} ${y}L${cx} ${a}V${b}L${x1} ${y1}Z" fill="${Dm}"/>`; }
  return s+`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="none" stroke="${o}" stroke-width="${lw}"/>`; }
const REF=(x,y,w,h)=>{ w=w||10; h=h||9; if(ISO){ ISO.push({k:'box',x,y,w,h,z:Math.max(6,Math.min(13,(w+h)*.45)),d:x+y+(w+h)/2}); return ''; } return bld(x,y,w,h,'#CFC6B4','#4B4F58'); };
const TGT=(x,y,w,h)=>{ w=w||10; h=h||9; if(ISO){ ISO.push({k:'box',tg:1,x,y,w,h,z:Math.max(6,Math.min(13,(w+h)*.45)),d:x+y+(w+h)/2}); return ''; } return `<rect x="${x-1.6}" y="${y-1.6}" width="${w+3.2}" height="${h+3.2}" rx="2.4" fill="none" stroke="#2563EB" stroke-width="1.4" opacity=".35"/>`+bld(x,y,w,h,'#3B78F2','#123C9C',1.1); };
const road=(d,w)=>`<path d="${d}" fill="none" stroke="${C.rd}" stroke-width="${(w||8)+2.4}" stroke-linecap="butt" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${w||8}" stroke-linecap="butt" stroke-linejoin="round"/>`;
const ln=(d,c,w,da)=>`<path d="${d}" fill="none" stroke="${c||C.ink}" stroke-width="${w||1.6}" stroke-linecap="round" stroke-linejoin="round"${da?` stroke-dasharray="${da}"`:''}/>`;
const water=d=>`<path d="${d}" fill="${C.w}" stroke="${C.ws}" stroke-width="1.1" stroke-linejoin="round"/>`;
const tree=(x,y,r)=>{ r=r||4; if(ISO){ ISO.push({k:'tree',x,y,r,d:x+y}); return ''; } return `<ellipse cx="${f1(x+r*.35)}" cy="${f1(y+r*.45)}" rx="${r}" ry="${f1(r*.85)}" fill="#1E3A18" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.g}" stroke="${C.gs}" stroke-width=".9"/><circle cx="${f1(x-r*.22)}" cy="${f1(y-r*.24)}" r="${f1(r*.58)}" fill="#A9D48D"/><circle cx="${f1(x-r*.36)}" cy="${f1(y-r*.4)}" r="${f1(r*.2)}" fill="#D6EEC4"/>`; };
function head(b,ang,c){ const h=5.6, s=.52; const p1=[b[0]-h*Math.cos(ang-s),b[1]-h*Math.sin(ang-s)], p2=[b[0]-h*Math.cos(ang+s),b[1]-h*Math.sin(ang+s)];
  return `<path d="M${f1(b[0])} ${f1(b[1])}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z" fill="${c}" stroke="#fff" stroke-width=".9" stroke-linejoin="round" paint-order="stroke"/>`; }
function arw(pts,c){ c=c||C.am; const d='M'+pts.map(p=>p.join(' ')).join(' L'); const [a,b]=[pts[pts.length-2],pts[pts.length-1]]; const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
  const e=[b[0]-Math.cos(ang)*3,b[1]-Math.sin(ang)*3], d2='M'+pts.slice(0,-1).map(p=>p.join(' ')).join(' L')+` L${f1(e[0])} ${f1(e[1])}`;
  return ln(d2,'#fff',4.6)+ln(d2,c,2.6)+head(b,ang,c); }
function arwC(d,end,ang,c){ c=c||C.am; return ln(d,'#fff',4.6)+ln(d,c,2.6)+head(end,ang*Math.PI/180,c); }
const walker=(x,y)=>ISO?(ISO.push({k:'man',x,y,d:x+y+.5}),''):`<circle cx="${x}" cy="${y}" r="4.2" fill="${C.am}" stroke="#fff" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#7A3A05" stroke-width=".6" opacity=".5"/>`;
const txt=(x,y,t,s,c,w)=>ISO?(ISO.push({k:'txt',x,y,t,s:s||7,c:c||C.ink,d:999}),''):`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="${w||800}" font-size="${s||7}" fill="${c||C.ink}">${t}</text>`;
const DIRS={N:-90,NE:-45,E:0,SE:45,S:90,SW:135,W:180,NW:-135};
function compass(k){ let s=`<circle cx="24.6" cy="25" r="21.4" fill="#17202A" opacity=".12"/><circle cx="24" cy="24" r="21.4" fill="#fff" stroke="${C.ink}" stroke-width="1.3"/><circle cx="24" cy="24" r="13.6" fill="none" stroke="#D5DAE2" stroke-width=".7"/>`;
  for(const d in DIRS){ const a=DIRS[d]*Math.PI/180, on=d===k, L=d.length===1?12.6:9.6; const x=24+Math.cos(a)*L, y=24+Math.sin(a)*L, bw=d.length===1?.34:.3;
    s+=`<path d="M24 24L${f1(24+Math.cos(a-bw)*4.6)} ${f1(24+Math.sin(a-bw)*4.6)}L${f1(x)} ${f1(y)}L${f1(24+Math.cos(a+bw)*4.6)} ${f1(24+Math.sin(a+bw)*4.6)}Z" fill="${on?C.bl:(d.length===1?'#8F98A6':'#C3C9D2')}"${on?` stroke="#123C9C" stroke-width=".7"`:''}/>`; }
  s+=`<circle cx="24" cy="24" r="1.8" fill="${C.ink}"/>`;
  ['N','E','S','W'].forEach(d=>{ const a=DIRS[d]*Math.PI/180, on=k&&k.includes(d); s+=txt(f1(24+Math.cos(a)*17.4),f1(24+Math.sin(a)*17.4+.3),d,5,on?C.bl:C.ink,900); });
  return s; }
function mapSq(hl){ let s=`<rect x="6.8" y="7.4" width="36" height="36" rx="3" fill="#17202A" opacity=".12"/>`+rect(6,6,36,36,'#FFFDF7',C.ink,3);
  const H={C:[18,18,12,12],Nside:[6,6,36,10],NWc:[6,6,12,12],S:[6,32,36,10]}[hl]; if(H) s+=`<rect x="${H[0]}" y="${H[1]}" width="${H[2]}" height="${H[3]}" rx="${hl==='C'?1.5:0}" fill="${C.bl}"/>`;
  s+=ln('M6 18H42M6 30H42M18 6V42M30 6V42','#9FA6B2',.8,'1.6 1.6')+`<rect x="6" y="6" width="36" height="36" rx="3" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  return s+`<path d="M38 7.6L40 12.6H36Z" fill="#E4484E"/>`+txt(38,15.6,'N',4.6,C.ink,900); }
const I={
 /* ---- joylashuv ---- */
 'rel:northof':()=>REF(19,27,10,9)+TGT(19,12,10,9)+arw([[24,26],[24,23]],C.ink)+txt(38,10,'N',6),
 'rel:facing':()=>water('M4 34C14 30 34 38 44 33V44H4Z')+TGT(17,14,14,10)+arw([[24,25],[24,32]]),
 'rel:next':()=>road('M2 32H46')+REF(10,16,12,10)+TGT(25,16,12,10),
 'rel:beside':()=>`<ellipse cx="18" cy="26" rx="11" ry="8" fill="${C.w}" stroke="${C.ws}" stroke-width="1.2"/>`+TGT(31,21,9,9),
 'rel:opposite':()=>road('M2 24H46',10)+REF(16,8,14,10)+TGT(16,31,14,10)+ln('M23 18V30',C.am,1.6,'2 2'),
 'rel:across':()=>road('M2 24H46',10)+REF(6,8,14,10)+TGT(26,31,14,10)+arw([[13,19],[33,30]]),
 'rel:between':()=>REF(4,18,11,11)+TGT(19,18,10,11)+REF(33,18,11,11),
 'rel:behind':()=>road('M2 40H46')+REF(14,20,20,14)+TGT(18,6,12,9)+arw([[24,46],[24,37]],C.ink),
 'rel:front':()=>road('M2 40H46')+REF(14,8,20,14)+TGT(18,25,12,9)+walker(24,44),
 'rel:corner':()=>road('M2 30H46')+road('M30 2V46')+TGT(13,13,11,10)+REF(37,13,9,10),
 'rel:end':()=>road('M2 28H36')+TGT(36,21,10,14)+walker(8,28),
 'rel:junction':()=>road('M2 34H46')+road('M24 34L10 6')+road('M24 34L40 6')+TGT(20,14,8,8),
 'rel:along':()=>road('M2 24H46')+[6,16,26,36].map(x=>TGT(x,10,7,7)).join('')+[11,21,31].map(x=>REF(x,31,7,7)).join(''),
 'rel:halfway':()=>road('M4 30H44')+walker(6,30)+REF(40,22,6,6)+TGT(20,14,8,9)+ln('M24 24V36',C.am,1.6,'2 2'),
 'rel:past':()=>road('M2 30H46')+REF(14,14,10,10)+TGT(30,14,10,10)+arw([[4,38],[40,38]]),
 'rel:before':()=>road('M2 30H46')+TGT(10,14,10,10)+water('M30 2H40V46H30Z')+rect(27,24,16,12,'#fff',C.ink,1)+arw([[3,38],[24,38]]),
 'rel:beyond':()=>`<ellipse cx="22" cy="26" rx="12" ry="9" fill="${C.w}" stroke="${C.ws}" stroke-width="1.2"/>`+walker(5,26)+TGT(37,21,9,10),
 'rel:farside':()=>water('M18 2H30V46H18Z')+walker(9,24)+TGT(34,19,10,10)+ln('M12 24H33',C.am,1.6,'2 2'),
 'rel:inside':()=>rect(6,8,36,32,'#fff',C.ink,4)+TGT(18,19,12,10),
 'rel:outside':()=>`<circle cx="20" cy="26" r="14" fill="#fff" stroke="${C.ink}" stroke-width="1.4" stroke-dasharray="3 2"/>`+TGT(36,6,9,9),
 'rel:around':()=>`<ellipse cx="24" cy="24" rx="11" ry="8" fill="${C.w}" stroke="${C.ws}" stroke-width="1.2"/>`+arwC('M24 9A17 15 0 1 1 9 18',[9,18],-100),
 'rel:overlook':()=>water('M2 34C14 30 34 38 46 33V46H2Z')+`<path d="M4 34L16 20H32L44 34Z" fill="${C.g}" stroke="${C.gs}" stroke-width="1.2"/>`+TGT(19,11,10,9)+ln('M24 21L30 38',C.am,1.6,'2 2'),
 'rel:middle':()=>ln('M4 24H44','#B08A5E',8)+ln('M4 24H44','#E9DCC4',5)+TGT(19,17,10,14),
 'rel:left':()=>road('M24 46V2',10)+arw([[24,42],[24,10]])+TGT(5,16,10,10)+REF(33,16,10,10)+txt(10,32,'L',7,C.bl),
 'rel:right':()=>road('M24 46V2',10)+arw([[24,42],[24,10]])+REF(5,16,10,10)+TGT(33,16,10,10)+txt(38,32,'R',7,C.bl),
 'rel:near':()=>REF(10,16,12,12)+TGT(28,22,9,9)+`<circle cx="16" cy="22" r="17" fill="none" stroke="${C.am}" stroke-width="1.2" stroke-dasharray="2 2"/>`,
 /* ---- harakat ---- */
 'mv:straight':()=>road('M24 46V2',12)+arw([[24,42],[24,8]]),
 'mv:left':()=>road('M24 46V22H2',12)+arw([[24,42],[24,22],[6,22]]),
 'mv:right':()=>road('M24 46V22H46',12)+arw([[24,42],[24,22],[42,22]]),
 'mv:first':()=>road('M28 46V2',9)+road('M28 32H2',7)+road('M28 14H2',7)+arw([[28,44],[28,32],[6,32]])+txt(14,26,'1',7,C.bl),
 'mv:second':()=>road('M20 46V2',9)+road('M20 34H46',7)+road('M20 14H46',7)+arw([[20,44],[20,14],[42,14]])+txt(34,8,'2',7,C.bl),
 'mv:past':()=>road('M2 30H46')+REF(18,14,12,10)+arw([[4,30],[42,30]]),
 'mv:follow':()=>ln('M6 42C12 26 32 34 28 20S16 6 34 6','#E9DFC6',7)+arwC('M6 42C12 26 32 34 28 20S16 6 38 6',[40,6],0),
 'mv:along':()=>water('M2 6H46V18H2Z')+road('M2 26H46',6)+arw([[4,26],[42,26]])+tree(10,38)+tree(30,38),
 'mv:cross':()=>road('M2 24H46',14)+[16,21,26,31].map(x=>`<rect x="${x}" y="17" width="2.6" height="14" fill="${C.ink}"/>`).join('')+arw([[24,44],[24,6]]),
 'mv:bridge':()=>water('M2 18H46V30H2Z')+rect(18,12,12,24,'#fff',C.ink,1)+arw([[24,42],[24,6]]),
 'mv:round':()=>road('M24 46V36',8)+road('M24 12V2',8)+road('M2 24H12',8)+road('M36 24H46',8)+`<circle cx="24" cy="24" r="12" fill="#fff" stroke="${C.rd}" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="${C.g}" stroke="${C.gs}"/>`+arwC('M27 36A12 12 0 1 0 14 17',[14,17],-130),
 'mv:exit3':()=>road('M24 46V36',8)+road('M24 12V2',8)+road('M2 24H12',8)+road('M36 24H46',8)+`<circle cx="24" cy="24" r="12" fill="#fff" stroke="${C.rd}" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="${C.g}" stroke="${C.gs}"/>`+txt(5,16,'1',6)+txt(30,5,'2',6)+txt(43,16,'3',6,C.bl)+arw([[27,36],[34,30],[36,24],[44,24]]),
 'mv:until':()=>road('M4 30H44')+arw([[4,30],[32,30]])+`<rect x="35" y="20" width="4" height="20" fill="${C.bl}"/>`,
 'mv:towards':()=>`<rect x="34" y="10" width="7" height="26" rx="1" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><rect x="34" y="16" width="7" height="4" fill="#E4484E"/><rect x="34" y="26" width="7" height="4" fill="#E4484E"/>`+arw([[6,40],[28,24]]),
 'mv:gate':()=>`<path d="M2 22H16M32 22H46" stroke="${C.ink}" stroke-width="4"/><rect x="14" y="17" width="4" height="10" fill="${C.ink}"/><rect x="30" y="17" width="4" height="10" fill="${C.ink}"/>`+arw([[24,44],[24,6]]),
 'mv:back':()=>road('M16 46V8',8)+road('M32 46V8',8)+arwC('M16 40V16A8 8 0 0 1 32 16V36',[32,38],90),
 'mv:up':()=>`<path d="M2 42L20 12L30 26L36 18L46 42Z" fill="${C.g}" stroke="${C.gs}" stroke-width="1.4"/>`+arw([[6,40],[18,18]]),
 'mv:end':()=>road('M4 24H38')+`<path d="M38 14V34" stroke="${C.ink}" stroke-width="3"/>`+arw([[6,24],[34,24]]),
 /* ---- yo'llar ---- */
 'rd:main':()=>road('M2 24H46',16)+ln('M2 24H46','#C9CFD9',1.4,'5 4'),
 'rd:side':()=>road('M2 34H46',14)+road('M24 34V2',7),
 'rd:path':()=>ln('M6 44C16 30 30 30 26 18S34 6 42 4','#E9DFC6',5)+ln('M6 44C16 30 30 30 26 18S34 6 42 4','#B8A77F',1.2,'2 3')+tree(10,14)+tree(36,34),
 'rd:pavement':()=>rect(2,10,44,6,'#E7E3DA','#B9B2A0',0)+road('M2 24H46',12)+rect(2,32,44,6,'#E7E3DA','#B9B2A0',0)+walker(10,13),
 'rd:cross':()=>road('M2 24H46',10)+road('M24 2V46',10),
 'rd:tj':()=>road('M2 14H46',10)+road('M24 14V46',10),
 'rd:bend':()=>road('M4 44V30Q4 12 22 12H46',10),
 'rd:round':()=>road('M24 46V36',8)+road('M24 12V2',8)+road('M2 24H12',8)+road('M36 24H46',8)+`<circle cx="24" cy="24" r="12" fill="#fff" stroke="${C.rd}" stroke-width="2"/><circle cx="24" cy="24" r="5.5" fill="${C.g}" stroke="${C.gs}"/>`,
 'rd:lights':()=>`<rect x="18" y="4" width="12" height="30" rx="3" fill="${C.ink}"/><circle cx="24" cy="11" r="3.4" fill="#E4484E"/><circle cx="24" cy="19" r="3.4" fill="${C.am}"/><circle cx="24" cy="27" r="3.4" fill="#1FAE6B"/><rect x="22.5" y="34" width="3" height="10" fill="${C.ink}"/>`,
 'rd:bridge':()=>water('M2 30C12 26 36 34 46 30V46H2Z')+`<path d="M2 26Q24 6 46 26" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M2 26H46" stroke="${C.ink}" stroke-width="2"/>`+ln('M10 26V19M18 26V14M24 26V12M30 26V14M38 26V19',C.ink,1.2),
 'rd:car':()=>rect(6,6,36,36,'#EEF0F3','#9AA0AA',3)+txt(24,25,'P',20,C.bl),
 'rd:bus':()=>`<rect x="22.5" y="20" width="3" height="24" fill="${C.ink}"/>`+rect(12,4,24,16,C.bl,C.bl,3)+txt(24,12.5,'BUS',7,'#fff'),
 'rd:zebra':()=>road('M2 24H46',16)+[10,16,22,28,34].map(x=>`<rect x="${x}" y="16" width="3.4" height="16" fill="${C.ink}"/>`).join(''),
 'rd:junction':()=>road('M2 30H46',10)+road('M30 30L10 2',9),
 'rd:yj':()=>road('M24 46V28',9)+road('M24 28L8 4',9)+road('M24 28L40 4',9),
 'rd:lane':()=>REF(4,6,12,36)+REF(32,6,12,36)+road('M24 46V2',7),
 'rd:avenue':()=>road('M24 46V2',12)+[8,20,32,44].map(y=>tree(9,y,3.6)+tree(39,y,3.6)).join(''),
 'rd:dead':()=>road('M24 46V12',12)+`<path d="M14 12H34" stroke="#E4484E" stroke-width="4"/>`,
 'rd:oneway':()=>road('M2 24H46',14)+arw([[8,24],[38,24]],C.bl),
 'rd:level':()=>road('M24 46V2',10)+ln('M2 22H46M2 28H46',C.ink,1.6)+[4,10,16,32,38,44].map(x=>`<rect x="${x-1}" y="19" width="2" height="12" fill="${C.ink}"/>`).join('')+`<path d="M12 8L20 16M20 8L12 16" stroke="#E4484E" stroke-width="2.2"/>`,
 'rd:rail':()=>ln('M2 20H46M2 28H46',C.ink,1.8)+[4,10,16,22,28,34,40].map(x=>`<rect x="${x}" y="17" width="2" height="14" fill="${C.ink}"/>`).join(''),
 'rd:footbridge':()=>road('M2 30H46',12)+rect(18,4,12,40,'#fff',C.ink,1)+walker(24,14),
 'rd:dual':()=>road('M2 16H46',10)+`<rect x="2" y="22" width="44" height="4" fill="${C.g}" stroke="${C.gs}" stroke-width=".8"/>`+road('M2 32H46',10)+arw([[6,16],[20,16]],C.bl)+arw([[42,32],[28,32]],C.bl),
 'rd:slip':()=>road('M2 34H46',12)+road('M8 34Q26 32 40 10',7),
 'rd:under':()=>road('M2 20H46',14)+`<path d="M18 46V30Q24 24 30 30V46" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`+walker(24,38),
 'rd:fly':()=>road('M24 46V2',9)+`<path d="M2 30Q24 8 46 30" fill="none" stroke="${C.rd}" stroke-width="11"/><path d="M2 30Q24 8 46 30" fill="none" stroke="#fff" stroke-width="9"/>`,
 'rd:culdesac':()=>road('M24 46V24',9)+`<circle cx="24" cy="16" r="11" fill="#fff" stroke="${C.rd}" stroke-width="2"/>`+REF(4,4,8,8)+REF(36,4,8,8),
 'rd:layby':()=>road('M2 30H46',10)+`<path d="M10 23Q16 14 24 14H30Q36 14 40 23" fill="#fff" stroke="${C.rd}" stroke-width="2"/>`+rect(19,16,9,5,C.bl,C.bl,1),
 'rd:toll':()=>road('M2 34H46',12)+rect(18,8,12,14,'#fff',C.ink,1)+`<path d="M30 26H44" stroke="#E4484E" stroke-width="3"/>`,
 'rd:track':()=>ln('M4 44Q20 28 24 16T42 4','#C9A97A',7)+ln('M4 44Q20 28 24 16T42 4','#E3CFA8',3,'3 3'),
 /* ---- joylar ---- */
 'pl:entrance':()=>rect(8,10,32,30,'#fff',C.ink,2)+`<rect x="19" y="24" width="10" height="16" fill="${C.ref}" stroke="${C.ink}" stroke-width="1.2"/>`+arw([[24,48],[24,34]],C.bl),
 'pl:exit':()=>rect(8,10,32,30,'#fff',C.ink,2)+`<rect x="19" y="24" width="10" height="16" fill="${C.ref}" stroke="${C.ink}" stroke-width="1.2"/>`+arw([[24,32],[24,46]],'#1FAE6B'),
 'pl:gate':()=>`<rect x="6" y="10" width="6" height="32" fill="${C.ink}"/><rect x="36" y="10" width="6" height="32" fill="${C.ink}"/>`+ln('M12 18H36M12 26H36M12 34H36M18 14V40M24 14V40M30 14V40',C.ink,1.4),
 'pl:reception':()=>`<path d="M15 30V24Q15 17 24 17Q33 17 33 24V30Z" fill="${C.bl}" stroke="#123C9C" stroke-width="1.2"/><circle cx="24" cy="12" r="5" fill="#F1C9A5" stroke="${C.ink}" stroke-width="1.1"/><path d="M19 10.5Q20 6 24 6.4Q28.5 6.6 29 10.6Q26 8.6 19 10.5Z" fill="${C.ink}"/>`+rect(4,28,40,14,'#C9965F','#6B4626',2)+`<rect x="3" y="26" width="42" height="4" rx="1.5" fill="#E2BE8E" stroke="#6B4626" stroke-width="1.1"/><path d="M33 25.6A3.6 3.6 0 0 1 40.2 25.6Z" fill="#F0B63C" stroke="#8A5E08" stroke-width=".9"/><circle cx="36.6" cy="21.6" r=".9" fill="#8A5E08"/>`+txt(24,36,'RECEPTION',4.6,'#FFF7EA',900),
 'pl:ticket':()=>`<path d="M6 14H42V20A4 4 0 0 0 42 28V34H6V28A4 4 0 0 0 6 20Z" fill="${C.bl}"/>`+ln('M16 14V34','#fff',1.4,'2 2')+txt(29,24,'TICKET',4.8,'#fff'),
 'pl:info':()=>`<circle cx="24" cy="24" r="18" fill="${C.bl}"/>`+txt(24,25,'i',22,'#fff',900),
 'pl:gift':()=>rect(10,20,28,22,C.bl,C.bl,2)+rect(8,14,32,8,'#6F9BF4','#6F9BF4',2)+`<rect x="22" y="14" width="4" height="28" fill="#fff"/>`+ln('M24 14C18 6 12 10 18 14M24 14C30 6 36 10 30 14','#fff',1.6),
 'pl:cafe':()=>`<path d="M10 18H34V30A8 8 0 0 1 26 38H18A8 8 0 0 1 10 30Z" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M34 21H38A4 4 0 0 1 38 29H34" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`+ln('M17 8Q15 11 17 14M23 7Q21 10 23 13M29 8Q27 11 29 14',C.am,1.4),
 'pl:wc':()=>rect(4,6,40,36,'#fff',C.ink,4)+txt(24,25,'WC',16,C.bl,900),
 'pl:firstaid':()=>rect(6,8,36,32,'#fff','#1FAE6B',4)+`<path d="M20 14H28V20H34V28H28V34H20V28H14V20H20Z" fill="#1FAE6B"/>`,
 'pl:fountain':()=>`<ellipse cx="24" cy="38" rx="18" ry="5" fill="${C.w}" stroke="${C.ws}"/><rect x="21" y="18" width="6" height="20" fill="#D3D9E0" stroke="${C.ink}" stroke-width="1.2"/>`+ln('M24 18Q14 8 8 24M24 18Q34 8 40 24M24 18V6',C.ws,1.8),
 'pl:statue':()=>rect(14,32,20,10,C.ref,C.ink,1)+`<circle cx="24" cy="12" r="4" fill="${C.ink}"/><path d="M24 16V30M18 22H30M24 30L20 32M24 30L28 32" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`,
 'pl:bench':()=>`<rect x="6" y="20" width="36" height="5" rx="1" fill="#B08A5E"/><rect x="6" y="12" width="36" height="5" rx="1" fill="#B08A5E"/><rect x="9" y="25" width="3" height="12" fill="${C.ink}"/><rect x="36" y="25" width="3" height="12" fill="${C.ink}"/>`,
 'pl:play':()=>`<path d="M8 42V14H16V42" fill="none" stroke="${C.ink}" stroke-width="2"/><path d="M16 16L40 40" stroke="#E4484E" stroke-width="4" stroke-linecap="round"/><rect x="6" y="12" width="12" height="4" fill="${C.bl}"/>`+ln('M28 6V20M38 6V20',C.ink,1.4)+rect(26,20,14,3,C.am,C.am,1),
 'pl:picnic':()=>`<rect x="8" y="20" width="32" height="5" fill="#B08A5E"/><path d="M14 25L10 40M34 25L38 40M6 32H42" stroke="#8C6A44" stroke-width="3" stroke-linecap="round"/>`+tree(38,9,6),
 'pl:bandstand':()=>`<path d="M6 18L24 6L42 18Z" fill="${C.bl}"/>`+ln('M10 18V38M24 18V38M38 18V38',C.ink,2)+rect(4,36,40,6,C.ref,C.ink,1),
 'pl:greenhouse':()=>`<path d="M6 42V20Q24 0 42 20V42Z" fill="#E6F4EC" stroke="${C.ink}" stroke-width="1.6"/>`+ln('M15 42V14M24 42V8M33 42V14M6 30H42',C.gs,1.2),
 'pl:pond':()=>`<ellipse cx="24" cy="28" rx="19" ry="11" fill="${C.w}" stroke="${C.ws}" stroke-width="1.4"/>`+ln('M14 28Q18 25 22 28T30 28',C.ws,1.4)+ln('M8 22V12M11 22V14',C.gs,1.6),
 'pl:lake':()=>`<path d="M6 26C6 12 22 8 34 12S46 30 36 38S6 40 6 26Z" fill="${C.w}" stroke="${C.ws}" stroke-width="1.4"/>`+tree(10,8)+tree(42,42),
 'pl:stream':()=>`<path d="M2 12C14 10 18 22 26 24S40 34 46 40" fill="none" stroke="${C.ws}" stroke-width="8"/><path d="M2 12C14 10 18 22 26 24S40 34 46 40" fill="none" stroke="${C.w}" stroke-width="6"/>`+tree(10,34)+tree(38,10),
 'pl:river':()=>water('M2 14C16 10 30 22 46 16V32C30 38 16 26 2 30Z')+ln('M10 22Q16 20 22 23',C.ws,1.4),
 'pl:canal':()=>water('M2 18H46V30H2Z')+ln('M2 14H46M2 34H46','#B9B2A0',2)+`<path d="M14 21H30L27 27H17Z" fill="#E4484E"/>`,
 'pl:lock':()=>water('M2 18H46V30H2Z')+`<path d="M18 14V34M30 14V34" stroke="${C.ink}" stroke-width="3"/>`+ln('M2 14H46M2 34H46','#B9B2A0',2),
 'pl:dock':()=>`<path d="M2 6H46V18H30V42H18V18H2Z" fill="${C.w}" stroke="${C.ws}" stroke-width="1.2"/>`+rect(20,24,8,10,'#fff',C.ink,1),
 'pl:jetty':()=>water('M2 26H46V46H2Z')+`<rect x="20" y="8" width="8" height="32" fill="#E9DCC4" stroke="#8C7350"/>`+ln('M20 16H28M20 24H28M20 32H28','#B9A57F',1),
 'pl:pier':()=>water('M2 22H46V46H2Z')+`<rect x="20" y="4" width="8" height="40" fill="#E9DCC4" stroke="#8C7350"/>`+ln('M20 12H28M20 20H28M20 28H28M20 36H28','#B9A57F',1)+`<rect x="14" y="4" width="20" height="6" fill="${C.ref}" stroke="${C.ink}"/>`,
 'pl:harbour':()=>water('M2 20H46V46H2Z')+`<path d="M6 20V38Q24 44 42 38V30" fill="none" stroke="#8C7350" stroke-width="3"/><path d="M18 28H30L27 33H21Z" fill="${C.bl}"/><path d="M24 28V20L30 26Z" fill="#fff" stroke="${C.ink}" stroke-width=".8"/>`,
 'pl:lighthouse':()=>`<path d="M18 42L20 12H28L30 42Z" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><path d="M19.2 24H28.8L29.4 32H18.6Z" fill="#E4484E"/>`+rect(18,6,12,6,'#FFE9A8',C.ink,1)+ln('M30 9L44 5M30 9L44 13',C.am,1.4),
 'pl:beach':()=>water('M2 30C16 26 30 34 46 30V46H2Z')+`<path d="M2 30C16 26 30 34 46 30V20H2Z" fill="#F3E6BE"/>`+`<path d="M30 8Q38 8 40 16H20Q22 8 30 8Z" fill="#E4484E"/><path d="M30 16V28" stroke="${C.ink}" stroke-width="1.6"/>`,
 'pl:cliff':()=>water('M2 36H46V46H2Z')+`<path d="M2 14H24L30 36H2Z" fill="#C8BFAE" stroke="${C.ink}" stroke-width="1.4"/>`+ln('M4 14H24',C.gs,3),
 'pl:hill':()=>`<path d="M2 42Q24 4 46 42Z" fill="${C.g}" stroke="${C.gs}" stroke-width="1.6"/>`+ln('M12 32Q24 22 36 32',C.gs,1.2),
 'pl:woods':()=>tree(12,18,8)+tree(30,14,9)+tree(22,32,9)+tree(40,32,7),
 'rd:lane':()=>road('M24 48V0',7)+[[4,12],[4,26],[32,6],[32,20],[32,34]].map(([x,y],i)=>REF(x,y,11,9)).join('')+tree(8,42,3.6)+tree(40,46,3),
 'pl:field':()=>rect(4,10,40,30,'#F2EED2','#D2C99B',2)+ln('M8 18H40M8 25H40M8 32H40','#D2C99B',1.2),
 'pl:orchard':()=>[[12,14],[30,14],[12,32],[30,32]].map(([x,y])=>tree(x,y,7)+`<circle cx="${x+2}" cy="${y-1}" r="1.8" fill="#E4484E"/>`).join(''),
 'pl:hedge':()=>`<rect x="4" y="18" width="40" height="14" rx="7" fill="#8EBE76" stroke="#6E9E5A" stroke-width="1.4"/>`+ln('M8 36H40','#B08A5E',2),
 'pl:fence':()=>[8,16,24,32,40].map(x=>`<path d="M${x-2} 40V14L${x} 10L${x+2} 14V40Z" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>`).join('')+ln('M4 20H44M4 32H44',C.ink,1.4),
 'pl:wall':()=>[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${4+c*8+(r%2?4:0)}" y="${10+r*7}" width="8" height="7" fill="#D8CDB8" stroke="${C.ink}" stroke-width=".8"/>`).join('')).join(''),
 'pl:tower':()=>`<rect x="15" y="14" width="18" height="28" fill="#D8CDB8" stroke="${C.ink}" stroke-width="1.4"/><path d="M13 14V8H17V11H21V8H27V11H31V8H35V14Z" fill="#D8CDB8" stroke="${C.ink}" stroke-width="1.4"/>`+rect(21,30,6,12,C.ink,C.ink,3),
 'pl:hall':()=>`<path d="M4 18L24 6L44 18Z" fill="#C9B79C" stroke="${C.ink}" stroke-width="1.4"/>`+rect(6,18,36,22,'#fff',C.ink,0)+ln('M12 22V36M20 22V36M28 22V36M36 22V36',C.ink,1.4),
 'pl:gallery':()=>rect(6,10,36,28,'#fff',C.ink,2)+rect(11,15,26,18,'#E8F0FF',C.bl,1)+`<path d="M13 31L20 22L26 28L30 24L35 31Z" fill="${C.bl}"/>`,
 'pl:library':()=>[[8,'#2F6FED'],[15,'#E4484E'],[22,'#1FAE6B'],[29,'#E0A429']].map(([x,c])=>`<rect x="${x}" y="10" width="6" height="30" rx="1" fill="${c}"/>`).join('')+`<rect x="34" y="12" width="6" height="28" rx="1" fill="#8C95A6" transform="rotate(12 37 26)"/>`+ln('M4 41H44',C.ink,2),
 'pl:museum':()=>`<path d="M4 16L24 6L44 16Z" fill="${C.ref}" stroke="${C.ink}" stroke-width="1.4"/>`+ln('M10 18V36M18 18V36M30 18V36M38 18V36',C.ink,3)+rect(4,36,40,6,C.ref,C.ink,0),
 'pl:stables':()=>`<path d="M4 20L24 8L44 20Z" fill="#B5563D"/>`+rect(6,20,36,20,'#E3CFA8',C.ink,0)+`<path d="M16 40V28H32V40" fill="none" stroke="${C.ink}" stroke-width="1.6"/>`+ln('M16 34H32',C.ink,1.2),
 'pl:barn':()=>`<path d="M4 22L10 10H38L44 22Z" fill="#B5563D"/>`+rect(6,22,36,18,'#C9573E',C.ink,0)+`<path d="M18 40V28H30V40M18 28L30 40M30 28L18 40" stroke="#fff" stroke-width="1.4" fill="none"/>`,
 'pl:tents':()=>`<path d="M4 40L16 16L28 40Z" fill="${C.am}" stroke="${C.ink}" stroke-width="1.4"/><path d="M22 40L34 20L46 40Z" fill="${C.bl}" stroke="${C.ink}" stroke-width="1.4"/>`+ln('M16 16V40M34 20V40',C.ink,1),
 'pl:platform':()=>water('M2 34H46V46H2Z')+rect(10,22,28,4,'#B08A5E','#8C6A44',1)+ln('M14 26V40M34 26V40',C.ink,2)+walker(24,17)+ln('M28 16L40 12',C.am,1.4,'2 2'),
 'pl:hide':()=>`<path d="M6 22L24 10L42 22Z" fill="#5A4632"/>`+rect(8,22,32,18,'#A7845C',C.ink,0)+rect(14,27,20,4,C.ink,C.ink,1)+ln('M2 42V30M5 42V32M44 42V30',C.gs,1.6),
 'pl:boardwalk':()=>`<rect x="2" y="12" width="44" height="26" fill="#E2EEDF"/>`+ln('M4 18h6M14 32h6M30 18h6M34 32h6','#8DB29A',1.4)+ln('M2 25H46','#B08A5E',9)+ln('M8 21V29M16 21V29M24 21V29M32 21V29M40 21V29','#8C6A44',1.2),
 /* ---- tuzoqlar ---- */
 'trap:left':()=>road('M2 30H46',10)+arw([[6,30],[40,30]])+TGT(18,12,10,9)+REF(18,39,10,7)+txt(38,12,'N',6)+txt(23,8,'L',6,C.bl),
 'trap:but':()=>REF(6,8,14,12)+`<path d="M6 8L20 20M20 8L6 20" stroke="#E4484E" stroke-width="2.4"/>`+TGT(28,28,14,12)+arw([[16,24],[28,32]]),
 'trap:moved':()=>REF(6,10,12,12)+`<path d="M6 10L18 22M18 10L6 22" stroke="#E4484E" stroke-width="2"/>`+arwC('M14 26Q20 40 30 34',[30,34],-30)+TGT(30,26,12,12),
 'trap:not':()=>`<circle cx="24" cy="24" r="16" fill="none" stroke="#E4484E" stroke-width="3"/><path d="M13 13L35 35" stroke="#E4484E" stroke-width="3"/>`+REF(17,18,14,12),
 'trap:order':()=>[['19',8],['20',18],['21',28],['22',38]].map(([t,y],i)=>rect(6,y-4,10,8,i===0?C.bl:'#fff',C.bl,2)+txt(11,y,t,5,i===0?'#fff':C.bl)).join('')+arw([[22,8],[22,40]]),
 'trap:look':()=>`<circle cx="24" cy="21" r="15" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M24 21V10.5M24 21L31 25" stroke="${C.bl}" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="21" r="1.6" fill="${C.ink}"/>`+txt(24,42.6,'30 s',6.4),
 'trap:syn':()=>rect(4,8,18,12,'#fff',C.ink,3)+txt(13,14,'café',5.5)+rect(26,28,18,12,C.bl,C.bl,3)+txt(35,34,'coffee',5,'#fff')+arw([[16,22],[28,30]]),
 'trap:format':()=>rect(8,4,32,40,'#fff',C.ink,3)+txt(24,12,'19–23',7,C.bl)+ln('M13 20H35M13 27H35M13 34H28','#C9CFD9',2)
};
/* ---------- IZOMETRIK RENDER ----------
   Sahna funksiyalari 48×48 tepadan-ko'rinish koordinatalarida yoziladi. ISO rejimida:
   yer qatlami (yo'l, suv, strelka) matritsa bilan izometrik tekislikka yotqiziladi,
   binolar, daraxtlar, odam va yozuvlar esa alohida 3D obyekt sifatida chuqurlik bo'yicha chiziladi. */
let ISO=null, UIDN=0;
const IA=1.22, IV=.56, ICX=60, ICY=33, IZ=1.12;
const P=(x,y,z)=>[ICX+IA*(x-y), ICY+IA*IV*(x+y)-(z||0)*IZ];
const pt=p=>`${f1(p[0])} ${f1(p[1])}`;
const poly=(ps,fill,extra)=>`<path d="M${ps.map(pt).join('L')}Z" fill="${fill}"${extra||''}/>`;
function objTree(o){ const {x,y,r}=o, R=r*1.05, b=P(x,y,0), c=P(x,y,R*1.25+2), u=o.uid;
  let s=`<ellipse cx="${f1(b[0]+R*.9)}" cy="${f1(b[1]+R*.15)}" rx="${f1(R*1.25)}" ry="${f1(R*.55)}" fill="#1C2A14" opacity=".22"/>`+
   `<path d="M${f1(b[0]-.7)} ${f1(b[1])}L${f1(b[0]-.5)} ${f1(c[1]+R*.4)}H${f1(b[0]+.5)}L${f1(b[0]+.7)} ${f1(b[1])}Z" fill="#7A5232"/>`+
   `<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="${f1(R*1.18)}" fill="url(#${u}tr)" stroke="#3E7A36" stroke-width=".6"/>`+
   `<circle cx="${f1(c[0]-R*.42)}" cy="${f1(c[1]-R*.5)}" r="${f1(R*.62)}" fill="url(#${u}tr2)"/>`;
  if(o.apple) [[.5,.1],[-.4,.4],[.1,-.5],[.7,-.4],[-.6,-.2]].forEach(([a,b2])=>{ s+=`<circle cx="${f1(c[0]+a*R)}" cy="${f1(c[1]+b2*R)}" r="${f1(R*.16)}" fill="#E4484E" stroke="#8E2A22" stroke-width=".3"/>`; });
  return s; }
function objMan(o){ const b=P(o.x,o.y,o.z0||0);
  return `<ellipse cx="${f1(b[0])}" cy="${f1(b[1])}" rx="6.2" ry="3.1" fill="#F07A12" opacity=".25" stroke="#F07A12" stroke-width=".8"/><ellipse cx="${f1(b[0]+1.6)}" cy="${f1(b[1]+.3)}" rx="2.6" ry="1.1" fill="#1C2A14" opacity=".3"/>`+
   `<path d="M${f1(b[0]-2.1)} ${f1(b[1])}V${f1(b[1]-5.8)}Q${f1(b[0])} ${f1(b[1]-8.6)} ${f1(b[0]+2.1)} ${f1(b[1]-5.8)}V${f1(b[1])}Z" fill="#F07A12" stroke="#8A3E05" stroke-width=".6"/>`+
   `<circle cx="${f1(b[0])}" cy="${f1(b[1]-9.6)}" r="2.2" fill="#F5CBA7" stroke="#8A3E05" stroke-width=".6"/>`; }
function objTxt(o){ const p=P(o.x,o.y,o.z||5); return `<text x="${f1(p[0])}" y="${f1(p[1])}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="${f1(o.s*1.45)}" fill="${o.c}" paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round">${o.t}</text>`; }
/* ---------- 3D obyektlar ---------- */
const WL={stone:['#FBF6EC','#E8DCC6','#CDBDA0'],white:['#FFFFFF','#F1F2F4','#D6DAE0'],blue:['#E6EEFF','#BFD0F6','#93AEEA'],red:['#E8695A','#C94A3C','#A8392E'],
  wood:['#D9B07E','#B98A57','#946A40'],brick:['#E3A07E','#C9805F','#A86448'],glass:['#E6F6F8','#CBEAF0','#A9D7E2'],green:['#9CCB78','#76AD55','#5A8F40'],grey:['#E9EAEC','#C9CCD2','#A4A9B2'],cream:['#FFF7E6','#F2E3C2','#D9C59C']};
const RF={terra:'#C8674A',slate:'#6F7E92',blue:'#2F66E0',brown:'#8A5A3A',red:'#B8402F',green:'#4E8A44',grey:'#9AA1AC',glass:'#BFE6EE',sand:'#D6B58A'};
function face(side,x,y,w,h,z){ // matritsa: yuz tekisligida (u → bo'ylab, v → pastga, dunyo birliklarida)
  if(side==='L'){ const o=P(x,y+h,z); return `matrix(${IA} ${f1(IA*IV)} 0 ${IZ} ${f1(o[0])} ${f1(o[1])})`; }
  const o=P(x+w,y+h,z); return `matrix(${IA} ${f1(-IA*IV)} 0 ${IZ} ${f1(o[0])} ${f1(o[1])})`; }
function objBox(o){
  const {x,y,w,h,tg}=o, z0=o.z0||0, z=z0+o.z;
  const wl=o.wl||(tg?WL.blue:WL.stone), rc=o.rc||(tg?RF.blue:RF.terra), ol=o.ol||(tg?'#123C9C':'#5A4636');
  const rfs=[sh(rc,.28),sh(rc,.06),sh(rc,-.14),sh(rc,-.3)];
  let s='';
  if(o.shadow!==false&&!z0){ const k=Math.min(z,16)*.5; s+=poly([P(x+w,y),P(x+w+k,y+k*.3),P(x+w+k,y+h+k*.3),P(x+k*.25,y+h+k*.5),P(x,y+h)],'#1C2A14',' opacity=".2"'); }
  if(o.glow||tg) s+=`<ellipse cx="${f1(P(x+w/2,y+h/2)[0])}" cy="${f1(P(x+w/2,y+h/2)[1])}" rx="${f1(IA*(w+h)*.62+4)}" ry="${f1(IA*(w+h)*.31+2)}" fill="#2563EB" fill-opacity=".08" stroke="#2563EB" stroke-width="1.5" stroke-opacity=".5"/>`;
  const L=[P(x,y+h,z0),P(x+w,y+h,z0),P(x+w,y+h,z),P(x,y+h,z)], R=[P(x+w,y,z0),P(x+w,y+h,z0),P(x+w,y+h,z),P(x+w,y,z)];
  const sw=` stroke="${ol}" stroke-width="${o.lw||.7}" stroke-linejoin="round"`;
  s+=poly(L,wl[1],sw)+poly(R,wl[2],sw);
  if(o.tex==='brick'){ for(let zz=z0+1.4;zz<z-.4;zz+=1.4){ s+=`<path d="M${pt(P(x,y+h,zz))}L${pt(P(x+w,y+h,zz))}M${pt(P(x+w,y,zz))}L${pt(P(x+w,y+h,zz))}" stroke="${ol}" stroke-width=".3" opacity=".45"/>`; } }
  if(o.tex==='strata'){ for(let zz=z0+2;zz<z-.5;zz+=2.2){ s+=`<path d="M${pt(P(x,y+h,zz))}L${pt(P(x+w*.4,y+h,zz+.6))}L${pt(P(x+w,y+h,zz-.3))}M${pt(P(x+w,y,zz+.4))}L${pt(P(x+w,y+h,zz))}" stroke="${ol}" stroke-width=".4" opacity=".5" fill="none"/>`; } }
  if(o.tex==='planks'){ for(let t=1.2;t<w;t+=1.4) s+=`<path d="M${pt(P(x+t,y+h,z0))}L${pt(P(x+t,y+h,z))}" stroke="${ol}" stroke-width=".3" opacity=".5"/>`; for(let t=1.2;t<h;t+=1.4) s+=`<path d="M${pt(P(x+w,y+t,z0))}L${pt(P(x+w,y+t,z))}" stroke="${ol}" stroke-width=".3" opacity=".5"/>`; }
  if(o.tex==='frame'){ for(let a=2;a<w;a+=2.6) s+=`<path d="M${pt(P(x+a,y+h,z0))}L${pt(P(x+a,y+h,z))}" stroke="${ol}" stroke-width=".35" opacity=".7"/>`; for(let a=2;a<h;a+=2.6) s+=`<path d="M${pt(P(x+w,y+a,z0))}L${pt(P(x+w,y+a,z))}" stroke="${ol}" stroke-width=".35" opacity=".7"/>`; s+=`<path d="M${pt(P(x,y+h,z0+z*.0+3))}L${pt(P(x+w,y+h,3))}L${pt(P(x+w,y,3))}" stroke="${ol}" stroke-width=".35" opacity=".7" fill="none"/>`; }
  // derazalar
  if(o.win!==false&&o.z>=5){ const wc=o.winc||(tg?'#E1EBFF':'#BFDDF0'), wh=o.wh||2.4;
    const win=(side,a0,a1,zz)=>{ const q=(t,zv)=>side==='L'?P(x+t,y+h,zv):P(x+w,y+t,zv); return poly([q(a0,zz),q(a1,zz),q(a1,zz+wh),q(a0,zz+wh)],wc,` stroke="${ol}" stroke-width=".45"`)+`<path d="M${pt(q(a0+.3,zz+wh-.4))}L${pt(q(a1-.6,zz+wh-.4))}" stroke="#fff" stroke-width=".5" opacity=".8"/>`; };
    const floors=Math.max(1,Math.floor((o.z-2.5)/(o.fh||5))), skipL=o.sign&&o.sign.face!=='R';
    for(let f=0;f<floors;f++){ const zz=z0+2.4+f*(o.fh||5); if(skipL&&f===floors-1&&o.z<9) continue;
      for(let t=1.4;t<w-1.6;t+=3.4) if(!(f===0&&o.door!==false&&Math.abs(t+.95-w/2)<2.4)&&!(skipL&&f===floors-1)) s+=win('L',t,Math.min(t+1.9,w-1),zz);
      for(let t=1.4;t<h-1.6;t+=3.4) s+=win('R',t,Math.min(t+1.9,h-1),zz); } }
  if(o.door!==false&&o.z>=4){ const dw=o.dw||1.2, dc=o.dc||(tg?'#1D4AB8':'#7A5236'), dz=Math.min(3.8,o.z-1);
    s+=poly([P(x+w/2-dw,y+h,z0),P(x+w/2+dw,y+h,z0),P(x+w/2+dw,y+h,z0+dz),P(x+w/2-dw,y+h,z0+dz)],dc,` stroke="${ol}" stroke-width=".45"`); }
  if(o.awn){ const a0=o.awn.a0??1, a1=o.awn.a1??(w-1), za=o.awn.z??(z0+4.6), dp=2.6; const n=Math.max(3,Math.round((a1-a0)/1.4));
    for(let i=0;i<n;i++){ const t0=a0+(a1-a0)*i/n, t1=a0+(a1-a0)*(i+1)/n; s+=poly([P(x+t0,y+h,za),P(x+t1,y+h,za),P(x+t1,y+h+dp,za-1.8),P(x+t0,y+h+dp,za-1.8)],i%2?'#fff':o.awn.c,` stroke="${sh(o.awn.c,-.4)}" stroke-width=".3"`); } }
  // tom
  const e=o.roof==='flat'||o.roof==='none'?0:.7, X0=x-e, Y0=y-e, X1=x+w+e, Y1=y+h+e;
  const A=P(X0,Y0,z),B=P(X1,Y0,z),Cc=P(X1,Y1,z),D=P(X0,Y1,z);
  if(o.roof==='flat'){ s+=poly([A,B,Cc,D],o.top||sh(wl[0],-.04),sw); const i=.8; s+=poly([P(x+i,y+i,z),P(x+w-i,y+i,z),P(x+w-i,y+h-i,z),P(x+i,y+h-i,z)],sh(o.top||wl[0],-.1)); }
  else if(o.roof==='none'){ s+=poly([A,B,Cc,D],o.top||wl[0],sw); }
  else { const along=o.ridge||(w>=h?'x':'y'), span=along==='x'?(Y1-Y0):(X1-X0), rh=o.rh||(span*.48+1), zt=z+rh;
    if(o.roof==='gable'){
      if(along==='x'){ const ym=(Y0+Y1)/2, r1=P(X0,ym,zt), r2=P(X1,ym,zt);
        s+=poly([A,B,r2,r1],rfs[0],sw)+poly([D,Cc,r2,r1],rfs[2],sw)+poly([P(x+w,y,z),P(x+w,y+h,z),P(x+w,(y+y+h)/2,zt-.2)],wl[2],sw); }
      else { const xm=(X0+X1)/2, r1=P(xm,Y0,zt), r2=P(xm,Y1,zt);
        s+=poly([A,r1,r2,D],rfs[1],sw)+poly([B,Cc,r2,r1],rfs[3],sw)+poly([P(x,y+h,z),P(x+w,y+h,z),P((x+x+w)/2,y+h,zt-.2)],wl[1],sw); }
    } else { let rg; if(along==='x'){ const r=(Y1-Y0)/2; rg=[[X0+r,Y0+r],[X1-r,Y0+r]]; } else { const r=(X1-X0)/2; rg=[[X0+r,Y0+r],[X0+r,Y1-r]]; }
      const r1=P(rg[0][0],rg[0][1],zt), r2=P(rg[1][0],rg[1][1],zt);
      if(along==='x') s+=poly([A,B,r2,r1],rfs[0])+poly([A,r1,D],rfs[1])+poly([D,Cc,r2,r1],rfs[2])+poly([B,Cc,r2],rfs[3]);
      else s+=poly([A,B,r1],rfs[0])+poly([A,r1,r2,D],rfs[1])+poly([D,Cc,r2],rfs[2])+poly([B,Cc,r2,r1],rfs[3]);
      s+=`<path d="M${pt(A)}L${pt(B)}L${pt(Cc)}L${pt(D)}Z M${pt(r1)}L${pt(r2)}" fill="none"${sw}/>`; }
    o._zt=zt; }
  if(o.crenel){ for(let t=0;t<w;t+=2.2) s+=objBox({x:x+t,y:y+h-1.1,w:1.1,h:1.1,z:1.4,z0:z,wl,roof:'none',win:false,door:false,shadow:false,ol}); for(let t=0;t<h-1.1;t+=2.2) s+=objBox({x:x+w-1.1,y:y+t,w:1.1,h:1.1,z:1.4,z0:z,wl,roof:'none',win:false,door:false,shadow:false,ol}); }
  if(o.sign){ const g=o.sign, side=g.face||'L', len=side==='L'?w:h, sw2=g.w||Math.min(len-1.2,g.t.length*(g.fs||2.6)*.72+2), a=(len-sw2)/2, zz=g.z??(z-(o.roof==='flat'||o.roof==='none'?.6:1)), hh=g.h||3.4;
    s+=`<g transform="${face(side,x,y,w,h,zz)}"><rect x="${f1(a)}" y=".2" width="${f1(sw2)}" height="${hh}" rx=".4" fill="${g.bg}" stroke="${g.ol||sh(g.bg,-.45)}" stroke-width=".25"/>`+(g.icon||`<text x="${f1(len/2)}" y="${f1(.2+hh/2+.08)}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="${g.fs||2.6}" fill="${g.fg}">${g.t}</text>`)+`</g>`; }
  if(tg&&o.pin!==false){ const top=P(x+w/2,y+h/2,(o._zt||z)+6); s+=`<g transform="translate(${f1(top[0])} ${f1(top[1])})"><path d="M0 7C-1 4.4-5.4 1.8-5.4-2.2A5.4 5.4 0 0 1 5.4-2.2C5.4 1.8 1 4.4 0 7Z" fill="#2563EB" stroke="#fff" stroke-width="1.2"/><circle cy="-2.2" r="2" fill="#fff"/></g>`; }
  return s; }
/* silindr (minora, mayoq, favvora havzasi) */
function cyl(x,y,r,z,c,{z0=0,top,bands,ol}={}){ const b=P(x,y,z0), t=P(x,y,z0+z), rx=r*IA*1.414, ry=rx*IV; ol=ol||sh(c,-.5);
  const gid='cg'+(++UIDN); let s=`<defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="${sh(c,.25)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${sh(c,-.28)}"/></linearGradient></defs>`;
  s+=`<path d="M${f1(b[0]-rx)} ${f1(b[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(b[0]+rx)} ${f1(b[1])}V${f1(t[1])}A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(b[0]-rx)} ${f1(t[1])}Z" fill="url(#${gid})" stroke="${ol}" stroke-width=".6"/>`;
  if(bands) bands.forEach(([za,zb,bc])=>{ const p1=P(x,y,z0+za), p2=P(x,y,z0+zb); s+=`<path d="M${f1(p1[0]-rx)} ${f1(p1[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(p1[0]+rx)} ${f1(p1[1])}V${f1(p2[1])}A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(p1[0]-rx)} ${f1(p2[1])}Z" fill="${bc}" opacity=".9"/>`; });
  s+=`<ellipse cx="${f1(t[0])}" cy="${f1(t[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${top||sh(c,.15)}" stroke="${ol}" stroke-width=".6"/>`;
  return s; }
const cone=(x,y,r,z0,hz,c)=>{ const b=P(x,y,z0), t=P(x,y,z0+hz), rx=r*IA*1.414, ry=rx*IV; return `<path d="M${f1(b[0]-rx)} ${f1(b[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(b[0]+rx)} ${f1(b[1])}L${f1(t[0])} ${f1(t[1])}Z" fill="${c}" stroke="${sh(c,-.45)}" stroke-width=".6" stroke-linejoin="round"/><path d="M${f1(t[0])} ${f1(t[1])}L${f1(b[0]-rx*.2)} ${f1(b[1]+ry)}L${f1(b[0]+rx)} ${f1(b[1])}Z" fill="#000" opacity=".14"/>`; };
const gshadow=(x,y,r)=>{ const b=P(x,y,0); return `<ellipse cx="${f1(b[0]+r*.9)}" cy="${f1(b[1]+r*.2)}" rx="${f1(r*IA*1.6)}" ry="${f1(r*IA*.7)}" fill="#1C2A14" opacity=".2"/>`; };
/* tayyor narsalar */
const OB={
 box:(o)=>objBox(o),
 tent:({x,y,w,h,c})=>{ const z=Math.min(w,h)*.8+2, xm=x+w/2; const A=P(x,y,0),B=P(x,y+h,0),Cc=P(x+w,y+h,0),D=P(x+w,y,0),r1=P(xm,y,z),r2=P(xm,y+h,z);
   return poly([D,Cc,P(x+w+2,y+h+1,0),P(x+w+2,y+1,0)],'#1C2A14',' opacity=".18"')+poly([A,B,r2,r1],sh(c,.15),` stroke="${sh(c,-.45)}" stroke-width=".6"`)+poly([D,Cc,r2,r1],sh(c,-.18),` stroke="${sh(c,-.45)}" stroke-width=".6"`)+poly([B,Cc,r2],sh(c,.05),` stroke="${sh(c,-.45)}" stroke-width=".6"`)+poly([P(xm-.9,y+h,0),P(xm+.9,y+h,0),P(xm,y+h,z*.7)],sh(c,-.55)); },
 bench:({x,y})=>objBox({x,y,w:7,h:1.4,z:1.2,z0:2,wl:WL.wood,roof:'none',win:false,door:false})+objBox({x,y:y-.2,w:7,h:.5,z:2.4,z0:3.2,wl:WL.wood,roof:'none',win:false,door:false,shadow:false})+[0,6.4].map(t=>objBox({x:x+t,y:y+.4,w:.6,h:.6,z:2,wl:WL.grey,roof:'none',win:false,door:false,shadow:false})).join(''),
 table:({x,y})=>objBox({x:x,y:y-2.6,w:7,h:1.4,z:.8,z0:1.8,wl:WL.wood,roof:'none',win:false,door:false})+objBox({x:x,y:y+2.2,w:7,h:1.4,z:.8,z0:1.8,wl:WL.wood,roof:'none',win:false,door:false})+[[.6,-.4],[5.8,-.4],[.6,1],[5.8,1]].map(([a,b])=>objBox({x:x+a,y:y+b,w:.6,h:.6,z:3.4,wl:WL.wood,roof:'none',win:false,door:false,shadow:false})).join('')+objBox({x,y:y-1,w:7,h:3,z:.7,z0:3.4,wl:WL.wood,roof:'none',win:false,door:false}),
 umbrella:({x,y,c,z})=>{ z=z||9; const b=P(x,y,0),t=P(x,y,z); return gshadow(x,y,3.4)+`<path d="M${f1(b[0])} ${f1(b[1])}V${f1(t[1])}" stroke="#5A4636" stroke-width=".9"/>`+cone(x,y,4.6,z-1.6,2.6,c); },
 lamp:({x,y})=>{ const b=P(x,y,0),t=P(x,y,10); return `<path d="M${f1(b[0])} ${f1(b[1])}V${f1(t[1])}" stroke="#2B3140" stroke-width="1"/><circle cx="${f1(t[0])}" cy="${f1(t[1]-1)}" r="1.6" fill="#FFE08A" stroke="#2B3140" stroke-width=".6"/>`; },
 man:(o)=>objMan(o), tree:(o)=>objTree(o),
 car:({x,y,c,rot})=>{ const v=rot==='y'; const w=v?3:6, h=v?6:3; return objBox({x,y,w,h,z:1.7,z0:.5,wl:[sh(c,.2),c,sh(c,-.2)],roof:'none',top:sh(c,.15),win:false,door:false,lw:.5,ol:sh(c,-.55)})+objBox({x:x+(v?.4:1.6),y:y+(v?1.4:.4),w:v?2.2:2.8,h:v?2.8:2.2,z:1.3,z0:2.2,wl:['#CFE6F5','#9CC7E4','#7AAFD3'],roof:'none',top:sh(c,.1),win:false,door:false,shadow:false,lw:.4,ol:sh(c,-.55)}); },
 post:({x,y,z,c})=>objBox({x:x-.4,y:y-.4,w:.8,h:.8,z:z||6,wl:c||WL.grey,roof:'none',win:false,door:false,lw:.4,ol:'#3A3F4A'}),
 hill:({x,y,rx,hz,c})=>{ const b=P(x,y,0), RX=rx*IA*1.414, RY=RX*IV, top=b[1]-hz; const gid='hg'+(++UIDN);
   return `<defs><radialGradient id="${gid}" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="${sh(c,.35)}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${sh(c,-.3)}"/></radialGradient></defs>`+
   `<ellipse cx="${f1(b[0]+RX*.25)}" cy="${f1(b[1]+RY*.15)}" rx="${f1(RX*1.05)}" ry="${f1(RY*1.05)}" fill="#1C2A14" opacity=".18"/>`+
   `<path d="M${f1(b[0]-RX)} ${f1(b[1])}C${f1(b[0]-RX*.7)} ${f1(top+RY*.2)} ${f1(b[0]-RX*.25)} ${f1(top)} ${f1(b[0])} ${f1(top)}C${f1(b[0]+RX*.3)} ${f1(top)} ${f1(b[0]+RX*.7)} ${f1(top+RY*.2)} ${f1(b[0]+RX)} ${f1(b[1])}A${f1(RX)} ${f1(RY)} 0 0 1 ${f1(b[0]-RX)} ${f1(b[1])}Z" fill="url(#${gid})" stroke="${sh(c,-.4)}" stroke-width=".7"/>`+
   `<path d="M${f1(b[0]-RX*.62)} ${f1(b[1]-hz*.42)}Q${f1(b[0])} ${f1(b[1]-hz*.3)} ${f1(b[0]+RX*.62)} ${f1(b[1]-hz*.42)}" fill="none" stroke="${sh(c,-.25)}" stroke-width=".6" opacity=".6"/>`; },
 boat:({x,y,c})=>{ const p=(a,b,z)=>pt(P(x+a,y+b,z||0)); return `<path d="M${p(-4,-1.6)}L${p(3,-1.6)}L${p(5,0)}L${p(3,1.6)}L${p(-4,1.6)}Z" fill="#1C2A14" opacity=".2" transform="translate(1.5 1)"/><path d="M${p(-4,-1.6,1.4)}L${p(3,-1.6,1.4)}L${p(5,0,1.4)}L${p(3,1.6,1.4)}L${p(-4,1.6,1.4)}Z" fill="#fff" stroke="#2B3140" stroke-width=".6"/><path d="M${p(-4,1.6,0)}L${p(3,1.6,0)}L${p(5,0,0)}L${p(5,0,1.4)}L${p(3,1.6,1.4)}L${p(-4,1.6,1.4)}Z" fill="${c||'#E4484E'}" stroke="#2B3140" stroke-width=".6"/><path d="M${p(-3,-1,1.4)}L${p(2.6,-1,1.4)}L${p(3.6,0,1.4)}L${p(2.6,1,1.4)}L${p(-3,1,1.4)}Z" fill="#C99A63"/>`; },
 fn:(o)=>o.f(),
};
function objDraw(o){ if(o.k==='txt') return objTxt(o); if(o.k==='box') return objBox(o); if(OB[o.k]) return OB[o.k](o); return ''; }
const ob=(k,o)=>{ if(ISO){ ISO.push(Object.assign({k,d:(o.x||0)+(o.y||0)+((o.w||0)+(o.h||0))/2},o)); } return ''; };
const BX=(x,y,w,h,z,o)=>ob('box',Object.assign({x,y,w,h,z},o||{}));
function isoWrap(ground,objs,u){
  const T=4.5, top=[P(0,0),P(48,0),P(48,48),P(0,48)];
  let s=`<defs><clipPath id="${u}cl"><rect width="48" height="48"/></clipPath>`+
   `<linearGradient id="${u}gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9F2DA"/><stop offset="1" stop-color="#CFE0B8"/></linearGradient>`+
   `<radialGradient id="${u}tr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9FD27C"/><stop offset="1" stop-color="#4E9443"/></radialGradient>`+
   `<radialGradient id="${u}tr2" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#C9EDA8"/><stop offset="1" stop-color="#7DBE5E" stop-opacity="0"/></radialGradient>`+
   `<linearGradient id="${u}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F7FB"/><stop offset="1" stop-color="#E4ECF4"/></linearGradient></defs>`;
  s+=`<rect width="120" height="120" fill="url(#${u}bg)"/>`;
  // plita yon tomonlari (tuproq)
  s+=poly([P(0,48),P(48,48),[P(48,48)[0],P(48,48)[1]+T],[P(0,48)[0],P(0,48)[1]+T]],'#B98F62')+poly([P(48,0),P(48,48),[P(48,48)[0],P(48,48)[1]+T],[P(48,0)[0],P(48,0)[1]+T]],'#9C7349');
  s+=poly([P(0,48),P(48,48),[P(48,48)[0],P(48,48)[1]+1.6],[P(0,48)[0],P(0,48)[1]+1.6]],'#7FB15F')+poly([P(48,0),P(48,48),[P(48,48)[0],P(48,48)[1]+1.6],[P(48,0)[0],P(48,0)[1]+1.6]],'#6A9C4E');
  s+=`<ellipse cx="60" cy="${f1(P(48,48)[1]+T+3)}" rx="44" ry="5" fill="#1C2A14" opacity=".08"/>`;
  s+=`<g transform="matrix(${IA} ${IA*IV} ${-IA} ${IA*IV} ${ICX} ${ICY})"><g clip-path="url(#${u}cl)"><rect width="48" height="48" fill="url(#${u}gr)"/>`+
     `<path d="M7 9l1-2.6.9 2.6M37 13l1-2.6.9 2.6M12 40l1-2.6.9 2.6M41 37l1-2.6.9 2.6M26 5l1-2.4.9 2.4M20 30l1-2.4.9 2.4" stroke="#B5CF98" stroke-width=".8" fill="none" stroke-linecap="round"/>`+ground+`</g>`+
     `<rect width="48" height="48" fill="none" stroke="#fff" stroke-width=".8" opacity=".6"/></g>`;
  objs.sort((a,b)=>(a.d)-(b.d)).forEach(o=>{ s+=objDraw(o); });
  return s; }
/* ---------- izometrik sahnalar (tekis ikonkalar o'rniga) ---------- */
const PATH=(d,w)=>`<path d="${d}" fill="none" stroke="#CDB98F" stroke-width="${(w||7)+1.6}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#EFE3C6" stroke-width="${w||7}" stroke-linejoin="round"/>`;
const PAVE=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#E9E3D6" stroke="#C8BEA9" stroke-width=".6"/>`+(()=>{ let s=''; for(let i=x+3;i<x+w;i+=3) s+=`<path d="M${i} ${y}V${y+h}" stroke="#D8CFBC" stroke-width=".3"/>`; for(let j=y+3;j<y+h;j+=3) s+=`<path d="M${x} ${j}H${x+w}" stroke="#D8CFBC" stroke-width=".3"/>`; return s; })();
const SIGNUP=(x,y,z,body)=>ob('fn',{x,y,d:x+y,f:()=>{ const b=P(x,y,0), t=P(x,y,z); return `<path d="M${f1(b[0])} ${f1(b[1])}V${f1(t[1])}" stroke="#3A3F4A" stroke-width="1"/><g transform="translate(${f1(t[0])} ${f1(t[1])})">${body}</g>`; }});
const onFace=(side,x,y,w,h,z,body,dd)=>ob('fn',{x,y,w,h,d:x+y+(w+h)/2+(dd||.01),f:()=>`<g transform="${face(side,x,y,w,h,z)}">${body}</g>`});
const GATE=(x0,x1,y,open)=>{ ob('box',{x:x0-3,y:y-1.5,w:3,h:3,z:7,wl:WL.stone,roof:'none',top:'#CFC3AA',win:false,door:false,ol:'#5A4A36'}); ob('box',{x:x1,y:y-1.5,w:3,h:3,z:7,wl:WL.stone,roof:'none',top:'#CFC3AA',win:false,door:false,ol:'#5A4A36'});
  const bars=(a0,a1,yy,dd)=>ob('fn',{x:a0,y:yy,w:a1-a0,h:0,d:a0+yy+(a1-a0)/2+dd,f:()=>{ let s=`<path d="M${pt(P(a0,yy,5.4))}L${pt(P(a1,yy,5.4))}M${pt(P(a0,yy,1))}L${pt(P(a1,yy,1))}" stroke="#2B3140" stroke-width=".8"/>`; for(let t=a0+.9;t<a1;t+=1.3) s+=`<path d="M${pt(P(t,yy,.2))}L${pt(P(t,yy,5.8))}" stroke="#2B3140" stroke-width=".6"/>`; return s; }});
  if(open){ ob('fn',{x:x0,y:y,d:x0+y+.2,f:()=>{ let s=''; const L=(x1-x0)/2; for(let i=0;i<=5;i++){ const a=i/5; const xx=x0+a*L*.35, yy=y+a*L*.94; s+=`<path d="M${pt(P(xx,yy,.3))}L${pt(P(xx,yy,5.6))}" stroke="#2B3140" stroke-width=".6"/>`; } return s+`<path d="M${pt(P(x0,y,5.4))}L${pt(P(x0+L*.35,y+L*.94,5.4))}M${pt(P(x0,y,1))}L${pt(P(x0+L*.35,y+L*.94,1))}" stroke="#2B3140" stroke-width=".8"/>`; }}); }
  else bars(x0,x1,y,0); return ''; };
const J={
 'pl:entrance':()=>PATH('M24 48V30',8)+BX(9,10,30,18,11,{wl:WL.stone,rc:RF.slate,dw:2.2,dc:'#33405A',sign:{t:'ENTRANCE',bg:'#2563EB',fg:'#fff',fs:2.4}})+arw([[24,46],[24,31]],C.bl)+tree(5,36,3.6)+tree(43,36,3.6),
 'pl:exit':()=>PATH('M24 48V30',8)+BX(9,10,30,18,11,{wl:WL.stone,rc:RF.slate,dw:2.2,dc:'#33405A',sign:{t:'EXIT',bg:'#16A34A',fg:'#fff',fs:2.8}})+arw([[24,31],[24,46]],'#16A34A')+tree(5,36,3.6)+tree(43,36,3.6),
 'pl:gate':()=>`<path d="M0 24H48" stroke="#8FAE74" stroke-width="2.4"/>`+PATH('M24 48V0',9)+GATE(19,29,24,false)+tree(8,12,4)+tree(40,38,4),
 'mv:gate':()=>PATH('M24 48V0',9)+GATE(19,29,24,true)+arw([[24,44],[24,8]])+tree(8,10,3.6)+tree(41,40,3.6),
 'pl:reception':()=>PATH('M24 48V30',8)+BX(8,10,32,18,11,{wl:WL.white,rc:RF.slate,dw:2.2,dc:'#5A6B85',sign:{t:'RECEPTION',bg:'#1F2633',fg:'#fff',fs:2.2}})+tree(4,34,3.4)+tree(44,34,3.4),
 'pl:ticket':()=>PATH('M0 38H48',9)+BX(14,16,16,12,8,{wl:WL.cream,rc:RF.red,door:false,win:false,sign:{t:'TICKETS',bg:'#E4484E',fg:'#fff',fs:2.2}})+onFace('L',14,16,16,12,5.4,`<rect x="4.6" y="0" width="6.8" height="2.8" rx=".3" fill="#2B3140"/><rect x="4.6" y="2.8" width="6.8" height=".5" fill="#fff"/>`)+ob('post',{x:34,y:32,z:3})+ob('post',{x:40,y:32,z:3})+tree(40,14,4),
 'pl:info':()=>PATH('M0 36H48',9)+BX(15,14,14,12,8,{wl:WL.white,rc:RF.blue,win:false,dw:1.6,sign:{t:'INFO',bg:'#2563EB',fg:'#fff',fs:2.4}})+SIGNUP(36,30,12,`<circle r="4.6" fill="#2563EB" stroke="#fff" stroke-width="1"/><text y=".4" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="6.4" fill="#fff">i</text>`)+tree(6,14,3.8),
 'pl:gift':()=>PATH('M0 38H48',9)+BX(8,10,30,18,10,{wl:WL.cream,rc:RF.terra,awn:{c:'#7C4DDB'},sign:{t:'GIFTS',bg:'#7C4DDB',fg:'#fff',fs:2.6}})+BX(12,31,3,3,2.6,{wl:['#7FA6F7','#4C7FEE','#2F63D6'],roof:'none',top:'#9DBBFA',win:false,door:false,lw:.4,ol:'#1D3E8F'})+BX(17,31.6,2.4,2.4,2,{wl:['#F7A3B4','#E86F88','#C9506B'],roof:'none',top:'#FBC4CF',win:false,door:false,lw:.4,ol:'#8A2E44'}),
 'pl:cafe':()=>PAVE(4,28,40,14)+BX(6,8,30,18,10,{wl:WL.cream,rc:'#6B4A3A',awn:{c:'#16A34A'},sign:{t:'CAFÉ',bg:'#3A2A20',fg:'#FFE7C2',fs:2.8}})+ob('table',{x:9,y:35})+ob('umbrella',{x:12.5,y:35,c:'#E4484E'})+ob('table',{x:26,y:36})+ob('umbrella',{x:29.5,y:36,c:'#16A34A'}),
 'pl:wc':()=>PATH('M0 38H48',8)+BX(13,14,22,14,7.4,{wl:WL.white,rc:RF.slate,roof:'flat',top:'#C9CDD3',win:false,dw:1.4,sign:{t:'WC',bg:'#2563EB',fg:'#fff',fs:2.8,w:6}})+tree(6,16,3.6)+tree(42,18,3.6),
 'pl:firstaid':()=>PATH('M24 48V32',8)+BX(10,12,28,18,10,{wl:WL.white,roof:'flat',top:'#E6E8EB',dw:1.8,dc:'#16A34A',sign:{t:'FIRST AID',bg:'#16A34A',fg:'#fff',fs:2.2}})+ob('fn',{x:20,y:16,w:8,h:8,d:60,f:()=>{ const z=10.05, c=(a,b)=>pt(P(a,b,z)); return `<path d="M${c(22,17)}L${c(26,17)}L${c(26,19)}L${c(28,19)}L${c(28,23)}L${c(26,23)}L${c(26,25)}L${c(22,25)}L${c(22,23)}L${c(20,23)}L${c(20,19)}L${c(22,19)}Z" fill="#16A34A" stroke="#fff" stroke-width=".6"/>`; }}),
 'pl:fountain':()=>PAVE(4,4,40,40)+ob('fn',{x:24,y:24,d:48,f:()=>{ let s=gshadow(24,24,10)+cyl(24,24,11,2.6,'#D8CFBD',{top:'#9FCFEA',ol:'#6E6656'}); const t=P(24,24,2.6), rx=9*IA*1.414; s+=`<ellipse cx="${f1(t[0])}" cy="${f1(t[1])}" rx="${f1(rx)}" ry="${f1(rx*IV)}" fill="none" stroke="#D6EEFA" stroke-width=".8"/>`;
   s+=cyl(24,24,1.6,6,'#CFC6B4',{z0:2.6})+cyl(24,24,4.2,1,'#D8CFBD',{z0:8.6,top:'#9FCFEA'}); const top=P(24,24,13);
   for(let i=0;i<8;i++){ const a=i/8*Math.PI*2, e=P(24+Math.cos(a)*7,24+Math.sin(a)*7,2.8); s+=`<path d="M${f1(top[0])} ${f1(top[1])}Q${f1((top[0]+e[0])/2)} ${f1(top[1]-4)} ${f1(e[0])} ${f1(e[1])}" fill="none" stroke="#5FB0E0" stroke-width=".8" opacity=".9"/>`; }
   return s+`<path d="M${f1(top[0])} ${f1(P(24,24,9.6)[1])}V${f1(top[1]-2)}" stroke="#8CCBEE" stroke-width="1.4" stroke-linecap="round"/>`; }}),
 'pl:statue':()=>PAVE(8,8,32,32)+BX(19,19,10,10,5,{wl:WL.grey,roof:'none',top:'#D9DCE1',win:false,door:false,ol:'#5E6470'})+ob('fn',{x:24,y:24,d:60,f:()=>{ const h=P(24,24,15.6); return cyl(24,24,1.7,7.5,'#8C6A3C',{z0:5,ol:'#4A3518'})+`<circle cx="${f1(h[0])}" cy="${f1(h[1])}" r="2.4" fill="#9C7744" stroke="#4A3518" stroke-width=".6"/><path d="M${pt(P(24,24,11.6))}L${pt(P(28,22,15))}" stroke="#8C6A3C" stroke-width="1.3" stroke-linecap="round"/>`; }})+ob('bench',{x:6,y:36})+tree(40,10,3.8),
 'pl:bench':()=>PATH('M0 30H48',8)+ob('bench',{x:20,y:24})+ob('lamp',{x:34,y:24})+tree(10,16,5)+tree(38,40,4),
 'pl:play':()=>`<ellipse cx="24" cy="24" rx="20" ry="17" fill="#F2C9A0" stroke="#D9A877" stroke-width=".8"/>`+BX(12,12,7,7,1,{z0:6,wl:WL.wood,roof:'none',top:'#E0B680',win:false,door:false})+[[12,12],[18.4,12],[12,18.4],[18.4,18.4]].map(([a,b])=>ob('post',{x:a+.3,y:b+.3,z:6,c:['#F07A12','#E06A00','#C05A00']})).join('')+ob('fn',{x:16,y:26,d:50,f:()=>`<path d="M${pt(P(13,19,6))}L${pt(P(18,19,6))}L${pt(P(18,32,.4))}L${pt(P(13,32,.4))}Z" fill="#E4484E" stroke="#8E2A22" stroke-width=".6"/><path d="M${pt(P(15.5,19,6))}L${pt(P(15.5,32,.4))}" stroke="#fff" stroke-width=".4" opacity=".6"/>`})+ob('fn',{x:34,y:22,d:58,f:()=>{ const a=P(30,26,0),b=P(30,26,9),c=P(38,26,9),d=P(38,26,0),a2=P(30,20,0),d2=P(38,20,0); return `<path d="M${pt(a)}L${pt(b)}L${pt(a2)}M${pt(d)}L${pt(c)}L${pt(d2)}M${pt(b)}L${pt(c)}" stroke="#2563EB" stroke-width="1.1" fill="none" stroke-linejoin="round"/><path d="M${pt(P(32.5,23,9))}V${f1(P(32.5,23,3)[1])}M${pt(P(35.5,23,9))}V${f1(P(35.5,23,3)[1])}" stroke="#2B3140" stroke-width=".5"/><path d="M${pt(P(32,23,3))}L${pt(P(33,23,3))}M${pt(P(35,23,3))}L${pt(P(36,23,3))}" stroke="#F0B63C" stroke-width="1.3"/>`; }}),
 'pl:picnic':()=>ob('table',{x:12,y:28})+ob('table',{x:28,y:16})+tree(36,34,6)+tree(8,10,4.6)+ob('fn',{x:20,y:38,d:58,f:()=>`<path d="M${pt(P(18,36,0))}L${pt(P(23,36,0))}L${pt(P(23,40,0))}L${pt(P(18,40,0))}Z" fill="#E4484E" opacity=".85"/>`}),
 'pl:bandstand':()=>PATH('M24 48V30',7)+ob('fn',{x:24,y:24,d:48,f:()=>{ let s=gshadow(24,24,12)+cyl(24,24,12,2,'#D8CFBD',{top:'#EFE9DC'}); const ps=[]; for(let i=0;i<8;i++){ const a=i/8*Math.PI*2+Math.PI/8; ps.push([24+Math.cos(a)*10,24+Math.sin(a)*10]); }
   ps.sort((p,q)=>(p[0]+p[1])-(q[0]+q[1])).forEach(([x,y])=>{ s+=`<path d="M${pt(P(x,y,2))}L${pt(P(x,y,10.5))}" stroke="#FFFFFF" stroke-width="1.6"/><path d="M${pt(P(x,y,2))}L${pt(P(x,y,10.5))}" stroke="#5E6470" stroke-width=".4" opacity=".6"/>`; });
   return s+cyl(24,24,12.6,.8,'#2F66E0',{z0:10.5})+cone(24,24,12.6,11.3,6,'#2F66E0')+`<circle cx="${f1(P(24,24,17.6)[0])}" cy="${f1(P(24,24,17.6)[1])}" r="1.2" fill="#F0B63C"/>`; }}),
 'pl:greenhouse':()=>PATH('M24 48V32',7)+BX(8,12,32,18,8,{wl:WL.glass,rc:'#BFE6EE',roof:'gable',ridge:'x',win:false,dw:1.6,dc:'#7FB7C4',ol:'#3E8C9E',tex:'frame'})+tree(4,6,3)+tree(44,40,3.4),
 'pl:lighthouse':()=>water('M0 26C14 30 30 22 48 28V48H0Z')+`<path d="M8 4C20 2 34 6 36 16C34 22 20 22 10 18Z" fill="#B7AE9B" stroke="#7E7562" stroke-width=".6"/>`+ob('fn',{x:22,y:12,d:34,f:()=>{ let s=gshadow(22,12,5)+cyl(22,12,4.4,22,'#FFFFFF',{bands:[[5,9,'#E4484E'],[13,17,'#E4484E']],ol:'#5E6470'}); s+=cyl(22,12,5.2,.8,'#2B3140',{z0:22})+cyl(22,12,3.2,3.4,'#FFE08A',{z0:22.8,ol:'#8A6A12'})+cone(22,12,4,26.2,4,'#E4484E');
   const c=P(22,12,24.5), bg='bm'+(++UIDN); s+=`<defs><radialGradient id="${bg}" cx="${f1(c[0])}" cy="${f1(c[1])}" r="34" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFE08A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs><path d="M${f1(c[0])} ${f1(c[1])}L${f1(c[0]+34)} ${f1(c[1]-9)}L${f1(c[0]+34)} ${f1(c[1]+9)}Z" fill="url(#${bg})"/><path d="M${f1(c[0])} ${f1(c[1])}L${f1(c[0]-30)} ${f1(c[1]-7)}L${f1(c[0]-30)} ${f1(c[1]+7)}Z" fill="url(#${bg})" opacity=".7"/>`; return s; }})+ob('boat',{x:34,y:38,c:'#2563EB'}),
 'pl:tower':()=>PATH('M24 48V32',6)+BX(17,15,14,14,22,{wl:WL.stone,roof:'none',top:'#D9CDB2',crenel:true,tex:'brick',win:false,dw:1.4,dc:'#3A2E22',ol:'#5A4A36'})+onFace('L',17,15,14,14,15,`<rect x="6.4" y="0" width="1.2" height="3.4" rx=".6" fill="#2B3140"/>`)+onFace('R',17,15,14,14,15,`<rect x="6.4" y="0" width="1.2" height="3.4" rx=".6" fill="#2B3140"/>`)+tree(6,10,4)+tree(42,38,4),
 'pl:hall':()=>PAVE(6,30,36,8)+BX(6,10,36,18,12,{wl:WL.cream,rc:RF.slate,roof:'gable',ridge:'x',fh:6,dw:2.2,wh:3.6,dc:'#5A4636'}),
 'pl:gallery':()=>PAVE(4,30,40,10)+BX(8,10,32,18,11,{wl:WL.white,roof:'flat',top:'#DADDE2',win:false,dw:2,dc:'#2B3140',ol:'#4A505C',sign:{t:'',bg:'#FFFFFF',w:12,h:6,z:9.8,icon:`<rect x="10.6" y="1.1" width="10.8" height="4.4" fill="#DCE8FF"/><path d="M10.6 5.5L14 2.6L16.4 4.4L18 3.2L21.4 5.5Z" fill="#2563EB"/><circle cx="19.6" cy="2.2" r=".7" fill="#F0B63C"/>`}})+ob('fn',{x:40,y:36,d:76,f:()=>cyl(40,36,1.8,3.6,'#E4484E',{})}),
 'pl:library':()=>PAVE(6,30,36,8)+BX(6,10,36,18,11,{wl:WL.brick,rc:RF.slate,tex:'brick',dw:2,dc:'#3A2E22',ol:'#6B3A26',sign:{t:'LIBRARY',bg:'#1F2633',fg:'#FFE7C2',fs:2.4}})+tree(44,8,3.6),
 'pl:museum':()=>BX(6,9,36,16,11,{wl:WL.stone,rc:'#C9C0AE',roof:'gable',ridge:'y',rh:5,win:false,dw:2.4,dc:'#4A3B2A',ol:'#6E6656'})+BX(5,28,38,4,1.2,{wl:WL.grey,roof:'none',top:'#E6E2D9',win:false,door:false,ol:'#6E6656'})+BX(5,32,38,3,.6,{wl:WL.grey,roof:'none',top:'#EEEAE2',win:false,door:false,ol:'#6E6656'})+[9,15,21,27,33,39].map(x=>ob('fn',{x,y:27,d:x+27+30,f:()=>cyl(x,27,1.1,9.8,'#F2EEE6',{z0:1.2,ol:'#6E6656'})})).join('')+ob('fn',{x:24,y:26,d:200,f:()=>poly([P(5,25,11),P(43,25,11),P(43,29.6,11),P(5,29.6,11)],'#E6E0D2',' stroke="#6E6656" stroke-width=".6"')+poly([P(5,29.6,11),P(43,29.6,11),P(43,29.6,12.4),P(5,29.6,12.4)],'#D3CBB9',' stroke="#6E6656" stroke-width=".5"')}),
 'pl:stables':()=>`<rect x="2" y="30" width="44" height="14" fill="#D9C08E" opacity=".7"/>`+BX(6,12,36,14,7,{wl:WL.wood,rc:RF.brown,roof:'gable',ridge:'x',win:false,door:false,tex:'planks',ol:'#4A3218'})+onFace('L',6,12,36,14,6,[2,10,18,26].map(a=>`<rect x="${a+1}" y="0" width="4.4" height="2.4" fill="#5A3A1E" stroke="#2E1E0E" stroke-width=".2"/><rect x="${a+1}" y="2.4" width="4.4" height="3.6" fill="#8A5E34" stroke="#2E1E0E" stroke-width=".2"/><path d="M${a+1} 2.4l4.4 3.6M${a+5.4} 2.4l-4.4 3.6" stroke="#E7C48F" stroke-width=".3"/>`).join(''))+ob('fn',{x:38,y:38,d:76,f:()=>cyl(38,38,2.2,2.4,'#E2C25E',{ol:'#8A6A12'})+cyl(33,40,2.2,2.4,'#E2C25E',{ol:'#8A6A12'})}),
 'pl:barn':()=>BX(13,8,22,26,11,{wl:WL.red,rc:'#5E4036',roof:'gable',ridge:'y',rh:8,win:false,door:false,tex:'planks',ol:'#5A1E16'})+onFace('L',13,8,22,26,8.4,`<rect x="6" y="0" width="10" height="8.4" fill="#A8392E" stroke="#fff" stroke-width=".7"/><path d="M6 0L16 8.4M16 0L6 8.4M11 0V8.4" stroke="#fff" stroke-width=".6"/>`)+ob('fn',{x:40,y:38,d:78,f:()=>cyl(40,38,2.4,2.6,'#E2C25E',{ol:'#8A6A12'})})+tree(5,40,4),
 'pl:tents':()=>ob('tent',{x:6,y:8,w:10,h:12,c:'#F07A12'})+ob('tent',{x:28,y:6,w:10,h:12,c:'#2563EB'})+ob('tent',{x:30,y:28,w:9,h:11,c:'#16A34A'})+ob('fn',{x:17,y:32,d:49,f:()=>{ const b=P(17,32,0); return `<ellipse cx="${f1(b[0])}" cy="${f1(b[1])}" rx="5" ry="2.4" fill="#8E8576"/><path d="M${f1(b[0]-3)} ${f1(b[1]+.6)}L${f1(b[0]+3)} ${f1(b[1]-.8)}M${f1(b[0]-3)} ${f1(b[1]-.8)}L${f1(b[0]+3)} ${f1(b[1]+.6)}" stroke="#6B4626" stroke-width="1.2"/><path d="M${f1(b[0])} ${f1(b[1]-7)}C${f1(b[0]+3)} ${f1(b[1]-3)} ${f1(b[0]+2.4)} ${f1(b[1])} ${f1(b[0])} ${f1(b[1])}C${f1(b[0]-2.4)} ${f1(b[1])} ${f1(b[0]-3)} ${f1(b[1]-3)} ${f1(b[0])} ${f1(b[1]-7)}Z" fill="#F7A21B"/><path d="M${f1(b[0])} ${f1(b[1]-4)}C${f1(b[0]+1.4)} ${f1(b[1]-2)} ${f1(b[0]+1)} ${f1(b[1])} ${f1(b[0])} ${f1(b[1])}C${f1(b[0]-1)} ${f1(b[1])} ${f1(b[0]-1.4)} ${f1(b[1]-2)} ${f1(b[0])} ${f1(b[1]-4)}Z" fill="#FFE08A"/>`; }}),
 'pl:hedge':()=>PATH('M0 34H48',7)+BX(3,20,42,6,4.6,{wl:WL.green,roof:'none',top:'#A8D486',win:false,door:false,ol:'#3E7A36'})+tree(8,10,4)+tree(38,8,4.4),
 'pl:fence':()=>[4,10,16,22,28,34,40].map(x=>ob('box',{x,y:23,w:.9,h:.9,z:5.6,wl:WL.white,roof:'none',win:false,door:false,ol:'#5E6470',lw:.4})).join('')+BX(4,23.2,37,.5,.7,{z0:1.6,wl:WL.white,roof:'none',win:false,door:false,ol:'#5E6470',lw:.4,shadow:false})+BX(4,23.2,37,.5,.7,{z0:3.9,wl:WL.white,roof:'none',win:false,door:false,ol:'#5E6470',lw:.4,shadow:false})+tree(10,38,4)+tree(36,10,4),
 'pl:wall':()=>BX(3,20,42,4,7,{wl:WL.stone,roof:'none',top:'#DCD0B8',tex:'brick',win:false,door:false,ol:'#6E6656'})+tree(10,36,4)+tree(38,10,4),
 'rd:lights':()=>road('M2 24H46',10)+road('M24 2V46',10)+ob('fn',{x:31,y:31,d:62,f:()=>{ const b=P(31,31,0), t=P(31,31,10); let s=`<ellipse cx="${f1(b[0]+2)}" cy="${f1(b[1]+.6)}" rx="2.4" ry="1" fill="#1C2A14" opacity=".25"/><path d="M${f1(b[0])} ${f1(b[1])}V${f1(t[1])}" stroke="#2B3140" stroke-width="1.2"/>`; return s+objBox({x:30,y:30,w:2,h:2,z:7,z0:9,wl:['#3A4150','#2B3140','#1C2230'],roof:'none',top:'#3A4150',win:false,door:false,shadow:false,ol:'#11151F'})+`<g transform="${face('L',30,30,2,2,15.6)}"><circle cx="1" cy=".9" r=".7" fill="#F0544F"/><circle cx="1" cy="2.9" r=".7" fill="#F2B33D" opacity=".5"/><circle cx="1" cy="4.9" r=".7" fill="#2BC47B" opacity=".5"/></g>`; }}),
 'rd:car':()=>`<rect x="4" y="4" width="40" height="40" rx="2" fill="#C9CDD3" stroke="#9AA0AA" stroke-width=".8"/>`+[10,17,24,31,38].map(x=>`<path d="M${x} 5V16M${x} 32V43" stroke="#fff" stroke-width=".6"/>`).join('')+`<path d="M5 24H43" stroke="#fff" stroke-width=".5" stroke-dasharray="2 2"/>`+ob('car',{x:11.5,y:8,c:'#E4484E',rot:'y'})+ob('car',{x:25.5,y:8,c:'#2563EB',rot:'y'})+ob('car',{x:18.5,y:35,c:'#F0B63C',rot:'y'})+ob('car',{x:32.5,y:34,c:'#E9EBEE',rot:'y'})+SIGNUP(42,42,11,`<rect x="-4" y="-8" width="8" height="8" rx="1.4" fill="#2563EB" stroke="#fff" stroke-width=".8"/><text y="-3.8" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="6" fill="#fff">P</text>`),
 'rd:bus':()=>road('M2 34H46',12)+PAVE(2,24,44,4)+BX(12,19,16,4,6.4,{wl:WL.glass,roof:'flat',top:'#8D9DB0',win:false,door:false,ol:'#4A5A70'})+ob('bench',{x:16,y:21.6})+SIGNUP(34,26,12,`<rect x="-5" y="-6" width="10" height="6" rx="1.2" fill="#2563EB" stroke="#fff" stroke-width=".7"/><text y="-2.8" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="3.4" fill="#fff">BUS</text>`)+tree(40,12,4),
 'rd:bridge':()=>water('M0 16H48V32H0Z')+road('M24 0V16',10)+road('M24 32V48',10)+BX(18.6,13,10.8,22,1.4,{z0:1.6,wl:WL.stone,roof:'none',top:'#F7F4EE',win:false,door:false,ol:'#6E6656'})+BX(18.4,13,.8,22,1.6,{z0:3,wl:WL.grey,roof:'none',win:false,door:false,shadow:false,ol:'#4A505C',lw:.4})+BX(29.2,13,.8,22,1.6,{z0:3,wl:WL.grey,roof:'none',win:false,door:false,shadow:false,ol:'#4A505C',lw:.4})+tree(8,8,4)+tree(40,40,4),
 'rd:under':()=>PATH('M24 48V0',6)+BX(0,14,48,14,4,{wl:['#E8E2D4','#CFC6B2','#B3A88F'],roof:'none',top:'#FFFFFF',win:false,door:false,ol:'#6E6656',shadow:false})+ob('fn',{x:24,y:28,d:100,f:()=>`<path d="M${pt(P(21,28,0))}L${pt(P(21,28,2.6))}Q${pt(P(24,28,4.4))} ${pt(P(27,28,2.6))}L${pt(P(27,28,0))}Z" fill="#2B3140"/><path d="M${pt(P(0,21,4))}L${pt(P(48,21,4))}" stroke="#D2CAB6" stroke-width=".6" stroke-dasharray="2 2"/>`})+ob('man',{x:24,y:38,d:200})+tree(8,40,4),
 'rd:footbridge':()=>road('M2 24H46',14)+BX(21,2,6,44,.8,{z0:9,wl:WL.grey,roof:'none',top:'#EEF0F3',win:false,door:false,ol:'#4A505C'})+[[22,6],[25.4,6],[22,40],[25.4,40]].map(([a,b])=>ob('post',{x:a+.3,y:b,z:9})).join('')+ob('fn',{x:24,y:24,d:300,f:()=>{ const b=P(24,22,9.8); return `<ellipse cx="${f1(b[0])}" cy="${f1(b[1])}" rx="4" ry="2" fill="#F07A12" opacity=".3"/><path d="M${f1(b[0]-1.8)} ${f1(b[1])}V${f1(b[1]-5)}Q${f1(b[0])} ${f1(b[1]-7.4)} ${f1(b[0]+1.8)} ${f1(b[1]-5)}V${f1(b[1])}Z" fill="#F07A12" stroke="#8A3E05" stroke-width=".5"/><circle cx="${f1(b[0])}" cy="${f1(b[1]-8.4)}" r="1.9" fill="#F5CBA7" stroke="#8A3E05" stroke-width=".5"/>`; }}),
 'rd:toll':()=>road('M2 34H46',12)+BX(20,14,8,8,7,{wl:WL.white,rc:RF.red,roof:'flat',top:'#E4484E',win:false,dw:1}),
 'rd:layby':()=>road('M2 34H46',10)+`<path d="M10 28Q16 20 24 20H30Q36 20 40 28" fill="#FFFFFF" stroke="${C.rd}" stroke-width="1.6"/>`+ob('car',{x:21,y:21,c:'#2563EB'})+tree(40,10,4),
 'mv:up':()=>ob('hill',{x:28,y:18,rx:15,hz:20,c:'#86B96A'})+arw([[8,44],[18,32]])+walker(6,46),
 'mv:towards':()=>road('M2 40H46',8)+ob('fn',{x:36,y:10,d:46,f:()=>gshadow(36,10,4)+cyl(36,10,3.6,20,'#FFFFFF',{bands:[[4,8,'#E4484E'],[12,16,'#E4484E']],ol:'#5E6470'})+cone(36,10,3.8,20,3.6,'#E4484E')})+arw([[8,40],[30,18]])+walker(6,42),
 'rel:overlook':()=>water('M0 32C14 36 30 28 48 34V48H0Z')+ob('hill',{x:22,y:16,rx:14,hz:14,c:'#86B96A'})+BX(18,12,8,7,6,{tg:1,z0:13,d:200})+ln('M22 24L30 40',C.am,1.4,'2 2'),
 'pl:hill':()=>ob('hill',{x:24,y:22,rx:18,hz:22,c:'#86B96A'})+PATH('M4 46Q18 40 22 34',4)+tree(42,40,3.6)+tree(6,10,3.4),
 'pl:cliff':()=>water('M0 30H48V48H0Z')+BX(2,2,44,24,10,{wl:['#C9BB9F','#B3A283','#957F60'],roof:'none',top:'#8CC06C',tex:'strata',win:false,door:false,ol:'#5A4A36'})+ob('fn',{x:24,y:40,d:90,f:()=>`<path d="M${pt(P(6,30,0))}q4 1 8 0t8 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/>`}),
 'pl:beach':()=>water('M0 30C16 26 30 34 48 30V48H0Z')+`<path d="M0 30C16 26 30 34 48 30V12H0Z" fill="#F3E2B3"/><path d="M0 30C16 26 30 34 48 30" fill="none" stroke="#fff" stroke-width="1.4" opacity=".9"/>`+ob('umbrella',{x:14,y:18,c:'#E4484E'})+ob('umbrella',{x:32,y:16,c:'#2563EB'})+`<rect x="17" y="20" width="4" height="7" rx=".6" fill="#F0B63C" transform="rotate(10 19 23)"/><rect x="35" y="18" width="4" height="7" rx=".6" fill="#16A34A" transform="rotate(-8 37 21)"/>`+tree(6,4,3.6)+tree(42,4,3.6),
 'pl:hide':()=>`<rect width="48" height="48" fill="#DCE9D5"/>`+water('M0 30C12 34 30 26 48 32V48H0Z')+BX(14,12,18,10,6.4,{wl:WL.wood,rc:'#5A4632',roof:'gable',ridge:'x',tex:'planks',win:false,door:false,ol:'#3A2A1A'})+onFace('L',14,12,18,10,4.8,`<rect x="3" y="0" width="12" height="1.2" rx=".3" fill="#1C140C"/>`)+ob('fn',{x:30,y:38,d:68,f:()=>{ let s=''; [[6,30],[10,33],[38,31],[42,36],[26,34]].forEach(([x,y])=>{ const b=P(x,y,0); s+=`<path d="M${f1(b[0])} ${f1(b[1])}l-1.4 -6M${f1(b[0])} ${f1(b[1])}l.3 -7.4M${f1(b[0])} ${f1(b[1])}l1.8 -5.6" stroke="#5E8C48" stroke-width=".7" fill="none"/><ellipse cx="${f1(b[0]+.3)}" cy="${f1(b[1]-7.6)}" rx=".7" ry="1.6" fill="#7A4A2A"/>`; }); return s; }}),
 'pl:platform':()=>water('M0 26H48V48H0Z')+PATH('M24 0V22',6)+BX(14,20,20,10,.9,{z0:3,wl:WL.wood,roof:'none',top:'#E2BD8A',tex:'planks',win:false,door:false,ol:'#5A3A1E'})+[[14.3,29],[33,29],[14.3,20.3],[33,20.3]].map(([a,b])=>ob('post',{x:a,y:b,z:3,c:WL.wood})).join('')+ob('fn',{x:24,y:26,d:300,f:()=>{ const b=P(24,24,3.9); return `<path d="M${f1(b[0]-1.8)} ${f1(b[1])}V${f1(b[1]-5)}Q${f1(b[0])} ${f1(b[1]-7.4)} ${f1(b[0]+1.8)} ${f1(b[1]-5)}V${f1(b[1])}Z" fill="#F07A12" stroke="#8A3E05" stroke-width=".5"/><circle cx="${f1(b[0])}" cy="${f1(b[1]-8.4)}" r="1.9" fill="#F5CBA7" stroke="#8A3E05" stroke-width=".5"/>`; }}),
 'pl:harbour':()=>water('M0 14H48V48H0Z')+BX(0,10,48,4,1.6,{wl:WL.stone,roof:'none',top:'#E3DACA',win:false,door:false,ol:'#6E6656',shadow:false})+BX(6,14,4,22,1.4,{wl:WL.stone,roof:'none',top:'#E3DACA',win:false,door:false,ol:'#6E6656'})+ob('boat',{x:18,y:22,c:'#E4484E'})+ob('boat',{x:30,y:32,c:'#2563EB'})+ob('boat',{x:18,y:36,c:'#16A34A'}),
 'pl:jetty':()=>water('M0 24H48V48H0Z')+BX(21,4,6,34,.8,{z0:1,wl:WL.wood,roof:'none',top:'#E2BD8A',tex:'planks',win:false,door:false,ol:'#5A3A1E'})+ob('boat',{x:34,y:32,c:'#E4484E'}),
 'pl:pier':()=>water('M0 20H48V48H0Z')+BX(20,2,8,44,1,{z0:1.4,wl:WL.wood,roof:'none',top:'#E2BD8A',tex:'planks',win:false,door:false,ol:'#5A3A1E'})+BX(14,2,20,6,6,{wl:WL.cream,rc:RF.terra,win:false,dw:1.2})+ob('boat',{x:36,y:30,c:'#2563EB'}),
 'pl:orchard':()=>[[12,12],[30,12],[12,30],[30,30],[40,40]].map(([x,y])=>ob('tree',{x,y,r:5.4,apple:1})).join(''),
 'pl:field':()=>`<rect x="4" y="8" width="40" height="34" fill="#EFE1A8" stroke="#C9B26A" stroke-width=".8"/>`+[12,16,20,24,28,32,36].map(y=>`<path d="M5 ${y}H43" stroke="#D9C47E" stroke-width="1.4"/>`).join('')+ob('fn',{x:32,y:24,d:56,f:()=>cyl(30,24,2.6,3,'#E2C25E',{ol:'#8A6A12'})+cyl(36,30,2.6,3,'#E2C25E',{ol:'#8A6A12'})}),
};
const PAPER=new Set(['pl:entrance','pl:exit','pl:reception','pl:ticket','pl:info','pl:gift','pl:cafe','pl:wc','pl:firstaid','pl:statue','pl:bench','pl:play','pl:picnic','pl:bandstand','pl:greenhouse','pl:gallery','pl:library','pl:museum','pl:stables','pl:barn','pl:tents','pl:tower','pl:hall','pl:fence','pl:wall','pl:hedge','pl:lighthouse','rd:lights','rd:bus','rd:car','trap:not','trap:order','trap:look','trap:syn','trap:format']);
const TUFT='<path d="M7 9l1-2.6.9 2.6M37 13l1-2.6.9 2.6M12 40l1-2.6.9 2.6M41 37l1-2.6.9 2.6M26 5l1-2.4.9 2.4" stroke="#BCD2A2" stroke-width=".8" fill="none" stroke-linecap="round"/>';
function icon(k,size){ size=size||56;
  const flat=!k||k.startsWith('dir:')||k.startsWith('area:')||(!J[k]&&(PAPER.has(k)||!I[k]));
  if(!flat){ const u='gi'+(++UIDN)+'_'; ISO=[]; let g=''; let objs; try{ g=(J[k]||I[k])(); } finally { objs=ISO; ISO=null; }
    objs.forEach(o=>o.uid=u);
    return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true" style="stroke:none;fill:none;display:block">${isoWrap(g,objs,u)}</svg>`; }
  let inner=''; if(k&&k.startsWith('dir:')) inner=compass(k.slice(4)); else if(k&&k.startsWith('area:')) inner=mapSq(k.slice(5)); else if(I[k]) inner=I[k](); else inner=rect(10,10,28,28,'#fff',C.ink,4);
  const u='gp'+(++UIDN);
  return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" style="stroke:none;fill:none;display:block"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3F7FB"/><stop offset="1" stop-color="#E4ECF4"/></linearGradient></defs><rect width="48" height="48" fill="url(#${u})"/>${inner}</svg>`; }

/* =====================================================================
   CSS
   ===================================================================== */
const CSS=`
.mg{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.mg-in{max-width:1080px;margin:0 auto;padding:16px 16px calc(40px + env(safe-area-inset-bottom,0px))}
.mg-tabs{position:sticky;top:0;z-index:2;background:var(--bg,#F6F8FC);display:flex;gap:6px;overflow-x:auto;padding:10px 16px;scrollbar-width:none;border-bottom:1px solid var(--line,#E5E9F2)}
.mg-tabs::-webkit-scrollbar{display:none}
.mg-tab{flex:none;display:flex;align-items:center;gap:7px;min-height:42px;padding:0 14px;border-radius:99px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);font-size:14px;font-weight:700;cursor:pointer;color:var(--i9,#12172B)}
.mg-tab[aria-selected=true]{background:var(--i9,#12172B);border-color:var(--i9,#12172B);color:var(--sur,#fff)}
.mg-tab i{font-style:normal;font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:99px;background:var(--msoft,#E8F0FF);color:var(--mb,#2F6FED)}
.mg-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:end;margin:8px 0 14px}
.mg-head h2{font-size:clamp(22px,3vw,30px);line-height:1.1;letter-spacing:-.02em;margin:0 0 6px}
.mg-head p{margin:0;color:var(--i7,#31384F);font-size:14.5px;line-height:1.55;max-width:680px}
.mg-acts{display:flex;gap:8px;flex-wrap:wrap}
@media(max-width:700px){.mg-head{grid-template-columns:1fr}}
.mg-prog{height:6px;border-radius:3px;background:var(--line,#E5E9F2);overflow:hidden;margin:0 0 14px}.mg-prog i{display:block;height:100%;width:var(--p,0%);background:var(--mok,#1FAE6B)}
.mg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px}
@media(max-width:520px){.mg-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}
.mg-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;padding:10px 10px 13px;border-radius:20px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);cursor:pointer;color:var(--i9,#12172B);min-height:176px;transition:border-color .15s,transform .15s,box-shadow .15s}
.mg-card:hover{border-color:var(--mb,#2F6FED);box-shadow:0 8px 22px rgba(18,23,43,.08);transform:translateY(-1px)}
.mg-card .mg-icw{width:100%;max-width:132px;aspect-ratio:1;border-radius:14px;overflow:hidden;display:block;box-shadow:inset 0 0 0 1px rgba(23,32,42,.08);margin-bottom:3px}.mg-card .mg-icw svg{width:100%;height:100%}
.mg-card b{font-size:15px;line-height:1.25}
.mg-card small{font-size:13px;color:var(--i6,#4F576A);line-height:1.3}
.mg-card .lv{position:absolute;left:16px;top:16px;font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:99px;box-shadow:0 1px 3px rgba(0,0,0,.15);z-index:1}
.lv-Oson{background:#E7F8EF;color:#178A54}.lv-O\\'rta,.lv-Orta{background:#FFF3D6;color:#A26C00}.lv-Qiyin{background:#FCEAEB;color:#C13238}
.mg-card .seen{position:absolute;right:15px;top:15px;width:20px;height:20px;border-radius:50%;background:var(--mok,#1FAE6B);border:2px solid #fff;z-index:1;box-shadow:0 1px 3px rgba(0,0,0,.2)}.mg-card .seen::after{content:'';position:absolute;left:5.5px;top:2.5px;width:4px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}
.mg-lvh{grid-column:1/-1;font-size:13px;font-weight:800;margin:8px 2px 0;display:flex;align-items:center;gap:8px}
/* detail */
.mg-sheet{--mb:#2F6FED;--mok:#1FAE6B;--mbad:#E4484E;--mam:#E0A429;--sur2:var(--sur,#fff);position:fixed;inset:0;z-index:3800;background:rgba(12,16,28,.45);display:grid;place-items:center;padding:14px}
.mg-dc{background:var(--sur,#fff);color:var(--i9,#12172B);border-radius:24px;width:min(560px,100%);max-height:calc(100% - 20px);overflow:auto;padding:20px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
.mg-dtop{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.mg-dtop span{flex:1;font-size:12.5px;font-weight:700;color:var(--i5,#6B7488)}
.mg-big{display:grid;place-items:center;border-radius:20px;overflow:hidden;margin:0 auto 14px;width:min(260px,100%);aspect-ratio:1;box-shadow:inset 0 0 0 1px rgba(23,32,42,.08)}.mg-big svg{width:100%;height:100%}
.mg-en{display:flex;align-items:center;gap:10px;font-size:clamp(24px,4vw,30px);font-weight:800;letter-spacing:-.02em;line-height:1.1}
.mg-uz{color:var(--i7,#31384F);font-size:16px;margin:6px 0 14px}
.mg-ex{border-radius:16px;background:var(--bg,#F6F8FC);padding:12px 14px;display:flex;gap:10px;align-items:flex-start}
.mg-ex p{margin:0;font-size:16px;line-height:1.5;font-weight:600}.mg-ex small{display:block;color:var(--i5,#6B7488);font-size:13.5px;font-weight:500;margin-top:4px}
.mg-pl{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:var(--mb,#2F6FED);color:#fff;display:grid;place-items:center;cursor:pointer}
.mg-pl svg{width:18px;height:18px}.mg-pl.on{background:var(--mam,#E0A429)}
.mg-nav{display:flex;gap:8px;margin-top:14px}.mg-nav .mm-btn{flex:1}
/* quiz */
.mg-q{max-width:620px;margin:0 auto}
.mg-qh{display:flex;align-items:center;gap:10px;margin:6px 0 12px;font-size:13.5px;font-weight:700;color:var(--i5,#6B7488)}
.mg-qh i{flex:1;height:6px;border-radius:3px;background:var(--line,#E5E9F2);overflow:hidden}.mg-qh i::after{content:"";display:block;height:100%;width:var(--p,0%);background:var(--mb,#2F6FED)}
.mg-qc{background:var(--sur,#fff);border:1px solid var(--line,#E5E9F2);border-radius:22px;padding:18px}
.mg-qt{font-size:18px;font-weight:800;margin:0 0 12px;line-height:1.3}
.mg-qbig{display:block;border-radius:18px;overflow:hidden;margin:0 auto 12px;width:min(200px,70%);aspect-ratio:1;box-shadow:inset 0 0 0 1px rgba(23,32,42,.08)}.mg-qbig svg{width:100%;height:100%}
.mg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.mg-opt{min-height:54px;border-radius:14px;border:2px solid var(--line,#E5E9F2);background:var(--sur,#fff);font-size:15px;font-weight:700;cursor:pointer;padding:8px 10px;color:var(--i9,#12172B);display:grid;place-items:center;text-align:center}
.mg-opt.mg-oi{min-height:96px;padding:6px}.mg-opt.mg-oi svg{border-radius:10px}
.mg-opt.ok{border-color:var(--mok,#1FAE6B);background:#E7F8EF}.mg-opt.bad{border-color:var(--mbad,#E4484E);background:#FCEAEB}
.mg-fb{margin-top:12px;font-size:14px;line-height:1.5;min-height:1.5em}
/* traps */
.mg-tr{display:grid;gap:10px}
.mg-trc{display:grid;grid-template-columns:96px minmax(0,1fr);gap:16px;background:var(--sur,#fff);border:1.5px solid var(--line,#E5E9F2);border-radius:18px;padding:14px}
.mg-trc h3{margin:0 0 4px;font-size:16px}
.mg-trc p{margin:0 0 8px;font-size:14px;line-height:1.55;color:var(--i7,#31384F)}
.mg-trc .ex{display:flex;gap:8px;align-items:center;background:var(--bg,#F6F8FC);border-radius:12px;padding:8px 10px}
.mg-trc .ex span{font-size:14px;font-weight:600;line-height:1.4}.mg-trc .ex small{display:block;font-weight:500;color:var(--i5,#6B7488);font-size:12.5px}
.mg-trc .ex .mg-pl{width:38px;height:38px}
/* amaliyot */
.mg-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
@media(max-width:820px){.mg-two{grid-template-columns:1fr}}
.mg-box{background:var(--sur,#fff);border:1.5px solid var(--line,#E5E9F2);border-radius:22px;padding:16px}
.mg-box h3{margin:0 0 4px;font-size:18px}.mg-box>p{margin:0 0 12px;color:var(--i7,#31384F);font-size:14px;line-height:1.5}
.mg-sim{border:1px solid rgba(23,32,42,.12);border-radius:16px;overflow:hidden}
.mg-sim svg{display:block;width:100%;height:auto}
.mg-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.mg-row .mm-btn{flex:1;min-width:110px}
.mg-sc{font-size:13.5px;font-weight:700;color:var(--i5,#6B7488);margin-top:8px}
.mg-L{cursor:pointer}.mg-L .sh{fill:#17202A;opacity:.25}.mg-L .c{fill:#fff;stroke:#1C2333;stroke-width:2}.mg-L text{font:900 13.5px Inter,sans-serif;fill:#1C2333;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.mg-L:hover .c{fill:#FFF3D1}.mg-L.ok .c{fill:#1FAE6B;stroke:#0E7A47}.mg-L.ok text,.mg-L.bad text{fill:#fff}.mg-L.bad .c{fill:#E4484E;stroke:#A9262B}
.mg-leg{display:flex;flex-wrap:wrap;gap:8px 16px;margin:-4px 0 14px;font-size:13px;font-weight:600;color:var(--i7,#31384F)}.mg-leg span{display:inline-flex;align-items:center;gap:7px}.mg-leg i{display:inline-block;width:16px;height:12px;border-radius:3px}
`;
function css(){ if(document.getElementById('mgCss')) return; const s=document.createElement('style'); s.id='mgCss'; s.textContent=CSS; document.head.appendChild(s); }
const IPLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
const ISPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const IBACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const ICLOSE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

/* =====================================================================
   AUDIO — bitta mp3 sprite, oraliqni ijro etish
   ===================================================================== */
let G=null, AU=null, raf=0, stopT=0, onEnd=null;
function play(id,btn){
  if(!G||!AU||!G.clips[id]) return;
  const [a,b]=G.clips[id];
  $$(document,'.mg-pl.on').forEach(x=>x.classList.remove('on'));
  if(btn) btn.classList.add('on');
  cancelAnimationFrame(raf); AU.currentTime=a; stopT=b+.05;
  const p=AU.play(); if(p&&p.catch) p.catch(()=>{});
  const tick=()=>{ if(AU.currentTime>=stopT||AU.paused){ AU.pause(); if(btn) btn.classList.remove('on'); const f=onEnd; onEnd=null; f&&f(); return; } raf=requestAnimationFrame(tick); };
  raf=requestAnimationFrame(tick);
}
function stop(){ cancelAnimationFrame(raf); onEnd=null; if(AU) AU.pause(); $$(document,'.mg-pl.on').forEach(x=>x.classList.remove('on')); }

/* =====================================================================
   RENDER
   ===================================================================== */
let ROOT=null, BACK=null, TAB='compass';
const TABS=()=>[...G.sections.map(s=>({id:s.id,t:s.uz,n:s.items.length})),{id:'traps',t:'Tuzoqlar',n:G.traps.length},{id:'practice',t:'Amaliyot'}];
async function render(root,onBack){
  css(); ROOT=root; BACK=onBack;
  root.innerHTML=`<div class="mm-top"><button class="mm-ib" data-gb aria-label="Orqaga">${IBACK}</button><div class="mm-tt"><small>Multilevel · Listening Part 4</small><b>Map labelling darsligi</b></div></div><div class="mg"><div class="mg-in"><p class="mm-help">Yuklanmoqda…</p></div></div>`;
  $(root,'[data-gb]').onclick=()=>{ stop(); BACK&&BACK(); };
  try{
    if(!G){ G=await (await fetch('ml-map/guide.v1.json',{cache:'force-cache'})).json(); }
    if(!AU){ const r=await fetch(G.audio,{cache:'force-cache'}); AU=new Audio(URL.createObjectURL(await r.blob())); AU.preload='auto'; }
  }catch(e){ $(root,'.mg-in').innerHTML=`<p class="mm-help">Darslik yuklanmadi. Internetni tekshirib, qayta oching.</p>`; return; }
  if(ROOT!==root) return;
  const mg=$(root,'.mg'); mg.innerHTML=`<div class="mg-tabs" role="tablist"></div><div class="mg-in"></div>`;
  tabs(); show(TAB);
}
function tabs(){
  const d=st(), seen=d.seen||{};
  $(ROOT,'.mg-tabs').innerHTML=TABS().map(t=>{ let badge=''; const sec=G.sections.find(s=>s.id===t.id); if(sec){ const n=sec.items.filter(it=>seen[it.id]).length; badge=`<i>${n}/${sec.items.length}</i>`; } return `<button class="mg-tab" role="tab" data-t="${t.id}" aria-selected="${t.id===TAB}">${esc(t.t)}${badge}</button>`; }).join('');
  $$(ROOT,'.mg-tab').forEach(b=>b.onclick=()=>{ stop(); TAB=b.dataset.t; tabs(); show(TAB); $(ROOT,'.mg').scrollTop=0; });
}
function show(id){
  const box=$(ROOT,'.mg-in');
  if(id==='traps') return traps(box);
  if(id==='practice') return practice(box);
  const s=G.sections.find(x=>x.id===id); if(!s) return;
  const d=st(), seen=d.seen||{}, best=(d.quiz||{})[id];
  const n=s.items.filter(it=>seen[it.id]).length;
  let grid=''; let lv=null;
  s.items.forEach((it,i)=>{ if(it.lv&&it.lv!==lv){ lv=it.lv; grid+=`<div class="mg-lvh"><span class="lv-${lv.replace("'","")}" style="padding:2px 9px;border-radius:99px">${esc(lv)}</span></div>`; }
    grid+=`<button class="mg-card" data-i="${i}">${it.lv?`<span class="lv lv-${it.lv.replace("'","")}">${esc(it.lv)}</span>`:''}${seen[it.id]?'<span class="seen" title="Ko\'rilgan"></span>':''}<span class="mg-icw">${icon(it.ic,132)}</span><b>${esc(it.en)}</b><small>${esc(it.uz)}</small></button>`; });
  box.innerHTML=`<div class="mg-head"><div><h2>${esc(s.uz)} <span style="color:var(--i5,#6B7488);font-weight:700;font-size:.6em">${esc(s.t)}</span></h2><p>${esc(s.intro)}</p></div>
    <div class="mg-acts"><button class="mm-btn" id="mgFirst">${ISPK.replace('<svg','<svg width="18" height="18"')} Ketma-ket o'rganish</button><button class="mm-btn pri" id="mgQuiz">Test · 10 savol${best!=null?` (eng yaxshi ${best}/10)`:''}</button></div></div>
    ${(s.id==='place'||s.id==='move')?`<div class="mg-leg"><span><i style="background:#3B78F2;box-shadow:inset 0 0 0 1.5px #123C9C"></i>Ko'k bino — javob</span><span><i style="background:#CFC6B4;box-shadow:inset 0 0 0 1.5px #4B4F58"></i>Kulrang bino — mo'ljal</span><span><i style="background:#F07A12;height:5px;border-radius:3px"></i>Strelka — yurish yo'nalishi</span><span><i style="background:#F07A12;width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 2.6px #7A3A05"></i>Siz turgan joy</span></div>`:''}<div class="mg-prog" title="Ko'rilgan so'zlar"><i style="--p:${(n/s.items.length*100).toFixed(0)}%"></i></div>
    <div class="mg-grid">${grid}</div>`;
  $$(box,'.mg-card').forEach(c=>c.onclick=()=>detail(s,+c.dataset.i));
  $(box,'#mgFirst').onclick=()=>detail(s,0,true);
  $(box,'#mgQuiz').onclick=()=>quiz(s);
}
function markSeen(id){ const d=st(); d.seen=d.seen||{}; if(!d.seen[id]){ d.seen[id]=1; save(d); } }
function detail(s,i,auto){
  stop(); let sh=document.querySelector('.mg-sheet'); if(!sh){ sh=document.createElement('div'); sh.className='mg-sheet'; document.body.appendChild(sh); }
  const it=s.items[i]; markSeen(it.id);
  sh.innerHTML=`<div class="mg-dc" role="dialog" aria-modal="true" aria-label="${esc(it.en)}">
    <div class="mg-dtop"><span>${esc(s.uz)} · ${i+1} / ${s.items.length}${it.lv?' · '+esc(it.lv):''}</span><button class="mm-ib" data-x aria-label="Yopish">${ICLOSE}</button></div>
    <div class="mg-big">${icon(it.ic,260)}</div>
    <div class="mg-en"><button class="mg-pl" data-p="${it.id}t" aria-label="Talaffuz">${ISPK}</button>${esc(it.en)}</div>
    <div class="mg-uz">${esc(it.uz)}</div>
    <div class="mg-ex"><button class="mg-pl" data-p="${it.id}e" aria-label="Misolni eshitish">${IPLAY}</button><p>${hl(it.ex,it.en)}<small>${esc(it.exuz)}</small></p></div>
    <div class="mg-nav"><button class="mm-btn" data-nv="-1" ${i===0?'disabled':''}>‹ Oldingi</button><button class="mm-btn pri" data-nv="1" ${i===s.items.length-1?'disabled':''}>Keyingi ›</button></div></div>`;
  const close=()=>{ stop(); sh.remove(); tabs(); if(TAB===s.id) show(TAB); document.removeEventListener('keydown',key); };
  const key=e=>{ if(e.key==='Escape') close(); else if(e.key==='ArrowRight'&&i<s.items.length-1){ document.removeEventListener('keydown',key); detail(s,i+1); } else if(e.key==='ArrowLeft'&&i>0){ document.removeEventListener('keydown',key); detail(s,i-1); } };
  document.addEventListener('keydown',key);
  sh.onclick=e=>{ if(e.target===sh) close(); };
  $(sh,'[data-x]').onclick=close;
  $$(sh,'[data-p]').forEach(b=>b.onclick=()=>play(b.dataset.p,b));
  $$(sh,'[data-nv]').forEach(b=>b.onclick=()=>{ document.removeEventListener('keydown',key); detail(s,i+(+b.dataset.nv)); });
  const t=$(sh,`[data-p="${it.id}t"]`), e=$(sh,`[data-p="${it.id}e"]`);
  onEnd=()=>{ setTimeout(()=>{ if(document.body.contains(e)) play(it.id+'e',e); },250); };
  play(it.id+'t',t);
  if(auto){ const prevEnd=onEnd; onEnd=()=>{ prevEnd&&prevEnd(); onEnd=()=>{ if(document.body.contains(sh)&&i<s.items.length-1) setTimeout(()=>{ if(document.body.contains(sh)){ document.removeEventListener('keydown',key); detail(s,i+1,true); } },900); }; }; }
}
function hl(ex,en){ const keys=en.split(' / ').map(k=>k.trim()).filter(Boolean); let h=esc(ex); keys.forEach(k=>{ const kk=esc(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); h=h.replace(new RegExp('('+kk+')','i'),'<mark style="background:rgba(47,111,237,.14);color:inherit;border-radius:4px;padding:0 2px">$1</mark>'); }); return h; }

/* ---------- test ---------- */
function quiz(s){
  stop(); const box=$(ROOT,'.mg-in'); const pool=shuffle(s.items); const N=Math.min(10,pool.length); let k=0, sc=0;
  const qs=pool.slice(0,N).map((it,i)=>({it,type:['pic','aud','uz'][i%3]}));
  const next=()=>{
    if(k>=N){ const d=st(); d.quiz=d.quiz||{}; d.quiz[s.id]=Math.max(d.quiz[s.id]||0,sc); save(d); let xp=0; const day=new Date().toLocaleDateString('en-CA'); d.xpd=d.xpd||{}; if(d.xpd[s.id]!==day&&sc>=5){ xp=sc*2; d.xpd[s.id]=day; save(d); try{ if(typeof addXP==='function') addXP(xp); }catch(e){} }
      box.innerHTML=`<div class="mg-q"><div class="mg-qc" style="text-align:center"><div style="font-size:56px;font-weight:800;color:var(--mb,#2F6FED)">${sc}/${N}</div><p class="mg-qt">${sc>=9?"A'lo!":sc>=6?'Yaxshi natija':'Yana bir marta mashq qiling'}${xp?` · +${xp} XP`:''}</p><div class="mg-row"><button class="mm-btn pri" id="mgRe">Qayta ishlash</button><button class="mm-btn" id="mgBk">So'zlarga qaytish</button></div></div></div>`;
      $(box,'#mgRe').onclick=()=>quiz(s); $(box,'#mgBk').onclick=()=>show(s.id); return; }
    const {it,type}=qs[k]; const others=shuffle(s.items.filter(x=>x!==it)).slice(0,3); const opts=shuffle([it,...others]);
    let q='';
    if(type==='pic') q=`<p class="mg-qt">Rasmda nima tasvirlangan?</p><div class="mg-qbig">${icon(it.ic,200)}</div><div class="mg-opts">${opts.map(o=>`<button class="mg-opt" data-id="${o.id}">${esc(o.en)}</button>`).join('')}</div>`;
    if(type==='aud') q=`<p class="mg-qt" style="display:flex;align-items:center;gap:10px"><button class="mg-pl" data-p="${it.id}t" aria-label="Eshitish">${ISPK}</button>Eshiting va mos rasmni tanlang</p><div class="mg-opts">${opts.map(o=>`<button class="mg-opt mg-oi" data-id="${o.id}" aria-label="${esc(o.en)}">${icon(o.ic,84)}</button>`).join('')}</div>`;
    if(type==='uz') q=`<p class="mg-qt">«${esc(it.uz)}» inglizchada qanday?</p><div class="mg-opts">${opts.map(o=>`<button class="mg-opt" data-id="${o.id}">${esc(o.en)}</button>`).join('')}</div>`;
    box.innerHTML=`<div class="mg-q"><div class="mg-qh">${k+1} / ${N}<i style="--p:${(k/N*100).toFixed(0)}%"></i>${sc} ✓</div><div class="mg-qc">${q}<div class="mg-fb"></div></div></div>`;
    const pb=$(box,'[data-p]'); if(pb){ pb.onclick=()=>play(pb.dataset.p,pb); setTimeout(()=>play(pb.dataset.p,pb),300); }
    $$(box,'.mg-opt').forEach(b=>b.onclick=()=>{ if(box.dataset.lock==='1') return; box.dataset.lock='1'; const ok=b.dataset.id===it.id; if(ok) sc++;
      b.classList.add(ok?'ok':'bad'); $$(box,'.mg-opt').forEach(x=>{ if(x.dataset.id===it.id) x.classList.add('ok'); });
      $(box,'.mg-fb').innerHTML=`<b>${esc(it.en)}</b> — ${esc(it.uz)}<br><span style="color:var(--i5,#6B7488)">${esc(it.ex)}</span>`;
      play(it.id+'t'); setTimeout(()=>{ box.dataset.lock=''; k++; next(); },ok?1500:2600); });
  };
  box.dataset.lock=''; next();
}

/* ---------- tuzoqlar ---------- */
function traps(box){
  box.innerHTML=`<div class="mg-head"><div><h2>Tuzoqlar va strategiya</h2><p>Imtihonda xato ko'pincha so'zni bilmaslikdan emas, gidning «chalg'ituvchi» iboralaridan kelib chiqadi. Har bir kartadagi misolni tinglang.</p></div></div>
   <div class="mg-tr">${G.traps.map(t=>`<div class="mg-trc"><div class="mg-big" style="margin:0;width:96px;border-radius:14px">${icon(t.ic,96)}</div><div><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p><div class="ex"><button class="mg-pl" data-p="${t.id}" aria-label="Eshitish">${IPLAY}</button><span>${esc(t.ex)}<small>${esc(t.exuz)}</small></span></div></div></div>`).join('')}</div>`;
  $$(box,'[data-p]').forEach(b=>b.onclick=()=>play(b.dataset.p,b));
}

/* ---------- amaliyot: «Chap yoki o'ng?» va «Ko'rsatma bo'yicha yuring» ---------- */
const DM={ // kichik shahar: 400×300
 L:{A:[108,170],B:[246,170],C:[82,144],D:[82,96],E:[338,144],F:[168,50],G:[338,96],H:[384,250]}
};
function drillMap(){
  const F='font-family="Inter,sans-serif"';
  let s=`<svg viewBox="0 0 400 300" role="img" aria-label="Kichik shahar xaritasi" style="stroke:none;display:block"><rect width="400" height="300" fill="#EEEAE0"/>`;
  for(let i=0;i<5;i++) s+=`<ellipse cx="${40+i*85}" cy="${60+(i%2)*170}" rx="70" ry="45" fill="#F5F2EA" opacity=".7"/>`;
  // park
  s+=`<rect x="228" y="16" width="66" height="70" rx="6" fill="#D3E6BE" stroke="#86AE6C" stroke-width="2"/>`;
  [[242,32],[276,36],[250,66],[280,70]].forEach(([x,y])=>{ s+=`<ellipse cx="${x+3}" cy="${y+4}" rx="8" ry="7" fill="#1E3A18" opacity=".2"/><circle cx="${x}" cy="${y}" r="8" fill="#86B96A" stroke="#4E8A44" stroke-width="1"/><circle cx="${x-2}" cy="${y-2}" r="4.6" fill="#A9D48D"/>`; });
  // suv
  const riv=(d)=>`<path d="${d}" stroke="#3B82B8" stroke-width="18" fill="none"/><path d="${d}" stroke="#A3D0EC" stroke-width="14" fill="none"/><path d="${d}" stroke="#C4E2F4" stroke-width="5" fill="none"/>`;
  s+=riv('M300 0V128')+`<circle cx="300" cy="150" r="23" fill="#A3D0EC" stroke="#3B82B8" stroke-width="2"/><circle cx="300" cy="150" r="14" fill="none" stroke="#C4E2F4" stroke-width="2"/>`+riv('M70 160V300');
  // yo'llar
  const RD=[['M200 290V142',16],['M200 98V0',16],['M178 120H0',16],['M222 120H400',16],['M200 190H0',12],['M200 190H286',12],['M200 250H376',12]];
  RD.forEach(([d,w])=>{ s+=`<path d="${d}" fill="none" stroke="#857E6E" stroke-width="${w+3}"/>`; });
  RD.forEach(([d,w])=>{ s+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}"/>`; });
  s+=`<path d="M200 98V0M178 120H0M222 120H400M200 290V142" fill="none" stroke="#D2CAB6" stroke-width="1.2" stroke-dasharray="6 6"/>`;
  s+=`<circle cx="200" cy="120" r="26" fill="#fff" stroke="#857E6E" stroke-width="3"/><circle cx="200" cy="120" r="11" fill="#CFE3B8" stroke="#4E8A44" stroke-width="2"/>`;
  // ko'priklar
  const br=(x,y,w,h)=>`<rect x="${x+2}" y="${y+3}" width="${w}" height="${h}" fill="#17202A" opacity=".2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#EDE6D6" stroke="#4B4F58" stroke-width="1.6"/>`;
  s+=br(58,182,24,17)+br(288,111,24,18);
  // binolar (tom ko'rinishi)
  const B=(x,y,w,h,c,o)=>{ const k=6.6; let r=bld(x/k,y/k,w/k,h/k,c,o,1.4/k,.4); return `<g transform="scale(${k})">${r}</g>`; };
  s+=B(116,84,34,26,'#C98D6E','#5A3524')+`<path d="M133 74V86M128 79H138" stroke="#1F2633" stroke-width="2.2" stroke-linecap="round"/>`;
  s+=B(164,268,72,26,'#8D9DB0','#2E3A4C');
  const lb=(x,y,t,r,sz,c)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" ${F} font-size="${sz||9.5}" font-weight="700" fill="${c||'#3A4150'}" paint-order="stroke" stroke="#F3EFE6" stroke-width="3.2" stroke-linejoin="round"${r?` transform="rotate(${r} ${x} ${y})"`:''}>${t}</text>`;
  s+=lb(133,100,'Church',0,9,'#1F2633')+lb(200,281,'Station',0,11.5,'#1F2633')+lb(261,52,'Park',0,11,'#2F5A28');
  s+=lb(213,212,'Park Road',-90)+lb(318,262,'Mill Street')+lb(118,133,'Church Road')+lb(140,203,'Bridge Lane')+lb(252,203,'Market Lane')+lb(362,133,'River Road')+lb(213,42,'High Street',-90);
  s+=`<g transform="translate(372 30)"><circle r="16" cx="1" cy="2" fill="#17202A" opacity=".15"/><circle r="16" fill="#fff" stroke="#1F2633" stroke-width="1.5"/><path d="M0 -12L4.5 0H-4.5Z" fill="#E4484E"/><path d="M0 12L4.5 0H-4.5Z" fill="#fff" stroke="#1F2633" stroke-width=".8"/><text y="-22" text-anchor="middle" ${F} font-size="9" font-weight="900" fill="#1F2633">N</text></g>`;
  for(const L in DM.L){ const[x,y]=DM.L[L]; s+=`<g class="mg-L" data-l="${L}" role="button" tabindex="0" aria-label="Harf ${L}">${B(x-18,y-13,36,26,'#D6CEBE','#4B4F58')}<circle class="sh" cx="${x+.8}" cy="${y+1.6}" r="11"/><circle class="c" cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y+.5}">${L}</text></g>`; }
  return s+'</svg>';
}
const HEAD={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]}, HUZ={N:'shimolga',E:'sharqqa',S:'janubga',W:"g'arbga"}, HEN={N:'north',E:'east',S:'south',W:'west'};
function simSvg(h,side){
  const [dx,dy]=HEAD[h]; const cx=150, cy=110; const lx=dy, ly=-dx; // chap tomon vektori
  const sgn=side==='L'?1:-1; const bx=cx+lx*sgn*50, by=cy+ly*sgn*50;
  let s=`<svg viewBox="0 0 300 220" style="stroke:none;display:block"><rect width="300" height="220" fill="#E1EBD0"/>`;
  for(let i=0;i<14;i++){ const x=(i*67)%290+6, y=(i*41)%210+6; s+=`<path d="M${x} ${y}l2 -5l2 5" stroke="#BCD2A2" stroke-width="1.2" fill="none" stroke-linecap="round"/>`; }
  const vert=h==='N'||h==='S', R=vert?'M150 0V220':'M0 110H300';
  s+=`<path d="${R}" stroke="#857E6E" stroke-width="36" fill="none"/><path d="${R}" stroke="#fff" stroke-width="32" fill="none"/><path d="${R}" stroke="#D2CAB6" stroke-width="1.6" stroke-dasharray="10 10" fill="none"/>`;
  // boshqa tomondagi mo'ljal bino va daraxtlar
  const ox=cx-lx*sgn*52, oy=cy-ly*sgn*52;
  s+=`<g transform="scale(4)">${bld((ox-20)/4,(oy-14)/4,10,7,'#CFC6B4','#4B4F58',.35,.6)}</g>`;
  s+=`<g transform="scale(4)">${bld((bx-24)/4,(by-17)/4,12,8.5,'#3B78F2','#123C9C',.4,.6)}</g><rect x="${bx-28}" y="${by-21}" width="56" height="42" rx="6" fill="none" stroke="#2563EB" stroke-width="2.4" opacity=".35"/><circle cx="${bx}" cy="${by}" r="11" fill="#fff" stroke="#123C9C" stroke-width="1.6"/><text x="${bx}" y="${by+1}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="900" font-size="14" fill="#123C9C">?</text>`;
  const ex=cx+dx*50, ey=cy+dy*50, sx=cx-dx*64, sy=cy-dy*64; const ang=Math.atan2(dy,dx);
  const tip=[ex+dx*12,ey+dy*12], p1=[ex+Math.cos(ang+2.5)*13,ey+Math.sin(ang+2.5)*13], p2=[ex+Math.cos(ang-2.5)*13,ey+Math.sin(ang-2.5)*13];
  s+=`<path d="M${sx} ${sy}L${ex} ${ey}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M${sx} ${sy}L${ex} ${ey}" stroke="#F07A12" stroke-width="6" stroke-linecap="round"/><path d="M${tip[0]} ${tip[1]}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="#F07A12" stroke="#fff" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/><circle cx="${sx}" cy="${sy}" r="9" fill="#F07A12" stroke="#fff" stroke-width="2.6"/>`;
  s+=`<g transform="translate(266 32)"><circle r="19" cx="1" cy="2" fill="#17202A" opacity=".15"/><circle r="19" fill="#fff" stroke="#1F2633" stroke-width="1.5"/><path d="M0 -14L5 0H-5Z" fill="#E4484E"/><path d="M0 14L5 0H-5Z" fill="#fff" stroke="#1F2633" stroke-width=".9"/><text y="-25" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#1F2633" paint-order="stroke" stroke="#E1EBD0" stroke-width="3">N</text></g>`;
  return s+'</svg>';
}
function practice(box){
  box.innerHTML=`<div class="mg-head"><div><h2>Amaliyot</h2><p>Ikki eng muhim ko'nikma: gid qaysi tomonga yurayotganini hisobga olib «chap/o'ng»ni to'g'ri aniqlash va ketma-ket ko'rsatmalar bo'yicha xaritada yurish.</p></div></div>
   <div class="mg-two">
    <div class="mg-box"><h3>Chap yoki o'ng?</h3><p>To'q sariq strelka — gid yurayotgan yo'nalish. Ko'k bino uning chap tomonidami yoki o'ng tomonida? Kompasga emas, yurish yo'nalishiga qarang.</p><div class="mg-sim" id="mgSim"></div><div class="mg-row"><button class="mm-btn" data-a="L">On your left</button><button class="mm-btn" data-a="R">On your right</button></div><div class="mg-fb" id="mgSimFb"></div><div class="mg-sc" id="mgSimSc"></div></div>
    <div class="mg-box"><h3>Ko'rsatma bo'yicha yuring</h3><p>Ko'rsatmani tinglang (Station'dan boshlanadi) va borgan binoni xaritada bosing. Aylanma yo'lda chiqishlar soat mili bo'yicha sanaladi.</p><div class="mg-sim" id="mgDr">${drillMap()}</div><div class="mg-row"><button class="mm-btn pri" id="mgDrP">${IPLAY.replace('<svg','<svg width="16" height="16"')} Ko'rsatmani eshitish</button><button class="mm-btn" id="mgDrT">Matnni ko'rsatish</button></div><div class="mg-fb" id="mgDrFb"></div><div class="mg-sc" id="mgDrSc"></div></div>
   </div>`;
  // simulyator
  let sk=0, sn=0, cur=null;
  const nextSim=()=>{ const hs=['N','E','S','W'], h=hs[Math.floor(Math.random()*4)], side=Math.random()<.5?'L':'R'; cur={h,side}; $(box,'#mgSim').innerHTML=simSvg(h,side); $(box,'#mgSimFb').textContent=`Gid ${HUZ[h]} yurmoqda.`; };
  $$(box,'[data-a]').forEach(b=>b.onclick=()=>{ if(!cur) return; const ok=b.dataset.a===cur.side; sn++; if(ok) sk++;
    const [dx,dy]=HEAD[cur.h]; const lx=dy, ly=-dx; const sgn=cur.side==='L'?1:-1; const vx=lx*sgn, vy=ly*sgn; const comp=vy<0?'shimol':vy>0?'janub':vx>0?'sharq':"g'arb";
    $(box,'#mgSimFb').innerHTML=`<b style="color:${ok?'var(--mok,#1FAE6B)':'var(--mbad,#E4484E)'}">${ok?"To'g'ri!":"Noto'g'ri."}</b> ${HUZ[cur.h][0].toUpperCase()+HUZ[cur.h].slice(1)} (${HEN[cur.h]}) yurganda bino <b>${cur.side==='L'?'chap':"o'ng"}</b> tomonda — ya'ni xaritada <b>${comp}</b>da.`;
    $(box,'#mgSimSc').textContent=`Natija: ${sk} / ${sn}`; cur=null; setTimeout(nextSim,RM?900:1800); });
  nextSim();
  // ko'rsatmalar
  const order=shuffle(G.drill.map((d,i)=>i)); let di=0, dk=0, dn=0, done=false;
  const cue=()=>{ const d=G.drill[order[di%order.length]]; $(box,'#mgDrFb').innerHTML=`${(di%order.length)+1}-ko'rsatma. Tinglang va binoni bosing.`; done=false; $$(box,'.mg-L').forEach(g=>g.classList.remove('ok','bad')); return d; };
  let D=cue();
  $(box,'#mgDrP').onclick=e=>play(D.id,e.currentTarget);
  $(box,'#mgDrT').onclick=()=>{ $(box,'#mgDrFb').innerHTML=`<span style="color:var(--i7,#31384F)">${esc(D.t)}</span><br><small style="color:var(--i5,#6B7488)">${esc(D.uz)}</small>`; };
  $$(box,'.mg-L').forEach(g=>{ const go=()=>{ if(done) return; done=true; const ok=g.dataset.l===D.a; dn++; if(ok) dk++; g.classList.add(ok?'ok':'bad'); if(!ok) $(box,`.mg-L[data-l="${D.a}"]`).classList.add('ok');
      $(box,'#mgDrFb').innerHTML=`<b style="color:${ok?'var(--mok,#1FAE6B)':'var(--mbad,#E4484E)'}">${ok?"To'g'ri!":`Javob: ${D.a}`}</b> <span style="color:var(--i7,#31384F)">${esc(D.t)}</span><br><small style="color:var(--i5,#6B7488)">${esc(D.uz)}</small><div class="mg-row"><button class="mm-btn pri" id="mgDrN">Keyingi ko'rsatma ›</button></div>`;
      $(box,'#mgDrSc').textContent=`Natija: ${dk} / ${dn}`; $(box,'#mgDrN').onclick=()=>{ di++; D=cue(); play(D.id,$(box,'#mgDrP')); }; };
    g.addEventListener('click',go); g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } }); });
}

window.WDMLGuide={render,stop,icon};
})();
