// Eureka: Syracuse street (along z at x=0, sea to -z), throne room (x=1000), bath room with demo table (x=2000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R } = api;
  const sea = tbox(4000, 1, 2000, toon("sea", { map: P.water() }), [10, 10]); at(sea, 0, -1.6, -1150); sea.castShadow = false;
  const land = tbox(400, 2, 300, toon("land", { map: P.ctex("pave", 256, 256, (g, r, W, H) => { g.fillStyle = "#e4d2ae"; g.fillRect(0, 0, W, H); g.fillStyle = "#c9b48c"; for (let y = 0; y < H; y += 42) g.fillRect(0, y, W, 4); for (let y = 0; y < H; y += 42) for (let x = (y / 42) % 2 ? 40 : 0; x < W; x += 80) g.fillRect(x, y, 4, 42); }) }), [3, 3]);
  at(land, 0, -1, 0); land.castShadow = false;
  const whiteM = [toon("wA", { color: "#f4efe4" }), toon("wB", { color: "#efe6d2" }), toon("wC", { color: "#f6eadc" })], tileM = toon("terra", { color: "#c8643a" }), doorM = toon("door", { color: "#4f7aa8" }), winM = unlit("gwin", { color: "#3a3040" });
  const house = (x, z, w, h, d, i, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const b = tbox(w, h, d, whiteM[i % 3], [2, 2], g); b.position.y = h / 2;
    frustum([0, 0], [w + 0.6, d + 0.6], h, [0, 0], [w + 0.6, 0.3], h + 1.6, tileM, [2, 2], g); const dr = tbox(1.1, 2, 0.1, doorM, [1, 1], g); dr.position.set(0, 1, d / 2 + 0.02);
    for (const sx of [-1, 1]) { const wn = tbox(0.8, 0.9, 0.1, winM, [1, 1], g); wn.position.set(sx * w * 0.3, h * 0.65, d / 2 + 0.02); } return g; };
  for (let i = 0; i < 14; i++) { house(-7, 6 - i * 7.5, 7, 4 + (i % 3), 6.5, i, Math.PI / 2); house(7, 4 - i * 7.5, 7, 4 + ((i + 1) % 3), 6.5, i + 1, -Math.PI / 2); }
  const potM = toon("pot", { color: "#b8643a" }), leafM = toon("pleaf", { color: "#5f9a3c" });
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, z = 3 - i * 6; const pt = cyl(0.3, 0.22, 0.6, potM, 10); at(pt, s * 3.1, 0.3, z); const l = sph(0.45, leafM, scene, 8); at(l, s * 3.1, 0.85, z); }
  // temple on the hill
  const marble = toon("marble", { color: "#f2ede2" });
  const tp = tbox(30, 2, 16, marble, [3, 3]); at(tp, 0, 22, -150);
  for (let i = 0; i < 9; i++) { const c = cyl(0.8, 0.9, 12, marble, 12); at(c, -13 + i * 3.25, 29, -143); }
  const ent = tbox(30, 2, 16, marble, [3, 3]); at(ent, 0, 36, -150); frustum([0, -150], [31, 17], 37, [0, -150], [31, 0.4], 42, marble, [3, 3]);
  const hill = sph(60, toon("hill", { color: "#b8a26a" }), scene, 16); at(hill, 0, -30, -150); hill.scale.set(1.4, 0.85, 1); hill.castShadow = false;
  for (let i = 0; i < 26; i++) { const x = -60 + (i % 13) * 10 + R() * 3, z = -95 - Math.floor(i / 13) * 14; if (Math.abs(x) < 4) continue; house(x, z, 6, 4 + R() * 3, 6, i, R() * 0.3); }
  // ---- throne room (x=1000) ----
  const TX = 1000;
  const chk = toon("chk", { map: P.ctex("chk", 256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#e8dcc4" : "#b8a88a"; g.fillRect(x * 64, y * 64, 64, 64); } }) });
  const fl = tbox(16, 0.2, 16, chk, [2, 2]); at(fl, TX, -0.1, 0);
  const wl = toon("twall", { color: "#e9d6b4" });
  const bw = tbox(16, 8, 0.3, wl, [4, 4]); at(bw, TX, 4, -5); for (const s of [-1, 1]) { const sw = tbox(0.3, 8, 16, wl, [4, 4]); at(sw, TX + s * 8, 4, 0); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const c = cyl(0.35, 0.4, 8, marble, 12); at(c, TX + s * 3.6, 4, -3.6 + i * 3.2); }
  const drape = toon("drape", { color: "#6a2f8a" }); for (const s of [-1, 1]) { const d = tbox(1.6, 6, 0.1, drape, [2, 2]); at(d, TX + s * 1.8, 4, -4.8); }
  const dais = tbox(3, 0.3, 2.2, toon("dais", { color: "#a8322e" }), [1, 1]); at(dais, TX, 0.15, -3.6);
  const throne = tbox(1.4, 2.6, 0.4, toon("throne", { color: "#e0b040" }), [1, 1]); at(throne, TX, 1.6, -4.4);
  const ped = cyl(0.3, 0.35, 1.1, marble, 14); at(ped, TX + 2.2, 0.55, 0.4);
  // ---- bath room (x=2000) ----
  const BX = 2000;
  const tiles = toon("btile", { map: P.ctex("btile", 256, 256, (g, r) => { g.fillStyle = "#f2ede2"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#3f8aa8"; for (let i = 0; i < 4; i++) { g.fillRect(0, i * 64, 256, 4); g.fillRect(i * 64, 0, 4, 256); } g.fillStyle = "#c8643a"; g.fillRect(28, 28, 10, 10); g.fillRect(156, 156, 10, 10); }) });
  const bf = tbox(20, 0.2, 16, tiles, [1.5, 1.5]); at(bf, BX, -0.1, 0);
  const bwl = toon("bwall", { map: P.ctex("bwall", 256, 256, (g) => { g.fillStyle = "#f0e2c4"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#3f8aa8"; g.fillRect(0, 200, 256, 20); g.fillStyle = "#c8643a"; for (let x = 0; x < 256; x += 32) g.fillRect(x, 206, 16, 8); }) });
  const bb = tbox(20, 7, 0.3, bwl, [4, 4]); at(bb, BX, 3.5, -4); for (const s of [-1, 1]) { const sw = tbox(0.3, 7, 16, bwl, [4, 4]); at(sw, BX + s * 10, 3.5, 0); }
  for (const s of [-1, 1]) { const c = cyl(0.3, 0.34, 7, marble, 12); at(c, BX + s * 2.6, 3.5, -3.4); }
  const tubM = toon("tub", { color: "#e8e0d0" }), waterM = toon("bathW", { color: "#7fc0d8" });
  const tub = cyl(1.0, 0.9, 0.85, tubM, 24); at(tub, BX, 0.425, 0);
  const water = cyl(0.94, 0.94, 0.06, waterM, 24); at(water, BX, 0.6, 0);
  const stool = cyl(0.25, 0.25, 0.6, toon("stool", { map: P.wood("st", "#8a6a44") }), 10); at(stool, BX + 0.55, 0.3, 1.4);
  // demo table with balance + two basins (x = BX + 5)
  const DX = BX + 5;
  const tb = tbox(3.2, 0.1, 1.2, toon("dtbl", { map: P.wood("dt", "#8a5a34") }), [1, 1]); at(tb, DX, 0.95, 0);
  for (const sx of [-1.4, 1.4]) for (const sz of [-0.5, 0.5]) { const l = tbox(0.1, 0.95, 0.1, toon("dleg", { color: "#5a3a22" }), [1, 1]); at(l, DX + sx, 0.47, sz); }
  const bronze = toon("bbronze", { color: "#a8783a" });
  const post = cyl(0.03, 0.04, 0.7, bronze, 8); at(post, DX - 0.95, 1.35, 0);
  const beam = new THREE.Group(); beam.position.set(DX - 0.95, 1.7, 0); scene.add(beam);
  const bm = tbox(1.1, 0.04, 0.04, bronze, [1, 1], beam);
  const pans = [-1, 1].map((s) => { const pg = new THREE.Group(); pg.position.set(s * 0.5, 0, 0); beam.add(pg); const ch = cyl(0.008, 0.008, 0.3, bronze, 4, pg); ch.position.y = -0.15; const pan = cyl(0.18, 0.14, 0.04, bronze, 14, pg); pan.position.y = -0.31; return pg; });
  const goldB = tbox(0.14, 0.14, 0.14, toon("goldB", { color: "#e8b52e" }), [1, 1], pans[0]); goldB.position.y = -0.22;
  const silvB = tbox(0.171, 0.171, 0.171, toon("silvB", { color: "#c4c8d0" }), [1, 1], pans[1]); silvB.position.y = -0.2;
  const basinM = toon("basin", { color: "#c8643a" }), bwM = toon("basinW", { color: "#7fc0d8" });
  const basins = [-1, 1].map((s) => { const b = cyl(0.26, 0.2, 0.3, basinM, 18); at(b, DX + 0.75 + s * 0.4, 1.15, 0.05); const w = cyl(0.24, 0.24, 0.03, bwM, 18); at(w, DX + 0.75 + s * 0.4, 1.29, 0.05); return w; });
  const dropG = tbox(0.14, 0.14, 0.14, toon("goldB"), [1, 1]);
  return {
    update(st, f) {
      water.position.y = st.water ?? 0.8;
      beam.rotation.z = st.tilt ?? 0; for (const pg of pans) pg.rotation.z = -(st.tilt ?? 0);
      silvB.scale.setScalar(st.silv ?? 1);
      dropG.visible = st.dropG != null; if (st.dropG != null) dropG.position.set(DX + 0.35, st.dropG, 0.05);
    },
  };
}
