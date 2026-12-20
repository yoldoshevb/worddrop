#!/usr/bin/env python3
"""Multilevel Speaking Part 2 — bitta rasm + 3 savol, 1 daq tayyorlanish, 2 daq gapirish (rasm tasvirlanmaydi).
Manba: fronted/ml-speaking/p2/v1/p2.json (rasmlar va savollar) + quyidagi namuna javoblar (M).
Natija: fronted/ml-sk/p2.v1.json. Rollar: '1' tajriba (o'tmish hikoyasi), '2' ta'sir, '3' umumiy fikr.
"""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

ROLES = {
 '1': ['1-savol: tajriba', "Qisqa hikoya: qachon, qayerda, nima bo'ldi, nima his qildingiz. O'tgan zamonlar (I decided, I was doing, I had never …)."],
 '2': ['2-savol: ta\'sir', "Natija va o'zgarish: «Since then, …», «It taught me …», «Before that … but now …»."],
 '3': ['3-savol: umumiy fikr', "Odamlar haqida umumiy: 2 omil yoki sabab, eng muhimini ajrating: «The biggest factor is …»."],
}
METHOD = [
 ["1 daqiqani qanday ishlatish",
  "Har savol uchun 2–3 kalit so'z belgilang: 1-savol — voqea (qachon? qayerda? nima?), 2-savol — o'zgarish, 3-savol — ikki omil. To'liq gap yozmang.",
  ["Tayyorlanishda eng foydali ish qaysi?", ["Rasmni batafsil tasvirlashni rejalashtirish", "Har savolga 2–3 kalit so'z belgilash", "Birinchi savolga to'liq matn yozish"], 1,
   "Rasm faqat mavzu beradi. Kalit so'zlar uchala savolni vaqtga sig'dirishga yordam beradi."]],
 ["Rasmni tasvirlamang",
  "Imtihon «candidates don't describe the picture» deydi. Darhol 1-savolga o'ting: «I'd like to talk about the time when …».",
  ["Eng yaxshi boshlanish qaysi?", ["In this picture I can see a man and a woman.", "I'd like to talk about the time when I decided to change schools.", "This photo is very interesting."], 1,
   "Birinchi gapdan savolga javob — rasm tasviri ball bermaydi."]],
 ["1-savol: hikoya qiling",
  "Tajriba savoli — qisqa voqea. Fon uchun Past Continuous (I was studying …), voqea uchun Past Simple (I decided …), oldingi holat uchun Past Perfect (I had never …).",
  ["Qaysi gap hikoya fonini to'g'ri beradi?", ["I study in Year 10 when my teacher suggested it.", "I was studying in Year 10 when my teacher suggested it.", "I have studied in Year 10 when my teacher suggests it."], 1,
   "Fon — Past Continuous, qisqa voqea — Past Simple."]],
 ["2-savol: o'zgarishni ko'rsating",
  "Ta'sir savoliga «oldin → keyin» bilan javob bering: «Before that, I … . Since then, I've …». Present Perfect hozirgacha davom etgan natijani bildiradi.",
  ["Ta'sirni eng yaxshi ko'rsatadigan gap:", ["It was good.", "Since then, I've become much more confident about speaking in public.", "I liked it very much."], 1,
   "«Since then» + Present Perfect — o'zgarish aniq eshitiladi."]],
 ["3-savol: umumlashtiring",
  "Endi o'zingiz haqingizda emas, odamlar haqida: «In general, people …». 2 omil ayting va eng muhimini ajrating. Vaqt oxirida bitta yakun gap.",
  ["3-savol uchun eng yaxshi boshlanish:", ["I think I decided it because of my mother.", "In general, I'd say the biggest factor for most people is money, but family also matters a lot.", "Factors are important."], 1,
   "Umumiy fikr, bir nechta omil va ularni solishtirish — B2 belgisi."]],
]
PHRASES = [
 ["Boshlash (1-savol)", ["I'd like to talk about the time when …", "One experience that comes to mind is …", "It happened about two years ago, when …"]],
 ["Hikoya", ["At first, I was …", "I had never … before, so …", "In the end, …", "What I remember most is …"]],
 ["Ta'sir (2-savol)", ["Since then, I've …", "It taught me that …", "Looking back, I realise …", "Before that I …, but now …"]],
 ["Umumiy fikr (3-savol)", ["In general, people tend to …", "The biggest factor is probably …", "It also depends on …", "Another important reason is …"]],
 ["Yakun", ["So overall, …", "That's why I think …"]],
]
DRILLS = {
 'past2': [
  ["When my teacher called, I ____ for my exams.", ["was preparing", "prepare", "have prepared"], 0, "Fon harakati (o'sha payt davom etayotgan) — Past Continuous."],
  ["I ____ never ____ abroad before that trip, so I was nervous.", ["had / been", "have / been", "was / go"], 0, "Voqeadan oldingi holat — Past Perfect: had + V3."],
  ["Two years ago, I finally ____ to learn programming.", ["decided", "decide", "have decided"], 0, "Aniq o'tgan vaqt (two years ago) — Past Simple."],
  ["Since then, I ____ much more independent.", ["have become", "became", "become"], 0, "«Since then» — hozirgacha davom etgan natija: Present Perfect."],
  ["While we ____ dinner, my father told us the news.", ["were having", "had", "have"], 0, "«While» + davom etayotgan fon — Past Continuous."],
  ["By the time I arrived, the lesson ____.", ["had already started", "already started", "has already started"], 0, "Boshqa o'tgan voqeadan oldin — Past Perfect."],
  ["I ____ the city for three years now.", ["have lived in", "lived in", "am living in since"], 0, "Hozirgacha davom etayotgan muddat — Present Perfect + for."],
  ["At first, I ____ that it was a mistake.", ["thought", "was thought", "have thought"], 0, "Hikoyadagi oddiy o'tgan fikr — Past Simple."],
 ],
 'effect': [
  ["Qaysi gap ta'sirni eng aniq ko'rsatadi?", ["It was interesting.", "Since then, I've stopped worrying about other people's opinions.", "I remember it."], 1, ""],
  ["Qaysi gap «oldin → keyin» ni ko'rsatadi?", ["Before that, I was quite shy, but now I enjoy speaking in class.", "I was shy.", "Now it is good."], 0, ""],
  ["Qaysi gap xulosani tabiiy aytadi?", ["Looking back, I realise it was the best decision I've made.", "So, decision.", "That's all about it."], 0, ""],
  ["Qaysi gap natijani misol bilan beradi?", ["It helped me.", "It helped me a lot — for example, I now plan my week every Sunday.", "Help is good."], 1, ""],
  ["Qaysi gap o'zgarishni o'lchaydi?", ["My English became better.", "My English improved so much that I passed the B2 exam six months later.", "English is useful."], 1, ""],
 ],
 'gen': [
  ["3-savol: «What makes people choose a job?» — eng yaxshi javob:", ["I chose my job because of my uncle.", "In general, people choose a job for money, but interest and family expectations also matter.", "Jobs are important for people."], 1, ""],
  ["Qaysi ibora umumlashtiradi?", ["People tend to …", "I always …", "Yesterday I …"], 0, ""],
  ["Omillarni solishtirish uchun:", ["The biggest factor is probably …, but … also matters.", "Factor one, factor two.", "I don't know the factors."], 0, ""],
  ["Qaysi biri «depends» bilan to'g'ri?", ["It depends on the person's age and situation.", "It depends of the person.", "It is depend on people."], 0, ""],
  ["Qaysi biri umumiy gapni misol bilan kuchaytiradi?", ["Many students choose a university because of its location — for instance, my friends all stayed in Tashkent.", "Students choose.", "Location."], 0, ""],
 ],
}
DRILL_LIST = [['past2', "O'tgan zamonlar", "Hikoya uchun Past Simple, Continuous, Perfect"], ['effect', "Ta'sirni ko'rsating", "Since then, It taught me …"], ['gen', "Umumlashtiring", "In general, people tend to …"]]
DRILL_PRE = {'past2': "Bo'shliqqa mos zamon", 'effect': "Eng yaxshi variant", 'gen': "Eng yaxshi variant"}

try:
    from mlsk_p2_models import M   # id -> ([1-savol gaplar], [2-savol], [3-savol], lug'at, iboralar)
except Exception:
    M = {}

def wc(s): return len(re.findall(r"[A-Za-z0-9'’-]+", s))
if __name__ == '__main__':
    src = os.path.join(ROOT, 'fronted', 'ml-speaking', 'p2', 'v1', 'p2.json')
    bank = json.load(open(src))
    out = []
    for b in bank:
        if b['id'] not in M: print('namuna yo\'q:', b['id']); continue
        a1, a2, a3, voc, keys = M[b['id']]
        segs = [['1', s] for s in a1] + [['2', s] for s in a2] + [['3', s] for s in a3]
        pic = b['pics'][0] if 'pics' in b else b['pic']
        out.append({'id': b['id'], 'topic': b['topic'], 'pic': {'url': 'ml-speaking/p2/v1/' + pic['url'], 'desc': pic['desc']},
                    'qs': b['qs'], 'm': segs, 'n': sum(wc(s) for _, s in segs), 'v': voc, 'k': keys})
    D = {'v': 1, 'src': "oliygoh.uz — Multilevel speaking format namunasi; rasmlar: WordDrop (sun'iy intellekt yordamida yaratilgan)",
         'sec': [60, 120], 'roles': ROLES, 'pics': out, 'method': METHOD, 'phr': PHRASES, 'drills': DRILLS, 'drillList': DRILL_LIST, 'drillPre': DRILL_PRE}
    json.dump(D, open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p2.v1.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print('pics', len(out), 'words', min([x['n'] for x in out] or [0]), max([x['n'] for x in out] or [0]))
