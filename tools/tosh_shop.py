# «Tosh»: Arsenning «Topilmalar» rastasi. Tovarlar, narxlar va gaplar → fronted/tosh1/shop.v1.json; ovoz: tosh_audio.py shop → tosh1/sh/
# S: [kalit, joy (nechanchi bosqichdan sotiladi), narx, nomi, en, uz] — gapni tosh (hikoyachi) aytadi, sotib olinganda.
# Qoida: kiyim faqat ko'rinish, o'yinni osonlashtirmaydi. Tasodifiy yutuq (quti, g'ildirak, garov) sotilmaydi.
S = {
"hat": [
 ("doppi", 0, 50, "Do'ppi", "He bought a doppi. It fitted at once, as if his head had been waiting for it.", "Do'ppi oldi. Boshi ko'pdan beri shuni kutib turgandek, darrov yarashdi."),
 ("kepka", 0, 80, "Kepka", "A flat cap. Now he looks like a man who knows where he is going.", "Kepka. Endi qayerga ketayotganini biladigan odamga o'xshaydi."),
 ("straw", 1, 110, "Poxol shlyapa", "A straw hat. The wind saw it and sat up.", "Poxol shlyapa. Shamol uni ko'rib, qaddini rostladi."),
 ("wrap", 2, 140, "Cho'l ro'moli", "Nine metres of cloth against the sun. He used all of it. It took the morning.", "Quyoshdan to'qqiz metr mato. Hammasini o'radi. Yarim kun ketdi."),
 ("fur", 3, 180, "Telpak", "A fur hat. The dog growled at it until evening.", "Telpak. It unga kechgacha irilladi."),
 ("gogl", 4, 220, "Uchuvchi ko'zoynagi", "Pilot's goggles. We do not have a plane. He says that is not the point.", "Uchuvchi ko'zoynagi. Samolyotimiz yo'q. U «gap bunda emas», deydi."),
 ("paper", 8, 60, "Navbat shlyapasi", "A hat made from his queue ticket. It is still not his turn.", "Navbat qog'ozidan yasalgan shlyapa. Navbati hali ham kelmagan."),
 ("crown", 5, 500, "Toj", "He bought a crown, put it on, and went back to pushing. Nobody bowed. The dog did, but he was only stretching.", "Toj oldi, kiydi va yana tosh itarishga ketdi. Hech kim ta'zim qilmadi. It egildi, lekin u shunchaki kerishayotgan ekan.")],
"coat": [
 ("denim", 0, 70, "Ko'k ko'ylak", "A blue shirt. The sky has noticed, and said nothing.", "Ko'k ko'ylak. Osmon buni payqadi, lekin indamadi."),
 ("olive", 1, 90, "Yashil ko'ylak", "A green shirt. Twice today somebody tried to sit in his shade.", "Yashil ko'ylak. Bugun ikki kishi uning soyasiga o'tirmoqchi bo'ldi."),
 ("brick", 2, 110, "Qizil ko'ylak", "A red shirt. We met a bull. It was a short conversation.", "Qizil ko'ylak. Bitta buqani uchratdik. Suhbat qisqa bo'ldi."),
 ("tun", 4, 160, "Tungi ko'ylak", "A dark shirt. Very elegant. Since sunset he has lost himself twice.", "Tungi ko'ylak. Juda nafis. Kun botgandan beri o'zini ikki marta yo'qotib qo'ydi.")],
"neck": [
 ("red", 0, 40, "Qizil sharf", "A red scarf. It waves at people. He does not know any of them.", "Qizil sharf. U odamlarga qo'l silkiydi. Egasi esa ularni tanimaydi."),
 ("yel", 1, 60, "Sariq sharf", "A yellow scarf. Now the bees follow us, politely.", "Sariq sharf. Endi ortimizdan asalarilar yuribdi, odob bilan."),
 ("blu", 3, 80, "Ko'k sharf", "A blue scarf. It is so long that I have been under one end of it since noon.", "Ko'k sharf. Shunchalik uzunki, bir uchi tushdan beri mening tagimda.")],
"dog": [
 ("ban", 0, 60, "Durra", "The dog got a neckerchief. He walks in front now.", "Itga durra oldik. Endi u oldinda yuradi."),
 ("bow", 2, 90, "Kapalak bo'yinbog'", "A bow tie for the dog. He has stopped eating grass in public.", "Itga kapalak bo'yinbog'. Endi u odamlar oldida o't yemaydi."),
 ("dstraw", 1, 120, "Argosning shlyapasi", "The dog got a hat too. He ate a piece of it. The rest suits him.", "It ham shlyapa oldi. Bir chetini yeb qo'ydi. Qolgani yarashdi."),
 ("shades", 4, 200, "Qora ko'zoynak", "Sunglasses for the dog. When you call him now, he thinks about it.", "Itga qora ko'zoynak. Endi chaqirsangiz, avval o'ylab ko'radi.")],
"stone": [
 ("moss", 1, 100, "Mox", "Moss. It is quiet, it is soft, and it never hurries. We get on very well.", "Mox. Jim, yumshoq va hech qachon shoshmaydi. Juda chiqishib ketdik."),
 ("marble", 2, 150, "Marmar", "He had me polished. People touch me now. I have not decided how I feel about it.", "Meni silliqlatdi. Endi odamlar ushlab ko'rishadi. Bunga qanday qarashimni hal qilmadim."),
 ("tulip", 5, 190, "Lolalar", "Tulips. Now and then a bee is disappointed.", "Lolalar. Goh-gohida bitta asalarining hafsalasi pir bo'ladi."),
 ("night", 3, 260, "Yulduzli tun", "He painted the night on me. When I roll, it is almost astronomy.", "Ustimga tunni chizdi. Dumalaganimda deyarli astronomiya bo'ladi."),
 ("gold", 8, 380, "Oltin choklar", "Gold in the cracks. That is what you do with a broken thing you want to keep.", "Yoriqlarimda oltin. Singan, lekin saqlab qolmoqchi bo'lgan narsangizga shunday qilasiz.")]}
A = {
"i": [("vista:stall", "One morning there was a shop by the road. It had not been there in the evening.", "Bir kuni ertalab yo'l bo'yida do'kon paydo bo'ldi. Kechqurun u yo'q edi.", "n"),
      ("face:arsen:up", "Everything here was lost by somebody. Nobody came back for it. That makes it a shop.", "Bu yerdagi hamma narsani kimdir yo'qotgan. Hech kim qaytib so'ramadi. Demak, bu do'kon.", "a"),
      ("face:hero:up", "He paid with the coins he gets for remembering. The bird bit every one, in case it was a button.", "U eslagan so'zlari uchun olgan tangalarni berdi. Qush har birini tishlab ko'rdi, tugma emasmikin deb.", "n"),
      ("face:arsen:calm", "The first sandwich is free. Do not ask where I found it.", "Birinchi buterbrod tekin. Qayerdan topganimni so'ramang.", "a")],
"g": [("Welcome. Look with your eyes, not with your beak.", "Xush kelibsiz. Ko'z bilan ko'ring, tumshuq bilan emas."), ("Everything is second hand. Some of it is still warm.", "Hammasi ishlatilgan. Ba'zilari hali iliq."), ("I do not ask where your coins come from. Please do the same.", "Tangalaringiz qayerdan kelganini so'ramayman. Siz ham so'ramang."), ("New things today. Somebody had a very bad picnic.", "Bugun yangi narsalar bor. Kimningdir sayri yomon o'tibdi.")],
"b": [("Sold. If somebody recognises it, walk faster.", "Sotildi. Kimdir tanib qolsa, tezroq yuring."), ("A pleasure. My nest is a little darker now.", "Bajonidil. Uyam endi sal qorong'iroq bo'ldi."), ("Good choice. I was going to keep it, but I do not have a head like that.", "Yaxshi tanlov. O'zimga olib qolmoqchi edim, lekin menda bunaqa bosh yo'q.")],
"p": [("That is a beautiful amount of money. It is just not enough.", "Chiroyli pul ekan. Faqat yetmaydi."), ("Remember a few more words and come back. The coins are in there.", "Yana bir necha so'zni eslab, keyin keling. Tanga o'sha yerda.")],
"h": [("Cheaper? Three words, from memory. I only respect people who remember.", "Arzonroqmi? Uchta so'z, yoddan. Men faqat eslaydiganlarni hurmat qilaman.")],
"y": [("Ouch. Fine. A little less.", "Voy. Mayli. Ozgina tushaman."), ("That one too? You are ruining me.", "Buniyam bilasizmi? Xonavayron qilasiz."), ("Stop. I have a nest to decorate.", "Bas. Men hali uyamni bezashim kerak.")],
"k": [("Deal. By tomorrow the price will have forgotten you.", "Kelishdik. Ertagacha bu narx sizni esidan chiqaradi.")],
"n": [("Ha. The price feels better already.", "Ha. Narx o'zini yaxshi his qilib qoldi."), ("I will pretend I did not hear that.", "Buni eshitmaganga olaman.")]}
if __name__ == "__main__":
    import json
    K = [x[0] for v in S.values() for x in v]; assert len(K) == len(set(K)); T = str(S) + str(A); assert not [c for c in "—ʻ‘ʼ’" if c in T]
    d = dict(v=1, S={k: [list(x) for x in v] for k, v in S.items()}, **{k: [list(x) for x in v] for k, v in A.items()})
    d["i"] = [x + [f"sh/i{i}"] for i, x in enumerate(d["i"])]
    json.dump(d, open("fronted/tosh1/shop.v1.json", "w"), ensure_ascii=False, separators=(",", ":")); print(len(K), "tovar", sum(x[2] for v in S.values() for x in v), "WC")
