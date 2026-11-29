# Pig War: music stops for the twist ("And the only casualty..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="sly", seed=411, stop=F(1311))
sfx = blank(D)
for fr, x, g in [(4, whoosh(1.0), 0.4), (20, rustle(0.6), 0.4), (102, whoosh(0.8), 0.6), (214, pop(), 0.5), (222, pop(), 0.5), (288, whoosh(0.4), 0.5),
                 (300, rustle(0.5), 0.4), (340, rustle(0.5), 0.4), (360, pop(), 0.5), (405, thunk(140, 0.2), 0.5), (494, thunk(60, 0.6), 1.0), (496, shh(0.5), 0.6),
                 (506, thunk(110, 0.3), 0.6), (529, whoosh(0.4), 0.5), (540, ting(990, 0.4), 0.3), (585, whoosh(0.4), 0.5), (600, whistle(0.9), 0.5),
                 (656, ting(1318, 0.6), 0.35), (750, whoosh(0.5), 0.5), (826, ting(1760, 0.5), 0.35), (832, thunk(80, 0.4), 0.7), (842, thunk(80, 0.4), 0.6),
                 (903, whoosh(0.6), 0.6), (905, creak(1.4, 110), 0.6), (971, whoosh(0.4), 0.5), (1000, shh(0.8), 0.3), (1085, ting(1318, 0.4), 0.3),
                 (1165, whoosh(0.5), 0.5), (1210, slide_down(0.7), 0.3), (1264, whoosh(0.3), 0.5), (1276, whoosh(0.3), 0.5), (1288, whoosh(0.3), 0.5),
                 (1300, whoosh(0.3), 0.5), (1311, whoosh(0.8), 0.5), (1330, ting(1760, 1.2), 0.4), (1420, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 150, 8): cue(sfx, F(752 + k), step(), 0.35)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
