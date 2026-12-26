"""«Tosh» ovozlari: hikoya (Kokoro) va so'z talaffuzi to'plamlari.
  pip install kokoro-onnx soundfile ; model: tools/ml_audio.py boshidagi manzil (KOK papkasi)
  python3 tools/tosh_audio.py story|words"""
from scipy.signal import resample_poly, butter, sosfilt
import json, sys, os, re, subprocess, hashlib, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__)); from tosh_story import VO
from kokoro_onnx import Kokoro
KD = os.environ.get("KOK", "/home/claude/kok"); k = Kokoro(KD + "/kokoro-v1.0.onnx", KD + "/voices-v1.0.bin"); SR = 24000; O = "fronted/tosh1/"
def mix(v):   # "a*.6+b*.4" — aralash ovoz
    return v if "*" not in v else sum(k.get_voice_style(q.split("*")[0]) * float(q.split("*")[1]) for q in v.split("+"))
def tts(t, v, sp, pad=.05, pt=1):   # pt > 1: ovoz ingichkaroq (bolalar)
    v, sp = mix(v) if "*" in v else v, sp / pt; am = not isinstance(v, str) or v[0] == "a"
    a, _ = k.create(t, voice=v, speed=sp, lang="en-us" if am else "en-gb"); a = np.asarray(a, dtype=np.float32); a = resample_poly(a, 100, round(100 * pt)).astype(np.float32) if pt != 1 else a; e = np.abs(a); i = np.where(e > .012)[0]
    if len(i): a = a[max(0, i[0] - int(.03 * SR)):i[-1] + int(.12 * SR)]
    f = int(.008 * SR); a[:f] *= np.linspace(0, 1, f); a[-f * 4:] *= np.linspace(1, 0, f * 4); r = np.sqrt(np.mean(a[np.abs(a) > .01] ** 2)) if len(a) else 1; a = a * min(.115 / max(r, 1e-4), .97 / max(1e-4, np.abs(a).max())); return np.concatenate([np.zeros(int(pad * SR), np.float32), a, np.zeros(int(pad * SR), np.float32)])
def radio(a):   # tog' radiosi: tor chastota, yengil buzilish; shovqin o'yinda alohida qo'shiladi (s/static.mp3)
    a = sosfilt(butter(4, [320, 2900], "band", fs=SR, output="sos"), a); a = np.tanh(a * 5) / 5; return (a * .115 / max(1e-4, np.sqrt(np.mean(a[np.abs(a) > .01] ** 2)))).clip(-.97, .97)
def say(t, c): v, s, *q = VO[c]; a = tts(t, v, s, pt=q[0] if q else 1); return radio(a) if len(q) > 1 else a
def mp3(a, p, br): subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", br, p], input=a.astype(np.float32).tobytes(), check=True)
if sys.argv[1] == "story":
    D = json.load(open(O + "story.v3.json")); os.makedirs(O + "v", exist_ok=True); n = 0
    P = [(b["id"], i, p) for b in D["b"] for i, p in enumerate(b["p"])] + [(b["id"] + "_" + o["k"], 0, o["p"]) for b in D["b"] if "ch" in b for o in b["ch"]["o"]] + [(e["id"], 0, e["p"]) for e in D["e"]]
    for i, j, p in P:
        f = f"{O}v/{p[4] if len(p) > 4 else f'{i}_{j}'}.mp3"
        if p[1] and not os.path.exists(f): mp3(say(p[1], p[3]), f, "56k"); n += 1
    print("yozildi", n, len(P))
elif sys.argv[1] == "shop":   # Arsenning rastasi (tosh_shop.py): sh/<kalit>.mp3 — hikoyachi, sh/<g|b|p|h|y|n><i>.mp3 — Arsen
    D = json.load(open(O + "shop.v1.json")); os.makedirs(O + "sh", exist_ok=True)
    J = [(x[0], x[4], "n") for v in D["S"].values() for x in v] + [(f"i{i}", x[1], x[3]) for i, x in enumerate(D["i"])] + [(f"{c}{i}", x[0], "a") for c in "gbphykn" for i, x in enumerate(D[c])]
    for n, t, c in J:
        f = f"{O}sh/{n}.mp3"
        if not os.path.exists(f): mp3(say(t, c), f, "56k")
    print(len(J))
elif sys.argv[1] == "people":
    D = json.load(open(O + "people.v2.json")); os.makedirs(O + "p", exist_ok=True)
    for k0, z in D.items():
        J = [(f"i{j}", a[1], a[3]) for j, a in enumerate(z["i"])] + [(f"s{q}{j}", a[1], a[3]) for q, x in enumerate(z["s"]) for j, a in enumerate(x[1])] + [(f"{c}{j}", a[0], "t" if k0 == "leoteo" and j % 2 else z["o"]) for c in "vwl" for j, a in enumerate(z[c])] + [(f"L{q}{j}", a[0], z["o"]) for q, x in enumerate(z.get("L", [])) for j, a in enumerate(x[1])] + [(f"B{j}", re.sub(r"\[([^|\]]+)[^\]]*\]", r"\1", a[0]), z["o"]) for j, a in enumerate(z.get("B", []))]
        for n, t, c in J:
            f = f"{O}p/{k0}_{n}.mp3"
            if not os.path.exists(f): mp3(say(t.replace("...", "."), c), f, "56k")
        print(k0, len(J), flush=True)
else:   # so'zlar: har biri alohida kichik fayl (w/<n>.mp3), 'words <qoldiq> <bo'luvchi>' bilan bir necha jarayonda
    W = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else list(json.load(open(O + "words.v1.json"))); os.makedirs(O + "w", exist_ok=True); r, m = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
    json.dump({w.lower(): i for i, w in enumerate(W)}, open(O + "words.v1.json", "w"), ensure_ascii=False, separators=(",", ":"))
    for i, w in enumerate(W):
        f = f"{O}w/{i}.mp3"
        if i % m == r and not os.path.exists(f): mp3(tts(w + ("" if w[-1] in ".?!" else "."), "bf_emma", .9, .04), f, "40k")
        if i % 400 == r: print(i, flush=True)
