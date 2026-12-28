"""Dars videosi: python3 tools/dars/render.py d01 [still t1 t2 ... | audio]   → /tmp/dars/d01/d01.mp4 (1080×1920, 30 kadr)"""
import sys, os, json, subprocess, base64, time, numpy as np
from multiprocessing import Process
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); FR = H + "/../../fronted/"; K = sys.argv[1]; O = f"/tmp/dars/{K}/"; D = json.load(open(O + K + ".json")); FPS = 30
def top(p): return max((x for x in os.listdir(FR) if x.startswith(p) and x.endswith(".js")), key=lambda x: int("".join(c for c in x[len(p):] if c.isdigit())))
def page(pw):
    b = pw.chromium.launch(); g = b.new_page(viewport=dict(width=400, height=400)); f = base64.b64encode(open(FR + "tosh1/f.woff2", "rb").read()).decode()
    g.on("pageerror", lambda e: print("XATO", e)); g.set_content(f'<style>@font-face{{font-family:Grandstander;font-weight:100 900;src:url(data:font/woff2;base64,{f})}}</style><p style="font:800 20px Grandstander">a the o\'</p><canvas id=c width=1080 height=1920></canvas>')
    a = open(FR + top("tosh.art.v")).read(); q = "rocks.size>5"; assert q in a; a = a.replace(q, "rocks.size>60")
    p = open(FR + top("tosh.panels.v")).read(); q = "at(W*.5+84*k,g-26*k,()=>{ A.SH(0,28,52,7,.3*3); A.boulder"; assert q in p; i = p.index(q); j = p.index("},0,k);", i) + 7; p = p[:i] + "if(o.rk) o.rk(W,Hh,g,k); else " + p[i:j] + p[j:]; q = "stall1(o.noar?0:"; assert q in p; p = p.replace(q, "stall1(o.noar||o.nob?0:")
    # itarayotgan odam: qahramondan boshqalar ham (globalThis.PWHO), faqat videoda
    for u, w in [("const p=PP.hero, w=tn(p.coat), lg=tn(p.leg)", "const PW=globalThis.PWHO||'hero', p=PP[PW], w=tn(p.coat), lg=tn(p.leg)"), ("su=tn(p.sus), bl=", "su=tn(p.sus||'#FFF'), bl="),
        ("F(q,w); cel(q,shd(w),2,-5); clip(q,()=>{ N([[a[0]-5,a[1]+6]", "if(p.fat) for(const i of [4,5,6,7]) q[i]=[q[i][0]+(i===5||i===6?8:3),q[i][1]+(i===5||i===6?9:3)]; F(q,w); cel(q,shd(w),2,-5); if(p.apron) clip(q,()=>F([[b[0]+2,b[1]-2],[b[0]+40,b[1]+4],[a[0]+40,a[1]+30],[a[0]+1,a[1]+14],[a[0]+4,a[1]-6]],tn(p.apron),1.7)); if(p.sus) clip(q,()=>{ N([[a[0]-5,a[1]+6]"),
        ("tn('#F6B93B'),1.200); },(M.atan2(dy,dx)-g0)*.86);", "tn('#F6B93B'),1.200); if(p.long){ const v=S(ph*TAU)*3; const z=[[a[0]-13,a[1]-1],[a[0]+16,a[1]+4],[a[0]+12+v,a[1]+31],[a[0]-3,a[1]+36],[a[0]-22+v*.6,a[1]+23],[a[0]-13,a[1]-1]]; F(z,w); cel(z,shd(w),4,-2); F(z,null,2); } },(M.atan2(dy,dx)-g0)*.86);"),
        ("headAt('hero',sho[0]+Z.hd[0],sho[1]+Z.hd[1]+bob*.5", "headAt(PW,sho[0]+Z.hd[0],sho[1]+Z.hd[1]+bob*.5")]: assert a.count(u) == 1, u; a = a.replace(u, w)
    # yigitning otasi: o'sha soch va burun, sochi oqargan, mo'ylovli, ajinli
    for u, w in [("PP={hero:", "PP={dad:{sk:'#DE9C6C',hair:'#A9A3B4',coat:'#A8563C',leg:'#4A4560',shoe:'#5A3B2E',ns:'sharp',lid:.24,bt:3.2,roll:1},hero:"), ("h=press(W)?HR.heroH:HR[W]", "h=press(W)?HR.heroH:HR[W==='dad'?'remi':W]")]: assert a.count(u) == 1, u; a = a.replace(u, w)
    for u in ["if(W==='emil') for(const q of [[[-14,-19]", "if(W==='emil'||W==='rosa')", "if(W==='emil'){ const q=J([[-3,14.500]"]: assert a.count(u) == 1, u; a = a.replace(u, u.replace("W==='emil'", "(W==='emil'||W==='dad')", 1))
    for s in (a, p, open(H + "/kit.js").read() + open(H + "/world.js").read() + open(H + "/joy.js").read() + ("" if K in ("d01", "d02") else open(H + "/props.js").read()) + (open(H + "/osh.js").read() if K >= "d06" else "") + (open(H + "/osh2.js").read() if K >= "d07" else "") + open(os.environ.get("JS") or f"{H}/{K}.js").read()): g.add_script_tag(content=s)
    g.evaluate("document.fonts.ready.then(()=>0)"); P = g.evaluate("d=>{ init(document.getElementById('c')); return plan(d); }", D); return b, g, P
def part(i, n0, n1):
    with sync_playwright() as pw:
        b, g, P = page(pw); t = O + f"p{i}.tmp.mp4"; ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "18", "-pix_fmt", "yuv420p", "-g", "60", "-threads", "1", t], stdin=subprocess.PIPE)
        for n in range(n0, n1): ff.stdin.write(base64.b64decode(g.evaluate("t=>{ F(t); return document.getElementById('c').toDataURL('image/jpeg',.97).slice(23); }", n / FPS)))
        ff.stdin.close(); assert ff.wait() == 0; os.rename(t, O + f"p{i}.mp4"); b.close()
def audio(P):
    SR = 44100; N = int(P["END"] * SR); load = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32)
    v = np.zeros(N + SR * 6, np.float32); fx = v.copy()
    for k, t in P["AU"]: a = load(O + k + ".wav"); i = int(t * SR); v[i:i + len(a)] += a
    for k, t, l, *_ in P["FX"]: a = load(FR + f"tosh1/s/{k}.mp3")[:int(2.9 * SR)] * l * .6; a = a * np.minimum(1, np.arange(len(a))[::-1] / 9000); i = int(t * SR); fx[i:i + len(a)] += a
    m = load(FR + "tosh1/s/music.mp3"); m = np.tile(m, len(v) // len(m) + 1)[:len(v)]; am = load(FR + "tosh1/s/amb_olive.mp3"); am = np.tile(am, len(v) // len(am) + 1)[:len(v)]
    e = np.convolve(np.abs(v)[::100] > .01, np.ones(180) / 180, "same"); e = np.interp(np.arange(len(v)), np.arange(len(e)) * 100, np.minimum(1, e * 2)); y = (v * 1.15 + fx + m * .16 * (1 - .55 * e) + am * .12)[:N]; y[-SR:] *= np.linspace(1, 0, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", "44100", "-c:a", "aac", "-b:a", "128k", O + "a.m4a"], input=y.astype(np.float32).tobytes(), check=True)
if len(sys.argv) > 2 and sys.argv[2] == "still":
    with sync_playwright() as pw:
        b, g, P = page(pw); print([(k, round(a, 2), round(z, 2)) for k, a, z in P["TL"]], round(P["END"], 1)); T = sys.argv[3:]
        for i, t in enumerate(T):
            if ":" in t: k, u = t.split(":"); k, _, m = k.partition("@"); a = [z for z in P["TL"] if z[0] == k][int(m or 0)]; t = a[1] + float(u) if float(u) >= 0 else a[2] + float(u)
            open(O + f"s{i:02}.jpg", "wb").write(base64.b64decode(g.evaluate("t=>{ F(t); return document.getElementById('c').toDataURL('image/jpeg',.9).slice(23); }", float(t))))
        b.close()
elif len(sys.argv) > 2 and sys.argv[2] == "plan":   # sahna vaqtlari → <dars>.tl.json (l0N.py uchun)
    with sync_playwright() as pw: b, g, P = page(pw); json.dump(P["TL"], open(O + K + ".tl.json", "w")); b.close(); print(round(P["END"], 1))
elif __name__ == "__main__":
    t0 = time.time()
    with sync_playwright() as pw: b, g, P = page(pw); b.close()
    n = round(P["END"] * FPS); c = [x[1] for x in P["TL"]]; mid = round(min(c, key=lambda z: abs(z - P["END"] / 2)) * FPS); J = [Process(target=part, args=a) for a in [(0, 0, mid), (1, mid, n)]]; J = [] if "audio" in sys.argv else [J[int(sys.argv[3])]] if "part" in sys.argv else J; [j.start() for j in J]; audio(P); [j.join() for j in J]; assert not any(j.exitcode for j in J)
    open(O + "l.txt", "w").write("file p0.mp4\nfile p1.mp4\n"); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-i", O + "l.txt", "-i", O + "a.m4a", "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart", O + K + ".mp4"], check=True); print(round(P["END"], 1), "s", os.path.getsize(O + K + ".mp4") // 1024, "KB", round(time.time() - t0), "s")
