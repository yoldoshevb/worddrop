"""«Tosh» ovozlari: hikoya (Kokoro) va so'z talaffuzi to'plamlari.
  pip install kokoro-onnx soundfile ; model: tools/ml_audio.py boshidagi manzil (KOK papkasi)
  python3 tools/tosh_audio.py story|words"""
import json, sys, os, re, subprocess, hashlib, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__)); from tosh_story import VO
from kokoro_onnx import Kokoro
KD = os.environ.get("KOK", "/home/claude/kok"); k = Kokoro(KD + "/kokoro-v1.0.onnx", KD + "/voices-v1.0.bin"); SR = 24000; O = "fronted/tosh1/"
def tts(t, v, sp, pad=.05):
    a, _ = k.create(t, voice=v, speed=sp, lang="en-us" if v[0] == "a" else "en-gb"); a = np.asarray(a, dtype=np.float32); e = np.abs(a); i = np.where(e > .012)[0]
    if len(i): a = a[max(0, i[0] - int(.03 * SR)):i[-1] + int(.12 * SR)]
    f = int(.008 * SR); a[:f] *= np.linspace(0, 1, f); a[-f * 4:] *= np.linspace(1, 0, f * 4); r = np.sqrt(np.mean(a[np.abs(a) > .01] ** 2)) if len(a) else 1; a = a * min(.115 / max(r, 1e-4), .97 / max(1e-4, np.abs(a).max())); return np.concatenate([np.zeros(int(pad * SR), np.float32), a, np.zeros(int(pad * SR), np.float32)])
def mp3(a, p, br): subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", br, p], input=a.astype(np.float32).tobytes(), check=True)
if sys.argv[1] == "story":
    D = json.load(open(O + "story.v1.json")); os.makedirs(O + "v", exist_ok=True); n = 0
    P = [(b["id"], i, p) for b in D["b"] for i, p in enumerate(b["p"])] + [(b["id"] + "_" + o["k"], 0, o["p"]) for b in D["b"] if "ch" in b for o in b["ch"]["o"]] + [(e["id"], 0, e["p"]) for e in D["e"]]
    for i, j, p in P:
        f = f"{O}v/{i}_{j}.mp3"
        if not os.path.exists(f): v, s = VO[p[3]]; mp3(tts(p[1], v, s), f, "56k"); n += 1
    print("yozildi", n, len(P))
else:   # so'zlar: har biri alohida kichik fayl (w/<n>.mp3), 'words <qoldiq> <bo'luvchi>' bilan bir necha jarayonda
    W = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else list(json.load(open(O + "words.v1.json"))); os.makedirs(O + "w", exist_ok=True); r, m = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)
    json.dump({w.lower(): i for i, w in enumerate(W)}, open(O + "words.v1.json", "w"), ensure_ascii=False, separators=(",", ":"))
    for i, w in enumerate(W):
        f = f"{O}w/{i}.mp3"
        if i % m == r and not os.path.exists(f): mp3(tts(w + ("" if w[-1] in ".?!" else "."), "bf_emma", .9, .04), f, "40k")
        if i % 400 == r: print(i, flush=True)
