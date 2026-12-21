[WordDrop](../../README.uz.md)  /  [Multilevel](https://worddrop.uz/app.html#ml)  /  **Listening Part 3**

# To‘rt kishini oltita fikrga moslash

[Jonli mashq](https://worddrop.uz/app.html#mlsp) · [5 ta to‘plam](../../fronted/ml-sp/index.v1.json) · [Kurs](../../fronted/ml-sp/course.v1.json) · [QA](../../scripts/qa/)

Har bir to‘plamda o‘quvchi to‘rt kishini tinglab, A–F fikrlaridan mosini tanlaydi. Ikki fikr ortib qoladi. Kurs uch bosqichga bo‘lingan. Unda olti ko‘nikma va o‘n ikkita mavzu bor.

| Material | Manba | Natija |
| --- | --- | --- |
| Testlar | [mlsp_content.py](../../tools/mlsp_content.py) | Har bir to‘plam uchun alohida JSON |
| Parafraza va tuzoqlar | [mlsp_guide_content.py](../../tools/mlsp_guide_content.py) | [guide.json](guide.json) |
| Bosqichlar va darslar | [mlsp_course_content.py](../../tools/mlsp_course_content.py) | [course.json](course.json) |

## Qayta yig‘ish

Generatorni tahrirlang va ildizdan faqat kerakli juft buyruqni bajaring. Ovoz uchun [Kokoro muhiti](../../tools/mlmap_audio.py) va FFmpeg kerak.

```bash
python3 tools/mlsp_content.py
python3 tools/mlsp_audio.py

python3 tools/mlsp_guide_content.py
python3 tools/mlsp_audio.py --guide

python3 tools/mlsp_course_content.py
python3 tools/mlsp_audio.py --course
```

[Ovoz generatori](../../tools/mlsp_audio.py) natijani [fronted/ml-sp](../../fronted/ml-sp/) ichiga chiqaradi. Kurs yozuvlari c1/ ichida. Majburiy qayta yaratish uchun `--force` ishlatiladi.

## Tekshiruv

- Har bir speaker uchun `v` ovoz, `t` matn, `uz` tarjima, `a` javob indeksi. `key` matndagi dalilga mos bo‘lsin.
- `traps` ichida ibora, chalg‘ituvchi variant va izohni tekshiring. `extra` ikki ortiqcha fikrni tushuntiradi.
- [Kesh qoidalari](../../fronted/_headers) sababli o‘zgargan mazmun yangi URL olishi kerak. Indeks, MP3 va vaqt belgilarini birga tekshiring.
- [Test oqimi](../../scripts/qa/mlsp.py) va [kurs oqimi](../../scripts/qa/mlsp_course.py) alohida sinaladi. Joriy modulni [app.html](../../fronted/app.html) ichidagi #mlsp bo‘yicha toping.
