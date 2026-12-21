// Christmas Dinner in Japan Is Fried Chicken — 1312 frames (43.73 s), Jarnathan v3 voice. KNOWN-THING story (slot2), YOU video. True (CNN Travel, KSL); origin disputed.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { CX, PX, OX, HX, DX } from "./world.js";
export const FRAMES = 1312;
const S = (id, a, b, set, light, sunAt, shadowR = 10) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 71, "tokyo", "tokyonight", [0, 0, 0]), S("A2", 72, 146, "tokyo", "tokyonight", [0, 0, -8], 12), S("B", 147, 228, "tokyo", "tokyonight", [0, 0, -3], 14), S("C", 229, 329, "tokyo", "tokyonight", [0, 0, 0]),
  S("D", 330, 506, "counter", "homewarm", [CX, 0, 0], 8), S("E", 507, 607, "pegs", "homewarm", [PX, 0, 0], 8), S("F", 608, 683, "tokyo", "tokyonight", [0, 0, 0]),
  S("G", 684, 805, "old", "retro", [OX, 0, -1], 12), S("G2", 806, 889, "old", "retro", [OX, 0, -1], 10), S("H", 890, 983, "old", "retro", [OX, 0, 0], 10),
  S("I", 984, 1017, "old", "retro", [OX, 0, -14], 34), S("I2", 1018, 1050, "old", "tokyonight", [OX, 0, -14], 34), S("J", 1051, 1157, "home", "homewarm", [HX, 0, 0], 6),
  S("K", 1158, 1236, "dinner", "homewarm", [DX, 0, 0], 6), S("L", 1237, 1311, "dinner", "homewarm", [DX, 0, 0], 6),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 329.5, 0.5), fl(f, 506.5, 0.5), fl(f, 683.5, 0.95), fl(f, 1017.5, 0.8), fl(f, 1157.5, 0.7));
const drop = (i) => 372 + i * 6; // bucket i starts falling; lands 8 frames later
const KICKS = [...Array(10).keys()].map((i) => ({ f: drop(i) + 8, a: 0.3 })).concat([{ f: 440, a: 0.6 }, { f: 824, a: 0.6 }, { f: 850, a: 0.4 }, { f: 859, a: 0.7 }, { f: 962, a: 0.6 }, { f: 1256, a: 0.7 }]);
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const at = (X) => (x, y, z) => [X + x, y, z], c3 = at(CX), p3 = at(PX), o3 = at(OX), h3 = at(HX), d3 = at(DX);
const CAMS = {
  A: [C(0, [0.45, 1.5, 5.0], [0.05, 2.15, 1.2], 46, -2), C(71, [0.3, 1.55, 4.3], [0.0, 2.12, 1.2], 45, 1, ss)],
  A2: [C(72, [-0.6, 2.7, 1.2], [0.0, 3.7, -12], 48, 1), C(146, [-0.1, 2.6, -0.4], [0.0, 3.7, -12], 47, -1, ss)],
  B: [C(147, [0.95, 3.1, -7.4], [0.95, 1.6, -12], 48, 0), C(210, [-0.6, 5.0, 8.4], [0.15, 1.2, -4.5], 48, 2, ss, [[0.4, 4.2, -0.5]]), C(228, [-0.65, 5.1, 8.8], [0.15, 1.2, -4.3], 48, 2, ss)],
  C: [C(229, [0.1, 1.65, 4.4], [-0.22, 2.0, 1.2], 42, 2), C(329, [-0.05, 1.7, 3.9], [-0.26, 1.98, 1.2], 40, -1, ss)],
  D: [C(330, c3(-0.8, 1.75, 3.0), c3(-0.95, 1.5, 0), 42, 0), C(368, c3(-0.8, 1.75, 2.8), c3(-0.95, 1.5, 0), 42, 0, ss), C(425, c3(0.05, 2.1, 7.2), c3(-0.05, 2.15, 0), 44, 0, ss), C(506, c3(-0.05, 2.0, 6.7), c3(-0.05, 2.15, 0), 44, 1, ss)],
  E: [C(507, p3(0.5, 1.5, 4.6), p3(0.26, 0.8, 0.8), 42, 0), C(520, p3(0.45, 1.6, 4.6), p3(0.26, 0.8, 0.8), 42, 0, ss), C(562, p3(0.1, 9.6, 8.6), p3(0, 0.7, 0.0), 44, 2, ss), C(607, p3(-0.1, 9.2, 8.0), p3(0, 0.7, 0.1), 44, 0, ss)],
  F: [C(608, [-0.4, 1.6, 4.4], [-0.15, 2.0, 1.2], 42, -2), C(683, [-0.2, 1.65, 3.85], [-0.2, 1.98, 1.2], 41, 1, ss)],
  G: [C(684, o3(1.0, 1.5, 7.6), o3(0.2, 3.2, -3), 48, 0), C(805, o3(0.3, 1.7, 6.6), o3(0.05, 3.1, -3), 47, -1, ss)],
  G2: [C(806, o3(-0.1, 2.6, 5.6), o3(-0.35, 3.05, -2.7), 44, 0), C(889, o3(-0.25, 2.8, 5.0), o3(-0.35, 3.1, -2.7), 43, 2, ss)],
  H: [C(890, o3(0.25, 1.85, 5.9), o3(0, 2.3, 1.4), 45, -1), C(983, o3(0.05, 1.9, 5.4), o3(0, 2.35, 1.4), 44, 1, ss)],
  I: [C(984, o3(0.8, 1.7, 8.2), o3(0.2, 5.0, -10), 54, 0), C(1017, o3(0.4, 2.0, 9.0), o3(0.1, 6.5, -14), 56, 0, ss)],
  I2: [C(1018, o3(0.4, 2.0, 9.0), o3(0.1, 6.5, -14), 56, 0), C(1050, o3(0.1, 2.2, 8.2), o3(0.1, 7.2, -14), 56, 1, ss)],
  J: [C(1051, h3(0.5, 1.45, 2.0), h3(0.4, 1.2, 0.15), 40, 0), C(1068, h3(0.48, 1.45, 1.95), h3(0.4, 1.2, 0.15), 40, 0, ss), C(1106, h3(0.15, 1.75, 4.5), h3(0, 1.55, -0.6), 44, 0, ss), C(1157, h3(-0.05, 1.7, 4.1), h3(0, 1.55, -0.6), 43, 1, ss)],
  K: [C(1158, d3(0.5, 2.35, 4.8), d3(0, 1.75, -0.6), 45, 0), C(1236, d3(0.1, 2.3, 4.1), d3(0, 1.8, -0.6), 44, -1, ss)],
  L: [C(1237, d3(0.1, 2.3, 4.1), d3(0, 1.8, -0.6), 44, 0), C(1258, d3(0.12, 2.25, 3.8), d3(0.0, 2.02, -1.0), 44, 3, easeOut), C(1311, d3(0.08, 2.25, 3.65), d3(0.0, 2.02, -1.0), 43, 2, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.4, 8]], A2: [[72, 0, 0]], B: [[147, 0, 0]], C: [[229, 2.7, 11]], D: [[330, 2.9, 9], [372, 2.9, 9], [420, 0, 0]], E: [[507, 3.6, 8], [540, 0, 0]], F: [[608, 2.9, 10]], G: [[684, 0, 0]], G2: [[806, 0, 0]], H: [[890, 4.2, 14]], I: [[984, 0, 0]], I2: [[1018, 0, 0]],
  J: [[1051, 1.9, 9], [1068, 1.9, 9], [1106, 0, 0]], K: [[1158, 0, 0]], L: [[1237, 0, 0], [1262, 4.4, 5]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world ----------
export const worldAt = (f) => {
  const id = shotAt(f).id, w = {};
  if (id === "D") w.ten = [...Array(10).keys()].map((i) => Math.max(0, (f - drop(i)) / 8));
  if (id === "E") { w.dull = ramp(f, 526, 566, clamp); w.gold = f >= 536; w.hop = f >= 536 ? 0.42 * Math.abs(Math.sin((f - 536) * 0.2)) * Math.max(0.35, 1 - (f - 536) / 60) : 0; }
  if (["G", "G2", "H", "I", "I2"].includes(id)) { w.unroll = id === "G" ? ramp(f, 752, 798) : 1; w.words = f < 824 ? 0 : f < 850 ? 1 : f < 859 ? 2 : 3; }
  if (id === "I" || id === "I2") w.grow = [...Array(7).keys()].map((i) => { const t = (f - 994 - i * 5) / 16; return t <= 0 ? 0 : back(t, 1.6); });
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", o.old ? K.YOU74 : K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, after: o.bare || o.old ? undefined : K.beanie(), ...o, kx: (o.kx ?? "") + (o.old ? "74" : "") + (o.bare ? "b" : "") });
const HATS = [null, "#c83a4a", null, "#f4f1ea", null, "#3f7fd0", null, null, "#7aa874", null];
const HX0 = (i) => lerp(0.62, 0.95, i / 9) + 0.42 * Math.sin(i * 1.25 + 0.4) * (1 - i / 11);
const queue = (out, f, from = 0, to = 10, mood = 0) => { for (let i = from; i < to; i++) { const hop = Math.max(0, Math.sin(f * 0.11 + i * 1.3)) ** 8 * 0.06; out.push(person("q" + i, K.FOLK[i % 8], [HX0(i), hop, 0.05 - i * 1.15], { seed: 10 + i, blink: blinkAt(f, 20 + i), tilt: idle(f, i * 1.7).tilt * 1.4, expr: ["smile", "neutral", "smile_closed", "grin", "neutral", "smile", "smile_closed", "neutral", "smile", "grin"][i], armR: i % 4 === 1 ? "hip" : undefined, armL: i % 4 === 3 ? "face" : undefined, look: i % 2 ? 0.5 : -0.5, after: HATS[i] ? K.beanie(HATS[i], i === 3 ? "#e8578a" : "#fbfbff") : undefined, k: i < 4 ? 1 : 0.7, ground: 0 })); } };
const back4 = (out, f) => { for (let i = 0; i < 4; i++) out.push(person("r" + i, K.FOLK[(i * 3 + 2) % 8], [-0.75 - 0.35 * Math.sin(i * 1.4), 0, 2.45 + i * 1.05], { seed: 30 + i, blink: blinkAt(f, 40 + i), tilt: idle(f, i * 2.3).tilt * 1.4, expr: ["grin", "neutral", "smile", "smile_closed"][i], after: i % 2 ? K.beanie("#e8a03c") : undefined, k: 0.9 })); };
const steam = (out, f, at, n = 5, size = 0.9, id = "st", period = 50) => { for (let i = 0; i < n; i++) { const t = ((f + i * period / n) % period) / period; out.push(fx(id + i, "st" + q(t * 0.5, 0.1), K.steam(q(t * 0.5, 0.1)), [at[0] + 0.25 * Math.sin(i * 2.4 + t * 2), at[1] + t * size * 1.6, at[2]], size * (0.4 + 0.8 * t) * Math.min(1, (1 - t) * 4), 600, 440)); } };
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.2, id = "sp") => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, "sp" + (i % 2), K.sparkle(i % 2 ? "#fff4c0" : "#ffd84a"), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2]], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i })); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { const p = f >= 34; out.push(you(f, [-0.35, 0.05 * Math.abs(Math.sin(f * 0.22)), 1.2], { expr: p ? "grin" : "smile", armL: "hip", armR: p ? "out" : "up", look: 0.25, tilt: 3 * Math.sin(f * 0.22), headTilt: 3, ground: 0 })); queue(out, f, 0, 7); }
  if (s === "A2") { queue(out, f, 4, 10); steam(out, f, [3.0, 3.6, -11.0], 5, 0.8); }
  if (s === "B") { queue(out, f); if (f > 168) { out.push(you(f, [-0.35, 0, 1.2], { expr: f > 200 ? "laugh" : "shock", armR: Math.floor(f / 6) % 2 ? "up" : "raise", armL: "hip" })); if (f > 176) back4(out, f); } }
  if (s === "C") { const g = f >= 276; out.push(you(f, [-0.35, 0, 1.2], { expr: g ? "grin" : "smile", armR: g ? "out" : "raise", armL: "hip", look: 0, headTilt: g ? 5 * Math.sin((f - 276) * 0.16) : -3 })); queue(out, f, 0, 7); }
  if (s === "D") { const n = f >= 396; out.push(person("clerk", K.CLERK, c3(-0.42, 0.35, -1.5), { seed: 5, blink: blinkAt(f, 5), expr: f >= 440 ? "dazed" : n ? "shock" : "smile", armL: n ? "up" : "hip", armR: n ? "up" : "raise", tilt: n ? 3 * Math.sin(f * 0.7) : 0, look: n ? 0.5 : -0.5 }));
    for (let i = 0; i < 10; i++) { const d = f - drop(i) - 8; if (d >= 0 && d < 9) { const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, k = 4 - row, j = i - [0, 4, 7, 9][row]; out.push(fx("pf" + (i % 3), "pf" + d, K.puff(d / 9), c3(0.42 + (j - (k - 1) / 2) * 0.43, 1.0 + row * 0.42, 0.42), 0.5, 600, 440)); } }
    if (f < 420) steam(out, f, c3(-1.0, 1.62, 0.1), 4, 0.4, "sb"); spark(out, f, 440, c3(0.42, 2.0, 0.6), 12, 1.0, 26, 0.24); }
  if (s === "E") spark(out, f, 536, p3(0.26, 0.9, 1.3), 9, 0.8, 24, 0.24);
  if (s === "F") { const g = f >= 640; out.push(you(f, [-0.35, g ? 0.06 * Math.max(0, Math.sin((f - 640) * 0.35)) : 0, 1.2], { expr: g ? "shock" : "nervous", armL: "out", armR: "out", headTilt: 6 * Math.sin((f - 608) * 0.14), look: 0, ground: 0 })); queue(out, f, 0, 7); }
  if (s === "G") { const u = clamp((f - 752) / 46); out.push(you(f, o3(-0.2, 0, 2.2), { old: true, expr: f < 752 ? "shock" : "smile", armL: f < 752 ? "out" : "hip", armR: f < 752 ? "out" : "raise", look: 0.5 }));
    out.push(person("hang", K.HANGER, o3(1.42, 1.35, -2.05), { seed: 8, blink: blinkAt(f, 8), expr: "whistle", armL: u > 0 && u < 1 ? (Math.floor(f / 5) % 2 ? "raise" : "out") : "up", armR: "hip", heldL: K.brush, tilt: 1.5 * Math.sin(f * 0.2), kx: "b", blob: false })); }
  if (s === "G2") { out.push(person("hang", K.HANGER, o3(1.42, 1.35, -2.05), { seed: 8, blink: blinkAt(f, 8), expr: f >= 859 ? "grin" : "smile", armL: "raise", armR: "hip", heldL: K.brush, kx: "b", blob: false })); spark(out, f, 859, o3(-0.35, 3.6, -2.4), 12, 1.5, 26, 0.34); }
  if (s === "H") { const m = f >= 962; out.push(you(f, o3(0, 0, 1.4), { old: true, expr: m ? "dazed" : f < 912 ? "smile" : "nervous", armL: m ? "face" : "out", armR: m ? "face" : "out", look: Math.sin(f * 0.14), headTilt: 5 * Math.sin(f * 0.14) }));
    [["NO TURKEY", "HERE?", "#c83a4a", -0.45, 2.3, 896, 1], ["A SANTA", "PARTY?", "#2f8f5a", 0.45, 2.48, 914, -1], ["JUST", "AN AD?", "#2f6fd0", -0.08, 3.12, 932, 1]].forEach(([a, b, c, x, y, f0, tail], i) => { const t = (f - f0) / 9; if (t <= 0) return; const sh = m ? 0.05 * Math.sin(f * 1.7 + i * 2) : 0.015 * Math.sin(f * 0.12 + i * 2); out.push(fx("bu" + i, "bu" + i, K.bubble(a, b, c, tail), o3(x + sh, y, 1.35 - i * 0.05), 0.68 * Math.max(0.05, back(t)), 600, 420, { roll: m ? 0.12 * Math.sin(f * 1.3 + i * 2.1) : 0.03 * Math.sin(f * 0.1 + i) })); }); }
  if (s === "I" || s === "I2") out.push(you(f, o3(-0.55, 0, 3.4), { old: s === "I", expr: s === "I" ? "shock" : "grin", armL: s === "I" ? "raise" : "hip", armR: s === "I" ? "raise" : "out", look: 0.5, tilt: s === "I" ? 2 * Math.sin(f) : 0 }));
  if (s === "J") { const bite = f >= 1108; out.push(person("mum", K.MUM, h3(-0.95, 0.42, -1.7), { seed: 12, mode: "sit", blink: blinkAt(f, 12), expr: "smile_closed", tilt: idle(f, 2).tilt, blob: false })); out.push(person("dad", K.DAD, h3(0.95, 0.42, -1.7), { seed: 14, mode: "sit", blink: blinkAt(f, 14), expr: "grin", tilt: idle(f, 5).tilt, blob: false }));
    out.push(you(f, h3(0, 0.1, -1.0), { bare: true, expr: bite ? (Math.floor(f / 8) % 2 ? "relief_open" : "lick") : "grin", armL: "raise", heldL: K.drumstick, armR: "hip", kx: "dr", blob: false, tilt: 2.5 * Math.sin(f * 0.2) })); steam(out, f, h3(0.42, 1.5, 0.1), 4, 0.36, "sh"); }
  if (s === "K") out.push(you(f, d3(-0.1, 0.1, -1.05), { bare: true, expr: f < 1196 ? "smile_closed" : "lick", armR: "raise", heldR: K.fork, armL: "hip", kx: "fk", look: 0, tilt: 2 * Math.sin(f * 0.16), blob: false }));
  if (s === "L") { const g = f >= 1254, t = clamp((f - 1250) / 12); out.push(you(f, d3(lerp(-0.1, -0.6, ss((f - 1244) / 14)), 0.1, -1.05), { bare: true, expr: g ? (f >= 1304 ? "nervous" : "shock") : "smile", armR: g ? undefined : "raise", heldR: g ? undefined : K.fork, armL: "hip", kx: g ? "" : "fk", look: g ? 0.75 : 0, blob: false }));
    if (t > 0) out.push(person("gent", K.GENT, d3(0.56, lerp(-2.4, -0.1, back(t, 1.5)), -1.6), { seed: 9, blink: blinkAt(f, 9), expr: f >= 1300 ? "laugh" : "grin", armL: "raise", headTilt: 4, heldL: K.ideaSign, armR: "hip", kx: "id", blob: false, tilt: 3 * Math.sin(f * 0.22) })); }
  if (s === "K") steam(out, f, d3(0.5, 1.4, 0.1), 3, 0.3, "sd");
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
  if (f < 71) out.push({ text: "CHRISTMAS =\nFRIED CHICKEN?", y: 270, size: 126, color: "#ffe066", alpha: f < 65 ? 1 : 1 - (f - 65) / 6 });
  put(240, 329, "GUESS HOW\nMUCH BUSIER", { size: 142 });
  foot(280, 329, "comment ×2, ×5 or ×10", 490);
  put(407, 506, "UP TO ×10", { size: 180 });
  foot(440, 506, "24 December vs a typical day", 420);
  put(536, 607, "LESS THAN 1%", { size: 145 });
  foot(554, 607, "of people in Japan are Christian", 390);
  put(612, 683, "SO WHY?", { size: 185 });
  put(698, 806, "1974", { size: 220 });
  if (f >= 994 && f < 1050) { const y = Math.round(lerp(1974, 2026, clamp((f - 996) / 40))); out.push({ text: String(y), y: 270, size: 230, color: f >= 1036 ? "#b8f08a" : "#ffe066", alpha: fade(994, 1050), scale: f >= 1036 ? 1 + 0.15 * Math.max(0, 1 - (f - 1036) / 6) : 1 }); }
  put(1064, 1157, "52 YEARS\nLATER", { size: 145 });
  put(1180, 1236, "WHAT'S ON\nYOURS?", { size: 150, color: "#b8f08a" });
  return out;
};
