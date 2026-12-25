# Strawberries in a freeze: sly (a rival, a bet, a trick that looks dumb; festive was too recent), seed 2612, music stops at the
# final line "So, he says. How much for the ice cubes?" (f1524). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "sly", seed=2612, stop=F(1524), workdir=W)
sfx = blank(D)
cues = [(0, whoosh(0.4), 0.2), (149, rustle(0.8), 0.3), (198, rustle(0.6), 0.25), (242, whoosh(0.4), 0.2), (312, pop(), 0.3),
        (338, whoosh(0.4), 0.25), (358, ting(2637, 0.6), 0.3), (380, ting(2349, 0.6), 0.25), (398, ting(3136, 0.6), 0.25), (400, whoosh(0.7), 0.25),
        (526, thunk(110, 0.3), 0.35), (570, creak(0.6, 160), 0.3), (600, thunk(120, 0.3), 0.4), (603, ting(2093, 0.7), 0.3),
        (689, whoosh(1.2), 0.45), (724, whoosh(0.8), 0.35), (735, rustle(0.7), 0.4), (776, whoosh(0.6), 0.35), (802, whoosh(1.0), 0.45), (839, whoosh(0.4), 0.35),
        (875, ting(1760, 0.8), 0.3), (945, pop(), 0.3), (958, ting(2637, 0.5), 0.25), (1150, whoosh(0.5), 0.2), (1231, whoosh(0.6), 0.3), (1231, ting(1568, 1.0), 0.3),
        (1286, creak(0.4, 600), 0.3), (1300, slide_down(0.6), 0.3), (1325, whoosh(0.7), 0.25), (1405, thunk(60, 0.4), 0.45), (1575, ding_cash(), 0.35)]
for k in range(7): cues += [(996 + k * 13 + 12, pop(), 0.22), (996 + k * 13 + 14, ting(2349 + 120 * k, 0.4), 0.15)]
for k in (1172, 1197, 1220): cues.append((k, pop(), 0.25))
for k in range(664, 689, 15): cues.append((k, tick(), 0.5))
for k in range(495, 525, 9): cues.append((k, step(), 0.15))
for k in range(1434, 1504, 10): cues.append((k, step(), 0.15))
for k in list(range(0, 148, 22)) + list(range(618, 663, 22)) + list(range(1090, 1149, 22)): cues.append((k, shh(0.7), 0.12))  # spray hiss
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
