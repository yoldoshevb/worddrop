import asyncio, json
from playwright.async_api import async_playwright
DRAW={'q':"Asoslari 4 va 10, balandligi 6 bo'lgan teng yonli trapetsiyaning yon tomonini toping.",'sol':"1. Katta asosdan kichigini ayiramiz: $10-4=6$, har tomonda $3$.\n2. Yon tomon gipotenuza: $\\sqrt{3^2+6^2}=\\sqrt{45}=3\\sqrt{5}$.\nJavob: $3\\sqrt{5}$.",'opts':['$3\\sqrt{5}$','$6$','$\\sqrt{52}$','$9$'],'correct':0,'unsure':False,'left':57,
 'shapes':[{'t':'line','p':[[1,4],[21,4]]},{'t':'line','p':[[1,10],[21,10]]},{'t':'line','p':[[6,1],[16,13]]},{'t':'angle','p':[[12,4],[8.5,4],[10,5.8]]},{'t':'label','x':10.6,'y':3.2,'s':'65°'},{'t':'angle','p':[[17,10],[13.5,10],[15,11.8]]},{'t':'label','x':15.6,'y':11.2,'s':'x'},{'t':'label','x':0.5,'y':4,'s':'l'},{'t':'label','x':0.5,'y':10,'s':'m'}]}
MAKE={'q':"$ABC$ to'g'ri burchakli uchburchakda $CA=6$, $BC=8$. Uchburchak yuzasini toping.",'sol':"1. Yuz $S=\\frac{1}{2}\\cdot 6\\cdot 8$.\n2. $S=24$.",'opts':['24','48','14','30'],'correct':0,'unsure':True,'left':56}
seen=[]
async def fn(route):
    b=json.loads(route.request.post_data or '{}'); seen.append(b)
    await asyncio.sleep(0.6)
    await route.fulfill(status=200, content_type='application/json', body=json.dumps(DRAW if b.get('mode')=='draw' else MAKE))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,t) in [(1440,900,'d'),(390,844,'m')]:
            pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
            await pg.route('**/functions/v1/sat-api', fn)
            await pg.goto('http://localhost:8790/draw/'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(1500)
            await pg.click('.cz-ai [role=tab]:nth-child(2)'); await pg.click('.cz-ideas .mn-chip >> nth=1')
            await pg.click('.cz-go'); await pg.wait_for_timeout(250); await pg.screenshot(path=f'/tmp/czai_{t}_busy.png')
            await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'/tmp/czai_{t}_draw.png', full_page=True)
            await pg.click('.cz-ai [role=tab]:nth-child(1)'); await pg.click('.cz-go'); await pg.wait_for_timeout(1800)
            el=await pg.query_selector('.cz-side'); await el.screenshot(path=f'/tmp/czai_{t}_make.png')
            print(t, 'req', [ {k:v for k,v in s.items() if k!='figure'} for s in seen[-2:]])
            print(t, 'figure', seen[-1].get('figure',''))
            print(t, 'q', await pg.input_value('.cz-q textarea'), '| warn', await pg.query_selector('.cz-warn') is not None, '| errs', errs)
            await pg.close()
        await b.close()
asyncio.run(main())
