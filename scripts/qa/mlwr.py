# Writing moduli QA: python3 scripts/qa/mlwr.py [ph|pc|dk]  (fronted/ 8765 portida serve qilinadi)
import asyncio, sys, subprocess, os, shutil, time
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'..','..'); FR=os.path.join(ROOT,'fronted')
shutil.copy(os.path.join(os.path.dirname(__file__),'_t_mlwr.html'),os.path.join(FR,'_t_mlwr.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8766'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
OUT='/tmp/wr'; os.makedirs(OUT,exist_ok=True)
L="""Dear Mrs Karimova,
Thank you for your email about the timetable. While I understand the reason, I was disappointed, as I work on Saturdays.
I would suggest starting the classes at 2 p.m. in the afternoon.
As for online lessons, I would be very interested in them.
Finally, it would be helpful if you could record the lessons and share materials.
I look forward to hearing from you.
Yours sincerely,
Aziz"""
async def main(mode):
  errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    vp={'ph':(390,844,2),'pc':(1280,860,1),'dk':(390,844,2)}[mode]
    pg=await (await b.new_context(viewport={'width':vp[0],'height':vp[1]},device_scale_factor=vp[2])).new_page()
    pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e))); pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
    await pg.goto('http://localhost:8766/_t_mlwr.html'+('#dark' if mode=='dk' else '')); await pg.evaluate("localStorage.clear()")
    await pg.evaluate("WDMLWr.open()"); await pg.wait_for_selector('.mp')
    sh=lambda n,full=True: pg.screenshot(path=f'{OUT}/{mode}_{n}.png',full_page=full)
    await sh('home')
    await pg.click('.mp-t[data-t="1.1"]'); await pg.wait_for_selector('#wAn'); await pg.click('#wAn .seg-r[data-r="f"]'); await sh('ws11')
    await pg.click('[data-back]'); await pg.click('.mp-t[data-t="1.2"]'); await pg.wait_for_selector('.inmail.find')
    for i in [3,4,5,1]: await pg.click(f'.inmail.find .s[data-i="{i}"]')
    await pg.click('#wAn .seg-r[data-r="a2"]'); await sh('ws12')
    await pg.click('[data-tab="ib"]'); await pg.click('.ph'); 
    await pg.click('[data-tab="yz"]'); await pg.click('[data-s="centre"]'); await pg.wait_for_selector('#eTa')
    await pg.fill('#eTa',"Hi Mrs Karimova,\nI'm writing because I am agree that it's bad."); await pg.dispatch_event('#eTa','input'); await sh('ed_bad')
    await pg.fill('#eTa',L); await pg.dispatch_event('#eTa','input')
    await pg.click('#ePh'); await pg.click('.phbar [data-p]'); await pg.click('#ePh')
    await pg.click('#eMd'); await pg.click('#eMdB .seg-r'); await pg.click('#eSelf'); await pg.click('.mk[data-v="4"]')
    await pg.click('#eAI'); await pg.wait_for_selector('.ai .crit'); await sh('ed_good')
    await pg.click('[data-back]'); await pg.click('[data-back]')
    await pg.click('.mp-t[data-t="2"]'); await pg.click('[data-tab="yz"]'); await pg.click('[data-s="park"]')
    await pg.fill('#eTa',"In my view, it should be free.\nFor instance, Tallinn.\nAdmittedly it costs money; however, parking fees help.\nTo sum up, yes."); await pg.dispatch_event('#eTa','input'); await sh('ed2')
    await pg.click('[data-back]'); await pg.click('[data-back]')
    for k in ['clinic','reg','regx','stance','link']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.dc',timeout=5000)
      n=0
      while True:
        if await pg.query_selector('.dend'): break
        sel='.tk' if k=='clinic' else '.opt'
        await pg.click(sel); await pg.wait_for_selector('#dN')
        if n==0: await sh('dr_'+k,False)
        await pg.click('#dN'); n+=1
      await sh('dr_'+k+'_end',False); await pg.click('#dH')
    await pg.click('#wMock'); await pg.click('[data-s="lift"]'); await pg.wait_for_selector('#mTa')
    await pg.fill('#mTa',"Hi Malika,\nDid you see the note? I'm worried. They should help older people. Are you in?\nBest,\nDilnoza"); await pg.dispatch_event('#mTa','input')
    await pg.click('#mT [data-t="2"]'); await pg.fill('#mTa',"I believe small companies are better."); await pg.dispatch_event('#mTa','input'); await sh('mock')
    await pg.click('#mEnd'); await pg.wait_for_selector('#mTot')
    for t in ['1.1','1.2','2']: await pg.click(f'[data-rt="{t}"]'); await pg.click(f'#mx{t.replace(".","")} .mk[data-v="3"]')
    await pg.click('[data-sh="1.1"]'); await sh('mockres')
    await pg.click('[data-back]'); await pg.click('[data-back]'); await pg.click('#wRub'); await sh('rubric'); await pg.click('[data-back]'); await pg.click('#wPh'); await pg.click('[data-back]')
    await pg.evaluate("WDMLWr.close()")
    await b.close()
  print(mode,'XATOLAR:', errs or "yo'q")
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'ph'))
finally:
  srv.terminate(); os.remove(os.path.join(FR,'_t_mlwr.html'))
