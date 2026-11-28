import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="dreamy", seed=73, stop=F(1111))
sfx = blank(D)
for fr, x, g in [(30, ting(2349, 0.4), 0.3), (300, whistle(0.9), 0.35), (350, whoosh(0.4), 0.4), (360, ting(3136, 0.3), 0.2), (498, whoosh(0.5), 0.6), (530, creak(0.5, 220), 0.4),
                 (600, ting(1760, 0.8), 0.5), (674, whoosh(0.4), 0.4), (720, ting(2637, 0.6), 0.35), (800, slide_down(0.6), 0.4), (905, ting(2093, 1.0), 0.6), (907, pop(), 0.6),
                 (952, whoosh(0.5), 0.5), (1000, ting(1568, 0.8), 0.4), (1186, scrape(0.3), 0.5), (1194, thunk(160, 0.4), 0.9), (1197, ting(3520, 0.5), 0.3), (1200, ting(2960, 0.5), 0.25), (1237, ting(1568, 0.8), 0.45)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 100, 15): cue(sfx, F(240 + k), step(), 0.45); cue(sfx, F(505 + k * 0.5), step(), 0.4)
for k in range(0, 90, 10): cue(sfx, F(800 + k), pop(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
