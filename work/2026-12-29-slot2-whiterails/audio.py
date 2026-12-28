# White rails: upbeat (sunny summer work, a trick that pays off; quirky used 28 Dec, tense/sly/dreamy recently), seed 2912.
# Music stops on "Turns out" (f1623); the twist plays over the passing train and a chime. Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "upbeat", seed=2912, stop=F(1623), workdir=W)
sfx = blank(D)
def squish(s=0.18):
    n = lpf(hpf(noise(s), 250), 1600); return n * np.sin(np.pi * tt(s) / s) ** 2
def rumble(s, g=1.0):
    n = lpf(noise(s), 220); return n * np.sin(np.pi * tt(s) / s) ** 2 * g
def squeal(s=1.2):
    t = tt(s); return (np.sin(2 * np.pi * (2400 + 300 * np.sin(t * 30)) * t) * 0.3 + hpf(noise(s), 4000) * 0.4) * np.minimum(1, (s - t) / 0.3)
cues = []
for k in range(0, 230, 22): cues.append((k, squish(), 0.25))                    # roller on the rail
cues += [(130, whoosh(0.4), 0.12), (181, whoosh(0.3), 0.1), (230, whoosh(0.4), 0.12), (332, pop(), 0.2),
         (388, ting(1760, 0.6), 0.15), (420, ting(2093, 0.3), 0.08), (514, rumble(2.4, 1.0), 0.45), (561, whoosh(1.0), 0.4),
         (612, ting(1760, 0.6), 0.15), (640, ting(2349, 0.3), 0.08), (722, ting(1568, 0.6), 0.15), (750, slide_down(0.5), 0.1),
         (801, shh(1.2), 0.2), (861, shh(1.0), 0.2), (913, creak(0.8, 140), 0.3),
         (952, whoosh(0.4), 0.15), (1076, thunk(120, 0.3), 0.35), (1078, shh(0.6), 0.3), (1106, ting(2637, 0.5), 0.12),
         (1156, ting(2093, 0.5), 0.1), (1201, pop(), 0.12),
         (1250, creak(0.6, 160), 0.3), (1275, creak(0.6, 140), 0.35), (1300, thunk(80, 0.3), 0.35), (1330, creak(0.9, 120), 0.4),
         (1368, creak(0.5, 90), 0.4), (1372, thunk(55, 0.7), 0.6), (1373, scrape(0.6), 0.4), (1389, whoosh(0.8, False), 0.2),
         (1442, rumble(2.6, 1.0), 0.4), (1452, squeal(2.2), 0.25), (1522, thunk(70, 0.4), 0.4),
         (1525, rumble(3.2, 1.0), 0.4), (1581, whoosh(0.9), 0.3), (1623, ting(2093, 1.0), 0.15), (1650, ting(2637, 0.8), 0.12),
         (1690, whoosh(0.5, False), 0.1), (1736, ting(1568, 0.8), 0.12)]
for k in range(1430, 1700, 40): cues.append((k, whistle(0.5), 0.05))   # birds
for fr, x, g in cues: cue(sfx, F(fr), x, g)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
