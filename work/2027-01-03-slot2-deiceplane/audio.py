# De-icing: sly (smug rival, sneaky-looking trick; last 4: tense, epic, festive, quirky), seed 7141.
# Music stops on "Ever run a finger over sandpaper?" (f925): the explanation and the payoff play over wind + SFX. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "sly", seed=7141, stop=F(925), workdir=W)
sfx = blank(D)
def env(s, a=0.1, r=0.4): t = tt(s); return np.minimum(1, t / a) * np.minimum(1, (s - t) / r)
def hiss(s, cut=2500): t = tt(s); return hpf(noise(s), cut) * (0.8 + 0.2 * np.sin(t * 17)) * env(s) * 0.6
def wind(s): t = tt(s); return lpf(noise(s), 500) * (0.6 + 0.4 * np.sin(t * 1.3)) * env(s, 0.6, 0.6)
def engine(s, hz=110, up=0.0): t = tt(s); f = hz * (1 + up * t / s); return lpf(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) + 0.5 * noise(s), 700) * 0.3 * env(s, 0.3, 0.4)
def tick(): t = tt(0.05); return hpf(noise(0.05), 3000) * np.exp(-t * 90)
def murmur(s): t = tt(s); return lpf(np.sin(2 * np.pi * 140 * t + 3 * np.sin(2 * np.pi * 3 * t)) * (0.5 + 0.5 * np.sin(t * 7)), 600) * 0.3 * env(s, 0.2, 0.3)
def buzz(s): t = tt(s); return lpf(np.sign(np.sin(2 * np.pi * 95 * t)), 900) * 0.25 * env(s, 0.05, 0.2)
cues = [(0, hiss(8.6, 1800), 0.32), (0, engine(8.6, 60), 0.12), (134, murmur(1.2), 0.25)]
cues += [(173 + 15 * i, tick(), 0.35) for i in range(3)]
cues += [(218, whoosh(0.5), 0.12)] + [(270 + 18 * i, rustle(0.3), 0.18) for i in range(6)]
cues += [(384, pop(), 0.12), (415, whoosh(0.4), 0.1), (471, engine(1.8, 80, 0.3), 0.2), (523, engine(1.7, 120), 0.15), (573, wind(12.0), 0.3),
         (639, whoosh(0.8), 0.15), (683, whoosh(0.5), 0.12), (740, hiss(1.4, 4000), 0.12), (846, ting(2093, 0.5), 0.1),
         (925, scrape(2.6), 0.22), (1012, whoosh(0.6), 0.18), (1061, whoosh(0.5), 0.15), (1130, slide_down(0.8), 0.2),
         (1196, pop(), 0.1), (1225, ting(1318, 0.6), 0.14), (1314, buzz(1.4), 0.3), (1362, engine(1.6, 100), 0.15),
         (1411, engine(1.4, 120, 0.4), 0.32), (1451, engine(2.2, 140, 0.8), 0.35), (1451, whoosh(1.2), 0.2),
         (1518, hiss(2.2, 1800), 0.3), (1540, pop(), 0.12), (1578, ting(2637, 0.6), 0.14)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
