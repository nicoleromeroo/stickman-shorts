// SNOW DAY (Part 6, finale) — adds the paper rip (st.rip), the warm morning room (st.warm), a living room with the tree (x=3000),
// the macro shelf with the snow globe (x=2000) and normal, falling snow outside the bedroom window.
// SNOW DAY (Part 5) — adds the gift-paper gores around the dome (st.paper 0..1, st.crinkle), music notes anywhere (st.noteBase),
// frozen flakes (st.freeze). Part 4 added the brass hatch in the town square (0,-33) and the gear chamber under the town at x=-1000.
// SNOW DAY (Part 3) — same town as Parts 1-2, now inside a glass dome (centre (0,0,-10), R=40): the road ends at the glass (z=30);
// beyond it a blurry giant room (soft planes: lamp, shelf edge, shiny wrapping paper) on a big backdrop sphere.
// Part 1 notes: the snowy town at the origin (street along z, 6 houses with ONE lit window in the same spot,
// big pine, lamp, bus stop), your bedroom at x=1000 with a window onto a small snowy backdrop.
// Snow drifts UP everywhere (instanced soft flakes). In the sky: a sliding dark shape and the giant blurry eye (soft planes).
export default function buildWorld(api) {
  const { THREE, P, scene, camera, toon, unlit, tbox, frustum, cyl, sph, at } = api;
  const B = 1000;
  const snowTex = P.ctex("snowg", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dfe7f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowG", { map: snowTex });
  const roofSnow = toon("roofS", { color: "#f2f6ff" });
  const glowM = unlit("winLit", { color: "#ffd77a" });
  const darkWin = toon("winDark", { color: "#22305a" });
  const frameM = toon("wfr", { color: "#f4efe4" });
  const wallCols = ["#c8664a", "#6a8ac8", "#e0b860", "#7aa874", "#b07ab8", "#d89a6a"];
  const lit = [];

  // ---------- house: facade at local +z, the lit window is ALWAYS upper-left (local) ----------
  const house = (x, z, ry, v, parent = scene) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
    const body = tbox(6, 4.6, 5, toon("hw" + v, { color: wallCols[v % 6] }), [2, 2], g); body.position.y = 2.3;
    frustum([0, 0], [6.6, 5.8], 4.6, [0, 0], [6.6, 0.25], 7.0, roofSnow, [3, 3], g);
    const eave = tbox(6.7, 0.18, 5.9, toon("eave", { color: "#5a3a2e" }), [2, 2], g); eave.position.y = 4.62;
    const ch = tbox(0.6, 1.6, 0.6, toon("chim", { color: "#8a4a3a" }), [1, 1], g); ch.position.set(1.8, 6.4, -0.8);
    const door = tbox(1.1, 2.1, 0.12, toon("door" + (v % 3), { color: ["#5a2e22", "#2e3a5a", "#2e5a3a"][v % 3] }), [1, 1], g); door.position.set(0, 1.05, 2.53);
    const knob = sph(0.06, toon("knob", { color: "#e0c060" }), g, 8); knob.position.set(0.38, 1.05, 2.62);
    const step = tbox(1.6, 0.18, 0.7, snowM, [2, 2], g); step.position.set(0, 0.09, 2.85);
    for (const [wx, wy, isLit] of [[-1.7, 3.5, true], [1.7, 3.5, false], [-1.9, 1.45, false], [1.9, 1.45, false]]) {
      const w = tbox(1.1, 1.0, 0.08, isLit ? glowM : darkWin, [1, 1], g); w.position.set(wx, wy, 2.52);
      for (const [dx, dy, ww, hh] of [[0, 0.54, 1.26, 0.1], [0, -0.54, 1.26, 0.1], [-0.58, 0, 0.1, 1.1], [0.58, 0, 0.1, 1.1], [0, 0, 0.06, 1.0]]) { const b = tbox(ww, hh, 0.1, frameM, [1, 1], g); b.position.set(wx + dx, wy + dy, 2.56); }
      const sill = tbox(1.3, 0.1, 0.25, roofSnow, [1, 1], g); sill.position.set(wx, wy - 0.6, 2.65);
      if (isLit) lit.push(w);
    }
    return g;
  };
  const pine = (x, z, s = 1, parent = scene) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.25, 0.35, 1.2, toon("ptr", { color: "#5a3e2a" }), 8, g); t.position.y = 0.6;
    for (let i = 0; i < 4; i++) {
      const c = cyl(0.1, 2.3 - i * 0.48, 1.7, toon("pn" + (i % 2), { color: i % 2 ? "#2f6a4a" : "#3a7a52" }), 12, g); c.position.y = 1.5 + i * 1.05;
      const cap = cyl(0.1, 1.2 - i * 0.25, 0.35, roofSnow, 12, g); cap.position.y = 2.2 + i * 1.05;
    }
    return g;
  };

  // ================= town (origin) =================
  const DC = [0, -10], R = 40;
  const ground = cyl(R + 0.3, R + 0.3, 1, snowM, 64); at(ground, DC[0], -0.5, DC[1]); ground.castShadow = false;
  const baseRim = cyl(R + 1.2, R + 1.6, 3.2, toon("baseW", { map: P.wood("gb", "#6a3e22") }), 64); at(baseRim, DC[0], -2.15, DC[1]);
  const road = tbox(6, 0.04, 78, toon("road", { color: "#e6ecf7" }), [3, 3]); at(road, 0, 0.02, -9.5); road.castShadow = false;
  for (const s of [-1, 1]) { const kerb = tbox(0.3, 0.16, 78, toon("kerb", { color: "#d4dceb" }), [2, 2]); at(kerb, s * 3.15, 0.08, -9.5); }
  let v = 0;
  for (const z of [0, -12, -24]) { house(8.2, z, -Math.PI / 2, v++); house(-8.2, z, Math.PI / 2, v++); }
  pine(9, -45, 2.0); // Part 6: the big pine stands aside so the rip, the eye and the face fill the sky
  for (const [x, z, s] of [[-14, -40, 1.3], [14, -38, 1.2], [-16, 10, 1.1], [15, 13, 1.3], [-7, 22, 1.0], [8, 21, 1.2], [-22, -12, 1.4], [22, -20, 1.3], [-20, 16, 1.2], [26, 2, 1.1], [-12, -44, 1.3], [12, -46, 1.2]]) pine(x, z, s);
  // street lamp
  const poleM = toon("pole", { color: "#2a2e3a" });
  const pole = cyl(0.08, 0.1, 4.2, poleM, 8); at(pole, 3.4, 2.1, -6);
  const arm = tbox(0.8, 0.08, 0.08, poleM, [1, 1]); at(arm, 3.05, 4.15, -6);
  const lampG = sph(0.28, unlit("lampG", { color: "#ffe6a0" }), scene, 12); at(lampG, 2.7, 3.95, -6);
  // bus stop (Part 2 uses it): shelter, bench, sign
  const BS = [-3.9, -16];
  const shM = toon("shel", { color: "#3a5a7a" });
  for (const [dx, dz] of [[-1.3, -0.6], [1.3, -0.6], [-1.3, 0.6], [1.3, 0.6]]) { const p = cyl(0.05, 0.05, 2.5, shM, 6); at(p, BS[0] + dz, 1.25, BS[1] + dx); }
  const roofB = tbox(1.6, 0.12, 3.0, shM, [1, 1]); at(roofB, BS[0], 2.55, BS[1]);
  const roofBS = tbox(1.6, 0.1, 3.0, roofSnow, [1, 1]); at(roofBS, BS[0], 2.66, BS[1]);
  const backB = tbox(0.06, 1.7, 2.6, unlit("glassB", { color: "#9ab8d8" }), [1, 1]); at(backB, BS[0] - 0.6, 1.25, BS[1]);
  const bench = tbox(0.45, 0.08, 2.2, toon("bench", { map: P.wood("bn", "#8a5a34") }), [1, 1]); at(bench, BS[0] - 0.3, 0.5, BS[1]);
  const signP = cyl(0.05, 0.05, 2.8, poleM, 6); at(signP, BS[0] + 0.6, 1.4, BS[1] + 2.0);
  const signB = tbox(0.08, 0.6, 0.6, unlit("busS", { map: P.signTex("bus", "BUS", "#2f8a4a", "#fbf7ec", 256, 256, "bold 110px Arial Black, Impact, sans-serif") }), [0.6, 0.6]); at(signB, BS[0] + 0.6, 2.75, BS[1] + 2.0);

  // timetable board on the bus-stop pole (faces +x, the road; no text, the insert card carries the words)
  const ttTex = P.ctex("ttB", 256, 300, (g) => { g.fillStyle = "#1f4a3a"; g.fillRect(0, 0, 256, 300); g.fillStyle = "#2f8a4a"; g.fillRect(0, 0, 256, 60);
    g.fillStyle = "#fbf7ec"; g.fillRect(40, 22, 176, 16); g.fillStyle = "#ffe066"; g.fillRect(30, 110, 130, 22); g.fillStyle = "rgba(184,216,196,0.35)"; for (const y of [170, 210, 250]) g.fillRect(30, y, 196, 6); }, { repeat: false });
  const tt = tbox(0.06, 0.62, 0.52, unlit("ttM", { map: ttTex }), [0.52, 0.62]); at(tt, BS[0] + 0.66, 1.75, BS[1] + 2.0);
  // ================= bedroom (x=1000) =================
  const wallM = toon("bedW", { color: "#4a5a9a" });
  const fl = tbox(9, 0.3, 8, toon("bedF", { map: P.carpet() }), [2, 2]); at(fl, B, -0.15, 0); fl.castShadow = false;
  // back wall at z=-3 with a window hole x in [B+0.5, B+2.1], y in [1.2, 2.6]
  const wx0 = B + 0.5, wx1 = B + 2.1, wy0 = 1.2, wy1 = 2.6, H = 3.6;
  const wpart = (x0, x1, y0, y1) => { const b = tbox(x1 - x0, y1 - y0, 0.3, wallM, [3, 3]); at(b, (x0 + x1) / 2, (y0 + y1) / 2, -3.0); b.castShadow = false; };
  wpart(B - 4.5, wx0, 0, H); wpart(wx1, B + 4.5, 0, H); wpart(wx0, wx1, 0, wy0); wpart(wx0, wx1, wy1, H);
  for (const s of [-1, 1]) { const sw = tbox(0.3, H, 8, wallM, [3, 3]); at(sw, B + s * 4.5, H / 2, 0); sw.castShadow = false; }
  const ceil = tbox(9, 0.2, 8, toon("ceil", { color: "#e8e2f0" }), [4, 4]); at(ceil, B, H + 0.1, 0); ceil.castShadow = false;
  for (const [dx, dy, w, h] of [[0, 0.75, 1.8, 0.12], [0, -0.75, 1.8, 0.12], [-0.85, 0, 0.12, 1.6], [0.85, 0, 0.12, 1.6], [0, 0, 0.07, 1.4]]) { const b = tbox(w, h, 0.36, frameM, [1, 1]); at(b, B + 1.3 + dx, 1.9 + dy, -2.98); }
  const sillR = tbox(1.9, 0.08, 0.4, frameM, [1, 1]); at(sillR, B + 1.3, 1.16, -2.75);
  const bed = tbox(2.4, 0.5, 1.6, toon("bedB", { map: P.wood("bd", "#8a5a34") }), [1, 1]); at(bed, B - 2.0, 0.25, -1.9);
  const duvet = tbox(2.3, 0.18, 1.5, toon("duv", { color: "#e2453c" }), [1, 1]); at(duvet, B - 1.95, 0.58, -1.9);
  const pillow = tbox(0.7, 0.18, 0.9, toon("pil", { color: "#f4f1ea" }), [1, 1]); at(pillow, B - 2.85, 0.72, -1.9);
  const nst = tbox(0.6, 0.7, 0.5, toon("nst", { map: P.wood("ns", "#6a4a2a") }), [1, 1]); at(nst, B - 3.6, 0.35, -2.3);
  const lamp = sph(0.16, unlit("lampB", { color: "#ffd890" }), scene, 12); at(lamp, B - 3.6, 0.95, -2.3);
  const poster = tbox(0.9, 1.1, 0.02, toon("post", { map: P.ctex("snowp", 256, 320, (g) => { g.fillStyle = "#2f8a8a"; g.fillRect(0, 0, 256, 320); g.fillStyle = "#ffe066"; g.beginPath(); g.arc(128, 120, 60, 0, 7); g.fill(); g.fillStyle = "#f4f1ea"; g.fillRect(0, 230, 256, 90); }, { repeat: false }) }), [0.9, 1.1]); at(poster, B - 1.6, 2.2, -2.83);
  const desk = tbox(1.4, 0.75, 0.6, toon("desk", { map: P.wood("dk", "#9a6a3a") }), [1, 1]); at(desk, B + 3.4, 0.375, -2.4);
  // outside the window: snowy slope + two little houses with the same lit window
  const og = tbox(80, 0.5, 40, snowM, [6, 6]); at(og, B, -0.25, -25); og.castShadow = false;
  house(B - 4, -16, 0, 2); house(B + 7, -19, -0.2, 4); house(B + 18, -24, -0.3, 0);
  for (const [x, z, s] of [[B - 10, -14, 1.2], [B + 2, -12, 0.9], [B + 13, -14, 1.1], [B - 2, -28, 1.4]]) pine(x, z, s);


  // ================= flakes drifting UP (soft, not inked) =================
  const flakeM = new THREE.MeshBasicMaterial({ color: 0xf4f8ff, fog: true });
  const mkField = (n, cx, cz, sx, sz, sy, r, seed) => {
    const geo = new THREE.SphereGeometry(r, 6, 4), m = new THREE.InstancedMesh(geo, flakeM, n);
    m.userData.kind = "soft"; m.frustumCulled = false; scene.add(m);
    const Rn = P.rng(seed), pts = [];
    for (let i = 0; i < n; i++) { const x = cx + (Rn() - 0.5) * sx, z = cz + (Rn() - 0.5) * sz, rr = Math.hypot(x - DC[0], z - DC[1]); if (rr > R - 0.6) { Rn(); Rn(); Rn(); continue; }
      const top = Math.min(sy, Math.sqrt(R * R - rr * rr) - 0.4); pts.push([x, Rn() * top, z, 0.6 + Rn() * 0.8, Rn() * 6.28, top]); }
    m.count = pts.length;
    return { m, pts, sy };
  };
  const fields = [mkField(2600, 0, 4, 44, 60, 16, 0.045, 7), mkField(700, 0, -10, 80, 80, 40, 0.085, 8)];
  // flakes pressed against the glass near the road end, crawling slowly up its inside
  const gN = 1400, gM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 4), flakeM, gN); gM.userData.kind = "soft"; gM.frustumCulled = false; scene.add(gM);
  const GR = P.rng(11), gPts = []; for (let i = 0; i < gN; i++) gPts.push([(GR() - 0.5) * (i % 3 ? 0.16 : 0.6), GR() * 14, 0.3 + GR() * 0.9]);
  const M4 = new THREE.Matrix4();

  // ================= sky things: sliding shape, clouds, the giant eye =================
  const soft = (key, w, h, draw) => { const t = P.ctex(key, w, h, draw, { repeat: false }); return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }); };
  const shape = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), soft("shapeT", 512, 512, (g) => {
    g.filter = "blur(26px)"; g.fillStyle = "rgba(8,12,28,0.92)"; g.beginPath(); g.ellipse(256, 270, 190, 150, 0.2, 0, 7); g.fill();
    g.beginPath(); g.ellipse(140, 170, 80, 60, 0, 0, 7); g.fill(); g.filter = "none";
  }));
  shape.userData.kind = "soft"; shape.renderOrder = 4; scene.add(shape);
  const eyeTex = (open) => P.ctex("eye" + open, 1024, 640, (g) => {
    g.filter = "blur(14px)";
    const sk = g.createRadialGradient(512, 320, 60, 512, 320, 470); sk.addColorStop(0, "rgba(214,160,122,1)"); sk.addColorStop(0.65, "rgba(196,140,104,0.95)"); sk.addColorStop(1, "rgba(160,110,90,0)");
    g.fillStyle = sk; g.beginPath(); g.ellipse(512, 320, 500, 300, 0, 0, 7); g.fill();
    const hgt = 170 * open;
    if (open > 0.05) {
      g.save(); g.beginPath(); g.moveTo(170, 320); g.quadraticCurveTo(512, 320 - 2 * hgt, 854, 320); g.quadraticCurveTo(512, 320 + 2 * hgt * 0.8, 170, 320); g.closePath(); g.clip();
      g.fillStyle = "#f3ebe2"; g.fillRect(0, 0, 1024, 640);
      const ir = g.createRadialGradient(512, 318, 20, 512, 318, 150); ir.addColorStop(0, "#3a2210"); ir.addColorStop(0.35, "#7a4a22"); ir.addColorStop(0.8, "#a8703a"); ir.addColorStop(1, "#4a2a14");
      g.fillStyle = ir; g.beginPath(); g.arc(512, 318, 150, 0, 7); g.fill();
      g.fillStyle = "#120a06"; g.beginPath(); g.arc(512, 318, 62, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(470, 280, 26, 0, 7); g.fill();
      g.restore();
    }
    g.strokeStyle = "rgba(70,40,30,0.85)"; g.lineWidth = 22; g.beginPath(); g.moveTo(170, 320); g.quadraticCurveTo(512, 320 - 2 * hgt - 6, 854, 320); g.stroke();
    g.filter = "none";
  }, { repeat: false });
  const eyeMat = new THREE.MeshBasicMaterial({ map: eyeTex(0), transparent: true, depthWrite: false, fog: false });
  const eye = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.625), eyeMat); eye.userData.kind = "soft"; eye.renderOrder = 2; scene.add(eye);
  const EYE_POS = new THREE.Vector3(-6, 70, -170);
  const cloudPlanes = [];
  const CP = [[-60, 58, -150, 70], [40, 50, -148, 80], [-20, 92, -152, 70], [55, 95, -155, 60], [-75, 100, -160, 60], [5, 40, -140, 60], [-45, 70, -146, 40], [35, 74, -146, 40]];
  CP.forEach(([x, y, z, s], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: P.cloudTex(30 + i, { lit: "#8494c2", mid: "#5e70a2", shade: "#3f4f82" }), transparent: true, depthWrite: false, fog: false }));
    m.userData = { kind: "soft", x, y, z, s }; m.renderOrder = 3; scene.add(m); cloudPlanes.push(m);
  });

  // ================= the glass dome + the giant room beyond =================
  const drift = new THREE.Mesh(new THREE.TorusGeometry(R - 0.2, 0.7, 10, 96), snowM); drift.rotation.x = Math.PI / 2; drift.scale.z = 0.55; at(drift, DC[0], 0, DC[1]);
  drift.userData.kind = "world"; drift.receiveShadow = true; scene.add(drift);
  const glassT = P.ctex("glassT", 1024, 512, (g) => {
    g.clearRect(0, 0, 1024, 512); g.fillStyle = "rgba(190,215,255,0.07)"; g.fillRect(0, 0, 1024, 512);
    g.filter = "blur(6px)";
    for (const [x, w, a] of [[230, 40, 0.6], [292, 12, 0.75], [600, 60, 0.45], [680, 14, 0.7], [880, 26, 0.5], [90, 18, 0.5], [760, 30, 0.45], [420, 20, 0.5]]) {
      g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.moveTo(x, 40); g.lineTo(x + w, 40); g.lineTo(x + w + 60, 470); g.lineTo(x + 60, 470); g.closePath(); g.fill();
    }
    g.filter = "blur(4px)";
    // window-shaped reflections + latitude arcs around the +z side (u = 0.25 -> x = 256) so the curve reads
    g.fillStyle = "rgba(255,255,255,0.42)"; for (const [x, y, w, h] of [[236, 330, 18, 120], [258, 330, 18, 120], [236, 455, 18, 40], [258, 455, 18, 40]]) g.fillRect(x, y, w, h);
    g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 6; for (const [y, a, b] of [[250, 150, 360], [300, 190, 330], [200, 120, 400]]) { g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.stroke(); }
    g.fillStyle = "rgba(255,240,200,0.28)"; g.beginPath(); g.ellipse(300, 160, 26, 60, 0, 0, 7); g.fill();
    g.filter = "none"; const fb = g.createLinearGradient(0, 498, 0, 512); fb.addColorStop(0, "rgba(235,245,255,0)"); fb.addColorStop(1, "rgba(240,248,255,0.6)"); g.fillStyle = fb; g.fillRect(0, 498, 1024, 14);
  }, { repeat: false });
  const glassM = new THREE.MeshBasicMaterial({ map: glassT, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2), glassM);
  dome.position.set(DC[0], 0, DC[1]); dome.userData.kind = "soft"; dome.renderOrder = 6; scene.add(dome);
  // giant blurry room: backdrop sphere (night-blue ceiling, warm wall, dark shelf below)
  const roomT = P.ctex("roomT", 512, 1024, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 1024);
    gr.addColorStop(0, "#0e1d3c"); gr.addColorStop(0.32, "#23335a"); gr.addColorStop(0.47, "#5a4a5a"); gr.addColorStop(0.52, "#6a4c40"); gr.addColorStop(0.56, "#3a2418"); gr.addColorStop(1, "#1a100c");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 1024);
  }, { repeat: false });
  const back = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 24), new THREE.MeshBasicMaterial({ map: roomT, side: THREE.BackSide, fog: false, depthWrite: false }));
  back.position.set(0, 0, -10); back.userData.kind = "soft"; back.renderOrder = -5; scene.add(back);
  const softP = (key, w, h, draw, pos, sx, sy) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), soft(key, w, h, draw)); m.position.set(...pos); m.scale.set(sx, sy, 1); m.rotation.y = Math.PI; m.userData.kind = "soft"; m.renderOrder = 1; scene.add(m); return m; };
  // the shelf top the globe sits on (a blurry wood plank running across, just below the base)
  const shelf = softP("shelfT", 1024, 256, (g) => { g.filter = "blur(10px)"; g.fillStyle = "#7a4a2a"; g.fillRect(-40, 70, 1104, 90); g.fillStyle = "#a8683a"; g.fillRect(-40, 60, 1104, 22); g.fillStyle = "#3a2010"; g.fillRect(-40, 160, 1104, 60); }, [0, -14, 150], 700, 170);
  // desk lamp: a big warm glow + shade silhouette, up and to the left
  const lampP = softP("lampT", 512, 512, (g) => { g.filter = "blur(18px)"; const rg = g.createRadialGradient(256, 300, 10, 256, 300, 250); rg.addColorStop(0, "rgba(255,236,170,1)"); rg.addColorStop(0.35, "rgba(255,200,110,0.75)"); rg.addColorStop(1, "rgba(255,170,80,0)"); g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "rgba(40,30,40,0.85)"; g.beginPath(); g.moveTo(150, 250); g.lineTo(362, 250); g.lineTo(310, 150); g.lineTo(202, 150); g.closePath(); g.fill(); g.fillRect(246, 250, 20, 262); }, [-55, 48, 160], 130, 130);
  // shiny wrapping paper, lower right: red with gold stripes and glints
  const paper = softP("paperT", 512, 512, (g) => { g.filter = "blur(12px)"; g.fillStyle = "#b8282a"; g.beginPath(); g.ellipse(256, 280, 230, 180, -0.2, 0, 7); g.fill();
    g.strokeStyle = "#f0c040"; g.lineWidth = 26; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(80 + i * 90, 120); g.lineTo(200 + i * 90, 460); g.stroke(); }
    g.fillStyle = "rgba(255,255,240,0.85)"; for (const [x, y, r] of [[200, 200, 30], [330, 260, 22], [260, 360, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }, [62, 6, 150], 120, 110);
  // a book spine row far left on the shelf (blurry blocks)
  const books = softP("booksT", 512, 256, (g) => { g.filter = "blur(10px)"; const c = ["#2f5a8a", "#8a3a3a", "#3a7a4a", "#c8a040", "#5a3a7a"]; for (let i = 0; i < 9; i++) { g.fillStyle = c[i % 5]; g.fillRect(20 + i * 54, 40 + (i % 3) * 18, 46, 220); } }, [-120, 14, 175], 160, 80);

  // ================= Part 4: brass hatch in the square =================
  const brassM = toon("brass", { color: "#c8963a" }), brassD = toon("brassD", { color: "#8a5a22" }), brassL = toon("brassL", { color: "#f0c060" });
  const HX = [0, -33];
  const hatch = cyl(1.0, 1.0, 0.1, brassM, 32); at(hatch, HX[0], 0.05, HX[1]);
  const hRim = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 8, 40), brassD); hRim.rotation.x = Math.PI / 2; at(hRim, HX[0], 0.11, HX[1]); hRim.userData.kind = "world"; scene.add(hRim);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b = sph(0.06, brassD, scene, 8); at(b, HX[0] + Math.cos(a) * 0.82, 0.12, HX[1] + Math.sin(a) * 0.82); }
  const hHandle = tbox(0.7, 0.08, 0.12, brassD, [1, 1]); at(hHandle, HX[0], 0.15, HX[1]);
  const hBar = tbox(1.7, 0.03, 0.12, brassL, [1, 1]); at(hBar, HX[0], 0.105, HX[1] + 0.35);
  // snow lump covering the hatch (shrinks as Juno brushes it)
  const cover = sph(1.0, snowM, scene, 20); cover.scale.set(1.15, 0.22, 1.15); at(cover, HX[0], 0.06, HX[1]);

  // ================= Part 4: the gear chamber (x = -1000) =================
  const CX = -1000, CH = 11;
  const darkWall = toon("chW", { map: P.ctex("chWt", 256, 256, (g, r, W, H) => { g.fillStyle = "#3a2618"; g.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { g.fillStyle = P.jit(r, "#4a3020", 0.08); g.fillRect(r() * W, r() * H, 30 + r() * 50, 6 + r() * 10); } }) });
  const chFloor = tbox(30, 0.3, 30, toon("chF", { map: P.wood("chf", "#5a3a22") }), [4, 4]); at(chFloor, CX, -0.15, 0); chFloor.castShadow = false;
  const wallC = new THREE.Mesh(new THREE.CylinderGeometry(14, 14, CH, 40, 1, true), darkWall); wallC.material.side = THREE.BackSide; at(wallC, CX, CH / 2, 0); wallC.userData.kind = "world"; scene.add(wallC);
  const ceilC = cyl(14, 14, 0.3, toon("chC", { color: "#2a1a10" }), 40); at(ceilC, CX, CH, 0); ceilC.castShadow = false;
  // pale light shaft from the open hatch above the ladder
  const LX = [CX + 4.5, 5.5];
  const shaftM = new THREE.MeshBasicMaterial({ color: 0xbcd4ff, transparent: true, opacity: 0.16, depthWrite: false, fog: false });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.6, CH, 24, 1, true), shaftM); shaft.position.set(LX[0], CH / 2, LX[1]); shaft.userData.kind = "soft"; scene.add(shaft);
  const hole = cyl(0.95, 0.95, 0.05, unlit("holeL", { color: "#cfe0ff" }), 24); at(hole, LX[0], CH - 0.16, LX[1]);
  // ladder
  const rail = toon("rail", { color: "#6a4a2a" });
  for (const s of [-1, 1]) { const r = tbox(0.08, CH, 0.08, rail, [1, 1]); at(r, LX[0] + s * 0.32, CH / 2, LX[1]); }
  for (let y = 0.4; y < CH; y += 0.42) { const r = tbox(0.64, 0.05, 0.06, rail, [1, 1]); at(r, LX[0], y, LX[1]); }
  // gears (vertical, facing +z): group with disc + teeth + spokes
  const gears = [];
  const gear = (x, y, z, rad, dir, th = 0.35) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.x = Math.PI / 2; scene.add(g);
    const disc = cyl(rad, rad, th, brassM, 48, g);
    const hub = cyl(rad * 0.18, rad * 0.18, th + 0.2, brassD, 16, g);
    const n = Math.round(rad * 9);
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, t = tbox(0.34, th, 0.34, brassM, [1, 1], g); t.position.set(Math.cos(a) * (rad + 0.12), 0, Math.sin(a) * (rad + 0.12)); t.rotation.y = -a; }
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, hl = cyl(rad * 0.2, rad * 0.2, th + 0.04, darkWall, 12, g); hl.position.set(Math.cos(a) * rad * 0.58, 0, Math.sin(a) * rad * 0.58); }
    gears.push([g, dir / rad]); return g;
  };
  gear(CX - 5.5, 5.0, -9.5, 4.2, 1); gear(CX + 1.6, 7.6, -10.2, 3.2, -1); gear(CX + 6.4, 3.6, -9.2, 3.0, 1); gear(CX - 1.0, 2.2, -8.6, 2.0, -1);
  gear(CX - 9.5, 7.8, -6.5, 2.6, -1); gear(CX + 9.4, 8.2, -5.0, 2.4, 1);
  // the drum (music-box cylinder, axis along x) with pins, and the comb in front
  const DRUM = [CX, 1.7, -2.5];
  const drumG = new THREE.Group(); drumG.position.set(...DRUM); scene.add(drumG);
  const drumBody = cyl(1.3, 1.3, 5.0, brassL, 40, drumG); drumBody.rotation.z = Math.PI / 2;
  const PR = P.rng(41);
  for (let i = 0; i < 70; i++) { const a = PR() * Math.PI * 2, x = -2.3 + PR() * 4.6, pin = cyl(0.04, 0.04, 0.2, brassD, 6, drumG); pin.position.set(x, Math.cos(a) * 1.38, Math.sin(a) * 1.38); pin.rotation.x = a; }
  for (const s of [-1, 1]) { const cap = cyl(1.42, 1.42, 0.16, brassD, 40); cap.rotation.z = Math.PI / 2; at(cap, DRUM[0] + s * 2.55, DRUM[1], DRUM[2]); const stand = tbox(0.3, DRUM[1], 0.5, brassD, [1, 1]); at(stand, DRUM[0] + s * 2.55, DRUM[1] / 2, DRUM[2]); }
  const combBase = tbox(5.0, 0.35, 0.6, toon("comb", { color: "#9aa4b4" }), [1, 1]); at(combBase, DRUM[0], 0.55, DRUM[2] + 1.9);
  for (let i = 0; i < 24; i++) { const t = tbox(0.13, 0.05, 1.0 + (i % 6) * 0.06, toon("combT", { color: "#c4ccd8" }), [1, 1]); at(t, DRUM[0] - 2.3 + i * 0.2, 0.75, DRUM[2] + 1.35); }
  // the giant wind-up key on top of the drum (shaft + butterfly bow), turns around y
  const keyG = new THREE.Group(); keyG.position.set(DRUM[0], DRUM[1] + 1.3, DRUM[2]); scene.add(keyG);
  const kShaft = cyl(0.16, 0.16, 2.2, brassD, 12, keyG); kShaft.position.y = 1.1;
  const kCollar = cyl(0.32, 0.32, 0.25, brassM, 16, keyG); kCollar.position.y = 2.2;
  for (const s of [-1, 1]) { const w = cyl(0.95, 0.95, 0.18, brassM, 32, keyG); w.rotation.x = Math.PI / 2; w.scale.set(1, 1, 1); w.position.set(s * 0.95, 3.0, 0);
    const hl = cyl(0.45, 0.45, 0.22, brassD, 24, keyG); hl.rotation.x = Math.PI / 2; hl.position.set(s * 0.95, 3.0, 0); }
  // warm lamps on the wall
  for (const [x, z] of [[-8, -9], [8, -9], [-12, 4], [12, 3]]) { const l = sph(0.35, unlit("chLamp", { color: "#ffc870" }), scene, 12); at(l, CX + x, 6.5, z); }
  // floating music notes (soft cards) — set by worldAt
  const noteTex = (ch) => P.ctex("note" + ch, 128, 128, (g) => { g.lineWidth = 8; g.strokeStyle = "#2a1a10"; g.fillStyle = "#ffe066";
    const head = (x, y) => { g.beginPath(); g.ellipse(x, y, 18, 13, -0.4, 0, 7); g.fill(); g.stroke(); };
    if (ch === "a") { head(48, 96); g.fillRect(60, 22, 9, 74); g.strokeRect(60, 22, 9, 74); g.beginPath(); g.moveTo(69, 22); g.quadraticCurveTo(100, 40, 92, 70); g.stroke(); }
    else { head(34, 98); head(88, 86); g.fillRect(46, 30, 8, 68); g.fillRect(100, 18, 8, 68); g.fillRect(46, 18, 62, 14); g.strokeRect(46, 18, 62, 14); } }, { repeat: false });
  const notes = [];
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: noteTex(i % 2 ? "a" : "b"), transparent: true, depthWrite: false, fog: false })); m.userData = { kind: "soft", i }; m.renderOrder = 7; scene.add(m); notes.push(m); }


  // ================= Part 5: shiny gift paper folding over the dome (6 gores, staggered) =================
  const paperT = P.ctex("giftP", 512, 512, (g) => {
    g.fillStyle = "#a81e26"; g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "#e8b838"; g.lineWidth = 30; for (let i = -4; i <= 8; i++) { g.beginPath(); g.moveTo(i * 80, 0); g.lineTo(i * 80 + 160, 512); g.stroke(); }
    g.strokeStyle = "rgba(60,8,12,0.55)"; g.lineWidth = 5; const r = P.rng(5);
    for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 160, y + (r() - 0.5) * 160); g.lineTo(x + (r() - 0.5) * 200, y + (r() - 0.5) * 200); g.stroke(); }
    g.fillStyle = "rgba(255,240,210,0.35)"; for (let i = 0; i < 10; i++) { g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 40, 8 + r() * 10, r() * 3, 0, 7); g.fill(); }
  });
  paperT.wrapS = paperT.wrapT = THREE.RepeatWrapping; paperT.repeat.set(3, 2);
  const gores = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(R + 2.0, 24, 16, i * Math.PI / 3, Math.PI / 3 + 0.02, 0, Math.PI / 2 + 0.05),
      new THREE.MeshBasicMaterial({ map: paperT, color: "#c8c0c0", transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    m.position.set(DC[0], 0, DC[1]); m.userData.kind = "soft"; m.renderOrder = 5; scene.add(m); gores.push(m);
  }

  // ================= Part 6 =================
  const bgWarm = P.ctex("roomWarm", 1024, 1024, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#f8e2b8"); gr.addColorStop(0.35, "#f3c98c"); gr.addColorStop(0.5, "#dd9a5c"); gr.addColorStop(0.56, "#7a4628"); gr.addColorStop(1, "#4a2a1a");
    g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024); g.filter = "blur(5px)"; const r = P.rng(77);
    for (let i = 0; i < 70; i++) { g.fillStyle = ["rgba(255,250,220,0.5)", "rgba(255,120,90,0.4)", "rgba(120,200,140,0.4)", "rgba(255,220,110,0.5)"][i % 4]; g.beginPath(); g.ellipse(r() * 1024, 250 + r() * 250, 9 + r() * 10, 11 + r() * 12, 0, 0, 7); g.fill(); }
    g.filter = "none";
  }, { repeat: false });
  // jagged rip of light in the gift paper
  const ripT = P.ctex("ripT", 512, 1024, (g) => {
    const r = P.rng(9), L = [], Rr = []; for (let i = 0; i <= 18; i++) { const t = i / 18, hw = 150 * Math.sin(Math.PI * t) ** 0.7; L.push([256 - hw + (i % 2 ? 26 : -12) * (t > 0 && t < 1), t * 1024]); Rr.push([256 + hw + (i % 2 ? -22 : 14) * (t > 0 && t < 1), t * 1024]); }
    const draw = (o, c) => { g.fillStyle = c; g.beginPath(); L.forEach(([x, y], i) => (i ? g.lineTo(x - o, y) : g.moveTo(x - o, y))); [...Rr].reverse().forEach(([x, y]) => g.lineTo(x + o, y)); g.closePath(); g.fill(); };
    draw(46, "#3a0a10"); draw(36, "#f6efe4"); const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#ffe9b0"); gr.addColorStop(0.5, "#fffdf2"); gr.addColorStop(1, "#ffe2a0"); draw(0, gr);
  }, { repeat: false });
  const rip = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ripT, transparent: true, depthWrite: false, fog: false })); rip.userData.kind = "soft"; rip.renderOrder = 6; scene.add(rip);
  // falling (normal) snow outside the bedroom window
  const dN = 500, dM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 4), flakeM, dN); dM.userData.kind = "soft"; dM.frustumCulled = false; scene.add(dM);
  const DR = P.rng(21), dP = []; for (let i = 0; i < dN; i++) dP.push([B - 8 + DR() * 24, DR() * 12, -4 - DR() * 14, 0.7 + DR() * 0.6, DR() * 6]);
  // morning in the bedroom: a box of warm lamp etc. stays from Part 1
  // ---- glass ball billboard (outline + highlights) ----
  const ballT = P.ctex("ballT", 768, 768, (g) => {
    g.clearRect(0, 0, 768, 768); const gr = g.createRadialGradient(384, 384, 200, 384, 384, 370); gr.addColorStop(0, "rgba(200,225,255,0.04)"); gr.addColorStop(1, "rgba(200,225,255,0.34)");
    g.fillStyle = gr; g.beginPath(); g.arc(384, 384, 368, 0, 7); g.fill(); g.lineWidth = 11; g.strokeStyle = "#14101a"; g.stroke();
    g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 24; g.beginPath(); g.arc(384, 384, 318, 3.5, 4.35); g.stroke(); g.lineWidth = 16; g.beginPath(); g.arc(384, 384, 318, 4.55, 4.72); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 14; g.beginPath(); g.arc(384, 384, 322, 0.35, 1.0); g.stroke();
  }, { repeat: false });
  const balls = [];
  const globe = (x, y, z, r) => { // y = centre of the ball
    const G = new THREE.Group(); G.position.set(x, y, z); G.scale.setScalar(r); scene.add(G);
    const gy = -0.42, base = cyl(0.72, 0.92, 0.42, toon("gbase", { map: P.wood("gbw", "#7a4626") }), 40, G); base.position.y = -0.98;
    const band = cyl(0.79, 0.79, 0.07, toon("brass", {}), 40, G); band.position.y = -0.8;
    const sn = sph(1, snowM, G, 32); sn.scale.set(0.89, 0.22, 0.89); sn.position.y = gy - 0.14;
    const T = new THREE.Group(); T.scale.setScalar(0.05); T.position.y = gy + 0.02; G.add(T);
    [[-8.4, -1, 0.75, 0], [8.4, -1, -0.75, 1], [-7.2, -9.5, 0.45, 2], [7.2, -9.5, -0.45, 3]].forEach(([hx, hz, ry, vv]) => house(hx, hz, ry, vv, T));
    pine(0, -11, 2.0, T); pine(-12.5, 5, 0.7, T); pine(12.5, 5, 0.7, T);
    const bill = new THREE.Mesh(new THREE.PlaneGeometry(2.09, 2.09), new THREE.MeshBasicMaterial({ map: ballT, transparent: true, depthWrite: false, fog: false })); bill.userData.kind = "soft"; bill.renderOrder = 8; G.add(bill);
    const n = 90, fm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 6, 4), flakeM, n); fm.userData.kind = "soft"; fm.frustumCulled = false; G.add(fm);
    const r2 = P.rng(31), pp = []; for (let i = 0; i < n; i++) { const a = r2() * 6.28, q = Math.sqrt(r2()) * 0.78; pp.push([Math.cos(a) * q, Math.sin(a) * q, r2(), Math.sqrt(0.9 - q * q)]); }
    balls.push({ G, bill, fm, pp, gy }); return G;
  };
  // ---- macro shelf at x=2000: the globe (r=2) stands on it ----
  const X2 = 2000;
  const sw = tbox(40, 24, 0.4, wallM, [6, 6]); at(sw, X2, 6, -4.2); sw.castShadow = false;
  const plank = tbox(40, 0.7, 7, toon("plank", { map: P.wood("plk", "#9a6236") }), [6, 3]); at(plank, X2, -0.35, -0.8);
  const bk = ["#c8463a", "#e0b040", "#3a7a5a", "#e8e0d0", "#7a4a9a", "#2f8a8a"];
  for (let i = 0; i < 6; i++) { const h = 4.6 + (i * 37 % 5) * 0.45, b = tbox(0.8, h, 3, toon("bk" + i, { color: bk[i] }), [1, 1]); at(b, X2 - 3.3 - i * 0.84, h / 2, -1.8); const s = tbox(0.82, 0.25, 3.02, toon("bkb", { color: "#f4e6c0" }), [1, 1]); at(s, X2 - 3.3 - i * 0.84, h - 0.7, -1.8); }
  const mug = cyl(0.9, 0.8, 1.9, toon("mug", { color: "#e2453c" }), 24); at(mug, X2 + 3.6, 0.95, -1.4);
  for (let i = 0; i < 3; i++) { const pc = cyl(0.07, 0.07, 2.6, toon("pcl" + i, { color: ["#ffd04a", "#4aa0e0", "#6ac06a"][i] }), 8); at(pc, X2 + 3.3 + i * 0.3, 2.3, -1.4); pc.rotation.z = -0.12 + i * 0.12; }
  for (let i = 0; i < 26; i++) { const l = sph(0.13, unlit("fl" + (i % 4), { color: ["#ffd04a", "#ff6a5a", "#6ad08a", "#6ab8ff"][i % 4] }), scene, 8); at(l, X2 - 8 + i * 0.64, 6.9 - 0.5 * Math.abs(Math.sin(i * 0.5)), -3.8); }
  globe(X2, 2.4, 0, 2.0);
  // ---- Christmas living room at x=3000 ----
  const X3 = 3000;
  const lf = tbox(16, 0.3, 14, toon("lrF", { map: P.parquet ? P.parquet() : P.wood("lrf", "#a8703e") }), [3, 3]); at(lf, X3, -0.15, 0); lf.castShadow = false;
  const lw = tbox(16, 7, 0.3, toon("lrW", { color: "#c88a5c" }), [3, 3]); at(lw, X3, 3.5, -5); lw.castShadow = false;
  for (let i = -5; i <= 5; i++) { const st = tbox(0.35, 7, 0.02, toon("lrS", { color: "#d89c6c" }), [1, 1]); at(st, X3 + i * 1.4, 3.5, -4.83); st.castShadow = false; }
  const rug = cyl(2.6, 2.6, 0.04, toon("rugC", { color: "#a83440" }), 40); at(rug, X3, 0.02, -0.5);
  const tg = new THREE.Group(); tg.position.set(X3 + 1.5, 0, -3.1); scene.add(tg);
  const tr = cyl(0.2, 0.25, 0.8, toon("ptr", {}), 8, tg); tr.position.y = 0.4;
  for (let i = 0; i < 4; i++) { const c = cyl(0.08, 1.65 - i * 0.34, 1.5, toon("xt" + (i % 2), { color: i % 2 ? "#2f7a4a" : "#3a8a56" }), 16, tg); c.position.y = 1.3 + i * 0.8;
    for (let j = 0; j < 9; j++) { const a = j * 0.698 + i, rr = 1.55 - i * 0.33, o = sph(0.1, unlit("orn" + ((i + j) % 4), { color: ["#ffd04a", "#ff5a4a", "#7ac8ff", "#fff0c0"][(i + j) % 4] }), tg, 8); o.position.set(Math.cos(a) * rr, 0.68 + i * 0.8, Math.sin(a) * rr); } }
  const star = sph(0.22, unlit("starX", { color: "#ffe066" }), tg, 5); star.position.y = 4.55;
  for (const [x, z, s, c, rb] of [[-1.3, -3.2, 0.9, "#3a7ac0", "#ffe066"], [-0.4, -3.6, 0.7, "#e0b040", "#c8282e"], [-2.2, -3.6, 1.1, "#3a8a5a", "#f4f1ea"]]) {
    const g = tbox(s, s, s, toon("gf" + c, { color: c }), [1, 1]); at(g, X3 + x, s / 2, z); for (const [a, b] of [[s * 0.18, s + 0.03], [s + 0.03, s * 0.18]]) { const r = tbox(a, s + 0.03, b, toon("gr" + rb, { color: rb }), [1, 1]); at(r, X3 + x, s / 2, z); } }
  const heldGlobe = globe(X3 - 0.02, 0.98, 0.42, 0.27);
  const roomParts = [back, shelf, lampP, paper, books].map((m) => [m, m.position.y]);
  return {
    update(st, f, shot) {
      const cp = camera.position;
      for (const [m, y] of roomParts) m.position.y = y + (st.roomDY ?? 0);
      const pp = st.paper ?? 0, cr = st.crinkle ?? 0;
      gores.forEach((m, i) => { const k = Math.max(0, Math.min(1, pp * 1.6 - i * 0.12)); m.visible = k > 0.001; m.material.opacity = k * (st.paperMax ?? 1);
        const j = 1 + cr * 0.012 * Math.sin(f * 1.3 + i * 2.1); m.scale.set(j, 1 + (1 - k) * 0.25, j); });

      back.material.map = st.warm ? bgWarm : roomT; if (back.userData.w !== !!st.warm) { back.userData.w = !!st.warm; back.material.needsUpdate = true; }
      rip.visible = st.rip != null && st.rip > 0;
      if (rip.visible) { const p = st.ripPos ?? [0.3, 15, -42]; rip.position.set(...p); rip.scale.set(2 + 15 * st.rip, 24 + 12 * st.rip, 1); rip.lookAt(cp); rip.rotateZ(0.16 + 0.02 * Math.sin(f * 0.9)); }
      dM.visible = shot.light === "winter";
      if (dM.visible) { dP.forEach(([x, y0, z, sp, ph], i) => { const y = (((y0 - f * 0.022 * sp) % 12) + 12) % 12; M4.makeTranslation(x + 0.2 * Math.sin(f * 0.04 + ph), y, z); dM.setMatrixAt(i, M4); }); dM.instanceMatrix.needsUpdate = true; }
      heldGlobe.rotation.z = st.heldRoll ?? 0; heldGlobe.position.y = 0.98 + (st.heldDY ?? 0);
      for (const b of balls) { b.bill.position.copy(cp).sub(b.G.position).normalize().multiplyScalar(0.02); b.bill.quaternion.copy(camera.quaternion);
        b.pp.forEach(([x, z, y0, top], i) => { const H = Math.max(0.05, top * 0.95 - b.gy), y = b.gy + ((((y0 * H - f * 0.0018 * (0.7 + y0 * 0.6)) % H) + H) % H); M4.makeTranslation(x + 0.02 * Math.sin(f * 0.05 + i), y, z); b.fm.setMatrixAt(i, M4); }); b.fm.instanceMatrix.needsUpdate = true; }
      const swirl = st.swirl ?? 0;
      cover.visible = (st.brush ?? 0) < 1; if (cover.visible) { const k = 1 - (st.brush ?? 0); cover.scale.set(1.15 * (0.3 + 0.7 * k), 0.22 * k + 0.01, 1.15 * (0.3 + 0.7 * k)); }
      for (const [g, sp] of gears) g.rotation.y = (f + 2.5 * (st.spinT ?? 0)) * 0.012 * sp;
      drumG.rotation.x = f * 0.004 + (st.drumT ?? 0) * 0.035;
      keyG.rotation.y = st.key ?? 0;
      const nt = st.notes ?? -1;
      for (const m of notes) { const i = m.userData.i; m.visible = nt >= 0; if (!m.visible) continue; const t = ((nt * 0.012 + i / 14) % 1);
        const nb = st.noteBase ?? [DRUM[0], DRUM[1] + 1.0, DRUM[2] + 0.8], ns = st.noteScale ?? 1;
        m.position.set(nb[0] + ((i % 7) * 0.8 - 2.4) * ns + 0.4 * Math.sin(f * 0.05 + i), nb[1] + t * 6.5 * ns, nb[2] + (i % 2) * 0.6 * ns); m.scale.setScalar((0.6 + 0.6 * Math.sin(Math.PI * t)) * ns); m.lookAt(cp); }

      for (const F of fields) {
        const { m, pts, sy } = F;
        for (let i = 0; i < pts.length; i++) {
          const [x, y0, z, sp, ph, top] = pts[i];
          const ff = st.freeze != null ? Math.min(f, st.freeze) : st.tick ? Math.floor(f / 8) * 8 : f; const y = (((y0 + ff * 0.016 * sp) % top) + top) % top;
          const sx = 0.18 * Math.sin((st.tick ? Math.floor(f / 8) * 8 : f) * 0.04 + ph) + swirl * 1.6 * Math.sin(f * 0.25 + ph * 3), sz = 0.12 * Math.cos(f * 0.033 + ph) + swirl * 1.2 * Math.cos(f * 0.21 + ph * 2);
          M4.makeTranslation(x + sx, y, z + sz); m.setMatrixAt(i, M4);
        }
        m.instanceMatrix.needsUpdate = true; m.visible = !st.hideFlakes;
      }
      for (let i = 0; i < gN; i++) { const [a, y0, sp] = gPts[i]; const y = ((y0 + f * 0.01 * sp) % 14); const r = Math.sqrt(Math.max(0, (R - 0.12) ** 2 - y * y));
        M4.makeTranslation(DC[0] + Math.sin(a) * r, y, DC[1] + Math.cos(a) * r); gM.setMatrixAt(i, M4); }
      gM.instanceMatrix.needsUpdate = true; gM.visible = !st.hideGlassFlakes;
      // window flicker during the Shake
      const fl = st.flicker ?? 0;
      glowM.color.set(fl > 0 && Math.sin(f * 1.7) > 0.2 ? "#8a7040" : "#ffd77a");
      // sky shape slides across
      const sh = st.shape ?? -1;
      shape.visible = sh >= 0 && sh <= 1;
      if (shape.visible) { shape.position.set(-150 + 260 * sh, 74, -140); shape.scale.set(150, 110, 1); shape.lookAt(cp); }
      const eo = st.eye ?? -1;
      eye.visible = eo >= 0;
      if (eye.visible) {
        const k = Math.round(Math.min(1, eo) * 12) / 12; eyeMat.map = eyeTex(k);
        eye.position.copy(EYE_POS); eye.position.x += st.eyeDX ?? 0; eye.scale.set(78 * (st.eyeS ?? 1), 78 * (st.eyeS ?? 1), 1); eye.lookAt(cp);
      }
      const showC = shot.light === "snow" && (st.skyClouds ?? 0) > 0;
      for (const c of cloudPlanes) { const u = c.userData; c.visible = showC; if (!showC) continue; c.position.set(u.x + Math.sin(f * 0.004 + u.x) * 3, u.y, u.z); c.scale.set(u.s, u.s, 1); c.lookAt(cp); }
    },
  };
}
