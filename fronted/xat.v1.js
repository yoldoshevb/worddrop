/* ==================================================================
   BEXRUZDAN XAT — ilova ichidagi shaxsiy xat (foydalanuvchi tomoni)
   ------------------------------------------------------------------
   Xat kelgan bo'lsa bosh ekranlarda o'zi ochiladi; dars, o'yin yoki
   boshqa oyna ustiga chiqmaydi. Shu yerda javob yoziladi, Telegram
   ulanadi yoki Pro olinadi. Kim nimani o'qishini baza hal qiladi
   (wd_xat_mine / wd_xat_read / wd_xat_reply). Admin sahifasi Bookshelf'da.
   ================================================================== */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MO=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
const vaqt=s=>{ const t=new Date(Date.parse(s)+18e6); return `${t.getUTCDate()}-${MO[t.getUTCMonth()]}, ${String(t.getUTCHours()).padStart(2,'0')}:${String(t.getUTCMinutes()).padStart(2,'0')}`; };
let D=null, ega='', at=0, yuk=false, matn='';

const css=document.createElement('style');
css.textContent=`.xat{padding-top:6px;max-height:calc(88vh - 70px);overflow-y:auto}
.xat h2:focus{outline:none}
.sheet:has(>.xat) .sh-close{margin-left:-24px}
.xat ol{list-style:none;display:flex;flex-direction:column;gap:10px;margin:10px 0 18px}
.xat li{max-width:88%;align-self:flex-start}
.xat li.men{align-self:flex-end}
.xat li p{padding:12px 15px;border-radius:18px 18px 18px 5px;background:var(--b1);color:var(--i9);font-size:15.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
.xat li span{white-space:nowrap}
.xat li.men p{border-radius:18px 18px 5px 18px;background:var(--b6);color:#fff}
.xat li small{display:block;margin:4px 6px 0;font-size:12.5px;color:var(--i5)}
.xat li.men small{text-align:right}
.xat label{display:block;font-size:14px;font-weight:600;color:var(--i7)}
.xat textarea{display:block;width:100%;margin:7px 0 10px;min-height:52px;padding:14px 15px;border:1.5px solid var(--line);border-radius:14px;background:var(--sur);color:var(--i9);font:400 16px/1.4 var(--font);resize:none}
.xat textarea:focus{outline:none;border-color:var(--b6)}
.xat .rv-go{justify-content:center;margin:0}.xat .rv-go span{flex:none}.xat .rv-go:disabled{opacity:.6}
.xat-e{margin:0 0 10px;font-size:14px;color:var(--bad)}.xat-e:empty{display:none}
.xat-b{display:flex;gap:10px;margin-top:10px}.xat-b button{flex:1;min-height:50px;border:1.5px solid var(--line);border-radius:14px;background:none;color:var(--i9);font:700 15px var(--font);cursor:pointer}
.xat-b button:disabled{opacity:.6}
body.dark .xat li p{background:#1E2A47}body.dark .xat li.men p{background:var(--b6)}`;
document.head.appendChild(css);

const uid=()=>window.__wdIsSignedIn&&window.__wdIsSignedIn()&&window.__sbUser?window.__sbUser.id:'';
async function rpc(n,a){ const {data,error}=await window.__sb.rpc(n,a); if(error) throw error; return data; }

/* Kirganda va ilovaga qaytganda so'raladi */
async function qara(f){
  const i=uid(); if(!i||!window.__sb){ D=null; ega=''; return; }
  if(ega!==i){ ega=i; D=null; at=0; }
  if(yuk||(!f&&Date.now()-at<6e4)) return;
  yuk=true; at=Date.now();
  try{ const r=await rpc('wd_xat_mine'); if(uid()===i&&r&&Array.isArray(r.list)) D=r; }catch(e){} yuk=false;
}
/* Faqat ustida hech narsa turmagan bosh ekranda ochiladi */
function bosh(){ if(document.hidden||document.querySelector('.modal-layer.show')) return false; const e=document.elementFromPoint(innerWidth/2,innerHeight/2); return !!(e&&e.closest('#screens')); }
function yur(){ if(D&&D.unread&&bosh()) och(); }

const xatlar=()=>D.list.map(x=>`<li class="${x.me?'men':''}"><p>${esc(x.body).replace(/\d+-[a-z]+/g,'<span>$&</span>')}</p><small>${vaqt(x.at)}${x.me?', yuborildi':''}</small></li>`).join('');
function och(){
  if(!D||!D.list.length||typeof openSheet!=='function') return;
  const l=openSheet(`<div class="xat"><h2 tabindex="-1">Bexruzdan xat</h2><ol>${xatlar()}</ol>
    <form><label>Javobingiz<textarea rows="1" maxlength="1000" placeholder="Masalan: @username" autocapitalize="off">${esc(matn)}</textarea></label>
    <p class="xat-e" role="alert"></p><button class="rv-go"><span>Javob yuborish</span></button></form>
    <div class="xat-b">${D.linked?'':'<button type="button" data-tg>Telegram\'ni ulash</button>'}<button type="button" data-open-pro>Pro olish</button></div></div>`);
  const b=l.querySelector('.xat'), t=b.querySelector('textarea'), er=b.querySelector('.xat-e'), go=b.querySelector('.rv-go');
  l.querySelector('.sheet').setAttribute('role','dialog'); l.querySelector('.sheet').setAttribute('aria-label','Bexruzdan xat');
  b.querySelector('h2').focus({preventScroll:true}); if(D.list.length>1) b.querySelector('li:last-child').scrollIntoView({block:'nearest'});
  t.oninput=()=>{ matn=t.value; t.style.height='auto'; t.style.height=Math.min(200,t.scrollHeight+4)+'px'; };
  b.querySelector('form').onsubmit=async e=>{ e.preventDefault(); const m=t.value.trim(); if(!m||go.disabled) return;
    go.disabled=true; er.textContent='';
    try{ D=await rpc('wd_xat_reply',{p_body:m}); matn=''; t.value=''; t.style.height=''; b.querySelector('ol').innerHTML=xatlar(); b.querySelector('li:last-child').scrollIntoView({block:'nearest'}); }
    catch(x){ const k=String(x&&x.message||''); er.textContent=k==='limit'?"Bugun ko'p yozdingiz, ertaga davom eting.":k==='length'?'Matn juda uzun.':k==='login'?'Hisobingizga qaytadan kiring.':'Yuborilmadi. Internetni tekshirib, yana bosing.'; }
    go.disabled=false; };
  // Pro oynasini [data-open-pro] ochadi (Pro qismi), bu varaq yopiladi
  b.querySelector('[data-open-pro]').addEventListener('click',()=>closeSheet());
  const g=b.querySelector('[data-tg]'); if(g) g.onclick=async()=>{ g.disabled=true; const w=window.__wdInTelegram?null:window.open('','_blank'); if(w) w.opener=null;
    const c=await window.__wdTgApi('link_code'); g.disabled=false;
    if(c.__error||!/^https:\/\/t\.me\//.test(c.url||'')){ if(w) w.close(); showToast(c.msg||"Telegram ochilmadi, yana bosib ko'ring",IC.info); return; }
    const W=window.Telegram&&window.Telegram.WebApp; if(w) w.location.href=c.url; else if(window.__wdInTelegram&&W&&W.openTelegramLink) W.openTelegramLink(c.url); else location.href=c.url; at=0; };
  if(D.unread){ D.unread=0; rpc('wd_xat_read').catch(()=>{}); }
}
/* Profildagi qator: xat kelgan odamgagina ko'rinadi */
window.__wdXatBlock=()=>D&&D.list.length?`<div class="card settings-block"><div class="srow" id="rXat"><div class="icw"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/></svg></div><div class="slabel">Bexruzdan xat</div><div class="sval"></div><div class="schev">${IC.chevR}</div></div></div>`:'';
document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#rXat')) och(); });
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) qara(); });
(async()=>{ try{ await window.__sbReady; }catch(e){} setTimeout(()=>{ qara(true); setInterval(()=>{ if(!D&&uid()&&!document.hidden) qara(); yur(); },3000); },4000); })(); // yangi odamga daraja testi (3,5 s) avval taklif qilinadi
window.__wdXat={qara,och};
})();
