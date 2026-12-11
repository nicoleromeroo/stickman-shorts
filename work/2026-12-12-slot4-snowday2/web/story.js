// SNOW DAY (Part 2) — 1396 frames (46.5 s), Jarnathan v3 voice. Series episode, fiction.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1396;
const S = (id, a, b, sunAt, shadowR = 14) => ({ id, a, b, light: "snow", sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 110, [-1.2, 0, -12.6], 10), S("B", 111, 220, [0, 0, -10], 25), S("C", 221, 370, [-2.6, 0, -14.4], 12),
  S("D", 371, 455, [-4, 0, -16.6], 7), S("E", 456, 535, [-3.8, 0, -16], 8), S("F", 536, 665, [-4, 0, -16.6], 7),
  S("G", 666, 850, [-3.2, 0, -15], 6), S("H", 851, 945, [-3.6, 0, -15.3], 7), S("I", 946, 1030, [-3.6, 0, -15.3], 7),
  S("J", 1031, 1205, [-1, 0, -8], 25), S("L", 1206, 1295, [-3.2, 0, -14.6], 9), S("M", 1296, 1395, [-3.2, 0, -14], 6),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const flash = (f, c) => { const d = f - c; if (d > -2.5 && d < 0) return 0.55 * (2.5 + d) / 2.5; if (d >= 0 && d < 6) return 0.55 * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(flash(f, 111.5), flash(f, 1138.5));
const BEAT = { shake: 4, snow: 74, last: 116, eye: 148, grab: 240, drag: 262, puffer: 382, beanie: 421, dont: 461, juno: 560, awake: 591, tally: 675, twelve: 732, per: 794,
  trust: 864, yesno: 909, scarf: 962, back: 1040, gone: 1080, reset: 1138, read: 1206, one: 1303, edge: 1367 };
const KICKS = [{ f: 3, a: 0.8 }, { f: 18, a: 0.55 }, { f: 34, a: 0.7 }, { f: 52, a: 0.4 }, { f: 72, a: 0.3 }, { f: 240, a: 0.18 }, { f: 1139, a: 0.45 }, { f: 1367, a: 0.25 }];
export const worldAt = (f) => {
  const st = {};
  if (f <= 110) { st.swirl = 1 - ramp(f, 70, 110); st.flicker = f < 90 ? 1 : 0; }
  if (f >= 111 && f <= 220) { st.eye = 1; st.skyClouds = 1; st.eyeDX = lerp(-8, 6, (f - 111) / 110); }
  if (f >= 1138 && f <= 1205) { st.swirl = ramp(f, 1138, 1146, easeOut) * (1 - ramp(f, 1180, 1205)); st.flicker = f < 1170 ? 1 : 0; }
  return st;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const EYE = [-6, 70, -170];
const PF = [-1.2, 0, -12.6], JS = [-2.5, 0, -13.9], Y = [-3.55, 0, -15.3], J = [-4.0, 0, -16.6];
const TT = [-3.08, 1.45, -14.0]; // timetable insert card soles
const SLV = [-3.25, 1.0, -15.05]; // sleeve insert card soles
const CAMS = {
  A: [C(0, [0.5, 1.35, -9.4], [-1.2, 1.05, -12.6], 44, 3), C(32, [1.4, 1.5, -8.6], [-0.8, 0.6, -12.8], 44, -3, ss), C(110, [2.2, 1.6, -8.2], [-0.4, 0.3, -13.0], 44, 1, ss)],
  B: [C(111, [-1.0, 0.6, -11.6], EYE, 50, 0), C(220, [-1.0, 0.6, -11.6], EYE, 40, -2, ss)],
  C: [C(221, [2.6, 1.8, -8.2], [-1.0, 0.7, -13.3], 50, 0), C(262, [1.6, 1.75, -9.0], [-2.2, 1.1, -14.0], 48, 0, ss), C(370, [0.9, 1.8, -10.9], [-3.6, 1.3, -15.6], 46, -1, ss)],
  D: [C(371, [-2.45, 1.45, -14.35], [-4.0, 1.25, -16.6], 40, 0), C(405, [-2.5, 1.55, -14.4], [-4.0, 1.4, -16.6], 40, 0, ss), C(455, [-2.6, 1.75, -14.6], [-4.0, 1.8, -16.6], 38, 2, ss)],
  E: [C(456, [-0.6, 1.65, -12.4], [-3.75, 1.45, -15.95], 40, 0), C(535, [-0.9, 1.65, -12.8], [-3.75, 1.5, -15.95], 38, -1, ss)],
  F: [C(536, [-2.55, 1.72, -14.5], [-4.0, 1.68, -16.6], 38, 0), C(665, [-2.7, 1.72, -14.75], [-4.0, 1.7, -16.6], 36, 1, ss)],
  G: [C(666, [-1.94, 1.32, -14.32], [-3.25, 1.3, -15.05], 40, 0), C(850, [-2.03, 1.31, -14.37], [-3.25, 1.3, -15.05], 40, 2, ss)],
  H: [C(851, [-1.9, 1.75, -13.85], [-3.55, 1.68, -15.3], 40, 0), C(945, [-2.05, 1.74, -14.0], [-3.55, 1.68, -15.3], 38, -1, ss)],
  I: [C(946, [-2.0, 1.6, -13.95], [-3.55, 1.6, -15.3], 40, 0), C(1030, [-2.2, 1.62, -14.15], [-3.55, 1.62, -15.3], 36, 1, ss)],
  J: [C(1031, [-1.5, 2.0, -14.2], [0.0, 0.0, -7.0], 48, 0), C(1137, [-1.4, 2.1, -13.8], [0.0, 0.0, -6.5], 46, 0, ss), C(1205, [-1.8, 3.4, -16.0], [0.2, 1.2, -4.0], 48, 2, ss)],
  L: [C(1206, [0.2, 1.8, -11.6], [-3.3, 1.45, -14.8], 46, 0), C(1295, [-0.4, 1.8, -12.0], [-3.3, 1.55, -14.7], 44, 0, ss)],
  M: [C(1296, [-1.6, 1.78, -14.0], [-3.08, 1.75, -14.0], 40, 0), C(1366, [-1.9, 1.76, -14.0], [-3.08, 1.75, -14.0], 40, 0, ss), C(1380, [-2.1, 1.75, -14.0], [-3.08, 1.75, -14.0], 40, -3, easeOut), C(1395, [-2.17, 1.75, -14.0], [-3.08, 1.75, -14.0], 40, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.3, 8]], B: [[111, 0, 0]], C: [[221, 0, 0]], D: [[371, 2.7, 11]], E: [[456, 0, 0]], F: [[536, 2.5, 12], [665, 2.2, 13]],
  G: [[666, 1.45, 10]], H: [[851, 2.2, 12]], I: [[946, 2.0, 12], [1030, 1.75, 14]], J: [[1031, 0, 0]], L: [[1206, 0, 0]], M: [[1296, 1.5, 10], [1395, 0.95, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
// you: red scarf from the scarf beat on (k = wrap progress)
const scarfK = (f) => q(clamp((f - BEAT.scarf) / 50), 0.05);
const you = (f, pos, opt = {}) => { const k = scarfK(f); return person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: k > 0 ? K.scarf(k) : undefined, kx: "s" + k, ...opt }); };
const juno = (f, pos, opt = {}) => person("juno", K.JUNO, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.beanie, ...opt });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const r = ramp(f, 6, 30, easeIn), wob = Math.sin(f * 0.7) * 0.08 * (1 - r);
    out.push(you(f, PF, { expr: f < 8 ? "shock" : f < 40 ? "pained" : "dazed", armL: "up", armR: "out", roll: -1.32 * r + wob, blob: r < 0.5 ? undefined : false }));
  }
  if (s === "C") {
    const up = ramp(f, BEAT.grab + 4, BEAT.grab + 18, back), d = ramp(f, BEAT.drag, 345);
    const yp = [lerp(PF[0], Y[0], d), 0, lerp(PF[2], Y[2], d)], jp = [lerp(JS[0], J[0], d), 0, lerp(JS[2], J[2], d)];
    const moving = d > 0 && d < 1, ph = walk(f, BEAT.drag, 1.4).phase;
    out.push(you(f, yp, { expr: f < BEAT.grab ? "dazed" : "shock", roll: -1.32 * (1 - up), armL: "out", mode: moving ? "stroll" : "stand", phase: ph, blob: up > 0.5 ? undefined : false }));
    out.push(juno(f, jp, { expr: "stern", armR: "out", armL: f > BEAT.drag ? "hold" : undefined, mode: moving ? "stroll" : "stand", phase: (ph + 0.5) % 1 }));
  }
  if (s === "D" || s === "F") {
    out.push(juno(f, J, { expr: s === "D" ? "neutral" : f < BEAT.awake ? "smile_closed" : "smile", look: s === "D" ? 0.25 : 0, headTilt: s === "F" && f >= BEAT.awake ? 4 : 0, armL: s === "F" && f >= BEAT.awake ? "hip" : undefined }));
  }
  if (s === "E") {
    out.push(juno(f, J, { expr: f < BEAT.dont + 30 ? "stern" : "neutral", armR: "whisper", look: 0.25 }));
    out.push(you(f, Y, { expr: "nervous", look: -0.25, armL: "face" }));
  }
  if (s === "G") {
    const n = f < BEAT.twelve - 30 ? q(clamp((f - BEAT.tally) / 30) * 150, 5) : Math.min(212, 150 + q((f - BEAT.twelve + 30) * 2.2, 2));
    out.push(fx("sleeve", "slv" + n, K.sleeve(n), SLV, 0.62, 600, 700));
  }
  if (s === "H" || s === "I") {
    const scarf = s === "I";
    out.push(you(f, Y, { expr: scarf ? (f < 990 ? "shock" : "smile") : f < BEAT.yesno ? "nervous" : "neutral", look: scarf ? 0 : 0.25, blush: scarf ? ramp(f, 985, 1010) * 0.22 : 0, headTilt: !scarf && f >= BEAT.yesno ? -4 : 0 }));
  }
  if (s === "J") {
    // your footprint trail from your house (z≈-2) to where you fell; fades from far to near on "gone"
    for (let i = 0; i < 11; i++) {
      const z = -2.6 - i * 0.95, x = -0.2 - i * 0.09;
      const t0 = BEAT.gone - 6 + (10 - i) * 2.5, a = q(1 - clamp((f - t0) / 10), 0.25);
      if (a > 0) out.push(fx("fp" + i, "fp" + a + (i % 2), K.prints(a, i), [x, 0.1, z], 0.62, 200, 300, { flat: true, k: 0.8 }));
    }
    out.push(you(f, [-3.0, 0, -15.1], { expr: f < BEAT.gone ? "neutral" : f < BEAT.reset ? "shock" : "dazed", look: 0.25 }));
    out.push(juno(f, [-3.7, 0, -16.3], { expr: "stern" }));
  }
  if (s === "L") {
    out.push(you(f, [-3.05, 0, -15.0], { expr: f < 1245 ? "neutral" : "nervous", look: f < 1235 ? -0.25 : 0.5, headTilt: f >= 1245 ? 4 : 0 }));
    out.push(juno(f, [-3.9, 0, -16.4], { expr: "stern" }));
  }
  if (s === "M") out.push(fx("tt", "tt" + (f >= BEAT.edge ? 1 : 0), K.timetable(f >= BEAT.edge ? 1 : 0), TT, 0.6, 600, 700));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 104) out.push({ text: "THE SKY\nSHOOK", y: 270, size: 170, color: "#ffe066", alpha: f < 98 ? 1 : 1 - (f - 98) / 6 });
  if (f >= BEAT.last && f < 218) out.push({ text: "PART 1: THE EYE", y: 230, size: 90, alpha: fade(BEAT.last, 218), box: "rgba(20,12,30,0.7)" });
  if (f >= BEAT.dont && f < 533) out.push({ text: "\"DON'T LOOK\nAT IT.\"", y: 260, size: 130, color: "#ffe066", alpha: fade(BEAT.dont, 533), scale: pp(BEAT.dont) });
  if (f >= BEAT.juno && f < 663) out.push({ text: "JUNO", y: 260, size: 170, color: "#ffe066", alpha: fade(BEAT.juno, 663), scale: pp(BEAT.juno) });
  if (f >= BEAT.twelve && f < 848) out.push({ text: "212 SHAKES", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.twelve, 848), scale: pp(BEAT.twelve) });
  if (f >= BEAT.trust && f < 943) out.push({ text: "WOULD YOU\nTRUST HER?", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.trust, 943), scale: pp(BEAT.trust) });
  if (f >= BEAT.yesno && f < 943) out.push({ text: "COMMENT YES OR NO", y: 470, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.yesno, 943), scale: pp(BEAT.yesno) });
  if (f >= BEAT.gone && f < 1136) out.push({ text: "FOOTPRINTS:\nGONE", y: 260, size: 130, alpha: fade(BEAT.gone, 1136), scale: pp(BEAT.gone) });
  if (f >= BEAT.reset && f < 1203) out.push({ text: "RESET.", y: 270, size: 170, color: "#ffe066", alpha: fade(BEAT.reset, 1203), scale: pp(BEAT.reset) });
  if (f >= BEAT.one && f < END) out.push({ text: "PART 3\nTOMORROW", y: 280, size: 130, color: "#ffe066", box: "rgba(20,12,30,0.78)", alpha: fade(BEAT.one, END + 6), scale: pp(BEAT.one) });
  return out;
};
