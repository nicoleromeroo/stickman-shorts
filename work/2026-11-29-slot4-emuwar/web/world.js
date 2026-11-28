// Emu War: wheat farm + dirt road along z=8 (origin), parliament chamber (x=1000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree } = api;
  const wheatTex = P.ctex("wheat", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#e0b84e"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 1400; k++) { g.fillStyle = P.jit(r, "#d4a63c", 0.14); const x = r() * W, y = r() * H; g.fillRect(x, y, 3, 10 + r() * 10); }
    g.strokeStyle = "#c79a36"; g.lineWidth = 4; for (let y = 0; y < H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 6); g.stroke(); }
  });
  const gg = new THREE.PlaneGeometry(6000, 6000); gg.rotateX(-Math.PI / 2); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 900, uv.getY(i) * 900);
  const ground = add(new THREE.Mesh(gg, toon("wheatG", { map: wheatTex }))); ground.castShadow = false;
  const road = tbox(900, 0.04, 5, toon("road", { map: P.ctex("dirt", 256, 256, (g, r, W, H) => { g.fillStyle = "#c77a4a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 500; k++) { g.fillStyle = P.jit(r, "#b56a3e", 0.12); g.fillRect(r() * W, r() * H, 5, 3); } g.fillStyle = "#a85e36"; g.fillRect(0, 70, W, 10); g.fillRect(0, 176, W, 10); }) }), [5, 5]);
  at(road, 200, 0.02, 8); road.castShadow = false;
  // wheat tufts for depth (fields both sides of the road)
  const tuftM = [toon("tuftA", { color: "#e8c25a" }), toon("tuftB", { color: "#d9ac42" })];
  for (let i = 0; i < 520; i++) {
    const x = -70 + R() * 330, z = R() < 0.75 ? -30 + R() * 34 : 12 + R() * 30;
    if (Math.abs(z - 8) < 3.5) continue;
    const t = add(new THREE.Mesh(new THREE.ConeGeometry(0.35 + R() * 0.3, 0.7 + R() * 0.4, 5), tuftM[i % 2])); t.position.set(x, 0.35, z); t.castShadow = false;
  }
  // fence along the road
  const postM = toon("post", { color: "#8a6a4a" });
  for (let x = -60; x < 260; x += 4) { const p = tbox(0.14, 1.1, 0.14, postM, [1, 1]); at(p, x, 0.55, 5.2); }
  const wire = tbox(320, 0.03, 0.03, toon("wire", { color: "#5a5048", ink: false }), [4, 4]); at(wire, 100, 0.9, 5.2); wire.castShadow = false;
  // farmhouse + water windmill + gum trees
  const wallM = toon("farmWall", { map: P.wood("farmW", "#e6dcc4") }), roofM = toon("tin", { map: P.ctex("tin", 128, 128, (g, r, W, H) => { g.fillStyle = "#b8b8b0"; g.fillRect(0, 0, W, H); g.fillStyle = "#9a9a92"; for (let x = 0; x < W; x += 16) g.fillRect(x, 0, 4, H); }) });
  const house = tbox(12, 4, 8, wallM, [2, 2]); at(house, -26, 2, -36);
  frustum([-26, -36], [13, 9], 4, [-26, -36], [12.5, 0.4], 7, roofM, [3, 3]);
  const veranda = tbox(12, 0.2, 2.5, roofM, [3, 3]); at(veranda, -26, 3, -30.6);
  const mill = new THREE.Group(); mill.position.set(18, 0, -34); scene.add(mill);
  const steel = toon("steel", { color: "#9aa0a8" });
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = cyl(0.08, 0.08, 10, steel, 6, mill); l.position.set(dx * 0.7, 5, dz * 0.7); l.rotation.set(dz * 0.06, 0, -dx * 0.06); }
  const fan = new THREE.Group(); fan.position.set(0, 10.4, 0.6); mill.add(fan);
  for (let i = 0; i < 12; i++) { const b = tbox(0.25, 1.6, 0.04, toon("blade", { color: "#d9dde2" }), [1, 1], fan); const a = (i / 12) * Math.PI * 2; b.position.set(Math.sin(a) * 1.0, Math.cos(a) * 1.0, 0); b.rotation.z = -a; }
  const tankM = toon("tank", { color: "#8f9aa0" }); const tank = cyl(2, 2, 2.4, tankM, 18); at(tank, 23, 1.2, -32);
  const gumLeaf = [toon("gumA", { color: "#7f9a6a" }), toon("gumB", { color: "#6e8a5c" })], gumTrunk = toon("gumT", { color: "#d8d0c0" });
  const gum = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); const t = cyl(0.25, 0.4, 7, gumTrunk, 7, g); t.position.y = 3.5; for (let i = 0; i < 3; i++) { const c = sph(2 + R(), gumLeaf[i % 2], g, 9); c.position.set((i - 1) * 1.8, 7 + R() * 1.5, R() - 0.5); c.scale.y = 0.6; } };
  for (const [x, z, s] of [[-14, -40, 1.2], [-40, -30, 1], [34, -44, 1.3], [60, -36, 1], [-60, -50, 1.4], [8, -60, 1.2], [90, -40, 1.1], [130, -46, 1.3], [-30, 30, 1.2], [20, 36, 1], [70, 32, 1.2], [140, 30, 1.1]]) gum(x, z, s);
  // low hills
  const hm = [toon("hA", { color: "#c9a24e" }), toon("hB", { color: "#b89448" })];
  for (let i = 0; i < 18; i++) { const s = sph(160 + R() * 120, hm[i % 2], scene, 14); at(s, -800 + i * 110, -110, -500 - R() * 300); s.scale.y = 0.42; s.castShadow = false; }
  // lookout mound
  const mound = sph(1.4, toon("mound", { color: "#b06a40" }), scene, 12); at(mound, 1.6, -0.75, 1.0); mound.scale.y = 0.9;
  // ---- truck (open bed, gun mount) ----
  const olive = toon("olive", { color: "#6a6e44" }), black = toon("tyre", { color: "#24242a" }), bedM = toon("bedWood", { map: P.wood("bed", "#8a6a44") }), gunM = toon("gun", { color: "#3a3a3e" });
  const truck = new THREE.Group(); scene.add(truck);
  const body = new THREE.Group(); truck.add(body);
  const cab = tbox(1.9, 1.5, 2.1, olive, [2, 2], body); cab.position.set(1.9, 1.75, 0);
  const win = tbox(1.92, 0.6, 1.6, unlit("cabWin", { color: "#2b3b52" }), [1, 1], body); win.position.set(1.9, 2.05, 0);
  const hood = tbox(1.4, 0.9, 1.7, olive, [2, 2], body); hood.position.set(3.5, 1.4, 0);
  const grille = tbox(0.08, 0.8, 1.4, toon("grille", { color: "#3a3a32" }), [1, 1], body); grille.position.set(4.22, 1.4, 0);
  const bed = tbox(3.6, 0.25, 2.2, bedM, [1, 1], body); bed.position.set(-0.9, 1.15, 0);
  for (const s of [-1, 1]) { const sd = tbox(3.6, 0.6, 0.1, bedM, [1, 1], body); sd.position.set(-0.9, 1.55, s * 1.05); }
  const tail = tbox(0.1, 0.6, 2.2, bedM, [1, 1], body); tail.position.set(-2.7, 1.55, 0);
  for (const s of [-1, 1]) { const fd = tbox(1.0, 0.15, 0.4, olive, [1, 1], body); fd.position.set(3.2, 0.95, s * 0.95); }
  const wheels = [];
  for (const wx of [-1.6, 3.0]) for (const wz of [-0.95, 0.95]) { const w = cyl(0.5, 0.5, 0.3, black, 14, truck); w.rotation.x = Math.PI / 2; w.position.set(wx, 0.5, wz); wheels.push(w); }
  const mkGun = (parent) => { const gg = new THREE.Group(); parent.add(gg); for (let i = 0; i < 3; i++) { const l = cyl(0.03, 0.03, 0.9, gunM, 5, gg); const a = (i / 3) * Math.PI * 2; l.position.set(Math.sin(a) * 0.2, 0.4, Math.cos(a) * 0.2); l.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35); }
    const b = tbox(1.1, 0.16, 0.16, gunM, [1, 1], gg); b.position.set(0.3, 0.88, 0); const drum = cyl(0.17, 0.17, 0.08, gunM, 12, gg); drum.position.set(0.1, 1.02, 0); return gg; };
  const truckGun = mkGun(body); truckGun.position.set(-1.6, 1.27, 0); truckGun.rotation.y = 0.2;
  const gunA = mkGun(scene), gunB = mkGun(scene);
  // ---- parliament chamber (x=1000) ----
  const PX = 1000;
  const floor = tbox(16, 0.2, 16, toon("chFloor", { map: P.carpet() }), [3, 3]); at(floor, PX, -0.1, 0);
  const wallM2 = toon("chWall", { map: P.panel("ch", "#e8dcc0", "#b08a4a") });
  const back = tbox(16, 7, 0.3, wallM2, [4, 3.5]); at(back, PX, 3.5, -5);
  for (const s of [-1, 1]) { const sw = tbox(0.3, 7, 16, wallM2, [4, 3.5]); at(sw, PX + s * 8, 3.5, 0); }
  const benchM = toon("bench", { color: "#3f7a4a" }), benchD = toon("benchD", { color: "#2f5e38" }), woodM = toon("chWood", { map: P.wood("chw", "#7a4e2c") });
  for (const [z, y] of [[0.7, 0], [-1.4, 0.35], [-3.4, 0.7]]) { const step = tbox(12, 0.35 + y, 1.9, woodM, [2, 2]); at(step, PX, (0.35 + y) / 2, z - 0.4); const bk = tbox(12, 0.9, 0.35, benchM, [2, 2]); at(bk, PX, 0.35 + y + 0.45, z + 0.55); const top = tbox(12, 0.12, 0.45, benchD, [2, 2]); at(top, PX, 0.35 + y + 0.95, z + 0.55); }
  const clock = cyl(0.5, 0.5, 0.1, toon("clock", { color: "#f4ead2" }), 20); at(clock, PX, 5.6, -4.8); clock.rotation.x = Math.PI / 2;
  return {
    update(st, f) {
      fan.rotation.z = -f * 0.12;
      truck.visible = !!st.truck;
      if (st.truck) {
        truck.position.set(st.truck[0], 0, st.truck[2]); truck.rotation.y = st.truck[3] ?? 0;
        body.position.y = st.bounce ?? 0; body.rotation.z = st.pitch ?? 0; body.rotation.x = st.roll ?? 0;
        for (const w of wheels) w.rotation.y = -(st.spin ?? 0);
      }
      truckGun.visible = !!st.truckGun;
      gunA.visible = gunB.visible = !!st.guns;
      if (st.guns) { gunA.position.set(-0.75, 0, 10.3); gunA.rotation.y = 0.5; gunB.position.set(0.7, 0, 10.4); gunB.rotation.y = 0.3; gunA.scale.setScalar(Math.max(0.001, st.guns * 0.6)); gunB.scale.setScalar(Math.max(0.001, st.guns * 0.6)); }
    },
  };
}
