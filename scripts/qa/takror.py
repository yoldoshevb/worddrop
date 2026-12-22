# «Rasadxona» (asosiy takrorlash) QA, haqiqiy app.html ichida: python3 scripts/qa/takror.py [ph|sm|ls|pc]  → /tmp/tk
import asyncio, sys, subprocess, os, time
from playwright.async_api import async_playwright
FR=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','fronted'); OUT='/tmp/tk'; os.makedirs(OUT,exist_ok=True)
m=sys.argv[1] if len(sys.argv)>1 else 'ph'; w,h,s={'ph':(390,800,2),'sm':(360,600,2),'ls':(800,360,2),'pc':(1280,800,1)}[m]; PORT={'ph':8781,'sm':8782,'ls':8783,'pc':8784}[m]
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT)],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SEED="""async(n)=>{const G=(await (await fetch('ml-wr/dict.v1.json')).json()).w;const D=864e5,N=Date.now();window.__wdSrs={};const L=WORD_CATS.flatMap(c=>c.words).filter(w=>w.term&&w.tr).concat(Object.keys(G).filter((k,i)=>i%31===0&&k.length>4).map(k=>({term:k,tr:G[k].split(';')[0],ex:''}))).slice(0,n);L.forEach((w,i)=>{srsAdd(w.term,w.tr,{ipa:w.ipa,ex:w.ex});const it=__wdSrs[w.term.toLowerCase()];it.ts=N-1e6+i;const k=i%7;if(i<n-6){const S=[2,5,12,30,3,8,60][k];Object.assign(it,{st:2,S,D:5,reps:3+k,ok:3,lapses:k===4?3:0,last:N-S*D*(k<2?1.2:.4),due:k<2?N-1000:N+S*D*.6});}});for(let d=0;d<20;d++){const x=new Date();x.setDate(x.getDate()-d);if(d%5!==4)__wdSrsLog[srsDayKey(x)]={r:8+d%9*3,c:7+d%9*2,n:2,t:90};}return srsDueCounts();}"""
async def main():
  er=[]; n=0; seen=set()
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=await b.new_context(viewport=dict(width=w,height=h),device_scale_factor=s,has_touch=w<900); pg=await c.new_page(); pg.set_default_timeout(9000)
    pg.on('pageerror',lambda e:(er.append(str(e)[:200]),print('ERR',str(e)[:300])))
    await c.route('**/*supabase*/**',lambda r:r.abort()); await c.route('**/onboarding.html*',lambda r:r.fulfill(status=204,body=''))
    await pg.add_init_script("localStorage.setItem('wd_onb_done_v3','1');if(!localStorage.wd_profile_v3)localStorage.setItem('wd_profile_v3',JSON.stringify({done:true,name:{firstName:'Test'},goal:{value:'exam'},level:{value:'b1'},daily:{value:15}}))")
    async def sh(k,d=450):
      nonlocal n; n+=1; await pg.wait_for_timeout(d); await pg.screenshot(path=f'{OUT}/{m}_{n:02d}_{k}.png')
      o=await pg.evaluate("[...document.querySelectorAll('.rx button,.rx .wd,.rx .in,.rx .sl')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1||(r.bottom>innerHeight+1&&!e.closest('.sc,.bx,.st')))&&!e.closest('.fl,.fd')}).slice(0,3).map(e=>e.className+'|'+e.textContent.slice(0,20))")
      sc=await pg.evaluate("(()=>{const e=document.querySelector('.rx .st');return e?e.scrollHeight-e.clientHeight:0})()")
      if o: print('CHIQIB KETGAN',k,o); er.append(k)
      if sc>1: print('aylanadi',k,sc)
    await pg.goto(f'http://localhost:{PORT}/app.html',wait_until='domcontentloaded'); await pg.wait_for_timeout(5500)
    await pg.add_style_tag(content='.ptz,#welcome,#modal-root{display:none!important}')  # boshqa bo'lim oynasi sinovni to'smasin
    await pg.evaluate("window.__wdSrs={};__wdOpenSrs()"); await sh('empty'); await pg.click('[data-b]'); await pg.wait_for_timeout(400)
    print(await pg.evaluate(SEED,46)); await pg.evaluate("renderHome()"); await sh('home',900)
    await pg.click('#srsHero'); await sh('hub',700); await pg.click('[data-d="1"]'); await sh('next')
    await pg.click('#rMap'); await sh('map'); await pg.evaluate("document.querySelector('.rx .sc').scrollTop=9999"); await sh('log',200); await pg.go_back(); await pg.wait_for_selector('#rLs')
    await pg.click('#rLs'); await sh('list'); await pg.locator('.rx .rw').first.click(); await sh('word'); await pg.click('.rx [data-x]'); await pg.click('[data-b]'); await pg.click('#rCfg'); await sh('cfg'); await pg.click('[data-b]')
    async def play(lim=70,bad=5):
      q=0
      while q<lim:
        q+=1
        if await pg.query_selector('#fN'): return q
        k=await pg.evaluate("(document.querySelector('.rx .tg')||{}).textContent||''")
        if k and k not in seen: seen.add(k); await sh('q_'+k.split()[0].replace("'",''))
        it="WDTakror._.S.Q[WDTakror._.S.i].it"
        if await pg.query_selector('#k1'): await pg.click('#k1')
        elif await pg.query_selector('#sh'):
          await pg.click('#sh')
          if 'g4' not in seen: seen.add('g4'); await sh('g4')
          await pg.click('[data-n="3"]')
        elif await pg.query_selector('.pr'):
          L=await pg.evaluate("[...document.querySelectorAll('[data-l]')].map(b=>b.dataset.l)")
          for i,t in enumerate(L):
            await pg.locator(f'[data-l="{t}"]').click(); await pg.locator(f'[data-r="{t}"]').click()
            if i==1: await sh('pairs2',200)
          await pg.wait_for_timeout(1100)
        elif await pg.query_selector('.ar'):
          T=await pg.evaluate(f"(()=>{{const t={it}.t.trim();return /\\s/.test(t)?t.split(/\\s+/):[...t]}})()")
          for i,t in enumerate(T):
            await pg.evaluate("(t)=>[...document.querySelectorAll('.lt:not(.u)')].find(b=>b.dataset.t.toLowerCase()===t.toLowerCase()).click()",t)
            if i==len(T)//2 and 'half' not in seen: seen.add('half'); await sh('half',300)
          await pg.wait_for_timeout(1200)
        elif await pg.query_selector('#ty'): await pg.fill('#ty',await pg.evaluate(it+".t")); await pg.click('#ck'); await pg.wait_for_timeout(1200)
        elif await pg.query_selector('.op'):
          wr=q%bad==0; await pg.evaluate("""(a)=>{const B=[...document.querySelectorAll('.op button')];const i=WDTakror._.S.Q[WDTakror._.S.i].it;const r=B.find(b=>b.dataset.v===String(i.tr)||b.dataset.v===i.t);(a?B.find(b=>b!==r):r).click()}""",wr)
          if wr and 'wrong' not in seen: seen.add('wrong'); await sh('wrong')
          elif 'right' not in seen: seen.add('right'); await sh('right',250)
          await pg.wait_for_timeout(1150)
        g=await pg.query_selector('.ft .an ~ .go')
        if g: await g.click()
        await pg.wait_for_timeout(60)
      return -1
    await pg.click('#rGo'); print('qadamlar',await play()); await sh('finish',2600)
    print(await pg.evaluate("JSON.stringify([srsDueCounts(),srsLogToday()])"))
    # har mashq turini alohida ham ko'ramiz
    for k in range(3):
      await pg.evaluate("WDTakror._.start('extra')"); await play(40,4)
    print('mashqlar',sorted(seen)); await pg.evaluate("(()=>{for(const k in __wdSrs)Object.assign(__wdSrs[k],{st:0,S:0});__wdSrsLog={};__wdSrsCfg.newPerDay=5;WDTakror._.start()})()"); await play(40,3); await sh('newend',1500); await pg.evaluate("(()=>{__wdSrsCfg.mode='flip';WDTakror._.start('one',[srsAll()[2]])})()"); await play(3); await pg.evaluate("__wdSrsCfg.mode='mix'")
    await pg.evaluate("WDTakror._.hub()"); await pg.click('#rMt'); await sh('meteor',2300)
    for i in range(9):
      await pg.wait_for_selector('.me:not(:disabled)'); await pg.evaluate("(i)=>{const u=document.querySelector('#mT').textContent,t=srsAll().find(x=>x.tr===u).t,B=[...document.querySelectorAll('.me')];(i%2?B.find(b=>b.dataset.t!==t):B.find(b=>b.dataset.t===t)).click()}",i); 
      if i==1: await sh('metno',200)
      await pg.wait_for_timeout(1600 if i%2 else 500)
      if await pg.query_selector('#mA'): break
    await sh('metend'); await pg.click('#mB'); await pg.go_back(); await pg.wait_for_timeout(500); print('yopildi',await pg.query_selector('.rx') is None, await pg.evaluate("location.hash"))
    print('saqlandi',await pg.evaluate("Object.keys(JSON.parse(localStorage.worddrop_state_v1).srs||{}).length")); print('xatolar:',er or "yo'q"); await b.close()
try: asyncio.run(main())
finally: srv.kill()
