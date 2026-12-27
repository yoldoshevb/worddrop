"""Dars gaplari dvigateli: d0N.py L (gaplar), RU (qoidalar), SAY ni beradi → /tmp/dars/<dars>/*.wav, <dars>.json"""
import sys, os, json, re, importlib.util, numpy as np, soundfile as sf
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."); os.chdir(R); sys.path[:0] = ["tools"]; sys.argv = ["x", "words", "0", "1", "/dev/null"]
src = open("tools/tosh_audio.py").read().split('if sys.argv[1] == "story"')[0].replace("os.path.dirname(__file__)", "'tools'"); exec(src)
s2 = open("tools/tosh_lips.py").read().split("J = {}")[0]; exec(s2)
def build(K, L, RU, SAY={}):
    O2 = f"/tmp/dars/{K}/"; os.makedirs(O2, exist_ok=True); L = list(L)
    for r, q in RU.items():
        for i, (en, uz) in enumerate(q["x"]):
            t = re.sub(r"\[0\] ?", "", en); t = re.sub(r"[\[\]]", "", t).replace("~", " "); t = t[0].upper() + t[1:] + ("" if t[-1] in ".!?" else "."); L.append((f"{r}{i}", "n", t, en, uz))
    out = {}
    for k0, c, t, en, uz in L:
        assert not set("—ʻ‘ʼ’") & set(uz + en); f = O2 + k0 + ".wav"; a = tts(t, VO[c][0], {"n": .85, "h": .83, "a": .86, "o": .9}.get(c, .88), pt=(VO[c] + (1,))[2]); sf.write(f, a, SR); d = len(a) / SR
        lip = line(f, t.replace("hee ", "he ")) if c != "n" else ""
        out[k0] = dict(c=c, en=en, uz=uz, d=round(d, 3), lip=lip); print(k0, round(d, 2), t)
    out['RU'] = {k: dict(p=q['p'], uz=q['uz'], x=[dict(en=a, uz=b) for a, b in q['x']]) for k, q in RU.items()}
    json.dump(out, open(O2 + K + ".json", "w"), ensure_ascii=False)
