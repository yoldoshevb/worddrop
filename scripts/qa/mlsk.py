# Speaking Part 1.1 QA: python3 scripts/qa/mlsk.py [ph|pc|dk]
import asyncio, sys, subprocess, os, shutil, time, json
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'..','..'); FR=os.path.join(ROOT,'fronted')
shutil.copy(os.path.join(os.path.dirname(__file__),'_t_mlsk.html'),os.path.join(FR,'_t_mlsk.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8767'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
D=json.load(open(os.path.join(FR,'ml-sk','p11.v1.json')))
OUT='/tmp/sk'; os.makedirs(OUT,exist_ok=True)
async def main(mode):
  errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required'])
    vp={'ph':(390,844,2),'pc':(1280,860,1),'dk':(390,844,2)}[mode]
    ctx=await b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=vp[2]); await ctx.grant_permissions(['microphone'],origin='http://localhost:8767')
    pg=await ctx.new_page()
    pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e))); pg.on('console',lambda m: print('CON',m.text) if m.type=='error' else None)
    await pg.goto('http://localhost:8767/_t_mlsk.html'+('#dark' if mode=='dk' else '')); await pg.evaluate("localStorage.clear()")
    await pg.evaluate("WDMLSk.open()"); await pg.wait_for_selector('#hEx')
    sh=lambda n,full=True: pg.screenshot(path=f'{OUT}/{mode}_{n}.png',full_page=full)
    await sh('home')
    await pg.click('#hP11'); await pg.wait_for_selector('#hUs'); await sh('hub11')
    # Usul
    await pg.click('#hUs'); await pg.wait_for_selector('.fx'); await sh('usul_f')
    await pg.click('.qc [data-pm]'); await pg.wait_for_timeout(2500); await sh('usul_play',False)
    await pg.click('[data-tab="t"]'); await sh('usul_t')
    await pg.click('[data-tab="m"]')
    for i,m in enumerate(D['method']):
      await pg.wait_for_selector('.mth'); await pg.click(f'.mth .opt[data-j="{m[2][2]}"]')
      if i==0: await sh('method')
      if i<len(D['method'])-1: await pg.click('#mN')
    await pg.click('[data-back]'); await pg.wait_for_selector('#hQb')
    # Bank
    await pg.click('#hQb'); await pg.wait_for_selector('[data-t]'); await sh('bank')
    await pg.click('[data-t="food"]'); await pg.wait_for_selector('.qc'); await pg.click('.qc [data-sm]'); await sh('topic')
    await pg.click('.qc [data-pr]'); await pg.wait_for_selector('#xStop',timeout=20000); await sh('rec1',False)
    await pg.wait_for_selector('.res .tr:not(.none)',timeout=30000); await pg.wait_for_selector('.res .aim',timeout=20000); await sh('res1')
    await pg.click('#rB'); await pg.wait_for_selector('.qc'); await pg.click('[data-back]'); await pg.click('[data-back]')
    # Exam 3
    await pg.wait_for_selector('#hEx'); await pg.click('#hEx'); await pg.wait_for_selector('#xGo',timeout=15000); await sh('exam0',False); await pg.click('#xGo')
    await pg.wait_for_selector('.ring.rec',timeout=20000); await pg.wait_for_timeout(1500); await sh('exam_rec',False)
    await pg.wait_for_selector('.lvlb',timeout=90000); await sh('exam_res')
    await pg.click('#rB'); await pg.wait_for_selector('#hDr')
    # Drills
    await pg.click('#hDr'); 
    for k in ['build','ext','tense']:
      await pg.click(f'[data-d="{k}"]')
      for i in range(12):
        await pg.wait_for_selector('.dc,.dend')
        if await pg.query_selector('.dend'): break
        if k=='build':
          for j in range(4): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.opt >> nth=0')
        if i==0: await sh('drill_'+k)
        await pg.click('#dN')
      await sh('dend_'+k); await pg.click('#dH')
    await pg.click('[data-back]'); await pg.click('[data-back]'); await pg.wait_for_selector('#hP12')
    # ---- Part 1.2
    await pg.click('#hP12'); await pg.wait_for_selector('.pgrid img'); await pg.wait_for_timeout(800); await sh('hub12')
    await pg.click('#hUs'); await pg.wait_for_selector('.fx.f5'); await pg.wait_for_timeout(500); await sh('usul12')
    await pg.click('[data-tab="p"]'); await sh('phr12'); await pg.click('[data-tab="m"]')
    P=json.load(open(os.path.join(FR,'ml-sk','p12.v1.json')))
    for i,m in enumerate(P['method']):
      await pg.wait_for_selector('.mth'); await pg.click(f'.mth .opt[data-j="{m[2][2]}"]')
      if i<len(P['method'])-1: await pg.click('#mN')
    await pg.click('[data-back]'); await pg.wait_for_selector('#hDr')
    await pg.click('#hDr')
    for k in ['conn','tense','spec','build12']:
      await pg.click(f'[data-d="{k}"]')
      for i in range(12):
        await pg.wait_for_selector('.dc,.dend')
        if await pg.query_selector('.dend'): break
        if k=='build12':
          for j in range(5): await pg.click(f'.pool button[data-j="{j}"]')
        else: await pg.click('.opt >> nth=0')
        if i==0: await sh('d12_'+k)
        await pg.click('#dN')
      await pg.click('#dH')
    await pg.click('[data-back]'); await pg.wait_for_selector('[data-p="09-meals"]')
    await pg.click('[data-p="09-meals"]'); await pg.wait_for_selector('.voc'); await pg.wait_for_timeout(700); await sh('pair')
    await pg.click('.pic[data-pic="1"]'); await pg.wait_for_selector('.skv'); await sh('viewer',False); await pg.click('.skv')
    await pg.click('.qc >> nth=0 >> [data-sm]'); await sh('pair_model')
    await pg.click('#pEx'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo')
    await pg.wait_for_selector('.ring.rec',timeout=20000); await pg.wait_for_timeout(1000); await sh('exam12_rec',False)
    await pg.wait_for_selector('.lvlb',timeout=90000); await sh('exam12_res')
    await pg.click('#rB'); await pg.wait_for_selector('#pEx'); await pg.click('[data-back]'); await pg.click('[data-back]')
    # to'liq Part 1
    await pg.wait_for_selector('#hEx'); await pg.click('#hEx'); await pg.wait_for_selector('#xGo',timeout=15000); await pg.click('#xGo')
    await pg.wait_for_selector('.lvlb',timeout=150000); await sh('full_res')
    await pg.click('#rB'); await pg.wait_for_selector('#hHi'); await pg.click('#hHi'); await sh('hist'); await pg.click('[data-back]')
    print('XP',await pg.evaluate('XP'))
    # anon
    await pg.goto('http://localhost:8767/_t_mlsk.html?anon'); await pg.evaluate("WDMLSk.open()"); await pg.wait_for_selector('#hP11'); await pg.click('#hP11'); await pg.click('#hQb'); await pg.click('[data-t="home"]'); await pg.click('.qc [data-pr]')
    await pg.wait_for_selector('#xStop',timeout=20000); await pg.click('#xStop'); await pg.wait_for_selector('.res .tr.none'); await pg.wait_for_timeout(500); await sh('anon')
    await b.close()
  print('errors',len(errs))
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'ph'))
finally: srv.kill(); os.remove(os.path.join(FR,'_t_mlsk.html'))
