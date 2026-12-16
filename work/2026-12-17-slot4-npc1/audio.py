# NPC (Part 1): series preset chip (fixed for all 6 episodes), seed 1217. Music stops when the player leaves and the village goes quiet (f1184).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1217, stop=F(1180), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.35), (2, pop(), 0.3), (62, pop(), 0.2), (133, pop(), 0.45), (190, whoosh(0.35), 0.25), (222, whoosh(0.3), 0.2), (245, pop(), 0.5), (246, thunk(110, 0.3), 0.35),
                 (322, ting(1568, 0.8), 0.35), (324, pop(), 0.35), (391, whoosh(0.3), 0.25), (400, ting(1047, 0.8), 0.25), (521, whoosh(0.5), 0.3), (582, whoosh(1.8), 0.4), (646, whoosh(2.0), 0.45), (720, thunk(60, 0.7), 0.45), (721, ting(784, 1.4), 0.25),
                 (759, whoosh(0.4), 0.3), (770, ting(1976, 0.5), 0.25), (812, thunk(120, 0.2), 0.3), (894, pop(), 0.45), (945, whoosh(0.4), 0.3), (981, thunk(80, 0.35), 0.6), (982, ding_cash(), 0.25), (988, slide_down(0.7), 0.35),
                 (1015, whoosh(0.35), 0.25), (1034, pop(), 0.35), (1095, pop(), 0.3), (1131, whoosh(0.8, False), 0.35), (1175, whoosh(1.4, False), 0.3), (1232, creak(0.8, 120), 0.2), (1258, rustle(0.5), 0.25), (1334, whoosh(0.8), 0.2), (1362, pop(), 0.4)]:
    cue(sfx, F(fr), x, g)
for a, n in [(134, 19), (246, 19), (895, 19), (1363, 16)]:                     # dialogue letters
    for i in range(0, n, 2): cue(sfx, F(a + i), square(520 + 60 * (i % 3), 0.035) * 0.5, 0.14)
for f in range(450, 640, 14): cue(sfx, F(f), step(), 0.35)                    # your feet
for f in list(range(760, 812, 7)) + list(range(1131, 1172, 7)): cue(sfx, F(f), step(), 0.4)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
