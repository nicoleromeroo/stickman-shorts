// "The Smell That Built London's Sewers" — 1540 frames (51.3 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1540;
const SAL = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 190, light: "day", sunAt: [0, 0, -82], shadowR: 12 },
  { id: "B", a: 191, b: 329, light: "day", sunAt: [0, 0, -60], shadowR: 90 },
  { id: "C", a: 330, b: 546, light: "day", sunAt: [-6, 0, -8], shadowR: 16 },
  { id: "D", a: 547, b: 674, light: "day", sunAt: [398, 0, 195], shadowR: 14 },
  { id: "E", a: 675, b: 828, light: "day", sunAt: [400, 0, 195], shadowR: 14 },
  { id: "F1", a: 829, b: 914, light: "day", sunAt: [0, 0, -70], shadowR: 60 },
  { id: "F2", a: 915, b: 1075, light: "interior", sunAt: [SAL - 4, 0, 0], shadowR: 12 },
  { id: "G1", a: 1076, b: 1121, light: "interior", sunAt: [SAL, 0, -2], shadowR: 10 },
  { id: "G2", a: 1122, b: 1240, light: "interior", sunAt: [-400, 0, -20], shadowR: 30 },
  { id: "H", a: 1241, b: 1438, light: "golden", sunAt: [0, 0, -82], shadowR: 30 },
  { id: "I", a: 1439, b: 1539, light: "golden", sunAt: [0, 0, -82], shadowR: 10 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [190.5, 914.5, 1121.5, 1240.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
export const BEAT = { cook: 470, stink: 600, listened: 750, curtains: 960, nowork: 1041, approve: 1098, tunnel: 1122, windows: 1405 };
const KICKS = [{ f: BEAT.approve, a: 1.0 }, { f: BEAT.nowork + 2, a: 0.6 }, { f: BEAT.windows, a: 0.7 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.5, 3.15, -78.4], [0, 3.0, -82.5], 34), C(190, [0.4, 3.12, -79.0], [0, 3.0, -82.5], 32, 2)],
  B: [C(191, [40, 16, 14], [0, 16, -100], 46), C(329, [-14, 9, -12], [0, 14, -100], 44, -2)],
  C: [C(330, [-2, 3.2, -24], [-6, 0.8, -5], 44), C(460, [-4.5, 2.6, -19], [-6, 0.6, -6.5], 40), C(546, [-5, 3.0, -17], [-6, 0.3, -9], 42, 3, ss)],
  D: [C(547, [400.4, 1.85, 202.6], [397.8, 1.5, 194.4], 40), C(674, [400.0, 1.8, 201.6], [397.8, 1.5, 194.4], 37, 2)],
  E: [C(675, [401.8, 1.85, 202.8], [400.4, 1.7, 194.8], 40), C(828, [401.6, 1.8, 202], [400.4, 1.7, 194.8], 37, -2)],
  F1: [C(829, [12, 2.2, -30], [0, 9, -100], 44), C(914, [4, 7, -60], [0, 12, -100], 46, 2)],
  F2: [C(915, [SAL + 1.8, 2.0, 7.2], [SAL - 1.4, 1.8, 0.0], 38), C(1075, [SAL + 1.4, 2.0, 6.2], [SAL - 1.4, 1.85, 0.0], 35, 2)],
  G1: [C(1076, [SAL + 0.8, 2.0, 2.6], [SAL, 2.0, -3.2], 38), C(1121, [SAL + 0.6, 2.0, 1.9], [SAL, 2.05, -3.2], 35, -3, easeOut)],
  G2: [C(1122, [-400, 2.3, 8], [-400, 1.9, -30], 46), C(1240, [-400.3, 2.1, -6], [-400, 1.8, -30], 44, 2)],
  H: [C(1241, [10, 6, -46], [0, 6, -88], 44), C(1340, [3, 3.8, -70], [0, 3.2, -84], 40, 0, ss), C(1438, [0.6, 3.2, -78.6], [0, 3.0, -82.5], 34, 3, ss)],
  I: [C(1439, [0.5, 3.15, -78.4], [0, 3.0, -82.5], 34), C(1539, [0.4, 3.12, -79.0], [0, 3.0, -82.5], 32, 2)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.9, 10]], B: [[191, 100, 0]], C: [[330, 12, 3], [546, 12, 0]], D: [[547, 6, 7]], E: [[675, 6, 7]], F1: [[829, 60, 0]], F2: [[915, 6.5, 6]], G1: [[1076, 5.6, 9]],
  G2: [[1122, 15, 4]], H: [[1241, 40, 0], [1340, 12, 3], [1438, 4.2, 10]], I: [[1439, 3.9, 11]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };
export const worldAt = () => ({});

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const clouds = (out, f, n, cx, cy, cz, spread, seed, size = 1.4) => {
  for (let i = 0; i < n; i++) { const life = ((f + i * 37 + seed * 11) % 120) / 120; const a = i * 2.4 + seed;
    out.push(fx("st" + seed + "_" + i, "s" + (i % 3) + q(life, 0.1), K.stink(life, i), [cx + Math.cos(a) * spread + life * 0.8, cy + life * 1.2 + (i % 3) * 0.4, cz + Math.sin(a) * spread * 0.5], size * (0.8 + 0.4 * life), 540, 340)); }
};

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "I" || s === "H") {
    const late = s === "H" && f > BEAT.windows - 4;
    out.push(person("lm", K.LAWMAKER(1), [0, 1.6, -82.5], { k: 1.6, expr: s === "H" ? (late ? "shock" : "neutral") : "pained", armR: s === "H" && !late ? undefined : "face", blush: s === "H" ? 0 : 0.2, seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3) + (s !== "H" ? 3 * Math.sin(f * 0.2) : 0) }));
    out.push(person("lm2", K.LAWMAKER(2), [2.4, 1.6, -84.6], { expr: "pained", armR: "face", seed: 5, blink: blinkAt(f, 5) }));
    clouds(out, f, s === "H" ? 3 : 3, 0.3, 1.8, -85.6, 1.8, 1, 1.0);
  }
  if (s === "C") {
    for (const [i, x] of [-20, -6, 8, 22].entries()) out.push(fx("sl" + i, "sl" + q(0.8 + 0.2 * Math.sin(f * 0.3 + i), 0.1), K.sludge(0.8 + 0.2 * Math.sin(f * 0.3 + i)), [x, 0.95, -6.7], 1.1, 200, 420, { roll: Math.PI }));
    if (f > BEAT.cook - 10) for (let i = 0; i < 8; i++) { const life = ((f - BEAT.cook + i * 9) % 40) / 40; out.push(fx("bb" + i, "b" + q(life, 0.1), K.bubble(life), [-9 + (i * 2.3) % 8, 0.15, -10 - (i * 1.7) % 6], 0.5 + life * 0.4, 200, 200)); }
    if (f > BEAT.cook + 20) clouds(out, f, 3, -6, 0.6, -12, 2.5, 2, 2.0);
  }
  if (s === "D") {
    out.push(person("ld1", K.LONDONER(0), [399.5, 0, 196.4], { expr: "pained", armR: "face", seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) }));
    out.push(person("ld2", K.LONDONER(1), [396.3, 0, 191.6], { expr: "pained", armL: "face", seed: 8, blink: blinkAt(f, 8) }));
    out.push(person("ld3", K.LONDONER(2), [399.6, 0, 189], { expr: "dazed", armR: "face", seed: 9, blink: blinkAt(f, 9) }));
    clouds(out, f, 4, 398.0, 1.0, 190.5, 2.2, 3, 1.4);
  }
  if (s === "E") {
    const ignore = f >= BEAT.listened - 4;
    out.push(person("sci", K.outfit("#2e3a40", { hat: "hair", hair: "#d8d8d8", moustache: "#d8d8d8", skin: "#ffe2c2" }), [400.6, 0, 195.8], { expr: ignore ? "nervous" : "stern", armR: "raise", heldR: K.warning(), kx: "w", seed: 11, blink: blinkAt(f, 11), tilt: br(f, 11) }));
    out.push(person("off1", K.LAWMAKER(0), [399.3, 0, 193.4], { expr: ignore ? "whistle" : "neutral", facing: ignore ? -1 : 1, look: ignore ? -1 : 1, seed: 12, blink: blinkAt(f, 12) }));
    out.push(person("off2", K.LAWMAKER(3), [401.9, 0, 192.4], { expr: ignore ? "smile_closed" : "neutral", facing: ignore ? 1 : -1, seed: 13, blink: blinkAt(f, 13), armR: ignore ? "hip" : undefined }));
  }
  if (s === "F1") clouds(out, f, 5, 0, 4, -76, 18, 4, 5);
  if (s === "F2") {
    const fail = f >= BEAT.nowork - 2;
    out.push(person("dunk", K.LAWMAKER(0), [SAL - 1.6, 0, 1.6], { expr: fail ? "dazed" : "stern", armR: fail ? "face" : "hold", heldR: fail ? null : K.bucket(), kx: fail ? "" : "bk", seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14) }));
    out.push(person("dunk2", K.LAWMAKER(2), [SAL - 0.6, 0, -1.6], { expr: fail ? "pained" : "nervous", armR: "face", seed: 15, blink: blinkAt(f, 15) }));
    out.push(person("dunk3", K.LAWMAKER(3), [SAL - 2.0, 0, -4.4], { expr: fail ? "dazed" : "neutral", armL: fail ? "face" : undefined, seed: 16, blink: blinkAt(f, 16) }));
    if (fail) clouds(out, f, 4, SAL - 2.6, 2.6, -2.0, 1.4, 5, 1.3);
  }
  if (s === "G1") {
    const t = clamp((f - BEAT.approve + 4) / 6);
    out.push(person("speaker", K.LAWMAKER(1), [SAL, 0, -3.2], { k: 1.5, expr: f > BEAT.approve ? "grin" : "stern", armR: "raise", heldR: K.scroll(f >= BEAT.approve - 4 ? t : 0), kx: "s" + q(t, 0.17), seed: 17, blink: blinkAt(f, 17) }));
    for (let i = 0; i < 2; i++) out.push(person("ch" + i, K.LAWMAKER(i + 2), [SAL + (i ? 1.4 : -1.4), 0, -5.2], { expr: f > BEAT.approve ? "laugh" : "nervous", armR: f > BEAT.approve ? "up" : undefined, seed: 18 + i, blink: blinkAt(f, 18 + i) }));
  }
  if (s === "G2") for (let i = 0; i < 4; i++) {
    const dig = Math.sin(f * 0.25 + i * 1.3) > 0;
    out.push(person("wk" + i, K.WORKER(i), [-400 + (i % 2 ? 1.4 : -1.4), 0.15, -14 - i * 6], { expr: i % 2 ? "grin" : "stern", armR: dig ? "hold" : "raise", heldR: K.shovel(), kx: dig ? "d" : "u", seed: 20 + i, blink: blinkAt(f, 20 + i), tilt: dig ? 6 : -2 }));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "SAVED BY\nA SMELL?", y: 260, size: 120, alpha: f < 65 ? 1 : 1 - (f - 65) / 10 });
  if (f >= 1439) out.push({ text: "COULD YOU LAST\nONE DAY?\nYES OR NO", y: 290, size: 88, color: "#ffe066", alpha: Math.min(1, (f - 1439) / 8) });
  return out;
};
