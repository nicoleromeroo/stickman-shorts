// "The Bear Who Became a Corporal" — 1573 frames (52.4 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1573;
export const SHOTS = [
  { id: "A", a: 0, b: 190, light: "day", sunAt: [2, 0, 0], shadowR: 14 },
  { id: "B", a: 191, b: 387, light: "day", sunAt: [0, 0, 0], shadowR: 20 },
  { id: "C", a: 388, b: 511, light: "day", sunAt: [0, 0, 0], shadowR: 8 },
  { id: "D", a: 512, b: 617, light: "day", sunAt: [0, 0, 0], shadowR: 10 },
  { id: "E", a: 618, b: 828, light: "day", sunAt: [395, 0, -20], shadowR: 30 },
  { id: "F", a: 829, b: 987, light: "day", sunAt: [1, 0, 3], shadowR: 10 },
  { id: "G", a: 988, b: 1157, light: "golden", sunAt: [-399, 0, 0], shadowR: 16 },
  { id: "H", a: 1158, b: 1247, light: "golden", sunAt: [-399, 0, 1], shadowR: 10 },
  { id: "I", a: 1248, b: 1481, light: "day", sunAt: [5, 0, -2], shadowR: 14 },
  { id: "J", a: 1482, b: 1572, light: "day", sunAt: [5, 0, -2], shadowR: 10 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [190.5, 617.5, 987.5, 1247.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
export const BEAT = { fur: 150, adopt: 300, bottle: 470, grew1: 512, grew2: 558, problem: 618, noAnimals: 690, soldier: 829, cap: 846, stamp: 935, crates: 1040, corporal: 1160, truth: 1248, empty: 1395, salute: 1482 };
const KICKS = [{ f: BEAT.grew1 + 2, a: 0.7 }, { f: BEAT.grew2 + 2, a: 1.0 }, { f: BEAT.stamp, a: 1.0 }, { f: BEAT.corporal, a: 0.6 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [-3, 1.62, 3.6], [-3, 1.5, 0], 36), C(140, [4.4, 1.62, 3.6], [4.4, 1.5, 0], 36, 0, (t) => t), C(156, [6.0, 1.85, 4.6], [6.0, 1.75, 0], 38, 2, easeOut), C(190, [6.0, 1.85, 4.3], [6.0, 1.8, 0], 37, 3)],
  B: [C(191, [9, 9, 22], [0, 1.2, -2], 44), C(380, [2.2, 1.5, 5.6], [0.4, 1.0, 0.2], 38, 1)],
  C: [C(388, [0.55, 1.05, 2.7], [0.1, 0.8, 0.3], 36), C(511, [0.45, 1.0, 2.35], [0.1, 0.82, 0.3], 34, 2)],
  D: [C(512, [0.5, 1.2, 3.8], [0.2, 1.0, 0.3], 38), C(540, [0.6, 1.45, 5.2], [0.25, 1.35, 0.3], 40, -2, easeOut), C(558, [0.6, 1.45, 5.2], [0.25, 1.35, 0.3], 40, -2), C(590, [0.7, 1.8, 6.8], [0.3, 1.75, 0.3], 42, 3, easeOut), C(617, [0.7, 1.8, 6.6], [0.3, 1.8, 0.3], 41, 3)],
  E: [C(618, [425, 8, 14], [396, 6, -32], 46), C(680, [395.4, 2.4, -11.2], [391.8, 2.0, -19.0], 42, 0, ss), C(828, [395.1, 2.3, -12.2], [391.8, 2.0, -19.0], 40, 2)],
  F: [C(829, [4.2, 1.9, 8.6], [0.5, 1.5, 2.6], 42), C(935, [3.7, 1.85, 7.6], [0.5, 1.55, 2.6], 39), C(987, [3.5, 1.85, 7.2], [0.5, 1.6, 2.6], 37, 2)],
  G: [C(988, [-395.5, 2.4, 11], [-399, 1.6, -1], 42), C(1157, [-396.8, 1.9, 7.6], [-399, 1.5, 0.8], 38, -2)],
  H: [C(1158, [-397.9, 2.2, 6.4], [-398.8, 2.0, 1.8], 38), C(1247, [-398.1, 2.15, 5.6], [-398.8, 2.05, 1.8], 35, 3)],
  I: [C(1248, [9.5, 2.2, 4.5], [5, 1.4, -2.5], 44), C(1340, [8.2, 2.0, 2.8], [5.4, 1.5, -2.2], 40), C(1440, [6.4, 2.05, 0.6], [5.6, 1.9, -2.2], 34, 2, ss), C(1481, [6.3, 2.05, 0.4], [5.6, 1.95, -2.2], 33, 3)],
  J: [C(1482, [6.3, 2.2, 1.6], [5.6, 2.1, -2.2], 36), C(1572, [6.2, 2.15, 1.1], [5.6, 2.1, -2.2], 34, 2)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.6, 9], [190, 4.3, 9]], B: [[191, 20, 0], [330, 20, 0], [380, 5.6, 6]], C: [[388, 2.5, 11]], D: [[512, 3.8, 6], [600, 6.6, 6]], E: [[618, 40, 0], [680, 7.5, 7]],
  F: [[829, 5.5, 7], [987, 4, 8]], G: [[988, 11, 4], [1157, 7.5, 7]], H: [[1158, 4.6, 11]], I: [[1248, 6, 5], [1440, 2.8, 10]], J: [[1482, 3.8, 11]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };
export const worldAt = (f) => ({});

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const bearA = (id, pos, h, o = {}, k = 1.2) => ({ id, key: id + JSON.stringify(o) + q(h, 0.05), pos, h, k, draw: K.bear(o), blobW: 1.2, tint: o.tint });
const crateHeld = (p, hx, hy) => { p.poly([[hx - 150, hy - 60], [hx + 10, hy - 60], [hx + 10, hy + 60], [hx - 150, hy + 60]], "#8f6a3a", 7); K.txt(p, "AMMO", hx - 70, hy + 2, 34, "#f3e3b0"); };
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    for (let i = 0; i < 6; i++) out.push(person("sA" + i, K.SOLDIER(i), [-3 + i * 1.5, 0, 0], { expr: i % 2 ? "stern" : "neutral", armR: "up", seed: 30 + i, blink: blinkAt(f, 30 + i), tilt: br(f, 30 + i) }));
    out.push(bearA("bearA", [6, 0, 0], 2.7, { cap: true, armR: "salute", expr: f > BEAT.fur ? "happy" : "smile", blink: blinkAt(f, 3) > 0.5 ? 1 : 0, tilt: q(br(f, 3), 0.5) }, 1.5));
  }
  if (s === "B" || s === "C" || s === "D") {
    const h = s === "D" ? (f < BEAT.grew2 ? lerp(1.25, 1.95, spring((f - BEAT.grew1) / 8)) : lerp(1.95, 2.8, spring((f - BEAT.grew2) / 8))) : 1.25;
    out.push(bearA("cub", [0.05, 0, 0.3], h, { bottle: s !== "D" && f > BEAT.bottle - 30, expr: s === "D" ? "happy" : f > BEAT.bottle ? "happy" : "smile", armR: "down", blink: blinkAt(f, 4) > 0.5 ? 1 : 0, tilt: q(br(f, 4) * 2, 0.5) }, s === "C" ? 1.6 : 1.2));
    out.push(person("keeper", K.SOLDIER(1), [1.05, 0, 0.1], { expr: s === "D" ? (f > BEAT.grew2 ? "shock" : "nervous") : "smile", facing: -1, look: s === "D" ? 0 : -1, headTilt: s === "D" ? -8 : 0, seed: 41, blink: blinkAt(f, 41), tilt: br(f, 41), armR: s === "D" && f > BEAT.grew2 ? "up" : undefined }));
    if (s === "B") { out.push(person("s2", K.SOLDIER(2), [-1.6, 0, -1.8], { expr: "grin", seed: 42, blink: blinkAt(f, 42), armR: "up" })); out.push(person("s3", K.SOLDIER(3), [2.6, 0, -2.4], { expr: "smile", seed: 43, blink: blinkAt(f, 43) })); }
  }
  if (s === "E") {
    const no = f >= BEAT.noAnimals - 2;
    out.push(person("officer", K.SOLDIER(0, { jacket: "#4a5a3a", cap: "#3a4a2a", moustache: "#2a1d16", build: "stout" }), [392.2, 0.5, -16.8], { expr: no ? "stern" : "neutral", armL: no ? "raise" : undefined, heldL: no ? K.noAnimals() : null, kx: no ? "no" : "", seed: 50, blink: blinkAt(f, 50), tilt: br(f, 50) }));
    out.push(bearA("bearE", [393.4, 0.5, -18.6], 2.7, { expr: no ? "shock" : "smile", armL: no ? "hug" : "down", armR: no ? "hug" : "down", blink: blinkAt(f, 5) > 0.5 ? 1 : 0, tilt: q(br(f, 5), 0.5) }, 1.3));
    out.push(person("sE", K.SOLDIER(2), [394.6, 0.5, -17.4], { expr: no ? "nervous" : "smile", facing: -1, seed: 51, blink: blinkAt(f, 51) }));
  }
  if (s === "F") {
    const capOn = f >= BEAT.cap, stamped = f >= BEAT.stamp;
    out.push(person("clerk", K.SOLDIER(0, { jacket: "#4a5a3a", cap: "#3a4a2a", moustache: "#2a1d16", build: "stout" }), [1.5, 0, 2.1], { expr: stamped ? "grin" : "neutral", armR: stamped ? "raise" : "hold", heldR: stamped ? K.paybook(true) : K.paybook(false), kx: stamped ? "st" : "ns", seed: 52, blink: blinkAt(f, 52), tilt: br(f, 52) }));
    out.push(bearA("bearF", [-0.7, 0, 3.0], 2.7, { cap: capOn, armR: f > 900 ? "salute" : "down", expr: capOn ? "happy" : "smile", blink: blinkAt(f, 6) > 0.5 ? 1 : 0, tilt: q(br(f, 6), 0.5) }, 1.3));
    if (f >= BEAT.cap - 2 && f < BEAT.cap + 12) { const t = (f - BEAT.cap + 2) / 14; out.push(fx("popF", "p" + q(t, 0.08), K.burst(t), [-0.7, 2.0, 3.1], 1.4, 500, 500)); }
  }
  if (s === "G") {
    const t = ramp(f, 1000, 1150), w = walk(f, 1000, 0.8);
    out.push(bearA("bearG", [lerp(-398.6, -399.2, t), 0, lerp(-1.2, 1.8, t)], 2.7, { cap: true, armR: "carry", crate: "full", expr: "proud", tilt: q(4 * Math.sin(w.phase * Math.PI * 2), 0.5), blink: blinkAt(f, 7) > 0.5 ? 1 : 0 }, 1.3));
    out.push(person("gA", K.SOLDIER(1), [-401.3, 0, 2.3], { expr: "shock", facing: 1, look: 1, seed: 53, blink: blinkAt(f, 53) }));
    out.push(person("gB", K.SOLDIER(3), [-397.1, 0, 3.4], { expr: f > 1080 ? "grin" : "shock", facing: -1, look: -1, armR: f > 1080 ? "up" : undefined, seed: 54, blink: blinkAt(f, 54) }));
    for (let i = 0; i < 5; i++) { const life = ((f - 988 + i * 23) % 110 + 110) % 110; out.push(fx("dust" + i, "d" + q(life / 110, 0.1), K.puff(life / 110), [-420 + i * 9, 25 + life * 0.05, -200], 22, 300, 260)); }
  }
  if (s === "H") {
    out.push(bearA("bearH", [-398.8, 0, 1.8], 2.7, { cap: true, stripes: true, armR: "salute", expr: "proud", blink: blinkAt(f, 8) > 0.5 ? 1 : 0, tilt: q(br(f, 8), 0.5) }, 1.6));
    if (f >= BEAT.corporal - 2 && f < BEAT.corporal + 14) { const t = (f - BEAT.corporal + 2) / 16; out.push(fx("popH", "p" + q(t, 0.08), K.burst(t, "#ffe27a"), [-398.2, 2.0, 2.0], 1.6, 500, 500)); }
  }
  if (s === "I" || s === "J") {
    const t = ramp(f, 1300, 1420), w = walk(f, 1300, 0.8), moving = s === "I" && f >= 1300 && f < 1420;
    const pos = s === "J" ? [5.6, 0, -2.2] : [lerp(2.6, 5.6, t), 0, -2.2];
    out.push(bearA("bearI", pos, 2.7, { cap: true, stripes: true, armR: s === "J" ? "salute" : "carry", crate: s === "J" ? null : "empty", expr: s === "J" ? "happy" : "whistle", tilt: q(moving ? 5 * Math.sin(w.phase * Math.PI * 2) : br(f, 9), 0.5), blink: blinkAt(f, 9) > 0.5 ? 1 : 0 }, 1.5));
    if (s === "I") for (let i = 0; i < 2; i++) out.push(person("haul" + i, K.SOLDIER(i + 2), [2.0 + i * 6.4, 0, -3.0 + i * 0.3], { expr: "pained", armR: "hold", armL: "hold", heldR: crateHeld, kx: "crate", seed: 60 + i, blink: blinkAt(f, 60 + i), tilt: q(3 * Math.sin(f * 0.3 + i), 0.5), mode: "stroll", phase: walk(f, 1248 + i * 9, 0.6).phase }));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "A SOLDIER\nWITH FUR?", y: 260, size: 110, alpha: f < 65 ? 1 : 1 - (f - 65) / 10 });
  if (f >= 1482) out.push({ text: "WOULD YOU\nSALUTE HIM?\nYES OR NO", y: 290, size: 92, color: "#ffe066", alpha: Math.min(1, (f - 1482) / 8) });
  return out;
};
