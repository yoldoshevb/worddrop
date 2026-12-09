#!/usr/bin/env python3
"""Fransuzcha tinglash darslarini tools/fr_listen_src.json dan yasaydi.

Ishlatish:
  python3 tools/fr_listen_build.py <model papkasi>
Natija: fronted/listening-fr/audio/<id>.mp3 va fronted/listening-fr/lessons.json
(format inglizcha tinglash darslari bilan bir xil; har qatorning boshlanish vaqti t avtomatik hisoblanadi).
Ovoz: ayol — Kokoro ff_siwis, erkak — FR_MALE (tools/fr_tts.py).
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fr_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_dir = sys.argv[1]
os.environ.setdefault('FR_KOKORO_DIR', model_dir)
SR = fr_tts.SR
src = json.load(open(os.path.join(ROOT, 'tools', 'fr_listen_src.json'), encoding='utf-8'))
out_dir = os.path.join(ROOT, 'fronted', 'listening-fr')
os.makedirs(os.path.join(out_dir, 'audio'), exist_ok=True)

def line_text(toks):
    s = ' '.join(t if isinstance(t, str) else t['a'] for t in toks)
    s = re.sub(r'\s+([.,])', r'\1', s)          # fransuzcha ? ! : oldidagi probel qoladi
    return re.sub(r'\s+', ' ', s).strip()

lessons = []
for L in src:
    parts, t, lines, prev = [np.zeros(int(SR * 0.4), np.float32)], 0.4, [], None
    for ln in L['lines']:
        if prev is not None:
            gap = 0.55 if prev == ln['sp'] else 0.85
            parts.append(np.zeros(int(SR * gap), np.float32)); t += gap
        audio, _ = fr_tts.synth(line_text(ln['toks']), ln.get('v'), speed=0.88)
        lines.append({'sp': ln['sp'], 't': round(max(0, t - 0.15), 2), 'toks': ln['toks']})
        parts.append(audio.astype(np.float32)); t += len(audio) / SR; prev = ln['sp']
    parts.append(np.zeros(int(SR * 0.6), np.float32)); t += 0.6
    wav = os.path.join(out_dir, 'audio', L['id'] + '.wav'); mp3 = wav[:-4] + '.mp3'
    sf.write(wav, np.concatenate(parts), SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '56k', mp3], check=True)
    os.remove(wav)
    ver = hashlib.md5(open(mp3, 'rb').read()).hexdigest()[:8]   # audio o'zgarsa manzil ham o'zgaradi (kesh)
    lessons.append({'id': L['id'], 'title': L['title'], 'subtitle': L['subtitle'], 'audioUrl': 'listening-fr/audio/' + L['id'] + '.mp3?v=' + ver,
                    'startAt': 0, 'maxTime': round(t, 1), 'lines': lines})
    print(L['id'], f'{t:.1f} s', flush=True)
json.dump(lessons, open(os.path.join(out_dir, 'lessons.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('TAYYOR', len(lessons))
