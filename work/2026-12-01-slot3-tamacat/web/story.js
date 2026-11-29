// "The Cat Who Saved a Railway" — 1371 frames (45.71 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1371;
const SZ = -300, SX = 1000, BY = 1.56;
export const SHOTS = [
  { id: "A", a: 0, b: 126, light: "autumn", sunAt: [1, 0, 0], shadowR: 20 },
  { id: "B", a: 127, b: 197, light: "autumn", sunAt: [2, 0, -1], shadowR: 10 },
  { id: "C", a: 198, b: 246, light: "autumn", sunAt: [-2, 0, -1], shadowR: 25 },
  { id: "D", a: 247, b: 341, light: "autumn", sunAt: [-2, 0, 1], shadowR: 20 },
  { id: "E", a: 342, b: 522, light: "day", sunAt: [1, 0, -0.5], shadowR: 12 },
  { id: "F", a: 523, b: 684, light: "day", sunAt: [2, 0, -1], shadowR: 8 },
  { id: "G", a: 685, b: 744, light: "day", sunAt: [0, 0, 2], shadowR: 25 },
  { id: "H", a: 745, b: 853, light: "day", sunAt: [2, 0, -0.5], shadowR: 12 },
  { id: "I", a: 854, b: 923, light: "day", sunAt: [2, 0, -0.5], shadowR: 12 },
  { id: "J", a: 924, b: 1057, light: "day", sunAt: [2, 0, -0.5], shadowR: 12 },
  { id: "K", a: 1058, b: 1160, light: "day", sunAt: [0, 0, SZ], shadowR: 12 },
  { id: "L", a: 1161, b: 1267, light: "day", sunAt: [0, 0, -2], shadowR: 25 },
  { id: "M", a: 1268, b: 1370, light: "golden", sunAt: [SX, 0, -1], shadowR: 15 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [341.5, 1160.5, 1267.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 856, a: 0.8 }, { f: 720, a: 0.4 }];
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let trainX = -200;
  if (s === "D") trainX = lerp(-45, 0, ramp(f, 247, 300, easeOut));
  if (s === "G") trainX = lerp(-40, -2, ramp(f, 685, 718, easeOut));
  
  return { catStation: s === "L", trainX };
};

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [4.2, 2.3, 6.6], [1.6, 1.75, -0.8], 42), C(126, [3.8, 2.2, 5.8], [1.7, 1.75, -0.8], 41)],
  B: [C(127, [2.6, 2.0, 4.2], [2, 1.9, -0.9], 40), C(197, [2.3, 1.95, 2.6], [2, 1.9, -0.9], 36, 2)],
  C: [C(198, [-5.5, 3.2, 13], [-4.5, 2.4, -1.5], 44), C(246, [-5.8, 3.0, 11.5], [-4.6, 2.5, -1.5], 43)],
  D: [C(247, [-8.0, 2.4, 1.6], [-2.2, 2.0, 0.8], 42), C(341, [-7.2, 2.3, 1.5], [-2.2, 2.0, 0.6], 41, -1)],
  E: [C(342, [1.4, 2.2, 6.8], [1.0, 1.9, -0.6], 41), C(522, [1.6, 2.1, 5.8], [1.2, 1.9, -0.6], 40)],
  F: [C(523, [2.0, 2.0, 2.4], [2.1, 1.85, -0.9], 40), C(684, [2.1, 2.0, 2.1], [2.2, 1.85, -0.9], 38, 1)],
  G: [C(685, [9, 2.6, 0.6], [-2, 2.0, 1.6], 44), C(744, [8.4, 2.5, 0.5], [-2, 2.0, 1.2], 43)],
  H: [C(745, [2.6, 2.4, 6.6], [2, 1.9, -0.8], 42), C(853, [2.5, 2.3, 6.0], [2, 1.9, -0.8], 41)],
  I: [C(854, [2.6, 2.4, 6.0], [2, 2.0, -0.8], 41, 2), C(923, [2.6, 2.4, 6.4], [2, 2.0, -0.8], 42, 2)],
  J: [C(924, [2.4, 2.0, 4.6], [2, 2.1, -0.9], 42), C(1057, [2.4, 2.1, 4.0], [2, 2.1, -0.9], 40, -1)],
  K: [C(1058, [0.4, 2.4, SZ + 6.8], [0, 2.3, SZ], 44), C(1160, [0.5, 3.2, SZ + 6.4], [0, 3.1, SZ], 43, 1)],
  L: [C(1161, [0.4, 2.6, 5.5], [0, 3.6, -2], 42), C(1267, [-2, 3.2, 15], [0, 4.2, -2], 46, -1, ss)],
  M: [C(1268, [SX, 1.7, 8], [SX, 1.8, -2], 42), C(1370, [SX, 1.5, 1.6], [SX, 1.4, -1.8], 38, -4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 7.5, 6]], B: [[127, 5.2, 10], [197, 3.5, 12]], C: [[198, 30, 0]], D: [[247, 5.8, 8]], E: [[342, 7.0, 8]], F: [[523, 3.3, 12], [684, 3.0, 12]], G: [[685, 30, 0]],
  H: [[745, 7.4, 8]], I: [[854, 7, 8]], J: [[924, 5.5, 10], [1057, 4.9, 10]], K: [[1058, 6.8, 5]], L: [[1161, 30, 0]], M: [[1268, 9.8, 6], [1370, 3.4, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const catA = (id, pos, o, h = 0.7, extra = {}) => ({ id, key: id + JSON.stringify(o), pos, h, cw: 600, ch: 600, k: 0.9, base: 0.02, blobW: 0.8, draw: K.cat(o), ...extra });
const br = (f, s) => idle(f, s).tilt;
const tailPh = (f) => q((f / 50) % 1, 0.05);

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  const onBench = (o, extra) => out.push(catA("tama", [2, BY, -0.9], { mode: "sit", phase: tailPh(f), blink: blinkAt(f, 4), ...o }, 0.7, extra));
  if (s === "A") {
    onBench({ cap: true, expr: "neutral" });
    for (let i = 0; i < 6; i++) { const t = (((f) * 1.1 + i * 31) % 90) / 90; out.push(fx("lf" + i, "l" + (i % 3), K.leaf(i), [-6 + t * 14, 1.1 + 2.5 * (1 - t) + 0.3 * Math.sin(t * 9 + i), -0.5 + (i % 3) * 0.8], 0.3, 100, 100, { roll: t * 7 + i })); }
  }
  if (s === "B") onBench({ cap: true, expr: f < 150 ? "neutral" : "proud", look: 0.3 });
  if (s === "C") onBench({ expr: "sleep" });
  if (s === "D") out.push(person("rm", K.RAILMAN, [-2.2, 1, 0.4], { expr: "pained", armL: "out", armR: "out", seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6) }));
  if (s === "E") {
    const put = f >= 468;
    onBench({ cap: put, expr: put ? "proud" : "neutral", look: put ? 0 : -0.6 });
    out.push(person("rm", K.RAILMAN, [0.4, 1, -0.4], { expr: put ? "grin" : "smile", armR: put ? "up" : "out", heldR: put ? null : K.capHeld, kx: put ? "" : "cap", look: 0.75, seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6) }));
    if (f >= 468 && f < 482) out.push(fx("bE", "b" + q((f - 468) / 14, 0.08), K.burst((f - 468) / 14), [2, BY + 0.6, -0.8], 1.0, 500, 500));
  }
  if (s === "F") {
    const food = f >= 596;
    onBench({ cap: true, expr: food ? (f > 630 ? "happy" : "shock") : "proud", eat: f > 630 && Math.floor(f / 8) % 2 === 0, look: food ? 0.5 : 0 }, { pos: [1.92, BY, -0.9] });
    if (food) { const k = ramp(f, 596, 606, back); out.push(fx("bowl", "bw", K.bowl(), [2.32, BY, -0.75], 0.2 * k, 300, 180, { base: 0, shadow: true })); }
  }
  const crowd = (cheer, pics) => {
    [[0, 0.95, 0.7], [1, 3.15, 0.8], [2, 0.55, -0.4], [3, 3.5, -0.3], [4, 0.6, 1.8], [5, 3.4, 1.9]].forEach(([v, x, z]) => {
      const pic = pics && v % 2 === 0;
      out.push(person("t" + v, K.TOURIST(v), [x, 1, z], { expr: cheer ? "laugh" : pic ? "grin" : "smile", look: x < 2 ? 0.75 : -0.75, k: 1.1, armR: cheer ? "up" : pic ? "raise" : "hold", heldR: cheer ? null : v % 3 === 0 ? K.camHeld : K.phoneHeld, kx: cheer ? "c" : "p" + (v % 3), seed: 20 + v, blink: blinkAt(f, 20 + v), tilt: br(f, 20 + v) }));
    });
  };
  if (s === "G") {
    if (f >= 718) for (let i = 0; i < 6; i++) { const w = walk(f, 718 + i * 4, 1.5, 2.0), d = Math.min(w.dist, 2.2);
      out.push(person("g" + i, K.TOURIST(i), [-4 + i * 1.3, 1, 1.9 - d], { mode: d < 2.2 ? "stroll" : "stand", phase: w.phase, expr: "grin", armR: "raise", heldR: i % 3 === 0 ? K.camHeld : K.phoneHeld, kx: "p" + (i % 3), seed: 20 + i, blink: blinkAt(f, 20 + i) })); }
  }
  if (s === "H") { onBench({ cap: true, expr: "proud" }); crowd(false, true);
    for (let i = 0; i < 3; i++) { const t = ((f - 745 + i * 13) % 26) / 26; if (t < 0.5) out.push(fx("fb" + i, "f" + q(t, 0.1), K.flashBulb(t * 2), [[0.4, 3.6, -0.6][i], 2.8, [1.2, 1.1, 0.6][i]], 0.5, 200, 200)); } }
  if (s === "I") { onBench({ cap: true, expr: "happy" }); crowd(true, false); }
  if (s === "J") {
    onBench({ cap: true, expr: "happy", look: 0.3 });
    if (f >= 940) for (let i = 0; i < 16; i++) { const t = (((f - 940) * 1.2 + i * 17) % 80) / 80; out.push(fx("y" + i, "y" + (i % 2), K.yen(i), [(i % 2 ? 0.4 + (i * 0.37) % 0.9 : 2.9 + (i * 0.37) % 0.9), 3.6 - t * 2.4, -0.6 + (i % 4) * 0.35], 0.32, 200, 120, { roll: t * 6 + i })); }
  }
  if (s === "K") {
    const t = (f - 1062) / 96, step = clamp(Math.floor(t * 3), 0, 2), sub = clamp(t * 3 - step), hopping = t > 0 && sub > 0.55 && step < 2;
    const y0 = 1.1 + step * 1.4, u = hopping ? ss((sub - 0.55) / 0.45) : 0;
    const y = y0 + 1.4 * u + (hopping ? 0.5 * Math.sin(Math.PI * u) : 0);
    out.push(catA("tamaK", [0, y, SZ], { mode: "sit", cap: true, expr: step === 2 ? "proud" : "happy", phase: tailPh(f) }, 0.8));
  }
  if (s === "L") { crowd(false, true); onBench({ cap: true, expr: "proud" }); }
  if (s === "M") {
    out.push(fx("gl", "g" + q(((f - 1268) / 60) % 1, 0.05), K.glow(((f - 1268) / 60) % 1 * 0.52), [SX, 0.6, -2.1], 2.4, 600, 600, { tint: "#ffffff" }));
    out.push(catA("tamaM", [SX, 1.0, -1.8], { mode: "sit", cap: true, expr: "happy", phase: tailPh(f) }, 0.8));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 110) out.push({ text: "ABOUT\nTO CLOSE", y: 250, size: 140, alpha: f < 100 ? 1 : 1 - (f - 100) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 130 && f < 197) out.push({ text: "A CAT\nSAVED IT", y: 250, size: 140, color: "#ffe066", scale: 1 + 0.1 * Math.max(0, 1 - (f - 130) / 6) });
  if (f >= 202 && f < 246) out.push({ text: "WAKAYAMA, JAPAN", y: 230, size: 90, alpha: Math.min(1, (f - 202) / 6) });
  if (f >= 250 && f < 288) out.push({ text: "TOO FEW\nPASSENGERS", y: 250, size: 110, alpha: Math.min(1, (f - 250) / 5) });
  if (f >= 288 && f < 341) out.push({ text: "TOO LITTLE\nMONEY", y: 250, size: 110, color: "#ff6b5a" });
  if (f >= 345 && f < 420) out.push({ text: "2007", y: 240, size: 150, alpha: Math.min(1, (f - 345) / 6) });
  if (f >= 470 && f < 522) out.push({ text: "STATIONMASTER", y: 240, size: 104, color: "#ffe066", scale: 1 + 0.1 * Math.max(0, 1 - (f - 470) / 6) });
  if (f >= 600 && f < 684) out.push({ text: "SALARY:\nCAT FOOD", y: 250, size: 120, alpha: Math.min(1, (f - 600) / 6) });
  if (f >= 750 && f < 854) out.push({ text: "GUESS:\nPASSENGERS UP\nHOW MUCH?", y: 300, size: 96, color: "#ffe066", alpha: Math.min(1, (f - 750) / 5), scale: 1 + 0.08 * Math.max(0, 1 - (f - 750) / 6) });
  if (f >= 856 && f < 923) { out.push({ text: "+17%", y: 260, size: 200, color: "#7fe07a", scale: 1 + 0.2 * Math.max(0, 1 - (f - 856) / 6) }); out.push({ text: "IN ONE MONTH", y: 420, size: 80 }); }
  if (f >= 926 && f < 945) out.push({ text: "ONE STUDY:", y: 240, size: 96 });
  if (f >= 945 && f < 1057) out.push({ text: "¥1.1 BILLION", y: 250, size: 120, color: "#ffe066", scale: 1 + 0.1 * Math.max(0, 1 - (f - 945) / 6) });
  return out;
};
