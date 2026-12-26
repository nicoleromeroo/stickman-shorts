# Free-slew crane in a storm: tense (storm countdown; sly was used yesterday), seed 2712, music stops when the storm ends
# on the black frames (f1371), morning is quiet. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "tense", seed=2712, stop=F(1371), workdir=W)
sfx = blank(D)
def wind(s, g):  # filtered noise swell
    n = lpf(hpf(noise(s), 200), 1400); return n * np.sin(np.pi * tt(s) / s) ** 2 * g
cues = [(0, whoosh(0.4), 0.2), (4, creak(0.5, 140), 0.35), (20, thunk(80, 0.4), 0.4), (22, ting(1568, 0.5), 0.2), (71, whoosh(0.6), 0.2),
        (221, scrape(0.6), 0.3), (246, thunk(220, 0.15), 0.35), (285, thunk(260, 0.12), 0.4), (285, ting(2637, 0.3), 0.2),
        (377, whoosh(0.4), 0.2), (483, wind(1.8, 1.0), 0.45), (485, thunk(70, 0.4), 0.3), (536, creak(0.4, 220), 0.2),
        (599, creak(0.9, 150), 0.35), (640, creak(0.8, 170), 0.3), (699, thunk(45, 0.9), 0.5), (700, wind(2.2, 1.0), 0.5),
        (757, whoosh(0.8), 0.25), (858, rustle(0.8), 0.25), (946, wind(1.6, 1.0), 0.45), (1017, whoosh(0.5, False), 0.2), (1071, ting(1760, 0.6), 0.15),
        (1126, thunk(40, 1.1), 0.55), (1127, wind(2.6, 1.0), 0.55), (1167, creak(1.0, 150), 0.3),
        (1229, creak(1.4, 120), 0.4), (1291, creak(0.8, 90), 0.4), (1332, creak(1.4, 70), 0.5), (1355, whoosh(0.6, False), 0.3),
        (1369, thunk(40, 1.2), 0.6), (1371, slide_down(0.6), 0.3),
        (1430, whoosh(0.4), 0.15), (1453, ting(2093, 0.5), 0.2), (1488, whoosh(0.6), 0.2), (1550, thunk(200, 0.15), 0.25)]
for k in range(1296, 1340, 9): cues.append((k, pop(), 0.25))          # bolts popping
for k in range(1380, 1580, 40): cues.append((k, whistle(0.5), 0.1))   # morning birds
for k in (487, 520, 560, 760, 1135): cues.append((k, rustle(0.6), 0.25))
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
