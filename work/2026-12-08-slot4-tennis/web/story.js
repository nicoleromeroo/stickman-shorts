// "One of the First Video Games Began Because an Open Day Was Boring" — YOU video (you = a teen visitor, 1958). 1378 frames (45.95 s).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1378;
const K0 = 1000, GZ = -3.2, PX = K0 + 6, PZ = -3.4;
export const SHOTS = [
  { id: "A", a: 0, b: 77, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "B", a: 78, b: 245, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "C", a: 246, b: 397, light: "interior", sunAt: [K0, 0, -5], shadowR: 12 },
  { id: "D", a: 398, b: 513, light: "interior", sunAt: [K0 - 4, 0, -8], shadowR: 7 },
  { id: "E", a: 514, b: 574, light: "interior", sunAt: [PX, 0, PZ], shadowR: 6 },
  { id: "E2", a: 575, b: 660, light: "interior", sunAt: [PX, 0, PZ], shadowR: 5 },
  { id: "F", a: 661, b: 735, light: "interior", sunAt: [K0, 0, GZ], shadowR: 5 },
  { id: "F2", a: 736, b: 800, light: "interior", sunAt: [K0, 0, GZ], shadowR: 6 },
  { id: "G", a: 801, b: 905, light: "interior", sunAt: [K0, 0, GZ], shadowR: 6 },
  { id: "H", a: 906, b: 1028, light: "interior", sunAt: [K0, 0, -6], shadowR: 12 },
  { id: "I", a: 1029, b: 1149, light: "interior", sunAt: [PX, 0, PZ], shadowR: 6 },
  { id: "J", a: 1150, b: 1272, light: "interior", sunAt: [K0, 0, GZ], shadowR: 6 },
  { id: "K", a: 1273, b: 1377, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [245.5, 1149.5, 1272.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { first: 108, boring: 213, y58: 262, lab: 337, vday: 352, charts: 404, wires: 430, touch: 466, agrees: 552, sketch: 575, hours: 643, dot: 679, net: 719, hit: 747,
  guess: 802, comment: 862, hundreds: 907, schoolers: 954, letgo: 987, patent: 1051, notnew: 1091, thinks: 1126, after: 1153, taken: 1205, parts: 1248, now: 1294, you: 1301, controller: 1350, down: 1371 };
const KICKS = [{ f: BEAT.hundreds, a: 0.45 }, { f: BEAT.patent, a: 0.3 }, { f: BEAT.taken, a: 0.35 }];
const shotId = (f) => shotAt(f).id;
export const worldAt = (f) => { const s = shotId(f); return { game: ["F", "F2", "G", "H", "J"].includes(s), crate: s === "J" }; };

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.3, 1.32, -0.7], [0.3, 1.25, -3.0], 42, 2), C(77, [0.3, 1.3, -1.0], [0.3, 1.27, -3.0], 40, 0)],
  B: [C(78, [0.3, 1.38, -1.3], [0.3, 1.38, -3.0], 42, 0), C(245, [0.3, 1.4, -1.7], [0.3, 1.4, -3.0], 38, -2)],
  C: [C(246, [K0 + 0.3, 2.1, 2.4], [K0, 1.4, -8.0], 46, 0), C(397, [K0 + 0.1, 1.9, 1.2], [K0 - 0.2, 1.4, -8.0], 44, -1)],
  D: [C(398, [K0 - 4.3, 1.75, -2.6], [K0 - 4.2, 1.6, -10.5], 42, 0), C(460, [K0 - 4.2, 1.72, -3.0], [K0 - 4.1, 1.55, -10.5], 41, 0, ss), C(513, [K0 - 4.1, 1.7, -3.4], [K0 - 4.0, 1.5, -10.5], 40, 2)],
  E: [C(514, [PX - 0.2, 1.7, PZ + 3.4], [PX, 1.4, PZ - 0.6], 42, 0), C(574, [PX - 0.1, 1.68, PZ + 2.9], [PX, 1.42, PZ - 0.6], 40, 1)],
  E2: [C(575, [PX - 0.3, 1.25, PZ + 2.2], [PX - 0.3, 1.02, PZ + 0.15], 38, 0), C(660, [PX - 0.3, 1.2, PZ + 1.9], [PX - 0.3, 1.03, PZ + 0.15], 37, -1)],
  F: [C(661, [K0, 1.74, GZ + 2.4], [K0, 1.72, GZ + 0.1], 38, 0), C(735, [K0, 1.73, GZ + 2.1], [K0, 1.72, GZ + 0.1], 37, 1)],
  F2: [C(736, [K0 + 0.3, 1.6, GZ + 3.6], [K0 + 0.3, 1.35, GZ], 42, 0), C(800, [K0 + 0.3, 1.58, GZ + 3.3], [K0 + 0.3, 1.37, GZ], 41, -1)],
  G: [C(801, [K0 + 0.3, 1.58, GZ + 3.3], [K0 + 0.3, 1.37, GZ], 41, -1), C(905, [K0 + 0.3, 1.6, GZ + 3.8], [K0 + 0.3, 1.37, GZ], 42, 1)],
  H: [C(906, [K0 - 0.3, 2.3, GZ + 3.4], [K0 - 3.9, 1.0, -9.8], 44, 0, easeOut), C(950, [K0 - 0.45, 2.25, GZ + 3.0], [K0 - 3.9, 1.0, -9.8], 43, 0), C(985, [K0 + 0.6, 1.62, GZ + 3.1], [K0 + 0.5, 1.4, GZ], 42, 2, ss), C(1028, [K0 + 0.6, 1.6, GZ + 2.8], [K0 + 0.5, 1.42, GZ], 41, 3)],
  I: [C(1029, [PX - 0.15, 1.6, PZ + 3.4], [PX - 0.15, 1.3, PZ - 0.4], 42, 0), C(1149, [PX - 0.15, 1.55, PZ + 2.8], [PX - 0.15, 1.3, PZ - 0.4], 40, -2)],
  J: [C(1150, [K0 + 0.15, 1.65, GZ + 4.3], [K0 + 0.15, 1.25, GZ], 44, 0), C(1272, [K0 + 0.15, 1.6, GZ + 3.8], [K0 + 0.15, 1.25, GZ], 43, -1)],
  K: [C(1273, [0.3, 1.32, -0.6], [0.3, 1.3, -3.0], 44, 0), C(1340, [0.3, 1.38, -1.4], [0.3, 1.38, -3.0], 40, 0, ss), C(1377, [0.3, 1.4, -1.75], [0.3, 1.4, -3.0], 37, -4, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.0, 11]], B: [[78, 1.6, 11]], C: [[246, 8, 0]], D: [[398, 2.6, 8]], E: [[514, 3.2, 7]], E2: [[575, 2.1, 6]], F: [[661, 2.2, 5]], F2: [[736, 3.2, 8]], G: [[801, 3.2, 8]],
  H: [[906, 8, 0], [970, 8, 0], [1000, 3.2, 8]], I: [[1029, 3.3, 7]], J: [[1150, 3.6, 6]], K: [[1273, 2.2, 10], [1340, 1.6, 12], [1377, 1.3, 13]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const popIn = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const youNow = (f, pos, opt = {}) => person("youNow", K.YOU_NOW, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const you58 = (f, pos, opt = {}) => person("you58", K.YOU58, pos, { seed: 4, blink: blinkAt(f, 4), tilt: br(f, 4), ...opt });
const phys = (f, pos, opt = {}) => person("phys", K.PHYS, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), after: K.glasses, ...opt });
const tech = (f, pos, opt = {}) => person("tech", K.TECH, pos, { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), ...opt });
const teen = (f, i, pos, opt = {}) => person("teen" + i, K.TEENS[i % K.TEENS.length], pos, { seed: 20 + i, blink: blinkAt(f, 20 + i), tilt: br(f, 20 + i), h: 2.15, ...opt });
const bub = (id, text, f, t0, life, pos, h = 0.45, side = -1, fill = "#ffffff", size = 110) => {
  if (f < t0 || f >= t0 + life) return null; const p = popIn(f, t0, 6);
  return fx(id, id + text + q(p, 0.1), K.bubble(text, fill, side, p, size), pos, h, 600, 340);
};
const push = (out, a) => { if (a) out.push(a); };
// the bouncing dot: crosses the court every 40 frames, two hops per crossing
const ballAt = (g) => { const u = ((g / 40) % 2 + 2) % 2, x = u < 1 ? u : 2 - u; return [0.04 + 0.92 * x, 0.03 + 0.62 * Math.abs(Math.sin(Math.PI * 2 * x))]; };
const scopeCard = (f, on = 1, h = 0.4) => {
  const g = Math.floor(f / 2) * 2, b = ballAt(g), tr = on ? [6, 4, 2].map((k) => ballAt(g - k)) : [];
  return fx("scope", "sc" + g + on, K.scope(b[0], b[1], on, tr), [K0, 1.52, GZ + 0.12], h, 400, 400);
};
const QUEUE = Array.from({ length: 16 }, (_, i) => { const z = GZ + 0.3 - i * 0.62, x = K0 - 1.25 - i * 0.32 + 0.15 * Math.sin(i * 1.7); return [x, 0, z]; });

export const actorsAt = (f) => {
  const s = shotId(f), out = [];
  // ---------- living room today ----------
  if (s === "A" || s === "B") {
    const shock = s === "B" && f >= BEAT.first - 3 && f < BEAT.boring - 3, bored = s === "B" && f >= BEAT.boring - 3;
    out.push(youNow(f, [0.3, 0.45, -3.0], { mode: "sit", expr: s === "A" ? "grin" : shock ? "shock" : bored ? "dazed" : "smile", armR: "hold", heldR: K.padHeld, kx: "pad", headTilt: s === "A" ? 3 * Math.sin(f * 0.25) : bored ? -6 : 0 }));
  }
  if (s === "K") {
    const end = f >= BEAT.controller - 2;
    out.push(youNow(f, [0.3, 0.45, -3.0], { mode: "sit", expr: end ? "laugh" : "grin", armR: "hold", heldR: K.padHeld, kx: "pad", headTilt: 3 * Math.sin(f * 0.3) }));
  }
  // ---------- 1958 hall: you walk in ----------
  if (s === "C") {
    const w = walk(f, 250, 1.1);
    const z = Math.min(-2.4, -7.0 + w.dist);
    out.push(you58(f, [K0 - 0.3, 0, z], { mode: z < -2.41 ? "stroll" : "stand", phase: w.phase, expr: f > BEAT.vday + 6 ? "neutral" : "smile", look: 0 }));
    out.push(teen(f, 0, [K0 - 4.6, 0, -8.6], { expr: "dazed", look: -0.5 })); out.push(teen(f, 2, [K0 - 3.5, 0, -8.8], { expr: "neutral", look: -0.75 }));
    out.push(teen(f, 3, [K0 + 3.9, 0, -8.6], { expr: "dazed", look: 0.5 })); out.push(teen(f, 5, [K0 + 5.0, 0, -8.4], { expr: "neutral", look: -0.25 }));
    out.push(phys(f, [K0 + 2.2, 0, -9.2], { expr: "neutral", look: -0.5 }));
  }
  // ---------- charts, wires, nothing to touch ----------
  if (s === "D") {
    const reach = f >= BEAT.touch - 4 && f < BEAT.touch + 26;
    out.push(you58(f, [K0 - 3.75, 0, -7.4], { expr: f >= BEAT.touch + 20 ? "dazed" : f >= BEAT.wires ? "neutral" : "smile", look: -0.5, armL: reach ? "out" : undefined, headTilt: f >= BEAT.touch + 20 ? -7 : 0 }));
    out.push(teen(f, 3, [K0 - 4.85, 0, -8.5], { expr: "dazed", look: 0.5, h: 2.1 }));
  }
  // ---------- the physicist agrees and sketches ----------
  if (s === "E") {
    out.push(phys(f, [PX + 0.15, 0, PZ - 0.55], { expr: f >= BEAT.agrees ? "smile" : "neutral", look: -0.5, headTilt: f >= BEAT.agrees ? 6 * Math.sin((f - BEAT.agrees) * 0.35) : 0, armR: f >= BEAT.agrees + 8 ? "hold" : undefined, heldR: K.pencilHeld, kx: "pen" }));
    if (f >= BEAT.agrees - 2) out.push(fx("bulb", "b" + q(clamp((f - BEAT.agrees + 2) / 14), 0.07), K.burst(clamp((f - BEAT.agrees + 2) / 14)), [PX + 0.15, 2.55, PZ - 0.5], 0.7, 600, 600));
  }
  if (s === "E2") {
    const t = clamp((f - BEAT.sketch) / (BEAT.hours - BEAT.sketch + 6));
    out.push(fx("sk", "sk" + q(t, 0.03), K.sketch(t), [PX - 0.3, 0.82, PZ + 0.15], 0.5, 500, 400, { k: 1.1 }));
  }
  // ---------- the game: a dot bounces over a net ----------
  if (s === "F") out.push(scopeCard(f));
  if (s === "F2" || s === "G") {
    out.push(scopeCard(f));
    const hitting = (f >= BEAT.hit - 2 && f < BEAT.hit + 12);
    out.push(you58(f, [K0 + 0.62, 0, GZ + 0.75], { expr: s === "G" ? "grin" : hitting ? "laugh" : "smile", look: -0.75, armL: "hold", kx: "ctl", headTilt: hitting ? 5 : 0 }));
    if (s === "G") out.push(fx("qG", "q", K.qmark(), [K0 - 0.55, 2.5 + 0.03 * Math.sin(f * 0.2), GZ + 0.3], 0.42 * popIn(f, BEAT.guess, 7), 300, 340));
  }
  // ---------- hundreds lined up ----------
  if (s === "H") {
    out.push(scopeCard(f));
    out.push(you58(f, [K0 + 0.62, 0, GZ + 0.75], { expr: f >= BEAT.letgo ? "grin" : "laugh", look: -0.75, armL: "hold", kx: "ctl", headTilt: f >= BEAT.letgo ? 5 * Math.sin(f * 0.5) : 0 }));
    QUEUE.forEach((p, i) => out.push(teen(f, i, p, { expr: i % 3 ? "smile" : "grin", look: 0.25, h: 2.1 - (i % 2) * 0.08 })));
    out.push(phys(f, [K0 + 1.35, 0, GZ + 0.2], { expr: f >= BEAT.letgo ? "laugh" : "smile", look: -0.75, armR: f >= BEAT.schoolers ? "out" : undefined }));
    if (f >= BEAT.letgo) push(out, bub("one", "ONE MORE!", f, BEAT.letgo, 50, [K0 + 0.35, 2.7, GZ + 0.8], 0.36, 1, "#ffffff", 96));
  }
  // ---------- no patent ----------
  if (s === "I") {
    const slide = ramp(f, BEAT.patent - 4, BEAT.patent + 8, easeOut);
    out.push(phys(f, [PX + 0.15, 0, PZ - 0.55], { expr: f >= BEAT.notnew ? "smile_closed" : "neutral", look: 0.5, armL: f >= BEAT.notnew ? "out" : undefined, armR: f >= BEAT.notnew ? "out" : undefined }));
    out.push(fx("pat", "pat" + q(clamp((f - BEAT.patent - 6) / 8), 0.12), K.patentForm(clamp((f - BEAT.patent - 6) / 8)), [PX - 0.42 - 0.08 * slide, 0.82, PZ + 0.25], 0.5, 360, 460, { roll: -0.15 * slide, k: 1.1 }));
    if (f >= BEAT.notnew) out.push(fx("dotsI", "d" + Math.min(3, 1 + Math.floor((f - BEAT.notnew) / 6)), K.dots(Math.min(3, 1 + Math.floor((f - BEAT.notnew) / 6))), [PX + 0.6, 2.55, PZ - 0.4], 0.16 * popIn(f, BEAT.notnew, 6), 400, 200));
  }
  // ---------- taken apart for parts ----------
  if (s === "J") {
    const off = f >= BEAT.taken;
    out.push(scopeCard(f, off ? 0 : 1));
    out.push(tech(f, [K0 - 0.38, 0, GZ + 0.85], { expr: "neutral", look: 0.5, armR: f >= BEAT.after ? "raise" : undefined, heldR: K.screwHeld, kx: "scr" }));
    if (off) for (let i = 0; i < 6; i++) {
      const t = clamp((f - BEAT.taken - i * 7) / 22); if (t <= 0 || t >= 1) continue;
      const x = lerp(K0 - 0.1 + (i % 3) * 0.1, K0 + 0.8, t), y = lerp(1.6, 0.7, t) + 0.6 * Math.sin(Math.PI * t), z = lerp(GZ + 0.3, GZ + 1.0, t);
      out.push(fx("pt" + i, "pt" + (i % 3), K.part(i), [x, y, z], 0.16, 160, 160, { roll: t * 6 + i }));
    }
    if (f >= BEAT.parts) { const t = clamp((f - BEAT.parts) / 20); out.push(fx("dustJ", "p" + q(t, 0.07), K.puff(t), [K0 + 0.8, 0.75, GZ + 1.15], 0.5, 600, 600)); }
  }
  return out;
};

export const hudAt = (f) => {
  const out = [];
  const pop = (t0) => 1 + 0.1 * Math.max(0, 1 - (f - t0) / 6);
  if (f < 76) out.push({ text: "GAME AWARDS:\nTHURSDAY", y: 250, size: 130, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.first && f < BEAT.boring - 4) out.push({ text: "ONE OF THE\nFIRST GAMES", y: 250, size: 120, color: "#9fe8ff", scale: pop(BEAT.first) });
  if (f >= BEAT.boring - 4 && f < 246) out.push({ text: "...BECAUSE OF\nBOREDOM?!", y: 250, size: 120, color: "#ffe066", scale: pop(BEAT.boring - 4) });
  if (f >= BEAT.y58 && f < 398) out.push({ text: "1958", y: 220, size: 150, color: "#ffe066", scale: pop(BEAT.y58) });
  if (f >= BEAT.vday - 4 && f < 398) out.push({ text: "SCIENCE LAB\nVISITORS' DAY", y: 400, size: 80, scale: pop(BEAT.vday - 4) });
  if (f >= BEAT.charts && f < 514) {
    const words = [["CHARTS.", BEAT.charts], ["WIRES.", BEAT.wires], ["NOTHING TO TOUCH.", BEAT.touch]].filter((w) => f >= w[1]);
    words.forEach(([w, t0], i) => out.push({ text: w, y: 220 + i * 110, size: i === 2 ? 84 : 110, color: i === 2 ? "#ffb3a0" : "#ffffff", scale: pop(t0) }));
  }
  if (f >= BEAT.hours - 4 && f < 661) out.push({ text: "A COUPLE\nOF HOURS", y: 250, size: 120, color: "#ffe066", scale: pop(BEAT.hours - 4) });
  if (f >= BEAT.dot - 4 && f < 736) out.push({ text: "5-INCH SCREEN", y: 230, size: 100, scale: pop(BEAT.dot - 4) });
  if (f >= BEAT.guess && f < 906) { out.push({ text: "HOW MANY\nLINED UP?", y: 250, size: 130, color: "#ffe066", scale: pop(BEAT.guess) }); if (f >= BEAT.comment) out.push({ text: "COMMENT A NUMBER", y: 470, size: 70, scale: pop(BEAT.comment) }); }
  if (f >= BEAT.hundreds && f < 1029) out.push({ text: "HUNDREDS", y: 240, size: 150, color: "#ffe066", scale: pop(BEAT.hundreds) });
  if (f >= BEAT.patent && f < 1150) out.push({ text: "NO PATENT", y: 230, size: 140, color: "#ffb3a0", scale: pop(BEAT.patent) });
  if (f >= BEAT.notnew && f < 1150) out.push({ text: "NOT NEW ENOUGH?", y: 380, size: 76, scale: pop(BEAT.notnew) });
  if (f >= BEAT.after && f < 1273) out.push({ text: "1959", y: 220, size: 130, color: "#9fe8ff", scale: pop(BEAT.after) });
  if (f >= BEAT.taken && f < 1273) out.push({ text: "TAKEN APART", y: 360, size: 110, color: "#ffe066", scale: pop(BEAT.taken) });
  if (f >= BEAT.you) out.push({ text: "NOW IT'S YOU.", y: 260, size: 140, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - BEAT.you) / 6) });
  return out;
};
