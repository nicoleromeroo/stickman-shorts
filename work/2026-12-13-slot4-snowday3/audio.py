# SNOW DAY (Part 3): series preset mystery (fixed for the whole series), seed 1213, music stops on "It's your name" (f1445).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1213, stop=F(1445), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, shh(1.4), 0.25), (70, ting(988, 0.9), 0.25), (106, ting(1319, 1.0), 0.35), (143, whoosh(0.5), 0.35),
                 (290, whoosh(0.4), 0.3), (340, pop(), 0.25), (372, whoosh(0.5), 0.35), (545, ting(1568, 1.2), 0.4), (548, thunk(90, 0.3), 0.3),
                 (617, whoosh(0.6), 0.3), (648, whoosh(1.2, False), 0.25), (694, ting(784, 1.4), 0.25), (726, whoosh(0.5), 0.3),
                 (836, ting(1175, 0.7), 0.2), (877, ting(988, 0.7), 0.2), (916, ting(1319, 0.7), 0.2), (980, whoosh(0.4), 0.3),
                 (981, pop(), 0.25), (1026, pop(), 0.25), (1086, whoosh(0.4), 0.3), (1101, ting(1568, 1.0), 0.3), (1176, ting(988, 0.8), 0.25),
                 (1282, whoosh(0.5), 0.3), (1283, shh(1.2), 0.25), (1310, scrape(0.5), 0.3), (1336, scrape(0.5), 0.3), (1362, scrape(0.5), 0.3),
                 (1393, whoosh(0.4), 0.3), (1440, whoosh(0.3), 0.25), (1445, ting(523, 1.6), 0.35), (1445, thunk(70, 0.5), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(373, 520, 15): cue(sfx, F(k), step(), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
