"""Make real-voice MP3s for listening with Kokoro TTS (Apache-2.0, free).

Listening pages:  LIS_COLLECT=1 node gen.js   ->  python3 tools/listening_audio.py n5 [n4 | n2-3 ...]
Mock tests:       MOCK_COLLECT=1 node gen.js  ->  python3 tools/listening_audio.py --mock n5 [n4 ...]
  (mock files are named by a hash of their lines, so only new or changed questions are made)
The "Make audio" GitHub Action runs the mock step for every level in parallel.

Needs: pip install kokoro-onnx "misaki[ja]" soundfile, ffmpeg, and kokoro-v1.0.onnx (or .int8.onnx)
+ voices-v1.0.bin in $KOKORO_DIR (default /home/claude/tts).
"""
import json, os, re, sys, subprocess, tempfile, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from misaki import ja

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KD = os.environ.get("KOKORO_DIR", "/home/claude/tts")
MODEL = next(m for m in ("kokoro-v1.0.onnx", "kokoro-v1.0.int8.onnx") if os.path.exists(os.path.join(KD, m)))
k = Kokoro(os.path.join(KD, MODEL), os.path.join(KD, "voices-v1.0.bin"))
g2p = ja.JAG2P()
VOICE = {"F": "jf_alpha", "F2": "jf_nezumi", "M": "jm_kumo", "M2": "jm_kumo", "N": "jf_gongitsune"}
SPEED = {"n5": 0.85, "n4": 0.9, "n3": 0.95, "n2": 1.0, "n1": 1.0}
# Latin letters the Japanese reader would otherwise skip or misread.
WORDS = [("Wi-Fi", "ワイファイ"), ("SNS", "エスエヌエス"), ("ATM", "エーティーエム"), ("JLPT", "ジェイエルピーティー"),
         ("ABC", "エービーシー"), ("IT", "アイティー"), ("CD", "シーディー")]
LETTER = dict(zip("ABCDENS", ["エー", "ビー", "シー", "ディー", "イー", "エヌ", "エス"]))

def clean(text):
    text = text.translate({ord(c): ord(c) - 0xFEE0 for c in "ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ"})
    for a, b in WORDS: text = text.replace(a, b)
    return re.sub(r"[A-Z]", lambda m: LETTER.get(m.group(0), m.group(0)), text)

def say(text, v, sp):
    r = g2p(clean(text)); ph = r[0] if isinstance(r, tuple) else r
    return k.create(ph, voice=VOICE[v], speed=sp * (0.92 if v == "M2" else 1), is_phonemes=True)

def make(lines, sp, dest):
    parts, sr = [], 24000
    for j, (v, text) in enumerate(lines):
        a, sr = say(text, v, sp)
        nxt = lines[j + 1][0] if j + 1 < len(lines) else None
        gap = 1.0 if (v == "N" and j == 0) or (nxt == "N" and v != "N") else 0.45
        parts += [a, np.zeros(int(sr * gap), dtype=a.dtype)]
    wav = np.concatenate([np.zeros(int(sr * 0.4), dtype=parts[0].dtype)] + parts)
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, wav, sr)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f.name, "-ac", "1", "-b:a", "48k", dest], check=True)
    return len(wav) / sr

args = sys.argv[1:]
if args and args[0] == "--mock":
    lvs = args[1:] or list(SPEED)
    need = json.load(open(os.path.join(ROOT, "data/.mock-need.json"), encoding="utf-8"))
    out = os.path.join(ROOT, "audio/mock"); os.makedirs(out, exist_ok=True)
    todo = [(h, x) for h, x in need.items() if x["lv"] in lvs and not os.path.exists(os.path.join(out, h + ".mp3"))]
    for i, (h, x) in enumerate(todo, 1):
        sec = make(x["lines"], SPEED[x["lv"]], os.path.join(out, h + ".mp3"))
        print(f"{i}/{len(todo)} {x['lv']} {h} {sec:.1f}s", flush=True)
else:
    lvs = args or ["n5"]  # a level ("n4") or single files ("n2-3")
    need = json.load(open(os.path.join(ROOT, "data/.lis-need.json"), encoding="utf-8"))
    out = os.path.join(ROOT, "audio/listening"); os.makedirs(out, exist_ok=True)
    for key, lines in need.items():
        if key.split("-")[0] not in lvs and key not in lvs: continue
        print(key, round(make(lines, SPEED[key.split("-")[0]], os.path.join(out, key + ".mp3")), 1), "s", flush=True)
