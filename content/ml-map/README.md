# Multilevel Listening Part 4 — xarita mashqlari va darslik (manba)

Bu papkadagi har bir `<id>.json` — bitta xarita mashqi, `guide.json` — Map labelling darsligi.
Frontend (`fronted/mlmap.v3.js`, `fronted/mlguide.v1.js`) bu fayllarni to'g'ridan-to'g'ri o'qimaydi:
ovoz va so'z vaqtlari qo'shilgan nusxasi `fronted/ml-map/` ga yoziladi.

```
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

`c: [["ibora", "buyruq; buyruq"]]` — buyruq gapdagi «ibora» birinchi so'zi talaffuz qilingan paytda bajariladi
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
Ikonkalar `fronted/mlguide.v1.js` dagi `I` jadvalida chiziladi (`dir:`, `area:`, `rel:`, `mv:`, `rd:`, `pl:`, `trap:`).
