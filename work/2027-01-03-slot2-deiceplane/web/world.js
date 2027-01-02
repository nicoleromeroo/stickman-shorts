// "He Gave His Plane a Hot Bath" world. Sets:
//  apt (origin): a small regional airport on a freezing night. Terminal with warm windows (z = -20), two white twin-prop planes at
//    neighbouring gates (his green tail at HX, hers red at SX, noses towards the terminal), a de-icing truck with a turret, a two-part
//    boom and a basket above his wing, sodium floodlight poles, a taxiway along x at z = TWZ with blue edge + green centre lights,
//    a queue of 11 simple planes with nav lights, a runway along x at z = RWZ with white edge lights, snow on the ground (fades in).
//  home (x = HOMEX): kitchen table with a sheet of sandpaper under a warm lamp.
//  dio (x = DX): wind-tunnel diorama: big airfoil cross-section, streamlines that scroll (smooth / rough), snow lumps, LIFT arrow.
// state: planes {his|her: {x,z,ry,y,pitch,prop,snow,fluid}}, snow 0..1, snowC, gSnow 0..1, rough 0..1, lift 0..1, beam bool, stopbar bool
export const HX = -14, SX = 16, GZ = 4;             // gate positions (plane centre)
export const TWZ = 60, RWZ = 140, HOLDX = 100;       // taxiway, runway, holding point (her at the front)
export const QSP = 30;                               // queue spacing
export const TRX = -27.5, TRZ = -7;                  // de-icing truck
export const BASK = [-21.5, 8.6, -3.2];              // basket (world, at his gate)
export const HOMEX = 3000, DX = 5000;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };

export default function buildWorld(api) {
  const { THREE, P, scene, toon, add, tbox, cyl, sph, R } = api;
  const grp = (x, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (mat, parent, s, p, r) => { const m = add(new THREE.Mesh(BOX, mat), parent); m.scale.set(...s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const rod = (mat, parent, a, b, r = 0.2, seg = 8) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const m = add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), mat), parent); m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };

  // ---------- painters ----------
  const asphT = P.ctex("diAsph", 256, 256, (g, r, W, H) => { g.fillStyle = "#3a3e4a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? "#444856" : "#323642"; g.fillRect(r() * W, r() * H, 3, 3); }
    g.fillStyle = "#2c303a"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 64, W, 2); });
  const rwT = P.ctex("diRw", 512, 128, (g, r, W, H) => { g.fillStyle = "#30343e"; g.fillRect(0, 0, W, H); g.fillStyle = "#f4f4f0"; g.fillRect(40, 58, 200, 12); g.fillRect(300, 58, 200, 12); g.fillRect(0, 4, W, 5); g.fillRect(0, H - 9, W, 5); });
  const termT = P.ctex("diTerm", 512, 256, (g, r, W, H) => { g.fillStyle = "#24304e"; g.fillRect(0, 0, W, H);
    for (let y = 40; y < 200; y += 60) for (let x = 12; x < W; x += 40) { g.fillStyle = r() < 0.8 ? P.jit(r, "#ffc870", 0.1) : "#3a4a6a"; g.fillRect(x, y, 30, 40); }
    g.fillStyle = "#e8e8f0"; g.fillRect(0, 0, W, 16); g.fillStyle = "#1a2238"; g.fillRect(0, 210, W, 46); });
  const snowT = P.ctex("diSnow", 256, 256, (g, r, W, H) => { g.fillStyle = "#eef3fd"; g.fillRect(0, 0, W, H); for (let i = 0; i < 700; i++) { g.fillStyle = r() < 0.5 ? "#dfe7f8" : "#ffffff"; g.fillRect(r() * W, r() * H, 3, 3); } });
  const sandT = P.ctex("diSand", 256, 256, (g, r, W, H) => { g.fillStyle = "#c8864a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 3000; i++) { g.fillStyle = r() < 0.5 ? "#9a5a2a" : "#e0a870"; g.fillRect(r() * W, r() * H, 2 + r() * 3, 2 + r() * 3); } });
  const woodT = P.ctex("diWood", 256, 256, (g, r, W, H) => { g.fillStyle = "#a8743e"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) { g.fillStyle = "#8a5a2a"; g.fillRect(0, y, W, 3); } for (let i = 0; i < 60; i++) { g.fillStyle = "#946430"; g.fillRect(r() * W, r() * H, 40 + r() * 60, 2); } });
  const wallT = P.ctex("diWall", 256, 256, (g, r, W, H) => { g.fillStyle = "#f4d88a"; g.fillRect(0, 0, W, H); g.fillStyle = "#ecc86a"; for (let x = 0; x < W; x += 32) g.fillRect(x, 0, 10, H); });
  const gridT = P.ctex("diGrid", 256, 256, (g, r, W, H) => { g.fillStyle = "#13204a"; g.fillRect(0, 0, W, H); g.fillStyle = "#24387a"; for (let i = 0; i < W; i += 32) { g.fillRect(i, 0, 2, H); g.fillRect(0, i, W, 2); } });
  const dash = (key, c) => P.ctex(key, 128, 16, (g, r, W, H) => { g.fillStyle = "#0e1838"; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, 80, H); g.fillStyle = "#ffffff"; g.fillRect(60, 0, 20, H); });
  const dashA = dash("diDashA", "#6ad8ff"), dashB = dash("diDashB", "#ff9a6a");
  const paxWin = P.ctex("diPaxWin", 64, 64, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#1a2a4a"; g.beginPath(); g.ellipse(32, 32, 20, 26, 0, 0, 7); g.fill(); g.fillStyle = "#ffd890"; g.beginPath(); g.ellipse(32, 36, 16, 18, 0, 0, 7); g.fill(); }, { repeat: false });

  const asphM = toon("diAsphM", { map: asphT }), rwM = toon("diRwM", { map: rwT }), termM = toon("diTermM", { map: termT, emissive: 0x1a1408 });
  const whiteM = toon("diWhite", { color: "#f4f6fa" }), greyM = toon("diGrey", { color: "#8a92a2" }), darkM = toon("diDark", { color: "#22242e" }), glassM = toon("diGlass", { color: "#1a2a48", emissive: 0x060a18 });
  const yelM = toon("diYel", { color: "#ffc21a" }), propM = toon("diProp", { color: "#2a2a30" }), chromeM = toon("diChrome", { color: "#c8ccd6" });
  const lampM = toon("diLamp", { color: "#ffe0a0", emissive: 0xffa030, ink: false });
  const em = (key, c) => toon(key, { color: c, emissive: c, ink: false });
  const blueL = em("diBlueL", "#3a7aff"), greenL = em("diGreenL", "#3aff7a"), redL = em("diRedL", "#ff2a2a"), whiteL = em("diWhiteL", "#ffffff"), amberL = em("diAmberL", "#ffb030");
  const snowM = toon("diSnowM", { map: snowT }), snowLayerM = toon("diSnowL", { map: snowT }), lumpM = toon("diLump", { color: "#f7fbff" });
  const fluidM = new THREE.MeshToonMaterial({ color: "#ff9a1a", emissive: 0x7a3600, transparent: true, opacity: 0.85, gradientMap: null }); fluidM.userData.ink = false;

  // ================= AIRPORT =================
  const apt = grp(0, 0, 0);
  { const g = tbox(1400, 1, 700, asphM, [8, 8], apt); g.position.set(0, -0.5, 100); g.castShadow = false; }
  // snow on the ground: transparent layer whose opacity grows
  const gSnowM = new THREE.MeshToonMaterial({ map: snowT, transparent: true, opacity: 0, gradientMap: null }); gSnowM.userData.ink = false;
  const gSnow = add(new THREE.Mesh(new THREE.PlaneGeometry(1400, 700), gSnowM), apt); gSnow.rotation.x = -Math.PI / 2; gSnow.position.set(0, 0.03, 100); gSnow.castShadow = false;
  snowT.repeat.set(1, 1);
  // painted lines: lead-in lines to both gates, taxiway centre line
  for (const x of [HX, SX]) box(yelM, apt, [0.35, 0.04, TWZ + 18], [x, 0.02, (TWZ - 18) / 2 + 2]);
  box(yelM, apt, [900, 0.04, 0.35], [-200, 0.02, TWZ]);
  // runway
  { const rw = tbox(1200, 0.08, 46, rwM, [24, 46], apt); rw.position.set(100, 0.04, RWZ); rw.castShadow = false; }
  for (let x = -400; x <= 700; x += 20) { box(whiteL, apt, [0.5, 0.35, 0.5], [x, 0.2, RWZ - 24]); box(whiteL, apt, [0.5, 0.35, 0.5], [x, 0.2, RWZ + 24]); }
  for (let x = -420; x <= 160; x += 14) { box(blueL, apt, [0.35, 0.4, 0.35], [x, 0.2, TWZ - 12]); box(blueL, apt, [0.35, 0.4, 0.35], [x, 0.2, TWZ + 12]); box(greenL, apt, [0.3, 0.08, 0.3], [x + 7, 0.06, TWZ]); }
  // stop bar at the holding point (red, lights only when told)
  const stopBar = []; for (let i = -5; i <= 5; i++) stopBar.push(box(toon("diStop", { color: "#5a1a1a", emissive: 0x000000, ink: false }), apt, [0.3, 0.3, 0.3], [HOLDX + 22, 0.2, TWZ + i * 2]));
  // side taxiway she turns into (towards the apron)
  { const s = tbox(24, 0.06, 60, asphM, [8, 8], apt); s.position.set(HOLDX - 20, 0.02, TWZ - 36); s.castShadow = false; }
  // terminal
  { const t = tbox(110, 11, 10, termM, [22, 11], apt); t.position.set(0, 5.5, -22); const r = box(toon("diTermR", { color: "#3a4666" }), apt, [112, 0.8, 12], [0, 11.3, -22]);
    const tw = cyl(1.6, 2.2, 18, toon("diTwr", { color: "#d8dce6" }), 12, apt); tw.position.set(44, 9, -30); const cab = cyl(4, 3.2, 3.5, glassM, 12, apt); cab.position.set(44, 19.5, -30); cyl(4.4, 4.4, 0.6, darkM, 12, apt).position.set(44, 21.5, -30); }
  // floodlight poles (sodium)
  const floods = [];
  for (const x of [-54, 1, 36]) { rod(greyM, apt, [x, 0, -12], [x, 17, -12], 0.28); box(lampM, apt, [3.2, 0.7, 1.6], [x, 17.2, -11.4]);
    const L = new THREE.PointLight(0xffb45a, 0, 70, 1.3); L.position.set(x, 16, -8); apt.add(L); floods.push(L); }
  { const L = new THREE.PointLight(0xffb45a, 0, 80, 1.2); L.position.set(HOLDX - 6, 15, TWZ - 14); apt.add(L); floods.push(L); }
  const wingSpot = new THREE.SpotLight(0xfff0d8, 0, 60, 0.6, 0.6, 1.2); wingSpot.position.set(-30, 14, 10); wingSpot.target.position.set(HX - 6, 3.5, GZ - 1); apt.add(wingSpot, wingSpot.target);
  const herSpot = new THREE.SpotLight(0xfff0d8, 0, 60, 0.6, 0.6, 1.2); herSpot.position.set(34, 14, 12); herSpot.target.position.set(SX + 6, 3.5, GZ - 1); apt.add(herSpot, herSpot.target);
  // hills + far city lights + stars
  api.hills(0, 0, 26, 900);
  { const n = 600, pts = []; for (let i = 0; i < n; i++) { const a = -1.4 + R() * 2.8, d = 500 + R() * 200; pts.push(Math.sin(a) * d, 1 + R() * 6, -Math.cos(a) * d + 100); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); const c = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffd080, size: 2.0, sizeAttenuation: false, fog: false })); apt.add(c); }
  const starG = new THREE.BufferGeometry(); { const sp = []; for (let i = 0; i < 700; i++) { const a = R() * Math.PI * 2, e = 0.15 + R() * 1.2, d = 1500; sp.push(Math.cos(a) * Math.cos(e) * d, Math.sin(e) * d, Math.sin(a) * Math.cos(e) * d); }
    starG.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); }
  const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: 0xffffff, size: 2.0, sizeAttenuation: false, fog: false })); scene.add(stars);
  // baggage carts and cones for foreground
  for (const [x, z] of [[-2, 14], [3, 20], [30, 18]]) { box(toon("diCart", { color: "#2a6ad8" }), apt, [2.2, 0.9, 1.4], [x, 0.8, z]); for (const dx of [-0.8, 0.8]) for (const dz of [-0.5, 0.5]) cyl(0.25, 0.25, 0.2, darkM, 10, apt).position.set(x + dx, 0.25, z + dz); }
  for (const [x, z] of [[-3, -4], [6, -6], [27, -4], [-25, 14]]) { const c = cyl(0.05, 0.3, 0.8, toon("diCone", { color: "#ff6a1a" }), 10, apt); c.position.set(x, 0.4, z); }

  // ---------- planes ----------
  const mkPlane = (stripe, full = true) => {
    const g = grp(0, 0, 0, apt), body = grp(0, 0, 0, g);
    const stripeM = toon("diStr" + stripe, { color: stripe });
    const fus = cyl(1.35, 1.35, 20, whiteM, 20, body); fus.rotation.x = Math.PI / 2; fus.position.set(0, 2.3, 0);
    const nose = sph(1.35, whiteM, body, 20); nose.scale.set(1, 1, 1.9); nose.position.set(0, 2.3, -10);
    const tail = cyl(0.35, 1.35, 6, whiteM, 20, body); tail.rotation.x = -Math.PI / 2; tail.position.set(0, 2.75, 13); tail.rotation.x = -Math.PI / 2 - 0.08;
    const fin = box(stripeM, body, [0.32, 5.2, 3.4], [0, 5.4, 14.6], [-0.35, 0, 0]);
    const stab = box(whiteM, body, [8.5, 0.22, 1.8], [0, 7.8, 15.6]);
    box(stripeM, body, [0.06, 0.32, 21], [1.37, 1.75, 0.5]); box(stripeM, body, [0.06, 0.32, 21], [-1.37, 1.75, 0.5]);
    // windscreen
    box(glassM, body, [1.9, 0.5, 0.9], [0, 3.05, -11.2], [0.55, 0, 0]);
    for (const sx of [-1, 1]) box(glassM, body, [0.1, 0.55, 0.9], [sx * 1.3, 2.95, -10.4]);
    const wingG = grp(0, 3.9, -1, body);
    const wing = box(whiteM, wingG, [27, 0.36, 2.7], [0, 0, 0]);
    const snowL = box(snowLayerM, wingG, [27, 1, 2.75], [0, 0.2, 0]); snowL.visible = false;
    const lumps = grp(0, 0, 0, wingG); lumps.visible = false;
    for (let i = 0; i < 46; i++) { const lx = -13 + 26 * hsh(i * 3 + 1), lz = -1.2 + 2.4 * hsh(i * 7 + 2), r = 0.18 + 0.22 * hsh(i * 11 + 3); if (Math.abs(lx) < 1.6) continue;
      const b = sph(r * 1.3, lumpM, lumps, 8); b.position.set(lx, 0, lz); }
    const snowS = box(snowLayerM, body, [8.6, 1, 1.9], [0, 7.95, 15.6]); snowS.visible = false;
    const fluid = add(new THREE.Mesh(BOX, fluidM), wingG); fluid.scale.set(27.2, 0.1, 2.9); fluid.position.set(0, 0.2, 0); fluid.castShadow = false; fluid.visible = false;
    const lights = { red: sph(0.2, redL, wingG, 8), green: sph(0.2, greenL, wingG, 8), beacon: sph(0.22, toon("diBcn" + stripe + full, { color: "#ff2a2a", emissive: 0xff0000, ink: false }), body, 8) };
    lights.red.position.set(-13.6, 0, 0); lights.green.position.set(13.6, 0, 0); lights.beacon.position.set(0, 3.7, 2);
    const props = [];
    for (const s of [-1, 1]) { const n = cyl(0.62, 0.55, 4.6, whiteM, 14, body); n.rotation.x = Math.PI / 2; n.position.set(s * 4.4, 3.5, -2.2);
      const pg = grp(s * 4.4, 3.5, -4.7, body); const sp = sph(0.35, propM, pg, 10); sp.scale.set(1, 1, 1.6);
      for (let i = 0; i < 6; i++) { const b = box(propM, pg, [0.22, 1.9, 0.06], [0, 0.95, 0]); const bg = new THREE.Group(); bg.add(b); b.position.set(0, 0.95, 0); bg.rotation.z = i / 6 * Math.PI * 2; pg.add(bg); }
      props.push(pg); }
    if (full) { for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { const w = box(glassM, body, [0.05, 0.5, 0.42], [s * 1.33, 2.6, -7.5 + i * 1.35]); }
      box(darkM, body, [0.08, 1.7, 0.9], [-1.34, 2.0, -8.4]);   // door
      for (const [x, z] of [[0, -8.5], [-1.6, 0.5], [1.6, 0.5]]) { rod(greyM, body, [x, 1.0, z], [x, 0.5, z], 0.1); const w = cyl(0.5, 0.5, 0.4, darkM, 12, body); w.rotation.z = Math.PI / 2; w.position.set(x, 0.5, z); } }
    else for (const [x, z] of [[0, -8.5], [-1.6, 0.5], [1.6, 0.5]]) { const w = cyl(0.5, 0.5, 0.4, darkM, 10, body); w.rotation.z = Math.PI / 2; w.position.set(x, 0.5, z); rod(greyM, body, [x, 1.0, z], [x, 0.5, z], 0.1); }
    return { g, body, wingG, snowL, snowS, fluid, props, lights, lumps };
  };
  const planes = { his: mkPlane("#1aa85a"), her: mkPlane("#e0362a") };
  const QCOL = ["#2a6ad8", "#e0a020", "#8a4ac8", "#1aa8a0", "#d85a2a", "#5a5a6a", "#2a6ad8", "#c83a6a", "#1a8a3a", "#e0a020", "#3a5ad8"];
  const queue = QCOL.map((c, i) => { const p = mkPlane(c, false); p.g.position.set(HOLDX - QSP * (i + 1), 0, TWZ); p.g.rotation.y = -Math.PI / 2; return p; });

  // her step ladder under her wing
  { const lg = grp(5, 0, 0.4, apt), lm = toon("diLad", { color: "#c8ccd6" }); for (const dx of [-0.35, 0.35]) { rod(lm, lg, [dx, 0, -0.5], [dx, 1.6, 0], 0.05, 6); rod(lm, lg, [dx, 0, 0.5], [dx, 1.6, 0], 0.05, 6); }
    for (let i = 1; i <= 3; i++) box(lm, lg, [0.8, 0.06, 0.25], [0, i * 0.4, -0.5 + i * 0.125]); box(toon("diLadT", { color: "#e0362a" }), lg, [0.9, 0.1, 0.45], [0, 1.6, 0]); }
  // ---------- de-icing truck ----------
  const truck = grp(TRX, 0, TRZ, apt); truck.rotation.y = 0;
  const trkM = toon("diTrk", { color: "#f2c21a" }), tankM = toon("diTank", { color: "#f4f4f0" });
  box(darkM, truck, [2.6, 0.5, 8], [0, 0.9, 0]); box(trkM, truck, [2.6, 2.4, 2.2], [0, 2.2, -3.6]); box(glassM, truck, [2.4, 1.0, 0.1], [0, 2.9, -4.72]);
  { const t = cyl(1.2, 1.2, 4.6, tankM, 16, truck); t.rotation.x = Math.PI / 2; t.position.set(0, 2.4, 0.8); box(trkM, truck, [2.6, 0.3, 5], [0, 1.2, 0.9]);
    box(toon("diTrkS", { color: "#e0362a" }), truck, [0.05, 0.4, 4.6], [1.22, 2.0, 0.8]); box(toon("diTrkS", { color: "#e0362a" }), truck, [0.05, 0.4, 4.6], [-1.22, 2.0, 0.8]); }
  for (const z of [-3.2, 1.5, 3.0]) for (const s of [-1, 1]) { const w = cyl(0.62, 0.62, 0.5, darkM, 12, truck); w.rotation.z = Math.PI / 2; w.position.set(s * 1.3, 0.62, z); }
  const beaconT = sph(0.25, toon("diTrkB", { color: "#ffa020", emissive: 0xff8000, ink: false }), truck, 8); beaconT.position.set(0, 3.55, -3.6);
  // turret + boom to the basket (fixed pose towards BASK; basket sways)
  const turret = cyl(0.9, 0.9, 0.8, trkM, 12, truck); turret.position.set(0, 3.1, 2.8);
  const J0 = [TRX, 3.4, TRZ + 2.8], J1 = [TRX + 1.2, 9.8, TRZ + 0.5];
  const boomM = toon("diBoom", { color: "#f2c21a" });
  rod(boomM, apt, J0, J1, 0.32); rod(boomM, apt, J1, [BASK[0] - 0.6, BASK[1] + 0.3, BASK[2]], 0.26);
  rod(darkM, apt, [J0[0] + 0.35, J0[1], J0[2]], [J1[0] + 0.35, J1[1], J1[2]], 0.06, 4);
  const basket = grp(...BASK, apt);
  box(toon("diBask", { color: "#ffffff" }), basket, [1.6, 0.9, 1.4], [0, 0, 0]); box(toon("diBaskR", { color: "#e0362a" }), basket, [1.7, 0.15, 1.5], [0, 0.5, 0]);
  rod(chromeM, basket, [0.6, 0.3, 0.2], [1.6, -0.3, 0.6], 0.08, 6);
  const sprayL = new THREE.PointLight(0xffb060, 0, 20, 1.5); sprayL.position.set(BASK[0] + 3, 5.5, BASK[2] + 2); apt.add(sprayL);

  // ---------- snow particles ----------
  const dotTex = P.ctex("diDot", 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(235,242,255,0.9)"); gr.addColorStop(1, "rgba(220,235,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }, { repeat: false });
  const NS = 3200, sGeo = new THREE.BufferGeometry(), sPos = new Float32Array(NS * 3); sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  const snow = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: 0.12, map: dotTex, transparent: true, depthWrite: false, color: "#ffffff", sizeAttenuation: true, fog: false })); snow.frustumCulled = false; scene.add(snow);

  // ================= HOME (sandpaper) =================
  const home = grp(HOMEX, 0, 0);
  { const f = tbox(8, 0.1, 8, toon("diFloor", { color: "#8a5a3a" }), [2, 2], home); f.position.set(0, -0.05, 0);
    const w = tbox(8, 4, 0.2, toon("diWallM", { map: wallT }), [2, 2], home); w.position.set(0, 2, -2);
    box(toon("diWinH", { color: "#1a2a5a", emissive: 0x0a1430 }), home, [1.6, 1.2, 0.05], [1.4, 2.2, -1.88]); box(whiteM, home, [1.75, 0.08, 0.1], [1.4, 1.58, -1.86]);
    const top = tbox(2.6, 0.08, 1.6, toon("diWoodM", { map: woodT }), [1, 1], home); top.position.set(0, 0.9, -0.6);
    for (const [x, z] of [[-1.2, -1.3], [1.2, -1.3], [-1.2, 0.1], [1.2, 0.1]]) box(toon("diLeg", { color: "#7a4a22" }), home, [0.08, 0.9, 0.08], [x, 0.45, z]);
    const sp = tbox(0.5, 0.012, 0.36, toon("diSandM", { map: sandT }), [0.3, 0.3], home); sp.position.set(0.05, 0.95, -0.5); sp.rotation.y = 0.15;
    box(toon("diMug", { color: "#e0362a" }), home, [0.12, 0.14, 0.12], [-0.6, 1.01, -0.8]); }
  const homeL = new THREE.PointLight(0xffd8a0, 0, 8, 1.2); homeL.position.set(-0.5, 2.6, 0.6); home.add(homeL);

  // ================= DIORAMA (wind tunnel) =================
  const dio = grp(DX, 0, 0);
  { const bk = tbox(30, 14, 0.2, toon("diGridM", { map: gridT, emissive: 0x040814 }), [2, 2], dio); bk.position.set(0, 4, -3); const fl = tbox(30, 0.2, 10, toon("diGridF", { map: gridT }), [2, 2], dio); fl.position.set(0, -0.6, 2); }
  const foil = (() => { const pts = [], N = 40, c = 6;
    const yt = (x) => 0.13 * 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1015 * x ** 4), yc = (x) => 0.05 * Math.sin(Math.PI * x);
    for (let i = 0; i <= N; i++) { const x = 1 - i / N; pts.push(new THREE.Vector2((x - 0.5) * c, (yc(x) + yt(x)) * c)); }
    for (let i = 1; i <= N; i++) { const x = i / N; pts.push(new THREE.Vector2((x - 0.5) * c, (yc(x) - yt(x)) * c)); }
    return { shape: new THREE.Shape(pts), top: (x) => (yc(x) + yt(x)) * c, c }; })();
  const foilG = grp(0, 3.2, 0, dio);
  { const geo = new THREE.ExtrudeGeometry(foil.shape, { depth: 2, bevelEnabled: false }); const m = add(new THREE.Mesh(geo, whiteM), foilG); m.position.z = -1; }
  const lumps = grp(0, 0, 0, foilG);
  for (let i = 0; i < 26; i++) { const x = 0.04 + i * 0.035, s = sph(0.12 + 0.08 * hsh(i), snowLayerM, lumps, 8); s.position.set((x - 0.5) * foil.c, foil.top(x) + 0.05, 1.0 - 0.1 * hsh(i + 5)); }
  const tubeLines = (rough, mat) => { const gG = grp(0, 0, 0, foilG); const ms = [];
    for (const d of [0.35, 0.8, 1.4, -0.5, -1.1]) { const pts = [];
      for (let i = 0; i <= 60; i++) { const xx = -6 + i * 0.2, x = (xx + foil.c / 2) / foil.c; let y;
        if (d > 0) { const onFoil = x >= 0 && x <= 1 ? foil.top(x) : 0; y = onFoil + d * (x >= 0 && x <= 1 ? 1 : 1) + (x > 1 ? -0.25 * Math.min(1, (x - 1)) * (d < 0.5 ? 1 : 0.5) : 0); }
        else y = (x >= 0 && x <= 1 ? -foil.top(x) * 0.5 : 0) + d;
        if (rough && d > 0 && x > 0.35) y += (0.5 / d) * 0.35 * Math.sin(i * 1.3 + d * 5) * Math.min(1, (x - 0.35) * 2);
        pts.push(new THREE.Vector3(xx, y, 1.02)); }
      const cur = new THREE.CatmullRomCurve3(pts); const m = add(new THREE.Mesh(new THREE.TubeGeometry(cur, 120, 0.045, 6, false), mat), gG); m.castShadow = false; ms.push(m); }
    return gG; };
  dashA.repeat.set(14, 1); dashB.repeat.set(14, 1);
  const lineA = tubeLines(false, toon("diLA", { map: dashA, emissive: 0x0a3050, ink: false })), lineB = tubeLines(true, toon("diLB", { map: dashB, emissive: 0x401a0a, ink: false }));
  const liftG = grp(0, 4.6, 1.0, dio);
  { const m = toon("diLift", { color: "#ffd21a", emissive: 0x403000 }); const sh = box(m, liftG, [0.5, 2.6, 0.2], [0, 1.3, 0]); const hd = add(new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.0, 4), m), liftG); hd.position.y = 3.1; hd.rotation.y = Math.PI / 4; }
  const dioL = new THREE.PointLight(0xc8e0ff, 0, 30, 1.2); dioL.position.set(0, 8, 8); dio.add(dioL);

  let propAng = 0, lastF = null;
  return {
    update(st, f, shot) {
      const set = shot.set; apt.visible = set === "apt"; home.visible = set === "home"; dio.visible = set === "dio";
      stars.visible = set === "apt" && (st.snow ?? 0) < 0.4;
      floods.forEach((L) => (L.intensity = set === "apt" ? 130 : 0)); wingSpot.intensity = set === "apt" && st.spray ? 90 : 0; herSpot.intensity = set === "apt" ? (st.herSpot ?? 60) : 0;
      sprayL.intensity = st.spray ? 60 : 0; homeL.intensity = set === "home" ? 14 : 0; dioL.intensity = set === "dio" ? 90 : 0;
      if (lastF === null || f < lastF || f - lastF > 3) propAng = f * 0.9; else propAng += (f - lastF) * 0.9; lastF = f;
      for (const k of ["his", "her"]) { const s = st.planes?.[k] || {}, p = planes[k]; p.g.visible = s.show !== false;
        p.g.position.set(s.x ?? (k === "his" ? HX : SX), s.y ?? 0, s.z ?? GZ); p.g.rotation.set(0, s.ry ?? 0, 0); p.body.rotation.x = s.pitch ?? 0;
        p.props.forEach((pg, i) => (pg.rotation.z = s.prop ? propAng * (i ? 1 : -1) : 0.3 * i));
        const sn = s.snow ?? 0; p.snowL.visible = sn > 0.01; p.snowL.scale.y = 0.04 + 0.32 * sn; p.snowL.position.y = 0.18 + 0.16 * sn; p.snowS.visible = sn > 0.2; p.snowS.scale.y = 0.04 + 0.2 * sn; p.lumps.visible = sn > 0.12; { const k = clamp((sn - 0.1) * 2.5); p.lumps.children.forEach((b) => b.scale.set(1.5 * k, 0.6 * k, 1.2 * k)); p.lumps.position.y = 0.2 + 0.32 * sn; }
        p.fluid.visible = !!s.fluid; p.lights.beacon.material.emissive.set(Math.floor(f / 14) % 2 ? 0xff0000 : 0x300000); }
      queue.forEach((p, i) => { p.g.visible = set === "apt"; p.props.forEach((pg) => (pg.rotation.z = propAng + i)); p.snowL.visible = (st.snow ?? 0) > 0.5; p.snowL.scale.y = 0.06; });
      stopBar.forEach((b) => { b.material.emissive.set(st.stopbar ? 0xff1010 : 0x000000); b.material.color.set(st.stopbar ? "#ff3a3a" : "#5a1a1a"); });
      beaconT.material.emissive.set(Math.floor(f / 10) % 2 ? 0xff8000 : 0x301800);
      basket.position.set(BASK[0] + 0.08 * Math.sin(f * 0.07), BASK[1] + 0.06 * Math.sin(f * 0.11), BASK[2]);
      gSnowM.opacity = clamp(st.gSnow ?? 0);
      // snow
      const sn = st.snow ?? 0; snow.visible = sn > 0.01 && set === "apt";
      if (snow.visible) { const c = st.snowC || [0, 0, 0], sp = st.snowR ?? 30, n = Math.floor(NS * clamp(sn));
        for (let k = 0; k < NS; k++) { if (k >= n) { sPos[k * 3 + 1] = -100; continue; } const t = (hsh(k) + f * (0.004 + 0.003 * hsh(k + 3))) % 1;
          sPos[k * 3] = c[0] + (hsh(k + 1) - 0.5) * sp + 0.6 * Math.sin(f * 0.03 + k); sPos[k * 3 + 1] = c[1] + 14 - t * 16; sPos[k * 3 + 2] = c[2] + (hsh(k + 2) - 0.5) * sp; }
        sGeo.attributes.position.needsUpdate = true; snow.material.size = st.snowSize ?? 0.12; }
      // diorama
      const rough = (st.rough ?? 0) > 0.5; lumps.visible = rough; lineA.visible = !rough; lineB.visible = rough;
      dashA.offset.x = -f * 0.05; dashB.offset.x = -f * 0.05; liftG.scale.set(1, clamp(st.lift ?? 1, 0.05, 1.2), 1);
    },
  };
}
