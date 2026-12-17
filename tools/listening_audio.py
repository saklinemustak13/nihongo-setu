"""Make real-voice MP3s for the listening dialogues with Kokoro TTS (Apache-2.0, free).
Usage: LIS_COLLECT=1 node gen.js  ->  python3 tools/listening_audio.py n5 [n4 ...]
Needs: pip install kokoro-onnx "misaki[ja]" soundfile; kokoro-v1.0.int8.onnx + voices-v1.0.bin in $KOKORO_DIR."""
import json, os, sys, subprocess, tempfile, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from misaki import ja
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KD = os.environ.get("KOKORO_DIR", "/home/claude/tts")
k = Kokoro(os.path.join(KD, "kokoro-v1.0.int8.onnx"), os.path.join(KD, "voices-v1.0.bin"))
g2p = ja.JAG2P()
VOICE = {"F": "jf_alpha", "F2": "jf_nezumi", "M": "jm_kumo", "M2": "jm_kumo", "N": "jf_gongitsune"}
SPEED = {"n5": 0.85, "n4": 0.9, "n3": 0.95, "n2": 1.0, "n1": 1.0}
need = json.load(open(os.path.join(ROOT, "data/.lis-need.json"), encoding="utf-8"))
out = os.path.join(ROOT, "audio/listening"); os.makedirs(out, exist_ok=True)
lvs = sys.argv[1:] or ["n5"]  # a level ("n4") or single files ("n2-3")
READ = {"IT": "アイティー", "SNS": "エスエヌエス", "JLPT": "ジェイエルピーティー"}
def say(text, v, sp):
    for a, b in READ.items(): text = text.replace(a, b)
    r = g2p(text); ph = r[0] if isinstance(r, tuple) else r
    a, sr = k.create(ph, voice=VOICE[v], speed=sp * (0.95 if v == "M2" else 1), is_phonemes=True)
    return a, sr
for key, lines in need.items():
    lv = key.split("-")[0]
    if lv not in lvs and key not in lvs: continue
    sp = SPEED[lv]; parts = []; sr = 24000
    for j, (v, text) in enumerate(lines):
        a, sr = say(text, v, sp)
        gap = 1.0 if (v == "N" and j == 0) or (j + 1 < len(lines) and lines[j + 1][0] == "N" and v != "N") else 0.45
        parts += [a, np.zeros(int(sr * gap), dtype=a.dtype)]
    wav = np.concatenate([np.zeros(int(sr * 0.4), dtype=parts[0].dtype)] + parts)
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, wav, sr)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f.name, "-ac", "1", "-b:a", "48k", os.path.join(out, key + ".mp3")], check=True)
    print(key, round(len(wav) / sr, 1), "s")
