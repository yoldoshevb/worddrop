# Multilevel Listening Part 3 — speakerlar mashqi

Manba fayllar Python'da yoziladi va JSON'ga chiqariladi (iboralar matnda borligi avtomatik tekshiriladi):

- `tools/mlsp_content.py` → `content/ml-sp/<id>.json` — 5 ta to'plam. Har birida 6 ta gap (A–F, o'zbekcha bilan),
  4 ta speaker: `v` (Kokoro ovozi), `t` (matn), `uz`, `a` (to'g'ri javob indeksi), `key` (javobni isbotlovchi iboralar),
  `why`, `traps` (`p` — ibora, `o` — qaysi gapga o'xshaydi yoki `null`, `why`), `extra` — ortiqcha 2 gap izohi.
- `tools/mlsp_guide_content.py` → `content/ml-sp/guide.json` — strategiya, parafraza (30), his-tuyg'u (28),
  signal so'zlar (16), tuzoq turlari (8), tuzoq mashqlari (24).

Ovoz (Kokoro, so'z vaqtlari bilan):

    python3 tools/mlsp_audio.py           # to'plamlar → fronted/ml-sp/<id>.v1.{mp3,json} + index.v1.json
    python3 tools/mlsp_audio.py --guide   # darslik sprite → fronted/ml-sp/guide.v1.{mp3,json}

Matn o'zgarmasa to'plam ovozi qayta yaratilmaydi (`--force`). JSON va mp3 lar `immutable` keshda —
mazmun o'zgarsa versiyani (`v`) oshiring. Frontend: `fronted/mlsp.v1.js`. QA: `scripts/qa/mlsp.py`.
