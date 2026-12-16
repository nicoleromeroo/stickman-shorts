// What If You Got Santa's Job? — 1468 frames (48.9 s), Jarnathan v3 voice. WHAT-IF (slot2), YOU video.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { SX, LX, RX, HY, FY } from "./world.js";
export const FRAMES = 1468;
const S = (id, a, b, set, light, sunAt, shadowR = 6) => ({ id, a, b, set, light, sunAt, shadowR });
const RF = [0, HY, 0], AIR = [0, FY, 0];
export const SHOTS = [
  S("A", 0, 124, "town", "snow", RF), S("B", 125, 207, "town", "snow", RF, 26), S("C", 208, 258, "town", "snow", RF), S("D", 259, 387, "space", "spaceside", [SX, 0, 0], 4),
  S("E", 388, 470, "town", "snow", RF), S("F", 471, 597, "town", "snow", RF), S("G", 598, 707, "town", "snow", AIR, 12), S("H", 708, 770, "lab", "interior", [LX, 1, -1]),
  S("I", 771, 891, "town", "snow", AIR), S("J", 892, 1004, "town", "snow", AIR, 10), S("K", 1005, 1136, "town", "snow", AIR), S("L", 1137, 1217, "town", "snow", AIR),
  S("M", 1218, 1321, "town", "snow", [0, 8, 0], 26), S("N", 1322, 1467, "room", "interior", [RX, 0, -0.5]),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 258.5, 0.8), fl(f, 770.5, 0.6), fl(f, 910, 0.7), fl(f, 1086, 1), fl(f, 1185, 0.8));
const KICKS = [{ f: 99, a: 0.6 }, { f: 812, a: 0.5 }, { f: 829, a: 0.6 }, { f: 846, a: 0.5 }, { f: 910, a: 0.8 }, { f: 1086, a: 1 }, { f: 1185, a: 0.4 }, { f: 1452, a: 0.4 }];

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const R3 = (x, y, z) => [x, HY + y, z], A3 = (x, y, z) => [x, FY + y, z], E3 = (x, y, z) => [SX + x, y, z], L3 = (x, y, z) => [LX + x, y, z], N3 = (x, y, z) => [RX + x, y, z];
const CAMS = {
  A: [C(0, R3(0.5, 1.95, 2.5), R3(-0.05, 1.8, -0.3), 42, -3), C(88, R3(0.35, 1.9, 2.5), R3(-0.05, 1.82, -0.3), 42, 0, ss), C(104, R3(0.45, 1.9, 3.7), R3(0.2, 1.65, -0.3), 44, 2, easeOut), C(124, R3(0.4, 1.9, 3.5), R3(0.2, 1.65, -0.3), 44, 1)],
  B: [C(125, R3(0.4, 2.3, 4.2), R3(0, 1.9, -8), 48, 0), C(197, R3(-0.4, 10.5, 12.5), R3(0, 1.5, -30), 50, 0, ss), C(207, R3(-0.45, 11, 13.2), R3(0, 1.6, -30), 50)],
  C: [C(208, R3(-0.45, 1.7, 1.75), R3(0, 1.85, -0.3), 42, 2), C(258, R3(-0.3, 1.75, 1.45), R3(0, 1.88, -0.3), 41, -1, ss)],
  D: [C(259, E3(0.2, 0.5, 11.2), E3(0.05, 0.55, 0), 41, 3), C(387, E3(0.3, 0.6, 9.9), E3(0.1, 0.6, 0), 41, -2, ss)],
  E: [C(388, R3(0.4, 1.7, 3.4), R3(0, 1.5, -0.3), 42, 0), C(419, R3(0.25, 1.6, 2.5), R3(0, 1.5, -0.3), 42, 0, ss), C(470, R3(0.1, 1.6, 2.25), R3(0, 1.5, -0.3), 42, -2, ss)],
  F: [C(471, R3(2.6, 1.7, 4.6), R3(0.05, 1.15, 0), 41, 1), C(545, R3(1.5, 1.6, 4.5), R3(0, 1.2, 0), 41, 0, ss), C(597, R3(0.6, 1.6, 4.1), R3(0, 1.28, 0), 41, 0, ss)],
  G: [C(598, A3(-1.4, 1.2, 5.6), A3(0.3, 2.0, -4), 46, -2), C(645, A3(-0.6, 1.3, 5.2), A3(0.2, 1.9, -4), 46, 0, ss), C(707, A3(-0.2, 1.5, 4.5), A3(0.1, 1.65, -2), 45, 2, ss)],
  H: [C(708, L3(0.55, 1.75, 3.2), L3(0.05, 1.95, -2), 46, 1), C(770, L3(0.2, 1.8, 2.5), L3(0, 1.98, -2), 45, 0, ss)],
  I: [C(771, A3(0.3, 1.5, 4.6), A3(0, 1.15, 0), 42, 0), C(812, A3(0.15, 1.4, 4.3), A3(0, 1.2, 0), 42, 0, ss), C(891, A3(-0.15, 1.35, 4.1), A3(0, 1.2, 0), 42, 3, ss)],
  J: [C(892, A3(1.5, 1.4, 5.6), A3(0.2, 1.7, -4), 46, 0), C(907, A3(1.5, 1.4, 5.5), A3(0.2, 1.7, -4), 46, 0), C(918, A3(0.6, 1.7, 5.2), A3(0.2, 1.65, -4), 56, -4, easeOut), C(1004, A3(-0.6, 1.8, 5.0), A3(0, 1.6, -4), 48, 3, ss)],
  K: [C(1005, A3(0.9, 1.5, 5.8), A3(0, 1.15, 0), 42, 0), C(1080, A3(0.4, 1.5, 5.0), A3(0, 1.4, 0), 41, -3, ss), C(1092, A3(0.2, 1.5, 4.2), A3(0, 1.45, 0), 42, 2, easeOut), C(1136, A3(0.1, 1.6, 3.4), A3(0, 1.35, 0), 41, 0, ss)],
  L: [C(1137, A3(-0.8, 1.5, 4.6), A3(0, 1.3, 0), 42, 0), C(1180, A3(-0.5, 1.5, 4.2), A3(0, 1.3, 0), 42, 0, ss), C(1217, A3(0.5, 1.5, 6.0), A3(0, 1.35, 0), 43, -3, ss)],
  M: [C(1218, [0.8, 21.5, 7.2], [0, 13.6, -1.6], 50, 3), C(1290, [-0.4, 20.4, 6.6], [0, 13.8, -1.3], 50, -3, ss), C(1321, [0, 18, 4.2], [0, 14.4, -0.4], 48, 0, easeIn)],
  N: [C(1322, N3(0.5, 1.75, 2.6), N3(0.0, 1.55, -0.8), 44, 0), C(1400, N3(0.3, 1.7, 2.2), N3(0, 1.6, -0.8), 43, 1, ss), C(1447, N3(0.2, 1.65, 2.1), N3(0, 1.58, -0.8), 43, 0, ss), C(1456, N3(0.15, 1.7, 3.0), N3(0.05, 1.4, -0.8), 44, 0, easeOut), C(1467, N3(0.12, 1.7, 2.85), N3(0.05, 1.4, -0.8), 44)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.7, 10], [104, 3.8, 7]], B: [[125, 0, 0]], C: [[208, 2.0, 12]], D: [[259, 0, 0]], E: [[388, 3.6, 8], [419, 2.7, 9]], F: [[471, 4.8, 5]], G: [[598, 6, 3], [660, 5, 5]], H: [[708, 4.4, 4]], I: [[771, 3.0, 5]], J: [[892, 0, 0]], K: [[1005, 4, 6]], L: [[1137, 4.4, 5]], M: [[1218, 0, 0]], N: [[1322, 3.0, 8]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
const bob = (f, a = 1) => [0.05 * a * Math.sin(f * 0.07), 0.09 * a * Math.sin(f * 0.11), 0];
const jit = (f, a) => [a * Math.sin(f * 2.7), a * Math.sin(f * 3.9 + 1), 0];
const add3 = (...v) => v.reduce((x, y) => [x[0] + y[0], x[1] + y[1], x[2] + y[2]]);
export const slAt = (f) => { // sleigh position + rotation + state
  const id = shotAt(f).id;
  if (id === "F") { const h = 0.05 * Math.abs(Math.sin(f * 0.35)) * (f > 545 ? 1 : 0.3); return { p: R3(0, h, 0), r: [-0.03 * (f > 545 ? Math.abs(Math.sin(f * 0.35)) : 0), 0, 0.012 * Math.sin(f * 0.5)] }; }
  if (id === "G") return { p: add3(AIR, bob(f)), r: [0.03 * Math.sin(f * 0.09), 0, 0.05 * Math.sin(f * 0.07)] };
  if (id === "I") { const k = ramp(f, 795, 840); return { p: add3(AIR, bob(f, 1 - k), jit(f, 0.018 * k)), r: [-0.04 * k, 0, 0.02 * Math.sin(f * 0.9) * k] }; }
  if (id === "J") { const k = ramp(f, 905, 915), lean = ramp(f, 896, 906) * (1 - ramp(f, 907, 913)); return { p: add3(AIR, bob(f), jit(f, 0.02 * k), [0, 0, -0.7 * lean]), r: [0.12 * lean - 0.1 * k, 0, 0.05 * Math.sin(f * 0.12)] }; }
  if (id === "K") { const k = ramp(f, 1005, 1070, clamp), g = f >= 1086, ch = g ? 1 : 0; return { p: add3(AIR, bob(f), jit(f, g ? 0 : 0.015 + 0.03 * k)), r: [0, 0, 0.03 * Math.sin(f * 0.1)], hot: g ? 0.6 * (1 - ramp(f, 1086, 1104)) : k, char: ch, noSack: g }; }
  if (id === "L") { const m = f >= 1185; return { p: add3(AIR, bob(f), [0, m ? 0.25 * ramp(f, 1185, 1200) : 0, 0]), r: [m ? -0.08 * ramp(f, 1185, 1200) : 0, 0, 0.05 * Math.sin(f * 0.1)], char: m ? 0 : 1, noSack: !m, bub: m ? back(clamp((f - 1185) / 10), 1.6) : 0 }; }
  if (id === "M") return { p: [0.7 * Math.sin(f * 0.06), 13.6 + 0.2 * Math.sin(f * 0.2), 0], r: [-0.03, 0, -0.12 * Math.cos(f * 0.06)], bub: 1 };
  if (id === "D") { const t = (f - 259) / 128; return { p: E3(lerp(0.95, 0.5, t), 1.5 + 0.05 * Math.sin(f * 0.1), 1.2), r: [0, -0.5, 0.06 * Math.sin(f * 0.1)], s: 0.36 }; }
  return null;
};
const SCROLL = (f) => { const id = shotAt(f).id; if (id === "G") return (f - 598) * 0.5; if (id === "I") return (f - 771) * 0.5 + 2.2 * Math.max(0, f - 805); if (id === "J") return f < 907 ? (f - 892) * 0.5 : 8 + (f - 907) * 5.3; if (id === "K") return f < 1086 ? f * 5.3 : 70 + (f - 1086) * 0.25; if (id === "L") return 20 + (f - 1137) * 0.3 + (f > 1190 ? (f - 1190) * 1.5 : 0); if (id === "M") return (f - 1218) * lerp(1.6, 3.4, ramp(f, 1236, 1270)); return 0; };
export const worldAt = (f) => {
  const id = shotAt(f).id, w = { hero: "ABCEF".includes(id), sl: slAt(f), scroll: SCROLL(f) };
  if (id === "A") { const t = clamp((f - 88) / 11), sq = f >= 99 ? 0.22 * Math.exp(-(f - 99) / 5) * Math.cos((f - 99) * 0.7) : 0; w.sack = { p: R3(1.0, lerp(4, 0, t * t), -0.45), sq }; }
  if (id === "B" || id === "C" || id === "E") w.sack = { p: R3(id === "B" ? 1.1 : 1.0, 0, id === "C" ? -1.0 : -0.6) };
  if (id === "D") w.er = -1.2 + (f - 259) * 0.02;
  if (id === "G") { const t = ramp(f, 598, 660, easeOut); w.plane = { p: A3(lerp(5.5, 1.3, t), lerp(6.5, 3.9, t) + 0.08 * Math.sin(f * 0.08), lerp(-60, -15, t)), ry: lerp(-0.1, -0.1, t), rz: 0.05 * Math.sin(f * 0.06) }; }
  if (id === "J") { const t = clamp((f - 907) / 26); w.plane = { p: A3(-0.5, 3.8 + 3 * t, -13 - 520 * t * t), ry: -0.1, rz: 0.04 * Math.sin(f * 0.1) }; w.streak = ramp(f, 906, 914); }
  if (id === "I") w.streak = 0.9 * ramp(f, 800, 830);
  if (id === "K") w.streak = f < 1086 ? 1 : 0;
  if (id === "M") w.streak = 0.45;
  if (id === "N" && f >= 1449) w.gift = { p: [0.3, 0.0, -0.3], s: 0.8 + 0.12 * Math.exp(-(f - 1449) / 4) * Math.cos((f - 1449) * 0.9) };
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: 0, blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => { const fp = q(o.flop ?? 0, 0.25), hat = o.hat !== false; return person("you", K.YOU, pos, { seed: 3, blink: f < 30 ? 0 : blinkAt(f, 3), tilt: idle(f, 3).tilt, after: hat ? K.hat(fp) : undefined, ...o, kx: (o.kx ?? "") + (hat ? "h" + fp : "n") }); };
const rider = (f, o = {}) => { const s = slAt(f), k = s.s ?? 1; return you(f, [s.p[0], s.p[1] + 0.5 * k, s.p[2] - 0.3 * k], { mode: "sit", h: 2.05 * k, blob: false, roll: s.r[2], ...o }); };
const FL = Array.from({ length: 26 }, (_, i) => ({ x: ((i * 0.618) % 1) * 4 - 2, z: -2.5 + ((i * 0.37) % 1) * 4.2, sp: 0.006 + ((i * 0.29) % 1) * 0.005, y0: (i * 0.53) % 1, s: 0.035 + ((i * 0.43) % 1) * 0.035 }));
const snow = (out, f, o) => FL.forEach((c, i) => out.push(fx("sn" + i, "sn", K.flake(), [o[0] + c.x + 0.1 * Math.sin(f * 0.05 + i), o[1] + 3.4 - ((c.y0 + f * c.sp) % 1) * 3.8, o[2] + c.z], c.s, 80, 80)));
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.32, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2] + 0.2], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const hit = f >= 78, ex = f < 30 ? "shock" : f < 78 ? "nervous" : f < 99 ? "neutral" : "shock";
    out.push(you(f, R3(-0.1, f < 22 ? 0.09 * Math.abs(Math.sin(f * 0.29)) : 0, -0.3), { hat: hit, expr: ex, armL: f < 52 ? "raise" : f < 99 ? undefined : "out", armR: f < 52 ? "raise" : f < 99 ? "hip" : "out", look: f > 99 ? 0.75 : f > 30 && f < 78 ? 0.5 * Math.sin(f * 0.16) : 0, tilt: f < 52 ? 3 * Math.sin(f * 0.3) : 0, headTilt: f < 78 ? 0 : 7 * Math.exp(-(f - 78) / 8), ground: HY }));
    if (f >= 62 && !hit) { const t = (f - 62) / 16; out.push(fx("hatc", "hatc", K.hatCard(), R3(-0.1 + 0.1 * Math.sin(t * 7), lerp(3.3, 1.97, t * t), -0.22), 0.675, 360, 300, { base: 0, roll: 0.4 * Math.cos(t * 6) * (1 - t), shadow: true })); }
    if (f >= 99 && f < 117) for (const d of [-1, 1]) { const t = (f - 99) / 18; out.push(fx("pf" + d, "pf" + q(t, 0.1), K.puff(q(t, 0.1)), R3(1.0 + d * (0.5 + 0.3 * t), 0, 0.3), 0.6, 300, 300)); }
    snow(out, f, R3(0, 0, 0));
  }
  if (s === "B") { out.push(person("youB", K.YOUBACK, R3(-0.1, 0, -0.9), { seed: 3, tilt: idle(f, 3).tilt, armL: f > 160 ? "out" : undefined, armR: f > 160 ? "out" : undefined, after: K.back, blink: 1 })); snow(out, f, R3(0, 0, 0)); }
  if (s === "C") { out.push(you(f, R3(0, 0, -0.3), { expr: f < 236 ? "nervous" : "pained", headTilt: -4 * ramp(f, 225, 240), look: f < 228 ? -0.5 : 0, flop: 0.25 })); snow(out, f, R3(0, 0, 0)); }
  if (s === "D") {
    out.push(rider(f, { expr: f < 335 ? "smile" : "grin", armR: f > 311 ? "up" : undefined }));
    const p = slAt(f).p; for (let i = 0; i < 8; i++) { const t = ((f * 0.03 + i / 8) % 1); out.push(fx("tr" + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [p[0] + 0.1 + t * 1.3, p[1] + 0.15 + 0.1 * Math.sin(i * 2 + f * 0.1), p[2] - 0.6 - t * 1.2], 0.2 * (1 - t), 400, 400, { roll: t * 3 })); }
  }
  if (s === "E") { const t = 0.2 + 2.83 * ramp(f, 395, 446, clamp); out.push(you(f, R3(0, 0, -0.3), { expr: f < 419 ? "smile" : f < 446 ? "grin" : "relief", armL: "hold", armR: "hold", heldR: K.clock(q(t, 0.005)), kx: "c" + q(t, 0.005), tilt: f < 446 ? 2.5 * Math.sin(f * 0.5) : 0, flop: 0.25 })); snow(out, f, R3(0, 0, 0)); }
  if (s === "F") { out.push(rider(f, { expr: f < 528 ? "smile" : f < 552 ? "neutral" : "grin", armR: f >= 548 ? "raise" : undefined, armL: f < 528 && f > 484 ? "face" : undefined, look: f < 528 ? 0.5 : 0, headTilt: f < 528 ? 5 : 0 })); snow(out, f, R3(0, 0, 0)); }
  if (s === "G") { const n = f >= 652; out.push(rider(f, { expr: n ? (f < 684 ? "stern" : "grin") : f > 625 ? "smile" : "neutral", look: n ? 0 : 0.5, headTilt: n && f < 692 ? 9 * Math.sin((f - 652) * 0.42) : 0, armR: n ? "out" : f > 609 ? "raise" : undefined, armL: n ? "out" : undefined })); }
  if (s === "H") {
    const wr = f < 755; out.push(person("prof", K.PROF, L3(0.52, 0, -1.6), { seed: 6, expr: f < 741 ? "stern" : "grin", armR: wr ? undefined : "up", armL: wr ? "raise" : "hip", look: wr ? -0.5 : 0, tilt: wr ? 2.5 * Math.sin(f * 0.6) : 0, blink: blinkAt(f, 6), after: K.glasses, h: 2.05 }));
    out.push(you(f, L3(-0.26, -0.1, -0.5), { expr: f < 741 ? "neutral" : "shock", look: 0.5, armL: f >= 741 ? "face" : undefined, h: 1.75 }));
    for (let i = 0; i < 5; i++) { const t = ((f * 0.05 + i / 5) % 1); if (wr) out.push(fx("du" + i, "sn", K.flake(), L3(0.02 - i * 0.02, 1.75 - 0.7 * t, -1.4), 0.04 * (1 - t), 80, 80)); }
  }
  if (s === "I") {
    const a = f < 778 ? -2.36 : f < 812 ? lerp(-2.36, 2.36, ramp(f, 778, 812, easeIn)) : 2.36 + (f - 812) * 0.85, cr = f >= 829, wob = f >= 812 ? 0.07 * Math.sin(f * 1.9) : 0;
    out.push(rider(f, { expr: f < 800 ? "smile" : f < 829 ? "nervous" : "shock", headTilt: f >= 812 ? 4 * Math.sin(f * 0.8) : 0, flop: f > 806 ? 1 : 0, look: 0 }));
    const p = slAt(f).p; out.push(fx("dial", "d" + (f < 778 ? 0 : f) + cr, K.dial(a, cr), [p[0], p[1] + 0.0 + 0.02 * Math.sin(f), p[2] + 1.2], 1.0, 800, 800, { roll: wob, base: 0 }));
    if (cr) spark(out, f, 829, [p[0], p[1] + 0.5, p[2] + 1.25], 10, 0.95, 20, 0.22);
    if (f >= 846) spark(out, f, 846, [p[0] + 0.2, p[1] + 0.6, p[2] + 1.25], 10, 1.0, 20, 0.22, "sq");
  }
  if (s === "J") {
    out.push(rider(f, { expr: f < 907 ? "grin" : "laugh", look: f < 900 ? 0.5 : 0, armR: f < 907 ? "raise" : "up", armL: f < 907 ? undefined : "up", headTilt: f < 907 ? 0 : 4 * Math.sin(f * 0.5), flop: f > 908 ? 1 : 0 }));
    if (f >= 936) { const k = back(clamp((f - 936) / 8)); out.push(fx("tag", "tag", K.tag("PLANE"), A3(5.5, 23.5, -120), 7.2 * k, 500, 200, { base: 0 })); out.push(fx("dot", "dot", K.flake(), A3(5.5, 21.2, -120), 1.1, 80, 80)); }
  }
  if (s === "K") {
    const g = f >= 1086, k = ramp(f, 1005, 1070, clamp), p = slAt(f).p;
    if (!g) { out.push(rider(f, { expr: f < 1030 ? "nervous" : f < 1060 ? "pained" : "shock", blush: 0.8 * k, armL: f > 1060 ? "up" : undefined, armR: f > 1060 ? "up" : undefined, headTilt: 4 * Math.sin(f * 0.9), flop: 1 }));
      for (let i = 0; i < 6; i++) { const u = ((f * 0.09 + i / 6) % 1), d = i % 2 ? 1 : -1; out.push(fx("fl" + i, "fl" + ((i + (f >> 1)) % 3), K.flame(i + (f >> 1)), [p[0] + d * (0.8 + 0.2 * u), p[1] + 0.0 + 0.18 * (i % 3), p[2] + 0.9 - u * 2.2], (0.25 + 0.75 * k) * 0.75 * (0.6 + 0.4 * Math.sin(Math.PI * u)), 300, 350, { roll: -d * 0.25, tint: "#ffffff" })); } }
    else { const drop = clamp((f - 1104) / 10), y = lerp(1.83, 0.98, drop * drop) + (f < 1104 ? 0.02 * Math.sin(f * 0.5) : 0.06 * Math.abs(Math.sin(Math.min(1, (f - 1114) / 8) * Math.PI)) * (f > 1114 ? 1 : 0));
      out.push(fx("hatc", "hatc", K.hatCard(), [p[0], p[1] + y, p[2] - 0.1], 0.6, 360, 300, { base: 0, roll: 0.06 * Math.sin(f * 0.3), shadow: true }));
      for (let i = 0; i < 7; i++) { const t = (f - 1086 - (i % 2) * 2) / 20; if (t < 0 || t > 1) continue; const a = i * 0.9; out.push(fx("pf" + i, "pf" + q(t, 0.1), K.puff(q(t, 0.1)), [p[0] + Math.cos(a) * (0.2 + 0.7 * t), p[1] + 0.5 + Math.sin(a) * 0.6 * t + (i % 3) * 0.3, p[2] + 0.3], 0.9, 300, 300)); }
      for (let i = 0; i < 4; i++) { const t = ((f - 1090) * 0.022 + i / 4) % 1; if (f > 1092) out.push(fx("sm" + i, "sm" + q(t, 0.2), K.puff(0.3 + 0.5 * q(t, 0.2)), [p[0] + (i - 1.5) * 0.3 + 0.1 * Math.sin(t * 6), p[1] + 0.9 + t * 1.3, p[2] - 0.5], 0.35 * (1 - t * 0.6), 300, 300, { tint: "#9a94a0" })); }
    }
  }
  if (s === "L") {
    const m = f >= 1185, p = slAt(f).p;
    out.push(rider(f, { expr: m ? (f < 1200 ? "grin" : "laugh") : f < 1165 ? "dazed" : "neutral", headTilt: m ? 0 : 5 * Math.sin(f * 0.12), armR: m ? "up" : f > 1160 ? "out" : undefined, armL: m ? "up" : f > 1160 ? "out" : undefined, tint: m ? undefined : "#a89aa4" }));
    if (!m) for (let i = 0; i < 4; i++) { const t = ((f - 1130) * 0.022 + i / 4) % 1; out.push(fx("sm" + i, "sm" + q(t, 0.2), K.puff(0.3 + 0.5 * q(t, 0.2)), [p[0] + (i - 1.5) * 0.35, p[1] + 0.9 + t * 1.3, p[2] - 0.6], 0.32 * (1 - t * 0.6), 300, 300, { tint: "#9a94a0" })); }
    if (f >= 1168 && !m) for (let i = 0; i < 8; i++) { const t = (f - 1168) / 17, a = i * 0.785 + t * 5, r = 1.5 * (1 - 0.6 * t); out.push(fx("sw" + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [p[0] + Math.cos(a) * r, p[1] + 0.9 + Math.sin(a) * r, p[2] + 1.1], 0.28, 400, 400, { roll: t * 4 })); }
    spark(out, f, 1185, [p[0], p[1] + 0.9, p[2] + 0.9], 16, 2.1, 30, 0.4);
    if (m) for (let i = 0; i < 6; i++) { const t = ((f * 0.03 + i / 6) % 1); out.push(fx("tw" + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [p[0] + 1.5 * Math.cos(i * 1.05 + f * 0.04), p[1] + 1 + 1.5 * Math.sin(i * 1.05 + f * 0.04), p[2] + 0.6], 0.2 * Math.sin(Math.PI * t), 400, 400)); }
  }
  if (s === "M") {
    const p = slAt(f).p; out.push(rider(f, { expr: "laugh", armL: Math.floor(f / 4) % 2 ? "up" : "out", armR: Math.floor(f / 4) % 2 ? "out" : "up", flop: 1 }));
    for (let i = 0; i < 9; i++) { const t = ((f * 0.055 + i / 9) % 1), d = i % 2 ? 1 : -1; out.push(fx("pr" + i, "pr" + (i % 4), K.present(i), [p[0] + d * (0.9 + 2.6 * t) * (0.7 + 0.5 * ((i * 0.37) % 1)), p[1] + 0.8 + 1.2 * t - 7.5 * t * t, p[2] - 0.6 - 6 * t], 0.75, 300, 300, { roll: d * t * 5, shadow: true })); }
  }
  if (s === "N") {
    const hit = f >= 1449;
    out.push(you(f, N3(0, 0, -0.8), { hat: false, expr: f < 1340 ? "neutral" : f < 1401 ? (f < 1373 ? "nervous" : "neutral") : f < 1449 ? "smile" : f < 1456 ? "shock" : "grin", blink: f >= 1444 && f < 1452 ? 1 : blinkAt(f, 3), look: f < 1336 ? 0 : f < 1401 ? 0.75 * Math.sin((f - 1336) * 0.11) : 0, armL: f >= 1354 && f < 1401 ? "out" : hit ? "raise" : undefined, armR: f >= 1354 && f < 1401 ? "out" : hit ? "raise" : undefined, headTilt: f >= 1401 && f < 1449 ? 5 : 0 }));
    if (hit) spark(out, f, 1448, N3(0, 0.6, 0.3), 12, 1.0, 22, 0.24);
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ",");
const lids = (k) => (g) => { const h = 1100 * k; g.fillStyle = "#14101a"; g.beginPath(); g.moveTo(0, -10); g.lineTo(1080, -10); g.lineTo(1080, h - 140); g.quadraticCurveTo(540, h + 140 * k, 0, h - 140); g.fill(); g.beginPath(); g.moveTo(0, 1930); g.lineTo(1080, 1930); g.lineTo(1080, 1920 - h + 140); g.quadraticCurveTo(540, 1920 - h - 140 * k + 20, 0, 1920 - h + 140); g.fill(); };
const lid = (f) => { const L = (a, b, c) => (f < a || f > c ? 0 : f <= b ? easeIn((f - a) / (b - a)) : 1 - easeOut((f - b) / (c - b))); return Math.max(L(1313, 1321, 1331), L(1443, 1448, 1455)); };
export const hudAt = (f) => {
  const out = [], k = lid(f); if (k > 0.02) out.push({ draw: lids(k) });
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const foot = (a, b, text, y = 470) => put(a, b, text, { y, size: 56, color: "#ffffff", box: "rgba(20,12,30,0.7)", scale: 1 });
  if (f < 120) out.push({ text: "YOU GOT\nSANTA'S JOB", y: 270, size: 160, color: "#ffe066", alpha: f < 114 ? 1 : 1 - (f - 114) / 6, scale: pp(81) });
  if (f >= 130 && f < 207) { out.push({ text: fmt(2e8 * ramp(f, 134, 178, easeOut)), y: 250, size: 168, color: "#ffe066", alpha: fade(130, 207), scale: 1 + 0.12 * Math.max(0, 1 - Math.abs(f - 180) / 5) }); out.push({ text: "HOMES", y: 400, size: 110, alpha: fade(130, 207) }); }
  put(211, 257, "ONE NIGHT", { size: 170 });
  put(313, 385, "THE NIGHT\nMOVES", { size: 140, y: 260 });
  if (f >= 393 && f < 469) out.push({ text: Math.round(lerp(10, 34, ramp(f, 402, 446, clamp))) + " HOURS", y: 270, size: 190, color: "#ffe066", alpha: fade(393, 469), scale: pp(446) });
  put(478, 596, "GUESS:\nHOW FAST?", { y: 260 });
  put(552, 596, "COMMENT A NUMBER", { y: 470, size: 84, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(612, 650, "900 KM/H?", { size: 160 });
  put(654, 706, "NOT EVEN\nCLOSE", { size: 160, color: "#ff8a7a" });
  if (f >= 776 && f < 890) { out.push({ text: fmt(4.7e6 * ramp(f, 780, 862, easeIn)), y: 240, size: 190, color: "#ffe066", alpha: fade(776, 890), scale: pp(862) }); out.push({ text: "KM/H", y: 400, size: 110, alpha: fade(776, 890) }); }
  foot(790, 890, "one estimate, others differ", 510);
  put(907, 1003, "5,000×\nFASTER", { size: 180 });
  put(1014, 1084, "BUT THE AIR...", { size: 130 });
  put(1088, 1135, "POOF.", { size: 190, color: "#ffffff" });
  put(1186, 1216, "MAGIC\nSLEIGH", { size: 170 });
  if (f >= 1248 && f < 1318) out.push({ text: Math.round(100 * ramp(f, 1248, 1276, clamp)) + (f >= 1276 ? "+" : "") + " HOMES", y: 250, size: 170, color: "#ffe066", alpha: fade(1248, 1322), scale: pp(1276) });
  put(1300, 1322, "IN 1 BLINK", { y: 410, size: 120, color: "#ffffff" });
  put(1338, 1420, "NEVER SEEN\nSANTA?", { size: 140 });
  return out;
};
