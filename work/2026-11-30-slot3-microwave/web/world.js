// Microwave: 1945 lab (origin, interior), molecule void (x=1000), radar hill (x=2000, day), 1947 showroom (x=3000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const room = (X, wallCol, trim, floorMap) => {
    const fl = tbox(14, 0.2, 14, toon("fl" + X, { map: floorMap }), [3, 3]); at(fl, X, -0.1, 0);
    const wm = toon("w" + X, { map: P.panel("w" + X, wallCol, trim) });
    const bw = tbox(14, 5, 0.3, wm, [4, 3]); at(bw, X, 2.5, -4);
    for (const s of [-1, 1]) { const sw = tbox(0.3, 5, 14, wm, [4, 3]); at(sw, X + s * 7, 2.5, 0); }
  };
  room(0, "#d8dcc8", "#5a6a5a", P.parquet());
  const benchM = toon("bench", { map: P.wood("bn", "#7a5a3a") }), metal = toon("metal", { color: "#8a9098" }), copper = toon("cu", { color: "#c87a4a" }), darkM = toon("dk", { color: "#2f3446" });
  const bench = (x, z, w) => { const t = tbox(w, 0.1, 1.1, benchM, [1, 1]); at(t, x, 0.8, z); const b = tbox(w - 0.1, 0.75, 1.0, toon("bnF", { map: P.wood("bnf", "#5a4028") }), [1, 1]); at(b, x, 0.38, z); };
  const magnetron = (x, y, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g);
    const c = tbox(0.36, 0.3, 0.3, copper, [1, 1], g); c.position.y = 0.15;
    for (let i = 0; i < 5; i++) { const fin = tbox(0.5, 0.02, 0.42, metal, [1, 1], g); fin.position.y = 0.05 + i * 0.06; }
    const horn = cyl(0.05, 0.08, 0.3, metal, 10, g); horn.position.set(0, 0.42, 0);
    const mag = tbox(0.14, 0.3, 0.36, darkM, [1, 1], g); mag.position.set(-0.26, 0.15, 0); const mag2 = mag.clone(); mag2.position.x = 0.26; g.add(mag2);
    return g; };
  bench(0.2, -1.4, 4.2); bench(-4.5, -1.4, 3.2); bench(4.6, -1.4, 3.2);
  const hero = magnetron(1.0, 0.85, -1.2, 1.1);
  for (let i = 0; i < 4; i++) magnetron(-5.6 + i * 0.75, 0.85, -1.5, 0.8);
  for (let i = 0; i < 4; i++) magnetron(3.6 + i * 0.7, 0.85, -1.5, 0.8);
  const shelf = tbox(6, 0.1, 0.5, benchM, [1, 1]); at(shelf, -2, 2.6, -3.7);
  for (let i = 0; i < 6; i++) { const b = tbox(0.4, 0.5, 0.3, i % 2 ? copper : darkM, [1, 1]); at(b, -4.4 + i * 0.9, 2.9, -3.7); }
  const board = tbox(3, 1.6, 0.06, toon("board", { color: "#2f4a3a" }), [1, 1]); at(board, 3.5, 2.6, -3.82);
  const lamp = cyl(0.3, 0.5, 0.3, toon("lamp", { color: "#3a5a4a" }), 12); at(lamp, 0.5, 4.2, -0.5);
  // ---- molecule void (x=1000) ----
  const v = tbox(200, 120, 1, unlit("void", { color: "#1d2c5a" }), [10, 10]); at(v, 1000, 20, -20);
  const vf = tbox(200, 1, 200, unlit("voidF", { color: "#16224a" }), [10, 10]); at(vf, 1000, -20, 0);
  // ---- radar hill (x=2000, day) ----
  const g2 = tbox(600, 1, 600, toon("g2", { map: P.grass("rh", "#7aa84a") }), [8, 8]); at(g2, 2000, -0.5, 0); g2.castShadow = false;
  const hut = tbox(5, 3, 4, toon("hut", { color: "#8a8a7a" }), [2, 2]); at(hut, 1995, 1.5, -6);
  const radar = new THREE.Group(); radar.position.set(2002, 0, -4); scene.add(radar);
  const mast = cyl(0.25, 0.35, 8, metal, 8, radar); mast.position.y = 4;
  const head = new THREE.Group(); head.position.y = 8.3; radar.add(head);
  const dishG = new THREE.SphereGeometry(4, 24, 12, 0, Math.PI * 2, 0, 0.75); const dish = new THREE.Mesh(dishG, toon("dish", { color: "#d0d4d8", side: THREE.DoubleSide })); add(dish, head); dish.rotation.x = Math.PI / 2 + 0.25; dish.position.z = 3.2;
  const feed = cyl(0.06, 0.06, 2.4, metal, 6, head); feed.rotation.x = Math.PI / 2 - 0.25; feed.position.set(0, 0.3, 1.6);
  for (let i = 0; i < 8; i++) tree(1960 + i * 9, -40 - R() * 10, 1.2);
  hills(2000, 0, 20, 900);
  // ---- 1947 showroom (x=3000) ----
  room(3000, "#f0e2c0", "#b06a3a", P.carpet ? P.carpet() : P.parquet());
  const ovenM = toon("oven", { color: "#c8ccd0" }), stripe = toon("ovS", { color: "#d0503a" });
  const oven = new THREE.Group(); oven.position.set(3000.6, 0, -1.6); scene.add(oven);
  const ob = tbox(1.0, 1.8, 0.8, ovenM, [1, 1], oven); ob.position.y = 0.9;
  const door = tbox(0.8, 0.5, 0.04, toon("ovD", { color: "#9aa0a8" }), [1, 1], oven); door.position.set(0, 1.0, 0.42);
  const win = tbox(0.5, 0.28, 0.02, unlit("ovW", { color: "#2a3040" }), [1, 1], oven); win.position.set(-0.05, 1.0, 0.445);
  for (let i = 0; i < 3; i++) { const d = cyl(0.05, 0.05, 0.04, darkM, 10, oven); d.rotation.x = Math.PI / 2; d.position.set(0.32, 1.45 - i * 0.14, 0.42); }
  const st = tbox(1.02, 0.08, 0.82, stripe, [1, 1], oven); st.position.y = 1.62;
  const vent = tbox(0.7, 0.3, 0.02, darkM, [1, 1], oven); vent.position.set(0, 0.35, 0.41);
  const plant = cyl(0.25, 0.2, 0.5, toon("pot2", { color: "#b06a3a" }), 10); at(plant, 2998.2, 0.25, -3.2); const pl = sph(0.5, api.leafM[0]); at(pl, 2998.2, 0.9, -3.2);
  return { update(st) { head.rotation.y = st.radar ?? 0; } };
}
