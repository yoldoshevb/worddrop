# Multilevel lobbi va imtihon qobig'i QA: python3 scripts/qa/ml.py <test.json> — test.json: wd_ml_tests jadvalidagi bitta qator
# Rasmlar /tmp/mlq/. Har o'lchamda gorizontal toshish va JS xatolari tekshiriladi. Serverga hech narsa yozilmaydi.
import asyncio,sys,subprocess,os,shutil,time,json,re
from playwright.async_api import async_playwright
Q=os.path.dirname(os.path.abspath(__file__)); FR=os.path.join(Q,'..','..','fronted'); T=json.load(open(sys.argv[1]))
app=open(FR+'/app.html').read(); src=re.search(r"SRC='(ml\.v\w+\.js)'",app)[1]
LOAD='<script>'+''.join("window.%s=async o=>{if(!window.%s)await new Promise(r=>{const s=document.createElement('script');s.src='%s';s.onload=r;document.head.append(s)});window.%s.open(o||{})};"%(a,g,re.search(r"s\.src='(%s\.v\w+\.js)'"%m,app)[1],g) for a,g,m in [('__wdOpenMLSp','WDMLSp','mlsp'),('__wdOpenMLMap','WDMLMap','mlmap'),('__wdOpenMLP5','WDMLP5','mlp5'),('__wdOpenMLWr','WDMLWr','mlwr'),('__wdOpenMLSk','WDMLSk','mlsk')])+'</script>'
open(FR+'/_t_ml.html','w').write(open(Q+'/_t_ml.html').read().replace('</body>',f'<script src="{src}"></script>'+LOAD+'</body>'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8769'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
OUT='/tmp/mlq'; os.makedirs(OUT,exist_ok=True); bad=[]
def sc(a,b,c,d): return dict(listening=dict(score=a),reading=dict(score=b),writing=dict(score=c),speaking=dict(score=d),overall=57,level='B2')
ATT=[dict(id=f'a{i}',test_id=T['id'],mode='full',created_at=f'2026-12-1{i}T10:00:00Z',scores=sc(60,58,51,55+i),detail={}) for i in range(5)]
OV="""()=>{const o=[];document.querySelectorAll('.mlz *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1&&!e.closest('svg,.mlx-pal'))o.push(e.className||e.tagName)});return [...new Set(o)].slice(0,8)}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for tag,w,h,dk in [('sm',360,640,0),('ph',390,844,0),('dk',390,844,1),('ls',844,390,0),('tb',820,1180,0),('pc',1366,768,0)]:
      for acc in (['pro','free'] if tag in('ph','dk') else ['pro']):
        c=await b.new_context(viewport=dict(width=w,height=h)); pg=await c.new_page()
        pg.on('pageerror',lambda e:bad.append((tag,str(e)[:200]))); pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        A=dict(signed=True,admin=False,pro=acc=='pro',free_left=0,ready=3)
        await pg.route('**/functions/v1/**',lambda r:r.fulfill(json=A,headers={'access-control-allow-origin':'*','access-control-allow-headers':'*'}))
        await pg.goto('http://localhost:8769/_t_ml.html'+('#dark' if dk else '')); await pg.evaluate("d=>{localStorage.clear();window.__mlRows(d)}",dict(wd_ml_tests=[T],wd_ml_attempts=ATT))
        async def sh(n):
          await pg.wait_for_timeout(350); o=await pg.evaluate(OV)
          if o: bad.append((tag,n,o))
          await pg.screenshot(path=f'{OUT}/{tag}_{acc}_{n}.png')
        await pg.evaluate('WDML.open()'); await pg.wait_for_selector('#mlFull'); await sh('lobby')
        for k in ['speaking','writing','listening']:
          await pg.click(f'[data-pt="{k}"]'); await sh('tab_'+k)
          if tag in('ph','pc') and acc=='pro':
            n=await pg.locator('[data-pr]').count()
            for i in range(n):   # har qator o'z mashqini ochadi va orqaga lobbiga qaytadi
              await pg.click(f'[data-pr="{i}"]'); await pg.wait_for_timeout(1300); await sh(f'open_{k}_{i}')
              for _ in range(4):
                if not await pg.query_selector('.wrz,.skz,.spz,.mmz'): break
                await pg.click('.wrz [data-back],.skz [data-back],.spz [data-back],.mmz [data-back],.mmz button >> nth=0'); await pg.wait_for_timeout(500)
              if await pg.query_selector('.wrz,.skz,.spz,.mmz') or not await pg.query_selector('#mlFull'): bad.append((tag,k,i,'orqaga qaytmadi'))
        await pg.click('[data-att]'); await sh('result'); 
        if acc=='pro':
          for s in ['reading','writing','listening']:
            await pg.evaluate("document.querySelectorAll('#mlx').forEach(x=>x.remove())")
            await pg.click(f'[data-sec="{s}"]'); await pg.wait_for_selector('#mlStart'); await sh('intro_'+s); await pg.click('#mlStart')
            await pg.wait_for_selector('.mlx-part,.mlx-pane,.mlx-ta',timeout=12000); await sh(s)
        await c.close()
    await b.close()
try: asyncio.run(main())
finally: srv.kill(); os.remove(FR+'/_t_ml.html')
print('XATOLAR:',bad or "yo'q")
