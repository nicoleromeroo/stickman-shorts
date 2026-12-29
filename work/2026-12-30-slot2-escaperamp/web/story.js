// He Built a Road That Ends in Gravel — 1681 frames (56.0 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// A road builder bulldozes a gravel lane that leaves a mountain highway and runs uphill into nothing. A trucker laughs ("road to nowhere").
// Next trip his trailer is full of logs: mile 1 hot smell, mile 3 smoke, mile 5 the pedal does nothing, he swings into the gravel,
// sinks to the axles and stops. A tow truck pulls him out. "And for once, he's happy he went nowhere."
import { camFromKeys, ss, easeOut, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { H, LX, BEND, RS, BR, arcPt, rampY, truckWorld, truckLocal, WHEELS, CAB_SEAT, SVX, BX, CBX } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1681;
const S = (id, a, b, set = "pass", light = "canyon", shadowR = 30) => ({ id, a, b, set, light, shadowR });
export const SHOTS = [S("A1", 0, 45, "pass", "canyon", 14), S("A2", 46, 90, "pass", "canyon", 40), S("B1", 91, 150, "pass", "canyon", 90), S("B2", 151, 219, "pass", "canyon", 12),
  S("C", 220, 299, "pass", "canyon", 16), S("D1", 300, 375, "pass", "canyon", 30), S("D2", 376, 427, "pass", "canyon", 14), S("E1", 428, 483, "pass", "canyon", 50),
  S("F", 484, 546, "pass", "canyon", 24), S("G1", 547, 575, "pass", "canyon", 24), S("G2", 576, 631, "pass", "canyon", 12), S("H1", 632, 659, "pass", "canyon", 10),
  S("H2", 660, 689, "pass", "canyon", 30), S("I1", 690, 718, "pass", "canyon", 30), S("I2", 719, 766, "cab", "interior", 4), S("I3", 767, 813, "cab", "interior", 4),
  S("J1", 814, 849, "pass", "canyon", 90), S("J2", 850, 917, "pass", "canyon", 8), S("K1", 918, 975, "pass", "canyon", 40), S("K2", 976, 1040, "pass", "canyon", 40),
  S("L", 1041, 1076, "pass", "canyon", 30), S("M1", 1077, 1152, "beach", "day", 14), S("M2", 1153, 1242, "beach", "day", 8),
  S("N1", 1243, 1270, "pass", "canyon", 10), S("N2", 1271, 1333, "pass", "canyon", 30), S("O1", 1334, 1373, "pass", "canyon", 34), S("O2", 1374, 1451, "pass", "canyon", 20),
  S("P1", 1452, 1500, "pass", "canyon", 16), S("P2", 1501, 1535, "pass", "canyon", 12), S("Q", 1536, 1587, "pass", "canyon", 40), S("R1", 1588, 1615, "pass", "canyon", 16),
  S("R2", 1616, 1680, "pass", "canyon", 12)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const FL = [484];
export const flashAt = (f) => Math.max(0, ...FL.map((F) => (f >= F && f < F + 9 ? 1 - (f - F) / 9 : 0)));
const STOP = 1378, SWING = 1050, STOMP = 733;
const KICKS = [{ f: 510, a: 0.25 }, { f: STOMP, a: 0.5 }, { f: SWING, a: 0.45 }, { f: 1250, a: 0.3 }, { f: STOP, a: 0.6 }, { f: 1545, a: 0.25 }];

// ---------- truck timeline ----------
// s = distance along the lane from z = 300 down; s > 800 -> the bend (trip 1) or straight onto the ramp (trip 2)
const lane = (s) => { if (s <= 800) return { x: LX, y: 0, z: 300 - s, yaw: 0, pitch: 0 };
  const a = (s - 800) / (BR + LX), p = arcPt(a); return { x: p[0], y: 0, z: p[2], yaw: a, pitch: 0 }; };
/** trip 2 on the ramp: u = metres past the mouth (z = BEND - u), x eases from the lane to the ramp centre */
const onRamp = (u) => { const z = BEND - u, x = lerp(LX, 5.2, ss((u + 30) / 34)), yaw = -0.18 * Math.sin(Math.PI * clamp((u + 30) / 34));
  const sink = 0.56 * ss((u - 4) / 40), pitch = Math.atan(RS) * ss(u / 14); return { x, y: rampY(z) - sink, z, yaw, pitch, sink }; };
const uStop = 62;
const uAt = (f) => {
  if (f < STOP) { const t = (f - 1243) / (STOP - 1243); return 25 + (uStop - 25) * (1 - (1 - t) * (1 - t)); }
  if (f < 1545) return uStop; return uStop - 6 * ss((f - 1545) / 40); };
const glowAt = (f) => (f < 576 ? 0 : f < 632 ? 0.12 : f < 660 ? 0.35 : f < 690 ? 0.5 : f < 850 ? 0.65 : f < 1041 ? lerp(0.7, 1, ss((f - 850) / 50)) : lerp(1, 0.35, ss((f - 1243) / 250)));
export const truckAt = (f) => {
  let T = null, dist = 0, load = true;
  if (f >= 300 && f < 484) { load = false; const s = 720 + 0.6 * (f - 300); T = lane(s); dist = s; }
  else if (f >= 484 && f < 547) { const s = 0.12 * Math.max(0, f - 500); T = lane(s); dist = s; }
  else if (f >= 547 && f < 632) { const s = 225 + 0.45 * (f - 547); T = lane(s); dist = s; }
  else if (f >= 632 && f < 690) { const s = 345 + 0.55 * (f - 632); T = lane(s); dist = s; }
  else if (f >= 690 && f < 719) { const s = 535 + 0.65 * (f - 690); T = lane(s); dist = s; }
  else if (f >= 814 && f < 918) { const s = 600 + 0.75 * (f - 814); T = lane(s); dist = s; }
  else if (f >= 918 && f < 1041) { const s = f < 976 ? 700 + 0.75 * (f - 918) : 744 + 0.68 * (f - 976); T = lane(Math.min(s, 799)); dist = s; }
  else if (f >= 1041 && f < 1077) { const u = -10 + 0.7 * (f - 1041); T = onRamp(u); dist = 800 + u; }
  else if (f >= 1243) { const u = uAt(f); T = onRamp(u); dist = 800 + u; }
  if (!T) return null;
  return { ...T, vis: true, load, dist, glow: glowAt(f), squat: f >= 505 && f < 530 ? 1 + 0.8 * Math.sin((f - 505) * 0.5) * (1 - (f - 505) / 25) : 1 };
};
const dozZ = (f) => (f < 46 ? -644 - 0.08 * f : f < 220 ? -598 - 0.11 * (f - 46) : -650);
export const worldAt = (f) => ({ truck: truckAt(f), doz: { vis: true, z: dozZ(f), wave: f < 220 }, tow: f >= 1536 ? { vis: true, z: -527 + 3 * ss((f - 1545) / 40) } : null,
  pedal: f < STOMP ? 0.15 * Math.max(0, Math.sin((f - 719) * 0.35)) : 1, speed: f < 767 ? 58 : lerp(58, 82, ss((f - 770) / 38)) + 0.8 * Math.sin(f * 0.9) });

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const RP = (x, dy, z) => [x, rampY(z) + dy, z]; // point above the ramp surface
const CAMS = {
  A1: { m: "L", keys: [C(0, RP(12.5, 7.2, -693), RP(4.8, 0.6, -641), 46, -3), C(45, RP(12.2, 7.0, -692), RP(4.8, 0.7, -643), 46, 0, ss)] },
  A2: { m: "L", keys: [C(46, RP(14, 9, -690), RP(4, 0, -585), 46, 0), C(90, RP(13, 10, -688), RP(4, 0, -575), 46, 2, ss)] },
  B1: { m: "L", keys: [C(91, [34, 62, -400], [-2, 0, -545], 46, 0), C(150, [30, 58, -415], [-2, 0, -550], 46, -3, ss)] },
  B2: { m: "L", keys: [C(151, RP(9.6, 1.2, -607), RP(5.0, 0.9, -615), 44, 0), C(219, RP(9.0, 1.0, -611), RP(5.0, 0.9, -620), 42, 3, ss)] },
  C: { m: "L", keys: [C(220, [4.6, 1.8, BEND + 21.5], [8.4, 2.1, BEND + 12.5], 46, 0), C(299, [4.9, 1.75, BEND + 20.5], [8.4, 2.1, BEND + 12.5], 44, -2, ss)] },
  D1: { m: "L", keys: [C(300, [7.4, 1.9, BEND + 7.5], [4.2, 2.1, BEND + 50], 50, 0), C(375, [7.2, 1.85, BEND + 7.0], [2.6, 2.3, BEND + 24], 52, 2, ss)] },
  D2: { m: "T", keys: [C(376, [3.9, 2.35, 0.6], [1.1, 2.4, 2.9], 44, 0), C(427, [3.6, 2.3, 1.0], [1.1, 2.4, 2.9], 42, -3, ss)] },
  E1: { m: "L", keys: [C(428, [-1, 8, BEND - 52], [-2, 1.5, BEND - 12], 50, 0), C(483, [-3, 7, BEND - 50], [-6, 1.5, BEND - 26], 50, 2, ss)] },
  F: { m: "T", keys: [C(484, [4.6, 3.6, 20], [0.4, 2.6, 13.5], 46, 0), C(546, [4.4, 3.2, 6.5], [0.4, 2.4, 2.5], 46, -2, ss)] },
  G1: { m: "L", keys: [C(547, [7.2, 0.8, 50], [2.6, 2.0, 78], 48, 0), C(575, [7.0, 0.8, 50.5], [2.4, 2.2, 64], 50, -3, ss)] },
  G2: { m: "T", keys: [C(576, [3.3, 2.5, 3.7], [0.55, 2.45, 3.3], 44, 0), C(631, [3.0, 2.45, 3.6], [0.55, 2.45, 3.3], 40, 3, ss)] },
  H1: { m: "T", keys: [C(632, [2.7, 0.7, 3.4], [1.12, 0.52, 5.6], 46, 0), C(659, [2.6, 0.65, 3.6], [1.12, 0.52, 5.6], 44, -2, ss)] },
  H2: { m: "T", keys: [C(660, [11, 2.8, 2], [0, 1.4, 10], 50, 0), C(689, [10.5, 2.6, 4], [0, 1.4, 11], 50, 2, ss)] },
  I1: { m: "L", keys: [C(690, [4.9, 0.9, -263], [2.0, 2.2, -238], 50, 0), C(718, [5.2, 0.85, -262.5], [2.0, 2.4, -248], 54, -4, easeOut)] },
  I2: { m: "W", keys: [C(719, [CBX + 2.2, 0.75, -0.2], [CBX + 0.25, 0.42, -0.5], 34, 0), C(766, [CBX + 2.0, 0.7, -0.25], [CBX + 0.25, 0.4, -0.5], 32, 3, ss)] },
  I3: { m: "W", keys: [C(767, [CBX + 0.05, 1.56, 0.42], [CBX, 1.55, -0.43], 44, 0), C(813, [CBX + 0.02, 1.55, 0.3], [CBX, 1.55, -0.43], 42, -4, ss)] },
  J1: { m: "L", keys: [C(814, [26, 40, -250], [1.8, 0, -345], 48, 0), C(849, [24, 37, -262], [1.8, 0, -360], 48, 2, ss)] },
  J2: { m: "T", keys: [C(850, [2.2, 0.78, 4.2], [1.12, 0.5, 5.0], 40, 0), C(917, [2.05, 0.72, 4.35], [1.12, 0.5, 5.0], 36, 4, ss)] },
  K1: { m: "T", keys: [C(918, [0.35, 3.45, 3.0], [-1.5, 1.2, -45], 52, 0), C(975, [0.35, 3.45, 3.0], [-3, 1.0, -40], 52, 3, ss)] },
  K2: { m: "T", keys: [C(976, [0.35, 3.45, 3.0], [1.2, 1.4, -45], 52, 0), C(1040, [0.4, 3.5, 3.0], [3.2, 1.6, -40], 50, -2, ss)] },
  L: { m: "L", keys: [C(1041, RP(13.5, 2.2, BEND - 15), [4, 1.8, BEND + 10], 52, 0), C(1076, RP(13, 2.4, BEND - 15), [5, 1.6, BEND - 4], 54, -5, easeOut)] },
  M1: { m: "W", keys: [C(1077, [BX + 1.2, 1.3, -2.2], [BX, 1.0, -10], 44, 0), C(1152, [BX + 1.0, 1.2, -2.6], [BX, 0.9, -7], 42, 2, ss)] },
  M2: { m: "W", keys: [C(1153, [BX + 0.7, 0.42, -3.6], [BX, 0.32, -6.6], 40, 0), C(1242, [BX + 0.6, 0.4, -4.0], [BX, 0.3, -6.4], 38, -3, ss)] },
  N1: { m: "T", keys: [C(1243, [2.5, 0.45, -1.2], [1.1, 0.3, 1.3], 46, 0), C(1270, [2.4, 0.42, -1.0], [1.1, 0.3, 1.3], 44, 3, ss)] },
  N2: { m: "T", keys: [C(1271, [10, 2.4, 1], [0, 0.8, 9], 50, 0), C(1333, [9.4, 2.0, 3], [0, 0.8, 10], 48, -3, ss)] },
  O1: { m: "L", keys: [C(1334, RP(6.6, 1.0, -573), RP(5.0, 1.9, -552), 52, 0), C(1373, RP(6.7, 0.95, -572.5), RP(5.0, 1.8, -558), 54, 2, ss)] },
  O2: { m: "L", keys: [C(1374, RP(10.5, 2.8, -555), RP(5.8, 0.8, -562), 46, 0), C(1451, RP(8.4, 0.75, -559.0), RP(6.3, 0.35, -561.2), 42, 3, ss)] },
  P1: { m: "L", keys: [C(1452, RP(11.6, 1.8, -553.2), RP(8.4, 1.5, -558.0), 46, 0), C(1500, RP(11.3, 1.75, -553.8), RP(8.4, 1.5, -558.0), 44, -2, ss)] },
  P2: { m: "L", keys: [C(1501, RP(10.3, 1.95, -555.6), RP(8.4, 1.85, -558.0), 42, 0), C(1535, RP(10.1, 1.95, -555.9), RP(8.4, 1.85, -558.0), 40, 2, ss)] },
  Q: { m: "L", keys: [C(1536, RP(24, 7, -506), RP(8, 0.5, -546), 48, 0), C(1587, RP(23, 6.4, -508), RP(8, 0.5, -544), 48, -2, ss)] },
  R1: { m: "L", keys: [C(1588, RP(11.5, 1.9, -543.0), RP(8.9, 1.4, -552.2), 46, 0), C(1615, RP(11.3, 1.85, -543.8), RP(8.9, 1.4, -552.2), 44, 2, ss)] },
  R2: { m: "L", keys: [C(1616, RP(10.2, 1.95, -547.2), RP(8.3, 1.85, -550.6), 42, 0), C(1680, RP(9.8, 1.9, -548.4), RP(8.3, 1.85, -550.6), 36, 4, ss)] },
};
export const camAt = (f) => { const s = shotAt(f), c = CAMS[s.id], kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  const r = camFromKeys(c.keys, f, { kicks });
  if (c.m === "W") return r;
  if (c.m === "L") return { ...r, pos: H(r.pos), look: H(r.look) };
  const T = truckAt(f) || truckAt(s.a); return { ...r, pos: truckWorld(T, r.pos), look: truckWorld(T, r.look) }; };
const DOF = { A1: [0, 0], B2: [6.5, 7], C: [9.6, 8], D2: [2.9, 11], G2: [2.6, 11], H1: [2.6, 10], I2: [0.8, 12], I3: [0.85, 12], J2: [1.4, 13], M2: [3.5, 9],
  N1: [2.6, 10], P1: [6.5, 8], P2: [2.6, 11], R1: [5.5, 8], R2: [3.6, 11] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  const draw = opt.bust ? K.bust(K.person(o, opts), opt.bust) : K.person(o, opts);
  return { id, key: id + JSON.stringify(opts) + (opt.bust || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const builder = (f, pos, o = {}) => person("bld", K.BUILDER, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.hiVis, h: 1.95, ...o });
const trucker = (f, pos, o = {}) => person("trk", K.TRUCKER, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.checks, h: 2.0, ...o });
const G = (x, z, dy = 0.03) => H([x, rampY(z) + dy, z]);           // a ground point on the pass (ramp-aware), in world coords
const BLD_C = [7.0, BEND + 13];
const smokeFrom = (out, f, T, n, size = 1.4, trail = 3.5) => { WHEELS.forEach((w, i) => { if (i >= n) return; for (let j = 0; j < 2; j++) { const t = ((f / 18) + j * 0.5 + i * 0.13) % 1;
  const p = truckWorld(T, [w[0] * 1.15, 0.6 + 0.9 * t, w[2] + 0.4 + trail * t]); out.push(fx("sm" + i + "_" + j, "sm" + q(t, 0.1), K.smoke(q(t, 0.1)), p, size * (0.5 + t), 400, 300)); } }); };
const sprayFrom = (out, f, T, front = 2) => { WHEELS.forEach((w, i) => { if (i >= front) return; const t = (f / 6 + i * 0.5) % 1;
  out.push(fx("gs" + i, "gs" + q(t, 0.1), K.spray(q(t, 0.1), i), truckWorld(T, [w[0] * 1.2, 0.0, w[2] + 0.6]), 2.4, 500, 300)); }); };
export const actorsAt = (f, camPos) => {
  const s = shotAt(f).id, out = [], st = worldAt(f), T = st.truck;
  const dz = st.doz.z, seat = G(5.2, dz, 2.1 + 0.25).map((v, i) => v + [0, 0, 1.0][i]);
  // bulldozer driver + exhaust + tumbling stones
  if (["A1", "A2", "B2"].includes(s)) { out.push(builder(f, seat, { expr: f < 30 ? "stern" : "smile_closed", bust: 600, h: 1.7, armL: "hold", armR: "hold", blob: false }));
    for (let i = 0; i < 3; i++) { const t = ((f / 22) + i / 3) % 1; out.push(fx("ex" + i, "ex" + q(t, 0.1), K.exhaust(q(t, 0.1)), G(5.8, dz - 1.3 + 0.0, 3.2 + 2.2 * t), 0.6 + 0.8 * t, 200, 200)); }
    for (let i = 0; i < 3; i++) { const t = (f / 7 + i / 3) % 1; out.push(fx("gw" + i, "gw" + q(t, 0.1), K.spray(q(t, 0.1), i), G(3.9 + i * 1.3, dz - 4.6, 0.6), 1.8, 500, 300)); } }
  if (s === "C") { out.push(builder(f, G(...BLD_C), { expr: f < 262 ? "smile_closed" : "grin", armL: "hip", armR: f < 262 ? "hip" : "raise", look: -0.25 })); }
  if (s === "D1") { out.push(builder(f, G(...BLD_C), { expr: f < 345 ? "smile" : "neutral", armL: "hip", armR: f < 330 ? "raise" : "hip", look: 0.5 })); }
  if (T && ["D1", "D2", "E1", "F", "G2", "K2"].includes(s)) {
    const leaning = s === "D2"; const seatP = leaning ? [1.42, 1.55, 2.9] : s === "G2" ? [0.55, 1.28, 3.3] : CAB_SEAT;
    out.push(trucker(f, truckWorld(T, seatP), { expr: s === "D2" ? "laugh" : s === "G2" ? (f < 600 ? "neutral" : "nervous") : s === "K2" ? "shock" : s === "D1" ? "grin" : "smile_closed",
      armR: leaning ? "out" : s === "E1" ? "raise" : undefined, armL: leaning ? "raise" : undefined, bust: 560, h: 1.75, blob: false, headTilt: leaning ? 4 * Math.sin(f * 0.5) : 0, look: leaning ? 0.5 : 0 })); }
  if (s === "D2") { /* builder far behind, small */ out.push(builder(f, G(...BLD_C), { expr: "neutral", armL: "hip", armR: "hip" })); }
  if (s === "G2") { for (let i = 0; i < 3; i++) { const t = ((f - 576) / 40 + i / 3) % 1; out.push(fx("wp" + i, "wp" + q(t, 0.1), K.wisp(q(t, 0.1)), truckWorld(T, [1.5 + 0.15 * i, 0.9 + 0.7 * t, 4.3 + 0.4 * i]), 0.6, 200, 400)); } }
  if (s === "H1") smokeFrom(out, f, T, 5, 0.7, 2.0);
  if (s === "H2" || s === "I1") smokeFrom(out, f, T, 10, s === "I1" ? 1.6 : 1.4, 4.5);
  if (s === "J1") { for (let i = 0; i < 14; i++) { const p = truckWorld(T, [0, 1.0, 20 + i * 5]); out.push(fx("tr" + i, "tr" + Math.min(9, Math.floor(i * 0.7)), K.smoke(Math.min(0.9, 0.2 + i * 0.05)), p, 3 + i * 0.35, 400, 300)); } }
  if (s === "J2") { smokeFrom(out, f, T, 4, 0.6, 1.5); for (let i = 0; i < 5; i++) { const t = ((f / 7) + i / 5) % 1; out.push(fx("sp" + i, "sp" + q(t, 0.2), K.spark(t), truckWorld(T, [1.35 + 0.3 * t, 0.25 + 0.2 * t - 0.4 * t * t, 5.0 + 0.6 * t + i * 0.1]), 0.18, 200, 200)); } }
  if (s === "K1" || s === "K2") smokeFrom(out, f, T, 2, 1.0, 3);
  if (s === "K2") { out.push(builder(f, G(...BLD_C), { expr: "shock", armL: "up", armR: "up" })); }
  if (s === "L") { smokeFrom(out, f, T, 6, 1.4, 3); if (f >= SWING - 6) sprayFrom(out, f, T, 2); out.push(builder(f, G(...BLD_C), { expr: "shock", armL: "face", armR: "out", look: 0.5 })); }
  if (s === "M1" || s === "M2") { const z = s === "M1" ? -12 + 5.5 * ss((f - 1077) / 75) : -6.9 + 0.7 * easeOut((f - 1153) / 89), sink = s === "M1" ? 0.12 : 0.12 + 0.2 * ss((f - 1153) / 70);
    const ph = (f * (s === "M1" ? 0.09 : 0.06 * (1 - 0.6 * ss((f - 1153) / 80)))) % 1;
    out.push(person("run", K.RUNNER, [BX, -sink, z], { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5) + (s === "M2" ? -3 : 0), mode: "stroll", phase: ph, expr: s === "M1" ? "smile" : f < 1195 ? "nervous" : "pained", h: 1.85, ground: 0.02, blob: false }));
    for (let i = 0; i < 4; i++) { const t = ((f / 12) + i / 4) % 1; out.push(fx("sd" + i, "sd" + q(t, 0.1), K.dust(q(t, 0.1), "#f6dca8"), [BX + (i % 2 ? 0.25 : -0.25), 0.02, z + 0.3 + 0.2 * t], 0.35 + 0.3 * t, 400, 300)); } }
  if (s === "I2") { const down = f >= STOMP ? 1 : 0.15 * Math.max(0, Math.sin((f - 719) * 0.35)); const y = f < STOMP - 3 ? 0.62 + 0.08 * Math.sin((f - 719) * 0.4) : f < STOMP ? lerp(0.62, 0.26, (f - STOMP + 3) / 3) : 0.24;
    out.push(fx("boot", "boot", K.boot(), [CBX + 0.25, y, -0.42], 0.42, 400, 300, { rotY: Math.PI / 2 })); }
  if (["N1", "N2", "O1"].includes(s) && T) { sprayFrom(out, f, T, s === "O1" ? 2 : 4); smokeFrom(out, f, T, 4, 1.0, 2.5); }
  if (s === "O2" && T) { const t = (f - STOP) / 30; if (t > 0 && t < 1) for (let i = 0; i < 3; i++) out.push(fx("du" + i, "du" + q(t, 0.1), K.dust(q(t, 0.1)), truckWorld(T, [(i - 1) * 1.4, 0.2, 0.6 + i]), 1.6 + 1.2 * t, 400, 300)); smokeFrom(out, f, T, 2, 0.8, 1.5); }
  if (s === "O1" || s === "O2" || s === "P1" || s === "P2" || s === "Q" || s === "R1" || s === "R2") { /* builder runs over later */ }
  if (s === "P1" || s === "P2") { const shake = 2.5 * Math.sin(f * 1.7) * (s === "P1" ? 1 : 0.3);
    out.push(trucker(f, G(8.4, -558.0), { expr: s === "P1" ? "dazed" : f < 1515 ? "relief_open" : "relief", tilt: shake, armL: s === "P2" ? "face" : "out", armR: s === "P1" ? "out" : "hip" }));
    if (s === "P1") out.push(fx("shk", "shk", K.shakeLines(), G(8.4, -558.0, 0.4), 2.0, 600, 800)); }
  if (s === "Q") { out.push(trucker(f, G(8.2, -546), { expr: "smile", armL: "hip", armR: "hip", h: 2.0 })); out.push(builder(f, G(9.0, -548), { expr: "smile_closed", armL: "hip", armR: "raise" })); }
  if (s === "R1" || s === "R2") { out.push(builder(f, G(9.6, -553.2), { expr: s === "R1" ? "smile_closed" : "grin", armL: "hip", armR: "hip", look: -0.25 }));
    out.push(trucker(f, G(8.3, -550.6), { expr: s === "R1" ? "smile_closed" : f < 1640 ? "smile" : "grin", armR: s === "R2" && f > 1630 ? "raise" : "hip", armL: "hip", look: 0.25 })); }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const out = [...capAt(f)];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
