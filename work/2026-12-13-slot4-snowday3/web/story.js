// SNOW DAY (Part 3) — 1473 frames (49.1 s), Jarnathan v3 voice. Series episode, fiction.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1473;
const S = (id, a, b, sunAt, shadowR = 14) => ({ id, a, b, light: "snow", sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 91, [0, 0, 27], 12), S("B", 92, 143, [0, 0, 28], 8), S("C", 144, 289, [-3.2, 0, -14.6], 9), S("D", 290, 372, [-3.2, 0, -14], 6),
  S("E", 373, 520, [-0.5, 0, -6], 20), S("F", 521, 616, [-0.4, 0, 28.4], 8), S("G", 617, 725, [0, 0, 27], 14), S("H", 726, 980, [0, 0, 27], 10),
  S("I", 981, 1086, [0, 0, 27.2], 9), S("J", 1087, 1282, [0.4, 0, 28.6], 8), S("L", 1283, 1393, [0, 0, 28.8], 7), S("M", 1394, 1440, [-0.6, 0, 28.2], 7),
  S("N", 1441, 1472, [0, 0, 28.8], 7),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const flash = (f, c) => { const d = f - c; if (d > -2.5 && d < 0) return 0.55 * (2.5 + d) / 2.5; if (d >= 0 && d < 6) return 0.55 * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(flash(f, 143.5), flash(f, 372.5));
const BEAT = { stops: 70, glass: 106, last: 144, one: 290, edge: 340, walk: 373, hand: 537, hits: 545, wall: 625, curving: 648, sky: 694, behind: 726,
  huge: 779, lamp: 836, shelf: 877, paper: 916, what: 981, comment: 1026, touches: 1101, twelve: 1144, never: 1218, letters: 1289, outside: 1361,
  backwards: 1394, name: 1445 };
const KICKS = [{ f: 545, a: 0.3 }, { f: 1445, a: 0.25 }];
export const worldAt = (f) => ({ hideGlassFlakes: (f >= 726 && f <= 980) || (f >= 1283 && (f <= 1393 || f >= 1441)) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const TT = [-3.08, 1.45, -14.0];
const YG = [-0.55, 0, 29.0], JG = [0.45, 0, 28.75]; // you / Juno at the glass (glass surface z≈30)
const FR = [-0.1, 1.05, 29.4]; // frost ring card soles (hand on glass)
const FN = [0.0, 1.25, 29.86]; // frost name card soles
const CAMS = {
  A: [C(0, [1.9, 1.1, 25.9], [-0.3, 1.7, 29.6], 46, 2), C(91, [1.6, 1.2, 26.4], [-0.4, 1.9, 29.8], 44, 0, ss)],
  B: [C(92, [0.9, 0.5, 27.6], [0.0, 1.2, 30.0], 44, 0), C(143, [0.8, 0.7, 27.9], [0.0, 1.9, 30.0], 42, -2, ss)],
  C: [C(144, [0.2, 1.8, -11.6], [-3.3, 1.45, -14.8], 46, 0), C(289, [-0.4, 1.8, -12.0], [-3.3, 1.55, -14.7], 44, 0, ss)],
  D: [C(290, [-1.6, 1.78, -14.0], [-3.08, 1.75, -14.0], 40, 0), C(372, [-1.9, 1.76, -14.0], [-3.08, 1.75, -14.0], 40, 1, ss)],
  E: [C(373, [1.4, 2.0, -3.0], [-0.6, 1.3, -11.0], 46, 0), C(520, [1.4, 2.1, 7.0], [-0.6, 1.3, -1.0], 46, 0, ss)],
  F: [C(521, [1.7, 1.55, 26.3], [-0.6, 1.35, 29.4], 42, 0), C(544, [1.5, 1.5, 26.7], [-0.55, 1.3, 29.5], 40, 0, ss), C(616, [1.6, 1.5, 26.55], [-0.6, 1.3, 29.5], 40, 2, ss)],
  G: [C(617, [0.6, 0.6, 26.5], [0.0, 2.6, 30.0], 54, 0), C(725, [0.4, 5.0, 24.5], [0.0, 13.0, 30.0], 56, -2, ss, [[0.6, 2.5, 26.0]])],
  H: [C(726, [0.0, 1.7, 27.0], [0.0, 2.0, 120], 46, 0), C(800, [0.0, 1.7, 27.3], [0.0, 2.0, 120], 44, 0, ss), C(826, [0.0, 1.7, 27.3], [-40, 40, 140], 42, -2, ss),
      C(862, [0.0, 1.7, 27.4], [-40, 40, 140], 40, -2, ss), C(870, [0.0, 1.7, 27.4], [0, -10, 140], 42, 0, ss), C(908, [0.0, 1.7, 27.5], [0, -10, 140], 40, 0, ss),
      C(914, [0.0, 1.7, 27.5], [46, 6, 140], 42, 2, ss), C(980, [0.0, 1.7, 27.7], [46, 6, 140], 38, 2, ss)],
  I: [C(981, [0.3, 1.55, 22.8], [0.1, 1.45, 28.5], 46, 0), C(1086, [0.25, 1.55, 23.3], [0.1, 1.45, 28.5], 44, 0, ss)],
  J: [C(1087, [1.9, 1.6, 26.2], [0.35, 1.5, 29.0], 40, 0), C(1282, [1.6, 1.6, 26.7], [0.35, 1.55, 29.0], 38, 1, ss)],
  L: [C(1283, [0.0, 1.75, 27.2], [0.0, 1.6, 30.0], 44, 0), C(1393, [0.0, 1.72, 27.6], [0.0, 1.6, 30.0], 42, 0, ss)],
  M: [C(1394, [-1.7, 1.62, 26.1], [-0.55, 1.65, 28.5], 40, 0), C(1440, [-1.6, 1.62, 26.35], [-0.55, 1.68, 28.5], 38, -1, ss)],
  N: [C(1441, [0.0, 1.7, 27.5], [0.0, 1.6, 30.0], 42, 0), C(1452, [0.0, 1.68, 28.0], [0.0, 1.6, 30.0], 40, -3, easeOut), C(1472, [0.0, 1.66, 28.05], [0.0, 1.6, 30.0], 40, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 4.4, 9]], B: [[92, 2.0, 10]], C: [[144, 0, 0]], D: [[290, 1.5, 10]], E: [[373, 0, 0]], F: [[521, 3.2, 11], [616, 2.8, 12]],
  G: [[617, 0, 0]], H: [[726, 0, 0]], I: [[981, 4.6, 8]], J: [[1087, 3.0, 11], [1282, 2.6, 12]], L: [[1283, 2.6, 9]], M: [[1394, 2.6, 12], [1440, 2.3, 13]], N: [[1441, 2.4, 9], [1472, 1.8, 11]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, opt = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.scarf(1), kx: "s1", ...opt });
const juno = (f, pos, opt = {}) => person("juno", K.JUNO, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.beanie, ...opt });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, YG, { expr: f < BEAT.stops ? "neutral" : "shock", look: 0.5, headTilt: f >= BEAT.stops ? -4 : 0 }));
  if (s === "C") {
    out.push(you(f, [-3.05, 0, -15.0], { expr: f < 200 ? "neutral" : "nervous", look: f < 190 ? -0.25 : 0.5, headTilt: f >= 200 ? 4 : 0 }));
    out.push(juno(f, [-3.9, 0, -16.4], { expr: "stern", armR: f > 175 ? "out" : undefined }));
  }
  if (s === "D") out.push(fx("tt", "tt1", K.timetable(1), TT, 0.6, 600, 700));
  if (s === "E") {
    const w = walk(f, BEAT.walk, 1.45), z = -10.5 + w.dist;
    out.push(you(f, [-0.9, 0, z], { mode: "stroll", phase: w.phase, expr: "neutral", look: 0.25 }));
    out.push(juno(f, [-0.1, 0, z - 1.1], { mode: "stroll", phase: (w.phase + 0.5) % 1, expr: "neutral", look: -0.25 }));
  }
  if (s === "F") {
    const k = q(clamp((f - BEAT.hits) / 40), 0.1);
    out.push(you(f, YG, { expr: f < BEAT.hits ? "neutral" : f < 580 ? "shock" : "nervous", armL: f >= BEAT.hand ? "out" : undefined, look: 0.5 }));
    if (f >= BEAT.hits) out.push(fx("ring", "ring" + k, K.frostRing(k), FR, 0.55, 400, 400));
  }
  if (s === "I") {
    out.push(you(f, [-0.45, 0, 27.6], { expr: "nervous", look: 0.25 }));
    out.push(juno(f, [0.55, 0, 26.7], { expr: f < BEAT.comment ? "neutral" : "stern", look: -0.25, armL: "hip" }));
  }
  if (s === "J") out.push(juno(f, JG, { expr: f < BEAT.twelve ? "neutral" : f < BEAT.never ? "nervous" : "dazed", armR: f >= BEAT.touches - 4 ? "out" : undefined, look: -0.5 }));
  if (s === "L" || s === "N") {
    const k = q(ramp(f, BEAT.letters - 6, BEAT.letters + 14), 0.1);
    const n = s === "N" ? 3 : f < 1310 ? 0 : f < 1336 ? 1 : f < 1362 ? 2 : 3;
    out.push(fx("fn", "fn" + k + "_" + n, K.frostName(s === "N" ? 1 : k, n), FN, 0.72, 900, 600));
  }
  if (s === "M") out.push(you(f, YG, { expr: "shock", look: 0.5, headTilt: -3 }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 88) out.push({ text: "THE SNOW\nSTOPS.", y: 270, size: 170, color: "#ffe066", alpha: f < 82 ? 1 : 1 - (f - 82) / 6 });
  if (f >= BEAT.last + 8 && f < 286) out.push({ text: "PART 2: THE TIMETABLE", y: 230, size: 80, alpha: fade(BEAT.last + 8, 286), box: "rgba(20,12,30,0.7)" });
  if (f >= BEAT.wall && f < 722) out.push({ text: "A WALL\nOF GLASS", y: 260, size: 150, color: "#ffe066", alpha: fade(BEAT.wall, 722), scale: pp(BEAT.wall) });
  if (f >= BEAT.what && f < 1084) out.push({ text: "WHAT'S OUT\nTHERE?", y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.what, 1084), scale: pp(BEAT.what) });
  if (f >= BEAT.comment && f < 1084) out.push({ text: "COMMENT YOUR THEORY", y: 480, size: 72, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 1084), scale: pp(BEAT.comment) });
  if (f >= BEAT.twelve + 30 && f < BEAT.never) out.push({ text: "212 SHAKES", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.twelve + 30, BEAT.never), scale: pp(BEAT.twelve + 30) });
  if (f >= BEAT.never && f < 1280) out.push({ text: "NEVER\nTHIS FAR", y: 260, size: 150, alpha: fade(BEAT.never, 1280), scale: pp(BEAT.never) });
  if (f >= BEAT.outside && f < END) out.push({ text: "PART 4\nTOMORROW", y: 280, size: 130, color: "#ffe066", box: "rgba(20,12,30,0.78)", alpha: fade(BEAT.outside, END + 6), scale: pp(BEAT.outside) });
  return out;
};
