# Brine stripes: festive (winter road, snow; last 4: quirky, upbeat, tense, epic), seed 4171.
# Music stops on "His plow scrapes" (f1150); the peel, her plow and the joke play over wind + SFX. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "festive", seed=4171, stop=F(1150), workdir=W)
sfx = blank(D)
def wind(s, g=1.0, cut=500):
    t = tt(s); n = lpf(noise(s), cut); return n * (0.6 + 0.4 * np.sin(t * 1.3)) * np.minimum(1, t / 1.0) * np.minimum(1, (s - t) / 1.0) * g
def spray(s): t = tt(s); return hpf(noise(s), 2500) * (0.8 + 0.2 * np.sin(t * 17)) * np.minimum(1, t / 0.1) * np.minimum(1, (s - t) / 0.4) * 0.6
def hum(s, hz=55): t = tt(s); return lpf(np.sign(np.sin(2 * np.pi * hz * t)), 300) * 0.25 * np.minimum(1, t / 0.2) * np.minimum(1, (s - t) / 0.4)
def click(): return thunk(220, 0.08)
cues = [(0, spray(4.6), 0.3), (0, hum(10.0), 0.18), (72, whoosh(1.2), 0.18), (169, whoosh(0.8), 0.12), (247, spray(1.8), 0.22),
        (300, whoosh(0.4), 0.12), (340, pop(), 0.12), (366, ting(1760, 0.4), 0.12), (412, whoosh(0.6), 0.1), (520, ting(2637, 0.3), 0.12),
        (556, ting(2093, 0.4), 0.08), (575, ting(2637, 0.4), 0.06),
        (609, whoosh(0.8), 0.2), (611, click(), 0.25), (614, click(), 0.2), (615, click(), 0.2), (617, click(), 0.25),
        (625, wind(8.0, 0.6, 400), 0.15), (675, wind(6.5, 1.0, 600), 0.22), (775, whoosh(0.5), 0.15), (785, hum(2.0, 70), 0.2),
        (790, whoosh(1.0), 0.28), (822, scrape(0.6), 0.2), (845, scrape(0.6), 0.15),
        (874, rustle(0.6), 0.2), (894, rustle(0.6), 0.2), (930, shh(1.0), 0.15), (985, ting(2637, 0.3), 0.15), (996, slide_down(0.7), 0.25), (1016, thunk(140, 0.2), 0.25),
        (1029, whoosh(0.5), 0.12), (1112, scrape(0.5), 0.2), (1130, slide_down(0.6), 0.25),
        (1150, wind(5.5, 0.8, 600), 0.2), (1150, hum(5.5, 48), 0.22), (1152, scrape(1.2), 0.35), (1189, scrape(1.2), 0.4), (1192, thunk(70, 0.5), 0.45),
        (1225, rustle(1.4), 0.2), (1268, ting(1318, 0.6), 0.15),
        (1310, hum(2.5, 60), 0.2), (1316, thunk(90, 0.2), 0.3), (1328, thunk(90, 0.2), 0.3), (1340, thunk(90, 0.2), 0.3), (1362, pop(), 0.15),
        (1387, whoosh(1.0), 0.2), (1400, whistle(1.1), 0.08), (1430, whistle(0.9), 0.06), (1470, slide_down(0.5), 0.12),
        (1550, whoosh(0.4), 0.1), (1578, ting(2093, 0.9), 0.2), (1580, ting(2637, 0.8), 0.12)]
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
