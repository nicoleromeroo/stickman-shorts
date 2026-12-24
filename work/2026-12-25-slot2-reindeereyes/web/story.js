// Reindeer Eyes Turn Blue for Christmas — 1331 frames (44.36 s), Jarnathan v3 voice. KNOWN-THING (slot2), YOU video.
// True: reindeer eye-shine is gold in summer, deep blue in winter (NatGeo, UCL, Science News). Disputed: the mechanism
// (pressure squeezes the collagen fibres of the tapetum) and how much it helps -> said as "Scientists think" / "seem to".
// YOU = a teen (yellow tee in summer, red puffer + teal beanie in the Arctic) with a torch. Generic reindeer, dark noses.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { TX, EX } from "./world.js";
export const FRAMES = 1331;
const S = (id, a, b, set, light, sunAt, shadowR = 8) => ({ id, a, b, set, light, sunAt, shadowR });
const YF = [-0.29, 0, -0.08], YT = [TX, 0, 0];
export const SHOTS = [
  S("A", 0, 83, "forest", "golden", [0.8, 0, -1.5]), S("A2", 84, 145, "forest", "golden", [1.2, 0, -2.5]),
  S("B", 146, 262, "tundra", "polarblue", [TX, 0, -4], 12), S("C", 263, 357, "tundra", "polarblue", YT), S("D", 358, 503, "tundra", "polarblue", YT, 10),
  S("E", 504, 668, "tundra", "polarblue", [TX, 0, -5], 12),
  S("F", 669, 780, "lab", "void", [EX, 0, -2]), S("G", 781, 896, "lab", "void", [EX, 0, -2]), S("H", 897, 978, "lab", "void", [EX, 0, -2]),
  S("H2", 979, 1129, "tundra", "polarblue", [TX, 0, -2], 12), S("I", 1130, 1234, "tundra", "polarblue", YT), S("J", 1235, 1330, "tundra", "polarblue", [TX + 0.6, 0, -2.6]),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 145.5, 0.85), fl(f, 668.5, 0.55), fl(f, 978.5, 0.55), fl(f, 1234.5, 0.35));
export const B = { gold: 109, guess: 282, red: 306, blue: 318, sun: 446, finds: 527, eyes: 585, deep: 620, mirror: 699, sci: 781, squeeze: 819, refl: 870, scat: 908, dark: 1084, wrong: 1188, last: 1322 };
const KICKS = [{ f: B.red, a: 0.2 }, { f: B.blue, a: 0.2 }, { f: B.deep, a: 0.3 }, { f: B.wrong, a: 0.35 }, { f: B.last - 1, a: 0.3 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const T = (x, y, z) => [TX + x, y, z], E = (x, y, z) => [EX + x, y, z];
// herd in the tundra (E, H2 walk); x offsets, z, flip
const HERD = [[-1.7, -6.6, true], [0.1, -7.6, false], [1.7, -6.0, true], [0.9, -9.8, false], [-2.9, -9.2, false]];
const DF = [2.2, 0, -4.35];   // the summer reindeer
const DJ = T(0.6, 0, -2.6);  // the close-up reindeer in I/J
const CAMS = {
  A: [C(0, [-0.85, 1.6, 2.8], [0.45, 1.45, -1.6], 40, -2), C(83, [-0.75, 1.6, 2.45], [0.45, 1.45, -1.6], 40, 0, ss)],
  A2: [C(84, [DF[0] - 1.1, 1.5, DF[2] + 3.6], [DF[0] - 0.45, 1.35, DF[2]], 40, 1), C(145, [DF[0] - 0.85, 1.45, DF[2] + 2.3], [DF[0] - 0.6, 1.38, DF[2]], 38, -1, ss)],
  B: [C(146, T(2.0, 1.1, 6.5), T(-0.2, 1.8, -6), 46, 2), C(262, T(1.5, 1.2, 5.6), T(-0.2, 1.8, -6), 46, 0, ss)],
  C: [C(263, T(0.25, 1.75, 4.2), T(0, 1.65, 0), 42, 0), C(357, T(0.15, 1.75, 3.8), T(0, 1.68, 0), 42, -1, ss)],
  D: [C(358, T(0.75, 1.05, 4.0), T(0.4, 2.3, -40), 50, 2), C(503, T(0.6, 1.1, 3.5), T(0.3, 2.5, -40), 48, 0, ss)],
  E: [C(504, T(-1.5, 1.8, 1.8), T(-1.4, 1.4, -7), 42, 0), C(590, T(-1.4, 1.8, 1.6), T(0.2, 1.4, -7), 42, 1, ss), C(632, T(-1.2, 1.75, 1.4), T(0.5, 1.4, -7), 42, 0, ss), C(668, T(1.0, 1.42, -3.4), T(1.07, 1.36, -6.0), 36, 3, ss)],
  F: [C(669, E(0, 1.6, 4.4), E(0, 1.6, -2), 40, 0), C(745, E(0, 1.6, 4.0), E(0, 1.6, -2), 40, 0, ss), C(780, E(0.35, 1.6, 3.3), E(0.45, 1.6, -2), 40, 2, ss)],
  G: [C(781, E(0.0, 1.6, 3.6), E(0.02, 1.6, -2), 40, 0), C(896, E(0.08, 1.6, 3.2), E(0.1, 1.6, -2), 40, -2, ss)],
  H: [C(897, E(0.4, 1.6, 2.6), E(0.4, 1.6, -2), 40, 0), C(978, E(0.1, 1.6, 4.2), E(0.1, 1.6, -2), 40, 1, ss)],
  H2: [C(979, T(-1.6, 1.3, 5.6), T(-1.4, 1.3, -2), 44, 0), C(1129, T(1.6, 1.35, 5.4), T(1.6, 1.3, -2), 44, 0, ss)],
  I: [C(1130, T(0.35, 1.75, 3.6), T(0.1, 1.65, -0.5), 42, 0), C(B.wrong, T(0.2, 1.75, 3.0), T(0.05, 1.7, -0.5), 42, 0, ss), C(1234, T(0.15, 1.75, 2.8), T(0.05, 1.7, -0.5), 42, -2, ss)],
  J: [C(1235, [DJ[0] + 0.45, 1.45, DJ[2] + 3.2], [DJ[0] + 0.5, 1.4, DJ[2]], 40, 0), C(1300, [DJ[0] + 0.6, 1.38, DJ[2] + 1.6], [DJ[0] + 0.62, 1.36, DJ[2]], 38, 2, ss), C(1330, [DJ[0] + 0.62, 1.36, DJ[2] + 1.35], [DJ[0] + 0.63, 1.35, DJ[2]], 37, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.9, 10]], A2: [[84, 3.6, 8], [145, 2.4, 10]], B: [[146, 0, 0]], C: [[263, 3.6, 8]], D: [[358, 3.6, 5]], E: [[504, 8.5, 4], [632, 8.5, 4], [668, 2.6, 9]],
  F: [[669, 0, 0]], G: [[781, 0, 0]], H: [[897, 0, 0]], H2: [[979, 0, 0]], I: [[1130, 3.6, 8], [1234, 2.9, 10]], J: [[1235, 3.2, 8], [1300, 1.6, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

// ---------- torch beam ----------
const HANDF = [0.13, 1.28, 0.04], HANDT = T(0.42, 1.28, 0.12);
const sweepX = (f) => lerp(-3.2, 2.4, ramp(f, 520, 600, ss));
export const worldAt = (f) => {
  const id = shotAt(f).id, w = {};
  if (id === "A" || id === "A2") w.beam = { o: HANDF, t: [DF[0] + 0.65, 1.3, DF[2]], r: 0.55, a: id === "A" ? ramp(f, 0, 6) : 1 };
  if (id === "E" && f >= 510) w.beam = { o: HANDT, t: T(sweepX(f), 1.3, -7), r: 0.9, a: ramp(f, 510, 518) };
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const TON = K.torch(true), TOFF = K.torch(false), BEAN = K.beanie();
const youS = (f, o = {}) => person("youS", K.YOU_SUMMER, YF, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, ...o });
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, after: BEAN, ...o });
const deer = (id, pos, o, h = 2.4, extra = {}) => {
  const oo = { ...o, phase: o.phase == null ? undefined : q(o.phase, 0.0625), gk: q(o.gk ?? 0, 0.05), blink: q(o.blink ?? 0, 0.5) };
  return { id, key: id + JSON.stringify(oo), draw: K.reindeer(oo), pos, h, cw: 600, ch: 700, k: 1.1, base: 0.02, ...extra };
};
const FL = Array.from({ length: 30 }, (_, i) => ({ x: ((i * 0.618) % 1) * 4.4 - 2.2, z: -2.5 + ((i * 0.37) % 1) * 4.4, sp: 0.005 + ((i * 0.29) % 1) * 0.004, y0: (i * 0.53) % 1, s: 0.03 + ((i * 0.43) % 1) * 0.035 }));
const snow = (out, f, o) => FL.forEach((c, i) => out.push(fx("sn" + i, "sn", K.flake(), [o[0] + c.x + 0.12 * Math.sin(f * 0.05 + i), o[1] + 3.4 - ((c.y0 + f * c.sp) % 1) * 3.8, o[2] + c.z], c.s, 80, 80)));
const spark = (out, f, f0, at, n, R, dur = 22, size = 0.2, id = "sp", col = ["#fff4c0", "#ffd84a"]) => { for (let i = 0; i < n; i++) { const t = (f - f0 - (i % 3)) / dur; if (t < 0 || t > 1) continue; const a = i * 2.4; out.push(fx(id + i, id + (i % 2), K.sparkle(col[i % 2]), [at[0] + Math.cos(a) * R * easeOut(t), at[1] + Math.sin(a) * R * easeOut(t), at[2] + 0.1], size * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)), 400, 400, { roll: t * 2 + i, tint: "#ffffff" })); } };
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const BLUEC = "#3f8cff", GOLDC = "#ffb52e";

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(youS(f, { expr: f < 40 ? "smile" : "grin", look: 0.5, armR: "out", heldR: TON, armL: "hip", kx: "t" }));
  if (s === "A" || s === "A2") {
    const gk = ramp(f, 101, 110, back);
    out.push(deer("dS", DF, { flip: true, glow: GOLDC, gk, look: -0.5 }, 2.4, { tint: gk > 0.05 ? "#fff4e8" : undefined }));
    if (s === "A2") { out.push(youS(f, { expr: "smile", look: 0.75, armR: "out", heldR: TON, armL: "hip", kx: "t" }));
      spark(out, f, 104, [DF[0] - 0.62, 1.35, DF[2] + 0.1], 8, 0.4, 20, 0.12, "sg"); }
  }
  if (["B", "C", "D", "E", "H2", "I", "J"].includes(s)) snow(out, f, s === "H2" ? T(lerp(-1.5, 1.5, (f - 979) / 150), 0, 0.5) : s === "J" ? T(0.6, 0, -1) : T(0, 0, 0.6));
  if (s === "B") { out.push(you(f, YT, { expr: "neutral", look: -0.5, armR: "hold", heldR: TOFF, armL: "hip", kx: "toff" }));
    HERD.forEach(([x, z, fp], i) => out.push(deer("h" + i, T(x, 0, z), { flip: fp, blink: blinkAt(f, 30 + i) }))); }
  if (s === "C") {
    const rd = pop(f, B.red), bl = pop(f, B.blue);
    out.push(you(f, YT, { expr: f < B.guess ? "neutral" : "grin", look: f < B.red ? 0 : f < B.blue ? -0.75 : 0.75, headTilt: f >= B.guess ? 4 : 0, armR: "hip", armL: f >= B.guess ? "face" : "hip" }));
    if (rd > 0.02) out.push(fx("qr", "qr", K.qmark("#ff5a5a"), T(-0.48, 1.62, 0.25), 0.5 * rd, 300, 300, { tint: "#ffffff", roll: 0.1 * Math.sin(f * 0.1) }));
    if (bl > 0.02) out.push(fx("qb", "qb", K.qmark("#5aa8ff"), T(0.48, 1.62, 0.25), 0.5 * bl, 300, 300, { tint: "#ffffff", roll: -0.1 * Math.sin(f * 0.1) }));
  }
  if (s === "D") { const sh = f >= B.sun;
    out.push(you(f, YT, { expr: sh ? "nervous" : "neutral", look: -0.5, headTilt: sh ? 2 * Math.sin(f * 0.9) : 0, armR: "hold", heldR: TOFF, armL: sh ? "hold" : "hip", kx: "toff" }));
    if (sh) out.push(fx("shv", "shv", K.shiver(), T(0, 1.7, 0.05), 0.75, 300, 220, { tint: "#ffffff" })); }
  if (s === "E") {
    out.push(you(f, YT, { expr: f < B.eyes ? "neutral" : "shock", look: 0.25, armR: "out", heldR: TON, armL: "hip", kx: "ton" }));
    HERD.forEach(([x, z, fp], i) => { const t0 = Math.max(566, 520 + 80 * clamp((x + 0.3 + 3.2) / 5.6)) + i * 3;
      const gk = ramp(f, t0, t0 + 8, back);
      out.push(deer("h" + i, T(x, 0, z), { flip: fp, glow: BLUEC, gk, look: fp ? 0.5 : -0.5 }, 2.4, { tint: gk > 0.05 ? "#e8efff" : undefined })); });
    if (f >= B.deep) spark(out, f, B.deep, T(1.7 - 0.62, 1.35, -5.9), 8, 0.4, 20, 0.12, "sb", ["#cfe6ff", "#6ab4ff"]);
  }
  if (s === "F" || s === "G" || s === "H") {
    const o = { sq: 0, ray: 1, out: 0, sc: 0, label: 0 };
    if (s === "F") { o.ray = ramp(f, 676, 700, (t) => clamp(t)); o.label = pop(f, B.mirror, 8); o.out = ramp(f, 708, 740, (t) => clamp(t)); }
    if (s === "G") { o.label = 1; o.sq = ramp(f, 800, B.refl, ss); }
    if (s === "H") { o.label = 1; o.sq = 1; o.sc = ramp(f, 906, 960, easeOut); }
    const k = Object.fromEntries(Object.entries(o).map(([a, v]) => [a, q(v, 0.04)]));
    out.push(fx("cut", "cut" + JSON.stringify(k), K.eyeCut(k), E(0, 0.55, -2), 2.15, 1000, 1000, { tint: "#ffffff", k: 1 }));
  }
  if (s === "H2") {
    const w = walk(f, 979, 0.9, 1.6), d = w.dist;
    HERD.slice(0, 4).forEach(([x, z], i) => out.push(deer("h" + i, T(-2.6 + x * 0.6 + d, 0, -2.4 - i * 0.7 - (z + 6) * 0.15), { flip: false, phase: w.phase + i * 0.23, glow: BLUEC, gk: 0.6, mouth: "smile" })));
    const yw = walk(f, 979, 0.75, 1.8);
    out.push(you(f, T(-2.6 + yw.dist, 0, 0.2), { expr: "nervous", look: 0.5, mode: "stroll", phase: yw.phase, armR: "out", heldR: TOFF, armL: "out", headTilt: 4 * Math.sin(f * 0.2), kx: "toff" }));
  }
  if (s === "I") {
    const wr = f >= B.wrong;
    out.push(you(f, YT, { expr: wr ? "shock" : Math.floor(f / 9) % 2 ? "laugh" : "grin", look: wr ? 0.5 : 0, headTilt: wr ? 0 : 4 * Math.sin(f * 0.15), armR: "hold", heldR: K.sheet, armL: wr ? "face" : "hold", kx: "sh" }));
    out.push(deer("dJ", DJ, { flip: false, look: -0.5, blink: blinkAt(f, 41) }));
    if (!wr) for (let i = 0; i < 4; i++) { const t = ((f - 1130 + i * 12) % 48) / 48; out.push(fx("nt" + i, "nt" + (i % 3), K.note(i), T(-0.45 + 0.3 * i + 0.1 * Math.sin(f * 0.1 + i), 2.0 + 0.6 * t, 0.2), 0.22, 200, 200, { tint: "#ffffff", roll: 0.2 * Math.sin(f * 0.1 + i) })); }
  }
  if (s === "J") {
    const gk = 0.85 + 0.45 * ramp(f, B.last - 4, B.last + 2, back) + 0.04 * Math.sin(f * 0.2);
    out.push(deer("dJ", DJ, { flip: false, glow: BLUEC, gk, look: 0, blink: f < 1300 ? blinkAt(f, 41) : 0 }, 2.4, { tint: "#e8efff" }));
    spark(out, f, B.last - 2, [DJ[0] + 0.63, 1.35, DJ[2] + 0.15], 9, 0.35, 22, 0.1, "sj", ["#cfe6ff", "#6ab4ff"]);
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 66) out.push({ text: "REINDEER\nEYES?", y: 285, size: 160, color: "#ffe066", alpha: f < 60 ? 1 : 1 - (f - 60) / 6 });
  put(B.gold, 145, "GOLD", { size: 200, color: "#ffb52e" });
  put(160, 262, "AT\nCHRISTMAS?", { size: 140, y: 285 });
  put(B.guess, 357, "RED OR BLUE?", { size: 140, color: "#ffffff", box: "rgba(20,12,30,0.78)" });
  if (f >= 300 && f < 357) out.push({ text: "COMMENT YOUR GUESS", y: 420, size: 62, color: "#b8f08a", alpha: fade(300, 357) });
  put(372, 426, "ARCTIC\nDECEMBER", { size: 140, y: 285 });
  put(B.sun, 503, "NO SUNRISE", { size: 140 });
  put(B.deep, 668, "DEEP BLUE", { size: 170, color: "#7ab8ff" });
  put(705, 780, "A MIRROR\nIN THE EYE", { size: 130, y: 285 });
  put(B.sci, 851, "SCIENTISTS\nTHINK...", { size: 130, y: 285, color: "#ffffff" });
  put(B.refl, 896, "SQUEEZED\n= BLUE", { size: 140, y: 285, color: "#7ab8ff" });
  put(B.scat, 978, "BLUE\nSCATTERS", { size: 140, y: 285, color: "#7ab8ff" });
  put(1002, 1129, "SEE BETTER\nIN THE DARK", { size: 130, y: 285 });
  put(B.wrong, 1234, "WRONG\nBODY PART", { size: 140, y: 285, color: "#ff8a7a" });
  put(1242, END, "NOT THE\nNOSE...", { size: 140, y: 285, color: "#ffffff" });
  return out;
};
