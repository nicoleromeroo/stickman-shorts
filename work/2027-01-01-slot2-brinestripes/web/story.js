// He Sprayed Salt on a Road With No Snow — 1587 frames (52.9 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// A road-crew driver sprays brine on a dry mountain highway under a cloudless sky; his tanker leaves thin wet lines. At the depot the
// plow driver laughs: "Did the snow call in sick?" Her lane gets nothing, costs nothing, her coffee is hot. His lines dry into white
// stripes. Eight hours later: snow, midnight 10 cm, 3 AM cars pack her snow onto the road. Baking-tray grease comparison, cutaway of the
// layers. His plow peels the snow off in one long sheet: black road. Her plow rides over the packed snow. Sunrise: his lane bare, hers
// white. "The snow didn't call in sick. It just couldn't stick."
import { camFromKeys, ss, easeOut, clamp, lerp, idle, blinkAt, q, ramp } from "/engine3d/motion.js";
import * as K from "./props.js";
import { HXL, RXL, BAR, NOZ, Z0, ZEND, KX, CX } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1587;
const S = (id, a, b, set, light, shadowR = 30) => ({ id, a, b, set, light, shadowR });
export const SHOTS = [
  S("A1", 0, 43, "road", "clearwinter", 24), S("A2", 44, 71, "road", "clearwinter", 10), S("B", 72, 111, "road", "clearwinter", 60), S("C", 112, 168, "road", "clearwinter", 16),
  S("D1", 169, 209, "road", "clearwinter", 120), S("D2", 210, 246, "road", "clearwinter", 24), S("E", 247, 299, "road", "clearwinter", 40),
  S("F1", 300, 325, "road", "clearwinter", 80), S("F2", 326, 365, "road", "clearwinter", 14), S("G", 366, 411, "road", "clearwinter", 12),
  S("H1", 412, 450, "road", "clearwinter", 60), S("H2", 451, 498, "road", "clearwinter", 16), S("H3", 499, 539, "road", "clearwinter", 8),
  S("I1", 540, 571, "road", "clearwinter", 16), S("I2", 572, 608, "road", "clearwinter", 80),
  S("J1", 609, 638, "road", "sodium", 40), S("J2", 639, 674, "road", "sodium", 12), S("K1", 675, 696, "road", "sodium", 60), S("K2", 697, 732, "road", "sodium", 8), S("K3", 733, 774, "road", "sodium", 60),
  S("L1", 775, 804, "road", "sodium", 40), S("L2", 805, 840, "road", "sodium", 16), S("L3", 841, 867, "road", "sodium", 8),
  S("M1", 868, 919, "kitchen", "homewarm", 8), S("M2", 920, 980, "kitchen", "homewarm", 8), S("M3", 981, 1028, "kitchen", "homewarm", 8),
  S("N1", 1029, 1069, "cut", "interior", 12), S("N2", 1070, 1114, "cut", "interior", 12), S("N3", 1115, 1149, "cut", "interior", 12),
  S("O1", 1150, 1188, "road", "sodium", 16), S("O2", 1189, 1224, "road", "sodium", 14), S("O3", 1225, 1267, "road", "sodium", 30), S("O4", 1268, 1309, "road", "sodium", 12),
  S("P1", 1310, 1344, "road", "sodium", 16), S("P2", 1345, 1386, "road", "sodium", 12),
  S("Q1", 1387, 1414, "road", "frostdawn", 80), S("Q2", 1415, 1453, "road", "frostdawn", 20), S("Q3", 1454, 1494, "road", "frostdawn", 14),
  S("R1", 1495, 1549, "road", "frostdawn", 16), S("R2", 1550, 1587, "road", "frostdawn", 10),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const FL = [609, 775, 1387];
export const flashAt = (f) => Math.max(0, ...FL.map((F) => (f >= F && f < F + 6 ? 0.85 * (1 - (f - F) / 6) : 0)));
const KICKS = [{ f: 1192, a: 0.35 }, { f: 1270, a: 0.2 }, { f: 1320, a: 0.25 }];

// ---------- movers ----------
export const TZ = (f) => 30 - 0.14 * f;                    // tanker front
const HPZ = (f) => 30 - 0.2 * (f - 1150);                   // his plow front (drives -z)
const RPZ = (f) => -20 + 0.2 * (f - 1310);                  // her plow front (drives +z)
const CAR0 = (f) => -25 + 0.9 * (f - 805);                  // cars on her carriageway (drive +z)
const snowAt = (f) => (f < 655 ? 0 : f < 733 ? ss((f - 655) / 78) : 1);
export const worldAt = (f) => {
  const night = f >= 609 && f < 1387 ? 1 : 0, sn = snowAt(f);
  const st = { night, lampOn: f >= 609 && f < 621 ? [0,0,1,0,0,1,1,0,1,1,1,1][f - 609] : night, snow: sn, dry: f < 540 ? 0 : f < 1150 ? ramp(f, 540, 600) : 0.22 };
  if (f < 609) { st.tanker = { z: TZ(f) }; st.barZ = TZ(f) + BAR; } else st.barZ = ZEND;
  if (f >= 1150 && f < 1310) { st.hisPlow = { x: HXL, z: HPZ(f) }; st.hisPlowZ = HPZ(f) - 1.7; st.peel = true; }
  else if (f >= 1310) { st.hisPlowZ = Z0; st.hisBare = true; }
  if (f >= 1310 && f < 1387) { const h = 0.12; st.herPlow = { x: RXL, y: h * 0.8, z: RPZ(f), yaw: Math.PI, blade: 0.1 + 0.08 * Math.abs(Math.sin(f * 0.5)), pitch: 0.012 * Math.sin(f * 0.6) }; }
  if (f >= 775 && f < 868) { st.cars = [{ x: RXL, z: CAR0(f) }, { x: RXL, z: CAR0(f) - 38 }]; st.trackZ = CAR0(f); }
  st.packed = f >= 841;
  // kitchen
  st.grease = ramp(f, 872, 916); st.cake = f < 925 ? 0 : ramp(f, 925, 968); st.baked = f >= 981;
  if (f >= 990) { st.trayTip = 0.42 * ramp(f, 990, 1004); st.cakeOut = ramp(f, 996, 1018); }
  // cutaway
  st.scraperX = lerp(-6, -3.75, ramp(f, 1112, 1128)); st.cutLift = 0.22 * ramp(f, 1122, 1134); st.cutSlide = 1.9 * ramp(f, 1130, 1149, easeOut); st.cutTilt = 0.06 * ramp(f, 1130, 1146);
  return st;
};

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const bz = (f) => TZ(f) + BAR;
const CAMS = {
  A1: (f) => [C(0, [HXL - 1.9, 0.42, bz(0) + 2.7], [HXL + 0.3, 1.25, bz(0) - 4], 74, -4), C(43, [HXL - 1.8, 0.45, bz(43) + 2.4], [HXL + 0.3, 1.3, bz(43) - 4], 72, -2, ss)],
  A2: (f) => [C(44, [HXL + 2.4, 0.35, bz(44) + 2.4], [HXL - 0.4, 0.3, bz(44) - 0.2], 46, 2), C(71, [HXL + 2.2, 0.33, bz(71) + 2.1], [HXL - 0.4, 0.3, bz(71) - 0.2], 42, 0, ss)],
  B: (f) => [C(72, [HXL + 2.5, 2.5, bz(72) + 9], [HXL, 2.0, bz(72) - 6], 54, 0), C(111, [HXL + 9, 24, bz(111) + 26], [HXL, 14, bz(111) - 90], 56, 2, ss)],
  C: (f) => [C(112, [HXL - 4.4, 2.2, TZ(112) - 1.5], [HXL - 1.4, 2.6, TZ(112) + 2.4], 44, 0), C(168, [HXL - 4.2, 2.1, TZ(168) - 1.4], [HXL - 1.4, 2.7, TZ(168) + 2.4], 40, -3, ss)],
  D1: (f) => [C(169, [HXL + 34, 55, TZ(169) + 80], [HXL, 0, TZ(169) - 40], 46, 0), C(209, [HXL + 26, 50, TZ(209) + 70], [HXL, 0, TZ(209) - 40], 46, 2, ss)],
  D2: (f) => [C(210, [HXL - 13, 2.4, TZ(210) + 1], [HXL, 1.5, TZ(210) + 5.5], 46, 0), C(246, [HXL - 12.4, 2.2, TZ(246) + 7], [HXL, 1.5, TZ(246) + 5.5], 44, 2, ss)],
  E: (f) => [C(247, [HXL - 0.2, 0.22, TZ(247) + 30], [HXL, 0.7, TZ(247)], 44, 0), C(299, [HXL - 0.15, 0.2, TZ(247) + 29], [HXL, 0.8, TZ(299)], 40, 2, ss)],
  F1: (f) => [C(300, [13.2, 2.0, -40.5], [24, 3.0, -64], 54, 0), C(325, [13.6, 1.9, -41.6], [24, 3.0, -64], 52, -1, ss)],
  F2: (f) => [C(326, [13.4, 1.65, -44.4], [17.2, 1.55, -48.2], 40, 0), C(365, [13.7, 1.62, -44.8], [17.2, 1.6, -48.2], 36, 2, ss)],
  G: (f) => [C(366, [15.0, 1.75, -45.6], [17.2, 1.7, -48.2], 36, 0), C(411, [15.3, 1.7, -46.0], [17.2, 1.8, -48.2], 32, -4, ss)],
  H1: (f) => [C(412, [2.5, 13, 8], [0.2, 0, -26], 50, 0), C(450, [2.0, 12, 4], [0.2, 0, -30], 50, 0, ss)],
  H2: (f) => [C(451, [16.4, 1.5, -47.6], [19.0, 1.35, -50.9], 44, 0), C(498, [16.7, 1.45, -48.0], [19.0, 1.35, -50.9], 40, 2, ss)],
  H3: (f) => [C(499, [17.7, 1.35, -49.2], [19.0, 1.62, -50.9], 34, 0), C(539, [17.85, 1.33, -49.4], [19.0, 1.64, -50.9], 30, -2, ss)],
  I1: (f) => [C(540, [HXL - 1.2, 0.55, 30], [HXL - 0.2, 0.0, 22], 44, 0), C(571, [HXL - 1.0, 0.5, 29.4], [HXL - 0.2, 0.0, 21], 40, 2, ss)],
  I2: (f) => [C(572, [HXL + 1.5, 9, 60], [HXL, 0, 10], 48, 0), C(608, [HXL + 1.0, 18, 64], [HXL, 0, -20], 50, -2, ss)],
  J1: (f) => [C(609, [HXL + 1.3, 0.7, 24], [HXL - 0.6, 4.2, 2], 50, 0), C(638, [HXL + 1.1, 0.6, 21.5], [HXL - 0.4, 3.2, 0], 46, 2, ss)],
  J2: (f) => [C(639, [HXL - 0.9, 0.55, 23], [HXL - 0.1, 0.0, 17], 44, 0), C(674, [HXL - 0.8, 0.5, 22.6], [HXL - 0.1, 0.0, 16.5], 40, -2, ss)],
  K1: (f) => [C(675, [11, 6.5, 34], [0, 1, -14], 50, 0), C(696, [10.5, 6.2, 32], [0, 1, -14], 50, 1, ss)],
  K2: (f) => [C(697, [6.5, 0.45, 7.3], [5.4, 0.25, 6], 36, 0), C(732, [6.35, 0.42, 7.15], [5.4, 0.25, 6], 32, 2, ss)],
  K3: (f) => [C(733, [0, 9, 26], [0, 0, -8], 52, 0), C(774, [0, 20, 34], [0, 0, -24], 52, 0, ss)],
  L1: (f) => [C(775, [RXL + 2.3, 0.7, -16], [RXL - 0.2, 0.9, -50], 44, 0), C(804, [RXL + 2.5, 0.65, -17], [RXL - 0.6, 0.8, -26], 50, 3, ss)],
  L2: (f) => [C(805, [RXL + 2.6, 0.38, 6], [RXL + 0.8, 0.3, -2], 50, 0), C(840, [RXL + 2.8, 0.38, 5.4], [RXL + 0.8, 0.3, 3], 50, -3, ss)],
  L3: (f) => [C(841, [RXL + 0.9, 0.42, 10], [RXL + 0.7, 0.2, -6], 44, 0), C(867, [RXL + 0.9, 0.4, 9.2], [RXL + 0.7, 0.2, -6], 40, 2, ss)],
  M1: (f) => [C(868, [KX + 0.5, 1.75, 0.9], [KX + 0.0, 1.35, -1.6], 44, 0), C(919, [KX + 0.45, 1.7, 0.7], [KX + 0.0, 1.32, -1.6], 40, -2, ss)],
  M2: (f) => [C(920, [KX - 0.35, 1.6, -0.1], [KX, 1.04, -1.25], 42, 0), C(980, [KX - 0.3, 1.55, -0.25], [KX, 1.04, -1.25], 38, 2, ss)],
  M3: (f) => [C(981, [KX + 0.5, 1.65, 0.7], [KX + 0.4, 1.3, -1.5], 46, 0), C(1028, [KX + 0.55, 1.6, 0.5], [KX + 0.5, 1.3, -1.5], 42, -2, ss)],
  N1: (f) => [C(1029, [CX - 2.4, 1.5, 4.4], [CX - 1.45, 1.1, 0], 40, 0), C(1069, [CX - 1.9, 1.45, 4.1], [CX - 1.45, 1.1, 0], 38, 1, ss)],
  N2: (f) => [C(1070, [CX - 0.3, 1.9, 10.5], [CX, 1.15, 0], 44, 0), C(1114, [CX + 0.2, 1.8, 9.8], [CX, 1.15, 0], 42, -1, ss)],
  N3: (f) => [C(1115, [CX - 2.0, 1.7, 5.6], [CX - 1.3, 1.2, 0], 44, 0), C(1149, [CX - 1.8, 1.6, 5.2], [CX - 1.0, 1.2, 0], 42, 3, ss)],
  O1: (f) => [C(1150, [HXL + 1.6, 1.2, HPZ(1150) - 8.5], [HXL, 1.0, HPZ(1150)], 46, 0), C(1188, [HXL + 1.5, 1.1, HPZ(1188) - 7.6], [HXL, 1.0, HPZ(1188)], 44, 3, ss)],
  O2: (f) => [C(1189, [HXL - 3.4, 1.5, HPZ(1189) - 6.0], [HXL - 0.2, 0.8, HPZ(1189) - 1.8], 50, 0), C(1224, [HXL - 3.2, 1.45, HPZ(1224) - 5.6], [HXL - 0.2, 0.8, HPZ(1224) - 1.8], 48, -3, ss)],
  O3: (f) => [C(1225, [HXL + 1.2, 5.5, HPZ(1225) + 15], [HXL, 0.3, HPZ(1225) - 2], 48, 0), C(1267, [HXL + 1.0, 7.5, HPZ(1267) + 19], [HXL, 0.3, HPZ(1267) - 4], 48, 1, ss)],
  O4: (f) => [C(1268, [HXL - 0.6, 0.5, 21], [HXL, 0.0, 13], 44, 0), C(1309, [HXL - 0.5, 0.45, 20.4], [HXL, 0.0, 12], 40, 2, ss)],
  P1: (f) => [C(1310, [RXL + 2.2, 0.3, RPZ(1310) + 7.5], [RXL - 0.3, 0.45, RPZ(1310) - 1], 50, 0), C(1344, [RXL + 2.0, 0.28, RPZ(1344) + 6.0], [RXL - 0.3, 0.45, RPZ(1344) - 1], 46, -3, ss)],
  P2: (f) => [C(1345, [RXL + 3.7, 2.7, RPZ(1345) - 1.2], [RXL + 1.3, 2.55, RPZ(1345) - 2.4], 42, 0), C(1386, [RXL + 3.5, 2.6, RPZ(1386) - 1.4], [RXL + 1.3, 2.55, RPZ(1386) - 2.4], 38, 3, ss)],
  Q1: (f) => [C(1387, [1, 4, 70], [0, 30, -400], 54, 0), C(1414, [1, 4.5, 64], [0, 24, -400], 52, 1, ss)],
  Q2: (f) => [C(1415, [-4.6, 5.2, 27], [-0.6, 0, 2], 46, 0), C(1453, [-4.2, 4.6, 24], [-0.4, 0, -1], 44, -2, ss)],
  Q3: (f) => [C(1454, [RXL - 1.4, 1.5, 8.6], [RXL + 0.6, 1.25, 4.0], 44, 0), C(1494, [RXL - 1.2, 1.45, 8.2], [RXL + 0.6, 1.3, 4.0], 40, 2, ss)],
  R1: (f) => [C(1495, [HXL - 2.2, 1.6, 9.4], [HXL + 0.4, 1.45, 5.6], 44, 0), C(1549, [HXL - 2.0, 1.6, 9.0], [HXL + 0.4, 1.5, 5.6], 40, -2, ss)],
  R2: (f) => [C(1550, [HXL - 1.1, 1.75, 7.6], [HXL - 0.2, 1.65, 5.6], 36, 0), C(1587, [HXL - 1.0, 1.72, 7.35], [HXL - 0.2, 1.7, 5.6], 32, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); const keys = CAMS[s.id](f);
  // moving shots: recompute keys at this frame so the camera rides with the vehicle
  const r = camFromKeys(keys, f, { kicks }); return r; };
const DOF = { A2: [2.0, 10], C: [3.4, 9], F2: [5.2, 9], G: [3.2, 11], H2: [7.5, 8], H3: [2.4, 12], I1: [8, 7], J2: [6, 7], K2: [1.7, 12], L3: [3.0, 9], M1: [1.9, 9], M2: [1.0, 11], M3: [1.3, 10], N1: [3.6, 6], N3: [4.2, 6], O4: [7, 7], P2: [2.5, 10], Q3: [4.8, 9], R1: [4.5, 8], R2: [2.1, 12] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  const draw = opt.bust ? K.bust(K.person(o, opts), opt.bust) : K.person(o, opts);
  return { id, key: id + JSON.stringify(opts) + (opt.bust || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw };
};
const sideOf = (cam, p, k) => { const dx = p[0] - cam[0], dz = p[2] - cam[2], L = Math.hypot(dx, dz) || 1; return [p[0] - dz / L * k, p[1], p[2] + dx / L * k]; };
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.himLook, h: 1.95, ...o });
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.herLook, h: 1.85, ...o });
const snowfall = (out, f, camPos, look, n = 3, dens = 40) => { const d = [look[0] - camPos[0], look[1] - camPos[1], look[2] - camPos[2]], L = Math.hypot(...d);
  for (let i = 0; i < n; i++) { const dist = [2.2, 5, 11][i], h = dist * 1.4, p = [camPos[0] + d[0] / L * dist, camPos[1] + d[1] / L * dist - h * 0.5, camPos[2] + d[2] / L * dist];
    const t = q(((f * (0.012 + i * 0.004)) + i * 0.33) % 1, 0.02); out.push(fx("sn" + i, "sn" + i + t + dens, K.flakes(t, dens, [1.0, 0.8, 0.6][i]), p, h, 600, 1000, { tint: "#ffffff" })); } };
export const actorsAt = (f, camPos) => {
  const sh = shotAt(f), s = sh.id, out = [], cam = camAt(f);
  // ---- day: the tanker sprays ----
  if (["A1", "A2", "B", "D2", "E"].includes(s)) { const z = bz(f) + 0.02; NOZ.forEach((o, i) => { const t = q(((f / 10) + i * 0.13) % 1, 0.1);
    out.push(fx("sp" + i, "sp" + t, K.spray(t), [HXL + o, -0.04, z + 0.08], 0.9, 300, 300, { tint: "#ffffff" })); }); }
  if (s === "A1" || s === "C") { const z = TZ(f) + 2.3; out.push(him(f, [HXL - 1.42, 0.95, z], { bust: 560, expr: s === "A1" ? "whistle" : f < 140 ? "smile" : "grin", armL: s === "C" ? "face" : "out", look: s === "A1" ? 0.5 : -0.25, h: 1.95, blob: false })); }
  if (s === "D2") out.push(him(f, [HXL - 1.42, 0.95, TZ(f) + 2.3], { bust: 560, expr: "smile_closed", armL: "out", blob: false }));
  // ---- depot: her ----
  if (s === "F1") out.push(her(f, [17.2, 0.02, -48.2], { expr: "smile", armR: "hold", heldR: K.mug, armL: "hip", look: -0.5 }));
  if (s === "F2") out.push(her(f, [17.2, 0.02, -48.2], { expr: f < 338 ? "grin" : "laugh", armR: "hold", heldR: K.mug, armL: "hip", headTilt: 4 * Math.sin(f * 0.45), look: -0.5 }));
  if (s === "G") { out.push(her(f, [17.2, 0.02, -48.2], { expr: f < 385 ? "laugh" : "grin", armR: "hold", heldR: K.mug, armL: "up", headTilt: 3 * Math.sin(f * 0.5), look: -0.5 }));
    const t = q((f / 26) % 1, 0.1); out.push(fx("stG", "st" + t, K.steam(t), sideOf(camPos, [17.2, 1.62 + 0.25 * t, -48.2], 0.3), 0.28, 600, 400)); }
  if (s === "H2" || s === "H3") { out.push(her(f, [19.0, 0.62, -50.9], { mode: "sit", h: 1.6, expr: s === "H2" ? "smile_closed" : "smile", armR: "hold", heldR: K.mug, armL: "hip", look: -0.25, blob: false }));
    for (let i = 0; i < 2; i++) { const t = q(((f / 24) + i / 2) % 1, 0.1); out.push(fx("st" + i, "st" + i + t, K.steam(t), sideOf(camPos, [19.0, 1.45 + 0.3 * t + 0.08 * i, -50.9], 0.2), s === "H3" ? 0.22 : 0.3, 600, 400)); } }
  // ---- stripes drying: sun glints ----
  if (s === "I1") for (let i = 0; i < 3; i++) { const t = ((f / 14) + i / 3) % 1; if (f > 560) out.push(fx("gl" + i, "gl" + q(t, 0.1), K.sparkle(q(t, 0.1)), [HXL + NOZ[i * 2], 0.08, 25 - i * 1.6], 0.22, 200, 200)); }
  // ---- night ----
  const night = f >= 609 && f < 1387 && sh.set === "road";
  if (night) snowfall(out, f, camPos, cam.look, 3, f < 655 ? 14 : 46);
  if (s === "K1") out.push(her(f, [15, 0.02, -36], { expr: "neutral", armR: "hold", heldR: K.mug, h: 1.85 }));
  // ---- her plow / him in his plow (bust in window) ----
  if (s === "O1" || s === "O2") out.push(him(f, [HXL - 1.42, 0.95, HPZ(f) + 2.3], { bust: 560, expr: s === "O1" ? "stern" : "grin", armL: "out", blob: false }));
  if (s === "P2") out.push(her(f, [RXL + 1.42, 0.95 + 0.1, RPZ(f) - 2.3], { bust: 560, expr: f < 1362 ? "nervous" : "shock", armR: "out", look: 0.5, blob: false, h: 1.85 }));
  if (s === "O2" || s === "O1") { for (let i = 0; i < 2; i++) { const t = q(((f / 12) + i / 2) % 1, 0.1); out.push(fx("ch" + i, "ch" + t, K.chunks(t), [HXL - 2.3 - 0.5 * i, 0.6 + 0.3 * i, HPZ(f) - 1.2 + i * 0.6], 0.9, 400, 400, { tint: "#ffffff" })); } }
  // (P1 puff removed 20:40: read as stray dots)
  // ---- cars ----
  // ---- kitchen ----
  if (s === "M1") out.push(person("bk", K.BAKER, [KX + 0.0, 0.02, -2.5], { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.bakerLook, h: 1.95, expr: "smile_closed", armR: Math.floor(f / 8) % 2 ? "out" : "hold", heldR: K.brush, look: -0.5 }));
  if (s === "M3") out.push(person("bk", K.BAKER, [KX + 0.25, 0.02, -2.5], { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.bakerLook, h: 1.95, expr: f < 1004 ? "smile" : "grin", armL: "raise", armR: "hip", look: 0.25 }));
  // ---- cutaway labels ----
  if (s === "N1" || s === "N2" || s === "N3") { out.push(fx("lb1", "lbS", K.label("SALT"), [CX - 1.45, 1.17, 1.25], 0.22, 600, 200, { tint: "#ffffff" })); if (s === "N2") out.push(fx("lb2", "lbI", K.label("ICE", "#14141c", "#9ad8ff"), [CX + 1.45, 1.17, 1.25], 0.22, 600, 200, { tint: "#ffffff" })); }
  // ---- sunrise ----
  if (s === "Q3") out.push(her(f, [RXL + 0.6, 0.15, 4.0], { expr: f < 1470 ? "nervous" : "pained", armL: "hip", armR: "face", look: -0.25 }));
  if (s === "R1") { out.push(him(f, [HXL + 0.4, 0.02, 5.6], { expr: "grin", armR: "hold", heldR: K.cup, armL: "hip", look: 0.5 })); out.push(her(f, [RXL + 0.6, 0.15, 2.2], { expr: "nervous", armL: "hip", armR: "hip", look: -0.5, h: 1.85 })); }
  if (s === "R2") { out.push(him(f, [HXL - 0.2, 0.02, 5.6], { expr: f < 1566 ? "grin" : "smile_closed", armR: "raise", heldR: K.cup, armL: "hip", look: 0.5, headTilt: 3 })); out.push(her(f, [RXL + 0.6, 0.15, 1.2], { expr: "dazed", armL: "hip", armR: "hip", look: -0.5, h: 1.85 })); }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const out = [...capAt(f)];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
