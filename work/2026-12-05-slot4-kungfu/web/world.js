// Kung Fu Fighting leftover sets: teen bedroom today (origin), London street 1974 (x=1000), recording studio (x=2000),
// record shop (x=3000), dance club (x=4000), chart stairs + record pile (x=5000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, frustum, cyl, sph, at, building, hills, tree } = api;
  const L0 = 1000, S0 = 2000, R0 = 3000, C0 = 4000, T0 = 5000;
  const R = P.rng(1974);
  const flatSign = (key, text, bg, fg, w, h, pw, ph, font, x, y, z, ry = 0, parent = scene) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit("sg" + key, { map: P.signTex(key, text, bg, fg, pw, ph, font) }));
    m.userData.kind = "world"; at(m, x, y, z, ry); parent.add(m); return m;
  };
  const room = (x0, z0, w, d, h, wallM, floorM, front = false) => {
    const f = tbox(w, 0.3, d, floorM, [2, 2]); at(f, x0, -0.15, z0);
    const b = tbox(w, h, 0.3, wallM, [4, h]); at(b, x0, h / 2, z0 - d / 2); b.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [4, h]); at(sw, x0 + s * w / 2, h / 2, z0); sw.castShadow = false; }
    const c = tbox(w, 0.2, d, toon("ceil" + x0, { color: "#e8e0d0" }), [4, 4]); at(c, x0, h + 0.1, z0); c.castShadow = false;
    if (front) { const fw = tbox(w, h, 0.3, wallM, [4, h]); at(fw, x0, h / 2, z0 + d / 2); fw.castShadow = false; }
  };
  // ---------- painters ----------
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const foam = P.ctex("foam", 256, 256, (g, r, W, H) => { g.fillStyle = "#5a4a7a"; g.fillRect(0, 0, W, H); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#4a3c68" : "#66578a"; g.fillRect(x * 64 + 4, y * 64 + 4, 56, 56); } });
  const sleeves = P.ctex("sleeves", 512, 256, (g, r, W, H) => {
    g.fillStyle = "#3a2a22"; g.fillRect(0, 0, W, H);
    const cols = ["#e2453c", "#ffe066", "#3a7ad0", "#9be36a", "#ff8ac0", "#e8822c", "#b05ad0", "#fbf7ec"];
    for (let i = 0; i < 16; i++) { const x = 4 + i * 32; g.fillStyle = cols[(i * 5) % 8]; g.fillRect(x, 20 + (i % 3) * 6, 28, H - 40); g.fillStyle = "rgba(0,0,0,0.18)"; g.beginPath(); g.arc(x + 14, H / 2, 10, 0, 7); g.fill(); }
  });
  const shelfTex = P.ctex("shelfrec", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#e8d8b8"; g.fillRect(0, 0, W, H);
    const cols = ["#e2453c", "#ffe066", "#3a7ad0", "#9be36a", "#ff8ac0", "#e8822c", "#b05ad0", "#2a2632"];
    for (let row = 0; row < 3; row++) { g.fillStyle = "#8a5a34"; g.fillRect(0, 150 + row * 170, W, 14); for (let i = 0; i < 9; i++) { g.fillStyle = cols[(i * 3 + row) % 8]; g.fillRect(14 + i * 56, 20 + row * 170, 50, 128); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(24 + i * 56, 40 + row * 170, 30, 8); } }
  });
  const clockFace = P.ctex("clockface", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#fbf7ec"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = "#241726"; g.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.lineWidth = i % 3 ? 8 : 16; g.beginPath(); g.moveTo(256 + Math.sin(a) * 200, 256 - Math.cos(a) * 200); g.lineTo(256 + Math.sin(a) * 228, 256 - Math.cos(a) * 228); g.stroke(); }
  }, { repeat: false });
  const radioFront = P.ctex("radiofr", 256, 128, (g, r, W, H) => { g.fillStyle = "#c98a5a"; g.fillRect(0, 0, W, H); g.fillStyle = "#6a4a32"; for (let y = 16; y < H - 10; y += 12) g.fillRect(14, y, 120, 6); g.fillStyle = "#fbf3de"; g.fillRect(150, 30, 90, 40); g.fillStyle = "#2a2632"; g.beginPath(); g.arc(195, 95, 14, 0, 7); g.fill(); });

  // ================= BEDROOM (origin, today) =================
  room(0, -0.5, 7, 7, 3.0, toon("bedW", { map: stripes("bedw", "#cfe3f0", "#c0d8ea", 16) }), toon("bedF", { map: P.wood("bf", "#b98a5a") }));
  const bed = tbox(2.0, 0.5, 1.4, toon("bed", { color: "#5a6ad0" }), [1, 1]); at(bed, -2.0, 0.25, -2.9);
  const pil = tbox(0.7, 0.18, 0.5, toon("pil", { color: "#fbf7ec" }), [1, 1]); at(pil, -2.6, 0.58, -3.2);
  const desk = toon("desk", { map: P.wood("dk", "#8a5a34") });
  const dtop = tbox(1.8, 0.07, 0.8, desk, [1, 1]); at(dtop, 0.55, 0.78, -1.9);
  for (const [dx, dz] of [[-0.8, -0.3], [0.8, -0.3], [-0.8, 0.3], [0.8, 0.3]]) { const l = tbox(0.06, 0.78, 0.06, desk, [1, 1]); at(l, 0.55 + dx, 0.39, -1.9 + dz); }
  const lamp = cyl(0.03, 0.03, 0.5, toon("lampP", { color: "#2a2632" }), 6); at(lamp, 1.25, 1.05, -2.1);
  const shade1 = cyl(0.08, 0.16, 0.16, toon("lampS", { color: "#ffe066" }), 12); at(shade1, 1.25, 1.33, -2.1);
  const win = tbox(1.2, 1.0, 0.04, unlit("bwin", { color: "#2c3c6e" }), [1, 1]); at(win, -0.9, 1.9, -3.82);
  for (let i = 0; i < 14; i++) { const s = sph(0.02, unlit("star", { color: "#ffe6a8" }), scene, 4); at(s, -1.4 + R() * 1.0, 1.5 + R() * 0.8, -3.79); }
  const wfrM = toon("wfr", { color: "#fbf7ec" });
  for (const [dx, dy, w, h] of [[0, 0.53, 1.3, 0.07], [0, -0.53, 1.3, 0.07], [-0.62, 0, 0.07, 1.1], [0.62, 0, 0.07, 1.1]]) { const b = tbox(w, h, 0.06, wfrM, [1, 1]); at(b, -0.9 + dx, 1.9 + dy, -3.8); }
  // bottle pyramid on the desk (3-2-1), each bottle = body + neck + cap; pivoted so it can tumble
  const btlM = [toon("btl0", { color: "#8fd8f0" }), toon("btl1", { color: "#a8e8c0" }), toon("btl2", { color: "#f0c8e8" })];
  const capM = toon("cap", { color: "#3a7ad0" });
  const BOT = [];
  const layout = [[-0.24, 0], [0, 0], [0.24, 0], [-0.12, 1], [0.12, 1], [0, 2]];
  layout.forEach(([x, row], i) => {
    const g = new THREE.Group(); scene.add(g);
    const b = cyl(0.1, 0.1, 0.34, btlM[i % 3], 12, g); b.position.y = 0.17;
    const n = cyl(0.04, 0.09, 0.1, btlM[i % 3], 10, g); n.position.y = 0.39;
    const c = cyl(0.045, 0.045, 0.04, capM, 10, g); c.position.y = 0.46;
    const home = [0.55 + x, 0.815 + row * 0.49, -1.9];
    BOT.push({ g, home, i, dir: (x === 0 ? (i % 2 ? 1 : -1) : Math.sign(x)) });
  });

  // ================= LONDON STREET 1974 (x=1000) =================
  const gL = tbox(500, 1, 500, toon("pavL", { color: "#a8a49a" }), [3, 3]); at(gL, L0, -0.5, 0); gL.castShadow = false;
  const roadL = tbox(200, 0.04, 8, toon("asphL", { color: "#4a4e58" }), [6, 6]); at(roadL, L0, 0.02, -3.5); roadL.castShadow = false;
  for (let i = 0; i < 30; i++) { const s = tbox(2.0, 0.02, 0.18, unlit("lane", { color: "#fbf7ec" }), [1, 1]); at(s, L0 - 60 + i * 4, 0.05, -3.5); s.castShadow = false; }
  building(L0 - 12, -14, 0, 6, 3, 0); building(L0 + 10, -14, 0, 6, 3, 1); building(L0 - 32, -14, 0, 6, 4, 2); building(L0 + 30, -14, 0, 6, 3, 3);
  building(L0 - 3, 12, Math.PI, 5, 3, 3); building(L0 - 20, 12, Math.PI, 5, 3, 2);
  hills(L0, 0, 18, 1400);
  // studio entrance on the near side (x = L0+5, faces -z toward the road)
  const studio = tbox(8, 4.2, 0.4, toon("studioW", { color: "#c0503a" }), [2, 2]); at(studio, L0 + 5, 2.1, 5.2);
  const door = tbox(1.2, 2.2, 0.06, toon("sdoor", { color: "#2a2632" }), [1, 1]); at(door, L0 + 5, 1.1, 4.98);
  flatSign("studioS", "RECORDING STUDIO", "#241726", "#ffe066", 3.6, 0.6, 640, 106, "bold 60px Georgia, serif", L0 + 5, 2.75, 4.96, Math.PI);
  // red double-decker bus (moves along x)
  const bus = new THREE.Group(); scene.add(bus);
  const red = toon("busRed", { color: "#d8322a" }), glass = toon("busGl", { color: "#2a3448" }), cream = toon("busCr", { color: "#f4ead0" });
  const bb = tbox(9, 3.9, 2.5, red, [2, 2], bus); bb.position.y = 2.35;
  for (const y of [1.9, 3.5]) for (let i = 0; i < 5; i++) { const w = tbox(1.3, 0.8, 0.04, glass, [1, 1], bus); w.position.set(-3.4 + i * 1.7, y, 1.27); }
  const band = tbox(9.04, 0.25, 2.54, cream, [2, 2], bus); band.position.y = 2.75;
  for (const x of [-2.9, 2.9]) for (const z of [-1.1, 1.1]) { const wh = cyl(0.5, 0.5, 0.3, toon("tyre", { color: "#1d1a22" }), 14, bus); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.5, z); }
  const lamps = []; for (const x of [-14, -2, 10]) { const p = cyl(0.07, 0.09, 4, toon("lpole", { color: "#2a2e2a" }), 8); at(p, L0 + x, 2, 1.4); const h = sph(0.26, unlit("lglow", { color: "#ffe6a8" }), scene, 10); at(h, L0 + x, 4.1, 1.4); }

  // ================= STUDIO (x=2000) =================
  room(S0, 0, 9, 9, 3.4, toon("foamW", { map: foam }), toon("stF", { map: P.carpet() }));
  // control-room window in the back wall area: frame + console behind (control room z < -2.4)
  const part = toon("part", { color: "#3a2f52" });
  for (const [x, w] of [[-3.15, 2.7], [3.15, 2.7]]) { const pw = tbox(w, 3.4, 0.25, part, [2, 2]); at(pw, S0 + x, 1.7, -2.4); pw.castShadow = false; }
  const sill = tbox(3.6, 1.0, 0.25, part, [2, 2]); at(sill, S0, 0.5, -2.4);
  const lintel = tbox(3.6, 0.8, 0.25, part, [2, 2]); at(lintel, S0, 3.0, -2.4);
  const console1 = tbox(3.0, 0.9, 0.8, toon("cons", { color: "#2a2632" }), [1, 1]); at(console1, S0, 0.45, -3.2);
  const ctop = tbox(3.0, 0.06, 0.8, toon("ctop", { map: stripes("ctop", "#4a4458", "#5a5468", 24) }), [1, 1]); at(ctop, S0, 0.93, -3.2);
  for (let i = 0; i < 16; i++) { const k = sph(0.035, unlit("knob" + (i % 3), { color: ["#ff5a4a", "#ffe066", "#9be36a"][i % 3] }), scene, 6); at(k, S0 - 1.2 + (i % 8) * 0.34, 0.98, -3.0 - Math.floor(i / 8) * 0.25); }
  // tape machine with two reels (control room, right)
  const tape = tbox(1.0, 1.4, 0.5, toon("tapeM", { color: "#8a8a9a" }), [1, 1]); at(tape, S0 + 1.15, 1.6, -4.1);
  const reels = [-0.25, 0.25].map((dx) => { const g = new THREE.Group(); g.position.set(S0 + 1.15 + dx, 2.0, -3.82); scene.add(g); const r = cyl(0.2, 0.2, 0.04, toon("reel", { color: "#d8d8e0" }), 16, g); r.rotation.x = Math.PI / 2; for (let k = 0; k < 3; k++) { const s = tbox(0.04, 0.34, 0.05, toon("spoke", { color: "#5a5a6a" }), [1, 1], g); s.rotation.z = (k * Math.PI) / 3; } return g; });
  // mic stand in the booth
  const micBase = cyl(0.22, 0.25, 0.05, toon("micB", { color: "#2a2632" }), 14); at(micBase, S0 + 0.02, 0.03, 0.45);
  const micPole = cyl(0.025, 0.025, 1.6, toon("micB", { color: "#2a2632" }), 8); at(micPole, S0 + 0.02, 0.8, 0.45);
  const mic = sph(0.09, toon("mic", { color: "#b8bcc4" }), scene, 10); at(mic, S0 + 0.02, 1.62, 0.45); mic.scale.y = 1.4;
  // wall clock on the left wall of the booth, facing +x... keep it on the partition above the window (faces +z)
  const clock = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40), unlit("clockF", { map: clockFace })); clock.userData.kind = "world"; at(clock, S0 - 2.6, 2.3, -2.252); scene.add(clock);
  const rim = cyl(0.68, 0.68, 0.08, toon("rim", { color: "#e2453c" }), 32); rim.rotation.x = Math.PI / 2; at(rim, S0 - 2.6, 2.3, -2.305);
  const handM = unlit("hand", { color: "#241726" });
  const mkHand = (len, w, z) => { const g = new THREE.Group(); g.position.set(S0 - 2.6, 2.3, -2.24 + z); scene.add(g); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), handM); m.position.y = len / 2 - 0.05; g.add(m); return g; };
  const hourH = mkHand(0.36, 0.07, 0.005), minH = mkHand(0.52, 0.045, 0.01);
  // red "last ten minutes" wedge on the clock
  const wedge = new THREE.Mesh(new THREE.CircleGeometry(0.56, 24, Math.PI / 2, Math.PI / 3), unlit("wedge", { color: "#ff5a4a", transparent: true }));
  wedge.material.opacity = 0.75; wedge.userData.kind = "soft"; at(wedge, S0 - 2.6, 2.3, -2.246); scene.add(wedge);
  const onAir = tbox(0.9, 0.3, 0.06, unlit("onair", { color: "#ff3a3a" }), [1, 1]); at(onAir, S0 + 1.9, 2.7, -2.25);
  flatSign("onairS", "ON AIR", "#ff3a3a", "#ffffff", 0.86, 0.26, 256, 76, "bold 52px Georgia, serif", S0 + 1.9, 2.7, -2.215);

  // ================= RECORD SHOP (x=3000) =================
  room(R0, 0, 9, 9, 3.2, toon("shopW", { color: "#f0d8a0" }), toon("shopF", { map: stripes("shopf", "#e8e0d0", "#2a2632", 8) }));
  const shelf = tbox(8.4, 2.6, 0.2, toon("shelfR", { map: shelfTex }), [2.8, 2.6]); at(shelf, R0, 1.5, -4.25);
  for (const [x, z] of [[-2.2, -1.2], [2.2, -1.2], [-2.2, 1.2]]) { const bin = tbox(1.8, 0.8, 0.8, toon("bin", { map: P.wood("bn", "#8a5a34") }), [1, 1]); at(bin, R0 + x, 0.4, z); const rec = tbox(1.7, 0.3, 0.7, toon("sleeves", { map: sleeves }), [1.7, 0.3]); at(rec, R0 + x, 0.95, z); }
  const counter = tbox(2.4, 1.0, 0.8, toon("ctr", { color: "#c0503a" }), [1, 1]); at(counter, R0 + 2.4, 0.5, -2.4);
  const radio = tbox(0.7, 0.4, 0.3, toon("radioM", { map: radioFront }), [0.7, 0.4]); at(radio, R0 + 2.0, 1.2, -2.3);
  const ant = cyl(0.01, 0.01, 0.5, toon("ant", { color: "#2a2632" }), 4); at(ant, R0 + 2.25, 1.6, -2.3); ant.rotation.z = -0.4;
  flatSign("shopS", "RECORDS", "#241726", "#ffe066", 2.4, 0.5, 512, 106, "bold 70px Georgia, serif", R0, 2.9, -4.12);

  // ================= DANCE CLUB (x=4000) =================
  room(C0, 0, 12, 12, 3.6, toon("clubW", { color: "#2a2040" }), toon("clubBase", { color: "#1d1a22" }));
  const TILES = [], tileCols = ["#ff5a8a", "#ffe066", "#7ad0ff", "#9be36a", "#b05ad0", "#ff8a3a"];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 1.1), new THREE.MeshBasicMaterial({ color: "#1d1a22" }));
    m.userData.kind = "world"; m.receiveShadow = true; at(m, C0 - 3.6 + i * 1.2, 0.02, -3.6 + j * 1.2); scene.add(m); TILES.push({ m, i, j });
  }
  const ball = new THREE.Group(); ball.position.set(C0, 3.0, -0.6); scene.add(ball);
  const ballS = sph(0.42, toon("ballM", { map: P.ctex("mirror", 128, 128, (g, r, W, H) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = P.jit(r, "#c8d0e0", 0.25); g.fillRect(x * 16, y * 16, 15, 15); } }), emissive: 0x333344 }), ball, 16);
  const str = cyl(0.01, 0.01, 0.4, toon("str", { color: "#888" }), 4, ball); str.position.y = 0.6;
  const spots = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; const s = sph(0.16, new THREE.MeshBasicMaterial({ color: tileCols[i % 6] }), scene, 8); at(s, C0 + Math.cos(a) * 5.6, 3.2, -0.6 + Math.sin(a) * 5.6); spots.push(s); }
  const dj = tbox(2.2, 1.0, 0.7, toon("dj", { color: "#3a3046" }), [1, 1]); at(dj, C0, 0.5, -5.2);
  for (const s of [-1, 1]) { const sp = tbox(0.8, 1.8, 0.6, toon("spk2", { color: "#15121c" }), [1, 1]); at(sp, C0 + s * 2.2, 0.9, -5.4); for (const y of [0.6, 1.3]) { const c = cyl(0.25, 0.25, 0.04, toon("cone2", { color: "#4a4458" }), 14); c.rotation.x = Math.PI / 2; at(c, C0 + s * 2.2, y, -5.08); } }

  // ================= CHART STAIRS (x=5000, night) =================
  const floor = tbox(80, 1, 80, toon("stageF", { color: "#2a2650" }), [4, 4]); at(floor, T0, -0.5, -4); floor.castShadow = false;
  const stepCols = ["#5a4ab0", "#4a6ad0"];
  for (let i = 0; i < 10; i++) {
    const top = 0.45 * (i + 1), z = -i * 1.3, gold = i === 9;
    const s = tbox(3.2, top, 1.3, toon(gold ? "stepG" : "step" + (i % 2), { color: gold ? "#f2c23a" : stepCols[i % 2] }), [2, 2]); at(s, T0, top / 2, z);
    const n = 10 - i;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.36), unlit("plate" + n, { map: P.signTex("pl" + n, "#" + n, gold ? "#b8262e" : "#fbf3de", gold ? "#fff6d0" : "#241726", 256, 92, "bold 64px Georgia, serif") }));
    plate.userData.kind = "world"; at(plate, T0, 0.45 * i + 0.225, z + 0.66); scene.add(plate);
  }
  const poleM = toon("pole", { color: "#2a2e2a" });
  const bp = cyl(0.08, 0.08, 2.6, poleM, 8); at(bp, T0, 5.6, -12.5);
  const board = tbox(2.8, 1.3, 0.14, toon("board", { color: "#b8262e" }), [2, 2]); at(board, T0, 6.9, -12.5);
  const signUK = flatSign("bUK", "BRITAIN", "#f2c23a", "#241726", 2.5, 1.0, 512, 200, "bold 120px Georgia, serif", T0, 6.9, -12.42);
  const signUS = flatSign("bUS", "AMERICA", "#7ad0ff", "#241726", 2.5, 1.0, 512, 200, "bold 120px Georgia, serif", T0, 6.9, -12.41);
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const l = sph(0.22, unlit("slamp" + (i % 2), { color: i % 2 ? "#ffe066" : "#ff8ac0" }), scene, 10); at(l, T0 + s * 3.0, 0.45 * (i * 1.4 + 1) + 0.6, -i * 1.3 * 1.4); }
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const l = sph(0.5, unlit("far" + (i % 3), { color: ["#ff8ac0", "#7ad0ff", "#ffe066"][i % 3] }), scene, 8); at(l, T0 + Math.cos(a) * 30, 6 + (i % 3) * 3, -6 + Math.sin(a) * 30); }
  // record pile (stacks of discs, grows with st.pile 0..1) in front of the stairs, left
  const pile = new THREE.Group(); pile.position.set(T0 - 2.6, 0, 2.6); scene.add(pile);
  const discM = toon("disc", { color: "#1d1a22" }), labM = [toon("lab0", { color: "#ffb21a" }), toon("lab1", { color: "#e2453c" })];
  const discs = [];
  for (let s = 0; s < 7; s++) { const a = (s / 7) * Math.PI * 2, rr = s === 0 ? 0 : 0.62; const n = s === 0 ? 26 : 14 + (s % 3) * 3;
    for (let k = 0; k < n; k++) { const g = new THREE.Group(); g.position.set(Math.cos(a) * rr + (R() - 0.5) * 0.04, 0.03 + k * 0.05, Math.sin(a) * rr + (R() - 0.5) * 0.04); pile.add(g);
      const d = cyl(0.3, 0.3, 0.035, discM, 20, g); const l = cyl(0.11, 0.11, 0.04, labM[k % 2], 12, g); l.userData.kind = "world"; discs.push({ g, k, n }); } }

  return {
    update(st, f) {
      // bottles: fall 0..1 tumbles the pyramid
      const fall = st.fall ?? 0;
      for (const b of BOT) {
        const t = Math.max(0, Math.min(1, fall * 1.4 - (2 - Math.floor(b.i / 3) * 1) * 0.12));
        const drop = b.home[1] - 0.815;
        b.g.position.set(b.home[0] + b.dir * (0.25 + b.i * 0.05) * t, b.home[1] - drop * Math.min(1, t * 1.3) + 0.25 * Math.sin(Math.PI * Math.min(1, t)) * (b.i > 2 ? 1 : 0.2), b.home[2] + 0.18 * t * ((b.i % 2) - 0.5));
        b.g.rotation.set(0, 0, -b.dir * 1.45 * t);
        if (b.i === 5 && st.top !== undefined) b.g.position.y += (1 - st.top) * 0.6;
      }
      // bus drives past
      bus.position.set(L0 - 40 + (st.bus ?? 0) * 70, 0, -3.5);
      // clock: minutes elapsed in the 3-hour session (0..180)
      const m = st.clock ?? 0;
      minH.rotation.z = -(m / 60) * Math.PI * 2; hourH.rotation.z = -((2 + m / 60) / 12) * Math.PI * 2;
      wedge.visible = (st.wedge ?? 0) > 0; wedge.material.opacity = 0.75 * (st.wedge ?? 0);
      for (const r of reels) r.rotation.z = -(st.reel ?? 0);
      // club lights
      const on = st.club ?? 0;
      for (const t of TILES) { const k = (t.i + t.j + Math.floor(f / 6)) % 6, lit = on > 0 && ((t.i * 3 + t.j * 5 + Math.floor(f / 6)) % 3 !== 0); t.m.material.color.set(lit ? tileCols[k] : "#1d1a22"); if (lit && on < 1) t.m.material.color.lerp(new THREE.Color("#1d1a22"), 1 - on); }
      ball.rotation.y = f * 0.03;
      spots.forEach((s, i) => { s.visible = on > 0.5 && (Math.floor(f / 5) + i) % 2 === 0; });
      // chart board: 0 = Britain, 1 = America
      const us = (st.board ?? 0) > 0.5; signUK.visible = !us; signUS.visible = us;
      // record pile grows
      const p = st.pile ?? 0; pile.visible = p > 0.005;
      for (const d of discs) d.g.visible = d.k < p * d.n;
    },
  };
}
