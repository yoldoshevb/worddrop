[Hujjatlar](README.md)  /  **Domenlar**

# WordDrop va SATScholar manzillari

| Xizmat | Asosiy manzil | Sozlama |
| --- | --- | --- |
| WordDrop | [worddrop.uz](https://worddrop.uz/) | [Pages yo‘naltirishlari](../fronted/_redirects) va [sarlavhalar](../fronted/_headers) |
| SATScholar | [sat.worddrop.uz](https://sat.worddrop.uz/) | [Worker custom domain](../satscholar/wrangler.jsonc) va [Astro site](../satscholar/astro.config.mjs) |
| Telegram | [@WordDropUzBot](https://t.me/WordDropUzBot) | Ilova tugmasi uchun [app.html](https://worddrop.uz/app.html) |

Yangi havolalarda jadvaldagi manzillardan foydalaning. SATScholar uchun alohida subdomen 2026-yil 5-dekabrda ulangan. Uni umumiy www yo‘naltirish qoidasiga qo‘shmang.

## Eski manzillar nima uchun saqlangan?

Eski QR sertifikatlari, audio manzillari va brauzerda saqlangan progress hali eski hostga tayanishi mumkin. 2026-yil 5-dekabrdagi ko‘chirish rejasida eski domenni kamida bir yil, sertifikatlar uchun imkon qadar uzoq saqlash ko‘zda tutilgan.

- [domain.v1.js](../fronted/domain.v1.js) eski hostlardan asosiy domenga o‘tishda yo‘l va so‘rovni saqlaydi. U yangi brauzer xotirasidagi mavjud kalitlarni almashtirmaydi. Telegram Mini App, iframe va botlar uchun istisnolar bor.
- Yangi domendagi /app yoki /app.html birinchi marta bo‘sh xotira bilan ochilsa, kod 2027-yil 31-dekabr 00:00 UTC gacha eski domendan ma’lumot olishga urinadi. Shu sababli serverdagi yo‘naltirish ilovaning o‘zidan oldin ishlamasligi kerak.
- [Service worker](../fronted/sw.js) eski hostda keshini tozalab, ro‘yxatdan chiqadi. /sw.js manziliga ham istisno kerak.
- Telegram hisoblarining ichki identifikatorlari va xizmat pochtalarida eski domen uchrashi mumkin. Ularni sayt havolalari bilan birga ommaviy almashtirmang.

> [!CAUTION]
> Ko‘chirish vaqtida URL fragmentida sessiya ma’lumoti bo‘lishi mumkin. Hisobotga faqat host va yo‘lni kiriting. To‘liq manzil, brauzer xotirasi va tokenlarni ulashmang.

## Tekshirish tartibi

1. **Ochiq sahifalar.** Eski hostlar worddrop-app.uz, www.worddrop-app.uz va www.worddrop.uz uchun oddiy sahifalar asosiy manzilga o‘tishini, yo‘l va so‘rov saqlanishini tekshiring. Statik fayllar, ko‘chirish sahifasi va service worker alohida tekshiriladi.
2. **Ilova.** Alohida sinov profilida eski progress bilan qayta kirishni, yangi foydalanuvchini va bevosita [Multilevel havolasini](https://worddrop.uz/app.html#ml) sinang. QR uchun /verify/ va guruh taklifi uchun /g/ yo‘llari asl manzilni saqlashi kerak.
3. **Hisob.** Supabase Auth va Google OAuth qaytish manzillarini ikkala sayt bilan solishtiring. Eski callback yoki Workers preview manzilini o‘chirishdan avval undan foydalanadigan oqimni aniqlang.
4. **Qidiruv.** [WordDrop sitemap](https://worddrop.uz/sitemap.xml) va [SATScholar sitemap](https://sat.worddrop.uz/sitemap.xml) ichidagi canonical domenlarni tekshiring.
5. **Integratsiyalar.** Telegram menyusi, [bot funksiyalari](../backend/supabase/functions/) va [MCP Worker](../backend/connector/worker.js) havolalarini alohida tekshiring. Funksiya chiqarilganini [Actions tarixi](https://github.com/yoldoshevb/worddrop/actions) orqali aniqlang.

Bu ro‘yxat qayta tekshirish uchun. DNS, OAuth va yo‘naltirish sozlamalarining jonli holati repozitoriydan to‘liq ko‘rinmaydi.
