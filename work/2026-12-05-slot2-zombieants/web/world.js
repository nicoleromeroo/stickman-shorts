// Zombie ants sets: teen bedroom (origin), tropical forest floor at ant scale (x=1000), lab with a scan monitor (x=2000).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, hills } = api;
  const F0 = 1000, L0 = 2000;
  const R = P.rng(1205);
  const room = (x0, z0, w, d, h, wallM, floorM) => {
    const f = tbox(w, 0.3, d, floorM, [2, 2]); at(f, x0, -0.15, z0);
    const b = tbox(w, h, 0.3, wallM, [4, h]); at(b, x0, h / 2, z0 - d / 2); b.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [4, h]); at(sw, x0 + s * w / 2, h / 2, z0); sw.castShadow = false; }
    const c = tbox(w, 0.2, d, toon("ceil" + x0, { color: "#e8e0d0" }), [4, 4]); at(c, x0, h + 0.1, z0); c.castShadow = false;
  };
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const tiles = P.ctex("labtile", 256, 256, (g, r, W, H) => { g.fillStyle = "#dfe8e4"; g.fillRect(0, 0, W, H); g.fillStyle = "#b8c8c2"; for (let i = 0; i <= 4; i++) { g.fillRect(i * 64 - 2, 0, 4, H); g.fillRect(0, i * 64 - 2, W, 4); } });
  const litter = P.ctex("litter", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#7a5a34"; g.fillRect(0, 0, W, H);
    const cols = ["#8a6438", "#6a4a2a", "#9a7040", "#6f7a3a", "#a8803e", "#5a3e24"];
    for (let i = 0; i < 160; i++) {
      const x = r() * W, y = r() * H, s = 10 + r() * 26, a = r() * 6.3;
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = cols[i % 6]; g.beginPath(); g.ellipse(0, 0, s, s * 0.42, 0, 0, 7); g.fill();
      g.strokeStyle = "rgba(40,24,12,0.5)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); g.restore();
    }
  });
  const dirt = P.ctex("dirt", 256, 256, (g, r, W, H) => { g.fillStyle = "#b08a5a"; g.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { g.fillStyle = r() < 0.5 ? "#9a7648" : "#c49a68"; g.fillRect(r() * W, r() * H, 3 + r() * 5, 3 + r() * 5); } });
  const leafTex = (key, base, vein) => P.ctex("leaf" + key, 256, 128, (g, r, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H); g.strokeStyle = vein; g.lineWidth = 5; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke(); g.lineWidth = 2.5; for (let i = 1; i < 8; i++) { const x = (i * W) / 8; g.beginPath(); g.moveTo(x - 18, H / 2); g.lineTo(x + 6, 8); g.moveTo(x - 18, H / 2); g.lineTo(x + 6, H - 8); g.stroke(); } });
  const leafM = [toon("lfA", { map: leafTex("A", "#5fae4a", "#3f8a34") }), toon("lfB", { map: leafTex("B", "#4f9a44", "#357a30") }), toon("lfC", { map: leafTex("C", "#78bc52", "#4f9a3a") })];
  const dryM = [toon("dry0", { color: "#c8823a" }), toon("dry1", { color: "#a8642e" }), toon("dry2", { color: "#8f8a3a" })];
  const stemM = toon("stem", { color: "#4f8a3a" });

  // ================= BEDROOM (origin) =================
  room(0, -0.5, 7, 7, 3.0, toon("bedW", { map: stripes("bedw", "#d8d0ec", "#cdc4e4", 16) }), toon("bedF", { map: P.wood("bf", "#b98a5a") }));
  const bed = tbox(2.0, 0.5, 1.4, toon("bed", { color: "#5a6ad0" }), [1, 1]); at(bed, -2.0, 0.25, -2.9);
  const pil = tbox(0.7, 0.18, 0.5, toon("pil", { color: "#fbf7ec" }), [1, 1]); at(pil, -2.6, 0.58, -3.2);
  const desk = toon("desk", { map: P.wood("dk", "#8a5a34") });
  const dtop = tbox(1.8, 0.07, 0.8, desk, [1, 1]); at(dtop, 1.2, 0.78, -2.6);
  for (const [dx, dz] of [[-0.8, -0.3], [0.8, -0.3], [-0.8, 0.3], [0.8, 0.3]]) { const l = tbox(0.06, 0.78, 0.06, desk, [1, 1]); at(l, 1.2 + dx, 0.39, -2.6 + dz); }
  const lamp = cyl(0.03, 0.03, 0.5, toon("lampP", { color: "#2a2632" }), 6); at(lamp, 1.8, 1.05, -2.8);
  const shade1 = cyl(0.08, 0.16, 0.16, toon("lampS", { color: "#ffe066" }), 12); at(shade1, 1.8, 1.33, -2.8);
  const win = tbox(1.2, 1.0, 0.04, unlit("bwin", { color: "#2c3c6e" }), [1, 1]); at(win, -0.9, 1.9, -3.82);
  for (let i = 0; i < 14; i++) { const s = sph(0.02, unlit("star", { color: "#ffe6a8" }), scene, 4); at(s, -1.4 + R() * 1.0, 1.5 + R() * 0.8, -3.79); }
  const wfrM = toon("wfr", { color: "#fbf7ec" });
  for (const [dx, dy, w, h] of [[0, 0.53, 1.3, 0.07], [0, -0.53, 1.3, 0.07], [-0.62, 0, 0.07, 1.1], [0.62, 0, 0.07, 1.1]]) { const b = tbox(w, h, 0.06, wfrM, [1, 1]); at(b, -0.9 + dx, 1.9 + dy, -3.8); }
  const poster = tbox(0.8, 1.0, 0.03, toon("poster", { color: "#e2453c" }), [1, 1]); at(poster, 1.3, 1.9, -3.82);
  const poster2 = tbox(0.6, 0.6, 0.03, toon("poster2", { color: "#ffe066" }), [1, 1]); at(poster2, 1.3, 1.9, -3.79);

  // ================= FOREST FLOOR, ant scale (x=1000) =================
  const gF = tbox(600, 1, 600, toon("litterM", { map: litter }), [3, 3]); at(gF, F0, -0.5, 0); gF.castShadow = false;
  const trail = tbox(320, 0.04, 1.3, toon("trailM", { map: dirt }), [2, 2]); at(trail, F0, 0.02, 0); trail.castShadow = false;
  const flatLeaf = (x, z, s, a, m) => { const l = sph(1, m, scene, 12); l.scale.set(1.3 * s, 0.035, 0.55 * s); l.position.set(x, 0.03, z); l.rotation.y = a; l.castShadow = false; return l; };
  for (let i = 0; i < 140; i++) { const x = F0 - 40 + R() * 90, z = -30 + R() * 36; if (z > -1.5) continue; flatLeaf(x, z, 0.8 + R() * 1.4, R() * 6.3, dryM[i % 3]); }
  for (let i = 0; i < 60; i++) { const x = F0 - 30 + R() * 70, z = -20 + R() * 26; if (Math.abs(z) < 1.3) continue; const s = sph(0.15 + R() * 0.35, toon("peb" + (i % 2), { color: i % 2 ? "#9a948a" : "#857f76" }), scene, 8); at(s, x, 0.05, z); s.scale.y = 0.6; }
  const plant = (x, z, h, n, s = 1) => {
    const st = cyl(0.12 * s, 0.17 * s, h, stemM, 10); at(st, x, h / 2, z);
    for (let i = 0; i < n; i++) {
      const y = h * (0.45 + 0.55 * (i / Math.max(1, n - 1))), a = R() * 6.3, L = (1.4 + R() * 0.9) * s;
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = a; g.rotation.z = 0.15 + R() * 0.3; scene.add(g);
      const l = sph(1, leafM[i % 3], g, 14); l.scale.set(L, 0.05, 0.42 * L); l.position.x = L * 0.95;
    }
  };
  // plants behind the trail and in front, at varying depth
  for (let i = 0; i < 26; i++) { const x = F0 - 20 + i * 2.6 + R() * 1.5, z = -3 - R() * 12; if (Math.abs(x - F0 - 20) < 4.5 && z > -9) continue; plant(x, z, 2.5 + R() * 4.5, 2 + Math.floor(R() * 3), 0.9 + R() * 0.7); }
  for (let i = 0; i < 8; i++) { const x = F0 - 14 + i * 7 + R() * 2, z = 6 + R() * 3; plant(x, z, 1.5 + R() * 2.5, 2, 0.8 + R() * 0.4); }
  // giant trunks + canopy far behind
  const barkM = toon("bark", { color: "#6a4a30" });
  for (let i = 0; i < 9; i++) { const x = F0 - 40 + i * 14 + R() * 6, z = -32 - R() * 25; const t = cyl(2.4 + R() * 1.5, 3.2 + R(), 90, barkM, 12); at(t, x, 45, z); }
  const canM = [toon("can0", { color: "#3f7a34" }), toon("can1", { color: "#4f8f3a" })];
  for (let i = 0; i < 12; i++) { const c = sph(14 + R() * 10, canM[i % 2], scene, 12); at(c, F0 - 60 + i * 12, 38 + R() * 14, -40 - R() * 30); c.castShadow = false; }
  hills(F0, 0, 18, 900);
  // the hero plant: you climb its stem and bite its leaf
  const HSx = F0 + 20, HSz = -4;
  const hst = cyl(0.25, 0.3, 4.6, stemM, 12); at(hst, HSx, 2.3, HSz);
  const hl = sph(1, leafM[0], scene, 20); hl.scale.set(2.2, 0.06, 0.9); at(hl, HSx + 1.9, 4.55, HSz);
    for (const [y, a] of [[1.6, 0.4], [2.6, 1.0]]) { const g = new THREE.Group(); g.position.set(HSx, y, HSz); g.rotation.y = a; g.rotation.z = 0.2; scene.add(g); const l = sph(1, leafM[2], g, 14); l.scale.set(1.3, 0.05, 0.5); l.position.x = 1.25; }
  // spores landing on the forest floor below the leaf (glowing dots)
  const sporeM = unlit("sporeDot", { color: "#d9f26a" });
  const floorSpores = [];
  for (let i = 0; i < 40; i++) { const s = sph(0.07 + R() * 0.05, sporeM, scene, 6); at(s, HSx + 0.2 + R() * 3.2, 0.06, HSz + 0.5 + R() * 3.0); s.castShadow = false; s.visible = false; floorSpores.push(s); }

  // ================= LAB (x=2000) =================
  room(L0, -0.5, 7, 7, 3.2, toon("labW", { color: "#cfe6dc" }), toon("labF", { map: tiles }));
  const benchM = toon("bench", { color: "#f4f1ea" }), topM = toon("btop", { color: "#3a4258" });
  const bench = tbox(3.0, 0.86, 1.0, benchM, [1, 1]); at(bench, L0 - 0.4, 0.43, -0.3);
  const btop = tbox(3.1, 0.06, 1.1, topM, [1, 1]); at(btop, L0 - 0.4, 0.89, -0.3);
  const dish = cyl(0.26, 0.26, 0.05, toon("dish", { color: "#dff4ff" }), 20); at(dish, L0 - 0.05, 0.945, -0.15);
  const dleaf = sph(1, leafM[2], scene, 12); dleaf.scale.set(0.2, 0.012, 0.09); at(dleaf, L0 - 0.05, 0.975, -0.15);
  // microscope
  const msM = toon("ms", { color: "#2a2632" });
  const mb = tbox(0.3, 0.06, 0.3, msM, [1, 1]); at(mb, L0 - 1.35, 0.95, -0.35);
  const ma = tbox(0.07, 0.45, 0.07, msM, [1, 1]); at(ma, L0 - 1.35, 1.18, -0.45);
  const mt = cyl(0.05, 0.06, 0.35, toon("mst", { color: "#e8e8f0" }), 10); at(mt, L0 - 1.35, 1.3, -0.33); mt.rotation.x = 0.4;
  // flasks on a shelf
  const shelf = tbox(2.2, 0.06, 0.4, toon("shelf", { map: P.wood("sh", "#8a5a34") }), [1, 1]); at(shelf, L0 - 1.9, 1.9, -3.75);
  ["#7cf08a", "#7ad0ff", "#ff8ac0", "#ffe066", "#b05ad0"].forEach((c, i) => { const f = cyl(0.06, 0.13, 0.3, toon("fl" + i, { color: c }), 12); at(f, L0 - 2.7 + i * 0.4, 2.08, -3.7); });
  // scan monitor on the back wall
  const mon = tbox(1.9, 2.1, 0.1, toon("mon", { color: "#2a2632" }), [1, 1]); at(mon, L0 + 1.4, 2.0, -3.8);
  const monFoot = tbox(0.3, 0.8, 0.06, toon("mon", { color: "#2a2632" }), [1, 1]); at(monFoot, L0 + 1.4, 0.5, -3.82);

  return {
    update(st) {
      const n = Math.round((st.rain ?? 0) * floorSpores.length);
      floorSpores.forEach((s, i) => { s.visible = i < n; });
    },
  };
}
