[Hujjatlar](../../docs/)  /  **QA**

# WordDrop va SATScholar sinovlari

Buyruqlar repozitoriy ildizidan bajariladi. UI sinovlari vaqtinchalik Chromium profili va sinov ma’lumotlaridan foydalanadi. Ayrim oqimlarda API javobi oldindan beriladi. Bunday sinov haqiqiy AI yoki hisob sinxronlashini tekshirmaydi.

## Brauzersiz tekshiruv

```bash
node scripts/qa/solve_test.mjs
node scripts/qa/tamir_test.mjs
python3 scripts/qa/check_docs.py
```

[Yechuvchi](solve_test.mjs) uchun `SEED=12345 N=400` boshlang‘ich qiymatlar. [Hujjat tekshiruvi](check_docs.py) mahalliy havolalar, galereya va ikkita Speaking bankini solishtiradi.

## Brauzer muhiti

```bash
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install playwright
python3 -m playwright install chromium
```

### SATScholar

[O‘rnatish talablari](../../satscholar/)ni tekshiring. Birinchi terminalda serverni oching.

```bash
npm ci --prefix satscholar
node scripts/build-sat.mjs --check
npm run build --prefix satscholar
python3 -m http.server 8790 --bind 127.0.0.1 --directory satscholar/dist
```

Ikkinchi terminalda virtual muhitni faollashtiring va tegishli skriptni `python3 scripts/qa/audit.py` kabi ishga tushiring.

| Skript | Nimani tekshiradi |
| --- | --- |
| [audit.py](audit.py) · [audit2.py](audit2.py) | Ekrandan chiqish, matn, kontrast, bosish maydoni, JS xatolari va progressli holat |
| [cz.py](cz.py) · [czedit.py](czedit.py) | Chizma yaratish, tahrir, bekor qilish, PNG va ulashilgan masala |
| [czai.py](czai.py) · [czfig.py](czfig.py) | Mentor javobidan shakl chizish, figura menyusi va chizmadan masala tuzish |

### WordDrop

Birinchi terminalda faqat lokal sinov uchun HTML sahifalarini nusxalang. Ular ilova bilan birga tarqatilmasin.

```bash
cp scripts/qa/_t_sat.html scripts/qa/_t_mlmap.html scripts/qa/_t_mlsp.html fronted/
python3 -m http.server 8765 --bind 127.0.0.1 --directory fronted
```

| Ikkinchi terminaldagi buyruq | Oqim |
| --- | --- |
| `python3 scripts/qa/e2e3.py` | WordDrop SAT darsi, qoralama va kalkulyator |
| `python3 scripts/qa/mlmap.py pc ph dk` | Listening Part 4, 2D belgilash va 3D tushuntirish. CDN bo‘lmasa THREE_DIR orqali Three.js papkasini ko‘rsating. |
| `python3 scripts/qa/mlsp.py pc ph dk` | Listening Part 3, to‘plam, audio va izoh |
| `python3 scripts/qa/mlsp_course.py pc ph dk` | Kurs, takrorlash va konspekt |
| `python3 scripts/qa/mlwr.py ph` | Writing. Skript o‘zi 8766 portini ochadi. Rejimlar ph, pc, dk. |
| `python3 scripts/qa/mlsk.py ph` | Speaking. Skript o‘zi 8767 portini ochadi. Rejimlar ph, sm, pc, dk. |

[mlsk.py](mlsk.py) va [mlwr.py](mlwr.py) hozir /usr/bin/google-chrome manzilini kutadi. Ular test sahifasini o‘zlari nusxalaydi. Boshqa skriptlar uchun brauzer yo‘lini o‘sha fayldan tekshiring. Vaqtinchalik uchta HTML faylini testdan so‘ng olib tashlang.

## Galereya

1. Ikkala saytni mehmon sifatida oching. Shaxsiy hisob, ism, yozishma, token yoki sessiya havolasi ko‘rinmasin.
2. Rasmlar va shriftlar yuklangach kadr oling. Bo‘sh grafik, yuklash belgisi yoki xato oynasi tushgan kadrni ishlatmang.
3. [Galereya](../../docs/screenshots/)dagi rasm, tavsif va havolani birga yangilang. Asosiy README va profilga bog‘langan fayl nomlarini tekshiring.
4. Yangi fayllarni Git indeksiga qo‘shing, `python3 scripts/qa/check_docs.py` va `git diff --cached --check` ni bajaring.
