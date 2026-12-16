"""Part 4 xarita mashqi (mlmap.v2.js): 2D tinglash → topshirish → 3D tushuntirish.
Javoblar SICHQONCHA/BARMOQ bilan kiritiladi (A–H tugmalari va xaritadagi harflar) — klaviatura bilan emas.
Ishga tushirish:
  cp scripts/qa/_t_mlmap.html fronted/ && (cd fronted && python3 -m http.server 8765 &) && python3 scripts/qa/mlmap.py [pc ph dk]
Brauzer: CHROME=/usr/bin/google-chrome (bo'lmasa Playwright chromium). CDN yopiq bo'lsa: THREE_DIR=…/three@0.160.0/package
Rasmlar: /tmp/mm_*.png. Oxirida JS xatolari ro'yxati (bo'sh bo'lishi kerak).
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = 'http://localhost:8765/_t_mlmap.html'
TD = os.environ.get('THREE_DIR')
ERR = []

async def page(b, w, h, dark=False, touch=False):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch, device_scale_factor=2 if touch else 1)
    pg = await ctx.new_page()
    pg.on('pageerror', lambda e: ERR.append(f'{w}: {e}'))
    pg.on('console', lambda m: ERR.append(f'{w}: {m.text}') if m.type == 'error' else None)
    if TD:
        async def three(route):
            u = route.request.url.split('three@0.160.0/')[1]
            await route.fulfill(path=os.path.join(TD, u), content_type='text/javascript')
        await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**', three)
    await pg.goto(URL + ('#dark' if dark else ''))
    await pg.evaluate("localStorage.clear()")
    return pg

async def tap(pg, sel, touch):
    if touch: await pg.tap(sel)
    else: await pg.click(sel)

async def run(w, h, tag, dark=False, touch=False):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,
                                    args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        pg = await page(b, w, h, dark, touch)
        await pg.evaluate("WDMLMap.open()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_lobby.png', full_page=True)
        await tap(pg, '#mmGo', touch); await pg.wait_for_selector('#mmStart', timeout=20000); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'/tmp/mm_{tag}_ready.png')
        await tap(pg, '#mmStart', touch); await pg.wait_for_timeout(1500)
        await tap(pg, '.mt-row .sk', touch); await pg.wait_for_timeout(9000)
        # javoblar: 19 → A (tugma), 20 → D (tugma), 21 → E (xaritadagi harf), 22 → G, 23 → B
        await tap(pg, '.mq[data-n="19"] .mq-c [data-l="A"]', touch)
        await tap(pg, '.mq[data-n="20"] .mq-c [data-l="D"]', touch)
        await tap(pg, '.mq[data-n="21"] .mq-h', touch)
        box = await pg.evaluate("(()=>{const r=document.querySelector('.m2-L[data-l=\"E\"] .c').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
        if touch: await pg.touchscreen.tap(box[0], box[1])
        else: await pg.mouse.click(box[0], box[1])
        await tap(pg, '.mq[data-n="22"] .mq-c [data-l="G"]', touch)
        await tap(pg, '.mq[data-n="23"] .mq-c [data-l="B"]', touch)
        await pg.wait_for_timeout(300)
        got = await pg.evaluate("[...document.querySelectorAll('.mq')].map(li=>li.dataset.n+':'+(li.querySelector('.mq-c .on')||{}).textContent)")
        print(tag, 'javoblar', got)
        await pg.screenshot(path=f'/tmp/mm_{tag}_test.png')
        if w < 980: await pg.screenshot(path=f'/tmp/mm_{tag}_test_full.png', full_page=True)
        await tap(pg, '.mt-sub', touch); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f'/tmp/mm_{tag}_score.png')
        await tap(pg, '#mmX', touch); await pg.wait_for_selector('.mx-card', timeout=20000); await pg.wait_for_timeout(1800)
        await pg.screenshot(path=f'/tmp/mm_{tag}_x0.png')
        await tap(pg, '.mx-ctr .nx', touch); await pg.wait_for_timeout(6500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_x19a.png')
        await pg.wait_for_timeout(4500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_x19b.png')
        await tap(pg, '.mx-qs [data-i="1"]', touch); await pg.wait_for_timeout(14500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_x20.png')
        print(tag, 'XP', await pg.evaluate('window.XP'))
        await pg.close()
        # Imtihon: 30 s banneri xaritani to'smaydi
        pg = await page(b, w, h, dark, touch)
        await pg.evaluate("WDMLMap.open({mode:'exam'})"); await pg.wait_for_timeout(1000)
        await tap(pg, '#mmGo', touch); await pg.wait_for_selector('#mmStart', timeout=20000); await pg.wait_for_timeout(300)
        await tap(pg, '#mmStart', touch); await pg.wait_for_timeout(33000)
        await pg.screenshot(path=f'/tmp/mm_{tag}_exam_look.png')
        await tap(pg, '.mq[data-n="19"] .mq-c [data-l="A"]', touch)
        print(tag, 'imtihon javob', await pg.evaluate("(document.querySelector('.mq[data-n=\"19\"] .mq-c .on')||{}).textContent"))
        await b.close()

async def main():
    want = sys.argv[1:] or ['pc', 'ph', 'dk']
    if 'pc' in want: await run(1440, 900, 'pc')
    if 'ph' in want: await run(390, 844, 'ph', touch=True)
    if 'dk' in want: await run(1440, 900, 'dk', dark=True)
    print('XATOLAR:', ERR or "yo'q")
asyncio.run(main())
