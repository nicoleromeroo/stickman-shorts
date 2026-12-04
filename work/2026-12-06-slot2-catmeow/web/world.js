// Cat meow sets: living room today (origin), kitchen morning (x=1000), back garden with a brick wall (x=2000),
// warm shed corner with a kitten basket (x=3000), night alley with bins (x=4000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, frustum, cyl, sph, at, building, hills, tree } = api;
  const K0 = 1000, G0 = 2000, S0 = 3000, A0 = 4000;
  const R = P.rng(1206);
  const room = (x0, z0, w, d, h, wallM, floorM) => {
    const f = tbox(w, 0.3, d, floorM, [2, 2]); at(f, x0, -0.15, z0);
    const b = tbox(w, h, 0.3, wallM, [4, h]); at(b, x0, h / 2, z0 - d / 2); b.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [4, h]); at(sw, x0 + s * w / 2, h / 2, z0); sw.castShadow = false; }
    const c = tbox(w, 0.2, d, toon("ceil" + x0, { color: "#efe6d6" }), [4, 4]); at(c, x0, h + 0.1, z0); c.castShadow = false;
  };
  // ---------- painters (flat with dark seams) ----------
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const brick = (key, col, mortar = "#cfc2ac") => P.ctex("brick" + key, 512, 512, (g, r, W, H) => {
    g.fillStyle = mortar; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) { g.fillStyle = P.jit(r, col, 0.08); g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 32 + 3, 58, 26); }
  });
  const tiles = (key, a, b) => P.ctex("tile" + key, 256, 256, (g, r, W, H) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); g.strokeStyle = "rgba(40,30,30,0.35)"; g.lineWidth = 3; g.strokeRect(x * 64, y * 64, 64, 64); } });
  const planks = (key, col) => P.ctex("plank" + key, 256, 256, (g, r, W, H) => { for (let i = 0; i < 6; i++) { g.fillStyle = P.jit(r, col, 0.07); g.fillRect(i * 43, 0, 41, H); g.fillStyle = "rgba(30,20,10,0.5)"; g.fillRect(i * 43 + 41, 0, 2, H); } });
  const rugTex = P.ctex("rug", 256, 256, (g, r, W, H) => { g.fillStyle = "#e8822c"; g.fillRect(0, 0, W, H); g.fillStyle = "#ffe0a0"; g.fillRect(20, 20, W - 40, H - 40); g.fillStyle = "#d8605a"; g.fillRect(44, 44, W - 88, H - 88); g.fillStyle = "#ffe0a0"; for (let i = 0; i < 5; i++) g.fillRect(70 + i * 24, 120, 12, 16); });
  const frameTex = (key, bg, fg) => P.ctex("pic" + key, 256, 256, (g, r, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.beginPath(); g.arc(90, 90, 40, 0, 7); g.fill(); g.fillStyle = "#6aa04a"; g.beginPath(); g.moveTo(0, H); g.lineTo(110, 120); g.lineTo(256, H); g.fill(); });
  const win = (x, y, z, w, h, sky, ry = 0, parent = scene) => {
    const pane = tbox(w, h, 0.04, unlit("win" + sky, { color: sky }), [1, 1], parent); at(pane, x, y, z, ry);
    const fr = toon("wfr", { color: "#fbf7ec" });
    for (const [dx, dy, ww, hh] of [[0, h / 2, w + 0.1, 0.07], [0, -h / 2, w + 0.1, 0.07], [-w / 2, 0, 0.07, h], [w / 2, 0, 0.07, h], [0, 0, 0.05, h], [0, 0, w, 0.05]]) { const b = tbox(ww, hh, 0.07, fr, [1, 1], parent); at(b, x + dx * Math.cos(ry), y + dy, z + 0.02 - dx * Math.sin(ry), ry); }
  };

  // ================= LIVING ROOM (origin) =================
  room(0, -0.5, 8, 8, 3.0, toon("lrW", { map: stripes("lrw", "#f3dcc4", "#eed2b6", 16) }), toon("lrF", { map: P.parquet() }));
  const rug = tbox(3.4, 0.03, 2.4, toon("rug", { map: rugTex }), [3.4, 2.4]); at(rug, 0, 0.015, -1.4); rug.castShadow = false;
  const sofaM = toon("sofa", { map: P.cloth() , color: "#5a8ad0" }), sofaD = toon("sofaD", { color: "#4a74b8" });
  const seat = tbox(2.8, 0.45, 1.0, sofaM, [1, 1]); at(seat, 0, 0.32, -3.3);
  const back = tbox(2.8, 0.75, 0.3, sofaD, [1, 1]); at(back, 0, 0.82, -3.85);
  for (const s of [-1, 1]) { const arm = tbox(0.3, 0.7, 1.1, sofaD, [1, 1]); at(arm, s * 1.5, 0.45, -3.35); }
  for (const s of [-1, 1]) { const cu = tbox(0.5, 0.45, 0.15, toon("cush" + s, { color: s < 0 ? "#ffe066" : "#ff8ac0" }), [1, 1]); at(cu, s * 1.0, 0.75, -3.6); cu.rotation.z = s * 0.15; }
  win(-2.2, 1.9, -4.32, 1.3, 1.1, "#ffd8a0");
  const pic = tbox(0.9, 0.7, 0.05, toon("pic", { map: frameTex("lr", "#9fd0f0", "#ffe066") }), [0.9, 0.7]); at(pic, 1.5, 1.95, -4.33);
  const lampP = cyl(0.03, 0.03, 1.6, toon("lampP", { color: "#2a2632" }), 6); at(lampP, 2.3, 0.8, -3.6);
  const lampS = cyl(0.18, 0.3, 0.35, unlit("lampS", { color: "#ffe6a8" }), 14); at(lampS, 2.3, 1.7, -3.6);
  const plant = cyl(0.2, 0.16, 0.4, toon("pot", { color: "#c0503a" }), 12); at(plant, -3.2, 0.2, -3.4);
  for (let i = 0; i < 5; i++) { const l = sph(0.28, toon("leafLR", { color: "#4a9a5a" }), scene, 8); at(l, -3.2 + (R() - 0.5) * 0.4, 0.6 + i * 0.12, -3.4 + (R() - 0.5) * 0.3); }

  // ================= KITCHEN (x=1000, morning) =================
  room(K0, -0.5, 8, 8, 3.0, toon("kW", { color: "#d8eef0" }), toon("kF", { map: tiles("kf", "#f4f1ea", "#9fc8d8") }));
  const cab = toon("cab", { color: "#f2c86a" }), top = toon("ktop", { color: "#f4f1ea" });
  const counter = tbox(6, 0.9, 0.7, cab, [2, 1]); at(counter, K0, 0.45, -4.0);
  const ctop = tbox(6.1, 0.06, 0.75, top, [2, 1]); at(ctop, K0, 0.93, -4.0);
  for (let i = 0; i < 5; i++) { const d = tbox(0.04, 0.7, 0.02, toon("seam", { color: "#c89a3a" }), [1, 1]); at(d, K0 - 2.4 + i * 1.2, 0.47, -3.64); }
  for (let i = 0; i < 3; i++) { const up = tbox(1.1, 0.8, 0.4, cab, [1, 1]); at(up, K0 + 0.8 + i * 1.2, 2.3, -4.15); }
  win(K0 - 1.6, 1.85, -4.32, 1.5, 1.1, "#ffe7a8");
  const fridge = tbox(0.9, 2.1, 0.75, toon("fridge", { color: "#f4f4f8" }), [1, 1]); at(fridge, K0 + 3.4, 1.05, -3.9);
  const fh = tbox(0.05, 0.5, 0.06, toon("fh", { color: "#8a8a9a" }), [1, 1]); at(fh, K0 + 3.05, 1.4, -3.5);
  const kettle = cyl(0.15, 0.18, 0.3, toon("kettle", { color: "#e2453c" }), 12); at(kettle, K0 + 1.2, 1.11, -4.0);
  const mug = cyl(0.07, 0.07, 0.14, toon("mug", { color: "#3a7ad0" }), 10); at(mug, K0 - 0.3, 1.03, -3.9);
  const mat = tbox(1.2, 0.02, 0.8, toon("kmat", { color: "#9be36a" }), [1, 1]); at(mat, K0 + 0.9, 0.01, -1.6); mat.castShadow = false;

  // ================= BACK GARDEN (x=2000, day) =================
  const gg = tbox(300, 1, 300, toon("gGr", { map: P.grass("gd", "#86b04f") }), [6, 6]); at(gg, G0, -0.5, 0); gg.castShadow = false;
  const wallM = toon("gwall", { map: brick("g", "#b8583a") });
  const wall = tbox(16, 1.3, 0.5, wallM, [4, 1.3]); at(wall, G0, 0.65, -1.5);
  const coping = tbox(16.2, 0.1, 0.6, toon("cop", { color: "#d8ccb8" }), [4, 1]); at(coping, G0, 1.35, -1.5);
  const fence = tbox(30, 2.0, 0.1, toon("fence", { map: planks("f", "#a8784a") }), [6, 2]); at(fence, G0, 1.0, -6);
  for (let i = 0; i < 12; i++) { const c = ["#ff8ac0", "#ffe066", "#ffffff", "#b07ae0"][i % 4]; const st = cyl(0.015, 0.015, 0.4, toon("stem", { color: "#4a8a3a" }), 4); at(st, G0 - 5 + i * 0.9, 0.2, -0.9 + (i % 2) * 0.2); const fl = sph(0.09, toon("fl" + (i % 4), { color: c }), scene, 6); at(fl, G0 - 5 + i * 0.9, 0.42, -0.9 + (i % 2) * 0.2); }
  for (let i = 0; i < 6; i++) tree(G0 - 12 + i * 5 + R() * 2, -9 - R() * 3, 0.9 + R() * 0.3);
  building(G0 - 9, -14, 0, 5, 2, 1); building(G0 + 8, -14, 0, 5, 2, 2);
  hills(G0, 0, 20, 1200);

  // ================= SHED CORNER with KITTEN BASKET (x=3000, warm) =================
  room(S0, -0.5, 7, 7, 2.8, toon("shW", { map: planks("sh", "#c8945a") }), toon("shF", { map: planks("shf", "#9a6a3e") }));
  const basket = cyl(0.55, 0.45, 0.35, toon("basket", { map: stripes("bsk", "#d8a85a", "#b8843a", 16) }), 20); at(basket, S0 - 0.2, 0.175, -1.2);
  const blanket = cyl(0.5, 0.5, 0.06, toon("blank", { color: "#ff9ab0" }), 20); at(blanket, S0 - 0.2, 0.33, -1.2);
  const hay = tbox(1.6, 0.6, 0.9, toon("hay", { color: "#e8c860" }), [1, 1]); at(hay, S0 + 2.2, 0.3, -3.0);
  win(S0 - 1.8, 1.7, -3.82, 1.0, 0.8, "#bfe4ff");
  const shelf = tbox(1.6, 0.06, 0.35, toon("shelf", { color: "#7a4e2c" }), [1, 1]); at(shelf, S0 + 1.2, 1.6, -3.7);
  for (let i = 0; i < 3; i++) { const j = cyl(0.1, 0.1, 0.25, toon("jar" + i, { color: ["#9be36a", "#7ad0ff", "#ffe066"][i] }), 10); at(j, S0 + 0.7 + i * 0.45, 1.76, -3.7); }

  // ================= NIGHT ALLEY (x=4000) =================
  const ag = tbox(200, 1, 200, toon("aGr", { map: P.cobble() }), [3, 3]); at(ag, A0, -0.5, 0); ag.castShadow = false;
  const aw = toon("awall", { map: brick("a", "#7a4a42", "#5a4a48") });
  for (const s of [-1, 1]) { const w = tbox(0.5, 7, 40, aw, [2, 2]); at(w, A0 + s * 3.2, 3.5, -10); }
  const endW = tbox(7, 7, 0.5, aw, [2, 2]); at(endW, A0, 3.5, -18);
  const binM = toon("bin", { color: "#5a6a62" }), lidM = toon("lid", { color: "#4a5852" });
  for (const [x, z] of [[-1.6, -2.4], [-2.3, -3.2], [1.9, -4.5]]) { const b = cyl(0.42, 0.36, 0.95, binM, 14); at(b, A0 + x, 0.475, z); const l = cyl(0.46, 0.46, 0.06, lidM, 14); at(l, A0 + x, 0.98, z); }
  const crate = tbox(0.8, 0.6, 0.6, toon("crate", { map: planks("cr", "#8a6a44") }), [1, 1]); at(crate, A0 + 2.1, 0.3, -2.2);
  const lampPole = cyl(0.05, 0.05, 1.0, toon("aLp", { color: "#2a2e2a" }), 6); at(lampPole, A0 - 2.9, 3.6, -5); lampPole.rotation.z = Math.PI / 2;
  const glow = sph(0.22, unlit("aglow", { color: "#ffd98a" }), scene, 10); at(glow, A0 - 2.4, 3.4, -5);
  for (let i = 0; i < 4; i++) { const w = tbox(0.8, 1.0, 0.05, unlit("awin" + (i % 2), { color: i % 2 ? "#ffd98a" : "#2c3c6e" }), [1, 1]); at(w, A0 + (i < 2 ? -2.94 : 2.94), 4.2, -8 - (i % 2) * 4, Math.PI / 2); }
  for (let i = 0; i < 20; i++) { const s = sph(0.05, unlit("star", { color: "#ffe6a8" }), scene, 4); at(s, A0 - 2.5 + R() * 5, 8 + R() * 4, -16 + R() * 6); }

  return { update() {} };
}
