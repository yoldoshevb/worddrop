#!/usr/bin/env python3
"""Map labelling darsligi uchun ovoz: content/ml-map/guide.json → fronted/ml-map/guide.v<N>.mp3 + .json

Har bir so'z (atama) va uning misol gapi alohida klip bo'lib, bitta mp3 «sprite» ga yig'iladi;
JSON'da har klipning [boshi, oxiri] soniyalari yoziladi (frontend shu oraliqni ijro etadi).
Ishlatish:  python3 tools/mlmap_guide_audio.py
O'rnatish:  tools/mlmap_audio.py boshidagi bilan bir xil (Kokoro + espeakng-loader).
"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlmap_audio as A

SRC = os.path.join(A.ROOT, 'content', 'ml-map', 'guide.json')
G = json.load(open(SRC, encoding='utf-8'))
V, sp = G['voices'], G.get('speed', 0.92)
clips = []  # (id, text, voice)
for si, s in enumerate(G['sections']):
    for ii, it in enumerate(s['items']):
        it['id'] = f"{s['id']}{ii}"
        clips.append((it['id'] + 't', it['en'].replace(' / ', ', '), V['term']))
        clips.append((it['id'] + 'e', it['ex'], V['ex']))
for i, t in enumerate(G['traps']):
    t['id'] = f'tr{i}'; clips.append((t['id'], t['ex'], V['ex']))
for i, d in enumerate(G['drill']):
    d['id'] = f'dr{i}'; clips.append((d['id'], d['t'], V['drill']))

GAP = 0.35
parts, t, pos = [np.zeros(int(A.SR * .2), np.float32)], .2, {}
for cid, text, voice in clips:
    plain = ''.join(c for c in A.unicodedata.normalize('NFKD', text) if not A.unicodedata.combining(c))
    audio, _ = A.synth(plain, voice, sp)
    loud = np.where(np.abs(audio) > 0.004)[0]
    if len(loud):
        audio = audio[max(0, loud[0] - int(A.SR * .03)):min(len(audio), loud[-1] + int(A.SR * .08))]
    d = len(audio) / A.SR
    pos[cid] = [round(t, 3), round(t + d, 3)]
    parts += [audio, np.zeros(int(A.SR * GAP), np.float32)]
    t += d + GAP
    print(cid, f'{d:.2f}s', flush=True)
pcm = np.concatenate(parts); pcm *= 0.89 / (float(np.max(np.abs(pcm))) or 1)
base = f"guide.v{G['v']}"
wav, mp3 = os.path.join(A.OUT, base + '.wav'), os.path.join(A.OUT, base + '.mp3')
sf.write(wav, pcm, A.SR)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9', '-ac', '1', '-ar', '24000', '-b:a', '64k', mp3], check=True)
os.remove(wav)
G['audio'] = f'ml-map/{base}.mp3'; G['clips'] = pos; G['dur'] = round(len(pcm) / A.SR, 2)
json.dump(G, open(os.path.join(A.OUT, base + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('TAYYOR:', mp3, f"{G['dur']:.0f} s,", len(pos), 'klip')
