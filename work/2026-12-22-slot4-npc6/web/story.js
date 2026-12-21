// NPC (Part 6, FINALE) — 1292 frames (43.1 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, back, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { RX, BX } from "./world.js";
export const FRAMES = 1292;
const S = (id, a, b, light = "npcdusk", set = "v", sunAt = [0, 0, 3], shadowR = 10) => ({ id, a, b, light, set, sunAt, shadowR });
const RM = [RX + 0.8, 0, -1.6];
export const SHOTS = [S("A", 0, 59, "day", "b", [BX, 1, 0], 6), S("A2", 60, 122, "npcdusk", "v", [-0.5, 0, 3.6], 8), S("B", 123, 236, "npcdusk", "v", [0, 0, 1], 14), S("C", 237, 312, "npcdusk", "v", [1.6, 0, 3.6], 8),
  S("D", 313, 402, "npcdusk", "v", [0, 0, 3.6], 9), S("E1", 403, 461), S("E2", 462, 514, "npcdusk", "v", [-0.5, 0, 3.6], 8), S("F", 515, 588), S("F2", 589, 646), S("G", 647, 775), S("H", 776, 838, "day", "v", [0, 0, 3.6], 10),
  S("I", 839, 936, "candle", "r", RM, 6), S("J", 937, 1036, "candle", "r", RM, 6), S("K", 1037, 1186, "candle", "r", RM, 6), S("M", 1187, 1236, "candle", "r", RM, 6), S("N", 1237, 1291, "candle", "r", RM, 6)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 122.5, 0.4), fl(f, 776, 0.7), f >= 822 && f < 839 ? clamp((f - 822) / 14) : 0, f >= 839 && f < 849 ? 1 - (f - 839) / 10 : 0);
const KICKS = [{ f: 60, a: 0.3 }, { f: 720, a: 0.3 }];
export const worldAt = (f) => ({ paper: 1, paperR: 0, strip: 1, tile: false, world: 0, tileGone: () => 0, rain: 0, press: 0, scr: f >= 1142 ? 1 : 0 });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const PL2 = [-0.5, 0.03, 3.55], PIPP = [1.6, 0.03, 3.6], PLT = [-0.55, 0.03, 5.0], UT = [0.25, 0.03, 3.1], U = [0, 0.03, 2.75];
const SEAT = [RX + 1.6, 0.5, -1.75];
const r3 = (x, y, z) => [RX + x, y, z];
const CAMS = {
  A: [C(0, [BX + 0.3, 1.9, 5.6], [BX + 0.14, 1.72, 0], 40, 3), C(59, [BX + 0.25, 1.7, 4.9], [BX + 0.16, 1.68, 0], 40, 0, ss)],
  A2: [C(60, [-0.58, 1.8, 6.0], [-0.5, 1.6, 3.55], 38, 0), C(122, [-0.56, 1.9, 5.8], [-0.5, 1.62, 3.55], 38, 2, ss)],
  B: [C(123, [0.5, 0.7, 7.6], [0, 4.2, -4], 52, 0), C(236, [0.4, 0.75, 6.9], [0, 4.6, -4], 52, -2, ss)],
  C: [C(237, [1.85, 1.5, 5.9], [1.6, 1.45, 3.6], 40, 0), C(312, [1.8, 1.5, 5.4], [1.6, 1.48, 3.6], 40, -2, ss)],
  D: [C(313, [-0.1, 1.9, 8.2], [0, 1.35, 3.0], 40, 0), C(402, [0.15, 1.85, 7.5], [0.05, 1.45, 3.0], 40, 0, ss)],
  E1: [C(403, [0.12, 1.55, 5.0], [0, 1.22, 2.7], 39, 0), C(461, [0.05, 1.55, 4.75], [0, 1.24, 2.7], 39, 1, ss)],
  E2: [C(462, [-0.62, 1.7, 6.0], [-0.5, 1.3, 3.55], 39, 0), C(514, [-0.58, 1.72, 5.75], [-0.5, 1.32, 3.55], 39, -1, ss)],
  F: [C(515, [0.9, 1.9, 6.9], [0, 1.2, 2.7], 40, 0), C(588, [-0.9, 2.0, 6.9], [0, 1.2, 2.7], 40, 0, ss)],
  F2: [C(589, [-0.58, 1.8, 6.1], [-0.5, 1.62, 3.55], 38, 0), C(646, [-0.55, 1.9, 5.75], [-0.5, 1.64, 3.55], 38, 2, ss)],
  G: [C(647, [0.12, 1.6, 5.1], [0, 1.25, 2.7], 39, 0), C(712, [0.08, 1.58, 4.85], [0, 1.25, 2.7], 39, 0, ss), C(775, [0.05, 1.58, 4.6], [0, 1.27, 2.7], 38, -3, ss)],
  H: [C(776, [0.05, 1.7, 5.4], [0, 1.2, 2.7], 40, 0), C(838, [0.05, 1.62, 4.85], [0, 1.22, 2.7], 39, 0, ss)],
  I: [C(839, r3(1.2, 1.55, 0.7), r3(1.58, 1.4, -1.75), 40, 3), C(896, r3(1.25, 1.6, 0.6), r3(1.58, 1.42, -1.75), 39, 0, ss), C(936, r3(1.3, 1.62, 0.4), r3(1.58, 1.44, -1.75), 38, -1, ss)],
  J: [C(937, r3(1.5, 1.6, 0.0), r3(1.6, 1.32, -2.8), 40, 2), C(968, r3(1.55, 1.52, -0.55), r3(1.6, 1.32, -2.8), 40, 0, ss), C(1036, r3(1.52, 1.45, -1.1), r3(1.5, 1.32, -2.8), 40, 0, ss)],
  K: [C(1037, r3(1.5, 1.44, -1.25), r3(1.46, 1.32, -2.8), 40, 0), C(1110, r3(1.46, 1.4, -1.75), r3(1.43, 1.34, -2.8), 40, 0, ss), C(1138, r3(1.46, 1.4, -1.75), r3(1.43, 1.34, -2.8), 40, 0, ss), C(1152, r3(1.59, 1.42, -0.25), r3(1.6, 1.3, -2.8), 40, 0, easeOut), C(1186, r3(1.6, 1.42, -0.32), r3(1.6, 1.3, -2.8), 40, 0, ss)],
  M: [C(1187, r3(1.25, 1.6, 0.35), r3(1.58, 1.42, -1.75), 38, 0), C(1236, r3(1.3, 1.62, 0.2), r3(1.58, 1.44, -1.75), 38, 2, ss)],
  N: [C(1237, r3(1.6, 1.45, -0.2), r3(1.6, 1.42, -2.8), 40, 0), C(1291, r3(1.6, 1.44, -0.32), r3(1.6, 1.42, -2.8), 40, 0, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A2: [[60, 2.2, 12]], C: [[237, 2.1, 11]], D: [[313, 4.6, 6]], E1: [[403, 2.1, 11]], E2: [[462, 2.3, 11]], F: [[515, 4.2, 6]], F2: [[589, 2.2, 12]], G: [[647, 2.1, 11]], H: [[776, 2.4, 9]], I: [[839, 2.3, 11]], M: [[1187, 2.0, 12]] };
export const dofAt = (f) => { const k = (DOF[shotAt(f).id] || [[0, 0, 0]])[0]; return { focus: k[1], cInf: k[2] }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, { ...opts, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person(o.after ? "yb" : "you", o.after ? K.YOU_BACK : K.YOU, pos, { seed: 3, blink: o.after ? 0 : blinkAt(f, 3), tilt: br(f, 3), ...o });
// the swapped player in your room: looks exactly like you (your face)
const him = (f, pos, o = {}) => person(o.after ? "hb" : "him", o.after ? K.YOU_BACK : K.YOU, pos, { seed: 9, blink: o.after ? 0 : blinkAt(f, 9), tilt: br(f, 9), ...o });
const player = (f, pos, o = {}) => person("pl", K.PLAYER, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), ...o });
const tagAt = (out, id, text, pos, f, s = 1, pop = 1) => out.push(fx("tag" + id, text, K.tag(text), [pos[0], pos[1] + 2.06 + 0.025 * Math.sin(f * 0.1), pos[2]], 0.25 * s * pop, 640, 150, { k: 1.3 }));
const arrowAt = (out, f, pos) => out.push(fx("arr", "arr", K.arrow(), [pos[0], pos[1] + 2.12 + 0.07 * Math.sin(f * 0.22), pos[2]], 0.42, 200, 220));
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => "#" + hx(a).map((v, i) => Math.round(lerp(v, hx(b)[i], t)).toString(16).padStart(2, "0")).join("");
const pipGrey = (t) => ({ ...K.PIP, jacket: mix("#f97316", "#9a9aa2", t), buttons: mix("#ad510f", "#6a6a72", t), pants: mix("#5a4636", "#6a6a70", t), skin: mix("#c98e62", "#b4b0ac", t * 0.7) });
const pip = (f, pos, g, o = {}) => person("pip" + q(g, 0.1).toFixed(1), pipGrey(q(g, 0.1)), pos, { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), ...o });
const bob = (f, a = 0.09) => a * Math.abs(Math.sin(f * 0.42));

// Pip inside the monitor: a small card standing on the screen's grass
const scrPip = (f, o = {}) => person("spip", K.PIP, [RX + 1.42, 1.085, -2.79], { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), h: 0.36, k: 1.5, blob: false, ground: 0, ...o });
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { const t = easeOut(clamp(f / 26)), away = f > 44 ? ss((f - 44) / 14) : 0, z = lerp(1.5, 0.95, t) + 0.35 * away, tr = 0.012 * Math.sin(f * 0.9);
    out.push(fx("ptr", "ptr", K.pointer(), [BX + 0.5 + 0.372 * 1.15 + tr + 0.25 * away, 1.17 - 0.786 * 1.15 + lerp(0.12, 0.04, t) - 0.12 * away, z], 1.15, 700, 700, { rotY: 0, k: 1.4 })); }
  if (s === "A2") { out.push(player(f, PL2, { expr: f < 78 ? "neutral" : "nervous", look: 0, headTilt: 2 * Math.sin(f * 0.05), armR: f < 80 ? "raise" : undefined })); }
  if (s === "B") out.push(you(f, [0.6, 0.03, 4.2], { after: K.youBehind }));
  if (s === "C") { const g = 0.7 + 0.2 * clamp((f - 237) / 60), jit = f % 9 < 2; out.push(pip(f, [PIPP[0] + (jit ? 0.02 : 0), PIPP[1], PIPP[2]], g, { expr: f < 268 ? "nervous" : "dazed", armL: "hold", armR: "hold", look: -0.5, headTilt: -4 }));
    out.push(fx("loaf", "loaf", K.loaf(), [PIPP[0] + 0.02, 0.98, PIPP[2] + 0.12], 0.28, 300, 200)); }
  if (s === "D") { const t = ss((f - 316) / 62), w = f > 318 && f < 376, p = [0.35 + (UT[0] - 0.35) * t, 0.03 + (w ? bob(f, 0.05) : 0), 0.9 + (UT[2] - 0.9) * t]; if (t < 0.05) p[2] = 0.9;
    out.push(you(f, p, { mode: w ? "stroll" : "stand", phase: (f * 0.06) % 1, expr: "stern", look: -0.3 })); tagAt(out, "Y", "VILLAGER 7", p, f, 1);
    out.push(player(f, PLT, { after: K.fromBehind, blink: 0 })); }
  if (s === "E1") { out.push(you(f, U, { expr: f < 416 ? "nervous" : "smile", look: -0.2, headTilt: 3 })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9); }
  if (s === "E2") { out.push(player(f, PL2, { expr: "neutral", look: 0.3, headTilt: 5, armL: "hold", armR: "hold" })); tagAt(out, "P", "@YOU", PL2, f, 0.55); }
  if (s === "F") { out.push(you(f, U, { expr: f % 26 < 13 ? "smile" : "neutral", look: -0.2, armR: "out" })); }
  if (s === "F2") { out.push(player(f, PL2, { expr: f < 615 ? "neutral" : "smile", look: 0.3, headTilt: -3, armL: "hold", armR: "face" })); }
  if (s === "G") { out.push(you(f, U, { expr: f < 676 ? "nervous" : f < 720 ? "neutral" : "shock", look: -0.2, headTilt: f < 720 ? 3 : -2, blink: f > 720 ? 0 : blinkAt(f, 3), armR: f > 728 ? "face" : undefined })); tagAt(out, "Y", f > 716 && f % 10 < 4 ? "V1LL4G?R" : "VILLAGER 7", U, f, 0.9); }
  if (s === "H") { out.push(you(f, U, { expr: "smile_closed", headTilt: 4, armR: "raise" })); }
  if (s === "I") out.push(you(f, SEAT, { mode: "sit", h: 2.1, blob: false, expr: f < 858 ? "dazed" : f < 896 ? "shock" : "relief_open", look: 0.15, headTilt: f < 858 ? -7 : 2, armL: f > 892 ? "face" : undefined, armR: f > 892 ? "face" : undefined }));
  if (s === "J") out.push(scrPip(f, { expr: "laugh", look: 0.8, armL: f % 24 < 12 ? "up" : "raise", armR: f % 24 < 12 ? "raise" : "up" }));
  if (s === "K") { const tr = f >= 1064; out.push(scrPip(f, { expr: f < 1064 ? "smile" : f < 1142 ? "neutral" : "grin", look: tr ? 0 : 0.8, headTilt: tr ? -4 : 0, blink: f >= 1064 && f < 1142 ? 0 : f > 1170 && f < 1176 ? 1 : 0, armR: f >= 1142 ? "raise" : undefined })); }
  if (s === "M") out.push(you(f, SEAT, { mode: "sit", h: 2.1, blob: false, expr: "smile", look: 0.15, headTilt: 3 + 2 * Math.sin(f * 0.06) }));
  if (s === "N") out.push(scrPip(f, { expr: f < 1262 ? "nervous" : "laugh", look: f < 1262 ? 0.6 : 0, armR: f >= 1262 ? "up" : undefined }));
  if (f >= 1142 && (s === "K" || s === "N")) { const a = f < 1237 ? ss((f - 1150) / 26) : 1 - ss((f - 1250) / 20); out.push(fx("cur", "cur", K.cursor(), [RX + lerp(1.80, 1.93, a), lerp(1.40, 0.985, a) - 0.02, -2.765], 0.12, 120, 170)); }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 59) out.push({ text: "WILL HE\nSKIP YOU?", y: 290, size: 150, color: "#ffe066", alpha: 1 });
  put(63, 122, "HE DIDN'T.", { size: 160 });
  if (f >= 126 && f < 236) { const sec = 120 - Math.floor((f - 126) / 30), pop = Math.max(0.2, back(clamp((f - 124) / 8), 2.4));
    out.push({ text: "UPDATE IN\n" + Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"), y: 310, size: 150, color: "#ff5a5a", box: "rgba(20,12,30,0.8)", alpha: 1, scale: pop }); }
  const typ = (a, b, t0, name, text, spd = 0.7, o = {}) => { if (f >= a && f < b) { const n = f < t0 ? 0 : Math.floor((f - t0) * spd) + 1; out.push({ draw: K.dlg({ name, text, n, caret: n < text.length && f % 20 < 12, night: false, y: 1530, s: f > b - 5 ? Math.max(0.1, (b - f) / 5) : Math.max(0.1, back(clamp((f - a + 2) / 7), 2.2)), ...o }) }); } };
  typ(148, 236, 152, "@YOU", "someone has to\nlisten to the end.", 0.6, { skip: false, night: true, y: 1620 });
  put(246, 312, "PIP?!", { size: 170 });
  put(330, 402, "NO MORE CIRCLES", { size: 120, y: 190 });
  typ(408, 461, 416, "VILLAGER 7", "Nice weather today.", 0.75);
  typ(464, 514, 473, "VILLAGER 7", "Nice weather today.", 0.75);
  if (f >= 517 && f < 588) { for (let i = 0; i < 9; i++) { const a = 519 + i * 7; if (f >= a) out.push({ draw: K.dlg({ name: "VILLAGER 7", text: "Nice weather today.", s: 0.56 * Math.max(0.1, back(clamp((f - a) / 6), 2.2)), y: 1120 + i * 78, skip: true }) }); }
    out.push({ text: "BOX " + Math.min(412, 3 + Math.floor(Math.pow((f - 517) / 3.2, 1.95))), y: 270, size: 170, color: "#ffe066", alpha: fade(517, 588) }); }
  if (f >= 591 && f < 646) out.push({ text: "WOULD YOU\nKEEP READING?", y: 290, size: 130, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(591, 646), scale: pp(591) });
  put(676, 716, "LAST BOX", { size: 160 });
  if (f >= 652 && f < 775) { const base = "Nice weather today.", sc = "?#%&@!*+=$", t = f < 712 ? base : [...base].map((c, i) => c === " " ? " " : (i * 7 + f * 3) % 19 < (f - 712) * 0.6 ? sc[(i * 5 + (f >> 1)) % 10] : c).join(""); typ(652, 775, 654, "VILLAGER 7", t, f < 712 ? 0.7 : 99); }
  typ(778, 834, 784, "YOU", "Thank you\nfor listening.", 0.8, { skip: false });
  put(853, 893, "YOU'RE BACK.", { size: 150 });
  put(897, 936, "YOUR FACE!", { size: 160 });
  put(972, 1036, "PIP'S BACK!", { size: 150 });
  put(1066, 1112, "SHE SEES\nYOU.", { size: 150, y: 290 });
  put(1190, 1236, "THE END", { size: 170, color: "#ffffff" });
  if (f >= END) out.push({ text: "FOLLOW FOR\nTHE NEXT SERIES", y: 290, size: 125, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
