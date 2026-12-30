/* Ball va liga. Tugatilgan har bob uchun ball: kitobdagi bir bobning o'rtacha so'zlari / 100 (kamida 3).
   Olti daraja: kitobxon o'qiydigan chiroq. Uchqundan boshlanadi, o'qigan sari yorug'roq chiroq yonadi. */
var LG=(function(){
var L=[['Uchqun',0,''],['Sham',40,'Shamgacha'],['Fonus',200,'Fonusgacha'],['Lampa',800,'Lampagacha'],['Vitraj',2500,'Vitrajgacha'],['Qandil',7000,'Qandilgacha']];
function bb(id){var b=by[id];return b?Math.max(3,Math.round(b.w/b.n/100)):0}
/* faqat bor boblar sanaladi */
function kb(id,D){var b=by[id];if(!b)return 0;var n=(D||(K.peek(id)||{}).done||[]).filter(function(i,k,l){return i>=0&&i<b.n&&l.indexOf(i)===k}).length;return n*bb(id)}
function raw(){var s=0;Object.keys(K.all()).forEach(function(i){s+=kb(i)});return s}
/* reyting kelgach uning hisobi asosiy: profil, liga sahifasi va uyumdagi «Siz» bir xil raqam ko'rsatadi. Yangi bob tugasa, qayta so'ralguncha shu yerdagi hisob turadi */
var sv0=null;
function ser(i,p){sv0=i&&typeof p==='number'?{i:i,p:p,r:raw()}:null}
function jami(){var r=raw(),u=K.user();return sv0&&u&&u.id===sv0.i&&sv0.r===r?sv0.p:r}
function dar(p){for(var i=L.length-1;i>0;i--)if(p>=L[i][1])return i;return 0}
function kerak(p){var d=dar(p);return d<L.length-1?[L[d+1][2],L[d+1][1]-p]:null}
function son(n){return String(n).replace(/\B(?=(\d{3})+$)/g,' ')}
/* chiroqlar. Har biri o'z o'rnida: x=0 o'rtasi, y=0 tagi, yuqoriga manfiy. fl: alanga, gl: yongan shisha, nu: nur. Yonmagani CSS'da so'nik */
var I='#2B1B3D',BR='#E9B44C',BR2='#B9822B';
function P(d,f,w){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+I+'" stroke-width="'+(w==null?2.2:w)+'"/>'}
function N(d,f,o){return '<path d="'+d+'" fill="'+f+'" stroke="none"'+(o?' opacity="'+o+'"':'')+'/>'}
function Q(d,c,w,o){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function E(x,y,a,b,f,w){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(w===0?' stroke="none"':' stroke="'+I+'" stroke-width="'+(w||2)+'"')+'/>'}
function rd(n){return Math.round(n*10)/10}
function ol(x,y,k,i){return '<g transform="translate('+x+' '+y+') scale('+k+')"><g class="fl" style="--k:'+(i||0)+'"><path d="M0 0C-6 0 -8.400 -4.600 -7 -9.600C-5.800 -14 -1.400 -16.600 .4 -25C3.400 -18.600 8.400 -14.400 7.800 -7.600C7.400 -3 4.600 0 0 0Z" fill="#FF9A3D" stroke="'+I+'" stroke-width="'+rd(1.8/Math.sqrt(k))+'"/><path d="M0 -1C-3.800 -1 -4.700 -4.600 -3.200 -8.200C-2.100 -10.800 .1 -12.200 .7 -16.600C3 -12.400 5.200 -9.600 4.600 -5.400C4.200 -2.600 2.700 -1 0 -1Z" fill="#FFE98F" stroke="none"/><path d="M-2.300 -1.900C-2.400 -4 2.500 -4 2.400 -1.900C1.200 -.9 -1.200 -.9 -2.300 -1.900Z" fill="#8FC7F2" stroke="none"/></g></g>'}
function nr(x,y,r){return '<circle class="nu" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#lnu)" stroke="none"/>'}
var CH=[
/* uchqun: tik qo'yilgan gugurt qutisi, bitta cho'p yonib turibdi */
function(){var o=nr(3,-66,34)+P('M-13 -30V-38H11V-30Z','#E8CF9E',2);[-9,-4.500,8].forEach(function(x,i){o+=Q('M'+x+' -31V'+(-38-i),'#E9C78C',2.4)+E(x,-40-i%2,2.500,2.900,'#C93A45',1.500)});
 o+=Q('M2.500 -32L3.400 -61',I,5)+Q('M2.500 -32L3.400 -58','#EBCB92',2.600)+Q('M3.300 -56L3.500 -61','#4A2E2E',2.800)+P('M-13 -32H11V-29H-13Z','#C9A86E',1.600);
 o+=P('M-16 -30H13V0H-16Z','#C93A45')+P('M13 -30L20 -34V-4L13 0Z','#4A2F3E')+N('M14.600 -28L18.600 -30.400V-6L14.600 -3.400Z','#6E4A52')+P('M-12 -26H9V-4H-12Z','#FFF1CF',1.500)+Q('M-9.700 -23.700H6.700V-6.300H-9.700Z','#C93A45',1);
 return o+N('M-1.500 -8.500C-5.300 -8.500 -6.300 -12 -4.800 -14.700C-3.600 -16.800 -1.500 -18 -1.200 -21.500C1.500 -18.500 3.400 -16.300 3 -12.700C2.700 -10 1 -8.500 -1.500 -8.500Z','#E9862F')+N('M-1.400 -9.300C-3.300 -9.300 -3.700 -11.300 -2.900 -12.800C-2.200 -14 -1.300 -14.500 -1.100 -16.200C.4 -14.500 1.100 -13.200 .9 -11.600C.7 -10.200 -.1 -9.300 -1.400 -9.300Z','#FFE08A')+Q('M-14 -28H-14V-3','#fff',1.500,.45)+N('M-16 -3H13V0H-16Z','#5A1026','.4')+ol(3.500,-59,.92)},
/* sham: dastali jez shamdon */
function(){return nr(-2,-74,40)+Q('M17 -9C23 -16 29 -11 25.500 -5.500C24 -3 20 -3 18 -4.500',I,6)+Q('M17 -9C23 -16 29 -11 25.500 -5.500C24 -3 20 -3 18 -4.500',BR,2.500)+
 P('M-23 -8C-22 -1.500 -14 0 -2 0S18 -1.500 19 -8Z',BR2)+E(-2,-8,21,4.800,BR)+E(-2,-7.600,14,2.900,'#C99236',1.200)+Q('M-20 -8.600C-17 -11.300 -10 -12.200 -4 -12.200','#FFF3C4',1.500,.9)+
 P('M-10.500 -9L-9.500 -18H5.500L6.500 -9C3 -6.400 -7 -6.400 -10.500 -9Z',BR)+N('M1.500 -17H5L5.900 -9.200C5 -8.200 3 -7.700 1.600 -7.500Z','#7A4A10','.4')+E(-2,-18,8,2.400,BR2,1.800)+
 P('M-8.500 -18V-58C-8.500 -61.500 4.500 -61.500 4.500 -58V-18C1 -16.400 -5 -16.400 -8.500 -18Z','#FFF3D6')+N('M.8 -58H3.500V-18.200C2.700 -17.700 1.800 -17.400 .8 -17.300Z','#D9B98A','.65')+
 P('M-8.500 -58C-9.800 -53 -10.400 -47 -9.300 -43.500C-8.200 -41.200 -6.300 -43 -6.400 -47.500C-6.300 -51.500 -4 -52 -3.600 -48C-3.500 -38.500 -3.400 -33 -1.800 -32.600C.2 -32.400 .2 -39 .4 -46C.7 -51.500 2.700 -51.600 3.300 -48.500C4.200 -45.600 6 -47.600 4.500 -58C2 -61.500 -6 -61.500 -8.500 -58Z','#FFFFFF',1.600)+E(-2,-58.700,4.600,1.300,'#F3D9A6',0)+Q('M-2 -58.500C-2 -61 -1.500 -62.500 -1.700 -64.500',I,1.900)+ol(-1.800,-62,.95)},
/* fonus: misdan yasalgan qo'l fonusi */
function(){var o=nr(0,-32,48)+Q('M-9.500 -68C-13 -90 13 -90 9.500 -68',I,5.200)+Q('M-9.500 -68C-13 -90 13 -90 9.500 -68','#D98A54',1.900);
 o+=P('M-14 -52H14L16.500 -8H-16.500Z','#CFE3E2')+'<path class="gl" d="M-14 -52H14L16.500 -8H-16.500Z" fill="#FFDF82" stroke="none"/>'+N('M-9 -50H-3L-9.500 -16H-13.200Z','#fff','.5')+P('M-4.200 -9V-25C-4.200 -26.800 4.200 -26.800 4.200 -25V-9Z','#FFF3D6',1.700)+Q('M0 -26V-29',I,1.700)+ol(0,-27.500,.78)+
 Q('M-14 -52L-16.500 -8M14 -52L16.500 -8',I,6)+Q('M-14 -52L-16.500 -8M14 -52L16.500 -8','#B8653C',2.300)+Q('M-15.200 -30H15.200',I,3.200)+Q('M-14.200 -30H14.200','#D98A54',1);
 return o+P('M-20 -50H20L18.500 -55H-18.500Z','#D98A54',2)+P('M-17.500 -55C-15 -62 -11 -65 -8 -66H8C11 -65 15 -62 17.500 -55Z','#B8653C')+Q('M-13.500 -57.500C-11.600 -61.200 -9 -63 -6.500 -63.700','#FFD9B0',1.700,.85)+P('M-8 -66H8L6.500 -71H-6.500Z','#D98A54',1.900)+Q('M-3.500 -68.500H3.500',I,1.600)+P('M-19 -9H19V-5H-19Z','#D98A54',2)+P('M-17 -5H17L20 0H-20Z','#8E4527')+Q('M-15.500 -7H8','#FFD9B0',1.200,.8)},
/* lampa: kerosin lampasi */
function(){return nr(0,-64,54)+P('M-17 0C-17 -5 -8 -5.500 -4.500 -11H4.500C8 -5.500 17 -5 17 0Z',BR)+Q('M-13.500 -2.800C-11.500 -5 -7.500 -6 -5 -9','#FFF3C4',1.500,.9)+E(0,-12.500,5.600,2.900,BR2,1.900)+
 P('M-17.500 -28C-17.500 -18.500 -9 -14.500 0 -14.500S17.500 -18.500 17.500 -28C17.500 -36 9 -40 0 -40S-17.500 -36 -17.500 -28Z','#58B3A6')+N('M-16.300 -26.500C-10 -29 -4 -24.500 3 -26.500C8 -28 13 -27.500 16.300 -26.500C15.500 -19 7 -15.600 0 -15.600S-15.500 -19 -16.300 -26.500Z','#2C7F7C')+N('M9 -17.800C13.500 -19.500 16.400 -23 16.400 -28C16.400 -33 13 -36.300 9 -37.800C12.500 -31 12.500 -24 9 -17.800Z','#143F4A','.35')+Q('M-13.300 -30.500C-12.300 -34 -9.300 -36.200 -6 -37.200','#fff',2.200,.8)+E(-12.700,-26.300,1.200,1.500,'#fff',0)+
 P('M-6.500 -44H6.500V-39H-6.500Z',BR,1.900)+Q('M8 -47H15',I,3.600)+E(16.500,-47,2.900,3.300,BR,1.700)+P('M-10 -51H10L7.500 -44H-7.500Z',BR2)+Q('M-6 -47.500H-5M-2 -47.500H-1M2 -47.500H3M6 -47.500H6.500',I,1.500)+ol(0,-51,.96)+
 '<path d="M-8.500 -51C-14 -60 -14.500 -68 -8.500 -76.500C-5.500 -81 -6 -94 -6 -106H6C6 -94 5.500 -81 8.500 -76.500C14.500 -68 14 -60 8.500 -51Z" fill="#E8F6F2" fill-opacity=".42" stroke="'+I+'" stroke-width="2.200"/><path class="gl" d="M-8.500 -52C-13 -60 -13.500 -68 -7.700 -76C-4.700 -81 -5 -94 -5 -105H5C5 -94 4.700 -81 7.700 -76C13.500 -68 13 -60 8.500 -52Z" fill="#FFE28A" stroke="none" style="--g:.34"/>'+Q('M-8.700 -58C-10.800 -64 -10.300 -69 -6.800 -74.500M-3.600 -82V-100','#fff',1.900,.85)+E(0,-106,6,1.700,'#F4FBF8',1.600)},
/* vitraj: rangli shishadan yig'ilgan soyabonli stol chirog'i */
function(){var o=nr(0,-66,62)+P('M-16 0C-15.500 -4.500 -7 -4.500 -4.500 -9H4.500C7 -4.500 15.500 -4.500 16 0Z','#8A6A3A')+Q('M-12.500 -2.400C-10.500 -4.300 -7 -4.800 -5 -7.300','#E8C98A',1.400,.9)+P('M-4 -9C-1.500 -20 -4.800 -34 -3 -54H3C4.800 -34 1.500 -20 4 -9Z','#A98145')+Q('M-1.500 -12C.2 -24 -1.800 -36 -.9 -50','#5E431D',1.200)+E(0,-26,4.600,2.600,'#C99B52',1.700)+Q('M12 -54V-40',I,1.300)+E(12,-38,1.900,2.400,BR,1.400),
 R=[0,.3,.6,.86],co=[['#F2B544','#E8964A','#F2B544'],['#D9566B','#F3C75A','#D9566B'],['#3E9C94','#7DBB6A','#3E9C94']],c,r,k,xs=[-90,-54,-18,18,54,90];
 function pt(t,a){return [rd((5+25*Math.pow(Math.sin(t*Math.PI/2),.8))*Math.sin(a*Math.PI/180)),rd(-97+44*Math.pow(t,1.25))]}
 o+='<g stroke="'+I+'" stroke-width="1.500">';
 for(r=0;r<3;r++)for(k=0;k<5;k++){var a=pt(R[r],xs[k]),b=pt(R[r],xs[k+1]),e=pt(R[r+1],xs[k+1]),f=pt(R[r+1],xs[k]);o+='<path d="M'+a+'L'+b+'L'+e+'L'+f+'Z" fill="'+co[r][(k+r)%2?1:0]+'"/>'}
 for(k=0;k<5;k++){var a1=pt(.86,xs[k]),b1=pt(.86,xs[k+1]),m=(a1[0]+b1[0])/2;o+='<path d="M'+a1+'L'+b1+'C'+b1[0]+' '+rd(b1[1]+9)+' '+rd(m+1)+' '+rd(b1[1]+12)+' '+rd(m)+' '+rd(b1[1]+12)+'S'+a1[0]+' '+rd(a1[1]+9)+' '+a1+'Z" fill="'+(k%2?'#F7D98A':'#F2A24C')+'"/>'}
 o+='</g>';var l=pt(.86,-90),z=pt(.86,90),t1=pt(0,-90),t2=pt(0,90),ml=pt(.35,-90),mz=pt(.35,90);
 o+='<path class="gl" d="M'+t1+'L'+ml+'L'+l+'V'+rd(l[1]+7)+'H'+z[0]+'V'+z[1]+'L'+mz+'L'+t2+'Z" fill="#FFF0A8" stroke="none" style="--g:.36"/>'+N('M'+mz+'L'+z+'V'+rd(z[1]+5)+'L'+rd(z[0]-9)+' '+rd(z[1]+7)+'C'+rd(z[0]-8)+' -70 14 -84 6 -96Z','#2B1B3D','.18')+Q('M-20.500 -70C-17.500 -80 -12 -87.500 -6 -92','#fff',2,.75);
 return o+P('M-6 -96H6L4 -100H-4Z',BR,1.800)+E(0,-102.500,2.600,2.800,BR,1.600)},
/* qandil: devordagi ilgakka osilgan, besh shamli */
function(){var o=nr(0,-158,60)+P('M23.500 -196H30V-166H23.500Z',BR2,2)+Q('M24 -190C14 -193 6 -194 0 -192M24 -174C14 -176 8 -182 9 -191',I,5.400)+Q('M24 -190C14 -193 6 -194 0 -192M24 -174C14 -176 8 -182 9 -191',BR,2.200)+E(26.700,-191,1,1,I,0)+E(26.700,-171,1,1,I,0)+E(0,-187.500,2.200,3.200,'none',1.700)+E(0,-182.200,2.200,3.200,'none',1.700),i;
 [[25,-163],[13.500,-159]].forEach(function(q,n){[1,-1].forEach(function(m){var d='M'+m*2+' '+(-154+n*2)+'C'+m*q[0]*.45+' '+(-141+n*2)+' '+m*(q[0]+1)+' '+(-144+n)+' '+m*q[0]+' '+q[1];o+=Q(d,I,4.800)+Q(d,BR,1.900)})});
 o+=Q('M-25 -160C-20 -150 -17 -150 -13.500 -156M25 -160C20 -150 17 -150 13.500 -156','#EAF6FF',1.800,.95).replace('stroke-width','stroke-dasharray=".1 3.200" stroke-width');
 function sh(x,y,k,i){return P('M'+(x-1.900)+' '+(y-10)+'H'+(x+1.900)+'V'+y+'H'+(x-1.900)+'Z','#FFF3D6',1.400)+P('M'+(x-4.600)+' '+y+'H'+(x+4.600)+'L'+(x+2.600)+' '+(y+3.600)+'H'+(x-2.600)+'Z',BR,1.500)+ol(x,y-10,k,i)+'<path d="M'+x+' '+(y+4.500)+'C'+(x+2.700)+' '+(y+8.500)+' '+(x+2.200)+' '+(y+11.500)+' '+x+' '+(y+11.500)+'S'+(x-2.700)+' '+(y+8.500)+' '+x+' '+(y+4.500)+'Z" fill="#CFEAF7" stroke="'+I+'" stroke-width="1.200"/>'}
 o+=P('M-2.600 -179H2.600L4.600 -170C5 -166 2.500 -164 2.500 -161C6.500 -159 7 -153 3 -150H-3C-7 -153 -6.500 -159 -2.500 -161C-2.500 -164 -5 -166 -4.600 -170Z',BR,1.900)+Q('M-2.300 -171C-2.500 -168 -1 -166 -1 -163','#FFF3C4',1.300,.9)+E(0,-147.500,3.400,2.700,BR2,1.600)+'<path d="M0 -145C3.600 -139 3 -134.500 0 -134.500S-3.600 -139 0 -145Z" fill="#CFEAF7" stroke="'+I+'" stroke-width="1.300"/>';
 return o+sh(-25,-163,.46,1)+sh(25,-163,.46,2)+sh(-13.500,-159,.5,3)+sh(13.500,-159,.5,4)}];
/* javon ustidagi chiroq: ustun eni w */
var EN=[48,54,46,46,64,78],US=[58,46,47,52,55,66];
function chiroq(d){return '<svg class="ln" style="--en:'+EN[d]+';width:'+rd(EN[d]/US[d]*96.400)+'%" viewBox="'+(-EN[d]/2)+' -198 '+EN[d]+' 198" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+(d===5?yostiq():'')+CH[d]()+'</svg>'}
/* mushukning yostig'i: qandil tagida */
function yostiq(){return '<g class="yos">'+Q('M-23 -5L-27 -1M23 -5L27 -1',BR2,2.600)+P('M-22 -2C-26 -5 -25 -10 -21 -11C-10 -14.500 10 -14.500 21 -11C25 -10 26 -5 22 -2C10 .6 -10 .6 -22 -2Z','#A8324E')+N('M-23 -5C-10 -2 10 -2 23 -5C23.500 -3.500 23 -2.500 22 -2C10 .6 -10 .6 -22 -2C-23 -2.500 -23.500 -3.500 -23 -5Z','#5A1030','.4')+Q('M-17 -10.200C-9 -12 0 -12.200 7 -11.800','#F3A0A8',1.600,.8)+'</g>'}
/* hisob sahifasidagi kichik ko'rinishi: faqat chiroqning o'zi, yonib turadi */
var KD=[[-30,-92,60],[-34,-92,62],[-32,-92,62],[-39,-110,74],[-38,-109,74],[-34,-200,70]];
function nish(d){var k=KD[d],h=d===5?70:-k[1]+4;return '<svg class="lg-n yo" viewBox="'+(-h*.47)+' '+(k[1]-1)+' '+rd(h*.94)+' '+h+'" width="64" height="68" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+CH[d]()+'</svg>'}
return{raw:raw,ser:ser,L:L,bb:bb,kb:kb,jami:jami,dar:dar,kerak:kerak,son:son,nish:nish,chiroq:chiroq,en:US}})();
