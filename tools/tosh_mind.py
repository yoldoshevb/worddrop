"""So'z tahlili: bo'laklash (old qo'shimcha + o'zak + qo'shimcha), qo'shma so'z, so'z oilasi. → fronted/tosh1/mind.v1.json
  python3 tools/tosh_mind.py <lex.tsv: en|uz|pos|ipa> [tools/tosh_mind_no.txt] — nomzodlarni chiqaradi; NO ro'yxatidagi yolg'on bo'linishlar tashlanadi."""
import json, re, sys
LX = {}
for l in open(sys.argv[1]):
    a = l.rstrip("\n").split("|")
    if len(a) >= 2 and a[0]: LX.setdefault(a[0].lower(), a[1])
for w, t in json.load(open("fronted/ml-wr/dict.v1.json"))["w"].items(): LX.setdefault(w, t)
sh = lambda w: re.split(r"[;,(]", LX[w])[0].strip()
PRE = {"un": "emas", "in": "emas", "im": "emas", "ir": "emas", "il": "emas", "dis": "teskarisi", "re": "qayta", "mis": "noto'g'ri", "over": "haddan ortiq", "under": "yetarli emas", "inter": "o'rtasida", "pre": "oldindan"}
SUF = [("fulness", "-lik"), ("ability", "-sa bo'lishlik"), ("ation", "ish, jarayon"), ("ition", "ish, jarayon"), ("tion", "ish, jarayon"), ("sion", "ish, jarayon"), ("ion", "ish, jarayon"), ("ment", "ish yoki natija"), ("ness", "-lik (holat)"), ("ship", "-lik (munosabat)"), ("hood", "-lik (davr)"), ("ful", "-li, to'la"), ("less", "-siz"), ("able", "-sa bo'ladigan"), ("ible", "-sa bo'ladigan"), ("ity", "-lik (holat)"), ("ive", "xususiyatli"), ("ous", "xususiyatli"), ("ance", "holat, ish"), ("ence", "holat, ish"), ("ist", "shu ish odami"), ("ise", "-lashtirmoq"), ("er", "qiluvchi (odam yoki narsa)"), ("or", "qiluvchi (odam yoki narsa)"), ("al", "-ga oid"), ("ly", "-cha, -lik"), ("en", "-lashtirmoq"), ("th", "ot yasaydi"), ("y", "-li")]
OV = {"immediately": ["immediate", "ly"], "really": ["real", "ly"], "simply": ["simple", "ly"], "thoughtfully": ["thought", "ful", "ly"], "truthfully": ["truth", "ful", "ly"]}
FX = {w: "ot yasaydi" for w in "honesty difficulty delivery recovery embroidery".split()} | {"calmer": "-roq", "closer": "-roq"}
NO = set(open(sys.argv[2]).read().split()) if len(sys.argv) > 2 else set()
def base(s, x):
    c = [s, s + "e", s[:-1] if len(s) > 3 and s[-1:] == s[-2:-1] else "", s[:-1] + "y" if s.endswith("i") else ""]
    if x in ("ation", "ition", "tion", "sion", "ion"): c += [s + "t", s + "te", s + "d", s + "de", s + "se"]
    if x == "ly" and s.endswith("b"): c.append(s + "le")
    if x in ("ence", "ance"): c += [s + "ent", s + "ant"]
    return [b for b in c if len(b) >= 3 and b in LX]
def split(w, d=0):
    if w in OV: return [[x, dict(SUF).get(x) or sh(x)] for x in OV[w]]
    if d > 2 or w in NO: return None
    for x, m in PRE.items():
        if w.startswith(x) and len(w) - len(x) >= 4:
            r = w[len(x):]
            if r in LX: return [[x, m]] + (split(r, d + 1) or [[r, sh(r)]])
            for z, mz in SUF:
                if r.endswith(z) and base(r[:-len(z)], z) and len(r) - len(z) >= 3:
                    b = base(r[:-len(z)], z)[0]; return [[x, m], [b, sh(b)], [z, mz]]
    for x, m in SUF:
        if w.endswith(x) and len(w) - len(x) >= 3:
            b = base(w[:-len(x)], x)
            if b and b[0] != w: return (split(b[0], d + 1) or [[b[0], sh(b[0])]]) + [[x, m]]
    for i in range(3, len(w) - 2):
        a, b = w[:i], w[i:]
        if a in LX and b in LX and len(b) >= 3: return [[a, sh(a)], [b, sh(b)]]
    return None
P = {w: (s[:-1] + [[s[-1][0], FX[w]]] if w in FX else s) for w in LX if re.fullmatch("[a-z]+", w) and len(w) > 4 and w not in NO and (s := split(w))}
root = {}
for w, s in P.items():
    r = max((p for p in s if p[0] in LX and p[0] not in PRE), key=lambda p: len(p[0]), default=[w])[0]; root.setdefault(r, set()).update([w, r])
F = {}
for r, ws in root.items():
    if len(ws) > 1:
        for w in ws: F.setdefault(w, set()).update(ws - {w})
if NO or "--save" in sys.argv:
    out = {}
    for w in set(P) | set(F):
        e = {}
        if w in P: e["p"] = P[w]
        if w in F: e["f"] = [[x, sh(x)] for x in sorted(F[w], key=len)[:4]]
        out[w] = e
    json.dump(dict(sorted(out.items())), open("fronted/tosh1/mind.v1.json", "w"), ensure_ascii=False, separators=(",", ":")); print(len(out), "so'z")
else: print(len(LX), len(P)); print(" ".join(w + "=" + "+".join(p[0] for p in s) for w, s in sorted(P.items())))
