# Zombie ants: mystery score (eerie nature / science mystery; slot4 on 5 Dec uses hype), music stops for the twist line (f1382). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=1205, stop=F(1382))
sfx = blank(D)
for fr, x, g in [(3, whoosh(0.6), 0.4), (7, pop(), 0.45), (86, pop(), 0.4), (128, whoosh(0.6), 0.4), (135, whoosh(0.9), 0.55),
                 (173, pop(), 0.45), (240, whoosh(1.2, False), 0.3), (277, ting(1568, 0.6), 0.35), (278, pop(), 0.35),
                 (313, thunk(140, 0.3), 0.5), (314, scrape(0.6), 0.4), (334, scrape(0.6), 0.35), (411, rustle(0.6), 0.3), (468, whoosh(0.5), 0.35),
                 (577, thunk(150, 0.3), 0.55), (607, creak(0.6, 220), 0.35), (644, thunk(120, 0.3), 0.5), (679, creak(1.4, 140), 0.35),
                 (851, pop(), 0.4), (883, pop(), 0.4), (952, whoosh(0.9), 0.55), (958, ting(1760, 0.6), 0.3),
                 (1026, shh(0.7), 0.35), (1077, shh(0.6), 0.35), (1111, shh(0.7), 0.35), (1185, ting(2093, 0.9), 0.4),
                 (1233, whoosh(0.9), 0.5), (1322, pop(), 0.45), (1380, whoosh(0.7, False), 0.45), (1415, ting(2637, 0.9), 0.4), (1415, thunk(150, 0.2), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(533, 572, 5): cue(sfx, F(k), step(), 0.25)          # scurrying up the stem
for i in range(14): cue(sfx, F(741 + i * 6), pop(), 0.18)           # spores puff out
for k in range(1236, 1319, 12): cue(sfx, F(k), thunk(700, 0.05), 0.2)  # puppet jerks
for k in range(611, 640, 6): cue(sfx, F(k), step(), 0.2)            # legs flailing
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
