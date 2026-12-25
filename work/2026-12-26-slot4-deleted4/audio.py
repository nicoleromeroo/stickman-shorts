# RECENTLY DELETED (Part 4, finale): series preset synthwave (fixed for the series), seed 1264. Music stops on the last line (f1184).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "synthwave", seed=1264, stop=F(1184), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, thunk(45, 0.8), 0.4), (2, whoosh(0.5), 0.3), (79, whoosh(0.4), 0.25), (163, whoosh(0.3), 0.2), (277, ting(1320, 0.4), 0.2), (345, whoosh(0.5), 0.25),
                 (440, whoosh(0.5), 0.35), (482, pop(), 0.35), (487, whoosh(0.3), 0.2), (489, pop(), 0.4), (505, thunk(80, 0.4), 0.3), (540, ting(1760, 0.5), 0.2),
                 (634, whoosh(0.3), 0.2), (717, creak(0.8) if 'creak' in dir() else whoosh(0.8, False), 0.35), (724, thunk(45, 0.9), 0.45), (766, whoosh(0.3), 0.2),
                 (814, ting(2200, 0.3), 0.3), (816, pop(), 0.35), (826, whoosh(0.3), 0.2), (888, ting(1760, 0.6), 0.3), (903, whoosh(0.7), 0.4), (922, thunk(55, 0.8), 0.45),
                 (963, pop(), 0.3), (978, ting(1320, 0.5), 0.25), (996, pop(), 0.3), (1037, pop(), 0.3), (1068, whoosh(0.3), 0.2), (1184, whoosh(0.4), 0.25), (1200, thunk(48, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for f in range(0, 160, 9): cue(sfx, F(f), thunk(60, 0.25), 0.12)          # the bin rolling
for f in range(726, 766, 5): cue(sfx, F(f), whoosh(0.25), 0.12)          # wind into the mouth
for f in range(963, 980, 3): cue(sfx, F(f), square(300 + 70 * (f % 5), 0.03) * 0.4, 0.1)   # pixels coming back
for f in range(277, 800, 55): cue(sfx, F(f), square(1400, 0.02) * 0.4, 0.08)               # countdown ticks
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
