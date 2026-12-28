// Painting Railway Tracks White in a Heatwave — 1744 frames (58.1 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// She rolls white paint onto her rails; the track worker on the next line laughs. 9 AM 25 °C, noon 32, 3 PM 38: his plain rails
// glow, grow and buckle sideways into an S; his train stops before the bend; her train (wedding ribbon) glides past on white rails.
import { camFromKeys, ss, easeOut, easeIn, clamp, lerp, idle, blinkAt, q, walk } from "/engine3d/motion.js";
import * as K from "./props.js";
import { HX, RX, G, RT, BZ0, BZ1, CX, POST, PARA, CAR_B, CAR_W, bendAt } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1744;
const S = (id, a, b, light = "heat", set = "rail", shadowR = 20) => ({ id, a, b, set, light, shadowR });
export const SHOTS = [S("A1", 0, 60, "heatam", "rail", 10), S("A2", 61, 129, "heatam", "rail", 14), S("B1", 130, 180, "heatam", "rail", 40), S("B2", 181, 229, "heatam", "rail", 6),
  S("C", 230, 316, "heatam"), S("D", 317, 387, "heatam", "rail", 8), S("E", 388, 457, "heatam", "rail", 8), S("F", 458, 513, "heatam", "rail", 40),
  S("G1", 514, 560, "heatam", "rail", 30), S("G2", 561, 611, "heatam", "rail", 30), S("H1", 612, 676, "heat", "rail", 8), S("H2", 677, 721, "heat", "rail", 8),
  S("I", 722, 800, "heatpm", "rail", 20), S("J1", 801, 860, "heatpm", "rail", 8), S("J2", 861, 912, "heatpm", "rail", 8), S("K", 913, 951, "heatpm", "rail", 5),
  S("L1a", 952, 1010, "heat", "carpark", 10), S("L1b", 1011, 1067, "heat", "carpark", 8), S("L2", 1068, 1105, "heat", "carpark", 6), S("L3", 1106, 1155, "heat", "carpark", 6),
  S("M1", 1156, 1200, "heatpm", "rail", 8), S("M2", 1201, 1244, "heatpm", "rail", 10), S("N1", 1245, 1293, "heatpm", "rail", 14), S("N2", 1294, 1348, "heatpm", "rail", 14),
  S("O1", 1349, 1388, "heatpm", "rail", 30), S("O2", 1389, 1441, "heatpm", "rail", 50), S("P1", 1442, 1490, "heatpm", "rail", 30), S("P2", 1491, 1524, "heatpm", "rail", 20),
  S("Q1", 1525, 1580, "heatpm", "rail", 40), S("Q2", 1581, 1622, "heatpm", "rail", 20), S("R1", 1623, 1689, "heatpm", "rail", 14), S("R2", 1690, 1743, "heatpm", "rail", 20)];
SHOTS.forEach((s) => (s.sunAt = null));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const FL = [388, 612, 722];
export const flashAt = (f) => Math.max(0, ...FL.map((F) => (f >= F && f < F + 9 ? 1 - (f - F) / 9 : 0)));
const BUCKLE = 1372, STOP = 1522;
const KICKS = [{ f: BUCKLE, a: 0.7 }, { f: 1078, a: 0.35 }, { f: 1300, a: 0.2 }, { f: 1330, a: 0.3 }, { f: STOP, a: 0.35 }];

// ---------- timeline ----------
const paintAt = (f) => (f < 388 ? -0.0125 * f : f < 612 ? -150 - 0.02 * (f - 388) : f < 722 ? -380 - 0.02 * (f - 612) : -720);
const tempAt = (f) => (f < 388 ? 23 : f < 612 ? 25 : f < 722 ? lerp(25, 32, ss((f - 612) / 40)) : lerp(32, 38, ss((f - 722) / 50)));
const clockAt = (f) => (f < 388 ? 8.5 + f / 1200 : f < 612 ? 9 + (f - 388) / 1400 : f < 722 ? 12 + (f - 612) / 1400 : 15 + (f - 722) / 2500);
const heatAt = (f) => (f < 612 ? 0 : f < 722 ? 0.12 * ss((f - 612) / 60) : f < 801 ? lerp(0.12, 0.4, ss((f - 722) / 70)) : f < 913 ? lerp(0.4, 0.85, ss((f - 801) / 90)) : 0.9);
const buckleAt = (f) => (f < 1294 ? 0 : f < BUCKLE - 6 ? 0.06 * ss((f - 1294) / 60) : f < BUCKLE + 14 ? lerp(0.06, 1, easeOut((f - BUCKLE + 6) / 20)) : 1);
const shakeAt = (f) => (f < 1245 ? 0 : f < BUCKLE + 14 ? 0.6 + 0.4 * ss((f - 1245) / 100) : Math.max(0, 1 - (f - BUCKLE - 14) / 20));
export const hisZ = (f) => { if (f >= 514 && f <= 611) return -62 + 1.25 * (f - 514); if (f >= 1442) { const t = clamp((f - 1442) / (STOP - 1442)); return -116 - 110 * Math.pow(1 - t, 2); } return null; };
export const herZ = (f) => (f >= 1525 ? -112 + 1.0 * (f - 1525) : null);
const herPos = (f) => [RX + G + 0.85, 0.3, paintAt(f) + 0.35];
const rollerAt = (f) => { if (f > 721) return null; const hp = herPos(f), z = paintAt(f), bob = 0.03 * Math.sin(f * 0.5);
  return { head: [RX + G, RT + 0.11, z], hand: [hp[0] - 0.06, 1.12 + bob, hp[2] - 0.14] }; };
export const worldAt = (f) => ({ paint: paintAt(f), temp: tempAt(f), clock: clockAt(f), heat: heatAt(f), buckle: buckleAt(f), shake: shakeAt(f),
  stretch: clamp((f - 915) / 34), his: hisZ(f) != null ? { vis: true, z: hisZ(f) } : null, her: herZ(f) != null ? { vis: true, z: herZ(f) } : null, ribbon: true, roller: rollerAt(f) });

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const PZ = (f) => [0, 0, paintAt(f)];
const HIM_C = [-4.1, 0.12, -10.4], HIM_N = [-4.2, 0.12, -80], HIM_P = [-4.3, 0.12, -101];
const CAMS = {
  A1: { T: PZ, keys: [C(0, [RX + G + 0.15, 2.0, -3.3], [RX + G + 0.55, 0.45, 2.0], 52, -3), C(60, [RX + G + 0.2, 1.9, -2.9], [RX + G + 0.55, 0.45, 2.0], 50, -1, ss)] },
  A2: { T: PZ, keys: [C(61, [RX - 3.2, 2.2, -6.5], [RX + 1.0, 1.0, 1.5], 50, 2), C(129, [RX - 2.4, 2.6, -7.5], [RX + 1.0, 1.0, 1.5], 50, -1, ss)] },
  B1: [C(130, [RX + 0.6, 3.2, 16], [RX, 0.4, -160], 24, 0), C(180, [RX + 0.4, 3.6, 13], [RX, 0.4, -160], 22, 1, ss)],
  B2: { T: PZ, keys: [C(181, [RX - 0.6, 1.9, -2.4], [RX + G + 0.1, 0.5, 0.6], 40, 3), C(229, [RX - 0.45, 1.8, -2.1], [RX + G + 0.1, 0.5, 0.6], 38, -1, ss)] },
  C: [C(230, [-6.4, 1.5, -15.2], [1.0, 1.1, -3.5], 46, 0), C(316, [-6.1, 1.55, -14.6], [1.0, 1.1, -3.5], 44, 1, ss)],
  D: [C(317, [-3.4, 1.8, -12.6], [-4.1, 1.75, -10.4], 40, 0), C(387, [-3.5, 1.8, -12.2], [-4.1, 1.75, -10.4], 38, -4, ss)],
  E: [C(388, [7.2, 2.7, -14.9], [5.4, 2.65, -18], 52, 0), C(457, [6.9, 2.7, -15.4], [5.4, 2.65, -18], 52, 2, ss)],
  F: [C(458, [0, 0.95, 8], [0, 0.6, -70], 44, 0), C(513, [0, 1.15, 5.5], [0, 0.6, -70], 44, 0, ss)],
  G1: [C(514, [HX - 2.6, 0.7, 10], [HX, 1.9, -30], 48, 0), C(560, [HX - 2.8, 0.75, 9.5], [HX, 2.0, -20], 50, -3, ss)],
  G2: [C(561, [-9.5, 1.5, 7], [-3.6, 1.5, -1.5], 48, 0), C(611, [-9.2, 1.6, 6.2], [-3.6, 1.5, -1.5], 46, 2, ss)],
  H1: [C(612, [7.6, 1.2, -14.4], [5.4, 2.4, -18], 46, 0), C(676, [7.2, 1.3, -15.0], [5.4, 2.5, -18], 44, -2, ss)],
  H2: { T: PZ, keys: [C(677, [RX + G + 2.6, 1.5, -2.6], [RX + G + 0.4, 1.0, 0.4], 44, 0), C(721, [RX + G + 2.3, 1.45, -2.2], [RX + G + 0.4, 1.0, 0.4], 42, 2, ss)] },
  I: [C(722, [9.8, 1.6, -10], [3.6, 5.5, -22], 58, 0), C(800, [9.4, 1.5, -10.6], [3.6, 6.5, -22], 56, -2, ss)],
  J1: [C(801, [HX + 0.3, 0.95, -22], [HX - G, 0.55, -33], 42, 0), C(860, [HX + 0.25, 0.85, -23.5], [HX - G, 0.55, -33], 40, 3, ss)],
  J2: [C(861, [HX - 2.4, 0.8, -40], [HX - G, 0.6, -45.5], 44, 0), C(912, [HX - 2.1, 0.75, -41], [HX - G, 0.6, -45.5], 42, -2, ss)],
  K: [C(913, [HX + G + 0.75, 0.82, -29.2], [HX + G, 0.56, -30], 36, 0), C(951, [HX + G + 0.65, 0.8, -29.4], [HX + G, 0.56, -30], 34, 2, ss)],
  L1a: [C(952, [CX + 0.8, 4.2, 9.8], [CX, 0.5, 0], 60, 0), C(1010, [CX + 0.3, 3.9, 9.0], [CX, 0.5, 0], 60, 1, ss)],
  L1b: [C(1011, [CX + 0.2, 2.6, 4.2], [CX - 1.0, 1.3, 0.2], 46, 0), C(1067, [CX - 0.3, 2.5, 3.6], [CX - 1.3, 1.4, 0.2], 44, -2, ss)],
  L2: [C(1068, [CX - 0.9, 2.25, 2.4], [CX - 1.7, 1.55, 0.2], 42, 0), C(1105, [CX - 1.0, 2.2, 2.2], [CX - 1.7, 1.6, 0.2], 40, 3, ss)],
  L3: [C(1106, [CX + 2.5, 2.25, 2.4], [CX + 1.7, 1.55, 0.2], 42, 0), C(1155, [CX + 2.4, 2.2, 2.2], [CX + 1.7, 1.6, 0.2], 40, -1, ss)],
  M1: [C(1156, [RX - 0.3, 0.95, -12], [RX + G, 0.55, -23], 42, 0), C(1200, [RX - 0.25, 0.85, -13.5], [RX + G, 0.55, -23], 40, -2, ss)],
  M2: [C(1201, [6.6, 1.55, -27.0], [4.4, 1.3, -29.6], 44, 0), C(1244, [6.4, 1.5, -27.4], [4.4, 1.3, -29.6], 42, 2, ss)],
  N1: [C(1245, [HX + 1.5, 0.8, -44], [HX, 0.45, -70], 44, 0), C(1293, [HX + 1.3, 0.75, -46], [HX, 0.45, -70], 42, -2, ss)],
  N2: [C(1294, [-6.4, 1.5, -75.5], [-3.6, 1.1, -82], 44, 0), C(1348, [-6.2, 1.45, -76.2], [-3.6, 1.1, -82], 42, 3, ss)],
  O1: [C(1349, [HX - 2.4, 1.3, -46], [HX + 1.2, 0.3, -74], 44, 0), C(1388, [HX - 2.8, 2.0, -44], [HX + 1.2, 0.2, -74], 46, -4, easeOut)],
  O2: [C(1389, [HX + 4, 40, -66], [HX + 1, 0, -80], 46, 0), C(1441, [HX + 3, 34, -68], [HX + 1, 0, -80], 46, 8, ss)],
  P1: [C(1442, [HX - 3.3, 1.0, -108], [HX, 2.0, -170], 46, 0), C(1490, [HX - 3.1, 1.1, -109], [HX, 2.0, -150], 48, 2, ss)],
  P2: [C(1491, [HX + 2.4, 1.3, -96], [HX - 0.2, 1.6, -117], 46, 0), C(1524, [HX + 2.2, 1.35, -97], [HX - 0.2, 1.7, -117], 44, -3, ss)],
  Q1: [C(1525, [8.2, 2.4, -50], [-1.5, 1.4, -86], 50, 0), C(1580, [8.0, 2.3, -52], [-0.5, 1.6, -76], 50, 2, ss)],
  Q2: [C(1581, [7.0, 1.5, -21.5], [3.6, 1.8, -40], 46, 0), C(1622, [6.8, 1.55, -22.5], [3.6, 1.9, -40], 44, -2, ss)],
  R1: { T: (f) => [RX, 0, herZ(f)], keys: [C(1623, [4.4, 2.5, 6.5], [0, 2.3, -0.5], 46, 0), C(1689, [3.6, 2.3, 4.6], [0, 2.2, -0.5], 44, 3, ss)] },
  R2: [C(1690, [-6.9, 1.85, -97.3], [-4.1, 1.45, -101.8], 42, 0), C(1743, [-6.6, 1.8, -97.8], [-4.1, 1.5, -101.8], 38, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f), c = CAMS[s.id], kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  if (Array.isArray(c)) return camFromKeys(c, f, { kicks });
  const T = c.T(f), r = camFromKeys(c.keys, f, { kicks }); return { ...r, pos: add(T, r.pos), look: add(T, r.look) }; };
const DOF = { A1: [3.8, 8], A2: [6.5, 7], B2: [2.6, 10], C: [4.5, 9], D: [2.1, 12], E: [2.9, 10], H1: [3.6, 9], H2: [3.0, 10], J1: [10, 8], J2: [5.5, 9], K: [1.1, 14],
  L1b: [3.8, 8], L2: [2.2, 11], L3: [2.2, 11], M1: [11, 8], M2: [4.0, 10], N2: [4.3, 9], P2: [10, 6], Q2: [3.4, 9], R2: [3.0, 11] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.hk || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.herLook, h: 1.95, ...o });
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.hiVis, h: 2.0, ...o });
const painting = (f, o = {}) => her(f, herPos(f), { mode: "stroll", phase: walk(f, 0, 0.35).phase, armL: "hold", armR: "hold", hk: "g", look: -0.25, ...o });
const flecks = (out, f, z, n = 4) => { for (let i = 0; i < n; i++) { const t = ((f / 14) + i / n) % 1;
  out.push(fx("fk" + i, "fk", K.fleck(), [RX + G + Math.cos(i * 2.3) * 0.25 * t, RT + 0.2 + 0.35 * t - 0.5 * t * t, z - 0.15 - 0.3 * t], 0.05, 100, 100)); } };
const shimmers = (out, f, x, z0, n, a = 0.55, h = 0.9) => { for (let i = 0; i < n; i++) { const t = (f / 40 + i * 0.37) % 1;
  out.push(fx("sh" + i, "sh" + q(t, 0.1) + q(a, 0.1), K.shimmer(q(t, 0.1), a), [x + (i % 2 ? 0.3 : -0.3), 0.75 + 0.15 * i % 0.4, z0 - i * 3.2], h, 600, 300)); } };
const dustAt = (out, f, list) => { list.forEach(([fe, x, z], i) => { const t = (f - fe) / 20; if (t > 0 && t < 1) out.push(fx("du" + i, "du" + q(t, 0.1), K.dust(t), [x, 0.35, z], 0.9 + 0.8 * t, 400, 300)); }); };
const birds = (out, f, c, n = 3, r = 30) => { for (let i = 0; i < n; i++) { const t = ((f / 140) + i * 0.33) % 1; out.push(fx("bd" + i, "bd" + q((f * 0.12 + i) % 1, 0.1), K.bird((f * 0.12 + i) % 1), [c[0] - r + 2 * r * t, c[1] + i * 1.5, c[2] + i * 3], 0.9, 200, 200)); } };
const sparks = (out, f, z, n = 6) => { for (let i = 0; i < n; i++) { const t = ((f / 8) + i / n) % 1; for (const s of [-1, 1])
  out.push(fx("sp" + i + s, "sp" + q(t, 0.2), K.spark(t), [HX + s * (G + 0.1 + 0.4 * t), RT + 0.1 + 0.3 * t - 0.4 * t * t, z - 2.5 + 0.8 * t + (i % 3) * 3], 0.25, 200, 200)); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A1" || s === "A2" || s === "B1" || s === "B2") { out.push(painting(f, { expr: f < 40 ? "stern" : "smile_closed" })); flecks(out, f, paintAt(f), s === "B2" ? 6 : 4);
    if (s === "A2" || s === "B1") birds(out, f, [0, 22, -90], 3, 30); }
  if (s === "C") { out.push(him(f, HIM_C, { expr: f < 280 ? "neutral" : "grin", armR: "hold", heldR: K.shovel, hk: "sv", armL: "hip", look: 0.5 })); out.push(painting(f, { expr: "smile_closed" })); }
  if (s === "D") { const laugh = f > 330; out.push(him(f, HIM_C, { expr: laugh ? "laugh" : "grin", armR: "hold", heldR: K.shovel, hk: "sv", armL: laugh ? "raise" : "hip", look: 0.25, headTilt: laugh ? 5 * Math.sin(f * 0.5) : 0 })); }
  if (s === "E") { /* clock + thermometer only */ }
  if (s === "F") { out.push(painting(f, { expr: "smile_closed" })); out.push(him(f, [-4.1, 0.12, -40], { expr: "neutral", armR: "hold", heldR: K.shovel, hk: "sv", armL: "hip" })); }
  if (s === "G2") { out.push(him(f, [-4.6, 0.12, 0], { expr: f < 575 ? "grin" : "smile", armR: "raise", armL: "hold", heldL: K.shovel, hk: "svL", look: 0.75 })); }
  if (s === "H2") { out.push(painting(f, { expr: "relief" })); const t = ((f - 677) / 30) % 1; out.push(fx("sw", "sw", K.sweat(), add(herPos(f), [0.18, 1.95 - 0.25 * t, 0.05]), 0.1, 100, 100)); }
  if (s === "I") { shimmers(out, f, HX, -26, 4, 0.5, 1.4); birds(out, f, [0, 30, -60], 2, 30); }
  if (s === "J1" || s === "J2") { const z0 = s === "J1" ? -29 : -43; shimmers(out, f, HX - G, z0, 5, 0.55, 0.8); }
  if (s === "K") { const k = 0.6 + 0.4 * ss((f - 915) / 30); for (let i = 0; i < 2; i++) out.push(fx("ar" + i, "ar" + q(k, 0.1), K.stretch(q(k, 0.1)), [HX + G, RT + 0.14, -30.7 + i * 1.4], 0.26, 400, 160, { flat: true, rotY: Math.PI / 2 })); }
  if (s === "L1a" || s === "L1b") { const t = (f / 40) % 1; out.push(fx("hb", "hb" + q(t, 0.1), K.shimmer(q(t, 0.1), 0.6), [CAR_B[0], 1.65, CAR_B[2]], 0.8, 600, 300));
    if (s === "L1b") { const r = ss((f - 1011) / 56); out.push(fx("hd", "hd", K.hand(), [CX - 0.4 - 0.9 * r, 1.4 + 0.6 * (1 - r), 1.6 - 1.0 * r], 0.7, 700, 700)); } }
  if (s === "L2") { const touch = f >= 1076, up = touch ? easeOut((f - 1078) / 8) : 0;
    out.push(fx("hd", "hd" + (touch ? 1 : 0), K.hand("#2a8ad8", "#e8b48a", touch ? 1 : 0), [CAR_B[0] + 0.25, 1.62 + 0.5 * up - 0.06 * (1 - up) * (touch ? 0 : 1) + (touch ? 0 : 0.12 * (1 - (f - 1068) / 8)), 0.55], 0.6, 700, 700));
    if (touch) { const t = (f - 1076) / 14; if (t < 1) out.push(fx("bu", "bu" + q(t, 0.1), K.burst(t), [CAR_B[0] + 0.05, 1.55, 0.35], 0.6, 400, 400));
      for (let i = 0; i < 3; i++) { const tt = ((f - 1076) / 24 + i / 3) % 1; out.push(fx("st" + i, "st" + q(tt, 0.1), K.steamUp(tt), [CAR_B[0] - 0.3 + i * 0.35, 1.62, 0.3], 0.6, 300, 400)); } } }
  if (s === "L3") { out.push(fx("hd", "hd0w", K.hand(), [CAR_W[0] + 0.25, 1.64, 0.55], 0.6, 700, 700)); for (let i = 0; i < 3; i++) { const t = ((f - 1106) / 30 + i / 3) % 1; out.push(fx("cs" + i, "cs" + q(t, 0.1), K.sparkle(t, "#ffffff"), [CAR_W[0] - 0.5 + i * 0.5, 1.75, 0.2 - i * 0.3], 0.18, 200, 200)); } }
  if (s === "M1") { for (let i = 0; i < 5; i++) { const t = ((f - 1156) / 26 + i / 5) % 1; out.push(fx("cs" + i, "cs" + q(t, 0.1), K.sparkle(t), [RX + (i % 2 ? G : -G), RT + 0.08, -15 - i * 1.6], 0.16, 200, 200)); }
    shimmers(out, f, HX, -18, 3, 0.45, 0.9); }
  if (s === "M2") { out.push(her(f, [PARA[0] - 0.5, 0.05, PARA[2] + 0.4], { expr: f < 1222 ? "smile_closed" : "smile", armR: "hold", heldR: K.bottle, hk: "bt", armL: "hip", look: -0.25 })); }
  if (s === "N1") { dustAt(out, f, [[1250, HX - 1.2, -62], [1262, HX + 1.1, -70], [1275, HX - 1.1, -78], [1286, HX + 1.2, -66]]); shimmers(out, f, HX, -56, 4, 0.45, 0.8); }
  if (s === "N2") { out.push(him(f, HIM_N, { expr: f < 1318 ? "nervous" : "shock", armR: "hold", heldR: K.shovel, hk: "sv", armL: f < 1318 ? "hip" : "face", look: 0.5 })); dustAt(out, f, [[1300, HX - 1.3, -84], [1330, HX + 1.2, -88]]); }
  if (s === "O1" || s === "O2") { dustAt(out, f, [[BUCKLE - 4, HX + 1.2, -66], [BUCKLE, HX - 1.4, -78], [BUCKLE + 2, HX + 1.4, -92], [BUCKLE + 6, HX - 1.0, -60]]);
    if (s === "O1") out.push(him(f, HIM_N, { expr: "shock", armL: "up", armR: "up", look: 0.5 })); else out.push(him(f, HIM_N, { expr: "shock", armL: "face", armR: "out", h: 2.4 })); }
  if (s === "P1") { const z = hisZ(f); if (f > 1450) sparks(out, f, z); }
  if (s === "P2") { const z = hisZ(f); if (f < STOP) sparks(out, f, z, 4); else { const t = (f - STOP) / 20; if (t < 1) out.push(fx("pf", "pf" + q(t, 0.1), K.dust(t), [HX, 0.6, z + 1.2], 1.6, 400, 300)); }
    out.push(him(f, HIM_P, { expr: f < STOP ? "shock" : "relief_open", armL: "face", armR: f < STOP ? "out" : "hip", look: -0.25 })); }
  if (s === "Q1") { out.push(him(f, HIM_N, { expr: "nervous", armR: "hold", heldR: K.shovel, hk: "sv", look: 0.75 })); }
  if (s === "Q2") { out.push(her(f, [PARA[0] - 0.5, 0.05, PARA[2] + 1.2], { expr: "grin", armR: "raise", armL: "hip", look: -0.25 })); }
  if (s === "R1" || s === "R2") { const z = herZ(f); for (let i = 0; i < 8; i++) { const t = ((f - 1623) / 50 + i / 8) % 1;
    const p = s === "R1" ? [RX + 1.6 + 1.2 * t, 1.5 + 2.0 * t, z + 1 + 5 * t - i * 0.6] : [-7 + 6 * t + (i % 3) * 0.8, 3.2 - 2.8 * t + (i % 2) * 0.6, -102 + i * 0.7 - 2 * t];
    out.push(fx("pt" + i, "pt" + (i % 2), K.petal(i), p, 0.12, 120, 100, { roll: t * 9 + i })); } }
  if (s === "R2" && f >= 1712) { const t = clamp((f - 1712) / 24); out.push(fx("pcap", "pcap", K.petal(1), [-4.3 + 0.5 * (1 - t) * Math.sin(t * 6), 2.12 + 1.6 * (1 - t), -100.6], 0.32, 120, 100, { roll: (1 - t) * 6 })); }
  if (s === "R2") { out.push(him(f, HIM_P, { expr: f < 1712 ? "neutral" : "pained", armR: "hold", heldR: K.shovel, hk: "sv", armL: "hip", look: 0.5 })); }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const id = shotAt(f).id, out = [...capAt(f, id === "D" || id === "R2" ? { y: 1720 } : id === "A1" || id === "A2" || id === "B2" ? { y: 1560 } : {})];
  if (id === "J2") out.push({ text: "+20°C", y: 520, size: 120, color: "#ff7a2a", alpha: Math.min(1, (f - 868) / 6) });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
