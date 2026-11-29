// "The Boy Who Invented the Popsicle by Accident" — 1259 frames (41.95 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1259;
const KX = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 219, light: "day", sunAt: [-1, 0, 2], shadowR: 15 },
  { id: "B", a: 220, b: 302, light: "day", sunAt: [0, 0, 4], shadowR: 30 },
  { id: "C", a: 303, b: 390, light: "interior", sunAt: [KX, 0, -1], shadowR: 10 },
  { id: "D", a: 391, b: 513, light: "golden", sunAt: [0, 0, 2], shadowR: 15 },
  { id: "E", a: 514, b: 628, light: "night", sunAt: [-1.2, 0, 2.4], shadowR: 8 },
  { id: "F", a: 629, b: 779, light: "day", sunAt: [-1, 0, 2.4], shadowR: 10 },
  { id: "G", a: 780, b: 893, light: "day", sunAt: [1.4, 0, 5], shadowR: 12 },
  { id: "H", a: 894, b: 1018, light: "golden", sunAt: [1.2, 0, 3.5], shadowR: 12 },
  { id: "I", a: 1019, b: 1074, light: "golden", sunAt: [1.2, 0, 3.5], shadowR: 12 },
  { id: "J", a: 1075, b: 1140, light: "golden", sunAt: [1.2, 0, 3.5], shadowR: 12 },
  { id: "K", a: 1141, b: 1258, light: "golden", sunAt: [1.4, 0, 2.6], shadowR: 12 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [219.5, 893.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 733, a: 0.6 }, { f: 835, a: 0.6 }, { f: 1078, a: 0.8 }];
export const worldAt = (f) => {
  const s = shotAt(f).id;
  return { frost: s === "A" || s === "F" || (s === "E" && f > 590), night: s === "E", door: s === "D" ? Math.min(ramp(f, 440, 462), 1 - ramp(f, 490, 508)) : 0 };
};

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [-0.85, 1.55, 4.9], [-1.0, 1.75, 2.0], 40, 2), C(140, [-0.85, 1.5, 4.6], [-1.0, 1.75, 2.0], 39, 2), C(219, [3, 2.4, 10.5], [-0.5, 1.8, 1.5], 42, 0, ss)],
  B: [C(220, [10, 7, 26], [0, 2.5, 0], 44), C(302, [6, 3.5, 18], [0, 2.8, 0], 42, 0, ss)],
  C: [C(303, [KX + 0.5, 1.6, 2.2], [KX + 0.2, 1.35, -1.8], 40), C(390, [KX + 0.4, 1.55, 1.6], [KX + 0.2, 1.35, -1.8], 38, -1)],
  D: [C(391, [-0.1, 1.6, 8.6], [0.0, 1.2, 1.8], 44), C(513, [0.1, 1.6, 8.0], [0.2, 1.3, 1.6], 43, 1)],
  E: [C(514, [-1.35, 1.05, 4.6], [-1.35, 0.8, 2.3], 40), C(628, [-1.35, 1.0, 4.2], [-1.35, 0.78, 2.3], 38, -2)],
  F: [C(629, [-1.2, 1.0, 4.3], [-1.2, 0.75, 2.4], 40), C(690, [-1.0, 1.4, 6.4], [-0.9, 1.4, 2.3], 40, 0, ss), C(740, [-0.85, 1.6, 6.6], [-0.85, 1.75, 2.2], 40, 2, easeOut), C(779, [-0.85, 1.6, 6.3], [-0.85, 1.75, 2.2], 39, 2)],
  G: [C(780, [1.2, 1.0, 9.4], [1.4, 1.45, 4.4], 42), C(893, [1.2, 1.0, 8.9], [1.4, 1.5, 4.4], 41, -2)],
  H: [C(894, [0.6, 1.6, 9.4], [1.3, 1.5, 3.2], 40), C(1018, [0.6, 1.55, 8.8], [1.3, 1.5, 3.2], 39)],
  I: [C(1019, [1.1, 1.5, 8.6], [1.2, 1.6, 3.6], 40), C(1074, [1.1, 1.5, 8.3], [1.2, 1.6, 3.6], 39, 1)],
  J: [C(1075, [0.6, 1.6, 9.4], [1.3, 1.6, 3.2], 41), C(1140, [0.6, 1.6, 9.0], [1.3, 1.7, 3.2], 40, -1)],
  K: [C(1141, [1.45, 1.9, 6.8], [1.4, 2.0, 2.6], 40), C(1258, [1.45, 2.1, 5.6], [1.4, 2.3, 2.6], 37, -4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.9, 11], [140, 2.6, 11], [219, 10, 2]], B: [[220, 30, 0]], C: [[303, 3.4, 10]], D: [[391, 6, 6]], E: [[514, 2.3, 12]], F: [[629, 1.9, 12], [690, 4.2, 10], [740, 4.4, 11]],
  G: [[780, 5.0, 10]], H: [[894, 6, 8]], I: [[1019, 3.8, 10]], J: [[1075, 6, 8]], K: [[1141, 4.2, 12], [1258, 3.0, 13]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const cupA = (fr, pos) => fx("cup", "c" + q(fr, 0.1), K.cup(fr), pos, 0.26, 200, 260, { base: 0.03, shadow: true });
const br = (f, s) => idle(f, s).tilt;
const DECK = 0.5;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(person("kid", K.FRANK_KID, [-1.0, DECK, 2.0], { k: 1.5, expr: f < 60 ? "shock" : "grin", armR: "raise", heldR: K.popHeld, kx: "pop", look: 0.25, seed: 2, blink: blinkAt(f, 2), tilt: br(f, 2) }));
    for (let i = 0; i < 5; i++) { const t = ((f / 40) + i * 0.21) % 1; out.push(fx("fr" + i, "f" + q(t, 0.1), K.frost(t), [-1.6 + i * 0.35, DECK + 1.6 + (i % 3) * 0.35, 2.1], 0.16, 100, 100)); }
  }
  if (s === "C") {
    const stir = f >= 335, ph = Math.sin((f - 335) * 0.6);
    out.push(person("kidC", K.FRANK_KID, [KX + 0.2, 0, -2.2], { expr: stir ? "smile_closed" : "smile", armR: "hold", heldR: stir ? K.stickHeld : K.packet, kx: stir ? "st" : "pk", look: 0.25, tilt: stir ? ph * 2 : br(f, 3), seed: 3, blink: blinkAt(f, 3) }));
    out.push(cupA(0, [KX + 0.35, 1.02, -1.25]));
  }
  if (s === "D") {
    out.push(cupA(0, [-1.2, DECK, 2.4]));
    if (f < 480) {
      const w = walk(f, 415, 1.3, 1.9), d = Math.min(w.dist, 2.6);
      const x = -1.1 + d, z = 2.1 - d * 0.4;
      out.push(person("kidD", K.FRANK_KID, [x, DECK, z], { mode: f >= 415 && d < 2.6 ? "stroll" : "stand", phase: w.phase, facing: f >= 415 ? 1 : 0, look: f >= 415 ? 1 : -0.5, expr: f < 415 ? "smile" : "whistle", armR: f < 412 ? "hold" : undefined, seed: 4, blink: blinkAt(f, 4), tilt: br(f, 4) }));
    }
  }
  if (s === "E") {
    const lv = 0.85 - 0.75 * ramp(f, 535, 600);
    out.push(cupA(ramp(f, 570, 625), [-1.2, DECK, 2.4]));
    out.push(fx("th", "t" + q(lv, 0.05), K.thermo(lv), [-1.52, DECK, 2.2], 0.62, 200, 600, { shadow: true, base: 0.02 }));
    out.push(fx("moon", "m", K.moon(), [-60, 30, -260], 60, 600, 600, { tint: "#ffffff" }));
    if (f > 580) for (let i = 0; i < 6; i++) { const t = ((f / 36) + i * 0.17) % 1; out.push(fx("fe" + i, "f" + q(t, 0.1), K.frost(t), [-1.45 + (i % 3) * 0.14, DECK + 0.08 + Math.floor(i / 3) * 0.2, 2.5 + (i % 2) * 0.05], 0.07, 100, 100)); }
  }
  if (s === "F") {
    const lifted = f >= 728;
    if (!lifted) out.push(cupA(1, [-1.2, DECK, 2.4]));
    if (f >= 660) {
      const w = walk(f, 660, 1.2, 1.9), arrive = Math.min(1, w.dist / 1.0);
      out.push(person("kidF", K.FRANK_KID, [lerp(0.2, -0.85, arrive), DECK, 2.2], { k: 1.4, mode: arrive < 1 ? "stroll" : "stand", phase: w.phase, facing: arrive < 1 ? -1 : 0, look: f < 728 ? -0.75 : 0.25,
        expr: f < 700 ? "smile" : f < 750 ? "shock" : "grin", armR: lifted ? "raise" : undefined, heldR: lifted ? K.popHeld : null, kx: lifted ? "pop" : "", seed: 5, blink: blinkAt(f, 5) }));
    }
    for (let i = 0; i < 4; i++) { const t = ((f / 40) + i * 0.27) % 1; out.push(fx("fF" + i, "f" + q(t, 0.1), K.frost(t), [-1.5 + i * 0.25, DECK + 0.45 + (i % 2) * 0.3, 2.45], 0.09, 100, 100)); }
  }
  if (s === "G") {
    const sg = f >= 832;
    out.push(person("kidG", K.FRANK_KID, [1.4, 0, 4.4], { k: 1.5, expr: sg ? "laugh" : "grin", armL: "raise", heldL: K.popHeld, armR: sg ? "raise" : "hip", heldR: sg ? K.signE(0) : null, kx: sg ? "pop+s" : "pop", seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6) }));
    if (f >= 832 && f < 846) out.push(fx("bG", "b" + q((f - 832) / 14, 0.08), K.burst((f - 832) / 14), [2.0, 2.2, 4.3], 1.6, 500, 500));
  }
  if (s === "H" || s === "I" || s === "J" || s === "K") {
    const J = s === "J" || s === "K", shake = s === "H" && f > 925 && f < 995 ? Math.sin((f - 925) * 0.4) : 0;
    const sign = f >= 1080 ? K.signP : K.signE(s === "H" ? 0 : ramp(f, 1076, 1082));
    out.push(person("dad", K.FRANK_DAD, [1.4, DECK, 2.6], { expr: s === "H" ? "smile" : s === "I" ? "nervous" : s === "J" ? "shock" : "smile_closed", blush: s === "K" ? ramp(f, 1150, 1180) * 0.45 : s === "J" ? 0.3 : 0,
      armR: "raise", heldR: sign, armL: s === "K" ? "face" : undefined, kx: f >= 1080 ? "P" : "E" + q(ramp(f, 1076, 1082), 0.25), seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) }));
    if (s !== "K") [[0, 0.65, 4.7], [1, 1.55, 4.9]].forEach(([v, x, z]) => out.push(person("k" + v, K.KID(v), [x, 0, z], {
      expr: s === "H" ? "stern" : s === "I" ? "grin" : "laugh", look: s === "I" ? (v ? -1 : 1) : (s === "J" ? 0.25 : shake * (v ? -1 : 1)), headTilt: s === "H" ? shake * 5 : 0,
      armL: s === "H" ? "hip" : undefined, armR: s === "H" ? "hip" : s === "I" ? "whisper" : "out", seed: 8 + v, blink: blinkAt(f, 8 + v), tilt: br(f, 8 + v) })));
    if (s === "J" && f >= 1078 && f < 1092) out.push(fx("bJ", "b" + q((f - 1078) / 14, 0.08), K.burst((f - 1078) / 14), [1.4, 3.2, 2.7], 1.6, 500, 500));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 66) out.push({ text: "AGE 11", y: 250, size: 160, alpha: f < 58 ? 1 : 1 - (f - 58) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 66 && f < 175) out.push({ text: "FORGOT\nHIS DRINK", y: 250, size: 120, color: "#ffe066", alpha: Math.min(1, (f - 66) / 6, (175 - f) / 6) });
  if (f >= 228 && f < 300) out.push({ text: "CALIFORNIA\n1905", y: 250, size: 110, alpha: Math.min(1, (f - 228) / 6) });
  if (f >= 545 && f < 628) out.push({ text: "RECORD\nCOLD", y: 250, size: 130, color: "#bfe0ff", alpha: Math.min(1, (f - 545) / 6) });
  if (f >= 896 && f < 960) out.push({ text: "YEARS LATER", y: 220, size: 96, alpha: Math.min(1, (f - 896) / 6, (960 - f) / 6) });
  if (f >= 1019 && f < 1075) out.push({ text: "GUESS:\nWHAT DID\nTHEY CALL IT?", y: 300, size: 100, color: "#ffe066", alpha: Math.min(1, (f - 1019) / 5), scale: 1 + 0.08 * Math.max(0, 1 - (f - 1019) / 6) });
  if (f >= 1078 && f < 1140) out.push({ text: "POP'S 'SICLE", y: 250, size: 120, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1078) / 6) });
  return out;
};
