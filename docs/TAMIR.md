# Vaqtinchalik yopilish

WordDrop, SATScholar va bot shu yo'l bilan vaqtincha yopiladi. Hammaga e'lon chiqadi, tugmasi Bookshelf kutubxonasiga olib boradi. Admin odatdagidek kiradi. Ma'lumot o'chirilmaydi.

## Yoqishdan oldin

1. Egasi yoqishni aniq aytgan bo'lishi kerak.
2. <https://bookshelf.worddrop.uz> ochilishini va telefonda haqiqiy hisob bilan kirish ishlashini tekshiring. Google orqali kirish uchun bu manzil Supabase'dagi ruxsat etilgan qaytish manzillari ro'yxatida turishi kerak: bo'lmasa, odam worddrop.uz ga qaytib, e'lonni ko'radi.
3. Avval baza fayli qo'llanadi: `backend/supabase/migrations/20261230010000_wd_tamir.sql`. U hech narsani yopmaydi.
4. Kod `main` ga chiqadi: sayt, SATScholar, bot. Holat o'chiq bo'lgani uchun hech kim farqni sezmaydi.

## Yoqish va o'chirish

Supabase SQL oynasida:

```sql
select public.wd_tamir_set(true);        -- 14 kunga yopish
select public.wd_tamir_set(true, 10);    -- muddatni o'zgartirish (yopilgan kundan 10 kun)
select public.wd_tamir_set(false);       -- ochish
```

Yangi kirgan odam o'zgarishni darhol ko'radi. Ochiq turgan oyna qayta ko'rilganda, ko'pi bilan 5 daqiqada bir marta tekshiradi. Muddat tugaganda sayt o'zi ochilmaydi, faqat e'londagi sana yo'qoladi.

Kutubxona manzilini almashtirish (kod o'zgarmaydi):

```sql
update public.wd_tg_kv set val = val || '{"lib":"https://yangi.manzil"}' where key = 'tamir';
```

Ochishdan oldin botdagi rejalashtirilgan kanal postlarini ko'ring: yopiq paytga qo'yilganlari ochilgach birdan ketadi.

## Admin qanday kiradi

Brauzerda admin hisobi bilan avval kirgan bo'lsa, o'zi o'tadi. Kirmagan bo'lsa, e'londagi mushukni ketma-ket besh marta bosadi (yoki `/tamir/?admin` manzilini ochadi) va kirish oynasi chiqadi. Adminlar `wd_is_admin()` bo'yicha aniqlanadi.

## Parolni tiklash

Bookshelf'dagi «Parolni unutdim» hisobga ulangan Telegram'ga havola yuboradi. Havola worddrop.uz ga keladi, darvoza uni e'lon sahifasiga olib o'tadi va shu yerda «Yangi parol» oynasi chiqadi. Eskirgan havolada yangisini olish yo'li aytiladi. Telegram ulanmagan hisobga havola bormaydi.

## Nima yopiq, nima ochiq

- **Yopiq:** bosh sahifa, ilova, boshlash sahifasi, hamjamiyat, yozish mashqi va SATScholar'ning hamma sahifasi. Telegram ichidagi va telefonga o'rnatilgan ilova ham.
- **Ochiq:** maxfiylik, shartlar, savollar va aloqa (`faq.html`), biz haqimizda, sertifikat tekshirish. SATScholar'ning huquqiy havolalari ham shu sahifalarga olib boradi. Qidiruv botlari sahifalarni odatdagidek o'qiydi.
- **Bot:** faqat hisobga kirish, Telegram ulash, parol tiklash, `/paysupport`, `/terms` va admin buyruqlari. Boshqa xabarga qisqa javob va kutubxona tugmasi. Guruhlarda, kanalda va eslatmalarda jim. Yangi Pro sotilmaydi, to'langan pul qabul qilinadi. Yangi foydalanuvchi va xat javobi haqidagi xabar adminga kelaveradi. Telegram ulash kodi ishlaydi (javobida Bookshelf tugmasi chiqadi), eslatmalar esa ochilgandan keyin keladi.

## Odamlarda nima saqlanadi

- **Pro:** yopilgan payt Pro bo'lganlarga yopiq turgan vaqt qo'shiladi. Yoqilganda qo'shiladi, ochilganda aniq vaqtga to'g'rilanadi.
- **Streak:** yopiq kunlar uni uzmaydi va muzlatgichni ishlatmaydi. WordDrop va SATScholar'da bir xil.
- **Liga:** haftaning uch kunidan ko'pi yopiq bo'lsa, hafta yakuni hisoblanmaydi.

## Tuzilishi

| Fayl | Vazifasi |
| --- | --- |
| `fronted/tamir.v1.js` | Darvoza: yopiladigan har sahifada `domain.v1.js` dan keyingi skript |
| `fronted/tamir/index.html` | E'lon sahifasi, bitta faylda |
| `satscholar/public/` dagi shu ikki fayl | Aynan nusxa. Birini o'zgartirsangiz, ikkinchisiga ko'chiring |
| `backend/supabase/functions/tg-v101/tamir.ts` | Bot yopiq paytda nima qiladi |
| `scripts/qa/tamir_test.mjs` | Sinov: `node scripts/qa/tamir_test.mjs` |

Bu sahifalarni ko'rsatmaydigan darvoza. Ma'lumotlar himoyasi avvalgidek bazadagi ruxsat qoidalarida.

`tamir-yopilish` tarmog'ining sinov manzilida va `localhost` da sayt bazaga qaramay doim yopiq ko'rinadi.
