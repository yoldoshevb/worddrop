"""Part 4 xarita mashqi (mlmap.v1.js): uch rejim, telefon va kompyuter, kunduzgi va tungi mavzu.
Ishga tushirish:
  cp scripts/qa/_t_mlmap.html fronted/ && (cd fronted && python3 -m http.server 8765 &) && python3 scripts/qa/mlmap.py
Brauzer: CHROME=/usr/bin/google-chrome (bo'lmasa Playwright chromium). CDN yopiq bo'lsa: THREE_DIR=/yo'l/three@0.160.0/package — three shu papkadan beriladi.
Rasmlar: /tmp/mm_*.png. Oxirida JS xatolari ro'yxati chiqadi (bo'sh bo'lishi kerak).
"""
import asyncio, os
from playwright.async_api import async_playwright
URL = 'http://localhost:8765/_t_mlmap.html'
TD = os.environ.get('THREE_DIR')
ERR = []

async def page(b, w, h, dark=False):
    pg = await b.new_page(viewport={'width': w, 'height': h})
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

async def start(pg, mode):
    await pg.evaluate(f"WDMLMap.open({{mode:'{mode}'}})"); await pg.wait_for_timeout(900)
    await pg.click('#mmGo'); await pg.wait_for_selector('#mmStart', timeout=20000)
    await pg.wait_for_timeout(500); await pg.click('#mmStart')

async def run(w, h, tag, dark=False):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'])
        pg = await page(b, w, h, dark)
        await pg.evaluate("WDMLMap.open()"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f'/tmp/mm_{tag}_lobby.png', full_page=True)
        # Tushuntirish: ko'rsatma, gid, 19-savol ochilishi
        await pg.click('#mmGo'); await pg.wait_for_selector('#mmStart', timeout=20000); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f'/tmp/mm_{tag}_ready.png')
        await pg.click('#mmStart'); await pg.wait_for_timeout(13000)
        await pg.screenshot(path=f'/tmp/mm_{tag}_g_intro.png')
        await pg.click('.mm-ctr .skip'); await pg.wait_for_timeout(23500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_g_route.png')
        await pg.wait_for_timeout(4500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_g_reveal.png')
        await pg.wait_for_timeout(12500)
        await pg.screenshot(path=f'/tmp/mm_{tag}_g_trap.png')
        await pg.close()
        # Mashq: javob berish, tekshirish, qayta eshitish
        pg = await page(b, w, h, dark)
        await start(pg, 'practice'); await pg.wait_for_timeout(1500)
        await pg.click('.mm-ctr .skip'); await pg.wait_for_timeout(2500)
        for k in ['1', 'A', '2', 'D', '3', 'E', '4', 'G', '5', 'B']:
            await pg.keyboard.press(k)
        await pg.wait_for_timeout(400); await pg.screenshot(path=f'/tmp/mm_{tag}_p_answers.png')
        await pg.click('.mm-pan .chk'); await pg.wait_for_timeout(2200)
        await pg.screenshot(path=f'/tmp/mm_{tag}_p_result.png', full_page=True)
        await pg.click('.mm-q[data-n="20"] .mm-lis'); await pg.wait_for_timeout(5000)
        await pg.screenshot(path=f'/tmp/mm_{tag}_p_review.png')
        print(tag, 'XP', await pg.evaluate('window.XP'), 'store', await pg.evaluate("localStorage.getItem('wd_mlmap_v1')"))
        await pg.close()
        # Imtihon: ko'rsatmadan keyin 30 s oynasi
        pg = await page(b, w, h, dark)
        await start(pg, 'exam'); await pg.wait_for_timeout(4000)
        await pg.screenshot(path=f'/tmp/mm_{tag}_e_plan.png')
        await pg.evaluate("document.querySelector('.mmz audio')||0")
        await pg.wait_for_timeout(29000)
        await pg.screenshot(path=f'/tmp/mm_{tag}_e_look.png')
        await b.close()

async def main():
    import sys
    want = sys.argv[1:] or ['pc', 'ph', 'dk']
    if 'pc' in want: await run(1440, 900, 'pc')
    if 'ph' in want: await run(390, 844, 'ph')
    if 'dk' in want: await run(1440, 900, 'dk', dark=True)
    print('XATOLAR:', ERR or 'yo\'q')
asyncio.run(main())
