# Twelve Days: upbeat (festive was used 22 Dec slot2, within the last 4 videos: chip, festive, chip, synthwave), seed 2231, music stops at the twist "So next year..." (f1342). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "upbeat", seed=2231, stop=F(1342), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, ting(1568, 0.6), 0.4), (6, ting(1319, 0.8), 0.4), (8, creak(0.5), 0.3), (42, jingle(), 0.3), (72, whoosh(1.2), 0.35), (92, thunk(70, 0.4), 0.4),
                 (147, whoosh(0.4), 0.3), (166, pop(), 0.35), (214, ting(2093, 0.7), 0.3), (292, pop(), 0.3), (321, whoosh(0.4), 0.25),
                 (486, whoosh(0.5), 0.3), (590, ting(1760, 0.6), 0.3), (623, whoosh(0.4), 0.3), (680, whistle(), 0.3), (728, whoosh(0.4), 0.25),
                 (838, whoosh(0.6), 0.3), (925, ting(2349, 0.9), 0.35), (951, whoosh(0.4), 0.25), (1041, ding_cash(), 0.45), (1073, whoosh(0.4), 0.3),
                 (1158, thunk(60, 0.4), 0.45), (1176, whoosh(0.5), 0.3), (1201, whoosh(0.4), 0.3), (1214, slide_down(1.2), 0.3), (1238, ding_cash(), 0.5), (1341, whoosh(0.4), 0.25),
                 (1452, pop(), 0.4), (1455, ting(1976, 0.8), 0.35)]:
    cue(sfx, F(fr), x, g)
for d in range(2, 7): cue(sfx, F(330 + (d - 2) * 28), ting(1568, 0.5), 0.3); cue(sfx, F(332 + (d - 2) * 28), pop(), 0.25)
for k in range(745, 838, 8): cue(sfx, F(k), whoosh(0.25), 0.15)
for k in range(850, 925, 5): cue(sfx, F(k), pop(), 0.12)
for k in range(1080, 1150, 6): cue(sfx, F(k), pop(), 0.15)
for k in range(981, 1041, 4): cue(sfx, F(k), tick(), 0.22)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
