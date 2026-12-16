#!/usr/bin/env python3
"""Multilevel Listening Part 4 (xarita) mashqi uchun ovoz va so'z vaqtlarini Kokoro bilan yaratadi.

Manba:  content/ml-map/<id>.json  (matn, o'zbekcha izoh, kamera/xarita buyruqlari)
Natija: fronted/ml-map/<id>.v<v>.mp3   — butun yozuv (mono, 24 kHz, 64 kbit/s)
        fronted/ml-map/<id>.v<v>.json  — manba + har gapning va har so'zning vaqti (soniya)
        fronted/ml-map/index.v1.json   — barcha mashqlar ro'yxati (qayta yoziladi)

O'rnatish (Python 3.13 da spacy manbadan yig'ilmasligi uchun shu tartibda):
  pip install torch --index-url https://download.pytorch.org/whl/cpu
  pip install --only-binary=:all: spacy
  pip install --no-deps kokoro misaki
  pip install --only-binary=:all: huggingface_hub loguru transformers addict regex num2words \
      phonemizer-fork espeakng-loader soundfile
Ishlatish:
  python3 tools/mlmap_audio.py content/ml-map/riverside-park.json
Kokoro (hexgrad/Kokoro-82M) har bir token uchun start_ts/end_ts beradi — so'z yonishi shu vaqtlarga
bog'langan, taxmin emas. Model va ovozlar birinchi ishga tushishda Hugging Face'dan yuklanadi.
"""
import glob, json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf
from kokoro import KPipeline

SR = 24000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'fronted', 'ml-map')
GAP_SAME, GAP_SWITCH, GAP_SECTION, HEAD, TAIL = 0.45, 0.8, 1.4, 0.4, 0.8

src = sys.argv[1]
T = json.load(open(src, encoding='utf-8'))
pipes = {}
def pipe(voice):
    lang = 'b' if voice[0] == 'b' else 'a'
    if lang not in pipes:
        pipes[lang] = KPipeline(lang_code=lang)
    return pipes[lang]

def synth(text, voice, speed):
    """Gapni ovozlaydi; qaytaradi: (audio, [(token, start, end)])."""
    audio, toks, off = [], [], 0.0
    for r in pipe(voice)(text, voice=voice, speed=speed, split_pattern=None):
        a = r.audio.numpy().astype(np.float32)
        for t in r.tokens or []:
            if t.start_ts is not None and t.end_ts is not None:
                toks.append((t.text, off + t.start_ts, off + t.end_ts))
        audio.append(a); off += len(a) / SR
    return np.concatenate(audio), toks

def words_of(text, toks):
    """Kokoro tokenlarini gapdagi harf o'rinlariga bog'laydi: [harf_bosh, harf_oxir, t0, t1]."""
    out, cur = [], 0
    for tx, t0, t1 in toks:
        if not re.search(r'[A-Za-z0-9]', tx):
            continue
        i = text.find(tx, cur)
        if i < 0:
            i = text.lower().find(tx.lower(), cur)
        if i < 0:
            continue
        out.append([i, i + len(tx), round(t0, 3), round(t1, 3)])
        cur = i + len(tx)
    # so'z ichidagi bo'linishlarni (you've → you + 've) birlashtiramiz: oraliq bo'shliqsiz bo'lsa
    merged = []
    for w in out:
        if merged and w[0] == merged[-1][1]:
            merged[-1][1], merged[-1][3] = w[1], w[3]
        else:
            merged.append(w)
    return merged

speed = T.get('speed', 0.95)
parts, t, prev, prev_sec = [np.zeros(int(SR * HEAD), np.float32)], HEAD, None, None
sections = {}
for s in T['script']:
    voice = T['voices'][s['v']]
    if prev is not None:
        gap = GAP_SECTION if s['sec'] != prev_sec else (GAP_SAME if voice == prev else GAP_SWITCH)
        parts.append(np.zeros(int(SR * gap), np.float32)); t += gap
    # «café» kabi harflar: talaffuz uchun urg'usiz shakl (uzunligi o'zgarmaydi, harf o'rinlari mos qoladi)
    plain = ''.join(c for c in unicodedata.normalize('NFKD', s['t']) if not unicodedata.combining(c))
    assert len(plain) == len(s['t']), s['id']
    audio, toks = synth(s.get('say', plain), voice, speed)
    # boshidagi va oxiridagi jimlikni kesamiz, so'z vaqtlarini shunga moslaymiz
    loud = np.where(np.abs(audio) > 0.004)[0]
    a0, a1 = (max(0, loud[0] - int(SR * .03)), min(len(audio), loud[-1] + int(SR * .06))) if len(loud) else (0, len(audio))
    audio = audio[a0:a1]; shift = a0 / SR
    ws = words_of(plain, [(x, y - shift, z - shift) for x, y, z in toks])
    dur = len(audio) / SR
    s['start'] = round(t, 3); s['end'] = round(t + dur, 3)
    s['w'] = [[a, b, round(max(0, c) + t, 3), round(min(dur, d) + t, 3)] for a, b, c, d in ws]
    sec = sections.setdefault(s['sec'], [s['start'], s['end']]); sec[1] = s['end']
    parts.append(audio); t += dur; prev, prev_sec = voice, s['sec']
    print(f"{s['id']:>4} {voice} {dur:5.2f}s  {len(s['w'])} so'z", flush=True)
parts.append(np.zeros(int(SR * TAIL), np.float32))
pcm = np.concatenate(parts)
peak = float(np.max(np.abs(pcm))) or 1.0
pcm = pcm * (0.89 / peak)

os.makedirs(OUT, exist_ok=True)
base = f"{T['id']}.v{T['v']}"
wav = os.path.join(OUT, base + '.wav'); mp3 = os.path.join(OUT, base + '.mp3')
sf.write(wav, pcm, SR)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9',
                '-ac', '1', '-ar', '24000', '-b:a', '64k', mp3], check=True)
os.remove(wav)
T['audio'] = f'ml-map/{base}.mp3'
T['dur'] = round(len(pcm) / SR, 2)
T['sections'] = sections
json.dump(T, open(os.path.join(OUT, base + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# ro'yxat
idx = []
for f in sorted(glob.glob(os.path.join(OUT, '*.v*.json'))):
    if os.path.basename(f).startswith('index.'):
        continue
    d = json.load(open(f, encoding='utf-8'))
    idx.append({'id': d['id'], 'v': d['v'], 'title': d['title'], 'uz': d.get('uz', ''), 'level': d.get('level', ''),
                'qs': d.get('qs', ''), 'dur': d.get('dur', 0), 'file': f"ml-map/{os.path.basename(f)}"})
json.dump({'tests': idx}, open(os.path.join(OUT, 'index.v1.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'TAYYOR: {mp3} ({T["dur"]:.1f} s), {len(idx)} ta mashq ro\'yxatda')
