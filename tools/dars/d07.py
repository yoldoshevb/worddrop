"""7-dars: Past Simple. Kecha tosh shu yerda edi, bugun yo'q. Yigit guvohlardan so'rab chiqadi. python3 tools/dars/d07.py → /tmp/dars/d07/"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from lines import build
# n hikoyachi, h yigit, v Vera, r Samir, s Viktor, w Otto, a Arsen, m Mila, e Emil, t Leo. Matni bo'sh satrlar — doskada aytiladi
L = [("c1", "n", "Yesterday, the stone was here.", "[Yesterday], the stone [was] here.", "Kecha tosh shu yerda edi."),
 ("h1", "h", "I worked here yesterday.", "I work[ed] here [yesterday].", "Kecha shu yerda ishladim."),
 ("b1", "n", "I worked.", "", ""), ("b2", "n", "She worked.", "", ""), ("b3", "n", "They worked.", "", ""),
 ("q1", "n", "Yesterday he visited a friend.", "Yesterday he [visited] a friend.", "Kecha u do'stini yo'qlab bordi."),
 # Vera: yozilishi va o'qilishi
 ("v1", "v", "Good morning! I closed my shop at six.", "Good morning! I clos[ed] my shop at six.", "Xayrli tong! Do'konimni oltida yopdim."),
 ("h2", "h", "And then?", "And then?", "Keyin-chi?"),
 ("v2", "v", "Then I carried a lamp up the hill.", "Then I carr[ied] a lamp up the hill.", "Keyin tepalikka chiroq olib chiqdim."),
 ("m1", "n", "Close. Closed.", "", ""), ("m2", "n", "Carry. Carried.", "", ""), ("m3", "n", "Stop. Stopped.", "", ""),
 ("x1", "n", "Worked. Stopped.", "", ""), ("x2", "n", "Closed. Carried.", "", ""), ("x3", "n", "Wanted. Started.", "", ""),
 # Samir: o'zgaradigan fe'llar
 ("r1a", "r", "I saw your stone last night.", "I [saw] your stone [last~night].", "Kecha kechqurun toshingizni ko'rdim."),
 ("h3", "h", "Where did it go?", "Where [did] it go?", "U qayerga ketdi?"),
 ("r2a", "r", "It went up the hill.", "It [went] up the hill.", "Tepalikka chiqib ketdi."),
 ("h4", "h", "Up?", "Up?", "Tepaga?"),
 ("g1", "n", "Go. Went.", "", ""), ("g2", "n", "See. Saw.", "", ""), ("g3", "n", "Come. Came.", "", ""), ("g4", "n", "Take. Took.", "", ""),
 ("q2", "n", "They went to the sea last week.", "They [went] to the sea last week.", "Ular o'tgan hafta dengizga borishdi."),
 # Viktor: was, were
 ("s1", "s", "It was very heavy.", "It [was] very heavy.", "U juda og'ir edi."),
 ("h5", "h", "What was heavy?", "What [was] heavy?", "Nima og'ir edi?"),
 ("s2", "s", "My books. My books were heavy.", "My books. My books [were] heavy.", "Kitoblarim. Kitoblarim og'ir edi."),
 ("k1", "n", "I was tired.", "", ""), ("k2", "n", "She was at home.", "", ""), ("k3", "n", "We were late.", "", ""),
 # Otto: vaqt so'zlari
 ("h6", "h", "Good morning, Otto!", "Good morning, Otto!", "Xayrli tong, Otto!"),
 ("w1", "w", "Morning? I went to bed two hours ago.", "Morning? I [went] to bed [two~hours~ago].", "Tong? Men ikki soat oldin yotdim-ku."),
 ("t1", "n", "I saw her yesterday.", "", ""), ("t2", "n", "We met last week.", "", ""), ("t3", "n", "He left two days ago.", "", ""),
 ("q3", "n", "She came home an hour ago.", "She came home an hour [ago].", "U bir soat oldin uyga keldi."),
 # Arsen: didn't
 ("a1", "a", "I didn't push it. I sold tickets.", "I [didn't] push it. I [sold] tickets.", "Men uni itarmadim. Men chipta sotdim."),
 ("d1", "n", "I didn't see it.", "", ""), ("d2", "n", "He didn't go.", "", ""), ("d3", "n", "They didn't come.", "", ""),
 ("q4", "n", "He didn't drink coffee.", "He didn't [drink] coffee.", "U qahva ichmadi."),
 # Mila: did you
 ("h7", "h", "Did you sleep well?", "[Did] you sleep well?", "Yaxshi uxladingizmi?"),
 ("m4", "m", "No, I didn't. I worked late.", "No, I [didn't]. I work[ed] late.", "Yo'q. Kechgacha ishladim."),
 ("i1", "n", "Did she call?", "", ""), ("i2", "n", "Yes, she did.", "", ""), ("i3", "n", "No, she didn't.", "", ""),
 # Emil: where did
 ("h8", "h", "Emil, where did everybody go last night?", "Emil, [where~did] everybody go [last~night]?", "Emil, kecha kechqurun hamma qayerga ketdi?"),
 ("e1", "e", "You came to me. They went to your stone.", "You [came] to me. They [went] to your stone.", "Sen menikiga kelding. Ular toshing oldiga borishdi."),
 ("w2", "n", "What did you do?", "", ""), ("w3", "n", "Where did she go?", "", ""), ("w4", "n", "When did it start?", "", ""),
 # tepada
 ("n1", "n", "The stone was on top of the hill.", "The stone [was] on top of the hill.", "Tosh tepalikning ustida edi."),
 ("h9", "h", "Who pushed it?", "Who push[ed] it?", "Uni kim itardi?"),
 ("l1", "t", "We did!", "We [did]!", "Biz!"),
 ("o1", "n", "Who pushed it?", "", ""), ("o2", "n", "Who saw it?", "", ""), ("o3", "n", "What happened?", "", ""),
 ("n2", "n", "Last night, they pushed it together.", "[Last~night], they push[ed] it together.", "Kecha kechqurun ular uni birga itarishdi."),
 ("n3", "n", "It took four hours.", "It [took] four hours.", "Bunga to'rt soat ketdi."),
 ("s3", "s", "You do this every day?", "You do this every day?", "Siz buni har kuni qilasizmi?"),
 ("h10", "h", "Yes. Every day.", "Yes. Every day.", "Ha. Har kuni."),
 ("n4", "n", "Then the wind came. The stone rolled down.", "Then the wind [came]. The stone roll[ed] down.", "Keyin shamol keldi. Tosh pastga dumalab ketdi."),
 ("q0", "n", "Your turn.", "", ""), ("q5", "n", "Where did they go yesterday?", "Where [did] they go yesterday?", "Ular kecha qayerga borishdi?"), ("q6", "n", "We were at home last night.", "We [were] at home last night.", "Kecha kechqurun uyda edik."), ("q7", "n", "The bus stopped here.", "The bus [stopped] here.", "Avtobus shu yerda to'xtadi."),
 ("z1", "n", "That day, nobody went down alone.", "That day, nobody [went] down alone.", "O'sha kuni hech kim pastga yolg'iz tushmadi.")]
if __name__ == "__main__": build("d07", L, {})
