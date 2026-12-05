// Chopin's heart sets: teen bedroom at night (origin), Paris street at night 1849 (x=1000), Paris room with an upright
// piano (x=1500), border post at night (x=2000), Warsaw church with a stone niche (x=3000, also used for 2014).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, building, hills, tree } = api;
  const S0 = 1000, RM = 1500, B0 = 2000, CH = 3000;
  const R = P.rng(712);
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const stone = (key, base) => P.ctex("stone" + key, 512, 512, (g, r, W, H) => {
    for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const ox = (y % 2) * 64; g.fillStyle = P.jit(r, base, 0.07); g.fillRect(x * 128 + ox, y * 64, 126, 62); }
    g.fillStyle = "rgba(40,30,40,0.5)"; for (let y = 0; y < 8; y++) { g.fillRect(0, y * 64 + 62, W, 2); for (let x = -1; x < 5; x++) g.fillRect(x * 128 + (y % 2) * 64 + 126, y * 64, 2, 64); }
  });
  const win = (x, y, z, w, h, sky, ry = 0, fcol = "#fbf7ec") => {
    const pane = tbox(w, h, 0.04, unlit("win" + sky, { color: sky }), [1, 1]); at(pane, x, y, z, ry);
    const fr = toon("wfr" + fcol, { color: fcol });
    for (const [dx, dy, ww, hh] of [[0, h / 2, w + 0.1, 0.07], [0, -h / 2, w + 0.1, 0.07], [-w / 2, 0, 0.07, h], [w / 2, 0, 0.07, h], [0, 0, 0.05, h], [0, 0, w, 0.05]]) { const b = tbox(ww, hh, 0.07, fr, [1, 1]); at(b, x + dx * Math.cos(ry), y + dy, z + 0.02 - dx * Math.sin(ry), ry); }
  };
  const candle = (x, y, z, h = 0.22) => {
    const c = cyl(0.035, 0.035, h, toon("candleW", { color: "#fbf3dc" }), 8); at(c, x, y + h / 2, z);
    const fl = sph(0.035, unlit("flame", { color: "#ffd060" }), scene, 8); fl.scale.set(1, 1.8, 1); at(fl, x, y + h + 0.05, z); fl.castShadow = false;
    return fl;
  };
  const flames = [];

  // ================= BEDROOM (origin, tonight) =================
  const bw = toon("brW", { map: stripes("brw", "#4a5a8a", "#43527e", 16) });
  const bf = tbox(8, 0.3, 8, toon("brF", { map: P.parquet() }), [2, 2]); at(bf, 0, -0.15, -0.5);
  const bb = tbox(8, 3, 0.3, bw, [4, 3]); at(bb, 0, 1.5, -4.5); bb.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.3, 3, 8, bw, [4, 3]); at(sw, s * 4, 1.5, -0.5); sw.castShadow = false; }
  // bed: frame, mattress, pillow, blanket over the legs
  const frameM = toon("bedF", { map: P.wood("bed", "#8a5a34") });
  const head = tbox(2.4, 1.2, 0.12, frameM, [1, 1]); at(head, 0.3, 0.6, -3.95);
  const matt = tbox(2.2, 0.35, 2.6, toon("matt", { color: "#f4f1ea" }), [1, 1]); at(matt, 0.3, 0.32, -2.6);
  const pil = tbox(1.2, 0.3, 0.45, toon("pil", { color: "#ffe6a8" }), [1, 1]); at(pil, 0.3, 0.66, -3.6); pil.rotation.x = -0.35;
  const blanket = tbox(2.3, 0.22, 1.5, toon("blank", { map: stripes("blk", "#e2453c", "#c8363a", 10) }), [1, 1]); at(blanket, 0.3, 0.6, -2.05);
  // nightstand + small lamp, window with a moon, posters (plain colour blocks)
  const ns = tbox(0.55, 0.6, 0.45, frameM, [1, 1]); at(ns, -1.35, 0.3, -3.6);
  const nl = cyl(0.1, 0.16, 0.22, unlit("nlS", { color: "#ffd890" }), 12); at(nl, -1.35, 0.78, -3.6);
  win(1.95, 1.85, -4.32, 1.1, 1.0, "#18224a");
  const moon = sph(0.12, unlit("moon", { color: "#fff6d8" }), scene, 12); at(moon, 2.15, 2.05, -4.3); moon.castShadow = false;
  for (const [x, y, c] of [[-1.0, 2.0, "#9be36a"], [-2.2, 1.8, "#ffe066"]]) { const po = tbox(0.7, 0.9, 0.02, toon("post" + c, { color: c }), [1, 1]); at(po, x, y, -4.33); }
  const glow = tbox(2.0, 0.01, 1.2, unlit("phglow", { color: "#9fc4ff", transparent: true }), [1, 1]); glow.material.opacity = 0.16; at(glow, 0.3, 0.72, -2.1);

  // ================= PARIS STREET (x=1000, night 1849) =================
  const pg = tbox(300, 1, 300, toon("pGr", { color: "#3a3a46" }), [6, 6]); at(pg, S0, -0.5, -10); pg.castShadow = false;
  const road = tbox(7, 0.04, 70, toon("pCob", { map: P.cobble() }), [2, 2]); at(road, S0, 0.02, -20); road.castShadow = false;
  for (const s of [-1, 1]) { const kerb = tbox(1.6, 0.15, 70, toon("kerb", { color: "#8a8478" }), [2, 2]); at(kerb, S0 + s * 4.3, 0.075, -20); }
  for (let i = 0; i < 4; i++) { building(S0 - 11.6, -4 - i * 13.4, Math.PI / 2, 4, 3, i); building(S0 + 11.6, -10 - i * 13.4, -Math.PI / 2, 4, 3, i + 1); }
  const lampPost = (x, z) => {
    const p = cyl(0.06, 0.08, 3.4, toon("lpP", { color: "#1e1c24" }), 8); at(p, x, 1.7, z);
    const h = tbox(0.36, 0.42, 0.36, unlit("lpG", { color: "#ffd98a" }), [1, 1]); at(h, x, 3.55, z); h.castShadow = false;
    const cap = cyl(0.02, 0.3, 0.18, toon("lpC", { color: "#1e1c24" }), 4); at(cap, x, 3.85, z);
    const pool = tbox(2.2, 0.01, 2.2, unlit("lpPool", { color: "#ffd98a", transparent: true }), [1, 1]); pool.material.opacity = 0.14; at(pool, x, 0.06, z); pool.castShadow = false;
  };
  for (let i = 0; i < 5; i++) { lampPost(S0 - 3.2, -2 - i * 9); lampPost(S0 + 3.2, -6.5 - i * 9); }

  // ================= PARIS ROOM (x=1500, candle-lit) =================
  const rw = toon("rmW", { map: P.panel("rm", "#6a5a7a", "#a08a5a") });
  const rf = tbox(9, 0.3, 9, toon("rmF", { map: P.parquet() }), [2, 2]); at(rf, RM, -0.15, -1);
  const rb = tbox(9, 3.4, 0.3, rw, [3, 3.4]); at(rb, RM, 1.7, -4.8); rb.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.3, 3.4, 9, rw, [3, 3.4]); at(sw, RM + s * 4.5, 1.7, -1); sw.castShadow = false; }
  win(RM + 2.4, 1.9, -4.62, 1.2, 1.7, "#1c2650", 0, "#e8dcc0");
  // upright piano (generic): body, lid, keyboard strip, legs
  const pm = toon("pianoB", { color: "#1e1a22" });
  const pb = tbox(1.6, 1.3, 0.6, pm, [1, 1]); at(pb, RM - 0.9, 0.85, -4.3);
  const keysTex = P.ctex("keys", 512, 64, (g) => { g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, 512, 64); g.fillStyle = "#1e1a22"; for (let i = 0; i < 36; i++) { g.fillRect(i * 14.2, 0, 1.5, 64); if ([0, 1, 3, 4, 5].includes(i % 7)) g.fillRect(i * 14.2 + 9, 0, 9, 38); } }, { repeat: false });
  const kb = tbox(1.5, 0.06, 0.3, toon("pkeys", { map: keysTex }), [1.5, 0.3]); at(kb, RM - 0.9, 0.78, -3.88);
  const kl = tbox(1.6, 0.18, 0.08, pm, [1, 1]); at(kl, RM - 0.9, 0.9, -3.72);
  for (const s of [-1, 1]) { const lg = tbox(0.1, 0.7, 0.1, pm, [1, 1]); at(lg, RM - 0.9 + s * 0.72, 0.35, -3.82); }
  const sheetM = tbox(0.5, 0.36, 0.02, toon("musicSh", { map: P.ctex("msh", 128, 96, (g) => { g.fillStyle = "#f6efdc"; g.fillRect(0, 0, 128, 96); g.strokeStyle = "#3a3040"; g.lineWidth = 1.5; for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(8, 18 + k * 40 + i * 5); g.lineTo(120, 18 + k * 40 + i * 5); g.stroke(); } g.fillStyle = "#3a3040"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(18 + i * 12, 22 + (i * 7) % 16 + (i > 4 ? 40 : 0), 3, 0, 7); g.fill(); } }, { repeat: false }) }), [0.5, 0.36]); at(sheetM, RM - 0.9, 1.15, -3.98); sheetM.rotation.x = -0.2;
  const stool = cyl(0.22, 0.22, 0.08, toon("stool", { color: "#7a2e3a" }), 14); at(stool, RM - 0.9, 0.5, -3.2);
  const stl = cyl(0.04, 0.04, 0.46, pm, 6); at(stl, RM - 0.9, 0.23, -3.2);
  // little table with the jar (jar itself is a card) + candles
  const tt = cyl(0.42, 0.42, 0.05, toon("rtab", { map: P.wood("rtab", "#7a4e2c") }), 20); at(tt, RM + 0.55, 0.78, -2.6);
  const tl = cyl(0.06, 0.1, 0.76, toon("rtabL", { color: "#5a3a22" }), 8); at(tl, RM + 0.55, 0.38, -2.6);
  const cloth = cyl(0.3, 0.3, 0.01, toon("doily", { color: "#efe6d4" }), 20); at(cloth, RM + 0.55, 0.81, -2.6);
  flames.push(candle(RM + 0.85, 0.81, -2.75), candle(RM + 0.25, 0.81, -2.45, 0.16));
  const cst = cyl(0.08, 0.08, 0.6, toon("cstand", { color: "#c8a24a" }), 8); at(cst, RM + 1.8, 0.3, -4.2);
  flames.push(candle(RM + 1.8, 0.6, -4.2, 0.3));
  const rug = tbox(3.2, 0.02, 2.2, toon("rmRug", { map: P.carpet() }), [3.2, 2.2]); at(rug, RM, 0.01, -2.2); rug.castShadow = false;

  // ================= BORDER POST (x=2000, night) =================
  const gg = tbox(300, 1, 300, toon("bGr", { color: "#4a5a48" }), [6, 6]); at(gg, B0, -0.5, -10); gg.castShadow = false;
  const br = tbox(3.6, 0.04, 60, toon("bRoad", { map: P.gravel() }), [3, 3]); at(br, B0, 0.02, -15); br.castShadow = false;
  // sentry box, striped
  const sbM = toon("sbox", { map: stripes("sbx", "#f4f1ea", "#1e1c24", 6) });
  const sb = tbox(1.2, 2.5, 1.2, sbM, [1.2, 2.5]); at(sb, B0 + 2.6, 1.25, -6.5);
  const sbr = tbox(1.5, 0.15, 1.5, toon("sbR", { color: "#2a3a2a" }), [1, 1]); at(sbr, B0 + 2.6, 2.6, -6.5);
  const sbw = tbox(0.5, 0.5, 0.02, unlit("sbWin", { color: "#ffd98a" }), [1, 1]); at(sbw, B0 + 2.6, 1.7, -5.89);
  // barrier: post + pivoting striped pole across the road
  const bpost = tbox(0.25, 1.1, 0.25, toon("bpost", { color: "#2a2a30" }), [1, 1]); at(bpost, B0 + 2.0, 0.55, -5.2);
  const poleG = new THREE.Group(); poleG.position.set(B0 + 2.0, 1.05, -5.2); scene.add(poleG);
  const pole = tbox(4.4, 0.12, 0.12, toon("pole", { map: stripes("pls", "#f4f1ea", "#d0303a", 10) }), [2.2, 0.12], poleG); at(pole, -2.2, 0, 0);
  const rest = tbox(0.15, 0.95, 0.15, toon("bpost", { color: "#2a2a30" }), [1, 1]); at(rest, B0 - 2.4, 0.48, -5.2);
  // lantern on a pole, a road sign WARSAW, dark pines + far hills
  const lp = cyl(0.05, 0.05, 2.6, toon("lpP", { color: "#1e1c24" }), 6); at(lp, B0 - 2.1, 1.3, -7.5);
  const lh = tbox(0.3, 0.36, 0.3, unlit("lpG", { color: "#ffd98a" }), [1, 1]); at(lh, B0 - 2.1, 2.7, -7.5); lh.castShadow = false;
  const spost = tbox(0.1, 1.9, 0.1, toon("sgP", { color: "#5a3a22" }), [1, 1]); at(spost, B0 - 2.2, 0.95, -11);
  const sign = tbox(1.4, 0.4, 0.04, toon("wsign", { map: P.signTex("warsaw", "WARSAW", "#f4ead2", "#2a2630", 512, 140, "bold 88px Georgia, serif") }), [1, 1]); at(sign, B0 - 1.75, 1.75, -10.95);
  const pineM = [toon("pineA", { color: "#2c4a3a" }), toon("pineB", { color: "#24402f" })];
  const pine = (x, z, s) => { const t = cyl(0.1, 0.14, 1.0 * s, toon("trunk2", { color: "#4a3426" }), 6); at(t, x, 0.5 * s, z); for (let k = 0; k < 3; k++) { const c = cyl(0.02, (1.3 - k * 0.3) * s, 1.4 * s, pineM[k % 2], 9); at(c, x, (1.2 + k * 0.8) * s, z); } };
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1; pine(B0 + side * (4.5 + R() * 10), -8 - R() * 30, 1.2 + R() * 0.8); }
  hills(B0, 0, 22, 1200);

  // ================= CHURCH (x=3000) =================
  const cw = toon("chW", { map: stone("w", "#b8ab98") });
  const cf = tbox(14, 0.3, 16, toon("chF", { map: stone("f", "#8a8078") }), [3, 3]); at(cf, CH, -0.15, -2);
  const cb = tbox(14, 9, 0.4, cw, [3, 3]); at(cb, CH, 4.5, -8.2); cb.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.4, 9, 16, cw, [3, 3]); at(sw, CH + s * 7, 4.5, -2); sw.castShadow = false; }
  // columns down both sides with arch blocks
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const z = -6.5 + i * 3.2, x = CH + s * 3.6;
    const c = cyl(0.42, 0.48, 6, toon("col", { color: "#d8ccb6" }), 16); at(c, x, 3, z);
    const cap = tbox(1.1, 0.35, 1.1, toon("colC", { color: "#c8b898" }), [1, 1]); at(cap, x, 6.15, z);
    const base = tbox(1.1, 0.3, 1.1, toon("colC", { color: "#c8b898" }), [1, 1]); at(base, x, 0.15, z);
  }
  // the niche pedestal in the back: a stone block with a dark recess, a slab that slides up to close it
  const ped = tbox(1.6, 2.2, 0.9, toon("ped", { map: stone("p", "#cfc2aa") }), [1.6, 1.6]); at(ped, CH, 1.1, -7.6);
  const recess = tbox(0.8, 0.8, 0.05, unlit("recess", { color: "#2a1e24" }), [1, 1]); at(recess, CH, 1.45, -7.13);
  const ledge = tbox(0.9, 0.06, 0.25, toon("ledge", { color: "#b8a888" }), [1, 1]); at(ledge, CH, 1.05, -7.05);
  const slab = tbox(0.92, 0.9, 0.06, toon("slab", { map: P.ctex("slabT", 256, 256, (g) => { g.fillStyle = "#d8ccb4"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#8a7a62"; g.lineWidth = 8; g.strokeRect(18, 18, 220, 220); g.fillStyle = "#6a5a48"; g.font = "bold 40px Georgia, serif"; g.textAlign = "center"; g.fillText("F. C.", 128, 120); g.font = "bold 30px Georgia, serif"; g.fillText("1810 - 1849", 128, 170); }, { repeat: false }) }), [0.92, 0.9]);
  at(slab, CH, 1.45, -6.98);
  // stained window (geometric glass only) + candle stands + benches
  const gl = P.ctex("glass", 256, 512, (g, r) => { const cs = ["#3a6ad0", "#e2453c", "#ffd060", "#4aa86a", "#8a5ad0"]; for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = cs[Math.floor(r() * 5)]; g.fillRect(x * 64, y * 64, 64, 64); } g.strokeStyle = "#1e1a22"; g.lineWidth = 6; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); } for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); } }, { repeat: false });
  const gw = tbox(1.4, 2.8, 0.05, unlit("glassM", { map: gl }), [1.4, 2.8]); at(gw, CH, 5.4, -7.97);
  for (const s of [-1, 1]) { const st = cyl(0.05, 0.12, 1.2, toon("cstand", { color: "#c8a24a" }), 8); at(st, CH + s * 1.25, 0.6, -7.0); flames.push(candle(CH + s * 1.25, 1.2, -7.0, 0.3)); }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const bn = tbox(2.4, 0.5, 0.5, toon("bench", { map: P.wood("bn", "#6a4428") }), [1, 1]); at(bn, CH + s * 1.7, 0.25, -2.6 + i * 1.6); const bk = tbox(2.4, 0.6, 0.08, toon("bench", { map: P.wood("bn", "#6a4428") }), [1, 1]); at(bk, CH + s * 1.7, 0.6, -2.35 + i * 1.6); }

  return { update(state, f) {
    poleG.rotation.z = -(state.pole ?? 0) * 1.35;
    slab.visible = (state.slab ?? 1) > 0.001;
    slab.position.y = 1.45 - 0.95 * (1 - (state.slab ?? 1));
    slab.position.z = -6.86;
    flames.forEach((fl, i) => { const k = 1 + 0.18 * Math.sin(f * 0.9 + i * 2.3) + 0.1 * Math.sin(f * 2.1 + i); fl.scale.set(1, 1.8 * k, 1); });
  } };
}
