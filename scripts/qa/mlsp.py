"""Part 3 speakerlar mashqi (mlsp.v1.js): lobbi → mashq (pleyer, javoblar sichqoncha/barmoq bilan) → natija/tushuntirish,
imtihon rejimi boshlanishi, darslik bo'limlari, test, tuzoq mashqlari.
  cp scripts/qa/_t_mlsp.html fronted/ && (cd fronted && python3 -m http.server 8765 &) && python3 scripts/qa/mlsp.py [pc ph dk]
Rasmlar: /tmp/sp_*.png. Oxirida JS xatolari ro'yxati (favicon 404 dan boshqasi bo'lmasligi kerak).
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = 'http://localhost:8765/_t_mlsp.html'
ERR = []

async def tap(pg, sel, touch):
    if touch: await pg.tap(sel)
    else: await pg.click(sel)

async def run(w, h, tag, dark=False, touch=False):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch, device_scale_factor=2 if touch else 1)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: ERR.append(f'{tag}: {e}'))
        pg.on('console', lambda m: ERR.append(f'{tag}: {m.text}') if m.type == 'error' and 'favicon' not in m.text and '404' not in m.text else None)
        await pg.goto(URL + ('#dark' if dark else '')); await pg.evaluate("localStorage.clear()")
        await pg.evaluate("WDMLSp.open()"); await pg.wait_for_selector('.sp-set[data-id]'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'/tmp/sp_{tag}_lobby.png', full_page=True)
        await tap(pg, '#spGo', touch); await pg.wait_for_selector('.st-sp', timeout=30000); await pg.wait_for_timeout(300)
        # pleyer: ijro, 2-speakerga o'tish, matn
        await tap(pg, '#plP', touch); await pg.wait_for_timeout(1200)
        await tap(pg, '.pl .mk:nth-of-type(3)', touch); await pg.wait_for_timeout(2500)
        await tap(pg, '#tgScr', touch); await tap(pg, '#tgUz', touch); await pg.wait_for_timeout(1500)
        # javoblar: E C B F (1-to'plam), 4-speakerga ataylab A (tuzoq)
        for i, k in enumerate([4, 2, 1, 0]):
            await tap(pg, f'.st-sp[data-i="{i}"] .st-c[data-k="{k}"]', touch)
        await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'/tmp/sp_{tag}_test.png')
        await pg.screenshot(path=f'/tmp/sp_{tag}_test_full.png', full_page=True)
        await tap(pg, '#stDone', touch); await pg.wait_for_selector('.ex'); await pg.wait_for_timeout(300)
        await tap(pg, '[data-play="0"]', touch); await pg.wait_for_timeout(9000)
        await pg.screenshot(path=f'/tmp/sp_{tag}_result.png')
        await pg.evaluate("document.querySelector('.ex[data-i=\"3\"]').scrollIntoView()")
        await tap(pg, '.ex[data-i="3"] .mk-t', touch); await pg.wait_for_timeout(400)
        await pg.screenshot(path=f'/tmp/sp_{tag}_result4.png')
        xp = await pg.evaluate("window.XP"); print(tag, 'XP', xp)
        # imtihon rejimi boshlanishi
        await tap(pg, '#rsLob', touch); await pg.wait_for_selector('.sp-mode')
        await tap(pg, '.sp-mode[data-mode="exam"]', touch); await tap(pg, '#spGo', touch)
        await pg.wait_for_selector('#stBan'); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=f'/tmp/sp_{tag}_exam.png')
        await pg.evaluate("history.length"); await tap(pg, '[data-back]', touch); await pg.wait_for_timeout(500)
        # darslik
        await tap(pg, '#spGuide', touch); await pg.wait_for_selector('.gd-step', timeout=40000); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'/tmp/sp_{tag}_g_how.png', full_page=True)
        for t in ['para', 'feel', 'signal', 'trap']:
            await tap(pg, f'.gd-tab[data-tab="{t}"]', touch); await pg.wait_for_timeout(400)
            if t == 'para': await tap(pg, '.pp-c [data-pp]', touch); await pg.wait_for_timeout(1200)
            if t == 'trap': await tap(pg, '.tp-ex .pb', touch); await pg.wait_for_timeout(800)
            await pg.screenshot(path=f'/tmp/sp_{tag}_g_{t}.png')
        await tap(pg, '.gd-tab[data-tab="quiz"]', touch); await pg.wait_for_selector('.qz-o')
        for _ in range(10):
            await tap(pg, '.qz-o', touch); await pg.wait_for_selector('#qzN'); await tap(pg, '#qzN', touch); await pg.wait_for_timeout(150)
        await pg.screenshot(path=f'/tmp/sp_{tag}_g_quiz.png')
        # tuzoq mashqlari
        await tap(pg, '[data-back]', touch); await pg.wait_for_selector('#spDrill'); await tap(pg, '#spDrill', touch)
        await pg.wait_for_selector('.qz-b'); await pg.wait_for_timeout(2500)
        await tap(pg, '.qz-b.n', touch); await pg.wait_for_selector('#drN'); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'/tmp/sp_{tag}_drill.png')
        for _ in range(23):
            await tap(pg, '#drN', touch); await pg.wait_for_selector('.qz-b:not([disabled])'); await tap(pg, '.qz-b.y', touch); await pg.wait_for_selector('#drN')
        await tap(pg, '#drN', touch); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'/tmp/sp_{tag}_drill_end.png', full_page=True)
        await b.close()

async def main():
    a = sys.argv[1:] or ['pc', 'ph']
    if 'pc' in a: await run(1440, 900, 'pc')
    if 'ph' in a: await run(390, 844, 'ph', touch=True)
    if 'dk' in a: await run(1280, 820, 'dk', dark=True)
    print('XATOLAR:', ERR or "yo'q")
asyncio.run(main())
