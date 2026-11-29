# Tama: music stops for the twist ("And after she died..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="chip", seed=533, stop=F(1268))
sfx = blank(D)
for fr, x, g in [(4, whoosh(0.9), 0.4), (60, rustle(0.8), 0.3), (127, whoosh(0.5), 0.5), (132, ting(1568, 0.6), 0.35), (198, whoosh(0.6), 0.5), (247, chuff(), 0.5),
                 (255, chuff(), 0.4), (263, chuff(), 0.3), (288, slide_down(0.6), 0.4), (342, whoosh(0.6), 0.6), (345, ting(1318, 0.5), 0.3), (468, pop(), 0.7),
                 (472, ting(1760, 0.6), 0.4), (523, whoosh(0.4), 0.5), (596, pop(), 0.6), (600, ding_cash(), 0.4), (685, whoosh(0.5), 0.5), (690, chuff(), 0.5),
                 (700, chuff(), 0.4), (716, whistle(0.6), 0.4), (745, whoosh(0.4), 0.5), (750, ting(1318, 0.6), 0.35), (856, ting(2093, 0.6), 0.45), (858, pop(), 0.5),
                 (924, whoosh(0.4), 0.5), (945, ding_cash(), 0.5), (1058, whoosh(0.5), 0.5), (1161, whoosh(0.8), 0.6), (1268, whoosh(0.8), 0.5), (1290, ting(1568, 1.4), 0.4),
                 (1350, ting(2093, 1.0), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in (1092, 1124): cue(sfx, F(k), pop(), 0.5); cue(sfx, F(k + 4), ting(1318 + (k - 1092) * 8, 0.3), 0.3)
for k in range(0, 100, 13): cue(sfx, F(748 + k), shh(0.12), 0.25)
for k in range(0, 40, 8): cue(sfx, F(720 + k), step(), 0.35)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
