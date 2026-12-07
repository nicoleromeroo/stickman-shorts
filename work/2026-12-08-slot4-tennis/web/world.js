// Tennis-for-Two sets: living room today (origin) and a 1958 science-lab visitors' hall (x=1000) with exhibit charts,
// a glass case of wires, the game table with an oscilloscope box, a physicist's desk corner and a parts crate.
// No real logos, no show/trophy imagery.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at } = api;
  const K0 = 1000;
  const R = P.rng(1208);
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const win = (x, y, z, w, h, sky, ry = 0) => {
    const pane = tbox(w, h, 0.04, unlit("win" + sky, { color: sky }), [1, 1]); at(pane, x, y, z, ry);
    const fr = toon("wfr", { color: "#fbf7ec" });
    for (const [dx, dy, ww, hh] of [[0, h / 2, w + 0.1, 0.07], [0, -h / 2, w + 0.1, 0.07], [-w / 2, 0, 0.07, h], [w / 2, 0, 0.07, h], [0, 0, 0.05, h], [0, 0, w, 0.05]]) { const b = tbox(ww, hh, 0.07, fr, [1, 1]); at(b, x + dx * Math.cos(ry), y + dy, z + 0.02 - dx * Math.sin(ry), ry); }
  };

  // ================= LIVING ROOM (origin) =================
  const lw = toon("lrW", { map: stripes("lrw", "#e6defa", "#dad0f2", 16) });
  const lf = tbox(8, 0.3, 8, toon("lrF", { map: P.parquet() }), [2, 2]); at(lf, 0, -0.15, -0.5);
  const lb = tbox(8, 3, 0.3, lw, [4, 3]); at(lb, 0, 1.5, -4.5); lb.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.3, 3, 8, lw, [4, 3]); at(sw, s * 4, 1.5, -0.5); sw.castShadow = false; }
  const rug = tbox(3.4, 0.03, 2.4, toon("rug", { color: "#2fa38a" }), [1, 1]); at(rug, 0, 0.015, -1.6); rug.castShadow = false;
  const sofaM = toon("sofa", { map: P.cloth(), color: "#e2763c" }), sofaD = toon("sofaD", { color: "#b85a2c" });
  const seat = tbox(2.8, 0.45, 1.0, sofaM, [1, 1]); at(seat, 0, 0.32, -3.3);
  const back = tbox(2.8, 0.75, 0.3, sofaD, [1, 1]); at(back, 0, 0.82, -3.85);
  for (const s of [-1, 1]) { const arm = tbox(0.3, 0.7, 1.1, sofaD, [1, 1]); at(arm, s * 1.5, 0.45, -3.35); }
  for (const s of [-1, 1]) { const cu = tbox(0.5, 0.45, 0.15, toon("cush" + s, { color: s < 0 ? "#ffe066" : "#7ad0ff" }), [1, 1]); at(cu, s * 1.0, 0.75, -3.6); cu.rotation.z = s * 0.15; }
  win(-2.2, 1.9, -4.32, 1.3, 1.1, "#2c3c6e");
  const lampP = cyl(0.03, 0.03, 1.6, toon("lampP", { color: "#2a2632" }), 6); at(lampP, 2.3, 0.8, -3.6);
  const lampS = cyl(0.18, 0.3, 0.35, unlit("lampS", { color: "#ffe6a8" }), 14); at(lampS, 2.3, 1.7, -3.6);
  const shelf = tbox(1.2, 0.05, 0.3, toon("shelfL", { color: "#7a4e2c" }), [1, 1]); at(shelf, 1.6, 2.0, -4.25);
  for (let i = 0; i < 4; i++) { const b = tbox(0.12, 0.3, 0.22, toon("bk" + i, { color: ["#e2453c", "#ffe066", "#3a7ad0", "#9be36a"][i] }), [1, 1]); at(b, 1.15 + i * 0.16, 2.17, -4.25); }
  // fairy-light-free shelf trophy-less; a small plant
  const pot = cyl(0.12, 0.09, 0.2, toon("pot", { color: "#c86a3a" }), 10); at(pot, -3.3, 0.1, -3.9);
  const plant = sph(0.3, toon("plant", { color: "#4a9a4a" }), scene, 10); at(plant, -3.3, 0.45, -3.9);
  const glow = tbox(2.4, 0.01, 1.6, unlit("tvglow", { color: "#6a8ad8", transparent: true }), [1, 1]); glow.material.opacity = 0.2; at(glow, 0, 0.035, -2.0);

  // ================= 1958 LAB HALL (x=1000) =================
  const tiles = P.ctex("labTiles", 512, 512, (g, r, W, H) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = P.jit(r, (i + j) % 2 ? "#d8d2c0" : "#8a9a8a", 0.05); g.fillRect(i * 64, j * 64, 64, 64); } g.strokeStyle = "rgba(40,40,40,0.35)"; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); } });
  const wallM = toon("labW", { map: P.ctex("labw", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8d4c4"; g.fillRect(0, 0, W, H); g.fillStyle = "#8ab09a"; g.fillRect(0, H * 0.72, W, H * 0.28); g.fillStyle = "rgba(40,60,50,0.5)"; g.fillRect(0, H * 0.72 - 3, W, 4); }) });
  const fl = tbox(18, 0.3, 22, toon("labF", { map: tiles }), [4, 5]); at(fl, K0, -0.15, -2);
  const WH = 4.6, BZ = -11;
  const bw = tbox(18, WH, 0.3, wallM, [5, 1]); at(bw, K0, WH / 2, BZ); bw.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.3, WH, 22, wallM, [6, 1]); at(sw, K0 + s * 9, WH / 2, -2); sw.castShadow = false; }
  const ceil = tbox(18, 0.2, 22, toon("labC", { color: "#e8e4d8" }), [4, 4]); at(ceil, K0, WH + 0.1, -2); ceil.castShadow = false;
  for (let i = 0; i < 4; i++) for (const x of [-3, 3]) { const l = tbox(1.6, 0.08, 0.3, unlit("tube", { color: "#fffbe8" }), [1, 1]); at(l, K0 + x, WH - 0.05, -9 + i * 3.2); }
  for (const z of [-8, -4]) win(K0 - 8.84, 2.6, z, 1.8, 1.4, "#cfe6f6", Math.PI / 2);
  // banner over the back wall
  const ban = tbox(5.2, 0.8, 0.03, toon("banner", { map: P.signTex("vday", "VISITORS' DAY", "#c0353a", "#fff6e0", 1024, 160, "bold 92px Arial Black, Impact") }), [5.2, 0.8]); at(ban, K0, 3.5, BZ + 0.17);
  // wall charts (generic line graphs, tables, a sine wave)
  const chart = (k) => P.ctex("chart" + k, 256, 320, (g, r, W, H) => {
    g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, W, H); g.strokeStyle = "#2a2632"; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, H - 6);
    g.fillStyle = "#2a4fb0"; g.fillRect(20, 20, W - 40, 26);
    g.strokeStyle = "#9aa4b8"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(24, 80 + i * 36); g.lineTo(W - 24, 80 + i * 36); g.stroke(); }
    g.strokeStyle = ["#e2453c", "#2f8a5a", "#d89a2a", "#7a4ac0"][k % 4]; g.lineWidth = 6; g.beginPath();
    for (let x = 0; x <= 200; x += 8) { const y = k % 2 ? 250 - x * 0.8 + 20 * Math.sin(x * 0.08) : 170 + 60 * Math.sin(x * 0.06 + k); x ? g.lineTo(28 + x, y) : g.moveTo(28 + x, y); } g.stroke();
  }, { repeat: false });
  for (let i = 0; i < 6; i++) { const c = tbox(1.0, 1.25, 0.03, toon("chM" + i, { map: chart(i) }), [1, 1.25]); at(c, K0 - 6 + i * 2.4 + (i > 2 ? 0.4 : -0.4), 2.1, BZ + 0.17); }
  for (let i = 0; i < 3; i++) { const c = tbox(1.0, 1.25, 0.03, toon("chS" + i, { map: chart(i + 2) }), [1, 1.25]); at(c, K0 - 8.83, 2.1, -1 + i * 1.8, Math.PI / 2); }
  // exhibit tables along the back + a glass case with tubes and wires
  const tblM = toon("tbl", { map: P.wood("tbl", "#8a5a34") }), clothM = toon("tcloth", { color: "#2e4a6a" });
  const table = (x, z, w = 2.2, d = 0.9) => { const t = tbox(w, 0.85, d, clothM, [1, 1]); at(t, x, 0.425, z); const top = tbox(w + 0.05, 0.05, d + 0.05, tblM, [1, 1]); at(top, x, 0.87, z); };
  table(K0 - 4.2, BZ + 1.2); table(K0 + 4.2, BZ + 1.2);
  // glass case on the left table (wires + valves inside)
  const glass = toon("glass", { color: "#cfeaff", ink: false }); glass.transparent = true; glass.opacity = 0.3; glass.depthWrite = false;
  const gc = tbox(1.6, 0.9, 0.7, glass, [1, 1]); at(gc, K0 - 4.2, 1.35, BZ + 1.2); gc.castShadow = false;
  for (let i = 0; i < 5; i++) { const v = cyl(0.07, 0.07, 0.28, unlit("valve", { color: "#ffcc7a" }), 10); at(v, K0 - 4.8 + i * 0.3, 1.05, BZ + 1.2); }
  for (let i = 0; i < 4; i++) { const w = tbox(1.3, 0.025, 0.025, toon("wire" + i, { color: ["#e2453c", "#2a4fb0", "#ffe066", "#2f8a5a"][i] }), [1, 1]); at(w, K0 - 4.2, 1.25 + i * 0.08, BZ + 1.1 + (i % 2) * 0.15, 0, ); w.rotation.z = (i - 1.5) * 0.08; }
  // right table: a big coil + a dial box
  const coil = cyl(0.25, 0.25, 0.6, toon("coil", { color: "#c4783a" }), 14); at(coil, K0 + 3.8, 1.2, BZ + 1.2);
  const dial = tbox(0.6, 0.45, 0.4, toon("dialbox", { color: "#5a6a7a" }), [1, 1]); at(dial, K0 + 4.7, 1.1, BZ + 1.2);
  const dface = cyl(0.14, 0.14, 0.02, unlit("dface", { color: "#fbf7ec" }), 16); dface.rotation.x = Math.PI / 2; at(dface, K0 + 4.7, 1.12, BZ + 1.41); dface.rotation.x = Math.PI / 2;
  // "DO NOT TOUCH" sign on the glass case
  const dnt = tbox(0.9, 0.28, 0.02, toon("dnt", { map: P.signTex("dnt", "DO NOT TOUCH", "#fff6e0", "#c0353a", 512, 160, "bold 50px Arial Black, Impact") }), [0.9, 0.28]); at(dnt, K0 - 4.2, 2.0, BZ + 1.68);
  // rope barrier in front of the exhibits
  for (let i = 0; i < 5; i++) { const p = cyl(0.04, 0.05, 0.9, toon("stanch", { color: "#c8a24a" }), 8); at(p, K0 - 6 + i * 1.0, 0.45, BZ + 2.4); }
  const rope = tbox(4.0, 0.05, 0.05, toon("rope", { color: "#a02c2c" }), [1, 1]); at(rope, K0 - 4, 0.8, BZ + 2.4);

  // ---- the game table (centre, z = -3.2), in a group shown from shot F on ----
  const GZ = -3.2;
  const gameG = new THREE.Group(); scene.add(gameG);
  const gt = tbox(1.8, 0.85, 0.9, toon("gtc", { color: "#7a3a2c" }), [1, 1], gameG); at(gt, K0, 0.425, GZ);
  const gtt = tbox(1.85, 0.05, 0.95, tblM, [1, 1], gameG); at(gtt, K0, 0.87, GZ);
  const comp = tbox(1.2, 0.55, 0.5, toon("comp", { color: "#6a7a8a" }), [1, 1], gameG); at(comp, K0, 1.17, GZ - 0.2);
  for (let i = 0; i < 6; i++) { const k = cyl(0.035, 0.035, 0.03, toon("ck", { color: "#22222a" }), 8, gameG); at(k, K0 - 0.45 + i * 0.18, 1.0, GZ + 0.06); k.rotation.x = Math.PI / 2; }
  const scopeB = tbox(0.62, 0.5, 0.5, toon("scope", { color: "#3a4a5a" }), [1, 1], gameG); at(scopeB, K0, 1.7, GZ - 0.15);
  for (const s of [-1, 1]) {
    const cb = tbox(0.18, 0.08, 0.14, toon("ctl", { color: "#2a2632" }), [1, 1], gameG); at(cb, K0 + s * 0.65, 0.93, GZ + 0.28);
    const kn = cyl(0.035, 0.035, 0.05, toon("ctlk", { color: "#e8e4d8" }), 10, gameG); at(kn, K0 + s * 0.65 - 0.03, 0.99, GZ + 0.28);
    const bt = cyl(0.02, 0.02, 0.03, toon("ctlb", { color: "#e2453c" }), 8, gameG); at(bt, K0 + s * 0.65 + 0.05, 0.98, GZ + 0.28);
  }
  const sign2 = tbox(0.9, 0.24, 0.02, toon("tsign", { map: P.signTex("tsign", "PLAY TENNIS!", "#ffe066", "#2a2632", 512, 140, "bold 66px Arial Black, Impact") }), [0.9, 0.24], gameG); at(sign2, K0, 2.15, GZ - 0.2);
  const crateG = new THREE.Group(); scene.add(crateG);

  // ---- physicist's desk corner (x = K0+6, z = -3) ----
  const PX = K0 + 6, PZ = -3.4;
  const desk = tbox(1.7, 0.08, 0.85, toon("desk", { map: P.wood("desk", "#8a5a34") }), [1, 1]); at(desk, PX, 0.76, PZ);
  const front = tbox(1.7, 0.72, 0.06, toon("deskF", { color: "#6a4424" }), [1, 1]); at(front, PX, 0.38, PZ + 0.4);
  for (const s of [-1, 1]) { const leg = tbox(0.06, 0.72, 0.8, toon("deskL", { color: "#5a3a22" }), [1, 1]); at(leg, PX + s * 0.8, 0.36, PZ); }
  const dl = cyl(0.02, 0.02, 0.4, toon("dl", { color: "#2a2632" }), 6); at(dl, PX - 0.6, 0.98, PZ - 0.25);
  const ds = cyl(0.08, 0.16, 0.16, toon("dsh", { color: "#2f8a5a" }), 10); at(ds, PX - 0.55, 1.2, PZ - 0.25);
  const books = [["#e2453c", 0.3], ["#2a4fb0", 0.26], ["#ffe066", 0.22]];
  books.forEach(([c, h], i) => { const b = tbox(0.3, 0.06, 0.22, toon("db" + i, { color: c }), [1, 1]); at(b, PX + 0.6, 0.83 + i * 0.06, PZ - 0.2, 0.1 * i); });
  const bb = tbox(2.4, 1.3, 0.05, toon("bboard", { color: "#2f4a3a" }), [1, 1]); at(bb, PX, 2.0, PZ - 1.0);
  const bbF = tbox(2.5, 0.08, 0.1, toon("bbF", { color: "#8a5a34" }), [1, 1]); at(bbF, PX, 1.33, PZ - 0.95);
  // chalk scribbles on the board (generic)
  const chalk = tbox(2.2, 1.1, 0.01, toon("chalk", { ink: false, map: P.ctex("chalkT", 512, 256, (g) => { g.clearRect(0, 0, 512, 256); g.strokeStyle = "rgba(240,240,230,0.85)"; g.lineWidth = 5; g.beginPath(); for (let x = 20; x < 240; x += 4) { const y = 160 - Math.abs(Math.sin(x * 0.03)) * 90; x === 20 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); g.beginPath(); g.moveTo(130, 200); g.lineTo(130, 120); g.stroke(); g.font = "bold 34px Comic Sans MS"; g.fillStyle = "rgba(240,240,230,0.85)"; g.fillText("g = 9.8", 300, 80); g.fillText("x(t), y(t)", 290, 150); g.fillText("?", 440, 210); }, { repeat: false }) }), [1, 1]);
  chalk.material.transparent = true; chalk.material.alphaTest = 0.1; chalk.castShadow = false; at(chalk, PX, 2.0, PZ - 0.97);
  // ---- parts crate (near the right exhibit, z = -6) ----
  const crate = tbox(1.0, 0.6, 0.8, toon("crate", { map: P.ctex("crateP", 256, 256, (g, r, W, H) => { for (let i = 0; i < 5; i++) { g.fillStyle = P.jit(r, "#c8945a", 0.08); g.fillRect(0, i * 52, W, 50); g.fillStyle = "rgba(40,25,10,0.5)"; g.fillRect(0, i * 52 + 50, W, 2); } g.fillStyle = "rgba(40,30,30,0.8)"; g.font = "bold 60px Arial Black"; g.textAlign = "center"; g.fillText("PARTS", W / 2, H / 2 + 20); }, { repeat: false }) }), [1.0, 0.6]);
  at(crate, K0 + 0.8, 0.3, GZ + 1.0); crateG.add(crate);

  // ---- 1958 visitors in the far background (static depth extras are cards in story.js) ----
  return { update(state) { gameG.visible = !!state.game; crateG.visible = !!state.crate; } };
}
