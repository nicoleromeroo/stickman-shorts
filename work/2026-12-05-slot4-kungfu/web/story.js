// "The Song Made in the Last Ten Minutes" — YOU video, 1417 frames (47.2 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1417;
const L0 = 1000, S0 = 2000, R0 = 3000, C0 = 4000, T0 = 5000;
export const SHOTS = [
  { id: "A", a: 0, b: 100, light: "interior", sunAt: [0.2, 0, -1.5], shadowR: 6 },
  { id: "B", a: 101, b: 164, light: "interior", sunAt: [0.4, 0, -1.8], shadowR: 6 },
  { id: "C", a: 165, b: 283, light: "autumn", sunAt: [L0 + 4, 0, 3], shadowR: 24 },
  { id: "D", a: 284, b: 366, light: "interior", sunAt: [S0 - 0.5, 0, -1], shadowR: 8 },
  { id: "E", a: 367, b: 466, light: "interior", sunAt: [S0, 0, -0.5], shadowR: 8 },
  { id: "F", a: 467, b: 526, light: "interior", sunAt: [S0 - 2.4, 0, -2], shadowR: 6 },
  { id: "G", a: 527, b: 600, light: "interior", sunAt: [S0 + 0.3, 0, 0], shadowR: 6 },
  { id: "H", a: 601, b: 686, light: "interior", sunAt: [S0, 0, -1], shadowR: 8 },
  { id: "I", a: 687, b: 830, light: "interior", sunAt: [S0 + 0.8, 0, 0], shadowR: 8 },
  { id: "J", a: 831, b: 990, light: "interior", sunAt: [R0 + 0.8, 0, -1], shadowR: 9 },
  { id: "K", a: 991, b: 1054, light: "night", sunAt: [C0, 0, -1], shadowR: 9 },
  { id: "L", a: 1055, b: 1103, light: "night", sunAt: [C0, 0, -1], shadowR: 9 },
  { id: "M", a: 1104, b: 1211, light: "night", sunAt: [T0, 0, -6], shadowR: 16 },
  { id: "N", a: 1212, b: 1302, light: "night", sunAt: [T0 - 2, 0, 2.5], shadowR: 8 },
  { id: "O", a: 1303, b: 1416, light: "interior", sunAt: [0.2, 0, -1.5], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [164.5, 830.5, 1302.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { leftover: 129, london: 200, y74: 250, hours: 309, two: 420, ten: 477, flip: 570, take1: 606, take2: 614, done: 648, label: 705, hears: 718, single: 797,
  weeks: 837, radio: 891, sales: 944, guess: 996, dance: 1058, one: 1122, america: 1176, eleven: 1229, plan: 1409 };
const KICKS = [{ f: BEAT.leftover, a: 0.6 }, { f: BEAT.ten, a: 0.6 }, { f: BEAT.done, a: 0.4 }, { f: BEAT.single, a: 0.7 }, { f: BEAT.radio, a: 0.4 }, { f: BEAT.dance, a: 0.9 }, { f: BEAT.one, a: 0.7 }, { f: BEAT.america, a: 0.7 }, { f: BEAT.plan, a: 0.6 }];
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let clock = 0; if (f >= 367) clock = lerp(0, 132, ramp(f, 374, 448, ss)); if (f >= 467) clock = lerp(132, 170, ramp(f, 469, 482, easeOut)) + Math.max(0, f - 482) * 0.012;
  return {
    fall: s === "B" ? ramp(f, BEAT.leftover - 3, BEAT.leftover + 22, easeIn) : 0,
    top: s === "O" ? ramp(f, BEAT.plan - 14, BEAT.plan, easeIn) : undefined,
    bus: ramp(f, 172, 236, (t) => t),
    clock, wedge: f >= BEAT.ten - 2 ? ramp(f, BEAT.ten - 2, BEAT.ten + 4) : 0,
    reel: f * 0.15,
    club: s === "L" ? ramp(f, BEAT.dance - 3, BEAT.dance + 1, (t) => t) : 0,
    board: f >= BEAT.america - 2 ? 1 : 0,
    pile: ramp(f, 1218, 1292, ss),
  };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.15, 1.6, 2.4], [0.2, 1.4, -1.6], 42, 2), C(100, [0.15, 1.6, 2.15], [0.2, 1.42, -1.6], 41, 0)],
  B: [C(101, [0.5, 1.75, 0.6], [0.5, 1.55, -1.9], 40, 0), C(126, [0.5, 1.72, 0.45], [0.5, 1.5, -1.9], 38, 0, ss), C(140, [0.45, 1.6, 0.9], [0.45, 1.2, -1.9], 44, -3, easeOut), C(164, [0.42, 1.58, 1.0], [0.4, 1.15, -1.9], 44, -2)],
  C: [C(165, [L0 + 4.5, 4.6, -11], [L0 + 4, 2.0, 4], 46, 0), C(215, [L0 + 4.2, 3.6, -7.5], [L0 + 3.6, 1.8, 4], 44, 0, ss), C(283, [L0 + 3.6, 1.85, -0.6], [L0 + 4.6, 1.6, 4.6], 42, -1, ss, [[L0 + 3.8, 2.8, -4]])],
  D: [C(284, [S0 - 1.5, 1.9, 2.9], [S0 - 1.6, 1.8, -2.3], 50, 0), C(366, [S0 - 1.5, 1.9, 2.5], [S0 - 1.65, 1.85, -2.3], 48, 1, ss)],
  E: [C(367, [S0 - 0.2, 1.9, 3.6], [S0 - 1.0, 1.85, -2.3], 46, 0), C(430, [S0 + 0.1, 1.85, 3.0], [S0 - 0.2, 1.7, -2.3], 42, 0, ss), C(466, [S0 + 0.25, 1.82, 2.5], [S0 + 0.15, 1.75, -2.3], 38, -2, ss)],
  F: [C(467, [S0 - 2.45, 2.25, 0.7], [S0 - 2.6, 2.25, -2.3], 36, 0), C(478, [S0 - 2.5, 2.27, 0.35], [S0 - 2.6, 2.27, -2.3], 34, 3, easeOut), C(526, [S0 - 2.52, 2.28, 0.25], [S0 - 2.6, 2.28, -2.3], 33, 2)],
  G: [C(527, [S0 + 0.55, 1.82, 3.0], [S0 + 0.62, 1.6, -0.5], 42, 0), C(600, [S0 + 0.6, 1.8, 2.7], [S0 + 0.65, 1.6, -0.5], 40, -1, ss)],
  H: [C(601, [S0 + 0.6, 1.95, 3.6], [S0 - 0.1, 1.55, -2.5], 44, 0), C(686, [S0 + 0.5, 1.9, 3.2], [S0 - 0.1, 1.55, -2.5], 42, 0, ss)],
  I: [C(687, [S0 + 1.0, 1.9, 4.2], [S0 + 1.0, 1.55, -0.5], 50, 0), C(760, [S0 + 1.0, 1.88, 3.9], [S0 + 1.0, 1.6, -0.5], 48, 0, ss), C(800, [S0 + 1.05, 1.86, 3.8], [S0 + 1.05, 1.7, -0.5], 47, -3, easeOut), C(830, [S0 + 1.05, 1.86, 3.75], [S0 + 1.05, 1.7, -0.5], 47, -2)],
  J: [C(831, [R0 + 0.9, 1.9, 4.2], [R0 + 1.1, 1.5, -2.6], 50, 0), C(900, [R0 + 1.0, 1.85, 4.0], [R0 + 1.2, 1.5, -2.6], 48, 0, ss), C(990, [R0 + 0.8, 1.8, 3.8], [R0 + 0.6, 1.5, -1], 44, 1, ss)],
  K: [C(991, [C0 + 0.3, 2.6, 5.2], [C0, 1.2, -1.5], 44, 0), C(1054, [C0 + 0.3, 2.3, 4.6], [C0, 1.3, -1.5], 42, 0, ss)],
  L: [C(1055, [C0 + 0.3, 2.2, 4.4], [C0, 1.4, -1.5], 44, 0), C(1062, [C0 + 0.35, 2.4, 4.9], [C0, 1.5, -1.5], 48, 3, easeOut), C(1103, [C0 + 0.6, 2.6, 5.2], [C0, 1.6, -1.5], 50, 1, ss)],
  M: [C(1104, [T0 + 3.2, 3.2, 1.5], [T0, 3.6, -7.5], 46, 0), C(1150, [T0 + 2.6, 4.2, -2.5], [T0, 5.5, -11.5], 44, 0, ss), C(1211, [T0 + 2.3, 4.4, -3.6], [T0, 5.7, -11.8], 42, 2, ss)],
  N: [C(1212, [T0 - 2.0, 1.7, 7.8], [T0 - 2.2, 1.1, 2.6], 44, 0), C(1302, [T0 - 2.0, 1.8, 7.2], [T0 - 2.25, 1.2, 2.6], 42, 1, ss)],
  O: [C(1303, [0.15, 1.6, 2.4], [0.2, 1.42, -1.6], 42, 0), C(1380, [0.12, 1.62, 1.75], [0.12, 1.5, -1.6], 38, 0, ss), C(1416, [0.1, 1.62, 1.4], [0.1, 1.55, -1.6], 35, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.5, 10]], B: [[101, 2.4, 9]], C: [[165, 20, 0], [250, 4.8, 5]], D: [[284, 4.0, 6]], E: [[367, 4.0, 6], [430, 3.0, 8]], F: [[467, 1.9, 9]], G: [[527, 2.4, 10]],
  H: [[601, 3.8, 6]], I: [[687, 3.6, 6], [800, 2.6, 8]], J: [[831, 3.6, 6]], K: [[991, 4.4, 5]], L: [[1055, 4.2, 6]], M: [[1104, 8, 0]], N: [[1212, 4.9, 6]], O: [[1303, 2.5, 10], [1380, 2.0, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pp = (id, o, pos, f, seed, opt = {}) => person(id, o, pos, { seed, blink: blinkAt(f, seed), tilt: br(f, seed), ...opt });
const teen = (f, pos, opt = {}) => pp("teen", K.YOU_NOW, pos, f, 3, { armR: "hold", heldR: K.phoneHeld(), kx: "ph", ...opt });
const you74 = (f, pos, opt = {}) => pp("you74", K.YOU74, pos, f, 3, opt);
const popIn = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const dance = (f, s) => { const b = Math.sin(f * 0.42 + s * 1.3); return { tilt: 7 * b, headTilt: 5 * b, armR: b > 0 ? "up" : "out", armL: b > 0.3 ? "out" : "up", expr: s % 3 ? "grin" : "laugh" }; };
/** a card that turns over around its vertical axis (t 0..1), swapping the face at half way */
const flipCard = (id, drawA, keyA, drawB, keyB, pos, h, cw, ch, t, cam) => {
  const yaw = Math.atan2(cam[0] - pos[0], cam[2] - pos[2]);
  const back2 = t > 0.5;
  return fx(id, back2 ? keyB : keyA, back2 ? drawB : drawA, pos, h, cw, ch, { rotY: yaw + Math.PI * (back2 ? t - 1 : t) });
};
// stair positions
const step = (n) => { const i = 10 - n; return [T0, 0.45 * (i + 1) + 0.03, -1.3 * i + 0.1]; };
const DANCE_POS = [[-1.5, -0.6], [1.4, -0.9], [-0.7, -2.2], [0.9, -2.6], [-2.2, -2.8], [2.1, -2.2], [-0.1, -3.8], [1.6, -4.0]];

export const actorsAt = (f, cam = [0, 0, 0]) => {
  const s = shotAt(f).id, out = [];
  const cp = [cam.x ?? cam[0], cam.y ?? cam[1], cam.z ?? cam[2]];
  if (s === "A" || s === "B" || s === "O") {
    const shock = s === "B" && f >= BEAT.leftover;
    let opt = { expr: "smile", look: 0.5 };
    if (s === "A") opt = { expr: f < 40 ? "grin" : "smile", look: f < 50 ? -0.25 : 0.5 };
    if (shock) opt = { expr: "shock", armL: "face", look: 0.75 };
    if (s === "O") opt = f < BEAT.plan - 16 ? { expr: "smile", look: -0.25 } : { expr: "grin", armL: "raise", look: 0.5 };
    out.push(teen(f, [0.0, 0, -0.9], opt));
    if (s !== "B") for (let i = 0; i < 3; i++) { const t0 = (s === "A" ? 4 : 1310) + i * 22, life = 40, t = (f - t0) / life; if (t > 0 && t < 1) out.push(fx("n" + i, "n" + i, K.note(i), [0.05 + 0.25 * t + 0.08 * Math.sin(f * 0.2 + i), 1.65 + 0.7 * t, -0.9], 0.22 * Math.min(1, t * 5, (1 - t) * 5), 220, 300)); }
  }
  if (s === "C") { // London 1974: you stroll along the pavement to the studio door
    const d = walk(f, 200, 1.1), x = Math.min(L0 + 4.4, L0 + 2.2 + d.dist), walking = f >= 200 && x < L0 + 4.4;
    out.push(you74(f, [x, 0, 3.9], { mode: walking ? "stroll" : "stand", phase: walking ? d.phase : 0, expr: "smile", facing: walking ? 1 : 0, armL: "hold", heldL: K.sheetHeld(), kx: "sh" }));
    if (f >= 236) out.push(fx("tag", "tag", K.youTag(), [x, 2.45 + 0.06 * Math.sin(f * 0.2), 3.9], 0.5 * popIn(f, 236), 300, 260));
  }
  const producer = (opt = {}) => pp("prod", K.PRODUCER, [S0 - 0.8, 0, -3.75], f, 7, { after: K.cans, kx: "cans", ...opt });
  if (s === "D" || s === "E" || s === "H") {
    const sweat = s === "E" && f > 400;
    out.push(you74(f, [S0 + 0.35, 0, 0.0], s === "H" ? (f < BEAT.done - 2 ? { expr: "whistle", armR: "face" } : { expr: "grin", armR: "out", armL: "out", headTilt: 6 }) : { expr: sweat ? "nervous" : "whistle", armR: "face", after: K.cans, kx: "cans" }));
    out.push(producer(s === "H" && f >= BEAT.done ? { expr: "smile", armR: "raise" } : { expr: sweat ? "stern" : "neutral" }));
    if (s === "H") {
      for (const [t0, n] of [[BEAT.take1 - 4, 1], [BEAT.take2 - 2, 2]]) { const life = n === 1 ? 10 : 34; if (f >= t0 && f < t0 + life) out.push(fx("sl", "sl" + n + q(clamp((f - t0) / 4), 0.25), K.slate(n, clamp((f - t0) / 4)), [S0 - 0.2, 1.0, 1.1], 0.55 * popIn(f, t0, 4), 460, 380)); }
      if (f >= BEAT.done) out.push(fx("bH", "b" + q(clamp((f - BEAT.done) / 14), 0.07), K.burst(clamp((f - BEAT.done) / 14)), [S0 + 0.35, 1.6, 0.3], 1.0, 600, 600));
    }
  }
  if (s === "G") {
    out.push(you74(f, [S0 + 0.35, 0, 0.0], { expr: f < 556 ? "nervous" : "pained", armL: "hold", heldL: K.sheetHeld(), armR: f > 560 ? "face" : undefined, kx: "sh", look: f < 556 ? 0.5 : -0.25 }));
    const t = ramp(f, BEAT.flip - 6, BEAT.flip + 8, ss);
    out.push(flipCard("vin", K.vinyl("A"), "vA", K.vinyl("B", "#9be36a"), "vB", [S0 + 1.05, 1.0, 0.45], 0.7 * popIn(f, 532), 500, 500, t, cp));
  }
  if (s === "I") {
    const d = walk(f, 689, 1.0), x = Math.max(S0 + 1.5, S0 + 2.1 - d.dist), walking = x > S0 + 1.5;
    const point = f >= BEAT.single - 3;
    out.push(pp("label", K.LABEL, [x, 0, 0.55], f, 9, walking ? { mode: "stroll", phase: d.phase, facing: -1, expr: "stern" } : point ? { expr: "grin", armR: "up" } : f >= BEAT.hears - 4 ? { expr: "smile", armL: "face", headTilt: -6 } : { expr: "stern" }));
    out.push(you74(f, [S0 + 0.4, 0, -0.1], point ? { expr: "shock", look: 0.75 } : { expr: "nervous", look: 0.5, armL: "hold", heldL: K.sheetHeld(), kx: "sh" }));
    const t = ramp(f, BEAT.single - 4, BEAT.single + 8, ss);
    out.push(flipCard("vin", K.vinyl("B", "#9be36a"), "vB", K.vinyl("A"), "vA", [S0 + 1.05, 1.75, 0.2], 0.55 * popIn(f, 750), 500, 500, t, cp));
    if (point) out.push(fx("bI", "b" + q(clamp((f - BEAT.single) / 14), 0.07), K.burst(clamp((f - BEAT.single) / 14), "#ffe066"), [S0 + 1.05, 1.6, 0.25], 1.2, 600, 600));
  }
  if (s === "J") { // five weeks, nothing happens
    out.push(you74(f, [R0 + 0.95, 0, 1.4], { expr: f < BEAT.sales ? "nervous" : "pained", armL: "hold", heldL: K.recordHeld(), kx: "rec", look: f < 880 ? 0.75 : 0.5 }));
    out.push(pp("cash", K.CASHIER, [R0 + 2.6, 0, -3.15], f, 11, { expr: "dazed", headTilt: 8 }));
    const n = Math.min(5, 1 + Math.floor(Math.max(0, f - BEAT.weeks) / 7)), fl = ((f - BEAT.weeks) / 7) % 1, flipping = f > BEAT.weeks && n < 5 && fl < 0.6;
    out.push(fx("cal", "w" + n + q(flipping ? fl / 0.6 : 0, 0.2), K.calCard("WEEK", String(n), flipping ? fl / 0.6 : 0), [R0 + 0.8, 1.95, -4.05], 0.85, 500, 500, { rotY: 0 }));
    if (f >= BEAT.radio - 2) out.push(fx("rx", "rx", K.redX(), [R0 + 2.0, 1.2, -2.0], 0.55 * popIn(f, BEAT.radio - 2, 6), 400, 400));
    out.push(fx("zz", "zz", K.zzz(), [R0 + 2.95, 2.45 + 0.05 * Math.sin(f * 0.15), -3.1], 0.38, 300, 200));
  }
  if (s === "K" || s === "L") {
    const on = s === "L";
    out.push(you74(f, [C0, 0, 0.6], on ? { ...dance(f, 3), seed: 3 } : { expr: "nervous", look: f < 1020 ? -0.5 : 0.5 }));
    if (!on) for (let i = 0; i < 3; i++) { const pt = popIn(f, 1000 + i * 6); if (pt > 0.01) out.push(fx("q" + i, "q", K.qmark(), [C0 - 0.6 + i * 0.6, 2.5 + (i % 2) * 0.2 + 0.05 * Math.sin(f * 0.2 + i), 0.4], 0.45 * pt, 260, 360, { roll: (i - 1) * 0.25 })); }
    if (on) DANCE_POS.forEach(([dx, dz], i) => { const pt = popIn(f, BEAT.dance + 1 + i * 2, 5); if (pt > 0.01) out.push(pp("d" + i, K.DANCERS[i], [C0 + dx, 0, dz], f, 20 + i, { ...dance(f, 20 + i), h: 2.25 * Math.min(1, pt) })); });
    if (on) for (let i = 0; i < 5; i++) { const t0 = BEAT.dance + i * 8, t = (f - t0) / 36; if (t > 0 && t < 1) out.push(fx("dn" + i, "dn" + i, K.note(i), [C0 - 1.6 + i * 0.8, 2.3 + 0.9 * t, -1 - i * 0.3], 0.34 * Math.min(1, t * 5, (1 - t) * 5), 220, 300)); }
  }
  if (s === "M") { // the record climbs the chart
    let p;
    const hopT = (a, b, n0, n1) => { const t = ramp(f, a, b, (x) => x), A = step(n0), B = step(n1); return [lerp(A[0], B[0], t), lerp(A[1], B[1], t) + 0.55 * Math.sin(Math.PI * t), lerp(A[2], B[2], t)]; };
    const hops = [[1104, 1108, 5, 4], [1108, 1112, 4, 3], [1112, 1117, 3, 2], [1117, 1122, 2, 1]];
    p = step(5);
    for (const [a, b, n0, n1] of hops) if (f >= a) p = f < b ? hopT(a, b, n0, n1) : step(n1);
    out.push(fx("rec", "rec", K.vinyl("A"), p, 0.8, 500, 500));
    out.push(you74(f, [T0 + 1.2, 2.25 + 0.03, -5.1 + 0.1], { expr: f < BEAT.one ? "smile" : "laugh", armR: f >= BEAT.one ? "up" : "out", armL: f >= BEAT.one ? "up" : undefined }));
    for (const t0 of [BEAT.one, BEAT.america]) if (f >= t0 - 1 && f < t0 + 16) out.push(fx("b" + t0, "b" + q(clamp((f - t0 + 1) / 16), 0.06), K.burst(clamp((f - t0 + 1) / 16), "#ffe066"), [T0, 5.1, -11.4], 1.8, 600, 600));
    if (f >= BEAT.one) out.push(fx("no1", "no1", K.no1(), [T0 + 0.95, 5.6, -11.2], 0.75 * popIn(f, BEAT.one), 400, 400, { roll: 0.15 }));
  }
  if (s === "N") {
    out.push(you74(f, [T0 - 1.55, 0, 3.5], { expr: f < BEAT.eleven ? "smile" : "shock", look: -0.5, armR: f >= BEAT.eleven ? "out" : undefined, armL: f >= BEAT.eleven ? "out" : undefined }));
    for (let i = 0; i < 6; i++) { const t0 = 1220 + i * 12, t = (f - t0) / 14; if (t > 0 && t < 1) out.push(fx("pf" + i, "p" + q(t, 0.1), K.puff(t), [T0 - 2.6 + (i % 3 - 1) * 0.5, 0.4 + 0.18 * i, 2.8], 0.6, 600, 600)); }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pop = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 66) out.push({ text: "THIS SONG?", y: 250, size: 150, alpha: f < 58 ? 1 : 1 - (f - 58) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.leftover - 2 && f < 162) out.push({ text: "A LEFTOVER", y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.leftover - 2, 162), scale: pop(BEAT.leftover - 2) });
  if (f >= BEAT.london - 4 && f < 245) out.push({ text: "LONDON", y: 230, size: 130, alpha: fade(BEAT.london - 4, 245) });
  if (f >= BEAT.y74 - 2 && f < 281) out.push({ text: "1974", y: 230, size: 190, color: "#ffe066", alpha: fade(BEAT.y74 - 2, 281), scale: pop(BEAT.y74 - 2) });
  if (f >= BEAT.hours - 2 && f < 364) out.push({ text: "3 HOURS BOOKED", y: 240, size: 104, alpha: fade(BEAT.hours - 2, 364), scale: pop(BEAT.hours - 2) });
  if (f >= BEAT.two - 4 && f < 464) out.push({ text: "2+ HOURS GONE", y: 240, size: 110, color: "#ffe066", alpha: fade(BEAT.two - 4, 464), scale: pop(BEAT.two - 4) });
  if (f >= BEAT.ten - 2 && f < 524) out.push({ text: "10 MIN LEFT", y: 240, size: 140, color: "#ff6a5a", alpha: fade(BEAT.ten - 2, 524), scale: pop(BEAT.ten - 2) });
  if (f >= BEAT.flip - 2 && f < 598) out.push({ text: "THE B-SIDE", y: 240, size: 140, color: "#9be36a", alpha: fade(BEAT.flip - 2, 598), scale: pop(BEAT.flip - 2) });
  if (f >= BEAT.take1 - 3 && f < BEAT.done - 2) out.push({ text: "2 TAKES", y: 240, size: 140, alpha: fade(BEAT.take1 - 3, BEAT.done - 2) });
  if (f >= BEAT.done - 2 && f < 684) out.push({ text: "DONE.", y: 240, size: 160, color: "#ffe066", alpha: fade(BEAT.done - 2, 684), scale: pop(BEAT.done - 2) });
  if (f >= BEAT.single - 3 && f < 828) out.push({ text: "NOW IT'S\nTHE SINGLE", y: 260, size: 116, color: "#ffe066", alpha: fade(BEAT.single - 3, 828), scale: pop(BEAT.single - 3) });
  if (f >= BEAT.weeks && f < 878) out.push({ text: "5 WEEKS", y: 240, size: 140, alpha: fade(BEAT.weeks, 878), scale: pop(BEAT.weeks) });
  if (f >= BEAT.radio - 4 && f < 922) out.push({ text: "NO RADIO", y: 240, size: 140, color: "#ff6a5a", alpha: fade(BEAT.radio - 4, 922), scale: pop(BEAT.radio - 4) });
  if (f >= 925 && f < 988) out.push({ text: "BARELY ANY\nSALES", y: 260, size: 120, alpha: fade(925, 988), scale: pop(925) });
  if (f >= BEAT.guess && f < 1053) { out.push({ text: "GUESS WHERE\nIT TOOK OFF", y: 250, size: 100, color: "#ffe066", alpha: fade(BEAT.guess, 1053), scale: pop(BEAT.guess) }); out.push({ text: "1 RADIO  2 TV  3 CLUBS", y: 430, size: 62, alpha: fade(BEAT.guess + 6, 1053) }); out.push({ text: "comment 1, 2 or 3", y: 510, size: 52, alpha: fade(BEAT.guess + 10, 1053) }); }
  if (f >= BEAT.dance - 2 && f < 1102) out.push({ text: "DANCE CLUBS", y: 240, size: 130, color: "#ff8ac0", alpha: fade(BEAT.dance - 2, 1102), scale: pop(BEAT.dance - 2) });
  if (f >= BEAT.one - 2 && f < 1168) out.push({ text: "#1 UK", y: 240, size: 170, color: "#ffe066", alpha: fade(BEAT.one - 2, 1168), scale: pop(BEAT.one - 2) });
  if (f >= BEAT.america - 2 && f < 1210) out.push({ text: "#1 USA", y: 240, size: 170, color: "#7ad0ff", alpha: fade(BEAT.america - 2, 1210), scale: pop(BEAT.america - 2) });
  if (f >= 1214 && f < 1300) { const n = Math.round(11 * ss(clamp((f - 1222) / 50))); out.push({ text: "~" + n + ",000,000", y: 240, size: 120, color: "#ffe066", alpha: fade(1214, 1300), scale: n >= 11 && f < 1280 ? 1.06 : 1 }); out.push({ text: "records worldwide (estimates vary)", y: 340, size: 46, alpha: fade(1226, 1300) }); }
  if (f >= BEAT.plan - 18) out.push({ text: "BACKUP PLAN", y: 250, size: 140, color: "#ffe066", alpha: Math.min(1, (f - BEAT.plan + 18) / 4), scale: pop(BEAT.plan - 18) });
  return out;
};
