"""8-dars muqovasi: python3 tools/dars/k08.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d08"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
shot(1740, 930, """t=2.2; BDD=0; g.setTransform(3,0,0,3,0,0); A.use(g); g.fillStyle='#E9D3B4'; g.fillRect(0,0,580,310); g.save(); g.translate(-94,-96); g.scale(.9,.9); g.save(); g.translate(68,16); shahar(); g.restore(); g.restore();
at(446,176,()=>{ A.F([[-118,-112],[126,-112],[126,132],[-118,132]],'rgba(40,14,40,.38)'); sh([[-124,-120],[118,-120],[118,124],[-124,124]],'#FFFDF8',2.8); g.save(); g.beginPath(); g.rect(-114,-110,222,186); g.clip(); g.translate(-3,-17); g.scale(2.35,2.35); g.translate(-556,-356); shahar(); g.restore(); g.lineWidth=2.2; g.strokeStyle=INK; g.strokeRect(-114,-110,222,186); g.font=FN(900,30); g.textAlign='center'; g.fillStyle='#4A3A52'; g.fillText('5:00',-3,111); },.045);""", "8.v1.webp", 580, 474, q=86)
