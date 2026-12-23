# Santa Tracker: cozy (heart-warming true story; festive was used 22 Dec slot2, within the last 4 videos: festive, synthwave, upbeat, synthwave), seed 2241, music stops at the twist "So go on." (f1368). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "cozy", seed=2241, stop=F(1368), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, ting(1568, 0.6), 0.3), (70, whoosh(0.5), 0.3), (112, ting(2093, 0.7), 0.3), (155, whoosh(0.6), 0.35), (216, thunk(70, 0.4), 0.35), (262, ting(1319, 0.8), 0.35),
                 (342, whoosh(0.4), 0.25), (420, rustle(0.5), 0.3), (465, pop(), 0.35), (519, whoosh(0.4), 0.25), (566, thunk(60, 0.4), 0.45), (568, ting(1760, 0.6), 0.3),
                 (604, whoosh(0.5), 0.3), (700, whoosh(0.4), 0.2), (796, whoosh(0.4), 0.25), (840, ting(1976, 0.6), 0.3), (943, pop(), 0.4), (945, ting(2349, 0.8), 0.3),
                 (1002, whoosh(0.4), 0.25), (1034, ting(2093, 0.7), 0.3), (1082, whoosh(0.4), 0.25), (1199, ting(2637, 0.9), 0.35), (1225, whoosh(0.6), 0.35),
                 (1367, whoosh(0.4), 0.25), (1415, pop(), 0.35), (1420, ting(1976, 0.8), 0.3)]:
    cue(sfx, F(fr), x, g)
for k in range(621, 790, 40): cue(sfx, F(k), ting(1400, 0.5), 0.22); cue(sfx, F(k + 6), ting(1400, 0.5), 0.22)  # bell ring
for k in range(1120, 1198, 9): cue(sfx, F(k), scrape(0.2), 0.12)  # chalk on glass
for k in range(1226, 1360, 30): cue(sfx, F(k + 5), ting(1568 + (k % 3) * 200, 0.3), 0.1)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
