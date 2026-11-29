// Pig War: San Juan Island (island disc r=120 in the sea). Potato patch at origin (camera side +z), farmhouse behind,
// US camp around (-50, 0, 30) with 14 cannons, British camp (55, 0, -35), camp-out stage (10, 0, 55), bay with warships at z~175.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const sea = tbox(6000, 1, 6000, toon("sea", { map: P.water() }), [10, 10]); at(sea, 0, -1.6, 0); sea.castShadow = false;
  const sand = cyl(128, 132, 2, toon("sand", { color: "#e8d6a0" }), 64); at(sand, 0, -1.2, 0);
  const isl = cyl(120, 124, 2, toon("isl", { map: P.grass("sj", "#7fb04f") }), 64); at(isl, 0, -1.0, 0);
  // a few far islands
  for (let i = 0; i < 6; i++) { const a = -0.6 + i * 0.9, r = 420 + R() * 200, s = sph(60 + R() * 50, toon("fi" + (i % 2), { color: i % 2 ? "#6f9a52" : "#5d8a4a" })); at(s, Math.cos(a) * r, -30, Math.sin(a) * r - 200); s.scale.y = 0.45; s.castShadow = false; }
  hills(0, 0, 22, 1500);
  // ---- potato patch ----
  const soilM = toon("soil", { color: "#8a5e3c" }), leafM = toon("pl", { color: "#5f9a3c" });
  for (let i = 0; i < 6; i++) {
    const row = tbox(14, 0.3, 0.8, soilM, [2, 2]); at(row, 0, 0.15, -5 + i * 1.5);
    for (let k = 0; k < 9; k++) { if (i === 3 && k > 3 && k < 6) continue; const b = sph(0.32, leafM, scene, 8); at(b, -6 + k * 1.5 + (i % 2) * 0.6, 0.45, -5 + i * 1.5); b.scale.y = 0.7; }
  }
  const dug = tbox(1.6, 0.12, 1.2, toon("dug", { color: "#6a4428" }), [2, 2]); at(dug, 0.6, 0.06, -0.2);
  const woodM = toon("hw", { map: P.wood("hw", "#9a6a3e") }), roofM = toon("hr", { color: "#6a4a3a" });
  const house = tbox(8, 4, 6, woodM, [2, 2]); at(house, -7, 2, -14);
  frustum([-7, -14], [8.6, 6.6], 4, [-7, -14], [8.6, 0.4], 7, roofM, [4, 4]);
  const door = tbox(1.2, 2.2, 0.1, toon("door", { color: "#5a3a22" }), [2, 2]); at(door, -6, 1.1, -10.95);
  const fenceM = toon("fence", { color: "#b08a5a" });
  for (let i = 0; i < 12; i++) { const p = tbox(0.15, 1.1, 0.15, fenceM, [1, 1]); at(p, -9 + i * 1.8, 0.55, -8); }
  const rail = tbox(20, 0.12, 0.08, fenceM, [2, 2]); at(rail, 0.9, 0.8, -8);
  // hook cannon (behind the pig, aimed at it)
  const bronze = toon("bronze", { color: "#a8783a" }), carM = toon("carM", { color: "#5a3a22" }), wheelM = toon("wheel", { color: "#4a3020" });
  const cannon = (x, z, ry, parent = scene) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    const b = cyl(0.16, 0.24, 2.0, bronze, 14, g); b.rotation.x = Math.PI / 2 - 0.12; b.position.set(0, 0.95, 0.3);
    const m = cyl(0.2, 0.2, 0.14, bronze, 14, g); m.rotation.x = Math.PI / 2 - 0.12; m.position.set(0, 1.07, 1.3);
    const c = tbox(0.5, 0.35, 1.7, carM, [1, 1], g); c.position.set(0, 0.55, -0.4); c.rotation.x = 0.2;
    for (const s of [-1, 1]) { const w = cyl(0.55, 0.55, 0.12, wheelM, 14, g); w.rotation.z = Math.PI / 2; w.position.set(s * 0.42, 0.55, 0.05); const hb = cyl(0.12, 0.12, 0.16, bronze, 8, g); hb.rotation.z = Math.PI / 2; hb.position.set(s * 0.48, 0.55, 0.05); }
    return g;
  };
  const hookCan = cannon(1.75, -0.9, -Math.PI / 2);
  // ---- tents ----
  const tentM = toon("tent", { map: P.cloth() }), tentW = toon("tentW", { color: "#f2ead6" }), tentD = unlit("tentD", { color: "#3a2a24" });
  const tent = (x, z, ry, m = tentM) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    frustum([0, 0], [3.2, 3.6], 0, [0, 0], [0.1, 3.6], 2.6, m, [2, 2], g);
    const d = tbox(0.9, 1.6, 0.05, tentD, [1, 1], g); d.position.set(0, 0.8, 1.79);
    return g;
  };
  // US camp: tents, 14 cannons in a row
  for (let i = 0; i < 7; i++) tent(-62 + i * 4.2, 18, 0);
  for (let i = 0; i < 7; i++) tent(-60 + i * 4.2, 12.5, 0);
  for (let i = 0; i < 14; i++) cannon(-66 + i * 2.4, 34, 0.0);
  // British camp: white tents
  for (let i = 0; i < 6; i++) tent(48 + i * 4.2, -40, 0, tentW);
  for (let i = 0; i < 6; i++) tent(50 + i * 4.2, -46, 0, tentW);
  // camp-out stage
  tent(7.5, 51, 0.3); tent(13.5, 47, -0.2, tentW);
  const fire = sph(0.35, toon("fire", { color: "#ff9a3a", emissive: 0x803000 })); at(fire, 10.5, 0.2, 55); fire.scale.y = 1.6;
  for (let i = 0; i < 5; i++) { const l = cyl(0.08, 0.08, 1, toon("log", { color: "#6a4a32" }), 6); at(l, 10.5, 0.1, 55); l.rotation.set(Math.PI / 2, (i / 5) * Math.PI, 0); }
  // trees (pines-ish: stacked cones) around the island
  const pine = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    const t = cyl(0.25, 0.35, 2.5, toon("ptr", { color: "#6a4a32" }), 7, g); t.position.y = 1.25;
    for (let k = 0; k < 3; k++) { const c = cyl(0.1, 2.4 - k * 0.6, 2.6, toon("pn" + (k % 2), { color: k % 2 ? "#3f7a42" : "#4f8a48" }), 10, g); c.position.y = 2.6 + k * 1.6; } };
  for (let i = 0; i < 60; i++) { const a = R() * Math.PI * 2, r = 25 + R() * 85; const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (z > 60 && Math.abs(x) < 40) continue; if (Math.hypot(x + 50, z - 25) < 26 || Math.hypot(x - 58, z + 40) < 22 || Math.hypot(x - 10, z - 52) < 14) continue; pine(x, z, 1.4 + R() * 1.0); }
  for (let i = 0; i < 8; i++) tree(-30 + i * 9, -30 - R() * 10, 1.1);
  // ---- bay + warships (south, z ~ 175) ----
  const hullM = toon("hull", { map: P.wood("hull", "#3a2a22") }), deckM = toon("deck", { map: P.wood("deck", "#b08a5a") }), stripeM = toon("strp", { color: "#e8e0c8" });
  const mastM = toon("mast", { color: "#7a5a3a" }), sailM = toon("sail", { color: "#f2ead6", side: THREE.DoubleSide }), portM = unlit("port", { color: "#1c1410" });
  const ships = [];
  const ship = (x, z, ry, s = 1) => {
    const root = new THREE.Group(); root.position.set(x, -1.6, z); root.rotation.y = ry; root.scale.setScalar(s); scene.add(root);
    frustum([0, 0], [26, 5], -3, [0, 0], [34, 9], 2, hullM, [3, 3], root);
    frustum([0, 0], [34, 9], 2, [0, 0], [33, 8.6], 4.5, hullM, [3, 3], root);
    const st = tbox(33.2, 0.6, 8.8, stripeM, [4, 4], root); st.position.y = 3.2;
    for (let i = 0; i < 9; i++) for (const sd of [-1, 1]) { const pt = tbox(0.9, 0.8, 0.1, portM, [1, 1], root); pt.position.set(-13 + i * 3.2, 3.2, sd * 4.46); }
    const dk = tbox(32, 0.3, 8.2, deckM, [3, 3], root); dk.position.y = 4.5;
    for (const [mx, h] of [[-9, 20], [1, 24], [10, 18]]) {
      const m = cyl(0.3, 0.45, h, mastM, 8, root); m.position.set(mx, 4.5 + h / 2, 0);
      for (const yy of [0.45, 0.75]) { const sp = tbox(0.2, h * 0.24, 9 * (1.1 - yy * 0.5), sailM, [4, 4], root); sp.position.set(mx + 0.4, 4.5 + h * yy, 0); }
      const fl = tbox(0.05, 1.2, 2.2, toon("rf", { color: "#c0302e" }), [2, 2], root); fl.position.set(mx, 4.5 + h + 0.6, 1.1);
    }
    ships.push(root); return root;
  };
  ship(-18, 190, 0.15, 1); ship(28, 215, -0.1, 0.9); ship(-60, 240, 0.25, 0.85);
  // beach planks where the admiral stands
  const pier = tbox(4, 0.3, 20, toon("pier", { map: P.wood("pier", "#9a7448") }), [2, 2]); at(pier, 0, -0.2, 128);
  return {
    update(st, f) {
      hookCan.visible = !!st.cannon;
      ships.forEach((s, i) => { s.position.y = -1.6 + 0.25 * Math.sin(f * 0.05 + i); s.rotation.z = 0.02 * Math.sin(f * 0.04 + i * 2); });
      fire.scale.y = 1.5 + 0.25 * Math.sin(f * 0.7);
    },
  };
}
