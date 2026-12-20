#!/usr/bin/env python3
"""Multilevel Speaking Part 1.1: savol (imtihonchi ovozi) va namuna javob (nomzod ovozi) — mavzu bo'yicha sprite.
fronted/ml-sk/p11.v1.json → fronted/ml-sk/a1/<mavzu>.mp3 + p11.audio.v1.json ({id: {q:[s,e], m:[s,e], w:[[so'z,s,e]…]}})
Ishlatish: python3 tools/mlsk_audio.py   (O'rnatish: tools/mlmap_audio.py boshidagi kabi)
"""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlsp_audio as P
import mlmap_audio as A
SR = A.SR
ROOT = A.ROOT
D = json.load(open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p11.v1.json')))
OUTD = os.path.join(ROOT, 'fronted', 'ml-sk', 'a1')
EXAM, CANDS = 'bf_emma', ['am_michael', 'af_heart', 'bm_george', 'af_bella']
P.OUT = OUTD
pos = {}
for ti, T in enumerate(D['topics']):
    Q = [q for q in D['qs'] if q['tp'] == T['id']]
    parts, t = [np.zeros(int(SR * .3), np.float32)], .3
    for qi, q in enumerate(Q):
        qa, _ = P.clip(q['q'], EXAM, 0.95)
        s0 = t; parts.append(qa); t += len(qa) / SR; s1 = t
        parts.append(np.zeros(int(SR * .8), np.float32)); t += .8
        txt = ' '.join(x[1] for x in q['m'])
        ma, ws = P.clip(txt, CANDS[(ti + qi) % len(CANDS)], 0.97)
        m0 = t; parts.append(ma); t += len(ma) / SR; m1 = t
        parts.append(np.zeros(int(SR * 1.0), np.float32)); t += 1.0
        pos[q['id']] = {'a': f"ml-sk/a1/{T['id']}.v1.mp3", 'q': [round(s0, 3), round(s1, 3)], 'm': [round(m0, 3), round(m1, 3)],
                        'w': [[x, y, round(c + m0, 3), round(d + m0, 3)] for x, y, c, d in ws]}
        print(T['id'], q['id'], f"q {s1-s0:4.1f}s  m {m1-m0:4.1f}s", flush=True)
    P.mp3(np.concatenate(parts), f"{T['id']}.v1")
json.dump(pos, open(os.path.join(ROOT, 'fronted', 'ml-sk', 'p11.audio.v1.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(pos))
