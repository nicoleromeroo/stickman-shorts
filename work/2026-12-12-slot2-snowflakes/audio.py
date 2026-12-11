# Snowflakes myth-flip: quirky (odd science; festive was used in the last 4 videos), music stops at the twist line "Unless it's boring" (f1365). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "quirky", seed=1212, stop=F(1365), workdir=W)
sfx = blank(D)
for fr, x, g in [(4, shh(0.4), 0.12), (50, whoosh(0.4), 0.3), (64, pop(), 0.3), (86, pop(), 0.3), (118, whoosh(0.5), 0.35), (121, ting(1319, 0.5), 0.25),
                 (186, whoosh(0.4), 0.3), (279, pop(), 0.35), (287, pop(), 0.35), (323, ting(1760, 0.6), 0.3), (358, whoosh(0.5), 0.35),
                 (441, pop(), 0.3), (478, pop(), 0.3), (492, ting(2093, 0.3), 0.15), (544, whoosh(0.5), 0.35), (547, pop(), 0.3), (555, pop(), 0.3),
                 (577, ting(2637, 0.6), 0.25), (583, ting(2349, 0.6), 0.25), (696, whoosh(0.6), 0.35), (716, pop(), 0.3), (767, ting(1568, 0.4), 0.2),
                 (818, pop(), 0.3), (843, ting(1760, 0.5), 0.3), (877, whoosh(0.5), 0.3), (911, rustle(0.6), 0.15), (992, pop(), 0.3), (1041, pop(), 0.3),
                 (1049, ting(2093, 0.4), 0.25), (1078, whoosh(0.6), 0.35), (1188, slide_down(0.6), 0.3), (1267, whoosh(0.4), 0.3), (1325, ting(2637, 0.7), 0.25),
                 (1364, whoosh(0.4), 0.3), (1386, thunk(110, 0.3), 0.35), (1456, thunk(120, 0.3), 0.35), (1458, ting(1319, 0.9), 0.3)]:
    cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
