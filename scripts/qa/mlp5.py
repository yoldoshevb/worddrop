# Listening Part 5 QA: python3 scripts/qa/mlp5.py [sm|ph|dk]
import asyncio, sys, subprocess, os, shutil, time
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'..','..'); FR=os.path.join(ROOT,'fronted')
shutil.copy(os.path.join(os.path.dirname(__file__),'_t_mlp5.html'),os.path.join(FR,'_t_mlp5.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8771'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
OUT='/tmp/p5'; os.makedirs(OUT,exist_ok=True)
FIT="""(()=>{const p=document.querySelector('.skz .k-pg'); if(!p) return 'nopg'; const r=p.getBoundingClientRect(); const o=p.scrollHeight-p.clientHeight;
 const bad=[...p.children].filter(c=>c.getBoundingClientRect().bottom>innerHeight+1).map(c=>c.className||c.tagName);
 return (o>1||r.bottom>innerHeight+1||bad.length)?('OVER '+o+' '+bad.join(',')):'ok'})()"""
async def main(mode):
  errs=[]; over=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required'])
    vp={'ph':(390,844,2),'sm':(360,640,2),'dk':(390,844,2)}[mode]
    pg=await (await b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=vp[2])).new_page()
    pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e)))
    await pg.goto('http://localhost:8771/_t_mlp5.html'+('#dark' if mode=='dk' else '')); await pg.evaluate("localStorage.clear()")
    async def sh(n):
      await pg.wait_for_timeout(250); f=await pg.evaluate(FIT)
      if f!='ok': over.append((n,f)); print('FIT',n,f)
      await pg.screenshot(path=f'{OUT}/{mode}_{n}.png')
    await pg.evaluate("WDMLP5.open()"); await pg.wait_for_selector('.p5r'); await sh('home')
    await pg.click('[data-tab="u"]'); await pg.click('.k-opt >> nth=0'); await sh('usul'); await pg.click('[data-n="1"]'); await sh('usul2')
    await pg.click('[data-tab="t"]'); await pg.click('[data-t="0"]'); await pg.wait_for_selector('.sht'); await sh('mode'); await pg.click('[data-m="p"]')
    await pg.wait_for_selector('.o5'); await sh('prac')
    await pg.click('#pP'); await pg.wait_for_timeout(2500); await sh('prac_play'); await pg.click('#pP')
    for e in range(3):
      await pg.click(f'#eT [data-e="{e}"]'); await pg.click('[data-k="0"][data-j="1"]'); await pg.click('[data-k="1"][data-j="0"]'); await pg.click('#pC')
      if e==0: await sh('prac_checked')
    await pg.click('[data-w="0"]'); await pg.wait_for_selector('.tx5'); await sh('explain'); await pg.click('#xE'); await pg.wait_for_timeout(1500); await sh('explain_play'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('#fR'); await pg.wait_for_selector('.rq'); await sh('results'); await pg.click('#rB')
    await pg.wait_for_selector('.p5r'); await pg.click('[data-t="1"]'); await pg.click('[data-m="x"]'); await pg.wait_for_selector('.o5'); await pg.wait_for_timeout(1500); await sh('exam')
    await pg.click('[data-k="0"][data-j="0"]')
    await pg.wait_for_selector('.rq',timeout=600000); await sh('exam_res'); await pg.click('#rB')
    await pg.click('[data-tab="p"]'); await sh('traps')
    await b.close()
  print('errors',len(errs),'overflow',len(over))
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'sm'))
finally: srv.kill(); os.remove(os.path.join(FR,'_t_mlp5.html'))
