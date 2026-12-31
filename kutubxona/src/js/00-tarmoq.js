/* Ma'lumot, hisob va progress. WordDrop bilan bitta Supabase loyihasi, bitta hisob, bitta Pro.
   Kutubxona paketlarsiz ishlaydi: REST va Auth to'g'ridan-to'g'ri fetch bilan chaqiriladi.
   Kalit ochiq (publishable) kalit, brauzerda turishi normal; himoya bazadagi RLS qoidalarida. */
var K=(function(){
var URL0='https://jgeycbyaoiybpudakgmk.supabase.co',KEY0='sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
var LSA='kutubxona-auth',LSP='kutubxona-progress',LSW='kutubxona-asar',LST='kutubxona-lugat',CN='kutubxona-bob-1';
var ses=null,pro=null,subs=[];
function ls(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function on(f){subs.push(f)}
function emit(w,x){if(w==='ses'){tol=false;if(ses){kim();holat()}}subs.forEach(function(f){try{f(w,x)}catch(e){setTimeout(function(){throw e})}})}
function err(m,s){var e=new Error(m||'network');e.status=s||0;return e}
function raw(path,o){o=o||{};var h={apikey:KEY0,Authorization:'Bearer '+(o.token||KEY0)},k;if(o.body!==undefined)h['Content-Type']='application/json';for(k in o.headers||{})h[k]=o.headers[k];
 var c=typeof AbortController!=='undefined'?new AbortController():null,t=c&&setTimeout(function(){c.abort()},o.wait||20000);
 return fetch(URL0+path,{method:o.method||(o.body!==undefined?'POST':'GET'),headers:h,body:o.body!==undefined?JSON.stringify(o.body):undefined,signal:c?c.signal:undefined,keepalive:!!o.keep}).then(function(r){return r.text().then(function(x){clearTimeout(t);var j=null;try{j=x?JSON.parse(x):null}catch(e){}
  if(!r.ok&&!o.soft)throw err(j&&(j.msg||j.message||j.error_description||j.error)||'HTTP '+r.status,r.status);return j})},function(){clearTimeout(t);throw err('network')})}

/* ---- hisob ---- */
function setSes(s){if(s&&s.access_token){if(!s.expires_at)s.expires_at=Math.floor(Date.now()/1000)+(s.expires_in||3600);ses={access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at,user:s.user||ses&&ses.user||null}}else ses=null;lsSet(LSA,ses)}
var ref=null;
function refresh(){if(ref)return ref;
 function go(){var s=ls(LSA,null);if(s&&s.access_token&&ses&&s.refresh_token!==ses.refresh_token&&s.expires_at-Date.now()/1000>60){ses=s;return Promise.resolve(s.access_token)}
  if(!ses)return Promise.resolve(null);
  return raw('/auth/v1/token?grant_type=refresh_token',{body:{refresh_token:ses.refresh_token}}).then(function(r){setSes(r);return ses.access_token},function(e){if(e.status>=400&&e.status<500&&e.status!==429){out(1);return null}throw e})}
 ref=(navigator.locks&&navigator.locks.request?navigator.locks.request('kutubxona-auth',go):go());
 var clr=function(){ref=null};ref.then(clr,clr);return ref}
function token(){if(!ses)return Promise.resolve(null);if(ses.expires_at-Date.now()/1000>60)return Promise.resolve(ses.access_token);return refresh()}
function api(path,o){o=o||{};return token().then(function(t){if(o.need&&!t)throw err('login',401);o.token=t;return raw(path,o)})}
function rpc(n,b,k){return api('/rest/v1/rpc/'+n,{body:b||{},keep:k})}
function fn(n,b,o){o=o||{};o.body=b;o.soft=1;return api('/functions/v1/'+n,o)}
function user(){return ses&&ses.user}
function uid(){var u=user();return u&&u.id}
/* ism: kirish usuli bermasa, WordDrop'ning o'zida yozilgani olinadi (faqat o'z qatori, rasm ham) */
var LSK='kutubxona-kim',kim0=null;
function kim(){var i=uid();if(!i)return;kim0=ls(LSK,null);if(kim0&&kim0.i!==i)kim0=null;function g(p){return api(p,{need:1}).then(function(r){return r&&r[0]||{}},function(){return null})}
 return Promise.all([g('/rest/v1/wd_profiles?select=first_name,last_name&user_id=eq.'+i),g('/rest/v1/profiles?select=name,avatar&id=eq.'+i)]).then(function(r){if(uid()!==i||!r[0]&&!r[1])return;var a=r[0]||{},b=r[1]||{},k={i:i,n:String([a.first_name,a.last_name].filter(Boolean).join(' ')||b.name||'').trim(),a:/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(b.avatar||'')?b.avatar:''};
  if(JSON.stringify(k)===JSON.stringify(kim0))return;kim0=k;lsSet(LSK,k);emit('kim')})}
function name(){var u=user(),m=u&&u.user_metadata||{},k=kim0&&u&&kim0.i===u.id?kim0.n:'';return u?String(m.kx_ism||m.full_name||m.name||k||(u.email&&!/@tg\./.test(u.email)?u.email.split('@')[0]:'')||'').trim():''}
function face(){var u=user(),m=u&&u.user_metadata||{},k=kim0&&u&&kim0.i===u.id?kim0.a:'',g=m.avatar_url||m.picture||'';return k||(/^https:\/\/[a-z0-9]+\.googleusercontent\.com\//.test(g)?g:'')}
/* yigit yoki qiz: hisobning shaxsiy qismida turadi (user_metadata), boshqalarga ko'rinmaydi. 'o', 'q' yoki '' */
function jins(){var u=user(),j=u&&(u.user_metadata||{}).jins;return j==='o'||j==='q'?j:''}
/* hisobning yangi holati: boshqa qurilmada javob berilgan bo'lsa, qayta so'ralmaydi */
function men(){var i=uid();return api('/auth/v1/user',{need:1}).then(function(u){if(u&&u.id&&u.id===i&&uid()===i){ses.user=u;lsSet(LSA,ses)}})}
/* ism ligada ham ko'rinadi, shuning uchun o'z qatoriga ham yoziladi; jins faqat hisobning o'zida qoladi */
function tanish(n,j){var i=uid();if(!i)return Promise.reject(err('login',401));return api('/auth/v1/user',{need:1,method:'PUT',body:{data:{kx_ism:n,jins:j}}}).then(function(u){if(uid()!==i)throw err('login',401);
  if(u&&u.id===i)ses.user=u;else{var m=ses.user.user_metadata=ses.user.user_metadata||{};m.kx_ism=n;m.jins=j}lsSet(LSA,ses);
  return api('/rest/v1/profiles?id=eq.'+i+'&select=id',{need:1,method:'PATCH',body:{name:n},headers:{Prefer:'return=representation'}}).then(function(r){if(r&&r.length)return;return api('/rest/v1/profiles',{need:1,method:'POST',body:{id:i,name:n},headers:{Prefer:'return=minimal'}})}).catch(function(){})})}
/* o'zi qo'ygan rasm: faqat o'z qatoriga yoziladi. '' = olib tashlash */
function own(){var i=uid();return i&&kim0&&kim0.i===i&&kim0.a||''}
function rasm(a){var i=uid();if(!i)return Promise.reject(err('login',401));if(a&&!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(a))return Promise.reject(err('rasm'));
 return api('/rest/v1/profiles?id=eq.'+i+'&select=id',{need:1,method:'PATCH',body:{avatar:a},headers:{Prefer:'return=representation'}}).then(function(r){if(r&&r.length)return r;return api('/rest/v1/profiles',{need:1,method:'POST',body:{id:i,name:name()||null,avatar:a},headers:{Prefer:'return=minimal'}})}).then(function(){kim0={i:i,n:kim0&&kim0.i===i?kim0.n:'',a:a};lsSet(LSK,kim0)})}
/* liga: reytingdan oldin yuborilmay qolgan o'qish hisobi jo'natiladi */
function liga(){return yubor().then(function(){return api('/rest/v1/rpc/wd_lit_league',{need:1,body:{}})})}
/* haftalik sovrinlar. Oxirgi ko'rilgani telefonda turadi: liga ochilganda tokcha darhol chiqadi, keyin yangilanadi */
var LSV='kutubxona-sovrin',SV=null,SVt=0,SVb=null;
function sov(){var i=uid()||'';if(!SV||SV.i!==i){var x=ls(LSV,null);SV=x&&x.i===i&&x.s?x:{i:i,s:{yoq:false}};SVt=0}return SV.s}
function sovrin(f){var i=uid()||'';sov();if(!f&&Date.now()-SVt<6e4)return Promise.resolve(SV.s);if(SVb)return SVb;
 return SVb=yubor().then(function(){return rpc('wd_lit_prize')}).then(function(r){SVb=null;if((uid()||'')!==i)return sov();SV={i:i,s:r&&typeof r==='object'&&!Array.isArray(r)?r:{yoq:false}};SVt=Date.now();lsSet(LSV,SV);return SV.s},function(e){SVb=null;if((uid()||'')===i&&(e.status===404||e.status===400)){SV={i:i,s:{yoq:false}};SVt=Date.now();lsSet(LSV,null)}return sov()})}
function sovAdmin(){return api('/rest/v1/rpc/wd_lit_prize_admin',{need:1,body:{}}).then(function(r){if(!r||!r.golib)throw err('yoq',404);return r})}
function sovOt(i,q){return api('/rest/v1/rpc/wd_lit_prize_skip',{need:1,body:{p_id:i,p_on:q}})}
function sovFn(b,w){return fn('lit-sovga',b,{need:1,wait:w||30000})}
function sovga(g){return raw('/rest/v1/wd_lit_gift?select=anim,fayl&gift_id=eq.'+encodeURIComponent(g)).then(function(r){return r&&r[0]||null})}
/* Telegramni ulash: WordDrop'dagi havolaning o'zi */
function tgUla(){return fn('tg-bot',{action:'link_code'},{need:1}).then(function(r){if(!r||!/^https:\/\/t\.me\//.test(r.url||''))throw err(r&&r.error||'network');return r.url})}
/* chiqishdan oldin: yuborilmay turgan o'qish holati va ball navbati jo'natiladi. false = internet yo'q, oxirgilari hali faqat shu qurilmada */
function saqla(){var p=Object.keys(dirty).map(function(i){return flush(i)}),t;return Promise.race([Promise.all(p.concat(yubor())).then(function(){return !Object.keys(dirty).length&&!(bY==='net'&&Object.keys(bq().q).length)}),new Promise(function(f){t=setTimeout(function(){f(false)},9000)})]).then(function(r){clearTimeout(t);return r})}
function out(quiet){var t=ses&&ses.access_token;setSes(null);pro=null;P={};kim0=null;BQ=null;BH={};bY='';bQ=0;SV=null;SVt=0;lsSet(LSV,null);clearTimeout(bT);lsSet(LSB,null);lsSet(LSK,null);lsSet(LSP,null);if(window.caches)try{caches.delete(CN)}catch(e){}
 if(t&&!quiet)raw('/auth/v1/logout?scope=local',{method:'POST',token:t,soft:1}).catch(function(){});emit('ses')}
/* kirish tugadi: progress va Pro qayta o'qiladi */
function enter(s){setSes(s);pro=null;var g=ses.user?Promise.resolve():raw('/auth/v1/user',{token:ses.access_token}).then(function(u){ses.user=u;lsSet(LSA,ses)});return g.then(function(){return Promise.all([canRead(1),pull()])}).then(function(){emit('ses');emit('kirdi');yubor()})}
/* WordDrop vaqtincha yopiqmi (docs/TAMIR.md dagi kalit). Holat o'qilmasa ochiq hisoblanadi, 5 daqiqada bir so'raladi */
var LSY='kutubxona-tamir',yo=ls(LSY,null);
function yopiq(){return yo&&yo.on?yo:null}
function tamir(){if(yo&&Date.now()-yo.at<3e5)return;function q(r){var o=yo;yo={on:!!(r&&r.on===true),until:r&&r.on===true&&typeof r.until==='string'?r.until:null,at:Date.now()};lsSet(LSY,yo);if(!!(o&&o.on)!==yo.on||yo.on&&o.until!==yo.until)emit('tamir')}
 raw('/rest/v1/rpc/wd_tamir',{body:{}}).then(q,function(e){if(e.status===404)q(null)})}
/* Bepul Pro muddati (wd_pro_free): kirmagan odamga ham aytiladi. Funksiya hali bazada bo'lmasa yoki muddat o'tgan bo'lsa, hech narsa ko'rinmaydi */
var LSF='kutubxona-bepul',bp=ls(LSF,null),tol=false;
function bepul(){return bp&&bp.until&&new Date(bp.until)>Date.now()?bp.until:null}
function bepulQ(){if(bp&&Date.now()-bp.at<36e5)return;function q(r){var o=bepul();bp={until:r&&typeof r.until==='string'?r.until:null,at:Date.now()};lsSet(LSF,bp);if(o!==bepul()){emit('bepul');if(ses)holat()}}
 raw('/rest/v1/rpc/wd_pro_free_info',{body:{}}).then(q,function(e){if(e.status===404)q(null)})}
/* o'zi to'lagan Pro bormi: bepul muddatda ham «Pro yoniq» yozuvi to'g'ri chiqishi uchun */
function holat(){var i=uid();if(!i||!bepul())return;rpc('wd_pro_status').then(function(r){if(uid()!==i||!r)return;var t=!!(r.pro&&!r.free);if(t!==tol){tol=t;emit('bepul')}},function(){})}
document.addEventListener('visibilitychange',function(){if(!document.hidden){tamir();bepulQ()}});
function msg(m){m=String(m&&m.message||m||'');
 if(/not.*confirm/i.test(m))return'Email hali tasdiqlanmagan. Pochtangizdagi havolani bosing.';
 if(/invalid login|invalid.*(credentials|password)/i.test(m))return'Email yoki parol noto\'g\'ri.';
 if(/email.*invalid|valid.*email/i.test(m))return'Email manzil noto\'g\'ri.';
 if(/rate|too many|security purposes/i.test(m))return'Juda ko\'p urinish. Bir daqiqadan so\'ng qayta urinib ko\'ring.';
 if(/network|fetch|abort/i.test(m))return'Internet aloqasi yo\'q. Aloqani tekshiring.';
 return'Kirib bo\'lmadi. Qaytadan urinib ko\'ring.'}
var WB='Bu hisob bilan kirish imkoni yo\'q.';
var tg={
 start:function(){return fn('tg-bot',{action:'tgw_start',ua:navigator.userAgent}).then(function(r){if(!r||!r.token)throw err(r&&r.error||'network');r.end=Date.now()+(r.ttl||600)*1000;try{sessionStorage.setItem('kx-tgw',JSON.stringify(r))}catch(e){}return r})},
 left:function(){try{var r=JSON.parse(sessionStorage.getItem('kx-tgw')||'null');return r&&r.end>Date.now()?r:null}catch(e){return null}},
 drop:function(){try{sessionStorage.removeItem('kx-tgw')}catch(e){}},
 poll:function(t){return fn('tg-bot',{action:'tgw_poll',token:t})},
 end:function(h){return raw('/auth/v1/verify',{body:{type:'magiclink',token_hash:h}}).then(function(s){if(!s||!s.access_token)throw err('verify');return enter(s)})}
};
function pass(e,p){return raw('/auth/v1/token?grant_type=password',{body:{email:e,password:p}}).then(enter)}
function google(){location.href=URL0+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname)}
function reset(e){return fn('tg-bot',{action:'pw_reset_tg',email:e,origin:'https://worddrop.uz'})}
/* Google'dan qaytish yoki Telegram ichida ochilish */
function boot(){ses=ls(LSA,null);kim0=ls(LSK,null);P=ls(LSP,{});var h=location.hash.slice(1),q=/(^|&)(access_token|error_description|tgWebAppData)=/.test(h)?new URLSearchParams(h):null;
 if(q){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}}
 if(q&&q.get('access_token'))return enter({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:+q.get('expires_in')||3600});
 if(q&&q.get('error_description'))return Promise.reject(err(q.get('error_description')));
 var i=q&&q.get('tgWebAppData');try{if(i)sessionStorage.setItem('kx-tgi',i);else i=sessionStorage.getItem('kx-tgi')}catch(e){}
 if(i)return inTg(i);
 if(ses)return Promise.all([canRead(1),pull(),yubor()]).then(function(){emit('ses')});return Promise.resolve()}
function inTg(i){document.documentElement.classList.add('in-tg');var s=document.createElement('script');s.src='https://telegram.org/js/telegram-web-app.js';s.onload=function(){try{var W=window.Telegram.WebApp;W.ready();W.expand();if(W.disableVerticalSwipes)W.disableVerticalSwipes()}catch(e){}};document.head.appendChild(s);
 var id='';try{id=String(JSON.parse(new URLSearchParams(i).get('user')).id)}catch(e){}
 if(!id)return Promise.resolve();
 if(ses&&ses.user&&ls('kutubxona-tg','')===id+':'+uid())return Promise.all([canRead(1),pull(),yubor()]).then(function(){emit('ses')});
 return raw('/functions/v1/tg-bot',{body:{action:'tg_login',init:i},soft:1}).then(function(j){if(j&&j.code==='WD_BLOCKED'){out(1);throw err('blocked')}if(j&&j.token_hash)return tg.end(j.token_hash).then(function(){lsSet('kutubxona-tg',id+':'+uid())})})}

/* ---- asarlar ---- */
var SEL='id,title,author,year,orig_lang,edition,level,words,sort,updated_at,cover->>img,cover->>bg,cover->>accent,t:meta->>title_uz,b:meta->>blurb_uz,q:meta->>why_uz,x:meta->>author_uz,n:toc->-1->idx';
function works(){return raw('/rest/v1/wd_lit_works?published=eq.true&order=sort&select='+encodeURIComponent(SEL))}
var WC={};
function work(id,ver){var c=WC[id]||ls(LSW+'-'+id,null);if(c&&c.meta&&(!ver||c.updated_at===ver)){WC[id]=c;return Promise.resolve(c)}
 return raw('/rest/v1/wd_lit_works?id=eq.'+encodeURIComponent(id)+'&published=eq.true&select=id,updated_at,meta,toc').then(function(r){if(!r||!r[0])throw err('yoq',404);WC[id]=r[0];lsSet(LSW+'-'+id,r[0]);return r[0]},function(e){if(c&&c.meta)return c;throw e})}
/* bob matni: bir marta olinadi, keyin telefon keshidan ochiladi */
var CC={};
function chapter(id,idx,ver){var k=id+'/'+idx+'@'+(ver||'');if(CC[k])return Promise.resolve(CC[k]);
 var u='https://kutubxona.kesh/'+encodeURIComponent(k),st=window.caches?caches.open(CN).catch(function(){return null}):Promise.resolve(null);
 return st.then(function(c){return (c?c.match(u).then(function(r){return r&&r.json()}).catch(function(){}):Promise.resolve()).then(function(j){if(j){return CC[k]=j}
  return api('/rest/v1/wd_lit_chapters?work_id=eq.'+encodeURIComponent(id)+'&idx=eq.'+idx+'&select=body').then(function(r){if(!r||!r[0])return null;var b=r[0].body;CC[k]=b;if(c)try{c.put(u,new Response(JSON.stringify(b),{headers:{'Content-Type':'application/json'}}))}catch(e){}return b})})})}
function canRead(f){if(!ses)return Promise.resolve(pro=false);if(pro!==null&&!f)return Promise.resolve(pro);return rpc('wd_lit_can_read').then(function(r){return pro=!!r},function(){return pro=!!pro})}
function isPro(){return !!pro}
function tr(id,idx,i){return fn('lit-tr',{work_id:id,idx:idx,i:i},{wait:45000}).then(function(j){if(j&&j.t)return j.t;throw err(j&&j.pro?'Tarjima Pro\'da ochiladi.':j&&j.limit?'Bugungi tarjima limiti tugadi, ertaga davom etadi.':'Tarjima hozircha olinmadi. Qayta bosib ko\'ring.')})}
/* lug'atda yo'q so'z: WordDrop'dagi tarjima xizmati, topilgani telefonda saqlanadi */
var LX=ls(LST,{});
function lex(w){var k=w.toLowerCase();if(LX[k])return Promise.resolve(LX[k]);return raw('/functions/v1/check-sentence',{body:{mode:'translate',term:w},soft:1,wait:25000}).then(function(j){var u=j&&typeof j.uz==='string'&&j.uz.trim();if(!u)throw err('yoq');LX[k]=u;var a=Object.keys(LX);if(a.length>600)a.slice(0,200).forEach(function(x){delete LX[x]});lsSet(LST,LX);return u})}

/* ---- progress: WordDrop bilan bir xil qator va shakl (cur,pos,done,quiz,quizN,t).
   Kutubxonaga xos qo'shimchalar alohida kalitlarda: k (bob holati), my (tokchaga olingan kun). ---- */
var P={},tm={},dirty={};
function prog(id){var p=P[id]||(P[id]={cur:0,pos:0,done:[],quiz:{},t:0});if(!Array.isArray(p.done))p.done=[];if(!p.k||typeof p.k!=='object')p.k={};return p}
function peek(id){return P[id]}
function all(){return P}
function ch(id,i){var p=prog(id),c=p.k[i]||(p.k[i]={});if(!Array.isArray(c.w))c.w=[];return c}
function keep(id,later){var p=prog(id);p.t=Date.now();lsSet(LSP,P);send(id,later?6000:1200)}
function shelf(id,d){var p=prog(id);p.my={d:d||'',t:Date.now()};if(p.t)p.t++;lsSet(LSP,P);send(id,600)}
function send(id,ms){if(!ses)return;dirty[id]=1;clearTimeout(tm[id]);tm[id]=setTimeout(function(){flush(id)},ms)}
function flush(id,k){if(!dirty[id]||!uid())return;delete dirty[id];clearTimeout(tm[id]);
 return api('/rest/v1/wd_lit_progress?on_conflict=user_id,work_id',{body:{user_id:uid(),work_id:id,data:P[id],updated_at:new Date().toISOString()},headers:{Prefer:'resolution=merge-duplicates,return=minimal'},need:1,keep:k}).catch(function(e){if(!e.status||e.status>=500)dirty[id]=1})}
function flushAll(){Object.keys(dirty).forEach(function(i){flush(i,1)})}
/* ikki tomonni birlashtirish: yangisi yutadi, ammo ochilgan gullar va tokcha yo'qolmaydi */
function merge(a,b){if(!a)return b;if(!b)return a;var n=(b.t||0)>(a.t||0)?b:a,o=n===a?b:a,r={},k;for(k in o)r[k]=o[k];for(k in n)r[k]=n[k];
 r.done=(a.done||[]).concat(b.done||[]).filter(function(x,i,l){return l.indexOf(x)===i});
 var x=a.my,y=b.my;r.my=!x?y:!y?x:(y.t>x.t?y:x);if(!r.my)delete r.my;
 var A=a.k||{},B=b.k||{},N=n.k||{};r.k={};Object.keys(A).concat(Object.keys(B)).forEach(function(i){if(r.k[i])return;var p=A[i]||{},q=B[i]||{},c={},z=N[i]||p||q,j;for(j in p)c[j]=p[j];for(j in q)c[j]=q[j];for(j in z)c[j]=z[j];c.w=(p.w||[]).concat(q.w||[]).filter(function(x,i,l){return l.indexOf(x)===i});var sx={};c.x=(p.x||[]).concat(q.x||[]).filter(function(e){var k=e&&e[0];if(!k||sx[k])return false;return sx[k]=1});if(!c.x.length)delete c.x;c.q=Math.max(p.q|0,q.q|0);if(p.d||q.d)c.d=1;if(p.o||q.o){c.o=1;c.b=Math.max(p.b|0,q.b|0)}if(p.h||q.h)c.h=1;if(c.o||c.h)delete c.f;else if(p.f||q.f)c.f=ulush(p.f||'',q.f||'');r.k[i]=c});return r}
/* bobning o'qilgan ulushlari (har bo'lak 0..9): ikki qurilmaning kattasi olinadi */
function ulush(a,b){if(a.length!==b.length)return a.length>b.length?a:b;var o='',i;for(i=0;i<a.length;i++)o+=a.charAt(i)>b.charAt(i)?a.charAt(i):b.charAt(i);return o}
/* birlashgan holat eski obyektlarning ichiga yoziladi: ochiq turgan bob o'z holatini yo'qotmasin */
function ichiga(o,n){if(!o||o===n)return n;function k(a,b){var x;for(x in a)if(!(x in b))delete a[x];for(x in b)a[x]=b[x];return a}
 var i,A=o.k||{},B=n.k||{};for(i in B)if(A[i]&&A[i]!==B[i])B[i]=k(A[i],B[i]);return k(o,n)}
function pull(){if(!ses)return Promise.resolve();return api('/rest/v1/wd_lit_progress?select=work_id,data',{need:1}).then(function(l){var seen={};(l||[]).forEach(function(r){var s=JSON.stringify(r.data),m=ichiga(P[r.work_id],merge(P[r.work_id],r.data));P[r.work_id]=m;seen[r.work_id]=1;if(JSON.stringify(m)!==s&&JSON.stringify(m).length>s.length)send(r.work_id,3000)});
 Object.keys(P).forEach(function(i){if(!seen[i]&&(P[i].t||P[i].my&&P[i].my.d))send(i,3000)});lsSet(LSP,P);emit('prog')}).catch(function(){})}
function done(id,i){var p=prog(id);if(p.done.indexOf(i)<0)p.done.push(i);keep(id)}

/* ---- o'qish hisobi. Sahifa bobda necha soniya o'qilganini aytadi, ballni esa server yozadi: u o'z soati bilan o'tgan haqiqiy vaqtni solishtiradi.
   BQ = {i: odam, t: serverdagi jami ball, q: {'asar/bob': [soniya, tugadimi]}}. Yuborilmagani telefonda turadi, internet qaytganda ketadi ---- */
var LSB='kutubxona-ball',BQ=null,BH={},bT=0,bP=null,bQ=0,bY='';
function bq(){var i=uid()||'',o=BQ||ls(LSB,null)||{};if(!o.q||typeof o.q!=='object')o={i:i,q:{}};if(o.i!==i){o={i:i,q:o.i?{}:o.q};BH={}}return BQ=o}
function ball(){var b=bq();return typeof b.t==='number'?b.t:null}
function oqi(id,i,s,e,k){var b=bq(),x=id+'/'+i,o=b.q[x];b.q[x]=[Math.max(o?o[0]:0,Math.round(s)),e||o&&o[1]?1:0];lsSet(LSB,b);return yubor(k)}
/* bobning holati: ha, bor (yozilgan), vaqt, kun (kutadi), net, yoq, mehmon, yub (ketmoqda) yoki '' (hali tugamagan) */
function hol(id,i){var x=id+'/'+i,c=((P[id]||{}).k||{})[i]||{};if(c.h)return BH[x]==='ha'?'ha':'bor';if(!c.o)return'';if(!uid())return'mehmon';return bY||BH[x]||'yub'}
function yubor(k){var b=bq(),i=b.i,l;if(!i)return Promise.resolve();if(bP){bQ=1;return bP}l=Object.keys(b.q);if(l.length>20)l=l.slice(0,19).concat(l.slice(-1));clearTimeout(bT);
 var S=l.map(function(x){var j=x.lastIndexOf('/');return{w:x.slice(0,j),i:+x.slice(j+1),s:b.q[x][0],e:!!b.q[x][1]}}),t=0;
 bP=rpc('wd_lit_read',{p:S},k===2).then(function(r){bP=null;if(uid()!==i||!r||typeof r.men!=='number')return;b=bq();bY='';var ha=[],o=b.t;b.t=r.men;
  (r.r||[]).forEach(function(y){var x=y.w+'/'+y.i,q=b.q[x],s=S[l.indexOf(x)],c;BH[x]=y.h;
   if(y.h==='ha'||y.h==='bor'){c=ch(y.w,y.i);c.h=1;delete c.f;if(y.h==='ha'){c.o=1;c.b=y.p;ha.push(y)}lsSet(LSP,P);send(y.w,3000);delete b.q[x]}
   else if(y.h==='pro'||q&&!q[1]&&s&&q[0]===s.s)delete b.q[x];
   else if(q&&q[1])t=Math.max(t,y.h==='kun'?18e5:45e3)});
  /* server tanimagan bob (olib tashlangan asar) navbatda qolmaydi */
  l.forEach(function(x){if(b.q[x]&&!BH[x])delete b.q[x]});lsSet(LSB,b);if(t)bT=setTimeout(yubor,t);if(ha.length||o!==b.t||S.length)emit('ball',{ha:ha,yangi:o!==b.t});if(bQ){bQ=0;yubor()}},
 function(e){bP=null;bQ=0;if(uid()!==i)return;bY=e.status===404?'yoq':'net';if(bY==='net'&&S.length)bT=setTimeout(yubor,6e4);if(S.length)emit('ball',{ha:[]})});return bP}
document.addEventListener('visibilitychange',function(){if(document.hidden)flushAll()});window.addEventListener('pagehide',flushAll);
window.addEventListener('online',function(){yubor();Object.keys(dirty).forEach(function(i){flush(i)})});
return{on:on,boot:boot,rpc:rpc,fn:fn,bepul:bepul,bepulQ:bepulQ,tolagan:function(){return tol},yopiq:yopiq,tamir:tamir,user:user,name:name,jins:jins,men:men,tanish:tanish,face:face,own:own,rasm:rasm,liga:liga,sov:sov,sovrin:sovrin,sovAdmin:sovAdmin,sovOt:sovOt,sovFn:sovFn,sovga:sovga,tgUla:tgUla,saqla:saqla,out:out,msg:msg,tg:tg,pass:pass,google:google,reset:reset,works:works,work:work,chapter:chapter,canRead:canRead,isPro:isPro,tr:tr,lex:lex,prog:prog,peek:peek,all:all,ch:ch,keep:keep,shelf:shelf,done:done,ball:ball,oqi:oqi,hol:hol,yubor:yubor,ls:ls,lsSet:lsSet,merge:merge}})();
