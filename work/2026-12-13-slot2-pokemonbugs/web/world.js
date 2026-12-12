// Pokémon / Doctor Bug world: a city bus today (origin, street slides past), a 1970s Tokyo-suburb field at x=3000
// (grass, houses, bulldozers, a concrete slab that spreads, grey blocks that rise), a workbench room at x=6000
// (two generic handhelds joined by a cable, grass that sprouts on the bench).
import { path } from "/engine3d/motion.js";
export const FX = 3000, DX = 6000;
// cable between the two handhelds (room-local coords)
export const CABLE = [[0, 0.962, 0.205], [0.045, 0.957, 0.13], [-0.035, 0.956, 0.03], [0.035, 0.957, -0.07], [0, 0.962, -0.155]];
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const W_ = {};
  const flat = (m) => { m.castShadow = false; return m; };
  // ---------- painters (flat colours, dark seams) ----------
  const asphalt = P.ctex("asph", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#6c6f76"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "rgba(40,40,48,0.15)" : "rgba(255,255,255,0.08)"; g.fillRect(r() * W, r() * H, 3 + r() * 5, 3 + r() * 5); }
    g.fillStyle = "#f2efe6"; g.fillRect(0, H / 2 - 6, W / 2, 12);
    g.fillStyle = "#4a4d55"; g.fillRect(0, 0, 4, H);
  });
  const concrete = P.ctex("concr", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#a3a29c"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "rgba(60,60,60,0.12)" : "rgba(255,255,255,0.1)"; g.fillRect(r() * W, r() * H, 2 + r() * 5, 2 + r() * 5); }
    g.fillStyle = "#77766f"; g.fillRect(0, 0, W, 5); g.fillRect(0, 0, 5, H);
  });
  const apt = (key, wall) => P.ctex("apt" + key, 256, 256, (g, r, W, H) => {
    g.fillStyle = wall; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) { g.fillStyle = r() < 0.2 ? "#e8d9a0" : "#3a4a62"; g.fillRect(18 + x * 80, 30 + y * 128, 50, 62); }
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 118, W, 10); g.fillRect(0, 246, W, 10);
  });
  const city = (key, wall, win) => P.ctex("city" + key, 256, 256, (g, r, W, H) => {
    g.fillStyle = wall; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.fillStyle = r() < 0.25 ? "#ffe8a8" : win; g.fillRect(20 + x * 80, 18 + y * 84, 46, 54); }
    g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(0, 0, 4, H);
  });
  const houseW = P.ctex("houseW", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#efe4cc"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#6a4a32"; g.fillRect(0, 0, W, 10); g.fillRect(0, 0, 10, H);
    g.fillStyle = "#c9dcec"; g.fillRect(60, 70, 130, 90); g.fillStyle = "#6a4a32"; g.fillRect(123, 70, 6, 90); g.fillRect(60, 113, 130, 5);
  });

  // ================= BUS (origin) =================
  const busG = new THREE.Group(); scene.add(busG); W_.bus = busG;
  {
    const red = toon("busRed", { color: "#d9483b" }), cream = toon("busCream", { color: "#f2ead8" }), seatM = toon("seat", { color: "#2f5fb0" }), poleM = toon("pole", { color: "#f2c230" });
    const floorM = toon("busFloor", { color: "#5a5f6a" }), darkM = toon("busDark", { color: "#2a2c33" });
    const L = 12, Wd = 2.5;
    tbox(L, 0.2, Wd, floorM, [2, 2], busG).position.set(0, -0.1, 0);
    tbox(L, 0.15, Wd + 0.1, cream, [2, 2], busG).position.set(0, 2.47, 0);
    for (const s of [-1, 1]) {
      tbox(L, 1.2, 0.08, red, [2, 2], busG).position.set(0, 0.4, s * Wd / 2);
      tbox(L, 0.3, 0.08, cream, [2, 2], busG).position.set(0, 2.3, s * Wd / 2);
      for (let x = -L / 2 + 0.75; x <= L / 2; x += 1.5) tbox(0.12, 1.2, 0.1, cream, [1, 1], busG).position.set(x, 1.6, s * Wd / 2);
      tbox(L, 0.06, 0.16, darkM, [1, 1], busG).position.set(0, 1.0, s * (Wd / 2 - 0.03));
    }
    for (const s of [-1, 1]) tbox(0.1, 3.0, Wd, cream, [2, 2], busG).position.set(s * L / 2, 1.0, 0);
    tbox(L, 0.5, Wd - 0.1, darkM, [2, 2], busG).position.set(0, -0.45, 0);
    const wheels = [];
    for (const x of [-3.6, 3.6]) for (const s of [-1, 1]) {
      const wg = new THREE.Group(); wg.position.set(x, -0.5, s * 1.2); busG.add(wg);
      const w = cyl(0.47, 0.47, 0.3, darkM, 18, wg); w.rotation.x = Math.PI / 2;
      const hub = tbox(0.5, 0.1, 0.32, toon("hub", { color: "#c8ccd4" }), [1, 1], wg); hub.position.z = 0;
      wheels.push(wg);
    }
    W_.wheels = wheels;
    for (let x = -5; x <= 5; x += 1.1) for (const s of [-1, 1]) {
      if (s > 0 && Math.abs(x) < 1.2) continue;
      if (s < 0 && Math.abs(x - 0.4) < 1.2) continue;
      tbox(0.5, 0.1, 0.85, seatM, [1, 1], busG).position.set(x, 0.5, s * 0.72);
      tbox(0.1, 0.65, 0.85, seatM, [1, 1], busG).position.set(x + 0.24, 0.85, s * 0.72);
      tbox(0.4, 0.45, 0.06, darkM, [1, 1], busG).position.set(x, 0.25, s * 0.72);
    }
    for (const x of [-4.4, -2.2, 2.2, 4.4]) for (const s of [-1, 1]) { const pl = cyl(0.025, 0.025, 2.4, poleM, 8, busG); pl.position.set(x, 1.2, s * 0.32); }
    const rail = cyl(0.02, 0.02, L, poleM, 6, busG); rail.rotation.z = Math.PI / 2; rail.position.set(0, 2.05, 0.3);
    const lightS = tbox(L - 1, 0.04, 0.25, unlit("busLight", { color: "#fff6dc" }), [1, 1], busG); lightS.position.set(0, 2.38, 0); lightS.castShadow = false;
  }
  // the street slides past the bus
  const street = new THREE.Group(); scene.add(street); W_.street = street;
  {
    flat(tbox(1200, 0.1, 13, toon("road", { map: concrete }), [4, 4], street)).position.set(0, -1.0, 0);
    for (const s of [-1, 1]) flat(tbox(1200, 0.3, 6, toon("pave", { map: asphalt }), [6, 6], street)).position.set(0, -0.9, s * 9.5);
    flat(tbox(1200, 0.1, 200, toon("lot", { color: "#8a8c86" }), [8, 8], street)).position.set(0, -1.1, 0);
    const cols = [["#e9c8a0", "#4a5a7a"], ["#c8d8e8", "#3a4a62"], ["#e8a890", "#4a3a3a"], ["#d8e0b8", "#3a5a4a"], ["#f0e0c8", "#5a4a6a"]];
    const mats = cols.map((c, i) => toon("city" + i, { map: city(i, c[0], c[1]) }));
    let i = 0;
    for (let x = -600; x < 600; x += 13) for (const s of [-1, 1]) {
      const h = 8 + ((i * 7) % 5) * 3.5, b = tbox(12, h, 10, mats[i % 5], [4, 4], street); b.position.set(x + R() * 2, -0.75 + h / 2, s * 16); i++;
    }
    const ironM = toon("iron", { color: "#2a2c33" });
    for (let x = -600; x < 600; x += 24) for (const s of [-1, 1]) {
      const pst = cyl(0.07, 0.1, 4.2, ironM, 6, street); pst.position.set(x, 1.3, s * 11);
      const lt = sph(0.28, unlit("lampY", { color: "#ffe6a6" }), street); lt.position.set(x, 3.45, s * 11);
      const t = tree(x + 12, s * 12.2, 0.75, street); t.position.y = -0.75;
    }
  }

  // ================= FIELD (x = FX) =================
  const fieldG = new THREE.Group(); scene.add(fieldG); W_.field = fieldG;
  const clumps = [];
  {
    const grassM = toon("grassF", { map: P.grass() });
    flat(tbox(700, 0.4, 700, grassM, [4, 4], fieldG)).position.set(FX, -0.2, 0);
    flat(tbox(2.2, 0.05, 300, toon("dirt", { map: P.gravel(), color: "#d8b88a" }), [3, 3], fieldG)).position.set(FX + 3.2, 0.03, 0);
    const tg = [toon("tg1", { color: "#5f9a3c" }), toon("tg2", { color: "#78ad48" }), toon("tg3", { color: "#4f8a3a" })];
    const rr = P.rng(77);
    for (let i = 0; i < 260; i++) {
      const x = FX + (rr() - 0.5) * 70, z = -60 + rr() * 72;
      if (Math.abs(x - FX) < 2.6 && z > -4 && z < 5) continue;
      if (Math.abs(x - FX - 3.2) < 1.4) continue;
      const h = 0.5 + rr() * 0.6, c = cyl(0, 0.22 + rr() * 0.15, h, tg[i % 3], 6, fieldG); c.position.set(x, h / 2, z);
      clumps.push(c);
    }
    // houses with dark tiled roofs
    const wallM = toon("houseW", { map: houseW }), roofM = toon("roofJ", { map: P.slate("roofj", "#4a5466") });
    for (const [x, z, ry] of [[-16, -28, 0.1], [-26, -36, -0.2], [14, -30, 0.15], [24, -24, -0.3], [-8, -46, 0], [30, -44, 0.2], [-36, -20, 0.3], [40, -32, -0.1]]) {
      const g = new THREE.Group(); g.position.set(FX + x, 0, z); g.rotation.y = ry; fieldG.add(g);
      tbox(8, 3.2, 6, wallM, [4, 3.2], g).position.y = 1.6;
      frustum([0, 0], [9.4, 7.4], 3.2, [0, 0], [6, 0.6], 5.4, roofM, [3, 3], g);
    }
    // wooden power poles along the path
    const poleM = toon("wpole", { color: "#7a5a3a" });
    for (let z = -60; z < 40; z += 14) { const pl = cyl(0.12, 0.15, 8, poleM, 6, fieldG); pl.position.set(FX + 5, 4, z); const cb = tbox(1.6, 0.12, 0.12, poleM, [1, 1], fieldG); cb.position.set(FX + 5, 7.4, z); }
    for (const [x, z, s] of [[-10, -12, 1.1], [9, -14, 1.2], [-20, -6, 1.0], [18, -8, 1.1], [-4, -20, 1.2], [6, -38, 1.0], [-30, -50, 1.3], [26, -56, 1.2]]) { const t = tree(FX + x, z, s, fieldG); clumps.push(t); }
  }
  hills(FX, 0, 26, 1400);
  // concrete slab spreads from z=-62 towards the camera
  const slabG = new THREE.Group(); slabG.position.set(FX, 0, -62); fieldG.add(slabG); W_.slab = slabG;
  { const s = tbox(76, 0.14, 76, toon("concr", { map: concrete }), [4, 4], slabG); s.position.set(0, 0.0, 38); s.castShadow = false; s.receiveShadow = true; }
  // grey blocks rise
  const blocks = [];
  {
    const am = [toon("apt0", { map: apt(0, "#b8b8b2") }), toon("apt1", { map: apt(1, "#a8acb0") }), toon("apt2", { map: apt(2, "#c4c0b8") })];
    for (const [x, z, w, h, d] of [[-24, -40, 14, 18, 10], [-6, -48, 16, 24, 10], [12, -42, 14, 20, 10], [30, -50, 14, 26, 10], [-38, -54, 14, 22, 10], [2, -30, 12, 14, 9]]) {
      const g = new THREE.Group(); g.position.set(FX + x, 0, z); fieldG.add(g);
      tbox(w, h, d, am[blocks.length % 3], [4.5, 4.5], g).position.y = h / 2;
      tbox(w + 0.4, 0.4, d + 0.4, toon("aptTop", { color: "#8a8c8a" }), [2, 2], g).position.y = h + 0.2;
      g.scale.y = 0.001; g.visible = false; blocks.push(g);
    }
  }
  // two bulldozers
  const dozers = [];
  {
    const yel = toon("dozY", { color: "#f2b632" }), blk = toon("dozK", { color: "#2a2a30" }), gls = toon("dozG", { color: "#9fd0e8" }), stl = toon("dozS", { color: "#8a8c90" });
    for (const x of [-2.0, 2.6]) {
      const g = new THREE.Group(); g.position.set(FX + x, 0, -50); fieldG.add(g);
      for (const s of [-1, 1]) tbox(0.7, 1.0, 4.2, blk, [1, 1], g).position.set(s * 1.15, 0.5, 0);
      tbox(1.9, 1.2, 3.2, yel, [2, 2], g).position.set(0, 1.5, -0.3);
      tbox(1.5, 1.3, 1.4, gls, [1, 1], g).position.set(0, 2.75, -0.9);
      tbox(1.7, 0.12, 1.6, yel, [1, 1], g).position.set(0, 3.45, -0.9);
      const st = cyl(0.1, 0.1, 1.0, blk, 6, g); st.position.set(0.6, 2.6, 0.8);
      tbox(3.2, 1.2, 0.25, stl, [2, 1], g).position.set(0, 0.7, 2.6);
      for (const s of [-1, 1]) tbox(0.15, 0.15, 1.2, yel, [1, 1], g).position.set(s * 0.9, 1.2, 1.9);
      dozers.push(g);
    }
  }

  // ================= ROOM (x = DX) =================
  const roomG = new THREE.Group(); roomG.position.set(DX, 0, 0); scene.add(roomG); W_.room = roomG;
  const screens = [];
  const sprouts = [];
  {
    flat(tbox(8, 0.2, 8, toon("parq", { map: P.parquet() }), [3, 3], roomG)).position.set(0, -0.1, 0);
    const wallM = toon("rwall", { color: "#e8dcc4" });
    tbox(8, 3.2, 0.2, wallM, [4, 4], roomG).position.set(0, 1.6, -3);
    tbox(0.2, 3.2, 8, wallM, [4, 4], roomG).position.set(-3, 1.6, 0);
    tbox(0.2, 3.2, 8, wallM, [4, 4], roomG).position.set(3, 1.6, 0);
    tbox(8, 3.2, 0.2, wallM, [4, 4], roomG).position.set(0, 1.6, 4);
    flat(tbox(8, 0.2, 8, toon("rceil", { color: "#f4ecd8" }), [4, 4], roomG)).position.set(0, 3.3, 0);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.4), unlit("rwin", { color: new THREE.Color("#fff2cf").multiplyScalar(1.3) }));
    add(win, roomG); win.position.set(-2.88, 1.8, -1.2); win.rotation.y = Math.PI / 2; win.castShadow = false;
    tbox(0.1, 1.6, 2.0, toon("rwinF", { color: "#8a6a4a" }), [1, 1], roomG).position.set(-2.92, 1.8, -1.2);
    // shelf with boxes on the back wall
    const wd = toon("rwood", { map: P.wood("bench", "#a8743e") });
    tbox(2.2, 0.06, 0.35, wd, [1, 1], roomG).position.set(-1.2, 1.9, -2.8);
    for (const [x, w, h, c] of [[-2.0, 0.4, 0.3, "#5a8ad0"], [-1.5, 0.3, 0.45, "#d6602e"], [-1.05, 0.5, 0.25, "#7fbf5a"], [-0.5, 0.3, 0.35, "#e8c45a"]]) tbox(w, h, 0.3, toon("box" + c, { color: c }), [1, 1], roomG).position.set(x, 1.93 + h / 2, -2.8);
    // workbench
    tbox(1.7, 0.06, 0.85, wd, [1, 1], roomG).position.set(0, 0.92, 0);
    for (const sx of [-0.78, 0.78]) for (const sz of [-0.36, 0.36]) tbox(0.07, 0.9, 0.07, wd, [1, 1], roomG).position.set(sx, 0.45, sz);
    // desk lamp
    const lm = toon("lamp", { color: "#2f6ad0" });
    const lb = cyl(0.08, 0.1, 0.03, lm, 12, roomG); lb.position.set(-0.6, 0.965, -0.25);
    const la = cyl(0.012, 0.012, 0.45, lm, 6, roomG); la.position.set(-0.6, 1.19, -0.25);
    const ls = cyl(0.04, 0.12, 0.14, lm, 12, roomG); ls.position.set(-0.52, 1.4, -0.2); ls.rotation.z = -0.5;
    // two generic handhelds lying on the bench (portrait, screens up)
    const handheld = (z, col, key) => {
      const g = new THREE.Group(); g.position.set(0, 0.95, z); roomG.add(g);
      tbox(0.15, 0.024, 0.09, toon(key, { color: col }), [1, 1], g).position.y = 0.012;
      tbox(0.068, 0.003, 0.058, toon("bezel", { color: "#3a3d48" }), [1, 1], g).position.set(0, 0.0245, 0);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.044), new THREE.MeshBasicMaterial({ color: "#7f9a60" })); scr.rotation.x = -Math.PI / 2; scr.position.set(0, 0.0262, 0);
      add(scr, g); scr.castShadow = false; screens.push(scr);
      const dk = toon("btn" + key, { color: col === "#3fb8a8" ? "#1f6a8a" : "#8a3a1a" });
      for (const [bx, bz] of [[-0.052, -0.012], [-0.052, 0.014], [0.052, -0.012], [0.052, 0.014]]) { const b = cyl(0.008, 0.008, 0.006, dk, 10, g); b.position.set(bx, 0.026, bz); }
      return g;
    };
    handheld(0.25, "#3fb8a8", "hhA"); handheld(-0.2, "#f08a2c", "hhB");
    // cable
    const pts = []; for (let i = 0; i <= 60; i++) pts.push(new THREE.Vector3(...path(CABLE, i / 60)));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0045, 6), toon("cable", { color: "#3a3d48" }));
    add(tube, roomG);
    // grass + flowers that sprout on the bench
    const sg = [toon("sg1", { color: "#5fb83c" }), toon("sg2", { color: "#7fd04a" }), toon("sg3", { color: "#4fa03a" })];
    const fl = [toon("fl1", { color: "#ffd84a" }), toon("fl2", { color: "#ff8ac8" }), toon("fl3", { color: "#ffffff" })];
    const rr = P.rng(31);
    for (let i = 0; i < 230; i++) {
      const x = (rr() - 0.5) * 1.55, z = (rr() - 0.5) * 0.78;
      if (Math.abs(x) < 0.09 && z > -0.26 && z < 0.31) continue;
      const h = 0.03 + rr() * 0.05, g = new THREE.Group(); g.position.set(x, 0.95, z); roomG.add(g);
      const c = cyl(0, 0.011 + rr() * 0.006, h, sg[i % 3], 5, g); c.position.y = h / 2;
      if (i % 9 === 0) { const f = sph(0.009, fl[i % 3], g, 6); f.position.y = h + 0.004; }
      g.scale.setScalar(0.001); g.visible = false;
      sprouts.push({ g, d: Math.hypot(x, z * 1.6) });
    }
  }
  return {
    update(st, f, shot) {
      busG.visible = street.visible = shot.set === "bus";
      fieldG.visible = shot.set === "field";
      roomG.visible = shot.set === "room";
      street.position.x = f * 0.3;
      for (const w of W_.wheels) w.rotation.z = -f * 0.3 / 0.47;
      // field
      const front = -62 + 76 * st.slab;
      slabG.scale.z = Math.max(0.001, st.slab); slabG.visible = st.slab > 0;
      for (const c of clumps) c.visible = c.position.z < front - 0.5 ? false : true;
      blocks.forEach((b, i) => { const t = Math.max(0, Math.min(1, st.blocks * 1.6 - i * 0.12)); b.visible = t > 0; b.scale.y = Math.max(0.001, t); });
      dozers.forEach((d, i) => { d.visible = st.dozersOn; d.position.z = st.dozerZ - i * 4; });
      // room
      for (const s of screens) s.material.color.set(st.glow > 0 ? new THREE.Color("#7f9a60").lerp(new THREE.Color("#e6ffc4"), st.glow) : "#7f9a60");
      for (const s of sprouts) { const t = Math.max(0, Math.min(1, st.grass * 1.8 - s.d * 1.1)); s.g.visible = t > 0; s.g.scale.setScalar(Math.max(0.001, t)); }
    },
  };
}
