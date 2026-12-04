// First recorded voice sets: teen bedroom today (origin), 1860 Paris workshop with the horn-and-drum machine (x=1000),
// 2008 sound lab (x=2000). The workshop window looks out on a Paris street (Haussmann blocks).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, building } = api;
  const W0 = 1000, L0 = 2000;
  const R = P.rng(1206);
  const room = (x0, z0, w, d, h, wallM, floorM, front = false) => {
    const f = tbox(w, 0.3, d, floorM, [2, 2]); at(f, x0, -0.15, z0);
    const b = tbox(w, h, 0.3, wallM, [4, h]); at(b, x0, h / 2, z0 - d / 2); b.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [4, h]); at(sw, x0 + s * w / 2, h / 2, z0); sw.castShadow = false; }
    const c = tbox(w, 0.2, d, toon("ceil" + x0, { color: "#e8e0d0" }), [4, 4]); at(c, x0, h + 0.1, z0); c.castShadow = false;
  };
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const paper = P.ctex("wallpaper", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#3f6a5a"; g.fillRect(0, 0, W, H); g.fillStyle = "#4f7d6a";
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 64 + (y % 2) * 32 + 16, cy = y * 64 + 32; g.beginPath(); g.moveTo(cx, cy - 16); g.lineTo(cx + 10, cy); g.lineTo(cx, cy + 16); g.lineTo(cx - 10, cy); g.closePath(); g.fill(); }
    g.fillStyle = "#e8c26a"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 2, H);
  });
  const tiles = P.ctex("labtile", 256, 256, (g, r, W, H) => { g.fillStyle = "#dfe8e4"; g.fillRect(0, 0, W, H); g.fillStyle = "#b8c8c2"; for (let i = 0; i <= 4; i++) { g.fillRect(i * 64 - 2, 0, 4, H); g.fillRect(0, i * 64 - 2, W, 4); } });
  const sootTex = P.ctex("sootdrum", 256, 128, (g, r, W, H) => { g.fillStyle = "#1c1a1e"; g.fillRect(0, 0, W, H); g.strokeStyle = "#e8e2d4"; g.lineWidth = 2; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 0; x < W; x += 2) { const y = 18 + k * 30 + 8 * Math.sin(x * 0.3 + k) + 3 * Math.sin(x * 1.1); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } });
  const brass = toon("brass", { color: "#d8a83a" }), darkWood = toon("dwood", { map: P.wood("dw", "#6a4428") }), iron = toon("iron", { color: "#3a3640" });

  // ================= BEDROOM (origin) =================
  room(0, -0.5, 7, 7, 3.0, toon("bedW", { map: stripes("bedw", "#f0d8c8", "#e8cbb8", 16) }), toon("bedF", { map: P.wood("bf", "#b98a5a") }));
  const bed = tbox(2.2, 0.5, 1.6, toon("bed", { color: "#3a8ad0" }), [1, 1]); at(bed, -1.6, 0.25, -2.6);
  const duvet = tbox(1.6, 0.12, 1.62, toon("duv", { map: stripes("duv", "#ffe066", "#ffd23a", 6) }), [1, 1]); at(duvet, -1.3, 0.56, -2.6);
  const pil = tbox(0.5, 0.18, 0.9, toon("pil", { color: "#fbf7ec" }), [1, 1]); at(pil, -2.45, 0.6, -2.6);
  const win = tbox(1.2, 1.0, 0.04, unlit("bwin", { color: "#2c3c6e" }), [1, 1]); at(win, 0.9, 1.9, -3.82);
  for (let i = 0; i < 14; i++) { const s = sph(0.02, unlit("star", { color: "#ffe6a8" }), scene, 4); at(s, 0.4 + R() * 1.0, 1.5 + R() * 0.8, -3.79); }
  const wfrM = toon("wfr", { color: "#fbf7ec" });
  for (const [dx, dy, w, h] of [[0, 0.53, 1.3, 0.07], [0, -0.53, 1.3, 0.07], [-0.62, 0, 0.07, 1.1], [0.62, 0, 0.07, 1.1]]) { const b = tbox(w, h, 0.06, wfrM, [1, 1]); at(b, 0.9 + dx, 1.9 + dy, -3.8); }
  const poster = tbox(0.7, 0.9, 0.03, toon("poster", { color: "#7a3ad0" }), [1, 1]); at(poster, -1.0, 1.95, -3.82);
  const poster2 = tbox(0.5, 0.5, 0.03, toon("poster2", { color: "#5ff0a0" }), [1, 1]); at(poster2, -1.0, 1.95, -3.79);
  const lampS = sph(0.18, unlit("lampG", { color: "#fff2b0" }), scene, 10); at(lampS, 2.4, 1.3, -3.2);
  const lampP = cyl(0.03, 0.03, 1.2, toon("lampP", { color: "#2a2632" }), 6); at(lampP, 2.4, 0.6, -3.2);

  // ================= 1860 WORKSHOP (x=1000) =================
  room(W0, -0.5, 8, 8, 3.6, toon("wsW", { map: paper }), toon("wsF", { map: P.parquet ? P.parquet() : P.wood("wsf", "#8a5a34") }));
  // window with a Paris street behind
  const wwin = tbox(1.6, 1.8, 0.1, unlit("wsWin", { color: "#cfe2f0" }), [1, 1]); at(wwin, W0 + 1.6, 2.0, -4.45);
  for (const [dx, dy, w, h] of [[0, 0.93, 1.75, 0.1], [0, -0.93, 1.75, 0.1], [-0.83, 0, 0.1, 1.9], [0.83, 0, 0.1, 1.9], [0, 0, 0.06, 1.8], [0, 0.1, 1.6, 0.06]]) { const b = tbox(w, h, 0.14, darkWood, [1, 1]); at(b, W0 + 1.6 + dx, 2.0 + dy, -4.38); }
  // bookshelf
  const shelf = tbox(1.6, 2.6, 0.5, darkWood, [1, 1]); at(shelf, W0 - 2.4, 1.3, -4.1);
  const bookC = ["#c0353a", "#3a6ab0", "#e8b53a", "#2f7a5a", "#7a3ad0", "#a0703a"];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const h = 0.32 + R() * 0.14; const b = tbox(0.13, h, 0.3, toon("bk" + (i % 6), { color: bookC[(i + r) % 6] }), [1, 1]); at(b, W0 - 3.0 + i * 0.15, 0.25 + r * 0.6 + h / 2, -3.85); }
  // gas lamp on the wall
  const gl = sph(0.16, unlit("gasG", { color: "#fff0b8" }), scene, 10); at(gl, W0 - 0.6, 2.6, -4.2);
  const glb = cyl(0.03, 0.03, 0.4, brass, 6); glb.rotation.x = Math.PI / 2; at(glb, W0 - 0.6, 2.45, -4.3);
  // workbench
  const bench = tbox(2.6, 0.08, 1.0, darkWood, [1, 1]); at(bench, W0 + 0.6, 0.95, -1.7);
  for (const [dx, dz] of [[-1.2, -0.4], [1.2, -0.4], [-1.2, 0.4], [1.2, 0.4]]) { const l = tbox(0.08, 0.95, 0.08, darkWood, [1, 1]); at(l, W0 + 0.6 + dx, 0.47, -1.7 + dz); }
  // the machine: a big horn (mouth toward -x, where you stand) on a stand, a soot-black drum with a crank
  const horn = new THREE.Group(); horn.position.set(W0 - 0.05, 1.72, -1.55); scene.add(horn);
  const hornC = cyl(0.05, 0.46, 1.15, toon("hornM", { color: "#c8892e" }), 22, horn); hornC.rotation.z = -Math.PI / 2;
  const rim = cyl(0.48, 0.48, 0.04, brass, 22, horn); rim.rotation.z = -Math.PI / 2; rim.position.x = -0.58;
  const hornIn = cyl(0.42, 0.42, 0.02, toon("hornIn", { color: "#3a2618" }), 22, horn); hornIn.rotation.z = -Math.PI / 2; hornIn.position.x = -0.585;
  const stand = cyl(0.04, 0.04, 0.75, brass, 8); at(stand, W0 + 0.1, 1.35, -1.55);
  const drumG = new THREE.Group(); drumG.position.set(W0 + 0.95, 1.24, -1.55); scene.add(drumG);
  const drum = cyl(0.2, 0.2, 0.7, toon("drumM", { map: sootTex }), 24, drumG); drum.rotation.x = Math.PI / 2;
  const axle = cyl(0.025, 0.025, 1.1, iron, 8); axle.rotation.x = Math.PI / 2; at(axle, W0 + 0.95, 1.24, -1.55);
  for (const s of [-1, 1]) { const post = tbox(0.08, 0.3, 0.08, darkWood, [1, 1]); at(post, W0 + 0.95, 1.1, -1.55 + s * 0.5); }
  const crank = new THREE.Group(); crank.position.set(W0 + 0.95, 1.24, -1.0); scene.add(crank);
  const arm = tbox(0.04, 0.3, 0.04, iron, [1, 1], crank); arm.position.y = 0.15;
  const knob = cyl(0.035, 0.035, 0.12, toon("knob", { color: "#8a2a2a" }), 8, crank); knob.rotation.x = Math.PI / 2; knob.position.set(0, 0.3, 0.06);
  const neck = cyl(0.03, 0.03, 0.42, brass, 8); neck.rotation.z = Math.PI / 2; at(neck, W0 + 0.72, 1.6, -1.55);
  const stylus = cyl(0.008, 0.008, 0.22, iron, 6); at(stylus, W0 + 0.95, 1.5, -1.55);
  // papers and an ink pot on the bench
  for (let i = 0; i < 3; i++) { const pp = tbox(0.42, 0.01, 0.3, toon("pap" + i, { color: i === 1 ? "#1c1a1e" : "#efe6d0" }), [1, 1]); at(pp, W0 + 1.45 + i * 0.06, 1.0 + i * 0.012, -1.95 + i * 0.05, 0.2 * i); }
  const pot = cyl(0.06, 0.07, 0.1, toon("pot", { color: "#1c1a2a" }), 10); at(pot, W0 - 0.4, 1.04, -2.0);
  // Paris street outside the window
  const street = tbox(60, 0.2, 40, toon("cobS", { map: P.cobble ? P.cobble() : P.gravel() }), [3, 3]); at(street, W0, -0.1, -20); street.castShadow = false;
  building(W0 - 6, -14, 0, 6, 4, 1); building(W0 + 14, -15, 0, 5, 4, 2);

  // ================= 2008 SOUND LAB (x=2000) =================
  room(L0, -0.5, 8, 8, 3.2, toon("labW", { map: stripes("labw", "#e8eef2", "#dde6ec", 12) }), toon("labF", { map: tiles }));
  const ldesk = tbox(3.0, 0.08, 1.0, toon("ldesk", { color: "#c8ccd4" }), [1, 1]); at(ldesk, L0 + 0.3, 0.9, -2.2);
  for (const [dx, dz] of [[-1.4, -0.4], [1.4, -0.4], [-1.4, 0.4], [1.4, 0.4]]) { const l = tbox(0.07, 0.9, 0.07, iron, [1, 1]); at(l, L0 + 0.3 + dx, 0.45, -2.2 + dz); }
  const rack = tbox(0.9, 2.0, 0.6, toon("rack", { color: "#3a3f4a" }), [1, 1]); at(rack, L0 - 2.6, 1.0, -3.9);
  for (let i = 0; i < 6; i++) { const led = sph(0.03, unlit("led" + (i % 3), { color: ["#5ff0a0", "#ffe066", "#ff6a5a"][i % 3] }), scene, 6); at(led, L0 - 2.85 + (i % 3) * 0.2, 0.6 + Math.floor(i / 3) * 0.5, -3.58); }
  const scanner = tbox(1.0, 0.25, 0.7, toon("scan", { color: "#6a7484" }), [1, 1]); at(scanner, L0 - 0.8, 1.07, -2.2);
  const scanPaper = tbox(0.6, 0.01, 0.4, toon("scanP", { map: sootTex }), [0.6, 0.4]); at(scanPaper, L0 - 0.8, 1.2, -2.2);
  const lwin = tbox(2.0, 1.2, 0.04, unlit("lwin", { color: "#bcd8f0" }), [1, 1]); at(lwin, L0 + 1.6, 2.0, -4.32);
  const lamps = unlit("labLamp", { color: "#f8fbff" });
  for (const x of [-1.5, 1.5]) { const l = tbox(1.2, 0.06, 0.3, lamps, [1, 1]); at(l, L0 + x, 3.1, -1); }

  return {
    update(st) {
      drumG.rotation.z = st.drum ?? 0; drum.rotation.x = Math.PI / 2;
      crank.rotation.z = st.drum ?? 0;
    },
  };
}
