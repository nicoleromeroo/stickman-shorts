// Great Stink: Thames + Parliament (origin), London street (x=400), Commons chamber (x=1000), sewer tunnel (x=-400).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, building } = api;
  const brick = (key, base) => P.ctex("brk" + key, 256, 256, (g, r, W, H) => { g.fillStyle = "#6a4a3a"; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < W; x += 32) { g.fillStyle = P.jit(r, base, 0.08); g.fillRect(x + 1, y + 1, 30, 14); } });
  const gothic = P.ctex("gothic", 256, 512, (g, r, W, H) => {
    g.fillStyle = "#d9c79a"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#c4b082"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 8, H);
    for (const y0 of [60, 280]) for (let x = 16; x < W; x += 64) {
      g.fillStyle = "#3a4458"; g.beginPath(); g.moveTo(x + 6, y0 + 160); g.lineTo(x + 6, y0 + 40); g.quadraticCurveTo(x + 24, y0, x + 42, y0 + 40); g.lineTo(x + 42, y0 + 160); g.closePath(); g.fill();
      g.strokeStyle = "#8f7d56"; g.lineWidth = 4; g.stroke(); g.fillStyle = "#c4b082"; g.fillRect(x + 22, y0 + 30, 4, 130);
    }
    g.fillStyle = "#a89468"; g.fillRect(0, 0, W, 10); g.fillRect(0, 250, W, 8);
  });
  // ground
  const gg = new THREE.PlaneGeometry(6000, 6000); gg.rotateX(-Math.PI / 2); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1500, uv.getY(i) * 1500);
  add(new THREE.Mesh(gg, toon("cob", { map: P.cobble() }))).castShadow = false;
  // the Thames (sickly brown-green)
  const riverM = toon("thames", { map: P.water(), color: "#9aa060" });
  const river = tbox(3000, 0.2, 80, riverM, [14, 14]); at(river, 0, 0.02, -45); river.castShadow = false;
  for (const z of [-4, -86]) { const e = tbox(3000, 1.6, 2, toon("emb", { color: "#b5a98c" }), [4, 4]); at(e, 0, 0.3, z); }
  // Parliament on the far bank, facing the river (+z)
  const gM = toon("gothic", { map: gothic }), roofM = toon("pRoof", { color: "#5d6b80" }), stone = toon("pStone", { color: "#cdbb8c" });
  const parl = new THREE.Group(); parl.position.set(0, 0, -100); scene.add(parl);
  const body = tbox(140, 18, 24, gM, [8, 16], parl); body.position.y = 9;
  frustum([0, 0], [140, 24], 18, [0, 0], [136, 4], 26, roofM, [6, 6], parl);
  for (let x = -66; x <= 66; x += 12) { const tw = tbox(2.2, 24, 2.2, stone, [2, 4], parl); tw.position.set(x, 12, 12.4); const sp = frustum([x, 12.4], [2.4, 2.4], 24, [x, 12.4], [0.1, 0.1], 28, stone, [1, 1], parl); }
  const vt = tbox(16, 60, 16, gM, [8, 16], parl); vt.position.set(-62, 30, 0);
  const ct = tbox(10, 60, 10, gM, [8, 16], parl); ct.position.set(70, 30, 6);
  const cTop = tbox(11, 9, 11, stone, [4, 4], parl); cTop.position.set(70, 64.5, 6);
  frustum([70, 6], [11, 11], 69, [70, 6], [0.4, 0.4], 84, roofM, [3, 3], parl);
  const clock = new THREE.Mesh(new THREE.CircleGeometry(4, 32), unlit("clock", { map: P.ctex("clockface", 128, 128, (g) => { g.fillStyle = "#f4ead2"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = "#1d1b22"; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillRect(64 + Math.cos(a) * 48 - 3, 64 + Math.sin(a) * 48 - 3, 6, 6); } g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(90, 70); g.stroke(); }, { repeat: false }) }));
  add(clock, parl, "world"); clock.position.set(70, 64.5, 11.6); clock.castShadow = false;
  // river terrace in front of Parliament (where lawmakers stand)
  const terr = tbox(140, 1.6, 8, toon("terrace", { color: "#c9b890" }), [4, 4]); at(terr, 0, 0.8, -84);
  // near bank: sewage outfall pipes
  const pipeM = toon("pipe", { color: "#8a7a66" });
  for (const x of [-20, -6, 8, 22]) { const pp = cyl(0.5, 0.5, 2.4, pipeM, 14); pp.rotation.x = Math.PI / 2; at(pp, x, 0.85, -5.4); }
  for (let i = 0; i < 40; i++) building(-500 + i * 26, 30, Math.PI, 8, 4, i, scene, i % 3 === 0);
  // ---- London street (x=400) ----
  const brM = toon("brick", { map: brick("a", "#a85a3a") }), brM2 = toon("brick2", { map: brick("b", "#9a6a4a") });
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const b = tbox(12, 14, 10, i % 2 ? brM : brM2, [2, 2]); at(b, 400 + s * 9, 7, 200 - i * 12.5); }
  const stand = tbox(1.6, 2.2, 0.8, toon("stand", { color: "#3a5a3a" }), [1, 1]); at(stand, 397.2, 1.1, 194);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), unlit("news", { map: P.signTex("news2", "THE GREAT STINK!", "#f4ead2", "#1d1b22", 640, 340, "bold 58px Georgia, serif") }));
  add(board, scene, "world"); board.position.set(397.2, 1.55, 194.42); board.castShadow = false;
  // ---- Commons chamber (x=1000) ----
  const ch = new THREE.Group(); ch.position.set(1000, 0, 0); scene.add(ch);
  const woodPan = toon("woodPanel", { map: P.panel("wood", "#8a5a34", "#c8a24a") });
  const fl = tbox(16, 0.2, 18, toon("chFloor", { map: P.carpet() }), [4, 4], ch); fl.position.y = -0.1;
  for (const [w, d, x, z] of [[16, 0.4, 0, -8], [16, 0.4, 0, 9], [0.4, 18, -7, 0.5], [0.4, 18, 7, 0.5]]) { const wl = tbox(w, 9, d, woodPan, [3.2, 7], ch); wl.position.set(x, 4.5, z); wl.castShadow = false; }
  const ceil = tbox(16, 0.3, 18, toon("chCeil", { color: "#6a4a2a" }), [4, 4], ch); ceil.position.set(0, 9, 0.5); ceil.castShadow = false;
  const benchM = toon("bench", { color: "#3f7a4a" });
  for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { const b = tbox(1.2, 0.5 + r * 0.45, 12, benchM, [1, 2], ch); b.position.set(s * (3.2 + r * 1.2), (0.5 + r * 0.45) / 2, -0.5); }
  for (const z of [-5, 0, 5]) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 5), unlit("chWin", { color: new THREE.Color("#e9dcb8") }));
    add(win, ch, "world"); win.position.set(-6.78, 4.8, z); win.rotation.y = Math.PI / 2; win.castShadow = false;
    for (const dz of [-1.5, 1.5]) { const c = tbox(0.3, 6, 0.9, toon("curtG", { color: "#7a8a3a" }), [1, 2], ch); c.position.set(-6.5, 4.6, z + dz); }
  }
  const table = tbox(1.8, 1.0, 4, toon("chTable", { map: P.wood("chT", "#6a4428") }), [1, 1], ch); table.position.set(0, 0.5, -1);
  // ---- sewer tunnel (x=-400) ----
  const tunM = new THREE.MeshToonMaterial({ gradientMap: null, map: brick("tun", "#b06a3a"), side: THREE.DoubleSide });
  tunM.map.repeat.set(12, 3);
  const tun = add(new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 120, 32, 1, true), tunM)); tun.rotation.x = Math.PI / 2; tun.position.set(-400, 3.6, -40); tun.castShadow = false;
  const tfloor = tbox(7, 0.2, 120, toon("tFloor", { color: "#6a5a4a" }), [2, 2]); at(tfloor, -400, 0.05, -40);
  const lampM = unlit("tLamp", { color: new THREE.Color("#ffd98a").multiplyScalar(1.4) });
  for (let z = 10; z > -100; z -= 9) { const l = sph(0.25, lampM, scene, 8); at(l, -403.2, 4.5, z); }
  return { update(st, f) { riverM.map.offset.x = f * 0.0012; } };
}
