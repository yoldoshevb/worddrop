# Speaking QA (v3): python3 scripts/qa/mlsk.py [ph|sm|dk|pc|tb|ls] (ls: sahifa aylanadi, FIT xabari kutilgan) — har ekranda sahifa toshmasligini tekshiradi
import asyncio, sys, subprocess, os, shutil, time, json
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'..','..'); FR=os.path.join(ROOT,'fronted')
shutil.copy(os.path.join(os.path.dirname(__file__),'_t_mlsk.html'),os.path.join(FR,'_t_mlsk.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8767'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
D=json.load(open(os.path.join(FR,'ml-sk','p11.v1.json'))); P=json.load(open(os.path.join(FR,'ml-sk','p12.v1.json')))
OUT='/tmp/sk'; os.makedirs(OUT,exist_ok=True)
FIT="""(()=>{const p=document.querySelector('.skz .k-pg'); if(!p) return 'nopg'; const r=p.getBoundingClientRect(); const o=p.scrollHeight-p.clientHeight;
 const bad=[...p.children].filter(c=>c.getBoundingClientRect().bottom>innerHeight+1).map(c=>c.className||c.tagName);
 return (o>1||r.bottom>innerHeight+1||bad.length)?('OVER '+o+' '+bad.join(',')):'ok'})()"""
async def main(mode):
  errs=[]; over=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required'])
    vp={'ph':(390,844,2),'sm':(360,640,2),'dk':(390,844,2),'pc':(1280,800,1),'ls':(844,390,1),'tb':(820,1180,1)}[mode]
    ctx=await b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=vp[2]); await ctx.grant_permissions(['microphone'],origin='http://localhost:8767')
    pg=await ctx.new_page()
    pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e)))
    await pg.goto('http://localhost:8767/_t_mlsk.html'+('#dark' if mode=='dk' else '')); await pg.evaluate("localStorage.clear()")
    await pg.evaluate("WDMLSk.open()"); await pg.wait_for_selector('#hPn .k-btn')
    async def sh(n,full=False):
      await pg.wait_for_timeout(250); f=await pg.evaluate(FIT)
      if f!='ok': over.append((n,f)); print('FIT',n,f)
      await pg.screenshot(path=f'{OUT}/{mode}_{n}.png')
    await sh('home')
    # ---- imtihon oldi reja
    await pg.click('#hPl'); await pg.wait_for_selector('.tml'); await sh('plan')
    await pg.click('#plGo'); await pg.wait_for_selector('.tpl'); await sh('tpl0')
    for i in range(5):
      await sh(f'tpl{i}'); await pg.click('[data-n="1"]')
    await pg.wait_for_selector('.tml'); await sh('plan1')
    await pg.click('[data-k="sh"]'); await pg.wait_for_selector('.shx'); await sh('sh0')
    await pg.click('#sM'); await pg.wait_for_selector('#sY:not([disabled])',timeout=30000); await sh('sh1'); await pg.click('#sY')
    for i in range(9):
      if await pg.query_selector('.dend'): break
      await pg.click('#sN')
    await sh('sh_end'); await pg.click('#sN'); await pg.wait_for_selector('.tml')
    await pg.click('[data-k="tips"]'); await pg.wait_for_selector('.tpb'); await sh('tips0')
    for i in range(7): await pg.click('[data-n="1"]')
    await pg.wait_for_selector('.tml'); await pg.click('[data-k="p3"]'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo'); await pg.wait_for_selector('.air',timeout=60000)
    await pg.click('#rB'); await pg.wait_for_selector('.tml'); await sh('plan2'); await pg.click('[data-back]'); await pg.wait_for_selector('#hPl')
    for x in ['1.2','2','3']: await pg.click(f'.k-tl [data-p="{x}"]'); await sh('home_'+x)
    await pg.click('.k-tl [data-p="1.1"]'); await pg.click('#hGo'); await pg.wait_for_selector('#qC .qtx'); await sh('q11')
    await pg.click('#qT'); await pg.click('[data-pm]'); await pg.wait_for_timeout(1800); await sh('q11_model')
    await pg.click('.k-sw [data-d="1"]'); await sh('q11_next')
    await pg.click('[data-tab="u"]')
    n=len(D['method'])+3
    for i in range(n):
      await pg.wait_for_selector('.pgr'); 
      if await pg.query_selector('.pgr .k-opt'): await pg.click('.pgr .k-opt >> nth=0')
      await sh(f'u11_{i}')
      if i<n-1: await pg.click('[data-n="1"]')
    await pg.click('[data-tab="d"]'); await sh('d11')
    for k in ['build','ext','tense']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.k-dc .k-bx')
      for i in range(12):
        if await pg.query_selector('.dend'): break
        if k=='build':
          for j in range(4): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.k-opt >> nth=0')
        if i==0: await sh('dr_'+k)
        await pg.click('#dN')
      await sh('dend_'+k); await pg.click('#dH')
    await pg.click('[data-tab="q"]'); await pg.click('#qM'); await pg.wait_for_selector('#xStop',timeout=20000); await sh('rec11')
    await pg.wait_for_selector('.air',timeout=30000); await sh('res11_ai'); await pg.click('#rT [data-t="0"]'); await pg.wait_for_selector('.rp .iss'); await sh('res11'); await pg.click('#rT [data-t="ai"]'); await pg.click('.air'); await sh('res11_ai_sheet'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('#rB'); await pg.wait_for_selector('#qC'); await pg.click('[data-back]'); await pg.wait_for_selector('.k-tl')
    # 1.2
    await pg.click('.k-tl [data-p="1.2"]'); await pg.click('#hGo'); await pg.wait_for_selector('.qr'); await pg.wait_for_timeout(600); await sh('p12')
    await pg.click('.qr >> nth=0'); await pg.wait_for_selector('.sht'); await sh('p12_sheet'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('#pV'); await sh('p12_voc'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('.pic[data-pic="0"]'); await sh('viewer'); await pg.click('.skv')
    await pg.click('[data-tab="u"]')
    n=len(P['method'])+2
    for i in range(n):
      await pg.wait_for_selector('.pgr')
      if await pg.query_selector('.pgr .k-opt'): await pg.click('.pgr .k-opt >> nth=0')
      await sh(f'u12_{i}')
      if i<n-1: await pg.click('[data-n="1"]')
    await pg.click('[data-tab="d"]'); await sh('d12')
    for k in ['conn','tense12','spec','build12']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.k-dc .k-bx')
      for i in range(12):
        if await pg.query_selector('.dend'): break
        if k=='build12':
          for j in range(5): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.k-opt >> nth=0')
        if i==0: await sh('dr_'+k)
        await pg.click('#dN')
      await pg.click('#dH')
    await pg.click('[data-tab="p"]'); await pg.click('#pM'); await pg.wait_for_selector('#xGo',timeout=15000); await sh('ex12_0'); await pg.click('#xGo')
    await pg.wait_for_selector('.k-ring.rec',timeout=20000); await pg.wait_for_timeout(800); await sh('ex12_rec')
    await pg.wait_for_selector('.air',timeout=90000); await sh('ex12_ai'); await pg.click('#rT [data-t="0"]'); await sh('ex12_res0')
    await pg.click('#rB'); await pg.wait_for_selector('.qr'); await pg.click('[data-back]'); await pg.wait_for_selector('#hEx')
    # ---- Part 3
    T3=json.load(open(os.path.join(FR,'ml-sk','p3.v1.json')))
    await pg.click('.k-tl [data-p="3"]'); await sh('home_3b'); await pg.click('#hGo'); await pg.wait_for_selector('.lt-i'); await pg.click('.lt-i >> nth=0'); await pg.click('.lt-i >> nth=3'); await sh('p3')
    await pg.click('#tN'); await pg.wait_for_selector('.sht'); await sh('p3_model'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('[data-tab="u"]')
    n=len(T3['method'])+2
    for i in range(n):
      await pg.wait_for_selector('.pgr')
      if await pg.query_selector('.pgr .k-opt'): await pg.click('.pgr .k-opt >> nth=0')
      await sh(f'u3_{i}')
      if i<n-1: await pg.click('[data-n="1"]')
    await pg.click('[data-tab="d"]'); await sh('d3')
    for k in ['side','extend','link','build3']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.k-dc .k-bx')
      for i in range(12):
        if await pg.query_selector('.dend'): break
        if k=='build3':
          for j in range(6): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.k-opt >> nth=0')
        if i==0: await sh('dr_'+k)
        await pg.click('#dN')
      await pg.click('#dH')
    await pg.click('[data-tab="t"]'); await pg.click('#tM'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo')
    await pg.wait_for_selector('#xRdy',timeout=20000); await sh('ex3_prep'); await pg.wait_for_selector('.k-ring.rec',timeout=20000); await pg.wait_for_timeout(600); await sh('ex3_rec')
    await pg.wait_for_selector('.air',timeout=60000); await sh('ex3_ai'); await pg.click('#rT [data-t="0"]'); await pg.wait_for_selector('.rp .iss'); await sh('ex3_res')
    await pg.click('#rB'); await pg.wait_for_selector('#tM'); await pg.click('[data-back]'); await pg.wait_for_selector('#hEx')
    # ---- Part 2
    T2=json.load(open(os.path.join(FR,'ml-sk','p2.v1.json')))
    await pg.click('.k-tl [data-p="2"]'); await sh('home_2b'); await pg.click('#hGo'); await pg.wait_for_selector('.pic1 img'); await pg.wait_for_timeout(600); await sh('p2')
    await pg.click('#pS'); await pg.wait_for_selector('.sht'); await sh('p2_model'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('[data-pic1]'); await sh('p2_view'); await pg.click('.skv')
    await pg.click('[data-tab="u"]')
    n=len(T2['method'])+2
    for i in range(n):
      await pg.wait_for_selector('.pgr')
      if await pg.query_selector('.pgr .k-opt'): await pg.click('.pgr .k-opt >> nth=0')
      await sh(f'u2_{i}')
      if i<n-1: await pg.click('[data-n="1"]')
    await pg.click('[data-tab="d"]'); await sh('d2')
    for k in ['past2','effect','gen','build2']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.k-dc .k-bx')
      for i in range(12):
        if await pg.query_selector('.dend'): break
        if k=='build2':
          cnt=await pg.locator('.pool button').count()
          for j in range(cnt): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.k-opt >> nth=0')
        if i==0: await sh('dr_'+k)
        await pg.click('#dN')
      await pg.click('#dH')
    await pg.click('[data-tab="p"]'); await pg.click('#pM'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo')
    await pg.wait_for_selector('#xRdy',timeout=30000); await sh('ex2_prep'); await pg.wait_for_selector('.k-ring.rec',timeout=20000); await pg.wait_for_timeout(600); await sh('ex2_rec')
    await pg.wait_for_selector('.air',timeout=60000); await sh('ex2_ai'); await pg.click('#rT [data-t="0"]'); await pg.wait_for_selector('.rp .iss'); await sh('ex2_res')
    await pg.click('#rB'); await pg.wait_for_selector('#pM'); await pg.click('[data-back]'); await pg.wait_for_selector('#hEx')
    await pg.click('#hEx'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo'); await pg.wait_for_selector('.air',timeout=260000); await sh('full_ai')
    await pg.click('#rB'); await pg.wait_for_selector('#hHi'); await pg.click('#hHi'); await sh('hist'); await pg.click('[data-back]')
    await pg.goto('http://localhost:8767/_t_mlsk.html?anon'); await pg.evaluate("WDMLSk.open()"); await pg.wait_for_selector('#hGo'); await pg.click('.k-tl [data-p="1.1"]'); await pg.click('#hGo'); await pg.click('#qM')
    await pg.wait_for_selector('#xStop',timeout=20000); await pg.click('#xStop'); await pg.wait_for_selector('.k-tr.none'); await sh('anon')
    await b.close()
  print('errors',len(errs),'overflow',len(over))
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'ph'))
finally: srv.kill(); os.remove(os.path.join(FR,'_t_mlsk.html'))
