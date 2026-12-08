# Marvel/Sony deal: sly (con-artist/deal swing; not used in the last 4 videos), music stops at the 2009 twist (f1287). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "sly", seed=1291, stop=F(1287), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (143, ting(1568, 0.5), 0.3), (205, ding_cash(), 0.35), (262, whoosh(0.7), 0.45), (283, ting(1319, 0.5), 0.3),
                 (366, pop(), 0.25), (411, whoosh(0.4), 0.3), (425, thunk(110, 0.35), 0.45), (455, creak(0.6, 200), 0.3), (510, slide_down(0.4), 0.25),
                 (535, pop(), 0.35), (619, pop(), 0.35), (652, pop(), 0.35), (683, pop(), 0.35), (727, pop(), 0.4), (773, ding_cash(), 0.4),
                 (826, ting(2093, 0.5), 0.3), (867, whoosh(0.5), 0.3), (958, thunk(90, 0.4), 0.4), (990, scrape(0.5), 0.3), (1088, thunk(120, 0.35), 0.5),
                 (1150, whoosh(0.5), 0.3), (1158, whoosh(0.6, False), 0.3), (1172, pop(), 0.35), (1191, ding_cash(), 0.4),
                 (1284, whoosh(0.8), 0.45), (1293, ting(1568, 0.6), 0.35), (1296, pop(), 0.2), (1301, pop(), 0.2), (1306, pop(), 0.2), (1311, pop(), 0.2),
                 (1318, pop(), 0.25), (1405, thunk(80, 0.5), 0.5), (1407, ding_cash(), 0.45), (1445, whoosh(0.6, False), 0.35), (1460, ting(2637, 1.0), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(867, 920, 15): cue(sfx, F(k), step(), 0.15)
for k in range(1410, 1440, 4): cue(sfx, F(k), rustle(0.2), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
