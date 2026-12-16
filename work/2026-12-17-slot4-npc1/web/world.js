// NPC village: a toy-like floating island (origin) with a well, a sand ring path, 5 cottages, round trees and box clouds; plus the SKIP insert (x = BX).
export const BX = 600, R0 = 2.75;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph } = api;
  const col = (c) => toon("c" + c, { color: c });
  const flat = (m) => { m.castShadow = false; return m; };
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const V = new THREE.Group(); scene.add(V);
  const H = 10;
  // island: chequered grass slab, dirt, hanging steps
  const chk = toon("chk", { map: P.ctex("chk", 256, 256, (g, r, W) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#7cc653" : "#6ab846"; g.fillRect(i * 128, j * 128, 128, 128); for (let k = 0; k < 14; k++) { g.fillStyle = (i + j) % 2 ? "#92d468" : "#7cc653"; g.fillRect(i * 128 + r() * 118, j * 128 + r() * 118, 8, 5); } } }) });
  tbox(2 * H, 0.8, 2 * H, chk, [2, 2], V).position.y = -0.4;
  const dirt = toon("dirt", { map: P.ctex("dirt", 256, 256, (g, r, W, Hh) => { g.fillStyle = "#a8703f"; g.fillRect(0, 0, W, Hh); for (let k = 0; k < 40; k++) { g.fillStyle = r() > 0.5 ? "#96602f" : "#ba8250"; g.fillRect(r() * W, r() * Hh, 22, 14); } g.fillStyle = "#7a4c26"; g.fillRect(0, 0, W, 5); g.fillRect(0, 0, 5, Hh); }) });
  tbox(2 * H - 0.5, 2, 2 * H - 0.5, dirt, [2, 2], V).position.y = -1.8;
  for (const [s, y, x, z] of [[14, -3.7, 0.6, -0.5], [9, -5.4, -0.8, 0.4], [4.4, -7.0, 0.5, 0.2]]) tbox(s, 1.9, s, dirt, [2, 2], V).position.set(x, y, z);
  // ring path
  const sand = toon("sand", { map: P.gravel() }), cobM = toon("cob", { map: P.cobble() });
  const disc = (r, h, m) => { const d = flat(cyl(r, r, h, m, 48, V)); d.position.y = h / 2; return d; };
  disc(3.5, 0.03, sand); const inner = disc(2.05, 0.06, col("#74c04c"));
  flat(tbox(1.5, 0.03, 6.8, sand, [2, 2], V)).position.set(0, 0.012, 6.6);
  for (const [x, z, a] of [[-4.4, -3.9, 0.82], [4.4, -3.9, -0.82], [0, -4.7, 0], [-4.8, 1.05, 1.42], [4.8, 1.05, -1.42]]) { const b = flat(tbox(1, 0.026, 3.4, sand, [2, 2], V)); b.position.set(x, 0.01, z); b.rotation.y = a; }
  // well
  const st = col("#a9b0bd"), st2 = col("#8e96a6"), wd = toon("wd", { map: P.wood("wd", "#9a6436") });
  for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const a = (i + (j % 2) / 2) / 12 * Math.PI * 2, b = tbox(0.46, 0.25, 0.22, (i + j) % 3 ? st : st2, [1, 1], V); b.position.set(Math.sin(a) * 0.85, 0.18 + j * 0.25, Math.cos(a) * 0.85); b.rotation.y = a; }
  flat(cyl(0.75, 0.75, 0.05, col("#3aa0e0"), 20, V)).position.y = 0.6;
  for (const s of [-1, 1]) tbox(0.13, 1.7, 0.13, wd, [1, 1], V).position.set(s * 0.82, 1.5, 0);
  const bar = cyl(0.06, 0.06, 1.7, wd, 8, V); bar.position.y = 1.85; bar.rotation.z = Math.PI / 2;
  frustum([0, 0], [2.3, 1.9], 2.3, [0, 0], [2.3, 0.06], 3.05, col("#e0564a"), [1, 1], V);
  const bucket = new THREE.Group(); bucket.position.y = 1.85; V.add(bucket); const rope = cyl(0.015, 0.015, 0.6, col("#e8d8b0"), 5, bucket); rope.position.y = -0.3; const bk = cyl(0.17, 0.13, 0.28, wd, 10, bucket); bk.position.y = -0.7;
  // cottages
  const house = (x, z, ry, wall, roof, door) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; V.add(g);
    tbox(3.2, 2.3, 2.6, col(wall), [1, 1], g).position.y = 1.15; tbox(3.3, 0.35, 2.7, st, [1, 1], g).position.y = 0.17;
    frustum([0, 0], [3.8, 3.3], 2.25, [0, 0], [3.5, 0.08], 4.1, toon("rf" + roof, { map: P.slate("rf" + roof, roof) }), [1.6, 1.6], g);
    tbox(0.42, 1.3, 0.42, col("#b8705a"), [1, 1], g).position.set(1, 3.7, -0.5);
    tbox(0.95, 1.75, 0.1, col("#5a3a22"), [1, 1], g).position.set(0, 0.87, 1.32); tbox(0.78, 1.6, 0.1, col(door), [1, 1], g).position.set(0, 0.82, 1.36); sph(0.05, col("#facc15"), g, 8).position.set(0.27, 0.8, 1.44);
    for (const s of [-1, 1]) { tbox(0.75, 0.75, 0.08, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.32); const w = add(new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), win), g); w.castShadow = false; w.position.set(s * 1.05, 1.4, 1.375); tbox(0.05, 0.6, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.39); tbox(0.6, 0.05, 0.03, col("#fff6dc"), [1, 1], g).position.set(s * 1.05, 1.4, 1.39);
      tbox(0.8, 0.16, 0.2, wd, [1, 1], g).position.set(s * 1.05, 0.95, 1.42); for (let i = 0; i < 4; i++) sph(0.09, col(["#ff6a8a", "#ffe066", "#ffffff"][i % 3]), g, 7).position.set(s * 1.05 - 0.28 + i * 0.19, 1.08, 1.44); }
  };
  const win = new THREE.MeshBasicMaterial({ color: "#9adcf8" });
  house(-5.6, -5.2, 0.82, "#f6e2b8", "#3f7fd8", "#d8503e"); house(0, -7.4, 0, "#fbeecb", "#e07a2e", "#2f8f6a"); house(5.6, -5.2, -0.82, "#f2d8c4", "#8a5ad0", "#e0a82e");
  house(-7.4, 1.2, 1.45, "#e8f0d0", "#d84a6a", "#3f7fd8"); house(7.4, 1.2, -1.45, "#f6e2b8", "#2f9f8a", "#8a4a2a");
  // round trees, bushes, flowers, fence, lanterns
  const gr = [col("#4aa844"), col("#5cbc4c"), col("#3f9a4a")];
  const rt = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); V.add(g); cyl(0.14, 0.2, 1.2, wd, 8, g).position.y = 0.6; sph(0.95, gr[0], g, 14).position.y = 1.9; sph(0.6, gr[1], g, 12).position.set(0.45, 2.45, 0.25); for (let i = 0; i < 5; i++) sph(0.1, col("#ff5a4a"), g, 7).position.set(0.85 * Math.sin(i * 1.4), 1.8 + 0.3 * Math.cos(i * 2.2), 0.85 * Math.cos(i * 1.4)); };
  for (const [x, z, s] of [[-3.0, -7.9, 1.1], [3.1, -7.8, 1.2], [-8.4, -2.2, 1.15], [8.4, -2.4, 1.05], [-7.8, 5.6, 1.2], [7.6, 5.8, 1.1], [-4.4, 8.2, 1], [4.6, 8.3, 1.1], [-8.6, -8.4, 1], [8.6, -8.4, 1]]) rt(x, z, s);
  for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 4.0 + (i * 7 % 11) * 0.5, x = Math.sin(a) * r, z = Math.cos(a) * r; if (Math.abs(x) < 1.1 || Math.abs(x) > 9.5) continue; cyl(0.015, 0.015, 0.2, gr[2], 4, V).position.set(x, 0.1, z); sph(0.075, col(["#ff6a8a", "#ffe066", "#ffffff", "#c08aff"][i % 4]), V, 7).position.set(x, 0.23, z); }
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const x = s * (1.5 + i * 1.1); tbox(0.14, 0.85, 0.14, col("#fbf4e2"), [1, 1], V).position.set(x, 0.42, 9.6); if (i) for (const y of [0.3, 0.6]) tbox(1.1, 0.09, 0.06, col("#fbf4e2"), [1, 1], V).position.set(x - s * 0.55, y, 9.6); }
  const lampM = new THREE.MeshBasicMaterial({ color: "#fff0b8" });
  for (const [x, z] of [[-3.1, 3.4], [3.1, 3.4], [-3.3, -3.2], [3.3, -3.2]]) { cyl(0.05, 0.07, 2.1, col("#3a3448"), 8, V).position.set(x, 1.05, z); const l = add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.3), lampM), V); l.position.set(x, 2.25, z); tbox(0.42, 0.08, 0.42, col("#3a3448"), [1, 1], V).position.set(x, 2.47, z); }
  // notice board (used from Part 2)
  const nb = new THREE.Group(); nb.position.set(-4.3, 0, 3.0); nb.rotation.y = 0.7; V.add(nb); for (const s of [-1, 1]) tbox(0.1, 1.7, 0.1, wd, [1, 1], nb).position.set(s * 0.6, 0.85, 0); tbox(1.35, 0.95, 0.08, wd, [1, 1], nb).position.y = 1.25; tbox(0.4, 0.5, 0.02, col("#fff6dc"), [1, 1], nb).position.set(-0.25, 1.28, 0.05);
  // box clouds and baby islands
  const cw = toon("cw", { color: "#ffffff" }), clouds = [];
  for (const [x, y, z, s] of [[-17, 5, -14, 1.5], [15, 9, -18, 1.7], [-13, -5, 12, 1.1], [15, -4, 9, 1.2], [20, 2, -6, 1.2], [-22, 0, -3, 1.4], [3, 12, -26, 1.8], [-8, 9, -24, 1.3], [5, -9, 16, 1]]) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); V.add(g); for (const [a, b, c, w, h, d] of [[0, 0, 0, 4, 1.1, 2], [-0.5, 0.9, 0, 2, 1, 1.6], [1.1, 0.6, 0.1, 1.4, 0.8, 1.4]]) flat(tbox(w, h, d, cw, [4, 4], g)).position.set(a, b, c); clouds.push(g); }
  for (const [x, y, z] of [[-18, -3, -20], [19, 3, -24]]) { tbox(5, 0.6, 5, chk, [2, 2], V).position.set(x, y, z); tbox(4.4, 1.6, 4.4, dirt, [2, 2], V).position.set(x, y - 1, z); tbox(2, 1.4, 2, dirt, [2, 2], V).position.set(x, y - 2.4, z); sph(1.3, gr[0], V, 12).position.set(x, y + 2, z); cyl(0.2, 0.25, 1.5, wd, 8, V).position.set(x, y + 0.9, z); }

  // ===== SKIP insert =====
  const B = new THREE.Group(); B.position.set(BX, 0, 0); scene.add(B);
  flat(tbox(14, 12, 0.2, col("#5aa8f0"), [1, 1], B)).position.set(0, 1.5, -2.5);
  for (let i = 0; i < 6; i++) { const c = flat(tbox(2.2, 0.5, 0.1, cw, [4, 4], B)); c.position.set(-3 + (i * 2.7) % 6, -0.4 + i * 0.75, -2.3); }
  const pan = new THREE.Group(); B.add(pan); tbox(2.0, 1.15, 0.1, col("#1c1630"), [1, 1], pan); tbox(1.92, 1.07, 0.12, col("#fff6dc"), [1, 1], pan);
  const lab = (w, h, key, pw, ph, draw, parent) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit("l" + key, { color: "#ffffff", map: P.ctex("l" + key, pw, ph, draw, { repeat: false }) })), parent); m.castShadow = false; return m; };
  lab(1.84, 1.0, "pan", 920, 500, (g, r, W, Hh) => { g.fillStyle = "#fff6dc"; g.fillRect(0, 0, W, Hh); g.fillStyle = "#3b82f6"; g.fillRect(30, 26, 330, 86); g.fillStyle = "#fff"; g.font = `58px ${FONT}`; g.textBaseline = "middle"; g.fillText("VILLAGER 7", 52, 74); g.fillStyle = "#1c1630"; g.font = `92px ${FONT}`; g.fillText("Nice weather", 40, 190); g.fillText("today.", 40, 295); }, pan).position.z = 0.065;
  const btn = new THREE.Group(); B.add(btn); tbox(0.86, 0.42, 0.26, col("#facc15"), [1, 1], btn); tbox(0.94, 0.5, 0.1, col("#b8860b"), [1, 1], btn).position.z = -0.12;
  lab(0.8, 0.36, "skip", 400, 180, (g, r, W, Hh) => { g.fillStyle = "#facc15"; g.fillRect(0, 0, W, Hh); g.fillStyle = "#1c1630"; g.font = `150px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SKIP", W / 2, Hh / 2 + 8); }, btn).position.z = 0.134;

  return { update(s, f, shot) {
    V.visible = shot.set === "v"; B.visible = shot.set === "b";
    const dusk = shot.light === "npcdusk"; win.color.set(dusk ? "#ffcf6a" : "#9adcf8"); lampM.color.set(dusk ? "#ffe08a" : "#fff6dc"); cw.color.set(dusk ? "#f0b0b8" : "#ffffff");
    clouds.forEach((c, i) => { c.position.x += 0; c.position.y += 0; c.children.forEach((m) => { m.position.x = m.userData.x0 ?? (m.userData.x0 = m.position.x); }); c.rotation.y = 0; c.position.z = c.userData.z0 ?? (c.userData.z0 = c.position.z); c.position.x = (c.userData.x0 ?? (c.userData.x0 = c.position.x)) + 0.9 * Math.sin(f * 0.012 + i); });
    bucket.rotation.z = 0.12 * Math.sin(f * 0.07);
    pan.position.set(0, 1.85 + s.panY, 0); pan.rotation.set(s.panR, 0, s.panR * 0.4); pan.scale.setScalar(s.panS); btn.position.set(0.42, 1.2, 0.18 - 0.16 * s.press); btn.scale.set(1 + 0.06 * s.press, 1 - 0.06 * s.press, 1);
  } };
}
