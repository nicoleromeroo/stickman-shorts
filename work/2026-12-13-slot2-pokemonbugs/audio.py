# Pokémon / Doctor Bug: quirky (bug catching, a lucky idea; chip was used in the last 4 videos), music stops at the twist line (f1150). Run from the repo root.
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1]
D = Dur(f"{W}/timing.json")
music = pick_music(D, "quirky", seed=1213, stop=F(1150), workdir=W)
sfx = blank(D)
for fr, x, g in [(2, pop(), 0.25), (54, whoosh(0.5), 0.35), (70, whoosh(0.3), 0.25), (88, whoosh(0.3), 0.25), (106, whoosh(0.3), 0.25),
                 (149, whoosh(0.6), 0.3), (212, ting(1568, 0.4), 0.25), (300, pop(), 0.35), (312, ting(1760, 0.3), 0.2),
                 (373, creak(0.8, 90), 0.35), (382, thunk(55, 0.6), 0.55), (431, scrape(0.9), 0.3), (460, thunk(70, 0.4), 0.3),
                 (475, thunk(65, 0.4), 0.3), (490, thunk(60, 0.4), 0.3), (513, slide_down(0.7), 0.3), (579, whoosh(0.5), 0.35),
                 (700, rustle(0.6), 0.15), (781, ting(1319, 0.6), 0.3), (800, ting(1976, 0.5), 0.25), (820, rustle(0.8), 0.2),
                 (904, pop(), 0.3), (965, pop(), 0.3), (1026, thunk(80, 0.4), 0.45), (1027, ting(2093, 0.6), 0.3),
                 (1076, creak(0.4, 220), 0.3), (1080, thunk(90, 0.3), 0.4), (1100, ting(2637, 0.3), 0.25), (1143, whoosh(0.5), 0.35),
                 (1157, ding_cash(), 0.25), (1216, whoosh(0.8), 0.35), (1272, pop(), 0.3)]:
    cue(sfx, F(fr), x, g)
for k in range(900, 1010, 9): cue(sfx, F(k), rustle(0.15), 0.1)    # calendar pages
for k in range(1216, 1310, 14): cue(sfx, F(k), thunk(45, 0.15), 0.08)  # road joints under the wheels
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
