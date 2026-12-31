#!/usr/bin/env python3
"""fronted/xat-namuna.html: xat varag'i va bepul Pro yozuvlarini bazasiz ko'rish uchun sinov sahifasi.

app.html dan yig'iladi. Baza, bot, hisoblagichlar va service worker o'chirilgan, odam va xatlar o'ylab topilgan.
Faqat sinov nusxasi uchun: main ga qo'shilmaydi.
  xat-namuna.html?maktub=1|2  1: yangi xat keldi, 2: suhbat bo'lgan
  &ulangan=1  Telegram ulangan    &bepul=0  aksiya tugagan    &tun=1  qorong'i    &xato=1  yuborilmaydi
"""
import re, pathlib
F = pathlib.Path(__file__).resolve().parents[2] / 'fronted'
s = (F / 'app.html').read_text(encoding='utf-8')

def bitta(naqsh, yangi, matn, n=1):
    r, k = re.subn(naqsh, lambda m: yangi, matn, flags=re.S)
    if k != n: raise SystemExit(f'{k} ta topildi, {n} ta kerak: {naqsh[:60]}')
    return r

QULF = r'''<script>
/* SINOV NUSXASI: tashqariga hech narsa ketmaydi */
(function(){
var q=new URLSearchParams(location.search),B='2027-01-14T23:59:59+05:00';window.__namuna=q;
var yopiq=/supabase\.(co|in)|\/gk7x\/|googletagmanager|google-analytics|cloudflareinsights/;
var J=function(o,c){return Promise.resolve(new Response(JSON.stringify(o),{status:c||200,headers:{'Content-Type':'application/json'}}))};
var f=window.fetch.bind(window);
window.fetch=function(u,o){var m=String(u&&u.url||u);if(!yopiq.test(m))return f(u,o);var a='';try{a=JSON.parse(o.body).action}catch(e){}
 if(a==='pro_status'){var b=q.get('bepul')!=='0';return J({ok:true,pro:b,free:b,until:b?B:null,plan:null,sub_active:false,plans:[{id:'m1',label:'1 oy',stars:149,days:30,sub:true},{id:'m3',label:'3 oy',stars:399,days:90},{id:'y1',label:'1 yil',stars:1290,days:365}]})}
 return J({error:'Sinov nusxasida bu tugma ishlamaydi'},400)};
var X=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){if(yopiq.test(String(u)))arguments[1]='/favicon.svg';return X.apply(this,arguments)};
navigator.sendBeacon=function(){return true};
var W=window.WebSocket;window.WebSocket=function(u,p){if(yopiq.test(String(u)))throw new Error('namuna');return p?new W(u,p):new W(u)};
try{Object.defineProperty(navigator,'serviceWorker',{value:{register:function(){return Promise.reject(new Error('namuna'))},addEventListener:function(){},ready:new Promise(function(){}),getRegistrations:function(){return Promise.resolve([])}}})}catch(e){}
try{localStorage.clear();sessionStorage.clear();localStorage.setItem('worddrop_state_v1',JSON.stringify({darkMode:q.get('tun')==='1',sound:false}));localStorage.setItem('wd_pt_offered','1')}catch(e){}
})();
</script>'''

BAZA = r'''<script>
/* SINOV NUSXASI: soxta baza. Odam ham, xatlar ham o'ylab topilgan */
(function(){
var q=window.__namuna,U={id:'00000001-0000-4000-8000-000000000000',email:'dilnoza@misol.uz',is_anonymous:false,created_at:new Date(Date.now()-72e5).toISOString(),user_metadata:{full_name:'Dilnoza',name:'Dilnoza'},app_metadata:{provider:'google',providers:['google']},identities:[]};
var S={access_token:'namuna',user:U},vaqt=function(d){return new Date(Date.now()-d*6e4).toISOString()},m=q.get('maktub')||'1';
var M='Assalomu alaykum, Dilnoza! Men Bexruz, WordDrop va Bookshelf\'ni yasayapman. Ro\'yxatdan o\'tganingiz uchun rahmat.'+(q.get('bepul')!=='0'?' 14-yanvar oxirigacha Pro siz uchun bepul.':'')+'\n\nTelegram username\'ingizni shu yerga yozib yubora olasizmi? Savol va takliflaringizga shaxsan o\'zim javob beraman.\n\nKeyin ham Pro bilan davom etmoqchi bo\'lsangiz, uni shu xat ostidan to\'g\'ridan-to\'g\'ri hisobingizga olishingiz mumkin.';
var D={unread:m==='1'?1:0,linked:q.get('ulangan')==='1',admin:false,'new':0,list:m==='0'?[]:[{me:false,body:M,at:vaqt(60)}].concat(m==='2'?[{me:true,body:'@dilnoza_misol',at:vaqt(40)},{me:false,body:'Rahmat! Hozir yozaman.',at:vaqt(20)}]:[])};
var ok=function(d){return{data:d===undefined?null:d,error:null}};
/* zanjirli so'rov: har qanday jadval bo'sh javob beradi */
function zanjir(){var bir=false,p=new Proxy(function(){},{get:function(_,k){if(k==='then')return function(a,b){return Promise.resolve(Object.assign(ok(bir?null:[]),{count:0})).then(a,b)};if(k==='catch'||k==='finally')return function(){return p};if(k==='single'||k==='maybeSingle')bir=true;return function(){return p}}});return p}
var kanal={on:function(){return kanal},subscribe:function(){return kanal},unsubscribe:function(){},send:function(){},track:function(){}};
window.__sb={
 auth:{getSession:function(){return Promise.resolve({data:{session:S},error:null})},getUser:function(){return Promise.resolve({data:{user:U},error:null})},onAuthStateChange:function(){return{data:{subscription:{unsubscribe:function(){}}}}},refreshSession:function(){return Promise.resolve({data:{session:S},error:null})},signOut:function(){return Promise.resolve({error:null})}},
 from:zanjir,channel:function(){return kanal},removeChannel:function(){},storage:{from:function(){return{getPublicUrl:function(){return{data:{publicUrl:''}}}}}},functions:{invoke:function(){return Promise.resolve(ok(null))}},
 rpc:function(n,a){var r=ok(null);
  if(n==='wd_xat_mine')r=ok(JSON.parse(JSON.stringify(D)));
  else if(n==='wd_xat_reply'){if(q.get('xato'))r={data:null,error:{message:'namuna'}};else{D.list.push({me:true,body:a.p_body,at:new Date().toISOString()});D.unread=0;r=ok(JSON.parse(JSON.stringify(D)))}}
  else if(n==='wd_needs_onboarding')r=ok(false);
  var p=new Promise(function(f){setTimeout(function(){f(r)},250)});p.single=p.maybeSingle=function(){return p};return p}
};
window.__sbUser=U;window.__sbError='';window.__sbStatus='ulandi';window.__sbReady=Promise.resolve('ok');
addEventListener('load',function(){if(window.__wdRefreshStatus)window.__wdRefreshStatus()});
if(q.get('holat'))setInterval(function(){var e=document.elementFromPoint(innerWidth/2,innerHeight/2),y=[];for(;e&&e!==document.body;e=e.parentElement)y.push(e.tagName+(e.id?'#'+e.id:'')+(e.className&&e.className.baseVal===undefined?'.'+e.className:''));document.title='hidden='+document.hidden+' show='+[].map.call(document.querySelectorAll('.modal-layer.show'),function(l){return l.id}).join()+' ust='+y.join(' < ')},1000);
})();
</script>'''

s = bitta(r'<script src="/domain\.v1\.js"></script>', '', s)
s = bitta(r'<script>\(function\(w,i,g\)\{w\[g\]=w\[g\]\|\|\[\];.*?</script>', '', s, len(re.findall(r'<script>\(function\(w,i,g\)\{w\[g\]=w\[g\]\|\|\[\];', s)))
s = bitta(r"<script>\(function\(w,d,s,l\)\{w\[l\]=w\[l\]\|\|\[\];.*?</script>", '', s, len(re.findall(r"<script>\(function\(w,d,s,l\)\{w\[l\]=w\[l\]\|\|\[\];", s)))
s = bitta(r'<script type="module">\s*/\* =+ SUPABASE ULANISHI.*?</script>', '', s)
s = bitta(r'<script type="module" src="https://static\.cloudflareinsights\.com[^>]*></script>', '', s)
s = bitta(r'<link rel="manifest"[^>]*>', '', s)
s = bitta(r'<link rel="canonical"[^>]*>', '<meta name="robots" content="noindex,nofollow">', s)
s = s.replace('<head>', '<head>' + QULF + BAZA, 1)
for yomon in ('createClient', 'signInAnonymously()', '/gk7x/\';', 'GTM-'):
    if yomon in s: raise SystemExit('qoldi: ' + yomon)
import hashlib
s = s.replace('src="xat.v1.js"', 'src="xat.v1.js?z=' + hashlib.md5((F / 'xat.v1.js').read_bytes()).hexdigest()[:8] + '"')
(F / 'xat-namuna.html').write_text(s, encoding='utf-8')
print('fronted/xat-namuna.html', len(s) // 1024, 'KB')
