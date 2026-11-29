# Popsicle: music stops for the twist ("So the world's most famous ice pop..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="cozy", seed=212, stop=F(1141))
sfx = blank(D)
for fr, x, g in [(3, ting(1760, 0.8), 0.35), (66, pop(), 0.5), (150, whoosh(0.9), 0.5), (220, whoosh(0.8), 0.6), (303, whoosh(0.4), 0.5), (320, rustle(0.4), 0.4),
                 (391, whoosh(0.4), 0.5), (405, thunk(300, 0.15), 0.5), (440, creak(0.8, 220), 0.5), (495, thunk(120, 0.25), 0.6), (514, whoosh(0.6), 0.5),
                 (540, slide_down(1.2), 0.4), (590, shh(1.2), 0.3), (600, ting(2093, 0.6), 0.3), (629, whoosh(0.4), 0.5), (700, ting(1568, 0.5), 0.35),
                 (728, pop(), 0.6), (780, whoosh(0.4), 0.5), (832, ding_cash(), 0.45), (894, whoosh(0.8), 0.6), (930, shh(0.6), 0.3), (1019, ting(1318, 0.6), 0.35),
                 (1040, shh(0.6), 0.4), (1078, pop(), 0.7), (1080, ting(1760, 0.5), 0.4), (1141, whoosh(0.6), 0.5), (1240, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 60, 9): cue(sfx, F(418 + k), step(), 0.35)
for k in range(0, 40, 9): cue(sfx, F(662 + k), step(), 0.35)
for k in range(0, 50, 6): cue(sfx, F(336 + k), scrape(0.12), 0.2)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
