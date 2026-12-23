# RECENTLY DELETED (Part 2): series preset synthwave (fixed for all 6 episodes), seed 1242. Music stops at the cliffhanger (f1151).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "synthwave", seed=1242, stop=F(1151), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (92, whoosh(0.4), 0.3), (150, thunk(55, 0.7), 0.4), (216, whoosh(0.3), 0.25), (244, ting(1760, 0.5), 0.3), (276, whoosh(0.3), 0.25),
                 (325, pop(), 0.25), (362, thunk(70, 0.4), 0.3), (376, whoosh(0.3), 0.25), (415, pop(), 0.45), (471, whoosh(0.3), 0.25), (480, ting(1320, 0.6), 0.25),
                 (556, whoosh(0.4), 0.3), (560, pop(), 0.3), (661, whoosh(0.3), 0.25), (748, pop(), 0.3), (796, whoosh(0.3), 0.25), (859, pop(), 0.3),
                 (886, whoosh(0.3), 0.25), (915, pop(), 0.4), (922, thunk(60, 0.6), 0.4), (961, whoosh(0.3), 0.25), (1046, whoosh(0.4, False), 0.3), (1151, thunk(50, 0.9), 0.4)]:
    cue(sfx, F(fr), x, g)
for f in range(0, 80, 7): cue(sfx, F(f), square(300 + 70 * (f % 5), 0.03) * 0.4, 0.12)   # pixels on your fingers
for f in range(92, 150, 22): cue(sfx, F(f), square(120, 0.25) * 0.5, 0.3)              # phone buzz
for f in range(391, 440, 4): cue(sfx, F(f), square(250 + 90 * (f % 7), 0.03) * 0.4, 0.12) # box blinks + squares
for f in range(891, 915, 3): cue(sfx, F(f), square(400 + 60 * (f % 5), 0.03) * 0.4, 0.12) # lamp rebuilds
for f in range(975, 1025, 6): cue(sfx, F(f), square(1400, 0.015) * 0.4, 0.1)             # scrolling
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
