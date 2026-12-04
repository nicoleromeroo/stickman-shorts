// "Your Cat Doesn't Meow at Other Cats" — YOU video, 1310 frames (43.65 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1310;
const K0 = 1000, G0 = 2000, S0 = 3000, A0 = 4000;
export const SHOTS = [
  { id: "A", a: 0, b: 81, light: "interior", sunAt: [0, 0, -2], shadowR: 6 },
  { id: "B", a: 82, b: 176, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "C", a: 177, b: 268, light: "day", sunAt: [G0, 0, -1.5], shadowR: 8 },
  { id: "D", a: 269, b: 378, light: "day", sunAt: [G0, 0, -1.5], shadowR: 14 },
  { id: "E", a: 379, b: 457, light: "day", sunAt: [G0, 0, -1.5], shadowR: 6 },
  { id: "F", a: 458, b: 630, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "G", a: 631, b: 692, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "H", a: 693, b: 797, light: "interior", sunAt: [S0, 0, -1.3], shadowR: 6 },
  { id: "I", a: 798, b: 864, light: "interior", sunAt: [S0, 0, -1.3], shadowR: 5 },
  { id: "J", a: 865, b: 928, light: "interior", sunAt: [S0, 0, -1.3], shadowR: 5 },
  { id: "K", a: 929, b: 1007, light: "night", sunAt: [A0 - 1.4, 0, -2.4], shadowR: 7 },
  { id: "L", a: 1008, b: 1075, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "M", a: 1076, b: 1160, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "N", a: 1161, b: 1309, light: "golden", sunAt: [0, 0, -3.3], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [692.5, 928.5, 1007.5, 1160.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { meow1: 99, silence: 233, never: 305, smell: 411, look: 422, touch: 443, who: 466, cats: 521, you: 542, guess: 566, rewind: 640,
  kitten: 764, mew: 804, mew2: 826, grow: 879, feral: 931, learned: 1029, meow2: 1086, answer: 1114, sci: 1163, baby: 1212, humans: 1250, foryou: 1288 };
const KICKS = [{ f: BEAT.silence, a: 0.4 }, { f: BEAT.never + 25, a: 0.5 }, { f: BEAT.you, a: 0.5 }, { f: BEAT.grow, a: 0.5 }, { f: BEAT.learned, a: 0.5 }, { f: BEAT.answer, a: 0.4 }];
export const worldAt = () => ({});

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.1, 1.65, 0.5], [0.15, 1.5, -2.3], 42, 2), C(81, [0.1, 1.65, 0.1], [0.15, 1.5, -2.3], 40, 0)],
  B: [C(82, [K0 + 0.05, 1.6, 0.6], [K0 + 0.05, 1.35, -3.3], 44, 0), C(176, [K0 + 0.05, 1.55, 0.1], [K0 + 0.05, 1.3, -3.3], 42, -1)],
  C: [C(177, [G0, 1.65, 2.9], [G0, 1.65, -1.5], 40, 0), C(268, [G0, 1.65, 2.4], [G0, 1.68, -1.5], 39, 1)],
  D: [C(269, [G0 + 0.3, 2.3, 5.2], [G0, 1.2, -1.0], 44, 0), C(378, [G0 - 0.3, 2.2, 4.6], [G0, 1.2, -1.0], 43, -1)],
  E: [C(379, [G0 + 0.05, 1.72, 2.0], [G0, 1.66, -1.5], 38, 0), C(457, [G0 + 0.05, 1.72, 1.5], [G0, 1.68, -1.5], 36, 2)],
  F: [C(458, [K0 + 0.05, 1.6, 0.6], [K0 - 0.1, 1.4, -3.3], 44, 0), C(530, [K0 - 0.2, 1.45, -1.0], [K0 - 0.35, 1.35, -3.75], 42, 0, ss), C(630, [K0 - 0.25, 1.42, -1.4], [K0 - 0.35, 1.35, -3.75], 40, -2, ss)],
  G: [C(631, [K0 - 0.25, 1.42, -1.4], [K0 - 0.35, 1.35, -3.75], 40, -2), C(692, [K0 - 0.2, 1.6, 0.4], [K0 - 0.3, 1.4, -3.75], 52, 25, easeIn)],
  H: [C(693, [S0 + 0.1, 1.25, 2.4], [S0 + 0.1, 0.6, -1.4], 42, 0), C(797, [S0 + 0.05, 1.15, 1.9], [S0 + 0.05, 0.6, -1.4], 40, 0)],
  I: [C(798, [S0 + 0.1, 0.95, 1.9], [S0 + 0.12, 0.6, -1.4], 40, 0), C(864, [S0 + 0.1, 0.95, 1.6], [S0 + 0.12, 0.62, -1.4], 39, -1)],
  J: [C(865, [S0 - 0.1, 1.0, 1.5], [S0 - 0.2, 0.75, -1.3], 40, 0), C(928, [S0 - 0.1, 1.05, 1.9], [S0 - 0.2, 0.8, -1.3], 42, 1)],
  K: [C(929, [A0 - 0.6, 1.65, 1.3], [A0 - 1.5, 1.45, -2.4], 42, 0), C(1007, [A0 - 0.9, 1.6, 0.6], [A0 - 1.55, 1.5, -2.4], 40, -2)],
  L: [C(1008, [K0 + 0.05, 1.6, 0.6], [K0 + 0.05, 1.35, -3.3], 44, 0), C(1075, [K0 - 0.05, 1.55, 0.0], [K0 - 0.05, 1.4, -3.3], 42, 1)],
  M: [C(1076, [K0 + 0.4, 1.6, 0.3], [K0 + 0.05, 1.35, -3.3], 43, 0), C(1160, [K0 + 0.3, 1.58, -0.1], [K0 + 0.05, 1.35, -3.3], 41, -1)],
  N: [C(1161, [0.05, 1.3, 1.2], [0.05, 1.05, -3.3], 44, 0), C(1286, [0.05, 1.25, 0.2], [0.05, 1.05, -3.3], 40, 0, ss), C(1309, [0.0, 1.3, -0.4], [0.0, 1.2, -3.3], 40, -4, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.6, 10]], B: [[82, 4.0, 7]], C: [[177, 3.6, 9]], D: [[269, 9, 0]], E: [[379, 3.4, 10]], F: [[458, 4.0, 7], [530, 2.6, 10]], G: [[631, 2.6, 8]],
  H: [[693, 3.8, 7]], I: [[798, 2.7, 10]], J: [[865, 2.9, 9]], K: [[929, 4.8, 7]], L: [[1008, 4.0, 7]], M: [[1076, 3.8, 7]], N: [[1161, 4.3, 7], [1286, 3.5, 9], [1309, 2.3, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, opt = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const catA = (id, pos, o, h = 0.75, extra = {}) => { const oo = { ...o, phase: q(o.phase ?? 0, 0.05), meow: q(o.meow ?? 0, 0.1), look: q(o.look ?? 0, 0.25), blink: o.blink >= 0.5 ? 1 : 0 };
  return { id, key: id + JSON.stringify({ ...oo, c: undefined }), pos, h, cw: 600, ch: 600, k: 0.9, base: 0.02, blobW: 0.8, draw: K.cat(oo), ...extra }; };
const tailPh = (f, s = 0) => ((f + s * 17) / 50) % 1;
const popIn = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
/** mouth open 0..1 for a meow starting at t0 lasting d frames */
const meowAt = (f, t0, d = 18) => { const t = (f - t0) / d; return t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0; };
const bub = (id, text, f, t0, life, pos, h = 0.45, side = -1, fill = "#ffffff", size = 110) => {
  if (f < t0 || f >= t0 + life) return null; const p = popIn(f, t0, 6);
  return fx(id, id + text + q(p, 0.1), K.bubble(text, fill, side, p, size), pos, h, 600, 340);
};
const push = (out, a) => { if (a) out.push(a); };

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  // ---------- living room: the singing-cat trend on your phone ----------
  if (s === "A") {
    out.push(you(f, [0.15, 0, -2.3], { expr: f < 30 ? "grin" : "laugh", armR: "hold", heldR: K.phoneHeld, kx: "ph", look: 0.25, headTilt: 4 * Math.sin(f * 0.25) }));
    for (let i = 0; i < 3; i++) { const t0 = 2 + i * 16, t = (f - t0) / 70; if (t <= 0 || t >= 1) continue;
      const x = 0.15 + [-0.32, 0.3, -0.05][i] * Math.min(1, t * 3), y = 1.25 + 0.35 * t + [0.25, 0.05, 0.55][i];
      out.push(catA("sc" + i, [x, y, -2.0], { c: [K.FUR.you, K.FUR.grey, K.FUR.mum][i], expr: "happy", meow: 0.5 + 0.5 * Math.sin(f * 0.5 + i), phase: tailPh(f, i) }, 0.42 * popIn(f, t0, 6), { blob: false, shadow: false }));
      out.push(fx("nt" + i, "nt" + i, K.note(i), [x + 0.22, y + 0.25 + 0.05 * Math.sin(f * 0.3 + i), -1.95], 0.22 * popIn(f, t0 + 4, 6), 220, 300)); }
  }
  // ---------- kitchen: your cat on the counter, you ----------
  const kitchen = (opt = {}, catO = {}) => {
    out.push(catA("mine", [K0 - 0.35, 0.96, -3.75], { c: K.FUR.you, phase: tailPh(f), blink: blinkAt(f, 8), look: 0.75, ...catO }, 0.78));
    out.push(you(f, [K0 + 0.45, 0, -2.85], { look: -0.5, ...opt }));
  };
  if (s === "B") {
    const m = Math.max(meowAt(f, BEAT.meow1 - 2, 22), meowAt(f, 140, 20));
    kitchen({ expr: f < 110 ? "dazed" : "smile", armL: "hold", heldL: null }, { meow: m, expr: "neutral" });
    push(out, bub("mB", "MEOW!", f, BEAT.meow1, 40, [K0 - 0.3, 1.62, -3.6], 0.36, -1));
    push(out, bub("mB2", "MEOW!", f, 141, 36, [K0 - 0.3, 1.62, -3.6], 0.36, -1, "#ffe066"));
  }
  // ---------- garden: other cats, silence ----------
  if (s === "C") {
    const slide = ramp(f, 177, 200, easeOut);
    out.push(catA("mineG", [G0 - 0.42, 1.4, -1.5], { c: K.FUR.you, phase: tailPh(f), blink: blinkAt(f, 8), look: 1, expr: f > BEAT.silence ? "wary" : "neutral" }, 0.72));
    out.push(catA("grey", [G0 + 0.42 + 0.5 * (1 - slide), 1.4, -1.5], { c: K.FUR.grey, mode: slide < 1 ? "walk" : "sit", dir: -1, phase: slide < 1 ? (f / 14) % 1 : tailPh(f, 3), blink: blinkAt(f, 9), look: -1, expr: f > BEAT.silence ? "wary" : "neutral" }, 0.72));
    if (f >= BEAT.silence) out.push(fx("dotsC", "d" + q(popIn(f, BEAT.silence, 6), 0.1), K.dots(1 + Math.min(2, Math.floor((f - BEAT.silence) / 6))), [G0, 2.15, -1.45], 0.22 * popIn(f, BEAT.silence, 6), 400, 200));
  }
  if (s === "D") {
    const cats = [[-0.5, 1.4, -1.5, K.FUR.you, 1], [0.5, 1.4, -1.5, K.FUR.grey, -1], [-0.7, 0, 0.3, K.FUR.mum, 1], [0.7, 0, 0.6, K.FUR.feral, -1]];
    cats.forEach(([x, y, z, c, d], i) => out.push(catA("gD" + i, [G0 + x, y, z], { c, look: d * 0.75, phase: tailPh(f, i), blink: blinkAt(f, 10 + i), expr: "neutral" }, 0.75)));
    if (f >= BEAT.never + 5) push(out, bub("mD", "MEOW?", f, BEAT.never + 5, 120, [G0, 1.85, -1.2], 0.45, -1));
    if (f >= BEAT.never + 25) out.push(fx("xD", "xD" + q(popIn(f, BEAT.never + 25, 6), 0.1), K.redX(), [G0, 1.85, -1.15], 0.45 * popIn(f, BEAT.never + 25, 6), 400, 400));
  }
  if (s === "E") {
    const close = ramp(f, BEAT.touch - 8, BEAT.touch, easeOut);
    const sniff = f >= BEAT.smell - 25 && f < BEAT.look;
    out.push(catA("mineE", [G0 - 0.34 + 0.06 * close, 1.4, -1.5], { c: K.FUR.you, phase: tailPh(f), look: 1, blink: blinkAt(f, 8), expr: f >= BEAT.look && f < BEAT.touch ? "wary" : f >= BEAT.touch ? "happy" : "neutral" }, 0.66));
    out.push(catA("greyE", [G0 + 0.34 - 0.06 * close - (sniff ? 0.08 : 0), 1.4, -1.5], { c: K.FUR.grey, dir: -1, phase: tailPh(f, 3), look: -1, blink: blinkAt(f, 9), expr: f >= BEAT.look && f < BEAT.touch ? "wary" : f >= BEAT.touch ? "happy" : "neutral" }, 0.66));
    if (sniff) for (let i = 0; i < 3; i++) { const t = ((f + i * 8) % 24) / 24; out.push(fx("sn" + i, "sn", K.puff(0.3), [G0 + 0.12 - 0.12 * t, 1.72 + 0.1 * t, -1.45], 0.1, 600, 600, { tint: "#d8f0ff" })); }
    if (f >= BEAT.touch) out.push(fx("bE", "b" + q(clamp((f - BEAT.touch) / 14), 0.07), K.burst(clamp((f - BEAT.touch) / 14)), [G0, 1.78, -1.45], 0.5, 600, 600));
  }
  // ---------- kitchen: who is the meow for? ----------
  if (s === "F" || s === "G") {
    kitchen({ expr: "smile" }, { expr: s === "G" ? "shock" : "neutral", look: f > BEAT.cats && f < BEAT.you ? -0.75 : 0.5 });
    if (s === "F" && f >= BEAT.who && f < 560) out.push(fx("qF", "q", K.qmark(), [K0 - 0.35, 1.6 + 0.03 * Math.sin(f * 0.15), -3.7], 0.32 * popIn(f, BEAT.who, 7), 300, 340));
  }
  if (s === "G") { const t = (f - 631) / 61; out.push(fx("sw", "sw" + q(t, 0.04), K.swirl(t), [K0 - 0.33, 1.4, -3.0], 1.6 * Math.min(1, t * 4), 600, 600)); }
  // ---------- shed: kitten in the basket, mum ----------
  const mumAt = (x, z, o = {}) => out.push(catA("mum", [S0 + x, 0, z], { c: K.FUR.mum, phase: tailPh(f, 5), blink: blinkAt(f, 12), ...o }, 0.82));
  const kitten = (o = {}, h = 0.46) => out.push(catA("kit", [S0 - 0.2, 0.36, -1.15], { c: K.FUR.you, kitten: true, phase: tailPh(f, 2), blink: blinkAt(f, 14), ...o }, h, { blob: false }));
  if (s === "H") { kitten({ expr: f > 740 ? "happy" : "neutral", look: 0.25 }); mumAt(0.65, -2.2, { look: -0.5, expr: "happy" }); }
  if (s === "I") {
    const m = Math.max(meowAt(f, BEAT.mew - 2, 14), meowAt(f, BEAT.mew2 - 2, 14));
    kitten({ meow: m * 0.8, look: 0.75 });
    const w = ramp(f, 830, 862, ss);
    mumAt(0.6 - 0.25 * w, -1.75, { mode: w > 0 && w < 1 ? "walk" : "sit", dir: -1, phase: (f / 14) % 1, look: f > BEAT.mew + 6 ? -0.75 : 0.5, expr: f > 830 ? "happy" : "neutral" });
    push(out, bub("mew1", "mew", f, BEAT.mew, 22, [S0 - 0.3, 0.95, -1.05], 0.2, -1, "#ffffff", 120));
    push(out, bub("mew2", "mew", f, BEAT.mew2, 22, [S0 - 0.28, 0.97, -1.05], 0.22, -1, "#ffffff", 120));
  }
  if (s === "J") {
    const g = ramp(f, BEAT.grow - 4, BEAT.grow + 10, back);
    kitten({ kitten: g < 0.5, expr: f > BEAT.grow + 10 ? "neutral" : "happy", look: 0.25 }, lerp(0.46, 0.78, g));
    if (f >= BEAT.grow - 4 && f < BEAT.grow + 14) out.push(fx("pJ", "p" + q((f - BEAT.grow + 4) / 18, 0.07), K.puff((f - BEAT.grow + 4) / 18), [S0 - 0.2, 0.7, -1.0], 0.9, 600, 600));
    if (f >= 895) { push(out, bub("mewJ", "mew", f, 895, 40, [S0 + 0.2, 1.0, -1.05], 0.24, -1, "#ffffff", 120)); out.push(fx("xJ", "xJ" + q(popIn(f, 903, 6), 0.1), K.redX(), [S0 + 0.2, 1.0, -1.0], 0.26 * popIn(f, 903, 6), 400, 400)); }
  }
  // ---------- night alley: a feral cat, quiet ----------
  if (s === "K") {
    out.push(catA("feral", [A0 - 1.6, 1.0, -2.4], { c: K.FUR.feral, expr: "wary", look: f > 965 ? 0.5 : -0.25, phase: tailPh(f, 7), blink: blinkAt(f, 15) }, 0.85, { tint: "#ffffff" }));
    if (f >= 972) out.push(fx("dotsK", "d" + Math.min(3, 1 + Math.floor((f - 972) / 6)), K.dots(Math.min(3, 1 + Math.floor((f - 972) / 6))), [A0 - 1.55, 1.88, -2.35], 0.16 * popIn(f, 972, 6), 400, 200));
  }
  // ---------- kitchen: it learned, you answer ----------
  if (s === "L") {
    kitchen({ expr: "smile", armL: "hold", heldL: null }, { expr: f > BEAT.learned ? "happy" : "neutral" });
    if (f >= BEAT.learned) out.push(fx("bulb", "bulb" + q(Math.min(1, (f - BEAT.learned) / 8), 0.25), K.bulb(Math.min(1, (f - BEAT.learned) / 8)), [K0 - 0.35, 2.0 + 0.03 * Math.sin(f * 0.2), -3.7], 0.42 * popIn(f, BEAT.learned, 7), 300, 400));
  }
  if (s === "M") {
    const ans = f >= BEAT.answer;
    kitchen({ expr: ans ? "grin" : "smile", armR: ans ? "raise" : "hold", heldR: K.tinHeld, kx: "tin" }, { meow: meowAt(f, BEAT.meow2 - 6, 22), expr: ans ? "happy" : "neutral" });
    push(out, bub("mM", "MEOW!", f, BEAT.meow2 - 4, 34, [K0 - 0.55, 2.05, -3.6], 0.42, -1));
    push(out, bub("yM", "COMING!", f, BEAT.answer, 46, [K0 + 0.05, 1.75, -2.8], 0.36, 1, "#ffe066", 96));
    if (f >= BEAT.answer + 10) out.push(fx("bowl", "bw", K.bowl(true), [K0 - 0.05, 0.97, -3.7], 0.2 * popIn(f, BEAT.answer + 10, 6), 300, 180, { base: 0, shadow: true }));
  }
  // ---------- sofa: the baby voice is for you ----------
  if (s === "N") {
    const end = f >= BEAT.foryou;
    out.push(you(f, [0.38, 0.45, -2.9], { mode: "sit", expr: end ? "smile_closed" : "smile", look: -0.5, armL: end ? "out" : undefined, blush: end ? 0.4 : 0 }));
    out.push(catA("mineN", [-0.42, 0.55, -3.15], { c: K.FUR.you, phase: tailPh(f), look: 0.75, blink: blinkAt(f, 8), meow: Math.max(meowAt(f, BEAT.baby - 4, 20), meowAt(f, 1262, 16)) * 0.7, expr: end ? "happy" : "neutral" }, 0.66));
    push(out, bub("mN", "mew", f, BEAT.baby - 2, 34, [-0.6, 1.4, -3.05], 0.26, -1, "#ffffff", 120));
    if (end) for (let i = 0; i < 3; i++) { const t = clamp((f - BEAT.foryou - i * 5) / 22); if (t > 0) out.push(fx("h" + i, "h", K.heart(), [-0.1 + (i - 1) * 0.28, 1.45 + 0.35 * t + 0.05 * i, -3.0], 0.2 * Math.min(1, t * 4), 300, 280)); }
  }
  return out;
};

export const hudAt = (f) => {
  const out = [];
  const pop = (t0) => 1 + 0.1 * Math.max(0, 1 - (f - t0) / 6);
  if (f < 76) out.push({ text: "SINGING\nCATS?", y: 260, size: 150, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 124 && f < 176) out.push({ text: "EVERY\nMORNING", y: 250, size: 120, color: "#ffe066", scale: pop(124) });
  if (f >= 180 && f < 230) out.push({ text: "OTHER CATS?", y: 240, size: 110, scale: pop(180) });
  if (f >= BEAT.silence && f < 268) out.push({ text: "SILENCE.", y: 240, size: 140, color: "#bfe4ff", scale: pop(BEAT.silence) });
  if (f >= 300 && f < 378) out.push({ text: "ALMOST\nNEVER", y: 240, size: 140, color: "#ffe066", scale: pop(300) });
  if (f >= BEAT.smell && f < 457) { const w = ["SMELL"]; if (f >= BEAT.look) w.push("LOOK"); if (f >= BEAT.touch) w.push("TOUCH"); out.push({ text: w.join("\n"), y: 300, size: 110, color: "#ffffff", scale: pop(f >= BEAT.touch ? BEAT.touch : f >= BEAT.look ? BEAT.look : BEAT.smell) }); }
  if (f >= BEAT.who && f < 520) out.push({ text: "WHO IS THE\nMEOW FOR?", y: 250, size: 116, scale: pop(BEAT.who) });
  if (f >= 520 && f < 640) { out.push({ text: "CATS\nOR YOU?", y: 250, size: 140, color: "#ffe066", scale: pop(520) }); if (f >= BEAT.guess) out.push({ text: "GUESS IN THE COMMENTS", y: 470, size: 64, scale: pop(BEAT.guess) }); }
  if (f >= BEAT.rewind && f < 693) out.push({ text: "<< REWIND", y: 260, size: 130, color: "#9fe8ff", scale: pop(BEAT.rewind) });
  if (f >= 735 && f < 797) out.push({ text: "TINY KITTEN", y: 240, size: 120, color: "#ffb3d1", scale: pop(735) });
  if (f >= 806 && f < 864) out.push({ text: "\"MUM!\"", y: 240, size: 130, scale: pop(806) });
  if (f >= BEAT.grow && f < 928) out.push({ text: "GROWN UP:\nNO MORE MEWS", y: 250, size: 110, scale: pop(BEAT.grow) });
  if (f >= 935 && f < 1007) out.push({ text: "FERAL CATS", y: 230, size: 120, color: "#ffe066", scale: pop(935) });
  if (f >= 972 && f < 1007) out.push({ text: "ALMOST SILENT", y: 380, size: 84, scale: pop(972) });
  if (f >= BEAT.learned && f < 1075) out.push({ text: "IT LEARNED", y: 240, size: 130, color: "#ffe066", scale: pop(BEAT.learned) });
  if (f >= BEAT.sci && f < 1286) { out.push({ text: "SCIENTISTS THINK:", y: 220, size: 80, scale: pop(BEAT.sci) }); if (f >= BEAT.baby) out.push({ text: "A BABY VOICE\nFOR HUMANS", y: 380, size: 110, color: "#ffb3d1", scale: pop(BEAT.baby) }); }
  if (f >= BEAT.foryou) out.push({ text: "FOR YOU.", y: 270, size: 170, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - BEAT.foryou) / 6) });
  return out;
};
