# SNOW DAY (Part 5): series preset mystery (fixed for the whole series), seed 1215. Library music stops at
# "and everything goes quiet" (f933); the hummed tune is a synthesized music-box SFX; sting on "Don't shake it too hard" (f1230).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1215, stop=F(933), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, shh(1.2), 0.2), (35, rustle(1.6), 0.35), (70, rustle(1.2), 0.25), (132, whoosh(0.5), 0.35), (252, whoosh(0.5), 0.35),
                 (257, step(), 0.15), (275, step(), 0.15), (295, step(), 0.15), (348, whoosh(0.3), 0.15),
                 (424, pop(), 0.2), (488, whoosh(0.3), 0.2), (534, ting(784, 1.4), 0.25), (595, pop(), 0.25), (646, pop(), 0.25),
                 (704, thunk(60, 0.8), 0.4), (706, creak(1.2, 110), 0.35), (737, whoosh(1.2, True), 0.35), (780, creak(1.4, 90), 0.25),
                 (840, rustle(2.4), 0.4), (900, rustle(1.6), 0.3), (1006, scrape(0.9), 0.25), (1012, whoosh(1.4, False), 0.3),
                 (1090, ting(659, 1.2), 0.2), (1149, whoosh(0.4), 0.2), (1212, pop(), 0.15),
                 (1230, ting(392, 1.8), 0.35), (1230, thunk(70, 0.6), 0.35)]:
    cue(sfx, F(fr), x, g)
# you hum the music-box tune from Part 4 (first phrase, A minor), soft
tune = [(0, 880), (8, 1047), (16, 1319), (24, 1175), (40, 1047), (48, 988), (56, 880), (72, 659), (80, 880), (88, 1047), (96, 988), (112, 880)]
for d, fq in tune: cue(sfx, F(351 + d), musicbox(fq, 0.9), 0.4)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
