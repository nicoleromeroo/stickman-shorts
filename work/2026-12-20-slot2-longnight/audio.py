# 65-day night: dreamy (polar night / sky awe, not used in the last 4 videos), seed 2201, music stops at the twist "So good luck telling your parents..." (f1327). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "dreamy", seed=2201, stop=F(1327), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, whoosh(0.4), 0.3), (94, whoosh(1.6), 0.35), (172, thunk(70, 0.4), 0.5), (175, ting(1568, 0.8), 0.35), (235, pop(), 0.3), (286, ting(1976, 0.6), 0.35), (300, pop(), 0.3),
                 (359, creak(0.5, 140), 0.35), (362, ting(1319, 0.8), 0.25), (410, slide_down(2.2), 0.35), (476, thunk(60, 0.5), 0.4), (505, whoosh(0.6), 0.3),
                 (594, whoosh(0.4), 0.3), (598, ting(1760, 0.6), 0.3), (612, shh(0.8), 0.2), (720, whoosh(0.4), 0.3), (724, ting(2093, 0.8), 0.3), (772, ting(2637, 1.0), 0.3),
                 (839, thunk(55, 0.5), 0.5), (842, slide_down(0.5), 0.25), (982, whoosh(0.3, False), 0.35), (983, thunk(45, 0.8), 0.7), (1044, whoosh(1.2), 0.4),
                 (1090, pop(), 0.45), (1091, thunk(90, 0.3), 0.4), (1173, whoosh(0.5), 0.35), (1216, ting(1568, 1.2), 0.4), (1219, ting(2093, 1.2), 0.3), (1222, ting(2637, 1.2), 0.25),
                 (1274, ting(1319, 0.6), 0.3), (1282, slide_down(1.3), 0.35), (1326, whoosh(0.3), 0.3), (1327, thunk(60, 0.5), 0.5), (1331, pop(), 0.35), (1367, whoosh(0.5), 0.35), (1370, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(104, 168, 4): cue(sfx, F(k), ting(900 + (k - 104) * 15, 0.1), 0.12)   # day counter
for k in range(370, 404, 9): cue(sfx, F(k), step(), 0.25)                            # walking out of school
for k in range(890, 980, 12): cue(sfx, F(k), step(), 0.22)                           # streetlight walk
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
