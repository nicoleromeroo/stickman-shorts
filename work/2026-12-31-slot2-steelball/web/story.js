// She Hung a Steel Ball in Her Skyscraper — 1716 frames (57.2 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// An engineer lowers a 660-tonne golden ball into the glass crown of her tower. Her rival in the pink tower next door laughs ("Nice Christmas
// ornament!"). Calm days: his top floor full of diners, hers full of ball. Breeze (soup ripples), storm (tower sways, glasses slide), typhoon
// (160 km/h, diners green). Her ball swings, lags behind the tower and pushes back, pistons soak it up: her soup barely moves, his waiter
// slides past tray first. "Next Christmas, he wants an ornament too."
import { camFromKeys, ss, easeOut, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { TOP, HX, HTOP, PX, BALL_R, swayAt, windAt, HERW, HISW, ballLocal, HTABLES, HERTABLES } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1716;
const S = (id, a, b, set, light, shadowR = 30, g = {}) => ({ id, a, b, set, light, shadowR, ...g });
// g: {her, his} = sway gain used for this shot (world + camera + cards)
export const SHOTS = [
  S("A1", 0, 58, "city", "washed", 40), S("A2", 59, 120, "city", "washed", 30), S("B1", 121, 184, "city", "washed", 24), S("B2", 185, 245, "city", "washed", 200),
  S("C", 246, 300, "city", "washed", 24), S("D1", 301, 342, "city", "washed", 60), S("D2", 343, 378, "city", "washed", 20), S("E", 379, 424, "city", "washed", 14),
  S("F1", 425, 456, "city", "washed", 200), S("F2", 457, 528, "city", "washed", 24), S("G", 529, 586, "city", "washed", 14), S("H", 587, 636, "city", "washed", 40),
  S("I1", 637, 668, "city", "washed", 20), S("I2", 669, 710, "city", "washed", 6, { his: 2 }),
  S("J1", 711, 746, "city", "storm", 200), S("J2", 747, 790, "city", "storm", 200, { his: 1.6 }), S("J3", 791, 832, "city", "storm", 6, { his: 2 }),
  S("K1", 833, 868, "city", "stormdark", 40), S("K2", 869, 910, "city", "stormdark", 200, { his: 1.5 }), S("K3", 911, 953, "city", "stormdark", 60, { his: 1.5 }),
  S("L1", 954, 1012, "city", "stormdark", 24, { his: 2.4 }), S("L2", 1013, 1048, "city", "stormdark", 12, { his: 2.4 }), S("L3", 1049, 1083, "city", "stormdark", 12, { his: 2.4 }),
  S("M", 1084, 1132, "city", "stormdark", 24), S("N1", 1133, 1175, "park", "day", 14), S("N2", 1176, 1210, "park", "day", 10), S("N3", 1211, 1245, "park", "day", 10),
  S("O1", 1246, 1306, "city", "stormdark", 60, { her: 5 }), S("O2", 1307, 1380, "city", "stormdark", 40, { her: 5 }),
  S("P1", 1381, 1415, "city", "stormdark", 10), S("P2", 1416, 1450, "city", "stormdark", 14), S("Q", 1451, 1515, "city", "stormdark", 24), S("R", 1516, 1572, "city", "stormdark", 8),
  S("S1", 1573, 1610, "city", "stormdark", 24, { his: 3 }), S("S2", 1611, 1646, "city", "stormdark", 14, { his: 3 }), S("T", 1647, 1716, "city", "stormdark", 16, { his: 1.5 }),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const FL = [836, 925, 1100];
export const flashAt = (f) => Math.max(0, ...FL.map((F) => (f >= F && f < F + 7 ? 0.8 * (1 - (f - F) / 7) : 0)));
const KICKS = [{ f: 118, a: 0.35 }, { f: 836, a: 0.5 }, { f: 1100, a: 0.3 }, { f: 1600, a: 0.3 }];
const gains = (f) => { const s = shotAt(f); return { her: s.her ?? 1, his: s.his ?? 1 }; };
const liftAt = (f) => (f < 59 ? lerp(21, 13, ss(f / 58)) : f < 121 ? lerp(13, 0, easeOut((f - 59) / 58)) : 0);
const slideAt = (f) => { const w = windAt(f); if (f < 782) return 0; if (f < 833) return 0.5 * ss((f - 782) / 40) * Math.sin((f - 782) * 0.075 + 0.2); return 0.6 * Math.sin((f - 782) * 0.075); };
const swingAt = (f) => { // playground: pushed at the wrong moment -> the swing slows right down
  const t = f - 1133, A = f < 1150 ? 0.62 : f < 1200 ? lerp(0.62, 0.25, ss((f - 1150) / 50)) : lerp(0.25, 0.04, ss((f - 1200) / 40));
  return A * Math.sin(t * 0.115); };
export const worldAt = (f) => { const g = gains(f); return { herGain: g.her, hisGain: g.his, lift: liftAt(f), crane: f < 121, slide: slideAt(f), swing: swingAt(f) }; };

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const T0 = TOP, R0 = HTOP; // floors
const CAMS = {
  // m: W = world, H = rides her tower, S = rides his tower
  A1: { m: "W", keys: [C(0, [9, T0 + 34, 12], [0, T0 + 22, 0], 74, -3), C(58, [8.6, T0 + 32.5, 11.4], [0, T0 + 17, 0], 72, -1, ss)] },
  A2: { m: "H", keys: [C(59, [9.5, T0 + 2.6, 11.5], [0, T0 + 15, 0], 50, 0), C(120, [9.0, T0 + 2.2, 11.0], [0, T0 + 11, 0], 48, 3, ss)] },
  B1: { m: "H", keys: [C(121, [4.6, T0 + 0.6, 6.2], [0, T0 + 9.5, 0], 54, 0), C(184, [4.4, T0 + 0.55, 6.6], [0, T0 + 10.5, 0], 52, -2, ss)] },
  B2: { m: "W", keys: [C(185, [32, T0 + 16, 42], [0, T0 + 10, 0], 46, 0), C(245, [95, T0 - 50, 230], [0, T0 - 120, 0], 46, 2, ss, [[60, T0 - 5, 115]])] },
  C: { m: "H", keys: [C(246, [12.5, T0 + 9, 12.5], [-1, T0 + 2.5, -1], 48, 0), C(300, [12.2, T0 + 8.0, 12.8], [-1, T0 + 3, -1], 46, 2, ss)] },
  D1: { m: "H", keys: [C(301, [-9.2, T0 + 2.1, 4.2], [HX + 14, HTOP + 1.4, 1.5], 22, 0), C(342, [-9.6, T0 + 2.05, 4.1], [HX + 14, HTOP + 1.5, 1.5], 18, -2, ss)] },
  D2: { m: "S", keys: [C(343, [18.6, 1.6, 1.5], [13.0, 0.95, 1.5], 40, 0), C(378, [18.3, 1.6, 1.5], [13.0, 1.0, 1.5], 38, 2, ss)] },
  E: { m: "S", keys: [C(379, [16.7, 1.6, 1.6], [13.0, 1.2, 1.5], 40, 0), C(424, [16.3, 1.6, 1.6], [13.0, 1.25, 1.5], 36, -4, ss)] },
  F1: { m: "W", keys: [C(425, [-30, T0 + 30, 170], [-32, T0 - 30, 0], 48, 0), C(456, [-26, T0 + 28, 160], [-32, T0 - 28, 0], 48, 1, ss)] },
  F2: { m: "S", keys: [C(457, [9.2, 1.75, 6.4], [5.4, 1.25, 2.6], 46, 0), C(528, [8.8, 1.7, 6.1], [5.0, 1.25, 2.4], 44, -2, ss)] },
  G: { m: "H", keys: [C(529, [12.6, T0 + 2.0, 10.2], [6.5, T0 + 2.6, 3.6], 48, 0), C(586, [12.3, T0 + 1.95, 10.0], [6.5, T0 + 2.8, 3.6], 46, 2, ss)] },
  H: { m: "W", keys: [C(587, [HX - 26, R0 + 16, 44], [HX + 14, R0 + 9, 4], 46, 0), C(636, [HX - 24, R0 + 15, 42], [HX + 14, R0 + 10, 4], 44, -2, ss)] },
  I1: { m: "S", keys: [C(637, [3, 13, 22], [10, 13.5, 10], 44, 0), C(668, [3.4, 12.8, 21], [10, 13.6, 10], 42, 3, ss)] },
  I2: { m: "S", keys: [C(669, [6.5, 2.0, -6.6], [5.75, 1.1, -4.8], 40, 0), C(710, [6.45, 1.9, -6.4], [5.75, 1.1, -4.8], 36, -2, ss)] },
  J1: { m: "W", keys: [C(711, [-30, T0 - 20, 150], [-32, T0 - 10, 0], 50, 0), C(746, [-27, T0 - 22, 140], [-32, T0 - 8, 0], 50, -2, ss)] },
  J2: { m: "W", keys: [C(747, [HX + 70, R0 + 8, 70], [HX, R0 - 30, 0], 52, 0), C(790, [HX + 66, R0 + 6, 66], [HX, R0 - 28, 0], 52, 3, ss)] },
  J3: { m: "S", keys: [C(791, [7.6, 1.85, -6.9], [6.2, 1.15, -5.0], 44, 0), C(832, [7.55, 1.8, -6.8], [6.3, 1.15, -5.0], 42, 4, ss)] },
  K1: { m: "W", keys: [C(833, [HX - 40, HTOP + 26, 95], [-26, HTOP + 4, 0], 50, 0), C(868, [HX - 37, HTOP + 24, 90], [-26, HTOP + 5, 0], 48, -5, ss)] },
  K2: { m: "W", keys: [C(869, [-20, T0 + 40, 150], [-32, T0 - 20, 0], 50, 0), C(910, [-14, T0 + 34, 140], [-32, T0 - 16, 0], 48, 3, ss)] },
  K3: { m: "W", keys: [C(911, [HX + 40, R0 - 6, 46], [HX + 4, R0 + 2, 0], 50, 0), C(953, [HX + 38, R0 - 4, 44], [HX + 4, R0 + 3, 0], 48, -4, ss)] },
  L1: { m: "S", keys: [C(954, [9.2, 1.75, 6.4], [5.4, 1.25, 2.6], 46, 0), C(1012, [8.8, 1.7, 6.1], [5.0, 1.25, 2.4], 44, 3, ss)] },
  L2: { m: "S", keys: [C(1013, [6.2, 1.7, 0.2], [6, 1.45, 3], 42, 0), C(1048, [6.15, 1.68, 0.4], [6, 1.45, 3], 40, -3, ss)] },
  L3: { m: "S", keys: [C(1049, [9.2, 1.9, -1.6], [7.25, 1.6, -5], 42, 0), C(1083, [9.0, 1.85, -1.8], [7.25, 1.6, -5], 40, 3, ss)] },
  M: { m: "H", keys: [C(1084, [11.5, T0 + 3.5, 9.5], [0, T0 + 8.5, 0], 48, 0), C(1132, [11.0, T0 + 3.0, 9.8], [0, T0 + 8.8, 0], 46, -2, ss)] },
  N1: { m: "W", keys: [C(1133, [PX + 6.5, 1.7, 3.8], [PX, 1.6, 0], 46, 0), C(1175, [PX + 6.2, 1.65, 3.4], [PX, 1.6, 0], 44, 2, ss)] },
  N2: { m: "W", keys: [C(1176, [PX + 3.4, 1.3, 2.6], [PX, 1.1, 0.6], 44, 0), C(1210, [PX + 3.2, 1.25, 2.5], [PX, 1.1, 0.6], 42, -2, ss)] },
  N3: { m: "W", keys: [C(1211, [PX + 1.8, 1.3, 2.4], [PX, 1.0, 0], 42, 0), C(1245, [PX + 1.7, 1.28, 2.2], [PX, 1.0, 0], 38, 2, ss)] },
  O1: { m: "W", keys: [C(1246, [14, T0 + 4, 92], [0, T0 + 9, 0], 34, 0), C(1306, [12, T0 + 4, 86], [0, T0 + 10, 0], 34, 1, ss)] },
  O2: { m: "W", keys: [C(1307, [3, T0 + 11, 40], [0, T0 + 8, 0], 46, 0), C(1380, [3, T0 + 10.5, 37], [0, T0 + 8.5, 0], 44, -2, ss)] },
  P1: { m: "H", keys: [C(1381, [8.4, T0 + 0.9, 3.6], [3.4, T0 + 4.2, 0], 52, 0), C(1415, [8.1, T0 + 0.9, 3.3], [3.4, T0 + 4.4, 0], 50, 3, ss)] },
  P2: { m: "H", keys: [C(1416, [-8.6, T0 + 1.1, -4.0], [-3.2, T0 + 4.0, 0], 54, 0), C(1450, [-8.2, T0 + 1.1, -3.6], [-3.2, T0 + 4.2, 0], 52, -3, ss)] },
  Q: { m: "H", keys: [C(1451, [13, T0 + 2.2, 10], [0, T0 + 7.5, 0], 50, 0), C(1515, [12.4, T0 + 2.0, 10.4], [0, T0 + 7.8, 0], 48, 2, ss)] },
  R: { m: "H", keys: [C(1516, [9.7, T0 + 1.6, 7.45], [8.5, T0 + 1.25, 6.62], 44, 0), C(1572, [9.6, T0 + 1.58, 7.38], [8.5, T0 + 1.3, 6.62], 40, -2, ss)] },
  S1: { m: "S", keys: [C(1573, [7, 1.7, 11.6], [5, 1.2, 6.5], 44, 0), C(1610, [5.5, 1.7, 11.6], [0.5, 1.2, 6.5], 44, 3, ss)] },
  S2: { m: "S", keys: [C(1611, [0.5, 1.4, 11.0], [-2.6, 1.1, 7.2], 46, 0), C(1646, [-2.5, 1.4, 10.8], [-8.2, 1.1, 7.2], 46, -3, ss)] },
  T: { m: "S", keys: [C(1647, [18.8, 1.6, 1.5], [13.0, 1.0, 1.5], 40, 0), C(1716, [17.4, 1.6, 1.5], [13.0, 1.15, 1.5], 36, 4, ss)] },
};
export const camAt = (f) => { const s = shotAt(f), c = CAMS[s.id], kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b), g = gains(f);
  const r = camFromKeys(c.keys, f, { kicks });
  if (c.m === "W") return r;
  if (c.m === "H") return { ...r, pos: HERW(r.pos, f, g.her), look: HERW(r.look, f, g.her) };
  const P = (p) => HISW([p[0], p[1] + HTOP, p[2]], f, g.his); return { ...r, pos: P(r.pos), look: P(r.look) }; };
const DOF = { D2: [5.6, 9], E: [3.4, 11], G: [5.0, 9], I2: [2.0, 11], J3: [2.3, 11], L2: [2.9, 11], L3: [3.6, 11], N2: [3.6, 9], N3: [2.6, 10], P1: [4.0, 7], P2: [5.0, 6], R: [1.7, 12], S2: [4.5, 9], T: [5.6, 9], A2: [0, 0] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  const draw = opt.bust ? K.bust(K.person(o, opts), opt.bust) : K.person(o, opts);
  return { id, key: id + JSON.stringify(opts) + (opt.bust || "") + (opt.ok || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const engineer = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.herLook, h: 1.9, ...o });
const rival = (f, pos, o = {}) => person("him", o.green ? K.HIMG : K.HIM, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.himLook, h: 1.95, ok: o.green ? "g" : "", ...o });
const HP = (f, x, y, z) => HERW([x, TOP + y, z], f, gains(f).her);        // a point in her crown
const SP = (f, x, y, z) => HISW([x, HTOP + y, z], f, gains(f).his);       // a point in his restaurant
const diners = (out, f, green, list = [0, 1, 2, 3, 4, 5], mood) => { [...list, ...list.map((i) => i + 6)].forEach((j) => { const i = j % 6, [tx, tz] = HTABLES[i], side = (i % 2 ? 1 : -1) * (j >= 6 ? -1 : 1); const o = green ? K.green(K.DINERS[(i + (j >= 6 ? 3 : 0)) % 6]) : K.DINERS[(i + (j >= 6 ? 3 : 0)) % 6];
  const e = green ? (i % 2 ? "pained" : "dazed") : mood ?? ["smile", "laugh", "smile_closed", "grin", "smile", "neutral"][i];
  out.push(person("dn" + j, o, SP(f, tx + side * 1.25, 0.52, tz), { seed: 11 + i, blink: blinkAt(f, 11 + i), tilt: br(f, 11 + i) + (green ? 3 * Math.sin(f * 0.08 + i) : 0), mode: "sit", expr: e, h: 1.55,
    armR: green && i % 2 === 0 ? "face" : i === 1 && !green ? "hold" : undefined, heldR: i === 1 && !green ? K.wineGlass : undefined, ok: green ? "g" : "" })); }); };
const rainFor = (out, f, camPos, n = 3, dens = 40, ang = 0.35) => { const c = camAt(f), d = [c.look[0] - camPos[0], c.look[1] - camPos[1], c.look[2] - camPos[2]], L = Math.hypot(...d);
  for (let i = 0; i < n; i++) { const dist = [5, 10, 18][i], h = dist * 1.3, p = [camPos[0] + d[0] / L * dist, camPos[1] + d[1] / L * dist - h * 0.5, camPos[2] + d[2] / L * dist];
    const t = q(((f * (0.09 + i * 0.02)) + i * 0.33) % 1, 0.05); out.push(fx("rn" + i, "rn" + i + t + ang, K.rain(t, ang, dens), p, h, 600, 1000, { tint: "#ffffff" })); } };
const streaks = (out, f, camPos, n = 3, spread = 10) => { const c = camAt(f); for (let i = 0; i < n; i++) { const t = ((f / 16) + i / n) % 1; const p = [lerp(c.look[0], camPos[0], 0.4) + (t - 0.5) * spread, lerp(c.look[1], camPos[1], 0.4) + (i - 1) * spread * 0.3, lerp(c.look[2], camPos[2], 0.4)];
  out.push(fx("wk" + i, "wk" + q(t, 0.1), K.streak(q(t, 0.1)), p, spread * 0.25, 600, 300)); } };
export const actorsAt = (f, camPos) => {
  const s = shotAt(f).id, out = [], SW = swayAt(f), lt = shotAt(f).light;
  const ballW = HERW(ballLocal(f, liftAt(f)), f, gains(f).her);
  // ---- opening: ball on the crane, she guides it ----
  if (s === "A1") out.push(engineer(f, HP(f, 6.4, 24.3, 6.4), { expr: "stern", armL: "up", armR: "raise", heldR: K.radio, h: 1.9 }));
  if (s === "A2") out.push(engineer(f, HP(f, 6.2, 0.02, 8.2), { expr: f < 105 ? "stern" : "smile", armL: "up", armR: f < 100 ? "raise" : "up", heldR: f < 100 ? K.radio : undefined, look: -0.25 }));
  if (s === "B1") out.push(engineer(f, HP(f, 1.6, 0.02, 3.6), { expr: "smile_closed", armL: "hip", armR: "out", look: -0.5, h: 1.9 }));
  if (s === "C") { out.push(engineer(f, HP(f, 3.6, 0.02, 7.2), { expr: "smile", armL: "hip", armR: "hip", look: -0.25 }));
    out.push(person("wt", K.WAITER, HP(f, -6.4 + 1.2 * ss((f - 246) / 54), 0.02, 4.4), { seed: 21, blink: blinkAt(f, 21), tilt: -6, expr: "nervous", armR: "hold", heldR: K.tray, after: K.bowTie }));
    out.push(person("dn0", K.DINERS[0], HP(f, -8.6 - 1.05, 0.47, 6.4), { seed: 11, mode: "sit", expr: "neutral", h: 1.55 })); out.push(person("dn2", K.DINERS[2], HP(f, 8.6 + 1.05, 0.47, -6.4), { seed: 13, mode: "sit", expr: "nervous", h: 1.55 })); }
  if (s === "D1") { out.push(engineer(f, HP(f, -12.4, 0.02, 3.4), { expr: f < 330 ? "neutral" : "stern", look: -0.5, h: 1.9 }));
    out.push(rival(f, SP(f, 13.0, 0.02, 1.5), { expr: "grin", armR: f > 318 ? "raise" : "hip", armL: "hip" })); }
  if (s === "D2" || s === "E") { const joke = s === "E";
    out.push(rival(f, SP(f, 13.0, 0.02, 1.5), { expr: joke ? (f < 400 ? "grin" : "laugh") : "smile", armR: joke ? "raise" : "raise", armL: joke ? "hold" : "hip", heldR: joke ? K.wineGlass : undefined, headTilt: joke ? 4 * Math.sin(f * 0.5) : 3 * Math.sin(f * 0.3), look: 0.25 }));
    diners(out, f, false, [0, 1]); }
  if (s === "F2") { diners(out, f, false); out.push(person("wt", K.WAITER, SP(f, 2.0 + 2 * ss((f - 457) / 70), 0.02, 6.5), { seed: 21, blink: blinkAt(f, 21), tilt: br(f, 21), mode: "stroll", phase: (f * 0.06) % 1, expr: "smile", armR: "hold", heldR: K.tray, after: K.bowTie }));
    out.push(rival(f, SP(f, 9.5, 0.02, 9.0), { expr: "grin", armL: "hip", armR: "raise", heldR: K.wineGlass })); }
  if (s === "G") out.push(engineer(f, HP(f, 8.4 + 1.05, 0.47, 6.5), { mode: "sit", h: 1.6, expr: f < 560 ? "smile_closed" : "smile", armR: "hold", heldR: K.spoon, look: 0.25 }));
  if (s === "I2" || s === "J3") { const T = HTABLES[0]; const bw = SP(f, T[0] - 0.25, 1.075 + 0.025, T[1] + 0.2); const k = s === "I2" ? 0.5 : 1;
    out.push(fx("rip", "rip" + q((f / 20) % 1, 0.1) + k, K.ripple(k, q((f / 20) % 1, 0.1)), bw, 0.34, 400, 400, { flat: true })); }
  if (s === "I2") out.push(person("dn0", K.DINERS[0], SP(f, 6 - 1.25, 0.52, -5), { seed: 11, mode: "sit", expr: "neutral", h: 1.55, blink: blinkAt(f, 11), armR: "hold", heldR: K.spoon }));
  if (s === "J3") out.push(person("dn0", K.DINERS[0], SP(f, 6 - 1.25, 0.52, -5), { seed: 11, mode: "sit", expr: "shock", h: 1.55, blink: 0, armL: "out", armR: "out" }));
  // ---- weather over the city ----
  const ext = ["H", "I1", "J1", "J2", "K1", "K2", "K3", "O1", "O2"].includes(s);
  if (ext && (lt === "storm" || lt === "stormdark")) rainFor(out, f, camPos, 3, lt === "stormdark" ? 60 : 36, lt === "stormdark" ? 0.6 : 0.3);
  if (["H", "I1", "K1", "K2", "K3"].includes(s)) streaks(out, f, camPos, s === "H" || s === "I1" ? 2 : 4, s === "K2" ? 40 : 12);
  if (s === "K1" && f >= 836 && f < 846) { const c = camAt(f); out.push(fx("bolt", "bolt", K.bolt(), [c.look[0] - 120, c.look[1] - 20, c.look[2] - 260], 160, 300, 520, { tint: "#ffffff" })); }
  if (s === "K1" || s === "K3") { /* his flag only */ }
  // ---- his diners turn green ----
  if (s === "L1") { diners(out, f, true); out.push(person("wt", K.WAITERG, SP(f, -4, 0.02, 6.5), { seed: 21, tilt: 8 * Math.sin(f * 0.07), expr: "nervous", armR: "hold", heldR: K.tray, after: K.bowTie, ok: "g" })); }
  if (s === "L2") { diners(out, f, true, [0, 1]); for (const [i, x, z] of [[0, 6 - 1.25, -5 + 0], [1, 6 + 1.25, 3]]) { const t = ((f / 30) + i * 0.5) % 1; out.push(fx("sw" + i, "sw" + q(t, 0.1), K.swirl(q(t, 0.1)), SP(f, x, 1.85, z), 0.4, 300, 200)); } }
  if (s === "L3") { out.push(rival(f, SP(f, 7.25, 0.02, -5.0), { green: true, expr: "pained", armL: "face", armR: "out", heldR: K.wineGlass, tilt: 6 * Math.sin(f * 0.08) })); diners(out, f, true, [0]);
    for (let i = 0; i < 2; i++) { const t = ((f / 18) + i / 2) % 1; out.push(fx("sm" + i, "sm" + q(t, 0.1), K.swirl(q(t, 0.1)), SP(f, 7.25, 2.25 + 0.1 * i, -5.0), 0.45, 300, 200)); } }
  // ---- her ball swings ----
  if (s === "M") out.push(engineer(f, HP(f, 7.6, 0.02, 7.2), { expr: f < 1105 ? "neutral" : "smile_closed", armL: "hip", armR: "hip", look: -0.5 }));
  if (s === "Q") { out.push(engineer(f, HP(f, 7.8, 0.02, 7.0), { expr: "grin", armL: "hip", armR: "raise", look: -0.5 }));
    const bw = ballW, d = SW.ball; out.push(fx("lbl", "lbl", K.label("1 m"), HERW([0, TOP + 14.0, 3.5], f), 1.3, 600, 200, { tint: "#ffffff" })); }
  if (s === "R") { out.push(fx("ripH", "ripH" + q((f / 20) % 1, 0.1), K.ripple(0.06, q((f / 20) % 1, 0.1)), HP(f, 8.5, 1.075 + 0.025, 6.65), 0.34, 400, 400, { flat: true }));
    out.push(engineer(f, HP(f, 7.57, 0.47, 5.86), { mode: "sit", h: 1.6, expr: f < 1545 ? "smile_closed" : "smile", armR: "hold", heldR: K.spoon, look: 0.25 })); }
  if (s === "O1" || s === "O2") { const sg = Math.sign(SW.her) || 1, sb = Math.sign(SW.ball) || -1;
    if (Math.abs(SW.her) > 0.002) out.push(fx("arT", "arT" + sg, K.arrow(sg, "#ffd21a"), HERW([0, TOP - 4, 24], f, 5), 6, 600, 320));
    if (s === "O2" && Math.abs(SW.ball) > 0.3) out.push(fx("arB", "arB" + sb, K.arrow(sb, "#ff4a3a"), [ballW[0], ballW[1] - 5.5, ballW[2] + 4], 2.6, 600, 320)); }
  if (s === "P1" || s === "P2") { const bl = ballLocal(f, 0), i0 = s === "P1" ? 0 : 4, a = (i0 / 8) * Math.PI * 2;
    const A = [Math.cos(a) * 6.2, 0.3, Math.sin(a) * 6.2], B = [bl[0] + Math.cos(a) * 2.2, bl[1] - TOP - 1.6, Math.sin(a) * 2.2], d = B.map((v, k) => v - A[k]), L = Math.hypot(...d), bodyL = 0.55 * 9.0;
    const m = A.map((v, k) => v + d[k] / L * bodyL);
    for (let i = 0; i < 2; i++) { const t = ((f / 22) + i / 2) % 1; out.push(fx("hs" + i, "hs" + q(t, 0.1), K.steam(q(t, 0.1)), HP(f, m[0] + 0.3 * t, m[1] + 0.25 + 0.6 * t, m[2] + (s === "P1" ? 0.4 : -0.4)), 0.5 + 0.4 * t, 400, 400)); } }
  // ---- playground ----
  if (s === "N1" || s === "N2" || s === "N3") { const a = swingAt(f), seat = [PX, 3.6 - 2.95 * Math.cos(a), -2.95 * Math.sin(a)];
    const slow = f > 1200; out.push(person("kid", K.KID, [seat[0], seat[1] - 0.05, seat[2]], { seed: 31, blink: blinkAt(f, 31), mode: "sit", h: 1.15, expr: f < 1160 ? "grin" : slow ? "neutral" : "shock", armL: "up", armR: "up", blob: false, ground: 0.02 }));
    const toward = Math.cos(f * 0.115) * 0 + (-Math.cos((f - 1133) * 0.115)) > 0; // moving towards +z
    out.push(person("par", K.PARENT, [PX, 0.02, 1.95], { seed: 33, blink: blinkAt(f, 33), tilt: br(f, 33), expr: f < 1200 ? "smile" : "neutral", armR: seat[2] > 0.6 ? "out" : "hold", armL: seat[2] > 0.6 ? "out" : "hip" })); }
  // ---- waiter slides ----
  if (s === "S1" || s === "S2") { const t = (f - 1573) / 73, x = lerp(9, -9, t), z = s === "S1" ? 6.5 : 7.2;
    out.push(person("wt", K.WAITERG, SP(f, x, 0.02, z), { seed: 21, tilt: -18, expr: "shock", armR: "out", armL: "out", heldR: K.tray, after: K.bowTie, roll: 0, ok: "g" }));
    if (s === "S1") diners(out, f, true, [0, 1, 3]); else diners(out, f, true, [1]); }
  if (s === "T") { out.push(rival(f, SP(f, 13.0, 0.02, 1.5), { green: true, expr: f < 1680 ? "nervous" : "smile_closed", armR: "raise", armL: "hip", heldR: K.bauble, look: 0.25, headTilt: 3 }));
    for (let i = 0; i < 2; i++) { const t = ((f / 24) + i / 2) % 1; out.push(fx("spk" + i, "spk" + q(t, 0.1), K.sparkle(q(t, 0.1)), SP(f, 13.6, 2.5 + 0.5 * i, 2.3 + 0.4 * i), 0.3, 200, 200)); } }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const out = [...capAt(f)];
  const s = shotAt(f).id;
  if (s === "K2" || s === "K3") out.push({ text: "160 km/h", y: 1500, size: 110, color: "#ffd21a", alpha: Math.min(1, (f - 869) / 6) });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
