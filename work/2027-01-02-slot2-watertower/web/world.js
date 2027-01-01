// "She Pumped Her Town's Water Into the Sky" world. Sets:
//  town (origin): a river along z (x -14..14). HER town on the west bank (x < -14): the silver water tower (ball r = BR on 8 splayed legs,
//    braces, riser pipe, ladder, catwalk, turquoise band), a cutaway twin of the ball (back half + water cap + cut faces) for the inside
//    shots, her little pump house + blue pump, a clock tower, coral/teal houses. HIS town on the east bank (x > 14): red brick pump
//    station with three big pumps (spinning flywheels), a pressure gauge, a control panel, houses along a street with a hydrant,
//    power poles. Stars + moon at night.
//  bath (x = BX): tiled bathroom, shower head, sink + tap, mirror; tile colour swaps his (mint) / hers (coral).
//  cooler (x = QX): office corner with a water cooler (blue bottle on top), an unplugged cable on the floor.
//  dio (x = DX): cutaway diorama: small tower, riser, pipe under the street, three cut houses with taps; flowing water in the pipes.
export const CHIMS = [];
export const TX = -36, TZ = 0, BY = 31, BR = 7;            // tower ball centre
export const PHX = 30, PHZ = -8;                           // his pump station
export const PUMPS = [[22.5, -15], [22.5, -8], [22.5, -1]];  // his pumps (x, z)
export const GX = 20.6, GZ = 4.2;                          // his gauge
export const HYX = 36, HYZ = 12.8;                          // hydrant
export const HPX = -24, HPZ = 12;                           // her pump
export const CTX = -52, CTZ = -12;                         // clock tower
export const BX = 3000, QX = 4000, DX = 5000;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, R } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (mat, parent, s, p, r) => { const m = add(new THREE.Mesh(BOX, mat), parent); m.scale.set(...s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const rod = (mat, parent, a, b, r = 0.2, seg = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const m = add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), mat), parent); m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };

  // ---------- painters ----------
  const grassT = P.ctex("wtGrass", 256, 256, (g, r, W, H) => { g.fillStyle = "#5aa845"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1600; i++) { g.fillStyle = r() < 0.5 ? "#4e9a3c" : "#6ab852"; g.fillRect(r() * W, r() * H, 2, 6); } });
  const waterT = P.ctex("wtRiver", 256, 256, (g, r, W, H) => { g.fillStyle = "#2a7ac0"; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { g.fillStyle = r() < 0.5 ? "#4a9ad8" : "#7cc0f0"; g.fillRect(r() * W, r() * H, 18 + r() * 30, 3); } });
  const stoneT = P.ctex("wtStone", 256, 128, (g, r, W, H) => { g.fillStyle = "#a89c8a"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) for (let x = (y / 32) % 2 ? 0 : 24; x < W; x += 48) { g.fillStyle = P.jit(r, "#b0a490", 0.14); g.fillRect(x + 2, y + 2, 44, 28); } });
  const brickT = P.ctex("wtBrick", 256, 256, (g, r, W, H) => { g.fillStyle = "#7a2a22"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 ? 0 : 16; x < W; x += 32) { g.fillStyle = P.jit(r, "#b8443a", 0.12); g.fillRect(x + 1, y + 1, 30, 14); } });
  const steelT = P.ctex("wtBall", 512, 256, (g, r, W, H) => { g.fillStyle = "#dfe5ee"; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 32) { g.fillStyle = "#b8c0cc"; g.fillRect(x, 0, 2, H); } for (let y = 0; y < H; y += 32) { g.fillStyle = "#b8c0cc"; g.fillRect(0, y, W, 2); }
    g.fillStyle = "#1ab8b0"; g.fillRect(0, H * 0.44, W, H * 0.12); g.fillStyle = "#ffffff"; g.fillRect(0, H * 0.43, W, 3); g.fillRect(0, H * 0.56, W, 3);
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(r() * W, r() * H * 0.4, 20, 2); } }, { repeat: false });
  const roadT = P.ctex("wtRoad", 256, 256, (g, r, W, H) => { g.fillStyle = "#6a6c74"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1000; i++) { g.fillStyle = r() < 0.5 ? "#767880" : "#5e6068"; g.fillRect(r() * W, r() * H, 2, 2); } });
  const tileHis = P.ctex("tileHis", 256, 256, (g, r, W, H) => { g.fillStyle = "#9ee0c8"; g.fillRect(0, 0, W, H); g.fillStyle = "#5aa890"; for (let i = 0; i < W; i += 32) { g.fillRect(i, 0, 3, H); g.fillRect(0, i, W, 3); } });
  const tileHer = P.ctex("tileHer", 256, 256, (g, r, W, H) => { g.fillStyle = "#ffb09a"; g.fillRect(0, 0, W, H); g.fillStyle = "#d8786a"; for (let i = 0; i < W; i += 32) { g.fillRect(i, 0, 3, H); g.fillRect(0, i, W, 3); } });
  const floorT = P.ctex("wtFloor", 256, 256, (g, r, W, H) => { for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) { g.fillStyle = (x + y) % 128 ? "#f4f0e8" : "#3a4a6a"; g.fillRect(x, y, 64, 64); } });
  const officeT = P.ctex("wtOffice", 256, 256, (g, r, W, H) => { g.fillStyle = "#f2e6c8"; g.fillRect(0, 0, W, H); g.fillStyle = "#e6d8b4"; for (let x = 0; x < W; x += 24) g.fillRect(x, 0, 3, H); });
  const carpetT = P.ctex("wtCarpet", 256, 256, (g, r, W, H) => { g.fillStyle = "#4a5a8a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "#566698" : "#3e4e7e"; g.fillRect(r() * W, r() * H, 3, 3); } });
  const earthT = P.ctex("wtEarth", 256, 256, (g, r, W, H) => { g.fillStyle = "#8a5a36"; g.fillRect(0, 0, W, H); for (let i = 0; i < 120; i++) { g.fillStyle = r() < 0.5 ? "#a06a40" : "#6e4628"; g.beginPath(); g.arc(r() * W, r() * H, 3 + r() * 7, 0, 7); g.fill(); } });
  const mkFlow = (key) => { const t = P.ctex(key, 64, 64, (g, r, W, H) => { g.fillStyle = "#1a78d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#8ad8ff"; g.fillRect(8, 6, 20, 20); g.fillRect(40, 38, 18, 18); g.fillStyle = "#ffffff"; g.fillRect(14, 12, 6, 6); }); return t; };
  const flowD = mkFlow("flowD"), flowR = mkFlow("flowR"), flowU = mkFlow("flowU");
  const gaugeT = P.ctex("wtGauge", 256, 256, (g, r, W, H) => { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#1a1a22"; g.stroke();
    const arcC = (a0, a1, c) => { g.strokeStyle = c; g.lineWidth = 22; g.beginPath(); g.arc(128, 128, 92, a0, a1); g.stroke(); };
    arcC(Math.PI * 0.75, Math.PI * 1.25, "#e0362a"); arcC(Math.PI * 1.25, Math.PI * 1.75, "#ffc21a"); arcC(Math.PI * 1.75, Math.PI * 2.25, "#2aa84a");
    g.fillStyle = "#1a1a22"; for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i * Math.PI * 0.15; g.fillRect(128 + Math.cos(a) * 66 - 3, 128 + Math.sin(a) * 66 - 3, 6, 6); }
    g.font = "bold 30px Arial"; g.textAlign = "center"; g.fillText("PSI", 128, 196); }, { repeat: false });
  const clockT = P.ctex("wtClock", 256, 256, (g, r, W, H) => { g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = "#2a2230"; g.stroke();
    g.fillStyle = "#2a2230"; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.save(); g.translate(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); g.rotate(a); g.fillRect(-5, -14, 10, 28); g.restore(); } }, { repeat: false });
  const signT = (key, s, bg, fg, w = 512, h = 128) => P.ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = fg; g.font = `bold ${Math.round(h * 0.5)}px Arial Black, Arial`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, w / 2, h / 2 + 4); }, { repeat: false });

  const grassM = toon("wtGrassM", { map: grassT }), waterM = toon("wtWaterM", { map: waterT, ink: false }), stoneM = toon("wtStoneM", { map: stoneT }), brickM = toon("wtBrickM", { map: brickT });
  const ballM = toon("wtBallM", { map: steelT }), legM = toon("wtLeg", { color: "#a8b2c2" }), innerM = toon("wtInner", { color: "#c8d0dc", side: THREE.BackSide }), darkM = toon("wtDark", { color: "#2a2a34" });
  const waterIn = toon("wtWaterIn", { color: "#2a8ae0", emissive: 0x06243a, side: THREE.DoubleSide }), waterTop = toon("wtWaterTop", { color: "#6ac8ff", emissive: 0x103a5a, side: THREE.DoubleSide, ink: false });
  const pumpBlue = toon("wtPumpB", { color: "#2a6ad8" }), pumpGrey = toon("wtPumpG", { color: "#9aa2b0" }), redM = toon("wtRed", { color: "#d8302a" }), yelM = toon("wtYel", { color: "#ffc21a" });
  const roadM = toon("wtRoadM", { map: roadT }), whiteM = toon("wtWhite", { color: "#f6f6f2" }), woodM = toon("wtWood", { color: "#7a5230" }), chromeM = toon("wtChrome", { color: "#e4e8f0" });
  const lampM = toon("wtLamp", { color: "#ffe0a0", emissive: 0xa07020 });

  // ================= TOWN =================
  const town = grp(0, 0, 0);
  { const g = tbox(120, 1, 260, grassM, [6, 6], town); g.position.set(-74, -0.5, 0); g.castShadow = false;
    const g2 = tbox(120, 1, 260, grassM, [6, 6], town); g2.position.set(74, -0.5, 0); g2.castShadow = false;
    const w = tbox(28, 0.2, 260, waterM, [14, 14], town); w.position.set(0, -1.1, 0); w.castShadow = false; waterT.wrapS = waterT.wrapT = THREE.RepeatWrapping;
    const bed = tbox(28, 0.5, 260, toon("wtBed", { color: "#1a4a7a" }), [8, 8], town); bed.position.set(0, -1.6, 0);
    for (const x of [-14.3, 14.3]) { const s = tbox(0.8, 1.6, 260, stoneM, [2, 1.6], town); s.position.set(x, -0.5, 0); } }
  api.hills(0, 0, 26, 900);
  // trees
  for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, x = side * (18 + R() * 60), z = -110 + R() * 220;
    if (Math.abs(x - TX) < 12 && Math.abs(z - TZ) < 12) continue; if (side > 0 && Math.abs(z - 17) < 8) continue; if (side > 0 && x < 34 && z > -22 && z < 8) continue;
    api.tree(x, z, 0.8 + R() * 0.5, town); }
  // ---- houses ----
  const winMats = { her: [0, 1, 2].map((i) => toon("wHer" + i, { color: "#2a3450", ink: false })), his: [0, 1, 2].map((i) => toon("wHis" + i, { color: "#2a3450", ink: false })) };
  const house = (x, z, ry, body, roof, side, k) => { const g = grp(x, 0, z, town); g.rotation.y = ry; const w = 6 + (k % 3), d = 5, h = 3.2 + (k % 2) * 2.6;
    box(toon("hb" + body, { color: body }), g, [w, h, d], [0, h / 2, 0]);
    frustum([0, 0], [w + 0.6, d + 0.6], h, [0, 0], [w + 0.6, 0.15], h + 2.2, toon("hr" + roof, { color: roof }), [3, 3], g);
    box(toon("hchim", { color: "#8a5a4a" }), g, [0.6, 1.4, 0.6], [w * 0.28, h + 1.6, 0.9]);
    if (side === "her" && z > 15 && z < 30) CHIMS.push([x + Math.cos(ry) * w * 0.28 + Math.sin(ry) * 0.9, h + 2.3, z - Math.sin(ry) * w * 0.28 + Math.cos(ry) * 0.9]);
    const wm = winMats[side];
    for (const fx of [-w * 0.27, w * 0.27]) for (let fl = 0; fl < (h > 4 ? 2 : 1); fl++) { const m = box(wm[(k + fl + (fx > 0 ? 1 : 0)) % 3], g, [1.0, 1.1, 0.06], [fx, 1.6 + fl * 2.6, d / 2 + 0.03]); m.castShadow = false; }
    box(toon("hdoor", { color: "#4a2a1a" }), g, [0.9, 1.9, 0.08], [0, 0.95, d / 2 + 0.04]); return g; };
  const herCols = [["#ffe6c8", "#e0584a"], ["#cdeee8", "#1a9a94"], ["#fff2a8", "#e0584a"], ["#f4d4e4", "#2a7a9a"]], hisCols = [["#f4e4c8", "#c86a2a"], ["#e4dccc", "#8a3a2a"], ["#d8e4c8", "#c86a2a"], ["#f0d8b8", "#6a4a3a"]];
  const herHouses = [[-20, -24], [-20, -40], [-20, 26], [-20, 40], [-31, 24], [-31, 38], [-44, 22], [-44, 36], [-58, 20], [-58, 34], [-30, -30], [-44, -32], [-62, -4], [-62, 8], [-70, -24], [-20, -56], [-34, -50], [-50, -48]];
  herHouses.forEach(([x, z], i) => house(x, z, Math.PI / 2 * (x < -26 ? (z > 0 ? 0 : 2) : -1) + (x < -26 ? 0 : 0), ...herCols[i % 4], "her", i));
  const hisHouses = [[24, 24], [32, 24], [40, 24], [48, 24], [56, 24], [48, 10], [56, 10], [64, 10], [40, 36], [52, 36], [22, 44], [20, -34], [32, -34], [44, -26], [58, -16], [64, -34]];
  hisHouses.forEach(([x, z], i) => house(x, z, z > 17 ? Math.PI : 0, ...hisCols[i % 4], "his", i));
  // his street + hydrant
  { const s = tbox(60, 0.06, 7, roadM, [4, 4], town); s.position.set(46, 0.02, 17); s.castShadow = false;
    const hy = grp(HYX, 0, HYZ, town); cyl(0.32, 0.36, 1.0, redM, 12, hy).position.y = 0.5; sph(0.34, redM, hy, 10).position.y = 1.02; cyl(0.12, 0.12, 0.16, yelM, 8, hy).position.y = 1.38;
    const n = cyl(0.14, 0.14, 0.34, redM, 8, hy); n.rotation.x = Math.PI / 2; n.position.set(0, 0.7, 0.4); const n2 = cyl(0.11, 0.11, 0.3, redM, 8, hy); n2.rotation.z = Math.PI / 2; n2.position.set(0.38, 0.7, 0); }
  // power poles along both banks
  const poles = [], WIRES = [];
  for (const [x, z] of [[18, -30], [18, 6], [18, 24], [-18, -30], [-18, -12], [-18, 6], [-18, 24]]) { const p = grp(x, 0, z, town); cyl(0.16, 0.2, 9, woodM, 8, p).position.y = 4.5; box(woodM, p, [2.4, 0.2, 0.2], [0, 8.4, 0]); poles.push(p); }
  for (const x of [18, -18]) for (const dx of [-1, 1]) { const w = rod(darkM, town, [x + dx, 8.55, -30], [x + dx, 8.55, 24], 0.03, 4); w.castShadow = false; if (x < 0) WIRES.push(w); }

  // ---- HER water tower ----
  const tower = grp(TX, 0, TZ, town);
  const legs = 8, rTop = 4.6, rBot = 8.2, yTop = BY - 3.2;
  for (let i = 0; i < legs; i++) { const a = i / legs * Math.PI * 2; rod(legM, tower, [Math.cos(a) * rBot, 0, Math.sin(a) * rBot], [Math.cos(a) * rTop, yTop, Math.sin(a) * rTop], 0.38, 10);
    box(toon("wtFoot", { color: "#b0aca4" }), tower, [1.4, 0.6, 1.4], [Math.cos(a) * rBot, 0.3, Math.sin(a) * rBot]); }
  for (const yb of [7, 14.5, 21.5]) { const k = yb / yTop, rr = rBot + (rTop - rBot) * k; const t = add(new THREE.Mesh(new THREE.TorusGeometry(rr, 0.16, 6, 32), legM), tower); t.rotation.x = Math.PI / 2; t.position.y = yb;
    for (let i = 0; i < legs; i++) { const a0 = i / legs * Math.PI * 2, a1 = (i + 1) / legs * Math.PI * 2, y0 = yb - 7 < 0 ? 0.6 : yb - 7.2, k0 = y0 / yTop, r0 = rBot + (rTop - rBot) * k0;
      rod(legM, tower, [Math.cos(a0) * r0, y0, Math.sin(a0) * r0], [Math.cos(a1) * rr, yb, Math.sin(a1) * rr], 0.08, 4); } }
  const riser = cyl(1.1, 1.1, BY - BR + 1, pumpGrey, 16, tower); riser.position.y = (BY - BR + 1) / 2;
  // ladder on the +x/+z leg
  { const a = Math.PI / 4, lx = (t) => Math.cos(a) * (rBot + (rTop - rBot) * t) + 0.6, lz = (t) => Math.sin(a) * (rBot + (rTop - rBot) * t) + 0.6;
    for (const o of [-0.35, 0.35]) rod(yelM, tower, [lx(0) + o * 0.7, 0, lz(0) - o * 0.7], [lx(1) + o * 0.7, yTop, lz(1) - o * 0.7], 0.06, 4);
    for (let i = 1; i < 28; i++) { const t = i / 28; rod(yelM, tower, [lx(t) - 0.25, t * yTop, lz(t) + 0.25], [lx(t) + 0.25, t * yTop, lz(t) - 0.25], 0.05, 4); } }
  const ballG = grp(0, BY, 0, tower);
  const ball = add(new THREE.Mesh(new THREE.SphereGeometry(BR, 40, 28), ballM), ballG);
  const walk = add(new THREE.Mesh(new THREE.TorusGeometry(BR + 0.9, 0.12, 6, 48), yelM), ballG); walk.rotation.x = Math.PI / 2; walk.position.y = -0.6;
  { const deck = add(new THREE.Mesh(new THREE.RingGeometry(BR - 0.3, BR + 0.95, 48), toon("wtDeck", { color: "#4a5262", side: THREE.DoubleSide })), ballG); deck.rotation.x = -Math.PI / 2; deck.position.y = -1.6;
    for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; box(yelM, ballG, [0.08, 1.0, 0.08], [Math.cos(a) * (BR + 0.9), -1.1, Math.sin(a) * (BR + 0.9)]); } }
  const beacon = sph(0.35, toon("wtBeacon", { color: "#ff3a2a", emissive: 0x801008 }), ballG, 10); beacon.position.y = BR + 0.3; cyl(0.15, 0.15, 0.5, darkM, 6, ballG).position.y = BR;
  // cutaway twin: back half shell, inner face, water cap + cut faces, riser inside
  const cutG = grp(0, BY, 0, tower); cutG.visible = false;
  add(new THREE.Mesh(new THREE.SphereGeometry(BR, 40, 28, Math.PI, Math.PI), ballM), cutG);
  add(new THREE.Mesh(new THREE.SphereGeometry(BR - 0.25, 40, 28, Math.PI, Math.PI), innerM), cutG);
  { const rim = add(new THREE.Mesh(new THREE.RingGeometry(BR - 0.28, BR + 0.02, 64), toon("wtRim", { color: "#f4d02a", side: THREE.DoubleSide })), cutG); rim.position.z = 0.01; }
  const inRiser = cyl(0.7, 0.7, BR + 1.5, pumpGrey, 14, cutG); inRiser.position.set(0, -BR * 0.5 - 0.2, -0.9);
  const wCap = add(new THREE.Mesh(new THREE.BufferGeometry(), waterIn), cutG), wTop = add(new THREE.Mesh(new THREE.BufferGeometry(), waterTop), cutG), wFace = add(new THREE.Mesh(new THREE.BufferGeometry(), waterIn), cutG);
  let lastLvl = null;
  const setLevel = (lv) => { const y = -BR + 0.3 + (2 * BR - 0.6) * clamp(lv); if (lastLvl !== null && Math.abs(lastLvl - y) < 0.01) return; lastLvl = y; const r = BR - 0.3;
    const th = Math.acos(clamp(y / r, -1, 1)); wCap.geometry.dispose(); wCap.geometry = new THREE.SphereGeometry(r, 36, 18, Math.PI, Math.PI, th, Math.PI - th);
    const rad = Math.sqrt(Math.max(0.01, r * r - y * y)); wTop.geometry.dispose(); const c = new THREE.CircleGeometry(rad, 36, 0, Math.PI); c.rotateX(-Math.PI / 2); c.translate(0, y, 0); wTop.geometry = c;
    const sh = new THREE.Shape(); const a0 = -Math.PI / 2 - (Math.PI / 2 - Math.asin(clamp(y / r, -1, 1)));
    sh.absarc(0, 0, r, Math.asin(clamp(y / r, -1, 1)), Math.PI - Math.asin(clamp(y / r, -1, 1)), true); sh.closePath();
    wFace.geometry.dispose(); const fg = new THREE.ShapeGeometry(sh, 24); fg.translate(0, 0, 0.02); wFace.geometry = fg; };
  // her pump house + pump + pipe to the riser
  const hph = grp(HPX - 2, 0, HPZ - 4, town); box(brickM, hph, [5, 3.6, 4], [0, 1.8, 0]); frustum([0, 0], [5.6, 4.6], 3.6, [0, 0], [5.6, 0.2], 5.0, toon("wtHphR", { color: "#1a9a94" }), [3, 3], hph);
  const hpWin = box(toon("wtHpWin", { color: "#ffd890", emissive: 0xa07020, ink: false }), hph, [1.2, 1.0, 0.06], [1.2, 2.2, 2.03]);
  const herPump = grp(HPX, 0, HPZ, town);
  box(toon("wtPad", { color: "#b8b4aa" }), herPump, [3.4, 0.3, 1.8], [0, 0.15, 0]);
  { const mo = cyl(0.55, 0.55, 1.6, pumpBlue, 16, herPump); mo.rotation.z = Math.PI / 2; mo.position.set(0.6, 0.95, 0); for (let i = 0; i < 6; i++) { const f = box(pumpBlue, herPump, [0.06, 1.2, 1.2], [0.1 + i * 0.22, 0.95, 0]); }
    const vo = cyl(0.62, 0.62, 0.5, pumpBlue, 16, herPump); vo.rotation.z = Math.PI / 2; vo.position.set(-0.6, 0.95, 0);
    rod(pumpGrey, herPump, [-0.6, 1.5, 0], [-0.6, 2.2, 0], 0.22); rod(pumpGrey, herPump, [-0.6, 2.2, 0], [TX - HPX + 0.9, 2.2, -HPZ], 0.22); }
  const herLampL = new THREE.PointLight(0xffc880, 0, 26, 1.6); herLampL.position.set(HPX - 1.2, 4.5, HPZ + 3); town.add(herLampL);
  { const lp = grp(HPX - 1.6, 0, HPZ + 2.2, town); cyl(0.08, 0.1, 4.6, darkM, 6, lp).position.y = 2.3; box(lampM, lp, [0.5, 0.3, 0.5], [-0.3, 4.5, 0]); }
  const floodL = new THREE.SpotLight(0xdde8ff, 0, 90, 0.5, 0.6, 1.2); floodL.position.set(TX + 14, 2, TZ + 18); floodL.target.position.set(TX, BY, TZ); town.add(floodL, floodL.target);
  // clock tower
  const clockG = grp(CTX, 0, CTZ, town); box(toon("wtCT", { color: "#e8d8b0" }), clockG, [4.4, 20, 4.4], [0, 10, 0]); frustum([0, 0], [5, 5], 20, [0, 0], [0.3, 0.3], 25, toon("wtCTR", { color: "#1a9a94" }), [3, 3], clockG);
  box(toon("wtCTB", { color: "#c8b890" }), clockG, [5, 0.6, 5], [0, 20, 0]);
  const hands = [];
  for (const [rx, face] of [[0, [0, 16.5, 2.25]], [Math.PI / 2, [2.25, 16.5, 0]]]) { const fg = grp(face[0], face[1], face[2], clockG); fg.rotation.y = rx;
    const disc = add(new THREE.Mesh(new THREE.CircleGeometry(1.8, 32), toon("wtCF", { map: clockT })), fg); disc.position.z = 0.02;
    const hh = grp(0, 0, 0.08, fg), mh = grp(0, 0, 0.12, fg); box(darkM, hh, [0.18, 1.0, 0.05], [0, 0.45, 0]); box(darkM, mh, [0.12, 1.5, 0.05], [0, 0.7, 0]); hands.push([hh, mh]); }
  // stars + moon
  const starG = new THREE.BufferGeometry(), sp = []; for (let i = 0; i < 900; i++) { const a = R() * Math.PI * 2, e = 0.12 + R() * 1.3, r = 1800; sp.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r); }
  starG.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); scene.add(stars);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0xfff4cc, fog: false })); moon.userData.kind = "soft"; moon.position.set(-900, 700, -1000); moon.lookAt(0, 0, 0); scene.add(moon);

  // ---- HIS pump station ----
  const ps = grp(PHX, 0, PHZ, town);
  box(brickM, ps, [10, 7, 14], [0, 3.5, 0]); box(toon("wtPsR", { color: "#5a5a66" }), ps, [10.8, 0.6, 14.8], [0, 7.3, 0]);
  { const s = add(new THREE.Mesh(new THREE.PlaneGeometry(8, 2), toon("wtPsSign", { map: signT("wtPsS", "PUMP STATION", "#f6f2e4", "#8a1a16") })), ps); s.position.set(-5.03, 5.6, 0); s.rotation.y = -Math.PI / 2; }
  const psWins = []; for (const z of [-4.5, 4.5]) { const w = box(toon("wtPsWin", { color: "#ffd890", emissive: 0xa07020, ink: false }), ps, [0.06, 1.6, 2.2], [-5.03, 2.8, z]); psWins.push(w); }
  box(toon("wtPsDoor", { color: "#2a3a4a" }), ps, [0.08, 3, 2.4], [-5.04, 1.5, 0]);
  const chim = cyl(0.6, 0.8, 5, brickM, 10, ps); chim.position.set(2, 9.5, 4);
  const pumps = [];
  for (const [x, z] of PUMPS) { const g = grp(x, 0, z, town); box(toon("wtPad2", { color: "#b8b4aa" }), g, [5, 0.3, 2.4], [0, 0.15, 0]);
    const mo = cyl(0.9, 0.9, 2.6, pumpGrey, 18, g); mo.rotation.z = Math.PI / 2; mo.position.set(0.9, 1.35, 0); for (let i = 0; i < 7; i++) box(pumpGrey, g, [0.08, 1.9, 1.9], [-0.2 + i * 0.36, 1.35, 0]);
    const vo = cyl(1.1, 1.1, 0.8, redM, 18, g); vo.rotation.z = Math.PI / 2; vo.position.set(-1.2, 1.35, 0);
    const fw = grp(-1.75, 1.35, 0, g); const disc = cyl(0.8, 0.8, 0.2, yelM, 18, fw); disc.rotation.z = Math.PI / 2; box(darkM, fw, [0.24, 1.5, 0.22], [-0.02, 0, 0]); box(darkM, fw, [0.24, 0.22, 1.5], [-0.02, 0, 0]);
    rod(pumpGrey, g, [-1.2, 2.4, 0], [-1.2, 3.2, 0], 0.3); rod(pumpGrey, g, [-1.2, 3.2, 0], [3.5, 3.2, 0], 0.3); rod(pumpGrey, g, [3.5, 3.2, 0], [3.5, -0.5, 0], 0.3);
    const lamp = box(toon("wtPL" + x + z, { color: "#2aff6a", emissive: 0x108030 }), g, [0.3, 0.3, 0.3], [0.9, 2.5, 0.9]);
    pumps.push({ g, fw, lamp }); }
  // gauge on a post + control panel
  const gp = grp(GX, 0, GZ, town); cyl(0.1, 0.1, 2.2, darkM, 8, gp).position.y = 1.1;
  const gface = add(new THREE.Mesh(new THREE.CircleGeometry(0.9, 36), toon("wtGF", { map: gaugeT })), gp); gface.position.set(-0.13, 2.6, 0); gface.rotation.y = -Math.PI / 2;
  const grim = add(new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.09, 6, 36), chromeM), gp); grim.position.set(-0.12, 2.6, 0); grim.rotation.y = Math.PI / 2;
  const needle = grp(-0.2, 2.6, 0, gp); needle.rotation.y = -Math.PI / 2; box(redM, needle, [0.08, 0.72, 0.03], [0, 0.32, 0]); sph(0.08, darkM, needle, 8);
  const panel = grp(24.2, 0, 7.2, town); box(toon("wtPan", { color: "#4a5a6a" }), panel, [1.2, 2.2, 2.4], [0, 1.1, 0]);
  const panLamps = []; for (let i = 0; i < 6; i++) panLamps.push(box(toon("wtPanL" + i, { color: i % 3 === 2 ? "#ff5a2a" : "#2aff6a", emissive: i % 3 === 2 ? 0x802010 : 0x108030, ink: false }), panel, [0.06, 0.24, 0.24], [-0.63, 1.5 + Math.floor(i / 3) * 0.45, -0.6 + (i % 3) * 0.6]));
  const hisLampL = new THREE.PointLight(0xffc880, 0, 24, 1.6); hisLampL.position.set(19, 4.5, 12); town.add(hisLampL);
  const yardL = new THREE.PointLight(0xffd8a0, 0, 30, 1.4); yardL.position.set(19.8, 6, -17); town.add(yardL);
  { const lp = grp(19.5, 0, -18, town); cyl(0.08, 0.1, 6, darkM, 6, lp).position.y = 3; box(lampM, lp, [0.5, 0.3, 0.5], [0.3, 6, 0]); }
  rod(darkM, town, [18, 8.5, 6], [25, 6.5, -1], 0.03, 4); box(toon("wtTrafo", { color: "#5a6270" }), town, [0.6, 0.8, 0.5], [25.2, 6.3, -1]);
  { const lp = grp(18.6, 0, 12.5, town); cyl(0.08, 0.1, 4.6, darkM, 6, lp).position.y = 2.3; box(lampM, lp, [0.5, 0.3, 0.5], [0.3, 4.5, 0]); }

  // ================= BATH =================
  const bath = grp(BX, 0, 0);
  const tileMs = { his: toon("wtTileHis", { map: tileHis }), her: toon("wtTileHer", { map: tileHer }) };
  const bWall = tbox(5, 3.2, 0.2, tileMs.his, [0.8, 0.8], bath); bWall.position.set(0, 1.6, -1.6);
  const bSide = tbox(0.2, 3.2, 4, tileMs.his, [0.8, 0.8], bath); bSide.position.set(-2.5, 1.6, 0.2);
  const bSide2 = tbox(0.2, 3.2, 4, tileMs.his, [0.8, 0.8], bath); bSide2.position.set(2.5, 1.6, 0.2);
  { const f = tbox(5, 0.1, 4.4, toon("wtBFloor", { map: floorT }), [1, 1], bath); f.position.set(0, -0.05, 0.4); }
  { const c = tbox(5, 0.1, 4.4, whiteM, [2, 2], bath); c.position.set(0, 3.2, 0.4); }
  // shower (left): tray, pipe, head, curtain rail
  box(whiteM, bath, [1.5, 0.16, 1.4], [-1.65, 0.08, -0.85]);
  rod(chromeM, bath, [-1.65, 0.9, -1.48], [-1.65, 2.35, -1.48], 0.04); rod(chromeM, bath, [-1.65, 2.35, -1.48], [-1.65, 2.35, -1.0], 0.04);
  const head = cyl(0.2, 0.12, 0.1, chromeM, 16, bath); head.position.set(-1.65, 2.3, -0.95);
  rod(chromeM, bath, [-0.9, 2.7, -1.5], [-0.9, 2.7, 0.2], 0.03); box(toon("wtCurt", { color: "#ffe066" }), bath, [0.05, 1.8, 0.5], [-0.9, 1.8, 0.0]);
  // sink (right): pedestal, basin, tap, mirror
  cyl(0.14, 0.2, 0.8, whiteM, 12, bath).position.set(1.1, 0.4, -1.3); box(whiteM, bath, [0.9, 0.2, 0.55], [1.1, 0.88, -1.22]);
  box(toon("wtBasin", { color: "#cfe4ee" }), bath, [0.7, 0.02, 0.4], [1.1, 0.99, -1.2]);
  rod(chromeM, bath, [1.1, 0.98, -1.44], [1.1, 1.22, -1.44], 0.03); rod(chromeM, bath, [1.1, 1.22, -1.44], [1.1, 1.22, -1.26], 0.03);
  box(toon("wtMirror", { color: "#bfe0f0", emissive: 0x203040 }), bath, [0.8, 0.9, 0.04], [1.1, 1.85, -1.48]);
  { const d = grp(0.3, 1.95, -1.45, bath); box(whiteM, d, [0.6, 0.05, 0.16], [0, 0, 0.04]); sph(0.08, yelM, d, 8).position.set(0.1, 0.09, 0.05); }
  box(toon("wtTowel", { color: "#ff6a8a" }), bath, [0.5, 0.7, 0.05], [2.42, 1.4, -0.4], [0, Math.PI / 2, 0]);

  // ================= COOLER =================
  const cool = grp(QX, 0, 0);
  { const w = tbox(5, 3, 0.2, toon("wtOff", { map: officeT }), [1, 1], cool); w.position.set(0, 1.5, -1.2); const w2 = tbox(0.2, 3, 4, toon("wtOff", { map: officeT }), [1, 1], cool); w2.position.set(-2.4, 1.5, 0.8);
    const f = tbox(5, 0.1, 4, toon("wtCarp", { map: carpetT }), [1, 1], cool); f.position.set(0, -0.05, 0.8);
    box(toon("wtPlant", { color: "#3a9a4a" }), cool, [0.5, 0.9, 0.5], [1.6, 0.95, -0.7]); box(toon("wtPot", { color: "#c86a3a" }), cool, [0.45, 0.5, 0.45], [1.6, 0.25, -0.7]);
    box(toon("wtBoard", { color: "#f8f8f0" }), cool, [1.6, 1.0, 0.04], [-1.2, 1.8, -1.08]); box(toon("wtBoardF", { color: "#8a9aaa" }), cool, [1.7, 1.1, 0.02], [-1.2, 1.8, -1.1]); }
  const stand = box(whiteM, cool, [0.42, 1.0, 0.42], [0, 0.5, -0.6]);
  box(toon("wtTray", { color: "#9aa2b0" }), cool, [0.32, 0.05, 0.14], [0, 0.55, -0.35]);
  box(toon("wtTapB", { color: "#3a8ae0" }), cool, [0.08, 0.1, 0.1], [-0.08, 0.86, -0.36]); box(redM, cool, [0.08, 0.1, 0.1], [0.08, 0.86, -0.36]);
  const bottle = cyl(0.24, 0.24, 0.7, toon("wtBottle", { color: "#6ab8ff", emissive: 0x0a2a4a }), 18, cool); bottle.position.set(0, 1.55, -0.6);
  cyl(0.24, 0.1, 0.16, toon("wtBottle", { color: "#6ab8ff" }), 18, cool).position.set(0, 1.12, -0.6); cyl(0.24, 0.24, 0.04, toon("wtBottleR", { color: "#8ac8ff" }), 18, cool).position.set(0, 1.35, -0.6);
  // unplugged cable: from the back of the stand to a plug lying on the carpet, socket on the wall
  { rod(darkM, cool, [0.12, 0.3, -0.82], [0.5, 0.03, -0.7], 0.02, 4); rod(darkM, cool, [0.5, 0.03, -0.7], [0.9, 0.03, -0.3], 0.02, 4);
    box(whiteM, cool, [0.1, 0.07, 0.14], [0.93, 0.04, -0.26], [0, 0.6, 0]); box(chromeM, cool, [0.02, 0.02, 0.06], [0.95, 0.04, -0.17], [0, 0.6, 0]);
    box(whiteM, cool, [0.16, 0.16, 0.03], [1.0, 0.3, -1.09]); box(darkM, cool, [0.03, 0.05, 0.01], [0.97, 0.3, -1.07]); box(darkM, cool, [0.03, 0.05, 0.01], [1.03, 0.3, -1.07]); }

  // ================= DIORAMA =================
  const dio = grp(DX, 0, 0);
  { const e = tbox(11, 2.4, 1.6, toon("wtEarth", { map: earthT }), [1.2, 1.2], dio); e.position.set(0, -1.2, 0); const gr = tbox(11, 0.2, 1.6, grassM, [2, 2], dio); gr.position.set(0, 0.1, 0);
    const bk = tbox(11, 6, 0.1, toon("wtDioBk", { color: "#9ad4ff" }), [4, 4], dio); bk.position.set(0, 3, -0.85);
    const ear = tbox(11, 2.4, 0.1, toon("wtEarthBk", { color: "#5a3a22" }), [4, 4], dio); ear.position.set(0, -1.2, -0.8); }
  const dT = grp(-3.6, 0, 0, dio);
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + Math.PI / 4; rod(legM, dT, [Math.cos(a) * 1.1, 0.2, Math.sin(a) * 0.5], [Math.cos(a) * 0.6, 3.6, Math.sin(a) * 0.3], 0.07); }
  const dBall = add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 28, 20), ballM), dT); dBall.position.y = 4.4;
  const mat = (t) => toon("wtFlow" + t.uuid, { map: t, ink: false });
  const pipeO = toon("wtPipeO", { color: "#8a92a0" });
  const seg = (a, b, tex) => { const m = box(mat(tex), dio, [Math.abs(b[0] - a[0]) + 0.22, Math.abs(b[1] - a[1]) + 0.22, 0.2], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.42]); m.castShadow = false;
    box(pipeO, dio, [Math.abs(b[0] - a[0]) + 0.3, Math.abs(b[1] - a[1]) + 0.3, 0.14], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.3]); };
  flowD.repeat.set(1, 3); flowR.repeat.set(3, 1); flowU.repeat.set(1, 3);
  seg([-3.6, 3.3], [-3.6, -1.4], flowD); seg([-3.6, -1.4], [3.6, -1.4], flowR);
  const dHouses = [];
  [0, 1.8, 3.6].forEach((x, i) => { seg([x, -1.4], [x, 1.0], flowU); const h = grp(x, 0.2, 0, dio);
    box(toon("dh" + i, { color: ["#ffe6c8", "#cdeee8", "#fff2a8"][i] }), h, [1.5, 1.6, 0.1], [0, 0.8, -0.6]); box(toon("dhs" + i, { color: ["#ffe6c8", "#cdeee8", "#fff2a8"][i] }), h, [0.1, 1.6, 1.2], [-0.75, 0.8, -0.05]);
    box(toon("dhs" + i, { color: ["#ffe6c8", "#cdeee8", "#fff2a8"][i] }), h, [0.1, 1.6, 1.2], [0.75, 0.8, -0.05]);
    frustum([0, -0.05], [1.8, 1.3], 1.6, [0, -0.05], [1.8, 0.1], 2.3, toon("dhr" + i, { color: ["#e0584a", "#1a9a94", "#e0584a"][i] }), [1, 1], h);
    rod(chromeM, h, [0, 0.8, 0.5], [0.25, 0.8, 0.5], 0.04); box(whiteM, h, [0.5, 0.1, 0.35], [0.25, 0.25, 0.3]); dHouses.push(h); });

  // ---------- helpers for update ----------
  const spinAng = { v: 0, last: -1 };
  let pumpAng = 0, lastF = null;
  return {
    update(st, f, shot) {
      WIRES.forEach((m) => { m.visible = !(shot && shot.id === "A1"); });
      const set = shot.set; town.visible = set === "town"; bath.visible = set === "bath"; cool.visible = set === "cool"; dio.visible = set === "dio";
      const night = !!st.night; stars.visible = night && set === "town"; moon.visible = night && set === "town";
      herLampL.intensity = night ? 40 : 0; yardL.intensity = night ? 70 : 0; hisLampL.intensity = night ? 40 : 0; floodL.intensity = night ? 160 : 0;
      // windows
      ["her", "his"].forEach((s) => winMats[s].forEach((m, i) => { const on = (st.winOn ?? 0) > i / 3 + 0.01 && !(st.outage && s === "his" && false); m.color.set(on ? "#ffd24a" : night ? "#1a2240" : "#2e3e60"); m.emissive.set(on ? 0xc07000 : 0x000000); }));
      hpWin.material.emissive.set(st.outage ? 0x000000 : 0xa07020); hpWin.material.color.set(st.outage ? "#3a4050" : "#ffd890");
      psWins.forEach((w) => { w.material.emissive.set(st.outage ? 0x000000 : 0xa07020); w.material.color.set(st.outage ? "#3a4050" : "#ffd890"); });
      panLamps.forEach((l, i) => { l.material.emissive.set(st.outage ? 0x000000 : i % 3 === 2 ? 0x802010 : 0x108030); l.material.color.set(st.outage ? "#2a2a30" : i % 3 === 2 ? "#ff5a2a" : "#2aff6a"); });
      // tower cutaway
      const cut = !!st.cut; cutG.visible = cut; { const cp = api.camera.position; cutG.rotation.y = Math.atan2(cp.x - TX, cp.z - TZ); } ball.visible = !cut; walk.visible = true; if (cut) setLevel(st.level ?? 0.5);
      beacon.material.emissive.set(Math.floor(f / 20) % 2 ? 0xff2010 : 0x400404);
      // clock
      const hr = st.clock ?? 0; hands.forEach(([hh, mh]) => { hh.rotation.z = -(hr % 12) / 12 * Math.PI * 2; mh.rotation.z = -(hr % 1) * Math.PI * 2; });
      // his pumps: speed 0..2 (roar = 2)
      const sp = st.pumpSpeed ?? 0; if (lastF === null || f < lastF || f - lastF > 3) pumpAng = f * 0.35 * sp; else pumpAng += (f - lastF) * 0.35 * sp; lastF = f;
      pumps.forEach((p, i) => { p.fw.rotation.x = pumpAng + i; const sh = st.shake ?? 0; p.g.position.y = sh * 0.04 * Math.sin(f * 2.3 + i); p.g.rotation.z = sh * 0.012 * Math.sin(f * 1.9 + i * 2);
        p.lamp.material.emissive.set(st.outage ? 0x000000 : 0x108030); p.lamp.material.color.set(st.outage ? "#2a2a30" : "#2aff6a"); });
      const gv = st.gauge ?? 0.8; needle.rotation.set(0, -Math.PI / 2, 0); needle.rotateZ((0.5 - gv) * 1.5 * Math.PI);
      // her pump hum
      herPump.position.set(HPX + (st.hum ? 0.02 * Math.sin(f * 3.1) : 0), 0, HPZ);
      // bath tiles
      const tm = tileMs[st.tile || "his"]; bWall.material = tm; bSide.material = tm; bSide2.material = tm;
      // flow in the diorama
      const fl = st.flow ?? 0; flowD.offset.y = fl * 0.8; flowR.offset.x = -fl * 0.8; flowU.offset.y = -fl * 0.8;
      waterT.offset.y = f * 0.004;
    },
  };
}
