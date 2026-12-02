// Laughter epidemic sets: city bus today (origin), 1962 lakeside girls' school (x=1000), classroom (x=2000),
// village road + hills with 14 small schools (x=3000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, frustum, cyl, sph, at, building, hills, tree } = api;
  const S0 = 1000, C0 = 2000, V0 = 3000;
  const R = P.rng(77);
  const flatSign = (key, text, bg, fg, w, h, pw, ph, font, x, y, z, ry = 0, parent = scene) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit("sg" + key, { map: P.signTex(key, text, bg, fg, pw, ph, font) }));
    m.userData.kind = "world"; at(m, x, y, z, ry); parent.add(m); return m;
  };
  // ---------- painters ----------
  const busSeat = P.ctex("busseat", 128, 128, (g, r, W, H) => { g.fillStyle = "#2f5aa8"; g.fillRect(0, 0, W, H); g.fillStyle = "#e2453c"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H, 6, 6); g.fillStyle = "#ffe066"; for (let i = 0; i < 30; i++) g.fillRect(r() * W, r() * H, 4, 4); });
  const busFloor = P.ctex("busfloor", 128, 128, (g, r, W, H) => { g.fillStyle = "#5a5f6a"; g.fillRect(0, 0, W, H); g.fillStyle = "#4c515c"; for (let y = 0; y < H; y += 16) g.fillRect(0, y, W, 3); });
  const schoolWall = P.ctex("schwall", 512, 256, (g, r, W, H) => {
    g.fillStyle = "#f4efe2"; g.fillRect(0, 0, W, H); g.fillStyle = "#c98a5a"; g.fillRect(0, H - 40, W, 40);
    for (let i = 0; i < 4; i++) { const x = 30 + i * 125; if (i === 1) { g.fillStyle = "#3a6ab0"; g.fillRect(x, 70, 70, H - 110); g.fillStyle = "#2a4f85"; g.fillRect(x + 6, 76, 58, H - 116); }
      else { g.fillStyle = "#3a6ab0"; g.fillRect(x, 60, 80, 90); g.fillStyle = "#2a3448"; g.fillRect(x + 8, 68, 64, 74); g.fillStyle = "#3a6ab0"; g.fillRect(x + 38, 68, 4, 74); g.fillRect(x + 8, 103, 64, 4); } }
  });
  const tin = P.ctex("tin", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8bcc4"; g.fillRect(0, 0, W, H); g.fillStyle = "#9aa0aa"; for (let x = 0; x < W; x += 21) g.fillRect(x, 0, 7, H); g.fillStyle = "rgba(160,90,50,0.25)"; for (let i = 0; i < 12; i++) g.fillRect(r() * W, r() * H, 20, 8); });
  const redTin = P.ctex("redtin", 256, 256, (g, r, W, H) => { g.fillStyle = "#c0503a"; g.fillRect(0, 0, W, H); g.fillStyle = "#a04030"; for (let x = 0; x < W; x += 21) g.fillRect(x, 0, 7, H); });
  const dirt = P.ctex("dirt", 256, 256, (g, r, W, H) => { g.fillStyle = "#c98a5a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 140; i++) { g.fillStyle = P.jit(r, "#b87a4a", 0.08); g.beginPath(); g.ellipse(r() * W, r() * H, 3 + r() * 8, 2 + r() * 4, 0, 0, 7); g.fill(); } });
  const classWall = P.ctex("clwall", 512, 256, (g, r, W, H) => {
    g.fillStyle = "#f4ead0"; g.fillRect(0, 0, W, H); g.fillStyle = "#9ac0a0"; g.fillRect(0, H - 90, W, 90); g.fillStyle = "#6a8a70"; g.fillRect(0, H - 94, W, 6);
    for (let i = 0; i < 2; i++) { const x = 60 + i * 240; g.fillStyle = "#3a6ab0"; g.fillRect(x, 30, 150, 110); g.fillStyle = "#fff6dc"; g.fillRect(x + 8, 38, 134, 94); g.fillStyle = "#3a6ab0"; g.fillRect(x + 72, 38, 6, 94); g.fillRect(x + 8, 82, 134, 6); }
  });
  const wallM = toon("schW", { map: schoolWall });
  const banana = (x, z, s = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    const t = cyl(0.14, 0.2, 2.4, toon("btrunk", { color: "#7a8a3a" }), 7, g); t.position.y = 1.2;
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + R(); const l = sph(0.5, toon("bleaf" + (i % 2), { color: i % 2 ? "#5fae3c" : "#4f9a32" }), g, 8); l.scale.set(2.4, 0.18, 0.8); l.position.set(Math.cos(a) * 1.0, 2.5 + 0.2 * (i % 3), Math.sin(a) * 1.0); l.rotation.y = -a; l.rotation.z = 0.35; }
    return g;
  };

  // ================= BUS (origin): aisle along z, interior x -1.25..1.25 =================
  const road = tbox(30, 1, 900, toon("asph", { color: "#4a4e58" }), [6, 6]); at(road, 0, -1.6, 0); road.castShadow = false;
  const bf = tbox(2.6, 0.2, 14, toon("busF", { map: busFloor }), [1, 1]); at(bf, 0, -0.1, -3);
  const bodyM = toon("busBody", { color: "#e8e4d8" }), trimM = toon("busTrim", { color: "#f2c23a" });
  for (const s of [-1, 1]) {
    const low = tbox(0.12, 1.0, 14, bodyM, [2, 2]); at(low, s * 1.32, 0.5, -3);
    const up = tbox(0.12, 0.35, 14, bodyM, [2, 2]); at(up, s * 1.32, 2.45, -3);
    for (let i = 0; i < 8; i++) { const p = tbox(0.12, 1.1, 0.14, bodyM, [1, 1]); at(p, s * 1.32, 1.55, 3.6 - i * 1.9); }
    const rail = cyl(0.03, 0.03, 14, trimM, 8); rail.rotation.x = Math.PI / 2; at(rail, s * 0.95, 2.25, -3);
  }
  const roofStrip = tbox(2.76, 0.1, 14, bodyM, [2, 2]); at(roofStrip, 0, 2.67, -3); roofStrip.castShadow = false; roofStrip.receiveShadow = false;
  const backW = tbox(2.6, 2.7, 0.12, bodyM, [2, 2]); at(backW, 0, 1.35, -10);
  for (let i = 0; i < 5; i++) { const p = cyl(0.035, 0.035, 2.6, trimM, 8); at(p, (i % 2 ? 0.62 : -0.62), 1.3, 2.2 - i * 2.4); }
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) {
    const z = 1.6 - i * 1.8; const seat = tbox(0.9, 0.18, 0.7, toon("seatM", { map: busSeat }), [0.5, 0.5]); at(seat, s * 0.82, 0.5, z);
    const back = tbox(0.9, 0.7, 0.14, toon("seatM", { map: busSeat }), [0.5, 0.5]); at(back, s * 0.82, 0.95, z - 0.33);
    const leg = tbox(0.5, 0.42, 0.5, toon("seatLeg", { color: "#3a3f48" }), [1, 1]); at(leg, s * 0.82, 0.21, z);
  }
  // street outside, scrolling (period 64 m)
  const street = new THREE.Group(); scene.add(street);
  for (let k = -6; k <= 6; k++) for (const s of [-1, 1]) {
    const z0 = k * 64; building(s * 16, z0 + (s > 0 ? 10 : 0), s > 0 ? -Math.PI / 2 : Math.PI / 2, 5, 3, (k + 10 + (s > 0 ? 1 : 0)) % 4, street);
    tree(s * 8, z0 + 32, 0.9, street);
  }
  const sideW = tbox(8, 0.2, 900, toon("pave", { color: "#a8a49a" }), [3, 3]); at(sideW, -10, -1.05, 0); sideW.castShadow = false;
  const sideE = tbox(8, 0.2, 900, toon("pave", { color: "#a8a49a" }), [3, 3]); at(sideE, 10, -1.05, 0); sideE.castShadow = false;

  // ================= SCHOOL EXTERIOR (x=1000) =================
  const grassM = toon("grassS", { map: P.grass("gS", "#7fae4a") });
  const gS = tbox(500, 1, 280, grassM, [5, 5]); at(gS, S0, -0.5, 80); gS.castShadow = false;
  const lake = tbox(900, 0.2, 400, toon("lake", { map: P.water() }), [8, 8]); at(lake, S0, -0.25, -260); lake.castShadow = false;
  hills(S0, -160, 22, 1300);
  const yard = tbox(30, 0.04, 22, toon("dirtY", { map: dirt }), [4, 4]); at(yard, S0, 0.02, 2); yard.castShadow = false;
  const sch = tbox(20, 3.0, 6, wallM, [5, 3.0]); at(sch, S0, 1.5, -7);
  frustum([0, 0], [21, 8], 3.0, [0, 0], [21, 0.4], 4.6, toon("tinR", { map: tin }), [3, 3]).position.set(S0, 0, -7.2);
  for (let i = 0; i < 8; i++) { const p = cyl(0.09, 0.09, 3.0, toon("post", { color: "#7a5a3a" }), 8); at(p, S0 - 9 + i * 2.57, 1.5, -3.3); }
  flatSign("schS", "SCHOOL", "#3a6ab0", "#fbf7ec", 3.4, 0.7, 512, 104, "bold 72px Georgia, serif", S0, 3.4, -3.95);
  const sch2 = tbox(6, 2.8, 12, wallM, [5, 2.8]); at(sch2, S0 - 13, 1.4, -3);
  frustum([0, 0], [7, 13], 2.8, [0, 0], [0.4, 13], 4.2, toon("tinR", { map: tin }), [3, 3]).position.set(S0 - 13, 0, -3);
  for (const [x, z, s] of [[S0 + 13, -6, 1.1], [S0 + 17, 4, 0.9], [S0 - 20, 10, 1], [S0 + 22, -14, 1.2], [S0 - 6, -16, 1.1], [S0 + 6, -17, 1]]) tree(x, z, s);
  for (const [x, z] of [[S0 + 12, 8], [S0 - 11, 13], [S0 + 15, -1], [S0 - 17, 4], [S0 + 8, 16], [S0 - 4, 24]]) banana(x, z, 1.0 + R() * 0.3);
  // fence + gate at z=12
  const fenceM = toon("fence", { map: P.wood("fw", "#8a6a4a") });
  for (const s of [-1, 1]) { const f = tbox(13, 1.1, 0.12, fenceM, [1, 1]); at(f, S0 + s * 8.1, 0.55, 12); const p = tbox(0.3, 2.6, 0.3, toon("gpost", { color: "#e8e4d8" }), [1, 1]); at(p, S0 + s * 1.65, 1.3, 12); }
  const arch = tbox(3.6, 0.6, 0.16, toon("archM", { color: "#3a6ab0" }), [1, 1]); at(arch, S0, 2.85, 12);
  flatSign("gate", "SCHOOL", "#3a6ab0", "#fbf7ec", 3.2, 0.52, 512, 84, "bold 64px Georgia, serif", S0, 2.85, 12.09);
  const leaves = [-1, 1].map((s) => {
    const piv = new THREE.Group(); piv.position.set(S0 + s * 1.5, 0, 12); scene.add(piv);
    const bars = toon("gateM", { color: "#2a2e3a" });
    for (let i = 0; i < 6; i++) { const b = tbox(0.07, 1.6, 0.07, bars, [1, 1], piv); b.position.set(-s * (0.1 + i * 0.27), 0.95, 0); }
    for (const y of [0.3, 1.6]) { const b = tbox(1.5, 0.08, 0.08, bars, [1, 1], piv); b.position.set(-s * 0.75, y, 0); }
    return { piv, s };
  });

  // ================= CLASSROOM (x=2000) =================
  const cf = tbox(10, 0.3, 10, toon("clF", { map: P.wood("clf", "#a0703a") }), [2, 2]); at(cf, C0, -0.15, -1);
  const cw = toon("clW", { map: classWall });
  const cb = tbox(10, 3.4, 0.3, cw, [5, 2.5]); at(cb, C0, 1.7, -5.6); cb.castShadow = false;
  for (const s of [-1, 1]) { const w = tbox(0.3, 3.4, 10, cw, [5, 2.5]); at(w, C0 + s * 4.6, 1.7, -1); w.castShadow = false; }
  const front = tbox(10, 3.4, 0.3, cw, [5, 2.5]); at(front, C0, 1.7, 3.9); front.castShadow = false;
  const board = tbox(3.2, 1.2, 0.05, toon("chalkb", { color: "#2f4a3a" }), [1, 1]); at(board, C0, 1.9, 3.72);
  const desk = toon("desk", { map: P.wood("dk", "#8a5a34") });
  const DESKS = [];
  for (const [r, z] of [[0, 0.5], [1, -1.2], [2, -2.9]]) for (const x of [-1.4, 0, 1.4]) {
    const top = tbox(1.0, 0.06, 0.55, desk, [1, 1]); at(top, C0 + x, 0.75, z);
    const fp = tbox(1.0, 0.7, 0.05, desk, [1, 1]); at(fp, C0 + x, 0.38, z + 0.25);
    DESKS.push([C0 + x, z]);
  }
  const tdesk = tbox(1.6, 0.06, 0.8, desk, [1, 1]); at(tdesk, C0 + 0.2, 0.8, 2.3);
  const tfp = tbox(1.6, 0.76, 0.06, desk, [1, 1]); at(tfp, C0 + 0.2, 0.4, 2.68);
  const lampG = unlit("clLamp", { color: "#fff6dc" });
  for (const x of [-1.5, 1.5]) { const l = sph(0.25, lampG, scene, 10); at(l, C0 + x, 3.1, -1); }

  // ================= VILLAGE + HILLS (x=3000) =================
  const gV = tbox(700, 1, 700, toon("grassV", { map: P.grass("gV", "#86b24e") }), [5, 5]); at(gV, V0, -0.5, -100); gV.castShadow = false;
  hills(V0, -100, 24, 1200);
  const roadM = toon("dirtR", { map: dirt });
  for (let i = 0; i < 12; i++) { const z = 30 - i * 8, x = V0 + 1.6 * Math.sin(i * 0.5); const rs = tbox(3.2, 0.04, 8.4, roadM, [3, 3]); at(rs, x, 0.02, z, 0.18 * Math.cos(i * 0.5)); rs.castShadow = false; }
  const houseW = [toon("hw0", { color: "#e8c890" }), toon("hw1", { color: "#f4efe2" }), toon("hw2", { color: "#d8a070" })];
  const house = (x, z, ry, v) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const b = tbox(4, 2.4, 3.4, houseW[v % 3], [2, 2], g); b.position.y = 1.2;
    const d = tbox(0.8, 1.6, 0.05, toon("door", { color: "#6a4a32" }), [1, 1], g); d.position.set(0.6, 0.8, 1.72);
    const w = tbox(0.7, 0.6, 0.05, toon("hwin", { color: "#2a3448" }), [1, 1], g); w.position.set(-1.0, 1.4, 1.72);
    frustum([0, 0], [4.6, 4.0], 2.4, [0, 0], [4.6, 0.3], 3.5, toon("tinR", { map: tin }), [3, 3], g);
    return g;
  };
  [[-6, 16, 0.4, 0], [6.5, 8, -0.5, 1], [-7, -2, 0.3, 2], [7, -12, -0.3, 0], [-6.5, -22, 0.2, 1], [7.5, -32, -0.4, 2], [-8, -44, 0.1, 0]].forEach(([x, z, r, v]) => house(V0 + x, z, r, v));
  for (const [x, z] of [[-10, 8], [10, 0], [-11, -14], [11, -24], [-12, -36], [4, 22], [-3, -54]]) banana(V0 + x, z, 1.1);
  for (const [x, z, s] of [[-16, 20, 1.2], [15, 14, 1.0], [-18, -26, 1.3], [17, -40, 1.1], [14, -60, 1.2], [-20, -64, 1.0]]) tree(V0 + x, z, s);
  // 14 small schools across the plain (seen from high in shots J/K)
  const SCHOOLS = [];
  const R3 = P.rng(14);
  const spots = [[-34, -70], [-12, -88], [18, -76], [40, -96], [-50, -110], [4, -122], [30, -140], [-28, -150], [56, -128], [-62, -82], [62, -70], [-8, -170], [42, -178], [-46, -190]];
  for (const [dx, dz] of spots) {
    const g = new THREE.Group(); g.position.set(V0 + dx * 0.5, 0, dz); g.rotation.y = (R3() - 0.5) * 0.8; scene.add(g);
    const b = tbox(7, 2.6, 4, wallM, [5, 2.6], g); b.position.y = 1.3;
    frustum([0, 0], [7.6, 4.6], 2.6, [0, 0], [7.6, 0.3], 3.9, toon("rtin", { map: redTin }), [3, 3], g);
    const fp = cyl(0.06, 0.06, 5, toon("fpole", { color: "#e8e4d8" }), 6, g); fp.position.set(4.6, 2.5, 0);
    SCHOOLS.push([V0 + dx * 0.5, 5.6, dz]);
  }
  for (let i = 0; i < 26; i++) tree(V0 + (R3() - 0.5) * 150, -60 - R3() * 150, 1 + R3() * 0.6);

  api.SCHOOLS = SCHOOLS;
  return {
    update(st, f) {
      street.position.z = (f * 0.3) % 64;
      const a = (1 - (st.gate ?? 0)) * 1.45;
      for (const { piv, s } of leaves) piv.rotation.y = -s * a;
    },
  };
}
