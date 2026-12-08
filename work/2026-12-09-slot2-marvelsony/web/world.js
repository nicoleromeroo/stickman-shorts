// Marvel/Sony: today's cinema lobby at the origin, a 1998 film-studio office at x=1000,
// the broke comic company's office (deal table) at x=2000, the studio boardroom at x=3000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at } = api;
  const X1 = 1000, X2 = 2000, X3 = 3000;
  const room = (cx, wallM, floorM, w = 10, d = 9, h = 4.2) => {
    const fl = tbox(w, 0.3, d, floorM, [2, 2]); at(fl, cx, -0.15, 0); fl.castShadow = false;
    const back = tbox(w, h, 0.3, wallM, [3, 3]); at(back, cx, h / 2, -3.0); back.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, h, d, wallM, [3, 3]); at(sw, cx + s * w / 2, h / 2, 0); sw.castShadow = false; }
    const ceil = tbox(w, 0.2, d, toon("ceil" + cx, { color: "#efe6d6" }), [4, 4]); at(ceil, cx, h + 0.1, 0); ceil.castShadow = false;
  };
  const stripes = P.ctex("stripes", 256, 256, (g, r, W, H) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#fbf7ec" : "#d8333a"; g.fillRect(i * 32, 0, 32, H); } g.fillStyle = "#2a2232"; for (let i = 0; i <= 8; i++) g.fillRect(i * 32 - 2, 0, 4, H); });
  const peel = P.ctex("peel", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#8fa48a"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 26; k++) { g.fillStyle = P.jit(r, "#a8b49a", 0.08); g.beginPath(); g.ellipse(r() * W, r() * H, 20 + r() * 50, 12 + r() * 30, r() * 3, 0, 7); g.fill(); }
    for (let k = 0; k < 10; k++) { g.fillStyle = "#6e7e68"; g.fillRect(r() * W, r() * H, 3, 30 + r() * 60); }
    g.fillStyle = "#5e6e5a"; g.fillRect(0, H - 40, W, 40);
  });
  const skyline = P.ctex("skyline", 512, 256, (g, r, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#7ab4ec"); gr.addColorStop(1, "#d8ecff"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 34) { const h = 60 + r() * 120; g.fillStyle = P.jit(r, "#6a88b0", 0.08); g.fillRect(x, H - h, 30, h); g.fillStyle = "#dfeeff"; for (let y = H - h + 10; y < H - 8; y += 16) for (let xx = x + 5; xx < x + 26; xx += 9) g.fillRect(xx, y, 4, 6); }
  }, { repeat: false });
  const woodTable = toon("tblw", { map: P.wood("tb", "#8a5a34") });

  // ================= cinema lobby today (origin) =================
  room(0, toon("cineW", { color: "#4a2a4a" }), toon("cineF", { map: P.carpet() }), 11, 9, 4.6);
  const mar = tbox(1.9, 0.85, 0.12, toon("marF", { color: "#2a1e2e" }), [1, 1]); at(mar, 0.35, 2.75, -2.8);
  const marS = tbox(1.7, 0.47, 0.04, unlit("marS", { map: P.signTex("dec18", "DEC 18", "#fff4d0", "#2a1e2e", 512, 140, "bold 64px Georgia, serif") }), [1.7, 0.47]); at(marS, 0.35, 2.75, -2.72);
  const bulbM = unlit("bulb", { color: "#ffe9a0" });
  for (let i = 0; i < 10; i++) { const b = sph(0.045, bulbM, scene, 8); at(b, 0.35 - 0.88 + i * (1.76 / 9), 3.14, -2.7); const b2 = sph(0.045, bulbM, scene, 8); at(b2, 0.35 - 0.88 + i * (1.76 / 9), 2.36, -2.7); }
  const counter = tbox(3.2, 1.05, 0.8, toon("stripe", { map: stripes }), [1.2, 1.2]); at(counter, 3.4, 0.525, -2.2);
  const ctop = tbox(3.3, 0.08, 0.9, toon("ctop", { color: "#f4ead8" }), [1, 1]); at(ctop, 3.4, 1.09, -2.2);
  const gold = toon("gold", { color: "#e8c45a" }), rope = toon("rope", { color: "#c0353a" });
  for (const x of [-3.2, -1.8, -0.4]) { const p = cyl(0.05, 0.07, 1.0, gold, 10); at(p, x, 0.5, -1.4); const k = sph(0.09, gold, scene, 10); at(k, x, 1.05, -1.4); }
  for (const x of [-2.5, -1.1]) { const r = tbox(1.3, 0.06, 0.06, rope, [1, 1]); at(r, x, 0.82, -1.4); }
  for (const x of [-4.2, 4.6]) { const d = tbox(1.4, 2.6, 0.1, unlit("door" + x, { color: "#1a1222" }), [1, 1]); at(d, x, 1.3, -2.8); }

  // ================= 1998 studio office (x=1000) =================
  room(X1, toon("offW", { color: "#e6d8bc" }), toon("offF", { color: "#7a8aa0" }));
  const win = tbox(2.4, 1.6, 0.04, unlit("win98", { map: skyline }), [2.4, 1.6]); at(win, X1 + 1.9, 2.1, -2.82);
  for (const [dx, dy, w, h] of [[0, 0.84, 2.5, 0.1], [0, -0.84, 2.5, 0.1], [-1.22, 0, 0.1, 1.7], [1.22, 0, 0.1, 1.7], [0, 0, 0.07, 1.6]]) { const b = tbox(w, h, 0.08, toon("wfr", { color: "#fbf7ec" }), [1, 1]); at(b, X1 + 1.9 + dx, 2.1 + dy, -2.78); }
  const desk = tbox(2.2, 0.78, 0.9, woodTable, [1, 1]); at(desk, X1 - 0.6, 0.39, -1.8);
  const crt = tbox(0.62, 0.52, 0.55, toon("crt", { color: "#d8d0b8" }), [1, 1]); at(crt, X1 - 1.05, 1.04, -1.85);
  const scr = tbox(0.46, 0.36, 0.02, unlit("scr", { color: "#5aa0d8" }), [1, 1]); at(scr, X1 - 1.05, 1.06, -1.57);
  const kb = tbox(0.5, 0.04, 0.18, toon("kb", { color: "#d8d0b8" }), [1, 1]); at(kb, X1 - 0.85, 0.8, -1.48);
  const phone = tbox(0.22, 0.1, 0.2, toon("ph", { color: "#2a2632" }), [1, 1]); at(phone, X1 - 0.1, 0.83, -1.7);
  const cal = tbox(0.9, 1.1, 0.03, toon("cal", { map: P.ctex("cal98", 256, 320, (g) => {
    g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, 256, 320); g.fillStyle = "#c0353a"; g.fillRect(0, 0, 256, 90);
    g.fillStyle = "#fbf7ec"; g.font = "bold 72px Arial Black, Impact, sans-serif"; g.textAlign = "center"; g.fillText("1998", 128, 72);
    g.strokeStyle = "#8a8a90"; g.lineWidth = 3; for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(16, 110 + i * 40); g.lineTo(240, 110 + i * 40); g.stroke(); } for (let j = 0; j <= 7; j++) { g.beginPath(); g.moveTo(16 + j * 32, 110); g.lineTo(16 + j * 32, 310); g.stroke(); }
  }, { repeat: false }) }), [0.9, 1.1]); at(cal, X1 - 0.6, 2.3, -2.83);
  const cab = tbox(0.6, 1.3, 0.6, toon("cab", { color: "#9aa0a8" }), [1, 1]); at(cab, X1 - 3.3, 0.65, -2.4);
  const pot = cyl(0.22, 0.17, 0.4, toon("pot", { color: "#c0603a" }), 10); at(pot, X1 + 3.6, 0.2, -2.3);
  const leaves = sph(0.5, toon("plant", { color: "#4a8a4a" }), scene, 10); at(leaves, X1 + 3.6, 0.85, -2.3);

  // ================= broke comic company office (x=2000) =================
  room(X2, toon("peelW", { map: peel }), toon("oldF", { map: P.parquet() }));
  const tab = tbox(2.6, 0.78, 1.2, woodTable, [1, 1]); at(tab, X2, 0.39, -0.6);
  const box = toon("box", { color: "#c89a5a" }), boxD = toon("boxD", { color: "#a87a44" });
  for (const [x, y, z, s] of [[-3.4, 0.3, -2.2, 0.6], [-2.8, 0.3, -2.3, 0.6], [-3.1, 0.9, -2.25, 0.6], [3.2, 0.3, -2.2, 0.6], [3.4, 0.9, -2.3, 0.6], [2.6, 0.25, -1.4, 0.5], [-3.6, 0.25, -0.6, 0.5]]) {
    const b = tbox(s * 1.1, s, s, box, [1, 1]); at(b, X2 + x, y, z); const t = tbox(s * 1.12, 0.04, 0.12, boxD, [1, 1]); at(t, X2 + x, y + s / 2, z);
  }
  const sale = tbox(1.1, 0.4, 0.03, unlit("sale", { map: P.signTex("sale", "FOR SALE", "#fbf7ec", "#c0353a", 512, 180, "bold 96px Arial Black, Impact, sans-serif") }), [1.1, 0.4]); at(sale, X2 - 3.1, 0.62, -1.93);
  const cord = cyl(0.01, 0.01, 1.2, toon("cord", { color: "#2a2632" }), 6); at(cord, X2 + 0.2, 3.6, -0.6);
  const bare = sph(0.12, unlit("bare", { color: "#fff0b0" }), scene, 10); at(bare, X2 + 0.2, 2.95, -0.6);
  const board = tbox(1.6, 1.0, 0.04, toon("cork", { color: "#b8885a" }), [1, 1]); at(board, X2 + 1.4, 2.0, -2.82);
  for (let i = 0; i < 4; i++) { const n = tbox(0.3, 0.36, 0.02, toon("note" + i, { color: ["#fbf7ec", "#ffe066", "#fbf7ec", "#9be36a"][i] }), [1, 1]); at(n, X2 + 0.95 + (i % 2) * 0.8 + (i > 1 ? 0.15 : 0), 2.2 - (i > 1 ? 0.45 : 0), -2.79, i); }
  const bill = tbox(0.8, 0.5, 0.02, toon("bill", { map: P.signTex("unpaid", "UNPAID", "#fbf7ec", "#c0353a", 512, 300, "bold 110px Arial Black, Impact, sans-serif") }), [0.8, 0.5]); at(bill, X2 - 1.2, 2.2, -2.82);
  // 2009: a golden spotlight disc on the table area
  const glow = cyl(1.8, 1.8, 0.02, unlit("glowD", { color: "#ffe9a0" }), 32); at(glow, X2, 0.02, -0.6);

  // ================= studio boardroom (x=3000) =================
  room(X3, toon("brW", { map: P.panel("br", "#5a3a2a", "#c8a24a") }), toon("brF", { map: P.carpet() }), 11, 9);
  const bwin = tbox(4.2, 2.0, 0.04, unlit("bwin", { map: skyline }), [4.2, 2.0]); at(bwin, X3, 2.3, -2.82);
  for (const [dx, w] of [[-2.1, 0.12], [2.1, 0.12], [-0.7, 0.08], [0.7, 0.08]]) { const b = tbox(w, 2.1, 0.08, toon("bfr", { color: "#2a1e18" }), [1, 1]); at(b, X3 + dx, 2.3, -2.78); }
  const long = tbox(3.6, 0.78, 1.3, toon("ltab", { map: P.wood("lt", "#4a2a1a") }), [1, 1]); at(long, X3, 0.39, -0.9);
  for (const x of [-1.2, 0, 1.2]) { const ch = tbox(0.6, 1.3, 0.15, toon("chair", { color: "#2a2232" }), [1, 1]); at(ch, X3 + x, 0.65, -2.1); }
  const plant2 = sph(0.55, toon("plant", { color: "#4a8a4a" }), scene, 10); at(plant2, X3 + 4.2, 0.9, -2.3);
  const pot2 = cyl(0.25, 0.2, 0.45, toon("pot", { color: "#c0603a" }), 10); at(pot2, X3 + 4.2, 0.22, -2.3);

  return { update(st) { glow.visible = !!st.glow; bare.visible = cord.visible = !st.glow; } };
}
