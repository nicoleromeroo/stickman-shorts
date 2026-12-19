// What If Your Night Lasted 65 Days? — 1412 frames (47.07 s), Jarnathan v3 voice. WHAT-IF (slot2), YOU video. True: Utqiagvik, Alaska.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { SX, RX } from "./world.js";
export const FRAMES = 1412;
const S = (id, a, b, set, light, sunAt, shadowR = 10) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 93, "town", "polarnight", [0, 0, 2]), S("B", 94, 234, "town", "polarnight", [0, 0, 0], 40), S("C", 235, 358, "town", "polarnight", [0, 0, 2]),
  S("D", 359, 498, "town", "polardusk", [1, 0, -6], 18), S("E", 499, 594, "town", "polarnight", [1, 0, -4]), S("F", 595, 720, "room", "interior", [RX, 0, -1.5]),
  S("G", 721, 838, "town", "polarblue", [1, 0, -2], 20), S("H", 839, 885, "town", "polarnight", [1, 0, -2], 20), S("I", 886, 981, "town", "polarnight", [-6, 0, 2], 14),
  S("J", 982, 1043, "town", "polarnight", [0, 0, 2]), S("K", 1044, 1172, "earth", "spacenight", [SX, 0, 0], 4), S("L", 1173, 1326, "town", "polardusk", [2, 0, 2], 14),
  S("M", 1327, 1411, "room", "interior", [RX, 0, -2]),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 594.5, 0.7), fl(f, 720.5, 0.6), fl(f, 982, 1), fl(f, 1172.5, 0.8), fl(f, 1326.5, 0.6));
const KICKS = [{ f: 175, a: 0.4 }, { f: 839, a: 0.4 }, { f: 983, a: 0.9 }, { f: 1090, a: 0.5 }, { f: 1216, a: 0.5 }, { f: 1330, a: 0.4 }];

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const E3 = (x, y, z) => [SX + x, y, z], N3 = (x, y, z) => [RX + x, y, z];
const CAMS = {
  A: [C(0, [0.4, 1.45, 4.7], [0, 1.8, 1.4], 42, -2), C(93, [0.25, 1.5, 4.0], [0, 1.82, 1.4], 41, 1, ss)],
  B: [C(94, [0.3, 1.6, 4.3], [0, 1.75, 1.4], 42, 0), C(200, [5, 17, 30], [0, 2, -30], 50, 0, ss, [[1.5, 4, 9]]), C(234, [5.5, 18, 31.5], [0, 2, -32], 50, 0, ss)],
  C: [C(235, [-0.35, 1.7, 3.75], [0, 1.85, 2.0], 40, 2), C(284, [-0.25, 1.72, 3.6], [0, 1.86, 2.0], 40, 0, ss), C(296, [0.3, 1.7, 3.9], [0, 1.82, 2.0], 42, -2, easeOut), C(358, [0.2, 1.7, 3.7], [0, 1.84, 2.0], 41, 0, ss)],
  D: [C(359, [0.6, 1.6, 4.2], [-2.1, 2.6, -20], 52, 0), C(430, [0.4, 1.5, 3.6], [-1.2, 2.9, -20], 51, 0, ss), C(498, [0.3, 1.45, 3.0], [-0.6, 3.2, -20], 50, -1, ss)],
  E: [C(499, [0.6, 1.6, -0.9], [1.1, 1.85, -4.6], 42, 2), C(594, [0.75, 1.6, -1.6], [1.1, 1.85, -4.6], 41, -1, ss)],
  F: [C(595, N3(0.5, 1.5, 1.6), N3(-0.35, 1.35, -2.4), 42, 0), C(720, N3(0.3, 1.45, 0.9), N3(-0.35, 1.38, -2.4), 41, 1, ss)],
  G: [C(721, [-0.4, 1.9, 5.2], [6, 4.5, -30], 50, 0), C(838, [-0.1, 1.8, 4.2], [6, 4.0, -30], 48, 1, ss)],
  H: [C(839, [0.3, 1.7, 3.2], [1.4, 1.9, -2], 44, -2), C(885, [0.35, 1.7, 2.8], [1.4, 1.9, -2], 43, 0, ss)],
  I: [C(886, [-14, 1.0, 4.2], [8, 3.2, 1.0], 46, 0), C(981, [-11.5, 1.1, 4.0], [8, 3.0, 1.2], 45, 2, ss)],
  J: [C(982, [0.3, 1.7, 5.0], [0, 1.6, 2.2], 44, 0), C(990, [0.15, 1.72, 4.3], [0, 1.6, 2.2], 42, -4, easeOut), C(1043, [0.1, 1.72, 4.15], [0, 1.62, 2.2], 41, -3, ss)],
  K: [C(1044, E3(0.4, 0.6, 8.5), E3(0, 0.2, 0), 40, 0), C(1088, E3(0.2, 1.0, 7.0), E3(-0.1, 0.5, 0), 40, 0, ss), C(1130, E3(-0.4, 1.8, 4.4), E3(-0.4, 1.05, 0.5), 40, 2, ss), C(1172, E3(-0.5, 1.95, 4.0), E3(-0.45, 1.1, 0.6), 40, 3, ss)],
  L: [C(1173, [0.8, 3.3, 10.8], [2.8, 2.0, -20], 46, 0), C(1215, [0.9, 3.2, 10.0], [3.0, 2.1, -20], 46, 0, ss), C(1270, [0.7, 3.1, 9.4], [3.0, 2.2, -20], 45, 0, ss), C(1326, [0.6, 2.6, 8.2], [2, 1.6, -10], 42, -3, ss)],
  M: [C(1327, N3(0.75, 1.55, 2.6), N3(0.7, 1.7, -2.2), 46, 2), C(1411, N3(0.7, 1.6, 2.1), N3(0.72, 1.75, -2.2), 45, 0, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.0, 10]], B: [[94, 3.0, 8], [160, 0, 0]], C: [[235, 1.8, 12]], D: [[359, 0, 0]], E: [[499, 3.0, 9]], F: [[595, 3.8, 8], [720, 3.2, 8]], G: [[721, 0, 0]], H: [[839, 5.3, 6]],
  I: [[886, 0, 0]], J: [[982, 2.0, 10], [990, 1.3, 13]], K: [[1044, 0, 0]], L: [[1173, 0, 0]], M: [[1327, 0, 0]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
export const worldAt = (f) => {
  const id = shotAt(f).id, w = { stars: 1, lamps: 1, moon: false };
  if ("ABCJ".includes(id)) w.moon = true;
  if (id === "D") { const t = ramp(f, 410, 476, (x) => clamp(x)); w.sun = [lerp(70, 45, t), lerp(70, -50, t * t * (3 - 2 * t)), -900]; w.stars = 0.15 + 0.5 * ramp(f, 440, 498); w.lamps = f > 440 ? 1 : 0; }
  if (id === "E") w.stars = 0.5 + 0.5 * ramp(f, 499, 560);
  if (id === "G") { w.glow = 0.55 + 0.1 * Math.sin(f * 0.05); w.stars = 0.45; }
  if (id === "L") { const up = ramp(f, 1185, 1235, easeOut), dn = ramp(f, 1280, 1324, easeIn); w.sun = [lerp(115, 125, (f - 1173) / 153), lerp(-50, 22, up) - 72 * dn, -900]; w.stars = 0.35; }
  if (id === "K") { w.er = 0.35 - (f - 1044) * 0.0012; w.pin = f < 1090 ? 0 : back(clamp((f - 1090) / 10), 2.2); }
  if (id === "F") w.hour = 8 + (f - 595) / 1800;
  if (id === "M") w.hour = 2 + (f - 1327) / 1800;
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", o.pj ? K.PJ : K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, after: o.pj ? undefined : K.beanie(0), ...o, kx: (o.kx ?? "") + (o.pj ? "pj" : "out") });
const FL = Array.from({ length: 30 }, (_, i) => ({ x: ((i * 0.618) % 1) * 4.4 - 2.2, z: -2.5 + ((i * 0.37) % 1) * 4.4, sp: 0.005 + ((i * 0.29) % 1) * 0.004, y0: (i * 0.53) % 1, s: 0.03 + ((i * 0.43) % 1) * 0.035 }));
const snow = (out, f, o) => FL.forEach((c, i) => out.push(fx("sn" + i, "sn", K.flake(), [o[0] + c.x + 0.12 * Math.sin(f * 0.05 + i), o[1] + 3.4 - ((c.y0 + f * c.sp) % 1) * 3.8, o[2] + c.z], c.s, 80, 80)));
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.32, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2] + 0.2], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
const folk = (f, i, pos, o = {}) => person("folk" + i, K.FOLK[i], pos, { seed: 10 + i, blink: blinkAt(f, 10 + i), tilt: idle(f, 10 + i).tilt, after: i % 2 ? K.beanie(i) : undefined, ...o, kx: "b" + (i % 2) });
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { out.push(you(f, [0, 0, 1.4], { expr: f < 60 ? "nervous" : "shock", armL: "hold", armR: "hold", tilt: 2.2 * Math.sin(f * 1.3), look: f < 60 ? -0.25 : 0, headTilt: 3 })); snow(out, f, [0, 0, 1.4]); }
  if (s === "B") { const sh = f >= 175; out.push(you(f, [0, 0, 1.4], { expr: sh ? "shock" : "nervous", armL: sh ? "up" : "hold", armR: sh ? "up" : "hold", tilt: sh ? 3 * Math.sin(f * 0.8) : 2 * Math.sin(f * 1.3) })); if (f < 160) snow(out, f, [0, 0, 1.4]); }
  if (s === "C") { const yn = f >= 285; out.push(you(f, [0, 0, 2.0], { expr: yn ? "grin" : "nervous", armR: yn ? "out" : "face", armL: yn ? "out" : undefined, headTilt: yn ? 6 * Math.sin((f - 285) * 0.12) : -5, look: yn ? 0 : 0.25 })); snow(out, f, [0, 0, 2.0]); }
  if (s === "D") {
    const w = walk(f, 359, 1.25), z = Math.min(-9.6 + w.dist * 1.0, -5.2), moving = z < -5.2, x = lerp(-3.5, -1.8, clamp((z + 9.6) / 4.4));
    out.push(you(f, [x, 0, z], { mode: moving ? "stroll" : "stand", phase: moving ? w.phase : 0, expr: f < 420 ? "smile" : f < 470 ? "nervous" : "shock", look: f > 404 ? 0.75 : 0, armR: f > 470 ? "out" : undefined, armL: f > 470 ? "out" : undefined }));
  }
  if (s === "E") { const wv = f >= 520; out.push(you(f, [1.1, 0, -4.6], { expr: f < 560 ? "nervous" : "pained", armR: wv ? (Math.floor(f / 8) % 2 ? "up" : "raise") : undefined, look: 0.75, headTilt: 4 })); snow(out, f, [1.1, 0, -4.6]); }
  if (s === "F") {
    const sp = f > 650 && f < 700, yawn = f >= 610 && f < 645;
    out.push(you(f, N3(-0.35, 0, -2.45), { mode: "stand", expr: yawn ? "shock" : "neutral", blink: yawn ? 0.8 : f < 610 ? 0.6 : 0.4 + (blinkAt(f, 3) * 0.6), armR: "hold", heldR: K.spoon, armL: yawn ? "face" : undefined, kx: "s", headTilt: sp ? 0 : 4, look: f > 650 ? -0.5 : 0, blob: false }));
    for (let i = 0; i < 3; i++) { const t = ((f - 595) * 0.012 + i / 3) % 1; out.push(fx("z" + i, "zz", K.zz(), N3(-0.05 + 0.3 * t, 2.15 + 0.6 * t, -2.4), 0.22 * Math.sin(Math.PI * t), 200, 200, { roll: -0.2 })); }
  }
  if (s === "G") { out.push(you(f, [2.0, 0, -1.6], { expr: f < 772 ? "neutral" : "smile", armR: f >= 772 ? "out" : undefined, look: 0.5 })); snow(out, f, [1.6, 0, -1.6]); }
  if (s === "H") { out.push(you(f, [1.4, 0, -1.4], { expr: "pained", armL: "out", armR: "out", headTilt: -6, look: 0 })); snow(out, f, [1.4, 0, -1.4]); }
  if (s === "I") { const w = walk(f, 870, 1.2); out.push(you(f, [-9.5 + w.dist, 0, 2.3], { mode: "stroll", phase: w.phase, expr: "neutral", look: -0.5, headTilt: 3 })); snow(out, f, [-7, 0, 2.3]); }
  if (s === "J") { out.push(you(f, [0, 0, 2.2], { expr: "shock", armL: "face", armR: "face", tilt: f < 995 ? 4 * Math.sin(f * 1.5) : 0 })); spark(out, f, 983, [0, 1.75, 2.2], 10, 1.1, 18, 0.2); }
  if (s === "L") {
    const up = f >= 1216 && f < 1282, sad = f >= 1290, P = [[1.3, 0, 3.6], [-0.15, 0, 2.6], [2.4, 0, 1.4], [0.9, 0, 0.0], [3.6, 0, -1.4], [-1.2, 0, -0.6]];
    out.push(you(f, P[0], { expr: sad ? "shock" : up ? "laugh" : "smile", armL: up ? "up" : sad ? "out" : undefined, armR: up ? "up" : sad ? "out" : undefined, look: f < 1205 ? 0.5 : 0, tilt: up ? 3 * Math.sin(f * 0.6) : 0 }));
    for (let i = 0; i < 5; i++) { const j = up && (Math.floor(f / 6) + i) % 2; out.push(folk(f, i, P[i + 1], { expr: sad ? "pained" : up ? "laugh" : "smile", armL: up ? (j ? "up" : "raise") : undefined, armR: up ? (j ? "raise" : "up") : undefined, look: 0.5 })); }
    if (up) spark(out, f, 1216, [1.3, 2.3, 3.6], 10, 1.0, 20, 0.18);
  }
  if (s === "M") {
    out.push(you(f, N3(0.95, 0, -2.6), { pj: true, expr: f < 1350 ? "grin" : "nervous", armR: "up", armL: f < 1350 ? "out" : "hip", look: -0.5, headTilt: 4 * Math.sin(f * 0.2) }));
    out.push(person("mom", K.MOM, N3(-0.15, 0, -1.6), { seed: 8, blink: blinkAt(f, 8), tilt: idle(f, 8).tilt, expr: "stern", armL: "hip", armR: "hip", look: 0.5, kx: "m" }));
  }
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
  if (f < 92) out.push({ text: "LONGEST NIGHT\nOF THE YEAR", y: 270, size: 128, color: "#ffe066", alpha: f < 86 ? 1 : 1 - (f - 86) / 6 });
  if (f >= 98 && f < 172) out.push({ text: "DAY " + Math.max(1, Math.round(65 * ramp(f, 104, 168, easeIn))), y: 270, size: 170, color: "#ffffff", alpha: fade(98, 172) });
  put(172, 233, "65 DAYS?", { size: 190 });
  put(238, 284, "COULD YOU\nHANDLE IT?", { size: 140 });
  put(286, 357, "YES OR NO?", { size: 160 });
  put(300, 357, "COMMENT BELOW", { y: 420, size: 80, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(362, 408, "1:42 PM", { size: 170 });
  foot(366, 408, "18 Nov: last sunset of 2026", 420);
  put(505, 592, "SEE YOU IN\nJANUARY", { size: 145 });
  put(598, 718, "DAY 10", { size: 180 });
  foot(604, 718, "8:00 AM", 420);
  put(724, 836, "DAY 33", { size: 180 });
  put(772, 836, "12:00 NOON", { y: 420, size: 100, color: "#ffffff" });
  put(842, 884, "NIGHT\nAGAIN", { size: 140, color: "#c8d2ff" });
  put(985, 1042, "THIS ISN'T\nA WHAT-IF", { size: 140, color: "#ff8a7a" });
  put(1046, 1088, "RIGHT NOW", { size: 160 });
  put(1090, 1171, "ALASKA", { size: 190 });
  foot(1096, 1171, "Utqiagvik: no sunrise 19 Nov - 22 Jan", 410);
  put(1176, 1272, "JAN 23", { size: 190 });
  put(1274, 1325, "ABOUT\n1 HOUR", { size: 160 });
  put(1331, 1366, "IT'S 2 PM!", { size: 160 });
  return out;
};
