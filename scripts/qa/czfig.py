# Chizma: AI «fig» javobi (soxta sat-api), «Shakllar» menyusi, tablar, «Chizmadan masala» tavsifi. Telefon va kompyuter.
import asyncio, json
from playwright.async_api import async_playwright
import re, pathlib
AJS=re.search(r'JS=r"""(.*?)"""', pathlib.Path(__file__).with_name('audit.py').read_text(), re.S).group(1)
async def aud(pg, tag):   # audit.py o'lchovlari shu holatda
    r=await pg.evaluate(AJS); bad={k:v for k,v in r.items() if v}
    print('  audit', tag, bad if bad else 'OK')
DRAW={'q':"Konusning asos radiusi 5, balandligi 12. Yasovchisi $l$ ni toping.",'sol':"1. Yasovchi, balandlik va radius to'g'ri burchakli uchburchak hosil qiladi.\n2. $l=\\sqrt{5^2+12^2}=\\sqrt{169}=13$.\nJavob: $13$.",'opts':['$13$','$17$','$\\sqrt{119}$','$12$'],'correct':0,'unsure':False,'left':55,
 'fig':{'fig':'cone','r':5,'h':12,'labels':{'r':'5','h':'12','l':'l'},'fill':'purple'}}
MAKE={'q':"Kubning qirrasi 10 ga teng. Hajmini toping.",'sol':"1. $V=a^3$.\n2. $10^3=1000$.",'opts':['1000','100','600','300'],'correct':0,'unsure':False,'left':54}
seen=[]
async def fn(route):
    b=json.loads(route.request.post_data or '{}'); seen.append(b)
    await asyncio.sleep(0.5)
    await route.fulfill(status=200, content_type='application/json', body=json.dumps(DRAW if b.get('mode')=='draw' else MAKE))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,t) in [(1440,900,'d'),(390,844,'m')]:
            pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
            await pg.route('**/functions/v1/sat-api', fn)
            await pg.goto('http://localhost:8790/draw/'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'/tmp/czf_{t}_0.png'); await aud(pg,'boshi')
            await pg.click('.cz-ideas .mn-chip >> nth=2'); await pg.click('.cz-go'); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'/tmp/czf_{t}_draw.png', full_page=True); await aud(pg,'masala')
            await pg.click('.cz-figs-b'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/tmp/czf_{t}_menu.png'); await aud(pg,'menu')
            await pg.click('.cz-fig >> text=Kub'); await pg.wait_for_timeout(300)
            pb=await pg.query_selector('.cz-paper'); bb=await pb.bounding_box()
            # «10» yozuvini kubning old pastki qirrasi tagiga
            await pg.click('.cz-paper canvas', position={'x':bb['width']*0.45,'y':bb['height']*0.86}); await pg.wait_for_timeout(200); await pg.keyboard.type('10'); await pg.keyboard.press('Enter')
            await pg.screenshot(path=f'/tmp/czf_{t}_cube.png')
            await pg.click('.cz-tabs [role=tab] >> nth=0'); await pg.click('.cz-mode [role=radio] >> nth=1'); await pg.click('.cz-go'); await pg.wait_for_timeout(1300)
            el=await pg.query_selector('.cz-side'); await el.screenshot(path=f'/tmp/czf_{t}_q.png')
            print(t,'figure->', seen[-1].get('figure',''))
            await pg.click('.cz-tabs [role=tab] >> nth=2'); await pg.wait_for_timeout(200); await el.screenshot(path=f'/tmp/czf_{t}_share.png'); await aud(pg,'ulashish')
            print(t,'errs',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
