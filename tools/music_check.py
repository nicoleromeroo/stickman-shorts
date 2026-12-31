"""Music rotation guard (Nicole, 7 Dec 2026: "the music is always the same").
    python3 tools/music_check.py <preset> [work/<this video's dir>]
Lists the presets of the last 8 videos (by folder date) and exits 1 if <preset> was used by any of the last 4 videos
(this video's own folder is ignored). Pick another fitting preset from engine3d/sound3d.py MUSIC_FOR when it fails."""
import glob, os, re, sys
sys.path.insert(0, "engine3d")
from sound3d import PRESETS, MUSIC_FOR

want = sys.argv[1] if len(sys.argv) > 1 else None
me = os.path.normpath(sys.argv[2]) if len(sys.argv) > 2 else None
rows = []
for f in sorted(glob.glob("work/20*/audio.py")):
    d = os.path.dirname(f)
    if me and os.path.normpath(d) == me: continue
    m = re.search(r'pick_music\(D, "(\w+)"', open(f).read()) or re.search(r'preset\s*=\s*"(\w+)"', open(f).read()) or re.search(r'music\("(\w+)"', open(f).read())
    if m: rows.append((d, "chip" if m.group(1) == "chiptune" else m.group(1)))
last = rows[-8:]
print("last videos (oldest first):")
for d, p in last: print(f"  {p:10s} {d}")
if want:
    if want not in PRESETS: print(f"unknown preset {want!r}; choose from: {', '.join(sorted(PRESETS))}"); sys.exit(2)
    w = "chip" if want == "chiptune" else want
    recent = [p for _, p in rows[-4:]]
    if w in recent:
        print(f"\nNO: '{want}' was used in the last 4 videos. Pick a different fitting preset:\n{MUSIC_FOR}"); sys.exit(1)
    print(f"\nOK: '{want}' not used in the last 4 videos.")
