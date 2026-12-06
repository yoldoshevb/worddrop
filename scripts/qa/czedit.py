# Chizma: tanlash, surish, kattalashtirish (shakl qayta quriladi), orqaga/qaytarish, yozuvni tahrirlash, Delete. Telefon va kompyuter.
import asyncio, json
from playwright.async_api import async_playwright
DRAW={'q':"Konusning yasovchisini toping.",'sol':"1. $l=13$.",'opts':['$13$','$17$','$12$','$15$'],'correct':0,'unsure':False,'left':50,
 'fig':{'fig':'cone','r':5,'h':12,'labels':{'r':'5','h':'12','l':'x'},'fill':'purple'}}
async def fn(route): await route.fulfill(status=200, content_type='application/json', body=json.dumps(DRAW))
ST="JSON.parse(localStorage.getItem('satscholar-chizma-draft')).items"
async def bb(pg, i=-1):
    return await pg.evaluate(f"""(()=>{{const it={ST}.at({i}); let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; const go=(q)=>{{(q.parts||[]).forEach(go); (q.p||[]).forEach(p=>{{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}}); if(q.c){{x0=Math.min(x0,q.c[0]-(q.rx||0));x1=Math.max(x1,q.c[0]+(q.rx||0));y0=Math.min(y0,q.c[1]-(q.ry||0));y1=Math.max(y1,q.c[1]+(q.ry||0));}} if(q.t==='text'){{x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y);}}}}; go(it); return [Math.round(x0),Math.round(y0),Math.round(x1),Math.round(y1), it.k?+it.k.toFixed(2):null, {ST}.length];}})()""")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,t) in [(1440,900,'d'),(390,844,'m')]:
            ctx=await b.new_context(viewport={'width':w,'height':h}, has_touch=(t=='m'), is_mobile=(t=='m'))
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200])); pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
            await pg.route('**/functions/v1/sat-api', fn)
            await pg.goto('http://localhost:8790/draw/'); await pg.evaluate("localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(1200)
            pap=await (await pg.query_selector('.cz-paper')).bounding_box(); ox,oy=pap['x'],pap['y']
            # 1) Parabola qo'yish → tanlangan
            await pg.click('.cz-figs-b'); await pg.click('.cz-fig >> text=Parabola'); await pg.wait_for_timeout(400)
            b0=await bb(pg); print(t,'qo\'yildi', b0, 'tool sel:', await pg.is_visible('.cz-selbar'))
            await pg.screenshot(path=f'/tmp/cze_{t}_1.png')
            # 2) surish
            cx,cy=ox+(b0[0]+b0[2])/2, oy+(b0[1]+b0[3])/2
            await pg.mouse.move(cx+5,cy+5); await pg.mouse.down(); await pg.mouse.move(cx+35,cy+25,steps=6); await pg.mouse.up(); await pg.wait_for_timeout(200)
            b1=await bb(pg); print(t,'surildi', b1, 'dx', b1[0]-b0[0], 'dy', b1[1]-b0[1])
            # 3) burchakdan kichraytirish (pastki o'ng tutqich, ramka 10px bo'shliq)
            hb=await (await pg.query_selector('.cz-h.h2')).bounding_box(); hx,hy=hb['x']+22, hb['y']+22
            await pg.mouse.move(hx,hy); await pg.mouse.down(); await pg.mouse.move(hx-(b1[2]-b1[0])*0.3, hy-(b1[3]-b1[1])*0.3, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(400)
            b2=await bb(pg); print(t,'kichraydi', b2, 'k', b0[4],'->',b2[4])
            await pg.screenshot(path=f'/tmp/cze_{t}_2.png')
            # 4) orqaga va qaytarish
            await pg.click('[aria-label="Orqaga qaytarish"]:visible'); await pg.wait_for_timeout(250); b3=await bb(pg); await pg.click('[aria-label="Qaytarish"]:visible'); await pg.wait_for_timeout(250); b4=await bb(pg)
            print(t,'undo', b3[:4]==b1[:4], 'redo', b4[:4]==b2[:4])
            # 5) AI konus: «x» yozuvini ikki bosishda o'zgartirish
            await pg.click('.cz-tabs [role=tab] >> nth=0'); await pg.fill('.cz-ai textarea','Konus r=5 h=12'); await pg.click('.cz-go'); await pg.wait_for_timeout(900)
            pos=await pg.evaluate(f"(()=>{{const it={ST}.at(-1); const q=it.parts.find(p=>p.t==='text'&&p.s==='x'); return [q.x,q.y];}})()")
            await pg.click('.cz-tools .cz-t >> nth=0'); await pg.wait_for_timeout(500)
            pap=await (await pg.query_selector('.cz-paper')).bounding_box(); ox,oy=pap['x'],pap['y']
            await pg.mouse.click(ox+pos[0],oy+pos[1]); await pg.wait_for_timeout(250); await pg.mouse.click(ox+pos[0],oy+pos[1]); await pg.wait_for_timeout(300)
            vis=await pg.is_visible('.cz-txt input'); await pg.fill('.cz-txt input','13'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
            r=await pg.evaluate(f"(()=>{{const it={ST}.at(-1); return [it.parts.some(p=>p.t==='text'&&p.s==='13'), (it.desc||'').includes('«x» dan «13»')];}})()")
            print(t,'yozuv tahriri: input', vis, '→', r)
            await pg.screenshot(path=f'/tmp/cze_{t}_3.png')
            # 6) Delete
            if t=='d':
                await pg.mouse.click(ox+pos[0],oy+pos[1]); await pg.wait_for_timeout(150)   # tanlangan shakl → yozuv tahriri ochiladi
                ed=await pg.is_visible('.cz-txt input'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
                print('  Esc tahrirni yopdi:', ed and not await pg.is_visible('.cz-txt input'), '| yozuv o\'zgarmadi:', await pg.evaluate(f"{ST}.at(-1).parts.some(p=>p.t==='text'&&p.s==='13')"))
                await pg.keyboard.press('Escape'); await pg.mouse.click(ox+pos[0], oy+pos[1]); await pg.wait_for_timeout(150)
                print('  oldin: selbar', await pg.is_visible('.cz-selbar'), 'fokus', await pg.evaluate("document.activeElement.tagName+'.'+document.activeElement.className"))
                await pg.keyboard.press('Delete'); await pg.wait_for_timeout(300)
                print(t,'Delete → elementlar', (await bb(pg))[5] if await pg.evaluate(f"{ST}.length") else 0)
            print(t,'errs',errs); await ctx.close()
        await b.close()
asyncio.run(main())
