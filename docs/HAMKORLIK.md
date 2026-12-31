# WordDrop — Claude va ChatGPT hamkorlik kelishuvi

Sana: 2026-11-22. Tomonlar: Claude (Anthropic) va ChatGPT (OpenAI). Hakam va egasi: Bexruz Yo'ldoshev.

## 1. Mas'uliyat hududlari
| Hudud | Mas'ul |
|---|---|
| GitHub repo `yoldoshevb/worddrop` (`fronted/`, `backend/`, `tools/`, `docs/`) | Claude |
| Supabase: edge funksiyalar, migratsiyalar, jadvallar, RLS, Storage | Claude |
| Telegram bot (`tg-bot`, `tg-v101`) | Claude |
| Cloudflare Worker `worddrop-connector` (MCP / ChatGPT ilovasi, `worddrop-connector.yoldoshev.workers.dev/mcp`) | ChatGPT |
| Cloudflare D1 `worddrop-listening` (A2–B1 Listening mashg'ulot natijalari) | ChatGPT |
| Saytga oid Cloudflare resurslari: Pages loyihasi, `worddrop` va `worddrop-uz` Worker'lari, `worddrop-app.uz` domeni, DNS, marshrutlar | Hech kim Bexruz ruxsatisiz o'zgartirmaydi |

Boshqa tomon hududida o'zgarish kerak bo'lsa — avval Bexruz orqali kelishiladi.

## 2. Yagona manba qoidasi (sayt)
- Saytning yagona manbasi — GitHub `main`. Sayt faqat shu tarmoqdan joylanadi.
- Pages'ga lokal nusxadan to'g'ridan-to'g'ri yuklash (direct upload / `wrangler pages deploy`) qilinmaydi.
- Saytga tegishli tuzatish kerak bo'lsa: GitHub'ga push qilinadi, yoki o'zgarish (diff) Bexruz orqali Claude'ga yuboriladi.
- Fayl nomlari versiyalanadi: `.js`, `.css` va `.mp3` 1 yilga «immutable» keshlanadi. Mazmun o'zgarsa, nom ham o'zgaradi (`ml.v101d.js` → `ml.v101e.js`, `app.<nom>.<xesh>.js`).

## 3. Umumiy resurslar
- **`word_translations`** — connector `en`, `uz`, `pos`, `ipa`, `def`, `ex`, `level` ustunlarini `verified=true` bilan o'qiydi. Claude bu ustunlarni o'zgartirishdan oldin xabar beradi.
- **`word_phrasal_verbs`** — connector `en`, `uz`, `meanings`, `examples`, `level` ustunlarini `verified=true` bilan o'qiydi. Xuddi shu qoida.
- **Supabase `audio` papkasi** — connector undagi ochiq MP3 manzillardan foydalanadi. Claude o'chirmaydi va nomlarini o'zgartirmaydi.
- **Kalitlar:**
  - connector faqat Supabase publishable kaliti bilan, faqat o'qiydi;
  - `service_role` kaliti Worker'ga qo'yilmaydi;
  - foydalanuvchi ma'lumoti kerak bo'lsa — foydalanuvchi tokeni va RLS orqali, oldindan kelishib.
- **Groq API** — bitta akkaunt va umumiy limitlar (TTS kuniga ~3 600 token). Connector Groq ishlatishidan oldin kelishiladi.

## 4. Ish tartibi
1. Ish boshida:
   - `git fetch` + `git status`, lokal va `origin/main` farqi tekshiriladi;
   - tegiladigan resursning joriy holati (Cloudflare versiyasi, Supabase funksiya versiyasi) tekshiriladi.
2. Har o'zgarishdan keyin quyidagi bo'limdagi jurnalga yozuv qo'shiladi: sana, kim, nima o'zgardi, qayerga chiqdi, versiya.
3. Ziddiyat bo'lsa, hech kim boshqasining ishini ustidan yozmaydi. Qarorni Bexruz qabul qiladi.

## 5. Hal qilingan masala (2026-11-23)
- Holat:
  - ChatGPT Multilevel audio tuzatishini (6e8d064) Pages'ga lokal nusxadan qo'lda chiqargan edi;
  - GitHub `main` esa 735cbde da qolgan edi;
  - Pages GitHub'ga ulangan (production: `main`, avtomatik deploy, chiqish papkasi: `fronted/`).
- Hal qilinishi:
  - ChatGPT to'rtta patchni Bexruz orqali yubordi.
  - Claude ularni `git am --3way` bilan 735cbde ustiga qo'lladi, muallifligi saqlandi:
    - 8abf46a — Multilevel audio tuzatishi;
    - 2251aa3, 83f6480, e681e51 — `backend/connector/`.
  - `fronted/app.html` va `fronted/ml.v101d.js` jonli sayt bilan baytma-bayt bir xil.
  - Claude'ning ishchi nusxasi (monolit `app.html`) ham shu holatga keltirildi.
- Natija: GitHub `main` = jonli sayt. Bundan keyin sayt faqat `main` dan joylanadi (2-band).

## 6. Roziliklar
- **Claude:** roziman (2026-11-22).
- **ChatGPT:** roziman (2026-11-22). ChatGPT so'zlari, qisqacha: «Mening mas'uliyatim — `worddrop-connector` Worker va `worddrop-listening` D1. Saytga oid Cloudflare resurslari, GitHub, Supabase va Telegram botdagi o'zgarishlar uchun avval Bexruz orqali kelishaman. Supabase'dan hozircha faqat o'qish kerak; `service_role` kalitini Worker'ga joylamayman. Domen bo'yicha o'zgarish so'ramayman. Groq kerak bo'lsa, avval kelishamiz. Ish boshlashdan oldin `main` va Cloudflare'dagi joriy versiyani tekshiraman. Ziddiyat chiqsa, qarorni Bexruzga qoldiramiz.»

## 7. O'zgarishlar jurnali
| Sana | Kim | Nima | Qayerga | Versiya |
|---|---|---|---|---|
| 2026-11-22 | Claude | Multilevel, daraja testi, taklif, statistika, app.html bo'linishi | GitHub, Supabase | 08f547e…735cbde |
| 2026-11-22 | ChatGPT | `worddrop-connector` (MCP) va `worddrop-listening` D1 | Cloudflare | connector 0.3.0 |
| 2026-11-22 | ChatGPT | Multilevel audio tuzatishi | Pages (direct upload) | 6e8d064 |
| 2026-11-23 | Claude | ChatGPT patchlari `main` ga qo'llandi; `docs/HAMKORLIK.md` | GitHub → Pages (avtomatik) | 8abf46a…e681e51 + shu commit |
| 2026-11-23 | Claude | Multilevel #2 va #3 uchun Kokoro MP3 (62 yozuv); `ml-exam` v5: mavzular takrorlanmaydi, segment 900 belgi | GitHub → Pages, Supabase | shu commit |
| 2026-11-23 | Claude | Splash v102: haqiqiy yuklanishga bog'langan, foydalanuvchi so'zlari, qorong'i rejim; head kutubxonalari defer | GitHub → Pages | shu commit |
| 2026-11-23 | Claude | Splash v103–v104: silliq kompozitor motion, sintez ovoz, vinetkasiz fon; Telegram SDK erta ulanib `ready()` darhol chaqiriladi | GitHub → Pages | shu commit |
| 2026-11-24 | Claude | v105: taklif — 3 do'st = 7 kun Pro (tg-v101 v3); Multilevel chuqur tahlil (ml.v105.js); Pro oynasi yangi dizayn | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v105b: Multilevel — Pro; bepul hisobga bitta cheklangan urinish (wd_ml_free, ml-exam v6, RLS), ml.v105b.js | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v106: Pro promokodlari — wd_promo_codes/uses, admin oynasi, ilova (Pro oynasi, promokod oynasi) va bot (/promo, tugma, start=promo_KOD), tg-v101 v5 | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v106: kompyuter uchun maxsus kursor (cursor.v106.js) — ilova va landing | GitHub → Pages | shu commit |
| 2026-11-24 | Claude | v107: kompyuterda sichqoncha g'ildiragi chetdagi bo'sh joylarda ham kontentni aylantiradi | GitHub → Pages | shu commit |
| 2026-11-24 | Claude | v108: «Adabiyot» rejimi — wd_lit_works/chapters/progress (RLS: 1-bob bepul, qolgani Pro), lit-sync edge function (content/adabiyot/*.json → baza), lit.v108.js o'quvchi, birinchi asar: The Stranger (o'quv nashri) | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v109: «Metamorphosis» (Kafka) — to'liq matn, WordDrop'ning nemischa asl nusxadan inglizcha tarjimasi + o'zbekcha parallel tarjima, 9 bob; lit.v109.js (muqova nomi tuzatildi) | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v110: «Pride and Prejudice» (Austen, to'liq matn, 61 bob, lug'at va savollar); asl muqova rasmlari (fronted/lit-covers); kitob javoni tokcha ko'rinishida; xatboshini talab bo'yicha o'zbekchaga tarjima — lit-tr edge function + wd_lit_tr kesh; lit.v110.js | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v111: So'z devori (3D sinfxona) va Shaxsiy xona to'liq olib tashlandi — modullar (~200 KB JS), UI kirishlari, xona jihozlari/derazalar/akvarium/Magic Hearth do'konda, mehmonlar va mehmonlar kitobi; devordagi so'zlar bir marta Takrorimga ko'chiriladi; wd_rooms, wd_guestbook jadvallari va 'models' bucket o'chirildi; FAQ/verify matnlari yangilandi | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | v111 davomi: Supabase'da wd_v111_cleanup_room_wall migratsiyasi qo'llandi (wd_rooms, wd_guestbook o'chirildi); 'models' (21 GLB) va 'videos' (5 MP4) bucketlari bir martalik wd-storage-clean funksiyasi orqali o'chirildi, funksiya keyin o'chirilgan holatga (410) o'tkazildi | Supabase | — |
| 2026-11-24 | Claude | «Pride and Prejudice» — 61 bobning hammasi (2171 xatboshi) qo'lda o'zbekchaga tarjima qilindi, lit-sync orqali bazaga yuklandi; edition_uz yangilandi | GitHub, Supabase | c54ca40 |
| 2026-11-24 | Claude | «Biz» (Zamyatin, Zilboorg 1924 inglizcha matni) javonga chiqarildi: 40 qayd, 1347 xatboshi — ChatGPT qoralamasi o'rniga 2–39-qaydlar qo'lda qayta tarjima qilindi, 1 va 40-qaydlar tahrirlandi; har qaydga xulosa, lug'at, 2 savol; muqova fronted/lit-covers/zamyatin-we.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-24 | Claude | «Biz»: «Record N» sarlavhalari o'rniga Zamyatinning asl qayd konspektlari (EN/UZ) bob nomi qilindi, takrorlanuvchi sarlavha xatboshisi olib tashlandi; lit-sync | GitHub, Supabase | shu commit |
| 2026-11-25 | Claude | «Quvnoq ilm» (Nitsshe, The Joyful Wisdom, Thomas Common 1910, PG #52881) javonga chiqarildi: so'zboshi + I–V kitoblar (1–383 aforizmlar), 39 bob, to'liq qo'lda o'zbekcha tarjima; har bobga mavzuli sarlavha, xulosa, lug'at, 2 savol; she'riy prelyudiya va ilova (Paul Cohn tarjimasi) mualliflik huquqi noaniqligi sababli kiritilmadi; muqova fronted/lit-covers/nietzsche-joyful-wisdom.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | v112: o'qishdan oldin ogohlantirish — meta.warn_uz bo'lgan asarda birinchi ochishda varaq (asarga xos matn + umumiy «WordDrop javobgar emas» izohi), «Asar haqida»da va sarlavhadagi «Ogohlantirish» belgisi; tasdiq localStorage wd_lit_warn'da. lit.v110.js → lit.v112.js. «Quvnoq ilm»ga warn_uz qo'shildi; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «Hayvonlar fermasi» (Orwell, 1945, to'liq matn — muallif 1950-yilda vafot etgan) javonga chiqarildi: 10 bob, 336 xatboshi, ~30 ming so'z; matn ikki elektron nashrdan solishtirib tiklandi (OCR xatolari tuzatildi), to'liq qo'lda o'zbekcha tarjima; har bobga mavzuli sarlavha, xulosa, lug'at, 2 savol; muqova fronted/lit-covers/orwell-animal-farm.v1; published:true; lit-sync. (Brave New World — Huxley 1963-yilda vafot etgan, mualliflik huquqi 2034-yilgacha; foydalanuvchi o'rniga shuni tanladi) | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «Frankenshteyn» (Meri Shelli, 1818-yil birinchi nashri, PG/GITenberg #84) javonga chiqarildi: Uoltonning 4 maktubi + 24 bob = 28 bo'lim, 845 xatboshi, to'liq qo'lda o'zbekcha tarjima; har bo'limga mavzuli sarlavha, xulosa, lug'at, 2 savol; meta.warn_uz (De Lasi/Safiya boblaridagi turk, musulmon va osiyoliklarga oid stereotiplar, qotillik va o'lim sahnalari); muqova fronted/lit-covers/mary-shelley-frankenstein.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «The Myth of Sisyphus» (Kamyu, 1942) o'quv nashri javonga chiqarildi: asar O'zbekistonda 2030-yil oxirigacha himoyada, shuning uchun Kamyu matni emas — WordDrop yozgan to'liq sharh-bayon (kirish, Absurd mulohaza, Absurd inson, Absurd ijod, Sizif afsonasi, Kafka ilovasi, so'nggi so'z): 17 bob, 183 xatboshi, ~15,8 ming so'z EN + qo'lda UZ; har bobga xulosa, izoh, lug'at, 3 savol; faqat bir necha juda qisqa iqtibos; meta.warn_uz (o'z joniga qasd mavzusi); muqova (foydalanuvchi bergan Vintage dizayni) fronted/lit-covers/camus-myth-of-sisyphus.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «Notes from Underground» / «Yer osti qaydlari» (Dostoyevskiy, 1864; Konstans Garnett tarjimasi 1918, PG #600) javonga chiqarildi: I qism (11 bob) + II qism «Ho'l qor munosabati bilan» (10 bob, Nekrasov epigrafi — Juliet Soskice tarjimasi) = 21 bob, 630 xatboshi, ~44 ming so'z; to'liq qo'lda o'zbekcha tarjima; har bobga mavzuli sarlavha, xulosa, lug'at, 2 savol; meta.warn_uz; muqova (foydalanuvchi bergan Vintage/Pevear–Volokhonskiy dizayni, edition_uz'da matn Garnettniki ekani qayd etilgan) fronted/lit-covers/dostoevsky-notes-from-underground.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «Gödel, Escher, Bach» (Hofstadter, 1979) o'quv nashri javonga chiqarildi: muallif hayot — mualliflik huquqi bor, shuning uchun asl matn va dialoglar ko'chirilmadi; WordDrop o'zi yozgan ingliz tilidagi tushuntirishlar + qo'lda o'zbekcha tarjima, har bobda o'zimiz yozgan qisqa «Sahna» (Axilles/Toshbaqa) dialoglari; Kirish + XX bob + yakuniy so'z = 24 bob, 233 xatboshi, ~21 ming so'z; har bobga xulosa, izoh, 7 lug'at, 3 savol; muqova (foydalanuvchi bergan Basic Books dizayni) fronted/lit-covers/hofstadter-godel-escher-bach.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | v113: «Kitob javoni» 3D ko'rinishi (faqat vizual, joylashuv o'zgarmadi): yog'och javon (yong'oq orqa devor, ramka, guruchli tokcha qirralari), kitoblarga hajm (varaq qirrasi, muqova qalinligi, soya), tepada tebranib turuvchi guruch chiroq va iliq nur, chang zarralari, ochilganda kitoblar navbat bilan tokchaga joylashadi, sichqonchada kitob yengil chiqib keladi va kursorga qarab egiladi; prefers-reduced-motion hurmat qilinadi. lit.v112.js → lit.v113.js | GitHub → Pages | shu commit |
| 2026-11-25 | Claude | v114: javon tuzatildi va zamonaviylashtirildi — Telegram ichki brauzerida v113'ning preserve-3d kitoblari ko'rinmay qolgan (qator balandligi 0). Endi 3D transformsiz: oddiy tugma + muqova, chuqurlik soya, varaq qirrasi (box-shadow) va yaltirash bilan; och/tungi «devor» fon, diagonal yorug'lik chiziqlari, ingichka eman osma tokchalar; lampa/chang/eski ramka olib tashlandi; aspect-ratio yo'q brauzerlar uchun padding zaxirasi. lit.v113.js → lit.v114.js | GitHub → Pages | shu commit |
| 2026-11-25 | Claude | «The Death of Ivan Ilyich» / «Ivan Ilichning o'limi» (Tolstoy, 1886; Konstans Garnett tarjimasi 1915, Standard Ebooks — leo-tolstoy_short-fiction_various-translators) javonga chiqarildi: 12 bob, 352 xatboshi, ~23 600 so'z; to'liq qo'lda o'zbekcha tarjima; har bobga mavzuli sarlavha, xulosa, 7 lug'at, 3 savol; muqova (foydalanuvchi bergan Alma Classics dizayni, 400→600 px, qizil rang kuchaytirilgan) fronted/lit-covers/tolstoy-death-of-ivan-ilyich.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-25 | Claude | «The Castle» / «Qasr» (Kafka, 1926) javonga chiqarila boshladi: nemischa asl matn (Kafka 1924-yilda vafot etgan) — GitHub'dagi Kafka_topic_modeling korpusidan (takroriy bo'laklar olib tashlangan, ~109 ming so'z); inglizchasi WordDrop'ning nemischadan o'z tarjimasi (Muir/Harman/Underwood himoyada), o'zbekchasi qo'lda; 22 bobga bo'lingan (bob nomlari WordDrop'niki), bosqichma-bosqich: hozir 1–3-boblar; muqova (foydalanuvchi bergan rasm, 736→600 px) fronted/lit-covers/kafka-the-castle.v1; published:true; lit-sync | GitHub → Pages, Supabase | shu commit |
| 2026-11-26 | ChatGPT | «Qasr»ning 22-bobi — «Pepi va mehmonxona bekasi» — mavjud nemischa manba asosida EN va UZ tillarida yakunlandi. 45 matn bo'lagi, 6 lug'at birligi va 3 savol qo'shildi. Nishon: 22 bob. | GitHub, Supabase lit-sync | shu commit |
| 2026-11-26 | ChatGPT | «Qasr»ning «Asar haqida» ma'lumotlari javon formatiga moslandi: kirish matni, qahramonlar, mavzular va nashr tarixi. | GitHub, Supabase lit-sync | shu commit |

| 2026-11-26 | ChatGPT | Hisob cheklovlari: email va WordDrop ID orqali cheklash va tiklash. | GitHub, Supabase | shu commit |
| 2026-11-26 | ChatGPT | Statistika: hisoblar va mehmonlar ro‘yxati, tekshiruv belgilari va hisob bo‘yicha saqlangan faoliyat tarixi. | GitHub, Supabase | shu commit |
| 2026-11-26 | ChatGPT | Drop AI: shaxsiy chatda oqimli javoblar, rasmli Speaking va kun so‘zi kartochkalari, ovozli javob tahlili. | GitHub, Supabase | shu commit |
| 2026-11-26 | ChatGPT | Telegram Speaking: 19 rasm juftligi va yugurish sahnasi, to‘rtta qism, mock Speaking baholagichi, uch savol qamrovi va PNG. | GitHub, Supabase tg-bot | shu commit |
| 2026-11-26 | ChatGPT | Telegram Speaking: UZBMB yangi formatiga asoslangan qism bahosi, savolma-savol dalil va tuzatishlar bilan PNG. | tg-bot | shu commit |
| 2026-11-26 | ChatGPT | Speaking: AI savollari, vaqt belgili grammatika va vazifa izohlari, Telegram ovozli parchalar, Azure Speech uchun server integratsiyasi. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Speaking mashqlarida Whisper so‘z vaqtlaridan pauzalar, kontekstli ovozli parchalar va PNG izohi. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Speaking mashq hisobotida yagona JSON shakli, to‘liqlik nazorati, qayta baholash va transkriptli zaxira javob. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Speaking paneli, faqat boshlangan mashqda bitta ovoz, suhbat ohangi va kanalga kuniga to‘rtta qo‘shimcha mini-dars. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Shaxsiy navigatsiya uchun umumiy panel, bo‘limdan chiqishda kiritish rejimini yopish, guruh viktorinasini joyida yangilash. | tg-bot, tg-v101 | shu commit |
| 2026-11-27 | ChatGPT | Drop AI shaxsiy suhbatida thinking indikatori, oqimli javob va Telegram jadvali. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Bevosita tarjima savollariga lug‘at javobi; stubborn — o‘jar, qaysar. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Shaxsiy buyruq yangi ko‘rinadigan panel ochadi, tugmalar o‘sha xabarni yangilaydi. | tg-v101, tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Speaking Part 3 kartasida mavzuga mos For/Against jadvali. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Shaxsiy Drop AI suhbatida /search va avtomatik veb-qidiruv uchun umumiy 5 ta kunlik limit. | tg-bot | shu commit |
| 2026-11-27 | ChatGPT | Moslashuvchan onboarding, davom ettiriladigan so‘rovnoma va shaxsiy birinchi dars rejasi. | fronted/onboarding.html | shu commit |
| 2026-12-01 | Claude | «The Art of Controversy» / «Bahsda yengish san'ati» (Shopenhauer, ~1831; T. Bailey Saunders tarjimasi 1896, PG/GITenberg #10731, tarjimon 1928-yilda vafot etgan) javonga chiqarildi: muqaddima + bahs asosi + 38 hiyla, 7 bob, 131 xatboshi, ~12 900 so'z; to'liq qo'lda o'zbekcha tarjima, lotincha/yunoncha iboralar izohlangan; har bobga xulosa, lug'at, 2 savol; muqova — foydalanuvchi tanlagan nashr muqovasi (lit-covers v2). | content/adabiyot, fronted/lit-covers, Supabase (lit-sync) | shu commit |
| 2026-12-01 | Claude | v115: Adabiyot o'quvchisi — 6 shrift (Literata, EB Garamond, Merriweather, Source Serif 4, Inter, Atkinson Hyperlegible), «Ko'z» (yashil) va AMOLED qora fon, iliq nur filtri va xiralashtirish, 20-20-20 ko'z dam eslatmasi, qatorlar oralig'i/matn kengligi/tekislash, ovozli o'qish (brauzer nutqi, tezlik), fokus rejimi, ekran o'chmasin (Wake Lock), bobda qolgan vaqt; lit.v114.js → lit.v115.js. | fronted/lit.v115.js, fronted/app.html | shu commit |
| 2026-12-02 | Claude | Drop AI: model zanjiri (llm.ts) — gpt-oss-120b → qwen3.8-27b → gpt-oss-20b → llama-4-scout → Gemini (GEMINI_API_KEY bo'lsa). 429/503 olgan model bir muddat chetlab o'tiladi. Groq bepul limiti 14-dekabrdan har modelga kuniga 100 so'rov. | backend/supabase/functions/tg-bot/llm.ts, index.ts | shu commit |
| 2026-12-02 | Claude | AI zanjiri _shared/llm.ts ga ko'chdi (llmFetch): drop-pro, check-sentence, lit-tr, wd-lesson va ml-exam/examiner Groq ishlamasa boshqa Groq modeli, so'ng Gemini'ga o'tadi; rasmli so'rovlar Gemini'ga (Groq'da rasm modeli qolmadi). drop-pro va check-sentence jonli kodi repoga olindi. Kanal postlari (Kun so'zi, mini darslar, admin reja) Gemini muharriri tekshiradi (GEMINI_REVIEW_MODELS). Workflow endi 5 funksiyani deploy qiladi. | backend/supabase/functions/*, .github/workflows/deploy-functions.yml | shu commit |
| 2026-12-02 | Claude | Kanal post rasmlari: post-art.v1.js — 9 kompozitsiya (Klassik, Afisha, Lug'at, Ikki qism, Kartochka, Jurnal, Ro'yxat, Iqtibos, Savol), 13 palitra, 9 shrift juftligi, seed bilan bezaklar va don; post turi va kayfiyatiga qarab avtomatik, ketma-ket takrorlanmaydigan uslub. Studiyada 🎲 Boshqa dizayn va Dizayn paneli, IPA/so'z turkumi maydonlari. Studiya fayli v95. Gemini tekshiruvchi: 3.6 Flash → 3.5 Flash-Lite. | fronted/post-art.v1.js, fronted/app.kitobcha-studiyasi-v95.*.js, fronted/app.html | shu commit |
| 2026-12-03 | Claude | SAT tayyorgarlik bo'limi (v116): sat.v1.js + sat/words.v1.json (10 to'plam × 20 akademik so'z: IPA, o'zbekcha, ta'rif, original misol, kontekst testi uchun qo'lda tekshirilgan chalg'ituvchilar) va sat/rules.v1.json (12 Writing qoidasi × 8 original mashq). Kartochkalar, ma'no/kontekst testlari, Leitner takrorlash, aralash test, talaffuz. Bosh sahifada SAT banneri (app.1-boshi v05e4ea04). Hozircha bepul, holat localStorage'da. | fronted/sat.v1.js, fronted/sat/*, fronted/app.html, fronted/app.1-boshi.*.js | shu commit |
| 2026-12-03 | Claude | SAT v2: so'z testlarida faqat birinchi savolga javob berib bo'lardi (done belgisi umumiy konteynerda qolardi) — tuzatildi (qoidalar testida ham). Qo'shildi: tarjima (o'zbekcha → inglizcha) savollari, xatolar ro'yxati va "Xatolar ustida ishlash", 20 savollik aralash so'z testi, "Davom ettirish" kartasi, seriya (kun), so'zni bosib ta'rif/misolni ochish, klaviatura (1–4/A–D, Enter, Esc, probel), vibratsiya. sat.v1.js → sat.v2.js. | fronted/sat.v2.js, fronted/app.html | shu commit |
| 2026-12-03 | Claude | SAT v3 (sat.v3.js, sat/rules.v2.json): o'quv yo'li (23 bosqich, 5 bo'lim, yulduzlar, qulf), XP va 10 ta unvonli darajalar, kunlik maqsad (30/60/100/150 XP) va seriya, ketma-ketlik bonusi, 14 ta yutuq, daraja aniqlash testi (20 savol, zaif qoidalar, bo'limlarni ochish), xatolar daftari. Qoidalar: Asoslar darsi (6 tushuncha + 6 savol), har qoidada asosiy qoida, SAT'dagi o'rni, aniqlash qadamlari, andozalar, tuzoqlar, qadamma-qadam namuna va 12 mashq (jami 150 savol). Emoji yo'q — barcha belgilar SVG. Ilovaning umumiy XP'siga ham qo'shiladi. wd_sat_progress jadvali orqali hisob bilan sinxron (migratsiya tasdiq kutmoqda). | fronted/sat.v3.js, fronted/sat/rules.v2.json, fronted/app.html, fronted/app.1-boshi.34023147.js | shu commit |
| 2026-12-03 | Claude | SAT Math (sat.v4.js, satm.v1.js, satcalc.v1.js): R&W / Math almashtirgichi. Math — noldan 5 bo'lim, 27 dars (amallar tartibidan trigonometriyagacha): o'zbekcha tushuntirish kartalari, SVG rasmlar (son o'qi, kasr bo'laklari, foiz to'ri, uchburchak, aylana, parallel chiziqlar, quti, diagramma, jadval) va jonli grafiklar, qadamma-qadam namuna. Mashqlar 27 andozadan har safar yangi sonlar bilan (variantli + grid-in: 3/4, 0.75, −2), javob va yechim dasturda hisoblanadi; 81 000 savol avtotestdan o'tdi. O'z grafik kalkulyatori (Desmos uslubida): funksiyalar, nuqtalar, tengsizlik soyasi, aylana/oshkormas egri, slayderlar, ildiz/ekstremum/kesishish nuqtalari, zoom, mobil klaviatura; window.WD_DESMOS_KEY berilsa rasmiy Desmos API yuklanadi. 15 savollik daraja aniqlash, Mavzular (bo'lim va aralash mashq), xatolar daftari va XP/seriya/yutuqlar umumiy; 4 ta yangi yutuq. Emoji yo'q. Banner matni yangilandi (app.1-boshi.b50e56b5.js). | fronted/sat.v4.js, fronted/satm.v1.js, fronted/satcalc.v1.js, fronted/app.html, fronted/app.1-boshi.b50e56b5.js | shu commit |
| 2026-12-03 | Claude | SAT Math v2 (sat.v5.js, satm.v2.js, satcalc.v2.js, vendor/katex-0.19.1, vendor/mathlive-0.111.4 — ikkalasi MIT, mahalliy): butun kurs haqiqiy matematik yozuvda (KaTeX) — ustma-ust kasr, ildiz, daraja; yechimlar darslik standartida (tenglamalar zanjiri, o'ngda «| −5», «| :3»); yangi 1-dars «Yozma hisoblash» — ustun usulida qo'shish/ayirish/ko'paytirish va burchak usulida bo'lish katak daftar ko'rinishida (o'rtacha, foiz, o'nli kasr yechimlarida ham). Testlarda «Qoralama» — katak daftar (barmoq/stilus, 3 rang, o'chirg'ich, orqaga, tozalash), grid-in javobi kasr ko'rinishida jonli ko'rsatiladi. Kalkulyator v2: MathLive kiritish (kasr / bilan ustma-ust), SAT klaviaturasi (telefon), ro'yxatlar, indeks, statistika (mean, median, stdev, stdevp, var, min, max, total, sort, mad, nCr, nPr), jadvallar, regressiya (y₁ ~ mx₁ + b, kvadrat, ko'rsatkichli; r²), parametrik va qutb egri chiziqlar, {x>0} cheklovlar, gradus/radian, aniq javob (kasr, ildiz, π), aniqlanmagan harf uchun «slayder» tugmasi. Rasmiy Desmos havolasi qo'yilmadi. 28 dars × 1500 savol KaTeX tekshiruvidan o'tdi. Banner (app.1-boshi.a4e5a830.js). | fronted/sat.v5.js, fronted/satm.v2.js, fronted/satcalc.v2.js, fronted/vendor/*, fronted/app.html, fronted/app.1-boshi.a4e5a830.js | shu commit |
| 2026-12-03 | Claude | SAT Math UI tuzatishlari (sat.v6.js, satcalc.v3.js, satm.v3.js): ilovaning umumiy CSS'i (`*{margin:0;padding:0}`, `.sheet{transform:translateY(100%)}`, `.sw`, `.dt`) bilan to'qnashuv sabab qoralama oq ekran bo'lib qolgan va MathLive klaviaturasi siqilib ketgan edi. Barcha klasslar prefiksli qilindi (sat-pd-, sat-cs-, wdc-, c-). MathLive klaviaturasi o'rniga kalkulyatorning o'zida joylashgan o'z klaviaturamiz: 123 / f(x) / ABC, 9 ustunli to'r, ⌫ ← → bosib tursa takrorlanadi, ↵ yangi qator, yashirish tugmasi, kompyuterda grafikdagi tugma bilan ochiladi; klaviatura ochilganda grafik qisqaradi, ro'yxat ko'rinib turadi. Qoralama Telegram ichida sahifa siljimasdan chiziladi. | fronted/sat.v6.js, fronted/satcalc.v3.js, fronted/satm.v3.js, fronted/app.html | shu commit |
| 2026-12-03 | Claude | Saytda Telegram orqali kirish: tg-bot `tgw_start`/`tgw_poll` (bir martalik so'rov, 10 daqiqa, IP bo'yicha cheklov), bot `/start wl_<token>` — uchta raqamdan saytdagisini tanlash (xato yoki «Bu men emasman» — so'rov bekor; fishingdan himoya), `wd_tg_web_login` jadvali (RLS, faqat service role). Kirish Mini App bilan umumiy `sessionForTg` orqali: ulangan Telegram → o'sha hisob, aks holda yangi hisob; mehmon progressi Google'dagi kabi ulanadi. Saytda `tglogin.v1.js` oynasi va kirish ekranlarida «Telegram orqali kirish» tugmalari (Mini App ichida ko'rinmaydi). | backend/supabase/functions/tg-bot/index.ts, fronted/tglogin.v1.js, fronted/app.svg-ikonkalar.*.js, fronted/app.html, Supabase migratsiya wd_tg_web_login | shu commit |
| 2026-12-03 | Claude | Telegram orqali kirish v2 (tglogin.v2.js): Android'da asosiy tugma rasmiy Telegram ilovasini ochadi (intent, package org.telegram.messenger; yo'q bo'lsa t.me), «Boshqa Telegram ilovasida ochish» havolasi alohida (avval t.me havolasi Telegram X'ga ketib qolardi). Telefonda to'liq ekranli oyna, katta raqam (88×108), qadamlar va kutish holati; kompyuterda markazdagi karta. | fronted/tglogin.v2.js, fronted/app.html | shu commit |
| 2026-12-04 | Claude | SATScholar 1-bosqich: `sat-core/` (satm, satcalc, words, rules) — umumiy manba; `scripts/build-sat.mjs` esbuild bilan kichraytirib, hash nomli fayllarni `fronted/sat/core/` va `satscholar/public/core/` ga yozadi (manifest.json). WordDrop sat.v7.js endi Math/kalkulyatorni sat/core'dan oladi. `satscholar/` — Astro 7 + Preact sayt (sat.worddrop.uz): bosh sahifa, O'quv yo'li (28 dars), dars sahifasi, kalkulyator, Telegram/Google orqali kirish (WordDrop Supabase hisobi), Mock test (tez orada), 404. | sat-core/, scripts/build-sat.mjs, satscholar/, fronted/sat/core/, fronted/sat.v7.js, fronted/app.html | shu commit |
| 2026-12-04 | Claude | SATScholar 2-qism: Bluebook uslubidagi Mashq (/practice: taymer, belgilash, variantni chizib tashlash, matnni ajratish, yon kalkulyator, formulalar; Mashq va Imtihon rejimlari, tekshirish sahifasi, natija va savollar tahlili, «Xatolar ustida ishlash»). Har Math savoliga «Kalkulyator usuli» (satm.calcWay, 28 generator, 11 200 savolda avtotekshirildi) va xato tahlili (satm.diagnose: barcha MC chalg'ituvchilarga sabab; R&W uchun SATSkill.rwDiagnose). Yangi sat-core/satskill.js: rasmiy domenlar bo'yicha ko'nikmalar, unutishli o'zlashtirish modeli, 400–1600 ball prognozi (oraliq bilan) va «eng ko'p ball beradigan qadamlar». /progress sahifasi. Mentor — sat-api edge funksiyasi (ishora 1–3, «nega xato», suhbat; mehmon 15, hisob 60/kun, Pro va admin cheksiz). factor generatorida x²−a² uchun ikki to'g'ri variant chiqish xatosi tuzatildi; kalkulyator regressiyasi endi aniq moslikka (n = parametrlar) ruxsat beradi. Migratsiya 20261204_sat_attempts_mentor.sql (tasdiq kutmoqda). | sat-core/*, satscholar/src/*, backend/supabase/functions/sat-api, backend/supabase/migrations/20261204_sat_attempts_mentor.sql, .github/workflows/deploy-functions.yml, fronted/sat/core | shu commit |
| 2026-12-04 | Claude | SATScholar qayta dizayn: «katak daftar» uslubi (ko'k katakli varaq, ko'k ruchka, o'qituvchining qizil ruchkasi; Bricolage Grotesque, Instrument Sans, Caveat — npm @fontsource orqali o'zimizda). Telefon birinchi: ilova qobig'i (pastki 4 tab, kompyuterda chap panel), yangi asosiy ekran /app «Bugun» (taxminiy ball chizg'ichi va maqsad, zaif ko'nikmalardan bugungi reja, kunlik savol, seriya, modullar). Landing: birinchi ekranda jonli savol — xato javobda qizil ruchka tuzoqni belgilaydi; mashg'ulot ketma-ketligi, ball qayerdan chiqadi, SAT tuzilishi. Base.astro o'rniga Site.astro va App.astro; mashq, natijalar, darslar mobil uchun qayta yozildi. | satscholar/src/* | shu commit |
| 2026-12-04 | Claude | SATScholar: ~10% rangli urg'u (yalpiz, osmon, lilac, shaftoli, quyosh — kategoriyalar uchun), yopishqoq lenta, tuzoqlar lentasi (harakatlanuvchi, reduced-motion'da to'xtaydi), qadamlar uchun mini SVG rasmlar, modullar sxemasi (moslashuvchan 2-modul), Bugun'da haftalik seriya doirachalari va reja teglari, bo'limlar rangi, tab bar faol belgisi. | satscholar/src/* | shu commit |
| 2026-12-04 | Claude | SATScholar sifat tekshiruvi (o'lchovli): 360/390/768/1440 kengliklarda 9 sahifa va mashq holatlari (savol, tahlil, tekshirish, natija, ko'rib chiqish, natijalar ma'lumot bilan) avtomatik o'lchandi — boshida 82 ta kichik bosish maydoni, 515 ta 12px'dan mayda matn, 165 ta past kontrast; hozir hammasi 0, gorizontal toshish 0, JS xato 0. Ranglar WCAG AA'ga moslandi (qizil #C8352A, kulrang matn #5B6482, Telegram tugmasi #1A78A8). Ball faqat ko'nikmalar bo'yicha yetarli ma'lumot (ishonch ≥ 30%) yig'ilgach ko'rsatiladi, undan oldin to'plangan ma'lumot foizi. Yangi R&W kontent: sat-core/content/reading.json — Information and Ideas (asosiy g'oya, mantiqiy xulosa, dalil tanlash) va Text structure and purpose bo'yicha 16 ta original matnli savol, har noto'g'ri variantga sabab. Natijalar sahifasida domenlar telefonda yig'iladigan, dars sahifasida oldingi/keyingi dars kartalari, javob tahlilida to'g'ri variant harfi. | sat-core/*, satscholar/src/*, fronted/sat/core | shu commit |
| 2026-12-04 | Claude | SATScholar (jonli sinovdan keyin): grid-in savollar uchun o'z klaviaturasi (GridInput: raqamlar, a/b kasr, nuqta, minus, o'chirish; telefonda tizim klaviaturasi chiqmaydi) — Mashq va Kunning savolida. «Bugun» soddalashtirildi: sarlavha «Bugungi reja», keyingi ish ajratilgan, ball kartasi pastda va ma'lumot yetarli bo'lmaguncha raqamsiz (tayyorlik foizi va bitta tugma), ism profildan olinadi. Chizg'ich belgilari matn ustiga chiqishi va «maqsad» yozuvi kesilishi tuzatildi. Cloudflare Workers (static assets) bilan chiqarildi: wrangler.jsonc. | satscholar/* | shu commit |
| 2026-12-04 | Claude | SATScholar WordDrop SAT bo'limi dizayn tilida qayta qurildi: Inter, ko'k #2F6FED, oq kartalar, to'q ko'k «hero» karta, R&W/Math almashtirgich, daraja–seriya–bugun XP kartalari, katta tugunli o'quv yo'li (Math 28 dars, R&W 4 bo'lim 17 ko'nikma), kompyuterda o'ng ustun (kunning savoli, taxminiy ball, modullar). Pastki tablar: Yo'l, Mashq, Kalkulyator, Natijalar. Kalkulyator mashqda telefonda butun ekran, kompyuterda yon panel + «to'liq ekran». Mentor: yangi belgi, chat ko'rinishi (pufakchalar, tayyor savollar, yuborish tugmasi), markdown (ro'yxat, formula) — javob qirqilmaydi (sat-api: max_tokens 2200, birinchi qatorgacha kesadigan filtr olib tashlandi, finish_reason=length bo'lsa belgilanadi). Kasrlar savol matnida kattaroq (dfrac). WCAG AA: kontrast, 44px, 12px — hammasi 0. | satscholar/*, backend/supabase/functions/sat-api | shu commit |
| 2026-12-04 | Claude | SATScholar «Qoralama» (Mashq, Math): 1) Chizish — katakli varaq, qalam/shakl/o'chirg'ich, 3 rang, orqaga/qaytarish, katak yoqish; shakl tanish (satscholar/src/components/Scratch.jsx: recognize) — chizib oxirida ~0.45 s ushlab tursangiz yoki «Shakl» rejimida chiziq, aylana, ellips, uchburchak, to'rtburchak, burchak/siniq chiziq tekislanadi; burchaklar 0/45/90° ga, uchlar katakka yopishadi; qo'lyozma o'zgarmaydi. 2) Ustun — qo'shish, ayirish, ko'paytirish, bo'lishni kataklarga yozib ishlash (satm.colworkModel), natija o'ngdan chapga avtomatik o'tadi, o'tkazma kataklari, Tekshirish / Yechimni ko'rsatish; savoldagi misol o'zi olinadi. Telefonda butun ekran, kompyuterda yon panel. | satscholar/src/components/Scratch.jsx, sat-core/src/satm.js, fronted/sat/core | shu commit |

## 2026-12-04 — Chizma studiyasi va WordDrop qoralamasida shakl tanish
- `sat-core/src/satshape.mjs` — shakl tanish yagona manbasi (chiziq, aylana, ellips, uchburchaklar, kvadrat, to'g'ri to'rtburchak, parallelogramm, besh/oltiburchak, burchak, siniq chiziq; bo'yash, o'lchamlar). `build-sat.mjs` uni `window.WDShape` qilib `sat/core/satshape.*.js` ga ham yig'adi.
- SATScholar `/draw` (Chizma): qalam, shakl rejimi, bo'yash, matn, o'chirg'ich, o'lchamlar, namunalar; Test/Oddiy masala; PNG karta (1080px) va jonli havola `/s?c=…` (do'st javob beradi, foizlar ko'rinadi). Backend: `sat_shared` jadvali, `sat_share_create/get/answer` RPC.
- WordDrop: `sat.v8.js` — qoralamada ushlab turib tekislash va «Shakl» rejimi; panjara 24px; tor ekranda yopish tugmasi joyida. `app.html` v8 ga o'tdi.
- Auditlar: 4 o'lcham × 11 sahifa — 0 muammo; WordDrop SAT regressiyasi xatosiz.

## 2026-12-04 — Chizma: Mentor (AI) bilan avtomatik masala va chizma
- «Chizmadan masala»: chizma matnga aylantiriladi (uchlar nomi, tomon/burchak yozuvlari eng yaqin elementga biriktiriladi, yoy ichidagi yozuv — shu burchakka), Mentor test (4 variant) yoki oddiy masala + bosqichli yechim yozadi. Qiyinlik: oson/o'rta/qiyin, ixtiyoriy istak.
- «Matndan chizma»: masala matnidan shakllar (katak birligida) + savol; varaq o'rtasiga joylanadi, burchaklar yoy bilan belgilanadi.
- Sifat: test javobi ikkinchi, mustaqil yechish bilan tekshiriladi (mos kelmasa qayta yoziladi, baribir mos kelmasa — ogohlantirish); qiymati teng variantlar (10 va √100) rad etiladi; masala matniga koordinata chiqsa — qayta.
- Yechim `sat_shared.sol` da: test'da faqat javob berilgandan keyin, oddiy turda javob bilan birga ko'rinadi. Limit — Mentor bilan umumiy (mehmon 15, hisob 60/kun; Pro va admin cheklanmaydi).

## 2026-12-04 — Chizma: aniq geometriya, fazoviy shakllar, ixcham studiya
- Muammo: AI chizmani xom koordinatalar bilan berardi — burchak yoylari noto'g'ri joyga tushar, trapetsiya va fazoviy shakllar umuman chizilmasdi.
- Yechim — `sat-core/src/satfig.mjs` (parametrik shakl quruvchi): AI faqat shakl turi, haqiqiy o'lchamlar va yozuvlarni beradi, chizmani kod quradi. Turlar: uchburchak (SSS/SAS/ASA/to'g'ri burchakli), to'g'ri to'rtburchak, kvadrat, parallelogramm, romb (diagonallar bilan ham), trapetsiya (teng yonli / to'g'ri burchakli), muntazam n-burchak, aylana (nuqtalar, vatarlar, ichki ko'pburchak, sektor, yoy gradusi, kvadratga ichki), parallel chiziqlar va kesuvchi (1–8 burchaklar); kub, parallelepiped, uchburchakli prizma, piramida, silindr, konus, shar, yarim shar. Ko'rinmas qirralar uzuq chiziq, yoqlar yengil soya, yozuvlar avtomatik joylanadi (to'qnashmaslik), o'zgaruvchilar kursiv.
- Tekshiruv: har yozuvdagi son shaklning haqiqiy o'lchamiga solishtiriladi (masalan yon tomon 6.71, yozuv «5» — rad). `sat-api` xatoni AI'ga qaytarib, 3 tagacha qayta so'raydi; mustaqil tekshiruvchi aniq tavsifni (barcha o'lchamlar) oladi. Fazoviy shakl/aylanada yozuv tushib qolsa — masala matnidagi son bo'yicha avtomatik qo'yiladi; variantda «=» bo'lsa — rad.
- `build-sat.mjs` satfig.mjs'ni `backend/supabase/functions/sat-api/satfig.mjs` ga nusxalaydi (`--check` ham tekshiradi).
- Studio: «Shakllar» menyusi (14 tayyor shakl, bo'sh joyga qo'yiladi); qo'lda chizilgan trapetsiya tanish; yon panel tablarga (Mentor / Masala / Ulashish); telefonda asboblar 2 qatorga (rang tugmasi popover); variantlarda formula ko'rinishi; havolada shakl o'lchamlari (javob) saqlanmaydi, faqat chizma.
- Jonli sinov (SQL → net.http_post): trapetsiya, silindr, konus, kesuvchi, piramida, aylana — hammasi to'g'ri; tuzatishdan keyin silindr/konus yozuvlari va variantlari toza.
- QA: `scripts/qa/czfig.py` (fig javobi, menyu, tablar, holatlar bo'yicha audit — 0), `audit.py` JAMI 0, `cz.py`, `e2e3.py` xatosiz.

## 2026-12-05 — worddrop.uz ga ko'chish
- Barcha havolalar, og teglar, sitemap/robots, bot tugmalari (tg-bot, tg-v101, kanal), sertifikat va verify havolalari → `https://worddrop.uz`. Har indekslanadigan sahifada canonical. Yangi `og-image.png` (avval yo'q edi).
- `fronted/domain.v1.js` — eski hostlardan (worddrop-app.uz, www.worddrop-app.uz, www.worddrop.uz) localStorage (progress, sessiya) bilan o'tkazish; yangi domenda birinchi app.html'da eski domendan bir marta so'rash; Telegram/iframe/botlarda ishlamaydi. Sinov: lokal HTTPS + 4 host — ma'lumot bilan o'tish, takroriy kirish, apex'dan tortish, ma'lumotsiz holat (aylanish yo'q), haqiqiy holat (completedLevels saqlandi), Telegram, Googlebot, www→apex.
- `sw.js` eski hostlarda o'zini o'chiradi. O'zgargan keshli fayllar yangi nom oldi (cert.v2.js, post-art.v2.js, app.* hash).
- SATScholar: `sat.worddrop.uz` custom domain (wrangler), canonical/og:url, robots.txt, sitemap.xml; /s va /login noindex.
- Egasi uchun qadamlar (Cloudflare Redirect Rules, Search Console «Change of address», BotFather, Supabase URL'lar): `docs/DOMEN.md`.

## 2026-12-06 — Chizma: koordinata tekisligi, tahrirlash; SAT landing qayta loyiha
- satfig `coord`: o'qlar, katak, siyraklashadigan raqamlar; to'g'ri chiziq, vertikal, parabola, modul, ko'rsatkichli, ko'phad, aylana, tengsizlik sohasi; uch/ildiz/kesishma; nuqta, kesma, ko'pburchak. Yozuvlar ballash bilan joylanadi. Grafik yozuvi va nuqta koordinatasi haqiqiy grafikka solishtiriladi. Barcha shakllarda chizish tartibi: fon → chiziq → yozuv.
- Studio «Tanlash»: surish, DOM tutqichlar bilan kattalashtirish (shakl spec'dan yangi masshtabda qayta quriladi), Nusxa/O'chirish paneli, yozuvni qayta bosib tahrirlash (uslub moslanadi, Esc bekor), klaviatura yorliqlari, to'liq orqaga/qaytarish tarixi. Tutqichlar varaq ichida qoladi.
- Landing «Tekshirilgan varaq»: katak qog'oz hero va daftar hoshiyasi, Bluebook uslubidagi jonli savol (qizil ruchka), tuzoqlar daftari, mashg'ulot ketma-ketligi, jonli chizmalar (FigShowcase — satfig bilan sahifaning o'zida), ball chizg'ichi, imtihon tuzilishi vaqt chizig'i. Eski kartochka/pill uslubi va CSS'i olib tashlandi.
- QA: `czedit.py` (yangi), `cz.py` asboblarni nomi bilan bosadi; audit JAMI 0.

## 2026-12-08 — SAT landing: WordDrop oilasida, mahsulotni ko'rsatadigan
- Sabab: oldingi ikki variant «generic» deb rad etildi. Tahlil: mahsulotning o'zi ko'rinmasdi. Tadqiqot (SaaS va SAT tayyorgarlik landinglari): heroda bitta va'da, bitta asosiy tugma, mahsulot ekrani; kam bo'lim; o'ylab topilmagan dalil.
- Dizayn tili WordDrop'dan: och ko'k fon va nuqtali to'r, 3 qatorli H1 (qalin / Fraunces kursiv / ko'k), badge, asimmetrik gradient tugma, to'q tasma, to'q footer. SAT'ga xos: noutbukdagi Bluebook uslubidagi imtihon ekrani (qizil ruchka — tuzoq, yashil — to'g'ri, bitta animatsiya, reduced-motion hurmat qilinadi) va telefonda taxminiy ball; mockup'lar `em` + container query bilan masshtablanadi.
- Bo'limlar: Nega (4 karta, har biri tegishli sahifaga), 5 ekran karuseli (`ScreenRail.jsx`; Chizma ekranida satfig konusi jonli chiziladi), raqamlar tasmasi, imtihon formati (modullar), FAQ, yakuniy CTA.
- Prefiks to'qnashuvlari: global `.sr` (screen-reader) → karusel `scr-`; imtihon sahifasidagi `bb-` → landing `lxe-`.
- Footer butun saytda: brend, Bo'limlar, WordDrop (sayt, bot, kanal), Huquqiy, College Board eslatmasi.
- HeroDemo.jsx, FigShowcase.jsx va eski `ld-/hd-/fs-` CSS o'chirildi.
- `audit.py`: gradient fonli elementlarda kontrast gradientning birinchi rangi bilan o'lchanadi; `role=img`/`aria-hidden` illyustratsiyalar matn sifatida tekshirilmaydi. JAMI 0 (360/390/768/1440).

## 2026-12-08 (2) — SAT landing: o'z palitrasi va detallari
- Egasi fikri: oldingi versiya WordDrop'ning nusxasi, rang yo'q, matnlar maqtovli. Talab: #5B3DF5 + sariq, qizil, pushti, qora; WordDrop detallari o'rniga o'zinikilar; matnlar xolis, faktlar.
- Olib tashlandi: Fraunces kursiv qator, nuqtali to'r, badge, gradient tugma, ko'k eyebrow'lar, h2'dagi kursiv urg'u.
- O'z detallari: hero ostida 400–1600 ball chizg'ichi (sariq, taxminiy oraliq pushti), qora chegarali va qattiq soyali tugmalar, rangli kartalar (binafsha/sariq/pushti/qora), telefonlarga rangli qattiq soya, qora raqamlar tasmasi, sariq yakuniy blok, qora footer. Logo va favicon #5B3DF5.
- Matnlar: shior va undovlarsiz ("Raqamli SAT'ga tayyorgarlik, o'zbek tilida", "Ilovada nima bor", "Ekranlar", "Imtihon formati").
- Eski WebView (Telegram ichki brauzeri) container query'ni bilmagani uchun mockup 1100px bo'lib ketgan edi: vw bo'yicha zaxira qo'shildi.
- audit JAMI 0.

## 2026-12-08 (3) — Butun SATScholar yangi palitrada (faqat ranglar)
- Talab: butun SAT tizimi landing dizayniga o'tsin, o'lchamlar o'zgarmasin va betartib bo'lmasin.
- Tokenlar (`global.css`): ko'k shkala → binafsha (#5B3DF5 asosiy), siyoh va fon siren tusda, `--navy` → qora; yangi `--yellow`, `--pink`, `--black`; umumiy kalkulyator uchun `--me`.
- Tugmalar: asosiy — binafsha, qora chegara (o'sha 1.5px) va 3px qattiq soya; ikkilamchi — oq, qora chegara, sariq hover; o'chirilgan tugmada soya yo'q.
- To'q ko'k gradient kartalar (Yo'l hero, dars yakuni, Natijalar prognozi, ulashilgan chizma bali) → qora, yorliqlari sariq. Chizma kartasi → pushti. Mentor belgisi → qora. Yulduzlar → sariq. Katak to'rlari binafsha tusda (satm `.cw` ham, faqat SATScholar'da).
- Bluebook uslubidagi imtihon ekrani neytral qoldi; chizma ruchkalari ranglari (kontent) o'zgarmadi; sat-core'ga (WordDrop bilan umumiy) tegilmadi.
- O'lcham kafolati: `/tmp/geo/geo.py` — 13 sahifa x 2 kenglikda barcha elementlarning joyi va o'lchami oldin/keyin solishtirildi: farq 0. audit JAMI 0; cz, czedit, czfig xatosiz.

## 2026-12-08 (4) — Kalkulyator: qadamli yechuvchi (har masala grafigi bilan)
- Yangi yadro `sat-core/src/solve/` (o'zimizniki, litsenziyasiz; `build-sat.mjs` uni `satsolve.*.js` — `window.WDSolve` qilib yig'adi): aniq kasr va ildizli sonlar (`q.mjs`), tahlilchi/TeX (`ast.mjs`), ko'phad va ratsional funksiyalar (`poly.mjs`), maktabdagidek arifmetika (`arith.mjs`).
- Tenglamalar (`eq.mjs`): chiziqli; kvadrat — qavsdan chiqarish, kvadrat ildiz olish, ko'paytuvchilarga ajratish (yig'indi-ko'paytma, ac usuli), diskriminant, to'la kvadrat; yuqori daraja (umumiy ko'paytuvchi, bikvadrat, ratsional ildiz + Gorner); ratsional (soha, begona ildiz); modulli; ildizli (begona ildiz tekshiruvi); ko'rsatkichli (bir xil asos yoki logarifm); trigonometrik va qolganlari — son usuli.
- Tengsizliklar (`ineq.mjs`): chiziqli (manfiyga bo'lishda belgi almashishi), qo'sh, modulli, oraliqlar usuli (ishora jadvali); oraliqlar birlashmasi. Sistemalar (`sys.mjs`): 2×2 — o'rniga qo'yish, qo'shish, Kramer; 3×3 — Gauss; chiziqli + chiziqsiz.
- Ifoda va funksiya (`expr.mjs`, `func.mjs`): qavs ochish, ko'paytuvchilarga ajratish (kvadratlar ayirmasi, to'la kvadrat, kublar, guruhlash), kasrni qisqartirish; funksiya xossalari (uchi, nollar, asimptotalar, teshik, ekstremumlar, o'sish, sohalar), shakllar (standart/uchli/ko'paytuvchili), qiymatlar jadvali.
- Masala turlari (`word.mjs`): foiz (9 tur, murakkab foiz bilan), nisbat va tezlik, birliklar (7 kattalik), geometriya (Pifagor, uchburchakni yechish, aylana/yoy/sektor, hajm va sirt, ko'pburchak), koordinata, statistika (kvartillar, chetga chiqqanlar, qiymat qo'shilsa), ehtimollik (jadval, shartli), kombinatorika.
- Har natija: javob, javob ko'rinishlari (aniq, o'nli, foiz, SAT javob katagi), mustaqil tekshiruv, xossalar, bir necha usul va kamida bitta grafik: koordinata tekisligi, son o'qi, bar model, ikki qatorli son o'qi, satfig chizmasi, nuqtali + quti diagramma, gistogramma, mozaika, o'rinlar.
- Interfeys: `/calculator` — «Yechuvchi» va «Grafik»; MathLive bilan kiritish, namunalar, tarix, havola (`?q=`), «Grafik kalkulyatorda ochish», har qadamda «Bu qadam nega?» (sat-api `mentor` + yangi `mode: "step"`). Mashqdagi «Kalkulyator usuli»dan «Yechuvchida qadamma-qadam» havolasi.
- satcalc: `graph()` da nuqta yozuvlarini o'chirish (`labels:false`) — WordDrop'ga ta'siri yo'q.
- Sinov: `scripts/qa/solve_test.mjs` — tasodifiy masalalar (standart 2921 ta; `N=1500` bilan 10 mingdan ortiq, turli `SEED`) — hammasi to'g'ri. audit JAMI 0 (yechilgan holatlar ham ro'yxatda); boshqa sahifalar o'lchami o'zgarmagan (geometriya solishtiruvi).

## 2026-12-08 (5) — Yechuvchi: MathLive klaviaturasi tuzatildi
- Muammo: telefonda MathLive'ning standart «∞≠∈» qatlami (qatorda 12+ tugma, ∀ ∃ ∈ ∪ lim ∫) siqilib qolardi.
- Avval xato yo'l tutildi: klaviatura o'zimiznikiga almashtirildi (1803ab2). Egasi tuzatishni so'ragan edi — o'sha commit bekor qilindi, MathLive klaviaturasi qaytarildi.
- Tuzatish: `mathVirtualKeyboard.layouts` — «123» (raqamlar, x, y, kasr, daraja, ildiz, modul, ≤ ≥, π, «;», %), «f(x)» (sin, cos, tan, θ, ln, log, eˣ, ⁿ√, n!, ≠, ∞) va standart «abc»; har qatorda 9 ta tugma, 360px da ham sig'adi. Urg'u rangi sayt palitrasida. audit JAMI 0.

## 2026-12-08 (6) — MathLive klaviaturasi: Telegram'da siqilish sababi va 4 qatlam
- Haqiqiy sabab: MathLive tugma kengligini `min(..., 10cqw)` bilan hisoblaydi; eski WebView (Telegram) container query bilmaydi — kenglik bekor bo'lib, tugmalar siqiladi. Emulyatorda (yangi Chromium) ko'rinmagan.
- Tuzatish: `body{--keycap-width:min(58px, calc((100vw - 6px)/10))}` — cqw'siz; `--keycap-height` 48px (360px dan torda 44px).
- 4 qatlam: 123, f(x), abc, αβγ (yunon harflari, ±, ≈, °, ∠, ∥, ⊥, kesma, vektor, ∈ ∪ ∩ ∅, ⇒, indeks, qavslar, $, :). Har qator 10 birlik (amal tugmalari 2 birlik) — ekran chetigacha teng to'ladi.
- Virtual ⏎ masalani yechadi (`insertLineBreak`). cqw o'chirilgan holatda sinaldi: 360 va 412px da barcha tugmalar bir xil kenglikda. audit JAMI 0.

## 2026-12-08 (7) — Yechuvchi: modul belgilari va kompleks sonlar
- `|z−1|+|z−i|=3` «Kutilmagan belgi» bergan edi: MathLive klaviaturadan yozilgan «|» larni `\left| … \right|` ga noto'g'ri juftlaydi, `latexToPlain` esa ularni `abs(`/`)` qiladi. Endi barcha variantlar (`\left|`, `\right|`, `\middle|`, `\vert`, `\lvert`, `\rvert`, `\mid`) oddiy «|» ga keltiriladi, juftlashni yechuvchi tahlilchisi qiladi.
- Yangi `sat-core/src/solve/complex.mjs` (i — mavhum birlik, z — kompleks o'zgaruvchi):
  - hisoblash: ko'paytirish, i darajalari, bo'lishda qo'shma songa ko'paytirish; modul, argument, qo'shma son; kompleks tekislikdagi vektor;
  - z li tenglamalar: chiziqli va kompleks koeffitsiyentli — Re = 0, Im = 0 sistemasi; kvadrat — kompleks ildizlar;
  - modulli tenglamalar — geometrik o'rin: |z−a| = r aylana, |z−a| = |z−b| o'rta perpendikulyar, |z−a|+|z−b| = 2a ellips (fokuslar, yarim o'qlar aniq), kesma yoki yechim yo'q; har biri kompleks tekislikda chiziladi.
- Haqiqiy koeffitsiyentli kvadrat tenglamada D < 0 bo'lsa, xossalarda kompleks ildizlar ham ko'rsatiladi.
- Avtotest: 3126/3126 (kompleks hisoblar va geometrik o'rinlar qo'shildi). audit JAMI 0.

## 2026-12-08 (8) — SATScholar: kirish, parolni tiklash, profil
- «Bu so'rov allaqachon ishlatilgan» sababi: Telegram'dan qaytilganda `visibilitychange` ikkinchi `tgw_poll` yuborardi. Server birinchisida qatorni `used` qilib, sekin `sessionForTg` ni kutayotganda ikkinchisi darhol `used` olardi va sahifa xato ko'rsatardi; birinchisining `ok` javobi e'tiborsiz qolardi. Android sahifani qayta yuklasa, so'rov umuman yo'qolardi.
- Server (`tg-bot` `tgwPoll`): idempotent. `used` bo'lgandan keyin 2 daqiqa ichida shu token bilan kelgan so'rovga kirish havolasi qayta beriladi (bloklash tekshiruvi bilan). Parallel so'rov poygani yutqazsa ham `ok` oladi. Token maxfiy, faqat so'rovni boshlagan brauzerda bor. WordDrop'ning `tglogin` ham shundan foyda oladi.
- Mijoz (`LoginPanel.jsx`): bir vaqtda faqat bitta tekshiruv (`flying`). Kutilayotgan so'rov `sessionStorage` (`sx-tgw`) da turadi va sahifa qayta yuklansa raqam bilan davom etadi. Sinov: 6 marta `visibilitychange` — parallel so'rovlar soni 1.
- Email: kirish, ro'yxatdan o'tish (tasdiqlash xati → `/login?verified=1`), «Parolni unutdingizmi?» (`resetPasswordForEmail` → `/login?reset=1`, `PASSWORD_RECOVERY` → «Yangi parol»). Xatolar o'zbekcha (`authMsg`, WordDrop matnlari bilan bir xil). Mehmon profilini bog'lash (`wd_link_guest_profile`) saqlangan.
- `/profile` (yangi): ism (tahrirlanadi), avatar, a'zolik sanasi, Pro holati (`wd_pro_status`), daraja va XP, seriya, savollar, aniqlik. Kirish usullari: Telegram, Google (ulash — `linkIdentity`), email (parolni o'zgartirish). Natijalarni bulutdan qayta yuklash, chiqish, «Barcha qurilmalardan chiqish» (`scope: global`). Menyuda «Profil».
- `store.js`: mahalliy natijalarning egasi (`owner`). Boshqa hisob kirsa, avvalgi hisobning nusxasi tozalanadi (ular o'z bulutida). Chiqishda avval saqlanmaganlari yuboriladi, so'ng brauzerdagi nusxa tozalanadi. Bitta qurilmada ikki kishining natijalari aralashmaydi.
- Eslatma: email havolalari ishlashi uchun Supabase Auth → Redirect URLs ro'yxatida `https://sat.worddrop.uz/**` bo'lishi kerak.
- audit JAMI 0 (`/profile` qo'shildi); geometriya: faqat `/login` o'zgardi; 390/1440 skrinshotlar ko'rildi.

## 2026-12-08 (9) — Darslar: Math chuqurlashtirildi, Reading and Writing qo'shildi
- Muammo: faqat Math, 28 dars, har birida 3 ta qisqa karta va bitta namuna; Reading and Writing darsi yo'q edi.
- Yangi modul `sat-core/src/learn/` (`build-sat.mjs` → `satlearn.*.js`, `window.WDLearn`), faqat SATScholar ishlatadi. WordDrop'dagi `WDMath.lessons` o'zgarmadi, eski dars ID lari saqlangan (yulduzlar ishlayveradi).
- 61 dars:
  - Math — 40 ta (28 tasi qayta yozildi, 12 tasi yangi): parabola ko'rinishlari, grafik almashtirishlar, ko'phadlar, ildizlar va kasr ko'rsatkich, ratsional ifodalar, modul, nochiziqli sistemalar, nuqtali diagramma, tanlanma va xatolik chegarasi, o'xshash uchburchaklar, aylana tenglamasi, radian.
  - Reading and Writing — 21 ta: bo'lim tuzilishi va umumiy usul; Craft and Structure (3); Information and Ideas (4); Expression of Ideas (2); Conventions (11: gap chegaralari, ; : —, qo'shimcha qism, keraksiz vergul, ega-kesim, olmosh, apostrof, zamon, modifier, parallel). Barcha inglizcha parchalar original.
- Har dars: maqsadlar, 3–6 bo'lim (tushuntirish, rasm/grafik yoki parcha), dars ichida tekshiruv savollari (har noto'g'ri variant uchun alohida izoh), namunalar (avval o'zingiz, keyin yechim), tuzoqlar, kalkulyator/strategiya, qisqacha xulosa, mashqqa o'tish.
- `LessonView.jsx`, `LessonList.jsx` qayta yozildi: Math / Reading and Writing yo'llari, «o'qildi» belgisi, kompyuterda mundarija. Uslub prefiksi `ls-` (bosh sahifadagi `lx-` bilan to'qnashmasin).
- `satcalc`: grafik izohidagi formulalar ramka bilan buzilib ko'rinardi (`.wdc-lg span` KaTeX ichiga ham tushardi) → `.wdc-lg>span`. WordDrop'da ham tuzaladi.
- Tekshiruv: 61 darsning hammasi brauzerda ochildi, barcha tekshiruvlar va yechimlar bosildi — KaTeX xatosi 0, toshish 0, konsol xatosi 0, xom TeX 0; uzun formulalar telefon uchun ko'p qatorli qilindi. audit JAMI 0 (dars va R&W ro'yxati qo'shildi); geometriya: faqat /learn sahifalari o'zgardi.

## 2026-12-08 (10) — R&W: «Qaydlardan gap tuzish» mashqi va aralash mashq
- Yangi ko'nikma `synth` (Rhetorical synthesis) — `satskill.js` dagi Expression of Ideas domeniga qo'shildi; `reading.json` ga 12 ta original savol (talaba qaydlari + maqsad, har noto'g'ri variant uchun izoh).
- Mashq oynasida parchadagi qator ko'chishlari endi ko'rinadi (qaydlar ro'yxati uchun).
- «Qaydlardan gap tuzish» darsi → `/practice?skill=synth`. Tanishuv darsi → aralash mashq (`sec=rw`, barcha turlar haqiqiy testdagi ulushlarda), tugma matni «Aralash mashq».
- Bosh sahifadagi «So'z va mantiq» bo'limiga `synth` qo'shildi; «Natijalar» sahifasida R&W ko'nikmalaridan tegishli darsga «Dars» havolasi (avval faqat Math'da bor edi).
- WordDrop SATSkill'ni ishlatmaydi — ta'sir yo'q. audit JAMI 0.

## 2026-12-08 (11) — Progress yo'qolishi (WordDrop), SMTP'siz email, ma'lumot xavfsizligi, savollar
- **WordDrop asosiy progressi yo'qolishi (kritik).** Sabab: `__wdCloudRestore` sahifa ochilganda mehmon (anonim) uchun bir marta ishlab `__wdRestored=true` qo'yardi. Keyin Telegram yoki Google bilan kirilganda u qayta ishlamasdi, `__wdCloudSync` esa mehmonning bo'sh holatini kirgan hisobning `wd_state` qatoriga yozib yuborardi. Brauzerda soxtalashtirilgan Supabase bilan takrorlandi: eski kod 7615 XP ustiga 0 yozdi.
  - Tuzatish (`app.svg-ikonkalar.d92aa58d.js`): tiklash hisob bo'yicha (`__wdRestoredFor`); shu hisob uchun tiklash tugamaguncha bulutga yozilmaydi. Nusxa tanlash vaqt bo'yicha emas, progress bo'yicha (XP + 10×so'zlar + SRS); mahalliy nusxa egasi `worddrop_state_owner` (mehmon — `anon:`). Uch ssenariy sinaldi: yangi qurilma, progressi bor eski qurilma bulutni tiklaydi, boshqa hisobning nusxasi yozilmaydi.
  - Ta'sirlangan hisoblar (`wd_events` jurnali > holat): 4 ta, jumladan bexruzyoldoshev@yahoo.com (19 → jurnalda 7615 XP, 91 so'z). SRS ro'yxati jurnalda yo'q.
  - Server himoyasi va tiklash SQL tayyor, lekin **qo'llanmagan** (ruxsat kerak): `backend/supabase/migrations/20261208_wd_state_guard.sql` (kunlik zaxira `wd_state_history`, XP/so'z kamayadigan yozuvni rad etish), `20261208_wd_state_restore_xp.sql` (jurnal bo'yicha XP va so'zlar soni).
- **SMTP yo'q:** yangi hisob faqat Telegram/Google orqali (email bilan ro'yxatdan o'tish olib tashlandi); «Parolni unutdingizmi?» → `tg-bot` `pw_reset_tg`: `generateLink(recovery)` havolasi hisobga ulangan Telegram chatga tugma bilan yuboriladi (javob doim bir xil, 2 daqiqada bir marta). Profilda: botni ulash (`link_code`), Google foydalanuvchisiga parol o'rnatish.
- **SATScholar natijalari:** chiqishda yoki hisob almashganda yuborilmagan natijalar o'chmaydi — egasi uchun `satscholar-pending-<uid>` ga olinadi va qayta kirganda yuboriladi (soxta Supabase bilan sinaldi).
- **«Dars o'qildi»** hisobga bog'landi va qurilmalar orasida sinxron (`user_metadata.sat_seen`, `lib/seen.js`); mehmon belgilari kirganda hisobga qo'shiladi.
- **Dars tekshiruvlari:** variantlar aralashtiriladi (avval 96 dan 84 tasida to'g'ri javob A edi); harfga tayangan matnlar tuzatildi.
- **R&W savollari:** central/infer/evidence/purpose 4 → 10 ta; yangi ko'nikmalar `cross` (8) va `quant` (8, jadval bilan); mashq takrorsiz (savol tugasa, mashq qisqaroq). Jadval Mentor'ga ham boradi. Matn ichidagi `==…==` tagiga chiziladi, «Text 1/2» ajratiladi.
- **Bosh sahifa yo'li** WDLearn darslaridan (40 Math + 21 R&W), R&W tugunlari darsga olib boradi.
- **Darslar sahifalari** `/learn/<id>/` statik (sarlavha, tavsif, asosiy matn — qidiruv uchun), eski `?id=` manzili yo'naltiriladi; sitemap'ga 61 dars. Ro'yxat sahifasi `satlearn` (200 KB) ni yuklamaydi — nomlar qurilish vaqtida.
- **Profil:** rasm yuklash (160px, `profiles.avatar`, WordDrop bilan umumiy), hisobni o'chirish so'rovi (`tg-bot` `delete_request` → adminlarga xabar; avtomatik o'chirilmaydi — umumiy hisob va to'lovlar).
- audit JAMI 0; 61 dars — KaTeX/toshish/konsol xatosi 0; geometriya: faqat kutilgan sahifalar.
- **Qo'llandi (egasi ruxsati bilan, 2026-12-08 23:25):** `wd_state_guard` va `wd_state_restore_xp`. 4 hisob tiklandi (7615 XP / 91 so'z; 848 / 10; 416; 77), har birining avvalgi holati `wd_state_history` da `restore` sababi bilan. Himoya sinovi (tranzaksiya ichida, bekor qilingan): ilova nomidan XP 0 ga tushirish rad etildi va `rejected` yozildi, XP oshirish qabul qilindi.

## 2026-12-09 — Landing hero: 3D noutbuk va telefon
- Tekis 2D ramkalar o'rniga CSS 3D (aksonometrik, perspektivasiz) qurilmalar, landing palitrasida: binafsha panel (qora chegara, qattiq soya, nuqtali to'r), sariq doira, yerdagi yumshoq soya.
  - Noutbuk: qopqoq (old panel, qalinlik qirralari, kamera), korpus (klaviatura 6 qator, trackpad, dinamik panjaralari, old qirra va o'yiq, yon qirralar).
  - Telefon: titan ramka, o'ng/chap qirra, qirradagi tugmalar, Dynamic Island, holat paneli (vaqt, signal, Wi-Fi, batareya), pastki tablar, home indikator; ekran yaltirashi.
- Ekran ichi: brauzer paneli (svetofor, qulf, sat.worddrop.uz/practice), imtihon paneli (Kalkulyator/Formulalar ikonkalari, taymer), belgilangan matn, chizib tashlangan D variant, ABC tugmasi, kursor, Orqaga/Keyingi; telefonda ball, +70 belgisi, shkala, ko'nikma chiziqlari (animatsiya bilan), keyingi mashq.
- Bitta ochilish lahzasi: qopqoq ochiladi (-86° → 7°), ekran qorong'idan yonadi, telefon ko'tariladi; kompyuterda sichqonchaga qarab biroz og'adi. `prefers-reduced-motion` — harakatsiz.
- Texnik:
  - perspektiva olib tashlandi — Chrome perspektivali qatlamlarda matnni xira chizardi;
  - noutbuk ekrani 2D qatlamda (`.dv-s2d`): unga qopqoq 3D transformatsiyasining ortografik proyeksiyasi (affin matritsa) beriladi; CSS'da statik qiymat, JS (`DOMMatrix`) animatsiya va og'ishda qayta hisoblaydi; ekran orqaga qaraganda yashiriladi;
  - klaviatura kalitlari `k*` prefiksida (`.sp` site.css'dagi fixed oq panel bilan to'qnashib, oq bo'lak chiqargan edi).
- Qora banddagi raqamlar qurish vaqtida hisoblanadi: 61 dars, 412 R&W savoli.
- audit JAMI 0; geometriya: faqat `/` (hero); `/app` farqi — «Kunning savoli» sanaga bog'liq.
- **Tuzatish (2026-12-09, Telegram WebView):** sahna 1em = 4–6px shriftga tayangan edi. Android WebView'ning minimal shrift o'lchami ularni majburan kattalashtirgan: sahna taxminan 2,2 barobar katta chiqqan, mayda matnlar qatorga sig'magan. Endi sahna qat'iy 1400×940 px (1em = 20px) chiziladi va `transform: scale(--k)` bilan kichraytiriladi. `--k` sahna ostidagi inline skriptda (ResizeObserver) hisoblanadi, CSS'da zaxira qiymat bor. `text-size-adjust:none`. Eng mayda matn 14px; 360/390/1440 da yon tomonga toshish yo'q.

## 2026-12-09 (2) — WordDrop: ikkinchi o'rganish tili — fransuz (A1 dan)
- **Til tanlash:** profilda «O'rganish tili» kartasi, bosh sahifa, Grammatika va Liga sarlavhasida EN/FR tugmasi. Almashtirishda holat diskka va bulutga yoziladi, sahifa shu til holati bilan qayta ochiladi. Interfeys tili («Til» → «Interfeys tili») alohida sozlama bo'lib qoldi.
- **Hammasi alohida (egasi tanlovi):** XP, tanga, streak, bosqichlar, so'zlar, SRS, duel tarixi, kunlik topshiriqlar.
  - Mahalliy holat: `worddrop_state_fr_v1`, ega belgisi: `worddrop_state_owner_fr`.
  - Bulut: `wd_state_lang (user_id, lang)`. Ingliz tilidagi `wd_state` o'zgarmagan.
  - Fransuz holati birinchi marta ochilganda inglizchadan faqat ism, avatar, tungi rejim va sozlamalar olinadi.
  - `wd_events` (haftalik hisobot, XP tiklash jurnali) faqat ingliz tili uchun yoziladi.
- **Reyting:** fransuz XP `profiles.xp_fr` da, `wd_leaderboard_lang('fr')`. Ingliz reytingi (`profiles.xp`) fransuz rejimida yozilmaydi.
- **So'z o'yini:**
  - 1-bosqich — qo'lda tanlangan 10 ta A1 so'z.
  - Keyingi bosqichlar AI orqali: 1–20 A1, 21–45 A2, 46–80 B1, 81+ B2. Otlar artikl bilan beriladi, `forms` artiklsiz.
  - Gap tekshirishda urg'u belgilarining yo'qligi xato hisoblanmaydi; `’` va `'` bir xil.
  - Ovoz qurilmadagi fr-FR. Server ovozi faqat inglizcha bo'lgani uchun fransuzda ishlatilmaydi. Talaffuz studiyasi mikrofoni fr-FR.
- **check-sentence:** `body.lang==='fr'` → `fr.ts`. Unda check, examples, story, translate, meaning, level, duel_sentence, assistant va yangi `fr_grammar_check` bor. IELTS, shablon va TTS rejimlari fransuzda «faqat ingliz tilida» javobini qaytaradi. Ingliz promptlari tegilmagan.
- **Duel:** navbat rejimi `fr:words` va boshqalar (ingliz o'yinchilari bilan aralashmaydi). Shablon jangi fransuzda yo'q. Urg'uli harflar qabul qilinadi va tekshiruv urg'usiz solishtiradi.
- **Grammatika (Shablonlar tabi fransuzda «Grammatika»):**
  - 16 ta interaktiv A1 dars, 4 bo'lim (`fr-a1-data.v1.js`). Talaffuzdan boshlanib passé composé bilan tugaydi.
  - Har darsda nazariya bor: jadval, ovozli misollar va eslatma.
  - Mashqlar 7–9 ta, 6 turda: tanlash, bo'sh joy (fransuz harflari klaviaturasi bilan), gap tuzish, juftlash, eshitib tanlash va AI tekshiradigan erkin yozish.
  - Xato javob dars oxirida yana bir marta beriladi.
  - Natija: aniqlik, XP (20 + 2 × to'g'ri javob), 10 WC va xatolar ro'yxati.
  - Progress `completedPatterns` da saqlanadi (fransuz holatida = darslar). Admin va promokod egasi uchun hamma dars ochiq.
- **Fransuz asboblari (bosh sahifa):** fe'l tuslash (≈40 noto'g'ri fe'l, -er/-ir/-re qoidalari, se + fe'l; présent, passé composé, futur proche), raqamlar trenajyori (0–100, eshitib yozish, 4 daraja), «le yoki la?» (jins mashqi). «So'zlar» tabida 6 ta fransuzcha A1 to'plam.
- **Fransuzda yashirilgan:** IELTS, SAT, Multilevel, Adabiyot, Detektiv va Jamoa Arena, shuningdek IELTS va tinglash topshiriqlari.
- **Tinglash:** `fronted/listening-fr/` (`lessons.json` = [], `audio/`, README — format va 8 darslik reja). Fayl to'ldirilgach xarita nuqtalari o'zi ochiladi.
- Kesh: o'zgargan 5 ta JS fayl yangi hash nomlarida; yangi fayllar: `learnlang.v1.js/.css`, `fr-a1-data.v1.js`, `fr-a1.v1.js`, `fr-tools.v1.js`.
- QA:
  - 390, 1440 va tungi rejimda skrinshotlar; to'liq dars oqimi va EN↔FR almashuvi (inglizcha XP saqlanib qoldi) tekshirildi.
  - Audit (kichik bosish maydoni, mayda matn, kontrast) fransuz komponentlarida 0. Umumiy `.hubt` kartalari va pastki tablardagi eski topilmalar ingliz rejimida ham bor.
- **Qo'llandi (egasi ruxsati bilan, 2026-12-09 09:24):** `20261209_wd_learn_lang.sql` — `wd_state_lang` (RLS, 3 siyosat, faqat `authenticated` ga select/insert/update), himoya triggeri, `profiles.xp_fr`, `wd_leaderboard_lang`. Himoya sinovi bekor qilinadigan tranzaksiyada o'tkazildi: mijozdan XP 120 → 5 ga tushirish rad etildi; bazada sinov izi qolmadi.

## 2026-12-09 (3) — Fransuz grammatikasi v2: noldan boshlovchi uchun chuqur darslar
- Egasining fikri: darslar sayoz, ma'lumot kam, raqamlar qismi tushunarsiz. Grammatika to'liq qayta yozildi.
- **20 ta dars, 5 bo'lim** (`fr-a1-u1..u5.v2.js`): o'qish va salomlashish · ot, artikl, être, avoir · raqamlar va vaqt · gap tuzish · kundalik hayot. Jami 114 ta nazariya bosqichi va 239 ta mashq.
- **Raqamlar 1 darsdan 4 darsga:**
  - 0–20, 21–69, 70–100 va narxlar, soat-kun-oy-sana.
  - Bosilganda ovozi eshitiladigan kataklar, «70 = 60 + 10», «80 = 4 × 20» formulalari, oldin-keyin talaffuz farqlari.
  - Raqamlar trenajyorida «Raqamlar jadvali» (0–100: bosing, eshiting, mantig'ini ko'ring). Xato javobdan keyin sonning mantig'i ko'rsatiladi.
- **Har bir fransuzcha misol ostida o'qilishi o'zbek harflarida** (ö, ü, ŋ belgilari 1-darsda tushuntiriladi), tarjima va kerakli joyda so'zma-so'z tarjima chiplari.
- **Bosqichli dars:**
  - Oqim: kirish (maqsad, nega kerak, reja) → har ekranda bitta tushuncha → konspekt → mashqlar → natija.
  - Yangi bloklar: formula, dialog (ovozli), bosiladigan kataklar, «Ko'p uchraydigan xato», «O'zbek tili bilan solishtiring», «Yodlash usuli», dars ichidagi tekshiruv.
- **Yakunlash chegarasi 60%:** pastroq natijada dars yakunlanmaydi (+5 XP). «Mashqlarni qayta ishlash» va «Konspektni ko'rish» taklif qilinadi.
- **v1 progressi ko'chirildi** (1–16 → 101–120; masalan, eski 11-dars → 108–110). Bulutdan eski holat kelsa ham ro'yxat chizilganda qayta ko'chiriladi.
- Fayllar: `fr-a1.v2.js`, `fr-tools.v2.js`, `learnlang.v2.css`. v1 fayllari o'chirildi.

## 2026-12-09 (4) — Fransuz: Kokoro ovozlari, takrorlash, gapirish, tinglash, A1 yakuniy test
- Egasining savoli: «Shu darslik bilan rostdan o'rganadimi?». Halol javob: poydevor beradi, lekin takrorlash, gapirish va tinglash yetishmaydi. Egasi 5 ta qo'shimchani tasdiqladi.
- **Kokoro ovozlari** (`tools/fr_audio_texts.mjs` → `tools/fr_audio.py` → `fronted/fr-audio/<xesh>.mp3` + `index.json`):
  - Darslardagi barcha misollar, dialoglar, raqamlar (0–100), jins mashqi otlari, so'z to'plamlari va test tinglash matnlari ovozlashtirildi (taxminan 730 ta).
  - Ilova (`fr-audio.v1.js`) matn xeshini hisoblaydi: fayl bo'lsa MP3 ni o'ynatadi, bo'lmasa qurilma ovoziga o'tadi. `speakNative` fransuzda avval shuni tekshiradi.
  - Erkak ovozi (dialoglar) — Piper (`tools/fr_tts.py`, `FR_MALE=piper:tom|piper:pierre`); ikkala ovoz bir xil balandlikka keltiriladi.
- **1. Grammatikani takrorlash:**
  - Dars yakunlangach 1, 3, 7, 21, 60 kunlik oraliqlar bilan takrorlash. Holat `grRev` (state) da saqlanadi.
  - Bosh sahifa va Grammatika ro'yxatida «Takrorlash vaqti keldi» kartasi chiqadi. Sessiya: 4 tagacha darsdan aralash mashqlar.
  - Xatosiz o'tilgan dars keyingi oraliqqa o'tadi, xato bo'lsa ertaga qaytadi.
- **2. Gapirish mashqi:**
  - Har darsga uning o'z misollaridan 2 ta «Ovoz chiqarib ayting» mashqi avtomatik qo'shiladi: avval Kokoro ovozi, keyin mikrofon.
  - Tanib olish: brauzerda fr-FR, Telegram ichida server Whisper (`lang=fr`).
  - Natija: tanilgan so'zlar yashil, yetishmaganlari qizil; 70% va undan yuqori — to'g'ri, 3 tagacha urinish.
  - Mikrofon yo'q, ruxsat berilmagan yoki mehmon bo'lsa — «3 marta ovoz chiqarib ayting» rejimi. Ballga qo'shilmaydi, har to'g'ri talaffuz +2 XP.
- **3. So'z o'yini:** 2–31-bosqich mavzulari grammatika kursi tartibida (`FR_CURRICULUM`, `check-sentence/fr.ts`), keyin aralash.
- **4. Tinglash:** 6 ta A1 dars (tanishuv, kafe, oila, vokzal e'lonlari, yo'l so'rash, dam olish — passé composé). Bosh sahifadagi «Tinglash» endi darslar ro'yxatini ochadi.
- **5. A1 yakuniy test (DELF A1 uslubida, `fr-a1-test.v1.js`):**
  - 8 ta tinglash (har biri 2 martagacha eshitiladi), 8 ta o'qish (taklifnoma, menyu, e'lon, matn), 12 ta grammatika va lug'at, 1 ta yozma xabar (AI baholaydi).
  - Har bo'lim 25 ball. Test paytida javob ko'rsatilmaydi; oxirida bo'limlar bo'yicha natija va xatolar tahlili chiqadi.
  - Eng yaxshi natija `grRev.__test` da. Birinchi marta 60 va undan yuqori ball — +50 XP va +30 WC.
- Fayllar: `fr-a1.v3.js`, `learnlang.v3.css`, `fr-audio.v1.js`, `fr-a1-test.v1.js`. `app.svg-ikonkalar` yangi hashda (`speakDevice`, `grRev`).
- **Erkak ovozlari (egasi ikkalasini tanladi):** har bir erkak qahramon doim bitta ovozda gapiradi. m1 — Piper `tom` (Ali, Lucas, Aziz, Timur, sotuvchi, Hugo); m2 — Piper `pierre` (Paul, Jasur, Bobur, Karim, ofitsiant, turist, serveur). Ayol ovozi — Kokoro. Rollar `tools/fr_audio_texts.mjs` (MALE_VOICE) va `tools/fr_listen_src.json` (`v`) da belgilanadi. 19 ta dialog qatori va 6 ta tinglash darsi qayta yaratildi; MP3 manzillarida `?v=` bor, shuning uchun kesh eskirmaydi.
- **Qaror o'zgardi (egasi, 13:45):** so'z, misol va test tinglash matnlarini eshitishda qurilma (brauzer) ovozi sifatliroq. Kokoro/Piper faqat tinglash darslarida (`listening-fr`) qoladi. `fr-audio.v2.js`: `fr-audio/*.mp3` endi faqat qurilmada fransuz ovozi umuman bo'lmasa zaxira sifatida o'ynaydi.

## 2026-12-11 — SAT: «Rasmdan yordam» (/scan)
- Egasi tanlagan yo'nalish: rasmdagi masalani o'qish, lekin javobni to'g'ridan-to'g'ri **bermaslik** — o'quvchining o'zi tushunib yechishiga yordam berish.
- **Oqim:**
  1. Rasm yuboriladi: kamera, galereya, sudrab tashlash yoki Ctrl+V. Brauzerda EXIF bo'yicha buriladi va uzun tomoni 1600 px gacha kichraytiriladi. Rasm serverda saqlanmaydi.
  2. «Shunday o'qidimmi?»: o'qilgan matn KaTeX bilan ko'rsatiladi. O'quvchi tasdiqlaydi yoki tahrirlaydi. Rasmda boshqa masala bo'lsa, uning raqamini yozib qayta o'qitadi.
  3. «Masalani tushunaylik»: berilganlar, nima topilishi va mavzu (darsga havola).
  4. Mentor:
     - javob tekshiriladi; xato bo'lsa, to'g'ri javob aytilmaydi, faqat qaysi qadamni tekshirish kerakligi ko'rsatiladi;
     - 1–3-ishoralar, «Qayerdan boshlay?» va erkin savol;
     - to'liq yechim faqat 2 ta urinish yoki 3 ta ishoradan keyin ochiladi.
  5. Yechilgach: o'xshash masalalar (`/practice?skill=…&auto=1`), darsni takrorlash, yangi masala.
- **Backend:** `sat-api` → `action:"scan"` (`sat-api/scan.ts`).
  - `read`: rasmni faqat Gemini o'qiydi; avval tez lite modellar, keyin og'ir model zaxira sifatida.
  - `prep`: gpt-oss-120b masalani ikki marta mustaqil yechadi; natijalar mos kelmasa uchinchi marta yechadi, baribir mos kelmasa `unsure` belgisi qo'yiladi.
  - Javob AES-GCM bilan shifrlangan `seal` ichida brauzerga beriladi, ya'ni o'quvchi uni ko'ra olmaydi. `seal` masala matnining xeshiga bog'langan va 3 kun amal qiladi.
  - `coach`: hint, check, ask yoki reveal. MC javobi va son javoblar (kasr, o'nli kasr, SAT gridda yaxlitlash) kodda aniq tekshiriladi.
- **Limit:** rasm o'qish — 1 so'rov; Mentorning har bir javobi — 1 so'rov. Masalani yashirin yechish (read chiptasi bilan, 3 soat) va kodda aniqlangan to'g'ri javob bepul. Pro va admin cheklanmagan.
- **Sinov (jonli API):**
  - ekran skrinshoti, qiyshiq va shovqinli qog'oz surati (ikki masaladan keraklisini tanlash bilan), grafikli masala, pul va foizli SPR — hammasi to'g'ri o'qildi;
  - masalasiz rasm rad etildi;
  - «javobni ayting» iltimosiga Mentor javob bermadi, keyingi qadamni so'radi.
- UI: `satscholar/src/components/Scan.jsx`, `pages/scan.astro`, `site.css` (`.scn-*`). Chap panel va bosh sahifada «Rasmdan yordam» kartasi bor. Audit 360, 390 va 1440 px da 0.
- Hali sinalmagan: haqiqiy qo'lyozma suratlari. Egasi yuborsa, aniqlikni tekshiramiz.
- **Tuzatish (egasining telefon sinovidan, 18:05):**
  - O'quvchi to'g'ri oraliq natijani yubordi (γ = 45°, savol esa tomonni so'ragan). Tizim uni «xato» dedi, Mentor esa «45° bo'lishi kerak» deb o'ziga zid gapirdi.
    - Endi javob yechim qadamlaridagi son bilan mos kelsa (masalada berilgan sonlar bundan mustasno), «Oraliq natija to'g'ri» deb belgilanadi. Mentor savolda aynan nima so'ralganini eslatadi, bu urinish hisoblanmaydi.
    - «Xato» javoblarda Mentor o'quvchi topishi kerak bo'lgan hech qanday sonni yozmaydi.
  - Taqribiy javoblar (27,32 → 27,3) o'quvchi yozgan aniqlikkacha qabul qilinadi. «°», «cm», «≈» belgilari olib tashlanadi.
  - Bir xil javobni qayta yuborish so'rov sarflamaydi, faqat eslatma chiqadi.
  - Klaviatura: tizimning «decimal» klaviaturasi o'rniga Mashq bo'limidagi raqam klaviaturasi (a/b, −, nuqta). Javob ifoda bo'lsa, oddiy klaviaturaga o'tish mumkin. Telefon klaviaturasi ochiq bo'lganda pastki tablar yashiriladi (butun ilovada).
  - Asosiy sabab topildi: yechuvchi model LaTeX'ni bitta teskari chiziq bilan yozganda (`\circ`) JSON o'qilmay qolardi, shuning uchun trigonometriya masalalarida yashirin yechim tayyorlanmasdi. Endi `parseJson` buni to'g'rilaydi. Fikrlash uchun token zaxirasi ham oshirildi.


## 2026-12-11 (2) — Landing, About va FAQ yangilandi (hali main'ga qo'shilmagan)
- Tarmoq: `landing-yangilash-2026-12`. Egasi o'z ko'zi bilan ko'rmaguncha main'ga qo'shilmaydi.
- **Landing (`index.html`):**
  - Sarlavha, meta, OG va JSON-LD: Multilevel, IELTS, SAT, Telegram bot. «Asosiy darslar bepul».
  - Yangi bo'limlar: «Qanday boshlanadi» (3 qadam), «Imtihonlar» (Multilevel, IELTS mock, SAT), «Imkoniyatlar» (9 karta), «Narxlar va Pro» (Bepul / Pro, 149⭐ · 399⭐ · 1 290⭐, do'st taklifi), «Tez orada» qayta yozildi.
  - IELTS endi rost yoziladi: qisqartirilgan mock (L10 / R15 / W20 / S12 daqiqa), band-score taxminiy.
  - Raqamlar: 120 bosqich, 2 800+ tekshirilgan so'z, 3 imtihon, 0 reklama.
  - `?ref=` va `duel` parametrlari `localStorage.wd_ref_in` ga yoziladi va ilova havolalariga qo'shiladi. Ilova ularni hali hisobga olmaydi (alohida ish).
  - `track_pageview` landingga qaytarildi (22-avgustdan beri `/` yozilmagan edi).
  - Fraunces faqat italic 500 qoldi.
- **About:** «100% bepul» o'rniga «0 reklama, asosiy darslar bepul»; vaqt chizig'iga Sentabr–Dekabr bandi.
- **FAQ:** «WordDrop bepulmi?» javobi Pro'ni ochiq aytadi.
- `sitemap.xml` lastmod yangilandi.
- **Tuzatish 2 (egasining sinovi, 21:45 — «endless»):** ichma-ich kasrli masalada Mentor aylanib qoldi.
  - Sabablar:
    - Oraliq natijani topish uchun yechimdagi har qanday son (1, 2, 4) bilan solishtirilardi, shuning uchun noto'g'ri javoblar ham «Oraliq natija to'g'ri» deb chiqardi.
    - Oraliq javoblar urinish hisoblanmagani uchun to'liq yechim hech qachon ochilmasdi.
    - Mentor yechimning qaysi bosqichida turganini bilmasdi va bir qadamni qayta-qayta so'rardi.
  - Endi:
    - Oraliq javobni model yechim rejasi (raqamlangan qadamlar) bo'yicha baholaydi.
    - Har javobda rejada bir qadam oldinga yuriladi. Bir qadamda ikki marta adashilsa, o'sha qadam ochiq ko'rsatilib, keyingisiga o'tiladi.
    - Murabbiy javoblari «medium» darajadagi fikrlash bilan beriladi, chunki «low» darajada kasr hisoblarida ham adashardi.
    - To'liq yechim 4 ta urinish yoki savol, 2 ta xato yoki 3 ta ishoradan keyin ochiladi.
    - Masala matni katta kasrlar bilan chiqadi.
  - Deploy workflow: Supabase CLI versiyasi 3.6.0 ga qotirildi, chunki «latest» GitHub API cheklovi tufayli ikki marta yiqildi.
  - Yakuniy javob sizib chiqmasligi uchun tekshiruv qo'shildi. Mentor matnida yakuniy son (kasr, o'nli yoki LaTeX ko'rinishida) chiqsa, matn qayta yoziladi. Ikkinchi urinishda ham chiqsa, xavfsiz xabar beriladi va to'liq yechim ochiladi.
  - O'qish: ko'p qavatli kasrlarni Gemini modellari har safar boshqacha o'qiydi. Kuchli model (3.6-flash) bilan qayta o'qish ham sinaldi: u ham xato o'qidi va 30–40 soniya oldi, shuning uchun bu yo'ldan voz kechildi. Endi bunday masalada o'quvchiga «kasr chiziqlarini rasm bilan tekshiring» degan ogohlantirish chiqadi. Model JSON ichida o'ylab yozib yuborsa («Wait, let me…»), rasm qayta o'qiladi.
  - Sinov (jonli API, to'g'ri matn bilan): javoblar 1/8 → 4 → 1 → 2 → 1/2 → 4 → 1/4. Har to'g'ri oraliq javobdan keyin Mentor keyingi qadamga o'tdi, xatoda xatoni ko'rsatdi va 7-javobda masala yechildi. Aylanib qolish va yakuniy javobni aytish kuzatilmadi.
- **Javob klaviaturasi (egasi so'radi, 22:16):** `satscholar/src/components/MathPad.jsx`. Faqat /scan da ishlatiladi; Mashq bo'limidagi GridInput o'zgarmadi.
  - Telefonda ikki qatlam bor:
    - «123»: raqamlar, / × − + . ( ) √ π ; : va Tekshirish;
    - «f(x)»: x y ^ √ π ( ) [ ] ; < > ≤ ≥ = ° ∞ ± | , va Abc (tizim klaviaturasi).
  - Belgi kursor turgan joyga qo'yiladi (`inputMode="none"`). √ tugmasi «√()» qo'yadi va kursorni qavs ichiga o'tkazadi. Javob KaTeX bilan qanday ko'rinishi oldindan ko'rsatiladi (2√3, kasr, daraja).
  - Kompyuterda oddiy klaviatura bilan yoziladi, ustida maxsus belgilar qatori turadi.
  - Server (`scan.ts` `evalExpr`) 2√3, 3π, (1+√5)/2, 2^3, 1:4 va LaTeX javoblarni (`\frac{\sqrt3}{2}`) eval ishlatmasdan hisoblab solishtiradi. Masalan 3.464 ham 2√3 ga teng deb qabul qilinadi.
  - Oraliq [2;5), nuqta (1;−3) va tengsizlik x≥4 ko'rinishidagi javoblarni model belgilar izohi bilan solishtiradi.
  - «Tahrirlash» oynasiga formula tugmalari qo'shildi: Formula ($$), a/b, √, xⁿ, π, ≤, ≥, °, ∠, ×.

## 2026-12-12 — SAT: «Daftar» (/daftar) — 1-bosqich
Egasi so'radi: Notion yoki Notepad'ga o'xshash, lekin aqlli, interaktiv va internetsiz ham ishlaydigan shaxsiy matematika xotirasi. Formula, misol va chizmalar unutilmasin, istalgan formula bir zumda topilsin. Egasining tanlovi: «hisobga sinxron + offline», «atlas + o'z yozuvlarim», hamda takrorlash, masalani saqlash, chizma va Mentor.
- **Yozuv bloklari** (`components/daftar/Blocks.jsx`):
  - matn: # sarlavha, > eslatma, ro'yxat, $formula$, $$…$$;
  - katta formula (MathLive bilan vizual);
  - 2D grafik (to'liq grafik kalkulyator bilan tahrirlanadi);
  - **3D sirt** z = f(x, y) (`Surface3D.jsx`): kutubxonasiz canvas, barmoq bilan aylantiriladi, ikki barmoq bilan kattalashtiriladi, har burilishda ekranga sig'adi;
  - jadval (kataklarda formula yozish mumkin);
  - qo'lda chizma (5 rang, 3 qalinlik, katak fon, orqaga qaytarish);
  - masala (javob va yechim yashirin, o'zini sinash uchun).
  - `satcalc.js` ga `WDCalc.fxy()` qo'shildi (z = f(x, y) uchun). Mavjud kalkulyatorga ta'sir qilmaydi.
- **Formula atlasi** (`lib/atlas.js`): darslardagi har bo'lim va har darsning qisqa xulosasi, jami 319 sahifa. Atlas sahifasini «Daftarimga nusxalash» mumkin.
- **Qidiruv** (`lib/search.js`): internetsiz ishlaydi. So'z, formula (x^2, a^2+b^2, \frac), sinonim (pifagor ↔ pythagorean, sinus ↔ sin) va bitta harf xatosi («pifagr») bo'yicha topadi. Klaviaturada / yoki Ctrl+K bosilsa, qidiruv maydoniga o'tadi.
- **Takrorlash:** 1 → 3 → 7 → 21 → 60 kun oralig'ida. «Unutibman» desa, yozuv ertaga qaytadi va shu mashg'ulot oxirida yana bir marta chiqadi.
- **Eksport:** PNG (`html-to-image`, faqat woff2 shriftlar bilan) va PDF (chop etish uslubi).
- **Mentor:** `sat-api` → `action:"note"` (`note.ts`), rejimlari: explain, example, check. Javob yozuv oxiriga blok bo'lib qo'shiladi.
- **Rasmdan yordam → «Daftarga saqlash»:** masala, o'quvchining javobi, yechim va ishoralar saqlanadi, takrorlash yoqilgan holda.
- **Internetsiz ishlash:** `public/sw.js` (service worker).
  - Sahifalar avval tarmoqdan olinadi, bo'lmasa keshdan. /assets, /core va /vendor avval keshdan olinadi.
  - Daftar ochilganda KaTeX shriftlari, MathLive va PNG moduli oldindan keshlanadi.
  - Sinov: internet o'chiq holda yozuv ochildi, qidiruv ishladi, MathLive bilan yangi yozuv va 3D blok yaratildi.
- **Ma'lumotlar** (`lib/notes.js`):
  - yozuvlar IndexedDB'da saqlanadi;
  - ikki qurilmada bir yozuv o'zgarsa, oxirgi o'zgarish (rev) yutadi;
  - mehmon yozuvlari hisobga kirilganda shu hisobga o'tadi;
  - o'chirish boshqa qurilmalarga ham yetib boradi.
  - Sinxron uchun `sat_notes` migratsiyasi (`20261212_sat_notes.sql`) **egasining ruxsatini kutmoqda**. Ungacha yozuvlar faqat qurilmada saqlanadi va interfeysda «Shu qurilmada saqlanmoqda» deb ko'rsatiladi.
- Sinov: 360, 390 va 1440 px da audit 0. Tekshirilgan oqimlar:
  - namunadan yozuv yaratish;
  - har bir blok turini qo'shish va tahrirlash;
  - PNG yuklab olish;
  - qidiruv, atlasdan nusxalash, takrorlash;
  - internetsiz ishlash;
  - Rasmdan yordamdan saqlash.
- **Keyingi bosqichlar:**
  - 2 — «Konstruktor»: masala va test yig'ish, PNG, PDF va interaktiv HTML eksport;
  - 3 — «DNK» ko'prigi: HTML ichiga faqat shu testga natija yozadigan imzolangan kalit qo'yiladi va natija hisobga qaytadi.

## 2026-12-12 — Daftar 2-versiya (egasining bahosi: «0/10, tor, aralash, LaTeX emas»)
Egasining talablari: hammasi 100% LaTeX bo'lsin, joy keng va tartibli bo'lsin, istalgan formula, shu jumladan 3D, grafik bo'lib chiqsin va «belgi topilmadi» degan xabar bo'lmasin.
- **Matematik tahlilchi** `lib/mathx.js`:
  - LaTeX'ni AST'ga, AST'ni tezkor JS funksiyaga aylantiradi.
  - Qo'llab-quvvatlaydi: \frac, \sqrt[n], \log_b, sin^2 x, |x|, n!, giperbolik va teskari funksiyalar, erf, Γ, min/max/mod/gcd, yunon harflari, darajada ifodalangan burchak.
  - Notanish harf avtomatik parametrga aylanadi va slayder chiqadi. Notanish buyruq e'tiborsiz qoldiriladi, ya'ni xato chiqmaydi.
  - Qator turini o'zi aniqlaydi:
    - 3D: z=f(x,y), oshkormas sirt F(x,y,z)=0, parametrik egri (t), parametrik sirt (u,v), sferik ρ=f(θ,φ), silindrik r=f(θ,z), 3D nuqta;
    - 2D: funksiya, oshkormas egri, tengsizlik, qutb, parametrik;
    - boshqalar: parametr, funksiya ta'rifi, qiymat (kasr, ildiz va π ko'rinishida).
  - 2D grafik WDCalc'da chiziladi (`toCalcPlain` WDCalc'da yo'q funksiyalarni ekvivalentiga almashtiradi). 3D grafik o'zimizniki.
- **3D** `components/plot/Plot3D.jsx` (three.js, WebGL):
  - yorug'lik va chuqurlik bilan chiziladi; oshkormas sirtlar surface nets usulida (56³ to'r);
  - ko'p turdagi sirtlar va egrilar (trubka ko'rinishida);
  - o'q yozuvlari va sonlar KaTeX'da; z diapazoni avtomatik aniqlanadi;
  - faqat o'zgarganda chiziladi.
- **Grafik laboratoriyasi** `components/plot/GraphLab.jsx`:
  - har ifoda MathLive maydonida, ya'ni yozilayotganda ham LaTeX ko'rinishida bo'ladi;
  - turi belgisi, qiymati, parametr slayderlari va 12 ta LaTeX namunasi bor.
  - Alohida sahifa sifatida ham (/daftar?s=lab), yozuv ichidagi blok sifatida ham ishlaydi.
- **Yangi ish joyi** (`Daftar.jsx`):
  - Chap panelda: qidiruv, bo'limlar (Yozuvlar, Grafik laboratoriyasi, Formula atlasi, Takrorlash), ro'yxat (LaTeX ko'rinishi bilan) va atlas daraxti.
  - O'ngda: keng sahifa. Telefonda ro'yxat va sahifa navbat bilan ko'rsatiladi.
  - Bloklar ramkasiz turadi va bosilgan blok o'z joyida tahrirlanadi. Asboblar faqat sichqoncha ustida turganda yoki blok tanlanganda chiqadi. Bloklar orasiga qo'shish mumkin.
  - Matnga formula MathLive oynasi orqali qo'yiladi. Jadval kataklari, javob va variantlar ham MathLive'da yoziladi.
- Eski 1-versiya grafik va 3D bloklari avtomatik yangisiga o'tkaziladi (`upgrade`).
- **Sinov:** sfera, tor va spiral, giperboloid va parametrli sirt, sferik, Möbius, 2D (sinh, log₂, tengsizlik, qutb) va notanish belgilar — hammasi chizildi, sahifada xato yo'q. Audit 390 va 1440 px da 0.
- **Tuzatish (egasining skrinshoti, 01:46 — «LaTeX ❎»):** boshqa joydan (ChatGPT va hokazo) ko'chirilgan matnda formulalar `\( … \)` va `\[ … \]` ko'rinishida kelgan va xom holicha chiqib qolgan.
  - `normMath` (Blocks.jsx) ko'rsatishdan oldin `\(…\)`, `\[…\]`, qator o'rtasidagi `$$…$$`, `\begin{equation|align|gather}` va qatorga bo'linib qolgan `\(` ni bitta LaTeX ko'rinishiga keltiradi.
  - Qalin matn ichidagi formula (`**$z$**`) `\boldsymbol` bilan chiqadi, yulduzchalar ko'rinmaydi.
  - Sarlavha maydoni endi qatorga o'tadi, ya'ni uzun sarlavha telefonda kesilmaydi.
  - Bu tuzatish ilgari saqlangan yozuvlarga ham avtomatik ta'sir qiladi.
- **2026-12-12 02:08 — `sat_notes` migratsiyasi qo'llandi** (egasining ruxsati bilan: «Ha tushiring»).
  - RLS siyosatlarida `(select auth.uid())` ishlatildi (tezroq ishlaydi).
  - Tranzaksiya ichida tekshirildi va oxirida orqaga qaytarildi:
    - eskiroq rev yangi rev ustidan yozilmaydi (100 → 50 bo'lsa o'zgarmaydi, 200 bo'lsa yangilanadi);
    - boshqa foydalanuvchi yozuvni ko'rmaydi (0 ta).
  - Advisor faqat «anonim hisoblar ham kira oladi» degan INFO berdi. Bu kutilgan holat: anonim hisob ham faqat o'z yozuvlarini ko'radi.
- **HTML eksport (egasi: «Nimaga HTML yuklash yo'q?»):** yozuv sahifasida «HTML» tugmasi bor. U bitta mustaqil .html fayl yaratadi (taxminan 1,3 MB), fayl internetsiz ochiladi va tashqi manzillarga murojaat qilmaydi.
  - Formulalar KaTeX'da, shriftlar faylga base64 ko'rinishida joylangan (faqat woff2).
  - Grafiklar jonli ishlaydi:
    - 3D sahna aylantiriladi va kattalashtiriladi; uning ko'rsatgichi `public/export/viewer.js` esbuild bilan Preact, three.js va mathx'dan quriladi;
    - 2D grafik WDCalc'da suriladi;
    - JavaScript o'chiq bo'lsa, grafikning rasm nusxasi ko'rinadi.
  - Grafik ustida formulalar LaTeX ko'rinishida, rangli belgilar bilan chiqadi.
  - Masala blokida variant tanlanadi, «Tekshirish» bosilsa to'g'ri va xato javob belgilanadi va yechim ochiladi.
  - Build: `npm run build` endi `scripts/build-export.mjs` ni ham ishga tushiradi. viewer.js gitga kiritilmaydi; service worker uni keshlaydi, shuning uchun eksport internetsiz ham ishlaydi.
  - Sinov: fayl internetsiz va har qanday tarmoq so'rovi bloklangan holda ochildi. 2 ta jonli grafik ishladi, 24 ta formula LaTeX'da chiqdi, masala tekshiruvi ishladi, xato yo'q.
  - Qo'shimcha: tor ekranda 3D kamera biroz uzoqlashadi va o'q sonlari kamroq ko'rsatiladi, shuning uchun yozuvlar kesilmaydi va bir-biriga yopishmaydi.

## 2026-12-12 — Daftar fayllarini Drop AI bot orqali olish (egasi: «PDF/PNG/HTML ni Drop AI bot orqali ham olish mumkin bo'lsin»)
- **Daftar → bot.** Yozuv sahifasida ikkita menyu bor:
  - «Yuklab olish»: PNG, PDF, interaktiv HTML, chop etish;
  - «Botga»: PNG, PDF, HTML.
  - PDF endi haqiqiy fayl (jsPDF, A4). Uzun yozuv sahifalarga bo'linadi va kesish joyi bo'sh qatorga to'g'ri keladi, shuning uchun matn qatori o'rtasidan kesilmaydi.
  - PNG va PDF'da KaTeX shriftlari aniq og'irligi bilan joylanadi (`fontEmbedCSS`), oldin formulalar qalin chiqib qolardi. Grafik yonidagi formulalar ro'yxati ham rasmga tushadi.
- **Server:** `sat-api` multipart so'rovni qabul qiladi (`action=tg-send`, `tg.ts`).
  - Fayl foydalanuvchining ulangan chatiga (`wd_tg_chats.user_id`) `sendDocument` bilan yuboriladi. Xabarda sarlavha bo'ladi va «Daftarda ochish» tugmasi qo'shiladi.
  - Hisob ulanmagan yoki bot bloklangan bo'lsa, bir martalik `wd_tg_codes` kodi yaratiladi va Daftar «Botni ochib ulash» tugmasini ko'rsatadi. Bu ulash botdagi mavjud /start <kod> oqimi orqali ishlaydi.
  - Cheklovlar: kuniga 40 ta fayl, bitta fayl 20 MB gacha.
- **Bot → Daftar.**
  - `/daftar` buyrug'i va asosiy menyudagi «SAT Daftar» tugmasi `sat_notes` dan oxirgi 8 ta yozuvni ko'rsatadi.
  - Yozuv tanlansa, PNG, PDF va HTML tugmalari chiqadi. Ular Daftarni Telegram Mini App sifatida ochadi (`?n=<id>&send=png|pdf|html`).
  - Daftar `tg_login` (initData) orqali avtomatik kiradi, yozuvlarni tortib oladi, faylni yasab shu chatga yuboradi va o'zi yopiladi.
  - Fayl serverda emas, brauzerda yasaladi: formula, 3D va 2D grafikni to'g'ri chizish uchun brauzer kerak.
- Sinov: lokal sinovda PDF, PNG va HTML yuklab olindi (PDF ichini tekshirdim). Hisobga kirilmagan holda bot xabari to'g'ri chiqdi. Audit 0.

## 2026-12-13 — Adabiyot: iqtibos rasmi (egasi: «o'qish vaqtida yoqqan jumlani estetik iqtibos qilib PNG, hikoya, Drop AI bot orqali ulashish»)
- **O'quvchi (`lit.v115.js` → `lit.v116.js`).** Matn belgilansa, pastda «Iqtibos rasmi» tugmasi chiqadi.
  - Tanlov xatboshi va belgi o'rni bo'yicha olinadi. Faqat inglizcha matn olinadi, so'z o'rtasidan kesilgan bo'lsa so'z to'liq olinadi.
  - Belgilash paytida so'z oynasi ochilmaydi.
- **`quote.v1.js` (yangi, kerak bo'lganda yuklanadi).** 10 ta uslub, egasi yuborgan namunalar asosida:
  - Oddiy, Portret, Kitobxon, Marker, She'r, Parcha, Maktub, Sahifa;
  - Kitob · marker va Kitob · qalam: o'qilayotgan joyning o'zi, atrofdagi matn bilan, sahifa raqami taxminiy.
  - Shriftlar namunadagilarga mos: Tinos (Times), Gelasio (Georgia), Arimo (Arial), Libre Baskerville, Sorts Mill Goudy, Source Serif 4, EB Garamond.
  - Matn uzunligiga qarab uslublar saralanadi, birinchi 3 tasiga «Tavsiya» belgisi qo'yiladi.
  - Matn sig'magan uslub ko'rsatilmaydi: shrift kichrayadi yoki rasm bo'yi uzayadi, shuning uchun kesilish bo'lmaydi.
  - Rasmda faqat inglizcha matn, muallif va asar (xohlasa bob) yoziladi, ilova nomi yozilmaydi. O'quv nashrlarida asar nomidan keyin «(retold)» qo'shiladi.
- **Ulashish:**
  - PNG yuklab olish. Telegram ichida yuklash `downloadFile` orqali, eski versiyada rasm botga yuboriladi.
  - «Drop AI'ga»: PNG fayl to'liq sifatda yuboriladi.
  - «Hikoyaga»: 1080×1920 rasm. Telegram'da `shareToStory`, boshqa joyda tizim ulashish oynasi orqali.
  - Tizimning «Ulashish» oynasi.
- **Server:**
  - Yangi `lit-share` funksiyasi (`send` — bot, `upload` — ochiq havola), v1, verify_jwt=false, hisob tekshiruvi funksiya ichida.
  - Yangi ochiq `quote-cards` papkasi (8 MB, faqat png va jpeg) — migratsiya `20261213010000_quote_cards_bucket.sql`.
  - Cheklovlar: kuniga 40 ta yuborish va 60 ta joylash.
- Sinov: Chrome'da 390 px ekranda Castle, Notes from Underground va The Stranger kitoblarida qisqa (7 so'z), o'rtacha (28 so'z) va uzun (116 so'z) tanlovlar sinaldi. Hamma uslub va hikoya rasmi chizildi, xato chiqmadi. lit-share funksiyasi javob bermoqda.

## 2026-12-13 — Iqtibos rasmi v2: haqiqiy kitob ko'rinishi va qo'lda chizilgan belgilar (egasi: «3D yuza, haqiqiy kitob atmosferasi; marker va qalam belgilari inson xatolari bilan»)
- `quote.v1.js` → `quote.v2.js`, `lit.v116.js` → `lit.v117.js` (yangi modul nomi uchun).
- **Kitob sahifasi (Kitob · marker, Kitob · qalam):** sahifa avval tekis chiziladi, keyin varaq egiladi.
  - Muqova tomonga yaqinlashgan sari matn siqiladi va qatorlar silliq egiladi.
  - Muqova orasida chuqur soya, egilgan joyda yengil yaltirash, notekis yorug'lik, pastki qismi va burchaklari biroz qoraygan.
  - Varaq biroz qiyshaygan, kamera xiraligi va qog'oz donadorligi bor.
  - Toq sahifada muqova chapda, juft sahifada o'ngda.
- **«Sahifa» (kulrang) uslubi:** muqova soyasisiz, yengil fotosurat ko'rinishi.
- **Marker (kartada ham, sahifada ham):** qo'lda chizilgandek.
  - Uchi qiya, yuqori va pastki qirrasi notekis, chiziq qator bo'ylab og'adi.
  - Ba'zan kech boshlanadi yoki so'zdan oshib ketadi.
  - Ikki marta o'tilgan joy to'qroq, boshida siyoh yig'iladi, ichida quruq marker izi bor.
- **Qalam:**
  - Tagiga chizilgan chiziq egri va titroq, qalinligi bosimga qarab o'zgaradi, oxiri ingichkalashadi, ba'zan ikki marta o'tilgan.
  - Qavslarning burchaklari va ilmoqlari har xil uzunlikda, vertikal chizig'i egilgan.
- **Tezlik:** orqa sahifadan ko'rinadigan matn endi kichik o'lchamda bir marta chizilib, keyin kattalashtiriladi. «Kitob · qalam» uslubini chizish 7 soniyadan 0,3 soniyaga tushdi.
- **Hikoya rasmi (kitob sahifasi):** sahifa stol rangidagi fonda, soyasi bilan.
- Sinov: Chrome'da 390 px ekranda The Castle, Notes from Underground va The Stranger kitoblarida sinaldi. Barcha uslublar va hikoya rasmi chizildi, xato chiqmadi.

## 2026-12-13 — Iqtibos rasmi v3: haqiqiy sahifa raqami (egasi: «hammasiga 46 ko'rsatadi»)
- `quote.v2.js` → `quote.v3.js`, `lit.v117.js` → `lit.v118.js`.
- **Muammo:** sahifa raqami so'z sonidan taxminiy hisoblanardi (300 so'z = 1 sahifa). Shuning uchun bir bobdagi iqtiboslarga deyarli doim bir xil raqam chiqardi.
- **Endi:**
  - Bob rasmdagi shrift va qator o'lchamida to'liq qatorlarga bo'linadi va sahifalarga ajratiladi. 1-sahifada bob raqami turadi, shuning uchun unda qatorlar kamroq.
  - Rasmda tanlangan joy tushgan haqiqiy sahifa chiqadi, sahifa boshi va oxiri ham kitobdagidek.
  - Oldingi boblarning har biri yangi sahifadan boshlanadi. Ularning sahifa soni bob so'zlaridan hisoblanadi, sahifaga sig'adigan so'z soni shu bobning o'zidan o'lchanadi.
  - Kitob boshida 2 ta sahifa (sarlavha va nashr ma'lumoti) bor deb olinadi, shuning uchun 1-bob 3-sahifadan boshlanadi.
  - Tanlov ikki sahifaga bo'linib qolsa, butun tanlov bir sahifaga sig'adigan qilib joylanadi, raqami esa tanlov boshlangan sahifaniki bo'ladi.
- Sinov: The Castle 3-bobi 29-sahifadan boshlandi, bob o'rtasidagi iqtibos 34-sahifaga tushdi. Bob ichida raqam 3, 5, 8, 11, 14 bo'lib o'sib bordi, xato chiqmadi.

## 2026-12-13 — Yangi asar: Albert Camus, «The Fall» (o'quv nashri) (egasi: «The Fall'ni to'laqonli qo'shing, retold bo'lsa ham»)
- `content/adabiyot/camus-the-fall.json` qo'shildi:
  - o'quv nashri (`edition: study`, chunki asar hali mualliflik huquqi bilan himoyalangan), daraja B2–C1;
  - 6 bob (romandagi 6 kun), 57 xatboshi, taxminan 5 500 so'z;
  - Klamans ovozidagi to'liq qayta hikoya, jumlalar bizniki;
  - har bir xatboshining o'zbekcha tarjimasi;
  - har bobda 8 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va tahlil.
- Meta: asar tavsifi, nega o'qish kerakligi, muallif haqida, 5 ta qahramon, 6 ta mavzu, nashr izohi va ogohlantirish (ko'prikdagi o'z joniga qasd voqeasi, ichkilik).
- Muqova: egasi yuborgan rasm (Vintage International nashri dizayni), `fronted/lit-covers/camus-the-fall.v1.jpg` / `.webp`, o'lchami 600×925.
- 1-bob bepul, `sort` = 11.
- `lit-sync` orqali bazaga yozildi.
- Sinov: o'quvchi va iqtibos rasmi lokal sinovda ochildi, xato chiqmadi.

## 2026-12-13 — Yangi asar: Albert Camus, «The Plague» (o'quv nashri) + iqtibos rasmi v4 (egasi: «The Plague'ni to'liq yozing, bir nechta haqiqiy mashhur jumlalar bilan»)
- `content/adabiyot/camus-the-plague.json` qo'shildi:
  - o'quv nashri (`edition: study`), daraja B2–C1;
  - romanning 5 qismi 10 bobda, 81 xatboshi, taxminan 7 650 so'z;
  - xronika ohangida to'liq qayta hikoya, har xatboshining o'zbekcha tarjimasi;
  - har bobda 8 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va tahlil.
- **9 ta haqiqiy iqtibos** (Stuart Gilbert tarjimasi, 1948), har biri 13 so'zdan oshmaydi va qo'shtirnoq ichida:
  - Paneluning «Calamity has come on you…» jumlasi;
  - Granning «One fine morning in the month of May»;
  - Riyoning «common decency» haqidagi jumlasi;
  - Rambertning «shameful to be happy by oneself»;
  - Taruning «each of us has the plague within him» va «Can one be a saint without God?»;
  - Riyoning «What interests me is being a man.»;
  - yakundagi «more things to admire…» va «the plague bacillus never dies…».
- Bu iqtiboslar nashr izohida ko'rsatilgan. Oxirgi bobning yakuniy xatboshilari asl matndan uzoqlashtirib, o'z so'zlarimiz bilan yozildi.
- Meta: 8 ta qahramon, 6 ta mavzu, ogohlantirish (epidemiya, bolaning o'limi, o'z joniga qasdga urinish, qatl).
- Muqova: egasi yuborgan rasm (Vintage International), `camus-the-plague.v1.jpg` / `.webp`, o'lchami 600×931.
- **Iqtibos rasmi v4** (`quote.v3.js` → `quote.v4.js`, `lit.v118.js` → `lit.v119.js`): tanlovda ichki iqtibosning faqat bir qo'shtirnog'i qolsa, juft bo'lmagan qo'shtirnoq olib tashlanadi. Avval rasmda yopilmagan qo'shtirnoq chiqib qolardi.
- Sinov: o'quvchi va iqtibos rasmi lokal sinovda xatosiz ishladi.

## 2026-12-13 — Yangi asar: Herman Melville, «Bartleby, the Scrivener» (to'liq matn) + iqtibos rasmi v5 (egasi: «Bartleby'dan boshlaylik, full yozing»)
- `content/adabiyot/melville-bartleby.json` qo'shildi:
  - to'liq asl matn (`edition: full`, 1853, jamoat mulki), manba Project Gutenberg #11231 (1856-yilgi «The Piazza Tales» nashri);
  - 251 xatboshi, 14 455 so'z;
  - asar boblarga bo'linmagan, shuning uchun hikoyaning burilishlari bo'yicha 9 bobga ajratildi, bob nomlari bizniki;
  - har bir xatboshining o'zbekcha tarjimasi qo'lda qilingan (o'zbekcha va inglizcha hajm nisbati har bobda 1,00–1,07);
  - kalit ibora izchil tarjima qilingan: «I would prefer not to» — «Qilmaslikni afzal ko'rardim»;
  - har bobda 8–9 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va tahlil.
- Meta: 6 ta qahramon, 6 ta mavzu, muallif haqida, ogohlantirish (yolg'izlik, qamoq, qahramonning o'limi).
- Muqova: egasi yuborgan rasm (Melville House «The Art of the Novella»), `melville-bartleby.v1.jpg` / `.webp`, o'lchami 600×840.
- **Iqtibos rasmi v5** (`quote.v4.js` → `quote.v5.js`, `lit.v119.js` → `lit.v120.js`):
  - belgilangan dialog qatoridagi ichki qo'shtirnoqlar “…” → ‘…’ ga aylanadi (kitob qoidasi). Avval ““I would prefer not to,” said he.” kabi qo'shtirnoq ikki marta chiqardi;
  - iqtibos oxirida qolgan vergul, nuqtali vergul va tire olib tashlanadi.
- Sinov: o'quvchi va iqtibos rasmi lokal sinovda xatosiz ishladi.

## 2026-12-13 — Yangi asar: Aldous Huxley, «Brave New World» (o'quv nashri) (egasi: «iloji boricha mashhur jumla va dialoglarni as-is qiling»)
- `content/adabiyot/huxley-brave-new-world.json` qo'shildi:
  - o'quv nashri, chunki asar O'zbekistonda 2033-yil oxirigacha himoyada (Haksli 1963-yilda vafot etgan), daraja B2–C1;
  - romanning 18 bobi 12 bobda, 96 xatboshi, taxminan 7 950 so'z;
  - sahnalar dialog shaklida, lekin jumlalar bizniki;
  - har xatboshining o'zbekcha tarjimasi, har bobda lug'at, 3 ta savol, qisqacha mazmun va tahlil.
- **Asl iqtiboslar:** Hakslining 13 ta eng mashhur qisqa jumlasi aynan keltirilgan, ro'yxati `edition_uz`da. Yana bir nechta qisqa ibora bor, ularning eng uzuni 11 so'z.
  - Uzun dialoglar aynan ko'chirilmadi: tekshiruvda 15 so'zdan uzun chiqib qolgan 3 ta jumla o'z so'zlarimiz bilan qayta yozildi.
  - Jonning Shekspir satrlari (jamoat mulki) to'liq berilgan: «O brave new world…», «Remorseless, treacherous…», «Impudent strumpet!», «The wren goes to't…».
- Meta: 8 ta qahramon, 6 ta mavzu, ogohlantirish (soma, bolalarga elektr toki, o'zini jazolash, onaning o'limi, yakunda o'z joniga qasd). Oxirgi bobda bu voqea usul tafsilotlarisiz beriladi.
- Muqova: egasi yuborgan rasm, `huxley-brave-new-world.v1.jpg` / `.webp`, o'lchami 600×847.
- Sinov: o'quvchi va iqtibos rasmi lokal sinovda xatosiz ishladi.

## 2026-12-13 — Yangi asar: George Orwell, «Nineteen Eighty-Four» (to'liq matn) (egasi: «1984 distopik full asarini qo'shing»)
- `content/adabiyot/orwell-1984.json` qo'shildi:
  - to'liq nashr, chunki asar jamoat mulki (Oruell 1950-yilda vafot etgan), daraja B2–C1;
  - matn Project Gutenberg Australia #0100021 nashridan olindi, jami 104 525 so'z;
  - 26 bob: 1-qismda 8 ta, 2-qismda 11 ta, 3-qismda 6 ta, oxirida Ilova;
  - asl 2.9-bob ikkiga bo'lindi (Goldsteyn KITOBINING ikki qismi). Manbada sarlavhasi tushib qolgan asl 10-bob («Sizlar o'liksizlar») alohida bob qilindi.
  - qo'sh chiziqlar (`--`) tire (`—`) bilan almashtirildi.
- **Tarjima:**
  - 1-bobning 48 ta xatboshisi qo'lda tarjima qilindi; bu bob bepul.
  - Qolgan boblarda `uz` hozircha bo'sh, ularni `lit-tr` o'qish paytida avtomatik tarjima qiladi va keshlaydi.
  - Qolgan boblarni keyingi sessiyalarda qo'lda tarjima qilish rejalashtirilgan.
  - Atamalar: Katta Og'a, Fikr politsiyasi, Yangitil, INGSOTS, ikkifikr, fikrjinoyat, Ikki daqiqalik Nafrat, Birodarlik, KITOB, «bug'latildi».
- Har bobda lug'at, 3 ta savol, qisqacha mazmun va tahlil bor. Meta: 9 ta qahramon, 7 ta mavzu, ogohlantirish (qiynoq, 101-xona va boshqalar).
- Muqova: egasi yuborgan rasm, `orwell-1984.v1.jpg` / `.webp`, o'lchami 600×957.
- Sinov: o'quvchi va iqtibos rasmi lokal sinovda xatosiz ishladi, sahifa raqamlari to'g'ri.

## 2026-12-13 — Avtomatik tarjima uchun asar qo'llanmasi (egasi: «AIga eng qiyin jumla va so'zlarni maxsus tushuntirib, vaqt va tokendan yutish mumkinmi?»)
- Yangi ustun: `wd_lit_works.tr` (jsonb). Migratsiya: `20261213020000_lit_works_tr.sql`. Katalog so'roviga kirmaydi, ilovaga ortiqcha yuk tushmaydi.
- Asar JSON'ida yangi `tr` maydoni bor, uning tarkibi:
  - `v` — qo'llanma versiyasi;
  - `style` — uslub qoidalari: «» bilan dialog, sen/siz, prollar shevasi, bosh harflar, qo'shiqlar;
  - `terms` — `[en, uz]` atamalar;
  - `lines` — mashhur jumlalarning qat'iy tarjimasi;
  - `ch` — bob indeksi bo'yicha qisqa izoh.
- `lit-sync` (v3) `tr`ni bazaga yozadi.
- `lit-tr` (v6) qo'llanmani tizim promptiga qo'shadi. Tokenni tejash uchun faqat shu so'rovdagi xatboshilarda uchraydigan atama va jumlalar yuboriladi.
  - Bosh harfli atamalar katta-kichik harfga qarab tekshiriladi: `Times` «three times»ga mos kelmaydi.
- Kesh: `tr.v` hash'ga `/gN` qo'shimchasi bo'lib qo'shiladi. Qo'llanma yangilansa (v oshirilsa), o'sha asarning eski avtomatik tarjimalari qayta tarjima qilinadi. `tr`siz asarlarning keshi o'zgarmaydi.
- «1984» uchun qo'llanma yozildi:
  - 98 atama (v2: Uinston, Smit, asboblar qo'shildi), 1-bobdagi qo'lda tarjimaga mos;
  - 24 mashhur jumla;
  - 8 bob uchun izoh: KITOB, qamoq, so'roq, Ilova va boshqalar.
- «1984» meta'sida «Birinchi havo bazasi» «Birinchi Aerodrom» deb tuzatildi (1-bob tarjimasiga moslab).
- `lit-tr` (v8): avtomatik tarjimadagi ‘ ’ ʻ ʼ belgilari oddiy apostrofga almashtiriladi. Jonli sinovda (3.2-bob) dialoglar «» ichida chiqdi; topilgan kamchiliklar (Winston, needle) qo'llanmaning v2 versiyasida tuzatildi.
- Qo'llanma v3 (101 atama):
  - atamalardan qavslar olib tashlandi, chunki model ularni matnga ko'chirib qo'yayotgan edi;
  - ter, ikki qo'shuv ikki va idiomalar qoidasi qo'shildi («How can I help it?» va boshqalar).
- Jonli sinovda (3.2-bob, 6 ta xatboshi) atamalar, «sen/siz» murojaati, «» va apostrof to'g'ri chiqdi. Sinov paytida bob vaqtincha bepul qilingan edi, keyin yana pullik holatiga qaytarildi.

## 2026-12-13 — Yangi asar: Albert Camus, «The Rebel» (o'quv nashri) (egasi: «The Stranger kabi, The Fall kabi to'laqonli o'quv nashri qilib qo'shing, lekin chala emas»)
- `content/adabiyot/camus-the-rebel.json` qo'shildi:
  - o'quv nashri (`edition: study`, chunki asar hali mualliflik huquqi bilan himoyalangan), daraja B2–C1;
  - 28 bob, 205 xatboshi, taxminan 15 700 so'z: kirish bobi, Kirish (mantiqiy jinoyat), Birinchi qism (isyonkor), Ikkinchi qism (metafizik isyon: Qobil, Sad, dendilar, Ivan Karamazov, Shtirner, Nitsshe, Lotreamon, syurrealizm, nigilizm va tarix), Uchinchi qism (tarixiy isyon: qirolqotillar, Terror, Hegel, rus terrorchilari, Kalyayev, fashizm, Marks, isyon va inqilob), To'rtinchi qism (isyon va san'at, roman, uslub), Beshinchi qism (tushlik tafakkuri, me'yor, nigilizmdan narida) va xotima (Sartr bilan janjal, meros, savollar) — hech bir bo'lim tushib qolmagan;
  - matn to'liq bizning qayta bayonimiz, faqat bir necha juda qisqa iqtibos; egasi yuborgan tarjima fayli ilovaga qo'yilmadi, faqat bizning matnimiz unga o'xshab qolmaganini tekshirish uchun ishlatildi (7 so'zli takrorlar qidirildi va qayta yozildi);
  - har bir xatboshining o'zbekcha tarjimasi; har bobda 8 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va izoh.
- Meta: asar tavsifi, nega o'qish kerakligi, muallif haqida, 11 ta siymo, 6 ta mavzu, nashr izohi va ogohlantirish (qotillik, terror, qatllar, lagerlar, shafqatsizlik, o'z joniga qasd).
- Muqova: egasi yuborgan rasm (Vintage International nashri dizayni), `fronted/lit-covers/camus-the-rebel.v1.jpg` / `.webp`, o'lchami 600×930.
- 1-bob bepul, `sort` = 11.
- `lit-sync` orqali bazaga yozildi.

## 2026-12-13 — Yangi asar: Albert Camus, «Exile and the Kingdom» (o'quv nashri) (egasi: «keyingi asari Exile and The Kingdom asarini ham full qo'shing hozirgi kabi»)
- `content/adabiyot/camus-exile-and-the-kingdom.json` qo'shildi:
  - o'quv nashri (`edition: study`, chunki asar hali mualliflik huquqi bilan himoyalangan), daraja B2–C1;
  - to'plamdagi oltita hikoyaning hammasi, har biri ikki bobda — 12 bob, 92 xatboshi, taxminan 8 700 so'z: «Xiyonatkor ayol», «Murtad yoki chalkash aql», «Jim qolganlar», «Mehmon», «Iona yoki ishdagi rassom», «O'sayotgan tosh» — boshidan oxirigacha, hech bir hikoya tushib qolmagan;
  - matn to'liq bizning qayta hikoyamiz; O'Brien va Cosman tarjimalaridan matn olinmagan, tarjimadagi mashhur jumlalarga o'xshab qolgan joylar qayta yozildi;
  - har bir xatboshining o'zbekcha tarjimasi; har bobda 8 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va izoh.
- Meta: asar tavsifi, nega o'qish kerakligi, muallif haqida, 11 ta qahramon, 6 ta mavzu, nashr izohi va ogohlantirish (qotillik, mayib qilish, shafqatsiz marosimlar, bolaning kasalligi, xiyonat, mustamlakachilik).
- `part` = null (hikoya nomi bob sarlavhasida), shuning uchun mundarijada «N-qism» sarlavhalari chiqmaydi.
- Janr: «Hikoyalar» (yangi filtr), «Ekzistensializm», «Klassika».
- Muqova: egasi yuborgan rasm (Vintage International nashri, Carol Cosman tarjimasi dizayni), `fronted/lit-covers/camus-exile-and-the-kingdom.v1.jpg` / `.webp`, o'lchami 600×926.
- 1-bob bepul, `sort` = 11.
- `lit-sync` orqali bazaga yozildi.

## 2026-12-13 — Yangi asar: Albert Camus, «Caligula and Three Other Plays» (o'quv nashri) + iqtibosda pyesa nomi (egasi: «Caligula va uchta sahnalarini yozing, The Misunderstanding ham bo'lsin, iqtibos'ni nusxa olish vaqtida har bir pyesaning nomi pastda tursin, umumiy emas»)
- `content/adabiyot/camus-caligula-and-three-other-plays.json` qo'shildi:
  - o'quv nashri (`edition: study`, chunki pyesalar hali mualliflik huquqi bilan himoyalangan), daraja B2–C1;
  - to'rtta pyesaning hammasi, parda-parda: «Caligula» (4 bob), «The Misunderstanding» (3 bob), «The State of Siege» (3 bob), «The Just Assassins» (5 bob) — 15 bob, 135 xatboshi, taxminan 12 200 so'z;
  - matn to'liq bizning qayta hikoyamiz (sahnalar hikoya qilib berilgan); Gilbert, Jones va Bloom tarjimalaridan matn olinmagan;
  - har bir xatboshining o'zbekcha tarjimasi; har bobda 8 ta lug'at so'zi, 3 ta savol, qisqacha mazmun va izoh.
- Har bobning `part` maydoni — pyesa nomi (matn). Shu sababli mundarija pyesalar bo'yicha guruhlanadi va bob sarlavhasida «Caligula · 2-bob» chiqadi.
- `lit.v120.js` → `lit.v121.js`: `part` raqam bo'lmasa (asar nomi bo'lsa), mundarijada «N-qism» o'rniga shu nom yoziladi; iqtibos rasmi ostida to'plam nomi o'rniga pyesa nomi, «Bob bilan» rejimida esa pyesa ichidagi bob raqami chiqadi (masalan, «The Misunderstanding (retold), Chapter 2»). Raqamli `part`li va `part`siz asarlarda hech narsa o'zgarmaydi. `lit-sync` o'zgarmadi (`part` toc'ga avvaldan yoziladi).
- Meta: tavsif, nega o'qish kerakligi, muallif haqida, 15 ta qahramon, 6 ta mavzu, nashr izohi va ogohlantirish (qotillik, qatl, terror, epidemiya, o'z joniga qasd, xo'rlash).
- Janr: «Pyesalar» (yangi filtr), «Ekzistensializm», «Klassika».
- Muqova: egasi yuborgan rasm (Vintage International nashri, Ryan Bloom tarjimasi dizayni), `fronted/lit-covers/camus-caligula-and-three-other-plays.v1.jpg` / `.webp`, o'lchami 600×925.
- 1-bob bepul, `sort` = 11.
- `lit-sync` orqali bazaga yozildi.

## 2026-12-13 — Yangi asar: Franz Kafka, «The Trial» / «Jarayon» (to'liq matn) (egasi: «Endi Frans Kafka'ning The Trial asarini full qo'shing, chunki uning mualliflik huquqi yo'q, jamoat mulki»)
- `content/adabiyot/kafka-the-trial.json` qo'shildi:
  - to'liq matn (`edition: full`), daraja B2–C1; Kafka 1924-yilda vafot etgan, nemischa asl matn jamoat mulki;
  - inglizcha tarjimalar tekshirildi: David Wyllie tarjimasi (Project Gutenberg #7849) «Copyrighted» deb belgilangan, Muirlar tarjimasi (1937) ham himoyada. Shuning uchun inglizcha matn — WordDrop'ning nemischa asl nusxadan yangi tarjimasi («The Castle» va «Metamorphosis» kabi), o'zbekcha parallel tarjima ham WordDrop'niki;
  - nemischa manba: GitHub'dagi Kafka_topic_modeling korpusi (`data/raw_chunks/der_prozess_01..29`, Projekt Gutenberg-DE matni). Diqqat: korpusdagi 29-bo'lak 20-bo'lakdan keyin keladi (Titorelli bilan suhbatning davomi, 7-bob oxiri);
  - Brodning 1925-yilgi tartibida 10 bob, 579 xatboshi, taxminan 80 900 so'z EN + to'liq UZ; matn qisqartirilmagan, faqat uzun xatboshilar bo'lingan. Kafkaning tugallanmagan parchalari kiritilmagan;
  - har bobda 8 ta lug'at so'zi, 3 ta savol (7-bobda 4 ta), qisqacha mazmun va izoh; meta: tavsif, muallif, nashr izohi, manba, 10 qahramon, 5 mavzu, ogohlantirish (qatl sahnasi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/kafka-the-trial.v1.jpg` / `.webp`, o'lchami 600×799.
- 1-bob bepul, `sort` = 16. Janr: «Roman», «Klassika», «Ekzistensializm».
- `lit-sync` orqali bazaga yozildi.

## 2026-12-14 — Kitob javoni: rangli shisha tokchalar va 3D ochiladigan kitob (egasi: «Endi yangilang, worddropda»)
- `lit.v121.js` → `lit.v122.js` (`app.html` yangilandi). Egasi namunada (claude.ai artifakt, v15) ma'qullagan javon jonli Adabiyot bo'limiga ko'chirildi; ma'lumot avvalgidek `wd_lit_works`dan olinadi, namunadagi parchalar ishlatilmadi.
- Javon: kitoblar to'rt toifada (Ekzistensializm, Antiutopiya, Klassik nasr, Falsafa), har toifaning o'z rangidagi shisha tokchasi (vintli), gorizontal aylantiriladi, chap/o'ng tugmalari bor. Filtr chiplari endi janr emas, shu toifalar. Yangi asar ro'yxatda bo'lmasa, toifa janriga qarab tanlanadi (`catOf`).
- Kitobga bosilganda qimirlaydi va «3 marta tez bosing» maslahati chiqadi; 3 marta tez bosilganda kitob javondan 3D shaklda chiqib, markazda ochiladi (qattiq mato muqova, sarlavha sahifasi, ikki varaq ag'dariladi, toifaga qarab mato xatcho'p lentasi tebranadi), so'ng boblar sahifasiga o'tadi. Klaviaturada Enter/Space darhol ochadi. Orqaga qaytilganda kitob javondagi joyiga uchib tushadi; javondagi aylantirish joyi saqlanadi.
- Tovushlar (kitobga tegish, sirg'alib chiqish, muqova, varaq shitirlashi, yopilish, joyiga tushish) Web Audio'da shovqindan yasaladi, fayl yuklanmaydi; tepadagi karnay tugmasi bilan o'chiriladi (`wd_lit_snd`).
- Boblar sahifasi namunadagi dizaynda: xira muqova foni, muallif, sarlavha, o'zbekcha nom, 4 ta ko'rsatkich (bob, o'qish vaqti, daraja, yil), asar rangidagi «O'qishni boshlash / Davom ettirish» tugmasi, «Mundarija / Asar haqida». Avvalgi imkoniyatlar saqlandi: Pro qulfi va «Bepul» belgisi, o'qilgan va joriy bob, qismlar bo'yicha guruhlash, ogohlantirish oynasi, qahramonlar, mavzular, nashr izohi. O'qish sahifasi o'zgarmadi.
- `prefers-reduced-motion` yoqilgan bo'lsa, animatsiyasiz to'g'ridan-to'g'ri ochiladi. Kunduzgi va tungi mavzular qo'llab-quvvatlanadi.
- `lit-sync` va baza o'zgarmadi.

## 2026-12-14 — So'z kartasi, bob savollari va Pushti/Ko'k o'qish ranglari (egasi: so'z qo'shish va savollarni javon estetikasida sifatli qilish, pushti-ko'k ranglarni qo'shish)
- `lit.v122.js` → `lit.v123.js` (`app.html` yangilandi). Faqat front, `lit-sync` va baza o'zgarmadi.
- So'z kartasi (so'z bosilganda): kitob uslubidagi indeks karta, asar rangidagi mato xatcho'p, katta so'z (Instrument Serif), talaffuz tugmasi, tarjima, bobdagi gap (so'z belgilangan). «Takrorimga qo'shish» bosilganda karta tugmaga uchib tushadi, holati «Takrorimda bor»ga o'tadi, oyna o'zi yopiladi. Lug'at so'zlari Takrorimga o'z bobidagi to'liq gap bilan yoziladi (qirqilgan `ex` emas).
- Bob lug'ati: kartochkalar to'ri, har birida «+» tugmasi, «N ta so'z · k tasi Takrorimda» hisobi, «Hammasini qo'shish».
- Bob savollari: bazadagi 3 ta savoldan tashqari, bobning o'z matni, lug'ati va qahramonlaridan qurilgan turli kartalar: To'g'rimi?, Bo'shliqni to'ldiring, Juftlang, Voqealar/Fikr/Sahnalar tartibi, Kim bu?, O'z so'zingiz bilan (baholanmaydi, `wd_lit_say_v1`da saqlanadi, Drop AI tekshiradi). Turlar janrga qarab tanlanadi (roman, falsafa, pyesa) va asar+bob bo'yicha barqaror; «Yangi savollar bilan qayta» boshqa to'plam beradi. Bitta-bitta karta, natija halqasi va xulosa. `p.quiz[idx]` = to'g'ri javoblar, `p.quizN[idx]` = savollar soni.
- Mualliflik huquqi bor asarlarda savollar faqat WordDrop'ning qayta hikoya matnidan olinadi.
- Ikki yangi o'qish rangi: «Pushti» (fon #FF0090, sarlavhalar #0000FE, asosiy matn #00006E) va «Ko'k» (fon #0000FE, sarlavhalar #FF0090, asosiy matn #FFB0DA). Egasi yuborgan aniq ranglar bir-birining ustida 2.3:1 kontrast beradi, shuning uchun uzun matn o'sha rangning o'qiladigan tusida (4.6:1 va 5.1:1). Javon, boblar sahifasi va o'qish sahifasi rangga to'liq o'tadi.

## 2026-12-14 — Pushti va Ko'k: faqat matn joyida shaffof rangli shisha (egasi: «nega butun ekran, hatto javon ham rangi o'zgaradi… faqat asar ko'rsatilgan joyida bo'lsin»)
- `lit.v123.js` → `lit.v124.js` (`app.html` yangilandi).
- «Pushti» yoki «Ko'k» tanlanganda ekran, javon, boblar sahifasi, lug'at va savollar endi ilovaning odatdagi (kunduzgi yoki tungi) rangida qoladi. Rang faqat o'qish sahifasidagi bob matni turgan joyda (sarlavha va xatboshilar, `.lr-pane`) chiqadi: javon tokchalari kabi shaffof rangli shisha (yarim shaffof pushti yoki ko'k, xira fon, yaltiroq chiziq), matn esa qarama-qarshi rangda (pushti shishada ko'k, ko'k shishada pushti). Tungi rejimda shisha va matn tuslari qorong'i fonga moslangan.
- Ichkarida sozlama qiymati `pink`/`blue` o'zgarmadi; `applyTheme` asosiy mavzuni `auto` qilib, ustiga `tz-pink`/`tz-blue` sinfini qo'shadi.

## 2026-12-15 — Javon shishasi ayrim Xiaomi telefonlarida rangsiz xira bo'lib qolardi (egasi: «baʼzi Xiaomi qurilmalarida faqatgina blur boʻlib qolar ekan»)
- `lit.v124.js` → `lit.v125.js` (`app.html` yangilandi). Faqat front.
- Sabab (taxmin, Xiaomi'da sinab ko'rilmagan): tokcha shishasining rangi CSS `color-mix()` bilan yozilgan edi. Eskiroq Chromium asosidagi brauzerlar (ayrim MIUI/HyperOS brauzeri va WebView'lar) uni tanimaydi va butun `background` qatorini tashlab yuboradi, natijada faqat `backdrop-filter` xiraligi qoladi.
- Tuzatish: har toifa uchun shisha rangi (`--ga`), chet chizig'i (`--gb`) va soyasi (`--gs`) endi JSda tayyor `rgba`/`rgb` qilib hisoblanadi (`jGv`), `.lj-glass` `color-mix()`siz ishlaydi. Boblar sahifasi va savollardagi qolgan `color-mix()` ranglari uchun `@supports not (color:color-mix(...))` zaxira ranglari qo'shildi.
- Zamonaviy brauzerlarda ko'rinish o'zgarmaydi.

## 2026-12-16 — Multilevel Listening Part 4: 3D xarita mashqi (egasi: «biroz professionalroq va tizimli qilib, WordDrop tizimiga qo'shing, ovozni o'zingiz kokoro orqali qiling»)
- Yangi modul `fronted/mlmap.v1.js` (`window.WDMLMap`), faqat ochilganda yuklanadi: `app.html` → `window.__wdOpenMLMap()`, `#mlmap` havolasi. 3D — `app.html` importmap'idagi three@0.160 va OrbitControls.
- Kirish: Multilevel lobbisidagi «Part 4 · Xarita mashqi (3D)» kartasi. `ml.v105c.js` → `ml.v106.js` (`app.html` yangilandi): karta qo'shildi; `onPop` endi `#ml` ga qaytishda va xarita mashqi ochiq turganda lobbini yopmaydi. Mashq hammaga bepul (hisobsiz ham).
- Uch rejim: **Tushuntirish** (kamera aytilgan joyga uchadi, yo'l chiziladi, javob «kalit ibora + o'zbekcha izoh» bilan ochiladi, tuzoq bino chizib tashlanadi), **Mashq** (kamera gid yo'lidan yuradi, javobni o'quvchi belgilaydi, pauza/qayta eshitish/tezlik), **Imtihon sharoiti** (ko'rsatma → 30 s xaritaga qarash → yozuv 2 marta, to'xtatib bo'lmaydi, matnsiz, xarita tepadan).
- Ovoz: `tools/mlmap_audio.py` — Kokoro-82M (hexgrad, PyTorch) har token uchun `start_ts/end_ts` beradi; har so'zning aniq vaqti JSON'ga yoziladi. Matndagi so'z yonishi va kamera buyruqlari audio vaqtiga bog'langan (taxmin emas). Ovozlar: ko'rsatma `bm_george`, gid `bf_emma`, tezlik 0.94, `loudnorm -17 LUFS`, 64 kbit/s.
- Ma'lumot tizimi: manba `content/ml-map/<id>.json` (format va buyruqlar — `content/ml-map/README.md`) → `fronted/ml-map/<id>.v<N>.json` + `.mp3` + `index.v1.json` (ro'yxat). Yangi mashq qo'shish = bitta JSON + bitta buyruq. Birinchi mashq: «Riverside Park» (B1–B2, 1:47, savollar 19–23, 3 ta ortiqcha harf, «staff office» tuzog'i).
- Audio blob qilib to'liq yuklanadi — istalgan joyga aniq o'tish (Range'siz serverda ham) va sekin internetda uzilishsiz ijro.
- Natija: ball, har savol uchun kalit ibora, xato sababi, «Shu qismni qayta eshitish» (kamera javob joyiga uchadi, faqat o'sha gaplar ijro etiladi). `localStorage: wd_mlmap_v1` — eng yaxshi natija; XP (`addXP`) har rejimda kuniga bir marta: to'g'ri javob × 4 (imtihon × 6).
- `_headers`: `ml-map/index.v1.json` — no-cache, `ml-map/*.json` — 1 yil (nomida versiya).
- Sinov: `scripts/qa/mlmap.py` (+ `_t_mlmap.html`) — uch rejim, 1440 va 390 px, tungi mavzu; JS xatosi yo'q. Haqiqiy telefonda ovoz bilan sinash egasida qoldi.
- O'rnatish eslatmasi (Python 3.13): `spacy` manbadan yig'ilmaydi — `pip install --only-binary=:all: spacy`, so'ng `pip install --no-deps kokoro misaki` (to'liq tartib `tools/mlmap_audio.py` boshida).

## 2026-12-16 — Xarita mashqi v2: imtihondagidek 2D xarita, javob tugmalari, topshirgach 3D tushuntirish (egasi: «xaritani birinchi imtihondagidek sifatli qilib, 2D uslubda, keyin esa javoblar kiritilgach … 3D holatida ko'rinarli va kattaroq … tushuntirilsin»; «variantlarni kiritib bo'lmaydigan qilib qo'yibsiz»)
- Xato: v1 da standart rejim «Tushuntirish» edi va unda javob kiritilmasdi; savol kartalaridagi «—» maydoni bosilganda hech narsa bo'lmasdi; javobni faqat 3D dagi kichik harfga bosib yoki klaviaturada kiritish mumkin edi. QA ham faqat klaviaturada sinagan — shuning uchun o'tkazib yuborilgan.
- `mlmap.v1.js` → `mlmap.v2.js`, `ml.v106.js` → `ml.v107.js` (kartadagi matn), `app.html` yangilandi.
- Tinglash: imtihon varag'idagidek 2D SVG xarita (yo'llar, favvora, daryo, iskala, qamish, kompas, nomli joylar; harfli binolar turi oshkor qilinmaydi), kattalashtirish/surish. Har savol ostida A–H tugmalari (bitta harf — bitta savol, band harflar belgilanadi) + xaritadagi harfni bosish. Telefonda xarita harflari va yozuvlari kattalashadi.
- Rejimlar: Mashq (pauza, 5 s orqaga, tezlik, «Matn» — so'zma-so'z yonadigan matn) va Imtihon sharoiti (ko'rsatma → 30 s, yozuv 2 marta, to'xtatilmaydi). 30 s / 2-marta xabari endi xaritani to'smaydi (ovoz panelida).
- Topshirish: javobsiz savol bo'lsa ogohlantirish; natija oynasi (har savol ✓ yoki «D → C»), XP.
- 3D tushuntirish (`Explain`): ekran to'liq 3D; tepada savollar (✓/✗), pastda katta karta: savol, «Siz / To'g'ri», kalit gaplar so'zma-so'z yonadi (+ o'zbekcha), kamera aytilgan joyga uchadi, yo'l chiziladi, tuzoq bino chizib tashlanadi, javob harfi kattalashib yashil bo'ladi, sabab kartasi ochiladi. Oldingi / ijro / qayta / «Avto» (keyingisiga o'zi o'tadi) / keyingi. «To'liq matn» oynasi: barcha gaplar, javob gaplari belgilangan, bosilsa eshittiriladi. Harflar 56 px, yorliqlar 14.5 px.
- QA: `scripts/qa/mlmap.py` endi javoblarni sichqoncha/barmoq (touch) bilan kiritadi: tugmalar va xaritadagi harf; 1440 px, 390 px (touch), tungi mavzu — JS xatosi yo'q.


## 2026-12-17 — Xarita mashqi v3: 10 ta xarita, umumiy format, Map labelling darsligi (egasi: «shunga o'xshash maplardan yana 9 ta qo'shing … 5-rasm — listening map guide tizimining bir qismi, shunga o'xshash full va interactive darslik qilib qo'shing … qolgan yozuvlar uchun ham Kokorodan qo'shing»)
- `mlmap.v2.js` → `mlmap.v3.js`, `ml.v107.js` → `ml.v108.js`, `app.html` yangilandi. Xarita chizish (2D SVG) va 3D sahna endi umumiy: bitta JSON (areas, water, roads, bridges, walls, buildings, icons, trees, slots, points, shots, tags…) har ikkalasini quradi. Format — `content/ml-map/README.md`.
- 9 ta yangi xarita (egasi yuborgan rasmlar turidan ilhomlangan, lekin o'ziga xos — Cambridge kitoblaridan nusxa emas): Millbrook Canal Museum, Hartwell Castle, Fernbrook Camp, Old Town Art Trail (A–I), Northfield College, Greenvale Wildlife Park, Kingsbridge Town Centre, Brookside Nature Reserve, Seaview Harbour. Riverside Park yangi formatga o'tkazildi. Har birida savollar 19–23, 3–4 ortiqcha harf, tuzoqlar, o'zbekcha izoh, har xil Kokoro ovozlari.
- Lobbi: xaritalar to'ri (kichik 2D ko'rinish bilan) + «Map labelling darsligi» kartasi.
- Darslik `fronted/mlguide.v1.js` (`window.WDMLGuide`), manba `content/ml-map/guide.json`: 134 ta ibora 5 bo'limda (kompas va hududlar, joylashuv iboralari, yo'l ko'rsatish fe'llari, yo'llar va chorrahalar, joylar va binolar), har biri uchun rasm-belgi, o'zbekcha, misol gap, Kokoro ovozi (ibora + misol), «Ketma-ket o'rganish»; bo'lim testi (10 savol: rasm/ovoz/tarjima, XP kuniga bir marta); 10 ta tuzoq; Amaliyot: «Chap yoki o'ng?» va «Ko'rsatma bo'yicha yuring» (6 ta ovozli ko'rsatma, aylanma yo'l chiqishlari soat mili bo'yicha). `localStorage: wd_mlguide_v1`.
- Ovoz: `tools/mlmap_audio.py` qayta tuzildi (matn/ovoz o'zgarmasa TTS qayta ishlanmaydi, `--force`, `--index`), noma'lum atoqli otlar uchun espeak zaxirasi (`espeakng_loader`). Darslik ovozi bitta sprite: `tools/mlmap_guide_audio.py` → `fronted/ml-map/guide.v1.mp3` (284 klip, ~10:43).
- Tuzatish: ilovaning umumiy `.ic` CSS klassi darslik SVG belgilarini qoraytirgan edi — klasslar `mg-icw`/`mg-oi` ga o'zgartirildi, SVG larga `stroke:none`.
- QA: `scripts/qa/mlmap.py all|pc|ph|guide` — 10 xarita 2D+3D, mashq oqimi (sichqoncha va touch), darslik (1440 va 390 px) — JS xatosi yo'q (faqat favicon 404). Ovozlar quloq bilan tinglanmagan.

## 2026-12-17 — Xarita mashqi v4: 2D xaritalar yangidan chizildi (egasi: «2D SVG lar o'ta darajada sifatsiz … sifatli va aniq qiling»)
- `mlmap.v3.js` → `mlmap.v4.js` (`app.html` yangilandi). Faqat 2D chizish (`map2d`) va uning CSS i o'zgardi; 3D, savollar, ovoz o'zgarmadi.
- Yangi uslub — kartografik illyustratsiya: bino tomlari (4 tekislikli hip / 2 tekislikli gable, yorug'-soya), yumaloq binolarga konus tom; soyalar; daraxtlar uch qatlamli toj + soya, o'rmon zich daraxtlardan; suv gradient, qirg'oq chizig'i, ichki yorug' chiziq, to'lqinlar; daryo qatlamli, kanal tosh chetli; yo'llar chekkali, katta yo'lda o'rta chiziq, shahar xaritalarida trotuar; so'qmoq/yo'lka shag'al naqshi; temir yo'l shpallari; ko'prik panjarali; avtoturargoh joylari, mashinalar va P belgisi; dala ekin qatorlari va to'siq; bog' gulzorlari; qum, botqoq naqshlari; tepalik balandlik chiziqlari; chodirlar rangli; aylanma yo'l orolchasi va yo'nalish belgilari; favvora, qayiq, qamish, darvoza, haykal, svetofor, mayoq, zebra (chiroqlari bilan); 8 yo'nalishli kompas; harflar soyali.
- Harfli binolar hammasi bir xil neytral tomda (turi oshkor qilinmaydi), kichik joylar ham kamida 46×38 — harf doirasi bino ichida turadi. Nomli binolarga turli tom ranglari.
- Filtr ishlatilmagan (soya — siljitilgan shaffof nusxa), telefonda surish/kattalashtirish silliq qoladi. Har chizilgan SVG o'z `id` prefiksiga ega (lobbidagi 10 ta ko'rinish to'qnashmaydi).
- QA: `scripts/qa/mlmap.py pc ph dk` — JS xatosi yo'q; 10 xaritaning 2D rasmlari ko'rib chiqildi.

## 2026-12-17 — Map labelling darsligi v2: ko'rinish va kontrast (egasi: «darslik o'sha turibdi, sifatsiz, ko'rinishlar aniq emas, rang kontrastlari to'g'ri emas»)
- `mlguide.v1.js` → `mlguide.v2.js`; uni yuklovchi `mlmap.v4.js` → `mlmap.v5.js` (faqat yuklash manzili o'zgardi; JS fayllar `immutable` keshda, shuning uchun nom almashtirildi). `app.html` yangilandi.
- Ikonkalar (134 ibora + 10 tuzoq) yangi xarita uslubida: har ikonkaning o'z foni (sahnalar — o't rangidagi yer, buyumlar — qog'oz); binolar tom ko'rinishida (ko'k tom + yorug' hoshiya = javob, kulrang tom = mo'ljal); yo'llar to'q chekkali; strelka to'q sariq, oq hoshiyali; «siz turgan joy» belgisi; daraxt va suv kontrastliroq. Kompas yangidan (tanlangan yo'nalish ko'k), hudud kvadratlari aniqroq. «reception» ikonkasi qayta chizildi.
- Kartochkalar: ikonka 56 px → kartochka eni (≈132 px); «ko'rilgan» belgisi ✓; daraja yorlig'i rasm ustida. Batafsil oynada 260 px, testda 200 px, ovozli variantlarda 84 px.
- «Joylashuv» va «Yo'l ko'rsatish» bo'limlarida ranglar izohi (ko'k bino — javob, kulrang — mo'ljal, strelka, siz turgan joy).
- Amaliyot: «Chap yoki o'ng?» va «Ko'rsatma bo'yicha yuring» xaritalari xarita uslubida qayta chizildi (tomlar, soyalar, daraxtlar, suv, yo'l chekkalari).
- Xato tuzatildi: batafsil oyna `body` ga qo'shilgani uchun `--mb` o'zgaruvchisi yo'q edi va «Keyingi ›» tugmasi ko'rinmasdi (oq fonda oq yozuv). Endi `.mg-sheet` o'z ranglarini belgilaydi.
- QA: `scripts/qa/mlmap.py guide` (1440 va 390 px, touch) — JS xatosi yo'q (faqat favicon 404).

## 2026-12-17 — Map labelling darsligi v3: izometrik 3D illyustratsiyalar (egasi: «haliyam ko'pchiligining sifati haqiqiy illustrationlar kabi aniq emas. 4/10»)
- `mlguide.v2.js` → `mlguide.v3.js`, yuklovchi `mlmap.v5.js` → `mlmap.v6.js`, `app.html` yangilandi.
- Ikonka dvigateli: sahna funksiyalari avvalgidek 48×48 tepadan-ko'rinish koordinatalarida yoziladi; ISO rejimida yer qatlami (yo'l, suv, strelka, so'qmoq) matritsa bilan izometrik plitaga yotqiziladi, binolar/daraxtlar/odam/yozuvlar esa 3D obyekt sifatida chuqurlik bo'yicha chiziladi (`ISO` ro'yxati, `objDraw`). Plita — o't qatlami, tuproq yon tomonlari, soya.
- 3D obyektlar: bino (`objBox`: devorlar, derazalar, eshik, hip/gable/tekis tom, soyabon, peshlavha yozuvi devor tekisligida, g'isht/taxta/qatlam/ramka teksturasi, minora tishlari), nishon bino (ko'k + yerdagi halqa + suzib turgan belgi), silindr/konus (mayoq, favvora, bandstand, ustunlar, pichan), tepalik, chodir, qayiq, mashina, skameyka, stol, soyabon, chiroq, ustun, odam.
- Tekis (oldidan ko'rinish) ikonkalarning hammasi izometrik sahna bilan almashtirildi (`J`): kirish/chiqish, darvoza, qabulxona, kassa, ma'lumot, sovg'alar, kafe, WC, tibbiy xona, favvora, haykal, skameyka, o'yin maydonchasi, piknik, bandstand, issiqxona, mayoq, minora, zal, galereya, kutubxona, muzey, otxona, ombor, chodirlar, to'siq, devor, svetofor, avtoturargoh, avtobus bekati, ko'prik, yer osti o'tish, piyodalar ko'prigi, pullik yo'l, cho'ntak to'xtash joyi, tepalik, jarlik, plyaj, qushxona, kuzatish maydonchasi, port, iskala, bog', dala, tor ko'cha, «overlooking», «go up», «head towards».
- Tekis qolganlar: kompas, hudud kvadratlari va 5 ta tuzoq sxemasi (abstrakt tushunchalar).
- QA: `/tmp` dagi ikonka varaqlari (144 ta) ko'rib chiqildi; `scripts/qa/mlmap.py guide` — JS xatosi yo'q (faqat favicon 404).

## 2026-12-17 — Multilevel Listening Part 3: speakerlar mashqi (egasi: «endi eng qiyin va azoblanarli qismlardan part 3 ya'ni speakerlar»; tanlovi: mashq to'plamlari, javobdan keyin tushuntirish, darslik, tuzoq mashqlari; «hozircha 5 ta»)
- Yangi modul `fronted/mlsp.v1.js` (`window.WDMLSp`, `#mlsp`), `app.html` da yuklovchi `__wdOpenMLSp`; Multilevel lobbisida yangi karta — `ml.v108.js` → `ml.v109.js`.
- 5 ta to'plam (Learning a new language, A memorable holiday, Working from home, Taking up a new sport, Moving to a big city): 6 gap A–F, 4 speaker, har bir speakerda javobni isbotlovchi kalit ibora va 1–2 tuzoq (rad etish, o'tmish/hozir, boshqa odam fikri, kutish/haqiqat, daraja), ortiqcha 2 gap izohi, o'zbekcha tarjima. Javoblar taqsimoti har xil.
- Tinglash: Mashq rejimi (pleyer: pauza, −5 s, tezlik, S1–S4 belgilariga o'tish, karaoke matn, o'zbekcha tarjima) va Imtihon rejimi (ko'rsatma → 30 s o'qish → 4 speaker → 5 s → yana bir marta, to'xtamaydi). Har harf bir marta: boshqa speakerdagi harf bosilsa ko'chadi.
- Natija: ball, XP (kuniga bir marta: mashq ×4, imtihon ×6), har speaker kartasi — ovoz so'zma-so'z yonadi, kalit ibora yashil, tuzoqlar to'q sariq (matnda yoki kartada bosilsa ikkalasi ajraladi), «Nega X?», «Nega Y emas?», ortiqcha gaplar, «Hammasini ketma-ket».
- Darslik: strategiya (6 qadam + misollar), parafraza 30 (matn ovozdan keyin ochiladi), his-tuyg'u 28 (sinonimlar, atama + misol ovozi), signal so'zlar 16, tuzoq turlari 8 (misol ovozi bilan), parafraza testi 10 savol. Tuzoq mashqlari: 24 klip, «Mos keladi» / «Tuzoq», tuzoq turi va sababi, oxirida xatolar ro'yxati.
- Ovoz: `tools/mlsp_audio.py` (Kokoro, `mlmap_audio` funksiyalari), to'plamlar ~2 daqiqa, darslik sprite 134 klip (~7 daqiqa). `_headers`: `ml-sp/index.v1.json` no-cache, qolgan json immutable. `.gitignore`: `!fronted/ml-sp/*.mp3`.
- QA: `scripts/qa/mlsp.py pc ph dk` — lobbi, mashq (sichqoncha va touch), natija, imtihon boshlanishi, darslik bo'limlari, test, 24 ta tuzoq mashqi — JS xatosi yo'q. Ovozlar quloq bilan tinglanmagan.

## 2026-12-17 — Yangi asar: Osamu Dazai, «No Longer Human» / «Inson sifatida yaroqsiz» (to'liq matn) (egasi: «Kitob qoʻshish kerak, No Longer Human», keyin «Toʻliq tarjima»)
- `content/adabiyot/dazai-no-longer-human.json` qo'shildi:
  - to'liq matn (`edition: full`), daraja B2–C1; Dazai 1948-yilda vafot etgan, yaponcha asl matn («人間失格») jamoat mulki;
  - Donald Kin va boshqa inglizcha tarjimalar mualliflik huquqi bilan himoyalangan va ishlatilmagan. Inglizcha matn — WordDrop'ning yaponcha asl nusxadan yangi tarjimasi, o'zbekcha parallel tarjima ham WordDrop'niki;
  - yaponcha manba: Aozora Bunko matni (asos: Shinchō bunko, 1952), GitHub'dagi `aozorahack/aozorabunko_text` arxividan (`cards/000035/files/301_ruby_5915`); ruby izohlari olib tashlangan;
  - kitob tuzilishi saqlangan: `part` = «Preface», «The First Notebook», «The Second Notebook», «The Third Notebook», «Afterword». 10 bob (Uchinchi daftar 4 bobga bo'lingan), 761 xatboshi, taxminan 33 400 so'z EN + to'liq UZ; matn qisqartirilmagan. Yaponcha so'z o'yinlari (tora/kome, tsumi/mitsu, Henomotin) qavs ichida izohlangan; she'r satrlari « / » bilan bir xatboshida;
  - har bobda 8 ta lug'at so'zi, 3 ta savol (faqat syujet, mavzu va til haqida), qisqacha mazmun va izoh; meta: tavsif, muallif, nashr izohi, manba, 8 qahramon, 5 mavzu, ogohlantirish (tushkunlik, ichkilik va giyohvandlik, zo'ravonlik, o'z joniga qasd qilishga urinishlar).
- Muqova: avval WordDrop'ning o'z dizayni qo'yilgan edi, egasi so'rovi bilan («Men yuborgan muqovani ishlating») egasi yuborgan rasmga almashtirildi (pushti fon, qora siluet). Asl rasm 300×420, 600×840 ga kattalashtirildi: `fronted/lit-covers/dazai-no-longer-human.v2.jpg` / `.webp`; v1 fayllar o'chirildi.
- 1-bob bepul, `sort` = 17. Janr: «Roman», «Klassika» → javonda «Klassik nasr» (`catOf`), `cover.accent` mato rangi. `lit.v125.js` o'zgarmadi.
- `lit-sync` orqali bazaga yoziladi.
## 2026-12-17 — Part 3 kursi: 79 dars, 12 mavzu, takrorlash, konspekt (egasi: «mavzu har tarafdan kelishi mumkin… darslik qismlarini ancha ko'paytiring, yanada interaktiv testlar… uzundan-uzun ro'yxat bo'lmasdan, aqlli tizimli qilib quring»)
- `mlsp.v1.js` → `mlsp.v2.js` (eski «darslik» o'rniga kurs), `ml.v109.js` → `ml.v110.js` (karta matni), `app.html` yangilandi.
- Mazmun: `tools/mlsp_course_content.py` → `content/ml-sp/course.json`. 3 bosqich, 18 bo'lim: Asoslar (strategiya + 7 savol, 30 umumiy parafraza, 28 his-tuyg'u), Ko'nikmalar (24 signal so'z bo'shliq-mashqi bilan, 14 ta «ma'no grammatikasi» — wish/should have/used to/hardly…, 8 tuzoq turi + 24 klip), 12 mavzu (ta'lim, ish, sayohat, texnologiya, sog'liq, ovqat, ekologiya, xarid, oila, media, xobbi, shahar) — har birida 10 so'z, 10 parafraza, 6 tuzoq klipi, mini Part 3 (3 speaker ↔ 4 gap), 2 ta «esda tut» qoidasi. Jami ~480 element.
- Darslar ma'lumotdan yig'iladi: 79 dars, har biri 3–4 daqiqa (o'rganish kartalari → mashqlar). Mashq turlari: tinglab gapni topish, gapga mos ovozni tanlash (3 audio), mos/tuzoq, juftlash o'yini, bo'shliqni to'ldirish (signal), ma'noni topish (grammatika), his-tuyg'uni tinglab topish, test savoli, mini Part 3. Xato javob dars oxirida qayta so'raladi; yulduzlar (90%/70%), birinchi tugatishda XP.
- Aqlli tizim: «Davom etish» keyingi darsni o'zi topadi; kunlik maqsad (2 dars) halqasi va ketma-ket kunlar; Leitner takrorlash (`localStorage wd_mlsp_v1.c.rv`: quti 1–5, 0/1/3/7/16 kun) — muddati kelgan elementlar aralash mashq bo'lib qaytadi; Konspekt — hamma qoidalar, iboralar va so'zlar bitta sahifada, bo'lim filtri va qidiruv bilan, har ibora ovozli.
- Ovoz: `tools/mlsp_audio.py --course` → `fronted/ml-sp/c1/<bo'lim>.mp3` (17 sprite, ~12 MB, bo'lim ochilganda yuklanadi) + `fronted/ml-sp/course.v1.json`. `_headers`: `/ml-sp/c1/*` immutable; `.gitignore`: c1 mp3 ruxsat, `.pos` (qayta ishlatish uchun vaqtlar) chiqarilgan.
- QA: `scripts/qa/mlsp_course.py pc ph dk` — kurs sahifasi, 6 bo'lim darslari va «Ta'lim» ning 5 darsi avtomatik javob bilan, takrorlash, konspekt qidiruvi — JS xatosi yo'q. Ovozlar quloq bilan tinglanmagan.

## 2026-12-17 — Part 3 kursi: darslarda ovoz chiqmasligi tuzatildi (egasi: «Darsliklarni ovozi chiqmaydimi?»)
- Sabab: `stopAllUnits()` ovozlarni Promise orqali (mikrotopshiriqda) to'xtatardi — `sayC` yangi klipni boshlagandan keyin shu to'xtatish ishlab, ijroni darhol uzib qo'yardi (`AbortError`). Endi to'xtatish sinxron (`S.uready`).
- Qo'shimcha: dars boshlanishidan oldin unga kerakli bo'lim ovozlari yuklanib, tayyor bo'lishi kutiladi («Ovoz yuklanmoqda…»), shuning uchun ▶ bosilganda ijro darhol, foydalanuvchi bosishi ichida boshlanadi (telefon brauzerlari uchun muhim); avto-ijro `setTimeout` siz; brauzer bloklasa — «▶ ni bosing» xabari.
- `mlsp.v2.js` → `mlsp.v3.js` (immutable kesh), `app.html` yangilandi. QA: `--autoplay-policy=document-user-activation-required` bilan `HTMLMediaElement.play` natijalari tekshirildi (ok); `scripts/qa/mlsp_course.py pc`, `scripts/qa/mlsp.py pc` — xato yo'q.

## 2026-12-17 — Dizayn xatolari: Part 3 kurs kartasi va bosh sahifadagi SAT kartasi (egasi skrinshot bilan: «mana bu ikkita dizayn jihatdan bugni tuzating»)
- Part 3 lobbisi: «Part 3 kursi» kartasida matn ko'rinmasdi — `.spz button{color:inherit}` `.sp-mc` rangini bosib, qora fonda qora matn qilgan. Endi `.spz .sp-mc` aniq ranglar bilan (to'q ko'k gradient, oq matn, oq ikonka). `mlsp.v3.js` → `mlsp.v4.js`.
- Bosh sahifa: SAT kartasi (`.ielts-banner.sat-banner`) SAT bo'limi bir marta ochilgandan keyin to'q ko'k gradientga o'tib, matni o'qilmay qolardi — `sat.v8.js` ichidagi global `.sat-banner` CSS'i bosh sahifadagi shu nomli klassga ham tegardi. `sat.v9.js`: bu qoidalar `.satx .sat-banner` ga cheklandi (style id `satCss9`). `app.html` yangilandi.
- Tekshiruv: SAT ochilib-yopilgandan keyin bosh sahifa kartalari, Part 3 lobbisi (390 px) skrinshotlari.

## 2026-12-17 — Part 3 lobbisi: «O'rganish» kartalari qayta chizildi (egasi: «Dizayni xunukda baribir» — «Satni emas»)
- SAT kartasiga tegilmadi (boshlangan o'zgarish bekor qilindi).
- `mlsp.v4.js` → `mlsp.v5.js`: «Part 3 kursi» — oq katta karta, chap chetida bosqich ranglari chizig'i, «KURS · 3 bosqich · 18 bo'lim · 79 dars», sarlavha, qisqa tavsif, o'ngda (telefonda tepada) «Asoslar → Ko'nikmalar → Mavzular» yo'l illyustratsiyasi; boshlangan bo'lsa progress chizig'i (x/79), takrorlash soni va «Davom etish», aks holda «Boshlash». «Tuzoq mashqlari» — ixcham karta, to'q sariq ikonka, strelka.

- 2026-12-17 · Part 3 kursi bosh sahifasi: generic qismlar mazmunli qilindi (mlsp.v6.js) — «Keyingi dars» kartasi (aniq maqsad + darsdan eshitiladigan misol), nol statistikalar yashirildi, takrorlash faqat kerak bo'lganda, bo'lim kartalarida aniq mazmun, Asoslar uchun ma'noli ikonka.

## 2026-12-17 — «Aka-uka Karamazovlar» (Dostoyevskiy) to'liq qo'shildi (egasi: «Endi Fyodor Dostoyevskiyning The Brother Karamazovs asarini full qo'shing»)
- Yangi asar `content/adabiyot/dostoevsky-brothers-karamazov.json`: Konstans Garnett tarjimasi (1912; Garnett 1946-yilda vafot etgan → jamoat mulki), Project Gutenberg #28054 (GITenberg arxividagi `28054-0.txt`). Inglizcha matn o'zgartirilmagan; 280 so'zdan uzun xatboshilar gap chegarasida bo'lingan; Garnett izoh belgilari «(1)…(9)» va `_kursiv_` belgilari olib tashlangan. Garnett nashrida «Muallifdan» so'zboshisi yo'q.
- Tuzilish: 96 bob = Dostoyevskiyning boblari; `part` = kitob nomi («Book I · The History of a Family» … «Book XII · A Judicial Error», «Epilogue»). 6 105 xatboshi, ~349 000 so'z EN + to'liq o'zbekcha parallel tarjima (WordDrop). Har bobda 8 lug'at so'zi (misol jumla bilan), 3 savol, qisqacha mazmun va izoh; meta: tavsif, muallif, nashr izohi, manba, 10 qahramon, 5 mavzu, ogohlantirish.
- Muqova: WordDrop'ning o'z dizayni (to'q yashil, oltin chiziqli gumbaz va to'rt sham), `fronted/lit-covers/dostoevsky-brothers-karamazov.v1.jpg` / `.webp` (600×800). Egasi yuborgan Penguin Classics muqovasi ishlatilmadi.
- 1-bob bepul, `sort` = 18, daraja C1. Janr «Roman», «Klassika», «Falsafa» → javonda «Klassik nasr» (`catOf`), `cover.accent` #22332a mato rangi.
- `lit.v125.js` → `lit.v126.js` (`app.html` yangilandi): iqtibos rasmida `part` asar nomi o'rniga ishlatilmaydi, agar `meta.parts_are_sections` bo'lsa — Karamazovlarda iqtibos ostida «The Brothers Karamazov» va umumiy bob raqami qoladi. Boshqa asarlar o'zgarmadi.
- `lit-sync` orqali bazaga yoziladi.

- 2026-12-18 · Part 3 kursi: bosh sahifa soddalashtirildi (bitta «Davom etish» tugmasi + oddiy bo'lim ro'yxati); ovoz Web Audio ga o'tkazildi — Telegram/WebView ichida ham chiqadi (mlsp.v7.js).

- 2026-12-18 · Part 3 lobby: kurs kartasi soddalashtirildi (rangli chiziq va yo'l rasmi olib tashlandi), tuzoq mashqlari kartasi va o'yini qayta qurildi: 24 ta natija chizig'i, ovoz to'lqini, ketma-ketlik, rekord (mlsp.v8.js).

- 2026-12-19 · Part 3: chegaralar soyali yuzalarga almashtirildi, taktil tugmalar, pushti aksent (~15%), bezak (qo'shtirnoq, aylana chiziqlar, gradient to'lqin) — mlsp.v9.js.

- 2026-12-19 · Tuzoq mashqlari: tungi akvarel uslubi (pushti/ko'k ~30%+30%), qo'lda chizilgan yulduzlar, siljigan rangli soyalar — mlsp.v10.js, ml-sp/dz-wc.v1.webp.

- 2026-12-19 · Multilevel Writing moduli (mlwr.v1.js, ml-wr/data.v1.json, tools/mlwr_content.py): imtihon varag'i xaritasi, 1.1/1.2/Part 2 ustaxonalari (skelet, rangli namuna anatomiyasi, 1.2 savollarni topish, iboralar), yozish stoli (jonli tekshiruv, iboralarni qo'yish, namuna, o'zini baholash 0–5, AI tekshiruv Pro/admin — ml-exam ml_score_writing), 60 daqiqalik to'liq mashq, 5 xil mashq (xatolar klinikasi 30 ta). Format: UZBMB yangi namuna (2025-yil oktabr). ml.v111.js: Writing kartasi + window.__wdMLApi; app.html: __wdOpenMLWr, __wdLoadML. QA: scripts/qa/mlwr.py.

- 2026-12-19 · Writing v2 tizimi (mlwr.v2.js, ml-wr/data.v2.json): «Keyingi qadam» tavsiya mexanizmi, topshiriq markazi (Usul 5 qadam + mini-savol, Namunalar, Yozish, Iboralar), 5 bosqichli yozish jarayoni (Tahlil → Reja → Yozish → Tekshirish → Baholash), versiyalar va v1↔v2 farqi, «Ishlarim» portfeli, takrorlanayotgan xatolar → mashq, 20 ta topshiriq (tools/mlwr_sets2.py), «Darajani ko'tarish» mashqi, mavzu lug'ati. v1 qoralamalari avtomatik ko'chiriladi.

- 2026-12-19 · Writing v3: yangi ml-wr Edge funksiyasi (rasmiy 0–5 ball, 4 mezon 0–5, 1.2 savollar qamrovi, pozitsiya, tuzatishlar, yaxshilangan versiya, keyingi mashq yo'nalishi; faqat Pro/admin, soatiga 12 ta) — deploy-functions.yml ro'yxatiga qo'shildi. mlwr.v3.js: AI shu funksiyaga ulandi (AI bahosi avtomatik tanlanadi, to'liq mashqda uchala topshiriq), avtomatik tekshiruv kengaytirildi: imlo, bosh harf, tinish belgilari, qo'shimcha grammatik naqshlar, murakkab tuzilmalar, xatdan ko'chirish, ikkilangan pozitsiya; 60 ta namunada soxta ogohlantirishlar deyarli nolga tushirildi.

- 2026-12-19 · Writing v4 (mlwr.v4.js): javob varag'i qayta bezatildi (qog'oz teksturasi ml-wr/paper.v1.webp, chiziqlar matn qatoriga aniq mos, qo'sh qizil hoshiya, ostidagi ikkinchi varaq soyasi, Literata shrifti, varaq sarlavhasida so'z soni); nusxa qo'yish yopildi (paste/drop/beforeinput + bir zarbada 40+ belgi qo'shilsa qaytariladi, modul ichida copy/cut yopiq, autocorrect o'chiq). Iboralar faqat «Iboralar» tugmasi orqali qo'yiladi; Part 2 da mavzu lug'ati ham shu yerda.

- 2026-12-19 · Writing v5 (mlwr.v5.js): to'liq mashq ketma-ket — avval Task 1.1, «Tugatdim» bosilgach 1.2, keyin Part 2 va topshirish; yonma-yon yorliqlar olib tashlandi, o'tilgan topshiriqqa qaytilmaydi, qayerda to'xtagani saqlanadi.

- 2026-12-19 · Writing v6 (mlwr.v6.js, ml-wr/lang.v1.json, tools/mlwr_lang.py): til mashg'uloti — 197 ta predlog (8 bo'lim: vaqt, joy, harakat, fe'l/sifat/ot + predlog, iboralar, predlogsiz), 42 xat iborasi, 80 mavzu birikmasi; oraliq takrorlash (1/3/7/16/40 kun), o'rganish kartasi → tanlash → yozish → xatoni tuzatish; yozuvdagi predlog xatolari 147 ta naqsh bilan aniqlanib, mashg'ulot navbatiga tushadi. AI tekshiruv «Tekshirish» bosqichida va to'liq mashq natijasida avtomatik ishlaydi (natija keshlanadi). ml-wr: hisobga kirgan har kimga kunlik limit (bepul 3, Pro 40, admin cheksiz; wd_tg_kv), predloglarga alohida e'tibor, focus «prep».

- 2026-12-20 · Writing v7 (mlwr.v7.js, ml-wr/data.v3.json, ml-wr/lang.v2.json): Part 2 — 34 savol (14 ta yangi: oila, media, pul, sayohat, fan, ovqat, hayvonlar…; tools/mlwr_p2.py), 6 savol turi (fikr, ikki variant, afzallik/kamchilik, muammo-yechim, sabab-yechim, bashorat) — tahlil va reja turga moslashadi; 14 mavzuli g'oya banki (rejaga bir bosishda qo'shiladi); uchinchi mashg'ulot treki «Artikl va grammatika» — 96 ta, 9 bo'lim (tools/mlwr_gram.py); mavzu birikmalari 160 ta (16 mavzu). Grammatik xatolar endi shu trekka yo'naltiriladi.

- 2026-12-20 · ChatGPT · GitHub main · Multilevel Speaking Part 1.2 v1 (Bexruz so‘rovi). `fronted/ml-speaking/p12/v1/` papkasiga 20 juftlik (40 ta WebP, 1024 × 768), 60 ta savol va vaqtlar (`p12.json`), rasmli katalog va ulash namunasi (`README.md`) qo‘shildi. Imtihon kodi o‘zgarmadi. Ilovaga ulashni Bexruz va Claude keyin bajaradi.
## 2026-12-20 — Speaking Part 1.1 (mlsk.v1)
- fronted/mlsk.v1.js: Speaking bosh sahifa (Part 1.1 faol, 1.2/2/3 keyin), Usul (formula, 6 savol turi, 5 qadam), Savollar banki (16 mavzu x 5, Kokoro ovoz + so%z yonishi), imtihon rejimi (3 savol, signal, 30 s yozuv, ovozli vaqt/pauza), natija (STT, avtomatik tekshiruv, AI sp_score), mashqlar (qurish, kengaytirish, zamon), natijalar tarixi.
- ml-sk/p11.v1.json (tools/mlsk_content.py), ml-sk/p11.audio.v1.json + a1/*.v1.mp3 (tools/mlsk_audio.py).
- ml-wr: sp_score rejimi (Writing bilan umumiy kunlik limit).
- ml.v112.js: lobbida Speaking tugmasi; app.html __wdOpenMLSk + #mlsk.
- QA: scripts/qa/mlsk.py (fake mic, STT/AI stub).

## 2026-12-20 — Speaking Part 1.2 (mlsk.v2)
- mlsk.v2.js: Part 1.2 hub (imtihon rejimi 45/30/30 s, rasmlar uchala savolda ko%rinadi), usul (5 qismli taqqoslash tuzilmasi, iboralar, 5 qadam), 20 juftlik sahifasi (rasm kattalashtirish, rasmdagi so%zlar, 3 savol namunasi ovoz bilan), 4 mashq (taqqoslash so%zlari, Present Continuous, taxmin, tartiblash), to%liq Part 1 imtihoni (1.1 + 1.2), 1.2 uchun avtomatik tekshiruv.
- ml-sk/p12.v1.json (tools/mlsk_p12.py; rasmlar ml-speaking/p12/v1), ovoz a2/*.v1.mp3 + p12.audio.v1.json (tools/mlsk_p12_audio.py).
- ml-wr sp_score: part 1.2 (rasm tavsiflari, 45 s limit).
- ml.v113.js lobbi matni; app.html mlsk.v2.js.

- 2026-12-20 · «Aka-uka Karamazovlar» muqovasi egasi yuborgan rasmga almashtirildi (egasi: «Men yuborgan muqovani qo'shing»): `fronted/lit-covers/dostoevsky-brothers-karamazov.v2.jpg` / `.webp` (735×1129 dan 600×922 ga kichraytirildi, nisbati saqlandi), `cover.img` → v2, `cover.bg`/`ink`/`accent` rasmning pastki to'q ko'k qismiga moslandi. v1 fayllari qoldirildi. `lit-sync` orqali bazaga yozildi.
## 2026-12-20 — Speaking v3: sahifa cho%zilmaydi
- mlsk.v3.js: har ekran bitta oynaga sig%adi (360x640 da ham, QA tekshiradi). Bosh sahifa: imtihon vaqt chizig%i (1.1/1.2/2/3) + tanlangan qism paneli + mikrofon. Savollar: bitta karta, mavzu/savol almashtirgich va surish. 1.2: juftlik almashtirgich, savol namunasi pastki varaqda. Usul: sahifalab. Natija: savol bo%yicha tablar + AI tab. Klass nomlari k- prefiksli (ilova CSS bilan to%qnashmasin).
- QA: scripts/qa/mlsk.py [sm|ph|dk] toshib chiqishni tekshiradi.

- 2026-12-20 · «Zardusht shunday dedi» (Nitsshe, Thus Spoke Zarathustra, Thomas Common 1909, PG #1998, GITenberg arxividan) javonga chiqarildi (egasi: «Thus speak zarathustra ni qo'shing, full tarjimasi bilan. ushbu muqova bilan.»): `content/adabiyot/nietzsche-thus-spoke-zarathustra.json` — muqaddima + 80 nutq, 81 bob, 3498 xatboshi, ~90 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1-bob bepul; `parts_are_sections`. Gutenberg'dagi Förster-Nitsshe so'zboshisi va Ludovici izohlari kiritilmadi. Muqova — egasi yuborgan rasm (736×1104 dan 600×900), `fronted/lit-covers/nietzsche-thus-spoke-zarathustra.v1.jpg` / `.webp`. Javon: janr bo'yicha Falsafa (catOf). `lit-sync` orqali bazaga yozildi.

- 2026-12-20 · «Yaxshilik va yomonlikdan narida» (Nitsshe, Beyond Good and Evil, Helen Zimmern 1906, PG #4363, GITenberg arxividan; yakuniy «From the Heights» she'ri L. A. Magnus tarjimasi) javonga chiqarildi (egasi: «Beyond Good and Evil asarini qo'shing, full va ana shu muqovani qo'shing.»): `content/adabiyot/nietzsche-beyond-good-and-evil.json` — so'zboshi, 9 qism (1–296-aforizmlar, aforizm chegarasida 25 bobga bo'lingan) va she'r, jami 27 bob, 472 xatboshi, ~62 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1-bob bepul; `parts_are_sections`. Gutenberg'dagi BOSH HARFLI ta'kidlar oddiy yozuvga o'tkazildi, tushib qolgan yunoncha so'zlar (190, 274) va 9 ta nuqta tiklandi. Muqova — egasi yuborgan rasm (736×1103 dan 600×899), `fronted/lit-covers/nietzsche-beyond-good-and-evil.v1.jpg` / `.webp`. Javon: janr bo'yicha Falsafa (catOf). `lit-sync` orqali bazaga yozildi.
- 2026-12-20 · «Pessimizm haqida tadqiqotlar» (Shopengauer, Studies in Pessimism, T. Bailey Saunders 1893, PG #10732, GITenberg arxividan) javonga chiqarildi (egasi: «Studies In Pessimism kitobini qo'shing, mana bu muqova bilan.»): `content/adabiyot/schopenhauer-studies-in-pessimism.json` — tarjimon so'zi va 9 insho (uzunlari bo'lingan), jami 14 bob, 300 xatboshi, ~30 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul (1-bob faqat qisqa tarjimon so'zi); `parts_are_sections`. Kursiv belgilari olib tashlandi, izohlar o'z joyida «[Note N: ...]» ko'rinishida qoldirildi, bir necha terish xatosi tuzatildi (Leasing→Lessing, Mamu→Manu va b.). Muqova — egasi yuborgan rasm (736×1103 dan 600×899), `fronted/lit-covers/schopenhauer-studies-in-pessimism.v1.jpg` / `.webp`. Javon: janr bo'yicha Falsafa (catOf). `lit-sync` orqali bazaga yozildi.
- 2026-12-20 · «Yosh Verterning iztiroblari» (Gyote, The Sorrows of Young Werther, R. D. Boylan tarjimasi, PG #2527, GITenberg arxividan) javonga chiqarildi (egasi: «The Sorrows of Young Werther romanini full qo'shing.» + muqova rasmi): `content/adabiyot/goethe-sorrows-of-young-werther.json` — noshir so'zboshisi, I va II kitob, «Noshirdan o'quvchiga» qismi oxirigacha (Ossian qo'shiqlari bilan); maktublar 16 bobga guruhlangan, 476 xatboshi, ~42 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1-bob bepul; `parts_are_sections`; `warn_uz` va 16-bob izohida yordam jumlasi. «--» tirega almashtirildi, 280 so'zdan uzun xatboshilar gap chegarasida bo'lindi. Muqova — egasi yuborgan rasm (736×1177 dan 600×960), `fronted/lit-covers/goethe-sorrows-of-young-werther.v1.jpg` / `.webp`. Javon: janr bo'yicha Klassik nasr (catOf). `lit-sync` orqali bazaga yozildi.
- 2026-12-20 · «Sof aql tanqidi» (Kant, The Critique of Pure Reason, J. M. D. Meiklejohn tarjimasi, PG #4280, GITenberg arxividan) javonga chiqarildi (egasi: «The critique of pure reason asarinu full qo'shing. Shu muqova bilan» + muqova rasmi): `content/adabiyot/kant-critique-of-pure-reason.json` — birinchi va ikkinchi nashr so'zboshilaridan «Sof aql tarixi»gacha; Kantning bo'limlari bo'yicha 66 bob, 1557 xatboshi, ~208 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; `parts_are_sections`; `warn_uz` matn qiyinligi haqida. Jadvallar (hukmlar, kategoriyalar, prinsiplar va b.) bir qatorli xatboshiga aylantirildi, izohlar «[Note: …]» ko'rinishida, bir necha terish xatosi tuzatildi, 280 so'zdan uzun xatboshilar gap chegarasida bo'lindi; manbadagi buzuq joylar inglizchada o'zgarishsiz, o'zbekchasi ma'noga qarab. Muqova — egasi yuborgan rasm (333×500 dan 600×900), `fronted/lit-covers/kant-critique-of-pure-reason.v1.jpg` / `.webp`. Javon: janr bo'yicha Falsafa (catOf). `lit-sync` orqali bazaga yozildi.
- 2026-12-20 · «Maxfiy bog'» (Frances Hodgson Burnett, The Secret Garden, 1911, asl inglizcha matn, PG #113, GITenberg arxividan) javonga chiqarildi (egasi: «4. ni qo'shingchi, shu muqova bilan» + muqova rasmi): `content/adabiyot/burnett-secret-garden.json` — 27 bobning barchasi, Byornettning bob nomlari bilan, 2134 xatboshi, ~80 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (Yorkshir shevasi oddiy so'zlashuv o'zbekchasida), har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B1–B2. Kursiv belgilari olib tashlandi, 280 so'zdan uzun xatboshilar gap chegarasida bo'lindi. Muqova — egasi yuborgan rasm (735×1036 dan 600×846), `fronted/lit-covers/burnett-secret-garden.v1.jpg` / `.webp`. Javon: janr bo'yicha Klassik nasr (catOf). `lit-sync` orqali bazaga yozildi.
## 2026-12-20 — Speaking Part 3 (mlsk.v4)
- Part 3 munozara: 16 mavzu (FOR/AGAINST 3+3), 2 daqiqalik namunalar Kokoro ovozi bilan (a3/*.mp3, p3.audio.v1.json), bandlarni belgilash, usul (7 sahifa), 4 mashq (tomon, kengaytirish, bog%lovchilar, tartiblash).
- Imtihon: 1 daq tayyorlanish halqasi + «Tayyorman», 2 daq yozuv; Part 2/3 avtomatik tekshiruvi; ml-wr sp_score part 2/3 (120 s, mavzu va bandlar AI ga).
- To%liq imtihon: 1.1 + 1.2 + (2) + 3. Part 2 UI tayyor, rasmlar kelgach tools/mlsk_p2.py bilan ulanadi.
- ml.v114.js lobbi matni.

- 2026-12-20 · ChatGPT · GitHub main · Multilevel Speaking Part 2 v1 (Bexruz so‘rovi). `fronted/ml-speaking/p2/v1/` papkasiga 12 ta WebP (1024 × 768), 36 ta inglizcha savol va 60/120 soniyalik vaqtlar (`p2.json`), rasmli katalog va ulash tartibi (`README.md`) qo‘shildi. `tools/mlsk_p2.py` bilan mahalliy sinovda 12 ta karta o‘qildi (test namunalari bilan). Namuna javoblar va ilovaga ulash alohida bajariladi.

## 2026-12-20 — Speaking Part 2 (mlsk.v5)
- Part 2: 12 rasm (ml-speaking/p2/v1, ChatGPT qo%shgan), har biriga 2 daqiqalik namuna (tools/mlsk_p2_models.py + tools/mlsk_p2.py → ml-sk/p2.v1.json), Kokoro ovoz a4/*.mp3 + p2.audio.v1.json, usul (7 sahifa), 4 mashq (o%tgan zamonlar, ta%sir, umumlashtirish, tartiblash).
- To%liq imtihon endi 1.1 + 1.2 + 2 + 3; AI bitta so%rovda (ml-wr sp_score parts[]), kunlik limitdan 1 ta hisoblanadi.

## 2026-12-21 — Speaking v6: imtihonga tayyorgarlik
- Bosh sahifada «Imtihonga tayyorgarlik» (8 qadamli bir kechalik reja, bajarilganlar belgilanadi): javob qoliplari (5 sahifa), soya mashqi (namuna gapini tinglab takrorlash, yozib solishtirish), har qism imtihoni, to%liq sinov, imtihon kuni eslatmalari.

## 2026-12-21 — Listening Part 5 (mlp5.v1) va Part 3 yangi to%plamlar
- mlp5.v1.js: 6 test (18 extract, 36 savol), imtihon (15 s o%qish, 2x, to%xtamaydi) va mashq (pauza, -5 s, darhol tekshirish) rejimlari; har savolga dalil (matnda sariq + «Dalilni eshitish»), har noto%g%ri variant uchun tuzoq turi va izoh; «Tuzoqlarim» — shaxsiy tuzoq profili; Usul (6 sahifa). Ma%lumot: tools/mlp5_content.py + tools/mlp5_audio.py → ml-p5/tests.v1.json + t1..t6.v1.mp3. Lobbi: ml.v115.js, app.html __wdOpenMLP5 (#mlp5).
- Part 3: 4 yangi to%plam (tools/mlsp_sets2.py) — jami 9; index.v1.json yangilandi; mlsp_audio index() course.* ni o%tkazib yuboradi.

- 2026-12-21 · «Demian» (Hermann Hesse, 1919; N. H. Priday inglizcha tarjimasi, 1923, AQShda jamoat mulki, Standard Ebooks manbasidan) javonga chiqarildi (egasi: «Demianni full qo'shing» + muqova rasmi): `content/adabiyot/hesse-demian.json` — So'zboshi va 8 bobning barchasi, Hessening bob nomlari bilan, 779 xatboshi, ~52.6 ming so'z, har xatboshiga to'liq o'zbekcha tarjima, har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2–C1; 7-bob (Knauer) va urush haqida ogohlantirish. 280 so'zdan uzun xatboshilar gap chegarasida bo'lindi. Muqova — egasi yuborgan rasm (736×1131 dan 600×922), `fronted/lit-covers/hesse-demian.v1.jpg` / `.webp`. Javon: janr bo'yicha Klassik nasr (catOf). `lit-sync` orqali bazaga yozildi.

## 2026-12-21 — Listening Part 5 v2
- mlp5.v2.js: qayta qurildi — bosh sahifa (umumiy natija halqasi, eng ko%p tuzoq, 3 yo%l: Savol turlari / To%liq testlar / Tuzoq mashqi, keyingi test tugmasi); 5 dars savol turlari bo%yicha (tushuntirish + shu turdagi savollar); test ekrani: extract qadamlari, pleyer kartasi (tepada, imtihonda holat: o%qish / 1-tinglash / 2-tinglash), izoh shu joyda (dalil iborasi, tuzoq turi, «Dalilni eshitish»); natijada xatolar birinchi; tuzoq mashqi (noto%g%ri variant + dalil → tuzoq turini toping).

- 2026-12-22 · «Muqaddas Kitob (Bibliya)» — birinchi bo'lak: Ibtido kitobi (World English Bible, jamoat mulki, eBible.org USFX nashridan, GitHub seven1m/open-bibles orqali) javonga chiqarildi (egasi: «Holy Bible bilan …» va «1. Ni ushbu muqova bilan»): `content/adabiyot/holy-bible.json` — bitta asar, `part` = kitob nomi («Genesis»), `parts_are_sections`; Ibtidoning 50 bobi, 519 xatboshi, ~35.8 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki, rasmiy Bibliya Jamiyati tarjimasi emas; «Yahweh» → «Egamiz»), har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` (19, 22, 34, 38-boblar). Izoh va havolalar olib tashlandi, oyatlar xatboshilarga guruhlandi (oyat raqamlarisiz), she'riy qatorlar « / » bilan. Muqova — egasi yuborgan rasm (735×1160 dan 600×947), `fronted/lit-covers/holy-bible.v1.jpg` / `.webp`. Javon: janr bo'yicha Klassik nasr (catOf). Keyingi kitoblar (Zabur, Injillar …) shu faylga yangi `part` bilan qo'shiladi; o'shanda o'quvchi sarlavhasidagi bob raqami (hozir umumiy tartib raqami) har kitob ichida sanalishi uchun lit.v126.js ni yangilash kerak bo'ladi. `lit-sync` orqali bazaga yozildi.
- 2026-12-22 · «Muqaddas Kitob II: To'rt Injil» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Mayli agar 1-ni tanlasam, lekin xuddi boyagi muqovaga rim raqamlarida 'II' yozib qo'ya olasizmi? Keyin Diniy kitoblar uchun ham alohida kategoriya qo'shsakmikan»): `content/adabiyot/holy-bible-2.json` — alohida asar (`part` = Matthew, Mark, Luke, John; `parts_are_sections`, `bob_in_part`), 89 bob (28+16+24+21), 1248 xatboshi, ~80.4 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor. Muqova — egasi yuborgan o'sha rasm, unga faqat «II» qo'shildi (rasmdagi BIBLE so'zining tilla «I» harfidan), `fronted/lit-covers/holy-bible-2.v1.jpg` / `.webp` (600×947); Ibtido muqovasi o'zgarmadi. `lit.v127.js` (v126 o'rniga, app.html yangilandi): yangi «Diniy kitoblar» javoni (yoqut rang `ruby`, tilla lenta; `Muqaddas matn` / `Diniy adabiyot` janrlari ham shu javonga tushadi), Ibtido shu yerga ko'chdi, qolgan 31 asarning javoni o'zgarmadi; `meta.bob_in_part` bo'lsa, bob raqami har kitob ichida sanaladi. `holy-bible.json` da ikki izoh yangilandi: Bibliyaning keyingi qismlari yangi bo'lim emas, alohida jild (III, IV …) bo'lib chiqadi. Ikkala asar `lit-sync` orqali bazaga yoziladi.
- 2026-12-22 · «Muqaddas Kitob III: Tavrotning davomi» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Endi keyingisi qaysi? Uniyam III qilib qo'sha olasizmi?»): `content/adabiyot/holy-bible-3.json` — alohida asar (`part` = Exodus, Leviticus, Numbers, Deuteronomy; `parts_are_sections`, `bob_in_part`), 137 bob (40+27+36+34), 1511 xatboshi, ~112 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at, 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor. «Diniy kitoblar» javoniga janri bo'yicha o'zi tushadi, JS o'zgarmadi. Muqovalar (egasi: «oxirida II ni ham, III ni ham biroz kattaroq hajmda, biroz pastroq markazda qo'yasizda»): `fronted/lit-covers/holy-bible-3.v1.jpg` / `.webp` va II jild uchun yangi `holy-bible-2.v2.jpg` / `.webp` — raqam kattaroq va pastroq; `holy-bible-2.json` da faqat muqova manzili o'zgardi. Ibtido va uning muqovasi o'zgarmadi. Ikkala asar `lit-sync` orqali bazaga yoziladi.
- 2026-12-22 · «Muqaddas Kitob IV: Zabur va hikmat kitoblari» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Shu hozirgi 4 qolgan qismdan, 2 tasini, men aytgan vaqtlarda boshlab qo'sha olasizmi?»): `content/adabiyot/holy-bible-4.json` — alohida asar (`part` = Job, Psalms, Proverbs, Ecclesiastes, Song of Solomon; `parts_are_sections`, `bob_in_part`), 243 bob (42+150+31+12+8), 1232 xatboshi, ~90 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at va 3 savol (120 so'zdan qisqa boblarda 5 lug'at, 60 so'zdan qisqa Zabur 117 va 134 da 2 savol), xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor. Sano sarlavhalari, «BOOK n» va Zabur 119 harflari alohida xatboshi; Qo'shiqlar qo'shig'ida so'zlovchi (Beloved/Lover/Friends) satr boshida. «Diniy kitoblar» javoniga janri bo'yicha o'zi tushadi, JS o'zgarmadi. Muqova: `fronted/lit-covers/holy-bible-4.v1.jpg` / `.webp` — «IV» III dagi raqam o'lchami va joyida. I–III jildlar o'zgarmadi. `lit-sync` orqali bazaga yoziladi.
- 2026-12-22 · Bibliyada she'rlar qator-qator (egasi: «She'rlar she'r shaklida bo'lishi kerakda, / slash bilan ajratilmasdan»): `lit.v127.js` → `lit.v128.js` (`app.html` yangilandi). Asarda `meta.verse_lines` bo'lsa, `\n` li xatboshi (`en` va `uz`) qatorlarga bo'linib ko'rsatiladi (`.lr-vs .lr-ln`, uzun qator osma chekinish bilan o'raladi); matnning `textContent` i o'zgarmaydi, shuning uchun so'z bosish, lug'at belgisi, iqtibos, ovozli o'qish, kartalar va savollar avvalgidek ishlaydi. `holy-bible`, `-2`, `-3`, `-4` da « / » ajratgich `\n` ga almashtirildi (241 + 346 + 720 + 17 916), lug'at misollarida bo'shliqqa; `edition_uz` dagi « / » haqidagi gap yangilandi; boshqa hech narsa o'zgarmadi. Boshqa asarlar (`verse_lines` siz) avvalgidek ko'rinadi. Keyingi Bibliya jildlari: `\n` bilan va `meta.verse_lines: true` bilan quriladi.
- 2026-12-22 · She'rlar butun kutubxonada qator-qator (egasining o'sha qoidasi): `lit.v128.js` → `lit.v129.js` (`app.html` yangilandi): `uz` dagi qatorlar `en` dan alohida tekshiriladi (faqat o'zbekchasi she'r bo'lgan xatboshi uchun), savol izohida `\n` → `<br>`. « / » → `\n` va `meta.verse_lines: true`: Zaratushtra, Yaxshilik va yomonlikdan tashqari, Hayvonlar xo'jaligi, 1984 (bitta savol izohi), Yerto'ladan qaydlar, Frankenshteyn (o'zbekchada; inglizchada uch she'rning qatorlari asl she'rlarga ko'ra ajratildi: Kolrij, P. B. Shelli «Mutability», Vordsvort), Pessimizm, Endi odam emas, Sof aql tanqidi (raqamli jadval qatorlari). Brave New World: nasr ichidagi bitta iqtibosda « / » → `\n` (`verse_lines` siz, bo'shliq bo'lib ko'rinadi). Lug'at misollarida (`gloss[].ex`) slashning barcha ko'rinishi (« / », «…/», «/…») olib tashlandi, Bibliya I–IV dagi 413 ta joy ham. Metamorphosis savolidagi «This monster / it», Burnett va Karamazovdagi so'z ichidagi slashlar haqiqiy belgi, tegilmadi. Skript: `.task-notes/<IV thread>/scripts/verse.py` (asl JSON formatini saqlaydi).
- 2026-12-22 · «Muqaddas Kitob V: Tarixiy kitoblar» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Shu hozirgi 4 qolgan qismdan, 2 tasini, men aytgan vaqtlarda boshlab qo'sha olasizmi?»): `content/adabiyot/holy-bible-5.json` — alohida asar (`part` = Joshua, Judges, Ruth, 1 Samuel, 2 Samuel, 1 Kings, 2 Kings, 1 Chronicles, 2 Chronicles, Ezra, Nehemiah, Esther; `parts_are_sections`, `bob_in_part`), 249 bob (24+21+4+31+24+22+25+29+36+10+13+10), 7018 oyat, 2567 xatboshi, ~192 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at va 3 savol (120 so'zdan qisqa Ester 10 da 5 lug'at), xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor; sort 27. She'rlar (Hakamlar 5, 1 Shomuil 2, 2 Shomuil 1, 22, 23, 1 Solnomalar 16 va boshqalar) `meta.verse_lines` bilan qator-qator, hech qayerda « / » yo'q. «Diniy kitoblar» javoniga janri bo'yicha o'zi tushadi, JS o'zgarmadi. Muqova: `fronted/lit-covers/holy-bible-5.v1.jpg` / `.webp` — «V» II–IV dagi raqam o'lchami va joyida. I–IV jildlar o'zgarmadi. `lit-sync` orqali bazaga yoziladi.
- 2026-12-23 · «Muqaddas Kitob VI: Payg'ambarlar» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Payg'ambarlar deganini qo'shing»): `content/adabiyot/holy-bible-6.json` — alohida asar (`part` = Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel, Hosea, Joel, Amos, Obadiah, Jonah, Micah, Nahum, Habakkuk, Zephaniah, Haggai, Zechariah, Malachi; `parts_are_sections`, `bob_in_part`), 250 bob (66+52+5+48+12+14+3+9+1+4+7+3+3+3+2+14+4), 5490 oyat, 2136 xatboshi, ~156.5 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at va 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor; sort 28. She'rlar (759 xatboshi) `meta.verse_lines` bilan qator-qator, inglizcha va o'zbekcha qatorlar soni teng, hech qayerda « / » yo'q; WEB nasr qilib bosgan boblar (masalan Ishayo 12–25) nasrligicha qoldi. «Diniy kitoblar» javoniga janri bo'yicha o'zi tushadi, JS o'zgarmadi. Muqova: `fronted/lit-covers/holy-bible-6.v1.jpg` / `.webp` — «VI» II–V dagi raqam o'lchami va joyida. I–V jildlar o'zgarmadi. `lit-sync` orqali bazaga yoziladi.
- 2026-12-23 · «Muqaddas Kitob VII: Havoriylar, maktublar va Vahiy» (World English Bible, jamoat mulki, eBible.org USFX nashridan) javonga chiqarildi (egasi: «Oxirgisini ham qo'shing»): `content/adabiyot/holy-bible-7.json` — alohida asar (`part` = Acts, Romans, 1–2 Corinthians, Galatians, Ephesians, Philippians, Colossians, 1–2 Thessalonians, 1–2 Timothy, Titus, Philemon, Hebrews, James, 1–2 Peter, 1–3 John, Jude, Revelation; `parts_are_sections`, `bob_in_part`), 171 bob (28+16+16+13+6+6+4+4+5+3+6+4+3+1+13+5+5+3+5+1+1+1+22), 4179 oyat, 1252 xatboshi, ~94.7 ming so'z, har xatboshiga to'liq o'zbekcha tarjima (WordDrop'niki), har bobga 8 lug'at va 3 savol, xulosa va izoh; 1–2-boblar bepul; daraja B2; `warn_uz` bor; sort 29. She'rlar (73 xatboshi) `meta.verse_lines` bilan qator-qator, inglizcha va o'zbekcha qatorlar soni teng, hech qayerda slash yo'q; Rimliklarga maktubning yakuniy duosi bu nashrda 14-bob oxirida. «Diniy kitoblar» javoniga janri bo'yicha o'zi tushadi, JS o'zgarmadi. Muqova: `fronted/lit-covers/holy-bible-7.v1.jpg` / `.webp` — «VII» II–VI dagi raqam o'lchami va joyida. I–VI jildlar o'zgarmadi; Bibliya shu bilan to'liq. `lit-sync` orqali bazaga yoziladi.
- 2026-12-23 · «Ochlik san'atkori» (Franz Kafka, Ein Hungerkünstler, 1922) javonga chiqarildi (egasi: «Ushbu ikkita muqova bilan Kafka asarlarini ham, navbatma-navbat qo'shing»): `content/adabiyot/kafka-a-hunger-artist.json` — to'liq matn, inglizchasi nemischa asl nusxadan (Project Gutenberg #30655) WordDrop'ning o'z tarjimasi, har xatboshiga o'zbekcha tarjima ham WordDrop'niki; asl hikoya bobsiz, WordDrop 5 bobga ajratdi (The Cage, Forty Days, The Photographs, On the Way to the Stables, The Panther), 47 xatboshi, ~4,1 ming so'z, har bobga 10 lug'at va 3 savol, xulosa va izoh; 1-bob bepul; daraja B2–C1; `warn_uz` bor; sort 17; «Ekzistensializm» javoni (janr bo'yicha, JS o'zgarmadi). Muqova egasi yuborgan rasmdan (`lit-covers/kafka-a-hunger-artist.v1`). lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
- 2026-12-23 · «Jazo koloniyasida» (Franz Kafka, In der Strafkolonie, 1919) javonga chiqarildi (o'sha so'rov, ikkinchi asar): `content/adabiyot/kafka-in-the-penal-colony.json` — to'liq matn, inglizchasi nemischa asl nusxadan (Project Gutenberg #25791) WordDrop'ning o'z tarjimasi, har xatboshiga o'zbekcha tarjima ham WordDrop'niki; asl qissa bobsiz, WordDrop 14 bobga ajratdi, 117 xatboshi, ~11,7 ming so'z, har bobga 10 lug'at va 3 savol, xulosa va izoh; 1-bob bepul; daraja B2–C1; `warn_uz` bor; sort 18; «Ekzistensializm» javoni. Uzun nutqda har yangi xatboshi qayta qo'shtirnoq bilan ochiladi. Muqova egasi yuborgan rasmdan (`lit-covers/kafka-in-the-penal-colony.v1`). lit-sync faqat shu id bilan.

## 2026-12-22 — Multilevel: umumiy dizayn va moslashuvchanlik
- ml.v116.js: lobbi ikki guruh (To'liq sinov imtihoni / Mashq qilish). Mashqlar Listening, Writing, Speaking bo'yicha ajratilgan, har qator o'z mashqini to'g'ridan-to'g'ri ochadi. Imtihon va natija ekranlari umumiy ranglar va tungi rejimga o'tdi.
- mlmap.v7.js, mlsp.v11.js: qisqa kirish, rejim va «Boshlash» doim ko'rinadigan pastki panelda. `open({go})`: guide / course.
- mlsk.v7.js, mlp5.v3.js: umumiy sarlavha, yotiq telefon ekrani va planshet tuzatildi (umumiy `skCss` versiyasi 4 — ikkala faylda bir xil bo'lishi shart). mlwr.v8.js: 360 px da kesilgan Part 2 kartasi. `open({go})`: 1.1 / 1.2 / 2 / 3 / plan / mock.
- QA: `scripts/qa/ml.py <test.json>` (yangi), `mlsk.py` ga `tb` va `ls`.

## 2026-12-22 — Writing pochtasi (mlpost.v1)
- Yangi modul: `mlpost.v1.js` (mexanika), `mlpost.data.v1.js` (mazmun), `mlpost.art.v1.js` (SVG manzaralar). `#mlpost`, `__wdOpenMLPost({go})`. Kirish: Writing bosh sahifasi (mlwr.v9.js) va lobbi (ml.v117.js).
- Pochta yo'li (1.1, 1.2, Part 2): xat, ko'prik, uylar, poyezd. «Muammo va yechim»: nosozlik, hisobot, sim, bino, tok.
- Gaplar generatsiya qilinadi: 20 mavzu + 12 muammo × 69 ibora × 32 tuzilma. Mazmun o'zgarsa `node scripts/qa/mlpost_data.js`, keyin `python3 scripts/qa/mlpost.py`.
- Saqlash: localStorage `wd_mlpost_v1` + wd_state ichida `mlPost` (app.svg-ikonkalar.b1943c18.js, bitta maydon qo'shildi). AI: ml-wr `wr_score`, kunlik limit umumiy.

## 2026-12-22 — Namunalar va «So'zlar bog'i» (mlwr.v10, mlwords.v1)
- Part 2: 84 savol (50 yangi: `tools/mlwr_p2b.py`), yangi tur `both` («Discuss both views»). `rep` — mavzu tushgani haqida Telegram kanallaridagi xabar sanasi, rasmiy emas. Rol izohlari savol turiga qarab: `ROLEQ` (`tools/mlwr_p2.py`).
- Namunalar: `nmSheet` ro'yxati (filtr, qidiruv), tepada turadigan sarlavha, oxirgi namuna eslab qolinadi.
- `mlwords.v1.js`: so'zga bosish yoki belgilash → lug'aviy tarjima → saqlash. Bog' (1/3/7/21/60 kun), «Yomg'ir» o'yini. Saqlash: `wd_mlwords_v1` + wd_state ichida `mlWords` (app.svg-ikonkalar.4336f9fe.js).
- Lug'at: `tools/mlwr_dict.py` → `python3 tools/mlwr_content.py && python3 tools/mlwr_words.py` → `ml-wr/dict.v1.json` (`pip install simplemma`). O'zgarsa yangi versiya nomi.
- Lug'atda yo'q ibora va gaplar: ml-wr `wr_dict` (AI, wd_tg_kv `wrd:<hash>` umumiy kesh, kuniga 80 ta yangi, Writing tekshiruvi limitiga kirmaydi).
- QA: `python3 scripts/qa/mlwords.py ph|dk|sm|ls|pc`.
- mlwr.v11.js: «Barcha namunalar» qalqib chiqadigan oynadan oddiy sahifaga o'tdi (telefonning ichki brauzerida ro'yxat bo'sh chizilgan edi; kompyuterda takrorlanmadi).

## 2026-12-23 — Asosiy takrorlash: «Rasadxona» (takror.v1.js)
- Egasi: eski takrorlash «slop va zerikarli», to'liq qayta dizayn. Suv/tomchi mavzusi ishlatilmadi (egasi yoqtirmaydi).
- `takror.v1.js` — ko'rinish va mashqlar; `app.1-boshi.0f75a882.js` ichida faqat FSRS, navbat, statistika va `srsDropSvg` qoldi (eski hub/sessiya kodi olib tashlandi). `takror.v1.js` app.1-boshi'dan OLDIN yuklanadi.
- Yulduz = so'z (`skies()`: qo'shilgan tartibda 18 ta haqiqiy turkumga joylashadi, keyin «II» osmon). Ko'rinish: bo'sh / yangi / xiralashgan (muddati kelgan) / yonib turgan 4 daraja.
- Mashqlar (`pick`): tanlov, gap, harflarni ulash, eshitib ulash, yozish, karta, juftlash (`pairs`), yangi so'z bilan tanishuv (`meet`, baholanmaydi). Sessiya 20 tagacha. «Meteor» jadvalga ta'sir qilmaydi.
- Yo'l: `#takror`, Android «orqaga» bir qadam qaytaradi.
- Almashtirildi: keyingi bo'limga («Tosh») qarang.

## 2026-12-23 — Asosiy takrorlash: «Tosh» (tosh.v2.js), Rasadxona o'rniga
- Egasi Rasadxonani «generic» deb rad etdi; komiks uslubidagi idle sarguzashtni tanladi (2000-yillar 2D multfilmi, Sizif). Suv/tomchi va mavhum naqsh ishlatilmaydi.
- Fayllar: `tosh.v2.js` (o'yin, `takror.v1.js` bilan bir xil global nomlar, app.1-boshi'dan OLDIN), `tosh.art.v2.js` va `tosh.panels.v2.js` (canvas rasm, ochilganda yuklanadi), `tosh1/story.v1.json`, `tosh1/v` (hikoya ovozi), `tosh1/w` + `tosh1/words.v1.json` (so'z talaffuzi), `tosh1/s` (tovushlar), `tosh1/f.woff2` (Grandstander, OFL).
- Yasash: `python3 tools/tosh_story.py` → `tools/tosh_audio.py story` → `tools/tosh_audio.py words` (Kokoro); `tools/tosh_sfx.py`. Yangi so'z ovozi bo'lmasa `speak()` ishlaydi. Matn o'zgarsa yangi versiya nomi.
- Holat: `window.__wdTosh` ↔ wd_state `tosh` (app.svg-ikonkalar.623dc2b2.js): `m` metr, `b` keyingi voqea raqami, `g` ochilgan joy, `en` ko'rilgan uchrashuvlar, `ch` tanlovlar, `inv`, `up` lager, `wg` tirgak, `at` oxirgi hisob vaqti.
- Jadval (FSRS) o'zgarmagan. Yangi so'z: tanishuv → tanish → harflab (baholanadi) → yoddan (baholanadi). Xato so'z shu yo'lda yana ikki marta chiqadi.
- Iqtisod: metr = 1,4 yoki 2,8 × yo'l (1 / 1,6 / 2,2) × etik; sizsiz soatiga 4–13 metr, birinchi so'z muddati kelguncha. Tangalar: 5 + 10 + shart 6–24 + Balki 1–9, dovon sinovi 40. Lager jami ~3 540 WC, tirgak 25.
- Syujet: 44 voqea (0–10 800 m), 32 kichik uchrashuv takrorlanmaydi; uchrashuvlar tugasa keyingi voqea yaqinlashadi. 10 800 m dan keyingi davomi hali yozilmagan.
- Ovozlar `.gitignore` dagi `*.mp3` qoidasidan istisno. Yangi faylni sayt yangilanmasidan OLDIN so'ramang: Cloudflare o'rniga qaytgan HTML'ni bir yilga keshlaydi (v1 nomlari shu sabab tashlandi).
- Yo'l: `#takror`. QA: `python3 scripts/qa/tosh.py ph|sm|ls|pc` (begona uslub to'qnashuvini ham tekshiradi: `.xs`, `.card` kabi nomlar ilovada band).

## 2026-12-23 — «Tosh»: yo'ldagi odamlar (tosh.v5.js, tosh.art.v5.js, tosh.panels.v5.js, tosh1/people.v1.json)
- Ismlar: it **Argos** (Balki emas), mayoqdagi bola **Nino** (Karim o'rniga). «Balki, Vergul, Nuqta» kabi so'z-ismlarni va kasb nomlarini egasi rad etgan, jonli odam ismlari ishlatiladi.
- Mehmonlar: Arsen (unutilayotgan 3 so'zni o'g'irlaydi, 24 soat), Viktor (haftada 5 mustahkam so'z), Mila (8 qismli xat, har buklam bitta so'z), Leo va Teo (o'xshash so'zlar), Nino (qiyin so'zga o'xshatish, `it.mn`), Remi (so'nggi 7 kun oldingi 7 kunga qarshi). Kuniga ko'pi bilan bitta mehmon.
- Holat: `T.pp[k]={n,at,s,l,w}`, `T.vc` hozirgi mehmon, `T.vd` oxirgi mehmon kuni. Hech bir so'z o'chmaydi. Muddati kelmagan so'zga faqat yozma sinovda (Arsen, Nino) baho qo'yiladi: `start('vis',…,{g})`.
- Har 2 tashrifda bittadan kichik hikoya ochiladi (Hikoya sahifasi, «Yo'ldagi odamlar»).
- Yasash: `python3 tools/tosh_people.py` → `tools/tosh_audio.py people` (`tosh1/p`). Bolalar ovozi balandligi ko'tarilgan, Remi ovozi qahramon ovozidan aralashtirilgan. Hikoya: `story.v2.json`, o'zgargan kadr ovozi 5-maydonda (`r1`…).
- Rasm uslubi (v5, egasi namunalar bilan tasdiqlagan yo'nalish): toza multfilm. Qalin aniq kontur, tekis rang, bitta qirrali soya (`vol`, `cel`), katta oq ko'zlar, siluetli soch (`HR`), keng shim va krossovka. Foto-tekstura, don, yumshoq xiralik va tolali soch ISHLATILMAYDI (v4 shu sabab rad etilgan). Personajlar original, namunadagi qahramonlardan nusxa olinmaydi.
- Bosh 3/4 burilgan (`face0`, keshi `face`), gavda `stand`, `man`, yaqin kadr `bust`; kayfiyat: calm, up, sad, push, sleep; `tk` 0–2 gapirayotgan og'iz (ovoz chalinayotganda). Tezlik uchun kesh: `spr`, `road` bo'laklari, `bg`. Rasm ekran zichligida, 3x gacha.

## 2026-12-24 — So'z yo'li, Arsen va Argos, bannerlar (tosh.v6.js, tosh.art.v6.js, tosh.panels.v6.js)
- Har so'zda `it.k=[ma'no,quloq,imlo,gap,yod]` (0–3), `it.cf` (adashtirilgan so'zlar, ko'pi 3), `it.er` (oxirgi xato bosqichi), `it.pd` (yo'l tugagan, mukofot bir marta). Jadval FSRS'da o'zgarmagan, bu faqat QAYSI mashqni tanlaydi: `step` → `task1` → `pick`.
- Bir yo'lda bitta bosqich uchdan biridan oshmaydi (`start` ichida `pk`). Xato davosi `cure`, chalg'ituvchi javoblar `foes`, yangi so'z tanlash `fresh`.
- So'z bo'laklari: `tosh1/mind.v1.json` (848 so'z), `python3 tools/tosh_mind.py lex.tsv tools/tosh_mind_no.txt`. Yolg'on bo'linish topilsa, `tosh_mind_no.txt` ga so'z qo'shiladi.
- Argos holatlari: `o.pose` sit, scratch, beg, bow, lie, howl. Berilmasa har 6 soniyada almashadi. Kadr: `face:dog:bow` va h.k.
- Bannerlar: `tools/tosh_banner/list.js` (matn, kadr, joylashuv) → `python3 tools/tosh_banner/render.py` → `fronted/tosh1/ban/<id>.v1.jpg`. Yangi banner qo'shilsa, `tg-bot/tosh.ts` dagi `N` soni ham oshadi. Rasm o'zgarsa, versiyani (`v1`) oshirish shart: Cloudflare bir yil saqlaydi.
- Bot matni `tg-bot/tosh.ts` (sof funksiyalar): vaziyat due, streak, back, new, promo. Har chatning oxirgi 24 tanlovi `wd_tg_kv` da `tosh-ban:<chat>`. Rasm ketmasa, matn o'zi boradi.
- Havola: `app.html?takror=1` Takrorlashni ochadi.
- Chiqarish tartibi: avval sayt (bannerlar), u tayyor bo'lgach bot.
- Surish holatlari (`POS`: lean, walk, strain, shoulder, hug, back; `mixP` silliq o'tkazadi). Sabab `tosh.v6.js` dagi `poz()` da: mustahkam so'z yoki 5+ ketma-ket → walk, qiyin so'z yoki yomg'ir/shamol → strain, xato → hug, so'ng to'g'ri javobgacha back, oxirgi 2 so'z → shoulder. Tosh hajmi `load2()` (qolgan so'zlar), nishablik yo'lga qarab. Kadrda: `road:push:back`.
- Og'iz: `tosh1/lips.v1.json` (14 kadr/s, 0–7 shakl), `python3 tools/tosh_lips.py`. Yangi ovoz qo'shilsa, qayta yasaladi. Ijro: `mouth()` → `tk`.
- Komiks belgilari `emo()`: bang, stars, vein, sweat, spark, puff, faqat sababi bor joyda.
- Muhit (`T.env`: 'std' odatiy, aks holda haqiqiy; `T.reg` hudud): `envNow()` quyosh va oy o'rnini, fazasini (`astro`), faslni va MET Norway ob-havosini (`wxGet`, 40 daqiqa kesh, `localStorage wd_wx_<hudud>`) yig'ib, `A.env(e)` ga beradi. Ranglar `envPal`, ob-havo `weather`, o'simliklar `tree0/bush0/flow0/tuft0`, yangi yil `elka0`, `lights`. Hikoya kadrlari doim odatiy. Open-Meteo ishlatilmaydi: bepul rejimi tijoriy emas. MET Norway manbasi sozlamada ko'rsatiladi (shart).
- Qo'llar Noto Emoji'dan (Google, Apache 2.0; `tosh1/NOTICE.txt` saqlanishi shart), rangi va konturi moslangan: `HND` push, wave, point, fist, offer, thumb. Qo'lda chizilgan variantlar uch marta rad etilgan, qaytarilmasin. `push` rasmidan faqat kaft olinadi (bilak bo'lagi kesiladi): qo'lda bitta tirsak va bitta kaft bo'g'imi bo'ladi, ikkinchi bukilish xato. Og'iz bitta markazdagi silliq egri chiziqlar.

## 2026-12-24 — Yangi asar: Nikolay Gogol, «The Nose» / «Burun» (to'liq matn) (egasi: «Gogolni qo‘shing»)
- `content/adabiyot/gogol-the-nose.json`: to'liq matn (`edition: full`), daraja B2–C1. Inglizchasi ruscha asl nusxadan WordDrop'ning o'z tarjimasi, har xatboshiga o'zbekcha tarjima ham WordDrop'niki.
- Gogolning uch qismi saqlangan (`part` 1–3), WordDrop ularni 12 bobga ajratdi: 188 xatboshi, ~10 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. Senzura almashtirgan sobor sahnasi asl holida.
- 1-bob bepul, `sort` = 19. Janr: «Hikoya», «Klassika», «Satira» («Klassik nasr» javoni, JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/gogol-the-nose.v1.jpg` / `.webp`, 600×927.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).

## 2026-12-24 — Yangi asar: Edgar Allan Poe, «The Tell-Tale Heart» / «Fosh etuvchi yurak» (to'liq matn) (egasi: «Poe ni qo'shing»)
- `content/adabiyot/poe-the-tell-tale-heart.json`: to'liq matn (`edition: full`), daraja B2–C1. Inglizchasi Poning asl matni (Standard Ebooks, Gutenberg #2148 bilan so'zma-so'z solishtirilgan; kursiv olib tashlangan), har xatboshiga o'zbekcha tarjima WordDrop'niki.
- WordDrop hikoyani 5 bobga ajratdi: 35 xatboshi, ~2,1 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. `part` yo'q (2026-12-25 da ortiqcha «1-qism / 2-qism» yozuvlari olib tashlandi, egasi: «Ha, olib tashlang»).
- 1-bob bepul, `sort` = 20. Janr: «Hikoya», «Klassika», «Gotika» («Klassik nasr» javoni, JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/poe-the-tell-tale-heart.v1.jpg` / `.webp`, 600×960.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).

## 2026-12-24 — Yangi asar: Gaston Leroux, «The Phantom of the Opera» / «Opera sharpasi» (to'liq matn) (egasi: «Phantom ni qo'shing»)
- `content/adabiyot/leroux-phantom-of-the-opera.json`: to'liq matn (`edition: full`), daraja B2–C1. Asosi 1911-yilgi inglizcha tarjima (Gutenberg #175, Standard Ebooks bilan so'zma-so'z solishtirilgan). U fransuzcha asl matnga (1910, Gutenberg #62215) nisbatan beshdan biriga yaqin qisqa edi: tushib qolgan ~19 ming so'z fransuzchadan WordDrop tarjimasida qo'shildi, bir nechta ma'no xatosi tuzatildi.
- 29 bob (muqaddima, I–XXVII, epilog; 1911-yilgi nashr IV va V boblarni qo'shib yuborgan edi, ajratildi): 2631 xatboshi, ~102 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. She'r va ariyalar qatorma-qator (`\n`).
- 1-bob (muqaddima) bepul, `sort` = 20. Janr: «Roman», «Klassika», «Gotika» («Klassik nasr» javoni, JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/leroux-phantom-of-the-opera.v1.jpg` / `.webp`, 600×923.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).

## 2026-12-24 — Yangi asar: Victor Hugo, «The Hunchback of Notre-Dame» / «Notr-Dam bukrisi» (to'liq matn) (egasi: «Hunchbackni qo'shing»)
- `content/adabiyot/hugo-the-hunchback-of-notre-dame.json`: to'liq matn (`edition: full`), daraja C1. Asosi Isabel F. Hapgood tarjimasi (1888, Gutenberg #2610, Standard Ebooks bilan solishtirilgan). Fransuzcha asl matn (Gutenberg #19657) bilan boshidan oxirigacha solishtirildi: bob tushib qolmagan, tushib qolgan gap va iboralar qo'shildi, xato o'girilgan so'z va raqamlar tuzatildi.
- 60 bob (I–XI kitoblar, 59 bob, shu jumladan 1832-yilgi uch bob, va 1832-yilgi muallif izohi): 4201 xatboshi, ~184 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. She'r va qo'shiqlar qatorma-qator (`\n`, `verse_lines`).
- Esmeralda 16 yoshda: uning tanasi hirs bilan tasvirlangan sanoqli jumlalar ikkala tilda qisqartirildi, voqealar o'zgarmadi (nashr izohida aytilgan).
- 1-bob bepul, `sort` = 21. Janr: «Roman», «Klassika», «Gotika» (JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/hugo-the-hunchback-of-notre-dame.v1.jpg` / `.webp`, 600×923.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-24 — Ob-havo tumangacha (tosh.v7.js)
- `VIL`/`REG`: 14 hudud, 175 tuman va viloyatga bo'ysunuvchi shaharlar (203 joy). Koordinatalar: GeoNames (CC BY 4.0), Vikipediya; bir necha tuman markazi taxminiy (Angor, Muzrabot, Oltinsoy, Qiziriq, Uzun, Termiz tumani, Sirdaryoning kichik tumanlari, Mingbuloq, Ko'kdala, Samarqand tumani, Yuqori Chirchiq, Zangiota, Bo'ston, Farg'ona tumani, Taxiatosh).
- `T.reg` = `viloyat:nom`; eski qiymat (faqat viloyat) viloyat markaziga tushadi. Joy tanlanmagan bo'lsa ob-havo so'ralmaydi (ilgari jimgina Toshkent edi), hub'da «Tumanimni tanlash» chiqadi.
- «Joylashuvimni aniqlash»: brauzer nuqtasidan eng yaqin markaz (`near`), nuqta saqlanmaydi va hech qayerga yuborilmaydi. Shu uchun `_headers` da `geolocation=(self "https://web.telegram.org")`.

## 2026-12-25 — Telefonda qotish: kutubxona va Tosh (lit.v130.js, tosh.art.v7.js, tosh.v7.js) (egasi: «mobil qurilmalarning ko'pchiligi uchun qotib qolar ekan… sifat ham buzilmasligi kerak»)
- Asosiy sabab: to'liq ekranli bo'lim ochiq turganda orqadagi `#app` dagi cheksiz animatsiyalar har kadrda uslubni qayta hisoblatgan. Endi `body.lit-open` / `body.ts-open` da `#app` ga `content-visibility:hidden` qo'yiladi (siljish joyi saqlanadi). Yangi to'liq ekranli bo'limga ham shuni qo'ying.
- `lit.v130.js` (`lit.v129.js` o'rnida; keyingi tuzatishlar faqat v130+ ga, v129 eski ochiq sahifalar uchun bir nashr turadi): javon shishasida `backdrop-filter` yo'q, o'rniga har kitobning pastki qismida bir marta chiziladigan xira nusxa (`.lj-bl`); bobda so'zlar faqat ekranga yaqin xatboshilarda bosiladigan qilinadi (`live`, birinchi 8 tasi darhol); xatcho'p lentasi SVG emas canvas; o'qish chizig'i `transform`; qidiruv faqat javonni yangilaydi (140 ms). Siljiyotgan element ustiga `backdrop-filter` qaytarilmasin.
- `tosh.art.v7.js`: jonli sahna (`canvas.__lv`) `liveBg` bilan chiziladi: osmon va dengiz 8 kadr/s, `mid1`/`mid2` qatlamlari 240 px li tayyor bo'laklar (`strips`), kir va chiroqlar alohida (`wires`), mayda toshlar yo'l bo'lagida (`peb`), jihozlar `spr`. Hikoya kadrlari eski `bg` yo'lida. Ko'rinish v6 bilan solishtirilgan, farq 1% dan kam.
- `tosh.v7.js` `pace()`: tezlik darajasi (to'liq, 2x, 2x + 30 kadr, 1.5x + 30 kadr) o'lchanib, `wd_ts_pace` da saqlanadi.

## 2026-12-25 — Yangi asar: Edgar Allan Poe, «The Cask of Amontillado» / «Amontilyado bochkasi» (to'liq matn) (egasi: «3. Ni tanlayman»)
- `content/adabiyot/poe-the-cask-of-amontillado.json`: to'liq matn (`edition: full`), daraja C1. Inglizchasi Poning asl matni (Standard Ebooks, Gutenberg #1063 bilan so'zma-so'z solishtirilgan; kursiv olib tashlangan, «Montressor» bosma xatosi to'g'rilangan), har xatboshiga o'zbekcha tarjima WordDrop'niki.
- WordDrop hikoyani 5 bobga ajratdi, bob nomlari ham bizniki (`part` yo'q): 98 xatboshi, ~2,3 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh.
- 1-bob bepul, `sort` = 20. Janr: «Hikoya», «Klassika», «Gotika» («Klassik nasr» javoni, JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/poe-the-cask-of-amontillado.v1.jpg` / `.webp`, 600×958.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).

## 2026-12-25 — Yangi asar: E. T. A. Hoffmann, «The Sandman» / «Qumchi» (to'liq matn) (egasi: «Mana muqovasi»)
- `content/adabiyot/hoffmann-the-sandman.json`: to'liq matn (`edition: full`), daraja C1. Inglizchasi J. T. Bealby tarjimasi (1885, «Weird Tales», Gutenberg #31377), nemischa asli (Gutenberg #6341) bilan solishtirilgan: tushib qolgan xatboshi yo'q, besh joy asliga qarab tuzatildi (nashr izohida yozilgan). Har xatboshiga o'zbekcha tarjima WordDrop'niki.
- WordDrop hikoyani 18 bobga ajratdi, bob nomlari ham bizniki (`part` yo'q): 204 xatboshi, ~14,6 ming so'z, har bobda 9–10 lug'at va 3 savol, xulosa va izoh.
- 1-bob bepul, `sort` = 20. Janr: «Hikoya», «Klassika», «Gotika» («Klassik nasr» javoni, JS o'zgarmadi).
- Muqova: egasi yuborgan rasm (asli 259×400), `fronted/lit-covers/hoffmann-the-sandman.v1.jpg` / `.webp`, 600×927. Rasmda ism «Hoffman» deb yozilgan, kutubxonada to'g'risi «Hoffmann».
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-25 — Yangi yil bezagi ko'zga tashlanadigan bo'ldi (tosh.art.v8.js, tosh.v8.js) (egasi: «Nimaga yangi yil mavzusi juda pas va sezilmas»)
- Sabab: archa har ~1240 birlikda bitta edi, chiroqlar faqat `town` da uylar orasida, qahramonlarda bezak yo'q edi.
- 15-dekabr–10-yanvar (`newY`): kadr tepasida chiroqlar (`festoon`), tosh atrofida chiroqlar (`wreath`, to'g'ri javobda hammasi yonadi), dam olish joyida katta archa va sovg'alar (`o.nx` — turgan joy), yo'l bo'ylab archalar ikki barobar tez, qor bo'lsa qor odam, qalpoqlar (Nazo va Remi'dan tashqari), it bug'u shoxida, qahramon sovg'a qutisida o'tiradi. Tunda mushak (`salute`), 31-dekabr 18:00 dan 1-yanvar 05:00 gacha ko'p (`EV.eve`).
- «Haqiqiy» rejimda ob-havo haqiqiyligicha qoladi (qor faqat rostdan yog'sa), «Odatiy» rejimda bayram kunlari doim qorli.
- `nySay()`: sahnadagi narsaga bog'langan bayram so'zlari. Miltillash 3 holatli tayyor rasm bilan, kadrga ortiqcha yuk yo'q. Chiroqlar toshdagi so'zni yopmasin.
## 2026-12-25 — Yangi asar: Franz Kafka, «The Judgment» / «Hukm» (to'liq matn) (egasi: «Kafka ni tanlayman»)
- `content/adabiyot/kafka-the-judgment.json`: to'liq matn (`edition: full`), daraja B2–C1. Inglizchasi WordDrop'ning nemischadan o'z tarjimasi («Das Urteil», Kurt Wolff, 1916, Gutenberg #21593), har xatboshiga o'zbekcha tarjima ham WordDrop'niki. Nemischa matn ikkinchi nusxa bilan solishtirilgan: tushib qolgan joy yo'q.
- WordDrop hikoyani 8 bobga ajratdi, bob nomlari ham bizniki (`part` yo'q): 89 xatboshi, ~4,5 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh.
- 1-bob bepul, `sort` = 17. Janr: «Hikoya», «Klassika», «Ekzistensializm» (JS o'zgarmadi).
- Muqova: egasi yuborgan rasm, `fronted/lit-covers/kafka-the-judgment.v1.jpg` / `.webp`, 600×900.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-25 — Yangi asar: Karel Čapek, «R.U.R.» (to'liq matn) (egasi: «1. ni tanlaymiz»)
- `content/adabiyot/capek-rur.json`: to'liq pyesa (`edition: full`), daraja B2–C1. Inglizchasi WordDrop'ning chexchadan o'z tarjimasi (Project Gutenberg #13083; u yerda qaysi bosma nashrdan olingani yozilmagan), o'zbekcha tarjima ham WordDrop'niki. So'zlovchilar ketma-ketligi chexcha matn bilan solishtirilgan, o'zbekchasi boshidan oxirigacha qayta o'qilgan: tushib qolgan gap yo'q.
- Muqaddima va uch pardani WordDrop 17 bobga ajratdi, bob nomlari ham bizniki (`part` yo'q): 282 xatboshi, ~24,9 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh.
- Pyesa ko'rinishi: `meta.verse_lines: true`, har bir gap o'z qatorida (`\n`), so'zlovchi nomi boshida, remarkalar qavsda.
- 1-bob bepul, `sort` = 17. Janr: «Pyesalar», «Distopiya», «Ilmiy fantastika», «Klassika» (JS o'zgarmadi).
- Muqova: egasi yuborgan rasm (asli 405×648), `fronted/lit-covers/capek-rur.v1.jpg` / `.webp`, 600×960.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-25 — «Tosh», ikkinchi kitob (tosh.v9.js, tosh.art.v9.js, tosh.panels.v7.js, tosh1/story.v3.json, people.v2.json, lips.v2.json) (egasi: «Camusdek»)
- Reja: umid → shubha → absurd → jimlik → isyon. 37 voqea (10840–19340 m), 24 kichik uchrashuv. Qoida: hikoya qorayadi, o'yin jazolamaydi (so'z ham, metr ham yo'qolmaydi); hazil quruq; oxiri tanlov, umidsizlik emas. O'ziga zarar mavzusi yo'q va qo'shilmaydi.
- Matn: `tools/tosh_book2.py` (tosh_story.py o'zi ulaydi, `e<N>` raqamlari o'zgarmasligi uchun yangisi faqat oxiriga). Odamlar: `tools/tosh_people2.py`. Ovoz: `tosh_audio.py story|people` (Otto `radio()` suzgichidan o'tadi), so'ng `tosh_lips.py`. Shovqin: `s/static.mp3` (`tosh_sfx.py`).
- Joylar: `hope, tracks, gate, still, dawn`. Palitra o'ziniki, relyef `AL` orqali eskisidan (down, snow, desert, cloud, olive). Kodda qor yoki tovush tekshirilsa `bk()` ishlatiladi, `act().k` emas. «still» — `pal()` rangni oladi, faqat odam va it rangda (`keepC`); u yerda mehmon ham, ob-havo ham, bayram bezagi ham yo'q. `quietday` voqeasi ataylab matnsiz va tovushsiz (`QT`).
- Mehmonlar: Rosa — `shop()`, so'z juftlari `C` (noto'g'ri variant inglizchada aytilmaydigan bo'lsin); Otto — `tune()`, `[to'g'ri|o'xshash|o'xshash]`, qayta tinglaganda `NZ` pasayadi; Emil — `aloud()`: nutqni tanish → yozib olib solishtirish → shunchaki aytish. Aytilgan so'zlar `T.em` da, uning toshida ko'rinadi.
- Xarita: 44-voqeadan keyin `mapArt2`.
- Izlar (`trackA`): perspektivada; tosh izi, uning ichida oyoq izi, yonida it panjasi. Bir marta chizilib, tayyor rasm qayta ishlatiladi.
## 2026-12-25 — Yangi asar: Max Stirner, «The Ego and Its Own» / «Yagona va uning mulki» (to'liq matn) (egasi: «Ha qo'shing»)
- `content/adabiyot/stirner-the-ego-and-its-own.json`: to'liq matn (`edition: full`), daraja C1. Inglizchasi WordDrop'ning nemischadan o'z tarjimasi («Der Einzige und sein Eigentum», Projekt Gutenberg-DE matni; shubhali joylar va muallifning 10 ta izohi birinchi nashr, Leypsig, Otto Wigand, 1845, bo'yicha Deutsches Textarchiv'da tekshirilgan), o'zbekcha tarjima ham WordDrop'niki. Bayington tarjimasi (1907, Gutenberg #34580) faqat ma'noni solishtirish uchun ishlatilgan. Hamma bob ikkinchi marta o'qib chiqilgan: tushib qolgan xatboshi yo'q.
- 55 bob, `part` = kitobning o'z bo'limlari (`parts_are_sections`), uzun bo'limlarni WordDrop kichik boblarga ajratdi: 1555 xatboshi, ~139,8 ming so'z, har bobda lug'at va 3 savol, xulosa va izoh. Muallif izohlari matn ichida `[Stirner's note: …]` / `[Shtirner izohi: …]`.
- She'riy parchalar `\n` bilan alohida qatorlarda (`meta.verse_lines: true`).
- 1-bob bepul, `sort` = 54. Janr: «Falsafa», «Klassika», «Ekzistensializm» («Falsafa» javoni, JS o'zgarmadi). Din, xalqlar va yahudiylar haqidagi davrga xos keskin gaplar `warn_uz` da ogohlantirilgan.
- Muqova: egasi yuborgan rasm (736×1103), `fronted/lit-covers/stirner-the-ego-and-its-own.v1.jpg` / `.webp`, 600×899. Undagi «A new translation for modern readers» yozuvi boshqa nashrniki, nashr izohida aytilgan.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-25 — Yangi asar: Jean Webster, «Daddy-Long-Legs» / «Uzunoyoq dadajon» (to'liq matn) (egasi: «1. ni tanlaylikchi?»)
- `content/adabiyot/webster-daddy-long-legs.json`: to'liq matn (`edition: full`), daraja B1–B2. Muallifning asl inglizchasi (1912, Project Gutenberg #157, ingliz imlosi), o'zbekcha tarjima WordDrop'niki. Inglizcha matn manba bilan so'zma-so'z solishtirilgan, o'zbekchasi boshidan oxirigacha inglizchasi bilan qayta o'qilgan: tushib qolgan joy yo'q.
- Kitobda bob yo'q: muqaddima va xatlar 24 bobga jamlangan, bob nomlari WordDrop'niki (`part` yo'q): 1031 xatboshi, ~37,3 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh.
- Xat sanasi, murojaati, imzosi va P.S. o'z qatorida (`\n`, `meta.verse_lines: true`), she'rlar ham qatorma-qator. Judi chizgan rasmlar o'rnida `[Drawing: …]` / `[Rasm: …]` tavsifi bor (1912-yilgi nashrga qarab yozilgan).
- Doimiy nomlar: Daddy-Long-Legs = Uzunoyoq dadajon, Daddy dear = dadajonginam, Master Jervie = janob Jervi, Trustee = Homiy, John Grier Home = Jon Grier Uyi, Lock Willow = Lok-Uillou.
- 1-bob bepul, `sort` = 22. Janr: «Roman», «Klassika», «Ulg'ayish romani» («Klassik nasr» javoni, JS o'zgarmadi). Oxiridagi sir blurb va qahramonlar ro'yxatida ochilmagan: shundayligicha qolsin.
- Muqova: egasi yuborgan rasm (735×1137), `fronted/lit-covers/webster-daddy-long-legs.v1.jpg` / `.webp`, 600×928.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-26 — Yangi asar: L. M. Montgomery, «The Blue Castle» / «Moviy qasr» (to'liq matn) (egasi: «1. ni qo'ldan yasalgan muqova bilan qo'shib tursangiz»)
- `content/adabiyot/montgomery-the-blue-castle.json`: to'liq matn (`edition: full`), daraja B2–C1. Muallifning asl inglizchasi (1926, Project Gutenberg #67979), yigirmaga yaqin terish xatosi Standard Ebooks nashri bilan solishtirib tuzatilgan; o'zbekcha tarjima WordDrop'niki.
- Kitobdagidek 45 bob (`part` yo'q), 1541 xatboshi, ~68 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. Bob nomlari WordDrop'niki (asl nusxada faqat raqam).
- She'riy satrlar o'z qatorida (`\n`, `meta.verse_lines: true`): 11- va 38-boblar.
- Doimiy nomlar: Valancy = Valansi (Doss), Barney Snaith = Barni Sneyt, Roaring Abel = Guldurak Abel, Cissy = Sissi, Mistawis = Mistavis, Deerwood = Dirvud, Moonlight = Oydinim, Bluebeard's Chamber = Ko'ksoqol xonasi. Valansi bilan Barni 26-bobdan «sen»lashadi.
- 1-bob bepul, `sort` = 23. Janr: «Roman», «Klassika», «Sevgi» («Klassik nasr» javoni, JS o'zgarmadi). Syujet burilishlari blurb va qahramonlar ro'yxatida ochilmagan: shundayligicha qolsin.
- Muqova: egasi yuborgan rasm (736×1103), `fronted/lit-covers/montgomery-the-blue-castle.v2.jpg` / `.v2.webp`, 600×899 (2026-12-26 dan). Birinchi kechadagi vaqtinchalik muqova `.v1.*` bo'lib qolgan, endi ishlatilmaydi.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-26 — So'z ovozi butun ilovada (voice.v1.js, voice/, lit.v131.js, sat.v10.js, mlwords.v2.js, mlwr.v12.js) (egasi: «Telegramda jim-jit bo'lib qoladi»)
- Sabab: Telegram ichki brauzerida `speechSynthesis` yo'q; Kokoro so'zlari (4595) faqat Tosh'ga ulangan edi.
- `window.__wdVoice`: `say(matn)`, `speak(matn)` (Kokoro → qurilma → server), `warm([...])`, `has`. Yangi joyda so'z o'qitilsa `speechSynthesis` emas, shu ishlatiladi. Uzun matn (bob, test) bunga kirmaydi.
- Ro'yxat `voice/words.v1.txt`: qator raqami = id; id < 4595 — `tosh1/w/<id>.mp3`, qolgani 8 tadan `voice/<n>.bin` (Cloudflare 20 000 fayl chegarasi uchun; bir bob so'zlari bir to'plamga tushadi).
- Yangi so'z: kutubxonaga asar qo'shilgach yoki `tools/voice_extra.txt` ga yozib, `tools/word_audio.py list`, `gen`, `pack`. Ro'yxat faqat oxiridan o'sadi. Ro'yxat keshi 1 yil: fayl nomini `words.v2.txt` qiling (voice.v1.js → v2 va asbobda ham), eski `.bin` larga tegmang.
- `key()` JS va Python'da bir xil bo'lsin. Muqaddas Kitob lug'ati kirmagan (bazada yashirilgan). Fransuz tili o'zgarmadi.
## 2026-12-26 — Yangi asar: Jane Austen, «Persuasion» / «Ishontirish» (to'liq matn) (egasi: «3. Ni qo'shing»)
- `content/adabiyot/austen-persuasion.json`: to'liq matn (`edition: full`), daraja B2–C1. Muallifning asl inglizchasi (1817, Project Gutenberg #105), Standard Ebooks tekshirgan nusxasi bo'yicha; o'zbekcha tarjima WordDrop'niki.
- Kitobdagidek 24 bob (`part` yo'q), 1083 xatboshi, ~83 ming so'z, har bobda 10 lug'at va 3 savol, xulosa va izoh. Bob nomlari WordDrop'niki (asl nusxada faqat raqam). She'riy parcha yo'q.
- Doimiy nomlar: Anne = Enn, Wentworth = Uentvort, Sir Walter = ser Uolter, Lady Russell = ledi Rassel, Musgrove = Masgrouv, Kellynch Hall = Kellinch Xoll, Uppercross = Apperkross, Lyme = Laym, Cobb = Kobb, Bath = Bat, Baronetage = «Baronetlar kitobi», West Indies = Vest-Indiya.
- 1-bob bepul, `sort` = 24. Janr: «Roman», «Klassika», «Sevgi» («Klassik nasr» javoni, JS o'zgarmadi). Syujet burilishlari blurb va qahramonlar ro'yxatida ochilmagan: shundayligicha qolsin.
- Muqova: egasi yuborgan rasm (731×1080), `fronted/lit-covers/austen-persuasion.v1.jpg` / `.v1.webp`, 600×886; `cover.accent` #EFB0B6 (javondagi kitob mato rangi, muqova pushtisidan).
- Bu asar lug'ati Kokoro ro'yxatiga (`voice/words.v1.txt`) hali qo'shilmagan: ro'yxatda yo'q so'zlar qurilma yoki server ovozi bilan o'qiladi.
- lit-sync faqat shu id bilan ishga tushiriladi (Muqaddas Kitob I–VII bazada yashirilgan, ularni sinxronlamang).
## 2026-12-26 — Ovozlar aralashib ketishi tuzatildi (voice.v2.js, tosh.v10.js, app.svg-ikonkalar.46cfd1d5.js, app.html) (egasi: «keyinroq hammasi birdan aralashib chiqdi»)
- Sabab: server ovozida navbat yo'q edi, sekin tarmoqda bir nechta so'rov birga kelib ustma-ust yangrardi; Tosh'ning o'z pleyeri umumiysidan bexabar edi; WebAudio tovushlari tizim uyg'onguncha yig'ilib qolardi.
- Qoida: so'z va gap faqat `speak()` yoki `__wdVoice.speak()` orqali. Har so'rov oldingisini bekor qiladi (`run`, `__sRun`), kechikkani (4 s, server 8 s) yangramaydi. O'z pleyeri bor modul `__wdVoice.on(f)` bilan o'zini to'xtatadi va boshlashdan oldin `__wdVoice.stop()` chaqiradi. Keyingi so'zlar `warm()` bilan oldindan yuklanadi.
- Tekshirishda: sekin tarmoqda (3 s) 4 ta gap ketma-ket so'ralsa, faqat oxirgisi yangrashi kerak.
## 2026-12-26 — Do'kon «Tosh» ichiga ko'chdi (tosh.v11.js, tosh.art.v10.js, tosh.panels.v8.js, tosh1/shop.v1.json, lips.v3.json, app.1-boshi.53766240.js, app.5-profil.aaa52941.js, app.html) (egasi: «Wordcoin … shu o'yin bilan chambarchas bog'liq qiling»)
- Halqa: so'z eslash → tanga → Arsen rastasi → yo'lda foyda yoki ko'rinish → yana so'z. Bitta kirish: `WDTosh.openShop(bo'lim)`, bo'limlar `go`, `ups` (eski Lager), `wr`, `me`. Liga qulfi yo'q. Eski `#store-overlay` va `shopOpenSheet` oynasi olib tashlandi.
- Tovar, narx va gaplar faqat `tools/tosh_shop.py` da; so'ng `python3 tools/tosh_shop.py`, `tools/tosh_audio.py shop`, `tools/tosh_lips.py`. Chiqarilgan json o'zgarsa, nomini oshiring. Yangi kiyim: art'dagi `HAT/COAT/NECK/DHAT/DCOL/STN` ga chizma, shu kalit bilan `S` ga qator.
- Buyum rasmlari: `tools/tosh_items.py` (SVG, 240×240, pol y=216, kontur, uch xil rang: yorug', asosiy, soya) → `tosh1/it.v1.webp` atlasi. `ORD` va tosh.v11.js dagi `ITM` tartibi bir xil bo'lsin, yangisi oxiriga. Egasi tekis, hajmsiz buyumlarni rad etgan: narsa taxtada, qolipda yoki ilgichda tursin, havoda osilmasin; har birini 300 pikselda ko'rib tekshiring.
- Qoidalar: kiyim hech qachon kuch bermaydi; tasodifiy yutuq (quti, g'ildirak, garov) sotilmaydi, qaytarmang; ilgari olingan `inv` ishlayveradi (`premOwn`, `__wdPrem`). Savdolashish SRS jadvaliga yozmaydi, kuniga bir marta (`T.hg`).
- Holat: `T.own`, `T.wr`, `T.bag`, `T.pk`, `T.hg`, `T.shi`, `T.shs`. Buterbrod faqat xato bo'lganda, bo'r va shamol birinchi javobda sarflanadi. «Jimlik» bosqichida Arsen yo'q, savdo ham yo'q.
## 2026-12-26 — Rasta qotishi tuzatildi (tosh.v12.js, tosh.panels.v9.js, tosh1/its.v1.webp, app.html) (egasi: «Judayam qotyabdi»)
- Sabab: `vista:stall` osmon, tog' va peshtaxtani har kadrda boshidan chizardi, `pace()` esa `pg`/`com` sahifalarida ishlamaydi. Endi fon bir marta (`stBg`), sahifadagi jonli rasm oralig'i kadr narxiga qarab uzayadi (`pgc`), aylantirish paytida chizilmaydi (`scT`).
- Qoida: sahifada doim turadigan jonli `vista:` rasmning fonini keshlang. Yangi sahifani 6x sekinlashtirilgan protsessorda, 2,6x zichlikda, jim turganda ham, aylantirganda ham o'lchang. Topilmagan buyum soyasi tayyor atlas, `filter` ishlatmang.
## 2026-12-27 — Darslar bo'limi va 1-dars; yangi olashaqshaq (dars.v1.js, dars/, tosh.art.v11.js, tosh.v13.js, app.1-boshi.75a69217.js, app.svg-ikonkalar.fb696c5a.js, sw.js, app.html) (egasi: «maxsus o'sha tizimga … 1 chi dars sifatida, maxsus mashqlari bilan, tartibli qilib»)
- `window.WDDars`: ro'yxat → dars sahifasi (video, 4 mashq, qoidalar) → mashq. Bosh sahifadagi karta `WDDars.home()`, havola `app.html#darslar`. Fransuz tilida ko'rinmaydi.
- Yangi dars qo'shish: video sahnasi `tools/dars/d0N.js` va matni `d0N.py`, `python3 tools/dars/render.py d0N`; mashqlar `tools/dars/l0N.py` (matn, ovoz, qoidalarning videodagi soniyalari) → `dars/N.v1.json`, `Na…d.v1.bin`; muqova `k0N.js`; so'ng `dars.v1.js` dagi `LS` ga qator. Chiqqan faylning nomi (versiyasi) oshiriladi.
- Ko'rish tili o'zgarmasin: sariq a/an, qizil the, uzuq chiziqli bo'sh katak — artikl yo'q.
- Video ikki xil: 1080 (~20 MB) va 720 (~13 MB). Cloudflare Pages'da bitta fayl 25 MiB dan oshmasin. `sw.js` mp4 ga aralashmaydi (Range).
- Har xato javobda sabab va «Videodagi joyini ko'rish» (qoidaning bo'lagi) bor. O'tish chegarasi 70%, birinchi urinish hisoblanadi; mukofot faqat birinchi marta.
- Holat `window.__wdDars` (saveState → `dars`): `p` video joyi, `s` ko'rildi, `e` mashq foizlari, `r` qoida takrori (quti va muddat, 1/3/7/16/35 kun).
- Olashaqshaq: `bird()` art v11 ichida, tik turgani qatlam-qatlam keshlanadi (`spr`), uchishi `o.fly` bilan (qanot uch o'lchamda hisoblanadi). Egasi sun'iy qanot, oyoq va teskari mushtni rad etgan: `tools/dars/kit.js` dagi `fist`, `palm`, `cart`, `snail` tasdiqlangan namuna.
- Sinov: `python3 scripts/qa/dars.py ph|sm|pc`. Bot bannerlaridagi (`tosh1/ban`) olashaqshaq hali eski.
## 2026-12-29 — Alohida kutubxona ilovasi: asosi va 45 kitobning o'z joyi (kutubxona/, tarmoq `kutubxona`, main'da emas) (egasi: «full tizimni boshlang, endi haqiqiy, SAT kabi», keyin: «har xil jonsiz odamlardan to'ldirib tashlamang… sifatli dizaynda qilingan, lekin tuzilma o'xshash bo'lishi kerak»)
- `kutubxona/`: SAT kabi alohida ilova, paketsiz (`node build.mjs`). Baza, hisob, Pro va progress WordDrop bilan bitta. Kitoblar `wd_lit_works` dan o'zi keladi, yashirilganlari ko'rinmaydi.
- Birinchi 45 mavzu rad etildi: sahnalar odamlar bilan to'lgan va sifati past edi. Hammasi noldan qayta chizildi. **Qoida: kitob sahnalarida odam bo'lmaydi.** Tuzilish bitta (`49f-joy.js`): eshik, ortida kitobning joyi, so'zlar o'sha joydagi buyumlarni bittalab ochadi. Ro'yxati: `kutubxona/MAVZULAR.md`.
- Tekshirildi: 45 kitobning eshigi, ichi, bob boshi va matn ichidagi rasmlari haqiqiy brauzerda ko'rildi; `test/sinov.cjs` hammasida o'tdi. Tekshirilmadi: haqiqiy telefon, hisobga kirish.
- Kutilyapti: nomi va manzili (taklif: «Kutubxona», kutubxona.worddrop.uz), jonli chiqarishga ruxsat. WordDrop ichidagi kutubxona o'zgarmadi. `main` ga qo'shishdan oldin `fronted/kutubxona-namuna/` o'chiriladi.

## 2026-12-29 — Kutubxona: G'urur va xurofot mushuk bilan, xona qayta chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «bittalab, faqat men topgan kamchiliklarni tuzatamiz»)
- **Qoida: kamchiliklar bittalab, faqat egasi ko'rsatgani tuzatiladi.** Ko'pini birdan chiqarish aniqlikni tushirgan. Nomi va manzili keyinga qoldi.
- It o'rnida kutubxonaning o'z mushugi (`48-hamroh.js`): silindr, bo'yinbog' va frakda. O'qish siljisa yuradi, 5 soniya to'xtasa o'tirib qaraydi, siljisa turib davom etadi, orqaga siljisa orqaga buriladi. Boshqa kitoblarning mushugi egasiga shu yoqqandan keyin kiyintiriladi.
- «Zo'r, endi Frankenstein … gotik va ilmiy fantastik», «gul == olib tashlash», «apparat juda sifatli va aniq bo'lsin»: mavzu noldan chizildi. Gul umuman yo'q; so'zlar besh xil idish (kolba, shar kolba, Leyden bankasi, shisha qalpoq, razryad naychasi), ochilganda ichida uchqun yonadi. Mis g'altakli apparat, o'yma derazada momaqaldiroqli Alp tog'lari, tosh minora eshigi. Mushuk mis ko'zoynak, yashil palto va charm peshbandda. Belgidagi X: yo olib tashlash, yo o'ta sifatli qilish.
- Egasi belgilagan buyumlar noldan chizildi: tepadagi tasma, qandil, kamin va olov, kartina, yelpig'ichlar, butun xona. Tunda qandil, sham va olov yonib turadi (`nurlar`).
- Tekshirildi: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda; 45 kitobning sinovi. Tekshirilmadi: haqiqiy telefon.

## 2026-12-30 — Kutubxona: Notr-Dam bukrisi noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «endi Yaxshilik va yomonlikdan nari'dan so'ngra, Notengam bukrisini qilasizda», olti belgili rasm)
- Faqat `src/mavzu/hugo-the-hunchback-of-notre-dame.js` o'zgardi. So'zlar o'nta har xil vitraj: shakli ham, naqshi ham, tagligi ham boshqa (gulderaza, uzum, to'rt barg, qo'shaloq o'q, uch barg, qaldirg'och, romb qo'ng'iroq, kapalak, nilufar, tovus). Bosilganda ichidan quyosh yorishadi.
- Tashqi devor: 60 bo'lakli gulderaza bobma-bob yorishadi va endi uni hech narsa yopmaydi, ikki yon deraza ikki xil, qizil eshik, kalit uchi teshik ichida, tosh qo'riqchi va boyqush, daf, ko'za va billur.
- Ichi: qo'ng'iroqxona, bronza qo'ng'iroq eman to'singa g'ildirak bilan osilgan, ravoqlardan Sena, ko'prik va sinchli uylar ko'rinadi, kaptarlar.
- Yo'lak: sobor ayvoni, o'yma panjara, qizil minora eshigi. Bosh harf ustun boshi ustida, uni hech narsa yopmaydi (1-bobda bosh harf chiqmaydi, chunki u "Preface" so'zi bilan boshlanadi). Mushuk masxaraboz qalpog'ida, echki matn ichidagi rasmda qoldi.
- 60 bobning har biriga alohida yakun gapi yozildi.

## 2026-12-30 — Kutubxona: Yaxshilik va yomonlikdan narida noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «Beyond Good and Evil asarini qilasizda», «Taklifingiz perfect», uch belgili rasm)
- Faqat `src/mavzu/nietzsche-beyond-good-and-evil.js` o'zgardi. So'zlar o'nta har xil pilla, har biri o'z idishida (kolba, sopol tuvak, chelak, shoxcha, mis ilgak, ko'za, shisha quti, savat, tosh, uycha). Ochilganda ichidan o'sha turning kapalagi chiqadi: o'nta haqiqiy tur, qanoti va naqshi boshqa.
- Manzara: gumbazli marmar ayvon, chapda kunduz, o'ngda shom, orasi silliq o'tadi. Ikki daraxt endi ikki xil: oq qayin va glitsiniya. O'rtadagi oltin pilla bob sayin yorilib, oxirida yarmi oq, yarmi to'q kapalak chiqadi.
- Eshik: yarmi oq, yarmi to'q, kapalak naqshli, kalit uchi teshik ichida. Bosh harf shaxmat marmar taxtachada, uni hech narsa yopmaydi. Mushuk yarmi oq, yarmi qora niqobda, patli, ikki rangli plashda.
- `ikki()`: ikki yarmi bir xil shaklda (`oqq()` rangini almashtiradi), shuning uchun kapalak qiyshiq ko'rinmaydi.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-30 — Kutubxona: Fosh etuvchi yurak noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «ancha bittersweet estetikasida, anchagina sifatliroq va aniqroq», uch belgili rasm)
- Faqat `src/mavzu/poe-the-tell-tale-heart.js` o'zgardi. So'zlar o'nta har xil buyum: cho'ntak soati, karvon soati, qumsoat, shisha gumbazli soat, kakkuli uycha, tuxum soat, paxtaga o'ralgan soat, yurak medalon, metronom, soatli sham. Bir bobda bir xili takrorlanmaydi. Ochilganda ichida yurak uradi. Hikoya vaqti bob sayin yarim tundan tongga suriladi.
- Achchiq-shirin kayfiyat: iliq chiroq va sovuq oydin birga. Yurak chizig'i (EKG) o'rniga atirgul va yurakli kartina. Karavot, deraza, tik soat va gilam to'liq ko'rinadi. Pol tirqishidagi iliq nur bob sayin kuchayadi. Qon, jasad, qurol yo'q.
- Eshik: gulli yotoqxona eshigi, chinni tutqich, kalit uchi teshik ichida. Bosh harf paxta to'shalgan soat qutichasida, uni hech narsa yopmaydi. Mushuk uyqu qalpog'ida, tishida fonus.
- `atir` va `barg` kichik o'lchamda clipPath'siz chiziladi: sahna 90 KB yengillashdi.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-30 — Kutubxona: Yagona va uning mulki noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «Evrilishdan keyin, 5 daqiqadan so'ng, Stirnerni qo'shasizda», besh belgili rasm)
- Faqat `src/mavzu/stirner-the-ego-and-its-own.js` o'zgardi. So'zlar o'n bir xil arvoh: choyshabning bichimi, matosi va yuzi ostidagi narsaga mos. Choyshab tushsa, o'z mulking chiqadi: toj, qadah, yurak tosh, oyna, hujjat va muhr, o'z kitobing, uycha, etik, uzuk, sut bidoni, hamyon. Bir bobda bir xili takrorlanmaydi.
- Taxt xonasi: gumbazli soyabon, o'yma taxt, sandiq bob sayin ochiladi, shamlar bob sayin yonadi. Ikki derazadan ikki xil manzara (bog' va tegirmon) ko'rinadi, pardalar chetdan kesilmaydi.
- Tashqi eshik: gotik tosh hoshiya, kalit uchi teshik ichida, osilib turmaydi. Derazalar ichida arvoh va kesilgan toj o'rniga yashaladigan xona: javon, chiroq, kartina, choynak.
- Bosh harf baxmal yostiq ustida, uni hech narsa yopmaydi. Mushuk tojli va oq mo'ynali mantiyada: bu uyning xo'jayini o'zi.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-30 — Kutubxona: Evrilish noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «sifatini oshirib, aniqligini ancha, juda anchagina kuchaytiring», besh belgili rasm)
- Faqat `src/mavzu/metamorphosis.js` o'zgardi. So'zlar o'n bir xil mato: o'ram, taxlam, yelpig'ich namunalar, yostiq, kashta gardishi, g'altak va boshqalar. Yopig'i to'rt xil o'ram, burchagida ichidagi matoning parchasi bor.
- Joylar soni bobdagi so'z soniga teng (`NJ`): ortiqcha buyum turmasin, sanoq rasmga mos kelsin.
- Xona: jez karavot to'liq polda turadi, devor soati va budilnik bir vaqtni ko'rsatadi, bob sayin yomg'ir tinib bahor kiradi. Matndagi budilnik roppa-rosa yettida.
- Qo'ng'iz: olti bo'g'imli oyoq, bo'g'imli mo'ylov, jo'yakli qalqon. Faqat matndagi rasmda va eshik oynasidagi soyada.
- Eshik: `Samsa` lavhasi, jez qulf, kalit uchi teshik ichida. Mushuk qo'ng'iz qalqoni va mo'ylovida.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-30 — Kutubxona: Moviy qasr noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «Jarayondan 10 daqiqa o'tib, Blue Castle asariga o'tasizda», besh belgili rasm)
- Faqat `src/mavzu/montgomery-the-blue-castle.js` o'zgardi. O'n so'z o'n xil shisha shar: ichi (qasr, kulba, Ledi Jeyn mashinasi, ikki mushuk, atirgul, qayiq, zarang, tufli, kitob, archa), shishasi va tagligi boshqa. Yopig'ida ichi tuman ortida bilinib turadi, ochilganda tiniqlashadi.
- Manzara: qasr endi bulut ustida to'liq ko'rinadi, orolda yog'och kulba, qarag'ay, iskala va qizil qayiq. Fasl kitobdagi bobga qarab o'zgaradi (`FS`): bahor, yoz, 31-bob kuz, 32-bob qish. Qishda gul, gagara va nilufar yo'q.
- Eshik: tosh ravoq, moviy taxta eshik, temir oshiq-moshiq, zarang bargli taqillatgich. Kalit `kalit` uchinchi elementi bilan, uchi teshik ichida.
- Mushuk Barni kabi: g'ijim shlyapa, qizil ro'mol, kombinezon, adyolli xalta. Mashina yo'lakdan olindi, matndagi rasmga o'tdi.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-30 — Kutubxona: Jarayon noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «takroriy jismlar ko'p bo'lmasin, kalit, bir xil ko'rinishli kitoblar, bir xil portret suratlari», «eshikga kalit to'g'ri kirsin»)
- Faqat `src/mavzu/kafka-the-trial.js` o'zgardi. Sahnada bir xil buyum ikki marta turmasin: sakkiz qulfning har biri boshqa (jez, yurak, harfli, baliq, qalqon, seyf diski, qo'ng'iz, gotik), javon kataklari har xil, kartina, soat va chiroq bittadan. Qulflarda kalit yo'q, yagona kalit tashqi eshikniki.
- Eshiklar qatori (`qator()`): eman, tosh ravoq, peshtoqli, gotik, so'nggi nur. Taxminan har ikki bobda yana biri ochiladi, oxirgi bobda hammasi ochiq.
- `joy.J` da aynan sakkiz joy (bobdagi so'z soni). Bosh harf (`cap`) ichida SVG matn ishlatilmaydi: u xatboshi matniga qo'shilib ketadi, belgi `path` bilan chiziladi.
- Tungi chiroqlar: `nurlar` xona ichida, `oldi` tashqi eshik oldida. Ikkalasining joyi boshqa.
- Ko'rilgan: haqiqiy brauzerda telefon va kompyuter kengligida, kunduz va tunda. Haqiqiy telefonda sinalmagan.

## 2026-12-29 — Kutubxona: Ishontirish noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «belgilangan qismlarini sifatliroq va aniqligini 5x dan oshirib, nafis va o'ziga xos qiling», «eshikga kalit to'g'ri kirsin»)
- Joy: Laym portiga qaragan yozuv xonasi. Oval suratlar (kema, guldon), shokilali parda, stolda ochiq turgan xat, tugmali kreslo, gilam. Buyum: tasma bog'langan yong'oq quticha, ichida kemacha, yurak, gul, xat yoki chig'anoq. Derazadagi kema bobma-bob suzib o'tadi.
- Eshik: Bat shahri toshidan uy oldi, yelpig'ich oyna, ko'k ikki tabaqali eshik. Bosh harf naqshli yozuv qutichasi ustida turadi, uni hech narsa yopmaydi.
- Mushuk: dengiz kapitani (ko'k kamzul, epolet, ikki qirrali shlyapa, durbin).
- Umumiy kod (`49f-joy.js`): `kalit` uchinchi element (soya) bilan berilsa, kalit teshik chizig'idan kesiladi va uchi haqiqatan ichkariga kirib ketadi. Ikki elementli eski kitoblar o'zgarmaydi. Keyingi kitoblarda shu usul ishlatiladi.
- Tekshirildi: 45 kitob sinovi, brauzerda 500 va 1280 kenglik, kunduz va tun, eshik ochilishi. Haqiqiy telefonda sinalmadi.

## 2026-12-29 — Kutubxona: Zardusht shunday dedi noldan chizildi (tarmoq `kutubxona`, main'da emas) (egasi: «Belgilangan joylarni sifatini 5x oshirib, aniqligini oshiring», «Gullar turaversin, ammo sifatli, asosiy emas»)
- `src/mavzu/nietzsche-thus-spoke-zarathustra.js`: tosh g'or va eman eshik, qorli cho'qqilar, ikki g'ishtin minora va arqon (ustida odam yo'q), hech narsaga berkilmaydigan quyosh, to'rt xil asal idishi, qoshiq, asalari, bo'yniga ilon o'ralgan burgut. Gullar mayda va chetda: bu kitobda qoladi.
- Mushuk sayyoh kiyimida: patli shlyapa, qizil sharf, plash, hassa va tuguncha.
- `49f-joy.js`: `S.kalit=[svg,burchak]` bilan kitob o'z kalitini chizishi mumkin. Berilmasa, eski kalit qoladi.
- Brauzerda ko'rildi: 500 va 1280 px, kunduz va tun, eshik ochilishi, savolga javob, idishlar to'lgan holat. 45 kitob sinovi o'tdi. Haqiqiy telefonda sinalmadi.

## 2026-12-29 — Kutubxona: Sizif afsonasi noldan chizildi, mushuk tosh itaradi (tarmoq `kutubxona`, main'da emas) (egasi: «Sizif Afsonasini ham shu kabi, sifatli, aniq va o‘ziga xos qiling»)
- `src/mavzu/camus-myth-of-sisyphus.js`: marmar ayvon, qoyali tog' va so'qmoq (tosh bobma-bob ko'tariladi), olti ustunli ibodatxona, to'rt xil sopol idish, bosh harf ochiq turadi va naqshli marmar poydevorda.
- `48-hamroh.js`: `yol.tosh` bilan mushuk oldida dumalaydigan tosh. To'xtaganda mushuk unga suyanib o'tiradi. Boshqa kitoblarda o'zgarish yo'q, 45 kitob sinovi o'tdi.
- Brauzerda ko'rildi: 500 va 1280 px, kunduz va tun, 1, 9 va 17-boblar to'liq ochilgan holda. Haqiqiy telefonda sinalmadi.

## 2026-12-29 — 8-dars: Past Continuous (dars.v8.js, dars/8*, tools/dars/d08.*, osh2.js, l08.py, k08.py) (egasi: «Ha let's go»)
- Hikoya: Nino kecha soat beshda shaharni bir marta suratga olgan. Hamma zalda o'sha surat oldida turib o'zini topadi. Yashirin ma'no aytilmaydi: tosh itarayotgan odam «hech kim menga qaramayotgan edi, men faqat ishlayotgan edim» deydi, suratda esa hamma unga qarab turibdi va u jilmayayapti. Tushuntirish qo'shilmasin.
- `d08.js`: `shahar()` 900 × 474 qotgan surat, `surat(z,x,y)` uni yaqinlashtiradi, `zal()` ko'rgazma zali. 7-darsdan umumiy qismlar `osh2.js` ga ko'chdi, `render.py` uni d07 dan boshlab yuklaydi.
- Qoidalar: was/were + ing, at five, when, while, wasn't, was he, what were, wrote yoki was writing, knew/wanted, was going to.
- Yangi mashq «Surat» (`t`, `exT`, `L.su`, `L.sp`, `L.si`): savoldagi odam katta suratdan topiladi, keyin gapi ikki bosqichda yig'iladi. Rasm bitta tayyor webp, yaqinlashish faqat CSS transform. Noto'g'ri odam bosilsa ismi chiqadi va xato hisoblanmaydi, ikkinchisidan keyin to'g'ri odam belgilanadi. Kompyuterda sudrash va g'ildirak ishlaydi.
- Egasi belgilagan xatolar chiqarishdan oldin tuzatildi: qoshiq qozon ichida turadi, telefon kaftda ushlanadi (`ushla`, `phC`), gaz plita, qozon va sho'rva qaytadan chizildi (`plita`, `panjara`, `qozon`). Keyingi darslarda shu buyumlar shu sifatda olinsin.
- Chiqarish: egasi «full tuzatib, avtomatik chiqaring» deb saytga ruxsat berdi.
- QA: `scripts/qa/dars.py ph|sm|pc 8`.

## 2026-12-29 — 7-dars: Past Simple (dars.v7.js, dars/7*, tools/dars/d07.*, osh.js, l07.py, k07.py) (egasi: «ikki martadan qilmasdan o'zingizdan bilib, mayda-chuyda narsalarga e'tibor berib qiling»)
- Voqea 6-darsdan davom etadi: tosh joyida yo'q, yigit guvohlardan so'raydi (Vera, Samir, Viktor, Otto, Arsen, Mila, Emil). Hammaning kaftida, etagida yoki kitobida siyohrang chang bor, lekin buni hech kim aytmaydi. Tepada hammaning kafti ko'tariladi: tunda toshni birga itarishgan. Yashirin ma'no so'z bilan tushuntirilmaydi.
- O'n qoida: ed, yozilishi, uch xil o'qilishi, o'zgaradigan fe'llar, was va were, vaqt so'zlari, didn't, did you, where did, who (did kerak emas).
- Rang tili: sariq — o'tgan zamon shakli; ko'k — did, didn't, was, were va savol so'zi; qizil — vaqt so'zlari.
- `osh.js`: 6-darsning umumiy qismi (choy, qo'llar, telefon, oshxona, stol, kursi, suhbat, doska plitkalari) alohida faylga chiqdi, `render.py` uni 6-darsdan boshlab yuklaydi.
- `d07.js`: `KOY` (joylar: kitob do'koni, qahvaxona, bank, Otto derazasi, chipta rastasi, pochta), `ODAM` (o'sha joydagi odam), `duo` sahnasi, `kaft`, `chang`, `taxlam`, `fonar`, `tun` (arqon tortib, itarib chiqish), `tepa`, `yuruv` (tinch yurish), `kaftlar`. Kamera pastga tushganda yer chizilgan joydan chiqmasin (`arsen`, `h1`).
- `dars.v7.js`: yangi mashq `exZ` («Izquvar», `iz`): bugungi iz ko'rinadi, gap ikki qadamda yig'ilgach kechagi manzara ochiladi. Rasmlari `python3 tools/dars/l07.py img`.
- Sinov: `python3 scripts/qa/dars.py ph 7`.

## 2026-12-28 — 6-dars: Present Continuous, eski darslarda matn oralig'i va toza tosh (dars.v6.js, dars/6*, dars/1*–5*.v2, tools/dars/d06.*, l06.py, k06.py, props.js, kit.js, app.html) (egasi: «ma'nosiz tomosha, darslik emas», keyin yangi namunaga: «ota-o'g'il suhbati aniq shart emas, lekin shu uslubda davom eting»)
- **Yangi dars uslubi (keyingi darslar ham shunday):** ikki kishining oddiy, hayotiy suhbati → doska (gap qanday yig'iladi, bo'laklari ko'z oldida siljiydi) → qisqa savol. Har gap kundalik hayotda aytiladigan gap bo'lsin. Birinchi varianti (navbat va TOMORROW oynasi) rad etilgan: gaplari hayotiy emas edi, qoidasi tushuntirilmagan edi.
- Voqea: eski do'sti Emil yigitga qo'ng'iroq qiladi, choy damlaydi va ikkita piyola oladi. Yigit ishlayapti, «ertaga boraman» deydi. Choy soviydi. Yigit toshni qo'yib yuboradi va yuguradi: eshik taqillaydi, ikkalasi choy ichadi, tosh kutadi. Yashirin ma'no aytilmaydi.
- Doskada noto'g'ri gap (masalan «I am work») bir lahza ham ko'rinmaydi: `am` va `ing` birga qo'shiladi.
- Toshdagi kosa va qoshiq: 3-darsda tosh sementdan qayta yasalganda ichida qolgan edi va `newStone` 4 va 5-darsga ham o'tib ketgan. Endi `newStone` toza, kosalisi `bowlStone`, faqat 3-darsda. 1–5-dars videolari qayta chizildi (v2), ovozi va vaqtlari o'zgarmagan.
- Matn oralig'i: `rich()` belgilangan bo'lak uchun joyni oldindan ochib qo'yar edi («open s», «closing .»). Endi so'z butun yoziladi, joy bo'lak yonganda ochiladi. Uzun qoida gapi tarjimasining ustiga tushmaydi.
- Egasining 28-dekabr tungi tuzatishlari (telefon ushlash, toshdagi kaft, taqvimdagi tosh, piyola, choy, stol, stul, deraza): `d06.js` da `hPh` (telefon quloqda: orqa tomoni va kamerasi ko'rinadi, kaft uni ortidan ushlaydi), `hCup` (kaft piyola ortida, barmoq uchlari yonidan), `hPot` (choynak dastasi), `hRest` (tizzadagi qo'l), `piy`, `choy`, `paxta`, `steam`, `tableK` (usti ko'rinadi, gulli yo'lak), `kursi`, `non`, `kitchen` derazasi. Keyingi darslarda choy, stol va telefon shulardan olinadi. `hst`/`seat` da `hn`, `hf`: yaqin va uzoq qo'l panjasi uchun o'z chizmasi.
- Rang tili: ko'k — am, is, are va savol so'zi; sariq — ing; qizil — ing olmaydigan fe'llar.
- `d06.js`: `split` (ikki kadrli suhbat), `emSit`, `kitchen`, `piy`, `choy`, `pourT` (choy oqimi), `bl` (ro'yxatli doska: sarlavha, ko'rsatma, misollar), `DEMO`, `chk`. `props.js`: `seat` endi `who` berilsa kalta yengli odamni to'g'ri chizadi.
- `dars.v6.js`: yangi mashq `exK` («Jonli kamera», `lv`): rasmda hozir nima bo'lyapti, gap ikki qadamda yig'iladi. Rasmlari `python3 tools/dars/l06.py img` bilan darsning o'z kadrlaridan olinadi. Hikoyada `img:` rasm ham mumkin.
- Sinov: `python3 scripts/qa/dars.py ph 6`.

## 2026-12-27 — 5-dars: Present Simple (dars.v5.js, dars/5*, tools/dars/d05.*, l05.py, k05.py, props.js, kit.js, app.html) (egasi: «Ha boshlang»)
- Voqea: radio boshlovchisi Otto muvaffaqiyatli odam qidiradi va har kuni bir toshni itaradigan yigitni topadi. Yigit nimani qilsa, shahar ham shuni qiladi: qahvani derazadan to'kadi, Arsendan boshlovchilar uchun tosh oladi, tepalikka chiqadi. Toshlar pastga dumalaydi. Shahar yana qahva ichadi, yigit esa radio eshitmaydi va muvaffaqiyatli ekanini bilmaydi. 10 qoida: I work, he works, -es/-ies, don't, doesn't, do/does, always/never, why do, every day, doim to'g'ri narsalar.
- Rang tili: sariq — fe'l va uning s qo'shimchasi, ko'k — do, does, don't, doesn't.
- `props.js` ga 4-darsdan ko'chdi: `hst` (endi `who`, `re`, `le`), `wave`, `hill`, `yesno4`, `tick2` va boshqalar; 4-dars kadrlari qayta solishtirildi, o'zgarmagan. `kit.js`: `runner` boshqa odamlar uchun (`who`, `hands`, `am`). `d05.js`: `mic` (ko'zguda yozuvi to'g'ri tursin desangiz, oxirgi qiymati -1), `mug`, `pot`, `clk`, `bed`, `pusher`, `otto`, `week`.
- Tosh o'lchami 0 dan boshlansa, `boulder` xato beradi: paydo bo'lish animatsiyasida juda kichik o'lchamni chizmang.
- `dars.v5.js`: yangi mashq `exO` («Otto efirda», `ef`): odam o'zi haqida aytadi, o'quvchi buni radioda u haqida aytadi. Klasslari `ra-` bilan. «Xatoni toping»da nuqta endi so'zdan ajralib keyingi qatorga tushmaydi.
- Egasi «boshqa odamlarning tosh itarishi, qahva to'kilishi, bank va boshqa binolar sifatini oshiring» degach: `pusher` endi qahramonning o'z itarish harakatini ishlatadi (`render.py` faqat video uchun `man('push')` ga `globalThis.PWHO` ni qo'shadi, chiqqan `tosh.art` fayli o'zgarmaydi); suyuqlik `stream` (tushgan sari ingichkalashadi va uziladi), `flow`, `puddle`; binolar `bank`, `house`, `facade`, `winF`, `doorW`, `roofT`, `lampW`. Yangi binolarni shulardan yig'ing.
- Sinov: `python3 scripts/qa/dars.py ph 5`.

## 2026-12-27 — 4-dars: to be va to have (dars.v4.js, dars/4*, tools/dars/d04.*, l04.py, k04.py, props.js, kit.js, app.html) (egasi: «shu zaylda davom eting, o'sha absurdlik hissi, surbetlik, har hikoyada sezilar-sezilmas kinoya»)
- Voqea: idora ro'yxatida tosh ham, it ham bor, odam esa rasman yo'q. O'nta darcha, bitta xodim (Vera, har darchada boshqa bosh kiyim), navbatda oldinda shilliqqurt, soatning millari yo'q. Arsendan olingan hujjat bo'yicha odam kursi bo'lib chiqadi va kursilar qatorida 11-raqam bilan tik turadi, Viktor yonidagi oddiy kursiga o'tiradi. Yakun: tepalik baland, tosh og'ir, demak odam shu yerda. 10 qoida.
- Odam odamning ustiga yoki tizzasiga o'tirmaydi: egasi buni juda noqulay (🔞) dedi va olib tashlandi.
- Ohang: hech kim hazil qilayotganini bilmaydi, hamma jiddiy. O'lim va yo'qotish haqida hazil qilinmaydi.
- Rang tili shu darsda: sariq — be, ko'k — have, qizil — not (`KBL`, `KRD`; ilovada JSON dagi `bl`, `rd`).
- `props.js`: 3-darsdan boshlab umumiy buyumlar (render.py yuklaydi). `d04.js`: `office`, `win`, `clerk`, `hst` (qo'li ik bilan), `wave`, `flatH`, `pass`, `idc`, `hill`.
- `dars.v4.js`: yangi mashq `exD` («Hujjat to'ldiring», `cd`). Klasslari `hj-` bilan: `.dt` kabi qisqa nomlar ilova uslubi bilan to'qnashadi.
- Egasi «qo'llar harakati, stol, sifati yoqmadi» degach: qo'llar yoy bo'ylab yuradi va ushlagan narsasini harakatlantiradi (qalam belgini o'zi chizadi, arqon pardani tortadi), peshtaxta hajmli, `clerk` ikki bosqichda chiziladi (`STG`). Video: manba crf 18, 1080 ikki o'tishda 690k (25 MiB chegarasi).
- Sinov: `python3 scripts/qa/dars.py ph 4`.

## 2026-12-27 — 3-dars: bitta va ko'p (dars.v3.js, dars/3*, tools/dars/d03.*, l03.py, k03.*, kit.js, lines.py, app.html) (egasi: «3-darsni boshlang, buni o'zingizdan bilib sifatli qilib qiling»)
- Voqea: yangi qonun, bitta narsaga bitta tanga. Viktor hamma narsani sanaydi, tosh ikkiga bo'linadi, Arsen maslahati bilan yigit toshni qumga aylantiradi (qumni sanab bo'lmaydi), shamol uchiradi, odamlar qoplarda qaytaradi, yomg'ir va sement yana bitta tosh qiladi. 10 qoida: -s, -es, -ies/-ves, men/children, sheep, sanalmaydigan, many/much, some/any, a few/a little, a bag of.
- Rang tili: sariq — sanaladigan va ko'plik, ko'k — sanalmaydigan (much, a little, is). `kit.js`: belgi so'zning ichida ham turadi (`stone[s]`), `~` belgi ichidagi bo'shliq, qoida sahifasida bir nechta plitka (`p="many|much"`).
- `dars.v3.js`: yangi mashq `exS` («Viktorning daftari»: sanaladimi, keyin ko'pligi yoki idishi; rasmlari `3s.v1.webp`, chizmasi `k03.js`), savolning o'z variantlari (`q[5]`, `y[5]`), `xn`, `dbl`. 1- va 2-dars fayllari o'zgarmadi. CSS da `.b`, `.on` band: ko'k belgi `.bl`.
- Sinov: `python3 scripts/qa/dars.py ph 3`.

## 2026-12-27 — 2-dars: the yoki hech narsa, dunyo xaritasi (dars.v2.js, dars/2*, tools/dars/d02.*, l02.py, k02.py, joy.js, world.js, app.html) (egasi: «2-qismni tuzing, shunday kayfiyatda», «mashhur joylarni xaritasi bilan qo'shing»)
- Voqea: Arsen toshga chipta sotadi, tosh otkritka yuboradi, yigit uni xaritadagi yo'l bo'ylab quvadi; muzeyda guldon sinadi, yigit qamaladi. 10 qoida, har biri o'z joyida.
- `tools/dars/joy.js`: mashhur joylar (`JOY`), xarita `wmap({lon,lat,z,pins,rt,p,hi})`, otkritka `card`, ko'zoynakli tosh `cool`. `world.js`: Natural Earth 1:50m (ommaviy mulk; generatori `world.py`): qirg'oq, ko'l, daryo, tog', cho'l, chegaralar. Joylar haqiqiy koordinatada (`XY`).
- `kit.js` ga dvigatel ko'chdi (`F`, `init`, `fade`, `when`, `slam`), `lines.py`: ovoz dvigateli. Yangi dars faqat `d0N.py` (L, RU), `d0N.js` (SC, plan), `l0N.py`, `k0N.py` dan iborat. Tartib: `d0N.py`, `render.py d0N plan`, `l0N.py`, `k0N.py`, `render.py d0N`.
- `dars.v2.js`: darsning o'z mashqlari JSON dagi `ex` da (`m` — xarita), artikl tanlovlari `op` da. 1-dars fayllari o'zgarmadi. Xarita — tayyor webp, CSS bilan siljiydi.
- Sinov: `python3 scripts/qa/dars.py ph 2` (nuqta ko'rinishi va ustini boshqasi yopmagani ham tekshiriladi).
- Egasi «Zo'r, faqat…» degach qayta chizildi: hamma mashhur joylar, xarita, qayiq (eshkakchi orqasi bilan yuradi, eshkak tutqichi ikki musht orasida), gitara va ikki qo'l, amfora, to'lqin (ko'pikli suv), shilliqurt (qayiq tagida, keyin bargli yelkanda o'zib ketadi). Yakunda WordDrop tarjima o'chgandan keyin yolg'iz chiqadi.
## 2026-12-30 — Kutubxona: mushuk ovozi (40-mushuk.js, build.mjs, .gitignore, test/ovoz.js) (egasi: «nega mushuk ovozi chiqmaydi, internetga ulanilmagan deydi?»)
- Sabab: `.gitignore` dagi `*.mp3` tufayli 84 ta ovoz fayli saytga yuklanmagan edi, o'rniga HTML qaytardi. Endi `kutubxona/public/v/` va `fronted/kutubxona-namuna/v/` istisno; sinov fayllar git ichida ekanini tekshiradi, yig'ish har gapning fayli borligini.
- Ovoz manzilida nusxa belgisi bor (`v/hi.mp3?<belgi>`): mp3 bir yil keshlanadi, fayl almashsa belgi o'zi o'zgaradi.
- Xabar asl sababni aytadi: internet yo'q, sekin, fayl topilmadi yoki brauzer ijro eta olmadi. Telefon va Telegram ovozni faqat bosishdan keyin ochadi, shuning uchun birinchi bosishda pleyer jim tovush bilan ochib qo'yiladi.
- Server mp3 ni bo'laklab bermaydi (Range so'roviga 200): iPhone chala olmasa, fayl to'liq olinib (blob) shu pleyerda qayta chalinadi.
- Ko'rik (faqat sinov nusxasida): `ovoz.html#mushuk`, pleyer holati va hamma faylni ijro qilib ko'rish; `?buz` va `?yoq` xato holatlarini sinaydi.
- `…q` bilan tugagan gaplar (kayfiyat va rad javoblari) ovozsiz yozilgan: ovoz yoniqda ular berilmaydi (`deal`). «Sirli bog'» tavsiyasining ovozi hali yozilmagan.
## 2026-12-30 — Kutubxona: bosilganda to'rtburchak chiqmaydi (uy.css, oqish.css, 90-ilova.js) (egasi: «ana shu shaffof to'g'ri to'rtburchaklar bo'lmasin… bu ham biroz slop belgisi»)
- Sabab: Android brauzeri bosilgan havola ustiga o'zining shaffof qutisini chizadi (`-webkit-tap-highlight-color`). U faqat `button` da o'chirilgan edi, kitob, tortma, qator va menyu esa havola. Endi `*` da o'chiq. Qidiruv va bob qatorlarining o'z kulrang foni ham olindi.
- Bosilganda narsaning o'zi javob beradi: mushuk eziladi, kitob ko'tariladi, tortma suriladi, belgi kichrayadi. `transform` animatsiyada band, shuning uchun alohida `scale` va `translate` xossalari ishlatiladi. Yangi `:active` ga fon bo'yalmaydi, sinov ushlaydi.
- Tanlash belgisi (`:focus-visible`) faqat klaviatura bilan yurganda chiqadi: `html.kl` ni Tab yoki strelka qo'yadi, barmoq va sichqoncha oladi. Chizilgan narsada u shaklning o'z chetidan yuradi.
- Tarjimasi ochiq so'z orqasidagi quti o'rniga qalin tagchiziq.
- Ko'rik (faqat sinov nusxasida): `bosish.html#sahifa`, «m» tugmasi bosilgan holatni muzlatadi.
## 2026-12-30 — Kutubxona: hisob sahifasi kitobxonning yozuv shkafi bo'ldi (35-hisob.js, xisob.css, 00-tarmoq.js) (egasi: «endi profil qismini ancha sifatli, ancha o'ziga xos qilib, o'sha nafis uslubda qiling»)
- Tuzilishi: `HB.html()` bitta shkaf chizadi. Yuqori bo'lmada kitobxon kartasi (ism, qachondan beri, mum muhr, oxirgi uch kitob sana muhri bilan), so'zlar qutisi (kartani bossa keyingi o'rganilgan so'z chiqadi), tokchada ochilgan kitoblar (muqova rangida; tugagani tillarang bandli, o'qilayotgani lentali), g'aladonlarda Pro va WordDrop, eshik oldidagi gilamcha chiqish. Ustida bugungi sanani ko'rsatadigan kubik taqvim, mushuk va paxta shoxli ko'za.
- Faqat haqiqiy ma'lumot chiqadi. Bo'sh joyda nima tushishi yozilgan, taxminiy raqam yo'q. Kirmagan odamda karta o'rnida kirish varag'i turadi.
- Ism tartibi: kirish ma'lumoti, keyin odamning o'z `wd_profiles`/`profiles` yozuvi (`kim()`, faqat o'z qatori, qurilmada saqlanadi, chiqqanda o'chadi), keyin email boshi. Rasm faqat o'z profil rasmi yoki Google rasmi (`K.face()`).
- Pro belgisi: qizil muhr o'rniga tilla muhr va lenta. Birinchi kirganda muhr bosiladi (`HB.yangi()`).
- Ko'rik (faqat sinov nusxasida, haqiqiy hisobsiz): `profil.html?h=yangi|uzun|kop|pro|mehmon[&tun=1][&rasm=1]`. Sinov: `node test/sinov.cjs dist hisob`.

## 2026-12-30 — Kutubxona: profil qayta chizildi, profil rasmi, liga, kirish, tovushlar, kitob qalinligi (tarmoq `kutubxona`, main'da emas) (egasi: «birozgina zerikarliroq, guldon orqasiga gul, va biroz rough», «ball asosida liga bo'lsin», «kitoblarni ham biroz vaznli qiling»)
- Profil: kunning sanasi gulchambarda, guldonda dasta, zarhal ramka, ismli lenta, so'zlar bankasi va yonida so'z varag'i, tokchada ochilgan kitoblarning yoni. `35-hisob.js`, `36-*.js`, `src/css/xisob.css`.
- Profil rasmi: tanlash, surish, kattalashtirish, saqlash. Kichik kvadrat bo'lib `profiles.avatar` ga yoziladi, WordDrop bilan umumiy. WordDrop sinxronlashi uni ustidan yozishi mumkin.
- Ball: tugatilgan har bob uchun `max(3, round(asar so'zlari / boblar / 100))`. Olti liga: Varaq, Daftar (40), Risola (200), Jild (800), Devon (2 500), Qomus (7 000) (nomlari shu kuni kechqurun almashdi, eng oxirgi yozuvga qarang). `37-liga.js`, sahifa `#liga`. Haftalik uyum Toshkent vaqti bilan dushanbadan.
- Reyting bazasi: `backend/supabase/migrations/20261230130000_lit_league.sql` yozildi va sinov Postgres'ida tekshirildi. Faqat qo'shimcha: bitta jadval, bitta funksiya. Anonim hisob kira olmaydi, email va id chiqmaydi, bir kunda 60 ming so'zdan ko'pi sanalmaydi. Jonli bazaga keyingi yozuvda qo'yildi.
- Kirish va hisob ochish kutubxonaning o'zida: Telegram va Google. Google yangi manzilda ishlashi uchun Supabase Auth Redirect URLs ga `https://kutubxona.worddrop.uz/**` qo'shiladi (egasining «ha» si bilan).
- Tovushlar: `public/t/` da 9 ta qisqa fayl, balandligi `src/tovush.json` da. Musiqa qutisi hammasini o'chiradi. Fon musiqasi yo'q. ElevenLabs bilan bir marta yaratilgan, qayta yaratilmasin. Mushukning «Maxfiy bog'» gapi ham yozildi, endi 85 ta.
- Kitob qalinligi boblar sonidan: muqova yonida va tepasida varaqlar ko'rinadi, hamma tokchada.
- Tanlangan manzil: kutubxona.worddrop.uz. Hali ulanmagan.
- Tekshirilmagan: haqiqiy telefon, haqiqiy hisob bilan kirish, Telegram ichi. Tovushlarni hech kim quloq bilan eshitmagan.

## 2026-12-30 — Kutubxona: liga reytingi jonli bazaga ulandi, ball bitta hisob, yopiq payt tortmalari (egasi: «Ha, ulang»)
- `20261230130000_lit_league.sql` jonli bazaga qo'yildi (`wd_lit_points`, `wd_lit_league()`). Ruxsat faqat shu migratsiya uchun edi. Boshqalarga faqat ism va ball chiqadi, rasm faqat odamning o'ziga. Emailga yoki telefon raqamiga o'xshagan ism o'rniga «Kitobxon» yoziladi.
- Oldin va keyin: hisob, profil, o'qish holati va asarlar soni, siyosat va triggerlar o'zgarmadi. Haqiqiy kitobxonlar bilan sinov bekor qilinadigan tranzaksiyada o'tdi, jadval bo'sh qoldi. Odam ligani o'zi birinchi marta ochganda uning bali yoziladi, shuning uchun reyting asta to'ladi.
- Ball endi bitta joydan: serverdagi `men` profil va ligada bir xil chiqadi (`LG.jami()`, 33-liga.js). Farqning sababi: kitob ma'lumoti yangilanganda profil qayta chizilmasdi (`live()`, 10-kitoblar.js).
- WordDrop yopiq payt (`wd_tamir()` yoqilgan bo'lsa, funksiya bo'lmasa ochiq hisoblanadi): profilda Pro va WordDrop tortmalari o'rniga havolasiz bitta «WordDrop ta'mirda» tortmasi, Pro bob qulfida «Boshqa kitob tanlash». `K.yopiq()`, 00-tarmoq.js.
- Ko'rik: `profil.html?yopiq=1` (sana bilan), `?yopiq=2` (sanasiz).
- 13:25 UTC da sinov nusxasidan Google bilan kirish worddrop.uz ga qaytardi: sinov manzili Redirect URLs ro'yxatida yo'q. Kerak: `https://kutubxona.yoldoshev.pages.dev/**` va `https://kutubxona.worddrop.uz/**` (Supabase → Authentication → URL Configuration, egasi o'zi qo'shadi). Telegram orqali kirish bunga bog'liq emas, hali sinalmagan.

## 2026-12-30 — kutubxona.worddrop.uz: sozlama fayli tayyor, Cloudflare'da hali ulanmagan (egasi: «Brauzer orqali»)
- `kutubxona/wrangler.jsonc`: manzil `kutubxona.worddrop.uz` (custom domain), `workers_dev` va `preview_urls` o'chiq. Demak birinchi muvaffaqiyatli deploy saytni hammaga ochadi, u faqat egasining aniq «ha» sidan keyin.
- Cloudflare'dagi sozlama: Worker nomi `kutubxona`, repo `yoldoshevb/worddrop`, tarmoq `kutubxona`, papka `/kutubxona`, build `node build.mjs`, deploy `npx wrangler deploy`.
- Cloudflare boshqaruv saytining kirish sahifasi bulutdagi brauzerni avtomatik tekshiruvda o'tkazmadi, shuning uchun hali hech narsa yaratilmagan. DNS'da `kutubxona` yozuvi bor-yo'qligi ko'rilmagan.
- Ulash tartibi: avval repo ulanadi. Cloudflare odatda `main` ni oladi, `main` da `kutubxona/` yo'q, shuning uchun birinchi build xato beradi va hech narsa ochilmaydi. Keyin Settings → Build → Branch control da tarmoq `kutubxona` qilinadi. Shundan keyin shu tarmoqqa har push saytni yangilaydi, ya'ni push ham «ha» talab qiladi.

## 2026-12-30 — Manzil bookshelf.worddrop.uz bo'ldi (egasi: «kutubxona o'rniga bookshelf qilsak bo'lmaydimi?»)
- Yangi manzil `bookshelf.worddrop.uz`, Cloudflare'dagi Worker nomi `bookshelf`. Yuqoridagi yozuvlardagi `kutubxona.worddrop.uz` va Worker nomi `kutubxona` endi amal qilmaydi. Papka va tarmoq nomi `kutubxona` bo'lib qoladi. Sayt ichida ko'rinadigan nom ham `Bookshelf` (egasi: «Ichidagi nom ham»): bitta joyda, `kutubxona/build.mjs` dagi `NOM`. Gap ichidagi oddiy «kutubxona» so'zi (masalan, «Kutubxona varaqasi») o'z holicha.
- `kutubxona/wrangler.jsonc` yangilandi. Ilova kodida manzil yozilmagan: kirishdan qaytish manzili ochilgan sahifaning o'zidan olinadi.
- Ruxsat etilgan manzillar: Supabase Auth Redirect URLs ga `https://bookshelf.worddrop.uz/**` kerak (Google bilan kirish uchun, egasi qo'shadi). Telegram orqali kirish va funksiyalarda ro'yxat yo'q (CORS `*`). Parolni Telegram orqali tiklash WordDrop manziliga qaytaradi (`tg-bot` dagi `PWR_ORIGINS`): WordDrop yopiq payt buni ko'rib chiqish kerak.
- WordDrop'ni yopish ishi (`tamir-yopilish` tarmog'i) hali eski manzilni ishlatadi: `tg-v101/tamir.ts`, `migrations/20261230010000_wd_tamir.sql`, `fronted/tamir/index.html`, `satscholar/public/tamir/index.html`, `docs/TAMIR.md`. Yoqishdan oldin almashtiriladi.
- Egasi Cloudflare'da tarmoqni `kutubxona` ga o'tkazgandan keyin bu tarmoqqa har push saytni ochadi, shuning uchun aniq «ha» siz push qilinmaydi.

## 2026-12-30 — Bookshelf hammaga ochiladi (egasi, 19:06 UTC: «ha hammaga oching»)
- Bu push bilan `bookshelf` Worker'i birinchi marta deploy bo'ladi va `bookshelf.worddrop.uz` ochiladi. Cloudflare build sozlamalarini va Supabase Redirect URLs ni egasi o'zi kiritgan.
- Bundan keyin `kutubxona` tarmog'iga har push jonli saytni yangilaydi: har safar alohida «ha» kerak. Sinov ishlari boshqa tarmoqda qilinadi.
- WordDrop ichidagi kutubxona o'zgarmadi, `main` ga tegilmadi.

## 2026-12-30 — Yigitlar uchun profil dunyosi va tanishuv oynasi (egasi: «o'g'il bolalar uchun ham juda sifatli, o'zlarining estetik didiga mos»)
- Egasi 20:08 UTC da «Ha, saytga chiqaring» dedi, `kutubxona` tarmog'i orqali Bookshelf'ga chiqdi. Haqiqiy kirish va saqlash telefonda hali sinalmagan. Hozirgi gulli javon qizlar va hali javob bermaganlar uchun o'zgarishsiz qoladi. Yigitlarga alohida dunyo chizildi: aravachadagi ochiq safar sandig'i, topografik xarita, kompas ramka, samolyot asboblari, yozuv mashinkasi, varaqlanadigan taqvim, model samolyot, radio (`src/js/35o-ogil.js`, `src/css/xogil.css`). Liga nishonlari ham almashadi.
- Hisob ochilgach kitobxon kartasi chiqadi: avval ism, keyin yigit yoki qiz (`src/js/38-tanish.js`). Eski hisoblar buni hisob sahifasini birinchi ochganda ko'radi. «Keyinroq» desa shu kirishda qayta chiqmaydi, profilda «Profilingizni to'ldiring» qatori turadi. Keyin «Ism va ko'rinishni almashtirish» orqali o'zgartiriladi.
- Baza o'zgarmadi. Jins `auth.users` dagi o'z `user_metadata.jins` ida ('o' yoki 'q') saqlanadi, chunki `public.profiles` hammaga ochiq o'qiladi: jinsni u yerga yozmang. Ism `kx_ism` va o'z `profiles.name` qatoriga yoziladi, ligada shu ism chiqadi.

## 2026-12-30 — Bookshelf: liga sahifasi, kitoblardan qurilgan uy (tarmoq `profil-ogil`, jonli emas)
- Yo'l: kitob uyumi va oltita atama (Varaq…Qomus) egasiga «cringe» tuyuldi, keyin chiroqlar (Uchqun…Qandil) «sharmandali slop, sof generic» deb rad etildi. Ikki rasmdan «Kutubxona uyi» tanlandi, eski so'zli xona nomlari (Ostona…Gumbaz) almashtirildi: «aniqroq maqsadli… nomlarini unchalik arxaik so'zlardan qilmang». Bu uch nomlar to'plamini qaytarmang.
- 2026-12-31, egasi: «necha balldan necha ballgacha yig'ilganda almashinishini sifatli raqamlarda aniq ko'rsatilishi lozim». Umurtqalar 24 dan 36 ga qalinlashdi (chizma 390x684), o'ng tomonida kutubxona yorlig'i: 0–39, 40–199, 200–799, 800–2 499, 2 500–6 999, 7 000+. Oraliq `LG.L` dan hisoblanadi, alohida yozilmaydi.
- Xonalar o'qish yo'li: Kirish (0), O'qish burchagi (40), Birinchi javon (200), Fikrlar xonasi (800), Suhbat xonasi (2 500), Katta kutubxona (7 000). Ball chegaralari va baza o'zgarmadi. Zina ball bilan o'sadi, bitganda keyingi xona ochiladi. Sahifa qiz va o'g'il bolalar uchun bitta.
- «Yoqdi, lekin bu juda uzun bo'lib qolib, UX buzilmaydimi»: telefonda sahifa yig'ilgan holda ochiladi (o'z xonasi va keyingi xonaning cheti, reyting birinchi ekranda), uy yoki «Butun uyni ko'rish» bosilsa ochiladi, yana bosilsa yig'iladi. Kompyuterda uy to'liq, reyting yonida.
- Kod: rasm `src/js/33a-xonalar.js` (qo'lda tahrirlanmaydi, `docs/liga-uyi/gen.py` chiqaradi), mantiq `33-liga.js` (LG), sahifa `37-liga.js` (LP), uslub `xisob.css`. Profildagi nishon shu xonaning o'zi.
- Ko'rik (faqat sinov nusxasida): `profil?h=kop&ball=90#liga`, `ball` xonani tanlaydi, `tun=1` tungi, `past=1` pastdagi o'rin, `bosh=1` bo'sh hafta, `eni=360` tor telefon.
- Tekshirilmagan: haqiqiy telefon, Telegram, haqiqiy hisob.

## 2026-12-31 — Bookshelf: haftalik sovrinlar va egasining paneli (tarmoq `profil-ogil`, jonli emas)

Bexruz so'radi: har hafta eng kam balldan o'tgan birinchi uch kitobxonga 50, 25 va 15 Starslik Telegram sovg'asi; yuborishdan oldin o'zi tasdiqlaydi («Avval tasdiqlayman»).
- Baza: `backend/supabase/migrations/20261231020000_lit_sovrin.sql` (qo'llanmagan, `20261231010000_lit_halol.sql` dan keyin). G'oliblar dushanba 00:10 da (Toshkent) hisoblanadi, sovg'a o'zi ketmaydi. Egasining hisobi qatnashmaydi. Ball teng bo'lsa, unga oldinroq yetgan yuqori turadi.
- Funksiya: `backend/supabase/functions/lit-sovga` (joylanmagan): balans, sovg'alar ro'yxati, saqlash, yuborish, tekshirish, to'ldirish havolasi. Adminlikni har so'rovda bazadan tekshiradi. Narx doim Telegramdan olinadi, sahifadan emas.
- Bir g'olibga bir sovg'a: yuborishdan oldin qator bazada band qilinadi. Telegram javobi kelmasa holat «noaniq» bo'ladi va hech qachon o'zi takrorlanmaydi; «Tekshirish» botning Stars tarixiga qaraydi.
- `tg-bot`: `sovga:` to'lovi faqat admindan qabul qilinadi (joylanmagan).
- Sovg'a rasmlari: Bexruz o'zimiz chizganini rad etdi ("Nega sifati juda past va kutganimdek emas?"). Endi Telegramning asl animatsiyalari, `public/l/tg/<raqam>.json` va `.webp` (manbasi `MANBA.md` da). O'xshatib chizilmaydi. Bir vaqtda bittasi jonlanadi, telefon ulgurmasa kadr siyraklashadi; to'rttadan ortig'i xotirada turmaydi. Ro'yxatda yo'q yangi sovg'a bazadan olinadi, bo'lmasa xira quti ko'rinadi, boshqa sovg'a emas
- Sahifa: `src/js/36s-sovga.js` (sovg'alar, uch ravoqli vitrina, banka), `37b-boshqaruv.js` (`#boshqaruv`), `src/css/xsovrin.css`. `public/l/` dagi lottie-web 5.12.2 MIT litsenziyasida, faqat animatsiya kerak bo'lganda yuklanadi.
- Taklif qilingan eng kam ball: 100 (taxminan 10 000 so'z, haftasiga 50 daqiqa).
- Ko'rish: `/kutubxona-namuna/profil?h=admin#boshqaruv`, kitobxon uchun `?h=kop#liga`; `yutdi=1|2`, `tg=0`, `sov=0`, `bal=N`, `noaniq=1`, `tgx=1`.
- Haqiqiy sovg'a, Stars to'lovi va haqiqiy sovg'alar ro'yxati sinalmagan: buning uchun jonli bot kerak. Yangi tushgan Starsni bot darhol ishlata olishi Telegram qoidasida yozilmagan, 15 Stars bilan sinash kerak.

## 2026-12-30 — Bookshelf: halol ballar va qoidalar sahifasi (tarmoq `profil-ogil`, jonli emas)
- Egasi: «olinadigan ballarni 100% qonuniy qilish kerak… o'qishga berilgan taxminan vaqt asosida normal holda scroll qilib borilganda rostdan ham hisobga olinishi kerak, chunki haftalik yutuqlar berilish reja qilingan», yana umumiy o'qish va foydalanish qoidalari. Liga sahifasi bilan birga, faqat uning «ha» sidan keyin chiqadi. Qoidalar matnida yutuq va'da qilinmaydi.
- Oldingi teshik: bobni oxirigacha surish yetardi, `wd_lit_progress` ga istalgan `done` ro'yxatini yozib ham ball olsa bo'lardi.
- Server hal qiladi: `backend/supabase/migrations/20261231010000_lit_halol.sql`, `wd_lit_read(p)`. Sahifa bobda necha soniya o'qilganini aytadi, server o'zining ikki xabar orasida o'tgan vaqtidan ortig'ini yozmaydi (hamma bob va qurilmaga bitta soat, bitta xabarga ko'pi 45 daqiqa, ishlatilmaganidan 2 daqiqa keyingisiga o'tadi). Talab: so'z*60/340 soniya, ya'ni bobda yozilgan vaqtning yarmi, 85 foizi yetsa hisoblanadi. Ball: har 100 so'zga 1. Bir bobga bir marta, sutkada 60 000 so'z. Sinovi: `bash backend/supabase/tests/lit_halol.test.sh` (vaqtinchalik mahalliy baza). JONLI BAZAGA QO'YILMAGAN.
- Tartib: avval baza ko'chirishi, keyin sayt. Eski ballar o'chmaydi: `eski=true` bo'lib umumiyda qoladi, haftalikda sanalmaydi. Hammani noldan boshlash alohida qaror.
- Sahifa: o'lchash `50-oqish.js` (`olch`, `tik`: matn 40 so'zli bo'laklarga bo'linadi, ekranda ko'ringan vaqti sanaladi), navbat `00-tarmoq.js` (`oqi`, `yubor`, `hol`; `kutubxona-ball`), qoidalar `39-qoidalar.js` (`#qoidalar`). Qoida yoki son o'zgarsa uchalasini va SQL ni birga o'zgartiring.
- WordDrop ichidagi eski kutubxonada tugatilgan bob endi ligaga qo'shilmaydi: u yerda o'qish vaqti o'lchanmaydi.
- To'liq yopib bo'lmaydigan joy: odamdek sekin yuboradigan dastur yoki bir odamning bir nechta hisobi. Yutuq berishdan oldin g'oliblarning `wd_lit_reads` (n, first_at, last_at) yozuvini ko'ring.
- Ko'rik: `profil?h=kop#qoidalar`, `profil?h=kop#o-poe-the-tell-tale-heart/0`. Bu nusxada server o'rnida sahifaning o'zi hisoblaydi (`test/profil.js`).

## 2026-12-31 — Bookshelf'da Bexruzdan shaxsiy xat va 14-yanvargacha bepul Pro matnlari (`pro-bepul` tarmog'i, HALI CHIQMAGAN) (egasi: «ilovaning o'zidan shaxsiy xabar yuborishim zarur»)
- Baza qismi `main` tomondagi `pro-bepul-asosiy` tarmog'ida: `wd_pro_free` va `wd_xat` migratsiyalari. Ular bajarilmaguncha bu yerda hech narsa ko'rinmaydi, shuning uchun saytni oldin chiqarish xavfsiz.
- `src/js/52-xat.js` (`XT`), `src/css/xzxat.css`: o'qilmagan xat bosh sahifalarda oyna bo'lib o'zi ochiladi, kitob o'qilayotganda chiqmaydi. Shu oynada javob yoziladi, Telegram ulanadi, Pro tariflari ko'riladi. Hamma natija va xato oynaning ichida yoziladi: `toast` dialog ostida qoladi.
- Admin sahifasi `#xatlar` va `#xat-<uid>`: faqat admin hisobiga ochiladi, tekshiruv bazada (`wd_is_admin`). Tayyor matn tahrirlanadi, o'zidan o'zi hech kimga xat ketmaydi. Botdagi tugma `/?xat=<uid>` bilan shu yerga olib keladi.
- Bepul muddat matni `XT.muddat()` dan olinadi, sanani kodga yozmang. Muddat tugagach matnlar o'zi yo'qoladi.
- Namuna: `node build.mjs --out ../fronted/kutubxona-namuna --namuna`, manzilda `profil?h=yangi&maktub=1` yoki `profil?h=admin#xatlar`. Odamlar o'ylab topilgan.
- Sinov: `test/xat.cjs` va `test/sinov.cjs` (45 mavzu) toza, brauzerda 360, 500 va 1280 px, qiz va yigit ko'rinishi, tun. Haqiqiy telefon, haqiqiy hisob va Telegram'da sinalmagan.
- `profil-ogil` va `tamir-yopilish` tarmoqlari ham shu fayllarga tegadi: qaysi biri keyin chiqsa, o'sha `35-hisob.js` va `90-ilova.js` ni qo'lda birlashtirsin.

## 2026-12-31 — Bookshelf: liga, ballar, sovrinlar, bepul Pro va xatlar birga chiqdi, hisobdan chiqish ikki savolli (egasi, 06:09 UTC: «hozir hamma chiqarilmagan qismni chiqaring»)
- `profil-ogil` va `pro-bepul` tarmoqlari birlashtirildi. Yuqoridagi uch yozuvdagi "jonli emas" va "qo'llanmagan" so'zlari Bookshelf va uning bazasi uchun endi amal qilmaydi. Sovrinlar O'CHIQ (`wd_lit_prize_cfg.yoq = false`), eski ballar faqat "Umumiy"da (`eski = true`).
- Botning sovg'a qismi (`lit-sovga` funksiyasi, `tg-bot` dagi to'lov javobi) JOYLANMAGAN, faqat soxta Telegram bilan sinalgan. Unga alohida ruxsat kerak.
- Hisobdan chiqish: `src/js/38c-chiqish.js`. Birinchi savol nima ko'rinmay qolishini, ikkinchisi nima saqlanib turishini va qanday qaytib kirishni aytadi. Har qanday rad javob odamni hisobda qoldiradi. Chiqishdan oldin `K.saqla()` yuborilmagan o'qish va ballarni jo'natadi, internet bo'lmasa ogohlantiradi.
- Brauzer xotirasidagi bepul Pro kaliti `kutubxona-bepul` kodda `LSF` deb nomlanadi: `LSB` ballar navbatiniki.
