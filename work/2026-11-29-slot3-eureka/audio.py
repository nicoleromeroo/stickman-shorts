# Eureka: music stops for the twist ("And Archimedes?"), SFX on every visual beat. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=63, stop=F(1230))
sfx = blank(D)
for fr, x, g in [(4, shh(0.5), 0.5), (40, shh(0.4), 0.4), (90, shh(0.4), 0.4), (136, whoosh(0.5), 0.6), (288, ding_cash(), 0.5), (344, whoosh(0.3), 0.4), (360, shh(0.8), 0.6),
                 (398, whoosh(0.3), 0.4), (410, whistle(1.0), 0.45), (423, pop(), 0.8), (425, ting(1318, 0.5), 0.4), (548, ting(1568, 0.5), 0.35), (645, ting(2093, 1.0), 0.45),
                 (775, slide_down(1.2), 0.4), (846, shh(1.2), 0.9), (850, whoosh(0.6), 0.5), (880, ting(1760, 1.0), 0.55), (909, whoosh(0.3), 0.4), (940, creak(0.6, 220), 0.4),
                 (986, pop(), 0.8), (1069, whoosh(0.3), 0.4), (1092, pop(), 0.5), (1094, shh(0.3), 0.4), (1122, pop(), 0.8), (1123, shh(0.8), 0.8), (1135, ting(1568, 0.6), 0.4),
                 (1190, thunk(100, 0.5), 1.0), (1230, shh(0.6), 0.5), (1307, whoosh(0.4), 0.5), (1374, ting(2093, 1.2), 0.6), (1376, pop(), 0.7)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 140, 9): cue(sfx, F(1310 + k), step(), 0.5)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
