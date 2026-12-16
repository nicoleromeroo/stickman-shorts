# PLAN — 17 Dec slot4 — NPC (Part 1) · SERIES · music: chip (fixed for the series; own invented game world)
1 MCU you in the village square, mouth wide open, hands up; HUD "YOU CAN'T SCREAM"
2 speech box pops up at the bottom of the world (3D panel card) "Nice weather today." — you look horrified while saying it
3 second try, same box, snap closer
4 tilt up to the floating name tag "VILLAGER 7"
5 high wide: you walk in a circle around the well, worn path in the grass
6 crane up/out: village is a small island of tiles, pixel-cube clouds; HUD "YOU'RE IN THE GAME"
7 player (red cape, gold arrow above head) runs up; you plead with your eyes
8 speech box again
9 insert: big "SKIP" button pressed; box vanishes
10 HUD "YOUR ONE SENTENCE? COMMENT"
11 player runs off, dusk light, other villagers stop dead
12 MCU you, baker Pip (orange apron) behind you in focus pull; HUD "PART 2 TOMORROW", last 45 f FOLLOW FOR DAILY LORE

## Build (16 Dec 15:40 run) — reuse this web/ for Parts 2-6
World: floating island (origin): well, ring path (radius R0 = 2.75), 5 cottages, round trees, lanterns, empty notice board at (-4.3, 0, 3.0), box clouds; SKIP insert at x = 600. Light: day, then new preset `npcdusk` (core.js).
Dialogue panel = HUD item with `draw: K.dlg({name, text, n, s, skip, caret, night})` (new `draw` hook in core.js drawHud). Tags `tagAt`, player arrow `arrowAt`, back view of the player `after: K.fromBehind`.
Keep the camera in front of the well roof (z > 1.2 when looking south) or its edges cut the frame.
Shots: A 0 scream · B 50 first box (f134) · C 190 try again (f246) · D 306 tag pops (f322) · E 446 feet · F 521 laps 1-99 · G 646 crane out to the island · H 759 player runs up · I 829 beg, box (f895) · K 945 SKIP pressed (f982) · L 1015 comment prompt · M 1129 he leaves · N 1175 dusk · O 1244 Pip in shadow, PART 2 TOMORROW (f1292), line at f1363, end card f1358.
Music: chip (fixed series preset, overrides music_check), library track "8bit Dungeon Level", stops at f1180.
