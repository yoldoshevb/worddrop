# Fransuz tili: tinglash darslari

Bu papka WordDrop'dagi fransuzcha tinglash darslari uchun. Hozir 6 ta A1 darsi bor (2026-12-09).
Darslar `tools/fr_listen_src.json` da yoziladi va `python3 tools/fr_listen_build.py <Kokoro papkasi>` bilan
`lessons.json` hamda `audio/<id>.mp3` ga aylantiriladi: ovoz Kokoro (ayol) va Piper (erkak, `FR_MALE`),
har qatorning boshlanish vaqti `t` avtomatik hisoblanadi. Qo'lda `lessons.json` ni tahrirlamang.
Ilova `lessons.json` faylini o'zi o'qiydi. Fayl bo'sh bo'lsa, xaritadagi tinglash nuqtalari «tez orada» bo'lib ko'rinadi.
Dars qo'shilsa, nuqta o'zi ochiladi: birinchisi 1-bosqichdan keyin, qolganlari har 10 bosqichda bittadan.

## Tuzilma

```
listening-fr/
  lessons.json   darslar ro'yxati (tartib = xaritadagi tartib)
  audio/         mp3 fayllar (yoki Supabase Storage: audio/fr/...)
  README.md
```

## Bitta dars formati

Format inglizcha darslar bilan bir xil (`app.listening-tinglash.*.js` dagi `LISTEN_LESSON`).

```json
{
  "title": "Se présenter",
  "subtitle": "A1 · Dialog",
  "audioUrl": "listening-fr/audio/01_se_presenter.mp3",
  "startAt": 0,
  "maxTime": 45,
  "lines": [
    { "sp": "MARIE", "t": 0.5, "toks": ["Bonjour ! Je m'appelle Marie."] },
    { "sp": "ALI",   "t": 3.2, "toks": ["Bonjour Marie, je", { "a": "suis", "o": ["suis", "es", "est"] }, "Ali."] }
  ]
}
```

- `t` — qator boshlanadigan soniya (audio bo'yicha o'lchanadi).
- `toks` — matn bo'laklari. Bo'sh joy: `{ "a": "to'g'ri javob", "o": [variantlar] }`. Variantlar ichida to'g'ri javob ham bo'lsin.
- `maxTime` — audio shu soniyada to'xtaydi.
- `audioUrl` bo'lmasa, dars audiosiz (vaqt bo'yicha) o'tadi.

## Tavsiya etilgan A1 rejasi (keyin birga yasaymiz)

1. Se présenter (tanishuv)
2. Au café (buyurtma berish)
3. La famille (oila haqida)
4. Les nombres et l'heure (raqamlar, vaqt)
5. Dans la ville (yo'l so'rash)
6. Faire les courses (do'konda)
7. Le week-end (passé composé bilan hikoya)
8. Au téléphone (qo'ng'iroq)
