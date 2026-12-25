// "She Watered Her Strawberries in a Freeze" world. Sets (far apart):
//  field (origin): her strawberry rows (x<0) glazed in ice under sprinklers + floodlamps, a fence at x=0, his rows (x>0)
//    under 40 patchwork blankets, his house with warm windows, her red barn, snowy pines, hills, moon + stars, falling snow.
//  macro (x=MX): one giant hero strawberry plant on a straw bed (drops, ice shell, icicles, igloo cutaway, cracking ice).
//  kitchen (x=KX): a table with a glass of juice and a melting ice cube.
// state (from story.worldAt): ice 0..1, mush 0..1, winOn, clockH (hours), wind 0..1, sprOn 0..1, sprStall 0..1,
//   bl: [[x,y,z,rx,ry,rz,sy] x40] blanket poses, jet: {o,d} hose jet, macro: {...}, cube 0..1 (melt), snow bool
export const MX = 2000, KX = 4000;
export const HER_ROWS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => -1.6 - 1.5 * k);
export const HIS_ROWS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 1.6 + 1.5 * k);
export const SPR = []; for (const x of [-3.85, -6.85, -9.85]) for (const z of [4, -4, -12, -20, -28]) SPR.push([x, z]);
export const BLANKETS = []; for (let r = 0; r < 8; r++) for (let j = 0; j < 5; j++) BLANKETS.push([HIS_ROWS[r], 5.0 - j * 2.05]);
export const CLOCK = [-0.7, 3.2, -5.0];
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at } = api;
  const grp = (x, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); return g; };
  const merge = (list) => { // list of [geometry, matrix] -> one non-indexed BufferGeometry
    const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    return out;
  };
  const M4 = (x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), new THREE.Vector3(sx, sy, sz));

  // ---------- painters ----------
  const snowTex = P.ctex("snowS", 256, 256, (g, r, W, H) => { g.fillStyle = "#eef3fd"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#d8e2f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); } });
  const strawTex = P.ctex("strawS", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8904a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { g.strokeStyle = P.jit(r, i % 3 ? "#d8b060" : "#8a6a32", 0.08); g.lineWidth = 2 + r() * 2; const x = r() * W, y = r() * H, a = (r() - 0.5) * 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); g.stroke(); } });
  const quilt = (i) => P.ctex("quilt" + i, 256, 256, (g, r, W, H) => {
    const pal = [["#e0574a", "#f2c14e", "#4f8fd0", "#f4efe2"], ["#7a5ac8", "#f28ab0", "#5ab890", "#f4efe2"], ["#e8893a", "#3a8a8a", "#d8d0b8", "#c0392b"], ["#4a6ad0", "#f0e0b0", "#c85050", "#6aa84a"]][i % 4];
    const n = 4, s = W / n; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { g.fillStyle = pal[(a * 3 + b * 2 + i) % 4]; g.fillRect(a * s, b * s, s, s);
      if ((a + b + i) % 3 === 0) { g.fillStyle = "rgba(255,255,255,0.35)"; for (let k = 0; k < 4; k++) g.fillRect(a * s + 6 + k * 15, b * s + 6, 6, s - 12); } }
    g.strokeStyle = "#2a1a2a"; g.lineWidth = 4; g.setLineDash([8, 6]); for (let a = 0; a <= n; a++) { g.beginPath(); g.moveTo(a * s, 0); g.lineTo(a * s, H); g.stroke(); g.beginPath(); g.moveTo(0, a * s); g.lineTo(W, a * s); g.stroke(); } });
  const barnTex = P.ctex("barnS", 256, 256, (g, r, W, H) => { g.fillStyle = "#b8302c"; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 21) { g.fillStyle = P.jit(r, "#a82a26", 0.05); g.fillRect(x, 0, 19, H); g.fillStyle = "#6a1612"; g.fillRect(x + 19, 0, 2, H); } });
  const houseTex = P.ctex("houseS", 256, 256, (g, r, W, H) => { g.fillStyle = "#e8d6b0"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 18) { g.fillStyle = "#c8b48c"; g.fillRect(0, y + 16, W, 2); } });
  const brickTex = P.ctex("iceBrick", 256, 256, (g, r, W, H) => { g.fillStyle = "#d4ecff"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 42) for (let x = -((y / 42) % 2) * 32; x < W; x += 64) { g.fillStyle = P.jit(r, "#c4e2fc", 0.06); g.fillRect(x + 3, y + 3, 58, 36); g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(x + 8, y + 7, 20, 5); }
    g.strokeStyle = "#7aa8d8"; g.lineWidth = 4; for (let y = 0; y < H; y += 42) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } });
  const berryTex = P.ctex("berryS", 256, 256, (g, r, W, H) => { g.fillStyle = "#e3263a"; g.fillRect(0, 0, W, H);
    for (let y = 8; y < H; y += 26) for (let x = ((y / 26) % 2) * 13; x < W; x += 26) { g.fillStyle = "#ffe27a"; g.beginPath(); g.ellipse(x, y, 3, 5, 0, 0, 7); g.fill(); g.fillStyle = "rgba(120,0,20,0.35)"; g.beginPath(); g.arc(x, y + 6, 5, 0, 3.14); g.fill(); } });
  const mushTex = P.ctex("mushS", 256, 256, (g, r, W, H) => { g.fillStyle = "#5a3a2a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { g.fillStyle = P.jit(r, i % 2 ? "#4a2e22" : "#6a4a30", 0.08); g.beginPath(); g.ellipse(r() * W, r() * H, 8 + r() * 16, 5 + r() * 9, r() * 3, 0, 7); g.fill(); } });
  const dotTex = P.ctex("dotS", 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.55, "rgba(235,248,255,0.95)"); gr.addColorStop(1, "rgba(220,240,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, { repeat: false });

  const snowM = toon("snowS", { map: snowTex }), capM = toon("capS", { color: "#f4f8ff" }), strawM = toon("strawS", { map: strawTex });
  const woodM = toon("woodS", { color: "#7a5434" }), metalM = toon("metalS", { color: "#9aa4b4" }), brassM = toon("brassS", { color: "#d8a83a" });
  const leafM = toon("leafS", { color: "#3f9a52" }), leaf2M = toon("leaf2S", { color: "#5ab45a" }), berryM = toon("berryFS", { color: "#e8283c" });
  const hisLeafM = toon("hisLeafS", { color: "#3f9a52" }), hisBerryM = toon("hisBerryS", { color: "#e8283c" });
  const iceM = new THREE.MeshToonMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.3, depthWrite: false, emissive: "#102040" }); iceM.userData.ink = true;

  const pine = (x, z, s, parent) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.25, 0.35, 1.2, toon("ptrS", { color: "#5a3e2a" }), 8, g); t.position.y = 0.6;
    for (let i = 0; i < 4; i++) { const c = cyl(0.1, 2.3 - i * 0.48, 1.7, toon("pnS" + (i % 2), { color: i % 2 ? "#245a46" : "#2e6a50" }), 12, g); c.position.y = 1.5 + i * 1.05;
      const cap = cyl(0.1, 1.25 - i * 0.26, 0.38, capM, 12, g); cap.position.y = 2.2 + i * 1.05; }
    return g; };

  // ================= FIELD =================
  const field = grp(0);
  const gnd = tbox(500, 1, 500, snowM, [6, 6], field); gnd.position.set(0, -0.5, -60); gnd.castShadow = false;
  // beds
  for (const x of [...HER_ROWS, ...HIS_ROWS]) { const her = x < 0, L = her ? 46 : 11, zc = her ? -16 : 0.9;
    const b = tbox(0.95, 0.24, L, strawM, [1, 1], field); b.position.set(x, 0.12, zc); }
  // plants: merged geometry per material (her = iced, his = under blankets)
  const leafG = new THREE.SphereGeometry(0.16, 7, 5), berryG = new THREE.SphereGeometry(0.075, 8, 6), shellG = new THREE.SphereGeometry(0.27, 9, 6);
  const mk = (rows, z0, z1, tag) => { const L = [], L2 = [], B = [], S = []; let i = 0;
    for (const x of rows) for (let z = z0; z > z1; z -= 0.42) { i++; const j = Math.sin(i * 12.9898) * 0.5, j2 = Math.cos(i * 4.1);
      L.push([leafG, M4(x - 0.12, 0.3, z + 0.03 * j, 1, 0.55, 1)]); L2.push([leafG, M4(x + 0.12, 0.31, z - 0.05, 0.9, 0.5, 1)]); L.push([leafG, M4(x + 0.02 * j2, 0.36, z - 0.16, 0.8, 0.55, 0.8)]);
      B.push([berryG, M4(x - 0.3, 0.29, z + 0.05, 1, 1.25, 1)]); B.push([berryG, M4(x + 0.31, 0.29, z - 0.1, 1, 1.25, 1)]); B.push([berryG, M4(x + 0.05, 0.3, z + 0.22, 1, 1.25, 1)]);
      S.push([shellG, M4(x, 0.31, z - 0.03, 1.45, 0.66, 1.05)]); }
    const o = { leaves: new THREE.Mesh(merge(L), tag === "her" ? leafM : hisLeafM), leaves2: new THREE.Mesh(merge(L2), tag === "her" ? leaf2M : hisLeafM), berries: new THREE.Mesh(merge(B), tag === "her" ? berryM : hisBerryM) };
    for (const k in o) add(o[k], field);
    if (tag === "her") { o.shell = new THREE.Mesh(merge(S), iceM); add(o.shell, field); o.shell.castShadow = false; o.shell.renderOrder = 2; }
    return o; };
  const herP = mk(HER_ROWS, 7.6, -38, "her"), hisP = mk(HIS_ROWS, 6.2, -4.3, "his");
  // fence
  for (let z = 8; z > -36; z -= 2.2) { const p = tbox(0.14, 1.25, 0.14, woodM, [1, 1], field); p.position.set(0, 0.62, z); const c = tbox(0.2, 0.08, 0.2, capM, [1, 1], field); c.position.set(0, 1.28, z); }
  for (const y of [0.55, 1.05]) { const r = tbox(0.07, 0.12, 44, woodM, [1, 4], field); r.position.set(0, y, -14); }
  // sprinklers: riser + brass head + spinning arm
  const sprHeads = [];
  for (const [x, z] of SPR) { const g = grp(x, z, field);
    const r = cyl(0.028, 0.028, 1.05, metalM, 8, g); r.position.y = 0.52;
    const h = cyl(0.07, 0.06, 0.12, brassM, 10, g); h.position.y = 1.1;
    const arm = new THREE.Group(); arm.position.y = 1.16; g.add(arm);
    const a1 = tbox(0.32, 0.04, 0.05, brassM, [1, 1], arm); a1.position.set(0.1, 0.02, 0); const n = cyl(0.025, 0.035, 0.12, brassM, 8, arm); n.position.set(0.25, 0.06, 0); n.rotation.z = -0.9;
    const ic = []; for (let k = 0; k < 5; k++) { const c = cyl(0.025, 0.002, 0.18 + 0.05 * (k % 3), iceM, 6, g); c.position.set(-0.08 + 0.04 * k, 0.96, 0.05 * ((k % 2) * 2 - 1)); c.visible = false; ic.push(c); }
    sprHeads.push({ arm, ic, x, z }); }
  // floodlamps (pole + head + warm point light + soft cone)
  const lamps = [];
  const coneG = new THREE.CylinderGeometry(0.25, 3.2, 1, 24, 1, true); coneG.translate(0, -0.5, 0);
  for (const [x, z] of [[-5.3, -2.0], [-8.3, -17]]) { const pole = tbox(0.16, 6.2, 0.16, woodM, [1, 1], field); pole.position.set(x, 3.1, z);
    const hd = tbox(0.7, 0.32, 0.4, metalM, [1, 1], field); hd.position.set(x + 0.2, 6.2, z + 0.1);
    const gl = tbox(0.6, 0.06, 0.32, unlit("lampGl", { color: "#fff4c8", fog: false }), [1, 1], field); gl.position.set(x + 0.2, 6.03, z + 0.1); gl.castShadow = false;
    const L = new THREE.PointLight("#ffd890", 9, 30, 1.2); L.position.set(x + 0.2, 5.6, z + 0.3); field.add(L);
    const cone = new THREE.Mesh(coneG, new THREE.MeshBasicMaterial({ color: "#fff0c0", transparent: true, opacity: 0.035, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    cone.position.set(x + 0.2, 6.0, z + 0.1); cone.scale.set(1, 6.0, 1); add(cone, field, "soft"); cone.castShadow = false; cone.renderOrder = 3; lamps.push({ L, cone }); }
  // clock on a post by the fence
  const clockPost = tbox(0.14, 3.0, 0.14, woodM, [1, 1], field); clockPost.position.set(CLOCK[0], 1.5, CLOCK[2] - 0.1);
  const faceTex = P.ctex("clockFace", 256, 256, (g) => { g.fillStyle = "#fbf6e8"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = "#2a1a2a"; g.stroke();
    g.fillStyle = "#2a1a2a"; g.font = "bold 44px Georgia"; g.textAlign = "center"; g.textBaseline = "middle"; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(String(i), 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); } }, { repeat: false });
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 32), [toon("clockRim", { color: "#c0392b" }), toon("clockFace", { map: faceTex }), toon("clockRim", { color: "#c0392b" })]);
  face.rotation.x = Math.PI / 2; face.rotation.y = 0; face.position.set(...CLOCK); add(face, field);
  face.geometry.rotateY(Math.PI / 2); // face numbers upright toward +z
  const hand = (len, w) => { const g = new THREE.Group(); g.position.set(CLOCK[0], CLOCK[1], CLOCK[2] + 0.07); field.add(g); const b = tbox(w, len, 0.03, toon("handS", { color: "#2a1a2a" }), [1, 1], g); b.position.y = len / 2 - 0.04; return g; };
  const hH = hand(0.24, 0.05), mH = hand(0.34, 0.035);
  // her barn + his house
  const barn = grp(-19, -30, field); { const b = tbox(9, 6, 7, toon("barnS", { map: barnTex }), [3, 3], barn); b.position.y = 3;
    frustum([0, 0], [9.6, 7.6], 6, [0, 0], [9.6, 0.4], 9.5, toon("barnRoof", { color: "#5a4a5a" }), [3, 3], barn);
    frustum([0, 0], [9.9, 7.9], 6.05, [0, 0], [9.9, 0.6], 9.6, capM, [3, 3], barn).position.y = 0.06;
    const d = tbox(3, 4, 0.1, toon("barnDoor", { color: "#f4efe6" }), [1, 1], barn); d.position.set(0, 2, 3.52);
    const w = tbox(1.2, 1.0, 0.1, unlit("barnWin", { color: "#ffcf6a", fog: false }), [1, 1], barn); w.position.set(0, 7.4, 3.55); }
  const house = grp(12.5, -11, field); const winM = unlit("winOn", { color: "#ffb24a", fog: false }), winOff = unlit("winOff", { color: "#26305a" }); const wins = [];
  { const b = tbox(7, 4.2, 5.5, toon("houseS", { map: houseTex }), [3, 3], house); b.position.y = 2.1;
    frustum([0, 0], [7.8, 6.2], 4.2, [0, 0], [7.8, 0.4], 7.0, toon("houseRoof", { color: "#3a4a6a" }), [3, 3], house);
    frustum([0, 0], [8.0, 6.4], 4.25, [0, 0], [8.0, 0.6], 7.1, capM, [3, 3], house).position.y = 0.05;
    const ch = tbox(0.8, 2, 0.8, toon("chimS", { color: "#9a5a4a" }), [1, 1], house); ch.position.set(2.2, 7, 0);
    for (const [x, y] of [[-2.1, 2.3], [2.1, 2.3]]) { const w = tbox(1.4, 1.2, 0.1, winM, [1, 1], house); w.position.set(x, y, 2.8); w.castShadow = false; wins.push(w);
      const fr = tbox(1.6, 0.12, 0.14, toon("winFr", { color: "#f4efe6" }), [1, 1], house); fr.position.set(x, y - 0.66, 2.82); }
    const d = tbox(1.1, 2.2, 0.1, toon("houseDoor", { color: "#3a6a4a" }), [1, 1], house); d.position.set(0, 1.1, 2.8); }
  // pines (bend in wind)
  const pines = [];
  for (const [x, z, s] of [[-26, -44, 1.6], [-14, -48, 1.8], [-4, -52, 2.0], [7, -47, 1.7], [18, -44, 1.6], [26, -36, 1.5], [24, -22, 1.4], [-28, -22, 1.5], [-30, -8, 1.4], [28, -4, 1.3], [-8, -46, 1.4], [3, -40, 1.2], [21, -30, 1.1]]) pines.push(pine(x, z, s, field));
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, r = 90 + (i % 5) * 12; pine(Math.cos(a) * r, Math.sin(a) * r - 30, 2.2 + (i % 3) * 0.5, field); }
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = 380 + (i % 4) * 80; const s = sph(150 + (i % 3) * 50, toon("hillS" + (i % 2), { color: i % 2 ? "#c4d2f2" : "#d8e2f8" }), field, 14); at(s, Math.cos(a) * r, -80, Math.sin(a) * r - 60); s.scale.y = 0.5; s.castShadow = false; }
  // blankets (draped quilts over his rows; tumble away in the wind)
  const qM = [0, 1, 2, 3].map((i) => toon("quiltM" + i, { map: quilt(i) }));
  const blankets = BLANKETS.map(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); field.add(g);
    frustum([0, 0], [1.45, 2.0], 0.0, [0, 0], [1.0, 1.85], 0.5, qM[i % 4], [1.5, 1.5], g); return g; });
  // moon + stars
  const sky = grp(0, 0, field);
  const moon = sph(24, unlit("moonS", { color: "#f8f2d8", fog: false }), sky, 24); moon.position.set(-230, 300, -640); moon.castShadow = false; moon.userData.kind = "soft";
  const halo = sph(40, new THREE.MeshBasicMaterial({ color: "#8aa4e8", transparent: true, opacity: 0.25, fog: false, depthWrite: false }), sky, 24); halo.position.copy(moon.position).add(new THREE.Vector3(0, 0, 30)); halo.userData.kind = "soft"; halo.castShadow = false;
  for (let i = 0; i < 90; i++) { const a = -1.2 + ((i * 0.618) % 1) * 2.4, el = 0.22 + ((i * 0.37) % 1) * 0.95, R = 760;
    const s = sph(1.0 + (i % 3) * 0.7, unlit("starS", { color: "#ffffff", fog: false }), sky, 6); s.position.set(Math.sin(a) * R * Math.cos(el), Math.sin(el) * R, -Math.cos(a) * R * Math.cos(el)); s.castShadow = false; s.userData.kind = "soft"; }

  // particles: sprinkler water + hose jet + snow (Points: colour pass only, no ink)
  const NJ = 26, NPS = SPR.length * 2 * NJ + 60;
  const wGeo = new THREE.BufferGeometry(); const wPos = new Float32Array(NPS * 3); wGeo.setAttribute("position", new THREE.BufferAttribute(wPos, 3));
  const water = new THREE.Points(wGeo, new THREE.PointsMaterial({ size: 0.11, map: dotTex, transparent: true, depthWrite: false, color: "#e8f6ff", sizeAttenuation: true, fog: false })); water.frustumCulled = false; field.add(water);
  const NS = 1400, sGeo = new THREE.BufferGeometry(), sPos = new Float32Array(NS * 3); sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  const snow = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: 0.07, map: dotTex, transparent: true, depthWrite: false, color: "#ffffff", sizeAttenuation: true, fog: false })); snow.frustumCulled = false; scene.add(snow);
  const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };

  // ================= MACRO (one giant plant, ~10x) =================
  const macro = grp(MX);
  const mg = tbox(200, 1, 200, snowM, [3, 3], macro); mg.position.set(0, -0.5, -40); mg.castShadow = false;
  const mbed = tbox(9, 2.0, 60, strawM, [4, 4], macro); mbed.position.set(0, -0.6, -10);
  const bigLeaf = (x, y, z, s, ry, rz, m = leafM) => { const l = sph(1.5 * s, m, macro, 14); l.position.set(x, y, z); l.scale.set(1.25, 0.28, 0.85); l.rotation.set(0, ry, rz); return l; };
  const heroLeaves = [bigLeaf(-1.4, 1.5, -0.6, 1, 0.4, 0.25), bigLeaf(1.5, 1.7, -0.9, 1.05, -0.5, -0.3, leaf2M), bigLeaf(0.1, 2.2, -1.9, 1.1, 0.1, 0.05), bigLeaf(-2.6, 0.9, 0.6, 0.8, 0.8, 0.4, leaf2M)];
  for (let i = 0; i < 10; i++) { const z = -5 - i * 3.2, x = (i % 2 ? 1.8 : -1.8); bigLeaf(x, 1.1, z, 1.0, i, 0.2 * (i % 2 ? -1 : 1), i % 2 ? leafM : leaf2M);
    const b = sph(0.5, berryM, macro, 14); b.position.set(x * 0.6, 0.6, z + 1.2); b.scale.set(1, 1.25, 1); }
  const hero = new THREE.Group(); hero.position.set(0.15, 0.95, 0.9); macro.add(hero);
  const hb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), toon("heroBerry", { map: berryTex, emissive: "#300008" })); hb.scale.set(1, 1.3, 1); hb.rotation.z = Math.PI; add(hb, hero);
  for (let k = 0; k < 6; k++) { const s = tbox(0.42, 0.04, 0.14, leafM, [1, 1], hero); const a = k / 6 * Math.PI * 2; s.position.set(Math.cos(a) * 0.2, 0.68, Math.sin(a) * 0.2); s.rotation.y = -a; s.rotation.z = 0.35; }
  const stem = cyl(0.05, 0.06, 0.8, leafM, 8, hero); stem.position.set(0, 1.05, 0); stem.rotation.z = 0.2;
  const b2 = sph(0.45, berryM, macro, 18); b2.position.set(-1.25, 0.7, 0.2); b2.scale.set(1, 1.3, 1);
  const iceMat2 = new THREE.MeshToonMaterial({ color: "#d6eeff", transparent: true, opacity: 0.45, depthWrite: false, emissive: "#203a5a" }); iceMat2.userData.ink = true;
  const shellHalf = (side) => { const g = new THREE.SphereGeometry(0.72, 28, 20, side > 0 ? 0 : Math.PI, Math.PI); const m = new THREE.Mesh(g, iceMat2); m.scale.set(1, 1.24, 1); add(m, hero); m.castShadow = false; m.renderOrder = 4; return m; };
  const shL = shellHalf(-1), shR = shellHalf(1);
  const icicles = []; for (let k = 0; k < 7; k++) { const c = cyl(0.07, 0.004, 0.5 + 0.25 * (k % 3), iceMat2, 8, macro); c.position.set(-1.9 + k * 0.32, 1.12 - 0.1 * (k % 2), 0.15 + 0.08 * (k % 3)); c.castShadow = false; icicles.push(c); }
  const iglooM = toon("iglooS", { map: brickTex, side: THREE.DoubleSide });
  const igloo = new THREE.Mesh(new THREE.SphereGeometry(1.05, 30, 18, Math.PI * 0.72, Math.PI * 1.56, 0, Math.PI / 2), iglooM); igloo.position.set(0.15, 0.25, 0.9); igloo.scale.set(1, 1.55, 1); add(igloo, macro); igloo.visible = false;
  const glow = new THREE.PointLight("#ffa850", 0, 4, 1.2); glow.position.set(0.15, 1.2, 1.6); macro.add(glow);
  const mlight = new THREE.PointLight("#ffe2a8", 3.5, 30, 1.0); mlight.position.set(3, 6, 5); macro.add(mlight);
  const mstars = grp(0, 0, macro); for (let i = 0; i < 40; i++) { const s = sph(0.9, unlit("starS", { color: "#ffffff", fog: false }), mstars, 6); s.position.set(-300 + ((i * 0.618) % 1) * 600, 60 + ((i * 0.37) % 1) * 300, -500); s.userData.kind = "soft"; s.castShadow = false; }

  // ================= KITCHEN =================
  const kit = grp(KX);
  { const tb = tbox(4, 0.12, 2.4, toon("tableS", { map: P.wood("tbl", "#9a6a3a") }), [1, 1], kit); tb.position.set(0, 0.94, -0.6);
    const wall = tbox(10, 6, 0.2, toon("kwall", { map: P.ctex("kwallT", 128, 128, (g) => { g.fillStyle = "#f2d6a0"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#e8c488"; g.fillRect(0, 0, 64, 128); }) }), [1.2, 1.2], kit); wall.position.set(0, 2.5, -2.0);
    const win = tbox(1.6, 1.3, 0.05, unlit("kwin", { color: "#1a2a6a" }), [1, 1], kit); win.position.set(-1.1, 2.3, -1.88);
    for (const [w, h, x, y] of [[1.8, 0.1, -1.1, 2.95], [1.8, 0.1, -1.1, 1.65], [0.1, 1.4, -2.0, 2.3], [0.1, 1.4, -0.2, 2.3], [0.08, 1.3, -1.1, 2.3]]) { const fr = tbox(w, h, 0.1, toon("kfr", { color: "#ffffff" }), [1, 1], kit); fr.position.set(x, y, -1.85); }
    const fl = tbox(12, 0.2, 8, toon("kfloor", { color: "#8a5a3a" }), [1, 1], kit); fl.position.set(0, -0.1, 0); }
  const glassM = new THREE.MeshToonMaterial({ color: "#eaf6ff", transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }); glassM.userData.ink = true;
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.5, 28, 1, true), glassM); glass.position.set(0.25, 1.25, -0.4); add(glass, kit); glass.castShadow = false; glass.renderOrder = 4;
  const juice = cyl(0.19, 0.165, 0.36, toon("juiceS", { color: "#f08a2a" }), 28, kit); juice.position.set(0.25, 1.18, -0.4);
  const cubeM = new THREE.MeshToonMaterial({ color: "#dff2ff", transparent: true, opacity: 0.8, emissive: "#203a5a" }); cubeM.userData.ink = true;
  const cube = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), cubeM); cube.rotation.set(0.3, 0.6, 0.2); add(cube, kit); cube.renderOrder = 3;
  const klamp = new THREE.PointLight("#ffd8a0", 3, 12, 1); klamp.position.set(1.5, 3, 1.5); kit.add(klamp);

  return {
    update(st, f, shot) {
      const set = shot.set;
      field.visible = set === "field"; macro.visible = set === "macro"; kit.visible = set === "kit";
      // ice + mush
      const ice = st.ice ?? 0.5;
      iceM.opacity = 0.1 + 0.2 * ice; herP.shell.visible = ice > 0.02; herP.shell.scale.set(1, 1, 1);
      const mu = st.mush ?? 0; hisLeafM.color.set(mu > 0.5 ? "#6a5232" : "#3f9a52"); hisBerryM.color.set(mu > 0.5 ? "#5a2a22" : "#e8283c"); for (const k of ["berries", "leaves", "leaves2"]) { hisP[k].scale.y = 1 - 0.12 * mu; hisP[k].position.y = 0.035 * mu; }
      for (const w of wins) w.material = st.winOn === false ? winOff : winM;
      for (const l of lamps) { l.L.intensity = st.lampsOn === false ? 0 : 9; l.cone.visible = false; }
      // clock
      const h = st.clockH ?? 22; mH.rotation.z = -((h % 1) * Math.PI * 2); hH.rotation.z = -((h % 12) / 12 * Math.PI * 2);
      // wind
      const wd = st.wind ?? 0; pines.forEach((p, i) => { p.rotation.z = -wd * (0.09 + 0.05 * Math.sin(f * 0.25 + i)); p.rotation.x = -wd * 0.04 * Math.sin(f * 0.2 + i * 2); });
      // blankets
      blankets.forEach((g, i) => { const b = st.bl && st.bl[i]; if (!b) { g.visible = true; g.position.set(BLANKETS[i][0], 0, BLANKETS[i][1]); g.rotation.set(0, 0, 0); g.scale.set(1, 1, 1); return; }
        g.visible = b[7] !== false; g.position.set(b[0], b[1], b[2]); g.rotation.set(b[3], b[4], b[5]); g.scale.set(1, b[6], 1); });
      // sprinklers + water
      const on = st.sprOn ?? 1; let n = 0;
      sprHeads.forEach((s, i) => { const stall = i === (st.stallI ?? 1) ? (st.sprStall ?? 0) : 0; const ang = i === 0 && st.a0 != null ? st.a0 : stall > 0.5 ? 0.6 + i * 1.7 : f * 0.045 + i * 1.7;
        s.arm.rotation.y = ang; s.ic.forEach((c) => (c.visible = stall > 0.5));
        const live = on * (1 - stall);
        for (let j = 0; j < 2; j++) { const a = ang + j * Math.PI * 0.9, R = 4.2 + 0.4 * j;
          for (let k = 0; k < NJ; k++) { const t = ((k / NJ) + f * 0.035) % 1, d = R * t, y = 1.22 + 1.6 * t - 2.6 * t * t;
            const ok = live > 0.5 && y > 0.05; const jx = (hsh(k * 7 + i) - 0.5) * 0.14 * t;
            wPos[n * 3] = ok ? s.x + Math.cos(a) * d + jx : 9e5; wPos[n * 3 + 1] = y; wPos[n * 3 + 2] = s.z - Math.sin(a) * d + jx; n++; } } });
      const jt = st.jet; for (let k = 0; k < 60; k++) { if (!jt) { wPos[n * 3] = 9e5; n++; continue; } const t = ((k / 60) + f * 0.05) % 1;
        wPos[n * 3] = jt.o[0] + jt.d[0] * t * 2.6 + (hsh(k) - 0.5) * 0.12 * t; wPos[n * 3 + 1] = jt.o[1] + jt.d[1] * t * 2.6 - 1.6 * t * t; wPos[n * 3 + 2] = jt.o[2] + jt.d[2] * t * 2.6 + (hsh(k + 9) - 0.5) * 0.12 * t; n++; }
      wGeo.attributes.position.needsUpdate = true; water.material.size = st.dropSize ?? 0.11;
      // snow around the camera target
      snow.visible = !!st.snow; if (st.snow) { const c = st.snowC || [0, 0, 0], sw = st.wind ?? 0;
        for (let k = 0; k < NS; k++) { const t = (hsh(k) + f * (0.006 + 0.004 * hsh(k + 3))) % 1;
          sPos[k * 3] = c[0] + (hsh(k + 1) - 0.5) * 30 - sw * ((f * 0.4 + k) % 30) + sw * 15; sPos[k * 3 + 1] = c[1] + 9 - t * 10; sPos[k * 3 + 2] = c[2] + (hsh(k + 2) - 0.5) * 30; }
        sGeo.attributes.position.needsUpdate = true; snow.material.size = st.snowSize ?? 0.07; }
      // macro
      const m = st.macro || {};
      const mi = m.ice ?? 1, sp = m.split ?? 0;
      shL.visible = shR.visible = mi > 0.02 && !m.igloo; iceMat2.opacity = 0.08 + 0.24 * mi; const sc = 0.82 + 0.18 * mi;
      shL.scale.set(sc, 1.24 * sc, sc); shR.scale.set(sc, 1.24 * sc, sc);
      shL.position.set(-1.4 * sp, -1.1 * sp * sp, 0.2 * sp); shL.rotation.z = 0.9 * sp; shR.position.set(1.4 * sp, -1.1 * sp * sp, 0.2 * sp); shR.rotation.z = -0.9 * sp;
      icicles.forEach((c) => (c.visible = mi > 0.5 && sp < 0.05));
      igloo.visible = !!m.igloo; glow.intensity = m.glow ?? 0; mlight.color.set(m.dawn ? "#ffc890" : "#ffe2a8");
      // kitchen cube melt
      const cm = st.cube ?? 0, cs = 1 - 0.55 * cm; cube.scale.set(cs, cs * (1 - 0.15 * cm), cs); cube.position.set(0.25, 1.36 - 0.03 * cm, -0.4); cube.rotation.y = 0.6 + f * 0.004;
    },
  };
}
