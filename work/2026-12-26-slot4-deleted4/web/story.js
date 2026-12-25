// RECENTLY DELETED (Part 4, finale) — 1226 frames (40.9 s), Jarnathan v3 voice (tightened). Fiction series (bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, clamp, lerp, idle, blinkAt, q, walk } from "/engine3d/motion.js";
import * as K from "./props.js";
import { PH, FX } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1226;
const RM = [-0.3, 0, -1.5], FO = [FX, 0, -1];
const S = (id, a, b, set = "r", light = "bednight", sunAt = RM, shadowR = 5) => ({ id, a, b, light, set, sunAt, shadowR });
const SF = (id, a, b) => S(id, a, b, "f", "gridvoid", FO, 14);
const SP = (id, a, b) => S(id, a, b, "pf", "gridvoid", FO, 14);
export const SHOTS = [SF("A", 0, 78), SF("B", 79, 162), SF("C", 163, 228), SF("D", 229, 276), SF("E", 277, 344), SF("F", 345, 434), SF("G", 435, 486),
  S("H", 487, 539), SF("I", 540, 592), SF("J", 593, 633), SF("K", 634, 716), SF("L", 717, 765), SF("M", 766, 825), SP("N", 826, 882), SP("O", 883, 908),
  S("P", 909, 962), S("Q", 963, 978), S("Q2", 979, 992, "r", "homewarm"), S("R", 993, 1034, "r", "homewarm"), S("Sx", 1035, 1067, "r", "homewarm"),
  S("T", 1068, 1113, "r", "homewarm"), S("U", 1114, 1183, "r", "homewarm"), S("V", 1184, 1225, "p", "homewarm")];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 6) return k * (1 - d / 6); return 0; };
export const flashAt = (f) => Math.max(fl(f, 816, 0.9), fl(f, 905, 0.95), fl(f, 909, 0.7), fl(f, 489, 0.25));
const KICKS = [{ f: 2, a: 0.25 }, { f: 724, a: 0.45 }, { f: 922, a: 0.4 }, { f: 488, a: 0.2 }];
const TAP = 888;
const binZ = (f) => (f < 766 ? lerp(-5.2, -3.6, clamp(f / 720)) : lerp(-3.6, -2.9, clamp((f - 766) / 60)));
const lidAt = (f) => (f < 720 ? 0 : easeOut((f - 720) / 22));
const hwThrow = (f) => { const t = clamp((f - 446) / 38), e = easeIn(t) * 0.7 + t * 0.3; return [lerp(FX - 0.25, FX - 3.2, e), lerp(2.0, 21.6, e) + 5 * Math.sin(t * Math.PI), lerp(0.9, -23.4, e)]; };
const hwPop = (f) => { const t = clamp((f - 489) / 18); if (f < 489) return null; const up = Math.sin(Math.min(1, t * 1.6) * Math.PI) * 0.7; return [lerp(-1.25, -0.95, t), 0.55 + Math.max(0, up), lerp(-1.75, -1.5, t)]; };
export const worldAt = (f) => {
  const s = shotAt(f).id, folder = shotAt(f).set === "f" || shotAt(f).set === "pf";
  const st = { lamp: 1, flip: false, pz: 1, shoe: 1, hw: 1, bike: 0, bed: 0, screen: null };
  if (folder) { st.binZ = binZ(f); st.lid = lidAt(f); st.win = f >= 345; }
  if (s === "G") st.hwF = hwThrow(f), st.hwFr = (f - 446) * 0.25;
  if (s === "H") { st.bedPh = true; const p = hwPop(f); if (p) { st.hwB = p; st.hwBr = f < 505 ? (f - 489) * 0.3 : 0; } }
  if (f >= 909) { st.hwB = [-0.95, 0.55, -1.5]; st.bedPh = f < 1086; }
  st.lamp = f < 963 ? 1 : 1 - ss((f - 963) / 17);
  st.shoe = f < 996 ? 1 : 1 - ss((f - 996) / 16);
  st.hw = f < 1037 ? 1 : 1 - ss((f - 1037) / 15);
  if (s === "N") st.screen = "selfie";
  if (s === "O") st.screen = "restSelfie";
  if (s === "V") st.screen = "youPic";
  return st;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const P0 = [PH[0], PH[1], PH[2] + 1.12], PL = [PH[0], PH[1], PH[2]];
const pc = (dx, dy, dz, ox = 0) => [P0[0] + dx + ox, P0[1] + dy, P0[2] + dz];
const SY = (v) => PH[1] + (0.5 - v / 800) * 0.69, SX = (u) => PH[0] + (u / 400 - 0.5) * 0.34;
const YP = [FX - 0.4, 0, 0.9], NP = [FX + 0.45, 0, 0.1];
const PLF = [PH[0] + FX, PH[1], PH[2]];
const SEATY = [-0.72, 0.5, -1.4], SEATN = [-1.5, 0.5, -2.05];
const Q1 = [C(963, [0.6, 1.25, -1.35], [0.05, 0.98, -2.78], 40, 0), C(992, [0.5, 1.22, -1.6], [0.05, 1.0, -2.78], 40, -2, ss)];
const CAMS = {
  A: [C(0, [FX + 0.7, 0.45, 3.4], [FX, 2.9, -4], 58, -3), C(78, [FX + 0.5, 0.45, 4.3], [FX, 2.9, -4], 58, 1, ss)],
  B: [C(79, [FX + 2.4, 4.6, 8.5], [FX, 1.2, -12], 50, 0), C(162, [FX + 1.6, 5.6, 8.0], [FX, 1.6, -12], 50, -2, ss)],
  C: [C(163, [FX + 0.55, 1.45, 4.2], [FX, 1.35, 0.3], 40, 0), C(228, [FX + 0.45, 1.45, 3.8], [FX, 1.35, 0.3], 40, 1, ss)],
  D: [C(229, [FX - 0.85, 1.6, 2.75], [FX - 0.4, 1.55, 0.9], 36, 2), C(276, [FX - 0.8, 1.6, 2.55], [FX - 0.4, 1.55, 0.9], 36, 3, ss)],
  E: [C(277, [FX + 0.62, 1.85, 2.2], [FX + 0.45, 1.75, 0.1], 36, 0), C(344, [FX + 0.6, 2.0, 1.6], [FX + 0.45, 2.05, 0.1], 36, -2, ss)],
  F: [C(345, [FX + 0.3, 1.4, 3.6], [FX, 1.5, 0], 46, 0), C(372, [FX + 0.3, 1.3, 3.7], [FX, 1.8, 0], 46, 0, ss), C(425, [FX + 0.2, 0.9, 4.2], [FX - 2.6, 21, -24], 52, -2, ss)],
  G: [C(435, [FX - 1.6, 0.7, 3.3], [FX - 0.3, 2.6, -2], 50, 2), C(470, [FX - 1.4, 0.6, 3.6], [FX - 1.2, 9, -10], 54, -1, ss), C(486, [FX - 1.35, 0.6, 3.7], [FX - 2.4, 15, -16], 54, -1, ss)],
  H: [C(487, [-0.55, 1.45, 0.3], [-1.15, 0.65, -1.7], 40, 0), C(539, [-0.6, 1.4, 0.0], [-1.1, 0.65, -1.65], 40, 2, ss)],
  I: [C(540, [FX - 0.15, 1.6, 3.0], [FX - 0.4, 1.55, 0.9], 36, 0), C(592, [FX - 0.18, 1.6, 2.7], [FX - 0.4, 1.55, 0.9], 36, -2, ss)],
  J: [C(593, [FX + 1.3, 1.7, 2.7], [FX + 0.25, 1.65, 0.2], 40, -2), C(633, [FX + 1.2, 1.75, 2.45], [FX + 0.3, 1.75, 0.15], 40, -3, ss)],
  K: [C(634, [FX + 0.2, 1.72, 2.4], [FX + 0.42, 1.62, 0.1], 38, 1), C(716, [FX + 0.22, 1.74, 2.0], [FX + 0.42, 1.65, 0.1], 38, 3, ss)],
  L: [C(717, [FX + 1.2, 5.9, 3.4], [FX, 4.0, -3.6], 52, 0), C(765, [FX + 0.8, 6.1, 2.6], [FX, 4.3, -3.6], 52, -4, ss)],
  M: [C(766, [FX + 0.02, 1.65, 2.45], [FX, 1.95, -1.5], 50, 0), C(825, [FX + 0.02, 1.65, 2.15], [FX, 2.0, -1.5], 50, 2, ss)],
  N: [C(826, pc(0, 0, 0.08, FX), PLF, 40, 0), C(882, pc(0, 0, -0.08, FX), PLF, 40, 1, ss)],
  O: [C(883, pc(0, -0.08, 0.02, FX), [PLF[0], PLF[1] - 0.08, PLF[2]], 40, 0), C(908, pc(0, -0.1, -0.12, FX), [PLF[0], PLF[1] - 0.1, PLF[2]], 40, 2, ss)],
  P: [C(909, [0.55, 1.55, 1.7], [-1.1, 0.95, -1.8], 42, 0), C(962, [0.45, 1.5, 1.4], [-1.1, 0.9, -1.8], 42, -1, ss)],
  Q: Q1, Q2: Q1,
  R: [C(993, [0.15, 0.55, 0.65], [-0.45, 0.16, -0.75], 40, 0), C(1034, [0.05, 0.5, 0.4], [-0.45, 0.16, -0.75], 40, 2, ss)],
  Sx: [C(1035, [1.95, 1.45, -1.0], [1.4, 0.9, -2.55], 40, 0), C(1067, [1.85, 1.4, -1.2], [1.38, 0.9, -2.55], 40, -2, ss)],
  T: [C(1068, [-0.05, 1.4, 0.9], [-1.15, 1.0, -1.9], 40, 0), C(1113, [-0.15, 1.38, 0.6], [-1.2, 1.0, -1.9], 40, 1, ss)],
  U: [C(1114, [-1.15, 1.45, -0.45], [-1.5, 1.32, -2.05], 36, 0), C(1183, [-1.2, 1.45, -0.75], [-1.5, 1.35, -2.05], 36, -2, ss)],
  V: [C(1184, pc(0, -0.04, 0.06), [PH[0], PH[1] - 0.04, PH[2]], 40, 0), C(1225, pc(0, -0.06, -0.2), [PH[0], PH[1] - 0.06, PH[2]], 40, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [0, 0], B: [0, 0], C: [3.7, 9], D: [1.95, 13], E: [1.9, 12], F: [0, 0], G: [0, 0], H: [2.0, 9], I: [2.15, 13], J: [2.6, 11], K: [2.25, 12], L: [0, 0], M: [1.9, 9],
  N: [1.1, 12], O: [1.1, 12], P: [3.3, 8], Q: [1.45, 11], Q2: [1.45, 11], R: [1.4, 11], Sx: [1.65, 10], T: [2.5, 10], U: [1.35, 13], V: [1.1, 14] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.phone ? K.phoneHeld(opt.phone) : undefined, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.phone || "") + (opt.after ? "a" : ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...o });
const noa = (f, pos, o = {}) => person("noa", K.NOA, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), expr: "stern", after: K.bun, ...o });
const secAt = (f) => (f < 277 ? 10 : Math.max(1, 10 - Math.floor((f - 277) / 55)));
const tagOn = (out, f, pos, h = 0.26) => { const sc = secAt(f); out.push(fx("tag", "t" + sc, K.ctag(sc), [pos[0], pos[1] + 2.12, pos[2]], h * (1 + (sc <= 3 ? 0.05 * Math.sin(f * 0.6) : 0)), 320, 130)); };
const finger = (out, f, tx, ty, tz, tap, inF, h = 0.42, hand = K.thumb) => {
  const t = easeOut(clamp((f - inF) / 10)), d = Math.abs(f - tap), press = tap && d < 4 ? 1 - d / 4 : 0;
  out.push(fx("fg", "fg" + (hand === K.thumb ? "y" : "n"), hand(), [tx + 0.371 * h + 0.25 * (1 - t), ty - 0.786 * h - 0.3 * (1 - t), tz + 0.09 - 0.05 * press], h, 700, 700, { k: 1.4 }));
};
const debris = (out, f, z) => { for (let i = 0; i < 8; i++) { const ph = ((f * 0.04 + i * 0.37) % 1), side = i % 2 ? 1 : -1;
  out.push(fx("db" + i, "db" + (i % 2), K.pix(i % 2), [FX + side * (2.0 + 0.6 * ph), 0.2 + 2.2 * ph, z + 1.2 - 0.6 * (i % 3)], 0.22 * (1 - ph * 0.6), 100, 100)); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { const w = walk(f, 0, 1.9, 2.6), w2 = walk(f, 0, 1.9, 2.5);
    out.push(you(f, [FX - 0.12, 0, 0.6 + w.dist * 0.3], { mode: "march", phase: w.phase, expr: "shock", armL: "up", armR: "up", blink: 0 }));
    const np = [FX + 0.55, 0, -0.9 + w2.dist * 0.5]; out.push(noa(f, np, { mode: "march", phase: (w2.phase + 0.3) % 1, expr: "shock", blink: 0 })); tagOn(out, f, np, 0.3); debris(out, f, binZ(f)); }
  if (s === "B") { const w = walk(f, 0, 1.9, 2.6), w2 = walk(f, 0, 1.9, 2.5);
    out.push(you(f, [FX - 0.5, 0, Math.min(0.9, -0.6 + w.dist * 0.7)], { mode: "march", phase: w.phase, expr: "shock", armL: "up", armR: "up", blink: 0 }));
    const np = [FX + 0.6, 0, Math.min(0.1, -1.1 + w2.dist * 0.7)]; out.push(noa(f, np, { mode: "march", phase: (w2.phase + 0.3) % 1, expr: "nervous" })); tagOn(out, f, np, 0.5); debris(out, f, binZ(f)); }
  const tw = ["C", "D", "E", "F", "G", "I", "J", "K", "M"].includes(s);
  if (tw) {
    let yp = YP, np = NP, yo = {}, no = {};
    if (s === "C") { yo = { expr: "nervous", look: 0.5 }; no = { expr: "stern", look: -0.5, armL: "hip", armR: "hip" }; }
    if (s === "D") { yo = { expr: "nervous", look: 0.5, armL: "face", headTilt: -4 }; no = { expr: "stern", look: -0.5, armL: "hip", armR: "hip" }; }
    if (s === "E") { no = { expr: "nervous", look: 0, headTilt: 4 }; }
    if (s === "F") { const up = f > 372; yo = { expr: up ? "shock" : "nervous", look: 0, headTilt: up ? 6 : 0 }; no = { expr: up ? "shock" : "nervous", headTilt: up ? -6 : 0 }; }
    if (s === "G") { const thr = f >= 440 && f < 452; yo = { expr: "stern", armR: f < 446 ? "up" : thr ? "up" : "out", armL: "hip", headTilt: 5 }; no = { expr: "nervous", look: -0.5 }; }
    if (s === "I") { yo = { expr: f < 566 ? "relief_open" : "grin", look: 0.25, armL: f > 566 ? "raise" : undefined }; no = { expr: "nervous", look: -0.5 }; }
    if (s === "J") { no = { expr: "nervous", look: -0.25, headTilt: -8 }; yo = { expr: "grin", look: 0.5 }; }
    if (s === "K") { no = { expr: f < 684 ? "stern" : "pained", look: -0.75, armR: f > 640 ? "out" : "hip", armL: "hip", headTilt: f > 684 ? 4 : 0 }; yo = { expr: "shock", look: 0.5 }; }
    if (s === "M") { const t = ss((f - 768) / 18); np = [lerp(FX + 0.75, FX + 0.28, t), 0, lerp(0.1, 0.4, t)]; yp = [FX - 0.25, 0, 0.5];
      yo = { expr: f < 812 ? "nervous" : "grin", look: 0, armR: "up", phone: "#cfe4ff", armL: "out", tilt: 6 }; no = { expr: f < 790 ? "shock" : f < 812 ? "nervous" : "grin", look: -0.25, tilt: -8 * t, headTilt: -6 * t }; }
    out.push(you(f, yp, yo)); out.push(noa(f, np, no)); if (s !== "M" || f < 818) tagOn(out, f, np);
    if (s === "G" && f > 478 && f < 492) { const t2 = (f - 478) / 14; out.push(fx("pop", "pp" + q(t2, 0.1), K.burst(t2, "#ffffff"), [FX - 3.2, 21.6, -23.2], 5, 500, 500)); }
  }
  if (s === "L") { for (let i = 0; i < 9; i++) { const ph = ((f - 717) * 0.05 + i * 0.27) % 1, a = i * 2.1;
    const from = [FX + 3.5 * Math.cos(a), 1.0 + 2.2 * (i % 3), -0.5 + 2 * Math.sin(a)], to = [FX, 4.9, binZ(f)];
    if (f > 726) out.push(fx("w" + i, "wind", K.streak(), [lerp(from[0], to[0], ph), lerp(from[1], to[1], ph), lerp(from[2], to[2], ph)], 0.08, 400, 80, { roll: Math.atan2(to[1] - from[1], to[0] - from[0]) })); } }
  if (s === "H" && f >= 489 && f < 500) { const t2 = (f - 489) / 11; out.push(fx("pop", "pp" + q(t2, 0.1), K.burst(t2, "#dfeeff"), [-1.25, 0.6, -1.7], 0.9, 500, 500)); }
  if (s === "N") { /* phone only */ }
  if (s === "O") finger(out, f, SX(200) + FX, SY(718), PH[2], TAP, 883);
  if (s === "P") { const t = clamp((f - 909) / 13), y = lerp(2.6, 0.5, t * t), land = f >= 922;
    out.push(you(f, land ? SEATY : [SEATY[0] + 0.1, y, SEATY[2]], { mode: land ? "sit" : "fall", h: 2.1, blob: false, expr: land ? (f < 940 ? "dazed" : "relief_open") : "shock", armL: land ? undefined : "up", armR: land ? undefined : "up" }));
    out.push(noa(f, land ? SEATN : [SEATN[0] - 0.1, y + 0.15, SEATN[2]], { mode: land ? "sit" : "fall", h: 2.1, blob: false, expr: land ? (f < 945 ? "dazed" : "relief") : "shock", armL: land ? undefined : "up", armR: land ? undefined : "up" }));
    if (land && f < 934) { const t2 = (f - 922) / 12; out.push(fx("dust", "d" + q(t2, 0.12), K.puff(t2), [-1.1, 0.6, -1.5], 1.4, 500, 500)); } }
  if (s === "T" || s === "U") { const has = f >= 1086;
    out.push(you(f, SEATY, { mode: "sit", h: 2.1, blob: false, expr: "relief", look: -0.5 }));
    out.push(noa(f, SEATN, { mode: "sit", h: 2.1, blob: false, expr: s === "U" ? (f < 1161 ? "neutral" : "smile_closed") : "neutral", look: has ? 0.25 : 0.5, headTilt: has ? -6 : 0, armR: has ? "hold" : f > 1074 ? "out" : undefined, phone: has ? "#cfe4ff" : undefined })); }
  if (s === "V") finger(out, f, SX(200), SY(716), PH[2], 0, 1192, 0.42, K.noaHand);
  return out;
};
const END = FRAMES - 24;
const INSERT = ["N", "O", "V"];
export const hudAt = (f) => {
  const id = shotAt(f).id, out = [...capAt(f, INSERT.includes(id) ? { y: 1660 } : {})];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
