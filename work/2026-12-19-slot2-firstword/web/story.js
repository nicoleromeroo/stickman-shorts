// The Internet Crashed on Its First Word — 1357 frames (45.2 s), Jarnathan v3 voice. KNOWN-THING STORY (slot2), YOU video.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { LX, FX, MX, FAR } from "./world.js";
export const FRAMES = 1357;
const S = (id, a, b, set, light, sunAt, shadowR = 6) => ({ id, a, b, set, light, sunAt, shadowR });
const BED = [0.6, 0, -1.3], LAB = [LX + 0.5, 0, -1.2], FARR = [FX + 0.5, 0, -1.2], MAP = [MX - 1, 0, -5];
export const SHOTS = [
  S("A", 0, 86, "bed", "candle", BED), S("B", 87, 187, "bed", "candle", BED), S("C", 188, 228, "bed", "candle", BED), S("D", 229, 287, "bed", "wrapped", BED), S("E", 288, 364, "bed", "candle", BED),
  S("F", 365, 514, "lab", "interior", LAB, 8), S("G", 515, 669, "map", "gamer", MAP, 14), S("H", 670, 780, "lab", "interior", LAB), S("I", 781, 819, "lab", "interior", LAB), S("J", 820, 867, "far", "interior", FARR),
  S("K", 868, 912, "lab", "interior", LAB), S("L", 913, 933, "far", "interior", FARR), S("M", 934, 985, "lab", "interior", LAB), S("N", 986, 1024, "far", "interior", FARR, 8),
  S("O", 1025, 1184, "map", "gamer", MAP, 14), S("P", 1185, 1241, "lab", "interior", [LX - 2, 0, -2], 8), S("Q", 1242, 1356, "bed", "candle", BED),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 229, 0.8), fl(f, 364.5, 1), fl(f, 1241.5, 1), fl(f, 992, 0.5));
const KICKS = [{ f: 230, a: 1 }, { f: 236, a: 0.6 }, { f: 988, a: 0.7 }, { f: 993, a: 1 }, { f: 1157, a: 0.4 }, { f: 1290, a: 0.4 }];

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const at = (X) => (x, y, z) => [X + x, y, z];
const N3 = at(0), L3 = at(LX), F3 = at(FX), M3 = at(MX);
const CAMS = {
  A: [C(0, N3(0.5, 1.55, 1.2), N3(0.32, 1.45, -1.25), 42, -3), C(50, N3(0.4, 1.55, 1.0), N3(0.32, 1.47, -1.25), 42, 0, ss), C(86, N3(0.38, 1.55, 0.9), N3(0.32, 1.47, -1.25), 42, 1)],
  B: [C(87, N3(0.2, 1.5, 0.95), N3(0.3, 1.42, -0.6), 40, 2), C(187, N3(0.3, 1.48, 0.75), N3(0.3, 1.42, -0.6), 40, -1, ss)],
  C: [C(188, N3(-0.1, 1.7, 1.9), N3(0.3, 1.45, -1.25), 44, 0), C(228, N3(0.0, 1.65, 1.7), N3(0.3, 1.45, -1.25), 44, 1, ss)],
  D: [C(229, N3(0.5, 1.5, 1.2), N3(0.3, 1.5, -1.25), 46, -6), C(240, N3(0.4, 1.55, 1.0), N3(0.3, 1.5, -1.25), 42, 4, easeOut), C(287, N3(0.35, 1.55, 0.95), N3(0.3, 1.52, -1.25), 41, 2)],
  E: [C(288, N3(0.2, 1.6, 0.8), N3(0.3, 1.55, -1.25), 42, 0), C(364, N3(0.3, 1.62, 0.25), N3(0.31, 1.62, -1.25), 40, -2, ss)],
  F: [C(365, L3(-1.4, 2.1, -1.4), L3(-1.25, 1.45, -3.4), 46, 3), C(470, L3(0.9, 1.8, 3.0), L3(0.8, 1.45, -0.9), 46, 0, ss, [L3(-0.6, 2.4, 1.0)]), C(514, L3(0.95, 1.75, 2.7), L3(0.8, 1.48, -0.9), 45, 0)],
  G: [C(515, M3(1.6, 4.6, 4.6), M3(-1.0, 0.4, -5.0), 48, 2), C(669, M3(1.2, 4.3, 4.6), M3(-1.4, 0.5, -6.5), 46, -1, ss)],
  H: [C(670, L3(1.0, 1.6, 1.5), L3(0.85, 1.5, -0.9), 42, 0), C(780, L3(0.95, 1.6, 1.15), L3(0.82, 1.55, -0.9), 41, -2, ss)],
  I: [C(781, L3(1.3, 1.9, 1.5), L3(0.85, 1.6, -0.9), 44, 2), C(819, L3(1.2, 1.9, 1.35), L3(0.85, 1.65, -0.9), 43, 1, ss)],
  J: [C(820, F3(0.6, 1.7, 1.8), F3(0.75, 1.8, -0.9), 44, -1), C(867, F3(0.7, 1.7, 1.6), F3(0.75, 1.82, -0.9), 43, 1, ss)],
  K: [C(868, L3(0.5, 1.85, 1.5), L3(0.85, 1.62, -0.9), 44, -2), C(912, L3(0.6, 1.85, 1.35), L3(0.85, 1.65, -0.9), 43, 0, ss)],
  L: [C(913, F3(0.9, 1.7, 1.75), F3(0.75, 1.82, -0.9), 44, 1), C(933, F3(0.85, 1.7, 1.6), F3(0.75, 1.82, -0.9), 43, 0, ss)],
  M: [C(934, L3(1.0, 1.75, 1.6), L3(0.85, 1.6, -0.9), 44, 0), C(985, L3(0.95, 1.8, 1.25), L3(0.85, 1.7, -0.9), 42, -2, ss)],
  N: [C(986, F3(0.6, 1.8, 2.8), F3(0.35, 1.65, -2.0), 46, 0), C(1000, F3(0.6, 1.75, 2.4), F3(0.35, 1.65, -2.0), 44, 4, easeOut), C(1024, F3(0.6, 1.75, 2.2), F3(0.35, 1.65, -2.0), 44, 3)],
  O: [C(1025, M3(0.9, 3.4, -0.6), M3(-1.0, 0.8, -6.5), 46, -2), C(1140, M3(-0.2, 2.2, -5.2), M3(-2.2, 1.6, -11), 44, 0, ss, [M3(0.4, 2.8, -2.8)]), C(1184, M3(-0.6, 2.1, -6.6), M3(-2.2, 1.65, -11), 40, 2, easeOut)],
  P: [C(1185, L3(-1.7, 1.7, 2.1), L3(-2.05, 2.1, -2.6), 44, -2), C(1241, L3(-1.8, 1.8, 1.7), L3(-2.1, 2.15, -2.6), 43, 1, ss)],
  Q: [C(1242, N3(1.2, 1.6, 1.6), N3(1.0, 1.55, -1.3), 44, 0), C(1300, N3(1.05, 1.6, 1.0), N3(1.0, 1.6, -1.3), 42, -3, ss), C(1356, N3(1.0, 1.65, 0.8), N3(1.0, 1.62, -1.3), 41, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.3, 10]], B: [[87, 1.6, 12]], C: [[188, 3.1, 8]], D: [[229, 2.4, 10]], E: [[288, 2.0, 12], [364, 1.5, 12]], F: [[365, 2.2, 8], [470, 4.0, 6]], G: [[515, 0, 0]], H: [[670, 2.4, 9]], I: [[781, 2.4, 9]], J: [[820, 2.8, 9]],
  K: [[868, 2.4, 9]], L: [[913, 2.8, 9]], M: [[934, 2.4, 9]], N: [[986, 4.2, 4]], O: [[1025, 0, 0], [1140, 6, 4]], P: [[1185, 3.7, 6]], Q: [[1242, 2.9, 10], [1356, 2.1, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

export const worldAt = (f) => {
  const id = shotAt(f).id, w = {};
  if (id === "G") { w.pulse = f >= 560 && f < 640 ? ramp(f, 560, 640, (t) => t) : null; w.wire = f >= 600; }
  if (id === "N") { w.shake = f >= 990 ? Math.exp(-(f - 990) / 18) * 1.4 : 0; w.dead = f >= 996 ? 1 : 0; }
  if (id === "O") { w.wire = false; w.farOn = false; }
  if (id === "P") w.hour = 0.5 + ramp(f, 1190, 1236, ss);
  if (id === "Q" || id === "A") w.hour = 0.5;
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: opt.facing ?? 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: f < 30 ? 0 : blinkAt(f, 3), tilt: idle(f, 3).tilt, ...o });
const you69 = (f, pos, o = {}) => person("y69", K.YOU69, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, after: K.headset, ...o });
const mate = (f, pos, o = {}) => person("mate", K.MATE, pos, { seed: 11, blink: blinkAt(f, 11), tilt: idle(f, 11).tilt, after: K.headset, ...o });
const SIT = [0.32, 0.52, -1.25], DESK = (X) => [X + 0.85, 0, -1.3];
const ph = (glow, spin) => ({ heldR: K.phoneHeld(glow, spin), kx: "ph" + q(glow, 0.1) + (spin == null ? "" : q(spin, 0.4)) });
const key = (id, ch, st, pos, h = 0.3, roll = 0) => fx(id, "k" + ch + st, K.keycap(ch, st), pos, h, 200, 200, { roll });
const sweat = (out, f, p, n = 3) => { for (let i = 0; i < n; i++) { const t = ((f * 0.045 + i / n) % 1), d = i % 2 ? 1 : -1; out.push(fx("sw" + i, "sw", K.sweat(), [p[0] + d * (0.34 + 0.2 * t), p[1] + 0.16 * Math.sin(t * 3) - 0.1 * t, p[2] + 0.06], 0.12 * (1 - 0.5 * t), 100, 106, { roll: -d * 0.5 })); } };
/** a letter flying from the terminal up into the machines (lab) */
const flyOut = (out, f, f0, ch) => { const t = (f - f0) / 26; if (t < 0 || t > 1) return; const p0 = L3(0.9, 1.25, -0.55), p1 = L3(0.3, 3.3, -3.3), e = easeIn(t); out.push(key("fly" + ch, ch, 0, [lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e) + 0.25 * Math.sin(Math.PI * Math.min(1, t * 1.6)), lerp(p0[2], p1[2], e)], 0.32 * (1 - 0.5 * e) * back(clamp(t * 5), 2), 0.4 * Math.sin(t * 6))); };
/** a letter dropping in to its slot above the colleague (far room) */
const ROW = (i) => F3(0.5 + i * 0.32, 1.22, -0.25);
const flyIn = (out, f, f0, ch, i, st = 1) => { const t = clamp((f - f0) / 12), p1 = ROW(i), p0 = F3(0.1, 3.6, -3.0), e = easeOut(t); out.push(key("in" + ch, ch, t < 1 ? 0 : st, [lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e), lerp(p0[2], p1[2], e)], 0.26 * (t < 1 ? 1 : 1 + 0.25 * Math.max(0, 1 - (f - f0 - 12) / 6)))); };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, SIT, { mode: "sit", h: 2.1, blob: false, expr: f < 40 ? "nervous" : "shock", armR: "hold", ...ph(0.8), look: 0.25, headTilt: 4 }));
  if (s === "B") {
    const n = Math.round(10000000 * Math.pow(ramp(f, 96, 152, (t) => clamp(t)), 2.2)), nq = n >= 10000000 ? n : Math.round(n / 100000) * 100000 + (Math.floor(f / 2) % 2) * 7321;
    out.push(fx("big", "big" + nq, K.bigPhone(nq), N3(0.3, 1.0, -0.62), 0.86, 600, 1000, { base: 0 }));
    out.push(you(f, SIT, { mode: "sit", h: 2.1, blob: false, expr: f < 150 ? "nervous" : "shock", armR: "hold", ...ph(0.8), headTilt: 4 }));
  }
  if (s === "C") {
    out.push(you(f, SIT, { mode: "sit", h: 2.1, blob: false, expr: f < 196 ? "neutral" : "smile_closed", armL: f >= 196 ? "out" : undefined, armR: f >= 196 ? "out" : "hold", ...ph(0.6), headTilt: f >= 196 ? -6 : 0 }));
    if (f >= 200) out.push(fx("wf", "wf", K.wifi(3), N3(0.32, 2.45 + 0.03 * Math.sin(f * 0.2), -1.2), 0.34 * back(clamp((f - 200) / 8), 2), 300, 220));
  }
  if (s === "D") {
    out.push(you(f, SIT, { mode: "sit", h: 2.1, blob: false, expr: "shock", armL: "raise", armR: "raise", ...ph(f % 4 < 2 ? 1 : 0.2), headTilt: f < 250 ? 3 * Math.sin(f * 1.3) : 5, tilt: f < 250 ? 3 * Math.sin(f * 1.7) : 0 }));
    for (let i = 0; i < 4; i++) { const t = (f - 231 - i * 3) / 16; if (t < 0 || t > 1) continue; out.push(fx("sp" + i, "sp", K.spark(), N3(0.32 + Math.cos(i * 1.7) * 0.5 * t, 1.9 + Math.sin(i * 1.7) * 0.35 * t, -1.1), 0.22 * Math.sin(Math.PI * t), 200, 200, { roll: t * 3 + i })); }
  }
  if (s === "E") out.push(you(f, SIT, { mode: "sit", h: 2.1, blob: false, expr: f < 320 ? "nervous" : "dazed", armR: "hold", ...ph(0.9), look: 0.25, headTilt: 3 }));
  if (s === "F") out.push(you69(f, DESK(LX), { expr: f < 440 ? "smile" : "grin", armL: "hold", armR: "hold", headTilt: 2 * Math.sin(f * 0.07) }));
  if (s === "H") out.push(you69(f, DESK(LX), { expr: f < 700 ? "grin" : "smile_closed", armL: "hold", armR: f < 700 ? "hold" : "raise", look: f >= 700 ? 0.25 : 0, headTilt: f >= 700 ? -4 : 0 }));
  if (s === "I" || s === "K" || s === "M") {
    const f0 = { I: 783, K: 869, M: 935 }[s], ch = { I: "L", K: "O", M: "G" }[s], tap = f - f0 >= 0 && f - f0 < 6;
    out.push(you69(f, DESK(LX), { expr: f - f0 < 8 ? "nervous" : s === "M" ? "grin" : "smile", armL: "hold", armR: tap ? "out" : "hold", headTilt: tap ? 3 : 0, look: 0 }));
    flyOut(out, f, f0 + 4, ch);
  }
  if (s === "J" || s === "L" || s === "N") {
    const n = { J: 0, L: 1, N: 2 }[s], f0 = { J: 822, L: 914, N: 986 }[s], crash = s === "N" && f >= 993;
    if (n >= 1) out.push(key("inL", "L", 1, ROW(0), 0.26)); if (n >= 2) out.push(key("inO", "O", 1, ROW(1), 0.26));
    if (s !== "N") flyIn(out, f, f0, n ? "O" : "L", n);
    else if (!crash) flyIn(out, f, f0, "G", 2, 0);
    else { const t = (f - 993) / 20; out.push(key("inG", "G", 2, F3(1.14 + 0.25 * t, 1.22 + 0.3 * t - 1.6 * t * t, -0.2), 0.26, t * 3)); }
    const up = !crash && f >= f0 + 13;
    out.push(mate(f, DESK(FX), { expr: crash ? "shock" : up ? "grin" : "neutral", armL: crash ? "face" : "hold", armR: crash ? "face" : up ? "up" : "hold", look: up || crash ? 0 : 0.25, headTilt: crash ? 6 * Math.sin(f * 0.5) * Math.exp(-(f - 993) / 15) : up ? -4 : 0 }));
    if (s === "N" && f >= 994) for (let i = 0; i < 5; i++) { const t = ((f - 994) / 22 + i * 0.2) % 1, b = Math.floor((f - 994) / 22 + i * 0.2); if (f - 994 < i * 4) continue; out.push(fx("sm" + i, "sm" + q(t, 0.1), K.puff(q(t, 0.1)), F3(-0.3 + i * 0.15 + 0.2 * Math.sin(b + i), 2.4 + 1.0 * t, -3.0), 0.6 + 0.6 * t, 300, 300)); }
    if (s === "N" && f >= 992 && f < 1006) out.push(fx("bs", "bs" + q((f - 992) / 14, 0.1), K.burst(q((f - 992) / 14, 0.1)), F3(0.0, 1.6, -2.95), 1.6, 300, 300));
  }
  if (s === "O") {
    const lo = f >= 1153;
    out.push(key("oL", "L", 1, M3(FAR[0] - 0.24, 1.15 + 0.04 * Math.sin(f * 0.12), FAR[2] + 0.9), lo ? 0.5 * (1 + 0.15 * Math.max(0, 1 - (f - 1153) / 6)) : 0.42));
    out.push(key("oO", "O", 1, M3(FAR[0] + 0.26, 1.15 + 0.04 * Math.sin(f * 0.12 + 1), FAR[2] + 0.9), lo ? 0.5 * (1 + 0.15 * Math.max(0, 1 - (f - 1153) / 6)) : 0.42));
    out.push(key("oG", "G", 2, M3(0.4 + FAR[0] * 0.55 + 0.2, 0.16, FAR[2] * 0.55), 0.3, 0.9));
  }
  if (s === "P") {
    const done = f >= 1222; out.push(you69(f, L3(-1.9, 0, -1.7), { expr: done ? "relief_open" : "pained", armR: "face", armL: done ? "up" : "hip", headTilt: done ? -5 : 5 }));
    if (!done) sweat(out, f, L3(-1.9, 2.05, -1.6), 3);
  }
  if (s === "Q") {
    const shock = f >= 1290, sh = shock ? 1 : 0.5;
    out.push(you(f, N3(1.0, 0, -1.35), { expr: f < 1262 ? "nervous" : shock ? "shock" : "pained", armR: "raise", heldR: K.router, armL: "hold", heldL: K.phoneHeld(0.7, (f * 0.25) % 6.28), kx: "rq" + q((f * 0.25) % 6.28, 0.4), tilt: 5 * sh * Math.sin(f * 0.9), headTilt: 4 * sh * Math.sin(f * 0.9 + 1) }));
    sweat(out, f, N3(1.0, 2.05, -1.3), shock ? 4 : 2);
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
const tally = (n, crashed) => (g, FONT) => { const L = ["L", "O", "G", "I", "N"]; g.translate(540, 250); for (let i = 0; i < 5; i++) { const x = (i - 2) * 150, ok = i < n, bad = crashed && i === 2; g.lineWidth = 16; g.strokeStyle = "#14101a"; g.fillStyle = ok ? "#2a8a54" : bad ? "#c8283a" : "rgba(40,32,60,0.75)"; g.beginPath(); g.roundRect(x - 62, -70, 124, 140, 20); g.stroke(); g.fill(); g.font = `110px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 14; g.strokeText(L[i], x, 8); g.fillStyle = ok ? "#d8ffe4" : bad ? "#ffd0d0" : "#8a84a0"; g.fillText(L[i], x, 8); if (bad) { g.strokeStyle = "#fff"; g.lineWidth = 12; g.beginPath(); g.moveTo(x - 40, -46); g.lineTo(x + 40, 46); g.moveTo(x + 40, -46); g.lineTo(x - 40, 46); g.stroke(); } } };
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const foot = (a, b, text, y = 470) => put(a, b, text, { y, size: 56, color: "#ffffff", box: "rgba(20,12,30,0.7)", scale: 1 });
  if (f < 82) out.push({ text: "THE INTERNET\nSHUTS DOWN?", y: 290, size: 146, color: "#ffe066", alpha: f < 76 ? 1 : 1 - (f - 76) / 6, scale: 1 });
  put(140, 186, "10 MILLION\nVIEWS", { size: 140 });
  put(190, 228, "IT DIDN'T.", { size: 170, color: "#b8f08a" }); foot(194, 228, "the post was false", 440);
  if (f >= 231 && f < 287) out.push({ text: "CRASH", y: 280 + (f < 250 ? 10 * Math.sin(f * 2.3) : 0), size: 230, color: "#ff5a4a", alpha: fade(231, 287), scale: pp(231) });
  put(292, 362, "ON ITS\nFIRST WORD", { size: 150 });
  put(370, 452, "1969", { size: 230 }); put(458, 512, "10:30 PM", { size: 170, color: "#c8d4ff" });
  put(524, 596, "1 WORD", { size: 200 }); put(600, 668, "ANOTHER CITY", { size: 132, color: "#c8d4ff" }); foot(524, 668, "the network that\nbecame the internet", 440);
  put(672, 702, "LOGIN", { size: 220 });
  put(704, 779, "HOW MANY\nLETTERS MAKE IT?", { size: 120 }); put(714, 779, "COMMENT A NUMBER", { y: 470, size: 80, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  if (f >= 781 && f < 1150) { const n = f < 834 ? 0 : f < 926 ? 1 : 2; out.push({ draw: tally(n, f >= 993), alpha: Math.min(1, (f - 780) / 5) }); }
  put(994, 1024, "CRASH!", { y: 470, size: 190, color: "#ff5a4a" });
  foot(1040, 1148, "29 Oct 1969 · LA to Menlo Park", 440);
  put(1153, 1184, "\"LO\"", { size: 250 });
  put(1188, 1240, "1 HOUR\nLATER", { size: 160 });
  put(1292, 1311, "10 SECONDS?!", { size: 150, color: "#ff8a5a" });
  return out;
};
