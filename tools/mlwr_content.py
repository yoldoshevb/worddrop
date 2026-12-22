# WordDrop — Multilevel Writing (Task 1.1 / 1.2 / Part 2) kontenti.
# Format manbasi: UZBMB "Yozma ish yangi format namuna" (2025-yil oktabr): Part 1 — bitta kiruvchi xat,
# Task 1.1 do'stga ~50 so'z, Task 1.2 rasmiy ~120–150 so'z; Part 2 — onlayn munozara posti, 180–200 so'z.
# Har topshiriq 0–5 ball; namunada 8 ball → 47 (B1), 12 ball → 61 (B2).
# Barcha topshiriq va namunalar original (real imtihon savollari ko'chirilmagan).
# Ishga tushirish: python3 tools/mlwr_content.py  → fronted/ml-wr/data.v1.json
import json, re, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from mlwr_sets2 import SETS2
from mlwr_p2 import QTYPES, TAGS, P2, IDEAS, ROLEQ
from mlwr_p2b import P2B

ROLES = {
 "1.1": {"g": ["Salomlashish", "«Hi/Hey + ism,» — do'stga «Dear» shart emas."],
         "o": ["Xabarga ishora", "Do'stingiz ham xabarni olgan: qisqa savol yoki yangilik bilan boshlang."],
         "f": ["His-tuyg'u", "Topshiriq «feelings» so'raydi — his-tuyg'uni sababi bilan ayting."],
         "s": ["Taklif", "«What should be done» — 1–2 ta aniq taklif."],
         "q": ["Savol bilan yakun", "Do'stga savol — xat tabiiy va jonli tugaydi."],
         "e": ["Xayrlashish", "Best, / Cheers, / Take care, + ismingiz."]},
 "1.2": {"g": ["Murojaat", "Ism ma'lum: «Dear Mr/Mrs + familiya,» → Yours sincerely. Noma'lum: «Dear Sir or Madam,» → Yours faithfully."],
         "p": ["Maqsad", "Birinchi gap: qaysi xatga javob yozayotganingiz."],
         "f": ["Munosabat", "Tushunish + his-tuyg'u: «While I understand…, I was disappointed…»."],
         "a1": ["1-savolga javob", "Xatdagi birinchi savol — alohida paragraf."],
         "a2": ["2-savolga javob", "Ikkinchi savol — yangi paragraf, «As for…» bilan."],
         "a3": ["3-savolga javob", "Uchinchi savol — «Finally / Regarding…»."],
         "c": ["Yakuniy gap", "Thank you for… / I look forward to…"],
         "e": ["Imzo", "Yours sincerely/faithfully + to'liq ism."]},
 "2":   {"st": ["Pozitsiya", "Birinchi gapdayoq aniq fikr. Rasmiy namunada «stance is not clear» uchun ball tushgan."],
         "r1": ["1-sabab + misol", "Sabab → tushuntirish → aniq misol (shaxsiy yoki real)."],
         "r2": ["2-sabab + misol", "Boshqa tomondan yangi sabab, yana misol bilan."],
         "cn": ["E'tiroz va javob", "Qarshi fikrni tan oling va javob bering — C1 belgisi."],
         "cl": ["Xulosa", "Fikrni boshqa so'zlar bilan takrorlang; forumda o'quvchilarga savol berish mumkin."]},
}

SETS = [
 dict(id="centre", t="Til markazi jadvali", from_="Mrs Karimova, Director",
  ctx="You study English at a language centre. You received an email from the director.",
  msg=[["Dear Student,",0],
       ["From next month, our evening classes will move to Saturday mornings, because the building will be used for national exams on weekday evenings.",0],
       ["We understand this may be difficult for some of you.",0],
       ["Which time on Saturday would suit you best?",1],
       ["Would you be interested in online lessons on weekdays instead?",1],
       ["What else could we do to help you keep studying during this period?",1],
       ["Kind regards,\nMrs Karimova, Director",0]],
  pts=[["Shanba kuni qaysi vaqt qulay", ["morning","afternoon","p.m","a.m","o'clock","time","early","later"]],
       ["Onlayn darslar haqida fikr", ["online","video","zoom","remote","internet"]],
       ["Yana qanday yordam kerak", ["record","material","homework","library","discount","extra","share"]]],
  friend="who also studies at the centre", who="the director", what="the centre",
  q="Should schools replace some exams with project work?",
  m11="""[g]Hi Jasur,
[o]Have you seen the email from the centre? Our evening classes are moving to Saturday mornings! [f]I'm not thrilled, as I work on Saturdays. [s]I think they should offer online lessons on weekdays, or at least record the classes. [q]Shall we write to Mrs Karimova together?
[e]Best,
Aziz""",
  m12="""[g]Dear Mrs Karimova,
[p]Thank you for letting us know about the change to our timetable. [f]While I understand that the building is needed for the national exams, I must admit I was disappointed by the news, as I work part-time on Saturday mornings.
[a1]If the classes have to take place on Saturdays, I would suggest starting them at 2 p.m. rather than early in the morning, as this would allow students with weekend jobs to attend.
[a2]I would also be very interested in online lessons on weekdays. Many of us study in the evenings anyway, so a live video lesson at the usual time would cause the least disruption.
[a3]Finally, it would be extremely helpful if you could record the lessons and share the materials online, so that nobody falls behind.
[c]Thank you for asking for our opinion.
[e]Yours sincerely,
Aziz Rahimov""",
  m2="""[st]In my view, schools should replace at least some exams with project work, because projects measure the skills that people actually need after they leave school.
[r1]The first reason is that exams mostly reward memory. A student can learn fifty dates the night before a history test and forget them a week later. A project, by contrast, makes students research, plan and present their ideas over several weeks, which is much closer to how work is done in real life.
[r2]Secondly, projects teach cooperation. When I prepared a group presentation on water pollution in our region, we had to divide tasks, meet deadlines and settle disagreements. No written exam has ever taught me as much about working with other people.
[cn]Admittedly, projects are harder to mark fairly, and some students let their classmates do most of the work. However, this can be solved with clear criteria and individual reflections, so it is not a reason to reject the idea.
[cl]To sum up, exams still have a place, but a mix of tests and projects would give a far more accurate picture of what students can do. What do others think?"""),

 dict(id="lift", t="Uydagi lift ta'miri", from_="Sardor Aliev, Building Manager",
  ctx="You live in an apartment building. You received a message from the building manager.",
  msg=[["Dear Residents,",0],
       ["The lift in our building is old and will be replaced from 3 March.",0],
       ["The work will take about three weeks, and during this time the lift will not be available.",0],
       ["What kind of help would residents need while the lift is out of service?",1],
       ["Where should we store bicycles and pushchairs temporarily?",1],
       ["We are also planning to improve the courtyard after the work — do you have any suggestions?",1],
       ["Best regards,\nSardor Aliev, Building Manager",0]],
  pts=[["Lift yo'qligida qanday yordam", ["help","carry","elderly","older","shopping","deliver","volunteer","emergency"]],
       ["Velosiped va aravachalar qayerda", ["bicycle","bike","pushchair","store","storage","ground floor","basement","room"]],
       ["Hovli uchun takliflar", ["courtyard","playground","play area","bench","tree","plant","light","garden"]]],
  friend="who lives in the same building", who="the building manager", what="the building management",
  q="Is it better to work for a large company or a small one?",
  m11="""[g]Hi Malika,
[o]Did you get the note about the lift? [f]Three weeks of stairs to the ninth floor — I'm already exhausted just thinking about it! [s]I hope they'll arrange some help for older neighbours with their shopping. Maybe we could volunteer? [q]Are you in?
[e]See you,
Dilnoza""",
  m12="""[g]Dear Mr Aliev,
[p]Thank you for informing us about the replacement of the lift. [f]Although I appreciate that the old lift needs to be changed, I am rather concerned about the next three weeks, especially for elderly residents and families with small children.
[a1]In my opinion, the most useful form of help would be a delivery service for heavy shopping, perhaps organised with volunteers from the building. It would also be reassuring to have a phone number to call in an emergency.
[a2]As for bicycles and pushchairs, the empty room next to the entrance on the ground floor could be used as temporary storage, provided it can be locked.
[a3]Regarding the courtyard, I would suggest adding more benches, brighter lights and a small play area for children.
[c]I look forward to hearing about your plans.
[e]Yours sincerely,
Dilnoza Yusupova""",
  m2="""[st]I believe that, especially at the start of a career, working for a small company is the better choice, although large firms certainly have their attractions.
[r1]The main advantage of a small company is that you learn faster. With fewer employees, everyone has to take on different responsibilities, so a junior designer might also deal with clients and plan budgets. My cousin, who joined a small IT start-up in Tashkent, was leading her own project after just one year.
[r2]Another point is that your work gets noticed. In a large organisation, it is easy to become one name among thousands, whereas in a small team a good idea can quickly reach the director and make a real difference.
[cn]That said, large companies usually offer higher salaries, stable contracts and better training programmes, which matter a great deal to many people, particularly those supporting a family. Yet these benefits often come with strict rules and slow decisions.
[cl]Overall, I would recommend a small company to anyone who wants to grow quickly, and a large one to those who value security above everything else. Which would you choose?"""),

 dict(id="park", t="Markaziy bog'ni qayta qurish", from_="Parks Department, City Council",
  ctx="You live near Central Park. You received a letter from the city council.",
  msg=[["Dear Resident,",0],
       ["The council has decided to redesign Central Park next year.",0],
       ["Some old trees will be removed, and new paths will be built.",0],
       ["Which new facilities would you like to see in the park?",1],
       ["Is there anything in the park that we should definitely keep?",1],
       ["What events could we organise there once the work is finished?",1],
       ["Yours faithfully,\nParks Department, City Council",0]],
  pts=[["Qanday yangi imkoniyatlar", ["gym","playground","café","cafe","toilet","bench","cycle","track","fountain","wi-fi"]],
       ["Nimani saqlab qolish kerak", ["keep","old tree","trees","lake","pond","garden","shade","kept"]],
       ["Qanday tadbirlar", ["concert","festival","market","film","cinema","run","fair","event","picnic"]]],
  friend="who also lives near the park", who="the council", what="the council",
  q="Should public transport in cities be free?",
  m11="""[g]Hey Bekzod,
[o]Have you heard? They're redesigning Central Park! [f]I love the idea of new paths, but I'm upset they're cutting down some old trees — that's where we always sit. [s]I hope they add a running track and outdoor film nights. [q]What do you think?
[e]Cheers,
Timur""",
  m12="""[g]Dear Sir or Madam,
[p]I am writing in response to your letter about the redesign of Central Park. [f]I welcome the plan to modernise the park; however, I was sad to learn that some of the old trees will be removed, as they provide the shade that makes the park so pleasant in summer.
[a1]In terms of new facilities, I would like to see an outdoor gym, a cycle path and, above all, clean public toilets, which the park currently lacks.
[a2]I strongly believe that the small lake and the old plane trees around it should be kept. They are the heart of the park and are loved by people of all ages.
[a3]Once the work is finished, the park could host open-air film evenings, weekend food markets and a family fun run.
[c]Thank you for consulting local residents.
[e]Yours faithfully,
Timur Nazarov""",
  m2="""[st]In my opinion, public transport in large cities should be free, or at least much cheaper than it is now, because the benefits for the whole city would outweigh the costs.
[r1]First of all, free transport would reduce traffic. If people could take the metro or a bus without paying, many of them would leave their cars at home. Tallinn, which made public transport free for its residents in 2013, is often given as an example of how this can work in practice.
[r2]Moreover, it would be fairer. For students and low-income families, daily fares can take a significant part of their budget, and this limits their access to education and jobs.
[cn]Of course, someone has to pay for buses and drivers, and critics argue that free services might become overcrowded and poorly maintained. This is a fair concern, but the money could come from parking fees and congestion charges, which would also discourage driving.
[cl]All things considered, free public transport is an investment in cleaner air and equal opportunities. I would be curious to know whether it would work in your city."""),

 dict(id="app", t="Ilova obunasi qimmatlashdi", from_="The LearnUp Team",
  ctx="You use LearnUp, a language-learning app. You received an email from the company.",
  msg=[["Dear User,",0],
       ["From next month, LearnUp will introduce a new subscription, and the price will increase from 50,000 to 80,000 so'm a month.",0],
       ["Free users will only be able to complete three lessons a day.",0],
       ["Which features do you use most often?",1],
       ["What new features would make the subscription worth the higher price?",1],
       ["Would you prefer to pay monthly or once a year?",1],
       ["Best wishes,\nThe LearnUp Team",0]],
  pts=[["Eng ko'p ishlatadigan bo'limlar", ["vocabulary","listening","flashcard","grammar","test","video","exercise","speaking"]],
       ["Narxga arziydigan yangi imkoniyatlar", ["feedback","offline","download","certificate","teacher","live","practice","add"]],
       ["Oylik yoki yillik to'lov", ["monthly","month","year","yearly","annual","once"]]],
  friend="who also uses the app", who="the LearnUp team", what="the company",
  q="Should schools teach practical life skills instead of some academic subjects?",
  m11="""[g]Hi Sevara,
[o]Did you see LearnUp's email? [f]The price is going up to 80,000 a month — I can't believe it! I mostly use the listening tests, so I'm not sure it's worth it. [s]They should at least add offline lessons. [q]Are you staying or switching?
[e]Take care,
Kamola""",
  m12="""[g]Dear LearnUp Team,
[p]Thank you for your email about the new subscription. [f]I have used LearnUp for over a year and value it highly, but I must say that the increase from 50,000 to 80,000 so'm is quite significant, especially for students.
[a1]The features I use most often are the listening tests and the vocabulary flashcards, which have helped me prepare for my exams.
[a2]To make the higher price worthwhile, I would suggest adding speaking practice with feedback and the option to download lessons for offline use, as the internet connection in my area is not always reliable.
[a3]As for payment, I would prefer a yearly plan, provided it comes with a discount compared to paying monthly.
[c]I hope you will take students' views into account.
[e]Kind regards,
Kamola Ergasheva""",
  m2="""[st]I strongly believe that schools should make room for practical life skills, even if this means spending less time on some academic subjects.
[r1]The most obvious reason is that many young people leave school without knowing how to manage money. They can solve complex equations, yet they have never planned a budget or read a loan agreement. A short course in personal finance could protect them from serious mistakes later in life.
[r2]Another reason is that practical skills build confidence. Learning to cook a simple meal, give first aid or write a formal email gives students a sense of independence that grades alone rarely provide. At my school, a single first-aid workshop turned out to be one of the most memorable lessons of the year.
[cn]Some people worry that this would lower academic standards, and it is true that subjects like mathematics and literature develop important ways of thinking. However, the goal is not to replace them entirely, but to cut repetition and free a few hours a week.
[cl]In conclusion, a balanced timetable would prepare students not only for exams but also for adult life. Do you agree?"""),

 dict(id="dorm", t="Yotoqxonaning yangi qoidalari", from_="Dormitory Administration",
  ctx="You live in a university dormitory. You received a notice from the administration.",
  msg=[["Dear Student,",0],
       ["From next semester, new rules will be introduced in the university dormitory.",0],
       ["Quiet hours will start at 10 p.m., and guests will not be allowed after 8 p.m.",0],
       ["What do you think about these changes?",1],
       ["Which facilities in the dormitory need improvement?",1],
       ["How could we make the dormitory a better place to study?",1],
       ["Regards,\nDormitory Administration",0]],
  pts=[["Yangi qoidalar haqida fikr", ["rule","quiet","guest","strict","fair","10 p.m","8 p.m","support"]],
       ["Qaysi jihozlar yaxshilanishi kerak", ["kitchen","shower","laundry","washing","wi-fi","internet","heating","furniture","cooker"]],
       ["O'qish uchun qulaylik", ["study","desk","library","light","printer","silence","room","area"]]],
  friend="who also lives in the dormitory", who="the administration", what="the administration",
  q="Has technology made people less patient?",
  m11="""[g]Hey Otabek,
[o]Have you read the new dorm rules? [f]Quiet hours from 10 p.m. are fine, but no guests after 8? That's far too strict! [s]I think the administration should fix the kitchen and the slow Wi-Fi first. [q]Shall we raise it at the student meeting?
[e]Talk soon,
Javohir""",
  m12="""[g]Dear Sir or Madam,
[p]I am writing regarding the new dormitory rules announced for next semester. [a1]I fully support the idea of quiet hours from 10 p.m., as many students need a peaceful environment to rest. However, I believe that not allowing guests after 8 p.m. is too strict, since group projects often continue into the evening.
[a2]As far as facilities are concerned, the shared kitchen on the third floor urgently needs new cookers, and the Wi-Fi is too slow for online classes.
[a3]To make the dormitory a better place to study, I would recommend turning the empty room on the ground floor into a study area with desks, good lighting and a printer.
[c]I would be grateful if you could consider these suggestions.
[e]Yours faithfully,
Javohir Tursunov""",
  m2="""[st]There is no doubt in my mind that modern technology has made many of us less patient, although it has also given us tools that save valuable time.
[r1]The clearest example is how we consume information. A few years ago, people happily watched a full film or read a long article. Today, many viewers skip a video if it does not get to the point in the first ten seconds, because platforms have trained us to expect constant novelty.
[r2]Our expectations of service have changed as well. When food can be ordered in two taps and delivered in thirty minutes, even a short delay feels unacceptable. I have noticed that my friends become irritated if a message is not answered within an hour.
[cn]Nevertheless, it would be unfair to blame technology alone. The same devices allow us to learn languages, join online courses and work from home, all of which require considerable patience and discipline. The problem lies in how we use them.
[cl]In short, technology weakens our patience mainly when we use it passively. With a little self-control, it can just as easily help us develop it. How has your own patience changed?"""),

 dict(id="fest", t="Festival kuzga ko'chirildi", from_="Laziz Kamolov, Festival Organiser",
  ctx="You bought a ticket for a summer music festival. You received an email from the organiser.",
  msg=[["Dear Ticket Holder,",0],
       ["Unfortunately, the Summer Music Festival has been moved from June to September because of the expected heatwave.",0],
       ["Your ticket will remain valid for the new date, or you can ask for a full refund.",0],
       ["Will you keep your ticket or ask for a refund?",1],
       ["What could we add to the programme to make the September festival even better?",1],
       ["How should we inform visitors about any future changes?",1],
       ["Best regards,\nLaziz Kamolov, Festival Organiser",0]],
  pts=[["Chipta: saqlaysizmi yoki pulni qaytarasizmi", ["keep","refund","money back","ticket","attend"]],
       ["Dasturga nima qo'shish kerak", ["band","stage","workshop","food","local","family","dance","art","artist"]],
       ["O'zgarishlar haqida qanday xabar berish", ["email","text message","sms","telegram","website","app","notification","social media","instagram"]]],
  friend="who is also going to the festival", who="the organiser", what="the organisers",
  q="Should young people take a gap year before university?",
  m11="""[g]Hi Nodira,
[o]Bad news — the music festival has moved to September because of the heat! [f]I'm a bit disappointed, but honestly, it's a sensible decision. I'm keeping my ticket. [s]They should add some local bands and a food court this time. [q]Are you still coming?
[e]Love,
Zarina""",
  m12="""[g]Dear Mr Kamolov,
[p]Thank you for your email about the change of date. [f]Although I was looking forward to the festival in June, I understand that moving it to September is the right decision, as the safety of visitors must come first.
[a1]I will keep my ticket, since I am free in September and do not want to miss the event.
[a2]To make the festival even better, I would suggest adding a stage for young local bands and a few music workshops for teenagers. A wider choice of food, including vegetarian options, would also be appreciated.
[a3]As for future changes, a Telegram channel would be the fastest way to reach visitors, while important updates could also be sent by text message.
[c]I look forward to the festival in September.
[e]Yours sincerely,
Zarina Mahmudova""",
  m2="""[st]I believe a gap year can be extremely valuable for young people, provided that it is planned carefully rather than spent doing nothing.
[r1]To begin with, a year away from studying gives school leavers time to discover what they really want. Many students choose a university course because of pressure from their parents and then lose interest after a semester. Working or volunteering for a year can help them make a more informed and confident choice.
[r2]In addition, a gap year develops independence. Someone who has worked in a café, travelled on a small budget or taught children in a village returns with practical experience that is hard to gain in a classroom. A friend of mine spent a year volunteering abroad and came back with fluent English and a clear career plan.
[cn]On the other hand, some young people lose the habit of studying, and a year of low-paid work may delay their careers. These risks are real, but they can be reduced by setting clear goals before the year begins.
[cl]In conclusion, a well-organised gap year is not a waste of time but an investment in a better start. Would you take one?"""),
]

def parse(m):
    paras = []
    for line in m.strip().split("\n"):
        segs = re.findall(r"\[([a-z0-9]+)\]([^\[]*)", line)
        if not segs: segs = [(paras[-1][-1][0] if paras else "e", line)]
        paras.append([[r, t.strip()] for r, t in segs if t.strip()])
    return paras

def plain(paras): return "\n".join(" ".join(t for _, t in p) for p in paras)
def wc(s): return len(re.findall(r"[A-Za-z0-9'’-]+", s))

out_sets = []
for S in SETS + SETS2:
    m11, m12, m2 = parse(S["m11"]), parse(S["m12"]), parse(S["m2"])
    w = (wc(plain(m11)), wc(plain(m12)), wc(plain(m2)))
    ok = 40 <= w[0] <= 62 and 120 <= w[1] <= 155 and 180 <= w[2] <= 200
    print(f"{S['id']:8} 1.1={w[0]:3} 1.2={w[1]:3} 2={w[2]:3} {'OK' if ok else '!!'}", file=sys.stderr)
    out_sets.append({
        "id": S["id"], "t": S["t"], "from": S["from_"], "ctx": S["ctx"], "msg": S["msg"],
        "pts": [{"uz": a, "kw": b} for a, b in S["pts"]],
        "t11": f"Write a letter to your friend, {S['friend']}. Write about your feelings and what you think {S['what']} should do about the situation. Write about 50 words.",
        "t12": f"Write a letter to {S['who']}. Write about your feelings and what you think {S['what']} should do about the situation. Write about 120–150 words.",
        "t2": {"intro": "You are participating in an online discussion for language learners.", "q": S["q"],
               "ask": "Post your response, giving reasons and examples. Write 180–200 words."},
        "m": {"1.1": m11, "1.2": m12, "2": m2}, "w": {"1.1": w[0], "1.2": w[1], "2": w[2]},
        "qt": TAGS[S["id"]][0], "tp": TAGS[S["id"]][1],
    })
out_p2 = []
for Q in P2 + P2B:
    m2 = parse(Q["m2"]); n2 = wc(plain(m2)); print(f"{Q['id']:12} 2={n2:3} {'OK' if 180 <= n2 <= 200 else '!!'}", file=sys.stderr)
    assert Q["qt"] in QTYPES and Q["tp"] in IDEAS
    out_p2.append({"id": Q["id"], "p2": 1, "t": Q["q"], "qt": Q["qt"], "tp": Q["tp"],
        "t2": {"intro": "You are participating in an online discussion for language learners.", "q": Q["q"], "ask": "Post your response, giving reasons and examples. Write 180–200 words."},
        "m": {"2": m2}, "w": {"2": n2}, **({"rep": Q["rep"]} if Q.get("rep") else {})})

PH = {
 "1.1": [
  ["Boshlash", [["Have you seen the email from …?", "… dan kelgan xatni ko'rdingmi?"], ["Guess what? …", "Bilasanmi nima bo'ldi?"], ["Did you hear that …?", "… eshitdingmi?"]]],
  ["His-tuyg'u", [["I'm really disappointed because …", "… uchun juda hafsalam pir bo'ldi"], ["I can't believe …!", "… ga ishonolmayman!"], ["To be honest, I'm quite happy about …", "Rostini aytsam, … dan xursandman"], ["It's a shame that …", "… afsus"]]],
  ["Taklif", [["They should …", "Ular … kerak"], ["It'd be great if they …", "Agar ular … juda yaxshi bo'lardi"], ["Why don't we …?", "Nega biz … qilmaymiz?"], ["Maybe we could …", "Balki biz … olarmiz"]]],
  ["Yakun", [["What do you think?", "Sen nima deysan?"], ["Let me know what you think.", "Fikringni ayt"], ["See you soon,", "Ko'rishguncha,"], ["Take care,", "O'zingni ehtiyot qil,"]]],
 ],
 "1.2": [
  ["Boshlash", [["Thank you for your email regarding …", "… haqidagi xatingiz uchun rahmat"], ["I am writing in response to your letter about …", "… haqidagi xatingizga javoban yozyapman"], ["I am writing with regard to …", "… yuzasidan yozyapman"]]],
  ["Munosabat", [["While I understand that …, I was disappointed to learn that …", "… ni tushunsam-da, … ekanidan hafsalam pir bo'ldi"], ["I was pleased to hear that …", "… ni eshitib xursand bo'ldim"], ["I am rather concerned about …", "… meni ancha xavotirga solmoqda"]]],
  ["Taklif", [["I would suggest + -ing …", "… ni taklif qilardim"], ["It would be helpful if you could …", "Agar … olsangiz, foydali bo'lardi"], ["In my opinion, the best solution would be to …", "Menimcha, eng yaxshi yechim — …"], ["I strongly recommend that …", "… ni qat'iy tavsiya qilaman"]]],
  ["Savollarga o'tish", [["As for …,", "… ga kelsak,"], ["Regarding …,", "… yuzasidan,"], ["As far as … is concerned,", "… masalasida,"], ["Finally, …", "Va nihoyat, …"]]],
  ["Yakun", [["Thank you for considering my suggestions.", "Takliflarimni ko'rib chiqqaningiz uchun rahmat"], ["I look forward to hearing from you.", "Javobingizni kutaman"], ["I hope you will take our views into account.", "Fikrlarimizni inobatga olasiz degan umiddaman"], ["Yours sincerely, / Yours faithfully,", "Hurmat bilan,"]]],
 ],
 "2": [
  ["Pozitsiya", [["In my view, …", "Mening fikrimcha, …"], ["I strongly believe that …", "… ga qat'iy ishonaman"], ["While some people argue that …, I am convinced that …", "Ba'zilar … desa-da, men … ga aminman"]]],
  ["Sabab va misol", [["The main reason is that …", "Asosiy sabab — …"], ["Another point worth mentioning is …", "Yana bir e'tiborga loyiq jihat — …"], ["For instance, …", "Masalan, …"], ["This is clearly illustrated by …", "Buni … yaqqol ko'rsatadi"]]],
  ["E'tiroz", [["Admittedly, …; however, …", "To'g'ri, …; ammo …"], ["It is true that …, but …", "… rost, lekin …"], ["Critics argue that … . Nevertheless, …", "Tanqidchilar … deydi. Shunga qaramay, …"]]],
  ["Xulosa", [["All things considered, …", "Hammasini hisobga olsak, …"], ["To sum up, …", "Xulosa qilib aytganda, …"], ["What do you think?", "Siz nima deysiz?"], ["I'd be curious to hear other views.", "Boshqa fikrlarni eshitish qiziq bo'lardi"]]],
 ],
}

REG = [  # [gap, 1 = rasmiy]
 ["Guess what?", 0], ["I am writing with regard to your recent email.", 1], ["Can't wait to see you!", 0],
 ["I would be grateful if you could reply soon.", 1], ["Drop me a line soon.", 0], ["I look forward to hearing from you.", 1],
 ["Thanks a lot for the news!", 0], ["Dear Sir or Madam,", 1], ["It's a real pain, isn't it?", 0],
 ["Yours faithfully,", 1], ["Let's grab a coffee and talk about it.", 0], ["I was disappointed to learn that the club will close.", 1],
 ["Cheers,", 0], ["Please do not hesitate to contact me.", 1], ["I'm gutted they're closing it.", 0],
 ["I would like to suggest that the classes start later.", 1], ["What do you reckon?", 0], ["Thank you for informing us about the changes.", 1],
]
REGX = [
 ["Can you tell me when it opens?", ["Could you please let me know when it will reopen?", "Tell me when it opens, please.", "I wanna know when it opens."], "Iltimos: Could you please… — rasmiy so'rovning eng xavfsiz shakli."],
 ["Thanks for the email.", ["Thank you for your email.", "Thanks a lot for the mail!", "Cheers for the email."], "Rasmiyda «thanks/cheers» emas — «Thank you for…»."],
 ["It's a really bad idea.", ["I do not think this would be a good idea.", "It's a terrible idea, honestly.", "This idea is bad bad."], "Rasmiy xatda keskin baho o'rniga yumshoq shakl: I do not think…"],
 ["Sorry, but I'm not happy about this.", ["I must say I am rather disappointed by this decision.", "Sorry, I'm not happy.", "I'm gutted, sorry."], "his-tuyg'u ham rasmiy ifodalanadi: rather disappointed."],
 ["You should fix the showers.", ["I would suggest repairing the showers.", "Fix the showers!", "You gotta fix the showers."], "Buyruq emas — taklif: I would suggest + -ing."],
 ["Write back soon!", ["I look forward to hearing from you.", "Write back soon!", "Waiting your answer."], "Rasmiy yakun: I look forward to hearing from you. («Waiting your answer» — xato)."],
 ["Lots of people use it.", ["A large number of members use it.", "Loads of people use it.", "Many many people use it."], "lots of / loads of — og'zaki. Rasmiy: a large number of."],
 ["I want my money back.", ["I would like to request a full refund.", "Give me my money back.", "I want money back."], "I want → I would like to; money back → a refund."],
 ["There's no way I can come on Saturday.", ["Unfortunately, I will not be able to attend on Saturdays.", "No way I'm coming on Saturday.", "Saturday is impossible for me, sorry!"], "Qisqartmasiz (will not) va neytral so'z: attend."],
 ["Hope it all works out!", ["I hope the work will be completed successfully.", "Fingers crossed!", "Hope all good!"], "Rasmiy xatda to'liq gap: I hope…"],
]
STANCE = [
 ["Should schools ban mobile phones?", ["Mobile phones are a very interesting topic nowadays, and there are many different opinions about them.", "In my view, phones should be banned during lessons but allowed during breaks, because they distract students far more than they help.", "There are advantages and disadvantages of phones in schools, which I will discuss in this post."], 1, "Faqat ikkinchisida aniq pozitsiya va sabab bor. Qolganlari «mavzu qiziq» deydi, lekin fikr bildirmaydi."],
 ["Is it better to study abroad or in your own country?", ["Studying abroad is something that many young people dream about.", "Some people study abroad, while others stay at home.", "I am convinced that studying abroad is worth it, mainly because it forces you to become independent and fluent in another language."], 2, "Uchinchisi pozitsiya + asosiy sababni beradi. Birinchisi faqat kirish, ikkinchisi fakt."],
 ["Should people pay more tax for owning a car?", ["I strongly believe that car owners in big cities should pay a higher tax, as long as the money goes into public transport.", "Cars are very important in modern life.", "This question is difficult and everyone has their own answer."], 0, "Birinchisi aniq fikr va shart. «Everyone has their own answer» — pozitsiyadan qochish."],
 ["Do celebrities have too much influence on young people?", ["Celebrities are famous people who appear on TV and social media.", "While celebrities can inspire young people, I believe their influence today is mostly harmful, because it promotes unrealistic lifestyles.", "Many young people follow celebrities on Instagram."], 1, "Ikkinchisi e'tirozni tan oladi va aniq pozitsiyani beradi — C1 uslubi."],
 ["Should museums be free for everyone?", ["Museums are places where we can learn about history and art.", "In my opinion, museums should be free, because culture should not depend on how much money people have.", "Some museums are free and some are not."], 1, "Ikkinchisi «free» degan aniq javob va sabab beradi."],
 ["Is online learning as effective as learning in a classroom?", ["Online learning became popular during the pandemic.", "In this post, I will talk about online learning and classroom learning.", "In my experience, online learning can be just as effective, but only for students who are already well organised."], 2, "Uchinchisi aniq, lekin nozik pozitsiya: «only for…» — bu yaxshi, chunki fikr chegaralangan."],
]
LINK = [
 ["___ some people argue that exams are fair, I believe projects show more.", ["While", "Because", "So"], 0, "While — «…sa-da»: qarama-qarshi fikrni kiritadi."],
 ["Public transport is cheap. ___, it is often overcrowded.", ["However", "Therefore", "Moreover"], 0, "Qarama-qarshilik: However."],
 ["Free lessons would help students. ___, they would attract new members.", ["Moreover", "Nevertheless", "Instead"], 0, "Qo'shimcha fikr: Moreover."],
 ["Many people cannot manage money. ___, schools should teach personal finance.", ["Therefore", "Although", "Otherwise"], 0, "Natija: Therefore."],
 ["Big cities offer jobs; small towns, ___, offer peace and quiet.", ["on the other hand", "as a result", "for example"], 0, "Ikki tomonni solishtirish: on the other hand."],
 ["___ the building is old, it is still very popular.", ["Although", "Despite", "However"], 0, "Although + gap. Despite + ot (Despite its age)."],
 ["The event was moved ___ the heat.", ["because of", "because", "although"], 0, "because of + ot; because + gap."],
 ["Projects teach teamwork. ___, my group learned to share tasks fairly.", ["For instance", "In contrast", "Despite this"], 0, "Misol keltirish: For instance."],
 ["Admittedly, projects are hard to mark. ___, clear criteria can solve this.", ["Nevertheless", "Furthermore", "As a result"], 0, "E'tirozdan keyin javob: Nevertheless."],
 ["___, a balanced timetable would benefit everyone.", ["All things considered", "Firstly", "For example"], 0, "Xulosa: All things considered."],
]
CLINIC = [
 ["I like go there every week.", "like go", "like going", "like dan keyin -ing yoki to + fe'l: like going / like to go."],
 ["I feel myself a little bit sad.", "feel myself", "feel", "«O'zimni … his qilyapman» inglizchada shunchaki: I feel sad."],
 ["The air is more clean in small towns.", "more clean", "cleaner", "Bir bo'g'inli sifat: clean → cleaner."],
 ["I am agree with this idea.", "am agree", "agree", "agree — fe'l, «am» kerak emas."],
 ["Thank you for listen to our opinion.", "listen", "listening", "for dan keyin fe'l -ing oladi."],
 ["I look forward to see you.", "to see", "to seeing", "look forward to + -ing."],
 ["There isn't many cars in my town.", "isn't", "aren't", "cars — ko'plik: there aren't."],
 ["She explained me the problem.", "explained me", "explained the problem to me", "explain something to someone."],
 ["I have been there two years ago.", "have been", "went", "ago — aniq o'tgan vaqt: Past Simple."],
 ["Informations about the course is useful.", "Informations", "Information", "information sanalmaydi: -s olmaydi."],
 ["He gave me many advices.", "many advices", "a lot of advice", "advice sanalmaydi."],
 ["It depends of the weather.", "depends of", "depends on", "depend on."],
 ["I want that you repair the lift.", "want that you repair", "want you to repair", "want someone to do something."],
 ["We discussed about the problem.", "discussed about", "discussed", "discuss dan keyin about kerak emas."],
 ["I am living here since 2019.", "am living", "have lived", "since bilan Present Perfect."],
 ["Life in the city is very fast and tired.", "tired", "tiring", "-ed — odam his qiladi, -ing — sabab bo'ladigan narsa."],
 ["Everybody know each other here.", "know", "knows", "everybody — birlik: knows."],
 ["In my opinion I think it is a good idea.", "In my opinion I think", "In my opinion,", "Bir fikr ikki marta: bittasini qoldiring."],
 ["I prefer to living in a small town.", "prefer to living", "prefer living", "prefer + -ing yoki prefer to + fe'l."],
 ["The price is very expensive.", "price is very expensive", "price is very high", "price — high/low; narsaning o'zi expensive."],
 ["I am interesting in online lessons.", "interesting", "interested", "interested in — odam qiziqadi."],
 ["It was very nice experience.", "very nice experience", "a very nice experience", "Sanaladigan birlik ot oldidan a/an."],
 ["Most of people use public transport.", "Most of people", "Most people", "Most people — umumiy; most of the people — aniq guruh."],
 ["If the lift will break again, please call us.", "will break", "breaks", "if dan keyin kelasi zamon uchun Present Simple."],
 ["I am writing for complain about the noise.", "for complain", "to complain", "Maqsad: to + fe'l."],
 ["Despite of the rain, we went out.", "Despite of", "Despite", "despite — of siz; in spite of — of bilan."],
 ["Can you say me the new time?", "say me", "tell me", "tell someone; say something."],
 ["I didn't went to the class.", "didn't went", "didn't go", "did dan keyin fe'lning 1-shakli."],
 ["Sport makes people more strong.", "more strong", "stronger", "strong → stronger."],
 ["I am student of the language centre.", "am student", "am a student", "Kasb/holat oldidan a/an."],
]
RUBRIC = [
 [5, "Daraja talabidan yuqori", "Barcha savollarga to'liq javob, uslub (register) doim mos. Turli murakkab tuzilmalar, aniq lug'at; xatolar deyarli yo'q va ma'noga ta'sir qilmaydi. Fikrlar tabiiy bog'langan."],
 [4, "Talabga mos", "Mavzuga mos, uslub to'g'ri. Ba'zi grammatik va so'z tanlash xatolari bor, lekin tushunishga xalaqit bermaydi. Bog'lovchilar ishlatilgan. Task 2 da pozitsiya biroz noaniq bo'lishi mumkin."],
 [3, "Qisman mos", "Mavzuga mos, lekin savollar to'liq yoritilmagan yoki tuzilish zaif. Lug'at mavzu uchun yetarli, murakkab gaplarda xatolar bor."],
 [2, "Talabdan past", "Mavzuga mos, ammo uslub doim mos emas yoki pozitsiya aniq emas. Xatolar ba'zan tushunmovchilik keltiradi. Faqat oddiy bog'lovchilar."],
 [1, "Juda zaif", "Juda qisqa, ko'p qismi mavzudan chetda yoki xatolar ma'noni yashiradi."],
 [0, "Baholanmaydi", "Javob yo'q, mavzuga aloqasi yo'q yoki yodlangan matn."],
]


METHOD = {
 "1.1": [
  ["Yangilikni toping", "Kiruvchi xatda bitta asosiy yangilik bor: yopilish, narx, jadval o'zgarishi. Do'stingizga aynan shu haqda yozasiz — qolgan tafsilotlar 1.2 uchun.",
   ["Qaysi gap — asosiy yangilik?", ["The lift in our building is old and will be replaced from 3 March.", "We are also planning to improve the courtyard after the work.", "Best regards, Sardor Aliev"], 0, "Yangilik — lift almashtirilishi. Hovli haqidagi gap — qo'shimcha savol."]],
  ["His-tuyg'u + sabab", "Topshiriq «write about your feelings» deydi. Bitta aniq his-tuyg'u va qisqa sabab yetarli: I'm annoyed, because…",
   ["Qaysi gap his-tuyg'u talabini to'liq bajaradi?", ["I'm really annoyed, because I live on the ninth floor!", "I have feelings about this.", "It is bad."], 0, "His-tuyg'u aniq (annoyed) va sababi bor."]],
  ["Aniq taklif", "«What should be done» — 1–2 ta aniq taklif. «They should do something» degan umumiy gap ball bermaydi.",
   ["Qaysi taklif aniq?", ["They should do something about it.", "They should deliver heavy shopping for older neighbours.", "Things must change."], 1, "Kim, nima, kimga — hammasi aniq."]],
  ["Do'stona til", "Qisqartmalar, undovlar, savollar tabiiy: Guess what? / Can you believe it? Rasmiy iboralar do'stga xatni sun'iy qiladi.",
   ["Do'stga qaysi boshlanish mos?", ["I am writing to inform you about the lift.", "Did you get the note about the lift?", "Dear Sir, regarding the lift…"], 1, "Savol bilan jonli boshlanish — 1.1 uslubi."]],
  ["~50 so'z", "Taxminan 50 so'z: salomlashish, 3–4 gap, yakun. 30 so'z — vazifa to'liq emas; 90 so'z — vaqt 1.2 va Part 2 dan ketadi.",
   ["1.1 uchun qaysi hajm to'g'ri?", ["~25 so'z: faqat yangilik", "~50 so'z: yangilik, his-tuyg'u, taklif, savol", "~110 so'z: hamma narsa batafsil"], 1, "To'rt qism va ~50 so'z — topshiriq talabi."]],
 ],
 "1.2": [
  ["Savollarni sanang", "Kiruvchi xatda odatda 2–3 savol bor. Har biri — alohida paragraf. Bittasini o'tkazib yuborish — eng ko'p uchraydigan ball yo'qotish sababi.",
   ["Lift haqidagi xatda javob talab qiladigan nechta savol bor?", ["1", "2", "3"], 2, "Yordam, velosipedlar va hovli — uchta savol."]],
  ["Murojaat va imzo juftligi", "Ism ma'lum → Dear Mr Aliev … Yours sincerely. Ism noma'lum → Dear Sir or Madam … Yours faithfully. Kind regards — ikkalasida ham bo'ladi.",
   ["«Dear Sir or Madam» bilan qaysi yakun?", ["Yours sincerely,", "Yours faithfully,", "Cheers,"], 1, "Noma'lum odamga — Yours faithfully."]],
  ["Birinchi paragraf: maqsad + munosabat", "Thank you for your email about… + While I understand…, I am concerned… Bu ikki gap his-tuyg'u talabini ham bajaradi.",
   ["Qaysi boshlanish eng yaxshi?", ["Hello, I got your email.", "Thank you for your email about the lift. While I understand it needs replacing, I am concerned about elderly residents.", "I want to say many things about the lift."], 1, "Maqsad + tushunish + xavotir — bitta paragrafda."]],
  ["Javob + sabab + tafsilot", "Har savolga: javob → nega → aniq tafsilot. Yangi savolga «As for… / Regarding…» bilan o'ting.",
   ["Qaysi javob to'liqroq?", ["The ground floor.", "As for bicycles, the empty room on the ground floor could be used, provided it can be locked.", "I don't know where."], 1, "Javob, joy va shart — to'liq javob."]],
  ["Uslubni tekshiring", "Qisqartmasiz (I am, do not), og'zaki so'zsiz (gonna, stuff), buyruqsiz (Fix it!) — o'rniga I would suggest…",
   ["Qaysi gap rasmiy xatga mos EMAS?", ["I would be grateful if you could reply.", "You gotta fix the lift fast.", "I look forward to hearing from you."], 1, "«gotta» va buyruq — og'zaki uslub."]],
 ],
 "2": [
  ["Pozitsiyani tanlang", "Avval tomonni tanlang: ha, yo'q yoki shartli ha (… provided that …). Ikkala tomonni teng yozish — «stance is not clear» xavfi.",
   ["«Should cars be banned from city centres?» — qaysi kirish aniq?", ["Cars have advantages and disadvantages.", "I strongly believe cars should be banned from city centres, provided that public transport improves.", "Many people drive cars."], 1, "Aniq tomon va shart."]],
  ["Ikki sabab — ikki paragraf", "Har paragraf: sabab gapi → tushuntirish → misol. Ikki kuchli sabab uchta zaif sababdan yaxshi.",
   ["Qaysi gap paragrafni boshlaydigan sabab gapi?", ["The main reason is that traffic pollutes the air in the centre.", "For example, my street.", "In conclusion, yes."], 0, "Sabab gapi paragraf nima haqida ekanini aytadi."]],
  ["Aniq misol", "Misol — real yoki shaxsiy: shahar, raqam, tanish odam. «For example, many people think so» — misol emas.",
   ["Qaysi biri haqiqiy misol?", ["For example, many people think so.", "For instance, when the street near our bazaar was closed to cars, it became busier with shoppers.", "For example, it is good."], 1, "Aniq joy va natija bor."]],
  ["E'tiroz va javob", "Qarshi fikrni tan oling va javob bering: Admittedly, … However, … Bu C1 darajasining belgisi.",
   ["Qaysi biri yaxshi e'tiroz?", ["Some people disagree, but they are wrong.", "Admittedly, a ban may be hard for delivery drivers. However, they could receive special permits.", "There are other opinions too."], 1, "Qarshi fikr hurmat bilan tan olinib, javob berilgan."]],
  ["Xulosa va forum ohangi", "Pozitsiyani boshqa so'zlar bilan takrorlang. Bu forum posti, shuning uchun oxirida o'quvchilarga savol berish tabiiy.",
   ["Qaysi xulosa eng yaxshi?", ["In conclusion, that is all.", "To sum up, a car-free centre would make our cities healthier. Would it work where you live?", "Thank you for reading my essay about cars and other things."], 1, "Pozitsiya + forumga savol."]],
 ],
}
UPG = [
 ["I didn't know about the change. I was surprised.", ["Not knowing about the change, I was surprised.", "I didn't know about the change, so I was surprised.", "I was surprised because I didn't knew."], "Sifatdosh oborot — ikki gapni ixcham bog'laydi."],
 ["If the club told us earlier, we would plan.", ["Had the club told us earlier, we would have planned our holidays.", "If the club would tell us, we will plan.", "If the club told us earlier, we plan."], "Inversiyali shart (Had …) — C1 tuzilmasi."],
 ["People rarely talk about this problem.", ["Rarely do people talk about this problem.", "Rarely people talk about this problem.", "People talk rarely about this problem."], "Rarely / Seldom / Never bilan inversiya."],
 ["The most important thing is time.", ["What matters most is time.", "The most important thing it is time.", "Time is important thing."], "What-cleft — urg'u beradi."],
 ["The coach left. Everyone liked him.", ["The coach, whom everyone liked, has left.", "The coach which everyone liked him left.", "The coach left, everyone liked."], "Ajratilgan aniqlovchi ergash gap."],
 ["They will build a car park next year.", ["A car park is to be built next year.", "A car park will built next year.", "They will be build a car park."], "is to be + V3 — rasmiy reja (passiv)."],
 ["It is possible that the price will go up.", ["The price may well go up.", "The price can goes up.", "Possible the price will up."], "may well — ehtimollik, C1 lug'ati."],
 ["I think this is a good idea, but it is expensive.", ["Although it is undoubtedly a good idea, it would be costly.", "I think good idea but expensive.", "It is good idea, but expensive, I think."], "Although + kuchaytiruvchi ravish."],
 ["Many students work. So they cannot come in the morning.", ["Since many students work, morning classes would be impossible for them.", "Many students work, so they can't come morning.", "Because many students working, they cannot come."], "Since + sabab — bitta murakkab gap."],
 ["Online lessons are cheap. They are also flexible.", ["Not only are online lessons cheaper, but they are also more flexible.", "Online lessons are cheap and also flexible too.", "Not only online lessons are cheap, but flexible."], "Not only … but also — inversiya bilan."],
]
VOCAB = [
 ["Ta'lim", [["acquire practical skills", "amaliy ko'nikma egallash"], ["rote learning", "mexanik yodlash"], ["a well-rounded education", "har tomonlama ta'lim"], ["academic pressure", "o'qish bosimi"], ["assess students fairly", "o'quvchilarni adolatli baholash"], ["lifelong learning", "umrbod o'rganish"]]],
 ["Ish", [["work-life balance", "ish va hayot muvozanati"], ["job security", "ish barqarorligi"], ["career prospects", "martaba istiqboli"], ["a long commute", "ishga uzoq yo'l"], ["flexible working hours", "moslashuvchan ish vaqti"], ["boost productivity", "samaradorlikni oshirish"]]],
 ["Texnologiya", [["screen time", "ekran oldida o'tkaziladigan vaqt"], ["rely heavily on", "… ga qattiq tayanish"], ["access information instantly", "ma'lumotni darhol olish"], ["the digital divide", "raqamli tengsizlik"], ["online privacy", "onlayn shaxsiy daxlsizlik"], ["be addicted to", "… ga qaram bo'lish"]]],
 ["Atrof-muhit", [["reduce carbon emissions", "uglerod chiqindisini kamaytirish"], ["single-use plastic", "bir martalik plastik"], ["raise public awareness", "jamoatchilik xabardorligini oshirish"], ["a sustainable lifestyle", "barqaror turmush tarzi"], ["take drastic measures", "keskin choralar ko'rish"], ["air quality", "havo sifati"]]],
 ["Shahar va transport", [["traffic congestion", "tirbandlik"], ["the public transport network", "jamoat transporti tarmog'i"], ["a pedestrian zone", "piyodalar hududi"], ["affordable housing", "arzon uy-joy"], ["the historic centre", "tarixiy markaz"], ["urban sprawl", "shaharning tartibsiz kengayishi"]]],
 ["Sog'liq", [["a sedentary lifestyle", "kam harakat turmush tarzi"], ["mental well-being", "ruhiy salomatlik"], ["processed food", "qayta ishlangan oziq-ovqat"], ["regular physical activity", "muntazam jismoniy faollik"], ["access to healthcare", "tibbiy xizmatdan foydalanish imkoni"], ["a balanced diet", "muvozanatli ovqatlanish"]]],
 ["Madaniyat", [["preserve traditions", "an'analarni saqlash"], ["cultural heritage", "madaniy meros"], ["public funding", "davlat moliyalashtiruvi"], ["broaden your horizons", "dunyoqarashni kengaytirish"], ["local craftsmanship", "mahalliy hunarmandchilik"], ["a sense of identity", "o'zlik hissi"]]],
 ["Jamiyat", [["low-income families", "kam ta'minlangan oilalar"], ["equal opportunities", "teng imkoniyatlar"], ["community spirit", "jamoa ruhi"], ["the younger generation", "yosh avlod"], ["social inequality", "ijtimoiy tengsizlik"], ["have a positive impact on", "… ga ijobiy ta'sir ko'rsatish"]]],
]

data = {"v": 4, "roleq": ROLEQ, "p2": out_p2, "qtypes": QTYPES, "ideas": IDEAS, "method": METHOD, "upg": UPG, "vocab": VOCAB, "roles": ROLES, "sets": out_sets, "ph": PH, "reg": REG, "regx": REGX, "stance": STANCE, "link": LINK, "clinic": CLINIC, "rubric": RUBRIC,
        "src": "UZBMB, «Yozma ish yangi format namuna» (2025-yil oktabr)"}
for c in CLINIC: assert c[1] in c[0], c
os.makedirs("fronted/ml-wr", exist_ok=True)
json.dump(data, open("fronted/ml-wr/data.v4.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("ok", os.path.getsize("fronted/ml-wr/data.v4.json"), file=sys.stderr)
