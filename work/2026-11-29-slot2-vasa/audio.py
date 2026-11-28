# Vasa: music stops for the twist ("The king himself..."), SFX on every visual beat. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="tense", seed=52, stop=F(1272))
sfx = blank(D)
for fr, x, g in [(4, whoosh(1.0), 0.4), (132, whoosh(0.4), 0.5), (139, thunk(70, 0.6), 0.9), (150, slide_down(0.8), 0.5), (188, whoosh(0.5), 0.6), (290, whoosh(0.8), 0.4),
                 (333, thunk(120, 0.3), 0.6), (407, whoosh(0.4), 0.5), (537, creak(1.0, 150), 0.7), (575, creak(0.8, 130), 0.6), (614, thunk(100, 0.4), 0.9), (670, ting(1318, 0.6), 0.35),
                 (778, pop(), 0.8), (780, ting(1760, 0.8), 0.45), (807, rustle(1.2), 0.5), (890, whoosh(1.4), 0.8), (915, creak(1.2, 110), 0.8), (957, shh(1.4), 0.7), (1000, shh(1.2), 0.6),
                 (1060, slide_down(1.2), 0.6), (1108, thunk(60, 0.8), 0.9), (1150, whoosh(0.4), 0.5), (1181, thunk(110, 0.3), 0.8), (1185, slide_down(0.4), 0.4), (1227, whoosh(0.3), 0.5),
                 (1272, whoosh(0.4), 0.5), (1301, pop(), 0.7), (1303, thunk(140, 0.4), 0.85)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 100, 8): cue(sfx, F(430 + k), step(), 0.45)
for k in range(0, 18): cue(sfx, F(1075 + k * 4), pop(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
