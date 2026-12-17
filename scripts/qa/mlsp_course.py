"""Part 3 kursi (mlsp.v2.js): kurs sahifasi → bo'lim → darslar (avtomatik javob) → takrorlash → konspekt.
Har mashq turining birinchi ko'rinishi suratga olinadi: /tmp/spc_<tag>_<tur>.png. Oxirida JS xatolari.
  cp scripts/qa/_t_mlsp.html fronted/ && (cd fronted && python3 -m http.server 8765 &) && python3 scripts/qa/mlsp_course.py [pc ph dk]
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = 'http://localhost:8765/_t_mlsp.html'
ERR = []

async def auto(pg, tag, seen, wrong_first=False, limit=80):
    for _ in range(limit):
        await pg.wait_for_timeout(120)
        if await pg.query_selector('.ls-end'): return True
        k = await pg.evaluate("(()=>{const w=document.querySelector('#lsW'); if(!w) return ''; const e=w.querySelector('[class^=ls-]:not(.ls-k):not(.ls-h)'); return (w.querySelector('.ls-k')||{}).textContent+'|'+(e?e.className.split(' ')[0]:'')})()")
        if k and k not in seen:
            seen.add(k); await pg.screenshot(path=f"/tmp/spc_{tag}_{len(seen):02d}.png")
        if await pg.query_selector('#lsGo'):
            await pg.click('#lsGo'); continue
        if await pg.query_selector('#lsSk'):
            await pg.click('#lsSk'); continue
        if await pg.query_selector('.ls-mg'):
            js = await pg.evaluate("[...document.querySelectorAll('.ls-mg [data-s=L]:not(.done)')].map(b=>b.dataset.j)")
            for j in js:
                await pg.click(f'.ls-mg [data-s=L][data-j="{j}"]'); await pg.click(f'.ls-mg [data-s=R][data-j="{j}"]')
            await pg.wait_for_selector('#lsGo'); await pg.screenshot(path=f"/tmp/spc_{tag}_match_done.png"); continue
        if await pg.query_selector('.ls-ms'):
            for r in range(3):
                await pg.click(f'.ls-ms .r[data-j="{r}"] .ch button[data-k="{r}"]')
            await pg.click('#lsChk'); await pg.wait_for_timeout(300); await pg.screenshot(path=f"/tmp/spc_{tag}_mini_done.png", full_page=True); continue
        for sel in ['.ls-ops button:not([disabled])', '.ls-aop .pk:not([disabled])', '.ls-yn button:not([disabled])']:
            b = await pg.query_selector_all(sel)
            if b:
                await b[-1 if wrong_first else 0].click(); await pg.wait_for_selector('#lsGo')
                if len(seen) < 40: await pg.screenshot(path=f"/tmp/spc_{tag}_fb_{len(seen):02d}.png")
                break
    return False

async def run(w, h, tag, dark=False, touch=False):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch, device_scale_factor=2 if touch else 1)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: ERR.append(f'{tag}: {e}'))
        pg.on('console', lambda m: ERR.append(f'{tag}: {m.text}') if m.type == 'error' and 'favicon' not in m.text and '404' not in m.text else None)
        await pg.goto(URL + ('#dark' if dark else '')); await pg.evaluate("localStorage.clear()")
        await pg.evaluate("WDMLSp.open()"); await pg.wait_for_selector('#spGuide'); await pg.click('#spGuide')
        await pg.wait_for_selector('.cp-u'); await pg.wait_for_timeout(300)
        await pg.screenshot(path=f'/tmp/spc_{tag}_home.png', full_page=True)
        seen = set()
        await pg.click('#cNext'); await pg.wait_for_selector('.ls-w'); ok = await auto(pg, tag, seen, wrong_first=True)
        await pg.screenshot(path=f'/tmp/spc_{tag}_end1.png'); print(tag, 'asos', ok)
        for uid, n in [('para', 1), ('feel', 1), ('signal', 1), ('gram', 1), ('trap', 1), ('edu', 5)]:
            for i in range(n):
                await pg.evaluate("WDMLSp.close()"); await pg.evaluate("WDMLSp.open()"); await pg.wait_for_selector('#spGuide'); await pg.click('#spGuide')
                await pg.wait_for_selector(f'.cp-u[data-u="{uid}"]'); await pg.click(f'.cp-u[data-u="{uid}"]'); await pg.wait_for_selector('.cu-l')
                if i == 0: await pg.screenshot(path=f'/tmp/spc_{tag}_unit_{uid}.png', full_page=True)
                await pg.click(f'.cu-l[data-i="{i}"]'); await pg.wait_for_selector('.ls-w')
                ok = await auto(pg, tag, seen, wrong_first=(i % 2 == 1)); print(tag, uid, i, ok)
        await pg.screenshot(path=f'/tmp/spc_{tag}_end.png')
        # takrorlash: muddatlarni o'tkazib yuboramiz
        await pg.evaluate("(()=>{const d=JSON.parse(localStorage.getItem('wd_mlsp_v1')); for(const k in d.c.rv) d.c.rv[k][1]=0; localStorage.setItem('wd_mlsp_v1',JSON.stringify(d));})()")
        await pg.evaluate("WDMLSp.close()"); await pg.evaluate("WDMLSp.open()"); await pg.wait_for_selector('#spGuide'); await pg.click('#spGuide'); await pg.wait_for_selector('#cRev')
        await pg.screenshot(path=f'/tmp/spc_{tag}_home2.png', full_page=True)
        await pg.click('#cRev'); await pg.wait_for_selector('.ls-w'); ok = await auto(pg, tag + 'r', set()); print(tag, 'review', ok)
        await pg.screenshot(path=f'/tmp/spc_{tag}_rev_end.png')
        await pg.click('#eCo'); await pg.wait_for_selector('#cKon'); await pg.click('#cKon'); await pg.wait_for_selector('.kn-u')
        await pg.screenshot(path=f'/tmp/spc_{tag}_kon.png')
        await pg.fill('#knQ', 'regret'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/tmp/spc_{tag}_kon_q.png')
        xp = await pg.evaluate("window.XP"); print(tag, 'XP', xp)
        await b.close()

async def main():
    a = sys.argv[1:] or ['pc']
    if 'pc' in a: await run(1440, 900, 'pc')
    if 'ph' in a: await run(390, 844, 'ph', touch=True)
    if 'dk' in a: await run(1280, 820, 'dk', dark=True)
    print('XATOLAR:', ERR or "yo'q")
asyncio.run(main())
