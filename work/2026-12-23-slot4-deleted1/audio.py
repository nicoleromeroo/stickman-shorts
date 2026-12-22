# RECENTLY DELETED (Part 1): series preset synthwave (fixed for all 6 episodes), seed 1232. Music stops at the cliffhanger (f1263).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "synthwave", seed=1232, stop=F(1263), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (40, whoosh(0.3), 0.25), (68, pop(), 0.3), (111, whoosh(0.4), 0.25), (136, pop(), 0.4), (185, whoosh(0.3), 0.25), (230, thunk(70, 0.5), 0.3),
                 (301, whoosh(0.3), 0.25), (353, whoosh(0.3), 0.25), (396, pop(), 0.3), (430, pop(), 0.4), (466, whoosh(0.3), 0.25), (519, pop(), 0.3), (570, pop(), 0.4), (583, ting(1320, 0.6), 0.25),
                 (603, whoosh(0.4), 0.3), (629, ting(1760, 0.8), 0.3), (691, pop(), 0.3), (859, thunk(55, 0.8), 0.45), (905, whoosh(0.5), 0.3), (1034, whoosh(0.3), 0.25), (1088, thunk(60, 0.6), 0.35),
                 (1148, whoosh(0.4), 0.3), (1203, whoosh(0.4), 0.3), (1263, whoosh(0.3, False), 0.3), (1284, ting(1320, 1.0), 0.35), (1296, thunk(50, 0.9), 0.4)]:
    cue(sfx, F(fr), x, g)
for a in (116, 428, 562):                                                   # object turning into squares
    for f in range(a, a + 22, 3): cue(sfx, F(f), square(300 + 70 * (f % 5), 0.03) * 0.4, 0.13)
for a, b in [(1160, 1200), (1210, 1250), (1302, 1330)]:                     # flicker glitches
    for f in range(a, b, 5): cue(sfx, F(f), square(250 + 90 * (f % 7), 0.03) * 0.4, 0.12)
for f in range(796, 858, 22): cue(sfx, F(f), square(120, 0.25) * 0.5, 0.3)  # phone buzz
for f in list(range(1052, 1088, 12)) + list(range(1100, 1140, 10)): cue(sfx, F(f), square(1000, 0.02) * 0.4, 0.15)  # taps
for f in range(1263, 1284, 3): cue(sfx, F(f), square(1400, 0.015) * 0.4, 0.12)  # strip ticking to a stop
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
