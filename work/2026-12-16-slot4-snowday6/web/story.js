// SNOW DAY (Part 6, finale) — 1398 frames (46.6 s), Jarnathan v3 voice. Series episode, fiction.
// Sets: town square (0,-31) in the dome; exterior of the globe; living room x=3000; bedroom x=1000; macro shelf x=2000.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1398;
const S = (id, a, b, light, sunAt, shadowR = 14) => ({ id, a, b, light, sunAt, shadowR });
const B = 1000, X2 = 2000, X3 = 3000;
export const SHOTS = [
  S("A", 0, 71, "wrapped", [0, 0, -31], 10), S("A2", 72, 137, "xmas", [0, 0, -20], 34), S("R", 138, 270, "wrapped", [0.3, 0, 31], 8),
  S("C", 271, 361, "xmas", [0, 0, -10], 60), S("D", 362, 427, "xmas", [0, 0, -31], 8), S("D2", 428, 491, "xmas", [0, 0, -31], 7),
  S("E", 492, 571, "xmas", [0, 0, -31], 12), S("F", 572, 625, "xmas", [0, 0, -31], 7), S("G", 626, 683, "xmas", [0, 0, -31], 12),
  S("H", 684, 796, "xmas", [0, 0, -31], 9), S("I", 797, 841, "xmas", [0, 0, -31], 12), S("J", 842, 895, "xmas", [0, 0, -31], 14),
  S("K", 896, 957, "interior", [X3, 0, 0], 8), S("L", 958, 1017, "xmas", [0, 0, -31], 10), S("M", 1018, 1072, "winter", [B, 0, -1], 7),
  S("N", 1073, 1127, "winter", [B, 0, -1], 7), S("O", 1128, 1179, "winter", [B, 0, -1], 7), S("P", 1180, 1279, "winter", [X2, 2, 0], 12), S("Q", 1280, 1397, "winter", [X2, 2, 0], 8),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.55, n = 6) => { const d = f - c; if (d > -2.5 && d < 0) return k * (2.5 + d) / 2.5; if (d >= 0 && d < n) return k * (1 - d / n); return 0; };
export const flashAt = (f) => Math.max(fl(f, 71.5, 0.8, 12), fl(f, 137.5), fl(f, 270.5), fl(f, 895.5, 0.6), f >= 1000 && f < 1018 ? ss((f - 1000) / 17) : 0, fl(f, 1018, 1, 16));
const BEAT = { tears: 45, light: 81, last: 144, name: 226, tilts: 312, grab: 388, look: 438, eye: 520, angry: 598, sleepy: 646, whose: 696, guess: 753, blink: 820, face: 865, xmas: 901, spins: 969, wake: 1038, buzz: 1096, snow: 1139, shelf: 1191, inside: 1286, girl: 1318, wave: 1342 };
const KICKS = [{ f: 45, a: 0.4 }, { f: 72, a: 0.3 }, { f: 313, a: 0.4 }, { f: 390, a: 0.15 }, { f: 1097, a: 0.1 }];
export const worldAt = (f) => {
  const s = shotAt(f).id, st = { eyeDX: 6, tick: false, brush: 1, key: 0, drumT: 0, spinT: 0, notes: -1, paper: 0, paperMax: 1, crinkle: 0, swirl: 0, roomDY: 0, warm: !["A", "R"].includes(s) };
  if (s === "A") { st.paper = 1; st.crinkle = 2; st.rip = f < BEAT.tears ? 0.05 + 0.2 * ss(f / 40) + 0.012 * Math.sin(f * 1.1) : 0.25 + 0.9 * easeOut((f - BEAT.tears) / 22); }
  if (s === "A2") { st.swirl = 0.5 * (1 - ramp(f, 72, 110)); }
  if (s === "R") { st.paper = 1; st.hideGlassFlakes = st.hideFlakes = true; }
  if (s === "C") st.swirl = 0.7 * ramp(f, 308, 330);
  if (s === "E") { st.eye = 0.75; st.eyeS = lerp(0.85, 1.4, ss((f - 494) / 70)); }
  if (s === "G") { st.eye = lerp(0.75, 0.42, ss((f - 636) / 24)); st.eyeS = 1.45; }
  if (s === "H") { st.eye = 0.5; st.eyeS = 1.3; }
  if (s === "I") { const c = f < 818 ? 0 : f < 825 ? (f - 818) / 7 : f < 830 ? 1 : 1 - clamp((f - 830) / 9); st.eye = 0.5 * (1 - c) ; st.eyeS = 1.5; }
  if (s === "L") st.swirl = 1.2 * ramp(f, 958, 985);
  if (s === "K") { st.heldRoll = 0.05 * Math.sin(f * 0.12); }
  return st;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const YT = [-0.46, 0, -31], JT = [0.46, 0, -31.1], EYE = [0, 70, -170], TX = -1.0, TAG_Z = 31.1;
const BED = [B - 2.35, -0.2, -1.9], BD2 = [B - 1.7, 0, -0.7];
const CAMS = {
  A: [C(0, [0.1, 1.15, -27.6], [0, 2.5, -31], 54, 2), C(71, [0.05, 1.1, -28.1], [0, 2.5, -31], 53, -2, ss)],
  A2: [C(72, [0.4, 3.2, -8], [0, 4.5, -36], 52, 0), C(137, [0.1, 7.5, -4], [0, 2.8, -30], 52, 0, easeOut)],
  R: [C(138, [TX, 1.3, 27.5], [TX, 1.5, TAG_Z], 40, 2), C(270, [TX, 1.3, 28.0], [TX, 1.5, TAG_Z], 39, -2, ss)],
  C: [C(271, [-6, 17, -175], [0, 12, -10], 40, 0), C(306, [-5, 17, -170], [0, 12, -10], 40, 0, ss), C(361, [-3, 17, -155], [0, 12, -10], 40, 15, ss)],
  D: [C(362, [0.1, 1.5, -27.0], [0, 1.25, -31], 44, 0), C(427, [0.05, 1.5, -27.4], [0, 1.25, -31], 43, 2, ss)],
  D2: [C(428, [0.15, 1.6, -28.5], [0.44, 1.62, -31.1], 40, 0), C(491, [0.2, 1.6, -28.9], [0.46, 1.64, -31.1], 38, -1, ss)],
  E: [C(492, [0.1, 1.0, -24.8], [0, 9.8, -52], 54, 0), C(571, [0.1, 0.95, -25.2], [0, 10.4, -52], 52, 2, ss)],
  F: [C(572, [-0.2, 1.62, -28.2], [-0.46, 1.66, -31], 40, 0), C(625, [-0.22, 1.62, -28.6], [-0.46, 1.68, -31], 38, 1, ss)],
  G: [C(626, [0, 1.7, -30], [0, 68, -170], 46, 0), C(683, [0, 1.7, -30], [0, 68, -170], 42, -2, ss)],
  H: [C(684, [0.1, 0.9, -27.3], [0, 2.2, -31], 50, 0), C(796, [0.05, 0.9, -27.7], [0, 2.3, -31], 48, 2, ss)],
  I: [C(797, [0, 1.7, -30], EYE, 46, 0), C(841, [0, 1.7, -30], EYE, 43, 2, ss)],
  J: [C(842, [0.2, 0.9, -23.6], [0, 9.2, -52], 56, 0), C(895, [0.15, 0.9, -24.0], [0, 9.8, -52], 54, -1, ss)],
  K: [C(896, [X3 - 0.15, 1.5, 3.6], [X3 + 0.05, 1.5, 0], 46, 0), C(957, [X3 - 0.05, 1.45, 3.0], [X3 + 0.02, 1.42, 0], 44, 2, ss)],
  L: [C(958, [0.1, 1.4, -27.2], [0, 1.4, -31], 46, 0), C(1017, [0.05, 1.5, -28.4], [0, 1.5, -31], 60, 400, easeIn)],
  M: [C(1018, [B - 1.6, 1.7, 1.1], [B - 2.1, 1.2, -1.9], 44, -2), C(1072, [B - 1.65, 1.65, 0.6], [B - 2.15, 1.25, -1.9], 42, 0, ss)],
  N: [C(1073, [B - 2.0, 1.4, 0.5], [B - 2.25, 1.28, -1.9], 40, 0), C(1127, [B - 2.05, 1.38, 0.1], [B - 2.28, 1.28, -1.9], 39, 1, ss)],
  O: [C(1128, [B + 0.05, 1.58, 2.35], [B, 1.56, 0.3], 40, 2), C(1179, [B + 0.02, 1.58, 2.1], [B, 1.56, 0.3], 39, 0, ss)],
  P: [C(1180, [X2 - 1.0, 4.4, 14.5], [X2 - 0.3, 2.9, 0], 46, 0), C(1279, [X2 + 0.2, 3.1, 9.4], [X2, 2.4, 0], 44, 0, ss)],
  Q: [C(1280, [X2 + 0.2, 2.9, 8.2], [X2, 2.35, 0], 42, 0), C(1350, [X2 + 0.05, 2.45, 4.9], [X2, 2.3, 0.9], 40, 2, ss), C(1397, [X2 + 0.03, 2.35, 4.2], [X2, 2.22, 0.9], 39, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.4, 5]], D2: [[428, 2.4, 12]], F: [[572, 2.6, 12]], K: [[896, 3.4, 9], [957, 2.8, 10]], M: [[1018, 3.3, 7]], N: [[1073, 2.8, 9]], O: [[1128, 1.95, 12]], P: [[1180, 14.5, 4], [1279, 9.2, 6]], Q: [[1280, 7.4, 6], [1350, 4.0, 5]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; if (!k) return { focus: 5, cInf: 0 }; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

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
const tag = (f, pos) => fx("tag", "tag1", K.giftTag(1), pos, 1.6, 600, 900, { roll: 0.05 * Math.sin(f * 0.05), tint: "#ffffff" });
// "you" without the scarf = the real you, outside the globe
const real = (f, pos, opt = {}) => person("real", K.YOU, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...opt });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  const pair = (a, b) => { out.push(you(f, YT, a)); out.push(juno(f, JT, b)); };
  if (s === "A") pair({ expr: "shock", blink: 0, headTilt: -6, look: 0.25, armL: f > BEAT.tears ? "up" : undefined }, { expr: f < BEAT.tears ? "nervous" : "shock", headTilt: 6, look: -0.25, armR: f > BEAT.tears - 10 ? "up" : undefined });
  if (s === "A2") pair({ expr: "shock", armL: "up" }, { expr: "shock", armR: "up" });
  if (s === "R") out.push(tag(f, [TX, 0.5 + 0.03 * Math.sin(f * 0.06), TAG_Z]));
  if (s === "D") { const g = f >= BEAT.grab - 2; pair({ expr: g ? "relief" : "nervous", armR: "out", look: g ? 0.5 : 0 }, { expr: "stern", armL: g ? "out" : undefined, look: -0.5 }); }
  if (s === "D2") out.push(you(f, YT, { expr: "nervous", armR: "out", look: 0.5 }), juno(f, JT, { expr: "stern", armL: "out", look: f < 462 ? -0.5 : 0, headTilt: -2 }));
  if (s === "E") pair({ expr: "shock", armR: "out" }, { expr: "nervous", armL: "out" });
  if (s === "F") out.push(you(f, YT, { expr: f < BEAT.angry ? "nervous" : "relief", armR: "out", headTilt: f < BEAT.angry ? 0 : 5 }), juno(f, JT, { expr: "stern", armL: "out" }));
  if (s === "H") pair({ expr: f < BEAT.guess ? "neutral" : "nervous", armR: "out", armL: f >= BEAT.whose ? "face" : undefined, look: 0.25, headTilt: 4 }, { expr: "stern", armL: "out", armR: f >= BEAT.guess ? "raise" : undefined, look: f >= BEAT.guess ? 0 : -0.5, headTilt: -4 });
  if (s === "J") {
    const up = 10 * easeOut(clamp((f - 842) / 40));
    out.push(person("giant", K.YOU, [0, -180 + up, -230], { seed: 9, h: 400, k: 1.8, expr: f < BEAT.face + 6 ? "neutral" : "smile", blink: f < 848 ? 1 : 0, tilt: br(f, 9), blob: false }));
    pair({ expr: "shock", armR: "out" }, { expr: "shock", armL: "out", armR: f > BEAT.face ? "up" : undefined });
  }
  if (s === "K") out.push(real(f, [X3, 0, 0], { expr: f < 925 ? "smile" : "grin", armL: "hold", armR: "hold", headTilt: 4 }));
  if (s === "L") pair({ expr: "shock", armR: "out", armL: "up", blink: 0 }, { expr: f < 985 ? "shock" : "smile_closed", armL: "out", armR: "up" });
  if (s === "M") { const t = back(clamp((f - 1020) / 16)); out.push(real(f, [BED[0], BED[1] - 0.9 * (1 - t), BED[2]], { blink: 0, expr: f < 1052 ? "shock" : "dazed", armL: f >= 1052 ? "face" : undefined, blob: false })); }
  if (s === "N") { const z = f >= BEAT.buzz - 2 && Math.floor(f / 3) % 2 ? 1 : 0; out.push(real(f, BED, { expr: f < BEAT.buzz ? "dazed" : "shock", armR: "hold", heldR: K.phoneHeld(f >= BEAT.buzz - 2 ? 0.25 : 0, z), kx: "ph" + z + (f >= BEAT.buzz - 2), look: 0.25, blob: false })); }
  if (s === "O") { const n = f >= BEAT.snow - 2 ? 1 : 0; out.push(fx("phone", "ph" + n, K.snowPhone(n), [B, 0.95 + (n ? 0.03 * Math.exp(-(f - BEAT.snow) / 8) * Math.sin(f * 1.8) : 0), 0.3], 1.25, 600, 1100, { tint: "#ffffff" })); }
  if (s === "P" || s === "Q") {
    const w = f >= BEAT.wave - 8;
    out.push(juno(f, [X2, 1.5, 1.25], { h: 0.92, k: 1.3, expr: f < BEAT.girl ? "neutral" : w ? "grin" : "smile", armR: w ? (Math.floor((f - BEAT.wave) / 7) % 2 ? "raise" : "up") : undefined, tilt: w ? 3 * Math.sin(f * 0.45) : br(f, 7), blush: w ? 0.3 : 0, blob: false }));
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR THE\nNEXT SERIES", y: 290, size: 124, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 70) out.push({ text: "THE SKY IS\nTEARING", y: 270, size: 160, color: "#ffe066", alpha: f < 64 ? 1 : 1 - (f - 64) / 6 });
  if (f >= 148 && f < 266) out.push({ text: "PART 5: GIFT-WRAPPED", y: 230, size: 78, alpha: fade(148, 266), box: "rgba(20,12,30,0.7)" });
  if (f >= BEAT.look && f < 490) out.push({ text: "DON'T LOOK\nAWAY", y: 270, size: 130, alpha: fade(BEAT.look, 490), scale: pp(BEAT.look) });
  if (f >= BEAT.whose && f < 795) out.push({ text: "WHOSE EYE\nIS IT?", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.whose, 795), scale: pp(BEAT.whose) });
  if (f >= BEAT.guess && f < 795) out.push({ text: "COMMENT YOUR GUESS", y: 490, size: 78, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.guess, 795), scale: pp(BEAT.guess) });
  if (f >= BEAT.face + 2 && f < 957) out.push({ text: "IT'S YOU", y: 230, size: 180, color: "#ffe066", alpha: fade(BEAT.face + 2, 957), scale: pp(BEAT.face + 2) });
  return out;
};
