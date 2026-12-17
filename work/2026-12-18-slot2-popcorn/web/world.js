// Popcorn world. Sets (far apart, one visible at a time):
//  cin (0) cinema hall today · pal (1000) 1920s picture-palace lobby · coat (2000) coat check · str (3000) 1930s street + popcorn cart ·
//  map (4000) toy country with exactly 80 little cinemas + 5 gold palaces. Generic buildings, no real cinema names or logos.
export const PX = 1000, CX = 2000, SX = 3000, MX = 4000;
/** 80 toy cinemas: 5 columns x 16 rows */
export const TOYS = Array.from({ length: 80 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return [(c - 2) * 0.62, -r * 0.72]; });
export const GZ = 16; // gold palaces stand in front (z = GZ), far from the 80
export const GOLD = [[0, 0.3], [-0.95, -0.55], [0.95, -0.55], [-0.62, -1.7], [0.62, -1.7]];
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph, at, hills } = api;
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const grp = (x, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g); return g; };
  const bx = (g, w, h, d, m, x, y, z, tile = [1, 1]) => { const b = tbox(w, h, d, m, tile, g); b.position.set(x, y, z); return b; };
  const cy = (g, r0, r1, h, m, x, y, z, seg = 16) => { const c = cyl(r0, r1, h, m, seg, g); c.position.set(x, y, z); return c; };
  const sp = (g, r, m, x, y, z, seg = 12) => { const c = sph(r, m, g, seg); c.position.set(x, y, z); return c; };
  const tor = (g, r, t, m, x, y, z) => { const c = add(new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 28), m), g); c.position.set(x, y, z); return c; };
  const merge = (list) => { const p = [], n = []; for (const [geo, x, y, z] of list) { const g = geo.index ? geo.toNonIndexed() : geo, a = g.attributes.position, b = g.attributes.normal; for (let i = 0; i < a.count; i++) { p.push(a.getX(i) + x, a.getY(i) + y, a.getZ(i) + z); n.push(b.getX(i), b.getY(i), b.getZ(i)); } } const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); o.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2)); return o; };
  const gold = toon("gold", { color: "#e8b440" }), goldD = toon("goldD", { color: "#b8842c" }), cream = toon("cream", { color: "#f6e8cc" }), bulb = unlit("bulb", { color: "#fff2b8" });

  // ================= CINEMA HALL TODAY =================
  const cin = grp(0);
  { const red = toon("seatR", { color: "#2f8fa8" }), redD = toon("seatD", { color: "#226a82" }), arm = toon("seatA", { color: "#2c2438" }), step = toon("stepC", { map: P.ctex("stepC", 128, 128, (g, r) => { g.fillStyle = "#4a3a72"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#57458a"; for (let i = 0; i < 14; i++) g.fillRect(r() * 128, r() * 128, 10, 10); }) });
    const wall = toon("cinWall", { map: P.ctex("cinWall", 256, 256, (g) => { g.fillStyle = "#5a3f94"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#6a4ca8"; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 34, 256); g.fillStyle = "#40296e"; g.fillRect(0, 0, 256, 8); }) });
    for (let r = 0; r < 5; r++) { const z = -r * 1.45, y = r * 0.5; bx(cin, 14, 0.5, 1.5, step, 0, y - 0.25, z - 0.05); if (r) bx(cin, 14, y, 0.1, step, 0, y / 2, z + 0.68);
      for (let i = -4; i <= 4; i++) { const x = i * 1.12; bx(cin, 0.98, 0.2, 0.75, red, x, y + 0.42, z - 0.05); bx(cin, 0.98, 0.42, 0.5, redD, x, y + 0.2, z - 0.1); const b = bx(cin, 0.98, 1.15, 0.2, red, x, y + 0.98, z - 0.46); b.rotation.x = -0.1; bx(cin, 0.1, 0.12, 0.75, arm, x + 0.56, y + 0.68, z - 0.05); bx(cin, 0.08, 0.6, 0.5, arm, x + 0.56, y + 0.35, z - 0.1); } }
    bx(cin, 14, 7, 0.3, wall, 0, 3.5, -7.4, [3, 3]); for (const s of [-1, 1]) bx(cin, 0.3, 7, 14, wall, s * 5.4, 3.5, -2, [3, 3]);
    bx(cin, 1.3, 0.75, 0.1, gold, 0, 5.35, -7.2); bx(cin, 1.1, 0.55, 0.12, bulb, 0, 5.35, -7.17);
    for (const x of [-3.2, 3.2]) { bx(cin, 0.5, 0.9, 0.2, goldD, x, 4.2, -7.15); sp(cin, 0.2, bulb, x, 4.75, -7.05); }
  }

  // ================= PICTURE PALACE LOBBY =================
  const pal = grp(PX); let chand;
  const palWall = toon("palW", { map: P.panel("pal", "#f3dfb8", "#d4a23a") }), carpetM = toon("palC", { map: P.carpet() });
  { const marble = toon("palF", { map: P.ctex("marb", 256, 256, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#f7edd8" : "#d9b98c"; g.fillRect(i * 128, j * 128, 128, 128); } g.strokeStyle = "#a88a60"; g.lineWidth = 3; g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 128, 128, 128); }) });
    bx(pal, 12, 0.3, 24, marble, 0, -0.15, -3, [2, 2]); bx(pal, 3.0, 0.04, 17, carpetM, 0, 0.02, 1.2, [1.5, 1.5]);
    bx(pal, 12, 9, 0.3, palWall, 0, 4.5, -11.5, [3, 3]); for (const s of [-1, 1]) bx(pal, 0.3, 9, 24, palWall, s * 4.6, 4.5, -3, [3, 3]);
    bx(pal, 12, 0.3, 24, toon("palCeil", { color: "#f0d9a8" }), 0, 8.2, -3); for (let k = 0; k < 6; k++) bx(pal, 12, 0.25, 0.4, gold, 0, 7.95, -10 + k * 3.2);
    for (let i = 0; i < 9; i++) { bx(pal, 4.2, 0.22 * (i + 1), 0.45, cream, 0, 0.11 * (i + 1), -6.2 - i * 0.42); bx(pal, 2.4, 0.03, 0.47, carpetM, 0, 0.22 * (i + 1) + 0.015, -6.19 - i * 0.42); bx(pal, 2.4, 0.2, 0.03, carpetM, 0, 0.22 * (i + 1) - 0.1, -5.965 - i * 0.42); }
    for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) cy(pal, 0.05, 0.07, 0.8, gold, s * 2.1, 0.22 * (i + 1) + 0.4, -6.2 - i * 0.42, 8); const rail = bx(pal, 0.14, 0.12, 4.4, gold, s * 2.1, 2.0, -7.85); rail.rotation.x = Math.atan2(1.98, 3.6); cy(pal, 0.14, 0.18, 1.2, gold, s * 2.1, 0.6, -5.7, 12); sp(pal, 0.2, gold, s * 2.1, 1.35, -5.7); }
    for (const s of [-1, 1]) for (const z of [0.2, -4.4, -9.0]) { cy(pal, 0.34, 0.38, 6.4, gold, s * 3.2, 3.6, z, 18); cy(pal, 0.55, 0.36, 0.6, cream, s * 3.2, 7.1, z, 18); bx(pal, 1.1, 0.5, 1.1, cream, s * 3.2, 0.25, z); bx(pal, 1.2, 0.4, 1.2, gold, s * 3.2, 7.6, z); for (const y of [1.0, 6.2]) tor(pal, 0.4, 0.06, goldD, s * 3.2, y, z).rotation.x = Math.PI / 2; }
    // curtain arch on the landing
    const curt = toon("palCu", { map: P.ctex("palCu", 128, 64, (g) => { g.fillStyle = "#b8283a"; g.fillRect(0, 0, 128, 64); g.fillStyle = "#8e1c2c"; for (let i = 0; i < 4; i++) g.fillRect(i * 32, 0, 12, 64); }) });
    bx(pal, 3.4, 4.2, 0.1, curt, 0, 4.0, -11.2, [1, 1]); for (const s of [-1, 1]) bx(pal, 0.35, 4.6, 0.4, gold, s * 1.85, 4.2, -11.1); bx(pal, 4.4, 0.5, 0.5, gold, 0, 6.5, -11.1); sp(pal, 0.4, gold, 0, 6.95, -11.1);
    for (const s of [-1, 1]) for (const z of [-2, -6.7]) { bx(pal, 0.15, 0.6, 0.3, goldD, s * 4.4, 3.0, z); sp(pal, 0.22, bulb, s * 4.25, 3.5, z); }
    chand = grp(0, pal); chand.position.set(0, 8, -2.6); cy(chand, 0.04, 0.04, 2.2, goldD, 0, -1.1, 0, 6);
    for (const [r, y, n] of [[1.25, -2.5, 14], [0.85, -2.05, 10], [0.45, -1.65, 6]]) { const t = tor(chand, r, 0.07, gold, 0, y, 0); t.rotation.x = Math.PI / 2; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; sp(chand, 0.1, bulb, Math.cos(a) * r, y + 0.16, Math.sin(a) * r, 8); cy(chand, 0.06, 0.005, 0.3, unlit("crys", { color: "#d8f0ff" }), Math.cos(a) * r, y - 0.22, Math.sin(a) * r, 6); } }
    sp(chand, 0.26, gold, 0, -2.75, 0);
  }

  // ================= COAT CHECK =================
  const coat = grp(CX), sign = grp(0, coat);
  { bx(coat, 10, 0.2, 10, carpetM, 0, -0.1, 0, [2, 2]); bx(coat, 10, 6, 0.2, toon("coW", { map: P.ctex("coW", 256, 256, (g) => { g.fillStyle = "#2f6a5c"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#37796a"; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 30, 256); }) }), 0, 3, -3, [2, 2]);
    const wd = toon("coWd", { map: P.wood("coWd", "#8a5430") }); bx(coat, 6, 1.0, 0.6, wd, 0, 0.5, -0.9); bx(coat, 6.2, 0.1, 0.8, gold, 0, 1.04, -0.9); for (const s of [-1, 1]) bx(coat, 0.35, 4.6, 0.5, wd, s * 2.15, 2.3, -0.95); bx(coat, 5, 0.6, 0.6, wd, 0, 4.35, -0.95); bx(coat, 5.1, 0.1, 0.7, gold, 0, 4.05, -0.95);
    const rl = cy(coat, 0.04, 0.04, 5, gold, 0, 3.02, -1.9, 10); rl.rotation.z = Math.PI / 2;
    const bell = sp(coat, 0.13, gold, 0.95, 1.12, -0.75); bell.scale.y = 0.75; bx(coat, 0.32, 0.04, 0.32, toon("bellb", { color: "#2c2438" }), 0.95, 1.1, -0.75);
    sign.position.set(0, 4.05, -0.6); const tx = P.ctex("chk", 1024, 640, (g, r, W, H) => { g.fillStyle = "#fff4d8"; g.fillRect(0, 0, W, H); g.strokeStyle = "#b8283a"; g.lineWidth = 22; g.strokeRect(28, 28, W - 56, H - 56); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#241726"; g.font = `118px ${FONT}`; g.fillText("CHECK YOUR", W / 2, 152); g.fillStyle = "#d8283a"; g.font = `176px ${FONT}`; g.fillText("POPCORN", W / 2, 326); g.fillStyle = "#241726"; g.font = `100px ${FONT}`; g.fillText("WITH YOUR COAT", W / 2, 494); }, { repeat: false });
    bx(sign, 2.16, 1.4, 0.08, gold, 0, -1.02, 0); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 1.26), unlit("chkM", { map: tx })); add(f, sign); f.position.set(0, -1.02, 0.05); f.castShadow = false; for (const s of [-1, 1]) cy(sign, 0.02, 0.02, 0.34, goldD, s * 0.8, -0.17, 0, 6);
  }

  // ================= 1930s STREET =================
  const str = grp(SX), cart = grp(0, str); let wheels = [];
  { const brick = (k, col, lit) => toon("brk" + k, { map: P.ctex("brk" + k, 256, 256, (g, r, W, H) => { g.fillStyle = col; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < W; x += 32) { g.fillStyle = P.jit(r, col, 0.07); g.fillRect(x + 1, y + 1, 30, 14); } g.fillStyle = "#d8ccb4"; g.fillRect(70, 52, 116, 150); g.fillStyle = "#33405a"; g.fillRect(80, 62, 96, 126); g.fillStyle = "#4a5a7a"; g.fillRect(86, 68, 40, 50); g.fillStyle = "#d8ccb4"; g.fillRect(124, 62, 8, 126); g.fillRect(80, 120, 96, 8); if (lit) { g.fillStyle = "#a8845a"; g.save(); g.translate(128, 125); g.rotate(0.35); g.fillRect(-62, -9, 124, 18); g.rotate(-0.7); g.fillRect(-62, -9, 124, 18); g.restore(); } }) });
    const B = [brick(0, "#a8604a"), brick(1, "#8a6a5a", true), brick(2, "#b07a52"), brick(3, "#7a5a58", true)], cor = toon("corS", { color: "#d0c0a4" });
    bx(str, 60, 0.2, 80, toon("rdS", { map: P.cobble() }), 0, -0.12, -20, [3, 3]); for (const s of [-1, 1]) { bx(str, 3.4, 0.2, 70, toon("pvS", { color: "#b8b0a4" }), s * 4.6, 0.0, -22); for (let i = 0; i < 7; i++) { const h = 7 + ((i * 5 + (s > 0 ? 3 : 0)) % 4) * 2.2, z = 2 - i * 7.4; bx(str, 6, h, 7.2, B[(i + (s > 0 ? 1 : 0)) % 4], s * 8.6, h / 2, z, [2.6, 2.6]); bx(str, 6.4, 0.5, 7.4, cor, s * 8.6, h, z); bx(str, 0.1, 2.4, 4.4, toon("shp" + (i % 2), { color: i % 2 ? "#5a4a44" : "#4a5a5c" }), s * 5.58, 1.2, z); } for (let i = 0; i < 3; i++) { cy(str, 0.07, 0.1, 4, toon("lmpS", { color: "#33343c" }), s * 3.3, 2, -4 - i * 10, 8); sp(str, 0.3, toon("lmpG", { color: "#e8e0c8" }), s * 3.3, 4.2, -4 - i * 10); } }
    bx(str, 14, 13, 5, B[2], 0, 6.5, -50, [2.6, 2.6]); bx(str, 14.4, 0.6, 5.4, cor, 0, 13, -50);
    // popcorn cart
    const rd = toon("ctR", { color: "#d8303a" }), wh = toon("ctW", { color: "#fff6e4" }); cart.position.set(0.55, 0, -1.2); cart.scale.setScalar(0.84);
    bx(cart, 1.7, 0.75, 0.9, rd, 0, 0.95, 0); bx(cart, 1.8, 0.08, 1.0, gold, 0, 1.36, 0); bx(cart, 1.74, 0.08, 0.94, gold, 0, 0.58, 0);
    const pt = P.ctex("popT", 128, 128, (g, r) => { g.fillStyle = "#ffd75a"; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 70; i++) { const x = r() * 128, y = r() * 128; g.fillStyle = "#e0a030"; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(x - 1, y - 2, 8, 0, 7); g.fill(); } });
    bx(cart, 1.34, 0.45, 0.6, unlit("popU", { map: pt }), 0, 1.62, 0, [0.7, 0.7]); for (const x of [-0.72, 0.72]) for (const z of [-0.36, 0.36]) bx(cart, 0.07, 1.0, 0.07, gold, x, 1.88, z);
    for (let i = 0; i < 8; i++) { const a = bx(cart, 0.25, 0.1, 1.3, i % 2 ? wh : rd, -0.875 + i * 0.25, 2.46, 0); a.rotation.x = 0.0; bx(cart, 0.25, 0.22, 0.06, i % 2 ? wh : rd, -0.875 + i * 0.25, 2.34, 0.64); }
    for (let i = 0; i < 9; i++) sp(cart, 0.055, bulb, -0.9 + i * 0.225, 2.2, 0.66, 8);
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.52), unlit("prc", { map: P.ctex("prc", 640, 256, (g, r, W, H) => { g.fillStyle = "#fff4d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#d8283a"; g.font = `96px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("POPCORN", W / 2, 76); g.fillStyle = "#241726"; g.font = `118px ${FONT}`; g.fillText("5¢ A BAG", W / 2, 186); }, { repeat: false }) })); add(pr, cart); pr.castShadow = false; pr.position.set(0, 0.96, 0.46);
    for (const s of [-1, 1]) { const w = grp(0, cart); w.position.set(s * 0.55, 0.42, 0.52); tor(w, 0.38, 0.05, gold, 0, 0, 0); for (let i = 0; i < 4; i++) { const b = bx(w, 0.74, 0.035, 0.03, gold, 0, 0, 0); b.rotation.z = (i * Math.PI) / 4; } wheels.push(w); }
  }

  const cineT = P.ctex("cineT", 512, 110, (g, r, W, H) => { g.fillStyle = "#fff6cc"; g.fillRect(0, 0, W, H); g.fillStyle = "#c8202e"; g.font = `96px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("CINEMA", W / 2, H / 2 + 7); }, { repeat: false });
  // ================= TOY COUNTRY =================
  const map = grp(MX), machines = [], golds = [];
  { const gt = P.ctex("toyG", 512, 512, (g, r, W, H) => { g.fillStyle = "#8cc25a"; g.fillRect(0, 0, W, H); g.fillStyle = "#7db44e"; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64); });
    const fl = bx(map, 900, 0.2, 900, toon("toyG", { map: gt }), 0, -0.1, -20, [5, 5]); fl.castShadow = false;
    const rdm = toon("toyR", { color: "#e8d8b0" }); for (let r = 0; r < 16; r++) bx(map, 3.6, 0.03, 0.22, rdm, 0, 0.01, -r * 0.72 + 0.36); for (const x of [-1.72, 1.72]) bx(map, 0.24, 0.03, 12, rdm, x, 0.01, -5.4);
    const cols = ["#e8785a", "#5aa8d8", "#f0c04a", "#b48ae0", "#6ac8a0"], bd = cols.map(() => []), mq = [], dk = [], rf = [];
    TOYS.forEach(([x, z], i) => { const k = (i * 7 + Math.floor(i / 5) * 3) % 5; bd[k].push([new THREE.BoxGeometry(0.42, 0.34, 0.36), x, 0.17, z], [new THREE.BoxGeometry(0.2, 0.12, 0.36), x, 0.4, z]); mq.push([new THREE.BoxGeometry(0.46, 0.085, 0.14), x, 0.21, z + 0.22]); dk.push([new THREE.BoxGeometry(0.18, 0.15, 0.02), x, 0.078, z + 0.185]); });
    bd.forEach((l, k) => { const m = new THREE.Mesh(merge(l), toon("toyB" + k, { color: cols[k] })); add(m, map); }); add(new THREE.Mesh(merge(mq), unlit("toyM", { color: "#fff6cc" })), map); add(new THREE.Mesh(merge(dk), toon("toyD", { color: "#3a2c3c" })), map);
    const mB = merge([[new THREE.BoxGeometry(0.2, 0.1, 0.18), 0, 0.05, 0], [new THREE.BoxGeometry(0.23, 0.05, 0.2), 0, 0.275, 0]]), mT = merge([[new THREE.BoxGeometry(0.17, 0.15, 0.15), 0, 0.175, 0]]), mr = toon("mcR", { color: "#e2262e" }), my = unlit("mcY", { color: "#ffdf6a" });
    TOYS.forEach(([x, z]) => { const g = grp(x, map); g.position.set(x, 0.46, z); add(new THREE.Mesh(mB, mr), g); add(new THREE.Mesh(mT, my), g); machines.push(g); });
    const pls = [], uvs = []; TOYS.forEach(([x, z]) => pls.push([new THREE.PlaneGeometry(0.45, 0.085), x, 0.21, z + 0.2935])); const pg = merge(pls); { const u = pls[0][0].toNonIndexed().attributes.uv; for (let k = 0; k < 80; k++) uvs.push(...u.array); pg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); } const pm = new THREE.Mesh(pg, unlit("toyL", { map: cineT })); add(pm, map); pm.castShadow = false;
    // five gold palaces on a red carpet
    bx(map, 3.6, 0.05, 4.2, carpetM, 0, 0.03, GZ - 0.8, [0.9, 0.9]);
    GOLD.forEach(([x, z], i) => { const g = grp(x, map), m = new THREE.MeshToonMaterial({ gradientMap: gold.gradientMap, color: "#f2bc3e" }), c = new THREE.MeshToonMaterial({ gradientMap: gold.gradientMap, color: "#fff2d4" }); m.userData = { base: "#f2bc3e" }; c.userData = { base: "#fff2d4" }; g.position.z = GZ + z;
      bx(g, 0.78, 0.1, 0.66, c, 0, 0.05, 0); bx(g, 0.64, 0.5, 0.5, m, 0, 0.35, -0.04); for (let k = 0; k < 4; k++) cy(g, 0.04, 0.045, 0.46, c, -0.27 + k * 0.18, 0.33, 0.25, 10); bx(g, 0.76, 0.1, 0.62, c, 0, 0.62, 0); bx(g, 0.5, 0.16, 0.4, m, 0, 0.75, -0.04); bx(g, 0.54, 0.05, 0.44, c, 0, 0.84, -0.04); bx(g, 0.3, 0.14, 0.26, m, 0, 0.93, -0.04); bx(g, 0.34, 0.04, 0.3, c, 0, 1.01, -0.04); bx(g, 0.6, 0.15, 0.1, toon("toyMq", { color: "#b8283a" }), 0, 0.5, 0.32); const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.12), unlit("toyL", { map: cineT })); add(lb, g); lb.castShadow = false; lb.position.set(0, 0.5, 0.375); bx(g, 0.16, 0.24, 0.03, toon("toyD", { color: "#3a2c3c" }), 0, 0.24, 0.215); golds.push({ g, m, c }); });
    const hg = [toon("hg0", { color: "#6fae4a" }), toon("hg1", { color: "#7fbc56" })]; for (let i = 0; i < 22; i++) { const h = sp(map, 1, hg[i % 2], -44 + i * 4.2, -0.6, -20 - (i % 3) * 2, 20); h.scale.set(5, 2.6 + (i % 4) * 0.7, 3.2); h.castShadow = false; }
  }
  // pooled 3D popcorn kernels
  const kg = merge([[0, 0.02, 0, 0.5], [0.4, 0.12, 0.1, 0.4], [-0.36, 0.1, 0.14, 0.42], [0.05, 0.42, -0.05, 0.42], [0.06, -0.12, 0.36, 0.34]].map(([x, y, z, r]) => [new THREE.SphereGeometry(r, 9, 7), x, y, z])), km = toon("kern", { color: "#fff4d2", emissive: "#5a5140" }), pool = [];
  for (let i = 0; i < 170; i++) { const m = new THREE.Mesh(kg, km); add(m, scene); m.receiveShadow = false; m.visible = false; pool.push(m); }
  const A = new THREE.Color(), dull = new THREE.Color("#8a8478");
  return { update(st, f, shot) {
    cin.visible = shot.set === "cin"; pal.visible = shot.set === "pal"; coat.visible = shot.set === "coat"; str.visible = shot.set === "str"; map.visible = shot.set === "map";
    chand.rotation.y = f * 0.006; chand.rotation.z = 0.012 * Math.sin(f * 0.05);
    sign.rotation.x = st.sign ?? 0; cart.visible = st.cart !== false; cart.position.x = 0.4 + (st.cartX ?? 0); wheels.forEach((w) => (w.rotation.z = -(st.cartX ?? 0) / 0.38));
    machines.forEach((m, i) => { const s = st.mach ? st.mach(i) : 1; m.visible = s > 0.01; m.scale.setScalar(Math.max(0.01, s)); m.position.y = 0.46 + (st.bounce ? 0.05 * Math.abs(Math.sin(f * 0.5 + i * 1.3)) * st.bounce : 0); });
    golds.forEach(({ g, m, c }, i) => { const k = st.sag ? st.sag(i) : 0; g.scale.set(1 + 0.12 * k, 1 - 0.34 * k, 1 + 0.06 * k); g.rotation.z = k * [0.1, 0.16, -0.16, 0.12, -0.12][i]; for (const q of [m, c]) q.color.copy(A.set(q.userData.base).lerp(dull, 0.75 * k)); });
    const ks = st.k ?? []; pool.forEach((m, i) => { const q = ks[i]; m.visible = !!q; if (q) { m.position.set(q[0], q[1], q[2]); m.scale.setScalar(q[3]); m.rotation.set(q[4] ?? 0, (q[4] ?? 0) * 1.3 + i, (q[4] ?? 0) * 0.7); } });
  } };
}
