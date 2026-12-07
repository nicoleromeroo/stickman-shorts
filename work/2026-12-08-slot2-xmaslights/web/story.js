// "The Christmas Tree That Was a Fire Hazard" — 1355 frames (45.2 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1355;
const X1 = 1000, X2 = 2000, X3 = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 86, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
  { id: "B", a: 87, b: 198, light: "candle", sunAt: [X1, 0, -1], shadowR: 8 },
  { id: "C", a: 199, b: 304, light: "candle", sunAt: [X1 - 0.6, 0, -1.3], shadowR: 5 },
  { id: "D", a: 305, b: 393, light: "candle", sunAt: [X1, 0, -1], shadowR: 8 },
  { id: "E", a: 394, b: 508, light: "night", sunAt: [X2, 0, -5], shadowR: 22 },
  { id: "F", a: 509, b: 675, light: "night", sunAt: [X2, 0, -5], shadowR: 12 },
  { id: "G", a: 676, b: 766, light: "candle", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "H", a: 767, b: 863, light: "interior", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "I", a: 864, b: 931, light: "interior", sunAt: [X3, 0, -1], shadowR: 6 },
  { id: "J", a: 932, b: 971, light: "interior", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "J2", a: 972, b: 1063, light: "interior", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "K", a: 1064, b: 1246, light: "interior", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "L", a: 1247, b: 1354, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [86.5, 393.5, 1063.5, 1246.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { plug: 13, fire: 177, burning: 239, np1: 305, np2: 344, np3: 370, ny: 479, edison: 594, guess: 676, eighty: 767, red: 794, white: 809, blue: 838, spin: 864, write: 937, stunt: 1038, rich: 1098, pay: 1149, idea: 1341 };
const KICKS = [{ f: BEAT.np1, a: 0.4 }, { f: BEAT.np2, a: 0.4 }, { f: BEAT.np3, a: 0.5 }, { f: BEAT.eighty, a: 0.7 }, { f: BEAT.stunt, a: 0.6 }, { f: BEAT.idea, a: 0.5 }];
const spinAt = (f) => (f < BEAT.spin ? 0 : ((f - BEAT.spin) / 30) * (Math.PI * 2 / 10)); // six turns a minute
const elOnAt = (f) => (f < BEAT.eighty - 3 ? 0 : Math.round(80 * clamp((f - BEAT.eighty + 3) / 10)));
export const worldAt = (f) => ({ nowOn: f >= BEAT.plug + 1, elOn: elOnAt(f), spin: spinAt(f), ladder: f >= 1064 && f < 1247, doorOpen: f >= BEAT.edison - 4 });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.9, 1.55, 2.2], [-0.5, 1.35, -1.2], 40, 2), C(86, [0.75, 1.5, 1.8], [-0.55, 1.35, -1.2], 38, 0, ss)],
  B: [C(87, [X1 + 2.2, 2.4, 3.6], [X1 - 0.3, 1.2, -1.2], 44, 0), C(198, [X1 + 1.5, 1.7, 3.0], [X1 - 0.4, 1.2, -1.2], 42, -1, ss)],
  C: [C(199, [X1 + 0.5, 1.3, 1.7], [X1 - 0.21, 0.9, -0.7], 40, 0), C(304, [X1 + 0.4, 1.2, 1.25], [X1 - 0.21, 0.92, -0.7], 36, 3, ss)],
  D: [C(305, [X1 + 0.9, 1.5, 3.2], [X1 - 0.4, 1.2, -1.2], 42, 0), C(393, [X1 + 0.75, 1.45, 2.8], [X1 - 0.4, 1.2, -1.2], 40, -2, ss)],
  E: [C(394, [X2 + 3, 9, 7], [X2, 3, -8], 46, 0), C(470, [X2 + 2.5, 2.2, 3.4], [X2 - 0.5, 2.0, -6], 44, -1, ss), C(508, [X2 + 2.4, 1.9, 3.0], [X2 - 0.7, 1.8, -6], 43, -1)],
  F: [C(509, [X2 + 1.2, 1.55, -0.6], [X2 - 2.4, 1.4, -4.6], 40, 0), C(590, [X2 + 1.6, 1.6, -0.4], [X2 - 0.6, 1.6, -5.0], 40, 0, ss), C(675, [X2 + 1.9, 1.8, -0.6], [X2 - 0.4, 1.9, -5.4], 44, 2, ss)],
  G: [C(676, [X3 + 0.4, 1.6, 4.6], [X3, 1.5, -0.6], 44, 0), C(766, [X3 + 0.35, 1.55, 4.1], [X3, 1.5, -0.6], 42, -1, ss)],
  H: [C(767, [X3 + 0.35, 1.55, 4.0], [X3, 1.5, -0.8], 42, 0), C(785, [X3 + 0.8, 1.7, 5.2], [X3, 1.45, -0.8], 48, 2, easeOut), C(863, [X3 + 0.6, 1.65, 4.9], [X3, 1.45, -0.8], 47, 0, ss)],
  I: [C(864, [X3 + 2.2, 0.7, 2.2], [X3, 1.5, -1.0], 42, 0), C(931, [X3 - 1.6, 0.8, 2.6], [X3, 1.5, -1.0], 42, -3, ss, [[X3 + 0.4, 0.7, 3.0]])],
  J: [C(932, [X3 - 0.3, 1.8, 2.9], [X3 - 0.7, 1.55, 0.7], 38, 0), C(971, [X3 - 0.35, 1.78, 2.6], [X3 - 0.7, 1.55, 0.7], 36, 1, ss)],
  J2: [C(972, [X3 + 0.2, 1.5, 3.2], [X3, 1.45, 0], 40, 0), C(1063, [X3 + 0.2, 1.5, 2.9], [X3, 1.45, 0], 38, -2, ss)],
  K: [C(1064, [X3 + 0.5, 2.0, 5.6], [X3, 1.6, -0.6], 48, 0), C(1150, [X3 + 0.35, 1.9, 5.2], [X3, 1.6, -0.6], 46, 0, ss), C(1246, [X3 + 0.25, 1.8, 4.8], [X3, 1.6, -0.6], 44, 2, ss)],
  L: [C(1247, [0.7, 1.55, 2.0], [-0.35, 1.4, -0.9], 40, 0), C(1330, [0.5, 1.6, 1.25], [-0.35, 1.5, -0.9], 36, -3, ss), C(1354, [0.45, 1.6, 1.15], [-0.35, 1.52, -0.9], 35, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.0, 10]], B: [[87, 4.8, 0]], C: [[199, 2.6, 9], [304, 2.2, 10]], D: [[305, 1.2, 8]], E: [[394, 9, 0]], F: [[509, 4.5, 6], [590, 5.2, 6]],
  G: [[676, 4.4, 6]], H: [[767, 4.2, 5], [785, 5.5, 0]], I: [[864, 3.5, 4]], J: [[932, 2.3, 11]], J2: [[972, 1.9, 9]], K: [[1064, 5.2, 0], [1150, 4.6, 5]], L: [[1247, 2.9, 9], [1330, 2.2, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const flames = (out, f, cx, cz, s, flare = () => 0, h = 0.16) => {
  K.CANDLES.forEach((_, i) => { const p = K.flameAt(i, cx, cz, s), t = f * 0.5 + i * 1.7, big = flare(i); out.push(fx("fl" + i, "fl" + q(Math.sin(t), 0.5) + q(big, 0.1), K.flame(q(t % 6.28, 0.8), big), [p[0], p[1] - 0.02, p[2]], h * (1 + big), 120, 200)); });
};
const snow = (out, f, c, w, d, top, n, sz = 0.07) => {
  for (let i = 0; i < n; i++) { const r1 = (i * 0.6180339) % 1, r2 = (i * 0.7548777) % 1, sp = 0.025 + 0.02 * r2; const y = top - ((f * sp + r2 * top) % top); out.push(fx("sf" + i, "sf", K.flake(), [c[0] + (r1 - 0.5) * w + 0.15 * Math.sin(f * 0.05 + i), c[1] + y, c[2] + (r2 - 0.5) * d], sz, 100, 100)); }
};
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const youNow = (f, pos, opt = {}) => person("youNow", K.YOU_NOW, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const you82 = (f, pos, opt = {}) => person("you82", K.YOU82, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...opt });
const host = (f, pos, opt = {}) => person("host", K.HOST, pos, { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), ...opt });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    const on = f >= BEAT.plug + 1;
    out.push(youNow(f, [-0.15, 0, -0.75], { expr: on ? (f < 40 ? "smile" : "smile_closed") : "neutral", armR: "hold", heldR: K.plugHeld, look: on ? -0.75 : 0, kx: "plug" }));
    burstAt(out, "bA", f, BEAT.plug + 1, [-1.3, 0.6, -1.4], 2.2, "#fff3b0", 14);
  }
  if (s === "B" || s === "C" || s === "D") {
    const flare = (i) => (s === "B" && f >= BEAT.fire - 2 ? 0.35 * Math.max(0, 1 - (f - BEAT.fire) / 20) : s === "C" && i === 5 && f >= BEAT.burning - 2 ? 0.9 * ramp(f, BEAT.burning - 2, BEAT.burning + 8, back) : 0);
    flames(out, f, X1 - 0.6, -1.3, 0.5, flare, s === "C" ? 0.13 : 0.16);
    if (s === "B" || s === "D") {
      const fam = [[X1 + 0.6, 0, -0.2], [X1 + 1.3, 0, -0.9], [X1 + 0.15, 0, 0.5]];
      K.FAMILY.forEach((o, i) => out.push(person("fam" + i, o, fam[i], { seed: 11 + i, blink: blinkAt(f, 11 + i), tilt: br(f, 11 + i), expr: s === "D" ? "nervous" : f >= BEAT.fire ? "shock" : "smile", look: -0.5, h: i === 2 ? 1.5 : 2.2 })));
    }
    if (s === "C" && f >= BEAT.burning) for (let i = 0; i < 5; i++) { const t = ((f - BEAT.burning + i * 9) % 45) / 45; const p = K.flameAt(5, X1 - 0.6, -1.3, 0.5); out.push(fx("sm" + i, "sm" + q(t, 0.05), K.smoke(t), [p[0] + 0.05 * Math.sin(f * 0.1 + i), p[1] + 0.05 + t * 0.4, p[2] + 0.05], 0.3 + 0.2 * t, 200, 300)); }
    if (s === "D") {
      const papers = [[BEAT.np1, "TOWN GAZETTE", "TREE FIRE!", -0.22, 0.1], [BEAT.np2, "MORNING PAPER", "CANDLES BLAZE", 0.2, -0.12], [BEAT.np3, "CITY NEWS", "TREE ON FIRE", 0.25, 0.05]];
      papers.forEach(([t0, ti, hd, dx, rl], i) => { if (f < t0 - 3) return; const k = pop(f, t0 - 3, 7); out.push(fx("np" + i, "np" + i, K.paper(ti, hd, "fire"), [X1 + 0.41 + dx * 0.3, 1.0 + i * 0.03, 1.55 + i * 0.05], 0.68 * k, 600, 760, { roll: rl + 0.04 * Math.sin(f * 0.05 + i) })); });
    }
  }
  if (s === "E" || s === "F") {
    snow(out, f, s === "E" ? [X2, 0, -2] : [X2 - 0.5, 0, -3], s === "E" ? 14 : 6, s === "E" ? 10 : 5, 6, s === "E" ? 50 : 30, s === "E" ? 0.1 : 0.06);
    const w = walk(f, 470, 1.05);
    const x = Math.min(X2 - 3.9 + w.dist, X2 - 0.75), moving = f >= 470 && x < X2 - 0.75;
    out.push(you82(f, [x, 0.12, -4.4], { mode: moving ? "stroll" : "stand", phase: w.phase, armL: "hold", heldL: K.notepadHeld, expr: f >= BEAT.edison + 4 ? "smile" : "neutral", look: f >= BEAT.edison ? 0.5 : 0, kx: "pad" }));
    if (f >= BEAT.edison - 4) out.push(host(f, [X2 + 0.05, 0.96, -6.35], { expr: "grin", armR: f >= BEAT.edison + 6 ? "out" : undefined, look: -0.5, h: 2.25 * pop(f, BEAT.edison - 4, 6) }));
  }
  if (s === "G" || s === "H") {
    const lit = f >= BEAT.eighty;
    out.push(you82(f, [X3 - 0.45, 0, 1.0], { armL: "hold", heldL: K.notepadHeld, expr: s === "G" ? "neutral" : f < BEAT.eighty + 30 ? "shock" : "laugh", look: 0.5, kx: "pad" }));
    out.push(host(f, [X3 + 0.5, 0, 0.7], { expr: lit ? "grin" : "smile_closed", armL: lit ? "out" : "hip", look: -0.5 }));
    if (false) out.push(fx("qm", "qm", K.qmark(), [X3, 2.95 + 0.05 * Math.sin(f * 0.15), -0.9], 0.7 * pop(f, BEAT.guess + 4, 8), 300, 380));
    burstAt(out, "bH", f, BEAT.eighty, [X3, 0.6, -0.6], 3.0, "#fff3b0", 18);
  }
  if (s === "J") out.push(you82(f, [X3 - 0.7, 0, 0.7], { armL: "hold", heldL: K.notepadHeld, armR: "hold", heldR: K.pencilHeld, expr: "grin", tilt: br(f, 5) + 2 * Math.sin(f * 0.9), look: 0, kx: "write" }));
  if (s === "J2") {
    const st = f >= BEAT.stunt - 2 ? ramp(f, BEAT.stunt - 2, BEAT.stunt + 3, (t) => 1.6 - 0.6 * easeOut(t)) : 0;
    out.push(fx("np4", "np4" + q(st, 0.1), K.paper("CITY NEWS", "ELECTRIC TREE?", "lights", st), [X3 + 0.08, 1.07, 1.3], 0.8 * pop(f, 974, 8), 600, 760, { roll: -0.03 }));
  }
  if (s === "K") {
    out.push(person("rich", K.RICH, [X3 - 0.7, 0, 0.5], { seed: 21, blink: blinkAt(f, 21), tilt: br(f, 21), expr: "smile", look: 0.5 }));
    out.push(person("rich2", K.RICH2, [X3 - 0.35, 0, 1.9], { seed: 22, blink: blinkAt(f, 22), tilt: br(f, 22), expr: "grin", armR: f >= BEAT.pay ? "out" : "hip", look: 0.5 }));
    out.push(person("sparky", K.SPARKY, [X3 + 0.95, 1.28, -0.8], { seed: 23, blink: blinkAt(f, 23), tilt: br(f, 23), expr: "whistle", armL: "raise", look: -0.75, ground: 0 }));
    if (f >= BEAT.pay) for (let i = 0; i < 16; i++) { const t0 = BEAT.pay + i * 5; if (f < t0) continue; const t = f - t0, r1 = (i * 0.618) % 1, r2 = (i * 0.754) % 1; const y = 3.4 - t * 0.04; if (y < 0.1) continue;
      out.push(fx("$" + i, "$" + (i % 2), K.cash(i), [X3 - 1.3 + r1 * 1.4 + 0.15 * Math.sin(t * 0.2 + i), y, 0.6 + (r2 - 0.5) * 1.2], 0.22, 200, 120, { roll: 0.5 * Math.sin(t * 0.15 + i) })); }
  }
  if (s === "L") {
    const on = f >= BEAT.idea - 1;
    out.push(youNow(f, [-0.15, 0, -0.75], { expr: on ? "dazed" : f < 1290 ? "pained" : "nervous", armR: "hold", heldR: K.tangleHeld(on, 1), armL: "hold", heldL: K.tangleHeld(on, 2), tilt: br(f, 3) + (on ? 0 : 2 * Math.sin(f * 0.5)), kx: "tg" + on }));
    burstAt(out, "bL", f, BEAT.idea, [-0.05, 0.85, -0.55], 0.6, "#fff3b0", 12);
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 66) out.push({ text: "LIT WITH\nFIRE?", y: 250, size: 160, color: "#ffe066", alpha: f < 58 ? 1 : 1 - (f - 58) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.fire && f < 196) out.push({ text: "REAL FIRE", y: 250, size: 150, color: "#ffb43a", alpha: fade(BEAT.fire, 196), scale: pp(BEAT.fire) });
  if (f >= 404 && f < 505) out.push({ text: "DECEMBER\n1882", y: 260, size: 140, alpha: fade(404, 505), scale: pp(404) });
  if (f >= BEAT.ny && f < 505) out.push({ text: "NEW YORK", y: 450, size: 96, color: "#ffe066", alpha: fade(BEAT.ny, 505), scale: pp(BEAT.ny) });
  if (f >= 600 && f < 672) out.push({ text: "EDISON'S\nPARTNER", y: 250, size: 110, alpha: fade(600, 672), scale: pp(600) });
  if (f >= BEAT.guess && f < 764) { out.push({ text: "GUESS:\nHOW MANY LIGHTS?", y: 250, size: 98, color: "#ffe066", alpha: fade(BEAT.guess, 764), scale: pp(BEAT.guess) }); out.push({ text: "comment a number", y: 410, size: 60, alpha: fade(684, 764) }); }
  if (f >= BEAT.eighty && f < 800) out.push({ text: "80", y: 270, size: 260, color: "#ffe066", alpha: fade(BEAT.eighty, 800), scale: pp(BEAT.eighty) });
  if (f >= BEAT.red && f < 860) { const cols = ["#ff5a4a", "#ffffff", "#8ab8ff"], txs = ["RED", "WHITE", "BLUE"], ts = [BEAT.red, BEAT.white, BEAT.blue]; ts.forEach((t, i) => { if (f >= t) out.push({ text: txs[i], y: 200 + i * 120, size: 120, color: cols[i], alpha: fade(t, 860), scale: pp(t) }); }); }
  if (f >= 878 && f < 929) out.push({ text: "6 SPINS\nA MINUTE", y: 260, size: 120, alpha: fade(878, 929), scale: pp(878) });
  if (f >= 1078 && f < 1138) out.push({ text: "ONLY THE RICH", y: 250, size: 110, alpha: fade(1078, 1138), scale: pp(1078) });
  if (f >= 1172 && f < 1244) out.push({ text: "UP TO $300\nA TREE", y: 260, size: 130, color: "#b8f08a", alpha: fade(1172, 1244), scale: pp(1172) });
  return out;
};
