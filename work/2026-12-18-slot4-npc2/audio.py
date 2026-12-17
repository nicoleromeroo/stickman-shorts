# NPC (Part 2): series preset chip (fixed for all 6 episodes), seed 1218. Music stops when the notice fills the screen (f1400).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1218, stop=F(1400), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (2, pop(), 0.3), (64, whoosh(0.3), 0.35), (72, thunk(110, 0.3), 0.45), (128, whoosh(0.5), 0.35), (240, rustle(0.5), 0.25), (268, ting(784, 0.8), 0.2), (310, whoosh(0.3), 0.25), (333, pop(), 0.4), (367, pop(), 0.4), (368, ting(1568, 0.7), 0.3),
                 (458, ding_cash(), 0.3), (511, pop(), 0.35), (561, whoosh(0.4), 0.3), (588, thunk(120, 0.2), 0.3), (613, pop(), 0.3), (656, whoosh(0.7, False), 0.3), (706, pop(), 0.2), (755, whoosh(0.5), 0.5), (831, thunk(70, 0.4), 0.45), (868, pop(), 0.35), (874, pop(), 0.35),
                 (916, whoosh(0.5), 0.3), (973, thunk(55, 0.8), 0.6), (974, slide_down(0.7), 0.3), (1048, whoosh(0.4), 0.3), (1062, thunk(55, 0.8), 0.6), (1081, whoosh(2.0), 0.4), (1170, pop(), 0.3), (1222, pop(), 0.35), (1249, whoosh(0.4), 0.35), (1343, rustle(0.5), 0.4), (1349, thunk(100, 0.3), 0.4),
                 (1409, ting(1047, 0.9), 0.3), (1477, thunk(60, 0.8), 0.75), (1493, whoosh(0.5), 0.25), (1511, heart(), 0.6), (1526, heart(), 0.6)]:
    cue(sfx, F(fr), x, g)
for f in list(range(5, 60, 14)) + list(range(506, 656, 13)) + [800, 818, 834]: cue(sfx, F(f), step(), 0.32)      # tiptoe, ring walk, off the path
for f in list(range(561, 588, 7)) + list(range(656, 700, 7)) + list(range(758, 796, 7)) + list(range(918, 978, 7)) + list(range(1250, 1329, 7)): cue(sfx, F(f), step(), 0.4)   # running
for a, b in [(830, 856), (967, 973), (1511, 1541)]:                                                                # glitch flicker
    for f in range(a, b, 3): cue(sfx, F(f), square(180 + 90 * (f % 4), 0.04) * 0.5, 0.2)
for i in range(8): cue(sfx, F(1028 + 2 * i), pop(), 0.22)                                                         # grass tiles vanish
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
