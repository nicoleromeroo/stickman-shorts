// NPC (Part 4) — 1444 frames (48.1 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { R0 } from "./world.js";
export const FRAMES = 1444;
const S = (id, a, b, light = "npcrain", set = "v", sunAt = [0, 0, 1], shadowR = 13) => ({ id, a, b, light, set, sunAt, shadowR });
export const SHOTS = [S("A", 0, 116, "npcrain", "v", [0, 0, 3], 10), S("B", 117, 300, "npcrain", "v", [-0.7, 0, 4], 8), S("C", 301, 430, "npcrain", "v", [0, 0, 3], 8),
  S("D", 431, 530, "npcrain", "v", [0.5, 0, 2.5], 10), S("E", 531, 599, "npcrain", "v", [1.6, 0, 3.6], 8), S("F", 600, 732, "npcrain", "v", [0, 0, 0.5], 16),
  S("G", 733, 814, "npcrain", "v", [0, 0, -1.5], 12), S("H", 815, 921, "npcrain", "v", [-0.7, 0, 4], 8), S("I", 922, 1010, "npcrain", "v", [0, 0, 0.5], 16),
  S("J", 1011, 1110, "npcrain", "v", [0, 0, 3], 10), S("K1", 1111, 1169, "npcrain", "v", [-0.4, 0, 3.4], 10), S("K2", 1170, 1205, "day", "v", [-0.4, 0, 3.4], 10),
  S("L", 1206, 1330, "day", "v", [-0.6, 0, 3.6], 8), S("M", 1331, 1388, "day", "v", [-0.6, 0, 3.6], 8), S("N", 1389, 1443, "day", "v", [-0.6, 0, 3.6], 8)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 116.5, 0.5), fl(f, 300.5, 0.35), fl(f, 732.5, 0.3), fl(f, 1169.5, 0.6), fl(f, 1398, 0.5));
const KICKS = [{ f: 482, a: 0.25 }, { f: 740, a: 0.35 }, { f: 972, a: 0.3 }, { f: 1398, a: 0.45 }];
export const worldAt = (f) => ({ paper: 1, paperR: 0, strip: 1, tile: false, world: 0, tileGone: () => 0, rain: f < 1170 ? 1 : 0 });
const ring = (th, r = R0) => [r * Math.sin(th), 0.03, r * Math.cos(th)];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const U = [0, 0.03, R0], PL = [-0.72, 0.03, 4.05], PL2 = [-0.5, 0.03, 3.55], PIPP = [1.6, 0.03, 3.6];
const OVER = (a, b) => [C(a, [-1.05, 1.75, 6.5], [0.05, 1.42, 2.7], 40, 0), C(b, [-0.95, 1.72, 6.05], [0.05, 1.42, 2.7], 40, 1, ss)];
const CAMS = {
  A: [C(0, [0.7, 1.9, 8.6], [0.15, 1.3, 2.6], 42, 2), C(116, [0.6, 1.85, 8.0], [0.1, 1.32, 2.6], 41, 0, ss)],
  B: [C(117, [-0.95, 1.45, 1.9], [-0.72, 1.5, 4.05], 40, 0), C(300, [-0.88, 1.5, 2.45], [-0.72, 1.53, 4.05], 37, 2, ss)],
  C: [C(301, [0.12, 1.55, 4.75], [0, 1.5, 2.7], 39, 0), C(430, [0.05, 1.55, 4.2], [0, 1.52, 2.7], 38, -2, ss)],
  D: [C(431, [3.0, 1.5, 7.2], [0.1, 1.25, 2.7], 40, 0), C(530, [2.7, 1.5, 6.7], [0.05, 1.25, 2.7], 40, 0, ss)],
  E: [C(531, [1.85, 1.5, 5.6], [1.6, 1.48, 3.6], 40, 0), C(560, [1.8, 1.5, 5.25], [1.6, 1.5, 3.6], 40, 3, easeOut), C(599, [1.78, 1.5, 5.15], [1.6, 1.5, 3.6], 40, 2)],
  F: [C(600, [0.3, 6.0, 11.5], [-0.3, 0.6, 0.8], 46, 0), C(732, [-0.4, 5.6, 11.0], [-0.5, 0.6, 0.8], 46, 0, ss)],
  G: [C(733, [0, 1.9, 6.9], [0, 1.45, -1.2], 46, 0), C(814, [0, 1.85, 6.3], [0, 1.45, -1.2], 45, -2, ss)],
  H: [C(815, [-0.95, 1.45, 1.95], [-0.72, 1.5, 4.05], 40, 0), C(921, [-0.9, 1.5, 2.35], [-0.72, 1.52, 4.05], 38, -2, ss)],
  I: [C(922, [0.4, 10.0, 8.2], [0, 0, 0.6], 46, 0), C(970, [0.3, 9.6, 7.9], [0, 0, 0.6], 46, 0, ss), C(1010, [0.1, 9.0, 7.4], [0, 0, 0.6], 46, 3, easeOut)],
  J: OVER(1011, 1110),
  K1: [C(1111, [-5.2, 1.6, 4.4], [-0.3, 1.35, 3.3], 40, 0), C(1169, [-4.9, 1.6, 4.3], [-0.3, 1.38, 3.3], 40, 0, ss)],
  K2: [C(1170, [-4.9, 1.6, 4.3], [-0.3, 1.38, 3.3], 40, 0), C(1205, [-4.75, 1.62, 4.25], [-0.3, 1.4, 3.3], 40, 0, ss)],
  L: [C(1206, [-0.6, 1.75, 6.8], [-0.5, 1.85, 3.55], 38, 0), C(1330, [-0.58, 1.8, 6.5], [-0.5, 1.88, 3.55], 38, -2, ss)],
  M: [C(1331, [-0.58, 1.8, 6.5], [-0.5, 1.88, 3.55], 38, -2), C(1388, [-0.56, 1.9, 6.2], [-0.5, 1.95, 3.55], 38, 3, ss)],
  N: [C(1389, [-0.56, 1.9, 6.2], [-0.5, 1.95, 3.55], 38, 3), C(1443, [-0.55, 1.95, 6.05], [-0.5, 1.97, 3.55], 38, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [[0, 5.8, 7]], B: [[117, 2.15, 11]], C: [[301, 1.9, 11]], D: [[431, 4.0, 6]], E: [[531, 2.0, 11]], H: [[815, 2.15, 11]], J: [[1011, 4.0, 6]], K1: [[1111, 5.0, 4]], K2: [[1170, 5.0, 4]], L: [[1206, 3.25, 10]], M: [[1331, 2.95, 12]], N: [[1389, 2.7, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [[0, 0, 0]]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)], t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, { ...opts, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person(o.after ? "yb" : "you", o.after ? K.YOU_BACK : K.YOU, pos, { seed: 3, blink: o.after ? 0 : blinkAt(f, 3), tilt: br(f, 3), ...o });
const player = (f, pos, o = {}) => person(o.after ? "plb" : "pl", o.after ? K.PLAYER_BACK : K.PLAYER, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), ...o });
const tagAt = (out, id, text, pos, f, s = 1) => out.push(fx("tag" + id, text, K.tag(text), [pos[0], pos[1] + 2.06 + 0.025 * Math.sin(f * 0.1), pos[2]], 0.25 * s, 640, 150, { k: 1.3 }));
const arrowAt = (out, f, pos) => out.push(fx("arr", "arr", K.arrow(), [pos[0], pos[1] + 2.12 + 0.07 * Math.sin(f * 0.22), pos[2]], 0.42, 200, 220));
const pip = (f, pos, o = {}) => person("pip", K.PIP, pos, { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), ...o });
const bob = (f, a = 0.09) => a * Math.abs(Math.sin(f * 0.42));
const dust = (out, f, x, y, z, n = "du") => { for (let i = 0; i < 3; i++) { const t = ((f + i * 6) % 18) / 18; out.push(fx(n + i, "du" + q(t, 0.1), K.puff(q(t, 0.1)), [x + 0.18 * (i - 1), y, z + 0.3 + 0.4 * t], 0.35 + 0.3 * t, 300, 300)); } };
// you walking the ring backwards: angle goes DOWN (normal laps go up), feet phase runs in reverse
const back7 = (out, f, th, speed, o = {}) => { const p = ring(th); out.push(you(f, [p[0], 0.04 + bob(f, 0.04 * speed), p[2]], { mode: "stroll", phase: 1 - ((f * 0.06 * speed) % 1), expr: "stern", ...o })); tagAt(out, "Y", "VILLAGER 7", p, f, 1.2); return p; };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { back7(out, f, 0.3 - 0.004 * f, 1, { expr: "stern", look: -0.4 }); out.push(player(f, PL, { after: K.fromBehind, blink: 0 })); if (f >= 58) arrowAt(out, f, PL); }
  if (s === "B" || s === "H") { const h = s === "H";
    out.push(player(f, PL, { expr: h ? (f < 845 ? "neutral" : f < 905 ? "nervous" : "stern") : (f < 200 ? "dazed" : "nervous"), look: 0.6, headTilt: 3 * Math.sin(f * 0.05), blink: f > 845 && f < 900 ? 0 : blinkAt(f, 6), armL: "hold", armR: "hold" })); arrowAt(out, f, PL); }
  if (s === "C") out.push(you(f, U, { expr: f < 343 ? "nervous" : f < 415 ? "pained" : "stern", look: -0.3 + 0.25 * Math.sin(f * 0.06), headTilt: f < 415 ? -3 : 3, armL: f >= 343 && f < 414 ? "face" : undefined }));
  if (s === "D") { const t = ramp(f, 431, 482, easeOut), th = -0.55 + 0.5 * t, p = ring(th), walking = f < 482;
    out.push(you(f, [p[0], 0.04 + (walking ? bob(f, 0.04) : 0), p[2]], { mode: walking ? "stroll" : "stand", phase: (f * 0.06) % 1, expr: walking ? "neutral" : "stern", look: walking ? 0.3 : -0.2 })); tagAt(out, "Y", "VILLAGER 7", p, f, 1.2);
    if (f >= 482 && f < 500) for (let i = 0; i < 3; i++) { const u = clamp((f - 482) / 18); out.push(fx("st" + i, "st" + q(u, 0.1), K.puff(q(u, 0.1)), [p[0] + 0.25 * (i - 1), 0.1, p[2] + 0.2], 0.3 + 0.2 * u, 300, 300)); } }
  if (s === "E") { const jump = ramp(f, 545, 560, easeOut) * (1 - ramp(f, 560, 578, easeIn)), wob = f >= 545 && f < 585;
    out.push(pip(f, PIPP, { expr: f < 545 ? "neutral" : f < 580 ? "shock" : "dazed", armL: "hold", armR: "hold", look: -0.6, headTilt: wob ? 6 * Math.sin(f * 0.6) : 0 }));
    out.push(fx("loaf", "loaf", K.loaf(), [PIPP[0] + 0.02 + 0.4 * jump, 0.98 + 0.25 * jump, PIPP[2] + 0.12], 0.28, 300, 200, { roll: wob ? 25 * Math.sin(f * 0.4) : 0 })); }
  if (s === "F") { const spin = f >= 612 && f < 626, th = f < 649 ? 0 : -0.012 * (f - 649), p = ring(th);
    if (f < 649) { out.push(you(f, [p[0], 0.04 + (f >= 606 && f < 632 ? 0.18 * Math.sin((f - 606) / 26 * Math.PI) : 0), p[2]], spin ? { after: K.youBehind } : { expr: f < 612 ? "stern" : "grin", look: -0.3 })); tagAt(out, "Y", "VILLAGER 7", p, f, 1.2); }
    else back7(out, f, th, 1, { expr: "grin" });
    out.push(pip(f, [PIPP[0] + 0.4, 0.03, PIPP[2] - 1.2], { expr: "shock", armL: "hold", armR: "hold", look: -0.5 })); }
  if (s === "G") { const pop = (a) => Math.max(0.01, back(clamp((f - a) / 8), 2.4));
    for (const [id, o, p, a, seed] of [["v3", K.V3, [-1.55, 0, -2.3], 738, 8], ["v5", K.V5, [1.55, 0, -2.3], 744, 11]]) {
      out.push(person(id, o, p, { seed, expr: f < a ? "smile" : "shock", blink: f < a ? blinkAt(f, seed) : 0, tilt: f < a ? br(f, seed) : 0, armR: f < a && id === "v3" ? "raise" : undefined }));
      tagAt(out, id, id === "v3" ? "VILLAGER 3" : "VILLAGER 5", p, f);
      if (f >= a) out.push(fx("bang" + id, "bang", K.bang(), [p[0], 2.62 + 0.04 * Math.sin(f * 0.3), p[2]], 0.5 * pop(a), 120, 200));
      if (f >= a && f < a + 14) for (let i = 0; i < 4; i++) { const u = clamp((f - a) / 14), an = i * 1.57 + 0.5; out.push(fx("sp" + id + i, "sp" + q(u, 0.1), K.puff(q(u, 0.1)), [p[0] + 0.6 * u * Math.cos(an), 1.6 + 0.5 * u * Math.sin(an), p[2] + 0.1], 0.22, 300, 300)); } } }
  if (s === "I") { const th = f < 971 ? -0.07 * (f - 922) : -0.07 * 49 - 0.12 * (f - 971), sp = f < 971 ? 2 : 3.2, p = back7(out, f, th, sp, { expr: f < 971 ? "grin" : "laugh" });
    dust(out, f, p[0], 0.1, p[2]); out.push(player(f, PL, { expr: "shock", look: 0.4, blink: 0 })); arrowAt(out, f, PL); }
  if (s === "J") { out.push(you(f, U, { expr: f < 1060 ? "grin" : "smile", look: -0.5, tilt: 1.5 * Math.sin(f * 0.25), armL: "hip", armR: "hip" })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9);
    out.push(player(f, PL, { after: K.fromBehind, blink: 0 })); arrowAt(out, f, PL); }
  if (s === "K1" || s === "K2") { const t = ramp(f, 1112, 1150, ss), p = [lerp(PL[0], PL2[0], t), 0.03 + (t > 0 && t < 1 ? bob(f, 0.05) : 0), lerp(PL[2], PL2[2], t)];
    out.push(player(f, p, { mode: t > 0 && t < 1 ? "stroll" : "stand", phase: (f * 0.06) % 1, expr: s === "K2" ? "dazed" : "stern", look: 0.6 })); arrowAt(out, f, p);
    out.push(you(f, U, { expr: s === "K2" ? "shock" : "nervous", look: -0.6, blink: s === "K2" ? 0 : blinkAt(f, 3) })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9); }
  if (s === "L" || s === "M" || s === "N") {
    out.push(player(f, PL2, { expr: s === "N" ? "smile" : "neutral", look: 0, blink: s === "N" ? 0 : blinkAt(f, 6), headTilt: 2 * Math.sin(f * 0.05) }));
    const dots = ".".repeat(1 + Math.floor(f / 9) % 3), gl = s === "M" && (f % 7 < 2);
    const text = s === "L" ? (f < 1251 ? "" : "LOADING" + dots) : s === "M" ? (gl ? "ERROR" : "????") : f < 1398 ? "????" : "@YOU";
    if (text) { const pop = s === "N" && f >= 1398 ? Math.max(0.3, back(clamp((f - 1398) / 7), 2.6)) : 1;
      out.push(fx("ptag", text, K.tag(text), [PL2[0] + (gl ? 0.03 : 0), PL2[1] + 2.12 + 0.02 * Math.sin(f * 0.1), PL2[2]], 0.2 * pop, 640, 150, { k: 1.3 })); } }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 60) out.push({ text: "WALKING\nBACKWARDS?", y: 290, size: 140, color: "#ffe066", alpha: f < 55 ? 1 : (60 - f) / 5 });
  put(119, 175, "LAST TIME...", { size: 120, y: 230, color: "#ffffff" });
  if (f >= 185 && f < 300) { const n = f < 239 ? 0 : Math.floor((f - 239) * 0.6) + 1; out.push({ draw: K.dlg({ name: "PLAYER", text: "Are you real?", n, caret: n < 13 && f % 20 < 12, night: true, skip: false, s: f > 295 ? Math.max(0.1, (300 - f) / 5) : Math.max(0.1, back(clamp((f - 183) / 7), 2.2)) }) }); }
  put(303, 342, "CAN'T ANSWER", { size: 140 });
  if (f >= 343 && f < 418) out.push({ draw: K.dlg({ name: "VILLAGER 7", text: "Nice weather today.", s: f > 413 ? (418 - f) / 5 : Math.max(0.1, back(clamp((f - 341) / 7), 2.2)) }) });
  put(482, 529, "STOP.", { size: 190 });
  put(655, 731, "BACKWARDS!", { size: 150 });
  put(740, 813, "NEVER\nBEEN DONE", { size: 140, y: 290 });
  if (f >= 818 && f < 921) { const n = f < 845 ? 0 : Math.floor((f - 845) * 0.6) + 1; out.push({ draw: K.dlg({ name: "PLAYER", text: "do it again if\nyou're trapped", n, caret: n < 29 && f % 20 < 12, night: true, skip: false, s: f > 916 ? Math.max(0.1, (921 - f) / 5) : Math.max(0.1, back(clamp((f - 816) / 7), 2.2)) }) }); }
  put(971, 1010, "FASTER!", { size: 185 });
  put(1015, 1062, "WHO IS HE?", { size: 160 });
  put(1062, 1110, "COMMENT\nYOUR GUESS", { size: 125, y: 290, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(1335, END, "PART 5\nTOMORROW", { size: 150 });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
