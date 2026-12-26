"""1-dars: a / the. Gaplar va ovoz → /tmp/dars/d01/*.wav, d01.json (davomiylik, og'iz harakati, artikl aytilgan payt)
  python3 tools/dars/d01.py   (tools/tosh_audio.py dagi ovozlar bilan bir xil)"""
import sys, os, json, re, importlib.util, numpy as np, soundfile as sf
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); os.chdir(R); sys.path[:0] = ["tools"]; sys.argv = ["x", "words", "0", "1", "/dev/null"]
src = open("tools/tosh_audio.py").read().split('if sys.argv[1] == "story"')[0].replace("os.path.dirname(__file__)", "'tools'"); exec(src)
s2 = open("tools/tosh_lips.py").read().split("J = {}")[0]; exec(s2)
O2 = "/tmp/dars/d01/"; os.makedirs(O2, exist_ok=True)
# kalit, ovoz, aytiladigani, ekrandagi yozuv ([a], [the] — ajratilgan artikl, [0] — artikl yo'q), o'zbekchasi
L = [("c1", "n", "A bird stole a stone. A man wants it back.", "[A] bird stole [a] stone. [A] man wants it back.", "Bir qush bitta tosh o'g'irladi. Bir odam uni qaytarib olmoqchi."),
 ("c2", "n", "All of this happened because of one very small word.", "All of this happened because of one very small word.", "Bularning hammasi bitta juda kichkina so'z tufayli bo'ldi."),
 ("n1", "n", "One morning, a man found a stone.", "One morning, [a] man found [a] stone.", "Bir kuni ertalab bir odam bitta tosh topib oldi."),
 ("n2", "n", "There were many like it.", "There were many like it.", "Unaqasi ko'p edi."),
 ("n3", "n", "But the man pushed the stone all day.", "But [the] man pushed [the] stone all day.", "Lekin o'sha odam o'sha toshni kun bo'yi itardi."),
 ("n3b", "n", "The stone came back.", "[The] stone came back.", "Tosh esa qaytib keldi."),
 ("s1", "n", "The sun went down. The moon came up.", "[The] sun went down. [The] moon came up.", "Quyosh botdi. Oy chiqdi."),
 ("s2", "n", "The man fell asleep. And somebody came from the sky.", "[The] man fell asleep. And somebody came from [the] sky.", "Odam uxlab qoldi. Osmondan esa kimdir keldi."),
 ("n5", "n", "In the morning, the stone was gone.", "In [the] morning, [the] stone was gone.", "Ertalab tosh yo'q edi."),
 ("n6", "n", "He found a feather, an old coin, and an umbrella.", "He found [a] feather, [an] old coin and [an] umbrella.", "U bitta pat, eski tanga va soyabon topdi."),
 ("n7", "n", "An hour later, he found a shop.", "[An] hour later, he found [a] shop.", "Bir soatdan keyin u bir do'kon topdi."),
 ("h1", "h", "Hello. I need a stone.", "Hello. I need [a] stone.", "Salom. Menga bitta tosh kerak."),
 ("a1", "a", "A stone? Of course. I have forty.", "[A] stone? Of course. I have forty.", "Toshmi? Albatta. Menda qirqta bor."),
 ("h2", "h", "This is not my stone.", "This is not my stone.", "Bu mening toshim emas."),
 ("a2", "a", "You asked for a stone. This is a stone.", "You asked for [a] stone. This is [a] stone.", "Siz bitta tosh so'radingiz. Mana, bitta tosh."),
 ("n8", "n", "They both know which stone. What should he say?", "They both know which stone. What should he say?", "Qaysi tosh ekanini ikkovi ham biladi. U nima deyishi kerak?"),
 ("h3", "h", "I need thee stone.", "I need [the] stone.", "Menga o'sha tosh kerak."),
 ("a3", "a", "Oh. Thee stone.", "Oh. [The] stone.", "Ha. O'sha tosh."),
 ("a3b", "a", "Sorry. We are closed.", "Sorry. We are closed.", "Uzr. Do'kon yopildi."),
 ("n9", "n", "The bird flew away. The man ran after it.", "[The] bird flew away. [The] man ran after it.", "Qush uchib ketdi. Odam uning orqasidan yugurdi."),
 ("h4", "h", "Stop that bird!", "Stop that bird!", "Anavi qushni to'xtating!"),
 ("k1", "o", "Which bird?", "Which bird?", "Qaysi qushni?"),
 ("h5", "h", "The bird with the stone!", "[The] bird with [the] stone!", "Tosh ko'targan qushni!"),
 ("n10", "n", "He took the first cart he saw. It was the slowest cart in town.", "He took [the] first cart he saw. It was [the] slowest cart in town.", "U ko'zi tushgan birinchi aravani oldi. Bu shahardagi eng sekin arava edi."),
 ("n11", "n", "But it was on the steepest hill.", "But it was on [the] steepest hill.", "Lekin u eng tik tepalikda turgan edi."),
 ("n11b", "n", "The cart flew.", "[The] cart flew.", "Arava uchib ketdi."),
 ("n12", "n", "The stone came back. Again.", "[The] stone came back. Again.", "Tosh qaytib keldi. Yana."),
 ("h6", "h", "You are a thief!", "You are [a] thief!", "Siz o'g'risiz!"),
 ("a4", "a", "I am not a thief. I am a businessman.", "I am not [a] thief. I am [a] businessman.", "Men o'g'ri emasman. Men tadbirkorman."),
 ("a5", "a", "Fine. Take it. One coin a day.", "Fine. Take it. One coin [a] day.", "Mayli, oling. Kuniga bitta tanga."),
 ("h7", "h", "Why do you steal?", "Why do you steal?", "Nega o'g'irlaysiz?"),
 ("a6", "a", "Birds love coins.", "[0] Birds love [0] coins.", "Qushlar tangani yaxshi ko'radi."),
 ("q0", "n", "Your turn.", "Your turn.", "Endi siz."),
 ("q1", "n", "She is an engineer.", "She is [an] engineer.", "U muhandis."),
 ("q2", "n", "Look at the moon.", "Look at [the] moon.", "Oyga qarang."),
 ("q3", "n", "He falls down twice a day.", "He falls down twice [a] day.", "U kuniga ikki marta yiqiladi."),
 ("n11x", "n", "There are many stones.", "There are many stones.", "Toshlar ko'p."),
 ("n12x", "n", "I am thee stone.", "I am [the] stone.", "Men esa o'sha toshman.")]
RU = dict(
 r1=dict(p="a", uz="Narsa birinchi marta tilga olinsa. Ko'pdan bittasi, qaysiligi hali muhim emas.", x=[("[a] man", "bir odam"), ("[a] stone", "bitta tosh"), ("[a] morning", "bir tong")]),
 r2=dict(p="the", uz="Ikkinchi marta aytilsa. Endi gap qaysi biri haqida ekani ma'lum.", x=[("First, [a] stone.", "avval qandaydir tosh"), ("After that, [the] stone.", "keyin o'sha tosh")]),
 r3=dict(p="the", uz="Bittagina bo'lsa. «Qaysi quyosh?» deb hech kim so'ramaydi.", x=[("[the] sun", "quyosh"), ("[the] moon", "oy"), ("[the] sky", "osmon")]),
 r4=dict(p="an", uz="Keyingi so'z unli tovush bilan boshlansa. Harfga emas, tovushga qarang.", x=[("[an] umbrella", "soyabon"), ("[an] hour", "bir soat, bunda h o'qilmaydi"), ("[a] university", "universitet, «yu» deb boshlanadi")]),
 r5=dict(p="the", uz="Gapning o'zi qaysi biri ekanini aytib tursa.", x=[("[the] bird with [the] stone", "tosh ko'targan qush"), ("[the] man with [the] dog", "iti bor odam"), ("[the] shop on [the] corner", "muyulishdagi do'kon")]),
 r6=dict(p="the", uz="«Eng» deganda, shuningdek first, last va only bilan.", x=[("[the] slowest cart", "eng sekin arava"), ("[the] first cart", "birinchi arava"), ("[the] only way", "yagona yo'l")]),
 r7=dict(p="a", uz="Kim ekanini yoki kasbini aytganda. O'zbekchada bu so'z aytilmaydi, shuning uchun ko'p unutiladi.", x=[("He is [a] thief.", "U o'g'ri."), ("She is [a] teacher.", "U o'qituvchi.")]),
 r8=dict(p="a", uz="«Har bir» ma'nosida: kuniga, haftasiga, kilosiga.", x=[("once [a] day", "kuniga bir marta"), ("twice [a] week", "haftasiga ikki marta"), ("two coins [a] kilo", "kilosi ikki tanga")]),
 r9=dict(p="", uz="Umuman gapirganda artikl yo'q: ko'plikda ham, sanalmaydigan narsada ham.", x=[("[0] Birds love [0] coins.", "Qushlar tangani yaxshi ko'radi."), ("[0] Stones are heavy.", "Toshlar og'ir bo'ladi."), ("[0] Water is free.", "Suv tekin.")]))
SAY = {"[a] morning": "A morning."}
for r, q in RU.items():
    for i, (en, uz) in enumerate(q["x"]):
        t = re.sub(r"\[0\] ?", "", en); t = re.sub(r"[\[\]]", "", t); t = t[0].upper() + t[1:] + ("" if t[-1] in ".!" else "."); L.append((f"{r}{i}", "n", t, en, uz))
out = {}
for k0, c, t, en, uz in L:
    assert not set("—ʻ‘ʼ’") & set(uz + en); f = O2 + k0 + ".wav"; a = tts(t, VO[c][0], {"n": .85, "h": .83, "a": .86, "o": .9}[c], pt=(VO[c] + (1,))[2]); sf.write(f, a, SR); d = len(a) / SR
    lip = line(f, t.replace("hee ", "he ")) if c != "n" else ""
    out[k0] = dict(c=c, en=en, uz=uz, d=round(d, 3), lip=lip); print(k0, round(d, 2), t)
out['RU'] = {k: dict(p=q['p'], uz=q['uz'], x=[dict(en=a, uz=b) for a, b in q['x']]) for k, q in RU.items()}
json.dump(out, open(O2 + "d01.json", "w"), ensure_ascii=False)
