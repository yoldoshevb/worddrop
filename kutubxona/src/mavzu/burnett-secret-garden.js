/* The Secret Garden: qizilto'sh devor bo'ylab yo'l ko'rsatadi, bog' qishdan kuzgacha kitob bilan birga o'zgaradi */
(function(){
/* === kitob ichi: chizmalar === */
var RB='M80 27C80 17 72 10 62 11C53 12 48 18 44 26C39 34 28 41 20 51C17 55 19 60 25 62C32 68 44 73 55 72C70 71 81 61 83 47C84 40 80 35 80 27Z';
var LF='M0 0C-2.500 -1.500 -7 1.500 -10 -1.500C-8.500 -4 -9 -6.500 -12 -9.500C-8.500 -10.500 -6 -9.800 -4.200 -11.500C-3.400 -15 -1.200 -18 0 -22C1.200 -18 3.400 -15 4.200 -11.500C6 -9.800 8.500 -10.500 12 -9.500C9 -6.500 8.500 -4 10 -1.500C7 1.500 2.500 -1.500 0 0Z';
function RDEFS(){return ''+
 '<g id="iv" stroke-linejoin="round" stroke-linecap="round"><path d="'+LF+'" stroke="#2B1B3D" stroke-width="2.200" style="fill:var(--lf)"/><path d="M0 -1V-17M0 -5L-6.500 -7M0 -5L6.500 -7" fill="none" stroke-width="1.300" style="stroke:var(--lfv)"/></g>'+
 '<g id="iv2" stroke-linejoin="round" stroke-linecap="round"><path d="'+LF+'" stroke="#2B1B3D" stroke-width="2.200" style="fill:var(--lf2)"/><path d="M0 -1V-17M0 -5L-6.500 -7M0 -5L6.500 -7" fill="none" stroke-width="1.300" style="stroke:var(--lfv)"/></g>'+
 /* atirgul: beshta tashqi gulbarg, ichida o'ralgan o'rtasi */
 '<g id="rs" stroke="#2B1B3D" stroke-linejoin="round" stroke-linecap="round"><path d="M-3.500 -12.500C1 -15.500 7 -14 8.500 -9.500C13 -9 15 -3.500 12.500 0.500C14.500 5 11.500 10 7 10C4.500 14 -2 14.500 -5 11C-10 12 -14 7.500 -12.500 3C-15.500 -0.500 -14 -6.500 -9.500 -8C-9 -10.500 -6 -13 -3.500 -12.500Z" stroke-width="2.300" style="fill:var(--rs)"/><path d="M-9.500 -8C-7 -8.500 -5 -7.500 -4 -6M8.500 -9.500C8.800 -7.500 8 -5.500 6.500 -4.500M12.500 0.500C11 2.500 9 3 7 2.500M-5 11C-5.500 9 -4.500 7.500 -3 7M-12.500 3C-10.500 4 -8.500 3.500 -7 2" fill="none" stroke-width="1.500"/><path d="M0 -7.500C4.500 -8 8 -4.500 7.500 0C7.500 4.500 4 7.500 0 7.500C-4.500 7.500 -7.800 4 -7.500 0C-7.500 -4 -4.500 -7.300 0 -7.500Z" stroke-width="1.600" style="fill:var(--rs2)"/><path d="M-4.500 1C-4 4 1.500 5 4 2C6 -1 3 -5 0 -4.500C-3 -4 -3 0 -0.500 0.800C1.500 1.200 2 -1 1 -1.800" fill="none" stroke-width="1.500"/></g>'+
 /* zangori-siyohrang g'unafsha gul (klematis): olti gulbarg */
 '<g id="cl" stroke="#2B1B3D" stroke-linejoin="round" stroke-linecap="round">'+[0,60,120,180,240,300].map(function(a){return '<path d="M0 -1C-5 -4 -5.500 -10 0 -15C5.500 -10 5 -4 0 -1Z" transform="rotate('+a+')" stroke-width="2.200" style="fill:var(--cl)"/><path d="M0 -4V-11" transform="rotate('+a+')" fill="none" stroke-width="1.200" style="stroke:var(--cl2)"/>'}).join('')+'<circle r="3.600" fill="#FFE28A" stroke-width="1.700"/></g>'+
 '<clipPath id="rbc"><path d="'+RB+'"/></clipPath>'}
/* qizilto'sh, o'ngga qaragan; oyoqlari (50,87) da turadi */
function robin(){return '<svg class="rob" viewBox="-6 -14 108 106" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
 '<g class="lg"><path d="M46 69L43.500 74.500L47 85.500M58 70L55.500 75.500L59 85.500" fill="none" stroke-width="3.400"/><path d="M47 85.500L55 86.500M47 85.500L53 89M47 85.500L49 89.500M47 85.500L40 87.500M59 85.500L67 86.500M59 85.500L65 89M59 85.500L61 89.500M59 85.500L52.500 87.500" fill="none" stroke-width="2.400"/></g>'+
 '<path class="tl" d="M27 49C19 51 8 56 -3 62L0 69.500C10 69 21 66 29 61Z" fill="#7A5236"/><path class="tl" d="M23 56L4 65" fill="none" stroke-width="1.600"/>'+
 '<path d="'+RB+'" fill="#A9744A" stroke="none"/><g clip-path="url(#rbc)" stroke="none"><path d="M20 58C32 58 48 60 60 50L90 40L88 80H20Z" fill="#FFF3DC"/><path d="M36 74C50 76 72 72 86 54L88 80H36Z" fill="#E6D0B4"/><path d="M68 6C58 13 55 24 56 34C57 46 60 57 68 61C76 62 84 56 90 46L88 10Z" fill="#9FB3C8"/><path d="M71 9C62 15 60 24 61 33C62 44 65 53 71 56C78 57 85 51 90 42L88 10Z" fill="#F0662F"/><path d="M71 56C78 57 85 51 90 42L88 38C84 46 78 51 69 52Z" fill="#CF4A1E"/><path d="M62 11C53 12 48 18 44 26L49 27C53 19 58 15 66 13Z" fill="#C48E60"/></g><path d="'+RB+'" fill="none"/>'+
 '<g class="wg"><path d="M55 35C58 42 56 51 47 56C37 61 24 62 11 63C17 57 24 52 30 46C37 39 46 32 55 35Z" fill="#8A5E3C"/><path d="M47 40C47 47 42 52 34 55M38 44C38 49 34 52 28 55" fill="none" stroke-width="1.800"/></g>'+
 '<g class="wf"><path d="M58 40C51 41 44 38 38 30C31 20 27 6 29 -10C36 -7 41 -2 44 3C46 1 48 1 50 2C52 8 54 13 57 18C60 25 61 33 58 40Z" fill="#8A5E3C"/><path d="M37 2C39 12 44 24 52 33M44 3C46 13 50 22 55 29" fill="none" stroke-width="1.800"/></g>'+
 '<g class="wd"><path d="M56 36C62 44 62 54 56 62C49 71 37 79 24 83C25 76 27 71 30 67C27 67 26 66 25 64C33 57 38 50 43 43C47 37 52 34 56 36Z" fill="#8A5E3C"/><path d="M50 44C49 54 42 64 32 71" fill="none" stroke-width="1.800"/></g>'+
 '<circle cx="71" cy="25" r="4.300" fill="#1C1128" stroke="none"/><circle cx="72.500" cy="23.400" r="1.500" fill="#fff" stroke="none"/>'+
 '<g class="b0"><path d="M80 24.500L91 28.500L80.500 31.500Z" fill="#4A3B45" stroke-width="2.200"/><path d="M80.500 28.300H88" fill="none" stroke-width="1.200"/></g><g class="b1"><path d="M80 23L91.500 20.500L81 28.500Z" fill="#4A3B45" stroke-width="2.200"/><path d="M81 29L89 35L80.500 33.500Z" fill="#4A3B45" stroke-width="2.200"/></g></svg>'}
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function n1(x){return Math.round(x*10)/10}
/* g'isht devor: qatorlar, choklar va har joyda tusi boshqacha g'ishtlar */
function bricks(x0,y0,w,h,r,bw,bh){var o='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" stroke="none" style="fill:var(--br)"/>',d='',a='',b='',y,x,i=0;
 for(y=y0;y<y0+h;y+=bh,i++){if(i)d+='M'+x0+' '+y+'h'+w;for(x=x0-(i%2?bw/2:0);x<x0+w;x+=bw){if(x>x0)d+='M'+x+' '+y+'v'+Math.min(bh,y0+h-y);var q=r(),l=Math.max(x,x0)+1,R=Math.min(x+bw,x0+w)-1,c=R>l?'M'+n1(l)+' '+(y+1)+'H'+n1(R)+'V'+Math.min(y+bh-1,y0+h)+'H'+n1(l)+'Z':'';if(q<.16)a+=c;else if(q>.86)b+=c}}
 return o+'<path d="'+a+'" stroke="none" style="fill:var(--br3)"/><path d="'+b+'" stroke="none" style="fill:var(--br4)"/><path d="'+d+'" fill="none" style="stroke:var(--br2)" stroke-width="1.700"/>'}
function coping(x0,x1,y,h,r){var o='',x=x0,w;while(x<x1){w=Math.min(x1-x,42+r()*16);if(x1-x-w<18)w=x1-x;o+='<path d="M'+n1(x)+' '+(y+1.5)+'q0 -1.500 1.500 -1.500h'+n1(w-3)+'q1.500 0 1.500 1.500v'+(h-1.5)+'h'+n1(-w)+'Z" style="fill:var(--cp)" stroke-width="2.400"/><path d="M'+n1(x+3)+' '+(y+h-2.3)+'h'+n1(w-6)+'" style="stroke:var(--cp2)" stroke-width="2.200"/>';x+=w}return o}
/* yalang'och bahor daraxti; gullari .pop guruhlarida */
function tree(x,y,h,r,at){var o='M'+x+' '+y+'L'+n1(x+1)+' '+n1(y-h*.5),T=[],s;
 [[-.62,.42,.30],[.55,.50,.32],[-.30,.60,.38],[.24,.66,.36],[0,.5,.5]].forEach(function(b,i){var bx=x+b[0]*h*.62+(r()-.5)*4,by=y-h*(b[1]+b[2]);o+='M'+n1(x+.6)+' '+n1(y-h*b[1])+'Q'+n1(x+b[0]*h*.18)+' '+n1(y-h*(b[1]+b[2]*.6))+' '+n1(bx)+' '+n1(by);T.push([bx,by,h*(.15+r()*.05)]);if(i<4)o+='M'+n1((x+bx)/2)+' '+n1((y-h*b[1]+by)/2-h*.03)+'l'+n1((b[0]>0?1:-1)*h*.14)+' '+n1(h*-.05)});
 s='<path d="'+o+'" fill="none" stroke-width="'+n1(Math.max(2.4,h*.05))+'" style="stroke:var(--tr)"/>';
 T.push([x-h*.16,y-h*.74,h*.17]);T.push([x+h*.17,y-h*.72,h*.16]);
 if(!SE)return s;return s+'<g stroke="none" class="sg" data-x="'+n1(at==null?x:at)+'">'+T.map(function(t,i){return '<g transform="translate('+n1(t[0])+' '+n1(t[1])+')"><g class="pop" style="--d:'+(i*60)+'ms"><circle r="'+n1(t[2])+'" style="fill:var(--bs)"/><circle cx="'+n1(-t[2]*.25)+'" cy="'+n1(-t[2]*.3)+'" r="'+n1(t[2]*.55)+'" style="fill:var(--bs2)"/></g></g>'}).join('')+'</g>'}
function lf(x,y,a,s,k,d){return '<g transform="translate('+n1(x)+' '+n1(y)+')"><g class="pop"'+(d!=null?' style="--d:'+d+'ms"':'')+'><use href="#'+k+'" transform="rotate('+Math.round(a)+') scale('+s.toFixed(2)+')"/></g></g>'}
/* tepadagi devor: W keng, 112 baland. sp = qizilto'sh qo'nadigan joylar */
function strip(W,nw){var r=rng(77),H=112,cy=60,x,i,o='',L='',C='',D=W-34,n=Math.max(12,Math.min(40,Math.round((W-140)/16))),sp=[],a=84,b=W-88;
 for(i=0;i<=n;i++)sp.push(n1(a+(b-a)*i/n));
 o+='<rect width="'+W+'" height="64" stroke="none" style="fill:var(--sk)"/><path d="M0 64V44C'+n1(W*.12)+' 36 '+n1(W*.24)+' 35 '+n1(W*.38)+' 42S'+n1(W*.7)+' 47 '+n1(W*.82)+' 39S'+W+' 37 '+W+' 41V64Z" stroke="none" style="fill:var(--sk2)"/>';
 var nt=Math.max(4,Math.round(W/84));for(i=0;i<nt;i++){x=(i+.5)*W/nt+(r()-.5)*16;o+=tree(n1(x),66,40+r()*14,r)}
 o+=bricks(0,cy+9,W,H-cy-9,r,25,10.5);
 o+='<path d="M0 '+(cy+11)+'H'+W+'" stroke-width="4" stroke="#1E0A28" opacity=".22"/>';
 /* yashirin eshik */
 o+='<path d="M'+(D-19)+' '+H+'V88a19 17 0 0 1 38 0V'+H+'Z" style="fill:var(--cp)" stroke-width="2.400"/><path d="M'+(D-13)+' '+H+'V89a13 12 0 0 1 26 0V'+H+'Z" style="fill:var(--dr)" stroke-width="2"/><path d="M'+(D-4.5)+' 78V'+H+'M'+(D+4.5)+' 78V'+H+'" stroke-width="1.400"/><circle cx="'+(D-8.5)+'" cy="101" r="2.400" fill="#FFD66B" stroke-width="1.400"/>';
 o+=coping(-3,W+3,cy,9,r);
 /* pechak novdalari */
 var st='M-4 88',k=0;for(x=0;x<W;x+=26,k++)st+='Q'+(x+7)+' '+(k%2?100:76)+' '+(x+22)+' '+(88+(k%2?-3:3));
 for(x=16;x<W-60;x+=38+r()*44){var dx=(r()-.5)*22;st+='M'+n1(x)+' 90C'+n1(x+dx+4)+' 82 '+n1(x-dx*.6)+' 74 '+n1(x+dx*.7)+' '+(cy+(r()<.6?1:7))}
 L+='<path d="'+st+'" fill="none" stroke-width="4"/><path d="'+st+'" fill="none" stroke-width="1.700" style="stroke:var(--vn)"/>';
 var step=(b-a)/n;for(i=-Math.ceil(a/step);i<=n+1;i++){x=a+step*i;if(x>W-62)break;var g='';
  for(k=0;k<3;k++)g+=lf(x+(r()-.5)*step*1.3,82+k*11+(r()-.5)*7,120+r()*120,.52+r()*.2,r()<.5?'iv':'iv2',k*70);
  if(r()<.4)g+=lf(x+(r()-.5)*8,cy+8+r()*3,150+r()*60,.5,'iv',160);
  if(SE&&(SE>1||(i&1)===0))g+='<g transform="translate('+n1(x+(r()-.5)*8)+' '+n1(80+r()*20)+')"><g class="pop" style="--d:260ms"><use href="#rs" transform="scale('+(.52+r()*.14).toFixed(2)+')"/></g></g>';
  L+='<g class="sg" data-x="'+n1(i<=0?0:x)+'">'+g+'</g>'}
 /* pastga osilgan novdachalar: varaq ustiga tushib turadi */
 var hang='';for(x=9;x<W;x+=16+r()*13){var h=5+r()*11;hang+='<g class="sw" style="--d:'+Math.round(x*3)+'ms;transform-origin:'+n1(x)+'px 108px"><g class="sg" data-x="'+n1(Math.min(x,b))+'">'+lf(x,H-3,176+(r()-.5)*40,.56,'iv2',0)+(h>9?lf(x+(r()-.5)*6,H+h-6,180+(r()-.5)*50,.6,'iv',120):'')+'</g></g>'}
 /* eshik ustidagi qalin parda: qishda ham yashil */
 var cu='';for(i=0;i<7;i++){x=D-21+i*7;cu+='<g class="ct1" style="--dx:'+(i<4?-12-i*2:12+(6-i)*2)+'px;--d:'+(i*40)+'ms">';for(k=0;k<4;k++)cu+='<use href="#'+((i+k)%2?'iv':'iv2')+'" transform="translate('+n1(x+(r()-.5)*4)+' '+n1(72+k*11+(i%2)*4)+') rotate('+Math.round(180+(r()-.5)*50)+') scale(.62)"/>';cu+='</g>'}
 /* ochilgan so'zlar guli: matndagi tartibi bilan */
 for(i=0;i<nw;i++){x=20+(W-100)*(i+.5)/nw;C+='<g transform="translate('+n1(x+(r()-.5)*4)+' '+n1(79+(i*37%23))+')"><g class="pop wf1" data-w="'+i+'"><use href="#cl" transform="rotate('+(i*23%60)+') scale(.66)"/></g></g>'}
 var S='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">';
 return{n:n,sp:sp,y:cy,h:H,html:S+o+'</svg>'+S+L+C+'<path d="M0 '+(H-1.5)+'H'+W+'"/>'+hang+'<g class="cu1">'+cu+'</g></svg>'}}
/* gulzor gullari. Har gul bitta boshdan chiziladi: g'unchada gulbarglar tik yig'ilgan, ochilganda o'z burchagiga yoyiladi.
   Burilish faqat CSS'da, (0,0) atrofida: transform atributi bor qismga CSS transform qo'yilmaydi */
function ptl(a,d,w,st){return '<path class="pt" style="--a:'+a+'deg;'+st+'" d="'+d+'" stroke-width="'+w+'"/>'}
function fan(n,off){var A=[],i,a;for(i=0;i<n;i++){a=off+i*360/n;a=((a+180)%360+360)%360-180;A.push(a)}return A.sort(function(x,y){return Math.abs(y)-Math.abs(x)||x-y})}
function sbk(A,d,w){return A.map(function(a){return '<path class="sb" style="--a:'+a+'deg;fill:var(--lf2)" d="'+d+'" stroke-width="'+w+'"/>'}).join('')}
var CUP='<path class="sf" d="M-6 1.500C-8.800 -2 -9.500 -6 -8.500 -9.500C-6 -7.800 -4 -5.500 -2.800 -2.800C-2.200 -5.200 -1.200 -7 0 -8.500C1.200 -7 2.200 -5.200 2.800 -2.800C4 -5.500 6 -7.800 8.500 -9.500C9.500 -6 8.800 -2 6 1.500C3.300 4.800 -3.300 4.800 -6 1.500Z" stroke-width="2" style="fill:var(--lf)"/>';
var FL=[
 /* atirgul */
 function(){return sbk([36,108,180,-108,-36],'M0 0C-5.500 -6 -4 -12.500 0 -17.800C4 -12.500 5.500 -6 0 0Z',1.7)+fan(5,0).map(function(a){return ptl(a,'M0 1C-6 -1 -10 -6 -8.500 -10.500C-7 -14.500 -2.500 -15.500 0 -13.500C2.500 -15.500 7 -14.500 8.500 -10.500C10 -6 6 -1 0 1Z',2.2,'fill:var(--rs)')}).join('')+
  '<g class="bcr"><path d="M0 -8C4.800 -8.500 8.400 -4.700 8 0C8 4.700 4.300 8 0 8C-4.700 8 -8.200 4.300 -8 0C-8 -4.300 -4.700 -7.800 0 -8Z" stroke-width="1.700" style="fill:var(--rs2)"/><path d="M-4.800 1C-4.300 4.200 1.600 5.300 4.200 2.100C6.300 -1 3.200 -5.300 0 -4.800C-3.200 -4.300 -3.200 0 -0.500 0.900C1.600 1.300 2.100 -1.100 1 -1.900M7.900 -1.500C7 -3.500 5.500 -5 4 -5.300M-7.500 2.700C-6.500 4.800 -4.500 6 -2.500 6.200" fill="none" stroke-width="1.500"/></g>'+
  '<g class="bc" style="fill:var(--rs)"><path d="M-6.500 0C-8.500 -6 -5.500 -13.500 .8 -18.500C6.500 -13.500 8.500 -6 6.500 0Z" stroke-width="2.200"/><path d="M.8 -18.500C-2.500 -13 -2 -8 3.500 -4M.8 -18.500C4.500 -14 4.800 -9.500 1.500 -6" fill="none" stroke-width="1.500"/></g>'+CUP},
 /* anemona: beshta keng gulbarg, qora o'rtasi */
 function(){return fan(5,0).map(function(a){return ptl(a,'M0 0C-8 -3 -10 -10.500 -5 -14.500C-3.200 -15.600 -1.200 -14.800 0 -13.800C1.200 -14.800 3.200 -15.600 5 -14.500C10 -10.500 8 -3 0 0Z',2,'fill:var(--an)')}).join('')+
  '<g class="bct"><path d="M0 -7.300V7.300M-7.300 0H7.300M-5.200 -5.200L5.200 5.200M-5.200 5.200L5.200 -5.200M-2.800 -6.800L2.800 6.800M2.800 -6.800L-2.800 6.800M-6.800 -2.800L6.800 2.800M-6.800 2.800L6.800 -2.800" stroke-width="1.300"/><circle r="4.200" fill="#2B1B3D" stroke="none"/><circle r="2" fill="#8E7BD6" stroke="none"/></g>'+
  '<g class="bc" style="fill:var(--an)"><path d="M-7 0C-9.500 -6 -7 -13.500 0 -17C7 -13.500 9.500 -6 7 0Z" stroke-width="2.200"/><path d="M0 -17C-4 -12 -4 -6 -2 -1M0 -17C4.500 -12.500 5 -7 3.500 -2" fill="none" stroke-width="1.500"/></g>'+
  '<path class="sf" d="M-7 1.500C-10 -1 -10.500 -5 -9.500 -8L-6.800 -5.200L-6 -9.500L-3.300 -5.500L-1.800 -9.800L0 -5.800L1.800 -9.800L3.300 -5.500L6 -9.500L6.800 -5.200L9.500 -8C10.500 -5 10 -1 7 1.500C3.500 4.500 -3.500 4.500 -7 1.500Z" stroke-width="2" style="fill:var(--lf2)"/>'},
 /* lola: yonidan ko'rinadi, gulkosachasi yo'q; tashqi gulbarglar ikki yonga og'adi */
 function(){var P='M0 9C-6.500 7.500 -8 1 -6 -5C-4.800 -9 -2.500 -12.500 0 -15C2.500 -12.500 4.800 -9 6 -5C8 1 6.500 7.500 0 9Z',L='M0 9.500C-7.500 9.500 -11 4 -10.500 -2C-10.200 -6.500 -8 -10.500 -5 -13.500C-1.500 -9 2.500 0 0 9.500Z',R='M0 9.500C7.500 9.500 11 4 10.500 -2C10.200 -6.500 8 -10.500 5 -13.500C1.500 -9 -2.500 0 0 9.500Z';
  return '<g class="tq" style="--a:-21deg;--sx:.5"><path d="'+P+'" stroke-width="2" style="fill:var(--tp2)"/></g><g class="tq" style="--a:21deg;--sx:.5"><path d="'+P+'" stroke-width="2" style="fill:var(--tp2)"/></g><g class="tq" style="--a:0deg;--sx:.6"><path d="'+P+'" stroke-width="2" style="fill:var(--tp)"/></g><g class="tq" style="--a:-19deg;--sx:.66"><path d="'+L+'" stroke-width="2.100" style="fill:var(--tp)"/></g><g class="tq" style="--a:19deg;--sx:.66"><path d="'+R+'" stroke-width="2.100" style="fill:var(--tp)"/><path d="M7.500 -5C8.200 -1 7 3.500 4.500 6" fill="none" stroke="#fff" stroke-width="1.600" opacity=".45"/></g>'},
 /* nargis: oltita gulbarg va to'q sariq karnaycha */
 function(){return fan(6,0).map(function(a){return ptl(a,'M0 0C-6.500 -4 -6 -11 0 -15.500C6 -11 6.500 -4 0 0Z',2,'fill:'+(Math.round(a/60)%2?'#FFD85C':'#FFE88F'))}).join('')+
  '<g class="bct"><path d="M5.800 0L7 2.500L4.500 3.800L4 6.500L1.200 5.900L-1.200 7L-3 5L-5.700 4.400L-5.400 1.600L-7 -0.700L-4.900 -2.600L-4.500 -5.400L-1.700 -5.300L0.500 -7L2.600 -5.100L5.400 -4.900L5.300 -2.100Z" stroke-width="1.900" fill="#F28C3A"/><circle r="2.600" stroke-width="1.200" fill="#C95F1E"/></g>'+
  '<g class="bc"><path d="M-4.500 1C-6.500 -5 -4.500 -12 .5 -17.500C5 -12 6.500 -5 4.500 1Z" stroke-width="2.100" fill="#FFE88F"/><path d="M.5 -17.500C5 -12 6.500 -5 4.500 1L1.500 1C3 -5 2.500 -11 .5 -17.500Z" stroke-width="1.500" fill="#FFD85C"/></g><path class="sf" d="M-4.500 3C-6.800 -1 -6.300 -6.500 -4.200 -10C-2.500 -7 -.5 -4.500 2 -2.500C3.500 -3.500 4.500 -4.800 5.200 -6C6.500 -3 6 .5 4.500 3C2 5.500 -2 5.500 -4.500 3Z" stroke-width="1.900" style="fill:var(--gr2)"/>'},
 /* moychechak */
 function(){return fan(11,0).map(function(a){return ptl(a.toFixed(1),'M0 0C-3.400 -5 -3.700 -11.500 -1.600 -14.300C-.8 -15.200 -.3 -14.600 0 -14.100C.3 -14.600 .8 -15.200 1.600 -14.300C3.700 -11.500 3.400 -5 0 0Z',1.6,'--sx:.75;--sy:.76;fill:#fff')}).join('')+
  '<g class="bct"><circle r="5" stroke-width="1.900" fill="#FFC83D"/><path d="M-1.800 -2h.01M1.600 -1.500h.01M0 .8h.01M-2.300 1.400h.01M2.300 1.700h.01" stroke-width="1.500" stroke="#C9801E"/></g>'+
  '<g class="bc"><path d="M-6 0C-6.800 -5 -6 -9.500 -4.200 -12C-3 -11.200 -2.500 -11.500 -1.500 -13.200C-.6 -12.200 .6 -12.200 1.500 -13.200C2.500 -11.500 3 -11.200 4.200 -12C6 -9.500 6.800 -5 6 0Z" stroke-width="2.100" fill="#fff"/><path d="M-2.600 -10V-3M0 -10.500V-3M2.600 -10V-3" fill="none" stroke-width="1.300"/></g><path class="sf" d="M-6.800 .5C-7.800 -2 -7.500 -4.500 -6.500 -6.500L-4.200 -4.600L-2.100 -7L0 -4.800L2.100 -7L4.200 -4.600L6.500 -6.500C7.500 -4.500 7.800 -2 6.800 .5C5.800 4.800 -5.800 4.800 -6.800 .5Z" stroke-width="2" style="fill:var(--lf)"/><path class="sf" d="M-3.500 -2.500V1.500M0 -2.800V2M3.500 -2.500V1.500" fill="none" stroke-width="1.200"/>'}];
function bloomer(k){return '<g class="hw">'+FL[k]()+'</g>'}
function flw(i){var c=(i*7%5-2)*1.3,k=(i*3+(i/5|0))%5,t='M22 53C'+n1(22+c)+' 44 '+n1(22-c)+' 32 22 20';
 return '<svg viewBox="0 0 44 56" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g class="fw"><path d="'+t+'" fill="none" stroke-width="5.600"/><path d="'+t+'" fill="none" stroke-width="2.200" style="stroke:var(--lf)"/><path d="M22 50C14 50 9 45 7.500 37C16 38 21 43 22 50Z" stroke-width="2" style="fill:var(--lf)"/><path d="M22 53C29 52 34.500 48 36 41C29 41.500 23 46 22 53Z" stroke-width="2" style="fill:var(--lf2)"/>'+
 '<g transform="translate(22 19)">'+bloomer(k)+'</g></g></svg>'}
/* eshik ichkarisidagi bog' */
function garden(){var r=rng(41),o='',i,x,A='',y;
 o+='<rect width="360" height="440" stroke="none" style="fill:var(--sk)"/><path d="M0 130V96C40 78 90 74 140 88S260 104 300 86S350 80 360 82V130Z" stroke="none" style="fill:var(--sk2)"/>';
 o+=tree(46,132,112,r)+tree(312,132,118,r)+tree(112,130,74,r)+tree(250,130,70,r);
 o+=bricks(0,130,360,46,r,34,12)+'<path d="M0 132H360" stroke="#1E0A28" stroke-width="5" opacity=".2"/>'+coping(-3,363,119,11,r);
 var L='';for(i=0;i<46;i++){x=r()*360;if(x>128&&x<232)continue;L+='<use href="#'+(r()<.5?'iv':'iv2')+'" transform="translate('+n1(x)+' '+n1(136+r()*34)+') rotate('+Math.round(130+r()*100)+') scale('+(.55+r()*.2).toFixed(2)+')"/>'}
 [[20,152],[78,146],[104,164],[250,150],[284,164],[340,148]].forEach(function(p){L+='<use href="#rs" transform="translate('+p+') scale(.66)"/>'});
 o+=L;
 o+='<path d="M-5 176C60 170 120 172 180 172S300 170 365 176V445H-5Z" style="fill:var(--gr)"/><path d="M0 232C90 218 270 218 360 232V440H0Z" stroke="none" style="fill:var(--gr2)"/>';
 o+='<path d="M160 174C160 200 156 214 154 236C150 300 146 370 140 446H220C214 370 210 300 206 236C204 214 200 200 200 174Z" style="fill:var(--pt);stroke:var(--grd)" stroke-width="2.400"/>';
 [[180,187,13,4],[170,200,10,4],[190,203,11,4.500],[172,218,13,5],[192,226,11,5],[167,241,11,5.500],[187,250,14,6],[168,266,13,6.500],[193,275,11,6],[173,292,16,7],[196,304,10,6],[164,315,13,7.500],[189,327,15,8],[166,345,15,8],[194,357,14,8],[172,377,20,9],[200,391,11,8],[161,403,15,9],[187,418,18,10],[159,434,14,9]].forEach(function(p){o+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+p[2]+'" ry="'+p[3]+'" stroke-width="1.600" style="fill:var(--ps);stroke:var(--ps2)"/>'});
 /* atirgul ravog'i */
 function arc(k){return 'M'+(130+k)+' 214V118C'+(130+k)+' '+(66+k)+' '+(230-k)+' '+(66+k)+' '+(230-k)+' 118V214'}
 o+='<path d="M126 215h8M142 211h8M210 211h8M226 215h8" stroke-width="6"/><path d="'+arc(16)+'" fill="none" stroke-width="7"/><path d="'+arc(16)+'" fill="none" stroke-width="3" style="stroke:var(--tm2)"/><path d="'+arc(0)+'" fill="none" stroke-width="9"/><path d="'+arc(0)+'" fill="none" stroke-width="4.600" style="stroke:var(--tm)"/>';
 for(i=0;i<5;i++){y=132+i*17;A+='M130 '+y+'L146 '+(y-3)+'M230 '+y+'L214 '+(y-3)}
 o+='<path d="'+A+'" stroke-width="3"/>';
 var pts=[];for(y=210;y>118;y-=11)pts.push([133,y,-1]);for(i=0;i<=12;i++){var t=Math.PI*(1-i/12);pts.push([180+50*Math.cos(t),118-39*Math.sin(t),0])}for(y=124;y<212;y+=11)pts.push([227,y,1]);
 A='';pts.forEach(function(p){for(var k=0;k<2;k++)A+='<use href="#'+(k?'iv':'iv2')+'" transform="translate('+n1(p[0]+(r()-.5)*17)+' '+n1(p[1]+(r()-.5)*9)+') rotate('+Math.round(r()*360)+') scale('+(.55+r()*.2).toFixed(2)+')"/>'});
 [[130,190],[136,160],[226,196],[231,150],[162,86],[202,88]].forEach(function(p){A+='<use href="#rs" transform="translate('+p+') scale(.62)"/>'});
 [[133,122],[182,78],[229,120]].forEach(function(p,i){A+='<g transform="translate('+p+')"><g class="qb qb'+i+'"><g transform="scale(1.300)">'+bloomer(0)+'</g></g></g>'});
 return SV(360,440)+o+A+'</svg>'}
function SV(w,h){return '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'}
/* eman eshik: taxtalar, temir oshiq-moshiqlar, yumaloq tutqich, to'rtburchak qulf */
function leaf(){var o='<path d="M2 200V56C2 20 28 3 57 3S112 20 112 56V200Z" stroke-width="3.400" style="fill:var(--dr)"/><path d="M4 74L4 200H12V46C6 54 4 62 4 74Z" fill="#fff" stroke="none" opacity=".14"/>',g='';
 [24,46,68,90].forEach(function(x){o+='<path d="M'+x+' '+(x===24||x===90?17:x===46||x===68?5:3)+'V200" stroke-width="2.200" fill="none"/>'});
 [[13,70,34],[35,96,30],[57,60,40],[79,120,34],[101,76,28],[14,150,26],[36,158,24],[58,150,30],[100,150,20]].forEach(function(p){g+='M'+p[0]+' '+p[1]+'q2.500 '+(p[2]/2)+' 0 '+p[2]});
 o+='<path d="'+g+'" fill="none" stroke-width="1.500" opacity=".45"/>';
 [62,166].forEach(function(y){o+='<path d="M1 '+(y-5)+'H72C78 '+(y-5)+' 80 '+(y-10)+' 86 '+(y-8)+'C90 '+(y-5)+' 90 '+(y+5)+' 86 '+(y+8)+'C80 '+(y+10)+' 78 '+(y+5)+' 72 '+(y+5)+'H1Z" fill="#6B6478" stroke-width="2.600"/><path d="M5 '+(y-2)+'H70" stroke="#A7A0B5" stroke-width="1.600"/>';[14,38,62].forEach(function(x){o+='<circle cx="'+x+'" cy="'+y+'" r="2.300" fill="#C9C3D4" stroke-width="1.400"/>'})});
 o+='<path d="M83 104h22v32h-22Z" fill="#6B6478" stroke-width="2.600"/><path d="M85.500 106.500h17" stroke="#A7A0B5" stroke-width="1.600"/><circle cx="94" cy="116.500" r="3.600" fill="#1C1128" stroke="none"/><path d="M94 117L97 128H91Z" fill="#1C1128" stroke="none"/>';
 o+='<circle cx="94" cy="91" r="8" fill="#FFD66B" stroke-width="2.800"/><path d="M89.500 89a5 5 0 0 1 4 -3" fill="none" stroke="#fff" stroke-width="2"/>';
 return SV(114,202)+o+'</svg>'}
/* devor: o'rtasida ravoqli teshik, ustida ochiladigan pechak pardasi */
var HOLE='M122 352V205C122 168 150 150 180 150S238 168 238 205V352Z';
function gate(){var r=rng(23),o='',i,k,x,y,s;
 o+='<defs><clipPath id="hol"><path clip-rule="evenodd" d="M0 0H360V440H0Z'+HOLE+'"/></clipPath><clipPath id="kc"><path d="M0 -40H140V40H0Z"/></clipPath></defs>';
 o+='<rect width="360" height="70" stroke="none" style="fill:var(--sk)"/><path d="M0 70V48C60 36 120 36 180 46S300 52 360 40V70Z" stroke="none" style="fill:var(--sk2)"/>';
 o+=tree(40,72,64,r)+tree(124,72,54,r)+tree(214,72,58,r)+tree(322,72,66,r);
 o+='<g clip-path="url(#hol)">'+bricks(0,80,360,284,r,40,17)+'<path d="M0 83H360" stroke="#1E0A28" stroke-width="7" opacity=".2"/></g>'+coping(-3,363,66,14,r);
 /* tosh hoshiya */
 function pt(a,R,q){return[180+R*Math.cos(a),205-q*Math.sin(a)]}
 var d='',N=9;for(i=0;i<N;i++){var a0=Math.PI*(1-i/N),a1=Math.PI*(1-(i+1)/N),p=[pt(a0,58,55),pt(a1,58,55),pt(a1,i===4?82:76,i===4?82:74),pt(a0,i===4?82:76,i===4?82:74)];d+='M'+p.map(function(q){return n1(q[0])+' '+n1(q[1])}).join('L')+'Z'}
 for(i=0;i<5;i++){y=205+i*29.4;x=i%2?18:22;d+='M122 '+n1(y)+'v29.400h'+-x+'v-29.400ZM238 '+n1(y)+'v29.400h'+x+'v-29.400Z'}
 o+='<path d="'+d+'" stroke-width="2.600" style="fill:var(--cp)"/><path d="'+HOLE.replace('Z','')+'" fill="none" stroke-width="3.600"/>';
 o+='<path d="M-5 364C60 358 110 356 180 356S310 358 365 364V445H-5Z" style="fill:var(--gr)"/><path d="M116 440C118 410 120 380 124 353H236C240 380 242 410 244 440Z" style="fill:var(--pt)"/><path d="M112 350H248V360H112Z" stroke-width="2.600" style="fill:var(--cp)"/>';
 [[146,375,17,6],[184,372,16,5.500],[218,378,15,6],[138,398,18,8],[178,396,20,8],[221,402,18,8],[150,424,20,9],[198,424,22,9]].forEach(function(p){o+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="'+p[2]+'" ry="'+p[3]+'" stroke-width="1.600" style="fill:var(--ps);stroke:var(--ps2)"/>'});
 [[14,378],[52,392],[86,380],[30,418],[80,422],[272,380],[306,396],[344,382],[286,424],[330,424]].forEach(function(p){o+='<path d="M'+(p[0]-7)+' '+p[1]+'l-4 -9M'+p[0]+' '+p[1]+'v-12M'+(p[0]+7)+' '+p[1]+'l4 -9" fill="none" stroke-width="2.400" style="stroke:var(--grd)"/>'});
 /* devordagi doimiy pechak */
 function lv(x,y,a,q){return '<use href="#'+(r()<.5?'iv':'iv2')+'" transform="translate('+n1(x)+' '+n1(y)+') rotate('+Math.round(a)+') scale('+q.toFixed(2)+')"/>'}
 s='';for(i=0;i<74;i++){x=r()*360;y=84+Math.pow(r(),1.500)*150;if(x>98&&x<262&&y>120)y=88+r()*34;s+=lv(x,y,130+r()*100,.8+r()*.3)}
 for(i=0;i<30;i++){x=i%2?r()*74:286+r()*74;s+=lv(x,220+r()*130,130+r()*100,.75+r()*.3)}
 [[36,120],[72,186],[24,250],[62,300],[300,128],[334,196],[296,262],[340,316],[118,96],[236,98]].slice(0,SE?99:0).forEach(function(p){s+='<use href="#rs" transform="translate('+p+') scale('+(.85+r()*.25).toFixed(2)+')"/>'});
 o+=s;
 /* kalit: teshikda turibdi, bandi o'ngga pastga chiqqan */
 var ky='<g class="key" transform="translate(217 269) rotate(38)"><g clip-path="url(#kc)"><g class="kin"><g class="ktu"><path d="M-14 -3.200H34V3.200H-14ZM-15 3V13H-10V9H-7V13H-2V3Z" fill="#D79A4E" stroke-width="2.400"/><path d="M30 -5h5v10h-5Z" fill="#D79A4E" stroke-width="2.200"/><path fill-rule="evenodd" d="M34 0C34 -10 44 -15 53 -13C63 -11 68 -5 68 0S63 11 53 13C44 15 34 10 34 0ZM42 0C42 5 47 7.500 53 6.500C58 5.500 60.500 3 60.500 0S58 -5.500 53 -6.500C47 -7.500 42 -5 42 0Z" fill="#D79A4E" stroke-width="2.400"/><path d="M42 -9C46 -11 52 -11 56 -9.500" fill="none" stroke="#FFE2A8" stroke-width="1.800"/></g></g></g></g>';
 /* parda */
 var c='';for(i=0;i<12;i++){x=101+i*14.4;var left=i<6,dx=left?-(4+i*13.5):(4+(11-i)*13.5),n=11+(i*5%3);c+='<g transform="translate('+n1(x)+' 118)"><g class="stn" style="--dx:'+n1(dx)+'px;--r:'+(left?5-i*.3:-5+(11-i)*.3).toFixed(1)+'deg;--d:'+(left?i*45:(11-i)*45)+'ms"><path d="M0 0C'+n1((r()-.5)*14)+' 60 '+n1((r()-.5)*14)+' 130 0 '+(n*21-24)+'" fill="none" stroke-width="3.400" style="stroke:var(--vn)"/>';for(k=0;k<n;k++)c+=lv((k%2?6:-6)+(r()-.5)*9,k*21-14+(i*8.7%21)+(r()-.5)*9,180+(k%2?-30:30)+(r()-.5)*44,.88+r()*.34);c+='</g></g>'}
 return SV(360,440)+o+'<g class="cur">'+c+'</g>'+ky+'</svg>'}
/* matn orasidagi kichik chizmalar */
function vRope(){var p='M46 60C30 92 58 108 92 96C132 82 128 40 164 38C200 36 196 84 160 88C128 92 118 60 150 50C190 38 232 44 227 72';function h(x,y,a){return '<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M-7 -38C-9 -44 -5 -48 0 -48S9 -44 7 -38L6 -2C6 2 -6 2 -6 -2Z" fill="#E23B4E" stroke-width="2.800"/><path d="M-7 -36L7 -31L6.800 -23L-6.700 -28ZM-6.500 -20L6.500 -15L6.300 -7L-6.200 -12Z" fill="#2F5FD0" stroke-width="1.800"/><path d="M-3.500 -42V-5" stroke="#fff" stroke-width="1.800" opacity=".55" fill="none"/></g>'}
 return SV(270,122)+'<path d="'+p+'" fill="none" stroke-width="7.500"/><path d="'+p+'" fill="none" stroke-width="3.400" stroke="#F3DDAE"/><path d="'+p+'" fill="none" stroke-width="3" stroke="#B98F55" stroke-dasharray="1.500 6" stroke-linecap="butt"/>'+h(46,62,-14)+h(226,76,24)+'</svg>'}
function vKey(){return SV(200,92)+'<g transform="translate(66 48) rotate(-8)"><path d="M10 -5H92V5H10Z" fill="#D79A4E" stroke-width="3"/><path d="M66 5V24H75V17H80V24H89V5Z" fill="#D79A4E" stroke-width="3"/><path d="M8 -8h7v16h-7Z" fill="#D79A4E" stroke-width="2.800"/><path fill-rule="evenodd" d="M9 0C9 -15 -5 -23 -19 -20C-33 -17 -40 -8 -40 0S-33 17 -19 20C-5 23 9 15 9 0ZM-3 0C-3 8 -11 11 -19 10C-26 9 -29 4 -29 0S-26 -9 -19 -10C-11 -11 -3 -8 -3 0Z" fill="#D79A4E" stroke-width="3"/><path d="M-27 -13C-20 -17 -10 -17 -3 -12M20 -2H88" fill="none" stroke="#FFE2A8" stroke-width="2.200"/><path d="M30 2h9M48 2h6" stroke="#9A5F28" stroke-width="2"/></g>'+[[22,74,-60,.95,'iv'],[40,82,-15,1.05,'iv2'],[62,82,28,.85,'iv']].map(function(a){return '<use href="#'+a[4]+'" transform="translate('+a[0]+' '+a[1]+') rotate('+a[2]+') scale('+a[3]+')"/>'}).join('')+'</svg>'}

/* gul joylari: yo'lakning ikki yonida, orqasi kichikroq */
function spots(n){var r=rng(5),L=[];for(var y=0;y<6;y++)for(var s=0;s<2;s++)for(var c=0;c<(y%2?2:3);c++)L.push([n1((s?231:25)+c*52+(y%2?26:0)+(r()-.5)*9),n1(238+y*36+(r()-.5)*7),.84+y*.05]);L.splice(3,1);L.splice(0,1);return L.slice(0,n)}
var CSS='body[data-pp]{--lf:#5FA657;--lf2:#3F8752;--lfv:#CDE8A8;--rs:#FF9DB8;--rs2:#F06C93;--cl:#A583EE;--cl2:#6F45C9;--sk:#CDEBF6;--sk2:#E3EFC9;--br:#D98C74;--br2:#B96A57;--br3:#C97A64;--br4:#E8A388;--cp:#EFE4D0;--cp2:#CDBBA0;--tr:#8E7A8C;--bs:#FFC3D5;--bs2:#FFDCE7;--vn:#8B6B45;--dr:#A8683A;--an:#A583EE;--tp:#F2545B;--tp2:#CF3B48;--gr:#A9D67E;--gr2:#97CB6C;--grd:#5FA657;--pt:#E9D9B8;--ps:#F7EEDD;--ps2:#B9A37E;--tm:#FFFFFF;--tm2:#D9CFE4;--so:#8A6A52;--so2:#74563F;--ac:#F06C93;--vu:#F06C93;--vo:#A583EE}\n'+
 'body[data-pp=tun]{--lf:#4F9650;--lf2:#35774A;--sk:#7A5FA0;--sk2:#9A6C97;--br:#8E5059;--br2:#6D3A47;--br3:#7C434F;--br4:#A2606A;--cp:#B9A8B8;--cp2:#8F7C93;--tr:#4B3768;--bs:#D98BAE;--bs2:#EDA9C2;--vn:#6B4E3A;--dr:#7A4830;--an:#9470E6;--tp:#D8434F;--tp2:#A82F3E;--gr:#4F7F5A;--gr2:#457350;--grd:#8CC08A;--pt:#9C8496;--ps:#BBA6B2;--ps2:#6F5B73;--tm:#D8CBE4;--tm2:#9C8DB0;--so:#5E4353;--so2:#4C3447}\n'+
 '.ct1{transition:transform .7s cubic-bezier(.4,0,.3,1) var(--d,0ms)}\n'+
 '.wl.dn .ct1{transform:translateX(var(--dx))}\n'+
 '.wl.gu .sw{animation:sway 1.2s ease-in-out var(--d) 2}\n'+
 '.wl.gu .cu1{animation:sway2 1.2s ease-in-out 2}\n'+
 '@keyframes sway{0%,100%{transform:rotate(0)}30%{transform:rotate(-17deg)}65%{transform:rotate(9deg)}}\n'+
 '@keyframes sway2{0%,100%{transform:none}30%{transform:translateX(3px)}65%{transform:translateX(-2px)}}\n'+
 '.rob{display:block;width:50px;height:49px;overflow:visible;transform-origin:52% 95%}\n'+
 '.rob .wf,.rob .wd,.rob .b1{visibility:hidden}\n'+
 '.rob.op .b1{visibility:visible}.rob.op .b0{visibility:hidden}\n'+
 '.fly .wg,.fly .lg{visibility:hidden}\n'+
 '.fly .wf{animation:fl1 .2s steps(1) infinite}\n'+
 '.fly .wd{animation:fl2 .2s steps(1) infinite}\n'+
 '@keyframes fl1{0%{visibility:visible}50%{visibility:hidden}}\n'+
 '@keyframes fl2{0%{visibility:hidden}50%{visibility:visible}}\n'+
 '.dc svg{position:absolute;left:-.25em;bottom:.34em;width:3.600em;height:auto;overflow:visible}\n'+
 '.v1 svg{width:min(250px,76%)}.v2 svg{width:min(190px,58%)}.v3 svg{width:104px;padding-top:18px}.v3 .hw,.v3 .bct,.v3 .bcr{transform:none}.v3 .pt,.v3 .tq,.v3 .sb{transform:rotate(var(--a))}.v3 .sf,.v3 .bc{opacity:0}\n'+
 '.gs{background:var(--gr2);cursor:pointer}.dn .gs{cursor:auto}\n'+
 '.g1,.g3{position:absolute;inset:0}\n'+
 '.g1{transform-origin:0 0;transform:translate(25%,31.800%) scale(.5)}\n'+
 '.g3{transform-origin:50% 60%}\n'+
 '.g2{position:absolute;left:34.300%;top:34.320%;width:31.670%;height:45.910%;transform-origin:1% 50%}\n'+
 '.g3>svg{position:relative}\n'+
 '.stn{transition:transform 1s cubic-bezier(.35,0,.25,1) var(--d)}\n'+
 '.s1 .stn{transform:translateX(var(--dx)) rotate(var(--r))}\n'+
 '.s1 .qsh .stn{transform:none}\n'+
 '.kin{transform:translateX(74px);opacity:0;transition:transform .5s ease-out 1.050s,opacity .2s 1.050s}\n'+
 '.s1 .kin{transform:none;opacity:1}\n'+
 '.ktu{transition:transform .5s cubic-bezier(.5,0,.3,1)}\n'+
 '.s2 .ktu{transform:scaleY(-1)}\n'+
 '.s3 .key{opacity:0;transition:opacity .2s}\n'+
 '.s3 .g2{transform:perspective(620px) rotateY(76deg);transition:transform 1.150s cubic-bezier(.45,0,.35,1)}\n'+
 '.s4 .g3{transform:scale(3.400);opacity:0;transition:transform 1.050s cubic-bezier(.5,0,.8,.6),opacity .5s ease-in .55s}\n'+
 '.s4 .g1{transform:none;transition:transform 1.050s cubic-bezier(.4,0,.3,1)}\n'+
 '.s5 .g3{display:none}\n'+
 '.fls{position:absolute;inset:0;pointer-events:none}\n'+
 '.s5 .fls{pointer-events:auto;will-change:transform}\n'+
 '.flb{position:absolute;padding:0;border:0;background:none;aspect-ratio:44/56}\n'+
 '.flb svg{overflow:visible}\n'+
 '.fw{transform-origin:22px 54px}\n'+
 '.hw,.pt,.sf,.sb,.ct,.cr,.tq,.bc{transform-origin:0 0;transition:transform .5s cubic-bezier(.4,0,.6,1),opacity .15s .3s}\n'+
 '.hw{transform:translate(0px,1px) scale(1)}\n'+
 '.pt{transform:rotate(calc(var(--a)*.03)) scale(var(--sx,.6),var(--sy,.92))}\n'+
 '.sf{transform:scale(1,1)}\n'+
 '.bc{transform:scale(1,1)}\n'+
 '.sb{transform:rotate(calc(var(--a)*.3)) scale(.2)}\n'+
 '.bct{transform:translate(0px,-5px) scale(0)}\n'+
 '.bcr{transform:translate(0px,-5px) rotate(-150deg) scale(.42)}\n'+
 '.tq{transform:translate(0px,2px) rotate(calc(var(--a)*0)) scale(var(--sx),.82)}\n'+
 '.gt .oc .hw{transform:translate(0px,0px) scale(1);transition:transform 1.3s cubic-bezier(.3,1.4,.5,1) var(--w,0ms)}\n'+
 '.gt .oc .pt{transform:rotate(var(--a)) scale(1,1);transition:transform 1.05s cubic-bezier(.4,.1,.35,1.12) calc(var(--w,0ms) + 160ms)}\n'+
 '.gt .oc .sf{transform:scale(1.35,.12);opacity:0;transition:transform .5s ease-in var(--w,0ms),opacity .14s calc(var(--w,0ms) + 340ms)}\n'+
 '.gt .oc .bc{transform:scale(1.3,.82);opacity:0;transition:transform .4s ease-in calc(var(--w,0ms) + 60ms),opacity .16s calc(var(--w,0ms) + 230ms)}\n'+
 '.gt .oc .sb{transform:rotate(var(--a)) scale(1);transition:transform .7s ease-out calc(var(--w,0ms) + 620ms)}\n'+
 '.gt .oc .bct{transform:translate(0px,0px) scale(1);transition:transform .6s cubic-bezier(.3,1.6,.5,1) calc(var(--w,0ms) + 640ms)}\n'+
 '.gt .oc .bcr{transform:translate(0px,0px) rotate(0deg) scale(1);transition:transform 1.150s cubic-bezier(.35,0,.3,1.1) calc(var(--w,0ms) + 140ms)}\n'+
 '.gt .oc .tq{transform:translate(0px,0px) rotate(var(--a)) scale(1,1);transition:transform 1.050s cubic-bezier(.35,.1,.35,1.150) calc(var(--w,0ms) + 100ms)}\n'+
 '.nt svg{width:17px;height:22px}\n'+
 '.lv svg{width:30px;height:30px}\n'+
 '@media (min-width:760px) and (hover:hover){.flb:hover .fw{transform:rotate(3deg)}}\n'+
 '.qsh .fls{pointer-events:auto}\n'+
 '.qsh .ovl{position:absolute;inset:0;pointer-events:none}\n'+
 '.mst{transition:opacity 1.600s}\n'+
 '.s2 .mst{opacity:0}\n'+
 '.dl{transform-origin:0 0;transition:transform 1.300s cubic-bezier(.5,0,.8,.5) var(--d),opacity .3s linear calc(var(--d) + 1s)}\n'+
 '.s2 .dl{transform:translate(var(--x),var(--y)) rotate(620deg);opacity:0}\n'+
 '.qsh .flb .fw{transform:scale(.72);transition:transform .8s cubic-bezier(.3,1.400,.5,1) var(--w,0ms)}\n'+
 '.qsh .oc .fw{transform:none}\n'+
 '.kyw{transform:translate(0px,34px) rotate(-64deg);transition:transform 1.100s cubic-bezier(.3,1.300,.5,1)}\n'+
 '.s3 .kyw{transform:translate(0px,-58px) rotate(0deg)}\n'+
 '.shn{opacity:0;transition:opacity .3s .8s}\n'+
 '.s3 .shn{opacity:1}';
/* fasllar: qish (0-6), bahor (7-18), yoz (19-25), kuz (26) */
var FS=['body:not([data-pp=tun]){--sk:#D3DCE3;--sk2:#BFC9C4;--lf:#5C8A5B;--lf2:#41704F;--gr:#A9B58E;--gr2:#9DAA83;--grd:#76865F;--br:#C98C7A;--br3:#BB7C6B;--br4:#D9A291}body[data-pp=tun]{--sk:#565072;--sk2:#665C76;--gr:#56654F;--gr2:#4C5A47}','',
 'body:not([data-pp=tun]){--bs:#8FCB6B;--bs2:#B5E08C;--sk:#BFE8FA}body[data-pp=tun]{--bs:#5B9560;--bs2:#78AE72;--sk:#6E5BA6}',
 'body:not([data-pp=tun]){--bs:#F2A33A;--bs2:#FFC95C;--lf:#D9822F;--lf2:#A8452F;--lfv:#FFE0A0;--gr:#C9CB72;--gr2:#BBBF66;--sk:#D9ECF2;--sk2:#EBDDAE;--rs:#FF8E5E;--rs2:#D8452F}body[data-pp=tun]{--bs:#C97A32;--bs2:#E0A04C;--lf:#A8602C;--lf2:#7E3230;--gr:#7A7548;--gr2:#6C6840}'];
var SE=1;
/* boychechak: egilgan poyada osilib turadi, ochilganda uch gulbargi yoyiladi */
function drop(i){var f=i%2?-1:1,t='M22 54C21 40 '+(22-f)+' 26 '+(22+f*2)+' 16C'+(22+f*3)+' 10 '+(22+f*9)+' 9 '+(22+f*11)+' 15',P='M0 0C-6.500 5 -6.500 13 0 18.500C6.500 13 6.500 5 0 0Z';
 return '<svg viewBox="0 0 44 56" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g class="fw"><path d="M20 54C15 46 13 36 15 25C20 33 22 44 22 54ZM23 54C24 44 28 35 33 30C33 40 29 48 25 54Z" stroke-width="2" style="fill:var(--lf)"/><path d="'+t+'" fill="none" stroke-width="5"/><path d="'+t+'" fill="none" stroke-width="1.900" style="stroke:var(--lfv)"/>'+
 '<g transform="translate('+(22+f*11)+' 18)"><g class="hw">'+ptl(34,P,2,'fill:#FFFDF6')+ptl(-34,P,2,'fill:#FFFDF6')+'<path d="M-3.500 6C-4 11 -2.500 14 0 14S4 11 3.500 6Z" stroke-width="1.500" fill="#E9F5D8"/><path d="M-1.800 12.500h3.600" stroke-width="1.500" style="stroke:var(--lf2)"/>'+ptl(4,'M0 0C-5.800 4 -5.800 10 0 15C5.800 10 5.800 4 0 0Z',2,'fill:#fff')+'<path d="M-3.600 0C-3.800 -4 -2 -6 0 -6S3.800 -4 3.600 0C2 1.800 -2 1.800 -3.600 0Z" stroke-width="1.800" style="fill:var(--lf)"/></g></g></g></svg>'}
/* qishki devor tagi: nam tuproq, quruq barglar */
function soil(){var r=rng(61),o='<path d="M-5 372C40 352 90 350 150 356S290 362 365 350V445H-5Z" style="fill:var(--so)"/><path d="M-5 404C70 392 150 398 220 402S320 398 365 390V445H-5Z" stroke="none" style="fill:var(--so2)"/>',i;
 for(i=0;i<22;i++)o+='<path d="M'+n1(r()*350+4)+' '+n1(372+r()*62)+'q4 -4 9 0" fill="none" stroke-width="2" opacity=".5"/>';return o}
function dry(){var r=rng(97),o='',i,C=['#C98A4B','#B26A3A','#D9A45C','#9E5B3C'];
 for(i=0;i<38;i++){var x=n1(8+r()*344),y=n1(368+r()*60);o+='<g transform="translate('+x+' '+y+')"><g class="dl" style="--d:'+Math.round((1-x/360)*420+r()*160)+'ms;--x:'+Math.round(260+r()*160)+'px;--y:'+Math.round(-60-r()*150)+'px"><path d="M-15 3C-9 -8 5 -11 15 -4C12 7 -3 11 -15 3Z" transform="rotate('+Math.round(r()*300)+')" stroke-width="2.200" fill="'+C[i%4]+'"/></g></g>'}
 return o}
function winter(X){var F='',i,n=X.N,k=1.32,w=44*k,o=gate();o=o.slice(0,o.indexOf('<g class="key"'))+'</svg>';o=o.replace('</svg>',soil()+(X.i===6?'<g transform="translate(180 398)"><g class="kyw"><path d="M-3.500 -4V46H3.500V-4ZM3 28H15V34H10V39H15V45H3Z" fill="#C98F48" stroke-width="2.600"/><path fill-rule="evenodd" d="M0 -4C-11 -4 -17 -11 -16 -20S-7 -34 0 -34S15 -29 16 -20S11 -4 0 -4ZM0 -11C6 -11 9 -15 8.500 -20S5 -27 0 -27S-8 -25 -8.500 -20S-6 -11 0 -11Z" fill="#C98F48" stroke-width="2.600"/><g class="shn"><path d="M26 -34L33 -42M30 -20H41M-26 -34L-33 -42M-30 -20H-41M0 -44V-55" fill="none" stroke-width="3.400"/></g></g></g><path d="M130 446C134 424 150 414 180 414S226 424 230 446Z" style="fill:var(--so2)"/><path d="M146 428q5 -5 11 0M196 432q5 -5 11 0" fill="none" stroke-width="2"/>':'')+'</svg>');
 for(i=0;i<n;i++){var c=X.i===6?(i<n/2?20+i*32:360-20-(n-1-i)*32):26+i*(308/Math.max(1,n-1)),y=X.i===6?352+(i%2)*22:350+(i%3)*17;F+=bud(X,i,c,y,k,w,drop(i),'Boychechak')}
 return '<div class="qsh"><div>'+o+'</div><div class="fls">'+F+'</div><svg class="ovl" viewBox="0 0 360 440" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+dry()+'<rect class="mst" width="360" height="440" stroke="none" fill="#E9EDF0" opacity="'+(.42-X.i*.06).toFixed(2)+'"/></svg></div>'}
function bud(X,i,x,y,k,w,h,nm){return '<button class="flb" data-f="'+i+'" style="left:'+n1((x-w/2)/3.6)+'%;top:'+n1(y/4.4)+'%;width:'+n1(w/3.6)+'%" aria-label="'+nm+'">'+h+'</button>'}
/* bog': shu bobning so'zlari oldinda, avvalgi boblarniki orqada ochilib turadi */
function inside(X){var sp=spots(28),n=X.N,i,F='',mine=X.C.w.length+(X.C.x||[]).length,E=Math.max(0,Math.min(sp.length-n,X.all-mine,X.i===7?0:Math.round(3+(X.i-7)*1.6)));
 function one(p,i,t){var k=+p[2],w=44*k;return t?'<span class="flb on oc" style="left:'+((p[0]-w/2)/3.6).toFixed(2)+'%;top:'+((p[1]-19*k)/4.4).toFixed(2)+'%;width:'+(w/3.6).toFixed(2)+'%">'+flw(i)+'</span>':bud(X,i,p[0],p[1]-19*k,k,w,flw(i),'G\'uncha')}
 var st=X.i===7?0:Math.max(0,sp.length-n-4),out=[];for(i=0;i<sp.length;i++){if(i>=st&&i<st+n)out.push(one(sp[i],i-st,0));else if(i<(X.i===7?0:E+(E>st?n:0)))out.push(one(sp[i],i+3,1))}
 return '<div class="g1">'+garden()+'<div class="fls">'+out.join('')+'</div></div><div class="g3"><div class="g2">'+leaf()+'</div>'+gate()+'</div>'}
KX.mavzu('burnett-secret-garden',function(X){
 SE=X.i<7?0:X.i<19?1:X.i<26?2:3;var rob,sgT,gsT,once={},wvT,W8=!SE,$=X.$,all=X.all$;
 function sing(n){clearInterval(sgT);if(!rob)return;var k=0;n=n||9;if(X.RM){rob.classList.add('op');sgT=setTimeout(function(){rob.classList.remove('op')},900);return}
  sgT=setInterval(function(){rob.classList.toggle('op',k%3!==2);if(k%4===0&&X.art())note(k/4);if(++k>n){clearInterval(sgT);rob.classList.remove('op')}},130)}
 function note(k){if(!rob.animate)return;var r=rob.getBoundingClientRect(),d=X.walker()>X.W()-120?-1:1,e=X.fx('<svg viewBox="0 0 20 26" stroke="#2B1B3D" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"><path d="M9.500 19V3.500C11 7 16.500 7.500 16 13" fill="none"/><ellipse cx="6" cy="20" rx="4.300" ry="3.300" transform="rotate(-18 6 20)" style="fill:var(--rs2)"/></svg>','nt',d>0?r.right-4:r.left-14,r.top+6);
  e.animate([{transform:'translate(0,0) scale(.3)',opacity:0},{transform:'translate('+d*8+'px,-8px) scale(1)',opacity:1,offset:.3},{transform:'translate('+d*(20+k*4)+'px,-30px) rotate('+d*14+'deg)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=function(){e.remove()}}
 function gust(big,pet){if(X.RM)return;var w=$('.wl');w.classList.remove('gu');void w.offsetWidth;w.classList.add('gu');clearTimeout(gsT);gsT=setTimeout(function(){w.classList.remove('gu')},2600);if(!big||!w.animate)return;
  var vw=window.innerWidth,hh=window.innerHeight;for(var i=0;i<(pet?12:8);i++)(function(i){var y=hh*(.16+.09*i*(pet?.7:1)),s=.8+(i%3)*.25,e=X.fx(pet?'<svg viewBox="-9 -9 18 18"><path d="M0 -7C5 -4 5 4 0 7C-5 4 -5 -4 0 -7Z" stroke="#2B1B3D" stroke-width="1.600" style="fill:var(--bs)"/></svg>':'<svg viewBox="-16 -26 32 32" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round"><use href="#'+(i%2?'iv':'iv2')+'"/></svg>','lv',-40,y);
   e.animate([{transform:'translate(0,0) rotate(0) scale('+s+')'},{transform:'translate('+vw*.35+'px,'+(-20+i*6)+'px) rotate(200deg) scale('+s+')',offset:.35},{transform:'translate('+vw*.7+'px,'+(24-i*4)+'px) rotate(430deg) scale('+s+')',offset:.7},{transform:'translate('+(vw+90)+'px,'+(-12+i*5)+'px) rotate(690deg) scale('+s+')'}],{duration:1700+i*130,delay:i*90,easing:'linear',fill:'both'}).onfinish=function(){e.remove()}})(i)}
 function arch(op){var q=X.C.q;all('.qb').forEach(function(e,i){e.classList.toggle('on',i<q);if(i>=q)e.classList.remove('oc');else if(op)e.classList.add('oc')})}
 function wave(){arch();var L=all('.gs .on').filter(function(e){return(e.classList.contains('flb')&&e.hasAttribute('data-f'))||e.classList.contains('qb')});L.forEach(function(e,i){e.style.setProperty('--w',(e.classList.contains('qb')?500+i*160:120+i*75)+'ms')});void X.gt().offsetWidth;L.forEach(function(e){e.classList.add('oc')});clearTimeout(wvT);wvT=setTimeout(function(){L.forEach(function(e){e.style.removeProperty('--w')})},X.RM?0:4200)}
 return{css:CSS+FS[SE],defs:RDEFS(),
  cap:function(f){return '<b>'+f+'</b><svg viewBox="-24 -26 78 34" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round"><path d="M-16 0C0 6 24 6 46 -4" fill="none" stroke-width="5"/><path d="M-16 0C0 6 24 6 46 -4" fill="none" stroke-width="2.200" style="stroke:var(--vn)"/><use href="#iv2" transform="translate(-12 0) rotate(-40) scale(.72)"/><use href="#iv" transform="translate(6 3) rotate(12) scale(.8)"/><use href="#iv2" transform="translate(24 3) rotate(-14) scale(.68)"/>'+(SE?'<use href="#rs" transform="translate(41 -7) scale(.7)"/>':'<use href="#iv" transform="translate(41 -3) rotate(30) scale(.7)"/>')+'</svg>'},
  vig:X.i===7?{22:'<div class="v1">'+vRope()+'</div>',45:'<div class="v2">'+vKey()+'</div>'}:(function(){var o={},q=X.i%5;function gl(k){return '<div class="v3">'+flw(k)+'</div>'}
   o[2+X.i%3]=gl(q);o[9+X.i%3]=X.i%2?'<div class="v2">'+vKey()+'</div>':gl((q+2)%5);o[16+X.i%3]=gl((q+3)%5);return o})(),
  strip:function(W){return strip(W,X.N)},
  walk:{gait:'hop',w:50,h:50,cy:.98,html:robin(),name:'Qizilto\'sh'},
  tok:function(){return '<use href="#cl"/>'},mark:function(){return W8?'<g transform="translate(0 -12) scale(1.300)">'+ptl(34,'M0 0C-6.500 5 -6.500 13 0 18.500C6.500 13 6.500 5 0 0Z',2,'fill:#FFFDF6')+ptl(-34,'M0 0C-6.500 5 -6.500 13 0 18.500C6.500 13 6.500 5 0 0Z',2,'fill:#FFFDF6')+ptl(4,'M0 0C-5.800 4 -5.800 10 0 15C5.800 10 5.800 4 0 0Z',2,'fill:#fff')+'<path d="M-3.600 0C-3.800 -4 -2 -6 0 -6S3.800 -4 3.600 0C2 1.800 -2 1.800 -3.600 0Z" stroke-width="1.800" style="fill:var(--lf)"/></g>':bloomer(0)},
  ready:function(){rob=$('.rob')},
  arrive:function(){if(Math.random()<.3)sing(5)},got:function(i){if(!X.busy())sing(5)},
  idle:function(r){if(!rob.animate)return;if(r<.5)rob.animate([{transform:'rotate(0)'},{transform:'rotate(9deg)',offset:.2},{transform:'rotate(9deg)',offset:.8},{transform:'rotate(0)'}],{duration:1300,easing:'ease-in-out'});else rob.animate([{transform:'none'},{transform:'translateY(-5px)'},{transform:'none'},{transform:'translateY(-4px)'},{transform:'none'}],{duration:460})},
  pet:function(){sing(12)},
  beat:function(i){if(X.i!==7){if(i%23===17)gust(0);return}if(i===40||i===44)gust(0);if((i===46||i===49)&&!once[i]){once[i]=1;sing(14)}if(i===48&&!once.g){once.g=1;gust(1)}},
  end:function(){return W8?winter(X):inside(X)},
  act:W8?(X.i===6?'Kalitni olish':'Quruq barglarni uchirish'):X.i===7?'Kalitni burash':'Bog\'ga kirish',
  wait:1500,see:function(){if(!W8)gust(1)},play:function(){if(W8)gust(1)},
  steps:W8?(X.i===6?[['s2',60],['s3',1500]]:[['s2',60]]):[['s2',0],['s3',750],['s4',1850],['s5',2900]],rest:W8?1500:0,
  opened:function(f){wave();if(f){if(!W8)gust(1,1);sing(12)}},
  right:function(){arch(1);sing(7)},all:function(){gust(1,SE?1:0)},
  tap:function(b){if(X.RM||!b.classList.contains('oc'))return;b.classList.remove('oc');clearTimeout(b._t);b._t=setTimeout(function(){if(X.C.d&&b.classList.contains('on'))b.classList.add('oc')},520)},
  count:function(n,N){return n<N?(W8?N+' boychechakdan '+n+' tasi':'Gulzorda '+N+' g\'unchadan '+n+' tasi')+' ochildi. Qolganlarini bossangiz, so\'zi bilan ochiladi.':(W8?'Hamma boychechak ochildi.':'Gulzorda shu bobning hamma guli ochildi.')},
  ask:W8?'':'Har to\'g\'ri javob ravoqda bitta atirgul ochadi.',
  fin:W8?'Bob tugadi':'Bob tugadi, ravoqda hamma atirgul ochildi',finl:'Bog\' to\'la gulladi, kitob tugadi',
  off:function(){clearInterval(sgT);clearTimeout(gsT);clearTimeout(wvT)}}})
})();
