/* Xona va gap pufagi: sahnalarda takror keladigan narsalar. Hammasi 360x440 maydonda, tayyor rang va qalinlik bilan */
(function(){var p=CZ.p,c=CZ.c,r=CZ.r,l=CZ.l,g=CZ.g,k=CZ.k,IN='#2B1B3D',OQ='#FFFDF6',mix=CZ.mix,id=0;
function n1(v){return Math.round(v*10)/10}
CZ.tx=function(x,y,s,t,f,a){return'<text x="'+n1(x)+'" y="'+n1(y)+'" font-size="'+s+'" font-weight="800" text-anchor="'+(a||'middle')+'" fill="'+(f||IN)+'" stroke="none" font-family="inherit">'+t+'</text>'};
/* pufak: markazi x,y, eni w (0 bo'lsa matndan), qatorlar t, dumcha d (markazdan siljish), harf fs; o'zi chiqib keladi, kech = kechikish */
/* gap: gapiruvchining bosh nuqtasi (x,y) ustida pufak; chetdan chiqib ketmasligi uchun o'zi suriladi, dumi boshga qarab turadi. d = pufakni yonga surish */
CZ.gap=function(x,y,t,d,o){o=o||{};var fs=o.fs||15,q=(Math.max.apply(0,t.map(function(s){return s.length}))*fs*.58+27)/2,h=t.length*(fs+5)+16,m=Math.max(q+4,Math.min(356-q,x+(d||0)));o.fs=fs;return CZ.puf(m,y-(o.q||15)+1-h/2,t,Math.max(20-q,Math.min(q-20,x-m)),o)};
CZ.puf=function(x,y,t,d,o){o=o||{};var fs=o.fs||15,w=o.w||Math.max.apply(0,t.map(function(q){return q.length}))*fs*.58+26,h=t.length*(fs+5)+16,B=y+h/2,m=(o.q||15),up=o.up?-1:1,L=w/2-20,Y=o.up?y-h/2:B;o.e=(o.e||0)+(d>L?Math.min(20,d-L):d<-L?Math.max(-20,d+L):0);d=Math.max(-L,Math.min(L,d||0));
 return k(o.cls||'zpu',r(x-w/2,y-h/2,w,h,o.f||OQ,2.900,12)+p('M'+n1(x+d-7)+' '+n1(Y-2*up)+'L'+n1(x+d+(o.e||0))+' '+n1(Y+m*up)+'L'+n1(x+d+9)+' '+n1(Y-2*up)+'Z',o.f||OQ,2.500)+l('M'+n1(x+d-5.500)+' '+n1(Y-1.500*up)+'H'+n1(x+d+7.500),o.f||OQ,4.500)+t.map(function(q,i){return CZ.tx(x,y+(i-(t.length-1)/2)*(fs+5)+fs*.36,fs,q,o.c)}).join(''),o.kech?'--k:'+o.kech+'s':'')};
/* xona: devor, pol, chiziq (yo'l-yo'l gulqog'oz), pol boshlanishi Y */
CZ.xon=function(a,b,t,Y){Y=Y||300;var s=r(-6,0,372,440,a,0),x;if(t)for(x=30;x<366;x+=60)s+=l('M'+x+' 0V'+Y,t,3);return s+r(-6,Y,372,12,mix(b,IN,.35),2.700)+r(-6,Y+12,372,440-Y,b,3)};
/* deraza: ichidagi manzara qirqiladi */
CZ.der=function(x,y,w,h,ich,o){o=o||{};var i='zd'+(++id);return'<clipPath id="'+i+'"><path d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z"/></clipPath>'+r(x,y,w,h,o.f||'#BFE3F2',0)+'<g clip-path="url(#'+i+')">'+ich+'</g>'+r(x,y,w,h,null,3.500)+(o.x===0?'':l('M'+(x+w/2)+' '+y+'v'+h+'M'+x+' '+n1(y+h*.4)+'h'+w,null,3.500))+r(x-7,y+h,w+14,9,o.t||OQ,2.700)};
CZ.qrq=function(x,y,w,h,ich){var i='zq'+(++id);return'<clipPath id="'+i+'"><path d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z"/></clipPath><g clip-path="url(#'+i+')">'+ich+'</g>'};
/* stol; m bo'lsa dasturxon yerga yaqin tushadi va orqadagini yopadi */
CZ.sto=function(x,y,w,h,f,m){f=f||'#B8804E';var d=mix(f,IN,.28);return m?r(x+6,y+8,w-12,h-8,mix(m,IN,.12),2.900)+p('M'+(x-4)+' '+y+'H'+(x+w+4)+'L'+(x+w)+' '+n1(y+h*.45)+'Q'+(x+w*.75)+' '+n1(y+h*.6)+' '+(x+w/2)+' '+n1(y+h*.47)+'T'+x+' '+n1(y+h*.45)+'Z',m,2.900):r(x,y,w,12,f,2.900,2)+r(x+8,y+12,10,h-12,d,2.500)+r(x+w-18,y+12,10,h-12,d,2.500)};
/* yozuv stoli: old tomoni yopiq, tortmali */
CZ.yst=function(x,y,w,h,f){f=f||'#9A6A44';var d=mix(f,IN,.2);return r(x+5,y+10,w-10,h-10,d,2.900)+r(x+12,y+20,w*.36,h*.3,f,2.200,2)+c(x+12+w*.18,y+20+h*.15,2.300,'#E6B04A',1.500)+r(x+w*.64-12,y+20,w*.36,h*.3,f,2.200,2)+c(x+w*.82-12,y+20+h*.15,2.300,'#E6B04A',1.500)+r(x,y,w,12,f,2.900,2)};
/* yarim gavda: belidan pasti qirqiladi, pastini stol yopsin */
CZ.san=function(x,y,s,f){var i='zs'+(++id);return g(x,y,'<clipPath id="'+i+'"><path d="M-90 -230H90V-58H-90Z"/></clipPath><g clip-path="url(#'+i+')">'+f+'</g>',0,s||1)};
CZ.lam=function(x,f,h){h=h||34;return l('M'+x+' 0V'+h,null,3)+p('M'+(x-26)+' '+(h+24)+'C'+(x-24)+' '+(h+4)+' '+(x+24)+' '+(h+4)+' '+(x+26)+' '+(h+24)+'Z',f||'#5E8E6E',2.900)+c(x,h+26,7,'#FFE27A',2.300)};
/* eshik: qanot chap ilgakda, cls berilsa ochiladi (ot uslubi zes) */
CZ.esh=function(x,y,w,h,f,ich,cls,orq){f=f||'#8A5A3C';var d=mix(f,IN,.2);return r(x-7,y-7,w+14,h+7,mix(f,'#FFFFFF',.2),2.900)+(ich!==undefined?r(x,y,w,h,ich||'#3A3352',2.500):'')+(orq?CZ.qrq(x,y,w,h,orq):'')+g(x,y,k(cls||'zxx',r(0,0,w,h,f,2.900)+r(w*.16,h*.08,w*.68,h*.32,d,2)+r(w*.16,h*.5,w*.68,h*.4,d,2)+c(w*.84,h*.46,3.700,'#E6B04A',2)))};
CZ.kar=function(x,y,f,a,s){return g(x,y,r(-16,-20,32,40,f||OQ,2.300,1)+l('M-10 -11H6M-10 -4H10M-10 3H10M-10 10H3','#8E98B0',1.700),a||0,s||1)};
CZ.mum=function(x,y,s,cls){return g(x,y,r(-4,-26,8,26,OQ,2.200,1)+p('M-12 0H12L8 5H-8Z','#E6B04A',2.200)+k(cls||'zxx',p('M0 -44C7 -36 6 -28 0 -28S-7 -36 0 -44Z','#FF9A3A',2)+p('M0 -37C3 -33 3 -29 0 -29S-3 -33 0 -37Z','#FFE27A',0)),0,s||1)};
CZ.kit=function(x,y,n,s){var a=['#C8704A','#5E8E6E','#E6B04A','#4F78A8','#9A5A8A'],o='',i;for(i=0;i<n;i++)o+=r(-20+i%2*3,-9*(i+1),40,9,a[i%5],2)+l('M'+(-14+i%2*3)+' '+(-9*i-4.500)+'h6','#fff',1.500);return g(x,y,o,0,s||1)};
CZ.gul=function(f,s,b){return g(0,0,l('M0 0C-2 -8 2 -12 0 -19',null,4)+l('M0 0C-2 -8 2 -12 0 -19','#4F9A54',1.900)+p('M0 -6C5 -12 10 -10 11 -8C8 -4 4 -4 0 -6Z','#6DB05E',1.500)+[0,72,144,216,288].map(function(a){return'<g transform="translate(0 -22) rotate('+a+')">'+p('M0 0C-6 -4 -5 -11 0 -11S6 -4 0 0Z',f,1.700)+'</g>'}).join('')+c(0,-22,3,b||'#FFC83D',1.500),0,s||1)};
CZ.day=function(x,y,s,f1,f2){return g(x,y,p('M-7 0C-4 -20 -6 -36 -4 -52H4C6 -36 4 -20 8 0Z',f2||'#8A5A3C',2.700)+p('M-30 -48C-44 -56 -36 -76 -24 -76C-24 -94 2 -100 10 -86C26 -92 40 -74 30 -62C36 -50 22 -40 12 -46C4 -38 -20 -38 -30 -48Z',f1||'#6DAF5E',3),0,s||1)};
/* odam qisqa yozuvi: x,y da oyog'i, s kattaligi; o tanlovlar yoki tayyor chizma */
CZ.o=function(x,y,s,o){return g(x,y,typeof o==='string'?o:CZ.od(o),0,s||1)};
CZ.k2=function(cls,s,d,st){return k(cls,s,(d?'--k:'+d+'s;':'')+(st||''))}})();
