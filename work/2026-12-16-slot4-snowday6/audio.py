# SNOW DAY (Part 6, finale): series preset mystery (fixed for the whole series), seed 1216. Library music stops at
# "And inside," (f1286); the Part 4/5 music-box tune returns as a soft synthesized SFX when Juno waves (f1342).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1216, stop=F(1286), workdir=W)
sfx = blank(D)
for fr, x, g in [(1, rustle(1.4), 0.35), (44, rustle(1.8), 0.45), (46, scrape(0.8), 0.25), (72, whoosh(1.0, True), 0.35), (82, ting(784, 1.8), 0.25),
                 (138, whoosh(0.5), 0.3), (270, whoosh(0.5), 0.3), (312, creak(1.6, 90), 0.4), (313, thunk(55, 0.8), 0.35), (330, whoosh(1.0, True), 0.25),
                 (390, pop(), 0.3), (438, whoosh(0.3), 0.15), (505, whoosh(1.6, False), 0.3), (600, ting(659, 1.2), 0.15),
                 (696, pop(), 0.25), (753, pop(), 0.25), (821, thunk(60, 0.6), 0.3), (866, ting(523, 1.8), 0.35), (902, ting(1047, 1.4), 0.2),
                 (958, whoosh(1.2, True), 0.35), (984, whoosh(1.2, True), 0.4), (1020, rustle(0.6), 0.3), (1140, ting(880, 1.2), 0.3),
                 (1192, whoosh(0.5), 0.15), (1210, ting(1319, 1.4), 0.15), (1286, whoosh(0.8, False), 0.2)]:
    cue(sfx, F(fr), x, g)
for d in (0, 5, 10, 18, 23): cue(sfx, F(1096 + d), thunk(140, 0.12), 0.22)   # phone buzz
for d, fq in [(0, 880), (8, 1047), (16, 1319), (24, 1175), (40, 1047), (48, 988)]: cue(sfx, F(1342 + d), musicbox(fq, 0.9), 0.4)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
