// NPC (Part 1) — 1403 frames (46.8 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { BX, R0 } from "./world.js";
export const FRAMES = 1403;
const S = (id, a, b, light = "day", set = "v", sunAt = [0, 0, 1], shadowR = 13) => ({ id, a, b, light, set, sunAt, shadowR });
export const SHOTS = [S("A", 0, 49), S("B", 50, 189), S("C", 190, 305), S("D", 306, 445), S("E", 446, 520, "day", "v", [0, 0, 2], 8), S("F", 521, 645), S("G", 646, 758, "day", "v", [0, 0, 0], 30),
  S("H", 759, 828), S("I", 829, 944), S("K", 945, 1014, "day", "b", [BX, 1, 0], 6), S("L", 1015, 1128), S("M", 1129, 1174), S("N", 1175, 1243, "npcdusk", "v", [0, 0, 0], 16), S("O", 1244, 1402, "npcdusk")];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 944.5, 0.5), fl(f, 1014.5, 0.6));
const KICKS = [{ f: 134, a: 0.5 }, { f: 246, a: 0.7 }, { f: 330, a: 0.25 }, { f: 982, a: 0.9 }, { f: 1363, a: 0.3 }];
export const worldAt = (f) => {
  const g = Math.max(0, f - 988) / 18;
  return { press: ramp(f, 978, 982, easeOut) * (1 - 0.7 * ramp(f, 990, 998)), panY: 0.03 * Math.sin(f * 0.1) - 3.6 * g * g, panR: -1.1 * g, panS: 1 - 0.25 * clamp(g) };
};
// walking the ring: angle 0 = south of the well (towards the camera)
const U = [0, 0.03, R0];
const ring = (th, r = R0) => [r * Math.sin(th), 0.03, r * Math.cos(th)];
const theta = (f) => { // radians walked since f446
  let t = 0.026 * Math.max(0, Math.min(f, 582) - 446);
  if (f > 582) { const d = Math.min(f, 640) - 582; t += 0.026 * d + 0.5 * 0.0042 * d * d; if (f > 640) t += 0.03 * (f - 640); }
  return t;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.5, 1.55, 5.35], [0, 1.35, 2.7], 41, 4), C(40, [0.18, 1.5, 4.65], [0, 1.4, 2.7], 41, -2, easeOut), C(49, [0.17, 1.5, 4.6], [0, 1.4, 2.7], 41, -2)],
  B: [C(50, [-0.55, 1.55, 5.1], [-0.02, 1.28, 2.7], 41, 0), C(128, [-0.3, 1.5, 4.75], [0, 1.26, 2.7], 41, 0, ss), C(136, [0, 1.5, 4.55], [0, 1.26, 2.7], 41, 0, easeOut), C(189, [0, 1.5, 4.4], [0, 1.26, 2.7], 41, 1)],
  C: [C(190, [0.75, 1.2, 4.75], [0, 1.3, 2.7], 42, -3), C(242, [0.5, 1.25, 4.5], [0, 1.3, 2.7], 42, -1, ss), C(249, [0.08, 1.42, 4.1], [0, 1.3, 2.7], 42, 0, easeOut), C(305, [0.0, 1.42, 4.0], [0, 1.3, 2.7], 42, 3)],
  D: [C(306, [0.35, 1.3, 5.1], [0, 1.35, 2.7], 42, 0), C(326, [0.3, 1.35, 5.1], [0, 1.65, 2.7], 42, 0, ss), C(384, [0.2, 1.4, 4.95], [0, 1.72, 2.7], 42, 0), C(398, [0.05, 1.75, 5.35], [0, 2.0, 2.7], 40, 2, easeOut), C(445, [0, 1.78, 5.1], [0, 2.0, 2.7], 40, 0)],
  F: [C(521, [1.2, 8.2, 10.4], [0, 0.5, 0.3], 44, 0), C(645, [-0.9, 9.4, 11.0], [0, 0.4, 0.2], 46, 0, ss)],
  G: [C(646, [-0.9, 10, 13], [0, 0.4, 0.2], 46, 0), C(716, [9, 15, 37], [0, -0.5, 0], 46, 0, ss), C(758, [12, 16, 41], [0, -0.5, 0], 46, -2, ss)],
  H: [C(759, [-1.0, 1.1, 5.9], [0.3, 1.25, 1.2], 46, -2), C(828, [-0.85, 1.3, 5.3], [0.15, 1.3, 1.4], 45, 1, ss)],
  I: [C(829, [-0.2, 1.5, 5.9], [0.05, 1.28, 2.6], 43, 0), C(884, [-0.05, 1.48, 5.45], [0.08, 1.28, 2.6], 43, 0, ss), C(897, [0.2, 1.5, 5.8], [0.08, 1.18, 2.7], 43, 0, easeOut), C(944, [0.18, 1.5, 5.6], [0.08, 1.18, 2.7], 43, 1)],
  K: [C(945, [BX + 0.35, 1.75, 5.5], [BX + 0.02, 1.45, 0], 40, 0), C(975, [BX + 0.2, 1.5, 4.5], [BX + 0.04, 1.4, 0], 40, 2, ss), C(1014, [BX + 0.12, 1.5, 4.4], [BX + 0.06, 1.35, 0], 40, 0, ss)],
  L: [C(1015, [0.3, 1.5, 5.0], [0.0, 1.35, 2.7], 42, 0), C(1128, [-0.2, 1.48, 4.55], [0, 1.35, 2.7], 42, -1, ss)],
  M: [C(1129, [-0.2, 1.95, 1.9], [0.1, 0.95, 6.6], 46, 0), C(1174, [-0.1, 2.1, 1.35], [0.05, 0.95, 6.6], 46, 1, ss)],
  N: [C(1175, [3.4, 3.6, 10.2], [0, 1.2, 0], 46, 0), C(1243, [1.6, 2.4, 8.2], [0, 1.2, 1], 44, 0, ss)],
  O: [C(1244, [0.1, 1.5, 5.15], [0.1, 1.35, 2.6], 41, 0), C(1340, [-0.15, 1.5, 4.75], [0.15, 1.38, 2.6], 41, 1, ss), C(1362, [-0.3, 1.52, 4.6], [0.28, 1.36, 2.2], 40, 3, ss), C(1402, [-0.32, 1.5, 4.4], [0.3, 1.34, 2.2], 39, 4)],
};
export const camAt = (f) => {
  const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  if (s.id === "E") { const th = theta(f), p = ring(th), t = (f - 446) / 74, c = ring(th + 0.12 - 0.1 * t, R0 + 2.0 - 0.25 * t); return camFromKeys([C(446, [c[0], 0.5 + 0.08 * t, c[2]], [p[0], 0.36 + 0.05 * t, p[2]], 40, 2)], f, { kicks }); }
  return camFromKeys(CAMS[s.id], f, { kicks });
};
const DOF = { A: [[0, 2.5, 9]], B: [[50, 2.3, 9], [136, 1.8, 10]], C: [[190, 2.1, 9], [249, 1.4, 11]], D: [[306, 2.4, 9], [396, 1.6, 10]], E: [[446, 2.0, 11]], F: [[521, 0, 0]], G: [[646, 0, 0]], H: [[759, 4.0, 5], [828, 2.9, 7]], I: [[829, 2.2, 9]],
  K: [[945, 0, 0]], L: [[1015, 2.2, 9]], M: [[1129, 4, 2]], N: [[1175, 0, 0]], O: [[1244, 2.4, 10], [1334, 2.1, 10], [1362, 3.6, 8], [1402, 3.5, 8]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)], t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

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
const villagers = (out, f, frozen = false, skip = "") => {
  const g = frozen ? 1175 : f;
  if (!skip.includes("3")) { const p = [-3.9, 0, -2.3]; out.push(person("v3", K.V3, p, { seed: 8, expr: "smile", blink: frozen ? 0 : blinkAt(f, 8), armR: "raise", tilt: br(g, 8), headTilt: frozen ? 0 : 4 * Math.sin(f * 0.12) })); tagAt(out, "3", "VILLAGER 3", p, g); }
  if (!skip.includes("5")) { const p = [3.7, 0, -1.9]; out.push(person("v5", K.V5, p, { seed: 11, expr: "smile", blink: frozen ? 0 : blinkAt(f, 11), tilt: frozen ? 0 : 3 * Math.sin(f * 0.1) })); tagAt(out, "5", "VILLAGER 5", p, g); }
};
const say = (f, f0, end) => f >= f0 && f < end; // sentence on screen
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { villagers(out, f); const j = 0.5 * Math.sin(f * 1.9); out.push(you(f, [0.012 * j, 0.03, R0], { expr: "shock", armL: "whisper", armR: "whisper", tilt: 2 * j, headTilt: 4 * Math.sin(f * 0.5), blink: 0 })); }
  if (s === "B") { villagers(out, f); const t = f >= 134 && f < 174; out.push(you(f, U, { expr: f < 78 ? "nervous" : f < 134 ? "shock" : t ? "grin" : "shock", armR: f < 134 ? "whisper" : t ? "raise" : "face", armL: f >= 174 ? "face" : undefined, look: f < 78 ? 0.5 * Math.sin(f * 0.3) : 0, headTilt: t ? 5 * Math.sin((f - 134) * 0.35) : 0 })); }
  if (s === "C") { villagers(out, f); const t = f >= 246 && f < 284, w = f < 246; out.push(you(f, [0, 0.03 + (w ? 0.04 * Math.abs(Math.sin(f * 0.25)) : 0), R0], { expr: w ? (f < 222 ? "stern" : "shock") : t ? "grin" : "pained", armL: w ? "raise" : undefined, armR: w ? "up" : t ? "raise" : "face", tilt: w ? 3 * Math.sin(f * 0.6) : 0, headTilt: t ? 5 * Math.sin((f - 246) * 0.35) : -4 })); }
  if (s === "D") { villagers(out, f); const up = f >= 322; out.push(you(f, U, { expr: up ? (f < 391 ? "shock" : "nervous") : "neutral", headTilt: up ? 5 * Math.sin(f * 0.09) : 0, look: up ? 0.5 * Math.sin(f * 0.12) : 0, armR: f > 340 && f < 391 ? "up" : undefined }));
    if (f >= 322) { const k = back(clamp((f - 322) / 10), 2.2), y = 1.97 + 0.11 * Math.min(1, k); out.push(fx("tagY", "VILLAGER 7", K.tag("VILLAGER 7"), [0, y + 0.02 * Math.sin(f * 0.1), R0 + 0.12], 0.2 * Math.max(0.05, k), 640, 150, { k: 1.8, roll: 0.35 * Math.exp(-(f - 322) / 14) * Math.sin((f - 322) * 0.5) })); } }
  if (s === "E" || s === "F" || s === "G") {
    const th = theta(f), p = ring(th); p[1] = 0.06;
    out.push(you(f, p, { mode: "stroll", phase: (th * 2.1) % 1, expr: s === "F" && f > 582 ? "dazed" : "nervous", armL: s === "F" ? "out" : undefined, armR: s === "F" ? "out" : undefined, tilt: s === "F" ? 5 * Math.sin(f * 0.3) : 0 }));
    if (s !== "E") { tagAt(out, "Y", "VILLAGER 7", p, f, s === "G" ? 1.6 : 1.5); villagers(out, f); }
    if (s === "F") for (let i = 1; i < 6; i++) { const ff = f - i * 4, t = i * 4 / 22; if (ff > 521 && t < 1) { const d = ring(theta(ff)); out.push(fx("du" + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [d[0], 0.05, d[2]], 0.5 + 0.4 * t, 300, 300)); } }
    if (s === "E") for (let i = 0; i < 3; i++) { const t = ((f + i * 8) % 24) / 24, d = ring(th - 0.1 - 0.12 * t); out.push(fx("du" + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [d[0], 0.04, d[2] - 0.1], 0.22 + 0.2 * t, 300, 300)); }
  }
  if (s === "H") {
    villagers(out, f, false, "35"); const t = ramp(f, 759, 812, easeOut), p = [lerp(3.3, 0.75, t), 0.03, lerp(-4.2, 1.75, t)], run = f < 812;
    out.push(player(f, [p[0], 0.03 + (run ? 0.09 * Math.abs(Math.sin(f * 0.42)) : 0), p[2]], { mode: run ? "march" : "stand", phase: (f * 0.067) % 1, expr: "grin", armR: run ? undefined : "hip" })); arrowAt(out, f, p);
    out.push(you(f, [-0.42, 0.03, 2.75], { expr: f < 785 ? "neutral" : "relief", look: 0.5, armR: f > 790 ? "up" : undefined }));
  }
  if (s === "I") {
    const t = f >= 895 && f < 929, p = [0.62, 0.03, 1.7];
    out.push(you(f, [-0.3, 0.03, R0], { expr: f < 895 ? (f < 862 ? "nervous" : "pained") : t ? "grin" : "pained", look: t ? 0 : 0.5, armL: f < 895 ? "hold" : undefined, armR: f < 895 ? "hold" : t ? "raise" : "face", tilt: f < 895 ? 3 * Math.sin(f * 0.35) : 0, headTilt: t ? 5 * Math.sin((f - 895) * 0.35) : -4 }));
    out.push(player(f, p, { expr: f < 905 ? "neutral" : "stern", look: -0.5, armR: "hip", headTilt: f > 905 ? 6 : 0 })); arrowAt(out, f, p); villagers(out, f, false, "5");
  }
  if (s === "K") {
    const a = ramp(f, 950, 972, ss), pr = ramp(f, 974, 982, easeIn), back_ = ramp(f, 992, 1008, easeIn), tx = BX + 0.5 + 0.75 * (1 - a) + 0.9 * back_, ty = 1.17 - 0.8 * (1 - a) - 0.6 * back_, tz = 0.75 - 0.36 * pr + 0.3 * back_;
    out.push(fx("ptr", "ptr", K.pointer(), [tx + 0.372 * 1.15, ty - 0.786 * 1.15, tz], 1.15, 700, 700, { rotY: 0, k: 1.4 }));
  }
  if (s === "L") { villagers(out, f); const sh = f > 1030 && f < 1090, p = [1.15, 0.03, -0.6];
    out.push(you(f, U, { expr: f < 1030 ? "nervous" : f < 1092 ? "smile" : "grin", armL: sh ? "out" : undefined, armR: sh ? "out" : f >= 1092 ? "raise" : undefined, headTilt: 5 * Math.sin((f - 1030) * 0.11) })); }
  if (s === "M") { const w = Math.max(0, f - 1131) / 43, p = [0.15, 0.03, lerp(3.9, 9.2, easeOut(w))];
    out.push(player(f, [p[0], 0.03 + 0.09 * Math.abs(Math.sin(f * 0.42)), p[2]], { mode: "march", phase: (f * 0.067) % 1, expr: "neutral", blink: 0, after: K.fromBehind })); arrowAt(out, f, p);
    for (let i = 0; i < 3; i++) { const t = ((f + i * 6) % 18) / 18; out.push(fx("du" + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [p[0] + 0.2 * (i - 1), 0.04, p[2] - 0.5 - 0.6 * t], 0.4 + 0.3 * t, 300, 300)); } }
  if (s === "N") { villagers(out, f, true); out.push(you(f, U, { expr: "nervous", look: 0.75 * Math.sin((f - 1175) * 0.09) })); tagAt(out, "Y", "VILLAGER 7", U, f);
    for (let i = 0; i < 5; i++) { const t = ((f - 1175) / 68 + i * 0.2) % 1; out.push(fx("lf" + i, "lf" + i, K.leaf(i), [3.4 - i * 1.3 - 1.8 * t, 3.2 - 3 * t, 3.4 + (i % 3) * 0.8], 0.16, 100, 100, { roll: 4 * t + i })); } }
  if (s === "O") {
    const back1 = f >= 1251, in_ = ramp(f, 1256, 1288, easeOut);
    out.push(you(f, [-0.22, 0.03, R0], { expr: f < 1262 ? "neutral" : f < 1300 ? "nervous" : f < 1363 ? "shock" : "relief_open", look: back1 ? 0.75 : 0, headTilt: f >= 1300 ? 3 * Math.sin(f * 0.3) : 0, tilt: f >= 1300 && f < 1340 ? 1.2 * Math.sin(f * 1.6) : br(f, 3) }));
    if (f >= 1256) out.push(person("pip", K.PIP, [lerp(2.1, 0.66, in_), 0.03, 1.35], { seed: 14, expr: f < 1363 ? "neutral" : "smile", look: -0.5, armL: f >= 1290 ? "whisper" : undefined, tilt: 3 * Math.sin(f * 0.07), blink: blinkAt(f, 14), tint: "#4a3a6a" }));
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const box = (a, b, o) => { if (f >= a && f < b) out.push({ draw: K.dlg({ ...o, n: Math.floor((f - a) * 1.1) + 1, s: f > b - 5 ? (b - f) / 5 : Math.max(0.1, back(clamp((f - a + 2) / 7), 2.2)) }) }); };
  if (f < 50) out.push({ text: "YOU CAN'T\nSCREAM", y: 290, size: 170, color: "#ffe066", alpha: f < 45 ? 1 : (50 - f) / 5 });
  const N = { name: "VILLAGER 7", text: "Nice weather today." };
  box(134, 187, N); box(246, 304, N); box(895, 945, N);
  put(62, 126, "ONLY ONE\nSENTENCE", { size: 135 });
  if (f >= 532 && f < 644) out.push({ text: "LAP " + (f < 582 ? 1 : Math.min(99, 2 + Math.floor(Math.pow((f - 582) / 5.2, 1.9)))), y: 260, size: 170, color: "#ffe066", alpha: fade(532, 644) });
  put(720, 757, "YOU'RE IN\nTHE GAME", { size: 160 });
  put(770, 826, "A REAL PLAYER!", { size: 118, y: 230 });
  put(1024, 1128, "YOUR ONE\nSENTENCE?", { size: 150 });
  if (f >= 1034 && f < 1128) box(1034, 1128, { name: "YOU", text: "", caret: f % 20 < 12, skip: false });
  put(1095, 1128, "COMMENT IT", { y: 500, size: 96, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(1292, 1356, "PART 2\nTOMORROW", { size: 150 });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  if (f >= 1363) out.push({ draw: K.dlg({ name: "???", text: "You're awake too?", night: true, skip: false, n: Math.floor((f - 1363) * 0.9) + 1, s: Math.max(0.1, back(clamp((f - 1361) / 7), 2.2)) }) });
  return out;
};
