// 65-day night world. Sets (far apart):
//  town (origin): snowy Arctic town, street along x (z 0..5) with streetlamps, school (left), house clusters left/right,
//    open snow field to the -z horizon with low hills, a world-mesh sun that sets/rises at z = -900, moon, stars.
//  earth (x = SX): globe with a white north and a red pin.   room (x = RX): kitchen with window, table, cereal, wall clock.
export const SX = 5000, RX = 9000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph } = api;
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const grp = (x, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g); return g; };
  const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); add(m, parent); m.castShadow = false; return m; };
  const soft = (m) => { m.userData.kind = "soft"; m.castShadow = false; return m; };
  const snowTex = P.ctex("snowN", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dde6f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowN", { map: snowTex }), roofM = toon("roofN", { color: "#f2f6ff" });

  // ================= TOWN =================
  const town = grp(0);
  const buckets = new Map();
  const bake = (key, geo, x, y, z, ry = 0) => {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, c = Math.cos(ry), s = Math.sin(ry);
    if (!buckets.has(key)) buckets.set(key, { p: [], n: [] }); const b = buckets.get(key);
    for (let i = 0; i < p.count; i++) { const a = p.getX(i), d = p.getZ(i), e = n.getX(i), f = n.getZ(i); b.p.push(x + a * c + d * s, y + p.getY(i), z - a * s + d * c); b.n.push(e * c + f * s, n.getY(i), -e * s + f * c); }
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const prism = (w, d, h) => { const g = box(w, h, d).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setZ(i, p.getZ(i) * 0.04); g.computeVertexNormals(); return g; };
  const G = { body: box(6, 4.6, 5), roof: prism(6.8, 6.0, 2.8), chim: box(0.9, 1.7, 0.9), cap: box(1.05, 0.22, 1.05), win: box(1.1, 1.1, 0.12), door: box(1.1, 2.1, 0.14) };
  const R = P.rng(91), cols = ["#c8664a", "#6a8ac8", "#d8a850", "#7aa874", "#a878c0", "#cf8a8a"];
  const house = (x, z, ry) => {
    const v = Math.floor(R() * 6), chx = R() > 0.5 ? 1.6 : -1.6, lit = [true, R() > 0.35, R() > 0.5, R() > 0.5], co = Math.cos(ry), si = Math.sin(ry), L = (dx, dz) => [x + dx * co + dz * si, z - dx * si + dz * co];
    bake("w" + v, G.body, x, 2.3, z, ry); bake("roof", G.roof, x, 4.6 + 1.4, z, ry);
    let q = L(chx, -1.0); bake("chim", G.chim, q[0], 6.9, q[1], ry); bake("roof", G.cap, q[0], 7.85, q[1], ry);
    [[-1.8, 3.0], [1.8, 3.0], [-1.8, 1.2], [1.8, 1.2]].forEach(([wx, wy], i) => { if (!lit[i]) return; q = L(wx, 2.5); bake("win", G.win, q[0], wy, q[1], ry); });
    q = L(0, 2.5); bake("door", G.door, q[0], 1.05, q[1], ry);
  };
  for (const z of [-7, -19, -31, -43, -58, -74]) { for (const x of [-23, -34, -45, -56, -70]) house(x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, (R() - 0.5) * 0.3); for (const x of [17, 28, 39, 50, 64]) house(x + (R() - 0.5) * 2, z + (R() - 0.5) * 2, (R() - 0.5) * 0.3); }
  for (let x = -60; x <= 60; x += 11) house(x + (R() - 0.5) * 2, 15 + (R() - 0.5) * 2, Math.PI + (R() - 0.5) * 0.2); // row across the street (faces -z)
  for (const [key, b] of buckets) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    const m = key === "win" ? unlit("winN", { color: "#ffd77a" }) : key === "roof" ? roofM : key === "chim" ? toon("chN", { color: "#8a4a3a" }) : key === "door" ? toon("doN", { color: "#5a2e22" }) : toon("wN" + key, { color: cols[+key[1]] });
    const me = add(new THREE.Mesh(g, m), town); me.frustumCulled = false;
  }
  const gnd = tbox(2400, 1, 2400, snowM, [8, 8], town); gnd.position.set(0, -0.5, -800); gnd.castShadow = false;
  const road = tbox(240, 0.06, 5, toon("roadN", { map: P.ctex("roadN", 256, 64, (g, r, W, H) => { g.fillStyle = "#c4cce0"; g.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { g.fillStyle = P.jit(r, "#b4bed6", 0.05); g.fillRect(r() * W, 8 + r() * 48, 30 + r() * 40, 3); } }) }), [20, 1], town); road.position.set(0, 0.03, 2.5); road.castShadow = false;
  // low snowy hills on the horizon
  const hillM = toon("hillN", { color: "#dfe6f6" });
  for (let i = 0; i < 16; i++) { const s = sph(70 + (i % 4) * 25, hillM, town, 18); s.position.set(-720 + i * 96, 0, -470 - (i % 3) * 40); s.scale.y = 0.13; s.castShadow = false; }
  // school (front faces +z, door at x = -6)
  const school = new THREE.Group(); town.add(school);
  { const wallM = toon("schW", { color: "#c8784a" }), trimM = toon("schT", { color: "#f4f1ea" });
    tbox(12, 5.2, 7, wallM, [3, 1], school).position.set(-6, 2.6, -13.5);
    tbox(12.6, 0.4, 7.6, snowM, [3, 2], school).position.set(-6, 5.4, -13.5);
    tbox(12.3, 0.3, 7.3, trimM, [3, 1], school).position.set(-6, 5.1, -13.5);
    tbox(1.6, 2.4, 0.16, toon("schD", { color: "#2b4fb0" }), [1, 1], school).position.set(-3.5, 1.2, -9.95);
    tbox(2.2, 0.2, 0.6, trimM, [1, 1], school).position.set(-3.5, 2.6, -9.8);
    for (const x of [-10.4, -7.6, -1.0]) for (const y of [1.6, 3.7]) tbox(1.4, 1.1, 0.12, unlit("schWin", { color: "#ffd77a" }), [1, 1], school).position.set(x, y, -9.95);
    const st = P.ctex("schSign", 512, 128, (g, r, W, H) => { g.fillStyle = "#fff4d0"; g.fillRect(0, 0, W, H); g.strokeStyle = "#14101a"; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); g.fillStyle = "#2b4fb0"; g.font = `86px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SCHOOL", W / 2, H / 2 + 6); }, { repeat: false });
    const sg = plane(3.0, 0.75, unlit("schSignM", { map: st }), school); sg.position.set(-3.5, 3.5, -9.88); }
  // streetlamps along the far side of the road (z = -0.4) and the near side (z = 5.6)
  const lampGlowM = new THREE.MeshBasicMaterial({ color: "#ffd88a", transparent: true, opacity: 0.22, depthWrite: false, fog: false });
  const poolM = new THREE.MeshBasicMaterial({ color: "#ffe2a0", transparent: true, opacity: 0.35, depthWrite: false });
  const postM = toon("postN", { color: "#3a3d52" }), bulbM = unlit("bulbN", { color: "#fff0b0" }), lamps = [];
  for (const [x, z, s] of [[-30, -0.4, 1], [-18, -0.4, 1], [-7, -0.4, 1], [7, -0.4, 1], [19, -0.4, 1], [31, -0.4, 1], [-24, 5.6, -1], [-12, 5.6, -1], [12, 5.6, -1], [24, 5.6, -1]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); town.add(g);
    cyl(0.08, 0.1, 4.3, postM, 10, g).position.y = 2.15; const arm = tbox(0.08, 0.08, 1.0, postM, [1, 1], g); arm.position.set(0, 4.25, 0.45 * s);
    const hd = cyl(0.12, 0.32, 0.28, postM, 12, g); hd.position.set(0, 4.15, 0.9 * s); const b = sph(0.16, bulbM, g, 10); b.position.set(0, 3.98, 0.9 * s);
    const gl = soft(new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 10), lampGlowM)); gl.position.set(0, 3.95, 0.9 * s); gl.renderOrder = 2; g.add(gl);
    const pool = soft(new THREE.Mesh(new THREE.CircleGeometry(2.2, 28), poolM)); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.075, 0.9 * s); pool.scale.y = 0.8; g.add(pool);
    lamps.push({ b, gl, pool });
  }
  // sun (world mesh, fog-free) + halo
  const sunG = new THREE.Group(); town.add(sunG); sunG.scale.setScalar(1.5);
  const sunD = sph(26, unlit("sunN", { color: "#ffc46a", fog: false }), sunG, 32); sunD.castShadow = false;
  const haloM = new THREE.MeshBasicMaterial({ color: "#ffb070", transparent: true, opacity: 0.28, depthWrite: false, fog: false });
  const halo = soft(new THREE.Mesh(new THREE.SphereGeometry(52, 28, 16), haloM)); sunG.add(halo); halo.renderOrder = -5;
  // blue noon glow band on the horizon
  const glowM = new THREE.MeshBasicMaterial({ color: "#b4d4ff", transparent: true, opacity: 0, depthWrite: false, fog: false });
  const glow = soft(new THREE.Mesh(new THREE.SphereGeometry(70, 24, 12), glowM)); glow.position.set(30, 0, -1000); glow.scale.set(14, 1.2, 1); glow.renderOrder = -5; town.add(glow);
  const moon = sph(20, unlit("moonN", { color: "#fff6d0", fog: false }), town, 28); moon.position.set(-60, 120, -560); moon.castShadow = false;
  // stars
  const starGeo = (n, RR, cx, seed, minY) => { const r = P.rng(seed), pos = []; for (let i = 0; i < n; i++) { let v; do { v = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); } while (v.lengthSq() > 1 || v.lengthSq() < 0.05 || v.y / v.length() < minY); v.normalize();
    const s = RR * (0.0014 + r() * 0.0022), c = v.clone().multiplyScalar(RR), t1 = new THREE.Vector3(0, 1, 0).cross(v).normalize(), t2 = v.clone().cross(t1).normalize();
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) pos.push(cx + c.x + (t1.x * a + t2.x * b) * s, c.y + (t1.y * a + t2.y * b) * s, c.z + (t1.z * a + t2.z * b) * s); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g; };
  const starM = new THREE.MeshBasicMaterial({ color: "#eef2ff", fog: false, side: THREE.DoubleSide, depthWrite: false, transparent: true });
  const mkStars = (...a) => { const m = new THREE.Mesh(starGeo(...a), starM); m.userData.kind = "soft"; m.frustumCulled = false; m.renderOrder = -6; scene.add(m); return m; };
  const tStars = mkStars(700, 1500, 0, 7, 0.08), sStars = mkStars(1200, 1500, SX, 11, -1);

  // ================= EARTH =================
  const earthT = P.ctex("earthN", 1024, 512, (g, r, W, H) => {
    g.fillStyle = "#2f7fd0"; g.fillRect(0, 0, W, H); g.fillStyle = "#3a8ae0"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H, 60, 4);
    const land = (cx, cy, s, col) => { const bl = [[0, 0, 1, 0.7], [0.7, -0.35, 0.6, 0.45], [-0.65, 0.2, 0.55, 0.5], [0.3, 0.55, 0.5, 0.5], [-0.35, -0.5, 0.5, 0.35]]; for (const pad of [5, 0]) { g.fillStyle = pad ? "#1e4a2a" : col; for (const [a, b, c, d] of bl) { g.beginPath(); g.ellipse(cx + a * s, cy + b * s, c * s * 0.8 + pad, d * s + pad, a, 0, 7); g.fill(); } } };
    for (let x = 0; x < W; x += 128) land(x + 50, 150, 70, "#6aa84f");
    for (const [x, y, s] of [[230, 300, 55], [560, 300, 60], [860, 330, 50], [420, 360, 35]]) land(x, y, s, "#78b858");
    g.fillStyle = "#f4f8ff"; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += 32) g.lineTo(x, 118 + 16 * Math.sin(x * 0.05) + r() * 10); g.lineTo(W, 0); g.fill(); g.fillRect(0, H - 36, W, 36);
    g.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(r() * W, 200 + r() * (H - 280), 50 + r() * 40, 10, 0, 0, 7); g.fill(); }
  }, { repeat: false });
  const earth = sph(1.55, toon("earthN", { map: earthT }), scene, 48); earth.position.set(SX, 0, 0);
  const pin = new THREE.Group(); earth.add(pin);
  { const d = new THREE.Vector3(-0.2, 0.6, 0.77).normalize(); pin.position.copy(d.clone().multiplyScalar(1.55)); pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const pm = toon("pinN", { color: "#e83a3a" }); const c = cyl(0.11, 0.0, 0.36, pm, 14, pin); c.position.y = 0.18; const h = sph(0.15, pm, pin, 16); h.position.y = 0.42; const hl = sph(0.05, unlit("pinHl", { color: "#ffb0b0" }), pin, 8); hl.position.set(-0.05, 0.47, 0.09); }

  // ================= ROOM (kitchen) =================
  const room = grp(RX);
  { const wallpaper = P.ctex("nwall", 256, 256, (g, r, W, H) => { g.fillStyle = "#e8c88a"; g.fillRect(0, 0, W, H); g.fillStyle = "#dfba78"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H); g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(r() * W, r() * H, 4, 0, 7); g.fill(); } });
    const wm = toon("nwallM", { map: wallpaper }), flr = tbox(8, 0.2, 8, toon("nfl", { map: P.parquet() }), [3, 3], room); flr.position.set(0, -0.1, -0.5);
    tbox(8, 3.6, 0.2, wm, [2, 2], room).position.set(0, 1.8, -3.4); for (const s of [-1, 1]) tbox(0.2, 3.6, 8, wm, [2, 2], room).position.set(s * 3.4, 1.8, -0.5);
    const nw = P.ctex("nnight", 512, 512, (g, r, W, H) => { g.fillStyle = "#0e1a44"; g.fillRect(0, 0, W, H); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#081032"); gr.addColorStop(1, "#24407a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = "#fff"; for (let i = 0; i < 90; i++) { const s = 2 + r() * 4; g.beginPath(); g.arc(r() * W, r() * H * 0.7, s, 0, 7); g.fill(); }
      g.fillStyle = "#e8eefc"; g.fillRect(0, H - 80, W, 80);
      for (const [x, c] of [[40, "#c8664a"], [200, "#6a8ac8"], [360, "#d8a850"]]) { g.fillStyle = c; g.fillRect(x, H - 170, 110, 100); g.fillStyle = "#f2f6ff"; g.beginPath(); g.moveTo(x - 14, H - 170); g.lineTo(x + 55, H - 226); g.lineTo(x + 124, H - 170); g.fill(); g.fillStyle = "#ffd77a"; g.fillRect(x + 20, H - 145, 26, 26); g.fillRect(x + 66, H - 145, 26, 26); }
      g.fillStyle = "#3a3d52"; g.fillRect(310, H - 300, 8, 230); g.fillStyle = "#fff0b0"; g.beginPath(); g.arc(314, H - 300, 14, 0, 7); g.fill(); }, { repeat: false });
    plane(1.6, 1.5, unlit("nnightM", { map: nw }), room).position.set(-0.7, 1.95, -3.29); const fr = toon("nwinF", { color: "#f4f1ea" });
    for (const [w, h, x, y] of [[1.8, 0.1, 0, 0.79], [1.8, 0.14, 0, -0.79], [0.1, 1.6, -0.85, 0], [0.1, 1.6, 0.85, 0], [0.06, 1.5, 0, 0], [1.6, 0.05, 0, 0.1]]) tbox(w, h, 0.08, fr, [1, 1], room).position.set(-0.7 + x, 1.95 + y, -3.26);
    // bed (right), nightstand + alarm clock, wall calendar (left of the window)
    const woodM = toon("bWood", { color: "#a8703f" });
    tbox(1.7, 0.35, 2.3, woodM, [1, 1], room).position.set(2.45, 0.25, -2.1);
    tbox(1.7, 1.1, 0.12, woodM, [1, 1], room).position.set(2.45, 0.55, -3.25);
    tbox(1.6, 0.22, 2.15, toon("bMat", { color: "#f4f1ea" }), [1, 1], room).position.set(2.45, 0.53, -2.1);
    tbox(1.66, 0.12, 1.5, toon("bBlank", { color: "#3f6fd0" }), [1, 1], room).position.set(2.45, 0.68, -1.75);
    const pil = tbox(1.1, 0.18, 0.45, toon("bPil", { color: "#ffffff" }), [1, 1], room); pil.position.set(2.45, 0.72, -2.9);
    tbox(0.6, 0.62, 0.5, woodM, [1, 1], room).position.set(1.25, 0.31, -2.95);
    const lampM = unlit("bLampOff", { color: "#5a5a72" }); cyl(0.05, 0.08, 0.3, toon("bLampP", { color: "#3a3d52" }), 10, room).position.set(1.1, 0.77, -3.05); cyl(0.12, 0.18, 0.18, lampM, 14, room).position.set(1.1, 0.98, -3.05);
    const rug = tbox(2.6, 0.02, 1.8, toon("nrug", { map: P.carpet() }), [1, 1], room); rug.position.set(-0.2, 0.01, -0.6); }
  const clock = new THREE.Group(); clock.position.set(1.45, 2.45, -3.28); room.add(clock);
  const cf = P.ctex("nClk", 256, 256, (g) => { g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = "#14101a"; g.lineWidth = 12; g.stroke(); g.fillStyle = "#14101a"; g.font = `38px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; g.fillText(String(i), 128 + Math.sin(a) * 88, 131 - Math.cos(a) * 88); } }, { repeat: false });
  plane(0.75, 0.75, unlit("nClkM", { map: cf, transparent: true }), clock); const hm = toon("nHand", { color: "#14101a" }), mm = toon("nHandR", { color: "#d8383e" });
  const hh = new THREE.Group(), mh = new THREE.Group(); clock.add(hh, mh); hh.position.z = 0.03; mh.position.z = 0.045;
  tbox(0.045, 0.19, 0.012, hm, [1, 1], hh).position.y = 0.085; tbox(0.03, 0.29, 0.012, mm, [1, 1], mh).position.y = 0.13;

  const alarm = new THREE.Group(); alarm.position.set(1.38, 0.62, -2.85); room.add(alarm);
  { const red = toon("alR", { color: "#e8383e" }); const body = cyl(0.13, 0.13, 0.09, red, 24, alarm); body.rotation.x = Math.PI / 2; body.position.y = 0.17;
    const af = P.ctex("alF", 128, 128, (g) => { g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = "#14101a"; g.lineWidth = 6; g.stroke(); g.lineCap = "round"; g.lineWidth = 7; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 28); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(64, 64); g.lineTo(40, 76); g.stroke(); }, { repeat: false });
    const fc = plane(0.2, 0.2, unlit("alFM", { map: af, transparent: true }), alarm); fc.position.set(0, 0.17, 0.047);
    for (const sx of [-1, 1]) { const bell = sph(0.06, toon("alB", { color: "#f2c14e" }), alarm, 12); bell.position.set(sx * 0.08, 0.31, 0); bell.scale.y = 0.7; const leg = cyl(0.015, 0.02, 0.08, toon("alL", { color: "#3a3d52" }), 6, alarm); leg.position.set(sx * 0.08, 0.04, 0); } }
  const calTex = (day) => P.ctex("cal" + day, 256, 320, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 320); g.fillStyle = "#e8383e"; g.fillRect(0, 0, 256, 80); g.strokeStyle = "#14101a"; g.lineWidth = 8; g.strokeRect(4, 4, 248, 312);
    g.fillStyle = "#ffffff"; g.font = `52px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DEC", 128, 46); g.fillStyle = "#14101a"; g.font = `190px ${FONT}`; g.fillText(String(day), 128, 212); }, { repeat: false });
  const cal21 = unlit("cal21M", { map: calTex(21) }), cal7 = unlit("cal7M", { map: calTex(7) });
  const calG = new THREE.Group(); calG.position.set(-2.45, 2.55, -3.27); room.add(calG); const calP = plane(0.8, 1.0, cal21, calG); calP.position.y = -0.5;
  tbox(0.06, 0.06, 0.04, toon("calPin", { color: "#3a3d52" }), [1, 1], calG).position.set(0, 0.02, 0.02);
  return { update(st, f, shot) {
    const T = shot.set === "town";
    town.visible = tStars.visible = T; sStars.visible = earth.visible = shot.set === "earth"; room.visible = shot.set === "room";
    starM.opacity = st.stars ?? 1;
    sunG.visible = !!st.sun; if (st.sun) sunG.position.set(...st.sun);
    glowM.opacity = st.glow ?? 0; glow.visible = (st.glow ?? 0) > 0.01;
    moon.visible = !!st.moon;
    lamps.forEach((l, i) => { const on = st.lamps ?? 1; l.gl.visible = l.pool.visible = on > 0.5; lampGlowM.opacity = 0.22 * (0.9 + 0.1 * Math.sin(f * 0.2 + i)); });
    if (earth.visible) { earth.rotation.set(0.0, st.er ?? 0, 0); pin.visible = (st.pin ?? 0) > 0.01; pin.scale.setScalar(Math.max(0.01, st.pin ?? 0)); }
    if (room.visible) { const c = st.cal ?? 21; calP.material = c === 7 ? cal7 : cal21; calG.scale.y = st.calFlip ?? 1;
      const rg = st.ring ?? 0; alarm.rotation.z = rg ? 0.12 * Math.sin(f * 2.3) : 0; alarm.position.x = 1.38 + (rg ? 0.01 * Math.sin(f * 3.1) : 0); }
    const h = st.hour ?? 8; mh.rotation.z = -(h % 1) * Math.PI * 2; hh.rotation.z = -(h / 12) * Math.PI * 2;
  } };
}
