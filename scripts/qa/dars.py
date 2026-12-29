# «Darslar» QA, haqiqiy app.html ichida: python3 scripts/qa/dars.py [ph|sm|pc] [2|3|4|5|6]  → /tmp/dr  (2 — xarita, 3 — Viktorning daftari)
import asyncio, sys, os, re, threading, http.server
from playwright.async_api import async_playwright
FR=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','fronted'); OUT='/tmp/dr'; os.makedirs(OUT,exist_ok=True)
m=sys.argv[1] if len(sys.argv)>1 else 'ph'; N=int(sys.argv[2]) if len(sys.argv)>2 else 1; w,h,s={'ph':(390,800,2),'sm':(360,600,2),'pc':(1280,800,1)}[m]; PORT={'ph':8791,'sm':8792,'pc':8793}[m]
class H(http.server.SimpleHTTPRequestHandler):   # video uchun Range
  def __init__(z,*a): super().__init__(*a,directory=FR)
  def log_message(z,*a): pass
  def do_GET(z):
    r=re.match(r'bytes=(\d+)-(\d*)',z.headers.get('Range') or ''); p=z.translate_path(z.path)
    if not r or not os.path.isfile(p):
      try: return super().do_GET()
      except (BrokenPipeError,ConnectionResetError): return
    n=os.path.getsize(p); a=int(r[1]); b=min(int(r[2] or n-1),n-1); z.send_response(206); z.send_header('Content-Type',z.guess_type(p)); z.send_header('Accept-Ranges','bytes'); z.send_header('Content-Range',f'bytes {a}-{b}/{n}'); z.send_header('Content-Length',str(b-a+1)); z.end_headers()
    try:
      with open(p,'rb') as f: f.seek(a); [z.wfile.write(f.read(min(65536,b+1-i))) for i in range(a,b+1,65536)]
    except (BrokenPipeError,ConnectionResetError): pass
srv=http.server.ThreadingHTTPServer(('',PORT),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
  er=[]; n=0
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']); c=await b.new_context(viewport=dict(width=w,height=h),device_scale_factor=s,has_touch=w<900); g=await c.new_page(); g.set_default_timeout(9000)
    g.on('pageerror',lambda e:(er.append(str(e)[:200]),print('ERR',str(e)[:300]))); g.on('response',lambda r:(er.append(r.url),print('404',r.url)) if r.status>=400 and 'localhost' in r.url and 'cdn-cgi' not in r.url and 'gk7x' not in r.url else None)
    await c.route('**/*supabase*/**',lambda r:r.abort()); await c.route('**/onboarding.html*',lambda r:r.fulfill(status=204,body=''))
    await g.add_init_script("localStorage.setItem('wd_onb_done_v3','1');if(!localStorage.wd_profile_v3)localStorage.setItem('wd_profile_v3',JSON.stringify({done:true,name:{firstName:'Test'},goal:{value:'exam'},level:{value:'b1'},daily:{value:15}}))")
    async def sh(k,d=600):
      nonlocal n; n+=1; await g.wait_for_timeout(d); await g.screenshot(path=f'{OUT}/{m}{N if N>1 else ""}_{n:02d}_{k}.png')
      o=await g.evaluate("""(()=>{const R=document.querySelector('.dr');if(!R)return[];const f=R.matches('.exr,.vid');return [...R.querySelectorAll('button,.bb,.sn,.uz,.an,.go,h1,small')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.st')&&!e.closest('.su-w')&&(r.right>innerWidth+1||r.left<-1||(f&&r.bottom>innerHeight+1))}).slice(0,3).map(e=>e.className+'|'+e.textContent.slice(0,24))})()""")
      sm=await g.evaluate("(()=>{const R=document.querySelector('.dr');if(!R)return[];return [...R.querySelectorAll('button,[role=button]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<34)}).slice(0,3).map(e=>e.className+'|'+e.textContent.slice(0,20)+'|'+Math.round(e.getBoundingClientRect().height))})()")
      if o: print('CHIQIB KETGAN',k,o); er.append(k)
      if sm: print('kichik tugma',k,sm)
    await g.goto(f'http://localhost:{PORT}/app.html',wait_until='domcontentloaded'); await g.wait_for_timeout(5500); await g.add_style_tag(content='.ptz,#welcome,#modal-root{display:none!important}')
    await g.evaluate("document.querySelector('#darsHome').scrollIntoView({block:'center'})"); await sh('home'); await g.click('#darsHome'); await g.wait_for_selector('.ls'); await sh('royxat'); o=await g.evaluate("[...document.querySelectorAll('.ls b')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)"); er+=['javon '+x for x in o]; await g.click(f'[data-l="{N}"]'); await g.wait_for_selector('#pv'); await sh('dars',900); await g.evaluate("document.querySelector('.dr').scrollTop=1e4"); await sh('qoidalar'); await g.evaluate("document.querySelector('.dr').scrollTop=0")
    await g.click('#ct'); await g.wait_for_timeout(2500); print('video',await g.evaluate("(()=>{const v=document.querySelector('.dr video');return [v.currentTime,v.videoWidth,v.paused]})()")); await sh('video',300)
    await g.evaluate("document.querySelector('.dr video').currentTime=WDDars._.L.len-2"); await g.wait_for_selector('.ve',timeout=9000); await sh('video_oxiri',300); print('holat',await g.evaluate("JSON.stringify(__wdDars)")); await g.click('#e1')
    # 1-mashq
    if N==3:
      for i in range(8):
        await g.wait_for_selector('.sb'); q=await g.evaluate("(()=>{const z=WDDars._.Z,q=z.Q[z.j];return [q[4],q[5].match(/\\{(.*?)\\}/)[1],q[6],q[2]]})()"); w0=q[1]; c=q[0] if i!=1 else 1-q[0]
        if i<3 or m=='sm': await sh(f'daftar{i}',650)
        await g.click(f'.sb [data-c="{c}"]'); await g.wait_for_selector('.mb .sn')
        if i<3: await sh(f'daftar{i}_soz',400)
        await g.click(f'.pt [data-w="{w0 if i!=2 else [x for x in q[2] if x!=w0][0]}"]'); await g.wait_for_selector('#fn')
        if i<3: await sh(f'daftar{i}_javob',500)
        await g.click('#fn'); await g.wait_for_timeout(60)
    if N==4:
      for i in range(4):
        for j in range(4):
          await g.wait_for_function("j=>document.querySelectorAll('.hj-dl .k').length===j&&document.querySelector('.hj-dt .pt')",arg=j); w0=await g.evaluate("([i,j])=>WDDars._.L.cd[i][4][j][3].match(/\\{(.*?)\\}/)[1]",[i,j])
          if j==0 or (i==3 and m=='sm'): await sh(f'hujjat{i}_{j}',300)
          if j==1 and i in (0,2): await g.evaluate("w=>[...document.querySelectorAll('.pt button')].find(b=>b.dataset.w!==w).click()",w0); await sh(f'hujjat{i}_xato',300)
          await g.click(f'.pt [data-w="{w0}"]')
        await g.wait_for_selector('.hj-dm'); await sh(f'hujjat{i}_muhr',500); await g.click('#fn')
    if N==5:
      for i in range(8):
        await g.wait_for_selector('.ra-st'); w0=await g.evaluate("i=>WDDars._.L.ef[i][4].match(/\\{(.*?)\\}/)[1]",i)
        if i in (0,3,6,7) or m=='sm': await sh(f'efir{i}',650)
        await g.evaluate("([w,x])=>[...document.querySelectorAll('.pt button')].find(b=>x?b.dataset.w!==w:b.dataset.w===w).click()",[w0,i==1]); await g.wait_for_selector('#fn')
        if i in (0,1,3,7): await sh(f'efir{i}_javob',1300)
        await g.click('#fn'); await g.wait_for_timeout(60)
    if N==6:
      for i in range(8):
        await g.wait_for_selector('.kv-st'); W=await g.evaluate("i=>[...WDDars._.L.lv[i][2].matchAll(/\\{(.*?)\\}/g)].map(m=>m[1])",i)
        if i in (0,2,4) or m=='sm': await sh(f'kam{i}',650)
        for k,wd in enumerate(W):
          bad=i==1 and k==0; await g.evaluate("([w,x])=>[...document.querySelectorAll('.pt button')].find(b=>x?b.dataset.w!==w:b.dataset.w===w).click()",[wd,bad])
          if k==0:
            await g.wait_for_timeout(1100 if bad else 450)
            if i in (0,2): await sh(f'kam{i}_2',100)
        await g.wait_for_selector('#fn')
        if i in (0,1,4,7): await sh(f'kam{i}_javob',1300)
        await g.click('#fn'); await g.wait_for_timeout(60)
    if N==7:
      for i in range(8):
        await g.wait_for_selector('.iz-st'); W=await g.evaluate("i=>[...WDDars._.L.iz[i][3].matchAll(/\\{(.*?)\\}/g)].map(m=>m[1])",i)
        if i in (0,2,4) or m=='sm': await sh(f'iz{i}',650)
        for k,wd in enumerate(W):
          bad=i==1 and k==0; await g.evaluate("([w,x])=>[...document.querySelectorAll('.pt button')].find(b=>x?b.dataset.w!==w:b.dataset.w===w).click()",[wd,bad])
          if k==0:
            await g.wait_for_timeout(1100 if bad else 450)
            if i in (0,2): await sh(f'iz{i}_2',100)
        await g.wait_for_selector('#fn')
        if i in (0,1,4,7): await sh(f'iz{i}_javob',1300)
        await g.click('#fn'); await g.wait_for_timeout(60)
    if N==8:
      for i in range(8):
        await g.wait_for_selector('.su-h'); W=await g.evaluate("i=>[...WDDars._.L.su[i][4].matchAll(/\\{(.*?)\\}/g)].map(m=>m[1])",i); who=await g.evaluate("i=>WDDars._.L.su[i][1]",i)
        # to'g'ri odam ustini boshqasi yopmaganmi va u ko'rinadigan joyga suriladimi
        T=await g.evaluate("k=>{const s=document.querySelector('.su-sc'),b=document.querySelector(`.su-h[data-k=${k}]`);s.scrollLeft=b.offsetLeft+b.offsetWidth/2-s.clientWidth/2;const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [e&&e.dataset.k,Math.round(r.width),Math.round(r.height)]}",who); print('nishon',who,T)
        if T[0]!=who: er.append('nishon '+who)
        if i==0:   # sichqoncha bilan sudrash va g'ildirak
          B=await g.evaluate("(()=>{const s=document.querySelector('.su-sc'),r=s.getBoundingClientRect();s.scrollLeft=0;return [r.x+r.width*.75,r.y+r.height*.3]})()"); await g.mouse.move(*B); await g.mouse.down(); await g.mouse.move(B[0]-60,B[1],steps=4); await g.mouse.move(B[0]-150,B[1],steps=4); await g.mouse.up(); a=await g.evaluate("document.querySelector('.su-sc').scrollLeft"); await g.mouse.wheel(0,80); await g.wait_for_timeout(300); print('surish',a,await g.evaluate("[document.querySelector('.su-sc').scrollLeft,document.querySelectorAll('.lb').length]"))
        if i in (0,1,4) or m=='sm': await sh(f'surat{i}',500)
        if i==1:
          for k in ('hero','otto'): await g.evaluate("k=>document.querySelector(`.su-h[data-k=${k}]`).click()",k)
          await sh('surat1_xato',700)
        await g.evaluate("k=>document.querySelector(`.su-h[data-k=${k}]`).click()",who); await g.wait_for_selector('.pt')
        await sh(f'surat{i}_topildi',500)
        for k,wd in enumerate(W):
          bad=i==1 and k==0; await g.evaluate("([w,x])=>[...document.querySelectorAll('.pt button')].find(b=>x?b.dataset.w!==w:b.dataset.w===w).click()",[wd,bad])
          if k==0: await g.wait_for_timeout(1100 if bad else 450)
        await g.wait_for_selector('#fn')
        if i in (0,1,4,7): await sh(f'surat{i}_javob',1300)
        await g.click('#fn'); await g.wait_for_timeout(60)
    if N==2:
      for i in range(8):
        await g.wait_for_selector('.ht'); await g.wait_for_timeout(1100); ok=await g.evaluate("(()=>{const z=WDDars._.Z;return z.Q[z.j][3]})()"); B=await g.evaluate("[...document.querySelectorAll('.ht')].map(b=>b.dataset.s)"); bad=[b for b in B if b not in ok]
        if not any(o in B for o in ok): print('NUQTA KO`RINMAYDI',ok,B); er.append('nuqta')
        # haqiqiy bosish: to'g'ri nuqta ustini boshqasi yopmaganmi
        T=await g.evaluate("k=>{const b=[...document.querySelectorAll('.ht')].find(b=>k.includes(b.dataset.s)),r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e&&e.dataset.s}",ok)
        if T not in ok: print('YOPILGAN',ok,T); er.append('yopilgan')
        if i<3: await sh(f'xarita{i}',100)
        if i==0 and bad: await g.evaluate("k=>document.querySelector(`.ht[data-s=${k}]`).click()",bad[0]); await sh('xarita_xato',300)
        await g.evaluate("k=>[...document.querySelectorAll('.ht')].find(b=>k.includes(b.dataset.s)).click()",ok); await g.wait_for_selector('.pt')
        if i<2: await sh(f'xarita{i}_artikl',500)
        w0=await g.evaluate("(()=>{const z=WDDars._.Z;return z.Q[z.j][2].match(/\\{(.*?)\\}/)[1]})()"); await g.click(f'.pt [data-w="{w0 if i!=1 else ("a")}"]'); await g.wait_for_selector('#fn')
        if i<2: await sh(f'xarita{i}_javob',500)
        await g.click('#fn'); await g.wait_for_timeout(60)
    for i in range(0 if N>1 else 8):
      await g.wait_for_selector('.ht'); 
      if i in (0,4,6,7): await sh(f'tosh{i}',300)
      ok=await g.evaluate("(()=>{const z=WDDars._.Z,o=WDDars._.L.f[z.Q[z.j]][4];return o.ok[0]})()"); lab='Quyosh' if ok=='sun' else f'{ok+1}-tosh'
      if i==1: lab='1-tosh' if ok!=0 else '2-tosh'
      await g.evaluate("l=>[...document.querySelectorAll('.ht')].find(b=>b.getAttribute('aria-label')===l).click()",lab); await g.wait_for_selector('#fn'); 
      if i in (0,1,4,6): await sh(f'tosh{i}_javob',700)
      if i==1: await g.click('#fv'); await g.wait_for_timeout(2000); await sh('klip'); await g.click('[data-b]'); continue
      await g.click('#fn')
    await sh('natija',900); await g.click('#r1')
    i=0
    while await g.query_selector('.pt') or await g.query_selector('#fn'):
      w0=await g.evaluate("(()=>{const z=WDDars._.Z,q=z.Q[z.j];return q[1][0].match(/\\{(.*?)\\}/)[1]})()"); B=await g.evaluate("[...document.querySelectorAll('.pt button')].map(b=>b.dataset.w)")
      if i in (0,3): await sh(f'bosh{i}',300)
      x=w0 if i%4!=1 else [q for q in B if q!=w0][0]; await g.click(f'.pt [data-w="{x}"]'); await g.wait_for_selector('#fn')
      if i in (0,1): await sh(f'bosh{i}_javob',500)
      await g.click('#fn'); await g.wait_for_timeout(80); i+=1
    print('savollar',i); await sh('natija2',700); await g.evaluate("WDDars._.run(2)"); await g.wait_for_selector('.tb')
    for i in range(8):
      if i==0: await sh('xato0')
      await g.evaluate("i=>{const B=[...document.querySelectorAll('.tb')];(i===1&&B.find(b=>!b.dataset.x)||B.find(b=>b.dataset.x)).click()}",i); await g.wait_for_selector('#fn')
      if i<2: await sh(f'xato{i}_javob',500)
      await g.click('#fn'); await g.wait_for_timeout(60)
    await sh('natija3',500); await g.evaluate("WDDars._.run(3)")
    for i in range(10):
      await g.wait_for_selector('.pt:not([hidden])'); W=await g.evaluate("[...WDDars._.L.y[WDDars._.Z.Q[WDDars._.Z.j]][0].matchAll(/\\{(.*?)\\}/g)].map(m=>m[1])")
      if i in (0,5): await sh(f'hikoya{i}')
      for j,x in enumerate(W):
        if i==1 and j==1 and N>2: await sh('hikoya_ikki')
        if i==(5 if N>2 else 2) and j==(0 if N>2 else 1): await g.evaluate("x=>[...document.querySelectorAll('.pt button')].find(b=>b.dataset.w!==x).click()",x); await sh('hikoya_xato',400)
        await g.click(f'.pt [data-w="{x}"]'); await g.wait_for_timeout(120)
      if i==2: await sh('hikoya_toldi')
      await g.click('#fn')
    await sh('yakun',1200); print('holat',await g.evaluate("JSON.stringify(__wdDars)")); await g.click('#r1'); await sh('dars_tugadi',700)
    await g.evaluate(f"Object.values(__wdDars.l[{N}].r).forEach(r=>r.d=1);WDDars._.lesson({N})"); await sh('takror_vaqti'); await g.click('#ct'); await sh('takror'); await g.click('[data-b]'); await g.click('[data-b]'); await g.click('[data-b]'); await g.wait_for_timeout(500); print('yopildi',await g.evaluate("[!document.querySelector('.dr'),location.hash,document.body.className]")); await g.evaluate("document.querySelector('#darsHome').scrollIntoView({block:'center'})"); await sh('home2')
    await g.wait_for_timeout(400); await g.reload(wait_until='domcontentloaded'); await g.wait_for_timeout(5000); print('saqlandi',await g.evaluate("n=>Object.keys(((window.__wdDars||{}).l||{})[n].r).length",N))
    await b.close(); print('XATO',er)
asyncio.run(main())
