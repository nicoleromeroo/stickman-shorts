// "He Built a Road That Ends in Gravel" world. Sets (far apart):
//  pass (origin, inside a group tilted to an 8 % downgrade: local coords, H() converts to world): a two-lane mountain highway
//    running downhill along -z (truck lane x = LX), a sharp left bend at z = BEND, and straight ahead the ESCAPE RAMP: a bed of
//    pale round gravel rising at +14 % from z = BEND to the end mound (z ~ -675), concrete kerbs, a service road with tow anchors
//    at x = SVX. Red-rock canyon walls, mesas, pines, snowy peaks, guardrail, signs (8 % grade, chevrons, ESCAPE RAMP).
//    Movables: the blue truck (tractor + flatbed trailer, logs when loaded, glowing brake drums), the yellow bulldozer with a
//    gravel wave in front of its blade, the red tow truck with a cable.
//  beach (x = BX): sand, sea, umbrella (runner card sinks into the sand).
//  cab (x = CBX): truck cab floor with the brake pedal and a speedometer.
// state: truck {z, x, yaw, sink, pitch, load, glow 0..1, vis}, doz {z, vis, blade}, tow {vis, pull}, pedal 0..1, speed (mph)
export const TH = 0.08, LX = 1.8, BEND = -500, RS = 0.14, SVX = 10.5, BX = 3000, CBX = -3000;
const cT = Math.cos(TH), sT = Math.sin(TH);
/** hill-local -> world */
export const H = (p) => [p[0], p[1] * cT + p[2] * sT, -p[1] * sT + p[2] * cT];
/** ramp surface height (local) at z */
export const rampY = (z) => (z < BEND ? RS * (BEND - z) : 0);
export const RAMP_END = -675;
/** bend arc: centre (-BR, BEND), radius r, angle a */
export const BR = 46;
export const arcPt = (a, off = LX) => [-BR + (BR + off) * Math.cos(a), 0, BEND - (BR + off) * Math.sin(a)];
/** a point in truck-local coords (front bumper at z=0, facing -z) -> hill-local */
export const truckLocal = (T, p) => { const cp = Math.cos(T.pitch || 0), sp = Math.sin(T.pitch || 0), cy = Math.cos(T.yaw || 0), sy = Math.sin(T.yaw || 0);
  const y1 = p[1] * cp - p[2] * sp, z1 = p[1] * sp + p[2] * cp; const x2 = p[0] * cy + z1 * sy, z2 = -p[0] * sy + z1 * cy;
  return [T.x + x2, T.y + y1, T.z + z2]; };
export const truckWorld = (T, p) => H(truckLocal(T, p));
export const WHEELS = (() => { const w = []; for (const z of [1.3]) for (const s of [-1, 1]) w.push([s * 1.12, 0.52, z]);
  for (const z of [5.0, 6.3]) for (const s of [-1, 1]) w.push([s * 1.12, 0.52, z]); for (const z of [17.2, 18.5]) for (const s of [-1, 1]) w.push([s * 1.12, 0.52, z]); return w; })();
export const CAB_SEAT = [0.55, 1.28, 2.9];

export default function buildWorld(api) {
  const { THREE, P, scene, toon, add, tbox, frustum, cyl, sph } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (mat, parent, s, p, r) => { const m = add(new THREE.Mesh(BOX, mat), parent); m.scale.set(...s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const merge = (list) => { const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return out; };
  const V = (a) => new THREE.Vector3(...a);
  const bx = (c, s, ry = 0, rx = 0) => [BOX, new THREE.Matrix4().compose(V(c), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), V(s))];
  const meshOf = (list, mat, parent) => add(new THREE.Mesh(merge(list), mat), parent);
  const beam = (a, b, t, mat, parent) => { const A = V(a), B = V(b), d = B.clone().sub(A); const m = add(new THREE.Mesh(BOX, mat), parent); m.position.copy(A.clone().add(B).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); m.scale.set(t, t, Math.max(0.01, d.length())); return m; };

  // ---------- painters ----------
  const asphalt = P.ctex("asphR", 256, 256, (g, r, W, H) => { g.fillStyle = "#4c4856"; g.fillRect(0, 0, W, H); for (let k = 0; k < 900; k++) { g.fillStyle = P.jit(r, "#5c5866", 0.12); g.fillRect(r() * W, r() * H, 3, 3); }
    g.fillStyle = "rgba(30,26,36,0.35)"; for (let k = 0; k < 4; k++) g.fillRect(r() * W, 0, 2, H); });
  const rock = (key, a, b, c) => P.ctex("rock" + key, 512, 512, (g, r, W, H) => { let y = 0;
    while (y < H) { const h = 14 + r() * 40; g.fillStyle = [a, b, c][Math.floor(r() * 3)]; g.fillRect(0, y, W, h); g.fillStyle = "rgba(60,20,20,0.35)"; g.fillRect(0, y + h - 3, W, 3); y += h; }
    for (let k = 0; k < 90; k++) { g.fillStyle = "rgba(70,22,20,0.28)"; const x = r() * W, y = r() * H; g.fillRect(x, y, 2, 10 + r() * 30); } });
  const desert = P.ctex("desertG", 512, 512, (g, r, W, H) => { g.fillStyle = "#d4865a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 1800; k++) { g.fillStyle = r() < 0.5 ? "#c87650" : "#e09a6a"; g.fillRect(r() * W, r() * H, 4, 3); }
    for (let k = 0; k < 40; k++) { g.fillStyle = "#7a8a44"; g.beginPath(); g.ellipse(r() * W, r() * H, 6, 4, 0, 0, 7); g.fill(); } });
  const pebbles = P.ctex("pebbles", 512, 512, (g, r, W, H) => { g.fillStyle = "#b8ab94"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 1500; k++) { const x = r() * W, y = r() * H, rr = 4 + r() * 7; g.fillStyle = ["#efe6d2", "#d8ccb4", "#c8b89c", "#f6f0e2", "#bca88a"][Math.floor(r() * 5)];
      g.beginPath(); g.ellipse(x, y, rr, rr * 0.8, r() * 3, 0, 7); g.fill(); g.strokeStyle = "rgba(90,70,50,0.55)"; g.lineWidth = 1.5; g.stroke(); } });
  const concrete = P.ctex("concR", 256, 256, (g, r, W, H) => { g.fillStyle = "#d8d4cc"; g.fillRect(0, 0, W, H); for (let k = 0; k < 400; k++) { g.fillStyle = P.jit(r, "#c8c4bc", 0.08); g.fillRect(r() * W, r() * H, 3, 3); } g.fillStyle = "#9a968e"; g.fillRect(0, 0, 4, H); });
  const gradeTex = P.ctex("gradeSign", 256, 256, (g) => { g.fillStyle = "#ffd21a"; g.save(); g.translate(128, 128); g.rotate(Math.PI / 4); g.fillRect(-84, -84, 168, 168); g.strokeStyle = "#1a1a1a"; g.lineWidth = 8; g.strokeRect(-78, -78, 156, 156); g.restore();
    g.fillStyle = "#1a1a1a"; g.beginPath(); g.moveTo(52, 150); g.lineTo(204, 150); g.lineTo(204, 118); g.closePath(); g.fill();
    g.save(); g.translate(128, 118); g.rotate(-0.2); g.fillRect(-34, -30, 52, 24); g.fillRect(20, -38, 22, 32); g.beginPath(); g.arc(-22, -2, 8, 0, 7); g.arc(26, -2, 8, 0, 7); g.fill(); g.restore();
    g.font = "bold 54px Arial"; g.textAlign = "center"; g.fillText("8%", 128, 200); }, { repeat: false });
  const chevTex = P.ctex("chev", 128, 160, (g) => { g.fillStyle = "#ffd21a"; g.fillRect(0, 0, 128, 160); g.fillStyle = "#1a1a1a"; g.beginPath(); g.moveTo(92, 20); g.lineTo(40, 80); g.lineTo(92, 140); g.lineTo(70, 140); g.lineTo(18, 80); g.lineTo(70, 20); g.fill(); }, { repeat: false });
  const rampSign = P.signTex("ramp", "ESCAPE RAMP", "#1e7a3a", "#ffffff", 512, 128, "bold 66px Arial");
  const trucksSign = P.signTex("trk", "TRUCKS ONLY", "#ffffff", "#1a1a1a", 512, 128, "bold 66px Arial");
  const mileTex = (n) => P.signTex("mile" + n, "MILE " + n, "#1e7a3a", "#ffffff", 256, 128, "bold 60px Arial");
  const grillTex = P.ctex("grill", 128, 128, (g) => { g.fillStyle = "#c8ccd8"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#2a2a34"; for (let y = 10; y < 128; y += 16) g.fillRect(10, y, 108, 8); }, { repeat: false });
  const dialTex = P.ctex("speedo", 512, 512, (g) => { g.fillStyle = "#14121c"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.strokeStyle = "#e8e4dc"; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 232, 0, 7); g.stroke();
    g.font = "bold 44px Arial"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let v = 0; v <= 100; v += 10) { const a = (-225 + v * 2.7) * Math.PI / 180; g.fillStyle = v >= 70 ? "#ff4a3a" : "#ffffff"; g.save(); g.translate(256 + Math.cos(a) * 205, 256 + Math.sin(a) * 205); g.rotate(a + Math.PI / 2); g.fillRect(-4, -18, 8, 36); g.restore();
      if (v % 20 === 0) g.fillText(String(v), 256 + Math.cos(a) * 150, 256 + Math.sin(a) * 150); }
    g.fillStyle = "#ffd21a"; g.font = "bold 36px Arial"; g.fillText("MPH", 256, 360); }, { repeat: false });

  const asphM = toon("asphM", { map: asphalt }), desM = toon("desM", { map: desert }), pebM = toon("pebM", { map: pebbles }), concM = toon("concM", { map: concrete });
  const rockA = toon("rockA", { map: rock("A", "#c8583a", "#e07a4a", "#a8442e") }), rockB = toon("rockB", { map: rock("B", "#d86a3e", "#f0a060", "#b8503a") });
  const yelM = toon("yelL", { color: "#ffd21a" }), whiteM = toon("whiteL", { color: "#f6f4ee" }), darkM = toon("darkT", { color: "#26242e" }), steelM = toon("steelT", { color: "#a8acb8" });
  const pineM = [toon("pineA", { color: "#2e6a3e" }), toon("pineB", { color: "#3a7a44" }), toon("pineC", { color: "#25583a" })], trunkM = toon("trunkP", { color: "#6a4430" });
  const snowM = toon("snowP", { color: "#ffffff" }), mtnM = toon("mtnM", { color: "#8a6a9a" }), mtnM2 = toon("mtnM2", { color: "#a07a9a" });

  // ================= PASS (tilted group) =================
  const pass = grp(0); pass.rotation.x = -TH;
  const Z0 = -1000, Z1 = 420;
  { const g = tbox(1600, 1, 2200, desM, [12, 12], pass); g.position.set(0, -0.56, -300); g.castShadow = false; }
  // highway, straight part (BEND .. Z1)
  const roadLen = Z1 - BEND;
  { const r = tbox(8.4, 0.1, roadLen, asphM, [4, 4], pass); r.position.set(0, -0.03, (Z1 + BEND) / 2); r.castShadow = false;
    const sh = tbox(12, 0.08, roadLen, toon("shoulM", { color: "#b88a66" }), [4, 4], pass); sh.position.set(0, -0.06, (Z1 + BEND) / 2); sh.castShadow = false; }
  const lines = [];
  for (let z = BEND + 2; z < Z1; z += 6) lines.push(bx([0, 0.03, z], [0.14, 0.02, 3.4]));
  meshOf(lines, yelM, pass);
  meshOf([bx([-4.0, 0.03, (Z1 + BEND) / 2], [0.16, 0.02, roadLen]), bx([4.0, 0.03, (Z1 + BEND + 60) / 2], [0.16, 0.02, Z1 - BEND - 60])], whiteM, pass);
  // the bend: arc segments turning left
  const arcSeg = [], arcLine = [], arcEdge = [];
  for (let a = 0; a < 1.5; a += 0.04) { const p = arcPt(a + 0.02, 0); const yaw = a + 0.02;
    arcSeg.push(bx([p[0], -0.03, p[2]], [8.4, 0.1, (BR) * 0.042], yaw)); if (Math.round(a / 0.04) % 2 === 0) arcLine.push(bx([p[0], 0.03, p[2]], [0.14, 0.02, BR * 0.04], yaw));
    const e = arcPt(a + 0.02, -4.0); arcEdge.push(bx([e[0], 0.03, e[2]], [0.16, 0.02, (BR - 4) * 0.042], yaw)); }
  meshOf(arcSeg, asphM, pass); meshOf(arcLine, yelM, pass); meshOf(arcEdge, whiteM, pass);
  // guardrail on the left (canyon side) of the straight + outside of the bend (right) after the ramp mouth
  const rail = [], posts = [];
  for (let z = BEND + 4; z < Z1; z += 4) { posts.push(bx([-5.0, 0.4, z], [0.14, 0.8, 0.14])); }
  rail.push(bx([-5.0, 0.7, (Z1 + BEND) / 2], [0.08, 0.3, roadLen]));
  for (let a = 0.18; a < 1.5; a += 0.06) { const p = arcPt(a, 5.4); posts.push(bx([p[0], 0.4, p[2]], [0.14, 0.8, 0.14], a)); const q = arcPt(a + 0.03, 5.4); rail.push(bx([q[0], 0.7, q[2]], [0.08, 0.3, (BR + 5.4) * 0.062], a + 0.03)); }
  meshOf(posts, steelM, pass); meshOf(rail, toon("railM", { color: "#d4d8e0" }), pass);
  // chevrons on the outside of the bend
  for (let a = 0.25; a < 1.2; a += 0.16) { const p = arcPt(a, 6.6), g = grp(p[0], 0, p[2], pass); g.rotation.y = a + Math.PI / 2 + 0.25;
    box(darkM, g, [0.1, 1.6, 0.1], [0, 0.8, 0]); const s = tbox(0.9, 1.1, 0.05, toon("chevM", { map: chevTex }), [0.9, 1.1], g); s.position.set(0, 1.9, 0.06); }
  // signs along the straight (facing +z, i.e. towards downhill drivers)
  const sign = (tex, x, z, w, h, pole = 2.2, key) => { const g = grp(x, 0, z, pass); box(darkM, g, [0.12, pole + h / 2, 0.12], [0, (pole + h / 2) / 2, 0]);
    const s = tbox(w, h, 0.06, toon("sg" + key, { map: tex }), [w, h], g); s.position.set(0, pole + h / 2, 0.08); return g; };
  sign(gradeTex, 6.2, 150, 1.6, 1.6, 2.0, "grade"); sign(gradeTex, 6.2, -160, 1.6, 1.6, 2.0, "grade2");
  for (const [n, z] of [[1, 60], [3, -60], [5, -250]]) sign(mileTex(n), 5.6, z, 1.2, 0.6, 1.0, "mile" + n);
  sign(rampSign, 7.6, BEND + 70, 3.6, 0.9, 3.0, "ramp1"); sign(rampSign, 9.6, BEND + 14, 3.6, 0.9, 3.0, "ramp2"); sign(trucksSign, 9.6, BEND + 14.02, 3.6, 0.9, 2.0, "trk");

  // ================= ESCAPE RAMP =================
  const RL = BEND - RAMP_END, ang = Math.atan(RS), slope = Math.hypot(RL, RL * RS);
  const ramp = grp(5.2, 0, BEND, pass); ramp.rotation.x = ang;
  { const b = tbox(8.4, 3, slope + 4, pebM, [3, 3], ramp); b.position.set(0, -1.5 + 0.02, -slope / 2); b.castShadow = false;
    const emb = tbox(70, 6, slope + 30, desM, [12, 12], ramp); emb.position.set(2, -3.12, -slope / 2 - 10); emb.castShadow = false;
    for (const s of [-1, 1]) { const k = tbox(0.6, 0.55, slope, concM, [3, 1], ramp); k.position.set(s * 4.5, 0.05, -slope / 2); }
    // service road beside it (right) with anchor blocks
    const sv = tbox(4.6, 0.2, slope, toon("svRoad", { color: "#b49a7a" }), [3, 3], ramp); sv.position.set(SVX - 5.2, -0.1, -slope / 2); sv.castShadow = false;
    for (let d = 20; d < slope; d += 30) box(concM, ramp, [0.6, 0.5, 0.6], [SVX - 5.2 + 2.6, 0.2, -d]); }
  // mouth: gravel wedge where it meets the road
  { const w = tbox(8.4, 0.2, 6, pebM, [3, 3], pass); w.position.set(5.2, 0.0, BEND + 1); w.castShadow = false; }
  // end mound + barrels
  const endY = rampY(RAMP_END);
  for (const [dx, dz, r, h] of [[0, 1, 6.5, 3.4], [-2.6, -2, 4.5, 2.6], [2.8, -1.5, 4.8, 2.8], [0.5, 4.5, 4.2, 1.8], [-1.5, 3.5, 3.2, 1.5]]) { const m = sph(r, pebM, pass, 18); m.position.set(5.2 + dx, endY - 0.2, RAMP_END + dz); m.scale.set(1, h / r, 0.95); }
  for (let i = 0; i < 5; i++) { const b = cyl(0.45, 0.45, 1.1, toon("barrel", { color: i % 2 ? "#ffd21a" : "#f0f0ea" }), 12, pass); b.position.set(1.6 + i * 1.8, endY + 2.3, RAMP_END - 4.5); }
  // cliffs behind the ramp end and the canyon wall on the left of the highway
  const capM = toon("mesaCap", { color: "#e8a070" });
  const cliff = (x, z, w, d, h, m, yb = 0) => { const k = Math.abs(Math.sin(x * 0.37 + z * 0.11));
    frustum([x, z], [w, d], yb - 2, [x + 1.5, z + 2], [w * 0.82, d * 0.8], yb + h * 0.55, m, [10, 10], pass);
    frustum([x + 1.5, z + 2], [w * 0.7, d * 0.68], yb + h * 0.55, [x + 2 + k * 3, z + 1], [w * (0.5 + 0.12 * k), d * 0.5], yb + h * 0.97, m === rockA ? rockB : rockA, [10, 10], pass);
    frustum([x + 2 + k * 3, z + 1], [w * (0.52 + 0.12 * k), d * 0.52], yb + h * 0.97, [x + 2 + k * 3, z + 1], [w * (0.5 + 0.12 * k), d * 0.5], yb + h * 1.02, capM, [10, 10], pass); };
  cliff(10, RAMP_END - 40, 90, 50, 60, rockA, endY); cliff(-40, RAMP_END - 30, 70, 60, 46, rockB, endY - 6); cliff(60, RAMP_END - 30, 60, 60, 70, rockB, endY);
  for (let z = Z1; z > BEND - 20; z -= 70) { const k = Math.abs(Math.sin(z * 0.13)); cliff(-36 - k * 14, z, 18 + k * 10, 50, 10 + k * 16, k > 0.5 ? rockA : rockB, 0); }
  // right side: sloping desert with mesas
  for (const [x, z, w, h] of [[60, 200, 60, 30], [90, -40, 80, 44], [70, -300, 50, 26], [130, -200, 90, 60], [-120, -700, 100, 80], [-200, -400, 120, 90]]) cliff(x, z, w, w * 0.8, h, rockA, -4);
  // pines (cones) scattered
  const pines = [];
  const pine = (x, z, s) => { const g = grp(x, 0, z, pass); g.scale.setScalar(s); cyl(0.18, 0.26, 1.6, trunkM, 6, g).position.y = 0.8;
    const m = pineM[pines.length % 3]; for (let i = 0; i < 3; i++) { const c = add(new THREE.Mesh(new THREE.ConeGeometry(1.8 - i * 0.45, 2.4, 9), m), g); c.position.y = 2.0 + i * 1.3; } pines.push(g); return g; };
  for (const [x, z, s] of [[12, 120, 1.4], [16, 100, 1.1], [11, 30, 1.6], [18, 10, 1.2], [14, -80, 1.5], [22, -110, 1.3], [13, -200, 1.6], [20, -260, 1.2], [15, -330, 1.4],
    [13, -420, 1.5], [19, -440, 1.2], [24, -470, 1.6], [16, -600, 1.5], [19, -640, 1.2], [-8, 60, 1.0], [-9, -140, 1.2], [-10, -300, 1.0], [2, -560, 1.4], [-6, -600, 1.6], [-14, -580, 1.3], [26, -480, 1.6]]) pine(x, z, s);
  // far snowy peaks (world coords, low)
  for (let i = 0; i < 9; i++) { const x = -900 + i * 230, z = -1700 - (i % 3) * 200, h = 380 + (i % 4) * 110;
    const m = add(new THREE.Mesh(new THREE.ConeGeometry(300 + (i % 3) * 60, h, 7), i % 2 ? mtnM : mtnM2), scene); m.position.set(x, -150 + h / 2, z); m.castShadow = false;
    const s = add(new THREE.Mesh(new THREE.ConeGeometry((300 + (i % 3) * 60) * 0.3, h * 0.3, 7), snowM), scene); s.position.set(x, -150 + h * 0.85 + 1, z); s.castShadow = false; }
  for (let i = 0; i < 6; i++) { const m = add(new THREE.Mesh(new THREE.ConeGeometry(260, 300, 7), mtnM2), scene); m.position.set(-1100 + i * 450, -130, 900 + (i % 2) * 300); m.castShadow = false; }

  // ================= TRUCK =================
  const truck = grp(0, 0, 0, pass); truck.rotation.order = "YXZ";
  const blueM = toon("tBlue", { color: "#1f6ad8" }), blueD = toon("tBlueD", { color: "#164a9a" }), chromeM = toon("tChrome", { color: "#e4e8f0" }), glassM = toon("tGlass", { color: "#24344e" });
  const tyreM = toon("tTyre", { color: "#1e1c22" }), rimM = toon("tRim", { color: "#d8dce4" }), deckM = toon("tDeck", { map: P.wood("deck", "#8a5a34") });
  const drumM = toon("tDrum", { color: "#3a3640", emissive: 0x000000 });
  // tractor: hood (front z 0..2.6), cab (2.6..4.6), sleeper (4.6..5.6), chassis
  box(blueM, truck, [2.3, 1.3, 2.5], [0, 1.45, 1.3]); box(toon("tGrill", { map: grillTex }), truck, [1.5, 1.2, 0.06], [0, 1.45, 0.03]);
  box(chromeM, truck, [2.5, 0.35, 0.3], [0, 0.72, 0.1]);
  for (const s of [-1, 1]) { const hl = sph(0.17, toon("tHL", { color: "#fff8d0", emissive: 0x806a30 }), truck, 10); hl.position.set(s * 0.85, 1.55, -0.02); hl.scale.z = 0.4;
    const fender = box(blueD, truck, [0.4, 0.25, 1.4], [s * 1.12, 1.15, 1.3]); }
  // cab with a window opening on both sides
  box(blueM, truck, [2.4, 1.0, 2.0], [0, 1.6, 3.6]); box(blueM, truck, [2.4, 0.35, 2.0], [0, 3.1, 3.6]);
  box(blueM, truck, [2.4, 1.25, 0.25], [0, 2.45, 4.5]); box(blueM, truck, [0.12, 1.25, 0.2], [-1.15, 2.45, 2.7]); box(blueM, truck, [0.12, 1.25, 0.2], [1.15, 2.45, 2.7]);
  box(glassM, truck, [2.25, 1.15, 0.06], [0, 2.45, 2.62], [-0.12, 0, 0]);
  box(blueM, truck, [2.4, 2.6, 1.1], [0, 2.1, 5.15]); box(chromeM, truck, [0.18, 2.6, 0.18], [1.32, 2.6, 4.75]); // exhaust stack
  box(darkM, truck, [1.6, 0.4, 6.8], [0, 0.85, 3.6]);
  const stackTop = [1.32, 3.95, 4.75];
  // trailer
  const trailer = grp(0, 0, 0, truck);
  box(deckM, trailer, [2.5, 0.25, 13.4], [0, 1.45, 13.0]); box(darkM, trailer, [1.6, 0.4, 12.8], [0, 1.15, 13.0]); box(blueD, trailer, [2.52, 0.2, 13.4], [0, 1.27, 13.0]);
  box(darkM, trailer, [2.5, 2.2, 0.15], [0, 2.6, 6.4]); // headboard
  for (let z = 7.5; z < 19.5; z += 2.4) for (const s of [-1, 1]) box(darkM, trailer, [0.1, 1.2, 0.1], [s * 1.22, 2.15, z]);
  const logs = grp(0, 0, 0, trailer), logM = toon("logM", { color: "#9a6a3e" }), logEnd = toon("logEnd", { color: "#e8c890" });
  for (const [x, y] of [[-0.78, 1.95], [0, 1.95], [0.78, 1.95], [-0.39, 2.62], [0.39, 2.62], [0, 3.3]]) { const l = cyl(0.38, 0.38, 12.6, logM, 12, logs); l.rotation.x = Math.PI / 2; l.position.set(x, y, 13.0);
    for (const ez of [6.7, 19.3]) { const e = cyl(0.36, 0.36, 0.04, logEnd, 12, logs); e.rotation.x = Math.PI / 2; e.position.set(x, y, ez); } }
  for (const z of [9, 13, 17]) { const st = box(toon("strap", { color: "#ffd21a" }), logs, [2.7, 0.06, 0.12], [0, 3.72, z]); }
  // wheels with brake drums (glow)
  const wheelGs = [];
  for (const w of WHEELS) { const g = grp(w[0], w[1], w[2], truck); const t = cyl(0.52, 0.52, 0.42, tyreM, 18, g); t.rotation.z = Math.PI / 2;
    const r = cyl(0.3, 0.3, 0.44, rimM, 14, g); r.rotation.z = Math.PI / 2; const d = cyl(0.2, 0.2, 0.46, drumM, 12, g); d.rotation.z = Math.PI / 2;
    for (let i = 0; i < 5; i++) { const n = box(darkM, g, [0.47, 0.05, 0.05], [0, 0.24 * Math.cos(i * 1.256), 0.24 * Math.sin(i * 1.256)]); }
    wheelGs.push(g); }
  for (const z of [17.85]) box(darkM, truck, [2.2, 0.3, 2.4], [0, 0.95, z]);

  // ================= BULLDOZER =================
  const doz = grp(5.2, 0, -600, pass); doz.rotation.order = "YXZ";
  const dyM = toon("dozY", { color: "#ffb81a" }), dyD = toon("dozYD", { color: "#d8901a" });
  for (const s of [-1, 1]) { box(darkM, doz, [0.7, 0.9, 4.2], [s * 1.35, 0.45, 0]); for (let k = -1.8; k <= 1.8; k += 0.45) box(toon("dozTr", { color: "#3a3842" }), doz, [0.74, 0.12, 0.2], [s * 1.35, 0.92, k]); }
  box(dyM, doz, [2.0, 1.2, 3.4], [0, 1.4, 0.2]); box(dyM, doz, [1.8, 0.9, 1.6], [0, 1.25, -1.4]);
  // cab cage
  for (const [x, z] of [[-0.85, 0.3], [0.85, 0.3], [-0.85, 1.8], [0.85, 1.8]]) box(darkM, doz, [0.12, 1.4, 0.12], [x, 2.7, z]);
  box(dyM, doz, [2.0, 0.18, 1.8], [0, 3.45, 1.05]); box(glassM, doz, [1.6, 1.0, 0.04], [0, 2.7, 0.3]);
  box(darkM, doz, [0.16, 1.2, 0.16], [0.6, 2.4, -1.3]); const dozStack = [0.6, 3.0, -1.3];
  // blade on arms (front = -z)
  const blade = grp(0, 0, -2.9, doz); box(dyD, blade, [3.8, 1.5, 0.25], [0, 0.85, 0], [0.18, 0, 0]); box(steelM, blade, [3.8, 0.15, 0.3], [0, 0.12, -0.08]);
  for (const s of [-1, 1]) beam([s * 1.2, 0.9, -2.8], [s * 1.2, 1.1, -0.3], 0.18, dyD, doz);
  const wave = grp(0, 0, -3.7, doz); { for (const [x, r, h] of [[0, 1.3, 1.0], [-1.2, 1.0, 0.8], [1.2, 1.05, 0.85], [-0.5, 0.8, 1.2], [0.7, 0.8, 1.15]]) { const m = sph(r, pebM, wave, 14); m.position.set(x, 0.1, -0.2); m.scale.set(1, h / r * 0.9, 0.75); } }
  const driverSeat = [0, 2.35, 1.0];

  // ================= TOW TRUCK =================
  const tow = grp(SVX, 0, -540, pass); tow.rotation.order = "XYZ";
  const redM = toon("towR", { color: "#d8302a" });
  box(redM, tow, [2.2, 1.2, 2.2], [0, 1.4, -1.2]); box(redM, tow, [2.2, 1.1, 1.8], [0, 2.4, 0.4]); box(glassM, tow, [2.0, 0.6, 0.05], [0, 2.6, -0.52]);
  box(darkM, tow, [1.6, 0.4, 7], [0, 0.85, 1.6]); box(steelM, tow, [2.2, 0.8, 3.4], [0, 1.4, 3.4]);
  const lights = sph(0.18, toon("towL", { color: "#ffb21a", emissive: 0x804000 }), tow, 8); lights.position.set(0, 3.05, 0.4);
  const boom = grp(0, 1.9, 4.6, tow); box(toon("towBoom", { color: "#f0f0ea" }), boom, [0.4, 0.4, 3.2], [0, 0, 1.5]); boom.rotation.x = -0.55;
  for (const z of [-1.2, 2.4, 3.8]) for (const s of [-1, 1]) { const t = cyl(0.48, 0.48, 0.38, tyreM, 16, tow); t.rotation.z = Math.PI / 2; t.position.set(s * 1.05, 0.48, z); }
  const cable = add(new THREE.Mesh(BOX, darkM), pass);

  // ================= BEACH =================
  const beach = grp(BX);
  { const s = tbox(200, 1, 200, toon("sandM", { map: P.ctex("sandB", 256, 256, (g, r, W, H) => { g.fillStyle = "#f2d49a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 900; k++) { g.fillStyle = r() < 0.5 ? "#e6c486" : "#fae4b4"; g.fillRect(r() * W, r() * H, 3, 2); } }) }), [4, 4], beach); s.position.set(0, -0.5, 60); s.castShadow = false;
    const w = tbox(600, 0.4, 300, toon("seaM", { map: P.water(), color: "#4ac0e0" }), [8, 8], beach); w.position.set(0, -0.35, -190); w.castShadow = false;
    const foam = tbox(600, 0.1, 2.5, whiteM, [4, 4], beach); foam.position.set(0, -0.12, -40); }
  const umb = grp(-3.2, 0, -6, beach); { cyl(0.05, 0.05, 2.6, whiteM, 6, umb).position.y = 1.3;
    const c = add(new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.6, 12, 1, true), toon("umbM", { map: P.ctex("umbS", 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#ff4a7a"; g.fillRect(i * 32, 0, 32, 64); } }), side: THREE.DoubleSide })), umb); c.position.y = 2.7; }
  const towel = box(toon("towel", { color: "#2ab0a0" }), beach, [1.0, 0.03, 1.9], [-2.0, 0.02, -4]);
  const ball = sph(0.3, toon("bball", { color: "#ffd21a" }), beach, 12); ball.position.set(3.0, 0.3, -9);
  for (let i = 0; i < 4; i++) { const p = add(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 6), toon("sandcastle", { color: "#e8c486" })), beach); p.position.set(2.4 + (i % 2) * 0.6, 0.3, -3 - Math.floor(i / 2) * 0.6); }

  // ================= CAB INTERIOR =================
  const cab = grp(CBX);
  box(toon("cabFloor", { color: "#3a3842" }), cab, [3, 0.1, 3], [0, 0, 0]); box(toon("cabWall", { color: "#2a5aa8" }), cab, [3, 2.5, 0.1], [0, 1.2, -1.2]);
  box(toon("dash", { color: "#2e2c36" }), cab, [3, 0.8, 0.9], [0, 1.4, -0.9]); box(toon("cabSide", { color: "#1f4a90" }), cab, [0.1, 2.5, 3], [-1.0, 1.2, 0]); box(toon("cabSeat", { color: "#5a3a2a" }), cab, [1.2, 0.5, 0.8], [0.3, 0.6, 0.9]);
  const pedalG = grp(0.25, 0.25, -0.6, cab); box(toon("pedal", { color: "#9aa0aa" }), pedalG, [0.24, 0.05, 0.36], [0, 0, 0.12]); box(darkM, pedalG, [0.05, 0.3, 0.05], [0, -0.12, -0.02]);
  box(toon("pedal2", { color: "#9aa0aa" }), cab, [0.18, 0.05, 0.3], [-0.25, 0.28, -0.5], [0.5, 0, 0]);
  const dial = grp(0, 1.55, -0.43, cab); { const f = add(new THREE.Mesh(new THREE.CircleGeometry(0.34, 40), toon("dialM", { map: dialTex })), dial); f.position.z = 0.04; const rim = add(new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 8, 40), chromeM), dial); rim.position.z = 0.04; }
  const needle = grp(0, 0, 0.06, dial); box(toon("needle", { color: "#ff3a2a", emissive: 0x401010 }), needle, [0.025, 0.28, 0.01], [0, 0.12, 0]); sph(0.04, darkM, needle, 8);

  return {
    update(st, f, shot) {
      const set = shot.set; pass.visible = set === "pass"; beach.visible = set === "beach"; cab.visible = set === "cab";
      const T = st.truck; truck.visible = !!(T && T.vis);
      if (T && T.vis) { truck.position.set(T.x, T.y, T.z); truck.rotation.set(T.pitch || 0, T.yaw || 0, 0); logs.visible = !!T.load;
        trailer.position.y = T.load ? -0.08 * (T.squat ?? 1) : 0;
        const spin = (T.dist || 0) / 0.52; wheelGs.forEach((g) => (g.rotation.x = -spin));
        const gl = T.glow || 0; drumM.color.setRGB(0.23 + 0.77 * gl, 0.21 + 0.25 * gl * gl, 0.25 - 0.2 * gl); drumM.emissive.setRGB(0.9 * gl, 0.25 * gl * gl, 0); }
      const D = st.doz; doz.visible = !!(D && D.vis); if (D) { doz.position.set(5.2, rampY(D.z) + 0.02, D.z); doz.rotation.set(Math.atan(RS) * (D.z < BEND ? 1 : 0), 0, 0); wave.visible = !!D.wave;
        wave.scale.set(1, 0.85 + 0.15 * Math.sin(f * 0.3), 1); }
      const W = st.tow; tow.visible = cable.visible = !!(W && W.vis);
      if (W && W.vis && T) { tow.position.set(SVX, rampY(W.z) + 0.02, W.z); tow.rotation.set(Math.atan(RS), Math.PI, 0);
        const tip = new THREE.Vector3(0, 0, 3.1).applyEuler(boom.rotation).add(boom.position); tip.applyEuler(tow.rotation).add(tow.position);
        const rear = truckLocal(T, [0.6, 1.1, 19.6]); const A = tip, B = V(rear), d = B.clone().sub(A); cable.position.copy(A.clone().add(B).multiplyScalar(0.5));
        cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); cable.scale.set(0.06, 0.06, d.length()); lights.material.emissive.setRGB(0.6 + 0.4 * Math.sin(f * 0.6), 0.3, 0); }
      pedalG.rotation.x = -0.45 + 0.4 * (st.pedal ?? 0);
      const v = st.speed ?? 50; needle.rotation.z = -(((-225 + v * 2.7) + 90) * Math.PI / 180);
      pines.forEach((g, i) => (g.rotation.z = 0.01 * Math.sin(f * 0.04 + i)));
    },
    stackTop, dozStack, driverSeat,
  };
}
