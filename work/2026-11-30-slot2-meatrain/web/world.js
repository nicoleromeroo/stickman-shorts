// Meat shower: Kentucky farm (pot at origin-ish, field to +x), lab at x=1000 (interior).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const grass = tbox(1300, 1, 1300, toon("gr", { map: P.grass("ky", "#86b452") }), [8, 8]); at(grass, 0, -0.5, 0); grass.castShadow = false;
  const yard = tbox(18, 0.06, 14, toon("yard", { map: P.gravel() }), [3, 3]); at(yard, -4, 0.02, 0);
  // farmhouse
  const plank = toon("plank", { map: P.wood("plk", "#b98a5a") }), roofM = toon("roof", { map: P.slate() }), winM = unlit("win", { color: "#3a4660" }), doorM = toon("door", { color: "#7a3a2a" });
  const house = tbox(11, 5.5, 8, plank, [2, 2]); at(house, -11, 2.75, -9);
  frustum([-11, -9], [11.6, 8.6], 5.5, [-11, -9], [11.6, 0.4], 9, roofM, [3, 3]);
  const porch = tbox(11, 0.3, 2.6, toon("porch", { map: P.wood("prc", "#8a6a44") }), [2, 2]); at(porch, -11, 0.15, -3.7);
  for (const x of [-15.5, -6.5]) { const c = cyl(0.12, 0.12, 3.2, plank, 6); at(c, x, 1.6, -2.6); }
  const pr = tbox(11.6, 0.2, 3, roofM, [3, 3]); at(pr, -11, 3.3, -3.6);
  const door = tbox(1.3, 2.4, 0.1, doorM, [1, 1]); at(door, -11, 1.2, -4.96);
  for (const x of [-14.5, -7.5]) { const w = tbox(1.4, 1.2, 0.1, winM, [1, 1]); at(w, x, 2.6, -4.96); }
  const chim = tbox(1, 3, 1, toon("chim", { color: "#a85a3a" }), [1, 1]); at(chim, -14, 9, -9);
  // soap pot on a little fire
  const pot = cyl(0.62, 0.48, 0.8, toon("pot", { color: "#2c2a2e" }), 18); at(pot, 2, 0.7, 2);
  const soap = cyl(0.56, 0.56, 0.05, toon("soapL", { color: "#e8dcc0" }), 18); at(soap, 2, 1.06, 2);
  for (let i = 0; i < 3; i++) { const l = cyl(0.04, 0.04, 1.0, toon("lg", { color: "#5a3a22" }), 5); const a = (i / 3) * Math.PI * 2; at(l, 2 + Math.cos(a) * 0.5, 0.45, 2 + Math.sin(a) * 0.5); l.rotation.z = Math.cos(a) * 0.3; l.rotation.x = -Math.sin(a) * 0.3; }
  const fire = cyl(0.0, 0.32, 0.4, unlit("fire", { color: "#ff9a3a" }), 7); at(fire, 2, 0.2, 2);
  const tub = cyl(0.5, 0.4, 0.5, toon("tub", { map: P.wood("tub", "#9a7448") }), 14); at(tub, -1.4, 0.25, 0.6);
  // fenced field to +x
  const postM = toon("post", { map: P.wood("pst", "#7a5a3a") });
  for (let i = 0; i < 26; i++) { const p = tbox(0.18, 1.3, 0.18, postM, [1, 1]); at(p, 6 + i * 3, 0.65, 14); const r1 = tbox(3, 0.12, 0.08, postM, [2, 1]); at(r1, 7.5 + i * 3, 1.0, 14); const r2 = tbox(3, 0.12, 0.08, postM, [2, 1]); at(r2, 7.5 + i * 3, 0.55, 14); }
  for (let i = 0; i < 14; i++) { const p = tbox(0.18, 1.3, 0.18, postM, [1, 1]); at(p, 6, 0.65, 14 - i * 3); const r1 = tbox(0.08, 0.12, 3, postM, [1, 2]); at(r1, 6, 1.0, 12.5 - i * 3); }
  for (let i = 0; i < 10; i++) tree(-30 + R() * 10, -30 + i * 7, 1.2);
  for (let i = 0; i < 12; i++) tree(10 + i * 9, -40 - R() * 10, 1.3);
  const barn = tbox(10, 7, 12, toon("barn", { color: "#a8322e" }), [3, 3]); at(barn, 40, 3.5, -22); frustum([40, -22], [10.4, 12.4], 7, [40, -22], [0.4, 12.4], 11, roofM, [3, 3]);
  hills(0, 0, 26, 1300);
  // ---- lab (x=1000) ----
  const X = 1000;
  const fl = tbox(12, 0.2, 12, toon("lf", { map: P.parquet() }), [3, 3]); at(fl, X, -0.1, 0);
  const wallM = toon("lw", { map: P.panel("lab", "#dfe8e0", "#6a7a6a") });
  const bw = tbox(12, 5, 0.3, wallM, [4, 3]); at(bw, X, 2.5, -2.5);
  for (const s of [-1, 1]) { const sw = tbox(0.3, 5, 12, wallM, [4, 3]); at(sw, X + s * 6, 2.5, 0); }
  const shelf = tbox(4, 0.12, 0.5, toon("sh", { map: P.wood("sh", "#7a5a3a") }), [1, 1]); at(shelf, X - 1, 2.6, -2.2);
  for (let i = 0; i < 6; i++) { const b = cyl(0.12, 0.12, 0.4, toon("bt" + (i % 3), { color: ["#7fb0a0", "#c9a06a", "#a0a0d0"][i % 3] }), 8); at(b, X - 2.6 + i * 0.6, 2.86, -2.2); }
  const tbl = tbox(3.2, 0.1, 1.2, toon("tt", { map: P.wood("tt", "#8a6a44") }), [1, 1]); at(tbl, X, 0.75, 0.4);
  const tblF = tbox(3.1, 0.7, 1.1, toon("tf", { map: P.wood("tf", "#6a4a30") }), [1, 1]); at(tblF, X, 0.35, 0.4);
  const glassM = toon("glass", { color: "#cfe6ee" }), lidM = toon("lid", { color: "#8a6a44" });
  for (let i = 0; i < 3; i++) { const j = cyl(0.17, 0.17, 0.42, glassM, 14); at(j, X - 0.35 + i * 0.55, 1.01, 0.62); const l = cyl(0.19, 0.19, 0.06, lidM, 14); at(l, X - 0.35 + i * 0.55, 1.25, 0.62); const m = sph(0.11, toon("meatJ", { color: "#c8505a" })); at(m, X - 0.35 + i * 0.55, 0.92, 0.62); }
  const mic = new THREE.Group(); scene.add(mic); mic.position.set(X - 1.05, 0.8, 0.25);
  const mb = tbox(0.36, 0.06, 0.3, toon("mic", { color: "#2f3446" }), [1, 1], mic); mb.position.y = 0.03;
  const ma = tbox(0.08, 0.5, 0.08, toon("mic", { color: "#2f3446" }), [1, 1], mic); ma.position.set(-0.1, 0.3, 0);
  const mt = cyl(0.05, 0.06, 0.34, toon("micT", { color: "#c8a24a" }), 8, mic); mt.position.set(0.0, 0.48, 0); mt.rotation.z = 0.4;
  return { update() {} };
}
