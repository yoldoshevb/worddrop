/* Kitobxonlar fikri: kitob sahifasida, «Nega o'qishga arziydi»dan keyin. Bir kitobxon bir kitobga bitta fikr yozadi, keyin o'zgartiradi yoki o'chiradi.
   Kitobdan taxminan ikki sahifa o'qilganini server tekshiradi (wd_lit_fikr_yoz), bu yerda faqat tushuntiriladi.
   Fikr yonida ism va profil rasmi ko'rinadi, boshqa hech narsa */
var KF=(function(){
var LS='kutubxona-fikr',MAX=600,D={},id='',yoz=0,och=0,sil=0,xato='',band=0,kel='',OY='yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' ');
var RG=[['#E23B4E','#fff'],['#2F5FD0','#fff'],['#FFC94A','#2B1B3D'],['#2F8F86','#fff'],['#F07F96','#2B1B3D'],['#6F45C9','#fff'],['#F08A4B','#2B1B3D']];
var GP={oqi:'Kitobdan hali bir-ikki sahifa o\'qilmagan. Biroz o\'qib, qaytib keling. Yozganingiz shu yerda turadi.',havola:'Fikrda havola va @nomlar bo\'lmasin.',uzun:'Fikr juda uzun, biroz qisqartiring.',bosh:'Bir-ikki so\'z yozing.',limit:'Bugun 20 ta kitobga yozdingiz. Ertaga davom eting.'};
function $(q){return document.querySelector(q)}
function qora(t){var o=K.ls(LS,null)||{};if(t===undefined)return o[id]||'';if(t)o[id]=t;else delete o[id];K.lsSet(LS,o)}
function yuz(n,r){var c=RG[HB.hs(n)%7];return '<span class="kf-y" style="background:'+c[0]+';color:'+c[1]+'" data-h="'+esc(n.charAt(0).toUpperCase())+'">'+(r&&/^(data:image\/|https:)/.test(r)?'<img src="'+esc(r)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'<i>'+esc(n.charAt(0).toUpperCase())+'</i>')+'</span>'}
/* sana Toshkent vaqtida: bugun, kecha, keyin kun va oy */
function sana(s){var f=function(t){return new Date(t+18e6)},t=f(+new Date(s)),b=f(Date.now()),k=Math.floor(+b/864e5)-Math.floor(+t/864e5);return k<1?'bugun':k===1?'kecha':t.getUTCDate()+'-'+OY[t.getUTCMonth()]+(t.getUTCFullYear()!==b.getUTCFullYear()&&k>300?' '+t.getUTCFullYear():'')}
function amal(x){if(x.men)return sil?'<p class="kf-a">Fikringiz o\'chirilsinmi? <button class="link" data-kfx="2">Ha, o\'chirish</button><button class="link" data-kfx="0">Yo\'q</button></p>':'<p class="kf-a"><button class="link" data-kfy>O\'zgartirish</button><button class="link" data-kfx="1">O\'chirish</button></p>';
 return D[id].admin?'<p class="kf-a"><button class="link" data-kfa="'+x.id+'" data-on="'+(x.y?0:1)+'">'+(x.y?'Qayta ko\'rsatish':'Yashirish')+'</button></p>':''}
function qator(x){var n=(x.n||'Kitobxon').trim(),u=x.m.length>330||x.m.split('\n').length>7;
 return '<li'+(x.y?' class="kf-z"':'')+'>'+yuz(n,x.r)+'<div><p class="kf-n"><b>'+esc(n)+'</b> <span>'+(x.men?'siz, ':'')+sana(x.at)+'</span></p><p class="kf-m'+(u?' kf-u':'')+'">'+esc(x.m)+'</p>'+(u?'<button class="link kf-d" data-kfd>Davomini o\'qish</button>':'')+
 (x.y?'<p class="note">'+(x.men?'Kutubxona egasi bu fikrni yashirgan, uni faqat siz ko\'rasiz.':'Yashirilgan, kitobxonlar ko\'rmaydi.')+'</p>':'')+amal(x)+'</div></li>'}
function forma(){var n=K.name()||'Kitobxon',t=qora(),d=D[id];if(!t&&d.men)t=d.men.m;
 return '<form class="kf-f" data-kff>'+yuz(n,K.face())+'<div><textarea id="kft" rows="3" maxlength="'+MAX+'" aria-label="Kitob haqidagi fikringiz" aria-describedby="kfi" placeholder="Nimasi yoqdi, nimasi yoqmadi?">'+esc(t)+'</textarea><p class="note" id="kfi">'+izoh(t)+'</p>'+(xato?'<p class="er1" role="alert">'+xato+'</p>':'')+
 '<p class="kf-t"><button class="btn"'+(band?' disabled':'')+'>'+(band?'Saqlanyapti…':d.men?'Saqlash':'Fikrni qoldirish')+'</button><button type="button" class="link" data-kfq>Bekor qilish</button></p></div></form>'}
function izoh(t){var q=MAX-t.length;return q<=80?'Yana '+q+' ta belgi sig\'adi.':'Yonida ismingiz va rasmingiz ko\'rinadi. Oxirini aytib qo\'ymang.'}
function ich(){var d=D[id],h='<h2>Kitobxonlar fikri</h2>',l,q;if(!d||d.x)return h+'<p class="note">'+(d?'Fikrlar ochilmadi. <button class="link" data-kfr>Qayta ochish</button>':'Fikrlar ochilmoqda.')+'</p>';
 l=(d.men&&!yoz?[d.men]:[]).concat(d.list);q=d.jami-d.list.length;
 if(yoz)h+=forma();
 else if(!d.men)h+=(l.length?'':'<p>Bu kitob haqida hali hech kim yozmagan.</p>')+(!K.user()||d.mumkin?'<button class="btn two kf-b" data-kfy>'+(l.length?'Fikr yozish':'Birinchi bo\'lib yozish')+'</button>':'<p class="note">Kitobdan bir-ikki sahifa o\'qiganingizdan keyin siz ham shu yerda yozasiz.</p>');
 return h+(l.length?'<ul class="kf-l">'+l.map(qator).join('')+'</ul>':'')+(q>0?'<button class="btn two" data-kfk>Yana '+q+' ta fikr</button>':'')}
function chiz(){var e=$('#kf');if(e&&cur==='k-'+id)e.innerHTML=ich()}
function html(i){if(id!==i)sil=0;id=i;yoz=0;xato='';return '<section class="kf" id="kf">'+ich()+'</section>'}
function ol(){var i=id,u=K.user();return K.rpc('wd_lit_fikr_list',{p_work:i,p_dan:null,p_n:3}).then(function(r){if(!r||!Array.isArray(r.list))throw 0;r.t=Date.now();r.u=u?u.id:'';D[i]=r},function(){if(!D[i])D[i]={x:1}}).then(function(){if(id!==i)return;if(yoz)return;if(kel===i&&!D[i].x){kel='';if(D[i].mumkin&&!D[i].men){ochish();return}}chiz()})}
/* o'qish hisobi avval jo'natiladi: endigina o'qib chiqqan odamga yozish darhol ochilsin */
function go(i){var d=D[i],u=K.user();if(kel===i)requestAnimationFrame(function(){var e=$('#kf');if(e&&e.scrollIntoView)e.scrollIntoView({block:'start'})});
 if(d&&!d.x&&d.u===(u?u.id:'')&&Date.now()-d.t<6e4&&(d.mumkin||!u)&&kel!==i)return;if(d&&d.u!==(u?u.id:'')){delete D[i];chiz()}(u?K.yubor():Promise.resolve()).then(ol,ol)}
function osi(t){t.style.height='auto';if(t.scrollHeight)t.style.height=Math.min(340,t.scrollHeight+6)+'px'}
function ochish(){TV.p('qalam');yoz=1;sil=0;xato='';chiz();var t=$('#kft');if(t){osi(t);t.focus({preventScroll:kel!==''});t.setSelectionRange(t.value.length,t.value.length)}}
function yubor(){var i=id,t=($('#kft')||{value:''}).value.trim(),b=function(x){xato=x;chiz();var e=$('#kft');if(e){osi(e);e.focus()}};if(band)return;if(t.length<2){$('#kft').focus();return}
 qora(t);xato='';band=1;var k=$('.kf-f .btn');k.disabled=true;k.textContent='Saqlanyapti…';
 K.yubor().then(null,function(){}).then(function(){return K.rpc('wd_lit_fikr_yoz',{p_work:i,p_matn:t})}).then(function(r){band=0;var q=id;id=i;qora('');id=q;if(D[i])D[i].men=r;TV.p('muhr');if(id===i){yoz=0;chiz()}},
 function(e){band=0;if(id!==i)return;if(e&&e.status===401){kir();return}b(GP[e&&e.message]||'Saqlanmadi. Internetni tekshirib, yana bosing.')})}
function kir(){kel=id;aft='k-'+id;location.hash='#hisob'}
function bos(b){var v=function(k){return b.getAttribute(k)},d=D[id],i=id;
 if(v('data-kfy')!==null){if(K.user())ochish();else kir()}
 else if(v('data-kfq')!==null){qora('');yoz=0;xato='';chiz()}
 else if(v('data-kfd')!==null){b.previousElementSibling.classList.remove('kf-u');b.remove()}
 else if(v('data-kfr')!==null){delete D[id];chiz();ol()}
 else if(v('data-kfk')!==null){b.disabled=true;var l=d.list;K.rpc('wd_lit_fikr_list',{p_work:i,p_dan:l[l.length-1].id,p_n:10}).then(function(r){d.list=l.concat(r.list);d.jami=r.list.length?r.jami:d.list.length;if(id===i&&!yoz)chiz();else if(id===i)ulash(r.list)},function(){b.disabled=false;toast('Internet uzildi. Yana bosib ko\'ring.')})}
 else if(v('data-kfx')!==null){var x=+v('data-kfx');if(x<2){sil=x;chiz();return true}b.disabled=true;K.rpc('wd_lit_fikr_ochir',{p_work:i}).then(function(){sil=0;d.men=null;d.mumkin=true;if(id===i)chiz()},function(){b.disabled=false;toast('O\'chirilmadi. Yana bosib ko\'ring.')})}
 else if(v('data-kfa')!==null){var on=v('data-on')==='1',w=d.list.filter(function(y){return y.id===+v('data-kfa')})[0];b.disabled=true;K.rpc('wd_lit_fikr_yop',{p_id:w.id,p_on:on}).then(function(){w.y=on;if(id===i&&!yoz)chiz()},function(){b.disabled=false;toast('Bo\'lmadi. Yana bosib ko\'ring.')})}
 else return false;return true}
/* yozish ochiq turganda ro'yxat uzaysa, yozilayotgan matnga tegilmaydi */
function ulash(l){var u=$('.kf-l'),k=$('[data-kfk]'),q=D[id].jami-D[id].list.length;if(u)u.insertAdjacentHTML('beforeend',l.map(qator).join(''));if(k){if(q>0){k.disabled=false;k.textContent='Yana '+q+' ta fikr'}else k.remove()}}
m.addEventListener('submit',function(e){if(e.target.closest('[data-kff]')){e.preventDefault();yubor()}});
m.addEventListener('input',function(e){if(e.target.id==='kft'){qora(e.target.value.trim()?e.target.value:'');osi(e.target);$('#kfi').textContent=izoh(e.target.value)}});
/* Google rasmi ochilmasa, o'rniga ismning birinchi harfi */
m.addEventListener('error',function(e){var p=e.target.parentNode;if(e.target.tagName==='IMG'&&p&&p.className==='kf-y')p.innerHTML='<i>'+esc(p.getAttribute('data-h'))+'</i>'},true);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-kfo]');if(a)kel=a.getAttribute('data-kfo')});
return{html:html,go:go,bos:bos,ochiq:function(){return yoz&&cur==='k-'+id}}})();
