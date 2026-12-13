#!/usr/bin/env python3
"""Add or update an order on the /track page.

  python3 scripts/add-tracking.py NUMBER --shipped 2026-12-15 [--ordered 2026-12-13] [--item "Ocarina, Pine"]
  python3 scripts/add-tracking.py NUMBER --delivered 2026-12-23

Raw tracking numbers are never stored: entries are keyed by SHA-256 of the
cleaned number, the same way track.html looks them up.
"""
import argparse, hashlib, json, pathlib, re, datetime

p = argparse.ArgumentParser()
p.add_argument("number")
p.add_argument("--shipped"); p.add_argument("--ordered")
p.add_argument("--delivered"); p.add_argument("--item")
p.add_argument("--remove", action="store_true")
a = p.parse_args()

for d in (a.shipped, a.ordered, a.delivered):
    if d: datetime.date.fromisoformat(d)

num = re.sub(r"[\s-]", "", a.number).upper()
key = hashlib.sha256(num.encode()).hexdigest()
path = pathlib.Path(__file__).resolve().parent.parent / "tracking.json"
data = json.loads(path.read_text() or "{}")

if a.remove:
    data.pop(key, None)
else:
    e = data.get(key, {})
    for k in ("shipped", "ordered", "delivered", "item"):
        v = getattr(a, k)
        if v: e[k] = v
    if "shipped" not in e:
        raise SystemExit("New entries need --shipped YYYY-MM-DD")
    data[key] = e

path.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n")
print(("removed " if a.remove else "saved ") + num, "->", f"https://www.goodfindsdaily.shop/track?n={num}")
