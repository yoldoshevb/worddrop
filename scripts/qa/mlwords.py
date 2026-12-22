# «So'zlar bog'i» va namunalar ro'yxati QA: python3 scripts/qa/mlwords.py [ph|dk|sm|ls|pc]
import asyncio, sys, subprocess, os, shutil, time, json
from playwright.async_api import async_playwright
H=os.path.dirname(os.path.abspath(__file__)); FR=os.path.join(H,'..','..','fronted')
shutil.copy(os.path.join(H,'_t_mlwr.html'),os.path.join(FR,'_t_mlwr.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8767'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
OUT='/tmp/mw'; os.makedirs(OUT,exist_ok=True)
VP={'ph':(390,844,2),'dk':(390,844,2),'sm':(360,640,2),'ls':(800,360,2),'pc':(1280,800,1)}
async def main(m):
  errs=[]
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); w,h,s=VP[m]
    pg=await (await b.new_context(viewport={'width':w,'height':h},device_scale_factor=s,has_touch=w<900)).new_page(); pg.set_default_timeout(8000)
    pg.on('pageerror',lambda e:(errs.append(str(e)),print('ERR',e)))
    await pg.goto('http://localhost:8767/_t_mlwr.html'+('#dark' if m=='dk' else '')); await pg.evaluate("localStorage.clear()")
    n=0
    async def sh(name):
      nonlocal n; n+=1; await pg.screenshot(path=f'{OUT}/{m}_{n:02d}_{name}.png')
      o=await pg.evaluate("[...document.querySelectorAll('.wrz *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.fl,svg,.cl')}).slice(0,3).map(e=>e.className||e.tagName)")
      if(o): print('OVERFLOW',name,o); errs.append(name)
    await pg.evaluate("WDMLWr.open({go:'2'})"); await pg.click('[data-tab="nm"]'); await pg.wait_for_selector('#gStrip'); await sh('sample')
    await pg.click('#wPk'); await pg.wait_for_timeout(350); await sh('sheet'); await pg.click('[data-f="ps"]'); await pg.click('[data-s="b_water"]'); await pg.wait_for_selector('.w'); await sh('water')
    async def tap(t,k=0): await pg.locator('.paper .w',has_text=t).nth(k).click()
    await tap('shortages'); await pg.wait_for_selector('.wbar'); await pg.wait_for_timeout(350); await sh('bar'); print(await pg.inner_text('.wbar')); await pg.click('[data-add]'); await pg.wait_for_timeout(700)
    await tap('drip'); print(await pg.inner_text('.wbar')); await pg.click('[data-ph]'); print(await pg.inner_text('.wbar')); await pg.click('[data-add]'); await pg.wait_for_timeout(700)
    await tap('leaking'); await pg.click('[data-st]'); await pg.wait_for_timeout(400); await sh('sent'); print(await pg.inner_text('.wbar')); await pg.click('[data-add]'); await pg.wait_for_timeout(700)
    # belgilash (selection)
    await pg.evaluate("()=>{const W=[...document.querySelectorAll('.paper .w')],i=W.findIndex(e=>e.textContent==='responsible');const r=document.createRange();r.setStart(W[i].firstChild,0);r.setEnd(W[i+1].firstChild,W[i+1].textContent.length);const s=getSelection();s.removeAllRanges();s.addRange(r);}"); await pg.wait_for_timeout(900); print('SEL',await pg.inner_text('.wbar')); await sh('sel'); await pg.click('[data-add]'); await pg.wait_for_timeout(700)
    for t in ['afford','equipment','households','realistic','irrigation','loans']: await tap(t); await pg.click('[data-add]'); await pg.wait_for_timeout(500)
    await pg.evaluate("window.__noDict=1"); await pg.evaluate("()=>{const W=[...document.querySelectorAll('.paper .w')],i=W.findIndex(e=>e.textContent==='simple');const r=document.createRange();r.setStart(W[i].firstChild,0);r.setEnd(W[i+1].firstChild,W[i+1].textContent.length);const s=getSelection();s.removeAllRanges();s.addRange(r);}"); await pg.wait_for_selector('#bUz'); await sh('offline'); await pg.click('[data-x]')
    await pg.click('#gStrip'); await pg.wait_for_selector('#gGo'); await sh('garden')
    if m=='ph': await pg.evaluate("document.querySelector('.gw').open=true"); await sh('word')
    await pg.click('#gGo'); seen=set(); q=0
    while q<60:
      q+=1; await pg.wait_for_selector('.gq, #gN'); 
      if await pg.query_selector('#gN'): break
      k=await pg.evaluate("document.querySelector('.gl').textContent"); 
      if k not in seen: seen.add(k); await sh('q_'+k.split()[0].replace("'",''))
      if await pg.query_selector('[data-t]'):
        if q%7==0: await pg.click('#gSk')
        else:
          word=await pg.evaluate("()=>{const uz=document.querySelector('.gq h3').textContent,D=WDMLWords._.D;return Object.values(D).find(w=>w.uz.startsWith(uz)||uz===w.uz).en}")
          for _ in range(40):
            ok=await pg.evaluate("(w)=>{const S=[...document.querySelectorAll('.gslot i')];const at=S.filter(x=>x.className).length;if(at>=S.length)return 0;const rest=S.map(x=>x.textContent).join(w.includes(' ')?' ':'').trim();const left=w.slice(rest.length).trimStart();const b=[...document.querySelectorAll('[data-t]')].filter(x=>x.style.visibility!=='hidden').sort((a,b)=>b.dataset.t.length-a.dataset.t.length).find(x=>left.toLowerCase().startsWith(x.dataset.t.toLowerCase()));if(!b)return 0;b.click();return 1}",word)
            if not ok: break
      else:
        r=await pg.evaluate("(bad)=>{const q=document.querySelector('.gq h3,.gsen').textContent,L=Object.values(WDMLWords._.D),B=[...document.querySelectorAll('[data-o]')];let b=B.find(x=>L.some(w=>(w.en===q&&w.uz.startsWith(x.dataset.o))||(w.en===x.dataset.o&&w.uz.startsWith(q))))||B[0];if(bad)b=B.find(x=>x!==b);b.click()}",q==3)
      await pg.wait_for_timeout(250)
      if q==1: await pg.wait_for_timeout(500); await sh('grow')
      for _ in range(20):
        nx=await pg.query_selector('#gNx')
        if nx:
          if 'wrong' not in seen: seen.add('wrong'); await sh('wrong')
          await nx.click(); break
        if not await pg.query_selector('[data-o]:disabled,.gslot .f'): break
        await pg.wait_for_timeout(120)
    print('savollar',q,seen); await pg.wait_for_timeout(600); await sh('done'); print(await pg.evaluate("Object.values(WDMLWords._.D).map(w=>w.en.slice(0,14)+':'+w.b).join(', ')"))
    await pg.click('#gN'); await pg.wait_for_timeout(200)
    if await pg.query_selector('#gRn'):
      await pg.click('#gRn'); await pg.wait_for_selector('.rp button'); await pg.wait_for_timeout(1500); await sh('rain')
      for i in range(6):
        await pg.wait_for_selector('.rp button:not(:disabled)'); await pg.evaluate("(i)=>{const u=document.querySelector('.rd').textContent,L=Object.values(WDMLWords._.D),B=[...document.querySelectorAll('.rp button')];const g=B.find(x=>L.some(w=>w.en===x.dataset.o&&w.uz.startsWith(u)));(i<3?g:B.find(x=>x!==g)).click()}",i); await pg.wait_for_timeout(200)
        if i==3: await sh('rainmiss')
        await pg.wait_for_timeout(1300 if i>2 else 500)
      await pg.wait_for_selector('#rA'); await sh('rainend'); await pg.click('#rB')
    # keyingi bosqichlar: turli darajadagi so'zlar, bo'sh joy savoli
    await pg.evaluate("()=>{let i=0;for(const w of Object.values(WDMLWords._.D)){w.b=i++%5;w.d=i%2?0:99999;}WDMLWords.garden(()=>WDMLWr.open({go:'2'}));}"); await sh('stages')
    await pg.evaluate("()=>{for(const [k,w] of Object.entries(WDMLWords._.D)){w.b=1;w.d=/household|afford/.test(k)?0:99999;}WDMLWords.garden(()=>WDMLWr.open({go:'2'}));}"); await pg.click('#gGo'); await pg.wait_for_selector('.gapx'); await sh('gap'); await pg.click('[data-back]')
    await pg.evaluate("()=>{let i=0;for(const w of Object.values(WDMLWords._.D)){w.b=i++%5;w.d=i%2?0:99999;}WDMLWords.garden(()=>WDMLWr.open({go:'2'}));}")
    await pg.click('#gGo')
    for i in range(5):
      await pg.wait_for_selector('.gl'); await sh('st'+str(i)); B=await pg.query_selector('#gSk') or await pg.query_selector('[data-o]'); await B.click(); await pg.wait_for_timeout(1500); nx=await pg.query_selector('#gNx')
      if nx: await nx.click()
    await pg.reload(); await pg.evaluate("WDMLWr.open({go:'2'})"); await pg.click('[data-tab="nm"]')
    await pg.wait_for_selector('.paper .w.sv'); await pg.click('#wNx'); await pg.wait_for_selector('#gStrip'); print('keyingi',await pg.inner_text('.nmh'))
    await pg.reload(); await pg.evaluate("WDMLWr.open({go:'1.2'})"); await pg.click('[data-tab="nm"]'); await pg.wait_for_selector('#gStrip'); await sh('t12'); await pg.click('#wPk'); await sh('t12sheet')
    print('xatolar:',errs or "yo'q"); await b.close()
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'ph'))
finally: srv.terminate(); os.remove(os.path.join(FR,'_t_mlwr.html'))
