// The Twelve Days of Christmas, Delivered to YOU — 1482 frames (49.40 s), Jarnathan v3 voice. WHAT-IF (slot2), YOU video. True maths (PNC index 2026, ABC6).
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { LX, BX, CX } from "./world.js";
export const FRAMES = 1482;
const S = (id, a, b, set, light, sunAt, shadowR = 10) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 41, "porch", "winter", [0, 0, 1], 10), S("A2", 42, 147, "porch", "winter", [0, 0, 2], 18),
  S("B", 148, 280, "living", "homewarm", [LX, 0, -1], 6), S("B2", 281, 321, "living", "homewarm", [LX, 0, -1], 6), S("C", 322, 485, "living", "homewarm", [LX, 0, -1], 8),
  S("D", 486, 623, "living", "homewarm", [LX, 0, -1], 7), S("E", 624, 728, "bath", "interior", [BX, 0, -1], 7), S("F", 729, 838, "living", "homewarm", [LX, 0, -1], 8),
  S("G", 839, 951, "porch", "winter", [0, 0, 2], 20), S("H", 952, 1073, "living", "homewarm", [LX, 0, -1], 8), S("I", 1074, 1201, "cal", "homewarm", [CX, 0, 2], 8),
  S("J", 1202, 1341, "porch", "winter", [0, 0, 3], 14), S("K", 1342, 1481, "living", "homewarm", [LX, 0, -2], 6),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 147.5, 0.8), fl(f, 623.5, 0.5), fl(f, 728.5, 0.4), fl(f, 838.5, 0.6), fl(f, 951.5, 0.4), fl(f, 1073.5, 0.4), fl(f, 1201.5, 0.5), fl(f, 1341.5, 0.4));
const DAYF = (d) => 330 + (d - 2) * 28; // calendar flips in shot C
const KICKS = [{ f: 8, a: 0.4 }, { f: 92, a: 0.5 }, { f: 680, a: 0.5 }, { f: 925, a: 0.6 }, { f: 1041, a: 0.6 }, { f: 1238, a: 0.7 }, { f: 1457, a: 0.5 }, ...[2, 3, 4, 5, 6].map((d) => ({ f: DAYF(d) + 2, a: 0.25 }))];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const at = (X) => (x, y, z) => [X + x, y, z], l3 = at(LX), b3 = at(BX), c3 = at(CX);
const CAMS = {
  A: [C(0, [-0.15, 1.75, 3.6], [0.0, 1.85, 0.3], 40, -2), C(41, [-0.12, 1.72, 3.3], [0.0, 1.85, 0.3], 40, 1, ss)],
  A2: [C(42, [-0.1, 1.8, 4.6], [0.0, 1.8, 0.3], 42, 0), C(70, [-0.1, 1.8, 4.6], [0.0, 1.8, 0.3], 42, 0, ss), C(128, [0.4, 4.6, 14.5], [0.0, 2.3, 1.5], 50, 2, ss, [[0.3, 2.8, 9]]), C(147, [0.42, 4.7, 14.9], [0.0, 2.3, 1.5], 50, 2, ss)],
  B: [C(148, l3(0.2, 1.5, 1.9), l3(0.05, 1.3, -0.8), 40, 0), C(280, l3(0.1, 1.48, 1.6), l3(0.05, 1.32, -0.8), 39, 2, ss)],
  B2: [C(281, l3(0.75, 1.7, 1.7), l3(0.3, 1.8, -1.6), 40, -2), C(321, l3(0.7, 1.7, 1.5), l3(0.3, 1.82, -1.6), 40, 1, ss)],
  C: [C(322, l3(0.2, 2.2, 4.4), l3(0, 1.4, -1.5), 48, 0), C(485, l3(0.4, 2.8, 6.0), l3(0.2, 1.3, -1.5), 50, -1, ss)],
  D: [C(486, l3(-0.3, 1.7, 3.6), l3(-0.55, 1.85, 0.4), 40, 0), C(623, l3(-0.4, 1.72, 3.1), l3(-0.55, 1.85, 0.4), 40, 2, ss)],
  E: [C(624, b3(-0.2, 1.75, 4.4), b3(0.1, 1.2, -2.3), 50, 0), C(728, b3(0.0, 1.6, 3.6), b3(0.1, 1.05, -2.3), 48, -2, ss)],
  F: [C(729, l3(0.0, 1.9, 5.4), l3(0, 1.5, -2.0), 48, 0), C(838, l3(0.15, 1.8, 4.8), l3(0.15, 1.55, -2.0), 47, 2, ss)],
  G: [C(839, [0.4, 1.7, 12.5], [0.0, 2.4, 1.5], 50, 0), C(951, [0.9, 7.5, 17.5], [0.0, 3.0, 0], 52, -2, ss)],
  H: [C(952, l3(-0.6, 3.3, 5.6), l3(0.6, 1.1, -1.3), 50, 0), C(1041, l3(-0.3, 3.0, 4.8), l3(0.7, 1.2, -1.3), 49, -2, ss), C(1073, l3(-0.25, 2.95, 4.6), l3(0.7, 1.2, -1.3), 49, -2, ss)],
  I: [C(1074, c3(0, 4.25, 10.8), c3(0, 3.95, 0), 46, 0), C(1150, c3(0, 4.15, 10.2), c3(0, 3.9, 0), 46, 0, ss), C(1176, c3(-1.35, 1.6, 3.4), c3(-1.55, 1.0, 0), 40, 3, easeOut), C(1201, c3(-1.35, 1.55, 3.2), c3(-1.55, 1.0, 0), 40, 2, ss)],
  J: [C(1202, [0.55, 1.0, 7.2], [0.05, 1.55, 0.4], 46, 0), C(1238, [0.55, 1.0, 7.0], [0.05, 1.55, 0.4], 46, 0, ss), C(1341, [0.7, 1.4, 9.0], [0.0, 1.2, 1.5], 48, -2, ss)],
  K: [C(1342, l3(0.3, 1.6, 3.8), l3(0, 1.3, -2.4), 44, 0), C(1372, l3(0.25, 1.55, 3.4), l3(0, 1.32, -2.4), 44, 0, ss), C(1452, l3(0.08, 1.45, 1.2), l3(0, 1.4, -2.4), 42, 3, easeOut), C(1481, l3(0.06, 1.45, 1.05), l3(0, 1.4, -2.4), 42, 2, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.3, 9]], A2: [[42, 4.3, 8], [80, 0, 0]], B: [[148, 2.6, 10], [240, 2.6, 10], [275, 3.4, 9]], B2: [[281, 3.3, 10]], C: [[322, 0, 0]], D: [[486, 3.2, 10]], E: [[624, 0, 0]], F: [[729, 0, 0]], G: [[839, 0, 0]], H: [[952, 0, 0]], I: [[1074, 0, 0]], J: [[1202, 6.6, 6], [1260, 0, 0]], K: [[1342, 6.0, 6], [1440, 3.5, 10]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
const cum = (d) => d * (d + 1) * (d + 2) / 6; // gifts received by day d
export const worldAt = (f) => {
  const id = shotAt(f).id, w = {};
  if (id === "A") w.door = ramp(f, 0, 12, easeOut);
  if (id === "A" || id === "A2") { w.birds = 0.16; w.yard = 1; }
  if (id === "G") { w.birds = lerp(0.3, 1, ramp(f, 845, 925, ss)); }
  if (id === "J") { w.birds = 0.55; w.rc = ramp(f, 1214, 1300, ss); }
  if (["B", "B2"].includes(id)) { w.day = 1; w.trees = 0; w.gifts = 0; }
  if (id === "C") { let d = 1; for (let k = 2; k <= 6; k++) if (f >= DAYF(k)) d = k; w.day = d; w.trees = d - 1; const pd = Math.min(6, d), t = clamp((f - DAYF(pd)) / 10); w.gifts = d === 1 ? 0 : lerp(cum(d - 1), cum(d), t); }
  if (id === "D") { w.day = 6; w.trees = 5; w.gifts = 56; }
  if (id === "F") { w.day = 10; w.trees = 9; w.gifts = 80; w.lbirds = 0.2; }
  if (id === "H") { w.day = 12; w.trees = 11; w.gifts = 80; w.lbirds = lerp(0.4, 0.8, ramp(f, 952, 1050)); }
  if (id === "K") { w.day = 12; w.trees = 11; w.gifts = 80; w.lbirds = 1; }
  if (id === "I") w.grid = f >= 1158 ? 13 : Math.min(12, Math.max(1, Math.floor((f - 1074) / 6) + 1));
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, ...o });
const feathers = (out, f, c, n, R, H, id = "fe") => { for (let i = 0; i < n; i++) { const t = ((f * 0.6 + i * 37) % 90) / 90; out.push(fx(id + i, "fe" + (i % 3), K.feather(i), [c[0] + R * Math.sin(i * 2.3) + 0.2 * Math.sin(f * 0.07 + i), c[1] + H * (1 - t), c[2] + R * 0.5 * Math.cos(i * 1.7)], 0.16, 300, 300, { roll: Math.sin(f * 0.08 + i) * 0.8 })); } };
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.2, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2]], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
const lord = (out, f, i, x, y, z, up) => out.push(person("lord" + i, K.LORDS[i % 5], [x, y, z], { seed: 40 + i, blink: blinkAt(f, 40 + i), expr: up ? "laugh" : "grin", armL: up ? "up" : "out", armR: up ? "up" : "out", tilt: up ? 6 : 0, kx: "", blob: false, ground: 0 }));
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, [0, 0.18, 0.35], { expr: f < 10 ? "smile" : "shock", armR: f < 10 ? "hold" : "out", armL: f < 10 ? "hip" : "face", look: 0.25, ground: 0.18 }));
  if (s === "A2") { const sh = f >= 91; out.push(you(f, [0, 0.18, 0.35], { expr: sh ? "dazed" : "shock", armL: sh ? "face" : "out", armR: sh ? "face" : "out", headTilt: sh ? 5 * Math.sin(f * 0.2) : 0, ground: 0.18 })); }
  if (s === "B") { out.push(you(f, l3(0.4, 0, -1.65), { expr: "smile", armL: "hip", armR: "hip", look: 0.25 })); spark(out, f, 214, l3(-0.4, 1.55, -0.45), 8, 0.4, 22, 0.1); }
  if (s === "B2") out.push(you(f, l3(0.4, 0, -1.65), { expr: f >= 292 ? "grin" : "smile", armL: "hip", armR: f >= 292 ? "raise" : "hip", headTilt: f >= 292 ? 6 : 0, look: 0.25 }));
  if (s === "C") { const d = worldAt(f).day; out.push(you(f, l3(-0.55, 0, 1.2), { expr: d < 3 ? "smile" : d < 5 ? "nervous" : "shock", armL: d < 5 ? "hip" : "face", armR: d < 4 ? "hip" : "out", look: Math.sin(f * 0.05) * 0.5, headTilt: 3 * Math.sin(f * 0.1) }));
    for (let k = 2; k <= 6; k++) spark(out, f, DAYF(k), l3(2.0, 1.6, -1.0), 6, 0.6, 18, 0.16, "sp" + k); }
  if (s === "D") out.push(you(f, l3(-0.55, 0, 0.4), { expr: f < 590 ? "nervous" : "grin", armL: "out", armR: f < 590 ? "out" : "raise", headTilt: f < 590 ? 4 * Math.sin(f * 0.12) : 0, look: 0.5, tilt: 2 * Math.sin(f * 0.1) }));
  if (s === "E") { out.push(you(f, b3(-0.5, 0, 0.4), { expr: f >= 678 ? "shock" : "neutral", armL: f >= 678 ? "face" : "hold", armR: f >= 678 ? "out" : "hip", look: 0.5, tilt: f >= 678 ? 2 * Math.sin(f * 0.6) : 0 }));
    for (let i = 0; i < 7; i++) { const x = -1.2 + (i % 4) * 0.8 + (i >= 4 ? 0.4 : 0), z = i >= 4 ? -2.15 : -2.7, honk = Math.floor((f + i * 7) / 9) % 4 === 0 && f > 676; out.push(fx("sw" + i, "sw" + (i % 2) + (honk ? "h" : ""), K.swan(i % 2 ? 1 : -1, honk ? 1 : 0), b3(x, 0.62 + 0.02 * Math.sin(f * 0.15 + i), z), 0.75, 600, 500, { roll: 0.04 * Math.sin(f * 0.1 + i) })); } }
  if (s === "F") { out.push(you(f, l3(0.7, 0, 1.3), { expr: "shock", armL: "up", armR: "up", tilt: -4, headTilt: -4 }));
    for (let i = 0; i < 6; i++) { const P = 46, t = (((f - 729) + i * P / 6) % P) / P, z = -2.45 + (i % 3) * 0.45; lord(out, f, i, LX + lerp(-3.4, 3.4, t), 0.0 + 1.15 * Math.sin(Math.PI * t), z, t > 0.25 && t < 0.75); } }
  if (s === "G") { out.push(you(f, [0, 0.18, 0.35], { expr: "dazed", armL: "face", armR: "face", ground: 0.18 })); feathers(out, f, [0, 0.3, 4], 10, 4, 7); }
  if (s === "H") { out.push(you(f, l3(-0.25, 0, 1.2), { expr: f >= 1041 ? "shock" : "dazed", armL: f >= 1041 ? "up" : "face", armR: f >= 1041 ? "up" : "out", look: 0.5 })); spark(out, f, 1041, l3(1.6, 2.6, -0.8), 12, 1.2, 24, 0.24); }
  if (s === "J") { const sh = f >= 1238; out.push(you(f, [0, 0.18, 0.35], { expr: sh ? "shock" : "nervous", armL: sh ? "face" : "hold", armR: "out", ground: 0.18, tilt: sh ? 2 * Math.sin(f * 0.7) : 0 })); }
  if (s === "K") { const card = f >= 1452; out.push(you(f, l3(0, 0.5, -2.35), { mode: "sit", expr: card ? "grin" : f >= 1380 ? "smile_closed" : "dazed", armR: card ? "raise" : "hip", heldR: card ? K.giftCard : undefined, armL: "hip", kx: card ? "gc" : "", blob: false, look: 0, tilt: card ? 2 * Math.sin(f * 0.2) : 0 }));
    feathers(out, f, l3(0, 0.5, -1.6), 8, 1.4, 2.4, "fk"); if (card) spark(out, f, 1455, l3(0.38, 1.75, -2.1), 9, 0.5, 22, 0.12, "gs"); }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const foot = (a, b, text, y = 470) => put(a, b, text, { y, size: 54, color: "#ffffff", box: "rgba(20,12,30,0.7)", scale: 1 });
  if (f < 64) out.push({ text: "12 DAYS OF\nCHRISTMAS?", y: 270, size: 140, color: "#ffe066", alpha: f < 58 ? 1 : 1 - (f - 58) / 6 });
  put(166, 280, "DAY 1", { size: 190 });
  if (f >= 330 && f < 485) { const d = worldAt(f).day; put(330, 485, "DAY " + d, { size: 190, scale: 1 + 0.18 * Math.max(0, 1 - (f - DAYF(Math.max(2, d))) / 5) }); }
  put(486, 623, "GUESS: HOW\nMANY PRESENTS?", { size: 124 });
  foot(590, 623, "comment a number", 450);
  put(633, 728, "DAY 7", { size: 190 });
  put(737, 838, "DAY 10", { size: 190 });
  put(846, 922, "DAY 12", { size: 190 });
  put(922, 951, "184 BIRDS", { size: 170, color: "#b8f08a" });
  if (f >= 979 && f < 1073) { const n = Math.round(lerp(0, 364, ss(clamp((f - 979) / 62)))); out.push({ text: String(n), y: 270, size: 230, color: f >= 1041 ? "#b8f08a" : "#ffe066", alpha: fade(979, 1073), scale: f >= 1041 ? 1 + 0.15 * Math.max(0, 1 - (f - 1041) / 6) : 1 }); }
  foot(1000, 1073, "every gift counted each time it's sung", 450);
  put(1082, 1158, "364 PRESENTS", { size: 140 });
  put(1158, 1201, "365 DAYS", { size: 170, color: "#ff8a7a" });
  put(1202, 1238, "THE BILL?", { size: 170 });
  put(1238, 1341, "$223,602", { size: 190, color: "#b8f08a" });
  foot(1254, 1341, "US prices, PNC Christmas Price Index 2026", 450);
  put(1457, END, "GIFT CARD?", { size: 160 });
  return out;
};
