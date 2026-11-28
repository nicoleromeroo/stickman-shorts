import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=58, stop=F(1241))
sfx = blank(D)
for fr, x, g in [(20, shh(0.8), 0.4), (186, whoosh(0.5), 0.6), (195, whoosh(1.6), 0.3), (330, scrape(1.0), 0.3), (470, pop(), 0.6), (478, pop(), 0.5), (486, pop(), 0.6), (600, slide_down(0.6), 0.4),
                 (700, ting(1760, 0.5), 0.35), (750, whistle(0.8), 0.35), (910, whoosh(0.5), 0.6), (960, rustle(1.0), 0.4), (1041, slide_down(0.7), 0.6), (1098, thunk(100, 0.5), 1.0),
                 (1100, ting(2093, 0.8), 0.5), (1118, whoosh(0.5), 0.6), (1405, thunk(90, 0.4), 0.6), (1439, ting(1568, 0.8), 0.45)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 110, 12): cue(sfx, F(1125 + k), thunk(160, 0.2), 0.35)   # shovels
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
