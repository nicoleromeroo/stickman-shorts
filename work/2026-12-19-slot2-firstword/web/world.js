// First word world. Sets (far apart, one visible at a time):
//  bed (0) your bedroom today, at night · lab (LX) 1969 computer room, your end · far (FX) the computer room in the other city ·
//  map (MX) toy California at night: two cities joined by one glowing wire. Generic machines, no real logos.
export const LX = 1000, FX = 2000, MX = 3000;
export const FAR = [-2.2, 0, -11]; // the other city on the map (relative to MX)
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph } = api;
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const grp = (x, parent = scene) => { const g = new THREE.Group(); g.position.set(x, 0, 0); parent.add(g); return g; };
  const bx = (g, w, h, d, m, x, y, z, tile = [1, 1]) => { const b = tbox(w, h, d, m, tile, g); b.position.set(x, y, z); return b; };
  const cy = (g, r0, r1, h, m, x, y, z, seg = 16) => { const c = cyl(r0, r1, h, m, seg, g); c.position.set(x, y, z); return c; };
  const sp = (g, r, m, x, y, z, seg = 12) => { const c = sph(r, m, g, seg); c.position.set(x, y, z); return c; };
  const plane = (g, w, h, m, x, y, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); add(o, g); o.castShadow = false; o.position.set(x, y, z); return o; };
  const label = (key, text, col = "#ffe066") => unlit(key, { map: P.ctex(key, 512, 128, (g, r, W, H) => { g.fillStyle = "#1c1630"; g.beginPath(); g.roundRect(6, 6, W - 12, H - 12, 30); g.fill(); g.strokeStyle = col; g.lineWidth = 8; g.stroke(); g.fillStyle = col; g.font = `64px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, H / 2 + 5); }, { repeat: false }), transparent: true });

  // ================= BEDROOM TODAY =================
  const bed = grp(0); let routerL;
  { const wall = toon("fwWall", { map: P.ctex("fwWall", 256, 256, (g, r, W, H) => { g.fillStyle = "#4a4f9a"; g.fillRect(0, 0, W, H); g.fillStyle = "#555aa8"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H); g.fillStyle = "rgba(255,240,200,0.3)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(r() * W, r() * H, 5, 0, 7); g.fill(); } }) });
    const night = P.ctex("fwNight", 256, 256, (g, r, W, H) => { g.fillStyle = "#18224a"; g.fillRect(0, 0, W, H); g.fillStyle = "#fff6c8"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H * 0.7, 3, 3); g.beginPath(); g.arc(190, 60, 26, 0, 7); g.fill(); g.fillStyle = "#18224a"; g.beginPath(); g.arc(178, 52, 24, 0, 7); g.fill(); g.fillStyle = "#0d1230"; for (let x = 0; x < W; x += 40) { const h = 40 + r() * 60; g.fillRect(x, H - h, 36, h); } g.fillStyle = "#ffd87a"; for (let i = 0; i < 14; i++) g.fillRect(r() * W, H - r() * 50, 5, 6); }, { repeat: false });
    const blanket = toon("fwBlk", { map: P.ctex("fwBlk", 256, 256, (g, r, W, H) => { g.fillStyle = "#2fa88a"; g.fillRect(0, 0, W, H); g.fillStyle = "#26907a"; for (let y = 0; y < H; y += 64) g.fillRect(0, y, W, 24); g.fillStyle = "#f4f1ea"; for (let x = 0; x < W; x += 64) g.fillRect(x + 28, 0, 6, H); }) });
    bx(bed, 8, 0.2, 8, toon("fwFloor", { map: P.parquet() }), 0, -0.1, -0.5, [3, 3]).castShadow = false;
    bx(bed, 8, 3.4, 0.2, wall, 0, 1.7, -3.2, [2, 2]); for (const s of [-1, 1]) bx(bed, 0.2, 3.4, 8, wall, s * 3.2, 1.7, -0.5, [2, 2]);
    bx(bed, 8, 0.2, 8, toon("fwCeil", { color: "#e4e0f2" }), 0, 3.45, -0.5).castShadow = false;
    plane(bed, 1.3, 1.1, unlit("fwNightM", { map: night }), -1.5, 1.95, -3.09); const fr = toon("fwWinF", { color: "#f4f1ea" });
    for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0], [0.06, 1.2, 0, 0]]) bx(bed, w, h, 0.08, fr, -1.5 + x, 1.95 + y, -3.06);
    const wd = toon("fwWood", { map: P.wood("fwWood", "#9a6a3e") });
    bx(bed, 2.2, 0.32, 1.9, wd, 0.3, 0.16, -2.15); bx(bed, 2.1, 0.2, 1.8, blanket, 0.3, 0.42, -2.15); bx(bed, 2.2, 1.0, 0.1, wd, 0.3, 0.6, -3.08);
    bx(bed, 0.7, 0.16, 0.4, toon("fwPil", { color: "#f4f1ea" }), -0.15, 0.6, -2.75); bx(bed, 0.7, 0.16, 0.4, toon("fwPil", { color: "#f4f1ea" }), 0.8, 0.6, -2.75);
    // desk with the router and a lamp
    bx(bed, 1.4, 0.08, 0.7, wd, 2.2, 0.78, -2.6); for (const x of [1.6, 2.8]) bx(bed, 0.08, 0.78, 0.6, wd, x, 0.39, -2.6);
    bx(bed, 0.5, 0.1, 0.32, toon("fwRt", { color: "#f4f1ea" }), 2.0, 0.87, -2.7); for (const x of [1.82, 2.18]) { const a = cy(bed, 0.02, 0.02, 0.36, toon("fwRtA", { color: "#e4e0dc" }), x, 1.08, -2.8, 6); a.rotation.z = x < 2 ? 0.2 : -0.2; }
    routerL = unlit("fwRtL", { color: "#4af08a" }); for (let i = 0; i < 4; i++) bx(bed, 0.04, 0.025, 0.01, routerL, 1.88 + i * 0.08, 0.88, -2.535);
    cy(bed, 0.12, 0.16, 0.05, toon("fwLmp", { color: "#3a3450" }), 2.6, 0.845, -2.75, 12); cy(bed, 0.02, 0.02, 0.45, toon("fwLmp", { color: "#3a3450" }), 2.6, 1.07, -2.75, 6); cy(bed, 0.1, 0.22, 0.24, unlit("fwShade", { color: "#ffd88a" }), 2.6, 1.36, -2.75, 14);
    for (const [x, y, c] of [[-0.3, 2.3, "#e86a4a"], [0.9, 2.2, "#f0c04a"]]) { bx(bed, 0.6, 0.8, 0.04, toon("fwPo" + c, { color: c }), x, y, -3.08); bx(bed, 0.44, 0.3, 0.02, toon("fwPoS", { color: "#fff6dc" }), x, y + 0.1, -3.05); }
  }

  // ================= 1969 COMPUTER ROOMS (yours + the other city) =================
  const panelTex = (key, body, trim) => P.ctex(key, 256, 512, (g, r, W, H) => { g.fillStyle = body; g.fillRect(0, 0, W, H); g.fillStyle = trim; g.fillRect(0, 0, W, 14); g.fillRect(0, H - 40, W, 40); g.fillStyle = "#1c2230"; g.fillRect(18, 40, W - 36, 120); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { g.fillStyle = ["#ff6a5a", "#ffe066", "#7af0a0", "#ffffff"][(i + j * 2) % 4]; g.beginPath(); g.arc(44 + i * 34, 72 + j * 34, 9, 0, 7); g.fill(); } g.fillStyle = "#2a3040"; g.fillRect(18, 190, W - 36, 240); g.fillStyle = "#c8ccd4"; for (const x of [76, 180]) { g.beginPath(); g.arc(x, 260, 46, 0, 7); g.fill(); } g.fillStyle = "#2a3040"; for (const x of [76, 180]) { g.beginPath(); g.arc(x, 260, 12, 0, 7); g.fill(); } g.fillStyle = "#5a6070"; g.fillRect(40, 340, W - 80, 16); g.fillRect(40, 372, W - 80, 16); g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, H - 6); });
  const room = (X, wallCol, stripe, body, tag) => {
    const R = grp(X), lamps = [], reels = [];
    const wall = toon("fwW" + tag, { map: P.ctex("fwW" + tag, 256, 256, (g, r, W, H) => { g.fillStyle = wallCol; g.fillRect(0, 0, W, H); g.fillStyle = stripe; g.fillRect(0, 150, W, 22); g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 3; for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 150); g.stroke(); } }) });
    const tile = toon("fwT" + tag, { map: P.ctex("fwT" + tag, 128, 128, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#d8d2c0" : "#b8b0a0"; g.fillRect(i * 64, j * 64, 64, 64); } }) });
    bx(R, 14, 0.2, 14, tile, 0, -0.1, -1, [5, 5]).castShadow = false; bx(R, 14, 3.8, 0.2, wall, 0, 1.9, -4.1, [3, 1.2]); for (const s of [-1, 1]) bx(R, 0.2, 3.8, 14, wall, s * 5, 1.9, -1, [3, 1.2]);
    bx(R, 14, 0.2, 14, toon("fwC" + tag, { color: "#e8e6dc" }), 0, 3.9, -1).castShadow = false;
    for (const z of [-2.8, 0.2]) { bx(R, 2.4, 0.06, 0.3, unlit("fwTube", { color: "#fffbe8" }), 0, 3.78, z); }
    const pm = toon("fwPn" + tag, { map: panelTex("fwPn" + tag, body, "#8a8e98") }), side = toon("fwSd" + tag, { color: body });
    const lampOn = unlit("fwLp" + tag, { color: "#ff6a5a" }), lampOn2 = unlit("fwLq" + tag, { color: "#7af0a0" });
    const machines = [];
    for (let i = -3; i <= 3; i++) { const g = grp(0, R); g.position.set(i * 1.25, 0, -3.45); bx(g, 1.15, 2.3, 0.8, side, 0, 1.15, 0); plane(g, 1.1, 2.25, toon("fwPnF" + tag, { map: pm.map }), 0, 1.15, 0.405);
      for (let k = 0; k < 2; k++) { const reel = grp(0, g); reel.position.set(-0.27 + k * 0.54, 1.33, 0.43); const d = cy(reel, 0.2, 0.2, 0.04, toon("fwRl", { color: "#d8dce4" }), 0, 0, 0, 20); d.rotation.x = Math.PI / 2; const h = bx(reel, 0.3, 0.05, 0.05, toon("fwRh", { color: "#3a4050" }), 0, 0, 0.03); reels.push(reel); }
      for (let k = 0; k < 4; k++) lamps.push(bx(g, 0.07, 0.07, 0.03, k % 2 ? lampOn : lampOn2, -0.35 + k * 0.23, 2.05, 0.42));
      machines.push(g); }
    // teletype terminal on a desk (front right) + cable up the wall
    const desk = toon("fwDk", { map: P.wood("fwDk", "#8a6a4a") }), tty = toon("fwTy" + tag, { color: "#d8c8a0" }), key = toon("fwKy", { color: "#3a3440" });
    bx(R, 1.5, 0.08, 0.8, desk, 0.9, 0.78, -0.6); for (const x of [0.25, 1.55]) for (const z of [-0.9, -0.3]) bx(R, 0.07, 0.78, 0.07, desk, x, 0.39, z);
    bx(R, 0.9, 0.32, 0.55, tty, 0.9, 0.98, -0.65); bx(R, 0.8, 0.06, 0.24, key, 0.9, 1.16, -0.48); for (let i = 0; i < 9; i++) bx(R, 0.06, 0.03, 0.06, toon("fwKc", { color: "#f4f1ea" }), 0.62 + i * 0.07, 1.2, -0.48);
    const paper = plane(R, 0.42, 0.2, toon("fwPp", { color: "#fffdf4" }), 0.9, 1.24, -0.8); paper.rotation.x = -0.25;
    const cab = cy(R, 0.05, 0.05, 3.2, toon("fwCb", { color: "#2a2a34" }), 4.6, 2.2, -3.9, 8); cab.castShadow = false;
    // wall clock
    const clock = grp(0, R); clock.position.set(-2.4, 3.0, -3.98); const cf = P.ctex("fwClk", 256, 256, (g) => { g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = "#14101a"; g.lineWidth = 12; g.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); g.stroke(); } }, { repeat: false });
    plane(clock, 0.6, 0.6, unlit("fwClkM", { map: cf, transparent: true }), 0, 0, 0.02); const hm = toon("fwHand", { color: "#14101a" });
    const hh = grp(0, clock), mh = grp(0, clock); hh.position.z = 0.04; mh.position.z = 0.05; bx(hh, 0.035, 0.15, 0.01, hm, 0, 0.075, 0); bx(mh, 0.025, 0.24, 0.01, hm, 0, 0.12, 0);
    return { R, lamps, lampOn, lampOn2, reels, machines, clock: { hh, mh } };
  };
  const lab = room(LX, "#b8d8c4", "#6a9a84", "#7aa0b4", "A"), far = room(FX, "#e8cfa8", "#b8845a", "#b48a6a", "B");

  // ================= MAP: toy California at night =================
  const map = grp(MX); let pulse, wireM, farDot, nearDot;
  { const land = P.ctex("fwLand", 512, 512, (g, r, W, H) => { g.fillStyle = "#5a8a4a"; g.fillRect(0, 0, W, H); g.fillStyle = "#6a9a54"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(r() * W, r() * H, 20 + r() * 40, 0, 7); g.fill(); } g.fillStyle = "#c8b078"; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(r() * W, r() * H, 14 + r() * 30, 0, 7); g.fill(); } });
    bx(map, 40, 0.2, 60, toon("fwLandM", { map: land }), 4, -0.1, -10, [4, 6]).castShadow = false;
    const sea = toon("fwSea", { map: P.ctex("fwSea", 256, 256, (g, r, W, H) => { g.fillStyle = "#2a5aa8"; g.fillRect(0, 0, W, H); g.strokeStyle = "#4a7ac8"; g.lineWidth = 5; for (let i = 0; i < 12; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 10, x + 28, y); g.stroke(); } }) });
    for (let i = 0; i < 12; i++) { const z = 6 - i * 3.6, x = -6.5 - i * 0.45; bx(map, 40, 0.2, 3.7, sea, x - 20, -0.05, z, [6, 1]).castShadow = false; }
    const hill = [toon("fwHl0", { color: "#4a7a40" }), toon("fwHl1", { color: "#5a8a4a" })]; for (let i = 0; i < 14; i++) { const h = sp(map, 1, hill[i % 2], 3 + (i % 3) * 2.5, -0.4, 2 - i * 3.2, 14); h.scale.set(1.6, 0.9 + (i % 3) * 0.3, 1.4); }
    const city = (cx, cz, key) => { const cols = ["#f0e0c0", "#c8d0e8", "#e8c0a0", "#d8e8f0"], win = unlit("fwWin", { color: "#ffe9a0" }); for (let i = 0; i < 9; i++) { const x = cx + ((i % 3) - 1) * 0.42, z = cz + (Math.floor(i / 3) - 1) * 0.42, h = 0.25 + ((i * 7) % 5) * 0.12; bx(map, 0.3, h, 0.3, toon("fwB" + (i % 4), { color: cols[i % 4] }), x, h / 2, z); bx(map, 0.18, 0.04, 0.01, win, x, h * 0.7, z + 0.152); } };
    city(0, 0, "la"); city(FAR[0], FAR[2], "mp");
    const dotM = unlit("fwDot", { color: "#ffe066" }); nearDot = sp(map, 0.14, dotM, 0, 1.25, 0, 14); farDot = sp(map, 0.14, unlit("fwDot2", { color: "#ffe066" }), FAR[0], 1.25, FAR[2], 14);
    const l1 = plane(map, 1.5, 0.38, label("fwLA", "LOS ANGELES"), 0.0, 1.7, 0.3), l2 = plane(map, 1.9, 0.48, label("fwMP", "MENLO PARK"), FAR[0], 2.15, FAR[2] - 0.2);
    // poles + wire
    wireM = unlit("fwWire", { color: "#5a5a70" }); const n = 10;
    for (let i = 0; i <= n; i++) { const t = i / n, x = FAR[0] * t, z = FAR[2] * t; if (i > 0 && i < n) cy(map, 0.03, 0.04, 0.8, toon("fwPole", { color: "#6a4a34" }), x + 0.4, 0.4, z, 6); }
    const dx = FAR[0], dz = FAR[2], len = Math.hypot(dx, dz), w = cy(map, 0.035, 0.035, len, wireM, 0.4 + dx / 2, 0.8, dz / 2, 6); w.castShadow = false;
    w.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, 0, dz).normalize());
    pulse = sp(map, 0.12, unlit("fwPulse", { color: "#fff6b0" }), 0.4, 0.8, 0, 12);
  }
  const red = new THREE.Color("#ff6a5a"), grn = new THREE.Color("#7af0a0"), off = new THREE.Color("#2a2a34");
  return { update(st, f, shot) {
    bed.visible = shot.set === "bed"; lab.R.visible = shot.set === "lab"; far.R.visible = shot.set === "far"; map.visible = shot.set === "map";
    routerL.color.set(Math.floor(f / 7) % 2 ? "#4af08a" : "#2a8a54");
    for (const [rm, dead] of [[lab, false], [far, st.dead ?? 0]]) {
      rm.reels.forEach((r, i) => (r.rotation.z = dead ? i * 0.7 : f * (0.05 + 0.02 * (i % 3)) * (i % 2 ? 1 : -1)));
      rm.lamps.forEach((l, i) => { const on = !dead && (Math.floor(f / 5 + i * 1.7) % 3 !== 0); l.visible = true; l.scale.setScalar(on ? 1 : 0.6); });
      rm.lampOn.color.copy(dead ? off : red); rm.lampOn2.color.copy(dead ? off : grn);
      const mid = rm.machines[3]; mid.position.x = 0; mid.rotation.z = 0;
    }
    if (st.shake) { const m = far.machines[3]; m.position.x = 0.05 * Math.sin(f * 2.1) * st.shake; m.rotation.z = 0.03 * Math.sin(f * 1.7) * st.shake; }
    const h = st.hour ?? 0.5; for (const rm of [lab, far]) { rm.clock.mh.rotation.z = -h * Math.PI * 2; rm.clock.hh.rotation.z = -((10 + h) / 12) * Math.PI * 2; }
    pulse.visible = st.pulse != null; if (st.pulse != null) { const t = st.pulse; pulse.position.set(0.4 + FAR[0] * t, 0.8, FAR[2] * t); }
    wireM.color.set(st.wire ? "#ffd84a" : "#5a5a70"); farDot.visible = st.farOn !== false; nearDot.scale.setScalar(1 + 0.15 * Math.sin(f * 0.3)); farDot.scale.setScalar(1 + 0.15 * Math.sin(f * 0.3 + 1));
  } };
}
