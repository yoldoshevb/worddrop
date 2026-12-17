#!/usr/bin/env python3
"""Part 3 (speakerlar) darsligi va tuzoq mashqlari — mazmun manbasi → content/ml-sp/guide.json
Bo'limlar: strategiya, parafraza (gap ↔ speaker aytgani), his-tuyg'u va fikr iboralari,
signal so'zlar, tuzoq turlari; alohida — tuzoq mashqlari (mos / tuzoq).
Ishlatish: python3 tools/mlsp_guide_content.py
"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'content', 'ml-sp', 'guide.json')

STEPS = [
 dict(t="30 soniyada gaplarni o'qing", d="Har gapda kalit fikrni toping: kim (I / my friend), nima (regret, surprised, cost), qachon (at first, now). Bitta-ikkita so'z bilan belgilab oling."),
 dict(t="Gapni o'z so'zingiz bilan ayting", d="«I nearly gave up» → «tashlab ketishiga oz qoldi». Speaker hech qachon gapdagi so'zlarni aynan aytmaydi — u ma'noni boshqa so'zlar bilan beradi (parafraza)."),
 dict(t="1-tinglash: umumiy fikr", d="Speaker nima haqida gapiryapti va qanday kayfiyatda? Hali qaror qilmang — 2–3 ta ehtimoliy harfni belgilang."),
 dict(t="Signal so'zlarni kuting", d="But, actually, in fact, to be honest, it turned out, what I really… Javob ko'pincha shu so'zlardan KEYIN keladi, oldingi gap esa tuzoq bo'ladi."),
 dict(t="Bir xil so'z ≠ javob", d="Gapdagi so'z (job, cost, friend, weather) eshitilsa — ehtiyot bo'ling. Ko'pincha u tilga olinib, keyin rad etiladi."),
 dict(t="2-tinglash: isbotlang", d="Har javob uchun «aynan shu ibora buni isbotlaydi» deya olishingiz kerak. 2 ta gap ortiqcha — ular odatda tuzoq sifatida tilga olinadi."),
]

# Parafraza: s — savol varag'idagi gap, h — speaker aytgani (ovozli), uz — izoh
PARA = [
 dict(s="I nearly gave up.", h="Honestly, I was this close to throwing in the towel.", uz="«throw in the towel» = taslim bo'lish; «this close» = oz qoldi"),
 dict(s="I regret not starting earlier.", h="If only I'd taken it up when I was younger.", uz="«If only I'd…» = afsus; «when I was younger» = ertaroq"),
 dict(s="It was better than I had expected.", h="I wasn't expecting much, but it completely blew me away.", uz="«wasn't expecting much» + «blew me away» = kutgandan yaxshi"),
 dict(s="It was worse than I had expected.", h="It didn't live up to the hype at all.", uz="«didn't live up to» = kutilganchalik emas"),
 dict(s="I was persuaded by a friend.", h="My best mate kept on at me until I finally said yes.", uz="«kept on at me» = qistayverdi; «mate» = friend"),
 dict(s="I did it for financial reasons.", h="To be honest, it was mainly about the money.", uz="«about the money» = financial reasons"),
 dict(s="I found it hard to make friends.", h="I didn't really click with anyone for months.", uz="«click with someone» = til topishmoq"),
 dict(s="It was more expensive than I expected.", h="The final bill came as quite a shock.", uz="«the bill came as a shock» = kutganidan qimmat"),
 dict(s="I had to change my plans.", h="In the end, we had to rethink the whole thing.", uz="«rethink the whole thing» = rejani o'zgartirish"),
 dict(s="I would recommend it to others.", h="I tell everyone I know to give it a go.", uz="«tell everyone to give it a go» = boshqalarga tavsiya qilaman"),
 dict(s="I wouldn't do it again.", h="Once was more than enough for me.", uz="«once was enough» = boshqa qilmayman"),
 dict(s="It helped me relax.", h="It's the one time of the week when I can really unwind.", uz="«unwind» = dam olish, bo'shashish"),
 dict(s="I was surprised by the result.", h="I honestly couldn't believe it when I saw the score.", uz="«couldn't believe it» = hayron qoldim"),
 dict(s="I was disappointed.", h="I have to admit I felt pretty let down.", uz="«let down» = hafsalasi pir bo'lgan"),
 dict(s="It took longer than planned.", h="What should have been a week turned into nearly a month.", uz="«should have been… turned into…» = rejadan uzoq"),
 dict(s="I learned a useful skill.", h="It's given me something I use every single day now.", uz="«something I use every day» = foydali ko'nikma"),
 dict(s="I changed my mind about it.", h="I used to think it was pointless, but now I'm completely hooked.", uz="«used to think… but now…» = fikrini o'zgartirgan"),
 dict(s="I found it difficult at first.", h="The first couple of weeks were a real struggle.", uz="«real struggle» = qiyin; «first couple of weeks» = at first"),
 dict(s="I prefer doing it alone.", h="I'd much rather go at my own pace without anyone else.", uz="«at my own pace», «without anyone else» = yolg'iz"),
 dict(s="I enjoy the social side most.", h="For me, it's really all about the people I meet there.", uz="«all about the people» = muloqot tomoni"),
 dict(s="I was nervous beforehand.", h="The night before, I couldn't sleep a wink.", uz="«couldn't sleep a wink» = hayajondan uxlay olmadim"),
 dict(s="I did it to improve my health.", h="My doctor said I needed to get more active, so that was that.", uz="«doctor said… get more active» = sog'liq uchun"),
 dict(s="It was a waste of time.", h="Looking back, I could have spent those hours far more usefully.", uz="«could have spent… more usefully» = vaqt behuda ketdi"),
 dict(s="I got help from my family.", h="My parents chipped in when things got tight.", uz="«chipped in» = yordam berishdi (ko'pincha pul bilan)"),
 dict(s="It changed my life.", h="Nothing has been the same since, in the best possible way.", uz="«nothing has been the same since» = hayotim o'zgardi"),
 dict(s="The weather was a problem.", h="The rain hardly stopped, and half our plans were washed out.", uz="«plans were washed out» = yomg'ir rejani buzdi"),
 dict(s="I felt proud of myself.", h="When I crossed the finish line, I felt ten feet tall.", uz="«felt ten feet tall» = o'zimdan faxrlandim"),
 dict(s="I didn't have enough time.", h="There just weren't enough hours in the day.", uz="«not enough hours in the day» = vaqt yetmadi"),
 dict(s="It was cheaper than I expected.", h="I was amazed at how little it actually cost.", uz="«how little it cost» = arzon"),
 dict(s="I wish I had prepared better.", h="Looking back, I really should have done more homework beforehand.", uz="«should have done more» = afsus, yaxshiroq tayyorlanishim kerak edi"),
]

FEEL = [
 dict(en="disappointed", uz="hafsalasi pir bo'lgan", syn="let down, it didn't live up to…, fell short", ex="The film fell a long way short of what I'd hoped for."),
 dict(en="surprised", uz="hayron qolgan", syn="I didn't expect…, to my amazement, taken aback", ex="To my amazement, the whole class passed."),
 dict(en="relieved", uz="yengil tortgan", syn="a weight off my shoulders, thank goodness", ex="When the results came, it was a huge weight off my shoulders."),
 dict(en="regret", uz="afsuslanmoq", syn="I wish I had…, if only…, I should have…", ex="I really should have listened to my teacher."),
 dict(en="recommend", uz="tavsiya qilmoq", syn="I'd tell anyone to…, give it a go, you won't regret it", ex="If you get the chance, give it a go. You won't regret it."),
 dict(en="frustrated", uz="asabi buzilgan, jahli chiqqan", syn="it drove me mad, fed up, got on my nerves", ex="The constant delays really got on my nerves."),
 dict(en="nervous", uz="hayajonlangan, xavotirda", syn="butterflies in my stomach, on edge", ex="I had butterflies in my stomach all morning."),
 dict(en="confident", uz="o'ziga ishongan", syn="I knew I could do it, sure of myself", ex="By the end of the course, I felt sure of myself."),
 dict(en="bored", uz="zerikkan", syn="dull, it dragged on, nothing to do", ex="The second half really dragged on."),
 dict(en="enjoyable", uz="yoqimli, maroqli", syn="I had a great time, loved every minute", ex="I loved every minute of it."),
 dict(en="challenging", uz="qiyin, sinovli", syn="tough, a struggle, it stretched me", ex="It was tough, but it really stretched me."),
 dict(en="worthwhile", uz="arziydigan", syn="worth it, worth every penny, paid off", ex="All those early mornings really paid off."),
 dict(en="a waste", uz="behuda", syn="pointless, I could have spent it better", ex="Honestly, it felt completely pointless."),
 dict(en="unexpected", uz="kutilmagan", syn="out of the blue, I never imagined", ex="The offer came completely out of the blue."),
 dict(en="persuade", uz="ko'ndirmoq", syn="talk someone into, keep on at someone, convince", ex="My sister talked me into it."),
 dict(en="avoid", uz="qochmoq, chetlab o'tmoq", syn="steer clear of, stay away from", ex="These days I steer clear of crowded places."),
 dict(en="improve", uz="yaxshilanmoq", syn="come on, get better, make progress", ex="My cooking has really come on this year."),
 dict(en="give up", uz="tashlab ketmoq", syn="quit, throw in the towel, call it a day", ex="After two years, I decided to call it a day."),
 dict(en="cope with", uz="eplamoq, bardosh bermoq", syn="deal with, handle, manage", ex="I've learned to handle the pressure much better."),
 dict(en="expensive", uz="qimmat", syn="cost a fortune, pricey, not cheap", ex="The tickets cost an absolute fortune."),
 dict(en="cheap", uz="arzon", syn="a bargain, good value, didn't cost much", ex="It was a real bargain for what you get."),
 dict(en="crowded", uz="odam gavjum", syn="packed, you couldn't move, full", ex="The place was so packed you couldn't move."),
 dict(en="lonely", uz="yolg'iz", syn="isolated, on my own, no one to talk to", ex="In the first month I felt really isolated."),
 dict(en="proud", uz="faxrlangan", syn="felt ten feet tall, a real achievement", ex="Finishing it felt like a real achievement."),
 dict(en="annoyed", uz="g'ashi kelgan", syn="irritated, it bugged me, wound me up", ex="What really bugged me was the noise."),
 dict(en="exhausted", uz="charchab holdan toygan", syn="worn out, shattered, dead on my feet", ex="By the end of the day, I was completely shattered."),
 dict(en="impressed", uz="taassurot qoldirgan", syn="blown away, couldn't fault it", ex="I couldn't fault the service at all."),
 dict(en="motivated", uz="ruhlangan, intilgan", syn="keen, it kept me going, driven", ex="Seeing my progress kept me going."),
]

SIGNAL = [
 dict(en="but / however", uz="Qarama-qarshilik: oldingi gap ko'pincha tuzoq, javob keyin.", ex="The hotel was lovely. However, the food was a real letdown."),
 dict(en="actually", uz="Haqiqat: «aslida» — kutilgan fikrni rad etadi.", ex="People think I moved for work. Actually, it was for love."),
 dict(en="in fact", uz="Aniqlashtirish yoki teskari fakt.", ex="I thought it would be boring. In fact, it was fascinating."),
 dict(en="to be honest", uz="Haqiqiy fikr keladi.", ex="To be honest, I didn't enjoy it much."),
 dict(en="it turned out", uz="Natija kutilgandan boshqacha chiqdi.", ex="It turned out to be the best decision I've ever made."),
 dict(en="at first … but now", uz="Vaqt o'zgarishi: avval va hozir farq qiladi.", ex="At first I hated it, but now I can't live without it."),
 dict(en="I used to …", uz="O'tmish odati — hozir boshqacha.", ex="I used to take the bus, but these days I cycle."),
 dict(en="what I really …", uz="Asosiy fikr ajratiladi.", ex="What I really loved was the freedom."),
 dict(en="the thing is", uz="Muammo yoki asosiy nuqta keladi.", ex="The thing is, I just didn't have the time."),
 dict(en="although / even though", uz="Yon berish: bir tomon tan olinadi, asosiy fikr boshqa.", ex="Although it was expensive, it was worth every penny."),
 dict(en="eventually / in the end", uz="Yakuniy natija.", ex="In the end, we decided to stay at home."),
 dict(en="I'd expected … / I thought …", uz="Kutish — keyin haqiqat keladi.", ex="I'd expected it to be crowded, but we had the beach to ourselves."),
 dict(en="not that …", uz="Rad etish: «… degani emas».", ex="Not that I didn't like the people. I just missed home."),
 dict(en="apart from", uz="Istisno: bitta narsadan tashqari.", ex="Apart from the weather, everything was perfect."),
 dict(en="if anything", uz="Aksincha, hatto teskarisi.", ex="It didn't make me nervous. If anything, it calmed me down."),
 dict(en="mind you", uz="Qo'shimcha izoh, ko'pincha teskari fikr.", ex="It was hard work. Mind you, I learned a lot."),
]

TRAPS = [
 dict(k='rejected', t="Aytib, keyin rad etish", d="Speaker gapdagi narsani tilga oladi, lekin darhol «no», «not really», «that wasn't why» deb inkor qiladi.",
      st="I moved for work.", ex="Everyone assumes I moved here for the job. That wasn't it at all. I came to be near my brother.",
      why="«Job» aytildi, lekin «That wasn't it at all» — rad etildi."),
 dict(k='other', t="Boshqa odamning fikri", d="Fikr speakerniki emas — do'stiniki, ota-onasiniki yoki «everyone says».",
      st="I think the course was too expensive.", ex="My flatmate complained about the price constantly, but I thought it was fair.",
      why="Qimmat degan — sherigi. Speakerning o'zi «fair» (adolatli) deydi."),
 dict(k='time', t="O'tmish va hozir", d="«I used to», «at first», «before» — o'tmishdagi holat hozirgisiga teskari bo'lishi mumkin.",
      st="I find it boring.", ex="I used to find it really dull, but these days I look forward to it all week.",
      why="Zerikarli — o'tmishda. Hozir esa «look forward to it» (intiqib kutadi)."),
 dict(k='expect', t="Kutish va haqiqat", d="«I thought», «I'd expected», «I was sure» — keyin «but / in fact» bilan haqiqat keladi.",
      st="It was crowded.", ex="I'd expected it to be packed with tourists, but we practically had the place to ourselves.",
      why="Gavjum bo'lishi — faqat kutish edi. Haqiqatda bo'm-bo'sh."),
 dict(k='same', t="Bir xil so'z, boshqa ma'no", d="Gapdagi so'z eshitiladi, lekin boshqa vaziyatda yoki boshqa ma'noda.",
      st="I had a problem with my teacher.", ex="My teacher had a problem with the projector, so we spent the first lesson outside.",
      why="«Teacher» va «problem» bor, lekin muammo o'qituvchi BILAN emas — proyektor bilan."),
 dict(k='partial', t="Qisman mos", d="Gapning bir qismi to'g'ri, boshqa qismi emas (masalan, kim, qachon yoki darajasi).",
      st="I was nervous on the first day.", ex="I wasn't nervous on the first day at all. It was the final exam that terrified me.",
      why="Hayajon bor edi, lekin birinchi kunda emas — oxirgi imtihonda."),
 dict(k='neg', t="Inkor va yarim inkor", d="«not exactly», «hardly», «I wouldn't say», «far from» — ijobiy so'z inkor bilan keladi.",
      st="The staff were helpful.", ex="I wouldn't say the staff were helpful, exactly. They mostly ignored us.",
      why="«Helpful» aytildi, lekin «I wouldn't say … exactly» — inkor."),
 dict(k='degree', t="Daraja farqi", d="«Extremely», «a bit», «completely» — gapdagi daraja speaker aytganiga mos kelmasligi mumkin.",
      st="It was extremely difficult.", ex="It was a little tricky in places, but nothing I couldn't handle.",
      why="Biroz qiyin («a little tricky») — «extremely» emas."),
]

DRILLS = [
 dict(st="I joined for health reasons.", ex="I'd love to say it was for my health, but really, I just wanted to get out of the house.", ok=False, k='rejected', why="«I'd love to say it was for my health, but really…» — sog'liq rad etildi."),
 dict(st="I nearly gave up.", ex="There was a point last winter when I almost packed it all in.", ok=True, k=None, why="«almost packed it all in» = nearly gave up. Mos."),
 dict(st="The food was disappointing.", ex="My husband wasn't keen on the food, but I thought it was delicious.", ok=False, k='other', why="Yoqmagan — eriga. Speakerga esa «delicious»."),
 dict(st="I enjoy it now.", ex="I couldn't stand it at school, but these days I'm hooked.", ok=True, k=None, why="«these days I'm hooked» = hozir yoqadi. Mos."),
 dict(st="I was nervous before the interview.", ex="Funnily enough, I felt quite calm going in. It was afterwards that I started to panic.", ok=False, k='partial', why="Hayajon — intervyudan KEYIN, oldin emas."),
 dict(st="The price was reasonable.", ex="For what you get, I don't think you'll find better value anywhere.", ok=True, k=None, why="«better value» = narx maqbul. Mos."),
 dict(st="It was better than I expected.", ex="I'd heard it was brilliant, and to be fair, it was pretty good.", ok=False, k='expect', why="Kutgani «brilliant», bo'lgani «pretty good» — kutgandan yaxshi emas."),
 dict(st="I had to work at weekends.", ex="Weekends were the only time I could actually relax.", ok=False, k='same', why="«Weekends» bor, lekin dam olgan, ishlamagan."),
 dict(st="I'd recommend it to a friend.", ex="If anyone asked me, I'd tell them not to waste their money.", ok=False, k='neg', why="«not to waste their money» — tavsiya qilmaydi."),
 dict(st="It changed the way I think.", ex="It completely turned my ideas upside down.", ok=True, k=None, why="«turned my ideas upside down» = fikrimni o'zgartirdi. Mos."),
 dict(st="It was extremely tiring.", ex="It was a bit tiring by the end, but nothing a good night's sleep couldn't fix.", ok=False, k='degree', why="«A bit tiring» — «extremely» emas."),
 dict(st="I got lost on the first day.", ex="On my first morning, I took three wrong turns and turned up an hour late.", ok=True, k=None, why="«three wrong turns» = adashdi. Mos."),
 dict(st="My parents encouraged me to apply.", ex="My parents thought it was a terrible idea. It was my teacher who pushed me.", ok=False, k='rejected', why="Ota-onasi qarshi bo'lgan, undagan — o'qituvchi."),
 dict(st="I miss my old job.", ex="People think I must miss my old job, but honestly, I've never looked back.", ok=False, k='rejected', why="«I've never looked back» = afsuslanmagan, sog'inmaydi."),
 dict(st="I felt proud when I finished.", ex="When they called my name at the end, I could hardly stop smiling. I'd actually done it.", ok=True, k=None, why="«I'd actually done it», «couldn't stop smiling» = faxrlandi. Mos."),
 dict(st="The course was too short.", ex="If anything, it went on a bit too long.", ok=False, k='neg', why="«If anything, too long» — teskari: uzun edi."),
 dict(st="I used to live abroad.", ex="I've always dreamed of living abroad, but I've never had the chance.", ok=False, k='same', why="«Living abroad» — faqat orzu, hech qachon yashamagan."),
 dict(st="I found it hard to concentrate.", ex="With all the noise from the street, I could barely focus on anything.", ok=True, k=None, why="«could barely focus» = diqqatni jamlash qiyin. Mos."),
 dict(st="I was surprised by how friendly people were.", ex="Everyone had told me the locals were warm, and they certainly were.", ok=False, k='expect', why="Do'stona ekanini kutgan edi — hayron qolmagan."),
 dict(st="I spent too much money.", ex="I came home with more than half my spending money still in my pocket.", ok=False, k='neg', why="Pulning yarmidan ko'pi qolgan — ko'p sarflamagan."),
 dict(st="I learned it from a family member.", ex="It was my grandfather who first showed me how to do it, when I was about six.", ok=True, k=None, why="«grandfather showed me» = family member. Mos."),
 dict(st="The weather ruined the day.", ex="It poured all morning, but by lunchtime the sun was out and we had a wonderful afternoon.", ok=False, k='partial', why="Ertalab yomg'ir, lekin kun yaxshi o'tgan — buzilmagan."),
 dict(st="I prefer working in a team.", ex="I've done both, and I always get more done when I've got other people to bounce ideas off.", ok=True, k=None, why="«more done with other people» = jamoani afzal ko'radi. Mos."),
 dict(st="It was a waste of money.", ex="It wasn't cheap, but I'd pay twice as much to do it again.", ok=False, k='neg', why="«I'd pay twice as much» — pul behuda ketmagan."),
]

def main():
    G = dict(v=1, steps=STEPS,
             sections=[
              dict(id='para', t="Parafraza", en="Paraphrase", d="Savol varag'idagi gap va speaker aytgani. Bir xil ma'no — boshqa so'zlar. Ovozni tinglab, qaysi so'zlar mos kelishini toping.", items=PARA),
              dict(id='feel', t="His-tuyg'u va fikr", en="Feelings & opinions", d="Part 3 gaplarining ko'pi his-tuyg'u yoki fikr haqida. Har birining 3–4 xil aytilishini biling.", items=FEEL),
              dict(id='signal', t="Signal so'zlar", en="Signal words", d="Bu so'zlardan keyin ko'pincha haqiqiy javob keladi, oldingi gap esa tuzoq bo'ladi.", items=SIGNAL),
              dict(id='trap', t="Tuzoq turlari", en="Trap types", d="Imtihon tuzuvchilar har gapga tuzoq qo'yadi. 8 ta asosiy turini tanib oling.", items=TRAPS),
             ],
             drills=DRILLS)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(G, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    n = len(PARA) + len(FEEL) + len(SIGNAL) + len(TRAPS)
    print('guide ok:', n, "ta element,", len(DRILLS), "ta tuzoq mashqi;", sum(d['ok'] for d in DRILLS), 'mos')

if __name__ == '__main__':
    main()
