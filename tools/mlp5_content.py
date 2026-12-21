#!/usr/bin/env python3
"""Multilevel Listening Part 5 — 3 ta extract, har birida 2 ta savol (A/B/C), ikki marta eshitiladi.
Har savol: to'g'ri javob, dalil iborasi (matnda aynan), nega to'g'ri, har noto'g'ri variant nega noto'g'ri (tuzoq turi bilan).
Natija: fronted/ml-p5/tests.v1.json (audio: tools/mlp5_audio.py)
Gapiruvchilar: M (erkak), W (ayol), S (monolog).  Tuzoq turlari: men (aytilgan, lekin javob emas), opp (teskarisi),
part (qisman to'g'ri), who (boshqa odamniki), past (avval shunday edi, endi emas), gen (umumiy, savolga emas).
"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'fronted', 'ml-p5')

TRAP = {'men': "So'z eshitildi, lekin javob emas", 'opp': "Teskarisi aytildi", 'part': "Qisman to'g'ri",
        'who': "Boshqa odamning fikri", 'past': "Avval shunday edi, endi emas", 'gen': "Juda umumiy / savolga javob emas"}
QT = {'att': "Munosabat / fikr", 'agr': "Kelishish", 'pur': "Maqsad", 'gist': "Asosiy g'oya", 'det': "Tafsilot (parafraza)", 'feel': "His-tuyg'u"}

def Q(qt, q, o, a, key, why, w):  # w: {variant_index: (trap, izoh)}
    return dict(qt=qt, q=q, o=o, a=a, key=key, why=why, w={str(k): v for k, v in w.items()})

T = [
dict(id='t1', title='Test 1', ex=[
 dict(intro="You will hear two friends talking about a cooking class.", v=('af_bella', 'am_michael'), lines=[
  ('W', "So, how was the cooking class? You were so excited about it."),
  ('M', "Well, the chef was brilliant, really. He explained everything clearly, and the food we made was delicious."),
  ('W', "But?"),
  ('M', "But there were twenty of us in one small kitchen. I spent half the time waiting for a free cooker, so I barely cooked anything myself."),
  ('W', "That's a shame. Will you go back?"),
  ('M', "Maybe, if they make the groups smaller. Actually, I've already emailed them about it."),
  ('W', "Good for you. You know, I've been thinking of joining one myself, but evening classes are hard with my job."),
  ('M', "They do weekend ones too. I'll send you the link.")],
  qs=[Q('att', "What did the man dislike about the class?", ["the quality of the teaching", "the number of people", "the dishes they prepared"], 1,
        "there were twenty of us in one small kitchen",
        "«Bitta kichik oshxonada yigirma kishi edik» — muammo odam ko'pligi (the number of people).",
        {0: ('opp', "Aksincha: «the chef was brilliant» — o'qitish yaxshi bo'lgan."), 2: ('opp', "«the food we made was delicious» — taomlar unga yoqqan.")}),
      Q('pur', "Why has the man contacted the organisers?", ["to ask for a refund", "to suggest a change", "to book a weekend class"], 1,
        "if they make the groups smaller. Actually, I've already emailed them about it",
        "U guruhlarni kichikroq qilishni istaydi va shu haqda yozgan — ya'ni o'zgarish taklif qilgan.",
        {0: ('gen', "Pul qaytarish haqida umuman gap yo'q."), 2: ('who', "Dam olish kunidagi darslar — ayol uchun aytilgan, u shunchaki havola yuboradi.")})]),
 dict(intro="You will hear a woman talking about her first job.", v=('bf_emma',), lines=[
  ('S', "My first job was in a bookshop when I was seventeen. I imagined I'd spend my days talking to customers about novels, but in reality I mostly unpacked boxes and cleaned shelves. At the time I found it pretty boring, to be honest. Looking back, though, it taught me something I still use every day: how to organise things properly. The manager had a system for everything, and she was strict about it. I used to think she was just being difficult, but now, as a manager myself, I do exactly the same thing. My team probably thinks I'm difficult too!")],
  qs=[Q('det', "What did the woman mostly do in her first job?", ["recommend books to customers", "deal with stock and cleaning", "manage the shop's system"], 1,
        "in reality I mostly unpacked boxes and cleaned shelves",
        "«Asosan qutilarni ochib, javonlarni tozalardim» — tovar va tozalash (stock and cleaning).",
        {0: ('past', "Bu uning kutgani edi («I imagined …»), haqiqat emas."), 2: ('who', "Tizim menejerniki bo'lgan, u emas.")}),
      Q('att', "How does she feel about her old manager now?", ["She understands her approach.", "She still finds her difficult.", "She wishes she had been stricter."], 0,
        "now, as a manager myself, I do exactly the same thing",
        "Endi o'zi ham xuddi shunday qiladi — demak, menejerning yondashuvini tushunadi.",
        {1: ('past', "«I used to think she was … difficult» — bu avvalgi fikri, hozir emas."), 2: ('gen', "U «qattiqroq bo'lishini xohlardim» demaydi; menejer allaqachon qattiq bo'lgan.")})]),
 dict(intro="You will hear two colleagues discussing a new office.", v=('af_heart', 'bm_george'), lines=[
  ('M', "Have you seen the plans for the new office? Everyone's going to sit in one big open space."),
  ('W', "I have. I know people say it improves communication, and maybe it does, but I'm worried about the noise. I need quiet to write reports."),
  ('M', "Apparently there'll be small rooms you can book for focused work."),
  ('W', "Book? So every time I need to concentrate, I have to reserve a room in advance? That doesn't sound very practical."),
  ('M', "Fair point. Though I must say, I'm looking forward to the café on the ground floor."),
  ('W', "Oh, that part I agree with. Anything's better than the coffee machine we've got now.")],
  qs=[Q('att', "What is the woman's main concern about the new office?", ["It will be hard to communicate.", "It may be difficult to concentrate.", "It is too far from home."], 1,
        "I'm worried about the noise. I need quiet to write reports",
        "Shovqindan xavotirda, hisobot yozish uchun jimlik kerak — diqqatni jamlash qiyin bo'ladi.",
        {0: ('opp', "«it improves communication» — bu ochiq ofisning foydasi sifatida aytilgan."), 2: ('gen', "Masofa haqida gap yo'q.")}),
      Q('agr', "What do they both agree about?", ["The bookable rooms are a good idea.", "The café will be an improvement.", "The open space will help teamwork."], 1,
        "Oh, that part I agree with. Anything's better than the coffee machine",
        "Erkak kafeni kutayotganini aytadi, ayol «shu qismiga qo'shilaman» deydi.",
        {0: ('opp', "Ayol band qilinadigan xonalarni «not very practical» deydi."), 2: ('part', "Faqat «people say» — ayol bunga to'liq qo'shilmaydi («maybe it does, but …»).")})]),
]),
dict(id='t2', title='Test 2', ex=[
 dict(intro="You will hear a man talking about learning to drive.", v=('am_michael',), lines=[
  ('S', "I didn't learn to drive until I was thirty, mainly because I lived in the city centre and never really needed a car. Then we moved to a village, and suddenly the nearest shop was eight kilometres away. My first instructor was very patient, but I failed the test twice, both times because of parking. What finally helped was my neighbour, who let me practise in an empty car park every Sunday morning. By the third test, parking was actually the easiest part. I'd say to anyone learning late: don't be embarrassed, just practise more than you think you need.")],
  qs=[Q('pur', "Why did the man decide to learn to drive?", ["He changed where he lived.", "He got a new job.", "His instructor encouraged him."], 0,
        "Then we moved to a village, and suddenly the nearest shop was eight kilometres away",
        "Qishloqqa ko'chishgandan keyin do'kon 8 km uzoqda bo'lib qolgan — yashash joyi o'zgargan.",
        {1: ('gen', "Ish haqida hech narsa aytilmagan."), 2: ('men', "Instruktor eslangan, lekin o'rganishga sabab u emas.")}),
      Q('att', "What advice does he give?", ["Find a patient instructor.", "Start as young as possible.", "Do a lot of extra practice."], 2,
        "just practise more than you think you need",
        "«O'ylaganingizdan ko'proq mashq qiling» — ko'p qo'shimcha mashq.",
        {0: ('men', "Sabrli instruktor eslangan, lekin maslahat sifatida emas."), 1: ('opp', "U aksincha «kech o'rganayotgan bo'lsangiz uyalmang» deydi.")})]),
 dict(intro="You will hear two friends talking about a film they have just seen.", v=('bf_isabella', 'am_michael'), lines=[
  ('W', "Well, what did you think? I know you love the book."),
  ('M', "I do, and honestly, I was ready to hate it. They changed the ending, which usually annoys me."),
  ('W', "But?"),
  ('M', "But it worked. The new ending is actually more believable. What I didn't like was how long it was. Nearly three hours! Some scenes in the middle could easily have gone."),
  ('W', "Really? I thought those were the best part. The acting in the scene by the lake was amazing."),
  ('M', "The acting was great throughout, I'll give you that.")],
  qs=[Q('att', "What does the man think about the film's ending?", ["It was better than he expected.", "It spoiled the story.", "It was too similar to the book."], 0,
        "But it worked. The new ending is actually more believable",
        "U yoqtirmayman deb o'ylagan, lekin yangi yakun ishonarliroq chiqqan — kutganidan yaxshi.",
        {1: ('opp', "«it worked» — yakun ishlagan, buzmagan."), 2: ('opp', "Yakun o'zgartirilgan («They changed the ending»), o'xshash emas.")}),
      Q('agr', "What do the friends agree about?", ["the length of the film", "the quality of the acting", "the scenes in the middle"], 1,
        "The acting was great throughout, I'll give you that",
        "Ayol aktyorlikni maqtaydi, erkak «aktyorlik doim zo'r edi, bunga qo'shilaman» deydi.",
        {0: ('who', "Uzunlikdan faqat erkak norozi."), 2: ('opp', "O'rtadagi sahnalar bo'yicha fikrlari qarama-qarshi.")})]),
 dict(intro="You will hear a woman talking about volunteering at a library.", v=('af_heart',), lines=[
  ('S', "I started volunteering at our local library after I retired, mostly to get out of the house. I thought I'd be putting books back on shelves, but they asked me to run a reading club for children instead. I was nervous at first. I'd never worked with kids, and some of them could hardly read. But seeing a shy eight-year-old finish her first whole book was one of the best moments of my life. The only thing I'd change is the timing. The club meets straight after school, when the children are tired, so it can be hard to keep them focused.")],
  qs=[Q('feel', "How did the woman feel when she started the reading club?", ["excited", "anxious", "bored"], 1,
        "I was nervous at first",
        "«Avvaliga asabiy (hayajonda) edim» — anxious.",
        {0: ('gen', "Hayajon (excited) emas, xavotir bilan boshlagan."), 2: ('gen', "Zerikish haqida gap yo'q.")}),
      Q('det', "What would she like to change about the club?", ["the age of the children", "the books they read", "the time it takes place"], 2,
        "The only thing I'd change is the timing",
        "«O'zgartiradigan yagona narsa — vaqt»: maktabdan keyin bolalar charchagan bo'ladi.",
        {0: ('men', "Bolaning yoshi (8) faqat misolda tilga olingan."), 1: ('men', "Kitoblar tilga olingan, lekin ularni o'zgartirish haqida gap yo'q.")})]),
]),
dict(id='t3', title='Test 3', ex=[
 dict(intro="You will hear two students talking about a group project.", v=('af_bella', 'bm_george'), lines=[
  ('M', "How's your group project going?"),
  ('W', "Better now. At the start it was a disaster. Nobody wanted to make decisions, so we wasted the first week just talking."),
  ('M', "What changed?"),
  ('W', "Aziz suggested we each take responsibility for one section. Once everyone had their own part, things moved really quickly."),
  ('M', "Sounds sensible. Is the presentation ready?"),
  ('W', "Almost. My only worry is that the sections don't connect very well. It might look like five separate projects.")],
  qs=[Q('det', "What was the problem at the beginning of the project?", ["Group members disagreed strongly.", "Nobody took the lead.", "They didn't have enough time."], 1,
        "Nobody wanted to make decisions",
        "«Hech kim qaror qabul qilishni istamadi» — hech kim yetakchilik qilmagan.",
        {0: ('gen', "Kuchli kelishmovchilik aytilmagan — faqat gaplashib vaqt o'tkazishgan."), 2: ('part', "Bir hafta yo'qotishgan, lekin bu muammoning natijasi, sababi emas.")}),
      Q('att', "What is the woman worried about now?", ["The presentation may not feel unified.", "Aziz is doing too much work.", "They won't finish in time."], 0,
        "the sections don't connect very well. It might look like five separate projects",
        "Bo'limlar bir-biriga bog'lanmagan — taqdimot yaxlit ko'rinmasligi mumkin.",
        {1: ('men', "Aziz faqat g'oya bergani uchun eslangan."), 2: ('opp', "«Almost» ready — vaqt muammo emas.")})]),
 dict(intro="You will hear a man talking about a trip to the mountains.", v=('bm_george',), lines=[
  ('S', "Last spring I went hiking in the Chimgan mountains with two friends. We'd planned everything carefully, or so we thought. On the second day the weather changed completely, and we had to spend six hours in a tiny hut waiting for the snow to stop. My friends were frustrated, but strangely, that's my favourite memory of the trip. We played cards, told stories and laughed more than we had in years. Next time, though, I'll check the forecast more than once before we leave. We only looked at it a week before.")],
  qs=[Q('att', "What does the man say about the time in the hut?", ["It was the worst part of the trip.", "He enjoyed it more than he expected.", "His friends liked it more than he did."], 1,
        "strangely, that's my favourite memory of the trip",
        "«G'alati, lekin bu safarning eng sevimli xotiram» — kutilmaganda yoqqan.",
        {0: ('opp', "Aksincha, eng yaxshi xotira."), 2: ('opp', "Do'stlari «frustrated» bo'lgan — yoqmagan.")}),
      Q('det', "What will he do differently next time?", ["take more equipment", "go with a bigger group", "check the weather more carefully"], 2,
        "I'll check the forecast more than once before we leave",
        "«Ketishdan oldin ob-havo bashoratini bir necha marta tekshiraman».",
        {0: ('gen', "Jihozlar haqida gap yo'q."), 1: ('gen', "Guruh hajmi aytilmagan.")})]),
 dict(intro="You will hear two neighbours talking about a new park.", v=('bf_emma', 'am_michael'), lines=[
  ('W', "Have you been to the new park yet?"),
  ('M', "Yesterday. It looks lovely, and the playground's great for the kids. But I was surprised there's nowhere to park."),
  ('W', "I think that's deliberate. The council wants people to walk or cycle there."),
  ('M', "That's fine for us, we live five minutes away. But what about families from the other side of town?"),
  ('W', "True. There is a bus, but only every forty minutes."),
  ('M', "Exactly. I might write to the council about it. They should at least run the bus more often.")],
  qs=[Q('att', "What surprised the man about the park?", ["the size of the playground", "the lack of parking", "the number of visitors"], 1,
        "I was surprised there's nowhere to park",
        "«Mashina qo'yadigan joy yo'qligidan hayron qoldim».",
        {0: ('men', "Bolalar maydonchasi maqtalgan, lekin hayron qolgani bu emas."), 2: ('gen', "Tashrifchilar soni aytilmagan.")}),
      Q('pur', "Why might the man contact the council?", ["to ask for more frequent buses", "to complain about cyclists", "to request a car park"], 0,
        "They should at least run the bus more often",
        "U avtobus tez-tez qatnashini so'ramoqchi.",
        {1: ('men', "Velosipedchilar faqat kengash maqsadi sifatida tilga olingan."), 2: ('part', "Parkovka muammo edi, lekin uning talabi — avtobus («at least … bus»).")})]),
]),
dict(id='t4', title='Test 4', ex=[
 dict(intro="You will hear a woman talking about working from a café.", v=('af_heart',), lines=[
  ('S', "Since I became a freelance designer, I've worked from cafés almost every day. People assume it's for the coffee, but really it's because I need people around me. At home I feel isolated and end up checking my phone all the time. The background noise actually helps me focus, as long as there's no loud music. The downside is the cost. Buying lunch and drinks every day adds up, so recently I've started bringing my own sandwiches and only buying one coffee.")],
  qs=[Q('pur', "Why does the woman work in cafés?", ["She enjoys the coffee.", "She prefers being around other people.", "Her home is too noisy."], 1,
        "really it's because I need people around me",
        "«Aslida atrofimda odamlar bo'lishi kerak» — boshqalar orasida ishlashni afzal ko'radi.",
        {0: ('opp', "«People assume it's for the coffee» — odamlar shunday o'ylaydi, lekin sababi bu emas."), 2: ('opp', "Uyda u yolg'iz (isolated) — shovqin emas, aksincha jimlik muammo.")}),
      Q('det', "What has she changed recently?", ["She works fewer hours in cafés.", "She spends less money there.", "She chooses quieter cafés."], 1,
        "I've started bringing my own sandwiches and only buying one coffee",
        "O'z sendvichini olib keladi, bitta kofe oladi — kamroq pul sarflaydi.",
        {0: ('gen', "Ish soatlari haqida gap yo'q."), 2: ('men', "Baland musiqa eslangan, lekin kafe tanlovini o'zgartirgani aytilmagan.")})]),
 dict(intro="You will hear two friends discussing online shopping.", v=('bf_isabella', 'bm_george'), lines=[
  ('M', "I've stopped buying clothes online."),
  ('W', "Really? I thought you loved it."),
  ('M', "I did, but half the things didn't fit, and sending them back was such a hassle. Queuing at the post office every week!"),
  ('W', "I know what you mean. Although some shops collect returns from your door now."),
  ('M', "Maybe, but I'd still rather try things on first. For electronics or books, online is perfect, though."),
  ('W', "Same for me. You know exactly what you're getting.")],
  qs=[Q('pur', "Why did the man stop buying clothes online?", ["Returning items was inconvenient.", "The prices were too high.", "The quality was poor."], 0,
        "sending them back was such a hassle",
        "«Qaytarib yuborish juda mashaqqatli edi» — qaytarish noqulay.",
        {1: ('gen', "Narx haqida gap yo'q."), 2: ('part', "Kiyim to'g'ri kelmagan (didn't fit) — bu sifat emas, o'lcham muammosi.")}),
      Q('agr', "What do the friends agree about?", ["Online shopping is good for certain products.", "Home collection solves the problem.", "Shops should improve their sizes."], 0,
        "For electronics or books, online is perfect, though. / Same for me",
        "Elektronika va kitoblar uchun onlayn zo'r — ayol «menda ham shunday» deydi.",
        {1: ('who', "Uydan olib ketishni faqat ayol aytadi, erkak «Maybe, but …» deb qo'shilmaydi."), 2: ('gen', "O'lchamlarni yaxshilash haqida taklif yo'q.")})]),
 dict(intro="You will hear a man talking about a language exchange.", v=('am_michael',), lines=[
  ('S', "I joined a language exchange last year. I meet a Spanish student every Thursday: we speak English for half an hour and Spanish for half an hour. I expected it to be awkward, talking to a stranger, but we got on immediately. The biggest benefit isn't vocabulary, actually. It's that I've stopped being afraid of making mistakes, because she makes mistakes in English too, and we just laugh about it. If I had one complaint, it'd be that we sometimes chat in English for the whole hour, because it's easier.")],
  qs=[Q('att', "What does the man see as the main benefit of the exchange?", ["learning new words", "becoming more confident", "making a new friend"], 1,
        "I've stopped being afraid of making mistakes",
        "«Xato qilishdan qo'rqmay qo'ydim» — o'ziga ishonch oshgan.",
        {0: ('opp', "«The biggest benefit isn't vocabulary» — aniq inkor qilingan."), 2: ('part', "Ular yaxshi chiqishgan, lekin buni asosiy foyda demaydi.")}),
      Q('det', "What problem does he mention?", ["They use one language too much.", "His partner is often late.", "The sessions are too short."], 0,
        "we sometimes chat in English for the whole hour",
        "Ba'zan butun soat ingliz tilida gaplashishadi — bitta til haddan tashqari ko'p.",
        {1: ('gen', "Kechikish haqida gap yo'q."), 2: ('gen', "Vaqt qisqaligidan shikoyat qilmaydi.")})]),
]),
dict(id='t5', title='Test 5', ex=[
 dict(intro="You will hear two friends talking about a concert.", v=('af_bella', 'am_michael'), lines=[
  ('W', "Did you enjoy the concert in the end?"),
  ('M', "The music was fantastic. They played all their old songs, which I didn't expect."),
  ('W', "I heard the tickets were really expensive."),
  ('M', "They were, but honestly, that wasn't the issue. The problem was getting home. There were no taxis, and the last bus had already left, so we walked for an hour."),
  ('W', "Oh no! Next time, I'll drive you."),
  ('M', "I might take you up on that.")],
  qs=[Q('att', "What spoiled the evening for the man?", ["the cost of the tickets", "the songs they played", "the journey home"], 2,
        "The problem was getting home",
        "«Muammo uyga qaytish edi» — taksi yo'q, avtobus ketgan.",
        {0: ('opp', "«that wasn't the issue» — narx muammo emasligi aniq aytilgan."), 1: ('opp', "Qo'shiqlar unga yoqqan («fantastic»).")}),
      Q('det', "What does the woman offer to do?", ["buy tickets for the next concert", "give him a lift", "lend him money"], 1,
        "Next time, I'll drive you",
        "«Keyingi safar seni mashinada olib boraman» — give him a lift.",
        {0: ('gen', "Chipta sotib olishni taklif qilmaydi."), 2: ('gen', "Pul haqida taklif yo'q.")})]),
 dict(intro="You will hear a woman talking about moving to a new city.", v=('bf_emma',), lines=[
  ('S', "When I moved to Tashkent for university, I expected the hardest part to be the studies. In fact, the course was fine. What I really struggled with was the loneliness. I didn't know anyone, and everyone else seemed to have friends already. Things changed when I joined the university's hiking club. I'm not even that into hiking, but it gave me a reason to talk to people every weekend. My advice to new students would be: say yes to everything in the first month, even things you're not sure about.")],
  qs=[Q('feel', "What did the woman find most difficult?", ["the university course", "feeling alone", "living far from her family"], 1,
        "What I really struggled with was the loneliness",
        "«Haqiqatan qiynalganim — yolg'izlik».",
        {0: ('opp', "«the course was fine» — o'qish muammo bo'lmagan."), 2: ('gen', "Oiladan uzoqlik alohida aytilmagan.")}),
      Q('att', "What does she advise new students to do?", ["take up hiking", "focus on their studies first", "accept lots of invitations"], 2,
        "say yes to everything in the first month",
        "«Birinchi oyda hamma narsaga «ha» deng» — takliflarni qabul qiling.",
        {0: ('part', "Piyoda sayr unga yordam bergan, lekin maslahati umumiyroq; u hatto «hikingga unchalik qiziqmayman» deydi."), 1: ('opp', "U o'qish oson bo'lganini aytadi, maslahati ijtimoiy hayot haqida.")})]),
 dict(intro="You will hear two colleagues talking about a training day.", v=('af_heart', 'bm_george'), lines=[
  ('M', "Are you going to the training day on Friday?"),
  ('W', "I have to. It's compulsory. But I'm not sure what's the point. We did the same course last year."),
  ('M', "Actually, I think it's different this time. It's about the new software, not customer service."),
  ('W', "Oh, really? Then that might be useful. I still can't find half the functions in that program."),
  ('M', "Exactly. And they've said there'll be time at the end to ask questions about our own work."),
  ('W', "Well, in that case, I'll prepare a list.")],
  qs=[Q('att', "How does the woman feel about the training at first?", ["She thinks it will be repetitive.", "She is looking forward to it.", "She is worried it will be difficult."], 0,
        "We did the same course last year",
        "Avval «o'tgan yili xuddi shu kursni o'qiganmiz» deb o'ylaydi — takroriy bo'ladi deb hisoblaydi.",
        {1: ('past', "Keyinroq fikri o'zgaradi — lekin savol «at first» haqida."), 2: ('gen', "Qiyinlikdan xavotir aytilmagan.")}),
      Q('pur', "What does the woman decide to do?", ["skip the training", "write down some questions", "learn the software beforehand"], 1,
        "in that case, I'll prepare a list",
        "Oxirida savollar uchun vaqt borligini eshitib, ro'yxat tayyorlashga qaror qiladi.",
        {0: ('opp', "Trening majburiy va u endi foydali deb hisoblaydi."), 2: ('gen', "Oldindan o'rganishni aytmaydi.")})]),
]),
dict(id='t6', title='Test 6', ex=[
 dict(intro="You will hear a man talking about his hobby, photography.", v=('bm_george',), lines=[
  ('S', "I took up photography three years ago, mainly because I wanted to spend less time on my phone. It's a bit ironic, really, because now I spend hours editing photos on my computer. What I love most isn't the technical side, though. It's that photography makes me notice things: the light in the morning, faces in the market, details I used to walk past. My wife says I've become a slower walker. She's probably right. I'm saving up for a new lens now, but honestly, my old camera is still good enough.")],
  qs=[Q('pur', "Why did the man start photography?", ["to use his phone less", "to improve his computer skills", "to share photos online"], 0,
        "mainly because I wanted to spend less time on my phone",
        "«Asosan telefonda kamroq vaqt o'tkazish uchun».",
        {1: ('men', "Kompyuterda tahrir qilish — natija, sabab emas."), 2: ('gen', "Internetda ulashish aytilmagan.")}),
      Q('att', "What does he value most about photography?", ["learning technical skills", "paying more attention to his surroundings", "owning good equipment"], 1,
        "photography makes me notice things",
        "«Fotografiya narsalarni payqashga majbur qiladi» — atrofga ko'proq e'tibor.",
        {0: ('opp', "«What I love most isn't the technical side» — inkor qilingan."), 2: ('opp', "«my old camera is still good enough» — jihoz muhim emas.")})]),
 dict(intro="You will hear two friends talking about a new restaurant.", v=('bf_isabella', 'am_michael'), lines=[
  ('W', "We finally tried that new place near the station."),
  ('M', "And? Everyone's been talking about it."),
  ('W', "The food was good, but nothing special. What impressed me was the staff. Our waiter remembered that my sister can't eat nuts and checked every dish with the kitchen."),
  ('M', "That's rare. Was it expensive?"),
  ('W', "Not too bad. Though it was so popular we had to wait forty minutes for a table, even with a booking."),
  ('M', "Forty minutes with a booking? I'd have left.")],
  qs=[Q('att', "What did the woman like most about the restaurant?", ["the quality of the food", "the service", "the prices"], 1,
        "What impressed me was the staff",
        "«Meni xodimlar hayratga soldi» — ofitsiant ehtiyotkor bo'lgan.",
        {0: ('opp', "«good, but nothing special» — taom alohida ajralib turmagan."), 2: ('part', "Narx «not too bad» — yomon emas, lekin eng yoqqani bu emas.")}),
      Q('att', "How does the man feel about the waiting time?", ["He thinks it was unacceptable.", "He is not surprised.", "He thinks it shows the restaurant is good."], 0,
        "Forty minutes with a booking? I'd have left",
        "«Band qilib turib 40 daqiqa? Men ketib qolgan bo'lardim» — qabul qilib bo'lmaydi deb hisoblaydi.",
        {1: ('gen', "Hayron bo'lmaslik emas, aksincha norozilik."), 2: ('opp', "Kutishni ijobiy belgi deb ko'rmaydi.")})]),
 dict(intro="You will hear a woman talking about a sports competition.", v=('af_bella',), lines=[
  ('S', "Last month I ran my first half marathon. I'd trained for six months, but on the day I made a classic mistake: I started far too fast because everyone around me was running quickly. By kilometre twelve I was exhausted. I didn't stop, though. I slowed down, focused on my breathing, and finished in just over two hours. I was disappointed with the time at first, but my coach pointed out that finishing at all after such a bad start was an achievement. Now I'm actually proud of it.")],
  qs=[Q('det', "What mistake did the woman make?", ["She didn't train enough.", "She ran too fast at the beginning.", "She stopped to rest."], 1,
        "I started far too fast because everyone around me was running quickly",
        "«Boshida juda tez yugurdim» — atrofdagilarga qarab.",
        {0: ('opp', "Olti oy mashq qilgan."), 2: ('opp', "«I didn't stop» — to'xtamagan.")}),
      Q('feel', "How does she feel about her result now?", ["proud", "disappointed", "surprised"], 0,
        "Now I'm actually proud of it",
        "«Endi bundan faxrlanaman».",
        {1: ('past', "«disappointed … at first» — bu avvalgi his, hozir emas."), 2: ('gen', "Hayron qolgani aytilmagan.")})]),
]),
]

METHOD = [
 ["Part 5 qanday tuzilgan", "3 ta extract eshitasiz, har biriga 2 ta savol, variantlar A, B, C. Har extract IKKI marta o'qiladi. Savollar asosan fikr, munosabat, maqsad va kelishish haqida — oddiy faktlar kam.",
  ["Part 5 da har extract necha marta eshitiladi?", ["bir marta", "ikki marta", "uch marta"], 1, "Ikki marta: birinchida taxmin qiling, ikkinchida tekshiring."]],
 ["O'qish vaqtida nima qilish", "Savolning kalit so'zini belgilang: kim haqida (man/woman), qachon (at first / now), nima (dislike / agree / why). Variantlarni o'z so'zingiz bilan qisqa tushuning — audioda aynan shu so'zlar bo'lmaydi.",
  ["«How does she feel about her result NOW?» — eng muhim so'z:", ["result", "NOW", "she"], 1, "«now» — avvalgi his-tuyg'u tuzoq bo'ladi."]],
 ["Tuzoq 1: so'z eshitildi, lekin javob emas", "Variantdagi so'z audioda aytilishi mumkin, lekin boshqa ma'noda. «tickets were expensive» eshitildi — lekin «that wasn't the issue». Ma'noni tinglang, so'zni emas.",
  ["Audio: «The tickets were expensive, but that wasn't the issue.» Narx muammomi?", ["Ha", "Yo'q", "Aytilmagan"], 1, "«that wasn't the issue» — narx aynan muammo emas."]],
 ["Tuzoq 2: avval / endi", "«I used to think…», «at first…», «I was disappointed at first, but now…» — fikr o'zgaradi. Savol qaysi vaqt haqida ekanini tekshiring.",
  ["Audio: «I used to think she was difficult, but now I do the same.» Hozirgi fikri?", ["U qiyin odam", "Uni tushunadi", "Uni yoqtirmaydi"], 1, "«used to» — o'tmish; hozir u ham shunday qiladi, demak tushunadi."]],
 ["Tuzoq 3: kim aytdi?", "Ikki kishilik suhbatda bir kishi taklif qiladi, ikkinchisi rad etadi. «Agree» savolida ikkalasi ham qo'shilgan fikrni toping: «Same for me», «I'll give you that», «That part I agree with».",
  ["Qaysi ibora kelishishni bildiradi?", ["Maybe, but…", "I'll give you that.", "Really? I thought…"], 1, "«I'll give you that» — «bunga qo'shilaman»."]],
 ["Signal so'zlar", "Javob ko'pincha «but», «actually», «in fact», «what I really…», «the problem was…» dan keyin keladi. Bu so'zlarni eshitsangiz — diqqat!",
  ["Javob odatda qaysi so'zdan keyin keladi?", ["and", "actually", "also"], 1, "«actually / in fact» — haqiqiy fikr shundan keyin."]],
]

def check():
    for t in T:
        assert len(t['ex']) == 3
        for e in t['ex']:
            full = ' '.join(x[1] for x in e['lines'])
            assert len(e['qs']) == 2
            for q in e['qs']:
                for part in q['key'].split(' / '):
                    assert part in full, (t['id'], part)
                assert set(q['w'].keys()) == {str(i) for i in range(3) if i != q['a']}, (t['id'], q['q'])

if __name__ == '__main__':
    check(); os.makedirs(OUT, exist_ok=True)
    D = {'v': 1, 'trap': TRAP, 'qt': QT, 'method': METHOD, 'tests': T}
    json.dump(D, open(os.path.join(OUT, 'tests.src.json'), 'w'), ensure_ascii=False)
    print('ok', len(T), sum(len(e['lines']) for t in T for e in t['ex']))
