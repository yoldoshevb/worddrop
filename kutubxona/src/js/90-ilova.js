/* Yo'llar, tugmalar va ishga tushirish */
function rt1(h){var x=/^o-([a-z0-9-]+)\/(\d+)$/.exec(h);return x&&by[x[1]]&&+x[2]<by[x[1]].n?{id:x[1],i:+x[2]}:null}
function draw(n){var h=(location.hash||'#xona').slice(1),t='xona',o,r=rt1(h);
 if(h.indexOf('j-')===0&&S[h.slice(2)]&&S[h.slice(2)][2].length){o=shelf(h.slice(2));t='katalog'}
 else if(h.indexOf('k-')===0&&by[h.slice(2)]){o=book(h.slice(2),n);t='katalog'}else if(r){o=RD.html(r.id,r.i);t='katalog'}
 else if(h==='katalog'){o=katalog();t='katalog'}else if(h==='meniki'){o=mine();t='meniki'}else if(h==='mushuk'){o=cat()}else if(h==='hisob'){o=HB.html();t='hisob'}else if(h==='liga'){o=LP.html();t='hisob'}else if(h==='qoidalar'){o=QD.html();t='hisob'}else if(h==='sorov'){o=KSR.html();t='katalog'}else if(h==='boshqaruv'){o=BP.html();t='hisob'}else if(/^xat(lar|-[0-9a-z-]{4,40})$/.test(h)){o=XT.html(h);t='hisob'}else{h='xona';o=home()}
 RD.close();RS.reset();m.innerHTML=o;cur=h;document.title=title(h,r);if(r)RD.open(r.id,r.i);if(h==='katalog')find();else lay(),bind(h==='mushuk'?mind():'idle');if(h.indexOf('k-')===0){more(h.slice(2));KF.go(h.slice(2))}if(h==='hisob'){HB.go();OY.qara()}if(h==='liga')LP.go();if(h==='sorov')KSR.go();if(h==='xona')KSR.ol();if(h==='boshqaruv')BP.go();if(h==='qoidalar'){var y0=!!K.sov().yoq;K.sovrin().then(function(s){if(cur==='qoidalar'&&!!s.yoq!==y0)calm()})}if(/^xat/.test(h))XT.go();XT.yur();
 [].forEach.call(document.querySelectorAll('[data-n]'),function(a){if(a.getAttribute('data-n')===t)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
var NOM='/*NOM*/';
function title(h,r){var b=r?by[r.id]:h.indexOf('k-')===0?by[h.slice(2)]:null;return(b?short(b)+(r?', '+(r.i+1)+'-bob':''):h==='katalog'?'Katalog':h==='meniki'?'Mening tokcham':h==='mushuk'?'Mushuk maslahati':h==='hisob'?'Hisob':h==='liga'?'Kitobxonlar ligasi':h==='qoidalar'?'Qoidalar':h==='sorov'?'Kitob so\'rash':h==='boshqaruv'?'Haftalik sovrinlar':/^xat/.test(h)?'Xatlar':h.indexOf('j-')===0&&S[h.slice(2)]?S[h.slice(2)][0]:'')+(h==='xona'?NOM:' | '+NOM)}
var tt;function toast(s){var e=document.getElementById('toast');e.textContent=s;e.hidden=false;clearTimeout(tt);tt=setTimeout(function(){e.hidden=true},4200)}
var seen=0,pos={},wantQ=0;
var sq=0;document.addEventListener('scroll',function(e){var t=e.target;if(sq||!t.closest||!t.closest('.fur'))return;sq=1;requestAnimationFrame(function(){sq=0;var f=t.closest('.fv');if(!f)return;var d=f.querySelectorAll('.pg i'),n=Math.min(d.length-1,Math.ceil(t.scrollLeft/t.clientWidth-.17));for(var i=0;i<d.length;i++)d[i].className=i===n?'on':''})},{capture:true,passive:true});
/* Orqaga: har sahifa qayerdan ochilganini eslab qoladi (state.p). h berilsa, tugma aynan o'sha sahifaga qaytaradi. Yangi yozuv qo'shilmaydi, aks holda keyingi Orqaga yana shu sahifani ochib berardi */
function orqa(h){var p='';try{p=history.state&&history.state.p||''}catch(e){}if(p&&(!h||p===h)){history.back();return}
 h='#'+(h||'xona');try{history.replaceState({v:1,p:p},'',h);window.dispatchEvent(new Event('hashchange'))}catch(e){location.hash=h}}
window.addEventListener('hashchange',function(){pos[cur]=window.pageYOffset;var was=cur;hush();clearTimeout(petT);clearTimeout(plT);var fresh=location.hash==='#mushuk'&&was!=='mushuk'&&was.indexOf('k-')!==0;if(fresh)A={};if(was==='xona'||was==='meniki')qv='';seen++;draw();var bk0=0;try{bk0=history.state&&history.state.v;if(!bk0)history.replaceState({v:1,p:was||'xona'},'')}catch(e){}if(cur.indexOf('o-'))window.scrollTo(0,bk0&&pos[cur]||0);if(wantQ){wantQ=0;var q=document.getElementById('q');if(q)q.focus()}if(fresh){st.n=(st.n||0)+1;save();enter(mq.matches?0:C.off);speak(A.line)}});
/* html.kl: tanlash belgisi faqat klaviatura bilan yurganda ko'rinadi, barmoq yoki sichqoncha tekkanda yo'qoladi */
(function(){var h=document.documentElement.classList;document.addEventListener('keydown',function(e){if(e.key==='Tab'||/^Arrow/.test(e.key)&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))h.add('kl')},true);['pointerdown','touchstart','mousedown'].forEach(function(n){document.addEventListener(n,function(){h.remove('kl')},{capture:true,passive:true})})})();
document.getElementById('srch').addEventListener('click',function(e){if(cur==='katalog'){e.preventDefault();document.getElementById('q').focus()}else wantQ=1});
/* bosilgan narsaning o'z tovushi: kitob javondan chiqadi, varaq ochiladi, tortma suriladi */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"],[data-next],[data-save]');if(!a)return;if(a.hasAttribute('data-save')){TV.p('kitob');return}var h=a.getAttribute('href')||'#o-';TV.p(h.indexOf('#o-')===0?'varaq':h.indexOf('#k-')===0?'olish':'tortma')},true);
m.addEventListener('input',function(e){if(e.target.hasAttribute('data-bq-min')){BP.kir(e.target);return}if(e.target.id==='ksq'){KSR.kir(e.target.value);return}if(e.target.id==='q'){qv=e.target.value;find()}});
m.addEventListener('submit',function(e){var f=e.target.closest('[data-form]');if(f){e.preventDefault();form(f)}});
m.addEventListener('error',function(e){var t=e.target;if(t.tagName==='IMG'&&t.src.indexOf('/c/')<0)t.style.visibility='hidden'},true);
m.addEventListener('click',function(e){if(e.target.closest('[data-cat]')){poke();return}if(e.target.closest('[data-uy]')){LP.uy();return}var tg=e.target.closest('[data-tg-h]');if(tg){TGH(e,tg);return}var b=e.target.closest('button');if(!b||cur.indexOf('o-')===0)return;
 var H=function(k){return b.hasAttribute(k)},V=function(k){return b.getAttribute(k)};
 if(H('data-go')){var r=b.closest('section').querySelector('.row');r.scrollBy({left:+V('data-go')*r.clientWidth*(r.closest('.fur')?1:.8),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
 else if(H('data-save')){var i=V('data-save'),on=!my(i);put(i,on);draw(on);var s=m.querySelector('[data-save]');if(s)s.focus({preventScroll:true})}
 else if(H('data-back')){orqa(V('data-back'))}
 else if(H('data-a'))answer(V('data-a'),V('data-v'));
 else if(H('data-no'))nope();
 else if(H('data-keepit')){A.kept=1;to('pick',deal('t','p1 p2'))}
 else if(H('data-more')){A.w=A.m=A.l=null;next(0)}
 else if(H('data-keep')){put(A.b.i,1);A.fresh=1;A.line=deal('s','save save2');A.pre='';var dn=vis&&W.y&&!W.J&&!W.on;draw();A.fresh=0;enter(0);if(dn)resume();blink(1);speak(A.line);var kk=m.querySelector('[data-more]');if(kk)kk.focus({preventScroll:true})}
 else if(H('data-snd')){st.v=!st.v;save();b.setAttribute('aria-pressed',st.v);b.innerHTML=(st.v?ON:OFF)+'<span>'+(st.v?'Ovozini o\'chirish':'Ovozini yoqish')+'</span>';if(vis){if(!st.v)hush()}else if(st.v)speak(A.line,A.pre);else hush()}
 else if(H('data-allch')){document.getElementById('btoc').innerHTML=toc(BK,1)}
 else if(cur==='boshqaruv'&&BP.bos(b));
 else if(KSR.bos(b));
 else if(KF.bos(b));
 else if(H('data-sg'))SG.oyna(b.querySelector('.sg'));
 else if(H('data-tgu'))LP.ulash(b);
 else if(H('data-again'))draw();
 else if(H('data-soz')){HB.soz();TV.p('orama')}
 else if(H('data-oy'))OY.och(1);
 else if(H('data-rasm'))RS.press();
 else if(H('data-rs'))RS.act(V('data-rs'));
 else if(H('data-lt')){LP.tab(V('data-lt'));TV.p('kitob')}
 else if(H('data-tv')){TV.set(!TV.on());b.setAttribute('aria-pressed',TV.on());b.innerHTML=HB.tvm()}
 else if(H('data-l'))lgo(V('data-l'));
 else if(H('data-exit'))CQ.och()
 else if(b.id==='qx'){qv='';var q=document.getElementById('q');q.value='';find();q.focus()}
});
/* keng ekranda menyu tepaga chiqadi */
var slot=document.getElementById('navtop');function place(){if(mq.matches)slot.appendChild(nav);else document.body.insertBefore(nav,document.getElementById('toast'));if(cur){lay();bind(rest)}}
place();if(mq.addEventListener)mq.addEventListener('change',place);else mq.addListener(place);
/* hisob ochilsa yoki boshqa qurilmadan progress kelsa, ochiq sahifa jimgina yangilanadi */
function calm(){if(!cur||cur==='mushuk'||cur.indexOf('o-')===0||cur==='katalog'||cur==='sorov'||KF.ochiq()||/^xat/.test(cur)||L0.s!=='choose'||RS.on())return;var y=window.pageYOffset;draw();window.scrollTo(0,y)}
RS.bind();
K.on(function(w,x){if(w==='kirdi'){OY.qara(1);return}if(w==='ball'){LG.ser(K.user()&&K.user().id,K.ball());RD.ball(x);if(x.yangi&&(cur==='hisob'||cur==='liga'))calm();return}if(w==='prog')RD.prog();if(w==='ses'){XT.qara(1);if(/^xat/.test(cur))draw()}if(w==='ses'){KSR.ses();LP.fresh();BP.fresh();RD.ses&&RD.ses();calm()}else{if(w==='tamir'||w==='bepul')RD.tamir();calm()}});K.tamir();K.bepulQ();
window.__X={SG:SG,BP:BP,K:K,OY:OY,CQ:CQ,XT:XT,LG:LG,RD:RD,by:function(){return by},S:function(){return S},st:st,YH:function(){return YH}};
(function(){var tg0=/tgWebAppData=|access_token=|error_description=/.test(location.hash),xt=/[?&]xat=([0-9a-f-]*)/.exec(location.search),p=K.boot();if(xt)try{/* botdagi «Xat yozish» tugmasi: manzil Telegram ma'lumoti o'qilgandan keyin sahifaga aylanadi */history.replaceState(null,'',location.pathname+(xt[1].length===36?'#xat-'+xt[1]:'#xatlar'))}catch(e){}try{if(!history.state)history.replaceState({v:1},'')}catch(e){}
 draw();if(cur==='mushuk'){enter(mq.matches?0:C.off)}
 p.catch(function(e){if(tg0){L0.e=K.msg(e);if(!K.user())location.hash='#hisob';else calm()}});
 K.works().then(function(L){if(live(L))calm()}).catch(function(){});
 if('serviceWorker' in navigator&&/*SW*/false)navigator.serviceWorker.register('sw.js').catch(function(){})})();
