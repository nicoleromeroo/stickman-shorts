// Fleming's lab at St Mary's (origin, a room) + a hospital ward (x=1000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, building } = api;
  const gg = new THREE.PlaneGeometry(4000, 4000); gg.rotateX(-Math.PI / 2); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1000, uv.getY(i) * 1000);
  add(new THREE.Mesh(gg, toon("street", { map: P.cobble() }))).castShadow = false;
  // ---- lab room 10 x 9 ----
  const lab = new THREE.Group(); scene.add(lab);
  const wallM = toon("labWall", { map: P.panel("lab", "#d8e2cf", "#7a8a6a") });
  const fl = tbox(12, 0.2, 11, toon("labFloor", { map: P.parquet() }), [3, 3], lab); fl.position.y = -0.075;
  for (const [w, d, x, z] of [[12, 0.3, 0, -4.5], [0.3, 11, -5.5, 0], [0.3, 11, 5.5, 0], [12, 0.3, 0, 6]]) { const wl = tbox(w, 4.2, d, wallM, [3.2, 4.2], lab); wl.position.set(x, 2.1, z); wl.castShadow = false; if (z === 6) wl.userData.cull = true; }
  const ceil = tbox(12, 0.2, 11, toon("labCeil", { color: "#efece2" }), [4, 4], lab); ceil.position.set(0, 4.3, 0.75); ceil.castShadow = false;
  // window (left wall) and door (right wall)
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.0), unlit("labWin", { color: new THREE.Color("#dfeaf2") })); add(win, lab, "world"); win.position.set(-5.33, 2.4, -1); win.rotation.y = Math.PI / 2; win.castShadow = false;
  const door = tbox(0.12, 2.4, 1.2, toon("door", { map: P.wood("door", "#7a4e2c") }), [1, 2], lab); door.position.set(5.32, 1.2, 1.8);
  // calendar on the back wall
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.1), unlit("cal", { map: P.ctex("calendar", 180, 220, (g) => { g.fillStyle = "#fbf3de"; g.fillRect(0, 0, 180, 220); g.fillStyle = "#b8262e"; g.fillRect(0, 0, 180, 50); g.fillStyle = "#fbf3de"; g.font = "bold 30px Georgia"; g.textAlign = "center"; g.fillText("SEPT", 90, 36); g.fillStyle = "#3a2a20"; g.font = "bold 90px Georgia"; g.fillText("1928", 90, 150); }, { repeat: false }) }));
  add(cal, lab, "world"); cal.position.set(2.6, 2.6, -4.33); cal.castShadow = false;
  // bench along the back wall + shelves
  const benchTop = tbox(7, 0.1, 1.2, toon("benchTop", { color: "#3a3a40" }), [1, 1], lab); benchTop.position.set(-0.5, 0.95, -3.6);
  const benchBody = tbox(7, 0.9, 1.1, toon("benchBody", { map: P.wood("bench", "#8a5a34") }), [1, 1], lab); benchBody.position.set(-0.5, 0.45, -3.6);
  for (const y of [2.1, 2.8]) { const sh = tbox(5, 0.06, 0.4, toon("shelf", { map: P.wood("shelf", "#7a4e2c") }), [1, 1], lab); sh.position.set(-1.5, y, -4.1); }
  const glassC = ["#9ad0c0", "#c08a6a", "#a0b8e0", "#e0c070"];
  for (let i = 0; i < 14; i++) { const b = cyl(0.08, 0.1, 0.35 + (i % 3) * 0.1, toon("bot" + (i % 4), { color: glassC[i % 4] }), 8, lab); b.position.set(-3.6 + i * 0.32, (i < 7 ? 2.1 : 2.8) + 0.2, -4.05); if (i >= 7) b.position.x -= 2.2; }
  // microscope
  const mic = new THREE.Group(); mic.position.set(-2.6, 1.0, -3.5); lab.add(mic);
  const mb = tbox(0.3, 0.06, 0.25, toon("micB", { color: "#2a2c33" }), [1, 1], mic); mb.position.y = 0.03;
  const ma = cyl(0.03, 0.03, 0.45, toon("micA", { color: "#2a2c33" }), 8, mic); ma.position.set(0, 0.25, -0.06);
  const mt = cyl(0.045, 0.045, 0.3, toon("micT", { color: "#c8a24a" }), 10, mic); mt.position.set(0, 0.42, 0.03); mt.rotation.x = 0.4;
  // messy piles of petri dishes (the "dishes")
  const dishM = toon("dishGlass", { color: "#e2eef0" }), agar = toon("agar", { color: "#f0dc9a" });
  const piles = new THREE.Group(); lab.add(piles); const pileList = [];
  for (const [x, n] of [[-1.3, 7], [-0.6, 10], [0.2, 6], [0.9, 12], [1.6, 8]]) {
    const pg = new THREE.Group(); pg.position.set(x, 1.0, -3.45 + (x * 7) % 0.3); piles.add(pg); pileList.push(pg);
    for (let i = 0; i < n; i++) { const d = cyl(0.17, 0.17, 0.045, i % 3 ? dishM : agar, 16, pg); d.position.set(((i * 37) % 7 - 3) * 0.012, 0.025 + i * 0.05, ((i * 13) % 5 - 2) * 0.01); }
  }
  // papers
  for (let i = 0; i < 6; i++) { const pp = tbox(0.3, 0.005, 0.4, toon("paper", { color: "#f6ecd0" }), [1, 1], lab); pp.position.set(-3.2 + i * 0.5, 1.01 + i * 0.002, -3.3); pp.rotation.y = i * 0.5; }
  // ---- hospital ward (x=1000) ----
  const ward = new THREE.Group(); ward.position.set(1000, 0, 0); scene.add(ward);
  const wwall = toon("wardWall", { map: P.panel("ward", "#e8eef0", "#9ab0b8") });
  const wf = tbox(16, 0.2, 14, toon("wardFloor", { color: "#c8d2d0" }), [3, 3], ward); wf.position.y = -0.075;
  for (const [w, d, x, z] of [[16, 0.3, 0, -6], [0.3, 14, -7, 0], [0.3, 14, 7, 0]]) { const wl = tbox(w, 4.5, d, wwall, [3.2, 4.5], ward); wl.position.set(x, 2.25, z); wl.castShadow = false; }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const bed = new THREE.Group(); bed.position.set(s * 3.4, 0, -4 + i * 3.2); ward.add(bed);
    const fr = tbox(1.2, 0.5, 2.2, toon("bedF", { color: "#d8dcd8" }), [1, 1], bed); fr.position.y = 0.55;
    const sheet = tbox(1.15, 0.12, 1.6, toon("sheet", { color: "#f8f8f4" }), [1, 1], bed); sheet.position.set(0, 0.86, 0.25);
    const pil = tbox(0.8, 0.15, 0.35, toon("pillow", { color: "#ffffff" }), [1, 1], bed); pil.position.set(0, 0.9, -0.85);
    const head = tbox(1.2, 1.2, 0.08, toon("bedH", { color: "#9ab0b8" }), [1, 1], bed); head.position.set(0, 0.9, -1.1);
  }
  for (const z of [-3, 1.5]) { const w2 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.2), unlit("wardWin", { color: new THREE.Color("#fff4d6") })); add(w2, ward, "world"); w2.position.set(-6.83, 2.6, z); w2.rotation.y = Math.PI / 2; w2.castShadow = false; }
  // close-up dish set (x=-500): dark bench top
  const dt = tbox(2.4, 1.0, 1.6, toon("dishBench", { color: "#3a3a40" }), [1, 1]); at(dt, -500, 0.5, 0);
  const dwall = tbox(4, 3, 0.2, wallM, [3.2, 3]); at(dwall, -500, 1.5, -0.9);
  return { update(st) {
    const k = st.topple || 0; // the tallest pile slides off on "dishes"
    const pg = pileList[3]; pg.rotation.x = 1.3 * k; pg.rotation.z = -0.3 * k; pg.position.z = -3.45 + 0.9 * k; pg.position.y = 1.0 - 0.75 * k * k;
  } };
}
