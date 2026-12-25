"""python3 tools/first_frames.py work/<dir>  -> work/<dir>/first_frames.jpg
Puts this video's frame0.jpg next to the last 8 videos' first frames (Growth Plan v2, point 3). Look at it with Read:
the new frame must show something going wrong and must not look like its neighbours."""
import glob, os, sys
from PIL import Image, ImageDraw

d = sys.argv[1].rstrip("/"); me = os.path.join(d, "frame0.jpg")
if not os.path.exists(me): sys.exit(f"save the first frame as {me} first")
old = [p for p in sorted(glob.glob("work/*/frame0.jpg")) if os.path.abspath(p) != os.path.abspath(me)][-8:]
W, H = 270, 480
sheet = Image.new("RGB", (W * (len(old) + 1), H + 26), "white"); dr = ImageDraw.Draw(sheet)
for i, p in enumerate([me] + old):
    sheet.paste(Image.open(p).convert("RGB").resize((W, H)), (i * W, 26))
    dr.text((i * W + 6, 6), "NEW" if i == 0 else os.path.basename(os.path.dirname(p))[5:38], fill="red" if i == 0 else "black")
out = os.path.join(d, "first_frames.jpg"); sheet.save(out, quality=85); print(out, f"({len(old)} earlier videos)")
