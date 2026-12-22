// RECENTLY DELETED (Part 1): your night bedroom (origin) with a lamp, a shoe, homework, a bike and the bed that can
// "delete" (flat grey squares, then pop), plus a big invented phone (set "p", shown only in insert shots).
// The phone and its app are our own design: no real OS, no logos.
export const PH = [-0.35, 1.15, -0.2]; // phone centre (screen faces +z)
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl } = api;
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
  };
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

  return { update(s, f, shot) {
    vLamp(s.lamp ?? 0); vShoe(s.shoe ?? 0); vHw(s.hw ?? 0); vBike(s.bike ?? 0); vBed(s.bed ?? 0);
    const lampOn = (s.lamp ?? 0) < 0.3; shadeM.color.set(lampOn ? "#ffd88a" : "#8a8494"); glow.visible = lampOn;
    Ph.visible = shot.set === "p"; Object.entries(scr).forEach(([k, m]) => { m.visible = s.screen === k; });
    spin.visible = s.screen === "auto" || s.screen === "nocancel"; spin.rotation.z = -f * 0.25;
    stripBg.visible = strip.visible = s.screen === "strip"; frameSel.visible = s.screen === "strip" && s.sel;
    stripTex.offset.x = Math.max(0, Math.min(5 / 6, (s.scroll ?? 0) / 6));
    Ph.position.set(PH[0] + (s.buzz ? 0.006 * Math.sin(f * 2.7) : 0), PH[1], PH[2]); Ph.rotation.z = s.buzz ? 0.02 * Math.sin(f * 3.1) : 0;
  } };
}
