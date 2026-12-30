// "She Hung a Steel Ball in Her Skyscraper" world. Sets:
//  city (origin): a harbour city seen from ~300 m up. HER tower (teal glass, gold bands) at x = 0 with an open glass crown
//    (floor y = TOP) holding the golden tuned-mass-damper ball on 8 cables + 8 hydraulic pistons; small restaurant tables squeezed
//    around it. HIS tower (rose glass) at x = HX with a glass restaurant on its top floor (tables, soup, wine glasses, chandelier).
//    Both towers sway about their base (rotation.z) by swayAt(f); interiors are inside the towers, so cameras ride with them.
//    A tower crane on her roof lowers the ball in the opening shots.
//  park (x = PX): a playground swing for the "pushed a swing at the wrong moment" comparison.
export const TOP = 300, HX = -64, HTOP = 298, PX = 4000;
export const BALL_R = 2.75, PIV_Y = TOP + 21.5, CAB_L = 11.5; // ball centre hangs CAB_L below the pivot
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2, PER = 84; // sway period (frames)
/** wind 0..1: calm < 637, breeze, storm (711), typhoon (833) */
export const windAt = (f) => (f < 590 ? 0 : f < 711 ? 0.14 * ss((f - 590) / 60) : f < 833 ? lerp(0.14, 0.5, ss((f - 711) / 30)) : lerp(0.5, 1, ss((f - 833) / 40)));
/** sway angles (rad) of both towers + the ball's offset from the crown centre (tower-local x, metres) */
export const swayAt = (f) => {
  const w = windAt(f), ph = Math.sin(TAU * f / PER);
  const his = 0.016 * w * ph;                                    // ~4.8 m at his roof in the typhoon
  const damp = f < 1084 ? 1 : lerp(1, 0.45, ss((f - 1084) / 60)); // once the ball swings, her tower calms down
  const her = 0.0075 * w * ph * damp;
  const B = f < 1084 ? 0.06 * w : lerp(0.06, 1.0, ss((f - 1084) / 45));
  const ball = -B * Math.sin(TAU * (f - 21) / PER);              // lags a quarter swing behind, pushes the other way
  const ballV = -B * Math.cos(TAU * (f - 21) / PER);             // phase velocity sign (for piston squeeze)
  return { w, his, her, ball, ballV };
};
const rotZ = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
/** her tower-local -> world (tower base at origin) */
export const HERW = (p, f, gain = 1) => rotZ(p, swayAt(f).her * gain);
/** his tower-local (relative to his base at x = HX) -> world */
export const HISW = (p, f, gain = 1) => { const r = rotZ(p, swayAt(f).his * gain); return [r[0] + HX, r[1], r[2]]; };
/** ball centre in her tower-local coords at frame f (crane phase: ball can be lifted by `lift` metres) */
export const ballLocal = (f, lift = 0) => { const d = swayAt(f).ball; const a = Math.asin(clamp(d / CAB_L, -1, 1)); return [CAB_L * Math.sin(a), PIV_Y - CAB_L * Math.cos(a) + lift, 0]; };
// his restaurant table layout (tower-local, floor y = HTOP)
export const HTABLES = [[6, -5], [6, 3], [-1, -6], [-1, 2], [-8, -4], [-8, 4]];
export const HERTABLES = [[8.4, 6.5], [-8.6, 6.4], [8.6, -6.4], [-8.2, -7.0]];

export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, tree, R } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (mat, parent, s, p, r) => { const m = add(new THREE.Mesh(BOX, mat), parent); m.scale.set(...s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const merge = (list) => { const pos = [], nor = [], uv = [];
    for (const [g0, m] of list) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(m);
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...(g.attributes.uv ? g.attributes.uv.array : new Float32Array(g.attributes.position.count * 2))); g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return out; };
  const V = (a) => new THREE.Vector3(...a);
  const bx = (c, s, ry = 0) => [BOX, new THREE.Matrix4().compose(V(c), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V(s))];
  const meshOf = (list, mat, parent) => add(new THREE.Mesh(merge(list), mat), parent);
  const beam = (m, mat, parent) => { const b = add(new THREE.Mesh(BOX, mat), parent); b.userData.setAB = (a, c, t) => { const A = V(a), B = V(c), d = B.clone().sub(A);
    b.position.copy(A.clone().add(B).multiplyScalar(0.5)); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().normalize()); b.scale.set(t, t, Math.max(0.01, d.length())); }; return b; };

  // ---------- painters ----------
  const glass = (key, base, seam, hi) => P.ctex("gl" + key, 256, 256, (g, r, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) for (let x = 0; x < W; x += 32) { g.fillStyle = P.jit(r, base, 0.06); g.fillRect(x + 2, y + 3, 28, 26); if (r() < 0.12) { g.fillStyle = "rgba(255,240,200,0.55)"; g.fillRect(x + 4, y + 5, 24, 22); } }
    g.fillStyle = seam; for (let y = 0; y < H; y += 32) g.fillRect(0, y, W, 4); for (let x = 0; x < W; x += 32) g.fillRect(x, 0, 2, H);
    g.fillStyle = hi; g.globalAlpha = 0.25; g.beginPath(); g.moveTo(0, 180); g.lineTo(90, 0); g.lineTo(140, 0); g.lineTo(40, 256); g.lineTo(0, 256); g.fill(); g.globalAlpha = 1; });
  const cityTex = (k) => P.ctex("city" + k, 128, 256, (g, r, W, H) => { const base = ["#e8d8c0", "#c8d4e4", "#f0c8a8", "#d8e0d0", "#b8c8e8"][k]; g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let y = 8; y < H; y += 20) for (let x = 8; x < W; x += 22) { g.fillStyle = r() < 0.3 ? "#ffe8a8" : "#5a6a88"; g.fillRect(x, y, 12, 11); } });
  const ballTex = P.ctex("ballGold", 512, 256, (g, r, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fff0a0"); gr.addColorStop(0.45, "#ffd23a"); gr.addColorStop(1, "#e89a1a"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "rgba(150,90,10,0.55)"; for (let i = 1; i < 14; i++) g.fillRect(0, i * (H / 14) - 1, W, 2); // 41 steel plates stacked -> plate seams
    for (let i = 0; i < 14; i++) for (let x = 0; x < W; x += 64) { g.fillStyle = "rgba(255,250,220,0.5)"; g.beginPath(); g.arc(x + 16 + (i % 2) * 32, i * (H / 14) + H / 28, 3, 0, 7); g.fill(); }
    g.fillStyle = "rgba(255,255,240,0.35)"; g.fillRect(40, 0, 30, H); });
  const floorTex = P.ctex("crownFloor", 256, 256, (g, r, W, H) => { g.fillStyle = "#e8e0d4"; g.fillRect(0, 0, W, H); g.fillStyle = "#cfc4b4"; for (let i = 0; i < W; i += 64) { g.fillRect(i, 0, 3, H); g.fillRect(0, i, W, 3); } });
  const carpet = P.ctex("hisCarpet", 256, 256, (g, r, W, H) => { g.fillStyle = "#8a2a4a"; g.fillRect(0, 0, W, H); g.strokeStyle = "#c8506a"; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(64 + (i % 2) * 128, 64 + Math.floor(i / 2) * 128, 40, 0, 7); g.stroke(); } });
  const cloth = toon("tCloth", { color: "#fbf8f2" }), clothPink = toon("tClothP", { color: "#ffe8ee" });

  const tealG = toon("tealGlass", { map: glass("teal", "#2aa8b4", "#145a66", "#ffffff") }), roseG = toon("roseGlass", { map: glass("rose", "#f08aa8", "#8a3a5a", "#ffffff") });
  const goldM = toon("goldBand", { color: "#f2c43a" }), steelM = toon("steelS", { color: "#c8ccd8" }), darkM = toon("darkS", { color: "#2a2a34" }), whiteM = toon("whiteS", { color: "#f6f4ee" });
  const ballM = toon("ballM", { map: ballTex }), cableM = toon("cableM", { color: "#3a3a44" }), pistM = toon("pistM", { color: "#d8302a" }), rodM = toon("rodM", { color: "#e4e8f0" });

  // ================= CITY GROUND + HARBOUR =================
  { const w = tbox(5000, 1, 5000, toon("seaC", { map: P.water(), color: "#3aa8d8" }), [24, 24]); w.position.set(0, -0.6, 0); w.castShadow = false; }
  { const land = tbox(900, 2, 700, toon("landC", { color: "#b8c48a" }), [40, 40]); land.position.set(-150, 0, -250); land.castShadow = false;
    const quay = tbox(900, 2.2, 8, toon("quayC", { color: "#d8d0c0" }), [8, 8]); quay.position.set(-150, 0.1, 100); quay.castShadow = false; }
  const cityM = [0, 1, 2, 3, 4].map((k) => toon("cityM" + k, { map: cityTex(k) }));
  const cityLists = [[], [], [], [], []];
  for (let i = 0; i < 260; i++) { const x = -560 + R() * 820, z = -580 + R() * 660; if (Math.hypot(x, z) < 45 || Math.hypot(x - HX, z) < 40) continue;
    const h = 12 + Math.pow(R(), 2.2) * 110, w = 14 + R() * 18, d = 14 + R() * 18; cityLists[i % 5].push(bx([x, h / 2, z], [w, h, d], R() * 0.3)); }
  cityLists.forEach((l, k) => { const m = meshOf(l, cityM[k], scene); m.castShadow = false; });
  // boats in the harbour
  for (let i = 0; i < 14; i++) { const x = -400 + R() * 700, z = 130 + R() * 380, g = grp(x, 0, z); g.rotation.y = R() * 3;
    box(toon("boat" + (i % 3), { color: ["#ffffff", "#ff5a4a", "#ffd21a"][i % 3] }), g, [6, 2, 18], [0, 0.8, 0]); box(whiteM, g, [4, 2.5, 6], [0, 2.8, 2]); }
  // far hills behind the city
  for (let i = 0; i < 12; i++) { const s = sph(260 + (i % 4) * 60, toon("hillT" + (i % 3), { color: ["#5f9a62", "#4f8a5a", "#7aa86a"][i % 3] }), scene, 14); s.position.set(-1300 + i * 230, -110, -1300 - (i % 3) * 180); s.scale.y = 0.6; s.castShadow = false; }

  // ================= HER TOWER =================
  const her = grp(0, 0, 0);
  // tapering shaft in 4 tiers with gold bands
  const tiers = [[0, 75, 46, 43], [75, 150, 43, 40], [150, 225, 40, 37], [225, TOP - 0.5, 37, 34]];
  for (const [y0, y1, s0, s1] of tiers) { frustum([0, 0], [s0, s0], y0, [0, 0], [s1, s1], y1, tealG, [8, 8], her); box(goldM, her, [s1 + 2.2, 1.4, s1 + 2.2], [0, y1 > TOP - 2 ? y1 - 6 : y1, 0]); }
  // crown: floor slab, mullion cage (open), solid glass on the east (+x) and north (-z), roof frame
  const crown = grp(0, TOP, 0, her); const CW = 32, CH = 24;
  { const fl = tbox(CW + 2, 1.0, CW + 2, toon("crownFl2", { color: "#e4e8ee" }), [4, 4], crown); fl.position.y = -0.5; }
  const mull = [];
  for (let k = -CW / 2; k <= CW / 2; k += 3.2) { for (const [x, z] of [[k, CW / 2], [k, -CW / 2], [CW / 2, k], [-CW / 2, k]]) mull.push(bx([x, CH / 2, z], [0.35, CH, 0.35])); }
  for (const y of [0.15, 3.2, 8, 14, 20, CH]) { mull.push(bx([0, y, CW / 2], [CW, 0.35, 0.35])); mull.push(bx([0, y, -CW / 2], [CW, 0.35, 0.35])); mull.push(bx([CW / 2, y, 0], [0.35, 0.35, CW])); mull.push(bx([-CW / 2, y, 0], [0.35, 0.35, CW])); }
  for (let k = -CW / 2; k <= CW / 2; k += 6.4) { mull.push(bx([k, CH, 0], [0.4, 0.5, CW])); mull.push(bx([0, CH, k], [CW, 0.5, 0.4])); }
  meshOf(mull, toon("mullM", { color: "#e8ecf2" }), crown);
  { const gE = tbox(0.2, CH, CW, toon("crownGlassE", { map: glass("tealIn", "#5ac4cc", "#2a7a84", "#ffffff") }), [8, 8], crown); gE.position.set(CW / 2 + 0.2, CH / 2, 0);
    const gN = tbox(CW, CH, 0.2, toon("crownGlassN", { map: glass("tealIn", "#5ac4cc", "#2a7a84", "#ffffff") }), [8, 8], crown); gN.position.set(0, CH / 2, -CW / 2 - 0.2);
    const rail = tbox(CW, 1.1, 0.12, toon("railC", { color: "#9ad8e0" }), [4, 4], crown); rail.position.set(0, 0.55, CW / 2 - 0.3);
    const railW = tbox(0.12, 1.1, CW, toon("railC", { color: "#9ad8e0" }), [4, 4], crown); railW.position.set(-CW / 2 + 0.3, 0.55, 0); }
  // pivot ring + ball (+ cables, pistons)
  box(steelM, crown, [7, 0.6, 7], [0, PIV_Y - TOP + 0.3, 0]);
  const ballG = grp(0, 0, 0, crown); const ball = sph(BALL_R, ballM, ballG, 32);
  const CAB = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.39; CAB.push({ top: [Math.cos(a) * 4.2, PIV_Y - TOP, Math.sin(a) * 4.2], on: [Math.cos(a) * 1.6, 2.2, Math.sin(a) * 1.6], m: beam(0, cableM, crown) }); }
  const PIS = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; PIS.push({ floor: [Math.cos(a) * 6.2, 0.3, Math.sin(a) * 6.2], on: [Math.cos(a) * 2.2, -1.6, Math.sin(a) * 2.2], body: beam(0, pistM, crown), rod: beam(0, rodM, crown), base: box(darkM, crown, [0.9, 0.5, 0.9], [Math.cos(a) * 6.2, 0.25, Math.sin(a) * 6.2]) }); }
  const bumpers = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; bumpers.push(box(toon("bumpY", { color: "#ffd21a" }), crown, [0.6, 0.6, 0.6], [Math.cos(a) * 3.9, 0.9, Math.sin(a) * 3.9])); }
  const ring = add(new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.22, 8, 32), toon("ringBump", { color: "#3a3a44" })), crown); ring.rotation.x = Math.PI / 2; ring.position.y = 0.8;
  // squeezed restaurant tables
  const tableAt = (parent, x, z, y, m, r = 0.8) => { const g = grp(x, y, z, parent); cyl(0.06, 0.1, 1.0, darkM, 8, g).position.y = 0.5; const t = cyl(r, r, 0.08, m, 20, g); t.position.y = 1.02;
    const cl = cyl(r + 0.05, r + 0.12, 0.3, m, 20, g); cl.position.y = 0.88; return g; };
  const bowl = (parent, x, y, z, col = "#ffffff", soup = "#f0a03a") => { const g = grp(x, y, z, parent); const b = cyl(0.17, 0.11, 0.1, toon("bowl" + col, { color: col }), 16, g); b.position.y = 0.05;
    const s = cyl(0.155, 0.155, 0.01, toon("soup" + soup, { color: soup, ink: false }), 16, g); s.position.y = 0.082; return g; };
  const herBowls = [];
  for (const [x, z] of HERTABLES) { const t = tableAt(crown, x, z, 0, cloth, 0.6); herBowls.push(bowl(t, 0.1, 1.07, 0.15)); for (const s of [-1, 1]) box(toon("chairH", { color: "#2aa8b4" }), t, [0.5, 0.45, 0.5], [s * 1.05, 0.22, 0]); }
  // little sign by the ball
  { const s = tbox(2.6, 0.7, 0.08, toon("sgDamp", { map: P.signTex("damp", "660 TONNES", "#14141c", "#ffd21a", 512, 128, "bold 70px Arial") }), [2.6, 0.7], crown); s.position.set(5.2, 1.3, 7.6); s.rotation.y = 0.5; }

  // crane on the roof (opening shots)
  const crane = grp(0, 0, 0, crown); const craneM = toon("craneY", { color: "#ffb81a" });
  { const mast = []; for (let y = 0; y < 52; y += 3) { for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) mast.push(bx([13 + x, CH + y + 1.5, -13 + z], [0.25, 3, 0.25])); mast.push(bx([13, CH + y, -13], [2.2, 0.2, 2.2])); }
    meshOf(mast, craneM, crane); box(craneM, crane, [34, 1.4, 1.4], [0, CH + 52, -13]); box(darkM, crane, [4, 2.5, 3], [13, CH + 50.6, -13]); box(toon("cweight", { color: "#8a8a94" }), crane, [5, 3, 2], [-16, CH + 51, -13]);
    box(craneM, crane, [2, 2, 2], [0, CH + 51.2, -13]); }
  const craneRope = beam(0, cableM, crown), hook = box(darkM, crown, [1.4, 1.0, 1.4], [0, 0, 0]);

  // ================= HIS TOWER =================
  const his = grp(HX, 0, 0);
  for (const [y0, y1, s0, s1] of [[0, 100, 40, 38], [100, 200, 38, 35], [200, HTOP - 0.5, 35, 33]]) { frustum([0, 0], [s0, s0], y0, [0, 0], [s1, s1], y1, roseG, [8, 8], his); box(whiteM, his, [s1 + 1.6, 1.2, s1 + 1.6], [0, y1, 0]); }
  const rest = grp(0, HTOP, 0, his); const RW = 30, RH = 5.2;
  { const fl = tbox(RW + 1, 0.8, RW + 1, toon("hisFl", { map: carpet }), [4, 4], rest); fl.position.y = -0.4;
    const rf = tbox(RW + 2, 1.2, RW + 2, roseG, [8, 8], rest); rf.position.y = RH + 0.6;
    const ceil = tbox(RW, 0.1, RW, toon("hisCeil", { color: "#fff0e8" }), [4, 4], rest); ceil.position.y = RH - 0.05;
    const gW = tbox(0.2, RH, RW, roseG, [8, 8], rest); gW.position.set(-RW / 2, RH / 2, 0); const gN = tbox(RW, RH, 0.2, roseG, [8, 8], rest); gN.position.set(0, RH / 2, -RW / 2); }
  { const m = []; for (let k = -RW / 2; k <= RW / 2; k += 3) { m.push(bx([RW / 2, RH / 2, k], [0.3, RH, 0.3])); m.push(bx([k, RH / 2, RW / 2], [0.3, RH, 0.3])); }
    m.push(bx([RW / 2, 0.9, 0], [0.25, 0.25, RW])); m.push(bx([0, 0.9, RW / 2], [RW, 0.25, 0.25])); meshOf(m, toon("mullH", { color: "#ffffff" }), rest); }
  { const warm = new THREE.PointLight("#ffd6a0", 1.3, 30, 1); warm.position.set(4, RH - 1.2, 3); rest.add(warm); }
  // roof: flag + antenna
  const flagPole = cyl(0.12, 0.12, 9, steelM, 8, rest); flagPole.position.set(10, RH + 5.7, 10);
  const flag = grp(10, RH + 9.2, 10, rest); const flagM = toon("flagM", { color: "#ff4a7a", side: THREE.DoubleSide });
  const flagSegs = []; for (let i = 0; i < 5; i++) { const s = box(flagM, flag, [0.8, 1.6, 0.05], [0.4 + i * 0.8, -0.8, 0]); flagSegs.push(s); }
  cyl(0.3, 0.5, 18, whiteM, 8, rest).position.set(-6, RH + 10, -6);
  const hisBowls = [], glasses = [], hisTables = [];
  for (const [x, z] of HTABLES) { const t = tableAt(rest, x, z, 0, clothPink, 0.95); hisTables.push(t); hisBowls.push(bowl(t, -0.25, 1.07, 0.2, "#ffffff", "#d84a2a"));
    for (let k = 0; k < 2; k++) { const gg = grp(0.3, 1.07, -0.2 + k * 0.4, t); const st = cyl(0.015, 0.06, 0.22, toon("wglass", { color: "#e8f4ff" }), 8, gg); st.position.y = 0.11;
      const cup = cyl(0.09, 0.05, 0.16, toon("wglass", { color: "#e8f4ff" }), 10, gg); cup.position.y = 0.3; const wine = cyl(0.075, 0.05, 0.08, toon("wine", { color: "#8a1a3a" }), 10, gg); wine.position.y = 0.27; glasses.push(gg); }
    for (const s of [-1, 1]) { box(toon("chairP", { color: "#ffd0dc" }), t, [0.55, 0.5, 0.55], [s * 1.25, 0.25, 0]); } }
  const chand = grp(0, RH, 0, rest); { const c = beam(0, toon("chain", { color: "#c8a040" }), chand); c.userData.setAB([0, 0, 0], [0, -1.5, 0], 0.06);
    const b = cyl(0.9, 0.4, 0.5, toon("chGold", { color: "#ffd24a", emissive: 0x403000 }), 12, chand); b.position.y = -1.7;
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, l = sph(0.16, toon("chLamp", { color: "#fff8d0", emissive: 0xa08040 }), chand, 8); l.position.set(Math.cos(a) * 0.9, -1.45, Math.sin(a) * 0.9); } }
  // a serving trolley + bar counter
  box(toon("barC", { color: "#5a2a3a" }), rest, [1.2, 1.2, 8], [-13.5, 0.6, -2]); box(whiteM, rest, [1.3, 0.1, 8.1], [-13.5, 1.22, -2]);

  // ================= PARK (swing) =================
  const park = grp(PX, 0, 0);
  { const g = tbox(400, 1, 400, toon("grassP", { map: P.ctex("grassSw", 256, 256, (g, r, W, H) => { g.fillStyle = "#7ac25a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 1500; k++) { g.fillStyle = r() < 0.5 ? "#6ab04e" : "#8ad06a"; g.fillRect(r() * W, r() * H, 2, 5); } }) }), [6, 6], park); g.position.y = -0.5; g.castShadow = false;
    const sand = tbox(7, 0.1, 6, toon("sandP", { color: "#f2d49a" }), [4, 4], park); sand.position.set(0, 0.03, 0); sand.castShadow = false; }
  const frameM = toon("swingFrame", { color: "#ff5a3a" });
  for (const sx of [-2.6, 2.6]) { for (const sz of [-1.4, 1.4]) { const b = beam(0, frameM, park); b.userData.setAB([sx, 0, sz], [sx * 0.95, 3.6, 0], 0.18); } }
  box(frameM, park, [5.6, 0.22, 0.22], [0, 3.6, 0]);
  const swing = grp(0, 3.6, 0, park); { const ch = toon("swChain", { color: "#8a8a94" }); for (const s of [-0.35, 0.35]) box(ch, swing, [0.04, 2.9, 0.04], [s, -1.45, 0]); box(toon("swSeat", { color: "#2a6ad8" }), swing, [0.9, 0.08, 0.35], [0, -2.95, 0]); }
  const swing2 = grp(-1.6, 3.6, 0, park); { const ch = toon("swChain", { color: "#8a8a94" }); for (const s of [-0.35, 0.35]) box(ch, swing2, [0.04, 2.9, 0.04], [s, -1.45, 0]); box(toon("swSeat2", { color: "#ffd21a" }), swing2, [0.9, 0.08, 0.35], [0, -2.95, 0]); }
  for (const [x, z, s] of [[-12, -14, 1.2], [9, -18, 1.4], [16, -6, 1.0], [-18, -4, 1.3], [-6, -24, 1.5], [22, -22, 1.2], [-26, -20, 1.1], [4, -30, 1.6]]) tree(PX + x, z, s);
  box(toon("slideP", { color: "#2ab0a0" }), park, [1.2, 0.2, 4.6], [6.5, 1.3, -3], [-0.5, 0, 0]); box(toon("slideP2", { color: "#ffd21a" }), park, [1.4, 2.6, 1.4], [6.5, 1.3, -5.4]);
  for (const [x, z] of [[-6, 4], [7, 5]]) { box(toon("bench", { color: "#8a5a34" }), park, [2.4, 0.1, 0.6], [x, 0.5, z]); box(darkM, park, [0.1, 0.5, 0.5], [x - 1, 0.25, z]); box(darkM, park, [0.1, 0.5, 0.5], [x + 1, 0.25, z]); }

  const pistUpdate = (bl) => { for (const p of PIS) { const on = [bl[0] + p.on[0], bl[1] - TOP + p.on[1], bl[2] + p.on[2]], A = V(p.floor), B = V(on), d = B.clone().sub(A), L = d.length(), n = d.clone().normalize();
    const mid = A.clone().addScaledVector(n, 0.55 * 9.0); p.body.userData.setAB(p.floor, mid.toArray(), 0.75); p.rod.userData.setAB(A.clone().addScaledVector(n, 0.55 * 9.0 - 0.3).toArray(), on, 0.3); } };

  return {
    update(st, f, shot) {
      const set = shot.set; const city = set !== "park";
      her.visible = his.visible = city; park.visible = set === "park";
      const S = swayAt(f); her.rotation.z = S.her * (st.herGain ?? 1); his.rotation.z = S.his * (st.hisGain ?? 1);
      // ball: on the crane (lift > 0) or hanging on its cables
      const lift = st.lift ?? 0, bl = ballLocal(f, lift); ballG.position.set(bl[0], bl[1] - TOP, bl[2]); ballG.rotation.y = 0;
      crane.visible = craneRope.visible = hook.visible = lift > 0.01 || !!st.crane;
      CAB.forEach((c) => { c.m.visible = lift < 0.01; if (c.m.visible) c.m.userData.setAB(c.top, [bl[0] + c.on[0], bl[1] - TOP + c.on[1], bl[2] + c.on[2]], 0.16); });
      if (crane.visible) { const top = [0, CH + 51, -13 + 13]; craneRope.userData.setAB([0, CH + 50.5, 0], [bl[0], bl[1] - TOP + BALL_R + 0.9, 0], 0.18); hook.position.set(bl[0], bl[1] - TOP + BALL_R + 0.5, 0); }
      PIS.forEach((p) => { p.body.visible = p.rod.visible = lift < 0.01; }); if (lift < 0.01) pistUpdate(bl);
      // his room: chandelier hangs plumb (counter-rotate), glasses slide, flag flaps
      chand.rotation.z = -S.his * (st.hisGain ?? 1) * 1.0 + 0.6 * S.his * Math.cos(f * 0.07);
      const slide = st.slide ?? 0; glasses.forEach((g, i) => { g.position.x = 0.3 + slide * (0.8 + 0.2 * (i % 3)); g.rotation.z = slide * 0.15; });
      const w = S.w; flagSegs.forEach((s, i) => { s.position.z = (0.15 + 0.5 * w) * Math.sin(f * (0.25 + 0.4 * w) - i * 0.9) * (i / 4); s.rotation.y = 0.3 * w * Math.sin(f * 0.3 - i); });
      flag.rotation.z = -0.5 + 0.5 * Math.min(1, w * 3) - 0.5; flag.rotation.z = lerp(-1.3, 0, Math.min(1, 0.3 + w * 2));
      swing.rotation.x = st.swing ?? 0; swing2.rotation.x = 0.05 * Math.sin(f * 0.05);
    },
    crownCH: CH,
  };
}
