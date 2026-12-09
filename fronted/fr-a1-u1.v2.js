/* ========== FRANSUZ A1 · v2 · 1-BO'LIM: O'QISH VA SALOMLASHISH ==========
   Dars: {id,u,t,fr,mins,goal,why,steps:[{h,b:[blok...]}],sum:[..],ex:[..]}
   Bloklar:
     {k:'p', t:html}                          oddiy matn
     {k:'ex', items:[[fr, o'qilishi, uz, "so'z=tarjima|so'z=tarjima"]]}
     {k:'tb', h:[..], r:[[..]], pr:ustun}     jadval (pr — o'qilishi ustuni raqami, ixtiyoriy)
     {k:'grid', items:[[belgi, fr, o'qilishi]]}  bosilganda eshitiladigan kataklar
     {k:'formula', parts:[[matn, tur]]}       tur: a (asosiy), v (o'zgaruvchi), o (oddiy)
     {k:'dialog', lines:[[kim, fr, o'qilishi, uz]]}
     {k:'tip'|'uz'|'memo', t:html}            eslatma / o'zbek tili bilan / yodlash usuli
     {k:'warn', bad, good, t}                 ko'p uchraydigan xato
     {k:'chk', q, o:[..], a, why}             dars ichidagi tekshiruv
   O'qilishi belgilari: ö — lablar yumaloq «o» va «e» orasi; ü — lablar «u», til «i»; ŋ — burun tovushi (n aytilmaydi). */
window.__WD_FR_A1=window.__WD_FR_A1||[];
window.__WD_FR_UNITS={1:"O'qish va salomlashish",2:"Ot, artikl va asosiy fe'llar",3:"Raqamlar va vaqt",4:"Gap tuzish",5:"Kundalik hayot"};
window.__WD_FR_A1.push(

/* ---------------- 101. ALIFBO VA BELGILAR ---------------- */
{id:101,u:1,t:"Fransuz alifbosi va belgilar",fr:"L'alphabet",mins:10,
 goal:"Fransuzcha harflar, urg'u belgilari va ilovadagi o'qilish belgilarini tushunish.",
 why:"Fransuz tilida so'z yozilganidek o'qilmaydi. Shuning uchun avval o'qishni o'rganamiz — keyingi hamma darslar shunga tayanadi.",
 steps:[
  {h:"Siz allaqachon fransuzcha bilasiz",b:[
   {k:'p',t:"O'zbek va rus tillariga yuzlab so'z aynan fransuz tilidan kirgan. Quyidagilarni bosib eshiting — tanish eshitiladi:"},
   {k:'ex',items:[["le restaurant","lö restoraŋ","restoran"],["l'hôtel","lotel","mehmonxona, otel"],["le café","lö kafe","qahva, kafe"],["le métro","lö metro","metro"],["le bureau","lö büro","ofis, byuro"],["la télévision","la televizyoŋ","televizor"]]},
   {k:'uz',t:"<b>Restoran, kafe, metro, byuro, pyure, parfyum, garderob</b> — bularning hammasi fransuzcha. Demak, siz noldan emas, biroz oldinroqdan boshlayapsiz."}
  ]},
  {h:"Yozilishi va o'qilishi har xil",b:[
   {k:'p',t:"O'zbek tilida so'z qanday yozilsa, shunday o'qiladi. Fransuz tilida esa <b>bir nechta harf bitta tovush</b> berishi, ba'zi harflar esa <b>umuman o'qilmasligi</b> mumkin."},
   {k:'ex',items:[["beaucoup","boku","ko'p"],["Bordeaux","bordo","Bordo (shahar)"],["l'oiseau","luazo","qush"]]},
   {k:'tip',t:"«Bordeaux» — 8 ta harf, lekin atigi 2 bo'g'in: <b>bor-do</b>. Qo'rqmang: bunda tartib bor, va u 3–4 ta qoidadan iborat. Keyingi darsda hammasini ko'rib chiqamiz."},
   {k:'chk',q:"«beaucoup» qanday o'qiladi?",o:["be-a-u-kup","boku","bokup"],a:1,why:"eau — «o», ou — «u», oxirgi p o'qilmaydi: boku."}
  ]},
  {h:"Ilovadagi o'qilish belgilari",b:[
   {k:'p',t:"Har bir fransuzcha so'z ostida uning <b>o'qilishini o'zbek harflarida</b> beramiz. O'zbek tilida yo'q 3 ta tovush uchun maxsus belgi ishlatamiz:"},
   {k:'tb',h:["Belgi","Qanday aytiladi","Misol"],r:[["ö","Lablarni «o» deyotgandek yumaloqlang, lekin «e» deng","je — jö (men)"],["ü","Lablarni «u» deyotgandek cho'chchaytiring, lekin «i» deng","tu — tü (sen)"],["ŋ","Unli tovushni burundan chiqaring, «n» ni aytmang","bon — boŋ (yaxshi)"]]},
   {k:'ex',items:[["je","jö","men"],["tu","tü","sen"],["bon","boŋ","yaxshi"]]},
   {k:'uz',t:"<b>ŋ</b> o'zbekcha «ng» ga yaqin (masalan «tong» so'zining oxiri), faqat «g» umuman eshitilmaydi — havo burundan chiqadi."}
  ]},
  {h:"Urg'u va R harfi",b:[
   {k:'p',t:"Fransuz tilida urg'u <b>doim oxirgi bo'g'inga</b> tushadi. Bu o'zbek tiliga juda o'xshaydi, shuning uchun siz uchun oson."},
   {k:'ex',items:[["Paris","pa-RI","Parij"],["le chocolat","lö sho-ko-LA","shokolad"],["merci","mer-SI","rahmat"]]},
   {k:'p',t:"<b>R</b> esa til uchi bilan emas, <b>tomoq</b> bilan aytiladi — o'zbekcha <b>«g'»</b> ga juda yaqin, faqat yumshoqroq. «g'isht» so'zining boshini ayting: fransuzcha R shu."},
   {k:'ex',items:[["rouge","ruj","qizil"],["la rue","la rü","ko'cha"]]}
  ]},
  {h:"Urg'u belgilari",b:[
   {k:'p',t:"Ba'zi unlilar ustida belgi bo'ladi. Ular tovushni o'zgartiradi yoki ma'noni farqlaydi:"},
   {k:'tb',h:["Belgi","Nima qiladi","Misol"],r:[["é","tor «e»","le café — lö kafe"],["è, ê","ochiq «e» (og'iz kengroq)","la mère — la mer (ona)"],["ç","doim «s» deb o'qiladi","ça — sa, le garçon — lö garsoŋ"],["à, ù","tovush o'zgarmaydi, ma'no farqlanadi","a (bor) — à (-ga); ou (yoki) — où (qayerda)"],["ë, ï","oldingi unlidan ajratib o'qiladi","Noël — no-el (Rojdestvo)"]]},
   {k:'warn',bad:"garcon (k bilan o'qish)",good:"garçon — garsoŋ",t:"Belgisiz «c» a, o, u oldida «k» bo'ladi. «ç» esa doim «s»."},
   {k:'chk',q:"«où» so'zi nimani bildiradi?",o:["yoki","qayerda","-ga"],a:1,why:"ou — yoki; où (belgili) — qayerda. Talaffuzi bir xil: u."}
  ]},
  {h:"Alifbo",b:[
   {k:'p',t:"Harflar 26 ta — ingliz alifbosi bilan bir xil, faqat nomlari boshqacha. Ismingizni harflab aytishda kerak bo'ladi. Katakchani bosing — nomi eshitiladi:"},
   {k:'grid',items:[["A","a","a"],["B","bé","be"],["C","cé","se"],["D","dé","de"],["E","e","ö"],["F","effe","ef"],["G","gé","je"],["H","hache","ash"],["I","i","i"],["J","ji","ji"],["K","ka","ka"],["L","elle","el"],["M","emme","em"],["N","enne","en"],["O","o","o"],["P","pé","pe"],["Q","qu","kü"],["R","erre","er"],["S","esse","es"],["T","té","te"],["U","u","ü"],["V","vé","ve"],["W","double vé","dubl ve"],["X","ixe","iks"],["Y","i grec","i grek"],["Z","zède","zed"]]},
   {k:'memo',t:"Eng ko'p adashtiriladigan uchtasi: <b>E</b> — «ö», <b>G</b> — «je», <b>J</b> — «ji». Inglizchadagidan farqli!"}
  ]}
 ],
 sum:["Fransuzcha so'z yozilganidek o'qilmaydi — har bir misol ostidagi o'qilishga qarang.","ö, ü, ŋ — o'zbek tilida yo'q uchta tovush.","Urg'u doim oxirgi bo'g'inda, R — tomoqdan (g' ga yaqin).","ç — doim «s»; é — tor e; è/ê — ochiq e."],
 ex:[
  {t:"mc",q:"<b>ç</b> harfi qanday o'qiladi?",o:["k","s","ch","ts"],a:1,why:"ç — doim «s»: ça (sa), garçon (garsoŋ)."},
  {t:"listen",say:"le café",o:["le café","le cadeau","le canapé"],a:0},
  {t:"mc",q:"Fransuz tilida urg'u qaysi bo'g'inga tushadi?",o:["Birinchi","Oxirgi","O'rtadagi","Har xil"],a:1},
  {t:"match",pairs:[["é","tor e"],["è","ochiq e"],["ç","s"],["ü","lablar u, til i"]]},
  {t:"mc",q:"«Bordeaux» qanday o'qiladi?",o:["bordeaux","bordo","bordoks","bordeoks"],a:1},
  {t:"mc",q:"<b>où</b> so'zining ma'nosi:",o:["yoki","qayerda","va","-ga"],a:1},
  {t:"listen",say:"merci",o:["merci","mardi","marché"],a:0},
  {t:"mc",q:"Fransuzcha R qaysi o'zbek tovushiga yaqin?",o:["r (til uchi bilan)","g'","x","l"],a:1},
  {t:"mc",q:"«G» harfining fransuzcha nomi:",o:["ji","je","ge","gi"],a:1,why:"G — «je», J — «ji». Inglizchaning teskarisi."},
  {t:"fill",q:"«garsoŋ» deb o'qiladigan so'z: gar___on",a:["ç"],why:"o oldida «s» tovushi uchun ç kerak."},
  {t:"mc",q:"<b>ŋ</b> belgisi nimani bildiradi?",o:["n ni qattiq ayting","burun tovushi, n aytilmaydi","ng deb aniq ayting","bu harf o'qilmaydi"],a:1}
 ]},

/* ---------------- 102. O'QISH QOIDALARI ---------------- */
{id:102,u:1,t:"O'qish qoidalari",fr:"Lire le français",mins:13,
 goal:"Har qanday fransuzcha so'zni to'g'ri o'qish uchun 5 ta asosiy qoida.",
 why:"Bu qoidalarni bilsangiz, notanish so'zni ham 90% to'g'ri o'qiy olasiz.",
 steps:[
  {h:"1-qoida: oxirgi undosh ko'pincha o'qilmaydi",b:[
   {k:'p',t:"So'z oxiridagi <b>d, t, s, x, z, p</b> odatda yoziladi, lekin <b>aytilmaydi</b>."},
   {k:'ex',items:[["petit","pöti","kichik"],["grand","graŋ","katta"],["Paris","pari","Parij"],["trop","tro","juda, haddan ortiq"],["deux","dö","ikki"]]},
   {k:'p',t:"Istisno: <b>c, r, f, l</b> bilan tugasa — odatda o'qiladi. Yodlash uchun inglizcha <b>CaReFuL</b> (ehtiyotkor) so'zini eslang."},
   {k:'ex',items:[["avec","avek","bilan"],["bonjour","boŋjur","salom"],["neuf","nöf","to'qqiz; yangi"],["il","il","u"]]},
   {k:'warn',bad:"parler — parler (r ni aytish)",good:"parler — parle",t:"-er bilan tugagan fe'llarda r o'qilmaydi. Bu CaReFuL ning eng muhim istisnosi."}
  ]},
  {h:"2-qoida: oxirgi e va -ent o'qilmaydi",b:[
   {k:'p',t:"So'z oxiridagi <b>e</b> aytilmaydi, lekin undan oldingi undoshni «uyg'otadi»:"},
   {k:'ex',items:[["la table","la tabl","stol"],["madame","madam","xonim"],["petite","pötit","kichik (ayol jinsi)"]]},
   {k:'tip',t:"Solishtiring: <b>petit</b> (pöti) — t o'qilmaydi; <b>petite</b> (pötit) — oxirgi e tufayli t eshitiladi. Bu jinsni quloq bilan farqlashga yordam beradi."},
   {k:'p',t:"Fe'l oxiridagi <b>-ent</b> ham butunlay o'qilmaydi:"},
   {k:'ex',items:[["ils parlent","il parl","ular gapirishadi","ils=ular|parlent=gapirishadi"]]},
   {k:'chk',q:"«ils mangent» qanday o'qiladi?",o:["il manjent","il maŋj","ilz manjaŋ"],a:1,why:"-ent o'qilmaydi, ils dagi s ham undosh oldida jim."}
  ]},
  {h:"3-qoida: unli birikmalar",b:[
   {k:'p',t:"Ikki-uch unli birga kelsa, ular <b>bitta yangi tovush</b> beradi. Bu jadvalni bir marta yaxshilab ko'rib chiqing:"},
   {k:'tb',h:["Yozilishi","O'qilishi","Misol"],r:[["ou","u","vous — vu (siz)"],["oi","ua","moi — mua (men), trois — trua (uch)"],["au, eau","o","l'eau — lo (suv), beau — bo (chiroyli)"],["ai, ei","e","le lait — lö le (sut)"],["eu, œu","ö","deux — dö (ikki), la sœur — la sör (opa)"],["u","ü","la rue — la rü (ko'cha)"],["é, -er, -ez, et","e","parler — parle, le nez — lö ne, et — e (va)"]]},
   {k:'warn',bad:"vous — vous (o-u)",good:"vous — vu",t:"ou har doim bitta «u». Fransuzcha «u» harfi esa — boshqa tovush (ü)."},
   {k:'chk',q:"«moi» qanday o'qiladi?",o:["moy","mua","moi"],a:1}
  ]},
  {h:"4-qoida: undosh birikmalar",b:[
   {k:'tb',h:["Yozilishi","O'qilishi","Misol"],r:[["ch","sh","le chat — lö sha (mushuk)"],["gn","ny","la montagne — la moŋtany (tog')"],["qu","k","qui — ki (kim)"],["ph","f","la photo — la foto"],["th","t","le thé — lö te (choy)"],["h","o'qilmaydi","l'hôtel — lotel"],["ill","iy","la fille — la fiy (qiz)"]]},
   {k:'p',t:"<b>c</b> va <b>g</b> keyingi harfga qarab o'zgaradi:"},
   {k:'tb',h:["Holat","O'qilishi","Misol"],r:[["c + e, i","s","merci — mersi"],["c + a, o, u","k","le café — lö kafe"],["g + e, i","j","rouge — ruj (qizil)"],["g + a, o, u","g","la gare — la gar (vokzal)"],["s ikki unli orasida","z","la maison — la mezoŋ (uy)"]]},
   {k:'chk',q:"«le chat» qanday o'qiladi?",o:["lö chat","lö sha","lö shat"],a:1,why:"ch — sh, oxirgi t o'qilmaydi."}
  ]},
  {h:"5-qoida: burun tovushlari (ŋ)",b:[
   {k:'p',t:"Unli + <b>n</b> yoki <b>m</b> bo'lsa va undan keyin unli kelmasa — <b>n aytilmaydi</b>, havo burundan chiqadi. Fransuz tilining eng xos tovushi."},
   {k:'tb',h:["Yozilishi","O'qilishi","Misol"],r:[["an, en, am, em","aŋ","l'enfant — laŋfaŋ (bola), le temps — lö taŋ (vaqt)"],["on, om","oŋ","bonjour — boŋjur, le nom — lö noŋ (ism)"],["in, ain, ein, un","eŋ","le vin — lö veŋ (vino), le pain — lö peŋ (non)"]]},
   {k:'warn',bad:"bonne — boŋ",good:"bonne — bon",t:"nn yoki n dan keyin unli kelsa, tovush burunga o'tmaydi: une (ün), bonne (bon), ami."},
   {k:'chk',q:"Qaysi so'zda burun tovushi <b>bor</b>?",o:["une","le pain","bonne","l'ami"],a:1}
  ]},
  {h:"Bog'lanish va qisqarish",b:[
   {k:'p',t:"<b>Bog'lanish (liaison):</b> odatda jim bo'lgan oxirgi undosh keyingi so'z unli bilan boshlansa, unga ulanib o'qiladi. s va x bunda «z» bo'ladi."},
   {k:'ex',items:[["les amis","le-zami","do'stlar"],["vous avez","vu-zave","sizda bor"],["deux euros","dö-zöro","ikki yevro"]]},
   {k:'p',t:"<b>Qisqarish (élision):</b> le, la, je, ne kabi qisqa so'zlar unli oldida oxirgi harfini yo'qotib, apostrof (') oladi:"},
   {k:'ex',items:[["l'ami","lami","do'st (le ami emas)"],["j'ai","je","menda bor (je ai emas)"]]},
   {k:'memo',t:"Fransuzlar ikki unlining yonma-yon kelishini yoqtirmaydi — shuning uchun yo bog'lashadi, yo qisqartirishadi."}
  ]}
 ],
 sum:["Oxirgi d, t, s, x, z, p o'qilmaydi; c, r, f, l odatda o'qiladi (CaReFuL), lekin -er da r jim.","Oxirgi e va fe'ldagi -ent o'qilmaydi.","ou = u, oi = ua, au/eau = o, ai = e, eu = ö, u = ü.","ch = sh, gn = ny, qu = k, h o'qilmaydi; c/g e va i oldida s/j bo'ladi.","an/en = aŋ, on = oŋ, in/ain/un = eŋ."],
 ex:[
  {t:"mc",q:"Qaysi so'zda oxirgi harf <b>o'qiladi</b>?",o:["petit","Paris","avec","grand"],a:2,why:"c bilan tugaydi — CaReFuL: avek."},
  {t:"mc",q:"<b>vous</b> qanday o'qiladi?",o:["vus","vu","vaus","vo"],a:1},
  {t:"listen",say:"trois",o:["trois","très","train"],a:0},
  {t:"match",pairs:[["ou","u"],["oi","ua"],["ch","sh"],["eau","o"]]},
  {t:"mc",q:"<b>la maison</b> qanday o'qiladi?",o:["la maison","la mezoŋ","la meson","la mezon"],a:1,why:"ai — e, ikki unli orasidagi s — z, on — oŋ."},
  {t:"mc",q:"Qaysi so'zda <b>burun tovushi</b> bor?",o:["le pain","la fille","une","l'ami"],a:0},
  {t:"mc",q:"<b>parler</b> qanday o'qiladi?",o:["parler","parle","parl","parlö"],a:1},
  {t:"listen",say:"la montagne",o:["la montagne","la campagne","la monnaie"],a:0},
  {t:"mc",q:"<b>les amis</b> qanday o'qiladi?",o:["les a-mis","le-ami","le-zami","les-ami"],a:2},
  {t:"mc",q:"«le ami» to'g'ri yozilishi:",o:["le ami","la ami","l'ami","lé ami"],a:2},
  {t:"mc",q:"<b>rouge</b> qanday o'qiladi?",o:["ruge","ruj","rug","rauj"],a:1,why:"ou — u, g + e — j, oxirgi e jim."},
  {t:"listen",say:"le chat",o:["le chat","le chant","la chatte"],a:0}
 ]},

/* ---------------- 103. SALOMLASHISH ---------------- */
{id:103,u:1,t:"Salomlashish va tanishuv",fr:"Se présenter",mins:12,
 goal:"Salomlashish, o'zingizni tanishtirish, tu va vous farqi, odob so'zlari.",
 why:"Bu darsdan keyin fransuz bilan birinchi 30 soniyalik suhbatni o'tkaza olasiz.",
 steps:[
  {h:"Salomlashish",b:[
   {k:'ex',items:[["Bonjour !","boŋjur","Salom! (ertalabdan kechgacha, hammaga)"],["Bonsoir !","boŋsuar","Xayrli kech! (taxminan soat 18 dan keyin)"],["Salut !","salü","Salom! (faqat do'st va tanishlarga)"]]},
   {k:'tip',t:"Fransiyada do'konga, dorixonaga, avtobusga kirganda <b>«Bonjour»</b> deyish shart — aks holda qo'pol hisoblanadi. Notanish kishiga yana <b>madame</b> (madam) yoki <b>monsieur</b> (mösyö) qo'shiladi."},
   {k:'ex',items:[["Bonjour, madame.","boŋjur madam","Assalomu alaykum (ayolga)."],["Bonjour, monsieur.","boŋjur mösyö","Assalomu alaykum (erkakka)."]]}
  ]},
  {h:"Xayrlashish",b:[
   {k:'ex',items:[["Au revoir !","o rövuar","Xayr! (har qanday vaziyatda)"],["À bientôt !","a byeŋto","Tez orada ko'rishguncha!"],["À demain !","a dömeŋ","Ertagacha!"],["Bonne journée !","bon jurne","Kuningiz yaxshi o'tsin!"],["Bonne nuit !","bon nüi","Xayrli tun! (uxlashdan oldin)"]]},
   {k:'warn',bad:"Kechqurun uchrashganda: Bonne nuit !",good:"Bonsoir !",t:"Bonne nuit faqat xayrlashib, uxlashga ketayotganda aytiladi."}
  ]},
  {h:"tu yoki vous?",b:[
   {k:'p',t:"Fransuz tilida «sen» va «siz» bor — xuddi o'zbek tilidagidek:"},
   {k:'tb',h:["","Kimga","Misol"],r:[["tu (tü)","do'st, oila, tengdosh, bola","Ça va, toi ? — Qalaysan?"],["vous (vu)","notanish, katta yoshli, o'qituvchi, sotuvchi","Comment allez-vous ? — Qalaysiz?"],["vous (vu)","bir nechta odam (har doim)","Bonjour à vous ! — Hammangizga salom!"]]},
   {k:'uz',t:"Qoida o'zbek tili bilan deyarli bir xil. Ikkilansangiz — <b>vous</b> deng, bu xato bo'lmaydi."},
   {k:'chk',q:"Do'kondagi sotuvchiga qaysi birini ishlatasiz?",o:["tu","vous"],a:1}
  ]},
  {h:"Ismingizni aytish",b:[
   {k:'ex',items:[["Comment tu t'appelles ?","komaŋ tü tapel","Isming nima?","Comment=qanday|tu=sen|t'appelles=o'zingni chaqirasan"],["Comment vous appelez-vous ?","komaŋ vuzaple vu","Ismingiz nima?","Comment=qanday|vous appelez-vous=o'zingizni chaqirasiz"],["Je m'appelle Ali.","jö mapel ali","Mening ismim Ali.","Je=men|m'appelle=o'zimni chaqiraman|Ali=Ali"],["Enchanté. / Enchantée.","aŋshaŋte","Tanishganimdan xursandman. (erkak / ayol)"]]},
   {k:'tip',t:"So'zma-so'z: «Men o'zimni Ali deb chaqiraman». Fransuzlar ismni shunday aytishadi. Yozuvda ayol kishi <b>Enchantée</b> deb yozadi (oxirida e), talaffuzi bir xil."}
  ]},
  {h:"Qayerdansiz, qayerda yashaysiz",b:[
   {k:'ex',items:[["Je suis ouzbek.","jö süi uzbek","Men o'zbekman. (erkak)","Je=men|suis=-man|ouzbek=o'zbek"],["Je suis ouzbèke.","jö süi uzbek","Men o'zbekman. (ayol)"],["Je viens d'Ouzbékistan.","jö vyeŋ duzbekistaŋ","Men O'zbekistondanman.","Je=men|viens=kelaman|d'Ouzbékistan=O'zbekistondan"],["J'habite à Tachkent.","jabit a tashkent","Men Toshkentda yashayman.","J'=men|habite=yashayman|à=-da|Tachkent=Toshkent"],["Et toi ? / Et vous ?","e tua / e vu","Sen-chi? / Siz-chi?"]]},
   {k:'uz',t:"O'zbekchada qo'shimcha so'z oxiriga qo'shiladi (Toshkent<b>da</b>), fransuzchada esa alohida so'z sifatida <b>oldiga</b> qo'yiladi (<b>à</b> Tachkent)."},
   {k:'chk',q:"«Men Samarqandda yashayman»",o:["Je suis à Samarcande.","J'habite à Samarcande.","J'habite Samarcande à."],a:1}
  ]},
  {h:"Ahvol so'rash",b:[
   {k:'ex',items:[["Ça va ?","sa va","Qalaysan? / Yaxshimisan?"],["Ça va bien, merci.","sa va byeŋ mersi","Yaxshi, rahmat."],["Comment allez-vous ?","komaŋ tale vu","Qalaysiz? (rasmiy)"],["Très bien, merci.","tre byeŋ mersi","Juda yaxshi, rahmat."],["Pas mal.","pa mal","Yomon emas."],["Comme ci, comme ça.","kom si kom sa","Har xil. / Bir navi."]]}
  ]},
  {h:"Sehrli odob so'zlari",b:[
   {k:'ex',items:[["S'il vous plaît.","sil vu ple","Iltimos. (sizga)"],["S'il te plaît.","sil tö ple","Iltimos. (senga)"],["Merci beaucoup !","mersi boku","Katta rahmat!"],["De rien.","dö ryeŋ","Arzimaydi."],["Pardon. / Excusez-moi.","pardoŋ / eksküze mua","Kechirasiz."]]}
  ]},
  {h:"Hammasi birga: dialog",b:[
   {k:'dialog',lines:[["Marie","Bonjour ! Je m'appelle Marie. Et toi ?","boŋjur jö mapel mari e tua","Salom! Mening ismim Mari. Sening-chi?"],["Ali","Salut ! Je m'appelle Ali. Enchanté.","salü jö mapel ali aŋshaŋte","Salom! Ismim Ali. Tanishganimdan xursandman."],["Marie","Enchantée. Tu es d'où ?","aŋshaŋte tü e du","Men ham. Qayerdansan?"],["Ali","Je suis ouzbek. J'habite à Tachkent.","jö süi uzbek jabit a tashkent","Men o'zbekman. Toshkentda yashayman."],["Marie","Super ! À bientôt, Ali !","süper a byeŋto ali","Zo'r! Ko'rishguncha, Ali!"]]}
  ]}
 ],
 sum:["Bonjour — kunduzi, Bonsoir — kechqurun, Salut — do'stlarga.","Au revoir — xayr; Bonne nuit — faqat uxlashdan oldin.","tu — sen, vous — siz (va ko'plik).","Je m'appelle ... — ismim ...; J'habite à ... — ...da yashayman.","S'il vous plaît, merci, de rien, pardon."],
 ex:[
  {t:"mc",q:"Notanish ayolga ertalab qanday salom berasiz?",o:["Salut !","Bonjour, madame.","Bonsoir, toi.","Bonne nuit, madame."],a:1},
  {t:"mc",q:"«Comment tu t'appelles ?» savoliga javob:",o:["J'ai vingt ans.","J'habite à Paris.","Je m'appelle Ali.","Ça va bien."],a:2},
  {t:"order",uz:"Mening ismim Ali.",a:"Je m'appelle Ali",d:["suis"]},
  {t:"listen",say:"Bonsoir",o:["Bonjour","Bonsoir","Bonne nuit"],a:1},
  {t:"fill",q:"___ revoir !",a:["Au"]},
  {t:"mc",q:"Kechqurun do'konga kirdingiz. Nima deysiz?",o:["Bonne nuit","Bonsoir","Au revoir","Salut"],a:1},
  {t:"match",pairs:[["merci","rahmat"],["de rien","arzimaydi"],["pardon","kechirasiz"],["s'il vous plaît","iltimos"]]},
  {t:"order",uz:"Men Toshkentda yashayman.",a:"J'habite à Tachkent",d:["en"]},
  {t:"mc",q:"O'qituvchingizga qaysi savolni berasiz?",o:["Ça va, toi ?","Comment allez-vous ?","Salut, ça va ?"],a:1},
  {t:"mc",q:"Do'stingiz «Merci !» dedi. Javob:",o:["De rien.","Bonjour.","Enchanté.","Pardon."],a:0},
  {t:"listen",say:"Enchanté",o:["Enchanté","Bientôt","Comment"],a:0},
  {t:"write",task:"O'zingizni fransuzcha tanishtiring: salom bering, ismingizni va qayerda yashashingizni ayting (2–3 gap).",model:"Bonjour ! Je m'appelle Ali. J'habite à Tachkent."}
 ]}
);
