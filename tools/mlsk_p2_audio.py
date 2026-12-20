#!/usr/bin/env python3
"""Multilevel Speaking Part 2: har rasm — imtihonchi 3 savolni o'qiydi + 2 daqiqalik namuna.
fronted/ml-sk/p2.v1.json → fronted/ml-sk/a4/<id>.v1.mp3 + p2.audio.v1.json ({id: {a, q:[s,e], m:[s,e], w}})"""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlsp_audio as P
import mlmap_audio as A
SR = A.SR; ROOT = A.ROOT
D = json.load(open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p2.v1.json')))
P.OUT = os.path.join(ROOT, 'fronted', 'ml-sk', 'a4')
EXAM, CANDS = 'bf_emma', ['am_michael', 'af_heart', 'bm_george', 'af_bella']
pos = {}
for i, X in enumerate(D['pics']):
    parts, t = [np.zeros(int(SR * .3), np.float32)], .3
    qa, _ = P.clip(' '.join(X['qs']), EXAM, 0.95); s0 = t; parts.append(qa); t += len(qa) / SR; s1 = t
    parts.append(np.zeros(int(SR * .8), np.float32)); t += .8
    ma, ws = P.clip(' '.join(s for _, s in X['m']), CANDS[(i + 1) % 4], 0.97); m0 = t; parts.append(ma); t += len(ma) / SR
    parts.append(np.zeros(int(SR * .6), np.float32)); t += .6
    P.mp3(np.concatenate(parts), f"{X['id']}.v1")
    pos[X['id']] = {'a': f"ml-sk/a4/{X['id']}.v1.mp3", 'q': [round(s0, 3), round(s1, 3)], 'm': [round(m0, 3), round(m0 + len(ma) / SR, 3)], 'w': [[x, y, round(c + m0, 3), round(d + m0, 3)] for x, y, c, d in ws]}
    print(X['id'], round(len(ma) / SR, 1), flush=True)
json.dump(pos, open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p2.audio.v1.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(pos))
