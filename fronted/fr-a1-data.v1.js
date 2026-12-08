/* ========== FRANSUZ TILI · A1 GRAMMATIKA DARSLARI (mazmun) ==========
   Har dars: th — nazariya kartalari, ex — mashqlar.
   Nazariya: {h, p (html), ex:[[fransuzcha, o'zbekcha]], tb:{h:[..], r:[[..]]}, tip}
   Mashq turlari:
     mc     {q, o:[..], a:index, why}
     fill   {q:"... ___ ...", a:["javob", ...muqobil], why}      (urg'usiz yozilsa ham qabul)
     order  {uz, a:"to'g'ri gap", d:[ortiqcha so'zlar], why}
     match  {pairs:[[fr, uz], ...]}
     listen {say, o:[..], a:index}
     write  {task, model}                                            (AI tekshiradi)
*/
window.__WD_FR_A1=[
/* ================= 1-BO'LIM: TOVUSHLAR VA SALOM ================= */
{id:1,u:1,t:"Fransuzcha tovushlar",fr:"Les sons du français",mins:9,
 goal:"Fransuzcha so'zlarni to'g'ri o'qishning 6 ta asosiy qoidasi.",
 th:[
  {h:"Oxirgi harflar ko'pincha o'qilmaydi",
   p:"Fransuz tilida so'z oxiridagi undosh harf ko'pincha <b>yoziladi, lekin aytilmaydi</b>. Fe'l oxiridagi <b>-ent</b> ham o'qilmaydi.",
   ex:[["petit","pti — kichik"],["Paris","pari — Parij"],["ils parlent","il parl — ular gapiradi"]],
   tip:"Istisno: <b>C, R, F, L</b> bilan tugasa, odatda o'qiladi. Eslab qolish uchun inglizcha <b>CaReFuL</b> so'zi: <i>avec</i> (avek), <i>bonjour</i>, <i>neuf</i>, <i>il</i>."},
  {h:"Urg'uli harflar",
   p:"<b>é</b> — o'zbekcha «e» (tor). <b>è</b> va <b>ê</b> — ochiqroq «e». <b>ç</b> — har doim «s». <b>à</b>, <b>où</b> dagi belgi talaffuzni o'zgartirmaydi, faqat ma'noni farqlaydi.",
   ex:[["le café","lö kafe — qahva"],["la mère","la mer — ona"],["ça va","sa va — yaxshi"]]},
  {h:"Harf birikmalari",
   p:"Bir nechta harf birga bitta tovush beradi:",
   tb:{h:["Yozilishi","O'qilishi","Misol"],r:[["ou","u","vous — vu"],["u","ü: lablar «u», til «i» holatida","tu — tü"],["oi","ua","moi — mua"],["au, eau","o","l'eau — lo"],["ch","sh","le chat — lö sha"],["gn","ny","la montagne — montany"],["h","o'qilmaydi","l'hôtel — lotel"]]}},
  {h:"Burun tovushlari",
   p:"Unli + <b>n</b> yoki <b>m</b> bo'lsa, «n» aytilmaydi — havo burundan chiqadi. Bu fransuz tilining eng xos tovushi.",
   tb:{h:["Yozilishi","Misol"],r:[["an, en","l'enfant — bola"],["on","bonjour, non"],["in, ain, un","le vin, le pain"]]}},
  {h:"Fransuzcha R",
   p:"R tomoqda, til uchi emas, <b>til orqasi</b> bilan aytiladi. O'zbekcha «g'» ga yaqin, lekin yumshoqroq: <i>Paris, rouge, merci</i>."},
  {h:"Bog'lanish (liaison)",
   p:"Odatda o'qilmaydigan oxirgi undosh keyingi so'z unli bilan boshlansa, unga ulanib o'qiladi.",
   ex:[["les amis","le-za-mi — do'stlar"],["vous avez","vu-za-ve — sizda bor"]]}
 ],
 ex:[
  {t:"mc",q:"Qaysi so'zda oxirgi harf <b>o'qiladi</b>?",o:["petit","Paris","avec","ils parlent"],a:2,why:"«avec» C bilan tugaydi — CaReFuL qoidasi: avek."},
  {t:"mc",q:"<b>vous</b> qanday o'qiladi?",o:["vus","vu","vaus","vo"],a:1,why:"ou = u, oxirgi s o'qilmaydi: vu."},
  {t:"listen",say:"merci",o:["merci","mardi","maison"],a:0},
  {t:"mc",q:"<b>l'eau</b> (suv) qanday o'qiladi?",o:["le-au","lo","lu","leo"],a:1,why:"eau uchta harf, lekin bitta tovush: o."},
  {t:"match",pairs:[["ou","u"],["oi","ua"],["ch","sh"],["au","o"]]},
  {t:"mc",q:"Qaysi so'zda <b>burun tovushi</b> bor?",o:["le pain","papa","la pile","le lit"],a:0,why:"ain — burun tovushi, «n» aytilmaydi."},
  {t:"listen",say:"trois",o:["trois","très","train"],a:0},
  {t:"mc",q:"<b>les amis</b> qanday o'qiladi?",o:["les a-mis","le-a-mi","le-za-mi","les-ami"],a:2,why:"Bog'lanish: s keyingi unliga ulanib «z» bo'ladi, oxirgi s esa o'qilmaydi."}
 ]},

{id:2,u:1,t:"Salomlashish va tanishuv",fr:"Se présenter",mins:8,
 goal:"Salom berish, o'zingizni tanishtirish, tu va vous farqi.",
 th:[
  {h:"Salom va xayr",
   ex:[["Bonjour !","Salom! (kunduzi, hammaga)"],["Bonsoir !","Xayrli kech!"],["Salut !","Salom! / Xayr! (do'stlarga)"],["Au revoir !","Xayr!"],["À bientôt !","Tez orada ko'rishguncha!"],["Bonne nuit !","Xayrli tun!"]],
   tip:"Do'konga, idoraga kirganda <b>Bonjour, madame</b> / <b>Bonjour, monsieur</b> deyish odob hisoblanadi."},
  {h:"tu yoki vous?",
   p:"<b>tu</b> — do'st, oila a'zosi, tengdosh, bola bilan. <b>vous</b> — notanish, katta yoshli odam, rasmiy vaziyat. Ko'plikda esa har doim <b>vous</b>. O'zbekchadagi «sen» va «siz» ga juda o'xshaydi.",
   ex:[["Comment tu t'appelles ?","Isming nima? (senga)"],["Comment vous appelez-vous ?","Ismingiz nima? (sizga)"]]},
  {h:"O'zingizni tanishtiring",
   ex:[["Je m'appelle Ali.","Mening ismim Ali."],["Enchanté. / Enchantée.","Tanishganimdan xursandman. (erkak / ayol)"],["J'habite à Tachkent.","Men Toshkentda yashayman."],["Je suis ouzbek. / Je suis ouzbèke.","Men o'zbekman. (erkak / ayol)"],["J'ai vingt ans.","Men yigirma yoshdaman."]]},
  {h:"Ahvol so'rash",
   ex:[["Ça va ?","Yaxshimisan? / Qalay?"],["Ça va bien, merci. Et toi ?","Yaxshi, rahmat. O'zing-chi?"],["Comment allez-vous ?","Qalaysiz? (rasmiy)"],["Très bien, merci.","Juda yaxshi, rahmat."]]}
 ],
 ex:[
  {t:"mc",q:"Notanish katta yoshli ayolga ertalab qanday salom berasiz?",o:["Salut !","Bonjour, madame.","Bonsoir, toi.","Ça va, madame ?"],a:1,why:"Kunduzi — bonjour, notanishga — madame / monsieur."},
  {t:"mc",q:"«Comment tu t'appelles ?» savoliga javob:",o:["J'ai vingt ans.","J'habite à Paris.","Je m'appelle Ali.","Ça va bien."],a:2},
  {t:"order",uz:"Mening ismim Ali.",a:"Je m'appelle Ali",d:["suis"]},
  {t:"fill",q:"___ revoir !",a:["Au"],why:"Au revoir — xayr."},
  {t:"mc",q:"Kechqurun do'konga kirdingiz. Nima deysiz?",o:["Bonne nuit","Bonsoir","Salut","Au revoir"],a:1,why:"Bonne nuit — faqat uxlashdan oldin xayrlashganda."},
  {t:"match",pairs:[["merci","rahmat"],["salut","salom (do'stga)"],["au revoir","xayr"],["enchanté","tanishganimdan xursandman"]]},
  {t:"order",uz:"Men Toshkentda yashayman.",a:"J'habite à Tachkent",d:["en"]},
  {t:"mc",q:"O'qituvchingizga qaysi savolni berasiz?",o:["Comment tu t'appelles ?","Ça va, toi ?","Comment allez-vous ?","Salut, ça va ?"],a:2,why:"O'qituvchiga — vous (rasmiy)."},
  {t:"write",task:"O'zingizni fransuzcha tanishtiring: ismingiz va qayerda yashashingiz (1–2 gap).",model:"Bonjour ! Je m'appelle Ali. J'habite à Tachkent."}
 ]},

/* ================= 2-BO'LIM: OTLAR VA ASOSIY FE'LLAR ================= */
{id:3,u:2,t:"Otning jinsi: le, la, l'",fr:"Le genre des noms",mins:9,
 goal:"Har bir ot erkak yoki ayol jinsida. Aniq artikllar le, la, l', les.",
 th:[
  {h:"Har bir otning jinsi bor",
   p:"Fransuz tilida har bir ot <b>erkak</b> (masculin) yoki <b>ayol</b> (féminin) jinsida — hatto stol yoki kitob ham. Jinsni so'z bilan birga, artikli bilan yodlang.",
   ex:[["le livre","kitob (erkak jinsi)"],["la table","stol (ayol jinsi)"]]},
  {h:"Aniq artikl",
   p:"O'zbek tilida yo'q, lekin fransuz tilida deyarli har bir ot oldida turadi. Aniq, ma'lum narsa haqida gapirganda ishlatiladi.",
   tb:{h:["","Birlik","Ko'plik"],r:[["Erkak jinsi","le livre","les livres"],["Ayol jinsi","la table","les tables"],["Unli yoki h oldida","l'ami, l'école, l'hôtel","les amis"]]},
   tip:"<b>le</b> va <b>la</b> unli oldida <b>l'</b> ga qisqaradi: «la école» emas, <b>l'école</b>."},
  {h:"Jinsni qanday taxmin qilish mumkin",
   tb:{h:["Tugashi","Odatda","Misol"],r:[["-tion","ayol","la nation, la question"],["-age","erkak","le fromage, le voyage"],["-ment","erkak","le moment, l'appartement"],["-e","ko'pincha ayol","la maison — lekin le livre!"]]},
   tip:"Bu qoidalar 100% emas. Eng yaxshi yo'l — har bir otni artikli bilan yodlash."},
  {h:"Yoqtirish haqida",
   p:"«Yoqtiraman», «yomon ko'raman» kabi fe'llardan keyin ham aniq artikl keladi:",
   ex:[["J'aime le café.","Men qahvani yaxshi ko'raman."],["Je déteste la pluie.","Men yomg'irni yomon ko'raman."]]}
 ],
 ex:[
  {t:"mc",q:"___ maison",o:["le","la","l'","les"],a:1,why:"maison — ayol jinsi: la maison."},
  {t:"mc",q:"___ école",o:["le","la","l'","les"],a:2,why:"école unli bilan boshlanadi: l'école."},
  {t:"mc",q:"___ livres",o:["le","la","l'","les"],a:3,why:"Ko'plik — les."},
  {t:"fill",q:"J'aime ___ fromage.",a:["le"],why:"fromage (-age) — erkak jinsi."},
  {t:"mc",q:"Qaysi so'z <b>erkak</b> jinsida?",o:["voyage","nation","maison","table"],a:0,why:"-age bilan tugaydi: le voyage."},
  {t:"match",pairs:[["l'ami","do'st"],["la table","stol"],["le livre","kitob"],["les enfants","bolalar"]]},
  {t:"fill",q:"___ hôtel est grand.",a:["L'","L’"],why:"h o'qilmaydi, shuning uchun l'hôtel."},
  {t:"order",uz:"Men qahvani yaxshi ko'raman.",a:"J'aime le café",d:["la"]}
 ]},

{id:4,u:2,t:"un, une, des va ko'plik",fr:"L'article indéfini et le pluriel",mins:8,
 goal:"Noaniq artikl, otlarning ko'pligi, C'est va Il y a.",
 th:[
  {h:"Noaniq artikl",
   p:"«Bir», «qandaydir» ma'nosida, narsa birinchi marta tilga olinganda ishlatiladi.",
   tb:{h:["","Birlik","Ko'plik"],r:[["Erkak jinsi","un livre","des livres"],["Ayol jinsi","une pomme","des pommes"]]}},
  {h:"Ko'plik",
   p:"Odatda oxiriga <b>-s</b> qo'shiladi, lekin u <b>o'qilmaydi</b>: <i>livre</i> va <i>livres</i> bir xil eshitiladi. Farqni artikl eshittiradi: <i>le livre</i> (lö) — <i>les livres</i> (le).",
   tb:{h:["Birlik","Ko'plik","Qoida"],r:[["un ami","des amis","+s"],["un gâteau","des gâteaux","-eau → -eaux"],["un journal","des journaux","-al → -aux"]]}},
  {h:"C'est, Ce sont, Il y a",
   ex:[["C'est une pomme.","Bu — olma."],["Ce sont des livres.","Bular — kitoblar."],["Il y a un chat ici.","Bu yerda mushuk bor."]]},
  {h:"un yoki le?",
   p:"<b>un</b> — yangi, noma'lum narsa. <b>le</b> — allaqachon ma'lum narsa.",
   ex:[["J'ai un chat. Le chat est noir.","Mening mushugim bor. Mushuk qora."]]}
 ],
 ex:[
  {t:"mc",q:"___ pomme",o:["un","une","des"],a:1,why:"pomme — ayol jinsi: une pomme."},
  {t:"mc",q:"___ amis",o:["un","une","des"],a:2,why:"Ko'plik — des."},
  {t:"fill",q:"C'est ___ livre.",a:["un"],why:"livre — erkak jinsi."},
  {t:"mc",q:"<b>un gâteau</b> ko'plikda:",o:["des gâteaus","des gâteaux","des gâteau","les gâteaues"],a:1,why:"-eau → -eaux."},
  {t:"mc",q:"Ce sont des ___.",o:["livre","livres","livré"],a:1},
  {t:"order",uz:"Bu — olma.",a:"C'est une pomme",d:["un"]},
  {t:"match",pairs:[["un chat","bir mushuk"],["une voiture","bir mashina"],["des fleurs","gullar"],["un journal","bir gazeta"]]},
  {t:"fill",q:"J'ai ___ sœur.",a:["une"],why:"sœur — ayol jinsi."}
 ]},

{id:5,u:2,t:"être — bo'lmoq",fr:"Le verbe être",mins:9,
 goal:"Eng muhim fe'l: kim, qanday, qayerda ekanini aytish.",
 th:[
  {h:"Kishilik olmoshlari",
   tb:{h:["Fransuzcha","O'zbekcha"],r:[["je","men"],["tu","sen"],["il / elle","u (erkak / ayol)"],["on","biz (og'zaki nutqda)"],["nous","biz"],["vous","siz"],["ils / elles","ular (erkaklar yoki aralash / faqat ayollar)"]]}},
  {h:"être hozirgi zamonda",
   tb:{h:["Olmosh","être","O'qilishi"],r:[["je","suis","syi"],["tu","es","e"],["il / elle / on","est","e"],["nous","sommes","som"],["vous","êtes","et"],["ils / elles","sont","son"]]},
   tip:"Bu fe'l noto'g'ri — uni jadval holida yodlang. Kuniga bir marta ovoz chiqarib aytsangiz, bir haftada yodlanadi."},
  {h:"Qachon ishlatiladi",
   ex:[["Je suis étudiant.","Men talabaman. (kasb)"],["Elle est française.","U fransuz. (millat)"],["Nous sommes fatigués.","Biz charchadik. (holat)"],["Vous êtes à Paris ?","Siz Parijdamisiz? (joy)"]],
   tip:"Kasb oldida artikl <b>qo'yilmaydi</b>: <i>Il est médecin</i>, «Il est un médecin» emas."},
  {h:"Sifat jinsga moslashadi",
   p:"Ayol haqida gapirganda sifat odatda <b>-e</b> oladi: <i>Il est fatigué</i> — <i>Elle est fatiguée</i>."}
 ],
 ex:[
  {t:"fill",q:"Je ___ étudiant.",a:["suis"]},
  {t:"fill",q:"Nous ___ amis.",a:["sommes"]},
  {t:"mc",q:"Vous ___ français ?",o:["est","êtes","sont","es"],a:1},
  {t:"mc",q:"Elles ___ à Paris.",o:["est","sommes","sont","êtes"],a:2},
  {t:"mc",q:"«U shifokor» (erkak) — to'g'ri variant:",o:["Il est un médecin.","Il est médecin.","Il es médecin.","Il sont médecin."],a:1,why:"Kasb oldida artikl qo'yilmaydi."},
  {t:"match",pairs:[["je","suis"],["tu","es"],["nous","sommes"],["ils","sont"]]},
  {t:"order",uz:"Biz charchadik.",a:"Nous sommes fatigués",d:["êtes"]},
  {t:"mc",q:"Marie ___ française.",o:["suis","es","est","sont"],a:2},
  {t:"write",task:"être fe'li bilan o'zingiz haqingizda 2 ta gap yozing (kasbingiz yoki millatingiz va holatingiz).",model:"Je suis étudiant. Je suis ouzbek."}
 ]},

{id:6,u:2,t:"avoir — ega bo'lmoq",fr:"Le verbe avoir",mins:8,
 goal:"«Menda bor», yosh aytish, avoir iboralari va il y a.",
 th:[
  {h:"avoir hozirgi zamonda",
   tb:{h:["Olmosh","avoir","O'qilishi"],r:[["j'","ai","je"],["tu","as","a"],["il / elle / on","a","a"],["nous","avons","avon"],["vous","avez","ave"],["ils / elles","ont","on"]]},
   tip:"je unli oldida <b>j'</b> bo'ladi: «je ai» emas, <b>j'ai</b>. <i>ils ont</i> (izon) va <i>ils sont</i> (ilson) ni adashtirmang."},
  {h:"Yosh — avoir bilan",
   p:"O'zbek tilidan farqli, fransuzcha «yoshga egaman» deyiladi: <b>avoir ... ans</b>.",
   ex:[["J'ai vingt ans.","Men yigirma yoshdaman."],["Quel âge as-tu ?","Necha yoshdasan?"]]},
  {h:"avoir iboralari",
   p:"Holatlar ham avoir bilan aytiladi:",
   ex:[["J'ai faim.","Qornim och."],["J'ai soif.","Chanqadim."],["J'ai froid. / J'ai chaud.","Sovqotdim. / Isib ketdim."],["J'ai peur.","Qo'rqyapman."]]},
  {h:"Il y a — bor",
   ex:[["Il y a un café ici.","Bu yerda kafe bor."],["Il y a des livres sur la table.","Stol ustida kitoblar bor."]]}
 ],
 ex:[
  {t:"fill",q:"J'___ un frère.",a:["ai"],why:"je + ai = j'ai."},
  {t:"mc",q:"«U 15 yoshda» (erkak):",o:["Il est quinze ans.","Il a quinze ans.","Il as quinze ans.","Il ont quinze ans."],a:1,why:"Yosh — avoir bilan."},
  {t:"mc",q:"Nous ___ un chat.",o:["avez","ont","avons","a"],a:2},
  {t:"fill",q:"Ils ___ faim.",a:["ont"]},
  {t:"order",uz:"Xonada stol bor.",a:"Il y a une table dans la chambre",d:["est"]},
  {t:"mc",q:"«Chanqadim»:",o:["Je suis soif.","J'ai soif.","J'ai faim.","Je soif."],a:1},
  {t:"match",pairs:[["faim","ochlik"],["soif","chanqoq"],["froid","sovuq"],["peur","qo'rquv"]]},
  {t:"mc",q:"Qaysi gap to'g'ri?",o:["Elles sont deux enfants.","Elles ont deux enfants.","Elles a deux enfants.","Elles avons deux enfants."],a:1},
  {t:"write",task:"Necha yoshda ekaningizni va oilangizda kimlar borligini yozing (avoir bilan, 2 gap).",model:"J'ai vingt ans. J'ai un frère et une sœur."}
 ]},

/* ================= 3-BO'LIM: GAP TUZISH ================= */
{id:7,u:3,t:"Inkor: ne ... pas",fr:"La négation",mins:8,
 goal:"Gapni inkor qilish va un/une/des ning de ga aylanishi.",
 th:[
  {h:"Fe'lni o'rab oladi",
   p:"Inkor ikki qismdan iborat: fe'ldan oldin <b>ne</b>, keyin <b>pas</b>.",
   ex:[["Je parle français. → Je ne parle pas français.","Men fransuzcha gapirmayman."],["Il est là. → Il n'est pas là.","U bu yerda emas."]],
   tip:"Unli oldida <b>ne → n'</b>: <i>Je n'aime pas</i>. Og'zaki nutqda «ne» ko'pincha tushib qoladi (<i>J'aime pas</i>), lekin yozuvda doim yozing."},
  {h:"un, une, des → de",
   p:"Inkorda noaniq artikl <b>de</b> (unli oldida <b>d'</b>) ga aylanadi:",
   ex:[["J'ai un chat. → Je n'ai pas de chat.","Mening mushugim yo'q."],["Il y a des pommes. → Il n'y a pas de pommes.","Olma yo'q."]],
   tip:"Istisno: <b>être</b> bilan o'zgarmaydi — <i>Ce n'est pas un chat.</i>"},
  {h:"Boshqa inkorlar",
   tb:{h:["Inkor","Ma'nosi","Misol"],r:[["ne ... jamais","hech qachon","Je ne fume jamais."],["ne ... plus","endi ... emas","Il n'habite plus ici."],["ne ... rien","hech narsa","Je ne mange rien."]]}}
 ],
 ex:[
  {t:"order",uz:"Men fransuzcha gapirmayman.",a:"Je ne parle pas français",d:["de"]},
  {t:"mc",q:"«J'aime le café» inkor shaklida:",o:["Je ne aime pas le café.","Je n'aime pas le café.","Je n'aime le café pas.","Je pas aime le café."],a:1},
  {t:"mc",q:"Je n'ai pas ___ voiture.",o:["une","de","la","des"],a:1,why:"Inkorda une → de."},
  {t:"fill",q:"Il ___ est pas là.",a:["n'","n’"],why:"Unli oldida ne → n'."},
  {t:"mc",q:"Ce n'est pas ___ problème.",o:["un","de","d'"],a:0,why:"être bilan artikl o'zgarmaydi."},
  {t:"mc",q:"«hech qachon»:",o:["ne ... pas","ne ... plus","ne ... jamais","ne ... rien"],a:2},
  {t:"order",uz:"U endi bu yerda yashamaydi.",a:"Il n'habite plus ici",d:["pas"]},
  {t:"fill",q:"Il n'y a pas ___ pommes.",a:["de"]}
 ]},

{id:8,u:3,t:"Savol berish",fr:"Poser une question",mins:9,
 goal:"Savol tuzishning 3 usuli va savol so'zlari.",
 th:[
  {h:"3 ta usul",
   tb:{h:["Usul","Misol","Qachon"],r:[["Ohang bilan","Tu parles français ?","og'zaki, eng oson"],["Est-ce que","Est-ce que tu parles français ?","har qanday vaziyatda"],["O'rin almashtirish","Parles-tu français ?","rasmiy, yozma"]]},
   tip:"Boshlang'ich darajada <b>Est-ce que</b> eng ishonchli usul: har qanday gapning oldiga qo'yasiz, tamom."},
  {h:"Savol so'zlari",
   tb:{h:["Fransuzcha","O'zbekcha","Misol"],r:[["qui","kim","Qui est-ce ?"],["que / quoi","nima","Qu'est-ce que c'est ?"],["où","qayerda","Où habites-tu ?"],["quand","qachon","Quand est-ce que tu pars ?"],["comment","qanday","Comment ça va ?"],["pourquoi","nega","Pourquoi tu ris ?"],["combien","qancha","Ça coûte combien ?"]]}},
  {h:"pourquoi — parce que",
   ex:[["Pourquoi tu es fatigué ? — Parce que je travaille beaucoup.","Nega charchading? — Chunki ko'p ishlayman."]]},
  {h:"quel / quelle — qaysi",
   p:"Ot jinsiga moslashadi: <b>quel</b> (erkak), <b>quelle</b> (ayol), <b>quels / quelles</b> (ko'plik).",
   ex:[["Quel âge as-tu ?","Necha yoshdasan?"],["Quelle heure est-il ?","Soat necha?"]]}
 ],
 ex:[
  {t:"mc",q:"«Qayerda yashaysiz?»",o:["Quand habitez-vous ?","Où habitez-vous ?","Qui habitez-vous ?","Comment habitez-vous ?"],a:1},
  {t:"fill",q:"___ tu t'appelles ?",a:["Comment"]},
  {t:"mc",q:"«Bu nima?»",o:["Qui est-ce ?","Qu'est-ce que c'est ?","Où est-ce ?","Quand c'est ?"],a:1},
  {t:"mc",q:"___ heure est-il ?",o:["Quel","Quelle","Quels"],a:1,why:"heure — ayol jinsi: quelle."},
  {t:"order",uz:"Sen fransuzcha gapirasanmi?",a:"Est-ce que tu parles français",d:["que"]},
  {t:"match",pairs:[["qui","kim"],["où","qayerda"],["quand","qachon"],["pourquoi","nega"]]},
  {t:"mc",q:"Pourquoi tu dors ? — ___ je suis fatigué.",o:["Pourquoi","Parce que","Comment","Quand"],a:1},
  {t:"mc",q:"Narx so'rash:",o:["Ça coûte quand ?","Ça coûte combien ?","Ça coûte où ?","Ça coûte qui ?"],a:1}
 ]},

{id:9,u:3,t:"-er fe'llari",fr:"Les verbes en -er",mins:9,
 goal:"Fe'llarning 90% i bitta qoida bilan tuslanadi.",
 th:[
  {h:"Qoida",
   p:"Infinitivdan <b>-er</b> ni olib tashlang va qo'shimcha qo'shing:",
   tb:{h:["Olmosh","Qo'shimcha","parler — gapirmoq"],r:[["je","-e","je parle"],["tu","-es","tu parles"],["il / elle / on","-e","il parle"],["nous","-ons","nous parlons"],["vous","-ez","vous parlez"],["ils / elles","-ent","ils parlent"]]}},
  {h:"Talaffuzdagi sir",
   p:"<i>parle, parles, parlent</i> — uchalasi <b>bir xil</b> o'qiladi: «parl». Faqat <i>nous parlons</i> va <i>vous parlez</i> boshqacha eshitiladi. Demak, gapirishda 6 ta emas, atigi 3 ta shakl bor."},
  {h:"Unli bilan boshlansa",
   ex:[["j'aime","men yaxshi ko'raman"],["j'habite","men yashayman"],["j'écoute","men tinglayman"]]},
  {h:"Ko'p ishlatiladigan -er fe'llari",
   tb:{h:["Fe'l","Ma'nosi"],r:[["aimer","yaxshi ko'rmoq"],["habiter","yashamoq"],["travailler","ishlamoq"],["regarder","qaramoq, ko'rmoq"],["écouter","tinglamoq"],["chercher","qidirmoq"],["manger","yemoq (nous mangeons!)"]]},
   tip:"<b>manger</b> da «g» qattiq o'qilmasligi uchun nous shaklida <b>e</b> qoladi: <i>nous mangeons</i>."}
 ],
 ex:[
  {t:"fill",q:"Tu ___ français. (parler)",a:["parles"]},
  {t:"fill",q:"Nous ___ à Lyon. (habiter)",a:["habitons"]},
  {t:"mc",q:"Ils ___ la télé. (regarder)",o:["regarde","regardes","regardent","regardons"],a:2},
  {t:"mc",q:"J'___ la musique. (aimer)",o:["aime","aimes","aimez","aiment"],a:0},
  {t:"fill",q:"Vous ___ ici ? (travailler)",a:["travaillez"]},
  {t:"mc",q:"Nous ___ (manger)",o:["mangons","mangeons","mangez","mangeont"],a:1},
  {t:"mc",q:"Qaysi shakllar <b>bir xil</b> o'qiladi?",o:["parle, parles, parlent","parlons, parlez","parle, parlons","parlez, parlent"],a:0},
  {t:"order",uz:"Men radio tinglayman.",a:"J'écoute la radio",d:["écoutes"]},
  {t:"write",task:"-er fe'llari bilan 2 ta gap yozing: qayerda yashaysiz va nimani yaxshi ko'rasiz.",model:"J'habite à Samarcande. J'aime la musique."}
 ]},

{id:10,u:3,t:"Sifatlar",fr:"Les adjectifs",mins:9,
 goal:"Sifatning jinsga moslashishi va o'rni.",
 th:[
  {h:"Moslashish",
   p:"Sifat otning jinsi va soniga moslashadi:",
   tb:{h:["","Birlik","Ko'plik"],r:[["Erkak jinsi","un garçon grand","des garçons grands"],["Ayol jinsi","une fille grande","des filles grandes"]]},
   tip:"Ayol jinsida qo'shilgan <b>-e</b> oxirgi undoshni eshittiradi: <i>petit</i> (pti) → <i>petite</i> (ptit)."},
  {h:"-e bilan tugasa — o'zgarmaydi",
   ex:[["un homme jeune / une femme jeune","yosh erkak / yosh ayol"],["un pull rouge / une robe rouge","qizil sviter / qizil ko'ylak"]]},
  {h:"Maxsus shakllar",
   tb:{h:["Erkak","Ayol","Ma'nosi"],r:[["beau","belle","chiroyli"],["nouveau","nouvelle","yangi"],["vieux","vieille","qari, eski"],["bon","bonne","yaxshi"],["heureux","heureuse","baxtli"],["sportif","sportive","sportchi"]]}},
  {h:"Sifat qayerda turadi",
   p:"Ko'pchilik sifat otdan <b>keyin</b> keladi: <i>une voiture rouge</i>, <i>un livre intéressant</i>. Lekin qisqa, tez-tez ishlatiladigan sifatlar <b>oldin</b>: go'zallik, yosh, yaxshilik, o'lcham.",
   ex:[["une belle maison","chiroyli uy"],["un petit chat","kichkina mushuk"],["une grande ville","katta shahar"]]}
 ],
 ex:[
  {t:"mc",q:"une maison ___ (petit)",o:["petit","petite","petits","petites"],a:1},
  {t:"mc",q:"«qizil mashina»",o:["une rouge voiture","une voiture rouge","un voiture rouge","une voiture rouges"],a:1,why:"Rang otdan keyin keladi."},
  {t:"fill",q:"Elle est ___. (heureux)",a:["heureuse"]},
  {t:"mc",q:"<b>beau</b> ning ayol jinsi:",o:["beaue","belle","bele","beauté"],a:1},
  {t:"mc",q:"des livres ___ (intéressant)",o:["intéressant","intéressante","intéressants","intéressantes"],a:2},
  {t:"order",uz:"katta shahar",a:"une grande ville",d:["grand"]},
  {t:"mc",q:"Il est jeune. Elle est ___.",o:["jeune","jeunee","jeunne","jeunes"],a:0,why:"-e bilan tugagan sifat o'zgarmaydi."},
  {t:"match",pairs:[["nouveau","nouvelle"],["vieux","vieille"],["bon","bonne"],["sportif","sportive"]]}
 ]},

/* ================= 4-BO'LIM: KUNDALIK HAYOT ================= */
{id:11,u:4,t:"Raqamlar 0–100",fr:"Les nombres",mins:10,
 goal:"0 dan 100 gacha sanash, narx va vaqtni aytish.",
 th:[
  {h:"0–16 — yodlanadi",
   tb:{h:["","","",""],r:[["0 zéro","1 un","2 deux","3 trois"],["4 quatre","5 cinq","6 six","7 sept"],["8 huit","9 neuf","10 dix","11 onze"],["12 douze","13 treize","14 quatorze","15 quinze"],["16 seize","","",""]]}},
  {h:"17–69 — mantiqiy",
   p:"17, 18, 19 = o'n + yetti: <b>dix-sept, dix-huit, dix-neuf</b>. O'nliklar: <b>vingt</b> (20), <b>trente</b> (30), <b>quarante</b> (40), <b>cinquante</b> (50), <b>soixante</b> (60). 1 bilan tugasa — <b>et</b>: <i>vingt et un</i>. Qolganlari chiziqcha bilan: <i>vingt-deux</i>.",
   ex:[["vingt et un","21"],["trente-cinq","35"],["soixante-huit","68"]]},
  {h:"70–99 — fransuzcha matematika",
   p:"70 = 60 + 10: <b>soixante-dix</b>. 80 = 4 × 20: <b>quatre-vingts</b>. 90 = 4 × 20 + 10: <b>quatre-vingt-dix</b>.",
   tb:{h:["Raqam","Fransuzcha","Hisob"],r:[["70","soixante-dix","60+10"],["71","soixante et onze","60+11"],["75","soixante-quinze","60+15"],["80","quatre-vingts","4×20"],["81","quatre-vingt-un","4×20+1"],["90","quatre-vingt-dix","4×20+10"],["99","quatre-vingt-dix-neuf","4×20+19"],["100","cent",""]]},
   tip:"Belgiya va Shveytsariyada osonroq: 70 — <i>septante</i>, 90 — <i>nonante</i>. Fransiyada esa yuqoridagi shakl."},
  {h:"Amalda",
   ex:[["Ça coûte combien ? — Douze euros.","Bu qancha turadi? — O'n ikki yevro."],["Il est huit heures.","Soat sakkiz."],["J'ai trente ans.","Men o'ttiz yoshdaman."]]}
 ],
 ex:[
  {t:"mc",q:"17",o:["dix-sept","sept-dix","seize","soixante-dix"],a:0},
  {t:"mc",q:"70",o:["septante-dix","soixante-dix","sept-dix","soixante"],a:1},
  {t:"mc",q:"80",o:["huitante","quatre-vingts","octante","huit-dix"],a:1},
  {t:"fill",q:"21 = ___",a:["vingt et un","vingt-et-un"],why:"1 bilan tugasa «et» qo'shiladi."},
  {t:"mc",q:"<b>quatre-vingt-dix-sept</b> = ?",o:["87","97","77","47"],a:1,why:"4×20 + 17 = 97."},
  {t:"listen",say:"seize",o:["16","6","60"],a:0},
  {t:"match",pairs:[["trente","30"],["cinquante","50"],["soixante","60"],["quarante","40"]]},
  {t:"mc",q:"<b>soixante et onze</b> = ?",o:["61","71","81","11"],a:1},
  {t:"listen",say:"quatre-vingts",o:["4","24","80"],a:2}
 ]},

{id:12,u:4,t:"Egalik: mon, ma, mes",fr:"Les adjectifs possessifs",mins:9,
 goal:"«Mening», «sening», «uning» ... — otga qarab tanlash.",
 th:[
  {h:"Jadval",
   tb:{h:["Kimniki","Erkak","Ayol","Ko'plik"],r:[["mening","mon","ma","mes"],["sening","ton","ta","tes"],["uning","son","sa","ses"],["bizning","notre","notre","nos"],["sizning","votre","votre","vos"],["ularning","leur","leur","leurs"]]}},
  {h:"Eng muhim qoida",
   p:"Shakl <b>egaga emas, otga</b> qarab tanlanadi. <i>son père</i> — uning otasi (Ali ningmi, Marie ningmi — farqi yo'q), chunki <i>père</i> erkak jinsi. <i>sa mère</i> — uning onasi.",
   ex:[["Ali et sa sœur","Ali va uning singlisi"],["Marie et son frère","Marie va uning akasi"]]},
  {h:"Unli oldida",
   p:"Unli bilan boshlangan ayol jinsidagi ot oldida ham <b>mon, ton, son</b> ishlatiladi — talaffuz oson bo'lishi uchun.",
   ex:[["mon amie","mening dugonam"],["mon école","mening maktabim"]]}
 ],
 ex:[
  {t:"mc",q:"___ mère (mening)",o:["mon","ma","mes"],a:1},
  {t:"mc",q:"___ parents (mening)",o:["mon","ma","mes"],a:2},
  {t:"mc",q:"Marie et ___ frère",o:["son","sa","ses"],a:0,why:"frère — erkak jinsi, ega kim bo'lishidan qat'i nazar: son."},
  {t:"fill",q:"C'est ___ école. (mening)",a:["mon"],why:"école unli bilan boshlanadi: mon école."},
  {t:"mc",q:"«ularning uyi»",o:["leurs maison","leur maison","son maison","sa maison"],a:1},
  {t:"mc",q:"___ enfants (sizning)",o:["votre","vos","vous"],a:1},
  {t:"order",uz:"Bu mening kitobim.",a:"C'est mon livre",d:["ma"]},
  {t:"match",pairs:[["notre","bizning"],["ta","sening (ayol jinsidagi ot)"],["mes","mening (ko'plik)"],["leurs","ularning (ko'plik)"]]}
 ]},

{id:13,u:4,t:"aller va yaqin kelasi zamon",fr:"Aller et le futur proche",mins:10,
 goal:"Qayerga borishni va nima qilmoqchi ekaningizni aytish.",
 th:[
  {h:"aller — bormoq",
   tb:{h:["Olmosh","aller"],r:[["je","vais"],["tu","vas"],["il / elle / on","va"],["nous","allons"],["vous","allez"],["ils / elles","vont"]]}},
  {h:"à + artikl",
   tb:{h:["Birikma","Natija","Misol"],r:[["à + le","au","Je vais au cinéma."],["à + la","à la","Je vais à la plage."],["à + l'","à l'","Je vais à l'école."],["à + les","aux","Je vais aux toilettes."]]},
   tip:"Shahar oldida — <b>à</b>: <i>à Paris</i>. Ayol jinsidagi davlat oldida — <b>en</b>: <i>en France</i>. Erkak jinsidagisi oldida — <b>au</b>: <i>au Japon</i>. Odamning uyiga — <b>chez</b>: <i>chez moi</i>, <i>chez le médecin</i>."},
  {h:"Yaqin kelasi zamon",
   p:"<b>aller + infinitiv</b> = qilmoqchiman, qilaman. Eng oson va eng ko'p ishlatiladigan kelasi zamon.",
   ex:[["Je vais manger.","Men ovqatlanaman (hozir)."],["Demain, nous allons visiter Paris.","Ertaga Parijni ko'ramiz."],["Je ne vais pas travailler.","Men ishlamayman."]]}
 ],
 ex:[
  {t:"fill",q:"Je ___ au cinéma.",a:["vais"]},
  {t:"mc",q:"Nous allons ___ parc.",o:["à le","au","à la","aux"],a:1,why:"à + le = au."},
  {t:"mc",q:"Elle va ___ école.",o:["au","à la","à l'","aux"],a:2},
  {t:"mc",q:"Je vais ___ France.",o:["à","en","au","aux"],a:1,why:"France — ayol jinsidagi davlat: en."},
  {t:"order",uz:"Ertaga men ishlayman.",a:"Demain je vais travailler",d:["vas"]},
  {t:"mc",q:"Ils ___ à la plage.",o:["vont","allez","va","allons"],a:0},
  {t:"mc",q:"Qaysi gap <b>kelasi</b> zamonda?",o:["Je regarde un film.","Je vais regarder un film.","J'ai regardé un film.","Je regardais un film."],a:1},
  {t:"fill",q:"Ce soir, je vais ___ chez Paul. (dîner)",a:["dîner"],why:"aller dan keyin fe'l infinitivda qoladi."},
  {t:"write",task:"Ertaga yoki dam olish kunida nima qilmoqchisiz? aller + infinitiv bilan 2 ta gap yozing.",model:"Demain, je vais aller au parc. Je vais regarder un film."}
 ]},

{id:14,u:4,t:"faire, vouloir, pouvoir",fr:"Faire, vouloir, pouvoir",mins:10,
 goal:"Uchta muhim noto'g'ri fe'l va ob-havo haqida gapirish.",
 th:[
  {h:"faire — qilmoq",
   tb:{h:["Olmosh","faire"],r:[["je","fais"],["tu","fais"],["il / elle","fait"],["nous","faisons"],["vous","faites"],["ils / elles","font"]]},
   ex:[["faire du sport","sport bilan shug'ullanmoq"],["faire la cuisine","ovqat pishirmoq"],["faire les courses","bozorlik qilmoq"]]},
  {h:"Ob-havo",
   ex:[["Il fait beau.","Havo yaxshi."],["Il fait chaud. / Il fait froid.","Issiq. / Sovuq."],["Il pleut.","Yomg'ir yog'yapti."],["Il neige.","Qor yog'yapti."]]},
  {h:"vouloir — xohlamoq, pouvoir — qila olmoq",
   tb:{h:["Olmosh","vouloir","pouvoir"],r:[["je","veux","peux"],["tu","veux","peux"],["il / elle","veut","peut"],["nous","voulons","pouvons"],["vous","voulez","pouvez"],["ils / elles","veulent","peuvent"]]},
   tip:"Do'konda, kafeda odobli so'rov: <b>Je voudrais</b> ... (xohlardim). <i>Je veux</i> — qo'polroq eshitiladi."},
  {h:"Keyin infinitiv keladi",
   ex:[["Tu veux danser ?","Raqsga tushishni xohlaysanmi?"],["Je peux entrer ?","Kirsam bo'ladimi?"]]}
 ],
 ex:[
  {t:"fill",q:"Vous ___ du sport ?",a:["faites"]},
  {t:"mc",q:"«Havo issiq»",o:["Il est chaud.","Il fait chaud.","Il a chaud.","C'est chaud."],a:1,why:"Ob-havo — il fait. «J'ai chaud» esa — men isib ketdim."},
  {t:"mc",q:"Kafeda odobli: «Je ___ un thé, s'il vous plaît.»",o:["veux","voudrais","peux","vais"],a:1},
  {t:"fill",q:"Nous ___ venir demain. (pouvoir)",a:["pouvons"]},
  {t:"mc",q:"Ils ___ la cuisine. (faire)",o:["faisent","font","fait","faites"],a:1},
  {t:"order",uz:"Raqsga tushishni xohlaysanmi?",a:"Tu veux danser",d:["peux"]},
  {t:"mc",q:"«Yomg'ir yog'yapti»",o:["Il fait pluie.","Il pleut.","Il neige.","Il fait beau."],a:1},
  {t:"match",pairs:[["je veux","men xohlayman"],["je peux","men qila olaman"],["je fais","men qilaman"],["je voudrais","men xohlardim"]]}
 ]},

{id:15,u:4,t:"Ovqat: du, de la, de l'",fr:"L'article partitif",mins:9,
 goal:"«Biroz», «qandaydir miqdorda» — partitiv artikl.",
 th:[
  {h:"Sanab bo'lmaydigan narsalar",
   p:"Non, suv, go'sht kabi narsalardan bir qismi haqida gapirganda:",
   tb:{h:["","Artikl","Misol"],r:[["Erkak jinsi","du","du pain — non"],["Ayol jinsi","de la","de la viande — go'sht"],["Unli oldida","de l'","de l'eau — suv"],["Ko'plik","des","des pâtes — makaron"]]},
   ex:[["Je mange du pain.","Men non yeyman."],["Tu bois de l'eau ?","Suv ichasanmi?"]]},
  {h:"le yoki du?",
   p:"Yoqtirish fe'llaridan keyin — <b>le, la</b> (umuman). Yemoq, ichmoq, sotib olmoq dan keyin — <b>du, de la</b> (biroz).",
   ex:[["J'aime le chocolat.","Men shokoladni yaxshi ko'raman."],["Je mange du chocolat.","Men shokolad yeyapman."]]},
  {h:"de ga aylanadi",
   p:"Inkorda va miqdor so'zlaridan keyin hammasi <b>de</b> (d') bo'ladi:",
   ex:[["Je ne bois pas de café.","Men qahva ichmayman."],["beaucoup de sucre","ko'p shakar"],["un kilo de pommes","bir kilo olma"],["une bouteille d'eau","bir shisha suv"]]}
 ],
 ex:[
  {t:"mc",q:"Je bois ___ eau.",o:["du","de la","de l'","des"],a:2},
  {t:"mc",q:"Il mange ___ pain.",o:["du","de la","le","de l'"],a:0},
  {t:"mc",q:"Elle n'achète pas ___ viande.",o:["de la","du","de","la"],a:2,why:"Inkorda — de."},
  {t:"mc",q:"J'aime ___ fromage.",o:["du","le","de","un"],a:1,why:"Yoqtirish — umuman: le."},
  {t:"fill",q:"Je voudrais ___ salade.",a:["de la"]},
  {t:"mc",q:"un kilo ___ pommes",o:["des","de","du","les"],a:1},
  {t:"order",uz:"Biz guruch yeymiz.",a:"Nous mangeons du riz",d:["le"]},
  {t:"match",pairs:[["du pain","non"],["de la viande","go'sht"],["de l'eau","suv"],["des pâtes","makaron"]]}
 ]},

{id:16,u:4,t:"O'tgan zamon: passé composé",fr:"Le passé composé",mins:11,
 goal:"Bo'lib o'tgan ishlar haqida gapirish.",
 th:[
  {h:"Tuzilishi",
   p:"<b>avoir</b> (hozirgi zamonda) + <b>participe passé</b>. -er fe'llarda: -er → <b>-é</b>.",
   tb:{h:["Olmosh","manger — yemoq"],r:[["j'","ai mangé"],["tu","as mangé"],["il / elle","a mangé"],["nous","avons mangé"],["vous","avez mangé"],["ils / elles","ont mangé"]]}},
  {h:"Noto'g'ri participe'lar",
   tb:{h:["Fe'l","Participe","Misol"],r:[["faire","fait","J'ai fait du sport."],["être","été","J'ai été malade."],["avoir","eu","J'ai eu peur."],["prendre","pris","J'ai pris le bus."],["voir","vu","J'ai vu un film."],["boire","bu","J'ai bu un café."]]}},
  {h:"être bilan tuslanadigan fe'llar",
   p:"Harakat va holat o'zgarishi fe'llari <b>être</b> bilan: aller, venir, arriver, partir, entrer, sortir, rester, tomber, naître, mourir. Bunda participe egaga moslashadi (<b>+e</b> ayol, <b>+s</b> ko'plik).",
   ex:[["Je suis allé au cinéma.","Men kinoga bordim. (erkak)"],["Elle est allée à Paris.","U Parijga bordi. (ayol)"],["Nous sommes arrivés.","Biz yetib keldik."]]},
  {h:"Inkor va vaqt so'zlari",
   ex:[["Je n'ai pas mangé.","Men ovqatlanmadim."],["hier","kecha"],["la semaine dernière","o'tgan hafta"],["ce matin","bugun ertalab"]]}
 ],
 ex:[
  {t:"mc",q:"Hier, j'___ mangé une pizza.",o:["suis","ai","as","a"],a:1},
  {t:"fill",q:"Nous avons ___ un film. (regarder)",a:["regardé"]},
  {t:"mc",q:"Elle ___ allée à Paris.",o:["a","est","ai","ont"],a:1,why:"aller — être bilan."},
  {t:"mc",q:"<b>faire</b> ning participe passé:",o:["fairé","fais","fait","fit"],a:2},
  {t:"mc",q:"«J'ai fini» inkor shaklida:",o:["Je n'ai fini pas.","Je n'ai pas fini.","Je ne pas ai fini.","Je ai pas fini."],a:1,why:"ne ... pas yordamchi fe'lni (ai) o'rab oladi."},
  {t:"mc",q:"Marie est ___ hier. (arriver)",o:["arrivé","arrivée","arrivés","arriver"],a:1,why:"être bilan: ayol jinsi — +e."},
  {t:"order",uz:"Kecha men film ko'rdim.",a:"Hier j'ai vu un film",d:["vois"]},
  {t:"fill",q:"Ils ont ___ un café. (boire)",a:["bu"]},
  {t:"write",task:"Kecha nima qildingiz? passé composé bilan 2 ta gap yozing.",model:"Hier, j'ai travaillé. Le soir, j'ai regardé un film."}
 ]}
];
window.__WD_FR_UNITS={1:"Tovushlar va salom",2:"Otlar va asosiy fe'llar",3:"Gap tuzish",4:"Kundalik hayot"};
