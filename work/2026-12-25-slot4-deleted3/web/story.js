// RECENTLY DELETED (Part 3) — 1378 frames (45.9 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, back, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { PH, FX } from "./world.js";
export const FRAMES = 1378;
const RM = [-0.3, 0, -1.5], FO = [FX, 0, -1];
const S = (id, a, b, set = "r", light = "bednight", sunAt = RM, shadowR = 5) => ({ id, a, b, light, set, sunAt, shadowR });
const SF = (id, a, b) => S(id, a, b, "f", "gridvoid", FO, 9);
export const SHOTS = [S("A", 0, 36, "p"), S("B", 37, 108), S("C", 109, 275, "p"), S("D", 276, 412, "p"), S("E", 413, 530, "p"), S("F", 531, 750, "p"), S("G", 751, 870),
  S("H", 871, 915, "p"), S("I", 916, 1008), SF("J", 1009, 1110), SF("K", 1111, 1182), SF("L", 1183, 1310), SF("M", 1311, 1377)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 103, 0.9), fl(f, 109, 0.4), fl(f, 1003, 0.95), fl(f, 1009, 0.6));
const KICKS = [{ f: 1041, a: 0.35 }, { f: 1312, a: 0.3 }];
const TAP = { a: 18, h: 883 };
const FALL = [1012, 1041];
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let screen = null, rollScroll = 0, buzz = false;
  if (s === "A") screen = f < TAP.a + 3 ? "rest2" : "glow";
  if (s === "C") screen = "hug";
  if (s === "D") { screen = "roll"; rollScroll = f < 321 ? 0 : f < 357 ? 0.08 + 0.0 : 0; rollScroll = ss((f - 300) / 30) * 0.0 + (f < 340 ? 0 : f < 372 ? 0.5 * ss((f - 340) / 18) : 0.5 + 0.5 * ss((f - 372) / 18)); }
  if (s === "E") screen = "trip";
  if (s === "F") screen = f < 621 ? "rest0" : f < 686 ? "rest1" : "rest2";
  if (s === "H") screen = f < TAP.h + 3 ? "rest2" : "glow";
  const hwX = lerp(1.6, -1.8, clamp((f - 1111) / 72));
  return { lamp: 0, flip: true, pz: 1, screen, rollScroll, buzz, hwX };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const SEAT = [-0.62, 0.5, -1.35];
const P0 = [PH[0], PH[1], PH[2] + 1.12], PL = [PH[0], PH[1], PH[2]];
const pc = (dx, dy, dz) => [P0[0] + dx, P0[1] + dy, P0[2] + dz];
const SY = (v) => PH[1] + (0.5 - v / 800) * 0.69, SX = (u) => PH[0] + (u / 400 - 0.5) * 0.34;
const YP = [FX, 0, 0], NP = [FX + 0.8, 0, -2.6];
const CAMS = {
  A: [C(0, pc(0, -0.04, 0.0), [PH[0], PH[1] - 0.04, PH[2]], 40, 0), C(36, pc(0, -0.04, -0.18), [PH[0], PH[1] - 0.04, PH[2]], 40, 2, ss)],
  B: [C(37, [-0.92, 1.3, 1.0], [-0.5, 1.12, -1.6], 40, 2), C(108, [-0.84, 1.28, 0.45], [-0.45, 1.05, -1.6], 40, -4, ss)],
  C: [C(109, pc(0, 0, 0.1), PL, 40, 0), C(275, pc(0, -0.02, -0.25), [PH[0], PH[1] - 0.02, PH[2]], 40, -1, ss)],
  D: [C(276, pc(0, 0, 0.08), PL, 40, 0), C(412, pc(0, 0, -0.06), PL, 40, 1, ss)],
  E: [C(413, pc(0, 0, 0.0), PL, 40, 0), C(530, pc(0.06, -0.02, -0.55), [PH[0] + 0.06, PH[1] - 0.02, PH[2]], 40, 2, ss)],
  F: [C(531, pc(0, 0, 0.08), PL, 40, 0), C(620, pc(0, 0, 0.02), PL, 40, 0, ss), C(750, pc(0, -0.06, -0.15), [PH[0], PH[1] - 0.06, PH[2]], 40, -2, ss)],
  G: [C(751, [-0.6, 1.2, 1.6], [-0.62, 1.05, -1.35], 42, 0), C(870, [-0.6, 1.22, 1.25], [-0.62, 1.07, -1.35], 42, -2, ss)],
  H: [C(871, pc(0, -0.08, 0.05), [PH[0], PH[1] - 0.08, PH[2]], 40, 0), C(915, pc(0, -0.08, -0.1), [PH[0], PH[1] - 0.08, PH[2]], 40, 1, ss)],
  I: [C(916, [-0.92, 1.3, 1.0], [-0.5, 1.12, -1.6], 40, 0), C(978, [-0.9, 1.3, 0.8], [-0.5, 1.12, -1.6], 40, 1, ss), C(1008, [-0.82, 1.25, 0.3], [-0.45, 1.0, -1.6], 40, -6, easeOut)],
  J: [C(1009, [FX + 0.4, 3.2, 7.5], [FX, 2.2, -2], 42, -2), C(1041, [FX + 0.3, 2.2, 6.6], [FX, 1.2, -2], 42, 0, ss), C(1110, [FX + 0.1, 2.0, 5.6], [FX, 1.2, -2], 42, 1, ss)],
  K: [C(1111, [FX + 0.25, 1.55, 3.3], [FX, 1.35, 0], 40, 0), C(1182, [FX + 0.15, 1.52, 2.9], [FX, 1.35, 0], 40, -1, ss)],
  L: [C(1183, [FX - 0.2, 1.55, 3.0], [FX, 1.4, 0], 40, 0), C(1215, [FX - 0.2, 1.55, 2.9], [FX, 1.4, 0], 40, 0, ss), C(1270, [FX + 1.0, 1.6, 3.1], [FX + 0.45, 1.35, -1.4], 40, -2, ss), C(1310, [FX + 1.0, 1.6, 2.8], [FX + 0.5, 1.4, -1.5], 40, -2, ss)],
  M: [C(1311, [FX + 0.5, 1.62, -0.3], [NP[0], 1.55, NP[2]], 36, 0), C(1377, [FX + 0.52, 1.6, -1.05], [NP[0], 1.58, NP[2]], 36, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [1.1, 14], B: [2.0, 11], C: [1.1, 14], D: [1.1, 14], E: [1.0, 14], F: [1.1, 14], G: [2.8, 10], H: [1.1, 14], I: [2.0, 11], J: [0, 0], K: [3.2, 10], M: [2.3, 13] };
export const dofAt = (f) => { const id = shotAt(f).id; if (id === "L") { const t = ss((f - 1215) / 50); return { focus: lerp(3.0, 6.3, t), cInf: 10 }; } const k = DOF[id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.phone ? K.phoneHeld(opt.phone) : undefined, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.phone || "") + (opt.after ? "a" : ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...o });
const sit = (f, o = {}) => you(f, SEAT, { mode: "sit", h: 2.1, blob: false, ...o });
const noa = (f, o = {}) => person("noa", K.NOA, NP, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), armL: "hold", armR: "hold", expr: "stern", after: K.bun, ...o });
const finger = (out, f, tx, ty, tap, inF, h = 0.42) => {
  const t = easeOut(clamp((f - inF) / 10)), d = Math.abs(f - tap), press = d < 4 ? 1 - d / 4 : 0;
  out.push(fx("fg", "fg", K.thumb(), [tx + 0.371 * h + 0.25 * (1 - t), ty - 0.786 * h - 0.3 * (1 - t), PH[2] + 0.09 - 0.05 * press], h, 700, 700, { k: 1.4 }));
};
// grey squares + white glow while the phone pulls you in
const pull = (out, f, a, b) => {
  const t = clamp((f - a) / (b - a)), e = t * t, tgt = [SEAT[0] + 0.25, 0.95, SEAT[2] + 0.35];
  const pos = [lerp(SEAT[0], tgt[0], e), lerp(SEAT[1], tgt[1] - 0.2, e), lerp(SEAT[2], tgt[2], e)];
  out.push(sit(f, { expr: "shock", look: 0.5, headTilt: q(-8 * t, 1), armR: "hold", armL: "up", phone: "#ffffff", blink: 0, h: 2.1 * (1 - 0.85 * e), roll: 25 * e }));
  out[out.length - 1].pos = pos;
  if (t > 0) { const g = Math.min(1, t * 1.5); out.push(fx("glow", "gl" + q(g, 0.1), K.burst(0.15 + 0.5 * g, "#eaf4ff"), [tgt[0] + 0.05, tgt[1] + 0.2, tgt[2] + 0.05], 0.4 + 0.9 * g, 500, 500)); }
  for (let i = 0; i < 10; i++) { const a2 = a + i * 3; if (f >= a2) { const sc = Math.min(1, back(clamp((f - a2) / 5), 2)), ang = i * 2.4 + f * 0.08 * (1 + t * 3), r = 0.45 * (1 - e) + 0.08;
    out.push(fx("px" + i, "px" + (i % 2), K.pix(i % 2), [tgt[0] + r * Math.cos(ang), tgt[1] + 0.1 + r * Math.sin(ang), tgt[2] + 0.15], 0.07 * sc, 100, 100)); } }
};
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") finger(out, f, SX(200), SY(718), TAP.a, -10);
  if (s === "B") pull(out, f, 42, 100);
  if (s === "G") out.push(sit(f, { expr: f < 815 ? "nervous" : "stern", look: -0.5, headTilt: 4, armR: "hold", armL: f > 815 ? "face" : undefined, phone: "#ffffff" }));
  if (s === "H") finger(out, f, SX(200), SY(718), TAP.h, 871);
  if (s === "I") { if (f < 979) out.push(sit(f, { expr: f < 950 ? "neutral" : "dazed", look: 0.5, headTilt: f < 950 ? 0 : -5, armR: "hold", phone: "#eaf4ff" })); else pull(out, f, 979, 1003); }
  if (s === "J") { const t = clamp((f - FALL[0]) / (FALL[1] - FALL[0])), y = f < FALL[0] ? 6 : 5.5 * (1 - t * t);
    const land = f >= FALL[1] && f < FALL[1] + 8;
    out.push(you(f, [YP[0], y, YP[2]], { expr: f < FALL[1] ? "shock" : f < 1065 ? "dazed" : "nervous", armL: f < FALL[1] ? "up" : "out", armR: f < FALL[1] ? "up" : "out", blob: y < 0.3, h: land ? 1.85 : 2.05, look: f > 1065 ? q(0.5 * Math.sin((f - 1065) * 0.06), 0.25) : 0 }));
    if (land) { const t2 = (f - FALL[1]) / 8; out.push(fx("dust", "d" + q(t2, 0.12), K.puff(t2), [YP[0], 0.3, YP[2] + 0.3], 1.2, 500, 500)); } }
  if (s === "K") out.push(you(f, YP, { expr: "dazed", look: q(lerp(0.75, -0.75, clamp((f - 1111) / 72)), 0.25), headTilt: 3 }));
  if (s === "L") { const turn = f > 1215; out.push(you(f, YP, { expr: turn ? "shock" : "nervous", look: turn ? 0.75 : 0.25, headTilt: turn ? 6 : 0, blink: turn ? 0 : blinkAt(f, 3) })); out.push(noa(f)); }
  if (s === "M") out.push(noa(f, { expr: f < 1345 ? "stern" : "shock", headTilt: f < 1345 ? -4 : 6, armL: f < 1345 ? "hold" : "out", armR: f < 1345 ? "hold" : "out" }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 62) out.push({ text: "PULLED\nIN?", y: 290, size: 170, color: "#ffe066", alpha: Math.min(1, (62 - f) / 6) });
  put(450, 528, "A HOLE.", { size: 170 });
  put(623, 686, "29 DAYS.", { size: 160 });
  put(688, 750, "1 DAY LEFT.", { size: 130, y: 215, color: "#ff6a7a" });
  if (f >= 756 && f < 870) out.push({ text: "WOULD YOU\nPRESS IT?\nYES / NO", y: 320, size: 120, color: "#b8f08a", box: "rgba(20,12,30,0.78)", alpha: fade(756, 870), scale: pp(756) });
  put(979, 1003, "YOU GO IN.", { size: 140 });
  put(1265, END, "PART 4\nTOMORROW", { size: 140, y: 250, box: "rgba(20,12,30,0.92)" });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
