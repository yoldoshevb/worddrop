/* eni=360: tor telefon eni. Oyna torayolmaganda sahifa va @media qoidalari shu enga moslanadi */
var ENI=+(new URLSearchParams(location.search).get('eni')||0);if(ENI){document.documentElement.style.cssText='max-width:'+ENI+'px;overflow-x:hidden;--u:'+(ENI-32)/328+'px';(function q(rs){[].forEach.call(rs,function(r){if(r.media&&/width/.test(r.media.mediaText)){var t=r.media.mediaText,a=/min-width:\s*([\d.]+)/.exec(t),b=/max-width:\s*([\d.]+)/.exec(t);r.media.mediaText=(!a||ENI>=+a[1])&&(!b||ENI<=+b[1])?'all':'not all'}if(r.cssRules)q(r.cssRules)})})([].concat.apply([],[].map.call(document.styleSheets,function(x){try{return[].slice.call(x.cssRules)}catch(e){return[]}})))}
{
/* Faqat sinov nusxasida: profil?h=yangi|uzun|kop|pro|mehmon[&tun=1][&j=o|q][&ball=N: liga balli][&oyna=0: tanishuv oynasi chiqmaydi][&xato=1: saqlanmaydi]. Haqiqiy hisob ochilmaydi, bazaga hech narsa ketmaydi: namuna odam shu sahifada, xotirada turadi. */
(function(){var q=new URLSearchParams(location.search),J=({o:'o',q:'q'})[q.get('j')]||'',IS='',h=q.get('h')||'kop',X=window.__X,K=X.K;if(q.get('tun'))document.documentElement.setAttribute('data-theme','dark');
var ID=['webster-daddy-long-legs','pride-and-prejudice','poe-the-tell-tale-heart','burnett-secret-garden','metamorphosis','kafka-the-trial','austen-persuasion','orwell-1984','hesse-demian','camus-the-plague','montgomery-the-blue-castle','gogol-the-nose','mary-shelley-frankenstein','goethe-sorrows-of-young-werther'],
N=h==='yangi'?0:h==='uzun'?3:h==='mehmon'?2:14,D={},t=Date.now(),by=X.by();
ID.slice(0,N).forEach(function(i,j){var n=by[i].n,d=[],c=j===2?n:Math.max(j?0:1,Math.round(n*((j*37%60)/100)));for(var k=0;k<c;k++)d.push(k);D[i]={cur:Math.min(n-1,c),pos:.3,done:d,quiz:{},t:t-j*2.6*864e5,k:{0:{w:[0,1,2],x:j?[]:[['wistful','sog\'inchli, armonli']]}}}});
if(q.get('yopiq'))K.yopiq=function(){return{on:true,until:q.get('yopiq')==='2'?null:new Date(Date.now()+14*864e5).toISOString()}};
K.all=function(){return D};K.peek=function(i){return D[i]};K.keep=K.shelf=function(){};
if(h==='admin')J=J||'o';
if(h!=='mehmon'){K.user=function(){return{id:'namuna',created_at:h==='yangi'?new Date().toISOString():'2026-06-14T08:00:00Z',user_metadata:{jins:J}}};K.jins=function(){return J};K.men=function(){return Promise.resolve()};K.tanish=function(n,j){return new Promise(function(f,g){setTimeout(function(){if(q.get('xato')){g(new Error('x'));return}IS=n;J=j;f()},900)})};K.name=function(){return IS||(h==='uzun'?'Muhammadabdulloh Abdurahmonov':h==='yangi'?'':J==='o'?'Sardor':'Dilnoza')};K.isPro=function(){return h==='pro'};K.face=function(){return q.get('rasm')?'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 78"><path d="M0 0H64V78H0Z" fill="#9FD3BF"/><path d="M0 78C8 48 24 60 32 40C42 60 56 48 64 78Z" fill="#4FAE5B"/><path d="M40 18a9 9 0 1 0 .1 0Z" fill="#FFD66B"/></svg>'):''};K.out=function(){location.search='?h=mehmon'}}
/* namuna rasm va reyting: hammasi o'ylab topilgan */
var RA='',BL=q.get('ball');if(BL===null&&h!=='mehmon')BL=h==='yangi'?0:h==='uzun'?64:1021;if(BL!==null)X.LG.ser('namuna',+BL);if(h!=='mehmon'){soxtaHisob();var f0=K.face;K.own=function(){return RA};K.face=function(){return RA||f0()};K.rasm=function(a){return new Promise(function(f){setTimeout(function(){RA=a;f()},300)})};
K.liga=function(){return new Promise(function(f){setTimeout(function(){var I=['Sardor','Dilnoza','Zilola Karimova','Otabek','Madina','Jahongir Mirzo','Nilufar','Shohruh','Kamola','Muhammadabdulloh Abdurahmonov','Behruz','Sevara'],W=[612,388,352,240,196,151,120,96,60,44,24,12],T=[7420,X.LG.jami(),2930,1810,900,1240,610,330,205,120,64,40];
function q(P){var l=I.map(function(n,i){return{n:n,p:P[i],j:T[i],men:n===(J==='o'?'Sardor':'Dilnoza'),r:i===(J==='o'?0:1)?RA||null:null}}).sort(function(a,b){return b.p-a.p});l.forEach(function(x,i){x.o=i+1});if(q0.get('past')){var m1=l.filter(function(x){return x.men})[0];l=l.filter(function(x){return !x.men}).slice(0,8);m1.o=31;m1.p=4;l.push(m1)}return q0.get('bosh')?[]:l}var q0=new URLSearchParams(location.search);
f({jami:48,qatnash:12,hafta:q(W),umumiy:q(T),men:T[1]})},250)})}}
/* haftalik sovrinlar: h=admin panelni ochadi. sov=0: o'chiq, tg=0: Telegram ulanmagan, yutdi=1|2: g'olib (kutmoqda|yuborildi), bal=N: bot balansi, tgx=1: Telegram javob bermaydi.
   Hech qanday Stars va sovg'a yuborilmaydi: hammasi shu sahifaning o'zida */
(function(){var Q=function(k){return q.get(k)},ad=h==='admin',on=Q('sov')!=='0',bal=+(Q('bal')||110),GG=[['ayiq',15],['yurak',15],['quti',25],['raketa',50],['tort',50]],NR={};GG.forEach(function(g){NR[g[0]]=g[1]});
var hf=function(n){var d=new Date(Date.now()+5*36e5);return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-(d.getUTCDay()+6)%7-7*n)-5*36e5).toISOString()},t1=function(m){return new Date(Date.now()-m*6e4).toISOString()};
var C={yoq:on,min:100,sov:['raketa','quti','yurak'].map(function(g){return{g:g,stars:NR[g]}})};if(!on)C.sov=[];
function w(i,wk,o,n,p,b,s,g,H,x){return Object.assign({id:'g'+i,week:hf(wk),o:o,n:n,p:p,bob:b,sek:s,g:g,stars:NR[g],h:H,tn:H==='tgsiz'?null:'@'+n.toLowerCase().split(' ')[0],izoh:null,sent:null},x)}
var W=on?[w(1,1,1,'Zilola Karimova',612,24,18900,'raketa','kutmoqda'),w(2,1,2,'Otabek',388,15,12400,'quti','tgsiz'),w(3,1,3,'Madina',240,9,8100,'yurak','xato',{izoh:'tugagan'}),
 w(4,2,1,'Jahongir Mirzo',540,21,17100,'tort','yuborildi',{sent:t1(9800)}),w(5,2,2,'Nilufar',301,12,9600,'quti','yuborildi',{sent:t1(9790)}),w(6,2,3,'Shohruh',188,7,6400,'ayiq','bekor'),w(7,3,1,'Kamola',233,9,7000,'raketa','noaniq')]:[];
if(Q('holat'))W[0].h=Q('holat');
var kech=function(f,t){return new Promise(function(a){setTimeout(function(){a(JSON.parse(JSON.stringify(f())))},t||350)})},mehmon=h==='mehmon',P=mehmon?null:h==='yangi'?0:h==='uzun'?64:388;
K.sov=function(){var s={yoq:C.yoq,admin:ad};if(!mehmon){s.tg=Q('tg')!=='0';s.yutuq=Q('yutdi')?[{week:hf(1),o:2,g:'quti',stars:25,h:Q('yutdi')==='2'?'yuborildi':'kutmoqda'}]:[]}
 if(C.yoq){s.min=C.min;s.sov=C.sov;s.tugash=new Date(+new Date(hf(-1))).toISOString();if(!mehmon){s.men={p:P,joy:P>=C.min?2:null};s.otgan=[{o:1,n:'Zilola Karimova',p:612,g:'raketa',stars:50,men:false},{o:2,n:'Otabek',p:388,g:'quti',stars:25,men:!!Q('yutdi')},{o:3,n:'Madina',p:240,g:'yurak',stars:15,men:false}]}}return s};
K.sovrin=function(){return kech(K.sov,120)};K.tgUla=function(){return kech(function(){return'https://t.me/'},500)};
K.sovAdmin=function(){return ad?kech(function(){return{yoq:C.yoq,min:C.min,sov:C.sov,hafta:hf(0),tugash:hf(-1),golib:W,hozir:[['Sevara',214,1],['Behruz',151,0],['Dilnoza',120,1],['Sardor Aliyev',64,1],['Shohruh',22,1]].map(function(r,i){return{o:i+1,n:r[0],p:r[1],tg:!!r[2]}})}}):Promise.reject(Object.assign(new Error('admin'),{status:403}))};
K.sovOt=function(i,x){W.forEach(function(g){if(g.id===i)g.h=x?'bekor':'kutmoqda'});return kech(function(){return true})};
K.sovFn=function(b){var a=b.action,g=W.filter(function(x){return x.id===b.id})[0];return kech(function(){if(Q('tgx')&&a!=='holat')return{ok:false,h:'telegram'};
 if(a==='holat')return Q('tgx')?{balans:null,gifts:null}:{balans:bal,gifts:GG.map(function(x){return{g:x[0],stars:x[1],qoldi:x[0]==='tort'?1840:null}})};
 if(a==='saqla'){C.yoq=b.yoq;if(b.yoq){C.min=b.min;C.sov=b.g.map(function(x){return{g:x,stars:NR[x]}})}return{ok:true}}
 if(a==='yubor'){if(bal<g.stars)return{ok:false,h:'balans',balans:bal,kerak:g.stars};if(Q('noaniq')){g.h='noaniq';return{ok:false,h:'noaniq'}}bal-=g.stars;g.h='yuborildi';g.sent=new Date().toISOString();return{ok:true,h:'yuborildi'}}
 if(a==='tekshir'){g.h='yuborildi';g.sent=t1(3);return{ok:true,h:'yuborildi'}}if(a==='almash'){g.g=b.g;g.stars=NR[b.g];g.h='kutmoqda';g.izoh=null;return{ok:true}}
 if(a==='toldir')return{ok:true,url:'https://t.me/'};return{ok:false}},a==='yubor'?1300:350)}})();
/* o'qish hisobi: server o'rnida shu sahifa, qoidasi bir xil (haqiqiy o'tgan vaqt, talab bobning yarim vaqti, bir bobga bir marta) */
function soxtaHisob(){var at=Date.now(),B={},H={},S={};K.ball=function(){return X.LG.jami()};K.yubor=function(){return Promise.resolve()};K.hol=function(i,j){var x=i+'/'+j,c=K.ch(i,j);return B[x]?'ha':c.o?H[x]||'yub':''};
K.oqi=function(i,j,s,e){var x=i+'/'+j,t=Date.now(),q=(t-at)/1e3,o=S[x]||0,u=Math.max(0,Math.min(s-o,q));at=t-Math.min(120,q-u)*1e3;S[x]=o+u;if(e&&!B[x])setTimeout(function(){var c=K.ch(i,j),b=c.b||1;if(S[x]<s*.94){H[x]='vaqt';X.RD.ball({ha:[]});return}B[x]=1;c.h=1;X.LG.ser('namuna',X.LG.jami()+b);X.RD.ball({ha:[{w:i,i:j,p:b}]})},900);return Promise.resolve()}}
if(q.get('oyna')==='0'){X.OY.qara=function(){}}
if(!/^#(hisob|liga|qoidalar|boshqaruv|xona|[ok]-.+)$/.test(location.hash))location.hash=h==='admin'?'#boshqaruv':'#hisob';else window.dispatchEvent(new Event('hashchange'))})();

/* sekin=10: mushuk harakatini o'n barobar sekin ko'rish */
(function(){var k=+(new URLSearchParams(location.search).get('sekin')||0);if(!k)return;var r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=function(f){return r(function(t){f(t/k)})}})();
}
