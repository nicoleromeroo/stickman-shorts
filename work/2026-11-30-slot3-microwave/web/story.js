// "The Chocolate Bar That Invented the Microwave" — 1389 frames (46.3 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1389;
const V = 1000, H = 2000, S3 = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 155, light: "interior", sunAt: [0, 0, 0], shadowR: 6 },
  { id: "B", a: 156, b: 270, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
  { id: "C", a: 271, b: 350, light: "day", sunAt: [H, 0, -4], shadowR: 20 },
  { id: "D", a: 351, b: 413, light: "interior", sunAt: [0.5, 0, -0.5], shadowR: 5 },
  { id: "E", a: 414, b: 467, light: "interior", sunAt: [0, 1.4, 0], shadowR: 3 },
  { id: "F", a: 468, b: 632, light: "interior", sunAt: [0, 0, 0], shadowR: 5 },
  { id: "G", a: 633, b: 794, light: "interior", sunAt: [0.5, 0, -0.5], shadowR: 5 },
  { id: "H", a: 795, b: 946, light: "interior", sunAt: [0.5, 0, -0.5], shadowR: 5 },
  { id: "I", a: 947, b: 1115, light: "interior", sunAt: [V, 0, 0], shadowR: 5 },
  { id: "J", a: 1116, b: 1312, light: "interior", sunAt: [S3, 0, -1], shadowR: 6 },
  { id: "K", a: 1313, b: 1388, light: "interior", sunAt: [S3 + 0.6, 0, -1.6], shadowR: 5 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [155.5, 1115.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 714, a: 1.0 }, { f: 895, a: 1.0 }, { f: 1353, a: 0.6 }];
export const worldAt = (f) => ({ radar: f * 0.03 });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const PX = [0, 0, 0];
const CAMS = {
  A: [C(0, [0.3, 1.6, 3.2], [0, 1.5, 0], 40), C(155, [0.2, 1.55, 2.6], [0, 1.45, 0], 38, 2)],
  B: [C(156, [3.5, 2.6, 7.5], [0, 1.2, -1], 44), C(270, [2.2, 2.2, 6.2], [0, 1.2, -1], 42, 1)],
  C: [C(271, [H + 10, 2, 18], [H + 2, 7, -4], 46), C(350, [H + 7, 2.2, 15], [H + 2, 7.5, -4], 44, 2)],
  D: [C(351, [1.2, 1.7, 4.6], [0.5, 1.3, -0.5], 40), C(413, [1.1, 1.65, 4.0], [0.5, 1.3, -0.5], 38)],
  E: [C(414, [0.08, 1.3, 1.25], [0.08, 1.25, 0], 38), C(467, [0.06, 1.3, 1.0], [0.08, 1.22, 0], 36, 2)],
  F: [C(468, [0.4, 1.65, 3.6], [0, 1.6, 0], 40), C(632, [0.3, 1.62, 3.0], [0, 1.6, 0], 38, -1)],
  G: [C(633, [1.6, 1.7, 4.4], [0.5, 1.35, -0.5], 42), C(794, [1.4, 1.75, 3.9], [0.5, 1.4, -0.5], 42, 2)],
  H: [C(795, [1.6, 1.7, 4.4], [0.5, 1.35, -0.5], 42), C(853, [1.2, 1.4, 1.4], [0.85, 1.1, -0.75], 40), C(946, [1.2, 1.4, 1.2], [0.85, 1.1, -0.75], 38, -2)],
  I: [C(947, [V, 0, 9], [V, 0, 0], 42), C(1115, [V, 0, 7.5], [V, 0, 0], 40, 2)],
  J: [C(1116, [S3 + 2.8, 1.6, 4.4], [S3 + 0.8, 1.2, -1.4], 42), C(1239, [S3 + 2.6, 1.6, 4.1], [S3 + 0.7, 1.2, -1.4], 42), C(1312, [S3 + 1.6, 0.6, 3.0], [S3 + 0.4, 1.6, -1.6], 44, 2)],
  K: [C(1313, [S3 + 0.9, 1.5, 3.4], [S3 + 0.6, 1.4, -1.6], 40), C(1388, [S3 + 0.7, 1.45, 1.6], [S3 + 0.6, 1.4, -1.6], 36, -4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.2, 11]], B: [[156, 8, 4]], C: [[271, 20, 0]], D: [[351, 4.6, 9]], E: [[414, 1.2, 10]], F: [[468, 3.6, 11], [632, 3.0, 12]], G: [[633, 4.5, 8]], H: [[795, 4.5, 8], [853, 2.2, 10]],
  I: [[947, 9, 0]], J: [[1116, 4.0, 8], [1312, 4.0, 4]], K: [[1313, 5.0, 8], [1388, 3.2, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint ?? "#fff4e4", blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };
const MAG = [1.0, 1.35, -1.2];
const waves = (out, f, tag) => { for (let i = 0; i < 2; i++) { const t = ((f + i * 15) % 30) / 30; out.push(fx(tag + i, "w" + q(t, 0.1), K.wave(t), [MAG[0] - 0.25, MAG[1] - 0.2, MAG[2] + 0.2], 0.6, 300, 300)); } };

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { const m = clamp(0.35 + f / 150 * 0.65);
    out.push(person("percy", K.PERCY, [0, 0, 0], { k: 1.6, expr: f < 60 ? "shock" : "dazed", armL: "out", armR: "out", headTilt: -6, seed: 2, blink: blinkAt(f, 2), tilt: br(f, 2) }));
    out.push(fx("chA", "c" + q(m, 0.05), K.choc(m), [0.16, 1.02, 0.06], 0.32, 300, 300, { rotY: 0 })); }
  if (s === "B") {
    const w = walk(f, 156, 0.9, 1.8);
    out.push(person("percyB", K.PERCY, [-2.4 + w.dist, 0, 0.4], { mode: "stroll", phase: w.phase, facing: 1, look: 1, expr: "smile", armR: "hold", heldR: (p, hx, hy) => { p.poly([[hx - 50, hy - 70], [hx + 50, hy - 70], [hx + 50, hy], [hx - 50, hy]], "#c87a4a", 5); for (let i = 0; i < 4; i++) p.stroke([[hx - 60, hy - 60 + i * 18], [hx + 60, hy - 60 + i * 18]], 4, "#8a9098"); }, kx: "m", seed: 2, blink: blinkAt(f, 2) }));
    out.push(person("col", K.SALES, [-4, 0, -0.4], { expr: "neutral", armR: "out", seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), kx: "c" }));
  }
  if (s === "C") for (let i = 0; i < 3; i++) { const t = ((f + i * 12) % 36) / 36; out.push(fx("rw" + i, "w" + q(t, 0.1), K.wave(t), [H + 2 + Math.sin(f * 0.03) * 3, 8.5, -4 + Math.cos(f * 0.03) * 3], 3, 300, 300)); }
  if (s === "D" || s === "F" || s === "G" || s === "H") {
    const ex = s === "D" ? "neutral" : s === "F" ? (f < 566 ? "nervous" : "grin") : s === "G" ? (f < 714 ? "smile" : "laugh") : f >= 895 ? "shock" : f >= 853 ? "grin" : "smile";
    const armR = s === "F" ? (f < 566 ? "face" : "raise") : s === "G" && f < 714 ? "out" : s === "G" ? "up" : s === "H" && f >= 895 ? "face" : "hip";
    out.push(person("percyD", K.PERCY, [0, 0, 0], { k: s === "F" ? 1.6 : 1.3, expr: ex, armR, armL: s === "G" && f >= 714 ? "up" : s === "H" && f >= 895 ? "up" : "hip", heldR: s === "G" && f < 714 ? K.kernels : null, kx: s === "G" && f < 714 ? "k" : "", look: s === "F" ? 0 : 0.5, seed: 2, blink: blinkAt(f, 2), tilt: br(f, 2) }));
    if (s !== "F") waves(out, f, "wv");
    if (s === "G" && f >= 714) for (let i = 0; i < 40; i++) { const t = clamp((f - 714 - (i % 8)) / 60); if (t <= 0) continue;
      const vx = (hsh(i) - 0.5) * 4, vy = 2 + hsh(i + 9) * 3, vz = (hsh(i + 4) - 0.2) * 2.5, T = t * 1.6;
      out.push(fx("pc" + i, "pc" + (i % 3), K.popcorn(i), [MAG[0] - 0.4 + vx * T, Math.max(0.05, 1.2 + vy * T - 4.9 * T * T), MAG[2] + 0.3 + vz * T], 0.16, 100, 100, { roll: T * 8 + i })); }
    if (s === "H" && f >= 853) out.push(fx("egg", "e" + q(clamp((f - 895) / 14), 0.1), K.egg(f >= 895 ? clamp((f - 895) / 14) : 0), [MAG[0] - 0.2, 0.86, MAG[2] + 0.45], f >= 895 ? 0.5 : 0.2, 200, 220));
  }
  if (s === "E") { const m = ramp(f, 414, 460, (t) => t); out.push(fx("chE", "c" + q(m, 0.05), K.choc(m), [0.08, 1.1, 0], 0.32, 300, 300, { rotY: 0 })); }
  if (s === "I") {
    const spin = ramp(f, 963, 1000, (t) => t), heat = ramp(f, 1052, 1080);
    for (let i = 0; i < 9; i++) { const x = V - 2.2 + (i % 3) * 2.2 + Math.sin(i * 2.1) * 0.4, y = -2.8 + Math.floor(i / 3) * 2.4 + Math.cos(i) * 0.3;
      out.push(fx("mo" + i, "m" + (heat > 0.5 ? "h" : "c"), K.molecule(heat), [x, y, 0], 1.5, 200, 200, { roll: (f - 947) * (0.02 + spin * 0.35) * (i % 2 ? 1 : -1) + i }));
      if (heat > 0.3) out.push(fx("ht" + i, "h" + q(((f + i * 7) % 30) / 30, 0.1), K.heatLines(((f + i * 7) % 30) / 30), [x, y + 0.9, 0.1], 1.0, 240, 240)); }
    for (let i = 0; i < 3; i++) { const t = ((f + i * 10) % 30) / 30; out.push(fx("iw" + i, "w" + q(t, 0.1), K.wave(t), [V - 3.6 + t * 1.0, -1 + i * 1.2, 0.3], 1.6, 300, 300)); }
  }
  if (s === "J" || s === "K") {
    out.push(person("sales", K.SALES, [S3 + 1.55, 0, -0.9], { k: 1.3, expr: s === "K" ? "grin" : "smile", armL: "out", armR: s === "J" && f >= 1239 ? "up" : "hip", seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9) }));
    if (s === "J" && f >= 1239) out.push(fx("rule", "r", (p) => { p.poly([[40, 10], [90, 10], [90, 990], [40, 990]], "#f2c23a", 6); for (let i = 0; i < 6; i++) p.stroke([[40, 30 + i * 160], [75, 30 + i * 160]], 6); }, [S3 - 0.05, 0, -1.2], 1.83, 130, 1000));
    if (s === "K") out.push(fx("sign", "s" + (f >= 1353 ? 1 : 0), K.nameSign(f >= 1353), [S3 + 0.6, 1.88, -1.18], 0.26, 600, 160, { rotY: 0, tint: "#ffffff" }));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "MELTED\nCHOCOLATE", y: 250, size: 128, alpha: f < 65 ? 1 : 1 - (f - 65) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 160 && f < 268) out.push({ text: "1945", y: 240, size: 130, alpha: Math.min(1, (f - 160) / 8, (268 - f) / 6) });
  if (f >= 275 && f < 348) out.push({ text: "RADAR", y: 240, size: 130, alpha: Math.min(1, (f - 275) / 6) });
  if (f >= 714 && f < 790) out.push({ text: "POP!", y: 260, size: 160, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 714) / 6) });
  if (f >= 797 && f < 852) out.push({ text: "GUESS:\nWHAT NEXT?", y: 280, size: 108, color: "#ffe066", alpha: Math.min(1, (f - 797) / 6) });
  if (f >= 895 && f < 940) out.push({ text: "SPLAT!", y: 260, size: 150, color: "#ff6b5a", scale: 1 + 0.15 * Math.max(0, 1 - (f - 895) / 6) });
  if (f >= 1052 && f < 1112) out.push({ text: "SPIN = HEAT", y: 250, size: 110, color: "#ffb07a", alpha: Math.min(1, (f - 1052) / 6) });
  if (f >= 1120 && f < 1236) out.push({ text: "1947", y: 240, size: 130, alpha: Math.min(1, (f - 1120) / 8) });
  if (f >= 1239 && f < 1310) out.push({ text: "~6 FEET\nTALL", y: 260, size: 120, alpha: Math.min(1, (f - 1239) / 6) });
  return out;
};
