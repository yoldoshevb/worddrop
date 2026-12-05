# Keyingi sessiya uchun: WordDrop + SATScholar

Holat: 2026-12-04, oxirgi commit `a16398e`. Batafsil o'zgarishlar tarixi — `docs/HAMKORLIK.md`.

## Ish qoidalari (egasining talablari)

- Javoblar **o'zbek tilida**.
- **Pull request ochilmaydi** — to'g'ridan-to'g'ri `main` ga push.
- SAT interfeysida **emoji yo'q** (ulashish matnlarida ham).
- **«Adminga taqiq bo'lmasin»** — admin va Pro foydalanuvchilar hech qanday limitga tushmaydi.
- **WordDrop uslubi = dizayn tili**, uning logotipi yoki belgilarini qo'yish emas.
- Sifat talabi yuqori: har o'zgarishdan keyin o'lchab tekshirish (`scripts/qa/`), telefon va kompyuter rasmlarini ko'rish. «Chala» ish qabul qilinmaydi.
- Har katta o'zgarishdan keyin `docs/HAMKORLIK.md` ga yozuv qo'shiladi.
- Commit oxirida attribution qatorlari (sessiya ko'rsatgan shaklda).

## Loyihalar va joylashuv

| Qism | Papka | Qayerda ishlaydi |
|---|---|---|
| WordDrop ilovasi (ingliz tili, o'zbeklar uchun) | `fronted/` (`app.html`, `sat.v8.js`) | worddrop.uz (Cloudflare) |
| SATScholar (SAT sayti) | `satscholar/` — Astro 7 + Preact | https://satscholar.yoldoshev.workers.dev → maqsad `sat.worddrop.uz` |
| Umumiy SAT yadrosi | `sat-core/src/` (`satm.js`, `satcalc.js`, `satskill.js`, `satshape.mjs`), `sat-core/content/` (`words`, `rules`, `reading` .json) | ikkala saytga yig'iladi |
| Backend | `backend/supabase/` — loyiha `jgeycbyaoiybpudakgmk` | Supabase |

Repo: `yoldoshevb/worddrop`.

### Yig'ish va joylash
- `node scripts/build-sat.mjs` — sat-core'ni hash'li fayllarga yig'adi: `fronted/sat/core/` (git'da) va `satscholar/public/core/` (gitignore, build vaqtida yaratiladi). `manifest.json` — qaysi fayl yuklanishi.
- SATScholar: `cd satscholar && npm run build` (ichida `npm run core`). Cloudflare Workers static assets, `satscholar/wrangler.jsonc`; root `/satscholar`, build `npm run build`, deploy `npx wrangler deploy`, `NODE_VERSION=22`. `main` ga push → avtomatik.
- `satscholar/package-lock.json` majburan qo'shilgan (ildiz `.gitignore` uni e'tiborsiz qoldiradi).
- WordDrop JS fayllari bir yilga keshlanadi → o'zgarganda **yangi nom** (`sat.v7.js` → `sat.v8.js`) va `app.html` dagi havolani yangilash shart.
- Edge funksiyalar: `.github/workflows/deploy-functions.yml` — `main` ga push bo'lganda `sat-api` ham joylanadi.
- Sandbox shell'dan Supabase'ga to'g'ridan-to'g'ri ulanib bo'lmaydi (proxy 403). Jonli sinov: SQL orqali `net.http_post(...)`, keyin `net._http_response` dan o'qish. `cf-connecting-ip` sarlavhasini qo'ymang (Cloudflare 1000 xatosi).

## SATScholar tuzilishi

Sahifalar (`satscholar/src/pages`): `/` (landing), `/app` (Yo'l — bosh ekran), `/learn`, `/learn/lesson?id=…`, `/practice`, `/calculator`, `/progress`, `/mock` (tez orada), `/login`, `/draw` (Chizma), `/s?c=ID` (ulashilgan chizma), `404`.

Layoutlar: `Site.astro` (landing, `/s`), `App.astro` (chap panel + pastki tablar: Yo'l, Mashq, Kalkulyator, Natijalar; vositalar: Chizma, Barcha darslar, Mock test).

Asosiy komponentlar:
- `Practice.jsx` — Bluebook uslubidagi mashq; fikr-mulohaza tablari: Yechim / Kalkulyator usuli / Mentor. `GridInput.jsx` — telefonda o'z klaviaturasi (kasr `a/b`, `−`, `.`). `Scratch.jsx` — «Qoralama»: chizish (shakl tanish) va ustun usuli.
- `Studio.jsx` — Chizma studiyasi; `SharedView.jsx` — do'st ochadigan sahifa.
- `Home.jsx`, `Daily.jsx`, `Progress.jsx`, `LessonView.jsx`, `Calculator.jsx` (Desmos uslubidagi to'liq kalkulyator), `MentorMark.jsx` (Mentor belgisi).

Kutubxonalar (`src/lib`): `core.js` (yadro va kontentni yuklash), `store.js` (urinishlar: localStorage + `sat_attempts`), `mentor.js`, `chizma.js` (PNG karta, ulashish, `figureText`, `fromShapes`, `aiChizma`), `shapes.js` (`sat-core/src/satshape.mjs` ni qayta eksport qiladi), `mdtext.js` (`richText` — raqamlangan ro'yxat + KaTeX), `xp.js`, `supabase.js`.

Dizayn: Inter Variable + Bricolage Grotesque (faqat landing H1). Tokenlar `global.css`: `--b6 #2F6FED`, `--b7 #1B4FCB` (matn ko'k), `--ok #0F7F4D`, `--bad #C8333A`, radiuslar 22/16/12. Barcha stillar `site.css` (bo'limlar prefiks bilan: `hm-`, `pr-`, `bb-`, `mn-`, `sp-`, `cz-`, `sv-`).

## Muhim imkoniyatlar

- **Mentor** (avval «Drop AI»): `sat-api` funksiyasi, `action: "mentor"`, rejimlar `hint` (3 daraja, javobni aytmaydi), `why` (nega xato), `chat`. Model `openai/gpt-oss-120b` (`_shared/llm.ts` zanjiri: Groq → Gemini). Javob kesilmaydi (`cut` belgisi).
- **Limit**: `sat_ai_take` RPC — mehmon 15, hisob 60 so'rov/kun (Toshkent vaqti); `wd_uid_is_admin` / `wd_is_pro` bo'lsa cheklovsiz. Chizma AI ham shu limitdan foydalanadi.
- **Kalkulyator usuli**: `satm.calcWay(q)` — har generator uchun Desmos yo'li (11 200 savolda tekshirilgan).
- **Tuzoq tahlili**: `W(v, why)` — noto'g'ri variantlar sababi bilan; `diagnose(q, input)`.
- **Ball bashorati va ko'nikmalar xaritasi**: `satskill.js` (`mastery`, `predict`, `recommend`); R&W bo'limlari, `reading.json` — 16 ta original matn.
- **Shakl tanish** (`satshape.mjs`): chiziq, aylana, ellips, uchburchak (to'g'ri burchakli, teng tomonli), kvadrat, to'g'ri to'rtburchak, parallelogramm, besh/oltiburchak, burchak, siniq chiziq. Ushlab turish (450 ms) yoki «Shakl» rejimi. WordDrop'da `window.WDShape` (`sat/core/satshape.*.js`).
- **Chizma** (`/draw`): qalam, shakl, bo'yash, matn, o'chirg'ich, o'lchamlar, namunalar (Pifagor, Doira yuzasi, Burchaklar); Test/Oddiy masala; yechim; PNG karta (1080px); jonli havola `/s?c=…` (javob foizlari, «N kishidan M tasi»). Qoralama `localStorage: satscholar-chizma-draft`.
- **Parametrik shakllar** (`sat-core/src/satfig.mjs`, nusxasi `sat-api/satfig.mjs` — build-sat yozadi): `buildFigure(spec)` → bo'laklar, tavsif, xatolar; `figItem` → Studio'dagi `{t:'fig', parts}` elementi. Turlar ro'yxati va yozuv kalitlari — `sat-api/index.ts` dagi draw prompt'ida. Studio «Shakllar» menyusi — `FIG_MENU`.
- **Chizma + Mentor** (`sat-api`, `action: "chizma"`):
  - `mode: "make"` — `figureText(items)` chizmani matnga aylantiradi (yozuvlar eng yaqin uch/tomon/burchak yoyiga biriktiriladi); javob: `q`, `opts`, `correct` yoki `answer`, `sol`.
  - `mode: "draw"` — matndan `fig` (shakl turi + haqiqiy o'lchamlar + yozuvlar); server satfig bilan quradi, yozuv–o'lcham mos kelmasa xato bilan qayta so'raydi (3 marta). Zaxira: eski `shapes` (katak koordinatalari) → `fromShapes`.
  - Sifat: test javobi mustaqil qayta yechiladi (`verify`), mos kelmasa 1 marta qayta → baribir mos kelmasa `unsure: true` (UI'da ogohlantirish). `optValue` bilan teng qiymatli variantlar rad etiladi. Masala matniga koordinata chiqsa — qayta.

## Ma'lumotlar bazasi (Supabase)

- `sat_attempts` (RLS: o'ziniki), `sat_ai_usage` + `sat_ai_take`.
- `sat_shared` (RLS yoqilgan, to'g'ridan-to'g'ri kirish yopiq; faqat RPC):
  - `sat_share_create(p_kind, p_data, p_correct, p_sol)` → 8 belgili id (400 KB, daqiqasiga 60 ta umumiy limit).
  - `sat_share_get(p_id)` → ma'lumot (to'g'ri javobsiz; `sol` faqat `plain` turida), ko'rishlar soni, muallif ismi.
  - `sat_share_answer(p_id, p_choice)` → `ok`, `correct`, `n`, `okn`, `counts`, `sol`.
- Migratsiyalar MCP orqali qo'llangan; repoda qaydlari: `backend/supabase/migrations/20261204_*.sql`.

## Sinov (har o'zgarishdan keyin)

`scripts/qa/README.md` ga qarang. Maqsad:
- `audit.py` → `JAMI {'tap': 0, 'small': 0, 'contrast': 0, 'over': 0, 'err': 0}`.
- `cz.py`, `czai.py`, `e2e3.py` → xatosiz, rasmlarni ko'rib chiqish (telefon 390px va kompyuter 1440px).

## Ochiq ishlar

Egasi qilishi kerak:
1. Cloudflare → satscholar Worker → Settings → Domains & Routes → `sat.worddrop.uz` ni ulash (`chizma.js` dagi `SITE` shu manzilga qaragan).
2. Supabase → Auth → URL Configuration → Redirect URLs ga `https://satscholar.yoldoshev.workers.dev/**` va `https://sat.worddrop.uz/**`.

Keyingi texnik ishlar:
1. **Chizma AI'ni saytda jonli sinash** — backend SQL orqali sinaldi (2026-12-04, 8 so'rov, hammasi to'g'ri); saytdagi tugma orqali sinash qoldi: haqiqiy tugma orqali (hozircha UI soxta javob bilan, backend esa alohida SQL orqali sinalgan). Oxirgi tuzatishlar (koordinata filtri, teng variantlar, yoy burchaklari) jonli rejimda qayta tekshirilmagan.
2. ~~Matndan chizmada geometriya aniqligi~~ — satfig bilan hal qilindi. Keyingi g'oyalar: koordinata tekisligi (to'g'ri chiziq, parabola), AI chizgan shakldagi yozuvni bosib tahrirlash, shaklni surish/kattalashtirish.
3. **worddrop.uz ga ko'chish** — kod qismi bajarildi (2026-12-05). Egasi qadamlari va holati: `docs/DOMEN.md`. `domain.v1.js` va eski domen qoidasini 2027 oxirigacha o'chirmang.
4. **Mock test** (`/mock`) — «tez orada» holatida.
5. ~~Studio telefonda ixchamlash~~ — bajarildi (2 qator, rang popover, tablar).
6. Sinov eslatmasi: SQL orqali sinov so'rovlari bazaning IP'si (`ip:52.74.233.181`) mehmon limitiga (15/kun) tushadi.

## Foydali joylar

- Mentor prompt'lari va Chizma AI: `backend/supabase/functions/sat-api/index.ts`.
- Model zanjiri va limitlar: `backend/supabase/functions/_shared/llm.ts`.
- WordDrop SAT qoralamasi: `fronted/sat.v8.js` → `scratchPad(q)`; yadro yuklash: `coreManifest()`, `loadShapes()`.
- Shakl tanish birlik testlari uchun: `recognize(pts)` ni Node'da to'g'ridan-to'g'ri import qilish mumkin (`sat-core/src/satshape.mjs`).
