import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="upbeat", seed=31, stop=F(1248))
sfx = blank(D)
for fr, x, g in [(140, whoosh(0.5), 0.5), (150, pop(), 0.7), (186, whoosh(0.5), 0.6), (470, ting(1760, 0.6), 0.4), (512, pop(), 0.8), (558, pop(), 0.9), (560, slide_down(0.5), 0.3),
                 (614, whoosh(0.5), 0.6), (690, thunk(120, 0.4), 0.8), (846, pop(), 0.8), (848, ting(1568, 0.8), 0.5), (935, thunk(100, 0.5), 1.0), (984, whoosh(0.5), 0.6),
                 (1160, ting(2093, 1.0), 0.6), (1162, pop(), 0.6), (1244, whoosh(0.5), 0.6), (1395, ting(880, 0.6), 0.35), (1482, ting(1568, 0.8), 0.45)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 120, 18): cue(sfx, F(1000 + k), step(), 0.5)
for k in range(0, 120, 16): cue(sfx, F(1300 + k), step(), 0.45)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
