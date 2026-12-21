# NPC (Part 6, FINALE): series preset chip (fixed for all 6 episodes), seed 1223. Music stops at the twist line (f1196).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1223, stop=F(1196), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (2, pop(), 0.3), (44, whoosh(0.3, False), 0.25), (63, pop(), 0.3), (123, whoosh(0.5), 0.35), (124, thunk(80, 0.6), 0.4), (148, pop(), 0.25), (237, whoosh(0.4), 0.3), (246, pop(), 0.3),
                 (313, whoosh(0.4), 0.3), (330, pop(), 0.3), (408, pop(), 0.3), (464, pop(), 0.3), (591, pop(), 0.35), (647, whoosh(0.4), 0.25), (676, ting(1320, 0.7), 0.3), (720, thunk(60, 0.7), 0.4), (776, whoosh(0.7), 0.4), (778, ting(1760, 1.0), 0.35),
                 (822, whoosh(0.8), 0.4), (853, pop(), 0.3), (897, pop(), 0.3), (937, whoosh(0.4), 0.3), (972, ting(1760, 0.8), 0.3), (1066, thunk(70, 0.6), 0.35), (1142, pop(), 0.35), (1187, whoosh(0.3), 0.25), (1190, pop(), 0.3), (1237, whoosh(0.3), 0.25), (1250, whoosh(0.4, False), 0.3), (1270, ting(1320, 1.0), 0.35)]:
    cue(sfx, F(fr), x, g)
for i in range(9): cue(sfx, F(519 + i * 7), pop(), 0.28)                                              # stacking boxes
for a, b in [(152, 215), (416, 442), (473, 499), (784, 817)]:
    for f in range(a, b, 2): cue(sfx, F(f), square(900 + 60 * (f % 3), 0.02) * 0.4, 0.15)           # typing clicks
for f in range(156, 236, 30): cue(sfx, F(f), square(1000, 0.05) * 0.4, 0.2)                         # timer ticks
for f in range(250, 312, 8): cue(sfx, F(f), square(250 + 30 * (f % 5), 0.04) * 0.4, 0.12)            # greying glitch
for f in range(712, 774, 4): cue(sfx, F(f), square(400 + 90 * (f % 7), 0.03) * 0.4, 0.14)            # scrambling letters
for f in range(320, 376, 14): cue(sfx, F(f), step(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
