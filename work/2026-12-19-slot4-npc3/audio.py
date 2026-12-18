# NPC (Part 3): series preset chip (fixed for all 6 episodes), seed 1220. Music stops when he starts typing (f1291).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "chip", seed=1220, stop=F(1291), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, whoosh(0.4), 0.3), (2, pop(), 0.3), (128, whoosh(0.5), 0.35), (131, pop(), 0.3), (292, whoosh(0.4), 0.3), (297, pop(), 0.35), (395, pop(), 0.3),
                 (522, ting(1047, 0.7), 0.3), (580, whoosh(0.6, False), 0.3), (637, whoosh(0.5), 0.3), (697, pop(), 0.3), (738, pop(), 0.35),
                 (771, whoosh(0.5), 0.3), (774, thunk(45, 1.2), 0.8), (781, thunk(60, 0.8), 0.4), (834, pop(), 0.3), (862, thunk(120, 0.2), 0.3),
                 (958, pop(), 0.35), (1019, whoosh(0.4), 0.3), (1072, ting(1568, 0.6), 0.25), (1078, pop(), 0.3), (1147, whoosh(0.4), 0.25), (1150, thunk(50, 1.0), 0.5),
                 (1201, whoosh(0.3), 0.2), (1262, pop(), 0.3), (1295, pop(), 0.3)]:
    cue(sfx, F(fr), x, g)
for f in list(range(828, 862, 7)) + list(range(586, 690, 14)): cue(sfx, F(f), step(), 0.35)        # player running, laps
for f in range(1347, 1360, 1): cue(sfx, F(f), square(900 + 60 * (f % 3), 0.02) * 0.4, 0.15)         # typing clicks
# rain bed: soft filtered noise in the rain shots
for a, b in [(0, 128), (773, 1018), (1147, 1368)]:
    for f in range(a, b, 15): cue(sfx, F(f), shh(0.6), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
