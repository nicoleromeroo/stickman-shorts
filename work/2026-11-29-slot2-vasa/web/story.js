// "The Warship That Sank in Minutes" — 1364 frames (45.5 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1364;
const PX = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 131, light: "day", sunAt: [0, 0, 0], shadowR: 40 },
  { id: "B", a: 132, b: 188, light: "day", sunAt: [0, 0, 0], shadowR: 40 },
  { id: "C", a: 189, b: 288, light: "day", sunAt: [0, 0, -10], shadowR: 60 },
  { id: "D", a: 289, b: 406, light: "day", sunAt: [2, 0, 5], shadowR: 24 },
  { id: "E", a: 407, b: 536, light: "day", sunAt: [2, 6, 0], shadowR: 16 },
  { id: "F", a: 537, b: 666, light: "day", sunAt: [8, 6, -1], shadowR: 12 },
  { id: "G", a: 667, b: 777, light: "day", sunAt: [0, 0, 0], shadowR: 40 },
  { id: "H", a: 778, b: 881, light: "day", sunAt: [5, 0, 30], shadowR: 40 },
  { id: "I", a: 882, b: 1059, light: "day", sunAt: [16, 0, 4], shadowR: 30 },
  { id: "J", a: 1060, b: 1149, light: "day", sunAt: [14, 0, 20], shadowR: 40 },
  { id: "K", a: 1150, b: 1226, light: "interior", sunAt: [PX, 0, 0.5], shadowR: 4 },
  { id: "L", a: 1227, b: 1271, light: "interior", sunAt: [PX, 0, 0], shadowR: 8 },
  { id: "M", a: 1272, b: 1363, light: "interior", sunAt: [PX + 2, 0, -1], shadowR: 8 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [188.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 139, a: 1.0 }, { f: 614, a: 0.8 }, { f: 907, a: 1.2 }, { f: 980, a: 0.6 }, { f: 1181, a: 0.8 }, { f: 1303, a: 0.6 }];

// ---------- ship pose ----------
const rockE = (f) => 0.11 * ramp(f, 429, 470) * Math.sin(((f - 440) / 45) * Math.PI * 2);
export const pose = (f) => {
  const s = shotAt(f).id;
  if (s === "A") return { x: -10 + f * 0.05, y: 0, roll: 0.03 * Math.sin(f * 0.05), sails: 1 };
  if (s === "B") { const t = ramp(f, 132, 188, easeIn); return { x: -3, y: lerp(0, -5, ramp(f, 150, 188, easeIn)), roll: lerp(0.05, 0.6, ramp(f, 132, 165, easeOut)), sails: 1 }; }
  if (s === "E") return { x: 0, y: 0, roll: rockE(f), sails: 0 };
  if (s === "F") { const a = f < 614 ? 0.2 : 0.2 * Math.exp(-(f - 614) / 25); return { x: 0, y: 0, roll: a * Math.sin(((f - 440) / 45) * Math.PI * 2), sails: 0 }; }
  if (s === "H") return { x: lerp(0, 12, ramp(f, 778, 881, (t) => t)), y: 0, roll: 0.03 * Math.sin(f * 0.06), sails: ramp(f, 778, 820) };
  if (s === "I") return { x: lerp(12, 17, ramp(f, 882, 1059, (t) => t)), y: lerp(0, -1.2, ramp(f, 960, 1059)), roll: lerp(0.02, 0.5, ramp(f, 903, 940, easeOut)) + 0.08 * ramp(f, 940, 1059), sails: 1 };
  if (s === "J") return { x: 17, y: lerp(-1.2, -30, ramp(f, 1060, 1135, easeIn)), roll: lerp(0.58, 0.3, ramp(f, 1080, 1140)), sails: 1 };
  if (s === "K" || s === "L" || s === "M") return { x: 0, y: -60, roll: 0, sails: 0, mroll: s === "K" ? (f < 1176 ? 0.12 * Math.sin((f - 1150) * 0.35) : lerp(0.12, 1.5, ramp(f, 1176, 1192, easeIn)) - 0.06 * Math.sin(Math.max(0, f - 1192) * 0.6) * Math.exp(-Math.max(0, f - 1192) / 8)) : 1.5 };
  return { x: 0, y: 0, roll: 0.015 * Math.sin(f * 0.05), sails: 0 };
};
export const worldAt = pose;
const toW = (lx, ly, lz, p) => { const c = Math.cos(p.roll), s = Math.sin(p.roll); return [p.x + lx, p.y + ly * c - lz * s, ly * s + lz * c]; };

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [46, 4, 62], [-3, 15, 0], 44), C(131, [40, 4.5, 54], [-2, 15, 0], 43, 2)],
  B: [C(132, [26, 4, 62], [-3, 9, 0], 42), C(188, [24, 4, 58], [-3, 7, 0], 42, -3)],
  C: [C(189, [-30, 26, 90], [0, 9, -20], 44), C(288, [-22, 18, 72], [0, 9, -10], 42, 1)],
  D: [C(289, [-12, 3.0, 12], [-4, 2.8, 5.4], 40), C(406, [7, 3.2, 11.5], [14, 2.9, 5.4], 40, 1, (t) => ss(t))],
  E: [C(407, [14.5, 10.8, 2.6], [-6, 6.6, -0.6], 48), C(536, [13.6, 10.4, 2.4], [-6, 6.8, -0.6], 46, 0)],
  G: [C(667, [34, 7, 36], [0, 11, 0], 46), C(777, [22, 6, 40], [0, 11, 0], 44, 1)],
  H: [C(778, [3, 2.9, 53.5], [8, 6, 0], 44), C(881, [4, 3.0, 52], [11, 7, 0], 42, 1)],
  I: [C(882, [36, 5, 36], [14, 6, 2], 44), C(950, [34, 4.6, 33], [15, 5, 2], 44, -3), C(1000, [27, 3, 22], [15, 2.5, 3], 40, -4, easeOut), C(1059, [26, 3, 21], [15, 2, 3], 39, -5)],
  J: [C(1060, [10, 6.5, 55], [16, 5, 0], 44), C(1149, [10.5, 6.0, 53], [16, 3, 0], 42, -2)],
  K: [C(1150, [PX + 0.25, 1.65, 3.1], [PX + 0.2, 1.6, 0.55], 36), C(1226, [PX + 0.25, 1.62, 2.8], [PX + 0.2, 1.58, 0.55], 34, 2)],
  L: [C(1227, [PX + 0.1, 2.15, 4.8], [PX, 1.95, -0.9], 40), C(1271, [PX + 0.1, 2.1, 4.3], [PX, 1.95, -0.9], 38)],
  M: [C(1272, [PX + 1.3, 1.75, 3.0], [PX + 2.5, 1.65, -1.6], 38), C(1363, [PX + 1.6, 1.72, 1.7], [PX + 2.5, 1.7, -1.6], 32, 3)],
};
const admiralL = [8, 6.05, -1.2];
export const camAt = (f) => {
  const s = shotAt(f);
  if (s.id === "F") { // MCU on the admiral, the horizon swinging behind him
    const p = pose(f), a = toW(...admiralL, p), t = ramp(f, 537, 666);
    const look = [a[0], lerp(7.6, a[1] + 1.6, 0.6), lerp(-1.2, a[2], 0.6)];
    return { pos: [lerp(12.6, 12.0, t), 8.0, lerp(-2.6, -2.3, t)], look, fov: lerp(40, 36, t), roll: 0, shake: f >= 614 && f < 622 ? [0.6 * (f % 2 ? 1 : -1), 0.3] : [0, 0] };
  }
  return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) });
};
const DOF = { A: [[0, 40, 0]], B: [[132, 70, 0]], C: [[189, 90, 0]], D: [[289, 9, 4]], E: [[407, 10, 3]], F: [[537, 4.6, 9]], G: [[667, 50, 0]], H: [[778, 9, 6]], I: [[882, 30, 0], [940, 20, 0], [990, 9, 4]],
  J: [[1060, 8, 5]], K: [[1150, 2.55, 7], [1226, 2.25, 8]], L: [[1227, 5.4, 5]], M: [[1272, 3.6, 9], [1363, 3.4, 11]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const RS = 0.9; // card roll sign vs ship roll (camera looks along -x)

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [], p = pose(f);
  if (s === "E" || s === "F") {
    const running = s === "E" || f < 614;
    for (let i = 0; i < 9; i++) {
      const lx = 6 - (i % 5) * 2.6 - (i > 4 ? 1.3 : 0), ph = ((f - 429) / 45) * Math.PI * 2 + i * 0.25;
      const lz = running && f >= 429 ? 4.0 * Math.sin(ph) : (i % 3 - 1) * 2.5, dir = Math.cos(ph) >= 0 ? -1 : 1;
      const w = toW(lx, 6.05, lz, p);
      out.push(person("sl" + i, K.SAILOR(i), w, { k: s === "F" ? 0.7 : 0.9, mode: running && f >= 429 ? "stroll" : "stand", phase: walk(f, 0, 3, 3.2).phase, facing: running && f >= 429 ? dir : 0, look: running ? dir : 0,
        expr: s === "F" && f >= 614 ? "nervous" : running ? (i % 2 ? "laugh" : "grin") : "smile", seed: 10 + i, blink: blinkAt(f, 10 + i), roll: RS * p.roll, blob: false }));
    }
    if (s === "F") {
      const stop = f >= 614;
      out.push(person("adm", K.ADMIRAL, toW(...admiralL, p), { k: 1.5, expr: stop ? "stern" : f >= 560 ? "shock" : "nervous", armR: stop ? "raise" : f >= 560 ? "face" : "hip", armL: stop ? "out" : "hip", seed: 3, blink: blinkAt(f, 3), roll: RS * p.roll, tilt: br(f, 3), blob: false }));
    }
  }
  if (s === "B" && f >= 150) for (let i = 0; i < 5; i++) { const t = clamp((f - 150 - i * 4) / 30); if (t <= 0 || t >= 1) continue; out.push(fx("spB" + i, "s" + q(t, 0.1), K.splash(t), [-14 + i * 7, 0, 6], 9, 600, 400)); }
  if (s === "H" || s === "J") {
    for (let i = 0; i < 12; i++) {
      const row = Math.floor(i / 4), x = (s === "H" ? 3.6 : 10.5) + (i % 4) * 1.05 - row * 0.5 + (row === 1 ? 0.5 : 0), z = 46.5 - row * 1.6;
      const cheer = s === "H" && f >= 800, shock = s === "J";
      out.push(person("cr" + i, i % 3 === 0 ? K.OFFICIAL(i) : K.SAILOR(i + 1), [x, 1, z], { k: 0.9, expr: shock ? (i % 2 ? "shock" : "pained") : cheer ? (i % 2 ? "laugh" : "grin") : "smile",
        armR: shock ? (i % 3 ? "face" : "up") : cheer && i % 2 ? (Math.floor((f + i * 5) / 8) % 2 ? "up" : "raise") : undefined, armL: shock && i % 2 ? "up" : undefined, seed: 30 + i, blink: blinkAt(f, 30 + i), tilt: br(f, 30 + i) }));
    }
  }
  if (s === "I") {
    if (f >= 896 && f < 940) { const t = (f - 896) / 44; out.push(fx("gust", "g" + q(t, 0.05), K.gust(t), [20, 8, 10], 7, 900, 300)); }
    if (f >= 930) for (let i = 0; i < 10; i++) { const t = (((f - 930 + i * 7) % 28) / 28); out.push(fx("spI" + i, "s" + q(t, 0.1), K.splash(t), [p.x - 13 + i * 2.7, 0.05, 7.2], 3.2, 600, 400)); }
  }
  if (s === "J" && f >= 1075) for (let i = 0; i < 12; i++) { const t = (((f - 1075 + i * 9) % 50) / 50); out.push(fx("bb" + i, "bub", K.bubble(), [17 - 12 + (i * 2.3) % 24, 0.2 + t * 1.4, (i % 3) * 2 - 2], 0.7 + (i % 3) * 0.3, 100, 100)); }
  if (s === "K") {
    out.push(person("offK", K.OFFICIAL(0), [PX - 0.3, 0, -0.8], { k: 1.0, expr: f >= 1181 ? "shock" : "nervous", armR: f >= 1170 && f < 1182 ? "out" : f >= 1182 ? "face" : undefined, seed: 40, blink: blinkAt(f, 40), tilt: br(f, 40), tint: "#fff4e4" }));
  }
  if (s === "L" || s === "M") {
    const xs = [-1.1, 0, 1.1];
    for (let i = 0; i < 3; i++) out.push(person("off" + i, K.OFFICIAL(i), [PX + xs[i], 0, -0.9], { k: 1.1, expr: s === "M" ? "nervous" : i === 1 ? "smile_closed" : "nervous", armL: s === "L" ? "out" : undefined, armR: s === "L" ? "out" : undefined,
      facing: s === "M" ? 1 : 0, look: s === "M" ? 1 : 0, seed: 41 + i, blink: blinkAt(f, 41 + i), tilt: br(f, 41 + i), tint: "#fff4e4" }));
    if (s === "M") {
      const sh = f >= 1303;
      out.push(person("king", K.KING, [PX + 2.5, 0, -1.6], { k: 1.5, expr: sh ? "nervous" : "smile", armR: sh ? "raise" : "hip", armL: "hip", heldR: sh ? K.approved : null, kx: sh ? "ap" : "", after: K.crownOn, seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), tint: "#fff4e4" }));
      if (f >= 1301 && f < 1315) out.push(fx("pM", "p" + q((f - 1301) / 14, 0.08), K.burst((f - 1301) / 14, "#ffe27a"), [PX + 2.7, 1.9, -1.4], 1.5, 500, 500));
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "SANK IN\nMINUTES", y: 250, size: 120, alpha: f < 65 ? 1 : 1 - (f - 65) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 195 && f < 286) out.push({ text: "STOCKHOLM, 1628", y: 240, size: 84, alpha: Math.min(1, (f - 195) / 8, (286 - f) / 6) });
  if (f >= 333 && f < 404) out.push({ text: "64 BRONZE\nCANNONS", y: 260, size: 100, alpha: Math.min(1, (f - 333) / 6) });
  if (f >= 429 && f < 530) out.push({ text: "30 SAILORS", y: 230, size: 96, alpha: Math.min(1, (f - 429) / 6) });
  if (f >= 614 && f < 664) out.push({ text: "STOP!", y: 250, size: 140, color: "#ff6b5a", scale: 1 + 0.15 * Math.max(0, 1 - (f - 614) / 6) });
  if (f >= 670 && f < 777) out.push({ text: "GUESS:\nDO THEY LET\nHER SAIL?", y: 290, size: 96, color: "#ffe066", alpha: Math.min(1, (f - 670) / 6) });
  if (f >= 778 && f < 806) out.push({ text: "YES", y: 270, size: 170, scale: 1 + 0.2 * Math.max(0, 1 - (f - 778) / 6) });
  if (f >= 1166 && f < 1226) out.push({ text: "TOP-HEAVY", y: 240, size: 110, color: "#ff6b5a", alpha: Math.min(1, (f - 1166) / 6) });
  if (f >= 1306) out.push({ text: "WHO'S TO BLAME?\nKING OR\nBUILDERS?", y: 290, size: 88, color: "#ffe066", alpha: Math.min(1, (f - 1306) / 8) });
  return out;
};
