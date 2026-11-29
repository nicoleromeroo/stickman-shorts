// Popsicle: 1905 wooden house with a porch at the origin (front face z=0, porch deck top y=0.5 from z=0 to 3, camera side +z),
// front yard + picket fence, street; kitchen interior at x=1000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const grassM = toon("gr", { map: P.grass("yd", "#7fb04f") });
  const ground = tbox(1400, 1, 1400, grassM, [8, 8]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  const frostM = toon("frostG", { color: "#e8f2ff" });
  const frostPatch = tbox(40, 0.04, 30, frostM, [4, 4]); at(frostPatch, 0, 0.02, 12); frostPatch.castShadow = false;
  const road = tbox(400, 0.06, 7, toon("road", { map: P.gravel() }), [3, 3]); at(road, 0, 0.03, 16);
  // house
  const sid = P.ctex("siding", 256, 256, (g, r, W, H) => { g.fillStyle = "#f2e4c4"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) { g.fillStyle = "#d8c49c"; g.fillRect(0, y + 28, W, 4); } });
  const sidM = toon("sid", { map: sid }), trimM = toon("trim", { color: "#ffffff" }), roofM = toon("roofH", { color: "#7a3a32" });
  const house = tbox(11, 6.5, 9, sidM, [2, 2]); at(house, 0, 3.25, -4.5);
  frustum([0, -4.5], [11.8, 9.8], 6.5, [0, -4.5], [11.8, 0.4], 10, roofM, [4, 4]);
  const chim = tbox(1, 3, 1, toon("chim", { color: "#a85a40" }), [1, 1]); at(chim, -3.5, 9.5, -6);
  const door = tbox(1.3, 2.4, 0.12, unlit("doorD", { color: "#2a1d16" }), [2, 2]); at(door, 1.4, 1.7, 0.02);
  const doorG = new THREE.Group(); doorG.position.set(0.75, 0.5, 0.06); scene.add(doorG);
  const leaf = tbox(1.3, 2.4, 0.1, toon("doorL", { color: "#4f8a72" }), [2, 2], doorG); leaf.position.set(0.65, 1.2, 0);
  const knob = sph(0.06, toon("knob", { color: "#e0b040" }), doorG); knob.position.set(1.15, 1.2, 0.08);
  const winLit = toon("winL", { color: "#a8d0f0", emissive: 0x000000 });
  for (const x of [-2.8, -4.4]) { const w = tbox(1.2, 1.5, 0.1, winLit, [2, 2]); at(w, x, 2.4, 0.03); const fr = tbox(1.4, 1.7, 0.06, trimM, [2, 2]); at(fr, x, 2.4, 0.0); }
  for (const x of [-3.6, 2.8]) { const w = tbox(1.2, 1.4, 0.1, winLit, [2, 2]); at(w, x, 5.0, 0.03); }
  // porch
  const deckM = toon("deck", { map: P.wood("deck", "#a87a4a") });
  const deck = tbox(11, 0.5, 3.2, deckM, [2, 2]); at(deck, 0, 0.25, 1.6);
  for (let i = 0; i < 3; i++) { const st = tbox(2, 0.17 * (3 - i), 0.4, deckM, [2, 2]); at(st, 1.4, 0.085 * (3 - i), 3.4 + i * 0.4); }
  const proof = tbox(11.4, 0.25, 3.6, roofM, [4, 4]); at(proof, 0, 3.35, 1.6);
  for (const x of [-5.3, 2.6, 5.3]) { const p = cyl(0.12, 0.12, 2.9, trimM, 8); at(p, x, 1.95, 3.0); }
  const railM = toon("rail", { color: "#ffffff" });
  for (const [x0, x1] of [[2.6, 5.3]]) { const r = tbox(x1 - x0, 0.1, 0.1, railM, [2, 2]); at(r, (x0 + x1) / 2, 1.4, 3.0); for (let x = x0; x <= x1; x += 0.35) { const b = tbox(0.06, 0.9, 0.06, railM, [1, 1]); at(b, x, 0.95, 3.0); } }
  // picket fence + trees + street houses
  for (let x = -20; x <= 20; x += 0.5) { if (Math.abs(x - 1.4) < 1.2) continue; const pk = tbox(0.12, 1.0, 0.06, railM, [1, 1]); at(pk, x, 0.5, 11); }
  const fr = tbox(40, 0.08, 0.05, railM, [2, 2]); at(fr, 0, 0.75, 11.03);
  tree(-8, 5, 1.2); tree(9, 4, 1.1); tree(-14, -6, 1.3); tree(14, -8, 1.4);
  for (let i = 0; i < 6; i++) { const x = -60 + i * 24; if (Math.abs(x) < 15) continue; const h = tbox(9, 6, 8, sidM, [2, 2]); at(h, x, 3, -4); frustum([x, -4], [9.6, 8.6], 6, [x, -4], [9.6, 0.4], 9, roofM, [4, 4]); }
  for (let i = 0; i < 10; i++) tree(-70 + i * 15, 26 + R() * 6, 1.2);
  hills(0, 0, 26, 1300);
  // ---- kitchen (x=1000) ----
  const KX = 1000;
  const floor = tbox(10, 0.2, 10, toon("kfl", { map: P.parquet() }), [2, 2]); at(floor, KX, -0.1, 0);
  const wallM = toon("kw", { map: P.panel("kw", "#f6e7c8", "#c8a24a") });
  const back = tbox(10, 4, 0.2, wallM, [2.5, 2]); at(back, KX, 2, -3);
  const side = tbox(0.2, 4, 10, wallM, [2.5, 2]); at(side, KX - 4, 2, 0);
  const side2 = tbox(0.2, 4, 10, wallM, [2.5, 2]); at(side2, KX + 4, 2, 0);
  const kwin = tbox(1.6, 1.2, 0.1, toon("kwin", { color: "#bfe0ff" }), [2, 2]); at(kwin, KX + 1.6, 2.2, -2.88);
  const table = tbox(2.2, 0.12, 1.2, toon("tbl", { map: P.wood("tbl", "#8a5a34") }), [1, 1]); at(table, KX, 0.95, -1.4);
  for (const [dx, dz] of [[-1, -0.5], [1, -0.5], [-1, 0.5], [1, 0.5]]) { const l = tbox(0.1, 0.9, 0.1, toon("tl", { color: "#6a4428" }), [1, 1]); at(l, KX + dx, 0.45, -1.4 + dz); }
  const cloth = tbox(1.2, 0.02, 1.0, toon("cl", { map: P.cloth() }), [1, 1]); at(cloth, KX + 0.3, 1.02, -1.4);
  const stove = tbox(1.4, 1.0, 0.9, toon("stove", { color: "#2e2b2a" }), [1, 1]); at(stove, KX - 2.6, 0.5, -2.4);
  const jug = cyl(0.14, 0.18, 0.4, toon("jug", { color: "#5a8fc2" }), 12); at(jug, KX - 0.6, 1.21, -1.5);
  return {
    update(st) {
      frostPatch.visible = !!st.frost; ground.material = grassM;
      winLit.emissive.setHex(st.night ? 0x6a5020 : 0x000000); winLit.color.set(st.night ? "#ffd890" : "#a8d0f0");
      doorG.rotation.y = -(st.door ?? 0) * 1.6;
    },
  };
}
