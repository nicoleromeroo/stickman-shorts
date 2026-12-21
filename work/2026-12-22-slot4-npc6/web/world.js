// Part 3 adds rain (instanced streaks, kind "soft" = no ink), puddles and the SKIP insert from Part 1 (x = BX).
// Part 2 adds the film-set houses + unfinished grey grid world (x = GX) and the paper on the notice board.
// NPC village: a toy-like floating island (origin) with a well, a sand ring path, 5 cottages, round trees and box clouds; plus the SKIP insert (x = BX).
export const BX = 600, GX = 1200, R0 = 2.75, RX = 1800;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph } = api;
  const col = (c) => toon("c" + c, { color: c });
  const flat = (m) => { m.castShadow = false; return m; };
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const V = new THREE.Group(); scene.add(V);
  const H = 10;
  // island: chequered grass slab, dirt, hanging steps
  const chk = toon("chk", { map: P.ctex("chk", 256, 256, (g, r, W) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#7cc653" : "#6ab846"; g.fillRect(i * 128, j * 128, 128, 128); for (let k = 0; k < 14; k++) { g.fillStyle = (i + j) % 2 ? "#92d468" : "#7cc653"; g.fillRect(i * 128 + r() * 118, j * 128 + r() * 118, 8, 5); } } }) });
  tbox(2 * H, 0.8, 2 * H, chk, [2, 2], V).position.y = -0.4;
  const dirt = toon("dirt", { map: P.ctex("dirt", 256, 256, (g, r, W, Hh) => { g.fillStyle = "#a8703f"; g.fillRect(0, 0, W, Hh); for (let k = 0; k < 40; k++) { g.fillStyle = r() > 0.5 ? "#96602f" : "#ba8250"; g.fillRect(r() * W, r() * Hh, 22, 14); } g.fillStyle = "#7a4c26"; g.fillRect(0, 0, W, 5); g.fillRect(0, 0, 5, Hh); }) });
  tbox(2 * H - 0.5, 2, 2 * H - 0.5, dirt, [2, 2], V).position.y = -1.8;
  for (const [s, y, x, z] of [[14, -3.7, 0.6, -0.5], [9, -5.4, -0.8, 0.4], [4.4, -7.0, 0.5, 0.2]]) tbox(s, 1.9, s, dirt, [2, 2], V).position.set(x, y, z);
  // ring path
  const sand = toon("sand", { map: P.gravel() }), cobM = toon("cob", { map: P.cobble() });
  const disc = (r, h, m) => { const d = flat(cyl(r, r, h, m, 48, V)); d.position.y = h / 2; return d; };
  disc(3.5, 0.03, sand); const inner = disc(2.05, 0.06, col("#74c04c"));
  flat(tbox(1.5, 0.03, 6.8, sand, [2, 2], V)).position.set(0, 0.012, 6.6);
  for (const [x, z, a] of [[-4.4, -3.9, 0.82], [4.4, -3.9, -0.82], [0, -4.7, 0], [-4.8, 1.05, 1.42], [4.8, 1.05, -1.42]]) { const b = flat(tbox(1, 0.026, 3.4, sand, [2, 2], V)); b.position.set(x, 0.01, z); b.rotation.y = a; }
  // well
  const st = col("#a9b0bd"), st2 = col("#8e96a6"), wd = toon("wd", { map: P.wood("wd", "#9a6436") });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const a = (i + (j % 2) / 2) / 12 * Math.PI * 2, b = tbox(0.46, 0.25, 0.22, (i + j) % 3 ? st : st2, [1, 1], V); b.position.set(Math.sin(a) * 0.85, 0.18 + j * 0.25, Math.cos(a) * 0.85); b.rotation.y = a; }
  flat(cyl(0.75, 0.75, 0.05, col("#3aa0e0"), 20, V)).position.y = 0.6;
  for (const s of [-1, 1]) tbox(0.13, 1.7, 0.13, wd, [1, 1], V).position.set(s * 0.82, 1.5, 0);
  const bar = cyl(0.06, 0.06, 1.7, wd, 8, V); bar.position.y = 1.85; bar.rotation.z = Math.PI / 2;
  frustum([0, 0], [2.3, 1.9], 2.3, [0, 0], [2.3, 0.06], 3.05, col("#e0564a"), [1, 1], V);
  const bucket = new THREE.Group(); bucket.position.y = 1.85; V.add(bucket); const rope = cyl(0.015, 0.015, 0.6, col("#e8d8b0"), 5, bucket); rope.position.y = -0.3; const bk = cyl(0.17, 0.13, 0.28, wd, 10, bucket); bk.position.y = -0.7;
  // cottages
  const house = (x, z, ry, wall, roof, door) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; V.add(g);
    tbox(3.2, 2.3, 2.6, col(wall), [1, 1], g).position.y = 1.15; tbox(3.3, 0.35, 2.7, st, [1, 1], g).position.y = 0.17;
    frustum([0, 0], [3.8, 3.3], 2.25, [0, 0], [3.5, 0.08], 4.1, toon("rf" + roof, { map: P.slate("rf" + roof, roof) }), [1.6, 1.6], g);
    tbox(0.42, 1.3, 0.42, col("#b8705a"), [1, 1], g).position.set(1, 3.7, -0.5);
    tbox(0.95, 1.75, 0.1, col("#5a3a22"), [1, 1], g).position.set(0, 0.87, 1.32); tbox(0.78, 1.6, 0.1, col(door), [1, 1], g).position.set(0, 0.82, 1.36); sph(0.05, col("#facc15"), g, 8).position.set(0.27, 0.8, 1.44);
    for (const s of [-1, 1]) { tbox(0.75, 0.75, 0.08, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.32); const w = add(new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), win), g); w.castShadow = false; w.position.set(s * 1.05, 1.4, 1.375); tbox(0.05, 0.6, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.39); tbox(0.6, 0.05, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.39);
      tbox(0.8, 0.16, 0.2, wd, [1, 1], g).position.set(s * 1.05, 0.95, 1.42); for (let i = 0; i < 4; i++) sph(0.09, col(["#ff6a8a", "#ffe066", "#ffffff"][i % 3]), g, 7).position.set(s * 1.05 - 0.28 + i * 0.19, 1.08, 1.44); }
  };
  const win = new THREE.MeshBasicMaterial({ color: "#9adcf8" });
  house(-5.6, -5.2, 0.82, "#f6e2b8", "#3f7fd8", "#d8503e"); house(0, -7.4, 0, "#fbeecb", "#e07a2e", "#2f8f6a"); house(5.6, -5.2, -0.82, "#f2d8c4", "#8a5ad0", "#e0a82e");
  house(-7.4, 1.2, 1.45, "#e8f0d0", "#d84a6a", "#3f7fd8"); house(7.4, 1.2, -1.45, "#f6e2b8", "#2f9f8a", "#8a4a2a");
  // round trees, bushes, flowers, fence, lanterns
  const gr = [col("#4aa844"), col("#5cbc4c"), col("#3f9a4a")];
  const rt = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); V.add(g); cyl(0.14, 0.2, 1.2, wd, 8, g).position.y = 0.6; sph(0.95, gr[0], g, 14).position.y = 1.9; sph(0.6, gr[1], g, 12).position.set(0.45, 2.45, 0.25); for (let i = 0; i < 5; i++) sph(0.1, col("#ff5a4a"), g, 7).position.set(0.85 * Math.sin(i * 1.4), 1.8 + 0.3 * Math.cos(i * 2.2), 0.85 * Math.cos(i * 1.4)); };
  for (const [x, z, s] of [[-3.0, -7.9, 1.1], [3.1, -7.8, 1.2], [-8.4, -2.2, 1.15], [8.4, -2.4, 1.05], [-7.8, 5.6, 1.2], [7.6, 5.8, 1.1], [-4.4, 8.2, 1], [4.6, 8.3, 1.1], [-8.6, -8.4, 1], [8.6, -8.4, 1]]) rt(x, z, s);
  for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 4.0 + (i * 7 % 11) * 0.5, x = Math.sin(a) * r, z = Math.cos(a) * r; if (Math.abs(x) < 1.1 || Math.abs(x) > 9.5) continue; cyl(0.015, 0.015, 0.2, gr[2], 4, V).position.set(x, 0.1, z); sph(0.075, col(["#ff6a8a", "#ffe066", "#ffffff", "#c08aff"][i % 4]), V, 7).position.set(x, 0.23, z); }
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const x = s * (1.5 + i * 1.1); tbox(0.14, 0.85, 0.14, col("#fbf4e2"), [1, 1], V).position.set(x, 0.42, 9.6); if (i) for (const y of [0.3, 0.6]) tbox(1.1, 0.09, 0.06, col("#fbf4e2"), [1, 1], V).position.set(x - s * 0.55, y, 9.6); }
  const lampM = new THREE.MeshBasicMaterial({ color: "#fff0b8" });
  for (const [x, z] of [[3.1, 3.4], [-3.3, -3.2], [3.3, -3.2]]) { cyl(0.05, 0.07, 2.1, col("#3a3448"), 8, V).position.set(x, 1.05, z); const l = add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.3), lampM), V); l.position.set(x, 2.25, z); tbox(0.42, 0.08, 0.42, col("#3a3448"), [1, 1], V).position.set(x, 2.47, z); }
  // notice board (used from Part 2)
  const nb = new THREE.Group(); nb.position.set(-4.3, 0, 3.0); nb.rotation.y = 0.7; V.add(nb); for (const s of [-1, 1]) tbox(0.1, 1.7, 0.1, wd, [1, 1], nb).position.set(s * 0.6, 0.85, 0); tbox(1.35, 0.95, 0.08, wd, [1, 1], nb).position.y = 1.25; tbox(0.4, 0.5, 0.02, col("#fff6dc"), [1, 1], nb).position.set(-0.25, 1.28, 0.05);
  // box clouds and baby islands
  const cw = toon("cw", { color: "#ffffff" }), clouds = [];
  for (const [x, y, z, s] of [[-17, 5, -14, 1.5], [15, 9, -18, 1.7], [-13, -5, 12, 1.1], [15, -4, 9, 1.2], [20, 2, -6, 1.2], [-22, 0, -3, 1.4], [3, 12, -26, 1.8], [-8, 9, -24, 1.3], [5, -9, 16, 1]]) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); V.add(g); for (const [a, b, c, w, h, d] of [[0, 0, 0, 4, 1.1, 2], [-0.5, 0.9, 0, 2, 1, 1.6], [1.1, 0.6, 0.1, 1.4, 0.8, 1.4]]) flat(tbox(w, h, d, cw, [4, 4], g)).position.set(a, b, c); clouds.push(g); }
  for (const [x, y, z] of [[-18, -3, -20], [19, 3, -24]]) { tbox(5, 0.6, 5, chk, [2, 2], V).position.set(x, y, z); tbox(4.4, 1.6, 4.4, dirt, [2, 2], V).position.set(x, y - 1, z); tbox(2, 1.4, 2, dirt, [2, 2], V).position.set(x, y - 2.4, z); sph(1.3, gr[0], V, 12).position.set(x, y + 2, z); cyl(0.2, 0.25, 1.5, wd, 8, V).position.set(x, y + 0.9, z); }

  const lab = (w, h, key, pw, ph, draw, parent) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit("l" + key, { color: "#ffffff", map: P.ctex("l" + key, pw, ph, draw, { repeat: false }) })), parent); m.castShadow = false; return m; };
  // paper + warning strip on the notice board
  const paper = new THREE.Group(); paper.position.set(0, 1.27, 0.07); nb.add(paper);
  tbox(1.12, 0.84, 0.02, col("#fff6dc"), [1, 1], paper);
  lab(1.1, 0.82, "upd", 1100, 820, (g, r, W, Hh) => { g.fillStyle = "#fff6dc"; g.fillRect(0, 0, W, Hh); g.fillStyle = "#3b82f6"; g.fillRect(0, 0, W, 250); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.font = `210px ${FONT}`; g.fillText("UPDATE", W / 2, 138); g.fillStyle = "#1c1630"; g.font = `200px ${FONT}`; g.fillText("IN 3 DAYS", W / 2, 400); g.fillStyle = "#d8b878"; for (let i = 0; i < 2; i++) g.fillRect(150, 590 + i * 80, 800 - i * 220, 26); }, paper).position.z = 0.014;
  const strip = new THREE.Group(); strip.position.set(0, -0.25, 0.04); strip.rotation.z = 0.05; paper.add(strip);
  tbox(1.2, 0.36, 0.02, col("#dc2626"), [1, 1], strip);
  lab(1.18, 0.34, "old", 1180, 340, (g, r, W, Hh) => { g.fillStyle = "#dc2626"; g.fillRect(0, 0, W, Hh); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.font = `132px ${FONT}`; g.fillText("OLD VILLAGERS", W / 2, 98); g.fillText("WILL BE REMOVED", W / 2, 246, W - 50); }, strip).position.z = 0.014;
  for (const s of [-1, 1]) sph(0.035, col("#facc15"), paper, 8).position.set(s * 0.5, 0.36, 0.03);
  // flickering grass tile (your foot leaves the path)
  const tileOn = tbox(1.1, 0.02, 1.1, col("#ff4fd8"), [1, 1], V); tileOn.position.set(3.25, 0.012, 2.3); flat(tileOn);

  // ===== behind the houses: the unfinished world =====
  const G = new THREE.Group(); G.position.set(GX, 0, 0); scene.add(G);
  const gridTex = (key, bg, ln) => P.ctex("grid" + key, 256, 256, (g, r, W, Hh) => { g.fillStyle = bg; g.fillRect(0, 0, W, Hh); g.fillStyle = ln; g.fillRect(0, 0, W, 7); g.fillRect(0, 0, 7, Hh); });
  const gm = toon("gridF", { map: gridTex("F", "#b4b9c4", "#7c8393") });
  const gFloor = flat(tbox(240, 0.1, 240, gm, [1.4, 1.4], G)); gFloor.position.set(0, -0.1, -60);
  const dome = add(new THREE.Mesh(new THREE.BoxGeometry(160, 90, 160), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: (() => { const t = gridTex("D", "#c6cad4", "#9aa1b0").clone(); t.repeat.set(16, 9); t.needsUpdate = true; return t; })() })), G); dome.position.y = 30; dome.castShadow = dome.receiveShadow = false;
  flat(tbox(18, 0.14, 11.2, chk, [2, 2], G)).position.set(0, -0.07, 4.4);                 // grass ends at z = -1.2
  flat(tbox(1.2, 0.02, 10, sand, [2, 2], G)).position.set(0, 0.01, 4.6);
  const tiles = []; for (let i = 0; i < 8; i++) { const t = flat(tbox(0.98, 0.13, 0.98, toon("gt" + (i % 2), { color: i % 2 ? "#7cc653" : "#6ab846" }), [1, 1], G)); t.position.set(-3.5 + i, -0.07, -1.7); tiles.push(t); }
  const ply = toon("ply", { map: P.wood("ply", "#d6a868") });
  const flatHouse = (x, wall, roof, door, label) => {
    const g = new THREE.Group(); g.position.set(x, 0, 0); G.add(g);
    tbox(3.2, 2.3, 0.1, col(wall), [1, 1], g).position.y = 1.15; tbox(3.3, 0.35, 0.16, st, [1, 1], g).position.y = 0.17;
    frustum([0, 0], [3.8, 0.12], 2.25, [0, 0], [2.6, 0.12], 4.0, toon("rf" + roof, { map: P.slate("rf" + roof, roof) }), [1.6, 1.6], g);
    tbox(0.95, 1.75, 0.06, col("#5a3a22"), [1, 1], g).position.set(0, 0.87, 0.07); tbox(0.78, 1.6, 0.06, col(door), [1, 1], g).position.set(0, 0.82, 0.1); sph(0.05, col("#facc15"), g, 8).position.set(0.27, 0.8, 0.16);
    for (const s of [-1, 1]) { tbox(0.75, 0.75, 0.06, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 0.07); tbox(0.58, 0.58, 0.04, toon("winF", { color: "#9adcf8" }), [1, 1], g).position.set(s * 1.05, 1.4, 0.1); tbox(0.05, 0.6, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 0.13); tbox(0.6, 0.05, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 0.13); }
    tbox(3.1, 2.2, 0.06, ply, [1.6, 1.6], g).position.set(0, 1.13, -0.09); frustum([0, -0.1], [3.6, 0.06], 2.25, [0, -0.1], [2.5, 0.06], 3.9, ply, [1.6, 1.6], g); // raw back
    for (const s of [-1, 1]) { const b = tbox(0.12, 2.9, 0.12, wd, [1, 1], g); b.position.set(s * 1.1, 1.2, -0.85); b.rotation.x = 0.55; tbox(0.12, 0.12, 1.6, wd, [1, 1], g).position.set(s * 1.1, 0.07, -0.85); }
    const l = lab(1.9, 0.6, "hb" + label, 760, 240, (c, r, W, Hh) => { c.fillStyle = "#d6a868"; c.fillRect(0, 0, W, Hh); c.fillStyle = "#5a3a22"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `170px ${FONT}`; c.fillText(label, W / 2, Hh / 2 + 8); }, g); l.position.set(0, 1.5, -0.13); l.rotation.y = Math.PI;
  };
  flatHouse(-2.45, "#fbeecb", "#e07a2e", "#2f8f6a", "HOUSE 4"); flatHouse(2.45, "#f2d8c4", "#8a5ad0", "#e0a82e", "HOUSE 5"); flatHouse(-6.5, "#f6e2b8", "#3f7fd8", "#d8503e", "HOUSE 3"); flatHouse(6.5, "#e8f0d0", "#d84a6a", "#3f7fd8", "HOUSE 6");
  const slit = add(new THREE.Mesh(new THREE.PlaneGeometry(2.4, 5), new THREE.MeshBasicMaterial({ map: (() => { const t = gridTex("S", "#dfe3ec", "#9aa1b0").clone(); t.repeat.set(3, 6.2); t.needsUpdate = true; return t; })() })), G); slit.castShadow = false; slit.position.set(0, 2.4, -1.4);
  // the pretty world you expected (gone at "there is no world")
  const fake = new THREE.Group(); G.add(fake); flat(tbox(60, 0.14, 40, chk, [2, 2], fake)).position.set(0, -0.05, -21.2);
  for (const [x, z, s] of [[-1.5, -8, 1.3], [1.9, -6.5, 1.2], [0.6, -13, 1.7], [-3.5, -12, 1.6], [4, -12, 1.7], [-0.9, -18, 2]]) { const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); fake.add(t); cyl(0.14, 0.2, 1.2, wd, 8, t).position.y = 0.6; sph(0.95, gr[0], t, 14).position.y = 1.9; sph(0.6, gr[1], t, 12).position.set(0.45, 2.45, 0.25); }
  // gag: the developers' note
  const todo = new THREE.Group(); todo.position.set(1.35, 0.7, -7.5); todo.scale.setScalar(0.8); todo.rotation.y = -0.15; G.add(todo); for (const s of [-1, 1]) tbox(0.09, 2.9, 0.09, wd, [1, 1], todo).position.set(s * 0.8, 0.5, 0); tbox(2.3, 1.2, 0.08, col("#facc15"), [1, 1], todo).position.y = 2.1;
  lab(2.2, 1.1, "todo", 880, 440, (c, r, W, Hh) => { c.fillStyle = "#facc15"; c.fillRect(0, 0, W, Hh); c.fillStyle = "#1c1630"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `170px ${FONT}`; c.fillText("TO DO:", W / 2, 130); c.fillText("FOREST", W / 2, 315); }, todo).position.set(0, 2.1, 0.05);
  const boxCloud = new THREE.Group(); boxCloud.position.set(0.3, 9, -16); G.add(boxCloud); for (const [a2, b2, w, h] of [[0, 0, 5, 1.4], [-0.6, 1.1, 2.6, 1.2], [1.4, 0.8, 1.8, 1]]) flat(tbox(w, h, 2, cw, [4, 4], boxCloud)).position.set(a2, b2, 0);

  // ===== SKIP insert (from Part 1) =====
  const B = new THREE.Group(); B.position.set(BX, 0, 0); scene.add(B);
  flat(tbox(14, 12, 0.2, col("#5a7cb0"), [1, 1], B)).position.set(0, 1.5, -2.5);
  for (let i = 0; i < 6; i++) { const c = flat(tbox(2.2, 0.5, 0.1, col("#c8d0dc"), [4, 4], B)); c.position.set(-3 + (i * 2.7) % 6, -0.4 + i * 0.75, -2.3); }
  const pan = new THREE.Group(); B.add(pan); tbox(2.0, 1.15, 0.1, col("#1c1630"), [1, 1], pan); tbox(1.92, 1.07, 0.12, col("#fff6dc"), [1, 1], pan);
  lab(1.84, 1.0, "pan", 920, 500, (g, r, W, Hh) => { g.fillStyle = "#fff6dc"; g.fillRect(0, 0, W, Hh); g.fillStyle = "#3b82f6"; g.fillRect(30, 26, 330, 86); g.fillStyle = "#fff"; g.font = `58px ${FONT}`; g.textBaseline = "middle"; g.fillText("VILLAGER 7", 52, 74); g.fillStyle = "#1c1630"; g.font = `92px ${FONT}`; g.fillText("Nice weather", 40, 190); g.fillText("today.", 40, 295); }, pan).position.z = 0.065;
  pan.position.set(0, 1.85, 0);
  const btn = new THREE.Group(); B.add(btn); tbox(0.86, 0.42, 0.26, col("#facc15"), [1, 1], btn); tbox(0.94, 0.5, 0.1, col("#b8860b"), [1, 1], btn).position.z = -0.12; btn.position.set(0.42, 1.2, 0.18);
  lab(0.8, 0.36, "skip", 400, 180, (g, r, W, Hh) => { g.fillStyle = "#facc15"; g.fillRect(0, 0, W, Hh); g.fillStyle = "#1c1630"; g.font = `150px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SKIP", W / 2, Hh / 2 + 8); }, btn).position.z = 0.134;

  // ===== your bedroom at night (x = RX): the swapped player sits at your desk =====
  let scrA, scrB, chairB;
  const R = new THREE.Group(); R.position.set(RX, 0, 0); scene.add(R);
  const bx = (w, h, d, m, x, y, z, tile = [1, 1]) => { const b = tbox(w, h, d, m, tile, R); b.position.set(x, y, z); return b; };
  const pl = (w, h, m, x, y, z) => { const o = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), R); o.castShadow = false; o.position.set(x, y, z); return o; };
  { const wall = toon("rWall", { map: P.ctex("rWall", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#4a4f9a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#555aa8"; for (let x = 0; x < W2; x += 64) g.fillRect(x, 0, 30, H2); }) });
    const night = P.ctex("rNight", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#18224a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#fff6c8"; for (let i = 0; i < 40; i++) g.fillRect(r() * W2, r() * H2 * 0.7, 3, 3); g.beginPath(); g.arc(190, 60, 26, 0, 7); g.fill(); g.fillStyle = "#18224a"; g.beginPath(); g.arc(178, 52, 24, 0, 7); g.fill(); g.fillStyle = "#0d1230"; for (let x = 0; x < W2; x += 40) { const h = 40 + r() * 60; g.fillRect(x, H2 - h, 36, h); } g.fillStyle = "#ffd87a"; for (let i = 0; i < 14; i++) g.fillRect(r() * W2, H2 - r() * 50, 5, 6); }, { repeat: false });
    const blanket = toon("rBlk", { map: P.ctex("rBlk", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#2f6ad8"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#2858b8"; for (let y = 0; y < H2; y += 64) g.fillRect(0, y, W2, 24); g.fillStyle = "#f4f1ea"; for (let x = 0; x < W2; x += 64) g.fillRect(x + 28, 0, 6, H2); }) });
    bx(8, 0.2, 8, toon("rFloor", { map: P.parquet() }), 0, -0.1, -0.5, [3, 3]).castShadow = false;
    bx(8, 3.4, 0.2, wall, 0, 1.7, -3.2, [2, 2]); for (const s of [-1, 1]) bx(0.2, 3.4, 8, wall, s * 3.2, 1.7, -0.5, [2, 2]);
    bx(8, 0.2, 8, toon("rCeil", { color: "#e4e0f2" }), 0, 3.45, -0.5).castShadow = false;
    pl(1.3, 1.1, unlit("rNightM", { map: night }), -1.5, 1.95, -3.09); const fr = col("#f4f1ea");
    for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0], [0.06, 1.2, 0, 0]]) bx(w, h, 0.08, fr, -1.5 + x, 1.95 + y, -3.06);
    const rw = toon("rWood", { map: P.wood("rWood", "#9a6a3e") });
    bx(2.2, 0.32, 1.9, rw, -1.3, 0.16, -2.15); bx(2.1, 0.2, 1.8, blanket, -1.3, 0.42, -2.15); bx(2.2, 1.0, 0.1, rw, -1.3, 0.6, -3.08);
    bx(0.7, 0.16, 0.4, col("#f4f1ea"), -1.75, 0.6, -2.75); bx(0.7, 0.16, 0.4, col("#f4f1ea"), -0.8, 0.6, -2.75);
    // desk + monitor showing the village
    bx(1.6, 0.08, 0.75, rw, 1.6, 0.78, -2.65); for (const x of [0.9, 2.3]) bx(0.08, 0.78, 0.65, rw, x, 0.39, -2.65);
    bx(1.06, 0.66, 0.08, col("#1c1630"), 1.6, 1.3, -2.85); bx(0.1, 0.28, 0.08, col("#1c1630"), 1.6, 0.95, -2.9); bx(0.4, 0.03, 0.25, col("#1c1630"), 1.6, 0.83, -2.85);
    const mkScr = (box) => P.ctex("rScr" + box, 1024, 606, (g, r, W2, H2) => {
      g.fillStyle = "#8fd0f8"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#ffffff"; for (const [x, y, a] of [[70, 60, 190], [120, 36, 90], [720, 80, 230], [790, 54, 110]]) g.fillRect(x, y, a, 44);
      g.fillStyle = "#7cc653"; g.fillRect(0, 300, W2, 306); g.fillStyle = "#6ab846"; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 128, 300 + j * 80, 128, 80);
      for (const [x, wl, rf, dr] of [[150, "#f6e2b8", "#3f7fd8", "#d8503e"], [870, "#f2d8c4", "#8a5ad0", "#e0a82e"]]) { g.lineWidth = 7; g.strokeStyle = "#1c1630"; g.fillStyle = wl; g.fillRect(x - 100, 190, 200, 150); g.strokeRect(x - 100, 190, 200, 150); g.fillStyle = rf; g.beginPath(); g.moveTo(x - 130, 196); g.lineTo(x + 130, 196); g.lineTo(x + 70, 96); g.lineTo(x - 70, 96); g.closePath(); g.fill(); g.stroke(); g.fillStyle = dr; g.fillRect(x - 28, 244, 56, 96); g.strokeRect(x - 28, 244, 56, 96); }
      g.fillStyle = "#d8b878"; g.beginPath(); g.ellipse(512, 410, 300, 84, 0, 0, 7); g.fill(); g.fillStyle = "#74c04c"; g.beginPath(); g.ellipse(512, 402, 190, 46, 0, 0, 7); g.fill();
      g.lineWidth = 7; g.fillStyle = "#a9b0bd"; g.fillRect(610, 330, 120, 66); g.strokeRect(610, 330, 120, 66); g.fillStyle = "#9a6436"; g.fillRect(618, 250, 12, 84); g.fillRect(710, 250, 12, 84); g.fillStyle = "#e0564a"; g.beginPath(); g.moveTo(590, 256); g.lineTo(750, 256); g.lineTo(670, 200); g.closePath(); g.fill(); g.stroke();
      if (box) { g.fillStyle = "#fff6dc"; g.strokeStyle = "#1c1630"; g.lineWidth = 10; g.beginPath(); g.roundRect(40, 452, 944, 136, 26); g.fill(); g.stroke(); g.textBaseline = "middle"; g.fillStyle = "#1c1630"; g.font = `66px ${FONT}`; g.fillText("Nice weather today.", 74, 524); g.fillStyle = "#facc15"; g.beginPath(); g.roundRect(794, 474, 166, 92, 20); g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = "#1c1630"; g.textAlign = "center"; g.font = `58px ${FONT}`; g.fillText("SKIP", 877, 524); }
    }, { repeat: false });
    scrA = pl(0.98, 0.58, unlit("rScrA", { map: mkScr(0) }), 1.6, 1.3, -2.805); const bt = mkScr(1).clone(); bt.repeat.set(1, 0.268); bt.offset.set(0, 0); bt.needsUpdate = true; scrB = pl(0.98, 0.58 * 0.268, unlit("rScrB", { map: bt }), 1.6, 1.3 - 0.29 + 0.29 * 0.268, -2.775);
    bx(0.5, 0.06, 0.18, col("#2a2c36"), 1.45, 0.85, -2.45); // keyboard
    // chair
    bx(0.6, 0.08, 0.55, col("#3a3450"), 1.6, 0.48, -1.7); chairB = bx(0.6, 0.7, 0.08, col("#3a3450"), 1.6, 0.85, -1.42); bx(0.08, 0.44, 0.08, col("#2a2c36"), 1.6, 0.22, -1.7);
    // lamp + posters (generic)
    cyl(0.12, 0.16, 0.05, col("#3a3450"), 12, R).position.set(2.42, 0.845, -2.8); cyl(0.02, 0.02, 0.45, col("#3a3450"), 6, R).position.set(2.42, 1.07, -2.8); cyl(0.1, 0.22, 0.24, unlit("rShade", { color: "#ffd88a" }), 14, R).position.set(2.42, 1.36, -2.8);
    for (const [x, y, c] of [[0.2, 2.3, "#e86a4a"], [2.5, 2.3, "#f0c04a"]]) { bx(0.6, 0.8, 0.04, col(c), x, y, -3.08); bx(0.44, 0.3, 0.02, col("#fff6dc"), x, y + 0.1, -3.05); }
  }
  // the phone on the desk (lock screen with your username)
  const phoneS = unlit("rPh", { map: P.ctex("rPh", 160, 300, (g, r, W2, H2) => { g.fillStyle = "#2a2464"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#fff"; g.font = `52px ${FONT}`; g.textAlign = "center"; g.fillText("23:58", W2 / 2, 90); g.fillStyle = "#facc15"; g.font = `30px ${FONT}`; g.fillText("@YOU", W2 / 2, 170); }, { repeat: false }) });
  { const ph = new THREE.Group(); ph.position.set(1.0, 0.83, -2.45); ph.rotation.x = -Math.PI / 2; ph.rotation.z = 0.3; R.add(ph); tbox(0.16, 0.3, 0.02, col("#1c1630"), [1, 1], ph); const o = add(new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.27), phoneS), ph); o.position.z = 0.012; o.castShadow = false; }
  // ===== rain =====
  const rainG = new THREE.Group(); scene.add(rainG);
  const NR = 2600, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.42, 0.012), new THREE.MeshBasicMaterial({ color: "#e4eeff", transparent: true, opacity: 0.55, depthWrite: false }), NR);
  rain.userData.kind = "soft"; rain.castShadow = false; rain.receiveShadow = false; rain.frustumCulled = false; rainG.add(rain); rainG.rotation.z = 0.1;
  { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const m = new THREE.Matrix4(); for (let i = 0; i < NR; i++) { m.makeTranslation(-8 + 16 * rnd(), 18 * rnd(), -4 + 16 * rnd()); rain.setMatrixAt(i, m); } rain.instanceMatrix.needsUpdate = true; }
  const puddles = new THREE.Group(); V.add(puddles); const pdM = toon("puddle", { color: "#7f93b4" });
  for (const [x, z, r] of [[1.2, 3.4, 0.5], [-1.5, 3.1, 0.38], [0.4, 4.6, 0.42], [-0.9, 5.4, 0.55], [2.4, 1.5, 0.35], [-2.6, 1.2, 0.45]]) flat(cyl(r, r, 0.02, pdM, 24, puddles)).position.set(x, 0.045, z);

  return { update(s, f, shot) {
V.visible = shot.set === "v"; R.visible = shot.set === "r"; G.visible = shot.set === "g"; B.visible = shot.set === "b";
    rainG.visible = s.rain > 0 && shot.set === "v"; rainG.position.y = -((f * 0.36) % 9); puddles.visible = s.rain > 0;
    paper.visible = s.paper > 0.01; paper.scale.setScalar(Math.max(0.01, s.paper)); paper.rotation.z = s.paperR; strip.visible = s.strip > 0.01; strip.scale.setScalar(Math.max(0.01, s.strip)); tileOn.visible = !!s.tile;
    scrA.visible = true; chairB.visible = false; scrB.visible = !!s.scr;
    slit.visible = shot.id === "A"; fake.visible = s.world === 0; gFloor.visible = s.world > 0; dome.visible = s.world > 1; todo.visible = s.world > 0; boxCloud.visible = s.world === 1; tiles.forEach((t, k) => { t.visible = s.world === 0 || f < s.tileGone(k); });
    const dusk = shot.light === "npcdusk", wet = shot.light === "npcrain"; cw.color.set(wet ? "#aab2c2" : "#ffffff"); win.color.set(dusk ? "#ffcf6a" : "#9adcf8"); lampM.color.set(dusk ? "#ffe08a" : "#fff6dc"); if (!wet) cw.color.set(dusk ? "#f0b0b8" : "#ffffff"); if (wet) win.color.set("#ffdf8a");
    clouds.forEach((c, i) => { c.position.x += 0; c.position.y += 0; c.children.forEach((m) => { m.position.x = m.userData.x0 ?? (m.userData.x0 = m.position.x); }); c.rotation.y = 0; c.position.z = c.userData.z0 ?? (c.userData.z0 = c.position.z); c.position.x = (c.userData.x0 ?? (c.userData.x0 = c.position.x)) + 0.9 * Math.sin(f * 0.012 + i); });
    bucket.rotation.z = 0.12 * Math.sin(f * 0.07);
    const pr = s.press || 0; btn.position.set(0.42, 1.2, 0.18 - 0.16 * pr); btn.scale.set(1 + 0.06 * pr, 1 - 0.06 * pr, 1);
  } };
}
