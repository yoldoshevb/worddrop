/* eni=360: tor telefon eni, ichki oynada */
var ENI=+(new URLSearchParams(location.search).get('eni')||0);if(ENI&&self===top){document.body.innerHTML='<iframe title="tor" style="border:0;width:'+ENI+'px;height:980px" src="'+location.href.replace(/&eni=\d+/,'')+'"></iframe>'}else{
/* Faqat sinov nusxasida: profil?h=yangi|uzun|kop|pro|mehmon[&tun=1][&j=o|q][&oyna=0: tanishuv oynasi chiqmaydi][&xato=1: saqlanmaydi]. Haqiqiy hisob ochilmaydi, bazaga hech narsa ketmaydi: namuna odam shu sahifada, xotirada turadi. */
(function(){var q=new URLSearchParams(location.search),J=({o:'o',q:'q'})[q.get('j')]||'',IS='',h=q.get('h')||'kop',X=window.__X,K=X.K;if(q.get('tun'))document.documentElement.setAttribute('data-theme','dark');
var ID=['webster-daddy-long-legs','pride-and-prejudice','poe-the-tell-tale-heart','burnett-secret-garden','metamorphosis','kafka-the-trial','austen-persuasion','orwell-1984','hesse-demian','camus-the-plague','montgomery-the-blue-castle','gogol-the-nose','mary-shelley-frankenstein','goethe-sorrows-of-young-werther'],
N=h==='yangi'?0:h==='uzun'?3:h==='mehmon'?2:14,D={},t=Date.now(),by=X.by();
ID.slice(0,N).forEach(function(i,j){var n=by[i].n,d=[],c=j===2?n:Math.max(j?0:1,Math.round(n*((j*37%60)/100)));for(var k=0;k<c;k++)d.push(k);D[i]={cur:Math.min(n-1,c),pos:.3,done:d,quiz:{},t:t-j*2.6*864e5,k:{0:{w:[0,1,2],x:j?[]:[['wistful','sog\'inchli, armonli']]}}}});
if(q.get('yopiq'))K.yopiq=function(){return{on:true,until:q.get('yopiq')==='2'?null:new Date(Date.now()+14*864e5).toISOString()}};
K.all=function(){return D};K.peek=function(i){return D[i]};K.keep=K.shelf=function(){};
if(h!=='mehmon'){K.user=function(){return{id:'namuna',created_at:h==='yangi'?new Date().toISOString():'2026-06-14T08:00:00Z',user_metadata:{jins:J}}};K.jins=function(){return J};K.men=function(){return Promise.resolve()};K.tanish=function(n,j){return new Promise(function(f,g){setTimeout(function(){if(q.get('xato')){g(new Error('x'));return}IS=n;J=j;f()},900)})};K.name=function(){return IS||(h==='uzun'?'Muhammadabdulloh Abdurahmonov':h==='yangi'?'':J==='o'?'Sardor':'Dilnoza')};K.isPro=function(){return h==='pro'};K.face=function(){return q.get('rasm')?'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 78"><path d="M0 0H64V78H0Z" fill="#9FD3BF"/><path d="M0 78C8 48 24 60 32 40C42 60 56 48 64 78Z" fill="#4FAE5B"/><path d="M40 18a9 9 0 1 0 .1 0Z" fill="#FFD66B"/></svg>'):''};K.out=function(){location.search='?h=mehmon'}}
/* namuna rasm va reyting: hammasi o'ylab topilgan */
var RA='';if(h!=='mehmon'){var f0=K.face;K.own=function(){return RA};K.face=function(){return RA||f0()};K.rasm=function(a){return new Promise(function(f){setTimeout(function(){RA=a;f()},300)})};
K.liga=function(){return new Promise(function(f){setTimeout(function(){var I=['Sardor','Dilnoza','Zilola Karimova','Otabek','Madina','Jahongir Mirzo','Nilufar','Shohruh','Kamola','Muhammadabdulloh Abdurahmonov','Behruz','Sevara'],W=[612,388,352,240,196,151,120,96,60,44,24,12],T=[7420,X.LG.raw(),2930,1810,900,1240,610,330,205,120,64,40];
function q(P){var l=I.map(function(n,i){return{n:n,p:P[i],j:T[i],men:n===(J==='o'?'Sardor':'Dilnoza'),r:i===(J==='o'?0:1)?RA||null:null}}).sort(function(a,b){return b.p-a.p});l.forEach(function(x,i){x.o=i+1});if(q0.get('past')){var m1=l.filter(function(x){return x.men})[0];l=l.filter(function(x){return !x.men}).slice(0,8);m1.o=31;m1.p=4;l.push(m1)}return q0.get('bosh')?[]:l}var q0=new URLSearchParams(location.search);
f({jami:48,qatnash:12,hafta:q(W),umumiy:q(T),men:T[1]})},250)})}}
if(q.get('oyna')==='0'){X.OY.qara=function(){}}
if(!/^#(hisob|liga)$/.test(location.hash))location.hash='#hisob';else window.dispatchEvent(new Event('hashchange'))})();

/* sekin=10: mushuk harakatini o'n barobar sekin ko'rish */
(function(){var k=+(new URLSearchParams(location.search).get('sekin')||0);if(!k)return;var r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=function(f){return r(function(t){f(t/k)})}})();
}
