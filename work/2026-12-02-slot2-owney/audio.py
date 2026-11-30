# Owney: music stops for the twist ("The dog who followed the mail became the mail."), SFX on visual beats. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = score(D, preset="upbeat", seed=2212, stop=F(1199))
sfx = blank(D)
for fr, x, g in [(2, chuff(), 0.4), (20, whistle(0.8), 0.35), (159, whoosh(0.9), 0.6), (244, whoosh(0.5), 0.5), (300, shh(0.6), 0.25), (377, whoosh(0.4), 0.5),
                 (448, thunk(120, 0.3), 0.5), (458, whoosh(0.3), 0.5), (476, thunk(180, 0.2), 0.5), (493, whoosh(0.7), 0.5), (500, whistle(1.0), 0.4),
                 (614, whoosh(0.4), 0.5), (715, slide_down(0.7), 0.35), (760, step(), 0.3), (842, pop(), 0.6), (846, ting(1568, 0.5), 0.35),
                 (889, whoosh(0.8), 0.6), (900, creak(1.2, 90), 0.4), (976, ting(1318, 0.6), 0.35), (1072, ting(1760, 0.6), 0.4), (1105, whoosh(0.9), 0.6),
                 (1110, pop(), 0.5), (1199, whoosh(0.8), 0.5), (1262, ting(2093, 0.8), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(0, 150, 10): cue(sfx, F(4 + k), chuff(), 0.18)
for k in range(0, 110, 12): cue(sfx, F(500 + k), chuff(), 0.18)
for k in range(0, 64, 8): cue(sfx, F(652 + k), ting(1900 + 100 * (k % 3), 0.2), 0.2)
for k in range(0, 36, 3): cue(sfx, F(1036 + k), rustle(0.08), 0.15)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
