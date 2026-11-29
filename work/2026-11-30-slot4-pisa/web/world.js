// Pisa: Piazza (tower at origin, leans toward +x, camera side +z), soil cutaway (x=1000, interior light).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  // ---- piazza ----
  const grass = tbox(1300, 1, 1300, toon("gr", { map: P.grass("pz", "#7fb04f") }), [8, 8]); at(grass, 0, -0.5, 0); grass.castShadow = false;
  const path = tbox(6, 0.1, 140, toon("pth", { map: P.gravel() }), [3, 3]); at(path, 14, 0.02, 30);
  const path2 = tbox(120, 0.1, 6, toon("pth", { map: P.gravel() }), [3, 3]); at(path2, -20, 0.02, 16);
  // painted arcade band (12 arches around), white marble with grey seams
  const arcade = (key, n, dark = "#5e6476") => P.ctex(key, 1024, 160, (g, r, W, H) => {
    g.fillStyle = "#f1ebdd"; g.fillRect(0, 0, W, H); g.fillStyle = "#d9d0bd"; for (let y = 0; y < H; y += 20) g.fillRect(0, y, W, 2);
    const w = W / n; for (let i = 0; i < n; i++) { const x = i * w; g.fillStyle = dark; g.beginPath(); g.moveTo(x + w * 0.2, H * 0.92); g.lineTo(x + w * 0.2, H * 0.4); g.arc(x + w * 0.5, H * 0.4, w * 0.3, Math.PI, 0); g.lineTo(x + w * 0.8, H * 0.92); g.fill();
      g.fillStyle = "#2a2630"; g.fillRect(x + w * 0.2, H * 0.4, 3, H * 0.52); g.fillStyle = "#fffaf0"; g.fillRect(x + w * 0.04, H * 0.1, w * 0.1, H * 0.86); g.fillStyle = "#b8ad98"; g.fillRect(x + w * 0.12, H * 0.1, 4, H * 0.86); }
    g.fillStyle = "#cfc5b0"; g.fillRect(0, 0, W, 8); g.fillRect(0, H - 10, W, 10);
  }, { repeat: false });
  const baseM = toon("tBase", { map: arcade("arcB", 15, "#8a8676") }), galM = toon("tGal", { map: arcade("arcG", 18) }), belM = toon("tBel", { map: arcade("arcT", 10) });
  const ledgeM = toon("ledge", { color: "#e6dece" }), roofM = toon("tRoof", { color: "#b5755a" });
  const mkTower = (parent) => {
    const g = new THREE.Group(); parent.add(g);
    const tiers = [];
    const tier = (r, h, y, mat) => { const t = new THREE.Group(); t.position.y = y; g.add(t); const c = cyl(r, r, h, mat, 28, t); c.position.y = h / 2; const l = cyl(r + 0.35, r + 0.35, 0.35, ledgeM, 28, t); l.position.y = h; tiers.push({ t, h }); return h; };
    let y = 0; y += tier(4.2, 6, y, baseM);
    for (let i = 0; i < 6; i++) y += tier(4.0, 4.8, y, galM);
    y += tier(2.9, 4.4, y, belM);
    const cap = new THREE.Group(); cap.position.y = y; g.add(cap); const cp = cyl(2.6, 3.0, 0.6, roofM, 24, cap); cp.position.y = 0.3;
    return { g, tiers, cap, top: y };
  };
  const tower = mkTower(scene);
  // dropped tools, scaffold poles, a stone pile
  const stoneM = toon("blk", { color: "#e9e1cf" });
  const pile = []; for (let i = 0; i < 10; i++) { const b = tbox(1.2, 0.7, 0.9, stoneM, [1, 1]); at(b, -8 + (i % 4) * 1.3, 0.35 + Math.floor(i / 4) * 0.7, 8 + (i % 3) * 0.4, R() * 0.3); pile.push(b); }
  const poleM = toon("pole", { map: P.wood("sc", "#9a7448") });
  const scaff = new THREE.Group(); scene.add(scaff);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, p = cyl(0.12, 0.12, 18, poleM, 6, scaff); p.position.set(Math.cos(a) * 5.4, 9, Math.sin(a) * 5.4); }
  // cathedral + baptistery-ish backdrop (simple white blocks), city wall, trees, hills
  const whiteM = toon("dw", { map: arcade("arcD", 10, "#8a8a92") });
  const nave = tbox(16, 18, 70, whiteM, [8, 6]); at(nave, -40, 9, -30);
  frustum([-40, -30], [16.4, 70.4], 18, [-40, -30], [0.5, 70.4], 26, roofM, [4, 4]);
  const tr = tbox(50, 14, 14, whiteM, [8, 6]); at(tr, -40, 7, -20);
  const dome = sph(7, toon("dome", { color: "#c98a6a" })); at(dome, -40, 18, -20); dome.scale.y = 0.8;
  const bap = cyl(12, 12, 20, whiteM, 32); at(bap, -40, 10, -95); const bd = sph(12, roofM); at(bd, -40, 20, -95); bd.scale.y = 0.6;
  const wallM = toon("cw", { color: "#c9a77a" });
  for (const z of [-140]) { const w = tbox(400, 10, 3, wallM, [4, 4]); at(w, 0, 5, z); }
  const ww = tbox(3, 10, 300, wallM, [4, 4]); at(ww, 70, 5, 0);
  for (let i = 0; i < 12; i++) tree(40 + (i % 4) * 8, -60 + Math.floor(i / 4) * 30 + R() * 6, 1.2);
  for (let i = 0; i < 8; i++) tree(-90 + i * 14, 60 + R() * 10, 1.1);
  hills(0, 0, 26, 1300);
  // ---- soil cutaway (x=1000): soil block with layers, top at y = soilTop ----
  const CX = 1000;
  const soilTex = P.ctex("soil", 512, 512, (g, r, W, H) => {
    const bands = ["#e3c88c", "#a8775a", "#d9b97a", "#8f6448", "#e8d29c", "#9a6c50", "#cfae72", "#87603f"];
    const bh = H / bands.length; bands.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * bh, W, bh + 1); g.fillStyle = "rgba(40,20,10,0.35)"; g.fillRect(0, i * bh, W, 3); });
    for (let i = 0; i < 220; i++) { g.fillStyle = i % 5 ? "rgba(60,35,20,0.35)" : "#f7efe0"; const x = r() * W, y = r() * H; g.beginPath(); g.ellipse(x, y, 3 + r() * 5, 2 + r() * 3, r() * 3, 0, 7); g.fill(); }
  });
  const soilM = toon("soilM", { map: soilTex });
  const soilG = new THREE.Group(); soilG.position.set(CX, -12, 0); scene.add(soilG);
  const soil = tbox(40, 12, 10, soilM, [14, 12], soilG); soil.position.y = 6;
  const turf = tbox(40, 0.5, 10, toon("turf", { map: P.grass("tf", "#7fb04f") }), [4, 4]); at(turf, CX, -0.25, 0);
  const back = tbox(200, 60, 1, unlit("bk", { color: "#3a2a24" }), [10, 10]); at(back, CX, 0, -30);
  const sky2 = tbox(200, 40, 1, unlit("bk2", { color: "#9cc4ea" }), [10, 10]); at(sky2, CX, 20, -29);
  const stump = mkTower(scene); stump.g.position.set(CX, 0, 0);
  return {
    update(st, f) {
      const set = (T, floors) => { T.tiers.forEach((t, i) => { const v = Math.max(0, Math.min(1, floors - i)); t.t.visible = v > 0.01; t.t.scale.y = Math.max(0.01, v); }); T.cap.visible = floors >= 8; };
      set(tower, st.floors ?? 8); tower.g.rotation.z = -(st.lean ?? 0);
      scaff.visible = (st.floors ?? 8) < 7.5;
      for (const b of pile) b.visible = (st.floors ?? 8) < 7.5;
      set(stump, st.sfloors ?? 1.2);
      const sq = st.squeeze ?? 1; soilG.scale.y = sq; const top = -12 + 12 * sq;
      turf.position.y = top - 0.25; stump.g.position.y = top - (st.sink ?? 0); stump.g.rotation.z = -(st.slean ?? 0);
      soilM.color.setRGB(1 - (1 - sq) * 1.6, 1 - (1 - sq) * 2.0, 1 - (1 - sq) * 2.2);
    },
  };
}
