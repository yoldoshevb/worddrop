"""So'z ovozlari (Kokoro, bf_emma) butun ilova uchun: fronted/voice/.
  python3 tools/word_audio.py list            → voice/words.v1.txt: har qatorda bitta kalit, qator raqami = id
  python3 tools/word_audio.py gen             → ./.va/<id>.mp3 (uzoq: ~0,5 s/so'z; to'xtasa, davom etadi)
  python3 tools/word_audio.py pack            → voice/<n>.bin: 8 tadan so'z (uint32 uzunliklar ×8, keyin mp3'lar)
id < BASE — eski fayllar (tosh1/w/<id>.mp3); id ≥ BASE — to'plamda. Yangi so'z faqat OXIRIGA qo'shiladi, fayl nomi yangilanadi.
Manbalar: tools/voice_extra.txt (qo'lda), kutubxona lug'atlari (bob tartibida), eng ko'p ishlatiladigan so'zlar (tools/voice_top.txt)."""
import json, sys, os, re, glob, struct, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); V = R + "/fronted/voice/"; T = R + "/.va/"; N = 8
def key(t):   # voice.v1.js dagi key() bilan aynan bir xil bo'lsin
    t = re.sub(r"\(.*?\)", " ", str(t)).lower(); t = re.sub("[’ʼ‘`]", "'", t); t = re.sub("[‐‑–—]", "-", t); t = re.sub(r"[“”\"«»…]", " ", t)
    return re.sub(r"\s+", " ", t).strip(" .,!?;:")
OLD = list(json.load(open(R + "/fronted/tosh1/words.v1.json"))); BASE = len(OLD)
def load(): return open(V + "words.v1.txt", encoding="utf-8").read().split("\n")
if __name__ == "__main__":
    c = sys.argv[1]
    if c == "list":
        L = load() if os.path.exists(V + "words.v1.txt") and "--yangi" not in sys.argv else [key(w) for w in OLD]
        while (len(L) - BASE) % N: L.append("")   # chala to'plam o'zgarmasin: yangi so'z yangi to'plamdan boshlanadi
        seen = set(L); SAY = json.load(open(R + "/tools/voice_say.json")) if len(L) > BASE else {}
        def add(t):
            t = str(t).split(" / ")[0]; k = key(t)
            if not k or k in seen or len(k) > 70 or not re.search("[a-z]", k): return
            seen.add(k); L.append(k); s = re.sub(r"\s+", " ", re.sub(r"\(.*?\)", " ", t).replace("’", "'").replace("…", " ").replace("‑", "-")).strip()
            if s.lower() != s or s != k: SAY[k] = s
        for w in open(R + "/tools/voice_extra.txt", encoding="utf-8").read().split("\n"): add(w)
        for f in sorted(glob.glob(R + "/content/adabiyot/*.json")):
            if "bible" in f: continue   # bazada yashirilgan
            for ch in json.load(open(f))["chapters"]:
                for g in ch.get("gloss") or []: add(g["t"])
        for w in open(R + "/tools/voice_top.txt").read().split(): add(w)
        os.makedirs(V, exist_ok=True); open(V + "words.v1.txt", "w", encoding="utf-8").write("\n".join(L)); json.dump(SAY, open(R + "/tools/voice_say.json", "w"), ensure_ascii=False, indent=0); print(BASE, len(L), "yangi", len(L) - BASE)
    elif c == "gen":
        src = open(R + "/tools/tosh_audio.py").read(); sys.path.insert(0, R + "/tools"); exec(src[:src.index('if sys.argv[1] == "story"')].replace("os.path.dirname(__file__)", "R")); os.makedirs(T, exist_ok=True); L = load()
        import onnxruntime as ort; so = ort.SessionOptions(); so.intra_op_num_threads = 1; k.sess = ort.InferenceSession(KD + "/kokoro-v1.0.onnx", so, providers=["CPUExecutionProvider"])   # har jarayon bitta yadroda
        SAY = json.load(open(R + "/tools/voice_say.json"))
        import time; t0 = time.time(); m = 0; r, q = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (0, 1)   # gen <qoldiq> <bo'luvchi>
        for i in range(BASE, len(L)):
            f = f"{T}{i}.mp3"
            if i % q != r or not L[i] or os.path.exists(f): continue
            w = SAY.get(L[i], L[i]); mp3(tts(w + ("" if w[-1] in ".?!" else "."), "bf_emma", .9, .04), f + ".t.mp3", "40k"); os.replace(f + ".t.mp3", f); m += 1
            if m % 200 == 0: print(i, len(L), round(time.time() - t0), flush=True)
        print("tayyor", m)
    elif c == "pack":
        L = load(); n = 0
        for p, a in enumerate(range(BASE, len(L), N)):
            if os.path.exists(f"{V}{p}.bin") and not os.path.exists(f"{T}{a}.mp3"): continue   # avvalgi chiqarilgan to'plam
            B = [open(f"{T}{i}.mp3", "rb").read() if L[i] else b"" for i in range(a, min(a + N, len(L)))]; open(f"{V}{p}.bin", "wb").write(struct.pack("<8I", *([len(b) for b in B] + [0] * (N - len(B)))) + b"".join(B)); n += sum(map(len, B))
        print(p + 1, "to'plam", round(n / 1e6, 1), "MB")
