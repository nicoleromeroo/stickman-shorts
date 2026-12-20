// The Shortest Day Doesn't Have the Earliest Sunset — 1446 frames (48.20 s), Jarnathan v3 voice. MYTH-FLIP (slot2), YOU video. True (EarthSky, timeanddate).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { SX, RX } from "./world.js";
export const FRAMES = 1446;
const S = (id, a, b, set, light, sunAt, shadowR = 10) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 87, "town", "polardusk", [0, 0, 2]), S("B", 88, 185, "town", "polardusk", [1, 0, -6], 18), S("C", 186, 229, "town", "polardusk", [0, 0, 2]),
  S("D", 230, 268, "town", "polardusk", [1, 0, -6], 18), S("E", 269, 395, "town", "polardusk", [0, 0, 2]), S("F", 396, 553, "room", "interior", [RX - 2, 0, -2]),
  S("G", 554, 688, "town", "polardusk", [-1, 0, -5], 16), S("H", 689, 805, "room", "night", [RX + 0.6, 0, -2.4]), S("I", 806, 990, "earth", "spacenight", [SX, 0, 0], 4),
  S("J", 991, 1140, "town", "polardusk", [1, 0, -2], 20), S("K", 1141, 1199, "town", "polardusk", [0, 0, 2]), S("L", 1200, 1250, "room", "night", [RX + 0.6, 0, -2.4]),
  S("M", 1251, 1366, "town", "polardusk", [0, 0, 2]), S("N", 1367, 1445, "room", "night", [RX + 0.6, 0, -2.4]),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 395.5, 0.6), fl(f, 553.5, 0.6), fl(f, 688.5, 0.5), fl(f, 805.5, 0.8), fl(f, 990.5, 0.6), fl(f, 1366.5, 0.7));
const KICKS = [{ f: 176, a: 0.4 }, { f: 233, a: 0.9 }, { f: 523, a: 0.5 }, { f: 692, a: 0.4 }, { f: 1180, a: 0.5 }, { f: 1236, a: 0.4 }, { f: 1340, a: 0.5 }, { f: 1392, a: 0.9 }];

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const E3 = (x, y, z) => [SX + x, y, z], N3 = (x, y, z) => [RX + x, y, z];
const CAMS = {
  A: [C(0, [0.4, 1.45, 4.7], [0, 1.8, 1.4], 42, -2), C(87, [0.25, 1.5, 4.0], [0, 1.82, 1.4], 41, 1, ss)],
  B: [C(88, [0.6, 1.6, 4.4], [-1.0, 2.9, -20], 52, 0), C(185, [0.4, 1.5, 3.6], [-0.6, 3.1, -20], 51, -1, ss)],
  C: [C(186, [0.3, 1.6, 3.9], [0, 1.78, 1.4], 41, 2), C(229, [0.2, 1.65, 3.6], [0, 1.82, 1.4], 40, 0, ss)],
  D: [C(230, [0.4, 1.5, 3.6], [-0.6, 3.1, -20], 51, 0), C(240, [0.35, 1.5, 3.2], [-0.6, 3.1, -20], 49, 3, easeOut), C(268, [0.3, 1.5, 3.0], [-0.6, 3.2, -20], 48, 2, ss)],
  E: [C(269, [-0.35, 1.7, 3.75], [0, 1.85, 1.4], 40, 2), C(395, [-0.2, 1.72, 3.4], [0, 1.86, 1.4], 39, 0, ss)],
  F: [C(396, N3(-2.45, 2.05, -1.7), N3(-2.45, 2.05, -3.27), 40, 0), C(500, N3(-2.45, 2.05, -1.9), N3(-2.45, 2.05, -3.27), 40, 0, ss), C(536, N3(-1.85, 1.65, 1.2), N3(-2.0, 1.7, -2.9), 44, 0, ss), C(553, N3(-1.8, 1.65, 1.0), N3(-2.0, 1.7, -2.9), 44, 1, ss)],
  G: [C(554, [-0.4, 1.25, 2.4], [-2.0, 2.4, -20], 48, 0), C(688, [-0.6, 1.3, 1.6], [-1.8, 2.6, -20], 47, 1, ss)],
  H: [C(689, N3(0.35, 1.5, 1.6), N3(0.55, 1.35, -2.6), 46, 0), C(805, N3(0.4, 1.48, 1.1), N3(0.55, 1.38, -2.6), 45, 1, ss)],
  I: [C(806, E3(0.4, 0.6, 8.5), E3(0, 0.2, 0), 40, 0), C(850, E3(0.2, 0.8, 7.2), E3(0, 0.4, 0), 40, 0, ss), C(940, E3(-0.1, 1.3, 5.2), E3(-0.2, 0.8, 0.5), 40, 2, ss), C(990, E3(-0.2, 1.4, 4.8), E3(-0.25, 0.85, 0.6), 40, 3, ss)],
  J: [C(991, [-0.4, 1.9, 5.2], [6, 4.5, -30], 50, 0), C(1140, [-0.1, 1.8, 4.2], [6, 4.0, -30], 48, 1, ss)],
  K: [C(1141, [0.3, 1.6, 4.3], [0, 1.75, 1.4], 42, 0), C(1199, [0.2, 1.62, 3.9], [0, 1.8, 1.4], 41, -2, ss)],
  L: [C(1200, N3(0.45, 1.55, 1.2), N3(0.6, 1.45, -2.6), 44, -2), C(1250, N3(0.47, 1.55, 0.9), N3(0.5, 1.47, -2.6), 43, 0, ss)],
  M: [C(1251, [0.5, 1.5, 6.6], [0, 1.9, 1.4], 44, 0), C(1330, [0.3, 1.65, 4.2], [0, 1.85, 1.4], 42, 0, ss), C(1366, [0.25, 1.7, 3.7], [0, 1.84, 1.4], 41, -3, ss)],
  N: [C(1367, N3(0.6, 1.45, 1.6), N3(0.7, 1.3, -2.6), 46, 3), C(1392, N3(0.62, 1.42, 1.2), N3(0.72, 1.28, -2.6), 45, 4, easeOut), C(1445, N3(0.65, 1.42, 1.0), N3(0.72, 1.28, -2.6), 44, 2, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.0, 10]], B: [[88, 0, 0]], C: [[186, 2.4, 11]], D: [[230, 0, 0]], E: [[269, 2.2, 11]], F: [[396, 1.6, 8], [500, 1.4, 8], [536, 0, 0]], G: [[554, 0, 0]], H: [[689, 4.0, 8]],
  I: [[806, 0, 0]], J: [[991, 0, 0]], K: [[1141, 2.8, 11]], L: [[1200, 3.4, 10]], M: [[1251, 5.0, 6], [1366, 2.3, 12]], N: [[1367, 3.2, 10]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
export const worldAt = (f) => {
  const id = shotAt(f).id, w = { stars: 0.15, lamps: 1, moon: false };
  if ("ACEKM".includes(id)) w.sun = [42, 28, -900];
  if (id === "B") { const t = ramp(f, 118, 176, (x) => clamp(x)); w.sun = [40, lerp(60, -45, t * t * (3 - 2 * t)), -900]; w.stars = 0.15 + 0.4 * ramp(f, 150, 185); }
  if (id === "D") { const t = back(clamp((f - 232) / 14), 2.0); w.sun = [40, lerp(-45, 30, t), -900]; w.stars = 0.3; }
  if (id === "G") w.sun = [-30, 16, -900];
  if (id === "J") w.sun = [44, lerp(30, 14, ramp(f, 991, 1140)), -900];
  if (id === "I") { w.er = 0.05 * Math.sin((f - 806) * 0.02) + Math.PI * 2 * ramp(f, 856, 892, ss) + 0.16 * ramp(f, 906, 950, ss); w.pin = 1; }
  if (id === "F") { w.hour = 16.5; w.cal = f < 522 ? 21 : 7; w.calFlip = f >= 512 && f < 532 ? Math.max(0.05, Math.abs(Math.cos(Math.PI * (f - 512) / 20))) : 1; }
  if ("HLN".includes(id)) { w.hour = 7 + (f - 689) / 3600; w.ring = id === "H" ? (f < 724 ? 1 : 0) : id === "L" ? 1 : (f >= 1388 ? 1 : 0); w.cal = 21; }
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", o.pj ? K.PJ : K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, after: o.pj ? undefined : K.beanie(0), ...o, kx: (o.kx ?? "") + (o.pj ? "pj" : "out") });
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.32, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2] + 0.2], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
// ringing lines around the alarm clock (on the nightstand at N3(1.38, 0.79, -2.85))
const ring = (out, f) => { for (let i = 0; i < 6; i++) { const t = ((f * 0.09) + i / 6) % 1, a = -0.4 + i * 0.75; out.push(fx("rg" + i, "rg", K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), N3(1.38 + Math.cos(a) * (0.18 + 0.25 * t), 0.85 + Math.sin(a) * (0.12 + 0.2 * t) + 0.12, -2.7), 0.09 * Math.sin(Math.PI * t), 400, 400, { roll: i })); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, [0, 0, 1.4], { expr: f < 50 ? "smile" : "grin", armL: "hip", armR: f < 50 ? "hip" : "out", look: -0.25, headTilt: 3 }));
  if (s === "B" || s === "D") { const sh = s === "D" && f >= 236; out.push(you(f, [-1.1, 0, -3.2], { expr: sh ? "shock" : f > 170 ? "grin" : "smile", armL: sh ? "out" : "hip", armR: sh ? "out" : f > 150 ? "out" : "hip", look: 0.75, tilt: sh ? 3 * Math.sin(f * 0.9) : 0 })); }
  if (s === "C") out.push(you(f, [0, 0, 1.4], { expr: "grin", armL: "hip", armR: "hip", headTilt: 6 * Math.sin((f - 186) * 0.25), look: 0 }));
  if (s === "E") { const g = f >= 346; out.push(you(f, [0, 0, 1.4], { expr: g ? "grin" : "nervous", armR: g ? "out" : "face", look: g ? 0 : 0.25, headTilt: g ? 0 : -5 })); }
  if (s === "F") { if (f >= 520) { const pt = f >= 530; out.push(you(f, N3(-1.55, 0, -2.6), { expr: pt ? "smile" : "shock", armR: pt ? "raise" : "out", armL: "hip", look: -0.75 })); } spark(out, f, 522, N3(-2.45, 2.0, -3.1), 8, 0.7, 18, 0.14); }
  if (s === "G") { const w = walk(f, 554, 1.2), z = Math.min(-9.6 + w.dist * 1.05, -3.2), moving = z < -3.2, x = lerp(-3.5, -1.6, clamp((z + 9.6) / 6.4));
    out.push(you(f, [x, 0, z], { mode: moving ? "stroll" : "stand", phase: moving ? w.phase : 0, expr: f < 640 ? "smile" : "grin", armR: moving ? undefined : "out", look: moving ? 0 : 0.5 })); }
  if (s === "H") { const yawn = f >= 740 && f < 790; out.push(you(f, N3(0.35, 0, -2.5), { pj: true, expr: yawn ? "shock" : "dazed", blink: yawn ? 0.8 : 0.45 + 0.55 * blinkAt(f, 3), armL: yawn ? "face" : undefined, armR: f < 724 ? "out" : undefined, look: f < 724 ? 0.75 : 0, headTilt: 5 })); if (f < 724) ring(out, f); }
  if (s === "J") out.push(you(f, [2.0, 0, -1.6], { expr: "smile", armR: f > 1060 ? "out" : undefined, look: 0.5 }));
  if (s === "K") { const j = Math.floor(f / 7) % 2; out.push(you(f, [0, 0, 1.4], { expr: "laugh", armL: j ? "up" : "raise", armR: j ? "raise" : "up", tilt: 3 * Math.sin(f * 0.6) })); spark(out, f, 1178, [0, 2.2, 1.4], 10, 0.9, 20, 0.16); }
  if (s === "L") { out.push(you(f, N3(0.35, 0, -2.5), { pj: true, expr: "pained", armL: "face", armR: "face", headTilt: -6, blink: 0.4 })); ring(out, f); }
  if (s === "M") { const n = f >= 1328; out.push(you(f, [0, 0, 1.4], { expr: n ? "nervous" : "smile", armL: n ? "out" : "hip", armR: n ? "out" : "hip", look: n ? -0.25 : 0.25, headTilt: n ? -4 : 3 })); }
  if (s === "N") { const r = f >= 1388; out.push(you(f, N3(0.35, 0, -2.5), { pj: true, expr: r ? "shock" : "dazed", blink: r ? 0 : 0.7, armL: r ? "up" : undefined, armR: r ? "up" : undefined, tilt: r ? 3 * Math.sin(f * 1.4) : 0, headTilt: 4 })); if (r) ring(out, f); }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const foot = (a, b, text, y = 470) => put(a, b, text, { y, size: 54, color: "#ffffff", box: "rgba(20,12,30,0.7)", scale: 1 });
  if (f < 86) out.push({ text: "SHORTEST\nDAY", y: 270, size: 160, color: "#ffe066", alpha: f < 80 ? 1 : 1 - (f - 80) / 6 });
  put(118, 186, "EARLIEST\nSUNSET?", { size: 145 });
  put(188, 229, "RIGHT?", { size: 180 });
  put(232, 268, "EXCEPT...", { size: 170, color: "#ff8a7a" });
  put(272, 346, "GUESS THE\nDATE", { size: 150 });
  put(346, 395, "COMMENT\nA DATE", { size: 150, color: "#b8f08a" });
  put(400, 520, "NEW YORK", { size: 160 });
  put(524, 553, "DEC 7", { size: 190 });
  foot(406, 520, "around 40 degrees north", 420);
  put(558, 688, "EVENINGS:\nLATER", { size: 140 });
  foot(592, 688, "Philadelphia sunset:\n4:35 PM on 7 Dec - 4:38 PM on 21 Dec", 540);
  put(692, 805, "MORNINGS:\nDARKER", { size: 140, color: "#c8d2ff" });
  foot(745, 805, "latest sunrise: early January", 450);
  put(858, 904, "NOON TO\nNOON", { size: 150 });
  put(906, 990, "24 H +\n30 SEC", { size: 160 });
  foot(912, 990, "December: Earth's orbit + tilt", 470);
  put(996, 1060, "SUNRISE:\nLATER", { size: 140, color: "#c8d2ff" });
  put(1062, 1140, "SUNSET:\nLATER", { size: 140 });
  foot(1000, 1140, "a little, every day", 470);
  put(1153, 1199, "EVENINGS\nWIN", { size: 150, color: "#b8f08a" });
  put(1210, 1250, "MORNINGS\nLOSE", { size: 150, color: "#ff8a7a" });
  put(1300, 1366, "NOT\nTONIGHT", { size: 160 });
  foot(1300, 1366, "Northern Hemisphere, mid-latitudes", 470);
  put(1391, END, "JANUARY", { size: 170, color: "#c8d2ff" });
  return out;
};
