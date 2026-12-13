// What If You Never Blinked Again? — 1482 frames (49.4 s), Jarnathan v3 voice. What-if (YOU video).
import { camFromKeys, ss, easeOut, easeIn, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { EX, BX } from "./world.js";
export const FRAMES = 1482;
const S = (id, a, b, set, light, sunAt, shadowR = 8) => ({ id, a, b, set, light, sunAt, shadowR });
const ME = [0.2, 0.52, -1.75], FR = [0.75, 0.3, -0.4];
export const SHOTS = [
  S("A", 0, 158, "bed", "interior", ME), S("B", 159, 248, "bed", "interior", ME), S("C", 249, 311, "bed", "interior", ME),
  S("D", 312, 363, "eye", "day", [EX, 0, -1], 10), S("E", 364, 440, "eye", "day", [EX, 0, -1], 10),
  S("F", 441, 545, "bed", "interior", ME), S("G", 546, 618, "bed", "interior", ME), S("H", 619, 780, "bed", "interior", ME),
  S("I", 781, 895, "eye", "day", [EX, 0, -1], 10), S("J", 896, 982, "bed", "interior", ME),
  S("K", 983, 1043, "brain", "interior", [BX, 0, -1.5]), S("L", 1044, 1110, "brain", "interior", [BX, 0, -1.5]), S("M", 1111, 1178, "brain", "interior", [BX, 0, -1]),
  S("N", 1179, 1292, "bed", "interior", ME), S("O", 1293, 1390, "bed", "interior", ME), S("P", 1391, 1481, "bed", "interior", ME),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.7) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 311.5), fl(f, 440.5), fl(f, 780.5), fl(f, 895.5), fl(f, 982.5), fl(f, 1178.5));
const BEAT = { go: 105, whatif: 161, contest: 250, dry: 314, tears: 366, fifteen: 441, nine: 549, guess: 622, comment: 708, pct: 786, dark: 899, because: 986, off: 1050, hides: 1112, phone: 1181, half: 1212, five: 1297, every: 1395, one: 1462 };
const KICKS = [{ f: 1052, a: 0.35 }, { f: 1080, a: 0.3 }];
// forced blinks (you), each 5 frames closed-ish
const MYBLINKS = [452, 470, 489, 509, 528, 562, 572, 582, 592, 602, 612, 1235, 1330, 1463];
const myBlink = (f) => { for (const b of MYBLINKS) { const d = f - b; if (d >= 0 && d < 6) return [0.6, 1, 1, 1, 0.6, 0.2][d]; } return 0; };
export const worldAt = (f) => {
  const s = shotAt(f).id;
  const clockSec = s === "G" ? 7 * 3600 + 120 + 3600 * ramp(f, 552, 612, (t) => t) : 7 * 3600 + 60 + f / 30;
  const lever = f < BEAT.off ? 1 : f < 1068 ? ramp(f, 1046, 1052, easeOut) * -1 + 1 : f < 1080 ? ramp(f, 1066, 1070) : f < 1094 ? 1 - ramp(f, 1076, 1080, easeOut) : ramp(f, 1092, 1096);
  return { clockSec, lever, off: lever < 0.5 };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const E3 = (x, y, z) => [EX + x, y, z], B3 = (x, y, z) => [BX + x, y, z];
const HY = 1.55; // your face height sitting on the bed
const CAMS = {
  A: [C(0, [0.5, 1.55, 0.25], [0.2, 1.45, -1.75], 40, 2), C(158, [0.38, 1.55, -0.1], [0.2, 1.45, -1.75], 38, 0)],
  B: [C(159, [0.36, 1.55, -0.12], [0.2, 1.45, -1.75], 40), C(248, [-0.5, 1.55, 1.3], [0.15, 1.45, -2.0], 46, 0, ss)],
  C: [C(249, [0.3, 1.35, 1.6], [0.52, 1.15, -1.1], 44), C(311, [0.32, 1.33, 1.35], [0.52, 1.15, -1.1], 42, 0, ss)],
  D: [C(312, E3(0, 1.3, 4.6), E3(0, 1.5, -1.2), 44, 0), C(363, E3(0.1, 1.4, 3.8), E3(0, 1.6, -1.2), 42, -3, ss)],
  E: [C(364, E3(0, 1.6, 3.6), E3(0, 1.65, -1.2), 42, 0), C(440, E3(-0.1, 1.6, 4.0), E3(0, 1.6, -1.2), 44, 2, ss)],
  F: [C(441, [0.5, 1.6, 0.25], [0.2, 1.75, -1.9], 44), C(545, [0.4, 1.6, -0.05], [0.2, 1.75, -1.9], 42, 0, ss)],
  G: [C(546, [0.3, 2.3, -1.6], [0.25, 2.35, -2.86], 40), C(618, [0.28, 2.32, -1.85], [0.25, 2.35, -2.86], 38, -3, ss)],
  H: [C(619, [-0.3, 1.5, 0.1], [0.2, 1.5, -1.75], 42), C(780, [0.7, 1.5, 0.05], [0.2, 1.5, -1.75], 40, 0, ss)],
  I: [C(781, E3(0, 1.4, 3.0), E3(0, 1.4, -1.0), 44), C(895, E3(0, 1.4, 2.5), E3(0, 1.4, -1.0), 42, 0, ss)],
  J: [C(896, [-0.2, 1.5, 0.05], [0.2, 1.45, -1.75], 42, -2), C(982, [0.55, 1.5, -0.05], [0.2, 1.45, -1.75], 40, 2, ss)],
  K: [C(983, B3(-0.6, 2.0, 3.0), B3(0, 1.6, -1.6), 48), C(1043, B3(-0.3, 1.8, 2.3), B3(0.2, 1.5, -1.6), 46, 0, ss)],
  L: [C(1044, B3(1.2, 1.5, 0.1), B3(0.75, 1.3, -1.55), 42), C(1110, B3(1.05, 1.45, -0.15), B3(0.75, 1.3, -1.55), 40, -2, ss)],
  M: [C(1111, B3(0.5, 1.6, 2.2), B3(0.35, 1.5, -0.6), 42), C(1178, B3(0.45, 1.6, 1.9), B3(0.35, 1.55, -0.6), 40, 2, ss)],
  N: [C(1179, [0.55, 1.5, 0.15], [0.2, 1.42, -1.75], 40), C(1292, [0.4, 1.5, -0.1], [0.2, 1.42, -1.75], 38, 0, ss)],
  O: [C(1293, [0.15, 1.15, -0.1], [0.2, 1.5, -1.75], 44), C(1390, [-0.15, 1.15, -0.2], [0.2, 1.5, -1.75], 42, 0, ss)],
  P: [C(1391, [0.6, 1.55, 0.35], [0.2, 1.42, -1.75], 42), C(1481, [0.3, 1.55, -0.3], [0.2, 1.45, -1.75], 36, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 1.9, 12]], B: [[159, 1.7, 10], [248, 3.2, 4]], C: [[249, 2.0, 6]], D: [[312, 5.5, 4]], E: [[364, 4.9, 4]], F: [[441, 2.0, 6]], G: [[546, 1.2, 8]],
  H: [[619, 1.9, 10]], I: [[781, 4.0, 3]], J: [[896, 1.8, 10]], K: [[983, 0, 0]], L: [[1044, 1.6, 8]], M: [[1111, 2.8, 6]], N: [[1179, 1.8, 12]], O: [[1293, 1.6, 10]], P: [[1391, 2.1, 10], [1481, 1.5, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: 0, blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, o = {}) => person("you", K.YOU, ME, { seed: 3, mode: "sit", blink: myBlink(f), tilt: br(f, 3), blob: false, ...o });
const phone = (g) => ({ heldR: K.phoneHeld(g), kx: "ph" + q(g, 0.25), armR: "hold" });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, { expr: f < 30 ? "shock" : f < BEAT.go ? "nervous" : "shock", look: 0, headTilt: f < 60 ? 0 : 2 }));
  if (s === "B") out.push(you(f, { expr: "dazed", look: 0.25 }));
  if (s === "C") {
    const lost = f >= 290;
    out.push(you(f, { expr: lost ? "grin" : "shock", armR: lost ? "up" : undefined, look: 0.5 }));
    out.push(person("fr", K.FRIEND, FR, { seed: 6, mode: "sit", tilt: br(f, 6), blink: f >= 284 && f < 292 ? 1 : 0, expr: lost ? "pained" : "shock", look: -0.5 }));
  }
  if (s === "D" || s === "E") {
    const dry = s === "D" ? ramp(f, 314, 356) : Math.max(0, 1 - ramp(f, 368, 380));
    const sweep = (c) => { const d = f - c; return d < 0 || d > 16 ? 0 : d < 8 ? easeOut(d / 8) : 1 - ss((d - 8) / 8); };
    const lid = s === "E" ? Math.max(sweep(366), sweep(408)) : 0, wet = s === "E" ? ramp(f, 374, 384) : 0;
    out.push(fx("eye", "eye" + q(dry, 0.1) + "_" + q(lid, 0.1) + "_" + q(wet, 0.25), K.eye(q(dry, 0.1), q(lid, 0.1), 0, q(wet, 0.25)), E3(0, 0.45, -1.2), 2.4, 600, 600, { shadow: true }));
    if (s === "D") { const t = (f - 312) / 51; out.push(fx("tw", "tw" + q(t * 6, 1), K.tumble(t * 6), E3(-1.6 + 3.4 * t, 0.02 + 0.12 * Math.abs(Math.sin(t * 9)), -0.1), 0.45, 300, 300, { shadow: true }));
      if (f > 340) for (let i = 0; i < 3; i++) { const tt = clamp((f - 340 - i * 6) / 20); if (tt > 0 && tt < 1) out.push(fx("pf" + i, "pf" + q(tt, 0.2), K.puff(q(tt, 0.2)), E3(-0.9 + i * 0.9, 0.2 + 0.4 * tt, -0.2), 0.5, 600, 600)); } }
    if (s === "E") for (let i = 0; i < 8; i++) { // tears fly off both sides
      const t0 = 372 + (i % 4) * 6 + (i >= 4 ? 40 : 0), t = (f - t0) / 22; if (t < 0 || t > 1) continue;
      const sd = i % 2 ? 1 : -1;
      out.push(fx("tr" + i, "tear", K.tear(), E3(sd * (1.0 + 0.9 * t), 1.6 + 0.5 * t - 1.6 * t * t, -1.0), 0.22, 200, 260, { roll: sd * 0.6 * t }));
    }
    if (s === "E" && f > 380) for (let i = 0; i < 5; i++) { const t = ((f - 380 + i * 8) % 36) / 36, a = i * 1.3;
      out.push(fx("sp" + i, "sp" + q(t, 0.25), K.sparkle(i % 2 ? "#ffffff" : "#bfe8ff"), E3(0.9 * Math.cos(a), 1.6 + 0.7 * Math.sin(a), -0.9), 0.3 * (1 - Math.abs(t - 0.5) * 2), 400, 400)); }
  }
  if (s === "F") out.push(you(f, { expr: "smile", look: 0 }));
  if (s === "G") {} // clock insert
  if (s === "H") out.push(you(f, { expr: f < BEAT.comment ? "neutral" : "smile", look: 0.5, headTilt: 5 }));
  if (s === "I") {
    const pct = f < 816 ? 0.03 * ramp(f, 786, 812) : 0.03 + 0.05 * ramp(f, 826, 866);
    out.push(fx("pie", "pie" + q(pct, 0.0025), K.pie(q(pct, 0.0025)), E3(0, 0.3, -1.0), 2.3, 600, 600, { shadow: true }));
  }
  if (s === "J") out.push(you(f, { expr: "nervous", look: f < 935 ? -0.5 : 0.5, headTilt: f < 935 ? -4 : 4 }));
  if (s === "K" || s === "L") {
    const pull = s === "L" && f > 1044;
    out.push(person("crew", K.CREW, B3(0.45, 0, -0.95), { seed: 8, tilt: br(f, 8), blink: blinkAt(f, 8), expr: s === "K" ? "smile" : "grin", look: 0.5, armR: pull ? "out" : undefined, tint: "#fff4f4" }));
  }
  if (s === "M") out.push(person("crew", K.CREW, B3(0.1, 0, -0.6), { seed: 8, tilt: br(f, 8), blink: blinkAt(f, 8), expr: f < 1126 ? "smile" : "smile_closed", armR: "raise", heldR: K.shhSign, kx: "shh", armL: "hip", tint: "#fff4f4" }));
  if (s === "N") out.push(you(f, { expr: "neutral", look: -0.25, headTilt: -3, ...phone(0.6 + 0.4 * Math.sin(f * 0.2)) }));
  if (s === "O") out.push(you(f, { expr: f < BEAT.five + 20 ? "neutral" : "shock", look: -0.25, ...phone(0.8) }));
  if (s === "P") out.push(you(f, { expr: f < 1440 ? "shock" : "grin", look: 0, ...phone(0.5) }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  // "world goes dark" dips in shot J
  for (const c of [912, 948]) { const d = f - c; if (d >= 0 && d < 6) out.push({ text: "  ", y: 960, size: 2400, color: "rgba(0,0,0,0)", stroke: "rgba(0,0,0,0)", box: `rgba(8,6,16,${[0.5, 0.78, 0.78, 0.78, 0.5, 0.2][d]})` }); }
  if (f < 156) out.push({ text: "DON'T\nBLINK", y: 280, size: 170, color: "#ffe066", alpha: f < 150 ? 1 : 1 - (f - 150) / 6, scale: Math.max(pp(0), pp(62), pp(BEAT.go)) });
  if (f >= BEAT.whatif && f < 246) out.push({ text: "WHAT IF YOU\nNEVER BLINKED?", y: 270, size: 120, color: "#ffe066", alpha: fade(BEAT.whatif, 246), scale: pp(BEAT.whatif) });
  if (f >= BEAT.fifteen + 4 && f < 543) out.push({ text: "15 BLINKS\nA MINUTE", y: 270, size: 140, color: "#ffe066", alpha: fade(BEAT.fifteen + 4, 543), scale: pp(BEAT.fifteen + 4) });
  if (f >= BEAT.nine && f < 616) out.push({ text: "900\nAN HOUR", y: 270, size: 160, color: "#ffe066", alpha: fade(BEAT.nine, 616), scale: pp(BEAT.nine) });
  if (f >= BEAT.guess && f < 778) out.push({ text: "HOW MUCH OF YOUR DAY\nARE YOUR EYES CLOSED?", y: 250, size: 74, color: "#ffffff", alpha: fade(BEAT.guess, 778), scale: pp(BEAT.guess) });
  if (f >= BEAT.comment && f < 778) out.push({ text: "COMMENT A NUMBER %", y: 420, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 778), scale: pp(BEAT.comment) });
  if (f >= BEAT.pct && f < 893) out.push({ text: f < 826 ? "3 %" : "3–8 %", y: 250, size: 200, color: "#ffe066", alpha: fade(BEAT.pct, 893), scale: Math.max(pp(BEAT.pct), pp(826)) });
  if (f >= 830 && f < 893) out.push({ text: "OF YOUR WAKING DAY", y: 420, size: 70, color: "#ffffff", box: "rgba(20,12,30,0.7)", alpha: fade(830, 893) });
  if (f >= BEAT.off && f < 1108) out.push({ text: "VISION: OFF", y: 260, size: 120, color: "#ffe066", alpha: fade(BEAT.off, 1108), scale: pp(BEAT.off) });
  if (f >= BEAT.half && f < 1290) out.push({ text: "ON A PHONE:\nHALF THE BLINKS", y: 260, size: 110, color: "#ffe066", alpha: fade(BEAT.half, 1290), scale: pp(BEAT.half) });
  if (f >= BEAT.five + 4 && f < 1388) out.push({ text: "≈5 BLINKS\nTHIS VIDEO", y: 270, size: 130, color: "#ffe066", alpha: fade(BEAT.five + 4, 1388), scale: pp(BEAT.five + 4) });
  return out;
};
