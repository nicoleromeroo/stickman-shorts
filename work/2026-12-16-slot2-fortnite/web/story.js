// Fortnite's Free Mode Was Made in Two Months — 1261 frames (42.0 s), Jarnathan v3 voice. Known-thing story (YOU video).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { SX, EX, CX } from "./world.js";
export const FRAMES = 1261;
const S = (id, a, b, set, light, sunAt, shadowR = 6) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 77, "home", "gamer", [0, 0, 0.3]), S("B", 78, 177, "home", "gamer", [0, 0, 3]), S("C", 178, 238, "ext", "day", [EX, 0, -2], 18),
  S("D", 239, 285, "studio", "interior", [SX, 0, 0]), S("E", 286, 423, "studio", "interior", [SX, 0, 0], 4), S("F", 424, 493, "studio", "interior", [SX, 0, 0]),
  S("G", 494, 591, "studio", "interior", [SX, 0, 0], 4), S("H", 592, 658, "studio", "interior", [SX, 0, 0]), S("I", 659, 733, "studio", "interior", [SX, 0, 0]),
  S("J", 734, 789, "studio", "interior", [SX, 0, 0]), S("K", 790, 887, "studio", "interior", [SX, 0, -3]), S("K2", 888, 931, "studio", "interior", [SX, 0, -1]),
  S("L", 932, 985, "crowd", "day", [CX, 0, -10], 34), S("M", 986, 1077, "studio", "interior", [SX, 0, 0]), S("N", 1078, 1203, "studio", "dusty", [SX, 0, 1.3], 4),
  S("O", 1204, 1260, "home", "gamer", [0, 0, 0.3]),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 177.5), fl(f, 931.5, 0.7), fl(f, 1203.5));
const KICKS = [{ f: 388, a: 0.5 }, { f: 562, a: 0.35 }, { f: 758, a: 0.6 }, { f: 949, a: 0.3 }, { f: 1066, a: 0.7 }];
const bounce = (t) => (t < 0 || t > 1 ? 0 : Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t));
export const worldAt = (f) => {
  const id = shotAt(f).id, w = { homeBox: id === "O", night: 0, fort: 0, pizza: 0, big: null, small: null };
  if ("DEFGHIJ".includes(id) || id === "K2") w.big = { p: [-0.33, 0.9, 0.05], r: [0, 0.12, 0], tag: 1, tagR: 0.04 * Math.sin(f * 0.1) };
  if (id === "D" || (id === "E" && f < 383)) w.big.tag = 0;
  if (id === "E") { w.fort = ramp(f, 312, 354, (t) => t); if (f >= 383) { w.big.tag = back(clamp((f - 383) / 7), 2.4); w.big.tagR = 0.5 * Math.exp(-(f - 386) / 10) * Math.cos((f - 386) * 0.55); } }
  if (id === "F") w.big.p = [-0.78, 0.9, 0.1];
  if (id === "G") w.fort = 1;
  if (id === "G") {
    const drop = clamp((f - 546) / 15), y = lerp(1.72, 1.11, drop * drop) + (f < 546 ? 0.02 * Math.sin(f * 0.25) : 0);
    w.small = { p: [-0.33, y, 0.04], r: [0, 0.12 + (1 - drop) * 0.35 * Math.sin(f * 0.09), 0], s: 1 };
    w.big.lid = 2.0 * (ramp(f, 498, 510, easeOut) - ramp(f, 572, 580, easeIn)) ;
    w.big.s = 1 + 0.07 * bounce((f - 561) / 12) + 0.05 * bounce((f - 580) / 9);
  }
  if (id === "H") { w.pizza = clamp((f - 597) / 4, 0, 14.95); w.night = 0.5 - 0.5 * Math.cos((f - 592) / 66 * Math.PI * 2 * 3); w.big.p = [-0.4, 0.9, 0.0]; }
  if (id === "I" || id === "J" || id === "K2") { w.pizza = 2; w.big = null; }
  if (id === "M") {
    const g = 1 + 0.5 * back(clamp((f - 1006) / 8)) + 0.9 * back(clamp((f - 1024) / 9)) + 1.2 * back(clamp((f - 1042) / 9)), hop = 0.12 * Math.max(0, Math.sin((f - 990) / 12 * Math.PI)) * (f < 1002 ? 1 : 0);
    w.small = { p: [0.16, 0.9 + hop, -0.02], r: [0, -0.12, 0], s: g };
    const push = ramp(f, 1024, 1045, easeOut), t = clamp((f - 1047) / 19), b = bounce((f - 1066) / 14) * 0.12;
    w.big = { p: [lerp(-0.3, -0.36, push) + 0.1 * t, lerp(0.9, 0, t * t) + 0.35 * Math.sin(t * Math.PI) * (1 - t) + b, lerp(0.1, 0.4, push) + 1.0 * t], r: [Math.PI * 2 * ss(t), lerp(0.12, 0.3, t), 0.05 * t], tag: 1 };
  }
  if (id === "N") w.big = { p: [-0.4, 0, 1.4], r: [0, 0.3, 0.05], tag: 1, lid: 1.5 * ramp(f, 1140, 1158, (t) => back(t, 1.2)), tagR: 0.06 * Math.sin(f * 0.07) };
  return w;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const T = (x, y, z) => [SX + x, y, z], E3 = (x, y, z) => [EX + x, y, z], X3 = (x, y, z) => [CX + x, y, z];
const CAMS = {
  A: [C(0, [0.45, 1.5, 2.45], [0.0, 1.27, -0.1], 42, 2), C(77, [0.25, 1.42, 2.1], [0, 1.32, -0.1], 41, 0, ss)],
  B: [C(78, [0.25, 1.35, 0.1], [0, 1.2, 3.6], 52, -1), C(166, [0.05, 1.22, 0.75], [0, 1.15, 3.6], 49, 0, ss), C(177, [0, 1.15, 2.7], [0, 1.13, 3.6], 46, 0, easeIn)],
  C: [C(178, E3(1.6, 0.8, 9.2), E3(0, 3.6, -8), 46, -2), C(238, E3(0.9, 1.1, 7.2), E3(0, 3.5, -8), 46, 0, ss)],
  D: [C(239, T(0.5, 1.6, 2.1), T(0.1, 1.45, -0.8), 42, 1), C(285, T(0.3, 1.55, 1.7), T(0.1, 1.45, -0.8), 40, 0, ss)],
  E: [C(286, T(0.25, 1.8, 3.5), T(0.02, 1.25, 0), 41), C(356, T(0.2, 1.7, 3.15), T(0.02, 1.25, 0), 39, 0, ss), C(380, T(-0.1, 1.45, 1.65), T(-0.28, 1.2, 0.1), 38, 0, ss), C(423, T(-0.12, 1.42, 1.5), T(-0.28, 1.2, 0.1), 37, 2)],
  F: [C(424, T(0.3, 1.65, 2.5), T(0, 1.42, -0.8), 42), C(493, T(0.15, 1.6, 2.1), T(0.02, 1.42, -0.8), 41, 0, ss)],
  G: [C(494, T(0.15, 1.95, 2.1), T(-0.2, 1.42, 0), 40), C(591, T(0, 1.85, 1.75), T(-0.24, 1.32, 0), 39, -2, ss)],
  H: [C(592, T(0.2, 1.7, 3.4), T(0.02, 1.38, -0.2), 42), C(658, T(0.1, 1.62, 3.0), T(0.02, 1.42, -0.2), 41, 2, ss)],
  I: [C(659, T(1.75, 2.0, -2.15), T(1.75, 2.2, -4.8), 46), C(686, T(1.72, 2.0, -2.35), T(1.75, 2.2, -4.8), 45), C(700, T(0.35, 1.6, 2.4), T(0.05, 1.42, -0.8), 42, 0, ss, [[SX + 0.9, 1.8, 0.8]]), C(733, T(0.3, 1.58, 2.15), T(0.05, 1.42, -0.8), 41)],
  J: [C(734, T(0.6, 1.6, 2.2), T(0.5, 1.6, -0.9), 42, 0), C(757, T(0.58, 1.6, 2.0), T(0.5, 1.6, -0.9), 42, 0, ss), C(766, T(0.55, 1.6, 1.7), T(0.52, 1.68, -0.9), 42, -3, easeOut), C(789, T(0.53, 1.6, 1.6), T(0.52, 1.68, -0.9), 41, -3.5)],
  K: [C(790, T(1.75, 1.95, -1.6), T(1.75, 2.5, -4.8), 46), C(887, T(1.7, 1.98, -2.0), T(1.75, 2.48, -4.8), 45, 1, ss)],
  K2: [C(888, T(0.35, 1.6, 1.2), T(0.1, 1.62, -0.8), 42, -1), C(931, T(0.28, 1.6, 0.95), T(0.1, 1.62, -0.8), 40, 1, ss)],
  L: [C(932, X3(0.3, 1.5, 3.0), X3(0, 1.5, -2), 44), C(966, X3(0, 8.5, 11.5), X3(0, 1.2, -16), 50, 0, ss), C(985, X3(0, 9.6, 13.2), X3(0, 1.4, -18), 50, 0)],
  M: [C(986, T(0.1, 1.65, 3.2), T(-0.02, 1.25, 0), 41), C(1022, T(0.1, 1.65, 3.05), T(-0.02, 1.25, 0), 41), C(1062, T(0.15, 1.65, 4.3), T(-0.02, 0.95, 0.2), 44, 0, ss), C(1077, T(0.15, 1.62, 4.15), T(-0.04, 0.9, 0.3), 44, 1)],
  N: [C(1078, T(0.25, 0.95, 3.9), T(-0.36, 0.38, 1.4), 36), C(1203, T(0.02, 0.76, 3.5), T(-0.38, 0.4, 1.4), 35, 3, ss)],
  O: [C(1204, [0.5, 1.45, 3.0], [0.14, 1.25, -0.1], 43, 0), C(1260, [0.36, 1.42, 2.75], [0.18, 1.32, -0.1], 43, -2, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.2, 9]], B: [[78, 3.4, 4]], C: [[178, 0, 0]], D: [[239, 2.7, 9]], E: [[286, 2.5, 6], [380, 1.6, 8]], F: [[424, 3.0, 7]], G: [[494, 1.9, 7]], H: [[592, 2.8, 6]],
  I: [[659, 2.5, 3], [690, 2.5, 3], [700, 3.1, 7]], J: [[734, 3.0, 10], [766, 2.6, 10]], K: [[790, 3.0, 3]], K2: [[888, 1.8, 11]], L: [[932, 0, 0]], M: [[986, 2.4, 5], [1040, 3.6, 3]], N: [[1078, 2.5, 9], [1203, 1.8, 10]], O: [[1204, 2.3, 8]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.headset, ...o });
const youS = (f, pos, o = {}) => person("youS", K.YOUS, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.badge, ...o });
const boss = (f, pos, o = {}) => person("boss", K.BOSS, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), ...o });
const dev1 = (f, pos, o = {}) => person("dev1", K.DEV1, pos, { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), after: K.badge, ...o });
const dev2 = (f, pos, o = {}) => person("dev2", K.DEV2, pos, { seed: 11, blink: blinkAt(f, 11), tilt: br(f, 11), after: K.badge, ...o });
const coworkers = (f, out) => { out.push(dev1(f, T(-1.25, 0, -2.9), { expr: "smile", look: 0.5 })); out.push(dev2(f, T(1.35, 0, -2.6), { expr: "smile", look: -0.5 })); };
const confetti = (f, f0, out, at, n = 16, size = 0.07, spread = 0.9, up = 1.5) => {
  for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 4)) / 30; if (t < 0 || t > 1.6) continue; const a = i * 2.4, v = 0.5 + ((i * 37) % 10) / 12;
    out.push(fx("cf" + i, "cf" + i, K.confetti(i), [at[0] + Math.cos(a) * v * t * spread, Math.max(0.03, at[1] + up * t * (1.4 - 0.5 * v) - 2.2 * t * t), at[2] + Math.sin(a) * v * t * spread * 0.6], size, 100, 100, { roll: t * 9 + i })); }
};
export const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ",");
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "O") {
    const press = Math.floor(f / 4) % 2, glow = ["#ece4ff", "#dfe8ff", "#fff0f6"][Math.floor(f / 11) % 3];
    if (s === "A") out.push(you(f, [0, 0.5, -0.12], { mode: "sit", expr: f < 34 ? "grin" : f < 58 ? "laugh" : "smile", armL: "hold", armR: "hold", heldR: K.pad(press), kx: "pad" + press, look: 0.25 * Math.sin(f * 0.14), headTilt: 3 * Math.sin(f * 0.11), tilt: 3.5 * Math.sin(f * 0.11), tint: glow, ground: 0.53 }));
    else { const sh = f >= 1222; out.push(you(f, [-0.2, 0.5, -0.12], { mode: "sit", expr: f < 1222 ? "neutral" : f < 1238 ? "nervous" : "smile", look: f < 1222 ? 0.75 : 0, armL: sh ? "out" : "hold", armR: sh ? "out" : "hold", heldL: undefined, headTilt: sh ? 6 * Math.sin((f - 1222) * 0.22) : 4, tint: glow, ground: 0.53 })); }
  }
  if (s === "B") {
    const n = f < 106 ? 0 : f < 141 ? 1 : 2, k = f < 100 ? 0 : ramp(f, 100, 155, (t) => t);
    out.push(n === 0 && f < 92 ? fx("tv", "tvp" + (f >> 1), K.tvPlay((f - 78) / 20), [0, 0.63, 3.652], 1.0, 640, 360, { rotY: Math.PI, base: 0, tint: "#ffffff", k: 1.5 })
      : fx("tv", "tv" + n + q(k, 0.02), K.tvMonths(n, q(k, 0.02)), [0, 0.63, 3.652], 1.0, 640, 360, { rotY: Math.PI, base: 0, tint: "#ffffff", k: 1.8 }));
  }
  if (s === "C") { const w = walk(f, 170, 0.9, 1.9); out.push(youS(f, E3(0.15, 0.04, 2.0 - w.dist * 0.6), { mode: "stroll", phase: w.phase, expr: f < 205 ? "smile" : "grin", armR: f > 206 ? "up" : undefined })); }
  if (s === "D") { coworkers(f, out); out.push(youS(f, T(0.2, 0, -0.85), { expr: f < 262 ? "smile" : "grin", armR: "raise", headTilt: 3 * Math.sin(f * 0.1), look: 0.25 })); }
  if (s === "E") { coworkers(f, out); out.push(youS(f, T(0.1, 0, -0.7), { expr: f < 352 ? "smile" : f < 388 ? "grin" : "nervous", look: f < 356 ? 0.5 : -0.5, armR: f > 312 && f < 354 ? "raise" : undefined })); }
  if (s === "F") {
    const give = ramp(f, 446, 462, easeOut), got = f >= 466;
    out.push(dev2(f, T(0.05, 0, -2.6), { expr: "smile" }));
    out.push(boss(f, T(-0.42, 0, -0.95), { expr: f < 466 ? "smile" : "grin", look: 0.5, armR: got ? undefined : f > 446 ? "out" : "raise", heldR: got ? undefined : K.miniBox(), kx: got ? "" : "mb", tilt: 3 * give }));
    out.push(youS(f, T(0.42, 0, -0.75), { expr: f < 466 ? "neutral" : f < 480 ? "shock" : "smile", look: -0.5, armL: got ? "hold" : f > 452 ? "raise" : undefined, heldL: got ? K.miniBox() : undefined, kx: got ? "mb" : "" }));
  }
  if (s === "G") { out.push(youS(f, T(0.1, 0, -0.9), { expr: f < 562 ? "neutral" : "grin", look: -0.5, headTilt: -4 })); out.push(boss(f, T(-0.75, 0, -1.6), { expr: "smile", look: 0.5 }));
    const t = (f - 562) / 12; if (t >= 0 && t <= 1) out.push(fx("puff", "pf" + q(t, 0.1), K.puff(t), T(-0.33, 1.3, 0.25), 0.5, 300, 300)); }
  if (s === "H") {
    const d = (f - 592) / 66;
    out.push(youS(f, T(0.02, 0, -0.75), { expr: d < 0.2 ? "grin" : d < 0.45 ? "stern" : d < 0.75 ? "nervous" : "dazed", look: 0.5 * Math.sin(f * 0.35), tilt: 4 * Math.sin(f * 0.22), headTilt: 5 * Math.sin(f * 0.16) + 6 * d, armL: Math.floor(f / 5) % 2 ? "hold" : "raise", armR: Math.floor(f / 5 + 1) % 2 ? "hold" : "raise" }));
    out.push(dev1(f, T(-0.85, 0, -2.2), { expr: d < 0.5 ? "stern" : "dazed", tilt: 3 * Math.sin(f * 0.2 + 1) })); out.push(dev2(f, T(0.95, 0, -2.4), { expr: d < 0.5 ? "stern" : "dazed", tilt: 3 * Math.sin(f * 0.24 + 2) }));
  }
  if (s === "I") {
    out.push(fx("cal", "calS", K.cal("SEP", 26, "LAUNCH"), T(1.75, 1.35, -4.7), 1.2, 500, 560, { rotY: 0, base: 0, k: 1.6 }));
    out.push(youS(f, T(-0.42, 0, -0.75), { expr: "pained", look: f > 702 ? 0.5 : 0, headTilt: -5 })); out.push(boss(f, T(0.02, 0, -1.9), { expr: "nervous", look: f > 704 ? 0.5 : 0 }));
    out.push(dev1(f, T(0.42, 0, -0.95), { expr: f > 712 ? "grin" : "neutral", armR: f > 700 ? "up" : undefined, look: -0.25 }));
  }
  if (s === "J") {
    const on = f >= 752;
    out.push(dev1(f, T(0.36, 0, -0.9), { expr: f < 740 ? "smile" : "grin", armL: "hold", heldL: K.miniBox(), armR: "raise", heldR: on ? K.sign("FREE?") : undefined, kx: "j" + on, tilt: on ? 3 * Math.sin((f - 752) * 0.3) : 0 }));
    out.push(boss(f, T(-0.3, 0, -2.2), { expr: on ? "shock" : "neutral", look: 0.5 })); out.push(youS(f, T(1.15, 0, -2.4), { expr: on ? "shock" : "neutral", look: -0.5 }));
  }
  if (s === "K") {
    const M = ["SEP", "OCT", "NOV", "DEC", "JAN", "FEB", "MAR"], i = clamp(Math.floor((f - 800) / 10) + 1, 0, 6);
    out.push(fx("cal", "cal" + i, K.cal(M[i]), T(1.75, 1.3, -4.7), 1.2, 500, 560, { rotY: 0, base: 0, k: 1.6 }));
    for (let j = 0; j < 6; j++) { const t = (f - 800 - j * 10) / 24; if (t < 0 || t > 1) continue; out.push(fx("pg" + j, "pg", K.page(j), T(1.75 + (j % 2 ? 0.45 : -0.45) * t, 1.9 - 1.1 * t * t, -4.5 + 0.8 * t), 0.4, 200, 240, { roll: (j % 2 ? -1 : 1) * 2.5 * t })); }
  }
  if (s === "K2") { out.push(youS(f, T(0.1, 0, -0.8), { expr: f < 910 ? "smile" : "grin", armR: "hip", look: f < 905 ? 0.75 : 0, headTilt: 5 })); out.push(dev2(f, T(-0.75, 0, -2.4), { expr: "neutral", look: 0.5 })); }
  if (s === "L") {
    out.push(you(f, X3(0, 0.1 * Math.abs(Math.sin(f * 0.22)), -0.6), { expr: "laugh", armR: "up", armL: "up", ground: 0.02 }));
    confetti(f, 946, out, X3(0, 5.5, 3), 18, 0.2, 3.2, 3.2);
  }
  if (s === "M") {
    const j = f >= 1042 ? 0.07 * Math.abs(Math.sin((f - 1042) * 0.3)) : 0, ex = f < 1006 ? "neutral" : f < 1042 ? "shock" : "laugh";
    out.push(youS(f, T(-0.62, j, -0.85), { expr: ex, look: f < 1060 ? 0.5 : 0, armL: f > 1042 ? "up" : undefined, ground: 0 })); out.push(dev1(f, T(0.82, j, -0.95), { expr: ex, look: -0.5, armR: f > 1042 ? "up" : undefined, ground: 0 }));
    out.push(boss(f, T(0.12, 0, -1.9), { expr: ex }));
    confetti(f, 1048, out, T(0.15, 1.7, 0.3), 18, 0.08, 1.3, 1.7);
    const t = (f - 1066) / 12; if (t >= 0 && t <= 1) out.push(fx("puff", "pf" + q(t, 0.1), K.puff(t), T(-0.4, 0, 1.75), 0.7, 300, 300));
  }
  if (s === "N") {
    const c = Math.cos(0.3), n = Math.sin(0.3), loc = (x, y, z) => T(-0.4 + x * c + z * n, y, 1.4 - x * n + z * c);
    out.push(fx("web", "web", K.web(), loc(-0.12, 0.33, 0.172), 0.2, 400, 400, { rotY: 0.3, base: 0 }));
    const y = 0.75 - 0.32 * ramp(f, 1082, 1125) + 0.02 * Math.sin(f * 0.1);
    out.push(fx("spd", "spd", K.spider(), T(-0.02, y - 0.1, 1.62), 0.2, 200, 200, { base: 0, roll: 0.12 * Math.sin(f * 0.09) }));
    if (f >= 1154) { const t = (f - 1154) / 50, m = Math.floor(f / 3) % 2; out.push(fx("moth", "moth" + m, K.moth(m), T(-0.4 + 0.16 * Math.sin(t * 7), 0.5 + 0.42 * t, 1.62 + 0.12 * t), 0.13, 200, 200, { roll: 0.4 * Math.sin(t * 9) })); }
    const p = (f - 1156) / 16; if (p >= 0 && p <= 1) out.push(fx("puff", "pf" + q(p, 0.1), K.puff(p), T(-0.4, 0.5, 1.5), 0.35, 300, 300));
    for (let i = 0; i < 6; i++) { const t = ((f + i * 23) % 110) / 110; out.push(fx("mote" + i, "mote", (p) => p.ell(20, 20, 9, 9, "#ffe8c0", 0), T(-0.7 + i * 0.13 + 0.05 * Math.sin(t * 6 + i), 0.15 + 0.6 * t, 1.75 + (i % 3) * 0.1), 0.02, 40, 40)); }
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 76) out.push({ text: "FORTNITE:\nMADE IN\n2 MONTHS?", y: 310, size: 140, color: "#ffe066", alpha: f < 70 ? 1 : 1 - (f - 70) / 6 });
  put(141, 174, "2 MONTHS", { size: 170 });
  put(183, 236, "SUMMER 2017", { size: 130 });
  put(388, 421, "$40", { size: 210 });
  if (f >= 597 && f < 657) { const d = Math.min(14, Math.floor((f - 597) / 4) + 1); out.push({ text: "DAY " + d, y: 270, size: 180, color: d === 14 ? "#ff7a6a" : "#ffe066", alpha: fade(597, 657) }); }
  put(664, 696, "2 WEEKS LEFT", { size: 130, y: 240 });
  put(758, 788, "FREE?", { size: 220, color: "#7af09a" });
  if (f >= 792 && f < 931) out.push({ text: "HOW MANY\nPLAYERS?", y: 260, size: 140, color: "#ffe066", alpha: fade(792, 931), scale: pp(792) });
  put(844, 887, "6 MONTHS LATER", { y: 480, size: 84, color: "#8fd8ff", box: "rgba(20,12,30,0.75)" });
  put(893, 931, "COMMENT A NUMBER", { y: 480, size: 84, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  if (f >= 938 && f < 985) out.push({ text: fmt(45e6 * ramp(f, 934, 966, easeOut)) + (f >= 966 ? "+" : ""), y: 260, size: 158, color: "#ffe066", alpha: fade(938, 985), scale: 1 + 0.15 * Math.max(0, 1 - Math.abs(f - 968) / 5) });
  if (f >= 940 && f < 985) out.push({ text: "PLAYERS", y: 400, size: 96, color: "#ffffff", alpha: fade(940, 985) });
  put(1040, 1076, "IT BECAME\nTHE GAME", { size: 130 });
  return out;
};
