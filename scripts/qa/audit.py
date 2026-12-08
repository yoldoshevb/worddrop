# O'lchovli audit: kichik bosish maydonlari (<44px), mayda matn (<12px), kontrast (<4.5 yoki katta matnda <3), gorizontal toshish, JS xatolar.
import asyncio, json, sys
from playwright.async_api import async_playwright
B='http://localhost:8790'
PAGES=['/','/app/','/learn/','/learn/lesson/?id=lin1','/learn/lesson/?id=rw-nonen','/learn/?t=rw','/practice/','/progress/','/login/','/profile/','/calculator/','/calculator/?q=6x%5E2%2Bx-2%3D0','/calculator/?q=x%5E2-x-6%3E%3D0','/calculator/?q=2x%2B3y%3D12%3B%204x-y%3D10','/calculator/?q=(x%5E2-4)%2F(x-2)','/mock/','/draw/','/s/?c=Ab3dE5fG']
SHARE={'kind':'test','author':'Bexruz','views':3,'n':5,'ok':3,'counts':[3,2,0,0],'data':{'v':1,'measure':True,'q':"To'g'ri burchakli uchburchakning katetlari 6 va 8. Gipotenuzani toping.",'opts':['10','12','14','$2\\sqrt{7}$'],'items':[{'t':'poly','p':[[96,96],[96,240],[288,240]],'right':[1],'col':'#12172B','w':2.8,'fill':'#C7D7FE'}]}}
async def rpc(route):
    u=route.request.url
    if 'sat_share_get' in u: await route.fulfill(status=200,content_type='application/json',body=json.dumps(SHARE))
    else: await route.continue_()
JS=r"""()=>{
 const W=document.documentElement.clientWidth, out={tap:[],small:[],contrast:[],over:document.documentElement.scrollWidth>W?document.documentElement.scrollWidth:0};
 const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const [r,g,b,a]=m.map(Number);if(a!==undefined&&a<0.5)return null;const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
 const bgOf=e=>{while(e){const gi=getComputedStyle(e).backgroundImage;if(gi&&gi.includes('gradient')){const g=gi.match(/rgba?\([^)]*\)/);if(g)return g[0]}const c=getComputedStyle(e).backgroundColor;const m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>0.5))return c;e=e.parentElement}return 'rgb(250,251,254)'};
 const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&r.bottom>0};
 const name=e=>(e.tagName.toLowerCase()+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).split(' ')[0]+' "'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,28)+'"');
 document.querySelectorAll('a,button,input,select,[role=tab],[role=radio]').forEach(e=>{if(!vis(e)||e.closest('.katex')||e.closest('.wdc')||(e.tagName==='A'&&e.closest('p')))return;const r=e.getBoundingClientRect();if(r.height<44&&r.width<44||r.height<36){out.tap.push(name(e)+' '+Math.round(r.width)+'x'+Math.round(r.height))}});
 const seen=new Set();
 document.querySelectorAll('body *').forEach(e=>{if(!vis(e)||e.closest('.katex')||e.closest('svg')||e.closest('.wdc')||e.closest('[role=img],[aria-hidden=true]'))return;const t=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).length;if(!t)return;const s=getComputedStyle(e);const fs=parseFloat(s.fontSize);if(fs<12)out.small.push(name(e)+' '+fs+'px');
   const L1=lum(s.color),L2=lum(bgOf(e));if(L1==null||L2==null)return;const cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);const big=fs>=24||(fs>=18.66&&+s.fontWeight>=700);if(cr<(big?3:4.5)){const k=name(e);if(!seen.has(k)){seen.add(k);out.contrast.push(k+' '+cr.toFixed(2))}}});
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); res={}
        for (w,h) in [(360,740),(390,844),(768,1024),(1440,900)]:
            pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]; await pg.route('**/rest/v1/rpc/**', rpc)
            pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
            for path in PAGES:
                await pg.goto(B+path); await pg.wait_for_timeout(3200 if 'q=' in path else 1300)
                r=await pg.evaluate(JS); r['err']=errs[:]; errs.clear()
                res[f'{w} {path}']=r
            await pg.close()
        await b.close()
    tot={'tap':0,'small':0,'contrast':0,'over':0,'err':0}
    for k,v in res.items():
        for m in tot: tot[m]+= (len(v[m]) if isinstance(v[m],list) else (1 if v[m] else 0))
        if any(v[m] for m in tot): print(k, json.dumps({m:v[m][:8] if isinstance(v[m],list) else v[m] for m in tot if v[m]},ensure_ascii=False))
    print('JAMI', tot)
asyncio.run(main())
