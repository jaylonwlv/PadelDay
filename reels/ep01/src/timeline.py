# Build the reel timeline from the real voice: trims each clip to its speech, places it in its scene,
# and turns ElevenLabs' character timings into word timings for the subtitles.
import json, re, sys
LEAD = {"l1": 0.55}            # scene 1: hook text sits still before the voice starts
DEFAULT_LEAD, TAIL, END_HOLD = 0.15, 0.3, 1.4
F = 1.12   # voice speed-up (pitch kept), applied to the audio with atempo
out = {"scenes": [], "words": []}
t = 0.0
for i, lid in enumerate(["l1","l2","l3","l4","l5","l6"]):
    a = json.load(open(f"vo/{lid}.json"))["alignment"]
    ch, st, en = a["characters"], a["character_start_times_seconds"], a["character_end_times_seconds"]
    text = "".join(ch); tag_end = text.index("]") + 1
    letters = [k for k in range(tag_end, len(ch)) if ch[k].isalnum()]
    s0, s1 = st[letters[0]] - 0.06, en[letters[-1]] + 0.12   # speech span inside the clip
    lead = LEAD.get(lid, DEFAULT_LEAD)
    clip_len = (s1 - s0) / F
    dur = lead + clip_len + (END_HOLD if lid == "l6" else TAIL)
    out["scenes"].append({"id": lid, "start": round(t, 3), "dur": round(dur, 3), "clip_in": round(s0, 3), "clip_len": round(clip_len, 3), "voice_at": round(t + lead, 3)})
    # words (text after the tag), timed globally
    for m in re.finditer(r"\S+", text[tag_end:]):
        a0 = tag_end + m.start(); a1 = tag_end + m.end() - 1
        out["words"].append({"scene": i, "w": m.group(), "t0": round(t + lead + (st[a0] - s0) / F, 3), "t1": round(t + lead + (en[a1] - s0) / F, 3)})
    t += dur
out["duration"] = round(t, 3); out["speed"] = F
json.dump(out, open("timeline.json", "w"), indent=1)
for s in out["scenes"]: print(s)
print("TOTAL", out["duration"], "s,", len(out["words"]), "words")
