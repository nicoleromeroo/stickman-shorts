# SNOW DAY (Part 4): series preset mystery (fixed for the whole series), seed 1214. Library music stops when the
# music-box tune starts (f1124); the tune itself is a synthesized music-box SFX, then a sting on "Who are you?" (f1336).
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "mystery", seed=1214, stop=F(1124), workdir=W)
sfx = blank(D)
for fr in range(0, 104, 8): cue(sfx, F(fr), tick(), 0.35)
for fr in range(112, 255, 16): cue(sfx, F(fr), tick(), 0.15)
for fr, x, g in [(2, shh(1.2), 0.2), (108, whoosh(0.5), 0.35), (180, scrape(0.5), 0.2), (260, whoosh(0.5), 0.35),
                 (280, rustle(1.8), 0.3), (337, creak(0.9, 160), 0.35), (345, thunk(80, 0.4), 0.3), (367, whoosh(0.5), 0.3),
                 (465, thunk(60, 0.8), 0.3), (483, creak(1.2, 120), 0.25), (588, whoosh(0.8, False), 0.25), (633, ting(659, 1.2), 0.25),
                 (750, shh(1.0), 0.15), (865, ting(523, 1.4), 0.25), (936, pop(), 0.25), (975, pop(), 0.25),
                 (1027, whoosh(0.5), 0.3), (1060, creak(1.4, 140), 0.4), (1229, whoosh(0.4), 0.25),
                 (1336, ting(392, 1.8), 0.35), (1336, thunk(70, 0.6), 0.35)]:
    cue(sfx, F(fr), x, g)
for k in range(400, 444, 9): cue(sfx, F(k), step(), 0.15)
for k in range(465, 1124, 30): cue(sfx, F(k), tick(), 0.12)  # gears
# the music-box tune (simple, slightly eerie: A minor), 1124 -> ~1330, then one last slow note
tune = [(0, 880), (8, 1047), (16, 1319), (24, 1175), (40, 1047), (48, 988), (56, 880), (72, 659), (80, 880), (88, 1047), (96, 988),
        (112, 880), (120, 831), (128, 880), (144, 1319), (152, 1175), (160, 1047), (176, 988), (184, 880), (200, 659)]
for d, fq in tune: cue(sfx, F(1124 + d), musicbox(fq, 0.9), 0.55)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
