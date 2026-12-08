// Christmas special 1965: today's living room at the origin, a 1965 animation studio at x=1000 (desks left, recording
// corner right), the network screening room at x=2000, a snowy night suburb at x=3000 whose windows light up with TV glow.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, hills } = api;
  const X1 = 1000, X2 = 2000, X3 = 3000;
  const room = (cx, wallM, floorM, w = 9, d = 8) => {
    const fl = tbox(w, 0.3, d, floorM, [2, 2]); at(fl, cx, -0.15, 0); fl.castShadow = false;
    const back = tbox(w, 3.8, 0.3, wallM, [3, 3]); at(back, cx, 1.9, -2.8); back.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, 3.8, d, wallM, [3, 3]); at(sw, cx + s * w / 2, 1.9, 0); sw.castShadow = false; }
    const ceil = tbox(w, 0.2, d, toon("ceil" + cx, { color: "#f4ead8" }), [4, 4]); at(ceil, cx, 3.9, 0); ceil.castShadow = false;
  };
  const windowAt = (x, y, z, glass) => {
    const ww = tbox(1.3, 1.5, 0.04, unlit("glass" + glass, { color: glass }), [1, 1]); at(ww, x, y, z);
    const fr = toon("wfr", { color: "#fbf7ec" });
    for (const [dx, dy, w, h] of [[0, 0.78, 1.4, 0.08], [0, -0.78, 1.4, 0.08], [-0.67, 0, 0.08, 1.6], [0.67, 0, 0.08, 1.6], [0, 0, 0.06, 1.5]]) { const b = tbox(w, h, 0.06, fr, [1, 1]); at(b, x + dx, y + dy, z + 0.03); }
  };
  const treeM = [toon("xt1", { color: "#2f7a4a" }), toon("xt2", { color: "#3a8a52" })];
  const xtree = (x, z, s) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    const t = cyl(0.25, 0.3, 0.8, toon("trunk", { color: "#6a4a32" }), 8, g); t.position.y = 0.4;
    for (let i = 0; i < 4; i++) { const c = cyl(0.1, 2.2 - i * 0.45, 1.5, treeM[i % 2], 14, g); c.position.y = 0.65 + i * 0.95 + 0.75; }
    return g;
  };
  const bulbC = ["#ff5a4a", "#ffe066", "#7ad0ff", "#9be36a"], offM = toon("bulbOff", { color: "#4a4650" });

  // ================= today's living room (origin) =================
  room(0, toon("wallNow", { color: "#9fbcd0" }), toon("parqNow", { map: P.parquet() }));
  windowAt(2.3, 1.9, -2.6, "#2a3a6a");
  const rug = tbox(3.2, 0.03, 2.6, toon("rug", { map: P.carpet() }), [2, 2]); at(rug, 0, 0.015, 0.4); rug.castShadow = false;
  // sofa faces the TV (camera side is +z, TV at the back wall)
  const sofaM = toon("sofa", { color: "#d06a4a" });
  const sofa = tbox(2.4, 0.45, 0.9, sofaM, [2, 2]); at(sofa, 0, 0.22, -1.9);
  const sofaB = tbox(2.4, 0.6, 0.25, sofaM, [2, 2]); at(sofaB, 0, 0.75, -2.35);
  for (const s of [-1, 1]) { const arm = tbox(0.25, 0.65, 0.9, sofaM, [1, 1]); at(arm, s * 1.25, 0.32, -1.9); }
  const pillow = tbox(0.5, 0.4, 0.15, toon("pil", { color: "#ffcc33" }), [1, 1]); at(pillow, -0.85, 0.65, -2.15, 0.2);
  const tvStand = tbox(1.8, 0.5, 0.5, toon("tvs", { map: P.wood("tv", "#8a6a4a") }), [1, 1]); at(tvStand, 1.9, 0.25, 1.9);
  const tvBody = tbox(1.7, 1.0, 0.08, toon("tvb", { color: "#1e1c24" }), [1, 1]); at(tvBody, 1.9, 1.1, 1.92);
  const tvScr = tbox(1.58, 0.88, 0.02, unlit("tvscr", { color: "#8ac8ff" }), [1, 1]); at(tvScr, 1.9, 1.1, 1.87);
  xtree(-2.6, -1.9, 0.42);
  const nowBulbs = [];
  for (let i = 0; i < 34; i++) { const h = 0.9 + (i / 34) * 3.6, a = i * 1.15, r = Math.max(0.15, 2.0 - (h - 0.6) * 0.48); const b = sph(0.075, offM, scene, 8); at(b, -2.6 + Math.cos(a) * r * 0.42, h * 0.42, -1.9 + Math.sin(a) * r * 0.42); nowBulbs.push(b); }
  for (let i = 0; i < 4; i++) { const g = tbox(0.3, 0.3, 0.3, toon("gift" + (i % 3), { color: ["#e2453c", "#3a6ad8", "#ffcc33"][i % 3] }), [1, 1]); at(g, -2.6 + Math.cos(i * 1.6) * 0.7, 0.15, -1.4 + Math.sin(i * 1.6) * 0.3, i); }
  const lamp = cyl(0.04, 0.04, 1.5, toon("lampP", { color: "#2a2632" }), 8); at(lamp, 3.2, 0.75, -2.2);
  const shade1 = cyl(0.18, 0.3, 0.35, unlit("lampS", { color: "#ffe6b0" }), 12); at(shade1, 3.2, 1.6, -2.2);

  // ================= 1965 animation studio (x=1000) =================
  room(X1, toon("wall65", { map: P.panel("s65", "#e8d29a", "#c86a3a") }), toon("floor65", { map: P.parquet() }), 12, 8);
  windowAt(X1 - 2.5, 2.0, -2.6, "#bcd8f0");
  const deskM = toon("desk65", { map: P.wood("dk", "#9a6a3a") }), boardM = toon("board65", { color: "#f4f1e6" });
  const desk = (x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const top = tbox(1.4, 0.08, 0.8, deskM, [1, 1], g); top.position.y = 0.76;
    for (const [dx, dz] of [[-0.62, -0.32], [0.62, -0.32], [-0.62, 0.32], [0.62, 0.32]]) { const l = tbox(0.07, 0.76, 0.07, deskM, [1, 1], g); l.position.set(dx, 0.38, dz); }
    const bd = tbox(1.1, 0.03, 0.75, boardM, [1, 1], g); bd.position.set(0, 0.98, -0.05); bd.rotation.x = 0.55;
    const lampA = cyl(0.03, 0.03, 0.6, toon("dl", { color: "#2a2632" }), 6, g); lampA.position.set(0.55, 1.1, -0.3);
    const lampH = cyl(0.06, 0.14, 0.16, toon("dlh", { color: "#d23a3a" }), 10, g); lampH.position.set(0.48, 1.38, -0.2); lampH.rotation.x = 0.6;
    return g;
  };
  desk(X1 - 2.2, -1.4); desk(X1 - 0.2, -1.4); desk(X1 - 3.6, 0.6, 0.3);
  // recording corner: upright piano + microphone stands (right side)
  const pianoM = toon("piano", { map: P.wood("pn", "#4a2a1a") });
  const pBody = tbox(1.6, 1.3, 0.6, pianoM, [1, 1]); at(pBody, X1 + 3.4, 0.65, -2.2);
  const keysTex = P.ctex("keys", 512, 64, (g, r, W, H) => { g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, W, H); g.fillStyle = "#1e1c24"; for (let i = 0; i < 36; i++) { g.fillRect(i * (W / 36), 0, 2, H); if ([1, 2, 4, 5, 6].includes(i % 7)) g.fillRect(i * (W / 36) - 4, 0, 8, H * 0.6); } }, { repeat: false });
  const keys = tbox(1.5, 0.06, 0.25, toon("keysM", { map: keysTex }), [1.5, 0.25]); at(keys, X1 + 3.4, 0.82, -1.82);
  const bench = tbox(0.9, 0.45, 0.35, pianoM, [1, 1]); at(bench, X1 + 3.4, 0.22, -1.2);
  const micM = toon("mic", { color: "#2a2632" }), micHead = toon("micH", { color: "#c8ccd4" });
  for (const [x, z, h] of [[X1 + 1.3, 0.2, 1.25], [X1 + 2.0, 0.6, 1.15]]) {
    const base = cyl(0.2, 0.22, 0.04, micM, 12); at(base, x, 0.02, z);
    const pole = cyl(0.02, 0.02, h, micM, 6); at(pole, x, h / 2, z);
    const head = sph(0.08, micHead, scene, 10); at(head, x, h + 0.06, z);
  }
  const onAir = tbox(0.9, 0.3, 0.05, unlit("onair", { map: P.signTex("onair", "RECORDING", "#d23a3a", "#fbf7ec", 512, 160, "bold 84px Arial Black, Impact, sans-serif") }), [0.9, 0.3]); at(onAir, X1 + 3.4, 3.1, -2.6);
  const shelf = tbox(1.0, 1.8, 0.4, toon("shelf65", { map: P.wood("sh", "#c8a070") }), [1, 1]); at(shelf, X1 + 5.4, 0.9, -0.5);

  // ================= network screening room (x=2000) =================
  room(X2, toon("wallNet", { color: "#5a6a7a" }), toon("carpNet", { map: P.carpet() }), 10, 9);
  const screen = tbox(3.4, 2.0, 0.05, unlit("scr", { color: "#e8eef8" }), [1, 1]); at(screen, X2, 1.9, -2.6);
  const screenF = tbox(3.6, 2.2, 0.04, toon("scrF", { color: "#1e1c24" }), [1, 1]); at(screenF, X2, 1.9, -2.63);
  const table = tbox(3.6, 0.75, 1.1, toon("tabNet", { map: P.wood("tn", "#5a3a22") }), [1, 1]); at(table, X2, 0.375, 0.9);
  const ashM = toon("ash", { color: "#c8ccd4" });
  for (const x of [-1.2, 0, 1.2]) { const c = cyl(0.05, 0.05, 0.12, ashM, 8); at(c, X2 + x, 0.81, 0.7); }

  // ================= night suburb (x=3000) =================
  const snowTex = P.ctex("snowg", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#e6edf6"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#d8e2ee", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const ground = tbox(600, 1, 600, toon("snowG", { map: snowTex }), [6, 6]); at(ground, X3, -0.5, 0); ground.castShadow = false;
  hills(X3, 0, 30, 1300);
  const roadM = toon("road", { color: "#4a4e5a" });
  for (const z of [-4, -22, -40]) { const r = tbox(260, 0.04, 4, roadM, [4, 4]); at(r, X3, 0.02, z); r.castShadow = false; }
  const wallCols = ["#e8d6b8", "#c8a88a", "#b8c8d8", "#e0b8a8", "#d8d0a0"], roofCols = ["#8a3a3a", "#4a5a7a", "#5a4a3a", "#3a5a4a"];
  const wallMs = wallCols.map((c, i) => toon("hw" + i, { color: c })), roofMs = roofCols.map((c, i) => toon("hr" + i, { color: c }));
  const darkWin = toon("winDark", { color: "#2a3046" }), tvWin = [unlit("tvw0", { color: "#bfe8ff" }), unlit("tvw1", { color: "#ffe9a8" })];
  const doorM = toon("hdoor", { color: "#5a3a2a" });
  const houses = [];
  let n = 0;
  for (const [z0, face] of [[-8, 1], [-17, 1], [-26, 1], [-35, 1], [-44, 1], [-53, 1]]) {
    for (let i = -9; i <= 9; i++) {
      const x = X3 + i * 7 + ((z0 / 9) % 2 ? 3.5 : 0), w = 4.4 + ((i * 7 + z0) % 3 + 3) % 3 * 0.4, h = 2.8;
      const body = tbox(w, h, 4, wallMs[(n * 3 + 1) % 5], [2, 2]); at(body, x, h / 2, z0);
      const roof = cyl(2.4, 2.4, w + 0.3, roofMs[n % 4], 3); roof.geometry = roof.geometry.clone(); roof.geometry.rotateX(-Math.PI / 2); roof.geometry.rotateY(Math.PI / 2);
      roof.scale.set(1, 0.7, 1); at(roof, x, h + 0.8, z0);
      const wz = z0 + face * 2.02;
      const wins = [];
      for (const dx of [-w * 0.28, w * 0.28]) { const wn = tbox(1.1, 0.95, 0.06, darkWin, [1, 1]); at(wn, x + dx, 1.55, wz); wins.push(wn); }
      const dr = tbox(0.7, 1.4, 0.04, doorM, [1, 1]); at(dr, x, 0.7, wz);
      houses.push({ wins, d: Math.hypot(i * 7, (z0 + 8) * 1.4), seed: n }); n++;
    }
  }
  houses.sort((a, b) => a.d - b.d);
  for (const x of [-12, 0, 12]) { const t = xtree(X3 + x + 4, -12.5, 0.6); }

  return {
    update(st) {
      nowBulbs.forEach((b, i) => { const on = (st.nowOn ?? true) && (st.blink == null || (i + Math.floor(st.blink)) % 3 !== 0); b.material = on ? unlit("bulb" + (i % 4), { color: bulbC[i % 4] }) : offM; });
      tvScr.material = unlit("tvscr" + (st.tvTone ?? 0), { color: ["#8ac8ff", "#a8d8ff", "#7ab8f0"][st.tvTone ?? 0] });
      const lit = st.lit ?? 0;
      houses.forEach((hs, k) => hs.wins.forEach((w, j) => (w.material = k < lit * houses.length * (j ? 0.92 : 1) ? tvWin[(hs.seed + j) % 2] : darkWin)));
    },
  };
}
