#!/usr/bin/env python3
"""Multilevel Speaking Part 1.2: har juftlik uchun sprite — 3 savol (imtihonchi) + 3 namuna (nomzod).
fronted/ml-sk/p12.v1.json → fronted/ml-sk/a2/<id>.v1.mp3 + p12.audio.v1.json ({id: {a, q:[[s,e]×3], m:[[s,e]×3], w:[[[cs,ce,t0,t1]…]×3]}})
"""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlsp_audio as P
import mlmap_audio as A
SR = A.SR; ROOT = A.ROOT
D = json.load(open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p12.v1.json')))
P.OUT = os.path.join(ROOT, 'fronted', 'ml-sk', 'a2')
EXAM, CANDS = 'bf_emma', ['af_heart', 'am_michael', 'af_bella', 'bm_george']
pos = {}
for pi, X in enumerate(D['pairs']):
    parts, t = [np.zeros(int(SR * .3), np.float32)], .3
    r = {'a': f"ml-sk/a2/{X['id']}.v1.mp3", 'q': [], 'm': [], 'w': []}
    v = CANDS[pi % len(CANDS)]
    for i in range(3):
        qa, _ = P.clip(X['qs'][i], EXAM, 0.95)
        s0 = t; parts.append(qa); t += len(qa) / SR; r['q'].append([round(s0, 3), round(t, 3)])
        parts.append(np.zeros(int(SR * .8), np.float32)); t += .8
        ma, ws = P.clip(' '.join(s for _, s in X['m'][i]), v, 0.97)
        m0 = t; parts.append(ma); t += len(ma) / SR; r['m'].append([round(m0, 3), round(t, 3)])
        r['w'].append([[x, y, round(c + m0, 3), round(d + m0, 3)] for x, y, c, d in ws])
        parts.append(np.zeros(int(SR * 1.0), np.float32)); t += 1.0
    P.mp3(np.concatenate(parts), f"{X['id']}.v1"); pos[X['id']] = r
    print(X['id'], [round(b - a, 1) for a, b in r['m']], flush=True)
json.dump(pos, open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p12.audio.v1.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(pos))
