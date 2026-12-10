# SNOW DAY (Part 1): series preset mystery (fixed for the whole series, bible in series.md), seed 1211, music stops at the eye (f1278).
# The step-outside moment is deliberately silent: no footstep crunch ("The snow doesn't crunch").
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1211, stop=F(1278), workdir=W)
sfx = blank(D)
for fr, x, g in [(3, pop(), 0.25), (14, pop(), 0.2), (54, pop(), 0.2), (101, ting(1760, 0.6), 0.3), (150, whoosh(0.5), 0.35),
                 (189, ting(988, 0.9), 0.3), (254, whoosh(0.6), 0.4), (260, shh(1.2), 0.15), (372, whoosh(0.7), 0.35),
                 (431, pop(), 0.25), (465, pop(), 0.25), (498, pop(), 0.3), (566, whoosh(0.5), 0.3), (632, ting(1319, 0.7), 0.3),
                 (703, whoosh(0.4), 0.3), (745, pop(), 0.25), (806, thunk(120, 0.3), 0.35), (859, whoosh(0.5), 0.3), (916, pop(), 0.25),
                 (976, whoosh(0.4), 0.3), (982, creak(0.8, 160), 0.3), (1093, thunk(55, 0.8), 0.6), (1110, thunk(60, 0.6), 0.5),
                 (1125, thunk(50, 0.7), 0.55), (1143, thunk(65, 0.5), 0.4), (1160, thunk(70, 0.4), 0.3), (1095, rustle(1.8), 0.3),
                 (1182, whoosh(2.2, False), 0.4), (1283, shh(0.9), 0.25), (1300, ting(659, 1.4), 0.3), (1343, whoosh(0.5), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(160, 215, 14): cue(sfx, F(k), step(), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
