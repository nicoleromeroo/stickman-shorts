# Emu War: music stops for the twist ("And in parliament..."), SFX on every visual beat. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="upbeat", seed=41, stop=F(1151))
sfx = blank(D)
for fr, x, g in [(62, whoosh(1.2), 0.45), (150, ting(1568, 0.6), 0.4), (204, whoosh(0.4), 0.5), (222, pop(), 0.8), (226, ting(2093, 0.7), 0.4), (260, whoosh(0.6), 0.5),
                 (340, slide_down(0.6), 0.4), (474, pop(), 0.8), (478, pop(), 0.8), (482, pop(), 0.8), (526, thunk(110, 0.4), 0.8), (532, ting(1760, 0.6), 0.4),
                 (602, whoosh(0.5), 0.7), (705, pop(), 0.8), (709, thunk(90, 0.5), 0.9), (761, whoosh(0.8), 0.5), (1046, whoosh(0.5), 0.5), (1151, shh(0.6), 0.6),
                 (1206, ting(1318, 0.5), 0.35), (1221, ting(1760, 0.7), 0.45), (1266, ting(2093, 1.0), 0.6), (1268, pop(), 0.7)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 160, 5): cue(sfx, F(62 + k), step(), 0.25)
for k in range(0, 60, 4): cue(sfx, F(604 + k), step(), 0.35)
for k in range(0, 130, 9): cue(sfx, F(763 + k), thunk(70 + (k % 3) * 15, 0.15), 0.35 if k < 70 else 0.55)
for k in range(0, 130, 5): cue(sfx, F(763 + k), step(), 0.3)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
