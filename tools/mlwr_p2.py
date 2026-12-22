# WordDrop — Multilevel Writing Part 2: savol turlari, mavzu teglari, qo'shimcha 14 savol (namuna bilan) va g'oya banki.
# mlwr_content.py import qiladi.

# Savol turlari: reja maydonlari shu turga qarab o'zgaradi
QTYPES = {
 "opinion": {"t": "Fikr savoli", "ex": "Should …? / Do you agree …?",
   "how": "Tomonni tanlang (ha / yo'q / shartli ha) va oxirigacha saqlang. Ikki sabab + misol, keyin qarshi fikrga javob.",
   "plan": [["st", "Pozitsiya (bir gap)", "ha / yo'q / shartli ha — nega?"], ["r1", "1-sabab", ""], ["e1", "Misol", ""], ["r2", "2-sabab", ""], ["e2", "Misol", ""], ["cn", "Qarshi fikr va javob", "Admittedly … However …"], ["cl", "Xulosa + forumga savol", ""]]},
 "choice": {"t": "Ikki variantdan biri", "ex": "Is it better to … or …?",
   "how": "Bitta variantni tanlang. Uning ikki afzalligini misol bilan oching, ikkinchi variantning kuchli tomonini tan oling va nega baribir tanlovingiz yaxshiroq ekanini ayting.",
   "plan": [["st", "Tanlovim", "A yoki B — va asosiy sabab"], ["r1", "1-afzallik", ""], ["e1", "Misol", ""], ["r2", "2-afzallik", ""], ["e2", "Misol", ""], ["cn", "Ikkinchi variantning kuchli tomoni", "That said, … — lekin …"], ["cl", "Xulosa: kimga qaysi biri", ""]]},
 "advdis": {"t": "Afzallik va kamchilik", "ex": "Are there more advantages or disadvantages …? / Does X do more harm than good?",
   "how": "Kirishda qaysi tomoni og'irroq ekanini ayting — bu ham pozitsiya. Bir paragraf afzalliklar, bir paragraf kamchiliklar, xulosada muvozanat.",
   "plan": [["st", "Qaysi tomon og'irroq", "masalan: afzalliklari ko'proq"], ["r1", "Afzalliklar", "1–2 ta, misol bilan"], ["e1", "Misol", ""], ["r2", "Kamchiliklar", "1–2 ta, misol bilan"], ["e2", "Misol", ""], ["cl", "Xulosa: nega shu tomon og'irroq", ""]]},
 "both": {"t": "Ikki fikr muhokamasi", "ex": "Some people think …, while others … . Discuss both views.",
   "how": "Har ikki tomonga bittadan teng paragraf bering va har birini misol bilan oching. O'z fikringizni kirishda ishora qilib, alohida qisqa paragrafda ochiq ayting.",
   "plan": [["st", "Kirish: ikki tomon + fikringizga ishora", ""], ["r1", "1-tomon: nega shunday deyishadi", ""], ["e1", "Misol", ""], ["r2", "2-tomon: nega qarshi", ""], ["e2", "Misol", ""], ["cn", "Mening fikrim va sababi", "Personally, … / In my opinion, …"], ["cl", "Xulosa", ""]]},
 "problem": {"t": "Muammo va yechim", "ex": "What can be done to …? / What are the best ways to …?",
   "how": "Muammoni qisqa tushuntiring, keyin 2 ta aniq yechim: kim qiladi, qanday qiladi, nima o'zgaradi. Eng samarali yechimni xulosada ayting.",
   "plan": [["st", "Muammo va eng yaxshi yechim (bir gap)", ""], ["r1", "1-yechim: kim / qanday", ""], ["e1", "Kutilgan natija yoki misol", ""], ["r2", "2-yechim: kim / qanday", ""], ["e2", "Kutilgan natija yoki misol", ""], ["cn", "Qiyinchilik va uni yengish", ""], ["cl", "Xulosa", ""]]},
 "cause": {"t": "Sabab va yechim", "ex": "Why …, and what can be done about it?",
   "how": "Savolning ikkala qismiga javob bering: bir paragraf sabablar, bir paragraf yechimlar. Faqat sabablarni yozish — vazifaning yarmi.",
   "plan": [["st", "Asosiy sabab va yechim (bir gap)", ""], ["r1", "Sabablar", "1–2 ta"], ["e1", "Misol", ""], ["r2", "Yechimlar", "1–2 ta"], ["e2", "Misol", ""], ["cl", "Xulosa", ""]]},
 "predict": {"t": "Kelajak bashorati", "ex": "Will … in the future? / Will X replace Y?",
   "how": "Aniq javob bering (ha, yo'q yoki qisman). Bugungi tendensiyalarni dalil qiling, will / is likely to / may well kabi ehtimollik so'zlarini ishlating.",
   "plan": [["st", "Bashoratim", "ha / yo'q / qisman"], ["r1", "1-dalil (bugungi tendensiya)", ""], ["e1", "Misol / raqam", ""], ["r2", "2-dalil", ""], ["e2", "Misol", ""], ["cn", "Nima bunga to'sqinlik qiladi", ""], ["cl", "Xulosa", ""]]},
}
# Mavjud 20 ta to'plam: savol turi va mavzu
TAGS = {
 "centre": ("opinion", "education"), "lift": ("choice", "work"), "park": ("opinion", "city"), "app": ("opinion", "education"),
 "dorm": ("opinion", "technology"), "fest": ("opinion", "education"), "library": ("predict", "culture"), "canteen": ("opinion", "work"),
 "bus": ("opinion", "city"), "hotel": ("advdis", "travel"), "sports": ("opinion", "health"), "shop": ("choice", "money"),
 "cinema": ("predict", "culture"), "volunteer": ("opinion", "society"), "build": ("opinion", "city"), "kids": ("opinion", "education"),
 "club": ("opinion", "sport"), "museum": ("choice", "culture"), "office": ("choice", "work"), "market": ("opinion", "environment"),
}

# Qo'shimcha Part 2 savollari (faqat forum posti)
P2 = [
 dict(id="q_elderly", qt="opinion", tp="family", q="Should elderly parents live with their adult children?",
  m2="""[st]In my view, elderly parents should live with their adult children whenever it is possible, because it benefits every generation in the family.
[r1]The most important reason is care. Older people often need help with shopping, medicine and simple daily tasks, and nobody provides this support more patiently than their own family. When my grandmother moved in with us after an illness, she recovered much faster than doctors had expected, and she was never lonely.
[r2]Moreover, children learn a great deal from their grandparents. They hear family stories, learn traditions and see what respect and patience look like in practice. In many Uzbek families, grandparents also look after the youngest children while the parents are at work.
[cn]Admittedly, living together can cause conflicts, especially when there is not enough space or when generations have very different habits. However, these problems can be reduced if every family member has a private room and some time of their own.
[cl]To sum up, sharing a home is not always easy, but the support and closeness it brings are worth the effort. Does your family live together?"""),
 dict(id="q_ads", qt="advdis", tp="media", q="Does advertising do more harm than good?",
  m2="""[st]Although advertising has some clear benefits, I believe that today it does more harm than good, mainly because of how aggressively it targets young people.
[r1]On the positive side, advertising helps small businesses reach customers and informs people about new products and services. A local bakery that advertises on Instagram, for example, can attract dozens of new customers in a single week. Adverts also pay for many free websites, apps and television channels that we all use.
[r2]However, the disadvantages are more serious. Modern advertising creates needs that people did not have before, pushing them to buy things they cannot afford. Teenagers are particularly affected, as influencers constantly show expensive phones, clothes and lifestyles as if they were normal. Many of my classmates feel unhappy simply because they cannot keep up with these images.
[cn]Some people argue that consumers are free to ignore adverts. In theory this is true, but adverts are now everywhere, from our phones to the streets, so ignoring them is almost impossible.
[cl]All things considered, advertising should be more strictly controlled, especially when it targets children. What do you think?"""),
 dict(id="q_social", qt="problem", tp="technology", q="What can be done to protect teenagers from the negative effects of social media?",
  m2="""[st]In my opinion, the most effective way to protect teenagers from social media is to combine education at school with clear limits at home.
[r1]First of all, schools should teach digital literacy as a regular subject. Students need to understand how algorithms keep them scrolling, how photos are edited and how to recognise false information. When our school organised a workshop on fake news, many students were shocked to discover how easily they had been misled.
[r2]Secondly, parents can set reasonable rules, such as no phones at the dinner table or after ten o'clock at night. These limits work best when parents follow them too. Families who agree on screen-free evenings often report better sleep and more conversation at home.
[cn]Of course, teenagers may resist strict rules and find ways around them. This is why rules should be discussed with them rather than simply imposed, so that young people understand the reasons behind them.
[cl]To sum up, social media itself will not disappear, so the best protection is to teach teenagers to use it wisely. How do you control your own screen time?"""),
 dict(id="q_pocket", qt="opinion", tp="money", q="Should children receive pocket money?",
  m2="""[st]I strongly believe that children should receive a small amount of pocket money, because it is one of the best ways to teach them how to manage money.
[r1]The main advantage is practical experience. A child who has a fixed weekly amount quickly learns that money is limited and that spending it on sweets today means having nothing tomorrow. My younger brother started saving part of his pocket money at the age of nine and was proud to buy his own football a few months later.
[r2]Pocket money also builds independence and responsibility. Instead of asking their parents for every small purchase, children learn to make decisions and accept the consequences of their choices.
[cn]Some parents worry that pocket money will make children materialistic or encourage them to buy unhealthy snacks. This can happen, but the risk is reduced if parents discuss spending with their children and encourage them to save for something meaningful.
[cl]In conclusion, a modest amount of pocket money, combined with guidance, prepares children for adult life far better than lectures about money. Did you get pocket money as a child?"""),
 dict(id="q_travel", qt="choice", tp="travel", q="Is it better to travel alone or with a group?",
  m2="""[st]Personally, I think travelling with a small group of friends is better than travelling alone, especially for young people with limited experience.
[r1]The first reason is safety. In an unfamiliar city, it is reassuring to have someone who can help if you get lost, fall ill or lose your passport. Last summer, when my friend's phone was stolen in Istanbul, the rest of our group helped him contact the embassy within an hour.
[r2]Another advantage is cost. Sharing a room, a taxi or a meal makes a trip much cheaper, so students can travel further and stay longer. Planning a route together and sharing responsibilities can also make a group of friends even closer.
[cn]That said, travelling alone has real strengths. You are completely free to choose your plans, and you are more likely to meet local people and practise a foreign language. For experienced travellers, these benefits may be more important than safety or price.
[cl]Overall, a group trip is the wiser choice for most young travellers, while solo travel suits those who already feel confident abroad. Which do you prefer?"""),
 dict(id="q_fastfood", qt="cause", tp="health", q="Why do many young people prefer fast food, and what can be done about it?",
  m2="""[st]In my view, young people choose fast food mainly because it is quick, cheap and heavily advertised, and the best solution is to make healthy food just as convenient.
[r1]The main cause is lifestyle. Students and young workers are always busy, and a burger or a shawarma can be bought and eaten in five minutes. Fast food is also designed to taste good, and constant advertising on social media makes it seem fashionable. Near my university, the fast-food cafés are full every lunchtime, while the canteen is half empty.
[r2]To change this, universities and offices could offer affordable, healthy meals that are ready quickly, such as salads, soups and wraps. Schools should also teach basic cooking, so that young people can prepare simple meals at home. Some cities have even limited fast-food advertising near schools.
[cn]Of course, nobody can force people to give up their favourite food, and occasional fast food is not a serious problem. The real danger lies in eating it every day.
[cl]To sum up, healthy eating will only become popular when it is as easy and attractive as fast food. What do you usually eat for lunch?"""),
 dict(id="q_space", qt="opinion", tp="science", q="Is space exploration a waste of money?",
  m2="""[st]I do not believe that space exploration is a waste of money, even though it is extremely expensive.
[r1]The main reason is that space research has improved life on Earth in many unexpected ways. Satellite technology gives us accurate weather forecasts, GPS navigation and global communication. Even everyday products such as water filters and certain medical devices were first developed for space programmes.
[r2]Secondly, space exploration inspires young people to study science and engineering. When images from distant planets appear in the news, many students become interested in physics and astronomy, which benefits the economy in the long term. A teacher at my school started a robotics club after showing us a documentary about Mars.
[cn]Admittedly, there are urgent problems on our own planet, such as poverty and climate change, and some argue that the money should be spent there first. However, space budgets are a very small part of national spending, and satellites actually help scientists study climate change.
[cl]In conclusion, space exploration is an investment in knowledge rather than a waste. Would you like to travel into space?"""),
 dict(id="q_pollution", qt="problem", tp="environment", q="What are the best ways to reduce traffic pollution in cities?",
  m2="""[st]In my opinion, the most effective ways to reduce traffic pollution are to improve public transport and to make driving in city centres less attractive.
[r1]First, cities need fast, cheap and reliable public transport. If buses ran every five minutes and the metro reached every district, many people would happily leave their cars at home. Since Tashkent opened new metro lines, several of my friends have stopped driving to work.
[r2]Second, governments can discourage unnecessary car use. Higher parking fees in the centre, low-emission zones and safe cycle lanes would all encourage people to choose cleaner options. In many European cities, these measures have noticeably improved air quality within just a few years, and streets have become quieter and safer.
[cn]Of course, such changes are unpopular with drivers at first, and they require a lot of investment. Nevertheless, the money spent on public transport is far less than the cost of treating illnesses caused by polluted air.
[cl]All things considered, cleaner air depends on giving people better alternatives to the car rather than simply banning it. How do you travel around your city?"""),
 dict(id="q_online", qt="predict", tp="education", q="Will online learning replace traditional schools?",
  m2="""[st]I do not think online learning will completely replace traditional schools, although it will certainly become a bigger part of education.
[r1]One reason is that schools do much more than teach subjects. They teach children how to make friends, work in teams and follow rules, which is very difficult to learn through a screen. During the pandemic, many parents noticed that their children became lonely and less motivated when lessons moved online.
[r2]Another reason is that not every family has the necessary conditions. Online learning requires a quiet room, a good computer and a stable internet connection, which many families in rural areas still do not have. Teachers also find it much harder to notice when a child is struggling.
[cn]On the other hand, online courses are cheaper and more flexible, and they allow students to learn from the best teachers in the world. It is likely that schools will use them more and more, especially for older students and specialised subjects.
[cl]To sum up, the future is more likely to be a mixture of both than a victory for one. Would you prefer to study online?"""),
 dict(id="q_celebs", qt="opinion", tp="media", q="Is it important for celebrities to be good role models?",
  m2="""[st]I strongly believe that celebrities have a responsibility to be good role models, simply because of how many young people follow them.
[r1]The main reason is influence. A famous singer or footballer may have millions of followers, many of whom are teenagers who copy their clothes, opinions and habits. When a popular athlete talks openly about healthy eating or studying, thousands of fans pay attention in a way they would never do for a teacher.
[r2]Furthermore, celebrities earn their fame and money from the public, so it is fair to expect them to behave responsibly in return. A famous blogger from Tashkent, for example, regularly encourages her followers to read books, and many of them now share their own reading lists. Positive examples like this can spread much faster than any official campaign.
[cn]Admittedly, celebrities are ordinary people with weaknesses, and they did not choose to become role models. Nevertheless, anyone who decides to live in the public eye should accept that their actions affect others.
[cl]In short, fame brings power, and power should come with responsibility. Who is your role model?"""),
 dict(id="q_bigcity", qt="advdis", tp="city", q="Are there more advantages or disadvantages to living in a big city?",
  m2="""[st]In my opinion, living in a big city has more advantages than disadvantages, especially for young people who are building a career.
[r1]The most obvious advantage is opportunity. Big cities offer more jobs, better universities and a wider choice of hospitals, theatres and sports facilities. My cousin moved from a small town to Tashkent and found a job in his field within two months, which would have been impossible at home.
[r2]However, city life also has serious drawbacks. Housing is expensive, traffic jams waste hours every week, and the air is often polluted. Many people also feel lonely in a large city, even though they are surrounded by millions of others, and families rarely have time to meet.
[cn]These problems are real, yet many of them can be reduced. Living near work, using the metro and joining clubs or communities can make city life much more pleasant.
[cl]All things considered, the opportunities of a big city outweigh its problems, at least while one is young. Later in life, a quieter place may be more attractive. Where would you rather live?"""),
 dict(id="q_parttime", qt="opinion", tp="work", q="Should students work part-time while studying?",
  m2="""[st]In my view, university students should work part-time, as long as their job does not take more than about fifteen hours a week.
[r1]The first reason is experience. A part-time job teaches responsibility, time management and communication, which employers value highly. My friend who worked as a waiter during his studies says it taught him more about dealing with people than any lecture.
[r2]Secondly, working helps students become financially independent. Many families find it difficult to pay for rent, transport and books, so even a small salary can reduce stress at home and allow students to focus on their goals. Earning their own money also gives young people a real sense of pride and maturity.
[cn]On the other hand, if a job takes too much time, students may be too tired to study and their grades can suffer. This risk is real, which is why the number of working hours should be limited and the job should, ideally, be related to their future career.
[cl]In conclusion, a reasonable part-time job is a valuable part of student life, not a distraction from it. Do you work while studying?"""),
 dict(id="q_zoo", qt="opinion", tp="environment", q="Should zoos be closed?",
  m2="""[st]I do not believe that zoos should be closed, but I am convinced that they must change the way they keep animals.
[r1]The main argument for keeping zoos is conservation. Many modern zoos run breeding programmes for endangered species and later return some animals to the wild. Without these programmes, several species of tigers and leopards would be much closer to extinction.
[r2]Zoos also play an important role in education. For many children, a visit to the zoo is the first time they see a real elephant or a giraffe, and this experience can make them care about protecting nature. I still remember how a school trip to the Tashkent Zoo made me interested in biology for the first time.
[cn]Admittedly, some zoos keep animals in small cages where they become stressed and unhealthy, and this is completely unacceptable. However, the solution is to set strict standards and close the zoos that fail to meet them, not to close all zoos.
[cl]To sum up, well-managed zoos protect animals and inspire people, so they deserve a place in our cities. What do you think?"""),
 dict(id="q_consume", qt="cause", tp="money", q="Why do people buy more things than they need, and how can this be changed?",
  m2="""[st]In my view, people buy more than they need mainly because shopping has become too easy and too closely linked to happiness, and education is the key to changing this.
[r1]One cause is online shopping. With a few taps, anything can be delivered to our door the next day, so we rarely stop to ask whether we really need it. Constant discounts and advertising make the problem worse by creating a feeling that we must buy now or miss a bargain. I once bought three phone cases during a single sale and used only one.
[r2]To change this habit, people can follow simple rules, such as waiting a week before buying anything that is not essential. Schools could also teach young people about responsible consumption and its impact on the environment, and governments could limit aggressive advertising.
[cn]Of course, shopping is important for the economy, and nobody wants people to stop buying altogether. The aim is not to stop spending, but to spend more thoughtfully.
[cl]To sum up, buying less starts with thinking more before we pay. Have you ever regretted a purchase?"""),
]

# G'oya banki: har mavzu uchun «+» va «−» dalillar va misol turlari
IDEAS = {
 "education": ["Ta'lim", ["develops critical thinking", "prepares students for real jobs", "builds confidence and teamwork", "gives equal opportunities to everyone"], ["puts too much pressure on students", "rewards memory rather than understanding", "is expensive for low-income families", "does not suit every type of learner"], ["a school project you remember", "a classmate who changed career"]],
 "work": ["Ish", ["gives financial independence", "teaches responsibility and time management", "creates career opportunities", "allows people to use their skills"], ["causes stress and burnout", "leaves little time for family", "long commutes waste hours", "low salaries for young workers"], ["a relative's job", "a part-time job you or a friend had"]],
 "technology": ["Texnologiya", ["saves time and makes life easier", "gives instant access to information", "connects people across the world", "creates new jobs"], ["reduces face-to-face communication", "causes addiction and poor sleep", "spreads false information", "threatens privacy"], ["an app you use every day", "a time technology helped or harmed you"]],
 "environment": ["Atrof-muhit", ["protects health and air quality", "saves resources for future generations", "creates green jobs", "makes cities more pleasant"], ["green products are often more expensive", "changes require big investment", "people resist changing habits", "results take years to appear"], ["pollution in your city", "a recycling or clean-up project"]],
 "city": ["Shahar", ["more jobs and better universities", "better hospitals and services", "cultural life: theatres, museums", "good public transport"], ["high cost of living and housing", "traffic jams and pollution", "noise and stress", "loneliness among crowds"], ["moving to Tashkent", "your own district"]],
 "health": ["Sog'liq", ["regular exercise improves mood", "healthy food prevents illness", "sport teaches discipline", "prevention is cheaper than treatment"], ["healthy food is often more expensive", "busy lifestyles leave no time", "fast food is heavily advertised", "office jobs are sedentary"], ["your daily routine", "a sports club or canteen"]],
 "culture": ["Madaniyat", ["preserves national identity", "attracts tourists and income", "brings people together", "inspires young people"], ["museums and theatres need public money", "young people prefer online entertainment", "tickets can be expensive", "traditions may disappear"], ["Samarkand, Bukhara, Khiva", "a festival or museum you visited"]],
 "society": ["Jamiyat", ["builds community spirit", "helps people in need", "teaches empathy", "gives young people experience"], ["volunteers lack time", "unequal opportunities between regions", "older and younger generations misunderstand each other", "social media divides people"], ["a mahalla initiative", "a charity event"]],
 "family": ["Oila", ["support in difficult times", "grandparents pass on traditions", "children feel safe and loved", "shared costs and responsibilities"], ["conflicts between generations", "lack of privacy and space", "pressure to follow family expectations", "less independence for young people"], ["your grandparents", "a family tradition"]],
 "media": ["Media va reklama", ["informs people quickly", "helps small businesses grow", "gives a voice to ordinary people", "entertains and educates"], ["spreads fake news", "creates unrealistic ideals", "encourages unnecessary spending", "influencers target children"], ["a blogger or advert you remember", "a news story that turned out false"]],
 "money": ["Pul va iste'mol", ["teaches responsibility early", "saving gives security", "spending supports the economy", "online shopping saves time"], ["people buy things they do not need", "debt and credit problems", "consumerism harms the environment", "advertising creates false needs"], ["a purchase you regretted", "how you save money"]],
 "travel": ["Sayohat", ["broadens your horizons", "helps learn languages", "creates jobs in tourism", "builds independence"], ["can be expensive", "mass tourism damages historic places", "safety risks abroad", "flights pollute the air"], ["a trip you took", "tourists in your city"]],
 "science": ["Fan", ["improves medicine and life expectancy", "creates new technologies", "inspires young people", "helps solve climate change"], ["research is very expensive", "results take many years", "some discoveries can be misused", "money could go to urgent problems"], ["a medical discovery", "satellites and GPS"]],
 "sport": ["Sport", ["improves health and fitness", "teaches teamwork and discipline", "brings nations together", "creates role models"], ["professional athletes earn too much", "injuries and pressure", "expensive stadiums", "too much focus on winning"], ["a team you play in", "a famous athlete from Uzbekistan"]],
}

# Namuna ranglari izohi savol turiga qarab o'zgaradi (qolganlari — ROLES["2"])
ROLEQ = {
 "both": {"st": ["Kirish", "Ikkala tomonni tanishtiring va o'z fikringizga ishora qiling."], "r1": ["1-tomon", "Birinchi guruh nega shunday o'ylaydi: sabab va misol."], "r2": ["2-tomon", "Ikkinchi guruh nima deydi: sabab va misol. Hajmi birinchisi bilan teng bo'lsin."], "cn": ["Mening fikrim", "Endi ochiq ayting: siz qaysi tomondasiz yoki qanday muvozanatni taklif qilasiz."], "cl": ["Xulosa", "Bir-ikki gapda yakun; oxirida forumga savol berish mumkin."]},
 "problem": {"st": ["Muammo va asosiy yechim", "Muammoni bir gapda ayting va eng yaxshi yechimga ishora qiling."], "r1": ["1-yechim", "Kim, nima qiladi va nima o'zgaradi. Misol bilan isbotlang."], "r2": ["2-yechim", "Boshqa tomondan yechim: birinchisi hukumat bo'lsa, bunisi odamlar yoki maktab."], "cn": ["Qiyinchilik va javob", "Yechimga nima xalaqit beradi va uni qanday yengish mumkin."], "cl": ["Xulosa", "Asosiy fikrni boshqa so'zlar bilan ayting; forumga savol bering."]},
 "cause": {"st": ["Muammo va qisqa javob", "Asosiy sabab va yechimni bir-ikki gapda ayting."], "r1": ["Sabablar", "Savolning birinchi yarmi: 1–2 sabab, misol bilan."], "r2": ["Yechimlar", "Savolning ikkinchi yarmi: har yechim yuqoridagi sababga javob bersin."], "cn": ["Qiyinchilik va javob", "Yechimga nima xalaqit beradi va uni qanday yengish mumkin."], "cl": ["Xulosa", "Asosiy fikrni boshqa so'zlar bilan ayting; forumga savol bering."]},
 "advdis": {"r1": ["Afzalliklar", "1–2 ta afzallik, misol bilan."], "r2": ["Kamchiliklar", "1–2 ta kamchilik, misol bilan."], "cn": ["Muvozanat", "Ikki tomonni taqqoslang va qaysi biri og'irroq ekaniga olib keling."]},
}
