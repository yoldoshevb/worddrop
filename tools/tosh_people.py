# «Tosh»: yo'ldagi odamlar. Har birining vazifasi (tosh.v10.js, ODAMLAR), kichik hikoyasi va gaplari.
# i tanishuv, s kichik hikoyalar, v kelganda, w uddalasa, l uddalamasa. Kadr: (rasm, inglizcha, o'zbekcha, ovoz)
import json
P = {
"arsen": dict(n="Arsen", d="Unutilay deb turgan so'zlaringizni o'g'irlaydigan qush", o="a", i=[
  ("face:arsen:calm", "A bird landed on me and read me from top to bottom, like a menu.", "Ustimga qush qo'nib, meni menyudek boshdan-oyoq o'qib chiqdi."),
  ("face:arsen:up", "Arsen. Collector of words. You leave them lying around. I give them a home.", "Arsen. So'z yig'uvchi. Siz ularni tashlab ketasiz, men uy beraman.", "a"),
  ("road:push:dog", "By the time he had thought of an answer, the bird was gone. So were three words.", "U javob o'ylab topguncha qush g'oyib bo'ldi. Uchta so'z ham.")],
 s=[("Uya", [
  ("obj:nest", "We found the nest by accident. It was very tidy.", "Uyasini tasodifan topib qoldik. Juda saranjom edi."),
  ("face:hero:up", "Every word had its own twig. Every twig had a label. Borrowed.", "Har so'zning o'z shoxchasi bor edi. Har shoxchada bitta yozuv: «omonat»."),
  ("face:arsen:sad", "I only take the ones you were about to lose. Do not tell anyone. I have a reputation.", "Men faqat yo'qotay deb turganlaringizni olaman. Hech kimga aytmang. Obro'yim bor.", "a")]),
  ("Qo'shiq", [
  ("face:arsen:calm", "One evening he stole nothing. He just sat there and looked at his feet.", "Bir oqshom u hech narsa o'g'irlamadi. Oyoqlariga qarab o'tiraverdi."),
  ("face:arsen:sad", "I had a song once. A long one. I stole so many words that I lost my own.", "Bir paytlar qo'shig'im bor edi. Uzun. Shuncha so'z o'g'irlab, o'zimnikini yo'qotdim.", "a"),
  ("face:hero:up", "He gave the bird one word from the stone. A good one. Arsen sang it until morning. Badly.", "U qushga toshdan bitta so'z berdi. Yaxshisidan. Arsen uni tonggacha kuyladi. Yomon kuyladi.")])],
 v=[("I took three. You were not using them.", "Uchtasini oldim. Baribir ishlatmayotgan edingiz."), ("Relax. It is not stealing if you cannot say what is missing.", "Xotirjam bo'ling. Nima yo'qolganini ayta olmasangiz, bu o'g'irlik emas."),
  ("Lovely words. Slightly dusty.", "Chiroyli so'zlar. Sal chang bosibdi."), ("Write them from memory and they are yours. I am a thief, not a monster.", "Yoddan yozsangiz, sizniki. Men o'g'riman, yovuz emasman."), ("Guess what I have under my left wing.", "Toping-chi, chap qanotim ostida nima bor?")],
 w=[("Impossible. Nobody remembers that one. Take them.", "Bo'lishi mumkin emas. Buni hech kim eslamaydi. Mana, oling."), ("Fine. I was only keeping them warm.", "Mayli. Shunchaki isitib turgan edim.")],
 l=[("Take them back anyway. They miss you more than you miss them.", "Baribir olib keting. Ular sizni siz ularni sog'inganingizdan ko'proq sog'inibdi.")]),
"viktor": dict(n="Viktor", d="Haftada bir «mustahkam» so'zlaringizni tekshiradi", o="i", i=[
  ("two:nazo:hero", "The man in the grey coat stopped us again. This time he smiled. That was worse.", "Kulrang paltoli odam bizni yana to'xtatdi. Bu safar jilmaydi. Shunisi yomonroq edi."),
  ("face:nazo:up", "Viktor. Weekly inspection. I check only the words you are sure about.", "Viktor. Haftalik tekshiruv. Men faqat siz ishongan so'zlarni tekshiraman.", "i"),
  ("obj:form", "Five words, from memory. Four are enough for a stamp. He had brought his own ink.", "Beshta so'z, yoddan. Muhr uchun to'rttasi yetadi. Siyohni ham o'zi olib kelibdi.")],
 s=[("Pianino", [
  ("face:nazo:calm", "He ate his lunch alone, every day, at the same small table.", "U har kuni o'sha kichkina stolda yolg'iz tushlik qilardi."),
  ("face:nazo:sad", "I wanted to be a pianist. There was a form to fill in. I was very good at the form.", "Pianinochi bo'lmoqchi edim. Anketa to'ldirish kerak ekan. Anketani zo'r to'ldirdim.", "i"),
  ("obj:hand", "Later his fingers began to move on the table. It took us a moment to hear the music.", "Keyin barmoqlari stol ustida yura boshladi. Musiqani darrov eshitmadik.")]),
  ("Bitta savol", [
  ("face:nazo:calm", "Nobody has ever inspected me. You may ask one word.", "Meni hech kim tekshirmagan. Bitta so'z so'rashingiz mumkin.", "i"),
  ("face:hero:calm", "Home.", "Uy.", "h"),
  ("face:nazo:sad", "He was silent for a long time. Then he stamped his own hand, and thanked us.", "U uzoq jim qoldi. Keyin o'z qo'liga muhr bosib, bizga rahmat aytdi.")])],
 v=[("Please do not be nervous. It spoils the handwriting.", "Iltimos, hayajonlanmang. Husnixat buziladi."), ("Five words. I chose them with affection.", "Beshta so'z. Ularni mehr bilan tanladim."), ("You are sure about these. I admire confidence. I also check it.", "Bularga ishonchingiz komil. Ishonchni hurmat qilaman. Tekshiraman ham."), ("This will take one minute. The last person said that too.", "Bir daqiqada tugaydi. Oldingi odam ham shunday degan edi.")],
 w=[("Stamped. I am almost disappointed.", "Muhr bosildi. Sal xafa ham bo'ldim."), ("Excellent. Please do not tell the others I said that.", "A'lo. Buni aytganimni boshqalarga bildirmang.")],
 l=[("We shall call it a draft. I will return in a week.", "Buni qoralama deb hisoblaymiz. Bir haftadan keyin qaytaman.")]),
"remi": dict(n="Remi", d="Sizning tezligingizda yuradigan notanish yo'lovchi", o="r", i=[
  ("road:push", "There were footsteps beside us. The same rhythm. No dust.", "Yonimizda qadam tovushlari paydo bo'ldi. Ritmi bir xil. Chang esa yo'q."),
  ("face:remi:calm", "Remi. I walk at my own speed. You may find it familiar.", "Remi. O'z tezligimda yuraman. Sizga tanish tuyulishi mumkin.", "r"),
  ("face:dog:calm", "The dog did not bark. He looked at Remi, then at him, then at Remi again.", "It vovullamadi. Remiga qaradi, keyin unga, keyin yana Remiga.")],
 s=[("Uzilgan ip", [
  ("face:remi:calm", "You stopped at the same place last week. I remember, because my feet hurt there.", "O'tgan hafta ham shu yerda to'xtagan edingiz. Eslayman, chunki shu yerda oyog'im og'rigan.", "r"),
  ("obj:footprints", "He looked at his own shoes. Then at Remi's. The same lace was broken.", "U o'z poyabzaliga qaradi. Keyin Remining poyabzaliga. Bir xil ip uzilgan edi.")]),
  ("Yetti kun", [
  ("face:hero:sad", "Who are you?", "Kimsiz?", "h"),
  ("face:remi:up", "You. Seven days ago. I came to see if I was going to make it.", "Sizman. Yetti kun oldingi siz. Yetib bora olamanmi, shuni ko'rgani keldim.", "r"),
  ("two:remi:hero", "He wanted to say something wise. He said: tie your shoe. And Remi laughed, exactly like him.", "U dono gap aytmoqchi edi. «Ipingni bog'lab ol», dedi. Remi kuldi, xuddi uning o'zidek.")])],
 v=[("Let us compare our weeks. I will be honest if you are.", "Keling, haftalarimizni solishtiramiz. Siz halol bo'lsangiz, men ham."), ("I counted my steps. Did you count yours?", "Men qadamlarimni sanadim. Siz-chi?"), ("Seven days. It sounds short when you say it quickly.", "Yetti kun. Tez aytsangiz, qisqa eshitiladi.")],
 w=[("You passed me. Strange. I feel proud of myself.", "Mendan o'zib ketdingiz. G'alati. O'zim bilan faxrlanyapman."), ("Do not slow down for me. I know where you are going.", "Men uchun sekinlamang. Qayerga ketayotganingizni bilaman.")],
 l=[("I am ahead this week. Do not worry. I know you, you will catch up.", "Bu hafta men oldindaman. Xavotir olmang. Sizni bilaman, yetib olasiz.")]),
"mila": dict(n="Mila", d="Xatlari eng qiziq joyida uziladigan qiz", o="m", i=[
  ("two:mila:hero", "A girl ran past and threw a letter at him without stopping. She had excellent aim.", "Bir qiz yugurib o'ta turib, to'xtamasdan unga xat otdi. Mo'ljalni zo'r olarkan."),
  ("face:mila:up", "I am Mila! I write them myself. The ending is always in the next one!", "Men Milaman! Ularni o'zim yozaman. Oxiri doim keyingisida bo'ladi!", "m"),
  ("obj:letter", "The letter was folded three times. Each fold asked for a word.", "Xat uch buklangan edi. Har buklam bittadan so'z so'rardi.")], s=[],
 v=[("Sorry, I stopped at the best part again. Not sorry.", "Uzr, yana eng qiziq joyida to'xtabman. Aslida uzr emas."), ("Read it slowly. I only have one pen.", "Sekin o'qing. Ruchkam bitta."), ("This one is a little scary. I wrote it with the light on.", "Bunisi sal qo'rqinchli. Chiroqni yoqib yozdim.")],
 w=[("You got to the end! There is no end! See you soon!", "Oxirigacha yetdingiz! Lekin oxiri yo'q! Ko'rishguncha!")], l=[],
 L=[("Yettinchi xona yo'q", [("There is a hotel by the sea with twelve rooms. I clean eleven of them.", "Dengiz bo'yida o'n ikki xonali mehmonxona bor. Men o'n bittasini tozalayman."), ("There is no room seven. The numbers go six, eight. Nobody talks about it.", "Yettinchi xona yo'q. Raqamlar olti, keyin sakkiz. Bu haqda hech kim gapirmaydi."), ("Last night, at three o'clock, room seven called the front desk. I answered. A voice said...", "Kecha tunda soat uchda yettinchi xonadan qo'ng'iroq bo'ldi. Go'shakni oldim. Bir ovoz dedi...")]),
  ("Ikkinchi yostiq", [("The voice said: could I have a second pillow, please? It was very polite.", "Ovoz: «Ikkinchi yostiq bersangiz», dedi. Juda muloyim edi."), ("Of course, I said, and hung up. Then I realised I had no idea where to bring it.", "«Albatta», deb go'shakni qo'ydim. Keyin qayerga olib borishni bilmasligimni angladim."), ("In the morning one pillow was gone from the cupboard. In its place there was a key, and on the key...", "Ertalab javondan bitta yostiq yo'qolibdi. O'rnida kalit yotardi, kalitda esa...")]),
  ("Kalit", [("On the key there was a small number seven, and a little sand.", "Kalitda kichkina yetti raqami va ozgina qum bor edi."), ("I tried it in every door. It opened only one thing: the old piano in the hall.", "Hamma eshikka solib ko'rdim. U faqat bitta narsani ochdi: zaldagi eski pianinoni."), ("Inside the piano somebody had hidden a photograph. It was a photograph of me. I was...", "Pianino ichiga kimdir surat yashirib qo'yibdi. Suratda men edim. Men...")]),
  ("Surat", [("I was very small, standing in front of this hotel. But I came here for the first time last spring.", "Men juda kichkina edim, shu mehmonxona oldida turardim. Lekin bu yerga birinchi marta o'tgan bahorda kelganman."), ("The cook looked at the photograph and dropped a whole tray of eggs.", "Oshpaz suratga qaradi-yu, bir patnis tuxumni tushirib yubordi."), ("She told us you would find it, he said. Who? I asked. He pointed at the ceiling, and...", "«U topishingizni aytgan edi», dedi. «Kim?» deb so'radim. U shiftga ishora qildi, shunda...")]),
  ("Shift", [("Above the ceiling there were footsteps. Slow ones. In slippers.", "Shift ustida qadam tovushi eshitildi. Sekin. Shippakda."), ("I counted the windows. From the street there are thirteen. From inside there are twelve.", "Derazalarni sanadim. Ko'chadan o'n uchta. Ichkaridan o'n ikkita."), ("So I climbed up. The thirteenth window was open, and behind the curtain...", "Shunda tepaga chiqdim. O'n uchinchi deraza ochiq edi, parda ortida esa...")]),
  ("O'n uchinchi deraza", [("Behind the curtain there was a small room with a lamp, a bed and two pillows.", "Parda ortida kichik xona bor edi: chiroq, karavot va ikkita yostiq."), ("An old woman was writing a letter. She did not turn around. You are late, Mila, she said.", "Bir kampir xat yozib o'tirardi. O'girilmadi. «Kechikding, Mila», dedi."), ("On her table there were dozens of envelopes. Every one of them was addressed to...", "Stolida o'nlab konvert yotardi. Hammasi yozilgan edi...")]),
  ("Konvertlar", [("Every one of them was addressed to me. One for each birthday. None had been sent.", "Hammasi menga yozilgan edi. Har tug'ilgan kunim uchun bittadan. Birortasi ham yuborilmagan."), ("I did not know how to begin, she said. So I wrote the first line again every year.", "«Qanday boshlashni bilmadim», dedi u. «Shuning uchun har yili birinchi satrni qaytadan yozdim»."), ("I opened the oldest one. There was only one line in it. It said...", "Eng eskisini ochdim. Ichida bittagina satr bor edi. Unda...")]),
  ("Birinchi satr", [("It said: Dear Mila, I am your grandmother, and I am sorry.", "Unda: «Aziz Mila, men buvingman, meni kechir», deb yozilgan edi."), ("We read all of them. It took until breakfast. Then she asked for a third pillow.", "Hammasini o'qib chiqdik. Nonushtagacha cho'zildi. Keyin u uchinchi yostiqni so'radi."), ("There is a room seven now. I painted the number myself. This is the end. I wanted you to have one.", "Endi yettinchi xona bor. Raqamini o'zim bo'yadim. Bu oxiri. Sizda bitta tugagan hikoya bo'lishini xohladim.")])]),
"leoteo": dict(n="Leo va Teo", d="O'xshash so'zlarni adashtiradigan egizaklar", o="l", i=[
  ("two:leo:teo", "Two boys stood at the crossroads. One of them was wrong. They could not agree which.", "Chorrahada ikki bola turardi. Biri adashgan edi. Qaysi biri ekaniga kelisha olishmasdi."),
  ("face:leo:up", "I am Leo. That is Teo.", "Men Leo. Anavi Teo.", "l"), ("face:teo:calm", "No. I am Teo. He is Leo.", "Yo'q. Men Teo. Leo esa u.", "t"),
  ("two:teo:leo", "This was the same thing. It took them an hour to notice.", "Bu bitta gap edi. Buni bir soatdan keyin payqashdi.")],
 s=[("Bitta ism", [
  ("two:leo:hero", "We asked how their mother tells them apart.", "Onangiz sizlarni qanday ajratadi, deb so'radik."),
  ("face:leo:up", "She does not. She calls one name, and whoever is hungry comes.", "Ajratmaydi. Bitta ismni chaqiradi, qaysimiz och bo'lsak, o'sha boradi.", "l"), ("face:teo:up", "It is always me.", "Har doim men.", "t")]),
  ("Bir kishilik bahs", [
  ("face:teo:sad", "One day only Teo was at the crossroads.", "Bir kuni chorrahada faqat Teo turardi."),
  ("face:teo:sad", "Leo has a cold. I keep being right, and there is nobody to tell.", "Leo shamollab qoldi. Nuqul men haq chiqyapman, aytadigan odam esa yo'q.", "t"),
  ("two:teo:hero", "We stayed and argued with him until dinner. He thanked us by disagreeing.", "Kechki ovqatgacha u bilan bahslashib o'tirdik. U rahmat o'rniga yana e'tiroz bildirdi.")])],
 v=[("This one. No, that one. No, you choose.", "Mana bu. Yo'q, anavi. Yo'q, o'zingiz tanlang."), ("They look the same. We know how that feels.", "Ular bir xil ko'rinadi. Buni biz yaxshi tushunamiz."), ("If you are wrong, one of us will be very happy.", "Adashsangiz, bittamiz juda xursand bo'ladi.")],
 w=[("Correct. We both knew it.", "To'g'ri. Ikkalamiz ham bilardik.")], l=[("Wrong. We both knew that too.", "Noto'g'ri. Buni ham ikkalamiz bilardik.")]),
"nino": dict(n="Nino", d="Qiyin so'zni g'alati narsaga bog'lab beradigan bola", o="o", i=[
  ("face:nino:calm", "Nino caught up with us. His pockets were full, and one of them was ticking.", "Nino bizga yetib oldi. Cho'ntaklari to'la, bittasi chiqillab turardi."),
  ("face:nino:up", "Hard words are boring. That is why they fall out. You have to tie them to something silly.", "Qiyin so'zlar zerikarli. Shuning uchun tushib qoladi. Ularni bema'ni narsaga bog'lash kerak.", "o"),
  ("obj:pockets", "He took out a spoon, a snail shell and half a clock. This, he said, is how memory works.", "U qoshiq, shilliqqurt chig'anog'i va yarimta soat chiqardi. Xotira mana shunday ishlaydi, dedi.")],
 s=[("Uy chirog'i", [
  ("obj:lamp", "At night Nino talks to the lighthouse. We thought it was a game.", "Kechalari Nino mayoq bilan gaplashadi. Biz buni o'yin deb o'ylagan edik."),
  ("face:nino:sad", "My father is a sailor. The light is for him. He is bad at remembering houses.", "Otam dengizchi. Chiroq unga atalgan. U uylarni yaxshi eslab qololmaydi.", "o")]),
  ("Otkritka", [
  ("obj:letter", "A postcard came from the sea. There was one sentence on it.", "Dengizdan otkritka keldi. Unda bitta gap bor edi."),
  ("black", "I can see a light. I am coming home.", "«Chiroqni ko'ryapman. Uyga ketyapman»."),
  ("face:nino:up", "He put it in the pocket that ticks.", "U otkritkani chiqillaydigan cho'ntagiga solib qo'ydi.")])],
 v=[("Close your eyes. Now imagine this word wearing a hat.", "Ko'zingizni yuming. Endi shu so'zni shlyapada tasavvur qiling."), ("I have a spoon that looks exactly like this word.", "Menda xuddi shu so'zga o'xshaydigan qoshiq bor."), ("The sillier it is, the longer it stays. That is science.", "Qancha bema'ni bo'lsa, shuncha uzoq turadi. Bu fan.")],
 w=[("See? Now you can never forget it. Sorry.", "Ko'rdingizmi? Endi hech qachon unutolmaysiz. Uzr.")], l=[("Then it was not silly enough. We will find a worse one.", "Demak, yetarlicha bema'ni emas ekan. Battarini topamiz.")]),
}
from tosh_people2 import P2
P.update(P2)
if __name__ == "__main__":
    for k, z in P.items():
        for q in [z["i"]] + [x[1] for x in z["s"]]:
            for j, a in enumerate(q): q[j] = list(a) + (["n"] if len(a) == 3 else [])
    t = json.dumps(P, ensure_ascii=False, separators=(",", ":")); assert not set("ʻ‘ʼ’ı—") & set(t), set("ʻ‘ʼ’ı—") & set(t); open("fronted/tosh1/people.v2.json", "w").write(t); print(len(t))
