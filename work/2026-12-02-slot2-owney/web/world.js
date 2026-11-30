// Owney: Albany street + post office (origin, building at z=-14) + station track z=24 with a parked mail train;
// moving train on a countryside line at z=600 (x = st.tx); post office interior at x=1000; sea at x=-3000 with a steamship (x = st.sx).
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const ground = tbox(2400, 1, 1600, toon("gr", { map: P.grass("ow", "#7fae50") }), [8, 8]); at(ground, -320, -0.5, 300); ground.castShadow = false;
  hills(0, 300, 30, 1500);
  // ---- street + post office ----
  const street = tbox(120, 0.1, 14, toon("cob", { map: P.cobble() }), [4, 4]); at(street, 0, 0.05, 2);
  const brick = toon("brick", { map: P.facade("brick", "#b8644a", "#2f4f5a", false) });
  const po = tbox(26, 12, 12, brick, [3.2, 3.4]); at(po, 0, 6, -14);
  const cor = tbox(27, 0.8, 12.6, toon("cor", { color: "#e8dcc0" }), [4, 4]); at(cor, 0, 12.4, -14);
  const sign = tbox(12, 1.6, 0.2, toon("posign", { map: P.signTex("po", "POST OFFICE", "#2f3f6a", "#f4ead2", 1024, 140, "bold 96px Georgia, serif") }), [12, 1.6]); at(sign, 0, 9.6, -7.9);
  const door = tbox(3, 4, 0.2, toon("pod", { color: "#3a2a22" }), [2, 2]); at(door, 0, 2, -7.95);
  const steps = tbox(6, 0.4, 2, toon("stp", { color: "#c8c0b0" }), [2, 2]); at(steps, 0, 0.2, -7);
  for (let i = 0; i < 4; i++) { const b = tbox(14, 9 + (i % 2) * 3, 11, toon("nb" + i, { map: P.facade("nb" + i, ["#c97a5a", "#d8b48a", "#a8604a", "#e0c8a0"][i], "#3a4a5a", false) }), [3.2, 3.4]); at(b, (i < 2 ? -1 : 1) * (22 + (i % 2) * 15), (9 + (i % 2) * 3) / 2, -14); }
  for (let i = 0; i < 6; i++) { const l = cyl(0.08, 0.1, 4, toon("lamp", { color: "#2a2a30" }), 6); at(l, -25 + i * 10, 2, 9); const gl = sph(0.3, toon("lgl", { color: "#ffe6a0", emissive: 0x403010 }), scene, 8); at(gl, -25 + i * 10, 4.2, 9); }
  // ---- station: platform + track z=24 ----
  const railT = toon("rails", { map: P.rails() });
  const track = (z, x0, len) => { const t = tbox(len, 0.2, 3, railT, [3, 3]); at(t, x0, 0.1, z); t.castShadow = false; return t; };
  track(24, 0, 400);
  const plat = tbox(60, 1.0, 6, toon("plat", { map: P.wood("pl", "#9a7448") }), [2, 2]); at(plat, 0, 0.5, 19);
  const roofS = tbox(30, 0.3, 7, toon("sroof", { color: "#6a4a3a" }), [3, 3]); at(roofS, -8, 5.2, 18.5);
  for (let i = 0; i < 2; i++) { const pst = cyl(0.12, 0.12, 4.2, toon("spost", { color: "#4a3a32" }), 6); at(pst, -22 + i * 7, 3.1, 16.5); }
  // ---- train builder ----
  const bodyM = toon("car", { color: "#7a2e2e" }), trimM = toon("trim", { color: "#e8c45a" }), darkM = unlit("dark", { color: "#2a1c18" }), blackM = toon("blk", { color: "#2a2a30" }), floorM = toon("cfl", { map: P.wood("cfl", "#8a6a4a") });
  const sackM = toon("sack", { color: "#e2d4b0" });
  const mailSide = toon("mailsign", { map: P.signTex("mail", "U.S. MAIL", "#7a2e2e", "#f4ead2", 512, 110, "bold 70px Georgia, serif") });
  const mailCar = (g, x) => {
    const c = new THREE.Group(); c.position.x = x; g.add(c);
    const L = 14, Hh = 3.4, D = 3.0, y0 = 1.2, dw = 2.4;
    const fl = tbox(L, 0.3, D, floorM, [2, 2], c); fl.position.y = y0;
    const back = tbox(L, Hh, 0.2, bodyM, [3, 3], c); back.position.set(0, y0 + Hh / 2, -D / 2);
    const fL = tbox((L - dw) / 2, Hh, 0.2, bodyM, [3, 3], c); fL.position.set(-(L + dw) / 4, y0 + Hh / 2, D / 2);
    const fR = tbox((L - dw) / 2, Hh, 0.2, bodyM, [3, 3], c); fR.position.set((L + dw) / 4, y0 + Hh / 2, D / 2);
    const top = tbox(dw, 0.6, 0.2, bodyM, [3, 3], c); top.position.set(0, y0 + Hh - 0.3, D / 2);
    for (const s of [-1, 1]) { const e = tbox(0.2, Hh, D, bodyM, [3, 3], c); e.position.set(s * L / 2, y0 + Hh / 2, 0); }
    const roof = tbox(L + 0.6, 0.35, D + 0.6, blackM, [3, 3], c); roof.position.y = y0 + Hh + 0.15;
    const sgn = tbox(4.2, 0.9, 0.05, mailSide, [4.2, 0.9], c); sgn.position.set(-3.8, y0 + 2.2, D / 2 + 0.12);
    for (const sgn2 of [-1, 1]) { const st = tbox((L - dw) / 2, 0.18, 0.06, trimM, [3, 3], c); st.position.set(sgn2 * (L + dw) / 4, y0 + 0.6, D / 2 + 0.11); }
    const inner = tbox(L - 0.4, Hh - 0.1, 0.05, darkM, [3, 3], c); inner.position.set(0, y0 + Hh / 2, -D / 2 + 0.13);
    for (let i = 0; i < 7; i++) { const s = sph(0.55, sackM, c, 10); s.position.set(-1.3 + (i % 4) * 0.8, y0 + 0.55 + Math.floor(i / 4) * 0.55, -0.6 + (i % 2) * 0.5); s.scale.set(1, 0.8, 0.9); }
    for (const s of [-4.5, 4.5]) for (const zz of [-1, 1]) { const w = cyl(0.5, 0.5, 0.2, blackM, 14, c); w.rotation.x = Math.PI / 2; w.position.set(s, 0.6, zz * 1.4); }
    return c;
  };
  const loco = (g, x) => {
    const c = new THREE.Group(); c.position.x = x; g.add(c);
    const boiler = cyl(1.2, 1.2, 7, blackM, 18, c); boiler.rotation.z = Math.PI / 2; boiler.position.set(1, 2.6, 0);
    const cab = tbox(3.2, 3.6, 3, toon("cab", { color: "#2f5f4a" }), [3, 3], c); cab.position.set(-3.6, 3.0, 0);
    const chim = cyl(0.6, 0.35, 2, blackM, 12, c); chim.position.set(3.4, 4.5, 0);
    const lamp = sph(0.35, toon("ll", { color: "#ffe6a0", emissive: 0x504020 }), c, 8); lamp.position.set(4.6, 3.4, 0);
    const cow = frustum([5, 0], [0.1, 2.6], 0.3, [4.4, 0], [0.1, 2.6], 1.6, toon("cow", { color: "#c0353a" }), [2, 2], c);
    for (let i = 0; i < 3; i++) for (const zz of [-1, 1]) { const w = cyl(0.8, 0.8, 0.2, toon("wr", { color: "#c0353a" }), 16, c); w.rotation.x = Math.PI / 2; w.position.set(-2 + i * 2, 0.8, zz * 1.3); }
    return c;
  };
  const coach = (g, x) => { const c = new THREE.Group(); c.position.x = x; g.add(c); const b = tbox(14, 3.4, 3, toon("coach", { map: P.carriage("ow", "#2f4f6a") }), [14, 3.4], c); b.position.y = 2.9; const r = tbox(14.6, 0.35, 3.6, blackM, [3, 3], c); r.position.y = 4.75;
    for (const s of [-4.5, 4.5]) for (const zz of [-1, 1]) { const w = cyl(0.5, 0.5, 0.2, blackM, 14, c); w.rotation.x = Math.PI / 2; w.position.set(s, 0.6, zz * 1.4); } return c; };
  const makeTrain = (z, ry) => { const g = new THREE.Group(); g.position.set(0, 0.2, z); g.rotation.y = ry; scene.add(g); loco(g, 16); mailCar(g, 0); coach(g, -15); return g; };
  const parked = makeTrain(24, Math.PI); // door faces -z (platform side)
  // ---- countryside line z=600 ----
  track(600, 0, 2400);
  const moving = makeTrain(600, 0);
  for (let i = 0; i < 90; i++) { const x = -1100 + i * 21 + R() * 10; const z = 600 + (i % 2 ? -1 : 1) * (14 + R() * 30); if (z > 600 && z < 625) continue; tree(x, z, 0.9 + R() * 0.6); }
  for (let i = 0; i < 40; i++) { const x = -1000 + i * 52; const p = cyl(0.1, 0.1, 6, toon("tp", { color: "#6a4a32" }), 6); at(p, x, 3, 594); const bar = tbox(1.4, 0.12, 0.12, toon("tp", {}), [1, 1]); at(bar, x, 5.7, 594); }
  for (let i = 0; i < 12; i++) { const s = 30 + R() * 30; const m = sph(s, toon("fh" + (i % 2), { color: i % 2 ? "#6f9a52" : "#86ad55" })); at(m, -900 + i * 160, -s * 0.5, 520 - R() * 60); m.scale.y = 0.5; m.castShadow = false; }
  // ---- post office interior x=1000 ----
  const H0 = 1000;
  const fl = tbox(24, 0.4, 24, toon("pof", { map: P.parquet() }), [3, 3]); at(fl, H0, -0.2, 0);
  const pan = toon("popan", { map: P.panel("po", "#e8dcc0", "#8a6a4a") });
  const bw = tbox(24, 8, 0.4, pan, [4, 4]); at(bw, H0, 4, -8); for (const s of [-1, 1]) { const w = tbox(0.4, 8, 24, pan, [4, 4]); at(w, H0 + s * 12, 4, 0); }
  const holes = toon("holes", { map: P.lattice("ph", "#7a5a3a", 6) });
  const ph = tbox(8, 4, 0.3, holes, [1.4, 1.4]); at(ph, H0 + 2, 3, -7.7);
  const counter = tbox(9, 1.2, 1.2, toon("cnt", { map: P.wood("cnt", "#7a4e2c") }), [2, 2]); at(counter, H0 + 2, 0.6, -4.5);
  for (let i = 0; i < 8; i++) { const s = sph(0.55, sackM); at(s, H0 - 2.7 + (i % 4) * 0.7 + Math.floor(i / 4) * 0.3, 0.42 + Math.floor(i / 4) * 0.45, -2.3 + Math.floor(i / 4) * 0.25); s.scale.set(1, 0.8, 0.9); }
  const lampI = sph(0.5, toon("lampI", { color: "#ffe6a0", emissive: 0x605030 })); at(lampI, H0, 7, -2);
  // ---- sea x=-3000 ----
  const S0 = -3000;
  const sea = tbox(4000, 1, 4000, toon("sea", { map: P.water() }), [10, 10]); at(sea, S0, -0.5, 0); sea.castShadow = false;
  const hullM = toon("hull", { color: "#2a2a34" }), whiteM = toon("wsup", { color: "#f4f1ea" }), redM = toon("funnel", { color: "#c0353a" }), dk = toon("deck", { map: P.wood("deck", "#b08a5a") });
  const ship = new THREE.Group(); scene.add(ship);
  frustum([0, 0], [34, 7], -2.5, [0, 0], [44, 10], 3.0, hullM, [3, 3], ship);
  const bow = frustum([22, 0], [0.5, 10], -2.5, [26, 0], [0.5, 10], 3.0, hullM, [3, 3], ship); bow.scale.z = 1;
  const deck = tbox(44, 0.3, 9.6, dk, [3, 3], ship); deck.position.y = 3.1;
  const sup = tbox(16, 3, 7, whiteM, [3, 3], ship); sup.position.set(-6, 4.7, 0);
  const fun = cyl(1.4, 1.6, 6, redM, 16, ship); fun.position.set(-4, 8.6, 0); const fb = cyl(1.45, 1.45, 1, blackM, 16, ship); fb.position.set(-4, 11.2, 0);
  for (const mx of [-16, 12]) { const m = cyl(0.25, 0.35, 14, toon("mast", { color: "#7a5a3a" }), 8, ship); m.position.set(mx, 10, 0); }
  const rail = tbox(14, 0.8, 0.1, whiteM, [3, 3], ship); rail.position.set(-2, 3.7, 4.75);
  return {
    update(st, f) {
      moving.position.x = st.tx ?? 0;
      moving.position.y = 0.2 + 0.03 * Math.sin(f * 1.1);
      ship.position.set(S0 + (st.sx ?? 0), 0.4 * Math.sin(f * 0.05), 0); ship.rotation.z = 0.015 * Math.sin(f * 0.04); ship.rotation.x = 0.01 * Math.sin(f * 0.033);
    },
  };
}
