[WordDrop](../../README.uz.md)  /  [Multilevel](https://worddrop.uz/app.html#ml)  /  **Listening Part 4**

# Xarita bo‘yicha yo‘l topish

[![O‘nta xarita va Map labelling darsligi](../../docs/screenshots/listening.jpg)](https://worddrop.uz/app.html#mlmap)

[10 ta mashq](../../fronted/ml-map/index.v1.json) · [Darslik](guide.json) · [Xarita namunasi](hartwell-castle.json) · [Sinovlar](../../scripts/qa/)

O‘quvchi 19–23-savollar uchun 2D xaritaga belgilar qo‘yadi. Javob topshirilgach, 3D ko‘rinish gidning yo‘li, kalit ibora va chalg‘ituvchi nuqtalarni ko‘rsatadi.

## Manbadan ilovagacha

Bu papkada har bir xarita alohida JSON faylida. [Generator](../../tools/mlmap_audio.py) ovoz va so‘z vaqtlarini qo‘shib, [brauzer nusxalarini](../../fronted/ml-map/) yozadi. Joriy modul [app.html](../../fronted/app.html) ichida #mlmap bo‘yicha topiladi. Kokoro va FFmpeg o‘rnatilgach, kerakli buyruqni ildizdan bajaring.

```bash
python3 tools/mlmap_audio.py                 # barcha mashqlar (matni o'zgarmaganining ovozi qayta ishlatiladi)
python3 tools/mlmap_audio.py content/ml-map/hartwell-castle.json --force
python3 tools/mlmap_audio.py --index         # faqat fronted/ml-map/index.v1.json
python3 tools/mlmap_guide_audio.py           # darslik: guide.v1.mp3 (bitta sprite) + guide.v1.json
```

Matn, ovoz yoki tezlik o'zgarsa — ovoz qayta yaratiladi. Fayl mazmuni jiddiy o'zgarsa `v` ni oshiring
(fayl nomi o'zgaradi, eski kesh xalaqit bermaydi; `_headers` da `ml-map/*.json` 1 yil keshlanadi).

## Mashq fayli

| Kalit | Ma'nosi |
|---|---|
| `id`, `v`, `order` | nom (fayl nomi bilan bir xil), versiya, ro'yxatdagi tartib |
| `title`, `uz`, `type`, `level` | ko'rinadigan nom, o'zbekcha nom, turi (Muzey, Qal'a…), daraja |
| `voices` | `narrator` (ko'rsatma) va `guide` (gid) — Kokoro ovozlari: `bf_emma`, `bm_george`, `bf_isabella`, `bm_daniel`, `bf_alice`, `bm_fable`, `bf_lily`, `af_heart`, `am_michael`… |
| `speed` | ovoz tezligi (0.94–0.95 ≈ imtihon tempi) |
| `map` | xarita (pastda) |
| `questions` | `n` (19–23), `t`/`uz` — joy nomi, `a` — to'g'ri harf, `k` — javob aytilgan gaplar (`id`), `key` — kalit ibora, `why` — o'zbekcha izoh |
| `script` | gaplar: `id`, `sec` (`intro`/`main`), `v` (`narrator`/`guide`), `t` (matn), `uz` (tarjima), `on` (gap boshida bajariladigan buyruq), `c` (so'zga bog'langan buyruqlar) |

## Xarita (`map`) — umumiy format

Koordinatalar 800 × 520 (x → sharq, y → janub, shimol — tepada). Hammasi 2D (imtihon varag'i) va 3D da bir xil chiziladi.

| Kalit | Ma'nosi |
|---|---|
| `style` | `park` (o't fon) yoki `town` (shahar fon) |
| `areas` | maydonlar: `kind` = `water`, `grass`, `field`, `garden`, `woods` (daraxtlar o'zi qo'yiladi), `sand`, `marsh`, `hill` (pog'onali tepalik), `paved`, `car` (avtoturargoh), `tents`; shakli `poly` / `rect` / `circle` / `ellipse`; `smooth`, suv uchun `edge` |
| `water` | chiziqli suv: daryo/kanal/soy — `pts`, `w` (eni), `kind`, `smooth` |
| `roads` | yo'llar: `kind` = `road`, `path`, `dashed`, `pier` (yog'och iskala), `rail`; `pts`, `w`, `smooth`, `closed` |
| `bridges` | ko'priklar: `pts` (ikki uchi), `w` |
| `walls` | qal'a devori: `ring: [cx, cy, r, eni]`, `h` |
| `buildings` | nomli binolar: `x, y, w, d, h`, `label` (`\n` — yangi qator), `shape: round` + `r`, `roof: gable`, `c`, `roofc`, `rot` |
| `icons` | `fountain`, `roundabout`, `gate` (`rot: 90`), `statue`, `boat`, `reeds`, `zebra`, `bus`, `lights`, `lighthouse` |
| `trees`, `labels`, `compass` | daraxtlar, matnli yozuvlar (`c`: `it`, `sm`; `rot`, `a`), kompas joyi |
| `slots` | harflar (A–H yoki A–I): `x, y`, `kind` — 3D modeli (`cafe, shop, office, wc, hall, gallery, boat, hide, hut, shed, kiosk, stall, house, tower, tent, statue, garden, gate, play`), ixtiyoriy `w, d`. 2D da turi oshkor qilinmaydi |
| `points` | kamera nuqtalari `[x, y, masofa?]` — `shot <nom>` uchun |
| `shots` | to'liq kamera: `p`, `d`, `pol`, `az` (ixtiyoriy) |
| `routes` | gid yuradigan yo'llar (`route <nom>`) |
| `tags` | 3D yorliqlar: `p`, `h`, `t`, `c` (`here`, `warn`), `hides` (shu yorliq chiqsa yashiriladigan boshqa yorliq) |
| `fixed` | 3D tushuntirish boshida ko'rinadigan yorliqlar |

## Buyruqlar (`on`, `c`)

`c: [["ibora", "buyruq; buyruq"]]` — buyruq gapdagi «ibora» birinchi so‘zi talaffuz qilingan paytda bajariladi
(vaqt Kokoro token vaqtlaridan olinadi). Tinglash 2D da buyruqsiz o'tadi; buyruqlar topshirgandan keyingi
3D tushuntirishda, har savolning `k` gaplari ijro etilganda bajariladi (`g:` belgisi — tarixiy, endi farqi yo'q).

| Buyruq | Ish |
|---|---|
| `shot <nom>` | kamera `points`/`shots` nuqtasiga, harfga (`shot C`) yoki `overview` ga uchadi |
| `route <nom>` | yo'l chiziladi, sariq nuqta yuradi, kamera ergashadi |
| `tag <nom>` | yorliq chiqadi |
| `pulse <L>` | harf atrofida halqa |
| `reveal <n>` | savol `n` javobi ochiladi (yashil harf + `why` kartasi) |
| `cross <L> [yorliq]` | tuzoq: harf chizib tashlanadi, ixtiyoriy ogohlantirish yorlig'i |
| `focus <n>`, `pins`, `compass`, `panel` | ko'rsatma qismidagi ko'rgazmalar |

## Darslik (`guide.json`)

`sections[]` (`id`, `t`, `uz`, `intro`, `items[]`: `en`, `uz`, `ex`, `exuz`, `ic` — ikonka kaliti, `lv` — Oson/O'rta/Qiyin),
`traps[]` (tuzoq kartalari) va `drill[]` («Ko'rsatma bo'yicha yuring» — kichik shahar xaritasidagi to'g'ri harf `a`).
Ikonkalar `fronted/mlguide.v3.js` dagi `I` jadvalida chiziladi (`dir:`, `area:`, `rel:`, `mv:`, `rd:`, `pl:`, `trap:`).
