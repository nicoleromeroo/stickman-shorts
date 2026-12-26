// He Took the Brakes Off His Crane Before a Storm — 1582 frames (52.7 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// Wind blows from +x to -x. Yellow crane = free slew (weathervanes, jib ends pointing downwind), red crane = chained + padlocked.
import { camFromKeys, ss, easeOut, easeIn, clamp, lerp, idle, blinkAt, q, walk } from "/engine3d/motion.js";
import * as K from "./props.js";
import { UX, YC, HY, RC, HR, LR, RHOUSE, HHOUSE, WIN, GNOME, slewPt } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1582;
const r = (x, y, z) => [x + RC[0] - 34, y, z + RC[2] - 24];
const S = (id, a, b, light = "storm", sunAt = null, shadowR = 40, set = "town") => ({ id, a, b, set, light, sunAt, shadowR });
const SU = (id, a, b) => S(id, a, b, "storm", [UX, 0, 0], 8, "umb");
export const SHOTS = [S("A", 0, 70, "storm", [6, 34, -22], 10), S("A2", 71, 143, "storm", [6, 0, -18], 50), S("B", 144, 171, "storm", [5, 28, -24], 10), S("C", 172, 220, "storm", [-19, 0, -7], 16),
  S("D1", 221, 270, "storm", r(33, 26, 24), 8), S("D2", 271, 310, "storm", r(33.8, 26.3, 25.4), 4), S("E", 311, 376, "storm", r(30, 0, 26), 45), S("F1", 377, 430, "storm", [15, 0, 21], 12),
  S("F2", 431, 482, "storm", [12, 0, 18], 40), S("G", 483, 535, "storm", [-10, 0, 0], 40), S("H", 536, 598, "storm", r(34, 26, 26), 10), S("I1", 599, 650, "storm", [4, 0, -16], 45),
  S("I2", 651, 698, "storm", [6, 34, -24], 30), S("J", 699, 756, "stormdark", [14, 0, 26], 26), S("K1", 757, 808, "stormdark", [10, 0, 0], 70), S("K2", 809, 857, "stormdark", [-10, 30, -24], 40),
  SU("L1", 858, 945), SU("L2", 946, 1016), SU("L3", 1017, 1070), SU("L4", 1071, 1125), S("M", 1126, 1166, "stormdark", [0, 0, 0], 50), S("N", 1167, 1228, "stormdark", [10, 0, 0], 70),
  S("O1", 1229, 1290, "stormdark", r(30, 0, 26), 40), S("O2", 1291, 1331, "stormdark", r(33.5, 26, 25), 6), S("O3", 1332, 1375, "stormdark", r(30, 0, 26), 40),
  S("Q", 1376, 1452, "washed", [8, 0, 14], 10), S("R", 1453, 1487, "washed", [8, 0, 14], 6), S("S", 1488, 1549, "washed", [16, 0, 28], 40), S("T", 1550, 1581, "washed", [9, 0, 26], 8)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9, len = 6) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < len) return k * (1 - d / len); return 0; };
export const flashAt = (f) => Math.max(fl(f, 700, 0.7), fl(f, 704, 0.5), fl(f, 1127, 0.85, 8), fl(f, 1376, 0.6, 10));
const KICKS = [{ f: 6, a: 0.25 }, { f: 22, a: 0.3 }, { f: 285, a: 0.25 }, { f: 485, a: 0.35 }, { f: 700, a: 0.5 }, { f: 1128, a: 0.6 }, { f: 1296, a: 0.35 }, { f: 1312, a: 0.4 }, { f: 1345, a: 0.5 }];

// ---------- world state ----------
const P2 = Math.PI / 2, SHIFT = 0.55;
export const yawYAt = (f) => {
  if (f < 25) return 0;
  if (f < 483) return -0.15 * ss((f - 25) / 458);
  if (f < 599) return -0.15 - 0.35 * ss((f - 483) / 116);
  if (f < 757) return lerp(-0.5, -P2, ss((f - 599) / 150)) + 0.6 * Math.sin((f - 599) * 0.12) * (1 - ss((f - 640) / 110));
  if (f < 1140) return -P2 + 0.04 * Math.sin(f * 0.05);
  return -P2 - SHIFT * ss((f - 1140) / 80) + 0.03 * Math.sin(f * 0.05);
};
export const windDirAt = (f) => (f < 1140 ? 0 : -SHIFT * ss((f - 1140) / 80)); // extra yaw of the downwind direction
const windAt = (f) => (f < 483 ? 0.15 : f < 540 ? lerp(1, 0.6, ss((f - 483) / 57)) : f < 699 ? 0.6 : f < 1126 ? 1.0 : f < 1376 ? 1.25 : 0);
const tiltAt = (f) => (f < 1332 ? 0 : f < 1376 ? 0.16 * easeIn((f - 1332) / 40) : 1.52);
export const worldAt = (f) => {
  const sh = shotAt(f), s = sh.id, st = {};
  st.yawY = yawYAt(f); st.yawR = 0; st.wind = windAt(f);
  st.lever = ss((f - 2) / 18); st.pads = ss((f - 18) / 8);
  st.chains = f >= 221; st.locks = f < 221 ? 0 : f < 246 ? 1 : f < 285 ? 2 : 3;
  st.tilt = tiltAt(f); st.tiltLift = f >= 1376 ? 0 : 0;
  st.droop = f >= 1376 ? 0 : f >= 1332 ? ss((f - 1332) / 38) : 0;
  const shake = f >= 1229 && f < 1376 ? 1 : s === "H" ? 0.25 : 0;
  st.slewShakeR = shake * 0.006 * Math.sin(f * 2.3); st.jibShake = shake * 0.01 * Math.sin(f * 1.7);
  st.boltsOut = f < 1291 ? 0 : clamp((f - 1291) / 70); st.boltsGone = f >= 1376;
  st.trolleyY = 26; st.trolleyR = 9; st.hookY = 8; st.hookR = 5;
  st.hookSwing = st.wind * 0.25 * Math.sin(f * 0.09);
  st.jibBobY = st.wind * 0.006 * Math.sin(f * 0.13);
  st.curtains = s === "Q" ? ss((f - 1405) / 30) : f > 1452 ? 1 : 0;
  st.laundry = f < 699 ? 0 : clamp((f - 705) / 60);
  if (f >= 1376) st.laundry = 1;
  st.binRoll = f < 487 ? 0 : clamp((f - 487) / 70) * (f >= 1126 ? 1.4 : 1);
  if (f >= 1376) st.binRoll = 1.4;
  st.heroWin = true;
  st.rain = f < 483 ? 0.25 : f < 699 ? 0.6 : f < 1376 ? 1 : 0;
  const c = camAt(f); st.rainC = [lerp(c.pos[0], c.look[0], 0.25), lerp(c.pos[1], c.look[1], 0.25), lerp(c.pos[2], c.look[2], 0.25)];
  st.rainR = ["K1", "N", "S"].includes(s) ? 40 : 18; st.rainSize = ["K1", "N"].includes(s) ? 0.35 : ["A2", "E", "G", "I1", "I2", "J", "M", "O1", "O3", "K2"].includes(s) ? 0.12 : 0.06;
  if (sh.set === "umb") { st.rain = 0.8; st.rainC = [UX, 3, 0]; st.rainR = 8; st.rainSize = 0.05; st.wind = s === "L1" ? 0.5 : 1; st.umb = umbAt(f); }
  return st;
};
// umbrella walker (insert set)
const wkAt = (f) => { if (f < 946) return [UX + lerp(1.6, 0.3, (f - 858) / 88), 0, 0.4];
  if (f < 1017) { const t = ss((f - 950) / 62); return [UX + lerp(0.3, -3.2, t), 0, 0.4]; } return [UX - 0.6, 0, 0.4]; };
const umbAt = (f) => { const p = wkAt(f);
  if (f < 946) return { p: [p[0] + 0.5, 1.2, p[2] + 0.05], yaw: 0, pitch: 0, roll: 0.15 + 0.08 * Math.sin(f * 0.4) };
  if (f < 1017) { const w = 0.12 * Math.sin(f * 0.9); return { p: [p[0] - 0.62, 1.35, p[2] + 0.05], yaw: 0, pitch: w, roll: P2 - 0.15 + w }; }
  return { p: [p[0] + 0.72, 1.35, p[2] + 0.05], yaw: 0, pitch: 0.02 * Math.sin(f * 0.3), roll: -P2 + 0.03 * Math.sin(f * 0.5) }; };

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const YS = (yaw, l) => slewPt(YC, HY + 0.55, yaw, l);
const RT = RC[1] + HR + 0.55; // red slew level
// fallen red crane: point in tiltG coordinates -> world (topple about z by theta)
export const fallPt = ([x, y, z], th = 1.52) => [RC[0] + x * Math.cos(th) - y * Math.sin(th), 1.2 + x * Math.sin(th) + y * Math.cos(th), RC[2] + z];
const LOCK1 = fallPt([-0.2, HR - 1.2 + 0.3, 1.48]);
const CAMS = {
  A: [C(0, [0.6, 39.4, -31.6], [7.2, 26, -6], 54, -4), C(70, [0.3, 39.6, -32.2], [7.0, 25.6, -6], 52, -2, ss)],
  A2: [C(71, [-15, 2.2, 8], [5, 24, -20], 50, 2), C(143, [-13, 2.0, 7], [5, 26, -20], 48, -1, ss)],
  B: [C(144, [-3.5, 29.5, -17], [4.8, 27.5, -24], 40, 0), C(171, [-3.3, 27.5, -17.4], [4.8, 26.0, -24], 40, 2, ss)],
  C: [C(172, [-27.5, 1.6, 1.8], [-16, 5.5, -12], 50, 0), C(220, [-27, 1.6, 0.8], [-16, 6.0, -12], 50, 1, ss)],
  D1: [C(221, r(28.6, 27.9, 31.0), r(33.2, 26.6, 24.4), 40, 2), C(270, r(29.2, 27.6, 30.3), r(33.2, 26.6, 24.4), 40, -1, ss)],
  D2: [C(271, r(34.5, 26.75, 27.9), r(33.8, 26.05, 25.45), 34, 0), C(310, r(34.45, 26.7, 27.5), r(33.8, 26.05, 25.45), 34, 3, ss)],
  E: [C(311, r(19, 1.4, 38), r(31, 17, 24), 52, 0), C(376, r(19.5, 1.4, 37), r(31, 19, 24), 50, -2, ss)],
  F1: [C(377, [13.6, 1.75, 16.6], [15.2, 1.75, 21], 40, 0), C(430, [13.8, 1.75, 17.0], [15.2, 1.8, 21], 40, 2, ss)],
  F2: [C(431, [3, 1.4, 22], [6, 12, -14], 50, 0), C(482, [3.1, 1.4, 21.5], [6, 13, -14], 50, -2, ss)],
  G: [C(483, [-34, 1.3, 2.0], [0, 16, -2], 56, 0), C(535, [-33, 1.4, 1.8], [0, 17, -2], 56, -3, ss)],
  H: [C(536, r(30.5, 29.0, 20.0), r(34, 26.6, 30), 46, 0), C(598, r(30.8, 28.8, 20.6), r(34, 26.6, 30), 46, 1, ss)],
  I1: [C(599, [-12, 2.0, 2], [2, 30, -24], 60, 0), C(650, [-11.5, 2.0, 1.5], [2, 30, -24], 60, 4, ss)],
  I2: [C(651, [20, 41, -6], [5, 33, -24], 48, 0), C(698, [19, 40.5, -7], [5, 33, -24], 48, -3, ss)],
  J: [C(699, [21, 2.4, 42], [11, 3, 24], 50, 0), C(756, [20.5, 2.3, 41], [11, 3.5, 24], 50, -3, ss)],
  K1: [C(757, [44, 80, 44], [10, 18, -8], 52, 0), C(808, [42, 78, 42], [10, 18, -8], 52, 2, ss)],
  K2: [C(809, [-48, 28, -4], [0, 36, -24], 46, 0), C(857, [-46, 28.5, -5], [0, 36, -24], 46, 2, ss)],
  L1: [C(858, [UX + 0.8, 1.3, 7.2], [UX + 0.8, 1.25, 0], 38, 0), C(945, [UX + 0.6, 1.3, 6.6], [UX + 0.6, 1.25, 0], 38, 1, ss)],
  L2: [C(946, [UX - 0.6, 1.3, 7.0], [UX - 0.9, 1.2, 0], 40, -2), C(1016, [UX - 2.6, 1.3, 6.6], [UX - 2.9, 1.2, 0], 40, -5, ss)],
  L3: [C(1017, [UX - 0.1, 1.3, 7.0], [UX - 0.1, 1.2, 0], 38, 0), C(1070, [UX - 0.1, 1.3, 6.2], [UX - 0.1, 1.22, 0], 38, 1, ss)],
  L4: [C(1071, [UX + 1.6, 1.5, 4.6], [UX - 0.1, 1.35, 0.4], 40, 0), C(1125, [UX + 1.4, 1.5, 4.0], [UX - 0.1, 1.35, 0.4], 40, 2, ss)],
  M: [C(1126, [-92, 9, 2], [16, 21, 2], 56, 0), C(1166, [-88, 9, 2], [16, 21, 2], 56, -4, ss)],
  N: [C(1167, [44, 80, 44], [10, 18, -8], 52, 0), C(1228, [42, 78, 42], [10, 18, -8], 52, -2, ss)],
  O1: [C(1229, r(20, 1.2, 42), r(33, 18, 25), 52, 0), C(1290, r(20.5, 1.2, 41), r(33, 18, 25), 52, 3, ss)],
  O2: [C(1291, r(31.2, 27.4, 28.2), r(33.7, 26.1, 24.9), 38, 0), C(1331, r(31.4, 27.3, 27.8), r(33.7, 26.1, 24.9), 38, -3, ss)],
  O3: [C(1332, r(15, 2.5, 45), r(33, 15, 24), 50, 0), C(1375, r(16, 2.0, 43), r(31, 16, 24), 48, -5, easeIn)],
  Q: [C(1376, [WIN[0] + 0.6, 2.2, 22.5], [WIN[0], 2.0, 14], 44, 0), C(1452, [WIN[0] + 0.4, 2.1, 21.0], [WIN[0], 1.95, 14], 44, 1, ss)],
  R: [C(1453, [WIN[0] + 0.25, 1.85, 16.4], [WIN[0], 1.75, 13], 32, 0), C(1487, [WIN[0] + 0.2, 1.85, 15.9], [WIN[0], 1.75, 13], 32, -2, ss)],
  S: [C(1488, [-3, 15, 52], [20, 0, 29], 54, 0), C(1549, [-2, 14, 50.5], [20, 0.5, 29], 52, 1, ss)],
  T: [C(1550, [LOCK1[0] + 2.2, LOCK1[1] + 0.6, LOCK1[2] + 6.0], [LOCK1[0] - 0.6, LOCK1[1] - 0.2, LOCK1[2]], 40, 0), C(1581, [LOCK1[0] + 1.8, LOCK1[1] + 0.5, LOCK1[2] + 4.8], [LOCK1[0] - 0.6, LOCK1[1] - 0.2, LOCK1[2]], 38, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [9, 6], A2: [0, 0], B: [9, 6], C: [0, 0], D1: [5.0, 9], D2: [2.3, 12], E: [0, 0], F1: [5.0, 10], F2: [0, 0], G: [0, 0], H: [4.5, 6], I1: [0, 0], I2: [0, 0], J: [0, 0], K1: [0, 0], K2: [0, 0],
  L1: [6.2, 8], L2: [6.2, 8], L3: [6.0, 8], L4: [3.4, 10], M: [0, 0], N: [0, 0], O1: [0, 0], O2: [3.2, 10], O3: [0, 0], Q: [8.5, 7], R: [3.2, 11], S: [0, 0], T: [5.4, 8] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.hk || ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const heroA = K.both(K.hiVis, K.whiteHat), rivalA = K.redHat;
const hero = (f, pos, o = {}) => person("hero", K.HERO, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: heroA, ...o });
const rival = (f, pos, o = {}) => person("rival", K.RIVAL, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: rivalA, ...o });
const walker = (f, pos, o = {}) => person("walker", K.WALKER, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...o });
const leaves = (out, f, c, n, spread, speed = 0.6, y0 = 0.5, seed = 0) => { for (let i = 0; i < n; i++) { const t = ((f * 0.012 * speed * (1 + (i % 3) * 0.3)) + i * 0.137 + seed) % 1;
  out.push(fx("lf" + i, "lf" + (i % 3) + q(Math.sin(f * 0.3 + i), 0.5), K.leaf(i), [c[0] + spread - t * spread * 2, c[1] + y0 + ((i * 1.7) % 3) + Math.sin(f * 0.2 + i) * 0.6, c[2] + ((i * 2.3) % spread) - spread / 2], 0.22, 100, 100, { roll: f * 0.2 + i })); } };
const streaks = (out, f, c, n, spread, seed = 0) => { for (let i = 0; i < n; i++) { const t = ((f * 0.03) + i * 0.29 + seed) % 1;
  out.push(fx("st" + i, "st" + q(t, 0.1), K.streak(t), [c[0] + spread - t * spread * 2, c[1] + ((i * 1.3) % 4) - 1, c[2] + ((i * 1.9) % spread) - spread / 2], 0.6, 600, 200)); } };
const arrows = (out, f, yawDir) => { const th = -P2 + yawDir + Math.PI, dx = Math.sin(-P2 + yawDir), dz = Math.cos(-P2 + yawDir);
  for (let i = 0; i < 9; i++) { const gx = -24 + (i % 3) * 24, gz = -24 + Math.floor(i / 3) * 24, t = ((f * 0.02) + i * 0.33) % 1;
    out.push(fx("ar" + i, "ar", K.windArrow(1), [gx + dx * (t - 0.5) * 20 + 10, 44, gz + dz * (t - 0.5) * 20], 10, 300, 600, { flat: true, rotY: th, tint: "#ffffff" })); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { const p = YS(yawYAt(f), [-1.55, 0.25, 1.15]); out.push(hero(f, p, { expr: f < 22 ? "stern" : "grin", look: -0.5, armL: f < 22 ? "out" : "hold", armR: "hip", h: 2.0 }));
    if (f >= 20 && f < 30) out.push(fx("pf", "pf" + q((f - 20) / 10, 0.1), K.puff((f - 20) / 10), YS(yawYAt(f), [-1.8, 0.5, 0.0]), 0.9, 500, 500)); }
  if (s === "A2") out.push(hero(f, YS(yawYAt(f), [-1.55, 0.25, 1.15]), { expr: "smile", h: 2.0, armR: "raise" }));
  if (s === "B") { const t = (f - 144) / 27, y = lerp(30.5, 26.8, t), ph = Math.floor(f / 5) % 2;
    out.push(hero(f, [YC[0] - 1.15, y, YC[2]], { expr: "smile_closed", armL: ph ? "up" : "raise", armR: ph ? "raise" : "up", blob: false, ground: -50 })); }
  if (s === "C") { const t = clamp((f - 172) / 44); out.push(hero(f, [lerp(-14.5, -20.4, t), 0.16, lerp(-5.2, -6.6, t)], { mode: t < 1 ? "stroll" : "stand", phase: walk(f, 172, 1, 1.8).phase, expr: "smile", armR: "hold", heldR: K.lunchbox, hk: "lb" })); }
  if (s === "D1") { const p = [32.2, RT + 0.25 - 0.55 + 0.55, 25.6]; out.push(rival(f, r(32.3, RT + 0.25, 25.7), { expr: f < 246 ? "stern" : "grin", look: 0.5, armR: "hold", heldR: f < 246 ? K.chainHeld : K.padlockHeld, armL: f > 250 ? "hip" : "hold", hk: "c" + (f < 246) }));
    if (f >= 246 && f < 256) out.push(fx("ck", "ck" + q((f - 246) / 10, 0.1), K.burst((f - 246) / 10, "#fff3b0"), r(33.0, RT - 0.4, 25.2), 0.7, 500, 500)); }
  if (s === "D2") { if (f >= 285 && f < 296) out.push(fx("ck2", "ck2" + q((f - 285) / 11, 0.1), K.click(), r(33.8, 26.1, 25.6), 0.9 * (1 - (f - 285) / 11) + 0.3, 400, 400)); }
  if (s === "E") out.push(rival(f, r(32.3, RT + 0.25, 25.7), { expr: "grin", armR: "up", armL: "hip", h: 2.0 }));
  if (s === "F1") { const yell = f > 384; out.push(rival(f, [15.2, 0.1, 21], { expr: yell ? "laugh" : "grin", look: -0.25, armR: yell ? "raise" : "hip", armL: "hip", headTilt: yell ? 5 * Math.sin(f * 0.45) : 0 })); }
  if (s === "F2") out.push(rival(f, [3.5, 0.1, 17.9], { expr: f > 462 ? "laugh" : "grin", look: -0.5, armR: "raise", armL: "hip", headTilt: f > 462 ? 6 : 0 }));
  if (s === "G") { leaves(out, f, [-18, 0, 0], 16, 12, 1.4); streaks(out, f, [-16, 3, 0], 8, 10); }
  if (s === "H") streaks(out, f, r(33, 27, 26), 5, 6);
  if (s === "I1") streaks(out, f, [2, 14, -14], 6, 14);
  if (s === "J") { streaks(out, f, [14, 3, 26], 8, 10); leaves(out, f, [14, 0, 26], 12, 10, 1.6); }
  if (s === "K1" || s === "N") arrows(out, f, windDirAt(f));
  if (s === "K2") streaks(out, f, [-24, 34, -24], 8, 12);
  if (s === "L1") out.push(walker(f, wkAt(f), { mode: "stroll", phase: walk(f, 858, 1, 1.7).phase, expr: "neutral", armR: "out", look: 0.25 }));
  if (s === "L2") { out.push(walker(f, wkAt(f), { expr: "shock", armL: "out", armR: "up", tilt: 9 + 3 * Math.sin(f * 0.8) })); streaks(out, f, [UX, 1.5, 0.6], 6, 4); leaves(out, f, [UX - 1, 0, 0.8], 8, 4, 2); }
  if (s === "L3" || s === "L4") { out.push(walker(f, wkAt(f), { expr: f > 1080 ? "smile" : "relief", armR: "out", look: 0.25 })); streaks(out, f, [UX, 1.5, 0.6], 6, 4); }
  if (s === "M") { leaves(out, f, [0, 4, 0], 18, 16, 2); streaks(out, f, [0, 14, 0], 10, 16);
    if (f >= 1126 && f < 1134) out.push(fx("lt", "lt", K.lightning(), [40, 20, -80], 70, 400, 760, { tint: "#ffffff" })); }
  if (s === "J" && f >= 699 && f < 707) out.push(fx("lt", "lt", K.lightning(), [-10, 18, -40], 50, 400, 760, { tint: "#ffffff" }));
  if (s === "O1") streaks(out, f, r(30, 14, 28), 10, 12);
  if (s === "O2") { for (let i = 0; i < 4; i++) { const f0 = 1296 + i * 9, t = (f - f0) / 14; if (t >= 0 && t < 1) { const a = i * 1.7;
      out.push(fx("bo" + i, "bo", K.bolt(), r(33.6 + Math.cos(a) * (1.4 + 1.2 * t), 26.0 + 0.8 * t - 1.2 * t * t, 25 + Math.sin(a) * 1.4 + 0.8 * t), 0.22, 200, 200, { roll: t * 6 })); } }
  }
  if (s === "O3") streaks(out, f, r(30, 12, 28), 10, 12);
  if (s === "Q" || s === "R") { const R = s === "R"; out.push(rival(f, [WIN[0], 0.02, 12.6], { expr: R ? "shock" : f < 1430 ? "neutral" : "smile_closed", armL: R ? "face" : "out", armR: R ? "face" : "out", blob: false }));
    for (let i = 0; i < 3; i++) { const t = ((f - 1376) / 60 + i * 0.3) % 1; out.push(fx("bd" + i, "bd" + q(t, 0.1), K.bird(t * 3), [WIN[0] - 3 + 6 * t, 4.2 + i * 0.5, 15 + i], 0.35, 200, 200)); } }
  if (s === "S") { out.push(rival(f, [6.0, 0.1, 21], { expr: "dazed", armL: "hip", armR: "hip", h: 2.0 }));
    for (let i = 0; i < 4; i++) { const t = ((f - 1488) / 70 + i * 0.25) % 1; out.push(fx("bd" + i, "bd" + q(t, 0.1), K.bird(t * 3), [lerp(0, 30, t), 9 + i, 20 + i * 3], 0.6, 200, 200)); } }
  if (s === "T") out.push(rival(f, [LOCK1[0] + 1.0, 0.1, LOCK1[2] + 2.0], { expr: f < 1558 ? "dazed" : "pained", look: -0.5, armR: "hold", heldR: K.keyHeld, hk: "k", h: 2.05 }));
  return out;
};
const END = FRAMES - 24;
const blackOut = (f) => (f >= 1371 && f <= 1375 ? [{ draw: (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); } }] : []);
export const hudAt = (f) => {
  const id = shotAt(f).id, out = [...blackOut(f)];
  if (!(f >= 1371 && f <= 1375)) out.push(...capAt(f, ["L4", "R", "T"].includes(id) ? { y: 1500 } : {}));
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
