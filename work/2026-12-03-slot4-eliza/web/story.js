// "The First Chatbot Fooled Its Maker's Secretary" — 1317 frames (43.89 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1317;
const L0 = 1000, B0 = 2000;
export const SHOTS = [
  { id: "A", a: 0, b: 79, light: "interior", sunAt: [B0, 0, -0.5], shadowR: 6 },
  { id: "B", a: 80, b: 170, light: "interior", sunAt: [B0, 0, -0.5], shadowR: 6 },
  { id: "C", a: 171, b: 341, light: "day", sunAt: [0, 0, -4], shadowR: 40 },
  { id: "D", a: 342, b: 410, light: "interior", sunAt: [L0 + 2, 0, -4], shadowR: 8 },
  { id: "E", a: 411, b: 488, light: "interior", sunAt: [L0, 0, -4], shadowR: 12 },
  { id: "F", a: 489, b: 622, light: "interior", sunAt: [L0 + 2, 0, -4], shadowR: 8 },
  { id: "G", a: 623, b: 732, light: "interior", sunAt: [L0 + 2, 0, -4], shadowR: 6 },
  { id: "H", a: 733, b: 839, light: "interior", sunAt: [L0 - 2, 0, -5], shadowR: 8 },
  { id: "I", a: 840, b: 904, light: "interior", sunAt: [L0 + 4, 0, -6], shadowR: 8 },
  { id: "J", a: 905, b: 967, light: "interior", sunAt: [L0 + 4, 0, -6], shadowR: 8 },
  { id: "K", a: 968, b: 1041, light: "interior", sunAt: [L0 - 1, 0, -2], shadowR: 10 },
  { id: "L", a: 1042, b: 1144, light: "interior", sunAt: [L0 + 2.5, 0, -5], shadowR: 8 },
  { id: "M", a: 1145, b: 1316, light: "golden", sunAt: [0, 0, 0], shadowR: 12 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [170.5, 1144.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const KICKS = [{ f: 120, a: 0.5 }, { f: 736, a: 0.6 }, { f: 1078, a: 0.7 }];
export const worldAt = (f) => ({ reel: f * 0.07, door: f < 968 ? ramp(f, 893, 912, easeOut) : ramp(f, 1088, 1104, easeOut) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [B0 + 0.15, 1.35, 2.9], [B0, 1.25, -0.4], 40, 2), C(79, [B0 + 0.12, 1.35, 2.7], [B0, 1.26, -0.4], 39, 2)],
  B: [C(80, [B0 - 0.3, 1.4, 2.6], [B0 + 0.05, 1.3, -0.4], 40, -1), C(170, [B0 - 0.2, 1.45, 2.0], [B0 + 0.05, 1.34, -0.4], 37, -3, ss)],
  C: [C(171, [0, 26, 52], [0, 9, -30], 44), C(250, [0.6, 1.9, 6.2], [0, 1.7, 0], 40, 0, ss, [[0, 14, 30]]), C(341, [0.5, 1.85, 5.6], [0, 1.72, 0], 39, 1)],
  D: [C(342, [L0 + 2.0, 1.85, -1.4], [L0 + 1.95, 1.5, -4.3], 40, 1), C(410, [L0 + 2.0, 1.85, -1.65], [L0 + 1.95, 1.5, -4.3], 39, 2)],
  E: [C(411, [L0 - 2.0, 2.9, 4.6], [L0 - 0.5, 1.3, -5.5], 46), C(488, [L0 + 0.2, 2.5, 3.6], [L0 + 0.5, 1.3, -5.5], 44, 0, ss)],
  F: [C(489, [L0 + 2.6, 1.85, -1.0], [L0 + 2.05, 1.55, -4.3], 41, -2, easeOut), C(622, [L0 + 2.5, 1.85, -1.3], [L0 + 2.05, 1.58, -4.3], 40, -2)],
  G: [C(623, [L0 + 2.17, 1.48, -2.0], [L0 + 2.17, 1.46, -3.8], 36), C(732, [L0 + 2.17, 1.48, -2.15], [L0 + 2.17, 1.46, -3.8], 35, 1)],
  H: [C(733, [L0 - 2.0, 1.6, -0.9], [L0 - 2.0, 1.4, -5.5], 41, 0, easeOut), C(839, [L0 - 2.0, 1.6, -1.2], [L0 - 2.0, 1.42, -5.5], 40, 1)],
  I: [C(840, [L0 + 3.3, 1.6, -2.4], [L0 + 4.8, 1.35, -7.9], 41), C(904, [L0 + 3.4, 1.6, -2.8], [L0 + 4.8, 1.35, -7.9], 40, 1)],
  J: [C(905, [L0 + 3.4, 1.6, -2.8], [L0 + 4.6, 1.4, -7.5], 40, 1), C(967, [L0 + 3.6, 1.6, -3.4], [L0 + 4.5, 1.45, -7.2], 39, 2)],
  K: [C(968, [L0 - 5.4, 1.5, 0.9], [L0 + 2.0, 1.2, -4.4], 40), C(1041, [L0 - 5.1, 1.5, 0.7], [L0 + 2.0, 1.2, -4.4], 39, -1)],
  L: [C(1042, [L0 + 2.1, 1.85, -0.9], [L0 + 2.15, 1.5, -4.6], 42), C(1092, [L0 + 2.1, 1.85, -1.1], [L0 + 2.15, 1.5, -4.6], 41, 1), C(1144, [L0 + 2.6, 1.8, -1.3], [L0 + 3.6, 1.45, -5.8], 41, 3, ss)],
  M: [C(1145, [0.2, 1.4, 5.0], [0, 1.6, 0], 42), C(1316, [0.05, 1.62, 2.4], [0, 1.66, 0], 36, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.3, 10]], B: [[80, 3.0, 10], [170, 2.4, 11]], C: [[171, 80, 0], [230, 20, 0], [255, 6.2, 6]], D: [[342, 2.95, 10]], E: [[411, 7, 0]], F: [[489, 3.2, 10]],
  G: [[623, 1.8, 8]], H: [[733, 3.0, 9]], I: [[840, 5.0, 6]], J: [[905, 5.6, 6], [967, 3.9, 8]], K: [[968, 3.0, 9]], L: [[1042, 3.5, 8]], M: [[1145, 5.0, 8], [1316, 2.4, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const teen = (id, pos, f, opt = {}) => person(id, K.TEEN, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const prof = (id, pos, f, opt = {}) => person(id, K.PROF, pos, { seed: 11, blink: blinkAt(f, 11), tilt: br(f, 11), ...opt, after: K.glasses, kx: "g" + (opt.kx ?? "") });
const sec = (id, pos, f, opt = {}) => person(id, K.SEC, pos, { seed: 23, blink: blinkAt(f, 23), tilt: br(f, 23), ...opt, after: K.bun(K.SEC.hair), kx: "b" + (opt.kx ?? "") });
const TTY = [L0 + 1.7, 0.5, -4.4];   // seat behind the teletype
const PAPER = [L0 + 2.17, 1.08, -3.8];
const typing = (f) => (Math.floor(f / 4) % 2 ? "hold" : "out");
const scribble = (f, a, n) => q(clamp((f - a) / n), 0.05);
const paperCard = (f, lines, chars, h = 0.62) => fx("paper", "p" + chars + "_" + lines.length + (lines[0].s ?? lines[0].w), K.paper(lines, chars), [PAPER[0], PAPER[1] + 0.0, PAPER[2]], h, 700, 1000, { rotY: 0 });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "B") {
    const puz = s === "B" && f >= 112;
    out.push(teen("tn", [B0, 0.52, -0.45], f, { mode: "sit", expr: puz ? "dazed" : f < 40 ? "smile" : "grin", armR: "hold", heldR: K.phoneHeld, kx: "ph", look: puz ? 0.5 : 0.25, headTilt: puz ? 6 : 0 }));
    if (s === "A") {
      const p1 = ramp(f, 6, 16, back), p2 = ramp(f, 30, 40, back);
      if (f >= 6) out.push(fx("b1", "b1" + q(p1, 0.05), K.bubble("hey AI!", "#ffffff", -1, p1, 78), [B0 - 0.3, 1.55, -0.1], 0.3, 600, 300, { rotY: 0 }));
      if (f >= 30) out.push(fx("b2", "b2" + q(p2, 0.05), K.bubble("HI! ASK ME!", "#8fd0ff", 1, p2, 66), [B0 + 0.28, 1.2, -0.1], 0.3, 600, 300, { rotY: 0 }));
    } else {
      const p3 = ramp(f, 112, 124, back);
      if (f >= 112) out.push(fx("b3", "b3" + q(p3, 0.05), K.bubble("???", "#ffd23a", 1, p3, 110), [B0 + 0.26, 1.05, 0.05], 0.3, 600, 300, { rotY: 0 }));
    }
  }
  if (s === "C") {
    out.push(prof("pC", [0, 0.1, 0], f, { expr: f < 300 ? "smile" : "grin", armL: "hip", armR: f >= 300 ? "out" : "hip", look: 0 }));
  }
  if (s === "D" || s === "E" || s === "F") {
    out.push(prof("pT", TTY, f, { mode: "sit", expr: s === "F" && f > 540 ? "grin" : s === "E" ? "smile" : "neutral", armR: s === "D" ? typing(f) : "hold", armL: s === "D" ? typing(f + 4) : "hold", look: s === "D" ? 0.25 : 0 }));
    const lines = [{ w: 380 }, { w: 500, bold: true }, { w: 300 }];
    const ch = s === "D" ? Math.round(1 * scribble(f, 350, 50) * 1000) / 1000 : 1;
    const t2 = s === "E" ? scribble(f, 420, 45) : s === "F" ? 1 : 0;
    out.push(fx("paper", "pp" + q(ch, 0.05) + "_" + q(t2, 0.05), K.paper([{ w: 380 * ch }, { w: 500 * t2, bold: true }, { w: 0 }], 999), PAPER, 0.62, 700, 1000, { rotY: 0 }));
    if (s === "F") for (let i = 0; i < 5; i++) {
      const t0 = 531 + i * 14, t = (f - t0) / 40;
      if (t > 0 && t < 1.6) out.push(fx("qm" + i, "q" + i, K.qmark(["#ffd23a", "#8fd0ff", "#ff8ac0"][i % 3]), [PAPER[0] + (i % 2 ? 0.22 : -0.1) + 0.1 * Math.sin(t * 3 + i), 1.25 + t * 0.35, PAPER[2] + 0.25], 0.26 * Math.min(1, t * 4), 300, 400, { rotY: 0, roll: 0.2 * Math.sin(f * 0.2 + i) }));
    }
  }
  if (s === "G") {
    const c1 = Math.round(18 * clamp((f - 622) / 28)), c2 = Math.round(12 * clamp((f - 683) / 18));
    out.push(fx("paperG", "g" + c1 + "_" + c2, K.paper([{ s: "Men are all alike.", size: 48 }, { s: "IN WHAT WAY?", bold: true, size: 56 }], f < 683 ? c1 : 18 + c2), PAPER, 0.62, 700, 1000, { rotY: 0 }));
  }
  if (s === "H") {
    const pb = ramp(f, 733, 742, back), x = ramp(f, 740, 756), gone = ramp(f, 772, 780);
    if (f < 780) out.push(fx("brain", "br" + q(x, 0.05), K.brainX(x), [L0 - 2.0, 1.02 + 0.05 * Math.sin(f * 0.15), -3.75], 0.75 * pb * (1 - gone), 600, 600, { rotY: 0 }));
    if (f >= 777) { const pg = ramp(f, 777, 787, back); out.push(fx("gear", "ge" + q((f * 0.02) % 1, 0.05), K.gear((f * 0.02) % 1), [L0 - 2.0, 1.1, -3.75], 0.32 * pg, 400, 400, { rotY: 0 })); }
    out.push(prof("pH", [L0 - 1.3, 0, -5.1], f, { expr: f < 777 ? "smile" : "grin", armL: f >= 777 ? "out" : "hip", armR: "hip", look: -0.5 }));
  }
  if (s === "I" || s === "J") {
    if (s === "J") {
      const t = ramp(f, 905, 950, (x) => x), moving = f < 950;
      const w = walk(f, 905, 1.1, 1.9);
      out.push(sec("sJ", [lerp(L0 + 5.0, L0 + 4.75, t), 0, lerp(-8.3, -6.7, t)], f, { mode: moving ? "stroll" : "stand", phase: w.phase, expr: "smile", look: -0.5, armR: moving ? undefined : "hip" }));
    }
  }
  if (s === "K") {
    out.push(sec("sK", [L0 - 3.0, 0.22, -1.15], f, { mode: "sit", expr: f < 1000 ? "smile_closed" : "smile", look: 0.75, headTilt: 3 }));
    const mi = Math.min(6, Math.floor(clamp((f - 975) / 62) * 7)), fl = ((f - 975) / 62 * 7) % 1;
    out.push(fx("cal", "c" + mi + q(fl, 0.25), K.calendar(K.CALM[mi], f > 975 && mi < 6 ? q(fl, 0.25) : 0), [L0 - 2.35, 0.78, -0.72], 0.42, 500, 500));
    out.push(prof("pK", TTY, f, { mode: "sit", expr: "neutral", armR: typing(f), armL: typing(f + 4), look: 0 }));
  }
  if (s === "L") {
    const asks = f >= 1076;
    out.push(sec("sL", TTY, f, { mode: "sit", expr: asks ? "smile" : "smile_closed", armR: asks ? "out" : typing(f), armL: asks ? "hold" : typing(f + 4), look: asks ? 0.5 : 0, blush: 0 }));
    out.push(fx("paperL", "pl", K.paper([{ w: 380 }, { w: 500, bold: true }, { w: 420 }], 999), PAPER, 0.62, 700, 1000, { rotY: 0 }));
    const go = f >= 1096, w = walk(f, 1096, 1.4, 2.0);
    out.push(prof("pL", [L0 + 2.75 + (go ? Math.min(w.dist, 2.6) : 0), 0, -5.3 - (go ? Math.min(w.dist, 2.6) * 0.4 : 0)], f, { mode: go ? "stroll" : "stand", phase: w.phase, facing: go ? 1 : 0, expr: f < 1078 ? "smile" : "shock", armL: f < 1078 ? "hip" : undefined, look: f < 1078 ? -0.5 : -0.25 }));
  }
  if (s === "M") {
    const warn = f >= 1262;
    out.push(prof("pM", [0, 0.1, 0], f, { expr: f < 1200 ? "nervous" : "stern", armR: warn ? "up" : undefined, armL: "hip", look: 0 }));
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6);
  if (f < 72) out.push({ text: "THE FIRST\nCHATBOT?", y: 240, size: 140, alpha: f < 62 ? 1 : 1 - (f - 62) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 84 && f < 165) out.push({ text: "IT UNDERSTOOD\nNOTHING", y: 250, size: 100, color: "#ffe066", alpha: fade(84, 165) });
  if (f >= 180 && f < 240) out.push({ text: "MIT\n1960s", y: 270, size: 130, alpha: fade(180, 240) });
  if (f >= 244 && f < 300) out.push({ text: "JOSEPH\nWEIZENBAUM", y: 250, size: 96, alpha: fade(244, 300) });
  if (f >= 304 && f < 340) out.push({ text: "ELIZA", y: 260, size: 160, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - 304) / 5) });
  if (f >= 533 && f < 618) out.push({ text: "YOUR WORDS\nBECOME QUESTIONS", y: 250, size: 90, alpha: fade(533, 618) });
  if (f >= 736 && f < 775) out.push({ text: "NO BRAIN", y: 260, size: 130, color: "#ff6a5a", scale: 1 + 0.2 * Math.max(0, 1 - (f - 736) / 5) });
  if (f >= 779 && f < 836) out.push({ text: "JUST A\nSIMPLE PROGRAM", y: 250, size: 96, alpha: fade(779, 836) });
  if (f >= 842 && f < 904) { out.push({ text: "GUESS:\nWHO FELL\nFOR IT FIRST?", y: 300, size: 104, color: "#ffe066", alpha: fade(842, 904), scale: 1 + 0.08 * Math.max(0, 1 - (f - 842) / 6) }); out.push({ text: "comment your guess", y: 520, size: 60, alpha: fade(850, 904) }); }
  if (f >= 908 && f < 962) out.push({ text: "HIS SECRETARY", y: 240, size: 104, alpha: fade(908, 962) });
  if (f >= 972 && f < 1038) out.push({ text: "FOR MONTHS", y: 240, size: 110, alpha: fade(972, 1038) });
  if (f >= 1078 && f < 1140) out.push({ text: "SHE ASKED HIM\nTO LEAVE", y: 250, size: 96, color: "#ffe066", alpha: fade(1078, 1140) });
  return out;
};
