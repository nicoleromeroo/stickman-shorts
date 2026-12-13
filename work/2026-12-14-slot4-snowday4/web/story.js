// SNOW DAY (Part 4) — 1376 frames (45.9 s), Jarnathan v3 voice. Series episode, fiction.
// Sets: town square with the brass hatch (0,-33) inside the dome; recap at the glass (z≈30); gear chamber at x=-1000.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1376;
const S = (id, a, b, light, sunAt, shadowR = 14) => ({ id, a, b, light, sunAt, shadowR });
const CX = -1000;
export const SHOTS = [
  S("A", 0, 108, "snow", [0, 0, -32], 10), S("B", 109, 260, "snow", [0, 0, 28.8], 7), S("C", 261, 367, "snow", [0, 0, -33], 9),
  S("D", 368, 464, "candle", [CX + 4.5, 0, 5.5], 12), S("E", 465, 587, "candle", [CX, 0, -4], 22), S("F", 588, 749, "candle", [CX, 0, -2.5], 12),
  S("G", 750, 935, "candle", [CX + 2, 0, 2], 8), S("H", 936, 1026, "candle", [CX, 0, -1], 8), S("I", 1027, 1123, "candle", [CX, 0, -2.5], 12),
  S("J", 1124, 1228, "candle", [CX, 0, -2], 18), S("K", 1229, 1335, "candle", [CX + 2, 0, 2], 8), S("L", 1336, 1375, "candle", [CX + 2.3, 0, 1.6], 7),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const flash = (f, c) => { const d = f - c; if (d > -2.5 && d < 0) return 0.55 * (2.5 + d) / 2.5; if (d >= 0 && d < 6) return 0.55 * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(flash(f, 108.5), flash(f, 260.5));
const BEAT = { tick: 64, last: 109, name: 132, back: 208, juno: 261, brush: 275, hatch: 337, climb: 368, dark: 430, gears: 465, bigger: 483, turning: 529,
  middle: 588, key: 633, toy: 673, quiet: 750, every: 814, forgets: 865, plays: 936, comment: 975, then: 1027, turn: 1068, tune: 1124, fills: 1163,
  looks: 1229, scarf: 1289, who: 1336 };
const KICKS = [{ f: 1336, a: 0.22 }];
export const worldAt = (f) => ({ tick: f < 261, hideGlassFlakes: false, brush: ramp(f, BEAT.brush, BEAT.hatch - 4), key: f >= 1040 ? Math.pow(Math.max(0, f - 1040), 1.15) * 0.022 : 0,
  drumT: Math.max(0, f - BEAT.tune), spinT: Math.max(0, f - BEAT.tune), notes: f >= BEAT.tune + 6 ? f - BEAT.tune : -1 });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const FN = [0.0, 1.25, 29.86];
const YK = [CX + 1.2, 0, 2.9], JK = [CX + 2.3, 0, 1.7];
const CAMS = {
  A: [C(0, [1.9, 1.5, -28.6], [-0.1, 1.3, -32.2], 46, 2), C(108, [1.6, 1.4, -29.1], [-0.1, 1.2, -32.4], 44, 0, ss)],
  B: [C(109, [0.0, 1.75, 27.3], [0.0, 1.6, 30.0], 44, 0), C(260, [0.0, 1.7, 27.9], [0.0, 1.6, 30.0], 40, -1, ss)],
  C: [C(261, [0.9, 2.9, -27.4], [0.3, 1.0, -33.4], 50, 0), C(367, [0.7, 2.6, -28.1], [0.2, 0.9, -33.4], 48, 1, ss)],
  D: [C(368, [CX + 1.2, 1.6, 11.5], [CX + 4.5, 6.0, 5.5], 50, 0), C(464, [CX + 1.4, 1.7, 11.0], [CX + 4.4, 2.0, 5.5], 50, 0, ss)],
  E: [C(465, [CX + 2.6, 1.6, 9.5], [CX + 0.5, 4.2, -6.0], 60, 0), C(587, [CX + 2.2, 3.2, 9.0], [CX + 0.0, 5.2, -6.0], 60, -2, ss)],
  F: [C(588, [CX + 1.0, 2.6, 6.2], [CX + 0.0, 2.4, -2.5], 50, 0), C(749, [CX + 0.5, 5.4, 3.0], [CX + 0.0, 5.6, -2.5], 46, 1, ss, [[CX + 1.0, 3.8, 5.0]])],
  G: [C(750, [CX + 1.4, 1.75, 4.6], [CX + 2.3, 1.72, 1.7], 40, 0), C(935, [CX + 1.5, 1.74, 4.3], [CX + 2.3, 1.74, 1.7], 38, 2, ss)],
  H: [C(936, [CX - 0.6, 1.9, 2.6], [CX - 0.2, 1.0, -1.2], 46, 0), C(1026, [CX - 0.3, 1.8, 2.2], [CX - 0.1, 1.0, -1.2], 44, 0, ss)],
  I: [C(1027, [CX + 1.4, 1.6, 4.4], [CX + 0.0, 5.0, -2.5], 50, 0), C(1123, [CX + 0.9, 2.2, 2.6], [CX + 0.0, 5.4, -2.5], 46, -2, ss)],
  J: [C(1124, [CX - 3.6, 2.8, 8.0], [CX + 0.0, 3.6, -3.0], 56, 0), C(1228, [CX - 2.6, 3.4, 7.0], [CX + 0.0, 4.4, -3.0], 54, 2, ss)],
  K: [C(1229, [CX + 0.2, 1.72, 6.6], [CX + 1.9, 1.6, 2.0], 40, 0), C(1335, [CX + 0.45, 1.72, 6.1], [CX + 2.0, 1.62, 2.0], 38, 0, ss)],
  L: [C(1336, [CX + 2.0, 1.76, 4.6], [CX + 2.3, 1.74, 1.7], 40, 0), C(1348, [CX + 2.1, 1.75, 3.9], [CX + 2.3, 1.74, 1.7], 38, -3, easeOut), C(1375, [CX + 2.12, 1.75, 3.8], [CX + 2.3, 1.74, 1.7], 38, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.6, 9]], B: [[109, 2.6, 9]], C: [[261, 0, 0]], D: [[368, 0, 0]], E: [[465, 0, 0]], F: [[588, 0, 0]], G: [[750, 2.9, 11], [935, 2.6, 12]],
  H: [[936, 3.6, 8]], I: [[1027, 0, 0]], J: [[1124, 0, 0]], K: [[1229, 4.4, 9]], L: [[1336, 2.9, 11], [1375, 2.1, 13]] };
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
  if (s === "A") out.push(you(f, [-0.2, 0, -32.0], { expr: f < BEAT.tick ? "neutral" : "nervous", look: 0.5, headTilt: f >= BEAT.tick ? 5 : 0 }));
  if (s === "B") out.push(fx("fn", "fn3", K.frostName(1, 3), FN, 0.72, 900, 600));
  if (s === "C") {
    out.push(juno(f, [1.0, 0, -32.0], { expr: "stern", armR: f >= BEAT.brush - 4 && f < BEAT.hatch + 10 ? "out" : undefined, look: -0.5, headTilt: 6 }));
    out.push(you(f, [-0.7, 0, -34.7], { expr: f < BEAT.hatch ? "neutral" : "shock", look: 0.5 }));
    if (f >= BEAT.brush && f < BEAT.hatch + 6) { const t = q(((f - BEAT.brush) % 16) / 16, 0.125); out.push(fx("pf", "pf" + t, K.puff(t), [0.25, 0.25, -32.7], 0.7, 300, 300)); }
  }
  if (s === "D") {
    const y = lerp(6.8, 0, ss(clamp((f - 372) / 72)));
    out.push(you(f, [CX + 4.5, y, 5.9], { expr: f < 440 ? "neutral" : "nervous", armL: f < 444 ? "up" : undefined, armR: f < 444 ? "up" : undefined, look: 0.25, blob: y < 0.1 }));
  }
  if (s === "E") {
    out.push(you(f, [CX + 1.3, 0, 2.2], { expr: "shock", look: 0.25, headTilt: -4 }));
    out.push(juno(f, [CX + 2.4, 0, 1.4], { expr: "neutral", look: -0.25, headTilt: -3 }));
  }
  if (s === "G") out.push(juno(f, JK, { expr: f < BEAT.every ? "nervous" : f < BEAT.forgets ? "neutral" : "nervous", look: f < BEAT.every ? 0.5 : -0.25, headTilt: f > BEAT.forgets ? -4 : 0 }));
  if (s === "I") { out.push(you(f, [CX + 1.6, 0, 1.4], { expr: f < BEAT.turn ? "nervous" : "shock", look: -0.5, headTilt: -6 })); }
  
  if (s === "K") {
    out.push(you(f, YK, { expr: f < BEAT.scarf ? "smile" : "nervous", look: 0.5 }));
    out.push(juno(f, JK, { expr: f < BEAT.scarf ? "neutral" : "dazed", look: -0.5, headTilt: f >= BEAT.scarf ? 4 : 0 }));
  }
  if (s === "L") out.push(juno(f, JK, { expr: "dazed", look: -0.25, headTilt: 5 }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 104) out.push({ text: "THE SNOW\nIS TICKING", y: 270, size: 160, color: "#ffe066", alpha: f < 98 ? 1 : 1 - (f - 98) / 6 });
  if (f >= BEAT.last + 6 && f < 256) out.push({ text: "PART 3: YOUR NAME", y: 230, size: 80, alpha: fade(BEAT.last + 6, 256), box: "rgba(20,12,30,0.7)" });
  if (f >= BEAT.bigger && f < 584) out.push({ text: "BIGGER THAN\nHOUSES", y: 260, size: 140, color: "#ffe066", alpha: fade(BEAT.bigger, 584), scale: pp(BEAT.bigger) });
  if (f >= BEAT.every && f < BEAT.forgets) out.push({ text: "EVERY TIME\nIT PLAYS…", y: 250, size: 130, alpha: fade(BEAT.every, BEAT.forgets + 2), scale: pp(BEAT.every) });
  if (f >= BEAT.forgets && f < 932) out.push({ text: "SOMEONE\nFORGETS", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.forgets, 932), scale: pp(BEAT.forgets) });
  if (f >= BEAT.plays && f < 1024) out.push({ text: "PLAYS\nWHAT?", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.plays, 1024), scale: pp(BEAT.plays) });
  if (f >= BEAT.comment && f < 1024) out.push({ text: "COMMENT YOUR GUESS", y: 480, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 1024), scale: pp(BEAT.comment) });
  if (f >= BEAT.looks && f < END) out.push({ text: "PART 5\nTOMORROW", y: 280, size: 130, color: "#ffe066", box: "rgba(20,12,30,0.78)", alpha: fade(BEAT.looks, END + 6), scale: pp(BEAT.looks) });
  return out;
};
