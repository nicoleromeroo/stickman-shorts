// "The War Where the Only Victim Was a Pig" — 1439 frames (47.96 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1439;
export const SHOTS = [
  { id: "A", a: 0, b: 101, light: "day", sunAt: [0, 0, 0], shadowR: 15 },
  { id: "B", a: 102, b: 287, light: "day", sunAt: [0, 0, 0], shadowR: 120 },
  { id: "C", a: 288, b: 491, light: "day", sunAt: [0, 0, 1], shadowR: 15 },
  { id: "D", a: 492, b: 528, light: "day", sunAt: [0.6, 0, -0.3], shadowR: 10 },
  { id: "E", a: 529, b: 584, light: "day", sunAt: [2.5, 0, 3], shadowR: 12 },
  { id: "F", a: 585, b: 655, light: "day", sunAt: [-48, 0, 26], shadowR: 15 },
  { id: "G", a: 656, b: 749, light: "day", sunAt: [-50, 0, 25], shadowR: 35 },
  { id: "H", a: 750, b: 902, light: "day", sunAt: [-50, 0, 30], shadowR: 35 },
  { id: "I", a: 903, b: 970, light: "day", sunAt: [0, 0, 170], shadowR: 60 },
  { id: "J", a: 971, b: 1164, light: "day", sunAt: [0, 0, 124], shadowR: 15 },
  { id: "K", a: 1165, b: 1310, light: "autumn", sunAt: [10.5, 0, 53], shadowR: 15 },
  { id: "L", a: 1311, b: 1438, light: "golden", sunAt: [0, 0, 0], shadowR: 12 },
];
// time-lapse in K: season flips after "For twelve years"
const TL = [1264, 1276, 1288, 1300], TLL = ["day", "golden", "autumn", "day"];
export const shotAt = (f) => { const s = SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
  if (s.id === "K" && f >= TL[0]) { let i = 0; while (i < TL.length - 1 && f >= TL[i + 1]) i++; return { ...s, light: TLL[i] }; } return s; };
const CUTS = [101.5, 287.5, 1310.5, ...TL.map((x) => x - 0.5)];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 495, a: 1.4 }, { f: 760, a: 0.4 }, { f: 832, a: 0.8 }, { f: 905, a: 0.8 }, { f: 1270, a: 0.3 }];
export const worldAt = (f) => ({ cannon: shotAt(f).id === "A" });

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.05, 1.45, 4.4], [0.05, 0.75, -0.8], 40, 2), C(101, [0.05, 1.4, 3.8], [0.05, 0.8, -0.8], 38, 3)],
  B: [C(102, [40, 190, 330], [0, 0, 0], 42), C(215, [10, 75, 160], [-5, 0, 0], 42, 0, ss), C(287, [-4, 30, 95], [0, 6, 0], 44, 0, ss)],
  C: [C(288, [-1.0, 1.5, 9.0], [0.2, 0.9, 0], 40), C(400, [-1.4, 1.6, 8.0], [-0.2, 1.1, 1.5], 40), C(440, [-1.7, 1.7, 5.6], [-1.2, 1.6, 2.8], 38, -2, ss), C(491, [-1.7, 1.7, 5.3], [-1.2, 1.65, 2.8], 37, -3)],
  D: [C(492, [0.3, 0.8, 3.6], [0.6, 0.6, -0.3], 40), C(528, [0.3, 0.8, 3.3], [0.6, 0.5, -0.3], 38, 3)],
  E: [C(529, [2.0, 1.7, 7.2], [2.5, 1.7, 3], 40), C(584, [2.0, 1.7, 6.6], [2.5, 1.75, 3], 39, -1)],
  F: [C(585, [-47.5, 1.6, 31], [-48, 1.8, 26], 40), C(655, [-47.6, 1.6, 30.3], [-48, 1.9, 26], 39, 1)],
  G: [C(656, [-38, 6, 62], [-50, 1.5, 22], 42), C(749, [-40, 5, 56], [-50, 1.5, 22], 41)],
  H: [C(750, [-38, 6, 62], [-50, 1.5, 24], 42), C(828, [-44, 3.5, 47], [-50, 1.2, 32], 42, 0, ss), C(878, [-58, 2.2, 42], [-64, 0.8, 34], 40, -2, ss), C(902, [-60, 2.2, 41], [-65, 0.9, 34], 40, -2)],
  I: [C(903, [8, 2.5, 136], [-10, 7, 190], 44), C(970, [6, 2.3, 133], [-10, 8, 190], 42, 2)],
  J: [C(971, [0.8, 1.6, 119.5], [0, 1.75, 124], 40), C(1080, [0.8, 1.6, 120.3], [0, 1.8, 124], 38), C(1164, [2.5, 2.4, 112], [0, 3, 124], 44, -1, ss)],
  K: [C(1165, [4, 2.5, 66], [10.5, 1, 51], 42), C(1310, [5, 2.3, 63], [10.5, 1.2, 51], 40, 1)],
  L: [C(1311, [0, 0.8, 6.5], [0, 2.2, 0], 42), C(1438, [0, 1.3, 4.6], [0, 2.4, 0], 38, -4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 4.6, 11]], B: [[102, 300, 0]], C: [[288, 8.8, 8], [400, 8.0, 8], [440, 2.9, 12]], D: [[492, 4.0, 10]], E: [[529, 4.2, 10]], F: [[585, 5.0, 11]],
  G: [[656, 40, 0]], H: [[750, 40, 0], [878, 9, 6]], I: [[903, 80, 0]], J: [[971, 4.5, 11], [1080, 3.8, 12], [1164, 12, 4]], K: [[1165, 16, 4]], L: [[1311, 6.5, 8], [1438, 4.6, 10]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const pigA = (id, pos, o, h = 1.0, extra = {}) => ({ id, key: id + JSON.stringify(o), pos, h, cw: 600, ch: 500, k: 1, base: 0.04, blobW: 1.2, draw: K.pig(o), ...extra });
const br = (f, s) => idle(f, s).tilt;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(pigA("pig", [-0.3, 0.3, -0.7], { dir: 1, mode: f < 40 ? "dig" : "stand", phase: q((f / 14) % 1, 0.05), expr: f < 40 ? "happy" : "shock", blink: blinkAt(f, 3) }, 1.05));
  }
  if (s === "B") {
    const k = ramp(f, 214, 232, back);
    if (f >= 214) { out.push(fx("fUS", "u" + q((f / 30) % 1, 0.1), K.flagUS((f / 30) % 1), [-14, 0, 8], 16 * k, 400, 600)); out.push(fx("fUK", "k" + q((f / 30) % 1, 0.1), K.flagUK((f / 30) % 1), [14, 0, -14], 16 * k, 400, 600)); }
  }
  if (s === "C") {
    const mad = f >= 405;
    out.push(pigA("pig", [0.6, 0.3, -0.4], { dir: -1, mode: "dig", phase: q((f / 12) % 1, 0.05), expr: "happy", blink: blinkAt(f, 3) }, 1.0));
    for (let i = 0; i < 3; i++) { const t = (((f - 288) / 22) + i / 3) % 1; out.push(fx("po" + i, "p", K.potato(i), [0.2 - t * 1.5, 0.35 + Math.sin(t * Math.PI) * 1.2, -0.1 + i * 0.2], 0.25, 200, 140, { roll: t * 6 })); }
    out.push(person("farmer", K.FARMER, [-1.2, 0.3, 2.8], { expr: f < 360 ? "smile" : mad ? "stern" : "shock", armL: mad ? "hip" : undefined, armR: f >= 360 && !mad ? "face" : mad ? "hip" : undefined, look: 0.75, seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5) }));
  }
  if (s === "D") {
    const hit = f >= 496;
    const t = ramp(f, 498, 510, easeOut);
    out.push(pigA("pig", [0.6, 0.3, -0.3], { dir: -1, mode: hit ? "dead" : "stand", expr: "shock", blink: 0 }, 1.0, { roll: hit ? -1.4 * t : 0 }));
    if (f >= 494 && f < 516) out.push(fx("pf", "p" + q((f - 494) / 22, 0.06), K.puff((f - 494) / 22), [0.4, 0.3, 0.2], 1.6, 500, 500));
    if (f >= 494 && f < 506) out.push(fx("bu", "b" + q((f - 494) / 12, 0.08), K.burst((f - 494) / 12), [0.6, 0.6, -0.1], 2.2, 500, 500));
  }
  if (s === "E") {
    out.push(person("brit", K.BRIT, [2.5, 0.3, 3], { expr: "stern", armR: "out", look: -0.5, seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) }));
    out.push(person("farmerE", K.FARMER, [0.6, 0.3, -1.5], { expr: "nervous", armL: "hip", look: 0.5, seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5) }));
  }
  if (s === "F") {
    out.push(person("usoff", K.US(0), [-48, 0, 26], { expr: f < 600 ? "stern" : "grin", armR: "raise", heldR: K.handFlagUS, kx: "fl", seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9) }));
    out.push(person("farmerF", K.FARMER, [-46.5, 0, 22], { expr: "grin", armL: "up", seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5) }));
  }
  if (s === "G" || s === "H") {
    out.push(fx("fUS2", "u" + q((f / 30) % 1, 0.1), K.flagUS((f / 30) % 1), [-44, 0, 22], 5, 400, 600));
    if (s === "H") {
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
        const w = walk(f, 750 + r * 8 + i * 2, 1.7, 2.0), left = Math.max(0, 6 - w.dist);
        const x = -54 + i * 1.7 + r * 0.6 - left, z = 27 + r * 2.2;
        out.push(person("s" + r + i, K.US(r + i), [x, 0, z], { mode: left > 0 ? "march" : "stand", phase: (w.phase + i * 0.13) % 1, facing: left > 0 ? 1 : 0, look: left > 0 ? 1 : 0, expr: "stern", seed: 20 + r * 6 + i, blink: blinkAt(f, 20 + r * 6 + i) }));
      }
    }
  }
  if (s === "J") {
    const shake = f >= 1000 && f < 1060 ? Math.sin((f - 1000) * 0.35) : 0;
    out.push(person("adm", K.ADMIRAL, [0, -0.05, 124], { expr: f < 1080 ? "stern" : "smile_closed", armL: "hip", armR: f >= 1080 ? "out" : "hip", look: shake, headTilt: shake * 4, seed: 11, blink: blinkAt(f, 11), tilt: br(f, 11) }));
  }
  if (s === "K") {
    const yawn = f >= 1200 && f < 1250;
    out.push(person("usK", K.US(1), [8.2, 0, 56], { mode: "sit", expr: yawn ? "dazed" : "neutral", armR: yawn ? "up" : undefined, seed: 30, blink: blinkAt(f, 30), tilt: br(f, 30) }));
    out.push(person("ukK", K.UK(0), [13, 0, 52.5], { mode: "sit", expr: f > 1264 ? "dazed" : "smile", seed: 31, blink: blinkAt(f, 31), tilt: br(f, 31) }));
    out.push(fx("fK1", "u" + q((f / 30) % 1, 0.1), K.flagUS((f / 30) % 1), [5.8, 0, 50], 4, 400, 600));
    out.push(fx("fK2", "k" + q((f / 30) % 1, 0.1), K.flagUK((f / 30) % 1), [16, 0, 45], 4, 400, 600));
  }
  if (s === "L") {
    const up = 0.9 + 0.12 * Math.sin((f - 1311) * 0.08) + 0.4 * ramp(f, 1311, 1438);
    out.push(fx("wg", "w" + q(((f - 1311) / 30) % 1, 0.1), K.wings(((f - 1311) / 30) % 1), [0, up + 0.1, -0.05], 1.5, 600, 600));
    out.push(pigA("pigL", [0, up, 0], { dir: 1, mode: "stand", expr: "happy", blink: blinkAt(f, 3) }, 1.1, { blob: false }));
    out.push(fx("ha", "h" + q(((f - 1311) / 40) % 1, 0.1), K.halo(((f - 1311) / 40) % 1), [0.35, up + 0.85, 0.05], 0.9, 600, 600));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 80) out.push({ text: "WAR OVER\nA PIG?", y: 250, size: 140, alpha: f < 70 ? 1 : 1 - (f - 70) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 110 && f < 210) out.push({ text: "SAN JUAN ISLAND\n1859", y: 250, size: 100, alpha: Math.min(1, (f - 110) / 8, (210 - f) / 6) });
  if (f >= 220 && f < 287) out.push({ text: "USA  VS  BRITAIN", y: 250, size: 96, color: "#ffe066", alpha: Math.min(1, (f - 220) / 6) });
  if (f >= 494 && f < 524) out.push({ text: "BANG!", y: 300, size: 170, color: "#ff6b5a", scale: 1 + 0.2 * Math.max(0, 1 - (f - 494) / 5) });
  if (f >= 600 && f < 655) out.push({ text: "CALL\nTHE ARMY!", y: 260, size: 110, alpha: Math.min(1, (f - 600) / 6) });
  if (f >= 656 && f < 750) out.push({ text: "GUESS:\nHOW MANY\nSOLDIERS?", y: 300, size: 104, color: "#ffe066", alpha: Math.min(1, (f - 656) / 6), scale: 1 + 0.08 * Math.max(0, 1 - (f - 656) / 6) });
  if (f >= 755 && f < 902) { const n = Math.round(461 * ramp(f, 755, 826, (t) => 1 - Math.pow(1 - t, 2))); out.push({ text: (f >= 826 ? "461" : String(n)) + "\nSOLDIERS", y: 250, size: 130 }); }
  if (f >= 830 && f < 902) out.push({ text: "+14 CANNONS", y: 480, size: 92, color: "#ffe066", alpha: Math.min(1, (f - 830) / 5) });
  if (f >= 908 && f < 970) out.push({ text: "WARSHIPS", y: 250, size: 120, color: "#ff6b5a", alpha: Math.min(1, (f - 908) / 6) });
  if (f >= 1085 && f < 1160) out.push({ text: "“A SQUABBLE\nABOUT A PIG”", y: 240, size: 96, alpha: Math.min(1, (f - 1085) / 6) });
  if (f >= 1264 && f < 1311) { const y = 1860 + Math.min(12, Math.floor((f - 1264) / 3.7)); out.push({ text: String(y), y: 250, size: 150, color: "#ffe066" }); out.push({ text: "12 YEARS", y: 420, size: 90 }); }
  return out;
};
