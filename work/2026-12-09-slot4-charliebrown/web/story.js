// "That Christmas Special They Thought Was Ruined" — 1383 frames (46.1 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1383;
const X1 = 1000, X2 = 2000, X3 = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 168, light: "interior", sunAt: [0, 0, -1.5], shadowR: 7 },
  { id: "C", a: 169, b: 285, light: "interior", sunAt: [X1 - 1, 0, -1], shadowR: 8 },
  { id: "D", a: 286, b: 400, light: "interior", sunAt: [X1 + 2, 0, -0.5], shadowR: 7 },
  { id: "E", a: 401, b: 486, light: "candle", sunAt: [X1 + 1.3, 0, 0], shadowR: 5 },
  { id: "F", a: 487, b: 598, light: "interior", sunAt: [X1 - 1.6, 0, -0.6], shadowR: 7 },
  { id: "G", a: 599, b: 695, light: "interior", sunAt: [X1 - 2, 0, -0.6], shadowR: 5 },
  { id: "H", a: 696, b: 760, light: "interior", sunAt: [X2, 0, 0], shadowR: 8 },
  { id: "I", a: 761, b: 872, light: "interior", sunAt: [X2, 0, -1], shadowR: 8 },
  { id: "J", a: 873, b: 992, light: "night", sunAt: [X3, 0, -20], shadowR: 30 },
  { id: "K", a: 993, b: 1157, light: "night", sunAt: [X3, 0, -25], shadowR: 40 },
  { id: "L", a: 1158, b: 1249, light: "interior", sunAt: [X1 - 1, 0, 0], shadowR: 8 },
  { id: "M", a: 1250, b: 1382, light: "interior", sunAt: [0, 0, -1.5], shadowR: 7 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [168.5, 872.5, 1249.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { ruined: 124, y65: 170, six: 238, kids: 286, jazz: 333, laugh: 359, bible: 443, turns: 556, ruin2: 627, bosses: 702, dont: 727, only: 777, sched: 830, guess: 873, fifteen: 1013, half: 1082, emmy: 1176, peabody: 1201, later: 1266, know: 1375 };
const KICKS = [{ f: BEAT.laugh, a: 0.4 }, { f: BEAT.ruin2, a: 0.5 }, { f: BEAT.sched, a: 0.6 }, { f: BEAT.fifteen, a: 0.5 }, { f: BEAT.emmy, a: 0.4 }, { f: BEAT.know, a: 0.4 }];
export const worldAt = (f) => ({ nowOn: true, blink: f > 1300 ? f / 12 : null, tvTone: Math.floor(f / 23) % 3, lit: f < BEAT.fifteen - 20 ? 0 : clamp((f - BEAT.fifteen + 20) / 70) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.25, 1.35, 1.8], [-0.2, 1.0, -1.6], 44, 2), C(100, [0.3, 1.35, 1.35], [-0.05, 1.05, -1.6], 41, 0, ss), C(168, [0.3, 1.3, 0.95], [0.05, 1.1, -1.6], 38, -2, ss)],
  C: [C(169, [X1 + 0.6, 1.75, 2.9], [X1 - 0.6, 1.5, -1.3], 42, 0), C(285, [X1 + 0.3, 1.7, 2.3], [X1 - 0.7, 1.55, -1.3], 40, 1, ss)],
  D: [C(286, [X1 + 1.8, 1.5, 4.3], [X1 + 1.9, 1.2, -0.7], 46, 0), C(400, [X1 + 2.05, 1.5, 3.9], [X1 + 2.15, 1.2, -0.8], 46, -1, ss)],
  E: [C(401, [X1 + 0.4, 1.15, 2.0], [X1 + 0.7, 1.05, -0.3], 38, 0), C(486, [X1 + 0.5, 1.12, 1.45], [X1 + 0.7, 1.08, -0.3], 34, 2, ss)],
  F: [C(487, [X1 - 0.6, 1.6, 3.3], [X1 - 1.6, 1.4, -0.5], 42, 0), C(598, [X1 - 0.8, 1.6, 2.8], [X1 - 1.7, 1.45, -0.5], 40, 0, ss)],
  G: [C(599, [X1 - 1.9, 1.75, 1.6], [X1 - 2.3, 1.75, -0.7], 38, 0), C(695, [X1 - 2.0, 1.78, 0.9], [X1 - 2.3, 1.8, -0.7], 34, 4, ss)],
  H: [C(696, [X2 + 0.2, 1.75, 4.2], [X2, 1.45, -0.3], 46, 0), C(760, [X2 + 0.15, 1.72, 3.8], [X2, 1.45, -0.3], 45, -1, ss)],
  I: [C(761, [X2 + 0.9, 1.75, 2.4], [X2 + 0.1, 1.8, -2.5], 42, 0), C(830, [X2 + 0.6, 1.8, 1.4], [X2, 1.85, -2.5], 40, 0, ss), C(872, [X2 + 0.55, 1.8, 1.25], [X2, 1.85, -2.5], 39, -3, ss)],
  J: [C(873, [X3 + 3, 16, 10], [X3, 0, -26], 46, 0), C(992, [X3 + 2, 9, 4], [X3, 0.5, -22], 46, -1, ss)],
  K: [C(993, [X3 + 2, 9, 4], [X3, 0.5, -22], 46, -1), C(1070, [X3 + 1, 14, 14], [X3, 0, -24], 48, 0, ss), C(1157, [X3, 26, 26], [X3, 0, -28], 50, 2, ss)],
  L: [C(1158, [X1 - 0.6, 1.65, 3.4], [X1 - 1.0, 1.45, 0.0], 42, 0), C(1249, [X1 - 0.7, 1.6, 2.9], [X1 - 1.0, 1.45, 0.0], 40, -2, ss)],
  M: [C(1250, [0.2, 1.4, 1.9], [-0.25, 1.0, -1.6], 44, 0), C(1340, [0.3, 1.35, 0.95], [0.0, 1.1, -1.6], 38, -3, ss), C(1382, [0.3, 1.33, 0.8], [0.05, 1.12, -1.6], 37, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.3, 10], [168, 1.8, 11]], C: [[169, 3.6, 7]], D: [[286, 3.6, 5]], E: [[401, 2.1, 11], [486, 1.6, 12]], F: [[487, 3.6, 7], [598, 3.0, 8]],
  G: [[599, 2.2, 11], [695, 1.6, 12]], H: [[696, 4.4, 5]], I: [[761, 4.8, 6], [830, 4.0, 8]], J: [[873, 12, 0]], K: [[993, 12, 0]], L: [[1158, 3.4, 7]], M: [[1250, 2.6, 10], [1340, 1.6, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const snow = (out, f, c, w, d, top, n, sz = 0.07) => {
  for (let i = 0; i < n; i++) { const r1 = (i * 0.6180339) % 1, r2 = (i * 0.7548777) % 1, sp = 0.03 + 0.02 * r2; const y = top - ((f * sp + r2 * top) % top); out.push(fx("sf" + i, "sf", K.flake(), [c[0] + (r1 - 0.5) * w + 0.2 * Math.sin(f * 0.05 + i), c[1] + y, c[2] + (r2 - 0.5) * d], sz, 100, 100)); }
};
const p0 = (o, id, seed) => (f, pos, opt = {}) => person(id, o, pos, { seed, blink: blinkAt(f, seed), tilt: br(f, seed), ...opt });
const teen = p0(K.YOU_NOW, "teen", 3), you65 = p0(K.YOU65, "you65", 5), anim = p0(K.ANIM, "anim", 7), pianist = p0(K.PIANO, "pian", 9);
const kid = (i) => p0(K.KIDS[i], "kid" + i, 11 + i);
const exec = (i) => p0(K.EXECS[i], "ex" + i, 21 + i);
const notes = (out, f, t0, base, n = 6) => { if (f < t0) return; for (let i = 0; i < n; i++) { const t = ((f - t0 + i * 11) % 60) / 60; if (f - t0 < i * 6) continue; out.push(fx("nt" + i, "nt" + (i % 3), K.note(i), [base[0] + 0.5 * Math.sin(i * 2.1 + t * 3), base[1] + t * 1.4, base[2] + 0.2 * (i % 2)], 0.26 * (1 - 0.3 * t), 200, 260)); } };

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "M") {
    let expr = "smile", armR = "hold";
    if (s === "A") expr = f < BEAT.ruined ? "smile" : "shock";
    else expr = f < 1300 ? "smile_closed" : f < BEAT.know - 2 ? "smile" : "laugh";
    out.push(teen(f, [0.15, 0.45, -1.75], { mode: "sit", ground: 0.45, expr, armR, heldR: K.remoteHeld, look: 0.25, kx: "rem" }));
    if (s === "M") burstAt(out, "bM", f, BEAT.know, [-2.6, 1.2, -1.6], 1.6, "#fff3b0", 14);
  }
  if (s === "C") {
    out.push(you65(f, [X1 - 0.75, 0, -0.55], { expr: f < BEAT.six + 4 ? "neutral" : "nervous", armR: "hold", heldR: K.scriptHeld, look: -0.5, kx: "scr" }));
    if (f >= BEAT.six - 4) { const k = pop(f, BEAT.six - 4, 7); out.push(fx("cal", "cal", K.calendar("6", "MONTHS"), [X1 - 1.55, 2.25, -2.58], 0.95 * k, 400, 520, { roll: 0.05 })); }
    out.push(fx("sb1", "sb1", K.board(0), [X1 - 0.3, 2.35, -2.6], 0.55, 400, 300), fx("sb2", "sb2", K.board(1), [X1 + 0.4, 2.3, -2.6], 0.55, 400, 300, { roll: 0.04 }));
  }
  if (s === "D" || s === "E") {
    if (s === "D") {
      out.push(kid(0)(f, [X1 + 1.25, 0, -0.15], { h: 1.5, expr: "grin", look: 0.25 }));
      out.push(kid(1)(f, [X1 + 1.95, 0, 0.25], { h: 1.45, expr: "smile", look: -0.25 }));
      out.push(kid(2)(f, [X1 + 1.6, 0, -0.75], { h: 1.55, expr: "laugh", armL: "out" }));
      out.push(pianist(f, [X1 + 3.0, 0, -1.25], { expr: f >= BEAT.jazz ? "smile_closed" : "neutral", armL: "hold", armR: "hold", tilt: br(f, 9) + (f >= BEAT.jazz ? 3 * Math.sin(f * 0.35) : 0), look: -0.5 }));
      notes(out, f, BEAT.jazz - 2, [X1 + 3.1, 1.6, -1.1]);
      if (f >= BEAT.laugh - 2) { const k = pop(f, BEAT.laugh - 2, 7); out.push(fx("nolaugh", "nolaugh" + q(k, 0.1), K.noBadge("LAUGH TRACK", k), [X1 + 1.95, 1.6, 1.4], 0.55, 600, 400)); }
    } else {
      out.push(kid(2)(f, [X1 + 0.7, 0, -0.3], { h: 1.55, expr: "smile_closed", armL: "hold", armR: "hold", heldR: K.bookHeld, look: 0, kx: "book" }));
    }
  }
  if (s === "F" || s === "G") {
    const turned = f >= BEAT.turns;
    out.push(anim(f, [X1 - 2.25, 0, -0.55], { facing: turned ? 1 : -1, expr: s === "G" ? (f < BEAT.ruin2 ? "nervous" : "pained") : turned ? "nervous" : "neutral", heldR: turned ? undefined : K.pencilHeld, armR: turned ? (s === "G" ? undefined : "out") : "hold", look: turned ? 0.5 : -0.75, kx: "a" + turned }));
    if (s === "F") out.push(you65(f, [X1 - 1.15, 0, 0.35], { expr: turned ? "neutral" : "smile", look: turned ? -0.75 : 0, armR: "hold", heldR: K.scriptHeld, kx: "scr" }));
    out.push(fx("sb3", "sb3", K.board(2), [X1 - 2.8, 2.3, -2.6], 0.55, 400, 300));
  }
  if (s === "H" || s === "I") {
    const ex = [[X2 - 0.75, 0, -0.9], [X2 + 0.1, 0, 0.35], [X2 + 0.75, 0, -0.5]];
    if (s === "H") ex.forEach((p, i) => out.push(exec(i)(f, p, { expr: i === 1 && f >= BEAT.dont ? "dazed" : "stern", armL: "hip", armR: i === 2 ? "hip" : undefined, headTilt: i === 1 && f >= BEAT.dont ? 4 * Math.sin((f - BEAT.dont) * 0.4) : 0, look: (1 - i) * 0.25 })));
    if (s === "I") {
      const st = f >= BEAT.sched - 2 ? ramp(f, BEAT.sched - 2, BEAT.sched + 3, (t) => 1.6 - 0.6 * easeOut(t)) : 0;
      out.push(fx("sched", "sched" + q(st, 0.1), K.schedule(st), [X2, 0.95, -2.45], 1.9, 600, 700));
      out.push(exec(1)(f, [X2 + 1.15, 0, 0.1], { expr: f >= BEAT.only ? "smile_closed" : "stern", armL: f >= BEAT.only ? "out" : "hip", armR: f >= BEAT.only ? "out" : undefined, look: -0.5 }));
    }
  }
  if (s === "J" || s === "K") snow(out, f, s === "J" ? [X3 + 1.5, 0, -6] : [X3 + 1, 0, -10], 12, 12, 8, 60, 0.12);
  if (s === "L") {
    out.push(you65(f, [X1 - 0.6, 0, 0.6], { expr: "laugh", armR: "raise", heldR: K.cupHeld, armL: "out", kx: "cup" }));
    out.push(anim(f, [X1 - 1.45, 0, -0.1], { expr: f < BEAT.emmy + 4 ? "relief_open" : "grin", armL: "raise", look: 0.5 }));
    if (f >= BEAT.peabody - 3) out.push(fx("medal", "medal", K.medal(), [X1 - 1.7, 1.95 + 0.04 * Math.sin(f * 0.2), 0.2], 0.55 * pop(f, BEAT.peabody - 3, 8), 300, 400));
    burstAt(out, "bL", f, BEAT.emmy, [X1 - 0.6, 1.4, 0.7], 1.4, "#fff3b0", 16);
    if (f >= BEAT.emmy) for (let i = 0; i < 18; i++) { const t = f - BEAT.emmy - i * 2; if (t < 0) continue; const r1 = (i * 0.618) % 1, r2 = (i * 0.754) % 1, y = 3.2 - t * 0.035; if (y < 0.1) continue;
      out.push(fx("cf" + i, "cf" + (i % 5), K.confetti(i), [X1 - 1.9 + r1 * 2.0 + 0.12 * Math.sin(t * 0.2 + i), y, -0.4 + r2 * 1.4], 0.1, 100, 100, { roll: Math.sin(t * 0.2 + i) })); }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 84) out.push({ text: "SEEN IT\n100 TIMES?", y: 250, size: 150, color: "#ffe066", alpha: f < 76 ? 1 : 1 - (f - 76) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.ruined - 6 && f < 166) out.push({ text: "THEY THOUGHT\nIT WAS RUINED", y: 250, size: 110, alpha: fade(BEAT.ruined - 6, 166), scale: pp(BEAT.ruined - 6) });
  if (f >= BEAT.y65 && f < 232) out.push({ text: "1965", y: 260, size: 220, color: "#ffe066", alpha: fade(BEAT.y65, 232), scale: pp(BEAT.y65) });
  if (f >= BEAT.kids && f < 330) out.push({ text: "REAL KIDS'\nVOICES", y: 250, size: 120, alpha: fade(BEAT.kids, 330), scale: pp(BEAT.kids) });
  if (f >= BEAT.jazz && f < 358) out.push({ text: "JAZZ", y: 260, size: 170, color: "#7ad0ff", alpha: fade(BEAT.jazz, 358), scale: pp(BEAT.jazz) });
  if (f >= BEAT.bible - 8 && f < 484) out.push({ text: "A KID READS\nTHE BIBLE", y: 250, size: 110, alpha: fade(BEAT.bible - 8, 484), scale: pp(BEAT.bible - 8) });
  if (f >= BEAT.ruin2 - 4 && f < 692) out.push({ text: "\"I THINK WE'VE\nRUINED IT\"", y: 240, size: 104, color: "#ffe066", alpha: fade(BEAT.ruin2 - 4, 692), scale: pp(BEAT.ruin2 - 4) });
  if (f >= BEAT.dont && f < 758) out.push({ text: "THE BOSSES\nDON'T GET IT", y: 240, size: 104, alpha: fade(BEAT.dont, 758), scale: pp(BEAT.dont) });
  if (f >= BEAT.guess + 2 && f < 990) { out.push({ text: "GUESS:\nHOW MANY HOMES?", y: 250, size: 104, color: "#ffe066", alpha: fade(BEAT.guess + 2, 990), scale: pp(BEAT.guess + 2) }); out.push({ text: "comment a number", y: 420, size: 64, alpha: fade(BEAT.guess + 60, 990) }); }
  if (f >= BEAT.fifteen && f < 1075) out.push({ text: "15,000,000+\nHOMES", y: 260, size: 130, color: "#9ad4ff", alpha: fade(BEAT.fifteen, 1075), scale: pp(BEAT.fifteen) });
  if (f >= BEAT.half - 2 && f < 1155) out.push({ text: "NEARLY HALF\nOF ALL TVs", y: 260, size: 120, color: "#ffe066", alpha: fade(BEAT.half - 2, 1155), scale: pp(BEAT.half - 2) });
  if (f >= BEAT.emmy && f < 1247) out.push({ text: "EMMY +\nPEABODY", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.emmy, 1247), scale: pp(BEAT.emmy) });
  if (f >= 1252 && f < 1330) out.push({ text: "61 YEARS LATER", y: 250, size: 110, alpha: fade(1252, 1330), scale: pp(1252) });
  return out;
};
