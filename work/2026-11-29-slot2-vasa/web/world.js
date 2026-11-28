// Vasa: Stockholm harbour (ship at origin, broadside to +z, near shore z=+40, far shore z=-70), inquiry room (x=1000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R } = api;
  const sea = tbox(3000, 1, 3000, toon("sea", { map: P.water() }), [10, 10]); at(sea, 0, -0.5, 0); sea.castShadow = false;
  const stoneM = toon("quay", { map: P.ctex("qs", 256, 256, (g, r, W, H) => { g.fillStyle = "#a8a092"; g.fillRect(0, 0, W, H); g.fillStyle = "#7f786c"; for (let y = 0; y < H; y += 32) g.fillRect(0, y, W, 3); for (let y = 0; y < H; y += 32) for (let x = (y / 32) % 2 ? 32 : 0; x < W; x += 64) g.fillRect(x, y, 3, 32); }) });
  // near shore (crowd) and far shore (town)
  const near = tbox(400, 2, 60, stoneM, [3, 3]); at(near, 0, 0.0, 70);
  const far = tbox(600, 3, 120, toon("farG", { map: P.grass("fg", "#7a9a5a") }), [8, 8]); at(far, 0, 0.5, -130);
  const farQ = tbox(600, 2.2, 6, stoneM, [3, 3]); at(farQ, 0, 0.1, -72);
  const pier = tbox(70, 1.6, 6, toon("pier", { map: P.wood("pier", "#8a6a44") }), [2, 2]); at(pier, -5, 0.3, -9.5);
  const wallC = ["#c9583a", "#e3b04a", "#d98a4a", "#b84a3a", "#e8d6b0", "#8fa86a"].map((c, i) => toon("hw" + i, { color: c })), roofM = toon("roof", { color: "#7a3a2a" }), roofG = toon("roofG", { color: "#4f7a6a" });
  const house = (x, z, w, h, d, i) => { const b = tbox(w, h, d, wallC[i % 6], [2, 2]); at(b, x, 2 + h / 2, z); frustum([x, z], [w + 0.4, d + 0.4], 2 + h, [x, z], [w + 0.4, 0.3], 2 + h + w * 0.6, i % 4 === 3 ? roofG : roofM, [3, 3]);
    for (let k = 0; k < Math.floor(h / 3); k++) for (let j = 0; j < Math.floor(w / 3); j++) { const wdw = tbox(0.9, 1.3, 0.1, unlit("win", { color: "#33405a" }), [1, 1]); at(wdw, x - w / 2 + 1.5 + j * 3, 3.6 + k * 3, z + d / 2 + 0.02); } };
  for (let i = 0; i < 40; i++) { const w = 6 + R() * 4; house(-200 + i * 10.5, -80 - (i % 3) * 9, w, 7 + R() * 9, 8, i); }
  for (let i = 0; i < 24; i++) { const w = 6 + R() * 4; house(-120 + i * 10.5, 92 + (i % 2) * 9, w, 7 + R() * 8, 8, i + 3); }
  const church = tbox(10, 22, 10, wallC[4], [3, 3]); at(church, 30, 13, -100); frustum([30, -100], [10.4, 10.4], 24, [30, -100], [0.3, 0.3], 48, roofG, [3, 3]);
  // ---- the ship ----
  const mkShip = (parent) => {
    const root = new THREE.Group(); parent.add(root);
    const heel = new THREE.Group(); root.add(heel);
    const hullM = toon("hull", { map: P.wood("hull", "#6a4428") }), deckM = toon("deck", { map: P.wood("deck", "#b08a5a") }), redM = toon("vred", { color: "#a8322e" }), blueM = toon("vblue", { color: "#2f4f8a" }), goldM = toon("vgold", { color: "#e0b040" }), darkM = unlit("port", { color: "#1c1410" }), canM = toon("bronze", { color: "#a8783a" });
    frustum([0, 0], [30, 4], -5, [0, 0], [41, 10.8], 1.5, hullM, [3, 3], heel);
    frustum([0, 0], [41, 10.8], 1.5, [0, 0], [40, 10.2], 6, hullM, [3, 3], heel);
    const band = tbox(40.6, 0.4, 10.9, redM, [2, 2], heel); band.position.y = 5.3;
    const deck = tbox(39.6, 0.3, 10.0, deckM, [2, 2], heel); deck.position.y = 5.9;
    for (const s of [-1, 1]) { const rail = tbox(40, 0.9, 0.25, hullM, [2, 2], heel); rail.position.set(0, 6.5, s * 5.0); }
    // stern castle (tall, ornate) + forecastle
    const st = tbox(9, 7, 10.4, hullM, [2, 2], heel); st.position.set(-16.2, 9.4, 0);
    const st2 = tbox(5, 3, 9, blueM, [2, 2], heel); st2.position.set(-18.5, 14.3, 0);
    const sb = tbox(0.4, 9.5, 9.6, blueM, [2, 2], heel); sb.position.set(-20.85, 10.6, 0);
    for (let i = 0; i < 6; i++) { const gd = tbox(0.5, 0.5, 1.2, goldM, [1, 1], heel); gd.position.set(-21.1, 7 + (i % 3) * 3, -3 + Math.floor(i / 3) * 6); }
    const fc = tbox(7, 2.6, 9.6, hullM, [2, 2], heel); fc.position.set(16, 7.3, 0);
    const bs = cyl(0.25, 0.35, 16, hullM, 8, heel); bs.position.set(25, 9, 0); bs.rotation.z = -1.15;
    const lion = tbox(2.4, 2, 0.8, goldM, [1, 1], heel); lion.position.set(21.6, 6.8, 0);
    // two rows of gun ports per side (16 + 16) with open red lids and bronze barrels = 64 guns
    for (const s of [-1, 1]) for (const [y, n] of [[1.6, 16], [4.0, 16]]) for (let i = 0; i < n; i++) {
      const x = -14 + i * 1.85, zz = s * (y < 2 ? 5.35 : 5.15);
      const port = tbox(0.8, 0.8, 0.12, darkM, [1, 1], heel); port.position.set(x, y, zz);
      const lid = tbox(0.9, 0.9, 0.1, redM, [1, 1], heel); lid.position.set(x, y + 0.75, zz + s * 0.35); lid.rotation.x = s * 1.1;
      const c = cyl(0.14, 0.18, 1.0, canM, 8, heel); c.rotation.x = Math.PI / 2; c.position.set(x, y, zz + s * 0.4);
    }
    // masts, yards, sails, flags
    const mastM = toon("mast", { color: "#7a5a3a" }), sailM = toon("sail", { color: "#f2ead6", side: THREE.DoubleSide });
    const sails = [];
    for (const [x, h] of [[11, 36], [-1, 44], [-12, 28]]) {
      const m = cyl(0.35, 0.55, h, mastM, 8, heel); m.position.set(x, 6 + h / 2, 0);
      for (const [yy, w] of [[0.38, 16], [0.66, 12], [0.88, 7]]) {
        const yd = cyl(0.18, 0.18, w, mastM, 6, heel); yd.rotation.x = Math.PI / 2; yd.position.set(x, 6 + h * yy, 0);
        const sl = new THREE.Group(); sl.position.set(x + 0.4, 6 + h * yy, 0); heel.add(sl);
        const sp = tbox(0.25, h * 0.22, w * 0.9, sailM, [4, 4], sl); sp.position.y = -h * 0.11; sails.push(sl);
      }
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), unlit("flagSE", { side: THREE.DoubleSide, map: P.ctex("flagSE", 80, 48, (g) => { g.fillStyle = "#2f62a8"; g.fillRect(0, 0, 80, 48); g.fillStyle = "#f4c430"; g.fillRect(22, 0, 10, 48); g.fillRect(0, 19, 80, 10); }, { repeat: false }) }));
      add(fl, heel); fl.position.set(x - 2.1, 6 + h + 1.1, 0); fl.castShadow = false;
    }
    return { root, heel, sails };
  };
  const ship = mkShip(scene);
  // ---- inquiry room (x=1000) ----
  const PX = 1000;
  const fl = tbox(14, 0.2, 14, toon("iFloor", { map: P.parquet() }), [3, 3]); at(fl, PX, -0.1, 0);
  const wallM = toon("iWall", { map: P.panel("iw", "#e9dcc0", "#8a6a3a") });
  const bw = tbox(14, 6, 0.3, wallM, [4, 3]); at(bw, PX, 3, -4);
  for (const s of [-1, 1]) { const sw = tbox(0.3, 6, 14, wallM, [4, 3]); at(sw, PX + s * 7, 3, 0); }
  const tbl = tbox(4.2, 0.12, 1.6, toon("iTbl", { map: P.cloth() }), [1, 1]); at(tbl, PX, 0.95, 0.2);
  const tblF = tbox(4.2, 0.9, 1.5, toon("iTblF", { map: P.wood("itf", "#6a4428") }), [1, 1]); at(tblF, PX, 0.45, 0.2);
  const basin = tbox(1.6, 0.18, 0.8, toon("basin", { color: "#5a7a8a" }), [1, 1]); at(basin, PX + 0.2, 1.1, 0.55);
  const bw2 = tbox(1.5, 0.02, 0.7, toon("bwater", { map: P.water() }), [0.5, 0.5]); at(bw2, PX + 0.2, 1.2, 0.55);
  const model = mkShip(scene); model.root.scale.setScalar(0.02); model.root.position.set(PX + 0.2, 1.2, 0.55);
  const portrait = tbox(1.6, 2, 0.1, toon("frame", { color: "#c8a24a" }), [1, 1]); at(portrait, PX - 3, 3.4, -3.8);
  return {
    update(st, f) {
      ship.root.position.set(st.x ?? 0, st.y ?? 0, 0); ship.heel.rotation.x = st.roll ?? 0;
      for (const s of ship.sails) s.scale.y = Math.max(0.02, st.sails ?? 0);
      for (const s of model.sails) s.scale.y = 1;
      model.heel.rotation.x = st.mroll ?? 0;
    },
  };
}
