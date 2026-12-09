# Dune / beach grass: epic (desert blockbuster + 1950s expedition feel; not used in the last 4 videos), music stops at the twist (f1343). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "epic", seed=1012, stop=F(1343), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (124, pop(), 0.35), (127, rustle(0.4), 0.3), (158, whoosh(0.8), 0.45), (164, ting(1319, 0.5), 0.3),
                 (238, ting(1568, 0.4), 0.25), (320, whoosh(0.6), 0.35), (363, ting(1175, 0.5), 0.3), (420, whoosh(0.5), 0.35),
                 (440, slide_down(0.5), 0.3), (453, thunk(90, 0.4), 0.4), (468, slide_down(0.4), 0.3), (479, thunk(100, 0.4), 0.4),
                 (497, slide_down(0.6), 0.35), (515, thunk(70, 0.5), 0.5), (545, whoosh(0.5), 0.35),
                 (587, pop(), 0.3), (594, pop(), 0.25), (601, pop(), 0.25), (608, pop(), 0.25), (615, pop(), 0.25), (622, pop(), 0.25), (629, pop(), 0.25), (636, pop(), 0.25), (643, pop(), 0.25),
                 (677, whoosh(0.7), 0.4), (757, thunk(120, 0.4), 0.55), (759, scrape(0.3), 0.25), (787, whoosh(0.4), 0.3), (800, pop(), 0.3), (858, rustle(0.5), 0.25),
                 (889, whoosh(0.4), 0.3), (963, ting(2093, 0.6), 0.35), (1021, whoosh(0.4), 0.3), (1104, pop(), 0.3),
                 (1171, thunk(90, 0.4), 0.45), (1209, whoosh(0.8), 0.45), (1222, pop(), 0.3), (1277, ding_cash(), 0.45), (1279, thunk(80, 0.4), 0.35),
                 (1340, whoosh(0.7), 0.4), (1446, pop(), 0.35), (1449, rustle(0.4), 0.3)]:
    cue(sfx, F(fr), x, g)
for k in range(700, 757, 6): cue(sfx, F(k), ting(3000 + (k % 3) * 200, 0.05), 0.08)   # typewriter clicks
for k in range(900, 1015, 6): cue(sfx, F(k), ting(3000 + (k % 3) * 200, 0.05), 0.08)
for k in range(1156, 1200, 2): cue(sfx, F(k), rustle(0.15), 0.08)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
