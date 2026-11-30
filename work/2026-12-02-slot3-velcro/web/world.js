// Velcro: Alpine meadow + path + chalet at the origin; study at x=1000; microscope backdrop x=2000; space capsule x=3000; modern room x=-1000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree } = api;
  const ground = tbox(1600, 1, 1600, toon("gr", { map: P.grass("alp", "#7fb04f") }), [8, 8]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  const path = tbox(3, 0.08, 120, toon("path", { map: P.gravel() }), [3, 3]); at(path, 0, 0.04, 30); path.castShadow = false;
  // mountains: rock cones with snow caps
  const rock = [toon("rk0", { color: "#8a8fa0" }), toon("rk1", { color: "#7a8090" })], snow = toon("snow", { color: "#f8f8fc" });
  for (let i = 0; i < 16; i++) { const a = -2.6 + i * 0.36 + R() * 0.1, r = 380 + R() * 260, h = 220 + R() * 200, rr = 150 + R() * 90;
    const x = Math.sin(a) * r, z = -Math.cos(a) * r;
    const c = cyl(1, rr, h, rock[i % 2], 7); at(c, x, h / 2 - 20, z, R()); c.castShadow = false;
    const s = cyl(1, rr * 0.33, h * 0.33, snow, 7); at(s, x, h - 20 - h * 0.165 + 1, z, c.rotation.y); s.castShadow = false; }
  const pineM = [toon("pn0", { color: "#3f7a42" }), toon("pn1", { color: "#4f8a48" })], trunk = toon("ptr", { color: "#6a4a32" });
  const pine = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); const t = cyl(0.25, 0.35, 2.5, trunk, 7, g); t.position.y = 1.25;
    for (let k = 0; k < 3; k++) { const c = cyl(0.1, 2.4 - k * 0.6, 2.6, pineM[k % 2], 10, g); c.position.y = 2.6 + k * 1.6; } };
  for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 200, z = (R() - 0.5) * 200 + 10; if (Math.abs(x) < 6 && z > -30 && z < 90) continue; if (Math.hypot(x, z + 20) < 14) continue; pine(x, z, 1 + R() * 1.2); }
  // bushes with burrs next to the path
  const bushM = toon("bush", { color: "#6a8a3a" }), burM = toon("bur", { color: "#7a9a3a" });
  for (let i = 0; i < 10; i++) { const x = (i % 2 ? 1 : -1) * (2.3 + R()), z = 4 + i * 4; const b = sph(0.8, bushM, scene, 10); at(b, x, 0.4, z); b.scale.y = 0.7; for (let k = 0; k < 6; k++) { const s = sph(0.09, burM, scene, 6); at(s, x + (R() - 0.5) * 1.2, 0.5 + R() * 0.4, z + (R() - 0.5) * 1.2); } }
  // chalet
  const wood = toon("cw", { map: P.wood("cw", "#9a6a3e") }), white = toon("cwh", { color: "#f4efe4" });
  const base = tbox(10, 3, 8, white, [3, 3]); at(base, 0, 1.5, -22);
  const upper = tbox(10, 3, 8, wood, [2, 2]); at(upper, 0, 4.5, -22);
  frustum([0, -22], [11.6, 9.6], 6, [0, -22], [11.6, 0.3], 9, toon("croof", { color: "#6a4a3a" }), [3, 3]);
  const bal = tbox(10.6, 0.25, 1.2, wood, [2, 2]); at(bal, 0, 3.1, -17.5);
  for (let i = 0; i < 4; i++) { const w = tbox(1.2, 1.3, 0.1, unlit("cwin", { color: "#5a7090" }), [1, 1]); at(w, -3.6 + i * 2.4, 4.6, -17.95); const fl = tbox(1.3, 0.3, 0.4, toon("fl" + (i % 2), { color: i % 2 ? "#c0353a" : "#e8b53a" }), [1, 1]); at(fl, -3.6 + i * 2.4, 3.9, -17.8); }
  const door = tbox(1.4, 2.4, 0.1, toon("cd", { color: "#5a3a22" }), [1, 1]); at(door, 0, 1.2, -17.95);
  // ---- study x=1000 ----
  const H0 = 1000;
  const fl = tbox(16, 0.4, 16, toon("sf", { map: P.parquet() }), [3, 3]); at(fl, H0, -0.2, 0);
  const pan = toon("span", { map: P.panel("st", "#e8e0cc", "#8a6a4a") });
  const bw = tbox(16, 7, 0.4, pan, [4, 4]); at(bw, H0, 3.5, -6); for (const s of [-1, 1]) { const w = tbox(0.4, 7, 16, pan, [4, 4]); at(w, H0 + s * 8, 3.5, 0); }
  const desk = tbox(3.4, 0.15, 1.4, toon("desk", { map: P.wood("desk", "#7a4e2c") }), [2, 2]); at(desk, H0, 1.0, -2.6);
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const l = tbox(0.12, 1.0, 0.12, toon("desk", {}), [1, 1]); at(l, H0 + s * 1.55, 0.5, -2.6 + t * 0.6); }
  const metal = toon("mic", { color: "#2a2a34" }), brass = toon("brass", { color: "#c8a24a" });
  const mic = new THREE.Group(); mic.position.set(H0 + 0.9, 1.08, -2.7); scene.add(mic);
  const mb = tbox(0.5, 0.08, 0.4, metal, [1, 1], mic); mb.position.y = 0.04; const arm = tbox(0.1, 0.6, 0.12, metal, [1, 1], mic); arm.position.set(0, 0.35, -0.12); arm.rotation.x = 0.2;
  const tube = cyl(0.07, 0.09, 0.5, brass, 12, mic); tube.position.set(0, 0.62, 0.02); tube.rotation.x = -0.3; const stg = tbox(0.32, 0.03, 0.3, metal, [1, 1], mic); stg.position.set(0, 0.3, 0.06);
  const lamp = cyl(0.25, 0.12, 0.3, toon("lmp", { color: "#2f5f4a" }), 12); at(lamp, H0 - 1.2, 1.7, -2.9); const ls = cyl(0.03, 0.03, 0.6, metal, 6); at(ls, H0 - 1.2, 1.35, -2.9);
  const shelf = tbox(3, 0.1, 0.5, toon("desk", {}), [2, 2]); at(shelf, H0 - 3, 3.2, -5.7);
  for (let i = 0; i < 8; i++) { const b = tbox(0.18, 0.6 + (i % 3) * 0.1, 0.4, toon("bk" + (i % 4), { color: ["#a8322e", "#2f5f8a", "#3f7a52", "#c8a24a"][i % 4] }), [1, 1]); at(b, H0 - 4.2 + i * 0.3, 3.55, -5.7); }
  const win = tbox(2.4, 2, 0.1, unlit("swin", { color: "#cfe6ff" }), [1, 1]); at(win, H0 + 3, 4, -5.78);
  // ---- microscope backdrop x=2000 ----
  const bk = tbox(30, 30, 0.4, unlit("mbk", { color: "#14101a" }), [4, 4]); at(bk, 2000, 5, -2);
  // ---- capsule x=3000 ----
  const C0 = 3000;
  const cap = cyl(4, 4, 12, toon("capw", { map: P.panel("cap", "#dfe4ea", "#8a96a8"), side: THREE.BackSide }), 20); at(cap, C0, 3, 0); cap.rotation.x = Math.PI / 2;
  const cfl = tbox(6, 0.3, 12, toon("capf", { color: "#9aa4b4" }), [2, 2]); at(cfl, C0, -0.4, 0);
  const consoleM = toon("cons", { color: "#3a4250" });
  const cons = tbox(5, 1.6, 0.6, consoleM, [2, 2]); at(cons, C0, 3.4, -5.2);
  for (let i = 0; i < 10; i++) { const b = sph(0.08, toon("bt" + (i % 3), { color: ["#e2453c", "#7fd36a", "#e8b53a"][i % 3], emissive: 0x202020 }), scene, 6); at(b, C0 - 2 + i * 0.45, 3.6 + (i % 2) * 0.3, -4.85); }
  const port = cyl(0.8, 0.8, 0.2, unlit("star", { color: "#0b1230" }), 20); at(port, C0 + 2.2, 4.2, -4.9); port.rotation.x = Math.PI / 2;
  const strip = tbox(0.6, 0.18, 0.04, toon("vstrip", { color: "#6a8a3a" }), [1, 1]); at(strip, C0 - 1.05, 2.15, -3.85);
  const wallP = tbox(4, 3, 0.2, toon("wpan", { color: "#c8ced8" }), [2, 2]); at(wallP, C0 - 1.0, 2.8, -4.0);
  // ---- modern room x=-1000 ----
  const M0 = -1000;
  const mf = tbox(12, 0.4, 12, toon("mf", { map: P.parquet() }), [3, 3]); at(mf, M0, -0.2, 0);
  const mw = tbox(12, 6, 0.4, toon("mw", { color: "#9fc6e8" }), [4, 4]); at(mw, M0, 3, -3); const mw2 = tbox(0.4, 6, 12, toon("mw2", { color: "#f2d27a" }), [4, 4]); at(mw2, M0 - 4, 3, 0);
  const rug = tbox(4, 0.05, 3, toon("rug", { color: "#e2453c" }), [2, 2]); at(rug, M0, 0.02, 0);
  const bed = tbox(3, 0.8, 2, toon("bed", { color: "#5a6aa8" }), [2, 2]); at(bed, M0 - 2.4, 0.4, -1.8);
  return { update(st, f) {} };
}
