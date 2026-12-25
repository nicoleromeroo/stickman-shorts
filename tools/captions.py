"""python3 tools/captions.py work/<dir>  (after engine3d/timing.py) -> work/<dir>/web/captions.js
Word captions like the big story channels: 1-3 words, white, centre of the frame (Growth Plan v2, point 6).
story.js:  import { capAt } from "./captions.js";   export const hudAt = (f) => [...capAt(f), /* end card */];
Optional: capAt(f, { y: 1180, size: 92 }) moves/resizes them, e.g. when they would cover a face."""
import json, os, re, sys

d = sys.argv[1].rstrip("/"); words = json.load(open(f"{d}/words.json")); caps, cur = [], []
def flush():
    global cur
    if cur: caps.append([cur[0]["f0"], cur[-1]["f1"], " ".join(re.sub(r'[.,:;"]+$', "", w["w"]) for w in cur)])
    cur = []
for w in words:
    if cur and (w["f0"] - cur[-1]["f1"] > 4 or len(" ".join(x["w"] for x in cur) + " " + w["w"]) > 14): flush()
    cur.append(w)
    if len(cur) == 3 or w["w"][-1] in ".,:?!": flush()
flush()
for i in range(len(caps) - 1):   # hold each caption until the next one when the gap is short
    if caps[i + 1][0] - caps[i][1] < 12: caps[i][1] = caps[i + 1][0]
os.makedirs(f"{d}/web", exist_ok=True)
open(f"{d}/web/captions.js", "w").write("// made by tools/captions.py\nexport const CAPS = " + json.dumps(caps, ensure_ascii=False) + ";\n"
  "export const capAt = (f, o = {}) => { const c = CAPS.find((c) => f >= c[0] && f < c[1]); if (!c) return [];\n"
  "  return [{ text: c[2], y: 1130, size: 92, color: \"#ffffff\", strokeW: 0.2, scale: 1 + 0.08 * Math.max(0, 1 - (f - c[0]) / 3), ...o }]; };\n")
print(len(caps), "captions", caps[:4])
