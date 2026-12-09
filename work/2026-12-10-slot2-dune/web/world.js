// Dune / beach grass: a cinema lobby today at the origin, the Oregon coast from the air (1957) at x=1000,
// sand burying a road sign, rails and a house at x=2000, grass planting at x=3000, the writer's room at x=4000.
// No film imagery, sandworms, costumes, logos or book covers.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, tree } = api;
  const X1 = 1000, X2 = 2000, X3 = 3000, X4 = 4000;
  const room = (cx, wallM, floorM, w = 10, d = 9, h = 4.2) => {
    const fl = tbox(w, 0.3, d, floorM, [2, 2]); at(fl, cx, -0.15, 0); fl.castShadow = false;
    const back = tbox(w, h, 0.3, wallM, [3, 3]); at(back, cx, h / 2, -3.0); back.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [3, 3]); at(sw, cx + s * w / 2, h / 2, 0); sw.castShadow = false; }
    const c = tbox(w, 0.2, d, toon("ceil" + cx, { color: "#efe6d6" }), [4, 4]); at(c, cx, h + 0.1, 0); c.castShadow = false;
  };
  const sandTex = P.ctex("sandT", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#e6c48a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? "#d4ad6c" : "#f0d49c"; g.lineWidth = 5; g.beginPath(); const y = i * 20 + r() * 6; g.moveTo(0, y); for (let x = 0; x <= W; x += 32) g.lineTo(x, y + 6 * Math.sin(x * 0.03 + i)); g.stroke(); }
  });
  const sandM = toon("sand", { map: sandTex });
  const duneM = toon("dune", { color: "#e2bc7c" });
  const duneD = toon("duneD", { color: "#d4a862" });
  const mound = (x, y, z, sx, sy, sz, m = duneM) => { const d = sph(1, m, scene, 20); at(d, x, y, z); d.scale.set(sx, sy, sz); return d; };

  // ================= cinema lobby today (origin) =================
  room(0, toon("cinW", { color: "#6a2236" }), toon("cinF", { map: P.carpet() }), 9, 8, 3.8);
  const marq = tbox(4.2, 0.8, 0.08, unlit("marq", { map: P.signTex("nowsh", "", "#241726", "#ffe066", 1024, 190) }), [4.2, 0.8]); at(marq, 0, 3.3, -2.82);
  const bulbM = unlit("bulb", { color: "#fff0b0" });
  for (let i = 0; i < 14; i++) { const b = sph(0.05, bulbM, scene, 8); at(b, -2.05 + i * 0.315, 2.85, -2.78); const b2 = sph(0.05, bulbM, scene, 8); at(b2, -2.05 + i * 0.315, 3.72, -2.78); }
  const posterDunes = P.ctex("pD", 256, 360, (g) => { g.fillStyle = "#f4a860"; g.fillRect(0, 0, 256, 360); g.fillStyle = "#ffe8a0"; g.beginPath(); g.arc(170, 110, 40, 0, 7); g.fill(); g.fillStyle = "#d48a4a"; g.beginPath(); g.moveTo(0, 260); g.quadraticCurveTo(90, 180, 160, 250); g.quadraticCurveTo(210, 210, 256, 240); g.lineTo(256, 360); g.lineTo(0, 360); g.fill(); g.fillStyle = "#b06a3a"; g.beginPath(); g.moveTo(0, 320); g.quadraticCurveTo(120, 270, 256, 310); g.lineTo(256, 360); g.lineTo(0, 360); g.fill(); }, { repeat: false });
  const posterStars = P.ctex("pS", 256, 360, (g) => { g.fillStyle = "#2a3a7a"; g.fillRect(0, 0, 256, 360); g.fillStyle = "#fbf7ec"; for (let i = 0; i < 30; i++) g.fillRect((i * 83) % 256, (i * 47) % 360, 4, 4); g.fillStyle = "#ff7a5a"; g.beginPath(); g.arc(128, 200, 60, 0, 7); g.fill(); }, { repeat: false });
  for (const [x, tex] of [[-3.0, posterDunes], [3.0, posterStars]]) {
    const fr = tbox(1.15, 1.6, 0.06, toon("pfr", { color: "#c8a24a" }), [1, 1]); at(fr, x, 1.75, -2.84);
    const pp = tbox(1.0, 1.42, 0.02, unlit("pp" + x, { map: tex }), [1, 1]); at(pp, x, 1.75, -2.8);
  }
  const counterB = tbox(2.0, 1.05, 0.7, toon("cnt", { color: "#e2453c" }), [1, 1]); at(counterB, 2.6, 0.52, -1.6);
  const cTop = tbox(2.1, 0.08, 0.8, toon("cntT", { color: "#f4ead2" }), [1, 1]); at(cTop, 2.6, 1.08, -1.6);
  const pop = tbox(0.3, 0.42, 0.3, toon("popB", { map: P.ctex("popS", 64, 64, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? "#fbf7ec" : "#e2453c"; g.fillRect(i * 16, 0, 16, 64); } }) }), [1, 1]); at(pop, 2.3, 1.33, -1.6);
  const corn = sph(0.17, toon("corn", { color: "#fff0c0" }), scene, 10); at(corn, 2.3, 1.56, -1.6);
  for (const x of [-2.2, -0.9]) { const s = cyl(0.04, 0.04, 1.0, toon("stan", { color: "#c8a24a" }), 8); at(s, x, 0.5, 0.6); const bs = cyl(0.16, 0.16, 0.05, toon("stan", { color: "#c8a24a" }), 12); at(bs, x, 0.03, 0.6); }
  const rope = cyl(0.03, 0.03, 1.3, toon("rope", { color: "#a8202e" }), 8); at(rope, -1.55, 0.88, 0.6); rope.rotation.z = Math.PI / 2;

  // ================= Oregon coast from the air (x=1000) =================
  const coast = tbox(700, 0.4, 500, sandM, [40, 40]); at(coast, X1, -0.2, -40); coast.castShadow = false;
  const sea = tbox(900, 0.3, 400, toon("sea", { map: P.water() }), [30, 15]); at(sea, X1, 0.05, -330); sea.castShadow = false;
  const duneG = new THREE.Group(); scene.add(duneG);
  for (let i = 0; i < 40; i++) {
    const x = X1 - 120 + ((i * 53) % 240), z = -12 - ((i * 37) % 110), s = 5 + ((i * 7) % 6);
    const d = sph(1, i % 3 ? duneM : duneD, duneG, 18); d.position.set(x, -0.3, z); d.scale.set(s * 1.8, s * 0.55, s); d.rotation.y = 0.5;
  }
  for (let i = 0; i < 40; i++) tree(X1 - 100 + ((i * 41) % 200), 10 + ((i * 29) % 40), 1.6 + (i % 3) * 0.3);
  const road1 = tbox(260, 0.12, 3, toon("asph", { color: "#5a5a60" }), [30, 1]); at(road1, X1, 0.06, 4); road1.castShadow = false;
  // the plane
  const plane = new THREE.Group(); scene.add(plane);
  const pM = toon("plane", { color: "#e2453c" }), pW = toon("planeW", { color: "#fbf7ec" });
  const fus = tbox(3.6, 0.8, 0.8, pM, [1, 1], plane); fus.position.set(0, 0, 0);
  const nose = tbox(0.5, 0.6, 0.6, pW, [1, 1], plane); nose.position.set(2.0, 0, 0);
  const wing = tbox(1.1, 0.08, 5.0, pW, [1, 1], plane); wing.position.set(0.5, -0.3, 0);
  const tailV = tbox(0.6, 0.8, 0.08, pM, [1, 1], plane); tailV.position.set(-1.7, 0.6, 0);
  const tailH = tbox(0.6, 0.06, 2.0, pW, [1, 1], plane); tailH.position.set(-1.7, 0.25, 0);
  const prop = tbox(0.06, 1.4, 0.12, toon("propB", { color: "#241726" }), [1, 1], plane); prop.position.set(2.3, 0, 0);
  for (const zz of [-0.5, 0.5]) { const wh = cyl(0.18, 0.18, 0.12, toon("tyre", { color: "#241726" }), 12, plane); wh.rotation.x = Math.PI / 2; wh.position.set(1.0, -0.65, zz); }
  const win1 = tbox(0.5, 0.3, 0.02, unlit("pwin", { color: "#a8d8e8" }), [1, 1], plane); win1.position.set(1.1, 0.2, 0.41);

  // ================= sand eats a road sign, rails and a house (x=2000) =================
  const g2 = tbox(120, 0.4, 120, sandM, [12, 12]); at(g2, X2, -0.2, -20); g2.castShadow = false;
  const road2 = tbox(40, 0.1, 2.4, toon("asph", { color: "#5a5a60" }), [6, 1]); at(road2, X2, 0.05, 1.2); road2.castShadow = false;
  for (let i = -8; i <= 8; i++) { const l = tbox(0.9, 0.11, 0.14, toon("rline", { color: "#ffe066" }), [1, 1]); at(l, X2 + i * 2.2, 0.06, 1.2); }
  const spole = cyl(0.05, 0.05, 2.2, toon("spole", { color: "#9aa0a8" }), 8); at(spole, X2 - 1.5, 1.1, 0.0);
  const ssign = tbox(0.8, 0.8, 0.04, unlit("ssg", { map: P.signTex("road", "ROAD", "#ffcc33", "#241726", 256, 256, "bold 80px Arial Black, Impact, sans-serif") }), [1, 1]); at(ssign, X2 - 1.5, 1.95, 0.05); ssign.rotation.z = Math.PI / 4;
  for (let i = -10; i <= 10; i++) { const t = tbox(0.25, 0.1, 1.8, toon("tie", { map: P.wood("tie", "#6a4a2a") }), [1, 1]); at(t, X2 + i * 0.7, 0.05, -2.6); }
  for (const zz of [-3.2, -2.0]) { const r = tbox(16, 0.12, 0.1, toon("rail", { color: "#8a8e98" }), [1, 1]); at(r, X2, 0.16, zz); }
  const house = tbox(3.0, 2.4, 2.6, toon("house", { color: "#7ab0d0" }), [1, 1]); at(house, X2 + 2.6, 1.2, -6.0);
  const door = tbox(0.7, 1.4, 0.04, toon("hdoor", { color: "#8a4a2a" }), [1, 1]); at(door, X2 + 2.6, 0.7, -4.69);
  for (const s of [-1, 1]) { const w = tbox(0.6, 0.6, 0.04, unlit("hwin", { color: "#fff0c0" }), [1, 1]); at(w, X2 + 2.6 + s * 0.95, 1.5, -4.69); }
  for (const s of [-1, 1]) { const rf = tbox(3.4, 0.12, 1.75, toon("roof", { color: "#a8402e" }), [1, 1]); at(rf, X2 + 2.6, 2.85, -6.0 + s * 0.68); rf.rotation.x = s * 0.62; }
  const chim = tbox(0.35, 0.8, 0.35, toon("chim", { color: "#8a3a2a" }), [1, 1]); at(chim, X2 + 3.4, 3.2, -6.2);
  for (const [x, z, sx, sy, sz] of [[-12, -18, 12, 6, 8], [4, -22, 14, 8, 9], [18, -16, 10, 5, 7], [-26, -12, 9, 4, 6]]) mound(X2 + x, -0.5, z, sx, sy, sz, (x > 0 ? duneD : duneM));
  const mSign = mound(X2 - 1.5, 0, -0.25, 1.4, 1.75, 1.1);
  const mRail = mound(X2 + 0.2, 0, -2.6, 2.6, 0.75, 1.5);
  const mHouse = mound(X2 + 2.6, 0, -6.6, 3.3, 3.0, 2.4);

  // ================= planting grass (x=3000) =================
  const g3 = tbox(140, 0.4, 140, sandM, [14, 14]); at(g3, X3, -0.2, -20); g3.castShadow = false;
  const sea3 = tbox(400, 0.3, 200, toon("sea", { map: P.water() }), [20, 10]); at(sea3, X3, 0.0, -140); sea3.castShadow = false;
  for (const [x, z, sx, sy, sz] of [[-10, -14, 9, 4.5, 6], [8, -18, 12, 6, 8], [22, -12, 8, 3.5, 6], [-24, -20, 12, 5, 7]]) mound(X3 + x, -0.4, z, sx, sy, sz, (x > 0 ? duneD : duneM));
  const bucket = cyl(0.22, 0.18, 0.4, toon("bkt", { color: "#9aa0a8" }), 12); at(bucket, X3 + 1.3, 0.2, -0.4);
  const spade = tbox(0.06, 1.3, 0.06, toon("spd", { map: P.wood("spd", "#8a5a34") }), [1, 1]); at(spade, X3 + 1.65, 0.65, -0.6); spade.rotation.z = 0.25;

  // ================= the writer's room, 1957 (x=4000) =================
  const wallTex = P.ctex("wpap", 256, 256, (g) => { g.fillStyle = "#3e6a5a"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#4a7a68"; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 12, 256); });
  room(X4, toon("ofW", { map: wallTex }), toon("ofF", { map: P.parquet() }), 9, 8, 3.4);
  const nightWin = P.ctex("nwin", 256, 256, (g, r, W, H) => { g.fillStyle = "#16204a"; g.fillRect(0, 0, W, H); for (let k = 0; k < 30; k++) { g.fillStyle = "#e8ecff"; g.fillRect(r() * W, r() * H * 0.7, 2, 2); } g.fillStyle = "#f4f0d0"; g.beginPath(); g.arc(60, 60, 20, 0, 7); g.fill(); }, { repeat: false });
  const win = tbox(1.3, 1.1, 0.04, unlit("ofwin", { map: nightWin }), [1, 1]); at(win, X4 + 1.7, 2.0, -2.83);
  for (const [dx, dy, w, h] of [[0, 0.59, 1.4, 0.08], [0, -0.59, 1.4, 0.08], [-0.67, 0, 0.08, 1.2], [0.67, 0, 0.08, 1.2], [0, 0, 0.05, 1.1]]) { const b = tbox(w, h, 0.08, toon("wfr", { color: "#fbf7ec" }), [1, 1]); at(b, X4 + 1.7 + dx, 2.0 + dy, -2.8); }
  const desk = tbox(2.0, 0.78, 0.95, toon("desk", { map: P.wood("dk", "#7a4e2c") }), [1, 1]); at(desk, X4, 0.39, -0.55);
  const tw = tbox(0.62, 0.2, 0.42, toon("tw", { color: "#2f5f4a" }), [1, 1]); at(tw, X4 - 0.1, 0.88, -0.45);
  const keys = tbox(0.56, 0.06, 0.2, toon("twk", { color: "#241726" }), [1, 1]); at(keys, X4 - 0.1, 0.96, -0.3); keys.rotation.x = 0.3;
  const roll = cyl(0.05, 0.05, 0.72, toon("twr", { color: "#241726" }), 10); at(roll, X4 - 0.1, 1.02, -0.6); roll.rotation.z = Math.PI / 2;
  const paper = tbox(0.36, 0.32, 0.01, toon("twp", { color: "#fbf7ec" }), [1, 1]); at(paper, X4 - 0.1, 1.18, -0.62); paper.rotation.x = -0.2;
  const lampP = cyl(0.03, 0.03, 0.5, toon("lmp", { color: "#c8a24a" }), 8); at(lampP, X4 - 0.75, 1.03, -0.75);
  const lampS = cyl(0.08, 0.2, 0.2, toon("lmpS", { color: "#2f8a5a" }), 12); at(lampS, X4 - 0.75, 1.3, -0.75);
  const lampB = sph(0.07, unlit("lmpB", { color: "#fff0b0" }), scene, 8); at(lampB, X4 - 0.75, 1.2, -0.75);
  const cup = cyl(0.06, 0.05, 0.12, toon("cup", { color: "#fbf7ec" }), 10); at(cup, X4 + 0.85, 0.84, -0.3);
  const shelf = tbox(1.4, 2.2, 0.4, toon("shf", { map: P.wood("shf", "#5a3a22") }), [1, 1]); at(shelf, X4 - 2.6, 1.1, -2.6);
  const spineCols = ["#e2453c", "#ffcc33", "#4a8ad8", "#9be36a", "#f08a2c", "#c86ad8", "#fbf7ec"];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) { const b = tbox(0.13, 0.36, 0.3, toon("sp" + ((r + k) % 7), { color: spineCols[(r + k) % 7] }), [1, 1]); at(b, X4 - 3.15 + k * 0.155, 0.32 + r * 0.52, -2.45); }
  // manuscript stack (grows) + book towers (rise)
  const stack = tbox(0.36, 1, 0.46, toon("ms", { color: "#fbf7ec" }), [1, 1]); at(stack, X4 + 0.62, 0.78, -0.55);
  const bookTex = P.ctex("books", 128, 256, (g) => { const cs = ["#e8b864", "#c8904a", "#d8a058", "#b87a3a"]; for (let i = 0; i < 16; i++) { g.fillStyle = cs[i % 4]; g.fillRect(0, i * 16, 128, 16); g.fillStyle = "#5a3a22"; g.fillRect(0, i * 16 + 14, 128, 2); } });
  const towers = [];
  for (const [x, z, hMax] of [[-1.6, -1.6, 2.2], [1.6, -1.7, 2.4], [-2.4, -0.2, 1.7], [2.3, -0.3, 1.9], [-0.9, -2.4, 2.7], [0.9, -2.4, 2.6], [-3.3, 0.9, 1.3], [3.2, 0.8, 1.4]]) {
    const t = tbox(0.55, 1, 0.75, toon("bk", { map: bookTex }), [1, 4]); at(t, X4 + x, 0, z); t.userData.h = hMax; t.visible = false; towers.push(t);
  }

  const S = (m, sx, sy, sz, t) => { const k = Math.max(0.001, t); m.scale.set(sx * k, sy * k, sz * k); m.visible = t > 0.001; };
  return {
    update(st, f) {
      duneG.position.x = st.dune ?? 0;
      plane.position.set(...(st.plane ?? [X1, 30, 0])); plane.rotation.z = 0.04 * Math.sin(f * 0.07); plane.rotation.x = 0.03 * Math.sin(f * 0.05);
      prop.rotation.x = f * 1.3;
      S(mSign, 1.4, 1.75, 1.1, st.m1 ?? 0); S(mRail, 2.6, 0.75, 1.5, st.m2 ?? 0); S(mHouse, 3.3, 3.0, 2.4, st.m3 ?? 0);
      const sh = 0.02 + 0.4 * (st.stack ?? 0); stack.scale.y = sh; stack.position.y = 0.78 + sh / 2;
      towers.forEach((t, i) => { const v = Math.max(0, Math.min(1, ((st.books ?? 0) * 1.4 - i * 0.05))); const h = Math.max(0.001, v * t.userData.h); t.scale.y = h; t.position.y = h / 2; t.visible = v > 0.01; });
    },
  };
}
