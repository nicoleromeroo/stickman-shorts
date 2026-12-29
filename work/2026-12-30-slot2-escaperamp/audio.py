# Escape ramp: tense (runaway truck, mile-by-mile countdown; upbeat 29 Dec, quirky 28 Dec), seed 3012.
# Music stops on "He swings in" (f1041); the gravel stop and the joke play over SFX only. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "tense", seed=3012, stop=F(1041), workdir=W)
sfx = blank(D)
def rumble(s, g=1.0, cut=220):
    n = lpf(noise(s), cut); return n * np.sin(np.pi * tt(s) / s) ** 2 * g
def crunch(s=0.5):
    n = lpf(hpf(noise(s), 500), 2600); t = tt(s); return n * (0.5 + 0.5 * np.abs(np.sin(t * 40))) * np.sin(np.pi * t / s)
def sizzle(s=1.2): return hpf(noise(s), 5000) * np.sin(np.pi * tt(s) / s) * 0.5
def horn(s=0.6):
    t = tt(s); x = np.sign(np.sin(2 * np.pi * 220 * t)) * 0.3 + np.sign(np.sin(2 * np.pi * 277 * t)) * 0.3; return lpf(x, 1800) * np.minimum(1, (s - t) / 0.1)
def engine(s, f0=60, f1=120):
    t = tt(s); fr = f0 + (f1 - f0) * t / s; return lpf(np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)), 600) * 0.3 * np.sin(np.pi * t / s) ** 0.5
cues = [(0, rumble(7.0, 0.8, 180), 0.35)]
for k in range(5, 215, 24): cues.append((k, crunch(0.4), 0.22))           # dozer pushing gravel
cues += [(91, whoosh(0.5), 0.12), (151, whoosh(0.4), 0.12), (300, engine(3.5, 55, 70), 0.3), (330, horn(0.7), 0.25),
         (395, pop(), 0.12), (428, whoosh(0.5), 0.15), (484, whoosh(0.6), 0.2), (510, thunk(70, 0.5), 0.45), (512, creak(0.6, 120), 0.25),
         (547, whoosh(0.4), 0.12), (590, shh(0.8), 0.12), (632, sizzle(1.6), 0.25), (660, shh(1.0), 0.2),
         (690, whoosh(0.4), 0.15), (719, creak(0.3, 200), 0.2), (733, thunk(90, 0.4), 0.5), (735, step(), 0.4),
         (767, engine(1.6, 70, 140), 0.35), (814, whoosh(0.6), 0.2), (850, sizzle(2.2), 0.35), (860, scrape(0.6), 0.15),
         (918, engine(4.0, 110, 130), 0.3), (976, whoosh(0.5), 0.15), (1041, whoosh(0.9), 0.4), (1050, thunk(60, 0.6), 0.5),
         (1052, crunch(1.0), 0.45), (1077, whistle(0.6), 0.05), (1153, step(), 0.3), (1170, step(), 0.3), (1190, step(), 0.3),
         (1243, crunch(1.2), 0.5), (1250, thunk(70, 0.4), 0.4), (1290, crunch(1.4), 0.5), (1334, crunch(1.4), 0.45),
         (1378, thunk(50, 0.8), 0.6), (1380, rumble(1.0, 1.0, 300), 0.4), (1410, crunch(0.4), 0.2),
         (1452, creak(0.5, 160), 0.25), (1470, step(), 0.35), (1536, engine(2.0, 65, 80), 0.25), (1545, creak(1.4, 90), 0.35),
         (1550, scrape(1.2), 0.25), (1590, whoosh(0.4), 0.1), (1640, ting(2093, 0.8), 0.12)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
