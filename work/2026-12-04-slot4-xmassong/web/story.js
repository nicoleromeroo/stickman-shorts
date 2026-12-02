// "The Christmas Song That Took 25 Years to Hit No. 1" — 1371 frames (45.7 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1371;
const S1 = 1000, B0 = 2000;
export const SHOTS = [
  { id: "A", a: 0, b: 113, light: "day", sunAt: [0, 0, 0], shadowR: 10 },
  { id: "B", a: 114, b: 214, light: "day", sunAt: [0, 0, -3], shadowR: 24 },
  { id: "C", a: 215, b: 305, light: "interior", sunAt: [B0, 0, -2], shadowR: 7 },
  { id: "D", a: 306, b: 405, light: "night", sunAt: [S1, 0, -5], shadowR: 14 },
  { id: "E", a: 406, b: 540, light: "interior", sunAt: [B0, 0, -2], shadowR: 7 },
  { id: "F", a: 541, b: 645, light: "night", sunAt: [S1, 0, -5], shadowR: 14 },
  { id: "G", a: 646, b: 764, light: "interior", sunAt: [B0, 0, -2], shadowR: 7 },
  { id: "H", a: 765, b: 865, light: "night", sunAt: [S1, 0, -10], shadowR: 10 },
  { id: "I", a: 866, b: 960, light: "night", sunAt: [S1, 0, -11], shadowR: 10 },
  { id: "J", a: 961, b: 1088, light: "night", sunAt: [S1, 0, -11], shadowR: 10 },
  { id: "K", a: 1089, b: 1140, light: "night", sunAt: [S1, 0, -11], shadowR: 8 },
  { id: "L", a: 1141, b: 1286, light: "night", sunAt: [S1 - 2, 0, 2], shadowR: 10 },
  { id: "M", a: 1287, b: 1370, light: "night", sunAt: [S1 - 1, 0, -2], shadowR: 18 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [214.5, 764.5, 1140.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { admit: 76, hit: 266, no: 373, dec: 425, jan: 487, gone: 511, tops: 801, diamond: 1046, twist: 1089, sixty: 1233, last: 1362 };
const KICKS = [{ f: BEAT.no, a: 0.6 }, { f: BEAT.tops + 1, a: 0.9 }, { f: BEAT.diamond, a: 0.5 }, { f: BEAT.last, a: 0.6 }];
const cashAt = (f) => (f < 1141 ? 0 : ramp(f, 1150, 1262, easeOut));
export const worldAt = (f) => ({ cash: cashAt(f) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const TOP = [S1, 4.5, -11.7];
const CAMS = {
  A: [C(0, [0.45, 1.75, 3.4], [0.05, 1.7, 0], 36, 2), C(70, [0.35, 1.72, 2.9], [0.05, 1.72, 0], 35, 0), C(113, [0.3, 1.7, 2.7], [0.05, 1.72, 0], 34, -1)],
  B: [C(114, [2.2, 1.8, 6.5], [0.5, 1.8, -2], 42, 0), C(214, [3.6, 4.6, 7.0], [1.0, 2.0, -5], 46, -2, ss)],
  C: [C(215, [B0 + 0.6, 1.45, 2.4], [B0 + 0.4, 1.2, -2.6], 42, 0), C(305, [B0 + 0.5, 1.35, 1.0], [B0 + 0.4, 1.15, -2.6], 40, 2, ss)],
  D: [C(306, [S1 + 3.4, 1.2, 5.8], [S1, 2.3, -4.5], 46, 0), C(370, [S1 + 3.0, 1.5, 5.0], [S1, 2.6, -4.5], 44, 0), C(380, [S1 + 2.8, 1.6, 4.6], [S1, 2.4, -4.5], 42, -3, easeOut), C(405, [S1 + 2.9, 1.3, 5.2], [S1, 1.8, -3], 44, -2)],
  E: [C(406, [B0 + 0.6, 1.5, 1.9], [B0 + 0.35, 1.3, -2.6], 40, 0), C(540, [B0 + 0.45, 1.45, 1.2], [B0 + 0.35, 1.3, -2.6], 39, -1, ss)],
  F: [C(541, [S1 + 1.6, 1.0, 4.6], [S1 - 0.2, 0.9, 1.6], 42, 0), C(580, [S1 + 1.9, 1.3, 5.2], [S1, 1.6, -2], 44, 0, ss), C(645, [S1 + 2.2, 5.4, -4.8], [S1, 6.0, -11.7], 44, 2, ss, [[S1 + 2.6, 3.8, 1.0]])],
  G: [C(646, [B0 + 1.1, 1.95, -1.3], [B0 + 1.1, 1.92, -2.98], 40, 0), C(764, [B0 + 1.08, 1.94, -1.6], [B0 + 1.1, 1.92, -2.98], 38, 2, ss)],
  H: [C(765, [S1 + 2.6, 4.3, -4.6], [S1, 4.4, -10.8], 42, 0), C(800, [S1 + 2.3, 4.7, -6.2], [S1, 5.0, -11.5], 42, 0, ss), C(820, [S1 + 1.9, 5.1, -7.4], [S1, 5.2, -11.7], 38, 3, easeOut), C(865, [S1 + 1.8, 5.2, -7.8], [S1, 5.2, -11.7], 37, 3)],
  I: [C(866, [S1 + 3.4, 5.6, -8.4], [S1, 5.0, -11.7], 44, 0), C(960, [S1 - 3.2, 5.8, -8.3], [S1, 5.0, -11.7], 44, 0, ss, [[S1, 6.2, -7.0]])],
  J: [C(961, [S1 + 0.9, 5.5, -6.6], [S1 + 0.3, 5.1, -11.7], 46, 0), C(1088, [S1 + 0.8, 5.4, -7.3], [S1 + 0.3, 5.1, -11.7], 44, -1, ss)],
  K: [C(1089, [S1 + 0.5, 5.15, -9.6], [S1 - 0.05, 5.1, -11.6], 38, 0), C(1140, [S1 + 0.35, 5.12, -10.2], [S1 - 0.05, 5.1, -11.6], 34, -4, ss)],
  L: [C(1141, [S1 - 0.6, 1.6, 6.8], [S1 - 2.3, 1.2, 2.0], 42, 0), C(1286, [S1 - 0.9, 1.9, 6.0], [S1 - 2.3, 1.5, 2.0], 40, 1, ss)],
  M: [C(1287, [S1 - 0.6, 1.2, 7.6], [S1 - 2.7, 3.2, -8], 52, 0), C(1340, [S1 - 0.7, 1.22, 7.3], [S1 - 2.7, 3.15, -8], 51, 1, ss), C(1370, [S1 - 0.8, 1.25, 7.0], [S1 - 2.7, 3.1, -8], 50, -3, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.1, 11]], B: [[114, 8, 0]], C: [[215, 4.8, 8], [305, 3.7, 9]], D: [[306, 9, 0]], E: [[406, 4.5, 8], [540, 3.9, 9]], F: [[541, 3.2, 8], [580, 6, 0]],
  G: [[646, 1.7, 10], [764, 1.4, 10]], H: [[765, 6, 0], [820, 4.2, 6]], I: [[866, 4.5, 4]], J: [[961, 5.1, 6], [1088, 4.4, 7]], K: [[1089, 2.1, 12], [1140, 1.6, 12]],
  L: [[1141, 5.2, 7], [1286, 4.4, 8]], M: [[1287, 5.9, 4], [1370, 5.2, 5]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
// the note mascot
const note = (id, pos, f, expr, o = {}) => ({ id, key: "n" + expr + q(o.squash ?? 0, 0.25), draw: K.noteGuy(expr, o.squash ?? 0), pos, h: o.h ?? 1.45, cw: 500, ch: 700, k: o.k ?? 0.9,
  roll: o.roll ?? 0.04 * Math.sin(f * 0.11), blob: o.blob, shadow: o.shadow, ground: o.ground });
// stairs: step i top y = 0.45(i+1), centre z = -1.3 i; floor in front = step -1 (y 0, z 1.3)
const stepPos = (i, xo = 0) => [S1 + xo, i < 0 ? 0 : 0.45 * (i + 1), i < 0 ? 1.5 : -1.3 * i + 0.1];
/** hop along a schedule [[frame, step], ...]; 9-frame arcs; returns {pos, air, land} */
const hopAt = (f, sched, dur = 9, xo = 0) => {
  let k = 0; while (k < sched.length - 1 && f >= sched[k + 1][0]) k++;
  const [f0, s0] = sched[k];
  if (k === 0 || f >= sched[k][0] + dur) {
    const p = stepPos(s0, xo), land = k > 0 ? clamp(1 - (f - sched[k][0] - dur) / 6) : 0;
    return { pos: p, air: false, land: f - sched[k][0] - dur < 6 && k > 0 ? land : 0 };
  }
  const prev = sched[k - 1][1], t = (f - f0) / dur, a = stepPos(prev, xo), b = stepPos(s0, xo);
  return { pos: [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + 0.55 * Math.sin(Math.PI * t), lerp(a[2], b[2], t)], air: true, land: 0 };
};
const notesFrom = (out, f, f0, src, n, spread, life = 50, scale = 1) => {
  for (let i = 0; i < n; i++) {
    const t0 = f0 + i * 5; if (f < t0) continue; const t = ((f - t0) % life) / life;
    const a = i * 2.4;
    out.push(fx("mn" + i, "mn" + (i % 4), K.miniNote(i), [src[0] + Math.cos(a) * spread * t + 0.1 * Math.sin(f * 0.2 + i), src[1] + t * 1.2 * scale, src[2] + Math.sin(a) * spread * 0.4 * t], 0.28 * scale * (t < 0.15 ? t / 0.15 : 1 - Math.max(0, t - 0.8) / 0.2), 200, 260, { roll: 0.3 * Math.sin(f * 0.15 + i) }));
  }
};
const snow = (out, f, c, w, d, top, n, sz = 0.07) => {
  for (let i = 0; i < n; i++) { const r1 = (i * 0.6180339) % 1, r2 = (i * 0.7548777) % 1, sp = 0.025 + 0.02 * r2; const y = top - (((f * sp + r2 * top) % top)); out.push(fx("sf" + i, "sf", K.flake(), [c[0] + (r1 - 0.5) * w + 0.15 * Math.sin(f * 0.05 + i), c[1] + y, c[2] + (r2 - 0.5) * d], sz, 100, 100)); }
};

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "B") {
    const admit = f >= BEAT.admit - 2;
    const bob = admit ? 4 * Math.sin((f - BEAT.admit) * 0.42) : 0;
    out.push(person("teen", K.TEEN, [0.05, 0.12, 0], { seed: 3, blink: blinkAt(f, 3), expr: f < 20 ? "neutral" : !admit ? "pained" : f < BEAT.admit + 10 ? "smile_closed" : "grin",
      tilt: br(f, 3) + bob, headTilt: admit ? bob * 1.4 : -3, look: admit ? 0 : -0.5, armR: "hold", heldR: K.phoneHeld(), armL: !admit && f > 20 ? "face" : undefined, blush: admit ? 0.35 : 0, kx: "ph" }));
    notesFrom(out, f, 0, [-0.75, 2.55, -1.0], s === "A" ? 8 : 10, s === "A" ? 1.4 : 2.0, 46, s === "A" ? 1 : 1.3);
    if (s === "B") {
      const spots = [[-2.4, 0.12, -0.6], [2.3, 0.12, -1.6], [-4.0, 0.06, -3.4], [3.8, 0.06, -4.6], [0.9, 0.06, -5.6]];
      spots.forEach((p, i) => { const b = 4 * Math.sin((f + i * 9) * 0.42); out.push(person("tw" + i, K.TOWN[i], p, { seed: 7 + i, blink: blinkAt(f, 7 + i), expr: i % 2 ? "smile_closed" : "grin", tilt: b, headTilt: b * 1.2, armR: i === 2 ? "raise" : undefined, armL: i === 4 ? "raise" : undefined })); });
      snow(out, f, [1, 0, -2], 16, 14, 7, 46, 0.1);
    } else snow(out, f, [0, 0, -0.5], 5, 5, 3.4, 26, 0.05);
  }
  if (s === "C") { // 1994: the boombox blasts notes
    notesFrom(out, f, 218, [B0 + 0.1, 1.05, -2.3], 10, 1.6, 44, 1);
    out.push(fx("cal", "c1994", K.calCard("YEAR", "1994"), [B0 + 0.85, 1.5, -2.98], 0.62, 500, 500, { rotY: 0 }));
    if (f >= BEAT.hit - 2 && f < BEAT.hit + 18) out.push(fx("bst", "b" + q((f - BEAT.hit + 2) / 20, 0.05), K.burst(clamp((f - BEAT.hit + 2) / 20)), [B0 + 0.1, 0.75, -2.2], 1.3, 600, 600));
    out.push(note("nC", [B0 + 0.1, 1.18, -2.55], f, f >= BEAT.hit ? "laugh" : "grin", { h: 0.5, squash: f >= BEAT.hit && f < BEAT.hit + 6 ? 1 - (f - BEAT.hit) / 6 : 0 }));
  }
  if (s === "D") { // climbs, gets stopped, tumbles back down
    const up = [[306, -1], [312, 0], [324, 1], [336, 2], [348, 3], [360, 4]];
    const down = [[384, 3], [390, 2], [396, 1], [402, 0]];
    const sched = f < 384 ? up : [[383, 4], ...down];
    const h = hopAt(f, sched, f < 384 ? 9 : 6, -0.4);
    const expr = f < 366 ? "grin" : f < BEAT.no ? "smile" : f < 384 ? "shock" : "sad";
    out.push(note("nD", h.pos, f, expr, { squash: h.land, roll: f >= 384 ? 0.5 * Math.sin(f * 0.6) : undefined }));
    if (f >= BEAT.no - 1) out.push(fx("x", "x", K.redX(), [S1 - 0.4, 0.45 * 6 + 0.2, -1.3 * 5 + 0.4], 1.5 * ramp(f, BEAT.no - 1, BEAT.no + 5, back), 400, 400));
  }
  if (s === "E") { // every December back, every January gone
    const jan = f >= BEAT.jan - 6, flip = clamp((f - (BEAT.jan - 6)) / 6);
    out.push(fx("cal", "c" + (jan ? "J" : "D") + q(flip < 1 ? flip : 0, 0.25), jan ? K.calCard("MONTH", "JAN", flip < 1 ? flip : 0) : K.calCard("MONTH", "DEC", 0, true), [B0 + 0.85, 1.5, -2.98], 0.62, 500, 500, { rotY: 0 }));
    const present = f >= BEAT.dec - 2 && f < BEAT.gone;
    if (present) { const pt = ramp(f, BEAT.dec - 2, BEAT.dec + 6, back); out.push(note("nE", [B0 + 0.1, 1.18, -2.55], f, "grin", { h: 0.5 * pt })); notesFrom(out, f, BEAT.dec, [B0 + 0.1, 1.2, -2.3], 6, 1.2, 40, 0.9); }
    if (f >= BEAT.dec - 2 && f < BEAT.dec + 12) out.push(fx("bE", "b" + q((f - BEAT.dec + 2) / 14, 0.05), K.burst(clamp((f - BEAT.dec + 2) / 14)), [B0 + 0.1, 1.0, -2.3], 0.9, 600, 600));
    if (f >= BEAT.gone && f < BEAT.gone + 16) out.push(fx("pE", "p" + q((f - BEAT.gone) / 16, 0.05), K.puff((f - BEAT.gone) / 16), [B0 + 0.1, 1.05, -2.4], 0.8, 600, 600));
    if (!jan) for (let i = 0; i < 14; i++) { const r1 = (i * 0.618) % 1, y = 1.0 - ((f * 0.012 + r1) % 1) * 1.0; out.push(fx("wf" + i, "sf", K.flake(), [B0 - 1.3 + (r1 - 0.5) * 1.2, 1.5 + y, -2.94], 0.05, 100, 100)); }
  }
  if (s === "F") { // at the bottom, looking up
    out.push(note("nF", [S1 - 0.2, 0, 1.7], f, "sad", { roll: 0.02 * Math.sin(f * 0.1) }));
  }
  if (s === "G") { // years flip 1994 -> 2019
    const n = Math.min(25, Math.floor(clamp((f - 652) / 62) * 25)), fl = (((f - 652) / 62) * 25) % 1;
    const flipping = f > 652 && n < 25;
    const y = 1994 + n;
    out.push(fx("cal", "g" + y, n >= 25 ? K.calCard("DECEMBER", "2019", 0, true) : K.calCard("YEAR", String(y), 0), [B0 + 1.1, 1.57, -2.97], 0.7, 500, 500, { rotY: 0 }));
  }
  if (s === "H" || s === "I" || s === "J" || s === "K") {
    const sched = [[765, 7], [781, 8], [792, 9]];
    const h = s === "H" ? hopAt(f, sched, 9) : { pos: stepPos(9), land: 0 };
    const expr = s === "K" ? (f < 1100 ? "smile" : "smirk") : s === "H" ? (f < BEAT.tops ? "grin" : "laugh") : s === "J" && f >= BEAT.diamond ? "laugh" : "grin";
    const bob = s === "I" ? 0.04 * Math.abs(Math.sin(f * 0.3)) : 0;
    out.push(note("nH", [h.pos[0] - 0.15, h.pos[1] + bob, h.pos[2]], f, expr, { squash: h.land }));
    if (s === "H" && f >= BEAT.tops - 1 && f < BEAT.tops + 24) out.push(fx("bH", "b" + q((f - BEAT.tops + 1) / 24, 0.04), K.burst(clamp((f - BEAT.tops + 1) / 24), "#ffe066"), [S1, 4.6, -11.4], 2.6, 600, 600));
    if ((s === "H" && f >= BEAT.tops) || s === "I" || s === "J") for (let i = 0; i < 24; i++) { // confetti
      const t0 = BEAT.tops + (i % 6) * 2, t = Math.max(0, f - t0), r1 = (i * 0.618) % 1, r2 = (i * 0.754) % 1;
      const y = 7.6 + 1.2 * r2 - ((t * (0.035 + 0.02 * r1)) % 4.2);
      out.push(fx("cf" + i, "cf" + (i % 4), K.miniNote(i), [S1 + (r1 - 0.5) * 4.2, y, -11.7 + (r2 - 0.5) * 3], 0.18, 200, 260, { roll: t * 0.1 + i }));
    }
    if (s === "I") snow(out, f, [S1, 0, -11], 7, 6, 8, 34, 0.08);
    if (s === "J" || s === "K") { const pt = ramp(f, 975, 1000, back); if (pt > 0.01) out.push(fx("dia", "dia", K.diamond(), [S1 + 0.75, 4.5, -11.6], 0.95 * pt, 400, 520, { shadow: true })); }
    if (s === "J" && f >= BEAT.diamond - 2 && f < BEAT.diamond + 18) out.push(fx("bJ", "b" + q((f - BEAT.diamond + 2) / 20, 0.05), K.burst(clamp((f - BEAT.diamond + 2) / 20), "#bff4ff"), [S1 + 0.75, 4.6, -11.5], 1.8, 600, 600));
  }
  if (s === "L" || s === "M") { // the money pile — before it was ever No. 1
    const c = cashAt(f), topY = 1.32 * c;
    const expr = s === "M" ? (f >= BEAT.last - 2 ? "wink" : "smirk") : f < 1180 ? "shock" : "laugh";
    out.push(note("nL", [S1 - 2.3, Math.max(0, topY - 0.08), 2.0], f, expr, { blob: false }));
    if (s === "L") for (let i = 0; i < 22; i++) {
      const t0 = 1150 + i * 5; if (f < t0) continue; const t = f - t0, r1 = (i * 0.618) % 1, r2 = (i * 0.754) % 1;
      const y = 4.2 - t * 0.06; if (y < topY * 0.8) continue;
      out.push(fx("$" + i, "$" + (i % 2), K.cash(i), [S1 - 2.3 + (r1 - 0.5) * 2.6 + 0.2 * Math.sin(t * 0.2 + i), y, 2.0 + (r2 - 0.5) * 1.6], 0.24, 200, 120, { roll: 0.5 * Math.sin(t * 0.15 + i) }));
    }
    if (s === "M" && f >= BEAT.last - 2) out.push(fx("bM", "b" + q((f - BEAT.last + 2) / 10, 0.1), K.burst(clamp((f - BEAT.last + 2) / 10), "#ffe066"), [S1 - 2.0, 1.9, 2.1], 0.7, 600, 600));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pop = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 72) out.push({ text: "THIS SONG\nAGAIN?", y: 260, size: 150, alpha: f < 62 ? 1 : 1 - (f - 62) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 116 && f < 208) out.push({ text: "ALL I WANT FOR\nCHRISTMAS IS YOU", y: 250, size: 92, color: "#ffe066", alpha: fade(116, 208) });
  if (f >= 220 && f < 262) out.push({ text: "1994", y: 260, size: 170, alpha: fade(220, 262), scale: pop(220) });
  if (f >= 267 && f < 303) out.push({ text: "BIG HIT", y: 260, size: 150, color: "#ffe066", alpha: fade(267, 303), scale: pop(267) });
  if (f >= 310 && f < 370) out.push({ text: "#1 IN THE US?", y: 250, size: 116, alpha: fade(310, 370) });
  if (f >= BEAT.no && f < 403) out.push({ text: "NO.", y: 250, size: 190, color: "#ff5a4a", alpha: fade(BEAT.no, 403), scale: pop(BEAT.no) });
  if (f >= 556 && f < 643) { out.push({ text: "GUESS:\nHOW MANY YEARS\nUNTIL #1?", y: 290, size: 96, color: "#ffe066", alpha: fade(556, 643), scale: pop(556) }); out.push({ text: "comment a number", y: 500, size: 60, alpha: fade(564, 643) }); }
  if (f >= 650 && f < 700) out.push({ text: "25 YEARS", y: 250, size: 160, color: "#ffe066", alpha: fade(650, 700), scale: pop(650) });
  if (f >= 803 && f < 862) out.push({ text: "#1!", y: 560, size: 210, color: "#ffe066", alpha: fade(803, 862), scale: pop(803) });
  if (f >= 897 && f < 958) { const yr = 2020 + Math.min(5, Math.floor((f - 897) / 9)); out.push({ text: "EVERY CHRISTMAS", y: 470, size: 84, alpha: fade(897, 958) }); out.push({ text: String(yr), y: 590, size: 140, color: "#ffe066", alpha: fade(897, 958), scale: (f - 897) % 9 < 2 ? 1.08 : 1 }); }
  if (f >= 1048 && f < 1086) out.push({ text: "FIRST HOLIDAY SONG\nCERTIFIED DIAMOND", y: 540, size: 84, color: "#bff4ff", alpha: fade(1048, 1086), scale: pop(1048) });
  if (f >= 1150 && f < 1284) {
    const n = Math.round(60 * ss(clamp((f - 1160) / 90)));
    out.push({ text: "$" + (n === 0 ? "0" : n + ",000,000") + (n >= 60 ? "+" : ""), y: 250, size: 128, color: "#b8f08a", alpha: fade(1150, 1284), scale: f >= 1250 && f < 1256 ? 1.08 : 1 });
    out.push({ text: "one estimate, by 2017", y: 370, size: 56, alpha: fade(1160, 1284) });
  }
  if (f >= 1300) out.push({ text: "STILL NOT #1", y: 250, size: 130, color: "#ffe066", alpha: Math.min(1, (f - 1300) / 6), scale: pop(1300) });
  return out;
};
