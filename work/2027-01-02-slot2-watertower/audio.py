# Water tower: quirky (odd engineering, deadpan comedy; last 4: upbeat, tense, epic, festive), seed 5309.
# Music stops on "so gravity alone" (f1359): the reveal, the showers and the joke play over water + SFX. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "quirky", seed=5309, stop=F(1359), workdir=W)
sfx = blank(D)
def hum(s, hz=60, g=0.25): t = tt(s); return lpf(np.sign(np.sin(2 * np.pi * hz * t)), 300) * g * np.minimum(1, t / 0.2) * np.minimum(1, (s - t) / 0.4)
def hiss(s, cut=2500): t = tt(s); return hpf(noise(s), cut) * (0.8 + 0.2 * np.sin(t * 17)) * np.minimum(1, t / 0.1) * np.minimum(1, (s - t) / 0.4) * 0.6
def flow(s): t = tt(s); return lpf(noise(s), 900) * (0.7 + 0.3 * np.sin(t * 5)) * np.minimum(1, t / 0.3) * np.minimum(1, (s - t) / 0.4)
def crickets(s):
    t = tt(s); c = np.sin(2 * np.pi * 4200 * t) * (np.sin(2 * np.pi * 18 * t) > 0.3) * (np.sin(2 * np.pi * 0.9 * t) > 0)
    return c * 0.15 * np.minimum(1, t / 0.5) * np.minimum(1, (s - t) / 0.5)
def zap(): t = tt(0.35); return hpf(noise(0.35), 1500) * np.sign(np.sin(2 * np.pi * 90 * t)) * np.exp(-t * 6)
def winddown(s=0.8, hz=70): t = tt(s); f = hz * (1 - 0.8 * t / s); return lpf(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 300) * 0.3 * (1 - t / s)
cues = [(0, flow(5.8), 0.3), (0, hum(8.3), 0.2), (0, crickets(18.0), 0.3), (76, whoosh(0.6), 0.12), (143, whoosh(0.5), 0.1), (150, ting(1318, 0.8), 0.1),
        (174, hum(1.2, 80, 0.35), 0.25), (207, whoosh(0.6), 0.12), (250, whoosh(1.0), 0.22), (286, pop(), 0.1), (300, rustle(0.6), 0.1),
        (350, whoosh(0.4), 0.1), (408, hum(2.6, 50, 0.3), 0.2), (489, pop(), 0.12), (516, ting(2637, 0.4), 0.12),
        (550, ting(2093, 0.5), 0.12), (584, pop(), 0.1), (596, pop(), 0.1), (608, pop(), 0.1), (620, pop(), 0.1),
        (631, hiss(1.7), 0.3), (684, thunk(70, 0.4), 0.35), (686, hum(0.9, 45, 0.4), 0.3), (700, scrape(0.5), 0.2),
        (712, hiss(0.4, 3000), 0.25), (735, hiss(0.3, 3000), 0.2), (760, hiss(0.25, 3000), 0.18), (770, slide_down(0.5), 0.15),
        (793, hiss(1.4), 0.3), (835, flow(2.0), 0.2), (897, ting(2093, 0.5), 0.12), (917, scrape(0.4), 0.15), (961, whoosh(0.5), 0.2), (963, hiss(1.7, 1500), 0.35),
        (1030, zap(), 0.4), (1034, thunk(90, 0.3), 0.35), (1055, winddown(0.8), 0.35), (1079, pop(), 0.1), (1088, hiss(0.2, 1800), 0.25), (1100, hiss(0.15, 1800), 0.2),
        (1126, pop(), 0.12), (1141, whoosh(0.5), 0.12), (1195, flow(1.1), 0.25), (1231, pop(), 0.12), (1245, pop(), 0.1), (1274, thunk(200, 0.1), 0.2),
        (1301, whoosh(1.0), 0.15), (1359, flow(3.6), 0.35), (1362, ting(1318, 0.9), 0.12), (1411, pop(), 0.1),
        (1469, pop(), 0.08), (1498, hiss(1.6), 0.3), (1546, whoosh(0.4), 0.12), (1552, ting(2637, 0.4), 0.1), (1617, pop(), 0.12),
        (1636, whoosh(0.8), 0.15), (1660, ting(2093, 0.9), 0.2), (1662, ting(2637, 0.8), 0.12)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
