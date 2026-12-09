// "The World's Top Artist Used to Bag Your Groceries" — 1247 frames (41.6 s), Jarnathan v3 voice.
// The artist is never drawn: a generic college kid in an apron. No logos, app UI, album art; names in words only.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1247;
const X1 = 1000, X2 = 2000, X3 = 3000, X4 = 4000;
export const SHOTS = [
  { id: "A", a: 0, b: 187, light: "night", sunAt: [0, 0, -1], shadowR: 7 },
  { id: "B", a: 188, b: 333, light: "day", sunAt: [X1, 0, -3], shadowR: 14 },
  { id: "C", a: 334, b: 416, light: "interior", sunAt: [X2, 0, -1], shadowR: 7 },
  { id: "C2", a: 417, b: 457, light: "interior", sunAt: [X2, 0, -1], shadowR: 5 },
  { id: "D", a: 458, b: 489, light: "candle", sunAt: [X3, 0, -1], shadowR: 6 },
  { id: "D2", a: 490, b: 567, light: "candle", sunAt: [X3, 0, -1], shadowR: 5 },
  { id: "E", a: 568, b: 667, light: "night", sunAt: [0, 0, -1], shadowR: 6 },
  { id: "F", a: 668, b: 748, light: "candle", sunAt: [X3, 0, -1], shadowR: 6 },
  { id: "G", a: 749, b: 832, light: "candle", sunAt: [X3, 0, -1], shadowR: 7 },
  { id: "H", a: 833, b: 969, light: "night", sunAt: [X4, 0, -2], shadowR: 12 },
  { id: "I", a: 970, b: 1109, light: "night", sunAt: [X4, 0, -2], shadowR: 9 },
  { id: "J", a: 1110, b: 1194, light: "interior", sunAt: [X2, 0, -1], shadowR: 7 },
  { id: "L", a: 1195, b: 1246, light: "interior", sunAt: [X2, 0, -1], shadowR: 5 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [187.5, 567.5, 832.5, 1109.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { groc: 150, bunny: 424, sc: 531, million: 706, signs: 798, bill: 926, golds: [1001, 1017, 1033, 1056, 1072], nice: 1126, stream: 1215 };
const KICKS = [{ f: 64, a: 0.3 }, { f: BEAT.bunny, a: 0.4 }, { f: BEAT.million, a: 0.5 }, { f: BEAT.signs, a: 0.45 }, { f: BEAT.bill, a: 0.7 }, ...BEAT.golds.map((g, i) => ({ f: g, a: i === 4 ? 0.6 : 0.25 }))];
export const worldAt = (f) => ({});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.55, 1.45, 1.9], [-0.15, 1.5, -1.0], 42, 2), C(120, [0.45, 1.5, 1.6], [-0.15, 1.55, -1.0], 40, 0, ss), C(187, [0.35, 1.5, 1.35], [-0.15, 1.6, -1.0], 38, -2, ss)],
  B: [C(188, [X1 + 1.5, 5.5, 14], [X1, 2.6, -5], 50, 0), C(333, [X1 + 0.8, 2.6, 8.5], [X1, 2.2, -5], 48, -1, ss)],
  C: [C(334, [X2 + 0.6, 2.0, 4.2], [X2 - 0.1, 1.3, -1.2], 46, 0), C(416, [X2 + 0.5, 1.9, 3.7], [X2 - 0.1, 1.35, -1.2], 45, 1, ss)],
  C2: [C(417, [X2 - 0.05, 1.75, 1.2], [X2 - 0.15, 1.75, -1.6], 42, 0), C(430, [X2 - 0.08, 1.78, 0.9], [X2 - 0.15, 1.78, -1.6], 40, 3, easeOut), C(457, [X2 - 0.1, 1.78, 0.75], [X2 - 0.15, 1.78, -1.6], 38, 2, ss)],
  D: [C(458, [X3 + 0.4, 1.7, 2.6], [X3, 1.45, -1.0], 44, 0), C(489, [X3 + 0.3, 1.65, 2.2], [X3, 1.45, -1.0], 42, 1, ss)],
  D2: [C(490, [X3 + 0.05, 1.5, 1.35], [X3, 1.5, 0.0], 40, 0), C(567, [X3 + 0.02, 1.5, 1.15], [X3, 1.5, 0.0], 39, -2, ss)],
  E: [C(568, [0.25, 1.65, 1.2], [-0.1, 1.65, -1.0], 40, 0), C(667, [0.18, 1.66, 0.95], [-0.1, 1.7, -1.0], 37, 2, ss)],
  F: [C(668, [X3 + 0.4, 1.9, 3.3], [X3, 1.9, -1.0], 46, 0), C(706, [X3 + 0.3, 1.9, 3.0], [X3, 1.9, -1.0], 46, -3, easeOut), C(748, [X3 + 0.25, 1.85, 2.8], [X3, 1.9, -1.0], 45, -1, ss)],
  G: [C(749, [X3 + 0.9, 2.1, 4.4], [X3 + 0.4, 1.35, -1.0], 48, 0), C(832, [X3 + 0.7, 1.9, 3.8], [X3 + 0.4, 1.4, -1.0], 46, 2, ss)],
  H: [C(833, [X4 + 0.5, 2.6, 9.5], [X4, 3.2, -4], 50, 0), C(926, [X4 + 0.3, 2.4, 7.0], [X4, 3.3, -4], 48, 0, ss), C(940, [X4 + 0.25, 2.3, 6.4], [X4, 3.3, -4], 48, -3, easeOut), C(969, [X4 + 0.2, 2.3, 6.1], [X4, 3.3, -4], 47, -2, ss)],
  I: [C(970, [X4 - 0.3, 2.2, 5.2], [X4, 2.9, -3], 46, 0), C(1109, [X4 + 0.2, 2.3, 4.3], [X4, 3.0, -3], 44, 2, ss)],
  J: [C(1110, [X2 + 0.9, 2.0, 4.0], [X2 - 0.05, 1.35, -1.2], 46, 0), C(1194, [X2 + 0.7, 1.85, 3.4], [X2 - 0.05, 1.4, -1.2], 44, -1, ss)],
  L: [C(1195, [X2 + 0.05, 1.75, 1.3], [X2 - 0.15, 1.75, -1.6], 42, 0), C(1246, [X2 + 0.0, 1.78, 0.85], [X2 - 0.15, 1.8, -1.6], 37, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.9, 10]], B: [[188, 0, 0]], C: [[334, 4.6, 6]], C2: [[417, 2.8, 12], [457, 2.4, 13]], D: [[458, 3.6, 8]], D2: [[490, 1.35, 6]], E: [[568, 2.2, 12], [667, 1.9, 13]],
  F: [[668, 4.3, 6]], G: [[749, 5.0, 4]], H: [[833, 0, 0]], I: [[970, 0, 0]], J: [[1110, 4.8, 6]], L: [[1195, 2.9, 12], [1246, 2.4, 14]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const APRON = K.apron();
const you = (f, pos, opt = {}) => person("you", K.YOU_NOW, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const bagger = (f, pos, opt = {}) => person("bag", K.BAGGER, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: APRON, kx: "ap", ...opt });
const bagger2 = (f, pos, opt = {}) => person("bag2", K.BAGGER2, pos, { seed: 11, blink: blinkAt(f, 11), tilt: br(f, 11), after: K.apron("#e2453c"), kx: "ap2", ...opt });

const checkout = (out, f, who, s0) => {
  // bags filling on the belt
  const n = clamp(Math.floor((f - s0) / 22) + 1, 1, 3);
  for (let i = 0; i < n; i++) out.push(fx("bg" + i, "bg" + i, K.bag(1), [X2 - 0.85 + i * 0.4, 0.94, -0.85], 0.42 * pop(f, s0 + i * 22, 6), 300, 360));
  const hold = Math.floor((f - s0) / 11) % 2 === 0;
  out.push(who(f, [X2 - 0.15, 0, -1.65], { expr: "smile", armR: hold ? "hold" : "out", heldR: hold ? K.bagHeld : undefined, kx2: hold, look: 0.25 }));
};

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, [-0.15, 0, -0.9], { expr: f < BEAT.groc ? "grin" : "shock", armR: "hold", heldR: K.phoneHeld(1), kx: "ph", look: f < 60 ? -0.25 : 0 }));
  if (s === "B") {
    const w = walk(f, 188, 1.0);
    out.push(you(f, [X1 + 0.7, 0, 3.2 - Math.min(w.dist, 4)], { mode: w.dist < 4 ? "stroll" : "stand", phase: w.phase, expr: "smile", look: 0 }));
  }
  if (s === "C" || s === "C2") {
    checkout(out, f, (ff, pos, o) => bagger(ff, pos, { ...o, kx: "ap" + (o.kx2 ? "h" : "") }), 334);
    if (s === "C") out.push(you(f, [X2 + 0.75, 0, 0.35], { expr: "smile_closed", look: -0.5, armL: "hip" }));
  }
  if (s === "D") out.push(bagger(f, [X3 + 0.05, 0, -1.0], { expr: "smile_closed", armR: "hold", heldR: K.phoneHeld(0.6), kx: "aph", look: 0.25 }));
  if (s === "D2") {
    const t = ramp(f, 496, 540, (x) => x);
    out.push(fx("up", "up" + q(t, 0.05), K.uploadPhone(t >= 1 ? 1 : t), [X3, 0.95, 0.0], 1.1, 600, 1100));
    burstAt(out, "bD", f, 541, [X3, 1.1, 0.05], 1.2, "#fff3b0", 12);
  }
  if (s === "E") out.push(you(f, [-0.1, 0, -1.0], { expr: f < 621 ? "nervous" : "grin", armR: "hold", heldR: K.phoneHeld(1), kx: "ph", look: f < 621 ? 0.25 : 0, headTilt: f < 621 ? 4 : 0 }));
  if (s === "F") {
    out.push(bagger(f, [X3 + 0.0, 0, -1.0], { expr: f < BEAT.million ? "smile_closed" : "shock", armR: "hold", heldR: K.phoneHeld(1), armL: f >= BEAT.million ? "raise" : undefined, kx: "aph", look: 0 }));
    const n = Math.round(1000000 * Math.pow(clamp(ramp(f, 672, BEAT.million, (x) => x)), 3));
    const label = n.toLocaleString("en-US");
    out.push(fx("cnt", "cnt" + label, K.counter(label, f >= BEAT.million ? "#b8f08a" : "#ffe066"), [X3, 2.4, -0.6], 0.5 * pop(f, 668, 6), 900, 300));
    burstAt(out, "bF", f, BEAT.million, [X3, 2.4, -0.55], 1.8, "#fff3b0", 14);
  }
  if (s === "G") {
    const w = walk(f, 749, 1.0); const x = Math.max(X3 + 2.6 - w.dist, X3 + 1.0), moving = x > X3 + 1.0;
    out.push(bagger(f, [X3 - 0.2, 0, -1.2], { expr: f < BEAT.signs ? "neutral" : "laugh", armL: f >= BEAT.signs ? "up" : undefined, look: 0.5 }));
    out.push(person("boss", K.BOSS, [x, 0, -0.4], { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), mode: moving ? "stroll" : "stand", phase: w.phase, expr: "grin", armR: moving ? undefined : "out", look: -0.5 }));
    if (f >= 780) out.push(fx("ct", "ct", K.contract(), [X3 + 0.45, 1.05, -0.1], 0.36 * pop(f, 780, 7), 400, 300, { roll: 0.06 }));
    burstAt(out, "bG", f, BEAT.signs, [X3 + 0.45, 1.0, -0.05], 0.9, "#fff3b0", 14);
  }
  if (s === "H") {
    const k = pop(f, 851, 8), g = 1 + 0.25 * ramp(f, BEAT.bill - 4, BEAT.bill + 6, back);
    if (f >= 851) out.push(fx("big", "big" + (f >= BEAT.bill ? 1 : 0), K.counter("19,500,000,000", f >= BEAT.bill ? "#b8f08a" : "#ffe066"), [X4, 3.3, -3.6], 1.5 * k * g, 900, 300));
    burstAt(out, "bH", f, BEAT.bill, [X4, 3.3, -3.5], 5, "#fff3b0", 18);
  }
  if (s === "I") {
    const yrs = [2020, 2021, 2022, 2025, 2026];
    const pos = [[-0.85, 3.9], [0.85, 3.9], [-0.85, 2.3], [0.85, 2.3], [0, 3.1]];
    yrs.forEach((y, i) => { const t0 = BEAT.golds[i]; if (f < t0 - 3) return; const big = i === 4 ? 1.25 : 1;
      out.push(fx("g" + i, "g" + i, K.gold1(y), [X4 + pos[i][0], pos[i][1] - 0.7, -3 + (i === 4 ? 0.3 : 0)], 1.25 * big * pop(f, t0 - 3, 7), 360, 440, { roll: i === 4 ? 0 : (i % 2 ? -0.06 : 0.06) })); });
    burstAt(out, "bI", f, BEAT.golds[4], [X4, 2.5, -2.6], 4, "#fff3b0", 18);
  }
  if (s === "J" || s === "L") {
    checkout(out, f, (ff, pos, o) => bagger2(ff, pos, { ...o, kx: "ap2" + (o.kx2 ? "h" : "") }), 1110);
    if (s === "J") out.push(you(f, [X2 + 0.75, 0, 0.35], { expr: f < BEAT.nice ? "smile_closed" : "smile", look: -0.5, armR: f >= BEAT.nice ? "out" : undefined }));
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 62) out.push({ text: "YOUR #1\nARTIST?", y: 270, size: 170, color: "#ffe066", alpha: f < 55 ? 1 : 1 - (f - 55) / 7, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 64 && f < 184) out.push({ text: "BAGGED YOUR\nGROCERIES", y: 260, size: 130, color: "#ffe066", alpha: fade(64, 184), scale: pp(64) });
  if (f >= 190 && f < 240) out.push({ text: "2016", y: 270, size: 220, alpha: fade(190, 240), scale: pp(190) });
  if (f >= 226 && f < 330) out.push({ text: "VEGA BAJA,\nPUERTO RICO", y: 260, size: 110, alpha: fade(244, 330), scale: pp(244) });
  if (f >= BEAT.bunny && f < 456) out.push({ text: "BAD BUNNY", y: 250, size: 150, color: "#ffe066", alpha: fade(BEAT.bunny, 456), scale: pp(BEAT.bunny) });
  if (f >= 498 && f < 565) out.push({ text: "SOUNDCLOUD", y: 230, size: 140, alpha: fade(498, 565), scale: pp(498) });
  if (f >= 570 && f < 666) out.push({ text: "HIS STREAMS\nTHIS YEAR?", y: 250, size: 130, color: "#ffe066", alpha: fade(570, 666), scale: pp(570) });
  if (f >= 621 && f < 666) out.push({ text: "COMMENT A NUMBER", y: 520, size: 80, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(621, 666), scale: pp(621) });
  if (f >= BEAT.million && f < 746) out.push({ text: "1 MILLION\nPLAYS", y: 220, size: 140, color: "#b8f08a", alpha: fade(BEAT.million, 746), scale: pp(BEAT.million) });
  if (f >= BEAT.signs && f < 830) out.push({ text: "SIGNED!", y: 260, size: 170, color: "#ffe066", alpha: fade(BEAT.signs, 830), scale: pp(BEAT.signs) });
  if (f >= 835 && f < 880) out.push({ text: "THIS YEAR", y: 250, size: 150, alpha: fade(835, 880), scale: pp(835) });
  if (f >= BEAT.bill && f < 967) out.push({ text: "19.5 BILLION\nSTREAMS", y: 250, size: 130, color: "#b8f08a", alpha: fade(BEAT.bill, 967), scale: pp(BEAT.bill) });
  if (f >= BEAT.golds[4] && f < 1107) out.push({ text: "WORLD #1\nFIVE TIMES", y: 240, size: 130, color: "#ffe066", alpha: fade(BEAT.golds[4], 1107), scale: pp(BEAT.golds[4]) });
  if (f >= 1112 && f < 1192) out.push({ text: "BE NICE TO\nYOUR BAGGER", y: 250, size: 120, alpha: fade(1112, 1192), scale: pp(1112) });
  return out;
};
