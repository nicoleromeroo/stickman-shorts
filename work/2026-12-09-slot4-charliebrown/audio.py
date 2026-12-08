# Charlie Brown special: cozy (swung Rhodes + brushes — fits the jazz story; festive was used on 8 Dec slot2), music stops for the twist (f1250). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "cozy", seed=1209, stop=F(1250), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (124, whoosh(0.5), 0.35), (169, whoosh(0.6), 0.4), (234, ting(1568, 0.5), 0.35), (286, pop(), 0.3),
                 (333, ting(1319, 0.5), 0.3), (357, thunk(140, 0.3), 0.45), (443, rustle(0.6), 0.3), (556, whoosh(0.4), 0.3),
                 (627, thunk(110, 0.35), 0.45), (700, creak(0.6, 200), 0.3), (828, thunk(120, 0.35), 0.5), (873, whoosh(0.8), 0.4),
                 (993, ting(1760, 0.4), 0.3), (1013, ting(2093, 0.6), 0.35), (1082, ting(2637, 0.6), 0.3), (1176, ding_cash(), 0.35),
                 (1201, ting(2349, 0.6), 0.35), (1250, whoosh(0.7, False), 0.4), (1375, ting(2637, 1.0), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(993, 1060, 6): cue(sfx, F(k), pop(), 0.12)   # windows light up
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
