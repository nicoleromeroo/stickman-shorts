// Christmas song: snowy shopping street at the origin, the "chart stairs" stage at x=1000 (night), a cosy living room at x=2000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, building, hills } = api;
  const S1 = 1000, B0 = 2000;
  const snowTex = P.ctex("snowg", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3f8"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#e2e9f2", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  // ================= street (origin) =================
  const ground = tbox(600, 1, 600, toon("snowG", { map: snowTex }), [6, 6]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  hills(0, 0, 22, 1300);
  const street = tbox(80, 0.06, 8, toon("cob", { map: P.cobble() }), [3, 3]); at(street, 0, 0.03, -3.2); street.castShadow = false;
  const walk = tbox(80, 0.12, 2.6, toon("swalk", { map: snowTex }), [3, 3]); at(walk, 0, 0.06, 1.8); walk.castShadow = false;
  building(-11, -14.5, 0, 6, 3, 0); building(9, -14.5, 0, 6, 3, 1); building(-30, -14.5, 0, 6, 4, 2); building(27, -14.5, 0, 5, 3, 3);
  building(-4, 14.5, Math.PI, 6, 3, 3); building(16, 14.5, Math.PI, 6, 3, 2);
  // fairy lights along the shopfronts + across the street
  const bulbC = ["#ff5a4a", "#ffe066", "#7ad0ff", "#9be36a"];
  for (let i = 0; i < 70; i++) { const x = -34 + i * 1.0; const b = sph(0.1, unlit("bulb" + (i % 4), { color: bulbC[i % 4] }), scene, 8); at(b, x, 3.85 + 0.12 * Math.sin(i * 0.9), -7.85); }
  for (let k = 0; k < 3; k++) for (let i = 0; i <= 16; i++) { const t = i / 16, z = -7.8 + t * 15.4, y = 6.2 - 1.2 * Math.sin(Math.PI * t); const b = sph(0.11, unlit("bulb" + ((i + k) % 4), { color: bulbC[(i + k) % 4] }), scene, 8); at(b, -12 + k * 10, y, z); }
  // Christmas tree
  const treeM = [toon("xt1", { color: "#2f7a4a" }), toon("xt2", { color: "#3a8a52" })];
  const xtree = (x, z, s) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    const t = cyl(0.25, 0.3, 0.8, toon("xtt", { color: "#6a4a32" }), 8, g); t.position.y = 0.4;
    for (let i = 0; i < 4; i++) { const c = cyl(0.1, 2.2 - i * 0.45, 1.5, treeM[i % 2], 12, g); c.position.y = 1.4 + i * 0.95; }
    for (let i = 0; i < 26; i++) { const a = i * 2.4, h = 1.0 + (i / 26) * 3.4, r = (2.1 - (h - 1.0) * 0.5) * 0.95; const o = sph(0.13, unlit("orn" + (i % 4), { color: bulbC[i % 4] }), g, 8); o.position.set(Math.cos(a) * r, h, Math.sin(a) * r); }
    const star = sph(0.28, unlit("star", { color: "#ffe066" }), g, 10); star.position.y = 5.0;
    return g;
  };
  xtree(6.5, -5.5, 1.1);
  // lamp + speaker box on a pole behind the teen
  const poleM = toon("pole", { color: "#2a2e2a" });
  const pole = cyl(0.07, 0.09, 3.4, poleM, 8); at(pole, -0.75, 1.7, -1.6);
  const spk = tbox(0.5, 0.7, 0.4, toon("spk", { color: "#2a2632" }), [1, 1]); at(spk, -0.75, 2.6, -1.35);
  for (const y of [2.42, 2.78]) { const c = cyl(0.13 + (y < 2.5 ? 0.04 : 0), 0.13 + (y < 2.5 ? 0.04 : 0), 0.05, toon("cone", { color: "#5a5468" }), 14); c.rotation.x = Math.PI / 2; at(c, -0.75, y, -1.13); }
  for (const x of [-20, -8, 4, 18]) { const p2 = cyl(0.07, 0.09, 3.6, poleM, 8); at(p2, x, 1.8, 2.9); const h = sph(0.26, unlit("glow", { color: "#ffe6a8" }), scene, 10); at(h, x, 3.7, 2.9); }

  // ================= chart stairs (x=1000) =================
  const floor = tbox(80, 1, 80, toon("stageF", { map: P.ctex("stagefl", 256, 256, (g, r, W, H) => { g.fillStyle = "#2a2650"; g.fillRect(0, 0, W, H); g.strokeStyle = "rgba(10,8,30,0.6)"; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); } }) }), [3, 3]);
  at(floor, S1, -0.5, -4); floor.castShadow = false;
  const stepCols = ["#5a4ab0", "#4a6ad0"];
  for (let i = 0; i < 10; i++) {
    const top = 0.45 * (i + 1), z = -i * 1.3, gold = i === 9;
    const s = tbox(3.2, top, 1.3, toon(gold ? "stepG" : "step" + (i % 2), { color: gold ? "#f2c23a" : stepCols[i % 2] }), [2, 2]); at(s, S1, top / 2, z);
    const n = 10 - i;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.36), unlit("plate" + n, { map: P.signTex("pl" + n, "#" + n, gold ? "#b8262e" : "#fbf3de", gold ? "#fff6d0" : "#241726", 256, 92, "bold 64px Georgia, serif") }));
    plate.userData.kind = "world"; at(plate, S1, 0.45 * i + 0.225, z + 0.66); scene.add(plate);
  }
  // the #1 board above the top step
  const bp = cyl(0.08, 0.08, 2.6, poleM, 8); at(bp, S1, 5.6, -12.5);
  const board = tbox(2.2, 1.3, 0.14, toon("board", { color: "#b8262e" }), [2, 2]); at(board, S1, 6.9, -12.5);
  const bsign = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.05), unlit("bsign", { map: P.signTex("bs1", "#1", "#f2c23a", "#241726", 256, 140, "bold 110px Georgia, serif") }));
  bsign.userData.kind = "world"; at(bsign, S1, 6.9, -12.42); scene.add(bsign);
  // stage lamps
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const l = sph(0.22, unlit("slamp" + (i % 2), { color: i % 2 ? "#ffe066" : "#ff8ac0" }), scene, 10); at(l, S1 + s * 3.0, 0.45 * (i * 1.4 + 1) + 0.6, -i * 1.3 * 1.4); }
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const l = sph(0.5, unlit("far" + (i % 3), { color: ["#ff8ac0", "#7ad0ff", "#ffe066"][i % 3] }), scene, 8); at(l, S1 + Math.cos(a) * 30, 6 + (i % 3) * 3, -6 + Math.sin(a) * 30); }
  // money pile (scaled by st.cash)
  const pile = new THREE.Group(); pile.position.set(S1 - 2.3, 0, 2.0); scene.add(pile);
  const cashTex = P.ctex("cashb", 128, 128, (g, r, W, H) => { g.fillStyle = "#8fc070"; g.fillRect(0, 0, W, H); g.strokeStyle = "#4f7a3a"; g.lineWidth = 5; for (let y = 0; y <= 4; y++) { g.beginPath(); g.moveTo(0, y * 32); g.lineTo(W, y * 32); g.stroke(); } g.fillStyle = "#c8e8a8"; g.fillRect(48, 0, 32, H); });
  const cashM = toon("cashM", { map: cashTex });
  const bricks = [];
  const R2 = P.rng(9);
  for (let lay = 0; lay < 6; lay++) { const n = 6 - lay; for (let i = 0; i < n; i++) for (let j = 0; j < Math.max(1, n - 2); j++) {
    const b = tbox(0.42, 0.22, 0.24, cashM, [0.42, 0.22], pile); b.position.set((i - (n - 1) / 2) * 0.44 + (R2() - 0.5) * 0.06, 0.11 + lay * 0.22, (j - (Math.max(1, n - 2) - 1) / 2) * 0.27); b.rotation.y = (R2() - 0.5) * 0.4; bricks.push({ b, lay });
  } }

  // ================= living room (x=2000) =================
  const fl = tbox(10, 0.3, 9, toon("parq", { map: P.parquet() }), [2, 2]); at(fl, B0, -0.15, 0.5);
  const lw = toon("lroom", { color: "#e8b88a" });
  const back = tbox(10, 3.6, 0.3, lw, [4, 4]); at(back, B0, 1.8, -3.15); back.castShadow = false;
  for (const s of [-1, 1]) { const w = tbox(0.3, 3.6, 9, lw, [4, 4]); at(w, B0 + s * 5, 1.8, 0.5); w.castShadow = false; }
  const rug = tbox(3.4, 0.03, 2.2, toon("rug", { map: P.carpet() }), [2, 2]); at(rug, B0, 0.015, -0.4); rug.castShadow = false;
  const cab = tbox(1.8, 0.7, 0.6, toon("cab", { map: P.wood("cb", "#8a5a34") }), [1, 1]); at(cab, B0 + 0.1, 0.35, -2.65);
  const boom = tbox(1.0, 0.48, 0.32, toon("boom", { color: "#3a3646" }), [1, 1]); at(boom, B0 + 0.1, 0.94, -2.62);
  for (const s of [-1, 1]) { const c = cyl(0.16, 0.16, 0.04, toon("bcone", { color: "#7a7488" }), 16); c.rotation.x = Math.PI / 2; at(c, B0 + 0.1 + s * 0.3, 0.92, -2.45); const d = cyl(0.06, 0.06, 0.05, toon("bdot", { color: "#2a2632" }), 10); d.rotation.x = Math.PI / 2; at(d, B0 + 0.1 + s * 0.3, 0.92, -2.43); }
  const handle = tbox(0.7, 0.06, 0.06, toon("boom", { color: "#3a3646" }), [1, 1]); at(handle, B0 + 0.1, 1.28, -2.62);
  for (const s of [-1, 1]) { const hp = tbox(0.06, 0.12, 0.06, toon("boom", { color: "#3a3646" }), [1, 1]); at(hp, B0 + 0.1 + s * 0.32, 1.22, -2.62); }
  const dial = tbox(0.24, 0.12, 0.02, unlit("dial", { color: "#ffe066" }), [1, 1]); at(dial, B0 + 0.1, 1.06, -2.45);
  // window with a snowy night outside (glass plane), frame
  const win = unlit("lwin", { color: "#3a5a9a" }); const ww = tbox(1.4, 1.1, 0.04, win, [1, 1]); at(ww, B0 - 1.3, 2.0, -2.98);
  const frame = toon("wfr", { color: "#fbf7ec" }); for (const [dx, dy, w, h] of [[0, 0.58, 1.5, 0.08], [0, -0.58, 1.5, 0.08], [-0.72, 0, 0.08, 1.2], [0.72, 0, 0.08, 1.2], [0, 0, 0.06, 1.1]]) { const b = tbox(w, h, 0.06, frame, [1, 1]); at(b, B0 - 1.3 + dx, 2.0 + dy, -2.96); }
  const sill = tbox(1.6, 0.06, 0.2, frame, [1, 1]); at(sill, B0 - 1.3, 1.4, -2.9);
  xtree(B0 - 3.2, -1.8, 0.42);
  const plant = cyl(0.2, 0.16, 0.4, toon("pot", { color: "#c0603a" }), 12); at(plant, B0 + 2.2, 0.2, -2.6);
  const leaves = sph(0.42, api.leafM[0], scene, 10); at(leaves, B0 + 2.2, 0.8, -2.6); leaves.scale.y = 1.3;
  const sofa = tbox(2.4, 0.45, 0.9, toon("sofa", { color: "#3f8a9a" }), [2, 2]); at(sofa, B0 + 3.0, 0.22, 0.6); sofa.rotation.y = Math.PI / 2;

  return {
    update(st) {
      const c = st.cash ?? 0;
      pile.visible = c > 0.01;
      for (const { b, lay } of bricks) { const v = Math.min(1, Math.max(0, c * 6 - lay)); b.visible = v > 0.05; b.scale.set(1, Math.max(0.05, v), 1); }
    },
  };
}
