# What if the Sun vanished: dreamy (space / awe; not used in the last 4 videos), music stops at the twist line (f1295). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "dreamy", seed=1211, stop=F(1295), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.25), (24, whoosh(0.5), 0.35), (32, pop(), 0.45), (33, thunk(70, 0.5), 0.45), (54, whoosh(0.4), 0.3),
                 (95, pop(), 0.25), (141, whoosh(0.4), 0.25), (224, pop(), 0.3), (274, whoosh(0.7), 0.4), (304, ting(1319, 0.6), 0.3),
                 (389, whoosh(0.6), 0.35), (410, ting(1760, 0.3), 0.25), (537, thunk(60, 0.6), 0.55), (538, shh(0.6), 0.3),
                 (596, slide_down(0.6), 0.3), (628, ting(988, 0.6), 0.2), (700, whoosh(0.6), 0.35), (720, whoosh(0.8), 0.35),
                 (746, ting(1568, 0.4), 0.25), (761, whoosh(0.5), 0.35), (789, whoosh(0.5), 0.4), (854, whoosh(0.5), 0.35),
                 (880, ting(2637, 0.5), 0.15), (889, ting(2349, 0.5), 0.15), (898, ting(2794, 0.5), 0.15), (905, slide_down(0.7), 0.35),
                 (955, whoosh(0.5), 0.35), (958, ting(1047, 0.3), 0.25), (976, ting(1175, 0.3), 0.25), (994, ting(1319, 0.3), 0.25),
                 (1046, creak(0.7, 160), 0.3), (1075, whoosh(0.6), 0.35), (1080, pop(), 0.2), (1084, pop(), 0.2), (1088, pop(), 0.2),
                 (1092, pop(), 0.2), (1100, rustle(0.6), 0.15), (1169, ting(1568, 0.6), 0.3), (1204, whoosh(0.7), 0.4),
                 (1225, ting(2093, 0.8), 0.2), (1327, ting(1319, 1.0), 0.3), (1331, pop(), 0.3), (1358, ting(2637, 0.6), 0.25)]:
    cue(sfx, F(fr), x, g)
for k in range(414, 536, 8): cue(sfx, F(k), tick(), 0.18)        # countdown clock
for k in range(860, 950, 7): cue(sfx, F(k), shh(0.15), 0.05)      # shivering wind
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
