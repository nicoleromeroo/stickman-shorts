// Tama: rural Kishi-like station at origin (platform top y=1, z -2..2, track z=4.2 along x, camera side +z),
// old wooden station building / rebuilt cat-face station (toggle), paddies + hills; title stairs at z=-300; shrine at x=1000.
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, frustum, cyl, sph, at, R, tree, hills } = api;
  const ground = tbox(1600, 1, 1600, toon("gr", { map: P.grass("tm", "#86b04f") }), [8, 8]); at(ground, 0, -0.5, 0); ground.castShadow = false;
  const padM = toon("pad", { map: P.grass("pd", "#9cc85a") }), dikeM = toon("dike", { color: "#8a6a44" });
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { const p = tbox(18, 0.1, 10, padM, [4, 4]); at(p, -60 + i * 18.5, 0.05, s > 0 ? 16 : -22 - (i % 2) * 11); }
  const rails = tbox(800, 0.12, 2.6, toon("rails", { map: P.rails() }), [2.6, 2.6]); at(rails, 0, 0.06, 4.2);
  const bed = tbox(800, 0.1, 4, toon("bed", { map: P.gravel() }), [3, 3]); at(bed, 0, 0.03, 4.2);
  // platform
  const platM = toon("plat", { color: "#c9c2b0" }), edgeM = toon("edge", { color: "#f2d24a" });
  const plat = tbox(26, 1.0, 4, platM, [2, 2]); at(plat, 0, 0.5, 0);
  const edge = tbox(26, 0.04, 0.3, edgeM, [2, 2]); at(edge, 0, 1.02, 1.8);
  const benchM = toon("bench", { map: P.wood("bn", "#9a6a3e") });
  const bench = tbox(2.2, 0.12, 0.6, benchM, [1, 1]); at(bench, 2, 1.5, -1.0);
  const bback = tbox(2.2, 0.5, 0.1, benchM, [1, 1]); at(bback, 2, 1.9, -1.3);
  for (const dx of [-0.9, 0.9]) { const l = tbox(0.1, 0.5, 0.5, toon("bl", { color: "#4a3426" }), [1, 1]); at(l, 2 + dx, 1.25, -1.0); }
  // station name board
  const board = tbox(2.6, 0.7, 0.1, toon("brd", { map: P.signTex("ks", "KISHI", "#f4f1ea", "#1f2f5a", 512, 128, "bold 80px Arial, sans-serif") }), [2.6, 0.7]); at(board, -6, 2.6, 0.2);
  for (const dx of [-1.1, 1.1]) { const pl = tbox(0.1, 1.9, 0.1, toon("bp", { color: "#3a3a3a" }), [1, 1]); at(pl, -6 + dx, 1.95, 0.2); }
  // old station building
  const oldG = new THREE.Group(); scene.add(oldG);
  const woodM = toon("sw", { map: P.wood("sw", "#8a6a48") }), roofM = toon("sr", { color: "#4a4a55" });
  const ob = tbox(9, 3.4, 5, woodM, [2, 2], oldG); ob.position.set(0, 2.7, -4.5);
  frustum([0, -4.5], [10, 6], 4.4, [0, -4.5], [10, 0.4], 6.2, roofM, [4, 4], oldG);
  const odoor = tbox(1.6, 2.2, 0.1, unlit("od", { color: "#2a1d16" }), [1, 1], oldG); odoor.position.set(1.2, 2.1, -1.98);
  const owin = tbox(2, 1.1, 0.1, toon("ow", { color: "#8fb0c8" }), [1, 1], oldG); owin.position.set(-2.2, 2.6, -1.98);
  // cat-face station building
  const catG = new THREE.Group(); scene.add(catG); catG.visible = false;
  const cwM = toon("cw", { map: P.wood("cw", "#a87a4a") }), crM = toon("cr", { color: "#3a3236" }), whiteM = toon("cwh", { color: "#fbf6ee" });
  const cb = tbox(9, 3.6, 5, cwM, [2, 2], catG); cb.position.set(0, 2.8, -4.5);
  frustum([0, -4.5], [10, 6], 4.6, [0, -4.5], [6, 4], 7.0, crM, [4, 4], catG);
  for (const s of [-1, 1]) { const ear = frustum([s * 3, -4.5], [2.6, 2.4], 6.8, [s * 3.6, -4.5], [0.1, 0.1], 9.4, crM, [2, 2], catG); }
  for (const s of [-1, 1]) {
    const eye = cyl(0.9, 0.9, 0.2, toon("eyeW", { color: "#f2d24a" }), 24, catG); eye.rotation.x = Math.PI / 2; eye.position.set(s * 2.2, 4.0, -1.9);
    const pu = cyl(0.35, 0.35, 0.22, unlit("pupil", { color: "#1a1414" }), 16, catG); pu.rotation.x = Math.PI / 2; pu.position.set(s * 2.2, 4.0, -1.86); pu.scale.x = 0.5;
    for (const k of [-1, 1]) { const w = tbox(2.0, 0.08, 0.08, whiteM, [1, 1], catG); w.position.set(s * 3.4, 2.9 + k * 0.25, -1.9); w.rotation.z = k * s * 0.12; }
  }
  const nose = tbox(0.7, 0.4, 0.12, toon("nose", { color: "#e07a8a" }), [1, 1], catG); nose.position.set(0, 3.25, -1.92);
  const cdoor = tbox(1.8, 2.0, 0.1, unlit("cd", { color: "#2a1d16" }), [1, 1], catG); cdoor.position.set(0, 2.0, -1.97);
  // train (one-car), moves along x
  const train = new THREE.Group(); scene.add(train);
  const tbody = tbox(13, 2.8, 2.6, toon("tb", { color: "#f4efe2" }), [2, 2], train); tbody.position.y = 1.9;
  const tstr = tbox(13.05, 0.5, 2.65, toon("ts", { color: "#d83a3a" }), [2, 2], train); tstr.position.y = 1.3;
  const troof = tbox(13.1, 0.3, 2.4, toon("tr", { color: "#8a8a92" }), [2, 2], train); troof.position.y = 3.45;
  for (let i = 0; i < 5; i++) { const w = tbox(1.6, 0.9, 2.7, toon("tw", { color: "#6f8fb0" }), [1, 1], train); w.position.set(-5 + i * 2.5, 2.4, 0); }
  for (const dx of [-4.5, 4.5]) for (const dz of [-1, 1]) { const wh = cyl(0.4, 0.4, 0.2, toon("twh", { color: "#2e2b2a" }), 12, train); wh.rotation.x = Math.PI / 2; wh.position.set(dx, 0.5, dz); }
  train.position.set(-200, 0, 4.2);
  // scenery
  for (let i = 0; i < 14; i++) tree(-70 + i * 11 + R() * 4, -38 - R() * 10, 1.0 + R() * 0.4);
  for (let i = 0; i < 10; i++) { const x = -60 + i * 14; if (Math.abs(x) < 22) continue; const p = cyl(0.12, 0.12, 8, toon("pole", { color: "#6a5a4a" }), 6); at(p, x, 4, 8); }
  hills(0, 0, 26, 1100);
  // ---- title stairs (z=-300) ----
  const SZ = -300, stM = toon("stair", { color: "#c9c2b0" });
  const titles = [["STATION MASTER", "#1f2f5a"], ["SUPER STATION MASTER", "#7a2e8a"], ["EXECUTIVE", "#b8322e"]];
  const wall = tbox(4, 6, 0.4, toon("swall", { map: P.panel("sw", "#f1e3c4", "#c8a24a") }), [2, 2]); at(wall, 0, 3, SZ - 0.8);
  const flo = tbox(20, 0.2, 20, toon("sfl", { map: P.parquet() }), [2, 2]); at(flo, 0, -0.1, SZ);
  titles.forEach(([t, c], i) => {
    const y = 1.0 + i * 1.4;
    const s = tbox(2.6, 0.2, 1.2, stM, [2, 2]); at(s, 0, y, SZ);
    const b = tbox(2.4, 0.5, 0.06, toon("tt" + i, { map: P.signTex("tt" + i, t, c, "#fff2b0", 768, 160, `bold ${t.length > 15 ? 60 : 84}px Arial, sans-serif`) }), [2.4, 0.5]); at(b, 0, y - 0.4, SZ + 0.6);
  });
  // ---- shrine (x=1000) ----
  const SX = 1000, redM = toon("torii", { color: "#d8402e" }), stoneM = toon("stone", { color: "#b8b2a4" });
  const sg = tbox(60, 0.1, 60, toon("sgr", { map: P.gravel() }), [3, 3]); at(sg, SX, 0.05, 0);
  for (const s of [-1, 1]) { const c = cyl(0.25, 0.3, 5, redM, 12); at(c, SX + s * 2.2, 2.5, 4); }
  const kasagi = tbox(6.4, 0.4, 0.6, redM, [2, 2]); at(kasagi, SX, 5.1, 4); const top = tbox(7.2, 0.3, 0.7, toon("tk", { color: "#2e2b2a" }), [2, 2]); at(top, SX, 5.45, 4);
  const nuki = tbox(5.2, 0.25, 0.3, redM, [2, 2]); at(nuki, SX, 4.2, 4);
  const hall = tbox(6, 3, 4, toon("hall", { map: P.wood("hl", "#9a5a3a") }), [2, 2]); at(hall, SX, 1.5 + 0.6, -5);
  const hb = tbox(7, 0.6, 5, stoneM, [2, 2]); at(hb, SX, 0.3, -5);
  frustum([SX, -5], [7.6, 5.6], 3.6, [SX, -5], [5, 0.4], 6, toon("hr", { color: "#3f4a3a" }), [4, 4]);
  const ped = tbox(1.2, 1.0, 1.2, stoneM, [1, 1]); at(ped, SX, 0.5, -1.8);
  for (const s of [-1, 1]) { const l = cyl(0.3, 0.4, 1.4, stoneM, 8); at(l, SX + s * 2.6, 0.7, -0.6); const lt = tbox(0.8, 0.6, 0.8, toon("lan", { color: "#fff2c0", emissive: 0x504020 }), [1, 1]); at(lt, SX + s * 2.6, 1.7, -0.6); const lr = frustum([SX + s * 2.6, -0.6], [1.1, 1.1], 2.0, [SX + s * 2.6, -0.6], [0.1, 0.1], 2.5, stoneM, [1, 1]); }
  for (let i = 0; i < 10; i++) tree(SX - 16 + i * 3.5, -12 - (i % 3) * 3, 1.3);
  return {
    update(st) {
      oldG.visible = !st.catStation; catG.visible = !!st.catStation;
      train.position.x = st.trainX ?? -200;
    },
  };
}
