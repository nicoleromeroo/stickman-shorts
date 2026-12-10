// "What If the Sun Vanished Right Now?" — 1376 frames (45.9 s), Jarnathan v3 voice. WHAT-IF, YOU video.
// YOU = a teen in a light-blue hoodie in a town park. Space at x=5000, deep-sea vents at x=7000.
// Never shows anyone looking at the Sun: in the last shot your eyes are closed.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, q, walk } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1376;
const SX = 5000, DX = 7000;
export const SHOTS = [
  { id: "A", a: 0, b: 26, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "B", a: 27, b: 55, light: "space", sunAt: [SX, 0, 28], shadowR: 8 },
  { id: "C", a: 56, b: 140, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "D", a: 141, b: 275, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "E", a: 276, b: 390, light: "space", sunAt: [SX, 0, 28], shadowR: 8 },
  { id: "F", a: 391, b: 536, light: "day", sunAt: [0, 0, -3], shadowR: 16 },
  { id: "G", a: 537, b: 570, light: "void", sunAt: [0, 0, -3], shadowR: 16 },
  { id: "H", a: 571, b: 700, light: "void", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "I", a: 701, b: 762, light: "spacedark", sunAt: [SX, 0, 0], shadowR: 40 },
  { id: "J", a: 763, b: 855, light: "day", sunAt: [-5, 0, -4], shadowR: 14 },
  { id: "K", a: 856, b: 955, light: "void", sunAt: [0, 0, -1.5], shadowR: 10 },
  { id: "L", a: 956, b: 1075, light: "spacedark", sunAt: [SX, 0, 28], shadowR: 6 },
  { id: "M", a: 1076, b: 1205, light: "deep", sunAt: [DX, 0, -4], shadowR: 14 },
  { id: "N", a: 1206, b: 1375, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [26.5, 55.5, 762.5, 855.5, 1205.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.8; };
export const BEAT = { pop: 33, idea: 95, guess: 144, comment: 224, light: 279, eightA: 304, so: 393, eight: 410, normal: 489, out: 537, moon: 579, dark: 596, reflects: 628, earth: 703, off: 720, straight: 746, ball: 781, let: 789, every: 857, twenty: 905, three: 966, whole: 1015, freezing: 1046, microbes: 1095, vents: 1129, survive: 1169, face: 1253, left: 1303, eightB: 1327, ago: 1360 };
const KICKS = [{ f: BEAT.pop, a: 0.5 }, { f: BEAT.out, a: 0.6 }, { f: BEAT.off, a: 0.35 }, { f: BEAT.let, a: 0.4 }, { f: BEAT.twenty, a: 0.35 }, { f: BEAT.freezing, a: 0.4 }, { f: BEAT.survive, a: 0.35 }];
const YP = [0, 0, -1.2];           // your spot in the park
const EARTH0 = [SX, 0, 28];
// orbit + straight-line escape (shot I)
const W0 = -0.55, OMEGA = 0.012, REL = BEAT.off;
const orbitPos = (th) => [SX + Math.sin(th) * 28, 0, Math.cos(th) * 28];
const earthI = (f) => { if (f <= REL) return orbitPos(W0 + OMEGA * (f - 701)); const th = W0 + OMEGA * (REL - 701), p = orbitPos(th), d = [Math.cos(th), 0, -Math.sin(th)], s = 28 * OMEGA * (f - REL); return [p[0] + d[0] * s, 0, p[2] + d[2] * s]; };
// ball on a string (shot J)
const HAND = [-5.67, 2.42, -4.0], BR = 0.95, BOM = 0.2, PHI0 = 4.418 - BOM * (BEAT.let - 763);
const ballAt = (f) => {
  if (f <= BEAT.let) { const ph = PHI0 + BOM * (f - 763); return { pos: [HAND[0] + BR * Math.cos(ph), HAND[1] + 0.12, HAND[2] + BR * Math.sin(ph)], hand: HAND, str: true }; }
  const ph = PHI0 + BOM * (BEAT.let - 763), p = [HAND[0] + BR * Math.cos(ph), HAND[1] + 0.12, HAND[2] + BR * Math.sin(ph)], d = [-Math.sin(ph), 0, Math.cos(ph)], s = 0.13 * (f - BEAT.let);
  return { pos: [p[0] + d[0] * s, p[1] - 0.00025 * (f - BEAT.let) ** 2, p[2] + d[2] * s], str: false };
};
export const worldAt = (f) => {
  const s = shotAt(f).id, st = {};
  st.sun = s === "B" ? 1 - ramp(f, BEAT.pop, BEAT.pop + 6, back) : (s === "E" || f < BEAT.pop ? (s === "E" ? 0 : 1) : 0);
  if (s === "B" || s === "E") st.earth = EARTH0;
  if (s === "E") { const head = 27.0, tail = lerp(5, 21, ramp(f, 280, 390, (x) => x)); st.beam = [tail, head]; }
  if (s === "H") st.moon = 1 - ramp(f, BEAT.dark - 8, BEAT.dark + 14, ss);
  if (s === "I") { st.earth = earthI(f); st.earthDim = true; st.orbit = true; st.earthS = 3.5; if (f > REL) { const th = W0 + OMEGA * (REL - 701); st.trail = { p0: orbitPos(th), dir: [Math.cos(th), 0, -Math.sin(th)], len: 28 * OMEGA * (f - REL) }; } }
  if (s === "J") st.ball = ballAt(f);
  if (s === "K") st.frost = 0.15 + 0.55 * ramp(f, 870, 950, ss);
  if (s === "L") { st.earth = EARTH0; st.earthDim = true; st.ice = 0.9 * ramp(f, 962, 1062, ss); }
  return st;
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.55, 0.75, 1.9], [-0.05, 2.0, -1.2], 46, -2), C(26, [0.5, 0.78, 1.7], [-0.05, 2.0, -1.2], 45, -2, ss)],
  B: [C(27, [SX + 0.4, 1.9, 36.5], [SX, -0.4, 0], 34, 0), C(55, [SX + 0.35, 1.85, 36.0], [SX, -0.4, 0], 33, 2, ss)],
  C: [C(56, [0.5, 0.78, 1.7], [-0.05, 2.0, -1.2], 45, -1), C(140, [0.35, 1.0, 1.15], [-0.05, 1.9, -1.2], 42, 1, ss)],
  D: [C(141, [-0.3, 1.55, 1.6], [0.0, 1.6, -1.2], 40, 0), C(275, [-0.2, 1.6, 1.1], [0.0, 1.65, -1.2], 38, -2, ss)],
  E: [C(276, [SX + 5, 1.0, 6], [SX, 0, 14], 44, 0), C(390, [SX + 5, 1.0, 19], [SX, 0, 27], 44, 2, (x) => x)],
  F: [C(391, [1.8, 2.2, 7.8], [-0.3, 1.2, -2.5], 44, 0), C(536, [1.2, 2.0, 6.4], [-0.3, 1.2, -2.5], 42, 1, ss)],
  G: [C(537, [1.2, 2.0, 6.4], [-0.3, 1.2, -2.5], 42, 1), C(570, [1.0, 1.9, 5.8], [-0.3, 1.3, -2.5], 41, -2, ss)],
  H: [C(571, [0.5, 0.8, 1.8], [-0.05, 2.0, -1.2], 45, 0), C(700, [0.35, 0.7, 1.5], [0.0, 2.2, -1.2], 46, 2, ss)],
  I: [C(701, [SX, 72, 42], [SX, 0, 6], 50, 0), C(762, [SX + 4, 70, 44], [SX + 4, 0, 8], 50, 1, ss)],
  J: [C(763, [-5.6, 1.9, 0.6], [-5.75, 2.0, -4.2], 48, 0), C(BEAT.let, [-5.4, 1.95, 0.9], [-5.5, 2.0, -4.3], 50, 0, ss), C(855, [-4.0, 2.2, 1.2], [1.5, 1.6, -7.5], 52, 2, ss)],
  K: [C(856, [0.2, 1.5, 2.5], [0.0, 1.4, -1.5], 44, 0), C(955, [0.1, 1.55, 1.9], [0.0, 1.45, -1.5], 42, -2, ss)],
  L: [C(956, [SX + 2.6, 1.3, 36.6], [SX, 0, 28], 40, 0), C(1075, [SX + 2.0, 1.1, 35.0], [SX, 0, 28], 38, 3, ss)],
  M: [C(1076, [DX + 2.6, 1.4, 2.0], [DX - 0.3, 1.4, -3.4], 46, 0), C(1205, [DX + 2.0, 1.7, 0.9], [DX - 0.2, 1.6, -3.4], 44, -2, ss)],
  N: [C(1206, [0.4, 1.5, 2.4], [0.0, 1.65, -1.2], 42, 0), C(1294, [0.3, 1.55, 1.8], [0.0, 1.7, -1.2], 40, 1, ss), C(1375, [0.18, 1.62, 0.6], [0.0, 1.74, -1.2], 36, -4, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [[0, 3.1, 8]], B: [[27, 0, 0]], C: [[56, 3.0, 8], [140, 2.4, 10]], D: [[141, 2.8, 10], [275, 2.3, 12]], E: [[276, 0, 0]], F: [[391, 0, 0]], G: [[537, 0, 0]], H: [[571, 3.1, 6]],
  I: [[701, 0, 0]], J: [[763, 0, 0]], K: [[856, 3.6, 9], [955, 3.0, 11]], L: [[956, 0, 0]], M: [[1076, 0, 0]], N: [[1206, 3.6, 8], [1294, 3.0, 10], [1375, 1.8, 14]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const you = (f, pos, opt = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const phone = (g) => ({ armR: "hold", heldR: K.phoneHeld(g), kx: "ph" + g });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "C") out.push(you(f, YP, { expr: f < BEAT.idea - 2 ? "smile" : "laugh", look: -0.25, ...phone(0) }));
  if (s === "D") out.push(you(f, YP, { expr: f < BEAT.comment ? "smile" : "grin", armL: "out", headTilt: 4, ...phone(0) }));
  if (s === "F" || s === "G") {
    const dark = s === "G";
    out.push(you(f, YP, { expr: dark ? "shock" : "smile", look: dark ? 0 : -0.25, ...phone(dark ? 1 : 0) }));
    const wj = walk(f, 391, 1.4), jx = -5 + wj.dist;
    out.push(person("jog", K.JOGGER, [dark ? -5 + walk(537, 391, 1.4).dist : jx, 0, -5.2], { seed: 7, mode: dark ? "stand" : "stroll", phase: wj.phase, facing: dark ? 0 : 1, blink: blinkAt(f, 7), tilt: br(f, 7), expr: dark ? "shock" : "smile", armL: dark ? "up" : undefined, armR: dark ? "up" : undefined }));
    out.push(person("wlk", K.WALKER, [3.4, 0, -7.5], { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), expr: dark ? "shock" : "smile_closed", armL: dark ? "face" : undefined }));
  }
  if (s === "G") burstAt(out, "bG", f, BEAT.out, [0.1, 1.3, -1.0], 1.0, "#a8c8ff", 10);
  if (s === "H") out.push(you(f, YP, { expr: f < BEAT.dark ? "nervous" : "shock", look: 0, headTilt: -4, ...phone(1) }));
  if (s === "J") {
    const rel = f > BEAT.let;
    out.push(you(f, [-6.0, 0, -4.0], { expr: rel ? (f < BEAT.let + 18 ? "shock" : "laugh") : "grin", armR: rel ? "out" : "up", heldR: rel ? undefined : K.gripHeld, kx: rel ? "" : "gr" }));
  }
  if (s === "K") {
    const sh = Math.sin(f * 1.7) * 1.5;
    out.push(you(f, [-0.35, 0, -1.6], { expr: "nervous", armL: "hold", armR: "hold", tilt: sh, blush: 0.4, ...{ heldR: undefined } }));
    const v = 0.78 - 0.6 * ramp(f, 875, 950, ss);
    out.push(fx("thm", "thm" + q(v, 0.02), K.thermo(v), [0.4, 0.8, -1.2], 1.2, 300, 900));
    for (let i = 0; i < 3; i++) { const t0 = 870 + i * 28, t = (f - t0) / 24; if (t < 0 || t > 1) continue;
      out.push(fx("br" + i, "br" + q(t, 0.1), K.steam(t), [-0.2 + t * 0.15, 1.75 + t * 0.25, -1.3], 0.45 + t * 0.3, 600, 600)); }
    for (let i = 0; i < 6; i++) { const t0 = 880 + i * 9; if (f < t0) continue;
      out.push(fx("fr" + i, "fr" + i, K.frost(i), [-2.4 + (i % 3) * 0.9 + (i > 2 ? 0.4 : 0), 0.55 + (i % 2) * 0.32, -3.1], 0.32 * pop(f, t0, 7), 300, 300)); }
    burstAt(out, "bK", f, BEAT.twenty, [0.4, 1.4, -1.1], 1.0, "#bfe2ff", 12);
  }
  if (s === "M") {
    for (let i = 0; i < 9; i++) {
      const a = i * 0.9 + f * 0.02 * (i % 2 ? 1 : -1), r = 0.9 + (i % 3) * 0.35, t0 = 1080 + i * 4;
      const x = DX + Math.cos(a) * r * 1.1, z = -3.2 + Math.sin(a) * r * 0.6, y = 0.35 + (i % 4) * 0.45 + 0.12 * Math.sin(f * 0.15 + i);
      const t = q((f * 0.04 + i * 0.3) % 1, 0.125);
      const party = f >= BEAT.survive;
      out.push(fx("mb" + i, "mb" + i + "_" + t, K.microbe(i, t), [x, party ? y + 0.15 * Math.abs(Math.sin(f * 0.3 + i)) : y, z], 0.55 * pop(f, t0, 7), 400, 400, { roll: 0.2 * Math.sin(f * 0.1 + i) }));
    }
    for (let i = 0; i < 5; i++) { const t = ((f - 1076 + i * 18) % 90) / 90; out.push(fx("sm" + i, "sm" + q(t, 0.1), K.smoke(t), [DX + 0.1 * Math.sin(i), 3.1 + t * 2.6, -3.2], 1.2 + t * 1.4, 600, 600)); }
    burstAt(out, "bM", f, BEAT.survive, [DX, 1.6, -2.4], 1.8, "#ffe08a", 14);
  }
  if (s === "N") {
    out.push(you(f, YP, { expr: "smile_closed", headTilt: -6, blush: 0.3, armR: "hold", heldR: K.phoneHeld(0), kx: "phN" }));
    if (f >= BEAT.ago - 3) out.push(fx("spk", "spk", K.sparkle(), [0.22, 1.85, -1.0], 0.32 * pop(f, BEAT.ago - 3, 6), 400, 400));
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  if (f < 54) out.push({ text: "THE SUN\nJUST VANISHED", y: 260, size: 140, color: "#ffe066", alpha: f < 48 ? 1 : 1 - (f - 48) / 6, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.idea - 8 && f < 139) out.push({ text: "NO IDEA", y: 260, size: 180, alpha: fade(BEAT.idea - 8, 139), scale: pp(BEAT.idea - 8) });
  if (f >= BEAT.guess && f < 273) out.push({ text: "HOW LONG\nUNTIL YOU KNOW?", y: 250, size: 116, color: "#ffe066", alpha: fade(BEAT.guess, 273), scale: pp(BEAT.guess) });
  if (f >= BEAT.comment && f < 273) out.push({ text: "COMMENT A NUMBER", y: 470, size: 80, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 273), scale: pp(BEAT.comment) });
  if (f >= BEAT.eightA - 2 && f < 388) out.push({ text: "8 MIN 20 SEC", y: 270, size: 140, color: "#ffe066", alpha: fade(BEAT.eightA - 2, 388), scale: pp(BEAT.eightA - 2) });
  if (f >= BEAT.eight && f < BEAT.out) {
    const rem = Math.max(0, Math.ceil(480 * (1 - (f - BEAT.eight) / (BEAT.out - BEAT.eight))));
    const txt = Math.floor(rem / 60) + ":" + String(rem % 60).padStart(2, "0");
    out.push({ text: txt, y: 270, size: 230, color: rem < 60 ? "#ff8a7a" : "#ffffff", alpha: Math.min(1, (f - BEAT.eight) / 4), scale: pp(BEAT.eight) });
  }
  if (f >= BEAT.out && f < 569) out.push({ text: "LIGHTS OUT", y: 270, size: 170, color: "#a8c8ff", alpha: Math.min(1, (569 - f) / 5), scale: pp(BEAT.out) });
  if (f >= BEAT.dark - 4 && f < 626) out.push({ text: "THE MOON\nGOES DARK", y: 250, size: 140, alpha: fade(BEAT.dark - 4, 626), scale: pp(BEAT.dark - 4) });
  if (f >= BEAT.reflects && f < 698) out.push({ text: "NO SUN =\nNO MOONLIGHT", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.reflects, 698), scale: pp(BEAT.reflects) });
  if (f >= BEAT.straight - 4 && f < 761) out.push({ text: "STRAIGHT LINE", y: 260, size: 130, color: "#ffe066", alpha: Math.min(1, (761 - f) / 4), scale: pp(BEAT.straight - 4) });
  if (f >= BEAT.twenty && f < 953) out.push({ text: "20° COLDER\nEVERY DAY", y: 250, size: 130, color: "#a8d8ff", alpha: fade(BEAT.twenty, 953), scale: pp(BEAT.twenty) });
  if (f >= 958 && f < BEAT.whole + 14) { const d = f < 976 ? 1 : f < 994 ? 2 : 3; out.push({ text: "DAY " + d, y: 270, size: 200, alpha: Math.min(1, (f - 958) / 4, (BEAT.whole + 14 - f) / 4), scale: pp(d === 1 ? 958 : d === 2 ? 976 : 994) }); }
  if (f >= BEAT.whole + 16 && f < 1073) out.push({ text: "ALMOST ALL\nFROZEN", y: 250, size: 140, color: "#a8d8ff", alpha: fade(BEAT.whole + 16, 1073), scale: pp(BEAT.freezing) });
  if (f >= 1100 && f < 1166) out.push({ text: "DEEP-SEA\nHOT VENTS", y: 250, size: 130, color: "#ffb070", alpha: fade(1100, 1166), scale: pp(1100) });
  if (f >= BEAT.survive && f < 1204) out.push({ text: "THEY SURVIVE", y: 260, size: 130, color: "#b8f08a", alpha: Math.min(1, (1204 - f) / 4), scale: pp(BEAT.survive) });
  if (f >= 1225 && f < 1293) out.push({ text: "THIS\nSUNLIGHT?", y: 250, size: 150, color: "#ffe066", alpha: fade(1225, 1293), scale: pp(1225) });
  if (f >= BEAT.left && f < END) out.push({ text: "8 MINUTES\nOLD", y: 250, size: 150, color: "#ffe066", alpha: Math.min(1, (f - BEAT.left) / 5), scale: pp(BEAT.eightB) });
  return out;
};
