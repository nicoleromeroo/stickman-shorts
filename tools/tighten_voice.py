"""python3 tools/tighten_voice.py work/<dir>/voice.mp3 [max_pause=0.22] [speed=1.06]
Shortens every pause between spoken phrases to max_pause seconds (Growth Plan v2, 25 Dec 2026). Words and pitch stay untouched, the speech gets 6 % faster.
Run it once, right after copying the mp3 and before engine3d/timing.py. Keeps the original as voice_raw.mp3; running it again is harmless."""
import os, re, shutil, subprocess, sys

path = sys.argv[1]; cap = float(sys.argv[2]) if len(sys.argv) > 2 else 0.22
speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.06
raw = os.path.join(os.path.dirname(path), "voice_raw.mp3")
if not os.path.exists(raw): shutil.copy(path, raw)
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw]))
log = subprocess.run(["ffmpeg", "-i", raw, "-af", "silencedetect=noise=-38dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
starts = [max(0.0, float(x)) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
ends += [dur] * (len(starts) - len(ends))
keep, t = [], 0.0
for s, e in zip(starts, ends):
    if s <= 0.02:                      # silence before the first word: start almost at once
        t = max(0.0, e - 0.04); continue
    if e >= dur - 0.02:                # tail: keep a short breath for the last beat
        keep.append((t, min(dur, s + 0.35))); t = None; break
    if e - s > cap:
        keep.append((t, s + cap * 0.6)); t = e - cap * 0.4
if t is not None: keep.append((t, dur))
f = "".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st={max(0, b - a - 0.006):.3f}:d=0.006[s{i}];" for i, (a, b) in enumerate(keep))
f += "".join(f"[s{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1,atempo={speed}[o]"
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-filter_complex", f, "-map", "[o]", "-b:a", "192k", path], check=True)
new = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))
print(f"{dur:.1f} s -> {new:.1f} s ({dur - new:.1f} s shorter, {len(keep)} parts)")
