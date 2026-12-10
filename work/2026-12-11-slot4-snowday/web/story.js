// SNOW DAY (Part 1) — 1386 frames (46.2 s), Jarnathan v3 voice. Series episode, fiction.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1386;
const B = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 150, light: "snow", sunAt: [B, 0, -1], shadowR: 7 },
  { id: "B", a: 151, b: 254, light: "snow", sunAt: [B, 0, -1], shadowR: 7 },
  { id: "C", a: 255, b: 372, light: "snow", sunAt: [0, 0, -6], shadowR: 25 },
  { id: "D", a: 373, b: 566, light: "snow", sunAt: [0, 0, -10], shadowR: 30 },
  { id: "E", a: 567, b: 703, light: "snow", sunAt: [-4, 0, -10], shadowR: 30 },
  { id: "F", a: 704, b: 859, light: "snow", sunAt: [B, 0, -1], shadowR: 6 },
  { id: "G", a: 860, b: 976, light: "snow", sunAt: [B, 0, -1], shadowR: 7 },
  { id: "H", a: 977, b: 1093, light: "snow", sunAt: [4, 0, 0], shadowR: 12 },
  { id: "I", a: 1094, b: 1178, light: "snow", sunAt: [2, 0, 0], shadowR: 14 },
  { id: "J", a: 1179, b: 1277, light: "snow", sunAt: [2, 0, 0], shadowR: 14 },
  { id: "K", a: 1278, b: 1343, light: "snow", sunAt: [2, 0, 0], shadowR: 14 },
  { id: "L", a: 1344, b: 1385, light: "snow", sunAt: [2, 0, 0], shadowR: 8 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const flashAt = (f) => { const d = f - 1094.5; if (d > -2.5 && d < 0) return 0.5 * (2.5 + d) / 2.5; if (d >= 0 && d < 5) return 0.5 * (1 - d / 5); return 0; };
const BEAT = { buzz: 4, snow: 101, up: 189, cars: 431, people: 465, foot: 498, same: 632, deliv: 745, never: 806, what: 860, theory: 916, out: 977, crunch: 1018, shake: 1094, huge: 1179, eye: 1278, you: 1344 };
const KICKS = [{ f: 4, a: 0.12 }, { f: 1096, a: 0.9 }, { f: 1112, a: 0.6 }, { f: 1127, a: 0.75 }, { f: 1145, a: 0.5 }, { f: 1162, a: 0.35 }, { f: 1300, a: 0.18 }];
export const worldAt = (f) => {
  const st = {};
  if (f >= 1094 && f <= 1178) { st.swirl = ramp(f, 1094, 1104, easeOut) * (1 - ramp(f, 1160, 1178)); st.flicker = 1; }
  if (f >= 1179 && f <= 1277) { st.shape = clamp((f - 1186) / 88); st.skyClouds = 1; }
  if (f >= 1278 && f <= 1343) { st.eye = ramp(f, 1283, 1302, easeOut); st.skyClouds = 1; }
  return st;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const EYE = [-6, 70, -170];
const CAMS = {
  A: [C(0, [B - 0.95, 1.5, 2.1], [B - 1.6, 1.35, -0.7], 42, 2), C(150, [B - 1.05, 1.5, 1.75], [B - 1.6, 1.4, -0.7], 40, -1, ss)],
  B: [C(151, [B - 0.9, 1.75, 2.6], [B + 1.0, 1.7, -3], 46, 0), C(205, [B - 0.4, 1.75, 1.9], [B + 1.0, 1.8, -3], 44, 0, ss), C(254, [B - 0.1, 1.8, 1.3], [B + 1.1, 1.9, -3], 42, 2, ss)],
  C: [C(255, [0.6, 1.6, 9], [0, 5, -20], 50, 0), C(372, [0.5, 1.5, 8], [0, 15, -20], 50, -2, ss)],
  D: [C(373, [0.5, 15, 24], [0, 2, -20], 50, 0), C(566, [0.6, 3.4, 15], [0, 2.4, -20], 50, 1, ss)],
  E: [C(567, [2.2, 3.0, 9], [-5.7, 3.4, -14], 50, 0), C(703, [1.2, 3.3, 5.5], [-5.7, 3.4, -14], 48, -1, ss)],
  F: [C(704, [B + 0.05, 1.58, 2.45], [B, 1.56, 0.3], 40, 0), C(859, [B + 0.03, 1.58, 2.15], [B, 1.56, 0.3], 39, 1, ss)],
  G: [C(860, [B + 0.35, 1.75, 0.9], [B + 0.75, 1.65, -2.4], 42, 0), C(976, [B + 0.45, 1.75, 0.55], [B + 0.75, 1.68, -2.4], 40, -2, ss)],
  H: [C(977, [1.2, 0.55, 3.5], [4.6, 1.2, 0], 46, 0), C(1093, [0.9, 0.6, 3.0], [3.2, 1.2, 0.2], 44, 0, ss)],
  I: [C(1094, [-1.6, 1.7, 5.4], [2.5, 1.5, 0.3], 46, 0), C(1110, [-1.4, 1.75, 5.2], [2.5, 1.5, 0.3], 46, -4, easeOut), C(1140, [-1.3, 1.75, 5.0], [2.5, 1.5, 0.3], 46, 3, ss), C(1178, [-1.2, 1.7, 4.8], [2.5, 1.6, 0.3], 46, -1, ss)],
  J: [C(1179, [3.2, 0.55, 4.4], [1.0, 9, -30], 52, 0), C(1277, [3.1, 0.5, 4.1], [0.6, 10.5, -30], 52, 2, ss)],
  K: [C(1278, [-0.6, 1.7, 1.6], EYE, 46, 0), C(1343, [-0.6, 1.7, 1.6], EYE, 38, -2, ss)],
  L: [C(1344, [2.95, 1.6, 2.3], [2.6, 1.5, 0.5], 40, 0), C(1385, [2.85, 1.58, 1.7], [2.6, 1.52, 0.5], 37, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.9, 10]], B: [[151, 0, 0]], C: [[255, 0, 0]], D: [[373, 0, 0]], E: [[567, 0, 0]], F: [[704, 2.15, 12], [859, 1.85, 12]],
  G: [[860, 3.2, 9], [976, 2.9, 10]], H: [[977, 0, 0]], I: [[1094, 0, 0]], J: [[1179, 0, 0]], K: [[1278, 0, 0]], L: [[1344, 1.85, 12], [1385, 1.25, 14]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, opt = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const P0 = [2.6, 0, 0.5]; // where you stand in the street

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const buzz = (f >= 2 && f < 34) || (f >= 52 && f < 66);
    out.push(you(f, [B - 1.6, 0, -0.7], { expr: f < BEAT.snow ? "neutral" : "grin", armR: "hold", heldR: K.phoneHeld(1, buzz && Math.floor(f / 3) % 2 ? 1 : 0), kx: "ph" + (buzz && Math.floor(f / 3) % 2 ? 1 : 0), armL: f >= BEAT.snow + 4 ? "up" : undefined, look: f < BEAT.snow ? 0.25 : 0 }));
  }
  if (s === "B") {
    const w = walk(f, 152, 1.35), d = Math.min(w.dist, 2.6), t = d / 2.6, moving = w.dist < 2.6;
    out.push(you(f, [lerp(B - 1.4, B + 0.55, t), 0, lerp(-0.7, -2.3, t)], { mode: moving ? "stroll" : "stand", phase: w.phase, expr: f < BEAT.up ? "smile" : "shock", armL: f >= BEAT.up + 2 ? "face" : undefined }));
  }
  if (s === "F") out.push(fx("chat", "chat" + (f >= BEAT.never ? 2 : f >= BEAT.deliv ? 1 : 0), K.chatPhone(f >= BEAT.never ? 2 : f >= BEAT.deliv ? 1 : 0), [B, 0.95, 0.3], 1.25, 600, 1100, { tint: "#ffffff" }));
  if (s === "G") out.push(you(f, [B + 0.75, 0, -2.3], { expr: f < BEAT.theory ? "nervous" : "dazed", look: f < BEAT.theory ? 0.25 : 0, armR: "hold", heldR: K.phoneHeld(0.5), kx: "ph0", armL: f >= BEAT.theory ? "out" : undefined, headTilt: f >= BEAT.theory ? 5 : 0 }));
  if (s === "H") {
    const w = walk(f, 980, 1.0), x = Math.max(5.2 - w.dist, P0[0]), moving = x > P0[0];
    out.push(you(f, [x, 0, lerp(0, P0[2], clamp((5.2 - x) / 2.6))], { mode: moving ? "stroll" : "stand", phase: w.phase, expr: f < BEAT.crunch ? "smile_closed" : "nervous", look: f >= BEAT.crunch ? 0.25 : 0 }));
  }
  if (s === "I") {
    const wob = Math.sin(f * 0.6) * 6 * (1 - ramp(f, 1150, 1178));
    out.push(you(f, P0, { expr: "shock", armL: "out", armR: "out", tilt: q(wob, 1), roll: wob * 0.006 }));
  }
  if (s === "J") out.push(you(f, P0, { expr: f < 1215 ? "shock" : "dazed", armL: f >= 1215 ? "face" : undefined }));
  if (s === "L") out.push(you(f, P0, { expr: "shock", blink: 0 }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 98) out.push({ text: "SNOW DAY?", y: 280, size: 190, color: "#ffe066", alpha: f < 92 ? 1 : 1 - (f - 92) / 6 });
  if (f >= BEAT.snow && f < 148) out.push({ text: "SNOW DAY!", y: 280, size: 200, color: "#ffe066", alpha: fade(BEAT.snow, 148), scale: pp(BEAT.snow) });
  if (f >= BEAT.up && f < 252) out.push({ text: "FALLING\nUP?!", y: 280, size: 160, alpha: fade(BEAT.up, 252), scale: pp(BEAT.up) });
  if (f >= BEAT.cars && f < 564) out.push({ text: "NO CARS", y: 230, size: 100, alpha: fade(BEAT.cars, 564), scale: pp(BEAT.cars) });
  if (f >= BEAT.people && f < 564) out.push({ text: "NO PEOPLE", y: 350, size: 100, alpha: fade(BEAT.people, 564), scale: pp(BEAT.people) });
  if (f >= BEAT.foot && f < 564) out.push({ text: "NO FOOTPRINTS", y: 470, size: 100, color: "#ffe066", alpha: fade(BEAT.foot, 564), scale: pp(BEAT.foot) });
  if (f >= BEAT.same && f < 701) out.push({ text: "SAME\nWINDOW.", y: 280, size: 150, color: "#ffe066", alpha: fade(BEAT.same, 701), scale: pp(BEAT.same) });
  if (f >= BEAT.what && f < 974) out.push({ text: "WHAT'S\nGOING ON?", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.what, 974), scale: pp(BEAT.what) });
  if (f >= BEAT.theory && f < 974) out.push({ text: "COMMENT YOUR THEORY", y: 470, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.theory, 974), scale: pp(BEAT.theory) });
  if (f >= BEAT.crunch && f < 1090) out.push({ text: "NO CRUNCH.", y: 280, size: 140, alpha: fade(BEAT.crunch, 1090), scale: pp(BEAT.crunch) });
  if (f >= 1296 && f < END) out.push({ text: "PART 2\nTOMORROW", y: 290, size: 130, color: "#ffe066", box: "rgba(20,12,30,0.78)", alpha: fade(1296, END + 6), scale: pp(1296) });
  return out;
};
