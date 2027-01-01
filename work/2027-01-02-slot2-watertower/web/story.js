// She Pumped Her Town's Water Into the Sky — 1670 frames (55.7 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// Midnight: a water engineer pumps her town's water up into a silver ball on stilts (cutaway: water rising inside). Dark windows.
// Across the river the other town's water boss laughs: "Is your water scared of the ground?" His three pumps push straight into the
// pipes, gauge high. 7 AM: every shower in both towns turns on; his pumps roar, his shower sputters, hers pours, her ball drains a
// little. Noon: a hydrant drill on his street, then the power goes out. His pumps stop, his tap coughs dry. Water-cooler comparison
// (bottle on top, unplugged). Diorama: gravity pushes water from the ball into every pipe. No power, her showers run for hours.
// "Scared of the ground? No. Just above it."
import { camFromKeys, ss, easeOut, clamp, lerp, idle, blinkAt, q, ramp } from "/engine3d/motion.js";
import * as K from "./props.js";
import { CHIMS, TX, TZ, BY, BR, PUMPS, GX, GZ, HYX, HYZ, HPX, HPZ, CTX, CTZ, BX, QX, DX } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1670;
const S = (id, a, b, set, light, shadowR = 30) => ({ id, a, b, set, light, shadowR });
const NT = "night", AM = "washed", DY = "day", GD = "golden", IN = "interior";
export const SHOTS = [
  S("A1", 0, 75, "town", NT, 50), S("A2", 76, 142, "town", NT, 20), S("A3", 143, 173, "town", NT, 30),
  S("B", 174, 206, "town", NT, 10), S("C", 207, 249, "town", NT, 60),
  S("D1", 250, 285, "town", NT, 40), S("D2", 286, 349, "town", NT, 10), S("E", 350, 407, "town", NT, 30),
  S("F1", 408, 488, "town", NT, 20), S("F2", 489, 515, "town", NT, 30), S("F3", 516, 549, "town", NT, 8),
  S("G1", 550, 579, "town", AM, 30), S("G2", 580, 630, "town", AM, 90), S("G3", 631, 683, "bath", IN, 8),
  S("H1", 684, 711, "town", AM, 10), S("H2a", 712, 750, "bath", IN, 8), S("H2b", 751, 792, "bath", IN, 8),
  S("I1", 793, 834, "bath", IN, 8), S("I2", 835, 896, "town", AM, 20),
  S("J1", 897, 916, "town", DY, 30), S("J2", 917, 960, "town", DY, 10), S("J3", 961, 1012, "town", DY, 20),
  S("K1", 1013, 1054, "town", DY, 24), S("K2", 1055, 1078, "town", DY, 10), S("K3", 1079, 1140, "bath", IN, 8),
  S("L1a", 1141, 1190, "cool", IN, 8), S("L1b", 1191, 1230, "cool", IN, 6), S("L2", 1231, 1273, "cool", IN, 6), S("L3", 1274, 1300, "cool", IN, 6),
  S("M1", 1301, 1358, "town", DY, 60), S("M2", 1359, 1410, "dio", DY, 12), S("M3", 1411, 1468, "dio", DY, 12),
  S("N1", 1469, 1497, "town", DY, 10), S("N2", 1498, 1545, "bath", IN, 8), S("N3", 1546, 1581, "town", GD, 30),
  S("O1", 1582, 1616, "town", GD, 40), S("O2", 1617, 1635, "town", GD, 10), S("O3", 1636, 1670, "town", GD, 60),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const FL = [550, 897, 1546];
export const flashAt = (f) => Math.max(0, ...FL.map((F) => (f >= F && f < F + 6 ? 0.85 * (1 - (f - F) / 6) : 0)));
const KICKS = [{ f: 686, a: 0.35 }, { f: 1030, a: 0.4 }, { f: 1058, a: 0.2 }];

const TILE = { G3: "his", H2a: "his", H2b: "his", K3: "his", I1: "her", N2: "her" };
export const worldAt = (f) => {
  const s = shotAt(f).id;
  const st = { night: f < 550, cut: ["A1", "A2", "I2"].includes(s), tile: TILE[s] || "his", flow: f * 0.03 };
  st.level = f < 143 ? lerp(0.35, 0.72, ramp(f, 0, 142, (t) => t)) : lerp(0.9, 0.8, ramp(f, 850, 890));
  st.clock = f < 550 ? 0.002 * f / 30 : f < 897 ? 7 + (f - 550) / 30 / 60 : f < 1546 ? 12 + (f - 897) / 30 / 60 : 12 + 4 * ramp(f, 1548, 1580);
  st.winOn = f < 580 ? 0 : f < 897 ? ramp(f, 582, 626, (t) => t) : 0;
  st.outage = f >= 1030;
  st.pumpSpeed = f < 684 ? 1 : f < 897 ? 2.3 : f < 1055 ? 1.6 : f < 1079 ? 1.6 * (1 - ramp(f, 1055, 1076, easeOut)) : 0;
  st.shake = f >= 684 && f < 897 ? 1 : 0;
  st.gauge = f < 684 ? 0.86 : f < 712 ? lerp(0.86, 0.38, ramp(f, 686, 708)) : f < 1055 ? 0.38 + 0.03 * Math.sin(f * 0.7) : lerp(0.38, 0.0, ramp(f, 1055, 1075));
  st.hum = f < 1030;
  return st;
};

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CLK = [CTX, 16.5, CTZ + 2.25];
const CAMS = {
  A1: [C(0, [-14, 1.3, 22.5], [-36, 14, 0], 64, -3), C(75, [-14.5, 1.35, 21.6], [-36, 14.5, 0], 64, 0)],
  A2: [C(76, [-15, 27, 17], [-36, 30, 0], 46, 2), C(142, [-17, 28.5, 15], [-36, 30.2, 0], 44, -1)],
  A3: [C(143, [-46.5, 11.5, 12], [CTX, 17.5, CTZ], 44, 0), C(173, [-47, 12.5, 10], [CTX, 17.5, CTZ], 40, 2)],
  B: [C(174, [HPX + 3.0, 1.5, HPZ + 5.6], [HPX + 0.8, 1.2, HPZ + 0.4], 46, 0), C(206, [HPX + 2.8, 1.45, HPZ + 5.0], [HPX + 0.8, 1.2, HPZ + 0.4], 42, -2)],
  C: [C(207, [-14, 9, 48], [-32, 12, 12], 52, 0), C(249, [-15, 11, 44], [-33, 16, 8], 50, 1)],
  D1: [C(250, [-11, 3.5, 12], [-34, 14, 0], 50, 0), C(285, [-10, 3, 12], [22, 4, 2], 50, 2, easeOut)],
  D2: [C(286, [15.8, 1.7, 8.4], [19.5, 1.55, 10.5], 38, 0), C(349, [16.2, 1.68, 8.7], [19.5, 1.6, 10.5], 34, -3)],
  E: [C(350, [22.8, 2.0, 8.6], [-36, 22, 0], 28, 0), C(407, [22.5, 1.9, 8.4], [-36, 24, 0], 24, 2)],
  F1: [C(408, [16.2, 2.6, -20.5], [21.5, 1.4, -5], 46, 0), C(488, [16.6, 2.2, -13.5], [21.5, 1.4, -3], 44, 2)],
  F2: [C(489, [12.2, 1.6, 17.5], [28, 5, 6], 50, 0), C(515, [12.6, 1.7, 17.0], [28, 5.5, 6], 48, -1)],
  F3: [C(516, [GX - 3.6, 2.4, GZ + 0.9], [GX - 0.15, 2.5, GZ], 40, 0), C(549, [GX - 3.1, 2.45, GZ + 0.8], [GX - 0.15, 2.55, GZ], 38, 3)],
  G1: [C(550, [-46.5, 11.5, 12], [CTX, 17.5, CTZ], 44, 0), C(579, [-47, 12.5, 10], [CTX, 17.5, CTZ], 40, -2)],
  G2: [C(580, [-27, 2.6, 31.5], [-50, 3.2, 24.5], 50, 0), C(630, [-27.5, 3.2, 31.2], [-50, 5.5, 23.5], 48, 1)],
  G3: [C(631, [BX - 0.5, 1.55, 1.7], [BX - 1.65, 1.45, -0.9], 46, 0), C(683, [BX - 0.6, 1.5, 1.4], [BX - 1.65, 1.45, -0.9], 42, -2)],
  H1: [C(684, [15.6, 2.3, -13], [21.5, 1.5, -6.5], 46, 0), C(711, [16.2, 2.1, -12.2], [21.5, 1.5, -6.5], 42, 3)],
  H2a: [C(712, [BX - 1.1, 1.75, 0.4], [BX - 1.65, 2.15, -0.9], 42, 0), C(750, [BX - 1.2, 1.8, 0.2], [BX - 1.65, 2.2, -0.9], 38, 2)],
  H2b: [C(751, [BX - 0.2, 1.5, 1.9], [BX - 1.55, 1.55, -0.8], 46, 0), C(792, [BX - 0.35, 1.5, 1.6], [BX - 1.55, 1.6, -0.8], 42, -3)],
  I1: [C(793, [BX - 0.4, 1.4, 1.6], [BX - 1.65, 1.35, -0.9], 48, 0), C(834, [BX - 0.5, 1.45, 1.3], [BX - 1.65, 1.4, -0.9], 44, 2)],
  I2: [C(835, [-21, 31, 15], [-36, 30.3, 0], 46, 0), C(896, [-22.5, 31.5, 13], [-36, 30.4, 0], 44, -2)],
  J1: [C(897, [-46.5, 11.5, 12], [CTX, 17.5, CTZ], 44, 0), C(916, [-47, 12.5, 10], [CTX, 17.5, CTZ], 40, 2)],
  J2: [C(917, [HYX - 2.6, 1.4, HYZ + 3.6], [HYX + 0.4, 1.0, HYZ - 0.1], 44, 0), C(960, [HYX - 2.3, 1.35, HYZ + 3.3], [HYX + 0.4, 1.0, HYZ - 0.1], 40, -2)],
  J3: [C(961, [HYX - 9, 1.8, HYZ + 2.2], [HYX, 1.4, HYZ + 1.9], 56, 0), C(1012, [HYX - 8.2, 1.7, HYZ + 2.1], [HYX, 1.4, HYZ + 1.9], 54, 2)],
  K1: [C(1013, [12.5, 3.0, 5.5], [22, 4.8, -2], 52, 0), C(1054, [13, 2.9, 5], [22, 4.6, -2], 50, -2)],
  K2: [C(1055, [17.4, 1.6, -9.6], [20.75, 1.35, -8], 40, 0), C(1078, [17.7, 1.55, -9.3], [20.75, 1.35, -8], 38, -2)],
  K3: [C(1079, [BX + 0.35, 1.5, 1.5], [BX + 1.35, 1.25, -1.0], 44, 0), C(1140, [BX + 0.5, 1.45, 1.2], [BX + 1.35, 1.25, -1.0], 40, 3)],
  L1a: [C(1141, [QX - 0.3, 1.45, 2.6], [QX + 0.25, 1.05, -0.5], 44, 0), C(1190, [QX - 0.2, 1.35, 2.2], [QX + 0.2, 1.0, -0.5], 40, -1)],
  L1b: [C(1191, [QX + 0.28, 0.82, 0.45], [QX - 0.02, 0.72, -0.36], 40, 0), C(1230, [QX + 0.24, 0.8, 0.36], [QX - 0.02, 0.72, -0.36], 36, 2)],
  L2: [C(1231, [QX + 0.35, 0.95, 1.0], [QX, 1.0, -0.6], 42, 0), C(1273, [QX + 0.3, 1.1, 0.9], [QX, 1.55, -0.6], 42, -2)],
  L3: [C(1274, [QX + 0.35, 0.4, 0.55], [QX + 0.8, 0.05, -0.35], 42, 0), C(1300, [QX + 0.4, 0.36, 0.45], [QX + 0.85, 0.05, -0.3], 38, 2)],
  M1: [C(1301, [-19, 2.5, 48], [-28, 5, 26], 52, 0), C(1358, [-21, 14, 52], [-36, 28, 0], 50, 2)],
  M2: [C(1359, [DX - 2.6, 2.6, 6.6], [DX - 3.0, 1.9, 0], 46, 0), C(1410, [DX - 2.4, 2.2, 6.0], [DX - 2.8, 1.2, 0], 44, 2)],
  M3: [C(1411, [DX + 1.0, 1.1, 7.0], [DX + 1.4, 0.2, 0], 48, 0), C(1468, [DX + 1.6, 1.2, 6.4], [DX + 1.6, 0.3, 0], 46, -2)],
  N1: [C(1469, [HPX + 3.0, 1.5, HPZ + 5.6], [HPX + 0.8, 1.2, HPZ + 0.4], 46, 0), C(1497, [HPX + 2.8, 1.45, HPZ + 5.0], [HPX + 0.8, 1.2, HPZ + 0.4], 42, 2)],
  N2: [C(1498, [BX - 0.4, 1.4, 1.6], [BX - 1.65, 1.35, -0.9], 48, 0), C(1545, [BX - 0.55, 1.45, 1.25], [BX - 1.65, 1.4, -0.9], 44, -2)],
  N3: [C(1546, [-46.5, 11.5, 12], [CTX, 17.5, CTZ], 44, 0), C(1581, [-47, 12.5, 10], [CTX, 17.5, CTZ], 40, 2)],
  O1: [C(1582, [-17.5, 1.8, 7.6], [15.4, 1.2, 8.0], 9, 0), C(1616, [-17.3, 1.78, 7.5], [15.4, 1.2, 8.0], 8, -1)],
  O2: [C(1617, [-18.6, 1.72, 9.2], [-16, 1.6, 6.2], 36, 0), C(1635, [-18.4, 1.7, 8.9], [-16, 1.62, 6.2], 32, 2)],
  O3: [C(1636, [-24, 1.4, 34], [-31, 6, 10], 50, 0), C(1670, [-25, 2.2, 36], [-36, 30, 0], 50, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { B: [3.8, 9], D2: [4.3, 10], F3: [2.0, 8], G3: [2.9, 8], H1: [3.6, 8], H2a: [1.5, 9], H2b: [3.0, 9], I1: [2.8, 8], J2: [3.6, 9], K2: [3.6, 8], K3: [2.6, 9],
  L1a: [2.6, 9], L1b: [0.85, 10], L2: [1.6, 9], L3: [1.0, 10], N1: [3.8, 9], N2: [2.8, 8], O1: [0, 0], O2: [4.2, 10] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  const draw = opt.bust ? K.bust(K.person(o, opts), opt.bust) : K.person(o, opts);
  return { id, key: id + JSON.stringify(opts) + (opt.bust || "") + (opt.hk || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw };
};
const sideOf = (cam, p, k) => { const dx = p[0] - cam[0], dz = p[2] - cam[2], L = Math.hypot(dx, dz) || 1; return [p[0] - dz / L * k, p[1], p[2] + dx / L * k]; };
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.herLook, h: 1.85, ...o });
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.himLook, h: 1.95, ...o });
const robe = (f, pos, o = {}) => person("robe", K.ROBE, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), h: 1.95, ...o });
const ph = (f, n, s) => q(((f / n) + s) % 1, 0.1);
const SHW = [BX - 1.65, 2.26, -0.95];
const shower = (out, f, k, camPos) => { const h = 2.1; out.push(fx("shw", "shw" + ph(f, 8, 0) + k, K.stream(ph(f, 8, 0), k), [SHW[0], SHW[1] - h, SHW[2]], h, 300, 600, { tint: "#ffffff" })); };
const steam = (out, f, camPos, p, n = 2, hh = 0.7) => { for (let i = 0; i < n; i++) { const t = ph(f, 30, i / n); out.push(fx("stm" + i, "stm" + t, K.steam(t), sideOf(camPos, [p[0] + 0.3 * i, p[1] + 0.5 * t, p[2] + 0.2], 0.2 * i), hh, 600, 400)); } };
export const actorsAt = (f, cp) => {
  const camPos = cp && cp.isVector3 ? [cp.x, cp.y, cp.z] : cp;
  const s = shotAt(f).id, out = [];
  // ---- midnight: the ball fills ----
  if (s === "A1" || s === "A2") out.push(fx("gush", "g" + ph(f, 7, 0), K.gush(ph(f, 7, 0)), [TX, BY - 0.2, TZ - 0.9], s === "A1" ? 9 : 5.5, 400, 400, { tint: "#ffffff" }));
  if (s === "A1") out.push(her(f, [HPX + 5.2, 0, HPZ + 5.0], { expr: "smile_closed", armR: "hold", heldR: K.clipboard, armL: Math.floor(f / 18) % 2 ? "raise" : "hip", look: -0.5 }));
  if (s === "B") out.push(her(f, [HPX + 1.7, 0, HPZ + 1.2], { expr: f < 190 ? "smile_closed" : "smile", armR: "hold", heldR: K.clipboard, armL: "hip", look: -0.5, headTilt: 2 * Math.sin(f * 0.2) }));
  // ---- him across the river ----
  if (s === "D1" && f > 272) out.push(him(f, [19.5, 0, 10.5], { expr: "grin", armL: "hip", armR: "hip" }));
  if (s === "D2") out.push(him(f, [19.5, 0, 10.5], { expr: f < 300 ? "grin" : "laugh", armL: "hip", armR: f < 322 ? "hip" : "face", headTilt: 4 * Math.sin(f * 0.5), look: -0.5 }));
  if (s === "E") out.push(him(f, [20.0, 0, 9.4], { expr: f < 380 ? "laugh" : "grin", armR: "out", armL: "hip", look: -0.75, headTilt: 3 * Math.sin(f * 0.45) }));
  if (s === "F2") out.push(him(f, [16.8, 0, 14.0], { expr: "grin", armL: "out", armR: "out", look: 0.25 }));
  if (s === "F1" && f > 450) out.push(him(f, [19.0, 0, -6.5], { expr: "smile_closed", armL: "hip", armR: "hip", look: 0.5 }));
  // ---- morning ----
  if (s === "G3") shower(out, f, 1, camPos);
  if (s === "H1" || s === "K2") for (let i = 0; i < 2; i++) { if (s === "K2" && f > 1066) break; const t = ph(f, 9, i / 2); out.push(fx("pf" + i, "pf" + t, K.puff(t), [19.9 - 0.4 * i, 1.6 + 0.6 * t, -8 + 0.9 * i], 1.0, 600, 600)); }
  if (s === "H2a" || s === "H2b") shower(out, f, 0.3, camPos);
  if (s === "H2b") out.push(robe(f, [BX - 1.65, 0.16, -0.7], { expr: f < 768 ? "nervous" : "shock", armL: "raise", armR: "hip", look: -0.25, headTilt: -4 }));
  if (s === "I1" || s === "N2") { shower(out, f, 1, camPos); }
  // ---- noon: hydrant drill ----
  if (s === "J2") out.push(person("ff", K.FIRE, [HYX - 0.2, 0, HYZ + 1.2], { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), after: K.fireLook, h: 1.95, expr: f < 940 ? "neutral" : "smile_closed", armR: Math.floor(f / 7) % 2 ? "out" : "hold", heldR: K.wrench, look: -0.5 }));
  if (s === "J3") { out.push(person("ff", K.FIRE, [HYX - 1.2, 0, HYZ + 1.0], { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), after: K.fireLook, h: 1.95, expr: "smile", armL: "hip", armR: "raise", heldR: K.wrench }));
    const t = ph(f, 10, 0); out.push(fx("arc", "arc" + t, K.arc(t), sideOf(camPos, [HYX + 0.2, -1.3, HYZ + 0.5], 4.6), 4.4, 800, 300, { tint: "#ffffff" })); }
  // ---- power goes out ----
  if (s === "K1" && f >= 1030 && f < 1044) { const t = q((f - 1030) / 14, 0.1); out.push(fx("spk", "spk" + t, K.sparks(t), [25.0, 5.6, -0.6], 1.8, 300, 300, { tint: "#ffffff" })); }
  if (s === "K3") { const k = f < 1106 ? 0.5 : f < 1126 ? 0.1 : -1; if (k >= 0) out.push(fx("tp", "tp" + ph(f, 6, 0) + k, K.tap(ph(f, 6, 0), k), [BX + 1.1, 0.99, -1.26], 0.23, 100, 400, { tint: "#ffffff" }));
    out.push(person("him2", K.HIM, [BX + 1.8, 0, -0.85], { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.himLook, h: 1.95, expr: f < 1100 ? "nervous" : f < 1122 ? "shock" : "dazed", armR: "raise", heldR: K.toothbrush, armL: "hip", look: -0.5 })); }
  // ---- water cooler ----
  const cupFull = ramp(f, 1195, 1228, (t) => t);
  if (s === "L1a") out.push(her(f, [QX + 0.62, 0, -0.32], { hk: "h", expr: "smile_closed", armL: "hold", heldL: K.paperCup(f > 1170 ? 0.2 : 0), look: -0.5 }));
  if (s === "L1b") { out.push(fx("tp2", "tp2" + ph(f, 6, 0), K.tap(ph(f, 6, 0), 1), [QX - 0.08, 0.6, -0.33], 0.22, 100, 400, { tint: "#ffffff" }));
    out.push(fx("cup", "cup" + q(cupFull, 0.1), (p) => K.paperCup(q(cupFull, 0.1))(p, 100, 160, 2.2), [QX - 0.08, 0.5, -0.31], 0.17, 200, 200)); }
  if (s === "L1b" || s === "L2") { const t = ph(f, 12, 0); out.push(fx("bub", "bub" + t, K.bubbles(t), [QX, 1.22, -0.33], 0.62, 200, 400)); }
  // ---- diorama ----
  if (s === "M2") { out.push(fx("arr", "arr", K.arrowDown(), [DX - 3.0, 1.4 + 0.15 * Math.sin(f * 0.25), 0.7], 0.9, 200, 300)); out.push(fx("lbG", "lbG", K.label("GRAVITY"), [DX - 2.1, 2.6, 0.8], 0.36, 600, 200)); }
  if (s === "M3") [0, 1.8, 3.6].forEach((x, i) => { const t = ph(f, 6, i / 3); out.push(fx("dt" + i, "dt" + t, K.tap(t, 1), [DX + x + 0.25, 0.32, 0.52], 0.66, 100, 400, { tint: "#ffffff" })); });
  // ---- no power ----
  if (s === "N1") out.push(her(f, [HPX + 1.7, 0, HPZ + 1.2], { expr: f < 1482 ? "smile_closed" : "smile", armR: "hold", heldR: K.clipboard, armL: "hip", look: -0.5 }));
  // ---- golden ----
  if (s === "O1") { out.push(him(f, [15.4, 0, 8.0], { expr: "pained", armR: "hold", heldR: K.bucket, armL: "hip", look: -0.5 })); }
  if (s === "O2") out.push(her(f, [-16, 0, 6.2], { expr: f < 1624 ? "smile_closed" : "grin", armL: "hip", armR: "hold", heldR: K.clipboard, look: 0.5, headTilt: 3 * Math.sin(f * 0.6) }));
  if (s === "O3") out.push(her(f, [-28.5, 0, 22], { expr: "smile", armL: "hip", armR: "raise", heldR: K.clipboard, look: -0.5 }));
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const out = [...capAt(f)];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
