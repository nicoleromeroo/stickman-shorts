// Sets (far apart): tokyo street (origin; shop at z = -12, side streets +-x), counter (CX), 100 pegs (PX), 1974 wall + growing city (OX),
// Tokyo living room (HX), your own dining room (DX). The chain is only named in the 1974 ad text; bucket + shop design are invented.
export const CX = 2000, PX = 3000, OX = 4000, HX = 6000, DX = 8000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, frustum } = api;
  const FONT = '"Lucky", "Arial Black", Impact, sans-serif', JP = '"Noto Sans CJK JP", "Noto Sans CJK HK", sans-serif';
  const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); api.add(m, parent); m.castShadow = false; return m; };
  const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  const box = (w, h, d, mat, x, y, z, parent, tile = [1, 1]) => at(tbox(w, h, d, mat, tile, parent), x, y, z);
  const col = (c, o = {}) => toon("c" + c, { color: c, ...o });
  const soft = (m) => { m.userData.kind = "soft"; m.castShadow = false; return m; };
  const board = (key, w, h, draw) => unlit("bd" + key, { map: P.ctex("bd" + key, w, h, draw, { repeat: false }) });
  const text = (g, s, x, y, size, c, font = FONT, stroke) => { g.font = `${font === JP ? "900 " : ""}${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; if (stroke) { g.lineJoin = "round"; g.strokeStyle = stroke; g.lineWidth = size * 0.18; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
  const legIcon = (g, x, y, s) => { g.save(); g.translate(x, y); g.rotate(0.6); g.lineWidth = 0.1 * s; g.strokeStyle = "#2a1620"; g.fillStyle = "#fff6e2"; for (const d of [-0.13, 0.13]) { g.beginPath(); g.arc(d * s, 0.88 * s, 0.15 * s, 0, 7); g.stroke(); }
    g.beginPath(); g.roundRect(-0.12 * s, 0.1 * s, 0.24 * s, 0.75 * s, 0.1 * s); g.fill(); g.stroke(); g.beginPath(); g.arc(-0.13 * s, 0.88 * s, 0.15 * s, 0, 7); g.arc(0.13 * s, 0.88 * s, 0.15 * s, 0, 7); g.fill();
    g.fillStyle = "#c8782c"; g.beginPath(); g.ellipse(0, -0.25 * s, 0.45 * s, 0.6 * s, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#eaa850"; g.beginPath(); g.ellipse(-0.15 * s, -0.42 * s, 0.13 * s, 0.2 * s, 0.3, 0, 7); g.fill(); g.restore(); };

  // ---------- bucket of chicken (invented design: cream with an orange zigzag + star) ----------
  const bktT = P.ctex("bkt", 512, 256, (g, r, W, H) => { g.fillStyle = "#fff3d8"; g.fillRect(0, 0, W, H); g.fillStyle = "#2f8f8a"; g.fillRect(0, 0, W, 40);
    g.fillStyle = "#e07a2c"; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 32) g.lineTo(x, (x / 32) % 2 ? 150 : 200); g.lineTo(W, H); g.fill();
    for (let i = 0; i < 4; i++) { const cx = 64 + i * 128; g.fillStyle = "#c83a4a"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, R = k % 2 ? 14 : 32; g.lineTo(cx + R * Math.sin(a), 98 - R * Math.cos(a)); } g.fill(); } }, { repeat: false });
  const bktM = toon("bktM", { map: bktT }), crust = [col("#c8782c"), col("#d88a38"), col("#b8682a")], boneM = col("#fff6e2");
  const bucket = (parent, s = 1) => { const g = grp(0, 0, 0, parent); g.scale.setScalar(s);
    at(cyl(0.25, 0.185, 0.42, bktM, 28, g), 0, 0.21, 0); at(cyl(0.265, 0.265, 0.03, col("#fff3d8"), 28, g), 0, 0.42, 0);
    const r = P.rng(5); for (let i = 0; i < 9; i++) { const a = i * 0.78, R = i < 7 ? 0.15 : 0.04, m = sph(0.095 + r() * 0.02, crust[i % 3], g, 10); at(m, Math.cos(a) * R, 0.46 + (i < 7 ? 0 : 0.08) + r() * 0.03, Math.sin(a) * R); m.scale.y = 1.2; }
    for (const [x, z, t] of [[-0.12, 0.08, 0.5], [0.13, 0.05, -0.55]]) { const b = grp(x, 0.55, z, g); b.rotation.z = t; at(cyl(0.022, 0.022, 0.18, boneM, 8, b), 0, 0.08, 0); at(sph(0.035, boneM, b, 8), -0.02, 0.18, 0); at(sph(0.035, boneM, b, 8), 0.025, 0.18, 0); }
    return g; };

  // ---------- windows textures ----------
  const litFac = (i, wall, lit, dark) => toon("litF" + i, { map: P.ctex("litF" + i, 256, 256, (g, r, W, H) => { g.fillStyle = wall; g.fillRect(0, 0, W, H); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const on = r() > 0.42; g.fillStyle = "#1c1630"; g.fillRect(x * 64 + 9, y * 64 + 11, 46, 40); g.fillStyle = on ? P.jit(r, lit, 0.08) : dark; g.fillRect(x * 64 + 13, y * 64 + 15, 38, 32); } }), emissive: 0x2a2030 });
  const fac = [litFac(0, "#5a5484", "#ffd884", "#2a2a58"), litFac(1, "#7a5a78", "#ffe4a4", "#34284e"), litFac(2, "#48607e", "#fff0c0", "#243250"), litFac(3, "#8a6a64", "#ffd070", "#3a2c48")];

  // ================= TOKYO =================
  const tokyo = grp(0);
  const asph = toon("asph", { map: P.ctex("asph", 512, 512, (g, r, W, H) => { g.fillStyle = "#54506e"; g.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { g.fillStyle = P.jit(r, "#5e5a7a", 0.06); g.fillRect(r() * W, r() * H, 8 + r() * 20, 5); } }) });
  const pave = toon("pave", { map: P.ctex("pave", 256, 256, (g, r, W, H) => { g.fillStyle = "#4a4462"; g.fillRect(0, 0, W, H); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = P.jit(r, "#8a80a4", 0.05); g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } }) });
  const gr = box(400, 0.2, 400, asph, 0, -0.1, -60, tokyo, [6, 6]); gr.castShadow = false;
  const walk = box(9, 0.06, 40, pave, 0, 0.0, 6, tokyo, [2.4, 2.4]); walk.castShadow = false;
  // chicken shop
  const shop = grp(0, 0, -12, tokyo);
  box(9, 4, 6, col("#f4e2c4"), 0, 2, -3, shop); box(9, 9, 6, fac[3], 0, 8.5, -3, shop, [4, 4]); box(9.4, 0.35, 6.4, col("#2f8f8a"), 0, 4.15, -3, shop);
  const glassM = board("glass", 1024, 420, (g, r, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#ffe9a8"); q.addColorStop(1, "#ffc868"); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = "#b8603a"; g.fillRect(0, 270, W, 24); g.fillStyle = "#fff6dc"; for (let i = 0; i < 4; i++) { g.fillRect(40 + i * 250, 30, 200, 90); legIcon(g, 95 + i * 250, 72, 46); g.fillStyle = "#c83a4a"; g.fillRect(140 + i * 250, 55, 80, 14); g.fillRect(140 + i * 250, 82, 60, 12); g.fillStyle = "#fff6dc"; }
    for (let i = 0; i < 9; i++) { const x = 60 + i * 112; g.fillStyle = "#fff3d8"; g.beginPath(); g.moveTo(x - 34, 205); g.lineTo(x + 34, 205); g.lineTo(x + 26, 270); g.lineTo(x - 26, 270); g.fill(); g.fillStyle = "#e07a2c"; g.fillRect(x - 30, 235, 60, 14); g.fillStyle = "#c8782c"; for (const d of [-20, 0, 20]) { g.beginPath(); g.arc(x + d, 198, 15, 0, 7); g.fill(); } } });
  at(plane(3.3, 2.5, glassM, shop), -2.5, 1.65, 0.02); at(plane(1.9, 2.5, glassM, shop), 3.2, 1.65, 0.02);
  const doorM = unlit("door", { color: "#fff0b8" }); at(plane(1.7, 2.7, doorM, shop), 0.95, 1.38, 0.03);
  const trim = col("#a8482c"); for (const [w, h, x, y] of [[3.5, 0.14, -2.5, 0.38], [3.5, 0.14, -2.5, 2.92], [0.14, 2.7, -4.2, 1.65], [0.14, 2.8, -0.8, 1.4], [0.14, 2.8, 0.05, 1.4], [0.14, 2.8, 1.85, 1.4], [2.0, 0.14, 3.2, 2.92], [2.0, 0.14, 3.2, 0.38], [1.9, 0.14, 0.95, 2.78], [0.12, 2.7, 4.2, 1.65]]) box(w, h, 0.14, trim, x, y, 0.05, shop);
  // awning: orange + cream stripes
  for (let i = 0; i < 12; i++) { const a = box(0.75, 0.08, 1.3, i % 2 ? unlit("awA", { color: "#f4e4c4" }) : unlit("awB", { color: "#d86a28" }), -4.13 + i * 0.75, 3.2, 0.55, shop); a.rotation.x = 0.4; }
  const signM = board("shopsign", 1024, 256, (g, r, W, H) => { g.fillStyle = "#e07a2c"; g.fillRect(0, 0, W, H); g.strokeStyle = "#fff3d8"; g.lineWidth = 14; g.strokeRect(16, 16, W - 32, H - 32); text(g, "FRIED CHICKEN", W / 2 + 50, H / 2 + 8, 112, "#fff8e4", FONT, "#7a2c14"); legIcon(g, 88, 122, 86); });
  box(6.4, 1.65, 0.3, col("#7a2c14"), 0, 4.75, 0.4, shop); at(plane(6.2, 1.5, signM, shop), 0, 4.75, 0.57);
  // big round drumstick sign on the roof line
  const disc = board("disc", 512, 512, (g, r, W) => { g.fillStyle = "#2f8f8a"; g.fillRect(0, 0, W, W); g.fillStyle = "#ffc95a"; g.beginPath(); g.arc(256, 256, 205, 0, 7); g.fill(); legIcon(g, 262, 238, 210); });
  box(2.5, 2.5, 0.3, col("#1c5a58"), 0, 7.4, 0.3, shop); at(plane(2.3, 2.3, disc, shop), 0, 7.4, 0.47);
  // side buildings + vertical neon signs
  const jps = [["ラーメン", "#c83a4a", "#fff4d8"], ["カラオケ", "#2f6fd0", "#fff4d8"], ["本", "#2f8f5a", "#fff4d8"], ["カフェ", "#8a4ac0", "#ffe88a"], ["すし", "#fff4d8", "#c83a4a"], ["花", "#e8578a", "#fff4d8"], ["ホテル", "#1f9aa8", "#fff4d8"], ["薬", "#fff4d8", "#2f8f5a"]];
  const r0 = P.rng(17);
  const sideB = (x, z, w, h, d, v) => { box(w, h, d, fac[v % 4], x, h / 2, z, tokyo, [4, 4]); box(w + 0.3, 0.4, d + 0.3, col("#38304e"), x, h + 0.2, z, tokyo); };
  let n = 0;
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = 10 - i * 7.2, h = 11 + r0() * 14, x = s * 9.2; sideB(x, z, 8.6, h, 7, n);
    // ground-floor glow + awning
    const sx = s * 4.86; const gl = plane(5.4, 2.4, unlit("sg" + (n % 3), { color: ["#ffdf98", "#ffc8a0", "#c8f0e8"][n % 3] }), tokyo); at(gl, sx, 1.5, z); gl.rotation.y = -s * Math.PI / 2; for (const dz of [-1.4, 0, 1.4]) box(0.1, 2.5, 0.1, col("#38304e"), sx - s * 0.05, 1.5, z + dz, tokyo);
    box(0.9, 0.12, 6, col(["#c83a4a", "#2f6fd0", "#2f8f5a"][n % 3]), sx - s * 0.4, 3.0, z, tokyo).rotation.z = s * 0.25;
    for (let k = 0; k < 2; k++) { const [t, bg, fg] = jps[(n * 2 + k) % jps.length], L = [...t].length, sh = 0.95 * L + 0.35, m = board("jp" + t, 160, Math.round(160 * sh / 1.1), (g, r, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(9, 9, W - 18, H - 18); [...t].forEach((c, j) => { const y = H * (j + 0.5) / L; if (c === "ー") { g.save(); g.translate(W / 2, y); g.rotate(Math.PI / 2); text(g, c, 0, 0, 104, fg, JP); g.restore(); } else text(g, c, W / 2, y, 104, fg, JP); }); });
      const y = 4.2 + sh / 2 + k * 4.4, zz = z + (k ? 1.7 : -1.6); box(1.2, sh + 0.1, 0.26, col("#241c36"), sx - s * 0.75, y, zz, tokyo); at(plane(1.1, sh, m, tokyo), sx - s * 0.75, y, zz + 0.14); }
    n++; }
  for (const [x, z, w, h, v] of [[-14, -34, 12, 40, 0], [2, -40, 13, 52, 2], [17, -36, 11, 34, 1], [-30, -50, 14, 46, 2], [32, -52, 14, 44, 0]]) sideB(x, z, w, h, 10, v);
  // fairy lights across the street
  const bulbs = ["#ffe07a", "#ff8a7a", "#8af0c8", "#8ac8ff"].map((c) => unlit("bl" + c, { color: c })), strings = [];
  for (let i = 0; i < 5; i++) { const z = 0.5 - i * 2.4, y0 = 9.4; for (let k = 0; k <= 14; k++) { const t = k / 14, b = sph(0.095, bulbs[(k + i) % 4], tokyo, 8); b.castShadow = false; at(b, lerp(-4.6, 4.6, t), y0 - 1.5 * Math.sin(Math.PI * t) * 0.8, z + 0.25 * Math.sin(k)); strings.push(b); } }
  function lerp(a, b, t) { return a + (b - a) * t; }
  // small lit trees on the pavement edges
  const pine = (x, z, s, parent) => { const g = grp(x, 0, z, parent); g.scale.setScalar(s); at(cyl(0.12, 0.15, 0.5, col("#6a4228"), 8, g), 0, 0.25, 0); at(cyl(0.02, 0.85, 1.1, col("#2f7a4c"), 14, g), 0, 0.95, 0); at(cyl(0.02, 0.68, 0.95, col("#368a56"), 14, g), 0, 1.55, 0); at(cyl(0.02, 0.48, 0.8, col("#3f9a60"), 14, g), 0, 2.1, 0);
    const bs = []; for (let i = 0; i < 26; i++) { const t = i / 26, y = 0.55 + t * 1.75, R = 0.83 * (1 - t) + 0.07, a = i * 1.9, b = sph(0.055, bulbs[i % 4], g, 8); b.castShadow = false; at(b, Math.cos(a) * R, y, Math.sin(a) * R); bs.push(b); }
    const star = sph(0.12, unlit("star", { color: "#ffe680" }), g, 8); at(star, 0, 2.58, 0); return bs; };
  const twk = [...pine(-3.9, -9.6, 1.25, tokyo), ...pine(3.7, -9.4, 1.15, tokyo)];

  // ================= COUNTER =================
  const cnt = grp(CX);
  { const wallT = P.ctex("cwall", 256, 256, (g, r, W, H) => { g.fillStyle = "#8a3a24"; g.fillRect(0, 0, W, H); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = P.jit(r, "#f2d29a", 0.04); g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } });
    box(14, 8, 0.3, toon("cwallM", { map: wallT }), 0, 4, -3.4, cnt, [1.6, 1.6]); const fl = box(14, 0.2, 14, toon("cfl", { map: P.parquet() }), 0, -0.1, 0, cnt, [3, 3]); fl.castShadow = false;
    box(8, 1.0, 1.5, col("#c8562c"), 0, 0.5, 0, cnt); box(8.2, 0.1, 1.7, col("#fff3d8"), 0, 1.05, 0, cnt); for (let i = -4; i <= 4; i++) box(0.12, 0.96, 0.05, col("#fff3d8"), i * 0.95, 0.5, 0.77, cnt);
    for (const x of [-1.2, 0.2, 1.6]) { at(cyl(0.02, 0.02, 2.2, col("#3a2c38"), 6, cnt), x, 5.6, -0.6); at(cyl(0.12, 0.42, 0.34, col("#2f8f8a"), 18, cnt), x, 4.4, -0.6); at(sph(0.13, unlit("lb", { color: "#fff0b0" }), cnt, 10), x, 4.24, -0.6); } }
  const one = bucket(cnt, 0.95); one.position.set(-1.0, 1.1, 0.2);
  const tag = (key, a, b, bg) => board("tag" + key, 512, 256, (g, r, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = "#2a1620"; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12); text(g, a, W / 2, 82, 84, "#fff8e4", FONT, "#2a1620"); text(g, b, W / 2, 182, 84, "#fff8e4", FONT, "#2a1620"); });
  at(plane(0.6, 0.3, tag("n", "NORMAL", "DAY", "#5a6a8a"), cnt), -1.0, 0.72, 0.8); at(plane(1.1, 0.55, tag("x", "24", "DECEMBER", "#c83a4a"), cnt), 0.42, 0.62, 0.8);
  const ten = []; for (const [row, k] of [[0, 4], [1, 3], [2, 2], [3, 1]]) for (let i = 0; i < k; i++) { const b = bucket(cnt, 0.78); b.userData.p = [0.42 + (i - (k - 1) / 2) * 0.43, 1.1 + row * 0.42, 0.15 - row * 0.02]; ten.push(b); }

  // ================= 100 PEGS =================
  const pegs = grp(PX);
  { const f = box(60, 0.2, 60, toon("pgf", { map: P.ctex("pgf", 256, 256, (g, r, W, H) => { g.fillStyle = "#3a3468"; g.fillRect(0, 0, W, H); g.fillStyle = "#443e78"; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); }) }), 0, -0.1, 0, pegs, [2, 2]); f.castShadow = false; }
  const pegCols = ["#e07a5c", "#5a9ad8", "#e8b04a", "#6ab88a", "#b07ad0"].map((c) => col(c)), pegL = [];
  for (let z = 0; z < 10; z++) for (let x = 0; x < 10; x++) { const g = grp((x - 4.5) * 0.52, 0, (z - 4.5) * 0.78, pegs), m = pegCols[(x * 3 + z * 7) % 5]; const c1 = cyl(0.1, 0.19, 0.44, m, 14, g); at(c1, 0, 0.22, 0); at(sph(0.15, col("#ffe0c0"), g, 14), 0, 0.56, 0); pegL.push({ g, c1, m, i: x, j: z }); }
  const goldM = unlit("gold", { color: "#ffd84a" }), dullM = col("#6a668e");
  const special = pegL[6 * 10 + 5];

  // ================= 1974 =================
  const old = grp(OX);
  { const f = box(300, 0.2, 200, toon("opave", { map: P.cobble() }), 0, -0.1, -40, old, [4, 4]); f.castShadow = false;
    const brick = toon("obrick", { map: P.ctex("obrick", 256, 256, (g, r, W, H) => { g.fillStyle = "#e4d0b0"; g.fillRect(0, 0, W, H); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { g.fillStyle = P.jit(r, "#c07a54", 0.06); g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28); } }) });
    box(7.4, 5.4, 0.6, brick, 0, 2.7, -3, old, [2, 2]); box(7.8, 0.3, 0.9, col("#e8dcc0"), 0, 5.5, -3, old);
    for (const [x, z, h, c] of [[-9, -9, 6, "#d8b88a"], [9, -10, 7, "#c8a890"], [-3, -14, 6.4, "#e0c8a0"], [4, -16, 7.5, "#b8b498"]]) { box(6.4, h, 5, col(c), x, h / 2, z, old); const rf = frustum([x, z], [7.2, 5.8], h, [x, z], [5, 0.6], h + 1.8, col("#6a7488"), [2, 2], old); rf.castShadow = true; for (const dx of [-1.6, 1.6]) for (const y of [1.8, 4.4]) box(1.4, 1.2, 0.1, col("#f8ecc0"), x + dx, y, z + 2.53, old); }
    for (const x of [-5.2, 5.6]) { at(cyl(0.1, 0.13, 8, col("#6a5444"), 8, old), x, 4, -1.8); box(2, 0.12, 0.12, col("#6a5444"), x, 7.3, -1.8, old); box(1.5, 0.12, 0.12, col("#6a5444"), x, 6.8, -1.8, old); }
    // ladder
    const lad = grp(1.45, 0, -2.35, old); lad.rotation.x = -0.1; for (const x of [-0.3, 0.3]) box(0.09, 3.0, 0.09, col("#a8763c"), x, 1.5, 0, lad); for (let i = 0; i < 7; i++) box(0.6, 0.07, 0.07, col("#a8763c"), 0, 0.35 + i * 0.4, 0, lad); }
  const PW = 3.0, PH = 3.7, posterMats = [];
  for (let k = 0; k < 4; k++) posterMats.push(board("poster" + k, 768, 947, (g, r, W, H) => { g.fillStyle = "#fbeecb"; g.fillRect(0, 0, W, H); g.fillStyle = "#c83a4a"; g.fillRect(0, 0, W, 26); g.fillRect(0, H - 26, W, 26); g.fillRect(0, 0, 26, H); g.fillRect(W - 26, 0, 26, H);
    g.fillStyle = "#ffcf6a"; g.beginPath(); g.arc(W / 2, 660, 215, 0, 7); g.fill();
    g.lineWidth = 9; g.strokeStyle = "#2a1620"; g.fillStyle = "#2f8f5a"; for (const [y, s] of [[790, 100], [700, 82], [620, 62]]) { g.beginPath(); g.moveTo(170 - s, y); g.lineTo(170 + s, y); g.lineTo(170, y - s * 1.5); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = "#c8782c"; for (const [x, y, s] of [[350, 575, 52], [440, 550, 60], [530, 575, 54]]) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.stroke(); } legIcon(g, 510, 520, 85);
    g.fillStyle = "#fff8e6"; g.beginPath(); g.moveTo(300, 590); g.lineTo(580, 590); g.lineTo(550, 840); g.lineTo(330, 840); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#e07a2c"; g.fillRect(322, 690, 238, 60);
    if (k > 0) text(g, "KENTUCKY", W / 2, 130, 138, "#c83a4a"); if (k > 1) text(g, "FOR", W / 2, 240, 90, "#2a1620"); if (k > 2) text(g, "CHRISTMAS", W / 2, 355, 124, "#2f8f5a"); }));
  const pst = grp(-0.35, 4.75, -2.68, old), pstP = plane(PW, PH, posterMats[0], pst); pstP.geometry = pstP.geometry.clone(); pstP.geometry.translate(0, -PH / 2, 0);
  const roll = cyl(0.13, 0.13, PW + 0.1, col("#efe0b8"), 14, pst); roll.rotation.z = Math.PI / 2;
  const grown = []; for (const [x, z, w, h, v] of [[-8, -22, 7, 20, 0], [0.5, -26, 8, 27, 2], [8.5, -23, 7, 18, 1], [-15, -30, 8, 24, 3], [15.5, -31, 8, 26, 0], [-4, -33, 6, 34, 1], [5, -36, 6, 38, 3]]) { const g = grp(x, 0, z, old), b = box(w, h, 6, fac[v], 0, h / 2, 0, g, [4, 4]); box(w + 0.3, 0.5, 6.3, col("#38304e"), 0, h + 0.25, 0, g); grown.push(g); }

  // ================= rooms =================
  const nightWin = board("nwin", 512, 384, (g, r, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#0c1238"); q.addColorStop(1, "#4a3a80"); g.fillStyle = q; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const w = 44 + r() * 26, h = 90 + r() * 190, x = i * 58 - 8; g.fillStyle = ["#1e1a44", "#2a2456", "#18183c"][i % 3]; g.fillRect(x, H - h, w, h); for (let y = H - h + 12; y < H - 8; y += 22) for (let k = x + 8; k < x + w - 10; k += 17) if (r() > 0.45) { g.fillStyle = "#ffd884"; g.fillRect(k, y, 9, 11); } } });
  const snowWin = board("swin", 512, 384, (g, r, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#1a2a5c"); q.addColorStop(1, "#5a6aa8"); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = "#e8eefc"; g.beginPath(); g.ellipse(130, H, 260, 120, 0, 0, 7); g.ellipse(420, H, 240, 90, 0, 0, 7); g.fill();
    for (const [x, y, c] of [[90, 210, "#b85a4a"], [330, 230, "#d8a850"]]) { g.fillStyle = c; g.fillRect(x, y, 110, 90); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 55, y - 62); g.lineTo(x + 126, y); g.fill(); g.fillStyle = "#ffd884"; g.fillRect(x + 18, y + 24, 26, 28); g.fillRect(x + 64, y + 24, 26, 28); } g.fillStyle = "#fff"; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * W, r() * H, 3 + r() * 3, 0, 7); g.fill(); } });
  const room = (X, wall, wall2, floorMat, winX, win = nightWin) => { const g = grp(X); const wm = toon("rw" + X, { map: P.ctex("rw" + X, 256, 256, (c, r, W, H) => { c.fillStyle = wall; c.fillRect(0, 0, W, H); c.fillStyle = wall2; for (let x = 0; x < W; x += 64) c.fillRect(x, 0, 26, H); }) });
    box(9, 5, 0.2, wm, 0, 2.5, -3.5, g, [2, 2]); for (const s of [-1, 1]) box(0.2, 5, 9, wm, s * 3.6, 2.5, 0.6, g, [2, 2]); const f = box(9, 0.2, 12, floorMat, 0, -0.1, 0.6, g, [2.4, 2.4]); f.castShadow = false; box(8, 0.18, 0.08, col("#f4ead6"), 0, 0.09, -3.36, g);
    at(plane(2.0, 1.5, win, g), winX, 2.55, -3.38); for (const [w, h, x, y] of [[2.2, 0.12, 0, 0.8], [2.2, 0.16, 0, -0.8], [0.12, 1.7, -1.05, 0], [0.12, 1.7, 1.05, 0], [0.07, 1.5, 0, 0]]) box(w, h, 0.1, col("#f8f0e0"), winX + x, 2.55 + y, -3.33, g); return g; };
  const tat = toon("tat", { map: P.ctex("tat", 256, 256, (g, r, W, H) => { g.fillStyle = "#c8c088"; g.fillRect(0, 0, W, H); for (let i = 0; i < 64; i++) { g.fillStyle = P.jit(r, "#d4cc96", 0.04); g.fillRect(0, i * 4, W, 3); } g.fillStyle = "#4a6a4a"; g.fillRect(0, 0, W, 12); g.fillRect(0, 0, 12, H); }) });
  const home = room(HX, "#f0d8b4", "#ead0a8", tat, 0.15);
  twk.push(...pine(-1.75, -2.6, 0.95, home));
  box(2.7, 0.1, 1.3, col("#a8683c"), 0, 0.72, 0, home); box(2.9, 0.5, 1.5, toon("kot", { map: P.ctex("kot", 256, 256, (g, r, W, H) => { g.fillStyle = "#c84a5a"; g.fillRect(0, 0, W, H); g.fillStyle = "#e88a8a"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#a83a4c"; g.fillRect(128, 128, 128, 128); }) }), 0, 0.42, 0, home, [0.8, 0.8]);
  const hb = bucket(home, 1.15); hb.position.set(0.42, 0.77, 0.2);
  { const c = grp(-0.5, 0.77, 0.2, home); at(cyl(0.34, 0.34, 0.03, col("#d8e4ec"), 26, c), 0, 0.015, 0); at(cyl(0.27, 0.27, 0.2, col("#fffaf0"), 26, c), 0, 0.13, 0); at(cyl(0.275, 0.275, 0.04, col("#f4a8b0"), 26, c), 0, 0.13, 0); for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 6, R = i === 6 ? 0 : 0.18; at(sph(0.055, col("#e0344a"), c, 10), Math.cos(a) * R, 0.26, Math.sin(a) * R); } }
  for (const [x, z] of [[-0.95, 0.3], [0.95, 0.25]]) at(cyl(0.17, 0.12, 0.03, col("#7ab8c8"), 20, home), x, 0.785, z);
  const din = room(DX, "#7fa890", "#76a088", toon("dfl", { map: P.parquet() }), -0.55, snowWin);
  twk.push(...pine(1.45, -2.7, 1.25, din));
  box(3.3, 0.1, 1.5, col("#8a5a34"), 0, 0.84, 0, din); box(3.4, 0.36, 1.6, col("#f8f0e4"), 0, 0.73, 0, din); box(0.7, 0.012, 1.62, col("#c83a4a"), 0, 0.916, 0, din);
  { const t = grp(0, 0.92, 0.25, din); t.scale.setScalar(0.8); const pl = cyl(0.62, 0.5, 0.05, col("#dfe6ee"), 30, t); at(pl, 0, 0.025, 0); pl.scale.z = 0.75; const tm = col("#c87a34"), tl = col("#dc9448");
    const b = sph(0.33, tm, t, 20); at(b, 0, 0.28, 0); b.scale.set(1.2, 0.85, 0.95); const hi = sph(0.2, tl, t, 14); at(hi, 0, 0.42, 0.08); hi.scale.set(1.3, 0.7, 0.9);
    for (const s of [-1, 1]) { const l = grp(s * 0.33, 0.22, 0.16, t); l.rotation.z = -s * 0.9; const m = sph(0.15, tl, l, 12); m.scale.y = 1.4; at(cyl(0.03, 0.03, 0.2, boneM, 8, l), 0, 0.27, 0); at(sph(0.05, boneM, l, 8), 0, 0.38, 0); }
    for (let i = 0; i < 9; i++) { const a = 0.3 + i * 0.32, m = sph(0.07, i % 2 ? col("#5a9a4a") : col("#e8c04a"), t, 8); at(m, Math.cos(a) * 0.54, 0.09, Math.sin(a) * 0.36); } }
  for (const x of [-0.95, 0.95]) { at(cyl(0.09, 0.12, 0.05, col("#e8c04a"), 14, din), x, 0.94, -0.2); at(cyl(0.035, 0.035, 0.34, col("#c83a4a"), 10, din), x, 1.12, -0.2); const fl = sph(0.045, unlit("flm", { color: "#ffd060" }), din, 8); at(fl, x, 1.35, -0.2); fl.scale.y = 1.7; }
  for (const x of [-0.95, 0.95]) at(cyl(0.24, 0.17, 0.03, col("#ffffff"), 22, din), x, 0.93, 0.4);

  return { update(st, f, shot) {
    tokyo.visible = shot.set === "tokyo"; cnt.visible = shot.set === "counter"; pegs.visible = shot.set === "pegs"; old.visible = shot.set === "old"; home.visible = shot.set === "home"; din.visible = shot.set === "dinner";
    strings.forEach((b, i) => b.scale.setScalar(0.85 + 0.45 * (0.5 + 0.5 * Math.sin(f * 0.16 + i * 1.7)))); twk.forEach((b, i) => b.scale.setScalar(0.8 + 0.5 * (0.5 + 0.5 * Math.sin(f * 0.18 + i * 2.1))));
    if (cnt.visible) ten.forEach((b, i) => { const t = st.ten ? st.ten[i] : 0; b.visible = t > 0; b.position.set(b.userData.p[0], b.userData.p[1] + 2.2 * Math.pow(1 - Math.min(1, t), 2), b.userData.p[2]); const sq = t > 1 && t < 1.6 ? 1 - 0.14 * Math.sin(Math.PI * (t - 1) / 0.6) : 1; b.scale.set(0.78 * (2 - sq), 0.78 * sq, 0.78 * (2 - sq)); });
    if (pegs.visible) for (const p of pegL) { const s = p === special, t = (st.dull ?? 0) * 26 - (Math.abs(p.i - 5) + Math.abs(p.j - 6)) * 1.6; p.c1.material = s && st.gold ? goldM : t > 0 ? dullM : p.m; p.g.position.y = s ? (st.hop ?? 0) : 0.05 * Math.max(0, Math.sin(f * 0.2 + p.i * 0.8 + p.j * 0.6)); }
    if (old.visible) { const u = Math.max(0.03, st.unroll ?? 0); pstP.scale.y = 1; const g = pstP.geometry, pa = g.attributes.position, uv = g.attributes.uv; pa.setY(2, -PH * u); pa.setY(3, -PH * u); uv.setY(2, 1 - u); uv.setY(3, 1 - u); pa.needsUpdate = uv.needsUpdate = true; pstP.material = posterMats[st.words ?? 0]; roll.visible = u < 0.99; roll.position.set(0, -PH * u, 0.1); roll.rotation.x = u * 20;
      grown.forEach((g, i) => { const t = st.grow ? st.grow[i] : 0; g.visible = t > 0.01; g.scale.y = Math.max(0.01, t); }); }
  } };
}
