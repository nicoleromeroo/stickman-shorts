# NPC (Part 4): series preset chip (fixed for all 6 episodes), seed 1221. Music stops at the twist line (f1389).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1221, stop=F(1389), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (2, pop(), 0.3), (116, whoosh(0.5), 0.35), (119, pop(), 0.3), (185, pop(), 0.3), (300, whoosh(0.4), 0.3), (303, pop(), 0.3),
                 (343, pop(), 0.35), (482, thunk(70, 0.5), 0.45), (482, pop(), 0.25), (545, pop(), 0.3), (560, whoosh(0.3), 0.2), (578, thunk(140, 0.2), 0.3),
                 (600, whoosh(0.4), 0.3), (612, whoosh(0.3, False), 0.35), (655, pop(), 0.3), (732, whoosh(0.4), 0.3), (738, ting(1319, 0.5), 0.3), (744, ting(1568, 0.5), 0.3),
                 (815, whoosh(0.4), 0.3), (818, pop(), 0.3), (922, whoosh(0.4), 0.3), (971, pop(), 0.35), (972, whoosh(0.5), 0.3), (1011, whoosh(0.3), 0.25), (1015, pop(), 0.3), (1062, pop(), 0.35),
                 (1111, whoosh(0.4), 0.25), (1170, ting(1047, 0.9), 0.3), (1206, whoosh(0.4), 0.25), (1335, pop(), 0.3), (1398, ting(1760, 0.8), 0.35), (1398, thunk(50, 0.9), 0.45)]:
    cue(sfx, F(fr), x, g)
for f in list(range(4, 116, 16)) + list(range(431, 482, 14)) + list(range(649, 717, 14)) + list(range(922, 1010, 7)) + list(range(1112, 1150, 12)): cue(sfx, F(f), step(), 0.3)
for a, b in [(239, 262), (845, 893)]:
    for f in range(a, b, 2): cue(sfx, F(f), square(900 + 60 * (f % 3), 0.02) * 0.4, 0.15)   # typing clicks
for f in range(1251, 1330, 9): cue(sfx, F(f), square(1200, 0.03) * 0.4, 0.12)                    # loading blips
for f in range(1331, 1388, 7): cue(sfx, F(f), square(300 + 40 * (f % 5), 0.04) * 0.4, 0.15)        # glitch
for f in range(0, 1170, 15): cue(sfx, F(f), shh(0.6), 0.12)                                          # rain bed
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
