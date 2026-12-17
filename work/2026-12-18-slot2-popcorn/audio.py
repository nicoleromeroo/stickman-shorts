# Popcorn: sly (a sneaky ban + snooty doorman; not used in the last videos), seed 1219, music stops at the twist "It helped save your seat" (f1543). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "sly", seed=1219, stop=F(1543), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, rustle(0.5), 0.35), (65, whoosh(0.3), 0.25), (72, creak(0.3, 220), 0.35), (118, whoosh(0.4), 0.45), (130, thunk(90, 0.3), 0.45), (149, thunk(55, 0.6), 0.8), (186, whoosh(0.8), 0.45), (200, ting(1976, 1.2), 0.3), (240, ting(2349, 1.2), 0.22),
                 (424, whoosh(0.25), 0.4), (427, thunk(60, 0.5), 0.75), (428, whistle(0.5), 0.35), (487, slide_down(0.75), 0.35), (511, thunk(45, 0.8), 0.9), (523, pop(), 0.3), (529, pop(), 0.2),
                 (561, creak(0.4, 180), 0.35), (573, thunk(80, 0.5), 0.65), (604, whoosh(0.5), 0.35), (621, ting(1319, 0.6), 0.4), (622, thunk(120, 0.2), 0.4), (632, creak(0.5, 300), 0.2), (671, whoosh(0.4), 0.3), (675, pop(), 0.45), (696, pop(), 0.45), (730, ting(1568, 0.8), 0.35),
                 (784, whoosh(0.9, False), 0.45), (846, rustle(0.4), 0.3), (866, creak(0.25, 400), 0.3), (884, slide_down(0.5), 0.35), (902, whoosh(0.6), 0.45), (922, thunk(100, 0.3), 0.4), (943, ding_cash(), 0.5),
                 (985, whoosh(0.7), 0.35), (1106, thunk(70, 0.5), 0.55), (1107, ting(1976, 1.0), 0.4), (1127, whoosh(0.4), 0.3), (1150, scrape(0.3), 0.4), (1184, scrape(0.5), 0.35), (1210, whoosh(0.3), 0.3), (1222, rustle(0.3), 0.3),
                 (1249, whoosh(0.7), 0.4), (1330, ding_cash(), 0.55), (1353, ding_cash(), 0.45), (1368, whoosh(0.4), 0.3), (1391, slide_down(0.9), 0.45), (1392, creak(0.7, 130), 0.45), (1425, whoosh(0.4, False), 0.3), (1443, thunk(60, 0.5), 0.4),
                 (1466, whoosh(0.6), 0.4), (1480, rustle(0.5), 0.3), (1488, pop(), 0.25), (1500, pop(), 0.22), (1512, pop(), 0.2), (1541, whoosh(0.5), 0.35), (1580, thunk(110, 0.2), 0.35), (1582, ting(2093, 1.0), 0.45), (1585, ting(2637, 0.8), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(4, 64, 7): cue(sfx, F(k), pop(), 0.18)                                  # popcorn fountain
for k in range(328, 420, 8): cue(sfx, F(k), step(), 0.45)                              # strolling in
for k in range(336, 420, 14): cue(sfx, F(k), pop(), 0.15)
for k in range(790, 838, 10): cue(sfx, F(k), step(), 0.4)
for k in range(1166, 1186, 4): cue(sfx, F(k), ting(1760 + (k - 1166) * 40, 0.4), 0.22) # five gold ones
for k in range(1044, 1106, 3): cue(sfx, F(k), pop(), 0.28)                             # 80 machines
for k in range(912, 980, 6): cue(sfx, F(k), pop(), 0.16)
for k in range(1254, 1366, 5): cue(sfx, F(k), pop(), 0.2)
for k in range(1300, 1366, 9): cue(sfx, F(k), ting(2400 + (k % 5) * 180, 0.3), 0.14)   # coins
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
