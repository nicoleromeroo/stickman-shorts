// Santa Tracker sets (far apart): your bedroom on Christmas Eve today (origin) + an invented tracker phone (set "p"),
// a 1955 living room (OX), the newspaper ad insert (NX), the 1955 radar room with a big glass wall map (RX),
// a volunteer phone room today (MX). The app, newspaper and map are our own designs: no logos, no real brands.
export const PH = [-0.35, 1.15, -0.2];
export const OX = 2000, NX = 3000, RX = 4000, MX = 5000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph } = api;
  const col = (c) => toon("c" + c, { color: c });
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif';
  const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const bx = (w, h, d, m, x, y, z, par, tile = [1, 1]) => { const b = tbox(w, h, d, m, tile, par); b.position.set(x, y, z); return b; };
  const pl = (w, h, m, x, y, z, par) => { const o = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), par); o.castShadow = false; o.position.set(x, y, z); return o; };
  const board = (key, w, h, draw, o = {}) => unlit("bd" + key, { map: P.ctex("bd" + key, w, h, draw, { repeat: false }), ...o });
  const text = (g, s, x, y, size, c, stroke, align = "center") => { g.font = `${size}px ${FONT}`; g.textAlign = align; g.textBaseline = "middle"; if (stroke) { g.lineJoin = "round"; g.strokeStyle = stroke; g.lineWidth = size * 0.16; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
  const ink = "#1c1630";
  const wallTex = (key, a, b) => toon(key, { map: P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H); }) });
  const room = (X, wallM, floorM, w = 8, d = 9, h = 3.4) => { const g = grp(X); bx(w, 0.2, d, floorM, 0, -0.1, 0, g, [3, 3]).castShadow = false;
    bx(w, h, 0.2, wallM, 0, h / 2, -3.4, g, [2, 2]); for (const s of [-1, 1]) bx(0.2, h, d, wallM, s * w / 2, h / 2, 0, g, [2, 2]); bx(w, 0.2, d, col("#e4e0f2"), 0, h + 0.05, 0, g).castShadow = false; return g; };
  const glowTex = (key, rgb) => P.ctex(key, 128, 128, (g, r, W, H) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${rgb},0.6)`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }, { repeat: false });
  // stylised continents for every map (our own drawing, roughly a top-of-the-world view)
  const lands = (g, W, H, fill, edge) => { g.fillStyle = fill; g.strokeStyle = edge; g.lineWidth = Math.max(3, W / 160);
    const blob = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H))); g.closePath(); g.fill(); g.stroke(); };
    blob([[0.05, 0.3], [0.2, 0.18], [0.36, 0.2], [0.42, 0.34], [0.34, 0.5], [0.3, 0.62], [0.22, 0.58], [0.12, 0.48]]); // north america
    blob([[0.27, 0.64], [0.34, 0.66], [0.36, 0.8], [0.3, 0.95], [0.26, 0.82]]); // south america
    blob([[0.36, 0.1], [0.44, 0.06], [0.48, 0.14], [0.42, 0.2]]); // greenland
    blob([[0.5, 0.26], [0.62, 0.18], [0.92, 0.2], [0.97, 0.36], [0.86, 0.5], [0.72, 0.52], [0.6, 0.42], [0.52, 0.4]]); // eurasia
    blob([[0.5, 0.46], [0.62, 0.48], [0.66, 0.62], [0.58, 0.85], [0.52, 0.66]]); // africa
    blob([[0.82, 0.72], [0.92, 0.7], [0.94, 0.82], [0.84, 0.84]]); }; // australia

  // ================= BEDROOM today (origin) =================
  const B = room(0, wallTex("bWall", "#3f4a8a", "#4a55a0"), toon("bFloor", { map: P.parquet() }));
  const night = P.ctex("bNight", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#18224a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#fff6c8"; for (let i = 0; i < 40; i++) g.fillRect(r() * W2, r() * H2 * 0.7, 3, 3); g.fillStyle = "#eef2fc"; g.fillRect(0, H2 * 0.78, W2, H2); for (let x = 0; x < W2; x += 36) { g.beginPath(); g.arc(x + 18, H2 * 0.78, 18, Math.PI, 0); g.fill(); } }, { repeat: false });
  pl(1.3, 1.1, unlit("bNightM", { map: night }), 1.4, 1.95, -3.29, B); const fr = col("#f4f1ea");
  for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0], [0.06, 1.2, 0, 0]]) bx(w, h, 0.08, fr, 1.4 + x, 1.95 + y, -3.26, B);
  const rw = toon("bWood", { map: P.wood("bWood", "#9a6a3e") });
  const blanket = toon("bBlk", { map: P.ctex("bBlk", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#c83a4a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#b02e3e"; for (let y = 0; y < H2; y += 64) g.fillRect(0, y, W2, 24); g.fillStyle = "#f4f1ea"; for (let x = 0; x < W2; x += 64) g.fillRect(x + 28, 0, 6, H2); }) });
  bx(2.2, 0.32, 1.9, rw, -1.45, 0.16, -2.15, B); bx(2.1, 0.2, 1.8, blanket, -1.45, 0.42, -2.15, B); bx(2.2, 1.0, 0.1, rw, -1.45, 0.6, -3.08, B);
  bx(0.7, 0.16, 0.4, col("#f4f1ea"), -1.9, 0.6, -2.75, B); bx(0.7, 0.16, 0.4, col("#f4f1ea"), -0.95, 0.6, -2.75, B);
  bx(0.6, 0.6, 0.5, rw, 0.15, 0.3, -2.75, B);
  const lamp = grp(0.15, 0.6, -2.78, B); cyl(0.13, 0.16, 0.05, col("#e8b04a"), 14, lamp).position.y = 0.025; cyl(0.025, 0.025, 0.42, col("#e8b04a"), 8, lamp).position.y = 0.26; cyl(0.13, 0.26, 0.28, unlit("bShade", { color: "#ffd88a" }), 16, lamp).position.y = 0.58;
  const gl = pl(1.4, 1.4, unlit("bGlow", { map: glowTex("bGlowT", "255,220,140"), transparent: true }), 0.15, 1.18, -3.25, B); gl.userData.kind = "soft"; gl.material.depthWrite = false;
  // fairy lights along the back wall + a little tree on the desk side
  const BUL = ["#ff5a5a", "#ffd84a", "#5ad08a", "#5aa8ff", "#ff8ad8"];
  for (let i = 0; i < 26; i++) { const x = -3.6 + i * 0.29, y = 3.05 - 0.12 * Math.sin((i % 6) / 6 * Math.PI); const b = sph(0.045, unlit("bul" + (i % 5), { color: BUL[i % 5] }), B, 8); b.position.set(x, y, -3.25); }
  const wire = bx(7.6, 0.015, 0.015, col("#2a3a2a"), 0, 3.05, -3.27, B); wire.castShadow = false;
  const tree = grp(2.3, 0, -2.6, B); cyl(0.12, 0.12, 0.3, col("#c8562c"), 10, tree).position.y = 0.15;
  [[0.55, 0.7, 0.6], [0.42, 0.6, 1.0], [0.28, 0.5, 1.35]].forEach(([r, h, y]) => { cyl(0.02, r, h, col("#2f6a4c"), 12, tree).position.y = y; });
  for (let i = 0; i < 10; i++) { const a = i * 2.1, y = 0.45 + (i % 5) * 0.2, rr = 0.5 - (y - 0.45) * 0.55; const b = sph(0.04, unlit("bul" + (i % 5), { color: BUL[i % 5] }), tree, 8); b.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr + 0.05); }
  { const s = sph(0.08, unlit("star", { color: "#ffe066" }), tree, 8); s.position.y = 1.65; }
  bx(2.6, 0.02, 1.8, toon("bRug", { map: P.ctex("bRug", 256, 256, (g, r, W2, H2) => { g.fillStyle = "#2f8f7a"; g.fillRect(0, 0, W2, H2); g.fillStyle = "#3aa08a"; for (let y = 8; y < H2; y += 40) g.fillRect(0, y, W2, 14); }) }), -0.6, 0.06, -0.4, B).castShadow = false;

  // ---------- the tracker phone (insert, screen faces +z) ----------
  const Ph = grp(...PH, B);
  const PW = 0.36, PHh = 0.72, SW = PW - 0.02, SH = PHh - 0.03;
  bx(PW + 0.03, PHh + 0.03, 0.035, col(ink), 0, 0, -0.02, Ph);
  const screen = board("trk", 400, 800, (g, r, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0e1a40"); gr.addColorStop(1, "#1a2c66"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff6c8"; for (let i = 0; i < 50; i++) g.fillRect(r() * W, r() * H, 2, 2);
    g.fillStyle = "#e8344a"; g.beginPath(); g.roundRect(50, 60, 300, 80, 40); g.fill(); text(g, "SANTA LIVE", 200, 102, 44, "#ffffff");
    g.save(); g.translate(0, 210); lands(g, W, 360, "#3aa86a", "#a8f0c0"); g.restore();
    g.strokeStyle = "rgba(160,200,255,0.25)"; g.lineWidth = 2; for (let x = 0; x <= W; x += 50) { g.beginPath(); g.moveTo(x, 210); g.lineTo(x, 570); g.stroke(); } for (let y = 210; y <= 570; y += 45) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = "#24346e"; g.fillRect(0, 640, W, 160); text(g, "TONIGHT", 200, 690, 40, "#ffe066"); text(g, "follow the sleigh", 200, 745, 28, "#cfe0ff"); });
  pl(SW, SH, screen, 0, 0, 0, Ph);
  const dotTex = P.ctex("sdot", 128, 128, (g) => { g.clearRect(0, 0, 128, 128); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,240,160,0.95)"); gr.addColorStop(0.35, "rgba(255,90,90,0.9)"); gr.addColorStop(1, "rgba(255,90,90,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }, { repeat: false });
  const sDot = pl(0.07, 0.07, unlit("sdotM", { map: dotTex, transparent: true }), 0, 0, 0.004, Ph); sDot.material.depthWrite = false;
  const trail = []; for (let i = 0; i < 12; i++) { const t = pl(0.008, 0.008, unlit("trl", { color: "#ffe066" }), 0, 0, 0.003, Ph); trail.push(t); }
  // screen path of the sleigh in screen-local metres (y = 0 is the screen centre; map spans y 0.03..0.17 local up)
  const sx = (u) => (u - 0.5) * SW, sy = (v) => (0.5 - v) * SH; // u,v in 0..1 of the 400x800 texture
  const route = (t) => { const u = 0.92 - 0.8 * t, v = (210 + 360 * (0.3 + 0.12 * Math.sin(t * 5))) / 800; return [sx(u), sy(v)]; };

  // ================= 1955 LIVING ROOM (OX) =================
  const O = room(OX, toon("oWall", { map: P.ctex("oWall", 256, 256, (g, r, W, H) => { g.fillStyle = "#d8c49a"; g.fillRect(0, 0, W, H); g.fillStyle = "#c8a878"; for (let y = 16; y < H; y += 64) for (let x = 16; x < W; x += 64) { g.beginPath(); g.arc(x + (y % 128 ? 32 : 0), y, 8, 0, 7); g.fill(); } }) }), toon("oFloor", { map: P.wood("oFloor", "#8a5a34") }));
  bx(7.8, 0.12, 0.06, col("#7a4e2c"), 0, 0.06, -3.29, O);
  // calendar
  const calM = board("cal55", 300, 380, (g, r, W, H) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, W, H); g.fillStyle = "#c83a4a"; g.fillRect(0, 0, W, 100); text(g, "DECEMBER", W / 2, 52, 46, "#fff8e4"); text(g, "1955", W / 2, 220, 120, "#2a1620");
    g.fillStyle = "#c8bca8"; for (let i = 0; i < 14; i++) g.fillRect(24 + (i % 7) * 38, 300 + Math.floor(i / 7) * 34, 30, 26); });
  bx(1.05, 1.3, 0.05, col("#7a4e2c"), -1.0, 1.95, -3.28, O); pl(0.95, 1.2, calM, -1.0, 1.95, -3.25, O);
  // phone table + rotary phone
  bx(0.8, 0.06, 0.55, col("#7a4e2c"), -1.0, 0.72, -2.7, O); for (const [x, z] of [[-1.33, -2.9], [-0.67, -2.9], [-1.33, -2.5], [-0.67, -2.5]]) bx(0.05, 0.7, 0.05, col("#5a3a22"), x, 0.35, z, O);
  const rot = grp(-1.0, 0.75, -2.62, O); { const b = cyl(0.17, 0.2, 0.14, col("#1c1630"), 16, rot); b.position.y = 0.07; const d = cyl(0.11, 0.11, 0.02, col("#e8e4d8"), 16, rot); d.position.set(0, 0.13, 0.08); d.rotation.x = 0.5;
    bx(0.42, 0.06, 0.08, col("#1c1630"), 0, 0.19, -0.04, rot); for (const s of [-1, 1]) bx(0.08, 0.08, 0.1, col("#1c1630"), s * 0.2, 0.17, -0.04, rot); }
  // armchair, radio, little tree with big bulbs, window with snow
  const chair = col("#4a7a5c"); bx(1.0, 0.45, 0.9, chair, 1.5, 0.23, -2.5, O); bx(1.0, 0.8, 0.25, chair, 1.5, 0.75, -2.95, O); for (const s of [-1, 1]) bx(0.2, 0.6, 0.9, chair, 1.5 + s * 0.5, 0.3, -2.5, O);
  bx(0.7, 0.45, 0.35, col("#a8703c"), 0.3, 0.96, -3.1, O); bx(0.5, 0.25, 0.02, col("#e8d8a8"), 0.3, 1.0, -2.92, O); bx(0.75, 0.74, 0.35, col("#7a4e2c"), 0.3, 0.37, -3.1, O);
  const ot = grp(-2.6, 0, -2.6, O); cyl(0.1, 0.1, 0.25, col("#c83a4a"), 10, ot).position.y = 0.12; [[0.6, 0.8, 0.6], [0.45, 0.7, 1.1], [0.3, 0.6, 1.5]].forEach(([r, h, y]) => { cyl(0.02, r, h, col("#2f6a4c"), 12, ot).position.y = y; });
  for (let i = 0; i < 9; i++) { const a = i * 2.3, y = 0.45 + (i % 4) * 0.28, rr = 0.55 - (y - 0.45) * 0.5; const b = sph(0.06, unlit("bul" + (i % 5), { color: BUL[i % 5] }), ot, 8); b.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr + 0.05); }
  pl(1.3, 1.1, unlit("oWin", { map: night }), 2.0, 1.95, -3.29, O); for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0]]) bx(w, h, 0.08, col("#f4ead6"), 2.0 + x, 1.95 + y, -3.26, O);
  bx(3.0, 0.02, 2.0, toon("oRug", { map: P.carpet() }), 0, 0.03, -1.2, O).castShadow = false;

  // ================= NEWSPAPER insert (NX) =================
  const N = grp(NX); bx(8, 0.2, 8, col("#6a4a32"), 0, -0.1, 0, N).castShadow = false; bx(8, 5, 0.2, col("#5a3a2a"), 0, 2.5, -0.4, N);
  let numX = 640;
  const news = board("news", 900, 1200, (g, r, W, H) => { g.fillStyle = "#f2ecd8"; g.fillRect(0, 0, W, H); text(g, "THE EVENING PAPER", W / 2, 70, 62, "#2a2420"); g.fillStyle = "#2a2420"; g.fillRect(30, 115, W - 60, 6); g.fillRect(30, 128, W - 60, 2);
    g.font = '20px Georgia, serif'; g.fillStyle = "#8a8478"; for (let c = 0; c < 3; c++) for (let y = 160; y < H - 30; y += 22) if (c !== 1 || y < 300 || y > 1010) g.fillRect(40 + c * 285, y, 250 - (y * 7 % 60), 8);
    // the ad (our own design)
    g.fillStyle = "#fffaf0"; g.fillRect(150, 300, 600, 700); g.lineWidth = 10; g.strokeStyle = "#c83a4a"; g.setLineDash([26, 14]); g.strokeRect(150, 300, 600, 700); g.setLineDash([]);
    text(g, "HEY, KIDS!", W / 2, 380, 72, "#c83a4a"); text(g, "CALL", W / 2, 490, 120, "#2a2420"); text(g, "SANTA", W / 2, 610, 130, "#c83a4a", "#7a1a24");
    g.fillStyle = "#e8344a"; g.beginPath(); g.arc(W / 2, 735, 48, 0, 7); g.fill(); g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(W / 2 - 14, 724, 12, 0, 7); g.fill();
    text(g, "ANY TIME, DAY OR NIGHT", W / 2, 820, 36, "#2a2420"); g.font = `70px ${FONT}`; const tw = g.measureText("DIAL 2-431").width + 60; numX = W / 2 - tw / 2; text(g, "DIAL 2-431", numX, 910, 70, "#2a2420", null, "left"); numX += tw - 60 + 30; });
  const NWb = 1.8, NHb = 2.4; pl(NWb, NHb, news, 0, 1.6, 0, N);
  // the digit that is wrong: sits right after "2 - 43 1" (texture x ~ 640, y 910)
  const dU = numX / 900, dV = 910 / 1200, DIG = [(dU - 0.5) * NWb, 1.6 + (0.5 - dV) * NHb];
  const digM = (s, c) => board("dig" + s, 56, 100, (g) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 56, 100); text(g, s, 28, 52, 70, c); });
  const dig7 = pl(0.112, 0.2, digM("7", "#2a2420"), DIG[0], DIG[1], 0.006, N), dig1 = pl(0.112, 0.2, digM("1", "#c83a4a"), DIG[0], DIG[1], 0.006, N);
  const circ = pl(0.42, 0.42, unlit("circ", { map: P.ctex("circ", 200, 200, (g) => { g.clearRect(0, 0, 200, 200); g.lineWidth = 12; g.strokeStyle = "#e8344a"; g.beginPath(); g.ellipse(100, 100, 86, 80, 0.2, 0.3, 6.5); g.stroke(); }, { repeat: false }), transparent: true }), DIG[0], DIG[1], 0.01, N);
  circ.material.depthWrite = false;

  // ================= 1955 RADAR ROOM (RX) =================
  const Rr = room(RX, wallTex("rWall2", "#2c3a4c", "#324256"), toon("rFloor2", { map: P.ctex("rFl2", 256, 256, (g, r, W, H) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#4a5468" : "#3e475a"; g.fillRect(x * 64, y * 64, 64, 64); } }) }), 9, 10, 4.4);
  const MW = 7.2, MH = 3.3, MY = 2.3, MZ = -3.26;
  const mapM = board("wmap", 1440, 660, (g, r, W, H) => { g.fillStyle = "#0e2238"; g.fillRect(0, 0, W, H); lands(g, W, H, "#1f5a4a", "#7af0c0"); g.strokeStyle = "rgba(120,240,200,0.22)"; g.lineWidth = 3; for (let x = 0; x <= W; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = "rgba(122,240,192,0.5)"; g.lineWidth = 4; for (const rr of [120, 220, 320]) { g.beginPath(); g.arc(W * 0.4, H * 0.12, rr, 0, Math.PI); g.stroke(); } });
  bx(MW + 0.3, MH + 0.3, 0.12, col("#a8b0bc"), 0, MY, MZ - 0.08, Rr); pl(MW, MH, mapM, 0, MY, MZ, Rr);
  const mx = (u) => (u - 0.5) * MW, my = (v) => MY + (0.5 - v) * MH;
  const blips = []; for (const [u, v] of [[0.18, 0.32], [0.28, 0.42], [0.34, 0.26], [0.22, 0.52], [0.6, 0.3], [0.75, 0.36], [0.4, 0.15], [0.15, 0.4]]) { const b = pl(0.09, 0.09, unlit("blip", { color: "#ffd84a" }), mx(u), my(v), MZ + 0.012, Rr); blips.push(b); }
  // the sleigh drawing (white chalk) revealed left to right: sleigh + 8 reindeer coming over the top of the map
  const SKW = 1.6, SKH = 0.64;
  const sk = board("sleigh", 1000, 400, (g) => { g.clearRect(0, 0, 1000, 400); g.strokeStyle = "#ffffff"; g.fillStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 12; g.lineCap = g.lineJoin = "round";
    // sleigh at the right, reindeer pull towards the left
    g.beginPath(); g.moveTo(760, 200); g.lineTo(760, 290); g.quadraticCurveTo(840, 300, 920, 260); g.lineTo(940, 200); g.stroke(); g.beginPath(); g.moveTo(730, 320); g.quadraticCurveTo(840, 340, 960, 300); g.stroke();
    g.beginPath(); g.arc(840, 170, 34, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) { const x = 650 - (i >> 1) * 150 + (i % 2) * 20, y = 230 - (i % 2) * 70 - (i >> 1) * 12; g.beginPath(); g.ellipse(x, y, 42, 20, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 40, y - 6); g.lineTo(x - 62, y - 36); g.stroke(); g.beginPath(); g.arc(x - 66, y - 42, 12, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(x - 70, y - 54); g.lineTo(x - 80, y - 80); g.moveTo(x - 62, y - 54); g.lineTo(x - 56, y - 80); g.stroke(); for (const lx of [-24, 24]) { g.beginPath(); g.moveTo(x + lx, y + 18); g.lineTo(x + lx + 8, y + 46); g.stroke(); } }
    g.lineWidth = 6; g.beginPath(); g.moveTo(760, 230); g.lineTo(600, 220); g.stroke(); });
  const skG = new THREE.PlaneGeometry(SKW, SKH); skG.translate(SKW / 2, 0, 0);
  const skP = add(new THREE.Mesh(skG, unlit("sleighM", { map: sk.map, transparent: true })), Rr); skP.castShadow = false; skP.position.set(mx(0.14), my(0.5), MZ + 0.02); skP.material.depthWrite = false;
  // desk + red phone
  const deskM = toon("rDesk", { map: P.wood("rDesk", "#6a5a4a") });
  bx(1.8, 0.08, 0.8, deskM, 0.6, 0.8, -0.6, Rr); bx(1.8, 0.76, 0.06, deskM, 0.6, 0.38, -0.25, Rr); for (const s of [-1, 1]) bx(0.06, 0.76, 0.8, deskM, 0.6 + s * 0.87, 0.38, -0.6, Rr);
  const redP = grp(0.15, 0.84, -0.5, Rr); { const b = cyl(0.16, 0.19, 0.13, col("#d8343e"), 16, redP); b.position.y = 0.065; }
  const hs = grp(0, 0.17, -0.02, redP); bx(0.4, 0.06, 0.08, col("#d8343e"), 0, 0, 0, hs); for (const s of [-1, 1]) bx(0.08, 0.08, 0.1, col("#d8343e"), s * 0.19, -0.02, 0, hs);
  bx(0.4, 0.03, 0.3, col("#f2ecd8"), 1.0, 0.855, -0.6, Rr); for (let i = 0; i < 4; i++) bx(0.06, 0.24, 0.06, col(["#c83a4a", "#e8b04a", "#3f7fd0", "#2f8f5a"][i]), 1.25 + i * 0.07, 0.96, -0.85, Rr);
  // consoles along the side walls
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { bx(0.8, 1.1, 0.9, col("#5a6476"), s * 3.9, 0.55, -2.2 + i * 1.3, Rr); const sc = pl(0.55, 0.4, unlit("con" + ((i + (s > 0 ? 1 : 0)) % 2), { color: (i + (s > 0 ? 1 : 0)) % 2 ? "#5af0b0" : "#3ac0e8" }), s * 3.49, 0.85, -2.2 + i * 1.3, Rr); sc.rotation.y = -s * Math.PI / 2; }

  // ================= VOLUNTEER ROOM today (MX) =================
  const M = room(MX, wallTex("mWall", "#c8d8e8", "#bccce0"), toon("mFloor", { map: P.carpet() }), 9, 11, 3.6);
  const scrM = board("mscr", 960, 540, (g, r, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0e1a40"); gr.addColorStop(1, "#1a2c66"); g.fillStyle = gr; g.fillRect(0, 0, W, H); lands(g, W, H, "#3aa86a", "#a8f0c0"); text(g, "SANTA: ON THE WAY", W / 2, 470, 54, "#ffe066", "#1c1630"); });
  bx(4.3, 2.4, 0.1, col(ink), -0.2, 2.2, -3.32, M); pl(4.1, 2.2, scrM, -0.2, 2.2, -3.26, M);
  const mDot = pl(0.3, 0.3, unlit("mdotM", { map: dotTex, transparent: true }), 0, 2.4, -3.24, M); mDot.material.depthWrite = false;
  const tblM = col("#f4f1ea");
  const desks = [[-0.4, 0.4], [0.55, -0.55], [-0.55, -1.5], [0.55, -2.45]];
  for (const [x, z] of desks) { bx(1.05, 0.06, 0.6, tblM, x, 0.76, z + 0.45, M); bx(1.05, 0.72, 0.05, col("#c8ccd8"), x, 0.36, z + 0.74, M); bx(0.14, 0.04, 0.2, col("#1c1630"), x + 0.25, 0.8, z + 0.45, M); bx(0.3, 0.2, 0.02, col("#ffe066"), x - 0.25, 0.86, z + 0.5, M); }
  for (let i = 0; i < 24; i++) { const b = sph(0.05, unlit("bul" + (i % 5), { color: BUL[i % 5] }), M, 8); b.position.set(-4.3, 3.1 - 0.12 * Math.sin((i % 6) / 6 * Math.PI), -4 + i * 0.38); }
  const mt = grp(2.8, 0, -2.6, M); [[0.8, 1.0, 0.6], [0.6, 0.9, 1.3], [0.4, 0.8, 1.9]].forEach(([r, h, y]) => { cyl(0.02, r, h, col("#2f6a4c"), 12, mt).position.y = y; }); cyl(0.12, 0.12, 0.3, col("#6a4228"), 8, mt).position.y = 0.15;
  for (let i = 0; i < 12; i++) { const a = i * 2.1, y = 0.4 + (i % 6) * 0.28, rr = 0.75 - (y - 0.4) * 0.45; const b = sph(0.06, unlit("bul" + (i % 5), { color: BUL[i % 5] }), mt, 8); b.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); }

  return { update(s, f, shot) {
    B.visible = shot.set === "bed" || shot.set === "p"; Ph.visible = shot.set === "p" || !!s.phone3d; O.visible = shot.set === "old"; N.visible = shot.set === "news"; Rr.visible = shot.set === "radar"; M.visible = shot.set === "vol";
    if (Ph.visible) { const t = s.route ?? 0, [x, y] = route(t); sDot.position.set(x, y, 0.004); const k = 1 + 0.25 * Math.sin(f * 0.3); sDot.scale.set(k, k, 1);
      trail.forEach((m, i) => { const tt = t - (i + 1) * 0.025; m.visible = tt > 0; if (m.visible) { const [a, b] = route(tt); m.position.set(a, b, 0.003); } }); }
    if (N.visible) { const fl = s.flip ?? 0; dig7.visible = fl < 0.5; dig1.visible = fl >= 0.5; const wob = s.wob ?? 0; for (const d of [dig7, dig1]) { d.rotation.z = wob * 0.35 * Math.sin(f * 1.3); d.position.y = DIG[1] + wob * 0.02 * Math.sin(f * 1.7); }
      circ.visible = (s.circ ?? 0) > 0; const c = Math.max(0.01, s.circ ?? 0); circ.scale.set(c, c, 1); }
    if (Rr.visible) { const ring = s.ring ?? 0; redP.position.x = 0.15 + ring * 0.012 * Math.sin(f * 2.9); hs.position.y = 0.17 + ring * 0.025 * Math.abs(Math.sin(f * 1.6)); hs.visible = !s.lifted;
      blips.forEach((b, i) => { b.visible = Math.floor((f + i * 7) / 12) % 3 !== 0; });
      const u = Math.max(0.001, s.sketch ?? 0); skP.visible = u > 0.002; const pa = skG.attributes.position, uv = skG.attributes.uv; pa.setX(1, SKW * u); pa.setX(3, SKW * u); uv.setX(1, u); uv.setX(3, u); pa.needsUpdate = uv.needsUpdate = true; }
    if (M.visible) { const t = (f % 300) / 300; mDot.position.set(-0.2 + 1.7 - 3.4 * t, 2.4 + 0.25 * Math.sin(t * 5), -3.24); }
  } };
}
