# Generate each voice line ONCE with ElevenLabs (cached on disk). Key is injected by the proxy; never handled here.
import json, os, sys, subprocess, base64
d = sys.argv[1]; only = sys.argv[2:]  # optional ids
V = "56AoDkrOh6qfVPDXZ7Pt"
lines = json.load(open(os.path.join(d, "lines.json")))
for l in lines:
    if only and l["id"] not in only: continue
    jpath = os.path.join(d, "vo", l["id"] + ".json"); mpath = os.path.join(d, "vo", l["id"] + ".mp3")
    if os.path.exists(jpath) and os.path.exists(mpath):
        print(l["id"], "cached, skipping"); continue
    body = json.dumps({"text": l["text"], "model_id": "eleven_v4_turbo",
        "voice_settings": {"stability": 0.25, "similarity_boost": 0.8, "style": 0.8, "use_speaker_boost": True}})
    r = subprocess.run(["curl", "-sS", "--max-time", "90", "-X", "POST",
        f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",
        "-H", "xi-api-key: proxy-injected", "-H", "Content-Type: application/json", "--data-binary", "@-"],
        input=body.encode(), capture_output=True)
    try: resp = json.loads(r.stdout)
    except Exception: print(l["id"], "bad response", r.stdout[:300], r.stderr[:300]); sys.exit(1)
    if "audio_base64" not in resp: print(l["id"], "ERROR", json.dumps(resp)[:400]); sys.exit(1)
    open(mpath, "wb").write(base64.b64decode(resp["audio_base64"]))
    resp.pop("audio_base64"); json.dump(resp, open(jpath, "w"))
    a = resp.get("alignment") or {}
    print(l["id"], "saved |", "".join(a.get("characters", []))[:120])
