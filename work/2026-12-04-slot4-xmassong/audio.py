# Christmas song: festive score (sleigh bells), music stops for the twist ("But here's the twist", f1089); SFX on the visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="festive", seed=1204, stop=F(1089))
sfx = blank(D)
for fr, x, g in [(3, whoosh(0.6), 0.45), (6, pop(), 0.45), (76, pop(), 0.4), (114, whoosh(0.6), 0.4), (212, whoosh(0.9), 0.55), (220, pop(), 0.45),
                 (264, ting(1568, 0.6), 0.35), (267, pop(), 0.5), (304, whoosh(0.5), 0.4), (373, thunk(110, 0.3), 0.55), (384, slide_down(0.6), 0.4),
                 (423, pop(), 0.5), (425, ting(2093, 0.5), 0.3), (481, rustle(0.4), 0.3), (511, pop(), 0.45), (541, whoosh(0.5), 0.4), (556, pop(), 0.45),
                 (580, whoosh(0.9, True), 0.4), (646, whoosh(0.5), 0.4), (650, pop(), 0.45), (714, ting(1760, 0.6), 0.3), (762, whoosh(0.9), 0.55),
                 (781, step(), 0.4), (792, step(), 0.4), (801, thunk(120, 0.3), 0.5), (802, ting(2637, 0.9), 0.4), (803, pop(), 0.45),
                 (975, whoosh(0.5), 0.35), (1046, ting(2349, 1.0), 0.4), (1048, pop(), 0.4), (1089, whoosh(0.7), 0.45),
                 (1139, whoosh(0.9), 0.5), (1150, rustle(1.0), 0.3), (1250, ding_cash(), 0.45), (1300, pop(), 0.4), (1362, ting(1976, 0.6), 0.4), (1363, pop(), 0.45)]:
    cue(sfx, F(fr), x, g)
for k in range(312, 366, 12): cue(sfx, F(k), step(), 0.3)
for k in range(384, 404, 6): cue(sfx, F(k), step(), 0.3)
for k in range(652, 714, 5): cue(sfx, F(k), shh(0.12), 0.18)
for k in range(897, 950, 9): cue(sfx, F(k), pop(), 0.22)
for k in range(1160, 1250, 10): cue(sfx, F(k), ding_cash(), 0.1)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
