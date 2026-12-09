// Bad Bunny / grocery bagger: your bedroom today at the origin, the supermarket front (2016, Puerto Rico) at x=1000,
// the checkout inside at x=2000, the stock room at x=3000, an empty concert stage at x=4000. No person, logo or app UI drawn.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at } = api;
  const X1 = 1000, X2 = 2000, X3 = 3000, X4 = 4000;
  const room = (cx, wallM, floorM, w = 10, d = 9, h = 4.2, ceil = true) => {
    const fl = tbox(w, 0.3, d, floorM, [2, 2]); at(fl, cx, -0.15, 0); fl.castShadow = false;
    const back = tbox(w, h, 0.3, wallM, [3, 3]); at(back, cx, h / 2, -3.0); back.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [3, 3]); at(sw, cx + s * w / 2, h / 2, 0); sw.castShadow = false; }
    if (ceil) { const c = tbox(w, 0.2, d, toon("ceil" + cx, { color: "#efe6d6" }), [4, 4]); at(c, cx, h + 0.1, 0); c.castShadow = false; }
  };
  const tiles = P.ctex("tiles", 256, 256, (g, r, W, H) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#e8e4da" : "#cfd8d4"; g.fillRect(i * 64, j * 64, 64, 64); } g.fillStyle = "#9aa4a0"; for (let i = 0; i <= 4; i++) { g.fillRect(i * 64 - 1, 0, 2, H); g.fillRect(0, i * 64 - 1, W, 2); } });
  const nightWin = P.ctex("nwin", 256, 256, (g, r, W, H) => { g.fillStyle = "#16204a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 30; k++) { g.fillStyle = "#e8ecff"; g.fillRect(r() * W, r() * H * 0.7, 2, 2); } g.fillStyle = "#f4f0d0"; g.beginPath(); g.arc(190, 60, 22, 0, 7); g.fill(); }, { repeat: false });

  // ================= bedroom at night (origin) =================
  room(0, toon("bedW", { color: "#5a4a8a" }), toon("bedF", { map: P.carpet() }), 9, 8, 3.6);
  const bed = tbox(2.4, 0.5, 1.6, toon("bedB", { map: P.wood("bd", "#8a5a34") }), [1, 1]); at(bed, -0.9, 0.25, -1.9);
  const duvet = tbox(2.3, 0.18, 1.5, toon("duv", { color: "#4a8ad8" }), [1, 1]); at(duvet, -0.85, 0.58, -1.9);
  const pillow = tbox(0.7, 0.18, 0.9, toon("pil", { color: "#f4f1ea" }), [1, 1]); at(pillow, -1.75, 0.72, -1.9);
  const win = tbox(1.4, 1.2, 0.04, unlit("nwin", { map: nightWin }), [1.4, 1.2]); at(win, 1.3, 2.0, -2.83);
  for (const [dx, dy, w, h] of [[0, 0.64, 1.5, 0.08], [0, -0.64, 1.5, 0.08], [-0.72, 0, 0.08, 1.3], [0.72, 0, 0.08, 1.3], [0, 0, 0.05, 1.2]]) { const b = tbox(w, h, 0.08, toon("wfr", { color: "#fbf7ec" }), [1, 1]); at(b, 1.3 + dx, 2.0 + dy, -2.8); }
  const poster = tbox(0.8, 1.0, 0.02, toon("post", { map: P.ctex("notes", 256, 320, (g) => { g.fillStyle = "#ff7a5a"; g.fillRect(0, 0, 256, 320); g.fillStyle = "#ffe066"; for (const [x, y] of [[70, 90], [170, 160], [90, 240]]) { g.beginPath(); g.ellipse(x, y, 26, 20, -0.4, 0, 7); g.fill(); g.fillRect(x + 20, y - 90, 8, 90); } }, { repeat: false }) }), [0.8, 1.0]); at(poster, -1.3, 2.1, -2.83);
  const lamp = sph(0.16, unlit("lampB", { color: "#ffd890" }), scene, 12); at(lamp, 2.3, 1.0, -2.2);
  const nst = tbox(0.6, 0.7, 0.5, toon("nst", { map: P.wood("ns", "#6a4a2a") }), [1, 1]); at(nst, 2.3, 0.35, -2.2);

  // ================= supermarket front, Puerto Rico 2016 (x=1000) =================
  const ground = tbox(60, 0.3, 40, toon("asph", { color: "#8a8a8e" }), [6, 6]); at(ground, X1, -0.15, 0); ground.castShadow = false;
  const walk = tbox(24, 0.16, 4, toon("walk", { color: "#d8d0c0" }), [6, 2]); at(walk, X1, 0.08, -4.5);
  const shop = tbox(20, 5, 6, toon("shopW", { color: "#f4ead2" }), [4, 2]); at(shop, X1, 2.5, -9.5);
  const glass = tbox(9, 2.6, 0.06, unlit("glass", { color: "#a8d8e8" }), [1, 1]); at(glass, X1, 1.5, -6.47);
  for (let i = -4; i <= 4; i += 1.5) { const m = tbox(0.12, 2.7, 0.1, toon("mull", { color: "#2f5f4a" }), [1, 1]); at(m, X1 + i, 1.5, -6.44); }
  const awn = tbox(20.4, 0.5, 1.2, toon("awn", { map: P.ctex("awn", 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fbf7ec" : "#2f9a5a"; g.fillRect(i * 32, 0, 32, 64); } }) }), [2, 1]); at(awn, X1, 3.2, -6.3);
  const sign = tbox(7, 1.0, 0.1, unlit("ssign", { map: P.signTex("superm", "SUPERMARKET", "#e2453c", "#fbf7ec", 1024, 150, "bold 104px Arial Black, Impact, sans-serif") }), [7, 1]); at(sign, X1, 4.2, -6.42);
  const palm = (x, z, s = 1) => {
    const trunk = cyl(0.14 * s, 0.22 * s, 5 * s, toon("palmT", { color: "#9a7a52" }), 8); at(trunk, x, 2.5 * s, z);
    const lm = toon("palmL", { color: "#3a9a4a" });
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; const l = tbox(2.4 * s, 0.06, 0.5 * s, lm, [1, 1]); at(l, x + Math.cos(a) * 1.0 * s, 4.9 * s, z + Math.sin(a) * 1.0 * s); l.rotation.y = -a; l.rotation.z = -0.35 * Math.cos(0); l.rotation.order = "YZX"; }
    const c = sph(0.35 * s, toon("coco", { color: "#6a4a2a" }), scene, 8); at(c, x, 4.85 * s, z);
  };
  for (const [x, z, s] of [[-5.5, -3.2, 1], [5.8, -3.0, 1.1], [-12, -5, 1.2], [12.5, -4.5, 1.15], [-9, 8, 1], [9, 10, 1.1]]) palm(X1 + x, z, s);
  const cartM = toon("cart", { color: "#b8c0c8" });
  for (const x of [3.0, 3.5]) { const c = tbox(0.5, 0.45, 0.8, cartM, [1, 1]); at(c, X1 + x, 0.75, -4.6); }
  const hill = sph(30, toon("hill", { color: "#5aa85a" }), scene, 16); at(hill, X1 + 10, -22, -60);
  const hill2 = sph(26, toon("hill2", { color: "#4a9a52" }), scene, 16); at(hill2, X1 - 20, -18, -55);

  // ================= checkout (x=2000) =================
  room(X2, toon("ckW", { color: "#f4ead2" }), toon("ckF", { map: tiles }), 11, 9, 4.0);
  const belt = tbox(2.6, 0.9, 0.8, toon("ckB", { color: "#2f5f4a" }), [1, 1]); at(belt, X2 - 0.2, 0.45, -0.9);
  const beltTop = tbox(2.4, 0.04, 0.6, toon("rub", { color: "#2a2632" }), [1, 1]); at(beltTop, X2 - 0.2, 0.92, -0.9);
  const till = tbox(0.5, 0.35, 0.4, toon("till", { color: "#d8d0b8" }), [1, 1]); at(till, X2 + 0.8, 1.1, -0.95);
  const scr = tbox(0.3, 0.2, 0.02, unlit("tscr", { color: "#7ae0a0" }), [1, 1]); at(scr, X2 + 0.8, 1.38, -0.75);
  const shelfM = toon("shelf", { color: "#e8e4da" });
  const goods = ["#e2453c", "#ffcc33", "#4a8ad8", "#9be36a", "#f08a2c", "#c86ad8"];
  for (const sx of [-3.6, -1.6, 1.4, 3.4]) {
    const sh = tbox(1.7, 2.4, 0.5, shelfM, [1, 1]); at(sh, X2 + sx, 1.2, -2.6);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const b = tbox(0.24, 0.34, 0.3, toon("g" + ((r + k + (sx > 0 ? 1 : 0)) % 6), { color: goods[(r + k + (sx > 0 ? 1 : 0)) % 6] }), [1, 1]); at(b, X2 + sx - 0.62 + k * 0.31, 0.45 + r * 0.55, -2.4); }
  }
  const lane = tbox(0.5, 0.45, 0.04, unlit("lane", { map: P.signTex("lane3", "3", "#ffe066", "#241726", 128, 128, "bold 100px Arial Black, Impact, sans-serif") }), [0.5, 0.45]); at(lane, X2 + 0.8, 2.3, -0.95);
  const pole = cyl(0.03, 0.03, 1.0, toon("pole", { color: "#9aa0a8" }), 6); at(pole, X2 + 0.8, 1.8, -0.95);

  // ================= stock room (x=3000) =================
  room(X3, toon("stW", { color: "#a8b4a8" }), toon("stF", { color: "#8a8a80" }), 10, 9, 4.0);
  const box = toon("box", { color: "#c89a5a" }), boxD = toon("boxD", { color: "#a87a44" });
  for (const [x, y, z, s] of [[-3.4, 0.3, -2.2, 0.6], [-2.8, 0.3, -2.3, 0.6], [-3.1, 0.9, -2.25, 0.6], [3.2, 0.3, -2.2, 0.6], [3.4, 0.9, -2.3, 0.6], [2.6, 0.25, -1.4, 0.5], [-2.0, 0.25, -2.4, 0.5], [3.0, 1.5, -2.3, 0.6]]) {
    const b = tbox(s * 1.1, s, s, box, [1, 1]); at(b, X3 + x, y, z); const t = tbox(s * 1.12, 0.04, 0.12, boxD, [1, 1]); at(t, X3 + x, y + s / 2, z);
  }
  const crate = tbox(0.7, 0.5, 0.6, toon("crate", { map: P.wood("cr", "#b08050") }), [1, 1]); at(crate, X3 - 0.6, 0.25, -1.0);
  const clock = cyl(0.3, 0.3, 0.05, toon("clk", { color: "#fbf7ec" }), 20); at(clock, X3 + 0.8, 2.8, -2.82); clock.rotation.x = Math.PI / 2;
  const bulb = sph(0.12, unlit("bare", { color: "#fff0b0" }), scene, 10); at(bulb, X3, 3.3, -0.8);
  const shiftS = tbox(1.2, 0.4, 0.02, toon("shift", { map: P.signTex("staff", "STAFF ONLY", "#fbf7ec", "#2f5f4a", 512, 170, "bold 72px Arial Black, Impact, sans-serif") }), [1.2, 0.4]); at(shiftS, X3 - 1.0, 2.6, -2.83);

  // ================= concert stage (x=4000) =================
  const stF = tbox(30, 0.3, 30, toon("arF", { color: "#1a1424" }), [4, 4]); at(stF, X4, -0.15, 0); stF.castShadow = false;
  const stage = tbox(10, 1.0, 5, toon("stg", { color: "#2a2232" }), [2, 1]); at(stage, X4, 0.5, -4);
  const backW = tbox(16, 9, 0.3, toon("stBW", { color: "#140f1e" }), [2, 2]); at(backW, X4, 4.5, -7);
  const screenS = tbox(7, 3.6, 0.1, unlit("stScr", { map: P.ctex("eq", 512, 256, (g, r, W, H) => { g.fillStyle = "#2a1450"; g.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) { const h = 30 + r() * 180; g.fillStyle = i % 3 ? "#ff4fa8" : "#5ad8ff"; g.fillRect(i * 21 + 4, H - h, 15, h); } }, { repeat: false }) }), [7, 3.6]); at(screenS, X4, 4.2, -6.8);
  const beamM = new THREE.MeshBasicMaterial({ color: "#fff2c0", transparent: true, opacity: 0.16, depthWrite: false });
  const beams = [];
  for (const [x, c] of [[-4, "#ff4fa8"], [-1.5, "#fff2c0"], [1.5, "#5ad8ff"], [4, "#ffe066"]]) {
    const m = beamM.clone(); m.color.set(c);
    const g = new THREE.CylinderGeometry(0.15, 1.6, 9, 16, 1, true); const b = new THREE.Mesh(g, m); b.position.set(X4 + x, 4.5, -4.5); scene.add(b); beams.push(b);
  }
  const crowdM = toon("crowd", { color: "#0e0a16" });
  for (let i = 0; i < 26; i++) { const h = sph(0.28, crowdM, scene, 8); at(h, X4 - 6 + (i % 13) * 1.0 + (i > 12 ? 0.5 : 0), 1.55 + 0.1 * Math.sin(i * 2.1), 1.2 + (i > 12 ? 1.0 : 0)); const b = tbox(0.6, 1.3, 0.3, crowdM, [1, 1]); at(b, X4 - 6 + (i % 13) * 1.0 + (i > 12 ? 0.5 : 0), 0.65, 1.2 + (i > 12 ? 1.0 : 0)); }

  return { update(st, f) { beams.forEach((b, i) => { b.rotation.z = 0.35 * Math.sin(f * 0.05 + i * 1.7); }); } };
}
