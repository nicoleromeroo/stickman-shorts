# SNOW DAY (Part 2): series preset mystery (fixed for the whole series), seed 1212, music stops on "The Edge" (f1367).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1212, stop=F(1367), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, thunk(55, 0.8), 0.6), (2, rustle(1.6), 0.3), (18, thunk(60, 0.5), 0.45), (30, thunk(80, 0.4), 0.5), (34, shh(0.6), 0.25),
                 (52, thunk(65, 0.4), 0.35), (110, whoosh(0.5), 0.35), (150, ting(659, 1.2), 0.25), (220, whoosh(0.5), 0.35),
                 (240, pop(), 0.3), (250, whoosh(0.4), 0.25), (370, whoosh(0.4), 0.3), (382, pop(), 0.2), (421, pop(), 0.2),
                 (455, whoosh(0.4), 0.3), (461, shh(0.9), 0.3), (535, whoosh(0.4), 0.3), (560, ting(1319, 0.7), 0.3), (665, whoosh(0.4), 0.3),
                 (732, ting(988, 0.8), 0.3), (850, whoosh(0.4), 0.3), (864, pop(), 0.25), (909, pop(), 0.25), (945, whoosh(0.3), 0.25),
                 (965, rustle(1.0), 0.3), (1010, ting(1568, 0.6), 0.25), (1030, whoosh(0.5), 0.35), (1080, shh(1.0), 0.25),
                 (1138, thunk(55, 0.8), 0.55), (1139, whoosh(1.2, False), 0.35), (1205, whoosh(0.5), 0.3), (1295, whoosh(0.4), 0.3),
                 (1303, pop(), 0.2), (1367, ting(523, 1.6), 0.35), (1367, thunk(70, 0.5), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(262, 345, 15): cue(sfx, F(k), step(), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
