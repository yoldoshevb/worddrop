#!/usr/bin/env python3
"""Multilevel Listening Part 3 (speakerlar) uchun Kokoro ovozlari.

To'plamlar:  content/ml-sp/<id>.json → fronted/ml-sp/<id>.v<N>.mp3 + .json
   Yozuv: ko'rsatma (diktor) → «Speaker one.» → 1-speaker → … → 4-speaker.
   JSON'da: bo'limlar (intro, s1..s4: label boshi, matn boshi, oxiri) va har so'zning vaqti.
   Imtihonda butun yozuv (s1 boshidan) ikki marta qo'yiladi — frontend shu vaqtlardan foydalanadi.
Darslik:   content/ml-sp/guide.json → fronted/ml-sp/guide.v<N>.mp3 + .json (klip sprite)
Ishlatish:
  python3 tools/mlsp_audio.py            # hamma to'plam (+ index)  [--force]
  python3 tools/mlsp_audio.py --guide    # darslik sprite
O'rnatish: tools/mlmap_audio.py boshidagi bilan bir xil (Kokoro + espeakng-loader).
"""
import glob, json, os, subprocess, sys, unicodedata
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mlmap_audio as A

SR = A.SR
OUT = os.path.join(A.ROOT, 'fronted', 'ml-sp')
SRC = os.path.join(A.ROOT, 'content', 'ml-sp')
NUM = ['one', 'two', 'three', 'four']

def plain(t):
    p = ''.join(c for c in unicodedata.normalize('NFKD', t) if not unicodedata.combining(c))
    assert len(p) == len(t), t
    return p

def clip(text, voice, speed):
    """Ovoz + so'z vaqtlari (boshidagi/oxiridagi jimlik kesilgan)."""
    p = plain(text)
    audio, toks = A.synth(p, voice, speed)
    loud = np.where(np.abs(audio) > 0.004)[0]
    a0, a1 = (max(0, loud[0] - int(SR * .03)), min(len(audio), loud[-1] + int(SR * .07))) if len(loud) else (0, len(audio))
    audio = audio[a0:a1]; sh = a0 / SR
    ws = A.words_of(p, [(x, y - sh, z - sh) for x, y, z in toks])
    return audio, ws

def mp3(pcm, base):
    pcm = pcm * (0.89 / (float(np.max(np.abs(pcm))) or 1.0))
    os.makedirs(OUT, exist_ok=True)
    wav, out = os.path.join(OUT, base + '.wav'), os.path.join(OUT, base + '.mp3')
    sf.write(wav, pcm, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9',
                    '-ac', '1', '-ar', '24000', '-b:a', '64k', out], check=True)
    os.remove(wav)

def build(T):
    sp = T.get('speed', 0.95)
    parts, t = [np.zeros(int(SR * .4), np.float32)], .4
    def add(audio, gap_after):
        nonlocal t
        s = t; parts.append(audio); t += len(audio) / SR
        e = t; parts.append(np.zeros(int(SR * gap_after), np.float32)); t += gap_after
        return round(s, 3), round(e, 3)
    a, _ = clip(T['intro'], T['narr'], sp)
    T['sec'] = {'intro': list(add(a, 1.4))}
    for i, S in enumerate(T['speakers']):
        la, _ = clip(f"Speaker {NUM[i]}.", T['narr'], sp)
        l0, l1 = add(la, .75)
        ma, ws = clip(S['t'], S['v'], sp)
        m0, m1 = add(ma, 1.8 if i < 3 else .8)
        S['start'], S['t0'], S['end'] = l0, m0, m1
        S['w'] = [[x, y, round(c + m0, 3), round(d + m0, 3)] for x, y, c, d in ws]
        print(f"{T['id']} speaker {i+1} {S['v']} {m1-m0:5.2f}s {len(ws)} so'z", flush=True)
    pcm = np.concatenate(parts)
    base = f"{T['id']}.v{T['v']}"
    mp3(pcm, base)
    T['audio'] = f'ml-sp/{base}.mp3'; T['dur'] = round(len(pcm) / SR, 2)
    json.dump(T, open(os.path.join(OUT, base + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

def reuse(T):
    old = os.path.join(OUT, f"{T['id']}.v{T['v']}.json")
    if '--force' in sys.argv or not os.path.exists(old) or not os.path.exists(old[:-5] + '.mp3'):
        return False
    O = json.load(open(old, encoding='utf-8'))
    same = (O.get('intro') == T['intro'] and O.get('narr') == T['narr'] and O.get('speed') == T.get('speed')
            and all(a['t'] == b['t'] and a['v'] == b['v'] for a, b in zip(O['speakers'], T['speakers'])))
    if not same:
        return False
    for a, b in zip(T['speakers'], O['speakers']):
        for k in ('start', 't0', 'end', 'w'):
            a[k] = b[k]
    for k in ('audio', 'dur', 'sec'):
        T[k] = O[k]
    json.dump(T, open(old, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(T['id'], ": matn o'zgarmagan — ovoz qayta ishlatildi")
    return True

def index():
    idx = []
    for f in sorted(glob.glob(os.path.join(OUT, '*.v*.json'))):
        if os.path.basename(f).startswith(('index.', 'guide.', 'course.')):
            continue
        d = json.load(open(f, encoding='utf-8'))
        idx.append({'id': d['id'], 'v': d['v'], 'order': d['order'], 'title': d['title'], 'uz': d['title_uz'],
                    'dur': d['dur'], 'file': f"ml-sp/{os.path.basename(f)}"})
    idx.sort(key=lambda x: (x['order'], x['id']))
    json.dump({'tests': idx}, open(os.path.join(OUT, 'index.v1.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('index.v1.json:', len(idx), "ta to'plam")

VOX = ['bf_emma', 'am_michael', 'bf_alice', 'bm_daniel', 'af_heart', 'bm_fable', 'bf_lily', 'bm_lewis']

def guide():
    G = json.load(open(os.path.join(SRC, 'guide.json'), encoding='utf-8'))
    sp = 0.93
    clips, n = [], 0
    def voice():
        nonlocal n
        n += 1
        return VOX[n % len(VOX)]
    for s in G['sections']:
        for i, it in enumerate(s['items']):
            it['id'] = f"{s['id']}{i}"
            if s['id'] == 'para':
                clips.append((it['id'], it['h'], voice()))
            elif s['id'] == 'feel':
                clips.append((it['id'] + 't', it['en'], 'bm_george'))
                clips.append((it['id'], it['ex'], voice()))
            else:
                clips.append((it['id'], it['ex'], voice()))
    for i, d in enumerate(G['drills']):
        d['id'] = f'd{i}'
        clips.append((d['id'], d['ex'], voice()))
    parts, t, pos = [np.zeros(int(SR * .2), np.float32)], .2, {}
    for cid, text, v in clips:
        audio, ws = clip(text, v, sp)
        d = len(audio) / SR
        pos[cid] = [round(t, 3), round(t + d, 3)]
        parts += [audio, np.zeros(int(SR * .4), np.float32)]; t += d + .4
        print(cid, v, f'{d:.2f}s', flush=True)
    base = f"guide.v{G['v']}"
    mp3(np.concatenate(parts), base)
    G['audio'] = f'ml-sp/{base}.mp3'; G['clips'] = pos; G['dur'] = round(t, 2)
    json.dump(G, open(os.path.join(OUT, base + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('TAYYOR:', base, f'{t:.0f} s,', len(pos), 'klip')

def course():
    """Kurs: har bo'lim uchun alohida sprite (fronted/ml-sp/c1/<id>.mp3) + course.v1.json (mazmun + klip vaqtlari)."""
    C = json.load(open(os.path.join(SRC, 'course.json'), encoding='utf-8'))
    sp, outd = 0.93, os.path.join(OUT, 'c1')
    os.makedirs(outd, exist_ok=True)
    n = 0
    def voice():
        nonlocal n
        n += 1
        return VOX[n % len(VOX)]
    units = dict(C['skills']); units.update({u['id']: u for u in C['topics']})
    for uid, U in units.items():
        clips = []
        if uid == 'para':
            clips = [(f'p{i}', it['h'], voice()) for i, it in enumerate(U['items'])]
        elif uid == 'feel':
            for i, it in enumerate(U['items']):
                clips += [(f'f{i}t', it['en'], 'bm_george'), (f'f{i}', it['ex'], voice())]
        elif uid == 'signal':
            clips = [(f's{i}', it['ex'], voice()) for i, it in enumerate(U['items'])]
        elif uid == 'gram':
            clips = [(f'g{i}', it['ex'], voice()) for i, it in enumerate(U['items'])]
        elif uid == 'trap':
            clips = [(f'y{i}', it['ex'], voice()) for i, it in enumerate(U['items'])] + [(f'd{i}', it['ex'], voice()) for i, it in enumerate(U['drills'])]
        elif 'vocab' in U:
            clips = [(f'v{i}', it['en'].replace('–', ' '), 'bm_george') for i, it in enumerate(U['vocab'])]
            clips += [(f'p{i}', it['h'], voice()) for i, it in enumerate(U['pairs'])]
            clips += [(f't{i}', it['ex'], voice()) for i, it in enumerate(U['traps'])]
            mv = ['bf_emma', 'am_michael', 'bf_lily', 'bm_daniel', 'af_heart', 'bm_fable']
            k = sum(map(ord, uid)) % 6
            clips += [(f'm{i}', s['t'], mv[(k + i * 2) % 6]) for i, s in enumerate(U['match']['sp'])]
        if not clips:
            continue
        mp = os.path.join(outd, f'{uid}.mp3')
        if os.path.exists(mp) and '--force' not in sys.argv and os.path.exists(mp + '.pos'):
            U['clips'] = json.load(open(mp + '.pos'))
            print(uid, 'tayyor (qayta ishlatildi)'); continue
        parts, t, pos = [np.zeros(int(SR * .15), np.float32)], .15, {}
        for cid, text, v in clips:
            audio, _ = clip(text, v, sp)
            d = len(audio) / SR
            pos[cid] = [round(t, 3), round(t + d, 3)]
            parts += [audio, np.zeros(int(SR * .35), np.float32)]; t += d + .35
        pcm = np.concatenate(parts) * 1.0
        pcm = pcm * (0.89 / (float(np.max(np.abs(pcm))) or 1.0))
        wav = mp[:-4] + '.wav'
        sf.write(wav, pcm, SR)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=9',
                        '-ac', '1', '-ar', '24000', '-b:a', '56k', mp], check=True)
        os.remove(wav)
        json.dump(pos, open(mp + '.pos', 'w'))
        U['clips'] = pos
        print(uid, f'{t:.0f} s,', len(pos), 'klip', flush=True)
    for uid, U in units.items():
        if uid in C['skills']: C['skills'][uid] = U
    C['audio'] = 'ml-sp/c1/'
    json.dump(C, open(os.path.join(OUT, f"course.v{C['v']}.json"), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('TAYYOR: course.v1.json')

if __name__ == '__main__':
    if '--guide' in sys.argv:
        guide(); sys.exit()
    if '--course' in sys.argv:
        course(); sys.exit()
    files = [a for a in sys.argv[1:] if not a.startswith('--')] or sorted(glob.glob(os.path.join(SRC, '*.json')))
    for f in files:
        if os.path.basename(f) == 'guide.json':
            continue
        T = json.load(open(f, encoding='utf-8'))
        if not reuse(T):
            build(T)
            print(f"TAYYOR: {T['id']} ({T['dur']:.1f} s)")
    index()
