/* ===== O'qish: hamma kitob uchun bitta mexanizm. Ko'rinishni kitobning o'z mavzusi beradi (src/mavzu/<id>.js). =====
   Mavzu nima berishi mumkinligi README.md dagi "Mavzu yozish" bo'limida. */
var T={},MV=/*MAVZU*/{};
window.KX={mavzu:function(id,f){T[id]=f}};
function theme(id){if(T[id])return Promise.resolve(T[id]);if(!MV[id])return Promise.resolve(T.oddiy);
 return new Promise(function(ok){var d=0,f=function(){if(d)return;d=1;ok(T[id]||T.oddiy)};function ol(q){var s=document.createElement('script');s.src=MV[id]+(q?'?q='+q:'');s.onload=f;s.onerror=function(){if(q)f();else setTimeout(function(){ol(1)},500)};document.head.appendChild(s)}setTimeout(f,9000);ol(0)})}
var TTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function utter(w){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w);u.lang='en-GB';u.rate=.88;speechSynthesis.speak(u)}catch(e){}}
var RD=(function(){
var on=0,no=0,id='',ix=0,b,wk,bd,H,X,C,O,P,G=[],N=0,Q=[],root,art,gt,wa,ln,W=0,Z=null,bi=0,bx=0,tgt=0,busy=0,sgs=[],lit8=0,tops=[],pas=[],end=0,gtop=0,gh=0,vh=0,ci=-1,line=0,pr=0,rq=0,svT=0,idT=0,dirty=1,ro=null,cardY=null,cv=null,tq=[],HH=112,lock=0,selT=0,lastS='',sg=[],nd=0,oT=0,oL=0,oP=0,oS=0;
var FS=[17,19,21,24],PP=[['oq','Oq'],['pushti','Pushti'],['kok','Ko\'k'],['tun','Tun']];
function n1(x){return Math.round(x*10)/10}
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function sv(w,h,c){return '<svg viewBox="0 0 '+w+' '+h+'"'+(c?' '+c:'')+' aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'}
function $(q,r){return (r||root).querySelector(q)}
function all(q,r){return [].slice.call((r||root).querySelectorAll(q))}
function dark(){var t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function paper(){return O.pp||(dark()?'tun':'oq')}
function skin(){var x=document.body;x.setAttribute('data-pp',paper());x.style.setProperty('--fs',FS[O.f]+'px');root.classList.toggle('noart',!!O.h);HH=O.h?56:112}
function later(f,t){var n=no;if(RM){f();return}tq.push(setTimeout(function(){if(on&&n===no)f()},t))}
function keepP(q){K.keep(id,q)}
function label(){var c=wk.toc[ix],p=partN(c.part);return(p?(p===c.part?'<span lang="en">'+esc(p)+'</span>':p)+', ':'')+bobN(wk,ix)+'-bob'}

/* ---- so'zlarni matndan topish: matnning o'zi o'zgarmaydi ---- */
var WR=/[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’][A-Za-z]+)*/g;
function near(t,k){return t===k||(t.indexOf(k)===0&&t.length-k.length<=3&&k.length>=3)||(k.slice(-1)==='e'&&k.length>2&&t.indexOf(k.slice(0,-1))===0&&t.length-k.length<=3)}
function toks(s){var r=[],x;WR.lastIndex=0;while((x=WR.exec(s)))r.push([x.index,x.index+x[0].length,x[0].toLowerCase()]);return r}
function marks(ps,gl){var L=ps.map(function(){return[]}),tk=[];gl.forEach(function(g,k){var p=String(g.t).replace(/\(.*?\)/g,'').trim().toLowerCase().split(/[\s,]+/).filter(Boolean);if(!p.length)return;
  for(var i=0;i<ps.length;i++){var t=tk[i]||(tk[i]=toks(ps[i].en)),s=ps[i].en;for(var a=0;a+p.length<=t.length;a++){var ok=1;for(var j=0;j<p.length&&ok;j++){if(!near(t[a+j][2],p[j]))ok=0;if(ok&&j&&/[^\s’'-]/.test(s.slice(t[a+j-1][1],t[a+j][0])))ok=0}
   if(ok){var f=t[a][0],e=t[a+p.length-1][1];if(!L[i].some(function(m){return f<m[1]&&e>m[0]})){L[i].push([f,e,k]);return}}}}});
 L.forEach(function(l){l.sort(function(a,b){return a[0]-b[0]})});return L}
function para(i,p,M,cap){var s=p.en,o='',k=0,vl=s.indexOf('\n')>=0;
 function put(t){return esc(t).replace(/\n/g,'</span>\n<span class="vl">')}
 if(cap){o=cap;k=1}
 M.forEach(function(l){o+=put(s.slice(k,l[0]))+'<span class="vw'+(C.w.indexOf(l[2])>=0?' on':'')+'" role="button" tabindex="0" data-v="'+l[2]+'">'+put(s.slice(l[0],l[1]))+'</span>';k=l[1]});o+=put(s.slice(k));
 return '<p class="pa'+(vl?' vs':'')+'" data-p="'+i+'">'+(vl?'<span class="vl">'+o+'</span>':o)+'</p><button class="tb" data-t="'+i+'">Shu xatboshining tarjimasi</button>'}

/* ---- sahifa ---- */
function opt(){O=st.o=st.o||{};if(!(O.f>=0&&O.f<4))O.f=1}
function html(){return '<div class="rd"><div class="thm"></div><div class="rt"><div class="wl"></div><button class="bd" data-pet hidden></button><i class="ln"><b></b></i><button class="rb l" data-out aria-label="Kitobdan chiqish">'+IC.back+'</button><button class="rb r" data-aa aria-label="O\'qish sozlamalari" aria-expanded="false"><span>Aa</span></button></div><article class="tx"></article><section class="gt" hidden></section><div class="wc" role="status" hidden></div><div class="as" role="dialog" aria-label="O\'qish sozlamalari" hidden></div><div class="sh8" role="dialog" aria-label="Boblar" hidden></div></div>'}
function open(a,i){id=a;ix=i;b=by[a];on=1;no++;var n=no;opt();root=m.querySelector('.rd');art=$('.tx');gt=$('.gt');wa=$('.bd');ln=$('.ln b');W=0;Z=null;H=null;ci=-1;pr=0;busy=0;cardY=null;cv=null;lock=0;lastS='';document.body.classList.add('rding');skin();
 art.innerHTML='<p class="wt8" role="status">Bob ochilmoqda.</p>';
 m.addEventListener('click',click);document.addEventListener('keydown',key);document.addEventListener('selectionchange',selc);window.addEventListener('scroll',want,{passive:true});window.addEventListener('resize',size);document.addEventListener('visibilitychange',kz);
 window.scrollTo(0,0);
 K.work(a,b.v).then(function(w){if(n!==no)return;wk=w;if(ix>=w.toc.length)ix=0;return Promise.all([K.chapter(a,ix,b.v||w.updated_at),theme(a)])}).then(function(r){if(n!==no||!r)return;bd=r[0];
  X=ctx(r[1]);H=r[1](X)||{};$('.thm').innerHTML='<style>'+(H.css||'')+'</style>'+(H.defs?'<svg width="0" height="0" aria-hidden="true"><defs>'+H.defs+'</defs></svg>':'');
  if(!bd)return shut();var wr=wk.meta&&wk.meta.warn_uz;if(wr&&!(st.wr&&st.wr[id]))return warn(wr);fill()})
 .catch(function(e){if(n!==no)return;if(e&&!e.status&&e.message!=='network')setTimeout(function(){throw e});art.innerHTML='<div class="wt8"><p>Bob ochilmadi. Internetni tekshirib, qayta urinib ko\'ring.</p><button class="btn" data-re>Qayta urinish</button></div>'})}
function hd(){var c=wk.toc[ix],t=Math.max(1,Math.round((c.words||0)/170));return '<header lang="uz"><p>'+label()+'</p><h1 lang="en">'+esc(c.title)+'</h1><p>'+esc(c.title_uz||'')+(t?', '+t+' daqiqa':'')+'</p>'}
/* asar haqida ogohlantirish: har asarda bir marta */
function warn(t){art.innerHTML=hd()+'</header><div class="wr8" lang="uz"><h2>O\'qishdan oldin</h2><p>'+esc(clean(t))+'</p><p>Asar o\'z davrining mahsuli. Unda bugun noto\'g\'ri yoki og\'ir hisoblanadigan qarashlar va sahnalar uchrashi mumkin, ular muallif va uning davriga tegishli. Matn o\'zgartirilmagan.</p><button class="btn" data-wok>Tushundim, o\'qiyman</button><button class="link" data-out>Hozircha emas</button></div>';strip0();W=0;Z=null}
/* Pro bobi */
function shut(){lock=1;var u=K.user();art.innerHTML=hd()+'</header><div class="wr8 pr8" lang="uz">'+img(b)+(!u&&XT.muddat()?'<h2>Bu bob hisob bilan ochiladi</h2><p><span class="xt-n">'+XT.muddat()+'</span> oxirigacha Pro hammaga bepul: hisobingizga kirsangiz, shu kitobning va kutubxonadagi hamma kitobning davomi ochiladi.</p><button class="btn" data-in>Hisobga kirish</button>':K.yopiq()?'<h2>Bu bob Pro bilan ochiladi</h2><p>Pro WordDrop bilan bitta, WordDrop esa hozir ta\'mirda. Pro sotuvi '+(HB.muddat()?HB.muddat()+'dan keyin':'ta\'mirdan keyin')+' ochiladi. Ungacha boshqa kitoblarning bepul boblarini o\'qishingiz mumkin.</p><a class="btn" href="#katalog">Boshqa kitob tanlash</a>':'<h2>Bu bob Pro bilan ochiladi</h2><p>Kitobning boshi bepul edi. Pro bilan shu kitobning va kutubxonadagi hamma kitobning davomi ochiladi. Pro WordDrop bilan bitta.</p><a class="btn" href="'+PROU+'" target="_blank" rel="noopener">Pro\'ni ko\'rish</a>')+(u?'<button class="link" data-re>Pro oldim, qayta tekshirish</button>':XT.muddat()?'':'<button class="link" data-in>Menda Pro bor, hisobga kirish</button>')+'</div>';strip0()}
function tamir(){if(on&&lock)shut()}
function ses(){if(on&&lock)K.canRead(1).then(function(r){if(r&&on&&lock)draw()})}

/* ---- mavzuga beriladigan narsalar ---- */
function ctx(){var p=K.prog(id),t=0,j;C=K.ch(id,ix);for(j in p.k)t+=(p.k[j].w||[]).length+(p.k[j].x||[]).length;var gl=bd&&bd.gloss||[],s=(ix+1)*7919+id.length*131;
 return{id:id,b:b,i:ix,n:wk.toc.length,ch:wk.toc[ix],w:wk,N:gl.length,gl:gl,Q:(bd&&bd.quiz||[]).length,C:C,all:t,done:(p.done||[]).length,d:!!C.d,q:C.q|0,last:ix===wk.toc.length-1,RM:RM,esc:esc,img:img,n1:n1,rng:rng,sv:sv,z:CZ,p:p,bob:function(i){return bobN(wk,i)},
  dark:function(){return paper()==='tun'},rnd:function(){s=(s*16807)%2147483647;return s/2147483647},$:$,all$:all,later:later,fx:fx,cls:function(c,off){gt.classList[off?'remove':'add'](c)},gt:function(){return gt},W:function(){return W},pet:function(){return wa},busy:function(){return busy},art:function(){return !O.h&&!RM},walker:function(){return bx},H:function(){return HH}}}
function fill(){var ps=bd.paras||[],M;P=K.prog(id);if(P.cur!==ix){P.cur=ix;P.pos=C.d?0:C.pp||0;if(C.d){C.p=0;C.y=-1}}else if(C.pp!=null&&Math.abs((P.pos||0)-C.pp)>.03){C.p=null}keepP(1);
 G=bd.gloss||[];N=G.length;Q=bd.quiz||[];C.w=C.w.filter(function(i,k,a){return i>=0&&i<N&&a.indexOf(i)===k});C.q=Math.min(Q.length,C.q|0);M=marks(ps,G);
 var o=hd()+((st.hn|0)>1?'':'<p class="hn">Tagi chizilgan so\'zni bossangiz ma\'nosi, xatboshini bossangiz tarjimasi chiqadi. Boshqa so\'zni bosib turib belgilasangiz, uning ham ma\'nosi chiqadi.</p>')+(wk.edition==='study'||b.s&&ix===0?(ix===0?'<p class="hn">Bu o\'quv nashri: asar o\'z so\'zimiz bilan qayta hikoya qilingan.</p>':''):'')+'</header>';
 var vg=H.vig||{};ps.forEach(function(p,i){var f=p.en.charAt(0),cp=i===0&&/[A-Za-z]/.test(f)&&p.en.length>140&&!M[0].some(function(l){return l[0]===0})&&p.en.indexOf('\n')<0;
  o+=para(i,p,M[i],cp?'<span class="dc">'+(H.cap?H.cap(f):'<b>'+f+'</b>')+'</span>':'');if(vg[i])o+='<div class="vg">'+vg[i]+'</div>'});
 art.innerHTML=o;st.hn=(st.hn|0)+1;save();
 gt.hidden=false;gt.className='gt q'+C.q+(C.d?' s1 '+(H.steps||[]).map(function(s){return s[0]}).join(' ')+' dn':'');
 gt.innerHTML='<div class="gs">'+(H.end?H.end():'')+'</div><div class="gk"></div>';all('[data-f]',gt).forEach(function(e){if(C.w.indexOf(+e.getAttribute('data-f'))>=0)e.classList.add('on')});
 pas=all('.pa');W=0;wall();if(H.ready)H.ready();olch();panel();
 if(window.ResizeObserver){ro=new ResizeObserver(function(){dirty=1;want()});ro.observe(art)}
 seek();upd();var y=window.pageYOffset,n=no;if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(on&&n===no&&Math.abs(window.pageYOffset-y)<3){seek();want()}});idle()}

/* ---- tepadagi manzara ---- */
/* Yuruvchi hamroh burchakdagi ikki tugma orqasiga kirib qolmasin */
function yon(z){if(z&&z.a!=null){z.a=Math.max(z.a,86);z.z=Math.min(z.z,W-86);var k=H&&H.walk;if(k&&k.tosh){z.a=78;z.z=W-166}}return z}
function strip0(){W=Math.max(280,root.clientWidth||window.innerWidth||360);if(H&&H.strip){Z=yon(H.strip(W));$('.wl').innerHTML=Z.html||''}}
function wall(){var w=Math.max(280,root.clientWidth||window.innerWidth||360);if(w===W&&Z)return;W=w;Z=yon((H.strip?H.strip(W):{})||{});$('.wl').innerHTML=Z.html||'';
 sgs=all('.wl [data-x]').map(function(e){return[+e.getAttribute('data-x'),e]}).sort(function(a,b){return a[0]-b[0]});lit8=0;
 C.w.forEach(function(i){var e=slot(i);if(e)e.classList.add('on')});
 var k=H.walk,mu=k&&k.gait==='mushuk';if(mu&&!k.html){var kk=k.k||.31;k.w=Math.round(194*kk);k.h=Math.round(206*kk);k.cx=86/194;k.cy=201/206;k.html=kat();k.name=k.name||'Mushuk'}wa.hidden=!k;if(k){if(!wa.firstChild){wa.innerHTML='<span class="fc">'+k.html+'</span>';wa.setAttribute('aria-label',k.name||'Yo\'ldosh')}wa.style.width=k.w+'px';wa.style.height=k.h+'px'}
 busy=0;bi=Math.min(bi,Z.sp?Z.sp.length-1:0);tgt=bi;if(mu){if(!YH)hamroh(wa,k,at(pr),put);else YH.qoy(at(pr))}else put(at(pr));if(H.prog)H.prog(pr)}
function slot(i){return $('.wl [data-w="'+i+'"]')}
function at(p){var k=H.walk;if(!k)return p*W;if(k.gait==='hop')return Z.sp[bi];return Z.a+(Z.z-Z.a)*p}
function ty(x){return((Z.yy?Z.yy(x):Z.y)-H.walk.h*(H.walk.cy||1)).toFixed(1)}
function put(x,b){bx=x;var k=H.walk;if(k)wa.style.transform='translate('+(x-k.w*(k.cx||.5)).toFixed(1)+'px,'+ty(x)+'px)'+(k.roll?' rotate('+k.roll(x).toFixed(1)+'deg)':'');bloom(k&&k.tosh&&b!=null?54+(b-Z.a)/(Z.z-Z.a)*(W-160):x)}
function bloom(x){x+=6;while(lit8<sgs.length&&sgs[lit8][0]<=x)sgs[lit8++][1].classList.add('on');while(lit8&&sgs[lit8-1][0]>x)sgs[--lit8][1].classList.remove('on')}
function face(d){var f=wa.firstChild;if(f)f.style.transform=d<0?'scaleX(-1)':''}
function pose(c){wa.className='bd'+(c?' '+c:'')}
function go(p){if(!Z)return;var k=H.walk;if(H.prog)H.prog(p);if(!k){put(p*W);return}
 if(YH){YH.bor2(at(p));return}
 if(k.gait==='hop'){tgt=Math.round(p*(Z.sp.length-1));if(!busy)step();return}
 tgt=at(p);if(!busy)roam()}
/* tekis yuradigan yo'ldosh: qadami masofaga qarab */
function roam(){var k=H.walk,x0=bx,d=tgt-x0;if(!on||Math.abs(d)<(k.min||3)){busy=0;pose('');return}if(RM||O.h||!wa.animate||document.hidden){put(tgt);busy=0;pose('');return}
 busy=1;var v=k.v||60,T9=Math.max(220,Math.min(1500,Math.abs(d)/v*1000)),x1=tgt;if(k.face!==false)face(d);pose('wk'+(d<0?' rev':''));
 var f=function(x){return{transform:'translate('+(x-k.w*(k.cx||.5)).toFixed(1)+'px,'+ty(x)+'px)'+(k.roll?' rotate('+k.roll(x).toFixed(1)+'deg)':'')}},a=wa.animate([f(x0),f(x1)],{duration:T9,easing:'linear'}),n=no;put(x1);
 a.onfinish=function(){if(on&&n===no)roam()};a.oncancel=function(){busy=0}}
/* sakrab yuradigan yo'ldosh */
function step(){if(!on)return;var k=H.walk,L=Z.sp;if(bi===tgt){busy=0;pose('');if(bi===L.length-1&&k.face!==false)face(1);if(H.arrive)H.arrive(bi);return}
 var d=tgt-bi,far=Math.abs(d)>3,to=far?tgt:bi+(d>0?1:-1),x0=L[bi],x1=L[to],kx=k.w*(k.cx||.5),y=Z.y-k.h*(k.cy||1);if(k.face!==false)face(d);
 if(RM||O.h||!wa.animate||document.hidden){bi=to;put(L[bi]);return step()}
 busy=1;pose(far?'fly':'hop');var lift=far?-Math.min(13,6+Math.abs(x1-x0)*.05):-(k.jump||8),T9=far?Math.min(1150,360+Math.abs(x1-x0)*2.4):230,n=no;
 function t(x,z){return{transform:'translate('+(x-kx).toFixed(1)+'px,'+(y+z).toFixed(1)+'px)'}}
 var k0=t(x0,0),k1=t((x0+x1)/2,lift),k2=t(x1,0);k0.easing=far?'cubic-bezier(.3,0,.7,.7)':'ease-out';k1.easing=far?'cubic-bezier(.3,.3,.5,1)':'ease-in';
 var a=wa.animate([k0,k1,k2],{duration:T9});bi=to;put(L[bi]);
 a.onfinish=function(){if(!on||n!==no)return;if(H.land)H.land();step()};a.oncancel=function(){busy=0}}
function idle(){clearTimeout(idT);if(RM||!on||!H||!H.idle)return;idT=setTimeout(function(){if(on&&!busy&&!document.hidden&&!O.h)H.idle(Math.random());idle()},2600+Math.random()*3800)}
function fx(h,c,x,y){var e=document.createElement('i');e.className='fx '+c;e.setAttribute('aria-hidden','true');e.style.left=x+'px';e.style.top=y+'px';e.innerHTML=h;root.appendChild(e);return e}

/* ---- surish va joy ---- */
function measure(){dirty=0;var y=window.pageYOffset;vh=window.innerHeight||640;tops=pas.map(function(e){return e.getBoundingClientRect().top+y});var l=art.getBoundingClientRect();end=l.bottom+y;var g=$('.gs').getBoundingClientRect();gtop=g.top+y;gh=g.height||440}
function upd(){rq=0;if(!on||!pas.length)return;if(dirty||!ro)measure();var y=window.pageYOffset;line=y+HH+(vh-HH)*.42;var a=tops[0],p=Math.max(0,Math.min(1,(line-a)/Math.max(1,end-a))),i=0;if(y<8)p=0;
 while(i<tops.length-1&&tops[i+1]<=line)i++;pr=p;
 ln.style.transform='scaleX('+p.toFixed(3)+')';go(p);$('.wl').classList.toggle('dn',p>=1);
 if(i!==ci){var old=ci;ci=i;if(old>=0&&i>old&&i-old<3&&H.beat)H.beat(i,pas.length)}
 if(gh&&y+vh>gtop+gh*.72&&!gt.classList.contains('s1'))see();
 if(C.d&&gt.classList.contains('dn')&&!gt._o&&y+vh>gtop+gh*.6){gt._o=1;if(H.opened)H.opened(0)}
 if(cardY!==null&&Math.abs(y-cardY)>150)card();
 clearTimeout(svT);svT=setTimeout(keep,400)}
function keep(){if(!on||!tops.length||!P)return;yoz8();var n=ci+1<tops.length?tops[ci+1]:end,y=window.pageYOffset<8?-1:+Math.max(0,Math.min(1,(line-tops[ci])/Math.max(1,n-tops[ci]))).toFixed(3),q=+pr.toFixed(3);if(C.p===ci&&C.y===y)return;C.p=ci;C.y=y;C.pp=P.pos=q;keepP(1)}
function want(){if(!rq&&on)rq=requestAnimationFrame(upd)}
function seek(){measure();if(!tops.length)return;if(C.p==null&&P.pos>.01){var a=tops[0];window.scrollTo(0,Math.max(0,a+P.pos*(end-a)-HH-(vh-HH)*.42));return}
 if(!(C.p>0||C.y>=0)){window.scrollTo(0,0);return}var i=Math.min(C.p|0,tops.length-1),n=i+1<tops.length?tops[i+1]:end;window.scrollTo(0,Math.max(0,tops[i]+(C.y>0?C.y:0)*(n-tops[i])-HH-(vh-HH)*.42))}

/* ---- o'qishni o'lchash ----
   Matn taxminan 40 so'zlik bo'laklarga bo'linadi. Bo'lak ekranda ko'rinib turgan vaqti sanaladi, tepadagisidan boshlab. Har bo'lakka sahifada yozilgan taxminiy vaqtning yarmi yetadi,
   shuning uchun tez o'qiydigan odam ham ulguradi, surib o'tib ketilgan joy esa bo'sh qoladi. Bir joyda turgani ham foyda bermaydi: ekrandagi matn bir marta to'ladi, xolos.
   Yashirin sahifada va boblar ro'yxati ochiqligida soat to'xtaydi. C.f: bo'laklar 0..9, C.o: to'liq o'qildi, C.b: balli, C.h: server yozdi */
var TOLA=.9;
function olch(){clearInterval(oT);sg=[];var T8=0;(bd.paras||[]).forEach(function(p,i){var n=(p.en.match(/\S+/g)||[]).length,k=Math.max(1,Math.round(n/40));T8+=n;for(var j=0;j<k;j++)sg.push({p:i,a:(j+.5)/k,n:n/k,f:0})});
 var w=wk.toc[ix].words||T8;nd=w*60/340;sg.forEach(function(e){e.n=nd*e.n/Math.max(1,T8)});if(C.h||!nd)return;
 if(C.o){K.oqi(id,ix,Math.ceil(nd),1);return}
 tola();K.oqi(id,ix,sek(),0);oL=oP=performance.now();oT=setInterval(tik,1000)}
/* saqlangan ulushlar. Matn keyin o'zgargan bo'lsa, eskisi yangi bo'laklarga cho'zib qo'yiladi */
function tola(){var f=C.f||'',L=f.length;if(L)sg.forEach(function(e,i){e.f=Math.max(e.f,e.n*(+f.charAt(Math.floor(i*L/sg.length))||0)/9)});oS=sek()}
function sek(){return sg.reduce(function(a,e){return a+e.f},0)}
function foiz(){return Math.max(0,Math.min(99,Math.floor(sek()/Math.max(1,nd)/TOLA*100)))}
function yoz8(){if(sg.length&&!C.o&&!C.h&&sek()>oS)C.f=sg.map(function(e){return e.n?Math.floor(Math.min(1,e.f/e.n+1e-6)*9):9}).join('')}
function tik(){var t=performance.now(),d=Math.min(1.5,(t-oL)/1000),y=window.pageYOffset,h=window.innerHeight||640,i=0,e,R={},b;oL=t;if(!on||C.o||C.h){clearInterval(oT);return}if(document.hidden||!tops.length||!$('.sh8').hidden)return;
 for(;i<sg.length&&d>0;i++){e=sg[i];if(e.f>=e.n)continue;if(tops[e.p]-y>h)break;if((e.p+1<tops.length?tops[e.p+1]:end)-y<HH)continue;b=R[e.p]||(R[e.p]=quti8(e.p));
  if(b.some(function(q){var m8=q.top+q.height*e.a;return m8>=HH-4&&m8<=h+4})){var g=Math.min(d,e.n-e.f);e.f+=g;d-=g}}
 if(sek()>=nd*TOLA)tugadi();else if(t-oP>6e4){oP=t;xabar()}}
/* xatboshi va ochilgan tarjimasi: qaysi birini o'qisa ham sanaladi */
function quti8(i){var l=[pas[i].getBoundingClientRect()],u=pas[i].nextSibling&&pas[i].nextSibling.nextSibling;if(u&&u.classList&&u.classList.contains('uz'))l.push(u.getBoundingClientRect());return l}
function xabar(k){if(!sg.length||C.o||C.h||sek()<=oS)return;yoz8();oS=sek();keepP(1);K.oqi(id,ix,oS,0,k)}
function tugadi(){clearInterval(oT);var s=sek();C.o=1;C.b=Math.max(1,Math.round((wk.toc[ix].words||0)/100));delete C.f;keepP(1);K.oqi(id,ix,s,1);ballar()}
function kz(){if(!on)return;if(document.hidden)xabar(2);else oL=performance.now()}
/* bob oxiridagi bir qator: hisoblandimi, hisoblanmagan bo'lsa nega */
function ballar(){var e=$('.bl8'),h,b,s,t='',q=' <a class="link" href="#qoidalar">Qanday hisoblanadi?</a>';if(!e)return;h=K.hol(id,ix);b=C.b||Math.max(1,Math.round((wk.toc[ix].words||0)/100));
 if(h==='ha'){s='<b>+'+b+' ball.</b> Bob to\'liq o\'qildi va hisoblandi.';t='<a class="link" href="#liga">Ligani ko\'rish</a>'}
 else if(h==='bor')s='Bu bob avval hisoblangan, balli yozilgan.';
 else if(h==='mehmon'){s='Bob to\'liq o\'qildi, '+b+' ball. Ligaga yozilishi uchun hisobingizga kiring.';t='<button class="link" data-in>Hisobga kirish</button>'}
 else if(h==='kun'){s='Bob to\'liq o\'qildi. Bugungi chegara to\'lgan, '+b+' ball ertaga yoziladi.';t=q}
 else if(h==='vaqt')s='Bob to\'liq o\'qildi. '+b+' ball bir necha daqiqada yoziladi.';
 else if(h==='net')s='Bob to\'liq o\'qildi. Internet qaytganda '+b+' ball yoziladi.';
 else if(h==='pro')s='Bob to\'liq o\'qildi. '+b+' ball Pro yoqilganda yoziladi.';
 else if(h==='yoq')s='Bob to\'liq o\'qildi. Ballar hisobi hozircha ochilmagan, o\'qiganingiz saqlanib turadi.';
 else if(h==='yub')s='Bob to\'liq o\'qildi, ball yozilmoqda.';
 else{s=foiz()?'Ball hali yozilmadi: bobning '+foiz()+' foizi o\'qilgan. Qolgan joyini shoshmay o\'qisangiz, '+b+' ball qo\'shiladi.':'Ball hali yozilmadi, chunki bob surib o\'tildi. Shoshmay o\'qisangiz, '+b+' ball qo\'shiladi.';t='<button class="link" data-qol>Qolgan joyga qaytish</button>'+q}
 s='<p>'+s+'</p>'+(t?'<p class="bl8t">'+t+'</p>':'');if(e._s!==s){e._s=s;e.innerHTML=s}}
/* birinchi o'qilmay qolgan joy ekranning yuqorisiga keladi */
function qolgan(){var i,e,b;for(i=0;i<sg.length;i++)if(sg[i].f<sg[i].n*.95){e=sg[i];break}if(!e)return;measure();b=pas[e.p].getBoundingClientRect();var a=e.a-.5/Math.max(1,sg.filter(function(x){return x.p===e.p}).length);window.scrollTo({top:Math.max(0,window.pageYOffset+b.top+b.height*a-HH-34),behavior:'auto'})}
/* server javobi keldi: shu bob bo'lsa qatori yangilanadi, ko'rinmayotgan bo'lsa qisqa xabar chiqadi */
function ball(x){var S9=0,q=0;if(on&&bd&&!lock&&C)ballar();(x.ha||[]).forEach(function(y){var e=on&&bd&&y.w===id&&y.i===ix&&$('.bl8'),r9=e&&e.getBoundingClientRect();if(r9&&r9.top<(window.innerHeight||640)&&r9.bottom>0)return;S9+=y.p;q++});
 if(q)toast((q>1?q+' ta bob':'Bob')+' to\'liq o\'qildi, +'+S9+' ball.')}
/* boshqa qurilmadan progress keldi */
function prog(){if(!on||!bd||lock||!sg.length)return;if(C.o||C.h)clearInterval(oT);else tola();ballar()}

/* ---- so'z ---- */
var SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h4l5 4.500v-14L8 9.500Z" fill="currentColor"/><path d="M16.500 9a4.500 4.500 0 0 1 0 6M19.200 6.300a8.500 8.500 0 0 1 0 11.400"/></svg>';
function tok(k){return '<svg viewBox="-17 -17 34 34" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+(H.tok?H.tok(k):'<circle r="9" style="fill:var(--ac)"/>')+'</svg>'}
function term(i){return String(G[i].t).replace(/\s*\(.*?\)/g,'')}
function card(w,u,k,wait){var c=$('.wc');if(w==null){if(cardY===null)return;c.hidden=true;cardY=null;all('.sel').forEach(function(e){e.classList.remove('sel')});cv=null;return}
 aa(0);all('.sel').forEach(function(e){e.classList.remove('sel')});c.innerHTML=tok(k<0?0:k)+'<div><b lang="en">'+esc(w)+'</b><span>'+esc(u)+'</span></div>'+(TTS?'<button class="sp8" data-say="'+esc(w)+'" aria-label="Talaffuzi">'+SPK+'</button>':'');c.classList.toggle('wt',!!wait);c.hidden=false;cardY=window.pageYOffset;cv=k;
 if(k>=0)all('.vw[data-v="'+k+'"]').forEach(function(e){e.classList.add('sel')})}
function word(e,i){if(cv===i){card();return}card(term(i),G[i].uz,i);var c=$('.wc').getBoundingClientRect(),r=e.getBoundingClientRect(),over=r.bottom+14-c.top;if(c.top&&over>0){cardY=window.pageYOffset+over;window.scrollBy({top:over,behavior:RM?'auto':'smooth'})}
 if(C.w.indexOf(i)<0)learn(i,r)}
/* so'z o'rganildi: belgisi uchib borib, manzaradagi joyiga tushadi */
function learn(i,r){C.w.push(i);TV.p('shisha',null,C.w.length-1);X.all++;keepP();all('.vw[data-v="'+i+'"]').forEach(function(e){e.classList.add('on')});all('[data-f="'+i+'"]',gt).forEach(function(e){e.classList.add('on');if(C.d)e.classList.add('oc')});count();
 var s=slot(i),n=no,fin=function(){if(s)s.classList.add('on');if(on&&n===no&&H.got)H.got(i,C.w.length)};fly(r,s||(wa.hidden?null:wa),i,fin)}
function fly(r,s,k,fin){if(!r||!s||RM||O.h||!root.animate){fin();return}
 var t=s.getBoundingClientRect(),x0=r.left+Math.min(r.width,60)/2,y0=r.top+r.height/2,q=fx('<b>'+tok(k)+'</b>','ff',x0,y0),dx=t.left+t.width/2-x0,dy=t.top+t.height/2-y0,sc=Math.max(.3,Math.min(.8,(t.height||24)/42)),a=H.fly||{};
 q.animate([{transform:'translateX(0)'},{transform:'translateX('+dx+'px)'}],{duration:850,easing:'cubic-bezier(.5,0,.4,1)',fill:'forwards'});
 q.firstChild.animate([{transform:'translateY(0) scale(.2) rotate(0)'},{transform:'translateY(-26px) scale(1.15) rotate('+(a.r1==null?70:a.r1)+'deg)',offset:.28},{transform:'translateY('+dy+'px) scale('+sc.toFixed(2)+') rotate('+(a.r2==null?360:a.r2)+'deg)'}],{duration:850,easing:'ease-in-out',fill:'forwards'}).onfinish=function(){q.remove();fin()}}
/* belgilab olingan boshqa so'zlar */
function selc(){clearTimeout(selT);selT=setTimeout(function(){if(!on||!bd)return;var s=window.getSelection&&window.getSelection(),t=s&&!s.isCollapsed?String(s).trim():'';if(!t){lastS='';return}if(t===lastS)return;
 var n=s.anchorNode&&(s.anchorNode.nodeType===3?s.anchorNode.parentNode:s.anchorNode);if(!n||!n.closest||!n.closest('.pa'))return;
 var w=t.replace(/^[^A-Za-zÀ-ÿ]+|[^A-Za-zÀ-ÿ]+$/g,'').replace(/\s+/g,' ');if(!w||w.length>42||w.split(' ').length>4)return;lastS=t;look(w,s.getRangeAt(0).getBoundingClientRect())},380)}
function look(w,r){var k=-1,l=w.toLowerCase();G.forEach(function(g,i){if(k<0&&near(l,term(i).toLowerCase()))k=i});if(k>=0){card(term(k),G[k].uz,k);if(C.w.indexOf(k)<0)learn(k,r);return}
 card(w,'Ma\'nosi qidirilmoqda',-1,1);var n=no;K.lex(w).then(function(u){if(n!==no||!on||cv!==-1||lastS&&lastS.indexOf(w)<0)return;card(w,u,-1);C.x=C.x||[];if(!C.x.some(function(e){return e[0].toLowerCase()===l})){C.x.push([w,u]);X.all++;keepP();count();fly(r,wa.hidden?null:wa,0,function(){if(on&&n===no&&H.got)H.got(-1,C.w.length)})}},function(){if(n===no&&on&&cv===-1)card(w,'Ma\'nosi topilmadi. Internetni tekshirib, qayta belgilang.',-1)})}

/* ---- tarjima ---- */
function tr(i){var e=$('.tb[data-t="'+i+'"]'),u=e.nextSibling;if(u&&u.classList&&u.classList.contains('uz')){u.classList.remove('yo');e.setAttribute('aria-expanded','false');TV.p('tarjima',.7);setTimeout(function(){u.remove();dirty=1;want()},RM?0:240);return}
 u=document.createElement('div');u.className='uz';u.lang='uz';u.innerHTML='<div><p></p></div>';var q=$('p',u),pp=bd.paras[i];function set(t){q.textContent='';String(t).split('\n').forEach(function(l,n){if(n)q.appendChild(document.createElement('br'));q.appendChild(document.createTextNode(l))})}
 if(pp.uz)set(pp.uz);else{set('Tarjima qilinmoqda.');K.tr(id,ix,[i]).then(function(t){if(t[i]){pp.uz=t[i];set(t[i])}else set('Tarjima hozircha olinmadi. Qayta bosib ko\'ring.');dirty=1;want()},function(x){set(/Tarjima|limit/.test(x.message)?x.message:'Tarjima olinmadi. Internetni tekshiring.')})}
 TV.p('tarjima');e.parentNode.insertBefore(u,e.nextSibling);void u.offsetHeight;u.classList.add('yo');e.setAttribute('aria-expanded','true');setTimeout(function(){dirty=1;want()},260)}

/* ---- bob oxiri ---- */
function see(){gt.classList.add('s1');if(H.see)H.see();if(!H.act&&!C.d)later(play,H.wait||900)}
/* mavzuning yakuniy sahnasi: qadamlar navbat bilan sinf bo'lib qo'shiladi */
function play(){if(C.d||gt._p)return;if(!gt.classList.contains('s1')){see();if(!H.act)return;later(play,H.wait||1200);return}gt._p=1;var d8=new Date();C.dt=[d8.getDate(),d8.getMonth()+1,d8.getFullYear()].map(function(x){return x<10?'0'+x:x}).join('.');if(H.play)H.play();var L=H.steps||[],t=0;$('.gk').innerHTML='';
 L.forEach(function(s){t=s[1];later(function(){gt.classList.add(s[0])},s[1])});
 later(function(){C.d=1;gt._o=1;gt.classList.add('dn');K.done(id,ix);X.d=true;yng=id+ix;panel(1);TV.p('yakun');if(H.opened)H.opened(1)},t+(H.rest==null?700:H.rest))}
function count(){var g=$('.gc'),n=C.w.length;if(!g)return;g.textContent=H.count?H.count(n,N):n<N?N+' so\'zdan '+n+' tasini ochdingiz.':'Bobning '+N+' so\'zini ham ochdingiz.'}
function panel(f){var k=$('.gk');if(!C.d){k.innerHTML=(H.act?'<button class="btn" data-play>'+H.act+'</button>':'')+'<div class="bl8" role="status"></div>';ballar();return}
 k.innerHTML='<p class="gc"></p><div class="bl8" role="status"></div><div class="qz"></div>';count();ballar();quiz(f)}
function mk(i,o){return '<svg class="'+(o?'on oc':'')+'" viewBox="-20 -22 40 40" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(H.mark?H.mark(i):H.tok?H.tok(i):'<circle r="11" style="fill:var(--ac)"/>')+'</svg>'}
var yng=0;
/* bob hozir tugagan bo'lsa, hamroh mushuk bir gap aytadi */
function gap8(q){if(yng!==id+ix||!YH||O.h)return'';yng=0;var g=deal('bb','bob1 bob2 bob3 bob4');setTimeout(function(){if(on&&$('.mg8')&&!document.hidden){face(g);say(g,function(){face(rest)})}},q?450:2400);return '<div class="mg8"><p>'+uzl(g,0).join(' ')+'</p>'+(st.uz?'':'<p class="en" lang="en">'+enl(g,0)+'</p>')+'</div>'}
function quiz(f){var z=$('.qz'),n=C.q,q=Q[n],R=Q.length?'<div class="r3" aria-hidden="true">'+Q.map(function(_,i){return mk(i,i<n)}).join('')+'</div>':'';
 if(q)z.innerHTML=R+'<h2 lang="en" tabindex="-1">'+esc(q.q)+'</h2><div class="qs" lang="en">'+q.o.map(function(t,i){return '<button data-q="'+i+'">'+esc(t)+'</button>'}).join('')+'</div><div class="qw" role="status">'+(n||!H.ask?'':H.ask)+'</div>';
 else{var nx=wk.toc[ix+1],lk=nx&&!nx.free&&!K.isPro();
  z.innerHTML=R+'<h2 tabindex="-1">'+(nx?(H.fin||'Bob tugadi'):(H.finl||'Kitob tugadi'))+'</h2>'+(nx?gap8(Q.length):'')+(nx?'<button class="btn" data-next>'+(lk?'Keyingi bob, Pro bilan':'Keyingi bob')+'</button><p class="nx8" lang="en">'+esc(nx.title)+'</p>':'<a class="btn" href="#mushuk">Keyingi kitobni topish</a>')+
  (bd.recap_uz?'<div class="rc8" lang="uz"><h3>Bobda nima bo\'ldi</h3><p>'+esc(clean(bd.recap_uz))+'</p>'+(bd.note_uz?'<h3>Bilib qo\'ying</h3><p>'+esc(clean(bd.note_uz))+'</p>':'')+'</div>':'')+
  '<div class="rc8"><h3 lang="uz">Bob so\'zlari</h3><ul class="wd8">'+G.map(function(g,i){return '<li><button data-g="'+i+'" class="'+(C.w.indexOf(i)>=0?'on':'')+'"><b lang="en">'+esc(term(i))+'</b> <span lang="uz">'+esc(g.uz)+'</span></button></li>'}).join('')+(C.x||[]).map(function(x){return '<li><button class="on" data-say="'+esc(x[0])+'"><b lang="en">'+esc(x[0])+'</b> <span lang="uz">'+esc(x[1])+'</span></button></li>'}).join('')+'</ul></div><button class="link" data-again8>Bobni boshidan o\'qish</button><p class="kf-o"><a class="link" href="#k-'+id+'" data-kfo="'+id+'">Kitob haqida fikr yozish</a></p>'}
 if(f===2){var h=$('h2',z);h.focus({preventScroll:true})}}
function ans(e,i){var q=Q[C.q],w=$('.qw');if(i!==q.a){e.disabled=true;e.className='no';w.textContent='Bu emas. Yana bir o\'ylab ko\'ring.';gt._w=1;TV.p('yoq');if(YH)ket([[0,'near'],[1500,rest]]);return}
 TV.p('togri');if(YH)ket([[0,'save'],[1700,rest]]);
 all('.qs button').forEach(function(x){x.disabled=true});e.className='ok';if(!gt._w)C.s=(C.s|0)+1;gt._w=0;C.q++;if(C.q===Q.length){P.quiz=P.quiz||{};P.quizN=P.quizN||{};P.quiz[ix]=Math.max(P.quiz[ix]|0,Math.min(Q.length,C.s|0));P.quizN[ix]=Q.length}keepP();
 gt.className=gt.className.replace(/ q\d/,'')+' q'+C.q;all('.r3 svg')[C.q-1].classList.add('on','oc');if(H.right)H.right(C.q,Q.length);
 w.innerHTML='<p>'+esc(q.why_uz||'To\'g\'ri.')+'</p><button class="btn" data-qn>'+(C.q<Q.length?'Keyingi savol':'Tayyor')+'</button>'}
function next(){keep();K.done(id,ix);var h='#o-'+id+'/'+(ix+1);seen--;location.replace(h)}

/* ---- sozlama va boblar ---- */
function aa(v){var a=$('.as'),e=$('[data-aa]');if(v===0&&a.hidden)return;if(v===0){a.hidden=true;e.setAttribute('aria-expanded','false');return}
 card();e.setAttribute('aria-expanded','true');a.innerHTML='<div class="sz" role="group" aria-label="Harf kattaligi">'+FS.map(function(s,i){return '<button data-z="'+i+'" aria-pressed="'+(i===O.f)+'" aria-label="'+(i+1)+'-kattalik" style="font-size:'+(s-1+i)+'px">A</button>'}).join('')+'</div><div class="pp" role="group" aria-label="Qog\'oz rangi">'+PP.map(function(p){return '<button data-c="'+p[0]+'" aria-pressed="'+(p[0]===paper())+'"><i class="p-'+p[0]+'"></i>'+p[1]+'</button>'}).join('')+'</div><button class="sw8" role="switch" data-h aria-checked="'+!O.h+'">Tepada manzara<i></i></button><button class="sw8" data-toc>Boblar ro\'yxati'+IC.back.replace('<svg','<svg class="fw8"')+'</button>';a.hidden=false}
function toc8(v){var s=$('.sh8');if(!v){s.hidden=true;document.body.style.overflow='';return}aa(0);card();s.innerHTML='<div class="in8"><div class="hd8"><h2>'+esc(short(b))+'</h2><button class="rb" data-tx aria-label="Yopish"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'+toc(wk,1)+'</div>';s.hidden=false;document.body.style.overflow='hidden';var n=$('.nw',s);if(n)n.scrollIntoView({block:'center'});$('[data-tx]').focus({preventScroll:true})}
function hold(f){if(!tops.length){f();return}var c=Math.max(0,ci),l=line-tops[c],n=c+1<tops.length?tops[c+1]:end,r=l/Math.max(1,n-tops[c]),y=window.pageYOffset;f();measure();if(y>8){n=c+1<tops.length?tops[c+1]:end;window.scrollTo(0,tops[c]+r*(n-tops[c])-HH-(vh-HH)*.42)}want();save()}
function click(e){if(!on)return;var t=e.target,k=t.closest('button'),v=t.closest('.vw'),g=function(x){return k.getAttribute(x)},h=function(x){return k.hasAttribute(x)};
 if(t.closest('.sh8')){if(k&&h('data-tx')||t.classList.contains('sh8'))toc8(0);var a9=t.closest('a.chp');if(a9){toc8(0);e.preventDefault();var h9=a9.getAttribute('href');if(h9!=='#o-'+id+'/'+ix){seen--;keep();location.replace(h9)}}return}
 if(!t.closest('.as')&&!(k&&h('data-aa')))if(!$('.as').hidden){aa(0);if(!k)return}
 if(v){word(v,+v.getAttribute('data-v'));return}
 if(k){
  if(h('data-out')){keep();if(seen>0)history.back();else location.hash='#k-'+id}
  else if(h('data-aa'))aa($('.as').hidden?1:0);
  else if(h('data-toc'))toc8(1);
  else if(h('data-pet')){if(H.pet){H.pet();TV.p('mirov')}else if(YH)poke(e)}
  else if(h('data-say'))utter(g('data-say'));
  else if(h('data-t'))tr(+g('data-t'));
  else if(h('data-f')){var i=+g('data-f');if(cv===i){card();return}if(C.w.indexOf(i)<0){learn(i,null)}else if(H.tap)H.tap(k);card(term(i),G[i].uz,i)}
  else if(h('data-g')){i=+g('data-g');if(cv===i){card();return}card(term(i),G[i].uz,i);if(C.w.indexOf(i)<0){learn(i,null);k.className='on'}}
  else if(h('data-play'))play();
  else if(h('data-qol'))qolgan();
  else if(h('data-q'))ans(k,+g('data-q'));
  else if(h('data-qn')){quiz(2);if(C.q===Q.length&&H.all)H.all()}
  else if(h('data-next'))next();
  else if(h('data-again8')){C.d=0;C.q=0;C.s=0;C.p=0;C.y=-1;C.pp=0;keepP();draw()}
  else if(h('data-re')){lock?K.canRead(1).then(function(r){if(r)draw();else toast('Hisobingizda Pro hali ko\'rinmayapti.')}):draw()}
  else if(h('data-in')){aft='o-'+id+'/'+ix;location.hash='#hisob'}
  else if(h('data-wok')){st.wr=st.wr||{};st.wr[id]=1;save();fill();window.scrollTo(0,0)}
  else if(h('data-z'))hold(function(){O.f=+g('data-z');skin();all('.sz button').forEach(function(x,i){x.setAttribute('aria-pressed',i===O.f)})});
  else if(h('data-c')){O.pp=g('data-c');skin();save();all('.pp button').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-c')===O.pp)});if(H&&H.paper)H.paper()}
  else if(h('data-h'))hold(function(){O.h=O.h?0:1;skin();k.setAttribute('aria-checked',!O.h);if(!O.h&&Z){busy=0;if(YH)YH.qoy(at(pr));else put(at(pr))}});
  return}
 if(t.closest('.wc')){card();return}
 if(cardY!==null){card();return}
 if(t.closest('.gs')){if(!C.d&&H.act)play();else if(H.poke)H.poke(t);return}
 var p=t.closest('.pa');if(p){var s=window.getSelection&&String(window.getSelection());if(!s)tr(+p.getAttribute('data-p'))}}
function key(e){if(!on)return;if(e.key==='Escape'){if(!$('.sh8').hidden)toc8(0);aa(0);card()}else if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('vw')){e.preventDefault();word(e.target,+e.target.getAttribute('data-v'))}}
function size(){if(!on||!bd||!Z)return;dirty=1;wall();want()}
function close(){if(!on)return;keep();xabar();clearInterval(oT);sg=[];document.removeEventListener('visibilitychange',kz);if(H&&H.off)H.off();if(YH)YH.ochir();on=0;no++;H=null;bd=null;pas=[];tops=[];[svT,idT,selT].forEach(clearTimeout);tq.forEach(clearTimeout);tq=[];if(ro){ro.disconnect();ro=null}if(rq)cancelAnimationFrame(rq);rq=0;document.body.classList.remove('rding');document.body.removeAttribute('data-pp');document.body.style.overflow='';m.removeEventListener('click',click);document.removeEventListener('keydown',key);document.removeEventListener('selectionchange',selc);window.removeEventListener('scroll',want);window.removeEventListener('resize',size)}
return{html:html,open:open,close:close,ses:ses,tamir:tamir,ball:ball,prog:prog,tik:tik,qolch:function(){return{sg:sg,nd:nd,s:sek(),f:foiz()}},t:function(){return{bi:bi,bx:bx,tgt:tgt,ci:ci,pr:pr,C:C,H:H,Z:Z,go:go,upd:upd,play:play,see:see,X:X}},marks:marks,near:near}})();
