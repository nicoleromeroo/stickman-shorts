// "The Dog Who Rode the Mail Trains" — 1297 frames (43.23 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1297;
const H0 = 1000, S0 = -3000;
const tx = (f) => -400 + f * 0.35;
const sx = (f) => (f - 889) * 0.22;
export const SHOTS = [
  { id: "A", a: 0, b: 158, light: "day", shadowR: 15 },
  { id: "B", a: 159, b: 243, light: "autumn", sunAt: [0, 0, -4], shadowR: 50 },
  { id: "C", a: 244, b: 376, light: "interior", sunAt: [H0 - 1.6, 0, -1.8], shadowR: 12 },
  { id: "D", a: 377, b: 492, light: "autumn", sunAt: [-3, 0, 20], shadowR: 18 },
  { id: "E", a: 493, b: 613, light: "day", shadowR: 60 },
  { id: "F", a: 614, b: 888, light: "autumn", sunAt: [2.4, 0, 19.5], shadowR: 10 },
  { id: "H", a: 889, b: 973, light: "day", shadowR: 60 },
  { id: "I", a: 974, b: 1104, light: "day", shadowR: 12 },
  { id: "K", a: 1105, b: 1198, light: "interior", sunAt: [H0, 0, -2.5], shadowR: 12 },
  { id: "L", a: 1199, b: 1296, light: "interior", sunAt: [H0 + 6, 0, 2], shadowR: 12 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [158.5, 888.5, 1104.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 470, a: 0.6 }, { f: 842, a: 0.5 }, { f: 1036, a: 0.5 }];
export const worldAt = (f) => ({ tx: tx(f), sx: sx(Math.max(889, f)) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.9, 2.45, 606.6], [0.35, 2.15, 600.8], 40, 2), C(158, [0.6, 2.4, 605.6], [0.35, 2.2, 600.8], 38, 3)],
  B: [C(159, [10, 26, 40], [0, 8, -10], 44), C(243, [3, 4, 12], [0, 6.5, -8], 42, 0, ss)],
  C: [C(244, [H0 - 0.6, 2.9, 3.4], [H0 - 1.4, 1.4, -1.9], 40), C(376, [H0 - 0.9, 2.6, 2.4], [H0 - 1.5, 1.45, -1.9], 37, 2)],
  D: [C(377, [-4.8, 2.6, 11.5], [-4.6, 1.9, 20.5], 42), C(440, [-3.0, 2.6, 12.0], [-2.6, 1.9, 21], 42), C(492, [-1.4, 2.7, 13.0], [-0.8, 2.1, 22], 40, -2, ss)],
  E: [C(493, [40, 30, 670], [0, 2, 600], 44), C(613, [14, 9, 626], [-2, 2.5, 600], 42, 0, ss)],
  F: [C(614, [1.95, 2.1, 14.4], [1.95, 1.9, 19.4], 40), C(714, [1.95, 2.05, 14.8], [1.95, 1.85, 19.4], 38, 1), C(760, [2.0, 2.2, 13.4], [2.0, 1.85, 19.4], 42, 0, ss), C(888, [2.0, 2.1, 14.0], [2.0, 1.8, 19.4], 40, -1)],
  H: [C(889, [60, 16, 78], [2, 5, 0], 44), C(973, [52, 13, 68], [4, 5, 0], 43)],
  I: [C(974, [17.4, 5.2, 9.6], [15.9, 3.9, 3.2], 40), C(1104, [17.2, 5.0, 8.6], [15.8, 3.9, 3.2], 38, 2)],
  K: [C(1105, [H0 + 2.2, 1.6, 3.8], [H0 + 2.1, 1.45, -2.8], 42), C(1198, [H0 + 2.2, 1.6, 3.2], [H0 + 2.1, 1.5, -2.8], 40, -1)],
  L: [C(1199, [H0 + 6.4, 1.3, 7.0], [H0 + 6.4, 0.9, 1.4], 42), C(1296, [H0 + 6.8, 0.95, 4.6], [H0 + 6.8, 0.8, 1.4], 37, -4, ss)],
};
const OFF = { A: (f) => [tx(f), 0, 0], E: (f) => [tx(f), 0, 0], H: (f) => [S0 + sx(f), 0, 0], I: (f) => [S0 + sx(f), 0, 0] };
export const camAt = (f) => { const s = shotAt(f); const c = camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) });
  if (OFF[s.id]) { const o = OFF[s.id](f); c.pos = [c.pos[0] + o[0], c.pos[1], c.pos[2]]; c.look = [c.look[0] + o[0], c.look[1], c.look[2]]; } return c; };
const DOF = { A: [[0, 5.8, 9]], B: [[159, 40, 0]], C: [[244, 5.7, 10], [376, 4.6, 11]], D: [[377, 8.8, 6]], E: [[493, 60, 0]], F: [[614, 5.0, 10], [714, 4.6, 11], [760, 6.0, 9]],
  H: [[889, 50, 0]], I: [[974, 6.8, 9], [1104, 5.8, 10]], K: [[1105, 6.4, 8]], L: [[1199, 5.6, 9], [1296, 3.2, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const dogA = (id, pos, o, h = 1.0, extra = {}) => ({ id, key: id + JSON.stringify(o), pos, h, cw: 600, ch: 500, k: 1, base: 0.04, blobW: 1.1, draw: K.dog(o), ...extra });
const br = (f, s) => idle(f, s).tilt;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(dogA("dA", [tx(f) + 0.3, 1.58, 600.8], { mode: "sit", expr: "happy", phase: q((f / 20) % 1, 0.05), tags: 12, blink: blinkAt(f, 3) }, 1.05, { blob: false }));
  if (s === "B") { const w = walk(f, 159, 0.8, 2.2); out.push(dogA("dB", [-6 + w.dist, 0.1, 3], { mode: "trot", phase: q(w.phase, 0.05), expr: "happy" }, 1.0)); out.push(person("cB", K.CLERK(0), [2.5, 0.1, -5.5], { seed: 31, blink: blinkAt(f, 31), tilt: br(f, 31), heldR: K.sackHeld, armR: "raise", kx: "s" })); }
  if (s === "C") {
    out.push(dogA("dC", [H0 - 1.5, 1.2, -1.75], { mode: "sleep", expr: "sleep" }, 1.0, { blob: false }));
    out.push(person("cC", K.CLERK(1), [H0 + 1.4, 0, -5.6], { seed: 32, blink: blinkAt(f, 32), tilt: br(f, 32), armR: "hold", heldR: K.envelope, kx: "e", expr: f > 330 ? "smile" : "neutral", look: -0.5 }));
  }
  if (s === "D") {
    const cw = walk(f, 377, 1.3, 1.9), cxp = Math.min(-0.9, -6.5 + cw.dist), cMoving = cxp < -0.9;
    out.push(person("cD", K.CLERK(2), [cxp, 1.0, 20.6], { seed: 33, mode: cMoving ? "stroll" : "stand", phase: cw.phase, facing: cMoving ? -1 : 0, blink: blinkAt(f, 33), armR: "raise", heldR: f < 450 ? K.sackHeld : undefined, kx: f < 450 ? "s" : "", expr: "neutral" }));
    const dw = walk(f, 380, 1.6, 2.6), dxp = Math.min(-1.6, -5.6 + dw.dist);
    if (f < 456) out.push(dogA("dD", [dxp, 1.0, 19.4], { dir: -1, mode: dxp < -1.6 ? "trot" : "stand", phase: q(dw.phase, 0.05), expr: "happy", blink: blinkAt(f, 4) }, 1.0));
    else { const t = ramp(f, 456, 476, (x) => x); const pos = [lerp(-1.6, 0.2, t), lerp(1.0, 1.58, t) + Math.sin(t * Math.PI) * 0.9, lerp(19.4, 22.8, t)]; out.push(dogA("dD", pos, { dir: -1, mode: t < 1 ? "jump" : "sit", expr: "happy", blink: blinkAt(f, 4) }, 1.0, { blob: t >= 1 ? false : undefined, ground: 1.0 })); }
  }
  if (s === "E") out.push(dogA("dE", [tx(f) + 0.3, 1.58, 600.8], { mode: "sit", expr: "happy", tags: 2 }, 1.05, { blob: false }));
  if (s === "F") {
    const nT = f < 714 ? 3 + Math.floor(Math.max(0, f - 650) / 8) : 16;
    const droop = f >= 715 && f < 840, jacket = f >= 842;
    out.push(dogA("dF", [2.45, 1.0, 19.5], { mode: droop ? "droop" : "sit", expr: droop ? "tired" : jacket ? "proud" : "happy", tags: jacket ? 34 : Math.min(16, nT), jacket, blink: blinkAt(f, 5), phase: q((f / 30) % 1, 0.1) }, 1.0));
    if (f < 715) out.push(person("cF", K.CLERK((Math.floor(Math.max(0, f - 650) / 16)) % 3), [1.45, 1.0, 20.2], { seed: 34, blink: blinkAt(f, 34), tilt: br(f, 34), armL: "hold", heldL: K.tagHeld, kx: "t", expr: "smile", look: 0.75 }));
    if (f >= 760) { const w = walk(f, 760, 1.2, 1.9), ox = Math.min(1.55, -0.6 + w.dist), mv = ox < 1.55; out.push(person("off", K.OFFICIAL, [ox, 1.0, 18.9], { seed: 35, mode: mv ? "stroll" : "stand", phase: w.phase, facing: mv ? -1 : 0, blink: blinkAt(f, 35), armL: f < 842 ? "out" : "hip", heldL: f < 842 ? K.jacketHeld : undefined, kx: f < 842 ? "j" : "", expr: "smile", look: -0.5 })); }
    if (f >= 840 && f < 858) out.push(fx("pfF", "p" + q((f - 840) / 18, 0.06), K.puff((f - 840) / 18), [2.45, 1.0, 19.7], 1.3, 500, 500));
  }
  if (s === "H" || s === "I") {
    out.push(dogA("dH", [S0 + sx(f) + 16, 3.25, 3.4], { mode: "sit", expr: "happy", tags: 34, jacket: true, phase: q((f / 25) % 1, 0.1), blink: blinkAt(f, 6) }, 1.0, { blob: false }));
    if (f >= 1033) { const n = f < 1072 ? Math.max(1, Math.round(129 * ramp(f, 1036, 1072, (t) => 1 - Math.pow(1 - t, 2)))) : 129; out.push(fx("cal", "c" + n, K.calendar(n), [S0 + sx(f) + 15.0, 3.25, 2.6], 1.1, 400, 460, { shadow: true })); }
  }
  if (s === "K") {
    out.push(fx("stK", "st", K.stamp(), [H0 + 1.6, 0.1, -3.2], 2.6 * ramp(f, 1108, 1124, back), 600, 760, { shadow: true }));
    out.push(dogA("dK", [H0 + 2.5, 0, -1.6], { mode: "sit", expr: "proud", tags: 34, jacket: true, blink: blinkAt(f, 7), phase: q((f / 25) % 1, 0.1) }, 1.0));
  }
  if (s === "L") {
    out.push(fx("env", "e", K.envelopeBig(), [H0 + 6.2, 0.1, 1.2], 1.4, 900, 600, { shadow: true }));
    out.push(dogA("dL", [H0 + 6.7, 0, 1.5], { mode: "sit", expr: f > 1260 ? "proud" : "happy", tags: 34, jacket: true, blink: f >= 1262 && f < 1272 ? 1 : 0, phase: q((f / 25) % 1, 0.1) }, 0.75));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6);
  if (f < 80) out.push({ text: "NO TICKET?", y: 260, size: 150, alpha: f < 70 ? 1 : 1 - (f - 70) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 164 && f < 243) out.push({ text: "NEW YORK\n1888", y: 270, size: 120, alpha: fade(164, 243) });
  if (f >= 300 && f < 376) out.push({ text: "OWNEY", y: 250, size: 130, color: "#ffe066", alpha: fade(300, 376) });
  if (f >= 500 && f < 610) out.push({ text: "ALL OVER\nAMERICA", y: 270, size: 120, alpha: fade(500, 610) });
  if (f >= 650 && f < 714) out.push({ text: "+1 TAG", y: 260, size: 120, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - ((f - 650) % 8) / 4) });
  if (f >= 720 && f < 790) out.push({ text: "TOO HEAVY!", y: 260, size: 120, color: "#ff6b5a", alpha: fade(720, 790) });
  if (f >= 846 && f < 888) out.push({ text: "A JACKET\nFOR TAGS", y: 260, size: 110, alpha: fade(846, 888) });
  if (f >= 895 && f < 970) out.push({ text: "AROUND\nTHE WORLD", y: 270, size: 120, color: "#ffe066", alpha: fade(895, 970) });
  if (f >= 976 && f < 1033) { out.push({ text: "GUESS:\nHOW MANY\nDAYS?", y: 300, size: 110, color: "#ffe066", alpha: fade(976, 1036), scale: 1 + 0.08 * Math.max(0, 1 - (f - 976) / 6) }); out.push({ text: "comment a number", y: 520, size: 60, alpha: fade(985, 1036) }); }
  if (f >= 1072 && f < 1104) out.push({ text: "129 DAYS", y: 260, size: 140, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1072) / 5) });
  if (f >= 1112 && f < 1196) out.push({ text: "2011", y: 240, size: 130, alpha: fade(1112, 1196) });
  return out;
};
