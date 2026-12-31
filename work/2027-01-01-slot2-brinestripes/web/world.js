// "He Sprayed Salt on a Road With No Snow" world. Sets:
//  road (origin): a divided mountain highway running along -z through a pine valley with snowy peaks. HIS carriageway centre x = HXL
//    (brine stripes), HER carriageway x = RXL, a concrete median barrier at x = 0, guardrails, sodium lamps on the median.
//    Depot (salt dome, shed, her parked plow) beside her carriageway. Movables: the yellow brine tanker with a rear spray bar,
//    his orange plow, her blue plow, two cars. Snow: a layer on each lane (his only ahead of his plow), a peeling sheet at his blade,
//    a windrow on his shoulder, packed tracks on hers.
//  kitchen (x = KX): counter, baking tray, cake.
//  cut (x = CX): cutaway diorama of both roads (asphalt / dried salt / snow vs asphalt / ice / packed snow).
export const HXL = -2.6, RXL = 2.6, KX = 3000, CX = 5000, Z0 = 140, ZEND = -2200;
export const BAR = 9.2; // spray bar behind the tanker front (truck-local z)
export const NOZ = [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;

export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, R } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (mat, parent, s, p, r) => { const m = add(new THREE.Mesh(BOX, mat), parent); m.scale.set(...s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const V = (a) => new THREE.Vector3(...a);
  const merge = (list) => { const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return out; };
  const M4 = (c, s, rx = 0, ry = 0) => new THREE.Matrix4().compose(V(c), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), V(s));
  const CONE = new THREE.ConeGeometry(1, 1, 9);
  const meshOf = (list, mat, parent = scene) => add(new THREE.Mesh(merge(list), mat), parent);

  // ---------- painters ----------
  const asph = P.ctex("asphB", 256, 256, (g, r, W, H) => { g.fillStyle = "#7a7c84"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? "#868890" : "#6c6e76"; g.fillRect(r() * W, r() * H, 2, 2); } });
  const snowT = P.ctex("snowB", 256, 256, (g, r, W, H) => { g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, W, H); for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "#e4ecfa" : "#ffffff"; g.fillRect(r() * W, r() * H, 3, 3); } });
  const packT = P.ctex("packB", 256, 256, (g, r, W, H) => { g.fillStyle = "#dfe6f0"; g.fillRect(0, 0, W, H);
    for (const x of [40, 88, 168, 216]) { g.fillStyle = "#8a9cb8"; g.fillRect(x - 14, 0, 28, H); g.fillStyle = "#f4faff"; g.fillRect(x - 4, 0, 5, H); for (let y = 0; y < H; y += 12) { g.fillStyle = "#a0aec4"; g.fillRect(x - 13, y, 26, 3); } } });
  const grassT = P.ctex("grassW", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8b47a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1600; i++) { g.fillStyle = r() < 0.5 ? "#a8a46a" : "#ccc48a"; g.fillRect(r() * W, r() * H, 2, 6); } });
  const shingle = P.ctex("domeSh", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8783a"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 ? 0 : 16; x < W; x += 32) { g.fillStyle = P.jit(r, "#b8783a", 0.12); g.fillRect(x + 1, y + 1, 30, 14); } g.fillStyle = "#7a4a22"; for (let y = 0; y < H; y += 16) g.fillRect(0, y, W, 2); });
  const shedT = P.ctex("shedW", 256, 256, (g, r, W, H) => { g.fillStyle = "#c83a2a"; g.fillRect(0, 0, W, H); g.fillStyle = "#a02a20"; for (let x = 0; x < W; x += 16) g.fillRect(x, 0, 3, H); });
  const doorT = P.ctex("rollDoor", 256, 256, (g, r, W, H) => { g.fillStyle = "#e4e8ee"; g.fillRect(0, 0, W, H); g.fillStyle = "#a8b0bc"; for (let y = 0; y < H; y += 14) g.fillRect(0, y, W, 3); });
  const tileT = P.ctex("kTile", 256, 256, (g, r, W, H) => { g.fillStyle = "#f4f0e4"; g.fillRect(0, 0, W, H); g.fillStyle = "#8ac0c8"; for (let i = 0; i < W; i += 32) { g.fillRect(i, 0, 3, H); g.fillRect(0, i, W, 3); } });
  const rulerT = P.ctex("ruler", 64, 512, (g, r, W, H) => { g.fillStyle = "#ffd21a"; g.fillRect(0, 0, W, H); g.fillStyle = "#14141c";
    for (let i = 0; i <= 40; i++) { const y = H - i * (H / 40); g.fillRect(0, y - 2, i % 5 ? 22 : 44, 4); if (i % 10 === 0 && i) { g.font = "bold 26px Arial"; g.fillText(String(i), 30, y + 26); } } });
  const salty = P.ctex("saltLay", 256, 64, (g, r, W, H) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { g.fillStyle = r() < 0.5 ? "#dfe8f4" : "#f8fbff"; g.fillRect(r() * W, r() * H, 4, 4); } });
  const asphCut = P.ctex("asphCut", 256, 128, (g, r, W, H) => { g.fillStyle = "#3a3c44"; g.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { g.fillStyle = r() < 0.5 ? "#6a6c74" : "#8a8476"; g.beginPath(); g.arc(r() * W, r() * H, 2 + r() * 5, 0, 7); g.fill(); } });

  const asphM = toon("asphM", { map: asph }), snowM = toon("snowM", { map: snowT }), packM = toon("packM", { map: packT }), whiteM = toon("whiteB", { color: "#f4f6f8" });
  const stripeM = toon("stripeM", { color: "#24262c", ink: false }), lineM = toon("lineM", { color: "#f8f4e8", ink: false }), yelM = toon("yelLine", { color: "#ffd21a", ink: false });
  const darkM = toon("darkB", { color: "#24242c" }), steelM = toon("steelB", { color: "#c8ccd8" }), concM = toon("concB", { color: "#c8c4bc" }), tyreM = toon("tyreB", { color: "#1c1c22" });
  const glassM = toon("glassB", { color: "#8ac8e8" }), chromeM = toon("chromeB", { color: "#e8ecf2" });
  const amberM = toon("amberB", { color: "#ffa21a", emissive: 0x804000 }), lampM = toon("lampB", { color: "#ffd890", emissive: 0xa06010 }), headM = toon("headB", { color: "#fff8d8", emissive: 0x908050 });

  // ================= ROAD SET =================
  const road = grp(0, 0, 0);
  const L = Z0 - ZEND, ZC = (Z0 + ZEND) / 2;
  { const g = tbox(10.4, 0.4, L, asphM, [4, 4], road); g.position.set(0, -0.2, ZC); g.castShadow = false;
    for (const x of [-5.6, 5.6]) { const s = tbox(1.6, 0.36, L, toon("shoulder", { color: "#8a847a" }), [4, 4], road); s.position.set(x, -0.2, ZC); s.castShadow = false; } }
  // markings: edge lines + dashed centre of each carriageway
  for (const x of [-4.75, -0.45, 0.45, 4.75]) { const m = box(x < 0 && x > -1 || x > 0 && x < 1 ? yelM : lineM, road, [0.14, 0.01, L], [x, 0.005, ZC]); m.castShadow = false; }
  { const d = []; for (let z = Z0; z > ZEND; z -= 12) for (const x of [HXL, RXL]) d.push([BOX, M4([x, 0.005, z - 1.5], [0.13, 0.01, 3])]); const m = meshOf(d, lineM, road); m.castShadow = false; }
  // median barrier + guardrails + posts
  { const b = tbox(0.5, 0.85, L, concM, [4, 4], road); b.position.set(0, 0.42, ZC); const c = tbox(0.25, 0.1, L, concM, [4, 4], road); c.position.set(0, 0.9, ZC); }
  for (const x of [-6.5, 6.5]) { const rail = box(steelM, road, [0.08, 0.3, L], [x, 0.6, ZC]); const posts = []; for (let z = Z0; z > ZEND; z -= 4) posts.push([BOX, M4([x + Math.sign(x) * 0.1, 0.35, z], [0.12, 0.7, 0.12])]); meshOf(posts, darkM, road); }
  // sodium lamps on the median
  const lampZs = []; { const poles = [], heads = []; for (let z = Z0 - 10; z > -900; z -= 36) { lampZs.push(z); poles.push([BOX, M4([0, 5, z], [0.18, 10, 0.18])]); for (const s of [-1, 1]) { poles.push([BOX, M4([s * 1.2, 9.9, z], [2.4, 0.12, 0.12])]); heads.push([BOX, M4([s * 2.3, 9.75, z], [0.8, 0.22, 0.4])]); } }
    meshOf(poles, toon("poleB", { color: "#7a7e88" }), road); meshOf(heads, lampM, road); }
  // light pools on the snow at night (unlit additive discs)
  const poolMat = new THREE.MeshBasicMaterial({ color: 0xffb860, transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending });
  const pools = []; for (const z of lampZs.slice(0, 16)) for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(5.5, 24), poolMat); m.rotation.x = -Math.PI / 2; m.position.set(s * 2.6, 0.16, z); add(m, road, "soft"); pools.push(m); }
  // ground on both sides (dry winter grass) + a snow ground for the night
  const groundD = tbox(1400, 1, 2800, toon("grassG", { map: grassT }), [6, 6], road); groundD.position.set(0, -0.55, -900); groundD.castShadow = false;
  const groundS = tbox(1400, 1, 2800, snowM, [6, 6], road); groundS.position.set(0, -0.53, -900); groundS.castShadow = false;
  // pines (merged) + snow caps for the night
  const pine = [], caps = [];
  const pineAt = (x, z, s) => { pine.push([CONE, M4([x, 3.2 * s, z], [1.9 * s, 4.6 * s, 1.9 * s])]); pine.push([CONE, M4([x, 5.4 * s, z], [1.4 * s, 3.6 * s, 1.4 * s])]); pine.push([CONE, M4([x, 7.2 * s, z], [0.9 * s, 2.8 * s, 0.9 * s])]);
    pine.push([BOX, M4([x, 0.6 * s, z], [0.4 * s, 1.2 * s, 0.4 * s])]); caps.push([CONE, M4([x, 7.6 * s, z], [0.8 * s, 2.0 * s, 0.8 * s])]); caps.push([CONE, M4([x, 5.9 * s, z], [1.25 * s, 1.6 * s, 1.25 * s])]); caps.push([CONE, M4([x, 3.8 * s, z], [1.7 * s, 1.6 * s, 1.7 * s])]); };
  for (let i = 0; i < 520; i++) { const side = i % 2 ? 1 : -1, x = side * (11 + Math.pow(R(), 1.4) * 160), z = Z0 + 40 - R() * 1600; if (x > 12 && x < 60 && z < -20 && z > -120) continue; pineAt(x, z, 0.8 + R() * 0.9); }
  meshOf(pine, toon("pineM", { color: "#2f6a44" }), road); const capMesh = meshOf(caps, toon("capM", { color: "#f4f8ff" }), road);
  // mountains: big cones with snow caps
  const mtn = [], mcap = [];
  for (let i = 0; i < 22; i++) { const side = i % 2 ? 1 : -1, h = 260 + R() * 380, r = h * (0.8 + R() * 0.4), x = side * (r + 90 + R() * 220), z = 200 - i * 110 - R() * 200;
    mtn.push([CONE, M4([x, h / 2 - 20, z], [r, h, r])]); mcap.push([CONE, M4([x, h - 20 - h * 0.18 + 0.5, z], [r * 0.37, h * 0.37, r * 0.37])]); }
  for (let i = 0; i < 6; i++) { const x = -900 + i * 360, z = -2400 - R() * 300 - 700, h = 600 + R() * 300, r = h; mtn.push([CONE, M4([x, h / 2 - 20, z], [r, h, r])]); mcap.push([CONE, M4([x, h - 20 - h * 0.2 + 0.5, z], [r * 0.41, h * 0.41, r * 0.41])]); }
  { const m = meshOf(mtn, toon("mtnM", { color: "#6a84a8" }), road); m.castShadow = false; const c = meshOf(mcap, toon("mcapM", { color: "#f8fbff" }), road); c.castShadow = false; }

  // ---------- brine stripes on his carriageway ----------
  const stripes = NOZ.map((o) => { const m = box(stripeM, road, [0.17, 0.012, 1], [HXL + o, 0.008, 0]); m.castShadow = false; m.receiveShadow = true; return m; });
  // ---------- snow layers ----------
  const snowH = box(snowM, road, [4.3, 1, 1], [HXL, 0, 0]), snowR = box(snowM, road, [4.3, 1, 1], [RXL, 0, 0]);
  const tracks = []; for (const o of [-0.8, 0.8]) { const m = box(toon("trackM", { color: "#aab6c8", ink: false }), road, [0.36, 0.01, 1], [RXL + o, 0, 0]); m.castShadow = false; tracks.push(m); }
  const windrow = add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1, 12), snowM), road); windrow.rotation.x = Math.PI / 2;
  const shoulderSnow = []; for (const x of [-5.6, 5.6]) shoulderSnow.push(box(snowM, road, [1.6, 1, L], [x, 0, ZC]));
  const medianSnow = box(snowM, road, [0.55, 0.12, L], [0, 0.92, ZC]);
  // snow ruler on her shoulder
  const ruler = box(toon("rulerM", { map: rulerT }), road, [0.1, 0.4, 0.03], [5.4, 0.2, 6]);
  const rulerSnow = box(snowM, road, [1.4, 1, 1.4], [5.4, 0, 6]);

  // ---------- trucks ----------
  const cab = (parent, col) => { const cM = toon("cab" + col, { color: col }), cD = toon("cabD" + col, { color: shade(col, 0.72) });
    box(cM, parent, [2.4, 1.2, 1.6], [0, 1.35, 0.8]); box(cM, parent, [2.4, 1.5, 1.9], [0, 2.2, 2.55]); box(glassM, parent, [2.2, 0.8, 0.06], [0, 2.55, 1.58], [-0.18, 0, 0]);
    for (const s of [-1, 1]) { box(glassM, parent, [0.06, 0.7, 1.0], [s * 1.21, 2.5, 2.4]); box(cD, parent, [0.45, 0.3, 1.3], [s * 1.15, 1.0, 0.85]); const hl = sph(0.16, headM, parent, 10); hl.position.set(s * 0.85, 1.45, -0.02); hl.scale.z = 0.4;
      box(chromeM, parent, [0.08, 0.4, 0.22], [s * 1.36, 2.6, 1.7]); }
    box(darkM, parent, [1.6, 0.6, 0.05], [0, 1.25, -0.01]); box(chromeM, parent, [2.5, 0.3, 0.3], [0, 0.65, 0.05]);
    const bar = box(darkM, parent, [1.8, 0.14, 0.3], [0, 3.02, 2.5]); const bc = []; for (const s of [-1, 1]) { const b = box(amberM, parent, [0.34, 0.22, 0.26], [s * 0.7, 3.2, 2.5]); bc.push(b); } return bc; };
  const wheels = (parent, zs) => { const out = []; for (const z of zs) for (const s of [-1, 1]) { const g = grp(s * 1.05, 0.55, z, parent); const t = cyl(0.55, 0.55, 0.45, tyreM, 16, g); t.rotation.z = Math.PI / 2; const hub = cyl(0.25, 0.25, 0.47, steelM, 8, g); hub.rotation.z = Math.PI / 2; out.push(g); } return out; };
  // tanker (his, yellow cab, steel tank, rear spray bar)
  const tanker = grp(HXL, 0, 0, road); const tankB = cab(tanker, "#ffc21a");
  box(darkM, tanker, [1.4, 0.4, 9.2], [0, 0.85, 4.6]);
  { const t = cyl(1.05, 1.05, 5.6, toon("tankW", { color: "#f6f6f2" }), 20, tanker); t.rotation.x = Math.PI / 2; t.position.set(0, 2.15, 6.3); for (const z of [3.5, 9.1]) { const c = cyl(1.06, 1.06, 0.12, toon("tankRib", { color: "#9aa0ac" }), 20, tanker); c.rotation.x = Math.PI / 2; c.position.set(0, 2.15, z); }
    for (const z of [4.7, 6.3, 7.9]) { const c = cyl(1.07, 1.07, 0.08, toon("tankRib", { color: "#9aa0ac" }), 20, tanker); c.rotation.x = Math.PI / 2; c.position.set(0, 2.15, z); }
    for (const s of [-1, 1]) { const sg = tbox(0.06, 0.55, 2.6, toon("brineSg" + s, { map: P.signTex("brine" + s, "BRINE", "#1e46a8", "#ffffff", 512, 128, "bold 90px Arial") }), [2.6, 0.55], tanker); sg.position.set(s * 1.08, 2.15, 6.3); if (s < 0) sg.rotation.y = Math.PI; }
    box(toon("hoseB", { color: "#2a2a34" }), tanker, [0.18, 0.18, 1.0], [0, 1.1, 8.9]); box(toon("hoseB", { color: "#2a2a34" }), tanker, [0.18, 0.3, 0.18], [0, 1.1, 9.15]);
    box(toon("barB", { color: "#3a6ae0" }), tanker, [4.0, 0.16, 0.16], [0, 1.0, BAR]); for (const o of NOZ) box(darkM, tanker, [0.1, 0.16, 0.1], [o, 0.88, BAR]); for (const s of [-1.6, 1.6]) box(darkM, tanker, [0.1, 0.5, 0.1], [s, 1.2, BAR - 0.1]);
    for (const s of [-1, 1]) box(toon("mudflap", { color: "#1a1a20" }), tanker, [0.6, 0.6, 0.05], [s * 1.05, 0.5, 8.0]); }
  const tankW = wheels(tanker, [1.0, 6.8, 8.0]);
  // plows: dump body + angled front blade (group pivot so it can lift)
  const plow = (col, bladeCol) => { const g = grp(0, 0, 0, road); const bc = cab(g, col); const cM = toon("cab" + col, { color: col });
    box(darkM, g, [1.4, 0.4, 7.4], [0, 0.85, 3.7]); box(cM, g, [2.5, 1.5, 3.6], [0, 2.0, 5.5]); box(toon("cabD" + col, { color: shade(col, 0.72) }), g, [2.6, 0.2, 3.7], [0, 2.8, 5.5]);
    const blade = grp(0, 0, -1.3, g); blade.rotation.y = 0.32; const bM = toon("blade" + bladeCol, { color: bladeCol });
    box(bM, blade, [3.8, 0.55, 0.14], [0, 0.42, 0], [0.35, 0, 0]); box(bM, blade, [3.8, 0.45, 0.14], [0, 0.88, -0.12], [-0.05, 0, 0]); box(bM, blade, [3.8, 0.3, 0.14], [0, 1.22, -0.28], [-0.5, 0, 0]);
    box(darkM, blade, [3.9, 0.1, 0.18], [0, 0.08, 0.06]); box(darkM, g, [0.3, 0.3, 1.2], [0, 0.9, -0.7]);
    const w = wheels(g, [1.0, 5.6, 6.8]); return { g, blade, w, bc }; };
  const hisPlow = plow("#ff7a1a", "#c8ccd8"), herPlow = plow("#2a6ad8", "#ffd21a");
  // the parked plow at the depot (hers, same model)
  const parked = plow("#2a6ad8", "#ffd21a"); parked.g.position.set(22, 0, -54); parked.g.rotation.y = -2.4;
  // sheet of snow peeling off his blade (plow-local) + chunks
  const sheet = grp(0, 0, 0, road); const curlM = toon("snowDS", { map: snowT, side: THREE.DoubleSide, emissive: 0x404858 }); const curl = add(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 3.6, 28, 1, true, 0, Math.PI * 1.45), curlM), sheet); curl.rotation.z = Math.PI / 2;
  const curl2 = add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 3.4, 24, 1, true, 0, Math.PI * 1.6), curlM), sheet); curl2.rotation.z = Math.PI / 2;
  const wetH = box(toon("wetM", { color: "#2a2c33", ink: false }), road, [4.3, 0.006, 1], [HXL, 0.004, 0]); wetH.castShadow = false;
  // cars
  const car = (col) => { const g = grp(0, 0, 0, road); const cM = toon("car" + col, { color: col }); box(cM, g, [1.8, 0.7, 4.2], [0, 0.75, 2.1]); box(cM, g, [1.6, 0.6, 2.2], [0, 1.4, 2.4]); box(glassM, g, [1.5, 0.5, 0.06], [0, 1.4, 1.28], [-0.4, 0, 0]);
    for (const s of [-1, 1]) { box(glassM, g, [0.05, 0.42, 1.9], [s * 0.81, 1.42, 2.4]); const h = sph(0.15, headM, g, 8); h.position.set(s * 0.62, 0.85, -0.01); h.scale.z = 0.4; box(toon("tailB", { color: "#ff2a2a", emissive: 0x800000 }), g, [0.3, 0.15, 0.05], [s * 0.65, 0.95, 4.21]); }
    const w = []; for (const z of [0.8, 3.4]) for (const s of [-1, 1]) { const wg = grp(s * 0.85, 0.35, z, g); const t = cyl(0.35, 0.35, 0.26, tyreM, 12, wg); t.rotation.z = Math.PI / 2; w.push(wg); } return { g, w }; };
  const cars = [car("#e83a5a"), car("#3ab0a0")];

  // ---------- depot ----------
  const depot = grp(0, 0, 0, road);
  { const y = tbox(44, 0.3, 80, toon("yardM", { color: "#8a8884" }), [6, 6], depot); y.position.set(32, -0.1, -70); y.castShadow = false;
    const ring = cyl(10.4, 10.4, 1.8, concM, 28, depot); ring.position.set(40, 0.9, -84); const dome = cyl(0.6, 10.2, 11, toon("domeM", { map: shingle }), 28, depot); dome.position.set(40, 7.3, -84);
    const door = box(darkM, depot, [5, 6, 2], [33.2, 3, -78.5], [0, -0.85, 0]); const pile = cyl(0.3, 4.0, 3.0, whiteM, 14, depot); pile.position.set(31.5, 1.5, -74.5);
    const shed = tbox(16, 7, 12, toon("shedM", { map: shedT }), [4, 4], depot); shed.position.set(30, 3.5, -46); const roofS = tbox(17, 0.5, 13, darkM, [4, 4], depot); roofS.position.set(30, 7.2, -46);
    for (const x of [26, 34]) { const d = tbox(5, 5.2, 0.1, toon("doorM", { map: doorT }), [5, 5.2], depot); d.position.set(x, 2.6, -39.95); }
    const sgPole = box(darkM, depot, [0.2, 5, 0.2], [13.5, 2.5, -30]); const sg = tbox(4.6, 1.2, 0.1, toon("depSg", { map: P.signTex("depsg", "ROAD DEPOT", "#1e46a8", "#ffffff", 512, 128, "bold 64px Arial") }), [4.6, 1.2], depot); sg.position.set(13.5, 5.2, -30); sg.rotation.y = -0.9;
    const pole2 = box(toon("poleB", { color: "#7a7e88" }), depot, [0.2, 9, 0.2], [20, 4.5, -36]); box(lampM, depot, [0.9, 0.25, 0.5], [20.4, 9, -36]); }

  // ================= KITCHEN =================
  const kitchen = grp(KX, 0, 0);
  { const fl = tbox(14, 0.2, 14, toon("kFloor", { color: "#c89a6a" }), [2, 2], kitchen); fl.position.set(0, -0.1, 0);
    const wall = tbox(14, 6, 0.2, toon("kTileM", { map: tileT }), [1.2, 1.2], kitchen); wall.position.set(0, 3, -3.3);
    const win = tbox(2.4, 1.6, 0.1, toon("kWin", { color: "#b8d8f8" }), [2.4, 1.6], kitchen); win.position.set(-2.0, 2.4, -3.18); box(whiteM, kitchen, [2.6, 0.12, 0.2], [-2.0, 1.58, -3.1]);
    const ctr = tbox(6, 0.95, 1.4, toon("kCab", { color: "#3a8ac8" }), [2, 2], kitchen); ctr.position.set(0, 0.475, -1.4); const top = tbox(6.2, 0.08, 1.5, toon("kTop", { color: "#f6f2e8" }), [2, 2], kitchen); top.position.set(0, 0.99, -1.4);
    const oven = tbox(1.4, 0.8, 0.05, toon("kOven", { color: "#2a2a34" }), [2, 2], kitchen); oven.position.set(2.0, 0.5, -0.68); }
  const tray = grp(0, 1.03, -1.25, kitchen); const trayM = toon("trayM", { color: "#a8b0bc" });
  { box(trayM, tray, [0.62, 0.02, 0.42], [0, 0, 0]); for (const [s, w, d] of [[[0, 0.04, 0.2], [0.62, 0.08, 0.02]], [[0, 0.04, -0.2], [0.62, 0.08, 0.02]], [[0.3, 0.04, 0], [0.02, 0.08, 0.42]], [[-0.3, 0.04, 0], [0.02, 0.08, 0.42]]]) box(trayM, tray, w, s); }
  const grease = box(toon("greaseM", { color: "#ffe680", ink: false }), tray, [0.58, 0.004, 0.38], [0, 0.013, 0]);
  const cake = box(toon("cakeM", { color: "#e8a04a" }), tray, [0.56, 0.1, 0.36], [0, 0.06, 0]); const cakeTop = box(toon("cakeTop", { color: "#c87a2a" }), cake, [1, 0.12, 1], [0, 0.55, 0]);
  const plate = cyl(0.34, 0.3, 0.03, whiteM, 24, kitchen); plate.position.set(0.95, 1.045, -1.3);

  // ================= CUTAWAY =================
  const cut = grp(CX, 0, 0);
  { const bg = tbox(40, 20, 0.2, toon("cutBg", { color: "#8ec8f0" }), [4, 4], cut); bg.position.set(0, 4, -6); const tb = tbox(14, 0.3, 6, toon("cutTable", { color: "#f4efe4" }), [4, 4], cut); tb.position.set(0, -0.15, 0); }
  const block = (x, layerM, layerH, topM, name) => { const g = grp(x, 0, 0, cut); const a = tbox(2.4, 1.0, 2.2, toon("asphCutM", { map: asphCut }), [2, 1], g); a.position.y = 0.5;
    const l = tbox(2.4, layerH, 2.2, layerM, [2, 0.5], g); l.position.y = 1.0 + layerH / 2; const topG = grp(0, 1.0 + layerH, 0, g); const s = tbox(2.4, 0.7, 2.2, topM, [2, 2], topG); s.position.y = 0.35; return { g, topG }; };
  const cutHis = block(-1.45, toon("saltLayM", { map: salty }), 0.14, snowM), cutHer = block(1.45, toon("iceLay", { color: "#9ad8ff" }), 0.14, packM);
  { const teeth = []; for (let i = 0; i < 14; i++) for (const zz of [-1.0, 1.0]) teeth.push([CONE, M4([1.45 - 1.1 + i * 0.17, 1.24, zz * 1.11], [0.08, 0.2, 0.03], Math.PI)]); for (let i = 0; i < 14; i++) teeth.push([CONE, M4([1.45 - 1.1 + i * 0.17, 1.04, 1.11], [0.08, 0.18, 0.03])]); meshOf(teeth, toon("teethM", { color: "#5ab0f0" }), cut); }
  const scraper = grp(-6, 1.15, 0, cut); box(toon("scrapeM", { color: "#ff7a1a" }), scraper, [0.2, 0.8, 2.6], [0, 0.4, 0]); box(darkM, scraper, [0.24, 0.1, 2.6], [0, 0.03, 0]);

  const setPos = (g, T) => { g.position.set(T.x, T.y || 0, T.z); g.rotation.set(T.pitch || 0, T.yaw || 0, T.roll || 0); };
  const spin = (ws, d, r) => ws.forEach((w) => (w.rotation.x = -d / r));

  return {
    update(st, f, shot) {
      const set = shot.set; road.visible = set === "road"; kitchen.visible = set === "kitchen"; cut.visible = set === "cut";
      const night = st.night ?? 0, sn = st.snow ?? 0;
      // stripes: from Z0 to the spray bar (barZ), wet -> dry
      const barZ = st.barZ ?? ZEND; const len = Math.max(0.01, Z0 - barZ);
      stripes.forEach((m) => { m.scale.z = len; m.position.z = barZ + len / 2; m.visible = set === "road"; });
      stripeM.color.set(new THREE.Color("#2a2c34").lerp(new THREE.Color("#f2f6fa"), st.dry ?? 0));
      // ground / trees / snow
      groundS.visible = capMesh.visible = sn > 0.3 || night > 0.5 && sn > 0.05; groundD.visible = !groundS.visible;
      const h = 0.12 * sn; const vis = h > 0.004;
      const hz = Math.min(Z0, st.hisPlowZ ?? Z0); // his snow only ahead (z < blade)
      snowH.visible = vis && !st.hisBare; snowH.scale.set(4.3, h, Math.max(0.01, hz - ZEND)); snowH.position.set(HXL, h / 2, (hz + ZEND) / 2);
      snowR.visible = vis; snowR.scale.set(4.3, h, L); snowR.position.set(RXL, h / 2, ZC); snowR.material = st.packed ? packM : snowM;
      shoulderSnow.forEach((m) => { m.visible = vis; m.scale.y = h + 0.02; m.position.y = h / 2 + 0.01; }); medianSnow.visible = vis;
      rulerSnow.visible = vis; rulerSnow.scale.y = Math.max(0.01, 0.1 * sn); rulerSnow.position.y = 0.05 * sn;
      // tracks behind the cars on her lane
      const tz = st.trackZ ?? ZEND; tracks.forEach((m) => { m.visible = vis && !st.packed && tz > ZEND; const l = Math.max(0.01, tz - ZEND); m.scale.z = l; m.position.set(m.position.x, h + 0.006, ZEND + l / 2); });
      // windrow on his left shoulder behind the plow
      const wz = st.hisPlowZ ?? Z0; windrow.visible = vis && wz < Z0 - 0.5 || !!st.hisBare && vis; const wl = Math.max(0.01, Z0 - wz); windrow.scale.set(1, st.hisBare ? Z0 - ZEND : wl, 1); windrow.position.set(-5.3, 0.4, st.hisBare ? ZC : wz + wl / 2);
      // lamps
      const lon = st.lampOn ?? night; poolMat.opacity = 0.28 * lon; lampM.emissive.set(lon > 0.5 ? 0xffa030 : 0x302010);
      const blink = Math.floor(f / 6) % 2; [...tankB, ...hisPlow.bc, ...herPlow.bc].forEach((b, i) => (b.material.emissive.set((blink + i) % 2 ? 0xffa000 : 0x301800)));
      // tanker
      const T = st.tanker; tanker.visible = !!T; if (T) { setPos(tanker, { x: HXL, z: T.z }); spin(tankW, T.z, 0.55); }
      // plows
      const pl = (o, S) => { o.g.visible = !!S; if (!S) return; setPos(o.g, { x: S.x, y: S.y || 0, z: S.z, pitch: S.pitch || 0, yaw: S.yaw || 0 }); spin(o.w, S.z, 0.55); o.blade.position.y = S.blade ?? 0; };
      pl(hisPlow, st.hisPlow); pl(herPlow, st.herPlow); parked.g.visible = !st.hidePark;
      // the peeling sheet at his blade: a curl rising ahead of the blade and rolling left over it
      const S = st.hisPlow; sheet.visible = !!S && !!st.peel && vis;
      if (sheet.visible) { const bz = S.z - 2.1; sheet.position.set(HXL - 0.2, h + 0.48, bz - 0.4); sheet.rotation.set(-f * 0.09, 0.3, 0); curl2.position.set(0, 0, 0); }
      const wz2 = st.hisBare ? Z0 : (st.hisPlow ? st.hisPlowZ : null); wetH.visible = wz2 != null && road.visible; if (wetH.visible) { const a0 = st.hisBare ? ZEND : wz2, l2 = Math.max(0.01, Z0 - a0); wetH.scale.z = l2; wetH.position.z = a0 + l2 / 2; }
      // cars
      (st.cars || []).forEach((c, i) => { const o = cars[i]; o.g.visible = !!c; if (c) { setPos(o.g, { x: c.x, y: h * 0.6, z: c.z }); spin(o.w, c.z, 0.35); } }); for (let i = (st.cars || []).length; i < cars.length; i++) cars[i].g.visible = false;
      // kitchen
      grease.scale.x = 0.58 * Math.max(0.01, st.grease ?? 0); grease.position.x = -0.29 + 0.29 * (st.grease ?? 0); grease.visible = (st.grease ?? 0) > 0.01;
      cake.visible = (st.cake ?? 0) > 0.01; cake.scale.y = 0.1 * Math.max(0.05, st.cake ?? 0); cake.position.y = 0.012 + 0.05 * (st.cake ?? 0); cakeTop.visible = !!st.baked;
      tray.rotation.z = st.trayTip ?? 0; tray.position.x = st.trayX ?? 0;
      if (st.cakeOut != null) { const k = st.cakeOut; cake.position.x = lerp(0, 0.6, k) / 1; cake.position.y = 0.062 + 0.1 * Math.sin(Math.PI * Math.min(1, k)); }
      else cake.position.x = 0;
      // cutaway
      cutHis.topG.position.y = 1.14 + (st.cutLift ?? 0); cutHis.topG.position.x = st.cutSlide ?? 0; cutHis.topG.rotation.z = -(st.cutTilt ?? 0); scraper.position.x = st.scraperX ?? -6;
    },
  };
}
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), r = Math.min(255, Math.round(((n >> 16) & 255) * k)), g = Math.min(255, Math.round(((n >> 8) & 255) * k)), b = Math.min(255, Math.round((n & 255) * k)); return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1); };
