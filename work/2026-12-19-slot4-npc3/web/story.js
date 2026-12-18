// NPC (Part 3) — 1369 frames (45.6 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { BX, R0 } from "./world.js";
export const FRAMES = 1369;
const S = (id, a, b, light = "day", set = "v", sunAt = [0, 0, 1], shadowR = 13) => ({ id, a, b, light, set, sunAt, shadowR });
export const SHOTS = [S("A", 0, 128, "npcrain", "v", [0, 0, 2], 10), S("B", 129, 292, "day", "v", [-3, 0, 3], 8), S("D", 293, 366), S("E", 367, 488), S("F", 489, 580),
  S("G1", 581, 637, "day", "v", [0, 0, 0], 16), S("G2", 638, 693, "npcdusk", "v", [0, 0, 0], 16), S("H", 694, 770, "npcrain"), S("I", 771, 884, "npcrain", "v", [0, 0, 3], 14),
  S("J", 885, 958, "npcrain"), S("K", 959, 1018, "npcrain", "v", [0, 0, 3]), S("L", 1019, 1146, "day", "b", [BX, 1, 0], 6), S("M", 1147, 1200, "npcrain", "v", [-0.7, 0, 4], 8),
  S("N", 1201, 1290, "npcrain", "v", [-0.7, 0, 4], 8), S("O", 1291, 1368, "npcrain", "v", [-0.7, 0, 4], 8)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 128.5, 0.6), fl(f, 292.5, 0.5), fl(f, 637.5, 0.5), fl(f, 774, 0.95), fl(f, 781, 0.5), fl(f, 1150, 0.45));
const KICKS = [{ f: 30, a: 0.3 }, { f: 774, a: 0.9 }, { f: 960, a: 0.3 }, { f: 1150, a: 0.4 }];
const RAIN = (f) => f < 129 || (f >= 773 && !(f >= 1019 && f <= 1146));
export const worldAt = (f) => ({ paper: 1, paperR: 0, strip: 1, tile: false, world: 0, tileGone: () => 0, rain: RAIN(f) ? 1 : 0 });
const ring = (th, r = R0) => [r * Math.sin(th), 0.03, r * Math.cos(th)];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const U = [0, 0.03, R0], PL = [-0.72, 0.03, 4.05];
const CAMS = {
  A: [C(0, [0.3, 1.55, 4.75], [0, 1.45, 2.7], 40, 3), C(60, [0.15, 1.52, 4.45], [0, 1.45, 2.7], 40, 1, ss), C(128, [0.05, 1.5, 4.25], [0, 1.47, 2.7], 40, -1, ss)],
  B: [C(129, [-0.5, 1.6, 7.4], [-4.25, 1.3, 3.0], 43, 0), C(215, [-1.4, 1.5, 6.5], [-4.27, 1.4, 3.04], 39, 0, ss), C(292, [-2.0, 1.36, 5.74], [-4.27, 1.36, 3.04], 36, 2, ss)],
  D: [C(293, [0.4, 1.45, 5.3], [0, 1.4, 2.7], 41, 0), C(366, [0.12, 1.5, 4.7], [0, 1.42, 2.7], 41, 1, ss)],
  E: [C(367, [0.45, 1.65, 6.6], [0.1, 1.35, 2.2], 42, 0), C(488, [0.2, 1.6, 6.0], [0.12, 1.4, 2.2], 42, -1, ss)],
  F: [C(489, [-0.3, 1.5, 4.9], [-0.25, 1.42, 2.7], 40, 0), C(520, [-0.28, 1.5, 4.55], [-0.25, 1.44, 2.7], 40, 0, ss), C(530, [-0.27, 1.52, 4.25], [-0.25, 1.46, 2.7], 40, 2, easeOut), C(580, [-0.26, 1.52, 4.15], [-0.25, 1.46, 2.7], 40, 1)],
  G1: [C(581, [1.2, 8.2, 10.4], [0, 0.5, 0.3], 44, 0), C(637, [0.2, 8.8, 10.8], [0, 0.45, 0.25], 45, 0, ss)],
  G2: [C(638, [0.2, 8.8, 10.8], [0, 0.45, 0.25], 45, 0), C(693, [-0.9, 9.4, 11.0], [0, 0.4, 0.2], 46, 0, ss)],
  H: [C(694, [0.25, 1.35, 4.7], [0, 1.5, 2.7], 40, 0), C(770, [0.12, 1.38, 4.4], [0, 1.55, 2.7], 40, -2, ss)],
  I: [C(771, [0.9, 2.9, 11.0], [0, 1.2, 2.6], 44, 0), C(800, [0.6, 2.4, 10.0], [0, 1.25, 2.6], 43, 0, easeOut), C(884, [0.15, 1.9, 8.8], [-0.1, 1.3, 2.7], 42, 0, ss)],
  J: [C(885, [0.12, 1.55, 4.7], [0, 1.5, 2.7], 38, 0), C(958, [0.05, 1.55, 4.15], [0, 1.52, 2.7], 38, 2, ss)],
  K: [C(959, [-1.05, 1.75, 6.5], [0.05, 1.42, 2.7], 40, 0), C(1018, [-0.95, 1.72, 6.1], [0.05, 1.42, 2.7], 40, 1, ss)],
  L: [C(1019, [BX + 0.35, 1.75, 5.5], [BX + 0.02, 1.45, 0], 40, 0), C(1070, [BX + 0.3, 1.55, 5.2], [BX + 0.2, 1.45, 0], 40, 2, ss), C(1146, [BX + 0.3, 1.55, 4.9], [BX + 0.2, 1.47, 0], 40, 0, ss)],
  M: [C(1147, [-1.0, 1.25, 1.85], [-0.72, 1.7, 4.05], 42, 0), C(1200, [-0.98, 1.28, 2.05], [-0.72, 1.74, 4.05], 42, -2, ss)],
  N: [C(1201, [-0.95, 1.45, 1.9], [-0.72, 1.5, 4.05], 40, 0), C(1290, [-0.9, 1.5, 2.3], [-0.72, 1.52, 4.05], 38, 2, ss)],
  O: [C(1291, [-0.88, 1.5, 2.35], [-0.72, 1.52, 4.05], 38, 2), C(1340, [-0.86, 1.52, 2.6], [-0.72, 1.55, 4.05], 37, 3, ss), C(1368, [-0.85, 1.53, 2.7], [-0.72, 1.56, 4.05], 36, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [[0, 1.9, 10]], B: [[129, 0, 0], [215, 2.8, 5], [292, 3.0, 8]], D: [[293, 2.3, 9]], E: [[367, 3.4, 6]], F: [[489, 2.0, 11]], H: [[694, 1.9, 10]], J: [[885, 1.75, 12]], K: [[959, 4.0, 6]], L: [[1019, 4.2, 6]], M: [[1147, 2.4, 9]], N: [[1201, 2.15, 11]], O: [[1291, 1.75, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [[0, 0, 0]]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)], t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, { ...opts, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...o });
const player = (f, pos, o = {}) => person(o.after ? "plb" : "pl", o.after ? K.PLAYER_BACK : K.PLAYER, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), ...o });
const tagAt = (out, id, text, pos, f, s = 1) => out.push(fx("tag" + id, text, K.tag(text), [pos[0], pos[1] + 2.06 + 0.025 * Math.sin(f * 0.1), pos[2]], 0.25 * s, 640, 150, { k: 1.3 }));
const arrowAt = (out, f, pos) => out.push(fx("arr", "arr", K.arrow(), [pos[0], pos[1] + 2.12 + 0.07 * Math.sin(f * 0.22), pos[2]], 0.42, 200, 220));
const pip = (f, pos, o = {}) => person("pip", K.PIP, pos, { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), ...o });
const villagers = (out, f, expr = "smile") => {
  { const p = [-3.9, 0, -2.3]; out.push(person("v3", K.V3, p, { seed: 8, expr, blink: blinkAt(f, 8), armR: "raise", tilt: br(f, 8), headTilt: 4 * Math.sin(f * 0.12) })); tagAt(out, "3", "VILLAGER 3", p, f); }
  { const p = [3.7, 0, -1.9]; out.push(person("v5", K.V5, p, { seed: 11, expr, blink: blinkAt(f, 11), tilt: 3 * Math.sin(f * 0.1) })); tagAt(out, "5", "VILLAGER 5", p, f); }
};
const bob = (f, a = 0.09) => a * Math.abs(Math.sin(f * 0.42)), ph = (f) => (f * 0.067) % 1;
const dust = (out, f, x, y, z, n = "du") => { for (let i = 0; i < 3; i++) { const t = ((f + i * 6) % 18) / 18; out.push(fx(n + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [x + 0.18 * (i - 1), y, z - 0.3 - 0.5 * t], 0.35 + 0.3 * t, 300, 300)); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { out.push(you(f, U, { expr: f < 40 ? "nervous" : "pained", look: 0.35 * Math.sin(f * 0.05), armL: "face", headTilt: -4 + 2 * Math.sin(f * 0.2), tilt: 1.2 * Math.sin(f * 0.9) })); }
  if (s === "D" || s === "E" || s === "F") villagers(out, f);
  if (s === "D") { out.push(you(f, U, { expr: f < 320 ? "neutral" : "nervous", look: 0.4 * Math.sin(f * 0.07), headTilt: 3 * Math.sin(f * 0.15) })); }
  if (s === "E") { const a = [-0.3, 0.03, R0], b = [0.62, 0.03, 1.55], no = f >= 400 && f < 470;
    out.push(you(f, a, { expr: f < 440 ? "nervous" : "dazed", look: 0.75 })); out.push(pip(f, b, { expr: f < 395 ? "neutral" : "stern", look: -0.75, armR: f >= 395 ? "up" : undefined, armL: "hip", headTilt: no ? 7 * Math.sin((f - 400) * 0.35) : 0 })); }
  if (s === "F") { const idea = f >= 522; out.push(you(f, [-0.25, 0.03, R0], { expr: f < 505 ? "dazed" : idea ? (f < 545 ? "smile" : "grin") : "neutral", look: idea ? 0 : 0.5 * Math.sin(f * 0.08), armR: idea ? "raise" : undefined, headTilt: idea ? 4 : 0 }));
    if (idea && f < 534) for (let i = 0; i < 4; i++) { const u = clamp((f - 522) / 12), a = i * 1.57 + 0.6; out.push(fx("sp" + i, "sp" + q(u, 0.1), K.puff(q(u, 0.1)), [-0.25 + 0.55 * u * Math.cos(a), 2.25 + 0.4 * u * Math.sin(a), R0 + 0.1], 0.2, 300, 300)); } }
  if (s === "G1" || s === "G2") { const th = 0.055 * (f - 581), a = ring(th), b = ring(th + 2.4);
    out.push(you(f, [a[0], 0.04 + bob(f, 0.04), a[2]], { mode: "stroll", phase: (f * 0.06) % 1, expr: "neutral" })); tagAt(out, "Y", "VILLAGER 7", a, f, 1.2);
    out.push(pip(f, [b[0], 0.04 + bob(f + 3, 0.04), b[2]], { mode: "stroll", phase: (f * 0.06 + 0.5) % 1, expr: "smile_closed" })); villagers(out, f); }
  if (s === "H") { out.push(you(f, U, { expr: f < 720 ? "neutral" : "smile", look: 0.25 * Math.sin(f * 0.05), headTilt: 5, armL: f > 735 ? "hip" : undefined, armR: f > 735 ? "hip" : undefined })); }
  if (s === "I") { const t = ramp(f, 828, 862, easeOut), p = [lerp(-3.6, PL[0], t), 0.03, PL[2] + 0.2], run = f >= 828 && t < 1;
    out.push(you(f, U, { expr: f < 776 ? "neutral" : f < 828 ? "shock" : "stern", look: f < 828 ? 0.4 * Math.sin(f * 0.1) : -0.4, tilt: f < 790 && f >= 774 ? 1.5 * Math.sin(f * 1.4) : br(f, 3) })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9);
    if (f >= 826) { out.push(player(f, [p[0], 0.03 + (run ? bob(f) : 0), p[2]], { mode: run ? "march" : "stand", phase: ph(f), after: K.fromBehind, blink: 0 })); arrowAt(out, f, p); } }
  if (s === "J") out.push(you(f, U, { expr: f < 905 ? "nervous" : "stern", look: -0.25, headTilt: -2, blink: f > 930 ? 0 : blinkAt(f, 3) }));
  if (s === "K") { const p = [PL[0] + 0.25, 0.03, PL[2]]; out.push(you(f, U, { expr: f < 990 ? "smile" : "smile_closed", look: -0.5, armR: f >= 962 && f < 1000 ? "raise" : undefined })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9);
    out.push(player(f, p, { after: K.fromBehind, blink: 0 })); arrowAt(out, f, p); }
  if (s === "L") { const a = ramp(f, 1022, 1062, ss), stop = f >= 1072, tr = stop ? 0.012 * Math.sin(f * 1.7) * Math.exp(-(f - 1072) / 30) : 0;
    const tx = BX + 0.5 + 0.75 * (1 - a) + tr, ty = 1.68 - 0.8 * (1 - a) + (stop ? 0 : 0.03 * Math.sin(f * 0.3)), tz = 0.75 - 0.12 * ramp(f, 1050, 1070, easeOut);
    out.push(fx("ptr", "ptr", K.pointer(), [tx + 0.372 * 1.15, ty - 0.786 * 1.15, tz], 1.15, 700, 700, { rotY: 0, k: 1.4 })); }
  if (s === "M" || s === "N" || s === "O") { const toYou = f >= 1205;
    out.push(player(f, PL, { expr: f < 1160 ? "neutral" : s === "M" ? "dazed" : f < 1240 ? "shock" : "nervous", look: s === "M" ? 0.5 * Math.sin((f - 1147) * 0.06) : toYou ? 0.6 : 0, headTilt: s === "M" ? -6 : 3 * Math.sin(f * 0.05), blink: s === "O" ? blinkAt(f, 9) : f > 1215 ? 0 : blinkAt(f, 6), armL: s === "O" ? "hold" : undefined, armR: s === "O" ? "hold" : undefined }));
    arrowAt(out, f, PL); }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 58) out.push({ text: "THE WRONG\nTHING TO SAY", y: 290, size: 140, color: "#ffe066", alpha: f < 53 ? 1 : (58 - f) / 5 });
  put(131, 216, "LAST TIME...", { size: 120, y: 230, color: "#ffffff" });
  put(297, 365, "2 DAYS LEFT", { size: 150 });
  put(395, 487, "CAN'T CHANGE\nYOUR LINE", { size: 135, y: 290 });
  put(522, 579, "BUT WHEN?", { size: 175 });
  put(586, 636, "WAIT...", { size: 180 });
  put(642, 692, "...AND WAIT", { size: 160 });
  put(697, 738, "YOUR PLAN?", { size: 165 });
  put(738, 770, "COMMENT IT", { size: 130, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(834, 884, "A PLAYER!", { size: 160 });
  if (f >= 958 && f < 1019) out.push({ draw: K.dlg({ name: "VILLAGER 7", text: "Nice weather today.", n: Math.floor((f - 958) * 1.1) + 1, s: f > 1014 ? (1019 - f) / 5 : Math.max(0.1, back(clamp((f - 956) / 7), 2.2)) }) });
  put(1078, 1145, "NO SKIP?", { size: 170 });
  put(1262, END, "PART 4\nTOMORROW", { size: 150 });
  if (f >= 1295) { const n = f < 1347 ? 0 : Math.floor((f - 1347) * 1.0) + 1; out.push({ draw: K.dlg({ name: "PLAYER", text: "Are you real?", n, caret: n < 13 && f % 20 < 12, night: true, skip: false, s: Math.max(0.1, back(clamp((f - 1293) / 7), 2.2)) }) }); }
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
