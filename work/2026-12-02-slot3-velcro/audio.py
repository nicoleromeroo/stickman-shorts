# Velcro: music stops for the twist ("So astronauts trust a trick from a messy dog."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="chip", seed=3312, stop=F(1518))
sfx = blank(D)
for fr, x, g in [(16, scrape(0.35), 0.6), (22, pop(), 0.4), (96, whoosh(0.6), 0.5), (100, rustle(0.6), 0.45), (182, whoosh(0.9), 0.6), (247, whoosh(0.5), 0.5),
                 (380, ting(1318, 0.5), 0.35), (432, whoosh(0.5), 0.5), (470, ting(1760, 0.4), 0.3), (502, whoosh(0.7), 0.6), (520, slide_down(0.6), 0.25),
                 (600, ting(2093, 0.6), 0.35), (657, whoosh(0.4), 0.5), (740, scrape(0.3), 0.5), (760, ting(1568, 0.5), 0.35), (810, whoosh(0.4), 0.5),
                 (815, shh(0.5), 0.5), (862, ting(990, 0.3), 0.25), (940, whoosh(0.4), 0.5), (945, ting(1318, 0.6), 0.35), (1045, whoosh(0.4), 0.5),
                 (1047, ting(1760, 0.6), 0.4), (1102, pop(), 0.5), (1177, whoosh(0.4), 0.5), (1296, ting(2093, 0.6), 0.35), (1343, whoosh(0.9), 0.6),
                 (1440, thunk(160, 0.25), 0.6), (1442, scrape(0.25), 0.4), (1518, whoosh(0.8), 0.5), (1585, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 90, 9): cue(sfx, F(960 + k), rustle(0.08), 0.15)
for k in range(0, 160, 12): cue(sfx, F(255 + k), step(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
