"""Three tiny sound effects for Pip & Ribbit, synthesized (no samples, no licences). Usage: make_sfx.py spec.json out.wav"""
import numpy as np, wave, json, sys
SR = 48000; rng = np.random.default_rng(7)
def env(n, a, r):
    e = np.ones(n); a = int(a * SR); r = int(r * SR); e[:a] = np.linspace(0, 1, a); e[-r:] *= np.linspace(1, 0, r) ** 2; return e
def lp(x, k):  # simple low-pass: moving average of k samples
    return np.convolve(x, np.ones(k) / k, mode="same")
def click():  # light switch: a crisp tick plus a small thunk, then a softer second tick
    n = int(0.12 * SR); t = np.arange(n) / SR; y = np.zeros(n)
    tick = rng.standard_normal(int(0.006 * SR)); tick -= lp(tick, 6); y[:len(tick)] += tick * np.linspace(1, 0, len(tick)) * 0.9
    y += 0.5 * np.sin(2 * np.pi * 140 * t) * np.exp(-t * 60)
    s = int(0.028 * SR); y[s:s + len(tick)] += tick * np.linspace(1, 0, len(tick)) * 0.35
    return y
def snore():  # two soft, cute snores: a breathy rumble in, a little "pff" out
    out = []
    for k in range(2):
        n = int(1.05 * SR); t = np.arange(n) / SR
        rumble = np.sin(2 * np.pi * 95 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 26 * t)) * 0.35
        breath = lp(rng.standard_normal(n), 30) * 0.5
        inhale = (rumble + breath) * np.sin(np.pi * np.clip(t / 1.05, 0, 1)) ** 2
        m = int(0.32 * SR); tt = np.arange(m) / SR
        pff = lp(rng.standard_normal(m), 8) * np.exp(-tt * 14) * 0.45
        out += [inhale, np.zeros(int(0.12 * SR)), pff, np.zeros(int(0.25 * SR))]
    return np.concatenate(out)
def flop():  # soft "boof": a quick falling thump plus a little cushion puff
    n = int(0.28 * SR); t = np.arange(n) / SR
    f = 230 * np.exp(-t * 16) + 65; ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t * 18) * 0.9 + lp(rng.standard_normal(n), 20) * np.exp(-t * 22) * 0.5
    return y
FX = {"click": (click, 0.9), "snore": (snore, 0.45), "flop": (flop, 0.8)}
spec = json.load(open(sys.argv[1])); total = spec["beats"][-1]["end"]
track = np.zeros(int(total * SR) + SR)
for b in spec["beats"]:
    for snd in b.get("sounds", []):
        fn, gain = FX[snd["name"]]; y = fn(); y = y / (np.max(np.abs(y)) + 1e-9) * gain
        s = int((b["start"] + snd["at"]) * SR); track[s:s + len(y)] += y
        print(f"{snd['name']:5s} at {b['start'] + snd['at']:.2f}s ({len(y) / SR:.2f}s) on {b['id']}: {snd['event']}")
track = track[: int(total * SR)]
w = wave.open(sys.argv[2], "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(track, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
