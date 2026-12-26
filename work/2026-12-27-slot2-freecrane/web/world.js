// "He Took the Brakes Off His Crane Before a Storm" world. Sets (far apart):
//  town (origin): a brick street along x, his little house (north, x≈-21), the builder's house + big back garden (south),
//    YELLOW tower crane on a site north of the street (free slew), RED tower crane on a site next to the garden (locked
//    with chains + padlocks). Wind blows from +x towards -x, so "downwind" = -x.
//  umbrella insert (x=UX): a pavement, brick wall, lamppost and a real 3D umbrella that turns.
// state (story.worldAt): yawY, yawR (rad, 0 = jib points +z), lever 0..1, pads 0..1, chains bool, locks 0..3,
//   tilt 0..1 (red mast topples towards -x), droop 0..1 (red jib bends), wind 0..1, windDir (rad offset), rain 0..1,
//   curtains 0..1, laundry 0..1 (flown away), umb {yaw, pitch, x, open}, trolleyY, trolleyR, bend shake etc.
export const UX = 3000;
export const YC = [6, 0, -24], HY = 34, LY = 40, CY = 12;     // yellow crane base, mast height, jib, counter-jib
export const RC = [40, 0, 30], HR = 26, LR = 28, CR = 10;     // red crane
export const RHOUSE = [8, 0, 10];                              // rival house centre (front z=6, back z=14)
export const HHOUSE = [-21, 0, -11];                           // hero house centre (front z=-7)
export const WIN = [8, 1.9, 14.02];                            // rival's back window centre
export const GNOME = [18.6, 0, 29.6];
/** world position of a point given in slewing-unit coordinates of a crane (yaw about the mast top) */
export const slewPt = (base, H, yaw, [lx, ly, lz]) => [base[0] + lx * Math.cos(yaw) + lz * Math.sin(yaw), base[1] + H + ly, base[2] - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, tree } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const merge = (list) => {
    const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    return out;
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const V = (a) => new THREE.Vector3(...a);
  /** beam from a to b, square section t, as [geo, matrix] */
  const beam = (a, b, t) => { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize());
    return [BOX, new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(t, t, L))]; };
  const boxM = (x, y, z, sx, sy, sz) => [BOX, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz))];
  const meshOf = (list, mat, parent) => add(new THREE.Mesh(merge(list), mat), parent);

  // ---------- painters ----------
  const brick = (key, base) => P.ctex("brk" + key, 256, 256, (g, r, W, H) => { g.fillStyle = "#5a3a34"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 16) for (let x = -((y / 16) % 2) * 16; x < W; x += 32) { g.fillStyle = P.jit(r, base, 0.08, 0.02); g.fillRect(x + 1.5, y + 1.5, 29, 13); } });
  const houseTex = (key, base, frame) => P.ctex("hs" + key, 256, 256, (g, r, W, H) => { g.fillStyle = "#5a3a34"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 14) for (let x = -((y / 14) % 2) * 14; x < W; x += 28) { g.fillStyle = P.jit(r, base, 0.08, 0.02); g.fillRect(x + 1.5, y + 1.5, 25, 11); }
    for (const [x, y] of [[40, 40], [150, 40], [40, 150], [150, 150]]) { g.fillStyle = frame; g.fillRect(x - 6, y - 6, 78, 86); g.fillStyle = "#2a2850"; g.fillRect(x, y, 66, 74); g.fillStyle = frame; g.fillRect(x + 30, y, 6, 74); g.fillRect(x, y + 34, 66, 6); g.fillStyle = "#e8e4dc"; g.fillRect(x - 8, y + 74, 82, 8); } });
  const asphalt = P.ctex("asph", 256, 256, (g, r, W, H) => { g.fillStyle = "#4a4a58"; g.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { g.fillStyle = P.jit(r, "#545462", 0.1); g.fillRect(r() * W, r() * H, 3, 3); } });
  const roadLine = P.ctex("rline", 256, 64, (g, r, W, H) => { g.fillStyle = "#4a4a58"; g.fillRect(0, 0, W, H); g.fillStyle = "#f4eedc"; g.fillRect(20, 26, 120, 12); });
  const paving = P.ctex("pave", 256, 256, (g, r, W, H) => { g.fillStyle = "#8a8a94"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) { g.fillStyle = P.jit(r, "#b4b2b8", 0.06); g.fillRect(x + 2, y + 2, 60, 60); } });
  const hoardTex = P.ctex("hoard", 256, 128, (g, r, W, H) => { g.fillStyle = "#2f6fb8"; g.fillRect(0, 0, W, H); g.fillStyle = "#f4f4f4"; g.fillRect(0, 96, W, 14); for (let x = 0; x < W; x += 64) { g.fillStyle = "#24589a"; g.fillRect(x + 62, 0, 2, H); } });
  const concreteTex = P.ctex("conc", 128, 128, (g, r, W, H) => { g.fillStyle = "#a8a6a0"; g.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { g.fillStyle = P.jit(r, "#9a9890", 0.08); g.fillRect(r() * W, r() * H, 4 + r() * 8, 3); } g.fillStyle = "#7a7872"; g.fillRect(0, 62, W, 3); });
  const dotTex = P.ctex("dotC", 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(230,240,255,0.9)"); gr.addColorStop(1, "rgba(220,235,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, { repeat: false });

  const grassM = toon("grassC", { map: P.grass("grC", "#6aa83e") }), lawnM = toon("lawnC", { map: P.grass("lawnC", "#7cbc4a") });
  const asphM = toon("asphC", { map: asphalt }), lineM = toon("lineC", { map: roadLine }), paveM = toon("paveC", { map: paving }), kerbM = toon("kerbC", { color: "#c8c6c0" });
  const concM = toon("concC", { map: concreteTex }), darkM = toon("darkC", { color: "#3a3a46" }), steelM = toon("steelC", { color: "#7a8494" });
  const yelM = toon("yelC", { color: "#f6c21a" }), redM = toon("redC", { color: "#e0362a" }), whiteM = toon("whiteC", { color: "#f4f2ec" });
  const glassM = unlit("cabGlass", { color: "#9ad0f0" }), chainM = toon("chainC", { color: "#a8b0bc" }), goldM = toon("goldC", { color: "#e8b52a" });
  const roofMs = [toon("roofA", { color: "#5a4a6a" }), toon("roofB", { color: "#4a5a6a" }), toon("roofC", { color: "#6a4a4a" })];
  const houseMs = [["#b8583a", "#f4efe2"], ["#c86a48", "#2f5f8a"], ["#a84a3a", "#f2d24a"], ["#c0704a", "#3a8a5a"], ["#9a5040", "#f4efe2"]].map(([b, f], i) => toon("houseC" + i, { map: houseTex(i, b, f) }));
  const woodM = toon("woodC", { color: "#8a5a34" }), fenceM = toon("fenceC", { map: P.wood("fence", "#a8743e") }), hoardM = toon("hoardC", { map: hoardTex });

  // ---------- generic house ----------
  const house = (x, z, w, h, d, v, ry = 0, parent = scene) => { const g = grp(x, 0, z, parent); g.rotation.y = ry;
    const b = tbox(w, h, d, houseMs[v % 5], [3.6, 3.6], g); b.position.y = h / 2;
    frustum([0, 0], [w + 0.6, d + 0.6], h, [0, 0], [w + 0.6, 0.5], h + 3.2, roofMs[v % 3], [3, 3], g);
    const ch = tbox(0.8, 1.8, 0.8, toon("chimC", { color: "#8a4a3a" }), [1, 1], g); ch.position.set(w / 2 - 1, h + 2.6, 0);
    const door = tbox(1.1, 2.1, 0.12, toon("doorC" + (v % 3), { color: ["#2f5f4a", "#7a2e3a", "#2f4f7a"][v % 3] }), [1, 1], g); door.position.set(0, 1.05, d / 2 + 0.03);
    return g; };

  // ================= TOWN =================
  const town = grp(0);
  const gnd = tbox(700, 1, 700, grassM, [8, 8], town); gnd.position.set(0, -0.5, 0); gnd.castShadow = false;
  const road = tbox(400, 0.06, 8, asphM, [4, 4], town); road.position.set(0, 0.03, 0); road.castShadow = false;
  const ln = tbox(400, 0.07, 0.25, lineM, [4, 0.25], town); ln.position.set(0, 0.04, 0); ln.castShadow = false;
  for (const s of [-1, 1]) { const pv = tbox(400, 0.16, 3, paveM, [2, 2], town); pv.position.set(0, 0.08, s * 5.5); pv.castShadow = false;
    const kb = tbox(400, 0.2, 0.25, kerbM, [2, 2], town); kb.position.set(0, 0.1, s * 4.1); kb.castShadow = false; }
  // north side: hero house + terrace, yellow site
  house(HHOUSE[0], HHOUSE[2], 8, 6.2, 8, 1);
  const heroWin = []; for (const dx of [-2.2, 2.2]) { const w = tbox(1.4, 1.3, 0.1, unlit("heroWinOn", { color: "#ffc45a", fog: false }), [1, 1], town); w.position.set(HHOUSE[0] + dx, 1.9, HHOUSE[2] + 4.06); w.castShadow = false; heroWin.push(w); }
  [[-31, 7, 0], [-40, 9, 2], [-50, 8, 3], [-60, 9, 4], [-12.5, 7, 2], [30, 8, 3], [40, 9, 4], [50, 8, 0], [60, 9, 1]].forEach(([x, h, v]) => house(x, -11, 8.6, h, 8, v));
  // south side terrace (west of rival house)
  [[-3, 7, 3], [-12, 8, 0], [-21, 7, 2], [-30, 9, 4], [-40, 8, 1], [-50, 7, 3]].forEach(([x, h, v]) => house(x, 10, 8.6, h, 8, v, Math.PI));
  // rival house (front to the street at z=6, back window onto the garden at z=14): built from walls so the window is a real hole
  const rh = grp(RHOUSE[0], 0, RHOUSE[2], town); const rM = houseMs[2], rw = 9, rhh = 6.4, rd = 8;
  { const front = tbox(rw, rhh, 0.3, rM, [3.6, 3.6], rh); front.position.set(0, rhh / 2, -rd / 2);
    for (const s of [-1, 1]) { const side = tbox(0.3, rhh, rd, rM, [3.6, 3.6], rh); side.position.set(s * rw / 2, rhh / 2, 0); }
    const wx = WIN[0] - RHOUSE[0], ww = 2.6, wy0 = 0.9, wy1 = 2.9;
    const pieces = [[-rw / 2, wx - ww / 2, 0, rhh], [wx + ww / 2, rw / 2, 0, rhh], [wx - ww / 2, wx + ww / 2, 0, wy0], [wx - ww / 2, wx + ww / 2, wy1, rhh]];
    for (const [x0, x1, y0, y1] of pieces) { const b = tbox(x1 - x0, y1 - y0, 0.3, rM, [3.6, 3.6], rh); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, rd / 2 - 0.15); }
    const sill = tbox(ww + 0.4, 0.14, 0.5, whiteM, [1, 1], rh); sill.position.set(wx, wy0 - 0.05, rd / 2 + 0.05);
    for (const [w, h, x, y] of [[ww + 0.2, 0.14, wx, wy1 + 0.02], [0.14, wy1 - wy0, wx - ww / 2, (wy0 + wy1) / 2], [0.14, wy1 - wy0, wx + ww / 2, (wy0 + wy1) / 2]]) { const fr = tbox(w, h, 0.36, whiteM, [1, 1], rh); fr.position.set(x, y, rd / 2 - 0.1); }
    const inner = tbox(rw - 0.6, rhh, 0.2, toon("innerC", { color: "#e8d0a0" }), [1, 1], rh); inner.position.set(0, rhh / 2, 0.6);
    const pic = tbox(0.9, 0.7, 0.05, toon("picC", { color: "#3a7ad0" }), [1, 1], rh); pic.position.set(wx + 1.0, 2.2, 0.72);
    const ceil = tbox(rw, 0.2, rd, rM, [3.6, 3.6], rh); ceil.position.set(0, rhh, 0);
    frustum([0, 0], [rw + 0.6, rd + 0.6], rhh, [0, 0], [rw + 0.6, 0.5], rhh + 3.4, roofMs[0], [3, 3], rh);
    const door = tbox(1.1, 2.1, 0.12, toon("doorC1", { color: "#7a2e3a" }), [1, 1], rh); door.position.set(-2.5, 1.05, -rd / 2 - 0.12); }
  const curtains = [-1, 1].map((s) => { const c = tbox(1.35, 2.1, 0.08, toon("curtC", { map: P.ctex("curtT", 128, 128, (g) => { g.fillStyle = "#d84a6a"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#f4c2d0"; for (let x = 8; x < 128; x += 32) for (let y = 8; y < 128; y += 32) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } g.fillStyle = "#b03a56"; for (let x = 0; x < 128; x += 21) g.fillRect(x, 0, 3, 128); }) }), [1, 1], rh);
    c.position.set(WIN[0] - RHOUSE[0] + s * 0.66, 1.9, 3.72); return { c, s }; });

  // back garden: lawn, fence, flowerbeds, gnomes, shed, washing line
  const lawn = tbox(34, 0.1, 32, lawnM, [3, 3], town); lawn.position.set(16, 0.05, 30); lawn.castShadow = false;
  for (const [x0, z0, x1, z1] of [[-1, 14, -1, 46], [-1, 46, 22, 46]]) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.5);
    for (let i = 0; i <= n; i++) { const t = i / n, p = tbox(0.32, 1.6, 0.08, fenceM, [1, 1], town); p.position.set(x0 + (x1 - x0) * t, 0.8, z0 + (z1 - z0) * t); p.rotation.y = x0 === x1 ? Math.PI / 2 : 0; } }
  const flowerCols = ["#f04a6a", "#f4d03a", "#a05ad8", "#ff8a3a", "#f4f4f4"];
  const flowerList = flowerCols.map(() => []), stemList = [];
  const fG = new THREE.SphereGeometry(0.16, 7, 5), sG = new THREE.SphereGeometry(0.22, 7, 5);
  const bed = (x0, z0, x1, z1) => { const b = tbox(Math.abs(x1 - x0) + 0.6, 0.18, Math.abs(z1 - z0) + 0.6, toon("soilC", { color: "#6a4a32" }), [1, 1], town); b.position.set((x0 + x1) / 2, 0.12, (z0 + z1) / 2); b.castShadow = false;
    let k = 0; for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x += 0.45) for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z += 0.45) { k++;
      stemList.push([sG, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.3, z), new THREE.Quaternion(), new THREE.Vector3(1, 0.7, 1))]);
      flowerList[(k * 7 + Math.round(x * 3)) % 5].push([fG, new THREE.Matrix4().makeTranslation(x + 0.05 * Math.sin(k), 0.55 + 0.08 * Math.sin(k * 3), z)]); } };
  bed(2, 17, 20, 18); bed(2, 24, 2.8, 43); bed(9, 34, 22, 35.2); bed(4, 44, 20, 44.8);
  flowerList.forEach((l, i) => meshOf(l, toon("flC" + i, { color: flowerCols[i] }), town)); meshOf(stemList, toon("bushC", { color: "#3f8a3a" }), town);
  const gnome = (x, z, s = 1, col = "#d8283a") => { const g = grp(x, 0, z, town); g.scale.setScalar(s);
    const b = cyl(0.22, 0.28, 0.5, toon("gnB", { color: "#3a6ad0" }), 10, g); b.position.y = 0.25;
    const hd = sph(0.17, toon("gnS", { color: "#f4c8a0" }), g, 10); hd.position.y = 0.62;
    const bd = frustum([0, 0], [0.3, 0.12], 0.45, [0, 0.05], [0.05, 0.05], 0.72, whiteM, [1, 1], g); bd.position.z = 0.12;
    const hat = cyl(0.01, 0.2, 0.5, toon("gnH" + col, { color: col }), 10, g); hat.position.y = 0.95; return g; };
  gnome(GNOME[0], GNOME[2], 1.25); gnome(5, 20, 1.0, "#2a9a4a"); gnome(18.5, 36.4, 1.0); gnome(3.6, 33, 0.9, "#f4b02a");
  const shed = grp(-0.5 + 3.4, 0, 40, town); { const b = tbox(4, 2.6, 3, toon("shedC", { map: P.wood("shed", "#4a8a6a") }), [1.5, 1.5], shed); b.position.y = 1.3;
    frustum([0, 0], [4.5, 3.5], 2.6, [0, 0], [4.5, 0.4], 3.6, roofMs[1], [2, 2], shed); }
  const poles = [[6, 0, 26], [22, 0, 26]]; for (const [x, , z] of poles) { const p = tbox(0.12, 2.4, 0.12, woodM, [1, 1], town); p.position.set(x, 1.2, z); }
  const lineB = tbox(16, 0.03, 0.03, darkM, [1, 1], town); lineB.position.set(14, 2.3, 26);
  const laundryCols = ["#f4f4f4", "#4a9ad8", "#f2c14e", "#e05a6a", "#8ad08a"];
  const laundry = laundryCols.map((c, i) => { const g = grp(8 + i * 2.8, 2.28, 26, town); const s = tbox(1.6, 1.3, 0.04, toon("lnd" + i, { color: c }), [1, 1], g); s.position.y = -0.65; return g; });
  // bins + trees + lamps + far city
  const bins = []; for (const [x, z, c] of [[-8, -6.0, "#2a7a3a"], [20, 6.2, "#2a4a8a"], [-17, 6.4, "#5a5a6a"]]) { const g = grp(x, 0, z, town); const b = cyl(0.36, 0.3, 1.0, toon("bin" + c, { color: c }), 12, g); b.position.y = 0.5; const l = cyl(0.4, 0.4, 0.08, toon("binL" + c, { color: c }), 12, g); l.position.y = 1.04; bins.push({ g, x, z }); }
  const treeG = []; for (const [x, z, s] of [[-27, -6.3, 0.8], [-6, 6.6, 0.8], [24, -6.4, 0.85], [44, -6.4, 0.8], [-4, 30, 1.1], [-14, 24, 1.3], [32, 52, 1.4], [-36, 6.6, 0.8], [-46, -6.4, 0.8]]) treeG.push(tree(x, z, s, town));
  for (const x of [-34, -14, 16, 38]) { const p = cyl(0.08, 0.1, 5, darkM, 8, town); p.position.set(x, 2.5, 4.5); const h = tbox(0.7, 0.2, 0.35, darkM, [1, 1], town); h.position.set(x, 5.0, 4.2);
    const gl = tbox(0.5, 0.05, 0.25, unlit("lampOn", { color: "#fff0b0", fog: false }), [1, 1], town); gl.position.set(x, 4.88, 4.2); gl.castShadow = false; }
  for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2, r = 150 + (i % 5) * 26, h = 10 + (i * 7) % 26;
    const b = tbox(14 + (i % 3) * 6, h, 14, houseMs[i % 5], [6, 6], town); b.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r); b.rotation.y = -a; b.castShadow = false; }
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = 480 + (i % 4) * 70; const s = sph(150 + (i % 3) * 50, toon("hillC" + (i % 2), { color: i % 2 ? "#4f6a4a" : "#5f7a52" }), town, 14); at(s, Math.cos(a) * r, -70, Math.sin(a) * r); s.scale.y = 0.42; s.castShadow = false; }

  // site hoardings
  const hoard = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), b = tbox(L, 2.4, 0.12, hoardM, [4, 2.4], town); b.position.set((x0 + x1) / 2, 1.2, (z0 + z1) / 2); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); };
  hoard(-6, -7.2, 20, -7.2); hoard(-6, -7.2, -6, -36); hoard(20, -7.2, 20, -36);
  hoard(24, 7.2, 46, 7.2); hoard(24, 7.2, 24, 26); hoard(24, 34, 24, 40); hoard(46, 7.2, 46, 40);
  const ysite = tbox(26, 0.1, 29, toon("dirtC", { color: "#a8845a" }), [2, 2], town); ysite.position.set(7, 0.06, -21.6); ysite.castShadow = false;
  const rsite = tbox(22, 0.1, 33, toon("dirtC", { color: "#a8845a" }), [2, 2], town); rsite.position.set(35, 0.06, 23.6); rsite.castShadow = false;
  // half-built concrete frames on both sites (they are what the cranes are for)
  for (const [x, z, fl] of [[-1, -30, 3], [14, -14, 2], [40, 32, 2]]) { for (let k = 0; k < fl; k++) { const s = tbox(8, 0.35, 7, concM, [2, 2], town); s.position.set(x, 3.2 * (k + 1), z);
    for (const [dx, dz] of [[-3.6, -3.1], [3.6, -3.1], [-3.6, 3.1], [3.6, 3.1]]) { const c = tbox(0.45, 3.2, 0.45, concM, [1, 1], town); c.position.set(x + dx, 3.2 * k + 1.6, z + dz); } } }

  // ================= TOWER CRANE =================
  const crane = (base, H, L, Lc, paint, isRed) => {
    const root = grp(base[0], base[1], base[2], town);
    const tiltG = grp(0, 1.2, 0, root);              // pivot for toppling (rotation.z)
    const foot = tbox(7, 1.2, 7, concM, [2, 2], root); foot.position.y = 0.6;
    const w = 1.8, h2 = w / 2, seg = 2.0, Lm = [], Lp = [];
    const n = Math.round((H - 1.2) / seg);
    for (const [x, z] of [[-h2, -h2], [h2, -h2], [h2, h2], [-h2, h2]]) Lm.push(beam([x, 0, z], [x, H - 1.2, z], 0.17));
    for (let i = 0; i < n; i++) { const y0 = i * seg, y1 = y0 + seg, s = i % 2 ? 1 : -1;
      Lm.push(beam([-h2, y1, -h2], [h2, y1, -h2], 0.1), beam([h2, y1, -h2], [h2, y1, h2], 0.1), beam([h2, y1, h2], [-h2, y1, h2], 0.1), beam([-h2, y1, h2], [-h2, y1, -h2], 0.1));
      Lm.push(beam([-h2 * s, y0, -h2], [h2 * s, y1, -h2], 0.09), beam([-h2 * s, y0, h2], [h2 * s, y1, h2], 0.09), beam([-h2, y0, -h2 * s], [-h2, y1, h2 * s], 0.09), beam([h2, y0, -h2 * s], [h2, y1, h2 * s], 0.09)); }
    meshOf(Lm, paint, tiltG);
    // ladder rungs on the -x face (he climbs down here)
    const rungs = []; for (let y = 0.4; y < H - 1.4; y += 0.45) rungs.push(beam([-h2 - 0.12, y, -0.3], [-h2 - 0.12, y, 0.3], 0.05)); rungs.push(beam([-h2 - 0.12, 0, -0.3], [-h2 - 0.12, H - 1.2, -0.3], 0.06), beam([-h2 - 0.12, 0, 0.3], [-h2 - 0.12, H - 1.2, 0.3], 0.06));
    meshOf(rungs, steelM, tiltG);
    const ring = cyl(1.35, 1.35, 0.55, steelM, 24, tiltG); ring.position.y = H - 1.2 + 0.25;
    const slew = grp(0, H - 1.2 + 0.55, 0, tiltG);    // yaw group; local y=0 is the platform level
    const deck = tbox(3.4, 0.25, 3.4, darkM, [1, 1], slew); deck.position.y = 0.12;
    // cab (on +x side, at the jib root)
    const cab = grp(1.75, 0.25, 1.0, slew);
    { const b = tbox(1.6, 2.0, 2.0, paint, [1, 1], cab); b.position.y = 1.0; const g1 = tbox(1.62, 0.9, 1.4, glassM, [1, 1], cab); g1.position.set(0, 1.35, 0.32); g1.castShadow = false;
      const g2 = tbox(1.2, 0.9, 0.05, glassM, [1, 1], cab); g2.position.set(0, 1.35, 1.02); g2.castShadow = false; const rf = tbox(1.8, 0.14, 2.2, whiteM, [1, 1], cab); rf.position.y = 2.06; }
    // apex (cat head) + jib + counter-jib
    const apexY = 7.5, Lj = [];
    for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) Lj.push(beam([x * 0.9, 0.25, z * 0.9], [0, apexY, 0], 0.16));
    for (let y = 1.8; y < apexY - 0.5; y += 1.8) { const k = 0.9 * (1 - y / apexY); Lj.push(beam([-k, y, -k], [k, y, -k], 0.07), beam([k, y, -k], [k, y, k], 0.07), beam([k, y, k], [-k, y, k], 0.07), beam([-k, y, k], [-k, y, -k], 0.07)); }
    const jw = 0.75, jh = 1.5, js = 2.5;
    const jibRoot = grp(0, 0.4, 1.6, slew);            // jib pivot (droop = rotation.x)
    const outer = grp(0, 0, isRed ? 12 : L, jibRoot);  // outer jib section for bending (red only)
    const jibPart = (z0, z1, list) => { list.push(beam([-jw, 0, z0], [-jw, 0, z1], 0.14), beam([jw, 0, z0], [jw, 0, z1], 0.14), beam([0, jh, z0], [0, jh, z1], 0.14));
      for (let z = z0, i = 0; z < z1 - 0.01; z += js, i++) { const za = z, zb = Math.min(z1, z + js), zm = (za + zb) / 2;
        list.push(beam([-jw, 0, za], [0, jh, zm], 0.08), beam([0, jh, zm], [-jw, 0, zb], 0.08), beam([jw, 0, za], [0, jh, zm], 0.08), beam([0, jh, zm], [jw, 0, zb], 0.08), beam([-jw, 0, zb], [jw, 0, zb], 0.07)); } };
    const Lji = [], Ljo = [];
    if (isRed) { jibPart(0, 12, Lji); jibPart(0, L - 12, Ljo); } else jibPart(0, L, Lji);
    meshOf(Lji, paint, jibRoot); if (isRed) meshOf(Ljo, paint, outer);
    const tip = tbox(1.7, 0.5, 0.4, paint, [1, 1], isRed ? outer : jibRoot); tip.position.set(0, 0.5, isRed ? L - 12 : L);
    // walkway on the jib
    const walk = tbox(0.6, 0.06, isRed ? 12 : L, steelM, [1, 1], jibRoot); walk.position.set(0, 0.05, (isRed ? 12 : L) / 2);
    // counter-jib with concrete counterweights
    const cj = grp(0, 0.4, -1.5, slew);
    const Lc2 = [beam([-1.0, 0, 0], [-1.0, 0, -Lc], 0.16), beam([1.0, 0, 0], [1.0, 0, -Lc], 0.16)];
    for (let z = 0; z > -Lc; z -= 2) Lc2.push(beam([-1.0, 0, z], [1.0, 0, z - 2], 0.08), beam([-1.0, 0, z - 2], [1.0, 0, z - 2], 0.08));
    meshOf(Lc2, paint, cj);
    const cdeck = tbox(2.2, 0.1, Lc, steelM, [1, 1], cj); cdeck.position.set(0, 0.05, -Lc / 2);
    for (let k = 0; k < 4; k++) { const cw = tbox(2.6, 1.8, 0.55, concM, [1, 1], cj); cw.position.set(0, -0.6, -Lc + 0.4 + k * 0.6); }
    const winch = cyl(0.45, 0.45, 1.4, darkM, 14, cj); winch.rotation.z = Math.PI / 2; winch.position.set(0, 0.55, -Lc * 0.45);
    // pendant ties from the apex
    const tieA = slew; Lj.push(beam([0, apexY, 0], [0, 0.4 + jh, 1.6 + (isRed ? 11.5 : L * 0.68)], 0.06), beam([0, apexY, 0], [0, 0.45, -1.5 - Lc + 0.3], 0.06));
    meshOf(Lj, paint, tieA);
    // trolley + hook
    const trolley = grp(0, 0, 8, isRed ? jibRoot : jibRoot);
    { const t = tbox(1.7, 0.4, 1.2, darkM, [1, 1], trolley); t.position.y = -0.15; }
    const rope = tbox(0.05, 1, 0.05, darkM, [1, 1], trolley); const hook = grp(0, -6, 0, trolley);
    { const hb = tbox(0.7, 0.8, 0.45, isRed ? yelM : redM, [1, 1], hook); hb.position.y = 0.2; const hk = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 16, Math.PI * 1.4), darkM); hk.position.y = -0.4; hk.rotation.z = Math.PI * 0.8; add(hk, hook); }
    // safety lamp on the apex
    const beacon = sph(0.18, unlit("beacon", { color: "#ff3a2a", fog: false }), slew, 10); beacon.position.y = apexY + 0.2;
    return { root, tiltG, slew, jibRoot, outer, trolley, rope, hook, deck };
  };
  const Y = crane(YC, HY, LY, CY, yelM, false), Rc = crane(RC, HR, LR, CR, redM, true);
  // yellow: slew brake lever + brake pads on the ring
  const lever = grp(-1.35, 0.25, 0.4, Y.slew); { const base = tbox(0.4, 0.3, 0.4, darkM, [1, 1], lever); base.position.y = 0.15; const arm = grp(0, 0.3, 0, lever); lever.userData.arm = arm;
    const h = tbox(0.12, 1.3, 0.12, steelM, [1, 1], arm); h.position.y = 0.65; const k = sph(0.17, redM, arm, 12); k.position.y = 1.35; }
  const pads = [-1, 1].map((s) => { const g = grp(0, 0, 0, Y.tiltG); g.position.set(-1.55, HY - 1.2 + 0.28, s * 0.42); const p = tbox(0.3, 0.5, 0.6, redM, [1, 1], g); return g; });
  const brakeSign = tbox(0.9, 0.5, 0.04, toon("bsign", { map: P.signTex("brk", "BRAKE", "#e0362a", "#ffffff", 256, 128, "bold 70px Arial Black, sans-serif") }), [1, 1], Y.slew);
  brakeSign.position.set(-1.6, 0.55, 0.85); brakeSign.rotation.y = -Math.PI / 2;
  // red: chains round the ring and down to the mast, padlocks
  const linkG = new THREE.TorusGeometry(0.13, 0.04, 6, 10), links = [];
  const chainLine = (a, b) => { const A = V(a), B = V(b), L = A.distanceTo(B), n = Math.max(2, Math.round(L / 0.22)); const d = B.clone().sub(A).normalize();
    for (let i = 0; i <= n; i++) { const p = A.clone().lerp(B, i / n); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); if (i % 2) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2));
      links.push([linkG, new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1.25, 1))]); } };
  const ry = HR - 1.2 + 0.3;
  for (let i = 0; i < 40; i++) { const a0 = (i / 40) * Math.PI * 2, a1 = ((i + 1) / 40) * Math.PI * 2; chainLine([Math.cos(a0) * 1.42, ry, Math.sin(a0) * 1.42], [Math.cos(a1) * 1.42, ry, Math.sin(a1) * 1.42]); }
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { chainLine([x * 1.0, ry + 0.9, z * 1.0], [x * 0.9, ry - 4.5, z * 0.9]); chainLine([x * 1.0, ry + 0.9, z * 1.0], [x * 0.8, ry + 2.6, z * 2.2 * (z > 0 ? 1.5 : 0.6)]); }
  const chains = meshOf(links, chainM, Rc.tiltG);
  const locks = [[1.48, ry, 0.2, Math.PI / 2], [-0.2, ry, 1.48, 0], [-1.0, ry + 0.9, -1.05, Math.PI / 4]].map(([x, y, z, r]) => { const g = grp(x, y, z, Rc.tiltG); g.rotation.y = r;
    const b = tbox(0.56, 0.5, 0.24, goldM, [1, 1], g); b.position.y = -0.3; const kh = tbox(0.08, 0.16, 0.26, darkM, [1, 1], g); kh.position.y = -0.36;
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.055, 8, 16, Math.PI), steelM); sh.position.y = -0.05; add(sh, g); g.userData.sh = sh; return g; });
  // bolts on the red mast top (they pop out during the storm)
  const bolts = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, b = cyl(0.07, 0.07, 0.25, steelM, 6, Rc.tiltG); b.position.set(Math.cos(a) * 1.36, HR - 1.2, Math.sin(a) * 1.36); bolts.push(b); }

  // ================= UMBRELLA INSERT =================
  const ub = grp(UX);
  { const pv = tbox(60, 0.2, 6, paveM, [2, 2], ub); pv.position.set(0, 0.1, 0); const rd = tbox(60, 0.06, 10, asphM, [4, 4], ub); rd.position.set(0, 0.03, 8);
    const wall = tbox(60, 8, 0.6, toon("ubWall", { map: houseTex(9, "#b8583a", "#f4efe2") }), [3.6, 3.6], ub); wall.position.set(0, 4, -3.3);
    const g2 = tbox(300, 1, 300, grassM, [8, 8], ub); g2.position.set(0, -0.52, 0); g2.castShadow = false;
    for (const x of [-6, 8]) { const p = cyl(0.08, 0.1, 5, darkM, 8, ub); p.position.set(x, 2.5, 2.4); const h = tbox(0.7, 0.2, 0.35, darkM, [1, 1], ub); h.position.set(x, 5, 2.2); }
    const bn = cyl(0.36, 0.3, 1, toon("bin#2a7a3a", { color: "#2a7a3a" }), 12, ub); bn.position.set(4.2, 0.6, -2.2); }
  const umb = grp(0, 0, 0, ub); const umbTilt = grp(0, 0, 0, umb);
  { const canG = new THREE.ConeGeometry(0.85, 0.42, 8, 1, true); const can = new THREE.Mesh(canG, toon("umbC", { color: "#2ab0a0", side: THREE.DoubleSide })); can.position.y = 0.72; add(can, umbTilt);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; const r = tbox(0.03, 0.03, 0.9, darkM, [1, 1], umbTilt); r.position.set(Math.sin(a) * 0.42, 0.72 - 0.0, Math.cos(a) * 0.42); r.rotation.set(0, a, 0); r.rotation.x = 0.45; }
    const shaft = cyl(0.025, 0.025, 1.05, darkM, 6, umbTilt); shaft.position.y = 0.4; const tipS = cyl(0.005, 0.03, 0.18, darkM, 6, umbTilt); tipS.position.y = 1.0;
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 6, 12, Math.PI), toon("umbH", { color: "#6a3a22" })); hd.position.set(0.08, -0.1, 0); hd.rotation.z = Math.PI; add(hd, umbTilt); }

  // ================= PARTICLES =================
  const NR = 2600, rGeo = new THREE.BufferGeometry(), rPos = new Float32Array(NR * 3); rGeo.setAttribute("position", new THREE.BufferAttribute(rPos, 3));
  const rain = new THREE.Points(rGeo, new THREE.PointsMaterial({ size: 0.07, map: dotTex, transparent: true, depthWrite: false, color: "#d8e4ff", sizeAttenuation: true, fog: false })); rain.frustumCulled = false; scene.add(rain);
  const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };
  const birdsLight = new THREE.PointLight("#fff0d0", 0, 10); scene.add(birdsLight);

  return {
    update(st, f, shot) {
      const set = shot.set; town.visible = set === "town"; ub.visible = set === "umb";
      // cranes
      Y.slew.rotation.y = st.yawY ?? 0; Rc.slew.rotation.y = st.yawR ?? 0;
      Y.trolley.position.z = st.trolleyY ?? 30; Rc.trolley.position.z = st.trolleyR ?? 9;
      const hy = st.hookY ?? 7, hr = st.hookR ?? 6; Y.hook.position.y = -hy; Y.rope.scale.y = hy; Y.rope.position.y = -hy / 2;
      Rc.hook.position.y = -hr; Rc.rope.scale.y = hr; Rc.rope.position.y = -hr / 2;
      Y.hook.rotation.x = st.hookSwing ?? 0; Rc.hook.rotation.x = 0;
      lever.userData.arm.rotation.x = -1.1 * (st.lever ?? 0) + 0.5; pads.forEach((p, i) => (p.position.z = (i ? 1 : -1) * (0.42 + 0.4 * (st.pads ?? 0))));
      const tl = st.tilt ?? 0; Rc.tiltG.rotation.z = tl; Rc.tiltG.position.y = 1.2 + (st.tiltLift ?? 0);
      const dr = st.droop ?? 0; Rc.jibRoot.rotation.x = 0.05 * dr + (st.jibShake ?? 0); Rc.outer.rotation.x = 0.35 * dr; Rc.outer.rotation.y = -0.25 * dr;
      Rc.slew.rotation.x = st.slewShakeR ?? 0; Y.jibRoot.rotation.x = st.jibBobY ?? 0;
      locks.forEach((l, i) => (l.visible = (st.locks ?? 3) > i)); chains.visible = st.chains !== false;
      bolts.forEach((b, i) => { const p = (st.boltsOut ?? 0) * 8 > i; b.position.y = HR - 1.2 + (p ? 0.25 : 0); b.visible = !(st.boltsGone && p); });
      // curtains + laundry
      const cu = st.curtains ?? 0; curtains.forEach(({ c, s }) => { c.position.x = WIN[0] - RHOUSE[0] + s * (0.66 + 0.95 * cu); c.scale.x = 1 - 0.45 * cu; });
      const wd = st.wind ?? 0, lf = st.laundry ?? 0;
      laundry.forEach((g, i) => { const t = Math.max(0, lf * 5 - i * 0.6); g.visible = t < 1.4;
        g.rotation.x = -wd * (0.5 + 0.35 * Math.sin(f * 0.6 + i)); g.position.set(8 + i * 2.8 - 9 * t * t, 2.28 + 4 * t, 26 + 2 * t * Math.sin(i)); g.rotation.z = 3 * t; });
      // wind: trees + bins
      treeG.forEach((g, i) => { g.rotation.z = wd * (0.1 + 0.05 * Math.sin(f * 0.3 + i)); g.rotation.x = wd * 0.03 * Math.sin(f * 0.23 + i * 2); });
      bins.forEach((b, i) => { const roll = st.binRoll ?? 0; b.g.position.x = b.x - roll * (6 + 3 * i); b.g.rotation.z = roll > 0.02 ? Math.PI / 2 : 0; b.g.rotation.x = roll * 6; b.g.position.y = roll > 0.02 ? 0.4 : 0; });
      heroWin.forEach((w) => (w.visible = st.heroWin !== false));
      // umbrella
      const u = st.umb || { yaw: 0, pitch: 0, roll: 0, p: [0, 0, 0] };
      umb.position.set(u.p[0] - UX, u.p[1], u.p[2]); umb.rotation.set(0, u.yaw ?? 0, 0); umbTilt.rotation.set(u.pitch ?? 0, 0, u.roll ?? 0);
      // rain
      const rn = st.rain ?? 0; rain.visible = rn > 0.01;
      if (rain.visible) { const c = st.rainC || [0, 10, 0], sp = st.rainR ?? 26, n = Math.floor(NR * rn);
        for (let k = 0; k < NR; k++) { if (k >= n) { rPos[k * 3] = 9e5; continue; } const t = (hsh(k) + f * (0.03 + 0.01 * hsh(k + 3))) % 1;
          rPos[k * 3] = c[0] + (hsh(k + 1) - 0.5) * sp * 2 - t * 10 * wd + 5 * wd; rPos[k * 3 + 1] = c[1] + sp * 0.6 - t * sp * 1.2; rPos[k * 3 + 2] = c[2] + (hsh(k + 2) - 0.5) * sp * 2; }
        rGeo.attributes.position.needsUpdate = true; rain.material.size = st.rainSize ?? 0.08; }
    },
  };
}
