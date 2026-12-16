# Multilevel Listening Part 4 — xarita mashqlari (manba)

Har bir fayl — bitta mashq. Frontend (`fronted/mlmap.v1.js`) bu fayllarni to'g'ridan-to'g'ri o'qimaydi:
`tools/mlmap_audio.py` ovozni Kokoro bilan yaratib, so'z vaqtlarini qo'shadi va natijani `fronted/ml-map/` ga yozadi.

```
python3 tools/mlmap_audio.py content/ml-map/riverside-park.json
# → fronted/ml-map/riverside-park.v1.mp3, riverside-park.v1.json, index.v1.json
```

Matn yoki xarita o'zgarsa, `v` ni oshiring (fayl nomi o'zgaradi, eski kesh xalaqit bermaydi).

## Tuzilishi

| Kalit | Ma'nosi |
|---|---|
| `voices` | `narrator` (ko'rsatma) va `guide` (gid) uchun Kokoro ovozlari: `bm_george`, `bf_emma` … (`b` — britancha) |
| `speed` | ovoz tezligi (0.94 ≈ imtihon tempi) |
| `map.w/h` | xarita o'lchami (x → sharq, y → janub). Shimol — yuqori |
| `map.river` | daryo qirg'og'i, SVG `path` |
| `map.slots` | A–H joylar: `x, y`, bino turi `kind` (`play, shed, cafe, office, wc, hall, boat, hide`), harf balandligi `top` |
| `map.shots` | kamera nuqtalari: `p` (nishon), `d` (masofa), `pol` (vertikaldan burchak), `az` (aylanish; 0 — janubdan shimolga qarash). Harflar uchun nuqta avtomatik |
| `map.routes` | gid yuradigan yo'llar (chiziladi, kamera ergashadi) |
| `map.tags` | yorliqlar (`c: here | warn`) |
| `map.fixed` | imtihon sharoitida boshidan ko'rinadigan yorliqlar |
| `questions` | `n` (19–23), `a` — to'g'ri harf, `k` — javob aytilgan gaplar (`id`), `key` — kalit ibora, `why` — o'zbekcha izoh |
| `script` | gaplar: `sec` (`intro` / `main`), `v` (ovoz), `t` (matn), `uz` (tarjima), `on` (gap boshida), `c` (so'zga bog'langan buyruqlar) |

## Buyruqlar (`on`, `c`)

`c: [["ibora", "buyruq; buyruq"]]` — buyruq gapdagi «ibora» birinchi so'zi talaffuz qilingan paytda bajariladi.
`g:` bilan boshlangani faqat **Tushuntirish** rejimida (javobni oshkor qiladi).

| Buyruq | Ish |
|---|---|
| `shot <nom>` | kamera `map.shots` dagi nuqtaga yoki harfga (`shot C`) uchadi |
| `route <nom>` | yo'l chiziladi, sariq nuqta yuradi, kamera ergashadi |
| `tag <nom>` | yorliq chiqadi (`here` chiqsa `entrance` yashirinadi) |
| `pins` | A–H harflari birin-ketin chiqadi |
| `focus <n>` | panelda savol `n` belgilanadi |
| `pulse <L>` | harf atrofida halqa (diqqat) |
| `reveal <n>` | savol `n` javobi ochiladi + izoh kartasi |
| `cross <L>` | tuzoq: harf chizib tashlanadi, `staff` yorlig'i |
| `compass`, `panel` | kompas yoki savollar paneli yonib o'chadi |

v2 (`mlmap.v2.js`) da tinglash 2D xaritada, buyruqlarsiz o'tadi. Buyruqlar faqat topshirgandan keyingi 3D tushuntirishda, har savolning `k` gaplari ijro etilganda bajariladi (`g:` ham). `reveal` aynan shu savol uchun bo'lsa — javob va `why` kartada ochiladi.
