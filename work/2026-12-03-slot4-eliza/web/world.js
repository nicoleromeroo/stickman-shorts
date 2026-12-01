// ELIZA: MIT-style domed building on a plaza at the origin (exterior), 1960s computer lab at x=1000 (interior),
// teen bedroom at x=2000 (interior).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, R, tree, hills } = api;
  const L0 = 1000, B0 = 2000;
  // ---------- painters (flat with dark seams) ----------
  const limestone = P.ctex("lime", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#e6e0d2"; g.fillRect(0, 0, W, H);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = P.jit(r, "#e6e0d2", 0.04); g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); }
    g.strokeStyle = "rgba(90,80,70,0.35)"; g.lineWidth = 2; for (let y = 0; y <= 8; y++) { g.beginPath(); g.moveTo(0, y * 32); g.lineTo(W, y * 32); g.stroke(); }
  });
  const winTex = P.ctex("mitwin", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#e6e0d2"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#3d5a7a"; g.fillRect(60, 40, 136, 180);
    g.strokeStyle = "#e6e0d2"; g.lineWidth = 8; for (const x of [105, 150]) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 220); g.stroke(); } for (const y of [100, 160]) { g.beginPath(); g.moveTo(60, y); g.lineTo(196, y); g.stroke(); }
    g.strokeStyle = "rgba(40,30,30,0.5)"; g.lineWidth = 4; g.strokeRect(60, 40, 136, 180);
  });
  const tiles = P.ctex("labtile", 256, 256, (g, r, W, H) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#d8d2c0" : P.jit(r, "#a9b8a0", 0.03); g.fillRect(x * 64, y * 64, 64, 64); }
    g.strokeStyle = "rgba(60,60,50,0.4)"; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(W, i * 64); g.stroke(); }
  });
  const cabTex = (k, lights) => P.ctex("cab" + k, 256, 512, (g, r, W, H) => {
    g.fillStyle = "#c9ccc4"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#2f4f6a"; g.fillRect(0, 0, W, 40);
    g.strokeStyle = "rgba(40,40,50,0.6)"; g.lineWidth = 4; g.strokeRect(10, 50, W - 20, H - 60); g.beginPath(); g.moveTo(W / 2, 50); g.lineTo(W / 2, H - 10); g.stroke();
    if (lights) { for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { g.fillStyle = r() < 0.5 ? "#f2c23a" : r() < 0.5 ? "#e2453c" : "#5a6a60"; g.beginPath(); g.arc(50 + x * 32, 300 + y * 30, 9, 0, 6.283); g.fill(); } }
    for (let i = 0; i < 6; i++) { g.fillStyle = "#9aa098"; g.fillRect(30, 460 + (i % 2) * 14, 196, 6); }
  });
  const wallTex = P.ctex("labwall", 256, 256, (g, r, W, H) => { g.fillStyle = "#cfe0d0"; g.fillRect(0, 0, W, H); g.fillStyle = "#9ab8a4"; g.fillRect(0, 200, W, 56); g.strokeStyle = "rgba(50,70,60,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 200); g.lineTo(W, 200); g.stroke(); });
  const reelTex = P.ctex("reel", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#e8e8e8"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#3a3330"; g.beginPath(); g.arc(128, 128, 110, 0, 6.283); g.fill();
    g.fillStyle = "#e8e8e8"; g.beginPath(); g.arc(128, 128, 40, 0, 6.283); g.fill();
    g.fillStyle = "#c9ccc4"; for (let i = 0; i < 3; i++) { g.save(); g.translate(128, 128); g.rotate(i * 2.094); g.beginPath(); g.ellipse(0, -72, 22, 26, 0, 0, 6.283); g.fill(); g.restore(); }
    g.fillStyle = "#555"; g.beginPath(); g.arc(128, 128, 10, 0, 6.283); g.fill();
  }, { repeat: false });
  // ---------- exterior: plaza + domed building ----------
  const ground = tbox(1200, 1, 1200, toon("gr", { map: P.grass("mit", "#7fae55") }), [8, 8]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  const plaza = tbox(60, 0.1, 40, toon("grav", { map: P.gravel() }), [4, 4]); at(plaza, 0, 0.05, -6);
  const path = tbox(8, 0.12, 80, toon("cob", { map: P.cobble() }), [4, 4]); at(path, 0, 0.06, 30);
  hills(0, 0, 24, 1300);
  const lime = toon("lime", { map: limestone }), wm = toon("mitw", { map: winTex }), colM = toon("colm", { color: "#f2eee4" });
  const BZ = -30;
  for (const s of [-1, 1]) { const wing = tbox(40, 16, 14, wm, [4, 4]); at(wing, s * 34, 8, BZ - 2); const c = tbox(40.6, 1.2, 14.6, colM, [4, 4]); at(c, s * 34, 16.4, BZ - 2); }
  const core = tbox(28, 22, 16, lime, [4, 4]); at(core, 0, 11, BZ - 4);
  const ent = tbox(30, 1.4, 1.6, colM, [4, 4]); at(ent, 0, 18.2, BZ + 5);
  const sign = tbox(20, 1.6, 0.3, toon("mitsign", { map: P.signTex("mit", "INSTITUTE OF TECHNOLOGY", "#e6e0d2", "#4a4036", 1024, 96, "bold 64px Georgia, serif") }), [20, 1.6]); at(sign, 0, 16.6, BZ + 5.1);
  for (let i = 0; i < 10; i++) { const c = cyl(0.65, 0.75, 15.5, colM, 16); at(c, -11.7 + i * 2.6, 0.7 + 7.75, BZ + 5); }
  for (let i = 0; i < 4; i++) { const st = tbox(32 - i * 0.2, 0.35, 3 - i * 0.7, colM, [4, 4]); at(st, 0, 0.17 + i * 0.35, BZ + 7.3 - i * 0.35); }
  const drum = cyl(10, 10, 4, lime, 32); at(drum, 0, 24, BZ - 4);
  const dome = sph(10.2, toon("dome", { color: "#d9d4c6" }), scene, 32); at(dome, 0, 26, BZ - 4); dome.scale.y = 0.78;
  const lantern = cyl(1.2, 1.4, 2, colM, 12); at(lantern, 0, 34.6, BZ - 4);
  for (let i = 0; i < 8; i++) tree(-40 + i * 11.4 + (i > 3 ? 4 : -4), 6 + R() * 4, 0.9);
  for (let i = 0; i < 6; i++) tree(-30 + i * 12, 40 + R() * 8, 1.0);
  // ---------- 1960s lab (x=1000) ----------
  const fl = tbox(18, 0.3, 16, toon("ltile", { map: tiles }), [1.6, 1.6]); at(fl, L0, -0.15, -2);
  const lw = toon("lwall", { map: wallTex });
  const back = tbox(18, 4, 0.3, lw, [3, 4]); at(back, L0, 2, -8.15);
  for (const s of [-1, 1]) { const w = tbox(0.3, 4, 16, lw, [3, 4]); at(w, L0 + s * 9.15, 2, -2); w.castShadow = false; }
  const ceil = tbox(18, 0.3, 16, toon("lceil", { color: "#eef0ea" }), [4, 4]); at(ceil, L0, 4.15, -2); ceil.castShadow = false; back.castShadow = false;
  const lampM = unlit("lamp", { color: "#fffbe8" });
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const l = tbox(0.5, 0.06, 2.4, lampM, [1, 1]); at(l, L0 + s * 3, 3.98, -6 + i * 3.5); }
  // computer cabinets along the back wall, two with tape reels
  const reels = [];
  const reelM = toon("reelm", { map: reelTex });
  for (let i = 0; i < 6; i++) {
    const x = L0 - 7 + i * 1.6, hasReel = i % 2 === 0;
    const c = tbox(1.5, 2.4, 0.9, toon("cab" + (hasReel ? "r" : "l"), { map: cabTex(hasReel ? "r" : "l" + i, !hasReel) }), [1.5, 2.4]); at(c, x, 1.2, -7.4);
    if (hasReel) for (const dy of [0, 0]) for (const dx of [-0.36, 0.36]) {
      const g = new THREE.Group(); g.position.set(x + dx, 1.72, -6.93); scene.add(g);
      const d = cyl(0.3, 0.3, 0.04, reelM, 24, g); d.rotation.x = Math.PI / 2; reels.push(g);
    }
  }
  // printer cabinet + console
  const cons = tbox(2.6, 1.0, 1.0, toon("cons", { map: cabTex("c", true) }), [2.6, 2.0]); at(cons, L0 - 2, 0.5, -4.4);
  // teletype desk (scientist sits behind it, facing the camera)
  const woodM = toon("desk", { map: P.wood("desk", "#8a5a34") });
  const desk = (x, z, w = 1.6) => { const t = tbox(w, 0.08, 0.9, woodM, [1, 1]); at(t, x, 0.74, z); for (const s of [-1, 1]) { const lg = tbox(0.08, 0.72, 0.84, woodM, [1, 1]); at(lg, x + s * (w / 2 - 0.06), 0.36, z); } };
  desk(L0 + 2.2, -3.6);
  const tty = tbox(0.8, 0.32, 0.6, toon("tty", { color: "#d8d0b4" }), [1, 1]); at(tty, L0 + 2.2, 0.94, -3.55);
  const keys = tbox(0.6, 0.06, 0.24, toon("keys", { color: "#3a3330" }), [1, 1]); at(keys, L0 + 2.2, 1.12, -3.38); keys.rotation.x = 0.25;
  const platen = cyl(0.06, 0.06, 0.74, toon("plat", { color: "#2a2620" }), 10); at(platen, L0 + 2.2, 1.14, -3.75); platen.rotation.z = Math.PI / 2;
  // secretary desk (front left)
  desk(L0 - 3.0, -0.6, 1.4);
  const tw = tbox(0.5, 0.2, 0.36, toon("tw", { color: "#4a6a5a" }), [1, 1]); at(tw, L0 - 3.15, 0.88, -0.6);
  // door in the back wall, right (pivot at its left edge)
  const doorG = new THREE.Group(); doorG.position.set(L0 + 4.45, 0, -7.98); scene.add(doorG);
  const doorM = toon("door", { map: P.wood("door", "#7a5030") });
  const dp = tbox(1.1, 2.3, 0.08, doorM, [1, 1], doorG); dp.position.set(0.55, 1.15, 0);
  const knob = sph(0.05, toon("knob", { color: "#e8b53a" }), doorG, 8); knob.position.set(0.95, 1.05, 0.08);
  const frame = toon("dfr", { color: "#e8e4d8" });
  for (const x of [L0 + 4.4, L0 + 5.6]) { const f = tbox(0.1, 2.4, 0.12, frame, [1, 1]); at(f, x, 1.2, -7.96); }
  const ft = tbox(1.3, 0.1, 0.12, frame, [1, 1]); at(ft, L0 + 5.0, 2.4, -7.96);
  const dark = unlit("corr", { color: "#3a3540" }); const hole = tbox(1.1, 2.3, 0.02, dark, [1, 1]); at(hole, L0 + 5.0, 1.15, -8.0);
  // clock on the wall
  const clk = cyl(0.3, 0.3, 0.05, toon("clk", { color: "#fbf7ec" }), 20); at(clk, L0 + 2.2, 3.0, -7.98); clk.rotation.x = Math.PI / 2;
  // ---------- teen bedroom (x=2000) ----------
  const bf = tbox(10, 0.3, 10, toon("bcarp", { map: P.carpet() }), [3, 3]); at(bf, B0, -0.15, -1);
  const bw = toon("bwall", { color: "#6a5ab0" });
  const bb = tbox(10, 4, 0.3, bw, [4, 4]); at(bb, B0, 2, -2.2);
  for (const s of [-1, 1]) { const w = tbox(0.3, 4, 10, bw, [4, 4]); at(w, B0 + s * 4, 2, -1); w.castShadow = false; } bb.castShadow = false;
  const bed = tbox(2.4, 0.45, 1.6, toon("bed", { color: "#f2eee4" }), [2, 2]); at(bed, B0, 0.225, -0.9);
  const blanket = tbox(2.44, 0.1, 1.1, toon("blank", { color: "#3fa08a" }), [2, 2]); at(blanket, B0 + 0.1, 0.5, -0.6);
  const pillow = tbox(0.8, 0.22, 0.5, toon("pill", { color: "#ffffff" }), [1, 1]); at(pillow, B0 - 0.6, 0.55, -1.45);
  const posterC = ["#e2453c", "#f2c23a", "#3fa0d0"];
  for (let i = 0; i < 3; i++) { const pz = tbox(0.9, 1.2, 0.04, toon("pos" + i, { color: posterC[i] }), [1, 1]); at(pz, B0 - 1.6 + i * 1.3, 2.4, -2.03); }
  const win = unlit("bwin", { color: "#1c2c5a" }); const ww = tbox(1.4, 1.2, 0.04, win, [1, 1]); at(ww, B0 + 2.4, 2.2, -2.03);
  for (let i = 0; i < 8; i++) { const st = sph(0.025, unlit("star", { color: "#fff6c0" }), scene, 4); at(st, B0 + 1.8 + R() * 1.2, 1.7 + R() * 1.0, -2.0); }
  const ledM = unlit("led", { color: "#ff5ad0" }); const led = tbox(8, 0.05, 0.05, ledM, [1, 1]); at(led, B0, 3.9, -2.0);
  return {
    update(st, f) {
      for (let i = 0; i < reels.length; i++) reels[i].rotation.z = (st.reel ?? 0) * (i % 2 ? 1 : -1.3);
      doorG.rotation.y = (st.door ?? 0) * 1.4;
    },
  };
}
