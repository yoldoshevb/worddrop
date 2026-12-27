"""1-dars mashqlari: a / an / the. Matn va ovoz → fronted/dars/1.v1.json, 1a.v1.bin … (Kokoro)
  python3 tools/dars/l01.py        (ovoz /tmp/dars/l01 da keshlanadi)
Yozuv: {a} — bo'sh joy, [a] — belgi, [a>an] — xato va to'g'risi, 0 — artikl yo'q. Gap boshidagi bo'shliqdan keyingi so'z kichik harfda yoziladi."""
import sys, os, json, re, hashlib, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); os.chdir(R); V = "v1"
# qoida: [artikl, sarlavha, izoh, misol, tarjimasi, videodagi joyi]
RU = dict(
 r1=["a", "Birinchi marta aytilsa", "Narsa birinchi marta tilga olindi. Ko'pdan bittasi, qaysiligi muhim emas.", "I found [a] stone.", "Bitta tosh topdim.", [12.46, 27.69]],
 r2=["the", "Ikkinchi marta aytilsa", "Narsa oldinroq aytilgan. Endi qaysi biri ekani ma'lum.", "[The] stone came back.", "O'sha tosh qaytib keldi.", [27.69, 42.32]],
 r3=["the", "Bittagina bo'lsa", "Bunday narsa bittagina. «Qaysi biri?» deb hech kim so'ramaydi.", "Look at [the] moon.", "Oyga qarang.", [42.32, 54.17]],
 r4=["an", "Unli tovushdan oldin", "Harfga emas, tovushga qarang: unli tovushdan oldin an, undoshdan oldin a.", "It takes [an] hour.", "Bir soat ketadi.", [63.11, 77.03]],
 r5=["the", "Qaysi biri ekani aytilsa", "Gapning o'zi qaysi biri ekanini aytib turibdi.", "[the] bird with [the] stone", "tosh ko'targan qush", [114.81, 131.57]],
 r6=["the", "Eng, birinchi, oxirgi, yagona", "«Eng», first, last va only bilan doim the.", "[the] slowest cart", "eng sekin arava", [131.57, 150.67]],
 r7=["a", "Kasbi yoki kimligi", "Kim ekani yoki kasbi aytilsa, a yoki an kerak. O'zbekchada bu so'z yo'q, shuning uchun unutiladi.", "She is [a] teacher.", "U o'qituvchi.", [157.46, 169.89]],
 r8=["a", "Har bir ma'nosida", "Kuniga, haftasiga, kilosiga: bu yerda a «har bir» degani.", "once [a] day", "kuniga bir marta", [169.89, 181.81]],
 r9=["0", "Umuman gapirilsa", "Gap umuman hammasi haqida. Ko'plikda ham, sanalmaydigan narsada ham artikl yo'q.", "[0] Birds love [0] coins.", "Qushlar tangani yaxshi ko'radi.", [181.81, 196.05]])
# 1-mashq: sahna. o — toshlar [x, y, o'lcham, rang, ustidagi narsa]; ok — to'g'ri raqamlar; kim aytadi; rl=1 — birma-bir dumalab keladi
P, G, O, B, T, Y = "", "#2F9A2A", "#E8501E", "#1F78D1", "#0E9C96", "#F5A800"
F = [
 ["r1", "o", "Give me a stone.", "Menga bitta tosh bering.", dict(o=[[.14, 0, .5, G], [.38, .5, .62, O], [.6, .05, .5, B], [.84, .4, .56, Y]], ok=[0, 1, 2, 3]), "Istalgani to'g'ri. a dedi, demak qaysiligi muhim emas."],
 ["r5", "h", "Give me the green stone.", "Yashil toshni bering.", dict(o=[[.16, .4, .56, B], [.4, 0, .5, O], [.62, .5, .6, G], [.86, .1, .5, Y]], ok=[2]), "Yashili bitta. Gap qaysi biri ekanini aytdi, shuning uchun the."],
 ["r6", "a", "I want the biggest stone.", "Menga eng katta tosh kerak.", dict(o=[[.13, .2, .42, Y], [.4, .45, .56, B], [.7, .2, .92, O], [.92, .75, .4, G]], ok=[2]), "Eng kattasi faqat bitta bo'ladi, shuning uchun the."],
 ["r1", "o", "Give me a small stone.", "Menga bitta kichik tosh bering.", dict(o=[[.15, .5, .86, O], [.42, .1, .36, B], [.62, .7, .36, G], [.84, .2, .84, Y]], ok=[1, 2]), "Kichigi ikkita, ikkovi ham bo'ladi. a dedi, demak istalgan bittasi."],
 ["r5", "h", "Give me the stone with the bird.", "Ustida qush turgan toshni bering.", dict(o=[[.16, .4, .56, B], [.44, .3, .6, G, "bird"], [.72, .1, .5, B], [.9, .7, .46, B]], ok=[1]), "«Qush turgan tosh» dedi. Endi qaysi biri ekani aniq, shuning uchun the."],
 ["r6", "a", "I want the last stone.", "Menga oxirgi tosh kerak.", dict(o=[[.86, .3, .54, G], [.63, .5, .54, O], [.4, .25, .54, B], [.15, .5, .54, Y]], ok=[3], rl=1), "Oxirgisi bitta bo'ladi, shuning uchun the."],
 ["r2", "h", "I found a stone. Push the stone!", "Bitta tosh topdim. O'sha toshni itaring!", dict(o=[[.3, .35, .66, P], [.64, .5, .56, O], [.88, .15, .5, T]], ok=[0], fst=0), "Avval a stone dedi, keyin the stone. Demak, boyagi toshning o'zi."],
 ["r3", "o", "Look at the sun!", "Quyoshga qarang!", dict(o=[[.18, .4, .6, B], [.5, .2, .52, O], [.82, .5, .6, G]], ok=["sun"]), "Quyosh bittagina, shuning uchun doim the."]]
# 2-mashq va takrorlash uchun savollar
Q = dict(
 r1=[("There is {a} bird on the roof.", "Tomda bitta qush turibdi."), ("I found {a} coin yesterday.", "Kecha bitta tanga topib oldim."), ("We need {a} bigger cart.", "Bizga kattaroq bir arava kerak."), ("Do you have {a} pen?", "Sizda ruchka bormi?"), ("He is looking for {a} new house.", "U yangi uy qidiryapti, qanaqaligini hali bilmaydi.")],
 r2=[("I saw a dog. {the} dog was asleep.", "Bitta it ko'rdim. It uxlayotgan edi."), ("She bought a hat, but {the} hat was too small.", "U shapka sotib oldi, lekin shapka kichik ekan."), ("A man came in. {the} man was wet.", "Bir odam kirdi. O'sha odam ho'l edi."), ("I ate an apple and a pear. {the} pear was better.", "Olma va nok yedim. Nok mazaliroq edi."), ("We have a cat and a dog. {the} cat is older.", "Bizda mushuk va it bor. Mushuk kattaroq.")],
 r3=[("{the} sun is hot today.", "Bugun quyosh qizdiryapti."), ("Look at {the} sky. It is red.", "Osmonga qarang. Qizarib ketibdi."), ("{the} moon is very bright tonight.", "Bu kecha oy juda yorug'."), ("{the} Earth is round.", "Yer dumaloq."), ("There are many people in {the} world.", "Dunyoda odam ko'p.")],
 r4=[("It takes {an} hour.", "Bir soat ketadi.", "«hour» so'zida h o'qilmaydi, «au» deb boshlanadi."), ("She is wearing {a} uniform.", "U forma kiyib olgan.", "«uniform» «yu» deb boshlanadi, bu undosh tovush."), ("He is {an} honest man.", "U halol odam.", "«honest» so'zida h o'qilmaydi."), ("I have {an} umbrella.", "Menda soyabon bor.", "«umbrella» «a» tovushi bilan boshlanadi."), ("This is {a} European bird.", "Bu Yevropa qushi.", "«European» «yu» deb boshlanadi, bu undosh tovush."), ("It was {an} old coin.", "Bu eski tanga edi.", "Tangadan oldin old turibdi, u unli bilan boshlanadi."), ("There is {a} university in our town.", "Shahrimizda universitet bor.", "«university» «yu» deb boshlanadi, bu undosh tovush.")],
 r5=[("{the} man in the red hat is my uncle.", "Qizil shapkali odam mening amakim."), ("Open {the} door behind you.", "Orqangizdagi eshikni oching."), ("What is {the} name of this street?", "Bu ko'chaning nomi nima?"), ("{the} key on the table is mine.", "Stol ustidagi kalit meniki."), ("Who is {the} woman next to Nino?", "Ninoning yonidagi ayol kim?")],
 r6=[("This is {the} heaviest stone in the village.", "Bu qishloqdagi eng og'ir tosh."), ("Monday is {the} first day of the week.", "Dushanba haftaning birinchi kuni."), ("She is {the} only doctor here.", "U bu yerdagi yagona shifokor."), ("It was {the} worst day of my life.", "Bu hayotimdagi eng yomon kun edi."), ("I missed {the} last bus.", "Oxirgi avtobusga ulgurmadim.")],
 r7=[("My sister is {a} doctor.", "Singlim shifokor."), ("He wants to be {an} actor.", "U aktyor bo'lmoqchi.", "Kasb aytildi. «Actor» unli bilan boshlanadi, shuning uchun an."), ("You are {a} good friend.", "Siz yaxshi do'stsiz.", "Kimligi aytildi, shuning uchun a."), ("I was {a} student then.", "O'shanda talaba edim."), ("She works as {an} engineer.", "U muhandis bo'lib ishlaydi.", "Kasb aytildi. «Engineer» unli bilan boshlanadi, shuning uchun an.")],
 r8=[("I run three times {a} week.", "Haftasiga uch marta yuguraman."), ("Apples cost two dollars {a} kilo.", "Olmaning kilosi ikki dollar."), ("He drives at sixty miles {an} hour.", "U soatiga oltmish mil tezlikda haydaydi.", "«Har soatda» degani. «Hour» unli tovush bilan boshlanadi, shuning uchun an."), ("The shop opens once {a} month.", "Do'kon oyiga bir marta ochiladi."), ("I call my mother twice {a} day.", "Onamga kuniga ikki marta qo'ng'iroq qilaman.")],
 r9=[("{0} dogs are loyal.", "Itlar sodiq bo'ladi."), ("I don't drink {0} coffee.", "Men qahva ichmayman."), ("{0} life is hard.", "Hayot qiyin."), ("She is afraid of {0} birds.", "U qushlardan qo'rqadi."), ("He collects {0} stones.", "U tosh yig'adi."), ("{0} money is not everything.", "Pul hamma narsa emas.")])
Q["r1"][3] = ("Do you have {a} pen?", "Sizda bitta ruchka topiladimi?")
# 3-mashq: Arsenning e'lonlari, bittadan xato
X = [("r7", "He is [0>a] teacher, and she is [an] artist.", "U o'qituvchi, u esa rassom."), ("r4", "I waited for [a>an] hour in [the] rain.", "Yomg'irda bir soat kutdim.", "«hour» so'zida h o'qilmaydi, unli tovush bilan boshlanadi."), ("r3", "[The] sun went down, and [a>the] moon came up.", "Quyosh botdi, oy chiqdi."),
 ("r9", "I like [0] tea, but I hate [the>0] coffee.", "Choyni yaxshi ko'raman, qahvani yomon ko'raman."), ("r1", "There is [the>a] stone on [the] road.", "Yo'lda bitta tosh yotibdi."), ("r6", "It was [a>the] worst day of [the] year.", "Bu yilning eng yomon kuni edi."),
 ("r2", "I found [a] key. [A>The] key opens this door.", "Bitta kalit topdim. O'sha kalit shu eshikni ochadi."), ("r8", "She goes to [the] gym twice [the>a] week.", "U sport zalga haftasiga ikki marta boradi."), ("r4", "He is [an>a] university student with [an] old bike.", "U eski velosipedli universitet talabasi.", "«university» «yu» deb boshlanadi, bu undosh tovush."),
 ("r5", "[The] man with [the] dog is in [a>the] shop next to us.", "Itli odam yonimizdagi do'konda."), ("r9", "[The>0] birds love [0] coins.", "Qushlar tangani yaxshi ko'radi, hammasi."), ("r6", "You are [a>the] first person to ask [the] price.", "Narxini so'ragan birinchi odam sizsiz.")]
# 4-mashq: hikoya. (gap, tarjima, rasm, har bo'shliqning qoidasi)
S = [("Last week, Arsen bought {an} old clock.", "O'tgan hafta Arsen bitta eski soat sotib oldi.", "face:arsen:up", "r1"), ("{the} clock was broken.", "Soat buzuq ekan.", "face:arsen:sad", "r2"), ("He took it to {a} shop. {the} shop was on {the} corner.", "Uni bir do'konga olib bordi. Do'kon muyulishda edi.", "vista:town", "r1 r2 r5"),
 ("{the} woman in the shop was {an} engineer.", "Do'kondagi ayol muhandis edi.", "face:vera:calm", "r5 r7"), ("She looked at it for {an} hour.", "Unga bir soat tikilib qaradi.", "face:vera:calm", "r4"), ("This is {the} oldest clock in {the} world, she said.", "Bu dunyodagi eng eski soat, dedi u.", "face:vera:up", "r6 r3"),
 ("It is right twice {a} day.", "U kuniga ikki marta to'g'ri ko'rsatadi.", "face:vera:up", "r8"), ("Arsen was happy. {0} birds do not need {0} clocks.", "Arsen xursand bo'ldi. Qushlarga soat kerak emas.", "face:arsen:up", "r9 r9"), ("He sold it to {the} first person he met.", "Uni birinchi uchragan odamga sotib yubordi.", "vista:stall", "r6"),
 ("It was {a} man with a big stone.", "Bu katta toshli bir odam edi.", "face:hero:calm", "r1")]
WHO = {"o": "nino", "h": "hero", "a": "arsen"}
def plain(t, right=True):
    t = re.sub(r"\[([^\]>]*)>([^\]]*)\]", r"[\2]", t); t = re.sub(r"[\[{](0)[\]}] ?", "", t); t = re.sub(r"[\[{]([^\]}]*)[\]}]", r"\1", t); return re.sub(r"(^|[.!?] )([a-z])", lambda m: m[1] + m[2].upper(), t)
def pack_audio(n, out, J, V):
    """Gaplarni ovozlashtirib, to'plamlarga (n + a…d .bin) yig'adi va <n>.<V>.json ni yozadi"""
    sys.path[:0] = ["tools"]; a0 = sys.argv; sys.argv = ["x", "words", "0", "1", "/dev/null"]; G = {"__name__": "x"}; exec(open("tools/tosh_audio.py").read().split('if sys.argv[1] == "story"')[0].replace("os.path.dirname(__file__)", "'tools'"), G); VO, tts, mp3 = G["VO"], G["tts"], G["mp3"]; C = f"/tmp/dars/l{n:02}/"; os.makedirs(C, exist_ok=True); B = {}; A = []
    for (f, t, c) in J:
        p = C + hashlib.md5((t + c).encode()).hexdigest()[:12] + ".mp3"
        if not os.path.exists(p): v, s, *q = VO[c]; mp3(tts(t, v, s * .93, pt=q[0] if q else 1), p, "48k")
        d = open(p, "rb").read(); b = B.setdefault(f, bytearray()); A.append([f, len(b), len(d)]); b += d
    out["a"] = A; [open(f"fronted/dars/{n}{f}.{V}.bin", "wb").write(b) for f, b in B.items()]; json.dump(out, open(f"fronted/dars/{n}.{V}.json", "w"), ensure_ascii=False, separators=(",", ":")); print(len(J), {f: len(b) // 1024 for f, b in B.items()})
if __name__ == "__main__":
    J = {}; pk = lambda f, t, c: J.setdefault((f, t, c), len(J))
    out = dict(n=1, t="a, an, the", s="Eng kichik so'zlar, eng katta janjal", len=229.4, vid=dict(h=f"dars/1-1080.{V}.mp4", l=f"dars/1-720.{V}.mp4"), im=f"dars/1.{V}.webp", ru=RU,
      f=[[r, WHO[v], en, uz, o, w, pk("a", en, v)] for r, v, en, uz, o, w in F],
      q={r: [[z[0], z[1], z[2] if len(z) > 2 else "", pk("b", plain(z[0]), "nvoh"[(i + int(r[1])) % 4]), ["dog", "vera", "nino", "hero"][(i + int(r[1])) % 4]] for i, z in enumerate(L)] for r, L in Q.items()},
      x=[[z[0], z[1], z[2], z[3] if len(z) > 3 else "", pk("c", plain(z[1]), "a")] for z in X], y=[[a, b, c, d.split(), pk("d", plain(a), "n")] for a, b, c, d in S])
    if "check" in sys.argv: [print(k) for k in J]; sys.exit()
    pack_audio(1, out, J, V)
