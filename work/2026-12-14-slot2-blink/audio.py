# What If You Never Blinked Again?: lofi (bed at night, phone, chill everyday science; not used in the last 4 videos), music stops at the twist line (f1393). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "lofi", seed=1214, stop=F(1393), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (62, pop(), 0.25), (105, pop(), 0.3), (158, whoosh(0.5), 0.3), (161, ting(1568, 0.4), 0.2),
                 (286, shh(0.4), 0.2), (292, ting(1976, 0.4), 0.3), (309, whoosh(0.5), 0.35), (314, scrape(0.9), 0.2),
                 (366, slide_down(0.4), 0.3), (376, ting(2093, 0.5), 0.3), (408, slide_down(0.4), 0.25), (420, ting(2349, 0.4), 0.25),
                 (438, whoosh(0.5), 0.35), (445, pop(), 0.3), (549, pop(), 0.3), (552, whoosh(1.8), 0.15), (622, pop(), 0.25), (708, pop(), 0.3),
                 (778, whoosh(0.5), 0.35), (786, ting(1319, 0.4), 0.25), (826, ting(1760, 0.4), 0.25), (893, whoosh(0.5), 0.35),
                 (912, thunk(60, 0.2), 0.2), (948, thunk(60, 0.2), 0.2), (980, whoosh(0.5), 0.35), (1050, creak(0.3, 180), 0.3), (1052, thunk(70, 0.3), 0.45),
                 (1068, creak(0.25, 220), 0.25), (1080, thunk(70, 0.3), 0.4), (1096, creak(0.25, 220), 0.25), (1126, shh(0.6), 0.3),
                 (1176, whoosh(0.5), 0.35), (1212, pop(), 0.3), (1297, pop(), 0.3), (1395, whoosh(0.8), 0.3), (1437, pop(), 0.3), (1463, ting(2637, 0.4), 0.3)]:
    cue(sfx, F(fr), x, g)
for b in [452, 470, 489, 509, 528] + list(range(562, 613, 10)) + [1235, 1330]: cue(sfx, F(b), pop(), 0.12)  # blink pops
for k in range(552, 612, 4): cue(sfx, F(k), ting(3136, 0.05), 0.06)  # clock ticking fast
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
