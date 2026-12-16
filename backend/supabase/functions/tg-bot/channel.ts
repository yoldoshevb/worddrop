// Kanal kontenti: Drop AI postlari (Kun so'zi va mini-darslar).
// Bu fayl tarmoqqa chiqmaydi: mavzular, promptlar, AI javobini tekshirish va
// render (rich HTML + oddiy HTML zaxira). Yuborish index.ts da.

/* ───────── Mavzular ───────── */
// [turkum, mavzu, o'qituvchi uchun asosiy nuqta]
export const TOPICS: [string, string, string][] = [
  ["Grammar", "since va for", "since — boshlanish nuqtasi (since May), for — davomiylik (for six months); ikkalasi ham ko'pincha Present Perfect bilan."],
  ["Grammar", "used to", "o'tmishdagi odat yoki holat, hozir yo'q; inkor va so'roqda did + use to."],
  ["Grammar", "a few / a little", "a few — sanaladigan ko'plik, a little — sanalmaydigan; few/little artiklsiz — 'deyarli yo'q' ma'nosi."],
  ["Grammar", "Present Perfect yoki Past Simple", "aniq vaqt (yesterday, in 2020) bo'lsa Past Simple; natija hozir muhim bo'lsa Present Perfect."],
  ["Grammar", "will yoki going to", "oldindan rejalashtirilgan ish — going to; shu zahoti qaror yoki taxmin — will."],
  ["Grammar", "Ikkinchi shart gap", "If + Past Simple, would + fe'l: hozirgi xayoliy holat (If I had time, I would...)."],
  ["Grammar", "say va tell", "tell kimgadir aytiladi (tell me), say — gapning o'zi (say hello, say that...)."],
  ["Grammar", "-ing yoki to + fe'l", "enjoy/avoid/finish + -ing; want/decide/hope + to; stop + -ing va stop + to farqi."],
  ["Grammar", "Majhul nisbat (Passive)", "harakat bajaruvchidan muhimroq bo'lsa: The bridge was built in 1990."],
  ["Grammar", "Taqqoslash: as ... as", "as tall as — teng; not as tall as — kamroq; twice as big as."],
  ["Word partners", "make va do", "make — yangi narsa yaratish/qaror (make a decision, make a mistake); do — ish, vazifa (do homework, do the dishes)."],
  ["Word partners", "heavy rain, strong coffee", "inglizcha so'z birikmalari o'zbekchadan so'zma-so'z olinmaydi: heavy traffic, strong coffee, high price."],
  ["Word partners", "take va have", "take a break, take a photo; have breakfast, have a shower, have a look."],
  ["Word partners", "pay attention", "pay attention to, pay a visit, pay a compliment — pay bilan keladigan tabiiy birikmalar."],
  ["Common mix-up", "borrow va lend", "borrow — birovdan vaqtincha olish, lend — birovga vaqtincha berish."],
  ["Common mix-up", "fun va funny", "fun — maroqli, qiziqarli vaqt; funny — kulgili."],
  ["Common mix-up", "bored va boring", "-ed — odamning his-tuyg'usi, -ing — sababchi narsa: I'm bored because the film is boring."],
  ["Common mix-up", "listen va hear", "listen — diqqat bilan tinglash (listen to), hear — quloqqa eshitilish."],
  ["Common mix-up", "remember va remind", "remember — eslash, remind — birovga eslatish (remind me to call)."],
  ["Common mix-up", "actually", "actually — 'aslida, haqiqatda'; 'hozirgi' (aktual) emas — buning uchun current."],
  ["Common mix-up", "control", "control — boshqarish/nazorat qilish; imtihon ma'nosidagi 'kontrolnaya' — test yoki exam."],
  ["Phrasal verbs", "turn down", "turn down — taklifni rad etish yoki ovozni pasaytirish."],
  ["Phrasal verbs", "look forward to", "look forward to + -ing yoki ot: I look forward to hearing from you."],
  ["Phrasal verbs", "figure out", "figure out — tushunib yetmoq, yechimini topmoq."],
  ["Phrasal verbs", "run out of", "run out of — biror narsa tugab qolmoq (We ran out of milk)."],
  ["Phrasal verbs", "put off", "put off — kechiktirmoq, keyinga qoldirmoq."],
  ["Everyday English", "Navbatda turganda", "Excuse me, is this the end of the queue? / Are you in line? — muloyim so'rash."],
  ["Everyday English", "Uchrashuvni ko'chirish", "Could we move our meeting to Thursday? — muqobil vaqt taklif qilish bilan."],
  ["Everyday English", "Kafeda buyurtma", "Can I get a ..., please? / I'll have ... — tabiiy buyurtma iboralari; I want ... qo'polroq eshitiladi."],
  ["Everyday English", "Tushunmaganda so'rash", "Sorry, could you say that again? / What do you mean by ...? — suhbatni to'xtatmasdan aniqlashtirish."],
  ["Everyday English", "Uzr so'rash", "Sorry I'm late / I apologise for ... / My bad (norasmiy) — vaziyatga mos daraja."],
  ["Everyday English", "Rozilik bildirmaslik", "I see your point, but ... / I'm not sure about that — muloyim e'tiroz."],
  ["Speaking", "Fikrni asoslash", "fikr + because + aniq misol: I'd rather take the train because I can read on the way."],
  ["Speaking", "Vaqt yutish iboralari", "That's a good question. / Let me think... — o'ylab olish uchun tabiiy to'ldiruvchilar."],
  ["Speaking", "Multilevel: rasmni tasvirlash", "In the foreground... / It looks like... / I'd guess that... — taxminni ifodalash."],
  ["Listening", "Sonlarni aniqlashtirish", "thirteen va thirty urg'usi: thirTEEN — oxirida, THIRty — boshida."],
  ["Listening", "Qisqargan shakllar", "gonna, wanna, gotta — og'zaki nutqda going to, want to, have got to."],
  ["Writing", "Rasmiy xat ochilishi", "Dear Mr Smith, / I am writing to ... — Hi! yoki Hello friend! emas."],
  ["Writing", "Bog'lovchilar", "however, therefore, in addition — gaplarni mantiqan bog'lash; but jumla boshida norasmiy."],
  ["Pronunciation", "th tovushi", "think, this — til uchi tishlar orasida; s yoki z bilan almashtirilmaydi."],
  ["Pronunciation", "Tilga og'ir so'zlar", "Wednesday (WENZ-day), comfortable (KUMF-tuh-bul), vegetable (VEJ-tuh-bul)."],
  // ── 2026-12-16: havza kengaytirildi (yuqoridagi 41 tasi — eski tartib, LEGACY_COUNT) ──
  ["Grammar", "a/an va the", "a/an — birinchi marta tilga olingan yoki istalgan bittasi; the — ikkala tomonga ma'lum narsa: I saw a dog. The dog was huge."],
  ["Grammar", "Kelasi reja: Present Continuous", "aniq kelishilgan reja uchun: I'm meeting Sara tomorrow at six (vaqt va joy belgilangan)."],
  ["Grammar", "Birinchi shart gap", "If + Present Simple, will + fe'l: real ehtimol (If it rains, we'll stay at home); if qismida will ishlatilmaydi."],
  ["Grammar", "Uchinchi shart gap", "If + had + V3, would have + V3: o'tmishda bo'lmagan holat va afsus (If I had known, I would have come)."],
  ["Grammar", "I wish", "I wish + Past Simple — hozirgi holatdan norozilik (I wish I had a car); I wish + had V3 — o'tmish afsusi."],
  ["Grammar", "Ko'chirma gap (Reported speech)", "said that + zamon bir pog'ona orqaga: 'I'm tired' -> She said (that) she was tired; tell + kim + that."],
  ["Grammar", "must va have to", "must — so'zlovchining o'z fikri, qat'iy maslahat; have to — tashqi qoida; mustn't — taqiq, don't have to — shart emas."],
  ["Grammar", "should va had better", "should — oddiy maslahat; had better — ogohlantirish ohangi, aks holda yomon natija bo'ladi (You'd better leave now)."],
  ["Grammar", "who, which, that, whose", "who — odam, which — narsa, that — ikkalasi (aniqlovchi gapda), whose — egalik (the man whose car was stolen)."],
  ["Grammar", "Question tags", "tasdiqni so'rash: ijobiy gap + inkor tag (It's cold, isn't it?), inkor gap + ijobiy tag (You don't smoke, do you?)."],
  ["Grammar", "Muloyim so'roq: Could you tell me ...", "ichki savolda darak gap tartibi: Could you tell me where the station is? (where is the station emas)."],
  ["Grammar", "Past Continuous va Past Simple", "davom etayotgan fon — Past Continuous, uni bo'lgan qisqa hodisa — Past Simple: I was cooking when the phone rang."],
  ["Grammar", "Present Perfect Continuous", "hozirgacha davom etgan jarayon, davomiylikka urg'u: I've been waiting for an hour."],
  ["Grammar", "advice, information, news", "sanalmaydigan otlar: ko'plik va a/an olmaydi; some advice, a piece of information; news birlikda: The news is good."],
  ["Grammar", "too va enough", "too + sifat — haddan ortiq (too hot); sifat + enough (old enough); enough + ot (enough money)."],
  ["Grammar", "so va such", "so + sifat (so cold); such + (a) + sifat + ot (such a cold day, such nice people)."],
  ["Grammar", "have something done", "ishni boshqa odam bajaradi: I had my hair cut (sartarosh qirqdi), We're having the kitchen painted."],
  ["Grammar", "unless", "unless = if not: You won't pass unless you study; unless dan keyin yana not qo'shilmaydi."],
  ["Grammar", "Orttirma daraja: the most / -est", "the tallest, the most interesting; one of the best + ko'plik ot (one of the best films)."],
  ["Grammar", "be used to / get used to", "be used to + -ing yoki ot — ko'nikkan bo'lmoq; get used to — ko'nikib bormoq; used to (o'tmish odati) bilan aralashtirmang."],
  ["Word partners", "catch bilan birikmalar", "catch a cold, catch a bus, catch someone's attention — 'ushlamoq' ma'nosidan kengroq ishlatiladi."],
  ["Word partners", "keep bilan birikmalar", "keep a promise, keep a secret, keep in touch, keep calm."],
  ["Word partners", "break bilan birikmalar", "break a promise, break the news, break a record, break the rules."],
  ["Word partners", "get ning ko'p ma'nosi", "get a job (olmoq), get ready (tayyor bo'lmoq), get lost (adashmoq), get better (yaxshilanmoq)."],
  ["Word partners", "save, spend, waste", "save money/time, spend time/money on something, waste time — vaqt va pul bilan tabiiy birikmalar."],
  ["Word partners", "big, large, great", "a big mistake, a large amount, great pleasure — har sifat o'z otlari bilan keladi."],
  ["Word partners", "fast va quick", "fast — tezlik (fast car, fast food); quick — qisqa vaqt ichidagi ish (a quick look, a quick question)."],
  ["Word partners", "highly, deeply, bitterly", "kuchaytiruvchi ravishlar: highly recommended, deeply sorry, bitterly cold — very o'rniga tabiiyroq."],
  ["Word partners", "do your best, make progress", "do your best, do business; make progress, make money, make friends."],
  ["Common mix-up", "rise va raise", "rise — o'zi ko'tariladi, to'ldiruvchisiz (Prices rose); raise — nimanidir ko'tarish (raise your hand, raise prices)."],
  ["Common mix-up", "lie va lay", "lie — yotmoq, to'ldiruvchisiz (lie on the sofa); lay — nimanidir qo'ymoq (lay the table)."],
  ["Common mix-up", "affect va effect", "affect — fe'l (ta'sir qilmoq), effect — ot (ta'sir, natija): Stress affects sleep. / It has a bad effect."],
  ["Common mix-up", "economic va economical", "economic — iqtisodiyotga oid (economic growth); economical — tejamkor (an economical car)."],
  ["Common mix-up", "sensible va sensitive", "sensible — aqlli, o'ylab qilingan; sensitive — sezgir, ta'sirchan."],
  ["Common mix-up", "historic va historical", "historic — tarixiy ahamiyatga ega (a historic moment); historical — tarixga oid (a historical novel)."],
  ["Common mix-up", "lose va loose", "lose — fe'l, yo'qotmoq (lose my keys); loose — sifat, bo'sh, keng (loose clothes)."],
  ["Common mix-up", "between va among", "between — aniq ikki yoki alohida sanalgan narsalar orasida; among — guruh, ko'pchilik ichida."],
  ["Common mix-up", "each va every", "each — har biri alohida, ikkitadan boshlab; every — uchta va undan ko'p, hammasi birga; ikkalasi ham birlik fe'l oladi."],
  ["Common mix-up", "especially va specially", "especially — ayniqsa; specially — maxsus maqsad uchun (a cake specially made for you)."],
  ["Common mix-up", "magazine — do'kon emas", "magazine — jurnal; do'kon — shop yoki store. O'zbekcha 'magazin' bilan adashtirmang."],
  ["Common mix-up", "fabric — fabrika emas", "fabric — mato; zavod, fabrika — factory."],
  ["Common mix-up", "sympathetic — simpatik emas", "sympathetic — hamdard, tushunadigan; 'simpatik, yoqimli' — nice, attractive, good-looking."],
  ["Common mix-up", "cabinet — kabinet emas", "cabinet — shkaf, javon (kitchen cabinet) yoki vazirlar mahkamasi; ish xonasi — office yoki study."],
  ["Common mix-up", "speak va talk", "speak — til yoki rasmiyroq nutq (speak English, speak at a conference); talk — suhbat (talk to a friend)."],
  ["Common mix-up", "advice va advise", "advice — ot, sanalmaydi (some advice); advise — fe'l (I advise you to rest)."],
  ["Common mix-up", "travel, trip, journey", "travel — umumiy fe'l yoki sanalmaydigan ot; trip — borib-kelish (a business trip); journey — bir joydan boshqasiga yo'l."],
  ["Common mix-up", "win va earn", "win — musobaqa yoki sovrin yutmoq; earn — mehnat bilan pul topmoq (earn a salary)."],
  ["Common mix-up", "look, see, watch", "see — ko'rinib qolmoq; look at — qaramoq; watch — harakatni kuzatmoq (watch a film)."],
  ["Phrasal verbs", "give up", "give up — tashlamoq, voz kechmoq (give up smoking); give up + -ing."],
  ["Phrasal verbs", "come up with", "come up with — g'oya yoki yechim o'ylab topmoq."],
  ["Phrasal verbs", "get along with", "get along with — kimdir bilan chiqishmoq, yaxshi munosabatda bo'lmoq."],
  ["Phrasal verbs", "look after", "look after — qaramoq, g'amxo'rlik qilmoq (look after a child)."],
  ["Phrasal verbs", "find out", "find out — bilib olmoq, aniqlamoq (ma'lumotni)."],
  ["Phrasal verbs", "set up", "set up — tashkil qilmoq, sozlamoq (set up a business, set up a meeting)."],
  ["Phrasal verbs", "bring up", "bring up — mavzuni ko'tarmoq; bola tarbiyalab o'stirmoq."],
  ["Phrasal verbs", "call off", "call off — bekor qilmoq (The match was called off)."],
  ["Phrasal verbs", "make up", "make up — to'qib chiqarmoq (make up an excuse); yarashmoq (make up with someone)."],
  ["Phrasal verbs", "carry on", "carry on — davom ettirmoq (carry on working)."],
  ["Phrasal verbs", "show up", "show up — kelmoq, paydo bo'lmoq (He didn't show up)."],
  ["Phrasal verbs", "work out", "work out — sport bilan shug'ullanmoq; yaxshi hal bo'lmoq (It worked out); hisoblab chiqmoq."],
  ["Phrasal verbs", "pick up", "pick up — olib ketmoq (I'll pick you up at seven); tilni o'z-o'zidan o'rganib olmoq."],
  ["Phrasal verbs", "take off", "take off — samolyot ko'tarilmoq; kiyimni yechmoq (take off your shoes)."],
  ["Phrasal verbs", "go on", "go on — davom etmoq; bo'lib o'tmoq (What's going on?)."],
  ["Everyday English", "Telefonda gaplashish", "Hello, this is ... / Could I speak to ...? / Can I take a message? — telefon odobi."],
  ["Everyday English", "Yo'l so'rash", "Excuse me, how do I get to ...? / Is it far from here? / Go straight and turn left."],
  ["Everyday English", "Kiyim do'konida", "Do you have this in a smaller size? / Can I try it on? / I'm just looking, thanks."],
  ["Everyday English", "Mehmonga taklif qilish", "Would you like to come over on Saturday? / Are you free this weekend?"],
  ["Everyday English", "Taklifni muloyim rad etish", "I'd love to, but I can't. / Maybe another time? — qisqa sabab bilan."],
  ["Everyday English", "Shifokor qabulida", "I've got a sore throat. / I've had a headache since yesterday. — alomatni aytish."],
  ["Everyday English", "Mehmonxonada", "I have a reservation under the name ... / What time is check-out?"],
  ["Everyday English", "Restoranda hisob", "Could we have the bill, please? / Can we pay separately?"],
  ["Everyday English", "Small talk: ob-havo", "Lovely day, isn't it? / It's freezing today! — suhbatni boshlashning tabiiy yo'li."],
  ["Everyday English", "Rahmat aytish va javob", "Thanks a lot / I really appreciate it; javob: No problem / You're welcome / Any time."],
  ["Everyday English", "Tabriklash", "Congratulations on your new job! / Happy birthday! / Well done!"],
  ["Everyday English", "Yordam so'rash", "Could you give me a hand? / Would you mind helping me with ...? (mind + -ing)."],
  ["Everyday English", "Ish suhbatida o'zini tanishtirish", "I've worked as ... for three years. / I'm good at ... / I'm interested in ..."],
  ["Everyday English", "Hamdardlik bildirish", "I'm sorry to hear that. / That must be hard. — qisqa va samimiy."],
  ["Everyday English", "Narx so'rash", "How much is it? / Is there a discount? / That's a bit expensive."],
  ["Idioms", "break the ice", "break the ice — notanish odamlar orasidagi noqulaylikni yo'qotib, suhbatni boshlamoq."],
  ["Idioms", "a piece of cake", "a piece of cake — juda oson ish (The test was a piece of cake)."],
  ["Idioms", "once in a blue moon", "once in a blue moon — juda kamdan-kam."],
  ["Idioms", "hit the books", "hit the books — jiddiy o'qishga tushmoq (imtihon oldidan)."],
  ["Idioms", "under the weather", "under the weather — biroz betob, o'zini yaxshi his qilmaslik."],
  ["Idioms", "cost an arm and a leg", "cost an arm and a leg — juda qimmat turmoq."],
  ["Idioms", "the ball is in your court", "the ball is in your court — endi navbat sizda, qaror sizga bog'liq."],
  ["Idioms", "on the same page", "on the same page — bir xil fikrda, bir-birini to'g'ri tushungan."],
  ["Idioms", "call it a day", "call it a day — bugungi ishni tugatmoq."],
  ["Idioms", "a blessing in disguise", "a blessing in disguise — avvaliga yomon ko'ringan, lekin foydali chiqqan narsa."],
  ["Idioms", "get cold feet", "get cold feet — oxirgi daqiqada qo'rqib, ikkilanib qolmoq."],
  ["Idioms", "spill the beans", "spill the beans — sirni oshkor qilib qo'ymoq."],
  ["Idioms", "keep an eye on", "keep an eye on — ko'z-quloq bo'lib turmoq, kuzatib turmoq."],
  ["Idioms", "not my cup of tea", "not my cup of tea — menga unchalik yoqmaydi, didimga to'g'ri kelmaydi."],
  ["Idioms", "better late than never", "better late than never — hech qachondan ko'ra kech bo'lsa ham yaxshi."],
  ["Prepositions", "in, on, at: vaqt", "at 5 o'clock, at night; on Monday, on 5 May; in May, in 2025, in the morning."],
  ["Prepositions", "in, on, at: joy", "at — nuqta (at the bus stop), in — ichida (in the room), on — sirtida (on the wall)."],
  ["Prepositions", "depend on", "depend on, rely on — of yoki from emas: It depends on the weather."],
  ["Prepositions", "interested in, good at", "sifat + predlog: interested in, good at, afraid of, proud of."],
  ["Prepositions", "arrive in / arrive at", "arrive in — shahar, mamlakat; arrive at — bino, stansiya; arrive to deyilmaydi."],
  ["Prepositions", "by va until", "by — o'sha vaqtgacha, eng kechi (by Friday); until — o'sha vaqtgacha davom etib (wait until Friday)."],
  ["Prepositions", "for va during", "for — qancha vaqt (for two hours); during — qaysi davr ichida (during the lesson)."],
  ["Prepositions", "listen to, wait for", "fe'l + predlog: listen to music, wait for the bus, look for my keys."],
  ["Prepositions", "on time va in time", "on time — belgilangan vaqtda aynan; in time — kech qolmay, ulgurib."],
  ["Prepositions", "married to, angry with", "married to (with emas); angry with someone, angry about something."],
  ["Prepositions", "by car, on foot", "by bus, by car, by train, on foot; lekin in my car — aniq mashina haqida."],
  ["Say it in English", "'Yoqimli ishtaha!'", "Enjoy your meal! — so'zma-so'z tarjima qilinmaydi; Bon appétit ham ishlatiladi."],
  ["Say it in English", "'Charchamang'", "inglizchada aynan ekvivalenti yo'q: Thanks for your hard work / Good job today."],
  ["Say it in English", "'Ko'rishguncha'", "See you later / See you soon / Take care — vaziyatga qarab."],
  ["Say it in English", "'Omad!'", "Good luck! / Fingers crossed! / Break a leg! (sahna oldidan)."],
  ["Say it in English", "'Mazza qildim'", "I had a great time / I really enjoyed it — 'I got pleasure' deyilmaydi."],
  ["Say it in English", "'Qo'lingiz dard ko'rmasin'", "Thanks, that was delicious! / You're a great cook! — maqtov bilan rahmat."],
  ["Say it in English", "'Ishlar qalay?'", "How's it going? / How are things? — javob: Not bad, pretty good."],
  ["Say it in English", "'Tinchlikmi?'", "Is everything okay? / Is something wrong? — xavotir bilan so'rash."],
  ["Say it in English", "'Yaxshi dam oling'", "Have a nice weekend! / Enjoy your holiday! / Have a good rest!"],
  ["Say it in English", "'Kechirasiz, eshitmay qoldim'", "Sorry, I didn't catch that. / Could you repeat that, please?"],
  ["Say it in English", "'Shoshilmang'", "Take your time. / There's no rush."],
  ["Say it in English", "'Mayli, kelishdik'", "Deal! / Sounds good. / It's a deal. — kelishuvni tasdiqlash."],
  ["Say it in English", "'Bo'ldi, yetadi'", "That's enough. / That'll do. — ohangiga qarab muloyim yoki qat'iy."],
  ["Exam tips", "IELTS Writing Task 2: kirish", "savolni o'z so'zlaring bilan qayta ifodala (paraphrase) va o'z pozitsiyangni aniq ayt."],
  ["Exam tips", "Speaking: javobni kengaytirish", "javob + sabab + misol; faqat 'Yes' yoki 'No' bilan to'xtab qolma."],
  ["Exam tips", "Reading: skimming va scanning", "skimming — umumiy mazmun uchun tez ko'z yugurtirish; scanning — aniq ma'lumot (raqam, ism) qidirish."],
  ["Exam tips", "Listening: sinonimlarga quloq sol", "savoldagi so'z audioda sinonim bilan kelishi mumkin: expensive -> costly, children -> kids."],
  ["Exam tips", "Multilevel: norasmiy xat", "Hi Tom, / Thanks for your letter. / Best wishes — do'stga yozilgan xat uslubi."],
  ["Exam tips", "Writing: so'z soni", "IELTS Task 1 kamida 150, Task 2 kamida 250 so'z; kam bo'lsa ball tushadi."],
  ["Exam tips", "Speaking: 'I don't know' o'rniga", "I've never thought about it, but I guess ... — javobsiz qolmaslik iborasi."],
  ["Exam tips", "Reading: True / False / Not Given", "False — matn aksini aytadi; Not Given — matnda bu haqda ma'lumot yo'q."],
  ["Word building", "-ful va -less", "-ful — bor (careful, useful), -less — yo'q (careless, useless)."],
  ["Word building", "un-, in-, im-, dis-", "inkor old qo'shimchalari: unhappy, incorrect, impossible, dislike."],
  ["Word building", "-tion bilan otlar", "fe'ldan ot: decide -> decision, inform -> information, educate -> education."],
  ["Word building", "-er va -ee", "employer — ish beruvchi, employee — xodim; trainer va trainee."],
  ["Word building", "-able / -ible", "'qilsa bo'ladigan': readable, washable, flexible."],
  ["Word building", "re- old qo'shimchasi", "qayta qilish: redo, rewrite, rebuild."],
  ["Word building", "-ness va -ity", "sifatdan ot: kind -> kindness, able -> ability, popular -> popularity."],
  ["Word building", "over- va under-", "over- — haddan ortiq (overcook, overwork), under- — yetarlicha emas (underestimate)."],
  ["Speaking", "Voqeani hikoya qilish", "First, ... Then, ... After that, ... In the end, ... — voqealarni tartib bilan."],
  ["Speaking", "Taqqoslab gapirish", "On the one hand ..., on the other hand ...; whereas — ikki tomonni solishtirish."],
  ["Speaking", "Qo'shilish", "Exactly! / I couldn't agree more. / That's a good point."],
  ["Speaking", "Taxmin qilish", "It might be ... / I suppose ... / Probably ... — aniq bilmaganda."],
  ["Speaking", "Afzal ko'rish", "I'd rather + fe'l than + fe'l; I prefer + ot/-ing to + ot/-ing."],
  ["Speaking", "Fikrni aniqlashtirish", "What I mean is ... / In other words ... — tushunilmay qolganda."],
  ["Listening", "So'zlarning qo'shilib aytilishi", "linking: an apple -> a-napple, turn it off -> tur-ni-toff."],
  ["Listening", "Zaif shakllar: to, of, and", "tez nutqda to -> tə, and -> ən, of -> əv bo'lib, deyarli eshitilmaydi."],
  ["Listening", "can va can't", "can — urg'usiz, qisqa (kən); can't — urg'uli, aniq aytiladi."],
  ["Listening", "Ohang: savol turlari", "ha/yo'q savolida ohang oxirida ko'tariladi; wh-savolda odatda pasayadi."],
  ["Listening", "Sanalar va yillar", "the fifth of May / May the fifth; 2025 — twenty twenty-five."],
  ["Writing", "Rasmiy xatni tugatish", "I look forward to hearing from you. / Yours sincerely (ism ma'lum) / Yours faithfully (ism noma'lum)."],
  ["Writing", "Paragraf tuzilishi", "mavzu gapi + izoh + misol + xulosa gap."],
  ["Writing", "Fikr bildirish iboralari", "In my opinion / I believe / From my point of view — I think dan boshqa variantlar."],
  ["Writing", "Xulosa iboralari", "To sum up / In conclusion / Overall — xulosa qismini boshlash."],
  ["Writing", "Takrordan qochish", "sinonim va olmosh bilan: the city -> it, the government -> the authorities."],
  ["Writing", "Misol keltirish", "for example, for instance + gap; such as + ot (such as tea and coffee)."],
  ["Writing", "although va despite", "although + gap (although it was late); despite + ot yoki -ing (despite the rain)."],
  ["Pronunciation", "w va v", "w — lablar yumaloq (west, wine); v — pastki lab tishga tegadi (vest, vine)."],
  ["Pronunciation", "ng tovushi", "sing, long, morning — oxiridagi g alohida aytilmaydi."],
  ["Pronunciation", "Urg'u ma'noni o'zgartiradi", "REcord (ot) va reCORD (fe'l); PREsent (ot) va preSENT (fe'l)."],
  ["Pronunciation", "-ed oxiri", "worked [t], played [d], wanted [id] — oldingi tovushga qarab."],
  ["Pronunciation", "ship va sheep", "qisqa i va cho'ziq i: — ship/sheep, live/leave: ma'no o'zgaradi."],
  ["Pronunciation", "Aytilmaydigan harflar", "knife, write, listen, island — k, w, t, s aytilmaydi."],
  ["Pronunciation", "h aytilmaydigan so'zlar", "hour, honest, honour — h aytilmaydi, shuning uchun an hour."],
];
// Eski kanal 2026-12-01 dan TOPICS[(kun*4+slot) % 41] bilan ketgan: o'shalarni tarixga yozish uchun.
export const LEGACY_COUNT = 41;
export const LEGACY_START = "2026-12-01";

/* ───────── Mavzu tanlash: takrorsiz va turkumlar navbat bilan ─────────
   Holat wd_tg_kv 'channel-topics' da saqlanadi:
   used — mavzu kaliti -> oxirgi chiqqan kun; cat — keyingi turkum; extra — AI taklif qilgan yangi mavzular.
   Bir mavzu NO_REPEAT_DAYS ichida qaytmaydi. Turkum mavzulari tugasa — AI yangi mavzu yozadi (index.ts). */
export type Topic = [string, string, string];
export type TopicState = { v: 1; cat: number; used: Record<string, string>; extra: Topic[] };
export const NO_REPEAT_DAYS = 365;
// Ketma-ket postlar har xil turkumdan bo'lsin: bir kunning 4 ta darsi 4 xil turkum.
export const CATEGORIES: [string, string][] = [
  ["Grammar", "grammatika qoidasi yoki ikki zamon/qurilma farqi"],
  ["Everyday English", "kundalik vaziyat (do'kon, yo'l, ish, mehmon, telefon) uchun tayyor iboralar"],
  ["Idioms", "ona tili egalari tez-tez ishlatadigan idioma yoki maqol"],
  ["Common mix-up", "o'zbeklar adashtiradigan ikki so'z yoki o'zbekchaga o'xshab ketadigan 'soxta do'st' so'z"],
  ["Phrasal verbs", "kundalik nutqda ko'p ishlatiladigan bitta phrasal verb"],
  ["Say it in English", "tarjimasi qiyin o'zbekcha ibora va uning tabiiy inglizcha muqobili"],
  ["Word partners", "so'z birikmasi (collocation): qaysi fe'l/sifat qaysi ot bilan keladi"],
  ["Pronunciation", "o'zbeklar qiynaladigan talaffuz yoki urg'u"],
  ["Prepositions", "predlog qo'llash qoidasi yoki fe'l/sifat + predlog birikmasi"],
  ["Speaking", "og'zaki nutq uchun foydali iboralar va usul"],
  ["Word building", "so'z yasash: old va oxirgi qo'shimchalar"],
  ["Listening", "tez nutqni eshitib tushunish siri"],
  ["Writing", "yozma ish uchun ibora yoki tuzilma"],
  ["Exam tips", "IELTS yoki Multilevel imtihoni uchun amaliy maslahat"],
];
const dayNum = (day: string) => Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
export function topicId(t: Topic) { return (t[0] + "|" + t[1]).toLowerCase().replace(/\s+/g, " ").trim(); }
export function mix(s: string): number {
  let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return h >>> 0;
}
export function allTopics(st: TopicState): Topic[] { return [...TOPICS, ...st.extra]; }
/* Saqlangan holatni o'qish. Birinchi marta: eski tartib bilan chiqqan darslarni tarixga yozamiz, toki ular darhol qaytmasin. */
export function topicState(raw: any, today: string): TopicState {
  if (raw && raw.v === 1 && raw.used && typeof raw.used === "object") {
    return { v: 1, cat: Number(raw.cat) || 0, used: { ...raw.used }, extra: Array.isArray(raw.extra) ? raw.extra.filter((t: any) => Array.isArray(t) && t.length === 3) : [] };
  }
  const st: TopicState = { v: 1, cat: 0, used: {}, extra: [] };
  for (let d = dayNum(LEGACY_START); d <= dayNum(today); d++) {
    const day = new Date(d * 86400000).toISOString().slice(0, 10);
    for (let slot = 0; slot < 4; slot++) st.used[topicId(TOPICS[(d * 4 + slot) % LEGACY_COUNT])] = day;
  }
  return st;
}
function fresh(st: TopicState, t: Topic, day: string) {
  const last = st.used[topicId(t)];
  return !last || dayNum(day) - dayNum(last) >= NO_REPEAT_DAYS;
}
/* Navbatdagi turkumdan ishlatilmagan mavzu. Turkumda bo'sh mavzu qolmasa — {exhausted} (AI yangisini yozadi);
   skip — AI yoza olmagan turkumlar, ular o'tkazib yuboriladi. */
export function pickTopic(st: TopicState, day: string, slot: number, skip: Set<string> = new Set()):
  { topic: Topic; cat: number } | { exhausted: string; cat: number } | null {
  const pool = allTopics(st);
  for (let k = 0; k < CATEGORIES.length; k++) {
    const cat = (st.cat + k) % CATEGORIES.length, kind = CATEGORIES[cat][0];
    if (skip.has(kind)) continue;
    const free = pool.filter((t) => t[0] === kind && fresh(st, t, day));
    if (!free.length) return { exhausted: kind, cat };
    return { topic: free[mix(day + "|" + slot + "|" + kind) % free.length], cat };
  }
  return null;
}
export function markUsed(st: TopicState, pick: { topic: Topic; cat: number }, day: string): TopicState {
  const used: Record<string, string> = {};
  for (const [k, d] of Object.entries(st.used)) if (dayNum(day) - dayNum(d) < NO_REPEAT_DAYS + 30) used[k] = d;
  used[topicId(pick.topic)] = day;
  return { v: 1, cat: (pick.cat + 1) % CATEGORIES.length, used, extra: st.extra.slice(-600) };
}
// Misollar uchun vaziyatlar: har dars boshqa sahnada.
export const CONTEXTS = [
  "at a train station", "in a university library", "during a job interview", "in a café", "at a family dinner", "on a trip abroad",
  "at a market", "in an online meeting", "at the doctor's", "at a football match", "in a taxi", "at a wedding", "in a hotel lobby",
  "at the airport", "on a first day at work", "at a birthday party", "in a clothes shop", "at a bank", "in a group chat", "at the gym",
  "on a phone call with a friend", "in a classroom", "at a concert", "while cooking at home", "on a rainy morning", "at a museum",
  "in a hospital waiting room", "on a long bus ride", "at a neighbour's house", "while planning a holiday",
];
export function contextFor(day: string, slot: number) { return CONTEXTS[mix("ctx|" + day + "|" + slot) % CONTEXTS.length]; }

/* AI bilan yangi mavzu: turkumdagi hamma mavzu ishlatilgan bo'lsa */
export function topicPrompt(kind: string, about: string, known: string[]) {
  return {
    system: STYLE + `
Vazifa: Telegram kanal uchun YANGI mini-dars mavzusini tanla. Turkum: "${kind}" (${about}).
Mavzu A2-B2 darajadagi o'zbek o'quvchi uchun foydali, qiziqarli va aniq bo'lsin; quyidagi ro'yxatdagi mavzularga o'xshamasin, ularni takrorlamasin.
JSON: {"topic":"qisqa mavzu nomi (≤45 belgi)","point":"o'qituvchi uchun asosiy nuqta: qoida yoki ma'no va 1-2 qisqa inglizcha misol (≤260 belgi)"}`,
    user: JSON.stringify({ category: kind, already_used: known.slice(-150) }),
  };
}
const words = (t: string) => new Set(t.toLowerCase().replace(/[^a-z0-9'ʻ’ ]/gi, " ").split(/\s+/).filter((w) => w.length > 1 && !["va", "yoki", "vs", "and", "or", "the", "bilan"].includes(w)));
export function sameTopic(a: string, b: string) {
  const x = words(a), y = words(b); if (!x.size || !y.size) return a.trim().toLowerCase() === b.trim().toLowerCase();
  if (Math.min(x.size, y.size) < 2) return [...x].sort().join(" ") === [...y].sort().join(" ");
  let common = 0; for (const w of x) if (y.has(w)) common++;
  return common >= 2 && common / Math.min(x.size, y.size) >= 0.6;
}
export function checkTopic(v: any, kind: string, pool: Topic[]): Topic | null {
  const topic = s(v?.topic, 50), point = s(v?.point, 300);
  if (!topic || !point || cyr.test(topic + point)) return null;
  if (pool.some((t) => sameTopic(t[1], topic))) return null;
  return [kind, topic, point];
}

/* ───────── Promptlar ───────── */
const STYLE = `Sen "Drop AI" — WordDrop ilovasining ingliz tili o'qituvchisisan. O'zbek tilida so'zlashuvchi o'quvchilar uchun Telegram kanalga yozasan.
O'zbekcha matn: adabiy, lekin jonli o'zbek tili, lotin yozuvi (o', g' — oddiy apostrof). Odamlar haqiqatda shunday gapiradi deb yoz:
- So'zma-so'z tarjima (kalka) qilma. Tarjima ma'noni tabiiy o'zbekcha ifoda bilan bersin ("know-it-all" — "hamma narsani biladigandek o'zini tutadigan odam", "hammasini biluvchi" EMAS).
- Ruscha so'z va qurilmalarni ishlatma. Kirill harfi bo'lmasin.
- Har bir gap to'liq va tinish belgisi bilan tugasin.
- Quruq ensiklopediya emas: do'stona, aniq, qisqa. Klishe yo'q ("ajoyib", "hayratlanarli", "keling, birga o'rganamiz" kabi).
- To'qima etimologiya yoki tovushga asoslangan "eslab qolish usuli" O'YLAB TOPMA.
Inglizcha misollar: hayotiy, tabiiy, ona tili egasi aytadigan jumlalar; har biri 6-16 so'z; grammatik jihatdan benuqson.
Hech qanday markup yozma (HTML, markdown, ** yo'q). Faqat JSON qaytar.`;

export function lessonPrompt(kind: string, topic: string, point: string, context: string) {
  return {
    system: STYLE + `
Vazifa: bitta mini-dars posti. JSON:
{"title":"mavzu nomi o'zbekcha yoki inglizcha (≤40 belgi)",
 "hook":"1 gap: o'quvchi qayerda qoqiladi yoki nega bu muhim (≤160 belgi)",
 "rule":"2-3 gap: qoida yoki farq sodda tilda (≤360 belgi)",
 "examples":[{"en":"...","uz":"..."}, 3 ta, biri '${context}' vaziyatida],
 "mistake":{"wrong":"o'zbeklar ko'p qiladigan xato jumla","right":"to'g'risi","why":"1 gap izoh"},
 "practice":{"question":"inglizcha bo'sh joyli jumla yoki savol (≤200 belgi)","options":["3 yoki 4 variant (≤60 belgi)"],"correct":0,"explanation":"o'zbekcha 1 gap (≤180 belgi)"},
 "tip":"1 gap: qo'llash bo'yicha amaliy maslahat (≤160 belgi)"}`,
    user: JSON.stringify({ kind, topic, teaching_point: point }),
  };
}

export function wordPrompt(w: { en: string; uz: string; pos?: string | null; ex?: string | null; level?: string | null }) {
  return {
    system: STYLE + `
Vazifa: "Kun so'zi" posti. Berilgan tarjima noaniq bo'lsa, tabiiyroq o'zbekcha ma'no ber. JSON:
{"meaning":"aniq va tabiiy o'zbekcha ma'no (≤80 belgi)",
 "hook":"1-2 gap: bu so'z qachon va qanday ohangda ishlatiladi (≤220 belgi)",
 "examples":[{"en":"...","uz":"..."}, 3 ta, har xil vaziyatda],
 "collocations":["so'z bilan tez-tez keladigan 2-4 ta inglizcha birikma (≤30 belgi)"],
 "mistake":{"wrong":"xato qo'llash","right":"to'g'risi","why":"1 gap"} yoki null,
 "practice":{"question":"inglizcha bo'sh joyli jumla, javobi shu so'z (≤200 belgi)","options":["3-4 variant, biri shu so'z"],"correct":0,"explanation":"o'zbekcha 1 gap"}}`,
    user: JSON.stringify({ word: w.en, part_of_speech: w.pos ?? "", given_translation: w.uz, example: w.ex ?? "", level: w.level ?? "" }),
  };
}

// Ikkinchi o'tish: muharrir xatolarni tuzatadi (tarjima, grammatika, mantiq).
export function reviewPrompt(draft: unknown) {
  return {
    system: STYLE + `
Sen endi muharrirsan. Quyidagi JSON dagi har bir maydonni tekshir:
- inglizcha jumlalar grammatik va tabiiymi; o'zbekcha tarjimalar ma'noni to'g'ri va tabiiy berayaptimi;
- practice.correct to'g'ri variantni ko'rsatyaptimi, faqat bitta to'g'ri javob bormi;
- gaplar to'liq va tinish belgisi bilan tugaganmi; kirill harfi yo'qmi.
Xatolarni tuzat, tuzilmani o'zgartirma, faqat tuzatilgan JSON ni qaytar.`,
    user: JSON.stringify(draft),
  };
}

/* ───────── Tekshirish ───────── */
const s = (v: unknown, max: number) => {
  const t = String(v ?? "").replace(/<[^>]*>/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return t.length > 2 && t.length <= max ? t : "";
};
const ends = (t: string) => /[.!?…"”»)]$/.test(t);
const cyr = /[Ѐ-ӿ]/;

export type Example = { en: string; uz: string };
export type Practice = { question: string; options: string[]; correct: number; explanation: string };
export type Lesson = { title: string; hook: string; rule: string; examples: Example[]; mistake: { wrong: string; right: string; why: string } | null; practice: Practice | null; tip: string };
export type WordNote = { meaning: string; hook: string; examples: Example[]; collocations: string[]; mistake: Lesson["mistake"]; practice: Practice | null };

function examples(v: unknown, min: number): Example[] | null {
  const out = (Array.isArray(v) ? v : []).map((x: any) => ({ en: s(x?.en, 200), uz: s(x?.uz, 240) }))
    .filter((x) => x.en && x.uz && ends(x.en) && ends(x.uz) && !cyr.test(x.uz)).slice(0, 3);
  return out.length >= min ? out : null;
}
function practice(v: any): Practice | null {
  const options = (Array.isArray(v?.options) ? v.options : []).map((o: unknown) => s(o, 90)).filter(Boolean).slice(0, 4);
  const correct = Number(v?.correct);
  const question = s(v?.question, 280), explanation = s(v?.explanation, 190);
  if (!question || options.length < 3 || new Set(options.map((o: string) => o.toLowerCase())).size !== options.length) return null;
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length || cyr.test(explanation)) return null;
  return { question, options, correct, explanation };
}
function mistake(v: any): Lesson["mistake"] {
  const wrong = s(v?.wrong, 160), right = s(v?.right, 160), why = s(v?.why, 200);
  return wrong && right && why && wrong.toLowerCase() !== right.toLowerCase() && !cyr.test(why) ? { wrong, right, why } : null;
}

export function checkLesson(v: any): Lesson | null {
  const l: Lesson = { title: s(v?.title, 60), hook: s(v?.hook, 200), rule: s(v?.rule, 420), examples: examples(v?.examples, 2) ?? [],
    mistake: mistake(v?.mistake), practice: practice(v?.practice), tip: s(v?.tip, 200) };
  if (l.tip && (!ends(l.tip) || cyr.test(l.tip))) l.tip = "";
  if (!l.title || !l.hook || !l.rule || l.examples.length < 2 || [l.hook, l.rule].some((t) => !ends(t) || cyr.test(t))) return null;
  return l;
}
export function checkWord(v: any, word: string): WordNote | null {
  const n: WordNote = { meaning: s(v?.meaning, 100), hook: s(v?.hook, 260), examples: examples(v?.examples, 2) ?? [],
    collocations: (Array.isArray(v?.collocations) ? v.collocations : []).map((c: unknown) => s(c, 40)).filter(Boolean).slice(0, 4),
    mistake: mistake(v?.mistake), practice: practice(v?.practice) };
  if (!n.meaning || !n.hook || !ends(n.hook) || cyr.test(n.hook + n.meaning) || n.examples.length < 2) return null;
  const stem = word.toLowerCase().split(/[\s-]/)[0].slice(0, 4);
  if (!n.examples.some((e) => e.en.toLowerCase().includes(stem))) return null;
  return n;
}

/* ───────── Render ───────── */
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const APP = "worddrop.uz";

// Rich message (Bot API rich_message.html) — bot chatda ishlatadigan teglargina.
export function lessonRich(kind: string, l: Lesson) {
  const h: string[] = [];
  h.push(`<h2>${esc(kind)} · ${esc(l.title)}</h2>`);
  h.push(`<p>${esc(l.hook)}</p>`);
  h.push(`<p>${esc(l.rule)}</p>`);
  h.push(`<h3>Misollar</h3>`);
  for (const e of l.examples) h.push(`<p>▸ <b>${esc(e.en)}</b></p><p><i>${esc(e.uz)}</i></p>`);
  if (l.mistake) h.push(`<h3>Ko'p uchraydigan xato</h3><p>❌ ${esc(l.mistake.wrong)}</p><p>✅ <b>${esc(l.mistake.right)}</b></p><p>${esc(l.mistake.why)}</p>`);
  if (l.tip) h.push(`<p>💡 ${esc(l.tip)}</p>`);
  if (l.practice) h.push(`<p>👇 Pastdagi savolga javob bering.</p>`);
  h.push(`<p>📱 Ko'proq mashq: ${APP}</p>`);
  return h.join("");
}
export function lessonPlain(kind: string, l: Lesson) {
  const p: string[] = [];
  p.push(`<b>${esc(kind)} · ${esc(l.title)}</b>`);
  p.push(esc(l.hook));
  p.push(esc(l.rule));
  p.push("<b>Misollar</b>\n" + l.examples.map((e) => `▸ ${esc(e.en)}\n   <i>${esc(e.uz)}</i>`).join("\n"));
  if (l.mistake) p.push(`<b>Ko'p uchraydigan xato</b>\n❌ ${esc(l.mistake.wrong)}\n✅ <b>${esc(l.mistake.right)}</b>\n${esc(l.mistake.why)}`);
  if (l.tip) p.push(`💡 ${esc(l.tip)}`);
  p.push(`📱 Ko'proq mashq: <a href="https://www.${APP}/app.html">WordDrop</a>`);
  return p.join("\n\n");
}

type WordHead = { en: string; ipa?: string | null; level?: string | null };
export function wordRich(w: WordHead, n: WordNote, chat = false) {
  const h: string[] = [];
  h.push(`<h2>☀️ Kun so'zi</h2>`);
  h.push(`<p><b>${esc(w.en)}</b>${w.ipa ? ` <i>${esc(w.ipa)}</i>` : ""} — ${esc(n.meaning)}${w.level ? ` · ${esc(w.level)}` : ""}</p>`);
  h.push(`<p>${esc(n.hook)}</p>`);
  h.push(`<h3>Misollar</h3>`);
  for (const e of n.examples) h.push(`<p>▸ <b>${esc(e.en)}</b></p><p><i>${esc(e.uz)}</i></p>`);
  if (n.collocations.length) h.push(`<h3>Ko'pincha shunday keladi</h3><p>${n.collocations.map(esc).join(" · ")}</p>`);
  if (n.mistake) h.push(`<h3>Ehtiyot bo'ling</h3><p>❌ ${esc(n.mistake.wrong)}</p><p>✅ <b>${esc(n.mistake.right)}</b></p><p>${esc(n.mistake.why)}</p>`);
  if (chat) {
    // Shaxsiy chatda viktorina o'rniga javobi yashirin mashq.
    if (n.practice) h.push(`<details><summary>Mashq: ${esc(n.practice.question)}</summary><p>✅ <b>${esc(n.practice.options[n.practice.correct])}</b></p><p>${esc(n.practice.explanation)}</p></details>`);
    return h.join("");
  }
  if (n.practice) h.push(`<p>👇 Pastdagi savolga javob bering.</p>`);
  h.push(`<p>📱 So'zni lug'atingizga qo'shing: ${APP}</p>`);
  return h.join("");
}
export function wordPlain(w: WordHead, n: WordNote) {
  const p: string[] = [];
  p.push(`☀️ <b>Kun so'zi</b>`);
  p.push(`<b>${esc(w.en)}</b>${w.ipa ? ` <i>${esc(w.ipa)}</i>` : ""} — ${esc(n.meaning)}${w.level ? ` · ${esc(w.level)}` : ""}\n${esc(n.hook)}`);
  p.push("<b>Misollar</b>\n" + n.examples.map((e) => `▸ ${esc(e.en)}\n   <i>${esc(e.uz)}</i>`).join("\n"));
  if (n.collocations.length) p.push(`<b>Ko'pincha shunday keladi:</b> ${n.collocations.map(esc).join(" · ")}`);
  if (n.mistake) p.push(`<b>Ehtiyot bo'ling</b>\n❌ ${esc(n.mistake.wrong)}\n✅ <b>${esc(n.mistake.right)}</b>\n${esc(n.mistake.why)}`);
  p.push(`📱 <a href="https://www.${APP}/app.html">WordDrop'da o'rganing</a>`);
  return p.join("\n\n");
}
