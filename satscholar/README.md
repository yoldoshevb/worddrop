[WordDrop](../README.uz.md)  /  **SATScholar**  /  [SAT yadrosi](../sat-core/)

# SATScholar

[![SATScholar ochiq sahifasi](../docs/screenshots/satscholar.jpg)](https://sat.worddrop.uz/)

**[Yo‘l](https://sat.worddrop.uz/app/)  ·  [Darslar](https://sat.worddrop.uz/learn/)  ·  [Mashq](https://sat.worddrop.uz/practice/)  ·  [Natijalar](https://sat.worddrop.uz/progress/)**

O‘quvchi mavzuni tanlaydi, namuna yechimini ko‘radi va savollarga javob beradi. Math yo‘lida 40 ta, Reading and Writing yo‘lida 21 ta dars bor. Hisobsiz ham mashq boshlash mumkin. Natija o‘quvchiga qaysi ko‘nikma ustida ishlashni ko‘rsatadi. 400–1600 oralig‘idagi ball taxminiy.

## Birinchi mashq

1. [Darslar](https://sat.worddrop.uz/learn/) ichidan mavzu tanlang. [Dars sahifalari](src/pages/learn/) umumiy katalogdan quriladi.
2. [Mashq](https://sat.worddrop.uz/practice/) rejimida javobni darhol tekshiring. [Imtihon rejimi](https://sat.worddrop.uz/practice/?mode=exam) vaqt bilan ishlaydi. Tahlil oxirida chiqadi.
3. Tushunarsiz qadamni [Daftar](https://sat.worddrop.uz/daftar/)ga yozing. [Natijalar](https://sat.worddrop.uz/progress/) bo‘limidan keyingi mavzuni tanlang.

> [!NOTE]
> [To‘liq mock test](src/pages/mock.astro) tayyorlanmoqda. Hozir [Math moduli](https://sat.worddrop.uz/practice/?mode=exam&n=22&sec=m&auto=1) va [Reading and Writing moduli](https://sat.worddrop.uz/practice/?mode=exam&n=27&sec=rw&auto=1) alohida ochiladi.

| Vosita | Kodda qayerdan boshlash kerak |
| --- | --- |
| [Yo‘l va kun savoli](https://sat.worddrop.uz/app/) | [Home](src/components/Home.jsx) · [Daily](src/components/Daily.jsx) |
| [Mashq](https://sat.worddrop.uz/practice/) | [Practice](src/components/Practice.jsx) · [Qoralama](src/components/Scratch.jsx) · [Mentor](src/lib/mentor.js) |
| [Kalkulyator](https://sat.worddrop.uz/calculator/) | [Yechuvchi](src/components/Solver.jsx) · [Grafik](src/components/CalcPage.jsx) |
| [Daftar](https://sat.worddrop.uz/daftar/) | [Muharrir](src/components/Daftar.jsx) · [Grafik laboratoriyasi](src/components/plot/) · [HTML eksport](src/export/) |
| [Chizma](https://sat.worddrop.uz/draw/) | [Studio](src/components/Studio.jsx) · [Ulashilgan masala](src/components/SharedView.jsx) |
| [Rasmdan yordam](https://sat.worddrop.uz/scan/) | [Scan](src/components/Scan.jsx) · [Serverdagi tahlil](../backend/supabase/functions/sat-api/scan.ts) |

## Mahalliy ishga tushirish

[Lockfile](package-lock.json) dagi Astro versiyasi uchun Node.js ≥ 22.23.4 va npm ≥ 9.6.5 kerak. Repozitoriy ildizidan boshlang.

```bash
cd satscholar
npm ci
npm run dev
```

Astro chiqargan manzilni oching. Serverni to‘xtatgach, shu papkada yakuniy nusxani sinang.

```bash
npm run build
npm run preview
```

Ikkala yig‘ish jarayoni ham [SAT yadrosi](../scripts/build-sat.mjs) va [Daftar eksporti](scripts/build-export.mjs) fayllarini yangilaydi. O‘zgarishlarni `git status` bilan tekshiring. Sayt [Cloudflare Worker](wrangler.jsonc) orqali `dist/` papkasidan tarqatiladi.

[Arxitektura](../docs/architecture.md) · [Sinovlar](../scripts/qa/) · [Galereya](../docs/screenshots/#satscholar)

SATScholar mustaqil loyiha. SAT® College Board’ning ro‘yxatdan o‘tgan savdo belgisi. College Board loyihani tasdiqlamagan.
