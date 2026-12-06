import asyncio, json, math, random
from playwright.async_api import async_playwright
random.seed(5)
STORE={}
async def rpc(route):
    req=route.request; url=req.url; body=json.loads(req.post_data or '{}')
    if 'sat_share_create' in url:
        STORE['d']={'id':'Ab3dE5fG','kind':body['p_kind'],'data':body['p_data'],'created_at':'2026-12-04','views':3,'n':4,'ok':3,'counts':[3,1,0,0],'author':'Bexruz'}; STORE['c']=body.get('p_correct')
        await route.fulfill(status=200, content_type='application/json', body='"Ab3dE5fG"')
    elif 'sat_share_get' in url: await route.fulfill(status=200, content_type='application/json', body=json.dumps(STORE['d']))
    elif 'sat_share_answer' in url:
        ch=body['p_choice']; c=STORE['c']; cnt=[3,1,0,0]; cnt[ch]+=1
        await route.fulfill(status=200, content_type='application/json', body=json.dumps({'ok':ch==c,'correct':c,'n':5,'okn':3+(1 if ch==c else 0),'counts':cnt,'sol':'1. Pifagor: $AB^2=6^2+8^2=100$.\n2. $AB=10$.'}))
    else: await route.continue_()
async def stroke(pg, pts, hold=0):
    await pg.mouse.move(*pts[0]); await pg.mouse.down()
    for p in pts[1:]: await pg.mouse.move(p[0]+random.uniform(-2.5,2.5), p[1]+random.uniform(-2.5,2.5))
    if hold: await pg.wait_for_timeout(hold)
    await pg.mouse.up(); await pg.wait_for_timeout(200)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,tag) in [(390,844,'m'),(1440,900,'d')]:
            ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if tag=='m' else 1,accept_downloads=True)
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
            await pg.route('**/rest/v1/rpc/**', rpc)
            await pg.goto('http://localhost:8790/draw/'); await pg.wait_for_timeout(1800)
            await pg.screenshot(path=f'/tmp/cz_{tag}_empty.png')
            await pg.click('.cz-empty .mn-chip >> nth=0'); await pg.wait_for_timeout(300)
            box=await (await pg.query_selector('.cz-paper')).bounding_box(); ox,oy=box['x'],box['y']
            # aylana chizib ushlab turish, keyin bo'yash
            cx,cy,r=ox+box['width']-90, oy+110, 50
            await stroke(pg,[(cx+r*math.cos(t/40*6.3), cy+r*math.sin(t/40*6.3)) for t in range(43)], hold=600)
            await pg.click('.cz-tools [aria-label="Bo\'yash"]')
            if await pg.is_visible('.cz-cur'): await pg.click('.cz-cur')
            await pg.click('.cz-sw >> nth=2'); await pg.mouse.click(cx, cy); await pg.wait_for_timeout(200)
            # matn
            await pg.click('.cz-tools [aria-label="Matn"]'); await pg.mouse.click(cx, cy); await pg.wait_for_timeout(150); await pg.keyboard.type('O'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
            # tayyor shakl (silindr) — ulashish kartasi va /s da ham chiqishi kerak
            await pg.click('.cz-figs-b'); await pg.click('.cz-fig >> text=Silindr'); await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'/tmp/cz_{tag}_drawn.png', full_page=True)
            await pg.click('.cz-tabs [role=tab] >> nth=2')
            async with pg.expect_download() as dl:
                await pg.click('.cz-share button:has-text("PNG")')
            d=await dl.value; await d.save_as(f'/tmp/cz_{tag}_card.png')
            await pg.click('.cz-share button:has-text("Jonli havola")'); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'/tmp/cz_{tag}_link.png', full_page=True)
            await pg.goto('http://localhost:8790/s/?c=Ab3dE5fG'); await pg.wait_for_timeout(1800)
            await pg.screenshot(path=f'/tmp/sv_{tag}_0.png', full_page=True)
            await pg.click('.sv-opt >> nth=1'); await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'/tmp/sv_{tag}_1.png', full_page=True)
            print(tag, errs[:5]); await ctx.close()
        await b.close()
asyncio.run(main())
