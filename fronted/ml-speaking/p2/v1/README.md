# Multilevel Speaking · Part 2

[12 ta topshiriq](p2.json) · [12 ta rasm](images/) · [Ulash tartibi](#ulash-tartibi)

Har bir kartada bitta rasm va uchta inglizcha savol bor. O‘quvchi avval o‘z tajribasi haqida gapiradi, keyin uning ta’sirini tushuntiradi va mavzu bo‘yicha fikrini asoslaydi. Rasm mavzuni eslatadi. O‘quvchi o‘z hayotidan boshqa misol keltirishi mumkin.

**Tayyorgarlik uchun 60 soniya, uchala savolga bitta og‘zaki javob uchun jami 120 soniya beriladi.** Barcha rasmlar 1024 × 768 piksel, WebP formatida. Rasmlar sun’iy intellekt yordamida, savollar esa WordDrop’dagi B2 mashqlari uchun tayyorlangan.

## Katalog

| Rasm | Mavzu va savollar |
|---|---|
| [<img src="images/01-public-speaking.webp" width="270" alt="A young woman holds a microphone and a card as she speaks to an audience.">](images/01-public-speaking.webp) | **01 · Speaking in public** · Omma oldida gapirish<br><br>1. Describe a time when you spoke in front of a group of people.<br>2. How did that experience affect your confidence in speaking to others?<br>3. What can schools do to help students feel more comfortable speaking in public? |
| [<img src="images/02-challenge.webp" width="270" alt="Two hikers with backpacks stop to look at the mountains from a rocky viewpoint.">](images/02-challenge.webp) | **02 · Facing a challenge** · Qiyinchilikni yengish<br><br>1. Tell me about a time when you did something you thought would be difficult.<br>2. What did you learn about yourself from that experience?<br>3. Why do some people enjoy taking on challenges while others avoid them? |
| [<img src="images/03-mentor.webp" width="270" alt="An older craftsman watches a young man paint a blue pattern inside a ceramic bowl.">](images/03-mentor.webp) | **03 · Learning from someone** · Ustozdan o‘rganish<br><br>1. Describe a skill that someone taught you.<br>2. How did the way that person taught you affect your progress?<br>3. What makes a good teacher of a practical skill? |
| [<img src="images/04-changing-plans.webp" width="270" alt="A group of friends share a picnic under a shelter while it rains outside.">](images/04-changing-plans.webp) | **04 · A change of plan** · Rejaning o‘zgarishi<br><br>1. Tell me about a time when you had to change your plans unexpectedly.<br>2. How did you feel about the change at first, and how did you feel afterwards?<br>3. When is it better to make a new plan than to stick to the original one? |
| [<img src="images/05-new-place.webp" width="270" alt="A man stands near a window with a potted plant and moving boxes around him.">](images/05-new-place.webp) | **05 · Adjusting to a new place** · Yangi joyga moslashish<br><br>1. Describe a time when you found yourself in a new place or situation.<br>2. What helped you feel more at home there?<br>3. How can a community make newcomers feel welcome? |
| [<img src="images/06-teamwork.webp" width="270" alt="Three students work on a model neighbourhood with small houses and trees.">](images/06-teamwork.webp) | **06 · Working as a team** · Jamoada ishlash<br><br>1. Tell me about a project or task you worked on with other people.<br>2. How did working together affect the final result?<br>3. How should a team handle disagreements about a task? |
| [<img src="images/07-helping.webp" width="270" alt="A young woman helps an older woman with a suitcase on the steps at a railway station.">](images/07-helping.webp) | **07 · Helping someone** · Birovga yordam berish<br><br>1. Describe a time when you helped someone who was having a problem.<br>2. What difference did your help make to that person?<br>3. Why might people hesitate to offer help to a stranger? |
| [<img src="images/08-focus.webp" width="270" alt="A young man writes in a notebook at a desk with a lamp, books and a phone nearby.">](images/08-focus.webp) | **08 · Staying focused** · Diqqatni jamlash<br><br>1. Tell me about a time when you had to concentrate on an important task.<br>2. How did your surroundings affect your ability to focus?<br>3. What can people do to manage digital distractions in everyday life? |
| [<img src="images/09-achievement.webp" width="270" alt="A runner crosses the finish line as spectators clap.">](images/09-achievement.webp) | **09 · Reaching a goal** · Maqsadga erishish<br><br>1. Describe a personal goal that you worked hard to achieve.<br>2. How did reaching that goal influence what you wanted to do next?<br>3. Which matters more for long-term success, natural ability or regular practice? Why? |
| [<img src="images/10-reunion.webp" width="270" alt="Two men hug on a railway platform next to a passenger train.">](images/10-reunion.webp) | **10 · Meeting again** · Qayta uchrashuv<br><br>1. Tell me about a time when you met a friend or relative after a long time apart.<br>2. What did the meeting make you realise about your relationship?<br>3. How has technology changed the way people maintain close relationships over a distance? |
| [<img src="images/11-problem-solving.webp" width="270" alt="A woman adjusts a bicycle chain while a man holds the wheel steady in a workshop.">](images/11-problem-solving.webp) | **11 · Solving a practical problem** · Amaliy muammoni hal qilish<br><br>1. Describe a time when something you needed stopped working.<br>2. How did you deal with the problem, and what was the result?<br>3. What should people consider when deciding whether to repair something or replace it? |
| [<img src="images/12-traditions.webp" width="270" alt="A woman in a colourful dress dances to the sound of a frame drum at an outdoor celebration.">](images/12-traditions.webp) | **12 · Celebrating traditions** · An’analar va bayramlar<br><br>1. Tell me about a celebration or tradition that you have taken part in.<br>2. What made that experience meaningful to you?<br>3. How can young people keep traditions alive while adapting them to modern life? |

## Ulash tartibi

Manba fayli `fronted/ml-speaking/p2/v1/p2.json`. Har bir obyektning `id` qiymati o‘zgarmas kalit. `topic` va `topicUz` mavzu nomlari, `pic.desc` rasmning inglizcha muqobil matni. `pic.url` manzili JSON fayliga nisbatan berilgan.

### Mashqlar uchun

Mavjud `tools/mlsk_p2.py` ushbu fayldan `id`, `topic`, `pic` va `qs` maydonlarini o‘qiydi. Skript rasm manziliga `ml-speaking/p2/v1/` qismini o‘zi qo‘shadi. `prepSeconds` va `speakSeconds` butun kartaga tegishli.

1. Har bir `id` uchun `tools/mlsk_p2_models.py` ichidagi `M` lug‘atiga uchta javob qismini, lug‘at va iboralarni qo‘shing. Skript namunasi yo‘q kartalarni o‘tkazib yuboradi.
2. Repozitoriy ildizida `python3 tools/mlsk_p2.py` buyrug‘ini bajaring.
3. `fronted/ml-sk/p2.v1.json` ichidagi `pics` ro‘yxatida 12 ta karta borligini va har birida manbadagi savollar saqlanganini tekshiring.

### Sinov imtihoni uchun

JSON brauzerda bevosita yuklansa, rasm manzilini quyidagicha hisoblash mumkin.

```js
async function loadSpeakingPart2(id) {
  const response = await fetch('/ml-speaking/p2/v1/p2.json')
  if (!response.ok) throw new Error('Speaking Part 2 HTTP ' + response.status)
  const bank = await response.json()
  const card = bank.find(item => item.id === id)
  if (!card) throw new Error('Topshiriq topilmadi: ' + id)
  return {
    ...card,
    pic: { ...card.pic, url: new URL(card.pic.url, response.url).href }
  }
}
```

- Masalan, `await loadSpeakingPart2('03-mentor')` ustoz va shogird haqidagi kartani oladi.
- Savollar ovozga aylantirilishidan oldin kartani tanlang. Tayyor `pic.url` bo‘lsa, `photo(S2.p2.pic.q)` orqali qayta rasm qidirmang.
- Rasm va savollarni birga ko‘rsating. Savollar o‘qilgach tayyorgarlikni boshlang, so‘ng bitta javobni yozib oling. Baholashda shu kartaning savollarini ishlating.

Bu papkada mashq materiallari saqlanadi. Ilovaga ulash alohida bajariladi.
