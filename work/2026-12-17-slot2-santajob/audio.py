# Santa's job: upbeat (festive blocked by music_check), seed 1218, music stops at the twist "you probably just blinked" (f1401). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "upbeat", seed=1218, stop=F(1401), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, pop(), 0.3), (62, slide_down(0.5), 0.3), (78, pop(), 0.45), (88, whoosh(0.35, False), 0.3), (99, thunk(60, 0.5), 0.6), (100, rustle(0.5), 0.3), (126, whoosh(2.0), 0.4), (180, ting(1976, 0.8), 0.35),
                 (211, thunk(70, 0.5), 0.45), (259, whoosh(0.6), 0.35), (311, ting(1319, 1.0), 0.25), (388, whoosh(0.4), 0.25), (446, ting(1760, 1.0), 0.4), (471, whoosh(0.4), 0.25), (478, pop(), 0.35), (552, pop(), 0.35),
                 (600, whoosh(1.9), 0.5), (652, thunk(90, 0.3), 0.4), (708, whoosh(0.35), 0.25), (755, ting(1568, 0.6), 0.3), (771, whoosh(0.5), 0.3), (790, whoosh(1.2), 0.4), (812, thunk(100, 0.3), 0.5), (829, thunk(70, 0.4), 0.55), (830, ting(2637, 0.5), 0.25), (846, thunk(80, 0.4), 0.45), (862, ding_cash(), 0.3),
                 (894, creak(0.4, 150), 0.25), (907, whoosh(0.8), 0.65), (910, thunk(50, 0.6), 0.5), (936, pop(), 0.35), (1006, whoosh(2.5), 0.45), (1014, pop(), 0.25), (1086, thunk(45, 0.8), 0.7), (1087, shh(0.8), 0.4), (1104, slide_down(0.4), 0.3), (1114, pop(), 0.35),
                 (1137, whoosh(0.3), 0.2), (1168, whoosh(0.6), 0.35), (1185, ting(1568, 1.2), 0.45), (1188, ting(2093, 1.2), 0.35), (1191, ting(2637, 1.2), 0.3), (1218, whoosh(0.5), 0.4), (1276, ting(1976, 0.6), 0.3), (1300, pop(), 0.3), (1315, whoosh(0.25, False), 0.3), (1321, thunk(130, 0.15), 0.3),
                 (1338, pop(), 0.25), (1443, whoosh(0.2, False), 0.3), (1448, thunk(110, 0.25), 0.4), (1449, ting(2093, 1.0), 0.45), (1452, ting(2637, 0.9), 0.3)]:
    cue(sfx, F(fr), x, g)
for k in range(134, 178, 3): cue(sfx, F(k), ting(900 + (k - 134) * 20, 0.1), 0.12)     # homes counter
for k in range(398, 446, 4): cue(sfx, F(k), tick(), 0.45)                              # alarm clock
for k in range(715, 754, 7): cue(sfx, F(k), scrape(0.12), 0.25)                        # chalk
for k in range(1005, 1085, 9): cue(sfx, F(k), shh(0.3), 0.15 + 0.2 * (k - 1005) / 80)  # hot air
for k in range(1224, 1312, 5): cue(sfx, F(k), pop(), 0.22)                             # presents
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
