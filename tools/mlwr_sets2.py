# WordDrop — Multilevel Writing: qo'shimcha 14 ta original topshiriq (7–20). mlwr_content.py import qiladi.
SETS2 = [
 dict(id="library", t="Kutubxona ish vaqti qisqardi", from_="Ms Usmonova, Head Librarian",
  ctx="You are a member of your city library. You received an email from the head librarian.",
  msg=[["Dear Member,",0],
       ["Because of budget cuts, the library will close at 5 p.m. instead of 9 p.m. from next month.",0],
       ["The reading room will also be closed on Sundays.",0],
       ["How will these changes affect you?",1],
       ["Which services should we keep at all costs?",1],
       ["Do you have any ideas on how the library could raise extra money?",1],
       ["Kind regards,\nMs Usmonova, Head Librarian",0]],
  pts=[["O'zgarish sizga qanday ta'sir qiladi", ["affect","after work","evening","study","come","visit","usually","only"]],
       ["Qaysi xizmatlar saqlanishi kerak", ["keep","reading room","computer","wi-fi","printing","children","club","loan","borrow"]],
       ["Qo'shimcha pul topish g'oyalari", ["money","fee","café","cafe","sponsor","donation","sell","event","rent","membership"]]],
  friend="who also uses the library", who="the head librarian", what="the library",
  q="Will printed books disappear in the future?",
  m11="""[g]Hi Shahlo,
[o]Did you see the library's email? [f]Closing at 5 p.m. is terrible news for us — we only go there after classes! [s]I think they should keep the evening hours at least twice a week. [q]Shall we ask other members to sign a letter?
[e]Best,
Madina""",
  m12="""[g]Dear Ms Usmonova,
[p]Thank you for your email about the new opening hours. [f]I understand that the library has to save money, but I was very disappointed by the decision.
[a1]As a university student with a part-time job, I can only visit the library in the evenings, so closing at 5 p.m. would mean I could hardly use it at all.
[a2]In my opinion, the reading room and the free Wi-Fi are the services that should be kept at all costs, as many students have no quiet place to study at home.
[a3]To raise extra money, the library could open a small café, rent out its hall for events or introduce a low annual fee for adult members.
[c]I hope you will reconsider the evening hours.
[e]Yours sincerely,
Madina Aliyeva""",
  m2="""[st]I do not believe that printed books will disappear, although they will certainly become less common than they are today.
[r1]The main reason is that many readers simply prefer paper. A printed book does not need charging, does not send notifications and is easier on the eyes after a long day in front of a screen. Research on reading also suggests that people often remember long texts better when they read them on paper.
[r2]Furthermore, books are more than containers of information. People give them as presents, collect beautiful editions and keep the books that shaped their childhood. My grandfather's shelf of old novels means far more to our family than any digital library ever could.
[cn]Admittedly, e-books are cheaper, lighter and instantly available, which is why textbooks and newspapers are moving online so quickly. However, this shows that technology will replace certain types of books rather than books in general.
[cl]On balance, printed books are likely to become a choice rather than a necessity, but they will remain part of our lives for a long time. Do you still buy paper books?"""),

 dict(id="canteen", t="Ishxona oshxonasi o'zgaradi", from_="Mr Rashidov, HR Manager",
  ctx="You work for a large company. You received an email from the HR manager.",
  msg=[["Dear Colleagues,",0],
       ["From next month, a new company will run our staff canteen.",0],
       ["Lunch prices will rise slightly, but the menu will change every week.",0],
       ["What do you think about these changes?",1],
       ["What kind of meals would you like to see on the new menu?",1],
       ["Are there any other improvements we could make to the canteen area?",1],
       ["Best regards,\nMr Rashidov, HR Manager",0]],
  pts=[["O'zgarishlar haqida fikr", ["price","prices","rise","expensive","menu","change","week","variety"]],
       ["Qanday taomlar kerak", ["salad","soup","vegetarian","healthy","rice","plov","fish","chicken","fruit","dish"]],
       ["Oshxona joyi uchun takliflar", ["seat","table","space","queue","noise","air","window","microwave","coffee","clean"]]],
  friend="who also works at the company", who="the HR manager", what="the company",
  q="Should employees be allowed to work from home permanently?",
  m11="""[g]Hey Rustam,
[o]Have you read the email about the canteen? [f]Higher prices — great, just what we needed! Still, I'm glad the menu will change every week. [s]I hope they add more salads and fix those long queues. [q]Lunch tomorrow?
[e]Cheers,
Anvar""",
  m12="""[g]Dear Mr Rashidov,
[p]Thank you for informing us about the new canteen provider. [f]I welcome the idea of a weekly menu, as the current choice has become rather repetitive. However, I am slightly concerned about the higher prices, especially for junior staff on lower salaries.
[a2]As for the new menu, I would like to see more healthy options, such as fresh salads, vegetable soups and at least one vegetarian dish every day.
[a3]Regarding the canteen area, the main problem is the queue at lunchtime. Opening a second serving point or allowing staff to order in advance online would save everyone a lot of time. A few more tables near the windows would also be appreciated.
[c]Thank you for asking for our views.
[e]Kind regards,
Anvar Qodirov""",
  m2="""[st]In my opinion, employees should be allowed to work from home permanently if their job can be done online, but companies should also keep an office for those who need it.
[r1]The strongest argument for remote work is the time it saves. Many workers in large cities spend two hours a day in traffic, which is exhausting and expensive. Without the commute, people can start work fresh and still have energy for their families in the evening.
[r2]In addition, working from home can increase productivity. My sister, who works as a software tester, says she completes far more tasks at home because there are no unnecessary meetings or noisy colleagues around her.
[cn]On the other hand, not everyone has a quiet room at home, and young employees in particular may miss the chance to learn from experienced colleagues face to face. These are serious concerns, yet they can be solved by offering a flexible office for anyone who prefers it.
[cl]All things considered, giving employees a permanent choice seems fairer than forcing everyone into one model. Would you choose the office or your home?"""),

 dict(id="bus", t="Avtobus yo'nalishi o'zgardi", from_="City Transport Company",
  ctx="You use a city bus every day. You received a message from the transport company.",
  msg=[["Dear Passenger,",0],
       ["From 1 April, bus route 45 will no longer stop near the university.",0],
       ["Instead, the route will go through the new shopping centre, and buses will run every 20 minutes instead of every 10.",0],
       ["How will this change affect your daily journey?",1],
       ["What could we do to make the new route more convenient?",1],
       ["How would you like to receive information about future changes?",1],
       ["Yours faithfully,\nCity Transport Company",0]],
  pts=[["Kundalik yo'lingizga ta'siri", ["walk","late","longer","minutes","university","journey","wait","class"]],
       ["Yangi yo'nalishni qulay qilish", ["stop","extra","morning","rush hour","frequent","another bus","shuttle","timetable"]],
       ["Xabar olish usuli", ["app","sms","text message","website","telegram","screen","notice","email"]]],
  friend="who also takes bus 45", who="the transport company", what="the company",
  q="Should cars be banned from city centres?",
  m11="""[g]Hi Aziza,
[o]Have you heard that bus 45 won't stop near the university anymore? [f]I'm so annoyed — we'll have to walk fifteen minutes in the rain! [s]They should at least keep the old stop in the mornings. [q]Want to complain together?
[e]See you,
Lola""",
  m12="""[g]Dear Sir or Madam,
[p]I am writing in response to your message about the changes to route 45. [f]I understand that the new shopping centre needs a bus connection; however, I was disappointed to learn that the stop near the university will be removed.
[a1]As a student, I use this bus twice a day. With the new route, I will have to walk for about fifteen minutes and wait twice as long, so I will often be late for my first class.
[a2]To make the route more convenient, I would suggest keeping the university stop during the morning and evening rush hours, or adding a small shuttle bus from the nearest stop.
[a3]Finally, I would prefer to receive information about future changes through your mobile app or a Telegram channel.
[c]I hope you will take passengers' needs into account.
[e]Yours faithfully,
Lola Saidova""",
  m2="""[st]I strongly believe that private cars should be banned from city centres, provided that public transport is improved at the same time.
[r1]The most important reason is health. Traffic in the centre produces dangerous levels of air pollution, which affects everyone who lives, works or shops there. When several European cities closed their historic centres to cars, residents reported cleaner air and quieter streets within a few months.
[r2]Moreover, car-free centres are simply more pleasant. Streets that were once full of parked cars can be turned into pedestrian areas with trees, benches and cafés. In my own city, the street near the old bazaar became far busier after it was closed to traffic, which also helped the small local businesses there.
[cn]Admittedly, a ban could cause difficulties for elderly people, delivery drivers and people with disabilities. Nevertheless, these groups could be given special permits, so their needs are not a reason to reject the idea.
[cl]To sum up, a car-free centre with good buses and safe cycle paths would make cities healthier and more attractive. Would it work where you live?"""),

 dict(id="hotel", t="Mehmonxonada ta'mir", from_="Mr Ergashev, Hotel Manager",
  ctx="You have booked a week at a hotel by the lake. You received an email from the hotel manager.",
  msg=[["Dear Guest,",0],
       ["We would like to inform you that the hotel swimming pool will be closed during your stay because of urgent repairs.",0],
       ["We apologise for any inconvenience.",0],
       ["What would you like us to offer you instead?",1],
       ["Are there any activities in the area you would like us to organise?",1],
       ["Do you have any special requests for your room?",1],
       ["Kind regards,\nMr Ergashev, Hotel Manager",0]],
  pts=[["O'rniga nima taklif qilish kerak", ["discount","refund","free","spa","another pool","partner","breakfast","upgrade"]],
       ["Atrofdagi faoliyatlar", ["boat","trip","hike","walk","tour","bike","fishing","excursion","lake"]],
       ["Xona uchun maxsus so'rov", ["room","view","quiet","floor","bed","balcony","cot","early check-in"]]],
  friend="who is coming on the trip with you", who="the hotel manager", what="the hotel",
  q="Is tourism more harmful than helpful for local communities?",
  m11="""[g]Hi Diyora,
[o]Bad news about our holiday — the hotel pool will be closed the whole week! [f]I'm really disappointed, because swimming was the main reason I chose it. [s]I think they should give us a discount or free boat trips. [q]Should I ask them?
[e]Love,
Nilufar""",
  m12="""[g]Dear Mr Ergashev,
[p]Thank you for letting me know about the repairs to the swimming pool. [f]While I appreciate your honesty, I must admit that I was disappointed, as the pool was one of the main reasons I chose your hotel.
[a1]Instead, it would be fair to offer guests a partial discount or free access to a pool at a partner hotel nearby.
[a2]As for activities, I would be very interested in a boat trip on the lake and a guided walk in the mountains, if these could be arranged.
[a3]Finally, I would be grateful if I could have a quiet room on a higher floor, preferably with a view of the lake.
[c]I look forward to your reply.
[e]Yours sincerely,
Nilufar Hamidova""",
  m2="""[st]In my view, tourism is far more helpful than harmful for local communities, as long as it is managed carefully.
[r1]The clearest benefit is economic. Tourists spend money in small hotels, restaurants and craft shops, which creates jobs for young people who might otherwise move to the capital. In Khiva, for example, many families now earn a living by running guesthouses and selling handmade carpets and ceramics.
[r2]Tourism also helps to protect culture. When visitors are interested in old buildings, traditional music and local food, communities have a strong reason to preserve them instead of replacing them with modern ones. Visitors' interest also gives young people a reason to learn these traditions themselves.
[cn]Of course, mass tourism can raise house prices, create rubbish and turn historic streets into crowded souvenir markets. This is a real danger, but it can be reduced by limiting the number of visitors, charging a small tourist tax and investing the money in local services.
[cl]Overall, the problems of tourism are mostly problems of poor planning. Managed well, it brings income, pride and new opportunities. Has tourism changed your hometown?"""),

 dict(id="sports", t="Sport kuni bekor qilindi", from_="Mr Nazarov, Head of Sports",
  ctx="You are a student at a university. You received an email from the head of sports.",
  msg=[["Dear Students,",0],
       ["Unfortunately, this year's university sports day has been cancelled because the stadium is being rebuilt.",0],
       ["We would still like to organise something for students this spring.",0],
       ["How do you feel about the cancellation?",1],
       ["What alternative event could we organise instead?",1],
       ["Where could it take place?",1],
       ["Best wishes,\nMr Nazarov, Head of Sports",0]],
  pts=[["Bekor qilinishiga munosabat", ["disappointed","sad","shame","understand","looking forward","upset","sorry"]],
       ["Muqobil tadbir", ["tournament","football","run","marathon","hike","volleyball","chess","match","competition","race"]],
       ["Qayerda o'tkazish mumkin", ["park","gym","hall","school","stadium","field","court","outside","city"]]],
  friend="who also studies at the university", who="the head of sports", what="the university",
  q="Should physical education be compulsory at university?",
  m11="""[g]Hey Sanjar,
[o]Guess what? The sports day's been cancelled because they're rebuilding the stadium. [f]What a shame — we trained for weeks! [s]Maybe the university could organise a football tournament in the park instead. [q]Would our team join?
[e]Talk soon,
Bobur""",
  m12="""[g]Dear Mr Nazarov,
[p]Thank you for your email about this year's sports day. [f]Although I understand that the stadium has to be rebuilt, I was quite disappointed by the news, as many of us had been training for the relay race for several weeks.
[a2]As an alternative, I would suggest organising a five-a-side football and volleyball tournament between faculties. It would be easy to arrange and would still bring students together. Students could also run a charity race around the campus.
[a3]The event could take place in the city park, which has two sports fields, or in the gym of the neighbouring school if the weather is bad.
[c]I hope these ideas are useful, and I would be happy to help with the organisation.
[e]Yours sincerely,
Bobur Ismoilov""",
  m2="""[st]I believe that physical education should be compulsory at university, although students should be free to choose which sport they do.
[r1]The main reason is that student life is extremely inactive. Most students sit in lectures all day and then spend their evenings studying or scrolling on their phones. Two hours of exercise a week would improve not only their fitness but also their concentration and mood. It would also reduce stress before exams.
[r2]Another advantage is social. Team sports help first-year students make friends outside their own group, which is especially important for those who have moved from another region. In my first year, the volleyball club was where I met most of my closest friends.
[cn]Some people argue that adults should decide for themselves and that compulsory classes waste time that could be spent on the main subject. It is true that forcing someone into a sport they hate is pointless. However, a wide choice, from chess to dance and football, would solve this problem.
[cl]In conclusion, compulsory but flexible physical education would make students healthier and happier. What sport would you choose?"""),

 dict(id="shop", t="Onlayn buyurtma kechikdi", from_="ShopFast Customer Service",
  ctx="You ordered a laptop from an online shop. You received an email from customer service.",
  msg=[["Dear Customer,",0],
       ["We are sorry to inform you that your order will be delivered two weeks later than planned because of problems with our supplier.",0],
       ["You can wait for the delivery or cancel the order.",0],
       ["Which option would you prefer?",1],
       ["How has the delay affected your plans?",1],
       ["What could we do to improve our service in the future?",1],
       ["Kind regards,\nShopFast Customer Service",0]],
  pts=[["Qaysi variant: kutish yoki bekor qilish", ["wait","cancel","refund","keep","prefer","order"]],
       ["Kechikish rejalaringizga ta'siri", ["need","exam","study","work","course","project","without","deadline"]],
       ["Xizmatni yaxshilash", ["inform","earlier","tracking","update","discount","compensation","honest","stock"]]],
  friend="who recommended the shop to you", who="customer service", what="the shop",
  q="Is online shopping better than shopping in stores?",
  m11="""[g]Hi Javlon,
[o]Remember the laptop I ordered from ShopFast? [f]It's going to be two weeks late — I'm really stressed, because my course starts on Monday! [s]They should at least give a discount for the delay. [q]Do you know a better shop?
[e]Thanks,
Shoxrux""",
  m12="""[g]Dear Sir or Madam,
[p]Thank you for your email regarding the delay to my order. [f]I appreciate being informed, but I must say that I am rather frustrated, as I ordered the laptop well in advance.
[a1]After careful thought, I would prefer to wait for the delivery rather than cancel the order, since the same model is not available elsewhere at this price.
[a2]However, the delay has seriously affected my plans. My online course begins next week, and I will now have to borrow a computer for the first two weeks.
[a3]In future, I would suggest informing customers before they pay if an item may arrive late, and offering a small discount or free delivery when delays occur.
[c]I look forward to receiving my order as soon as possible.
[e]Yours faithfully,
Shoxrux Rahmonov""",
  m2="""[st]Although online shopping is extremely convenient, I believe that shopping in real stores is still better for many types of products.
[r1]The first reason is that you can see and touch what you buy. Clothes, shoes and furniture often look different in reality, and returning them can take weeks. Last year I ordered a jacket online that looked perfect in the photos, but the material turned out to be so thin that I never wore it.
[r2]In addition, shops offer human advice. A good salesperson can explain the difference between two phones or recommend a book you would never have found on your own, which an algorithm rarely does as well.
[cn]That said, online shopping has clear advantages. Prices are often lower, it saves time, and people in small towns can buy products that are not available locally. For books, electronics and everyday items, it is usually the smarter choice.
[cl]To sum up, the best approach is to combine both: buy standard items online, but visit a store when quality, fit or expert advice really matter. Where do you prefer to shop?"""),

 dict(id="cinema", t="Kinoteatr qayta ochiladi", from_="Mrs Sobirova, Cinema Manager",
  ctx="You often go to your local cinema. You received an email from the cinema manager.",
  msg=[["Dear Film Lover,",0],
       ["Our cinema will close for two months for renovation and reopen with new comfortable seats and a bigger screen.",0],
       ["After the reopening, ticket prices will increase by 20 per cent.",0],
       ["What do you think about these changes?",1],
       ["What kind of films would you like us to show more often?",1],
       ["What special offers would encourage you to visit more?",1],
       ["Best wishes,\nMrs Sobirova, Cinema Manager",0]],
  pts=[["O'zgarishlar haqida fikr", ["seat","screen","price","expensive","renovation","comfortable","increase"]],
       ["Qanday filmlar ko'proq", ["film","documentary","classic","uzbek","animation","foreign","subtitles","festival","original"]],
       ["Qanday chegirmalar", ["student","discount","membership","card","family","ticket","weekday","morning","free"]]],
  friend="who often goes to the cinema with you", who="the cinema manager", what="the cinema",
  q="Do people still need cinemas when they can watch films at home?",
  m11="""[g]Hi Farrux,
[o]Did you get the cinema's email? [f]New seats and a bigger screen sound amazing, but 20 per cent more for tickets? That's a lot for students! [s]They should offer a student card. [q]Same seats as always when it reopens?
[e]Bye,
Ulug'bek""",
  m12="""[g]Dear Mrs Sobirova,
[p]Thank you for your email about the renovation. [f]I am pleased to hear about the new seats and the bigger screen, as the old seats had become rather uncomfortable. However, I am worried that a 20 per cent price increase may keep many regular visitors away.
[a2]As for the programme, I would love to see more classic films and foreign films with subtitles, perhaps on one evening a week.
[a3]To encourage people to visit more often, you could introduce a student discount, a cheaper ticket on weekday mornings and a membership card that gives every fifth ticket free. This would make the cinema more attractive to young people.
[c]I look forward to visiting the cinema after the reopening.
[e]Yours sincerely,
Ulug'bek Toshev""",
  m2="""[st]In my opinion, cinemas are still needed, even though streaming services have made watching films at home easier than ever.
[r1]First of all, a cinema offers an experience that a living room cannot. A huge screen and powerful sound make action films and documentaries far more impressive, and there are no phones, washing machines or family members interrupting the story.
[r2]Secondly, going to the cinema is a social event. Friends meet before the film and discuss it afterwards, and couples often choose it for a first date. When a new Uzbek comedy came out last year, I saw the whole audience laughing together, which created an atmosphere that no streaming platform can copy.
[cn]Admittedly, cinema tickets are expensive, and many films appear online only a few weeks after their release. For this reason, people now go to the cinema less often than before. Yet this simply means that cinemas must offer something special, not that they should disappear.
[cl]All in all, cinemas will survive as places of shared experience, even if fewer people visit them. When did you last go to one?"""),

 dict(id="volunteer", t="Ko'ngillilar tadbiri ko'chirildi", from_="Mr Yo'ldoshev, Volunteer Coordinator",
  ctx="You are a volunteer at a local charity. You received an email from the coordinator.",
  msg=[["Dear Volunteer,",0],
       ["Our tree-planting day has been moved from Saturday to Sunday because the city could not provide transport on Saturday.",0],
       ["We also need more volunteers than we expected.",0],
       ["Will you still be able to take part on Sunday?",1],
       ["How could we attract more volunteers?",1],
       ["What else could we organise to improve the area after the tree planting?",1],
       ["Thank you,\nMr Yo'ldoshev, Volunteer Coordinator",0]],
  pts=[["Yakshanba kuni qatnasha olasizmi", ["sunday","come","able","join","take part","attend","unfortunately","can"]],
       ["Ko'proq ko'ngilli jalb qilish", ["social media","telegram","instagram","school","university","friends","certificate","poster","post"]],
       ["Hududni yana qanday yaxshilash", ["clean","rubbish","bench","flower","paint","playground","litter","bin","garden"]]],
  friend="who is also a volunteer", who="the coordinator", what="the charity",
  q="Should volunteering be part of the school curriculum?",
  m11="""[g]Hi Kamron,
[o]Have you seen that the tree planting is on Sunday now? [f]I'm happy it's still happening, but I'm a bit worried there won't be enough people. [s]Let's post about it on our university Telegram channel. [q]Can you bring your brother?
[e]Best,
Asal""",
  m12="""[g]Dear Mr Yo'ldoshev,
[p]Thank you for letting us know about the change of date. [f]I am glad the event is still going ahead, and I completely understand the problem with transport.
[a1]I am pleased to confirm that I will be able to take part on Sunday, and I may also bring two friends from my university.
[a2]To attract more volunteers, I would suggest advertising the event on local Telegram channels and contacting schools and universities directly. Offering volunteers a certificate could also be a strong motivation for students.
[a3]After the tree planting, it would be wonderful to organise a clean-up day in the same area and to put new rubbish bins and benches along the main path.
[c]I look forward to seeing everyone on Sunday.
[e]Yours sincerely,
Asal Normatova""",
  m2="""[st]I strongly believe that volunteering should be part of the school curriculum, because it teaches lessons that cannot be learned from textbooks.
[r1]The most important benefit is empathy. When teenagers help elderly people, clean a park or read to younger children, they see problems in their own community and understand that they can make a difference. A few hours at a care home can change how a young person treats older relatives.
[r2]Volunteering also develops practical skills. Organising a charity event requires planning, teamwork and communication, which are exactly the skills employers say graduates lack. At my school, students who organised a book collection for village libraries later described it as their most useful experience.
[cn]Critics argue that compulsory volunteering is a contradiction, since helping others should be voluntary. This is a fair point. However, schools already make students study subjects they did not choose, and many discover a real passion for helping only after they try it.
[cl]To sum up, a few hours of community service each term would make young people more caring and more capable. Did you volunteer at school?"""),

 dict(id="build", t="Uy yonida qurilish", from_="Mr Karimov, Project Manager, CityBuild",
  ctx="A new building is being built near your home. You received a letter from the construction company.",
  msg=[["Dear Resident,",0],
       ["Construction of a new 16-storey office building will begin next to your street in May and will last about a year.",0],
       ["Work will take place from 7 a.m. to 8 p.m., Monday to Saturday.",0],
       ["What concerns do you have about the construction?",1],
       ["How could we reduce the disturbance for local residents?",1],
       ["What facilities would you like the new building to include for the neighbourhood?",1],
       ["Yours faithfully,\nMr Karimov, Project Manager, CityBuild",0]],
  pts=[["Qanday xavotirlar bor", ["noise","dust","traffic","safety","children","parking","sleep","concerned","worried"]],
       ["Bezovtalikni kamaytirish", ["later","start","hours","fence","clean","water","weekend","inform","quiet"]],
       ["Mahalla uchun qanday imkoniyatlar", ["café","cafe","shop","parking","playground","pharmacy","park","gym","garden"]]],
  friend="who lives on the same street", who="the construction company", what="the company",
  q="Should governments limit the construction of tall buildings in historic cities?",
  m11="""[g]Hey Muhammadali,
[o]Did you get the letter about the new office building? [f]A whole year of noise from 7 a.m. — I'm already dreading it! [s]They should at least not work on Saturdays. [q]Shall we raise it at the mahalla meeting?
[e]See you,
Sherzod""",
  m12="""[g]Dear Mr Karimov,
[p]Thank you for your letter about the construction of the new office building. [f]While I understand that the city needs modern offices, I am seriously concerned about the effect a year of building work will have on our street.
[a1]My main concerns are the noise early in the morning, the dust and the safety of children who walk to the nearby school.
[a2]To reduce the disturbance, I would suggest starting work at 9 a.m. rather than 7 a.m., stopping completely on Saturdays and watering the site regularly to control the dust.
[a3]Finally, it would be a great benefit to the neighbourhood if the building included a small public garden, a pharmacy and some free parking spaces for residents.
[c]I hope you will consider these requests.
[e]Yours sincerely,
Sherzod Ochilov""",
  m2="""[st]In my view, governments should strictly limit tall buildings in historic cities, because once the character of a city is lost, it can never be restored.
[r1]The main reason is that historic skylines are a form of heritage. People travel thousands of kilometres to see the domes and minarets of Samarkand and Bukhara, and a single glass tower in the wrong place can ruin a view that has existed for centuries.
[r2]Moreover, high-rise buildings put pressure on old infrastructure. Narrow streets and ancient water systems were never designed for thousands of extra residents and cars, so new towers often bring traffic jams and damage to historic structures. Heavy lorries and constant vibration can also harm fragile old walls.
[cn]Admittedly, growing cities need housing and offices, and building upwards uses less land than building outwards. However, this does not mean that towers must be built in the historic centre. They can be placed in new districts, where they do not compete with the monuments.
[cl]In conclusion, sensible limits allow a city to grow while protecting what makes it unique. Should your city have such rules?"""),

 dict(id="kids", t="Bolalar uchun til kursi", from_="Mrs Hasanova, Course Director",
  ctx="Your younger brother studies English at a children's language school. You received an email from the director.",
  msg=[["Dear Parent or Guardian,",0],
       ["From next term, our children's English classes will be reduced from three to two lessons a week, but each lesson will be longer.",0],
       ["We are also planning to use tablets in class instead of printed books.",0],
       ["What is your opinion of the new timetable?",1],
       ["How do you feel about using tablets instead of books?",1],
       ["What activities would make the lessons more enjoyable for children?",1],
       ["Kind regards,\nMrs Hasanova, Course Director",0]],
  pts=[["Yangi jadval haqida fikr", ["two","three","longer","lesson","tired","concentrate","week","timetable"]],
       ["Planshet va kitob", ["tablet","book","screen","eyes","printed","digital","paper"]],
       ["Darslarni qiziqarli qilish", ["game","song","story","play","drama","competition","project","cartoon","outdoor"]]],
  friend="whose child also attends the school", who="the director", what="the school",
  q="Should children start learning foreign languages at primary school?",
  m11="""[g]Hi Gulnora,
[o]Have you read the email from the English school? [f]Fewer lessons I can accept, but tablets instead of books? I'm not sure — the kids already spend hours on screens! [s]They should keep the books and add more games. [q]What do you think?
[e]Take care,
Feruza""",
  m12="""[g]Dear Mrs Hasanova,
[p]Thank you for your email about the changes to the children's English classes. [f]I appreciate that the school is trying to modernise its lessons, but I have some concerns that I would like to share.
[a1]I believe that longer lessons may be too tiring for young children, who usually find it difficult to concentrate for more than forty minutes. Three shorter lessons would, in my view, be more effective.
[a2]As for tablets, I am rather worried, as children already spend a lot of time in front of screens. Perhaps tablets could be used for some activities while printed books are kept for reading.
[a3]Finally, songs, short plays and team games would make the lessons much more enjoyable for the children.
[c]Thank you for considering my opinion.
[e]Yours sincerely,
Feruza Abdullayeva""",
  m2="""[st]I am convinced that children should start learning a foreign language at primary school, as this is the age when languages come most naturally.
[r1]The first reason is that young children learn pronunciation remarkably easily. They imitate sounds without fear of making mistakes, so a seven-year-old who hears English every day often develops a far more natural accent than a teenager who starts later.
[r2]Secondly, an early start gives learners more time. A child who begins at seven will have studied for ten years by the time they leave school, which makes it realistic to reach a high level. My younger cousin started English in the first grade and was reading simple novels in English by the age of twelve.
[cn]Some parents worry that a second language may confuse children or harm their mother tongue. However, research generally shows that children are capable of learning two languages at once, and many children in Uzbekistan already grow up speaking Uzbek and Russian without problems.
[cl]In short, an early start is one of the simplest ways to raise a generation of confident language users. When did you start learning English?"""),

 dict(id="club", t="Sport to'garagida yangi murabbiy", from_="Mr Tursunov, Club Director",
  ctx="You are a member of a football club for young people. You received an email from the club director.",
  msg=[["Dear Member,",0],
       ["I am writing to tell you that our coach, Mr Aliev, is leaving the club at the end of this month.",0],
       ["The new coach will train the team on weekday mornings instead of evenings.",0],
       ["How do you feel about these changes?",1],
       ["What qualities should the new coach have?",1],
       ["How could we say goodbye to Mr Aliev?",1],
       ["Best regards,\nMr Tursunov, Club Director",0]],
  pts=[["O'zgarishlarga munosabat", ["sad","morning","evening","school","work","disappointed","miss","sorry","time"]],
       ["Yangi murabbiy sifatlari", ["patient","experience","experienced","motivate","friendly","strict","fair","communicate"]],
       ["Xayrlashuv", ["party","gift","present","match","card","video","dinner","ceremony","photo"]]],
  friend="who also plays in the team", who="the club director", what="the club",
  q="Are professional athletes paid too much?",
  m11="""[g]Hey Dilshod,
[o]Did you hear that Mr Aliev is leaving? [f]I'm really sad — he's the best coach we've ever had! And morning training is impossible for me because of school. [s]Let's organise a farewell match for him. [q]Are you in?
[e]Cheers,
Islom""",
  m12="""[g]Dear Mr Tursunov,
[p]Thank you for your email about the changes in the club. [f]I was very sorry to hear that Mr Aliev is leaving, as he has helped all of us improve enormously. I am also worried about the new training time, since most members are at school or university on weekday mornings.
[a2]In my opinion, the new coach should be experienced and patient, and should be able to motivate young players rather than simply criticise them.
[a3]To say goodbye to Mr Aliev, we could organise a friendly match between current and former players, followed by a small ceremony where we present him with a signed team shirt.
[c]I hope the evening training times can be kept.
[e]Yours sincerely,
Islom Jo'rayev""",
  m2="""[st]Although top athletes earn enormous sums, I do not think they are paid too much, because their salaries reflect the money they generate.
[r1]The main reason is that professional sport is a huge business. Clubs earn millions from television rights, tickets and advertising, and the players are the people the fans pay to see. If the stars did not receive a large share of this income, it would simply go to club owners instead.
[r2]Furthermore, sporting careers are short and risky. Most professionals retire in their early thirties, and a single serious injury can end a career overnight. A footballer I know from our region had to stop playing at twenty-four after a knee injury and has struggled ever since.
[cn]Admittedly, it seems unfair that a footballer earns more in a week than a nurse or teacher earns in several years. Nevertheless, the solution is to pay essential workers better, not to limit what athletes can earn in a free market.
[cl]All things considered, athletes' salaries are a result of public demand rather than greed. Would you pay to watch your favourite team?"""),

 dict(id="museum", t="Muzeyga kirish pullik bo'ladi", from_="Museum Administration",
  ctx="You often visit the city history museum. You received a letter from the museum administration.",
  msg=[["Dear Visitor,",0],
       ["From next month, the museum, which has always been free, will charge an entrance fee of 30,000 so'm.",0],
       ["The money will be used to repair the building and create new exhibitions.",0],
       ["What do you think about the new fee?",1],
       ["Which groups of visitors should be allowed in for free?",1],
       ["What new exhibitions would you like to see?",1],
       ["Yours faithfully,\nMuseum Administration",0]],
  pts=[["Yangi to'lov haqida fikr", ["fee","pay","price","expensive","fair","understand","repair","money"]],
       ["Kimlar bepul kirishi kerak", ["student","children","pensioner","elderly","disabled","teacher","school","free"]],
       ["Qanday yangi ko'rgazmalar", ["exhibition","history","interactive","silk road","craft","photo","technology","costume","ancient"]]],
  friend="who sometimes visits the museum with you", who="the museum administration", what="the museum",
  q="Should governments spend more on art and culture or on sport?",
  m11="""[g]Hi Malika,
[o]Have you heard? The history museum won't be free anymore! [f]30,000 so'm isn't a fortune, but I'm a bit sad, because we used to pop in every weekend. [s]I hope students can still get in free. [q]Shall we go before the change?
[e]Love,
Sabina""",
  m12="""[g]Dear Sir or Madam,
[p]I am writing in response to your letter about the new entrance fee. [f]Although I have enjoyed free visits for many years, I fully understand that the building needs repairs, and I think a small fee is reasonable if the money improves the museum.
[a2]However, I strongly believe that school pupils, university students and pensioners should still be allowed in for free, as they are the visitors who benefit most and can least afford to pay.
[a3]As for new exhibitions, I would love to see an interactive display about the Silk Road and a gallery of traditional crafts, where visitors could watch artisans at work.
[c]I hope these suggestions will be helpful.
[e]Yours faithfully,
Sabina Qosimova""",
  m2="""[st]In my opinion, governments should give priority to art and culture, although sport certainly deserves public money as well.
[r1]The main reason is that culture defines a nation's identity. Museums, theatres and music schools preserve traditions that would otherwise be forgotten, and they show the rest of the world who we are. Without public funding, many of these institutions could not survive, because they rarely make a profit. Folk musicians and craftsmen also need support to pass their skills on to young people.
[r2]Moreover, professional sport already attracts plenty of private money. Football clubs earn from sponsors, advertising and television, whereas a small regional theatre or a craft school depends almost entirely on the state. In my town, the local music school closed last year, while a new private football pitch opened the same month.
[cn]It is true that sport improves public health, and investment in local sports facilities can keep young people active. However, this mainly concerns grassroots sport, not expensive stadiums and professional teams.
[cl]On balance, governments should protect culture first and support sport at the community level. How would you divide the budget?"""),

 dict(id="office", t="Ofis boshqa joyga ko'chadi", from_="Ms Yunusova, Office Manager",
  ctx="You work in an office in the city centre. You received an email from the office manager.",
  msg=[["Dear Team,",0],
       ["In September, our company will move to a new office on the edge of the city, about 15 kilometres from the centre.",0],
       ["The new building is larger and has a free car park.",0],
       ["How will the move affect your journey to work?",1],
       ["What could the company do to help employees who do not drive?",1],
       ["What facilities would you like to have in the new office?",1],
       ["Best regards,\nMs Yunusova, Office Manager",0]],
  pts=[["Ishga qatnashga ta'siri", ["journey","bus","metro","hour","longer","drive","walk","minutes","far"]],
       ["Mashinasizlarga yordam", ["shuttle","bus","transport","flexible","from home","taxi","pay","allowance","start later"]],
       ["Yangi ofisda qanday imkoniyatlar", ["kitchen","gym","quiet","meeting room","café","cafe","rest","shower","canteen"]]],
  friend="who works in the same office", who="the office manager", what="the company",
  q="Is it better to live close to work even if housing is more expensive?",
  m11="""[g]Hi Nargiza,
[o]Have you read about the office move? [f]Fifteen kilometres out of town — I'm not happy at all, because I don't drive! [s]I hope the company provides a shuttle bus from the metro. [q]How will you get there?
[e]Best,
Dildora""",
  m12="""[g]Dear Ms Yunusova,
[p]Thank you for your email about the move to the new office. [f]I can see that a larger building will give us more space; however, I am rather concerned about the journey, as I do not have a car.
[a1]At present, it takes me fifteen minutes to walk to work, but the new office would require two buses and over an hour each way.
[a2]To help employees who do not drive, the company could provide a shuttle bus from the nearest metro station or allow flexible working hours and one or two days of remote work per week.
[a3]In the new office, I would particularly appreciate a quiet room for focused work and a small kitchen where staff can prepare lunch.
[c]I look forward to hearing more about the plans.
[e]Kind regards,
Dildora Sultonova""",
  m2="""[st]I believe that living close to work is usually worth paying more for, because time and energy are more valuable than money.
[r1]The strongest argument is the time saved. Someone who spends ninety minutes travelling each day loses more than seven hours a week, which could be spent with family, exercising or learning new skills. My uncle moved to a smaller flat near his hospital and says he has never been less tired.
[r2]Furthermore, a long commute has hidden costs. Petrol, taxis and bus fares add up, and constant travel causes stress that affects both health and performance at work. When these costs are taken into account, the cheaper home on the edge of the city is often not really cheaper.
[cn]On the other hand, families with children may need more space than they can afford in the centre, and people who change jobs frequently cannot keep moving house. For them, a larger and cheaper home further away can be the more sensible option.
[cl]To sum up, for most single people and couples, living near work is a smart investment in quality of life. How long is your daily journey?"""),

 dict(id="market", t="Supermarket bonus kartasi yopiladi", from_="FreshMart Customer Team",
  ctx="You shop at a local supermarket. You received an email from the supermarket.",
  msg=[["Dear Customer,",0],
       ["We would like to inform you that our loyalty card programme will end on 31 December, and all unused points will expire.",0],
       ["Instead, we will offer lower prices on selected products every week.",0],
       ["What do you think about this decision?",1],
       ["How would you like to use your remaining points?",1],
       ["What else could we do to make shopping more convenient?",1],
       ["Kind regards,\nFreshMart Customer Team",0]],
  pts=[["Qaror haqida fikr", ["card","points","loyalty","disappointed","decision","lower prices","unfair","expire"]],
       ["Qolgan ballardan foydalanish", ["points","voucher","discount","spend","exchange","use","gift","products"]],
       ["Xarid qilishni qulay qilish", ["delivery","app","self-checkout","queue","open","parking","online","basket","hours"]]],
  friend="who also shops at FreshMart", who="the supermarket", what="the supermarket",
  q="Should plastic bags be banned completely?",
  m11="""[g]Hi Zuhra,
[o]Did you see FreshMart's email? [f]They're ending the loyalty card and our points will disappear — so annoying, I've collected loads! [s]They should let us swap the points for vouchers first. [q]How many points do you have?
[e]See you,
Mohira""",
  m12="""[g]Dear FreshMart Customer Team,
[p]Thank you for your email about the end of the loyalty card programme. [f]I understand that weekly offers may benefit more customers, but I was disappointed by the decision, as I have shopped at FreshMart for years and collected a large number of points.
[a2]Before the programme ends, I would like to exchange my remaining points for shopping vouchers that can be used in the new year, rather than losing them completely.
[a3]To make shopping more convenient, I would suggest introducing self-checkout machines, as the queues in the evening are often very long, and offering home delivery through a mobile app. A larger car park would also be very welcome.
[c]I hope you will consider my suggestions.
[e]Kind regards,
Mohira Rasulova""",
  m2="""[st]I strongly believe that single-use plastic bags should be banned completely, as the damage they cause far outweighs their convenience.
[r1]The main reason is pollution. A plastic bag is used for a few minutes but takes hundreds of years to break down, and millions of them end up in rivers, fields and oceans every year. Anyone who has walked along the edges of our city's canals has seen them caught in the trees and water.
[r2]Moreover, alternatives already exist. Cloth bags, paper bags and simple baskets are cheap and can be reused many times. When several countries introduced bans or high charges, people adjusted their habits very quickly, which shows that the change is realistic.
[cn]Some people argue that a total ban is unfair to small shops and customers who forget their bags. Admittedly, the transition may be inconvenient for a short time. Nevertheless, shops could offer paper bags at a small price, and most shoppers would soon get used to carrying their own.
[cl]In conclusion, a complete ban is a simple and effective step towards cleaner cities. Do you already carry a reusable bag?"""),
]
