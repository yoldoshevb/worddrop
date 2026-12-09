"""Fransuzcha ovoz yaratish uchun umumiy yordamchi: ayol — Kokoro (ff_siwis), erkak — Piper (tanlanadi).

Muhit o'zgaruvchilari:
  FR_KOKORO_DIR  — kokoro-v1.0.int8.onnx va voices-v1.0.bin papkasi
  Rollar: 'f' — ayol (Kokoro ff_siwis); 'm1' — erkak, Piper tom; 'm2' — erkak, Piper pierre (upmc, 1-spiker);
          'm' — 'm1' bilan bir xil. FR_MALE=ff_siwis bo'lsa, erkak rollari ham ayol ovozida (Piper yo'q muhit uchun).
  FR_PIPER_DIR   — Piper .onnx va .onnx.json fayllari papkasi
synth(matn, rol) → (numpy float32, 24 kHz). Ikkala ovoz bir xil balandlikka (RMS) keltiriladi.
"""
import os, subprocess, tempfile
import numpy as np, soundfile as sf

SR = 24000
FEMALE = 'ff_siwis'
MALE_OFF = os.environ.get('FR_MALE', '') == 'ff_siwis'
ROLE = {'m': 'piper:tom', 'm1': 'piper:tom', 'm2': 'piper:pierre'}
PIPER = {'piper:tom': ('fr_FR-tom-medium', None), 'piper:pierre': ('fr_FR-upmc-medium', 1)}
_k = None

def _kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        d = os.environ.get('FR_KOKORO_DIR', '/tmp/kok')
        _k = Kokoro(os.path.join(d, 'kokoro-v1.0.int8.onnx'), os.path.join(d, 'voices-v1.0.bin'))
    return _k

def _norm(a, target=0.10):   # Kokoro ovozining odatiy RMS darajasi
    a = a.astype(np.float32)
    rms = float(np.sqrt(np.mean(a * a))) if len(a) else 0.0
    if rms > 1e-5:
        a = a * (target / rms)
    peak = float(np.max(np.abs(a))) if len(a) else 0.0
    if peak > 0.97:
        a = a * (0.97 / peak)
    return a

def _piper(text, name, speaker, speed):
    d = os.environ.get('FR_PIPER_DIR', '/tmp/piper')
    with tempfile.TemporaryDirectory() as td:
        raw, wav = os.path.join(td, 'r.wav'), os.path.join(td, 'o.wav')
        cmd = ['python3', '-m', 'piper', '-m', os.path.join(d, name + '.onnx'), '-f', raw, '--length-scale', str(round(1 / speed, 3))]
        if speaker is not None:
            cmd += ['-s', str(speaker)]
        subprocess.run(cmd, input=text.encode('utf-8'), check=True, capture_output=True)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-ac', '1', '-ar', str(SR), wav], check=True)
        a, _ = sf.read(wav, dtype='float32')
    return a

def voice_for(role):
    if role in ROLE and not MALE_OFF:
        return ROLE[role]
    return FEMALE

def synth(text, role='f', speed=0.9):
    v = voice_for(role)
    if v in PIPER:
        name, spk = PIPER[v]
        a = _piper(text, name, spk, speed)
    else:
        a, _ = _kokoro().create(text, voice=v, speed=speed, lang='fr-fr')
    return _norm(a), v
