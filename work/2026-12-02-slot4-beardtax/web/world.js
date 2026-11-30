// Beard tax: Moscow-style square at the origin (onion-dome church north at z≈-40, red wall), palace hall at x=1000 (interior).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills, facades } = api;
  // ---- square ----
  const ground = tbox(900, 1, 900, toon("gr", { map: P.grass("ru", "#86ad55") }), [8, 8]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  const sq = tbox(90, 0.1, 90, toon("cob", { map: P.cobble() }), [4, 4]); at(sq, 0, 0.05, -10);
  hills(0, 0, 24, 1300);
  const wallsC = ["#e9d7b0", "#f2c7a0", "#cfe0d0", "#f0d890", "#e8c0c8", "#c8d8ec"];
  const roofC = ["#3f7a52", "#a8322e", "#2f5f8a", "#6a4a3a"];
  const house = (x, z, ry, w, h, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const b = tbox(w, h, 9, toon("hw" + (i % 6), { map: P.facade("ru" + (i % 6), wallsC[i % 6], ["#5f7d8c", "#7a2e3a", "#2f5f4a"][i % 3], false) }), [3, 3.4], g); b.position.y = h / 2;
    frustum([0, 0], [w + 0.6, 9.6], h, [0, 0], [w + 0.6, 0.3], h + 3.6, toon("hr" + (i % 4), { color: roofC[i % 4] }), [3, 3], g);
    return g;
  };
  let k = 0;
  for (let i = 0; i < 6; i++) house(-48 + i * 12, -58, 0, 11, 7 + (i % 3) * 2.5, k++);
  for (let i = 0; i < 5; i++) house(-52, -40 + i * 12, Math.PI / 2, 11, 7 + (i % 2) * 3, k++);
  for (let i = 0; i < 5; i++) house(52, -40 + i * 12, -Math.PI / 2, 11, 8 + (i % 3) * 2, k++);
  // church with onion domes (north-east of square)
  const chW = toon("chw", { color: "#f4ede0" }), chR = toon("chr", { color: "#c0453a" });
  const domeC = ["#e8b53a", "#2f6fb0", "#3f9a5a", "#c0353a", "#e8b53a"];
  const church = new THREE.Group(); church.position.set(14, 0, -42); scene.add(church);
  const nave = tbox(16, 12, 14, chW, [4, 4], church); nave.position.y = 6;
  const band = tbox(16.4, 1.2, 14.4, chR, [4, 4], church); band.position.y = 11.4;
  const dome = (x, z, y, r, c, i) => {
    const d = cyl(r * 0.62, r * 0.62, r * 1.6, i % 2 ? chR : chW, 16, church); d.position.set(x, y + r * 0.8, z);
    const s = sph(r, toon("dm" + i, { color: c }), church, 18); s.position.set(x, y + r * 2.1, z); s.scale.y = 1.15;
    const t = cyl(0.02, r * 0.55, r * 1.3, toon("dm" + i, { color: c }), 12, church); t.position.set(x, y + r * 3.2, z);
    const cr = tbox(0.15, r * 0.9, 0.15, toon("gold", { color: "#f2c23a" }), [1, 1], church); cr.position.set(x, y + r * 4.1, z);
  };
  dome(0, 0, 12, 3.2, domeC[0], 0); dome(-5.5, -4.5, 12, 1.9, domeC[1], 1); dome(5.5, -4.5, 12, 1.9, domeC[2], 2); dome(-5.5, 4.5, 12, 1.9, domeC[3], 3); dome(5.5, 4.5, 12, 1.9, domeC[1], 4);
  // red fortress wall behind everything
  const redW = toon("redw", { color: "#b8463a" });
  const wall = tbox(220, 12, 4, redW, [4, 4]); at(wall, 0, 6, -95);
  for (let i = 0; i < 21; i++) { const m = tbox(2.4, 2.4, 4.4, redW, [2, 2]); at(m, -100 + i * 10, 13.2, -95); }
  for (const x of [-90, -30, 40, 95]) { const t = tbox(10, 26, 10, redW, [4, 4]); at(t, x, 13, -95); frustum([x, -95], [10.6, 10.6], 26, [x, -95], [0.4, 0.4], 36, toon("tw", { color: "#3f7a52" }), [3, 3]); }
  for (let i = 0; i < 10; i++) tree(-70 + i * 15, 30 + R() * 10, 1.0);
  // herald platform
  const plat = tbox(5, 0.6, 3.5, toon("plat", { map: P.wood("pl", "#9a6a3e") }), [2, 2]); at(plat, -6, 0.3, -18);
  // stalls
  const stall = (x, z, c) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const t = tbox(3, 1, 1.6, toon("st", { map: P.wood("st", "#8a5a34") }), [2, 2], g); t.position.y = 0.5;
    for (const s of [-1, 1]) { const p = tbox(0.12, 2.6, 0.12, toon("st", {}), [1, 1], g); p.position.set(s * 1.4, 1.3, -0.7); }
    const roof = tbox(3.4, 0.15, 2.0, toon("aw" + c, { color: c }), [2, 2], g); roof.position.set(0, 2.6, -0.2); roof.rotation.x = 0.2; };
  stall(8, -6, "#c0353a"); stall(12, 2, "#2f6fb0"); stall(-14, 4, "#3f9a5a");
  // ---- palace hall (x=1000) ----
  const H0 = 1000;
  const floor = tbox(30, 0.4, 40, toon("parq", { map: P.parquet() }), [3, 3]); at(floor, H0, -0.2, 0);
  const carpet = tbox(5, 0.06, 36, toon("carp", { map: P.carpet() }), [3, 3]); at(carpet, H0, 0.03, 0);
  const panM = toon("pan", { map: P.panel("ru", "#f2dcc0", "#c8a24a") });
  const wb = tbox(30, 12, 0.5, panM, [4, 4]); at(wb, H0, 6, -20);
  for (const s of [-1, 1]) { const w = tbox(0.5, 12, 40, panM, [4, 4]); at(w, H0 + s * 15, 6, 0); }
  const ceil = tbox(30, 0.4, 40, toon("ceil", { color: "#f4e6c8" }), [4, 4]); at(ceil, H0, 12.2, 0);
  const colM = toon("col", { color: "#f6f0e2" }), goldM = toon("gold", { color: "#f2c23a" });
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const c = cyl(0.45, 0.5, 12, colM, 14); at(c, H0 + s * 9, 6, -16 + i * 8); const cap = tbox(1.3, 0.5, 1.3, goldM, [1, 1]); at(cap, H0 + s * 9, 11.75, -16 + i * 8); }
  const win = unlit("win", { color: "#cfe6ff" });
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const w = tbox(0.1, 5, 2.4, win, [2, 2]); at(w, H0 + s * 14.7, 5.5, -14 + i * 9); }
  const throne = tbox(2.4, 3.6, 1.2, toon("thr", { color: "#a8322e" }), [2, 2]); at(throne, H0, 1.8, -18.8);
  const thT = tbox(2.8, 0.6, 1.4, goldM, [1, 1]); at(thT, H0, 3.9, -18.8);
  const chand = [];
  for (let i = 0; i < 3; i++) { const g = new THREE.Group(); g.position.set(H0, 9.6, -12 + i * 10); scene.add(g);
    const r = cyl(1.4, 1.4, 0.2, goldM, 16, g); for (let k2 = 0; k2 < 8; k2++) { const a = (k2 / 8) * 6.283; const c = cyl(0.08, 0.08, 0.5, colM, 6, g); c.position.set(Math.cos(a) * 1.4, 0.35, Math.sin(a) * 1.4); const fl = sph(0.12, toon("flm", { color: "#ffcf5a", emissive: 0x806020 }), g, 6); fl.position.set(Math.cos(a) * 1.4, 0.7, Math.sin(a) * 1.4); }
    const ch = cyl(0.03, 0.03, 2.5, goldM, 4, g); ch.position.y = 1.4; chand.push(g); }
  const table = tbox(2, 1, 8, toon("tab", { map: P.wood("tab", "#7a4e2c") }), [2, 2]); at(table, H0 - 5.5, 0.5, -2);
  const cloth = tbox(2.2, 0.05, 8.2, toon("tcl", { color: "#f8f2e4" }), [2, 2]); at(cloth, H0 - 5.5, 1.03, -2);
  for (let i = 0; i < 5; i++) { const pl = cyl(0.3, 0.3, 0.06, colM, 12); at(pl, H0 - 5.5, 1.08, -5 + i * 1.6); const fd = sph(0.2, toon("fd" + (i % 3), { color: ["#e8b53a", "#c0353a", "#7fb069"][i % 3] }), scene, 8); at(fd, H0 - 5.5, 1.2, -5 + i * 1.6); }
  return { update(st, f) { chand.forEach((c, i) => (c.rotation.y = 0.05 * Math.sin(f * 0.02 + i))); } };
}
