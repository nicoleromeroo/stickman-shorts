// Snowflakes myth-flip. Sets:
//  park (origin): snowy park, pines, bench, lamp, little houses; falling snow. YOUR sleeve (POV insert) at x=14.
//  1988 storm (x=1000): field hut, table with a microscope, wind-driven snow.
//  glass slide (x=2000): dark stage, lit slide, two hollow hexagonal ice columns.
//  inside a cloud (x=3000): soft cloud walls, two hexagonal plates, a growing 6-arm dendrite.
export default function buildWorld(api) {
  const { THREE, P, scene, camera, toon, unlit, tbox, frustum, cyl, sph, at } = api;
  const ST = 1000, SL = 2000, CL = 3000;
  const snowTex = P.ctex("snowg2", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dde6f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowG2", { map: snowTex });
  const roofSnow = toon("roofS2", { color: "#f2f6ff" });
  const pine = (x, z, s = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    const t = cyl(0.25, 0.35, 1.2, toon("ptr2", { color: "#5a3e2a" }), 8, g); t.position.y = 0.6;
    for (let i = 0; i < 4; i++) {
      const c = cyl(0.1, 2.3 - i * 0.48, 1.7, toon("pn2" + (i % 2), { color: i % 2 ? "#2f6a4a" : "#3a7a52" }), 12, g); c.position.y = 1.5 + i * 1.05;
      const cap = cyl(0.1, 1.2 - i * 0.25, 0.35, roofSnow, 12, g); cap.position.y = 2.2 + i * 1.05;
    }
  };
  const wallCols = ["#c8664a", "#6a8ac8", "#e0b860", "#7aa874"];
  const house = (x, z, ry, v) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const body = tbox(6, 4.6, 5, toon("hw2" + v, { color: wallCols[v % 4] }), [2, 2], g); body.position.y = 2.3;
    frustum([0, 0], [6.6, 5.8], 4.6, [0, 0], [6.6, 0.25], 7.0, roofSnow, [3, 3], g);
    const door = tbox(1.1, 2.1, 0.12, toon("door2", { color: "#5a2e22" }), [1, 1], g); door.position.set(0, 1.05, 2.53);
    for (const wx of [-1.8, 1.8]) { const w = tbox(1.1, 1.0, 0.08, unlit("win2", { color: "#ffd77a" }), [1, 1], g); w.position.set(wx, 3.2, 2.52); }
  };

  // ================= park (origin) =================
  const ground = tbox(600, 1, 600, snowM, [6, 6]); at(ground, 0, -0.5, -40); ground.castShadow = false;
  const path = tbox(70, 0.05, 2.6, toon("pathS", { color: "#dfe6f2" }), [3, 3]); at(path, 0, 0.025, -1.4); path.castShadow = false;
  const wdM = toon("bnch2", { map: P.wood("bn2", "#8a5a34") }), irM = toon("iron2", { color: "#2f3440" });
  const bench = new THREE.Group(); scene.add(bench); bench.position.set(-2.0, 0, -3.6);
  tbox(2.0, 0.08, 0.5, wdM, [1, 1], bench).position.set(0, 0.48, 0);
  tbox(2.0, 0.4, 0.06, wdM, [1, 1], bench).position.set(0, 0.8, -0.24);
  tbox(2.0, 0.06, 0.5, roofSnow, [1, 1], bench).position.set(0, 0.55, 0);
  for (const s of [-0.85, 0.85]) tbox(0.08, 0.48, 0.45, irM, [1, 1], bench).position.set(s, 0.24, 0);
  const lampP = cyl(0.06, 0.08, 3.6, irM, 8); at(lampP, 2.4, 1.8, -4.4);
  const lampH = sph(0.25, unlit("lampH2", { color: "#fff0c0" }), scene, 10); at(lampH, 2.4, 3.7, -4.4);
  for (const [x, z, s] of [[-6, -9, 1.1], [5, -11, 1.3], [-12, -16, 1.4], [10, -20, 1.2], [-3, -22, 1.3], [16, -10, 1.0], [-18, -8, 1.2], [22, -24, 1.3], [-24, -26, 1.1], [7, 9, 1.1], [-8, 8, 1.2], [20, 6, 1.3], [8, 14, 1.0]]) pine(x, z, s);
  house(-14, -34, 0.3, 0); house(-2, -40, 0, 1); house(11, -36, -0.25, 2); house(24, -42, -0.4, 3);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, r = 80 + (i % 5) * 10; pine(Math.cos(a) * r, Math.sin(a) * r - 20, 1.8 + (i % 3) * 0.4); }
  const hm = toon("hillS2", { color: "#e2e9f6" });
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = 380 + (i % 4) * 80; const s = sph(150 + (i % 3) * 50, hm, scene, 14); at(s, Math.cos(a) * r, -80, Math.sin(a) * r - 40); s.scale.y = 0.5; s.castShadow = false; }
  // snowman (generic) for the wide shots
  const smM = toon("smw", { color: "#f6f8ff" });
  const sm = new THREE.Group(); scene.add(sm); sm.position.set(4.2, 0, -6.5);
  sph(0.7, smM, sm, 14).position.y = 0.6; sph(0.5, smM, sm, 14).position.y = 1.55; sph(0.34, smM, sm, 14).position.y = 2.25;
  const nose = cyl(0.0, 0.07, 0.35, toon("carrot", { color: "#f08a2c" }), 8, sm); nose.position.set(0, 2.25, 0.45); nose.rotation.x = Math.PI / 2;
  for (const dx of [-0.12, 0.12]) sph(0.045, toon("coal", { color: "#1b1b2a" }), sm, 8).position.set(dx, 2.36, 0.29);

  // YOUR sleeve (POV insert): navy quilted forearm along z, cuff at the far end, at x=14
  const SLV = [14, 1.25, 4.0];
  const quilt = P.ctex("quilt", 256, 256, (g) => { g.fillStyle = "#24406e"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#1a2f52"; g.lineWidth = 10; for (const y of [0, 128]) { g.beginPath(); g.moveTo(0, y + 64); g.lineTo(256, y + 64); g.stroke(); }
    g.fillStyle = "rgba(255,255,255,0.06)"; for (const y of [20, 148]) g.fillRect(0, y, 256, 30); });
  const sleeve = cyl(0.27, 0.3, 2.4, toon("sleeveM", { map: quilt }), 24); at(sleeve, SLV[0], SLV[1], SLV[2] - 0.6); sleeve.rotation.x = Math.PI / 2;
  const cuff = cyl(0.31, 0.31, 0.16, toon("cuffM", { color: "#f08a2c" }), 24); at(cuff, SLV[0], SLV[1], SLV[2] - 1.85); cuff.rotation.x = Math.PI / 2;
  const mitM = toon("mitM", { color: "#f08a2c" });
  const mit = sph(0.26, mitM, scene, 16); at(mit, SLV[0], SLV[1] - 0.02, SLV[2] - 2.15); mit.scale.set(0.95, 0.7, 1.25);
  const thumb = sph(0.1, mitM, scene, 12); at(thumb, SLV[0] - 0.24, SLV[1] + 0.04, SLV[2] - 2.0); thumb.scale.set(1, 0.8, 1.4);

  // ================= 1988 storm (x=1000) =================
  const g2 = tbox(200, 1, 200, snowM, [6, 6]); at(g2, ST, -0.5, -20); g2.castShadow = false;
  const hutM = toon("hut", { map: P.wood("hut", "#7a5232") });
  const hut = tbox(5, 3.2, 4, hutM, [2, 2]); at(hut, ST - 1.5, 1.6, -6);
  frustum([0, 0], [5.6, 4.6], 0, [0, 0], [5.6, 0.3], 1.6, roofSnow, [3, 3]).position.set(ST - 1.5, 3.2, -6);
  const hutWin = tbox(1.2, 0.9, 0.08, unlit("hutW", { color: "#ffd77a" }), [1, 1]); at(hutWin, ST - 0.4, 1.9, -3.97);
  const hutDoor = tbox(1.0, 2.0, 0.08, toon("hutD", { color: "#4a2e22" }), [1, 1]); at(hutDoor, ST - 2.5, 1.0, -3.97);
  for (const [x, z, s] of [[ST + 5, -10, 1.3], [ST - 7, -9, 1.2], [ST + 8, -4, 1.0], [ST - 9, -2, 1.1], [ST + 3, -16, 1.5], [ST - 4, -18, 1.4]]) pine(x, z, s);
  // table + microscope
  const tbl = new THREE.Group(); scene.add(tbl); tbl.position.set(ST + 0.9, 0, -1.6);
  tbox(1.4, 0.07, 0.8, toon("tblT", { map: P.wood("tb", "#9a6a3a") }), [1, 1], tbl).position.set(0, 0.92, 0);
  for (const [x, z] of [[-0.62, -0.32], [0.62, -0.32], [-0.62, 0.32], [0.62, 0.32]]) tbox(0.06, 0.9, 0.06, irM, [1, 1], tbl).position.set(x, 0.45, z);
  tbox(1.4, 0.05, 0.8, roofSnow, [1, 1], tbl).position.set(0, 0.98, 0);
  const msM = toon("scopeM", { color: "#e8eef6" }), msD = toon("scopeD", { color: "#2f3a52" });
  const ms = new THREE.Group(); tbl.add(ms); ms.position.set(0.2, 1.0, 0);
  tbox(0.36, 0.06, 0.3, msD, [1, 1], ms).position.set(0, 0.03, 0);
  tbox(0.08, 0.42, 0.1, msM, [1, 1], ms).position.set(0, 0.24, -0.1);
  tbox(0.26, 0.03, 0.22, msD, [1, 1], ms).position.set(0, 0.2, 0.02);
  const tube = cyl(0.05, 0.06, 0.34, msM, 12, ms); tube.position.set(0, 0.42, 0.02); tube.rotation.x = -0.35;
  const eyep = cyl(0.035, 0.035, 0.1, msD, 10, ms); eyep.position.set(0, 0.6, -0.05); eyep.rotation.x = -0.35;
  const slideT = tbox(0.16, 0.012, 0.06, unlit("slideG", { color: "#cfe9ff" }), [1, 1], ms); slideT.position.set(0, 0.225, 0.04);

  // ================= glass slide (x=2000) =================
  const stage = tbox(6, 0.4, 5, toon("stage", { color: "#1b2c48" }), [2, 2]); at(stage, SL, -0.2, 0);
  const glow = cyl(1.05, 1.05, 0.02, unlit("lightD", { color: "#fff6d8" }), 40); at(glow, SL, 0.01, 0); glow.castShadow = false;
  const slide = tbox(2.6, 0.04, 1.0, toon("slideM", { color: "#cfe6fb" }), [1, 1]); at(slide, SL, 0.04, 0);
  const iceM = toon("ice", { color: "#f2faff" }), holeM = toon("hole", { color: "#5f86bf" });
  const cols = [];
  for (const [dx, dz] of [[-0.19, 0.06], [0.19, -0.06]]) {
    const g = new THREE.Group(); scene.add(g); g.position.set(SL + dx, 0.06, dz);
    const c = cyl(0.11, 0.11, 0.36, iceM, 6, g); c.position.y = 0.18;
    const h = cyl(0.07, 0.07, 0.365, holeM, 6, g); h.position.y = 0.18;
    cols.push(g);
  }
  // a dark ring around the stage = the microscope's round view
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.75, 9, 64), new THREE.MeshBasicMaterial({ color: "#070b16", fog: false }));
  ring.userData.kind = "soft"; scene.add(ring);

  // ================= inside a cloud (x=3000) =================
  const pw = toon("puffC", { color: "#b8c6e2" }), pw2 = toon("puffC2", { color: "#a6b6d8" });
  const R = P.rng(77);
  for (let i = 0; i < 46; i++) { const a = R() * Math.PI * 2, rr = 7 + R() * 14; const s = sph(1.6 + R() * 3.2, i % 2 ? pw : pw2, scene, 12); at(s, CL + Math.cos(a) * rr, -4 + R() * 12, Math.sin(a) * rr - 6); s.castShadow = false; }
  const cloudP = [];
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: P.cloudTex(60 + i), transparent: true, depthWrite: false, fog: false }));
    m.userData = { kind: "soft", x: CL - 14 + (i % 5) * 7, y: -1 + (i % 3) * 3.5, z: -16 - (i % 2) * 4, s: 14 + (i % 3) * 4 }; m.renderOrder = 3; scene.add(m); cloudP.push(m); }
  const hexPlate = (r, mat) => { const g = new THREE.Group(); scene.add(g); const c = cyl(r, r, r * 0.22, mat, 6, g); c.rotation.x = Math.PI / 2; const inner = cyl(r * 0.55, r * 0.55, r * 0.23, toon("iceIn", { color: "#bcdcff" }), 6, g); inner.rotation.x = Math.PI / 2; return g; };
  const plateA = hexPlate(0.45, iceM), plateB = hexPlate(0.45, iceM);
  // dendrite: centre plate + 6 arms + 2 generations of side branches (all boxes in the local XY plane, facing +z)
  const den = new THREE.Group(); scene.add(den);
  const core = cyl(0.2, 0.2, 0.06, iceM, 6, den); core.rotation.x = Math.PI / 2;
  const arms = [], br1 = [], br2 = [], tips = [];
  const armBox = (parent) => { const pivot = new THREE.Group(); parent.add(pivot); const b = tbox(1, 0.075, 0.045, iceM, [1, 1], pivot); b.position.x = 0.5; return pivot; };
  for (let k = 0; k < 6; k++) {
    const rot = new THREE.Group(); den.add(rot); rot.rotation.z = (k * Math.PI) / 3;
    arms.push(armBox(rot));
    for (const [list, t] of [[br1, 0.42], [br2, 0.72]]) for (const sgn of [-1, 1]) {
      const holder = new THREE.Group(); rot.add(holder); holder.position.x = t; const b = armBox(holder); b.rotation.z = sgn * Math.PI / 3; list.push({ b, holder });
    }
    const tp = cyl(0.07, 0.07, 0.045, iceM, 6, rot); tp.rotation.x = Math.PI / 2; tips.push(tp);
  }

  // ================= falling snow (soft instanced) =================
  const flakeM = new THREE.MeshBasicMaterial({ color: 0xf4f8ff, fog: true });
  const mkField = (n, cx, cz, sx, sz, sy, r, seed, y0 = 0) => {
    const geo = new THREE.SphereGeometry(r, 6, 4), m = new THREE.InstancedMesh(geo, flakeM, n);
    m.userData.kind = "soft"; m.frustumCulled = false; scene.add(m);
    const RR = P.rng(seed), pts = [];
    for (let i = 0; i < n; i++) pts.push([cx + (RR() - 0.5) * sx, RR() * sy, cz + (RR() - 0.5) * sz, 0.6 + RR() * 0.8, RR() * 6.28]);
    return { m, pts, sy, y0 };
  };
  const park = [mkField(2200, 2, -4, 40, 44, 14, 0.035, 7), mkField(600, 0, -20, 140, 120, 50, 0.14, 8), mkField(300, SLV[0], SLV[2] - 1, 6, 6, 4, 0.012, 12)];
  const storm = [mkField(2600, ST, -4, 30, 30, 12, 0.04, 9)];
  const cloudF = [mkField(500, CL, -2, 16, 14, 9, 0.03, 10, -2)];
  const M4 = new THREE.Matrix4(), V = new THREE.Vector3();
  const setFields = (list, f, fall, wind, vis) => {
    for (const F of list) {
      F.m.visible = vis; if (!vis) continue;
      const { m, pts, sy, y0 } = F;
      for (let i = 0; i < pts.length; i++) {
        const [x, yy, z, sp, ph] = pts[i];
        const y = y0 + ((((yy - f * fall * sp) % sy) + sy) % sy);
        const dx = 0.2 * Math.sin(f * 0.04 + ph) + (((wind * f * sp + ph * 3) % 16) + 16) % 16 - 8 * (wind ? 1 : 0);
        const X = x + (wind ? dx : 0.2 * Math.sin(f * 0.04 + ph)), Z = z + 0.12 * Math.cos(f * 0.033 + ph);
        const near = (X - camera.position.x) ** 2 + (y - camera.position.y) ** 2 + (Z - camera.position.z) ** 2 < 1.3;
        M4.makeTranslation(X, near ? -50 : y, Z); m.setMatrixAt(i, M4);
      }
      m.instanceMatrix.needsUpdate = true;
    }
  };

  return {
    update(st, f, shot) {
      const cp = camera.position, L = shot.light;
      setFields(park, f, 0.02, 0, L === "winter");
      setFields(storm, f, 0.05, 0.09, L === "snow");
      setFields(cloudF, f, 0.006, 0, L === "cloudin");
      // slide set
      ring.visible = L === "scope";
      if (ring.visible) { const hh = 0.5 * Math.tan((camera.fov * Math.PI) / 360), r = 0.9 * Math.hypot(hh, hh * 0.5625); V.set(SL, 0.2, 0); ring.position.copy(cp).addScaledVector(V.sub(cp).normalize(), 0.5); ring.lookAt(cp); ring.scale.setScalar(r / 1.75); }
      for (let i = 0; i < 2; i++) { const k = st.cols ? st.cols[i] : 1; cols[i].scale.setScalar(Math.max(0.001, k)); cols[i].rotation.y = 0.3 + f * 0.004 * (i ? -1 : 1); }
      // cloud set
      for (const c of cloudP) { const u = c.userData; c.visible = L === "cloudin"; if (!c.visible) continue; c.position.set(u.x + Math.sin(f * 0.004 + u.x) * 1.5, u.y, u.z); c.scale.set(u.s, u.s, 1); c.lookAt(cp); }
      const pa = st.plateA, pb = st.plateB, d = st.den;
      plateA.visible = !!pa; if (pa) { plateA.position.set(...pa.pos); plateA.scale.setScalar(Math.max(0.001, pa.s)); plateA.rotation.set(pa.tx ?? 0, pa.ty ?? 0, pa.rz ?? 0); }
      plateB.visible = !!pb; if (pb) { plateB.position.set(...pb.pos); plateB.scale.setScalar(Math.max(0.001, pb.s)); plateB.rotation.set(pb.tx ?? 0, pb.ty ?? 0, pb.rz ?? 0); }
      den.visible = !!d;
      if (d) {
        den.position.set(...d.pos); den.rotation.set(d.tx, d.ty, d.rz);
        for (const a of arms) a.scale.set(Math.max(0.001, d.arm), 1, 1);
        for (const t of tips) { t.position.x = d.arm; t.visible = d.arm > 0.05; }
        for (const { b, holder } of br1) { b.scale.set(Math.max(0.001, d.b1 * 0.42), 1, 1); holder.visible = d.b1 > 0.01; }
        for (const { b, holder } of br2) { b.scale.set(Math.max(0.001, d.b2 * 0.26), 1, 1); holder.visible = d.b2 > 0.01; }
      }
    },
  };
}
