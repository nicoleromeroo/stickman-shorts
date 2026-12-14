// Santa's Reindeer Are Probably Girls — 1345 frames (44.8 s), Jarnathan v3 voice. MYTH-FLIP (slot2), YOU video.
// YOU = a teen in a red Christmas jumper in your living room, holding a Christmas card. Tundra at TX, autumn/spring
// meadow at AX, snowy town at night at NX (the sleigh team flies over the roofs).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { TX, AX, NX } from "./world.js";
export const FRAMES = 1345;
const S = (id, a, b, set, light, sunAt, shadowR = 8) => ({ id, a, b, set, light, sunAt, shadowR });
const YP = [0, 0, -1.2];
export const SHOTS = [
  S("A", 0, 86, "room", "interior", YP), S("B", 87, 168, "town", "night", [NX, 0, -10], 20), S("C", 169, 265, "room", "interior", YP),
  S("D", 266, 404, "room", "interior", YP), S("E", 405, 534, "tundra", "winter", [TX, 0, -2.5], 10), S("F", 535, 660, "meadow", "autumn", [AX, 0, -2.5], 10),
  S("G", 661, 738, "tundra", "snow", [TX, 0, -2], 8), S("H", 739, 884, "tundra", "snow", [TX, 0, -2], 8), S("I", 885, 960, "tundra", "winter", [TX, 0, -2.5], 10),
  S("J", 961, 1065, "meadow", "day", [AX, 0, -2.5], 10), S("K", 1066, 1219, "town", "night", [NX, 0, -10], 20), S("L", 1220, 1344, "room", "interior", YP),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [404.5, 534.5, 660.5, 884.5, 960.5, 1065.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.75; };
export const BEAT = { boys: 47, right: 57, big: 87, antlers: 96, sleigh: 138, except: 169, prob: 199, not: 228, bog: 266, girls1: 298, guess: 336, only: 437, girls2: 477, grow: 485,
  autumn: 544, boys2: 570, showing: 595, girls3: 638, dec: 668, worn: 712, fall: 777, off: 785, into: 809, snow: 827, keep: 907, winter: 940, babies: 994, spring: 1049,
  eve: 1081, still: 1126, likely: 1179, girl: 1209, which: 1220, every: 1236, card: 1275, wrong: 1337 };
const KICKS = [{ f: BEAT.not, a: 0.3 }, { f: BEAT.snow, a: 0.4 }, { f: BEAT.girl, a: 0.3 }, { f: BEAT.wrong - 2, a: 0.3 }];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const T3 = (x, y, z) => [TX + x, y, z], A3 = (x, y, z) => [AX + x, y, z], N3 = (x, y, z) => [NX + x, y, z];
const CAMS = {
  A: [C(0, [0.35, 1.75, 1.15], [0.05, 1.72, -1.2], 40, -2), C(86, [0.25, 1.75, 0.85], [0.05, 1.72, -1.2], 38, 0, ss)],
  B: [C(87, N3(-1.5, 1.4, 8), N3(-2.5, 5.5, -12), 52, 2), C(168, N3(-0.5, 1.5, 7.2), N3(1.5, 6.5, -12), 50, -2, ss)],
  C: [C(169, [-0.5, 1.6, 2.2], [0.05, 1.6, -1.2], 44, 0), C(BEAT.not, [-0.2, 1.75, 0.9], [0.05, 1.8, -1.2], 38, 4, easeOut), C(265, [-0.15, 1.75, 0.8], [0.05, 1.8, -1.2], 37, 4, ss)],
  D: [C(266, [0.9, 1.5, 2.6], [0.0, 1.55, -1.4], 46, 0), C(404, [0.6, 1.55, 2.1], [0.0, 1.6, -1.4], 44, -1, ss)],
  E: [C(405, T3(0.4, 1.3, 5.2), T3(0.1, 1.3, -2.5), 44, 0), C(534, T3(-0.1, 1.25, 4.4), T3(-0.2, 1.3, -2.0), 42, 1, ss)],
  F: [C(535, A3(-1.8, 1.2, 4.6), A3(-0.2, 1.3, -2.0), 44, 0), C(660, A3(0.4, 1.2, 4.2), A3(0.2, 1.3, -2.0), 42, -1, ss)],
  G: [C(661, T3(1.2, 1.4, 2.4), T3(0.0, 1.4, -2.0), 40, 0), C(738, T3(0.8, 1.35, 1.9), T3(0.0, 1.45, -2.0), 38, -2, ss)],
  H: [C(739, T3(0.4, 1.5, 2.2), T3(0.1, 1.6, -2.0), 40, 0), C(BEAT.fall, T3(0.3, 1.5, 2.0), T3(0.1, 1.6, -2.0), 40, 0, ss), C(BEAT.snow, T3(0.6, 1.1, 2.6), T3(0.2, 0.9, -2.0), 44, -3, easeOut), C(884, T3(0.7, 1.05, 2.4), T3(0.2, 0.95, -2.0), 43, -3, ss)],
  I: [C(885, T3(-1.0, 1.0, 3.6), T3(-0.3, 1.5, -2.2), 42, 2), C(960, T3(-0.6, 1.0, 3.0), T3(-0.3, 1.55, -2.2), 40, 0, ss)],
  J: [C(961, A3(-0.6, 1.3, 4.8), A3(0.0, 1.1, -2.0), 44, 0), C(1065, A3(0.0, 1.2, 4.0), A3(0.1, 1.1, -2.0), 42, 1, ss)],
  K: [C(1066, N3(1.5, 1.4, 7.5), N3(0.5, 6.0, -12), 52, -2), C(BEAT.likely, N3(0.5, 1.5, 6.4), N3(0.5, 6.4, -12), 48, 0, ss), C(1219, N3(0.3, 1.6, 5.4), N3(0.8, 6.6, -12), 44, 2, ss)],
  L: [C(1220, [0.7, 1.7, 2.0], [0.05, 1.7, -1.2], 42, 0), C(1300, [0.3, 1.75, 1.0], [0.05, 1.75, -1.2], 38, 2, ss), C(1344, [0.2, 1.75, 0.8], [0.05, 1.75, -1.2], 36, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.3, 12]], B: [[87, 0, 0]], C: [[169, 3.3, 8], [BEAT.not, 2.1, 12]], D: [[266, 4.0, 8]], E: [[405, 6.8, 5]], F: [[535, 6.2, 5]], G: [[661, 4.5, 8]], H: [[739, 4.2, 9], [BEAT.snow, 4.6, 7]],
  I: [[885, 5.6, 6]], J: [[961, 6.6, 5]], K: [[1066, 0, 0]], L: [[1220, 3.2, 9], [1344, 2.0, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };
export const worldAt = (f) => ({ spring: shotAt(f).id === "J" });

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: 0, blink: q(opt.blink ?? 0, 0.1), facing: 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, blob: opt.blob, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const you = (f, o = {}) => { const bows = o.bows ?? 0; delete o.bows;
  return person("you", K.YOU, YP, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), armR: "hold", heldR: K.xmasCard(q(bows, 0.1)), kx: "c" + q(bows, 0.1), ...o }); };
// reindeer card: o = painter opts, keyed by its own values
const deer = (id, pos, o, h = 2.4, extra = {}) => {
  const oo = { ...o, phase: o.phase == null ? undefined : q(o.phase, 0.0625), ant: q(o.ant ?? 0, 0.05), tired: q(o.tired ?? 0, 0.1), proud: q(o.proud ?? 0, 0.1), bow: q(o.bow ?? 0, 0.1), sweat: q(o.sweat ?? 0, 0.1), blink: q(o.blink ?? 0, 0.5) };
  return { id, key: id + JSON.stringify(oo), draw: K.reindeer(oo), pos, h, cw: 600, ch: 700, k: 1.1, base: 0.02, ...extra };
};
const FALL = Array.from({ length: 14 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (0.3 + ((i * 0.37) % 1) * 1.4), z: -0.5 - ((i * 0.61) % 1) * 3.5, sp: 0.006 + ((i * 0.29) % 1) * 0.006, y0: (i * 0.53) % 1, s: 0.07 + ((i * 0.43) % 1) * 0.06 }));
const snowfall = (out, f, cx, f0) => FALL.forEach((c, i) => {
  const y = 3.2 - ((c.y0 + (f - f0) * c.sp) % 1) * 3.4;
  out.push(fx("sn" + i, "sn", K.flake(), [cx + c.x + 0.1 * Math.sin(f * 0.05 + i), y, c.z], c.s, 120, 120));
});
const leaves = (out, f, cx, f0) => FALL.slice(0, 10).forEach((c, i) => {
  const y = 3.6 - ((c.y0 + (f - f0) * c.sp * 0.8) % 1) * 3.8;
  out.push(fx("lf" + i, "lf" + (i % 3), K.leaf(i), [cx + c.x + 0.25 * Math.sin(f * 0.07 + i), y, c.z], 0.18, 120, 120, { roll: Math.sin(f * 0.1 + i) }));
});
const bl = (f, s) => blinkAt(f, s) > 0.5 ? 1 : 0;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, { expr: f < BEAT.right ? "smile" : "grin", look: 0, headTilt: f < BEAT.right ? 0 : 5 }));
  if (s === "B" || s === "K") { // the sleigh team flies over the roofs, left to right
    const t = s === "B" ? (f - 87) / 81 : (f - 1066) / 153;
    const x = s === "B" ? lerp(-8, 4, t) : lerp(-10, -1, t), y = (s === "B" ? 5.6 : 6.0) + 0.35 * Math.sin(f * 0.12);
    const bow = s === "K" ? pop(f, BEAT.girl - 3, 8) : 0;
    out.push(fx("team", "team" + q((f * 0.09) % 1, 0.125) + "_" + q(bow, 0.1), K.team(q(bow, 0.1), q((f * 0.09) % 1, 0.125)), N3(x, y, -10), 4.2, 1600, 600, { k: 0.8, rotY: 0 }));
    for (let i = 0; i < 6; i++) { const tt = ((f * 0.04 + i / 6) % 1); out.push(fx("tr" + i, "trs", K.sparkle("#fff6c8"), N3(x - 5.8 - tt * 3, y + 0.9 + 0.3 * Math.sin(i * 2), -10.1), 0.6 * (1 - tt), 400, 400, { rotY: 0 })); }
    if (s === "K" && f >= BEAT.girl - 3) for (let i = 0; i < 3; i++) out.push(fx("bs" + i, "bs", K.sparkle("#ff8ab8"), N3(x - 1.8 + i * 2.05, y + 2.0, -9.9), 0.6 * pop(f, BEAT.girl - 3 + i * 2, 6) * (1 - ramp(f, BEAT.girl + 6, BEAT.girl + 10)), 400, 400, { rotY: 0 }));
  }
  if (s === "C") out.push(you(f, { expr: f < BEAT.prob ? "smile" : "shock", look: 0, headTilt: f < BEAT.prob ? 0 : -4 }));
  if (s === "D") {
    out.push(you(f, { expr: f < BEAT.guess ? "nervous" : "smile", look: f < BEAT.girls1 ? -0.5 : 0.5, headTilt: f < BEAT.girls1 ? -5 : 5, armL: "face" }));
    for (const [i, t0, x] of [[0, BEAT.bog, -0.55], [1, BEAT.girls1, 0.55]]) if (f >= t0) out.push(fx("q" + i, "q" + i, K.qmark(i ? "#ff8ab8" : "#7fd0ff"), [x, 2.15 + 0.05 * Math.sin(f * 0.1 + i), -1.0], 0.6 * pop(f, t0), 300, 400, { roll: 0.12 * Math.sin(f * 0.08 + i) }));
  }
  if (s === "E") {
    const walk = ramp(f, 405, 470, (t) => t);
    out.push(deer("boy", T3(1.25, 0, -4.4), { ant: 1, flip: true, phase: f < 470 ? f * 0.05 : undefined, look: 0, blink: bl(f, 11) }));
    out.push(deer("girl", T3(lerp(-1.3, -0.55, walk), 0, -1.6), { ant: 1, girl: true, phase: f < 470 ? f * 0.05 : undefined, look: 0.5, blink: bl(f, 7), mouth: f >= BEAT.girls2 ? "smile" : undefined }));
    if (f >= BEAT.girls2 - 2) for (let i = 0; i < 3; i++) out.push(fx("sp" + i, "sp", K.sparkle(), T3(-0.9 + i * 0.5, 2.5 + (i % 2) * 0.3, -1.3), 0.3 * pop(f, BEAT.girls2 - 2 + i * 3, 6) * (1 - ramp(f, BEAT.girls2 + 40, BEAT.girls2 + 50)), 400, 400));
  }
  if (s === "F") {
    const strut = (f - 535) / 125;
    out.push(deer("boy", A3(lerp(-1.3, 0.1, strut), 0, -1.7), { ant: 1, proud: f < BEAT.boys2 ? 0.3 : 1, phase: f * 0.04, look: 0.5, blink: bl(f, 11), mouth: "smile" }));
    out.push(deer("girl", A3(1.0, 0, -4.0), { ant: 0.8, girl: true, flip: true, look: 0, blink: bl(f, 7), mouth: f > BEAT.girls3 ? "flat" : undefined }));
    if (f >= BEAT.showing) for (let i = 0; i < 2; i++) out.push(fx("sp" + i, "sp", K.sparkle(), A3(lerp(-1.3, 0.1, strut) + 0.6 + i * 0.5, 2.3 + i * 0.4, -1.5), 0.32 * pop(f, BEAT.showing + i * 5, 6) * (0.8 + 0.2 * Math.sin(f * 0.3 + i)), 400, 400));
    leaves(out, f, AX, 535);
  }
  if (s === "G") {
    out.push(deer("boy", T3(0, 0, -2.0), { ant: 1, tired: ramp(f, 661, BEAT.worn + 4), sweat: ramp(f, BEAT.worn - 4, BEAT.worn + 4), look: 0, mouth: "flat" }));
    snowfall(out, f, TX, 661);
  }
  if (s === "H") {
    const gone = f >= BEAT.fall;
    out.push(deer("boy", T3(0, 0, -2.0), { ant: gone ? 0 : 1, tired: gone ? 0.3 : 0.8, shock: gone && f >= BEAT.off, look: 0, blink: gone ? 0 : bl(f, 11), mouth: gone && f >= BEAT.off ? "o" : "flat" }));
    if (gone) for (const [i, dx, sp] of [[0, -0.15, 1], [1, 0.25, -1]]) { // two antlers tumble into the snow
      const t = clamp((f - BEAT.fall) / (BEAT.snow - BEAT.fall)), y = lerp(2.3, 0.12, easeIn(t)) + 0.4 * Math.sin(t * Math.PI) * 0.5;
      out.push(fx("an" + i, "an", K.antler(), T3(0.35 + dx + sp * 0.5 * t, y, -1.9 + 0.1 * i), 0.55, 400, 300, { roll: sp * (t * 2.2) + (i ? 0.3 : -0.2), shadow: true }));
    }
    if (f >= BEAT.snow - 1 && f < BEAT.snow + 18) for (let i = 0; i < 2; i++) { const t = (f - BEAT.snow + 1) / 18; out.push(fx("pf" + i, "pf" + q(t, 0.1), K.puff(q(t, 0.1)), T3(-0.15 + i * 0.6, 0.2 + 0.3 * t, -1.6), 0.7, 600, 600)); }
    snowfall(out, f, TX, 739);
  }
  if (s === "I") {
    out.push(deer("boy", T3(1.0, 0, -4.6), { ant: 0, flip: true, look: 0, blink: bl(f, 11), mouth: "flat" }));
    out.push(deer("girl", T3(-0.3, 0, -2.2), { ant: 1, girl: true, proud: ramp(f, BEAT.keep - 6, BEAT.keep + 6), look: 0.5, blink: bl(f, 7) }));
    snowfall(out, f, TX, 885);
  }
  if (s === "J") {
    out.push(deer("girl", A3(-0.3, 0, -2.0), { ant: 1, girl: true, look: 0.5, blink: bl(f, 7), mouth: "smile" }));
    if (f >= BEAT.babies - 2) out.push(deer("calf", A3(0.95, 0, -1.3), { calf: true, look: -0.5, flip: true, blink: bl(f, 9), blush: true }, 2.4 * pop(f, BEAT.babies - 2, 8)));
    if (f >= BEAT.babies + 4) out.push(fx("ht", "ht", K.heart(), A3(0.2, 2.2 + 0.1 * Math.sin(f * 0.1), -1.6), 0.35 * pop(f, BEAT.babies + 4, 7), 300, 300));
  }
  if (s === "L") {
    const bows = pop(f, BEAT.card - 2, 8);
    out.push(you(f, { expr: f < BEAT.every ? "smile" : f < BEAT.wrong - 4 ? "grin" : "laugh", look: 0, headTilt: f < BEAT.card ? 0 : 5, bows }));
    if (f >= BEAT.card) out.push(fx("cs", "cs", K.sparkle("#ff8ab8"), [0.55, 2.2, -1.0], 0.3 * pop(f, BEAT.card, 6) * (1 - ramp(f, BEAT.card + 16, BEAT.card + 24)), 400, 400));
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  if (f < 84) out.push({ text: "SANTA'S REINDEER\n= BOYS?", y: 270, size: 120, color: "#ffe066", alpha: f < 78 ? 1 : 1 - (f - 78) / 6, scale: Math.max(pp(0), pp(BEAT.boys)) });
  if (f >= BEAT.antlers && f < 166) out.push({ text: "BIG ANTLERS", y: 280, size: 130, color: "#ffffff", alpha: fade(BEAT.antlers, 166), scale: pp(BEAT.antlers) });
  if (f >= BEAT.prob && f < 263) out.push({ text: "PROBABLY\nNOT", y: 260, size: 160, color: "#ffe066", alpha: fade(BEAT.prob, 263), scale: Math.max(pp(BEAT.prob), pp(BEAT.not)) });
  if (f >= BEAT.bog && f < 402) out.push({ text: "BOYS OR\nGIRLS?", y: 250, size: 150, color: "#ffffff", alpha: fade(BEAT.bog, 402), scale: Math.max(pp(BEAT.bog), pp(BEAT.girls1)) });
  if (f >= BEAT.guess && f < 402) out.push({ text: "COMMENT YOUR GUESS", y: 470, size: 72, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.guess, 402), scale: pp(BEAT.guess) });
  if (f >= BEAT.only - 4 && f < 532) out.push({ text: "GIRLS GROW\nANTLERS TOO", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.only - 4, 532), scale: Math.max(pp(BEAT.only - 4), pp(BEAT.girls2)) });
  if (f >= BEAT.autumn - 2 && f < 658) out.push({ text: f < BEAT.showing ? "AUTUMN" : "SHOWING OFF", y: 270, size: 140, color: "#ffd08a", alpha: fade(BEAT.autumn - 2, 658), scale: Math.max(pp(BEAT.autumn - 2), pp(BEAT.showing)) });
  if (f >= BEAT.dec - 4 && f < 736) out.push({ text: "EARLY\nDECEMBER", y: 260, size: 140, color: "#ffffff", alpha: fade(BEAT.dec - 4, 736), scale: pp(BEAT.dec - 4) });
  if (f >= BEAT.fall - 2 && f < 882) out.push({ text: "ANTLERS:\nGONE", y: 260, size: 150, color: "#ffe066", alpha: fade(BEAT.fall - 2, 882), scale: Math.max(pp(BEAT.fall - 2), pp(BEAT.snow)) });
  if (f >= BEAT.keep - 4 && f < 958) out.push({ text: "GIRLS KEEP\nTHEIRS", y: 260, size: 140, color: "#ffe066", alpha: fade(BEAT.keep - 4, 958), scale: pp(BEAT.keep - 4) });
  if (f >= 963 && f < 1063) out.push({ text: "UNTIL SPRING", y: 280, size: 130, color: "#ffffff", alpha: fade(963, 1063), scale: Math.max(pp(963), pp(BEAT.spring)) });
  if (f >= BEAT.eve - 4 && f < BEAT.likely - 4) out.push({ text: "CHRISTMAS EVE", y: 280, size: 120, color: "#ffffff", alpha: fade(BEAT.eve - 4, BEAT.likely - 4), scale: pp(BEAT.eve - 4) });
  if (f >= BEAT.likely - 4 && f < 1217) out.push({ text: "MOST LIKELY\nA GIRL", y: 260, size: 140, color: "#ff9ac8", alpha: fade(BEAT.likely - 4, 1217), scale: Math.max(pp(BEAT.likely - 4), pp(BEAT.girl)) });
  if (f >= BEAT.every && f < END) out.push({ text: "EVERY CARD\nGOT IT WRONG?", y: 260, size: 120, color: "#ffe066", alpha: Math.min(1, (f - BEAT.every) / 6), scale: Math.max(pp(BEAT.every), pp(BEAT.card)) });
  return out;
};
