// Reindeer eyes world. Sets (far apart, one visible at a time):
//  forest (origin): a summer forest clearing at golden dusk (grass, birches, pines, hills).
//  tundra (x=TX): Arctic snowfield in December twilight (sun below the horizon all day), pines, drifts, low hills.
//  lab (x=EX): a dark "inside the eye" studio: deep backdrop, faint floating dots (the cutaway itself is a card in story.js).
// A torch beam (soft, un-inked cone) is driven by state.beam = { o:[x,y,z], t:[x,y,z], r } in any set.
export const TX = 3000, EX = 6000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph, at } = api;
  const grp = (x, z = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); return g; };

  // ---------- painters ----------
  const snowTex = P.ctex("snowE", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dde6f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowE", { map: snowTex }), roofSnow = toon("capE", { color: "#f2f6ff" });
  const grassM = toon("grassE", { map: P.grass("grE", "#7aa84a") });

  const pine = (x, z, s, parent, snowy) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.25, 0.35, 1.2, toon("ptrE", { color: "#5a3e2a" }), 8, g); t.position.y = 0.6;
    for (let i = 0; i < 4; i++) {
      const c = cyl(0.1, 2.3 - i * 0.48, 1.7, toon("pnE" + (i % 2), { color: i % 2 ? "#2f6a4a" : "#3a7a52" }), 12, g); c.position.y = 1.5 + i * 1.05;
      if (snowy) { const cap = cyl(0.1, 1.2 - i * 0.25, 0.35, roofSnow, 12, g); cap.position.y = 2.2 + i * 1.05; }
    }
  };
  const birch = (x, z, s, parent) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.14, 0.2, 3.4, toon("birchTE", { color: "#f2efe6" }), 8, g); t.position.y = 1.7;
    for (const y of [0.8, 1.6, 2.4]) { const b = tbox(0.3, 0.06, 0.3, toon("birchSE", { color: "#2a2a2a" }), [1, 1], g); b.position.set(0, y, 0); }
    const c = sph(1.4, toon("crE" + (s > 1.1 ? 1 : 0), { color: s > 1.1 ? "#5f9a3e" : "#78b04a" }), g, 10); c.position.y = 4.0; c.scale.set(1, 1.25, 1);
    const c2 = sph(0.95, toon("crE2", { color: "#6aa444" }), g, 9); c2.position.set(0.8, 3.4, 0.4);
  };
  const hillRing = (cx, mat) => { for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = 380 + (i % 4) * 80; const s = sph(150 + (i % 3) * 50, mat, scene, 14); at(s, cx + Math.cos(a) * r, -80, Math.sin(a) * r - 40); s.scale.y = 0.5; s.castShadow = false; } };

  // ================= FOREST (summer dusk) =================
  const forest = grp(0);
  {
    const gnd = tbox(600, 1, 600, grassM, [6, 6], forest); gnd.position.set(0, -0.5, -40); gnd.castShadow = false;
    for (const [x, z, s] of [[-4.5, -8, 1.0], [5.5, -11, 1.2], [-9, -15, 1.3], [10, -18, 1.0], [-1.5, -21, 1.4], [15, -9, 1.1], [-15, -6, 1.2], [3, -27, 1.3], [-20, -24, 1.1], [7, 5, 1.0], [-7, 6, 1.2]]) birch(x, z, s, forest);
    for (const [x, z, s] of [[-6, -12, 1.1], [8, -14, 1.3], [-12, -20, 1.4], [13, -25, 1.2], [0, -30, 1.5]]) pine(x, z, s, forest, false);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = 80 + (i % 5) * 10; pine(Math.cos(a) * r, Math.sin(a) * r - 20, 1.8 + (i % 3) * 0.4, forest, false); }
    for (const [x, z, r, c] of [[-2.6, -3.0, 0.5, "#4f8a3a"], [3.6, -5.2, 0.7, "#5a9a40"], [-1.2, -6.4, 0.6, "#4a8236"], [1.2, 1.6, 0.45, "#5a9a40"]]) { const b = sph(r, toon("bushE" + c, { color: c }), forest, 10); b.position.set(x, r * 0.45, z); }
    for (let i = 0; i < 36; i++) { const x = -6 + (i * 1.37) % 12, z = 1 - ((i * 2.11) % 10);
      const fl = sph(0.06, unlit("flwE" + (i % 3), { color: ["#ffd84a", "#ff8ab8", "#ffffff"][i % 3] }), forest, 6); fl.position.set(x, 0.06, z); fl.castShadow = false; }
  }
  hillRing(0, toon("hillF", { color: "#6f9a52" }));

  // ================= TUNDRA (Arctic December) =================
  const tun = grp(TX);
  {
    const gnd = tbox(600, 1, 600, snowM, [6, 6], tun); gnd.position.set(0, -0.5, -40); gnd.castShadow = false;
    for (const [x, z, s] of [[-7, -12, 1.2], [6, -15, 1.4], [-13, -20, 1.4], [12, -24, 1.2], [-3, -28, 1.5], [17, -14, 1.0], [-18, -11, 1.2], [23, -30, 1.3], [-25, -32, 1.1], [9, 8, 1.1], [-10, 7, 1.2]]) pine(x, z, s, tun, true);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = 80 + (i % 5) * 10; pine(Math.cos(a) * r, Math.sin(a) * r - 20, 1.8 + (i % 3) * 0.4, tun, true); }
    for (const [x, z, r] of [[-3.6, -4.2, 1.0], [4.2, -6.5, 1.3], [-1.0, -8.5, 1.4], [2.6, 2.4, 0.8]]) { const d = sph(r, snowM, tun, 14); d.position.set(x, -r * 0.6, z); d.scale.set(1.8, 1, 1.1); }
  }
  hillRing(TX, toon("hillT", { color: "#c8d4f0" }));
  // stars over the tundra (unlit dots far away)
  const stars = new THREE.Group(); tun.add(stars);
  for (let i = 0; i < 70; i++) { const a = -0.9 + ((i * 0.618) % 1) * 1.8, el = 0.25 + ((i * 0.37) % 1) * 0.9, R = 700;
    const s = sph(1.1 + (i % 3) * 0.6, unlit("starE", { color: "#ffffff", fog: false }), stars, 6); s.position.set(Math.sin(a) * R * Math.cos(el), Math.sin(el) * R, -Math.cos(a) * R * Math.cos(el)); s.castShadow = false; s.userData.kind = "soft"; }

  // ================= LAB (inside the eye) =================
  const lab = grp(EX);
  {
    const back = tbox(40, 30, 1, unlit("labBack", { color: "#0d1630", fog: false }), [1, 1], lab); back.position.set(0, 8, -8); back.castShadow = false;
    const flo = tbox(40, 1, 30, unlit("labFloor", { color: "#121c3a", fog: false }), [1, 1], lab); flo.position.set(0, -2.5, 0); flo.castShadow = false;
    for (let i = 0; i < 40; i++) { const d = sph(0.04 + (i % 3) * 0.02, unlit("labDot" + (i % 2), { color: i % 2 ? "#3a5a9a" : "#5a74b8", fog: false }), lab, 6);
      d.position.set(-5 + ((i * 0.618) % 1) * 10, -0.5 + ((i * 0.37) % 1) * 6, -7 + ((i * 0.29) % 1) * 3.5); d.castShadow = false; d.userData.kind = "soft"; }
  }

  // ================= torch beam =================
  const beamGeo = new THREE.CylinderGeometry(1, 0.04, 1, 28, 1, true); beamGeo.translate(0, 0.5, 0);
  const beamMat = new THREE.MeshBasicMaterial({ color: "#fff1b8", transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beam = new THREE.Mesh(beamGeo, beamMat); add(beam, scene, "soft"); beam.castShadow = false; beam.renderOrder = 2;
  const beamMat2 = beamMat.clone(); beamMat2.opacity = 0.16;
  const core = new THREE.Mesh(beamGeo, beamMat2); add(core, scene, "soft"); core.castShadow = false; core.renderOrder = 3;
  const up = new THREE.Vector3(0, 1, 0), dv = new THREE.Vector3();

  return {
    update(st, f, shot) {
      forest.visible = shot.set === "forest"; tun.visible = shot.set === "tundra"; lab.visible = shot.set === "lab";
      const b = st.beam;
      beam.visible = core.visible = !!b;
      if (b) {
        dv.set(b.t[0] - b.o[0], b.t[1] - b.o[1], b.t[2] - b.o[2]); const len = dv.length(); dv.normalize();
        for (const [m, k] of [[beam, 1], [core, 0.45]]) { m.position.set(...b.o); m.quaternion.setFromUnitVectors(up, dv); m.scale.set(b.r * k, len, b.r * k); }
        beamMat.opacity = 0.2 * (b.a ?? 1); beamMat2.opacity = 0.16 * (b.a ?? 1);
      }
    },
  };
}
