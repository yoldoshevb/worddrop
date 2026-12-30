/* Hisob sahifasi: kitobxonning yozuv shkafi. Har bo'limda bitta haqiqiy ma'lumot turadi:
   tokchada ism yozilgan karta, qutida o'rganilgan so'zlar, pastda ochilgan kitoblar, g'aladonlarda Pro va WordDrop. */
var HB=(function(){
var I='#2B1B3D',OYL='yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr'.split(' '),HAF='yakshanba dushanba seshanba chorshanba payshanba juma shanba'.split(' ');
function sv(c,w,h,s){return '<svg class="'+c+'" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function P(d,f,w,x){return '<path d="'+d+'" style="fill:'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function sh(d,o){return '<path d="'+d+'" fill="#1E0A28" stroke="none" opacity="'+(o||.2)+'"/>'}
function hi(d,o,w){return '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w||2)+'" opacity="'+(o||.5)+'"/>'}
function hs(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}

/* qaysi dunyo: yigitlarga 35o-ogil.js dagi safar sandig'i, qizlarga va hali javob bermaganlarga gulli shkaf */
function og(){return !!K.user()&&K.jins()==='o'}
/* ---- ustidagi buyumlar ---- */
function gr(a){return a*Math.PI/180}
function n1(v){return Math.round(v*10)/10}
/* mavsum gulchambari ichida bugungi kun: mis tirgakda turadi. Qishda archa va rezavor, bahorda o'rik guli, yozda moychechak, kuzda eman bargi */
function taqvim(){var d=new Date(),m=d.getMonth(),z=m===11||m<2?0:m<5?1:m<8?2:3,o='',i,a,x,y,C=62,D=57,R=40;
 o+='<ellipse cx="62" cy="133" rx="47" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>';
 o+='<path d="M62 6L31 131M62 6L93 131" fill="none" stroke-width="7.500"/><path d="M62 6L31 131M62 6L93 131" fill="none" stroke="var(--brass)" stroke-width="3.400"/>'+P('M22 118H102C105 118 106 120 106 121.500C106 124 104 125 102 125H22C20 125 18 124 18 121.500C18 120 19 118 22 118Z','var(--brass)',2.4)+hi('M25 120.300H70',.6,1.4)+'<circle cx="62" cy="121.500" r="6.500" style="fill:var(--brass2)" stroke-width="2.200"/><circle cx="62" cy="121.500" r="2.200" style="fill:var(--brass)" stroke-width="1.200"/>';
 o+='<circle cx="'+C+'" cy="'+D+'" r="'+R+'" fill="none" stroke-width="13"/><circle cx="'+C+'" cy="'+D+'" r="'+R+'" fill="none" stroke="#7A5836" stroke-width="8.500"/>';
 var N=z===0?20:18;for(i=0;i<N;i++){a=i*360/N+(GU.rd(i+z)-.5)*8;x=n1(C+Math.cos(gr(a))*(R+(i%2?4:-3)));y=n1(D+Math.sin(gr(a))*(R+(i%2?4:-3)));
  o+=z===0?GU.archa(x,y,.62,a+(i%2?152:200)):z===3?GU.eman(x,y,.62,a+(i%2?125:225),['#D9803A','#C75B39','#E3A83F','#A8492F'][i%4]):GU.yap(x,y,.66,a+(i%2?130:225),['#5E9A5C','#7DB36E','#3F7A4F'][i%3])}
 function at(q,r,f){var X=n1(C+Math.cos(gr(q))*(R+r)),Y=n1(D+Math.sin(gr(q))*(R+r));o+=f(X,Y)}
 if(z===0){[205,222,250,318,336,20,38,160,142].forEach(function(q,k){at(q,k%2?4:-2,function(X,Y){return GU.rez(X,Y,.86)})});at(236,2,function(X,Y){return GU.besh(X,Y,.72,10,'oq')});at(178,0,function(X,Y){return GU.gudda(X,Y,.74,60)});at(2,0,function(X,Y){return GU.besh(X,Y,.72,40,'oq')});at(300,1,function(X,Y){return GU.gudda(X,Y,.7,-30)});at(127,0,function(X,Y){return GU.besh(X,Y,.8,0,'oq')});at(56,0,function(X,Y){return GU.besh(X,Y,.8,30,'oq')});o+=GU.bant(C,D+R+2,.78,0)}
 else if(z===1)[10,52,88,128,170,205,240,275,308,340].forEach(function(q,k){at(q,k%2?3:-2,function(X,Y){return k%4===2?GU.atir(X,Y,.52,0,'pushti'):GU.besh(X,Y,k%2?.62:.78,q,k%3?'pushti':'oq')})});
 else if(z===2)[15,60,95,135,180,220,262,300,338].forEach(function(q,k){at(q,k%2?3:-2,function(X,Y){return k%3===1?GU.atir(X,Y,.58,q,'qizil'):GU.moy(X,Y,k%2?.6:.72,q)})});
 else{[30,150,205,335].forEach(function(q){at(q,2,function(X,Y){return GU.rez(X,Y,.9,'#C8433B')+GU.rez(X+5,Y+4,.75,'#D9603A')})});at(70,0,function(X,Y){return GU.atir(X,Y,.62,0,'sariq')});at(110,0,function(X,Y){return GU.atir(X,Y,.7,0,'qizil')});at(270,0,function(X,Y){return GU.gudda(X,Y,.8,20)})}
 o+='<circle cx="'+C+'" cy="'+D+'" r="30.500" fill="#1E0A28" stroke="none" opacity=".25"/><circle cx="'+C+'" cy="'+(D-1)+'" r="29.500" style="fill:var(--card)" stroke-width="2.400"/><circle cx="'+C+'" cy="'+(D-1)+'" r="26" fill="none" style="stroke:var(--brass2)" stroke-width="1.200"/>'+
  '<text x="'+C+'" y="'+(D+7)+'" text-anchor="middle" stroke="none" class="hb-rq" fill="#B22C46">'+d.getDate()+'</text><text x="'+C+'" y="'+(D+18.5)+'" text-anchor="middle" stroke="none" class="hb-oy" fill="#2B1B3D">'+OYL[m]+'</text>';
 return sv('hb-tq',124,138,o).replace('aria-hidden="true"','role="img" aria-label="Bugun '+d.getDate()+'-'+OYL[m]+', '+HAF[d.getDay()]+'"')}
/* rishton guldoni: ichida dasta, orqasida ham gul */
function koza(){var o='<ellipse cx="66" cy="211" rx="46" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>',
 B='M52 118C53 126 57 131 57 138C57 147 35 153 35 173C35 189 46 198 50 204L48.500 210H83.500L82 204C86 198 97 189 97 173C97 153 75 147 75 138C75 131 79 126 80 118Z';
 /* guldon orqasidan ko'tarilgan novda va gullar */
 o+=GU.evk(60,206,-44,-52,-.22,5,.8)+GU.evk(74,206,42,-44,.24,5,.76)+GU.yap(38,204,.8,-62,'#7DB36E')+GU.yap(96,204,.8,60,'#5E9A5C')+GU.atir(28,193,.62,0,'qizil')+GU.besh(106,195,.72,10,'oq')+GU.besh(16,203,.5,40,'pushti');
 /* bandlar */
 o+='<path d="M62 122C58 92 44 60 33 34M68 122C70 86 74 50 78 18M72 122C82 96 96 70 106 52M64 122C60 100 56 80 54 46" fill="none" stroke-width="5"/><path d="M62 122C58 92 44 60 33 34M68 122C70 86 74 50 78 18M72 122C82 96 96 70 106 52M64 122C60 100 56 80 54 46" fill="none" stroke="#5E9A5C" stroke-width="2.200"/>';
 o+=GU.mayda(96,78,.86,26)+GU.mayda(34,84,.86,-30)+GU.evk(58,112,-46,-54,.18,6,.86)+GU.evk(76,112,48,-58,-.2,6,.84);
 o+=GU.yap(78,54,.9,26,'#3F7A4F')+GU.yap(46,58,.9,-28,'#3F7A4F');
 o+=GU.lola(78,40,.8,5,'sariq')+GU.lola(52,58,.84,-8,'qizil')+GU.lola(31,52,.66,-22,'shaftoli')+GU.lola(107,62,.7,22,'qizil');
 o+=GU.moy(92,72,.74,0)+GU.moy(26,84,.68,12)+GU.moy(70,58,.62,0)+GU.yap(66,120,.95,-70,'#5E9A5C')+GU.yap(68,120,.95,72,'#7DB36E')+GU.yap(36,112,.7,-110,'#3F7A4F')+GU.yap(98,110,.7,112,'#3F7A4F');
 o+=GU.atir(105,92,.6,0,'shaftoli')+GU.pion(45,86,.86,-8)+GU.pion(85,97,.82,14,'oq')+GU.atir(63,108,.72,0,'qizil')+GU.besh(33,107,.62,0,'oq')+GU.besh(96,118,.56,20,'pushti')+GU.besh(70,82,.5,0,'pushti');
 /* guldon */
 o+='<clipPath id="hbk"><path d="'+B+'"/></clipPath>'+P(B,'#FBF6EA',2.6)+'<g clip-path="url(#hbk)" stroke="none">'+
  '<path d="M40 128C55 132 77 132 92 128V134C77 138 55 138 40 134Z" fill="#2C5FB8"/><path d="M40 137.500C55 141 77 141 92 137.500" fill="none" stroke="#38A6A5" stroke-width="2"/>'+
  '<path d="M20 150C50 160 82 160 112 150V154.500C82 164.500 50 164.500 20 154.500Z" fill="#38A6A5"/><path d="M20 158.500C50 168.500 82 168.500 112 158.500" fill="none" stroke="#2C5FB8" stroke-width="1.300"/><path d="M20 188C50 197 82 197 112 188V193C82 202 50 202 20 193Z" fill="#2C5FB8"/><path d="M20 184.500C50 193.500 82 193.500 112 184.500" fill="none" stroke="#38A6A5" stroke-width="1.300"/><path d="M30 200C50 205 82 205 102 200V212H30Z" fill="#38A6A5"/>'+
  /* anor va islimiy */
  '<g fill="none" stroke="#2C5FB8" stroke-width="1.500"><path d="M66 184C58 184 52 180 50 174C48 168 42 168 40 172C38.500 176 42 178 44 176M66 184C74 184 80 180 82 174C84 168 90 168 92 172C93.500 176 90 178 88 176"/></g><path d="M66 169C60 169 57.500 173 57.500 177C57.500 181.500 61 184.500 66 184.500C71 184.500 74.500 181.500 74.500 177C74.500 173 72 169 66 169Z" fill="#C8433B"/><path d="M66 169.500L62.500 164.800L66 166.500L69.500 164.800Z" fill="#C8433B"/><path d="M63 174.500h.1M66 177.500h.1M69 174.500h.1M63 180.500h.1M69 180.500h.1" stroke="#FBF6EA" stroke-width="1.900" stroke-linecap="round"/>'+
  '<path d="M52 178C48 180 46 183 46.500 186C50 185 52 182 52 178ZM80 178C84 180 86 183 85.500 186C82 185 80 182 80 178ZM54 171C53 167 55 165 58 164.500C58.500 168 57 170.500 54 171ZM78 171C79 167 77 165 74 164.500C73.500 168 75 170.500 78 171Z" fill="#38A6A5"/><path d="M45 158h.1M56 160.500h.1M76 160.500h.1M87 158h.1" stroke="#C8433B" stroke-width="0" stroke-linecap="round"/>'+
  '<path d="M76 116C76 128 73 134 78 142C90 150 95 164 91 178C88 190 78 196 78 212H110V116Z" fill="#1E0A28" opacity=".15"/></g>'+hi('M41.500 165C39.500 171 40 177 43 183',.95,2.4)+hi('M55 121C56 126 58.500 130 59.500 134',.9,1.6);
 o+=P('M50 114.500C56 112.500 76 112.500 82 114.500C84 115.500 84 119 82 120C76 122 56 122 50 120C48 119 48 115.500 50 114.500Z','#FBF6EA',2.2)+'<path d="M52 117.300C58 118.700 74 118.700 80 117.300" fill="none" stroke="#2C5FB8" stroke-width="1.400"/>'+GU.yap(74,117,.5,140,'#7DB36E')+GU.yap(56,117,.46,-145,'#5E9A5C');
 return sv('hb-kz',132,216,o)}

/* ---- shkaf ---- */
/* karnizdagi bo'yama islimiy: bitta novda, ikki xil gul; o'ng yarmi ko'zgudagidek takrorlanadi */
var NQ=0;
function islim(w,h,c){var id='nq'+(++NQ),y=h/2,o='<path d="M0 '+y+'C12 '+(y-13)+' 24 '+(y-13)+' 36 '+y+'S60 '+(y+13)+' 72 '+y+'" fill="none" style="stroke:var(--hb-ol)" stroke-width="2"/>';
 function L(x,Y,r,f,s){return '<path transform="translate('+x+' '+Y+') rotate('+r+') scale('+(s||1)+')" d="M0 0C-3.500 -2.500 -4 -8 0 -13C4 -8 3.500 -2.500 0 0Z" style="fill:'+f+'" stroke="none"/>'}
 function F(x,Y,s,a,b){var q='',i;for(i=0;i<6;i++)q+='<path transform="rotate('+i*60+')" d="M0 0C-4 -2.500 -4 -7.500 0 -8.500C4 -7.500 4 -2.500 0 0Z" style="fill:'+a+'"/>';return '<g transform="translate('+x+' '+Y+') scale('+s+')" stroke="none">'+q+'<circle r="2.300" style="fill:'+b+'"/></g>'}
 o+=L(8,y-6,35,'var(--hb-fz)')+L(30,y-6,-30,'var(--hb-fz)')+L(9,y-7,150,'var(--hb-ol)',.7)+L(44,y+6,145,'var(--hb-fz)')+L(66,y+6,-145,'var(--hb-fz)')+L(63,y+7,30,'var(--hb-ol)',.7)+L(28,y-8,20,'var(--hb-ol)',.62)+F(18,y+3.500,.98,'#FFF3DC','#E2566E')+F(54,y-3.500,.98,'#F6A6BC','#FFF3DC')+F(36,y,.36,'#FFF3DC','#FFF3DC')+F(0,y,.36,'#FFF3DC','#FFF3DC')+F(72,y,.36,'#FFF3DC','#FFF3DC');
 return '<svg class="hb-is '+(c||'')+'" height="'+h+'" aria-hidden="true"><defs><pattern id="'+id+'" width="72" height="'+h+'" patternUnits="userSpaceOnUse"'+(w?' x="'+w+'"':'')+'>'+o+'</pattern></defs><rect width="100%" height="100%" fill="url(#'+id+')"/></svg>'}
function tepa(){return '<div class="hb-tp"><i class="hb-t1"></i><i class="hb-t2">'+islim(0,28,'l')+islim(0,28,'r')+'</i><i class="hb-t3"></i>'+toj()+'</div>'}
/* karniz o'rtasi: zarhal hoshiyada sallagul va barglar */
function toj(){var o=P('M75 1C62 1 56 7 44 7C32 7 27 13 22 23C27 33 32 39 44 39C56 39 62 45 75 45C88 45 94 39 106 39C118 39 123 33 128 23C123 13 118 7 106 7C94 7 88 1 75 1Z','var(--brass)',2.4)+P('M75 5.500C63 5.500 57 11 45 11C36 11 31 15 27.500 23C31 31 36 35 45 35C57 35 63 40.500 75 40.500C87 40.500 93 35 105 35C114 35 119 31 122.500 23C119 15 114 11 105 11C93 11 87 5.500 75 5.500Z','#FFF3DC',1.6);
 o+=GU.yap(66,24,.72,-88,'#5E9A5C')+GU.yap(84,24,.72,88,'#5E9A5C')+GU.yap(64,20,.6,-62,'#7DB36E')+GU.yap(86,20,.6,62,'#7DB36E')+GU.yap(64,27,.6,-116,'#3F7A4F')+GU.yap(86,27,.6,116,'#3F7A4F')+GU.besh(52,23,.5,0,'oq')+GU.besh(98,23,.5,36,'oq')+GU.rez(39,23,.42,'#D2384A')+GU.rez(111,23,.42,'#D2384A')+GU.pion(75,23,.66,0);
 return sv('hb-uy',150,46,o)}
function ustun(c){var b=P('M2 2H28V8H2Z','var(--brass)',2.6)+P('M5 8H25C24 13 21 16 21 21H9C9 16 6 13 5 8Z','var(--brass2)',2.4)+P('M15 9C12 12 12 16 15 20C18 16 18 12 15 9Z','var(--brass)',1.8)+P('M7 21H23V26H7Z','var(--brass)',2.4)+hi('M6 4.700H20',.6,1.6),
  t=P('M7 2H23V7H7Z','var(--brass)',2.4)+P('M5 14C5 9 8 7 10 7H20C22 7 25 9 25 14Z','var(--brass2)',2.4)+P('M2 14H28V25H2Z','var(--brass)',2.6)+sh('M3.300 21H26.700V23.700H3.300Z')+hi('M6 17.200H19',.6,1.6);
 return '<i class="hb-us '+c+'">'+sv('hb-ub',30,28,b)+sv('hb-ut',30,27,t)+'</i>'}
function oyoq(){var l=P('M3 3H72V12H64C52 13 47 18 45 27C42 39 30 41 27 52C25 58 29 60 28 65C27 68 24 69 20 69H8C4 69 3 66 5 63C10 58 10 50 8 42C6 33 3 27 3 18Z','var(--lq)')+sh('M46 13C41 17 38 22 36 29C33 38 24 42 21 51C19 58 23 61 22 67.500C26 67.500 27 66 26.700 63C26 60 23.500 57 25.500 51.500C29 41 41 38 43.700 26C45 20 48 14 56 11.500Z',.22)+hi('M9 9V19C9 28 13 34 14 42',.35,2.4)+P('M3.500 64C5 60 8 58 12 58H24C27 58 29 61 28.500 65C28 68 25 69 21 69H8C4 69 2.500 67 3.500 64Z','var(--brass)',2.6)+hi('M9 62H18',.6,1.8);
 return '<div class="hb-oy2"><i class="hb-sy"></i><i class="hb-om"></i>'+sv('hb-oo',66,72,l)+sv('hb-oo r',66,72,l)+sv('hb-ox',116,34,P('M114 3C100 4 95 9 90 16C82 28 70 31 58 31C46 31 34 28 26 16C21 9 16 4 2 3Z','var(--lq)',0)+'<path d="M13 .8H103V4.800H13Z" stroke="none" style="fill:var(--lq)"/>'+P('M114 3C100 4 95 9 90 16C82 28 70 31 58 31C46 31 34 28 26 16C21 9 16 4 2 3')+P('M58 8C50 12 50 21 58 26C66 21 66 12 58 8Z','var(--brass)',2.2)+P('M48 17C42 11 36 11 32 13C35 20 42 21 48 17ZM68 17C74 11 80 11 84 13C81 20 74 21 68 17Z','var(--brass2)',2.2))+'</div>'}

/* ---- portretlar devori ---- */
/* gulqog'oz: devorga bosilgan mayda gulli naqsh */
function qogoz(){var id='nq'+(++NQ);return '<svg class="hb-gq" aria-hidden="true"><defs><pattern id="'+id+'" width="44" height="58" patternUnits="userSpaceOnUse"><g fill="none" style="stroke:var(--hb-g2)" stroke-width="1.500" stroke-linecap="round"><path d="M22 27V13M22 20C17 20 14 17 13.500 13C18 13 21 16 22 20ZM22 20C27 20 30 17 30.500 13C26 13 23 16 22 20Z"/><path d="M0 56V42M0 49C-5 49 -8 46 -8.500 42M0 49C5 49 8 46 8.500 42C4 42 1 45 0 49ZM44 56V42M44 49C39 49 36 46 35.500 42C40 42 43 45 44 49Z"/></g><g style="fill:var(--hb-g2)"><path d="M22 13C18 11 18 5 22 2.500C26 5 26 11 22 13ZM0 42C-4 40 -4 34 0 31.500C4 34 4 40 0 42ZM44 42C40 40 40 34 44 31.500C48 34 48 40 44 42Z"/><circle cx="22" cy="45" r="1.600"/><circle cx="0" cy="16" r="1.600"/><circle cx="44" cy="16" r="1.600"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#'+id+')"/></svg>'}
/* zarhal oval ramka: munchoq halqa, tepada bant, pastida gullar */
function ramka(){var o='',i,a,cx=86,cy=104,E=function(rx,ry,f,w,x){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" style="fill:'+(f||'none')+'"'+(w?' stroke-width="'+w+'"':' stroke="none"')+(x||'')+'/>'};
 function H(R,S,r,s,f){return '<path fill-rule="evenodd" d="M'+(cx-R)+' '+cy+'a'+R+' '+S+' 0 1 0 '+2*R+' 0a'+R+' '+S+' 0 1 0 '+(-2*R)+' 0ZM'+(cx-r)+' '+cy+'a'+r+' '+s+' 0 1 1 '+2*r+' 0a'+r+' '+s+' 0 1 1 '+(-2*r)+' 0Z" style="fill:'+f+'" stroke-width="2.400"/>'}
 o+='<path d="M86 14L58 44M86 14L114 44" fill="none" stroke-width="3.400"/><path d="M86 14L58 44M86 14L114 44" fill="none" stroke="#C93A52" stroke-width="1.300"/>';
 o+=H(66,78,49,61,'var(--brass)')+'<path d="M'+(cx+58)+' '+(cy-32)+'A65 77 0 0 1 '+(cx-44)+' '+(cy+56)+'A70 78 0 0 0 '+(cx+58)+' '+(cy-32)+'Z" fill="#8A4A0C" stroke="none" opacity=".28"/>'+E(57.500,69.500,'none',1.400,' stroke="#8A5A14"');
 for(i=0;i<40;i++){a=i*9;o+='<circle cx="'+n1(cx+Math.cos(gr(a))*61.500)+'" cy="'+n1(cy+Math.sin(gr(a))*73.500)+'" r="2.300" style="fill:var(--brass2)" stroke-width="1"/>'}
 o+='<path d="M'+(cx-53)+' '+(cy-8)+'A53 65 0 0 1 '+(cx-12)+' '+(cy-63)+'" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>'+E(49,61,'none',2.400);
 /* gullar */
 o+=GU.evk(42,166,-22,-58,-.26,5,.72)+GU.evk(58,178,52,8,-.16,5,.7)+GU.yap(36,158,.7,-70,'#3F7A4F')+GU.yap(62,176,.7,120,'#5E9A5C')+GU.mayda(40,164,.6,-52)+GU.lola(24,146,.52,-34,'sariq')+GU.moy(72,178,.6,0)+GU.besh(90,182,.52,0,'pushti')+GU.atir(29,156,.56,0,'qizil')+GU.pion(50,166,.76,-10)+GU.besh(30,175,.5,20,'oq')+GU.rez(100,183,.62)+GU.rez(18,166,.6);
 return sv('hb-rm',172,200,o)+sv('hb-bn',60,44,GU.bant(30,12,1,0))}
/* yonidagi kichik dumaloq ramkalar */
function kichik(w,s,l,x){return '<a class="hb-kr" href="#liga" aria-label="'+x+'">'+sv('hb-ks',92,104,'<path d="M46 6L28 24M46 6L64 24" fill="none" stroke-width="3"/><path d="M46 6L28 24M46 6L64 24" fill="none" stroke="#C93A52" stroke-width="1.100"/><circle cx="46" cy="58" r="41" style="fill:var(--brass)" stroke-width="2.400"/><path d="M80 40A39.500 39.500 0 0 1 21 88A46 46 0 0 0 80 40Z" fill="#8A4A0C" stroke="none" opacity=".26"/><circle cx="46" cy="58" r="36" fill="none" stroke="#8A5A14" stroke-width="1.200"/><circle cx="46" cy="58" r="32.500" style="fill:var(--card)" stroke-width="2.200"/><path d="M10.500 50A36.500 36.500 0 0 1 34 23.500" fill="none" stroke="#fff" stroke-width="1.800" opacity=".65"/><circle cx="46" cy="6" r="3.400" style="fill:var(--brass2)" stroke-width="1.800"/>'+(s||''))+w+'<b>'+l+'</b></a>'}
function ochil(){var A=K.all();return Object.keys(A).filter(function(i){return by[i]&&A[i].t}).sort(function(a,b){return A[b].t-A[a].t})}
/* oxirgi o'qilgan kun: bugun, kecha yoki sana */
function kun(t){var d=new Date(t),n=new Date(),q=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);return q<=0?'Bugun':q===1?'Kecha':d.getDate()+'-'+OYL[d.getMonth()].slice(0,3)}
/* oxirgi uch kitob: muqovasi, qalinligi va bandda osilgan kun yorlig'i */
function oxir(L){var A=K.all(),o='',i;if(!L.length)return '<div class="hb-ox3 bo"><a href="#katalog">Birinchi kitobni tanlash</a></div>';
 for(i=0;i<3;i++){var b=by[L[i]];if(!b)continue;o+='<a class="hb-o3" href="#k-'+b.i+'" aria-label="'+esc(b.t)+', '+kun(A[b.i].t)+'">'+'<span class="hb-yk">'+kun(A[b.i].t)+'</span>'+jild(b)+'<small>'+(fin(b.i)?'O\'qib bo\'lindi':(nowCh(b.i)+1)+'-bob')+'</small></a>'}return '<div class="hb-ox3">'+o+'</div>'}
function karta(u,L){var n=K.name(),d=u.created_at&&new Date(u.created_at),pro=K.isPro(),z=n.length>24?' u3':n.length>14?' u2':'',f=K.face(),p=LG.jami(),D=LG.dar(p);
 var g=og(),a0=LG.L[D][1],kr=LG.kerak(p);return '<div class="hb-dv'+(fresh>Date.now()-900?' yg':'')+'">'+(g?OG.xarita():qogoz())+'<div class="hb-gr">'+(g?OG:HK).kichik(LG.nish(D),'',LG.L[D][0],'Xonangiz: '+LG.L[D][0])+
  '<button class="hb-pt" data-rasm aria-label="'+(f?'Profil rasmini almashtirish':'Profil rasmini qo\'yish')+'"><span class="hb-su">'+(f?'<img src="'+esc(f)+'" alt="" referrerpolicy="no-referrer">':'<i>'+esc((n||'').trim().charAt(0).toUpperCase())+'</i>')+'</span>'+(g?OG:HK).ramka()+'<span class="hb-rs">'+(f?'Rasmni almashtirish':'Rasm qo\'yish')+'</span></button>'+
  (g?OG:HK).kichik('<span class="hb-bl'+(p>999?' k':'')+'">'+LG.son(p)+'</span>',g?(kr?(p-a0)/(p+kr[1]-a0):1):'','ball','To\'plagan ballingiz: '+p)+'</div>'+
  '<div id="hb-ts" class="hb-ts"></div><div class="hb-lt"><i></i><h1 class="'+z.trim()+'">'+(n?esc(n):'Kitobxon')+'</h1><i class="r"></i></div>'+
  (d&&!isNaN(d)||pro?'<p class="hb-sn">'+[d&&!isNaN(d)?d.getFullYear()+'-yil '+OYL[d.getMonth()]+'dan beri kitobxon':'',pro?'Pro yoniq':''].filter(Boolean).join(', ')+'</p>':'')+'<button class="hb-oz" data-oy>'+(K.jins()?'Ism va ko\'rinishni almashtirish':'Profilingizni to\'ldiring')+'</button>'+oxir(L)+'</div>'}
var HK={kichik:kichik,ramka:ramka};
function varaq(){return '<div class="hb-dv kir">'+qogoz()+'<div class="hb-ka">'+sv('hb-gb',300,64,GU.evk(150,34,-118,8,.16,8,.78)+GU.evk(150,34,118,8,-.16,8,.78)+GU.yap(122,30,.8,-70)+GU.yap(178,30,.8,70)+GU.moy(106,34,.62,0)+GU.moy(194,34,.62,0)+GU.besh(84,40,.56,0,'pushti')+GU.besh(216,40,.56,0,'pushti')+GU.atir(127,34,.72,0,'qizil')+GU.atir(173,34,.72,0,'shaftoli')+GU.pion(150,30,.96,0))+'<h1 id="lgh">'+(L0.y?'Hisob ochish':'Hisobga kirish')+'</h1><div id="lg">'+lgn()+'</div></div></div>'}

/* ---- so'zlar qutisi ---- */
var W={k:'',l:[],i:0,c:null},no=0,fresh=0;
function sozlar(){var A=K.all(),l=[];Object.keys(A).forEach(function(b){if(!by[b])return;var k=A[b].k||{};Object.keys(k).forEach(function(c){(k[c].x||[]).forEach(function(e){if(e&&e[0]&&e[1])l.push([b,+c,0,e[0],e[1]])});(k[c].w||[]).forEach(function(i){l.push([b,+c,1,i])})})});return l}
function yig(){var l=sozlar(),k=l.length+'|'+(K.user()||{}).id;if(k!==W.k){for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=l[i];l[i]=l[j];l[j]=t}W={k:k,l:l,i:0,c:null}}return l.length}
function yoz(c){return '<b lang="en">'+esc(c[0])+'</b><span>'+esc(c[1])+'</span><small>'+esc(c[2])+'</small>'}
/* shisha banka: ichida lentali o'ralgan qog'ozlar, soni o'rganilgan so'zlarga qarab */
var BR=[[34,132,-8],[58,136,6],[82,131,-14],[45,117,12],[72,118,-6],[32,103,-20],[58,102,4],[84,103,18],[44,88,-10],[72,88,14],[33,74,8],[58,74,-12],[83,75,-4],[46,61,16],[72,61,-8]],BC=['#C93A52','#38A6A5','#E0A02E','#8A63BE','#5E9A5C'];
function banka(n){var k=n?Math.max(2,Math.min(BR.length,Math.ceil(n/3))):0,o='<ellipse cx="58" cy="153" rx="48" ry="4.500" fill="#1E0A28" stroke="none" opacity=".25"/>',B='M30 36C29 44 13 47 13 62V134C13 145 20 150 31 150H85C96 150 103 145 103 134V62C103 47 87 44 86 36Z',i;
 o+='<path d="'+B+'" fill="#E4F6F1" stroke="none" opacity=".62"/>';
 for(i=0;i<k;i++){var e=BR[i],c=BC[i%5];o+='<g transform="translate('+e[0]+' '+e[1]+') rotate('+e[2]+')"><path d="M-12.500 -6H11C14 -6 15 -3 15 0C15 3 14 6 11 6H-12.500C-15.500 6 -16.500 3 -16.500 0C-16.500 -3 -15.500 -6 -12.500 -6Z" fill="#FFF3D6" stroke-width="1.800"/><path d="M11 -6C8.500 -5 8.500 5 11 6C14 6 15 3 15 0C15 -3 14 -6 11 -6Z" fill="#EBD3A0" stroke-width="1.400"/><path d="M11.500 -2.500C10 -1.500 10.200 2 12 2" fill="none" stroke="#A57F43" stroke-width="1.100"/><path d="M-12 4H8" stroke="#D9BE8A" stroke-width="1.600"/><path d="M-4 -6.300C-5.500 -2 -5.500 2 -4 6.300H0C-1.500 2 -1.500 -2 0 -6.300Z" fill="'+c+'" stroke-width="1.300"/></g>'}
 o+='<path d="'+B+'" fill="none" stroke-width="2.600"/><path d="M20 66V126C20 134 21 139 25 142" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/><path d="M27 60V84" fill="none" stroke="#fff" stroke-width="2.200" opacity=".7"/><path d="M97 70V132C97 138 95 141 92 143" fill="none" stroke="#7DB7AA" stroke-width="2.200" opacity=".7"/>';
 /* og'zi, mato qopqoq va ip */
 o+=P('M24 33H92V39H24Z','#CFEDE6',2.200)+P('M23 33C15 36 9 33 6 28C13 25 17 20 21 13C31 5 85 5 95 13C99 20 103 25 110 28C107 33 101 36 93 33C88 37 82 32 77 34C72 37 66 32 60 34C54 37 48 32 42 34C36 37 28 36 23 33Z','#F6E3C4',2.400)+'<path d="M21 13C31 18 85 18 95 13M33 9C30 17 28 25 24 33M46 7.500C45 16 44 25 42 34M60 7V34M73 7.500C74 16 75 25 77 34M85 9.500C87 17 90 25 93 33" fill="none" stroke="#D98A8F" stroke-width="1.200"/>'+
  '<path d="M20 28C34 33 82 33 96 28" fill="none" stroke-width="4.600"/><path d="M20 28C34 33 82 33 96 28" fill="none" stroke="#C93A52" stroke-width="2"/>'+GU.bant(58,31,.44,0)+GU.moy(40,12,.46,0)+GU.besh(54,9,.42,0,'pushti')+GU.yap(30,12,.42,-80);
 return sv('hb-bk',116,160,o)}
/* yozuvli o'rama: tepasi va pasti o'ralgan qog'oz */
function rol(c){return '<svg class="hb-rl '+c+'" viewBox="0 0 220 20" preserveAspectRatio="none" aria-hidden="true"><path d="M8 2H212C217 2 219 6 219 10C219 14 217 18 212 18H8C3 18 1 14 1 10C1 6 3 2 8 2Z" fill="#F4E0B4"/><path d="M4 13H216" stroke="#D2B27A" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="M8 5.500H205" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" opacity=".8"/><path d="M8 2H212C217 2 219 6 219 10C219 14 217 18 212 18H8C3 18 1 14 1 10C1 6 3 2 8 2Z" fill="none" style="stroke:var(--line)" stroke-width="2.200" vector-effect="non-scaling-stroke"/></svg>'}
function quti(n){var s=W.c?yoz(W.c):n?'<i class="q1"></i><i class="q2"></i>':'<span class="yo">Kitobda bosgan so\'zlaringiz shu '+(og()?'qog\'ozga yoziladi':'bankaga yig\'iladi')+'.</span>',more=n>1,T=n?'button':'div';
 return '<'+T+' class="hb-qu'+(more?' bo':'')+'"'+(n?' data-soz aria-label="Keyingi so\'z"'+(more?'':' disabled'):'')+'><span class="hb-bj">'+(og()?OG.mashinka():banka(n))+'<span class="hb-bs">'+(n?LG.son(n)+' ta so\'z':'So\'zlar')+'</span></span><span class="hb-or"><span class="hb-sz" aria-live="polite">'+s+'</span>'+(og()?'':rol('t')+rol('p'))+'</span></'+T+'>'}
function olin(n,cb){var e=W.l[W.i%W.l.length];if(!e)return;W.i++;var b=by[e[0]],s=short(b)+', '+(e[1]+1)+'-bob';if(!e[2]){cb([e[3],e[4],s]);return}
 K.chapter(e[0],e[1],b.v).then(function(c){var g=c&&c.gloss&&c.gloss[e[3]];if(!g)throw 0;cb([g.t,g.uz,s])}).catch(function(){if(n>0)olin(n-1,cb);else cb(null)})}
function soz(first){var e=document.querySelector('[data-soz] .hb-sz'),q=++no,RMo=matchMedia('(prefers-reduced-motion:reduce)').matches,t0=Date.now();if(!e)return;if(first&&W.c)return;if(!first)e.parentNode.classList.add('tu');
 olin(4,function(c){setTimeout(function(){if(q!==no||!e.isConnected)return;if(c){W.c=c;e.innerHTML=yoz(c)}else if(first)e.innerHTML='<span class="yo">So\'zni ko\'rish uchun internet kerak.</span>';e.parentNode.classList.remove('tu')},first||RMo?0:Math.max(0,230-(Date.now()-t0)))})}

/* ---- kitoblar ---- */
function lum(h){h=h.replace('#','');return [0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(a,v,i){return a+v*[.2126,.7152,.0722][i]},0)}
function farq(a,b){a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
/* kitobning qalinligi boblar soniga qarab: 5 bobli hikoya yupqa, 96 bobli roman qalin */
function qal(b){return Math.round(17+45*Math.pow(Math.min(1,Math.max(0,b.n-4)/92),.62))}
function kitob(i){var b=by[i],k=b.k||[],f=/^#[0-9a-f]{6}$/i.test(k[0]||'')?k[0]:'#6F45C9',a=/^#[0-9a-f]{6}$/i.test(k[1]||'')?k[1]:'',s=hs(i),
  t=a&&farq(f,a)>=4.5?a:lum(f)>.34?'#2B1B3D':'#FFF5DC',z=a&&farq(f,a)>=1.7?a:lum(f)>.34?'#2B1B3D':'#E9C46A',n=short(b),h=Math.round(136+(b.h-1.33)*110+(s%9)),w=n.length>20&&n.indexOf(' ')>0?Math.max(48,qal(b)):qal(b),h=Math.max(h,n.indexOf(' ')<0||w<46?Math.min(184,Math.round(n.length*8+68)):0),fs=Math.min(16.5,(h-64)/(n.length*.66)),two=fs<12.5&&n.indexOf(' ')>0,p=part(i),fn=fin(i);
 if(two){fs=Math.min(14.5,(h-54)/(Math.max(n.length*.61,8)*.56));if(w<fs*2.3+10){two=0;fs=Math.max(10,Math.min(16.5,(h-64)/(n.length*.66)))}}
 return '<a class="hb-ki n'+(s%4)+(fn?' tm':'')+'" href="#k-'+i+'" style="--bh:'+h+'px;--bw:'+w+'px;--bg:'+f+';--bt:'+t+';--bz:'+z+'" aria-label="'+esc(b.t)+', '+(fn?'o\'qib bo\'lingan':(nowCh(i)+1)+'-bobda')+'">'+(!fn&&p>0?'<i class="le" style="--le:'+Math.round(7+p*17)+'px"></i>':'')+'<span class="mu"><em style="font-size:'+Math.max(10,fs).toFixed(1)+'px"'+(two?' class="ik"':'')+'>'+esc(n)+'</em></span></a>'}
/* kitob kam bo'lsa ularni ushlab turadigan mis tirgak: chinor bargi */
function tirgak(){return sv('hb-tr',58,92,P('M4 90V8C4 4 6 3 9 3C12 3 14 4 14 8V76H50C54 76 55 79 55 83V90Z','var(--brass2)',2.8)+'<path d="M14 72C26 66 32 58 34 44" fill="none" stroke-width="7"/><path d="M14 72C26 66 32 58 34 44" fill="none" stroke="var(--brass)" stroke-width="3"/>'+P('M34 50C28 52 23 50 20 45C24 45 25 43 24 40C19 39 16 35 16 29C21 32 24 31 26 28C25 22 28 16 35 12C41 17 43 23 41 29C44 32 48 32 52 29C52 36 49 40 44 41C43 44 45 46 48 46C45 51 40 52 34 50Z','var(--brass)',2.6)+'<path d="M34 49C35 40 35 30 35 20M34.500 42C30 40 26 36 23 34M34.500 42C39 40 43 37 46 34" fill="none" stroke="#8A5A14" stroke-width="1.800"/>'+hi('M8 9V60',.6,2))}
function tokcha(L){var A=K.all(),c=0;L.forEach(function(i){c+=(A[i].done||[]).length});
 return '<div class="hb-to"><div class="hb-qt" tabindex="-1">'+(L.length?L.map(kitob).join('')+(L.length<18?og()?OG.apparat():tirgak():''):'<a class="hb-tx" href="#katalog"><b>Kitob tanlash</b><span>O\'qigan kitoblaringiz shu yerga teriladi.</span></a>')+'</div><div class="hb-la">'+(L.length?'<span class="hb-yo"><b>'+L.length+' ta kitob'+(c?', '+c+' ta bob':'')+'</b></span>':'')+'</div></div>'}

/* ---- g'aladonlar ---- */
var HQ=sv('hb-hq',34,30,'<path d="M5 8C5 20 9 26 17 26C25 26 29 20 29 8" fill="none" stroke-width="7.400"/><path d="M5 8C5 20 9 26 17 26C25 26 29 20 29 8" fill="none" stroke="var(--brass)" stroke-width="3"/>'+P('M1.500 7A4 4 0 0 1 9.500 7A4 4 0 0 1 1.500 7ZM24.500 7A4 4 0 0 1 32.500 7A4 4 0 0 1 24.500 7Z','var(--brass2)',2.2));
function galadon(h,t,s,x){var q=og()?OG.HQ:HQ;return '<a class="hb-ga" href="'+h+'"'+(x||'')+'><span class="hb-gf">'+q+'<span><b>'+t+'</b><small>'+s+'</small></span>'+q+'</span></a>'}
/* WordDrop ta'mirda: Pro va WordDrop g'aladonlari o'rnida bitta qulflangani turadi, yopiq saytga olib bormaydi */
function muddat(){var y=K.yopiq(),t=y&&y.until?new Date(y.until):null;return t&&t>Date.now()?t.getDate()+'-'+OYL[t.getMonth()]:''}
function tamir(u,pro){var q=muddat(),z=og()?OG.HQ:HQ;return '<div class="hb-ga yo"><span class="hb-gf">'+z+'<span><b>WordDrop ta\'mirda</b><small>'+(q?q+'gacha yopiq':'Vaqtincha yopiq')+(pro?'. Pro bu yerda ishlayveradi':u?'. Pro sotuvi ham o\'shanda ochiladi':'. Hisobingiz bu yerda ishlaydi')+'</small></span>'+z+'</span></div>'}
function ligaS(u){if(u&&(K.sov().yutuq||[]).some(function(y){return y.h==='kutmoqda'}))return'Siz haftalik sovg\'a yutdingiz';var k=LG.kerak(LG.jami());return u&&k?k[0]+' uchun yana '+LG.son(k[1])+' ball':'Kim ko\'p o\'qiyotganini ko\'ring'}
function html(){var u=K.user(),L=ochil(),n=yig(),pro=K.isPro(),bor=u||L.length||n,g=og(),d=new Date(),ad=u&&K.sov().admin;
 return '<div class="hb'+(u?'':' me')+(g?' og':'')+'"><div class="hb-xo"><div class="hb-us0">'+(g?OG.taqvim(d,OYL[d.getMonth()],HAF[d.getDay()]):taqvim())+'<button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button>'+(g?OG.samolyot():koza())+'</div>'+(g?OG.tepa():tepa())+
  '<div class="hb-ta">'+(g?OG.ustun('l')+OG.ustun('r'):ustun('l')+ustun('r'))+'<div class="hb-ic'+(bor?'':' bir')+'"><div class="hb-no a">'+(u?karta(u,L):varaq())+'</div>'+
  (bor?'<div class="hb-no b">'+quti(n)+'</div><div class="hb-no c">'+tokcha(L)+'</div>':'')+
  '<div class="hb-gl'+((u&&!pro&&!K.yopiq())!==!!ad?' uch':' ik')+'">'+galadon('#liga','Kitobxonlar ligasi',ligaS(u))+(K.yopiq()?tamir(u,pro):(u&&!pro?galadon(PROU,'Pro\'ni ko\'rish','Hamma kitobning hamma bobi ochiladi',' target="_blank" rel="noopener"'):'')+galadon('https://worddrop.uz/app.html','WordDrop\'ni ochish','Xuddi shu hisob, tokcha va Pro'))+(ad?galadon('#boshqaruv','Haftalik sovrinlar','Sovg\'alar, tasdiqlash va bot balansi'):'')+'</div></div></div>'+(g?OG.oyoq():oyoq())+'</div>'+
  '<div class="hb-pl">'+(u?'<button class="hb-gi" data-exit aria-label="Hisobdan chiqish">'+(g?OG.belgi():gilam())+'</button>':'')+'<button class="hb-tv" data-tv aria-pressed="'+TV.on()+'">'+tvm()+'</button><p class="hb-qo"><a class="link" href="#qoidalar">Kutubxona qoidalari</a></p></div></div>'}
/* musiqa qutisi: ochiq bo'lsa kutubxonaning tovushlari yoniq, yopiq bo'lsa o'chiq */
function tvm(){if(og())return OG.radio();var o=TV.on(),s=sh('M10 101C10 96 108 96 112 101C108 107 14 107 10 101Z',.25);
 if(o)s+=P('M20 60L28 18H98L104 60Z','#8E3B2E',2.8)+P('M27 56L33 24H93L97 56Z','#F6C9CF',2)+'<path d="M36 33C42 29 46 37 52 33S62 37 68 33S78 37 84 33S90 34 92 32M34 45C40 41 45 49 51 45S63 49 69 45S80 49 86 45S92 46 95 44" fill="none" stroke="#D9808F" stroke-width="1.600"/>'+P('M56 24C56 18 70 18 70 24Z','var(--brass)',2);
 else s+=P('M14 62L20 48H104L110 62Z','#A9493A',2.8)+hi('M24 53H78',.4,2);
 if(o)s+=P('M22 60L28 52H96L102 60Z','#5B2333',2.2)+P('M34 58C34 50 60 50 60 58Z','var(--brass)',2)+'<path d="M38 56V52M43 55V51M48 55V51M53 56V52" stroke-width="1.300"/>'+P('M66 57H92V54H66Z','#CFC6DC',1.600)+'<path d="M71 54V57M76 54V57M81 54V57M86 54V57" stroke-width="1.200"/><g class="hb-rs2">'+GU.yap(62,46,.5,-150)+GU.atir(62,38,.62,0,'pushti')+'</g>';
 s+=P('M12 60H112V98H12Z','#A9493A',3)+sh('M13.500 90H110.500V96.500H13.500Z',.22)+hi('M17 65H86',.4,2)+'<path d="M20 68H104V90H20Z" fill="none" stroke="#F2C14E" stroke-width="1.800"/>'+GU.yap(50,79,.46,-88)+GU.yap(74,79,.46,88)+GU.besh(62,79,.56,0,'oq')+GU.rez(38,79,.4)+GU.rez(86,79,.4)+P('M16 98H26V103H16ZM98 98H108V103H98Z','var(--brass)',2)+P('M112 76H121V82H112Z','var(--brass)',2)+'<path d="M121 79V64" stroke-width="5.500"/><path d="M121 79V64" stroke="#F2C14E" stroke-width="2"/>'+P('M121 64a4.500 4.500 0 1 1 .1 0Z','#D2384A',2);
 if(o)s+='<g class="hb-nt" fill="#2B1B3D" stroke="none"><path d="M108 30V12L120 9V26A5 4 0 1 1 117.500 22.500V14L110.500 16V31A5 4 0 1 1 108 27.500Z" style="fill:var(--text)"/><path d="M12 38V22L14.500 21.500C15 26 20 26 19 32C18 29 15.500 28 14.500 28V38.500A5 4 0 1 1 12 35Z" style="fill:var(--text)"/></g>';
 return sv('hb-tq2',132,110,s)+'<span>'+(o?'Tovush yoniq':'Tovush o\'chiq')+'</span>'}
/* eshik oldidagi to'qilgan gilamcha: chiqish */
function gilam(){var i,o='',q='';for(i=0;i<13;i++){o+='M'+(27-i*1.25)+' '+(6+i*4)+'l-8 1.500';q+='M'+(233+i*1.25)+' '+(6+i*4)+'l8 1.500'}
 return sv('hb-gs',260,64,sh('M12 60L250 60L254 63.500H8Z',.25)+'<path d="'+o+q+'" fill="none" stroke-width="4.600"/><path d="'+o+q+'" fill="none" stroke="#F3DDB0" stroke-width="1.500"/>'+P('M28 4H232L249 58H11Z','#D9A865')+'<path d="M35 10H225L239 52H21Z" fill="none" stroke="#B4473A" stroke-width="4"/><path d="M40 16H220L231 46H29Z" fill="none" stroke="#2F6F78" stroke-width="2"/><path d="M34 22H226M32 28H228M30 34H230M29 40H231" fill="none" stroke="#8A5A24" stroke-width="1" opacity=".28"/>'+sh('M13 52L11 57H249L247 52Z',.16)+'<text x="130" y="38" text-anchor="middle" stroke="none" class="hb-gt" fill="#2B1B3D">Hisobdan chiqish</text>')}
function go(){soz(1);if(K.user()){var s0=K.sov(),a0=ligaS(1)+!!s0.admin;K.sovrin().then(function(s){if(cur==='hisob'&&ligaS(1)+!!s.admin!==a0)calm()})}if(fresh&&fresh>Date.now()-900)setTimeout(function(){fresh=0},1000)}
return{koza:koza,html:html,go:go,muddat:muddat,oyoq:oyoq,tvm:tvm,hs:hs,soz:function(){soz(0)},yangi:function(){fresh=Date.now()}}})();
