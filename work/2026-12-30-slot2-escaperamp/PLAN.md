# Escape ramp — 30 Dec slot2, LANE video (N15)
Title idea: `He Built a Road That Ends in Gravel 🚚 #shorts` (29 Dec was "Painting…" → different first word ✔)
Hero: road builder ~60, East-Asian man, grey moustache, yellow hard hat, green work jacket, bulldozer. Rival: trucker ~35, ginger beard, red cap, checked shirt, big blue truck with a timber/steel load.
World: dry red-rock mountain pass (desert canyon, pine trees, snow on far peaks), two-lane highway winding down, the escape lane branching off uphill into a long bed of pale round gravel with yellow/red signs "RUNAWAY TRUCK RAMP"-style (generic text "ESCAPE RAMP"), barrels at the end. Main colour: red rock + turquoise sky (new).
Star: the gravel bed (particles spray like water, wheels sink in steps) and the truck's brake drums (glow dull red → orange, smoke).
Per line: 1 bulldozer pushing gravel up a lane that ends nowhere · 2 aerial: highway vs lane · 3 empty lane, sign · 4 truck passes, window · 5 joke · 6 truck cruising down · 7 full trailer, suspension squats · 8–10 mile markers 1/3/5, drum glow and smoke grow · 11 brake drum insert glowing · 12 bend + ramp · 13 swing in · 14 beach feet in sand · 15–16 wheels sink, gravel spray · 17 driver climbs out · 18 tow truck · 19 builder + rival, "nowhere".

## Built 29 Dec (15:40 run) — 1681 frames, 56.0 s (voice tightened 70.0 → 56.0 s), captions on, NOT queued
Sets: **pass** (origin, a group tilted to an 8 % downgrade; story coords are hill-local, `H()` converts): two-lane highway along −z with yellow centre
line, white edges, guardrail, a sharp LEFT bend at z −500 (arc R 46, chevrons), and straight ahead the **escape ramp**: pale round-gravel bed rising +14 %
to an end mound (round gravel heaps + barrels) at z −675, concrete kerbs, a service road with tow anchors at x 10.5, an earth embankment around it.
Red-rock mesas (3-tier, cap layer), pines, snow peaks far away, signs (8 % grade with truck, MILE 1/3/5, ESCAPE RAMP / TRUCKS ONLY).
Movables: blue long-nose truck (open side windows, exhaust stack, flatbed, 6 logs + yellow straps when loaded, 10 wheels with brake drums that glow
dull red → orange → yellow via `glow`), yellow bulldozer with a gravel wave in front of its blade + gravel spray cards, red tow truck with boom + cable.
**beach** (x 3000): sand, sea, foam, umbrella, towel, ball; the runner sinks into the sand (card below the sand surface) with sand puffs.
**cab** (x −3000): floor, dash, side wall, seat, brake pedal (hinged), work-boot card stomping, speedometer (needle 58 → 82 mph).
New light preset `canyon` in engine3d/core.js (turquoise sky, warm sun).
Trucker drives on the right side of the cab (generic cartoon truck, so he can lean out towards the ramp).

| shot | frames | words | what |
|---|---|---|---|
| A1 | 0–45 | He's building a road | FRAME 0: high from beside the end mound: highway → gravel lane → dozer pushing a gravel wave → pile + barrels |
| A2 | 46–90 | that ends in a pile of gravel | high wide from the mound down the lane to the highway |
| B1 | 91–150 | It leaves a mountain highway | aerial: highway, bend left, ramp straight on |
| B2 | 151–219 | and climbs into loose stones | low beside the dozer blade, gravel |
| C | 220–299 | A road no car is ever meant to use | builder by the ESCAPE RAMP / TRUCKS ONLY sign, proud |
| D1/D2 | 300–427 | A trucker rolls past and laughs. Nice road to nowhere! | over the builder's shoulder, empty truck coming; trucker leaning out laughing |
| E1 | 428–483 | He takes this hill every week | empty truck rounds the bend easily, waves |
| F | 484–546 | But today, his trailer is full | flash; dolly along the logs, trailer squats (kick 510) |
| G1/G2 | 547–631 | First mile. His brakes smell hot | MILE 1 sign, truck at camera; trucker sniffing, wisps |
| H1/H2 | 632–689 | Third mile. They're smoking | drum glow insert (MILE 3 in the background); side track, smoke from all wheels |
| I1–I3 | 690–813 | Fifth mile. He stamps on the pedal. The truck speeds up | MILE 5 low front; boot stomps the pedal (kick 733); speedometer climbs into red |
| J1/J2 | 814–917 | On a long hill, brakes can overheat and fail | aerial, smoke trail down the long hill; drum macro glowing yellow, sparks |
| K1/K2 | 918–1040 | Ahead, a sharp bend. Beside it, the road to nowhere | over-the-hood POV: chevrons left; turn to the ramp, builder shocked |
| L | 1041–1076 | He swings in | wide at the mouth, truck swings into the gravel (kick 1050), spray |
| M1/M2 | 1077–1242 | Ever run through deep sand at the beach? Every step sinks… | runner on the beach; feet sink, she slows |
| N1/N2 | 1243–1333 | His wheels sink, and the gravel grabs them | wheel-level ploughing with spray; side track |
| O1/O2 | 1334–1451 | The truck slows. Stops, buried to the axles | truck at camera slowing; stop kick 1378, push down to the buried wheels |
| P1/P2 | 1452–1535 | He climbs out, shaking, without a scratch | shaking with shake lines; relief, pats his face |
| Q | 1536–1587 | A tow truck pulls him out | tow truck on the service road, cable, truck slides back 6 m |
| R1/R2 | 1588–1680 | And for once, he's happy he went nowhere | trucker + builder; MCU trucker grin, arm up; end card last 24 f |
Music (for the 20:40 run): last used upbeat (29 Dec), quirky (28 Dec). Suggest `tense` (runaway / countdown) or `epic` (big engineering); run music_check.py.
Stop the music at "He swings in" (f1041) or at "Stops" (f1374).
SFX: dozer rumble + gravel crunch (A/B), truck horn/engine pass (D1), laugh, log thud (F 510), hiss/sizzle (H1, J2), stomp + clunk (733), engine rising (I3),
whoosh (L), gravel crunch rolling (N/O), thud (1378), chain clank (Q), small ding (R2).

## What still looks weak (for the 20:40 run — fix these first)
1. **Frame 0 / A1** reads as "a lane that ends in a gravel pile" (highway, lane, dozer, mound, barrels), but the dozer is small mid-frame and the mound's
   stretched pebble texture is blurry in the foreground; a big cloud fills the top third. Try a slightly lower camera / tilt down so the dozer is bigger
   and less sky shows; maybe the dozer half-way up the heap.
2. **B2 (151–219)**: side of the dozer too close, blocky yellow boxes, reads as abstract. Pull back or show the blade pushing stones over the kerb.
3. **M1/M2 beach**: plain (sand + sky), runner small in M1; the "sinks and drags you back" needs a clearer feet-sinking close-up (footprints / sand over the shoes).
4. **I2 pedal**: boot + pedal read, but the cab is dark and plain; O1 truck still a bit far; Q cable thin, tow truck small in the corner.
5. **D1**: builder sits in the lower half, truck small far away; the joke moment (D2) is fine.
6. Mesas are box-like stacked frustums (OK but simple); ramp embankment shows a hard dark edge line at the far end in A1.
7. Not done: audio.py, full render, QA, meta.json (title idea "He Built a Road That Ends in Gravel 🚚 #shorts"; description must say ramps are built by highway
   departments, most trucks get down mountains safely with low gears / engine brakes, the ramp is an emergency backup; sources ADOT, Wikipedia, Mental Floss), queue.

## 20:40 run (29 Dec) — improved, rendered, queued
Weakest 3 fixed: (1) frame 0 / A1: camera moved low behind the end of the lane, the dozer pushing its gravel wave is now big, with the lane running back to the highway;
(2) B2: abstract yellow boxes → front-on low shot of the blade pushing stones uphill; (3) J2: unreadable orange octagon macro → wider wheel shot, glowing drums + sparks + smoke under the logs.
Music: tense ("Unholy Knight"), stops at "He swings in" (f1041). Final 55.98 s, −15.1 LUFS, no freezes. Queued video-20261230-slot2 for 30 Dec 16:00.
