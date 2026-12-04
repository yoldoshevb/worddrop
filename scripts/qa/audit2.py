# Holatlar bo'yicha audit: mashq jarayoni, tahlil, natija, natijalar sahifasi (ma'lumot bilan).
import asyncio, json
from playwright.async_api import async_playwright
exec(open('/tmp/audit.py').read().split('async def main')[0])
async def measure(pg, label, tot, shot=None):
    r=await pg.evaluate(JS)
    for m in ('tap','small','contrast'): tot[m]+=len(r[m])
    tot['over']+=1 if r['over'] else 0
    if any(r[m] for m in ('tap','small','contrast','over')): print(label, json.dumps({m:r[m][:6] for m in ('tap','small','contrast','over') if r[m]},ensure_ascii=False))
    if shot: await pg.screenshot(path=shot)
async def main():
    tot={'tap':0,'small':0,'contrast':0,'over':0}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,tag) in [(360,740,'s'),(390,844,'m'),(1440,900,'d')]:
            pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if tag!='d' else 1); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:150])); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
            await pg.goto(B+'/practice/?sec=m&n=12&auto=1'); await pg.wait_for_timeout(1800)
            await measure(pg,f'{w} math-run',tot,f'/tmp/a_{tag}_mrun.png')
            for k in range(12):
                if await pg.query_selector('.gi-in'):
                    await pg.fill('.gi-in','7')
                else:
                    await pg.click('.bb-o >> nth=0')
                await pg.click('text=Tekshirish'); await pg.wait_for_timeout(250)
                if k==0: await measure(pg,f'{w} math-fb',tot,f'/tmp/a_{tag}_mfb.png')
                await pg.click('.bb-fb .btn-primary'); await pg.wait_for_timeout(120)
            await measure(pg,f'{w} check',tot,f'/tmp/a_{tag}_check.png')
            await pg.click('text=Topshirish'); await pg.wait_for_timeout(700)
            await measure(pg,f'{w} result',tot,f'/tmp/a_{tag}_res.png')
            await pg.click('.pr-chip >> nth=0'); await pg.wait_for_timeout(500)
            await measure(pg,f'{w} review',tot,f'/tmp/a_{tag}_rev.png')
            await pg.goto(B+'/practice/?sec=rw&skill=central&n=12&auto=1'); await pg.wait_for_timeout(1800)
            await measure(pg,f'{w} rw-run',tot,f'/tmp/a_{tag}_rwrun.png')
            for k in range(12):
                await pg.click('.bb-o >> nth=1'); await pg.click('text=Tekshirish'); await pg.wait_for_timeout(200)
                if k==0: await measure(pg,f'{w} rw-fb',tot,f'/tmp/a_{tag}_rwfb.png')
                await pg.click('.bb-fb .btn-primary'); await pg.wait_for_timeout(100)
            await pg.click('text=Topshirish'); await pg.wait_for_timeout(700)
            for path,n in [('/app/','app'),('/progress/','prog')]:
                await pg.goto(B+path); await pg.wait_for_timeout(1500)
                await measure(pg,f'{w} {n}+data',tot)
                await pg.screenshot(path=f'/tmp/a_{tag}_{n}.png', full_page=True)
            print(w,'errors',errs[:4]); await pg.close()
        await b.close()
    print('JAMI', tot)
asyncio.run(main())
