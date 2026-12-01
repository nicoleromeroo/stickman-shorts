// Central Park rush: park edge + avenue at night at the origin (park is z<0, avenue z>0),
// sunny summer street at x=1000, living room with a couch at x=2000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, R, tree, hills } = api;
  const S0 = 1000, B0 = 2000;
  // ---------- painters (flat with dark seams) ----------
  const towerTex = (k, wall, lit) => P.ctex("tow" + k + (lit ? "L" : "D"), 256, 256, (g, r, W, H) => {
    g.fillStyle = wall; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const on = lit ? r() < 0.55 : false;
      g.fillStyle = lit ? (on ? (r() < 0.5 ? "#ffd884" : "#ffe9b0") : "#1c2440") : P.jit(r, "#5a7a9a", 0.05);
      g.fillRect(x * 64 + 14, y * 64 + 12, 36, 42);
      g.strokeStyle = "rgba(20,20,30,0.55)"; g.lineWidth = 3; g.strokeRect(x * 64 + 14, y * 64 + 12, 36, 42);
    }
    g.strokeStyle = "rgba(30,25,25,0.35)"; g.lineWidth = 2; for (let y = 0; y <= 4; y++) { g.beginPath(); g.moveTo(0, y * 64); g.lineTo(W, y * 64); g.stroke(); }
  });
  const asphalt = (k, dash) => P.ctex("asph" + k, 256, 256, (g, r, W, H) => {
    g.fillStyle = "#4a4c54"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 300; i++) { g.fillStyle = P.jit(r, "#4a4c54", 0.08); g.fillRect(r() * W, r() * H, 3, 3); }
    if (dash) { g.fillStyle = "#f2e6b0"; g.fillRect(0, 122, 150, 12); }
  });
  const paving = P.ctex("pave", 256, 256, (g, r, W, H) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = P.jit(r, "#c8c2b6", 0.05); g.fillRect(x * 64, y * 64, 64, 64); }
    g.strokeStyle = "rgba(60,55,50,0.45)"; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); }
  });
  const stoneWall = P.ctex("pwall", 256, 128, (g, r, W, H) => {
    g.fillStyle = "#9a9288"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) { g.fillStyle = P.jit(r, "#a8a094", 0.08); g.fillRect(x * 56 + (y % 2) * 28 - 20, y * 44 + 3, 52, 38); }
    g.strokeStyle = "rgba(40,36,32,0.5)"; g.lineWidth = 3; for (let y = 0; y <= 3; y++) { g.beginPath(); g.moveTo(0, y * 44); g.lineTo(W, y * 44); g.stroke(); }
  });
  const wallCols = ["#b8846a", "#c9b89a", "#8a8aa0", "#a87a5a", "#d0c6b0", "#7a8a9a"];
  const towerM = (i, lit) => toon("tow" + i + (lit ? "L" : "D"), { map: towerTex(i, wallCols[i % 6], lit) });
  const towers = (ox, zFront, face, lit, x0, x1, seed) => {
    let x = x0, i = seed;
    while (x < x1) {
      const w = 12 + ((i * 7) % 3) * 3, h = 24 + ((i * 13) % 5) * 7;
      const b = tbox(w, h, 14, towerM(i, lit), [4, 4]); at(b, ox + x + w / 2, h / 2, zFront + face * 7);
      const cor = tbox(w + 0.4, 0.8, 14.4, toon("corn" + (i % 3), { color: ["#e8dcc4", "#d0c0a0", "#b8b0a8"][i % 3] }), [4, 4]); at(cor, ox + x + w / 2, h + 0.4, zFront + face * 7);
      x += w + 0.3; i++;
    }
  };
  const roadM = toon("road", { map: asphalt("r", false) }), laneM = toon("lane", { map: asphalt("l", true) }), paveM = toon("pave", { map: paving });
  const street = (ox, zA, zB, x0, x1) => { // road between z=zA..zB with a centre dash line
    const L = x1 - x0, cx = ox + (x0 + x1) / 2, mid = (zA + zB) / 2;
    const r1 = tbox(L, 0.04, zB - zA, roadM, [4, 4]); at(r1, cx, 0.02, mid); r1.castShadow = false;
    const ln = tbox(L, 0.045, 0.6, laneM, [6, 0.6]); at(ln, cx, 0.025, mid); ln.castShadow = false;
  };
  const walk = (ox, zA, zB, x0, x1) => { const s = tbox(x1 - x0, 0.14, zB - zA, paveM, [2, 2]); at(s, ox + (x0 + x1) / 2, 0.07, (zA + zB) / 2); s.castShadow = false; };
  // lamp posts
  const poleM = toon("pole", { color: "#2a2e2a" }), glowM = unlit("glow", { color: "#ffe6a8" });
  const lamp = (x, z, halo) => { const p = cyl(0.07, 0.1, 3.6, poleM, 8); at(p, x, 1.8, z); const h = sph(0.28, glowM, scene, 10); at(h, x, 3.75, z); };
  // cars along x; returns {door} pivot for the hero car
  const carCols = ["#f2c23a", "#e2453c", "#3a6ad0", "#e8e4d8", "#2f8a6a", "#f2c23a"];
  const glassM = toon("glass", { color: "#2a3a5a" }), tyreM = toon("tyre", { color: "#1c1c20" }), headM = unlit("head", { color: "#fff6d0" }), tailM = unlit("tail", { color: "#ff3a2a" });
  const car = (x, z, dir, ci, withDoor = false) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = dir > 0 ? 0 : Math.PI; scene.add(g);
    const bm = toon("car" + ci, { color: carCols[ci % 6] });
    const body = tbox(4.2, 0.75, 1.8, bm, [4, 4], g); body.position.y = 0.72;
    const cab = tbox(2.3, 0.65, 1.62, bm, [4, 4], g); cab.position.set(-0.2, 1.42, 0);
    for (const s of [-1, 1]) { const wdw = tbox(1.9, 0.45, 0.04, glassM, [2, 2], g); wdw.position.set(-0.2, 1.45, s * 0.82); }
    const ws = tbox(0.04, 0.5, 1.5, glassM, [2, 2], g); ws.position.set(0.96, 1.44, 0);
    for (const [wx, wz] of [[1.35, 0.9], [-1.35, 0.9], [1.35, -0.9], [-1.35, -0.9]]) { const w = cyl(0.36, 0.36, 0.26, tyreM, 14, g); w.rotation.x = Math.PI / 2; w.position.set(wx, 0.36, wz); }
    for (const s of [-1, 1]) { const hl = sph(0.13, headM, g, 8); hl.position.set(2.1, 0.8, s * 0.6); const tl = sph(0.11, tailM, g, 8); tl.position.set(-2.1, 0.85, s * 0.6); }
    if (ci % 6 === 0 || ci % 6 === 5) { const sign = tbox(0.7, 0.22, 0.3, toon("roofsign", { color: "#fff6d0" }), [1, 1], g); sign.position.set(-0.2, 1.86, 0); }
    let door = null;
    if (withDoor) { // driver door on the -z side (local), pivot at its front edge
      door = new THREE.Group(); door.position.set(0.35, 0, -0.92); g.add(door);
      const dp = tbox(1.15, 1.25, 0.07, bm, [4, 4], door); dp.position.set(-0.58, 1.05, 0);
      const dw = tbox(0.9, 0.42, 0.075, glassM, [2, 2], door); dw.position.set(-0.6, 1.45, 0);
      const seat = tbox(0.6, 0.12, 0.6, toon("seat", { color: "#3a2a22" }), [1, 1], g); seat.position.set(-0.3, 0.95, -0.45);
    }
    return door;
  };

  // ================= NIGHT: park edge + avenue (origin) =================
  const ground = tbox(900, 1, 900, toon("gr", { map: P.grass("cp", "#6a9a48") }), [8, 8]); at(ground, 0, -0.5, -300); ground.castShadow = false;
  hills(0, -200, 22, 1400);
  // park wall along z=0 with an entrance gap at x=0
  const wallM = toon("pwall", { map: stoneWall });
  for (const s of [-1, 1]) { const w = tbox(80, 0.9, 0.5, wallM, [2, 1]); at(w, s * 42.6, 0.45, -0.1); const post = tbox(0.8, 1.6, 0.8, wallM, [1, 1]); at(post, s * 2.7, 0.8, -0.1); const cap = sph(0.35, toon("pcap", { color: "#b0a898" }), scene, 10); at(cap, s * 2.7, 1.75, -0.1); }
  walk(0, 0.15, 5, -90, 90);
  street(0, 5, 15, -90, 90);
  walk(0, 15, 19, -90, 90);
  towers(0, 19, 1, true, -90, 90, 0);
  const path = tbox(4.4, 0.12, 130, toon("cpath", { map: P.gravel() }), [4, 4]); at(path, 0, 0.06, -65); path.castShadow = false;
  const RP = P.rng(77);
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, z = -6 - i * 4.6 - RP() * 2; tree(s * (6.5 + RP() * 7), z, 0.9 + RP() * 0.35); }
  for (let i = 0; i < 16; i++) tree(-30 + RP() * 60 + (RP() < 0.5 ? -30 : 30), -10 - RP() * 110, 1.0 + RP() * 0.3);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) lamp(s * 2.8, -4 - i * 12, true);
  for (let i = -5; i <= 5; i++) lamp(i * 14 + 7, 4.4, true);
  car(-26, 7.5, 1, 1); car(-14, 7.5, 1, 2); car(9, 7.5, 1, 3); car(22, 7.5, 1, 4);
  car(-20, 12.5, -1, 5); car(-6, 12.5, -1, 2); car(6, 12.5, -1, 0); car(19, 12.5, -1, 4);
  const heroDoor = car(-2, 7.5, 1, 0, true);

  // ================= DAY: summer street (x=1000) =================
  const g2 = tbox(300, 1, 300, toon("gr2", { map: P.grass("st", "#7fae55") }), [8, 8]); at(g2, S0, -0.5, 0); g2.castShadow = false;
  walk(S0, -1, 5, -70, 70);
  street(S0, 5, 13, -70, 70);
  walk(S0, 13, 17, -70, 70);
  towers(S0, -1, -1, false, -70, 70, 3);
  towers(S0, 17, 1, false, -70, 70, 5);
  for (let i = -4; i <= 4; i++) tree(S0 + i * 11 + 4, 4.2, 0.75);
  car(S0 - 15, 7, 1, 2); car(S0 + 12, 11, -1, 0); car(S0 + 28, 7, 1, 4);

  // ================= living room (x=2000) =================
  const fl = tbox(10, 0.3, 9, toon("parq", { map: P.parquet() }), [2, 2]); at(fl, B0, -0.15, 0.5);
  const lw = toon("lroom", { color: "#e8a86a" });
  const back = tbox(10, 3.6, 0.3, lw, [4, 4]); at(back, B0, 1.8, -3.15); back.castShadow = false;
  for (const s of [-1, 1]) { const w = tbox(0.3, 3.6, 9, lw, [4, 4]); at(w, B0 + s * 5, 1.8, 0.5); w.castShadow = false; }
  const sofaM = toon("sofa", { color: "#3f8a9a" }), sofaD = toon("sofaD", { color: "#2f6a7a" });
  const base = tbox(2.8, 0.42, 1.0, sofaD, [2, 2]); at(base, B0 - 0.6, 0.21, -2.3);
  const sback = tbox(2.8, 0.7, 0.3, sofaM, [2, 2]); at(sback, B0 - 0.6, 0.77, -2.75);
  for (const s of [-1, 1]) { const arm = tbox(0.3, 0.62, 1.0, sofaM, [2, 2]); at(arm, B0 - 0.6 + s * 1.4, 0.52, -2.3); }
  const cushions = [];
  for (const s of [-1, 1]) { const c = tbox(1.2, 0.2, 0.86, sofaM, [2, 2]); at(c, B0 - 0.6 + s * 0.62, 0.52, -2.24); cushions.push(c); }
  const rug = tbox(3.4, 0.03, 2.2, toon("rug", { map: P.carpet() }), [2, 2]); at(rug, B0 - 0.6, 0.015, -0.6); rug.castShadow = false;
  const tbl = tbox(1.2, 0.08, 0.6, toon("ctab", { map: P.wood("ct", "#8a5a34") }), [1, 1]); at(tbl, B0 - 0.6, 0.42, -0.9);
  for (const [dx, dz] of [[-0.5, -0.22], [0.5, -0.22], [-0.5, 0.22], [0.5, 0.22]]) { const lg = tbox(0.06, 0.4, 0.06, toon("ctab2", { color: "#6a4024" }), [1, 1]); at(lg, B0 - 0.6 + dx, 0.2, -0.9 + dz); }
  const snack = cyl(0.14, 0.1, 0.16, toon("bowl", { color: "#e2453c" }), 12); at(snack, B0 - 0.9, 0.54, -0.9);
  const win = unlit("lwin", { color: "#7ab8e8" }); const ww = tbox(1.4, 1.1, 0.04, win, [1, 1]); at(ww, B0 - 3.2, 2.0, -2.98);
  const frame = toon("wfr", { color: "#fbf7ec" }); for (const [dx, dy, w, h] of [[0, 0.58, 1.5, 0.08], [0, -0.58, 1.5, 0.08], [-0.72, 0, 0.08, 1.2], [0.72, 0, 0.08, 1.2], [0, 0, 0.06, 1.1]]) { const b = tbox(w, h, 0.06, frame, [1, 1]); at(b, B0 - 3.2 + dx, 2.0 + dy, -2.96); }
  // door in the back wall, right, pivot at the left edge
  const doorG = new THREE.Group(); doorG.position.set(B0 + 2.2, 0, -2.98); scene.add(doorG);
  const dp = tbox(1.1, 2.3, 0.08, toon("ldoor", { map: P.wood("ld", "#7a5030") }), [1, 1], doorG); dp.position.set(0.55, 1.15, 0);
  const knob = sph(0.05, toon("knob", { color: "#e8b53a" }), doorG, 8); knob.position.set(0.95, 1.05, 0.08);
  const hole = tbox(1.1, 2.3, 0.02, unlit("hall", { color: "#fff2cf" }), [1, 1]); at(hole, B0 + 2.75, 1.15, -3.02);
  for (const x of [B0 + 2.15, B0 + 3.35]) { const f = tbox(0.1, 2.4, 0.12, frame, [1, 1]); at(f, x, 1.2, -2.98); }
  const ft = tbox(1.3, 0.1, 0.12, frame, [1, 1]); at(ft, B0 + 2.75, 2.4, -2.98);
  const plant = cyl(0.22, 0.18, 0.45, toon("pot", { color: "#c0603a" }), 12); at(plant, B0 + 1.3, 0.22, -2.6);
  const leaves = sph(0.45, api.leafM[0], scene, 10); at(leaves, B0 + 1.3, 0.85, -2.6); leaves.scale.y = 1.3;
  const fl2 = cyl(0.03, 0.03, 1.6, poleM, 8); at(fl2, B0 - 2.4, 0.8, -2.6); const shade = cyl(0.18, 0.32, 0.36, toon("shade", { color: "#fff2cf" }), 14); at(shade, B0 - 2.4, 1.72, -2.6);

  return {
    update(st) {
      if (heroDoor) heroDoor.rotation.y = -(st.door ?? 0) * 1.1;
      doorG.rotation.y = (st.ldoor ?? 0) * 1.4;
      const d = st.dent ?? 0; cushions[1].scale.y = 1 - 0.35 * d; cushions[1].position.y = 0.52 - 0.035 * d;
    },
  };
}
