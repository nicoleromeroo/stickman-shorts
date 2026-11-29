# Microwave: music stops for the twist ("Its name? The Radarange."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="chip", seed=303, stop=F(1313))
sfx = blank(D)
for fr, x, g in [(4, whoosh(1.0), 0.4), (40, slide_down(0.8), 0.4), (156, whoosh(0.5), 0.6), (160, ting(1318, 0.5), 0.35), (271, whoosh(0.5), 0.5), (275, ting(1760, 0.4), 0.3),
                 (351, whoosh(0.3), 0.5), (414, whoosh(0.3), 0.5), (425, slide_down(1.0), 0.45), (468, whoosh(0.3), 0.4), (566, ting(1568, 0.5), 0.4), (633, whoosh(0.3), 0.5),
                 (714, pop(), 0.9), (797, ting(1318, 0.6), 0.35), (853, thunk(200, 0.15), 0.5), (895, pop(), 0.9), (897, thunk(120, 0.3), 0.8), (947, whoosh(0.6), 0.5),
                 (1052, shh(1.2), 0.4), (1116, whoosh(0.5), 0.6), (1120, ting(1318, 0.5), 0.35), (1239, slide_down(0.6), 0.3), (1313, whoosh(0.4), 0.5), (1353, ding_cash(), 0.6)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 50): cue(sfx, F(716 + k * 1.3 + (k % 3)), pop(), 0.3 if k % 2 else 0.2)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
