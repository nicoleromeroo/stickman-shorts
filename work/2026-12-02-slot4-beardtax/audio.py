# Beard tax: music stops for the twist ("So men paid to carry an insult..."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="sly", seed=1202, stop=F(1186))
sfx = blank(D)
for fr, x, g in [(4, whoosh(0.8), 0.4), (30, scrape(0.3), 0.4), (60, scrape(0.3), 0.35), (129, whoosh(0.9), 0.6), (215, step(), 0.3), (268, ting(990, 0.4), 0.3),
                 (322, whoosh(0.5), 0.5), (362, scrape(0.25), 0.4), (386, pop(), 0.7), (387, shh(0.4), 0.5), (395, thunk(160, 0.2), 0.4),
                 (459, whoosh(0.5), 0.5), (468, thunk(90, 0.3), 0.6), (482, ting(1318, 0.4), 0.3), (605, whoosh(0.4), 0.5), (612, ting(1318, 0.6), 0.35),
                 (733, whoosh(0.5), 0.5), (738, ding_cash(), 0.6), (770, ting(1760, 0.5), 0.35), (799, whoosh(0.4), 0.5), (872, ding_cash(), 0.45),
                 (909, whoosh(0.6), 0.6), (925, ting(1568, 0.5), 0.3), (958, ting(2093, 0.6), 0.3), (1022, whoosh(0.5), 0.5), (1031, ting(1318, 0.5), 0.35),
                 (1048, ting(2093, 0.6), 0.3), (1093, whoosh(0.4), 0.5), (1110, slide_down(0.5), 0.3), (1186, whoosh(0.8), 0.5), (1226, rustle(0.4), 0.4), (1270, ting(2093, 0.9), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 50, 8): cue(sfx, F(215 + k), step(), 0.3)
for k in range(0, 60, 7): cue(sfx, F(740 + k), ting(1800 + 120 * (k % 3), 0.15), 0.15)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
