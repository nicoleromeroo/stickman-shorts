# Central Park rush: music stops for the twist ("The game that dragged everyone off the couch..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="hype", seed=1232, stop=F(1266))
sfx = blank(D)
for fr, x, g in [(3, whoosh(0.6), 0.45), (6, pop(), 0.5), (149, whoosh(0.9), 0.6), (160, pop(), 0.4), (220, pop(), 0.5), (294, pop(), 0.6), (297, ting(1568, 0.6), 0.35),
                 (361, whoosh(0.5), 0.4), (467, ding_cash(), 0.4), (492, ting(2093, 0.8), 0.35), (494, thunk(120, 0.3), 0.4),
                 (554, whoosh(0.9), 0.55), (566, pop(), 0.4), (634, pop(), 0.4), (727, ting(2637, 0.7), 0.4), (729, pop(), 0.5),
                 (779, whoosh(0.5), 0.6), (782, thunk(100, 0.3), 0.5), (847, whoosh(0.4), 0.4), (890, creak(0.5), 0.45), (896, thunk(140, 0.2), 0.4),
                 (984, whoosh(0.9), 0.55), (990, pop(), 0.5), (1115, pop(), 0.35), (1186, whoosh(0.5), 0.45), (1188, ding_cash(), 0.4),
                 (1266, whoosh(0.7), 0.45), (1270, pop(), 0.5), (1276, creak(0.4), 0.35), (1314, thunk(80, 0.4), 0.7)]:
    cue(sfx, F(fr), x, g)
for k in range(401, 466, 6): cue(sfx, F(k), pop(), 0.12)
for k in range(1113, 1158, 5): cue(sfx, F(k), shh(0.15), 0.2)
for k in range(0, 150, 5): cue(sfx, F(k), step(), 0.22)
for k in range(786, 846, 3): cue(sfx, F(k), step(), 0.2)
for k in range(849, 985, 5): cue(sfx, F(k), step(), 0.14)
for k in range(850, 985, 18): cue(sfx, F(k), chuff(), 0.15)
for k in range(1272, 1308, 5): cue(sfx, F(k), step(), 0.22)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
