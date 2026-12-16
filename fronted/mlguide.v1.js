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
   IKONKALAR — 48×48, bir xil uslub: ko'k = javob/nishon, kulrang = mo'ljal,
   sariq = harakat yo'nalishi
   ===================================================================== */
const C={ink:'#3A4252',ref:'#D5DBE4',bl:'#2F6FED',am:'#E0A429',w:'#BFE0F2',ws:'#7FB3D3',g:'#D9ECCB',gs:'#9FBE88',rd:'#9AA3B2'};
const rect=(x,y,w,h,f,s,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx==null?2:rx}" fill="${f||C.ref}" stroke="${s||C.ink}" stroke-width="1.4"/>`;
const REF=(x,y,w,h)=>rect(x,y,w||10,h||9,C.ref,C.ink);
const TGT=(x,y,w,h)=>rect(x,y,w||10,h||9,C.bl,C.bl);
const road=(d,w)=>`<path d="${d}" fill="none" stroke="${C.rd}" stroke-width="${(w||8)+2}" stroke-linecap="butt" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w||8}" stroke-linecap="butt" stroke-linejoin="round"/>`;
const ln=(d,c,w,da)=>`<path d="${d}" fill="none" stroke="${c||C.ink}" stroke-width="${w||1.6}" stroke-linecap="round" stroke-linejoin="round"${da?` stroke-dasharray="${da}"`:''}/>`;
const water=d=>`<path d="${d}" fill="${C.w}" stroke="${C.ws}" stroke-width="1.2"/>`;
const tree=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||4}" fill="${C.g}" stroke="${C.gs}" stroke-width="1.2"/>`;
function arw(pts,c){ c=c||C.am; const d='M'+pts.map(p=>p.join(' ')).join(' L'); const [a,b]=[pts[pts.length-2],pts[pts.length-1]]; const ang=Math.atan2(b[1]-a[1],b[0]-a[0]); const h=5.2, s=.5;
  const p1=[b[0]-h*Math.cos(ang-s),b[1]-h*Math.sin(ang-s)], p2=[b[0]-h*Math.cos(ang+s),b[1]-h*Math.sin(ang+s)];
  return ln(d,c,2.4)+`<path d="M${b[0]} ${b[1]}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="${c}"/>`; }
function arwC(d,end,ang,c){ c=c||C.am; const h=5.2,s=.5,a=ang*Math.PI/180; const p1=[end[0]-h*Math.cos(a-s),end[1]-h*Math.sin(a-s)], p2=[end[0]-h*Math.cos(a+s),end[1]-h*Math.sin(a+s)]; return ln(d,c,2.4)+`<path d="M${end[0]} ${end[1]}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="${c}"/>`; }
const walker=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="${C.am}" stroke="#fff" stroke-width="1"/>`;
const txt=(x,y,t,s,c,w)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="${w||800}" font-size="${s||7}" fill="${c||C.ink}">${t}</text>`;
const DIRS={N:-90,NE:-45,E:0,SE:45,S:90,SW:135,W:180,NW:-135};
function compass(k){ let s=`<circle cx="24" cy="24" r="19" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/>`;
  for(const d in DIRS){ const a=DIRS[d]*Math.PI/180, on=d===k; const x=24+Math.cos(a)*13, y=24+Math.sin(a)*13;
    s+=`<path d="M24 24L${(24+Math.cos(a-.28)*6).toFixed(1)} ${(24+Math.sin(a-.28)*6).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(24+Math.cos(a+.28)*6).toFixed(1)} ${(24+Math.sin(a+.28)*6).toFixed(1)}Z" fill="${on?C.bl:(d.length===1?'#C9CFD9':'#E4E8EE')}"/>`; }
  ['N','E','S','W'].forEach(d=>{ const a=DIRS[d]*Math.PI/180; s+=txt(24+Math.cos(a)*16.2,24+Math.sin(a)*16.2,d,5.6,d===k||k&&k.includes(d)?C.bl:C.ink); });
  return s; }
function mapSq(hl){ let s=rect(6,6,36,36,'#F6F4EE',C.ink,3)+ln('M6 18H42M6 30H42M18 6V42M30 6V42','#D8D3C5',1);
  const H={C:[18,18,12,12],Nside:[6,6,36,10],NWc:[6,6,12,12],S:[6,32,36,10]}[hl]; if(H) s+=`<rect x="${H[0]}" y="${H[1]}" width="${H[2]}" height="${H[3]}" fill="${C.bl}" opacity=".85"/>`;
  return s+txt(38,10,'N',5.5); }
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
 'pl:reception':()=>rect(6,26,36,14,C.ref,C.ink,2)+`<circle cx="24" cy="16" r="5" fill="${C.bl}"/>`+rect(32,20,7,6,'#fff',C.ink,1),
 'pl:ticket':()=>`<path d="M6 14H42V20A4 4 0 0 0 42 28V34H6V28A4 4 0 0 0 6 20Z" fill="${C.bl}"/>`+ln('M16 14V34','#fff',1.4,'2 2')+txt(29,24,'TICKET',5.5,'#fff'),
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
 'trap:look':()=>`<circle cx="24" cy="24" r="17" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/><path d="M24 24V12M24 24L32 28" stroke="${C.bl}" stroke-width="2.4" stroke-linecap="round"/>`+txt(24,40.5,'30s',6),
 'trap:syn':()=>rect(4,8,18,12,'#fff',C.ink,3)+txt(13,14,'café',5.5)+rect(26,28,18,12,C.bl,C.bl,3)+txt(35,34,'coffee',5,'#fff')+arw([[16,22],[28,30]]),
 'trap:format':()=>rect(8,4,32,40,'#fff',C.ink,3)+txt(24,12,'19–23',7,C.bl)+ln('M13 20H35M13 27H35M13 34H28','#C9CFD9',2)
};
function icon(k,size){ let inner=''; if(k&&k.startsWith('dir:')) inner=compass(k.slice(4)); else if(k&&k.startsWith('area:')) inner=mapSq(k.slice(5)); else if(I[k]) inner=I[k](); else inner=rect(10,10,28,28,'#fff',C.ink,4);
  return `<svg viewBox="0 0 48 48" width="${size||56}" height="${size||56}" aria-hidden="true" style="stroke:none;fill:none">${inner}</svg>`; }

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
.mg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
@media(max-width:520px){.mg-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}
.mg-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:14px 10px 12px;border-radius:18px;border:1.5px solid var(--line,#E5E9F2);background:var(--sur,#fff);cursor:pointer;color:var(--i9,#12172B);min-height:150px}
.mg-card:hover{border-color:var(--mb,#2F6FED)}
.mg-card .mg-icw{width:64px;height:64px;border-radius:14px;background:#FBFAF6;display:grid;place-items:center}
.mg-card b{font-size:14.5px;line-height:1.25}
.mg-card small{font-size:12.5px;color:var(--i5,#6B7488);line-height:1.3}
.mg-card .lv{position:absolute;left:8px;top:8px;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:99px}
.lv-Oson{background:#E7F8EF;color:#178A54}.lv-O\\'rta,.lv-Orta{background:#FFF3D6;color:#A26C00}.lv-Qiyin{background:#FCEAEB;color:#C13238}
.mg-card .seen{position:absolute;right:9px;top:9px;width:9px;height:9px;border-radius:50%;background:var(--mok,#1FAE6B)}
.mg-lvh{grid-column:1/-1;font-size:13px;font-weight:800;margin:8px 2px 0;display:flex;align-items:center;gap:8px}
/* detail */
.mg-sheet{position:fixed;inset:0;z-index:3800;background:rgba(12,16,28,.45);display:grid;place-items:center;padding:14px}
.mg-dc{background:var(--sur,#fff);color:var(--i9,#12172B);border-radius:24px;width:min(560px,100%);max-height:calc(100% - 20px);overflow:auto;padding:20px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
.mg-dtop{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.mg-dtop span{flex:1;font-size:12.5px;font-weight:700;color:var(--i5,#6B7488)}
.mg-big{display:grid;place-items:center;background:#FBFAF6;border:1px solid #E6E1D4;border-radius:20px;padding:12px;margin-bottom:14px}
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
.mg-qbig{display:grid;place-items:center;background:#FBFAF6;border-radius:18px;padding:8px;margin-bottom:12px}
.mg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.mg-opt{min-height:54px;border-radius:14px;border:2px solid var(--line,#E5E9F2);background:var(--sur,#fff);font-size:15px;font-weight:700;cursor:pointer;padding:8px 10px;color:var(--i9,#12172B);display:grid;place-items:center;text-align:center}
.mg-opt.mg-oi{min-height:96px}
.mg-opt.ok{border-color:var(--mok,#1FAE6B);background:#E7F8EF}.mg-opt.bad{border-color:var(--mbad,#E4484E);background:#FCEAEB}
.mg-fb{margin-top:12px;font-size:14px;line-height:1.5;min-height:1.5em}
/* traps */
.mg-tr{display:grid;gap:10px}
.mg-trc{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;background:var(--sur,#fff);border:1.5px solid var(--line,#E5E9F2);border-radius:18px;padding:14px}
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
.mg-sim{background:#FBFAF6;border:1px solid #E6E1D4;border-radius:16px;overflow:hidden}
.mg-sim svg{display:block;width:100%;height:auto}
.mg-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.mg-row .mm-btn{flex:1;min-width:110px}
.mg-sc{font-size:13.5px;font-weight:700;color:var(--i5,#6B7488);margin-top:8px}
.mg-L{cursor:pointer}.mg-L circle{fill:#fff;stroke:#1C2333;stroke-width:2}.mg-L text{font:800 13px Inter,sans-serif;fill:#1C2333;text-anchor:middle;dominant-baseline:central;pointer-events:none}
.mg-L:hover circle{fill:#FFF3D1}.mg-L.ok circle{fill:#1FAE6B;stroke:#1FAE6B}.mg-L.ok text,.mg-L.bad text{fill:#fff}.mg-L.bad circle{fill:#E4484E;stroke:#E4484E}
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
    grid+=`<button class="mg-card" data-i="${i}">${it.lv?`<span class="lv lv-${it.lv.replace("'","")}">${esc(it.lv)}</span>`:''}${seen[it.id]?'<span class="seen" title="Ko\'rilgan"></span>':''}<span class="mg-icw">${icon(it.ic,56)}</span><b>${esc(it.en)}</b><small>${esc(it.uz)}</small></button>`; });
  box.innerHTML=`<div class="mg-head"><div><h2>${esc(s.uz)} <span style="color:var(--i5,#6B7488);font-weight:700;font-size:.6em">${esc(s.t)}</span></h2><p>${esc(s.intro)}</p></div>
    <div class="mg-acts"><button class="mm-btn" id="mgFirst">${ISPK.replace('<svg','<svg width="18" height="18"')} Ketma-ket o'rganish</button><button class="mm-btn pri" id="mgQuiz">Test · 10 savol${best!=null?` (eng yaxshi ${best}/10)`:''}</button></div></div>
    <div class="mg-prog" title="Ko'rilgan so'zlar"><i style="--p:${(n/s.items.length*100).toFixed(0)}%"></i></div>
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
    <div class="mg-big">${icon(it.ic,180)}</div>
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
    if(type==='pic') q=`<p class="mg-qt">Rasmda nima tasvirlangan?</p><div class="mg-qbig">${icon(it.ic,150)}</div><div class="mg-opts">${opts.map(o=>`<button class="mg-opt" data-id="${o.id}">${esc(o.en)}</button>`).join('')}</div>`;
    if(type==='aud') q=`<p class="mg-qt" style="display:flex;align-items:center;gap:10px"><button class="mg-pl" data-p="${it.id}t" aria-label="Eshitish">${ISPK}</button>Eshiting va mos rasmni tanlang</p><div class="mg-opts">${opts.map(o=>`<button class="mg-opt mg-oi" data-id="${o.id}" aria-label="${esc(o.en)}">${icon(o.ic,74)}</button>`).join('')}</div>`;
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
   <div class="mg-tr">${G.traps.map(t=>`<div class="mg-trc"><div class="mg-big" style="margin:0;padding:6px;border-radius:14px">${icon(t.ic,60)}</div><div><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p><div class="ex"><button class="mg-pl" data-p="${t.id}" aria-label="Eshitish">${IPLAY}</button><span>${esc(t.ex)}<small>${esc(t.exuz)}</small></span></div></div></div>`).join('')}</div>`;
  $$(box,'[data-p]').forEach(b=>b.onclick=()=>play(b.dataset.p,b));
}

/* ---------- amaliyot: «Chap yoki o'ng?» va «Ko'rsatma bo'yicha yuring» ---------- */
const DM={ // kichik shahar: 400×300
 L:{A:[108,170],B:[246,170],C:[82,144],D:[82,96],E:[338,144],F:[168,50],G:[338,96],H:[384,250]}
};
function drillMap(){
  let s=`<svg viewBox="0 0 400 300" role="img" aria-label="Kichik shahar xaritasi" style="stroke:none"><rect width="400" height="300" fill="#F5F3ED"/>`;
  s+=`<path d="M300 0V112" stroke="#86B6D3" stroke-width="16"/><path d="M300 0V112" stroke="#CFE6F3" stroke-width="13"/><circle cx="300" cy="150" r="22" fill="#CFE6F3" stroke="#86B6D3" stroke-width="1.5"/>`;
  s+=`<path d="M70 150V300" stroke="#86B6D3" stroke-width="16"/><path d="M70 150V300" stroke="#CFE6F3" stroke-width="13"/>`;
  const rd=(d,w)=>`<path d="${d}" fill="none" stroke="#B9B2A0" stroke-width="${w+2.5}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}"/>`;
  s+=rd('M200 290V142',14)+rd('M200 98V0',14)+rd('M178 120H0',14)+rd('M222 120H400',14)+rd('M200 190H0',11)+rd('M200 190H292',11)+rd('M200 250H372',11);
  s+=`<circle cx="200" cy="120" r="24" fill="#fff" stroke="#B9B2A0" stroke-width="2"/><circle cx="200" cy="120" r="10" fill="#D9E8CB" stroke="#9FBE88"/>`;
  s+=`<rect x="58" y="182" width="24" height="16" fill="#fff" stroke="#5E6675" stroke-width="1.4"/><rect x="288" y="112" width="24" height="16" fill="#fff" stroke="#5E6675" stroke-width="1.4"/>`;
  s+=`<rect x="226" y="20" width="70" height="66" rx="6" fill="#E1EDD3" stroke="#9FBE88"/><text x="261" y="54" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#3A4252">Park</text>`;
  s+=`<rect x="118" y="84" width="30" height="24" rx="3" fill="#E7ECE4" stroke="#5E6675"/><path d="M133 78V90M128 82H138" stroke="#3A4252" stroke-width="1.6"/><text x="133" y="99" text-anchor="middle" font-family="Inter,sans-serif" font-size="8" font-weight="700" fill="#3A4252">Church</text>`;
  s+=`<rect x="166" y="272" width="68" height="24" rx="4" fill="#E7ECE4" stroke="#5E6675"/><text x="200" y="285" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#3A4252">Station</text>`;
  const lb=(x,y,t,r)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#5E6675"${r?` transform="rotate(${r} ${x} ${y})"`:''}>${t}</text>`;
  s+=lb(212,215,'Park Road',-90)+lb(300,262,'Mill Street')+lb(120,134,'Church Road')+lb(140,204,'Bridge Lane')+lb(250,204,'Market Lane')+lb(360,134,'River Road')+lb(212,40,'High Street',-90);
  s+=`<g transform="translate(372 28)"><circle r="14" fill="#fff" stroke="#3A4252"/><path d="M0 -10L4 2L0 0L-4 2Z" fill="#E4484E"/><text y="-17" text-anchor="middle" font-family="Inter,sans-serif" font-size="8" font-weight="800" fill="#3A4252">N</text></g>`;
  for(const L in DM.L){ const[x,y]=DM.L[L]; s+=`<g class="mg-L" data-l="${L}" role="button" tabindex="0" aria-label="Harf ${L}"><rect x="${x-17}" y="${y-12}" width="34" height="24" rx="3" fill="#fff" stroke="#5E6675"/><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y+.5}">${L}</text></g>`; }
  return s+'</svg>';
}
const HEAD={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]}, HUZ={N:'shimolga',E:'sharqqa',S:'janubga',W:"g'arbga"}, HEN={N:'north',E:'east',S:'south',W:'west'};
function simSvg(h,side){
  const [dx,dy]=HEAD[h]; const cx=150, cy=110; const lx=dy, ly=-dx; // chap tomon vektori
  const sgn=side==='L'?1:-1; const bx=cx+lx*sgn*46, by=cy+ly*sgn*46;
  let s=`<svg viewBox="0 0 300 220" style="stroke:none"><rect width="300" height="220" fill="#F5F3ED"/>`;
  const vert=h==='N'||h==='S';
  s+=vert?`<path d="M150 0V220" stroke="#B9B2A0" stroke-width="30"/><path d="M150 0V220" stroke="#fff" stroke-width="27"/>`:`<path d="M0 110H300" stroke="#B9B2A0" stroke-width="30"/><path d="M0 110H300" stroke="#fff" stroke-width="27"/>`;
  s+=`<rect x="${bx-22}" y="${by-16}" width="44" height="32" rx="5" fill="#2F6FED"/><text x="${bx}" y="${by+1}" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="800" font-size="14" fill="#fff">?</text>`;
  const ex=cx+dx*48, ey=cy+dy*48, sx=cx-dx*60, sy=cy-dy*60; const ang=Math.atan2(dy,dx);
  s+=`<path d="M${sx} ${sy}L${ex} ${ey}" stroke="#E0A429" stroke-width="5" stroke-linecap="round"/><path d="M${ex+dx*10} ${ey+dy*10}L${ex+Math.cos(ang+2.5)*12} ${ey+Math.sin(ang+2.5)*12}L${ex+Math.cos(ang-2.5)*12} ${ey+Math.sin(ang-2.5)*12}Z" fill="#E0A429"/><circle cx="${sx}" cy="${sy}" r="8" fill="#E0A429" stroke="#fff" stroke-width="2"/>`;
  s+=`<g transform="translate(268 30)"><circle r="18" fill="#fff" stroke="#3A4252"/><path d="M0 -13L5 3L0 0L-5 3Z" fill="#E4484E"/><text y="-21" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#3A4252">N</text></g>`;
  return s+'</svg>';
}
function practice(box){
  box.innerHTML=`<div class="mg-head"><div><h2>Amaliyot</h2><p>Ikki eng muhim ko'nikma: gid qaysi tomonga yurayotganini hisobga olib «chap/o'ng»ni to'g'ri aniqlash va ketma-ket ko'rsatmalar bo'yicha xaritada yurish.</p></div></div>
   <div class="mg-two">
    <div class="mg-box"><h3>Chap yoki o'ng?</h3><p>Sariq strelka — gid yurayotgan yo'nalish. Ko'k bino uning chap tomonidami yoki o'ng tomonida? Kompasga emas, yurish yo'nalishiga qarang.</p><div class="mg-sim" id="mgSim"></div><div class="mg-row"><button class="mm-btn" data-a="L">On your left</button><button class="mm-btn" data-a="R">On your right</button></div><div class="mg-fb" id="mgSimFb"></div><div class="mg-sc" id="mgSimSc"></div></div>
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
