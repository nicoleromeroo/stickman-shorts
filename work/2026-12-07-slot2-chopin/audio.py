# Chopin's heart: mystery score (secret night journey, sealed jar; 7 Dec slot4 used chip), music stops for the twist line (f1175). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=1207, stop=F(1175))
sfx = blank(D)
for fr, x, g in [(2, ting(1319, 0.8), 0.3), (106, whoosh(0.5), 0.3), (148, ting(1760, 0.5), 0.3), (186, pop(), 0.4), (217, whoosh(0.6), 0.4),
                 (243, ting(1568, 0.4), 0.25), (295, whoosh(0.5), 0.3), (363, ting(988, 1.2), 0.25), (420, whoosh(0.5), 0.3), (476, ting(2093, 0.4), 0.2),
                 (518, whoosh(0.5), 0.3), (556, rustle(0.6), 0.4), (567, whoosh(0.6), 0.35), (595, creak(), 0.45), (628, ting(1568, 0.4), 0.25),
                 (688, whoosh(0.5), 0.3), (702, thunk(160, 0.3), 0.3), (722, pop(), 0.35), (776, scrape(), 0.35), (790, thunk(110, 0.4), 0.5),
                 (800, whoosh(0.6), 0.4), (837, ting(1319, 0.6), 0.25), (875, whoosh(0.5), 0.3), (877, scrape(), 0.3), (890, ting(3136, 0.2), 0.3), (901, shh(0.6), 0.35), (906, ting(3136, 0.2), 0.3),
                 (920, whoosh(0.5), 0.3), (940, thunk(140, 0.3), 0.45), (999, whoosh(0.5), 0.3), (1015, shh(0.9), 0.3), (1039, pop(), 0.3),
                 (1080, whoosh(0.5), 0.3), (1098, scrape(0.5), 0.35), (1112, thunk(100, 0.5), 0.55), (1136, ting(1760, 0.6), 0.25),
                 (1172, whoosh(0.7, False), 0.4), (1203, ting(2637, 0.4), 0.3), (1243, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(226, 292, 15): cue(sfx, F(k), step(), 0.12)    # you walk along the Paris street
for k in range(572, 684, 14): cue(sfx, F(k), step(), 0.14)    # you walk past the border post
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
