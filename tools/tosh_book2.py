# WordDrop — «Tosh», ikkinchi kitob: umid → shubha → absurd → jimlik → isyon (original matn).
# Qoida: hikoya qorayadi, o'yin jazolamaydi; hazil oxirigacha quruq; oxiri umidsizlik emas, tanlov.
# Ovozlar: e Emil, q Rosa, w Otto (radio). Matni bo'sh kadr — ataylab jim ("quietday" voqeasi).
ACTS2 = [("Qo'shni tepa", "hope", 10840), ("Izlar", "tracks", 12500), ("Darvoza", "gate", 14300), ("Jimlik", "still", 16250), ("Tong", "dawn", 17950)]
B2 = [
 # ---------- VII. QO'SHNI TEPA (umid) ----------
 dict(id="again", at=10840, t="Bo'shagan eshik", p=[
  ("obj:doorstop", "I kept the school door open for a whole winter. It is steady work.", "Butun qish maktab eshigini ochiq ushlab turdim. Tinch, barqaror ish."),
  ("face:hero:calm", "Every morning he came in, said hello to the children, and looked over me at the next hill.", "U har kuni ertalab kelib, bolalar bilan salomlashar va ustimdan oshirib narigi tepaga qarardi."),
  ("road:sit:dog", "One morning he looked at me instead.", "Bir kuni ertalab esa menga qaradi."),
  ("road:push:dog", "Behind us the door closed by itself. I tried not to take it personally.", "Ortimizda eshik o'zi yopildi. Buni ko'nglimga olmaslikka harakat qildim.")]),
 dict(id="rumour", at=11000, t="Mish-mish", p=[
  ("two:vera:hero", "Vera was not surprised. She had already packed the sandwiches.", "Vera hayron bo'lmadi. Buterbrodlarni allaqachon o'rab qo'ygan ekan."),
  ("face:vera:up", "They say there is a gate on the next hill. They say the answer is there.", "Aytishlaricha, narigi tepada darvoza bor ekan. Javob o'sha yerda ekan.", "v"),
  ("face:hero:calm", "The answer to what?", "Nimaning javobi?", "h"),
  ("face:vera:calm", "She thought about it. Nobody had told her that part.", "Vera o'ylanib qoldi. Bu yog'ini unga hech kim aytmagan edi.")]),
 dict(id="sign", at=11250, t="Ikki kun", p=[
  ("obj:sign", "At the crossroads there was a sign. Gate: two days.", "Chorrahada belgi turardi. «Darvozagacha ikki kun»."),
  ("road:push:dog", "Two days! He walked faster, and so did I. Nobody asks me in these matters.", "Ikki kun! U qadamini tezlatdi, men ham. Bunday ishlarda mendan so'rashmaydi."),
  ("obj:sign", "Two days later there was another sign. Gate: two days.", "Ikki kundan keyin yana belgi chiqdi. «Darvozagacha ikki kun»."),
  ("face:hero:up", "At least it is not getting further away, he said.", "Har holda uzoqlashmayapti-ku, dedi u.")]),
 dict(id="market", at=11500, t="Bitta do'kon", p=[
  ("vista:market", "On the road there was a market. It had one stall and very high standards.", "Yo'lda bozor bor ekan. Unda bitta do'kon va juda qattiq talablar bor edi."),
  ("face:rosa:calm", "I do not sell words one by one. A word alone gets cold.", "Men so'zni donalab sotmayman. Yolg'iz so'z sovqotadi.", "q"),
  ("two:rosa:hero", "He asked for strong rain. Rosa sold him heavy rain and looked at him with pity.", "U «strong rain» so'radi. Rosa unga «heavy rain» sotdi va achinib qaradi."),
  ("face:hero:up", "In the evening it rained. It was heavy. He had the feeling that he had paid for it.", "Kechqurun yomg'ir quydi. Rostdan ham «heavy» edi. U buning pulini o'zi to'lagandek his qildi.")]),
 dict(id="spoon", at=11750, t="Bir qoshiq", p=[
  ("obj:letter", "A letter came from the café. The whole town was talking about the gate.", "Qahvaxonadan xat keldi. Butun shahar darvoza haqida gapirayotgan ekan."),
  ("face:samir:up", "Bring me a little of the answer. One spoon is enough.", "Javobdan menga ham ozgina olib keling. Bir qoshiq bo'lsa bas.", "s"),
  ("obj:notebook", "He wrote it in the notebook. Gate. Answer. One spoon.", "U daftariga yozib qo'ydi: darvoza, javob, bir qoshiq.")]),
 dict(id="radio", at=12000, t="Kechagi ob-havo", p=[
  ("obj:radio", "That night the grass said good evening. There was a radio in it.", "O'sha kecha o't-o'lan «xayrli kech» dedi. Ichida radio bor ekan."),
  ("face:otto:calm", "This is Otto, on the mountain. If you can hear me, say nothing. I cannot hear you.", "Bu Otto, tog'dan. Meni eshitayotgan bo'lsangiz, indamang. Baribir men sizni eshitmayman.", "w"),
  ("road:sit:dog:nig", "Then he read the weather for yesterday. Every word of it was correct.", "Keyin u kechagi ob-havoni o'qib berdi. Hammasi to'ppa-to'g'ri edi."),
  ("face:hero:up", "He took the radio with him. It was the first forecast he could trust.", "U radioni o'zi bilan olib ketdi. Umrida ishonsa bo'ladigan birinchi ob-havo xabari shu edi.")]),
 dict(id="seen", at=12250, t="Ertaga", p=[
  ("vista:gatefar", "And then one evening they saw it. Very small, on the top of the hill. A gate.", "Va bir oqshom ular uni ko'rishdi. Tepaning eng ustida, jajjigina. Darvoza."),
  ("face:dog:up", "The dog barked. He laughed. I think I also did something.", "It vovulladi. U kuldi. Men ham nimadir qildim, shekilli."),
  ("face:hero:up", "Tomorrow.", "Ertaga.", "h"),
  ("black", "It is a beautiful word. He had known it for years. He had never needed it so much.", "Chiroyli so'z. U buni ko'p yildan beri bilardi, lekin hech qachon bunchalik kerak bo'lmagan edi.")]),
 # ---------- VIII. IZLAR (shubha) ----------
 dict(id="snowed", at=12520, t="Ertasi kuni", p=[
  ("road:push:dog:snow", "Tomorrow came with snow. The gate was gone. The hill was gone too.", "Ertangi kun qor bilan keldi. Darvoza ko'rinmay qoldi. Tepaning o'zi ham."),
  ("face:hero:calm", "He was not worried. True things do not disappear because of the weather.", "U xavotir olmadi. Rost narsa ob-havo tufayli yo'qolib qolmaydi."),
  ("obj:stone", "I noticed that he said this twice.", "Buni ikki marta aytganini sezib qoldim.")]),
 dict(id="signs", at=12750, t="Hammasi to'g'ri", p=[
  ("obj:signs", "Now there were many signs. Gate, left. Gate, right. Gate, you have passed it.", "Endi belgilar ko'paydi. «Darvoza chapda». «Darvoza o'ngda». «Darvozadan o'tib ketdingiz»."),
  ("two:nazo:hero", "The inspector was standing between them with his stamp.", "Ularning o'rtasida nazoratchi muhri bilan turardi."),
  ("face:nazo:up", "They are all correct. I checked them myself.", "Hammasi to'g'ri. O'zim tekshirdim.", "i"),
  ("face:hero:calm", "So which way is it? The inspector looked hurt. That was a different department.", "Unda qaysi tomonga yuray? Nazoratchi xafa bo'ldi. Bu boshqa bo'limning ishi edi.")]),
 dict(id="tracks", at=13000, t="Izlar", p=[
  ("obj:footprints", "In the morning there were tracks in the snow. Two feet, four feet, and one long line.", "Ertalab qorda izlar paydo bo'libdi. Ikki oyoq, to'rt oyoq va bitta uzun chiziq."),
  ("face:hero:up", "Somebody was ahead of them. Somebody with a dog. He was so happy that he walked faster.", "Oldinda kimdir bor ekan. Yonida iti ham bor. U shunchalik quvondiki, qadamini tezlatdi."),
  ("obj:sandwich", "At noon he left half a sandwich in the snow, for the stranger.", "Tushda u notanish hamroh uchun qor ustiga yarimta buterbrod qoldirdi.")]),
 dict(id="stranger", at=13300, t="Mehribon notanish", tw=1, p=[
  ("obj:sandwich", "On the third day he found half a sandwich in the snow.", "Uchinchi kuni u qor ustida yarimta buterbrod topib oldi."),
  ("face:hero:up", "What a kind person, he said.", "Qanday mehribon odam ekan, dedi u."),
  ("face:dog:calm", "The dog looked at the sandwich. Then at him. Then, politely, at the sky.", "It buterbrodga qaradi. Keyin unga. Keyin odob bilan osmonga."),
  ("obj:footprints", "They were his own tracks. For three days he had been following himself, and enjoying the company.", "Bular uning o'z izlari edi. Uch kundan beri u o'z ortidan yurgan va hamrohidan xursand bo'lgan ekan.")]),
 dict(id="heard", at=13550, t="Bilarmiding", tw=1, p=[
  ("face:hero:push", "Did you know?", "Sen bilarmiding?", "h"),
  ("obj:stoneeye", "Of course I knew. I am round. Going in circles is the only thing I ever studied.", "Albatta bilardim. Men yumaloqman. Aylanib yurish men o'qigan yagona fan."),
  ("face:hero:calm", "But he cannot hear me. He has never heard me. I may have forgotten to mention that.", "Lekin u meni eshitmaydi. Hech qachon eshitmagan. Buni aytishni unutgan ekanman, shekilli.")]),
 dict(id="news", at=13800, t="Yangiliklar", p=[
  ("obj:radio", "In the evening there was news from the gate.", "Kechqurun darvozadan yangilik keldi."),
  ("face:otto:calm", "The gate is open. The gate is closed. We thank our listeners for both reports.", "Darvoza ochiq. Darvoza yopiq. Ikkala xabar uchun ham tinglovchilarimizga rahmat.", "w"),
  ("face:hero:calm", "He turned the radio off. It went on talking for a while, out of habit.", "U radioni o'chirdi. Radio odat bo'yicha yana biroz gapirib turdi.")]),
 dict(id="between", at=14050, t="Ikki tomon", p=[
  ("road:sit:dog:snow", "There was a place where you could see both ways. The school, very small. The hill, very large.", "Bir joydan ikkala tomon ham ko'rinar ekan. Maktab jajjigina. Tepa esa ulkan."),
  ("face:dog:calm", "The dog sat down exactly in the middle. It was the most honest position.", "It roppa-rosa o'rtaga o'tirib oldi. Eng halol fikr shu edi.")],
  ch=("U nega davom etadi?", [("Darvozaga ishonadi", "believe", ("face:hero:up", "I believe in the gate, he said. He said it quite loudly, so the gate could hear.", "«Darvozaga ishonaman», dedi u. Darvoza ham eshitsin deb, ancha baland aytdi.")), ("Ortga yo'l uzoqroq", "far", ("face:hero:calm", "The school was three days back, and there were no more sandwiches. Faith often starts like this.", "Maktab uch kunlik yo'l, buterbrod esa tugagan edi. Ishonch ko'pincha shunday boshlanadi."))])),
 # ---------- IX. DARVOZA (absurd) ----------
 dict(id="emil", at=14320, t="Toza tosh", p=[
  ("vista:plain", "Above the snow there was a flat, quiet place. A man was pushing a stone across it.", "Qordan yuqorida tekis va jimjit joy bor ekan. Bir odam u yerda tosh itarib yurardi."),
  ("obj:emptystone", "There was not one word on his stone. It was as clean as a plate.", "Uning toshida bitta ham so'z yo'q edi. Likopchadek top-toza."),
  ("face:emil:sad", "Thirty years. Please do not touch it. It is very heavy.", "O'ttiz yil. Iltimos, tegmang. Juda og'ir.", "e")]),
 dict(id="weight", at=14570, t="Og'irligi", tw=1, p=[
  ("road:sit:dog:nig", "When the man was asleep, my friend got up and lifted the empty stone.", "U odam uxlaganda, do'stim turib bo'sh toshni ko'tarib ko'rdi."),
  ("obj:emptystone", "With one hand. It weighed about as much as a hat.", "Bir qo'llab. Og'irligi bir shlyapachalik ekan."),
  ("face:emil:sad", "A full one is easy. You always know what you are carrying.", "To'la tosh oson. Nimani ko'tarib yurganingni bilasan.", "e"),
  ("face:hero:calm", "He had not been asleep. My friend put it down very slowly, with both hands.", "U uxlamagan ekan. Do'stim toshni ikki qo'llab, juda sekin joyiga qo'ydi.")]),
 dict(id="saved", at=14820, t="Asrab qo'yilgan", p=[
  ("face:hero:calm", "Where are your words?", "So'zlaringiz qani?", "h"),
  ("face:emil:calm", "I was saving them for something important.", "Muhim bir gap uchun asrab yurgan edim.", "e"),
  ("obj:emptystone", "He had saved them so well that he had never said one. Words are like bread about this.", "Shunchalik asraganki, birortasini ham aytmagan. So'z esa bu borada nonga o'xshaydi."),
  ("two:emil:hero", "So my friend said one of ours out loud, and the man repeated it. It was terrible. We were all very moved.", "Shunda do'stim biznikilardan birini ovoz chiqarib aytdi, u takrorladi. Juda yomon chiqdi. Hammamiz ta'sirlandik.")]),
 dict(id="queue", at=15070, t="Navbat", p=[
  ("obj:ticket", "Near the top there was a machine that gave out numbers. His was four thousand eight hundred and twelve.", "Tepaga yaqin joyda navbat raqami beradigan apparat turardi. Unga 4812 tushdi."),
  ("road:sit:dog", "There was nobody else on the hill. He waited for his turn anyway.", "Tepada boshqa hech kim yo'q edi. U baribir navbatini kutdi."),
  ("face:dog:up", "At six o'clock they called the dog.", "Soat oltida itni chaqirishdi.")]),
 dict(id="gate", at=15320, t="Darvoza", tw=1, p=[
  ("vista:gate", "And there it was. The gate. Tall, old, and beautifully painted.", "Mana u. Darvoza. Baland, qadimiy, chiroyli bo'yalgan."),
  ("vista:gateside", "There was no wall.", "Devor yo'q edi."),
  ("face:hero:calm", "He walked around it. It took eleven steps. He walked around it again, in case he had missed something.", "U darvozani aylanib chiqdi. O'n bir qadam. Biror narsa ko'zdan qochgandir deb, yana bir aylandi."),
  ("face:dog:calm", "The dog went through it, came back, and had nothing to report.", "It darvozadan o'tib, qaytib keldi. Aytadigan yangiligi yo'q edi.")]),
 dict(id="behind", at=15500, t="Savol va javob", p=[
  ("two:emil:hero", "The man with the empty stone was sitting beside it, as if he worked there.", "Toshi bo'sh odam xuddi shu yerda ishlaydigandek darvoza yonida o'tirardi."),
  ("face:hero:calm", "What is behind the gate?", "Darvoza ortida nima bor?", "h"),
  ("face:emil:calm", "The other side of the gate.", "Darvozaning narigi tomoni.", "e"),
  ("face:hero:up", "He thanked him. It was the most honest answer he had heard all year.", "U rahmat aytdi. Bu yil eshitgan eng halol javobi shu edi.")]),
 dict(id="expert", at=15720, t="Tajribali mutaxassis", p=[
  ("vista:gate", "The wind kept closing the gate. He looked around for something heavy.", "Shamol darvozani yopaverdi. U atrofdan og'irroq narsa qidirdi."),
  ("obj:stone", "I have experience in this field.", "Bu sohada tajribam bor."),
  ("vista:gatestone", "So I stood on a hill without a wall and held open a door to nowhere. I have never done better work.", "Shunday qilib, devorsiz tepada hech qayoqqa olib bormaydigan eshikni ochiq ushlab turdim. Bundan zo'r ishlamagan edim.")]),
 dict(id="writer", at=15960, t="Dastxat", tw=1, p=[
  ("obj:sign", "There was writing on the back of the gate. It was the same hand as on all the signs.", "Darvozaning orqasida yozuv bor ekan. Hamma belgilardagi o'sha dastxat."),
  ("face:emil:sad", "Yes. I wrote them. I built the gate too.", "Ha. Men yozganman. Darvozani ham men qurganman.", "e"),
  ("face:emil:calm", "I told one person that the answer was here. I thought somebody might come.", "Bir odamga javob shu yerda, deb aytgandim. Balki kimdir kelar, deb o'yladim.", "e"),
  ("two:emil:hero", "There was no answer. There was a man who wanted company. It had worked. It had only taken thirty years.", "Javob yo'q ekan. Hamroh istagan bir odam bor ekan. Rejasi ish beribdi. Atigi o'ttiz yil ketibdi, xolos.")]),
 # ---------- X. JIMLIK (bo'shliq) ----------
 dict(id="after", at=16270, t="Soat o'n", p=[
  ("road:sit:dog", "The next day there was nowhere to go. The weather was lovely. That did not help.", "Ertasiga boradigan joy qolmadi. Havo ajoyib edi. Bu ham yordam bermadi."),
  ("obj:notebook", "He opened the notebook. Gate. Answer. One spoon. He crossed out two of them.", "Daftarini ochdi: darvoza, javob, bir qoshiq. Ikkitasini o'chirdi."),
  ("road:push:dog", "Then he went on pushing, because it was ten o'clock.", "Keyin toshni itarishda davom etdi, chunki soat o'n bo'lgan edi.")]),
 dict(id="closed", at=16500, t="Hozir qaytaman", p=[
  ("obj:closed", "The market was closed. A card said: Back soon. Under it there was an older card. Back soon.", "Bozor yopiq edi. Qog'ozda «Hozir qaytaman» deb yozilgan. Tagida eskirog'i bor: «Hozir qaytaman»."),
  ("obj:nest", "Arsen did not come on Tuesday. Nothing was stolen.", "Seshanba kuni Arsen kelmadi. Hech narsa o'g'irlanmadi."),
  ("face:hero:sad", "He left one word out on a rock, just in case.", "U har ehtimolga qarshi bitta so'zni tosh ustida qoldirdi.")]),
 dict(id="noweather", at=16720, t="Efir", p=[
  ("obj:radio", "This is Otto. There is no weather today.", "Bu Otto. Bugun ob-havo yo'q.", "w"),
  ("road:sit:dog:nig", "After that the radio was only a box.", "Shundan keyin radio oddiy qutiga aylandi.")]),
 dict(id="hill", at=16930, t="Tepa", p=[
  ("road:push:dog", "Hill.", "Tepa."),
  ("obj:stone", "Stone.", "Tosh."),
  ("face:hero:calm", "Man.", "Odam."),
  ("face:dog:calm", "Dog.", "It.")]),
 dict(id="quietday", at=17130, t="", p=[
  ("road:push:dog", "", ""), ("vista:plain", "", ""), ("face:hero:sad", "", ""), ("road:sit:dog:nig", "", "")]),
 dict(id="nodog", at=17330, t="It yo'q", p=[
  ("road:sit", "In the morning the dog was gone.", "Ertalab it yo'q edi."),
  ("face:hero:sad", "He did not call it. Of course, he thought.", "U chaqirmadi ham. «Tushunarli», deb o'yladi."),
  ("face:dog:up", "In the evening it came back, wet, with a stick. It had been swimming. Not everything is a sign.", "Kechqurun it qaytib keldi, usti ho'l, og'zida tayoq. Cho'milgani borgan ekan. Hamma narsa ham belgi emas.")]),
 dict(id="kept", at=17530, t="Qolgan narsa", tw=1, p=[
  ("road:sit:dog:nig", "That night he could not remember why he had started. Not the café. Not the photograph. Not the gate.", "O'sha kecha u nega yo'lga chiqqanini eslay olmadi. Qahvaxonani ham, suratni ham, darvozani ham."),
  ("face:hero:calm", "So he said a word. The first one on me. Then the next one.", "Shunda u bitta so'z aytdi. Mendagi birinchisini. Keyin keyingisini."),
  ("obj:stone", "He said all of them. He had not lost one. I had not noticed. I was busy being sad.", "Hammasini aytib chiqdi. Birortasini ham yo'qotmagan ekan. Men sezmabman, xafa bo'lish bilan band edim."),
  ("black", "The meaning had gone, and the words had stayed. It was a strange thing to have. It was not nothing.", "Ma'no ketgan, so'zlar qolgan edi. G'alati boylik. Lekin hech narsa emas edi, deb bo'lmaydi.")]),
 dict(id="window", at=17740, t="Deraza", p=[
  ("obj:lamp", "Far below, a light went on and off. Long, short, long.", "Juda pastda chiroq yonib o'chdi. Uzun, qisqa, uzun."),
  ("face:nino:calm", "It was Nino. He was cleaning the lighthouse window. It meant nothing at all.", "Bu Nino edi. Mayoqning derazasini artayotgan ekan. Buning hech qanday ma'nosi yo'q edi."),
  ("face:hero:up", "He waved back anyway. That is how it started again.", "U baribir qo'l silkidi. Hammasi yana shundan boshlandi.")]),
 # ---------- XI. TONG (isyon) ----------
 dict(id="morning", at=17970, t="Ertalab", tw=1, p=[
  ("road:sit:dog:eve", "He woke before the sun. Nobody was waiting for him anywhere.", "U quyoshdan oldin uyg'ondi. Uni hech qayerda hech kim kutmayotgan edi."),
  ("face:hero:calm", "There was no gate, no answer, and no sandwich. He checked all three.", "Darvoza ham, javob ham, buterbrod ham yo'q edi. Uchalasini tekshirib ko'rdi."),
  ("road:push:dog", "Then he stood up and put his shoulder to me.", "Keyin turdi-yu, yelkasini menga tiradi."),
  ("obj:stoneeye", "I waited for the reason. There was none. He was whistling.", "Men sababini kutdim. Sabab yo'q edi. U hushtak chalardi.")]),
 dict(id="reason", at=18200, t="Sabab", p=[
  ("two:nazo:hero", "The inspector arrived with form 27 B. There was one line left on it. Reason.", "Nazoratchi 27-B blankasi bilan keldi. Unda bitta qator qolgan edi: «Sabab»."),
  ("face:nazo:calm", "You must write something. I cannot stamp an empty line.", "Biror narsa yozishingiz kerak. Bo'sh qatorga muhr bosolmayman.", "i")],
  ch=("Sababi nima?", [("Sabab yo'q", "none", ("face:nazo:up", "No reason, he wrote. The inspector read it three times. Then he asked if he could borrow the pen.", "«Sabab yo'q», deb yozdi u. Nazoratchi uch marta o'qib chiqdi. Keyin qalamini berib turishni so'radi.")), ("O'zim xohladim", "want", ("face:nazo:up", "Because I want to. There was no box for that. The inspector looked around, and drew one.", "«O'zim xohladim». Bunga katak ko'zda tutilmagan ekan. Nazoratchi atrofga qarab olib, o'zi chizib qo'ydi.")), ("Chunki seshanba", "tuesday", ("face:nazo:up", "Because it is Tuesday. It was Friday. The inspector stamped it with real pleasure.", "«Chunki bugun seshanba». Kun juma edi. Nazoratchi zavq bilan muhr bosdi."))])),
 dict(id="oneword", at=18440, t="Bitta so'z", p=[
  ("obj:onestone", "On the quiet plain Emil was pushing his stone. There were words on it now.", "Jimjit tekislikda Emil toshini itarib yurardi. Endi unda so'zlar bor edi."),
  ("face:emil:up", "It is much heavier. I have never been so comfortable.", "Ancha og'irlashdi. Umrimda bunchalik yengil tortmagan edim.", "e"),
  ("obj:sign3", "He had taken down his signs. All but one. Gate: two days. Nothing there. Come anyway.", "U belgilarini olib tashlabdi. Bittasi qolibdi: «Darvozagacha ikki kun. U yerda hech narsa yo'q. Baribir keling».")]),
 dict(id="lunch", at=18660, t="Tushlik", p=[
  ("face:rosa:up", "I went out to buy bread. Did something happen?", "Nonga chiqqan edim. Biror narsa bo'ldimi?", "q"),
  ("obj:radio", "Good evening. This is Otto. It was the battery.", "Xayrli kech. Bu Otto. Batareyasi tugagan ekan.", "w"),
  ("face:hero:up", "The world had not ended. It had gone to lunch.", "Dunyo tugamagan ekan. Tushlikka chiqqan ekan.")]),
 dict(id="emptyspoon", at=18880, t="Javob", p=[
  ("obj:spoon", "He sent Samir the spoon. It was empty. He had washed it first.", "U Samirga qoshiqni jo'natdi. Ichi bo'sh. Avval yuvib qo'ygan edi."),
  ("face:samir:up", "Exactly what I thought.", "Xuddi o'zim o'ylagandek.", "s"),
  ("obj:cup", "He put it on the wall, next to the glass that is always waiting for somebody.", "U qoshiqni devor ustiga, doim kimnidir kutib turadigan piyola yoniga qo'yib qo'ydi.")]),
 dict(id="happy", at=19100, t="Baxtlimi", p=[
  ("obj:stoneeye", "People ask me if he is happy. I am a stone. Mostly I see his hands.", "Mendan uni baxtlimi, deb so'rashadi. Men toshman. Ko'pincha faqat qo'llarini ko'raman."),
  ("obj:hand", "They are warm. Every morning they come back. I do not know a better word for it.", "Ular iliq. Har kuni ertalab qaytib keladi. Buning boshqa nomini bilmayman."),
  ("face:dog:up", "I asked the dog too. The dog had no time for the question.", "Itdan ham so'radim. Uning bunday savolga vaqti yo'q ekan.")]),
 dict(id="run", at=19340, t="Yana ertaga", tw=1, p=[
  ("road:push:dog", "This evening we came to the top of the hill. There was nothing there at all.", "Bugun kechqurun tepaning ustiga chiqdik. U yerda umuman hech narsa yo'q edi."),
  ("face:hero:up", "He looked very pleased. Then he let me go. On purpose.", "U juda mamnun ko'rindi. Keyin meni qo'yib yubordi. Ataylab."),
  ("vista:run", "I rolled past the gate and past the signs, and behind me I heard feet. First two, then four. They were racing me.", "Darvoza yonidan, belgilar yonidan dumalab o'tdim. Ortimdan qadam tovushi keldi. Avval ikkita, keyin to'rtta oyoq. Men bilan quvlashmachoq o'ynashardi."),
  ("face:hero:up", "Tomorrow.", "Ertaga.", "h"),
  ("black", "This time he did not need the word. He just liked it.", "Bu safar unga bu so'z kerak emas edi. Shunchaki yoqardi.")]),
]
E2 = [
 ("hope", "vista:village", "A woman gave them directions to the gate. Then she asked them where she was.", "Bir ayol ularga darvoza yo'lini tushuntirdi. Keyin o'zi qayerda turganini so'radi."),
 ("hope", "face:dog:up", "Argos made a friend. It was a fence. They parted as equals.", "Argos do'st orttirdi. Devor bilan. Ular teng holda xayrlashishdi."),
 ("hope", "obj:sign", "He practised how he would open the gate. Slowly, he decided. With the left hand.", "U darvozani qanday ochishini mashq qildi. Sekin, deb qaror qildi. Chap qo'l bilan."),
 ("hope", "road:push:dog", "A cloud looked exactly like an answer. Then it looked like a duck.", "Bir bulut xuddi javobga o'xshardi. Keyin o'rdakka o'xshab qoldi."),
 ("hope", "face:rosa:up", "Today only: fast food and quick meals. Never the other way round.", "Faqat bugun: «fast food» va «quick meal». Hech qachon teskarisi emas.", "q"),
 ("tracks", "road:push:dog:snow", "A snowman stood by the road with a map. He was holding it upside down.", "Yo'l bo'yida qorbobo xarita ushlab turardi. Teskari ushlagan ekan."),
 ("tracks", "face:otto:calm", "And now a minute of silence. We had one left over.", "Endi esa bir daqiqa sukut. Bittasi ortib qolgan ekan.", "w"),
 ("tracks", "face:hero:sleep", "He dreamed of the gate. In the dream he had the wrong shoes.", "Tushida darvozani ko'rdi. Tushida poyabzali mos emas ekan."),
 ("tracks", "vista:pass", "He shouted: Is anybody there? The echo said: Who is asking?", "U «Kim bor?» deb qichqirdi. Aks sado «Kim so'rayapti?» dedi."),
 ("tracks", "obj:door", "They passed the same hut again. The card still said: Back in five minutes.", "Yana o'sha kulba oldidan o'tishdi. Qog'ozda hali ham «Besh daqiqada qaytaman» deb turardi."),
 ("gate", "obj:ticket", "He kept the ticket. One day it may be his turn.", "U navbat qog'ozini saqlab qo'ydi. Bir kun navbati kelib qolar."),
 ("gate", "vista:gate", "Somebody had left a doormat in front of the gate. Welcome, it said, to nobody.", "Darvoza oldiga kimdir oyoq artgich tashlab qo'yibdi. «Xush kelibsiz» deb yozilgan. Hech kim kelmagan."),
 ("gate", "face:emil:calm", "On Sundays I push it the other way. For a change.", "Yakshanba kunlari teskari tomonga itaraman. Dam olish uchun.", "e"),
 ("gate", "face:dog:calm", "The dog dug a hole, looked into it, and filled it again. Nobody asked.", "It chuqur kovladi, ichiga qaradi va yana ko'mib qo'ydi. Hech kim so'ramadi."),
 ("gate", "face:nazo:up", "The gate has no number. Without a number I cannot say that it is not here.", "Darvozaning raqami yo'q. Raqamsiz uni yo'q deb ham ayta olmayman.", "i"),
 ("still", "road:push:dog", "Wind.", "Shamol."),
 ("still", "obj:cup", "Cold tea.", "Sovuq choy."),
 ("still", "vista:plain", "Nobody.", "Hech kim."),
 ("still", "face:dog:calm", "The dog yawned. It was the event of the day.", "It esnadi. Kunning asosiy voqeasi shu bo'ldi."),
 ("dawn", "face:hero:up", "He whistled again. The wind has decided to forgive him.", "U yana hushtak chaldi. Shamol uni kechirishga qaror qilibdi."),
 ("dawn", "road:push:dog", "The snail came past again, in the other direction. They nodded to each other.", "O'sha shilliqqurt yana o'tib qoldi, bu safar teskari tomonga. Ular bosh irg'ashdi."),
 ("dawn", "face:vera:up", "Did you find the answer? No, he said. She gave him an apple.", "Javobni topdingizmi? Yo'q, dedi u. Vera unga olma berdi."),
 ("dawn", "obj:pebble", "There was a pebble in his shoe. He decided to keep it.", "Poyabzaliga mayda tosh kiribdi. U uni olib tashlamaslikka qaror qildi."),
 ("dawn", "face:emil:up", "Today I said a word to a bird. It said one back. We are both beginners.", "Bugun qushga bitta so'z aytdim. U ham bittasini aytdi. Ikkalamiz ham boshlovchimiz.", "e"),
]
