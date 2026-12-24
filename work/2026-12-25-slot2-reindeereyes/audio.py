# Reindeer eyes: dreamy (Arctic night, nature awe; last 4 videos: upbeat, synthwave, cozy, synthwave), seed 2251, music stops at the twist "The thing that changes at Christmas is the eyes." (f1235). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "dreamy", seed=2251, stop=F(1235), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, ting(1568, 0.6), 0.3), (6, whoosh(0.4), 0.2), (84, whoosh(0.4), 0.25), (101, ting(1760, 0.8), 0.35), (104, ting(2349, 0.7), 0.25),
                 (145, whoosh(0.6), 0.35), (306, pop(), 0.35), (318, pop(), 0.35), (358, whoosh(0.4), 0.2), (446, rustle(0.5), 0.25),
                 (510, whoosh(0.5), 0.25), (566, ting(2093, 0.6), 0.3), (575, ting(2349, 0.6), 0.3), (585, ting(2637, 0.6), 0.3), (620, ting(3136, 0.9), 0.3),
                 (668, whoosh(0.6), 0.35), (676, whoosh(0.5), 0.2), (699, pop(), 0.35), (708, slide_down(0.5), 0.2), (819, creak(0.6), 0.25), (870, ting(1976, 0.8), 0.3),
                 (906, whoosh(0.5), 0.25), (912, ting(2637, 0.7), 0.2), (978, whoosh(0.6), 0.35), (1188, thunk(70, 0.4), 0.4), (1234, whoosh(0.5), 0.3),
                 (1318, ting(2093, 1.0), 0.4), (1320, ting(3136, 1.0), 0.3)]:
    cue(sfx, F(fr), x, g)
for k in range(990, 1125, 14): cue(sfx, F(k), step(), 0.1)  # hooves in snow
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
