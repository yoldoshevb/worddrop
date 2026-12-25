# WordDrop — «Tosh»: asosiy takrorlash o'yinining hikoyasi (original matn).
# Hikoyachi inglizcha (Kokoro), o'zbekchasi komiks yozuvida. python3 tools/tosh_story.py → fronted/tosh1/story.v3.json
# Kadr: (rasm, inglizcha, o'zbekcha[, ovoz]). Ovoz: n hikoyachi, s Samir, v Vera, i nazoratchi, a Arsen, r Remi, m Mila, l Leo, t Teo, o Nino, c bola, h qahramon.
# at — balandlik (m). tw=1 — burilish. ch — tanlov: [matn, natija kaliti, oqibat kadri].
ACTS = [("Shahar", "town", 0), ("Zaytunzor", "olive", 900), ("Cho'l", "desert", 2400), ("Dovon", "snow", 4300), ("Bulut ustida", "cloud", 6500), ("Narigi yonbag'ir", "down", 8400)]
B = [
 # ---------- I. SHAHAR ----------
 dict(id="start", at=0, t="Birinchi kun", p=[
  ("road:push", "Every morning, a man pushes a stone up a hill.", "Har kuni ertalab bir odam toshni toqqa itaradi."),
  ("face:hero:calm", "He never asked why. That was the first thing I liked about him.", "U nega deb so'ramagan. Uning menga yoqqan birinchi jihati shu edi."),
  ("obj:stone", "There are words on the stone. Each word he remembers makes it a little lighter.", "Toshda so'zlar bor. U eslagan har bir so'z toshni sal yengillashtiradi.")]),
 dict(id="dog", at=60, t="It", p=[
  ("road:sit:dogahead", "Sixty metres up, a dog was sitting in the road.", "Oltmishinchi metrda yo'lda bir it o'tirgan edi."),
  ("face:dog:calm", "The dog looked at him.", "It unga qaradi."),
  ("face:hero:up", "He looked at the dog. Nobody said anything.", "U itga qaradi. Hech kim hech narsa demadi."),
  ("road:push:dog", "Now there were two of them. Well. One man and one dog.", "Endi ular ikkita. To'g'rirog'i, bir odam va bir it.")], g="dog"),
 dict(id="cafe", at=150, t="Qahvaxona", p=[
  ("two:samir:hero", "The café owner put a glass of tea on the wall without being asked.", "Qahvaxona egasi so'ramasdan devor ustiga bir piyola choy qo'ydi."),
  ("face:samir:up", "The usual?", "Har doimgidekmi?", "s"),
  ("face:hero:up", "He had never been here before in his life.", "U bu yerga umrida birinchi marta kelishi edi.")]),
 dict(id="chalk", at=260, t="Bo'r", p=[
  ("obj:chalk", "Every night someone wrote new words on the stone. In chalk. In a neat hand.", "Har kecha kimdir toshga yangi so'zlar yozib ketardi. Bo'rda. Chiroyli xat bilan."),
  ("road:sit:dog:nig", "So one night he decided not to sleep, and to catch them.", "Shuning uchun bir kecha u uxlamay, o'sha odamni tutishga qaror qildi."),
  ("face:hero:sleep", "He was asleep in four minutes.", "To'rt daqiqada uxlab qoldi.")]),
 dict(id="inspector1", at=380, t="Nazoratchi", p=[
  ("two:nazo:hero", "On the fourth day a man in a grey coat was waiting beside a very small table.", "To'rtinchi kuni kichkinagina stol yonida kulrang paltoli odam kutib turardi."),
  ("face:nazo:calm", "Do you have permission to push that uphill?", "Buni tepaga itarishga ruxsatnomangiz bormi?", "i"),
  ("obj:form", "The form had forty questions. The first was: Why? The other thirty-nine were also: Why?", "Anketada qirqta savol bor edi. Birinchisi: Nega? Qolgan o'ttiz to'qqiztasi ham: Nega?")]),
 dict(id="photo", at=560, t="Surat", tw=1, p=[
  ("two:samir:hero", "He went back down to pay for the tea. The owner was cleaning a frame.", "U choy pulini bergani pastga qaytdi. Qahvaxona egasi ramkani artayotgan edi."),
  ("obj:photo", "In the photograph there was a man with a stone. The same shirt. The same stone. The same dog.", "Suratda toshi bor bir odam turardi. O'sha ko'ylak. O'sha tosh. O'sha it."),
  ("face:samir:sad", "You asked me to keep it for you. Ten years ago.", "Buni saqlab qo'yishimni o'zingiz so'ragansiz. O'n yil oldin.", "s"),
  ("black", "He did not remember ten years ago.", "U o'n yil oldingi hech narsani eslay olmadi.")]),
 dict(id="leavetown", at=760, t="Oxirgi uy", p=[
  ("vista:town", "From here the town was the size of a hand. He could cover it with his thumb.", "Bu yerdan shahar kaftdek ko'rinardi. Uni bosh barmoq bilan yopsa bo'lardi."),
  ("two:hero:kid", "At the last house a boy asked if the stone was heavy.", "Oxirgi uy oldida bir bola tosh og'irmi, deb so'radi."),
  ("face:hero:calm", "Only the parts I forget.", "Faqat unutgan joylarim.", "h")]),
 # ---------- II. ZAYTUNZOR ----------
 dict(id="olive", at=900, t="Zaytunzor", p=[
  ("road:push:dog", "After the last house came the olive trees. They were older than the road, and they knew it.", "Oxirgi uydan keyin zaytun daraxtlari boshlandi. Ular yo'ldan ham keksa edi va buni bilardi."),
  ("face:dog:calm", "The dog needed a name. A dog cannot be called Dog forever.", "Itga ism kerak edi. It umrbod «It» deb atalmaydi."),
  ("face:hero:up", "Argos, he said. And the dog came, as if it had been waiting for years.", "«Argos», dedi u. It yugurib keldi, go'yo yillab shuni kutgandek.", "n", "r1")]),
 dict(id="rain", at=1120, t="Yomg'ir", p=[
  ("road:push:dog:rain", "It rained for three days. Rain does nothing to stone. It takes about ten thousand years.", "Uch kun yomg'ir yog'di. Yomg'ir toshga hech narsa qilolmaydi. Buning uchun o'n ming yilcha kerak."),
  ("obj:chalk", "But it washed the chalk away. Every word.", "Lekin bo'rni yuvib ketdi. Bitta ham so'z qolmadi."),
  ("face:hero:push", "So he said them aloud instead, one by one, all the way up.", "Shunda u so'zlarni birma-bir, ovoz chiqarib aytib chiqdi. Yo'l bo'yi.")]),
 dict(id="keeper", at=1330, t="Nino", p=[
  ("two:nino:hero", "There was a lighthouse in the olive grove. A boy was polishing the glass with his sleeve.", "Zaytunzor o'rtasida mayoq bor edi. Bir bola uning oynasini yengi bilan artardi.", "n", "r3"),
  ("face:nino:up", "Ships? No, no. It is for people. People are much worse at finding their way.", "Kemalarmi? Yo'q, yo'q. Bu odamlar uchun. Ular yo'lni ancha yomonroq topadi.", "o", "r4"),
  ("obj:lamp", "His name was Nino. He gave them an old lamp. Point it at someone, he said, and wait.", "Uning ismi Nino edi. U eski chiroq berdi. Buni birovga qaratgin-u, kut, dedi.", "n", "r5")], g="lamp"),
 dict(id="nightwriter", at=1700, t="Kim yozadi", tw=1, p=[
  ("road:sit:dog:nig", "Argos does not sleep much. So I know what he saw that night.", "Argos kam uxlaydi. Shuning uchun men o'sha kecha u nimani ko'rganini bilaman.", "n", "r2"),
  ("face:dog:up", "Someone stood up in the dark, took the chalk and began to write.", "Qorong'ida kimdir o'rnidan turdi, bo'rni oldi va yoza boshladi."),
  ("obj:hand", "Slowly. Carefully. With his eyes closed.", "Sekin. Ehtiyotkorlik bilan. Ko'zi yumuq holda."),
  ("face:hero:sleep", "It was him. It had always been him.", "Bu uning o'zi edi. Har doim uning o'zi bo'lgan.")]),
 dict(id="bridge", at=1960, t="Ko'prik", p=[
  ("road:push:dog:eve", "The bridge was built for goats and one optimistic horse.", "Ko'prik echkilar va bitta umidvor ot uchun qurilgan edi."),
  ("face:hero:push", "Halfway across, something cracked. He stopped breathing. So did I.", "O'rtasiga yetganda nimadir qarsilladi. U nafasini ichiga yutdi. Men ham."),
  ("face:dog:calm", "It was the dog. He had found a biscuit.", "Bu it ekan. Pechenye topib olgan.")]),
 dict(id="inspector2", at=2180, t="Ruxsatnoma", p=[
  ("two:nazo:hero", "The grey coat was there again. The table was slightly smaller.", "Kulrang palto yana shu yerda edi. Stoli bir oz kichrayibdi."),
  ("face:nazo:calm", "Your form is incomplete. You did not answer question one.", "Anketangiz to'liq emas. Birinchi savolga javob bermagansiz.", "i"),
  ("obj:form", "He looked at the word for a long time.", "U o'sha bitta so'zga uzoq qarab qoldi.")],
  ch=("Nima deb yozsin?", [("«Chunki pastda allaqachon bo'lganman»", "honest", ("face:nazo:up", "The inspector read it twice. Then he stamped it. I think he almost smiled.", "Nazoratchi uni ikki marta o'qidi. Keyin muhr bosdi. Nazarimda, sal qoldi jilmayishiga.")), ("Anketadan qayiqcha yasab beradi", "boat", ("obj:boat", "It was a very good boat. The inspector kept it. He said it was evidence.", "Qayiqcha juda zo'r chiqdi. Nazoratchi uni olib qo'ydi. Ashyoviy dalil ekan."))])),
 # ---------- III. CHO'L ----------
 dict(id="desert", at=2400, t="Tekislik", p=[
  ("vista:desert", "Then the trees gave up.", "Keyin daraxtlar taslim bo'ldi."),
  ("road:push:dog", "In a desert there is nothing between you and what you are thinking. That is the difficulty.", "Cho'lda siz bilan o'yingiz orasida hech narsa bo'lmaydi. Qiyinligi ham shunda.")]),
 dict(id="ridge", at=2620, t="Chiroq", p=[
  ("vista:ridge", "On the other side of the valley there was another road. And on that road, something moved.", "Vodiyning narigi tomonida yana bir yo'l bor edi. Va o'sha yo'lda nimadir qimirladi."),
  ("obj:lamp", "He pointed the old lamp and waited.", "U eski chiroqni qaratdi va kutdi."),
  ("vista:ridgelight", "Two short lights came back.", "Javoban ikkita qisqa nur keldi.")]),
 dict(id="vera", at=2900, t="Uning toshi", tw=1, p=[
  ("face:vera:calm", "Her name was Vera. She pushed a stone too. They talked with light, one letter at a time.", "Uning ismi Vera edi. U ham tosh itarardi. Ular nur bilan gaplashardi, harfma-harf."),
  ("obj:stone2", "He asked what was written on hers.", "U Veraning toshida nima yozilganini so'radi."),
  ("face:vera:up", "Strange words. I never learned them. They just appear.", "G'alati so'zlar. Men ularni o'rganmaganman. O'zi paydo bo'ladi.", "v"),
  ("face:hero:sad", "He knew every one of them. They were the words he had forgotten.", "U hammasini tanidi. Bular uning o'zi unutgan so'zlar edi.")], g="vera"),
 dict(id="ruins", at=3150, t="Kutubxona", p=[
  ("road:push:dog:eve", "They slept in a library with no roof and no books. Only shelves, and a sign asking for silence.", "Ular tomsiz va kitobsiz kutubxonada tunashdi. Faqat javonlar va jimlik so'ragan yozuv qolgan edi."),
  ("obj:notebook", "On the lowest shelf there was one notebook. It was not old. That was the strange part.", "Eng pastki javonda bitta daftar turardi. U eski emas edi. G'alati joyi ham shu.")], g="notebook"),
 dict(id="page1", at=3400, t="Birinchi sahifa", p=[
  ("obj:notebook", "Every page was a list of words. After each word, a date.", "Har sahifada so'zlar ro'yxati. Har so'zdan keyin sana."),
  ("face:hero:up", "Somebody had counted the days between forgetting and remembering. One. Three. Seven. Twenty-one.", "Kimdir unutish va eslash orasidagi kunlarni sanagan ekan. Bir. Uch. Yetti. Yigirma bir."),
  ("face:dog:calm", "The dog smelled the notebook and wagged his tail. He knew the owner.", "It daftarni hidladi-yu, dumini likillatdi. Egasini taniydi.")]),
 dict(id="storm", at=3680, t="Bo'ron", p=[
  ("road:push:dog:wind", "The wind in the desert has only one opinion, and repeats it.", "Cho'l shamolining fikri bitta, u shuni qaytaraveradi."),
  ("face:hero:push", "For one night he could not see the stone he was pushing. He pushed it anyway.", "Bir kecha u itarayotgan toshini ko'rmadi. Baribir itardi."),
  ("vista:ridgelight", "Across the valley, two short lights. Still here. He answered. Still here.", "Vodiy ortidan ikkita qisqa nur: «shu yerdaman». U javob berdi: «men ham».")]),
 dict(id="inspector3", at=3950, t="Devor", tw=1, p=[
  ("two:nazo:hero", "This time the inspector had no table. He sat with his back against a wall.", "Bu safar nazoratchining stoli yo'q edi. U devorga suyanib o'tirardi."),
  ("face:nazo:sad", "I wanted to see if anyone would answer honestly. I never could.", "Kimdir rostini aytarmikan, deb ko'rmoqchi edim. O'zim hech qachon aytolmaganman.", "i"),
  ("obj:wall", "It was not a wall. It was a stone, bigger than a house, with grass on top. He had stopped eleven years ago.", "Bu devor emas ekan. Uydan katta tosh ekan, usti o't bosgan. U o'n bir yil oldin to'xtagan."),
  ("face:hero:calm", "How many words was it, when you stopped?", "To'xtaganingizda nechta so'z edi?", "h")]),
 dict(id="onehand", at=4150, t="Bitta so'z", p=[
  ("two:hero:nazo", "They sat until morning and remembered one word together. Only one.", "Ular tonggacha o'tirib, birga bitta so'zni eslashdi. Atigi bitta."),
  ("obj:wall", "The great stone moved by the width of a finger.", "Ulkan tosh bir barmoq eniga siljidi."),
  ("face:nazo:up", "The inspector took off his grey coat. He said it was getting warm.", "Nazoratchi kulrang paltosini yechdi. Kun isib ketdi, dedi.")]),
 # ---------- IV. DOVON ----------
 dict(id="snow", at=4300, t="Qor", p=[
  ("vista:pass", "The first snow was so quiet that he heard himself think in two languages.", "Birinchi qor shunchalik jim yog'diki, u o'zining ikki tilda o'ylayotganini eshitdi."),
  ("road:push:dog:snow", "The dog had never seen snow. He tried to eat all of it.", "It umrida qor ko'rmagan ekan. Hammasini yeb qo'ymoqchi bo'ldi.")]),
 dict(id="hut", at=4560, t="Kulba", p=[
  ("obj:door", "Under the pass there was a hut. The door had been painted recently, in his favourite colour.", "Dovon ostida kulba bor edi. Eshigi yaqinda bo'yalgan, uning sevimli rangida."),
  ("face:hero:up", "Inside: one bed, one cup, and a hook at exactly his height.", "Ichkarida bitta karavot, bitta piyola va roppa-rosa uning bo'yiga mos ilgich."),
  ("obj:cup", "The cup was still warm.", "Piyola hali issiq edi.")]),
 dict(id="page2", at=4850, t="Oxirgi sahifa", p=[
  ("obj:notebook", "He read the notebook from the end. The last page had no list. Only one sentence.", "U daftarni oxiridan o'qidi. Oxirgi sahifada ro'yxat yo'q, faqat bitta gap bor edi."),
  ("black", "If you are reading this, you have forgotten again. Good. Start from the beginning.", "«Buni o'qiyotgan bo'lsang, yana unutibsan. Yaxshi. Boshidan boshla.»"),
  ("obj:name", "Under it there was a name.", "Ostida ism yozilgan edi.")]),
 dict(id="avalanche", at=5120, t="Gumburlash", p=[
  ("road:push:dog:snow", "The mountain cleared its throat.", "Tog' tomog'ini qirib qo'ydi."),
  ("face:dog:up", "The dog understood first.", "Birinchi bo'lib it tushundi."),
  ("obj:stone", "They hid behind the stone. For eleven minutes the heaviest thing in his life was the only thing that saved it.", "Ular tosh ortiga yashirinishdi. O'n bir daqiqa davomida hayotidagi eng og'ir narsa uning hayotini saqlab turdi.")]),
 dict(id="iamstone", at=5500, t="Tan olish", tw=1, p=[
  ("road:sit:dog:nig", "I should have told you this earlier.", "Buni sizga oldinroq aytishim kerak edi."),
  ("obj:stone", "You never asked who was speaking. Neither did he.", "Kim gapirayotganini hech so'ramadingiz. U ham so'ramagan."),
  ("black", "I know how he breathes, because he breathes against me. I know his hands better than he does.", "Men uning nafasini bilaman, chunki u menga suyanib nafas oladi. Qo'llarini o'zidan yaxshiroq bilaman."),
  ("obj:stoneeye", "I am the stone.", "Men toshman.")]),
 dict(id="stonetalk", at=5760, t="Mening tomonim", p=[
  ("road:push:dog:snow", "People think I want to roll down. I do not want anything. It is only what happens when he stops thinking of me.", "Odamlar meni pastga dumalashni xohlaydi, deb o'ylaydi. Men hech narsa xohlamayman. U meni o'ylamay qo'ysa, shunday bo'ladi, xolos."),
  ("face:hero:calm", "Last night he put his hand on me and said good night. Nobody had ever done that.", "Kecha u menga qo'lini qo'yib, xayrli tun, dedi. Hech kim bunday qilmagan edi."),
  ("obj:hand", "I did not know what to do. So I stayed exactly where I was. He slept very well.", "Nima qilishni bilmadim. Shuning uchun joyimdan qimirlamadim. U juda yaxshi uxladi.")]),
 dict(id="silence", at=6050, t="Javob yo'q", p=[
  ("vista:ridge", "For six nights there was no light across the valley.", "Olti kecha vodiy ortidan nur kelmadi."),
  ("obj:lamp", "He sent the same message each time. Still here.", "U har safar bitta xabar yubordi: «shu yerdaman»."),
  ("face:hero:sad", "On the seventh night he sent a different one. It was a word he had once forgotten. He sent it back to her.", "Yettinchi kecha boshqa xabar yubordi. Bu qachonlardir o'zi unutgan so'z edi. U uni Veraga qaytardi.")]),
 dict(id="answer", at=6300, t="Uch nur", p=[
  ("vista:ridgelight", "Three lights. Not two.", "Uchta nur. Ikkita emas."),
  ("face:vera:up", "Do not hurry. I can see the top from here.", "Shoshilmang. Bu yerdan cho'qqi ko'rinyapti.", "v"),
  ("face:hero:up", "He looked up. He could not see any top.", "U tepaga qaradi. Hech qanday cho'qqi ko'rinmadi.")]),
 # ---------- V. BULUT USTIDA ----------
 dict(id="clouds", at=6500, t="Bulut ustida", p=[
  ("vista:clouds", "One morning they came out above the weather.", "Bir kuni ertalab ular ob-havodan yuqoriga chiqib qolishdi."),
  ("road:push:dog", "Down there it was raining on everybody. Up here it was only bright, and a little lonely.", "Pastda hammaning ustiga yomg'ir yog'ardi. Bu yer esa faqat yorug' va bir oz yolg'iz edi.")]),
 dict(id="station", at=6780, t="Bekat", p=[
  ("obj:cablecar", "There was a cable car. It went from the café to the summit in nine minutes. It had always been there.", "Bu yerda osma yo'l bor ekan. Qahvaxonadan cho'qqigacha to'qqiz daqiqa. U doim shu yerda bo'lgan."),
  ("face:hero:up", "The ticket was very cheap.", "Chiptasi juda arzon edi."),
  ("road:push:dog", "He read the timetable carefully, the way you read a letter for someone else. Then he went on pushing.", "U jadvalni birovga kelgan xatni o'qigandek diqqat bilan o'qidi. Keyin toshni itarishda davom etdi.")]),
 dict(id="veradown", at=7100, t="Vera qayerda", tw=1, p=[
  ("vista:ridgelight", "They were close now. He could see her clearly, and something was wrong with the picture.", "Endi ular yaqin edi. U Verani aniq ko'rdi, lekin manzarada nimadir noto'g'ri edi."),
  ("face:vera:calm", "She was not behind the stone, pushing. She was in front of it, holding it back.", "U toshning ortida itarayotgani yo'q edi. Oldida turib, uni ushlab turardi."),
  ("face:vera:up", "I am not going up. I passed the top a long time ago. I am on my way down.", "Men tepaga chiqmayapman. Cho'qqidan ancha oldin o'tganman. Pastga ketyapman.", "v"),
  ("face:hero:calm", "All this time he had been following someone who was coming to meet him.", "Shuncha vaqt u o'ziga qarab kelayotgan odamning ortidan yurgan ekan.")]),
 dict(id="lighter", at=7400, t="Yengil", p=[
  ("obj:stone", "He says I am lighter. It is true. The words are leaving me. They live in his head now.", "U meni yengillashdi, deydi. Bu rost. So'zlar mendan ketyapti. Endi ular uning boshida yashaydi."),
  ("face:hero:up", "I am happy for him. I have practised saying this sentence.", "Men uning uchun xursandman. Bu gapni aytishni mashq qilganman.")]),
 dict(id="inspector4", at=7700, t="Paltosiz odam", p=[
  ("two:nazo:hero", "The inspector passed them on the path. No coat, no table. He was pushing something the size of a cupboard.", "Yo'lda nazoratchi ularni quvib o'tdi. Palto ham, stol ham yo'q. U javondek keladigan narsani itarib borardi."),
  ("face:nazo:up", "Eighty-one words this month! Excuse me, I am in a hurry.", "Shu oyda sakson bitta so'z! Uzr, shoshib turibman.", "i"),
  ("face:dog:up", "The dog followed him for a while, out of respect.", "It hurmat yuzasidan uning ortidan bir oz yurdi.")]),
 dict(id="lastnight", at=8050, t="Oxirgi kecha", p=[
  ("road:sit:dog:nig", "On the last night he did not sleep. He did not write either. There was nothing left to add.", "Oxirgi kecha u uxlamadi. Yozmadi ham. Qo'shadigan narsa qolmagan edi."),
  ("face:hero:calm", "He leaned against me and we watched the lights of the towns. All of them. Each had someone awake, repeating something.", "U menga suyandi va biz shaharlar chirog'ini tomosha qildik. Har birida kimdir uxlamay, nimanidir takrorlab o'tirardi.")]),
 dict(id="summit", at=8400, t="Cho'qqi", tw=1, p=[
  ("vista:summit", "There is no flag at the top. No music. There is a chair and a small table.", "Cho'qqida bayroq yo'q. Musiqa ham. Bitta stul va kichkina stol bor, xolos."),
  ("obj:table", "On the table: a glass of tea, still warm. And a note, in a neat hand he knew very well.", "Stolda bir piyola choy, hali issiq. Va o'ziga juda tanish chiroyli xatda yozilgan maktub."),
  ("black", "You always reach it. That was never the question. Look at the other side.", "«Sen har doim yetib kelasan. Gap bunda emas edi. Narigi tomonga qara.»"),
  ("vista:other", "He looked. And there, below, was a country he had never seen.", "U qaradi. Pastda esa u umrida ko'rmagan yurt yastanib yotardi.")],
  ch=("Toshni nima qilsin?", [("Narigi tomonga qo'yib yuboradi", "release", ("face:hero:up", "He pushed me over the edge. I want you to know that I was not angry. I was flying.", "U meni jarlikdan itarib yubordi. Bilib qo'ying: jahlim chiqmadi. Men uchayotgan edim.")), ("U bilan birga pastga tushadi", "keep", ("face:hero:calm", "He walked around me and put his back against my face. We will go down slowly, he said. Together.", "U meni aylanib o'tib, orqasini menga tiradi. Sekin tushamiz, dedi. Birga."))])),
 # ---------- VI. NARIGI YONBAG'IR ----------
 dict(id="down", at=8500, t="Pastga", p=[
  ("road:hold:dog", "Going up is about strength. Going down is about not letting go.", "Tepaga chiqish kuch ishi. Pastga tushish esa qo'yib yubormaslik ishi."),
  ("face:hero:push", "On this side the words do not wait to be forgotten. They want to run.", "Bu tomonda so'zlar unutilishni kutib turmaydi. Ular qochmoqchi bo'ladi.")]),
 dict(id="meetvera", at=8800, t="Uchrashuv", p=[
  ("two:vera:hero", "She was sitting on a wall, eating an apple. Her stone was the size of a loaf of bread.", "Vera devor ustida olma yeb o'tirardi. Toshi nondek kichrayib qolgan edi."),
  ("face:vera:up", "You sent me back a word. Nobody ever sends them back.", "Siz menga bitta so'zni qaytardingiz. Hech kim qaytarmaydi.", "v"),
  ("face:hero:up", "He wanted to say something important. He said: Is that a good apple?", "U muhim bir narsa demoqchi edi. «Olma yaxshimi?», dedi.")]),
 dict(id="photo2", at=9100, t="Ikkinchi surat", tw=1, p=[
  ("obj:photo2", "She had a photograph too. The same café. The same day, ten years ago. On his side it had been cut.", "Unda ham surat bor ekan. O'sha qahvaxona. O'n yil oldingi o'sha kun. Uning suratining bir cheti kesilgan ekan."),
  ("face:vera:calm", "We both agreed to forget it. You were better at it than me.", "Biz buni unutishga kelishgan edik. Siz buni mendan yaxshiroq uddaladingiz.", "v"),
  ("face:dog:up", "The dog looked from one to the other, like someone who has been waiting ten years for this conversation.", "It bir unga, bir bunga qaradi. Shu suhbatni o'n yil kutgandek.")]),
 dict(id="why", at=9400, t="Birinchi savol", p=[
  ("road:hold:dog:eve", "They had made a dictionary together, once. Two languages. Fourteen years of work.", "Ular bir paytlar birga lug'at tuzishgan ekan. Ikki til. O'n to'rt yillik mehnat."),
  ("obj:notebook", "It burned in one evening. He decided to carry it all in his head, and his head was not big enough.", "U bir oqshomda yonib ketgan. U hammasini boshida olib yurishga qaror qilgan, boshiga esa sig'magan."),
  ("obj:stone", "So the rest of it became me.", "Sig'magani esa men bo'lganman.")]),
 dict(id="village", at=9750, t="Toshlar", p=[
  ("vista:village", "In the country below everybody had a stone. Some carried it in a pocket.", "Pastdagi yurtda hammaning toshi bor ekan. Ba'zilari cho'ntagida olib yurardi."),
  ("two:samir:hero", "A baker, a driver, an old woman with something round in her bag. They nodded to him like a colleague.", "Novvoy, haydovchi, sumkasida yumaloq narsasi bor kampir. Ular unga hamkasbdek bosh irg'ashdi.")]),
 dict(id="kid2", at=10100, t="Kichik tosh", p=[
  ("two:kid:hero", "A boy was sitting on a step and crying over a pebble.", "Zinapoyada bir bola mayda toshga qarab yig'lab o'tirardi."),
  ("face:kid:sad", "I forgot it again. The same word. Again.", "Yana unutdim. O'sha so'zni. Yana.", "c"),
  ("face:hero:up", "Good, he said. Now you know which one to pick up.", "Yaxshi, dedi u. Endi qaysi birini ko'tarishni bilasan.", "h")]),
 dict(id="school", at=10450, t="Maktab", p=[
  ("vista:school", "The village had an empty house by the road. Then it had two tables. Then it had a bell.", "Qishloqda yo'l bo'yida bo'sh uy bor edi. Keyin unda ikkita stol paydo bo'ldi. Keyin qo'ng'iroq."),
  ("two:vera:kid", "Vera taught the mornings. He taught the evenings. The inspector, of course, kept the register.", "Ertalab Vera dars berardi, kechqurun u. Jurnalni esa, albatta, nazoratchi yuritardi.")]),
 dict(id="end", at=10800, t="Eshik oldida", tw=1, p=[
  ("obj:doorstop", "And me? I am the stone that keeps the door open.", "Menmi? Men eshikni ochiq ushlab turadigan toshman."),
  ("vista:school", "Children sit on me at lunchtime. They write on me in chalk. In the evening the rain comes, and in the morning they write again.", "Tushlikda ustimda bolalar o'tiradi. Bo'rda yozishadi. Kechqurun yomg'ir yuvadi, ertalab yana yozishadi."),
  ("face:hero:up", "I have been many things. A burden was the least interesting of them.", "Men ko'p narsa bo'lganman. Eng qizig'i og'ir yuk bo'lish emas ekan."),
  ("vista:other", "This morning he looked at the next hill for a long time. The dog was already standing on it.", "Bugun ertalab u narigi tepalikka uzoq qarab turdi. It allaqachon o'sha yerda edi.")]),
]
# Kichik uchrashuvlar: katta voqealar orasida, takrorlanmasdan. pl — faqat shu joyda (bo'sh — hamma joyda)
E = [
 ("", "road:push", "A snail overtook them. It did not look proud. That made it worse.", "Ularni shilliqqurt quvib o'tdi. Maqtanmadi ham. Shunisi alam qildi."),
 ("", "face:dog:up", "Argos found a stick. For ten minutes he also pushed something uphill.", "Argos tayoq topib oldi. O'n daqiqa u ham nimanidir tepaga sudradi.", "n", "r6"),
 ("", "obj:cup", "The tea was cold. He drank it with dignity.", "Choy sovib qolgan edi. U uni qadr-qimmatini saqlab ichdi."),
 ("", "face:hero:up", "He tried to whistle. Even the wind stopped to listen, and then regretted it.", "U hushtak chalmoqchi bo'ldi. Shamol ham quloq solib, keyin afsuslandi."),
 ("", "obj:pebble", "There was a pebble in his shoe. He pushed one stone and carried another.", "Poyabzaliga tosh kirib qolibdi. Bir toshni itarib, ikkinchisini olib yurgan ekan."),
 ("", "road:sit:dog:nig", "That night the stars did nothing special. It was enough.", "O'sha kecha yulduzlar ajoyib ish qilmadi. Shuning o'zi yetarli edi."),
 ("", "face:hero:sleep", "He dreamed that the hill was flat. He woke up worried.", "Tushida tog' tekis bo'lib qolibdi. Xavotirlanib uyg'ondi."),
 ("", "obj:stone", "He read one word aloud and laughed. He did not tell me which one.", "U bitta so'zni ovoz chiqarib o'qib, kulib yubordi. Qaysi biri ekanini menga aytmadi."),
 ("town", "face:samir:up", "The café owner sent a cake. It was heavier than the stone.", "Qahvaxona egasi tort berib yuboribdi. Toshdan og'irroq edi."),
 ("town", "vista:town", "Someone in the town was playing the same song again. It was getting better.", "Shaharda kimdir yana o'sha qo'shiqni chalardi. Endi ancha yaxshi chiqyapti."),
 ("town", "road:push:dog", "A cat watched them from a window, as a judge watches a long trial.", "Derazadan mushuk ularga uzoq sud majlisini kuzatayotgan sudyadek qarab turdi."),
 ("town", "obj:boat", "Children had left a paper boat in the fountain. It was waiting for a wind.", "Bolalar favvorada qog'oz qayiqcha qoldirishibdi. U shamol kutardi."),
 ("olive", "road:push:dog:rain", "Under the oldest tree it was not raining. He thanked the tree. The tree was busy.", "Eng keksa daraxt ostida yomg'ir yo'q edi. U daraxtga rahmat aytdi. Daraxt band edi."),
 ("olive", "face:nino:calm", "Nino waved from the lighthouse. It is possible he was cleaning a window.", "Nino mayoqdan qo'l silkidi. Ehtimol, deraza artayotgandir.", "n", "r7"),
 ("olive", "obj:notebook", "He counted olives until he forgot the number. Then he had to laugh.", "U zaytunlarni sanab, oxiri sonini unutdi. Kulishdan boshqa iloji qolmadi."),
 ("olive", "face:dog:calm", "A goat looked at the dog. The dog looked at the goat. History was not made.", "Echki itga qaradi. It echkiga. Tarixiy voqea sodir bo'lmadi."),
 ("desert", "vista:desert", "He saw water in the distance. It was the sky, practising.", "U uzoqda suv ko'rdi. Bu osmon ekan, mashq qilayotgan."),
 ("desert", "road:push:dog:wind", "The wind stole his hat. He had no hat. He was impressed.", "Shamol shlyapasini uchirib ketdi. Aslida shlyapasi yo'q edi. U qoyil qoldi."),
 ("desert", "obj:footprints", "Behind them there were three lines: two feet, four feet, and me.", "Ortda uchta iz qolardi: ikki oyoq, to'rt oyoq va men."),
 ("desert", "face:vera:up", "Vera sent one word with her lamp: Sandwich. It was the best message of the week.", "Vera chiroq bilan bitta so'z yubordi: «Buterbrod». Haftaning eng zo'r xabari shu bo'ldi."),
 ("snow", "road:push:dog:snow", "The dog made a snow angel. It was more of a snow dog.", "It qorda farishta izini yasadi. Ko'proq it iziga o'xshadi."),
 ("snow", "obj:door", "Someone had written on the hut door: Back in five minutes. There was no date.", "Kulba eshigiga kimdir «Besh daqiqada qaytaman» deb yozib ketibdi. Sanasi yo'q."),
 ("snow", "face:hero:up", "His breath made small clouds. He read each of them carefully.", "Nafasidan mayda bulutchalar chiqardi. U har birini diqqat bilan o'qidi."),
 ("snow", "vista:pass", "An echo gave him back his own word, with better pronunciation.", "Aks sado o'z so'zini o'ziga qaytardi, talaffuzi yaxshiroq edi."),
 ("cloud", "vista:clouds", "A bird landed on me, looked at the view, and left without a word.", "Ustimga qush qo'ndi, manzaraga qaradi va indamay uchib ketdi."),
 ("cloud", "obj:cablecar", "The cable car passed. A woman inside was eating soup and did not look out.", "Osma vagon o'tdi. Ichida bir ayol sho'rva ichar, tashqariga qaramas edi."),
 ("cloud", "face:dog:calm", "The dog barked at a cloud. The cloud changed shape. The dog took the credit.", "It bulutga vovulladi. Bulut shaklini o'zgartirdi. It buni o'z yutug'i deb bildi."),
 ("cloud", "face:nazo:up", "The inspector shouted a number from below. It was larger than yesterday.", "Pastdan nazoratchi bir raqamni qichqirdi. U kechagidan katta edi."),
 ("down", "road:hold:dog:eve", "For the first time in his life, he had to ask me to slow down.", "U umrida birinchi marta mendan sekinroq bo'lishni so'radi."),
 ("down", "vista:village", "Smoke from the kitchens. Somebody down there was burning onions with great confidence.", "Oshxonalardan tutun chiqardi. Pastda kimdir piyozni katta ishonch bilan kuydirayotgan edi."),
 ("down", "face:kid:up", "A boy asked me my name. Nobody asks a stone. I said nothing, but I was pleased.", "Bir bola mendan ismimni so'radi. Toshdan hech kim ism so'ramaydi. Indamadim, lekin xursand bo'ldim."),
 ("down", "face:vera:calm", "Vera corrected his pronunciation. He forgot the word again, to be corrected twice.", "Vera uning talaffuzini to'g'riladi. U yana to'g'rilasin deb, so'zni yana unutdi."),
]
VO = dict(n=("bm_george", .92), s=("bm_fable", .95), v=("bf_emma", .92), i=("bm_lewis", .95), c=("bf_lily", 1.02),
  # yo'ldagi odamlar: har biriga alohida ovoz (ovoz yoki aralashma, tezlik, balandlik)
  a=("am_puck", 1.0), r=("am_michael*.62+am_echo*.38", .84), m=("af_heart", 1.08, 1.05), l=("am_liam", 1.0, 1.2), t=("am_eric", .96, 1.27), o=("af_sky", .98, 1.16), h=("am_michael", .88),
  # ikkinchi kitob: Emil (keksa, sekin), Rosa (qat'iy, past), Otto (radio orqali: "radio" suzgichi tosh_audio.py da)
  e=("am_santa", .84), q=("bf_isabella", 1.0, .94), w=("am_onyx", .9, 1.03, "radio"))
from tosh_book2 import ACTS2, B2, E2
ACTS += ACTS2; B += B2; E += E2   # e<N> raqamlari o'zgarmasligi uchun yangilari faqat oxiriga
if __name__ == "__main__":
    import json, sys, re
    assert not [x for x in B2 for y in x['p'] if set('—ʻ‘ʼ’') & set(y[2]+y[1])]
    bad = [x for b in B for x in b["p"] if re.search("[ıʻ‘]", x[2])] + [e for e in E if re.search("[ıʻ‘]", e[3])]
    if bad: print("harf xatosi:", bad)
    out = dict(v=2, acts=[dict(n=a, k=k, at=z) for a, k, z in ACTS], b=[], e=[]); n = 0; seen = []
    for b in B:
        q = dict(id=b["id"], at=b["at"], t=b["t"], p=[[x[0], x[1], x[2], x[3] if len(x) > 3 else "n", *x[4:]] for x in b["p"]])
        for k in ("tw", "g"):
            if b.get(k): q[k] = b[k]
        if b.get("ch"): q["ch"] = dict(q=b["ch"][0], o=[dict(t=t, k=k, p=[c[0], c[1], c[2], "n"]) for t, k, c in b["ch"][1]])
        out["b"].append(q)
    for i, (pl, s, en, uz, *q) in enumerate(E): out["e"].append(dict(id="e%d" % i, pl=pl, p=[s, en, uz, *(q or ["n"])]))
    json.dump(out, open("fronted/tosh1/story.v3.json", "w"), ensure_ascii=False, separators=(",", ":"))
    A = [b["at"] for b in B]; assert A == sorted(A) and len({b["id"] for b in B}) == len(B)
    print(len(B), "voqea,", sum(len(b["p"]) for b in B), "kadr,", len(E), "uchrashuv, burilish:", sum(b.get("tw", 0) for b in B)); print(sorted({x[0].split(":")[0] + ":" + x[0].split(":")[1] for b in B for x in b["p"] if ":" in x[0]} | {e[1].split(":")[0] + ":" + e[1].split(":")[1] for e in E}))
