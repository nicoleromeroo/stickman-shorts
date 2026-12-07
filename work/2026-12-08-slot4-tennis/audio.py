# Tennis for Two: chip score (games topic), music stops for the twist line (f1273). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="chip", seed=1208, stop=F(1273))
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.35), (78, whoosh(0.5), 0.3), (106, ting(1760, 0.5), 0.35), (211, slide_down(), 0.3),
                 (243, whoosh(1.0), 0.45), (262, ting(1568, 0.4), 0.3), (350, pop(), 0.3),
                 (398, whoosh(0.5), 0.3), (404, pop(), 0.3), (430, pop(), 0.3), (466, thunk(140, 0.3), 0.35),
                 (514, whoosh(0.5), 0.3), (550, ting(2093, 0.5), 0.35), (575, scrape(1.2), 0.25), (641, ting(1760, 0.4), 0.3),
                 (661, whoosh(0.5), 0.3), (736, whoosh(0.4), 0.25), (747, pop(), 0.35),
                 (801, whoosh(0.5), 0.3), (802, pop(), 0.35), (862, pop(), 0.3),
                 (906, whoosh(0.8), 0.45), (907, ding_cash(), 0.35), (985, whoosh(0.5), 0.3),
                 (1029, whoosh(0.5), 0.3), (1049, rustle(0.5), 0.3), (1057, thunk(120, 0.35), 0.45), (1091, shh(0.5), 0.2),
                 (1147, whoosh(1.0), 0.45), (1153, ting(1319, 0.4), 0.3), (1180, creak(0.5, 260), 0.3), (1205, thunk(90, 0.4), 0.45),
                 (1272, whoosh(0.7, False), 0.4), (1301, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(1210, 1262, 7): cue(sfx, F(k), pop(), 0.18)        # parts clatter into the crate
for k in range(672, 735, 20): cue(sfx, F(k), wood(1400), 0.12)    # the dot bounces
for k in range(252, 330, 14): cue(sfx, F(k), step(), 0.15)        # you walk into the hall
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
