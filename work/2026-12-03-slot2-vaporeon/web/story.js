// "The Night New York Ran for Something That Isn't Real" — 1319 frames (43.96 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1319;
const S0 = 1000, B0 = 2000;
export const SHOTS = [
  { id: "A", a: 0, b: 150, light: "night", sunAt: [0, 0, -30], shadowR: 18 },
  { id: "B", a: 151, b: 282, light: "day", sunAt: [S0, 0, 2], shadowR: 12 },
  { id: "C", a: 283, b: 360, light: "day", sunAt: [S0, 0, 2], shadowR: 10 },
  { id: "D", a: 361, b: 555, light: "day", sunAt: [S0, 0, 2], shadowR: 20 },
  { id: "E", a: 556, b: 720, light: "night", sunAt: [0, 0, 2], shadowR: 14 },
  { id: "F", a: 721, b: 778, light: "night", sunAt: [1, 0, 2], shadowR: 6 },
  { id: "G", a: 779, b: 846, light: "night", sunAt: [0, 0, 0], shadowR: 16 },
  { id: "H", a: 847, b: 985, light: "night", sunAt: [0, 0, 7], shadowR: 16 },
  { id: "I", a: 986, b: 1185, light: "interior", sunAt: [B0, 0, -1.5], shadowR: 7 },
  { id: "J", a: 1186, b: 1265, light: "golden", sunAt: [0, 0, -12], shadowR: 24 },
  { id: "K", a: 1266, b: 1318, light: "interior", sunAt: [B0, 0, -1.5], shadowR: 7 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [150.5, 555.5, 985.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 729, a: 0.5 }, { f: 782, a: 0.7 }, { f: 894, a: 0.5 }, { f: 1315, a: 0.6 }];
export const worldAt = (f) => ({ door: ramp(f, 890, 904, easeOut), ldoor: f < 1266 ? 0 : ramp(f, 1276, 1288, easeOut) * (1 - ramp(f, 1309, 1315, easeIn)), dent: f < 1266 ? 0 : 1 - ramp(f, 1271, 1283, back) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.3, 1.5, -20], [0, 1.3, -12], 42, 2), C(150, [0.2, 1.45, -38.5], [0, 1.3, -30], 40, -2, ss)],
  B: [C(151, [S0 + 7.5, 1.6, 2.6], [S0, 1.35, 2.0], 38, 0), C(282, [S0 + 6.2, 1.6, 2.5], [S0 + 1.6, 1.4, 2.0], 36, 1, ss)],
  C: [C(283, [S0 + 5.4, 1.55, 2.0], [S0 + 3.0, 1.5, 2.0], 34, 0), C(360, [S0 + 5.25, 1.55, 2.0], [S0 + 3.0, 1.5, 2.0], 33, 1)],
  D: [C(361, [S0 + 10, 3.2, 2.6], [S0 - 4, 1.3, 2.0], 42, 0), C(555, [S0 + 8.5, 2.7, 2.5], [S0 - 4, 1.4, 2.0], 40, -1, ss)],
  E: [C(556, [0, 2.8, -6.0], [0, 1.3, 4], 44, 0), C(720, [0, 2.3, -3.6], [0, 1.3, 4], 42, 1, ss)],
  F: [C(721, [1.3, 1.72, 5.3], [1.2, 1.6, 2.5], 40, 0), C(778, [1.28, 1.7, 4.8], [1.2, 1.62, 2.5], 38, -3, easeOut)],
  G: [C(779, [4.5, 3.2, 8.0], [0, 1.0, -0.5], 46, 2, easeOut), C(846, [3.0, 2.6, 5.8], [-0.5, 1.0, -4], 44, -2, ss)],
  H: [C(847, [-1.0, 1.85, -2.2], [-2.0, 1.25, 7.5], 52, 0), C(985, [-1.8, 1.8, -1.6], [-2.3, 1.2, 7.5], 50, 2, ss)],
  I: [C(986, [B0 - 0.2, 1.55, 2.6], [B0 - 0.2, 1.45, -2.4], 42, 0), C(1185, [B0 - 0.1, 1.5, 1.6], [B0 - 0.1, 1.5, -2.4], 40, 1, ss)],
  J: [C(1186, [3, 7.5, 8], [0, 1.0, -14], 46, 0), C(1265, [2, 5.5, 4], [0, 1.0, -16], 44, -1, ss)],
  K: [C(1266, [B0 + 0.6, 1.6, 3.0], [B0 + 0.6, 1.2, -2.4], 46, 0), C(1300, [B0 + 0.7, 1.55, 2.8], [B0 + 1.1, 1.15, -2.6], 48, 1, ss), C(1318, [B0 + 0.6, 1.45, 2.4], [B0 + 0.4, 0.95, -2.5], 50, -3, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 7, 6]], B: [[151, 7, 8], [282, 4.5, 10]], C: [[283, 2.35, 10]], D: [[361, 12, 0]], E: [[556, 12, 0]], F: [[721, 2.8, 12], [778, 2.3, 12]],
  G: [[779, 12, 0]], H: [[847, 9, 3]], I: [[986, 4.4, 8], [1185, 3.6, 10]], J: [[1186, 18, 0]], K: [[1266, 5.0, 8], [1318, 4.9, 9]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const ph = (g = 0) => ({ armR: "hold", heldR: K.phoneHeld(g), kx: "ph" + q(g, 0.25) });
const npc = (i, pos, f, opt = {}) => person("c" + i, K.CROWD[i % K.CROWD.length], pos, { seed: 5 + i * 7, blink: blinkAt(f, 5 + i * 7), tilt: br(f, i), ...ph(opt.glow ?? 0), ...opt });
const teen = (id, pos, f, opt = {}) => person(id, K.TEEN, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
// runner: march mode at sprint cadence, phone in the right hand
const runner = (i, pos, f, opt = {}) => { const w = walk(f, 0, 1, 2.8); return npc(i, pos, f, { mode: "march", phase: (w.phase + i * 0.37) % 1, expr: i % 3 === 0 ? "grin" : i % 3 === 1 ? "laugh" : "shock", armL: "out", blink: 0, glow: 0.6, ...opt }); };
const sw = (i) => ((i * 0.6180339) % 1);

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { // crowd sprinting toward the backing camera down the dark park path
    const camZ = lerp(-20, -38.5, ss(f / 150)), z0 = camZ + 5.6 - 0.4 * Math.sin(f * 0.04);
    const lay = [[0, 0], [-1.1, -1.6], [1.2, -1.9], [-0.4, -3.6], [1.6, -4.2], [-1.7, -4.8], [0.6, -6.2], [-1.0, -7.4], [1.9, -7.9]];
    lay.forEach(([x, dz], i) => out.push(runner(i, [x, 0.12, z0 - dz + 0.25 * Math.sin(f * 0.05 + i)], f, i === 0 ? { expr: "grin", look: 0 } : {})));
  }
  if (s === "B" || s === "C") {
    const t = clamp((f - 151) / 71), moving = f < 222, w = walk(f, 151, 1.1, 1.9);
    const x = lerp(S0 - 1.2, S0 + 1.6, t);
    const lifted = f >= 214;
    out.push(teen("tB", [x, 0.14, 2.0], f, { mode: moving ? "stroll" : "stand", phase: w.phase, expr: f < 218 ? "smile" : "grin", look: 0.25,
      ...(lifted ? ph(f >= 296 ? 1 : 0.3) : { armR: undefined }), armL: moving ? undefined : "hip" }));
    if (s === "C") {
      const pop = ramp(f, 294, 304, back), ring = clamp((f - 296) / 26) % 1;
      out.push(fx("mapph", "m" + q(pop, 0.05) + "_" + q(ring, 0.05), K.mapPhone(f >= 294 ? pop : 0, f >= 296 && f < 322 ? ring : 0), [S0 + 3.0, 0.9, 2.0], 1.28, 600, 1100));
    }
  }
  if (s === "D") {
    const walkers = [[S0 + 2, 1.4, 1], [S0 - 1, 3.0, -1], [S0 - 4, 1.0, 1], [S0 - 7, 3.4, -1], [S0 - 10, 1.8, 1], [S0 - 13, 2.8, -1], [S0 - 16, 1.2, 1], [S0 + 0.5, 4.2, -1]];
    walkers.forEach(([x0, z, d], i) => { const w = walk(f, 361, 0.6, 1.8); out.push(npc(i, [x0 + d * w.dist, 0.14, z], f, { mode: "stroll", phase: (w.phase + sw(i)) % 1, expr: i % 2 ? "smile" : "smile_closed", look: 0.5, glow: 0.2 })); });
    if (f >= 490) {
      const pt = ramp(f, 492, 504, back);
      out.push(fx("tro", "tro", K.trophy(), [S0 - 1, 0.6 + 0.08 * Math.sin(f * 0.12), 2.2], 1.4 * pt, 400, 500));
      if (f < 520) out.push(fx("bst", "bs" + q((f - 492) / 26, 0.05), K.burst(clamp((f - 492) / 26)), [S0 - 1, 0.3, 2.1], 2.2, 600, 600));
    }
  }
  if (s === "E" || s === "F" || s === "G") {
    const spots = [[1.2, 2.5], [-1.4, 1.6], [2.8, 3.4], [-3.0, 3.0], [0.0, 4.0], [-2.2, 4.4], [3.6, 1.8], [-4.4, 1.8], [4.6, 4.2], [1.6, 4.6], [-0.8, 2.6], [-5.4, 3.6]];
    if (s === "E") spots.forEach(([x, z], i) => out.push(npc(i, [x, 0.14, z], f, { expr: i % 3 ? "neutral" : "smile_closed", look: 0.5, glow: 0.5, headTilt: i % 2 ? 4 : -3 })));
    if (s === "F") {
      const g = ramp(f, 726, 734, easeOut);
      [[-1.4, 1.6], [3.6, 1.8], [-0.8, 2.0]].forEach(([x, z], i) => out.push(npc(i + 1, [x, 0.14, z], f, { look: 0.5, glow: 0.4 })));
      out.push(npc(0, [1.2, 0.14, 2.5], f, { expr: f < 729 ? "neutral" : f < 745 ? "shock" : "grin", look: f < 729 ? 0.5 : 0, glow: 0.4 + 0.6 * g }));
      if (f >= 730) out.push(fx("spk", "spk", K.sparkle(), [0.55, 1.85 + 0.05 * Math.sin(f * 0.3), 2.6], 0.45 * ramp(f, 730, 740, back), 400, 400, { roll: 0.3 * Math.sin(f * 0.2) }));
    }
    if (s === "G") {
      spots.forEach(([x, z], i) => {
        const t0 = 781 + (i % 4) * 3, t = Math.max(0, (f - t0) / 30) * 4.6, gx = x * 0.25;
        const d1 = Math.hypot(gx - x, -1 - z), u = Math.min(t, d1);
        const px = lerp(x, gx, u / d1), pz = lerp(z, -1, u / d1) - Math.max(0, t - d1);
        out.push(f < t0 ? npc(i, [x, 0.14, z], f, { expr: "shock", look: 0, glow: 0.7 }) : runner(i, [px, 0.14, pz], f));
      });
    }
  }
  if (s === "H") {
    const cross = [[-4.8, 832], [0.6, 838], [-5.3, 846], [1.1, 852], [-4.6, 860], [0.4, 868]];
    cross.forEach(([x, t0], i) => { if (f < t0) return; const z = 13.5 - (f - t0) / 30 * 4.4; if (z > 0.6) out.push(runner(i + 2, [x + 0.3 * Math.sin(i), 0.14, z], f)); });
    // driver jumps out of the hero car (car centre x=-2, z=7.5; door on the park side)
    if (f >= 898) { const t = (f - 898) / 30, z = 6.3 - t * 3.2, x = -2.3 + t * 1.0; if (z > 0.8) out.push(person("drv", K.DRIVER, [x, z < 5 ? 0.14 : 0.02, z], { seed: 41, mode: "march", phase: walk(f, 898, 1, 2.8).phase, expr: "grin", armL: "out", ...ph(0.7), tilt: 0 })); }
    // engine running: exhaust puffs from the back of the hero car
    for (let k = 0; k < 6; k++) { const t = ((f - 847 + k * 9) % 54) / 54; out.push(fx("ex" + k, "ex" + q(t, 0.05), K.puff(t), [-4.2 + t * 0.9, 0.35 + t * 0.6, 7.4 - t * 0.6], 0.35 + t * 0.6, 600, 600)); }
  }
  if (s === "I") {
    out.push(teen("tI", [B0, 0.6, -2.05], f, { mode: "sit", expr: f < 1110 ? "smile_closed" : "smile", look: 0.5, headTilt: 3, ...ph(0.3), kx: "ph" }));
    const y = 2016 + Math.min(9, Math.floor(clamp((f - 1113) / 45) * 10)), fl = ((f - 1113) / 45 * 10) % 1;
    out.push(fx("cal", "y" + y + q(f > 1113 && y < 2025 ? fl : 0, 0.25), K.yearCard(y, f > 1113 && y < 2025 ? q(fl, 0.25) : 0), [B0 + 0.75, 1.2, -2.98], 0.6, 500, 500, { rotY: 0 }));
  }
  if (s === "J") {
    const ppl = [[-0.8, -4], [1.0, -6.5], [-1.3, -9], [0.6, -11.5], [-0.4, -14], [1.4, -16.5], [-1.0, -19], [0.2, -22], [3.5, -8], [-4, -12], [5, -15]];
    ppl.forEach(([x, z], i) => { const w = walk(f, 1186, 0.8, 1.7); out.push(npc(i, [x, 0.12, z - w.dist * (i % 2 ? 1 : -1)], f, { mode: "stroll", phase: (w.phase + sw(i)) % 1, expr: "smile", look: 0.5, glow: 0.2 })); });
  }
  if (s === "K") {
    const up = f >= 1270, w = walk(f, 1272, 2.6, 2.6);
    if (!up) out.push(teen("tK", [B0, 0.6, -2.05], f, { mode: "sit", expr: "shock", look: 0, ...ph(1), kx: "ph" }));
    else {
      const d = Math.min(w.dist, 4.4), x = lerp(B0 + 0.1, B0 + 2.75, clamp(d / 2.6)), z = d < 2.6 ? lerp(-1.6, -2.4, d / 2.6) : -2.4 - (d - 2.6);
      if (z > -3.0) out.push(teen("tK2", [x, 0, z], f, { mode: f < 1272 ? "stand" : "march", phase: w.phase, expr: "grin", armL: "out", ...ph(1) }));
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6);
  if (f < 70) out.push({ text: "RUN FOR\nNOTHING?", y: 250, size: 150, alpha: f < 60 ? 1 : 1 - (f - 60) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 158 && f < 212) out.push({ text: "JULY 2016", y: 260, size: 130, alpha: fade(158, 212) });
  if (f >= 220 && f < 280) out.push({ text: "POKÉMON GO", y: 260, size: 120, color: "#ffe066", alpha: fade(220, 280), scale: 1 + 0.15 * Math.max(0, 1 - (f - 220) / 5) });
  if (f >= 366 && f < 486) {
    const n = Math.round(130 * ss(clamp((f - 401) / 66))); const txtN = n === 0 ? "0" : n + ",000,000";
    out.push({ text: "FIRST MONTH", y: 210, size: 80, alpha: fade(366, 486) });
    out.push({ text: txtN, y: 330, size: 130, color: "#ffe066", alpha: fade(366, 486), scale: f >= 467 && f < 475 ? 1.08 : 1 });
    if (f >= 401) out.push({ text: "DOWNLOADS", y: 450, size: 80, alpha: fade(401, 486) });
  }
  if (f >= 492 && f < 552) out.push({ text: "WORLD\nRECORD", y: 260, size: 140, color: "#ffe066", alpha: fade(492, 552), scale: 1 + 0.2 * Math.max(0, 1 - (f - 492) / 5) });
  if (f >= 566 && f < 626) out.push({ text: "NEW YORK\n11 PM", y: 260, size: 120, alpha: fade(566, 626) });
  if (f >= 634 && f < 712) out.push({ text: "HUNDREDS\nOF PLAYERS", y: 260, size: 110, alpha: fade(634, 712) });
  if (f >= 730 && f < 776) out.push({ text: "A RARE ONE!", y: 230, size: 110, color: "#bff4ff", alpha: fade(730, 776), scale: 1 + 0.2 * Math.max(0, 1 - (f - 730) / 5) });
  if (f >= 782 && f < 842) out.push({ text: "RUN!!!", y: 250, size: 170, color: "#ffe066", alpha: fade(782, 842), scale: 1 + 0.25 * Math.max(0, 1 - (f - 782) / 5) });
  if (f >= 898 && f < 980) out.push({ text: "ENGINE STILL\nRUNNING", y: 250, size: 100, alpha: fade(898, 980) });
  if (f >= 990 && f < 1108) { out.push({ text: "GUESS:\nHOW MANY STILL\nPLAY WEEKLY?", y: 290, size: 96, color: "#ffe066", alpha: fade(990, 1108), scale: 1 + 0.08 * Math.max(0, 1 - (f - 990) / 6) }); out.push({ text: "comment a number", y: 500, size: 60, alpha: fade(998, 1108) }); }
  if (f >= 1115 && f < 1180) out.push({ text: "9 YEARS\nLATER", y: 250, size: 130, alpha: fade(1115, 1180) });
  if (f >= 1188 && f < 1262) out.push({ text: "20,000,000\nEVERY WEEK", y: 260, size: 120, color: "#ffe066", alpha: fade(1188, 1262), scale: 1 + 0.2 * Math.max(0, 1 - (f - 1188) / 5) });
  return out;
};
