// "The War Australia Lost to Birds" — 1292 frames (43.1 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1292;
const PX = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 203, light: "day", sunAt: [0, 0, 3], shadowR: 22 },
  { id: "B", a: 204, b: 259, light: "day", sunAt: [0.5, 0, 2], shadowR: 8 },
  { id: "C", a: 260, b: 381, light: "day", sunAt: [0, 0, -8], shadowR: 30 },
  { id: "D", a: 382, b: 473, light: "day", sunAt: [-12, 0, 8], shadowR: 26 },
  { id: "E", a: 474, b: 594, light: "day", sunAt: [-2, 0, 8.5], shadowR: 12 },
  { id: "F", a: 595, b: 669, light: "day", sunAt: [0, 0, 0], shadowR: 20 },
  { id: "G", a: 670, b: 760, light: "day", sunAt: [-3.5, 0, 8], shadowR: 10 },
  { id: "H", a: 761, b: 895, light: "day", sunAt: null, shadowR: 24 },
  { id: "I", a: 896, b: 1046, light: "day", sunAt: [0.5, 0, 0.5], shadowR: 14 },
  { id: "J", a: 1047, b: 1150, light: "golden", sunAt: [0, 0, 9], shadowR: 30 },
  { id: "K", a: 1151, b: 1228, light: "interior", sunAt: [PX, 0, -1], shadowR: 9 },
  { id: "L", a: 1229, b: 1291, light: "golden", sunAt: [0.6, 0, 2.4], shadowR: 8 },
];
const exH = (f) => 4 + (f - 761) * 0.28, txH = (f) => -2 + (f - 761) * 0.22;
export const shotAt = (f) => { const s = SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1]; return s.id === "H" ? { ...s, sunAt: [(exH(f) + txH(f)) / 2, 0, 8] } : s; };
const CUTS = [1046.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 222, a: 1.0 }, { f: 474, a: 0.8 }, { f: 602, a: 0.7 }, { f: 832, a: 1.2 }, { f: 848, a: 0.9 }, { f: 1268, a: 0.6 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.25, 1.8, 9.0], [0, 1.72, 6], 34), C(62, [0.3, 1.82, 8.8], [0, 1.72, 6], 33), C(160, [2.6, 2.7, 15.8], [-0.3, 1.2, 0], 44, -2, ss), C(203, [2.5, 2.65, 15.4], [-0.3, 1.2, 0], 43, -2.5)],
  B: [C(204, [0.6, 1.55, 6.6], [0.1, 1.35, 1.8], 38), C(259, [0.55, 1.55, 6.0], [0.1, 1.4, 1.8], 35, 2)],
  C: [C(260, [3, 4.6, 16.5], [0, 0.6, -4], 44), C(381, [1.8, 3.6, 13.6], [0, 0.8, -4], 42, 1)],
  D: [C(382, [3, 1.3, 13], [-14, 1.5, 8], 40), C(473, [2.6, 1.35, 12.2], [-7, 1.6, 8], 38)],
  E: [C(474, [0.3, 1.7, 15.8], [0, 1.35, 8.6], 40), C(594, [0.25, 1.65, 14.6], [0, 1.3, 8.8], 37, 1.5)],
  F: [C(595, [0, 2.4, 13], [0, 1.0, 0], 44), C(669, [0.4, 2.7, 14], [0, 0.9, 0], 46, -2)],
  G: [C(670, [-0.8, 2.6, 14.5], [-3.5, 2.0, 8], 40), C(760, [-1.2, 2.5, 13.4], [-3.6, 2.2, 8], 37, 2)],
  I: [C(896, [3.6, 1.7, 9], [0, 1.0, 0.5], 42), C(962, [3.4, 1.7, 8.4], [0.2, 1.05, 0.5], 41), C(985, [2.9, 1.95, 5.4], [1.55, 1.95, 1.0], 34, 2, easeOut), C(1046, [2.8, 1.95, 5.1], [1.55, 1.95, 1.0], 33, 3)],
  J: [C(1047, [6.5, 1.6, 14.6], [-2, 1.3, 8], 40), C(1150, [6.0, 1.6, 13.6], [-16, 1.6, 7.6], 36, -1.5)],
  K: [C(1151, [PX + 0.4, 2.3, 6.6], [PX, 1.85, -1], 42), C(1228, [PX + 0.25, 2.2, 5.2], [PX, 1.9, -1], 39, 1.5)],
  L: [C(1229, [1.05, 1.62, 5.4], [0.6, 1.58, 2.4], 38), C(1291, [0.85, 1.62, 4.3], [0.6, 1.6, 2.4], 34, 3)],
};
export const camAt = (f) => {
  const s = shotAt(f);
  if (s.id === "H") { // running ahead of the emus, looking back at the bouncing truck
    const ex = exH(f), t = ramp(f, 761, 895);
    const shake = f >= 832 ? [0.25 * Math.sin(f * 1.9), 0.2 * Math.sin(f * 2.7)] : [0.08 * Math.sin(f * 1.3), 0.06 * Math.sin(f * 1.7)];
    return { pos: [ex + 7.5, lerp(1.6, 1.9, t), lerp(10.2, 9.6, t)], look: [ex - 4, 1.4, 8], fov: lerp(40, 44, t), roll: lerp(0, 3, t), shake };
  }
  return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) });
};
const DOF = { A: [[0, 3.0, 11], [62, 3.0, 11], [150, 15, 0]], B: [[204, 4.1, 9]], C: [[260, 20, 0]], D: [[382, 14, 0]], E: [[474, 7.2, 5]], F: [[595, 12, 0]], G: [[670, 7, 5]],
  H: [[761, 20, 0]], I: [[896, 8, 0], [962, 8, 0], [985, 4.2, 10]], J: [[1047, 4.6, 6], [1150, 4.4, 6]], K: [[1151, 6, 5], [1228, 4.8, 7]], L: [[1229, 3.0, 11], [1291, 1.9, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const bump = (f) => (f >= 832 ? 0.32 : 0.16) * Math.abs(Math.sin(f * 0.55));
export const worldAt = (f) => {
  const s = shotAt(f).id;
  if (s === "D") return { truck: [lerp(-48, -7, ramp(f, 382, 466, easeOut)), 0, 8, 0], bounce: 0.04 * Math.abs(Math.sin(f * 0.6)), spin: f * 0.3 * (1 - ramp(f, 420, 466)) };
  if (s === "E") return { truck: [-6.5, 0, 7.6, 0.35], guns: f >= 526 ? Math.min(1.15, spring((f - 526) / 10) * 1.0) : 0 };
  if (s === "G") return { truck: [-3, 0, 8, 0], truckGun: f >= 707 };
  if (s === "H") return { truck: [txH(f), 0, 8, 0], truckGun: true, bounce: bump(f), pitch: 0.06 * Math.sin(f * 0.8) * (f >= 832 ? 1.8 : 1), roll: 0.05 * Math.sin(f * 0.63) * (f >= 832 ? 1.8 : 1), spin: f * 0.4 };
  if (s === "J") return { truck: [lerp(-2, -30, ramp(f, 1060, 1150, (t) => t * t)), 0, 8, Math.PI], truckGun: true, bounce: 0.03 * Math.abs(Math.sin(f * 0.5)), spin: -f * 0.3 };
  return {};
};

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const emu = (id, pos, o = {}, h = 1.85, k = 0.75) => {
  const oo = { dir: o.dir ?? 1, mode: o.mode ?? "stand", phase: q(o.phase ?? 0, 0.125), expr: o.expr ?? "normal", medal: !!o.medal, wing: q(o.wing ?? 0, 0.25), blink: (o.blink ?? 0) >= 0.5 ? 1 : 0, tilt: q(o.tilt ?? 0, 1) };
  return { id, key: "emu" + JSON.stringify(oo), pos, h, k, draw: K.emu(oo), blobW: 1.1, ground: o.ground };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const runPh = (f, i, hz = 3.2) => ((f / 30) * hz + i * 0.37) % 1;
const peckPh = (f, i) => ((f / 30) * 0.9 + i * 0.29) % 1;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const looking = f < 150;
    out.push(person("major", K.MAJOR, [0, 0, 6], { k: 1.6, expr: looking ? "stern" : "shock", armR: looking ? "face" : "out", armL: looking ? "face" : "out", heldR: looking ? K.binoculars : null, kx: looking ? "bino" : "", seed: 3, blink: looking ? 0 : blinkAt(f, 3), tilt: br(f, 3) + (looking ? 0 : -3), headTilt: looking ? 0 : -4 }));
    for (let i = 0; i < 18; i++) { const x = -18 + ((f * 0.16 + i * 2.3) % 36), z = -1 - (i % 6) * 1.7; out.push(emu("eA" + i, [x, 0, z], { dir: 1, mode: "run", phase: runPh(f, i) })); }
  }
  if (s === "B") {
    out.push(emu("eB", [0.75, 0, 2.6], { dir: -1, expr: f > 222 ? "smug" : "normal", wing: f > 226 ? 1 : 0, phase: (f % 20) / 20, blink: blinkAt(f, 9), tilt: f > 222 ? 4 : 0 }, 1.85, 1.3));
    out.push(person("majorB", K.MAJOR, [-0.75, 0, 0.2], { expr: "pained", armL: "out", armR: "out", seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), headTilt: 5 }));
  }
  if (s === "C") {
    for (let i = 0; i < 44; i++) { const x = -9 + ((i * 7.31) % 18), z = 3.2 - ((i * 4.77) % 15); out.push(emu("eC" + i, [x, 0, z], { dir: i % 2 ? 1 : -1, mode: i % 3 ? "peck" : "stand", phase: peckPh(f, i) }, 1.85, 0.6)); }
    const sh = f >= 340;
    out.push(person("farmer", K.FARMER, [0.7, 0, 8.4], { expr: sh ? "shock" : "nervous", armL: sh ? "up" : "hip", armR: sh ? "up" : "face", seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5) + (sh ? 3 * Math.sin(f * 0.5) : 0) }));
  }
  if (s === "D") {
    const tx = lerp(-48, -7, ramp(f, 382, 466, easeOut));
    for (let i = 0; i < 6; i++) { const t0 = 382 + i * 12, life = ((f - t0) % 72 + 72) % 72; out.push(fx("dD" + i, "d" + q(life / 72, 0.1), K.puff(life / 72), [tx - 3 - life * 0.05, 0.3 + life * 0.01, 8 + (i % 2 ? 0.6 : -0.6)], 1.4 + life * 0.03, 300, 260)); }
  }
  if (s === "E") {
    const xs = [-1.05, 0, 1.05];
    for (let i = 0; i < 3; i++) {
      const t0 = 474 + i * 4; if (f < t0) continue;
      const pop = spring((f - t0) / 8);
      out.push(person("sold" + i, i === 1 ? K.MAJOR : K.SOLDIER(i), [xs[i], 0, 8.6 + (i === 1 ? -0.15 : 0)], { expr: i === 1 ? "stern" : f > 556 ? "grin" : "smile", armR: i === 1 ? "hip" : f > 540 ? "up" : undefined, armL: i === 1 ? "hip" : undefined, seed: 20 + i, blink: blinkAt(f, 20 + i), tilt: br(f, 20 + i) + (1 - Math.min(1, pop)) * 8 }));
      if (f < t0 + 12) out.push(fx("pE" + i, "p" + q((f - t0) / 12, 0.08), K.burst((f - t0) / 12), [xs[i], 1.3, 8.8], 1.5, 500, 500));
    }
    if (f >= 524 && f < 538) out.push(fx("pG", "p" + q((f - 524) / 14, 0.08), K.burst((f - 524) / 14, "#ffe27a"), [0, 0.6, 9.9], 1.4, 500, 500));
  }
  if (s === "F") {
    const go = Math.max(0, f - 602) / 30;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.2, r0 = 0.6 + (i % 4) * 0.7, r = r0 + go * (3.2 + (i % 3) * 0.6);
      const x = Math.cos(a) * r, z = -2 + Math.sin(a) * r * 0.8;
      if (z > 4.6) continue;
      out.push(emu("eF" + i, [x, 0, z], { dir: Math.cos(a) >= 0 ? 1 : -1, mode: f < 602 ? "peck" : "run", phase: f < 602 ? peckPh(f, i) : runPh(f, i, 3.8), expr: f < 602 ? "normal" : "shock" }, 1.85, 0.7));
    }
    if (f >= 600) for (let i = 0; i < 6; i++) { const t = (f - 600) / 40; if (t > 1) continue; const a = (i / 6) * Math.PI * 2; out.push(fx("dF" + i, "d" + q(t, 0.1), K.puff(t), [Math.cos(a) * 1.5, 0.2, -2 + Math.sin(a) * 1.2], 1.6, 300, 260)); }
    out.push(person("soldF", K.SOLDIER(1), [-0.9, 0, 7.2], { expr: "shock", armR: "up", armL: "up", seed: 21, blink: blinkAt(f, 21), tilt: br(f, 21) }));
  }
  if (s === "G") {
    const on = f >= 728;
    out.push(person("majorG", K.MAJOR, [-3.4, 1.27, 8.2], { expr: on ? "grin" : "smile", armR: on ? "up" : "hip", armL: "hip", seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), blob: false }));
    if (f >= 705 && f < 719) out.push(fx("pGun", "p" + q((f - 705) / 14, 0.08), K.burst((f - 705) / 14, "#ffe27a"), [-4.5, 2.4, 8.3], 1.6, 500, 500));
  }
  if (s === "H") {
    const ex = exH(f), tx = txH(f), b = bump(f);
    for (let i = 0; i < 6; i++) { const x = ex + (i % 3) * 1.5 - (i > 2 ? 2.2 : 0), z = 7.2 + ((i * 1.37) % 2.4); out.push(emu("eH" + i, [x, 0, z], { dir: i % 2 ? 1 : -1, mode: "run", phase: runPh(f, i, 4.2) }, 1.85, 0.8)); }
    out.push(person("majorH", K.MAJOR, [tx - 0.6, 1.27 + b, 8.25], { expr: f >= 832 ? "dazed" : "nervous", armR: "hold", armL: "hold", seed: 3, blink: 0, tilt: 9 * Math.sin(f * 0.63) * (f >= 832 ? 1.6 : 0.8), headTilt: 6 * Math.sin(f * 0.9), blob: false }));
    for (let i = 0; i < 8; i++) { const t0 = 761 + i * 8, life = ((f - t0) % 64 + 64) % 64; out.push(fx("dH" + i, "d" + q(life / 64, 0.1), K.puff(life / 64), [tx - 3 - life * 0.02 + (i % 2) * ((ex - tx) * 0.5), 0.3 + life * 0.01, 8 + (i % 3 - 1) * 0.9], 1.5 + life * 0.03, 300, 260)); }
  }
  if (s === "I") {
    for (let i = 0; i < 5; i++) out.push(emu("eI" + i, [-1.6 + i * 0.55, 0, 0.6 - (i % 3) * 0.9], { dir: i % 2 ? -1 : 1, mode: "peck", phase: peckPh(f, i) }, 1.85, 0.8));
    for (let i = 0; i < 5; i++) out.push(emu("eI2" + i, [-6 + i * 0.8, 0, -9 - (i % 2) * 1.2], { dir: i % 2 ? -1 : 1, mode: i === 2 ? "watch" : "peck", phase: peckPh(f, i + 5) }, 1.85, 0.6));
    const flip = Math.floor((f - 896) / 28) % 2 ? -1 : 1;
    out.push(emu("look", [1.6, 0.48, 1.0], { dir: flip, mode: "watch", expr: f > 985 ? "smug" : "normal", blink: blinkAt(f, 12), ground: 0.48 }, 1.85, 1.2));
  }
  if (s === "J") {
    const rot = Math.PI, tx = lerp(-2, -30, ramp(f, 1060, 1150, (t) => t * t)), b = 0.03 * Math.abs(Math.sin(f * 0.5));
    for (let i = 0; i < 3; i++) { const lx = -0.4 - i * 0.9; out.push(person("sJ" + i, i === 0 ? K.MAJOR : K.SOLDIER(i), [tx + Math.cos(rot) * lx, 1.27 + b, 8 + (i - 1) * 0.5], { expr: i === 0 ? "pained" : "nervous", seed: 30 + i, blink: blinkAt(f, 30 + i), tilt: br(f, 30 + i) - 4, headTilt: 6, blob: false, k: 0.9 })); }
    const emus = [[3.5, 11.6, -1], [4.4, 12.7, -1], [2.7, 10.6, 1]];
    emus.forEach(([x, z, d], i) => out.push(emu("eJ" + i, [x, 0, z], { dir: d, expr: i === 0 ? "happy" : "smug", wing: i === 0 && f > 1100 ? 1 : 0, phase: (f % 24) / 24, blink: blinkAt(f, 40 + i) }, 1.85, 1.0)));
  }
  if (s === "K") {
    const joke = f >= 1206;
    const mps = [[-0.9, 0.35, 0.7, 0], [0.2, 0.35, 0.8, 1], [1.1, 0.35, 0.7, 2], [-0.5, 0.7, -1.4, 3], [0.8, 0.7, -1.4, 0], [-1.3, 1.05, -3.4, 1], [0.2, 1.05, -3.4, 2]];
    mps.forEach(([x, y, z, v], i) => {
      const medal = i === 1 && f >= 1221;
      out.push(person("mp" + i, K.MP(v), [PX + x, y, z], { expr: joke ? (i % 2 ? "laugh" : "grin") : i % 3 ? "smile" : "neutral", armR: medal ? "raise" : joke && i === 3 ? "up" : undefined, heldR: medal ? K.medalHeld : null, kx: medal ? "medal" : "",
        seed: 50 + i, blink: blinkAt(f, 50 + i), tilt: br(f, 50 + i) + (joke ? 3 * Math.sin((f + i * 9) * 0.45) : 0), blob: false, tint: "#fff4e4", k: 1.0 }));
    });
  }
  if (s === "L") {
    const m = f >= 1266;
    for (let i = 0; i < 4; i++) out.push(emu("eL" + i, [-1.5 + i * 1.1, 0, -2.5 - (i % 2) * 1.5], { dir: i % 2 ? 1 : -1, mode: "peck", phase: peckPh(f, i) }, 1.85, 0.6));
    out.push(emu("hero", [0.95, 0, 2.4], { dir: -1, expr: m ? "smug" : "normal", medal: m, blink: blinkAt(f, 14), tilt: m ? 3 : 0 }, 1.85, 1.4));
    if (f >= 1264 && f < 1280) out.push(fx("pL", "p" + q((f - 1264) / 16, 0.08), K.burst((f - 1264) / 16, "#ffe27a"), [0.8, 1.0, 2.5], 1.5, 500, 500));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "SOLDIERS\nVS BIRDS", y: 250, size: 116, alpha: f < 65 ? 1 : 1 - (f - 65) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 285 && f < 381) out.push({ text: "20,000 EMUS", y: 250, size: 110, alpha: Math.min(1, (f - 285) / 6) });
  if (f >= 386 && f < 474) out.push({ text: "GUESS:\nHOW MANY\nSOLDIERS?", y: 300, size: 96, color: "#ffe066", alpha: Math.min(1, (f - 386) / 6) });
  if (f >= 474 && f < 520) out.push({ text: "3", y: 300, size: 260, scale: 1 + 0.2 * Math.max(0, 1 - (f - 474) / 8) });
  if (f >= 526 && f < 594) out.push({ text: "2 MACHINE GUNS", y: 260, size: 90, alpha: Math.min(1, (f - 526) / 6) });
  if (f >= 1050 && f < 1120) out.push({ text: "DECEMBER 1932", y: 240, size: 84, alpha: Math.min(1, (f - 1050) / 8, (1120 - f) / 8) });
  if (f >= 1272) out.push({ text: "DO THEY DESERVE\nA MEDAL?\nYES OR NO", y: 290, size: 88, color: "#ffe066", alpha: Math.min(1, (f - 1272) / 8) });
  return out;
};
