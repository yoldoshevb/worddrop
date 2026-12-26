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
    for q, w in [("const api={wear,", "const api={wear,tube,shoe,ik,scarf,"), ("hop=sad?0:", "hop=sad||o.fly!==undefined?0:"), ("fl=o.up?1:up?", "fl=o.fly!==undefined?o.fly:o.up?1:up?"), ("at(X,Y,()=>{ SH(-6,2,42,7,.22*3.4);", "at(X,Y,()=>{ if(o.fly===undefined) SH(-6,2,42,7,.22*3.4);")]: assert a.count(q) == 1, q; a = a.replace(q, w)
    q = "rd=tn('#D9493C');"; assert q in a; a = a.replace(q, "rd=tn(o.sc||'#D9493C');")
    p = open(FR + top("tosh.panels.v")).read(); q = "at(W*.5+84*k,g-26*k,()=>{ A.SH(0,28,52,7,.3*3); A.boulder"; assert q in p; i = p.index(q); j = p.index("},0,k);", i) + 7; p = p[:i] + "if(o.rk) o.rk(W,Hh,g,k); else " + p[i:j] + p[j:]; q = "stall1(o.noar?0:"; assert q in p; p = p.replace(q, "stall1(o.noar||o.nob?0:")
    for s in (a, p, open(H + "/kit.js").read() + open(os.environ.get("JS") or f"{H}/{K}.js").read()): g.add_script_tag(content=s)
    g.evaluate("document.fonts.ready.then(()=>0)"); P = g.evaluate("d=>{ init(document.getElementById('c')); return plan(d); }", D); return b, g, P
def part(i, n0, n1):
    with sync_playwright() as pw:
        b, g, P = page(pw); t = O + f"p{i}.tmp.mp4"; ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "25", "-pix_fmt", "yuv420p", "-g", "60", "-threads", "1", t], stdin=subprocess.PIPE)
        for n in range(n0, n1): ff.stdin.write(base64.b64decode(g.evaluate("t=>{ F(t); return document.getElementById('c').toDataURL('image/jpeg',.93).slice(23); }", n / FPS)))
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
elif __name__ == "__main__":
    t0 = time.time()
    with sync_playwright() as pw: b, g, P = page(pw); b.close()
    n = round(P["END"] * FPS); c = [x[1] for x in P["TL"]]; mid = round(min(c, key=lambda z: abs(z - P["END"] / 2)) * FPS); J = [Process(target=part, args=a) for a in [(0, 0, mid), (1, mid, n)]]; J = [] if "audio" in sys.argv else [J[int(sys.argv[3])]] if "part" in sys.argv else J; [j.start() for j in J]; audio(P); [j.join() for j in J]; assert not any(j.exitcode for j in J)
    open(O + "l.txt", "w").write("file p0.mp4\nfile p1.mp4\n"); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-i", O + "l.txt", "-i", O + "a.m4a", "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart", O + K + ".mp4"], check=True); print(round(P["END"], 1), "s", os.path.getsize(O + K + ".mp4") // 1024, "KB", round(time.time() - t0), "s")
