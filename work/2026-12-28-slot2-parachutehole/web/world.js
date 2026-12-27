// "She Cut a Hole in Her Parachute" world. Sets (far apart):
//  lake (origin): a turquoise lake (r=110) in green hills, sandy shore, a wooden dock from the south shore (end at z=96),
//    a rowing boat tied to it, a boathouse, cottages, pines, sailboats, a launch meadow south of the lake (LF) with the
//    striped hot-air balloon (on the ground or high over the lake), and two real round parachutes:
//    HERS orange/white with an apex vent hole, HIS teal/yellow solid. Each chute = root (canopy centre) > swing (rotation.z
//    pendulum about the canopy) > canopy (scaled for inflate / collapse) + 16 suspension lines to the harness 7 m below.
//  soup insert (x=SX): a kitchen table, a full bowl of soup that slides and sloshes.
// state: hole 0..1 (vent being cut on the ground canopy), groundChute bool, bal [x,y,z], burner 0..1,
//   her/him {c:[x,y,z], th, open 0..1, flat 0..1 (lying collapsed), vis}, bowlX, bowlTilt, slosh.
export const SX = 3000;
export const LF = [0, 0, 150];                 // launch meadow: ground canopy centre
export const BAL_G = [6, 0, 133], BAL_A = [8, 214, 118];
export const DOCK = [0, 0.9, 97];              // dock end, top surface
export const BOAT = [2.7, 0.1, 100.5];
export const SPLASH = [-38, 0, 34];
export const LINE = 7;                         // canopy centre -> harness
/** harness (card soles anchor) world position for a chute centre c and swing angle th */
export const harnessAt = (c, th) => [c[0] + LINE * Math.sin(th), c[1] - LINE * Math.cos(th), c[2]];
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, tree, hills } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const merge = (list) => { const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return out; };
  const V = (a) => new THREE.Vector3(...a);
  const beam = (a, b, t) => { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize());
    return [BOX, new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(t, t, L))]; };
  const meshOf = (list, mat, parent) => add(new THREE.Mesh(merge(list), mat), parent);

  // ---------- painters ----------
  const gores = (key, a, b, n = 16) => P.ctex("gore" + key, 512, 256, (g, r, W, H) => { const w = W / n;
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w, 0, w + 1, H); }
    g.fillStyle = "rgba(30,20,40,0.55)"; for (let i = 0; i < n; i++) g.fillRect(i * w - 1.5, 0, 3, H);
    g.fillRect(0, H - 10, W, 10); for (let y = 40; y < H - 20; y += 52) { g.fillStyle = "rgba(30,20,40,0.18)"; g.fillRect(0, y, W, 2); } }, { repeat: true });
  const balTex = P.ctex("balTex", 512, 256, (g, r, W, H) => { const cols = ["#e8382a", "#f6c21a", "#2a8ad8", "#f6c21a"], n = 16, w = W / n;
    for (let i = 0; i < n; i++) { g.fillStyle = cols[i % 4]; g.fillRect(i * w, 0, w + 1, H); }
    g.fillStyle = "#ffffff"; g.fillRect(0, H * 0.56, W, 16); g.fillStyle = "rgba(30,20,40,0.5)"; for (let i = 0; i < n; i++) g.fillRect(i * w - 1, 0, 2, H); });
  const wicker = P.ctex("wicker", 128, 128, (g, r, W, H) => { g.fillStyle = "#a8743a"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < W; x += 16) { g.fillStyle = P.jit(r, "#c8904a", 0.06); g.fillRect(x + 1, y + 1, 14, 6); g.fillStyle = "#7a4a22"; g.fillRect(x, y + 8, 16, 2); } });
  const plank = P.ctex("plank", 256, 256, (g, r, W, H) => { g.fillStyle = "#5a3a22"; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 32) { g.fillStyle = P.jit(r, "#b8844a", 0.07); g.fillRect(x + 2, 0, 28, H); g.fillStyle = "#4a2a16"; g.fillRect(x + 14, 60 + (x * 7) % 120, 4, 4); } });
  const sand = P.ctex("sandL", 256, 256, (g, r, W, H) => { g.fillStyle = "#f0dca0"; g.fillRect(0, 0, W, H); for (let i = 0; i < 400; i++) { g.fillStyle = P.jit(r, "#e2c88a", 0.08); g.fillRect(r() * W, r() * H, 3, 3); } });
  const waterTex = P.ctex("lakeW", 512, 512, (g, r, W, H) => { g.fillStyle = "#1cb8c0"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, l = 20 + r() * 60; g.fillStyle = r() < 0.5 ? "#5ad8d8" : "#13a0b0"; g.fillRect(x, y, l, 4); }
    for (let i = 0; i < 30; i++) { g.fillStyle = "#c8fff4"; g.fillRect(r() * W, r() * H, 10 + r() * 16, 3); } });
  const tiles = P.ctex("ktiles", 256, 256, (g, r, W, H) => { g.fillStyle = "#c8d8d0"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) for (let x = 0; x < W; x += 32) { g.fillStyle = P.jit(r, "#f2f6ee", 0.03); g.fillRect(x + 2, y + 2, 28, 28); } });
  const check = P.ctex("kcheck", 256, 256, (g) => { g.fillStyle = "#f4f0e8"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#e0463a"; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) g.fillRect(x * 32, y * 32, 32, 32); });

  const grassM = toon("grassL", { map: P.grass("grL", "#6cbc44") }), meadowM = toon("meadowL", { map: P.grass("mdL", "#86cc4e") });
  const sandM = toon("sandM", { map: sand }), waterM = toon("waterL", { map: waterTex }), plankM = toon("plankM", { map: plank });
  const woodM = toon("woodL", { color: "#8a5a34" }), darkM = toon("darkL", { color: "#3a3a46" }), whiteM = toon("whiteL", { color: "#f8f6f0" });
  const herM = toon("herCan", { map: gores("her", "#ff7a1a", "#fff4e6"), side: THREE.DoubleSide }), hisM = toon("hisCan", { map: gores("his", "#18a89e", "#ffd23a"), side: THREE.DoubleSide });
  const lineM = toon("lineL", { color: "#f4f2ec" }), balM = toon("balM", { map: balTex }), wickM = toon("wickM", { map: wicker }), steelM = toon("steelL", { color: "#8a94a4" });
  waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;

  // ================= LAKE =================
  const lake = grp(0);
  const gnd = tbox(2400, 1, 2400, grassM, [8, 8], lake); gnd.position.set(0, -0.5, 0); gnd.castShadow = false;
  const shore = add(new THREE.Mesh(new THREE.CircleGeometry(116, 64), sandM), lake); shore.rotation.x = -Math.PI / 2; shore.position.y = 0.02; shore.castShadow = false;
  const wg = new THREE.CircleGeometry(110, 72); { const uv = wg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 14, uv.getY(i) * 14); }
  const water = add(new THREE.Mesh(wg, waterM), lake); water.rotation.x = -Math.PI / 2; water.position.y = 0.06; water.castShadow = false;
  // meadow (launch field)
  const mead = add(new THREE.Mesh(new THREE.CircleGeometry(30, 40), meadowM), lake); mead.rotation.x = -Math.PI / 2; mead.position.set(LF[0], 0.04, LF[2] + 6); mead.castShadow = false;
  // dock
  { const len = 20, z0 = DOCK[2], d = tbox(3.2, 0.25, len, plankM, [3.2, 3.2], lake); d.position.set(DOCK[0], DOCK[1] - 0.12, z0 + len / 2);
    for (let z = z0 + 0.4; z < z0 + len; z += 3.2) for (const s of [-1, 1]) { const p = cyl(0.14, 0.14, 2.6, woodM, 8, lake); p.position.set(DOCK[0] + s * 1.5, -0.2, z); }
    for (const s of [-1, 1]) { const pst = cyl(0.12, 0.12, 1.0, woodM, 8, lake); pst.position.set(DOCK[0] + s * 1.5, DOCK[1] + 0.4, z0 + 0.3); } }
  // rowing boat (group so it can move), with a little patch on the side
  const boat = grp(BOAT[0], BOAT[1], BOAT[2], lake);
  { const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.45, 0.55, 14, 1, false), toon("boatM", { color: "#e84a4a" })); hull.scale.set(1, 1, 2.6); hull.position.y = 0.2; add(hull, boat);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.4, 0.05, 14), toon("boatIn", { color: "#c8904a" })); inner.scale.set(1, 1, 2.6); inner.position.y = 0.44; add(inner, boat);
    const seat = tbox(1.3, 0.08, 0.35, plankM, [1, 1], boat); seat.position.set(0, 0.42, 0.2);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 6, 20), whiteM); rim.rotation.x = Math.PI / 2; rim.scale.set(1, 2.6, 1); rim.position.y = 0.48; add(rim, boat);
    for (const s of [-1, 1]) { const o = tbox(0.08, 0.06, 2.4, woodM, [1, 1], boat); o.position.set(s * 0.95, 0.45, 0.1); o.rotation.y = s * 0.25; } }
  // boathouse, cottages, pines around the shore, sailboats
  const bh = grp(-14, 0, 117, lake); { const b = tbox(7, 3.6, 6, toon("bhM", { map: P.wood("bh", "#2a8ad8") }), [2, 2], bh); b.position.y = 1.8; frustum([0, 0], [7.6, 6.6], 3.6, [0, 0], [7.6, 0.4], 5.6, toon("bhRoof", { color: "#e8382a" }), [3, 3], bh);
    const dr = tbox(3, 2.6, 0.1, toon("bhDoor", { color: "#f8f6f0" }), [1, 1], bh); dr.position.set(0, 1.3, -3.05); }
  const cot = (x, z, ry, col, roof) => { const g = grp(x, 0, z, lake); g.rotation.y = ry; const b = tbox(6, 4, 5, toon("cot" + col, { color: col }), [2, 2], g); b.position.y = 2;
    frustum([0, 0], [6.6, 5.6], 4, [0, 0], [6.6, 0.4], 6.6, toon("roof" + roof, { color: roof }), [3, 3], g);
    for (const dx of [-1.6, 1.6]) { const w = tbox(1, 1, 0.08, toon("cotW", { color: "#2a4a7a" }), [1, 1], g); w.position.set(dx, 2.4, 2.53); } const d = tbox(1, 2, 0.08, toon("cotD", { color: "#7a2e3a" }), [1, 1], g); d.position.set(0, 1, 2.53); };
  [[30, 128, -0.3, "#f6e8c8", "#c0392b"], [44, 122, -0.6, "#f2c0a8", "#3a6ad0"], [-34, 130, 0.4, "#d8ecf4", "#e86a2a"], [-60, 112, 0.9, "#f6e8c8", "#2a8a4a"], [70, 100, -1.0, "#f4d0d8", "#5a4a8a"], [-96, 60, 1.4, "#f6e8c8", "#c0392b"], [100, -40, -1.9, "#e8f0d0", "#3a6ad0"]].forEach((a) => cot(...a));
  const treeG = [];
  for (let i = 0; i < 70; i++) { const a = (i / 70) * Math.PI * 2 + Math.sin(i * 3.7) * 0.03, r = 122 + (i % 4) * 7 + Math.sin(i * 1.3) * 3; const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (z > 100 && Math.abs(x) < 42) continue; treeG.push(tree(x, z, 1.1 + (i % 3) * 0.25, lake)); }
  for (const [x, z, s] of [[-22, 150, 1.2], [-28, 162, 1.5], [24, 168, 1.3], [32, 150, 1.0], [-12, 176, 1.4], [6, 182, 1.2]]) treeG.push(tree(x, z, s, lake));
  hills(0, 0, 26, 900);
  const sails = [[-40, -30, "#f8f6f0"], [30, -60, "#ffd23a"], [60, 10, "#f8f6f0"], [-70, -70, "#e8382a"]].map(([x, z, c], i) => { const g = grp(x, 0.06, z, lake);
    const h = tbox(1.2, 0.5, 3.6, toon("sbH", { color: "#f8f6f0" }), [1, 1], g); h.position.y = 0.25; const m = cyl(0.06, 0.06, 5, darkM, 6, g); m.position.y = 2.8;
    const s = frustum([0, 0.1], [0.05, 2.6], 0.6, [0, 0.1], [0.05, 0.1], 5.2, toon("sb" + c, { color: c }), [2, 2], g); return { g, x, z, i }; });
  // ground canopy (spread on the meadow, hole being cut at the apex) + packed rig
  const gch = grp(LF[0], 0.12, LF[2], lake);
  const gTex = gores("herG", "#ff7a1a", "#fff4e6"); const gMat = toon("herGround", { map: gTex, side: THREE.DoubleSide });
  let gRing = null, gHoleQ = -1;
  const setHole = (h) => { const q = Math.round(h * 40) / 40; if (q === gHoleQ) return; gHoleQ = q; if (gRing) { lake.remove(gRing); gch.remove(gRing); gRing.geometry.dispose(); }
    const rin = 0.02 + 1.3 * q; const geo = new THREE.RingGeometry(rin, 6.2, 64, 2, 0, Math.PI * 2);
    { const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) { const x = pos.getX(i), y = pos.getY(i); uv.setXY(i, (Math.atan2(y, x) / (Math.PI * 2) + 1) % 1, 1 - Math.hypot(x, y) / 6.2); } }
    gRing = add(new THREE.Mesh(geo, gMat), gch); gRing.rotation.x = -Math.PI / 2; gRing.castShadow = false; };
  setHole(0);
  const gLines = []; for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; gLines.push(beam([Math.cos(a) * 6.2, 0.03, Math.sin(a) * 6.2], [9.5, 0.05, -2], 0.02)); }
  meshOf(gLines, lineM, gch);
  const pack = tbox(0.7, 0.35, 0.5, toon("packM", { color: "#2a2a36" }), [1, 1], gch); pack.position.set(9.8, 0.17, -2);

  // ================= BALLOON =================
  const bal = grp(BAL_G[0], BAL_G[1], BAL_G[2], lake);
  { const basket = tbox(2.2, 1.15, 2.2, wickM, [1, 1], bal); basket.position.y = 0.58;
    const rimB = tbox(2.36, 0.16, 2.36, toon("rimB", { color: "#6a3a1a" }), [1, 1], bal); rimB.position.y = 1.2;
    const floor = tbox(2.0, 0.1, 2.0, plankM, [1, 1], bal); floor.position.y = 0.55;
    const ropes = []; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) ropes.push(beam([x * 1.1, 1.2, z * 1.1], [x * 2.6, 5.6, z * 2.6], 0.05), beam([x * 1.1, 1.2, z * 1.1], [x * 0.35, 3.4, z * 0.35], 0.06));
    meshOf(ropes, toon("ropeB", { color: "#d8c8a0" }), bal);
    const burner = cyl(0.36, 0.3, 0.4, steelM, 12, bal); burner.position.y = 3.4;
    const env = add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), balM), bal); env.scale.set(1, 1.18, 1); env.position.y = 15.6;
    const cone = add(new THREE.Mesh(new THREE.CylinderGeometry(6.8, 2.4, 6.2, 32, 1, true), balM), bal); cone.position.y = 6.1; cone.material.side = THREE.DoubleSide; }
  const flameL = new THREE.PointLight("#ffb060", 0, 14); flameL.position.y = 3.0; bal.add(flameL);

  // ================= PARACHUTES =================
  const R = 4.6;
  const chute = (mat, hole) => { const root = grp(0, -999, 0, lake), swing = grp(0, 0, 0, root), canopy = grp(0, 0, 0, swing);
    const t0 = hole ? 0.2 : 0, geo = new THREE.SphereGeometry(R, 40, 14, 0, Math.PI * 2, t0, 1.25 - t0);
    const c = add(new THREE.Mesh(geo, mat), canopy); c.scale.y = 0.62; c.position.y = -R * 0.62 * Math.cos(1.25) - 0.2;
    // skirt hem + vent band
    const skirtR = R * Math.sin(1.25), skirtY = c.position.y + R * 0.62 * Math.cos(1.25);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(skirtR, 0.07, 6, 48), darkM); hem.rotation.x = Math.PI / 2; hem.position.y = skirtY; add(hem, canopy);
    if (hole) { const vr = R * Math.sin(0.2), vy = c.position.y + R * 0.62 * Math.cos(0.2); const vb = new THREE.Mesh(new THREE.TorusGeometry(vr, 0.08, 6, 24), darkM); vb.rotation.x = Math.PI / 2; vb.position.y = vy; add(vb, canopy);
      const cross = []; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI; cross.push(beam([Math.cos(a) * vr, vy, Math.sin(a) * vr], [-Math.cos(a) * vr, vy, -Math.sin(a) * vr], 0.025)); } meshOf(cross, lineM, canopy); }
    const L = []; for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; L.push(beam([Math.cos(a) * skirtR, skirtY, Math.sin(a) * skirtR], [0, -LINE + 1.6, 0], 0.035)); }
    const lines = meshOf(L, lineM, swing);
    const risers = meshOf([beam([0, -LINE + 1.6, 0], [-0.25, -LINE + 0.9, 0], 0.06), beam([0, -LINE + 1.6, 0], [0.25, -LINE + 0.9, 0], 0.06)], toon("riserM", { color: "#2a2a36" }), swing);
    return { root, swing, canopy, lines, risers, skirtY };
  };
  const HERC = chute(herM, true), HISC = chute(hisM, false);
  const placeChute = (C, s) => { if (!s || !s.vis) { C.root.visible = false; return; } C.root.visible = true; C.root.position.set(...s.c);
    C.swing.rotation.set(s.thx ?? 0, 0, s.th ?? 0); const o = Math.max(0.001, s.open ?? 1), fl = s.flat ?? 0;
    C.canopy.scale.set(o * (1 + 0.25 * fl), Math.max(0.05, o * (1 - 0.9 * fl)) * (1 + 0.35 * (1 - o)), o * (1 + 0.25 * fl));
    C.canopy.position.set(s.slide ?? 0, -0.9 * fl * 0 , 0); C.lines.visible = C.risers.visible = (s.lines ?? true); };

  // ================= SOUP INSERT =================
  const sp = grp(SX);
  { const fl = tbox(40, 0.2, 40, toon("kfloor", { map: P.parquet() }), [3, 3], sp); fl.position.y = -0.1;
    const wall = tbox(40, 6, 0.3, toon("kwall", { map: tiles }), [1.2, 1.2], sp); wall.position.set(0, 3, -2.2);
    const win = tbox(2.4, 1.5, 0.1, unlit("kwin", { color: "#bfe8ff" }), [1, 1], sp); win.position.set(-1.6, 2.4, -2.02);
    const frame = []; for (const [a, b] of [[[-2.8, 1.65, -2.0], [-0.4, 1.65, -2.0]], [[-2.8, 3.15, -2.0], [-0.4, 3.15, -2.0]], [[-2.8, 1.65, -2.0], [-2.8, 3.15, -2.0]], [[-0.4, 1.65, -2.0], [-0.4, 3.15, -2.0]], [[-1.6, 1.65, -2.0], [-1.6, 3.15, -2.0]]]) frame.push(beam(a, b, 0.09)); meshOf(frame, whiteM, sp);
    const tab = tbox(4.4, 0.12, 2.2, toon("kcloth", { map: check }), [0.8, 0.8], sp); tab.position.set(0, 0.92, 0);
    for (const [x, z] of [[-2, -0.9], [2, -0.9], [-2, 0.9], [2, 0.9]]) { const l = tbox(0.12, 0.9, 0.12, woodM, [1, 1], sp); l.position.set(x, 0.45, z); }
    const shelf = tbox(3, 0.08, 0.4, woodM, [1, 1], sp); shelf.position.set(1.8, 2.6, -1.9);
    for (let i = 0; i < 4; i++) { const j = cyl(0.12, 0.12, 0.3, toon("jar" + i, { color: ["#e8382a", "#f6c21a", "#2a8ad8", "#3aa86a"][i] }), 10, sp); j.position.set(0.8 + i * 0.6, 2.8, -1.9); }
    const pot = cyl(0.3, 0.26, 0.32, steelM, 16, sp); pot.position.set(1.5, 1.14, -0.5); }
  const bowl = grp(0, 0.98, 0, sp);
  { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(0.06 + 0.3 * Math.sin(t * 1.45), 0.2 * (1 - Math.cos(t * 1.45)) / (1 - Math.cos(1.45)))); }
    const b = add(new THREE.Mesh(new THREE.LatheGeometry(pts, 32), toon("bowlM", { color: "#f4f6ff", side: THREE.DoubleSide })), bowl);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.012, 6, 32), toon("bowlB", { color: "#2a8ad8" })); band.rotation.x = Math.PI / 2; band.position.y = 0.17; add(band, bowl); }
  const soup = add(new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), toon("soupM", { color: "#f29a2a" })), bowl); soup.rotation.x = -Math.PI / 2; soup.position.y = 0.15;
  const crumbs = []; for (let i = 0; i < 5; i++) { const c = add(new THREE.Mesh(new THREE.CircleGeometry(0.03 + (i % 2) * 0.015, 8), toon("herb", { color: "#3a8a3a" })), soup); c.position.set(Math.cos(i * 2.1) * 0.15, Math.sin(i * 2.1) * 0.15, 0.003); crumbs.push(c); }

  const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };
  return {
    update(st, f, shot) {
      const set = shot.set; lake.visible = set === "lake"; sp.visible = set === "soup";
      waterTex.offset.set((f * 0.0006) % 1, (f * 0.0003) % 1);
      setHole(st.hole ?? 1); gch.visible = !!st.groundChute;
      const b = st.bal || BAL_A; bal.position.set(...b); bal.rotation.y = 0.3 + f * 0.0015; flameL.intensity = 3 * (st.burner ?? 0);
      placeChute(HERC, st.her); placeChute(HISC, st.him);
      if (st.boat) { boat.position.set(...st.boat.p); boat.rotation.y = st.boat.yaw ?? 0; } else { boat.position.set(...BOAT); boat.rotation.y = 0.04 * Math.sin(f * 0.05); }
      boat.position.y += 0.03 * Math.sin(f * 0.11);
      sails.forEach((s) => { s.g.position.x = s.x + 6 * Math.sin(f * 0.004 + s.i); s.g.rotation.z = 0.05 * Math.sin(f * 0.06 + s.i); s.g.rotation.y = 1.2 + s.i; });
      treeG.forEach((g, i) => { g.rotation.z = 0.015 * Math.sin(f * 0.04 + i); });
      bowl.position.x = st.bowlX ?? 0; bowl.rotation.z = st.bowlTilt ?? 0; soup.rotation.y = st.slosh ?? 0; soup.position.y = 0.15 - 0.02 * Math.abs(st.slosh ?? 0);
    },
  };
}
