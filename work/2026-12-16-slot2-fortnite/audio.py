# Fortnite's free mode: hype (games, a launch that explodes; chip was used in the last 4 videos), music stops at the twist line (f1078). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "hype", seed=1216, stop=F(1078), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, pop(), 0.3), (78, whoosh(0.4), 0.3), (106, thunk(90, 0.3), 0.4), (141, thunk(110, 0.3), 0.45), (142, ting(1568, 0.5), 0.2), (170, whoosh(0.5), 0.4),
                 (183, pop(), 0.3), (239, whoosh(0.35), 0.25), (286, whoosh(0.35), 0.2), (386, thunk(80, 0.4), 0.5), (388, ding_cash(), 0.3),
                 (446, whoosh(0.35), 0.25), (466, pop(), 0.35), (498, creak(0.4, 200), 0.3), (528, ting(1760, 0.5), 0.2), (546, slide_down(0.5), 0.25), (561, thunk(85, 0.4), 0.45), (580, thunk(120, 0.25), 0.35),
                 (659, whoosh(0.35), 0.25), (664, pop(), 0.3), (688, whoosh(0.4), 0.35), (752, whoosh(0.2), 0.25), (758, ting(1976, 0.8), 0.35), (758, thunk(90, 0.3), 0.35),
                 (792, pop(), 0.3), (844, pop(), 0.25), (893, pop(), 0.3), (929, whoosh(0.7), 0.4), (966, thunk(60, 0.5), 0.5), (967, ting(2093, 0.8), 0.35),
                 (997, pop(), 0.25), (1007, pop(), 0.4), (1025, pop(), 0.45), (1043, pop(), 0.5), (1047, whoosh(0.5, False), 0.35), (1066, thunk(50, 0.6), 0.6), (1068, rustle(0.4), 0.25),
                 (1085, creak(0.5, 130), 0.15), (1140, creak(0.7, 110), 0.35), (1156, shh(0.4), 0.2), (1204, whoosh(0.4), 0.3), (1216, pop(), 0.35), (1222, slide_down(0.4), 0.15)]:
    cue(sfx, F(fr), x, g)
for i in range(8): cue(sfx, F(316 + i * 5), thunk(150 + 15 * i, 0.15), 0.3)      # fort pieces click in
for i in range(14): cue(sfx, F(600 + i * 4), thunk(120 + 8 * i, 0.12), 0.28)     # one pizza box per day
for i in range(6): cue(sfx, F(800 + i * 10), rustle(0.2), 0.22)                   # calendar pages
for k in range(935, 965, 3): cue(sfx, F(k), ting(900 + (k - 935) * 25, 0.1), 0.12)  # counter
for k in range(1160, 1200, 5): cue(sfx, F(k), shh(0.08), 0.1)                     # moth wings
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
