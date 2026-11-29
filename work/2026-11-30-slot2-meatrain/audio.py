# Meat shower: music stops for the twist ("And two men had already tasted it."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=302, stop=F(1256))
sfx = blank(D)
for fr, x, g in [(4, whoosh(1.0), 0.4), (30, pop(), 0.4), (70, pop(), 0.35), (105, thunk(140, 0.25), 0.7), (141, whoosh(0.5), 0.6), (150, ting(1318, 0.5), 0.35),
                 (200, rustle(1.4), 0.3), (289, whoosh(0.8), 0.5), (337, slide_down(1.0), 0.4), (404, pop(), 0.6), (420, thunk(160, 0.2), 0.5), (452, whoosh(0.6), 0.5),
                 (530, whoosh(0.3), 0.5), (586, pop(), 0.5), (624, ting(1318, 0.4), 0.35), (650, ting(1568, 0.4), 0.35), (717, ting(1318, 0.6), 0.35),
                 (766, whoosh(0.4), 0.5), (770, ting(1760, 0.3), 0.3), (822, ting(1760, 0.3), 0.3), (850, ting(1760, 0.3), 0.3), (898, whoosh(0.3), 0.5),
                 (1000, whoosh(0.5), 0.6), (1002, thunk(90, 0.4), 0.7), (1036, slide_down(0.6), 0.5), (1090, slide_down(0.8), 0.5), (1177, whoosh(0.3), 0.5),
                 (1256, thunk(70, 0.6), 0.85), (1290, ting(1318, 0.6), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 40, 4): cue(sfx, F(1040 + k * 3), pop(), 0.22)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
