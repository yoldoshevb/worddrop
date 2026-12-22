# Namunalardagi so'zlar lug'atini yasaydi: python3 tools/mlwr_words.py → fronted/ml-wr/dict.v1.json
# w — asosiy shakl: lug'aviy ma'nolar; f — matndagi shakl → asosiy shakl; p — turg'un iboralar.
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import simplemma
from mlwr_dict import WORDS, PHRASES
D = json.load(open("fronted/ml-wr/data.v4.json"))
F, miss = {}, set()
FIX = {"lives": "life", "start-up": "startup", "bigger": "big", "growing": "grow", "playing": "play", "developed": "develop", "cancelled": "cancel", "cancelling": "cancel", "labelled": "label", "travelling": "travel", "pushchairs": "pushchair", "dorm": "dormitory"}
def add(raw):
    f = re.sub(r"'s$", "", raw.replace("’", "'").lower().strip("'-"))
    if not f or f in WORDS or f in F: return
    l = FIX.get(f) or simplemma.lemmatize(f, lang="en").lower()
    if l in WORDS: F[f] = l
    else: miss.add(raw)
for s in D["sets"] + D["p2"]:
    for m in s["m"].values():
        for par in m:
            for _, t in par:
                for w in re.findall(r"[A-Za-zé][A-Za-zé'’-]*", t): add(w)
json.dump({"v": 1, "w": WORDS, "f": F, "p": PHRASES}, open("fronted/ml-wr/dict.v1.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(WORDS), len(F), "topilmadi:", sorted(miss), file=sys.stderr)
