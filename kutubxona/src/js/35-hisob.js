/* Hisob sahifasi: kitobxonning yozuv shkafi. Har bo'limda bitta haqiqiy ma'lumot turadi:
   tokchada ism yozilgan karta, qutida o'rganilgan so'zlar, pastda ochilgan kitoblar, g'aladonlarda Pro va WordDrop. */
var HB=(function(){
var I='#2B1B3D',OYL='yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' '),HAF='yakshanba dushanba seshanba chorshanba payshanba juma shanba'.split(' ');
function sv(c,w,h,s){return '<svg class="'+c+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function P(d,f,w,x){return '<path d="'+d+'" style="fill:'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function sh(d,o){return '<path d="'+d+'" fill="#1E0A28" stroke="none" opacity="'+(o||.2)+'"/>'}
function hi(d,o,w){return '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w||2)+'" opacity="'+(o||.5)+'"/>'}
function hs(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}

/* ---- ustidagi buyumlar ---- */
/* yog'och kubikli taqvim: bugungi kun */
function taqvim(){var d=new Date(),n=('0'+d.getDate()).slice(-2),o='';
 function kub(x,t,f){return P('M'+x+' 26L'+(x+7)+' 17H'+(x+42)+'L'+(x+35)+' 26Z','var(--hb-k2)',2.4)+P('M'+(x+35)+' 26L'+(x+42)+' 17V52L'+(x+35)+' 61Z','var(--hb-k3)',2.4)+P('M'+x+' 26H'+(x+35)+'V61H'+x+'Z','var(--card)',2.6)+hi('M'+(x+3.5)+' 57V29.500H'+(x+31),.9,2)+
  '<text x="'+(x+17.5)+'" y="54.500" text-anchor="middle" stroke="none" class="hb-rq" style="fill:'+f+'">'+t+'</text>'}
 o+='<ellipse cx="54" cy="104" rx="50" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>';
 /* orqa taxta va yon devorlar */
 o+=P('M9 88V22C9 13 15 9 23 9H88C96 9 102 13 102 22V88Z','var(--wood2)',2.8)+P('M15 86V24C15 18 19 15 25 15H86C92 15 96 18 96 24V86Z','var(--cab)',1.8);
 o+=kub(14,n.charAt(0),'var(--red)')+kub(54,n.charAt(1),'var(--red)');
 /* oy yozilgan uzun taxtacha */
 o+=P('M14 67L20 61.500H97L91 67Z','var(--hb-k2)',2)+P('M91 67L97 61.500V79L91 86Z','var(--hb-k3)',2)+P('M14 67H91V86H14Z','var(--card)',2.4)+'<text x="52.500" y="81.500" text-anchor="middle" stroke="none" class="hb-oy" fill="#2B1B3D">'+OYL[d.getMonth()]+'</text>';
 /* taglik */
 o+=P('M4 88H107V99C107 102 105 104 102 104H9C6 104 4 102 4 99Z','var(--wood)',2.8)+sh('M5.500 98H105.500V100C105.500 101.500 104 102.500 102 102.500H9C7 102.500 5.500 101.500 5.500 100Z')+hi('M9 92H70M77 92H84',.55,2);
 return sv('hb-tq',111,110,o).replace('aria-hidden="true"','role="img" aria-label="Bugun '+d.getDate()+'-'+OYL[d.getMonth()]+', '+HAF[d.getDay()]+'"')}
/* paxta chanog'i: to'rt tola va beshta quruq barg */
function chanoq(x,y,s,r){var o='',i,a;
 for(i=0;i<5;i++){a=i*72+36;o+='<path transform="rotate('+a+')" d="M-4.500 -5C-7 -12 -4 -19 0 -24C4 -19 7 -12 4.500 -5Z" fill="#8A5A34" stroke-width="2"/><path transform="rotate('+a+')" d="M0 -8V-19" fill="none" stroke="#5E3A1E" stroke-width="1.200"/>'}
 o+=P('M-3 -1C-10 3 -18 -1 -17 -8C-20 -14 -13 -20 -8 -17C-3 -19 1 -14 0 -9C2 -5 1 -2 -3 -1Z','#FFFDF6',2.2)+P('M2 -2C-2 -7 1 -15 7 -16C12 -20 19 -15 17 -9C20 -3 15 3 9 1C6 2 3 1 2 -2Z','#FFFDF6',2.2)+
  P('M-1 2C4 -1 12 1 13 7C17 12 12 18 6 16C2 18 -4 15 -3 10C-5 7 -4 3 -1 2Z','#FFFDF6',2.2)+P('M-2 1C2 6 0 13 -6 14C-11 18 -18 13 -16 7C-18 2 -13 -3 -8 -1C-5 -2 -3 -1 -2 1Z','#FFFDF6',2.2)+
  '<path d="M-13 -10C-12 -13 -9 -14 -7 -13M7 -11C9 -13 12 -12 13 -9M4 8C6 6 9 7 9 10M-12 6C-11 3 -8 3 -6 5" fill="none" stroke="#C9BBD2" stroke-width="1.600"/>'+sh('M-15 9C-12 13 -7 13 -3 9C-2 13 -6 14.500 -8 15C-13 16 -16 13 -15 9ZM2 14C7 16 12 13 13 9C15 14 10 17 6 15.500C4 16 3 15 2 14ZM8 0C13 1 17 -2 17 -6C18 -1 13 2 9 1Z',.13);
 return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')">'+o+'</g>'}
/* rishton ko'zasi, ichida paxta shoxlari */
function koza(){var o='<ellipse cx="50" cy="183" rx="38" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>',s='M50 118C49 96 40 82 27 66M50 118C51 92 53 66 50 34M51 116C56 98 66 86 77 76M50 82C46 74 41 70 35 67',B='M37 104C38 110 37 115 32 120C18 129 9 141 11 154C13 167 24 175 32 178V182H68V178C76 175 87 167 89 154C91 141 82 129 68 120C63 115 62 110 63 104Z';
 o+='<path d="'+s+'" fill="none" stroke-width="7"/><path d="'+s+'" fill="none" stroke="#8A5A34" stroke-width="2.800"/>';
 o+=P('M52 58C60 50 70 51 75 56C69 63 60 65 52 58Z','var(--leaf)',2.2)+P('M54 58C61 56 67 56 72 56.500',0,1.300)+P('M43 88C35 90 28 88 24 83C32 79 40 81 43 88Z','var(--leaf)',2.2)+P('M41 87C36 85 31 84 27 83.500',0,1.300);
 o+=chanoq(24,60,.82,-24)+chanoq(79,74,.8,28)+chanoq(50,30,1,4);
 /* dasta */
 o+='<path d="M64 110C84 104 98 116 92 130C89 138 84 141 80 142" fill="none" stroke-width="12"/><path d="M64 110C84 104 98 116 92 130C89 138 84 141 80 142" fill="none" stroke="#FBF6EA" stroke-width="6.400"/><path d="M74 109.500L75 105.500M86 113L89.500 110M92 122L96 121.500" fill="none" stroke="#2C5FB8" stroke-width="2"/>';
 o+='<clipPath id="hbk"><path d="'+B+'"/></clipPath>'+P(B,'#FBF6EA',2.8);
 /* ko'k va feruza naqsh */
 o+='<g clip-path="url(#hbk)" stroke="none"><path d="M0 126C30 134 70 134 100 126V133C70 141 30 141 0 133Z" fill="#2C5FB8"/><path d="M0 163C30 172 70 172 100 163V170C70 179 30 179 0 170Z" fill="#2C5FB8"/><path d="M0 175C30 183 70 183 100 175V190H0Z" fill="#38A6A5"/><path d="M30 104H70V111C57 114 43 114 30 111Z" fill="#38A6A5"/>';
 /* bir bandda uch yaproq: rishtoncha islimiy */
 [[4,1.2],[27,4.6],[51,6],[75,4.6],[98,1.2]].forEach(function(e){o+='<g transform="translate('+e[0]+' '+(136+e[1])+')"><path d="M0 22C-5 15 -5 7 0 0C5 7 5 15 0 22Z" fill="#2C5FB8"/><path d="M-1 22C-10 21 -13 14 -11 7C-5 9 -2 14 -1 22ZM1 22C10 21 13 14 11 7C5 9 2 14 1 22Z" fill="#38A6A5"/><path d="M0 18V6M-3 18C-5 14 -7 12 -9 10.500M3 18C5 14 7 12 9 10.500" fill="none" stroke="#FBF6EA" stroke-width="1.100"/></g>'});
 [15.500,39,63,87].forEach(function(x,i){o+='<circle cx="'+x+'" cy="'+(i%3?142.500:140)+'" r="2.200" fill="#C8433B"/>'});
 o+='<path d="M62 100C63 114 72 121 79 130C87 142 84 158 73 168C66 174 62 178 60 190H110V100Z" fill="#1E0A28" opacity=".14"/></g>'+hi('M22 139C18 145 17 151 18.500 157',.95,3);
 o+=P('M34 99C40 96.500 60 96.500 66 99C68 100 68 104 66 105C60 107.500 40 107.500 34 105C32 104 32 100 34 99Z','#FBF6EA',2.6)+P('M38 100.500C44 99.200 56 99.200 62 100.500C56 102 44 102 38 100.500Z','#2B1B3D',0);
 return sv('hb-kz',104,190,o)}

/* ---- shkaf ---- */
function tepa(){var q=P('M50 3H9C5 3 3 5 3 8V12C3 15 5 17 8 17H50Z','var(--lq3)')+P('M50 17H9C16 18 20 25 21 34H50Z','var(--lq)')+P('M50 34H20C18 34 17 35.500 17 38C17 40.500 18 42 20 42H50Z','var(--brass)',2.6)+sh('M50 12.500H4.500C5 14.500 6 15.500 8 15.500H50ZM42 29H19.500L21 32.500H50Z')+sh('M42 39H18.500C19 40 19.500 40.700 20 40.700H50Z',.18)+hi('M9 7H42',.4,2)+
  '<path d="M41 1.500V43.500" stroke="none"/>';
 return '<div class="hb-tp"><i class="hb-tm"></i>'+sv('hb-tc',42,50,q)+sv('hb-tc r',42,50,q)+uyma()+'</div>'}
/* o'yma: ochiq kitob va ikki yonida barg */
function uyma(){var b='M0 0C10 -9 24 -10 34 -6C28 3 14 8 0 0Z',o='';
 [1,-1].forEach(function(s){o+='<g transform="translate(75 25) scale('+s+' 1)"><path d="M21 6C38 13 53 9 66 1" fill="none" stroke-width="7"/><path d="M21 6C38 13 53 9 66 1" fill="none" stroke="var(--brass)" stroke-width="3"/>'+
  '<path transform="translate(30 8) rotate(-34) scale(.52)" d="'+b+'" style="fill:var(--brass)" stroke-width="4"/><path transform="translate(42 9) rotate(-44) scale(.5)" d="'+b+'" style="fill:var(--brass)" stroke-width="4"/><path transform="translate(35 10) rotate(28) scale(.42)" d="'+b+'" style="fill:var(--brass2)" stroke-width="4.600"/><path transform="translate(49 8) rotate(12) scale(.42)" d="'+b+'" style="fill:var(--brass2)" stroke-width="4.600"/><path transform="translate(63 2) rotate(-30) scale(.3)" d="'+b+'" style="fill:var(--brass)" stroke-width="6"/></g>'});
 return sv('hb-uy',150,50,o+P('M75 14C68 7 54 5 45 8V34C54 31 68 33 75 40C82 33 96 31 105 34V8C96 5 82 7 75 14Z','var(--lq2)',2.8)+P('M75 11C68 5 56 3 49 5V29C57 27 68 29 75 35C82 29 93 27 101 29V5C94 3 82 5 75 11Z','var(--card)',2.6)+P('M75 11V35',0,2.2)+sh('M75 12.500C79 8.500 83 7 87 6.300C81 11 78 19 77.500 31.500L75 33.500Z',.16)+'<path d="M55 11C60 10.500 65 11.500 69 14M55 17C60 16.500 65 17.500 69 20M55 23C60 22.500 65 23.500 69 26M95 11C90 10.500 86 11.200 83 13M95 17C90 16.500 86 17.200 83 19M95 23C90 22.500 86 23.200 83 25" fill="none" stroke="#B89B7C" stroke-width="1.800"/>')}
function ustun(c){var b=P('M2 2H28V8H2Z','var(--brass)',2.6)+P('M5 8H25C24 13 21 16 21 21H9C9 16 6 13 5 8Z','var(--brass2)',2.4)+P('M15 9C12 12 12 16 15 20C18 16 18 12 15 9Z','var(--brass)',1.8)+P('M7 21H23V26H7Z','var(--brass)',2.4)+hi('M6 4.700H20',.6,1.6),
  t=P('M7 2H23V7H7Z','var(--brass)',2.4)+P('M5 14C5 9 8 7 10 7H20C22 7 25 9 25 14Z','var(--brass2)',2.4)+P('M2 14H28V25H2Z','var(--brass)',2.6)+sh('M3.300 21H26.700V23.700H3.300Z')+hi('M6 17.200H19',.6,1.6);
 return '<i class="hb-us '+c+'">'+sv('hb-ub',30,28,b)+sv('hb-ut',30,27,t)+'</i>'}
function oyoq(){var l=P('M3 3H72V12H64C52 13 47 18 45 27C42 39 30 41 27 52C25 58 29 60 28 65C27 68 24 69 20 69H8C4 69 3 66 5 63C10 58 10 50 8 42C6 33 3 27 3 18Z','var(--lq)')+sh('M46 13C41 17 38 22 36 29C33 38 24 42 21 51C19 58 23 61 22 67.500C26 67.500 27 66 26.700 63C26 60 23.500 57 25.500 51.500C29 41 41 38 43.700 26C45 20 48 14 56 11.500Z',.22)+hi('M9 9V19C9 28 13 34 14 42',.35,2.4)+P('M3.500 64C5 60 8 58 12 58H24C27 58 29 61 28.500 65C28 68 25 69 21 69H8C4 69 2.500 67 3.500 64Z','var(--brass)',2.6)+hi('M9 62H18',.6,1.8);
 return '<div class="hb-oy2"><i class="hb-sy"></i><i class="hb-om"></i>'+sv('hb-oo',66,72,l)+sv('hb-oo r',66,72,l)+sv('hb-ox',116,34,P('M114 3C100 4 95 9 90 16C82 28 70 31 58 31C46 31 34 28 26 16C21 9 16 4 2 3Z','var(--lq)',0)+'<path d="M13 .8H103V4.800H13Z" stroke="none" style="fill:var(--lq)"/>'+P('M114 3C100 4 95 9 90 16C82 28 70 31 58 31C46 31 34 28 26 16C21 9 16 4 2 3')+P('M58 8C50 12 50 21 58 26C66 21 66 12 58 8Z','var(--brass)',2.2)+P('M48 17C42 11 36 11 32 13C35 20 42 21 48 17ZM68 17C74 11 80 11 84 13C81 20 74 21 68 17Z','var(--brass2)',2.2))+'</div>'}

/* ---- karta ---- */
/* mum muhr: ismning bosh harfi, Pro bo'lsa oltin va lentali */
function muhr(h,pro){var a=pro?'var(--brass)':'#D2384A',b=pro?'#C98A1E':'#A02236',c=pro?'#FFE7A0':'#F0808A',t=h?'<text x="38" y="49" text-anchor="middle" stroke="none" class="hb-mh" fill="'+c+'" dy="1.500">'+esc(h)+'</text><text x="38" y="49" text-anchor="middle" stroke="none" class="hb-mh" fill="'+(pro?'#7A4A0C':'#5E0F20')+'">'+esc(h)+'</text>':
  '<path d="M38 31C33 27 27 27 23 28V46C28 45 34 46 38 50C42 46 48 45 53 46V28C49 27 43 27 38 31ZM38 31V50" fill="none" stroke="'+(pro?'#7A4A0C':'#5E0F20')+'" stroke-width="3"/>';
 return sv('hb-mu',76,pro?104:78,(pro?P('M24 58L14 97L26 91L33 101L40 62Z','var(--red)',2.6)+P('M52 58L62 97L50 91L43 101L36 62Z','var(--red)',2.6)+sh('M34 64L31.500 97L33 99L38.500 66Z',.2):'')+
  P('M38 4C45 2 49 7 55 9C62 11 67 15 68 22C69 28 73 32 72 39C71 46 68 49 66 55C63 62 57 64 51 67C45 70 41 74 34 72C27 71 23 68 17 65C10 62 8 56 6 50C4 43 2 39 5 32C7 26 7 20 13 15C19 10 24 11 29 7C32 5 35 4 38 4Z',a,2.8)+
  sh('M70 36C71 47 66 51 64 56C61 62 55 63 50 65.500C44 69 40 71.500 34 70.500C27 69 22 66 17 63C40 70 62 58 67 33Z',.22)+'<circle cx="38" cy="38" r="22.500" fill="'+b+'" stroke-width="2"/><path d="M18 45C15 32 24 19 38 18" fill="none" stroke="#1E0A28" stroke-width="3" opacity=".28"/><path d="M57 31C60 43 52 56 39 57" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>'+t+hi('M14 25C16 20 20 17 24 15',.75,3))}
var QS='<svg class="hb-qs" viewBox="0 0 20 46" width="20" height="46" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 13V33C14 40 5 40 5 33V10C5 1.500 17 1.500 17 10V34" stroke="#2B1B3D" stroke-width="5"/><path d="M14 13V33C14 40 5 40 5 33V10C5 1.500 17 1.500 17 10V34" stroke="#C9D3DE" stroke-width="2"/></svg>';
function face(){var a=K.face();return a?'<span class="hb-ra"><img src="'+esc(a)+'" alt="" referrerpolicy="no-referrer">'+QS+'</span>':''}
function kun(t){var d=new Date(t);return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+String(d.getFullYear()).slice(-2)}
function ochil(){var A=K.all();return Object.keys(A).filter(function(i){return by[i]&&A[i].t}).sort(function(a,b){return A[b].t-A[a].t})}
function qator(L){var o='',A=K.all(),i;for(i=0;i<3;i++){var b=by[L[i]];o+=b?'<li><a href="#k-'+b.i+'"><time class="tq'+(hs(b.i)%3)+'">'+kun(A[b.i].t)+'</time><span><b>'+esc(short(b))+'</b><small>'+(fin(b.i)?'oxirigacha o\'qilgan':(nowCh(b.i)+1)+'-bob')+'</small></span></a></li>':'<li class="bo">'+(i||L.length?'':'<span>Birinchi kitobingiz shu yerga yoziladi.</span>')+'</li>'}return '<ol class="hb-ql">'+o+'</ol>'}
function karta(u,L){var n=K.name(),d=u.created_at&&new Date(u.created_at),pro=K.isPro(),z=n.length>24?' u3':n.length>15?' u2':'';
 return '<div class="hb-ka'+(pro?' olt':'')+(fresh>Date.now()-900?' yg':'')+'"><div class="hb-kb"><div>'+(n?'<p>Kitobxon kartasi</p>':'')+'<h1 class="'+z+'">'+(n?esc(n):'Kitobxon kartasi')+'</h1>'+(d&&!isNaN(d)?'<p class="sm">'+d.getFullYear()+'-yil '+d.getDate()+'-'+OYL[d.getMonth()]+'dan beri</p>':'')+'</div><span class="hb-mj'+(K.face()?' ra':'')+'">'+face()+muhr(n?n.trim().charAt(0).toUpperCase():'',pro)+'</span></div>'+
  (pro?'<p class="hb-po">Pro yoniq, hamma bob ochiq</p>':'')+qator(L)+'<i class="hb-te"></i></div>'}
function varaq(){return '<div class="hb-ka kir"><h1>Hisobga kirish</h1><p class="hb-iz">WordDrop hisobingiz shu yerda ham ishlaydi. Qaysi usul bilan ochgan bo\'lsangiz, o\'shani tanlang.</p><div id="lg">'+lgn()+'</div><i class="hb-te"></i></div>'}

/* ---- so'zlar qutisi ---- */
var W={k:'',l:[],i:0,c:null},no=0,fresh=0;
function sozlar(){var A=K.all(),l=[];Object.keys(A).forEach(function(b){if(!by[b])return;var k=A[b].k||{};Object.keys(k).forEach(function(c){(k[c].x||[]).forEach(function(e){if(e&&e[0]&&e[1])l.push([b,+c,0,e[0],e[1]])});(k[c].w||[]).forEach(function(i){l.push([b,+c,1,i])})})});return l}
function yig(){var l=sozlar(),k=l.length+'|'+(K.user()||{}).id;if(k!==W.k){for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=l[i];l[i]=l[j];l[j]=t}W={k:k,l:l,i:0,c:null}}return l.length}
function yoz(c){return '<b lang="en">'+esc(c[0])+'</b><span>'+esc(c[1])+'</span><small>'+esc(c[2])+'</small>'}
function quti(n){var s=W.c?yoz(W.c):n?'<i class="q1"></i><i class="q2"></i>':'<span class="yo">Kitobda bosgan so\'zlaringiz shu qutiga tushadi.</span>',more=n>1;
 return '<div class="hb-qu"><i class="hb-qo"></i><i class="hb-qo b"></i><i class="hb-qo c"></i><div class="hb-kp">'+(n?'<button class="hb-sz" data-soz'+(more?'':' disabled')+' aria-live="polite">'+s+'</button>':'<div class="hb-sz">'+s+'</div>')+'</div><div class="hb-ol">'+tish('')+tish(' r')+'<span class="hb-yo"><b>'+(n?n+' ta so\'z':'So\'zlar')+'</b></span></div></div>'}
/* qutining burchagidagi tishli birikma */
function tish(c){return sv('hb-ti'+c,16,72,[4,20,36,52].map(function(y){return P('M0 '+y+'L13 '+(y+2.5)+'V'+(y+9.5)+'L0 '+(y+12)+'Z','var(--wood2)',2)}).join(''))}
function olin(n,cb){var e=W.l[W.i%W.l.length];if(!e)return;W.i++;var b=by[e[0]],s=short(b)+', '+(e[1]+1)+'-bob';if(!e[2]){cb([e[3],e[4],s]);return}
 K.chapter(e[0],e[1],b.v).then(function(c){var g=c&&c.gloss&&c.gloss[e[3]];if(!g)throw 0;cb([g.t,g.uz,s])}).catch(function(){if(n>0)olin(n-1,cb);else cb(null)})}
function soz(first){var e=document.querySelector('.hb-sz[data-soz]'),q=++no,RMo=matchMedia('(prefers-reduced-motion:reduce)').matches,t0=Date.now();if(!e)return;if(first&&W.c)return;if(!first)e.classList.add('tu');
 olin(4,function(c){setTimeout(function(){if(q!==no||!e.isConnected)return;if(c){W.c=c;e.innerHTML=yoz(c)}else if(first)e.innerHTML='<span class="yo">So\'zni ko\'rish uchun internet kerak.</span>';e.classList.remove('tu')},first||RMo?0:Math.max(0,230-(Date.now()-t0)))})}

/* ---- kitoblar ---- */
function lum(h){h=h.replace('#','');return [0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(a,v,i){return a+v*[.2126,.7152,.0722][i]},0)}
function farq(a,b){a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function kitob(i){var b=by[i],k=b.k||[],f=/^#[0-9a-f]{6}$/i.test(k[0]||'')?k[0]:'#6F45C9',a=/^#[0-9a-f]{6}$/i.test(k[1]||'')?k[1]:'',s=hs(i),
  t=a&&farq(f,a)>=4.5?a:lum(f)>.34?'#2B1B3D':'#FFF5DC',z=a&&farq(f,a)>=1.7?a:lum(f)>.34?'#2B1B3D':'#E9C46A',n=short(b),h=Math.round(136+(b.h-1.33)*110+(s%9)),w=Math.round(30+Math.min(24,Math.sqrt(b.w)/18)),fs=Math.min(16.5,(h-56)/(n.length*.56)),two=fs<12.5&&n.indexOf(' ')>0,p=part(i),fn=fin(i);
 if(two){fs=Math.min(14.5,(h-54)/(Math.max(n.length*.56,8)*.56));w=Math.max(w,Math.ceil(fs*2.3)+12)}
 return '<a class="hb-ki n'+(s%4)+(fn?' tm':'')+'" href="#k-'+i+'" style="--bh:'+h+'px;--bw:'+w+'px;--bg:'+f+';--bt:'+t+';--bz:'+z+'" aria-label="'+esc(b.t)+', '+(fn?'o\'qib bo\'lingan':(nowCh(i)+1)+'-bobda')+'">'+(!fn&&p>0?'<i class="le" style="--le:'+Math.round(7+p*17)+'px"></i>':'')+'<span class="mu"><em style="font-size:'+Math.max(11,fs).toFixed(1)+'px"'+(two?' class="ik"':'')+'>'+esc(n)+'</em></span></a>'}
/* kitob kam bo'lsa ularni ushlab turadigan mis tirgak: chinor bargi */
function tirgak(){return sv('hb-tr',58,92,P('M4 90V8C4 4 6 3 9 3C12 3 14 4 14 8V76H50C54 76 55 79 55 83V90Z','var(--brass2)',2.8)+'<path d="M14 72C26 66 32 58 34 44" fill="none" stroke-width="7"/><path d="M14 72C26 66 32 58 34 44" fill="none" stroke="var(--brass)" stroke-width="3"/>'+P('M34 50C28 52 23 50 20 45C24 45 25 43 24 40C19 39 16 35 16 29C21 32 24 31 26 28C25 22 28 16 35 12C41 17 43 23 41 29C44 32 48 32 52 29C52 36 49 40 44 41C43 44 45 46 48 46C45 51 40 52 34 50Z','var(--brass)',2.6)+'<path d="M34 49C35 40 35 30 35 20M34.500 42C30 40 26 36 23 34M34.500 42C39 40 43 37 46 34" fill="none" stroke="#8A5A14" stroke-width="1.800"/>'+hi('M8 9V60',.6,2))}
function tokcha(L){var A=K.all(),c=0;L.forEach(function(i){c+=(A[i].done||[]).length});
 return '<div class="hb-to"><div class="hb-qt" tabindex="-1">'+(L.length?L.map(kitob).join('')+(L.length<6?tirgak():''):'<a class="hb-tx" href="#katalog"><b>Kitob tanlash</b><span>O\'qigan kitoblaringiz shu yerga teriladi.</span></a>')+'</div><div class="hb-la">'+(L.length?'<span class="hb-yo"><b>'+L.length+' ta kitob'+(c?', '+c+' ta bob':'')+'</b></span>':'')+'</div></div>'}

/* ---- g'aladonlar ---- */
var HQ=sv('hb-hq',34,30,'<path d="M5 8C5 20 9 26 17 26C25 26 29 20 29 8" fill="none" stroke-width="7.400"/><path d="M5 8C5 20 9 26 17 26C25 26 29 20 29 8" fill="none" stroke="var(--brass)" stroke-width="3"/>'+P('M1.500 7A4 4 0 0 1 9.500 7A4 4 0 0 1 1.500 7ZM24.500 7A4 4 0 0 1 32.500 7A4 4 0 0 1 24.500 7Z','var(--brass2)',2.2));
function galadon(h,t,s,x){return '<a class="hb-ga" href="'+h+'"'+(x||'')+'><span class="hb-gf">'+HQ+'<span><b>'+t+'</b><small>'+s+'</small></span>'+HQ+'</span></a>'}
function html(){var u=K.user(),L=ochil(),n=yig(),pro=K.isPro(),bor=u||L.length||n;
 return '<div class="hb'+(u?'':' me')+'"><div class="hb-xo"><div class="hb-us0">'+taqvim()+'<button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button>'+koza()+'</div>'+tepa()+
  '<div class="hb-ta">'+ustun('l')+ustun('r')+'<div class="hb-ic'+(bor?'':' bir')+'"><div class="hb-no a">'+(u?karta(u,L):varaq())+'</div>'+
  (bor?'<div class="hb-no b">'+quti(n)+'</div><div class="hb-no c">'+tokcha(L)+'</div>':'')+
  '<div class="hb-gl'+(u&&!pro?' ik':'')+'">'+(u&&!pro?galadon(PROU,'Pro\'ni ko\'rish','Hamma kitobning hamma bobi ochiladi',' target="_blank" rel="noopener"'):'')+galadon('https://worddrop.uz/app.html','WordDrop\'ni ochish','Tokchangiz va Pro u yerda ham shu hisobda')+'</div></div></div>'+oyoq()+'</div>'+
  '<div class="hb-pl">'+(u?'<button class="hb-gi" data-exit aria-label="Hisobdan chiqish">'+gilam()+'</button>':'')+'</div></div>'}
/* eshik oldidagi to'qilgan gilamcha: chiqish */
function gilam(){var i,o='',q='';for(i=0;i<13;i++){o+='M'+(27-i*1.25)+' '+(6+i*4)+'l-8 1.500';q+='M'+(233+i*1.25)+' '+(6+i*4)+'l8 1.500'}
 return sv('hb-gs',260,64,sh('M12 60L250 60L254 63.500H8Z',.25)+'<path d="'+o+q+'" fill="none" stroke-width="4.600"/><path d="'+o+q+'" fill="none" stroke="#F3DDB0" stroke-width="1.500"/>'+P('M28 4H232L249 58H11Z','#D9A865')+'<path d="M35 10H225L239 52H21Z" fill="none" stroke="#B4473A" stroke-width="4"/><path d="M40 16H220L231 46H29Z" fill="none" stroke="#2F6F78" stroke-width="2"/><path d="M34 22H226M32 28H228M30 34H230M29 40H231" fill="none" stroke="#8A5A24" stroke-width="1" opacity=".28"/>'+sh('M13 52L11 57H249L247 52Z',.16)+'<text x="130" y="38" text-anchor="middle" stroke="none" class="hb-gt" fill="#2B1B3D">Hisobdan chiqish</text>')}
function go(){soz(1);var q=document.querySelector('.hb-mu');if(fresh&&q&&fresh>Date.now()-900)setTimeout(function(){fresh=0},1000)}
return{html:html,go:go,soz:function(){soz(0)},yangi:function(){fresh=Date.now()}}})();
