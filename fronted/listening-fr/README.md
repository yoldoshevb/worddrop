[WordDrop](../../README.uz.md)  /  **Français A1**  /  [Audio](audio/)

# Fransuzcha tinglash darslari

[Manba](../../tools/fr_listen_src.json) · [Generator](../../tools/fr_listen_build.py) · [Ilova o‘qiydigan katalog](lessons.json)

| Tartib | Dars | Mashq mavzusi |
| --- | --- | --- |
| 01 | Se présenter | Tanishish |
| 02 | Au café | Kafeda buyurtma berish |
| 03 | Ma famille | Oilani tanishtirish |
| 04 | À la gare | Vokzalda suhbat |
| 05 | Dans la ville | Shaharda yo‘l topish |
| 06 | Mon week-end | Dam olish kunlari |

## Yangi dars tayyorlash

1. Manba JSON ichida noyob ID, sarlavha va rollarni belgilang. Darslar xaritada katalog tartibida ko‘rinadi.
2. [fr_tts.py](../../tools/fr_tts.py) bo‘yicha Kokoro va Piper modellarini sozlang. FR_PIPER_DIR Piper modellarini ko‘rsatadi. FR_MALE=ff_siwis varianti barcha rollarni bitta ovozga o‘tkazadi.
3. Repozitoriy ildizidan generatorni ishga tushiring. Model papkasini o‘zingizdagi haqiqiy yo‘lga almashtiring.

```bash
python3 tools/fr_listen_build.py /path/to/kokoro
```

Generator MP3 fayllari va lessons.json ro‘yxatini yangilaydi. Tayyor faylni qo‘lda tahrirlasangiz, keyingi yig‘ishda o‘zgarish yo‘qoladi.

## Natijani tekshirish

[fr01](audio/fr01.mp3) darsini katalogdagi birinchi obyekt bilan solishtiring. Har bir qatorda `sp` so‘zlovchini, `t` boshlanish soniyasini, `toks` esa matn va topshiriqlarni bildiradi.

```json
{ "a": "suis", "o": ["suis", "es", "est"] }
```

To‘g‘ri javob variantlar ichida bo‘lishi kerak. Vaqtlar o‘sib borishini, oxirgi gap maxTime chegarasidan chiqmasligini va audioUrl yangi faylga mosligini tekshiring.
