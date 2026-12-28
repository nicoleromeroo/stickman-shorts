# Painting Railway Tracks White in a Heatwave — 29 Dec slot2, LANE video (N6)
Title idea: `Painting Railway Tracks White in a Heatwave 🚆 #shorts` (28 Dec starts "She…" → different first word ✔)
Hero: woman ~45, dark skin, short grey afro, white overalls splashed with paint, long roller. Rival: older man ~65, red face, orange hi-vis, flat cap, shovel.
World: two parallel tracks through golden wheat fields and dry hills, heat shimmer, a red signal, a small country station far away, big sun. Main colour: hot yellow + white (new).
Star: the rails: hers turn white stripe by stripe under the roller; his get a red-orange heat glow, a thermometer on a post climbs 25 → 32 → 38, then his rail bows sideways in a slow S (the "snake").
Per line: 1 roller on rail, wet white paint, wide fields · 2 long track to the horizon, tiny her · 3 rival leaning on shovel · 4 laughs (the joke) · 5 clock/thermometer 25 · 6 his train whooshes past · 7 thermometer 32, her paint glistening · 8 thermometer 38, heat shimmer · 9 heat-glow insert on his rail · 10 rail stretching insert · 11 black car / white car with hand · 12 her white rail, calm · 13 his rail strains, sleepers creak · 14 rail bends into S · 15 his train brakes, stops before the bend · 16 her train glides by · 17 him under the bent track, her wave from the train.
Music: check rotation. SFX: roller squish, train whoosh, creak, metal groan, brake squeal, bell.

## Built 28 Dec (15:40 run) — 1744 frames, 58.1 s (voice tightened 74.7 → 58.1 s), captions on, NOT queued
Sets: rail (origin): two single tracks along z through golden wheat (6 rows of 3D wheat blocks per side, swaying), grey ballast + shoulders, merged sleepers,
telegraph poles with wires, a red/green signal, a blue-roof country station at z −470, two farms (red barns), hay bales, trees, hills.
HIS track x = −2: plain dark steel; `heat` 0..1 turns the rails glowing orange; the buckle zone z −110..−50 is built from 1 m rail segments + 92 loose
sleepers that follow an S offset (`bendAt`, amplitude 2.3 m) and jitter (`shake`) before it snaps at f1372 (kick + dust puffs).
HER track x = +2: rails white behind her paint front (`paint` z), dark steel ahead; 3D roller + handle into her hands, paint bucket, white flecks.
Clock + thermometer post (hands turn, red column follows `temp` 23 → 25 → 32 → 38). Two diesel trains: his red/white, hers yellow/white with a white wedding
ribbon + bow on the nose. Parasol, chair, cool box. Car park set (x = 3000): black car + white car, wall, hedge, trees.
New light presets in engine3d/core.js: `heatam` (9 AM), `heat` (noon), `heatpm` (3 PM, warm haze). White flashes on the time jumps (f388, 612, 722).
| shot | frames | words | what |
|---|---|---|---|
| A1 | 0–60 | She paints a railway track white | FRAME 0: low ahead of her, dark rail in front → roller → white rails behind her to the horizon |
| A2 | 61–129 | by hand, in the blazing sun | reverse wide, her pushing the roller, birds |
| B1 | 130–180 | Ten kilometres of steel | long lens down both tracks, her tiny, the post + parasol |
| B2 | 181–229 | one roller at a time | roller insert on the rail, flecks |
| C | 230–316 | On the next line, a track worker… | him leaning on his shovel, her painting far behind |
| D | 317–387 | Are your trains getting married, he laughs | his laugh close-up |
| E | 388–457 | Nine o'clock. Twenty-five degrees. | flash; clock 9:00 + thermometer 25 |
| F | 458–513 | Both tracks look the same | low between the tracks, both straight |
| G1/G2 | 514–611 | His trains roll past, fast and on time | red train rushes in; whooshes past him as he waves |
| H1/H2 | 612–721 | Noon. Thirty-two. Her paint is still drying | flash; clock 12 + 32; her painting, sweat drop |
| I | 722–800 | Three o'clock. Thirty-eight | flash; post against the big sun, shimmer |
| J1/J2 | 801–912 | His rails bake, up to twenty degrees hotter | glowing orange rails + heat shimmer; label "+20°C" |
| K | 913–951 | And hot steel grows | macro: red mark slides past a chalk tick |
| L1a–L3 | 952–1155 | black car / white car… one burns, one is only warm | car park; hand on black roof → burst + steam; hand on white roof, sparkles |
| M1/M2 | 1156–1244 | Her white rails stay up to ten degrees cooler | her white rails with cool sparkles; her under the parasol with water |
| N1/N2 | 1245–1348 | His rails push and push, with nowhere to go | sleepers jitter, dust; him worried |
| O1/O2 | 1349–1441 | They bend sideways, like a snake in the grass | snap into the S (kick, dust); aerial of the S in the wheat |
| P1/P2 | 1442–1524 | His train stops just before the bend | braking sparks; nose stops at z −116, him relieved |
| Q1/Q2 | 1525–1622 | Her train glides past, right on time | yellow train on white rails behind his S; her waving by the parasol |
| R1 | 1623–1689 | Turns out her trains were getting married | tracking the nose with the wedding ribbon, petals |
| R2 | 1690–1743 | His just missed the wedding. | him beside his stopped train, face falls, petals drift; end card last 24 f |
Music: for the 20:40 run — check rotation (last: quirky 28 Dec, crane/strawberries before). Suggest `upbeat` or `funky`; stop it on "married" (f1623).
SFX: roller squish, train whoosh (G2), creak/groan (N), metal snap + thud (f1372), brake squeal (P), bell/ding (Q), chime on "wedding".

## What still looks weak (for the 20:40 run — fix these first)
1. **Frame 0 / A1**: reads as "woman with roller on a rail", but the foreground is mostly grey sleeper blocks and a big empty sky; the white-vs-dark rail
   contrast is there but small. Try a lower, closer camera so the roller and the line where dark steel turns white sit mid-frame, tilt down to lose sky.
2. **K (913–951)**: the stretch arrows (flat cards) don't show; the red mark sliding past the chalk tick is too subtle. Make the arrows standing cards or
   show the rail end pushing a gap closed.
3. **Car park (L1a–L3)**: plain and a bit dark; trees fill the top in L1a. The black car's heat is only a thin shimmer card. Brighter set, stronger sun glint.
4. **R2 ending**: him small-ish, the joke "missed the wedding" has no visual payoff (her train is already gone). Consider her train's tail with the ribbon
   sliding past behind him on the last word, or confetti petals landing on his cap.
5. Minor: P1 his train small far away; O1 the S is in the right half of the frame; him stands close to where the S swings out (check he isn't inside it).
6. Not done: audio.py (music rotation + SFX), full render, QA, meta.json (title idea "Painting Railway Tracks White in a Heatwave 🚆 #shorts"; description must say
   Network Rail paints only certain parts of the rail, teams not one person, and that normal tracks are stressed when laid + railways slow trains in heat), queue.

## 20:40 run (28 Dec): fixed, sound, queued
Weakest moments (bored-stranger pass): 1) frame 0: posing woman beside big grey sleepers, roller tiny, caption over the roller → higher camera looking down the rail:
dark steel → roller → white rail to the horizon, her full figure, caption lowered (y 1560) in A1/A2/B2. 2) B2 (6–7 s): unreadable white roller blob → three-quarter
view down onto the rail, dark rail / roller / white rail in one line. 3) Q1: her yellow train seemed to ride over his orange buckled rail → camera moved to her side,
white rails + train in front, his bent track behind. Plus R2: closer on him, a petal drops onto his cap on "wedding".
Still weak (not fixed): K "hot steel grows" macro is abstract; F "both tracks look the same" is empty.
Music: upbeat ("Wholesome", Kevin MacLeod), seed 2912, stops at f1623 "Turns out". Final 58.1 s, −15.1 LUFS, no freezes.
