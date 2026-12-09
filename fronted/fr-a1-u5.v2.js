/* ========== FRANSUZ A1 · v2 · 5-BO'LIM: KUNDALIK HAYOT ========== */
window.__WD_FR_A1=window.__WD_FR_A1||[];
window.__WD_FR_A1.push(

/* ---------------- 116. EGALIK ---------------- */
{id:116,u:5,t:"Egalik: mon, ma, mes",fr:"Les adjectifs possessifs",mins:13,
 goal:"«Mening», «sening», «uning» ... ni to'g'ri tanlash va oila a'zolarini aytish.",
 why:"«Mening onam», «uning uyi», «bizning shahrimiz» — oila va o'zingiz haqida gapirish uchun.",
 steps:[
  {h:"O'zbekcha qo'shimcha → fransuzcha so'z",b:[
   {k:'p',t:"O'zbekchada egalik so'z oxiriga qo'shiladi: kitob<b>im</b>, kitob<b>ing</b>. Fransuzchada esa ot oldiga alohida so'z qo'yiladi:"},
   {k:'ex',items:[["mon livre","moŋ livr","kitobim (mening kitobim)","mon=mening|livre=kitob"],["ton livre","toŋ livr","kitobing"],["son livre","soŋ livr","kitobi (uning kitobi)"]]}
  ]},
  {h:"To'liq jadval",b:[
   {k:'tb',h:["Kimniki","Erkak jinsidagi ot","Ayol jinsidagi ot","Ko'plik"],r:[["mening","mon (moŋ)","ma (ma)","mes (me)"],["sening","ton (toŋ)","ta (ta)","tes (te)"],["uning","son (soŋ)","sa (sa)","ses (se)"],["bizning","notre (notr)","notre","nos (no)"],["sizning","votre (votr)","votre","vos (vo)"],["ularning","leur (lör)","leur","leurs (lör)"]]},
   {k:'memo',t:"Har qatorda <b>m-, t-, s-</b> naqshi takrorlanadi: mon/ma/mes, ton/ta/tes, son/sa/ses. Birinchi qatorni bilsangiz — qolgan ikkitasi tayyor."}
  ]},
  {h:"Eng muhim qoida: otga qarang!",b:[
   {k:'p',t:"Shakl <b>egaga emas, otga</b> qarab tanlanadi. Bu o'zbek tilida umuman yo'q, shuning uchun diqqat bilan o'qing:"},
   {k:'ex',items:[["Ali et sa mère","ali e sa mer","Ali va uning onasi"],["Marie et son père","mari e soŋ per","Mari va uning otasi"]]},
   {k:'tip',t:"Ali — erkak, lekin <b>sa</b> mère, chunki <b>mère</b> ayol jinsida. Mari — ayol, lekin <b>son</b> père, chunki <b>père</b> erkak jinsida. Ega muhim emas!"},
   {k:'chk',q:"Marie et ___ frère",o:["son","sa","ses"],a:0,why:"frère — erkak jinsi, shuning uchun son."}
  ]},
  {h:"Unli oldida: mon, ton, son",b:[
   {k:'p',t:"Ayol jinsidagi ot unli bilan boshlansa, talaffuz oson bo'lishi uchun <b>ma, ta, sa</b> o'rniga <b>mon, ton, son</b> ishlatiladi:"},
   {k:'ex',items:[["mon amie","mo-nami","mening dugonam"],["mon école","mo-nekol","mening maktabim"],["son adresse","so-nadres","uning manzili"]]},
   {k:'warn',bad:"ma amie",good:"mon amie",t:"Yana o'sha qoida: fransuzlar ikki unlining yonma-yon kelishini yoqtirmaydi."}
  ]},
  {h:"Oila a'zolari",b:[
   {k:'ex',items:[["mon père","moŋ per","otam"],["ma mère","ma mer","onam"],["mes parents","me paraŋ","ota-onam"],["mon frère","moŋ frer","akam / ukam"],["ma sœur","ma sör","opam / singlim"],["mon mari / ma femme","moŋ mari / ma fam","erim / xotinim"],["mon fils / ma fille","moŋ fis / ma fiy","o'g'lim / qizim"],["mes grands-parents","me graŋ paraŋ","bobo-buvim"]]},
   {k:'dialog',lines:[["Emma","C'est ta famille sur la photo ?","se ta famiy sür la foto","Rasmdagi oilangmi?"],["Jasur","Oui. Voici mon père, ma mère et mes deux sœurs.","ui vuasi moŋ per ma mer e me dö sör","Ha. Mana otam, onam va ikki singlim."],["Emma","Et ce garçon ?","e sö garsoŋ","Bu bola-chi?"],["Jasur","C'est mon petit frère. Son nom, c'est Timur.","se moŋ pöti frer soŋ noŋ se timur","Bu ukam. Ismi — Temur."]]}
  ]}
 ],
 sum:["mon/ma/mes, ton/ta/tes, son/sa/ses, notre/nos, votre/vos, leur/leurs.","Shakl OTGA qarab tanlanadi: Ali et sa mère, Marie et son père.","Unli bilan boshlangan ayol jinsidagi ot oldida: mon amie, mon école.","son/sa — «uning» (erkakniki ham, ayolniki ham)."],
 ex:[
  {t:"mc",q:"___ mère (mening)",o:["mon","ma","mes"],a:1},
  {t:"mc",q:"___ parents (mening)",o:["mon","ma","mes"],a:2},
  {t:"mc",q:"Marie et ___ frère",o:["son","sa","ses"],a:0},
  {t:"mc",q:"Ali et ___ sœur",o:["son","sa","ses"],a:1,why:"sœur — ayol jinsi: sa."},
  {t:"fill",q:"C'est ___ école. (mening)",a:["mon"]},
  {t:"mc",q:"«ularning uyi»",o:["leurs maison","leur maison","son maison"],a:1},
  {t:"mc",q:"___ enfants (sizning)",o:["votre","vos","vous"],a:1},
  {t:"order",uz:"Bu mening kitobim.",a:"C'est mon livre",d:["ma"]},
  {t:"match",pairs:[["notre","bizning"],["ta","sening (ayol jinsidagi ot)"],["mes","mening (ko'plik)"],["leurs","ularning (ko'plik)"]]},
  {t:"listen",say:"mon amie",o:["mon amie","ma mie","mon ami"],a:0},
  {t:"mc",q:"«bizning shahrimiz» (la ville)",o:["nos ville","notre ville","nôtre ville"],a:1},
  {t:"write",task:"Oilangiz haqida 2 ta gap yozing (mon, ma, mes bilan).",model:"Mon père s'appelle Karim. J'ai deux sœurs et mes sœurs sont étudiantes."}
 ]},

/* ---------------- 117. ALLER VA KELASI ZAMON ---------------- */
{id:117,u:5,t:"aller va yaqin kelasi zamon",fr:"Aller et le futur proche",mins:14,
 goal:"Qayerga borishni va nima qilmoqchi ekaningizni aytish.",
 why:"Bitta fe'l bilan ikki ish: «bozorga boraman» va «ertaga ishlayman» — kelasi zamonning eng oson shakli.",
 steps:[
  {h:"aller — bormoq",b:[
   {k:'tb',h:["Olmosh","aller","O'qilishi","O'zbekcha"],r:[["je","vais","jö ve","boraman"],["tu","vas","tü va","borasan"],["il / elle / on","va","il va","boradi"],["nous","allons","nu-zaloŋ","boramiz"],["vous","allez","vu-zale","borasiz"],["ils / elles","vont","il voŋ","borishadi"]]},
   {k:'tip',t:"aller -er bilan tugasa ham <b>noto'g'ri</b> fe'l — jadvalni alohida yodlang. Lekin nous va vous qoidaga mos."},
   {k:'chk',q:"Ils ___ au cinéma.",o:["vont","allez","va"],a:0}
  ]},
  {h:"«...ga» — à va artikl",b:[
   {k:'p',t:"Joyga borishni <b>à</b> (-ga) bildiradi. Lekin à + le va à + les birikib, yangi so'z bo'ladi:"},
   {k:'tb',h:["Birikma","Natija","Misol"],r:[["à + le","au (o)","Je vais au cinéma. — Kinoga boraman."],["à + la","à la","Je vais à la plage. — Plyajga boraman."],["à + l'","à l'","Je vais à l'école. — Maktabga boraman."],["à + les","aux (o)","Je vais aux toilettes. — Hojatxonaga boraman."]]},
   {k:'warn',bad:"à le parc",good:"au parc",t:"«à le» va «à les» hech qachon yozilmaydi."},
   {k:'chk',q:"Je vais ___ marché. (le marché)",o:["à le","au","à la"],a:1}
  ]},
  {h:"Shahar, davlat va uy",b:[
   {k:'tb',h:["Qayerga","Predlog","Misol"],r:[["shahar","à","à Paris, à Tachkent"],["ayol jinsidagi davlat (-e bilan)","en","en France, en Ouzbékistan"],["erkak jinsidagi davlat","au","au Japon, au Canada"],["ko'plikdagi davlat","aux","aux États-Unis"],["birovning uyiga","chez","chez moi, chez Paul, chez le médecin"]]},
   {k:'tip',t:"<b>Ouzbékistan</b> unli bilan boshlangani uchun — <b>en Ouzbékistan</b>. <b>chez</b> — «...nikiga, ...ning uyiga»: chez moi — uyimga."}
  ]},
  {h:"Yaqin kelasi zamon",b:[
   {k:'p',t:"Endi eng foydali qism. <b>aller + infinitiv</b> = «...moqchiman», «...aman (kelasida)»:"},
   {k:'formula',parts:[["je vais","a"],["+ infinitiv","v"]]},
   {k:'ex',items:[["Je vais manger.","jö ve maŋje","Ovqatlanaman. / Ovqatlanmoqchiman.","Je vais=men boraman (→ qilaman)|manger=yemoq"],["Demain, nous allons visiter Paris.","dömeŋ nu-zaloŋ vizite pari","Ertaga Parijni aylanamiz."],["Il va pleuvoir.","il va plövuar","Yomg'ir yog'adi."]]},
   {k:'uz',t:"O'zbekchada ham shunga o'xshash ibora bor: «qilib boraman», «o'qib ketaman». Fransuzlar «boraman» + fe'l bilan kelasi zamonni yasaydi."},
   {k:'warn',bad:"Je vais mange.",good:"Je vais manger.",t:"aller dan keyingi fe'l tuslanmaydi — infinitivda (-er) qoladi."}
  ]},
  {h:"Inkor va savol",b:[
   {k:'ex',items:[["Je ne vais pas travailler demain.","jö nö ve pa travaye dömeŋ","Ertaga ishlamayman."],["Qu'est-ce que tu vas faire ce week-end ?","keskö tü va fer sö wikend","Dam olish kuni nima qilasan?"],["Je vais aller chez mes parents.","jö ve-zale she me paraŋ","Ota-onamnikiga boraman."]]},
   {k:'chk',q:"«Men ertaga o'qiyman»",o:["Je vais étudie demain.","Je vais étudier demain.","Je va étudier demain."],a:1}
  ]}
 ],
 sum:["je vais, tu vas, il va, nous allons, vous allez, ils vont.","au (à+le), à la, à l', aux (à+les).","à Paris, en France, au Japon, chez moi.","aller + infinitiv = yaqin kelasi zamon: Je vais manger.","Inkor: Je ne vais pas + infinitiv."],
 ex:[
  {t:"fill",q:"Je ___ au cinéma.",a:["vais"]},
  {t:"mc",q:"Nous allons ___ parc.",o:["à le","au","à la","aux"],a:1},
  {t:"mc",q:"Elle va ___ école.",o:["au","à la","à l'","aux"],a:2},
  {t:"mc",q:"Je vais ___ France.",o:["à","en","au"],a:1},
  {t:"mc",q:"Ils ___ à la plage.",o:["vont","allez","va"],a:0},
  {t:"order",uz:"Ertaga men ishlayman.",a:"Demain je vais travailler",d:["vas"]},
  {t:"mc",q:"Qaysi gap <b>kelasi</b> zamonda?",o:["Je regarde un film.","Je vais regarder un film.","J'ai regardé un film."],a:1},
  {t:"fill",q:"Ce soir, je vais ___ chez Paul. (dîner)",a:["dîner"]},
  {t:"mc",q:"«Uyimga boraman»",o:["Je vais à ma maison.","Je vais chez moi.","Je vais en moi."],a:1},
  {t:"listen",say:"nous allons",o:["nous allons","vous allez","ils vont"],a:0},
  {t:"mc",q:"Je vais ___ Tachkent.",o:["à","en","au"],a:0},
  {t:"write",task:"Dam olish kuni nima qilmoqchisiz? aller + infinitiv bilan 2 ta gap yozing.",model:"Samedi, je vais aller au parc. Dimanche, je vais regarder un film."}
 ]},

/* ---------------- 118. FAIRE, VOULOIR, POUVOIR ---------------- */
{id:118,u:5,t:"faire, vouloir, pouvoir",fr:"Faire, vouloir, pouvoir",mins:14,
 goal:"Qilmoq, xohlamoq, qila olmoq — va ob-havo haqida gapirish.",
 why:"«Nima qilyapsan?», «Men ... xohlardim», «Mumkinmi?» — muloqotning eng kerakli fe'llari.",
 steps:[
  {h:"faire — qilmoq",b:[
   {k:'tb',h:["Olmosh","faire","O'qilishi"],r:[["je","fais","jö fe"],["tu","fais","tü fe"],["il / elle","fait","il fe"],["nous","faisons","nu fözoŋ"],["vous","faites","vu fet"],["ils / elles","font","il foŋ"]]},
   {k:'ex',items:[["Qu'est-ce que tu fais ?","keskö tü fe","Nima qilyapsan?"],["Je fais du sport.","jö fe dü spor","Sport bilan shug'ullanaman."],["Je fais la cuisine.","jö fe la küizin","Ovqat pishiraman."],["Je fais les courses.","jö fe le kurs","Bozorlik qilaman."]]},
   {k:'warn',bad:"vous faisez",good:"vous faites",t:"Bu noto'g'ri fe'lning eng mashhur istisnosi."}
  ]},
  {h:"Ob-havo",b:[
   {k:'p',t:"Ob-havo haqida fransuzlar «u qiladi» deyishadi — <b>il fait</b>:"},
   {k:'ex',items:[["Quel temps fait-il ?","kel taŋ fe-til","Havo qanday?"],["Il fait beau.","il fe bo","Havo yaxshi."],["Il fait chaud. / Il fait froid.","il fe sho / il fe frua","Issiq. / Sovuq."],["Il fait mauvais.","il fe move","Havo yomon."],["Il pleut.","il plö","Yomg'ir yog'yapti."],["Il neige.","il nej","Qor yog'yapti."]]},
   {k:'warn',bad:"Il est chaud. (havo haqida)",good:"Il fait chaud.",t:"«J'ai chaud» — men isib ketdim; «Il fait chaud» — havo issiq."},
   {k:'chk',q:"«Havo sovuq»",o:["Il est froid.","Il fait froid.","J'ai froid."],a:1}
  ]},
  {h:"vouloir — xohlamoq",b:[
   {k:'tb',h:["Olmosh","vouloir","O'qilishi"],r:[["je","veux","jö vö"],["tu","veux","tü vö"],["il / elle","veut","il vö"],["nous","voulons","nu vuloŋ"],["vous","voulez","vu vule"],["ils / elles","veulent","il völ"]]},
   {k:'p',t:"Odobli so'rov uchun <b>je voudrais</b> (jö vudre) — «xohlardim». Do'kon va kafeda doim shuni ishlating:"},
   {k:'ex',items:[["Je voudrais un café, s'il vous plaît.","jö vudre eŋ kafe sil vu ple","Bitta qahva iltimos."],["Tu veux un thé ?","tü vö eŋ te","Choy ichasanmi?"]]},
   {k:'warn',bad:"Je veux un café. (sotuvchiga)",good:"Je voudrais un café.",t:"«Je veux» notanishga qo'pol eshitiladi — xuddi «Menga qahva ber!» kabi."}
  ]},
  {h:"pouvoir — qila olmoq, mumkin",b:[
   {k:'tb',h:["Olmosh","pouvoir","O'qilishi"],r:[["je","peux","jö pö"],["tu","peux","tü pö"],["il / elle","peut","il pö"],["nous","pouvons","nu puvoŋ"],["vous","pouvez","vu puve"],["ils / elles","peuvent","il pöv"]]},
   {k:'formula',parts:[["vouloir / pouvoir","a"],["+ infinitiv","v"]]},
   {k:'ex',items:[["Je peux entrer ?","jö pö aŋtre","Kirsam bo'ladimi?"],["Vous pouvez répéter, s'il vous plaît ?","vu puve repete sil vu ple","Takrorlay olasizmi, iltimos?"],["Tu veux danser ?","tü vö daŋse","Raqsga tushishni xohlaysanmi?"]]},
   {k:'chk',q:"Nous ___ venir demain. (pouvoir)",o:["pouvez","pouvons","peuvent"],a:1}
  ]},
  {h:"Dialog: kafeda",b:[
   {k:'dialog',lines:[["Ofitsiant","Bonjour, vous voulez boire quelque chose ?","boŋjur vu vule buar kelkö shoz","Salom, biror narsa ichasizmi?"],["Siz","Oui, je voudrais un thé, s'il vous plaît.","ui jö vudre eŋ te sil vu ple","Ha, bitta choy iltimos."],["Ofitsiant","Et pour manger ?","e pur maŋje","Yeyish uchun-chi?"],["Siz","Je peux voir le menu ?","jö pö vuar lö mönü","Menyuni ko'rsam bo'ladimi?"],["Ofitsiant","Bien sûr !","byeŋ sür","Albatta!"]]}
  ]}
 ],
 sum:["faire: fais, fais, fait, faisons, faites, font.","Ob-havo: Il fait beau / chaud / froid; Il pleut; Il neige.","vouloir: veux, veux, veut, voulons, voulez, veulent. Odobli: je voudrais.","pouvoir: peux, peux, peut, pouvons, pouvez, peuvent.","vouloir / pouvoir + infinitiv: Je peux entrer ?"],
 ex:[
  {t:"fill",q:"Vous ___ du sport ?",a:["faites"]},
  {t:"mc",q:"«Havo issiq»",o:["Il est chaud.","Il fait chaud.","Il a chaud."],a:1},
  {t:"mc",q:"Kafeda odobli: «Je ___ un thé, s'il vous plaît.»",o:["veux","voudrais","peux"],a:1},
  {t:"fill",q:"Nous ___ venir demain. (pouvoir)",a:["pouvons"]},
  {t:"mc",q:"Ils ___ la cuisine. (faire)",o:["faisent","font","faites"],a:1},
  {t:"order",uz:"Raqsga tushishni xohlaysanmi?",a:"Tu veux danser",d:["peux"]},
  {t:"mc",q:"«Yomg'ir yog'yapti»",o:["Il fait pluie.","Il pleut.","Il neige."],a:1},
  {t:"match",pairs:[["je veux","xohlayman"],["je peux","qila olaman"],["je fais","qilaman"],["je voudrais","xohlardim"]]},
  {t:"listen",say:"Vous pouvez répéter ?",o:["Vous pouvez répéter ?","Vous voulez rester ?","Vous faites ça ?"],a:0},
  {t:"mc",q:"«Kirsam bo'ladimi?»",o:["Je veux entrer ?","Je peux entrer ?","Je fais entrer ?"],a:1},
  {t:"mc",q:"«Nima qilyapsan?»",o:["Qu'est-ce que tu fais ?","Qu'est-ce que tu veux ?","Où tu vas ?"],a:0},
  {t:"write",task:"Kafeda buyurtma bering: salom bering va odobli tarzda bir narsa so'rang (2 gap).",model:"Bonjour ! Je voudrais un café et un croissant, s'il vous plaît."}
 ]},

/* ---------------- 119. OVQAT: PARTITIF ---------------- */
{id:119,u:5,t:"Ovqat: du, de la, de l'",fr:"L'article partitif",mins:13,
 goal:"«Biroz non», «suv» kabi sanalmaydigan narsalar haqida gapirish va restoranda buyurtma berish.",
 why:"Ovqat, ichimlik, bozor — fransuz madaniyatining markazi. Bu darsdan keyin restoranda o'zingiz buyurtma bera olasiz.",
 steps:[
  {h:"Sanalmaydigan narsalar",b:[
   {k:'p',t:"Non, suv, go'sht kabi narsalarni «bitta, ikkita» deb sanamaymiz. Ularning <b>bir qismi</b> haqida gapirganda — partitiv artikl:"},
   {k:'tb',h:["","Artikl","Misol"],r:[["Erkak jinsi","du (dü)","du pain — non"],["Ayol jinsi","de la (dö la)","de la viande — go'sht"],["Unli oldida","de l' (dö l)","de l'eau — suv"],["Ko'plik","des (de)","des pâtes — makaron"]]},
   {k:'ex',items:[["Je mange du pain.","jö maŋj dü peŋ","Men non yeyman.","Je mange=yeyman|du pain=(biroz) non"],["Tu bois de l'eau ?","tü bua dö lo","Suv ichasanmi?"],["Elle achète de la viande.","el ashet dö la vyaŋd","U go'sht sotib olyapti."]]},
   {k:'uz',t:"O'zbekchada artikl umuman yo'q: «non yeyman». Fransuzlar esa «biroz» ma'nosini doim aytishadi — tushirib qoldirib bo'lmaydi."}
  ]},
  {h:"le yoki du?",b:[
   {k:'p',t:"Bu fransuz tilidagi eng nozik farqlardan biri. Fe'lga qarang:"},
   {k:'tb',h:["Fe'l turi","Artikl","Misol"],r:[["yoqtirish: aimer, adorer, détester, préférer","le, la, les (umuman)","J'aime le chocolat."],["yemoq, ichmoq, sotib olmoq, xohlamoq","du, de la, des (biroz)","Je mange du chocolat."]]},
   {k:'tip',t:"<b>J'aime le chocolat</b> — men umuman shokoladni yaxshi ko'raman. <b>Je mange du chocolat</b> — hozir biroz shokolad yeyapman."},
   {k:'chk',q:"J'adore ___ fromage.",o:["du","le","de"],a:1,why:"adorer — yoqtirish fe'li: umuman, le."}
  ]},
  {h:"de ga aylanadi",b:[
   {k:'p',t:"Ikki holatda hammasi oddiy <b>de</b> (unli oldida <b>d'</b>) bo'ladi:"},
   {k:'p',t:"<b>1. Inkorda:</b>"},
   {k:'ex',items:[["Je ne bois pas de café.","jö nö bua pa dö kafe","Men qahva ichmayman."],["Il n'y a plus de pain.","il nya plü dö peŋ","Non qolmadi."]]},
   {k:'p',t:"<b>2. Miqdor so'zlaridan keyin:</b>"},
   {k:'ex',items:[["beaucoup de sucre","boku dö sükr","ko'p shakar"],["un peu de sel","eŋ pö dö sel","ozgina tuz"],["un kilo de pommes","eŋ kilo dö pom","bir kilo olma"],["une bouteille d'eau","ün butey do","bir shisha suv"],["un verre de lait","eŋ ver dö le","bir stakan sut"]]},
   {k:'chk',q:"un kilo ___ tomates",o:["des","de","du"],a:1}
  ]},
  {h:"Ovqat lug'ati",b:[
   {k:'ex',items:[["le pain","lö peŋ","non"],["la viande","la vyaŋd","go'sht"],["le poulet","lö pule","tovuq go'shti"],["le poisson","lö puasoŋ","baliq"],["le riz","lö ri","guruch"],["les légumes","le legüm","sabzavotlar"],["les fruits","le früi","mevalar"],["le fromage","lö fromaj","pishloq"],["le lait","lö le","sut"],["le thé / le café","lö te / lö kafe","choy / qahva"]]}
  ]},
  {h:"Restoranda",b:[
   {k:'dialog',lines:[["Ofitsiant","Vous avez choisi ?","vu-zave shuazi","Tanladingizmi?"],["Siz","Oui. Je voudrais du poulet avec du riz.","ui jö vudre dü pule avek dü ri","Ha. Guruch bilan tovuq go'shti xohlardim."],["Ofitsiant","Et comme boisson ?","e kom buasoŋ","Ichimlikka-chi?"],["Siz","De l'eau, s'il vous plaît. Je ne bois pas d'alcool.","dö lo sil vu ple jö nö bua pa dalkol","Suv, iltimos. Men spirtli ichimlik ichmayman."],["Siz","L'addition, s'il vous plaît !","ladisyoŋ sil vu ple","Hisobni keltiring, iltimos!"]]},
   {k:'tip',t:"<b>L'addition</b> — restorandagi hisob. Fransiyada ofitsiantni so'ramaguningizcha hisob keltirilmaydi."}
  ]}
 ],
 sum:["du (erkak), de la (ayol), de l' (unli), des (ko'plik) — «biroz».","Yoqtirish fe'llaridan keyin — le/la: J'aime le café.","Yemoq/ichmoq/olmoq dan keyin — du/de la: Je bois du café.","Inkorda va miqdordan keyin — de: pas de café, beaucoup de sucre.","Je voudrais ... / L'addition, s'il vous plaît."],
 ex:[
  {t:"mc",q:"Je bois ___ eau.",o:["du","de la","de l'","des"],a:2},
  {t:"mc",q:"Il mange ___ pain.",o:["du","de la","le"],a:0},
  {t:"mc",q:"Elle n'achète pas ___ viande.",o:["de la","du","de"],a:2},
  {t:"mc",q:"J'aime ___ fromage.",o:["du","le","de"],a:1},
  {t:"fill",q:"Je voudrais ___ salade.",a:["de la"]},
  {t:"mc",q:"un kilo ___ pommes",o:["des","de","du"],a:1},
  {t:"order",uz:"Biz guruch yeymiz.",a:"Nous mangeons du riz",d:["le"]},
  {t:"match",pairs:[["du pain","non"],["de la viande","go'sht"],["de l'eau","suv"],["du poisson","baliq"]]},
  {t:"listen",say:"L'addition, s'il vous plaît",o:["L'addition, s'il vous plaît","La boisson, s'il vous plaît","La salade, s'il vous plaît"],a:0},
  {t:"mc",q:"«ko'p shakar»",o:["beaucoup du sucre","beaucoup de sucre","beaucoup sucre"],a:1},
  {t:"mc",q:"Je déteste ___ poisson.",o:["du","le","de"],a:1},
  {t:"write",task:"Restoranda buyurtma bering: nima yeyishingiz va nima ichishingizni yozing (du / de la bilan).",model:"Je voudrais du poulet avec des légumes et de l'eau, s'il vous plaît."}
 ]},

/* ---------------- 120. PASSÉ COMPOSÉ ---------------- */
{id:120,u:5,t:"O'tgan zamon: passé composé",fr:"Le passé composé",mins:15,
 goal:"Kecha nima qilganingizni aytish — fransuz tilidagi asosiy o'tgan zamon.",
 why:"Bu A1 ning cho'qqisi: endi hozirgi, kelasi va o'tgan zamonda gapira olasiz.",
 steps:[
  {h:"Ikki qismdan iborat",b:[
   {k:'p',t:"passé composé — «tuzilgan o'tgan zamon». U ikki qismdan iborat: yordamchi fe'l <b>avoir</b> (hozirgi zamonda) + asosiy fe'lning <b>participe passé</b> shakli:"},
   {k:'formula',parts:[["avoir","a"],["+ participe passé","v"]]},
   {k:'ex',items:[["J'ai mangé.","je maŋje","Men ovqatlandim.","J'ai=menda bor (yordamchi)|mangé=yegan"],["Tu as parlé.","tü a parle","Sen gapirding."],["Nous avons regardé un film.","nu-zavoŋ rögarde eŋ film","Biz film ko'rdik."]]},
   {k:'uz',t:"O'zbekchada ham shunga o'xshash: «yeb <b>qo'ydim</b>», «ko'rib <b>chiqdim</b>». Fransuzlarda yordamchi fe'l har doim oldinda keladi."}
  ]},
  {h:"participe passé qanday yasaladi",b:[
   {k:'p',t:"-er fe'llarida juda oson: <b>-er → -é</b>. Talaffuz o'zgarmaydi!"},
   {k:'tb',h:["Infinitiv","Participe","O'qilishi"],r:[["parler","parlé","parle"],["manger","mangé","maŋje"],["regarder","regardé","rögarde"],["travailler","travaillé","travaye"]]},
   {k:'tb',h:["Olmosh","manger → passé composé"],r:[["j'","ai mangé"],["tu","as mangé"],["il / elle","a mangé"],["nous","avons mangé"],["vous","avez mangé"],["ils / elles","ont mangé"]]},
   {k:'chk',q:"travailler → j'ai ___",o:["travailler","travaillé","travaillait"],a:1}
  ]},
  {h:"Noto'g'ri participe'lar",b:[
   {k:'p',t:"Eng ko'p ishlatiladigan 8 ta fe'lning participe'si yodlanadi:"},
   {k:'tb',h:["Fe'l","Participe","Misol"],r:[["faire","fait (fe)","J'ai fait du sport."],["être","été (ete)","J'ai été malade."],["avoir","eu (ü)","J'ai eu peur."],["prendre","pris (pri)","J'ai pris le bus."],["voir","vu (vü)","J'ai vu un film."],["boire","bu (bü)","J'ai bu un café."],["lire","lu (lü)","J'ai lu un livre."],["finir","fini (fini)","J'ai fini."]]},
   {k:'chk',q:"voir → j'ai ___",o:["voiré","vu","vois"],a:1}
  ]},
  {h:"Harakat fe'llari — être bilan",b:[
   {k:'p',t:"Taxminan 15 ta fe'l (asosan <b>harakat</b>: borish, kelish, kirish, chiqish) avoir emas, <b>être</b> bilan tuslanadi:"},
   {k:'tb',h:["Fe'l","Participe","Ma'nosi"],r:[["aller","allé","bormoq"],["venir","venu","kelmoq"],["arriver","arrivé","yetib kelmoq"],["partir","parti","ketmoq"],["entrer / sortir","entré / sorti","kirmoq / chiqmoq"],["rester","resté","qolmoq"],["tomber","tombé","yiqilmoq"],["naître","né","tug'ilmoq"]]},
   {k:'p',t:"être bilan participe egaga <b>moslashadi</b> — xuddi sifat kabi: ayol uchun <b>+e</b>, ko'plik uchun <b>+s</b>:"},
   {k:'ex',items:[["Il est allé au cinéma.","il e-tale o sinema","U kinoga bordi. (erkak)"],["Elle est allée au cinéma.","el e-tale o sinema","U kinoga bordi. (ayol)"],["Nous sommes arrivés.","nu som-zarive","Biz yetib keldik."],["Je suis né à Boukhara.","jö süi ne a buxara","Men Buxoroda tug'ilganman."]]},
   {k:'chk',q:"Marie est ___ hier. (arriver)",o:["arrivé","arrivée","arrivés"],a:1}
  ]},
  {h:"Inkor va vaqt so'zlari",b:[
   {k:'p',t:"Inkorda ne ... pas <b>yordamchi fe'lni</b> o'rab oladi:"},
   {k:'formula',parts:[["ne","a"],["ai / suis","v"],["pas","a"],["+ participe","o"]]},
   {k:'ex',items:[["Je n'ai pas mangé.","jö ne pa maŋje","Men ovqatlanmadim."],["Il n'est pas venu.","il ne pa vönü","U kelmadi."]]},
   {k:'ex',items:[["hier","yer","kecha"],["hier soir","yer suar","kecha kechqurun"],["ce matin","sö mateŋ","bugun ertalab"],["la semaine dernière","la sömen dernyer","o'tgan hafta"],["l'année dernière","lane dernyer","o'tgan yili"]]}
  ]},
  {h:"Kecha nima qildingiz?",b:[
   {k:'dialog',lines:[["Chloé","Qu'est-ce que tu as fait hier ?","keskö tü a fe yer","Kecha nima qilding?"],["Bobur","Le matin, j'ai travaillé. L'après-midi, je suis allé au parc.","lö mateŋ je travaye lapremidi jö süi-zale o park","Ertalab ishladim. Tushdan keyin parkka bordim."],["Chloé","Et le soir ?","e lö suar","Kechqurun-chi?"],["Bobur","J'ai regardé un film et j'ai mangé une pizza.","je rögarde eŋ film e je maŋje ün pidza","Film ko'rdim va pitsa yedim."],["Chloé","Super journée !","süper jurne","Zo'r kun bo'libdi!"]]},
   {k:'memo',t:"Tabriklaymiz! A1 grammatikasining asosi tugadi: endi siz o'zingizni tanishtira olasiz, savol bera olasiz va uch zamonda gapira olasiz."}
  ]}
 ],
 sum:["avoir + participe passé: J'ai mangé.","-er → -é: parler → parlé.","Yodlanadigan: fait, été, eu, pris, vu, bu, lu, fini.","Harakat fe'llari être bilan: Je suis allé(e); participe moslashadi (+e, +s).","Inkor: Je n'ai pas mangé. Vaqt: hier, ce matin, la semaine dernière."],
 ex:[
  {t:"mc",q:"Hier, j'___ mangé une pizza.",o:["suis","ai","as"],a:1},
  {t:"fill",q:"Nous avons ___ un film. (regarder)",a:["regardé"]},
  {t:"mc",q:"Elle ___ allée à Paris.",o:["a","est","ai"],a:1},
  {t:"mc",q:"<b>faire</b> ning participe passé:",o:["fairé","fais","fait"],a:2},
  {t:"mc",q:"«J'ai fini» inkor shaklida:",o:["Je n'ai fini pas.","Je n'ai pas fini.","Je ne pas ai fini."],a:1},
  {t:"mc",q:"Marie est ___ hier. (arriver)",o:["arrivé","arrivée","arrivés"],a:1},
  {t:"order",uz:"Kecha men film ko'rdim.",a:"Hier j'ai vu un film",d:["vois"]},
  {t:"fill",q:"Ils ont ___ un café. (boire)",a:["bu"]},
  {t:"match",pairs:[["prendre","pris"],["voir","vu"],["lire","lu"],["être","été"]]},
  {t:"listen",say:"Je suis allé au parc",o:["Je suis allé au parc","J'ai allé au parc","Je vais au parc"],a:0},
  {t:"mc",q:"Qaysi fe'l <b>être</b> bilan tuslanadi?",o:["manger","venir","regarder"],a:1},
  {t:"write",task:"Kecha nima qildingiz? passé composé bilan 2–3 ta gap yozing.",model:"Hier, j'ai travaillé. Le soir, je suis allé chez mes parents et j'ai regardé un film."}
 ]}
);
