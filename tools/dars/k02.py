"""2-dars rasmlari: xarita (2m), tosh belgisi (2s), muqova (2): python3 tools/dars/k02.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d02"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82, al=0):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
S = 12; import math; mY = lambda a: 1.25 * math.log(math.tan(math.pi / 4 + .4 * a * math.pi / 180)) * 180 / math.pi
b = [-128, 150, -34, 66]; w = round((b[1] - b[0]) * S); h = round((mY(b[3]) - mY(b[2])) * S); mid = (mY(b[3]) + mY(b[2])) / 2; la = (math.atan(math.exp(mid * math.pi / 180 / 1.25)) - math.pi / 4) / .4 * 180 / math.pi
shot(w, h, f"t=1; g.setTransform(1,0,0,1,0,0); A.use(g); wmap({{w:{w},h:{h},lon:{(b[0]+b[1])/2},lat:{la},z:{S},k:1.75,ks:{{bigben:.62,windmill:.58,eiffel:.62,alps:.62,colosseum:.62,taj:.8,pyramid:.85,registon:.85,baykal:1.1}},pins:Object.keys(XY)}});", "2m.v1.webp", q=80); print(w, h)
shot(220, 220, "t=1; g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,220,220); A.use(g); cool(110,206,1.55);", "2s.v1.webp", q=86)
shot(1740, 930, "t=2.24; g.setTransform(3,0,0,3,0,0); A.use(g); wmap({w:580,h:310,lon:32,lat:42,z:5,k:1.35,pins:['registon','bigben','eiffel','pyramid','taj','everest'],rt:[XY.registon,XY.pyramid,XY.eiffel,[-14,46]],p:1,mk:(x,y)=>0}); cool(96,252,.95,.1); at(462,288,()=>runner(.2,{mood:'push'}),0,-1.3,1.3); at(548,290,()=>A.dog(0,.95,t,false,1,{tongue:1}),0,-1,1);", "2.v1.webp", 580, 310, q=86)
