# First recorded voice: quirky preset (odd science / invention); music stops for the twist ("Almost certainly the inventor. You.").
import sys; sys.path.insert(0, "engine3d"); from sound3d import *
W = sys.argv[1] if len(sys.argv) > 1 else "work/2026-12-06-slot4-firstvoice"
D = Dur(f"{W}/timing.json")
music = score(D, preset="quirky", seed=1206, stop=F(1166))
sfx = blank(D)
cues = [(59, pop(), 0.6), (60, ting(1568, 0.8), 0.4), (111, whoosh(0.6), 0.5), (214, thunk(110, 0.5), 0.8), (215, ting(1318, 0.9), 0.4),
        (286, whoosh(1.0), 0.55), (301, ting(1175, 0.8), 0.4), (331, ting(1568, 0.8), 0.4), (447, whoosh(0.5), 0.4), (471, scrape(0.9), 0.45),
        (520, scrape(0.6), 0.35), (580, creak(0.8, 160), 0.5), (598, thunk(90, 0.4), 0.7), (606, pop(), 0.5), (614, pop(), 0.5),
        (654, whoosh(1.0), 0.55), (689, ting(1318, 1.0), 0.45), (716, ding_cash(), 0.0), (758, ting(1760, 0.9), 0.45), (800, whoosh(0.6), 0.4),
        (825, pop(), 0.6), (865, pop(), 0.5), (914, ting(1318, 0.9), 0.4), (976, pop(), 0.5), (1037, thunk(120, 0.5), 0.85),
        (1065, slide_down(0.8), 0.55), (1110, whoosh(0.6), 0.45), (1141, pop(), 0.7), (1142, ting(1046, 1.0), 0.45),
        (1164, whoosh(1.0), 0.55), (1207, ting(1318, 0.9), 0.35), (1251, pop(), 0.9), (1252, ting(2093, 1.0), 0.55)]
for fr, x, g in cues:
    if g > 0: cue(sfx, F(fr), x, g)
for i in range(5): cue(sfx, F(383 + i * 13), pop(), 0.25)
write(f"{W}/music.wav", norm(music)); write(f"{W}/sfx.wav", norm(sfx))
print("stems written", round(D, 2), "s")
