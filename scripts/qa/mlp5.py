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
    await pg.evaluate("WDMLP5.open()"); await pg.wait_for_selector('.ent'); await sh('home')
    await pg.click('#hL'); await pg.wait_for_selector('.lt5'); await sh('lessons')
    await pg.click('[data-l="agr"]'); await pg.wait_for_selector('.lsn'); await sh('lesson')
    await pg.click('#lG'); await pg.wait_for_selector('.o5'); await sh('single')
    for i in range(3):
      await pg.click('.o5 >> nth=0'); await pg.click('#cK'); await pg.wait_for_selector('#cN')
      if i==0: await sh('single_fb')
      await pg.click('#cN')
    await sh('lesson_end'); await pg.click('#sB'); await pg.click('[data-back]'); await pg.wait_for_selector('.ent')
    await pg.click('#hT'); await pg.wait_for_selector('.tr5'); await sh('tests')
    await pg.click('[data-p="t1"]'); await pg.wait_for_selector('.o5'); await sh('prac')
    await pg.click('#pP'); await pg.wait_for_timeout(2500); await sh('prac_play'); await pg.click('#pP')
    for e in range(3):
      await pg.click('[data-j="1"] >> nth=0'); await pg.click('.q5 >> nth=1 >> [data-j="0"]'); await pg.click('#cK')
      if e==0: await sh('prac_checked')
      if e<2: await pg.click('#cN')
    await pg.click('[data-all]'); await pg.wait_for_selector('.tx5'); await sh('explain'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('#pX'); await pg.wait_for_selector('.tx5'); await sh('transcript'); await pg.click('.sht',position={'x':10,'y':10})
    await pg.click('#cR'); await pg.wait_for_selector('.rq'); await sh('results'); await pg.click('#rB')
    await pg.wait_for_selector('.tr5'); await pg.click('[data-x="t2"]'); await pg.wait_for_selector('.o5'); await pg.wait_for_timeout(600); await sh('exam')
    await pg.click('[data-j="0"] >> nth=0'); await pg.wait_for_timeout(2500); await sh('exam_play')
    await pg.wait_for_selector('.rq',timeout=600000); await sh('exam_res'); await pg.click('#rB')
    await pg.wait_for_selector('.tr5'); await pg.click('[data-back]'); await pg.wait_for_selector('.ent'); await sh('home2')
    await pg.click('#hR'); await pg.wait_for_selector('.trq'); await sh('trap')
    for i in range(10):
      await pg.click('#tQ .k-opt >> nth=0')
      if i==0: await sh('trap_fb')
      await pg.click('#tN')
    await sh('trap_end')
    await b.close()
  print('errors',len(errs),'overflow',len(over))
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'sm'))
finally: srv.kill(); os.remove(os.path.join(FR,'_t_mlp5.html'))
