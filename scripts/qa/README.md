# QA skriptlari (Playwright, Python)

O'rnatish: `pip install playwright --break-system-packages && python -m playwright install chromium`.
Natija rasmlari `/tmp/` ga yoziladi.

| Skript | Nimani tekshiradi | Server |
|---|---|---|
| `audit.py` | SATScholar 11 sahifa × 4 o'lcham: bosish maydoni <44px, matn <12px, kontrast, gorizontal toshish, JS xato. `/s` uchun RPC soxtalashtiriladi. Maqsad: `JAMI` hammasi 0 | `satscholar/dist` → 8790 |
| `audit2.py` | Ilova sahifalari (`/app`, `/progress`) — ma'lumot bor holatda | 8790 |
| `cz.py` | Chizma: namuna, matn vositasi, PNG karta, jonli havola, `/s` da javob va yechim (RPC soxta) | 8790 |
| `czai.py` | Chizma + Mentor UI (sat-api soxta): «Matndan chizma», «Chizmadan masala», AI'ga ketadigan chizma tavsifi | 8790 |
| `czfig.py` | Chizma: AI «fig» javobi (konus), «Shakllar» menyusi (kub), tablar, «Chizmadan masala» tavsifi; har holatda audit o'lchovlari | 8790 |
| `czedit.py` | Chizma: tanlash, surish, kattalashtirish (qayta qurish), orqaga/qaytarish, yozuv tahriri, Esc, Delete | 8790 |
| `mlmap.py` | Part 4 xarita mashqi: Tushuntirish (ko'rsatma, yo'l, javob ochilishi, tuzoq), Mashq (javob, tekshirish, qayta eshitish, XP), Imtihon (tepadan xarita, 30 s oynasi); 1440/390 px, tungi mavzu. `CHROME=…`, CDN yopiq bo'lsa `THREE_DIR=…` | `fronted/` → 8765, `_t_mlmap.html` ni `fronted/` ga nusxalang |
| `e2e3.py` | WordDrop SAT (Math darsi, qoralama: shakl tanish, kalkulyator) | `fronted/` → 8765, `_t_sat.html` ni `fronted/` ga nusxalang |

Ishga tushirish:
```
cd satscholar && npm run build && (cd dist && python3 -m http.server 8790 &) && python3 ../scripts/qa/audit.py
cp scripts/qa/_t_sat.html fronted/ && (cd fronted && python3 -m http.server 8765 &) && python3 scripts/qa/e2e3.py
```
