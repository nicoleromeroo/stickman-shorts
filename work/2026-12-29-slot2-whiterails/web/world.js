// "Painting Railway Tracks White in a Heatwave" world. Sets (far apart):
//  rail (origin): two parallel single tracks along z through golden wheat fields. HIS track at x = HX (plain steel, heats up and
//    buckles into a sideways S between z = BZ0..BZ1), HER track at x = RX (rails turn white behind her paint front st.paint).
//    Ballast, sleepers, telegraph poles, a red signal, a country station far away, farm, hay bales, hills, a big sun.
//    A post with a station clock + a big thermometer (st.temp, st.clock hours). Two diesel trains: his red, hers yellow/white
//    (with a white wedding ribbon on the nose when st.ribbon). Her 3D paint roller + bucket, her parasol.
//  carpark (x = CX): asphalt, a black car and a white car in the sun.
// state: paint (z of her paint front), heat 0..1 (his rail glow), buckle 0..1 (S amplitude), shake (sleeper jitter),
//   temp (°C), clock (hours, 9..15), his/her {z (front), vis}, ribbon, roller {head:[x,y,z], hand:[x,y,z]}, stretch 0..1.
export const HX = -2, RX = 2, G = 0.72, RT = 0.62;      // track centres, half gauge, rail top height
export const BZ0 = -110, BZ1 = -50;                       // buckle zone on HIS track
export const CX = 3000;
export const POST = [5.4, 0, -18];                        // clock + thermometer post
export const PARA = [4.9, 0, -30];                        // her parasol
export const CAR_B = [CX - 1.7, 0, 0], CAR_W = [CX + 1.7, 0, 0];
const BEND_A = 2.3;
/** sideways offset of HIS track at z for buckle amount b (0..1): an S, zero at both ends of the zone */
export const bendAt = (z, b) => { if (b <= 0 || z <= BZ0 || z >= BZ1) return 0; const u = (z - BZ0) / (BZ1 - BZ0); return BEND_A * b * Math.sin(2 * Math.PI * u) * Math.pow(Math.sin(Math.PI * u), 0.8); };
export const TRAIN_LEN = 44;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, tree, hills } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const merge = (list) => { const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return out; };
  const V = (a) => new THREE.Vector3(...a);
  const bx = (c, s, ry = 0) => [BOX, new THREE.Matrix4().compose(V(c), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(s))];
  const beam = (a, b, t) => { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize());
    return [BOX, new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(t, t, L))]; };
  const meshOf = (list, mat, parent = scene) => add(new THREE.Mesh(merge(list), mat), parent);
  const box = (mat, parent = scene) => add(new THREE.Mesh(BOX, mat), parent);

  // ---------- painters ----------
  const wheat = P.ctex("wheatG", 512, 512, (g, r, W, H) => { g.fillStyle = "#e8b434"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 1400; k++) { g.fillStyle = r() < 0.5 ? "#f6cc4a" : "#d49a26"; const x = r() * W, y = r() * H; g.fillRect(x, y, 2, 6 + r() * 8); }
    for (let k = 0; k < 60; k++) { g.fillStyle = "rgba(160,100,20,0.35)"; g.fillRect(0, r() * H, W, 2); } });
  const stalks = P.ctex("wheatS", 256, 256, (g, r, W, H) => { g.fillStyle = "#d89a24"; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 6) { g.fillStyle = P.jit(r, "#f2c442", 0.08); g.fillRect(x, 30 + r() * 30, 3, H); g.fillStyle = "#fbe07a"; g.beginPath(); g.ellipse(x + 1.5, 26 + r() * 30, 3.5, 12, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(120,70,10,0.4)"; g.fillRect(0, H - 40, W, 40); });
  const dirt = P.ctex("dirtR", 256, 256, (g, r, W, H) => { g.fillStyle = "#c89a62"; g.fillRect(0, 0, W, H); for (let k = 0; k < 500; k++) { g.fillStyle = P.jit(r, "#b0844e", 0.1); g.fillRect(r() * W, r() * H, 4, 3); } });
  const asphalt = P.ctex("asph", 256, 256, (g, r, W, H) => { g.fillStyle = "#4a4652"; g.fillRect(0, 0, W, H); for (let k = 0; k < 700; k++) { g.fillStyle = P.jit(r, "#5a5662", 0.1); g.fillRect(r() * W, r() * H, 3, 3); } });
  const winTex = (key, frame) => P.ctex("win" + key, 512, 64, (g, r, W, H) => { g.fillStyle = frame; g.fillRect(0, 0, W, H);
    for (let x = 6; x < W; x += 64) { g.fillStyle = "#2a3a5a"; g.fillRect(x, 6, 52, H - 12); g.fillStyle = "#6a8ac8"; g.fillRect(x + 6, 10, 14, H - 22); } });
  const thermoTex = P.ctex("thermoB", 128, 512, (g, r, W, H) => { g.fillStyle = "#f8f6ee"; g.fillRect(0, 0, W, H); g.fillStyle = "#c8c4b8"; g.fillRect(0, 0, W, 6); g.fillRect(0, H - 6, W, 6);
    g.fillStyle = "#241726"; g.font = "bold 30px Arial"; g.textAlign = "right"; g.textBaseline = "middle";
    for (let t = 20; t <= 40; t += 5) { const y = 440 - (t - 20) * 18; g.fillRect(80, y - 2, 30, 4); g.fillText(String(t), 74, y); }
    for (let t = 20; t <= 40; t++) { const y = 440 - (t - 20) * 18; g.fillRect(92, y - 1, 18, 2); }
    g.font = "bold 34px Arial"; g.textAlign = "center"; g.fillText("°C", 64, 40); });
  const clockTex = P.ctex("clockF", 256, 256, (g) => { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = "#241726"; g.lineWidth = 12; g.stroke();
    g.fillStyle = "#241726"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.save(); g.translate(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); g.rotate(a); g.fillRect(-5, -14, 10, 28); g.restore(); } }, { repeat: false });
  const stripes = P.ctex("paraS", 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#ff9a1a"; g.fillRect(i * 32, 0, 32, 64); } });

  const wheatM = toon("wheatM", { map: wheat }), stalkM = toon("stalkM", { map: stalks }), dirtM = toon("dirtM", { map: dirt }), ballM = toon("ballM", { map: P.gravel(), color: "#a8acb8" });
  const sleeperM = toon("sleepM", { color: "#8a8478" }), steelM = toon("steelR", { color: "#5a3a2e" }), topM = toon("railTop", { color: "#8a8a94" });
  const hisRailM = toon("hisRail", { color: "#7a6656" }), hisTopM = toon("hisTop", { color: "#d4d8e0" });
  const whiteM = toon("whiteP", { color: "#ffffff" }), darkM = toon("darkW", { color: "#2e2a36" }), woodM = toon("woodW", { color: "#8a5a34" });
  const redM = toon("redW", { color: "#e0362a" }), poleM = toon("poleW", { color: "#6a4a30" }), greyM = toon("greyW", { color: "#9a9aa4" });

  // ================= RAIL SET =================
  const rail = grp(0);
  const Z0 = -720, Z1 = 420;
  { const g = tbox(3000, 1, 3000, wheatM, [10, 10], rail); g.position.set(0, -0.5, -300); g.castShadow = false;
    const d = tbox(18, 0.06, Z1 - Z0, dirtM, [4, 4], rail); d.position.set(0, 0.02, (Z0 + Z1) / 2); d.castShadow = false;
    for (const x of [HX, RX]) { const b = tbox(3.4, 0.3, Z1 - Z0, ballM, [2, 2], rail); b.position.set(x, 0.15, (Z0 + Z1) / 2); b.castShadow = false;
      const sh = tbox(4.4, 0.12, Z1 - Z0, ballM, [2, 2], rail); sh.position.set(x, 0.06, (Z0 + Z1) / 2); sh.castShadow = false; } }
  // standing wheat on both sides (blocks with stalk texture), a few gaps for farm tracks
  const wheatRows = [];
  for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const x0 = s * (9.5 + k * 14), w = 12; for (let z = Z0; z < Z1; z += 160) {
    const len = 150, row = grp(x0 + s * w / 2, 0, z + len / 2, rail); const b = tbox(w, 1.0 + 0.15 * (k % 2), len, stalkM, [3, 1.1], row); b.position.y = 0.5; b.castShadow = k === 0; wheatRows.push(row); } }
  // sleepers (static parts merged), buckle zone individual
  const SP = 0.65, slp = [], bendSleepers = [];
  for (const x of [HX, RX]) for (let z = Z0; z < Z1; z += SP) { if (x === HX && z > BZ0 && z < BZ1) continue; slp.push(bx([x, 0.38, z], [2.6, 0.16, 0.26])); }
  meshOf(slp, sleeperM, rail);
  for (let z = BZ0 + SP / 2; z < BZ1; z += SP) { const m = box(sleeperM, rail); m.scale.set(2.6, 0.16, 0.26); m.position.set(HX, 0.38, z); bendSleepers.push({ m, z }); }
  // rails. HIS: static parts + 1 m segment groups in the buckle zone.
  const hisStatic = [];
  for (const s of [-1, 1]) for (const [a, b] of [[Z0, BZ0], [BZ1, Z1]]) { hisStatic.push(bx([HX + s * G, RT - 0.08, (a + b) / 2], [0.08, 0.16, b - a])); }
  meshOf(hisStatic, hisRailM, rail);
  meshOf([-1, 1].flatMap((s) => [[Z0, BZ0], [BZ1, Z1]].map(([a, b]) => bx([HX + s * G, RT + 0.005, (a + b) / 2], [0.05, 0.02, b - a]))), hisTopM, rail);
  const segs = [];
  for (let z = BZ0 + 0.5; z < BZ1; z += 1) for (const s of [-1, 1]) { const g = grp(HX + s * G, 0, z, rail);
    const r = box(hisRailM, g); r.scale.set(0.08, 0.16, 1.04); r.position.y = RT - 0.08; const t = box(hisTopM, g); t.scale.set(0.05, 0.02, 1.04); t.position.y = RT + 0.005; segs.push({ g, z, s }); }
  // HER rails: white behind the paint front (z > paint), plain steel ahead
  const herW = [], herS = [];
  for (const s of [-1, 1]) { const w = box(whiteM, rail), wt = box(whiteM, rail), st = box(steelM, rail), stt = box(topM, rail);
    herW.push([w, wt, s]); herS.push([st, stt, s]); }
  const setPaint = (pz) => { pz = Math.max(Z0 + 0.1, Math.min(Z1 - 0.1, pz));
    for (const [w, wt, s] of herW) { w.scale.set(0.085, 0.165, Z1 - pz); w.position.set(RX + s * G, RT - 0.08, (Z1 + pz) / 2); wt.scale.set(0.06, 0.02, Z1 - pz); wt.position.set(RX + s * G, RT + 0.006, (Z1 + pz) / 2); }
    for (const [st, stt, s] of herS) { st.scale.set(0.08, 0.16, pz - Z0); st.position.set(RX + s * G, RT - 0.08, (Z0 + pz) / 2); stt.scale.set(0.05, 0.02, pz - Z0); stt.position.set(RX + s * G, RT + 0.005, (Z0 + pz) / 2); } };
  // expansion marks (K shot): a chalk tick on a sleeper and a red mark on HIS rail that slides
  const chalk = box(whiteM, rail); chalk.scale.set(0.04, 0.02, 0.3); chalk.position.set(HX + G + 0.16, 0.47, -30);
  const redMark = box(redM, rail); redMark.scale.set(0.1, 0.17, 0.035); redMark.position.set(HX + G, RT - 0.075, -30);

  // telegraph poles along HIS outer side, with wires
  const poles = [], wires = [];
  for (let z = Z0 + 10; z < Z1; z += 36) { poles.push(bx([-8.5, 3.6, z], [0.24, 7.2, 0.24]), bx([-8.5, 6.9, z], [1.8, 0.14, 0.14]));
    if (z + 36 < Z1) for (const dx of [-0.75, 0.75]) wires.push(beam([-8.5 + dx, 7.02, z], [-8.5 + dx, 6.9, z + 18], 0.025), beam([-8.5 + dx, 6.9, z + 18], [-8.5 + dx, 7.02, z + 36], 0.025)); }
  meshOf(poles, poleM, rail); meshOf(wires, darkM, rail);
  // signal before the buckle zone (for trains coming from -z)
  const sig = grp(HX - 2.6, 0, BZ0 - 70, rail);
  { const p = cyl(0.1, 0.12, 4.6, greyM, 8, sig); p.position.y = 2.3; const h = tbox(0.5, 1.1, 0.4, darkM, [1, 1], sig); h.position.y = 4.7;
    const l1 = sph(0.15, toon("sigR", { color: "#ff3a2a", emissive: 0x801010 }), sig, 10); l1.position.set(0, 4.95, -0.22); const l2 = sph(0.15, toon("sigG", { color: "#3ad86a", emissive: 0x104018 }), sig, 10); l2.position.set(0, 4.5, -0.22); }
  // small country station far away on HER side
  const stn = grp(9, 0, -470, rail);
  { const pl = tbox(5, 0.9, 60, toon("platM", { color: "#d8ccb4" }), [3, 3], stn); pl.position.set(-2.2, 0.45, 0);
    const b = tbox(6, 4, 10, toon("stnW", { map: P.facade("stn", "#f2e2c4", "#2a6ad0", false) }), [3, 3.4], stn); b.position.set(3, 2, 0);
    frustum([3, 0], [6.8, 10.8], 4, [3, 0], [0.4, 10.8], 6.2, toon("stnR", { color: "#d8442a" }), [3, 3], stn);
    const cn = tbox(3.4, 0.25, 8, toon("canop", { color: "#2a6ad0" }), [3, 3], stn); cn.position.set(-1.4, 3.4, 0); }
  // farm: red barn, white house, hay bales, trees
  const farm = (x, z, ry) => { const g = grp(x, 0, z, rail); g.rotation.y = ry; const b = tbox(12, 7, 9, toon("barnM", { map: P.wood("barn", "#c8342a") }), [3, 3], g); b.position.y = 3.5;
    frustum([0, 0], [12.6, 9.6], 7, [0, 0], [12.6, 0.4], 11, toon("barnR", { color: "#5a4a4a" }), [3, 3], g);
    const h = tbox(8, 6, 7, toon("farmH", { map: P.facade("fh", "#f6f0e2", "#3a7a4a", false) }), [3, 3.4], g); h.position.set(14, 3, 0); frustum([14, 0], [8.6, 7.6], 6, [14, 0], [8.6, 0.4], 9, toon("farmR", { color: "#c86a2a" }), [3, 3], g); };
  farm(-70, -160, 0.3); farm(80, -330, -0.5);
  const hayM = toon("hayM", { color: "#f2c85a" });
  for (const [x, z] of [[-24, -40], [-30, -46], [26, -70], [34, -64], [-40, -120], [22, 20], [-26, 40], [40, -200], [-50, -260]]) { const h = cyl(0.9, 0.9, 1.3, hayM, 16, rail); h.rotation.z = Math.PI / 2; h.position.set(x, 1.25, z); }
  const treeG = [];
  for (const [x, z, s] of [[-30, -90, 1.3], [-34, -96, 1.0], [28, -150, 1.4], [60, -60, 1.6], [-90, -30, 1.8], [-62, 10, 1.2], [90, 40, 1.6], [-110, -300, 2], [130, -260, 2], [16, -600, 1.6], [-20, -560, 1.4]]) treeG.push(tree(x, z, s, rail));
  hills(0, -300, 28, 1000);
  // clock + thermometer post
  const post = grp(POST[0], 0, POST[2], rail); post.rotation.y = 0.55;
  { const p = cyl(0.09, 0.11, 4.2, darkM, 8, post); p.position.y = 2.1; const b = tbox(0.55, 1.9, 0.08, toon("thermB", { map: thermoTex }), [0.55, 1.9], post); b.position.set(0, 2.2, 0.14);
    const tube = tbox(0.07, 1.5, 0.05, toon("tubeM", { color: "#e8f4ff" }), [1, 1], post); tube.position.set(0.15, 2.25, 0.2);
    const bulb = sph(0.08, toon("bulbM", { color: "#e8302a" }), post, 10); bulb.position.set(0.15, 1.42, 0.2);
    const cd = cyl(0.42, 0.42, 0.12, darkM, 28, post); cd.rotation.x = Math.PI / 2; cd.position.set(0, 3.9, 0.06);
    const face = add(new THREE.Mesh(new THREE.CircleGeometry(0.38, 32), toon("clockM", { map: clockTex })), post); face.position.set(0, 3.9, 0.13); }
  const column = box(toon("colM", { color: "#e8302a" }), post); column.position.set(0.15, 0, 0.21);
  const hrH = grp(0, 3.9, 0.15, post), mnH = grp(0, 3.9, 0.16, post);
  { const h = box(darkM, hrH); h.scale.set(0.05, 0.22, 0.02); h.position.y = 0.09; const m = box(darkM, mnH); m.scale.set(0.035, 0.32, 0.02); m.position.y = 0.14; }
  // parasol, bucket, roller
  const para = grp(PARA[0], 0, PARA[2], rail);
  { const p = cyl(0.04, 0.04, 2.4, whiteM, 6, para); p.position.y = 1.2; const c = add(new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.55, 16, 1, true), toon("paraM", { map: stripes, side: THREE.DoubleSide })), para); c.position.y = 2.5;
    const ch = tbox(0.6, 0.06, 0.6, toon("chairM", { color: "#2a8ad8" }), [1, 1], para); ch.position.set(0.3, 0.5, 0.4); for (const [dx, dz] of [[0.05, 0.15], [0.55, 0.15], [0.05, 0.65], [0.55, 0.65]]) { const l = cyl(0.025, 0.025, 0.5, greyM, 5, para); l.position.set(dx, 0.25, dz); }
    const cool = tbox(0.5, 0.4, 0.35, toon("coolM", { color: "#e8302a" }), [1, 1], para); cool.position.set(-0.6, 0.2, 0.5); }
  const bucket = grp(0, 0, 0, rail);
  { const b = cyl(0.2, 0.17, 0.36, toon("bucketM", { color: "#d8dce8" }), 16, bucket); b.position.y = 0.18; const p = add(new THREE.Mesh(new THREE.CircleGeometry(0.18, 20), whiteM), bucket); p.rotation.x = -Math.PI / 2; p.position.y = 0.34;
    const drip = tbox(0.06, 0.2, 0.02, whiteM, [1, 1], bucket); drip.position.set(0.12, 0.25, 0.17); }
  const roller = grp(0, 0, 0, rail), handle = box(toon("handleM", { color: "#e8b02a" }), rail);
  { const r = cyl(0.11, 0.11, 0.3, whiteM, 16, roller); r.rotation.z = Math.PI / 2; const fr = cyl(0.015, 0.015, 0.36, greyM, 5, roller); fr.rotation.z = Math.PI / 2; }

  // ================= TRAINS =================
  const train = (key, body, band, ribbon) => { const g = grp(0, 0, -9999, rail), bodyM = toon("tb" + key, { color: body }), bandM = toon("tw" + key, { map: winTex(key, band) });
    const L = 21.5;
    for (let c = 0; c < 2; c++) { const z = -1.2 - c * (L + 0.6) - L / 2;
      const b = box(bodyM, g); b.scale.set(2.9, 2.9, L); b.position.set(0, 2.45, z);
      const w = box(bandM, g); w.scale.set(2.94, 0.8, L - 1.5); w.position.set(0, 2.85, z); w.material.map.repeat.set(L / 8, 1);
      const st = box(toon("ts" + key, { color: band }), g); st.scale.set(2.95, 0.25, L); st.position.set(0, 1.6, z);
      const rf = box(greyM, g); rf.scale.set(2.6, 0.25, L - 1); rf.position.set(0, 4.0, z);
      const ac = box(greyM, g); ac.scale.set(1.4, 0.4, 3); ac.position.set(0, 4.25, z + 4);
      const uf = box(darkM, g); uf.scale.set(2.5, 0.6, L - 2); uf.position.set(0, 0.95, z);
      for (const dz of [-L / 2 + 2.5, L / 2 - 2.5]) { const bo = box(darkM, g); bo.scale.set(2.2, 0.5, 2.6); bo.position.set(0, 0.75, z + dz);
        for (const s of [-1, 1]) for (const wz of [-0.9, 0.9]) { const wh = cyl(0.42, 0.42, 0.14, toon("wheelM", { color: "#3a3640" }), 14, g); wh.rotation.z = Math.PI / 2; wh.position.set(s * G, 0.92 - 0.3, z + dz + wz); } }
      for (const dz of [-L / 2 + 1.4, L / 2 - 1.4]) for (const s of [-1, 1]) { const d = box(toon("door" + key, { color: band }), g); d.scale.set(0.05, 2.1, 1.2); d.position.set(s * 1.46, 2.15, z + dz); } }
    // nose (front at local z = 0): lower block, sloped windscreen, roof cap, headlights
    const nb = box(bodyM, g); nb.scale.set(2.9, 1.9, 1.2); nb.position.set(0, 1.95, -0.6);
    const ws = box(toon("ws" + key, { color: "#22304a" }), g); ws.scale.set(2.7, 1.25, 0.12); ws.position.set(0, 3.35, -0.55); ws.rotation.x = -0.35;
    const wsf = box(bodyM, g); wsf.scale.set(2.9, 1.4, 0.5); wsf.position.set(0, 3.3, -0.95); wsf.rotation.x = -0.35;
    const cap = box(bodyM, g); cap.scale.set(2.9, 0.35, 0.9); cap.position.set(0, 3.95, -0.95);
    const yel = box(toon("nose" + key, { color: key === "his" ? "#ffd21a" : "#ffffff" }), g); yel.scale.set(2.92, 1.0, 0.1); yel.position.set(0, 1.5, 0.02);
    const lights = []; for (const s of [-1, 1]) { const l = sph(0.16, toon("hl" + key, { color: "#fff8d0", emissive: 0x806a30 }), g, 10); l.position.set(s * 0.95, 1.55, 0.08); lights.push(l); }
    const buf = box(darkM, g); buf.scale.set(2.2, 0.35, 0.3); buf.position.set(0, 0.95, 0.1);
    const wiper = box(darkM, g); wiper.scale.set(0.05, 0.7, 0.05); wiper.position.set(0.5, 3.3, -0.43); wiper.rotation.set(-0.35, 0, 0.6);
    let rib = null;
    if (ribbon) { rib = grp(0, 0, 0, g); const ribM = toon("ribbon", { color: "#ffffff" });
      for (const s of [-1, 1]) { const r = box(ribM, rib); r.scale.set(0.16, 2.0, 0.05); r.position.set(s * 0.72, 2.7, 0.12); r.rotation.z = s * 0.72;
        const loop = add(new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.09, 8, 20), ribM), rib); loop.position.set(s * 0.42, 1.95, 0.2); loop.scale.set(1.1, 0.7, 0.6);
        const tail = box(ribM, rib); tail.scale.set(0.14, 0.75, 0.04); tail.position.set(s * 0.2, 1.45, 0.2); tail.rotation.z = s * 0.35; }
      const knot = sph(0.17, ribM, rib, 10); knot.position.set(0, 1.95, 0.24); }
    return { g, rib };
  };
  const HIS = train("his", "#d8342a", "#f4f0e8", false), HER = train("her", "#ffc21a", "#ffffff", true);

  // ================= CAR PARK =================
  const cp = grp(CX);
  { const a = tbox(80, 0.2, 80, toon("asphM", { map: asphalt }), [4, 4], cp); a.position.y = -0.1; a.castShadow = false;
    for (const x of [-3.4, 0, 3.4]) { const l = tbox(0.12, 0.02, 5, whiteM, [1, 1], cp); l.position.set(x, 0.01, 0); }
    const wall = tbox(30, 1.2, 0.6, toon("cpWall", { map: P.wood("cpw", "#d8b890") }), [2, 2], cp); wall.position.set(0, 0.6, -4.5);
    const hedge = tbox(30, 1.6, 1.4, toon("hedge", { map: P.grass("hdg", "#4a9a3a") }), [2, 2], cp); hedge.position.set(0, 2.0, -5.2);
    for (let i = 0; i < 5; i++) tree(-12 + i * 6, -9, 1.2 + (i % 2) * 0.3, cp);
    const sh = tbox(16, 0.35, 40, toon("shopW", { map: P.facade("shop", "#f6d8b4", "#d8442a", false) }), [3, 3], cp); sh.position.set(-22, 4, -20); sh.scale.y = 30; }
  const car = (x, col, key) => { const g = grp(x, 0, 0, cp), m = toon("car" + key, { color: col });
    const b = box(m, g); b.scale.set(1.8, 0.7, 4.3); b.position.y = 0.65;
    const c = frustum([0, -0.2], [1.7, 2.6], 1.0, [0, -0.1], [1.4, 1.7], 1.6, m, [2, 2], g);
    const w = frustum([0, -0.2], [1.72, 2.4], 1.05, [0, -0.1], [1.42, 1.5], 1.55, toon("carGlass", { color: "#3a4a6a" }), [2, 2], g); w.scale.set(1.01, 1, 1.01);
    for (const sx of [-0.85, 0.85]) for (const sz of [-1.35, 1.35]) { const wh = cyl(0.34, 0.34, 0.24, toon("tyre", { color: "#222028" }), 14, g); wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.34, sz); }
    for (const s of [-1, 1]) { const hl = sph(0.1, toon("chl", { color: "#fff8d0" }), g, 8); hl.position.set(s * 0.6, 0.75, 2.16); } return g; };
  car(CAR_B[0] - CX, "#1e1c24", "black"); car(CAR_W[0] - CX, "#f8f8f4", "white");

  return {
    update(st, f, shot) {
      const set = shot.set; rail.visible = set === "rail"; cp.visible = set === "carpark";
      setPaint(st.paint ?? 0);
      const h = st.heat ?? 0; hisRailM.color.setRGB(0.35 + 0.65 * h, 0.23 + 0.05 * h, 0.18 - 0.1 * h); hisRailM.emissive.setRGB(0.55 * h, 0.12 * h, 0.0);
      hisTopM.color.setRGB(0.54 + 0.46 * h, 0.54 + 0.0 * h, 0.58 - 0.4 * h); hisTopM.emissive.setRGB(0.5 * h, 0.15 * h, 0);
      const b = st.buckle ?? 0, sh = st.shake ?? 0;
      for (const s of segs) { const d0 = bendAt(s.z - 0.5, b), d1 = bendAt(s.z + 0.5, b), j = sh * 0.025 * Math.sin(f * 2.1 + s.z * 3);
        s.g.position.set(HX + s.s * G + (d0 + d1) / 2 + j, j * 0.4, s.z); s.g.rotation.y = Math.atan2(d1 - d0, 1); }
      for (const s of bendSleepers) { const d0 = bendAt(s.z - 0.3, b), d1 = bendAt(s.z + 0.3, b), j = sh * 0.03 * Math.sin(f * 2.3 + s.z * 5);
        s.m.position.set(HX + (d0 + d1) / 2 + j, 0.38 + Math.abs(j) * 0.5, s.z); s.m.rotation.y = Math.atan2(d1 - d0, 0.6); }
      redMark.position.z = -30 + 0.22 * (st.stretch ?? 0);
      // clock + thermometer
      const T = st.temp ?? 25, top = (T - 20) / 20; column.scale.set(0.05, Math.max(0.02, 0.1 + 1.33 * top), 0.04); column.position.y = 1.42 + column.scale.y / 2;
      const hr = st.clock ?? 9; hrH.rotation.z = -((hr % 12) / 12) * Math.PI * 2; mnH.rotation.z = -((hr % 1)) * Math.PI * 2;
      // trains
      for (const [T2, s, x] of [[HIS, st.his, HX], [HER, st.her, RX]]) { if (!s || !s.vis) { T2.g.visible = false; continue; } T2.g.visible = true; T2.g.position.set(x, 0, s.z); }
      if (HER.rib) HER.rib.visible = !!st.ribbon;
      // roller + bucket
      const R = st.roller; roller.visible = handle.visible = bucket.visible = !!R;
      if (R) { roller.position.set(...R.head); roller.rotation.x = -(R.head[2] * 9); const A = V(R.head), B = V(R.hand), d = B.clone().sub(A);
        handle.position.copy(A.clone().add(B).multiplyScalar(0.5)); handle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); handle.scale.set(0.04, 0.04, d.length());
        bucket.position.set(RX + 1.95, 0.12, R.head[2] + 1.6); }
      wheatRows.forEach((g, i) => { g.rotation.z = 0.006 * Math.sin(f * 0.05 + i); });
      treeG.forEach((g, i) => { g.rotation.z = 0.012 * Math.sin(f * 0.04 + i); });
    },
  };
}
