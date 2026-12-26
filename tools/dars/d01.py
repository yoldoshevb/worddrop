"""1-dars: a / the. Gaplar va ovoz → /tmp/dars/d01/*.wav, d01.json (davomiylik, og'iz harakati, artikl aytilgan payt)
  python3 tools/dars/d01.py   (tools/tosh_audio.py dagi ovozlar bilan bir xil)"""
import sys, os, json, re, importlib.util, numpy as np, soundfile as sf
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); os.chdir(R); sys.path[:0] = ["tools"]; sys.argv = ["x", "words", "0", "1", "/dev/null"]
src = open("tools/tosh_audio.py").read().split('if sys.argv[1] == "story"')[0].replace("os.path.dirname(__file__)", "'tools'"); exec(src)
s2 = open("tools/tosh_lips.py").read().split("J = {}")[0]; exec(s2)
O2 = "/tmp/dars/d01/"; os.makedirs(O2, exist_ok=True)
# kalit, ovoz, aytiladigani, ekrandagi yozuv ([a], [the] — ajratilgan artikl), o'zbekchasi
L = [("n1", "n", "One morning, a man found a stone.", "One morning, [a] man found [a] stone.", "Bir kuni ertalab bir odam bitta tosh topib oldi."),
 ("n2", "n", "There were many like it.", "There were many like it.", "Unaqasi ko'p edi."),
 ("n3", "n", "But the man pushed the stone all day.", "But [the] man pushed [the] stone all day.", "Lekin o'sha odam o'sha toshni kun bo'yi itardi."),
 ("n3b", "n", "The stone came back.", "[The] stone came back.", "Tosh esa qaytib keldi."),
 ("n4", "n", "At night, he slept next to the stone.", "At night, he slept next to [the] stone.", "Kechasi u toshning yonida uxladi."),
 ("n5", "n", "Then, one morning, the stone was gone.", "Then, one morning, [the] stone was gone.", "Bir kuni ertalab esa tosh yo'q edi."),
 ("h1", "h", "Hello. I need a stone.", "Hello. I need [a] stone.", "Salom. Menga bitta tosh kerak."),
 ("a1", "a", "A stone? Of course. I have forty.", "[A] stone? Of course. I have forty.", "Toshmi? Albatta. Menda qirqta bor."),
 ("h2", "h", "This is not my stone.", "This is not my stone.", "Bu mening toshim emas."),
 ("a2", "a", "You asked for a stone. This is a stone.", "You asked for [a] stone. This is [a] stone.", "Siz bitta tosh so'radingiz. Mana, bitta tosh."),
 ("n6", "n", "They both know which stone. What should he say?", "They both know which stone. What should he say?", "Qaysi tosh ekanini ikkovi ham biladi. U nima deyishi kerak?"),
 ("h3", "h", "I need thee stone.", "I need [the] stone.", "Menga o'sha tosh kerak."),
 ("a3", "a", "Oh. Thee stone.", "Oh. [The] stone.", "Ha. O'sha tosh."),
 ("n7", "n", "A stone. Any one of them.", "[a] stone", "shulardan istalgan bittasi"),
 ("n8", "n", "The stone. The one we both know.", "[the] stone", "ikkalamiz biladigan o'sha tosh"),
 ("n9", "n", "Your turn. Which words are missing?", "Your turn. Which words are missing?", "Endi siz. Qaysi so'zlar tushib qolgan?"),
 ("n10", "n", "The dog found a bone. Then he hid the bone.", "The dog found [a] bone. Then he hid [the] bone.", "It bitta suyak topdi. Keyin o'sha suyakni yashirdi."),
 ("n11", "n", "There are many stones.", "There are many stones.", "Toshlar ko'p."),
 ("n12", "n", "I am thee stone.", "I am [the] stone.", "Men esa o'sha toshman.")]
out = {}
for k0, c, t, en, uz in L:
    assert not set("—ʻ‘ʼ’") & set(uz + en); f = O2 + k0 + ".wav"; a = tts(t, VO[c][0], {"n": .84, "h": .82, "a": .86}[c]); sf.write(f, a, SR); d = len(a) / SR
    lip = line(f, t.replace("hee ", "he ")) if c != "n" else ""
    out[k0] = dict(c=c, en=en, uz=uz, d=round(d, 3), lip=lip); print(k0, round(d, 2), t)
json.dump(out, open(O2 + "d01.json", "w"), ensure_ascii=False)
