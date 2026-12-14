// SNOW DAY (Part 5) — 1281 frames (42.7 s), Jarnathan v3 voice. Series episode, fiction.
// Sets: town square by the brass hatch (0,-33) inside the dome; recap in the gear chamber (x=-1000); exterior of the globe
// seen from z≈-210 in the blurry giant room; the glass edge at z≈30 where the giant gift tag slides past.
import { camFromKeys, ss, easeOut, easeIn, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1281;
const S = (id, a, b, light, sunAt, shadowR = 14) => ({ id, a, b, light, sunAt, shadowR });
const CX = -1000;
export const SHOTS = [
  S("A", 0, 132, "snow", [0, 0, -31], 10), S("B", 133, 252, "candle", [CX + 2, 0, 2], 8), S("C", 253, 347, "snow", [0.4, 0, -32], 9),
  S("D", 348, 420, "snow", [-0.5, 0, -30.5], 7), S("E", 421, 487, "snow", [1.2, 0, -33.2], 7), S("E2", 488, 532, "snow", [-0.5, 0, -30.5], 6),
  S("E3", 533, 590, "snow", [1.2, 0, -33.2], 7), S("F", 591, 702, "snow", [0.3, 0, -32], 10), S("G", 703, 736, "snow", [0.3, 0, -32], 10),
  S("H", 737, 836, "snowroom", [0, 0, -10], 60), S("I", 837, 1005, "snow", [0, 0, -31], 10), S("J", 1006, 1148, "wrapped", [0, 0, 28], 8),
  S("K", 1149, 1280, "wrapped", [0.3, 0, 31], 8),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const flash = (f, c) => { const d = f - c; if (d > -2.5 && d < 0) return 0.55 * (2.5 + d) / 2.5; if (d >= 0 && d < 6) return 0.55 * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(flash(f, 132.5), flash(f, 252.5));
const BEAT = { dark: 0, crinkle: 35, last: 136, juno: 184, back: 257, hum: 351, wide: 424, scarf: 489, rem: 534, would: 595, yes: 646,
  tilt: 706, lifts: 739, paper: 840, quiet: 933, tag: 1009, name: 1090, under: 1152, four: 1212, dont: 1230, shake: 1239, too: 1259, hard: 1269 };
const KICKS = [{ f: 706, a: 0.35 }, { f: 1230, a: 0.18 }];
const D_LIFT = 24;
const lift = (f) => D_LIFT * easeIn(clamp((f - 742) / 94)) ;
export const worldAt = (f) => {
  const paper = f < BEAT.paper ? 0.2 * ss(clamp(f / 40)) + 0.22 * ss(clamp((f - 35) / 40)) : 0.28 + 0.72 * ss(clamp((f - BEAT.paper) / 90));
  return { tick: false, brush: 1, key: 0, drumT: 0, spinT: 0,
    notes: f >= BEAT.hum && f < 470 ? f - BEAT.hum : -1, noteBase: [-0.5, 2.0, -30.25], noteScale: 0.22,
    paper, paperMax: shotAt(f).id === "H" ? 0.3 : 1, crinkle: f >= BEAT.crinkle && f < 140 ? 1 : f >= BEAT.paper && f < BEAT.quiet ? 0.6 : 0,
    freeze: f >= BEAT.quiet ? BEAT.quiet : null, swirl: shotAt(f).id === "G" ? 0.6 * ss(clamp((f - 706) / 12)) : shotAt(f).id === "H" ? 0.5 : 0,
    roomDY: shotAt(f).id === "H" ? -lift(f) : 0, hideGlassFlakes: shotAt(f).id === "K", hideFlakes: shotAt(f).id === "K" };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const YT = [-0.5, 0, -30.5], JT0 = [0.4, 0, -31.6], JT = [0.8, 0, -33.0], JK = [CX + 2.3, 0, 1.7];
const TAG_Z = 31.1, TX = -1.0;
const CAMS = {
  A: [C(0, [-0.25, 1.25, -33.4], [-0.5, 2.05, -30.5], 52, 2), C(132, [-0.28, 1.22, -33.2], [-0.5, 2.1, -30.5], 51, -1, ss)],
  B: [C(133, [CX + 2.0, 1.76, 4.6], [CX + 2.3, 1.74, 1.7], 40, 0), C(252, [CX + 2.1, 1.75, 4.0], [CX + 2.3, 1.74, 1.7], 38, -3, ss)],
  C: [C(253, [-0.3, 1.6, -26.4], [-0.05, 1.3, -31.6], 46, 0), C(347, [-0.28, 1.6, -26.7], [0.0, 1.3, -31.8], 44, 1, ss)],
  D: [C(348, [-0.25, 1.68, -27.6], [-0.5, 1.7, -30.5], 40, 0), C(420, [-0.28, 1.68, -28.0], [-0.5, 1.72, -30.5], 38, 1, ss)],
  E: [C(421, [0.6, 1.65, -30.1], [0.8, 1.6, -33.0], 40, 0), C(487, [0.62, 1.65, -30.5], [0.8, 1.6, -33.0], 38, -1, ss)],
  E2: [C(488, [-0.35, 1.42, -29.1], [-0.5, 1.36, -30.5], 36, 0), C(532, [-0.38, 1.42, -29.3], [-0.5, 1.36, -30.5], 34, 2, ss)],
  E3: [C(533, [0.6, 1.65, -30.4], [0.8, 1.6, -33.0], 40, 0), C(590, [0.65, 1.65, -30.8], [0.8, 1.6, -33.0], 37, 2, ss)],
  F: [C(591, [0.5, 2.3, -25.4], [0.1, 1.2, -31.6], 48, 0), C(702, [0.4, 2.2, -25.9], [0.1, 1.2, -31.6], 46, 0, ss)],
  G: [C(703, [0.4, 2.0, -25.6], [0.1, 1.2, -31.6], 48, 0), C(722, [0.4, 2.0, -25.6], [0.1, 1.2, -31.6], 50, 9, easeOut), C(736, [0.35, 2.05, -25.8], [0.1, 1.3, -31.6], 50, 11, ss)],
  I: [C(837, [-0.9, 1.3, -24.8], [0.3, 7.0, -40.0], 58, 3), C(1005, [-0.85, 1.28, -25.0], [0.3, 7.5, -40.0], 57, 0, ss)],
  J: [C(1006, [0.9, 1.7, 22.4], [0.0, 1.5, 31.0], 46, 0), C(1148, [0.8, 1.7, 22.8], [-0.1, 1.5, 31.0], 44, -1, ss)],
  K: [C(1149, [TX, 1.3, 27.6], [TX, 1.5, TAG_Z], 40, 0), C(1229, [TX, 1.3, 27.9], [TX, 1.5, TAG_Z], 40, 0, ss), C(1242, [TX, 1.3, 28.1], [TX, 1.5, TAG_Z], 38, -3, easeOut), C(1280, [TX, 1.3, 28.15], [TX, 1.5, TAG_Z], 38, -4, ss)],
};
const camH = (f) => {
  const t = ss(clamp((f - 737) / 99)), d = lift(f);
  return { pos: [lerp(-8, -4, t), 14 - d, -212], look: [0, 12 - d, -10], fov: 40, roll: lerp(0, 4, t) };
};
export const camAt = (f) => {
  const s = shotAt(f);
  if (s.id === "H") return camH(f);
  return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) });
};
const DOF = { A: [[0, 3.6, 9]], B: [[133, 2.9, 11]], C: [[253, 0, 0]], D: [[348, 2.9, 11]], E: [[421, 2.8, 11]], E2: [[488, 1.5, 12]], E3: [[533, 2.6, 12]],
  F: [[591, 0, 0]], G: [[703, 0, 0]], H: [[737, 0, 0]], I: [[837, 0, 0]], J: [[1006, 3.6, 8]], K: [[1149, 0, 0]] };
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
const tagN = (f) => (f >= BEAT.hard ? 1 : f >= BEAT.too ? 0.7 : f >= BEAT.shake ? 0.45 : f >= BEAT.dont ? 0.1 : 0);
const tag = (f, pos, roll = 0) => fx("tag", "tag" + tagN(f), K.giftTag(tagN(f)), pos, 1.6, 600, 900, { roll, tint: "#ffffff" });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(you(f, YT, { expr: f < BEAT.crinkle ? "nervous" : "shock", look: 0.25, headTilt: -6 }));
  }
  if (s === "B") out.push(juno(f, JK, { expr: "dazed", look: -0.25, headTilt: 5 }));
  if (s === "C") {
    const t = ss(clamp((f - BEAT.back) / 66));
    out.push(juno(f, [lerp(JT0[0], JT[0], t), 0, lerp(JT0[2], JT[2], t)], { expr: "nervous", armL: "out", look: -0.5, tilt: -3 }));
    out.push(you(f, YT, { expr: "nervous", armR: f > 290 ? "out" : undefined, look: 0.5 }));
  }
  if (s === "D") out.push(you(f, YT, { expr: "smile_closed", look: 0.25, headTilt: 3 }));
  if (s === "E" || s === "E3") {
    const e = s === "E" ? (f < BEAT.wide ? "dazed" : "shock") : f < BEAT.rem ? "nervous" : "relief";
    out.push(juno(f, JT, { expr: e, look: -0.25, blush: s === "E3" && f >= BEAT.rem ? 0.2 : 0, headTilt: s === "E3" ? -3 : 0 }));
  }
  if (s === "E2") out.push(you(f, YT, { expr: "smile", look: 0.25 }));
  if (s === "F") {
    out.push(you(f, YT, { expr: "grin", look: 0.5 }));
    out.push(juno(f, JT, { expr: "smile", look: -0.5, armR: "raise" }));
  }
  if (s === "G") {
    const k = ss(clamp((f - 706) / 14));
    out.push(you(f, [YT[0] - 0.3 * k, 0, YT[2]], { expr: "shock", armL: "up", armR: "out", look: 0.25, tilt: -9 * k }));
    out.push(juno(f, [JT[0] - 0.3 * k, 0, JT[2]], { expr: "shock", armR: "up", look: -0.25, tilt: -9 * k }));
  }
  if (s === "I") {
    out.push(you(f, YT, { expr: f < BEAT.quiet ? "shock" : "nervous", look: 0.25, headTilt: -8 }));
    out.push(juno(f, [0.5, 0, -32.2], { expr: f < BEAT.quiet ? "shock" : "nervous", look: -0.25, headTilt: -8 }));
  }
  if (s === "J") {
    const t = easeOut(clamp((f - BEAT.tag) / 75));
    out.push(tag(f, [lerp(4.5, TX, t), 0.5, TAG_Z], lerp(0.25, 0.03, t)));
    out.push(you(f, [1.0, 0, 25.6], { expr: f < BEAT.name ? "shock" : "nervous", look: -0.5, headTilt: f >= BEAT.name ? 5 : 0 }));
  }
  if (s === "K") out.push(tag(f, [TX, 0.5 + 0.02 * Math.sin(f * 0.05), TAG_Z], 0.03 * Math.sin(f * 0.03)));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 128) out.push({ text: "THE SKY\nIS PAPER?", y: 270, size: 160, color: "#ffe066", alpha: f < 122 ? 1 : 1 - (f - 122) / 6 });
  if (f >= BEAT.last + 4 && f < 248) out.push({ text: "PART 4: JUNO FORGOT YOU", y: 230, size: 70, alpha: fade(BEAT.last + 4, 248), box: "rgba(20,12,30,0.7)" });
  if (f >= BEAT.would && f < 700) out.push({ text: "WOULD YOU\nREMEMBER?", y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.would, 700), scale: pp(BEAT.would) });
  if (f >= BEAT.yes && f < 700) out.push({ text: "YES OR NO? COMMENT", y: 480, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.yes, 700), scale: pp(BEAT.yes) });
  if (f >= BEAT.name && f < END) out.push({ text: "PART 6\nTOMORROW", y: 250, size: 120, color: "#ffe066", box: "rgba(20,12,30,0.78)", alpha: fade(BEAT.name, END + 6), scale: pp(BEAT.name) });
  return out;
};
