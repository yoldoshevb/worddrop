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
