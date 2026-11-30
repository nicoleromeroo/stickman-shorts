// "The Burr That Became Velcro" — 1621 frames (54.05 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1621;
const H0 = 1000, C0 = 3000, M0 = -1000;
export const SHOTS = [
  { id: "A", a: 0, b: 95, light: "interior", sunAt: [M0, 0, 0], shadowR: 6 },
  { id: "A2", a: 96, b: 181, light: "day", sunAt: [0, 0, 10], shadowR: 8 },
  { id: "B", a: 182, b: 246, light: "day", sunAt: [0, 0, 0], shadowR: 60 },
  { id: "C", a: 247, b: 431, light: "day", sunAt: [0, 0, 14], shadowR: 15 },
  { id: "D", a: 432, b: 501, light: "interior", sunAt: [H0, 0, -2.6], shadowR: 8 },
  { id: "E", a: 502, b: 656, light: "interior", sunAt: [2000, 0, 0], shadowR: 8 },
  { id: "F", a: 657, b: 1342, light: "interior", sunAt: [H0, 0, -2.6], shadowR: 8 },
  { id: "K", a: 1343, b: 1517, light: "interior", sunAt: [C0, 0, -1], shadowR: 8 },
  { id: "L", a: 1518, b: 1620, light: "golden", sunAt: [0, 0, 10], shadowR: 8 },
];
// sub-shots inside F (same study set, different framings)
const SUB = [[657, "F"], [810, "G"], [940, "H"], [1045, "I"], [1177, "J"]];
const subAt = (f) => { let s = "F"; for (const [a, id] of SUB) if (f >= a) s = id; return s; };
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const sid = (f) => { const s = shotAt(f).id; return s === "F" ? subAt(f) : s; };
const CUTS = [181.5, 1342.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 22, a: 0.8 }, { f: 815, a: 0.6 }, { f: 1050, a: 0.6 }, { f: 1300, a: 0.4 }];
export const worldAt = (f) => ({});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [M0 + 0.05, 0.85, 1.9], [M0, 0.28, 0], 40, 2), C(95, [M0 + 0.05, 0.8, 1.6], [M0, 0.28, 0], 38, 3)],
  A2: [C(96, [0.4, 1.1, 14.0], [0.05, 0.6, 10], 40, -2), C(181, [0.3, 1.0, 13.5], [0.05, 0.6, 10], 38, -3)],
  B: [C(182, [8, 14, 60], [0, 40, -400], 44), C(246, [4, 6, 40], [0, 30, -400], 42, 0, ss)],
  C: [C(247, [1.4, 1.7, 3.5], [0.2, 1.2, 16], 42), C(431, [1.2, 1.6, 5.0], [0.3, 1.2, 14], 40, 1)],
  D: [C(432, [H0 + 0.2, 1.75, 1.6], [H0 + 0.1, 1.55, -3], 40), C(501, [H0 + 0.2, 1.75, 1.0], [H0 + 0.1, 1.6, -3], 38, 2)],
  E: [C(502, [2000, 1.0, 3.9], [2000, 1.0, 0], 40, 0), C(656, [2000, 1.0, 3.5], [2000, 1.0, 0], 38, 6)],
  F: [C(657, [H0 + 0.1, 1.55, -0.2], [H0 + 0.1, 1.3, -2.3], 40), C(809, [H0 + 0.1, 1.5, -0.4], [H0 + 0.1, 1.3, -2.3], 38, -1)],
  G: [C(810, [H0 + 0.5, 1.85, 2.4], [H0 + 0.5, 1.45, -3.4], 42), C(939, [H0 + 0.5, 1.8, 1.9], [H0 + 0.5, 1.5, -3.4], 40, 2)],
  H: [C(940, [H0 - 0.5, 1.75, 0.9], [H0 - 0.55, 1.5, -3], 40), C(1044, [H0 - 0.5, 1.75, 0.5], [H0 - 0.55, 1.52, -3], 38, -1)],
  I: [C(1045, [H0 - 0.5, 1.8, 1.2], [H0 - 0.55, 1.5, -3], 42), C(1176, [H0 - 0.5, 1.75, 0.8], [H0 - 0.55, 1.52, -3], 40, 1)],
  J: [C(1177, [H0 - 0.3, 1.75, 0.8], [H0 - 0.35, 1.6, -3], 40), C(1342, [H0 - 0.3, 1.72, 0.1], [H0 - 0.35, 1.62, -3], 37, -2)],
  K: [C(1343, [C0 + 0.4, 2.4, 3.4], [C0 - 0.4, 2.2, -3], 42), C(1517, [C0 + 0.0, 2.4, 1.8], [C0 - 0.4, 2.25, -3], 40, -2)],
  L: [C(1518, [0.2, 0.95, 14.2], [0.05, 0.6, 10], 42), C(1620, [0.3, 0.8, 13.0], [0.28, 0.58, 10], 36, -4, ss)],
};
export const camAt = (f) => { const s = sid(f); const k = CAMS[s]; return camFromKeys(k, f, { kicks: KICKS.filter((x) => x.f >= k[0].f && x.f <= k[k.length - 1].f) }); };
const DOF = { A: [[0, 2.0, 11]], A2: [[96, 3.8, 11]], B: [[182, 100, 0]], C: [[247, 12, 7], [431, 8.5, 8]], D: [[432, 4.5, 11]], E: [[502, 3.6, 0]], F: [[657, 2.1, 12]], G: [[810, 5.8, 9]],
  H: [[940, 3.7, 11]], I: [[1045, 4.0, 11]], J: [[1177, 3.9, 11], [1342, 3.2, 12]], K: [[1343, 5.5, 9]], L: [[1518, 4.2, 10], [1620, 2.8, 13]] };
export const dofAt = (f) => { const k = DOF[sid(f)]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const dogA = (id, pos, o, h = 1.0, extra = {}) => ({ id, key: id + JSON.stringify(o), pos, h, cw: 600, ch: 500, k: 1, base: 0.04, blobW: 1.1, draw: K.dog(o), ...extra });
const br = (f, s) => idle(f, s).tilt;
const george = (id, pos, f, opt = {}) => person(id, K.GEORGE, pos, { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), ...opt });
const stripHeld = (p, hx, hy) => { p.poly([[hx - 20, hy - 150], [hx + 20, hy - 150], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#6a8a3a", 5); p.poly([[hx + 20, hy - 150], [hx + 44, hy - 150], [hx + 44, hy + 10], [hx + 20, hy + 10]], "#5a6aa8", 5); };

export const actorsAt = (f) => {
  const s = sid(f), out = [];
  if (s === "A") { const o = ramp(f, 16, 26, easeOut); out.push(fx("snk", "s" + q(o, 0.05), K.sneaker(o), [M0, 0.03, 0], 0.46, 700, 460, { shadow: true, rotY: 0 })); }
  if (s === "A2") out.push(dogA("dA", [0, 0.08, 10], { mode: f < 150 ? "shake" : "stand", phase: q((f / 20) % 1, 0.05), expr: f < 150 ? "shock" : "happy", burrs: 1, blink: blinkAt(f, 3) }, 1.0));
  if (s === "C") {
    const w = walk(f, 247, 1.0, 1.8), z = Math.max(9.5, 20 - w.dist), mv = z > 9.5;
    out.push(george("gC", [0.55, 0.08, z], f, { mode: mv ? "stroll" : "stand", phase: w.phase, expr: f < 380 ? "smile" : "shock", armR: f >= 380 ? "hold" : undefined, after: K.burrsOn(1), kx: "b", look: f >= 380 ? 0.25 : 0 }));
    const dw = walk(f, 255, 1.0, 2.4), dz = Math.max(9.0, 19.2 - dw.dist);
    out.push(dogA("dC", [-0.65, 0.08, dz], { dir: -1, mode: dz > 9.0 ? "trot" : "sit", phase: q(dw.phase, 0.05), expr: "happy", burrs: 1, blink: blinkAt(f, 4) }, 0.95));
  }
  if (s === "D") out.push(george("gD", [H0 - 0.15, 0, -3.4], f, { expr: f < 470 ? "neutral" : "shock", armR: "raise", heldR: K.burrHeld, kx: "bh", look: 0.5 }));
  if (s === "E") { const t = ramp(f, 520, 600, ss); out.push(fx("mv", "m" + q(t, 0.04), K.microView(t), [2000, 0, 0], 2.0, 800, 800, { rotY: 0 })); }
  if (s === "F" || s === "G") {
    const join = s === "F" ? ramp(f, 720, 760, easeOut) : 1, broken = f >= 815;
    out.push(fx("str", "j" + q(join, 0.05) + broken, K.strips(join, broken), [H0 + 0.1, 1.08, -2.3], 0.36, 900, 500, { shadow: true, rotY: 0 }));
    out.push(george("gF", [H0 - 0.15, 0, -3.4], f, { expr: s === "F" ? (f > 760 ? "grin" : "neutral") : f < 860 ? "shock" : "nervous", armL: s === "F" ? "hold" : "face", look: 0.5 }));
    if (broken && f < 836) out.push(fx("pf", "p" + q((f - 815) / 21, 0.06), K.puff((f - 815) / 21), [H0 + 0.1, 1.05, -2.2], 0.7, 500, 500));
    if (s === "G") { out.push(person("c1", K.COLLEAGUE(0), [H0 + 1.3, 0, -4.4], { seed: 51, blink: blinkAt(f, 51), tilt: br(f, 51), expr: f > 862 ? "laugh" : "smile", armR: f > 862 ? "hip" : undefined }));
      out.push(person("c2", K.COLLEAGUE(1), [H0 + 0.55, 0, -5.3], { seed: 52, blink: blinkAt(f, 52), tilt: br(f, 52), expr: f > 870 ? "laugh" : "neutral", armL: f > 870 ? "face" : undefined })); }
  }
  if (s === "H" || s === "I" || s === "J") {
    const y = s === "H" ? 1941 + Math.min(9, Math.floor(Math.max(0, f - 960) / 9)) : 1955;
    if (s !== "J") out.push(fx("yr", "y" + y, K.yearCard(y), [H0 - 0.95, 1.08, -2.4], 0.45, 460, 360, { shadow: true, rotY: 0 }));
    if (s !== "H") out.push(fx("str", "j1false", K.strips(1, false), [H0 + 0.1, 1.08, -2.3], 0.36, 900, 500, { shadow: true, rotY: 0 }));
    const ex = s === "H" ? "neutral" : s === "I" ? (f > 1100 ? "relief_open" : "grin") : "smile";
    out.push(george("gH", [H0 - 0.25, 0, -3.4], f, { expr: ex, armR: s === "H" ? "face" : s === "I" ? (f > 1100 ? "up" : undefined) : "raise", armL: s === "I" && f > 1100 ? "up" : undefined, heldR: s === "J" ? stripHeld : undefined, kx: s, look: s === "H" ? -0.5 : 0 }));
  }
  if (s === "K") {
    const bob = 0.12 * Math.sin(f * 0.05);
    out.push(person("as", K.ASTRO, [C0 + 0.05, 0.5 + bob, -1.4], { seed: 61, blink: blinkAt(f, 61), expr: f < 1440 ? "shock" : "smile", armL: f < 1440 ? "out" : "out", armR: f < 1440 ? "up" : "hip", after: K.helmet(), kx: "h", roll: 0.12 * Math.sin(f * 0.03), look: -0.5, blob: false }));
    out.push(fx("cup", "c", K.item("cup"), [C0 + 1.3, 2.6 + 0.2 * Math.sin(f * 0.04), -2.4], 0.35, 300, 300, { roll: f * 0.02 }));
    out.push(fx("pen", "p", K.item("pen"), [C0 - 0.8, 3.4 + 0.15 * Math.sin(f * 0.05 + 1), -2.2], 0.35, 300, 300, { roll: -f * 0.03 }));
    const st = f >= 1440, t = ramp(f, 1420, 1440, easeIn);
    out.push(fx("nb", "n" + st, K.item("book", true), [lerp(C0 - 0.3, C0 - 1.05, t), lerp(3.0, 2.25, t) + (st ? 0 : 0.1 * Math.sin(f * 0.06)), lerp(-2.6, -3.75, t)], 0.5, 300, 300, { roll: st ? 0 : f * 0.03 * (1 - t), rotY: 0 }));
  }
  if (s === "L") out.push(dogA("dL", [0, 0.08, 10], { mode: "sit", expr: "proud", burrs: 1, blink: f >= 1580 && f < 1590 ? 1 : 0, phase: q((f / 25) % 1, 0.1) }, 1.0));
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6);
  if (f < 85) out.push({ text: "A DOG\nDID THIS?", y: 260, size: 140, alpha: f < 75 ? 1 : 1 - (f - 75) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 188 && f < 246) out.push({ text: "SWITZERLAND\n1941", y: 270, size: 110, alpha: fade(188, 246) });
  if (f >= 270 && f < 380) out.push({ text: "GEORGE\nDE MESTRAL", y: 250, size: 100, color: "#ffe066", alpha: fade(270, 380) });
  if (f >= 510 && f < 650) out.push({ text: "TINY HOOKS", y: 230, size: 120, color: "#ffe066", alpha: fade(510, 650) });
  if (f >= 715 && f < 809) out.push({ text: "HOOKS + LOOPS", y: 250, size: 104, alpha: fade(715, 809) });
  if (f >= 816 && f < 870) out.push({ text: "COTTON\nWEARS OUT", y: 260, size: 104, color: "#ff6b5a", alpha: fade(816, 870) });
  if (f >= 945 && f < 1044) { out.push({ text: "GUESS:\nHOW MANY\nYEARS?", y: 300, size: 110, color: "#ffe066", alpha: fade(945, 1046), scale: 1 + 0.08 * Math.max(0, 1 - (f - 945) / 6) }); out.push({ text: "comment a number", y: 520, size: 60, alpha: fade(955, 1046) }); }
  if (f >= 1047 && f < 1100) out.push({ text: "14 YEARS", y: 250, size: 140, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1047) / 5) });
  if (f >= 1102 && f < 1172) out.push({ text: "NYLON!", y: 250, size: 140, alpha: fade(1102, 1172) });
  if (f >= 1240 && f < 1296) out.push({ text: "VELOURS = VELVET\nCROCHET = HOOK", y: 250, size: 84, alpha: fade(1240, 1296) });
  if (f >= 1296 && f < 1342) out.push({ text: "VEL + CRO", y: 250, size: 140, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1296) / 5) });
  if (f >= 1350 && f < 1440) out.push({ text: "IN SPACE", y: 240, size: 130, alpha: fade(1350, 1440) });
  return out;
};
