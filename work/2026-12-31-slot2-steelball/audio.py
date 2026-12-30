# Steel ball: epic (big engineering; tense 30 Dec, upbeat 29 Dec, quirky 28 Dec), seed 3112.
# Music stops on "Her ball starts to swing" (f1084); the swing, pistons and the joke play over wind + SFX. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "epic", seed=3112, stop=F(1084), workdir=W)
sfx = blank(D)
def wind(s, g=1.0, cut=500):
    t = tt(s); n = lpf(noise(s), cut); return n * (0.6 + 0.4 * np.sin(t * 1.3)) * np.minimum(1, t / 1.0) * np.minimum(1, (s - t) / 1.0) * g
def rain(s, g=1.0): t = tt(s); return hpf(noise(s), 2500) * np.minimum(1, t / 0.8) * np.minimum(1, (s - t) / 0.5) * g * 0.6
def thunder(s=2.5): t = tt(s); return lpf(noise(s), 160) * np.exp(-t * 1.3) * (1 - np.exp(-t * 30))
def winch(s=1.8): t = tt(s); return lpf(np.sign(np.sin(2 * np.pi * np.cumsum(40 + 10 * t) / SR)), 500) * 0.3 * np.sin(np.pi * t / s)
def hiss(s=0.7): t = tt(s); return hpf(noise(s), 3500) * np.exp(-t * 3) * (1 - np.exp(-t * 60))
def clink(): return ting(2637, 0.4)
cues = [(0, winch(2.0), 0.3), (0, wind(4.0, 0.4, 300), 0.12), (60, whoosh(0.6), 0.2), (116, thunk(70, 0.6), 0.55), (118, creak(0.6, 140), 0.25),
        (185, whoosh(1.4), 0.3), (246, pop(), 0.1), (318, whoosh(0.3), 0.1), (380, clink(), 0.2), (400, ting(1760, 0.5), 0.12),
        (457, clink(), 0.12), (470, clink(), 0.1), (529, ting(1318, 0.4), 0.1),
        (590, wind(4.0, 1.0, 400), 0.18), (669, shh(0.5), 0.1),
        (711, wind(4.2, 1.0, 650), 0.3), (711, rain(4.2), 0.2), (770, scrape(0.8), 0.25), (800, clink(), 0.2), (812, clink(), 0.18),
        (833, wind(8.4, 1.0, 900), 0.4), (833, rain(8.4), 0.35), (836, thunder(3.0), 0.6), (925, thunder(2.5), 0.5),
        (960, scrape(0.5), 0.18), (975, clink(), 0.15), (1020, whoosh(0.4), 0.12),
        (1084, wind(1.7, 1.0, 900), 0.35), (1084, rain(1.7), 0.3), (1095, whoosh(1.4), 0.35), (1100, thunder(2.0), 0.45),
        (1140, creak(0.8, 180), 0.3), (1170, creak(0.8, 170), 0.28), (1200, creak(0.8, 160), 0.22), (1230, creak(0.8, 150), 0.15),
        (1246, wind(4.5, 0.8, 700), 0.3), (1246, rain(4.5), 0.25), (1280, whoosh(1.0), 0.25), (1335, whoosh(1.0), 0.25),
        (1383, hiss(0.8), 0.35), (1405, thunk(90, 0.4), 0.3), (1420, hiss(0.8), 0.35), (1440, thunk(90, 0.4), 0.3),
        (1451, whoosh(1.4), 0.3), (1451, wind(4.0, 0.6, 600), 0.2), (1516, ting(1568, 0.5), 0.08),
        (1573, wind(2.5, 0.7, 700), 0.2), (1580, scrape(1.6), 0.35), (1612, slide_down(0.8), 0.3), (1640, thunk(80, 0.3), 0.3),
        (1650, ting(2093, 0.9), 0.2), (1690, ting(2637, 0.8), 0.12)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
