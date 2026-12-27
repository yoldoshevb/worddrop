"""4-dars muqovasi (4): python3 tools/dars/k04.py"""
import sys, os, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ["x", "d04"]; src = open(H + "/render.py").read().split("def part(")[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(H)); F = H + "/../../fronted/dars/"
def shot(w, h, js, out, W=None, HS=None, q=82):
    s = src.replace("width=1080 height=1920", f"width={w} height={h}")
    if W: s = s.replace('open(H + "/kit.js").read()', f'open(H + "/kit.js").read().replace("W=360, HS=474","W={W}, HS={HS}")')
    G = {"__name__": "x"}; exec(s, G)
    with G["sync_playwright"]() as pw:
        b, g, P = G["page"](pw); open("/tmp/k.png", "wb").write(base64.b64decode(g.evaluate("js=>{ eval(js); return document.getElementById('c').toDataURL('image/png').slice(22); }", js))); b.close()
    subprocess.run(["convert", "/tmp/k.png", "-quality", str(q), "-define", "webp:method=6", F + out], check=True); print(out, os.path.getsize(F + out) // 1024, "KB")
shot(1740, 930, """t=2.3; g.setTransform(3,0,0,3,0,0); A.use(g); g.save(); g.translate(0,-0); office({sx:20}); clock(250,60,1.05); portrait(322,64,.95); const Y=HS*.8; g.save(); g.translate(442,Y); g.scale(1.22,1.22); g.translate(-442,-Y); win(442,1,{in:ct=>clerk(442,ct+2,1.12,{hat:1})}); g.restore(); hst(118,Y+44,1.62,{md:'push',lh:[36,-112],lp:1,lr:.5,rh:[-32,-114],rp:1,rr:-.4}); stp(130,Y-62,'NOT HERE',1,-.1,RD,34,1); at(264,Y+50,()=>{ A.dog(0,0,t,true,1.35,{pose:'sit'}); at(52,-58,()=>{ sh([[-13,-9],[13,-9],[13,24],[-13,24]],'#8E2F3C',2.3); A.O(0,6,6.4,6.4,'#E8B84A',1.4); ln([[-9,-5],[9,-5]],1.6,'#E8B84A'); },.12); }); g.restore();""", "4.v1.webp", 580, 310, q=86)
