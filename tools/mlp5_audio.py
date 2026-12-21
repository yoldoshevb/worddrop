#!/usr/bin/env python3
"""Multilevel Listening Part 5 ovozi: har test — bitta mp3 (3 extract). Natija: fronted/ml-p5/<t>.v1.mp3 + tests.v1.json
Har extract: n=[narrator boshi, oxiri], s/e = dialog boshi/oxiri, L=[[s,e,[[cs,ce,t0,t1]..]]] (cs — extract matnidagi o'rin)."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlsp_audio as P
import mlmap_audio as A
SR = A.SR; ROOT = A.ROOT; OUT = os.path.join(ROOT, 'fronted', 'ml-p5'); P.OUT = OUT
D = json.load(open(os.path.join(OUT, 'tests.src.json')))
NUM = ['one', 'two', 'three']; NARR = 'bm_george'
for T in D['tests']:
    parts, t = [np.zeros(int(SR * .3), np.float32)], .3
    def add(a, gap):
        global t
        s = t; parts.append(a); t += len(a) / SR; e = t; parts.append(np.zeros(int(SR * gap), np.float32)); t += gap; return round(s, 3), round(e, 3)
    for i, E in enumerate(T['ex']):
        na, _ = P.clip(f"Extract {NUM[i]}. {E['intro']}", 'bf_emma' if NARR in E['v'] else NARR, 0.95)
        E['n'] = list(add(na, 1.0))
        L, off = [], 0
        vm = {'S': E['v'][0], 'W': E['v'][0], 'M': E['v'][-1]}
        for j, (who, txt) in enumerate(E['lines']):
            a, ws = P.clip(txt, vm[who], 0.97)
            s, e = add(a, .45 if j < len(E['lines']) - 1 else 1.6)
            L.append([s, e, [[x + off, y + off, round(c + s, 3), round(d + s, 3)] for x, y, c, d in ws]])
            off += len(txt) + 1
        E['L'] = L; E['s'] = L[0][0]; E['e'] = L[-1][1]
        print(T['id'], i, round(E['e'] - E['s'], 1), flush=True)
    P.mp3(np.concatenate(parts), T['id'] + '.v1'); T['audio'] = f"ml-p5/{T['id']}.v1.mp3"; T['dur'] = round(t, 2)
json.dump(D, open(os.path.join(OUT, 'tests.v1.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok')
