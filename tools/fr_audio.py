#!/usr/bin/env python3
"""Fransuz tili rejimidagi ovozlarni Kokoro (ff_siwis) bilan MP3 ga aylantiradi.

Ishlatish:
  pip install kokoro-onnx soundfile piper-tts
  # erkak ovozi (dialoglar): FR_MALE=piper:tom yoki piper:pierre, FR_PIPER_DIR=<Piper modellari> (tools/fr_tts.py)
  # model: github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/{kokoro-v1.0.int8.onnx,voices-v1.0.bin}
  node tools/fr_audio_texts.mjs > /tmp/fr_texts.json
  python3 tools/fr_audio.py /tmp/fr_texts.json <model papkasi> fronted/fr-audio

Natija: fronted/fr-audio/<xesh>.mp3 (mono, 24 kHz, 48 kbit/s) va fronted/fr-audio/index.json
({xesh: ovoz}). Ilova (fr-audio.v1.js) index.json dagi xesh bo'lsa shu faylni, bo'lmasa qurilma ovozini ishlatadi.
Qayta ishga tushirilsa mavjud fayllar o'tkazib yuboriladi. Erkak ovozi qo'shilganda MALE ni o'zgartiring:
index.json dagi ovozi mos kelmagan yozuvlar qayta yaratiladi.
"""
import json, os, subprocess, sys, time
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fr_tts

texts_path, model_dir, out_dir = sys.argv[1], sys.argv[2], sys.argv[3]
os.environ.setdefault('FR_KOKORO_DIR', model_dir)
os.makedirs(out_dir, exist_ok=True)
items = json.load(open(texts_path, encoding='utf-8'))
idx_path = os.path.join(out_dir, 'index.json')
index = json.load(open(idx_path)) if os.path.exists(idx_path) else {}
SR = fr_tts.SR
t0 = time.time(); made = 0
for i, it in enumerate(items, 1):
    h, text = it['h'], it['t']
    voice = fr_tts.voice_for(it.get('v'))
    mp3 = os.path.join(out_dir, h + '.mp3')
    if os.path.exists(mp3) and index.get(h) == voice:
        continue
    short = len(text) <= 14
    try:
        audio, _ = fr_tts.synth(text, it.get('v'), speed=0.85 if short else 0.9)
    except Exception as e:
        print('XATO', h, text, e, flush=True); continue
    if audio is None or len(audio) < SR * 0.15:
        print('BO\'SH', h, text, flush=True); continue
    pcm = np.concatenate([np.zeros(int(SR * 0.08), np.float32), audio.astype(np.float32), np.zeros(int(SR * 0.12), np.float32)])
    wav = mp3[:-4] + '.wav'
    sf.write(wav, pcm, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '48k', mp3], check=True)
    os.remove(wav)
    index[h] = voice; made += 1
    if made % 25 == 0:
        json.dump(index, open(idx_path, 'w'), separators=(',', ':'), sort_keys=True)
        print(f'[{i}/{len(items)}] {made} ta yangi, {time.time() - t0:.0f} s', flush=True)
# matnlar ro'yxatida yo'q eski fayllarni olib tashlaymiz
keep = {it['h'] for it in items}
for h in list(index):
    if h not in keep:
        try: os.remove(os.path.join(out_dir, h + '.mp3'))
        except FileNotFoundError: pass
        index.pop(h)
json.dump(index, open(idx_path, 'w'), separators=(',', ':'), sort_keys=True)
print(f'TAYYOR: {made} ta yangi, jami {len(index)}, {time.time() - t0:.0f} s', flush=True)
