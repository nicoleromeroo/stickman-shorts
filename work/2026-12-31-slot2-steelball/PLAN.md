# Steel ball — 31 Dec slot2, LANE video (N5)
Title idea: `She Hung a Steel Ball in Her Skyscraper 🏙️ #shorts` (30 Dec starts "He…" → different first word ✔)
Hero: engineer ~40, South-Asian woman, long black braid, navy blazer + white hard hat. Rival: tower owner ~55, bald, pink suit, gold watch.
World: two tall towers in a harbour city, dusk turning to storm; inside: her top-floor atrium with the golden ball on cables + pistons, his glass restaurant with soup bowls.
Per line: 1 ball lifted by crane into the crown · 2 ball fills frame, scale person · 3 restaurant tables vs ball · 4–5 rival waves from next tower · 6 his diners · 7–10 breeze/storm/typhoon steps, soup ripples, glasses slide, towers sway · 11 green diners · 12 ball starts to swing · 13 playground swing insert · 14–15 ball vs tower opposite, pistons · 16 her soup calm, ball 1 m · 17 waiter slides · 18 him, ornament.

## Built 30 Dec (15:40 run) — 1716 frames, 57.2 s (voice tightened 73.5 → 57.2 s), captions on, NOT queued
Sets (all in one world, interiors live inside the towers so cameras ride the sway): **her tower** (x 0, teal glass, gold bands, 300 m) with an open
mullion crown (floor y 300, 32 × 32 × 24 m, solid glass only on the east and north): the golden ball (r 2.75 m, plate seams) hangs on 8 cables from a pivot
frame, 8 red hydraulic pistons (body + chrome rod, recomputed every frame) run from the ball to the floor ring, yellow bumpers, 4 squeezed restaurant tables,
"660 TONNES" sign; a tower crane on the roof lowers the ball in A1/A2. **His tower** (x −64, rose glass) with a glass restaurant on top (floor y 298: 6 tables,
pink cloths, soup bowls, wine glasses that slide, a chandelier that hangs plumb while the room tilts, bar, roof flag that flaps with the wind, antenna).
Harbour city (260 blocks, boats, sea, hills). **park** (x 4000): playground swing (pivoted), slide, benches, trees.
Physics (world.js `swayAt`): wind 0 → breeze (f590) → storm (f711) → typhoon (f833); both towers sway with an 84-frame period, his ~2× hers; from f1084 the
ball swings up to 1 m relative to the crown, a quarter swing behind the tower (pushes the other way) and her tower's sway drops to 45 %. Per-shot gains
exaggerate the sway (his ×1.5–3 in room shots, hers ×5 in the O cutaway). Lights: washed (calm), storm, stormdark, day (park).

| shot | frames | words | what |
|---|---|---|---|
| A1 | 0–58 | She's hanging a giant steel ball | FRAME 0: high above the open crown, the gold ball on the crane hook fills the top half, she tiny on a roof beam with a radio |
| A2 | 59–120 | …inside the top of her skyscraper | inside the crown looking up, the ball sinks in on the rope (kick 118) |
| B1 | 121–184 | Six hundred and sixty tonnes | low under the ball on its 8 cables, she tiny at its foot |
| B2 | 185–245 | almost ninety floors up | drone pull-out and down from the crown along the tower to the city |
| C | 246–300 | It fills a whole restaurant | high corner: ball, pistons, ring, tables squeezed at the glass, a waiter edging past |
| D1 | 301–342 | From the tower next door | over her shoulder, telephoto across the gap into his restaurant, he waves |
| D2/E | 343–424 | her rival waves. Nice Christmas ornament! | outside his window: he waves, then laughs with a wine glass raised |
| F1/F2 | 425–528 | On calm days, his top floor is full of diners | both towers in sunshine; his restaurant with diners, waiter, him |
| G | 529–586 | Hers is full of ball | she eats soup alone at a squeezed table under the giant ball |
| H/I1 | 587–668 | Then the wind picks up. A breeze. | his roof flag starts to flap, her crown behind; flag close-up |
| I2 | 669–710 | His soup ripples | soup bowl insert with rings |
| J1–J3 | 711–832 | A storm. His tower sways, and the glasses slide | storm light + rain; both towers; wine glasses sliding |
| K1–K3 | 833–953 | A typhoon. 160 km/h | lightning (flash 836, 925), wind streaks, heavy rain, HUD "160 km/h" |
| L1–L3 | 954–1083 | His diners turn green. Swaying towers can make people seasick | tilting room, plumb chandelier, green diners, seasick swirls, him green |
| M | 1084–1132 | Her ball starts to swing | crown in the storm, ball begins to swing |
| N1–N3 | 1133–1245 | Ever pushed a swing at the wrong moment? It slows right down | parent pushes as the swing comes back, kid's swing dies down |
| O1/O2 | 1246–1380 | Every time her tower leans, the ball lags behind and pushes back | outside the open crown: yellow arrow = tower lean, red arrow = ball the other way |
| P1/P2 | 1381–1450 | Giant pistons soak up the push | piston inserts |
| Q | 1451–1515 | The ball swings a full metre | crown wide, she grins, label "1 m" |
| R | 1516–1572 | Her soup barely moves | her soup still (no rings), she eats, ball behind |
| S1/S2 | 1573–1646 | His waiter slides past, tray first | room at ×3 tilt, green waiter slides across with the tray ahead |
| T | 1647–1716 | Next Christmas, he wants an ornament too | outside his window, he holds up a little gold bauble, sheepish; end card last 24 f |
Music (for the 20:40 run): last used tense (30 Dec), upbeat (29 Dec), quirky (28 Dec). Suggest `epic` (big engineering) or `heroic`; stop it at
"Her ball starts to swing" (f1084) or "Giant pistons" (f1381). SFX: crane winch + clunk (A2 118), wind rising (H→K), rain, thunder (836, 925, 1100),
glass clink/slide (J3), plate rattle (L1), playground creak (N), hydraulic hiss (P), soft whoosh of the ball (M, Q), waiter skid + crash-free stop (S), ding (T).

## What still looks weak (for the 20:40 run — fix these first)
1. **Frame 0 / A1**: the ball is big and the act is clear, but the height doesn't read: mostly crown grid + a little city through the gaps. Try a camera
   outside the crown edge so the facade drops away to the city below in the lower third, keeping the ball big.
2. **P1/P2 pistons**: red boxes and the dark ring read as abstract blocks; the "soak up the push" needs one clear piston close-up that visibly squeezes
   (rod sliding in/out) with the ball above, maybe an oil-hiss puff.
3. **His restaurant shots (F2, L1, S1/S2)** are grey and plain under the storm lights; diners small; the waiter in S2 is cut at the left edge; the room tilt
   is hard to see in stills (check in motion). Maybe warmer interior light and a closer table.
4. **I2/J3/R soup inserts**: check that the soup no longer z-fights with the bowl rim (moved down, ink off); ripple rings are faint.
5. **D1**: rival is tiny across the gap; H/I1/K1 flag shots are thin (pole + flag); B2 mid-move is just facade.
6. Not done: audio.py, full render, QA, meta.json (title idea `She Hung a Steel Ball in Her Skyscraper 🏙️ #shorts`; description must say the tower and
   people are cartoon, the ball is modelled on Taipei 101's real 660-tonne tuned mass damper; many tall towers without a ball are safe too (stiff cores,
   shapes, other dampers); sources Guinness, Business Insider, Cambridge), queue.

## 20:40 run (30 Dec) — the 3 weakest moments, fixed
1. **Frame 0 / A1**: the crown grid filled the frame and the ball looked small. New camera low over the crown corner at fov 74: the gold ball on the crane
   fills the top third, the open crown, her with the radio and the damper ring below, city at the edges (first_frames check: unlike its neighbours).
2. **P1/P2 pistons**: abstract red blocks. Pistons rebuilt (body 55 % of the rest length, thicker, a chrome rod that visibly slides in and out with the ball),
   both shots now look up a piston into the ball from opposite sides, with an oil-hiss puff at the rod; DOF eased.
3. **His restaurant (F2, L1, S1/S2)**: grey and far. Warm point light in his restaurant, F2/L1 camera at table height close to the bowls and glasses,
   S1/S2 track the sliding waiter so he is never cut at the edge.
Music: epic (Clash Defiant), seed 3112, stops at f1084 "Her ball starts to swing".
