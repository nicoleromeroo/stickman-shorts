# First word: synthwave (retro computers, not used in the last 4 videos), seed 1219b, music stops at the twist "And you panic..." (f1242). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "synthwave", seed=2191, stop=F(1242), workdir=W)
sfx = blank(D)
for fr, x, g in [(0, whoosh(0.4), 0.3), (87, whoosh(0.3), 0.3), (152, ding_cash(), 0.35), (196, ting(1568, 0.8), 0.35), (200, pop(), 0.35),
                 (229, thunk(50, 0.6), 0.8), (231, scrape(0.4), 0.45), (236, thunk(70, 0.3), 0.5), (288, whoosh(0.5), 0.3), (364, whoosh(0.9, False), 0.45),
                 (370, ting(1319, 1.0), 0.3), (515, whoosh(0.7), 0.35), (560, ting(1760, 0.5), 0.3), (600, ting(2093, 0.9), 0.4), (670, pop(), 0.4), (714, ting(1568, 0.7), 0.3),
                 (781, whoosh(0.3), 0.25), (784, thunk(160, 0.15), 0.5), (788, whoosh(0.4), 0.3), (834, ting(1976, 0.7), 0.45), (835, pop(), 0.3),
                 (868, whoosh(0.3), 0.25), (870, thunk(160, 0.15), 0.5), (874, whoosh(0.4), 0.3), (926, ting(2349, 0.7), 0.45),
                 (934, whoosh(0.3), 0.25), (936, thunk(160, 0.15), 0.5), (940, whoosh(0.4), 0.3),
                 (986, whoosh(0.3), 0.3), (990, creak(0.4, 160), 0.4), (993, thunk(45, 0.9), 0.9), (994, scrape(0.5), 0.45), (998, slide_down(0.7), 0.4), (1005, thunk(80, 0.3), 0.4),
                 (1025, whoosh(0.7), 0.35), (1153, ting(1319, 1.2), 0.45), (1155, thunk(90, 0.3), 0.4), (1185, whoosh(0.4), 0.3), (1222, ding_cash(), 0.35),
                 (1241, whoosh(0.6), 0.4), (1290, slide_down(0.6), 0.45), (1312, ting(2093, 0.9), 0.4)]:
    cue(sfx, F(fr), x, g)
for k in range(96, 152, 4): cue(sfx, F(k), pop(), 0.12)               # view counter
for k in range(1190, 1236, 3): cue(sfx, F(k), ting(2600, 0.15), 0.12)  # clock spinning
for k in range(1250, 1300, 6): cue(sfx, F(k), rustle(0.2), 0.25)       # shaking the router
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
