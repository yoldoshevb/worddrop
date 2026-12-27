"""5-dars muqovasi (5): python3 tools/dars/k05.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d05"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
shot(1740, 930, """t=1.35; g.setTransform(3,0,0,3,0,0); A.use(g); const HH=310; A.withPal('olive','day',()=>{ A.sky(580,HH,t,470,58,{}); A.back(580,HH*.98,700,t); A.mid(580,HH*.92,640,t); const q=[[-20,300],[200,276,600,196],[600,330],[-20,330]]; A.F(q,A.V(180,HH,'#D9C48A','#BFA266')); A.F(q,null,2.8); }); const X=236; at(X,283,()=>{ A.SH(126,3,54,8,.9); at(128,-66,()=>newStone(0,0,.5,1.06)); A.man('push',.62,t,0,'lean',1.06); },-.13,1.18); otto(92,306,1.62,.75,{md:'up',tk:5}); at(536,226,()=>A.dog(0,0,t,true,1.2,{pose:'sit',tongue:1}),0,-1,1); g.save(); g.translate(222,-12); airS(1); g.restore();""", "5.v1.webp", 580, 310, q=86)
