/* Ball va liga. Tugatilgan har bob uchun ball: kitobdagi bir bobning o'rtacha so'zlari / 100 (kamida 3).
   Olti liga: kitob qalinlashib boradi, har birining o'z guli bor. */
var LG=(function(){
var L=[['Varaq',0],['Daftar',40],['Risola',200],['Jild',800],['Devon',2500],['Qomus',7000]];
function bb(id){var b=by[id];return b?Math.max(3,Math.round(b.w/b.n/100)):0}
/* faqat bor boblar sanaladi */
function kb(id,D){var b=by[id];if(!b)return 0;var n=(D||(K.peek(id)||{}).done||[]).filter(function(i,k,l){return i>=0&&i<b.n&&l.indexOf(i)===k}).length;return n*bb(id)}
function raw(){var s=0;Object.keys(K.all()).forEach(function(i){s+=kb(i)});return s}
/* reyting kelgach uning hisobi asosiy: profil, liga sahifasi va uyumdagi «Siz» bir xil raqam ko'rsatadi. Yangi bob tugasa, qayta so'ralguncha shu yerdagi hisob turadi */
var sv0=null;
function ser(i,p){sv0=i&&typeof p==='number'?{i:i,p:p,r:raw()}:null}
function jami(){var r=raw(),u=K.user();return sv0&&u&&u.id===sv0.i&&sv0.r===r?sv0.p:r}
function dar(p){for(var i=L.length-1;i>0;i--)if(p>=L[i][1])return i;return 0}
function kerak(p){var d=dar(p);return d<L.length-1?[L[d+1][0],L[d+1][1]-p]:null}
function son(n){return String(n).replace(/\B(?=(\d{3})+$)/g,' ')}
/* liga nishoni: qiya turgan kitob, qalinligi darajaga qarab. [muqova, soya, bezak, sahifa qalinligi] */
var C=[['#FFF6E0','#E3CDA2','#C99A3A',3],['#6FB08A','#477E60','#FFF3DC',6],['#5F93CF','#3C659B','#FFF3DC',10],['#C93A52','#8F2440','#F6D27A',15],['#8A63BE','#5B3D8A','#F6D27A',20],['#2F6F6A','#1C4A48','#F6D27A',26]];
function nish(d){var c=C[d],t=c[3],I='#2B1B3D',w=38,h=50,x=(64-w-t*.72)/2,y=10+t*.36,dx=t*.72,dy=-t*.5,o='',i,f,cx=x+w/2,cy=y+h/2;
 function p(q,z,s){return '<path d="'+q+'" fill="'+z+'" stroke="'+I+'" stroke-width="'+(s||2.200)+'"/>'}
 o+='<ellipse cx="33" cy="'+(y+h+2)+'" rx="27" ry="3.500" fill="#1E0A28" stroke="none" opacity=".22"/>';
 /* tepa va yon qirg'oq: varaqlar, orqa muqova */
 o+=p('M'+x+' '+y+'l'+dx+' '+dy+'h'+w+'l'+(-dx)+' '+(-dy)+'Z','#FBF1DA')+p('M'+(x+w)+' '+y+'l'+dx+' '+dy+'v'+h+'l'+(-dx)+' '+(-dy)+'Z','#F0DFBC');
 var s='';for(i=1;i<Math.max(2,t/3.200);i++){f=i/Math.max(2,t/3.200);s+='M'+(x+w+dx*f)+' '+(y+dy*f+2)+'v'+(h-4)+'M'+(x+3+dx*f)+' '+(y+dy*f)+'h'+(w-4)}o+='<path d="'+s+'" fill="none" stroke="#C9AE80" stroke-width=".9"/>';
 if(t>5)o+='<path d="M'+(x+w+dx)+' '+(y+dy)+'v'+h+'M'+(x+dx)+' '+(y+dy)+'h'+w+'" fill="none" stroke="'+c[1]+'" stroke-width="2.600"/><path d="M'+(x+w+dx)+' '+(y+dy)+'v'+h+'M'+(x+dx)+' '+(y+dy)+'h'+w+'" fill="none" stroke="'+I+'" stroke-width="1" transform="translate(1.300 -1.300)"/>';
 o+=p('M'+x+' '+y+'h'+w+'v'+h+'h'+(-w)+'Z',c[0],2.400);
 if(d)o+='<path d="M'+x+' '+y+'h6v'+h+'h-6Z" fill="'+c[1]+'" stroke="none"/><path d="M'+(x+6)+' '+y+'v'+h+'" stroke="'+I+'" stroke-width="1.200" fill="none"/>'+(d>2?'<path d="M'+x+' '+(y+9)+'h6M'+x+' '+(y+17)+'h6M'+x+' '+(y+h-17)+'h6M'+x+' '+(y+h-9)+'h6" stroke="'+c[2]+'" stroke-width="2" fill="none"/>':'');
 var fx=cx+(d?3:0);
 o+='<rect x="'+(fx-(d?12.500:15))+'" y="'+(y+4)+'" width="'+(d?25:30)+'" height="'+(h-8)+'" rx="'+(d>3?6:2)+'" fill="none" stroke="'+c[2]+'" stroke-width="1.400"/>';
 if(d>3)o+=['-1 -1','1 -1','-1 1','1 1'].map(function(q){q=q.split(' ');return '<path transform="translate('+(fx+q[0]*15.500)+' '+(cy+q[1]*21.500)+') scale('+(-q[0])+' '+(-q[1])+')" d="M0 0H8C7 4 4 7 0 8Z" fill="'+c[2]+'" stroke="'+I+'" stroke-width="1.100"/>'}).join('');
 if(K.jins()==='o')o+=OG.nishon(d,fx,d?cy:y+18)+(d?'':'<path d="M'+(fx-9)+' '+(y+34)+'h18M'+(fx-9)+' '+(y+39)+'h11" stroke="#B89B7C" stroke-width="1.300" fill="none"/>');
 else{
 if(d)o+=GU.yap(fx-1,cy+5,.42,-140,'#5E9A5C')+GU.yap(fx+1,cy+5,.42,140,'#7DB36E')+(d>1?GU.yap(fx-1,cy-3,.4,-42,'#7DB36E')+GU.yap(fx+1,cy-3,.4,42,'#5E9A5C'):'');
 o+=[function(){return '<path d="M'+(fx-9)+' '+(y+31)+'h18M'+(fx-9)+' '+(y+35.500)+'h18M'+(fx-9)+' '+(y+40)+'h11" stroke="#B89B7C" stroke-width="1.300" fill="none"/>'+GU.besh(fx,y+18,.52,0,'pushti')},function(){return GU.moy(fx,cy,.5,0)},function(){return GU.lola(fx,cy+10,.52,0,'sariq')},function(){return GU.atir(fx,cy,.5,0,'shaftoli')},function(){return GU.pion(fx,cy,.46,0,'pushti')},function(){return GU.pion(fx,cy,.48,0,'sariq')}][d]();
 if(d===5)o+=GU.bant(fx,y+h-1,.36,0,'#C93A52')}
 return '<svg class="lg-n" viewBox="0 0 64 68" width="64" height="68" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+o+'</svg>'}
return{raw:raw,ser:ser,L:L,bb:bb,kb:kb,jami:jami,dar:dar,kerak:kerak,son:son,nish:nish}})();
