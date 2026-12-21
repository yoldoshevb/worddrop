#!/usr/bin/env python3
"""Multilevel Listening Part 3 (speakerlar) mashqlari — mazmun manbasi.
Natija: content/ml-sp/<id>.json (5 ta to'plam). Har to'plam: 6 ta gap (A–F), 4 ta speaker,
har speakerda: matn, o'zbekcha tarjima, to'g'ri javob, kalit ibora(lar), tuzoq iboralari (qaysi gapga
o'xshaydi va nega mos emas). Ishlatilmagan 2 ta gap uchun ham izoh bor.
Iboralar matnda aynan shunday bo'lishi tekshiriladi.  Ishlatish: python3 tools/mlsp_content.py
"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'ml-sp')
L = 'ABCDEF'

def intro(topic):
    return (f"Part 3. You will hear four people talking about {topic}. For questions 15 to 18, choose from the list "
            "A to F what each speaker says. Use each letter only once. There are two extra letters which you do not need to use. "
            "You now have thirty seconds to read the statements.")

SETS = [
dict(id='learning-a-language', order=1, topic='learning a new language', title='Learning a new language', title_uz="Yangi til o'rganish",
 narr='bm_george',
 opts=["I was surprised by how quickly I made progress.",
       "I regret not starting earlier.",
       "I found a teacher's advice especially useful.",
       "I started learning mainly for work reasons.",
       "I nearly gave up at one point.",
       "I prefer learning on my own to studying in a group."],
 opts_uz=["Qanchalik tez o'sganimdan hayron qoldim.",
          "Ertaroq boshlamaganimdan afsusdaman.",
          "O'qituvchining maslahati ayniqsa foydali bo'ldi.",
          "Asosan ish sababli o'rgana boshladim.",
          "Bir paytda tashlab yuborishimga oz qoldi.",
          "Guruhda emas, mustaqil o'rganishni afzal ko'raman."],
 sp=[
  dict(v='bf_emma', a=4,
   t="I started Spanish after a holiday in Valencia. Everyone told me it would be easy for an English speaker, and to be fair, the first few weeks were. But around month three the grammar turned into a nightmare, and honestly, I was ready to throw my textbooks in the bin and forget the whole thing. What kept me going was a friend who said, just do ten minutes a day. It sounds silly, but it worked, and now I'm reading novels.",
   uz="Ispan tilini Valensiyadagi ta'tildan keyin boshladim. Hamma ingliz tilida gapiradigan odamga oson bo'ladi, dedi va rostini aytsam, birinchi haftalar oson ham bo'ldi. Lekin uchinchi oy atrofida grammatika dahshatga aylandi va ochig'i, darsliklarimni axlat qutisiga tashlab, hammasini unutishga tayyor edim. Meni davom ettirgan narsa — bir do'stimning «kuniga atigi o'n daqiqa qil» degan gapi bo'ldi. Kulgili eshitiladi, lekin ish berdi, hozir roman o'qiyapman.",
   key=["I was ready to throw my textbooks in the bin and forget the whole thing"],
   why="«Darsliklarni axlatga tashlab, hammasini unutishga tayyor edim» — bu «tashlab yuborishimga oz qoldi» (nearly gave up) degani. Gapdagi so'zlar aytilmaydi, ma'nosi parafraza qilinadi.",
   traps=[dict(p="Everyone told me it would be easy", o=0, why="«Oson bo'ladi» deyishgan — lekin u tez o'sganidan hayron qolmagan, aksincha 3-oyda qiynalgan. A emas."),
          dict(p="a friend who said, just do ten minutes a day", o=2, why="Maslahat foydali bo'lgan, lekin uni o'qituvchi emas, DO'ST bergan. C da «teacher» deyilgan — tuzoq.")]),
  dict(v='am_michael', a=2,
   t="I'd been studying Japanese for years with apps, and frankly my progress was painfully slow, certainly nothing like what the adverts promised. Then I joined an evening class, and the tutor there suggested something very simple: stop translating in your head and learn whole phrases instead. That single tip changed everything for me. I still use the apps now and then, but I owe most of what I can say to that one piece of guidance.",
   uz="Yillar davomida yapon tilini ilovalar orqali o'rgandim va ochig'i, o'sishim juda sekin edi — reklamada va'da qilinganidek emas. Keyin kechki kursga yozildim va u yerdagi ustoz juda oddiy narsani maslahat berdi: boshingda tarjima qilishni to'xtat, uning o'rniga butun iboralarni o'rgan. O'sha bitta maslahat men uchun hammasini o'zgartirdi. Ilovalardan hali ham ba'zan foydalanaman, lekin bilganlarimning ko'pi o'sha bitta yo'l-yo'riq tufayli.",
   key=["the tutor there suggested something very simple", "That single tip changed everything for me"],
   why="«Tutor» = teacher, «suggested / tip / piece of guidance» = advice, «changed everything» = especially useful. Bu C.",
   traps=[dict(p="my progress was painfully slow", o=0, why="O'sish «juda sekin» bo'lgan — tez emas. «Progress» so'zi A da ham bor, lekin ma'nosi teskari.")]),
  dict(v='bf_alice', a=1,
   t="My company sends people to our office in Germany, so you might assume that's why I took up German. Actually, it had nothing to do with my job. My grandmother was from Hamburg, and I wanted to read her old letters. My only real complaint is with myself. If I'd begun when I was at school, when picking things up came naturally, I'd be fluent by now. Instead, I'm forty-five and still struggling with word endings.",
   uz="Kompaniyam xodimlarni Germaniyadagi ofisimizga yuboradi, shuning uchun nemis tilini shu sabab o'rgangan deb o'ylashingiz mumkin. Aslida buning ishimga hech aloqasi yo'q. Buvim Gamburgdan edi va men uning eski xatlarini o'qimoqchi edim. Yagona haqiqiy e'tirozim — o'zimga. Agar maktabda, narsalarni oson o'zlashtirgan paytimda boshlaganimda, hozir erkin gapirardim. Buning o'rniga qirq besh yoshdaman va so'z qo'shimchalari bilan hali ham qiynalyapman.",
   key=["If I'd begun when I was at school", "I'd be fluent by now"],
   why="«If I'd begun when I was at school…» — o'tgan zamon shart gapi = afsus. Ya'ni «ertaroq boshlaganimda edi» → regret not starting earlier (B).",
   traps=[dict(p="My company sends people to our office in Germany", o=3, why="Ish haqida gapiradi, lekin darhol «Actually, it had nothing to do with my job» deydi. D — klassik tuzoq: aytilib, keyin rad etiladi.")]),
  dict(v='bm_daniel', a=5,
   t="A lot of my friends swear by conversation clubs, and I did try one for a couple of months. Everyone was very friendly, but I spent most of the time waiting for my turn to speak. These days I set my own pace. I watch Italian films with subtitles, keep a vocabulary notebook, and talk to myself while I'm cooking. I get far more out of that than sitting in a room with ten other learners. Progress has been steady rather than spectacular, which is fine by me.",
   uz="Ko'p do'stlarim suhbat klublarini maqtashadi, men ham bir-ikki oy qatnab ko'rdim. Hamma juda samimiy edi, lekin vaqtimning ko'pi navbatim kelishini kutish bilan o'tdi. Hozir o'z sur'atimda o'rganaman: italyan filmlarini subtitr bilan ko'raman, so'z daftarcha tutaman, ovqat pishirayotib o'zim bilan gaplashaman. Bu menga o'n kishilik xonada o'tirishdan ancha ko'p foyda beradi. O'sish ajoyib emas, lekin barqaror — bu menga ma'qul.",
   key=["These days I set my own pace", "I get far more out of that than sitting in a room with ten other learners"],
   why="«O'z sur'atimda», «o'n kishilik xonada o'tirishdan ko'ra ko'proq foyda» — guruhdan ko'ra mustaqil o'rganishni afzal ko'radi (F).",
   traps=[dict(p="Progress has been steady rather than spectacular", o=0, why="«Ajoyib emas, barqaror» — demak, tez o'sishdan hayron qolmagan. A emas.")]),
 ],
 extra={0:"A hech kimga mos emas: 1-speaker «oson» degan, 2-speaker «sekin» degan, 4-speaker «barqaror, ajoyib emas» degan — hammasi tuzoq.",
        3:"D hech kimga mos emas: 3-speaker ishni tilga oladi, lekin «it had nothing to do with my job» deb rad etadi."}),

dict(id='holiday-experiences', order=2, topic='a memorable holiday', title='A memorable holiday', title_uz="Esda qolarli ta'til",
 narr='bf_isabella',
 opts=["The weather spoiled part of the trip.",
       "I found the local people extremely welcoming.",
       "The accommodation was better than I had expected.",
       "I would not go back to the same place.",
       "I spent more money than I had planned.",
       "Getting there was the most difficult part."],
 opts_uz=["Ob-havo safarning bir qismini buzdi.",
          "Mahalliy aholi juda mehmondo'st ekan.",
          "Turar joy kutganimdan yaxshiroq bo'ldi.",
          "O'sha joyga qaytib bormayman.",
          "Rejalashtirganimdan ko'proq pul sarfladim.",
          "U yerga yetib borish eng qiyin qismi bo'ldi."],
 sp=[
  dict(v='af_heart', a=2,
   t="We booked the cheapest guesthouse we could find on the coast, and to be honest, I was expecting a tiny room with a broken shower. When we arrived, the owner showed us to a room with a balcony looking straight out to sea, and breakfast was included every morning. It rained on our last two days, but even that didn't bother us much. We just sat on the balcony and watched the storms roll in. I'd happily stay there again.",
   uz="Sohildagi eng arzon mehmonxonani band qildik va rostini aytsam, siniq dushli kichkina xona kutayotgan edim. Yetib kelganimizda egasi bizni to'g'ridan-to'g'ri dengizga qaragan balkonli xonaga olib bordi, har kuni nonushta ham kiritilgan edi. Oxirgi ikki kun yomg'ir yog'di, lekin hatto bu ham bizni unchalik bezovta qilmadi. Shunchaki balkonda o'tirib, bo'ronni tomosha qildik. U yerda yana mamnuniyat bilan qolardim.",
   key=["I was expecting a tiny room with a broken shower", "a room with a balcony looking straight out to sea"],
   why="Kutgani: «siniq dushli kichkina xona». Bo'lgani: «dengizga qaragan balkonli xona, nonushta bilan». Kutish < haqiqat → better than expected (C).",
   traps=[dict(p="It rained on our last two days, but even that didn't bother us much", o=0, why="Yomg'ir bo'lgan, lekin «bizni bezovta qilmadi» — demak, safarni buzmagan. A tuzoq."),
          dict(p="I'd happily stay there again", o=3, why="«Yana mamnuniyat bilan qolardim» — D ning teskarisi.")]),
  dict(v='bm_fable', a=5,
   t="Once we were actually in the mountains, everything was perfect: the hiking, the food, the views. But reaching the village was a real ordeal. Our first flight was cancelled, the replacement landed at a different airport, and then we had a six-hour bus ride on roads that made half the passengers feel sick. By the time we arrived, I'd almost forgotten why we'd come. Would I go again? Definitely. Though next time, I'll take the train.",
   uz="Tog'larga yetib olganimizdan keyin hammasi a'lo edi: piyoda sayr, ovqat, manzaralar. Lekin qishloqqa yetib borish chinakam azob bo'ldi. Birinchi reysimiz bekor qilindi, o'rniga berilgani boshqa aeroportga qo'ndi, keyin yo'lovchilarning yarmini ko'ngli aynigan yo'llarda olti soat avtobusda yurdik. Yetib kelganimizda nega kelganimizni ham unutay degan edim. Yana borarmidim? Albatta. Faqat keyingi safar poyezdda boraman.",
   key=["reaching the village was a real ordeal"],
   why="«Reaching the village» = getting there, «a real ordeal» = juda qiyin. Qolgan hammasi «perfect» — demak, eng qiyini yo'l (F).",
   traps=[dict(p="Would I go again? Definitely.", o=3, why="O'zi savol berib, «Albatta» deb javob beradi — D ning teskarisi.")]),
  dict(v='bf_lily', a=4,
   t="I'd saved for months and worked out a careful budget for my week in Rome. What I hadn't counted on was how irresistible everything would be: the little restaurants, the leather shops, the museum tickets I kept buying on impulse. By day four, I'd already gone through what I'd set aside for the whole week, and I had to borrow from my sister. The people were polite enough, though I didn't really get to know anyone.",
   uz="Oylar davomida pul yig'ib, Rimdagi bir haftam uchun puxta byudjet tuzgan edim. Hisobga olmaganim — hamma narsa qanchalik qarshi tura olmaydigan darajada jozibali bo'lishi edi: kichik restoranlar, charm do'konlari, o'ylamay sotib olaverganim muzey chiptalari. To'rtinchi kunga kelib butun hafta uchun ajratganimni sarflab bo'lgan edim va singlimdan qarz olishga majbur bo'ldim. Odamlar yetarlicha xushmuomala edi, lekin hech kim bilan yaqindan tanishmadim.",
   key=["By day four, I'd already gone through what I'd set aside for the whole week"],
   why="«Butun hafta uchun ajratganimni 4-kunda sarflab bo'ldim» + «qarz oldim» = rejalashtirganidan ko'p sarflagan (E). «Budget», «set aside» — pul so'zlari.",
   traps=[dict(p="The people were polite enough, though I didn't really get to know anyone", o=1, why="«Yetarlicha xushmuomala», «hech kim bilan tanishmadim» — «extremely welcoming» emas. B tuzoq.")]),
  dict(v='bm_lewis', a=1,
   t="I'll be honest, the hotel was nothing special, and the sea was too cold to swim in. What made the trip was the people. On our second day, we got lost looking for a bus stop, and an elderly man not only walked us there, but invited us to his family's home for dinner. After that, it seemed like everyone in the town knew us and would wave as we passed. I've travelled a lot, but I've never felt so at home anywhere.",
   uz="Rostini aytsam, mehmonxona oddiy edi, dengiz esa cho'milish uchun juda sovuq edi. Safarni ajoyib qilgan narsa — odamlar. Ikkinchi kuni avtobus bekatini qidirib adashib qoldik, bir keksa kishi bizni u yerga kuzatib qo'yibgina qolmay, oilasinikiga kechki ovqatga taklif qildi. Shundan keyin go'yo shahardagi hamma bizni tanirdi va o'tganimizda qo'l silkitardi. Ko'p sayohat qilganman, lekin hech qayerda o'zimni bunchalik uydagidek his qilmaganman.",
   key=["What made the trip was the people", "invited us to his family's home for dinner", "I've never felt so at home anywhere"],
   why="«Safarni ajoyib qilgan narsa — odamlar», kechki ovqatga taklif, «o'zimni uydagidek his qildim» = local people extremely welcoming (B).",
   traps=[dict(p="the hotel was nothing special", o=2, why="Mehmonxona «oddiy» — kutganidan yaxshi emas. C tuzoq."),
          dict(p="the sea was too cold to swim in", o=0, why="Dengiz sovuq — bu ob-havo safarni buzgani emas, u yerda ham baribir yaxshi o'tgan. A tuzoq.")]),
 ],
 extra={0:"A hech kimga mos emas: 1-speakerda yomg'ir bo'lgan, lekin «didn't bother us»; 4-speakerda dengiz sovuq, lekin safar ajoyib.",
        3:"D hech kimga mos emas: 1-speaker «I'd happily stay there again», 2-speaker «Would I go again? Definitely» deydi."}),

dict(id='working-from-home', order=3, topic='working from home', title='Working from home', title_uz="Uydan ishlash",
 narr='bm_george',
 opts=["I miss chatting with my colleagues.",
       "My productivity has improved.",
       "I find it hard to switch off from work.",
       "I had to buy new equipment.",
       "My family situation makes it difficult.",
       "I would rather go back to the office full-time."],
 opts_uz=["Hamkasblarim bilan gaplashishni sog'inaman.",
          "Samaradorligim oshdi.",
          "Ishdan uzilish (dam olish) men uchun qiyin.",
          "Yangi jihozlar sotib olishga majbur bo'ldim.",
          "Oilaviy sharoitim buni qiyinlashtiradi.",
          "Ofisga to'liq qaytishni afzal ko'rardim."],
 sp=[
  dict(v='bf_alice', a=2,
   t="People imagine that working from home means finishing at five and putting your feet up. For me, it's the opposite. My laptop is on the kitchen table, so it's always there, and I find myself answering emails at ten at night or checking messages over breakfast. My company did pay for a proper desk and chair, which helped my back, but I still can't seem to draw a line between my job and the rest of my life.",
   uz="Odamlar uydan ishlash — soat beshda tugatib, oyoqni uzatib dam olish deb o'ylashadi. Men uchun buning teskarisi. Noutbukim oshxona stolida turadi, shuning uchun u doim ko'z oldimda, va kechasi soat o'nda xatlarga javob berayotganimni yoki nonushta paytida xabarlarni tekshirayotganimni sezib qolaman. Kompaniyam haqiqiy stol va stul uchun pul to'ladi, bu belimga yordam berdi, lekin baribir ishim bilan hayotimning qolgan qismi orasida chegara qo'ya olmayapman.",
   key=["I find myself answering emails at ten at night", "I still can't seem to draw a line between my job and the rest of my life"],
   why="Kechasi xat, nonushtada xabar, «ish va hayot orasida chegara qo'ya olmayman» = hard to switch off from work (C).",
   traps=[dict(p="My company did pay for a proper desk and chair", o=3, why="Jihoz haqida gap bor, lekin uni KOMPANIYA to'lagan — u o'zi sotib olmagan. D tuzoq.")]),
  dict(v='bm_daniel', a=0,
   t="In terms of getting work done, nothing much has changed. I'm about as efficient as I ever was. And I've got no wish to go back to commuting every day. The thing I hadn't expected was how much I'd miss the little conversations: the gossip by the coffee machine, someone asking how my weekend went. Video calls are all business. Nobody just chats any more.",
   uz="Ishni bajarish jihatidan deyarli hech narsa o'zgarmadi. Avvalgidek samaraliman. Har kuni qatnashga qaytishni ham umuman xohlamayman. Kutmagan narsam — kichik suhbatlarni qanchalik sog'inishim bo'ldi: kofe apparati yonidagi g'iybatlar, kimdir dam olish kunlaring qanday o'tdi deb so'rashi. Video qo'ng'iroqlar faqat ish haqida. Endi hech kim shunchaki gaplashmaydi.",
   key=["how much I'd miss the little conversations", "Nobody just chats any more"],
   why="«Kichik suhbatlarni sog'inaman», «kofe apparati yonidagi g'iybat» = miss chatting with colleagues (A).",
   traps=[dict(p="I'm about as efficient as I ever was", o=1, why="«Avvalgidek samaraliman» — oshmagan, o'zgarmagan. B tuzoq."),
          dict(p="I've got no wish to go back to commuting every day", o=5, why="Har kuni ofisga qaytishni xohlamaydi — F ning teskarisi.")]),
  dict(v='af_heart', a=1,
   t="When we were first sent home, I was sure I'd be distracted by the TV or the fridge. In fact, the reverse happened. Without people dropping by my desk every five minutes, I can actually concentrate, and I'm finishing reports in half the time they used to take. My manager has noticed, too. I do pop into the office once a week, mainly to stay in touch, but I wouldn't want to be there every day.",
   uz="Bizni ilk bor uyga jo'natishganda, televizor yoki muzlatgich chalg'itadi deb ishongan edim. Aslida buning teskarisi bo'ldi. Har besh daqiqada stolimga kimdir kelmagani uchun haqiqatan diqqatni jamlay olaman va hisobotlarni avvalgidan ikki baravar tez tugatyapman. Rahbarim ham buni payqadi. Haftada bir marta ofisga kirib turaman, asosan aloqani uzmaslik uchun, lekin u yerda har kuni bo'lishni xohlamasdim.",
   key=["I'm finishing reports in half the time they used to take"],
   why="«In fact, the reverse happened» — signal so'z! Keyin: «hisobotlarni ikki baravar tez tugataman» = productivity has improved (B).",
   traps=[dict(p="I was sure I'd be distracted by the TV or the fridge", o=None, why="Bu uning KUTGANI edi, keyin «In fact, the reverse happened» deydi. Kutish va haqiqatni farqlang."),
          dict(p="I wouldn't want to be there every day", o=5, why="Har kuni ofisda bo'lishni xohlamaydi — F ning teskarisi.")]),
  dict(v='bf_emma', a=4,
   t="I have three children under eight, and my husband works shifts at the hospital. So working from home in our house means trying to write emails while someone's asking for a snack and someone else is crying because they've lost a sock. My sister lent me some noise-cancelling headphones, which have been a lifesaver. The job itself I love, and I don't really miss the office, but at home it's a constant juggling act.",
   uz="Sakkiz yoshgacha bo'lgan uchta farzandim bor, erim esa shifoxonada smenada ishlaydi. Shuning uchun bizning uyda uydan ishlash — kimdir gazak so'rayotganda, boshqasi paypog'ini yo'qotib yig'layotganda xat yozishga urinish degani. Singlim shovqinni o'chiradigan quloqchinlarini berib turdi, ular meni qutqardi. Ishimning o'zini yaxshi ko'raman, ofisni unchalik sog'inmayman, lekin uyda doimiy ravishda bir nechta ishni bir vaqtda eplashga to'g'ri keladi.",
   key=["I have three children under eight", "at home it's a constant juggling act"],
   why="Uch bola, eri smenada, «doimiy juggling act» (bir vaqtda ko'p ishni eplash) = family situation makes it difficult (E).",
   traps=[dict(p="My sister lent me some noise-cancelling headphones", o=3, why="Yangi jihoz bor, lekin u SOTIB OLMAGAN — singlisi berib turgan. D tuzoq."),
          dict(p="I don't really miss the office", o=0, why="Ofisni sog'inmaydi — A ga to'g'ri kelmaydi.")]),
 ],
 extra={3:"D hech kimga mos emas: 1-speakerga jihozni kompaniya to'lagan, 4-speakerga singlisi berib turgan.",
        5:"F hech kimga mos emas: 2-speaker «no wish to go back», 3-speaker «wouldn't want to be there every day» deydi."}),

dict(id='taking-up-a-sport', order=4, topic='taking up a new sport', title='Taking up a new sport', title_uz="Yangi sport bilan shug'ullanish",
 narr='bf_isabella',
 opts=["I was persuaded by someone else to start.",
       "I was disappointed with my results at first.",
       "It has helped me cope with stress.",
       "I enjoy the social side more than the sport itself.",
       "An injury made me change sports.",
       "The cost nearly stopped me from continuing."],
 opts_uz=["Boshlashga boshqa birov ko'ndirdi.",
          "Avvaliga natijalarimdan hafsalam pir bo'ldi.",
          "Stressni yengishimga yordam berdi.",
          "Sportning o'zidan ko'ra muloqot tomoni ko'proq yoqadi.",
          "Jarohat sabab sport turini o'zgartirdim.",
          "Narxi tufayli davom ettirmasligimga oz qoldi."],
 sp=[
  dict(v='am_michael', a=4,
   t="For fifteen years, football was my life. I played every single weekend. Then I damaged my knee badly in a tackle, and the doctor told me that if I kept twisting and turning on it, I'd end up needing an operation. So I took up swimming. My brother had been nagging me to try it for years, but really, it was the knee that decided it. Now I swim four mornings a week, and I can't imagine going back.",
   uz="O'n besh yil futbol mening hayotim edi. Har dam olish kunida o'ynardim. Keyin to'qnashuvda tizzamni qattiq shikastladim va shifokor, agar tizzani burab-aylantirishda davom etsam, oxiri operatsiya kerak bo'lishini aytdi. Shuning uchun suzishni boshladim. Akam yillar davomida «sinab ko'r» deb qistardi, lekin aslida hal qilgan narsa tizzam bo'ldi. Hozir haftada to'rt ertalab suzaman va qaytishni tasavvur ham qila olmayman.",
   key=["I damaged my knee badly in a tackle", "So I took up swimming", "it was the knee that decided it"],
   why="Futbol → tizza jarohati → «So I took up swimming». Injury made me change sports (E).",
   traps=[dict(p="My brother had been nagging me to try it for years", o=0, why="Akasi qistagan, lekin «really, it was the knee that decided it» — hal qilgan narsa jarohat. A tuzoq.")]),
  dict(v='bf_lily', a=3,
   t="I joined a cycling club last spring. Honestly, I'm not a great cyclist, and I'm usually the last one up the hills. But I don't mind at all, because what I really go for is the café stop halfway round, and the people. I've made more friends in that club than in ten years at my job. The membership fee is quite high, but I'd happily pay double.",
   uz="O'tgan bahorda velosiped klubiga a'zo bo'ldim. Rostini aytsam, men zo'r velosipedchi emasman va odatda tepalikka eng oxirgi chiqaman. Lekin bu meni umuman bezovta qilmaydi, chunki asl borishimning sababi — yo'l o'rtasidagi kafeda to'xtash va odamlar. O'sha klubda ishxonamdagi o'n yildagidan ko'proq do'st orttirdim. A'zolik to'lovi ancha baland, lekin ikki baravarini ham mamnuniyat bilan to'lardim.",
   key=["what I really go for is the café stop halfway round, and the people", "I've made more friends in that club than in ten years at my job"],
   why="Velosipedda yaxshi emas, lekin «asl sabab — kafe va odamlar», «ko'p do'st orttirdim» = social side more than the sport (D).",
   traps=[dict(p="The membership fee is quite high, but I'd happily pay double", o=5, why="Narx baland, lekin «ikki baravarini ham to'lardim» — to'xtatish fikri yo'q. F tuzoq."),
          dict(p="I'm usually the last one up the hills", o=1, why="Oxirgi keladi, lekin «I don't mind at all» — hafsalasi pir bo'lmagan. B emas.")]),
  dict(v='bf_alice', a=2,
   t="My job at the hospital can be really intense, and a couple of years ago, I wasn't sleeping well and felt on edge all the time. I signed up for a beginners' climbing course, mainly because the wall was near my flat. Something about concentrating on the next hold means everything else just disappears for an hour. I come home calm, and I sleep like a baby. I climb alone mostly. I'm not there to make friends.",
   uz="Shifoxonadagi ishim juda tarang bo'lishi mumkin, bir-ikki yil oldin yaxshi uxlay olmasdim va doim asabim tarang edi. Boshlang'ichlar uchun toqqa chiqish kursiga yozildim, asosan devor uyimga yaqin bo'lgani uchun. Keyingi tutqichga diqqat qilishda shunday narsa borki, bir soatga qolgan hamma narsa shunchaki yo'qoladi. Uyga xotirjam qaytaman va go'dakdek uxlayman. Asosan yolg'iz chiqaman. U yerga do'st orttirish uchun bormayman.",
   key=["everything else just disappears for an hour", "I come home calm, and I sleep like a baby"],
   why="Avval: «on edge», uyqusiz (stress). Endi: «hamma narsa yo'qoladi», «xotirjam qaytaman» = helped me cope with stress (C). «Stress» so'zi umuman aytilmaydi!",
   traps=[dict(p="I'm not there to make friends", o=3, why="Muloqot uchun emasligini aniq aytadi — D ning teskarisi."),
          dict(p="mainly because the wall was near my flat", o=0, why="O'zi yozilgan — sabab joy yaqinligi, hech kim ko'ndirmagan. A emas.")]),
  dict(v='bm_fable', a=1,
   t="I'd always been fairly fit, so when I started tennis, I assumed I'd be winning matches within a month. That's not quite how it went. In my first tournament, I lost every single game, and I remember feeling really let down. I'd trained so hard. My coach told me that was completely normal, and now, a year later, I'm finally starting to win. Lessons aren't cheap, but they're worth every penny.",
   uz="Doim ancha baquvvat edim, shuning uchun tennisni boshlaganimda bir oy ichida o'yinlarda yuta boshlayman deb o'ylagandim. Hammasi unday bo'lmadi. Birinchi turnirimda har bir o'yinni yutqazdim va o'zimni juda xafa his qilganimni eslayman. Shuncha qattiq mashq qilgan edim. Murabbiyim bu mutlaqo normal ekanini aytdi va hozir, bir yildan so'ng, nihoyat yuta boshladim. Darslar arzon emas, lekin har bir tiyiniga arziydi.",
   key=["In my first tournament, I lost every single game", "I remember feeling really let down"],
   why="«Let down» = disappointed, «first tournament, lost every game» = results at first. B.",
   traps=[dict(p="Lessons aren't cheap, but they're worth every penny", o=5, why="Qimmat, lekin «har tiyiniga arziydi» — to'xtatmoqchi bo'lmagan. F tuzoq."),
          dict(p="My coach told me that was completely normal", o=None, why="Murabbiy tasalli bergan — boshlashga ko'ndirgani emas (A emas).")]),
 ],
 extra={0:"A hech kimga mos emas: 1-speakerni akasi qistagan, lekin «it was the knee that decided it»; 3-speaker o'zi yozilgan.",
        5:"F hech kimga mos emas: 2-speaker «I'd happily pay double», 4-speaker «worth every penny» deydi."}),

dict(id='moving-to-a-city', order=5, topic='moving to a big city', title='Moving to a big city', title_uz="Katta shaharga ko'chish",
 narr='bm_lewis',
 opts=["I found it difficult to make new friends.",
       "Housing was more expensive than I had expected.",
       "I moved mainly to be near my family.",
       "I have started to enjoy things I never used to.",
       "Getting around the city was confusing at first.",
       "I sometimes think about moving back."],
 opts_uz=["Yangi do'st orttirish qiyin bo'ldi.",
          "Uy-joy kutganimdan qimmatroq ekan.",
          "Asosan oilamga yaqin bo'lish uchun ko'chdim.",
          "Avval yoqmagan narsalar endi yoqa boshladi.",
          "Avvaliga shaharda yurish chalkash edi.",
          "Ba'zan qaytib ketish haqida o'ylayman."],
 sp=[
  dict(v='bm_daniel', a=1,
   t="I moved to the capital for a job, and the salary seemed fantastic, at least on paper. I'd looked at a few flats online before I came, but those prices must have been out of date, because when I started viewing places, even a tiny studio cost nearly half my income. I ended up sharing with two other people, which I'd never planned to do. Still, I've no intention of leaving. The work is too good.",
   uz="Poytaxtga ish uchun ko'chdim, maosh ajoyibdek tuyulgandi — hech bo'lmasa qog'ozda. Kelishdan oldin internetda bir nechta kvartiraga qaragan edim, lekin o'sha narxlar eskirgan bo'lsa kerak, chunki uylarni ko'ra boshlaganimda hatto kichkina studiya ham daromadimning deyarli yarmiga teng edi. Oxiri yana ikki kishi bilan birga yashashga majbur bo'ldim, buni hech rejalashtirmagan edim. Shunday bo'lsa-da, ketish niyatim yo'q. Ish juda yaxshi.",
   key=["those prices must have been out of date", "even a tiny studio cost nearly half my income"],
   why="Internetdagi narxlar «eskirgan» ekan, haqiqatda «kichkina studiya — daromadning yarmi» = housing more expensive than expected (B).",
   traps=[dict(p="I moved to the capital for a job", o=2, why="Ish uchun ko'chgan — oila uchun emas. C tuzoq."),
          dict(p="I've no intention of leaving", o=5, why="Ketish niyati yo'q — F ning teskarisi.")]),
  dict(v='bf_lily', a=3,
   t="My sister lives here too, but honestly, that wasn't why I came. I got a place at the university. I grew up in a small village where the most exciting event was the summer fair, and I used to think art galleries and the theatre were for other people, a bit boring, really. But there's a little theatre round the corner from my flat, and now I go almost every week. I'd never have guessed I'd become that kind of person.",
   uz="Opam ham shu yerda yashaydi, lekin rostini aytsam, men shu sabab kelmadim. Universitetga o'qishga kirdim. Eng qiziqarli voqea yozgi yarmarka bo'lgan kichik qishloqda o'sganman va san'at galereyalari va teatr boshqa odamlar uchun, biroz zerikarli deb o'ylardim. Lekin uyim burchagida kichik teatr bor va hozir deyarli har hafta boraman. Shunday odamga aylanaman deb hech o'ylamagan edim.",
   key=["I used to think art galleries and the theatre were for other people", "now I go almost every week"],
   why="«I used to think… boring» → «now I go almost every week». Used to + now = avval yoqmagan narsa endi yoqadi (D).",
   traps=[dict(p="My sister lives here too, but honestly, that wasn't why I came", o=2, why="Oilasi (opasi) shu yerda, lekin «that wasn't why I came» — darhol rad etadi. C tuzoq.")]),
  dict(v='af_heart', a=0,
   t="Everyone says big cities are lonely, and I used to laugh at that. I'd always made friends easily. But six months in, I could count the people I knew on one hand, and they were all from work. People here are polite, but they're busy, and they keep to themselves. I've joined a choir now, which is helping a little. I don't regret coming, though. Going back home has never really crossed my mind.",
   uz="Hamma katta shaharlar yolg'izlatadi deydi, men bunga kulardim. Doim oson do'st orttirardim. Lekin olti oydan keyin taniganlarimni bir qo'l barmoqlari bilan sanasa bo'lardi, ularning hammasi ishdan edi. Bu yerdagi odamlar xushmuomala, lekin band va o'zlari bilan o'zlari. Hozir xorga qo'shildim, bu biroz yordam beryapti. Lekin kelganimdan afsuslanmayman. Uyga qaytish xayolimga ham kelmagan.",
   key=["I could count the people I knew on one hand", "they keep to themselves"],
   why="«Taniganlarimni bir qo'lda sanasa bo'lardi», «odamlar o'zlari bilan o'zlari» = difficult to make new friends (A). «I'd always made friends easily» — bu o'tmish, tuzoqqa tushmang.",
   traps=[dict(p="I'd always made friends easily", o=None, why="Bu o'tmishdagi holat (ko'chishdan oldin). Keyin «But six months in…» — hozirgi holat teskari."),
          dict(p="Going back home has never really crossed my mind", o=5, why="Qaytish xayoliga ham kelmagan — F ning teskarisi.")]),
  dict(v='am_michael', a=4,
   t="The first few weeks were chaos. I'd come from a town where you could walk everywhere, and suddenly I was faced with a metro map that looked like a bowl of spaghetti. I got on the wrong line at least twice a day, and once I ended up at the airport by mistake. Now I could do it with my eyes closed. People ask if I miss home and think about going back. Not for a second.",
   uz="Birinchi haftalar to'polon edi. Hamma joyga piyoda borsa bo'ladigan shaharchadan kelgandim, birdan bir tovoq spagettiga o'xshagan metro xaritasiga duch keldim. Kuniga kamida ikki marta noto'g'ri liniyaga chiqardim, bir marta adashib aeroportga borib qoldim. Hozir buni ko'zimni yumib ham qila olaman. Odamlar uyni sog'inasanmi, qaytishni o'ylaysanmi deb so'rashadi. Bir soniya ham.",
   key=["a metro map that looked like a bowl of spaghetti", "I got on the wrong line at least twice a day"],
   why="«Spagettiga o'xshagan metro xaritasi», «kuniga ikki marta noto'g'ri liniya» — avvaliga shaharda yurish chalkash (E). «Now I could do it with my eyes closed» — «at first» ni tasdiqlaydi.",
   traps=[dict(p="People ask if I miss home and think about going back. Not for a second.", o=5, why="«Qaytishni o'ylaysanmi?» — «Not for a second». Savoldagi so'zlar F ga o'xshaydi, javob esa teskari.")]),
 ],
 extra={2:"C hech kimga mos emas: 1-speaker ish uchun, 2-speaker o'qish uchun keldi («that wasn't why I came»).",
        5:"F hech kimga mos emas: 1-speaker «no intention of leaving», 3-speaker «never crossed my mind», 4-speaker «Not for a second»."}),
]

try:
    import sys as _s; _s.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from mlsp_sets2 import SETS2
    SETS += SETS2
except ImportError:
    pass

def check(S):
    keys = [s['a'] for s in S['sp']]
    assert len(set(keys)) == 4, S['id']
    unused = [i for i in range(6) if i not in keys]
    assert sorted(unused) == sorted(S['extra'].keys()), (S['id'], unused, S['extra'].keys())
    for i, s in enumerate(S['sp']):
        for k in s['key']:
            assert k in s['t'], (S['id'], i, k)
        for tr in s['traps']:
            assert tr['p'] in s['t'], (S['id'], i, tr['p'])
            assert tr['o'] != s['a'], (S['id'], i)

def main():
    os.makedirs(OUT, exist_ok=True)
    for S in SETS:
        check(S)
        T = dict(id=S['id'], v=1, order=S['order'], title=S['title'], title_uz=S['title_uz'], topic=S['topic'],
                 speed=0.95, narr=S['narr'], intro=intro(S['topic']), opts=S['opts'], opts_uz=S['opts_uz'],
                 extra={L[k]: v for k, v in S['extra'].items()},
                 speakers=[dict(n=i + 1, v=s['v'], t=s['t'], uz=s['uz'], a=s['a'], key=s['key'], why=s['why'],
                                traps=s['traps']) for i, s in enumerate(S['sp'])])
        json.dump(T, open(os.path.join(OUT, S['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('ok', S['id'], [L[s['a']] for s in S['sp']])

if __name__ == '__main__':
    main()
