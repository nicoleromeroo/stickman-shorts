// RECENTLY DELETED (Part 1) — 1340 frames (44.7 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, back, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { PH } from "./world.js";
export const FRAMES = 1340;
const RM = [-0.3, 0, -1.5];
const S = (id, a, b, light = "bednight", set = "r") => ({ id, a, b, light, set, sunAt: RM, shadowR: 5 });
export const SHOTS = [S("A", 0, 39, "candle"), S("A2", 40, 110, "candle", "p"), S("B", 111, 184, "candle"), S("C", 185, 300), S("D", 301, 352), S("E", 353, 424, "bednight", "p"), S("E2", 425, 465),
  S("F", 466, 554, "bednight", "p"), S("F2", 555, 602), S("G", 603, 690), S("H", 691, 789), S("I", 790, 904, "bednight", "p"), S("J", 905, 1033), S("K", 1034, 1147, "bednight", "p"),
  S("L1", 1148, 1202), S("L2", 1203, 1262), S("M", 1263, 1294, "bednight", "p"), S("N", 1295, 1339)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 859, 0.35), fl(f, 1295, 0.25));
const KICKS = [{ f: 859, a: 0.35 }, { f: 1088, a: 0.25 }, { f: 1296, a: 0.3 }];
// delete progress: 0 = whole, 0.4 = all squares, 1 = gone; negative = flicker
const flick = (f, a, b, k = 0.55) => (f >= a && f <= b ? -(k * (0.5 + 0.5 * Math.sin((f - a) * 0.9)) * Math.min(1, (f - a) / 4, (b - f) / 4)) : 0);
const TAP = { lamp: 68, shoe: 396, hw: 519 };
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let screen = null, scroll = 0, sel = false, buzz = false;
  if (s === "A2") screen = f < TAP.lamp + 3 ? "lamp" : "gone";
  if (s === "E") screen = f < TAP.shoe + 3 ? "shoe" : "gone";
  if (s === "F") screen = f < TAP.hw + 3 ? "hw" : "gone";
  if (s === "I") { screen = f < 859 ? "gone" : "full"; buzz = f >= 796 && f < 858 && (f - 796) % 22 < 14; }
  if (s === "K") screen = f < 1088 ? "auto" : "nocancel";
  if (s === "M") { screen = "strip"; scroll = lerp(3.2, 5, easeOut((f - 1263) / 22)); sel = f >= 1284; }
  return {
    lamp: f < 116 ? 0 : clamp((f - 116) / 32), shoe: f < 428 ? 0 : clamp((f - 428) / 28), hw: f < 562 ? 0 : clamp((f - 562) / 28),
    bike: flick(f, 1160, 1200), bed: flick(f, 1210, 1250, 0.45), screen, scroll, sel, buzz,
  };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const SEAT = [-0.62, 0.5, -1.35];
const P0 = [PH[0], PH[1], PH[2] + 1.12], PL = [PH[0], PH[1], PH[2]];
const pc = (dx, dy, dz) => [P0[0] + dx, P0[1] + dy, P0[2] + dz];
const CAMS = {
  A: [C(0, [-0.92, 1.3, 1.05], [-0.4, 1.18, -2.0], 40, 2), C(39, [-0.9, 1.3, 0.85], [-0.4, 1.18, -2.0], 40, 0, ss)],
  A2: [C(40, pc(0.02, 0.0, 0.12), PL, 40, 0), C(110, pc(0, 0, -0.04), PL, 40, -1, ss)],
  B: [C(111, [-0.15, 1.45, 1.9], [-0.3, 0.95, -2.2], 42, 0), C(184, [-0.12, 1.4, 1.6], [-0.28, 0.98, -2.2], 42, 0, ss)],
  C: [C(185, [0.2, 1.3, 0.35], [0.34, 1.12, -2.45], 40, 0), C(300, [0.24, 1.3, 0.12], [0.36, 1.12, -2.45], 40, -2, ss)],
  D: [C(301, [-0.82, 1.3, 1.0], [-0.5, 1.2, -1.35], 40, -2), C(352, [-0.8, 1.3, 0.85], [-0.5, 1.2, -1.35], 40, 0, ss)],
  E: [C(353, pc(-0.03, 0.01, 0.1), PL, 40, 0), C(424, pc(0, 0, -0.04), PL, 40, 1, ss)],
  E2: [C(425, [-0.15, 0.55, 0.45], [-0.45, 0.14, -0.75], 40, 0), C(465, [-0.18, 0.5, 0.3], [-0.45, 0.14, -0.75], 40, -2, ss)],
  F: [C(466, pc(0.03, 0.0, 0.1), PL, 40, 0), C(554, pc(0, 0, -0.04), PL, 40, -1, ss)],
  F2: [C(555, [0.95, 1.35, -0.85], [1.25, 0.92, -2.55], 40, 0), C(602, [0.92, 1.3, -1.0], [1.25, 0.92, -2.55], 40, 2, ss)],
  G: [C(603, [-0.55, 0.75, 2.4], [-0.6, 1.3, -0.7], 44, 0), C(690, [-0.55, 0.8, 2.0], [-0.6, 1.32, -0.7], 44, 3, ss)],
  H: [C(691, [-0.6, 1.5, 1.95], [-0.6, 1.4, -0.7], 40, 0), C(789, [-0.6, 1.48, 1.6], [-0.6, 1.4, -0.7], 40, 0, ss)],
  I: [C(790, pc(0, 0.0, 0.08), PL, 40, 0), C(858, pc(0, 0, -0.02), PL, 40, 0, ss), C(904, pc(0, 0, -0.1), PL, 40, 3, ss)],
  J: [C(905, [-0.75, 1.32, 0.75], [-0.6, 1.3, -1.35], 40, 0), C(1033, [-0.72, 1.32, 0.3], [-0.6, 1.3, -1.35], 40, -3, ss)],
  K: [C(1034, pc(0, -0.05, 0.05), [PH[0], PH[1] - 0.06, PH[2]], 40, 0), C(1147, pc(0, -0.05, -0.08), [PH[0], PH[1] - 0.06, PH[2]], 40, -2, ss)],
  L1: [C(1148, [1.05, 1.35, 1.9], [2.75, 0.6, -0.4], 42, 0), C(1202, [1.2, 1.3, 1.6], [2.75, 0.6, -0.4], 42, 3, ss)],
  L2: [C(1203, [0.15, 1.5, 1.4], [-1.1, 0.75, -1.9], 44, 0), C(1262, [0.1, 1.45, 1.15], [-1.1, 0.78, -1.9], 44, -3, ss)],
  M: [C(1263, pc(0, 0.03, 0.0), [PH[0], PH[1] + 0.03, PH[2]], 40, 0), C(1294, pc(0, 0.03, -0.15), [PH[0], PH[1] + 0.03, PH[2]], 40, 2, ss)],
  N: [C(1295, [-0.72, 1.32, 0.9], [-0.6, 1.25, -1.35], 40, 0), C(1339, [-0.68, 1.3, 0.2], [-0.6, 1.25, -1.35], 40, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [2.4, 11], A2: [1.15, 14], B: [3.6, 5], C: [2.6, 8], D: [2.0, 12], E: [1.15, 14], E2: [1.0, 10], F: [1.15, 14], F2: [1.8, 9], G: [2.9, 8], H: [2.5, 11], I: [1.15, 14], J: [1.9, 12], K: [1.15, 14], L1: [2.6, 6], L2: [3.2, 6], M: [1.15, 14], N: [1.8, 13] };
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
// your finger tapping the phone screen: tip at target (x,y) on the screen plane
const finger = (out, f, tx, ty, tap, inF, h = 0.42) => {
  const t = easeOut(clamp((f - inF) / 12)), d = Math.abs(f - tap), press = d < 4 ? 1 - d / 4 : 0;
  const x = tx + 0.371 * h + 0.25 * (1 - t), y = ty - 0.786 * h - 0.3 * (1 - t), z = PH[2] + 0.09 - 0.05 * press;
  out.push(fx("fg", "fg", K.thumb(), [x, y, z], h, 700, 700, { k: 1.4 }));
};
const SX = (u) => PH[0] + (u / 400 - 0.5) * 0.34, SY = (v) => PH[1] + (0.5 - v / 800) * 0.69; // screen canvas px -> world
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(sit(f, { expr: "smile", look: 0.2, headTilt: 3, armR: "hold", phone: "#ffd88a" }));
  if (s === "A2") finger(out, f, SX(200), SY(716), TAP.lamp, 44);
  if (s === "B") out.push(sit(f, { expr: f < 128 ? "smile" : f < 150 ? "shock" : "dazed", look: f < 128 ? 0.2 : 0.75, headTilt: f < 128 ? 3 : -5, armR: "hold", phone: "#ffffff", blink: f > 128 && f < 160 ? 0 : blinkAt(f, 3) }));
  if (s === "C") out.push(you(f, [0.62, 0.03, -2.25], { expr: f < 230 ? "nervous" : f < 255 ? "dazed" : "shock", look: -0.75, headTilt: -8 + 3 * Math.sin(f * 0.05), tilt: -4 }));
  if (s === "D") out.push(sit(f, { expr: "grin", look: 0.25, headTilt: 4, armR: "raise", phone: "#ffffff" }));
  if (s === "E") finger(out, f, SX(200), SY(716), TAP.shoe, 356);
  if (s === "F") finger(out, f, SX(200), SY(716), TAP.hw, 470);
  if (s === "F2") out.push(you(f, [0.55, 0.03, -2.05], { expr: f < 568 ? "smile" : f < 583 ? "shock" : "grin", look: -0.6, headTilt: f < 583 ? -4 : 4, armR: "hold", phone: "#ffffff" }));
  if (s === "G") { const j = Math.max(0, Math.sin((f - 603) * 0.21)) * 0.12; out.push(you(f, [-0.6, 0.03 + j, -0.7], { expr: "laugh", armL: "up", armR: "up", phone: "#ffffff", headTilt: 4 * Math.sin(f * 0.1) })); }
  if (s === "H") out.push(you(f, [-0.6, 0.03, -0.7], { expr: f < 751 ? "grin" : "smile", look: 0, armR: f < 751 ? "out" : "hold", armL: "hip", phone: "#ffffff", headTilt: 3 }));
  if (s === "J") { const p = 0.5 + 0.5 * Math.sin(f * 0.35); out.push(sit(f, { expr: f < 935 ? "nervous" : f < 990 ? "shock" : "pained", look: 0.3, headTilt: -4, armR: "hold", phone: "#ff5a6a", tint: q(p, 0.25) > 0.5 ? "#ff9a9a" : "#ffb8b0", blink: f > 935 && f < 990 ? 0 : blinkAt(f, 3) })); }
  if (s === "K") { const tap = f < 1088 ? 1052 + 12 * Math.floor(Math.max(0, f - 1046) / 12) : 1100 + 10 * Math.floor(Math.max(0, f - 1095) / 10); finger(out, f, SX(200), SY(650), tap, 1036); }
  if (s === "L2" || s === "L1") { if (s === "L2") out.push(sit(f, { expr: f < 1212 ? "nervous" : "shock", look: 0.6, headTilt: -6, armR: "hold", phone: "#ff5a6a", blink: f > 1212 ? 0 : blinkAt(f, 3) })); }
  if (s === "N") { out.push(sit(f, { expr: "shock", look: 0.2, headTilt: -3, armR: "hold", phone: "#ffd88a", blink: 0 }));
    for (let i = 0; i < 6; i++) { const a = 1302 + i * 5; if (f >= a) { const sc = Math.min(1, back(clamp((f - a) / 5), 2)); out.push(fx("px" + i, "px" + (i % 2), K.pix(i % 2), [SEAT[0] + 0.24 + (i % 3) * 0.07, 0.92 + Math.floor(i / 3) * 0.07 + 0.01 * Math.sin(f * 0.3 + i), SEAT[2] + 0.12], 0.07 * sc, 100, 100)); } } }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 60) out.push({ text: "DELETE\nTHE LAMP?", y: 290, size: 150, color: "#ffe066", alpha: Math.min(1, (60 - f) / 6) });
  put(136, 184, "GONE.", { size: 180 });
  put(230, 255, "NOTHING.", { size: 130, y: 200 });
  put(255, 300, "NOT EVEN DUST.", { size: 110, y: 200 });
  put(430, 465, "GONE.", { size: 180 });
  put(570, 602, "GONE.", { size: 180 });
  put(629, 690, "BEST PHONE\nEVER.", { size: 150, y: 290 });
  if (f >= 691 && f < 789) out.push({ text: "WHAT WOULD YOU\nDELETE FIRST?", y: 300, size: 115, color: "#b8f08a", box: "rgba(20,12,30,0.78)", alpha: fade(691, 789), scale: pp(691) });
  put(1088, 1147, "NO CANCEL.", { size: 150, color: "#ff5a5a" });
  put(1263, END, "PART 2\nTOMORROW", { size: 150, y: 290 });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
