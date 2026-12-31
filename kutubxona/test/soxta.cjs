/* Brauzersiz sinov uchun soxta muhit: jsdom + repodagi asarlardan yig'ilgan soxta baza.
   JSDOM=/yo'l/jsdom node test/sinov.cjs [dist] */
const fs=require('fs'),path=require('path');const {JSDOM,VirtualConsole}=require(process.env.JSDOM||'jsdom');
const root=path.join(__dirname,'..'),lit=path.join(root,'../content/adabiyot');
const W={};const work=id=>{if(!W[id]){const f=path.join(lit,id+'.json');if(!fs.existsSync(f))return null;W[id]=JSON.parse(fs.readFileSync(f,'utf8'))}return W[id]};
exports.work=work;
exports.toc=w=>w.chapters.map((c,i)=>({idx:i,free:i<(w.free_chapters||1),part:c.part==null?null:c.part,title:c.title,title_uz:c.title_uz,words:c.paras.reduce((a,p)=>a+p.en.split(/\s+/).length,0)}));
/* wd_lit_read ning soxtasi: qoidasi 20261231010000_lit_halol.sql bilan bir xil. Soat qo'lda yuriladi (S.t, soniya). Bazadagi asl nusxasi alohida sinaladi: backend/supabase/tests */
exports.server=()=>({t:0,at:null,bal:{},sec:{},chegara:60000,log:[]});
const hisobla=(S,p,pro)=>{let qol=0;const out=[];S.log.push(p);if(p.length){qol=S.at===null?0:Math.min(2700,S.t-S.at)}
 for(const x of p){const k=work(x.w),c=k&&exports.toc(k)[x.i];if(!c)continue;const K=x.w+'/'+x.i,need=c.words*60/340,b=Math.max(1,Math.round(c.words/100));let h,sc=0;
  if(S.bal[K])h='bor';else if(!c.free&&!pro)h='pro';else{sc=S.sec[K]||0;const s=Math.min(Math.max(0,x.s-sc),qol,Math.max(0,need-sc));qol-=s;S.sec[K]=sc+=s;const kun=Object.values(S.bal).reduce((a,q)=>a+q.w,0);
   if(!x.e)h='oqi';else if(sc<need*.85)h='vaqt';else if(kun>0&&kun+c.words>S.chegara)h='kun';else{S.bal[K]={b,w:c.words};h='ha'}}out.push({w:x.w,i:x.i,h,p:b,s:sc})}if(p.length)S.at=S.t-Math.min(120,qol);
 return{r:out,men:Object.values(S.bal).reduce((a,q)=>a+q.b,0)}};
exports.start=(dist,hash,o={})=>{const er=[],net=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))er.push(e.stack||e.message)});vc.on('error',e=>er.push(String(e)));
 const html=fs.readFileSync(path.join(dist,'index.html'),'utf8').replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g,(m,s)=>/^http|\/\//.test(s)?'':'<script>'+fs.readFileSync(path.join(dist,s),'utf8').replace(/<\/script/g,'<\\/script')+'</script>');
 const Y={v:0};const res=(b,s=200)=>Promise.resolve({ok:s<400,status:s,headers:{get:()=>'application/json'},json:()=>Promise.resolve(b),text:()=>Promise.resolve(b===undefined?'':JSON.stringify(b))});
 const D=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://k.test/'+(hash||''),virtualConsole:vc,beforeParse(w){
  w.matchMedia=q=>({matches:!!(o.media&&o.media(q)),addEventListener(){},addListener(){}});w.scrollTo=(x,y)=>{if(typeof x==='object')y=x.top;Y.v=Math.max(0,y|0);w.dispatchEvent(new w.Event('scroll'))};w.scrollBy=(x,y)=>w.scrollTo(0,Y.v+(typeof x==='object'?x.top||0:y));Object.defineProperty(w,'pageYOffset',{get:()=>Y.v});
  w.Element.prototype.scrollBy=w.Element.prototype.scrollTo=w.Element.prototype.scrollIntoView=()=>{};
  w.Element.prototype.getBoundingClientRect=function(){const c=this.classList;let t=0,h=20;const ps=w.document.querySelectorAll('.pa').length;if(c.contains('pa')){t=260+(+this.dataset.p)*200-Y.v;h=180}else if(c.contains('tx')){t=0-Y.v;h=260+ps*200}else if(c.contains('gs')){t=260+ps*200-Y.v;h=440}return{top:t,bottom:t+h,height:h,left:0,right:360,width:360}};
  if(o.anim)w.Element.prototype.animate=function(){const a={};setTimeout(()=>a.onfinish&&a.onfinish(),5);return a};
  w.fetch=(u,x={})=>{u=String(u);net.push([x.method||(x.body?'POST':'GET'),u,x.body]);if(o.offline||o.srv&&o.srv.uzuq)return Promise.reject(new w.TypeError('Failed to fetch'));let m;
   if((m=/wd_lit_works\?id=eq\.([^&]+)/.exec(u))){const k=work(m[1]);return res(k?[{id:k.id,updated_at:'2026-12-29',meta:k.meta,toc:exports.toc(k)}]:[])}
   if((m=/wd_lit_chapters\?work_id=eq\.([^&]+)&idx=eq\.(\d+)/.exec(u))){const k=work(m[1]),c=k.chapters[+m[2]],fr=+m[2]<(k.free_chapters||1);return res(c&&(fr||o.pro)?[{body:{paras:c.paras,gloss:c.gloss,quiz:c.quiz,note_uz:c.note_uz,recap_uz:c.recap_uz}}]:[])}
   /* haftalik sovrinlar: o.sov = {pub, admin, fn(body)} */
   if(o.sov&&/rpc\/wd_lit_prize_admin/.test(u))return o.sov.admin?res(o.sov.admin):res({code:'42501',message:'admin'},403);if(o.sov&&/rpc\/wd_lit_prize_skip/.test(u)){const b=JSON.parse(x.body);o.sov.admin.golib.forEach(g=>{if(g.id===b.p_id)g.h=b.p_on?'bekor':'kutmoqda'});return res(true)}
   if(/rpc\/wd_lit_prize$/.test(u))return o.sov?res(o.sov.pub):res({message:'topilmadi'},404);if(o.sov&&/functions\/v1\/lit-sovga/.test(u)){const r=o.sov.fn(JSON.parse(x.body));return r?res(r):Promise.reject(new w.TypeError('Failed to fetch'))}
   if(o.sov&&/functions\/v1\/tg-bot/.test(u)&&/link_code/.test(x.body))return res({code:'c',bot:'b',url:o.sov.url||'https://t.me/b?start=c'});
   if(/rpc\/wd_lit_read/.test(u)&&o.srv)return o.srv.yoq?res({message:'topilmadi'},404):res(hisobla(o.srv,JSON.parse(x.body).p,!!o.pro));if(/wd_lit_progress/.test(u)&&!x.body)return res([]);
   if(/rpc\/wd_lit_can_read/.test(u))return res(!!o.pro);if(/check-sentence/.test(u))return res({uz:'soxta tarjima'});if(/lit-tr/.test(u)){const b=JSON.parse(x.body),t={};(b.i||[]).forEach(i=>t[i]='Soxta tarjima '+i);return res({t})}
   if(o.rpc&&(m=/rpc\/(\w+)/.exec(u))&&o.rpc[m[1]]){const r=o.rpc[m[1]](JSON.parse(x.body||'{}'));return r&&r.xato?res({message:r.xato},r.kod||400):res(r)}if(/wd_lit_works/.test(u))return res([]);return res([])};if(o.kim)w.localStorage.setItem('kutubxona-auth',JSON.stringify({access_token:'t',refresh_token:'r',expires_at:4e9,user:{id:o.kim,created_at:'2026-06-14T08:00:00Z',user_metadata:{jins:'q'}}}));
  /* o'qish soati: brauzer va server soati birga suriladi */
  const p0=w.performance.now.bind(w.performance);Y.off=0;w.performance.now=()=>p0()+Y.off;if(o.pre)o.pre(w)}});
 const w=D.window,d=w.document;return{w,d,er,net,Y,X:w.__X,wait:(t=30)=>new Promise(r=>setTimeout(r,t)),q:s=>d.querySelector(s),qa:s=>[...d.querySelectorAll(s)],ck(s){const e=typeof s==='string'?d.querySelector(s):s;if(!e)throw new Error('yo\'q: '+s);e.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}))},yur(sek){for(let i=0;i<sek;i++){Y.off+=1000;if(o.srv)o.srv.t++;w.__X.RD.tik()}},go:async h=>{w.location.hash=h;await new Promise(r=>setTimeout(r,60))}}};
