// "The Day It Rained Meat in Kentucky" — 1333 frames (44.4 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1333;
const X = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 140, light: "day", sunAt: [2, 0, 3], shadowR: 14 },
  { id: "B", a: 141, b: 288, light: "day", sunAt: [-4, 0, -2], shadowR: 30 },
  { id: "C", a: 289, b: 451, light: "day", sunAt: [1, 0, 3], shadowR: 16 },
  { id: "D", a: 452, b: 529, light: "day", sunAt: [24, 0, 0], shadowR: 50 },
  { id: "E", a: 530, b: 714, light: "day", sunAt: [10.7, 0, 5.2], shadowR: 10 },
  { id: "F", a: 715, b: 765, light: "day", sunAt: [10, 0, 5], shadowR: 10 },
  { id: "G", a: 766, b: 897, light: "interior", sunAt: [X, 0, 0], shadowR: 6 },
  { id: "H", a: 898, b: 999, light: "day", sunAt: [4, 0, 6], shadowR: 10 },
  { id: "I", a: 1000, b: 1176, light: "day", sunAt: [5, 0, 0], shadowR: 20 },
  { id: "J", a: 1177, b: 1332, light: "day", sunAt: [10.7, 0, 5.2], shadowR: 10 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [140.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 105, a: 0.8 }, { f: 1000, a: 0.8 }, { f: 1256, a: 0.7 }];
export const worldAt = () => ({});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [3.2, 1.75, 9.4], [1.3, 1.9, 3.4], 42), C(140, [3.1, 1.7, 9.2], [1.3, 1.9, 3.4], 41, 2)],
  B: [C(141, [14, 5, 22], [-4, 2.5, -2], 44), C(288, [10, 4, 18], [-3, 2.2, -1], 43, 1)],
  C: [C(289, [2.4, 1.6, 10], [0.5, 16, -3], 50), C(400, [2.4, 1.6, 9.6], [0.8, 12, -2], 48), C(451, [2.8, 1.7, 8.4], [1.3, 1.9, 3.4], 42, 2, easeOut)],
  D: [C(452, [34, 26, 44], [24, 0, 2], 46), C(529, [28, 22, 38], [22, 0, 2], 46, 1)],
  E: [C(530, [12.7, 1.8, 11.3], [10.8, 1.9, 5.3], 40), C(714, [12.4, 1.8, 10.3], [10.8, 1.95, 5.3], 38)],
  F: [C(715, [12, 0.7, 10], [8, 18, -8], 50), C(765, [12, 0.7, 10], [7, 19, -9], 48, 2)],
  G: [C(766, [X + 1.0, 1.9, 7.0], [X + 0.6, 1.35, 0], 42), C(897, [X + 0.9, 1.85, 6.2], [X + 0.6, 1.35, 0], 40, -1)],
  H: [C(898, [5.8, 1.8, 10.2], [4, 1.9, 6], 40), C(999, [5.6, 1.85, 9.6], [4, 2.0, 6], 38)],
  I: [C(1000, [5, 1.5, 14], [5, 16, -4], 54), C(1176, [5, 1.5, 13], [5, 17, -4], 50, 3)],
  J: [C(1177, [12.7, 1.8, 11.3], [10.8, 1.9, 5.3], 40), C(1256, [12.6, 1.8, 11.0], [10.8, 1.9, 5.3], 40), C(1332, [11.9, 1.88, 8.6], [10.8, 1.95, 5.3], 34, 4)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 6.2, 11]], B: [[141, 25, 0]], C: [[289, 40, 0], [400, 30, 0], [451, 5.3, 10]], D: [[452, 40, 0]], E: [[530, 6.2, 11]], F: [[715, 30, 0]], G: [[766, 7.0, 8]],
  H: [[898, 4.6, 11]], I: [[1000, 30, 0]], J: [[1177, 6.2, 11], [1332, 3.5, 13]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const hsh = (n) => { const x = Math.sin(n * 91.345 + 3.1) * 47453.5453; return x - Math.floor(x); };
// falling chunks around a centre; each loops from top to ground
const rain = (out, f, f0, cx, cz, spread, n, top, tag, speed = 0.06, size = 0.22) => {
  for (let i = 0; i < n; i++) { const per = top / speed, t = ((f - f0) + hsh(i + 7) * per) % per, y = top - t * speed;
    if (f - f0 < hsh(i + 7) * 10) continue;
    const x = cx + (hsh(i + 1) - 0.5) * spread + 0.3 * Math.sin((f + i * 20) * 0.05), z = cz + (hsh(i + 3) - 0.5) * spread;
    out.push(fx(tag + i, "c" + (i % 3), K.chunk(i), [x, Math.max(0.1, y), z], size, 100, 100, { roll: (f * 0.05 + i) % 6.28 })); }
};
const settled = (out, n, cx, cz, sx, sz, tag) => { for (let i = 0; i < n; i++) out.push(fx(tag + i, "c" + (i % 3), K.chunk(i), [cx + (hsh(i + 11) - 0.5) * sx, 0.09, cz + (hsh(i + 13) - 0.5) * sz], 0.35, 100, 100, { flat: true, rotY: hsh(i) * 6 })); };
const MEN = [[10.8, 5.3], [9.6, 3.2]];

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "C") {
    const look = s === "A" || f >= 404;
    out.push(person("mrs", K.CROUCH, [1.3, 0, 3.4], { k: 1.5, expr: s === "A" ? (f < 100 ? "shock" : "dazed") : f >= 404 ? "shock" : "neutral", armR: s === "A" ? "face" : "hold", armL: s === "A" ? "up" : undefined, heldR: s === "A" ? null : K.paddle, kx: s === "A" ? "" : "p", headTilt: s === "C" && !look ? -6 : 0, seed: 2, blink: blinkAt(f, 2), tilt: br(f, 2) }));
    if (s === "A") rain(out, f, -60, 1.6, 3.4, 5, 26, 6, "ra", 0.05);
    else { rain(out, f, 250, 1.0, -1, 9, 40, 22, "rc", 0.1, 0.45); }
  }
  if (s === "B") out.push(person("mrsB", K.CROUCH, [1.0, 0, 2.6], { expr: "smile_closed", armR: "hold", heldR: K.paddle, kx: "p", seed: 2, blink: blinkAt(f, 2), tilt: 2 * Math.sin(f * 0.12) }));
  if (s === "D") { settled(out, 140, 26, 0, 36, 26, "sd"); rain(out, f, 400, 24, 0, 30, 30, 18, "rd", 0.12, 0.6); }
  if (s === "E" || s === "J" || s === "F") {
    settled(out, 30, 10, 4, 8, 6, "se");
    if (s !== "F") {
      const sick = s === "J" && f >= 1256, tasted = s === "J" || f >= 586;
      MEN.forEach(([x, z], v) => out.push(person("man" + v, K.FARMER(v), [x, 0, z], { k: 1.4, expr: sick ? (v ? "pained" : "shock") : s === "J" ? "nervous" : tasted ? (v ? "grin" : "lick") : "smile",
        armR: sick ? "face" : v === 0 && s === "E" ? "hold" : undefined, armL: sick && v ? "face" : s === "E" && f >= 620 && v ? "out" : undefined, heldR: v === 0 && s === "E" ? K.chunkHeld : null, kx: v === 0 && s === "E" ? "m" : "",
        tint: sick ? "#dff2cf" : undefined, seed: 20 + v, blink: blinkAt(f, 20 + v), tilt: br(f, 20 + v) })));
    }
    if (s === "F") rain(out, f, 600, 8, -6, 16, 30, 20, "rf", 0.09, 0.4);
  }
  if (s === "G") {
    out.push(person("sci", K.SCIENTIST, [X + 1.3, 0, -0.3], { k: 1.3, expr: f < 840 ? "neutral" : "nervous", armR: f >= 830 ? "face" : "out", seed: 30, blink: blinkAt(f, 30), tilt: br(f, 30), tint: "#fff4e4" }));
    ["LUNG", "MUSCLE", "CARTILAGE"].forEach((w, i) => { const on = f >= [770, 822, 850][i]; if (on) out.push(fx("lb" + i, w, K.label(w), [X - 0.35 + i * 0.55, 1.28, 0.86], 0.15, 300, 100, { rotY: 0 })); });
  }
  if (s === "H") out.push(person("doc", K.DOCTOR, [4, 0, 6], { k: 1.5, expr: f >= 985 ? "grin" : "stern", armR: f >= 985 ? "up" : "hip", armL: "hip", seed: 40, blink: blinkAt(f, 40), tilt: br(f, 40) }));
  if (s === "I") {
    for (let i = 0; i < 6; i++) { const a = (f - 1000) * 0.012 + (i / 6) * Math.PI * 2, r = 4 + (i % 2) * 2.5, x = 5 + Math.cos(a) * r, z = -4 + Math.sin(a) * r * 0.5, y = 15 + (i % 3) * 2;
      const sick = (i === 0 && f >= 1036) || f >= 1090 + i * 6;
      out.push(fx("v" + i, "v" + q((f * 0.04 + i * 0.3) % 1, 0.1) + (sick ? "s" : "") + (blinkAt(f, 50 + i) >= 0.5 ? "b" : ""), K.vulture({ phase: (f * 0.04 + i * 0.3) % 1, sick, blink: blinkAt(f, 50 + i) }), [x, y, z], 4.5, 600, 600));
      if (sick) for (let k = 0; k < 4; k++) { const t = ((f - 1036 + k * 9 + i * 5) % 36) / 36; out.push(fx("vc" + i + "_" + k, "c" + (k % 3), K.chunk(k + i), [x + 0.2 * k - 0.3, y - 1.6 - t * 12, z], 0.8, 100, 100, { roll: t * 5 + k })); }
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "IT RAINED\nMEAT", y: 250, size: 140, alpha: f < 65 ? 1 : 1 - (f - 65) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 150 && f < 280) out.push({ text: "KENTUCKY, 1876", y: 240, size: 92, alpha: Math.min(1, (f - 150) / 8, (280 - f) / 6) });
  if (f >= 300 && f < 400) out.push({ text: "CLEAR SKY", y: 260, size: 110, alpha: Math.min(1, (f - 300) / 6) });
  if (f >= 624 && f < 714) out.push({ text: f < 650 ? "MUTTON?" : "MUTTON?\nVENISON?", y: 260, size: 104, color: "#ffe066" });
  if (f >= 717 && f < 765) out.push({ text: "GUESS:\nWHERE FROM?", y: 280, size: 108, color: "#ffe066", alpha: Math.min(1, (f - 717) / 6) });
  if (f >= 1000 && f < 1060) out.push({ text: "VULTURES", y: 260, size: 130, color: "#ff6b5a", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1000) / 6) });
  if (f >= 1290) out.push({ text: "WOULD YOU\nTASTE IT?", y: 270, size: 104, color: "#ffe066", alpha: Math.min(1, (f - 1290) / 8) });
  return out;
};
