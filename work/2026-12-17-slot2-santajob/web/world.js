// Santa's job world. Sets (far apart, one visible at a time):
//  town (origin): endless snowy town at night (merged meshes, repeats every PERIOD m so it can scroll under a flying sleigh),
//    hero flat roof at y = HY, 3D sleigh, passenger plane, speed streaks, big moon.
//  space (x=SX): half-lit Earth with night lights, stars.  lab (x=LX): blackboard room.  room (x=RX): your living room.
export const SX = 5000, LX = 7000, RX = 9000, HY = 8.5, FY = 24, PERIOD = 96;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph, at } = api;
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const grp = (x, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g); return g; };
  const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); add(m, parent); m.castShadow = false; return m; };
  const snowTex = P.ctex("snowJ", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dde6f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowJ", { map: snowTex }), roofM = toon("roofJ", { color: "#f2f6ff" });

  // ---------- merged town ----------
  const buckets = new Map();
  const bake = (key, geo, x, y, z, ry = 0) => {
    const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, c = Math.cos(ry), s = Math.sin(ry);
    if (!buckets.has(key)) buckets.set(key, { p: [], n: [] }); const b = buckets.get(key);
    for (let i = 0; i < p.count; i++) { const a = p.getX(i), d = p.getZ(i), e = n.getX(i), f = n.getZ(i); b.p.push(x + a * c + d * s, y + p.getY(i), z - a * s + d * c); b.n.push(e * c + f * s, n.getY(i), -e * s + f * c); }
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const prism = (w, d, h) => { const g = box(w, h, d).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setZ(i, p.getZ(i) * 0.04); g.computeVertexNormals(); return g; };
  const G = { body: box(6, 4.6, 5), roof: prism(6.8, 6.0, 2.8), chim: box(0.9, 1.7, 0.9), cap: box(1.05, 0.22, 1.05), win: box(1.1, 1.1, 0.12), door: box(1.1, 2.1, 0.14) };
  const R = P.rng(77), cols = ["#c8664a", "#6a8ac8", "#d8a850", "#7aa874", "#a878c0", "#cf8a8a"];
  for (let row = 0; row < 8; row++) for (let c = -10; c <= 10; c++) {
    const v = Math.floor(R() * 6), jx = (R() - 0.5) * 2, jz = (R() - 0.5) * 2, ry = (R() - 0.5) * 0.3, chx = R() > 0.5 ? 1.6 : -1.6, lit = [R() > 0.2, R() > 0.35, R() > 0.5, R() > 0.5];
    for (let k = -3; k <= 1; k++) { // the same 8 rows again and again = seamless scrolling
      if (Math.abs(c) > 6 && k > 0) continue;
      const x = c * 11 + jx, z = row * 12 + k * PERIOD + jz, co = Math.cos(ry), si = Math.sin(ry), L = (dx, dz) => [x + dx * co + dz * si, z - dx * si + dz * co];
      bake("w" + v, G.body, x, 2.3, z, ry); bake("roof", G.roof, x, 4.6 + 1.4, z, ry);
      let q = L(chx, -1.0); bake("chim", G.chim, q[0], 6.9, q[1], ry); bake("roof", G.cap, q[0], 7.85, q[1], ry);
      [[-1.8, 3.0], [1.8, 3.0], [-1.8, 1.2], [1.8, 1.2]].forEach(([wx, wy], i) => { if (!lit[i] && i) return; q = L(wx, 2.5); bake("win", G.win, q[0], wy, q[1], ry); });
      q = L(0, 2.5); bake("door", G.door, q[0], 1.05, q[1], ry);
    }
  }
  const town = grp(0), tile = new THREE.Group(); town.add(tile);
  for (const [key, b] of buckets) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    const m = key === "win" ? unlit("winJ", { color: "#ffd77a" }) : key === "roof" ? roofM : key === "chim" ? toon("chJ", { color: "#8a4a3a" }) : key === "door" ? toon("doJ", { color: "#5a2e22" }) : toon("wJ" + key, { color: cols[+key[1]] });
    const me = add(new THREE.Mesh(g, m), tile); me.frustumCulled = false;
  }
  const gnd = tbox(1600, 1, 2400, snowM, [8, 8], town); gnd.position.set(0, -0.5, -900); gnd.castShadow = false;
  // lights all the way to the horizon
  { const p = []; const r = P.rng(5); for (let i = 0; i < 1500; i++) { const z = -330 - r() * 900, x = (r() - 0.5) * (260 - z * 1.0), s = 0.45 + r() * 0.5, y = 2 + r() * 3; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) p.push(x + a * s, y + b * s, z); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#f0c070", fog: false })); m.userData.kind = "soft"; m.frustumCulled = false; town.add(m); }
  for (let i = 0; i < 14; i++) { const s = sph(150 + (i % 3) * 50, toon("hiJ", { color: "#c8d0e8" }), town, 14); s.position.set(-900 + i * 140, -60, -1150 - (i % 4) * 60); s.scale.y = 0.6; s.castShadow = false; }
  const moon = sph(24, unlit("moonJ", { color: "#fff6d0", fog: false }), town, 28); moon.position.set(-78, 92, -620); moon.castShadow = false;
  const starGeo = (n, RR, cx, seed, minY) => { const r = P.rng(seed), pos = []; for (let i = 0; i < n; i++) { let v; do { v = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); } while (v.lengthSq() > 1 || v.lengthSq() < 0.05 || v.y / v.length() < minY); v.normalize();
    const s = RR * (0.0014 + r() * 0.0022), c = v.clone().multiplyScalar(RR), t1 = new THREE.Vector3(0, 1, 0).cross(v).normalize(), t2 = v.clone().cross(t1).normalize();
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) pos.push(cx + c.x + (t1.x * a + t2.x * b) * s, c.y + (t1.y * a + t2.y * b) * s, c.z + (t1.z * a + t2.z * b) * s); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g; };
  const starM = new THREE.MeshBasicMaterial({ color: "#eef2ff", fog: false, side: THREE.DoubleSide, depthWrite: false });
  const mkStars = (...a) => { const m = new THREE.Mesh(starGeo(...a), starM); m.userData.kind = "soft"; m.frustumCulled = false; m.renderOrder = -6; scene.add(m); return m; };
  const tStars = mkStars(500, 1500, 0, 7, 0.1), sStars = mkStars(1200, 1500, SX, 11, -1);

  // hero roof
  const hero = new THREE.Group(); town.add(hero);
  tbox(8.2, HY - 0.5, 7.6, toon("heroW", { color: "#b8604a" }), [2, 2], hero).position.set(0, (HY - 0.5) / 2, 0);
  tbox(8.8, 0.5, 8.2, snowM, [4, 4], hero).position.set(0, HY - 0.25, 0);
  const brick = P.ctex("brickJ", 256, 256, (g, r, W, H) => { g.fillStyle = "#5a2e26"; g.fillRect(0, 0, W, H); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = P.jit(r, "#b05a44", 0.08); g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 32 + 3, 58, 26); } });
  tbox(1.2, 1.7, 1.1, toon("brickJ", { map: brick }), [1, 1], hero).position.set(1.75, HY + 0.85, -1.5);
  tbox(1.4, 0.25, 1.3, roofM, [1, 1], hero).position.set(1.75, HY + 1.8, -1.5);

  // ---------- sack (roof shots) ----------
  const sackM = toon("sackJ", { color: "#a8743c" }), ropeM = toon("ropeJ", { color: "#f2d48a" });
  const mkSack = (parent, s) => { const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s); const b = sph(0.8, sackM, g, 18); b.position.y = 0.72; b.scale.set(1, 0.95, 0.9); const n = cyl(0.34, 0.5, 0.35, sackM, 14, g); n.position.y = 1.5; const r = cyl(0.4, 0.4, 0.1, ropeM, 14, g); r.position.y = 1.42; const t = cyl(0.5, 0.3, 0.3, sackM, 14, g); t.position.y = 1.76; return g; };
  const sack = mkSack(hero, 1);

  // ---------- sleigh (faces +z) ----------
  const sl = new THREE.Group(); scene.add(sl);
  const bodyM = toon("slBody", { color: "#1f8a6a" }), goldM = toon("slGold", { color: "#f2c14e" }), seatM = toon("slSeat", { color: "#7a3b2a" });
  { const sh = new THREE.Shape(); // side profile: x = forward (z), y = up
    sh.moveTo(-1.05, 0.28); sh.lineTo(0.75, 0.28); sh.bezierCurveTo(1.25, 0.3, 1.3, 0.9, 1.1, 1.0); sh.bezierCurveTo(0.95, 1.05, 0.9, 0.8, 0.6, 0.72); sh.bezierCurveTo(0.2, 0.62, -0.2, 0.7, -0.45, 1.0); sh.bezierCurveTo(-0.65, 1.3, -0.9, 1.45, -1.2, 1.4); sh.bezierCurveTo(-1.1, 1.0, -1.2, 0.6, -1.05, 0.28);
    for (const s of [-1, 1]) { const g = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false, curveSegments: 10 }), m = add(new THREE.Mesh(g, bodyM), sl); m.rotation.y = -Math.PI / 2; m.position.set(s * 0.68 + 0.05, 0, 0);
      const run = tbox(0.1, 0.09, 2.3, goldM, [1, 1], sl); run.position.set(s * 0.68, 0.05, -0.1); const cu = add(new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 8, 14, Math.PI * 1.1), goldM), sl); cu.rotation.y = -Math.PI / 2; cu.rotation.x = 0; cu.position.set(s * 0.68, 0.33, 1.05); cu.rotation.z = 0; cu.geometry.rotateZ(-Math.PI / 2);
      for (const z of [-0.8, 0.5]) tbox(0.07, 0.26, 0.07, goldM, [1, 1], sl).position.set(s * 0.68, 0.18, z); } }
  tbox(1.3, 0.1, 1.9, seatM, [1, 1], sl).position.set(0, 0.32, -0.15);
  tbox(1.3, 0.3, 0.55, seatM, [1, 1], sl).position.set(0, 0.5, -0.55);
  { const f = tbox(1.3, 0.75, 0.1, bodyM, [1, 1], sl); f.position.set(0, 0.62, 1.0); f.rotation.x = 0.12; const t = tbox(1.36, 0.1, 0.16, goldM, [1, 1], sl); t.position.set(0, 1.0, 1.05); const b = tbox(1.3, 1.15, 0.1, bodyM, [1, 1], sl); b.position.set(0, 0.85, -1.08); b.rotation.x = -0.1;
    const em = cyl(0.17, 0.17, 0.06, goldM, 16, sl); em.rotation.x = Math.PI / 2; em.position.set(0, 0.64, 1.08); }
  const slSack = mkSack(sl, 0.75); slSack.position.set(0.1, 0.5, -1.7); tbox(1.3, 0.1, 1.1, seatM, [1, 1], sl).position.set(0, 0.42, -1.65);
  const bubM = new THREE.MeshBasicMaterial({ color: "#ffe68a", transparent: true, opacity: 0.1, depthWrite: false, fog: false });
  const bub = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 20), bubM); bub.userData.kind = "soft"; bub.position.set(0, 1.0, -0.3); sl.add(bub);
  // hot air in front of the sleigh
  const hots = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), new THREE.MeshBasicMaterial({ color: ["#fff2a0", "#ff9a3a", "#ff5a2a"][i], transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.geometry.rotateX(Math.PI / 2); m.userData.kind = "soft"; m.renderOrder = 3 + i; m.position.set(0, 0.55, 0.35 + i * 0.12); m.scale.set(0.95 + i * 0.2, 0.75 + i * 0.16, 1.15 + i * 0.22); sl.add(m); return m; });

  // ---------- passenger plane (faces +z, own plain design) ----------
  const pl = new THREE.Group(); scene.add(pl);
  { const w = toon("plW", { color: "#f4f6fb" }), b = toon("plB", { color: "#3f7fd0" }), d = toon("plD", { color: "#8a94a8" });
    const f = cyl(0.8, 0.8, 9, w, 22, pl); f.rotation.x = Math.PI / 2; const n = sph(0.8, w, pl, 20); n.position.z = 4.5; n.scale.z = 1.5; const t = cyl(0.8, 0.25, 2.8, w, 20, pl); t.rotation.x = Math.PI / 2; t.position.z = -5.9;
    for (const s of [-1, 1]) { const wi = tbox(5.2, 0.16, 1.5, w, [1, 1], pl); wi.position.set(s * 3.1, -0.25, -0.6); wi.rotation.y = s * 0.35; wi.rotation.z = s * 0.06; const e = cyl(0.36, 0.3, 1.4, b, 14, pl); e.rotation.x = Math.PI / 2; e.position.set(s * 2.4, -0.65, 0.3); const ef = cyl(0.28, 0.28, 0.06, d, 14, pl); ef.rotation.x = Math.PI / 2; ef.position.set(s * 2.4, -0.65, 1.02); const h = tbox(1.9, 0.12, 0.9, w, [1, 1], pl); h.position.set(s * 1.0, 0.15, -6.6); h.rotation.y = s * 0.35;
      for (let i = 0; i < 12; i++) { const o = tbox(0.05, 0.26, 0.2, unlit("plWin", { color: "#ffe08a" }), [1, 1], pl); o.position.set(s * 0.79, 0.16, 3.4 - i * 0.6); }
      const c = tbox(0.42, 0.26, 0.1, toon("plC", { color: "#20304e" }), [1, 1], pl); c.position.set(s * 0.25, 0.34, 5.35); c.rotation.x = -0.75; c.rotation.y = s * 0.35; }
    const fin = tbox(0.14, 1.9, 1.2, b, [1, 1], pl); fin.position.set(0, 1.2, -6.5); fin.rotation.x = -0.35; }

  // ---------- speed streaks (camera-side of the sleigh) ----------
  const stM = new THREE.MeshBasicMaterial({ color: "#eaf4ff", transparent: true, opacity: 0.7, depthWrite: false, fog: false });
  const streaks = []; { const r = P.rng(31); for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, d = 2.4 + r() * 7, m = new THREE.Mesh(new THREE.BoxGeometry(0.03 + r() * 0.04, 0.03 + r() * 0.03, 1), stM); m.userData = { kind: "soft", x: Math.cos(a) * d, y: Math.sin(a) * d * 0.9, o: r(), l: 5 + r() * 12, v: 0.7 + r() * 0.6 }; scene.add(m); streaks.push(m); } }

  // ================= SPACE =================
  const earthT = P.ctex("earthJ", 1024, 512, (g, r, W, H) => {
    g.fillStyle = "#2f7fd0"; g.fillRect(0, 0, W, H); g.fillStyle = "#3a8ae0"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H, 60, 4);
    const land = (cx, cy, s, col) => { g.fillStyle = col; const bl = [[0, 0, 1, 0.7], [0.7, -0.35, 0.6, 0.45], [-0.65, 0.2, 0.55, 0.5], [0.3, 0.55, 0.5, 0.5], [-0.35, -0.5, 0.5, 0.35], [0.15, 0.95, 0.28, 0.4]]; for (const pad of [5, 0]) { g.fillStyle = pad ? "#1e4a2a" : col; for (const [a, b, c, d] of bl) { g.beginPath(); g.ellipse(cx + a * s, cy + b * s, c * s * 0.8 + pad, d * s + pad, a, 0, 7); g.fill(); } } };
    for (const [x, y, s] of [[180, 200, 70], [230, 330, 50], [520, 170, 80], [560, 300, 60], [700, 210, 90], [860, 340, 55], [420, 260, 30], [960, 150, 40]]) land(x, y, s, r() > 0.5 ? "#5fae4a" : "#78b858");
    g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, W, 38); g.fillRect(0, H - 38, W, 38);
    g.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(r() * W, 60 + r() * (H - 120), 50 + r() * 40, 10, 0, 0, 7); g.fill(); }
  }, { repeat: false });
  const earth = sph(1.55, toon("earthJ", { map: earthT }), scene, 40); earth.position.set(SX, 0, 0);
  const cityM = new THREE.MeshBasicMaterial({ color: "#ffd870", fog: false }), cities = [];
  for (const [x, y, s] of [[180, 200, 70], [230, 330, 50], [520, 170, 80], [560, 300, 60], [700, 210, 90], [860, 340, 55], [960, 150, 40]]) for (let i = 0; i < 14; i++) {
    const a = i * 2.4, rr = s * 0.75 * Math.sqrt((i + 0.5) / 14), u = (x + Math.cos(a) * rr * 1.2) / 1024, v = (y + Math.sin(a) * rr) / 512, ph = u * Math.PI * 2, th = v * Math.PI;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.014 + (i % 3) * 0.006, 6, 5), cityM); m.userData.kind = "soft"; m.position.set(-1.56 * Math.cos(ph) * Math.sin(th), 1.56 * Math.cos(th), 1.56 * Math.sin(ph) * Math.sin(th)); earth.add(m); cities.push(m); }

  // ================= LAB =================
  const lab = grp(LX);
  { const wall = toon("labW", { map: P.ctex("labwall", 128, 128, (g) => { g.fillStyle = "#e8c88a"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#dfba78"; g.fillRect(0, 0, 60, 128); }) });
    const fl = tbox(9, 0.2, 9, toon("labF", { map: P.parquet() }), [3, 3], lab); fl.position.set(0, -0.1, 0); tbox(9, 4, 0.2, wall, [1, 1], lab).position.set(0, 2, -2.6); for (const s of [-1, 1]) tbox(0.2, 4, 9, wall, [1, 1], lab).position.set(s * 3.6, 2, 0);
    const bt = P.ctex("board", 1000, 720, (g, r, W, H) => { g.fillStyle = "#1f5a48"; g.fillRect(0, 0, W, H); g.fillStyle = "rgba(255,255,255,0.05)"; for (let i = 0; i < 12; i++) g.fillRect(r() * W, r() * H, 220, 26);
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f6fbf4"; g.font = `92px ${FONT}`; g.fillText("SANTA'S NIGHT", W / 2, 84); g.strokeStyle = "#f6fbf4"; g.lineWidth = 7; g.beginPath(); g.moveTo(170, 142); g.lineTo(830, 146); g.stroke();
      g.fillStyle = "#ffe68a"; g.font = `98px ${FONT}`; g.fillText("160,000,000 KM", W / 2, 240); g.fillStyle = "#a8e4ff"; g.fillText("÷ 34 HOURS", W / 2, 362); }, { repeat: false });
    const bd = plane(2.5, 1.8, unlit("boardJ", { map: bt }), lab); bd.position.set(0, 2.2, -2.44); const fr = toon("labFr", { color: "#8a5a34" });
    for (const [w, h, x, y] of [[2.7, 0.1, 0, 0.95], [2.7, 0.14, 0, -0.95], [0.1, 1.9, -1.3, 0], [0.1, 1.9, 1.3, 0]]) tbox(w, h, 0.12, fr, [1, 1], lab).position.set(x, 2.2 + y, -2.42); }

  // ================= LIVING ROOM =================
  const room = grp(RX), lights = [];
  { const wallpaper = P.ctex("jwall", 256, 256, (g, r, W, H) => { g.fillStyle = "#3d5a8a"; g.fillRect(0, 0, W, H); g.fillStyle = "#456496"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H); g.fillStyle = "rgba(255,236,180,0.5)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(r() * W, r() * H, 4, 0, 7); g.fill(); } });
    const wm = toon("jwallM", { map: wallpaper }), flr = tbox(8, 0.2, 8, toon("jfl", { map: P.parquet() }), [3, 3], room); flr.position.set(0, -0.1, -0.5);
    tbox(8, 3.6, 0.2, wm, [2, 2], room).position.set(0, 1.8, -3.4); for (const s of [-1, 1]) tbox(0.2, 3.6, 8, wm, [2, 2], room).position.set(s * 3.4, 1.8, -0.5);
    const nw = P.ctex("jnight", 256, 256, (g, r, W, H) => { g.fillStyle = "#1c2a5a"; g.fillRect(0, 0, W, H); g.fillStyle = "#fff"; for (let i = 0; i < 50; i++) { g.beginPath(); g.arc(r() * W, r() * H, 2 + r() * 2, 0, 7); g.fill(); } g.fillStyle = "#e8eefc"; g.fillRect(0, H - 46, W, 46); g.fillStyle = "#c8664a"; g.fillRect(150, H - 100, 60, 60); g.fillStyle = "#f2f6ff"; g.beginPath(); g.moveTo(140, H - 100); g.lineTo(180, H - 136); g.lineTo(220, H - 100); g.fill(); g.fillStyle = "#ffd77a"; g.fillRect(170, H - 84, 18, 18); }, { repeat: false });
    plane(1.5, 1.4, unlit("jnightM", { map: nw }), room).position.set(-0.75, 1.95, -3.29); const fr = toon("jwinF", { color: "#f4f1ea" });
    for (const [w, h, x, y] of [[1.7, 0.1, 0, 0.74], [1.7, 0.14, 0, -0.74], [0.1, 1.5, -0.8, 0], [0.1, 1.5, 0.8, 0], [0.06, 1.4, 0, 0], [1.5, 0.05, 0, 0.1]]) tbox(w, h, 0.08, fr, [1, 1], room).position.set(-0.75 + x, 1.95 + y, -3.26);
    const tg = new THREE.Group(); tg.position.set(0.95, 0, -2.2); room.add(tg); tbox(0.5, 0.35, 0.5, toon("jpot", { color: "#c8343a" }), [1, 1], tg).position.y = 0.17;
    for (let i = 0; i < 4; i++) { const c = cyl(0.05, 0.85 - i * 0.18, 0.75, toon("jxt" + (i % 2), { color: i % 2 ? "#3a8a54" : "#2f7a4a" }), 14, tg); c.position.y = 0.65 + i * 0.5; }
    const st = sph(0.12, unlit("jstar", { color: "#ffe066" }), tg, 8); st.position.y = 2.55; const bc = ["#ff5a5a", "#ffd84a", "#5ad0ff", "#ff8ab8", "#f4f1ea"];
    for (let i = 0; i < 24; i++) { const lv = i % 4, a = i * 2.4, r = 0.78 - lv * 0.17, b = sph(0.055, unlit("jb" + (i % 5), { color: bc[i % 5] }), tg, 8); b.position.set(Math.cos(a) * r * 0.92, 0.45 + lv * 0.5, Math.sin(a) * r * 0.92); lights.push(b); }
    const rug = tbox(2.6, 0.02, 1.8, toon("jrug", { map: P.carpet() }), [1, 1], room); rug.position.set(0, 0.01, -0.6); }
  const gift = new THREE.Group(); room.add(gift); { const b = tbox(0.8, 0.7, 0.8, toon("jg", { color: "#2fb59a" }), [1, 1], gift); b.position.y = 0.35; const gm = toon("jgr", { color: "#ffd84a" }); tbox(0.16, 0.72, 0.82, gm, [1, 1], gift).position.y = 0.35; tbox(0.82, 0.72, 0.16, gm, [1, 1], gift).position.y = 0.35; tbox(0.88, 0.14, 0.88, toon("jg2", { color: "#36c8ab" }), [1, 1], gift).position.y = 0.72; for (const s of [-1, 1]) { const l = add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 16), gm), gift); l.position.set(s * 0.15, 0.92, 0); l.rotation.z = s * 0.4; l.scale.y = 0.7; } }

  const C1 = new THREE.Color(), hot = new THREE.Color("#ff7a2a"), char = new THREE.Color("#3a3236");
  return { update(st, f, shot) {
    const T = shot.set === "town";
    town.visible = tStars.visible = T; sStars.visible = earth.visible = shot.set === "space"; lab.visible = shot.set === "lab"; room.visible = shot.set === "room";
    tile.position.z = -((st.scroll ?? 0) % PERIOD); hero.visible = !!st.hero;
    sack.visible = !!st.sack; if (st.sack) { sack.position.set(...st.sack.p); const q = st.sack.sq ?? 0; sack.scale.set(0.78 + q * 0.4, 0.78 * (1 - q), 0.78 + q * 0.4); }
    sl.visible = !!st.sl; if (st.sl) { const s = st.sl; sl.position.set(...s.p); sl.rotation.set(...(s.r || [0, 0, 0])); sl.scale.setScalar(s.s ?? 1);
      bodyM.color.set("#1f8a6a"); goldM.color.set("#f2c14e"); if (s.char) { bodyM.color.lerp(char, s.char); goldM.color.lerp(C1.set("#5a4a3a"), s.char); } if (s.hot) { bodyM.color.lerp(hot, s.hot); goldM.color.lerp(C1.set("#ffd060"), s.hot); }
      bub.visible = (s.bub ?? 0) > 0.01; bub.scale.setScalar(Math.max(0.01, s.bub ?? 0) * (1 + 0.02 * Math.sin(f * 0.3)));
      hots.forEach((h, i) => { const o = (s.hot ?? 0) * [0.16, 0.2, 0.2][i] * (0.85 + 0.15 * Math.sin(f * 1.3 + i * 2)); h.visible = o > 0.01; h.material.opacity = o; }); slSack.visible = !s.noSack; }
    pl.visible = !!st.plane; if (st.plane) { pl.position.set(...st.plane.p); pl.rotation.set(0, st.plane.ry ?? 0, st.plane.rz ?? 0); }
    const sp = st.streak ?? 0; stM.opacity = 0.75 * Math.min(1, sp);
    for (const m of streaks) { const u = m.userData; m.visible = sp > 0.02; if (!m.visible) continue; const c = st.sl.p, k = (u.o + f * 0.085 * u.v) % 1; m.position.set(c[0] + u.x, c[1] + 0.8 + u.y, c[2] + 8 - k * 60); m.scale.z = u.l * sp; }
    if (earth.visible) { earth.rotation.y = st.er ?? 0; earth.updateMatrixWorld(); const sd = [-Math.sin(1.7104) * 0.978, 0.208, Math.cos(1.7104) * 0.978], v = new THREE.Vector3(); for (const c of cities) { c.getWorldPosition(v); v.x -= SX; c.visible = v.x * sd[0] + v.y * sd[1] + v.z * sd[2] < -0.05; } }
    lights.forEach((l, i) => { l.visible = ((Math.floor(f / 9) + i * 3) % 5) !== 0; });
    gift.visible = !!st.gift; if (st.gift) { gift.position.set(...st.gift.p); gift.scale.setScalar(st.gift.s); gift.rotation.y = 0.35; }
  } };
}
