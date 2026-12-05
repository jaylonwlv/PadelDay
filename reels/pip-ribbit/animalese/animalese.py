# Animalese-style babble: every letter of a line plays a tiny, sped-up, pitched-up letter sound.
import numpy as np, wave, random, re, sys, os, json
D = os.path.dirname(os.path.abspath(__file__)); SR = 48000
def read(p):
    w = wave.open(p); n = w.getnframes(); sr = w.getframerate()
    x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    # trim leading/trailing silence
    idx = np.where(np.abs(x) > 0.02)[0]; x = x[idx[0]:idx[-1]] if len(idx) else x
    return x, sr
LET = {}
for f in os.listdir(os.path.join(D, "letters")):
    x, sr = read(os.path.join(D, "letters", f)); LET[f[0]] = (x, sr)
def resample(x, factor):  # factor >1 = faster + higher
    n = max(8, int(len(x) / factor)); return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)
def babble(text, voice, seed=1):
    rnd = random.Random(seed)
    base = {"pip": 2.55, "ribbit": 1.75}[voice]       # pitch/speed multiplier
    jit = {"pip": 0.10, "ribbit": 0.22}[voice]       # how bouncy
    clip = {"pip": 0.060, "ribbit": 0.068}[voice]     # seconds of sound per letter
    out = []; letters = [c for c in text]
    q = text.strip().endswith("?")
    for i, c in enumerate(letters):
        lc = c.lower()
        if lc in LET:
            x, sr = LET[lc]
            f = base * (1 + rnd.uniform(-jit, jit))
            if c.isupper(): f *= 1.18                   # SHOUTING letters are higher
            if q and i > len(letters) * 0.7: f *= 1 + 0.35 * (i - len(letters) * 0.7) / (len(letters) * 0.3)  # questions rise
            y = resample(x, f)  # faster and higher by f
            y = np.interp(np.linspace(0, len(y) - 1, int(len(y) * SR / sr)), np.arange(len(y)), y)  # to 48k
            y = y[: int(clip * SR)]
            env = np.ones_like(y); a = min(len(y), int(0.004 * SR)); r = min(len(y), int(0.018 * SR))
            env[:a] = np.linspace(0, 1, a); env[-r:] *= np.linspace(1, 0, r)
            g = 1.25 if c.isupper() else 1.0
            out.append(y * env * g)
        elif c == " ": out.append(np.zeros(int(0.035 * SR)))
        elif c in ".!?,": out.append(np.zeros(int(0.12 * SR)))
    y = np.concatenate(out) if out else np.zeros(1)
    return y / (np.max(np.abs(y)) + 1e-9) * 0.8
def write(p, y):
    w = wave.open(p, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
if __name__ == "__main__":
    # cues: [time_seconds, voice, text]; renders one track of the given length
    cues = json.load(open(sys.argv[1])); total = float(sys.argv[2]); outp = sys.argv[3]
    track = np.zeros(int(total * SR))
    for k, (t, v, txt) in enumerate(cues):
        y = babble(txt, v, seed=k + 3); s = int(t * SR); e = min(len(track), s + len(y))
        track[s:e] += y[: e - s]
    write(outp, track / max(1.0, np.max(np.abs(track))))
    print("wrote", outp, round(len(track) / SR, 2), "s,", len(cues), "lines")
