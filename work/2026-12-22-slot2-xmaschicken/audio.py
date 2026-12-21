# Christmas chicken: festive (Christmas; not used in the last 4 videos: chip, lofi, chip, dreamy), seed 2221, music stops at the twist "Someone decided that once, too." (f1245). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "festive", seed=2221, stop=F(1245), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, jingle(), 0.35), (34, pop(), 0.3), (71, whoosh(0.4), 0.3), (110, ting(1976, 0.7), 0.3), (147, whoosh(1.6), 0.35), (200, ting(1568, 0.6), 0.25), (240, pop(), 0.35), (280, pop(), 0.25),
                 (329, whoosh(0.4), 0.3), (338, ting(1319, 0.5), 0.25), (440, ding_cash(), 0.45), (506, whoosh(0.4), 0.3), (520, whoosh(1.0), 0.3), (536, ting(2349, 1.0), 0.4), (612, pop(), 0.35), (640, slide_down(0.6), 0.25),
                 (683, whoosh(0.6), 0.4), (698, thunk(70, 0.4), 0.35), (752, rustle(1.4), 0.4), (798, thunk(60, 0.3), 0.3), (824, thunk(80, 0.4), 0.5), (850, thunk(90, 0.3), 0.4), (859, thunk(70, 0.5), 0.55), (861, ting(2093, 0.9), 0.35),
                 (896, pop(), 0.4), (914, pop(), 0.4), (932, pop(), 0.4), (962, scrape(0.4), 0.4), (1017, whoosh(0.5), 0.35), (1036, ting(2093, 0.9), 0.4), (1050, whoosh(0.3), 0.25),
                 (1108, pop(), 0.3), (1157, whoosh(0.5), 0.35), (1180, pop(), 0.3), (1250, slide_down(0.3), 0.2), (1256, thunk(60, 0.5), 0.55), (1259, ting(1568, 0.7), 0.3), (1304, pop(), 0.35)]:
    cue(sfx, F(fr), x, g)
for i in range(10): cue(sfx, F(372 + i * 6 + 8), thunk(95 + 7 * i, 0.25), 0.4)
for i in range(7): cue(sfx, F(994 + i * 5 + 8), thunk(60 + 5 * i, 0.3), 0.35)
for k in range(996, 1036, 4): cue(sfx, F(k), tick(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
