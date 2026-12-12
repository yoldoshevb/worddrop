# WordDrop userbot — shaxsiy Telegram hisobingiz uchun

Bu Drop AI botdan alohida dastur. U **sizning shaxsiy hisobingiz** nomidan ishlaydi (Telethon, MTProto),
shuning uchun doim yoqilgan kompyuter yoki kichik serverda ishlashi kerak. Supabase'dagi bot bunga to'g'ri kelmaydi.

## Funksiyalar

| Funksiya | Qanday ishlaydi |
|---|---|
| Tarjima | Istalgan chatda `.t matn` — xabaringiz tarjimaga almashadi (o'zbekcha → inglizcha, boshqasi → o'zbekcha). `.t en …`, `.t uz …`, `.t ru …` tilni tanlaydi. Biror xabarga javoban `.t` — o'sha xabarni tarjima qiladi. |
| Ovoz → matn | Shaxsiy chatlarda kelgan ovozli va dumaloq video xabarlar matni **Saqlangan xabarlar**ga tushadi. Istalgan ovozga javoban `.v` — o'sha ovozni matnga aylantiradi. |
| Kechki xulosa | Har kuni `digest.hour` da (standart 21:00) tanlangan guruhlardagi yozishmalar qisqa xulosa bo'lib Saqlangan xabarlarga keladi. `.digest` — hozir olish. |
| Kalit so'z | Guruh yoki kanalda `keywords.words` dagi so'z tilga olinsa, xabar va havola Saqlangan xabarlarga keladi. O'z kanalingiz `ignore_chats` da. |
| Avto-javob | Ish vaqtidan tashqari (standart 21:00–09:00) shaxsiy xabar yozganlarga bir marta javob ketadi (12 soatda bir martadan ko'p emas). Siz o'zingiz shu chatda 15 daqiqa ichida yozgan bo'lsangiz — ketmaydi. `.away on` / `off` / `auto`, `.away text yangi matn`. |
| Post ulashish | Saqlangan xabarlarda `.share https://t.me/worddrop_uz/123` yoki postga javoban `.share` — post `share.targets` dagi guruhlarga, har biri orasida 40–90 soniya tanaffus bilan uzatiladi. Kuniga ko'pi bilan 20 ta, ro'yxatda ko'pi bilan 10 ta guruh. |

`.status` — holat, `.help` — buyruqlar. Buyruqlarni faqat siz yozasiz. Guruhda yozilgan `.help`, `.digest`, `.away`, `.share`
o'chiriladi va javob Saqlangan xabarlarga keladi, shunda guruh a'zolari ko'rmaydi. `.t` esa ataylab o'sha chatda qoladi.

## O'rnatish

Python 3.11 yoki yangisi kerak.

1. **API kalitlari.** my.telegram.org saytiga telefon raqamingiz bilan kiring → **API development tools** → ilova yarating
   (nomi ixtiyoriy, masalan `worddrop-userbot`). `api_id` va `api_hash` ni oling.
2. **Fayllar.**
   ```
   cd userbot
   python -m venv .venv && . .venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env
   cp config.example.json config.json
   ```
   `.env` ga `TG_API_ID`, `TG_API_HASH` va `GROQ_API_KEY` ni yozing. `config.json` da guruhlar,
   kalit so'zlar va avto-javob matnini o'zingizga moslang.
3. **Kirish (bir marta).** `python login.py` — telefon raqam, Telegram yuborgan kod va 2FA parolni o'zingiz kiritasiz.
   `data/userbot.session` paydo bo'ladi.
4. **Ishga tushirish.** `python main.py`. Saqlangan xabarlarda `.status` yozib tekshiring.

### Serverda

Kompyuterda `python login.py --string` qiling va chiqqan `TG_SESSION=...` qatorini serverdagi `.env` ga qo'ying, so'ng:
```
docker build -t worddrop-userbot .
docker run -d --restart unless-stopped --name userbot --env-file .env \
  -v "$PWD/config.json:/app/config.json:ro" -v "$PWD/data:/app/data" worddrop-userbot
```

## Xavfsizlik

- `data/userbot.session` fayli va `TG_SESSION` qatori **hisobingizga to'liq kirish** beradi. Hech kimga yubormang,
  chatga yozmang, gitga qo'shmang (`.gitignore` da bor). Shubha bo'lsa: Telegram → Sozlamalar → Qurilmalar →
  "WordDrop userbot" seansini tugating.
- Telegram ommaviy xabar yuborish, ko'p guruhga birdan qo'shilish yoki odamlarni guruhlarga qo'shish uchun hisobni
  cheklaydi. Shu sababli ulashishda limit va tanaffus bor — ularni oshirmang.
- Guruh xabarlari xulosa uchun Groq'ga yuboriladi. Maxfiy guruhlarni `digest.chats` ga qo'shmang.

## Sinov

```
pip install pytest
python -m pytest -q tests
```
Testlar hisobga kirmasdan, soxta Telegram va soxta AI bilan ishlaydi.
