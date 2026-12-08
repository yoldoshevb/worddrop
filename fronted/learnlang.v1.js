/* ========== O'RGANISH TILI (ingliz / fransuz) ==========
   Har bir til o'z progressiga ega: bosqichlar, so'zlar, XP, tanga, streak, reyting — hammasi alohida.
   Ilova holati (state) tilga qarab boshqa localStorage kalitida va bulutda boshqa jadvalda saqlanadi.
   Tilni almashtirish = joriy holatni saqlab, sahifani boshqa til holati bilan qayta ochish.
   Bu fayl app.svg-ikonkalar'dan OLDIN yuklanadi. */
(function(){
  var KEY='wd_learn_lang';
  var lang='en';
  try{
    var q=(location.search.match(/[?&]learn=(en|fr)\b/)||[])[1];
    if(q){ localStorage.setItem(KEY,q); }
    lang=(localStorage.getItem(KEY)==='fr')?'fr':'en';
  }catch(e){}
  window.__wdLearnLang=lang;
  window.__wdIsFr=(lang==='fr');
  try{ document.documentElement.setAttribute('data-learn',lang); }catch(e){}

  window.__WD_LANGS={
    en:{code:'en', short:'EN', name:'Ingliz tili', native:'English', bcp:'en-US', stateKey:'worddrop_state_v1'},
    fr:{code:'fr', short:'FR', name:'Fransuz tili', native:'Français', bcp:'fr-FR', stateKey:'worddrop_state_fr_v1'}
  };
  window.__wdLangInfo=function(l){ return window.__WD_LANGS[l||lang]||window.__WD_LANGS.en; };

  /* Fransuz holati hali yo'q bo'lsa — inglizcha holatdan faqat SHAXSIY sozlamalar olinadi
     (ism, avatar, tungi rejim, ovoz va bildirishnoma sozlamalari). Progress 0 dan. */
  if(lang==='fr'){
    try{
      var FK=window.__WD_LANGS.fr.stateKey;
      if(!localStorage.getItem(FK)){
        var en=null; try{ en=JSON.parse(localStorage.getItem(window.__WD_LANGS.en.stateKey)||'null'); }catch(_){}
        var seed={ cefr:'A1', placed:'fr-a1', savedAt:0 };
        if(en){
          ['name','avatar','darkMode','settings','lang','goal','interests','dailyMin','notifCfg'].forEach(function(k){ if(en[k]!==undefined) seed[k]=en[k]; });
        }
        localStorage.setItem(FK, JSON.stringify(seed));
      }
    }catch(e){}
  }

  /* Tilni almashtirish: joriy holat diskka va bulutga yoziladi, keyin sahifa qayta ochiladi */
  window.__wdSetLearnLang=function(next){
    next=(next==='fr')?'fr':'en';
    if(next===lang) return;
    var info=window.__WD_LANGS[next];
    try{
      var ov=document.createElement('div');
      ov.className='ll-switching';
      ov.innerHTML='<div class="ll-sw-card"><div class="ll-sw-badge ll-'+next+'">'+info.short+'</div><b>'+info.name+'</b><span>Progressingiz saqlanmoqda...</span></div>';
      document.body.appendChild(ov);
    }catch(e){}
    try{ if(typeof window.__wdFlushStateNow==='function') window.__wdFlushStateNow(); }catch(e){}
    var go=function(){ try{ localStorage.setItem(KEY,next); }catch(e){} location.replace(location.pathname+location.hash); };
    var p=null;
    try{ if(typeof window.__wdCloudSyncNow==='function') p=window.__wdCloudSyncNow(); }catch(e){}
    var t=setTimeout(go,1800);
    if(p && p.then){ p.then(function(){ clearTimeout(t); setTimeout(go,250); },function(){}); }
  };

  /* Ikki tilni almashtiruvchi kichik tugma (bosh sahifa sarlavhasida) */
  window.__wdLangChipHtml=function(){
    var i=window.__wdLangInfo();
    return '<button class="ll-chip" id="llChip" type="button" aria-label="O\'rganish tili: '+i.name+'. Almashtirish">'+
      '<span class="ll-flag ll-'+i.code+'" aria-hidden="true"><i></i><i></i><i></i></span><b>'+i.short+'</b>'+
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10 L12 15 L17 10"/></svg></button>';
  };
  window.__wdOpenLangSheet=function(){
    if(typeof openSheet!=='function') return;
    var opt=function(c,desc){
      var i=window.__WD_LANGS[c], on=(c===lang);
      return '<button class="ll-opt'+(on?' on':'')+'" data-ll="'+c+'" type="button">'+
        '<span class="ll-flag big ll-'+c+'" aria-hidden="true"><i></i><i></i><i></i></span>'+
        '<span class="ll-opt-t"><b>'+i.name+'</b><span>'+desc+'</span></span>'+
        (on?'<span class="ll-on">Hozir</span>':'<svg class="ll-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6 L15 12 L9 18"/></svg>')+
      '</button>';
    };
    var layer=openSheet(
      '<h2>O\'rganish tili</h2>'+
      '<p class="desc">Har bir tilning o\'z bosqichlari, so\'zlari, XP, tangasi, streaki va reytingi bor. Almashtirganingizda progressingiz o\'chmaydi.</p>'+
      '<div class="ll-opts">'+opt('en','Advanced so\'zlar, shablonlar, IELTS, SAT, adabiyot')+opt('fr','0 dan: A1 grammatika darslari va kundalik so\'zlar')+'</div>');
    try{
      layer.querySelectorAll('.ll-opt').forEach(function(b){
        b.addEventListener('click',function(){
          var c=b.getAttribute('data-ll');
          if(c===lang){ if(typeof closeSheet==='function') closeSheet(); return; }
          if(typeof closeSheet==='function') closeSheet();
          window.__wdSetLearnLang(c);
        });
      });
    }catch(e){}
  };


  /* ---------- Fransuz tinglash darslari: listening-fr/lessons.json ----------
     Format inglizcha darslar bilan bir xil (listening-fr/README.md). Hozircha bo'sh — xaritadagi
     tinglash nuqtalari "tez orada" ko'rinadi; fayl to'ldirilgach o'zi paydo bo'ladi. */
  if(lang==='fr'){
    window.__WD_FR_LISTEN=[];
    try{
      fetch('listening-fr/lessons.json',{cache:'no-store'}).then(function(r){ return r.ok?r.json():[]; }).then(function(arr){
        if(!Array.isArray(arr)) return;
        arr.forEach(function(l){ if(l && Array.isArray(l.lines) && l.lines.length) window.__WD_FR_LISTEN.push(l); });
        if(window.__WD_FR_LISTEN.length){ try{ if(typeof renderHome==='function') renderHome(); }catch(e){} }
      }).catch(function(){});
    }catch(e){}
  }

  /* ---------- Fransuz tili: "So'zlar" bo'limidagi tayyor to'plamlar (A1) ---------- */
  window.__WD_FR_CATS=[
    {id:'fr-salut',title:"Salomlashish",words:[
      {term:"bonjour",pos:"phr",tr:"salom (kunduzi)",ipa:"/bɔ̃.ʒuʁ/",def:"Ertalabdan kechgacha har qanday odamga aytiladigan salom.",ex:"Bonjour, madame !"},
      {term:"bonsoir",pos:"phr",tr:"xayrli kech",ipa:"/bɔ̃.swaʁ/",def:"Kechqurun uchrashganda aytiladigan salom.",ex:"Bonsoir, tout le monde !"},
      {term:"salut",pos:"phr",tr:"salom, xayr (do'stlarga)",ipa:"/sa.ly/",def:"Do'stlar orasidagi norasmiy salom yoki xayrlashuv.",ex:"Salut, ça va ?"},
      {term:"au revoir",pos:"phr",tr:"xayr, ko'rishguncha",ipa:"/o ʁə.vwaʁ/",def:"Xayrlashishning odobli usuli.",ex:"Au revoir et bonne journée !"},
      {term:"s'il vous plaît",pos:"phr",tr:"iltimos",ipa:"/sil vu plɛ/",def:"Odobli iltimos. Do'stga: s'il te plaît.",ex:"Un café, s'il vous plaît."},
      {term:"merci",pos:"phr",tr:"rahmat",ipa:"/mɛʁ.si/",def:"Minnatdorchilik. Kuchliroq: merci beaucoup.",ex:"Merci beaucoup !"},
      {term:"excusez-moi",pos:"phr",tr:"kechirasiz",ipa:"/ɛk.sky.ze mwa/",def:"E'tiborni tortish yoki uzr so'rash uchun.",ex:"Excusez-moi, où est la gare ?"},
      {term:"ça va ?",pos:"phr",tr:"qalaysiz? / yaxshimisiz?",ipa:"/sa va/",def:"Holat so'rash. Javob: ça va bien, merci.",ex:"Salut Marie, ça va ?"}
    ]},
    {id:'fr-famille',title:"Oila",words:[
      {term:"la famille",pos:"noun",tr:"oila",ipa:"/la fa.mij/",def:"Ota-ona, aka-uka, opa-singillar — bir oiladagi odamlar.",ex:"Ma famille est grande."},
      {term:"le père",pos:"noun",tr:"ota",ipa:"/lə pɛʁ/",def:"Erkak ota-ona. Norasmiy: papa.",ex:"Mon père travaille à Paris."},
      {term:"la mère",pos:"noun",tr:"ona",ipa:"/la mɛʁ/",def:"Ayol ota-ona. Norasmiy: maman.",ex:"Ma mère parle français."},
      {term:"le frère",pos:"noun",tr:"aka, uka",ipa:"/lə fʁɛʁ/",def:"Bir ota-onadan bo'lgan o'g'il. Katta/kichik farqi alohida aytiladi.",ex:"J'ai un frère."},
      {term:"la sœur",pos:"noun",tr:"opa, singil",ipa:"/la sœʁ/",def:"Bir ota-onadan bo'lgan qiz.",ex:"Ma sœur a dix ans."},
      {term:"l'enfant",pos:"noun",tr:"bola, farzand",ipa:"/lɑ̃.fɑ̃/",def:"Yosh bola yoki kimningdir farzandi.",ex:"Ils ont deux enfants."},
      {term:"le mari",pos:"noun",tr:"er (turmush o'rtoq)",ipa:"/lə ma.ʁi/",def:"Ayolning turmush o'rtog'i.",ex:"Son mari est médecin."},
      {term:"la femme",pos:"noun",tr:"ayol; xotin",ipa:"/la fam/",def:"Ayol kishi; kontekstga qarab turmush o'rtoq ham.",ex:"Cette femme est professeure."}
    ]},
    {id:'fr-manger',title:"Ovqat va ichimlik",words:[
      {term:"le pain",pos:"noun",tr:"non",ipa:"/lə pɛ̃/",def:"Fransuzlarning eng sevimli noni — baguette.",ex:"Je mange du pain."},
      {term:"l'eau",pos:"noun",tr:"suv",ipa:"/lo/",def:"Ichimlik suv. Ayol jinsi: l'eau (la eau emas).",ex:"Un verre d'eau, s'il vous plaît."},
      {term:"le café",pos:"noun",tr:"qahva; kafe",ipa:"/lə ka.fe/",def:"Ichimlik ham, u ichiladigan joy ham.",ex:"Je bois un café le matin."},
      {term:"le fromage",pos:"noun",tr:"pishloq",ipa:"/lə fʁɔ.maʒ/",def:"Sutdan tayyorlanadi; Fransiyada 1000 dan ortiq turi bor.",ex:"J'aime le fromage."},
      {term:"la pomme",pos:"noun",tr:"olma",ipa:"/la pɔm/",def:"Qizil yoki yashil meva.",ex:"La pomme est rouge."},
      {term:"le poulet",pos:"noun",tr:"tovuq go'shti",ipa:"/lə pu.lɛ/",def:"Ovqat sifatidagi tovuq.",ex:"Nous mangeons du poulet ce soir."},
      {term:"boire",pos:"verb",tr:"ichmoq",ipa:"/bwaʁ/",def:"Suyuqlikni ichish. je bois, tu bois, il boit.",ex:"Tu bois du thé ?"},
      {term:"avoir faim",pos:"phr",tr:"och bo'lmoq",ipa:"/a.vwaʁ fɛ̃/",def:"Fransuzcha 'ochlikka egaman' deyiladi: j'ai faim.",ex:"J'ai faim !"}
    ]},
    {id:'fr-nombres',title:"Raqamlar va vaqt",words:[
      {term:"un, deux, trois",pos:"num",tr:"bir, ikki, uch",ipa:"/œ̃ dø tʁwa/",def:"Sanashning boshi: un, deux, trois, quatre, cinq.",ex:"J'ai trois livres."},
      {term:"dix",pos:"num",tr:"o'n",ipa:"/dis/",def:"10. Ot oldida: dix euros /di.zø.ʁo/.",ex:"Il est dix heures."},
      {term:"le jour",pos:"noun",tr:"kun",ipa:"/lə ʒuʁ/",def:"24 soatlik vaqt yoki kunduz.",ex:"Un jour, je vais à Paris."},
      {term:"la semaine",pos:"noun",tr:"hafta",ipa:"/la sə.mɛn/",def:"Yetti kun.",ex:"Je travaille toute la semaine."},
      {term:"aujourd'hui",pos:"adv",tr:"bugun",ipa:"/o.ʒuʁ.dɥi/",def:"Shu kun.",ex:"Aujourd'hui, c'est lundi."},
      {term:"demain",pos:"adv",tr:"ertaga",ipa:"/də.mɛ̃/",def:"Bugundan keyingi kun.",ex:"À demain !"},
      {term:"maintenant",pos:"adv",tr:"hozir",ipa:"/mɛ̃t.nɑ̃/",def:"Ayni shu paytda.",ex:"Je suis occupé maintenant."},
      {term:"l'heure",pos:"noun",tr:"soat (vaqt)",ipa:"/lœʁ/",def:"Vaqtni so'rash: Quelle heure est-il ?",ex:"Il est quelle heure ?"}
    ]},
    {id:'fr-ville',title:"Shahar va joylar",words:[
      {term:"la ville",pos:"noun",tr:"shahar",ipa:"/la vil/",def:"Katta aholi punkti.",ex:"Paris est une belle ville."},
      {term:"la rue",pos:"noun",tr:"ko'cha",ipa:"/la ʁy/",def:"Shahardagi yo'l.",ex:"J'habite dans cette rue."},
      {term:"l'école",pos:"noun",tr:"maktab",ipa:"/le.kɔl/",def:"Bolalar o'qiydigan joy.",ex:"Les enfants vont à l'école."},
      {term:"la gare",pos:"noun",tr:"vokzal",ipa:"/la ɡaʁ/",def:"Poyezdlar to'xtaydigan joy.",ex:"La gare est près d'ici."},
      {term:"le magasin",pos:"noun",tr:"do'kon",ipa:"/lə ma.ɡa.zɛ̃/",def:"Narsa sotib olinadigan joy.",ex:"Le magasin ferme à vingt heures."},
      {term:"la boulangerie",pos:"noun",tr:"nonvoyxona",ipa:"/la bu.lɑ̃ʒ.ʁi/",def:"Non va pishiriqlar sotiladigan do'kon.",ex:"Je vais à la boulangerie."},
      {term:"à gauche",pos:"phr",tr:"chapga",ipa:"/a ɡoʃ/",def:"Chap tomonga. O'ngga: à droite.",ex:"Tournez à gauche."},
      {term:"tout droit",pos:"phr",tr:"to'g'riga",ipa:"/tu dʁwa/",def:"Burilmasdan oldinga.",ex:"Allez tout droit."}
    ]},
    {id:'fr-verbes',title:"Kundalik fe'llar",words:[
      {term:"être",pos:"verb",tr:"bo'lmoq",ipa:"/ɛtʁ/",def:"je suis, tu es, il est, nous sommes, vous êtes, ils sont.",ex:"Nous sommes amis."},
      {term:"avoir",pos:"verb",tr:"ega bo'lmoq",ipa:"/a.vwaʁ/",def:"j'ai, tu as, il a, nous avons, vous avez, ils ont.",ex:"Elle a un chat."},
      {term:"aller",pos:"verb",tr:"bormoq",ipa:"/a.le/",def:"je vais, tu vas, il va, nous allons, vous allez, ils vont.",ex:"Je vais au marché."},
      {term:"faire",pos:"verb",tr:"qilmoq",ipa:"/fɛʁ/",def:"je fais, tu fais, il fait... Ob-havo: il fait beau.",ex:"Qu'est-ce que tu fais ?"},
      {term:"parler",pos:"verb",tr:"gapirmoq",ipa:"/paʁ.le/",def:"-er fe'llari namunasi: je parle, nous parlons.",ex:"Vous parlez anglais ?"},
      {term:"aimer",pos:"verb",tr:"yoqtirmoq, sevmoq",ipa:"/e.me/",def:"J'aime + ot yoki fe'l: j'aime lire.",ex:"J'aime la musique."},
      {term:"habiter",pos:"verb",tr:"yashamoq (joyda)",ipa:"/a.bi.te/",def:"Qayerda yashashni aytish: j'habite à Tachkent.",ex:"J'habite à Tachkent."},
      {term:"vouloir",pos:"verb",tr:"xohlamoq",ipa:"/vu.lwaʁ/",def:"je veux, tu veux, il veut. Odobli: je voudrais.",ex:"Je voudrais un thé."}
    ]}
  ];

  /* ---------- Fransuz tili: 1-bosqich so'zlari (A1, qo'lda tanlangan) ---------- */
  window.__WD_FR_L1=[
    {term:"bonjour",pos:"phr",tr:"salom, assalomu alaykum",ipa:"bɔ̃.ʒuʁ",def:"Kun davomida uchrashganda aytiladigan odobli salom.",ex:"Bonjour, je m'appelle Ali.",forms:["bonjour"]},
    {term:"merci",pos:"phr",tr:"rahmat",ipa:"mɛʁ.si",def:"Minnatdorchilik bildirish uchun aytiladi.",ex:"Merci pour le café !",forms:["merci"]},
    {term:"être",pos:"verb",tr:"bo'lmoq",ipa:"ɛtʁ",def:"Eng muhim fe'l: kim yoki qanday ekanini aytadi (je suis, tu es, il est...).",ex:"Je suis étudiant.",forms:["être","suis","es","est","sommes","êtes","sont","été"]},
    {term:"avoir",pos:"verb",tr:"ega bo'lmoq",ipa:"a.vwaʁ",def:"Biror narsaga egalikni bildiradi (j'ai, tu as, il a...). Yoshni ham shu bilan aytamiz.",ex:"J'ai un frère et une sœur.",forms:["avoir","ai","as","a","avons","avez","ont","eu"]},
    {term:"la maison",pos:"noun",tr:"uy",ipa:"la mɛ.zɔ̃",def:"Odamlar yashaydigan bino. Ayol jinsidagi ot: la maison.",ex:"La maison est grande.",forms:["maison","maisons"]},
    {term:"manger",pos:"verb",tr:"yemoq",ipa:"mɑ̃.ʒe",def:"Ovqatni og'izga olib yutish.",ex:"Nous mangeons à midi.",forms:["manger","mange","manges","mangeons","mangez","mangent","mangé"]},
    {term:"l'ami",pos:"noun",tr:"do'st",ipa:"la.mi",def:"Yaqin, ishonchli inson. Ayol jinsida: l'amie.",ex:"Paul est mon ami.",forms:["ami","amie","amis","amies"]},
    {term:"l'eau",pos:"noun",tr:"suv",ipa:"lo",def:"Ichiladigan tiniq suyuqlik. Ayol jinsida: l'eau (la eau emas).",ex:"Je bois de l'eau.",forms:["eau","eaux"]},
    {term:"grand",pos:"adj",tr:"katta, baland",ipa:"ɡʁɑ̃",def:"O'lchami yoki bo'yi katta. Ayol jinsida: grande.",ex:"Mon père est grand.",forms:["grand","grande","grands","grandes"]},
    {term:"aujourd'hui",pos:"adv",tr:"bugun",ipa:"o.ʒuʁ.dɥi",def:"Shu kun, hozirgi kun.",ex:"Aujourd'hui, il fait beau.",forms:["aujourd'hui","aujourd’hui"]}
  ];
})();
