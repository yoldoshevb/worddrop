/* Faqat sinov nusxasida: korik?k=kitob-id/bob/nechta[/tun][&z=0.6]. Yakuniy sahnalar ilovaning o'zida ochilib, katakchalarga nusxalanadi va o'ynaydi. Matn yuklanmaydi, progress saqlanmaydi. */
(function(){var N=/*SONLAR*/{},X=window.__X,K=X.K,a=(new URLSearchParams(location.search).get('k')||'').split('/'),id=a[0],i0=+a[1]||0,n=+a[2]||10,B=X.by()[id],er=[],css=[],cur=[],o=document.createElement('div');
window.addEventListener('error',function(e){er.push(e.message)});
o.id='kor';o.setAttribute('aria-hidden','true');var z=+(new URLSearchParams(location.search).get('z'))||1;o.innerHTML='<style>#kor{position:fixed;inset:0;z-index:99999;background:#888;overflow:auto;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start}#kor .rd{position:relative;width:360px;height:440px;min-height:0;overflow:hidden;margin:0;padding:0}#kor .gt{max-width:none;margin:0;padding:0}#kor>p{position:fixed;right:4px;bottom:2px;margin:0;background:#fff;font:12px sans-serif;z-index:9}</style><style>#kor .kc{zoom:'+z+'}</style><p></p>';document.body.insertBefore(o,document.body.firstChild);/* defs nusxasi yashirin .thm dagidan oldin topilsin */
function de(s){o.querySelector('p').textContent=s+', css '+css.length+(er.length?' XATO: '+er.join(' | '):'')}
if(!B)return de('kitob yo\'q');
K.work=function(){var t=[];for(var j=0;j<B.n;j++)t.push({idx:j,free:true,title:'C',title_uz:'B',words:300});return Promise.resolve({id:id,toc:t,meta:{},updated_at:'x'})};
K.chapter=function(){return Promise.resolve({paras:[{en:cur.join(' ')+'.'}],gloss:cur.map(function(t){return{t:t,uz:t,def:t}}),quiz:[]})};K.keep=function(){};K.done=function(){};
X.st.o={f:1,pp:a[3]==='tun'?'tun':'oq'};X.st.wr={};X.st.wr[id]=1;
function bir(j){if(j>=n||i0+j>=B.n)return de('tayyor '+j);var i=i0+j,m=(N[id]||[])[i]||10,C=K.ch(id,i),old=document.querySelector('#m .gt,.rd:not(.kc) .gt'),t=0;cur=[];for(var q=0;q<m;q++)cur.push('word'+String.fromCharCode(97+q)+'x');C.w=cur.map(function(_,q){return q});C.d=1;C.q=0;location.hash='#o-'+id+'/'+i;
 (function kut(){var g=document.querySelector('.rd:not(.kc) .gt');if(!g||g===old||!g.firstChild||g.hidden){if(++t>200){er.push(i+' ochilmadi');de('');return bir(j+1)}return setTimeout(kut,30)}
  var s=document.querySelector('.rd:not(.kc) .thm').innerHTML,c=document.createElement('div');if(css.indexOf(s)<0){css.push(s);var e=document.createElement('div');e.innerHTML=s;o.appendChild(e)}
  c.className='rd kc';c.innerHTML='<section class="'+g.className+'">'+g.querySelector('.gs').outerHTML.replace(/ id="([\w-]+)"/g,' id="$1_k'+i+'"').replace(/url\((&quot;)?#([\w-]+)/g,function(x,k,d){return g.querySelector('.gs #'+d)?'url('+(k||'')+'#'+d+'_k'+i:x}).replace(/href="#([\w-]+)"/g,function(x,d){return g.querySelector('.gs #'+d)?'href="#'+d+'_k'+i+'"':x})+'</section>';
  o.appendChild(c);de('ochildi '+(j+1));setTimeout(function(){bir(j+1)},10)})()}
setTimeout(function(){bir(0)},+(new URLSearchParams(location.search).get("d"))||2500)})();
