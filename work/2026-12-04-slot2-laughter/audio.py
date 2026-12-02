# Laughter epidemic: mystery preset (unexplained event); music stops for the twist ("Like that laugh almost jumped to you.").
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1] if len(sys.argv) > 1 else "work/2026-12-04-slot2-laughter"
D = Dur(f"{W}/timing.json")
music = score(D, preset="mystery", seed=23, stop=F(1331))
sfx = blank(D)
cues = [(121, pop(), 0.7), (122, ting(1568, 0.8), 0.45), (190, ting(1760, 0.8), 0.4), (286, whoosh(0.5), 0.5), (296, whoosh(1.0), 0.55),
        (409, ting(1318, 1.0), 0.5), (473, pop(), 0.45), (479, pop(), 0.4), (533, pop(), 0.45), (538, pop(), 0.45), (585, pop(), 0.7), (586, ting(1568, 0.8), 0.4),
        (612, whoosh(1.4), 0.45), (624, ting(1760, 0.9), 0.4), (712, shh(0.6), 0.35), (762, slide_down(0.7), 0.5), (846, pop(), 0.5), (851, pop(), 0.45), (856, pop(), 0.45),
        (886, creak(0.9, 160), 0.55), (899, thunk(80, 0.6), 0.95), (1006, ting(1318, 0.9), 0.4), (1086, thunk(110, 0.5), 0.9), (1138, thunk(140, 0.4), 0.8),
        (1139, scrape(0.4), 0.4), (1170, thunk(140, 0.4), 0.8), (1171, scrape(0.4), 0.4), (1206, shh(0.5), 0.4), (1244, ting(1175, 0.9), 0.35),
        (1328, whoosh(1.2), 0.5), (1372, whoosh(0.8), 0.6), (1397, pop(), 0.9), (1398, ting(2093, 1.0), 0.55)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
for i in range(8): cue(sfx, F(i * 15 + (i % 2) * 4 + 2), pop(), 0.3)
for k in range(6): cue(sfx, F(249 + k * 9), shh(0.2), 0.45)
for k in range(10): cue(sfx, F(616 + (k * 13) % 80), pop(), 0.3)
for k in range(5): cue(sfx, F(936 + k * 15.8), step(), 0.6)
for i in range(14): cue(sfx, F(1012 + i * 3), pop(), 0.22)
for i in range(14): cue(sfx, F(1085 + i * 1.6), pop(), 0.32)
for k in range(5): cue(sfx, F(1251 + k * 12), pop(), 0.45); cue(sfx, F(1251 + k * 12), whoosh(0.3), 0.3)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
