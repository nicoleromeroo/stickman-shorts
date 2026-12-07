# Christmas lights: festive score (Christmas topic; slot4 that day uses chip), music stops for the twist line (f1243). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="festive", seed=1282, stop=F(1243))
sfx = blank(D)
for fr, x, g in [(12, pop(), 0.4), (14, ting(1760, 0.6), 0.35), (85, whoosh(0.6), 0.4), (176, whoosh(0.5), 0.3),
                 (238, rustle(0.8), 0.3), (302, thunk(140, 0.3), 0.4), (341, thunk(130, 0.3), 0.4), (367, thunk(120, 0.35), 0.45),
                 (392, whoosh(0.8), 0.45), (404, ting(1568, 0.5), 0.3), (479, ting(2093, 0.5), 0.3), (590, creak(0.6, 220), 0.35),
                 (676, pop(), 0.3), (765, pop(), 0.4), (767, ting(2637, 0.9), 0.4), (794, ting(1319, 0.4), 0.3), (809, ting(1568, 0.4), 0.3),
                 (838, ting(1760, 0.4), 0.3), (864, creak(1.2, 180), 0.25), (937, scrape(0.6), 0.3), (972, whoosh(0.5), 0.3),
                 (1036, thunk(90, 0.4), 0.5), (1062, whoosh(0.7), 0.4), (1149, ding_cash(), 0.35), (1180, ding_cash(), 0.35),
                 (1245, whoosh(0.7, False), 0.4), (1340, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(470, 590, 15): cue(sfx, F(k), step(), 0.15)   # you walk through the snow
for k in range(765, 776, 2): cue(sfx, F(k), pop(), 0.15)     # bulbs pop on
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
