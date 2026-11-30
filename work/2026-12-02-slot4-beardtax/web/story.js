// "The King Who Taxed Beards" — 1292 frames (43.08 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1292;
const H0 = 1000;
export const SHOTS = [
  { id: "A", a: 0, b: 128, light: "day", sunAt: [0, 0, 0], shadowR: 12 },
  { id: "B", a: 129, b: 321, light: "day", sunAt: [2, 0, 0], shadowR: 60 },
  { id: "C", a: 322, b: 458, light: "interior", sunAt: [H0, 0, -3], shadowR: 15 },
  { id: "D", a: 459, b: 604, light: "day", sunAt: [-5.5, 0, -16], shadowR: 15 },
  { id: "E", a: 605, b: 732, light: "day", sunAt: [9, 0, -1], shadowR: 12 },
  { id: "F", a: 733, b: 798, light: "day", sunAt: [9, 0, -1], shadowR: 12 },
  { id: "G", a: 799, b: 908, light: "day", sunAt: [16.5, 0, -25], shadowR: 15 },
  { id: "H", a: 909, b: 1092, light: "day", sunAt: [30, 0, 10], shadowR: 8 },
  { id: "J", a: 1093, b: 1185, light: "day", sunAt: [9, 0, -1], shadowR: 12 },
  { id: "K", a: 1186, b: 1291, light: "golden", sunAt: [9, 0, -1], shadowR: 12 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [128.5, 1185.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 386, a: 1.0 }, { f: 470, a: 0.5 }, { f: 738, a: 0.9 }, { f: 1032, a: 0.5 }];
export const worldAt = (f) => ({});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.1, 1.72, 3.7], [0.05, 1.62, 0], 40, 2), C(128, [0.1, 1.72, 3.2], [0.05, 1.64, 0], 38, 3)],
  B: [C(129, [26, 34, 52], [2, 6, -30], 44), C(220, [10, 7, 22], [2, 2.5, -6], 42, 0, ss), C(300, [1.2, 1.8, 11.3], [0.6, 1.5, 2], 40, -1, ss), C(321, [1.2, 1.8, 11.0], [0.6, 1.55, 2], 39, -1)],
  C: [C(322, [H0 + 0.2, 1.75, 5.4], [H0 + 0.05, 1.45, -3], 40), C(380, [H0 + 0.1, 1.7, 3.8], [H0 + 0.05, 1.55, -3.2], 38, 2, ss), C(458, [H0 + 0.05, 1.7, 3.5], [H0 + 0.05, 1.6, -3.2], 37, 3)],
  D: [C(459, [-5.8, 2.6, -8.6], [-6.0, 2.6, -18.5], 42), C(604, [-5.9, 2.5, -9.6], [-6.0, 2.6, -18.5], 40, -1)],
  E: [C(605, [9.4, 1.75, 3.0], [9.0, 1.55, -1], 40, 1), C(732, [9.35, 1.75, 2.5], [9.0, 1.6, -1], 39, 2)],
  F: [C(733, [9.6, 1.9, 4.6], [9.0, 1.5, -1], 42, -2, easeOut), C(798, [9.5, 1.9, 4.3], [9.0, 1.5, -1], 41, -2)],
  G: [C(799, [16.5, 2.0, -16.2], [16.5, 1.6, -26], 42), C(908, [16.5, 1.9, -17.2], [16.5, 1.6, -26], 40, 1)],
  H: [C(909, [30.0, 1.45, 12.7], [30, 1.42, 10], 40), C(1000, [30.0, 1.45, 12.5], [30, 1.42, 10], 39, 1), C(1092, [30.0, 1.45, 12.4], [30, 1.42, 10], 38, -1)],
  J: [C(1093, [9.3, 1.75, 2.3], [9.0, 1.62, -1], 39), C(1185, [9.3, 1.75, 2.0], [9.0, 1.64, -1], 37, -2)],
  K: [C(1186, [9.5, 1.55, 4.6], [9.0, 1.45, -1], 42), C(1291, [9.2, 1.72, 2.3], [9.0, 1.62, -1], 37, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.7, 11]], B: [[129, 60, 0], [220, 20, 0], [300, 9, 8]], C: [[322, 7.5, 9], [380, 6.4, 11]], D: [[459, 9.5, 6]], E: [[605, 4.0, 11]], F: [[733, 5.6, 9]],
  G: [[799, 6.5, 7]], H: [[909, 2.6, 12]], J: [[1093, 3.3, 12]], K: [[1186, 5.6, 9], [1291, 3.3, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const boyar = (id, v, pos, f, opt = {}) => person(id, K.BOYAR(v), pos, { seed: 40 + v, blink: blinkAt(f, 40 + v), tilt: br(f, 40 + v), ...opt,
  after: K.combo(opt.shaved ? null : K.beard(K.BEARDC[v % 4], opt.len ?? 1.1), K.furHat(["#6a4a3a", "#4a3a32", "#8a6a4a"][v % 3], ["#a8322e", "#2f5f8a", "#3f7a52"][v % 3])), kx: (opt.shaved ? "s" : "b") + (opt.kx ?? "") });
const merchant = (id, pos, f, opt = {}) => person(id, K.MERCHANT, pos, { seed: 61, blink: blinkAt(f, 61), tilt: br(f, 61), ...opt, after: K.combo(K.beard("#8a5a3a", 1.5), K.furHat("#e8e0d0", "#7a2e8a")), kx: "m" + (opt.kx ?? "") });
const tsar = (id, pos, f, opt = {}) => person(id, K.TSAR, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), ...opt });
const tuft = (col) => (p) => p.poly([[60, 20], [140, 20], [150, 80], [100, 180], [50, 80]], col, 7);

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(boyar("bA", 0, [0, 0.1, 0], f, { expr: f < 30 ? "smile" : "nervous", armL: f >= 30 ? "face" : undefined, len: 1.4, look: f >= 30 ? 0.5 : 0 }));
    const snap = f < 30 ? 1 : 0.5 + 0.5 * Math.cos((f - 30) * 0.32), x = lerp(1.6, 0.6, ramp(f, 4, 26, easeOut));
    out.push(fx("sc", "s" + q(snap, 0.1), K.bigScissors(snap), [x, 0.85, 0.45], 1.25, 600, 600, { roll: 0.5 }));
  }
  if (s === "B") {
    const w = walk(f, 215, 1.5, 1.9), moving = f >= 215 && f < 268;
    const tx = 5.0 - Math.min(w.dist, 3.2);
    out.push(tsar("tsB", [tx, 0.1, 4.4], f, { mode: moving ? "stroll" : "stand", phase: w.phase, facing: moving ? -1 : 0, expr: f < 268 ? "smile" : "stern", armR: f >= 268 ? "out" : undefined, look: f >= 268 ? -0.75 : 0 }));
    out.push(person("gd1", K.GUARD, [tx + 1.3, 0.1, 2.6], { seed: 12, blink: blinkAt(f, 12), tilt: br(f, 12), mode: moving ? "stroll" : "stand", phase: (w.phase + 0.5) % 1, facing: moving ? -1 : 0, expr: "neutral" }));
    out.push(boyar("b1", 1, [0.2, 0.1, 1.0], f, { expr: f < 275 ? "smile" : "nervous", armR: f >= 275 ? "face" : undefined, look: 0.75 }));
    out.push(boyar("b2", 2, [-1.2, 0.1, -1.8], f, { expr: f < 280 ? "neutral" : "shock", look: 0.75 }));
    out.push(boyar("b3", 3, [1.4, 0.1, -4.2], f, { expr: "neutral", look: 0.5 }));
  }
  if (s === "C") {
    const cut = f >= 386;
    const open = f < 360 ? 1 : f < 386 ? 0.5 + 0.5 * Math.cos((f - 360) * 0.5) : 0.2;
    out.push(tsar("tsC", [H0 + 0.45, 0.06, -1.3], f, { expr: cut ? "grin" : "smile", armR: "raise", heldR: K.scissors(open), kx: "o" + q(open, 0.1), look: -0.75 }));
    out.push(boyar("bC", 1, [H0 - 0.35, 0.06, -3.4], f, { expr: cut ? "shock" : "nervous", shaved: cut, look: 0.5, armL: cut ? "face" : undefined }));
    out.push(boyar("bC2", 2, [H0 - 1.4, 0.0, -6.6], f, { expr: f < 400 ? "nervous" : "shock", armR: "face", look: 0.75 }));
    if (f >= 384 && f < 404) out.push(fx("pfC", "p" + q((f - 384) / 20, 0.06), K.puff((f - 384) / 20), [H0 - 0.3, 0.9, -3.1], 1.4, 500, 500));
    if (f >= 386) { const t = (f - 386) / 30; out.push(fx("tf", "t", tuft("#3a2a22"), [H0 - 0.25 + t * 0.3, Math.max(0.08, 1.1 - t * t * 1.3), -2.8], 0.45, 200, 200, { roll: t * 2 })); }
  }
  if (s === "D") {
    const k = ramp(f, 466, 482, back);
    out.push(person("her", K.HERALD, [-6.0, 0.6, -18], { seed: 21, blink: blinkAt(f, 21), tilt: br(f, 21), expr: f < 530 ? "stern" : "grin", armR: "hold", heldR: K.scroll, kx: "sc" }));
    if (f >= 466) out.push(fx("law", "l", K.lawBoard(), [-6.0, 0.1 + 4.6 * (1 - k), -19.2], 4.6, 800, 1000, { shadow: true }));
    out.push(boyar("bD1", 0, [-7.0, 0.1, -16.6], f, { expr: f < 545 ? "neutral" : "shock", look: -0.25, armL: f >= 545 ? "face" : undefined }));
    out.push(boyar("bD2", 3, [-5.0, 0.1, -16.2], f, { expr: f < 560 ? "neutral" : "nervous", look: -0.5 }));
  }
  if (s === "E" || s === "F") {
    const shock = s === "F";
    out.push(merchant("mE", [9, 0.1, -1], f, { expr: shock ? (f < 760 ? "shock" : "stern") : "smile", armL: "hip", armR: shock ? "face" : "hip" }));
    if (shock) for (let i = 0; i < 9; i++) { const t = ((f - 733) / 26 + i / 9) % 1, x = 8.2 + (i * 0.37) % 1.7; out.push(fx("co" + i, "c" + q((t * 3 + i * 0.2) % 1, 0.1), K.coin((t * 3 + i * 0.2) % 1), [x, 3.2 - t * 3.0, -0.2 + (i % 3) * 0.25], 0.28, 300, 300)); }
  }
  if (s === "G") {
    const paid = f >= 870;
    out.push(boyar("bG1", 0, [15.4, 0.1, -25.2], f, { expr: "smile_closed", armR: "face", len: 1.3 }));
    out.push(boyar("bG2", 2, [14.6, 0.1, -28], f, { expr: "smile_closed", armL: "face" }));
    out.push(boyar("bG3", 1, [16.7, 0.1, -22.5], f, { expr: paid ? "smile" : "smile_closed", armR: paid ? "out" : "face", heldR: paid ? K.coinHeld : undefined, kx: paid ? "pay" : "" }));
    out.push(person("gdG", K.GUARD, [17.8, 0.1, -26.8], { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), expr: paid ? "grin" : "neutral", armL: paid ? "out" : "hip", look: -0.5 }));
  }
  if (s === "H") {
    const spin = f < 935 ? (f - 909) / 26 * 2 : f < 1022 ? 0 : f < 1040 ? (f - 1022) / 36 : 0.5;
    const side = f >= 1031 ? "text" : "face", gl = f >= 955 && f < 975 ? Math.sin((f - 955) / 20 * Math.PI) * 0.7 : f >= 1045 && f < 1065 ? Math.sin((f - 1045) / 20 * Math.PI) * 0.7 : 0;
    const bob = 0.03 * Math.sin(f * 0.08);
    out.push(fx("tok", side + q(spin % 1, 0.02) + q(gl, 0.1), K.token(side, spin % 1, gl), [30, 1.0 + bob, 10], 0.85, 700, 700, { rotY: 0 }));
  }
  if (s === "J") {
    out.push(merchant("mJ", [9, 0.1, -1], f, { expr: f < 1110 ? "neutral" : "shock", armR: "hold", heldR: (p, hx, hy) => { p.ell(hx, hy - 30, 36, 36, "#c0703a", 6); p.ell(hx, hy - 30, 22, 22, "#d8884a", 0); }, kx: "tk", look: 0.25 }));
  }
  if (s === "K") {
    out.push(merchant("mK", [9, 0.1, -1], f, { expr: f < 1225 ? "stern" : "smile", armR: "hip", armL: f < 1225 ? "hip" : "face", look: f < 1225 ? 0 : -0.25 }));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6);
  if (f < 70) out.push({ text: "PAY FOR\nYOUR BEARD?", y: 250, size: 140, alpha: f < 60 ? 1 : 1 - (f - 60) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 134 && f < 225) out.push({ text: "RUSSIA\n1698", y: 260, size: 120, alpha: fade(134, 225) });
  if (f >= 250 && f < 320) out.push({ text: "BACK FROM\nEUROPE", y: 250, size: 100, color: "#ffe066", alpha: fade(250, 320) });
  if (f >= 388 && f < 452) out.push({ text: "SNIP!", y: 280, size: 160, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - 388) / 5) });
  if (f >= 612 && f < 732) { out.push({ text: "GUESS:\nHOW MUCH\nA YEAR?", y: 300, size: 110, color: "#ffe066", alpha: fade(612, 732), scale: 1 + 0.08 * Math.max(0, 1 - (f - 612) / 6) }); out.push({ text: "comment a number", y: 520, size: 60, alpha: fade(630, 732) }); }
  if (f >= 736 && f < 798) { const n = f >= 770 ? 100 : Math.round(100 * ramp(f, 736, 770, (t) => 1 - Math.pow(1 - clamp(t), 2))); out.push({ text: n + " ROUBLES", y: 250, size: 120, color: "#ffe066" }); out.push({ text: "EVERY YEAR", y: 390, size: 84 }); }
  if (f >= 806 && f < 868) out.push({ text: "BEARDS = HOLY", y: 250, size: 104, alpha: fade(806, 868) });
  if (f >= 915 && f < 995) out.push({ text: "BEARD TOKEN", y: 230, size: 110, color: "#ffe066", alpha: fade(915, 995) });
  if (f >= 1100 && f < 1180) out.push({ text: "“THE BEARD IS A\nUSELESS BURDEN”", y: 250, size: 92, alpha: fade(1100, 1180) });
  return out;
};
