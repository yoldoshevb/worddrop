/* ========== FRANSUZ A1 · v2 · 3-BO'LIM: RAQAMLAR VA VAQT ========== */
window.__WD_FR_A1=window.__WD_FR_A1||[];
window.__WD_FR_A1.push(

/* ---------------- 108. RAQAMLAR 0–20 ---------------- */
{id:108,u:3,t:"Raqamlar 0–20",fr:"Les nombres de 0 à 20",mins:12,
 goal:"0 dan 20 gacha sanash, yoshni va telefon raqamini aytish.",
 why:"Bu 21 ta so'z — keyingi barcha raqamlarning poydevori. Ularni bilsangiz, 99 gacha istalgan sonni yasay olasiz.",
 steps:[
  {h:"0 dan 10 gacha",b:[
   {k:'p',t:"Har bir katakni bosing va ovoz chiqarib takrorlang. Pastdagi kulrang yozuv — o'qilishi:"},
   {k:'grid',items:[["0","zéro","zero"],["1","un","eŋ"],["2","deux","dö"],["3","trois","trua"],["4","quatre","katr"],["5","cinq","seŋk"],["6","six","sis"],["7","sept","set"],["8","huit","üit"],["9","neuf","nöf"],["10","dix","dis"]]},
   {k:'tip',t:"<b>sept</b> da p o'qilmaydi (set). <b>huit</b> h bilan boshlansa ham «üit». <b>quatre</b> — «katr», oxirgi e jim."},
   {k:'chk',q:"«trua» qaysi raqam?",o:["2","3","4"],a:1}
  ]},
  {h:"11 dan 16 gacha — yodlanadi",b:[
   {k:'p',t:"Bu oltitasi alohida so'zlar. Hammasi <b>-ze</b> bilan tugaydi va «z» bilan o'qiladi:"},
   {k:'grid',items:[["11","onze","oŋz"],["12","douze","duz"],["13","treize","trez"],["14","quatorze","katorz"],["15","quinze","keŋz"],["16","seize","sez"]]},
   {k:'memo',t:"Bog'liqlikni ko'ring: <b>deux</b> (2) → <b>douze</b> (12), <b>trois</b> (3) → <b>treize</b> (13), <b>quatre</b> (4) → <b>quatorze</b> (14), <b>six</b> (6) → <b>seize</b> (16). Inglizchadagi «-teen» ga o'xshaydi."}
  ]},
  {h:"17, 18, 19 — «o'n + ...»",b:[
   {k:'p',t:"17 dan boshlab fransuzlar mantiqqa o'tadi: <b>o'n + yetti</b>, chiziqcha bilan:"},
   {k:'formula',parts:[["dix","a"],["-","o"],["sept","v"],["= 10 + 7 = 17","o"]]},
   {k:'grid',items:[["17","dix-sept","di-set"],["18","dix-huit","diz-üit"],["19","dix-neuf","diz-nöf"],["20","vingt","veŋ"]]},
   {k:'uz',t:"O'zbekcha «o'n yetti» ham xuddi shunday tuzilgan: o'n + yetti. Fransuzcha <b>dix-sept</b> — aynan shu."},
   {k:'chk',q:"19 fransuzcha:",o:["neuf-dix","dix-neuf","dix et neuf"],a:1}
  ]},
  {h:"Raqam keyingi so'zga qarab o'zgaradi",b:[
   {k:'p',t:"<b>six, dix, huit, neuf, cinq</b> oxiri keyingi so'zga qarab biroz o'zgaradi. Avval yolg'iz holatni yodlang — bu qo'shimcha:"},
   {k:'tb',h:["Raqam","Yolg'iz","Undosh oldida","Unli oldida"],r:[["six (6)","sis","six livres — si livr","six ans — siz-aŋ"],["dix (10)","dis","dix jours — di jur","dix euros — diz-öro"],["huit (8)","üit","huit jours — üi jur","huit ans — üit-aŋ"],["neuf (9)","nöf","neuf livres — nöf livr","neuf ans — növ-aŋ"]]},
   {k:'tip',t:"Bu qoidani hozir yodlash shart emas — eshitganingizda tanib olsangiz bo'ldi. Siz «sis», «dis» deb aytsangiz ham tushunishadi."}
  ]},
  {h:"un yoki une?",b:[
   {k:'p',t:"1 raqami artikl bilan bir xil — ayol jinsidagi ot oldida <b>une</b> bo'ladi:"},
   {k:'ex',items:[["un livre","eŋ livr","bitta kitob"],["une pomme","ün pom","bitta olma"],["vingt et une filles","veŋ-te-ün fiy","21 ta qiz"]]}
  ]},
  {h:"Amalda: yosh va telefon",b:[
   {k:'ex',items:[["Quel âge as-tu ?","kel aj a tü","Necha yoshdasan?"],["J'ai dix-neuf ans.","je diz-növ-aŋ","Men 19 yoshdaman."],["Tu as quel numéro ?","tü a kel nümero","Raqaming qanaqa?"],["C'est le 06 12 15 18 20.","se lö zero sis, duz, keŋz, diz-üit, veŋ","06 12 15 18 20."]]},
   {k:'tip',t:"Fransiyada telefon raqami <b>juftlab</b> aytiladi: 06-12-15-18-20 — «nol olti, o'n ikki, o'n besh...». Shuning uchun 0–99 ni yaxshi bilish kerak."}
  ]}
 ],
 sum:["0–10: zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix.","11–16 yodlanadi: onze, douze, treize, quatorze, quinze, seize.","17–19 = dix + raqam: dix-sept, dix-huit, dix-neuf. 20 — vingt (veŋ).","Ayol jinsi oldida: une.","Telefon raqami juftlab aytiladi."],
 ex:[
  {t:"listen",say:"trois",o:["3","13","30"],a:0},
  {t:"mc",q:"12",o:["deuze","douze","dix-deux","treize"],a:1},
  {t:"listen",say:"seize",o:["6","16","7"],a:1},
  {t:"mc",q:"17",o:["dix-sept","sept-dix","seize","dix et sept"],a:0},
  {t:"match",pairs:[["quatre","4"],["quatorze","14"],["cinq","5"],["quinze","15"]]},
  {t:"listen",say:"huit",o:["8","18","huit-dix"],a:0},
  {t:"mc",q:"<b>onze</b> = ?",o:["1","11","12","10"],a:1},
  {t:"fill",q:"18 = dix-___",a:["huit"]},
  {t:"listen",say:"dix-neuf",o:["9","19","10"],a:1},
  {t:"mc",q:"«Men 18 yoshdaman»",o:["Je suis dix-huit ans.","J'ai dix-huit ans.","J'ai huit-dix ans."],a:1},
  {t:"mc",q:"___ pomme (1 ta)",o:["un","une"],a:1},
  {t:"listen",say:"treize",o:["3","13","30"],a:1}
 ]},

/* ---------------- 109. RAQAMLAR 21–69 ---------------- */
{id:109,u:3,t:"Raqamlar 21–69",fr:"Les nombres de 21 à 69",mins:11,
 goal:"O'nliklar va ulardan istalgan sonni yasash formulasi.",
 why:"Bu darsdan keyin 69 gacha istalgan sonni o'zingiz yasay olasiz — yodlash kerak bo'lgani atigi 5 ta yangi so'z.",
 steps:[
  {h:"O'nliklar",b:[
   {k:'grid',items:[["20","vingt","veŋ"],["30","trente","traŋt"],["40","quarante","karaŋt"],["50","cinquante","seŋkaŋt"],["60","soixante","suasaŋt"]]},
   {k:'memo',t:"<b>quarante</b> ichida quatre (4) yashiringan, <b>cinquante</b> ichida cinq (5), <b>soixante</b> ichida six (6). Faqat vingt va trente yangi."},
   {k:'chk',q:"«seŋkaŋt» qaysi son?",o:["15","50","40"],a:1}
  ]},
  {h:"Formula: o'nlik + chiziqcha + birlik",b:[
   {k:'formula',parts:[["trente","a"],["-","o"],["deux","v"],["= 30 + 2 = 32","o"]]},
   {k:'grid',items:[["22","vingt-deux","veŋt-dö"],["35","trente-cinq","traŋt-seŋk"],["47","quarante-sept","karaŋt-set"],["58","cinquante-huit","seŋkaŋt-üit"],["63","soixante-trois","suasaŋt-trua"],["69","soixante-neuf","suasaŋt-nöf"]]},
   {k:'uz',t:"O'zbekchadagi kabi: «o'ttiz ikki» = o'ttiz + ikki. Faqat yozuvda orasiga chiziqcha qo'yiladi."},
   {k:'tip',t:"<b>vingt</b> yolg'iz «veŋ», lekin 21–29 da t eshitiladi: vingt-deux — «veŋt-dö»."}
  ]},
  {h:"1 bilan tugasa — «et»",b:[
   {k:'p',t:"21, 31, 41, 51, 61 da chiziqcha o'rniga <b>et</b> (va) keladi:"},
   {k:'formula',parts:[["vingt","a"],["et","v"],["un","a"],["= 21","o"]]},
   {k:'grid',items:[["21","vingt et un","veŋ-te-eŋ"],["31","trente et un","traŋ-te-eŋ"],["41","quarante et un","karaŋ-te-eŋ"],["51","cinquante et un","seŋkaŋ-te-eŋ"],["61","soixante et un","suasaŋ-te-eŋ"]]},
   {k:'warn',bad:"vingt-un",good:"vingt et un",t:"Faqat 1 da «et». 22 dan boshlab yana chiziqcha: vingt-deux."},
   {k:'chk',q:"41 fransuzcha:",o:["quarante-un","quarante et un","quatre et un"],a:1}
  ]},
  {h:"Istalgan sonni yasang",b:[
   {k:'p',t:"3 bosqich: 1) o'nlikni toping; 2) birlikni toping; 3) 1 bo'lsa «et», qolganlarida «-». Masalan, <b>46</b>:"},
   {k:'tb',h:["Bosqich","Natija"],r:[["40 →","quarante"],["6 →","six"],["birlashtiring","quarante-six (karaŋt-sis)"]]},
   {k:'chk',q:"54 fransuzcha:",o:["cinquante-quatre","cinq-quatre","cinquante et quatre"],a:0}
  ]},
  {h:"Amalda",b:[
   {k:'ex',items:[["Il a trente-deux ans.","il a traŋt-dö-zaŋ","U 32 yoshda."],["Ça fait quarante euros.","sa fe karaŋ-töro","Hammasi 40 yevro bo'ladi."],["Il y a vingt et un étudiants.","il ya veŋ-te-eŋ-netüdyaŋ","21 ta talaba bor."],["Page cinquante-trois.","paj seŋkaŋt-trua","53-sahifa."]]}
  ]}
 ],
 sum:["20 vingt, 30 trente, 40 quarante, 50 cinquante, 60 soixante.","O'nlik + - + birlik: trente-deux (32).","1 bilan tugasa — et: vingt et un, trente et un...","vingt yolg'iz «veŋ», 21–29 da «veŋt»."],
 ex:[
  {t:"listen",say:"trente",o:["13","30","3"],a:1},
  {t:"mc",q:"21",o:["vingt-un","vingt et un","vingt-et-une"],a:1},
  {t:"fill",q:"35 = trente-___",a:["cinq"]},
  {t:"match",pairs:[["quarante","40"],["cinquante","50"],["soixante","60"],["trente","30"]]},
  {t:"listen",say:"quarante-sept",o:["47","57","74"],a:0},
  {t:"mc",q:"<b>soixante-huit</b> = ?",o:["86","68","58"],a:1},
  {t:"mc",q:"51",o:["cinquante-un","cinquante et un","cinq et un"],a:1},
  {t:"listen",say:"cinquante-trois",o:["43","53","63"],a:1},
  {t:"fill",q:"44 = ___-quatre",a:["quarante"]},
  {t:"mc",q:"«U 32 yoshda»",o:["Il a trente-deux ans.","Il est trente-deux ans.","Il a deux-trente ans."],a:0},
  {t:"listen",say:"soixante-deux",o:["62","26","72"],a:0},
  {t:"mc",q:"29",o:["vingt-neuf","vingt et neuf","neuf-vingt"],a:0}
 ]},

/* ---------------- 110. RAQAMLAR 70–100 VA NARXLAR ---------------- */
{id:110,u:3,t:"Raqamlar 70–100 va narxlar",fr:"De 70 à 100, les prix",mins:14,
 goal:"Fransuz tilining eng qiziq qismi — 70, 80, 90 — va do'konda narx so'rash.",
 why:"Fransuzlar 70 ni «oltmish o'n», 80 ni «to'rt yigirma» deydi. Mantiqni tushunsangiz — qiyin emas.",
 steps:[
  {h:"70–79: oltmish + o'n ...",b:[
   {k:'p',t:"70 uchun alohida so'z yo'q. Fransuzlar <b>60 + 10</b> deyishadi:"},
   {k:'formula',parts:[["soixante","a"],["-","o"],["dix","v"],["= 60 + 10 = 70","o"]]},
   {k:'p',t:"Keyin xuddi shunday: 60 + 11, 60 + 12 ... 60 + 19:"},
   {k:'grid',items:[["70","soixante-dix","suasaŋt-dis"],["71","soixante et onze","suasaŋ-te-oŋz"],["72","soixante-douze","suasaŋt-duz"],["73","soixante-treize","suasaŋt-trez"],["75","soixante-quinze","suasaŋt-keŋz"],["77","soixante-dix-sept","suasaŋt-di-set"],["78","soixante-dix-huit","suasaŋt-diz-üit"],["79","soixante-dix-neuf","suasaŋt-diz-nöf"]]},
   {k:'tip',t:"Oldingi darsdagi 11–19 ni bilsangiz, 71–79 tayyor: shunchaki oldiga <b>soixante</b> qo'yasiz. 71 da yana «et» bor."},
   {k:'chk',q:"74 = 60 + 14. Fransuzcha:",o:["soixante-quatorze","soixante-dix-quatre","sept-quatre"],a:0}
  ]},
  {h:"80: to'rt × yigirma",b:[
   {k:'p',t:"80 = <b>4 × 20</b>. So'zma-so'z: «to'rtta yigirma»:"},
   {k:'formula',parts:[["quatre","v"],["-","o"],["vingts","a"],["= 4 × 20 = 80","o"]]},
   {k:'grid',items:[["80","quatre-vingts","katrö-veŋ"],["81","quatre-vingt-un","katrö-veŋ-eŋ"],["82","quatre-vingt-deux","katrö-veŋ-dö"],["85","quatre-vingt-cinq","katrö-veŋ-seŋk"],["88","quatre-vingt-huit","katrö-veŋ-üit"]]},
   {k:'warn',bad:"quatre-vingt et un",good:"quatre-vingt-un",t:"80 lar orasida «et» yo'q. 80 ning o'zida vingts «s» bilan, 81 dan boshlab — s siz."},
   {k:'uz',t:"Qadimgi o'zbek hisobida ham «yigirmalik» bilan sanash bo'lgan. Fransuzlar bu odatni hozirgacha saqlab qolgan."}
  ]},
  {h:"90–99: to'rt × yigirma + o'n ...",b:[
   {k:'formula',parts:[["quatre-vingt","a"],["-","o"],["dix","v"],["= 80 + 10 = 90","o"]]},
   {k:'grid',items:[["90","quatre-vingt-dix","katrö-veŋ-dis"],["91","quatre-vingt-onze","katrö-veŋ-oŋz"],["93","quatre-vingt-treize","katrö-veŋ-trez"],["95","quatre-vingt-quinze","katrö-veŋ-keŋz"],["97","quatre-vingt-dix-sept","katrö-veŋ-di-set"],["99","quatre-vingt-dix-neuf","katrö-veŋ-diz-nöf"],["100","cent","saŋ"]]},
   {k:'tip',t:"Xuddi 70 lar kabi: 80 + (10 ... 19). 91 da «et» yo'q."},
   {k:'chk',q:"<b>quatre-vingt-seize</b> = 80 + 16 = ?",o:["86","96","76"],a:1}
  ]},
  {h:"Hammasi bitta jadvalda",b:[
   {k:'tb',h:["Son","Hisob","Fransuzcha"],r:[["70","60 + 10","soixante-dix"],["71","60 + 11","soixante et onze"],["79","60 + 19","soixante-dix-neuf"],["80","4 × 20","quatre-vingts"],["81","4 × 20 + 1","quatre-vingt-un"],["90","4 × 20 + 10","quatre-vingt-dix"],["99","4 × 20 + 19","quatre-vingt-dix-neuf"]]},
   {k:'p',t:"Bonus: <b>100</b> cent (saŋ), <b>200</b> deux cents (dö saŋ), <b>1000</b> mille (mil), <b>2026</b> deux mille vingt-six (dö mil veŋt-sis)."},
   {k:'tip',t:"Belgiya va Shveytsariyada osonroq: 70 — <b>septante</b>, 90 — <b>nonante</b>. Lekin Fransiyada yuqoridagi shakl ishlatiladi."}
  ]},
  {h:"Do'konda: narx so'rash",b:[
   {k:'ex',items:[["Ça coûte combien ?","sa kut koŋbyeŋ","Bu qancha turadi?","Ça=bu|coûte=turadi|combien=qancha"],["C'est combien ?","se koŋbyeŋ","Qancha? (qisqa)"],["C'est quatre-vingt-dix euros.","se katrö-veŋ-di-zöro","90 yevro."],["C'est cher !","se sher","Qimmat ekan!"],["Je prends ça.","jö praŋ sa","Shuni olaman."]]},
   {k:'dialog',lines:[["Siz","Bonjour ! C'est combien, la veste ?","boŋjur se koŋbyeŋ la vest","Salom! Kurtka qancha turadi?"],["Sotuvchi","Soixante-quinze euros.","suasaŋt-keŋ-zöro","75 yevro."],["Siz","Et le pull ?","e lö pül","Sviter-chi?"],["Sotuvchi","Quarante-neuf euros.","karaŋt-nö-föro","49 yevro."],["Siz","Je prends le pull, merci !","jö praŋ lö pül mersi","Sviterni olaman, rahmat!"]]}
  ]}
 ],
 sum:["70–79 = soixante + (10…19): soixante-dix, soixante et onze, soixante-douze...","80 = quatre-vingts (4×20); 81 = quatre-vingt-un (et yo'q).","90–99 = quatre-vingt + (10…19): quatre-vingt-dix...","100 cent, 1000 mille.","Ça coûte combien ? — Qancha turadi?"],
 ex:[
  {t:"mc",q:"70",o:["septante-dix","soixante-dix","sept-dix","soixante"],a:1},
  {t:"listen",say:"soixante-quinze",o:["65","75","85"],a:1},
  {t:"mc",q:"80",o:["huitante","quatre-vingts","octante","huit-dix"],a:1},
  {t:"mc",q:"<b>quatre-vingt-dix-sept</b> = ?",o:["87","97","77"],a:1},
  {t:"listen",say:"quatre-vingt-deux",o:["42","82","92"],a:1},
  {t:"mc",q:"71",o:["soixante-onze","soixante et onze","sept et un"],a:1},
  {t:"fill",q:"90 = quatre-vingt-___",a:["dix"]},
  {t:"listen",say:"soixante-dix-huit",o:["68","78","88"],a:1},
  {t:"match",pairs:[["soixante-dix","70"],["quatre-vingts","80"],["quatre-vingt-dix","90"],["cent","100"]]},
  {t:"mc",q:"«Bu qancha turadi?»",o:["Ça coûte combien ?","C'est quel âge ?","Il y a combien ?"],a:0},
  {t:"listen",say:"quatre-vingt-quinze",o:["75","85","95"],a:2},
  {t:"mc",q:"81",o:["quatre-vingt et un","quatre-vingt-un","huit-un"],a:1}
 ]},

/* ---------------- 111. SOAT, KUNLAR, OYLAR ---------------- */
{id:111,u:3,t:"Soat, kunlar va sana",fr:"L'heure et la date",mins:13,
 goal:"Soatni so'rash va aytish, hafta kunlari, oylar va sanani aytish.",
 why:"Uchrashuv belgilash, poyezd jadvali, tug'ilgan kun — barchasi shu darsda.",
 steps:[
  {h:"Soat nechada?",b:[
   {k:'ex',items:[["Quelle heure est-il ?","kel ör e-til","Soat necha?","Quelle=qaysi|heure=soat|est-il=u ...dir"],["Il est une heure.","il e-tün ör","Soat bir."],["Il est deux heures.","il e döz-ör","Soat ikki."],["Il est huit heures dix.","il e üi-tör dis","Sakkizdan o'n daqiqa o'tdi (8:10)."]]},
   {k:'formula',parts:[["Il est","a"],["+ raqam","v"],["+ heure(s)","a"],["+ daqiqa","v"]]},
   {k:'tip',t:"Raqam bilan heures bog'lanadi: deux heures — «döz-ör», trois heures — «trua-zör»."}
  ]},
  {h:"Chorak va yarim",b:[
   {k:'tb',h:["Ifoda","O'qilishi","Ma'nosi"],r:[["et quart","e kar","chorak o'tdi (…:15)"],["et demie","e dömi","yarim (…:30)"],["moins le quart","muaŋ lö kar","chorak kam (…:45)"],["moins dix","muaŋ dis","o'n daqiqa kam"],["midi","midi","tushlik, 12:00"],["minuit","minüi","yarim tun, 00:00"]]},
   {k:'ex',items:[["Il est trois heures et demie.","il e trua-zör e dömi","Soat uch yarim."],["Il est cinq heures moins le quart.","il e seŋ-kör muaŋ lö kar","Beshga chorak kam (4:45)."]]},
   {k:'tip',t:"Rasmiy jadvallarda (poyezd, kino) 24 soatlik tizim: <b>15h30</b> — quinze heures trente."},
   {k:'chk',q:"«Il est six heures et demie» — soat necha?",o:["6:15","6:30","5:30"],a:1}
  ]},
  {h:"Hafta kunlari",b:[
   {k:'grid',items:[["Du","lundi","löŋdi"],["Se","mardi","mardi"],["Ch","mercredi","merkrödi"],["Pa","jeudi","jödi"],["Ju","vendredi","vaŋdrödi"],["Sh","samedi","samdi"],["Ya","dimanche","dimaŋsh"]]},
   {k:'memo',t:"Hammasi <b>-di</b> bilan tugaydi (lotincha «kun»), faqat dimanche dan tashqari. Kunlar va oylar <b>kichik harf</b> bilan yoziladi."},
   {k:'ex',items:[["On est quel jour ?","oŋ-ne kel jur","Bugun qaysi kun?"],["On est lundi.","oŋ-ne löŋdi","Bugun dushanba."],["lundi / le lundi","löŋdi / lö löŋdi","dushanba kuni / har dushanba"]]}
  ]},
  {h:"Oylar",b:[
   {k:'grid',items:[["1","janvier","jaŋvye"],["2","février","fevriye"],["3","mars","mars"],["4","avril","avril"],["5","mai","me"],["6","juin","jüeŋ"],["7","juillet","jüiye"],["8","août","ut"],["9","septembre","septaŋbr"],["10","octobre","oktobr"],["11","novembre","novaŋbr"],["12","décembre","desaŋbr"]]},
   {k:'tip',t:"Oy oldida <b>en</b>: en mai — mayda, en décembre — dekabrda."}
  ]},
  {h:"Sana aytish",b:[
   {k:'formula',parts:[["le","a"],["+ raqam","v"],["+ oy","a"]]},
   {k:'ex',items:[["le 9 décembre","lö nöf desaŋbr","9-dekabr"],["le premier janvier","lö prömye jaŋvye","1-yanvar"],["Mon anniversaire, c'est le 14 mars.","mo-naniverser se lö katorz mars","Tug'ilgan kunim — 14-mart."]]},
   {k:'warn',bad:"le un janvier",good:"le premier janvier",t:"Faqat oyning 1-kuni uchun «birinchi» (premier) deyiladi. Qolganlari oddiy raqam: le deux, le trois..."},
   {k:'chk',q:"«1-may» fransuzcha:",o:["le un mai","le premier mai","la première mai"],a:1}
  ]},
  {h:"Kecha, bugun, ertaga",b:[
   {k:'ex',items:[["hier","yer","kecha"],["aujourd'hui","ojurdüi","bugun"],["demain","dömeŋ","ertaga"],["le matin","lö mateŋ","ertalab"],["l'après-midi","lapremidi","tushdan keyin"],["le soir","lö suar","kechqurun"],["la semaine prochaine","la sömen proshen","keyingi hafta"]]},
   {k:'dialog',lines:[["Lucas","On se voit demain ?","oŋ sö vua dömeŋ","Ertaga ko'rishamizmi?"],["Dilnoza","Oui ! À quelle heure ?","ui a kel ör","Ha! Soat nechada?"],["Lucas","À dix heures et demie, au café.","a di-zör e dömi o kafe","O'n yarimda, kafeda."],["Dilnoza","Parfait, à demain !","parfe a dömeŋ","Zo'r, ertagacha!"]]}
  ]}
 ],
 sum:["Quelle heure est-il ? — Il est ... heure(s).","et quart (:15), et demie (:30), moins le quart (:45); midi, minuit.","lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.","Sana: le + raqam + oy; 1-kun — le premier.","hier, aujourd'hui, demain."],
 ex:[
  {t:"mc",q:"«Soat necha?»",o:["Quel âge est-il ?","Quelle heure est-il ?","C'est combien ?"],a:1},
  {t:"mc",q:"Il est deux heures et quart.",o:["2:15","2:30","1:45"],a:0},
  {t:"listen",say:"mercredi",o:["mardi","mercredi","vendredi"],a:1},
  {t:"match",pairs:[["lundi","dushanba"],["jeudi","payshanba"],["samedi","shanba"],["dimanche","yakshanba"]]},
  {t:"mc",q:"Il est sept heures moins le quart.",o:["7:15","6:45","7:45"],a:1},
  {t:"listen",say:"juillet",o:["juin","juillet","janvier"],a:1},
  {t:"mc",q:"«1-yanvar»",o:["le un janvier","le premier janvier","la première janvier"],a:1},
  {t:"fill",q:"Kecha = ___",a:["hier"]},
  {t:"mc",q:"«Ertaga»",o:["hier","demain","aujourd'hui"],a:1},
  {t:"listen",say:"Il est trois heures et demie",o:["3:30","3:15","2:30"],a:0},
  {t:"mc",q:"«Mayda» (oyda):",o:["à mai","en mai","le mai"],a:1},
  {t:"order",uz:"Bugun dushanba.",a:"On est lundi",d:["le"]}
 ]}
);
