"""Logic layer for Pip & Ribbit episodes. Usage: python3 logic_check.py episode.spec.json  (exit 1 on failure)"""
import json, re, sys
BANNED = re.compile(r"\b(tag|send|share|link|buy)\b|\$", re.I)
FEATURES = {"racket pocket", "laptop sleeve", "main compartment", "inner zip pocket", "side bottle pocket", "crossbody strap"}
def mins(c):  # "11:40 pm" -> minutes since midnight
    m = re.match(r"(\d+):(\d+)\s*(am|pm)", c.strip().lower()); h, mi, ap = int(m[1]), int(m[2]), m[3]
    return (h % 12 + (12 if ap == "pm" else 0)) * 60 + mi
def check(spec):
    errs, warns = [], []
    cap = spec["caption"]; words = len(cap.split())
    if not re.match(r"^(pov:|when\b)", cap.strip(), re.I): errs.append("F1 caption must start with 'Pov:' or 'When'")
    if words > 14: errs.append(f"F1 caption has {words} words (max 14)")
    if BANNED.search(cap): errs.append("F1 caption contains engagement bait or a price")
    beats = spec["beats"]; story = [b for b in beats if not b.get("logo")]
    if not 4 <= len(story) <= 7: errs.append(f"F2 {len(story)} story beats (need 4-7)")
    total = beats[-1]["end"]
    if not 12 <= total <= 24: errs.append(f"F2 total {total}s (need 12-24)")
    prev_end = 0; prev_clock = None; day = 0; prev_sky = -1
    SKYR = {'day': 0, 'sunset': 1, 'night': 2, 'late': 3, 'sunrise': 4}; dark = False; tote_x = None; props = {}
    for i, b in enumerate(beats):
        d = round(b["end"] - b["start"], 3)
        if abs(b["start"] - prev_end) > 1e-6: errs.append(f"F2 beat {b['id']} doesn't start where the last one ended")
        prev_end = b["end"]
        if b.get("logo"):
            if d > 1.5: errs.append(f"F2 logo beat is {d}s (max 1.5)")
            continue
        if not 1.5 <= d <= 4.5: errs.append(f"F2 beat {b['id']} is {d}s (need 1.5-4.5)")
        on = set(b.get("on_screen", []))
        if not b.get("actions"): errs.append(f"A1 beat {b['id']} has no animated action (every beat must move)")
        if "sky" in b:
            r = SKYR[b["sky"]]
            if r < prev_sky: errs.append(f"L3 the sky goes back in time at {b['id']}")
            prev_sky = r
            nightsky = b["sky"] in ("night", "late")
            if nightsky and not b.get("dark"): errs.append(f"L4 {b['id']} has a night sky but isn't dark")
            if b.get("dark") and not nightsky: errs.append(f"L4 {b['id']} is dark under a {b['sky']} sky")
        texts = len(b.get("dialogue", [])) + len(b.get("labels", [])) + (1 if b.get("clock") else 0)
        if texts > 2: errs.append(f"F3 beat {b['id']} has {texts} pieces of text (max 2)")
        for ln in b.get("dialogue", []):
            if ln["speaker"] not in on: errs.append(f"C3 {ln['speaker']} talks in {b['id']} but isn't on screen")
            if len(ln["text"].split()) > 6: errs.append(f"F3 line '{ln['text']}' is over 6 words")
        if b.get("clock"):
            m = mins(b["clock"]); night = m >= 19 * 60 + 30 or m < 6 * 60 + 30
            if prev_clock is not None:
                # passing midnight (evening -> early hours) is time moving forward, not backwards
                if m + day < prev_clock and prev_clock % 1440 >= 18 * 60 and m < 12 * 60: day += 1440
                if m + day < prev_clock: errs.append(f"L3 clock goes backwards at {b['id']}")
            prev_clock = m + day
            if b.get("event") == "lights_off": dark = True
            if b.get("next_day"): dark = False
            if night and not (dark or b.get("dark")): errs.append(f"L4 {b['id']} is at night ({b['clock']}) but isn't dark")
            if (b.get("dark") or dark) and not night: errs.append(f"L4 {b['id']} is dark in daytime")
        if "net_x" in b and "positions" in b and {"pip", "ribbit"} <= set(b["positions"]):
            a, c = sorted([b["positions"]["pip"], b["positions"]["ribbit"]])
            if a < b["net_x"] < c: errs.append(f"C1 the net sits between Pip and Ribbit in {b['id']}")
        if "tote_x" in b:
            if tote_x is not None and b["tote_x"] != tote_x and b.get("moves", {}).get("tote") is None:
                errs.append(f"C2 the tote moves in {b['id']} with no reason")
            tote_x = b["tote_x"]
        for who, items in b.get("holding", {}).items():
            for it in items: props.setdefault(it, who)
        for it, who in list(props.items()):
            if it in b.get("drops", []): del props[it]; continue   # put away on screen: no longer tracked
            if who in on and it not in b.get("holding", {}).get(who, []):
                errs.append(f"C2 {who}'s {it} vanishes in {b['id']} without a drop")
        for s in b.get("sounds", []):
            if s.get("event") not in (b.get("events_shown") or []): errs.append(f"L5 sound '{s['name']}' in {b['id']} has no visible event")
        for f in b.get("tote_feature", []):
            if f not in FEATURES: errs.append(f"F5 '{f}' isn't a real tote feature")
    lines = sum(len(b.get("dialogue", [])) for b in beats)
    if lines > 2: errs.append(f"W1 {lines} dialogue lines: tell the story visually (max 2)")
    CUES = {"glass_rebound", "underhand_serve", "net_volley", "smash", "bandeja", "lob", "drop_shot", "racket_tap", "enclosed_court"}
    cues = set(spec.get("padel_cues", [])); acted = {a for b in story for a in b.get("actions", [])}
    cozy = spec.get("format") == "cozy"
    need = 1 if cozy else 3   # cozy episodes only need the court on screen
    niche = spec.get("niche", "padel")
    if niche != "padel":
        if not spec.get("setting"): errs.append(f"P1 {niche} episode must name its setting (court, studio, ...)")
    elif "enclosed_court" not in cues or len(cues & CUES) < need:
        errs.append("P1 not recognisably padel: show the enclosed glass court plus at least 2 padel actions")
    for c in cues - {"enclosed_court"}:
        if c not in acted: errs.append(f"P1 padel cue '{c}' is claimed but no beat acts it out")
    sounds = sum(len(b.get("sounds", [])) for b in beats)
    if sounds > 3: errs.append(f"F4 {sounds} sound effects (max 3)")
    ids = [b["id"] for b in story]
    tw = spec.get("twist", {}); en = spec.get("ending", {})
    if cozy and not tw: pass   # cozy episodes can end without a twist
    elif tw.get("beat") not in ids: errs.append("L2 no twist beat")
    else:
        tb = next(b for b in story if b["id"] == tw["beat"])
        if tb["start"] < 0.6 * story[-1]["end"]: errs.append("L2 the twist lands too early (must be in the last 40%)")
        if tw.get("callback_to") not in ids[: ids.index(tw["beat"])]: errs.append("L2 the twist doesn't call back to an earlier beat")
    if en.get("beat") not in ids: errs.append("L1 no ending beat")
    elif en.get("callback_to") not in ids[: ids.index(en["beat"])]: errs.append("L1 the ending isn't motivated by an earlier beat (callback_to)")
    return errs, warns
if __name__ == "__main__":
    spec = json.load(open(sys.argv[1])); errs, warns = check(spec)
    for e in errs: print("FAIL", e)
    print(("PASS" if not errs else f"{len(errs)} problem(s)") + f": {spec['title']}")
    sys.exit(1 if errs else 0)
