"""3-dars rasmlari: narsalar (3s, 5×4 katak), muqova (3): python3 tools/dars/k03.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d03"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
IT = open(H + "/k03.js").read()
shot(1600, 1280, IT + "t=1; g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,1600,1280); A.use(g); A.withPal('olive','day',()=>IT.forEach((f,i)=>at(160+(i%5)*320,160+Math.floor(i/5)*320,()=>f(),0,2.5)));", "3s.v1.webp", q=84)
shot(1740, 930, "t=2.3; g.setTransform(3,0,0,3,0,0); A.use(g); flat('olive','day',y=>{ const Y=y+38; at(470,Y-14,()=>A.stand('hero',t,{mood:'sad',lx:-.9}),0,-1.36,1.36); pile(338,Y,118,150); at(230,Y+12,()=>A.dog(0,0,t,true,1.25,{pose:'sit'})); at(18,Y-292,()=>0); g.save(); g.translate(112,Y+4); g.scale(1.5,1.5); g.translate(-92,-(HS*.8+42)); const p0=pile; pile=()=>0; count(.5); pile=p0; g.restore(); }); bub(262,56,'906',1.25,-1);", "3.v1.webp", 580, 310, q=86)
