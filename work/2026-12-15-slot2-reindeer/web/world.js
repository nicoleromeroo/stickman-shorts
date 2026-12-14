// Reindeer world. Sets (far apart, one visible at a time):
//  room (origin): your living room on a December evening: window with snowy night, Christmas tree, sofa, lamp, garland.
//  tundra (x=TX): snowy tundra, pines, snow hills (winter light).
//  meadow (x=AX): open tundra with birches; autumn colours or spring green (toggled by state.spring).
//  town (x=NX): snowy rooftops at night, lit windows, a big moon (the sleigh flies over it).
export const TX = 3000, AX = 6000, NX = 9000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph, frustum, at } = api;
  const flat = (m) => { m.castShadow = false; return m; };
  const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); add(m, parent); m.castShadow = false; return m; };
  const grp = (x, z = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); return g; };

  // ---------- painters ----------
  const snowTex = P.ctex("snowR", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3fb"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#dde6f4", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const snowM = toon("snowR", { map: snowTex }), roofSnow = toon("roofSR", { color: "#f2f6ff" });
  const wallpaper = P.ctex("rwall", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#2f6a5a"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#357566"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H);
    g.fillStyle = "rgba(255,230,160,0.45)"; for (let i = 0; i < 8; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
  });
  const nightWin = P.ctex("rnight", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#1c2a5a"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#ffffff"; for (let i = 0; i < 50; i++) { g.beginPath(); g.arc(r() * W, r() * H, 2 + r() * 2, 0, 7); g.fill(); }
    g.fillStyle = "#e8eefa"; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H - 60); g.quadraticCurveTo(W * 0.4, H - 100, W, H - 50); g.lineTo(W, H); g.fill();
    g.fillStyle = "#0f1838"; for (const [x, h] of [[30, 70], [150, 90], [210, 60]]) { g.beginPath(); g.moveTo(x - 22, H - 50); g.lineTo(x, H - 50 - h); g.lineTo(x + 22, H - 50); g.fill(); }
  }, { repeat: false });
  const autumnTex = P.ctex("autG", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#b8863a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { g.fillStyle = P.jit(r, ["#c89040", "#a8702e", "#d0a050"][i % 3], 0.06); g.beginPath(); g.ellipse(r() * W, r() * H, 8 + r() * 18, 4 + r() * 8, r() * 3, 0, 7); g.fill(); }
  });
  const springTex = P.ctex("sprG", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#79b04a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { g.fillStyle = P.jit(r, ["#6aa040", "#88c058", "#72a848"][i % 3], 0.06); g.beginPath(); g.ellipse(r() * W, r() * H, 8 + r() * 18, 4 + r() * 8, r() * 3, 0, 7); g.fill(); }
  });

  const pine = (x, z, s = 1, parent = scene) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.25, 0.35, 1.2, toon("ptrR", { color: "#5a3e2a" }), 8, g); t.position.y = 0.6;
    for (let i = 0; i < 4; i++) {
      const c = cyl(0.1, 2.3 - i * 0.48, 1.7, toon("pnR" + (i % 2), { color: i % 2 ? "#2f6a4a" : "#3a7a52" }), 12, g); c.position.y = 1.5 + i * 1.05;
      const cap = cyl(0.1, 1.2 - i * 0.25, 0.35, roofSnow, 12, g); cap.position.y = 2.2 + i * 1.05;
    }
    return g;
  };
  const hillRing = (cx, cz, mat, n = 20) => { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, r = 380 + (i % 4) * 80; const s = sph(150 + (i % 3) * 50, mat, scene, 14); at(s, cx + Math.cos(a) * r, -80, cz + Math.sin(a) * r - 40); s.scale.y = 0.5; s.castShadow = false; } };

  // ================= ROOM (origin) =================
  const room = grp(0);
  const lights = [];
  {
    flat(tbox(8, 0.2, 8, toon("rfloor", { map: P.parquet() }), [3, 3], room)).position.set(0, -0.1, -0.5);
    const wallM = toon("rwallM", { map: wallpaper });
    tbox(8, 3.4, 0.2, wallM, [2, 2], room).position.set(0, 1.7, -3.4);
    tbox(0.2, 3.4, 8, wallM, [2, 2], room).position.set(-3.4, 1.7, -0.5);
    tbox(0.2, 3.4, 8, wallM, [2, 2], room).position.set(3.4, 1.7, -0.5);
    tbox(8, 3.4, 0.2, wallM, [2, 2], room).position.set(0, 1.7, 3.6);
    flat(tbox(8, 0.2, 8, toon("rceil", { color: "#f4ecd8" }), [4, 4], room)).position.set(0, 3.5, -0.5);
    tbox(8, 0.25, 0.06, toon("skirt", { color: "#f4f1ea" }), [2, 1], room).position.set(0, 0.12, -3.28);
    // window
    const win = plane(1.5, 1.25, unlit("rnightM", { map: nightWin }), room); win.position.set(-1.5, 1.85, -3.29);
    const fr = toon("rwinF", { color: "#f4f1ea" });
    for (const [w, h, x, y] of [[1.7, 0.1, 0, 0.67], [1.7, 0.14, 0, -0.67], [0.1, 1.4, -0.8, 0], [0.1, 1.4, 0.8, 0], [0.06, 1.3, 0, 0], [1.5, 0.05, 0, 0.1]]) tbox(w, h, 0.08, fr, [1, 1], room).position.set(-1.5 + x, 1.85 + y, -3.26);
    // Christmas tree (right corner)
    const tg = new THREE.Group(); tg.position.set(1.85, 0, -2.5); room.add(tg);
    tbox(0.5, 0.35, 0.5, toon("pot", { color: "#c8343a" }), [1, 1], tg).position.y = 0.17;
    const trM = [toon("xt0", { color: "#2f7a4a" }), toon("xt1", { color: "#3a8a54" })];
    for (let i = 0; i < 4; i++) { const c = cyl(0.05, 0.85 - i * 0.18, 0.75, trM[i % 2], 14, tg); c.position.y = 0.65 + i * 0.5; }
    const star = sph(0.12, unlit("xstar", { color: "#ffe066" }), tg, 8); star.position.y = 2.55; star.scale.set(1, 1.3, 0.5);
    const bc = ["#ff5a5a", "#ffd84a", "#5ad0ff", "#ff8ab8", "#f4f1ea"];
    for (let i = 0; i < 22; i++) { const lv = i % 4, a = i * 2.4, r = 0.78 - lv * 0.17, y = 0.45 + lv * 0.5;
      const b = sph(0.055, unlit("xb" + (i % 5), { color: bc[i % 5] }), tg, 8); b.position.set(Math.cos(a) * r * 0.92, y, Math.sin(a) * r * 0.92); lights.push(b); }
    // presents
    for (const [x, z, s, c] of [[-0.6, 0.5, 0.35, "#5ad0ff"], [0.5, 0.6, 0.28, "#ffd84a"], [0.1, 0.8, 0.22, "#ff8ab8"]]) {
      const b = tbox(s, s, s, toon("gift" + c, { color: c }), [1, 1], tg); b.position.set(x, s / 2, z);
      const rb = tbox(s + 0.01, s + 0.01, 0.05, toon("ribbon", { color: "#c8343a" }), [1, 1], tg); rb.position.set(x, s / 2, z);
    }
    // sofa (left), lamp, picture
    const sofM = toon("sofa", { color: "#d88a3a" });
    tbox(2.0, 0.45, 0.9, sofM, [1, 1], room).position.set(-1.4, 0.22, -2.7);
    tbox(2.0, 0.7, 0.25, sofM, [1, 1], room).position.set(-1.4, 0.7, -3.15);
    for (const s of [-1, 1]) tbox(0.22, 0.6, 0.9, sofM, [1, 1], room).position.set(-1.4 + s * 1.0, 0.45, -2.7);
    const lp = cyl(0.02, 0.02, 1.6, toon("lampP", { color: "#3a3d48" }), 6, room); lp.position.set(-2.8, 0.8, -2.9);
    const lsh = cyl(0.16, 0.26, 0.3, unlit("lampS", { color: "#ffe2a0" }), 16, room); lsh.position.set(-2.8, 1.7, -2.9); lsh.castShadow = false;
    // garland along the back wall top
    for (let i = 0; i < 14; i++) { const x = -3.2 + i * 0.5, y = 3.05 - 0.18 * Math.sin((i % 2) * Math.PI / 2 + 0.6);
      const gb = sph(0.08, toon("garl", { color: "#2f7a4a" }), room, 8); gb.position.set(x, y, -3.26); gb.scale.set(1.8, 1, 0.6);
      const lb = sph(0.04, unlit("gl" + (i % 5), { color: bc[i % 5] }), room, 6); lb.position.set(x, y - 0.06, -3.2); lights.push(lb); }
    // rug
    flat(tbox(2.4, 0.02, 1.6, toon("rrug", { map: P.carpet() }), [1, 1], room)).position.set(0, 0.01, -0.9);
  }

  // ================= TUNDRA (winter) =================
  const tun = grp(TX);
  {
    const gnd = tbox(600, 1, 600, snowM, [6, 6], tun); gnd.position.set(0, -0.5, -40); gnd.castShadow = false;
    for (const [x, z, s] of [[-6, -10, 1.2], [5, -13, 1.4], [-12, -18, 1.4], [11, -22, 1.2], [-3, -26, 1.5], [16, -12, 1.0], [-17, -9, 1.2], [22, -28, 1.3], [-24, -30, 1.1], [8, 7, 1.1], [-9, 6, 1.2]]) pine(x, z, s, tun);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = 80 + (i % 5) * 10; pine(Math.cos(a) * r, Math.sin(a) * r - 20, 1.8 + (i % 3) * 0.4, tun); }
    // snow drifts near the stage
    for (const [x, z, r] of [[-3.2, -3.5, 1.0], [3.6, -4.2, 1.3], [-1.0, -6.5, 1.4]]) { const d = sph(r, snowM, tun, 14); d.position.set(x, -r * 0.6, z); d.scale.set(1.8, 1, 1.1); }
  }
  hillRing(TX, 0, toon("hillT", { color: "#e2e9f6" }));

  // ================= MEADOW (autumn / spring) =================
  const mea = grp(AX);
  const grM = toon("meaG", { map: autumnTex }), crowns = [];
  const crownA = toon("crownA", { color: "#e8b53a" }), crownB = toon("crownB", { color: "#e0902c" }), hillM = toon("hillM", { color: "#c0904a" });
  const flowers = new THREE.Group(); mea.add(flowers); flowers.visible = false;
  {
    const gnd = tbox(600, 1, 600, grM, [6, 6], mea); gnd.position.set(0, -0.5, -40); gnd.castShadow = false;
    const birch = (x, z, s) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); mea.add(g);
      const t = cyl(0.14, 0.2, 3.4, toon("birchT", { color: "#f2efe6" }), 8, g); t.position.y = 1.7;
      for (const y of [0.8, 1.6, 2.4]) { const b = tbox(0.3, 0.06, 0.3, toon("birchS", { color: "#2a2a2a" }), [1, 1], g); b.position.set(0, y, 0); b.scale.set(0.95, 1, 0.95); }
      const c = sph(1.4, s > 1.1 ? crownB : crownA, g, 10); c.position.y = 4.0; c.scale.set(1, 1.25, 1);
      const c2 = sph(0.95, s > 1.1 ? crownA : crownB, g, 9); c2.position.set(0.8, 3.4, 0.4);
    };
    for (const [x, z, s] of [[-5, -9, 1.0], [6, -12, 1.2], [-11, -16, 1.3], [12, -20, 1.0], [-2, -24, 1.4], [17, -9, 1.1], [-17, -7, 1.2], [3, -30, 1.3], [-22, -26, 1.1], [9, 6, 1.0], [-8, 7, 1.2]]) birch(x, z, s);
    for (const [x, z, r] of [[-3, -3.8, 0.6], [3.4, -4.6, 0.8], [-1.6, -6.2, 0.7]]) { const b = sph(r, toon("bushR", { color: "#c84a2e" }), mea, 10); b.position.set(x, r * 0.4, z); crowns.push(b); }
    for (let i = 0; i < 40; i++) { const x = -6 + (i * 1.37) % 12, z = -1 - ((i * 2.11) % 9);
      const f = sph(0.07, unlit("flw" + (i % 3), { color: ["#ffd84a", "#ff8ab8", "#ffffff"][i % 3] }), flowers, 6); f.position.set(x, 0.07, z); }
  }
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, r = 380 + (i % 4) * 80; const s = sph(150 + (i % 3) * 50, hillM, scene, 14); at(s, AX + Math.cos(a) * r, -80, Math.sin(a) * r - 40); s.scale.y = 0.5; s.castShadow = false; }

  // ================= TOWN AT NIGHT =================
  const town = grp(NX);
  {
    const gnd = tbox(600, 1, 600, snowM, [6, 6], town); gnd.position.set(0, -0.5, -40); gnd.castShadow = false;
    const wallCols = ["#c8664a", "#6a8ac8", "#e0b860", "#7aa874", "#b07ac8"];
    const house = (x, z, ry, v, sc = 1) => {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(sc); town.add(g);
      const body = tbox(6, 4.6, 5, toon("hwN" + v, { color: wallCols[v % 5] }), [2, 2], g); body.position.y = 2.3;
      frustum([0, 0], [6.6, 5.8], 4.6, [0, 0], [6.6, 0.25], 7.4, roofSnow, [3, 3], g);
      const ch = tbox(0.8, 1.6, 0.8, toon("chimN", { color: "#8a4a3a" }), [1, 1], g); ch.position.set(1.6, 6.8, -1.0);
      const door = tbox(1.1, 2.1, 0.12, toon("doorN", { color: "#5a2e22" }), [1, 1], g); door.position.set(0, 1.05, 2.53);
      for (const wx of [-1.8, 1.8]) { const w = tbox(1.1, 1.0, 0.08, unlit("winN", { color: "#ffd77a" }), [1, 1], g); w.position.set(wx, 3.2, 2.52); }
      const wr = cyl(0.32, 0.32, 0.08, toon("wreath", { color: "#2f7a4a" }), 14, g); wr.rotation.x = Math.PI / 2; wr.position.set(0, 2.5, 2.6);
    };
    house(-8, -16, 0.25, 0); house(0, -20, 0, 1); house(8.5, -17, -0.2, 2); house(-15, -26, 0.4, 3, 1.1); house(16, -27, -0.4, 4, 1.1); house(-4, -32, 0.1, 2, 1.2); house(9, -36, 0, 0, 1.2);
    for (const [x, z, s] of [[-12, -9, 1.0], [12, -8, 1.1], [-4, -10, 0.8], [5, -9, 0.9], [20, -16, 1.3], [-21, -14, 1.2]]) pine(x, z, s, town);
    const moon = sph(9, unlit("moonN", { color: "#fff6d0" }), town, 24); moon.position.set(6, 34, -90); moon.castShadow = false;
    const halo = new THREE.Mesh(new THREE.CircleGeometry(13, 40), unlit("haloN", { color: "#3a4a86" })); add(halo, town); halo.position.set(6, 34, -99); halo.castShadow = false;
    // street lamps
    for (const x of [-4.5, 4.5]) { const lp = cyl(0.06, 0.08, 3.4, toon("lpN", { color: "#2f3440" }), 8, town); lp.position.set(x, 1.7, -8);
      const lh = sph(0.24, unlit("lhN", { color: "#fff0c0" }), town, 10); lh.position.set(x, 3.5, -8); }
  }
  hillRing(NX, 0, toon("hillN", { color: "#c8d0e8" }));

  return {
    update(st, f, shot) {
      room.visible = shot.set === "room"; tun.visible = shot.set === "tundra"; mea.visible = shot.set === "meadow"; town.visible = shot.set === "town";
      lights.forEach((l, i) => { l.visible = ((Math.floor(f / 9) + i * 3) % 5) !== 0; });
      if (shot.set === "meadow") {
        const sp = !!st.spring;
        grM.map = sp ? springTex : autumnTex; grM.needsUpdate = true;
        crownA.color.set(sp ? "#88c058" : "#e8b53a"); crownB.color.set(sp ? "#6aa040" : "#e0902c"); hillM.color.set(sp ? "#6f9a52" : "#c0904a");
        crowns.forEach((c) => c.material.color.set(sp ? "#5a9a3a" : "#c84a2e"));
        flowers.visible = sp;
      }
    },
  };
}
