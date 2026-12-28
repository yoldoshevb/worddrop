"""6-dars muqovasi (6): python3 tools/dars/k06.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d06"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
shot(1740, 930, """t=2.0; BDD=0; g.setTransform(3,0,0,3,0,0); A.use(g); const D1=[[-10,-10],[318,-10],[276,320],[-10,320]], D2=[[318,-10],[600,-10],[600,320],[276,320]];
A.clip(D1,()=>{ g.save(); g.translate(-14,-152); g.scale(1.06,1.06); heroCall({md:'calm'}); g.restore(); }); A.clip(D2,()=>{ g.save(); g.translate(262,-214); g.scale(1.14,1.14); emSit({md:'calm'}); g.restore(); }); ln([[318,-10],[276,320]],9,'#FFFDF4'); ln([[313.5,-10],[271.5,320]],2.6); ln([[322.5,-10],[280.5,320]],2.6);""", "6.v1.webp", 580, 474, q=86)
