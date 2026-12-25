// She Watered Her Strawberries in a Freeze — 1614 frames (53.8 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
import { camFromKeys, ss, easeOut, easeIn, clamp, lerp, idle, blinkAt, q, walk } from "/engine3d/motion.js";
import * as K from "./props.js";
import { MX, KX, SPR, BLANKETS, CLOCK } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1614;
const S = (id, a, b, set = "field", light = "frostnight", sunAt = [-4, 0, -6], shadowR = 26) => ({ id, a, b, set, light, sunAt, shadowR });
const SM = (id, a, b, light = "frostnight") => S(id, a, b, "macro", light, [MX, 0, 0], 8);
export const SHOTS = [S("A", 0, 75), S("A2", 76, 121), S("B", 122, 148), S("C1", 149, 197, "field", "frostnight", [6, 0, 0]), S("C2", 198, 241, "field", "frostnight", [5, 0, 2]),
  S("D1", 242, 307, "field", "frostnight", [0, 0, -2]), S("D2", 308, 337, "field", "frostnight", [0.5, 0, -1.5]), SM("E1", 338, 399), S("E2", 400, 452),
  S("F1", 453, 494, "field", "frostnight", [5, 0, 3]), S("F2", 495, 541, "field", "frostnight", [12, 0, -9]), S("G1", 542, 569, "field", "frostnight", [-5, 0, -6]), S("G2", 570, 617, "field", "frostnight", [-4, 0, -4]),
  S("G3", 618, 663, "field", "frostnight", [-6, 0, -6]), S("H1", 664, 688, "field", "frostnight", [0, 0, -5]), S("H1b", 689, 723, "field", "frostnight", [6, 0, 0]), S("H2", 724, 773, "field", "frostnight", [2, 0, 3]),
  S("H3", 774, 799, "field", "frostnight", [6, 0, 0]), S("H4", 800, 838, "field", "frostnight", [3, 0, -4]), S("I", 839, 868, "field", "frostnight", [-5, 0, -5]), S("J", 869, 944, "kit", "interior", [KX, 0, 0], 6),
  SM("K1", 945, 993), SM("K2", 994, 1089), S("L1", 1090, 1149, "field", "frostnight", [-7, 0, -12]), SM("L2", 1150, 1230), S("M1", 1231, 1275, "field", "frostdawn", [-5, 0, -8]), SM("M2", 1276, 1324, "frostdawn"),
  S("M3", 1325, 1378, "field", "frostdawn", [-7, 0, -8]), S("N", 1379, 1433, "field", "frostdawn", [4, 0, 2]), S("O", 1434, 1523, "field", "frostdawn", [1, 0, 2]), S("P1", 1524, 1566, "field", "frostdawn", [0.6, 0, 2]),
  S("P2", 1567, 1613, "field", "frostdawn", [0, 0, 1.6])];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 6) return k * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(fl(f, 338, 0.5), fl(f, 1231, 0.85), fl(f, 869, 0.35));
const KICKS = [{ f: 2, a: 0.25 }, { f: 735, a: 0.35 }, { f: 802, a: 0.45 }, { f: 600, a: 0.25 }, { f: 1300, a: 0.3 }];

// ---------- world state ----------
const launch = (i) => (i === 0 ? 735 : i <= 10 ? 776 + 2 * (i - 1) : 802 + (i - 11));
const blPose = (i, f) => { const [x, z] = BLANKETS[i], L = launch(i);
  if (f < 689) return null;
  if (f < L) { const w = Math.min(1, (f - 689) / 20); return [x, 0.04 * w * Math.abs(Math.sin(f * 0.7 + i)), z, 0.06 * w * Math.sin(f * 0.55 + i), 0, 0.05 * w * Math.sin(f * 0.43 + i * 2), 1 + 0.1 * w * Math.sin(f * 0.8 + i)]; }
  const t = (f - L) / 30; if (t > 6 || f >= 839) return [x, -50, z, 0, 0, 0, 1, false];
  return [x - 0.9 * t + 0.4 * Math.sin(t * 3 + i), 0.5 + 2.4 * t + 1.1 * t * t, z - 5 * t - 0.9 * t * t, 1.2 * t + i, 0.6 * t, 0.9 * t * (i % 2 ? 1 : -1), Math.max(0.12, 1 - 1.6 * t)]; };
const clockAt = (f) => (f < 338 ? 22.4 + f * 0.002 : f < 664 ? 23.95 + (f - 338) * 0.0003 : f < 1231 ? 3.0 + (f - 664) * 0.0004 : 6.6);
export const worldAt = (f) => {
  const sh = shotAt(f), s = sh.id, st = { clockH: clockAt(f), snow: sh.set === "field" && sh.light === "frostnight", winOn: f < 526 };
  st.ice = f < 338 ? 0.45 : f < 1276 ? Math.min(1, 0.45 + 0.55 * ss((f - 338) / 60)) : 1 - ss((f - 1284) / 50);
  st.mush = f >= 1231 ? 1 : 0;
  st.wind = f < 664 ? 0 : f < 689 ? 0.35 : f < 1231 ? (f < 839 ? 1 : 0.6) : 0;
  st.bl = BLANKETS.map((_, i) => (f >= 839 ? [0, -50, 0, 0, 0, 0, 1, false] : blPose(i, f)));
  st.sprOn = f >= 1325 ? 0 : 1;
  st.stallI = 1; st.sprStall = s === "G2" ? (f < 603 ? 1 : 0) : 0;
  if (s === "A") st.a0 = Math.PI * 0.8 + f * 0.004;
  if (s === "A") { st.jet = { o: [-2.78, 1.3, 1.65], d: [-0.55, 0.32, -0.45] }; st.dropSize = 0.13; }
  if (s === "A2" || s === "B") st.jet = { o: [-1.95, 1.32, 0.5], d: [0.8, 0.22, -0.3] };
  if (s === "D1") st.jet = { o: [-2.0, 1.32, -4.5], d: [0.8, 0.25, -0.2] };
  if (s === "L1" || s === "I") st.dropSize = 0.14;
  if (s === "M1") st.lampsOn = false;
  if (f >= 1231) st.lampsOn = false;
  st.snowSize = s === "H1b" || s === "H3" || s === "H4" ? 0.09 : 0.07;
  st.snowC = camAt(f).look;
  // macro
  const m = { ice: 1, split: 0 };
  if (s === "E1") m.ice = 0.3 + 0.7 * ss((f - 356) / 40);
  if (s === "K2") m.glow = 1.5 * ss((f - 1000) / 60);
  if (s === "L2") { m.igloo = true; m.glow = 2.6; }
  if (s === "M2") { m.dawn = true; m.split = ss((f - 1286) / 32); m.ice = 1 - 0.3 * m.split; }
  st.macro = m;
  st.cube = s === "J" ? ss((f - 875) / 66) : 0;
  return st;
};

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const HP = [-2.35, 0, 0.5];
const CAMS = {
  A: [C(0, [-3.2, 0.95, 6.9], [-3.35, 1.3, 0], 50, -3), C(75, [-3.2, 1.0, 6.3], [-3.35, 1.35, 0], 48, -1, ss)],
  A2: [C(76, [-1.3, 1.6, 3.9], [-2.3, 1.45, 0.5], 38, 2), C(121, [-1.4, 1.6, 3.5], [-2.3, 1.48, 0.5], 38, 0, ss)],
  B: [C(122, [-1.95, 1.0, 3.0], [-2.35, 1.55, 0.5], 42, -3), C(148, [-1.95, 1.05, 2.75], [-2.35, 1.6, 0.5], 42, -4, ss)],
  C1: [C(149, [7.6, 3.6, 13], [6, 0.4, -1.5], 46, 0), C(197, [6.8, 3.0, 11.8], [5.8, 0.6, -1.5], 46, 1, ss)],
  C2: [C(198, [4.2, 1.4, 5.3], [5.35, 1.0, 2.0], 40, 2), C(241, [4.35, 1.35, 4.9], [5.35, 1.0, 2.0], 40, 3, ss)],
  D1: [C(242, [1.35, 1.6, 3.2], [-0.15, 1.25, -3.4], 44, 0), C(307, [1.25, 1.6, 2.8], [-0.15, 1.25, -3.4], 44, -1, ss)],
  D2: [C(308, [1.35, 1.72, 1.5], [0.75, 1.6, -1.2], 36, 3), C(337, [1.3, 1.72, 1.25], [0.75, 1.62, -1.2], 36, 5, ss)],
  E1: [C(338, [MX + 0.9, 1.9, 6.4], [MX + 0.0, 1.3, 0.9], 38, 0), C(399, [MX + 0.7, 1.75, 5.4], [MX + 0.05, 1.25, 0.9], 38, 2, ss)],
  E2: [C(400, [-5.5, 2.2, 10.5], [-7, 0.3, -8], 50, 0), C(452, [-6.2, 9.5, 9.5], [-7.2, 0, -11], 52, -2, ss)],
  F1: [C(453, [7.2, 1.5, 10.5], [5.6, 0.7, 3.5], 44, 0), C(494, [6.9, 1.4, 9.8], [5.6, 0.7, 3.5], 44, 1, ss)],
  F2: [C(495, [8.4, 2.0, 7.5], [12.4, 2.6, -11], 40, 0), C(541, [8.6, 2.2, 6.4], [12.4, 2.8, -11], 40, -1, ss)],
  G1: [C(542, [-4.8, 1.62, -2.6], [-5.35, 1.5, -6], 38, -2), C(569, [-4.85, 1.62, -2.9], [-5.35, 1.52, -6], 38, -3, ss)],
  G2: [C(570, [-3.35, 1.05, -2.3], [-3.9, 1.62, -4.2], 40, 0), C(617, [-3.35, 1.05, -2.55], [-3.9, 1.62, -4.2], 40, 2, ss)],
  G3: [C(618, [-5.9, 0.75, 5.5], [-6.6, 1.3, -10], 50, 0), C(663, [-5.9, 0.8, 4.6], [-6.6, 1.35, -10], 50, -1, ss)],
  H1: [C(664, [CLOCK[0] + 0.25, CLOCK[1] - 0.05, CLOCK[2] + 1.5], CLOCK, 36, 0), C(688, [CLOCK[0] + 0.2, CLOCK[1] - 0.05, CLOCK[2] + 1.25], CLOCK, 36, 4, ss)],
  H1b: [C(689, [6.5, 2.6, 11.5], [5.5, 0.7, -2], 46, 0), C(723, [6.3, 2.4, 10.8], [5.5, 0.8, -2], 46, -3, ss)],
  H2: [C(724, [3.9, 1.15, 9.6], [2.1, 1.3, 4.2], 46, 0), C(773, [3.7, 1.0, 9.6], [1.4, 4.0, -1], 50, -3, easeOut)],
  H3: [C(774, [8.2, 2.4, 12.5], [6, 1.6, 0], 48, 2), C(799, [8.0, 2.2, 12.2], [6, 2.6, -1], 48, -2, ss)],
  H4: [C(800, [4.5, 0.6, 9.5], [2.5, 10, -28], 62, -4), C(838, [4.5, 0.6, 9.3], [2.0, 13, -30], 62, 3, ss)],
  I: [C(839, [1.4, 1.3, 4.5], [4, 1.8, -5], 46, 0), C(852, [-1.4, 0.75, 4.0], [-6.5, 0.6, -6], 46, -3, easeOut), C(868, [-1.6, 0.7, 3.6], [-6.5, 0.55, -6], 46, -2, ss)],
  J: [C(869, [KX + 0.9, 1.62, 1.35], [KX + 0.25, 1.25, -0.4], 32, 0), C(944, [KX + 0.75, 1.55, 1.0], [KX + 0.25, 1.27, -0.4], 32, 2, ss)],
  K1: [C(945, [MX + 1.1, 1.9, 5.2], [MX + 0.1, 1.3, 0.9], 36, -2), C(993, [MX + 1.0, 1.85, 4.7], [MX + 0.1, 1.3, 0.9], 36, 0, ss)],
  K2: [C(994, [MX - 0.6, 1.9, 4.9], [MX + 0.1, 1.2, 0.9], 40, 0), C(1089, [MX - 0.3, 1.6, 3.6], [MX + 0.15, 1.2, 0.9], 38, 3, ss)],
  L1: [C(1090, [-1.4, 0.7, -8.5], [-10, 1.1, -14], 52, 0), C(1149, [-1.8, 1.0, -9.6], [-10, 1.1, -14.5], 52, -2, ss)],
  L2: [C(1150, [MX + 0.9, 1.7, 6.6], [MX + 0.15, 1.3, 0.9], 38, 0), C(1230, [MX + 0.7, 1.6, 5.4], [MX + 0.15, 1.3, 0.9], 38, -2, ss)],
  M1: [C(1231, [-3.2, 1.3, 9.5], [-4.5, 2.6, -30], 50, 0), C(1275, [-3.4, 1.8, 8.8], [-4.5, 2.4, -30], 50, 1, ss)],
  M2: [C(1276, [MX + 0.4, 1.4, 4.4], [MX + 0.15, 1.1, 0.9], 36, 0), C(1324, [MX + 0.3, 1.3, 4.0], [MX + 0.15, 1.0, 0.9], 36, -2, ss)],
  M3: [C(1325, [-6.5, 2.4, 6.5], [-7, 0.2, -8], 48, 0), C(1378, [-6.8, 7.5, 5.5], [-7, 0, -12], 50, -1, ss)],
  N: [C(1379, [3.5, 1.35, 6.8], [4.7, 0.2, 2.0], 42, 0), C(1433, [3.6, 1.2, 6.2], [4.7, 0.2, 2.0], 42, 2, ss)],
  O: [C(1434, [2.6, 1.6, 9.0], [0.6, 1.2, 1.5], 44, 0), C(1523, [2.2, 1.6, 7.6], [0.3, 1.25, 1.5], 44, -1, ss)],
  P1: [C(1524, [1.5, 1.62, 4.9], [0.62, 1.5, 2.0], 36, 0), C(1566, [1.45, 1.62, 4.6], [0.62, 1.52, 2.0], 36, 2, ss)],
  P2: [C(1567, [0.05, 1.55, 5.55], [0.05, 1.3, 2.5], 44, 0), C(1613, [0.05, 1.55, 5.15], [0.05, 1.32, 2.5], 44, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [5.5, 0], A2: [3.5, 10], B: [2.5, 10], C1: [0, 0], C2: [3.4, 9], D1: [3.0, 9], D2: [2.7, 12], E1: [5.2, 11], E2: [0, 0], F1: [0, 0], F2: [0, 0], G1: [3.4, 11], G2: [2.6, 9],
  G3: [0, 0], H1: [1.4, 12], H1b: [0, 0], H2: [0, 0], H3: [0, 0], H4: [0, 0], I: [0, 0], J: [2.0, 10], K1: [4.3, 12], K2: [3.6, 10], L1: [0, 0], L2: [5.4, 10], M1: [0, 0], M2: [3.4, 11], M3: [0, 0],
  N: [5.0, 6], O: [0, 0], P1: [3.0, 11], P2: [2.9, 9] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.hk || ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.02, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.beanie, ...o });
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), ...o });
const breath = (out, f, pos, every = 40, seed = 0) => { const t = ((f + seed) % every) / 16; if (t < 1) out.push(fx("br" + seed, "br" + q(t, 0.1), K.breath(t), [pos[0] + 0.28 + 0.2 * t, pos[1] - 0.12 + 0.08 * t, pos[2] + 0.1], 0.32, 360, 300)); };
const dropFall = (out, id, f, f0, top, at, h = 0.22) => { const t = (f - f0) / 14; if (t < 0 || t > 1) return; out.push(fx(id, "drop", K.drop(), [at[0], lerp(top, at[1], easeIn(t)), at[2]], h, 200, 260)); };
const waves = (out, id, f, f0, c, n = 3, rad = 0.75, h = 0.5) => { const t = (f - f0) / 26; if (t < 0 || t > 1) return;
  for (let i = 0; i < n; i++) { const a = -0.9 + i * (1.8 / Math.max(1, n - 1)), r = rad + 0.55 * t;
    out.push(fx(id + i, "hw" + q(t, 0.1), K.heat(t), [c[0] + Math.sin(a) * r, c[1] + Math.cos(a) * r * 0.9 - 0.2, c[2] + 0.35], h * (1 - 0.3 * t), 200, 420, { roll: -a })); } };
const HC = [MX + 0.15, 1.0, 0.9]; // hero berry centre (macro)
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { out.push(her(f, [-2.35, 0, 1.6], { expr: "stern", look: -0.5, armL: "out", heldL: K.hoseL, hk: "hoseL" })); }
  if (s === "A2" || s === "B") { const B = s === "B";
    out.push(her(f, HP, { expr: B ? (f < 130 ? "neutral" : "grin") : "stern", look: B ? 0 : 0.5, headTilt: B ? -4 : 0, armR: "out", heldR: K.hose, hk: "hose" })); breath(out, f, [HP[0] - 0.02, 1.62, HP[2]], 34); }
  if (s === "C1" || s === "C2") { const tuck = Math.sin(f * 0.18) > 0;
    out.push(him(f, [5.35, 0, 2.0], { expr: "smile_closed", look: 0.5, headTilt: 6, armR: tuck ? "out" : "hold", armL: tuck ? "hold" : "out" }));
    if (s === "C2") breath(out, f, [5.3, 1.62, 2.0], 44, 5); }
  if (s === "D1" || s === "D2") { const D2 = s === "D2";
    out.push(him(f, [0.75, 0, -1.2], { expr: D2 ? "laugh" : f < 262 ? "grin" : "laugh", look: -0.5, armL: "hip", armR: D2 ? "raise" : f > 270 ? "out" : "hip", headTilt: D2 ? 8 * Math.sin(f * 0.5) : 0 }));
    if (!D2) out.push(her(f, [-2.0, 0, -4.5], { expr: "stern", look: -0.5, armL: "out", heldL: K.hoseL, hk: "hoseL" })); }
  if (s === "E1") { dropFall(out, "d1", f, 344, 4.0, [HC[0], HC[1] + 0.95, HC[2] + 0.2]); dropFall(out, "d2", f, 366, 4.0, [HC[0] - 0.35, HC[1] + 0.75, HC[2] + 0.3]); dropFall(out, "d3", f, 384, 4.0, [HC[0] + 0.3, HC[1] + 0.8, HC[2] + 0.3]);
    for (const [ff, dx] of [[358, 0], [380, -0.35], [398, 0.3]]) if (f >= ff && f < ff + 8) out.push(fx("sp" + dx, "sp", K.sparkle("#eaf8ff"), [HC[0] + dx, HC[1] + 0.8, HC[2] + 0.5], 0.4 * (1 - (f - ff) / 8), 400, 400)); }
  if (s === "E2") for (let i = 0; i < 14; i++) { const ph = (f * 0.09 + i * 1.7) % 3; if (ph < 1) { const x = -2 - ((i * 2.3) % 11), z = 2 - ((i * 5.7) % 22);
    out.push(fx("tw" + i, "tw", K.sparkle("#ffffff"), [x, 0.45, z], 0.45 * Math.sin(ph * Math.PI), 400, 400)); } }
  if (s === "F1") out.push(him(f, [3.85, 0, 5.8], { expr: f < 478 ? "smile_closed" : "relief_open", look: 0.25, armL: f > 478 ? "up" : "hip", armR: f > 478 ? "up" : "hold", headTilt: f > 478 ? -6 : 0 }));
  if (s === "F2") { const t = clamp((f - 495) / 30), p = [lerp(11.2, 12.4, t), 0, lerp(-5.5, -8.0, t)];
    if (f < 525) out.push(him(f, p, { mode: "stroll", phase: walk(f, 495, 1, 1.8).phase, expr: "smile_closed", look: 0 }));
    if (f >= 528) for (let i = 0; i < 3; i++) { const t2 = ((f - 528) / 30 + i * 0.33) % 1; out.push(fx("z" + i, "zz", K.zzz(), [14.6 + 0.6 * t2, 2.8 + 1.8 * t2, -8.1], 0.5 + 0.3 * t2, 260, 260)); } }
  if (s === "G1") { out.push(her(f, [-5.35, 0, -6], { expr: "stern", look: 0.25, armL: "hold", heldL: K.mug, armR: "hold", heldR: K.torch(true), hk: "mt" })); breath(out, f, [-5.45, 1.62, -6], 30, 3);
    const t = (f % 30) / 30; out.push(fx("stm", "stm" + q(t, 0.1), K.steam(t), [-5.6, 1.35 + 0.25 * t, -5.85], 0.25, 600, 450)); }
  if (s === "G2") { const knock = f >= 594 && f < 606;
    out.push(her(f, [-4.95, 0, -6.2], { expr: f < 603 ? "stern" : "relief", look: 0.5, armR: knock ? "raise" : "hold", heldR: K.torch(true), hk: "t" }));
    if (f >= 603 && f < 615) out.push(fx("kb", "kb" + q((f - 603) / 12, 0.1), K.burst((f - 603) / 12, "#eaf8ff"), [SPR[1][0], 1.05, SPR[1][1] + 0.15], 0.7, 500, 500)); }
  if (s === "G3") { const t = clamp((f - 618) / 45); out.push(her(f, [-5.35, 0, lerp(-8.5, -6.0, t)], { mode: "stroll", phase: walk(f, 618, 1, 1.7).phase, expr: "stern", armR: "hold", heldR: K.torch(true), hk: "t" })); }
  if (s === "N") { const t = clamp((f - 1398) / 10); if (f >= 1398) out.push(fx("spl", "spl", K.splat(), [4.6 + 0.26, lerp(0.6, 0.27, easeIn(t)), 1.95], 0.12 + 0.08 * Math.min(1, t * 2), 400, 240));
    if (f >= 1408 && f < 1420) out.push(fx("pf", "pf" + q((f - 1408) / 12, 0.12), K.puff((f - 1408) / 12), [4.86, 0.3, 2.0], 0.35, 500, 500)); }
  if (s === "O") { const t = clamp((f - 1434) / 70), shiver = 1.5 * Math.sin(f * 1.7);
    out.push(him(f, [lerp(4.2, 0.62, t), 0, lerp(5.2, 2.0, t)], { mode: t < 1 ? "stroll" : "stand", phase: walk(f, 1434, 1, 1.6).phase, expr: "pained", look: -0.5, tilt: shiver, after: K.wrap, hk: "w" }));
    out.push(her(f, [-0.75, 0, 1.0], { expr: f < 1490 ? "neutral" : "smile", look: 0.5, armL: "hold", heldL: K.mug, hk: "m" })); }
  if (s === "P1") { out.push(him(f, [0.62, 0, 2.0], { expr: "nervous", look: -0.5, tilt: 1.5 * Math.sin(f * 1.7), headTilt: -4, after: K.wrap, hk: "w" })); breath(out, f, [0.5, 1.62, 2.0], 28, 2); }
  if (s === "P2") { const out2 = f > 1572;
    out.push(him(f, [0.5, 0, 2.6], { expr: f < 1590 ? "nervous" : "smile", look: -0.5, tilt: 1.2 * Math.sin(f * 1.7), armR: out2 ? "out" : undefined, heldR: out2 ? K.coins : undefined, after: K.wrap, hk: "wc" + out2 }));
    out.push(her(f, [-0.5, 0, 2.4], { expr: f < 1596 ? "smile" : "grin", look: 0.5, armL: "hold", heldL: K.mug, hk: "m" })); }
  if (s === "J") { const t = (f - 869) / 75; for (let i = 0; i < 3; i++) { const ph = (t * 2.2 + i * 0.33) % 1, a = -1.2 + i * 1.2;
    const dx = Math.sin(a) * (0.34 - 0.16 * ph), dy = -0.26 + 0.12 * ph; out.push(fx("ka" + i, "ka", K.heat(0, "#ff8a2a"), [KX + 0.25 + dx, 1.36 + dy - 0.07, -0.4 + 0.24], 0.14, 200, 420, { roll: Math.atan2(dx, -dy) })); } }
  if (s === "K1") { dropFall(out, "d1", f, 945, 4.0, [HC[0] + 0.1, HC[1] + 0.95, HC[2] + 0.25]); waves(out, "w1", f, 960, [HC[0], HC[1] + 0.2, HC[2]], 3, 0.8, 0.45); }
  if (s === "K2") for (let k = 0; k < 7; k++) { const f0 = 996 + k * 13, dx = [0, -0.35, 0.3, -0.15, 0.4, -0.4, 0.1][k];
    dropFall(out, "d" + (k % 3), f, f0, 4.2, [HC[0] + dx, HC[1] + 0.85, HC[2] + 0.3]); waves(out, "w" + (k % 2), f, f0 + 14, [HC[0] + dx * 0.5, HC[1] + 0.25, HC[2]], 2, 0.75, 0.38); }
  if (s === "L2") { dropFall(out, "d1", f, 1160, 4.6, [HC[0], HC[1] + 1.65, HC[2] + 0.2]); dropFall(out, "d2", f, 1185, 4.6, [HC[0] - 0.3, HC[1] + 1.55, HC[2] + 0.3]); dropFall(out, "d3", f, 1208, 4.6, [HC[0] + 0.3, HC[1] + 1.55, HC[2] + 0.3]); }
  return out;
};
const END = FRAMES - 24;
const INSERT = ["H1", "J"];
export const hudAt = (f) => {
  const id = shotAt(f).id, out = [...capAt(f, INSERT.includes(id) ? { y: 1500 } : {})];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
