# NPC (Part 5): series preset chip (fixed for all 6 episodes), seed 1222. Music stops at the twist line (f1335).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1222, stop=F(1335), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (2, pop(), 0.3), (88, whoosh(0.3, False), 0.3), (92, pop(), 0.3), (140, whoosh(0.5), 0.35), (143, pop(), 0.3), (218, ting(1760, 0.8), 0.3),
                 (271, whoosh(0.4), 0.25), (280, pop(), 0.3), (415, whoosh(0.4), 0.3), (418, pop(), 0.3), (537, whoosh(0.6), 0.4), (537, thunk(60, 0.7), 0.4), (540, pop(), 0.3),
                 (576, whoosh(0.4), 0.3), (615, whoosh(0.2), 0.25), (628, whoosh(0.2), 0.25), (665, whoosh(0.5), 0.3), (668, pop(), 0.3), (731, whoosh(0.4), 0.3),
                 (758, thunk(80, 0.6), 0.4), (798, ting(880, 0.6), 0.3), (863, whoosh(0.4), 0.3), (880, pop(), 0.3), (946, whoosh(0.3), 0.25), (950, pop(), 0.3), (996, pop(), 0.35),
                 (1061, whoosh(0.4), 0.25), (1201, whoosh(0.4), 0.25), (1207, pop(), 0.3), (1233, pop(), 0.3), (1259, pop(), 0.3), (1293, pop(), 0.3), (1331, whoosh(0.4), 0.3), (1340, thunk(50, 0.9), 0.45)]:
    cue(sfx, F(fr), x, g)
for f in range(430, 532, 14): cue(sfx, F(f), square(700, 0.03) * 0.5, 0.25)                          # skip clicks
for a, b in [(323, 380), (1140, 1175)]:
    for f in range(a, b, 2): cue(sfx, F(f), square(900 + 60 * (f % 3), 0.02) * 0.4, 0.15)           # typing clicks
for f in range(798, 862, 30): cue(sfx, F(f), square(1000, 0.05) * 0.4, 0.2)                         # timer ticks
for f in range(870, 945, 8): cue(sfx, F(f), square(250 + 30 * (f % 5), 0.04) * 0.4, 0.12)            # greying glitch
for f in range(667, 730, 14): cue(sfx, F(f), step(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
