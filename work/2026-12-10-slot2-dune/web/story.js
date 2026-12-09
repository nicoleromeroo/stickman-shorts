// "The Sci-Fi Epic That Started With Grass" — 1460 frames (48.7 s), Jarnathan v3 voice.
// YOU = a teen at the cinema today / the period version of you, a 1957 writer. No film imagery, sandworms, costumes,
// logos or book covers; the film and novel are named in words only (HUD/description).
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1460;
const X1 = 1000, X2 = 2000, X3 = 3000, X4 = 4000;
export const SHOTS = [
  { id: "A", a: 0, b: 160, light: "interior", sunAt: [0, 0, -1], shadowR: 7 },
  { id: "B", a: 161, b: 321, light: "day", sunAt: [X1, 0, 0], shadowR: 40 },
  { id: "C", a: 322, b: 420, light: "day", sunAt: [X1, 0, -30], shadowR: 60 },
  { id: "D", a: 421, b: 545, light: "day", sunAt: [X2 + 0.5, 0, -3], shadowR: 12 },
  { id: "E", a: 546, b: 679, light: "golden", sunAt: [X3, 0, -1], shadowR: 8 },
  { id: "F", a: 680, b: 787, light: "candle", sunAt: [X4, 0, -1], shadowR: 6 },
  { id: "G", a: 788, b: 889, light: "candle", sunAt: [X4, 0, -1], shadowR: 5 },
  { id: "H", a: 890, b: 1021, light: "candle", sunAt: [X4, 0, -1], shadowR: 6 },
  { id: "I", a: 1022, b: 1153, light: "candle", sunAt: [X4, 0, -1], shadowR: 5 },
  { id: "J", a: 1154, b: 1211, light: "candle", sunAt: [X4, 0, -1], shadowR: 6 },
  { id: "K", a: 1212, b: 1342, light: "interior", sunAt: [X4, 0, -1], shadowR: 8 },
  { id: "L", a: 1343, b: 1459, light: "interior", sunAt: [0, 0, -1], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [160.5, 679.5, 1211.5, 1342.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { grass: 127, y57: 186, oregon: 287, dunes: 363, roads: 453, tracks: 479, homes: 515, plant: 587, still: 647, mag: 706, pub: 759, sand: 858, novel: 915, planet: 963, pubs: 1046, comment: 1104, twenty: 1171, million: 1277, grass2: 1449 };
const KICKS = [{ f: BEAT.grass, a: 0.35 }, { f: BEAT.roads, a: 0.3 }, { f: BEAT.tracks, a: 0.3 }, { f: BEAT.homes, a: 0.5 }, { f: BEAT.pub, a: 0.6 }, { f: BEAT.planet, a: 0.35 }, { f: BEAT.twenty, a: 0.5 }, { f: BEAT.million, a: 0.55 }];
export const planeAt = (f) => [X1 - 22 + (f - 161) * 0.2, 30 + 0.15 * Math.sin(f * 0.06), 0];
export const worldAt = (f) => ({
  plane: planeAt(Math.max(161, Math.min(321, f))),
  dune: 8 * ramp(f, 322, 420, (x) => x),
  m1: ramp(f, BEAT.roads - 14, BEAT.roads + 10, easeOut), m2: ramp(f, BEAT.tracks - 12, BEAT.tracks + 10, easeOut), m3: ramp(f, BEAT.homes - 18, BEAT.homes + 16, easeOut),
  stack: f < 890 ? 0.08 : ramp(f, 900, 1015, (x) => x) * 0.92 + 0.08,
  books: ramp(f, 1218, 1300, easeOut),
});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const rel = [C(161, [-3.0, 2.4, 6.6], [-0.1, 0.55, 0], 46, -2), C(321, [1.2, 2.1, 5.6], [-0.2, 0.6, 0], 44, 2, ss)];
const CAMS = {
  A: [C(0, [0.4, 1.6, 2.3], [0.05, 1.55, -0.6], 42, 2), C(BEAT.grass, [0.3, 1.55, 1.75], [0.1, 1.45, -0.6], 40, -1, ss), C(160, [0.28, 1.55, 1.6], [0.1, 1.45, -0.6], 39, -2, ss)],
  C: [C(322, [X1 - 14, 26, 20], [X1 + 4, 0, -32], 50, 0), C(420, [X1 - 10, 23, 17], [X1 + 6, 0, -32], 48, 2, ss)],
  D: [C(421, [X2 - 0.6, 2.2, 7.4], [X2 - 0.9, 1.1, -1], 46, 0), C(BEAT.tracks, [X2 + 0.2, 2.5, 8.6], [X2 + 0.3, 1.0, -3], 47, 1, ss), C(545, [X2 + 1.0, 2.9, 9.8], [X2 + 1.3, 1.3, -4], 48, -1, ss)],
  E: [C(546, [X3 + 0.6, 1.9, 5.6], [X3, 0.95, -1.0], 48, 0), C(679, [X3 + 0.2, 1.7, 4.6], [X3 - 0.1, 0.9, -1.0], 46, 2, ss)],
  F: [C(680, [X4 + 0.5, 1.6, 2.9], [X4 - 0.05, 1.35, -1.2], 44, 0), C(BEAT.pub, [X4 + 0.35, 1.55, 2.4], [X4, 1.3, -1.0], 43, -3, easeOut), C(787, [X4 + 0.3, 1.55, 2.25], [X4, 1.3, -1.0], 42, -2, ss)],
  G: [C(788, [X4 + 0.15, 1.65, 1.6], [X4 + 0.12, 1.6, -1.25], 42, 0), C(889, [X4 + 0.12, 1.67, 1.25], [X4 + 0.12, 1.62, -1.25], 40, 3, ss)],
  H: [C(890, [X4 + 0.5, 1.75, 3.1], [X4 + 0.1, 1.4, -1.0], 46, 0), C(1021, [X4 + 0.35, 1.7, 2.6], [X4 + 0.1, 1.45, -1.0], 44, -2, ss)],
  I: [C(1022, [X4 + 0.25, 1.6, 1.9], [X4 + 0.15, 1.5, -1.25], 42, 0), C(1153, [X4 + 0.2, 1.62, 1.5], [X4 + 0.15, 1.52, -1.25], 40, 2, ss)],
  J: [C(1154, [X4 + 0.3, 1.8, 2.7], [X4 + 0.15, 1.6, -1.25], 46, 0), C(1211, [X4 + 0.25, 1.8, 2.4], [X4 + 0.15, 1.6, -1.25], 45, -3, ss)],
  K: [C(1212, [X4 + 0.3, 2.0, 5.8], [X4 + 0.05, 1.55, -1.0], 50, 0), C(1342, [X4 + 0.1, 1.9, 4.6], [X4 + 0.05, 1.6, -1.0], 48, 2, ss)],
  L: [C(1343, [0.4, 1.6, 2.2], [0.05, 1.5, -0.6], 42, 0), C(1459, [0.2, 1.62, 1.35], [0.1, 1.55, -0.6], 37, -4, ss)],
};
export const camAt = (f) => {
  const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  if (s.id === "B") { const c = camFromKeys(rel, f, { kicks }), p = planeAt(f); return { ...c, pos: c.pos.map((v, i) => v + p[i]), look: c.look.map((v, i) => v + p[i]) }; }
  return camFromKeys(CAMS[s.id], f, { kicks });
};
const DOF = { A: [[0, 2.9, 10], [160, 2.2, 12]], B: [[161, 0, 0]], C: [[322, 0, 0]], D: [[421, 0, 0]], E: [[546, 6.5, 5]], F: [[680, 4.0, 7]], G: [[788, 2.75, 12], [889, 2.4, 13]],
  H: [[890, 4.1, 7]], I: [[1022, 3.1, 11], [1153, 2.75, 12]], J: [[1154, 3.9, 8]], K: [[1212, 0, 0]], L: [[1343, 2.8, 10], [1459, 1.95, 14]] };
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
const you = (f, pos, opt = {}) => person("you", K.YOU_NOW, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...opt });
const writer = (f, pos, opt = {}) => person("wr", K.YOU_1957, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...opt });
const typing = (f) => (Math.floor(f / 5) % 2 ? "hold" : "out");

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "L") {
    const last = s === "L";
    const expr = last ? (f < BEAT.grass2 - 2 ? "smile_closed" : "grin") : (f < BEAT.grass - 2 ? "grin" : "shock");
    out.push(you(f, [0.05, 0, -0.6], { expr, armR: "hold", heldR: K.ticketHeld, kx: "tk", look: last ? 0 : (f < 60 ? -0.25 : 0), blush: last ? 0.3 : 0 }));
    const g0 = last ? BEAT.grass2 - 3 : BEAT.grass - 3;
    if (f >= g0) out.push(fx("tuft", "tuft", K.grassTuft(2), [last ? 0.3 : 0.42, 0.95, -0.25], 0.55 * pop(f, g0, 7), 400, 400, { roll: -0.08 }));
    if (!last) burstAt(out, "bA", f, BEAT.grass, [0.42, 1.2, -0.22], 0.9, "#d8f0a0", 14);
  }
  if (s === "B") {
    const p = planeAt(f);
    const wr = writer(f, [p[0] - 0.55, p[1] - 0.42, 0.0], { expr: f < BEAT.oregon ? "smile" : "grin", look: 0.25, blob: false, shadow: false, h: 2.0 });
    out.push({ ...wr, key: wr.key + "bust", draw: K.bust(wr.draw, 600) });
  }
  if (s === "C") {
    for (let i = 0; i < 7; i++) { const t0 = 330 + i * 12, t = clamp((f - t0) / 40); if (t <= 0 || t >= 1) continue;
      out.push(fx("pf" + i, "pf" + q(t, 0.1), K.puff(t), [X1 - 4 + i * 4 + t * 4, 2 + t * 2, -18 - (i % 3) * 8], 5, 600, 600)); }
  }
  if (s === "E") {
    out.push(person("w1", K.WORKER1, [X3 - 0.5, 0, -0.7], { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), expr: f < BEAT.still ? "smile" : "grin", armR: Math.floor(f / 14) % 2 ? "hold" : "out", heldR: K.grassHeld, kx: "gh" }));
    out.push(person("w2", K.WORKER2, [X3 + 0.9, 0, -2.2], { seed: 12, blink: blinkAt(f, 12), tilt: br(f, 12), expr: "smile_closed", armL: Math.floor(f / 17) % 2 ? "hold" : "out", heldL: K.grassHeld, kx: "gh" }));
    const spots = [[-1.1, 0.7], [-0.1, 0.35], [0.5, -0.3], [-1.5, -1.5], [0.15, -1.3], [1.6, -1.0], [-0.7, -2.6], [0.4, -3.2], [1.9, -3.0]];
    spots.forEach(([x, z], i) => { const t0 = BEAT.plant + i * 7; if (f < t0) return; out.push(fx("gt" + i, "gt" + (i % 3), K.grassTuft(i), [X3 + x, 0, z], 0.75 * pop(f, t0, 7), 400, 400, { roll: (i % 2 ? 0.05 : -0.05) })); });
  }
  if (s === "F") {
    out.push(writer(f, [X4 - 0.1, 0, -1.25], { expr: f < BEAT.pub ? "smile" : "shock", armR: f < BEAT.pub ? typing(f) : "face", armL: f < BEAT.pub ? typing(f + 5) : undefined, look: f < BEAT.pub ? 0.25 : 0 }));
    if (f >= BEAT.pub - 2) out.push(fx("stp", "stp", K.stamp(), [X4 + 0.15, 1.05, -0.15], 0.42 * (1 + 0.6 * (1 - pop(f, BEAT.pub - 2, 5))), 700, 300, { roll: -0.12 }));
    burstAt(out, "bF", f, BEAT.pub, [X4 + 0.15, 1.05, -0.1], 1.1, "#ffb0a0", 12);
  }
  if (s === "G") {
    out.push(writer(f, [X4 + 0.0, 0, -1.25], { expr: f < BEAT.sand ? "dazed" : "smile_closed", headTilt: 5, look: 0.5 }));
    if (f >= 800) out.push(fx("tb", "tb", K.thinkDunes(), [X4 + 0.22, 1.88, -1.05], 0.58 * pop(f, 800, 8), 720, 720));
    for (let i = 0; i < 10; i++) { const t0 = 795 + i * 9, t = ((f - t0) / 45); if (t < 0) continue; const tt = t % 1;
      out.push(fx("sd" + i, "sd" + (i % 4), K.sand(i), [X4 - 0.45 + ((i * 37) % 9) * 0.12, 2.6 - tt * 1.6, -0.9 + (i % 3) * 0.1], 0.1, 120, 120)); }
  }
  if (s === "H") {
    out.push(writer(f, [X4 + 0.35, 0, -1.25], { expr: f < BEAT.planet ? "grin" : "laugh", armR: typing(f), armL: typing(f + 4), look: 0.25 }));
    if (f >= BEAT.planet - 3) out.push(fx("tp", "tp", K.thinkPlanet(), [X4 - 0.3, 1.6, -1.05], 0.7 * pop(f, BEAT.planet - 3, 8), 720, 720));
    burstAt(out, "bH", f, BEAT.planet, [X4 - 0.3, 1.95, -1.0], 1.0, "#ffe8a0", 14);
  }
  if (s === "I") out.push(writer(f, [X4 + 0.15, 0, -1.25], { expr: f < BEAT.comment ? "nervous" : "smile", armR: "hip", look: f < BEAT.comment ? 0.25 : 0, headTilt: 4 }));
  if (s === "J") {
    out.push(writer(f, [X4 + 0.15, 0, -1.25], { expr: "pained", armR: "face", armL: "out" }));
    for (let i = 0; i < 22; i++) { const t0 = 1156 + i * 2; if (f < t0) continue;
      const a = i * 2.39, r = 0.45 + (i % 5) * 0.12;
      out.push(fx("no" + i, "no" + (i % 5), K.noLetter(i), [X4 + 0.15 + Math.cos(a) * r * 1.1, 1.65 + Math.sin(a) * r * 0.9, -0.55 + (i % 4) * 0.06], 0.26 * pop(f, t0, 5), 360, 300, { roll: 0.25 * Math.sin(i * 1.7) })); }
  }
  if (s === "K") {
    const up = f >= BEAT.million;
    out.push(writer(f, [X4 + 0.0, 0, -1.25], { expr: up ? "laugh" : "grin", armL: up ? "up" : "out", armR: up ? "up" : "hip" }));
    const n = Math.round(20000000 * Math.pow(clamp(ramp(f, 1226, BEAT.million, (x) => x)), 2));
    const label = n.toLocaleString("en-US");
    out.push(fx("cnt", "cnt" + label, K.counter(label, up ? "#b8f08a" : "#ffe066"), [X4, 2.85, -0.9], 0.55 * pop(f, 1222, 6) * (1 + 0.15 * ramp(f, BEAT.million - 3, BEAT.million + 6, back)), 900, 300));
    burstAt(out, "bK", f, BEAT.million, [X4, 2.85, -0.85], 2.4, "#fff3b0", 16);
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  if (f < 64) out.push({ text: "DEC 18\nDESERT MOVIE", y: 270, size: 150, color: "#ffe066", alpha: f < 57 ? 1 : 1 - (f - 57) / 7, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 100 && f < 158) out.push({ text: "IT STARTED\nWITH GRASS", y: 260, size: 140, color: "#b8f08a", alpha: fade(100, 158), scale: pp(BEAT.grass) });
  if (f >= 164 && f < 232) out.push({ text: "1957", y: 270, size: 220, alpha: fade(164, 232), scale: pp(164) });
  if (f >= 238 && f < 318) out.push({ text: "OREGON, USA", y: 260, size: 130, alpha: fade(238, 318), scale: pp(238) });
  if (f >= BEAT.dunes && f < 418) out.push({ text: "MOVING\nDUNES", y: 260, size: 150, color: "#ffe066", alpha: fade(BEAT.dunes, 418), scale: pp(BEAT.dunes) });
  for (const [w, a, b] of [["ROADS", BEAT.roads, BEAT.tracks - 1], ["TRACKS", BEAT.tracks, BEAT.homes - 1], ["HOMES", BEAT.homes, 544]]) if (f >= a && f < b) out.push({ text: w, y: 260, size: 170, color: "#ffe066", alpha: Math.min(1, (b - f) / 3), scale: pp(a) });
  if (f >= BEAT.plant && f < 676) out.push({ text: "PLANT\nGRASS", y: 250, size: 150, color: "#b8f08a", alpha: fade(BEAT.plant, 676), scale: pp(BEAT.plant) });
  if (f >= BEAT.mag - 8 && f < 752) out.push({ text: "MAGAZINE\nSTORY", y: 250, size: 130, alpha: fade(BEAT.mag - 8, 752), scale: pp(BEAT.mag - 8) });
  if (f >= BEAT.planet && f < 1019) out.push({ text: "A WHOLE\nSAND PLANET", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.planet, 1019), scale: pp(BEAT.planet) });
  if (f >= 1024 && f < 1152) out.push({ text: "HOW MANY\nSAID NO?", y: 250, size: 140, color: "#ffe066", alpha: fade(1024, 1152), scale: pp(1024) });
  if (f >= BEAT.comment && f < 1152) out.push({ text: "COMMENT A NUMBER", y: 470, size: 80, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 1152), scale: pp(BEAT.comment) });
  if (f >= BEAT.twenty && f < 1210) out.push({ text: "20+ SAID NO", y: 260, size: 150, color: "#ff8a7a", alpha: Math.min(1, (1210 - f) / 5), scale: pp(BEAT.twenty) });
  if (f >= BEAT.million && f < 1340) out.push({ text: "COPIES SOLD", y: 220, size: 110, color: "#b8f08a", alpha: fade(BEAT.million, 1340), scale: pp(BEAT.million) });
  return out;
};
