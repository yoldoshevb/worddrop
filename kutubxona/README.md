# Bookshelf

Saytdagi nomi Bookshelf (`build.mjs` dagi `NOM`), papka va tarmoq nomi `kutubxona`. WordDrop bilan bitta hisob, bitta baza va bitta Pro'da ishlaydigan alohida kutubxona ilovasi. Paketsiz: oddiy JS, CSS va o'z yig'uvchisi.

    node build.mjs                 # dist/ ga yig'adi
    node build.mjs --out X --namuna  # qidiruvga chiqmaydigan sinov nusxasi
    JSDOM=/yo'l/jsdom node test/sinov.cjs dist [kitob-id]   # HAMMA=1: shu kitobning har bobi

- `src/js/00-tarmoq.js`: baza, hisob (Telegram, email, Google), progress. Progress shakli WordDrop bilan bir xil, qo'shimchasi `k` ichida.
- `src/js/10..40`: kitoblar ro'yxati, mebel, sahifalar, mushuk. `90-ilova.js`: yo'llar.
- `src/js/50-oqish.js`: o'qish mexanizmi, hamma kitobga bitta. `51-oddiy.js`: o'z mavzusi hali chizilmagan kitob ko'rinishi.
- `src/mavzu/<kitob-id>.js`: kitobning o'z mavzusi. Faqat o'sha kitob ochilganda yuklanadi.
- `src/katalog.json`: `tools/katalog.mjs` yasaydi. Yangi kitob bazadan o'zi qo'shiladi.

Hamma `src/js` fayl bitta funksiya ichida birlashadi, shuning uchun yuqori darajadagi nomlar takrorlanmasligi kerak (yig'uvchi tekshiradi).

## Mavzu yozish

`KX.mavzu('kitob-id', function(X){ return X.z.joy(X,{...}) })`.

**Egasi qo'ygan qoida:** sahnada odam bo'lmaydi, joy va buyumlar o'zi gapiradi. Tuzilishi hamma kitobda bir xil: kitobning **eshigi**, ortida **joyi**, joyda esa so'z soniga teng **buyumlar**. Bob tugaganda eshik kalit bilan ochiladi, shu bobning buyumlari bittalab ochiladi, avvalgi boblarniki orqada turadi. Eshik, joy, buyum va nuqta har kitobda boshqa.

X: `i` bob, `n` boblar, `N` so'zlar, `C` bob holati (`w` o'rganilgan so'zlar, `d` tugagan, `q` savollar), `all` kitob bo'yicha so'zlar, `p` progress, `b` kitob, `ch` bob, `bob(i)`, `n1`, `rng(urug')`, `sv(w,h)`, `$`, `all$`, `fx`, `later`, `art()`, `RM`, `walker()`, `W()`.

Qaytadigan narsa:
- `css`, `defs`: ranglar `body[data-pp]` va `body[data-pp=tun]` da. `--ac` urg'u, `--vu` so'z tagi, `--vo` o'rganilgan so'z tagi.
- `strip(W)` → `{html, y, a, z}` yoki sakraydiganlar uchun `{html, y, sp:[x...]}`. Balandligi 112. `[data-w=i]` i-so'z joyi, `[data-x]` yo'ldosh o'tganda `.on` bo'ladi. `.pop` ichidagi narsa `.on` da kattalashib chiqadi.
- `walk`: `{gait:'hop'|'glide', w, h, cx, cy, v, face, html, name}`. Yurganda `.wk` (orqaga `.rev`), sakraganda `.hop`, uzoqqa `.fly`.
- `walk:{gait:'mushuk', name, libos:{ch,cf,nk,cn,cb,cs,cw,L,yeng}}`: yo'ldosh o'rnida kutubxonaning o'z mushugi (`48-hamroh.js`), `libos` kitob davrining kiyimi. O'qish siljisa yuradi, 5 soniya to'xtasa o'tirib qaraydi, yana siljisa turib ketadi. Sinovi: `node test/sinov.cjs dist hamroh`. Hozircha Pride and Prejudice, Frankenstein, The Myth of Sisyphus va Thus Spoke Zarathustra'da. `yol.tosh:{r,ich,usti}` bersa, mushuk oldida dumalaydigan tosh paydo bo'ladi: yo'lga mos aylanadi, mushuk to'xtaganda unga suyanadi.
- `cap(harf)`, `vig:{xatboshi:html}`, `tok(i)` (34x34, o'rtasi 0,0), `mark(i)` (40x40), `fly:{r1,r2}`.
- `end()` yakuniy sahna (360x440), `[data-f=i]` tugmalar so'zniki. `act` tugma matni, `steps:[[sinf,ms]]`, `rest`, `wait`, `see()`, `play()`, `opened(yangi)`, `right(n)`, `all()`, `poke()`.
- `ready()`, `prog(p)`, `beat(i)`, `idle(r)`, `pet()`, `got(i)`, `land()`, `arrive()`, `paper()`, `off()`.
- `count(n,N)`, `ask`, `fin`, `finl` matnlari.

SVG qoidasi: `transform` atributi bor elementga CSS transform berilmaydi. Joylashtirish tashqi `<g transform>`, harakat ichki `<g class>`.

CSS o'zgaruvchisi: mavzu rangi ilovaning o'z o'zgaruvchisini (`--pg`, `--ink`, `--line` va boshqalar) bosib qo'ymasin. `z.pal({...})` kalitlari uch harfli va o'ziga xos bo'lsin. Sinf nomlarini `tools/sinflar.mjs` yig'ishda tekshiradi.

Har mavzuning bitta gaplik g'oyasi `MAVZULAR.md` da (`node tools/mavzular.mjs` yasaydi).

### Tayyor asboblar (`X.z`)

- `49-chizgi.js`: shakllar `p c el r l g k f sc st rep mix pal`.
- `49d-buyum.js`, `49e-jihoz.js`: buyumlar va jihozlar (kitob, sham, deraza, daraxt, mebel). `49g-jonivor.js`: qush, mushuk, sigir va boshqalar.
- `49f-joy.js`: umumiy tuzilish `joy(X,{...})`: eshik tavaqalari `EB`, hoshiyalari `RM`, ichkari va buyumlarning ochilishi. `nurlar:` tungi qoplama ustida yonib turadigan chiroqlar (sham, olov).
- Chizma qoidasi: chetidan chiqadigan narsa `z.kes` bilan kesiladi, chunki ochilgan sahifada matn ustiga tushib qoladi.
- `k2(sinf, svg, kechikish)` bilan sahna harakatlari: `zpu` pufak, `zko` paydo bo'lish, `zyo` yo'qolish, `zch`/`zon` chapdan/o'ngdan kirish, `zoc`/`zoo` chiqish, `zte` tepadan, `zpa` pastdan, `zka` kattalashish, `zos` o'sish, `zes` eshik. Bular `.s1` da ishlaydi.

### Sahnalarni ko'rish

- Brauzersiz: `JSDOM=... node test/rasm.cjs <kitob-id> <bob> chiqish.svg`. Animatsiya va `transform-box` xatolarini ko'rsatmaydi.
- Haqiqiy brauzerda: sinov nusxasida `korik?k=<kitob-id>/<bob>/<nechta>` (tun uchun oxiriga `/tun`). `&hol=1` yopiq eshik, `&bet=1` bob boshi, `&bet=1&vg=1` matn ichidagi rasmlar, `&lenta=1` tepadagi tasma. Yakuniy sahnalar ilovaning o'zida ochilib, yonma-yon o'ynaydi; progress saqlanmaydi.
