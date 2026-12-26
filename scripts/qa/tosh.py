# «Tosh» (asosiy takrorlash) QA, haqiqiy app.html ichida: python3 scripts/qa/tosh.py [ph|sm|ls|pc]  → /tmp/ts
import asyncio, sys, subprocess, os, time
from playwright.async_api import async_playwright
FR=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','fronted'); OUT='/tmp/ts'; os.makedirs(OUT,exist_ok=True)
m=sys.argv[1] if len(sys.argv)>1 else 'ph'; w,h,s={'ph':(390,800,2),'sm':(360,600,2),'ls':(800,360,2),'pc':(1280,800,1)}[m]; PORT={'ph':8781,'sm':8782,'ls':8783,'pc':8784}[m]
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT)],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SEED="""async(n)=>{const G=(await (await fetch('ml-wr/dict.v1.json')).json()).w;const D=864e5,N=Date.now();window.__wdSrs={};const L=WORD_CATS.flatMap(c=>c.words).filter(w=>w.term&&w.tr).concat(Object.keys(G).filter((k,i)=>i%31===0&&k.length>4).map(k=>({term:k,tr:G[k].split(';')[0],ex:''}))).slice(0,n);L.forEach((w,i)=>{srsAdd(w.term,w.tr,{ipa:w.ipa,ex:w.ex});const it=__wdSrs[w.term.toLowerCase()];it.ts=N-1e6+i;const k=i%7;if(i<n-6){const S=[2,5,12,30,3,8,60][k];Object.assign(it,{st:2,S,D:5,reps:3+k,ok:3,lapses:k===4?3:0,last:N-S*D*(k<2?1.2:.4),due:k<2?N-1000:N+S*D*.6});}});for(let d=0;d<20;d++){const x=new Date();x.setDate(x.getDate()-d);if(d%5!==4)__wdSrsLog[srsDayKey(x)]={r:8+d%9*3,c:7+d%9*2,n:2,t:90};}return srsDueCounts();}"""
async def main():
  er=[]; n=0; seen=set()
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']); c=await b.new_context(viewport=dict(width=w,height=h),device_scale_factor=s,has_touch=w<900); pg=await c.new_page(); pg.set_default_timeout(5000)
    pg.on('pageerror',lambda e:(er.append(str(e)[:200]),print('ERR',str(e)[:300])))
    WX='{"properties":{"timeseries":[{"time":"2020-01-01T00:00:00Z","data":{"instant":{"details":{"air_temperature":-4,"cloud_area_fraction":80,"wind_speed":3}},"next_1_hours":{"summary":{"symbol_code":"snow"},"details":{"precipitation_amount":0.6}}}}]}}'
    await c.route('**/api.met.no/**',lambda r:r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=WX)); await c.route('**/*supabase*/**',lambda r:r.abort()); await c.route('**/onboarding.html*',lambda r:r.fulfill(status=204,body=''))
    await pg.add_init_script("localStorage.setItem('wd_onb_done_v3','1');if(!localStorage.wd_profile_v3)localStorage.setItem('wd_profile_v3',JSON.stringify({done:true,name:{firstName:'Test'},goal:{value:'exam'},level:{value:'b1'},daily:{value:15}}))")
    bad404=[]; pg.on('response',lambda r:bad404.append(r.url) if r.status>=400 and 'localhost' in r.url else None)
    async def sh(k,d=700):
      nonlocal n; n+=1; await pg.wait_for_timeout(d); await pg.screenshot(path=f'{OUT}/{m}_{n:02d}_{k}.png')
      o=await pg.evaluate("""(()=>{const R=document.querySelector('.ts');if(!R)return[];const f=R.matches('.hub,.ses');return [...R.querySelectorAll('button,.bub,.in,.sl,.mtr,.st,.ans,figcaption')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left<-1||(f&&r.bottom>innerHeight+1&&!e.closest('.bx')))}).slice(0,3).map(e=>e.className+'|'+e.textContent.slice(0,20))})()""")
      cl=await pg.evaluate("(()=>{const R=document.querySelector('.ts');if(!R)return[];const E=[...R.querySelectorAll('*')],o=new Set();for(const S of document.styleSheets){let L;try{L=S.cssRules}catch(e){continue}for(const r of L){const q=r.selectorText;if(!q||/\\.ts\\b/.test(q)||!/[.#]/.test(q))continue;try{if(E.some(e=>e.matches(q)))o.add(q.slice(0,60)+' '+r.style.cssText.slice(0,60))}catch(e){}}}return[...o]})()")
      for z in cl:
        if z not in seen: seen.add(z); print('BEGONA USLUB',k,z)
      sc=await pg.evaluate("(()=>{const e=document.querySelector('.ts.ses .pan');return e?e.scrollHeight-e.clientHeight:0})()")
      if o: print('CHIQIB KETGAN',k,o); er.append(k)
      if sc>1: print('aylanadi',k,sc)
    async def comic(tag=None):
      for i in range(9):
        if await pg.query_selector('[data-k]:not(canvas)'): await sh('choice'); await pg.click('.sb [data-k]')
        x=await pg.query_selector('#cN')
        if not x: return
        if tag and i==0: await sh(tag+'_a')
        if tag and i==2: await sh(tag+'_c',900)
        await pg.wait_for_timeout(120); x=await pg.query_selector('#cN'); 
        if x: await x.click()
    async def play(lim=90,bad=6):
      q=0
      while q<lim:
        q+=1; e=await pg.evaluate("(()=>{const S=WDTosh._.S;if(!S)return null;const e=S.Q[S.i];return e?{m:e.m,t:e.it.t,tr:String(e.it.tr),i:S.i}:null})()")
        if not e: return q
        if e['m'] not in seen: seen.add(e['m']); await sh('q_'+e['m'])
        wr=q%bad==0
        if e['m']=='meet': await pg.click('#nx')
        elif e['m']=='flip': await pg.click('#sh'); await pg.click('[data-n="3"]')
        elif e['m'] in('let','hear','mor'):
          if wr:
            try: await pg.click('#dk')
            except Exception: await sh('STUCK'); print(await pg.evaluate("document.querySelector('.pan').outerHTML")); raise
          else:
            T=await pg.evaluate("t=>WDTosh._.S.Q[WDTosh._.S.i].m==='mor'?WDTosh._.mor(WDTosh._.S.Q[WDTosh._.S.i].it).map(m=>m[0]):/\\s/.test(t)?t.split(/\\s+/):[...t]",e['t'].strip())
            for i,t in enumerate(T):
              await pg.evaluate("t=>[...document.querySelectorAll('.pl button:not(.u)')].find(b=>b.dataset.t.toLowerCase()===t.toLowerCase()).click()",t)
              if i==len(T)//2 and 'half' not in seen: seen.add('half'); await sh('half',250)
        elif e['m'] in('type','gapt'): await pg.fill('.ty input',(e['t'][:-1]+'zz' if q%2 else 'zzz') if wr else e['t']); await pg.click('.ty .go')
        else: await pg.evaluate("([a,t,r])=>{const B=[...document.querySelectorAll('.op button')],g=B.find(b=>b.textContent===r||b.textContent===t);(a?B.find(b=>b!==g):g).click()}",[wr,e['t'],e['tr']])
        if wr and ('w_'+e['m']) not in seen: seen.add('w_'+e['m']); await sh('wrong_'+e['m'],500)
        elif 'right' not in seen: seen.add('right'); await sh('right',350)
        for _ in range(30):
          x=await pg.query_selector('.ans ~ #nx')
          if x: await x.click(); break
          if await pg.evaluate("i=>{const S=WDTosh._.S;return !S||S.i!==i}",e['i']): break
          await pg.wait_for_timeout(120)
    await pg.goto(f'http://localhost:{PORT}/app.html',wait_until='domcontentloaded'); await pg.wait_for_timeout(5500)
    await pg.add_style_tag(content='.ptz,#welcome,#modal-root{display:none!important}')
    await pg.evaluate("window.__wdSrs={};__wdTosh=undefined;__wdOpenSrs()"); await pg.wait_for_selector('.ts figure'); await comic('start'); await sh('empty'); await pg.click('#hG'); await play(); await sh('fin'); await pg.click('#fN'); await comic('dog'); await sh('hub_dog'); await pg.click('#hX'); await pg.wait_for_timeout(300)
    print(await pg.evaluate(SEED,46)); await pg.evaluate("Object.assign(__wdTosh,{m:2300,b:13,inv:['dog','lamp'],wg:0,g:1,at:Date.now()});__wdCoins=500;renderHome()"); await sh('home',2600)
    await pg.click('#srsHero'); await pg.wait_for_selector('#hG'); await sh('hub',900)
    await pg.evaluate("delete __wdTosh.shi"); await pg.click('#hC'); await sh('dokon_intro',900)
    for _ in range(4): await pg.click('#cN'); await pg.wait_for_timeout(350)
    await sh('dokon',900); await pg.click('[data-t=ups]'); await pg.click('[data-g=boots]'); await sh('lager',300); await pg.click('#bB'); await sh('bought',300); await pg.click('[data-t=wr]'); await pg.click('[data-g=doppi]'); await sh('kiyim',500); await pg.click('#bB'); await sh('kiyildi',500); await pg.click('[data-b]')
    await pg.click('#hS'); await sh('story'); await pg.click('.bl button'); await sh('again'); await pg.click('[data-b]'); await pg.click('[data-b]')
    await pg.click('#hW'); await sh('list'); await pg.locator('.rw').first.click(); await sh('word'); await pg.click('[data-x]'); await pg.click('#wC'); await sh('cfg'); await pg.click('[data-b]'); await pg.click('[data-b]')
    await pg.click('#hG'); await sh('routes'); await pg.locator('.rt').nth(1).click(); await play(bad=5); await sh('fin2'); await pg.click('#fN'); await comic('enc'); await pg.wait_for_selector('#hG')
    await pg.evaluate("Object.assign(__wdTosh,{m:2399,b:13});WDTosh._.gate()"); await sh('gate'); await pg.click('#gG'); await play(bad=99); await comic('desert'); await sh('hub_desert')
    for m0,b0,nm in [(4500,22,'snow'),(7000,31,'cloud'),(8700,38,'down')]:
      await pg.evaluate("([m,b])=>{Object.assign(__wdTosh,{m,b,g:5,inv:['dog','lamp','notebook','vera']});WDTosh._.hub()}",[m0,b0]); await sh('hub_'+nm,2600)
    await pg.evaluate("WDTosh._.beat(WDTosh._.D.b.find(b=>b.id==='summit'))"); await comic('summit'); await pg.evaluate("WDTosh._.lager()"); await sh('lager2')
    # odamlar
    async def talk():
      if await pg.query_selector('#cN'): await comic()
    await pg.evaluate("(()=>{const d=new Date();for(let i=0;i<14;i++){const x=new Date(d);x.setDate(d.getDate()-i);__wdSrsLog[srsDayKey(x)]={r:12,c:i<7?11:8,n:1,t:60}}})()")
    for k in ['arsen','viktor','mila','nino','leoteo','remi']:
      ok=await pg.evaluate("k=>{Object.assign(__wdTosh,{m:3000,b:16,g:2,ses:9,vd:0,vc:null,pp:{}});for(const z of WDTosh._.KP)WDTosh._.PQ(z).at=z===k?0:Date.now();WDTosh._.hub();return __wdTosh.vc&&__wdTosh.vc.k}",k); await sh('kim_'+k+'_hub',1500)
      if ok!=k: print('KELMADI',k,ok); er.append(k); continue
      await pg.click('#hV'); await sh('kim_'+k+'_i'); await comic(); await sh('kim_'+k+'_task'); await pg.click('#vG')
      if k=='mila':
        for i in range(3):
          await sh('mila_xat') if i==1 else None
          await pg.evaluate("i=>{const w=__wdSrs[__wdTosh.vc.w[i].toLowerCase()].t;[...document.querySelectorAll('.fo button')].find(b=>b.textContent===w).click()}",i); await pg.wait_for_timeout(1300)
        await sh('mila_oxir'); await pg.click('#xN')
      elif k=='nino':
        await sh('nino_soz')
        for i in range(3): await pg.fill('.ta','Eshakka minib ketayotgan qoshiq'); await pg.click('#lG'); await pg.wait_for_timeout(200)
        await play(bad=99)
      elif k=='leoteo': await sh('leoteo_savol'); await play(bad=5)
      elif k!='remi': await play(bad=99 if k=='viktor' else 3)
      await pg.wait_for_selector('#vN'); await sh('kim_'+k+'_done',1200); await pg.click('#vN'); await pg.wait_for_selector('#hG')
    await pg.evaluate("(()=>{__wdTosh.pp.arsen.n=3;__wdTosh.pp.arsen.s=1;__wdTosh.pp.mila.n=2;for(const z of WDTosh._.KP)WDTosh._.PQ(z).n=WDTosh._.PQ(z).n||1})()"); await pg.click('#hS'); await sh('hikoya_odam'); await pg.click('[data-pk=arsen]'); await sh('arsen_sahifa'); await pg.click('.ts [data-s="0"]'); await sh('arsen_hikoya',1500); await pg.click('[data-b]'); await pg.click('[data-b]'); await pg.click('[data-pk=mila]'); await sh('mila_sahifa'); await pg.click('[data-l="0"]'); await sh('mila_qayta')
    await pg.evaluate("WDTosh._.hub()"); f=await pg.evaluate("new Promise(r=>{let n=0,a=performance.now();const f=()=>{n++;performance.now()-a>2500?r([Math.round(n/2.5),WDTosh._.q]):requestAnimationFrame(f)};f()})"); print('fps, sifat',f)
    print('404:',sorted(set(bad404))[:6]); await b.close()
  print('XATO',er); 
PG=[None]
try: asyncio.run(main())
finally: srv.kill()
