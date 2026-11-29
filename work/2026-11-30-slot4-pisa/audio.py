# Pisa: music stops for the twist ("So a war is the reason..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="upbeat", seed=301, stop=F(1084))
sfx = blank(D)
for fr, x, g in [(4, whoosh(1.0), 0.4), (60, creak(1.2, 120), 0.6), (100, whoosh(1.2), 0.5), (164, whoosh(0.5), 0.6), (190, ting(1318, 0.5), 0.35),
                 (270, thunk(120, 0.3), 0.6), (300, thunk(110, 0.3), 0.5), (354, whoosh(0.4), 0.5), (380, rustle(1.0), 0.5), (444, whoosh(0.3), 0.5),
                 (476, creak(1.4, 140), 0.8), (490, pop(), 0.6), (560, thunk(80, 0.5), 0.8), (590, thunk(150, 0.25), 0.9), (656, ting(1318, 0.6), 0.35),
                 (717, whoosh(0.8), 0.6), (790, whoosh(0.4), 0.5), (822, creak(1.6, 90), 0.6), (870, scrape(1.0), 0.5), (933, whoosh(0.3), 0.5),
                 (981, whoosh(0.4), 0.5), (1000, creak(1.6, 120), 0.8), (1046, thunk(55, 0.9), 1.0), (1050, shh(1.4), 0.6), (1084, whoosh(0.6), 0.5), (1160, ting(1760, 0.8), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 100, 9): cue(sfx, F(545 + k), step(), 0.4)
for k in range(0, 60, 6): cue(sfx, F(722 + k), rustle(0.3), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
