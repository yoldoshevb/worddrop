import asyncio
from playwright.async_api import async_playwright
async def answer(pg, good=True):
    q = await pg.evaluate("(()=>{const q=WDSAT._t.q();return {type:q.type,ans:q.type==='num'?String(q.ans):q.ans,opts:q.opts}})()")
    if q['type']=='num':
        await pg.fill('.satx #satNum', q['ans'] if good else '9999'); await pg.click('.satx #satChk')
    else:
        k = q['opts'].index(q['ans']) if good else (q['opts'].index(q['ans'])+1)%4
        await pg.click(f'.satx [data-o="{k}"]')
    await pg.wait_for_timeout(200)
async def pops(pg):
    await pg.wait_for_timeout(400)
    while True:
        b = await pg.query_selector('.sat-pop .sat-btn')
        if not b: break
        await b.click(); await pg.wait_for_timeout(250)
async def run(w,h,tag):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':w,'height':h})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:8765/_t_sat.html'); await pg.evaluate("localStorage.clear()")
        await pg.evaluate("WDSAT.open({sec:'math'})"); await pg.wait_for_timeout(1800)
        await pg.click('.satx #satFromZero'); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f'/tmp/v5_{tag}_lesson1.png')
        await pg.evaluate("document.querySelector('#satSc').scrollTop=900"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'/tmp/v5_{tag}_lesson1b.png')
        await pg.click('.satx #satGo'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f'/tmp/v5_{tag}_q.png')
        # scratch pad
        await pg.click('.satx [data-pad]'); await pg.wait_for_timeout(500)
        box = await (await pg.query_selector('.sat-pd-cv')).bounding_box()
        await pg.mouse.move(box['x']+80, box['y']+60); await pg.mouse.down()
        for i in range(30): await pg.mouse.move(box['x']+80+i*6, box['y']+60+ (i%6)*5)
        await pg.mouse.up(); await pg.wait_for_timeout(600)
        import math
        X,Y=box['x'],box['y']
        tri=[(100,330),(100,180),(300,330),(100,330)]
        await pg.mouse.move(X+tri[0][0],Y+tri[0][1]); await pg.mouse.down()
        for a,b2 in zip(tri,tri[1:]):
            for t in range(1,16): await pg.mouse.move(X+a[0]+(b2[0]-a[0])*t/15+ (t%3), Y+a[1]+(b2[1]-a[1])*t/15)
        await pg.wait_for_timeout(700); await pg.mouse.up(); await pg.wait_for_timeout(100)
        print(tag,'toast1', await pg.inner_text('.sat-pd-toast'))
        await pg.click('.sat-pd [data-shp]'); await pg.wait_for_timeout(100)
        await pg.mouse.move(X+min(400,box['width']/2)+80,Y+520); await pg.mouse.down()
        for i in range(41): await pg.mouse.move(X+min(400,box['width']/2)+80*math.cos(i*math.pi/20)+(i%2)*3, Y+520+80*math.sin(i*math.pi/20))
        await pg.mouse.up(); await pg.wait_for_timeout(200)
        print(tag,'toast2', await pg.inner_text('.sat-pd-toast'), await pg.evaluate("WDSAT._t.q()._pad.map(s=>s.t||'free').join(',')"))
        await pg.screenshot(path=f'/tmp/v5_{tag}_pad.png')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        await answer(pg, False); await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('#satSc').scrollTop=99999"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=f'/tmp/v5_{tag}_fb.png')
        await pg.click('.satx #satNext'); await pg.wait_for_timeout(200)
        for i in range(9):
            await answer(pg, True); await pg.click('.satx #satNext'); await pg.wait_for_timeout(150)
        await pops(pg); await pg.screenshot(path=f'/tmp/v5_{tag}_res.png')
        print(tag,'state', await pg.evaluate("JSON.stringify(WDSAT._t.state().m)"))
        # other lessons: sys question feedback & stats
        for lid in ['sys','stats','trig']:
            await pg.click('.satx #satHome'); await pg.wait_for_timeout(300)
            await pg.click('.satx [data-tab=mtopics]'); await pg.wait_for_timeout(300)
            await pg.click(f'.satx [data-l={lid}]'); await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'/tmp/v5_{tag}_L_{lid}.png')
            await pg.click('.satx #satGo'); await pg.wait_for_timeout(400)
            await answer(pg, False); await pg.wait_for_timeout(300)
            await pg.evaluate("document.querySelector('#satSc').scrollTop=99999"); await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'/tmp/v5_{tag}_fb_{lid}.png')
            for i in range(9):
                await pg.click('.satx #satNext'); await pg.wait_for_timeout(120); await answer(pg, True)
            await pg.click('.satx #satNext'); await pops(pg)
        await pg.click('.satx #satHome'); await pg.wait_for_timeout(300)
        await pg.click('.satx [data-tab=calc]'); await pg.wait_for_timeout(2500); await pops(pg)
        await pg.screenshot(path=f'/tmp/v5_{tag}_calc.png')
        await pg.click('.satx [data-tab=mpath]'); await pg.wait_for_timeout(600)
        await pg.screenshot(path=f'/tmp/v5_{tag}_path.png')
        print(tag,'errors',errs[:6]); await b.close()
asyncio.run(run(1280,860,'d')); asyncio.run(run(400,820,'m'))
