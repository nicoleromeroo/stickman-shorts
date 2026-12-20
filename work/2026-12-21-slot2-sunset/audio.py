# Earliest sunset myth-flip: lofi (everyday science, mornings + alarm; not used in the last 4 videos), seed 2211, music stops at the twist "It's your alarm in January." (f1367). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "lofi", seed=2211, stop=F(1367), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, whoosh(0.4), 0.3), (88, whoosh(0.8), 0.3), (120, slide_down(1.8), 0.3), (176, thunk(60, 0.4), 0.35), (188, pop(), 0.3),
                 (230, scrape(0.3), 0.35), (233, thunk(55, 0.6), 0.55), (236, ting(1568, 0.6), 0.3), (272, ting(1976, 0.6), 0.3), (346, pop(), 0.35),
                 (395, whoosh(0.4), 0.3), (512, whoosh(0.5), 0.35), (523, ting(2093, 0.9), 0.35), (553, whoosh(0.4), 0.3), (558, ting(1319, 0.6), 0.25),
                 (688, whoosh(0.4), 0.3), (740, shh(0.8), 0.2), (805, whoosh(1.0), 0.35), (856, whoosh(1.2), 0.3), (906, ting(2637, 0.8), 0.3),
                 (990, whoosh(0.4), 0.3), (996, ting(1319, 0.5), 0.25), (1062, ting(1568, 0.5), 0.25), (1178, ting(2093, 1.0), 0.35), (1181, ting(2637, 1.0), 0.25),
                 (1199, whoosh(0.3), 0.3), (1236, slide_down(0.8), 0.3), (1250, whoosh(0.4), 0.3), (1340, thunk(60, 0.4), 0.4), (1366, whoosh(0.3), 0.3)]:
    if g: cue(sfx, F(fr), x, g)
for k in list(range(689, 724, 5)) + list(range(1200, 1250, 5)) + list(range(1388, 1446, 5)):   # alarm bell
    cue(sfx, F(k), ting(2349, 0.12), 0.18)
for k in range(560, 650, 12): cue(sfx, F(k), step(), 0.22)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
