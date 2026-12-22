# Writing moduli (v2 tizim) QA: python3 scripts/qa/mlwr.py [ph|pc|dk]
import asyncio, sys, subprocess, os, shutil, time, json
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(__file__),'..','..'); FR=os.path.join(ROOT,'fronted')
shutil.copy(os.path.join(os.path.dirname(__file__),'_t_mlwr.html'),os.path.join(FR,'_t_mlwr.html'))
srv=subprocess.Popen([sys.executable,'-m','http.server','8766'],cwd=FR,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
D=json.load(open(os.path.join(FR,'ml-wr','data.v4.json')))
OUT='/tmp/wr'; os.makedirs(OUT,exist_ok=True)
L12="""Dear Mrs Karimova,
Thank you for your email about the timetable. While I understand the reason, I was disappointed, as I work on Saturdays.
I would suggest starting the classes at 2 p.m. in the afternoon.
As for online lessons, I would be very interested on them, and we discussed about it.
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
    # v1 qoralamasini ko'chirishni sinash
    await pg.evaluate("""localStorage.setItem('wd_mlwr_v1',JSON.stringify({dr:{'park:1.1':{txt:'Hey Bekzod,\\nHave you heard? I am upset. They should keep the trees. What do you think?\\nCheers,\\nTimur',at:1}},self:{'park:1.1':3}}))""")
    await pg.evaluate("WDMLWr.open()"); await pg.wait_for_selector('#hNx')
    sh=lambda n,full=True: pg.screenshot(path=f'{OUT}/{mode}_{n}.png',full_page=full)
    await sh('home0')
    async def method_run(t):
      for i in range(5):
        await pg.wait_for_selector('.mth')
        a=D['method'][t][i][2][2]
        if i==1: await sh('method')
        await pg.click(f'.mth .opt[data-j="{a}"]'); await pg.click('#mN')
    await pg.click('#hNx'); await method_run('1.1')
    # 1.1 jarayon
    await pg.wait_for_selector('.stg'); await pg.click('.inmail.find .s[data-i="1"]'); await sh('s1'); await pg.click('#aGo')
    for x in await pg.query_selector_all('.fld textarea'): await x.fill('annoyed, 9-qavat')
    await pg.dispatch_event('.fld textarea','input'); await sh('s2'); await pg.click('#pGo')
    await pg.click('#eSk'); await pg.fill('#eTa',"Hi Jasur,\nHave you seen the email? I'm really annoyed, because I work on Saturdays. They should offer online lessons. What do you think?\nBest,\nAziz"); await pg.dispatch_event('#eTa','input')
    await pg.click('#ePh'); await pg.click('.phbar [data-p]'); await pg.click('#ePh'); await sh('s3'); await pg.click('#eGo')
    for x in await pg.query_selector_all('.rv'): await x.click()
    await sh('s4'); await pg.click('#cGo')
    await pg.click('.mk[data-v="3"]'); await pg.click('#rAI'); await pg.wait_for_selector('.ai .aim'); await pg.click('#rSave'); await sh('s5')
    await pg.click('#nRe'); await pg.wait_for_selector('#eTa'); await pg.fill('#eTa',"Hi Jasur,\nHave you seen the centre's email? I'm really annoyed, as I work on Saturday mornings. I think they should offer online lessons on weekdays. Shall we write to them?\nBest,\nAziz"); await pg.dispatch_event('#eTa','input')
    await pg.click('#eGo'); await pg.click('#cGo'); await pg.click('.mk[data-v="4"]'); await pg.click('#rSave'); await pg.click('#nDf'); await pg.wait_for_selector('.diff'); await sh('diff')
    await pg.click('[data-back]'); await pg.wait_for_selector('#hNx'); await sh('home1')
    # 1.2 hub → yozish
    await pg.click('.tile[data-t="1.2"]'); await sh('hub12us'); await pg.click('[data-tab="nm"]'); await pg.click('#wAn .seg-r'); await pg.click('#wNx'); await sh('hub12nm')
    await pg.click('[data-tab="yz"]'); await pg.click('[data-s="centre"]'); await pg.wait_for_selector('.inmail.find')
    for i in [3,4,5]: await pg.click(f'.inmail.find .s[data-i="{i}"]')
    await pg.click('#aGo'); await pg.click('#pGo'); await pg.click('#eSk'); await pg.fill('#eTa',"Hi Mrs Karimova,\nI'm writing because I am agree that it's bad.\nYours sincerely,\nAziz"); await pg.dispatch_event('#eTa','input'); await pg.click('#eGo'); await sh('s4_12')
    await pg.click('#cB'); await pg.fill('#eTa',L12); await pg.dispatch_event('#eTa','input'); await pg.click('#eGo'); await pg.wait_for_selector('#cAI .ai .aim'); await sh('s4_12ai'); await pg.click('#cGo'); await pg.click('.mk[data-v="4"]'); await pg.click('#rSave'); await pg.click('#nH')
    # Part 2
    await pg.click('.tile[data-t="2"]'); await pg.click('[data-tab="yz"]'); await pg.click('[data-s="bus"]'); await pg.click('[data-c="cond"]'); await pg.click('#aGo')
    await pg.fill('.fld textarea[data-k="st"]','ha, agar transport yaxshi bo\'lsa'); await sh('s2_2'); await pg.click('#pGo')
    await pg.fill('#eTa',"In my view, cars should be banned.\nFor instance, my street.\nAdmittedly it is hard; however, permits help.\nTo sum up, yes."); await pg.dispatch_event('#eTa','input'); await pg.click('#eGo'); await pg.click('#cGo'); await pg.click('.mk[data-v="2"]'); await pg.click('#rSave'); await pg.click('#nH')
    await sh('home2')
    async def run_session():
      n=0
      while not await pg.query_selector('.tr-end') and n<80:
        n+=1
        if await pg.query_selector('.tr-o:not([disabled])'): await pg.click('.tr-o')
        elif await pg.query_selector('#sIn:not([disabled])'):
          await pg.fill('#sIn','in'); await pg.click('#sC')
        if n==3: await sh('tr_card',False)
        await pg.click('#sN')
      await sh('tr_end')
    # Part 2: qo'shimcha savol (muammo-yechim) + g'oya banki
    await pg.click('.tile[data-t="2"]'); await sh('hub2us'); await pg.click('[data-tab="yz"]'); await sh('hub2yz'); await pg.click('[data-s="q_social"]')
    await pg.click('.ideas summary'); await sh('p2_an'); await pg.click('#aGo')
    await pg.click('.ideas summary'); await pg.click('.fld textarea[data-k="r1"]'); await pg.click('[data-idea]'); await sh('p2_plan'); await pg.click('#pGo')
    await pg.fill('#eTa',"In my opinion, schools should teach digital literacy.\nFor instance, my school had a workshop.\nAdmittedly, rules are hard; however, they help.\nTo sum up, education helps."); await pg.dispatch_event('#eTa','input'); await pg.click('#eGo'); await pg.click('#cGo'); await pg.click('.mk[data-v="3"]'); await pg.click('#rSave'); await pg.click('#nH')
    await pg.click('[data-tr="gram"]'); await pg.wait_for_selector('.tr-hero'); await sh('gr_home'); await pg.click('#tGo'); await run_session(); await pg.click('#sB'); await pg.click('[data-u="verb"]'); await sh('gr_unit'); await pg.click('[data-back]'); await pg.click('[data-back]')
    await pg.click('[data-tr="prep"]'); await pg.wait_for_selector('.tr-hero'); await sh('tr_home')
    await pg.click('#tGo'); await run_session(); await pg.click('#sB')
    await pg.click('[data-u="verb"]'); await sh('tr_unit'); await pg.click('#uGo'); await run_session(); await pg.click('#sB'); await pg.click('[data-back]'); await pg.click('[data-back]')
    await sh('before_lex'); await pg.click('[data-tr="lex"]', timeout=5000); await pg.click('#tGo', timeout=5000); await run_session(); await pg.click('#sB'); await pg.click('[data-back]')
    for k in ['clinic','reg','regx','stance','link','upg']:
      await pg.click(f'[data-d="{k}"]'); await pg.wait_for_selector('.dc',timeout=5000)
      while not await pg.query_selector('.dend'):
        await pg.click('.tk' if k=='clinic' else '.opt'); await pg.click('#dN')
      await pg.click('#dH')
    await pg.click('#wMock'); await pg.click('[data-s="lift"]'); await pg.wait_for_selector('#mTa')
    await pg.fill('#mTa',"Hi Malika,\nDid you see the note? I'm worried. They should help older people. Are you in?\nBest,\nDilnoza"); await pg.dispatch_event('#mTa','input')
    await sh('mock1'); await pg.click('#mGo'); await pg.wait_for_selector('#mTa'); await sh('mock2'); await pg.click('#mGo'); await pg.wait_for_selector('#mTa')
    await pg.fill('#mTa',"I believe small companies are better."); await pg.dispatch_event('#mTa','input'); await pg.click('#mGo'); await pg.wait_for_selector('#mTot')
    for t in ['1.1','1.2','2']: await pg.click(f'[data-rt="{t}"]'); await pg.click(f'#mx{t.replace(".","")} .mk[data-v="3"]')
    await pg.click('#mAI'); await pg.wait_for_selector('#mOut .ai .aim'); await pg.click('#mOut [data-bv="p"]'); await sh('mockres'); await pg.click('[data-back]'); await pg.click('[data-back]')
    if await pg.query_selector('#hAll'): await pg.click('#hAll'); await sh('portfolio'); await pg.click('[data-back]')
    for b_ in ['#wFmt','#wRub']: await pg.click(b_); await pg.click('[data-back]')
    await sh('home3')
    st=await pg.evaluate("JSON.parse(localStorage.getItem('wd_mlwr_v1'))")
    print('works:',len(st['works']),'method:',st.get('method'),'mock:',list(st.get('mock',{}).keys()))
    await pg.evaluate("WDMLWr.close()"); await b.close()
  print(mode,'XATOLAR:', errs or "yo'q")
try: asyncio.run(main(sys.argv[1] if len(sys.argv)>1 else 'ph'))
finally:
  srv.terminate(); os.remove(os.path.join(FR,'_t_mlwr.html'))
