// Mario name sets: living room today (origin), 1981 warehouse near Seattle with an office corner + back door (x=1000),
// construction yard with a mailbox (x=2000, overcast autumn).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, building, hills, tree } = api;
  const K0 = 1000, G0 = 2000;
  const R = P.rng(1207);
  const stripes = (key, a, b, n = 8) => P.ctex(key, 256, 256, (g, r, W, H) => { g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b; for (let i = 0; i < n; i += 2) g.fillRect((i * W) / n, 0, W / n, H); });
  const planks = (key, col) => P.ctex("plank" + key, 256, 256, (g, r, W, H) => { for (let i = 0; i < 6; i++) { g.fillStyle = P.jit(r, col, 0.07); g.fillRect(i * 43, 0, 41, H); g.fillStyle = "rgba(30,20,10,0.5)"; g.fillRect(i * 43 + 41, 0, 2, H); } });
  const concrete = P.ctex("concrete", 512, 512, (g, r, W, H) => { g.fillStyle = "#b8b4aa"; g.fillRect(0, 0, W, H); for (let i = 0; i < 400; i++) { g.fillStyle = P.jit(r, "#b0aca2", 0.12); g.fillRect(r() * W, r() * H, 6, 6); } g.strokeStyle = "rgba(60,55,50,0.45)"; g.lineWidth = 3; for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(0, i * 256); g.lineTo(W, i * 256); g.stroke(); g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, H); g.stroke(); } });
  const crateTex = (key, word) => P.ctex("crate" + key, 256, 256, (g, r, W, H) => { for (let i = 0; i < 5; i++) { g.fillStyle = P.jit(r, "#c8945a", 0.08); g.fillRect(0, i * 52, W, 50); g.fillStyle = "rgba(40,25,10,0.5)"; g.fillRect(0, i * 52 + 50, W, 2); } g.strokeStyle = "#7a4e2c"; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14); if (word) { g.fillStyle = "rgba(40,30,30,0.75)"; g.font = "bold 46px Arial Black, Impact"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(word, W / 2, H / 2); } }, { repeat: false });
  const win = (x, y, z, w, h, sky, ry = 0) => {
    const pane = tbox(w, h, 0.04, unlit("win" + sky, { color: sky }), [1, 1]); at(pane, x, y, z, ry);
    const fr = toon("wfr", { color: "#fbf7ec" });
    for (const [dx, dy, ww, hh] of [[0, h / 2, w + 0.1, 0.07], [0, -h / 2, w + 0.1, 0.07], [-w / 2, 0, 0.07, h], [w / 2, 0, 0.07, h], [0, 0, 0.05, h], [0, 0, w, 0.05]]) { const b = tbox(ww, hh, 0.07, fr, [1, 1]); at(b, x + dx * Math.cos(ry), y + dy, z + 0.02 - dx * Math.sin(ry), ry); }
  };

  // ================= LIVING ROOM (origin) =================
  const lw = toon("lrW", { map: stripes("lrw", "#dfe8f6", "#d2def0", 16) });
  const lf = tbox(8, 0.3, 8, toon("lrF", { map: P.parquet() }), [2, 2]); at(lf, 0, -0.15, -0.5);
  const lb = tbox(8, 3, 0.3, lw, [4, 3]); at(lb, 0, 1.5, -4.5); lb.castShadow = false;
  for (const s of [-1, 1]) { const sw = tbox(0.3, 3, 8, lw, [4, 3]); at(sw, s * 4, 1.5, -0.5); sw.castShadow = false; }
  const rug = tbox(3.4, 0.03, 2.4, toon("rug", { color: "#e8822c" }), [1, 1]); at(rug, 0, 0.015, -1.6); rug.castShadow = false;
  const sofaM = toon("sofa", { map: P.cloth(), color: "#c05a8a" }), sofaD = toon("sofaD", { color: "#a04a74" });
  const seat = tbox(2.8, 0.45, 1.0, sofaM, [1, 1]); at(seat, 0, 0.32, -3.3);
  const back = tbox(2.8, 0.75, 0.3, sofaD, [1, 1]); at(back, 0, 0.82, -3.85);
  for (const s of [-1, 1]) { const arm = tbox(0.3, 0.7, 1.1, sofaD, [1, 1]); at(arm, s * 1.5, 0.45, -3.35); }
  for (const s of [-1, 1]) { const cu = tbox(0.5, 0.45, 0.15, toon("cush" + s, { color: s < 0 ? "#ffe066" : "#7ad0ff" }), [1, 1]); at(cu, s * 1.0, 0.75, -3.6); cu.rotation.z = s * 0.15; }
  win(-2.2, 1.9, -4.32, 1.3, 1.1, "#2c3c6e");
  const lampP = cyl(0.03, 0.03, 1.6, toon("lampP", { color: "#2a2632" }), 6); at(lampP, 2.3, 0.8, -3.6);
  const lampS = cyl(0.18, 0.3, 0.35, unlit("lampS", { color: "#ffe6a8" }), 14); at(lampS, 2.3, 1.7, -3.6);
  const shelf = tbox(1.2, 0.05, 0.3, toon("shelfL", { color: "#7a4e2c" }), [1, 1]); at(shelf, 1.6, 2.0, -4.25);
  for (let i = 0; i < 4; i++) { const b = tbox(0.12, 0.3, 0.22, toon("bk" + i, { color: ["#e2453c", "#ffe066", "#3a7ad0", "#9be36a"][i] }), [1, 1]); at(b, 1.15 + i * 0.16, 2.17, -4.25); }
  // TV glow on the camera side (seen only as light on the sofa wall): a soft blue rectangle on the floor
  const glow = tbox(2.4, 0.01, 1.6, unlit("tvglow", { color: "#6a8ad8", transparent: true }), [1, 1]); glow.material.opacity = 0.18; at(glow, 0, 0.035, -2.0);

  // ================= WAREHOUSE (x=1000, 1981) =================
  const wallM = toon("whW", { map: stripes("whw", "#9aa8b4", "#8a98a6", 24) });
  const fl = tbox(16, 0.3, 18, toon("whF", { map: concrete }), [4, 4]); at(fl, K0, -0.15, -1);
  // back wall with a door opening at x = K0+0.2 (1.2 wide, 2.4 high)
  const dX = K0 + 0.2, dW = 1.2, dH = 2.4, BZ = -9, WH = 5;
  const bl = tbox(dX - dW / 2 - (K0 - 8), WH, 0.3, wallM, [4, WH]); at(bl, (K0 - 8 + dX - dW / 2) / 2, WH / 2, BZ); bl.castShadow = false;
  const br = tbox(K0 + 8 - (dX + dW / 2), WH, 0.3, wallM, [4, WH]); at(br, (K0 + 8 + dX + dW / 2) / 2, WH / 2, BZ); br.castShadow = false;
  const bt = tbox(dW, WH - dH, 0.3, wallM, [1, 2]); at(bt, dX, dH + (WH - dH) / 2, BZ); bt.castShadow = false;
  const frM = toon("dframe", { color: "#5a4a3a" });
  for (const s of [-1, 1]) { const j = tbox(0.1, dH, 0.4, frM, [1, 1]); at(j, dX + s * (dW / 2 + 0.05), dH / 2, BZ); }
  const lin = tbox(dW + 0.3, 0.12, 0.4, frM, [1, 1]); at(lin, dX, dH + 0.06, BZ);
  const outside = tbox(3, 3, 0.05, unlit("outside", { color: "#dfe8ee" }), [1, 1]); at(outside, dX, 1.4, BZ - 0.8);
  const outG = tbox(3, 0.05, 1.2, unlit("outG", { color: "#a8b0a0" }), [1, 1]); at(outG, dX, 0.0, BZ - 0.6);
  // door leaf on a hinge (left jamb), swings inwards
  const hinge = new THREE.Group(); hinge.position.set(dX - dW / 2, 0, BZ + 0.1); scene.add(hinge);
  const leaf = tbox(dW, dH, 0.07, toon("door", { map: planks("door", "#3a6a8a") }), [1, 2], hinge); at(leaf, dW / 2, dH / 2, 0);
  const knob = sph(0.05, toon("knob", { color: "#e8c45a" }), hinge, 8); at(knob, dW - 0.12, 1.05, 0.07);
  const sign = tbox(0.7, 0.25, 0.02, toon("exitS", { map: P.signTex("exit", "EXIT", "#2a8a4a", "#ffffff", 256, 96, "bold 64px Arial Black") }), [1, 1]); at(sign, dX, dH + 0.4, BZ + 0.17);
  for (const s of [-1, 1]) { const sw = tbox(0.3, WH, 18, wallM, [6, WH]); at(sw, K0 + s * 8, WH / 2, -1); sw.castShadow = false; }
  const ceil = tbox(16, 0.2, 18, toon("whC", { color: "#6a7078" }), [4, 4]); at(ceil, K0, WH + 0.1, -1); ceil.castShadow = false;
  for (let i = 0; i < 4; i++) { const beam = tbox(16, 0.25, 0.25, toon("beam", { color: "#4a5058" }), [4, 1]); at(beam, K0, WH - 0.2, -8 + i * 3.5); }
  for (let i = 0; i < 3; i++) { const lamp = cyl(0.35, 0.15, 0.25, toon("hl", { color: "#3a4048" }), 12); at(lamp, K0 - 2 + i * 2.5, WH - 0.6, -5 + i * 1.5); const bulb = sph(0.13, unlit("hlb", { color: "#fff2c0" }), scene, 8); at(bulb, K0 - 2 + i * 2.5, WH - 0.75, -5 + i * 1.5); }
  win(K0 - 7.84, 3.2, -5, 2.0, 1.0, "#cfdce6", Math.PI / 2);
  // crate stacks (deep rows down both sides, a few in the back)
  const cr = [toon("crA", { map: crateTex("a", "ARCADE") }), toon("crB", { map: crateTex("b", "") }), toon("crC", { map: crateTex("c", "FRAGILE") })];
  const stack = (x, z, n, s = 1) => { for (let i = 0; i < n; i++) { const c = tbox(1.1 * s, 1.1 * s, 1.1 * s, cr[(i + Math.floor(x + z)) % 3], [1, 1]); at(c, x + (R() - 0.5) * 0.12, 0.55 * s + i * 1.1 * s, z, (R() - 0.5) * 0.15); } };
  for (let z = -7.6; z <= 3; z += 1.5) { stack(K0 - 2.6 - (Math.abs(z) % 2) * 0.4, z, 1 + Math.floor(R() * 3)); stack(K0 + 2.9 + (Math.abs(z) % 2) * 0.3, z, 1 + Math.floor(R() * 3)); }
  for (let x = -6; x <= 6; x += 1.3) if (Math.abs(x) > 2.4) { stack(K0 + x, -8.2, 2 + Math.floor(R() * 2)); stack(K0 + x, -6.8, 1 + Math.floor(R() * 2)); }
  for (let z = -7; z <= 3; z += 1.2) { stack(K0 - 6.5, z, 3); stack(K0 + 6.5, z, 3); }
  // pallet
  const pal = tbox(1.2, 0.15, 1.0, toon("pal", { map: planks("pal", "#b8905a") }), [1, 1]); at(pal, K0 - 1.4, 0.075, -6.2);
  // office corner: desk, chair, filing cabinet, lamp, phone
  const desk = tbox(1.7, 0.08, 0.85, toon("desk", { map: planks("desk", "#8a5a34") }), [1, 1]); at(desk, K0 + 0.95, 0.76, -3.2);
  const front = tbox(1.7, 0.72, 0.06, toon("deskF", { color: "#6a4424" }), [1, 1]); at(front, K0 + 0.95, 0.38, -2.8);
  for (const s of [-1, 1]) { const leg = tbox(0.06, 0.72, 0.8, toon("deskL", { color: "#5a3a22" }), [1, 1]); at(leg, K0 + 0.95 + s * 0.8, 0.36, -3.2); }
  const typ = tbox(0.42, 0.18, 0.32, toon("typ", { color: "#3a7a6a" }), [1, 1]); at(typ, K0 + 0.6, 0.89, -3.3);
  const papers = tbox(0.3, 0.06, 0.22, toon("pap", { color: "#fbf7ec" }), [1, 1]); at(papers, K0 + 1.35, 0.83, -3.1, 0.2);
  const ph = tbox(0.2, 0.09, 0.16, toon("phone", { color: "#e2453c" }), [1, 1]); at(ph, K0 + 1.6, 0.85, -3.35);
  const dl = cyl(0.02, 0.02, 0.4, toon("dl", { color: "#2a2632" }), 6); at(dl, K0 + 0.25, 0.98, -3.45);
  const ds = cyl(0.08, 0.16, 0.16, toon("dsh", { color: "#2f8a5a" }), 10); at(ds, K0 + 0.3, 1.2, -3.45);
  const fc = tbox(0.5, 1.3, 0.6, toon("fc", { color: "#7a8a9a" }), [1, 1]); at(fc, K0 + 2.1, 0.65, -4.3);
  for (let i = 0; i < 3; i++) { const h = tbox(0.15, 0.03, 0.03, toon("fch", { color: "#d8dce4" }), [1, 1]); at(h, K0 + 2.1, 0.3 + i * 0.4, -3.99); }
  const cal = tbox(0.5, 0.6, 0.02, toon("cal", { map: P.ctex("cal81", 128, 160, (g) => { g.fillStyle = "#fbf7ec"; g.fillRect(0, 0, 128, 160); g.fillStyle = "#e2453c"; g.fillRect(0, 0, 128, 40); g.fillStyle = "#fff"; g.font = "bold 30px Arial Black"; g.textAlign = "center"; g.fillText("1981", 64, 32); g.strokeStyle = "#9aa4b8"; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(8, 56 + i * 20); g.lineTo(120, 56 + i * 20); g.stroke(); } }, { repeat: false }) }), [1, 1]);
  at(cal, K0 + 3.0, 1.9, -8.83);
  const W_ = {};

  // ================= CONSTRUCTION YARD (x=2000) =================
  const yg = tbox(300, 1, 300, toon("yGr", { map: P.gravel() }), [6, 6]); at(yg, G0, -0.5, 0); yg.castShadow = false;
  const path = tbox(2.2, 0.04, 20, toon("asph", { color: "#3a3c42" }), [1, 4]); at(path, G0 - 1.6, 0.02, -4); path.castShadow = false;
  const hut = tbox(4, 2.6, 2.6, toon("hut", { map: planks("hut", "#e8c060") }), [3, 2]); at(hut, G0 + 2.4, 1.3, -6.5);
  const roof = tbox(4.4, 0.2, 3.0, toon("hutR", { color: "#7a3a2c" }), [2, 2]); at(roof, G0 + 2.4, 2.7, -6.5);
  const hw = tbox(0.9, 0.7, 0.04, unlit("hutWin", { color: "#ffe6a8" }), [1, 1]); at(hw, G0 + 1.7, 1.6, -5.18);
  const hd = tbox(0.8, 1.9, 0.04, toon("hutD", { color: "#6a4a3a" }), [1, 1]); at(hd, G0 + 3.2, 0.95, -5.18);
  for (const [x, z, s] of [[-4, -9, 1.6], [-6, -12, 2.2], [5, -11, 1.8]]) { const c = cyl(0.01, 2.0 * s, 1.6 * s, toon("asphP", { color: "#2e2c30" }), 14); at(c, G0 + x, 0.8 * s, z); }
  // generic dump truck (boxes + wheels)
  const tg = new THREE.Group(); tg.position.set(G0 - 3.4, 0, -10); tg.rotation.y = 0.5; scene.add(tg);
  const cab = tbox(1.4, 1.5, 1.8, toon("cab", { color: "#f2b81a" }), [1, 1], tg); at(cab, -1.6, 1.25, 0);
  const cw = tbox(0.05, 0.6, 1.4, unlit("cabw", { color: "#a8d0f0" }), [1, 1], tg); at(cw, -2.32, 1.55, 0);
  const bed = tbox(2.8, 1.1, 2.0, toon("bed", { color: "#e2453c" }), [1, 1], tg); at(bed, 0.6, 1.25, 0);
  for (const [x, z] of [[-1.6, -0.95], [-1.6, 0.95], [0.4, -0.95], [0.4, 0.95], [1.4, -0.95], [1.4, 0.95]]) { const w = cyl(0.42, 0.42, 0.3, toon("tyre", { color: "#22222a" }), 14, tg); w.rotation.x = Math.PI / 2; at(w, x, 0.42, z); w.rotation.x = Math.PI / 2; }
  // mailbox on a post, lid pivot at the top back edge
  const post = tbox(0.1, 1.05, 0.1, toon("post", { color: "#7a4e2c" }), [1, 1]); at(post, G0 - 0.35, 0.525, -2.4);
  const mbM = toon("mb", { color: "#3a6a9a" });
  const mbB = tbox(0.36, 0.3, 0.5, mbM, [1, 1]); at(mbB, G0 - 0.35, 1.2, -2.4);
  const mbT = cyl(0.18, 0.18, 0.5, mbM, 14); mbT.rotation.x = Math.PI / 2; at(mbT, G0 - 0.35, 1.35, -2.4); mbT.rotation.x = Math.PI / 2;
  const lidG = new THREE.Group(); lidG.position.set(G0 - 0.35, 1.05, -2.14); scene.add(lidG);
  const lid = tbox(0.38, 0.48, 0.04, toon("mbLid", { color: "#4a7aaa" }), [1, 1], lidG); at(lid, 0, 0.24, 0.0);
  const flag = tbox(0.04, 0.25, 0.12, toon("flag", { color: "#e2453c" }), [1, 1]); at(flag, G0 - 0.12, 1.35, -2.4);
  const inside = tbox(0.3, 0.24, 0.02, unlit("mbIn", { color: "#1a1c24" }), [1, 1]); at(inside, G0 - 0.35, 1.2, -2.16);
  const fence = tbox(30, 1.6, 0.08, toon("yfence", { map: planks("yf", "#8a8f9a") }), [10, 1]); at(fence, G0, 0.8, -14);
  for (let i = 0; i < 12; i++) tree(G0 - 18 + i * 3.2 + R() * 1.5, -17 - R() * 6, 1.1 + R() * 0.5);
  building(G0 - 10, -22, 0, 5, 3, 1); building(G0 + 10, -24, 0, 5, 3, 2);
  hills(G0, 0, 22, 1200);

  return { update(state) {
    hinge.rotation.y = -(state.door ?? 0) * 1.7;
    lidG.rotation.x = (state.lid ?? 0) * 1.5;
  } };
}
