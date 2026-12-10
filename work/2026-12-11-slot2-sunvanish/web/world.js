// What if the Sun vanished: a town park at the origin (cartoon sun in the sky, moon + stars when dark, frost layer),
// outer space at x=5000 (Sun, Earth with ice shell, Moon, dotted orbit, light beam, straight-line trail, a ball for the analogy is in the park),
// a deep-sea vent field at x=7000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph, at, tree, building, hills } = api;
  const SX = 5000, DX = 7000;

  // ================= park (origin) =================
  const ground = tbox(240, 0.4, 240, toon("grass", { map: P.grass() }), [4, 4]); at(ground, 0, -0.2, -40); ground.castShadow = false;
  const path = tbox(60, 0.06, 2.4, toon("path", { map: P.gravel() }), [2, 2]); at(path, 0, 0.03, -1.6); path.castShadow = false;
  const bench = new THREE.Group(); scene.add(bench); bench.position.set(-1.6, 0, -3.4);
  const wdM = toon("bnch", { map: P.wood("bn", "#8a5a34") }), irM = toon("iron", { color: "#2f3440" });
  tbox(2.0, 0.08, 0.5, wdM, [1, 1], bench).position.set(0, 0.48, 0);
  tbox(2.0, 0.4, 0.06, wdM, [1, 1], bench).position.set(0, 0.8, -0.24);
  for (const s of [-0.85, 0.85]) { tbox(0.08, 0.48, 0.45, irM, [1, 1], bench).position.set(s, 0.24, 0); tbox(0.08, 0.5, 0.06, irM, [1, 1], bench).position.set(s, 0.75, -0.26); }
  const lampP = cyl(0.06, 0.08, 3.6, irM, 8); at(lampP, 2.6, 1.8, -4.2);
  const lampH = sph(0.25, unlit("lampH", { color: "#fff0c0" }), scene, 10); at(lampH, 2.6, 3.7, -4.2);
  for (const [x, z, s] of [[-6, -9, 1.1], [5, -11, 1.2], [-12, -16, 1.3], [10, -20, 1.1], [-3, -22, 1.2], [16, -10, 1.0], [-18, -8, 1.2], [22, -24, 1.3], [-24, -26, 1.1], [7, 6, 1.1], [-8, 7, 1.2]]) tree(x, z, s);
  for (let i = 0; i < 6; i++) building(-40 + i * 16, -60, 0, 4, 4 + (i % 3), i);
  hills(0, -40, 24, 1300);
  // pond
  const pond = cyl(5, 5, 0.06, toon("pond", { map: P.water() }), 28); at(pond, 9, 0.03, -7); pond.castShadow = false;
  // frost layer over the grass (fades in)
  const frostM = new THREE.MeshToonMaterial({ color: "#e4f2ff", transparent: true, opacity: 0 });
  frostM.userData.ink = false;
  const frostL = new THREE.Mesh(new THREE.BoxGeometry(80, 0.02, 80), frostM); frostL.position.set(0, 0.09, -20); frostL.userData.kind = "soft"; scene.add(frostL);
  const icePond = cyl(5.02, 5.02, 0.08, toon("icep", { color: "#dff0ff" }), 28); at(icePond, 9, 0.05, -7); icePond.visible = false;
  // the cartoon sun in the park sky + the moon (dark shots) + stars
  const pSunM = new THREE.MeshBasicMaterial({ color: "#ffd94a", fog: false });
  const pSun = new THREE.Mesh(new THREE.SphereGeometry(14, 24, 18), pSunM); pSun.userData.kind = "world"; at(pSun, -70, 95, -230); scene.add(pSun);
  const glowT = P.ctex("glow", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 20, 128, 128, 126); gr.addColorStop(0, "rgba(255,240,170,0.9)"); gr.addColorStop(0.4, "rgba(255,220,120,0.35)"); gr.addColorStop(1, "rgba(255,200,100,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }, { repeat: false });
  const pGlow = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, fog: false })); pGlow.userData.kind = "soft"; pGlow.renderOrder = -5; scene.add(pGlow);
  const moonM = new THREE.MeshBasicMaterial({ color: "#f2f0dc", fog: false });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(18, 24, 18), moonM); moon.userData.kind = "world"; at(moon, -45, 150, -230); scene.add(moon);
  const crM = new THREE.MeshBasicMaterial({ color: "#d4d0b8", fog: false }); const craters = [];
  for (const [dx, dy, r] of [[-5, 5, 4], [6, -2.5, 3], [-2.5, -7, 2.5], [7, 7, 2]]) { const c = new THREE.Mesh(new THREE.CircleGeometry(r, 16), crM); c.userData.kind = "soft"; scene.add(c); craters.push([c, dx, dy]); }
  // stars: one soft mesh of little quads on a big dome (used in the park when dark and in space)
  const starGeo = (n, R, cx, cy, cz, seed, minY = -1) => {
    const r = P.rng(seed), pos = [];
    for (let i = 0; i < n; i++) {
      let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1 || x * x + y * y + z * z < 0.05 || y / Math.sqrt(x * x + y * y + z * z) < minY);
      const l = Math.sqrt(x * x + y * y + z * z); x /= l; y /= l; z /= l;
      const s = R * (0.0025 + r() * 0.003), px = cx + x * R, py = cy + y * R, pz = cz + z * R;
      // quad facing the centre: build from two tangent vectors
      const n0 = new THREE.Vector3(x, y, z), t1 = new THREE.Vector3(0, 1, 0).cross(n0); if (t1.lengthSq() < 0.01) t1.set(1, 0, 0); t1.normalize(); const t2 = n0.clone().cross(t1).normalize();
      const c = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
      for (const [a, b] of c) pos.push(px + (t1.x * a + t2.x * b) * s, py + (t1.y * a + t2.y * b) * s, pz + (t1.z * a + t2.z * b) * s);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); return g;
  };
  const starMat = new THREE.MeshBasicMaterial({ color: "#eef2ff", fog: false, side: THREE.DoubleSide, depthWrite: false });
  const parkStars = new THREE.Mesh(starGeo(700, 1500, 0, 0, 0, 7, 0.08), starMat); parkStars.userData.kind = "soft"; parkStars.frustumCulled = false; parkStars.renderOrder = -6; scene.add(parkStars);
  const spaceStars = new THREE.Mesh(starGeo(1400, 1500, SX, 0, 0, 11), starMat); spaceStars.userData.kind = "soft"; spaceStars.frustumCulled = false; spaceStars.renderOrder = -6; scene.add(spaceStars);
  const deepStars = null;
  // analogy ball on a string (park, day)
  const ball = sph(0.16, toon("ball", { color: "#e2453c" }), scene, 14);
  const strM = toon("str", { color: "#f4f1ea" }); strM.userData.ink = false;
  const str = cyl(0.012, 0.012, 1, strM, 5); str.castShadow = false;

  // ================= space (x=5000) =================
  const sunM = new THREE.MeshBasicMaterial({ color: "#ffd24a", fog: false });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 24), sunM); sun.userData.kind = "world"; at(sun, SX, 0, 0); scene.add(sun);
  const sGlow = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, fog: false })); sGlow.userData.kind = "soft"; sGlow.renderOrder = -4; scene.add(sGlow);
  const earthT = P.ctex("earth", 1024, 512, (g, r, W, H) => {
    g.fillStyle = "#2f7fd0"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#3a8ae0"; for (let i = 0; i < 40; i++) g.fillRect(r() * W, r() * H, 60, 4);
    const land = (cx, cy, s, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283, rr = s * (0.7 + 0.5 * Math.sin(i * 2.1 + cx)); g.lineTo(cx + Math.cos(a) * rr * 1.3, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); g.strokeStyle = "#1e4a2a"; g.lineWidth = 4; g.stroke(); };
    for (const [x, y, s] of [[180, 200, 70], [230, 330, 50], [520, 170, 80], [560, 300, 60], [700, 210, 90], [860, 340, 55], [420, 260, 30], [960, 150, 40]]) land(x, y, s, r() > 0.5 ? "#5fae4a" : "#78b858");
    g.fillStyle = "#e2c48a"; g.beginPath(); g.ellipse(560, 230, 40, 22, 0, 0, 7); g.fill();
    g.fillStyle = "#f4f8ff"; g.fillRect(0, 0, W, 38); g.fillRect(0, H - 38, W, 38);
    g.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(r() * W, 60 + r() * (H - 120), 50 + r() * 40, 10, 0, 0, 7); g.fill(); }
  }, { repeat: false });
  const earthM = toon("earthM", { map: earthT });
  const earth = sph(1, earthM, scene, 32);
  const iceM = new THREE.MeshToonMaterial({ color: "#eef8ff", transparent: true, opacity: 0, map: P.ctex("iceT", 512, 256, (g, r, W, H) => { g.fillStyle = "#f2f8ff"; g.fillRect(0, 0, W, H); g.strokeStyle = "#a8cce8"; g.lineWidth = 3; for (let i = 0; i < 40; i++) { g.beginPath(); let x = r() * W, y = r() * H; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 60; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); } }, { repeat: false }) });
  iceM.userData.ink = false;
  const ice = new THREE.Mesh(new THREE.SphereGeometry(1.015, 32, 24), iceM); ice.userData.kind = "soft"; earth.add(ice);
  const eMoon = sph(0.27, toon("emoon", { color: "#d8d6c8" }), scene, 16);
  const dotM = new THREE.MeshBasicMaterial({ color: "#8fa8ff", fog: false });
  const orbitR = 28, orbitDots = [];
  for (let i = 0; i < 160; i++) { const a = (i / 160) * Math.PI * 2; const d = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), dotM); d.userData.kind = "soft"; d.position.set(SX + Math.sin(a) * orbitR, 0, Math.cos(a) * orbitR); scene.add(d); orbitDots.push(d); }
  const ghostM = new THREE.MeshBasicMaterial({ color: "#5a6a9a", fog: false }), ghost = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; const d = new THREE.Mesh(new THREE.SphereGeometry(0.2, 6, 4), ghostM); d.userData.kind = "soft"; d.position.set(SX + Math.sin(a) * 5, 0, Math.cos(a) * 5); scene.add(d); ghost.push(d); }
  const trailM = new THREE.MeshBasicMaterial({ color: "#ffe066", fog: false }); const trail = [];
  for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.4, 6, 4), trailM); d.userData.kind = "soft"; d.visible = false; scene.add(d); trail.push(d); }
  // light beam (last sunlight travelling to Earth)
  const beamM = new THREE.MeshBasicMaterial({ color: "#fff0a0", fog: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1, 16), beamM); beam.userData.kind = "soft"; beam.rotation.x = Math.PI / 2; scene.add(beam);
  const bGlow = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: glowT, transparent: true, depthWrite: false, fog: false })); bGlow.userData.kind = "soft"; scene.add(bGlow);

  // ================= deep sea (x=7000) =================
  const sandT = P.ctex("seaSand", 512, 512, (g, r, W, H) => { g.fillStyle = "#2c3a4a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { g.fillStyle = r() > 0.5 ? "#34465a" : "#243242"; g.fillRect(r() * W, r() * H, 10, 6); } });
  const floor = tbox(80, 0.4, 80, toon("seaF", { map: sandT }), [4, 4]); at(floor, DX, -0.2, -20); floor.castShadow = false;
  const rockM = [toon("rk1", { color: "#3a4452" }), toon("rk2", { color: "#4a3e3a" })];
  for (let i = 0; i < 14; i++) { const r = sph(1, rockM[i % 2], scene, 10); at(r, DX - 9 + ((i * 37) % 18), 0, -4 - ((i * 23) % 16)); r.scale.set(0.6 + (i % 3) * 0.4, 0.4 + (i % 2) * 0.3, 0.6 + (i % 4) * 0.2); }
  const ventM = toon("vent", { color: "#5a4a44" }), ventD = toon("ventD", { color: "#3e3430" }), hotM = new THREE.MeshBasicMaterial({ color: "#ff8a2a", fog: false });
  const vents = [[0, -3.2, 1.0], [2.6, -6.5, 1.4], [-2.8, -7.2, 1.2], [-0.6, -11, 1.6]];
  const hots = [];
  for (const [x, z, s] of vents) {
    const a = cyl(0.55 * s, 0.85 * s, 1.2 * s, ventM, 10); at(a, DX + x, 0.6 * s, z);
    const b = cyl(0.38 * s, 0.55 * s, 1.0 * s, ventD, 10); at(b, DX + x + 0.05, 1.7 * s, z);
    const c = cyl(0.26 * s, 0.38 * s, 0.7 * s, ventM, 10); at(c, DX + x, 2.55 * s, z);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.22 * s, 12, 8), hotM); h.userData.kind = "soft"; at(h, DX + x, 2.92 * s, z); scene.add(h); hots.push(h);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.4 * s, 1.4 * s), new THREE.MeshBasicMaterial({ map: P.ctex("hotG", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, "rgba(255,170,60,0.85)"); gr.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }, { repeat: false }), transparent: true, depthWrite: false, fog: false }));
    gl.userData.kind = "soft"; gl.userData.base = [DX + x, 2.95 * s, z]; gl.position.set(DX + x, 2.95 * s, z); scene.add(gl); hots.push(gl);
  }
  // no point light (it leaked into every set)

  const camV = new THREE.Vector3();
  return {
    update(st, f, shot) {
      const L = shot.light, dark = L === "void";
      pSun.visible = pGlow.visible = (L === "day") && !st.noParkSun;
      camV.copy(api.camera.position);
      pGlow.position.copy(pSun.position); pGlow.lookAt(camV);
      moon.visible = dark && st.moon !== undefined; craters.forEach(([c]) => (c.visible = moon.visible));
      if (moon.visible) { const k = st.moon; moonM.color.setRGB(0.15 + 0.8 * k, 0.16 + 0.78 * k, 0.26 + 0.6 * k); crM.color.setRGB(0.12 + 0.71 * k, 0.13 + 0.69 * k, 0.21 + 0.51 * k);
        craters.forEach(([c, dx, dy]) => { c.position.set(moon.position.x + dx, moon.position.y + dy, moon.position.z + 17.0); c.lookAt(camV); }); }
      parkStars.visible = dark; spaceStars.visible = L === "space" || L === "spacedark";
      frostM.opacity = st.frost ?? 0; frostL.visible = (st.frost ?? 0) > 0.01; icePond.visible = (st.frost ?? 0) > 0.5;
      // ball analogy
      const bv = !!st.ball; ball.visible = bv; str.visible = bv && !!st.ball.str;
      if (bv) { ball.position.set(...st.ball.pos); if (st.ball.str) { const h = new THREE.Vector3(...st.ball.hand), b = ball.position, d = b.clone().sub(h); str.position.copy(h).addScaledVector(d, 0.5); str.scale.set(1, d.length(), 1); str.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } }
      // space
      const ss = st.sun ?? 1; sun.visible = ss > 0.01; sun.scale.setScalar(Math.max(0.001, ss)); sGlow.visible = ss > 0.01; sGlow.scale.setScalar(Math.max(0.001, ss)); sGlow.position.set(SX, 0, 0); sGlow.lookAt(camV);
      earth.visible = !!st.earth; eMoon.visible = !!st.earth && !!st.showMoon; if (st.earth) { earth.position.set(...st.earth); earth.rotation.y = f * 0.004; earth.scale.setScalar(st.earthS ?? 1); }
      earthM.color.set(st.earthDim ? "#a8b4e0" : "#ffffff");
      iceM.opacity = st.ice ?? 0; ice.visible = (st.ice ?? 0) > 0.01;
      if (st.earth) eMoon.position.set(st.earth[0] + 2.4 * Math.cos(f * 0.01 + 1), 0.3, st.earth[2] + 2.4 * Math.sin(f * 0.01 + 1));
      orbitDots.forEach((d) => (d.visible = !!st.orbit)); ghost.forEach((d) => (d.visible = !!st.orbit));
      trail.forEach((d, i) => { if (!st.trail) { d.visible = false; return; } const t = i * 1.2; d.visible = t < st.trail.len; d.position.set(st.trail.p0[0] + st.trail.dir[0] * t, 0, st.trail.p0[2] + st.trail.dir[2] * t); });
      beam.visible = bGlow.visible = !!st.beam;
      if (st.beam) { const [z0, z1] = st.beam; beam.position.set(SX, 0, (z0 + z1) / 2); beam.scale.set(1, Math.max(0.01, z1 - z0), 1); bGlow.position.set(SX, 0, z0); bGlow.lookAt(camV); }
      // deep sea
      hots.forEach((h, i) => { if (h.userData.base) { h.lookAt(camV); const k = 1 + 0.12 * Math.sin(f * 0.25 + i); h.scale.set(k, k, 1); } });
    },
  };
}
