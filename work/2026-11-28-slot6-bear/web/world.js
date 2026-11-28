// Wojtek: desert army camp (origin), harbour with ship (x=400), Monte Cassino supply point (x=-400).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R } = api;
  const sand = toon("sand", { map: P.ctex("sand", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#e3c58e"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 900; k++) { g.fillStyle = P.jit(r, "#d9b97f", 0.1); g.fillRect(r() * W, r() * H, 4 + r() * 6, 2); }
    g.strokeStyle = "#cfae74"; g.lineWidth = 3; for (let k = 0; k < 20; k++) { const y = r() * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W / 3, y - 10, (2 * W) / 3, y + 10, W, y); g.stroke(); }
  }) });
  const gg = new THREE.PlaneGeometry(6000, 6000); gg.rotateX(-Math.PI / 2); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1000, uv.getY(i) * 1000);
  const ground = add(new THREE.Mesh(gg, sand)); ground.castShadow = false;
  const khaki = toon("tent", { map: P.ctex("canvasT", 256, 256, (g, r, W, H) => { g.fillStyle = "#b5a46a"; g.fillRect(0, 0, W, H); g.strokeStyle = "#8f7f4c"; g.lineWidth = 4; for (let x = 0; x < W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } }) });
  const tent = (x, z, ry = 0, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(s); scene.add(g); frustum([0, 0], [4.4, 6], 0, [0, 0], [0.15, 6.2], 3, khaki, [3, 3], g); const d = tbox(0.05, 1.8, 1.2, toon("tentDoor", { color: "#3a3424" }), [1, 1], g); d.position.set(2.0, 0.9, 0); d.rotation.z = 0.55; return g; };
  const olive = toon("olive", { color: "#5f6a3a" }), black = toon("tyre", { color: "#24242a" }), crateM = toon("crate", { map: P.wood("crate", "#9a7444") });
  const truck = (x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const cab = tbox(2.2, 1.8, 2.3, olive, [2, 2], g); cab.position.set(2.4, 1.7, 0);
    const hood = tbox(1.4, 1.0, 2.1, olive, [2, 2], g); hood.position.set(3.9, 1.3, 0);
    const bed = tbox(4.2, 0.6, 2.5, olive, [2, 2], g); bed.position.set(-0.8, 1.2, 0);
    const cover = frustum([-0.8, 0], [4.2, 2.5], 1.5, [-0.8, 0], [4.0, 2.1], 3.1, khaki, [2, 2], g);
    for (const wx of [-2, 0.2, 3.4]) for (const wz of [-1.15, 1.15]) { const w = cyl(0.55, 0.55, 0.4, black, 14, g); w.rotation.x = Math.PI / 2; w.position.set(wx, 0.55, wz); }
    return g;
  };
  const crate = (x, y, z, ry = 0, s = 1) => { const c = tbox(1.1 * s, 0.7 * s, 0.7 * s, crateM, [1, 1]); at(c, x, y + 0.35 * s, z, ry); return c; };
  const mountains = (cx, cz, col) => { const m = toon("mtn" + col, { color: col }); for (let i = 0; i < 14; i++) { const c = add(new THREE.Mesh(new THREE.ConeGeometry(120 + R() * 90, 140 + R() * 120, 7), m)); c.position.set(cx - 900 + i * 140 + R() * 60, 40, cz - 700 - R() * 300); c.castShadow = false; } };
  // ---- camp ----
  for (const [x, z, ry] of [[-14, -14, 0.3], [-4, -18, 0], [7, -16, -0.2], [17, -12, -0.4], [-20, -4, 0.8], [22, -2, -0.9]]) tent(x, z, ry);
  truck(-9, -6, 0.4); truck(12, -6, -0.5);
  for (let i = 0; i < 6; i++) crate(4 + (i % 3) * 1.15, Math.floor(i / 3) * 0.7, -4.5, 0);
  for (let i = 0; i < 4; i++) crate(-4 + (i % 2) * 1.15, Math.floor(i / 2) * 0.7, -3.2, 0.1);
  mountains(0, 0, "#c9a27a");
  // flag pole
  const pole = cyl(0.06, 0.08, 7, toon("pole", { color: "#d8d2c0" })); at(pole, -2, 3.5, -9);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), unlit("flagPL", { map: P.ctex("flagPL", 64, 40, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 20); g.fillStyle = "#d4213d"; g.fillRect(0, 20, 64, 20); }, { repeat: false }), side: THREE.DoubleSide }));
  add(flag, scene, "world"); flag.position.set(-1.15, 6.4, -9); flag.castShadow = false;
  // enlistment table
  const tbl = tbox(2.0, 0.08, 1.0, toon("tbl", { map: P.wood("tbl", "#7a5230") }), [1, 1]); at(tbl, 1, 0.9, 3);
  for (const sx of [-0.9, 0.9]) for (const sz of [-0.4, 0.4]) { const l = tbox(0.08, 0.9, 0.08, toon("tleg", { color: "#5a3a22" }), [1, 1]); at(l, 1 + sx, 0.45, 3 + sz); }
  // ---- harbour (x=400) ----
  const sea = tbox(800, 0.2, 600, toon("sea", { map: P.water() }), [14, 14]); at(sea, 400, -0.6, -330); sea.castShadow = false;
  const quay = tbox(80, 1.0, 30, toon("quay", { map: P.ctex("quayStone", 256, 256, (g, r, W, H) => { g.fillStyle = "#b9b2a2"; g.fillRect(0, 0, W, H); g.fillStyle = "#8f887a"; for (let y = 0; y < H; y += 32) g.fillRect(0, y, W, 3); for (let y = 0; y < H; y += 32) for (let x = (y / 32) % 2 ? 32 : 0; x < W; x += 64) g.fillRect(x, y, 3, 32); }) }), [3, 3]); at(quay, 400, 0, -15);
  const hullM = toon("hull", { color: "#4a5058" }), whiteM = toon("shipWhite", { color: "#e8e4da" }), redM = toon("shipRed", { color: "#a33a32" });
  const ship = new THREE.Group(); ship.position.set(400, 0, -40); scene.add(ship);
  const hull = tbox(70, 9, 12, hullM, [4, 4], ship); hull.position.y = 3;
  const band = tbox(70.2, 1.2, 12.2, redM, [4, 4], ship); band.position.y = -1;
  const sup = tbox(24, 6, 9, whiteM, [3, 3], ship); sup.position.set(2, 10.5, 0);
  const sup2 = tbox(12, 4, 7, whiteM, [3, 3], ship); sup2.position.set(2, 15.5, 0);
  const funnel = cyl(2, 2.2, 7, toon("funnel", { color: "#2a2c33" }), 14, ship); funnel.position.set(6, 20, 0);
  for (let i = 0; i < 9; i++) { const pw = sph(0.45, unlit("porthole", { color: "#2b3b52" }), ship, 8); pw.position.set(-28 + i * 7, 4.5, 6.05); pw.scale.z = 0.2; }
  const plank = tbox(1.4, 0.12, 10, toon("plank", { map: P.wood("plank", "#9a7444") }), [1, 2]); at(plank, 392, 2.6, -27); plank.rotation.x = -0.32;
  // ---- Monte Cassino supply point (x=-400) ----
  const hillM = toon("cassinoHill", { color: "#9a8a62" });
  const hill = sph(140, hillM, scene, 20); at(hill, -420, -70, -260); hill.scale.y = 0.75; hill.castShadow = false;
  const stoneM = toon("ruin", { color: "#d8ccb0" });
  for (let i = 0; i < 9; i++) { const b = tbox(10 + R() * 14, 6 + R() * 10, 10, stoneM, [4, 4]); at(b, -460 + i * 9, 30 + R() * 4, -250 + R() * 10); }
  truck(-396, -3, 0.2);
  for (let i = 0; i < 9; i++) crate(-404 + (i % 3) * 1.15, Math.floor(i / 3) * 0.7, -1.5, 0);
  for (let i = 0; i < 4; i++) crate(-390 + (i % 2) * 1.2, 0, 1.5 + Math.floor(i / 2) * 0.9, 0.3);
  mountains(-400, -100, "#8f8a6a");
  return { update(st, f) { flag.rotation.y = 0.15 * Math.sin(f * 0.12); } };
}
