"""Og'iz harakati: har ovoz fayli uchun soniyasiga 14 ta og'iz shakli → fronted/tosh1/lips.v3.json
  Tovush balandligi qachon gapirayotganini, fonemalar qaysi shakl kerakligini aytadi. python3 tools/tosh_lips.py
  0 yopiq (m b p, jimlik) · 1 tishlar (s z t d n k) · 2 katta (a) · 3 dumaloq (o) · 4 kichik (u w) · 5 yoyiq (e i) · 6 til (l th) · 7 lab tishda (f v)"""
import json, re, subprocess, os, numpy as np
from kokoro_onnx.tokenizer import Tokenizer
O = "fronted/tosh1/"; T = Tokenizer(); FPS = 14
V = {**{c: ("0", .7) for c in "mbp"}, **{c: ("1", .75) for c in "sztdnkɡgŋʃʒhxɾʔ"}, **{c: ("2", 1.5) for c in "aɑæʌɐ"}, **{c: ("3", 1.5) for c in "ɔɒo"}, **{c: ("4", 1.1) for c in "uʊw"}, **{c: ("5", 1.25) for c in "eɛiɪəɜɚj"}, **{c: ("6", .85) for c in "lθðɹr"}, **{c: ("7", .85) for c in "fv"}}
def line(f, t):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", "12000", "-"], capture_output=True).stdout, dtype=np.float32); n = max(1, round(len(a) / 12000 * FPS))
    e = np.array([np.sqrt(np.mean(x ** 2)) if len(x) else 0 for x in np.array_split(a, n)]); on = e > .16 * np.percentile(e, 90)
    Q = []; ph = T.phonemize(t.replace("...", "."), "en-gb")
    for i, c in enumerate(ph):
        if c in V: Q.append([V[c][0], V[c][1] * (1.5 if ph[i + 1:i + 2] == "ː" else 1) * (1.2 if "ˈ" in ph[max(0, i - 1):i] else 1)])
    if not Q or not on.any(): return "0" * n
    w = np.cumsum([q[1] for q in Q]); w = w / w[-1]; r = ["0"] * n; J = np.where(on)[0]
    last = ''
    for k, j in enumerate(J):      # kadr oynasidagi eng ko'rinarli tovush: lab yopilishi va ochiq unli ustun
        a0, b0 = k / len(J), (k + 1) / len(J); z = [Q[i] for i in range(len(Q)) if w[i] > a0 and (w[i - 1] if i else 0) < b0] or [Q[-1]]
        z = [q for q in z if q[0] != last] or z; last = r[j] = max(z, key=lambda q: q[1] + (.75 if q[0] in "07" else 0))[0]   # bir shakl ketma-ket turib qolmaydi
    return "".join(r)
J = {}
D = json.load(open(O + "story.v3.json"))
for i, j, p in [(b["id"], i, p) for b in D["b"] for i, p in enumerate(b["p"])] + [(b["id"] + "_" + o["k"], 0, o["p"]) for b in D["b"] if "ch" in b for o in b["ch"]["o"]] + [(e["id"], 0, e["p"]) for e in D["e"]]:
    if len(p) > 3 and p[3] != "n": J["v/" + (p[4] if len(p) > 4 else f"{i}_{j}")] = p[1]
for k, z in json.load(open(O + "people.v2.json")).items():
    for n, t, c in [(f"i{j}", a[1], a[3]) for j, a in enumerate(z["i"])] + [(f"s{q}{j}", a[1], a[3]) for q, x in enumerate(z["s"]) for j, a in enumerate(x[1])] + [(f"{c}{j}", a[0], "") for c in "vwl" for j, a in enumerate(z.get(c, []))]:
        if c != "n": J[f"p/{k}_{n}"] = t
D = json.load(open(O + "shop.v1.json")); J.update({f"sh/{c}{i}": x[0] for c in "gbphykn" for i, x in enumerate(D[c])}); J.update({x[4]: x[1] for x in D["i"] if x[3] != "n"})
R = {f: line(O + f + ".mp3", t) for f, t in J.items() if os.path.exists(O + f + ".mp3")}
json.dump(R, open(O + "lips.v3.json", "w"), separators=(",", ":")); print(len(R), "/", len(J), sum(map(len, R.values())), {c: sum(r.count(c) for r in R.values()) for c in "01234567"})
