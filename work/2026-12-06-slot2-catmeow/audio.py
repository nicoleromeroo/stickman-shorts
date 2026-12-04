# Cat meow: cozy score (heart-warming animal story; 6 Dec slot4 used quirky), music stops for the twist line "For you." (f1288). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="cozy", seed=1262, stop=F(1288))
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.4), (18, pop(), 0.35), (34, pop(), 0.35), (82, whoosh(0.5), 0.35), (99, pop(), 0.4), (141, pop(), 0.35),
                 (177, whoosh(0.6), 0.4), (233, ting(1568, 0.8), 0.3), (269, whoosh(0.6), 0.35), (310, pop(), 0.4), (330, thunk(140, 0.3), 0.45),
                 (379, whoosh(0.5), 0.3), (411, shh(0.5), 0.3), (443, ting(2093, 0.6), 0.35), (466, pop(), 0.4), (521, ting(1760, 0.4), 0.3), (542, ting(2349, 0.4), 0.3),
                 (566, pop(), 0.35), (640, whoosh(1.4, False), 0.55), (690, whoosh(0.6), 0.4), (764, ting(2637, 0.5), 0.25), (804, pop(), 0.3), (826, pop(), 0.3),
                 (875, whoosh(0.5), 0.4), (879, pop(), 0.45), (903, thunk(140, 0.3), 0.4), (929, whoosh(0.7), 0.4), (972, shh(0.6), 0.2),
                 (1008, whoosh(0.6), 0.4), (1029, ting(1760, 0.8), 0.4), (1082, pop(), 0.4), (1114, pop(), 0.4), (1124, thunk(300, 0.15), 0.35), (1125, rustle(0.5), 0.3),
                 (1161, whoosh(0.7), 0.4), (1210, pop(), 0.3), (1286, whoosh(0.7, False), 0.4), (1288, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(180, 200, 7): cue(sfx, F(k), step(), 0.15)            # grey cat pads along the wall
for k in range(240, 268, 9): cue(sfx, F(k), ting(4186, 0.08), 0.08)  # a cricket in the silence
for k in range(832, 862, 8): cue(sfx, F(k), step(), 0.15)            # mum walks over
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
