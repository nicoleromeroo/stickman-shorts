// The Santa Tracker Started With a Wrong Number — 1458 frames (48.59 s), Jarnathan v3 voice. KNOWN-THING (slot2), YOU video.
// True (NPR 2014, af.mil): 1955, misprinted number in a newspaper ad, the call reached an air-defence colonel, he played along;
// the sleigh drawing is his son's recollection ("His son says"). The app, ad, map and number are our own drawings.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { OX, NX, RX, MX } from "./world.js";
export const FRAMES = 1458;
const S = (id, a, b, set, light, sunAt, shadowR = 6) => ({ id, a, b, set, light, sunAt, shadowR });
const BED = [-0.3, 0, -1.5];
export const SHOTS = [
  S("A", 0, 69, "bed", "bednight", BED), S("A2", 70, 155, "p", "bednight", BED),
  S("B", 156, 341, "old", "retro", [OX, 0, -1.5], 7), S("C", 342, 464, "old", "retro", [OX, 0, -1.5]),
  S("C2", 465, 519, "news", "retro", [NX, 0, 0]), S("D", 520, 604, "news", "retro", [NX, 0, 0]),
  S("E", 605, 795, "radar", "radar", [RX, 0, -1], 9), S("F", 796, 934, "radar", "radar", [RX, 0, -1]), S("G", 935, 1001, "radar", "radar", [RX, 0, -1]),
  S("G2", 1002, 1081, "old", "retro", [OX, 0, -1.5]), S("H", 1082, 1225, "radar", "radar", [RX - 1.5, 0, -2.5], 7),
  S("I", 1226, 1367, "vol", "interior", [MX, 0, -1], 8), S("J", 1368, 1457, "bed", "bednight", BED),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 155.5, 0.85), fl(f, 604.5, 0.3), fl(f, 1001.5, 0.3), fl(f, 1081.5, 0.3), fl(f, 1225.5, 0.75), fl(f, 1367.5, 0.4));
const FLIP = 566, RING = 621;
const KICKS = [{ f: FLIP, a: 0.5 }, { f: RING, a: 0.35 }, { f: 943, a: 0.45 }, { f: 1227, a: 0.3 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const o3 = (X) => (x, y, z) => [X + x, y, z], O = o3(OX), N = o3(NX), R = o3(RX), M = o3(MX);
const DG = [0.38, 0.98]; // the wrong digit on the newspaper (local x, y)
const CAMS = {
  A: [C(0, [-0.92, 1.3, 1.05], [-0.45, 1.2, -2.0], 40, 2), C(69, [-0.9, 1.3, 0.8], [-0.45, 1.2, -2.0], 40, 0, ss)],
  A2: [C(70, [-0.33, 1.15, 0.98], [-0.35, 1.15, -0.2], 40, 0), C(155, [-0.35, 1.15, 0.86], [-0.35, 1.15, -0.2], 40, -1, ss)],
  B: [C(156, O(-1.0, 1.9, -1.55), O(-1.0, 1.9, -3.25), 40, -2), C(205, O(-1.0, 1.9, -1.7), O(-1.0, 1.9, -3.25), 40, 0, ss), C(290, O(-0.25, 1.6, 1.9), O(-0.2, 1.15, -2.4), 48, 1, ss, [[OX - 0.8, 1.8, 0.2]]), C(341, O(-0.2, 1.58, 1.7), O(-0.2, 1.15, -2.4), 48, 0, ss)],
  C: [C(342, O(0.25, 1.25, 1.3), O(0.3, 1.0, -1.4), 40, 0), C(464, O(0.28, 1.2, 0.55), O(0.3, 1.02, -1.4), 40, -2, ss)],
  C2: [C(465, N(0, 1.6, 3.5), N(0, 1.6, 0), 46, 2), C(478, N(0, 1.6, 3.05), N(0, 1.6, 0), 46, 0, easeOut), C(519, N(0, 1.6, 2.9), N(0, 1.6, 0), 46, 0, ss)],
  D: [C(520, N(0.1, 1.2, 1.8), N(0.1, 1.15, 0), 42, 0), C(560, N(DG[0], DG[1], 1.0), N(DG[0], DG[1], 0), 40, 0, ss), C(FLIP + 4, N(DG[0], DG[1], 0.8), N(DG[0], DG[1], 0), 40, 4, easeOut), C(604, N(DG[0], DG[1], 0.74), N(DG[0], DG[1], 0), 40, 3, ss)],
  E: [C(605, R(-0.4, 2.3, 5.2), R(-0.2, 2.0, -3), 52, 0), C(700, R(0.55, 1.6, 1.7), R(0.6, 1.2, -1.0), 44, -2, ss, [[RX + 0.1, 2.0, 3.6]]), C(795, R(0.6, 1.55, 1.45), R(0.62, 1.2, -1.0), 44, -1, ss)],
  F: [C(796, R(0.84, 1.8, 0.75), R(1.0, 1.72, -1.25), 40, 0), C(934, R(0.9, 1.78, 0.45), R(1.0, 1.72, -1.25), 40, 2, ss)],
  G: [C(935, R(0.75, 1.7, 1.7), R(0.85, 1.65, -1.6), 46, 2), C(1001, R(0.65, 1.75, 2.0), R(0.8, 1.7, -1.6), 46, -1, ss)],
  G2: [C(1002, O(0.58, 1.2, 0.6), O(0.44, 1.15, -1.4), 40, 2), C(1081, O(0.54, 1.2, 0.4), O(0.44, 1.15, -1.4), 40, -1, ss)],
  H: [C(1082, R(-2.1, 1.85, 0.9), R(-2.2, 2.05, -3.2), 46, 0), C(1118, R(-2.1, 1.85, 0.8), R(-2.2, 2.05, -3.2), 46, 0, ss), C(1200, R(-1.6, 1.9, 0.6), R(-1.7, 2.1, -3.2), 46, -2, ss), C(1225, R(-1.6, 1.9, 0.5), R(-1.7, 2.1, -3.2), 46, -2, ss)],
  I: [C(1226, M(-0.2, 1.95, 3.7), M(0.05, 1.3, -1.4), 48, 0), C(1367, M(0.4, 2.05, 4.3), M(0.05, 1.4, -1.6), 48, 2, ss)],
  J: [C(1368, [-0.95, 1.35, 1.4], [-0.5, 1.2, -2.0], 42, 0), C(1412, [-0.92, 1.34, 1.2], [-0.5, 1.2, -2.0], 42, 0, ss), C(1440, [-0.72, 1.3, 0.45], [-0.6, 1.2, -1.35], 40, 3, easeOut), C(1457, [-0.71, 1.3, 0.4], [-0.6, 1.2, -1.35], 40, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.45, 9]], A2: [[70, 1.12, 10]], B: [[156, 1.65, 8], [205, 1.7, 8], [290, 0, 0]], C: [[342, 2.7, 9], [464, 1.95, 10]], C2: [[465, 0, 0]], D: [[520, 0, 0]],
  E: [[605, 0, 0], [660, 0, 0], [700, 2.9, 6]], F: [[796, 2.0, 10], [934, 1.7, 10]], G: [[935, 3.4, 6]], G2: [[1002, 1.9, 9], [1081, 1.7, 9]], H: [[1082, 0, 0]], I: [[1226, 0, 0]], J: [[1368, 3.0, 8], [1412, 2.8, 8], [1440, 1.75, 10]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
const ringing = (f) => f >= RING && f < 790 && (f - RING) % 40 < 26;
export const worldAt = (f) => {
  const id = shotAt(f).id, w = {};
  if (id === "A2") w.route = lerp(0.05, 0.6, ramp(f, 70, 155, (t) => t));
  if (id === "D") { w.wob = ramp(f, 530, 556) * (f < FLIP + 6 ? 1 : 0.3); w.flip = f >= FLIP ? 1 : 0; w.circ = f >= FLIP + 2 ? back(clamp((f - FLIP - 2) / 8), 2) : 0; }
  if (id === "E") w.ring = ringing(f) ? 1 : 0;
  if (["F", "G", "H"].includes(id)) w.lifted = true;
  if (id === "H") w.sketch = ramp(f, 1118, 1198, (t) => clamp(t));
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const SEAT = [-0.62, 0.5, -1.35];
const sit = (f, o = {}) => person("you", K.YOU, SEAT, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, mode: "sit", h: 2.1, blob: false, ground: 0.06, ...o });
const KID = [OX + 0.3, 0, -1.4];
const kid = (f, o = {}) => person("kid", K.YOU55, KID, { seed: 5, blink: blinkAt(f, 5), tilt: idle(f, 5).tilt, ...o });
const COL = [RX + 0.9, 0, -1.25];
const colonel = (f, o = {}) => person("col", K.COLONEL, COL, { seed: 11, blink: blinkAt(f, 11), tilt: idle(f, 11).tilt, ...o });
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.2, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2]], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
const PHONE = K.phoneHeld("#8ab4ff"), RED = K.handset("#d8343e"), BLACK = K.handset("#1c1630");
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(sit(f, { expr: f < 40 ? "smile" : "grin", look: 0.2, headTilt: 3, armR: "hold", heldR: PHONE, kx: "ph" }));
  if (s === "J") { const up = f >= 1415; out.push(sit(f, { expr: f < 1383 ? "smile" : up ? "laugh" : "grin", look: up ? 0.25 : 0, headTilt: up ? 4 : 0, armR: up ? "hold" : "hip", heldR: up ? PHONE : undefined, armL: "hip", kx: up ? "ph" : "" }));
    if (up) spark(out, f, 1420, [SEAT[0] + 0.25, 1.15, SEAT[2] + 0.2], 8, 0.35, 22, 0.08); }
  if (s === "B") out.push(kid(f, { expr: "neutral", look: 0.25, armR: "hold", armL: "hold", heldR: K.paper, kx: "pp" }));
  if (s === "C") { const g = f >= 465 - 20; out.push(kid(f, { expr: f < 408 ? "smile" : g ? "grin" : "smile", look: 0.25, headTilt: g ? 4 : 0, armR: f >= 420 ? "raise" : "hold", armL: "hold", heldR: K.paper, kx: "pp" })); }
  if (s === "G2") { out.push(kid(f, { expr: Math.floor(f / 10) % 2 ? "laugh" : "grin", armR: "raise", heldR: BLACK, armL: f >= 1026 ? "up" : "hip", headTilt: 5 * Math.sin(f * 0.15), kx: "hs" }));
    if (f >= 1010) { const t = ((f - 1010) % 40) / 40; out.push(fx("ha", "ha", K.laughNote(), [KID[0] - 0.45, 1.55 + 0.3 * t, KID[2] + 0.1], 0.22, 300, 200, { roll: 0.1 * Math.sin(f * 0.2) })); }
    spark(out, f, 1034, [KID[0] + 0.1, 1.6, KID[2] + 0.2], 9, 0.5, 24, 0.12); }
  if (s === "E") { const r = ringing(f); out.push(colonel(f, { expr: f < RING ? "neutral" : f < 700 ? "stern" : "nervous", look: f < 690 ? -0.75 : 0.5, armL: "hip", armR: "hip", headTilt: f >= 700 ? -3 : 0 }));
    out.push(person("staff", K.STAFF, [RX - 2.2, 0, -2.8], { seed: 13, blink: blinkAt(f, 13), expr: "neutral", look: -0.5, armR: "hold", armL: "hip" }));
    if (r) out.push(fx("rg", "rg" + (Math.floor(f / 4) % 2), K.rings(Math.floor(f / 4)), [RX + 0.15, 0.86, -0.42], 0.55, 300, 300)); }
  if (s === "F") out.push(colonel(f, { expr: f < 840 ? "stern" : "neutral", look: 0.25, armR: "raise", heldR: RED, armL: "hip", headTilt: f < 840 ? -4 : 3, kx: "hs" }));
  if (s === "G") { out.push(colonel(f, { expr: f < 967 ? "grin" : "laugh", look: -0.5, armR: "raise", heldR: RED, armL: f >= 960 ? "out" : "hip", headTilt: 4, kx: "hs" })); spark(out, f, 945, [COL[0], 2.1, COL[2] + 0.2], 8, 0.5, 22, 0.12); }
  if (s === "H") { const u = worldAt(f).sketch ?? 0, w = walk(f, 1118, 0.75); const x = RX - 2.59 + 1.6 * u - 0.25;
    out.push(person("staff", K.STAFF, [Math.min(x, RX - 1.2), 0, -2.75], { seed: 13, blink: blinkAt(f, 13), expr: u > 0.95 ? "grin" : "smile", look: -0.75, armR: "up", armL: "hip", mode: u > 0 && u < 1 ? "stroll" : "stand", phase: w.phase }));
    out.push(colonel(f, { expr: "laugh", look: -0.75, armR: "raise", heldR: RED, armL: "hip" }));
    if (u >= 1) spark(out, f, 1199, [RX - 1.2, 2.5, -3.1], 10, 0.8, 24, 0.18); }
  if (s === "I") { const D = [[-0.4, 0.4], [0.55, -0.55], [-0.55, -1.5], [0.55, -2.45]];
    D.forEach(([x, z], i) => out.push(person("v" + i, K.VOLS[i], [MX + x, 0, z], { seed: 20 + i, blink: blinkAt(f, 20 + i), expr: Math.floor((f + i * 17) / 34) % 2 ? "laugh" : "smile", look: i % 2 ? -0.25 : 0.25, armR: "raise", heldR: K.phoneEar, armL: i % 2 ? "out" : "hip", headTilt: 3 * Math.sin(f * 0.07 + i), kx: "ph" }))); }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 64) out.push({ text: "SANTA\nTRACKER?", y: 280, size: 150, color: "#ffe066", alpha: f < 58 ? 1 : 1 - (f - 58) / 6 });
  put(216, 262, "WRONG\nNUMBER", { size: 150, y: 290, color: "#ff8a7a" });
  put(262, 341, "1955", { size: 240 });
  put(372, 440, "COLORADO", { size: 130 });
  put(FLIP, 604, "MISPRINTED", { size: 130, color: "#ff8a7a" });
  put(680, 790, "AIR FORCE\nCOLONEL", { size: 120, y: 280 });
  put(796, 840, "DID HE\nHANG UP?", { size: 150, y: 290 });
  put(840, 934, "YES OR NO?", { size: 140, color: "#b8f08a", box: "rgba(20,12,30,0.78)" });
  put(943, 1001, "HE DIDN'T.", { size: 150 });
  put(1226, 1367, "71 YEARS\nLATER", { size: 150, y: 290 });
  put(1375, END, "GO ON.", { size: 160 });
  return out;
};
