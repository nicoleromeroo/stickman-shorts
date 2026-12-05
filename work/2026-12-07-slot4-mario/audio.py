# Mario name: chip score (games topic; 6 Dec used quirky + cozy), music stops for the twist line (f1046). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="chip", seed=1207, stop=F(1046))
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.35), (84, whoosh(0.5), 0.35), (143, ting(1760, 0.5), 0.35), (184, whoosh(1.4, False), 0.55), (224, whoosh(0.6), 0.4),
                 (311, whoosh(0.5), 0.3), (343, ting(1568, 0.4), 0.3), (363, pop(), 0.4), (393, whoosh(0.5), 0.35), (395, slide_down(), 0.3), (405, pop(), 0.4), (436, pop(), 0.35),
                 (502, whoosh(0.6), 0.35), (553, creak(), 0.45), (556, thunk(110, 0.4), 0.55), (618, whoosh(0.5), 0.35), (623, thunk(160, 0.3), 0.45), (626, rustle(0.6), 0.35),
                 (694, whoosh(0.5), 0.35), (716, scrape(), 0.3), (771, ding_cash(), 0.4), (787, ting(2093, 0.6), 0.35),
                 (829, whoosh(0.5), 0.3), (856, ting(1319, 0.5), 0.25), (889, whoosh(0.6), 0.35), (919, shh(0.6), 0.25),
                 (940, whoosh(0.7), 0.4), (982, creak(), 0.4), (990, pop(), 0.35), (1011, ting(2637, 0.3), 0.2),
                 (1046, whoosh(0.7, False), 0.4), (1113, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(232, 300, 14): cue(sfx, F(k), step(), 0.15)    # you walk through the warehouse
for k in range(560, 610, 9): cue(sfx, F(k), step(), 0.2)      # landlord stomps in
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
