// "The War That Saved the Leaning Tower" — 1172 frames (39.1 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1172;
const CX = 1000, D2R = Math.PI / 180, LEAN = 4 * D2R;
export const SHOTS = [
  { id: "A", a: 0, b: 163, light: "day", sunAt: [3, 0, 4], shadowR: 30 },
  { id: "B", a: 164, b: 353, light: "day", sunAt: [0, 0, 4], shadowR: 30 },
  { id: "C", a: 354, b: 443, light: "interior", sunAt: [CX, 0, 0], shadowR: 25 },
  { id: "D", a: 444, b: 542, light: "day", sunAt: [0, 0, 6], shadowR: 30 },
  { id: "E", a: 543, b: 653, light: "day", sunAt: [0, 0, 12], shadowR: 20 },
  { id: "F", a: 654, b: 716, light: "day", sunAt: [0, 0, 4], shadowR: 25 },
  { id: "G", a: 717, b: 789, light: "autumn", sunAt: [0, 0, 0], shadowR: 30 },
  { id: "H", a: 790, b: 932, light: "interior", sunAt: [CX, 0, 0], shadowR: 25 },
  { id: "I", a: 933, b: 980, light: "day", sunAt: [9, 0, 14], shadowR: 12 },
  { id: "J", a: 981, b: 1083, light: "day", sunAt: [15, 0, 0], shadowR: 50 },
  { id: "K", a: 1084, b: 1171, light: "golden", sunAt: [6, 0, 10], shadowR: 35 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [163.5, 716.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 590, a: 0.7 }, { f: 1046, a: 1.4 }, { f: 1056, a: 0.6 }];

export const worldAt = (f) => {
  const s = shotAt(f).id;
  if (s === "B") return { floors: lerp(0.35, 1, ramp(f, 270, 340)), lean: 0, sfloors: 1 };
  if (s === "C") return { floors: 1, sfloors: 1, sink: lerp(0, 0.6, ramp(f, 380, 440)), squeeze: 1 };
  if (s === "D") return { floors: lerp(1, 3, ramp(f, 444, 476)), lean: LEAN * 0.9 * ramp(f, 474, 520, easeOut) };
  if (s === "E" || s === "F") return { floors: 3, lean: LEAN * 0.9 };
  if (s === "G") return { floors: 3, lean: LEAN * 0.9 };
  if (s === "H") return { floors: 3, sfloors: 3, sink: 0.6, slean: 3 * D2R, squeeze: lerp(1, 0.86, ramp(f, 822, 905)) };
  if (s === "J") { const t = ramp(f, 995, 1046, easeIn); return { floors: 8, lean: lerp(LEAN, 88 * D2R, t) - (f > 1046 ? 2 * D2R * Math.sin((f - 1046) * 0.6) * Math.exp(-(f - 1046) / 6) : 0) }; }
  return { floors: 8, lean: LEAN };
};

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [7.2, 1.75, 8.4], [4.75, 1.8, 2.6], 42), C(55, [7.4, 1.8, 9.0], [4.75, 1.9, 2.6], 42), C(163, [16, 1.6, 30], [3, 17, 0], 46, 2, ss, [[12, 1.7, 18]])],
  B: [C(164, [-24, 7, 40], [-2, 3, 0], 42), C(353, [-17, 5.5, 31], [-1, 3.5, 0], 41, 1)],
  C: [C(354, [CX - 2, 0.5, 30], [CX, -1.5, 0], 40), C(443, [CX - 1, 0.5, 27], [CX, -1.5, 0], 39, -1)],
  D: [C(444, [5, 1.8, 24], [1.5, 2.3, 14.5], 40), C(474, [5, 1.8, 24], [1.5, 2.6, 14.5], 40), C(542, [7, 1.5, 30], [1, 8.5, 0], 46, 3)],
  E: [C(543, [6.5, 1.9, 21], [0, 2.2, 10], 42), C(653, [5.5, 2.0, 19], [-3, 2.4, 6], 42, -1)],
  F: [C(654, [3.4, 0.9, 13.5], [2.2, 0.3, 10.5], 40), C(716, [3.2, 1.2, 14.5], [1.5, 4, 0], 44, 1)],
  G: [C(717, [30, 8, 24], [0, 7, 0], 44), C(789, [-10, 9, 36], [0, 7, 0], 44, 0, ss, [[14, 9, 36]])],
  H: [C(790, [CX + 2, 0.5, 34], [CX, -2, 0], 40), C(932, [CX + 1, 0.3, 31], [CX, -2.5, 0], 39, 1)],
  I: [C(933, [10.6, 1.8, 18.6], [8.6, 1.9, 13.8], 40), C(980, [10.4, 1.8, 18], [8.6, 1.95, 13.8], 38)],
  J: [C(981, [14, 10, 82], [12, 15, 0], 46), C(1083, [16, 7, 74], [18, 9, 0], 46, -3)],
  K: [C(1084, [19, 1.6, 44], [5, 12, 0], 46), C(1171, [17, 1.7, 40], [4, 15, 0], 44, -4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 6.3, 11], [60, 6.9, 10], [120, 30, 0]], B: [[164, 40, 0]], C: [[354, 26, 0]], D: [[444, 10, 8], [500, 20, 0]], E: [[543, 11, 8]], F: [[654, 3.3, 10], [690, 12, 3]],
  G: [[717, 40, 0]], H: [[790, 28, 0]], I: [[933, 5.2, 11]], J: [[981, 80, 0]], K: [[1084, 40, 0]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const strain = Math.floor(f / 10) % 2;
    out.push(person("hero", K.MASON(0), [4.75, 0, 2.6], { k: 1.5, expr: f < 100 ? "pained" : "nervous", armL: "up", armR: "up", tilt: strain ? 2 : -1, seed: 2, blink: blinkAt(f, 2) }));
  }
  if (s === "B") {
    for (let i = 0; i < 4; i++) { const w = walk(f, 164 - i * 20, 1.0, 1.8), x = -12 + ((w.dist + i * 4) % 14), z = 7 + i * 1.6;
      out.push(person("m" + i, K.MASON(i), [x, 0, z], { mode: "stroll", phase: w.phase, facing: 1, look: 1, expr: i % 2 ? "whistle" : "smile", armR: "hold", heldR: K.block, kx: "b", seed: 10 + i, blink: blinkAt(f, 10 + i) })); }
    out.push(person("boss", K.MASON(1), [-3, 0, 12], { expr: "grin", armR: "out", seed: 20, blink: blinkAt(f, 20), tilt: br(f, 20) }));
  }
  if (s === "D") {
    const sh = f >= 488;
    [[0, 0.2, 15.6], [1, 2.0, 14.2], [2, -1.6, 13.2]].forEach(([v, x, z]) => out.push(person("d" + v, K.MASON(v), [x, 0, z], { expr: sh ? (v === 1 ? "shock" : "nervous") : "smile", armR: sh && v !== 2 ? "face" : v === 2 ? "hold" : undefined, heldR: v === 2 ? K.block : null, kx: v === 2 ? "b" : "", look: -0.5, seed: 30 + v, blink: blinkAt(f, 30 + v), tilt: br(f, 30 + v) })));
  }
  if (s === "E") {
    for (let i = 0; i < 4; i++) { const w = walk(f, 543, 1.5, 2.2), t = w.dist - i * 1.8; const x = 2.5 - t * 0.9, z = 12.5 - t * 0.45;
      out.push(person("s" + i, K.SOLDIER(i), [x, 0, z], { mode: "stroll", phase: (w.phase + i * 0.25) % 1, facing: -1, look: -1, expr: "stern", armR: "hold", heldR: i % 2 ? null : K.flag, kx: "f", seed: 40 + i, blink: blinkAt(f, 40 + i) })); }
    const go = f >= 590;
    [[0, -0.5, 13.5], [1, 1.2, 11.5]].forEach(([v, x, z]) => { const w = walk(f, 600 + v * 8, 1.4, 2.2), d = go ? w.dist : 0;
      out.push(person("e" + v, K.MASON(v), [x - d * 0.9, 0, z - d * 0.45], { mode: go && f >= 600 ? "stroll" : "stand", phase: w.phase, facing: go ? -1 : 0, look: go ? -1 : 0.5, expr: go ? "stern" : "shock", armR: f < 590 ? "hold" : undefined, heldR: f < 590 ? (p, hx, hy) => { p.poly([[hx - 50, hy - 40], [hx + 50, hy - 40], [hx + 50, hy - 5], [hx - 50, hy - 5]], "#8a8a92", 5); p.poly([[hx - 8, hy - 5], [hx + 8, hy - 5], [hx + 8, hy + 130], [hx - 8, hy + 130]], "#8a5a34", 5); } : null, kx: f < 590 ? "h" : "", seed: 50 + v, blink: blinkAt(f, 50 + v) })); });
    if (f >= 590) { const t = clamp((f - 590) / 10); out.push(fx("hm0", "h", K.hammer(), [-0.4, 0.09 + 0.7 * (1 - t), 13.4], 0.55, 200, 340, { flat: t >= 1 })); }
    if (f >= 590 && f < 606) out.push(fx("pE", "p" + q((f - 590) / 16, 0.08), K.puff((f - 590) / 16), [-0.4, 0.1, 13.5], 0.9, 500, 500));
  }
  if (s === "F") out.push(fx("hm1", "h", K.hammer(), [2.2, 0.09, 10.5], 0.55, 200, 340, { flat: true, rotY: 0.6 }));
  if (s === "G") for (let i = 0; i < 16; i++) { const t = (((f - 717) * 1.3 + i * 23) % 70) / 70; out.push(fx("lf" + i, "l" + (i % 3), K.leaf(i), [-8 + (i * 5.3) % 18, 14 - t * 13, 6 + (i % 4) * 2], 0.6, 100, 100, { roll: t * 6 + i })); }
  if (s === "H") for (let i = 0; i < 3; i++) { const t = ((f - 822 + i * 10) % 30) / 30; if (f >= 822) out.push(fx("ar" + i, "a" + q(t, 0.1), K.arrowDown(t), [CX - 6 + i * 6, 3.2 - t * 0.8, 1], 2.4, 200, 220)); }
  if (s === "I") out.push(person("exp", K.EXPERT, [8.6, 0, 13.8], { k: 1.5, expr: f < 960 ? "smile" : "stern", armR: "hold", heldR: K.clipboard, armL: f >= 960 ? "out" : undefined, kx: "c", seed: 60, blink: blinkAt(f, 60), tilt: br(f, 60) }));
  if (s === "J" && f >= 1046) for (let i = 0; i < 8; i++) { const t = clamp((f - 1046 - i * 2) / 26); if (t > 0 && t < 1) out.push(fx("dp" + i, "p" + q(t, 0.08), K.puff(t), [6 + i * 5, 0.3, 2 + (i % 2) * 3], 7, 500, 500)); }
  if (s === "K") {
    [[0, 13, 28, "up"], [1, 15.5, 27, "raise"], [2, 9, 22, "out"], [3, 12, 18, "up"]].forEach(([v, x, z, a]) => out.push(person("t" + v, K.TOURIST(v), [x, 0, z], { expr: v % 2 ? "laugh" : "grin", armR: a, armL: v === 0 ? "up" : undefined, look: -0.5, seed: 70 + v, blink: blinkAt(f, 70 + v), tilt: br(f, 70 + v) })));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 70) out.push({ text: "SAVED\nBY A WAR", y: 250, size: 130, alpha: f < 60 ? 1 : 1 - (f - 60) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 190 && f < 300) out.push({ text: "PISA, 1173", y: 240, size: 96, alpha: Math.min(1, (f - 190) / 8, (300 - f) / 6) });
  if (f >= 370 && f < 440) out.push({ text: "SOFT CLAY\n+ SAND", y: 250, size: 104, color: "#ffe2a0", alpha: Math.min(1, (f - 370) / 6) });
  if (f >= 450 && f < 540) out.push({ text: "3RD FLOOR", y: 230, size: 96, alpha: Math.min(1, (f - 450) / 6) });
  if (f >= 560 && f < 650) out.push({ text: "WAR!", y: 250, size: 150, color: "#ff6b5a", scale: 1 + 0.15 * Math.max(0, 1 - (f - 560) / 6) });
  if (f >= 656) { if (f < 716) out.push({ text: "GUESS:\nHOW MANY\nYEARS?", y: 300, size: 100, color: "#ffe066", alpha: Math.min(1, (f - 656) / 6) }); }
  if (f >= 717 && f < 789) { const n = Math.round(100 * ramp(f, 722, 770, (t) => t)); out.push({ text: (n >= 100 ? "~100" : n) + "\nYEARS", y: 260, size: 140 }); }
  if (f >= 822 && f < 930) out.push({ text: "SOIL GETS\nFIRMER", y: 250, size: 104, alpha: Math.min(1, (f - 822) / 6) });
  if (f >= 985 && f < 1080) out.push({ text: "WITHOUT\nTHE PAUSE…", y: 250, size: 104, color: "#ffe066", alpha: Math.min(1, (f - 985) / 6) });
  return out;
};
