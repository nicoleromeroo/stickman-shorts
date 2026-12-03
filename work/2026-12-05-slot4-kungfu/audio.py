# Kung Fu Fighting leftover: hype score (a 1970s club hit that broke records), music stops for the twist line (f1303); SFX on the visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="hype", seed=505, stop=F(1303))
sfx = blank(D)
for fr, x, g in [(3, whoosh(0.6), 0.45), (6, pop(), 0.45), (127, whoosh(0.5), 0.4), (133, thunk(160, 0.3), 0.5), (140, thunk(130, 0.3), 0.45), (147, thunk(110, 0.3), 0.45),
                 (163, whoosh(0.9), 0.55), (200, whoosh(1.2), 0.45), (236, pop(), 0.45), (248, ting(1568, 0.6), 0.35), (283, whoosh(0.6), 0.4), (307, ting(2093, 0.5), 0.3),
                 (372, whoosh(1.4, True), 0.35), (418, pop(), 0.4), (467, whoosh(0.5), 0.4), (476, thunk(120, 0.3), 0.55), (477, ting(2637, 0.7), 0.35),
                 (532, pop(), 0.4), (566, whoosh(0.5), 0.4), (604, thunk(200, 0.2), 0.5), (614, thunk(200, 0.2), 0.5), (648, pop(), 0.5), (649, ting(2349, 0.6), 0.3),
                 (705, step(), 0.3), (750, pop(), 0.4), (793, whoosh(0.5), 0.45), (797, ting(2637, 0.9), 0.4), (798, pop(), 0.5),
                 (830, whoosh(0.9), 0.55), (889, thunk(110, 0.3), 0.5), (996, pop(), 0.4), (1002, pop(), 0.35), (1008, pop(), 0.35),
                 (1056, whoosh(0.7), 0.5), (1058, ting(1976, 0.6), 0.4), (1104, whoosh(0.6), 0.4), (1121, ting(2637, 0.9), 0.45), (1122, pop(), 0.5),
                 (1174, whoosh(0.5), 0.45), (1176, ting(2349, 0.9), 0.45), (1177, pop(), 0.5), (1212, whoosh(0.6), 0.4), (1280, ding_cash(), 0.4),
                 (1302, whoosh(0.9), 0.5), (1409, ting(2637, 0.9), 0.45), (1409, thunk(150, 0.2), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(484, 526, 15): cue(sfx, F(k), thunk(900, 0.05), 0.2)   # clock ticks
for k in range(1104, 1122, 4): cue(sfx, F(k), step(), 0.3)
for k in range(1220, 1292, 12): cue(sfx, F(k), pop(), 0.22)
for k in range(840, 870, 7): cue(sfx, F(k), rustle(0.3), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
