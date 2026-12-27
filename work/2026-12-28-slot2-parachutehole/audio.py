# Parachute with a hole: quirky (odd-looking trick that works; tense/sly/dreamy/synthwave used recently), seed 2812.
# Music stops on his splash (f1386), the last lines play over water and birds. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "quirky", seed=2812, stop=F(1386), workdir=W)
sfx = blank(D)
def wind(s, g):
    n = lpf(hpf(noise(s), 200), 1400); return n * np.sin(np.pi * tt(s) / s) ** 2 * g
def burner(s, g):
    n = lpf(hpf(noise(s), 120), 900); return n * np.minimum(1, tt(s) / 0.08) * np.minimum(1, (s - tt(s)) / 0.2) * g
def splash(s=1.0):
    n = lpf(hpf(noise(s), 300), 5000); return n * env(len(n), 0.002, 0.35)
cues = [(0, whoosh(0.4), 0.15)]
for k in range(26, 110, 8): cues.append((k, scrape(0.12), 0.3))       # scissors snips
cues += [(118, whoosh(0.5), 0.2), (150, burner(1.2, 1.0), 0.35), (186, whoosh(0.8), 0.2), (214, slide_down(0.4), 0.25), (236, pop(), 0.2),
         (300, whoosh(0.3), 0.1), (335, wind(2.0, 1.0), 0.3), (372, whoosh(0.7, False), 0.3), (400, thunk(70, 0.5), 0.5), (401, whoosh(0.5), 0.3),
         (440, thunk(90, 0.4), 0.3), (535, ting(1568, 0.6), 0.15), (654, creak(0.5, 160), 0.3), (675, creak(0.5, 150), 0.3),
         (700, creak(0.7, 140), 0.35), (742, creak(0.7, 130), 0.35), (765, whoosh(0.4), 0.15), (826, splash(0.3), 0.15), (852, splash(0.3), 0.15),
         (876, splash(0.3), 0.15), (903, splash(0.3), 0.15), (922, whoosh(0.4), 0.15), (1043, wind(2.0, 1.0), 0.25), (1106, whoosh(0.6), 0.2),
         (1152, ting(2093, 0.5), 0.12), (1232, creak(0.6, 140), 0.3), (1294, whoosh(0.4), 0.15), (1310, thunk(160, 0.25), 0.4), (1312, rustle(0.8), 0.25),
         (1355, whoosh(0.9, False), 0.3), (1386, splash(1.2), 0.6), (1387, thunk(60, 0.5), 0.4), (1418, splash(0.5), 0.15), (1479, ting(1760, 0.5), 0.15)]
for k in range(1400, 1530, 35): cues.append((k, whistle(0.5), 0.08))   # birds over the lake
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
