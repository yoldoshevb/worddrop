/* ========== FRANSUZ A1 · YAKUNIY TEST (DELF A1 uslubida) ==========
   4 qism: tinglash, o'qish, grammatika va lug'at, yozish. Test paytida javob ko'rsatilmaydi — natija oxirida.
   Turlar: lq {say, q, o, a} — tinglab savolga javob; rq {ctx, q, o, a} — matnni o'qib javob; mc / fill — darslardagi kabi;
   write {task, model, min} — AI baholaydi. Tinglash matnlari tools/fr_audio_texts.mjs orqali Kokoro MP3 ga aylanadi. */
window.__WD_FR_TEST={
 id:'a1final', title:"A1 yakuniy test", mins:25,
 sections:[
  {id:'L', t:"Tinglash", d:"Har bir yozuvni ikki martagacha eshitishingiz mumkin.", items:[
   {t:'lq',say:"Bonjour, je m'appelle Thomas. J'ai vingt-cinq ans et j'habite à Lyon.",q:"Thomas necha yoshda?",o:["15","25","35"],a:1},
   {t:'lq',say:"Le magasin est ouvert du lundi au samedi, de neuf heures à dix-neuf heures.",q:"Do'kon qaysi kunlari ishlaydi?",o:["Dushanbadan shanbagacha","Har kuni","Faqat yakshanba"],a:0},
   {t:'lq',say:"Pour aller à la poste, tournez à droite, puis allez tout droit.",q:"Pochtaga qanday boriladi?",o:["Chapga, keyin to'g'riga","O'ngga, keyin to'g'riga","Faqat to'g'riga"],a:1},
   {t:'lq',say:"Un café et deux croissants, ça fait six euros quatre-vingts.",q:"Hammasi qancha turadi?",o:["6,80 €","8,60 €","16,80 €"],a:0},
   {t:'lq',say:"Demain, il va pleuvoir le matin, mais l'après-midi, il va faire beau.",q:"Ertaga tushdan keyin havo qanday bo'ladi?",o:["Yomg'ir yog'adi","Havo yaxshi bo'ladi","Qor yog'adi"],a:1},
   {t:'lq',say:"Salut Julie, c'est Paul. On se retrouve au cinéma à vingt heures quinze ?",q:"Pol Juli bilan qayerda uchrashmoqchi?",o:["Kafeda","Kinoteatrda","Vokzalda"],a:1},
   {t:'lq',say:"Ma sœur a trois enfants : deux garçons et une fille.",q:"Singlisining nechta qizi bor?",o:["1","2","3"],a:0},
   {t:'lq',say:"Hier soir, nous avons mangé au restaurant avec nos amis.",q:"Ular kecha kechqurun nima qilishdi?",o:["Kino ko'rishdi","Restoranda ovqatlanishdi","Uyda qolishdi"],a:1}
  ]},
  {id:'R', t:"O'qish", d:"Matnni diqqat bilan o'qing va savolga javob bering.", items:[
   {t:'rq',ctx:"Salut Karim !\nJe t'invite à mon anniversaire samedi 14 juin, à 19 heures, chez moi, 12 rue Victor Hugo. Apporte de la musique !\nÀ samedi,\nSophie",q:"Tug'ilgan kun qachon?",o:["Juma kuni","Shanba, 14-iyun","Yakshanba, 4-iyun"],a:1},
   {t:'rq',ctx:"Salut Karim !\nJe t'invite à mon anniversaire samedi 14 juin, à 19 heures, chez moi, 12 rue Victor Hugo. Apporte de la musique !\nÀ samedi,\nSophie",q:"Karim nima olib kelishi kerak?",o:["Tort","Musiqa","Gul"],a:1},
   {t:'rq',ctx:"RESTAURANT LE SOLEIL\nEntrée : salade ou soupe — 6 €\nPlat : poulet avec riz ou poisson avec légumes — 14 €\nDessert : gâteau au chocolat — 5 €\nOuvert tous les jours sauf le lundi.",q:"Asosiy taom (plat) qancha turadi?",o:["6 €","14 €","5 €"],a:1},
   {t:'rq',ctx:"RESTAURANT LE SOLEIL\nEntrée : salade ou soupe — 6 €\nPlat : poulet avec riz ou poisson avec légumes — 14 €\nDessert : gâteau au chocolat — 5 €\nOuvert tous les jours sauf le lundi.",q:"Restoran qaysi kuni yopiq?",o:["Dushanba","Yakshanba","Shanba"],a:0},
   {t:'rq',ctx:"Je m'appelle Nadia. Je suis infirmière à l'hôpital. Je commence mon travail à sept heures du matin. Le soir, je fais du sport ou je lis un livre. Le week-end, je vais chez mes parents à la campagne.",q:"Nadia kim bo'lib ishlaydi?",o:["O'qituvchi","Hamshira","Sotuvchi"],a:1},
   {t:'rq',ctx:"Je m'appelle Nadia. Je suis infirmière à l'hôpital. Je commence mon travail à sept heures du matin. Le soir, je fais du sport ou je lis un livre. Le week-end, je vais chez mes parents à la campagne.",q:"Dam olish kunlari Nadia nima qiladi?",o:["Kitob o'qiydi","Ota-onasinikiga boradi","Kasalxonada ishlaydi"],a:1},
   {t:'rq',ctx:"À LOUER : appartement de 2 pièces, 45 m², au centre-ville, près de la gare. Cuisine équipée. 650 € par mois. Téléphone : 06 24 81 15 70.",q:"Kvartira qayerda joylashgan?",o:["Shahar markazida, vokzal yaqinida","Qishloqda","Dengiz bo'yida"],a:0},
   {t:'rq',ctx:"À LOUER : appartement de 2 pièces, 45 m², au centre-ville, près de la gare. Cuisine équipée. 650 € par mois. Téléphone : 06 24 81 15 70.",q:"Oylik ijara narxi:",o:["45 €","650 €","2 €"],a:1}
  ]},
  {id:'G', t:"Grammatika va lug'at", d:"To'g'ri variantni tanlang yoki bo'sh joyni to'ldiring.", items:[
   {t:'mc',q:"___ maison est grande.",o:["Le","La","Les"],a:1},
   {t:'mc',q:"Nous ___ étudiants.",o:["sommes","avons","êtes"],a:0},
   {t:'mc',q:"J'___ dix-huit ans.",o:["suis","ai","es"],a:1},
   {t:'fill',q:"Ils ___ (parler) français.",a:["parlent"]},
   {t:'mc',q:"«Men qahva ichmayman»",o:["Je ne bois pas du café.","Je ne bois pas de café.","Je bois pas café."],a:1},
   {t:'mc',q:"___ habites-tu ?",o:["Où","Quand","Qui"],a:0},
   {t:'mc',q:"une voiture ___",o:["noir","noire","noirs"],a:1},
   {t:'mc',q:"C'est ___ sœur. (mening)",o:["mon","ma","mes"],a:1},
   {t:'mc',q:"Je vais ___ cinéma.",o:["à le","au","à la"],a:1},
   {t:'fill',q:"Demain, je vais ___ (travailler).",a:["travailler"]},
   {t:'mc',q:"Hier, elle ___ allée au marché.",o:["a","est","ai"],a:1},
   {t:'mc',q:"75 =",o:["soixante-quinze","soixante-cinq","quatre-vingt-quinze"],a:0}
  ]},
  {id:'W', t:"Yozish", d:"Fransuz tilida qisqa xabar yozing. AI tekshiradi.", items:[
   {t:'write',task:"Yangi fransuz do'stingizga xabar yozing: o'zingizni tanishtiring (ism, yosh, shahar), oilangiz haqida bitta gap va nimani yaxshi ko'rishingizni yozing (4–5 gap).",model:"Bonjour ! Je m'appelle Ali. J'ai vingt ans et j'habite à Tachkent. J'ai un frère et une sœur. J'aime le football et la musique.",min:25}
  ]}
 ]
};
window.__WD_FR_AUDIO_EXTRA=(window.__WD_FR_AUDIO_EXTRA||[]).concat(window.__WD_FR_TEST.sections[0].items.map(function(x){ return x.say; }));
