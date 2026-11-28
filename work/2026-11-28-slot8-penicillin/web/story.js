// "The Messy Desk That Saved Millions" — 1338 frames (44.6 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1338;
const WD = 1000, DS = -500;
export const SHOTS = [
  { id: "A", a: 0, b: 217, light: "interior", sunAt: [0, 0, -2], shadowR: 8 },
  { id: "B", a: 218, b: 354, light: "interior", sunAt: [2, 0, 0], shadowR: 8 },
  { id: "C", a: 355, b: 502, light: "interior", sunAt: [0, 0, -3.4], shadowR: 6 },
  { id: "D", a: 503, b: 570, light: "interior", sunAt: [2, 0, 0], shadowR: 8 },
  { id: "E", a: 571, b: 673, light: "interior", sunAt: [0.5, 0, -2.6], shadowR: 6 },
  { id: "F", a: 674, b: 894, light: "interior", sunAt: [DS, 0, 0], shadowR: 3 },
  { id: "H", a: 895, b: 951, light: "interior", sunAt: [0.5, 0, -2.6], shadowR: 6 },
  { id: "I", a: 952, b: 1110, light: "interior", sunAt: [WD, 0, -1], shadowR: 12 },
  { id: "J", a: 1111, b: 1236, light: "interior", sunAt: [0.8, 0, -3], shadowR: 6 },
  { id: "K", a: 1237, b: 1337, light: "interior", sunAt: [0.8, 0, -3], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [502.5, 951.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
export const BEAT = { holiday: 300, mould: 600, gone: 720, kills: 800, penicillin: 905, dishes: 1186 };
const KICKS = [{ f: BEAT.dishes + 8, a: 1.2 }, { f: BEAT.penicillin, a: 0.5 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.75, 1.72, 1.2], [0.45, 1.55, -2.6], 36), C(217, [0.7, 1.7, 0.6], [0.45, 1.55, -2.6], 33, 2)],
  B: [C(218, [0.2, 1.85, 4.6], [3.2, 1.45, 0.6], 40), C(354, [0.8, 1.8, 4.6], [3.8, 1.45, 1.2], 38, -2)],
  C: [C(355, [-1.6, 1.6, -1.5], [-0.9, 1.15, -3.45], 40), C(502, [1.7, 1.55, -1.6], [1.0, 1.18, -3.45], 40, 0, (t) => t)],
  D: [C(503, [-0.4, 1.9, 4.4], [3.0, 1.6, -0.5], 42), C(570, [0.0, 1.85, 4.0], [2.8, 1.6, 0.0], 40, 2)],
  E: [C(571, [0.85, 1.8, 0.9], [0.5, 1.75, -2.6], 36), C(673, [0.8, 1.8, 0.4], [0.5, 1.78, -2.6], 33, 2)],
  F: [C(674, [DS, 1.85, 0.42], [DS, 1.0, -0.02], 40), C(894, [DS, 1.7, 0.32], [DS, 1.0, -0.02], 36, 4)],
  H: [C(895, [0.55, 1.8, 0.7], [0.2, 1.8, -2.6], 36), C(951, [0.5, 1.8, 0.4], [0.2, 1.82, -2.6], 34, -2)],
  I: [C(952, [WD + 0.6, 2.2, 5.6], [WD, 1.4, -2.6], 44), C(1110, [WD + 0.3, 1.9, 3.4], [WD, 1.5, -1.6], 40, 2)],
  J: [C(1111, [2.0, 1.8, 1.9], [0.3, 1.4, -3.0], 40), C(1186, [1.6, 1.7, 1.0], [0.35, 1.35, -3.1], 38, 0, ss), C(1236, [1.5, 1.7, 0.8], [0.4, 1.3, -3.1], 37, 3)],
  K: [C(1237, [0.85, 1.75, 0.9], [0.5, 1.6, -2.6], 36), C(1337, [0.8, 1.75, 0.5], [0.5, 1.62, -2.6], 34, 2)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.5, 10]], B: [[218, 4, 5]], C: [[355, 2.0, 9]], D: [[503, 4, 5]], E: [[571, 3.3, 11]], F: [[674, 0.85, 6]], H: [[895, 3.2, 11]], I: [[952, 7, 5], [1110, 5, 7]],
  J: [[1111, 3.6, 8], [1236, 3.4, 9]], K: [[1237, 3.4, 11]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };
export const worldAt = (f) => ({ topple: f >= 1111 ? easeIn(clamp((f - (BEAT.dishes - 4)) / 12)) : 0 });

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.glasses ? K.glasses : undefined }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const fl = (id, f, pos, o = {}) => person(id, K.FLEMING, pos, { glasses: true, seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), k: 1.6, ...o });

export const actorsAt = (f, cam) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(fl("fl", f, [0.45, 0, -2.6], { expr: f < 120 ? "smile" : "grin", armR: "out", armL: "hip" }));
  if (s === "B") {
    const t = ramp(f, 240, 340), w = walk(f, 240, 1.0);
    out.push(fl("flB", f, [lerp(2.2, 4.3, t), 0, lerp(0.2, 1.5, t)], { k: 1.2, mode: f > 240 && f < 340 ? "stroll" : "stand", phase: w.phase, expr: "grin", armR: f > BEAT.holiday - 10 ? "up" : undefined, heldL: (p, hx, hy, u) => K.suitcase(p, hx, hy, u), armL: "hold", kx: "case", facing: 1 }));
  }
  if (s === "D") {
    const t = ramp(f, 505, 560), w = walk(f, 505, 1.0);
    out.push(fl("flD", f, [lerp(4.3, 2.8, t), 0, lerp(1.5, 0.2, t)], { k: 1.2, mode: f < 560 ? "stroll" : "stand", phase: w.phase, expr: "smile", heldL: (p, hx, hy, u) => K.suitcase(p, hx, hy, u), armL: "hold", kx: "case", facing: -1 }));
  }
  if (s === "E") out.push(fl("flE", f, [0.5, 0, -2.6], { expr: f > BEAT.mould + 10 ? "shock" : "neutral", armR: "raise", heldR: K.heldDish(1), kx: "dish", headTilt: f > BEAT.mould + 10 ? 4 : 0 }));
  if (s === "H") {
    out.push(fl("flH", f, [0.5, 0, -2.6], { expr: "grin", armL: "raise", heldL: K.labelJar(), kx: "jar" }));
    if (f >= BEAT.penicillin - 2 && f < BEAT.penicillin + 12) { const t = (f - BEAT.penicillin + 2) / 14; out.push(fx("pop", "p" + q(t, 0.08), K.burst(t), [0.1, 1.6, -2.4], 1.4, 500, 500)); }
  }
  if (s === "F") {
    const m = clamp((f - 674) / 30), ring = ramp(f, BEAT.gone - 40, BEAT.gone + 40), flee = ramp(f, BEAT.kills - 10, 880);
    out.push({ id: "dish", key: "d" + q(m, 0.1) + q(ring, 0.05) + q(flee, 0.05), draw: K.dish(m, ring, flee), cw: 600, ch: 600, k: 1.3, h: 0.62, flat: true, rotY: 0, blob: false, shadow: false, pos: [DS, 1.04, -0.02] });
    if (f >= BEAT.kills - 6) for (let i = 0; i < 5; i++) { const a = -0.4 + i * 0.55, d = 0.08 + 0.2 * ramp(f, BEAT.kills - 6 + i * 4, 890); out.push(fx("germ" + i, "g" + (Math.floor(f / 4) % 2), K.germ(f * 0.2 + i, true), [DS - 0.04 + Math.cos(a) * d, 1.045, -0.04 + Math.sin(a) * d * 0.6], 0.09, 200, 200)); }
  }
  if (s === "I") {
    const cheer = f > 1000;
    const PP = [[-0.9, -3.8], [1.0, -2.6], [-1.3, -1.5], [1.2, 0.3]]; for (let i = 0; i < 4; i++) { const sx = i % 2 ? 1 : -1; out.push(person("pt" + i, K.PATIENT(i), [WD + PP[i][0], 0, PP[i][1]], { expr: cheer ? (i % 2 ? "laugh" : "relief_open") : "smile", armR: cheer ? "up" : undefined, facing: -sx, seed: 30 + i, blink: blinkAt(f, 30 + i), tilt: br(f, 30 + i) + (cheer ? 3 * Math.sin(f * 0.4 + i) : 0) })); }
    out.push(person("nurse", K.NURSE, [WD + 0.25, 0, -0.5], { expr: "smile_closed", armR: "raise", heldR: K.pills(), kx: "pills", seed: 40, blink: blinkAt(f, 40) }));
  }
  if (s === "J" || s === "K") out.push(fl("flJ", f, [s === "J" ? 0.0 : 0.5, 0, -2.6], { k: s === "K" ? 1.6 : 1.3, expr: s === "J" ? (f > BEAT.dishes + 6 ? "nervous" : "smile_closed") : "grin", armR: "out", armL: s === "J" ? "out" : "hip", headTilt: s === "J" && f > BEAT.dishes + 6 ? -6 : 0 }));
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "SAVED BY\nA MESS?", y: 260, size: 120, alpha: f < 65 ? 1 : 1 - (f - 65) / 10 });
  if (f >= 1237) out.push({ text: "IS YOUR ROOM\nMESSY TOO?\nYES OR NO", y: 290, size: 88, color: "#ffe066", alpha: Math.min(1, (f - 1237) / 8) });
  return out;
};
