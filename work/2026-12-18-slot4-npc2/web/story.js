// NPC (Part 2) — 1542 frames (51.4 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { GX, R0 } from "./world.js";
export const FRAMES = 1542;
const S = (id, a, b, light = "day", set = "v", sunAt = [0, 0, 1], shadowR = 13) => ({ id, a, b, light, set, sunAt, shadowR });
const g3 = [GX, 0, 0];
export const SHOTS = [S("A", 0, 128, "day", "g", g3), S("B", 129, 310, "npcdusk", "v", [0, 0, 0], 16), S("D", 311, 505), S("E", 506, 655), S("F", 656, 700), S("G", 701, 795, "day", "v", [0, 0, 4]),
  S("H", 796, 859, "day", "v", [3, 0, 2], 8), S("H2", 860, 915), S("I", 916, 972, "day", "g", g3, 20), S("I2", 973, 1010, "day", "g", g3, 20), S("J1", 1011, 1047, "day", "g", g3, 8), S("J2", 1048, 1061, "day", "g", g3, 20), S("J2b", 1062, 1080, "gridvoid", "g", g3, 20),
  S("J3", 1081, 1165, "gridvoid", "g", g3, 18), S("K", 1166, 1248, "gridvoid", "g", g3, 10), S("L", 1249, 1300), S("M", 1301, 1400, "day", "v", [-3, 0, 3]), S("N", 1401, 1492, "day", "v", [-3, 0, 3], 8), S("O", 1493, 1541, "npcdusk", "v", [-3, 0, 3], 10)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 128.5, 0.8), fl(f, 310.5, 0.6), fl(f, 972.5, 0.5), fl(f, 1061.5, 0.4));
const KICKS = [{ f: 72, a: 0.5 }, { f: 755, a: 0.8 }, { f: 832, a: 0.5 }, { f: 973, a: 0.9 }, { f: 1062, a: 0.6 }, { f: 1346, a: 0.6 }, { f: 1409, a: 0.5 }, { f: 1477, a: 1 }, { f: 1519, a: 0.5 }];
export const worldAt = (f) => ({
  paper: f < 1343 ? 0 : back(clamp((f - 1343) / 8), 2.2), paperR: f >= 1343 ? 0.5 * Math.exp(-(f - 1343) / 9) * Math.cos((f - 1343) * 0.5) : 0,
  strip: f < 1471 ? 0 : 1 + 1.6 * (1 - clamp((f - 1471) / 6)), tile: f >= 830 && f < 856 && Math.floor(f / 3) % 2 === 0,
  world: f < 129 ? 0 : f < 967 ? 0 : f < 973 ? (f % 2 ? 1 : 0) : f < 1062 ? 1 : 2, tileGone: (k) => 1028 + [9, 6, 3, 1, 0, 2, 5, 8][k] * 2,
});
const ring = (th, r = R0) => [r * Math.sin(th), 0.04, r * Math.cos(th)];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const X = (f, p, l, fov, roll, ease) => C(f, [GX + p[0], p[1], p[2]], [GX + l[0], l[1], l[2]], fov, roll, ease);
const runZ = (f) => 2.7 + 0.085 * Math.max(0, f - 757);
const CAMS = {
  A: [X(0, [0.25, 1.5, 4.9], [0.05, 1.4, 1.4], 41, 3), X(62, [0.1, 1.5, 4.3], [0.03, 1.4, 1.4], 41, 0, ss), X(78, [0.1, 1.5, 5.7], [0.06, 1.4, 1.4], 41, -2, easeOut), X(128, [0.05, 1.5, 5.5], [0.06, 1.4, 1.4], 41, 0)],
  B: [C(129, [1.4, 2.3, 8.0], [0, 1.15, 1.5], 42, 0), C(228, [0.2, 1.6, 6.1], [0, 1.5, 2.7], 41, 0, ss), C(310, [-0.05, 1.5, 5.75], [0.17, 1.42, 2.4], 40, 3, ss)],
  D: [C(311, [0.35, 1.45, 5.2], [0, 1.38, 2.7], 41, 0), C(380, [0.2, 1.6, 6.0], [0, 1.66, 2.7], 41, 0, ss), C(505, [-0.15, 1.6, 5.5], [0, 1.68, 2.7], 41, 1, ss)],
  E: [C(506, [0.15, 1.9, 8.8], [-0.1, 1.3, 2.6], 42, 0), C(556, [0.0, 1.9, 9.3], [-0.1, 1.3, 2.6], 42, 0, ss), C(655, [-0.1, 1.8, 9.1], [-0.05, 1.3, 2.6], 42, 0, ss)],
  F: [C(656, [-0.2, 1.95, 1.9], [0.1, 0.95, 6.6], 46, 0), C(700, [-0.1, 2.1, 1.35], [0.05, 0.95, 6.6], 46, 1, ss)],
  H: [C(796, [1.6, 0.5, 4.5], [2.35, 0.34, 2.3], 38, 2), C(836, [2.1, 0.46, 4.35], [2.95, 0.3, 2.3], 38, 0, ss), C(859, [2.2, 0.46, 4.2], [3.1, 0.3, 2.3], 36, 0)],
  H2: [C(860, [0.1, 1.5, 7.6], [0.02, 1.5, 3.0], 42, 0), C(915, [0.05, 1.5, 6.7], [0.02, 1.52, 3.0], 41, 2, ss)],
  J1: [X(1011, [0.55, 0.95, 1.5], [0.0, 0.15, -1.5], 46, 2), X(1047, [0.4, 1.05, 1.25], [0.0, 0.1, -1.8], 46, 0, ss)],
  J2: [X(1048, [0.5, 1.5, 1.4], [0.1, 1.6, -3], 46, 0), X(1060, [0.5, 1.5, 1.4], [0.3, 5.6, -8], 46, 0, ss), X(1061, [0.5, 1.5, 1.4], [0.3, 5.65, -8], 46, 0)],
  J2b: [X(1062, [0.5, 1.5, 1.4], [0.3, 5.65, -8], 46, 0), X(1080, [0.5, 1.5, 1.2], [0.3, 6.6, -8], 48, 3)],
  J3: [X(1081, [-0.9, 1.7, -5.6], [0.05, 1.1, -0.9], 42, 0), X(1150, [-3.4, 3.4, -13], [0.1, 1.7, 0], 42, 0, ss), X(1165, [-3.6, 3.5, -13.6], [0.1, 1.7, 0], 42, 0)],
  K: [X(1166, [-0.1, 1.55, 2.5], [0.1, 1.42, -0.9], 42, 0), X(1248, [0.1, 1.5, 2.0], [0.1, 1.42, -0.9], 42, -1, ss)],
  L: [C(1249, [1.2, 2.2, 9.6], [1.1, 1.0, 2.4], 44, 0), C(1300, [-2.0, 2.0, 9.9], [-2.5, 1.0, 3.6], 44, -2, ss)],
  M: [C(1301, [0.5, 1.8, 8.5], [-4.2, 1.3, 3.0], 43, 0), C(1340, [0.2, 1.75, 8.2], [-4.25, 1.3, 3.0], 43, 0, ss), C(1400, [-0.5, 1.65, 7.4], [-4.25, 1.3, 3.0], 43, 0, ss)],
  N: [C(1401, [-1.6, 1.45, 6.2], [-4.27, 1.46, 3.04], 36, 0), C(1468, [-1.95, 1.42, 5.8], [-4.27, 1.42, 3.04], 36, 1, ss), C(1492, [-2.0, 1.36, 5.74], [-4.27, 1.36, 3.04], 36, 3, easeOut)],
  O: [C(1493, [0.35, 1.5, 6.5], [-2.5, 1.45, 3.05], 40, 2), C(1541, [0.1, 1.48, 6.2], [-2.5, 1.45, 3.05], 39, 4, ss)],
};
export const camAt = (f) => {
  const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  if (s.id === "G") { const z = runZ(f), t = ramp(f, 752, 795, easeOut); return camFromKeys([C(701, [0.1 - 0.1 * t, 1.5 - 0.15 * t, z + 3.5 + 0.5 * t - 0.2 * ramp(f, 701, 752)], [0.04, 1.35 - 0.12 * t, z - 0.2], 42, 2 * t)], f, { kicks }); }
  if (s.id === "I" || s.id === "I2") return camFromKeys([X(916, [0.35, 1.5, 7.6], [0.05, 1.25, 0], 42, 0), X(970, [0.35, 1.65, 3.3], [0.05, 1.25, -2], 44, 0, ss), X(1010, [0.2, 1.8, 2.4], [0.2, 1.5, -3], 48, 0, easeOut)], f, { kicks });
  return camFromKeys(CAMS[s.id], f, { kicks });
};
const DOF = { A: [[0, 3.2, 8]], B: [[129, 0, 0], [200, 2.8, 4], [310, 3.0, 8]], D: [[311, 2.3, 9]], E: [[506, 0, 0]], F: [[656, 4, 2]], G: [[701, 2.6, 8], [752, 2.8, 6]], H: [[796, 2.2, 10]], H2: [[860, 2.9, 8]], J1: [[1011, 2.4, 7]], K: [[1166, 3.2, 4]], M: [[1301, 0, 0]], O: [[1493, 3.2, 9]] };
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
const youB = (f, pos, o = {}) => person("youb", K.YOU_BACK, pos, { seed: 3, tilt: br(f, 3), after: K.youBehind, ...o });
const villagers = (out, f, skip = "", expr = "smile") => {
  if (!skip.includes("3")) { const p = [-3.9, 0, -2.3]; out.push(person("v3", K.V3, p, { seed: 8, expr, blink: blinkAt(f, 8), armR: "raise", tilt: br(f, 8), headTilt: 4 * Math.sin(f * 0.12) })); tagAt(out, "3", "VILLAGER 3", p, f); }
  if (!skip.includes("5")) { const p = [3.7, 0, -1.9]; out.push(person("v5", K.V5, p, { seed: 11, expr, blink: blinkAt(f, 11), tilt: 3 * Math.sin(f * 0.1) })); tagAt(out, "5", "VILLAGER 5", p, f); }
};
const bob = (f, a = 0.09) => a * Math.abs(Math.sin(f * 0.42)), ph = (f) => (f * 0.067) % 1;
const dust = (out, f, x, y, z, n = "du") => { for (let i = 0; i < 3; i++) { const t = ((f + i * 6) % 18) / 18; out.push(fx(n + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [x + 0.18 * (i - 1), y, z - 0.3 - 0.5 * t], 0.35 + 0.3 * t, 300, 300)); } };
const G = (x, y, z) => [GX + x, y, z];
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const t = ramp(f, 0, 60), caught = f >= 72, p = G(-0.12 - 0.24 * ramp(f, 68, 80, easeOut), 0.03 + (f < 60 ? 0.04 * Math.abs(Math.sin(f * 0.26)) : caught ? 0.16 * Math.max(0, Math.sin((f - 72) * 0.35)) * (f < 81 ? 1 : 0) : 0), lerp(1.75, 1.35, t));
    out.push(you(f, p, { mode: f < 60 ? "stroll" : "stand", phase: (f * 0.035) % 1, expr: caught ? "shock" : "nervous", look: caught ? 0.75 : 0.75 * Math.sin(f * 0.11), armL: "raise", armR: caught ? undefined : "raise", headTilt: 6 * Math.sin(f * 0.11) }));
    if (f >= 64) { const a = ramp(f, 64, 76, easeOut); out.push(pip(f, G(lerp(1.9, 0.46, a), 0.03, 1.75), { expr: "stern", look: -0.6, armL: "out", armR: f > 84 ? "up" : "hip", tilt: -6 * (1 - a) })); }
  }
  if (s === "B") {
    villagers(out, f); const w = f >= 240, in_ = ramp(f, 240, 270, easeOut);
    out.push(you(f, [-0.22 * ramp(f, 228, 250), 0.03, R0], { expr: f < 180 ? "dazed" : w ? (f < 268 ? "nervous" : "shock") : "nervous", look: w ? 0.75 : 0.7 * Math.sin(f * 0.09), headTilt: 3 * Math.sin(f * 0.2) })); tagAt(out, "Y", "VILLAGER 7", [-0.22 * ramp(f, 228, 250), 0.03, R0], f, 0.9);
    if (w) out.push(pip(f, [lerp(2.1, 0.62, in_), 0.03, 1.4], { expr: "neutral", look: -0.5, armL: "whisper", tint: "#4a3a6a" }));
  }
  if (s === "D") {
    villagers(out, f); const a = f >= 466, p = [0, 0.03, R0], w = f >= 333 && f < 362;
    out.push(pip(f, p, { expr: f < 362 ? "smile" : f < 405 ? "smile_closed" : a ? "pained" : "dazed", armR: w ? "up" : f >= 362 && f < 392 ? "hip" : undefined, armL: f >= 362 && f < 392 ? "hip" : a ? "face" : undefined, headTilt: f < 405 ? 4 * Math.sin(f * 0.13) : 6 * Math.sin(f * 0.07) }));
    if (f >= 367) { const k = back(clamp((f - 367) / 10), 2.2); out.push(fx("tagP", "BAKER", K.tag("BAKER"), [0, 2.08 + 0.02 * Math.sin(f * 0.1), R0 + 0.1], 0.2 * Math.max(0.05, k), 640, 150, { k: 1.8, roll: 0.3 * Math.exp(-(f - 367) / 14) * Math.sin((f - 367) * 0.5) })); }
  }
  if (s === "E") {
    const th = -0.1 + 0.0032 * (f - 506), a = ring(th), b = ring(th - 0.42), st = f >= 596;
    for (const [mk, p, id, tg] of [[you, a, "Y", "VILLAGER 7"], [pip, b, "P", "BAKER"]]) { out.push(mk(f, [p[0], 0.06 + bob(f, 0.04), p[2]], { mode: "stroll", phase: (f * 0.04) % 1, expr: f < 561 ? "neutral" : mk === you ? "nervous" : "smile_closed", look: 0, blink: f >= 561 ? 0 : blinkAt(f, 4) })); tagAt(out, id, tg, p, f, 0.9); }
    if (f >= 561) { const t = ramp(f, 561, 588, easeOut), p = [lerp(-3.4, -0.72, t), 0.03, 4.3]; out.push(player(f, [p[0], 0.03 + (t < 1 ? bob(f) : 0), p[2]], { mode: t < 1 ? "march" : "stand", phase: ph(f), after: K.fromBehind, blink: 0, headTilt: st ? 8 * Math.sin((f - 596) * 0.1) : 0, armR: st ? "hip" : undefined })); arrowAt(out, f, p); }
    villagers(out, f, "3");
  }
  if (s === "F") { const w = (f - 656) / 44, p = [0.15, 0.03, lerp(4.2, 9.2, w)]; out.push(player(f, [p[0], 0.03 + bob(f), p[2]], { mode: "march", phase: ph(f), blink: 0, after: K.fromBehind })); arrowAt(out, f, p); dust(out, f, p[0], 0.04, p[2] - 0.2); }
  if (s === "G") {
    const run = f >= 757, z = runZ(f), y = 0.03 + (run ? bob(f, 0.12) : 0);
    out.push(you(f, [-0.36, y, z], { mode: run ? "march" : "stand", phase: ph(f), expr: run ? "shock" : f < 723 ? "neutral" : "nervous", look: run ? 0 : 0.7 }));
    out.push(pip(f, [0.36, 0.03 + (run ? bob(f + 4, 0.12) : 0), z - 0.25], { mode: run ? "march" : "stand", phase: (ph(f) + 0.5) % 1, expr: f < 706 ? "neutral" : run ? "grin" : "stern", look: run ? 0 : -0.7, armR: !run && f > 704 ? "up" : undefined, armL: !run && f > 723 ? "whisper" : undefined }));
    if (run) { dust(out, f, -0.36, 0.04, z - 0.2); dust(out, f + 5, 0.36, 0.04, z - 0.4, "dv"); } villagers(out, f);
  }
  if (s === "H") { const t = ramp(f, 798, 836), p = [lerp(2.2, 3.1, t), 0.04, 2.3]; out.push(you(f, p, { mode: f < 836 ? "stroll" : "stand", phase: (t * 1.5) % 1, expr: "nervous" }));
    if (f > 829) for (let i = 0; i < 5; i++) { const u = clamp((f - 830) / 26), a = i * 1.26; if (u < 1) out.push(fx("sp" + i, "sp" + q(u, 0.1), K.puff(q(u, 0.1)), [3.2 + 0.75 * u * Math.cos(a), 0.05 + 0.5 * u, 2.45 + 0.3 * Math.sin(a)], 0.22, 300, 300)); } }
  if (s === "H2") { const j = clamp((f - 866) / 6);
    const p3 = [-0.42, 0.03, 3.2], p5 = [0.5, 0.03, 2.8]; out.push(person("v3", K.V3, p3, { seed: 8, expr: f < 866 ? "smile" : "shock", look: 0.75, tilt: -4 * j, armR: f > 870 ? "face" : "raise" }));
    out.push(person("v5", K.V5, p5, { seed: 11, expr: f < 872 ? "smile" : "shock", look: 0.75, tilt: -3 * clamp((f - 872) / 6) + br(f, 2), armL: f > 878 ? "face" : undefined }));
    for (const [i, p, f0] of [[0, p3, 866], [1, p5, 872]]) if (f >= f0) out.push(fx("bg" + i, "bg", K.bang(), [p[0], 2.12 + 0.03 * Math.sin(f * 0.4), p[2]], 0.42 * back(clamp((f - f0) / 7), 2.5), 120, 200)); }
  if (s === "I" || s === "I2") { const t = ramp(f, 912, 980, (x) => clamp(x)), run = f < 978, z = lerp(4.6, -0.95, t);
    out.push(youB(f, G(0, 0.03 + (run ? bob(f) : 0), z), { mode: run ? "march" : "stand", phase: ph(f), tilt: run ? 0 : -8 * Math.exp(-(f - 978) / 8) * Math.cos((f - 978) * 0.4), armL: run ? undefined : "out", armR: run ? undefined : "out" })); if (run) dust(out, f, GX, 0.04, z + 0.5); }
  if (s === "J1") out.push(you(f, G(0.1, 0.03, -0.95 + 0.12 * ramp(f, 1030, 1040)), { expr: "shock", armL: "out", armR: "out", tilt: 2 * Math.sin(f * 0.5) }));
  if (s === "J3" || s === "K") {
    const k = s === "K", p = G(-0.05, 0.03, -0.9);
    out.push(you(f, p, { expr: k ? (f < 1205 ? "nervous" : f < 1226 ? "shock" : "nervous") : f < 1100 ? "shock" : "dazed", look: k ? 0.75 * Math.sin(f * 0.09) : 0, armL: k && f > 1172 ? "out" : undefined, armR: k ? (f > 1172 ? "out" : undefined) : "face", headTilt: 5 * Math.sin(f * 0.1) }));
    if (!k) { out.push(pip(f, G(-0.45, 0.03, 0.9), { expr: "stern", armR: "up" })); }
  }
  if (s === "L") { const t = (f - 1249) / 51, a = [lerp(1.2, -3.1, t), 0.04, lerp(2.4, 4.0, t)], b = [a[0] + 0.8, 0.04, a[2] - 0.5];
    out.push(you(f, [a[0], 0.04 + bob(f, 0.12), a[2]], { mode: "march", phase: ph(f), expr: "shock", tilt: -5 })); out.push(pip(f, [b[0], 0.04 + bob(f + 4, 0.12), b[2]], { mode: "march", phase: (ph(f) + 0.4) % 1, expr: "nervous", tilt: -5 }));
    dust(out, f, a[0] + 0.4, 0.04, a[2]); dust(out, f + 5, b[0] + 0.4, 0.04, b[2], "dv"); villagers(out, f); }
  if (s === "M") { // board faces (0.64, 0.76); right of it (0.76, -0.64)
    const t = ramp(f, 1301, 1330, easeOut), p = [lerp(-1.6, -3.45, t), 0.04, lerp(3.2, 2.35, t)], w = f < 1330;
    out.push(you(f, [p[0], 0.04 + (w ? bob(f, 0.08) : 0), p[2]], { mode: w ? "march" : "stand", phase: ph(f), expr: f < 1345 ? "neutral" : "nervous", look: -0.75, armR: f > 1360 ? "face" : undefined, headTilt: f > 1345 ? -6 : 0 }));
    out.push(pip(f, [-5.1, 0.04, 3.68], { expr: f < 1345 ? "neutral" : "shock", look: 0.75, armL: f > 1348 ? "face" : undefined })); }
  if (s === "O") { const a = [-2.85, 0.04, 3.35], b = [-2.2, 0.04, 2.75], g = f >= 1511 && Math.floor(f / 3) % 2 === 0;
    out.push(you(f, a, { expr: "shock", armL: f > 1505 ? "face" : undefined, armR: f > 1505 ? "face" : undefined, tilt: 1.2 * Math.sin(f * 1.5), blink: 0, tint: g ? "#8a8f9c" : undefined })); out.push(pip(f, b, { expr: "pained", look: -0.7, tint: g ? "#8a8f9c" : undefined }));
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 70) out.push({ text: "DON'T LOOK\nBEHIND THEM", y: 290, size: 150, color: "#ffe066", alpha: f < 65 ? 1 : (70 - f) / 5 });
  put(72, 127, "RULE 1", { size: 190 });
  put(131, 228, "LAST TIME...", { size: 120, y: 230, color: "#ffffff" });
  put(333, 366, "PIP", { size: 190, y: 240 });
  if (f >= 392 && f < 504) out.push({ text: "AWAKE:\n" + Math.round(412 * ramp(f, 400, 458, easeOut)) + " DAYS", y: 240, size: 130, color: "#ffe066", alpha: fade(392, 504), scale: f >= 458 ? 1 + 0.15 * Math.max(0, 1 - (f - 458) / 6) : 1 });
  put(511, 606, "RULE 2", { size: 190 });
  put(613, 654, "KEEP\nWALKING", { size: 160, y: 290 });
  put(755, 794, "RUN!", { size: 240 });
  put(861, 914, "NOBODY\nDOES THAT", { size: 145 });
  put(1017, 1046, "NO GRASS", { size: 160 });
  put(1063, 1080, "NO SKY", { size: 180, y: 300 });
  put(1094, 1164, "NOT FINISHED", { size: 130 });
  put(1170, 1222, "WALK\nINTO IT?", { size: 165, y: 290 });
  put(1222, 1248, "YES OR NO?", { size: 160, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(1425, END, "PART 3\nTOMORROW", { size: 150 });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
