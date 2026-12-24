# RECENTLY DELETED (Part 3): series preset synthwave (fixed for all 6 episodes), seed 1253. Music stops before the cliffhanger line (f1340).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "synthwave", seed=1253, stop=F(1340), workdir=W)
sfx = blank(D)
for fr, x, g in [(18, pop(), 0.3), (21, ting(1760, 0.5), 0.25), (37, whoosh(0.4), 0.3), (100, whoosh(0.5, False), 0.3), (103, thunk(55, 0.6), 0.35), (109, whoosh(0.4), 0.3),
                 (276, whoosh(0.3), 0.25), (413, whoosh(0.3), 0.25), (450, thunk(70, 0.5), 0.3), (531, whoosh(0.3), 0.25), (623, ting(1320, 0.5), 0.25), (688, thunk(60, 0.6), 0.35),
                 (751, whoosh(0.4), 0.3), (756, pop(), 0.3), (871, whoosh(0.3), 0.25), (883, pop(), 0.3), (886, ting(1760, 0.6), 0.3), (916, whoosh(0.3), 0.25),
                 (979, whoosh(0.6, False), 0.35), (1003, thunk(50, 0.7), 0.35), (1009, whoosh(0.5), 0.3), (1041, thunk(55, 0.8), 0.45), (1111, whoosh(0.3), 0.2),
                 (1183, whoosh(0.3), 0.25), (1216, ting(990, 0.8), 0.3), (1311, whoosh(0.4), 0.3), (1345, thunk(48, 0.9), 0.4)]:
    cue(sfx, F(fr), x, g)
for f in range(42, 100, 4): cue(sfx, F(f), square(300 + 70 * (f % 5), 0.03) * 0.4, 0.12)   # squares, pulled in
for f in range(979, 1003, 3): cue(sfx, F(f), square(300 + 70 * (f % 5), 0.03) * 0.4, 0.12)
for f in range(340, 390, 6): cue(sfx, F(f), square(1400, 0.015) * 0.4, 0.1)               # scrolling
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
