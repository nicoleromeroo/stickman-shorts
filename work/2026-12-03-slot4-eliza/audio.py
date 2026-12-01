# ELIZA: music stops for the twist ("So the man who built the first chatbot..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=1203, stop=F(1145))
sfx = blank(D)
for fr, x, g in [(4, whoosh(0.6), 0.4), (6, pop(), 0.5), (30, pop(), 0.5), (80, whoosh(0.4), 0.4), (112, pop(), 0.6), (114, slide_down(0.5), 0.3),
                 (171, whoosh(1.0), 0.6), (304, ting(1318, 0.5), 0.35), (342, whoosh(0.4), 0.4), (411, whoosh(0.6), 0.5), (420, ting(1760, 0.3), 0.2),
                 (489, whoosh(0.4), 0.4), (533, pop(), 0.4), (547, pop(), 0.4), (561, pop(), 0.4), (575, pop(), 0.4), (589, pop(), 0.4),
                 (623, whoosh(0.3), 0.4), (684, ting(1568, 0.4), 0.3), (733, whoosh(0.4), 0.5), (740, thunk(110, 0.25), 0.5), (749, thunk(110, 0.25), 0.5),
                 (777, pop(), 0.5), (842, ting(1318, 0.6), 0.35), (893, creak(0.6), 0.5), (905, whoosh(0.4), 0.4), (968, whoosh(0.4), 0.4),
                 (1042, whoosh(0.4), 0.4), (1078, ting(990, 0.4), 0.35), (1088, creak(0.5), 0.4), (1145, whoosh(0.8), 0.5), (1262, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for a, b in [(350, 405), (420, 470), (1042, 1074)]:
    for k in range(a, b, 5): cue(sfx, F(k), step(), 0.18)
for k in range(622, 650, 2): cue(sfx, F(k), step(), 0.15)
for k in range(905, 950, 13): cue(sfx, F(k), step(), 0.25)
for k in range(1096, 1144, 12): cue(sfx, F(k), step(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
