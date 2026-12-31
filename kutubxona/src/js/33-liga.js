/* Ball va liga. Ball haqiqatan o'qilgan bob uchun: bobdagi har 100 so'zga bittadan (kamida 1). Uni server yozadi, sahifa faqat ko'rsatadi.
   Olti daraja: kitobxon yashaydigan uyning olti xonasi. Uy kitobdan qurilgan: tomi ochiq kitob, qavatlari yotgan kitob, zinasi kitob taxlami.
   Ball yig'ilgan sari zinaga kitob qo'shiladi, zina bitganda keyingi xona ochiladi */
var LG=(function(){
/* nomi, boshlanadigan ball, umurtqadagi ma'nosi, kitob rangi, yozuv rangi, belbog' rangi, umurtqa siljishi, mushuk o'rni */
var L=[['Kirish',0,'birinchi sahifa ochiladi','#C62F55','#fff','#FFCF5A',0,249],['O\'qish burchagi',40,'o\'qish odatga aylanadi','#2F8F86','#fff','#FFCF5A',3,274],['Birinchi javon',200,'birinchi kitob tugaydi','#6F45C9','#fff','#FFCF5A',-3,197],['Fikrlar xonasi',800,'o\'z fikringiz tug\'iladi','#E23B4E','#fff','#FFCF5A',2,274],['Suhbat xonasi',2500,'kitob haqida gaplashasiz','#2F5FD0','#fff','#FFCF5A',-2,250],['Katta kutubxona',7000,'o\'zingizniki bo\'ladi','#F08A4B','#2B1B3D','#FFF5DC',0,203]];
function bb(id){var b=by[id];return b?Math.max(3,Math.round(b.w/b.n/100)):0}
/* shu qurilmada to'liq o'qilgan boblar: hisobi yo'q kitobxonga ko'rinadigan ball */
function raw(){var s=0,D=K.all();Object.keys(D).forEach(function(i){var k=D[i].k||{},j;if(by[i])for(j in k)if(k[j]&&k[j].o)s+=k[j].b|0});return s}
/* hisobi borlarda faqat server yozgan son: profil, liga sahifasi va ro'yxatdagi «Siz» bir xil raqam ko'rsatadi */
var sv0=null;
function ser(i,p){sv0=i&&typeof p==='number'?{i:i,p:p}:null}
function jami(){var u=K.user();return !u?raw():sv0&&sv0.i===u.id?sv0.p:K.ball()||0}
function dar(p){for(var i=L.length-1;i>0;i--)if(p>=L[i][1])return i;return 0}
/* keyingi xona nomi va unga qolgan ball */
function kerak(p){var d=dar(p);return d<L.length-1?[L[d+1][0],L[d+1][1]-p]:null}
function son(n){return String(n).replace(/\B(?=(\d{3})+$)/g,' ')}
/* xona necha balldan necha ballgacha: oxirgisining chegarasi yo'q */
function ora(i){return i<5?son(L[i][1])+'–'+son(L[i+1][1]-1):son(L[i][1])+'+'}
/* uy chizmasi 390x684. Har xonaning poli FL(i), balandligi 66, orasida 36 lik kitob */
var X0=46,X1=344,BA=684;function FL(i){return 640-i*102}
function hp(d,f,w,x){return '<path d="'+d+'" fill="'+f+'"'+(w?' stroke-width="'+w+'"':' stroke="none"')+(x||'')+'/>'}
/* kitoblardan zina: 5 pog'ona, 29 kitob. n: nechtasi qo'yilgan, qolgani punktir */
var ZR=['#E23B4E','#2F5FD0','#FFC94A','#3F9C93','#6F45C9','#FFF5DC','#F07F96','#F08A4B','#7CC36A','#8FD0EE'],ZN=29;
function zina(i,n){var o='',r=i*37+11,la=-1,y=FL(i),w=13.4,b=6.6,k,j,x,h,c,d,yy;function q(){r=(r*1103+12345)%65536;return r/65536}
 for(k=0;k<5;k++){x=i%2?X0+4+w*(4-k):X1-4-w*(5-k);h=(k+1)*2-(k===4?1:0);
  for(j=0;j<h;j++){do{c=Math.floor(q()*ZR.length)}while(c===la);la=c;d=j<h-1?Math.round(q()*20-10)/10:0;if(n<=0)break;n--;yy=y-(j+1)*b;
   o+='<g transform="translate('+(x+d).toFixed(1)+' '+yy.toFixed(1)+')">'+hp('M.8 0H12.600Q13.400 0 13.400 .8V5.800Q13.400 6.600 12.600 6.600H.8Q0 6.600 0 5.800V.8Q0 0 .8 0Z',ZR[c],1.350)+'<path d="M3 1v4.600M10.400 1v4.600" fill="none" stroke="'+(/FFC|FFF|8FD|7CC/.test(ZR[c])?'#6F45C9':'#FFE7A8')+'" stroke-width="1.100"/></g>'}
  if(j<h)o+='<path d="M'+(x+.8).toFixed(1)+' '+(y-h*b).toFixed(1)+'h'+(w-1.6)+'v'+((h-j)*b-1).toFixed(1)+'h-'+(w-1.6)+'z" fill="#fff" fill-opacity=".3" stroke="'+(i%2||i>3?'#fff':'#9A4F2A')+'" stroke-width="1.500" stroke-dasharray="3 2.600"/>'}
 return o}
/* qavat ostidagi yotgan kitob: umurtqasida xona nomi va ma'nosi, o'ngida kutubxona yorlig'i: necha balldan necha ballgacha */
function umurtqa(i,b){var l=L[i],y=FL(i),c=b?['#FFCF5A','#2B1B3D','#C62F55']:[l[3],l[4],l[5]],a=24+l[6],q=a+177;
 return hp('M'+(a+5)+' '+(y+36)+'h332v3h-332z','#1E0A28',0,' opacity=".16"')+'<rect x="'+a+'" y="'+y+'" width="342" height="36" rx="5" fill="'+c[0]+'" stroke-width="2.300"/>'+hp('M'+(a+2)+' '+(y+30.5)+'h338v4h-338z','#1E0A28',0,' opacity=".15"')+hp('M'+(a+8)+' '+(y+1.3)+'h3.500v33.400h-3.500zM'+(a+330.5)+' '+(y+1.3)+'h3.500v33.400h-3.500z',c[2])+
  '<text class="ux" x="'+(a+19)+'" y="'+(y+16.6)+'" fill="'+c[1]+'">'+l[0]+'</text><text class="ui" x="'+(a+19)+'" y="'+(y+29.4)+'" fill="'+c[1]+'">'+l[2]+'</text>'+
  '<rect x="'+q+'" y="'+(y+4.5)+'" width="147" height="27" rx="3.500" fill="#FFF8E6" stroke-width="1.900"/><rect x="'+(q+3)+'" y="'+(y+7.5)+'" width="141" height="21" rx="1.800" fill="none" style="stroke:'+(b?'#C62F55':l[3])+'" stroke-width="1.100"/>'+
  '<text class="ur" x="'+(q+73.500)+'" y="'+(y+24.300)+'" fill="#2B1B3D">'+ora(i).replace('–','<tspan dx="2.200">–</tspan><tspan dx="2.200">')+(i<5?'</tspan>':'')+'<tspan class="ub" dx="4.500">ball</tspan></text>'}
/* butun uy: D xonadagi kitobxon, p balli */
function uy(p){var D=dar(p),o='',i,y,z;
 for(i=0;i<6;i++){y=FL(i);o+='<g transform="translate(0 '+y+')">'+UYX[i]+'</g>';
  if(i<5){z=i<D?ZN:i>D?0:Math.min(ZN-1,Math.floor(ZN*(p-L[i][1])/(L[i+1][1]-L[i][1])));o+=zina(i,z);if(i>D)o+=hp('M'+X0+' '+(y-66)+'h298v66h-298z','#453F9E',0,' opacity=".5"');
   ['stroke-width="7.600"','stroke="#FFF5DC" stroke-width="3.200"'].forEach(function(s){o+='<path d="M44 '+(y-66)+'v66M346 '+(y-66)+'v66" fill="none" '+s+'/>'})}
  else o+='<g transform="translate(0 '+y+')">'+(D<5?hp(UYI,'#453F9E',0,' opacity=".5"'):'')+hp(UYI,'none',1.8)+UYT+'</g>'}
 for(i=0;i<6;i++)o+=umurtqa(i,i===D);
 return '<svg class="uy-s" viewBox="0 0 390 '+BA+'" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><radialGradient id="uyg"><stop offset="0" stop-color="#FFF3A8" stop-opacity=".85"/><stop offset=".5" stop-color="#FFE58A" stop-opacity=".34"/><stop offset="1" stop-color="#FFE58A" stop-opacity="0"/></radialGradient>'+o+'</svg>'}
/* yig'iq holatda ko'rinadigan bo'lak: o'z xonasi va keyingisining bir chekkasi */
function oyna(D){return D===5?[0,168]:[FL(D)-134,171]}
/* hisob sahifasidagi nishon: o'sha xonadan bitta kichkina uycha */
var KX=[[104,78],[194,64],[246,72],[175,77],[159,77],[195,50]];
function nish(d){var k=KX[d],w=k[1],h=w*.85;return '<svg class="lg-n" viewBox="0 0 64 62" width="64" height="62" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><svg style="overflow:hidden" x="9" y="11.5" width="46" height="39.5" viewBox="'+(k[0]-w/2)+' '+(d===5?-93:-h)+' '+w+' '+h+'" preserveAspectRatio="xMidYMid slice">'+(d===5?UYX[5]:UYX[d]).replace(/uyg/g,'uyn')+'</svg><path d="M9 18V51M55 18V51" fill="none" stroke-width="2.200"/>'+
 hp('M32 3C38 5 50 10 61 19L57 24C48 17 39 13 32 12C25 13 16 17 7 24L3 19C14 10 26 5 32 3Z','#FFF5DC',1.800)+hp('M32 1C40 3 52 8 62.500 17.500L60 20.500C50 12 40 8 32 7C24 8 14 12 4 20.500L1.500 17.500C12 8 24 3 32 1Z','#E23B4E',2)+'<rect x="4" y="50" width="56" height="10" rx="2.500" fill="'+L[d][3]+'" stroke-width="2.200"/>'+hp('M8.500 51.200h2.600v7.600h-2.600zM52.900 51.200h2.600v7.600h-2.600z',L[d][5])+'</svg>'}
return{raw:raw,ser:ser,L:L,bb:bb,jami:jami,dar:dar,kerak:kerak,son:son,ora:ora,nish:nish,uy:uy,FL:FL,BA:BA,oyna:oyna}})();
