// Sets: living room today (origin), game studio 2017 (x = SX), studio building outside (x = EX), crowd of players (x = CX).
export const SX = 3000, EX = -3000, CX = 6000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, tree, hills } = api;
  const col = (c, key = "c" + c) => toon(key, { color: c });
  const flat = (m) => { m.castShadow = false; return m; };
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const label = (w, h, key, pw, ph, draw, parent, o = {}) => { const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit("lb" + key, { color: o.unlit ? "#ffffff" : "#f0ece6", map: P.ctex("lb" + key, pw, ph, draw, { repeat: false }) })), parent); m.castShadow = false; return m; };
  const starP = (g, cx, cy, r, c) => { g.beginPath(); for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5 - Math.PI / 2, k = i % 2 ? r * 0.45 : r; g.lineTo(cx + k * Math.cos(t), cy + k * Math.sin(t)); } g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = r * 0.14; g.strokeStyle = "#1a1030"; g.lineJoin = "round"; g.stroke(); };

  // ---------- the two boxes ----------
  const woodM = toon("plank", { map: P.wood("plank", "#c08a4e") }), woodD = toon("plankD", { map: P.wood("plankD", "#9a6a38") });
  const BW = 0.46, BH = 0.56, BD = 0.32;
  const mkBig = (parent) => {
    const g = new THREE.Group(); parent.add(g); const body = col("#e8892c"), dark = col("#6a3a1a"), T = 0.02;
    tbox(BW, T, BD, body, [1, 1], g).position.y = T / 2;
    for (const s of [-1, 1]) { tbox(T, BH, BD, body, [1, 1], g).position.set(s * (BW - T) / 2, BH / 2, 0); tbox(BW, BH, T, body, [1, 1], g).position.set(0, BH / 2, s * (BD - T) / 2); }
    flat(tbox(BW - 2 * T, 0.005, BD - 2 * T, dark, [1, 1], g)).position.y = 0.2;
    const f = label(BW - 0.03, BH - 0.03, "bigF", 460, 560, (c, r, W, H) => {
      c.fillStyle = "#e8892c"; c.fillRect(0, 0, W, H); c.fillStyle = "#7ec8f0"; c.fillRect(22, 130, W - 44, H - 160); c.fillStyle = "#6ab04a"; c.fillRect(22, H - 110, W - 44, 80);
      c.fillStyle = "#b07a40"; c.strokeStyle = "#3a2414"; c.lineWidth = 6;
      for (const [x, y, w, h] of [[90, 260, 80, 200], [290, 260, 80, 200], [160, 320, 140, 140]]) { c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h); for (let k = 1; k < h / 40; k++) { c.beginPath(); c.moveTo(x, y + k * 40); c.lineTo(x + w, y + k * 40); c.stroke(); } }
      c.fillStyle = "#3a2414"; c.fillRect(205, 390, 50, 70); c.fillStyle = "#e8453c"; for (const x of [130, 330]) { c.beginPath(); c.moveTo(x, 170); c.lineTo(x + 60, 195); c.lineTo(x, 220); c.fill(); c.fillStyle = "#3a2414"; c.fillRect(x - 4, 170, 8, 90); c.fillStyle = "#e8453c"; }
      c.fillStyle = "#ffffff"; c.strokeStyle = "#1a1030"; c.lineWidth = 16; c.lineJoin = "round"; c.font = `74px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.strokeText("BUILD A FORT", W / 2, 76, W - 50); c.fillText("BUILD A FORT", W / 2, 76, W - 50);
    }, g); f.position.set(0, BH / 2, BD / 2 + 0.003);
    const lid = new THREE.Group(); lid.position.set(0, BH, -BD / 2); g.add(lid); tbox(BW + 0.03, 0.035, BD + 0.03, col("#c86a18"), [1, 1], lid).position.set(0, 0.018, BD / 2);
    const tag = new THREE.Group(); tag.position.set(0.17, 0.3, BD / 2 + 0.02); g.add(tag);
    flat(tbox(0.26, 0.15, 0.012, col("#ffe066"), [1, 1], tag)).position.set(0, -0.09, 0);
    const tl = label(0.25, 0.14, "tag", 400, 224, (c, r, W, H) => { c.fillStyle = "#ffe066"; c.fillRect(0, 0, W, H); c.fillStyle = "#1a1030"; c.font = `170px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$40", W / 2, H / 2 + 8); }, tag); tl.position.set(0, -0.09, 0.008);
    return { g, lid, tag };
  };
  const mkSmall = (parent) => {
    const g = new THREE.Group(); parent.add(g), tbox(0.24, 0.24, 0.2, col("#7a4af0"), [1, 1], g).position.y = 0.12;
    const f = label(0.225, 0.225, "smallF", 400, 400, (c, r, W, H) => { c.fillStyle = "#7a4af0"; c.fillRect(0, 0, W, H); starP(c, W / 2, 130, 100, "#ffe066"); c.fillStyle = "#fff"; c.strokeStyle = "#1a1030"; c.lineWidth = 14; c.lineJoin = "round"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `94px ${FONT}`; for (const [t, y] of [["BONUS", 272], ["MODE", 354]]) { c.strokeText(t, W / 2, y, W - 30); c.fillText(t, W / 2, y, W - 30); } }, g); f.position.set(0, 0.12, 0.103);
    return g;
  };

  // ================= LIVING ROOM (origin) =================
  const home = new THREE.Group(); scene.add(home);
  {
    flat(tbox(9, 0.2, 9, toon("hfloor", { map: P.wood("hf", "#8a5a8a") }), [1.6, 1.6], home)).position.set(0, -0.1, 1);
    const w = col("#6a5ac0"), w2 = col("#5a4aae");
    tbox(9, 3.4, 0.2, w, [4, 4], home).position.set(0, 1.7, -1.6); for (const s of [-1, 1]) tbox(0.2, 3.4, 9, w2, [4, 4], home).position.set(s * 3.4, 1.7, 1); tbox(9, 3.4, 0.2, w2, [4, 4], home).position.set(0, 1.7, 4.4);
    flat(tbox(9, 0.2, 9, col("#4a3c90"), [4, 4], home)).position.set(0, 3.5, 1);
    flat(tbox(3.4, 0.03, 2.4, col("#e85a8a"), [1, 1], home)).position.set(0, 0.01, 1.3); flat(tbox(3.0, 0.032, 2.0, col("#ff8ab0"), [1, 1], home)).position.set(0, 0.013, 1.3);
    // sofa
    const sf = col("#3aa0d8"), sf2 = col("#4ab8ee");
    tbox(2.5, 0.42, 1.0, sf, [1, 1], home).position.set(0, 0.21, -0.25); tbox(2.5, 0.85, 0.28, sf, [1, 1], home).position.set(0, 0.75, -0.82);
    for (const s of [-1, 1]) { tbox(0.28, 0.68, 1.05, sf, [1, 1], home).position.set(s * 1.32, 0.34, -0.25); tbox(1.1, 0.12, 0.85, sf2, [1, 1], home).position.set(s * 0.58, 0.46, -0.2); tbox(1.08, 0.5, 0.16, sf2, [1, 1], home).position.set(s * 0.58, 0.82, -0.62); }
    // wall: light strip, shelf with boxes, round lamp, plain posters, plant
    flat(tbox(4.4, 0.05, 0.05, unlit("led", { color: "#ff6ad8" }), [1, 1], home)).position.set(0, 2.75, -1.46);
    tbox(1.5, 0.06, 0.3, woodM, [1, 1], home).position.set(0.95, 2.05, -1.34);
    [["#ffe066", 0.26, 0.3], ["#39c46a", 0.16, 0.4], ["#ff5a6a", 0.3, 0.2], ["#3ad0e8", 0.18, 0.34]].forEach(([c, bw, bh], i) => { tbox(bw, bh, 0.2, col(c), [1, 1], home).position.set(0.42 + i * 0.35, 2.08 + bh / 2, -1.34); });
    const po = label(0.8, 1.05, "post", 400, 520, (c, r, W, H) => { c.fillStyle = "#ffb03a"; c.fillRect(0, 0, W, H); c.fillStyle = "#ff6a4a"; c.beginPath(); c.arc(W / 2, 220, 120, 0, 7); c.fill(); c.fillStyle = "#3a2a66"; c.beginPath(); c.moveTo(0, H); c.lineTo(130, 300); c.lineTo(220, 400); c.lineTo(310, 270); c.lineTo(W, H); c.fill(); }, home); po.position.set(-0.85, 2.05, -1.48);
    const pot = cyl(0.2, 0.15, 0.4, col("#e8892c"), 12, home); pot.position.set(-2.1, 0.2, -0.9); for (let i = 0; i < 6; i++) { const l = cyl(0, 0.1, 1.0, col("#39a05a"), 5, home); l.position.set(-2.1 + 0.16 * Math.cos(i), 0.8, -0.9 + 0.16 * Math.sin(i)); l.rotation.set(0.35 * Math.sin(i), 0, -0.35 * Math.cos(i)); }
    // TV
    tbox(2.2, 0.45, 0.5, woodD, [1, 1], home).position.set(0, 0.22, 3.7); tbox(1.86, 1.1, 0.08, col("#1a1824"), [1, 1], home).position.set(0, 1.13, 3.7); tbox(0.5, 0.14, 0.2, col("#1a1824"), [1, 1], home).position.set(0, 0.5, 3.7);
    tbox(0.36, 0.1, 0.26, col("#f4f4fa"), [1, 1], home).position.set(-0.75, 0.5, 3.6);
    const sp = cyl(0.12, 0.12, 0.5, col("#2a2438"), 12, home); sp.position.set(0.85, 0.7, 3.65);
  }
  const homeBig = mkBig(home); homeBig.g.position.set(0.6, 0.52, -0.1); homeBig.g.scale.setScalar(0.85); homeBig.g.rotation.y = -0.25; homeBig.lid.rotation.x = -0.12;

  // ================= STUDIO (x = SX) =================
  const st = new THREE.Group(); st.position.set(SX, 0, 0); scene.add(st);
  const winM = new THREE.MeshBasicMaterial({ color: "#bfe6ff" });
  {
    flat(tbox(12, 0.2, 12, toon("sfloor", { map: P.wood("sf", "#c89a6a") }), [1.8, 1.8], st)).position.set(0, -0.1, 0);
    const w = col("#f0e2c8"), w2 = col("#e4d2b4"), teal = col("#2f8f8a");
    tbox(12, 3.6, 0.2, w, [4, 4], st).position.set(0, 1.8, -5); tbox(12, 0.9, 0.06, teal, [4, 4], st).position.set(0, 0.45, -4.88);
    for (const s of [-1, 1]) tbox(0.2, 3.6, 12, w2, [4, 4], st).position.set(s * 4.5, 1.8, 0); tbox(12, 3.6, 0.2, w2, [4, 4], st).position.set(0, 1.8, 5.6);
    flat(tbox(12, 0.2, 12, col("#fbf2de"), [4, 4], st)).position.set(0, 3.7, 0);
    for (const x of [-2.6, 0, 2.6]) { tbox(1.9, 1.7, 0.1, col("#5a4a3a"), [1, 1], st).position.set(x, 2.05, -4.88); const p = add(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.5), winM), st); p.position.set(x, 2.05, -4.8); p.castShadow = false; tbox(0.06, 1.5, 0.06, col("#5a4a3a"), [1, 1], st).position.set(x, 2.05, -4.78); }
    for (const x of [-1.8, 1.8]) { const c = cyl(0.015, 0.015, 0.7, col("#2a2a30"), 6, st); c.position.set(x, 3.3, -1.5); const l = cyl(0.08, 0.3, 0.24, col("#e8453c"), 14, st); l.position.set(x, 2.9, -1.5); }
    // desks with monitors along the back
    const dk = toon("sdesk", { map: P.wood("sd", "#e0b87a") }), blk = col("#2a2c36");
    const codeT = P.ctex("code", 256, 160, (g, r, W, H) => { g.fillStyle = "#1a1a30"; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { g.fillStyle = ["#3ad0e8", "#ffe066", "#ff7a9a", "#7ae08a"][i % 4]; g.fillRect(14 + (i % 3) * 16, 12 + i * 16, 50 + r() * 120, 8); } }, { repeat: false });
    for (const x of [-2.9, -0.9, 1.1, 3.1]) {
      tbox(1.7, 0.06, 0.8, dk, [1, 1], st).position.set(x, 0.76, -3.6); for (const s of [-1, 1]) tbox(0.06, 0.76, 0.7, blk, [1, 1], st).position.set(x + s * 0.78, 0.38, -3.6);
      tbox(0.8, 0.5, 0.05, blk, [1, 1], st).position.set(x, 1.15, -3.75); tbox(0.08, 0.2, 0.08, blk, [1, 1], st).position.set(x, 0.86, -3.78);
      const s = add(new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.44), unlit("code", { map: codeT })), st); s.position.set(x, 1.15, -3.72); s.castShadow = false;
      const mg = cyl(0.045, 0.045, 0.1, col(["#ff5a6a", "#3ad0e8", "#39c46a", "#ffe066"][Math.round((x + 2.9) / 2)]), 10, st); mg.position.set(x + 0.55, 0.84, -3.45);
    }
    // big table in the middle
    tbox(1.9, 0.07, 1.0, dk, [1, 1], st).position.set(0, 0.865, 0); for (const s of [-1, 1]) for (const z of [-0.4, 0.4]) tbox(0.08, 0.83, 0.08, blk, [1, 1], st).position.set(s * 0.85, 0.415, z);
    flat(tbox(3.4, 0.02, 3.0, col("#3f6fb0"), [1, 1], st)).position.set(0, 0.01, 0.4);
  }
  const big = mkBig(st), small = mkSmall(st);
  // the little wooden fort, 8 pieces that drop in
  const fort = [];
  {
    const g = new THREE.Group(); g.position.set(0.42, 0.9, 0.12); g.scale.setScalar(0.78); st.add(g);
    const P_ = (w, h, d, x, y, z, m = woodM) => { const q = new THREE.Group(); q.position.set(x, y, z); g.add(q); tbox(w, h, d, m, [0.25, 0.25], q); fort.push({ q, y }); return q; };
    P_(0.44, 0.03, 0.34, 0, 0.015, 0, woodD); P_(0.03, 0.2, 0.3, -0.18, 0.13, 0); P_(0.03, 0.2, 0.3, 0.18, 0.13, 0); P_(0.36, 0.2, 0.03, 0, 0.13, -0.14);
    const fr = P_(0.12, 0.2, 0.03, -0.12, 0.13, 0.14); tbox(0.12, 0.2, 0.03, woodM, [0.25, 0.25], fr).position.x = 0.24; tbox(0.36, 0.06, 0.032, woodD, [0.25, 0.25], fr).position.set(0.12, 0.07, 0);
    P_(0.42, 0.03, 0.34, 0, 0.245, 0, woodD);
    const tw = P_(0.16, 0.16, 0.16, 0.08, 0.34, 0); frustum([0, 0], [0.22, 0.22], 0.08, [0, 0], [0.01, 0.01], 0.2, col("#e8453c"), [1, 1], tw);
    const fl = P_(0.012, 0.26, 0.012, -0.13, 0.39, 0, col("#2a2a30")); tbox(0.12, 0.07, 0.01, col("#3ad0e8"), [1, 1], fl).position.set(0.065, 0.09, 0);
  }
  // pizza boxes: one per day
  const pizza = [];
  for (let i = 0; i < 14; i++) { const g = new THREE.Group(); st.add(g); tbox(0.4, 0.04, 0.4, col(i % 2 ? "#f4e6cc" : "#e8d2ac"), [1, 1], g).position.y = 0.02; tbox(0.403, 0.012, 0.403, col("#d6342c"), [1, 1], g).position.y = 0.02; g.rotation.y = ((i * 37) % 11 - 5) * 0.045; pizza.push(g); }

  // ================= OUTSIDE (x = EX) =================
  const ext = new THREE.Group(); ext.position.set(EX, 0, 0); scene.add(ext);
  {
    flat(tbox(600, 0.4, 600, toon("grassE", { map: P.grass() }), [4, 4], ext)).position.set(0, -0.2, 0);
    flat(tbox(3, 0.04, 40, col("#e8dcc4"), [2, 2], ext)).position.set(0, 0.02, 8);
    const glass = toon("glassB", { map: P.ctex("glassB", 256, 256, (g, r, W, H) => { g.fillStyle = "#f4efe2"; g.fillRect(0, 0, W, H); g.fillStyle = "#4aa8d8"; g.fillRect(16, 40, W - 32, 150); g.fillStyle = "#8fd4f4"; g.beginPath(); g.moveTo(40, 190); g.lineTo(120, 40); g.lineTo(170, 40); g.lineTo(90, 190); g.fill(); g.fillStyle = "#3a4a5a"; g.fillRect(W / 2 - 3, 40, 6, 150); }) });
    tbox(22, 10.5, 10, glass, [3.5, 3.5], ext).position.set(0, 5.25, -14); tbox(23, 0.6, 11, col("#2f8f8a"), [4, 4], ext).position.set(0, 10.8, -14);
    tbox(4.6, 3.6, 1.2, col("#e8892c"), [4, 4], ext).position.set(0, 1.8, -8.8); tbox(2.6, 2.8, 0.1, col("#3a4a5a"), [1, 1], ext).position.set(0, 1.4, -8.18);
    const s = label(7.2, 1.8, "gs", 1024, 256, (c, r, W, H) => { c.fillStyle = "#1f2a4a"; c.fillRect(0, 0, W, H); c.strokeStyle = "#ffe066"; c.lineWidth = 12; c.strokeRect(14, 14, W - 28, H - 28); c.fillStyle = "#ffe066"; c.font = `132px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GAME STUDIO", W / 2, H / 2 + 10, W - 80); }, ext, { unlit: true }); s.position.set(0, 4.9, -8.15); tbox(7.5, 2.1, 0.2, col("#1a1c26"), [1, 1], ext).position.set(0, 4.9, -8.3);
    for (const [x, z, k] of [[-5, -5, 0.9], [5.2, -4, 1], [-8, 2, 1.1], [8, 3, 1.1], [-14, -10, 1.3], [14, -12, 1.2]]) tree(x, z, k, ext);
    for (let i = 0; i < 12; i++) for (const s2 of [-1, 1]) { const b = sph(0.34, col(i % 2 ? "#5f9a3c" : "#78ad48"), ext, 9); b.position.set(s2 * 2.1, 0.18, -7 + i * 1.3); }
  }
  hills(EX, 0, 22, 1100);

  // ================= CROWD (x = CX) =================
  const crowd = new THREE.Group(); crowd.position.set(CX, 0, 0); scene.add(crowd);
  const bob = [];
  {
    flat(tbox(900, 0.4, 900, toon("grassE", {}), [4, 4], crowd)).position.set(0, -0.2, 0);
    const base = [new THREE.CylinderGeometry(0.2, 0.3, 0.95, 8), new THREE.SphereGeometry(0.36, 10, 8), new THREE.SphereGeometry(0.38, 10, 5, 0, 6.283, 0, 1.45), new THREE.SphereGeometry(0.05, 6, 4), new THREE.SphereGeometry(0.05, 6, 4), new THREE.BoxGeometry(0.4, 0.16, 0.1)].map((g) => g.toNonIndexed());
    const off = [[0, 0.6, 0], [0, 1.42, 0], [0, 1.47, -0.04], [-0.13, 1.42, 0.34], [0.13, 1.42, 0.34], [0, 0.86, 0.32]];
    const shirts = ["#ff5a6a", "#3ad0e8", "#ffe066", "#7a4af0", "#39c46a", "#ff8a3c", "#f48ac8", "#4a78e8"], skins = ["#f5d2b0", "#e8b48a", "#c08a5c", "#8a5a3c"], hairs = ["#2a1a12", "#5a3a1e", "#c8843a", "#1a1a22"];
    const rr = P.rng(99), G = 10, pos = Array.from({ length: G }, () => []), nor = pos.map(() => []), cl = pos.map(() => []); let n = 0;
    for (let z = -2.2; z > -95; z -= 1.05 + (-z) * 0.012) for (let x = -(6 + -z * 0.55); x <= 6 + -z * 0.55; x += 1.0 + (-z) * 0.006) {
      if (z > -3 && Math.abs(x) < 0.3) continue;
      const px = x + (rr() - 0.5) * 0.5, pz = z + (rr() - 0.5) * 0.5, k = n++ % G, s = 0.95 + rr() * 0.2, cs = [shirts[(rr() * 8) | 0], skins[(rr() * 4) | 0], hairs[(rr() * 4) | 0], "#14101a", "#14101a", "#f4f4fa"];
      base.forEach((g, i) => { if (i >= 3 && pz < -45) return; const p = g.attributes.position, nn = g.attributes.normal, c = new THREE.Color(cs[i]); for (let v = 0; v < p.count; v++) { pos[k].push((p.getX(v) + off[i][0]) * s + px, (p.getY(v) + off[i][1]) * s, (p.getZ(v) + off[i][2]) * s + pz); nor[k].push(nn.getX(v), nn.getY(v), nn.getZ(v)); cl[k].push(c.r, c.g, c.b); } });
    }
    const m = new THREE.MeshToonMaterial({ gradientMap: toon("hfloor").gradientMap, vertexColors: true });
    for (let k = 0; k < G; k++) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos[k], 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor[k], 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl[k], 3)); const q = add(new THREE.Mesh(g, m), crowd); q.frustumCulled = false; bob.push(q); }
  }
  hills(CX, 0, 22, 1100);

  const cDay = new THREE.Color("#bfe6ff"), cDusk = new THREE.Color("#ff9a5a"), cNight = new THREE.Color("#1a2452"), tmp = new THREE.Color();
  return { update(s, f, shot) {
    home.visible = shot.set === "home"; st.visible = shot.set === "studio"; ext.visible = shot.set === "ext"; crowd.visible = shot.set === "crowd";
    homeBig.g.visible = s.homeBox; homeBig.tag.rotation.z = 0.05 * Math.sin(f * 0.08);
    // day cycle in the windows: 0 day .. 1 night
    const n = s.night; tmp.copy(cDay).lerp(cDusk, clamp(n * 2)); if (n > 0.5) tmp.lerp(cNight, clamp(n * 2 - 1)); winM.color.copy(tmp);
    const set = (g, o) => { g.visible = !!o; if (!o) return; g.position.set(...o.p); g.rotation.set(...(o.r || [0, 0, 0])); g.scale.setScalar(o.s ?? 1); };
    set(big.g, s.big); if (s.big) { big.lid.rotation.x = -(s.big.lid || 0); big.tag.visible = (s.big.tag ?? 1) > 0; big.tag.scale.setScalar(Math.max(0.01, s.big.tag ?? 1)); big.tag.rotation.z = s.big.tagR || 0; }
    set(small, s.small);
    fort.forEach((p, i) => { const t = clamp((s.fort - i * 0.1) / 0.2); p.q.visible = t > 0; p.q.position.y = p.y + 0.5 * (1 - t) * (1 - t); });
    pizza.forEach((p, i) => { const t = clamp((s.pizza - i) / 0.9); p.visible = s.pizza > i; p.position.set(0.42, 0.9 + i * 0.042 + 0.7 * (1 - t) * (1 - t), 0.1); });
    bob.forEach((b, i) => { b.position.y = 0.22 * Math.abs(Math.sin(f * 0.2 + i * 0.9)); });
  } };
}
