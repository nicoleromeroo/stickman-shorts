// RECENTLY DELETED (Part 2) — 1213 frames (40.4 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, back, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { PH } from "./world.js";
export const FRAMES = 1213;
const RM = [-0.3, 0, -1.5];
const S = (id, a, b, set = "r", light = "bednight") => ({ id, a, b, light, set, sunAt: RM, shadowR: 5 });
export const SHOTS = [S("A", 0, 91), S("B", 92, 215, "p"), S("C", 216, 275), S("D", 276, 375, "p"), S("E", 376, 470), S("F", 471, 555), S("G", 556, 660),
  S("H", 661, 795, "p"), S("I", 796, 885, "p"), S("J", 886, 960), S("K", 961, 1045, "p"), S("L", 1046, 1150, "p"), S("M", 1151, 1212)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 92, 0.5), fl(f, 244, 0.35), fl(f, 1151, 0.2));
const KICKS = [{ f: 150, a: 0.3 }, { f: 922, a: 0.3 }, { f: 1152, a: 0.3 }];
const flick = (f, a, b, k = 0.55) => (f >= a && f <= b ? -(k * (0.5 + 0.5 * Math.sin((f - a) * 0.9)) * Math.min(1, (f - a) / 4, (b - f) / 4)) : 0);
const DRAG = [325, 362], TAP = { rd: 748, restore: 859 };
const drag = (f) => ss((f - DRAG[0]) / (DRAG[1] - DRAG[0]));
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let screen = null, sel = false, scroll = 0, rdScroll = 0, buzz = false;
  if (s === "B") { if (f < 150) { screen = "full"; buzz = (f - 92) % 22 < 12; } else { screen = "strip"; scroll = 5; sel = true; } }
  if (s === "D") screen = "queue";
  if (s === "H") screen = f < TAP.rd + 3 ? "albums" : "rd";
  if (s === "I") screen = "rdlamp";
  if (s === "K") { screen = "rd"; rdScroll = ss((f - 975) / 50); }
  if (s === "L") screen = "hug";
  return { lamp: f < 891 ? 1 : 1 - clamp((f - 891) / 24), flip: f >= 880, pz: f < 405 ? flick(f, 391, 405, 0.6) : clamp((f - 412) / 30),
    screen, sel, scroll, rdScroll, drag: drag(f), buzz };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const SEAT = [-0.62, 0.5, -1.35];
const P0 = [PH[0], PH[1], PH[2] + 1.12], PL = [PH[0], PH[1], PH[2]];
const pc = (dx, dy, dz) => [P0[0] + dx, P0[1] + dy, P0[2] + dz];
const BOX = [-1.35, 0.56, -1.6], LAMP = [0.05, 0.95, -2.78];
const CAMS = {
  A: [C(0, [-0.92, 1.3, 1.0], [-0.45, 1.12, -2.0], 40, 2), C(91, [-0.88, 1.3, 0.7], [-0.45, 1.12, -2.0], 40, -1, ss)],
  B: [C(92, pc(0, 0, 0.1), PL, 40, 0), C(150, pc(0, 0, 0.0), PL, 40, 0, ss), C(215, pc(0, 0.06, -0.12), [PH[0], PH[1] + 0.06, PH[2]], 40, 2, ss)],
  C: [C(216, [-0.95, 1.35, 1.75], [-0.98, 0.95, -1.5], 42, 0), C(275, [-0.97, 1.33, 1.5], [-0.98, 0.95, -1.5], 42, -2, ss)],
  D: [C(276, pc(0, 0, 0.08), PL, 40, 0), C(375, pc(0, 0, -0.06), PL, 40, -1, ss)],
  E: [C(376, [-1.05, 1.05, -0.55], BOX, 40, 0), C(470, [-1.1, 0.98, -0.75], BOX, 40, 3, ss)],
  F: [C(471, [-0.82, 1.3, 1.0], [-0.55, 1.2, -1.35], 40, 0), C(555, [-0.8, 1.3, 0.8], [-0.55, 1.2, -1.35], 40, 2, ss)],
  G: [C(556, [-0.6, 1.2, 1.6], [-0.62, 1.05, -1.35], 42, 0), C(660, [-0.6, 1.22, 1.3], [-0.62, 1.07, -1.35], 42, -2, ss)],
  H: [C(661, pc(0, 0, 0.08), PL, 40, 0), C(795, pc(0, 0, -0.06), PL, 40, 1, ss)],
  I: [C(796, pc(0, 0, 0.06), PL, 40, 0), C(885, pc(0, 0, -0.08), PL, 40, -1, ss)],
  J: [C(886, [0.3, 1.25, 0.1], LAMP, 40, 0), C(921, [0.28, 1.22, -0.15], LAMP, 40, 0, ss), C(960, [0.25, 1.2, -0.4], LAMP, 40, 5, ss)],
  K: [C(961, pc(0, 0, 0.06), PL, 40, 0), C(1045, pc(0, 0, -0.05), PL, 40, 1, ss)],
  L: [C(1046, pc(0, 0, 0.1), PL, 40, 0), C(1150, pc(0, -0.02, -0.25), [PH[0], PH[1] - 0.02, PH[2]], 40, -2, ss)],
  M: [C(1151, [-0.72, 1.32, 0.9], [-0.6, 1.25, -1.35], 40, 0), C(1212, [-0.68, 1.3, 0.15], [-0.6, 1.25, -1.35], 40, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [2.2, 11], B: [1.1, 14], C: [3.2, 8], D: [1.1, 14], E: [1.2, 10], F: [2.0, 12], G: [2.8, 10], H: [1.1, 14], I: [1.1, 14], J: [2.6, 9], K: [1.1, 14], L: [1.1, 14], M: [1.8, 13] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.phone ? K.phoneHeld(opt.phone) : undefined };
  return { id, key: id + JSON.stringify(opts) + (opt.phone || ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...o });
const sit = (f, o = {}) => you(f, SEAT, { mode: "sit", h: 2.1, blob: false, ...o });
const finger = (out, f, tx, ty, tap, inF, h = 0.42) => {
  const t = easeOut(clamp((f - inF) / 12)), d = Math.abs(f - tap), press = d < 4 ? 1 - d / 4 : 0;
  const x = tx + 0.371 * h + 0.25 * (1 - t), y = ty - 0.786 * h - 0.3 * (1 - t), z = PH[2] + 0.09 - 0.05 * press;
  out.push(fx("fg", "fg", K.thumb(), [x, y, z], h, 700, 700, { k: 1.4 }));
};
const SX = (u) => PH[0] + (u / 400 - 0.5) * 0.34, SY = (v) => PH[1] + (0.5 - v / 800) * 0.69;
const rowY = (i) => PH[1] + (0.5 - (195 + i * 140) / 800) * 0.69;
// grey squares eating your fingers (hook)
const pixels = (out, f, n) => { for (let i = 0; i < n; i++) { const a = i * 7; if (f >= a) { const sc = Math.min(1, back(clamp((f - a) / 5), 2)); out.push(fx("px" + i, "px" + (i % 2), K.pix(i % 2), [SEAT[0] + 0.2 + (i % 4) * 0.06, 0.86 + Math.floor(i / 4) * 0.06 + 0.01 * Math.sin(f * 0.3 + i), SEAT[2] + 0.14], 0.065 * sc, 100, 100)); } } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { out.push(sit(f, { expr: f < 30 ? "nervous" : "shock", look: 0.5, headTilt: -5, armR: "hold", phone: "#ff5a6a", blink: f > 30 ? 0 : blinkAt(f, 3) })); pixels(out, f, 12); }
  if (s === "C") out.push(sit(f, { expr: f < 244 ? "stern" : "grin", look: -0.75, headTilt: 4, armR: "out", phone: "#ffffff" }));
  if (s === "D") { const dr = drag(f), y = rowY(3 - 3 * dr); const press = f > DRAG[0] - 6 && f < DRAG[1] + 4; const h = 0.42;
    out.push(fx("fg", "fg", K.thumb(), [SX(200) + 0.371 * h + 0.25 * (1 - easeOut(clamp((f - 290) / 14))), y - 0.786 * h - 0.3 * (1 - easeOut(clamp((f - 290) / 14))), PH[2] + 0.09 - (press ? 0.04 : 0)], h, 700, 700, { k: 1.4 })); }
  if (s === "E") { /* the box alone */ }
  if (s === "F") out.push(sit(f, { expr: f < 513 ? "relief_open" : "nervous", look: f < 513 ? 0.3 : -0.5, headTilt: f < 513 ? 5 : -4, armR: "hold", armL: f < 513 ? "raise" : undefined, phone: "#ffffff" }));
  if (s === "G") out.push(sit(f, { expr: "grin", look: 0, headTilt: 3, armR: "raise", phone: "#ffffff" }));
  if (s === "H") finger(out, f, SX(200), SY(530), TAP.rd, 690);
  if (s === "I") finger(out, f, SX(200), SY(690), TAP.restore, 815);
  if (s === "K") { const h = 0.42, y = SY(620) + 0.25 * ss((f - 975) / 50); out.push(fx("fg", "fg", K.thumb(), [SX(260) + 0.371 * h, y - 0.786 * h, PH[2] + 0.06], h, 700, 700, { k: 1.4 })); }
  if (s === "M") out.push(sit(f, { expr: "shock", look: 0.25, headTilt: -4, armR: "hold", phone: "#ffd88a", blink: 0 }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 62) out.push({ text: "YOU'RE\nNEXT?", y: 290, size: 160, color: "#ffe066", alpha: Math.min(1, (62 - f) / 6) });
  put(415, 470, "POP.", { size: 190 });
  put(480, 512, "BACK.", { size: 180 });
  put(513, 555, "FOR NOW.", { size: 150 });
  if (f >= 560 && f < 660) out.push({ text: "SMART OR\nLUCKY?", y: 300, size: 140, color: "#b8f08a", box: "rgba(20,12,30,0.78)", alpha: fade(560, 660), scale: pp(560) });
  put(922, 960, "UPSIDE\nDOWN.", { size: 150, y: 290 });
  put(1100, END, "PART 3\nTOMORROW", { size: 140, y: 250, box: "rgba(20,12,30,0.92)" });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
