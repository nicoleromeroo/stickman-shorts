# Santa's Reindeer Are Probably Girls: cozy (heart-warming animals at Christmas; festive was blocked by music_check), music stops at the twist line (f1220). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "cozy", seed=1215, stop=F(1220), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (47, pop(), 0.25), (85, whoosh(0.6), 0.35), (96, ting(1568, 0.4), 0.2), (138, ting(2093, 0.4), 0.2),
                 (168, whoosh(0.5), 0.3), (199, pop(), 0.3), (228, thunk(70, 0.25), 0.35), (266, pop(), 0.3), (298, pop(), 0.3), (336, ting(1760, 0.4), 0.25),
                 (403, whoosh(0.6), 0.35), (477, ting(2349, 0.5), 0.3), (533, whoosh(0.6), 0.35), (570, step(), 0.2), (595, ting(1976, 0.4), 0.25),
                 (659, whoosh(0.6), 0.35), (712, slide_down(0.5), 0.25), (777, creak(0.3, 200), 0.3), (785, slide_down(0.5), 0.3), (827, thunk(60, 0.3), 0.45),
                 (883, whoosh(0.6), 0.35), (907, ting(2093, 0.4), 0.25), (959, whoosh(0.6), 0.35), (994, pop(), 0.35), (1000, ting(2637, 0.4), 0.25),
                 (1064, whoosh(0.6), 0.35), (1081, ting(1568, 0.5), 0.2), (1209, ting(2637, 0.5), 0.3), (1211, pop(), 0.3), (1220, whoosh(0.8), 0.3),
                 (1275, pop(), 0.3), (1300, ting(2093, 0.4), 0.25)]:
    cue(sfx, F(fr), x, g)
for k in range(540, 655, 14): cue(sfx, F(k), step(), 0.12)  # proud strut
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
