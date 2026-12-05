# worddrop.uz ga ko'chish (2026-12-05)

Asosiy manzil: **https://worddrop.uz** (SAT: **https://sat.worddrop.uz**). Eski `worddrop-app.uz` kamida 1 yil (sertifikatlardagi QR uchun — imkon qadar doimiy) saqlanadi va yangi domenga yo'naltiradi.

## Kodda qilingan
- Barcha havolalar, og:url, og:image, sitemap, robots, bot tugmalari, sertifikat/verify havolalari → worddrop.uz.
- Har indekslanadigan sahifada `<link rel="canonical" href="https://worddrop.uz/...">` (to'rt host bir xil sahifani ko'rsatsa ham Google bittasini hisoblaydi).
- `fronted/domain.v1.js` — brauzer ma'lumotlari ko'prigi (har sahifada birinchi skript):
  - eski hostda (worddrop-app.uz, www.worddrop-app.uz, www.worddrop.uz) localStorage (progress, kirish sessiyasi) `#wdmove=` bilan yangi domenga o'tadi, yo'l va so'rov saqlanadi;
  - yangi domendagi app.html birinchi ochilganda bir marta eski domendan so'raydi (www → apex → qaytish), 2027 yil oxirigacha;
  - Telegram Mini App ichida, iframe'da va botlar (Googlebot va h.k.) uchun hech narsa qilmaydi.
- `sw.js` eski hostlarda o'zini o'chiradi va keshni tozalaydi.
- `og-image.png` (1200×630) — avval umuman yo'q edi.
- O'zgarmagan (ataylab): `tg<ID>@tg.worddrop-app.uz` — Telegram hisoblarining ichki identifikatori (o'zgartirilsa hisoblar ulanishi buziladi); `hello@worddrop-app.uz`, `noreply@worddrop-app.uz` pochta manzillari (worddrop.uz da pochta ochilsa almashtiriladi).

## Egasi qilishi kerak (tartib bilan)

### 1. Cloudflare → worddrop-app.uz zonasi → Rules → Redirect Rules → Create rule
- Nomi: `worddrop.uz ga ko'chish`
- «Custom filter expression» → Edit expression:
  ```
  (http.host in {"worddrop-app.uz" "www.worddrop-app.uz"} and not http.request.uri.path in {"/app.html" "/sw.js"} and not http.request.uri.path.extension in {"js" "mjs" "css" "png" "jpg" "jpeg" "webp" "gif" "svg" "ico" "woff" "woff2" "ttf" "mp3" "wav" "json" "webmanifest"})
  ```
- Then: **Dynamic**, expression: `concat("https://worddrop.uz", http.request.uri.path)`, status **301**, **Preserve query string** — yoqilgan.
- Nega istisnolar: `/app.html` — ko'prik foydalanuvchi ma'lumotini olib o'tishi uchun (JS o'zi yo'naltiradi); `/sw.js` — eski service worker o'zini o'chirishi uchun; fayllar (js, css, rasm, audio) — Telegram'dagi eski havola va bazadagi audio manzillari ishlashi uchun. Qidiruv uchun muhim hamma sahifalar (`/`, `/about.html`, `/faq.html`, `/privacy.html`, `/terms.html`, `/verify/...`, `/robots.txt`, `/sitemap.xml`) 301 bo'ladi.

### 2. Cloudflare → worddrop.uz zonasi → Redirect Rules (www → apex)
```
(http.host eq "www.worddrop.uz" and not http.request.uri.path in {"/app.html" "/sw.js"} and not http.request.uri.path.extension in {"js" "mjs" "css" "png" "jpg" "jpeg" "webp" "gif" "svg" "ico" "woff" "woff2" "ttf" "mp3" "wav" "json" "webmanifest"})
```
→ Dynamic `concat("https://worddrop.uz", http.request.uri.path)`, 301, query saqlansin.

### 3. Google Search Console (indeksdan tushib qolmaslik uchun)
1. **Domain property** `worddrop.uz` qo'shish (DNS TXT — Cloudflare'da avtomatik tasdiqlash tugmasi bor). Bu `sat.worddrop.uz` ni ham qamraydi.
2. Sitemaps: `https://worddrop.uz/sitemap.xml` va `https://sat.worddrop.uz/sitemap.xml`.
3. Eski property (`worddrop-app.uz`) → Settings → **Change of address** → `worddrop.uz`. Bu 1-qadamdagi 301 ishlagandan keyin bo'ladi (Google bosh sahifa 301 ni tekshiradi).
4. Eski domen va 301 qoidasini **kamida 180 kun, yaxshisi doimiy** saqlang. Eski sitemap'ni o'chirmang.
5. Bir necha hafta «Pages» hisobotida yangi domen URL'lari ko'payishini kuzating.

### 4. Telegram — @BotFather
`/mybots` → WordDropUzBot → Bot Settings → **Menu Button** (va **Configure Mini App**, agar bor bo'lsa) → URL: `https://worddrop.uz/app.html`. Botdagi tugmalar kodda allaqachon yangi domenda.

### 5. Supabase → Authentication → URL Configuration
- Site URL: `https://worddrop.uz`
- Redirect URLs (eskilarini o'chirmang): `https://worddrop.uz/**`, `https://sat.worddrop.uz/**`, `https://satscholar.yoldoshev.workers.dev/**`

### 6. Google Cloud → OAuth consent screen (Google orqali kirish)
Authorized domains ga `worddrop.uz`; Application home page / Privacy / Terms havolalarini `https://worddrop.uz/...` ga.

### 7. SATScholar domeni — bajarildi
`sat.worddrop.uz` Worker'ga ulandi (wrangler.jsonc `routes`, custom domain). Muhim: domen konfiguratsiyada turishi kerak — olib tashlansa Workers Builds xato beradi (2026-12-05 da sinalgan).

### 7a. Telegram webhook funksiyasi (tg-v101)
Kodda bot tugmalari yangi domenga o'tkazilgan, lekin `tg-v101` hali qayta joylanmagan (avtomatik oqimga endi qo'shildi). GitHub → Actions → «Deploy Supabase functions» → Run workflow → only: `tg-v101`. Joylanmaguncha tugmalar eski domenni ochadi — bu ishlaydi (eski app.html yo'naltirish qoidasidan chiqarilgan).

### 8. Ixtiyoriy
- ChatGPT konnektori (`backend/connector/worker.js`) ishlatilsa — qayta deploy (yangi domen ruxsat etilgan).
- worddrop.uz da pochta ochilsa — `hello@`, `noreply@` manzillarini almashtirish.
