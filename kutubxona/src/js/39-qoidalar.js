/* Qoidalar: tepada qum soat, o'qilayotgan kitob va mushuk, pastda ikki varaq: ball qanday yoziladi va kutubxonadan foydalanish.
   Bu yerdagi har gap saytning haqiqiy ishiga mos bo'lishi shart: o'lchash 50-oqish.js da, hisob serverda (wd_lit_read) */
var QD=(function(){
function p(d,f,w,x){return '<path d="'+d+'" style="fill:'+(f||'none')+'"'+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(x?' '+x:'')+'/>'}
function soya(d,o){return '<path d="'+d+'" fill="#1E0A28" stroke="none" opacity="'+(o||.2)+'"/>'}
function nur(d,o,w){return '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="'+(w||2)+'" opacity="'+(o||.5)+'"/>'}
/* qum soat: ikki yog'och tovoq, uch burama ustun, ichida qum */
function soat(){var ust=function(x){return p('M'+(x-3.5)+' 50C'+(x-6)+' 62 '+(x-2.5)+' 70 '+(x-2.5)+' 84C'+(x-2.5)+' 92 '+(x-5.5)+' 96 '+(x-5.5)+' 101C'+(x-5.5)+' 106 '+(x-2.5)+' 110 '+(x-2.5)+' 118C'+(x-2.5)+' 132 '+(x-6)+' 140 '+(x-3.5)+' 152H'+(x+3.5)+'C'+(x+6)+' 140 '+(x+2.5)+' 132 '+(x+2.5)+' 118C'+(x+2.5)+' 110 '+(x+5.5)+' 106 '+(x+5.5)+' 101C'+(x+5.5)+' 96 '+(x+2.5)+' 92 '+(x+2.5)+' 84C'+(x+2.5)+' 70 '+(x+6)+' 62 '+(x+3.5)+' 50Z','#A9623A',2.4)+nur('M'+(x-1)+' 58V80M'+(x-1)+' 120V142',.45,1.6)},
 gl='M44 51C42 78 61.500 88 63 101C61.500 114 42 124 44 151H88C90 124 70.500 114 69 101C70.500 88 90 78 88 51Z';
 return p('M66 51C64 78 65 88 66 101C65 114 64 124 66 151',null,0)+p(gl,'#D8EEF0',2.6)+
  p('M46.500 71C50 82 62.500 90 64.500 100.500H67.500C69.500 90 82 82 85.500 71C76 74.500 70 69 62 71.500C56 73.500 51 72.500 46.500 71Z','#F2B84B',0)+soya('M74 72C76 80 69 88 67.500 100.500C69.500 90 82 82 85.500 71C81 72.500 77.500 72.300 74 72Z',.13)+
  '<path class="qm" d="M66 100V143" fill="none" stroke="#F2B84B" stroke-width="2.200" stroke-dasharray="5 2.500"/>'+
  p('M44.800 149.500C46 143 54 140 60 134.500C63 131.500 64.500 129.500 66 129.500C67.500 129.500 69 131.500 72 134.500C78 140 86 143 87.200 149.500Z','#F2B84B',0)+soya('M70 132.500C76 139 86 143 87.200 149.500H72C76 143 73 137 70 132.500Z',.13)+
  '<path d="'+gl+'" fill="none" stroke-width="2.600"/>'+nur('M50 58C50 72 57 80 61 87',.85,2.6)+nur('M50 145C50 135 54 127 58.500 120',.7,2.2)+
  ust(33)+ust(99)+
  p('M25 40C25 37 28 36 31 36H101C104 36 107 37 107 40V46C107 49.500 104 51 101 51H31C28 51 25 49.500 25 46Z','#B8703F',2.8)+soya('M26.300 45H105.700C105.700 48.700 103.500 49.700 101 49.700H31C28.500 49.700 26.300 48.700 26.300 45Z',.2)+nur('M32 40.500H78',.5,2)+
  p('M42 36C43 29.500 89 29.500 90 36Z','#D98C4E',2.4)+
  p('M25 155C25 152 28 151 31 151H101C104 151 107 152 107 155V163C107 166 104 167 101 167H31C28 167 25 166 25 163Z','#B8703F',2.8)+soya('M26.300 161H105.700C105.700 165 103.500 165.700 101 165.700H31C28.500 165.700 26.300 165 26.300 161Z',.2)+nur('M32 155.500H72',.5,2)}
/* ochiq kitob, past tokchali taglikda: o'qilgan satrlar siyohda, qolganlari hali xira */
function kitob(){var o='',i,y,c;
 for(i=0;i<7;i++){y=89+i*7.6;o+='<path d="M'+(139+(i===0?17:0))+' '+(y-.6)+'C'+(157)+' '+(y-5)+' 173 '+(y-4)+' 187 '+(y+2)+'" fill="none" stroke="#5B4A66" stroke-width="2.300"/>';
  c=i<3?'#5B4A66':'#CDBFAE';if(i<6||1)o+='<path d="M203 '+(y+2)+'C217 '+(y-4)+' '+(i===6?'224 '+(y-5)+' 231 '+(y-4.8):'235 '+(y-5)+' 251 '+(y-.6))+'" fill="none" stroke="'+c+'" stroke-width="2.300"/>'}
 return p('M150 157L143 167H153L161 157ZM229 157L237 167H247L240 157Z','#8A4A2C',2.4)+
  p('M123 82L126 150H264L267 82Z','#8E2F4A',2.8)+
  p('M127 79C148 69 174 71 195 83C216 71 242 69 263 79V146C242 137 216 139 195 151C174 139 148 137 127 146Z','#EADBC0',2.6)+
  p('M130 76C150 67 175 69 195 81C215 69 240 67 260 76V142C240 134 215 136 195 148C175 136 150 134 130 142Z','#FFFDF6',2.4)+
  soya('M195 81C188 76.500 181 74 174 72.500C184 84 186 126 180 139.800C186 141.800 191 144.500 195 148Z',.1)+soya('M195 81C199 78.500 203 76.500 207 75C200 90 200 128 204 142.500C200.500 144 197.500 146 195 148Z',.07)+
  '<path d="M195 82V147" fill="none" stroke-width="2"/>'+p('M139 82.500C143 80.500 147.500 79.600 152 79.200V92C147.500 92.400 143 93.300 139 95.200Z','#C62F55',1.8)+'<path d="M142.500 91L145.600 82.800L148.700 89.700M143.700 88L147.700 87.200" fill="none" stroke="#FFF5DC" stroke-width="1.700"/>'+o+
  p('M119 149C119 147 121 146 123 146H267C269 146 271 147 271 149V155C271 157.500 269 158.500 267 158.500H123C121 158.500 119 157.500 119 155Z','#B8703F',2.6)+soya('M120.300 153.500H269.700C269.700 156.500 268.500 157.200 267 157.200H123C121.500 157.200 120.300 156.500 120.300 153.500Z',.2)+nur('M126 149.500H190',.5,1.8)+
  '<path d="M207 146C207 156 212 160 209 173L213.500 170.500L217 174.500C219 161 213 156 214 146Z" fill="#3F8A5C" stroke-width="2.200"/>'}
function rasm(){return '<div class="qd-s"><svg viewBox="0 0 390 176" aria-hidden="true" stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+soya('M20 165H112C116 170 112 172 104 172H30C20 172 16 170 20 165ZM140 165H250C254 170 250 172 242 172H150C140 172 136 170 140 165Z',.16)+soat()+kitob()+'</svg><button class="kb" data-cat aria-label="Mushukka tegish">'+kat()+'</button></div>'}
var A=[
 ['To\'liq o\'qilgan bob uchun','Har 100 so\'zga 1 ball yoziladi. Masalan, 2 000 so\'zli bobga 20 ball. Boblar shu saytda o\'qilganda sanaladi.'],
 ['O\'z tezligingizda o\'qing','Matnni odatdagidek surib o\'qiysiz, har joyining ekranda turgan vaqti sanaladi. Bob boshida yozilgan taxminiy vaqtning yarmi yetadi, shuning uchun tez o\'qiydiganlar ham ulguradi.'],
 ['Surib o\'tilgan joy sanalmaydi','Bob oxirida qancha qismi o\'qilgani yozib turiladi va bitta tugma qolgan joyga qaytaradi.'],
 ['Bo\'lib o\'qisangiz ham bo\'ladi','O\'qilgan qismi saqlanadi, istagan kuningiz davom ettirasiz. Ekran o\'chsa yoki boshqa ilovaga o\'tsangiz, hisob to\'xtab turadi.'],
 ['Bir bobga bir marta','Bobni qayta o\'qisangiz, ball ikkinchi marta yozilmaydi.'],
 ['Bir kunda 60 000 so\'zgacha','Undan ortiq o\'qiganingiz yo\'qolmaydi, balli keyingi kuni yoziladi.'],
 ['Hafta dushanbadan boshlanadi','Haftalik reyting har dushanba noldan ochiladi. Umumiy ballingiz saqlanib qoladi.']],
C=[
 ['Kimga beriladi','Hafta davomida eng ko\'p ball yig\'gan uch kitobxonga, agar ballari {min} yetgan bo\'lsa. Yetgan kitobxon uchtadan kam bo\'lsa, qolgan sovg\'a berilmaydi.'],
 ['Ball teng bo\'lsa','Shu ballga oldinroq yetgan kitobxon yuqori turadi.'],
 ['Qachon beriladi','Hisob yakshanba kuni yarim tunda, Toshkent vaqti bilan yopiladi. G\'oliblarni kutubxona egasi ko\'rib chiqib, tasdiqlaydi.'],
 ['Qayerga boradi','Sovg\'a Telegramingizga Drop AI boti nomidan keladi. Shuning uchun Telegram hisobingizga ulangan va sovg\'a qabul qilish yoniq bo\'lsin.'],
 ['Sovg\'aning o\'zi','Telegram profilingizda turadigan animatsiyali sovg\'a. Uni Starsga yoki pulga almashtirib bo\'lmaydi.'],
 ['Kim qatnashmaydi','Kutubxona egasi va adolatsiz ball yig\'gan hisoblar.']],
B=[
 ['Bir kishi, bitta hisob','Hisobingizni boshqalarga bermang, parolni hech kimga aytmang.'],
 ['Ball faqat o\'qib yig\'iladi','Dastur bilan, birovning o\'rniga yoki bir nechta hisobda yig\'ilgan ball bekor qilinishi mumkin.'],
 ['Boshqalar nimani ko\'radi','Reytingda faqat ismingiz va ballingiz turadi. Rasmingiz, pochtangiz, raqamingiz va qaysi kitobni o\'qiyotganingiz ko\'rinmaydi. Ligani birinchi marta ochganingizda reytingga qo\'shilasiz. Kitobga fikr yozsangiz, uning yonida ismingiz va rasmingiz hammaga ko\'rinadi.'],
 ['Kitobga fikr','Kitobdan bir-ikki sahifa o\'qigan kitobxon bitta fikr yozadi, uni istagan payt o\'zgartiradi yoki o\'chiradi. Haqorat, reklama va havola bo\'lmasin.'],
 ['Nima saqlanadi','Tokchangiz, kelgan joyingiz, saqlagan so\'zlaringiz va boblarni o\'qishga ketgan vaqt. Ular faqat hisobingiz va ball uchun kerak.'],
 ['Ismingiz','Haqorat, reklama yoki birovning nomi bo\'lmasin.'],
 ['Hisobsiz o\'qish','Hisobga kirmasangiz, o\'qiganlaringiz faqat shu qurilmada turadi. Brauzer tozalansa, o\'chib ketadi.'],
 ['Bepul va Pro boblar','Bepul boblar hammaga ochiq, qolgani Pro bilan ochiladi. Ball ikkalasida bir xil hisoblanadi.'],
 ['Matn va rasmlar','Tarjima, izoh va rasmlar shaxsiy o\'qish uchun. Ularni ko\'chirib tarqatmang.']];
function varaq(t,l,c){return '<section class="lp-d '+c+'"><div><h2>'+t+'</h2><dl>'+l.map(function(q){return '<div><dt>'+q[0]+'</dt><dd>'+q[1]+'</dd></div>'}).join('')+'</dl></div><i aria-hidden="true"></i></section>'}
function html(){return '<div class="lp qd"><div class="wrap qd-w"><div class="lp-h"><button class="link back" data-back>'+IC.back+'Orqaga</button><h1>Qoidalar</h1><p class="lead">Ball faqat haqiqatan o\'qilgan bob uchun yoziladi. Qolgani shu varaqlarda.</p></div>'+rasm()+
 '<div class="lp-u"><div class="qd-v">'+varaq('Ball qanday yoziladi',A,'a')+(K.sov().yoq?varaq('Haftalik sovg\'alar',C,'c').replace('{min}',K.sov().min?'kamida '+LG.son(K.sov().min)+' taga':'belgilangan eng kam miqdorga'):'')+varaq('Kutubxonadan foydalanish',B,'b')+'</div><p class="lp-q">Hisob haqidagi to\'liq shartlar: <a href="https://worddrop.uz/terms.html" target="_blank" rel="noopener">foydalanish shartlari</a> va <a href="https://worddrop.uz/privacy.html" target="_blank" rel="noopener">maxfiylik siyosati</a>.</p></div></div></div>'}
return{html:html}})();
