// RECENTLY DELETED (Part 4, finale): Part 3's sets + the Cleaner (giant rolling bin, one blue eye, lid = mouth), your bedroom as a window in the Folder's sky,
// the phone lying on the bed, selfie / restore / photo-of-you screens.
// Part 3 notes: Part 2's set + new phone screens (restore, camera roll with holes) + the Folder (x = FX). Built on Part 1's set: your night bedroom (origin) with a lamp, a shoe, homework, a bike and the bed that can
// "delete" (flat grey squares, then pop), plus a big invented phone (set "p", shown only in insert shots).
// The phone and its app are our own design: no real OS, no logos.
export const PH = [-0.35, 1.15, -0.2];
export const FX = 1000; // phone centre (screen faces +z)
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph } = api;
  const col = (c) => toon("c" + c, { color: c });
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const R = new THREE.Group(); scene.add(R);
  const bx = (w, h, d, m, x, y, z, tile = [1, 1], par = R) => { const b = tbox(w, h, d, m, tile, par); b.position.set(x, y, z); return b; };
  const pl = (w, h, m, x, y, z, par = R) => { const o = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), par); o.castShadow = false; o.position.set(x, y, z); return o; };
  // ---------- room ----------
  const wall = toon("rWall", { map: P.ctex("rWall", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#4a4f9a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#555aa8"; for (let x = 0; x < W2; x += 64) g.fillRect(x, 0, 30, H2); }) });
  const night = P.ctex("rNight", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#18224a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#fff6c8"; for (let i = 0; i < 40; i++) g.fillRect(r() * W2, r() * H2 * 0.7, 3, 3); g.beginPath(); g.arc(190, 60, 26, 0, 7); g.fill(); g.fillStyle = "#18224a"; g.beginPath(); g.arc(178, 52, 24, 0, 7); g.fill(); g.fillStyle = "#0d1230"; for (let x = 0; x < W2; x += 40) { const h = 40 + r() * 60; g.fillRect(x, H2 - h, 36, h); } g.fillStyle = "#ffd87a"; for (let i = 0; i < 14; i++) g.fillRect(r() * W2, H2 - r() * 50, 5, 6); }, { repeat: false });
  const blanket = toon("rBlk", { map: P.ctex("rBlk", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#2f6ad8"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#2858b8"; for (let y = 0; y < H2; y += 64) g.fillRect(0, y, W2, 24); g.fillStyle = "#f4f1ea"; for (let x = 0; x < W2; x += 64) g.fillRect(x + 28, 0, 6, H2); }) });
  bx(8, 0.2, 9, toon("rFloor", { map: P.parquet() }), 0, -0.1, 0, [3, 3]).castShadow = false;
  bx(8, 3.4, 0.2, wall, 0, 1.7, -3.2, [2, 2]); for (const s of [-1, 1]) bx(0.2, 3.4, 9, wall, s * 3.2, 1.7, 0, [2, 2]);
  bx(8, 0.2, 9, toon("rCeil", { color: "#e4e0f2" }), 0, 3.45, 0).castShadow = false;
  pl(1.3, 1.1, unlit("rNightM", { map: night }), 1.4, 1.95, -3.09); const fr = col("#f4f1ea");
  for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0], [0.06, 1.2, 0, 0]]) bx(w, h, 0.08, fr, 1.4 + x, 1.95 + y, -3.06);
  const rw = toon("rWood", { map: P.wood("rWood", "#9a6a3e") });
  // rug
  bx(2.6, 0.02, 1.8, toon("rRug", { map: P.ctex("rRug", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#c0508a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#d8689e"; for (let y = 8; y < H2; y += 40) g.fillRect(0, y, W2, 14); }) }), -0.6, 0.06, -0.4).castShadow = false;
  // bed (can flicker)
  const bed = new THREE.Group(); R.add(bed);
  bx(2.2, 0.32, 1.9, rw, -1.45, 0.16, -2.15, [1, 1], bed); bx(2.1, 0.2, 1.8, blanket, -1.45, 0.42, -2.15, [1, 1], bed); bx(2.2, 1.0, 0.1, rw, -1.45, 0.6, -3.08, [1, 1], bed);
  bx(0.7, 0.16, 0.4, col("#f4f1ea"), -1.9, 0.6, -2.75, [1, 1], bed); bx(0.7, 0.16, 0.4, col("#f4f1ea"), -0.95, 0.6, -2.75, [1, 1], bed);
  // bedside table + the lamp (the first thing you delete)
  bx(0.6, 0.6, 0.5, rw, 0.05, 0.3, -2.75); bx(0.5, 0.04, 0.1, col("#5a3a22"), 0.05, 0.42, -2.49);
  const lamp = new THREE.Group(); R.add(lamp); lamp.position.set(0.05, 0.6, -2.78);
  cyl(0.13, 0.16, 0.05, col("#e86a4a"), 14, lamp).position.y = 0.025; cyl(0.025, 0.025, 0.42, col("#e86a4a"), 8, lamp).position.y = 0.26;
  const shadeM = unlit("rShade", { color: "#ffd88a" }); cyl(0.13, 0.26, 0.28, shadeM, 16, lamp).position.y = 0.58;
  const glow = pl(1.4, 1.4, unlit("rGlow", { map: P.ctex("rGlow", 128, 128, (g, r, W2, H2) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,220,140,0.55)"); gr.addColorStop(1, "rgba(255,220,140,0)"); g.fillStyle = gr; g.fillRect(0, 0, W2, H2); }, { repeat: false }), transparent: true, depthWrite: false }), 0.05, 1.18, -3.05);
  glow.userData.kind = "soft";
  // desk + homework pile
  bx(1.6, 0.08, 0.75, rw, 1.7, 0.78, -2.7); for (const x of [1.0, 2.4]) bx(0.08, 0.78, 0.65, rw, x, 0.39, -2.7);
  bx(0.9, 0.56, 0.06, col("#1c1630"), 2.0, 1.15, -2.95); bx(0.82, 0.48, 0.02, col("#3a3f8a"), 2.0, 1.15, -2.915);
  const hw = new THREE.Group(); R.add(hw); hw.position.set(1.35, 0.82, -2.55);
  const paperM = toon("rPaper", { map: P.ctex("rPaper", 128, 128, (g, r, W2, H2) => { g.fillStyle = "#f8f6ee"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#9ab4e0"; for (let y = 14; y < H2; y += 14) g.fillRect(0, y, W2, 2); g.fillStyle = "#e05a4a"; g.fillRect(18, 0, 2, H2); }) });
  for (let i = 0; i < 7; i++) { const s = bx(0.42, 0.018, 0.3, paperM, 0.02 * Math.sin(i * 2.1), 0.012 + i * 0.02, 0.015 * Math.cos(i * 1.7), [1, 1], hw); s.rotation.y = 0.12 * Math.sin(i * 3.3); }
  // the left shoe, on the rug next to the bed
  const shoe = new THREE.Group(); R.add(shoe); shoe.position.set(-0.45, 0.07, -0.75); shoe.rotation.y = 0.5;
  bx(0.14, 0.06, 0.32, col("#f4f1ea"), 0, 0.03, 0, [1, 1], shoe); bx(0.13, 0.1, 0.18, col("#f4f1ea"), 0, 0.1, 0.06, [1, 1], shoe); bx(0.15, 0.03, 0.33, col("#3b82f6"), 0, 0.015, 0, [1, 1], shoe);
  // bike against the right wall
  const bike = new THREE.Group(); R.add(bike); bike.position.set(2.85, 0, -0.4); bike.rotation.y = -Math.PI / 2;
  const tyre = col("#1c1630"), frameM = col("#e8344a");
  for (const x of [-0.5, 0.5]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 8, 28), tyre); t.position.set(x, 0.34, 0); add(t, bike); cyl(0.04, 0.04, 0.05, col("#c8c8d0"), 8, bike).position.set(x, 0.34, 0); }
  for (const [x, y, l, a] of [[-0.22, 0.48, 0.66, 1.0], [0.18, 0.5, 0.55, -0.9], [0, 0.66, 0.6, 0.0]]) { const b = bx(l, 0.05, 0.05, frameM, x, y, 0, [1, 1], bike); b.rotation.z = a * 0.6; }
  bx(0.22, 0.05, 0.1, tyre, -0.25, 0.8, 0, [1, 1], bike); bx(0.05, 0.05, 0.4, tyre, 0.42, 0.9, 0, [1, 1], bike);
  // posters (generic)
  for (const [x, y, c] of [[-0.4, 2.3, "#e86a4a"], [2.6, 2.3, "#f0c04a"]]) { bx(0.6, 0.8, 0.04, col(c), x, y, -3.08); bx(0.44, 0.3, 0.02, col("#fff6dc"), x, y + 0.1, -3.05); }

  // ---------- the delete effect: an object turns into flat grey squares, then pops ----------
  const greyA = col("#9a9aa2"), greyB = col("#c8c8d2"), cubeG = new THREE.BoxGeometry(1, 1, 1);
  const vanish = (obj, cx, cy, cz, w, h, d, n = 4, sd = 1) => {
    const G = new THREE.Group(); R.add(G); G.position.set(cx, cy, cz); const cubes = [];
    let s = sd * 977; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const nx = Math.max(1, Math.round(n * w / Math.max(w, h))), ny = Math.max(1, Math.round(n * h / Math.max(w, h))), nz = Math.max(1, Math.round(n * d / Math.max(w, h)));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) {
      const m = add(new THREE.Mesh(cubeG, (i + j + k) % 2 ? greyA : greyB), G); const sz = [w / nx, h / ny, d / nz];
      Object.assign(m.userData, { p: [(i + 0.5) / nx * w - w / 2, (j + 0.5) / ny * h - h / 2, (k + 0.5) / nz * d - d / 2], sz, th: rnd() * 0.8, dir: [rnd() - 0.5, rnd() * 0.6, rnd() - 0.5] });
      cubes.push(m);
    }
    return (v) => { // v: 0 = whole, ~0.4 = all squares, 1 = gone. Negative = flicker strength (squares come and go, object stays)
      if (v < 0) { obj.visible = true; const a = -v; cubes.forEach((c) => { c.visible = c.userData.th < a; const z = 1.04; c.scale.set(c.userData.sz[0] * z, c.userData.sz[1] * z, c.userData.sz[2] * z); c.position.set(...c.userData.p); }); return; }
      obj.visible = v < 0.4; const appear = Math.min(1, v / 0.38), out = Math.max(0, (v - 0.55) / 0.45);
      cubes.forEach((c) => { const u = c.userData; c.visible = v > 0 && u.th < appear && out < 1; const z = 1.04 * (1 - out) * (1 - out);
        c.scale.set(u.sz[0] * z, u.sz[1] * z, u.sz[2] * z); c.position.set(u.p[0] + u.dir[0] * out * 0.5, u.p[1] + u.dir[1] * out * 0.5, u.p[2] + u.dir[2] * out * 0.5); });
    };
  };
  const vLamp = vanish(lamp, 0.05, 1.0, -2.78, 0.5, 0.8, 0.5, 6, 1);
  const vShoe = vanish(shoe, -0.45, 0.13, -0.75, 0.3, 0.2, 0.36, 4, 2);
  const vHw = vanish(hw, 1.35, 0.9, -2.55, 0.45, 0.16, 0.34, 5, 3);
  const vBike = vanish(bike, 2.85, 0.55, -0.4, 0.2, 1.0, 1.4, 6, 4);
  const vBed = vanish(bed, -1.45, 0.45, -2.15, 2.2, 0.9, 1.9, 6, 5);


  // the empty pizza box on the bed (Part 2: photographed and deleted instead of you)
  const pz = new THREE.Group(); R.add(pz); pz.position.set(-1.35, 0.53, -1.6); pz.rotation.y = 0.25;
  const pzM = toon("rPz", { map: P.ctex("rPz", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#e8c48a"; g.fillRect(0, 0, W2, H2); g.lineWidth = 8; g.strokeStyle = "#a8783a"; g.strokeRect(10, 10, W2 - 20, H2 - 20); g.fillStyle = "#d8344a"; g.beginPath(); g.arc(128, 128, 56, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = `52px ${FONT}`; g.textAlign = "center"; g.fillText("PIZZA", 128, 146); }) });
  bx(0.5, 0.06, 0.5, pzM, 0, 0.03, 0, [1, 1], pz);
  const vPz = vanish(pz, -1.35, 0.56, -1.6, 0.5, 0.08, 0.5, 6, 6);

  // ---------- the phone (insert set: floats in front of the bed, screen faces +z) ----------
  const Ph = new THREE.Group(); R.add(Ph); Ph.position.set(...PH);
  const PW = 0.36, PHh = 0.72;
  { const b = tbox(PW + 0.03, PHh + 0.03, 0.035, col("#1c1630"), [1, 1], Ph); b.position.z = -0.02; }
  const sc = (key, fn) => { const m = pl(PW - 0.02, PHh - 0.03, unlit(key, { map: P.ctex(key, 400, 800, fn, { repeat: false }) }), 0, 0, 0.0, Ph); m.visible = false; return m; };
  const ink = "#1c1630";
  const rr = (g, x, y, w, h, r, fill, lw = 0, st = ink) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.stroke(); } };
  // little drawings used as photos
  const D = {
    lamp: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#3a3f8a"; g.fillRect(-100, -100, 200, 200); g.fillStyle = "rgba(255,220,140,0.45)"; g.beginPath(); g.arc(0, -30, 80, 0, 7); g.fill(); g.fillStyle = "#e86a4a"; g.fillRect(-6, -10, 12, 80); g.fillRect(-36, 66, 72, 14); g.fillStyle = "#ffd88a"; g.beginPath(); g.moveTo(-30, -70); g.lineTo(30, -70); g.lineTo(52, -10); g.lineTo(-52, -10); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke(); g.restore(); },
    shoe: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#c0508a"; g.fillRect(-100, -100, 200, 200); g.lineWidth = 7; g.strokeStyle = ink; g.fillStyle = "#f4f1ea"; g.beginPath(); g.moveTo(-70, 40); g.lineTo(-60, -20); g.lineTo(-10, -20); g.lineTo(10, 10); g.lineTo(70, 20); g.lineTo(76, 46); g.lineTo(-70, 46); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#3b82f6"; g.fillRect(-72, 40, 150, 14); g.restore(); },
    hw: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#9a6a3e"; g.fillRect(-100, -100, 200, 200); g.rotate(-0.08); g.fillStyle = "#f8f6ee"; g.fillRect(-64, -80, 128, 160); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(-64, -80, 128, 160); g.fillStyle = "#9ab4e0"; for (let yy = -56; yy < 76; yy += 18) g.fillRect(-56, yy, 112, 3); g.fillStyle = ink; g.font = `30px ${FONT}`; g.textAlign = "center"; g.fillText("2x+7=?", 0, -40); g.fillStyle = "#e05a4a"; g.font = `44px ${FONT}`; g.fillText("F", 40, 60); g.restore(); },
    bike: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#4a4f9a"; g.fillRect(-100, -100, 200, 200); g.lineWidth = 10; g.strokeStyle = ink; for (const xx of [-48, 48]) { g.beginPath(); g.arc(xx, 30, 34, 0, 7); g.stroke(); } g.strokeStyle = "#e8344a"; g.beginPath(); g.moveTo(-48, 30); g.lineTo(-10, -20); g.lineTo(40, -20); g.lineTo(48, 30); g.moveTo(-10, -20); g.lineTo(0, 30); g.stroke(); g.restore(); },
    bed: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#4a4f9a"; g.fillRect(-100, -100, 200, 200); g.lineWidth = 7; g.strokeStyle = ink; g.fillStyle = "#9a6a3e"; g.fillRect(-86, -40, 20, 100); g.strokeRect(-86, -40, 20, 100); g.fillStyle = "#2f6ad8"; g.fillRect(-66, 0, 156, 44); g.strokeRect(-66, 0, 156, 44); g.fillStyle = "#f4f1ea"; g.fillRect(-60, -18, 50, 22); g.strokeRect(-60, -18, 50, 22); g.restore(); },
    you: (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#ffd88a"; g.fillRect(-100, -100, 200, 200); g.lineWidth = 7; g.strokeStyle = ink; g.fillStyle = "#3b82f6"; g.beginPath(); g.ellipse(0, 100, 74, 70, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = "#e8b48a"; g.beginPath(); g.ellipse(0, -14, 52, 60, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#5a3a22"; g.beginPath(); g.ellipse(0, -52, 54, 28, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = ink; for (const xx of [-18, 18]) { g.beginPath(); g.arc(xx, -12, 6, 0, 7); g.fill(); } g.lineWidth = 5; g.beginPath(); g.arc(0, 10, 18, 0.2, Math.PI - 0.2); g.stroke(); g.restore(); },
  };
  D.pizza = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#2f6ad8"; g.fillRect(-100, -100, 200, 200); g.lineWidth = 7; g.strokeStyle = ink; g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(-80, 10); g.lineTo(60, -20); g.lineTo(90, 30); g.lineTo(-50, 62); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#d8344a"; g.beginPath(); g.ellipse(18, 20, 26, 14, -0.2, 0, 7); g.fill(); g.restore(); };
  D.hug = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#8ad0f0"; g.fillRect(-100, -100, 200, 200); g.fillStyle = "#f0e0a0"; g.fillRect(-100, 50, 200, 50); g.lineWidth = 6; g.strokeStyle = ink;
    const kid = (cx, body, hair, bun) => { g.fillStyle = body; g.beginPath(); g.ellipse(cx, 100, 46, 62, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = "#e8b48a"; if (bun) g.fillStyle = "#c98e62"; g.beginPath(); g.ellipse(cx, -8, 34, 40, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = hair; g.beginPath(); g.ellipse(cx, -34, 36, 18, 0, Math.PI, 0); g.fill(); g.stroke(); if (bun) { g.beginPath(); g.arc(cx, -58, 15, 0, 7); g.fill(); g.stroke(); }
      g.fillStyle = ink; for (const xx of [-12, 12]) { g.beginPath(); g.arc(cx + xx, -10, 4, Math.PI, 0); g.lineWidth = 4; g.stroke(); } g.fillStyle = "#7a2a3a"; g.beginPath(); g.arc(cx, 10, 13, 0, Math.PI); g.fill(); g.lineWidth = 6; };
    kid(-36, "#3b82f6", "#5a3a22", false); kid(38, "#ec4899", "#1a1a1e", true);
    g.strokeStyle = "#ec4899"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(14, 60); g.quadraticCurveTo(-30, 40, -70, 58); g.stroke(); g.lineWidth = 6; g.strokeStyle = ink; g.restore(); };
  const head = (g, title, bg = "#ffffff") => { g.fillStyle = bg; g.fillRect(0, 0, 400, 800); g.fillStyle = ink; g.font = `22px ${FONT}`; g.textAlign = "left"; g.fillText("23:41", 26, 40); g.textAlign = "right"; g.fillText("▮▮▮", 374, 40); g.textAlign = "left"; g.font = `40px ${FONT}`; g.fillText(title, 26, 104); };
  const photoScreen = (kind) => (g) => { head(g, "PHOTOS"); D[kind](g, 200, 360, 1.7); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(30, 190, 340, 340);
    rr(g, 0, 650, 400, 150, 0, "#f2f0f8"); g.fillStyle = "#e8344a"; rr(g, 152, 668, 96, 96, 24, "#e8344a", 5); g.fillStyle = "#fff"; g.fillRect(180, 698, 40, 50); g.fillRect(172, 690, 56, 8); g.fillRect(190, 682, 20, 8); g.fillStyle = "#e8344a"; for (const xx of [188, 198, 208]) g.fillRect(xx, 706, 4, 36); };
  const gone = (g) => { head(g, "PHOTOS"); rr(g, 30, 190, 340, 340, 10, "#e4e2ec"); g.fillStyle = "#9a9aa2"; g.font = `52px ${FONT}`; g.textAlign = "center"; g.fillText("DELETED", 200, 375); };
  const scr = {
    lamp: sc("sLamp", photoScreen("lamp")), shoe: sc("sShoe", photoScreen("shoe")), hw: sc("sHw", photoScreen("hw")), gone: sc("sGone", gone),
    full: sc("sFull", (g) => { head(g, "PHOTOS"); rr(g, 20, 230, 360, 300, 30, "#e8344a", 8); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `64px ${FONT}`; g.fillText("STORAGE", 200, 340); g.fillText("FULL", 200, 415); g.font = `28px ${FONT}`; g.fillText("100% USED", 200, 480); }),
    auto: sc("sAuto", (g) => { head(g, "PHOTOS", "#2a1030"); g.fillStyle = "#ff5a6a"; g.textAlign = "center"; g.font = `46px ${FONT}`; g.fillText("AUTO-DELETE", 200, 300); g.fillText("ON", 200, 356); g.fillStyle = "#fff"; g.font = `28px ${FONT}`; g.fillText("making space...", 200, 430);
      rr(g, 70, 600, 260, 100, 30, "#ffffff", 6, "#ff5a6a"); g.fillStyle = "#e8344a"; g.font = `50px ${FONT}`; g.fillText("CANCEL", 200, 668); }),
    nocancel: sc("sNo", (g) => { head(g, "PHOTOS", "#2a1030"); g.fillStyle = "#ff5a6a"; g.textAlign = "center"; g.font = `46px ${FONT}`; g.fillText("AUTO-DELETE", 200, 300); g.fillText("ON", 200, 356); g.fillStyle = "#fff"; g.font = `28px ${FONT}`; g.fillText("making space...", 200, 430); }),
    cam: sc("sCam", (g) => { g.fillStyle = "#111"; g.fillRect(0, 0, 400, 800); D.pizza(g, 200, 380, 1.85); g.strokeStyle = "#ffe066"; g.lineWidth = 5; for (const [x, y, dx, dy] of [[40, 220, 1, 1], [360, 220, -1, 1], [40, 540, 1, -1], [360, 540, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 40, y); g.lineTo(x, y); g.lineTo(x, y + dy * 40); g.stroke(); }
      g.fillStyle = "#fff"; g.font = `30px ${FONT}`; g.textAlign = "center"; g.fillText("CAMERA", 200, 70); g.beginPath(); g.arc(200, 700, 50, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = "#111"; g.beginPath(); g.arc(200, 700, 40, 0, 7); g.stroke(); }),
    queue: sc("sQueue", (g) => { head(g, "DELETE NEXT", "#2a1030"); g.fillStyle = "#ff5a6a"; g.font = `40px ${FONT}`; g.fillText("DELETE NEXT", 26, 104); g.fillStyle = "#ffffff"; g.font = `24px ${FONT}`; g.textAlign = "left"; for (let i = 0; i < 4; i++) g.fillText(String(i + 1), 18, 205 + i * 140); g.fillStyle = "#ff5a6a"; g.font = `26px ${FONT}`; g.fillText("◀ NEXT", 290, 205); }),
    albums: sc("sAlb", (g) => { head(g, "ALBUMS"); const rows = ["ALL PHOTOS", "FAVOURITES", "SCREENSHOTS", "RECENTLY DELETED"]; rows.forEach((t, i) => { rr(g, 20, 170 + i * 120, 360, 100, 20, i === 3 ? "#ffe066" : "#f2f0f8", 5); g.fillStyle = ink; g.font = `${i === 3 ? 30 : 32}px ${FONT}`; g.textAlign = "left"; g.fillText(t, 44, 232 + i * 120); }); g.fillStyle = "#9a9aa2"; g.font = `24px ${FONT}`; g.fillText("never opened", 44, 690); }),
    rdlamp: sc("sRdLamp", (g) => { head(g, "RECENTLY DELETED"); g.font = `30px ${FONT}`; D.lamp(g, 200, 360, 1.7); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(30, 190, 340, 340); g.fillStyle = "#9a9aa2"; g.textAlign = "center"; g.font = `30px ${FONT}`; g.fillText("29 DAYS LEFT", 200, 580); rr(g, 70, 640, 260, 100, 30, "#3b82f6", 6); g.fillStyle = "#fff"; g.font = `48px ${FONT}`; g.fillText("RESTORE", 200, 708); }),
    hug: sc("sHug", (g) => { head(g, "RECENTLY DELETED"); D.hug(g, 200, 400, 1.75); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(25, 225, 350, 350); g.fillStyle = "#9a9aa2"; g.textAlign = "center"; g.font = `30px ${FONT}`; g.fillText("1 DAY LEFT", 200, 640); }),
  };
  // Recently Deleted grid: a tall page that scrolls (texture offset)
  const rdTex = P.ctex("sRd", 400, 1600, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 400, 1600); head(g, "RECENTLY DELETED"); g.font = `40px ${FONT}`; g.fillStyle = ink; g.textAlign = "left"; g.fillText("RECENTLY DELETED", 26, 104);
    const items = [["lamp", "29 DAYS"], ["shoe", "29 DAYS"], ["hw", "29 DAYS"], ["pizza", "30 DAYS"], ["bike", "30 DAYS"], ["bed", "30 DAYS"]];
    items.forEach(([k, t], i) => { const cx = 105 + (i % 2) * 190, cy = 250 + Math.floor(i / 2) * 270; D[k](g, cx, cy, 0.8); g.lineWidth = 5; g.strokeStyle = ink; g.strokeRect(cx - 80, cy - 80, 160, 160); g.fillStyle = "#9a9aa2"; g.font = `26px ${FONT}`; g.textAlign = "center"; g.fillText(t, cx, cy + 115); });
    g.fillStyle = "#c8c8d2"; g.font = `24px ${FONT}`; g.textAlign = "center"; g.fillText("...", 200, 1080);
    D.hug(g, 200, 1300, 1.0); g.fillStyle = "rgba(255,255,255,0.55)"; g.fillRect(100, 1200, 200, 200); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(100, 1200, 200, 200); g.fillStyle = "#9a9aa2"; g.font = `26px ${FONT}`; g.fillText("1 DAY LEFT", 200, 1440); }, { repeat: false });
  rdTex.repeat.set(1, 0.5);
  const rd = pl(PW - 0.02, PHh - 0.03, unlit("sRdM", { map: rdTex }), 0, 0, 0.001, Ph); rd.visible = false;
  // delete-queue rows (move while you drag the pizza to the front)
  const rowTex = (key, kind, label) => P.ctex(key, 360, 120, (g) => { rr(g, 4, 4, 352, 112, 18, kind === "pizza" ? "#ffe066" : "#4a2050", 5, "#ff5a6a"); D[kind](g, 64, 60, 0.5); g.fillStyle = kind === "pizza" ? ink : "#ffffff"; g.font = `34px ${FONT}`; g.textAlign = "left"; g.fillText(label, 130, 72); }, { repeat: false });
  const RW = (PW - 0.02) * 0.82, RH = RW / 3;
  const rows = [["you", "YOU"], ["bike", "BIKE"], ["bed", "BED"], ["pizza", "PIZZA BOX"]].map(([k, l]) => { const m = pl(RW, RH, unlit("sRow" + k, { map: rowTex("sRow" + k, k, l), transparent: true }), 0, 0, 0.004, Ph); m.visible = false; m.userData.k = k; return m; });
  const rowY = (i) => (0.5 - (195 + i * 140) / 800) * 0.69;
  // spinner on the auto-delete screen
  const spin = new THREE.Group(); Ph.add(spin); spin.position.set(0, -0.1, 0.004);
  for (let i = 0; i < 8; i++) { const d = add(new THREE.Mesh(new THREE.CircleGeometry(0.009, 10), unlit("spd" + i, { color: i < 3 ? "#ff5a6a" : "#7a4a6a" })), spin); d.position.set(0.035 * Math.cos(i * Math.PI / 4), 0.035 * Math.sin(i * Math.PI / 4), 0); }
  // the scrolling strip: a header screen + a wide strip of photos that slides (texture offset)
  const stripBg = sc("sStripBg", (g) => { head(g, "DELETING...", "#2a1030"); g.fillStyle = "#ff5a6a"; g.font = `40px ${FONT}`; g.fillText("DELETING...", 26, 104); g.fillStyle = "#3a1a40"; g.fillRect(0, 200, 400, 420); g.fillStyle = "#ffffff"; g.font = `26px ${FONT}`; g.textAlign = "center"; g.fillText("choosing...", 200, 690); });
  const ORDER = ["lamp", "shoe", "hw", "bike", "bed", "you"];
  const stripTex = P.ctex("sStrip", 2400, 400, (g) => { g.fillStyle = "#3a1a40"; g.fillRect(0, 0, 2400, 400); ORDER.forEach((k, i) => { D[k](g, 200 + i * 400, 200, 1.6); g.lineWidth = 10; g.strokeStyle = "#ffffff"; g.strokeRect(i * 400 + 40, 40, 320, 320); }); }, { repeat: false });
  stripTex.repeat.set(1 / 6, 1);
  const strip = pl(PW - 0.02, (PW - 0.02), unlit("sStripM", { map: stripTex }), 0, 0.026, 0.003, Ph); strip.visible = false;
  const frameSel = pl(PW * 0.62, PW * 0.62, unlit("sSel", { map: P.ctex("sSel", 200, 200, (g) => { g.clearRect(0, 0, 200, 200); g.lineWidth = 14; g.strokeStyle = "#ff3a4a"; g.strokeRect(8, 8, 184, 184); }, { repeat: false }), transparent: true }), 0, 0.026, 0.005, Ph); frameSel.visible = false;

  // ===== Part 3 screens =====
  const HOLE = (g, cx, s) => { g.save(); g.translate(cx, 0); g.scale(s, s); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0, 100, 46, 62, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(0, -8, 36, 42, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -56, 16, 0, 7); g.fill();
    g.setLineDash([10, 8]); g.lineWidth = 5; g.strokeStyle = "#9a9aa2"; g.beginPath(); g.ellipse(0, -8, 36, 42, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(0, 100, 46, 62, 0, Math.PI, 0); g.stroke(); g.setLineDash([]); g.restore(); };
  const YKID = (g, cx) => { g.lineWidth = 6; g.strokeStyle = ink; g.fillStyle = "#3b82f6"; g.beginPath(); g.ellipse(cx, 100, 46, 62, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = "#e8b48a"; g.beginPath(); g.ellipse(cx, -8, 34, 40, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#5a3a22"; g.beginPath(); g.ellipse(cx, -34, 36, 18, 0, Math.PI, 0); g.fill(); g.stroke();
    g.fillStyle = ink; for (const xx of [-12, 12]) { g.beginPath(); g.arc(cx + xx, -10, 4, 0, 7); g.fill(); } g.lineWidth = 4; g.beginPath(); g.arc(cx, 8, 12, 0.2, Math.PI - 0.2); g.stroke(); };
  const holePhoto = (kind) => (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.rect(-100, -100, 200, 200); g.clip();
    if (kind === "bday") { g.fillStyle = "#f4a6c8"; g.fillRect(-100, -100, 200, 200); g.fillStyle = "#ffe066"; for (let i = 0; i < 9; i++) g.fillRect(-96 + i * 24, -92 + (i % 3) * 10, 8, 14); g.fillStyle = "#fff6dc"; g.fillRect(-30, 60, 60, 30); g.fillStyle = "#e8344a"; g.fillRect(-4, 44, 8, 16); }
    if (kind === "beach") { g.fillStyle = "#8ad0f0"; g.fillRect(-100, -100, 200, 200); g.fillStyle = "#3b9ad8"; g.fillRect(-100, 20, 200, 30); g.fillStyle = "#f0e0a0"; g.fillRect(-100, 50, 200, 50); g.fillStyle = "#ffe066"; g.beginPath(); g.arc(70, -70, 18, 0, 7); g.fill(); }
    if (kind === "trip") { g.fillStyle = "#b8e0a0"; g.fillRect(-100, -100, 200, 200); g.fillStyle = "#f0c04a"; g.fillRect(-100, -60, 200, 70); g.fillStyle = "#cfe8f8"; for (let i = 0; i < 4; i++) g.fillRect(-90 + i * 48, -50, 36, 26); g.fillStyle = "#4a8a3a"; g.fillRect(-100, 60, 200, 40); }
    YKID(g, -38); HOLE(g, 38, 1); g.restore(); };
  D.bday = holePhoto("bday"); D.beach = holePhoto("beach"); D.trip = holePhoto("trip");
  const restScr = (n) => (g) => { head(g, "RECENTLY DELETED"); D.hug(g, 200, 370, 1.6); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(40, 210, 320, 320); g.textAlign = "center";
    if (n >= 1) { g.fillStyle = "#9a9aa2"; g.font = `38px ${FONT}`; g.fillText("29 DAYS", 200, 590); }
    if (n >= 2) { g.fillStyle = "#e8344a"; g.font = `36px ${FONT}`; g.fillText("1 DAY LEFT", 200, 636); }
    rr(g, 70, 670, 260, 96, 30, "#3b82f6", 6); g.fillStyle = "#fff"; g.font = `48px ${FONT}`; g.fillText("RESTORE", 200, 736); };
  scr.rest0 = sc("sRest0", restScr(0)); scr.rest1 = sc("sRest1", restScr(1)); scr.rest2 = sc("sRest2", restScr(2));
  scr.glow = sc("sGlow", (g) => { const gr = g.createRadialGradient(200, 400, 10, 200, 400, 420); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#cfe4ff"); g.fillStyle = gr; g.fillRect(0, 0, 400, 800); });
  scr.trip = sc("sTrip", (g) => { head(g, "SCHOOL TRIP"); D.trip(g, 200, 420, 1.8); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(20, 240, 360, 360); });
  const rollTex = P.ctex("sRoll", 400, 1600, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 400, 1600); head(g, "CAMERA ROLL");
    [["bday", "BIRTHDAY"], ["beach", "BEACH"], ["trip", "SCHOOL TRIP"]].forEach(([k, t], i) => { const cy = 330 + i * 420; D[k](g, 200, cy, 1.45); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(55, cy - 145, 290, 290); g.fillStyle = ink; g.font = `32px ${FONT}`; g.textAlign = "center"; g.fillText(t, 200, cy + 190); }); }, { repeat: false });
  rollTex.repeat.set(1, 0.5);
  const roll = pl(PW - 0.02, PHh - 0.03, unlit("sRollM", { map: rollTex }), 0, 0, 0.001, Ph); roll.visible = false;

  // ===== the Folder (x = FX): endless white floor, floating faded things with countdown tags =====
  const F = new THREE.Group(); scene.add(F); F.position.set(FX, 0, 0);
  const gT = (key, bg, ln, rep) => { const t = P.ctex("fg" + key, 256, 256, (g, r, W2, H2) => { g.fillStyle = bg; g.fillRect(0, 0, W2, H2); g.fillStyle = ln; g.fillRect(0, 0, W2, 4); g.fillRect(0, 0, 4, H2); }); return t; };
  bx(120, 0.2, 120, toon("fFloor", { map: gT("F", "#f6f7fb", "#e2e5ee") }), 0, -0.1, 0, [40, 40], F).castShadow = false;
  const dome = add(new THREE.Mesh(new THREE.BoxGeometry(160, 90, 160), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, color: "#f2f4fa" })), F); dome.position.y = 30; dome.castShadow = dome.receiveShadow = false;
  const tagM = (t, red) => unlit("fTag" + t, { map: P.ctex("fTag" + t, 256, 80, (g) => { g.clearRect(0, 0, 256, 80); rr(g, 6, 6, 244, 68, 20, "#ffffff", 5, "#9a9aa2"); g.fillStyle = red ? "#e8344a" : "#7a7a84"; g.font = `40px ${FONT}`; g.textAlign = "center"; g.fillText(t, 128, 56); }, { repeat: false }), transparent: true });
  const fade = (c) => col(c);
  const items = [];
  const item = (x, y, z, tag, build) => { const G = new THREE.Group(); F.add(G); G.position.set(x, y, z); build(G); const tg = pl(0.62, 0.2, tagM(tag), 0, -0.5, 0.1, G); items.push({ G, y, ph: x * 1.7 + z }); return G; };
  item(-3.0, 1.9, -1.6, "12 DAYS", (G) => { cyl(0.18, 0.16, 0.34, fade("#e8a0a8"), 14, G); const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 14), fade("#e8a0a8")); h.position.x = 0.2; add(h, G); });
  item(3.0, 2.3, -2.4, "7 DAYS", (G) => { sph(0.26, fade("#f0c060"), G); });
  item(-4.3, 2.6, -6.5, "21 DAYS", (G) => { bx(0.5, 0.06, 0.5, fade("#b8a0e0"), 0, 0, 0, [1, 1], G); bx(0.5, 0.5, 0.06, fade("#b8a0e0"), 0, 0.28, -0.22, [1, 1], G); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) bx(0.05, 0.4, 0.05, fade("#9a86c0"), a, -0.22, b, [1, 1], G); });
  item(3.7, 1.5, -5.6, "3 DAYS", (G) => { cyl(0.2, 0.14, 0.24, fade("#e8a86a"), 12, G); sph(0.16, fade("#90d0a0"), G).position.y = 0.24; });
  item(-3.4, 2.2, -8.5, "18 DAYS", (G) => { for (let i = 0; i < 3; i++) bx(0.44, 0.1, 0.32, fade(["#8ab4f0", "#f0a0c0", "#a0e0b0"][i]), 0.02 * i, i * 0.1, 0, [1, 1], G); });
  item(3.4, 1.6, -8, "25 DAYS", (G) => { sph(0.22, fade("#c8a07a"), G); sph(0.15, fade("#c8a07a"), G).position.y = 0.3; for (const s2 of [-1, 1]) sph(0.06, fade("#c8a07a"), G).position.set(s2 * 0.11, 0.42, 0); });
  item(4.6, 2.9, -11, "9 DAYS", (G) => { cyl(0.04, 0.04, 0.6, fade("#9aa0b0"), 8, G); const c = cyl(0.01, 0.4, 0.22, fade("#6ab0e0"), 14, G); c.position.y = 0.36; });
  item(-1.8, 1.3, -12, "14 DAYS", (G) => { bx(0.5, 0.36, 0.06, fade("#4a4f9a"), 0, 0, 0, [1, 1], G); });
  item(2.6, 2.6, -13, "2 DAYS", (G) => { sph(0.2, fade("#e86a4a"), G); });
  // your homework (floats past you)
  const hwF = new THREE.Group(); F.add(hwF);
  for (let i = 0; i < 6; i++) { const sh2 = bx(0.42, 0.018, 0.3, paperM, 0.02 * Math.sin(i * 2.1), i * 0.02, 0.015 * Math.cos(i * 1.7), [1, 1], hwF); sh2.rotation.y = 0.12 * Math.sin(i * 3.3); }
  hwF.rotation.x = 0.9; pl(0.62, 0.2, tagM("12 DAYS"), 0, -0.32, 0.15, hwF).rotation.x = -0.9;

  // ===== Part 4 additions =====
  // the Cleaner: a giant wheelie bin that rolls through the Folder
  const BIN = new THREE.Group(); F.add(BIN);
  const binBody = new THREE.Group(); BIN.add(binBody);
  const steel = toon("bSteel", { map: P.ctex("bSteel", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#56647e"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#64748f"; for (let x = 0; x < W2; x += 32) g.fillRect(x, 0, 14, H2); g.fillStyle = "#3e4a60"; g.fillRect(0, 0, W2, 6); }) });
  const red = col("#e8344a"), dark = toon("bDark", { color: "#140c1e", ink: false });
  cyl(2.05, 1.8, 4.0, steel, 28, binBody).position.y = 2.5;
  cyl(2.12, 2.12, 0.3, red, 28, binBody).position.y = 1.0; cyl(2.18, 2.18, 0.34, red, 28, binBody).position.y = 4.4;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const rb = bx(0.16, 3.0, 0.16, col("#7a8aa6"), 2.0 * Math.sin(a), 2.65, 2.0 * Math.cos(a), [1, 1], binBody); rb.rotation.y = a; }
  // mouth inside (seen when the lid opens) + teeth on the rim
  const inner = cyl(1.95, 1.95, 0.05, dark, 28, binBody); inner.position.y = 4.55;
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const t = add(new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 6), col("#f8f6ee")), binBody); t.position.set(1.85 * Math.sin(a), 4.78, 1.85 * Math.cos(a)); }
  const mouthGlow = cyl(1.6, 1.6, 0.04, unlit("bMG", { color: "#6ad8ff" }), 28, binBody); mouthGlow.position.y = 4.6;
  // lid on a hinge at the back
  const lidH = new THREE.Group(); binBody.add(lidH); lidH.position.set(0, 4.58, -2.15);
  const lid = new THREE.Group(); lidH.add(lid); lid.position.set(0, 0, 2.15);
  cyl(2.25, 2.25, 0.24, red, 28, lid).position.y = 0.12; const dm = sph(2.15, red, lid, 20); dm.scale.set(1, 0.32, 1); dm.position.y = 0.22;
  bx(1.2, 0.22, 0.3, col("#b8243a"), 0, 0.3, 2.25, [1, 1], lid);
  // one big eye on the front
  const eye = new THREE.Group(); binBody.add(eye); eye.position.set(0, 3.35, 1.98);
  sph(0.62, col("#f8f6ee"), eye, 20).scale.set(1, 1, 0.45);
  const iris = add(new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), unlit("bIris", { color: "#3ab8ff" })), eye); iris.position.z = 0.29;
  const pupil = add(new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), unlit("bPup", { color: "#0a1a3a" })), eye); pupil.position.z = 0.3;
  const brow = bx(1.4, 0.2, 0.3, col("#1c1630"), 0, 0.72, 0.1, [1, 1], eye); brow.rotation.z = 0;
  const eyeGlow = pl(3.2, 3.2, unlit("bEG", { map: P.ctex("bEG", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(90,200,255,0.55)"); gr.addColorStop(1, "rgba(90,200,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }, { repeat: false }), transparent: true, depthWrite: false }), 0, 0, 0.35, eye); eyeGlow.userData.kind = "soft";
  // wheels
  const wheels = [];
  for (const sx of [-1, 1]) { const wg = new THREE.Group(); BIN.add(wg); wg.position.set(sx * 1.6, 0.62, -0.6); const tyreM = col("#1c1630");
    const w = cyl(0.62, 0.62, 0.5, tyreM, 20, wg); w.rotation.z = Math.PI / 2; const hub = cyl(0.26, 0.26, 0.54, col("#c8c8d0"), 10, wg); hub.rotation.z = Math.PI / 2;
    for (let k = 0; k < 3; k++) { const sp = bx(0.56, 0.1, 0.1, col("#c8c8d0"), sx * 0.02, 0, 0, [1, 1], wg); sp.rotation.x = k * Math.PI / 3; sp.rotation.y = Math.PI / 2; }
    wheels.push(wg); }
  cyl(0.6, 0.9, 0.5, col("#3e4a60"), 16, BIN).position.y = 0.4;

  // your bedroom as a window high in the Folder's sky
  const WIN = new THREE.Group(); F.add(WIN); WIN.position.set(-3.2, 22, -24); WIN.rotation.set(0.55, 0.12, 0); WIN.scale.setScalar(1.5);
  const roomPic = P.ctex("fRoomPic", 512, 320, (g, r, W2, H2) => { g.fillStyle = "#4a4f9a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#555aa8"; for (let x = 0; x < W2; x += 48) g.fillRect(x, 0, 22, H2); g.fillStyle = "#9a6a3e"; g.fillRect(0, 250, W2, 70);
    g.fillStyle = "#18224a"; g.fillRect(320, 40, 120, 100); g.fillStyle = "#fff6c8"; g.beginPath(); g.arc(410, 70, 14, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = "#f4f1ea"; g.strokeRect(320, 40, 120, 100); g.beginPath(); g.moveTo(380, 40); g.lineTo(380, 140); g.stroke();
    g.lineWidth = 7; g.strokeStyle = "#1c1630"; g.fillStyle = "#9a6a3e"; g.fillRect(40, 140, 30, 140); g.strokeRect(40, 140, 30, 140); g.fillStyle = "#2f6ad8"; g.fillRect(70, 200, 220, 70); g.strokeRect(70, 200, 220, 70); g.fillStyle = "#f4f1ea"; g.fillRect(80, 180, 70, 26); g.strokeRect(80, 180, 70, 26);
    g.fillStyle = "#c0508a"; g.fillRect(150, 286, 220, 24); g.fillStyle = "#e8344a"; for (const [x, y] of [[445, 205], [475, 205]]) { g.beginPath(); g.arc(x, y + 50, 26, 0, 7); g.lineWidth = 8; g.strokeStyle = "#1c1630"; g.stroke(); } }, { repeat: false });
  pl(9, 5.6, unlit("fRoomM", { map: roomPic, fog: false }), 0, 0, 0, WIN);
  { const fm = col("#1c1630"); bx(9.8, 0.4, 0.4, fm, 0, 3.0, -0.1, [1, 1], WIN); bx(9.8, 0.4, 0.4, fm, 0, -3.0, -0.1, [1, 1], WIN); bx(0.4, 6.4, 0.4, fm, -4.7, 0, -0.1, [1, 1], WIN); bx(0.4, 6.4, 0.4, fm, 4.7, 0, -0.1, [1, 1], WIN); }
  const winGlow = pl(14, 10, unlit("fWG", { map: P.ctex("fWG", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 20, 64, 64, 64); gr.addColorStop(0, "rgba(120,140,255,0.35)"); gr.addColorStop(1, "rgba(120,140,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }, { repeat: false }), transparent: true, depthWrite: false, fog: false }), 0, 0, -0.3, WIN); winGlow.userData.kind = "soft";

  const bar = pl(44, 5.5, unlit("fBar", { map: P.ctex("fBar", 1024, 128, (g) => { g.clearRect(0, 0, 1024, 128); g.fillStyle = "#b8bccb"; g.font = `96px ${FONT}`; g.textAlign = "left"; g.fillText("23:41", 30, 104); g.textAlign = "right"; g.fillText("▮▮▮  85%", 994, 104); }, { repeat: false }), transparent: true, fog: false }), 0, 17, -70, F);
  // the phone lying on your bed (glowing) + the homework that pops out of it
  const bedPh = new THREE.Group(); R.add(bedPh); bedPh.position.set(-1.25, 0.535, -1.75); bedPh.rotation.y = 0.3;
  bx(0.2, 0.025, 0.4, col("#1c1630"), 0, 0, 0, [1, 1], bedPh); const bedScr = pl(0.18, 0.37, unlit("bedScr", { color: "#dfeeff" }), 0, 0.014, 0, bedPh); bedScr.rotation.x = -Math.PI / 2;
  const bedGlow = pl(1.6, 1.6, unlit("bedGl", { map: P.ctex("bedGl", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(190,220,255,0.6)"); gr.addColorStop(1, "rgba(190,220,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }, { repeat: false }), transparent: true, depthWrite: false }), 0, 0.03, 0, bedPh); bedGlow.rotation.x = -Math.PI / 2; bedGlow.userData.kind = "soft";
  const hwB = new THREE.Group(); R.add(hwB);
  for (let i = 0; i < 5; i++) { const sh2 = bx(0.42, 0.018, 0.3, paperM, 0.02 * Math.sin(i * 2.1), i * 0.02, 0.015 * Math.cos(i * 1.7), [1, 1], hwB); sh2.rotation.y = 0.12 * Math.sin(i * 3.3); }

  // Part 4 screens
  const KID2 = (g, cx, cy, body, hair, skin, bun, mouth) => { g.lineWidth = 6; g.strokeStyle = ink; g.fillStyle = body; g.beginPath(); g.ellipse(cx, cy + 108, 50, 64, 0, Math.PI, 0); g.fill(); g.stroke(); g.fillStyle = skin; g.beginPath(); g.ellipse(cx, cy, 36, 42, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = hair; g.beginPath(); g.ellipse(cx, cy - 26, 38, 19, 0, Math.PI, 0); g.fill(); g.stroke(); if (bun) { g.beginPath(); g.arc(cx, cy - 52, 15, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = ink; for (const xx of [-12, 12]) { g.beginPath(); g.arc(cx + xx, cy - 2, 5, 0, 7); g.fill(); } if (mouth === "o") { g.fillStyle = "#7a2a3a"; g.beginPath(); g.ellipse(cx, cy + 20, 9, 11, 0, 0, 7); g.fill(); } else { g.fillStyle = "#7a2a3a"; g.beginPath(); g.arc(cx, cy + 14, 14, 0, Math.PI); g.fill(); } };
  D.selfie = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.rect(-100, -100, 200, 200); g.clip(); g.fillStyle = "#f2f4fa"; g.fillRect(-100, -100, 200, 200);
    g.fillStyle = "#56647e"; g.fillRect(-90, -100, 180, 120); g.fillStyle = "#e8344a"; g.fillRect(-96, -100, 192, 18); g.fillStyle = "#140c1e"; g.beginPath(); g.ellipse(0, -100, 90, 26, 0, 0, Math.PI); g.fill();
    g.fillStyle = "#f8f6ee"; g.beginPath(); g.arc(0, -40, 26, 0, 7); g.fill(); g.fillStyle = "#3ab8ff"; g.beginPath(); g.arc(0, -40, 14, 0, 7); g.fill();
    g.save(); g.scale(0.82, 0.82); KID2(g, -46, 30, "#3b82f6", "#5a3a22", "#e8b48a", false, "o"); KID2(g, 44, 34, "#ec4899", "#1a1a1e", "#c98e62", true, "s"); g.restore(); g.restore(); };
  scr.selfie = sc("sSelfie", (g) => { g.fillStyle = "#111"; g.fillRect(0, 0, 400, 800); D.selfie(g, 200, 380, 1.8); g.fillStyle = "#fff"; g.font = `30px ${FONT}`; g.textAlign = "center"; g.fillText("1 PHOTO", 200, 70); });
  scr.restSelfie = sc("sRestS", (g) => { head(g, "RECENTLY DELETED"); D.selfie(g, 200, 370, 1.6); g.lineWidth = 6; g.strokeStyle = ink; g.strokeRect(40, 210, 320, 320); g.textAlign = "center"; g.fillStyle = "#e8344a"; g.font = `36px ${FONT}`; g.fillText("0:01 LEFT", 200, 612);
    rr(g, 70, 670, 260, 96, 30, "#3b82f6", 6); g.fillStyle = "#fff"; g.font = `48px ${FONT}`; g.fillText("RESTORE", 200, 736); });
  scr.youPic = sc("sYouPic", photoScreen("you"));

  return { update(s, f, shot) {
    vLamp(s.lamp ?? 1); vPz(s.pz ?? 0); lamp.rotation.x = s.flip ? Math.PI : 0; lamp.position.y = s.flip ? 1.32 : 0.6; vShoe(s.shoe ?? 0); vHw(s.hw ?? 0); vBike(s.bike ?? 0); vBed(s.bed ?? 0);
    const lampOn = (s.lamp ?? 1) < 0.3 && !s.flip; shadeM.color.set(lampOn ? "#ffd88a" : "#8a8494"); glow.visible = lampOn;
    Ph.visible = shot.set === "p" || shot.set === "pf";
    BIN.position.set(0, 0, s.binZ ?? -40); BIN.visible = s.binZ !== undefined; binBody.rotation.z = 0.03 * Math.sin(f * 0.22); binBody.position.y = 0.04 * Math.abs(Math.sin(f * 0.22));
    wheels.forEach((w) => (w.rotation.x = -(s.binZ ?? 0) / 0.62)); lidH.rotation.x = -1.15 * (s.lid ?? 0); mouthGlow.visible = (s.lid ?? 0) > 0.05; eye.scale.setScalar(1 + 0.12 * (s.lid ?? 0));
    pupil.position.x = 0.06 * Math.sin(f * 0.07); brow.rotation.z = 0; brow.position.y = 0.72 - 0.12 * (s.lid ?? 0);
    WIN.visible = !!s.win; bar.visible = !s.win;
    bedPh.visible = !!s.bedPh; bedGlow.visible = !!s.bedPh; hwB.visible = !!s.hwB; if (s.hwB) { hwB.position.set(...s.hwB); hwB.rotation.set(s.hwBr ?? 0, 0.3, (s.hwBr ?? 0) * 0.6); } Object.entries(scr).forEach(([k, m]) => { m.visible = s.screen === k; });
    spin.visible = s.screen === "auto" || s.screen === "nocancel"; spin.rotation.z = -f * 0.25;
    stripBg.visible = strip.visible = s.screen === "strip"; frameSel.visible = s.screen === "strip" && s.sel;
    roll.visible = s.screen === "roll"; rollTex.offset.y = 0.5 * (1 - (s.rollScroll ?? 0));
    items.forEach((it) => { it.G.position.y = it.y + 0.08 * Math.sin(f * 0.05 + it.ph); it.G.rotation.y = 0.3 * Math.sin(f * 0.02 + it.ph); });
    if (s.hwF) { hwF.visible = true; hwF.scale.setScalar(1.8); hwF.position.set(s.hwF[0] - FX, s.hwF[1], s.hwF[2]); hwF.rotation.set(0.9 + (s.hwFr ?? 0), (s.hwFr ?? 0) * 0.5, 0.15 * Math.sin(f * 0.07)); } else hwF.visible = false;
    rd.visible = s.screen === "rd"; rdTex.offset.y = 0.5 * (1 - (s.rdScroll ?? 0));
    const dr = s.drag ?? 0; rows.forEach((m, i) => { m.visible = s.screen === "queue"; const slot = i === 3 ? 3 - 3 * dr : i + dr; m.position.set(i === 3 ? 0.012 * Math.sin(dr * Math.PI) : 0.012, rowY(slot), i === 3 ? 0.007 : 0.004); m.scale.setScalar(i === 3 && dr > 0 && dr < 1 ? 1.06 : 1); });
    stripTex.offset.x = Math.max(0, Math.min(5 / 6, (s.scroll ?? 0) / 6));
    Ph.position.set(PH[0] + (shot.set === "pf" ? FX : 0) + (s.buzz ? 0.006 * Math.sin(f * 2.7) : 0), PH[1], PH[2]); Ph.rotation.z = s.buzz ? 0.02 * Math.sin(f * 3.1) : 0;
  } };
}
