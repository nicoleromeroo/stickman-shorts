// Christmas lights: today's living room at the origin, a candle-lit 1800s parlour at x=1000,
// a snowy New York street (1882) at x=2000, the host's parlour with the electric tree at x=3000.
import { TIERS, coneR, CANDLES } from "./props.js";
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, tbox, cyl, sph, at, hills } = api;
  const X1 = 1000, X2 = 2000, X3 = 3000;
  const treeM = [toon("xt1", { color: "#2f7a4a" }), toon("xt2", { color: "#3a8a52" })];
  const trunkM = toon("xtt", { color: "#6a4a32" });
  const xtree = (x, z, s, parent = scene) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
    const t = cyl(0.25, 0.3, 0.8, trunkM, 8, g); t.position.y = 0.4;
    TIERS.forEach((T, i) => { const c = cyl(0.1, T.r, T.h, treeM[i % 2], 14, g); c.position.y = T.y0 + T.h / 2; });
    return g;
  };
  const room = (cx, wallM, floorM, w = 9, d = 8) => {
    const fl = tbox(w, 0.3, d, floorM, [2, 2]); at(fl, cx, -0.15, 0); fl.castShadow = false;
    const back = tbox(w, 3.8, 0.3, wallM, [3, 3]); at(back, cx, 1.9, -2.8); back.castShadow = false;
    for (const s of [-1, 1]) { const sw = tbox(0.3, 3.8, d, wallM, [3, 3]); at(sw, cx + s * w / 2, 1.9, 0); sw.castShadow = false; }
    const ceil = tbox(w, 0.2, d, toon("ceil" + cx, { color: "#f4ead8" }), [4, 4]); at(ceil, cx, 3.9, 0); ceil.castShadow = false;
    const skirt = tbox(w, 0.16, 0.06, toon("skirt", { color: "#fbf7ec" }), [2, 2]); at(skirt, cx, 0.08, -2.63);
  };
  const windowAt = (x, y, z, glass) => {
    const ww = tbox(1.3, 1.5, 0.04, unlit("glass" + glass, { color: glass }), [1, 1]); at(ww, x, y, z);
    const fr = toon("wfr", { color: "#fbf7ec" });
    for (const [dx, dy, w, h] of [[0, 0.78, 1.4, 0.08], [0, -0.78, 1.4, 0.08], [-0.67, 0, 0.08, 1.6], [0.67, 0, 0.08, 1.6], [0, 0, 0.06, 1.5], [0, 0.1, 1.3, 0.05]]) { const b = tbox(w, h, 0.06, fr, [1, 1]); at(b, x + dx, y + dy, z + 0.03); }
  };
  const bulbC = ["#ff5a4a", "#ffe066", "#7ad0ff", "#9be36a"];
  const offM = toon("bulbOff", { color: "#4a4650" });

  // ================= today's living room (origin) =================
  room(0, toon("wallNow", { color: "#a8c4d8" }), toon("parqNow", { map: P.parquet() }));
  windowAt(1.6, 1.9, -2.6, "#2a3a6a");
  const rug = tbox(3.2, 0.03, 2.4, toon("rug", { map: P.carpet() }), [2, 2]); at(rug, 0.2, 0.015, 0.2); rug.castShadow = false;
  xtree(-1.3, -1.5, 0.46);
  const nowBulbs = [];
  for (let i = 0; i < 40; i++) { const h = 0.9 + (i / 40) * 3.6, a = i * 1.15, r = coneR(h) + 0.06; const b = sph(0.07, offM, scene, 8); at(b, -1.3 + Math.cos(a) * r * 0.46, h * 0.46, -1.5 + Math.sin(a) * r * 0.46); nowBulbs.push(b); }
  const starNow = sph(0.09, unlit("star", { color: "#ffe066" }), scene, 10); at(starNow, -1.3, 2.38, -1.5);
  const socket = tbox(0.16, 0.22, 0.04, toon("sock", { color: "#fbf7ec" }), [1, 1]); at(socket, 0.75, 0.4, -2.63);
  const sofa = tbox(2.2, 0.45, 0.9, toon("sofa", { color: "#d06a4a" }), [2, 2]); at(sofa, 2.6, 0.22, -1.6);
  const sofaB = tbox(2.2, 0.5, 0.25, toon("sofa", { color: "#d06a4a" }), [2, 2]); at(sofaB, 2.6, 0.7, -2.0);
  const shelf = tbox(1.0, 1.6, 0.4, toon("shelfW", { map: P.wood("sh", "#c8a070") }), [1, 1]); at(shelf, -3.4, 0.8, -2.4);
  for (let i = 0; i < 5; i++) { const g = tbox(0.3, 0.3, 0.3, toon("gift" + (i % 3), { color: ["#e2453c", "#3a6ad8", "#ffcc33"][i % 3] }), [1, 1]); at(g, -1.3 + Math.cos(i * 1.4) * 0.8, 0.15, -1.2 + Math.sin(i * 1.4) * 0.35, i); }

  // ================= candle parlour (x=1000) =================
  room(X1, toon("wallOld", { map: P.panel("old", "#d8b88a", "#a8783a") }), toon("parqOld", { map: P.parquet() }));
  windowAt(X1 + 1.8, 1.9, -2.6, "#1a2448");
  const t1 = xtree(X1 - 0.6, -1.3, 0.5);
  const candleM = toon("candle", { color: "#fbf3de" });
  for (const c of CANDLES) { const k = cyl(0.045, 0.05, 0.26, candleM, 8, t1); k.position.set(c[0], c[1] + 0.13, c[2]); }
  const table = tbox(1.0, 0.7, 0.6, toon("tab", { map: P.wood("tb", "#7a4e2c") }), [1, 1]); at(table, X1 + 1.6, 0.35, -2.2);
  const chair = tbox(0.9, 0.9, 0.8, toon("arm", { color: "#7a2e3a" }), [1, 1]); at(chair, X1 + 2.6, 0.45, -1.2);
  const clock = tbox(0.5, 2.0, 0.35, toon("clk", { map: P.wood("ck", "#5a3a22") }), [1, 1]); at(clock, X1 - 3.4, 1.0, -2.4);
  for (let i = 0; i < 3; i++) { const g = tbox(0.28, 0.24, 0.28, toon("giftO" + i, { color: ["#a83a3a", "#3a6a4a", "#c8a24a"][i] }), [1, 1]); at(g, X1 - 0.6 + (i - 1) * 0.5, 0.12, -0.6, i); }

  // ================= New York street, 1882 (x=2000) =================
  const snowTex = P.ctex("snowg", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#eef3f8"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = P.jit(r, "#e2e9f2", 0.05); g.beginPath(); g.ellipse(r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, 0, 0, 7); g.fill(); }
  });
  const ground = tbox(400, 1, 400, toon("snowG", { map: snowTex }), [6, 6]); at(ground, X2, -0.5, 0); ground.castShadow = false;
  hills(X2, 0, 20, 1300);
  const road = tbox(80, 0.05, 7, toon("cob", { map: P.cobble() }), [3, 3]); at(road, X2, 0.025, 0); road.castShadow = false;
  const walk = tbox(80, 0.12, 3.4, toon("swalk", { map: snowTex }), [3, 3]); at(walk, X2, 0.06, -4.9); walk.castShadow = false;
  const brown = [0, 1, 2, 3].map((i) => toon("brn" + i, { map: P.facade("ny" + i, ["#9a5a44", "#8a4e3a", "#a8664a", "#7e4a3a"][i], "#2e2420", false, true) }));
  for (let i = -4; i <= 4; i++) {
    const hgt = 11 + (i % 2 ? 1.5 : 0); const b = tbox(6, hgt, 10, brown[(i + 8) % 4], [3.2, 3.4]); at(b, X2 + i * 6, hgt / 2, -11.6);
    const cor = tbox(6.3, 0.45, 10.4, toon("corn", { color: "#5a3a2e" }), [4, 4]); at(cor, X2 + i * 6, hgt + 0.2, -11.6);
  }
  // the host's front door + stoop
  const stoneM = toon("stoop", { color: "#8a6a5a" });
  for (let k = 0; k < 4; k++) { const s = tbox(2.0, 0.24 * (k + 1), 0.4, stoneM, [1, 1]); at(s, X2, 0.12 * (k + 1), -5.35 - k * 0.4); }
  const land = tbox(2.0, 0.96, 0.7, stoneM, [1, 1]); at(land, X2, 0.48, -6.95);
  const door = tbox(1.2, 2.3, 0.1, toon("door", { map: P.wood("dr", "#4a2a1a") }), [1, 1]); at(door, X2, 2.11, -6.6);
  const hall = tbox(1.2, 2.3, 0.04, unlit("hall", { color: "#ffcf80" }), [1, 1]); at(hall, X2, 2.11, -6.7);
  const tran = tbox(1.2, 0.45, 0.08, unlit("tran", { color: "#ffd890" }), [1, 1]); at(tran, X2, 3.55, -6.6);
  const wreath = cyl(0.3, 0.3, 0.08, toon("wreath", { color: "#2f7a4a" }), 14); wreath.rotation.x = Math.PI / 2; at(wreath, X2, 2.5, -6.52);
  const bow = sph(0.08, toon("bow", { color: "#c0353a" }), scene, 8); at(bow, X2, 2.22, -6.45);
  for (const x of [-9, -3, 4, 10]) { const p2 = cyl(0.07, 0.09, 3.6, toon("pole", { color: "#2a2e2a" }), 8); at(p2, X2 + x, 1.8, -3.5); const h = sph(0.26, unlit("glow", { color: "#ffd890" }), scene, 10); at(h, X2 + x, 3.7, -3.5); }
  for (let i = 0; i < 6; i++) { const r = tbox(0.05, 0.9, 0.05, toon("rail", { color: "#2a2632" }), [1, 1]); at(r, X2 + 1.05, 0.45 + i * 0.12, -5.3 - i * 0.3); const l = tbox(0.05, 0.9, 0.05, toon("rail", { color: "#2a2632" }), [1, 1]); at(l, X2 - 1.05, 0.45 + i * 0.12, -5.3 - i * 0.3); }

  // ================= host's parlour with the electric tree (x=3000) =================
  room(X3, toon("wallH", { map: P.panel("host", "#3e6a5a", "#c8a24a") }), toon("carpH", { map: P.carpet() }), 10, 8);
  windowAt(X3 + 2.4, 1.9, -2.6, "#1a2448");
  const ped = tbox(1.3, 0.55, 1.3, toon("ped", { map: P.wood("pd", "#7a4e2c") }), [1, 1]); at(ped, X3, 0.275, -1.0);
  const spin = new THREE.Group(); spin.position.set(X3, 0.55, -1.0); scene.add(spin);
  xtree(0, 0, 0.5, spin);
  const elBulbs = [];
  const elCol = ["#ff3a3a", "#ffffff", "#3a7aff"];
  for (let i = 0; i < 80; i++) {
    const h = 0.85 + (i / 80) * 3.7, a = i * 2.39996, r = coneR(h) + 0.05; const b = sph(0.075, offM, spin, 8);
    b.position.set(Math.cos(a) * r * 0.5, h * 0.5, Math.sin(a) * r * 0.5); elBulbs.push({ b, on: unlit("elB" + (i % 3), { color: elCol[i % 3] }) });
  }
  const starEl = sph(0.1, unlit("starEl", { color: "#ffe066" }), spin, 10); starEl.position.y = 2.45;
  const sofaH = tbox(2.2, 0.45, 0.9, toon("sofaH", { color: "#7a2e3a" }), [2, 2]); at(sofaH, X3 - 3.0, 0.22, -1.8);
  const clockH = tbox(0.5, 2.0, 0.35, toon("clk", { map: P.wood("ck", "#5a3a22") }), [1, 1]); at(clockH, X3 + 3.6, 1.0, -2.4);
  // stepladder next to the tree (shot K)
  const lad = new THREE.Group(); lad.position.set(X3 + 0.95, 0, -0.9); scene.add(lad);
  const ladM = toon("lad", { map: P.wood("ld", "#b08050") });
  for (const s of [-1, 1]) { const r = tbox(0.07, 1.9, 0.07, ladM, [1, 1], lad); r.position.set(s * 0.28, 0.95, 0); r.rotation.x = 0.12; }
  for (let k = 0; k < 4; k++) { const r = tbox(0.6, 0.05, 0.14, ladM, [1, 1], lad); r.position.set(0, 0.35 + k * 0.45, -0.04 * k); }

  return {
    update(st) {
      nowBulbs.forEach((b, i) => { const on = st.nowOn && (st.blink == null || (i + Math.floor(st.blink)) % 3 !== 0); b.material = on ? unlit("bulb" + (i % 4), { color: bulbC[i % 4] }) : offM; });
      starNow.visible = !!st.nowOn;
      elBulbs.forEach(({ b, on }, i) => (b.material = i < (st.elOn ?? 0) ? on : offM));
      starEl.visible = (st.elOn ?? 0) >= 80;
      spin.rotation.y = st.spin ?? 0;
      lad.visible = !!st.ladder;
      door.visible = wreath.visible = bow.visible = !st.doorOpen;
    },
  };
}
