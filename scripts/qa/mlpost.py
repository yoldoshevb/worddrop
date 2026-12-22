# Writing pochtasi QA: python3 scripts/qa/mlpost.py — to'rt rejimni to'liq o'ynaydi, rasmlar /tmp/wp/ da
import asyncio,subprocess,sys,time,os,shutil
from playwright.async_api import async_playwright
Q=os.path.dirname(os.path.abspath(__file__)); FR=os.path.join(Q,'..','..','fronted'); OUT='/tmp/wp'; os.makedirs(OUT,exist_ok=True)
shutil.copy(Q+'/_t_mlpost.html',FR+'/_t_mlpost.html'); bad=[]
srv=subprocess.Popen([sys.executable,'-m','http.server','8771'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def play(b,tag,w,h,modes,q=''):
  c=await b.new_context(viewport=dict(width=w,height=h)); pg=await c.new_page(); pg.on('pageerror',lambda e:bad.append((tag,str(e)[:250])))
  await pg.goto('http://localhost:8771/_t_mlpost.html'+q); await pg.evaluate('WDMLPost.open()'); await pg.wait_for_selector('.acc')
  async def sh(n):
    await pg.wait_for_timeout(150); await pg.screenshot(path=f'{OUT}/{tag}_{n}.png')
    o=await pg.evaluate("()=>[...document.querySelectorAll('.wpz .dock *,.wpz .hm *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('svg')}).map(e=>e.className||e.tagName).slice(0,4)")
    d=await pg.evaluate("()=>{const d=document.querySelector('.wpz .dock');return d&&d.scrollHeight>d.clientHeight+2?[d.scrollHeight,d.clientHeight]:0}")
    if o or d: bad.append((tag,n,o,d))
  T=pg.keyboard.type
  async def ink(n):
    await sh(n+'0'); await pg.click('#b')
    for _ in range(2):
      for j in range(3):
        for _ in range(12):
          if j==1: await sh(n)
          i=await pg.query_selector('#i1'); g=await pg.evaluate("document.querySelectorAll('.g.full').length")
          if g>j or not i: break
          await pg.click('#hb')
      await pg.wait_for_timeout(100); 
      if await pg.query_selector('#desk.done'): break
      await pg.click('#b')
    await pg.wait_for_timeout(1500); await sh(n+'E')
  async def words(n):
    s=(await pg.evaluate('__wpQ.w')).split(' '); await T(' '.join(s[:4])+' zzz '); await sh(n); await T(' '.join(s[4:])); await pg.wait_for_selector('#dk #b',timeout=9000); await sh(n+'E')
  async def house(n):
    for i,x in enumerate(await pg.evaluate('__wpQ.h')):
      if i==0: await pg.fill('#i3','Hello'); await pg.click('#b')
      if i==1: await sh(n)
      await pg.fill('#i3',x); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(1700)
    await pg.wait_for_function("!document.querySelector('#i3')"); await sh(n+'E')
  async def sort(n):
    L=await pg.evaluate('__wpQ.s'); await pg.click(f'.tri [data-j="{(L[0]+1)%3}"]')
    for i,x in enumerate(L):
      if i==3: await sh(n)
      await pg.click(f'.tri [data-j="{x}"]')
    await sh(n+'E')
  async def order(n):
    for i in range(7):
      if i==1: await pg.click('#op button:not([data-j="1"])'); await sh(n)
      await pg.click(f'#op [data-j="{i}"]')
    await sh(n+'E')
  async def spr(n):
    t=await pg.evaluate('__wpQ.t'); await T('Here is my text about it. '+t[0]+' this. '); await T(t[1]+' it and people often complain. '); await sh(n); await pg.wait_for_selector('#dk #b',timeout=12000); await pg.click('#ab'); await pg.wait_for_timeout(200); await sh(n+'E')
  G=dict(ink=ink,pink=ink,brg=words,wire=words,house=house,sort=sort,order=order,train=spr,surge=spr); PL=dict(post=['ink','brg','brg','house','brg','train'],ps=['sort','pink','wire','order','wire','surge'])
  await sh('home')
  for m in modes:
    if not await pg.is_visible(f'[data-go="{m}"]'): await pg.click(f'.ah[data-m="{m}"]')
    await sh('h_'+m); await pg.click(f'[data-go="{m}"]')
    for i,g in enumerate(PL['ps' if m=='ps' else 'post']): await pg.wait_for_timeout(200); await G[g](f'{m}_{i}{g}'); await pg.click('#dk #b' if await pg.query_selector('#dk') else '#b')
    await pg.wait_for_timeout(500); await sh(m+'_fin'); await pg.click('#mp'); await pg.wait_for_selector('.acc')
  await pg.evaluate("()=>{const d=JSON.parse(localStorage.wd_mlpost_v1);for(const k in d.ph)d.ph[k].d=1;localStorage.wd_mlpost_v1=JSON.stringify(d);WDMLPost.open()}"); await pg.wait_for_selector('#rv'); await sh('home2'); await pg.click('#rv'); await sh('rev')
  await pg.click('#bk'); await pg.click('.op [data-x="brg"], .op [data-x="wire"]'); await words('solo'); await pg.click('#mp'); await pg.click('#bk'); await pg.wait_for_timeout(300)
  if await pg.query_selector('.wpz'): bad.append((tag,'yopilmadi'))
  await c.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    await asyncio.gather(play(b,'ph',390,780,['1.1','ps']),play(b,'dk',390,780,['2','ps'],'?dark'),play(b,'kb',360,430,['1.2','ps']),play(b,'pc',1280,760,['ps','2'])); await b.close()
try: asyncio.run(main())
finally: srv.kill(); os.remove(FR+'/_t_mlpost.html'); print('XATOLAR:',bad or "yo'q")
