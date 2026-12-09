# Bad Bunny / grocery bagger: funky (music trend; not used in the last 4 videos), music stops at the twist line (f1110). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "funky", seed=1210, stop=F(1110), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.3), (64, ting(1568, 0.5), 0.3), (150, pop(), 0.3), (186, whoosh(0.7), 0.45), (190, ting(1319, 0.5), 0.3),
                 (334, whoosh(0.4), 0.3), (334, pop(), 0.25), (356, rustle(0.3), 0.2), (378, pop(), 0.25), (400, rustle(0.3), 0.2), (422, ting(2093, 0.4), 0.3),
                 (458, whoosh(0.4), 0.3), (496, slide_down(0.4), 0.15), (541, ding_cash(), 0.35), (566, whoosh(0.7), 0.4), (621, pop(), 0.3),
                 (668, whoosh(0.4), 0.3), (706, ding_cash(), 0.45), (749, whoosh(0.4), 0.3), (780, pop(), 0.3), (798, thunk(110, 0.35), 0.45), (800, ting(1760, 0.5), 0.3),
                 (831, whoosh(0.8), 0.45), (851, pop(), 0.35), (926, thunk(80, 0.5), 0.5), (928, ding_cash(), 0.4),
                 (998, pop(), 0.3), (1014, pop(), 0.3), (1030, pop(), 0.3), (1053, pop(), 0.3), (1069, thunk(90, 0.4), 0.45), (1072, ting(2093, 0.6), 0.35),
                 (1108, whoosh(0.7), 0.4), (1132, rustle(0.3), 0.2), (1154, rustle(0.3), 0.2), (1195, whoosh(0.5, False), 0.3), (1215, ting(2637, 1.0), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(749, 790, 15): cue(sfx, F(k), step(), 0.15)
for k in range(196, 300, 16): cue(sfx, F(k), step(), 0.12)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
