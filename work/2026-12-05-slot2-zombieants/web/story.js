// "Real Zombies Exist. They're Ants." — YOU video, 1446 frames (48.2 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1446;
const F0 = 1000, L0 = 2000, HSx = F0 + 20, HSz = -4, PX = F0 + 30;
export const SHOTS = [
  { id: "A", a: 0, b: 87, light: "interior", sunAt: [0.2, 0, -1.5], shadowR: 6 },
  { id: "B", a: 88, b: 136, light: "interior", sunAt: [0.4, 0, -1.2], shadowR: 6 },
  { id: "C", a: 137, b: 237, light: "jungle", sunAt: [F0 + 3, 0, 0], shadowR: 14 },
  { id: "D", a: 238, b: 388, light: "jungle", sunAt: [F0 + 3.6, 0, 0], shadowR: 6 },
  { id: "E", a: 389, b: 532, light: "jungle", sunAt: [F0 + 5, 0, 0.5], shadowR: 10 },
  { id: "F", a: 533, b: 572, light: "jungle", sunAt: [HSx, 2.5, HSz], shadowR: 6 },
  { id: "G", a: 573, b: 660, light: "jungle", sunAt: [HSx + 1, 4.6, HSz], shadowR: 5 },
  { id: "H", a: 661, b: 851, light: "jungle", sunAt: [HSx + 1.5, 2.5, HSz + 1], shadowR: 8 },
  { id: "I", a: 852, b: 953, light: "jungle", sunAt: [HSx + 1, 4.6, HSz], shadowR: 5 },
  { id: "J", a: 954, b: 1019, light: "interior", sunAt: [L0, 0, -1], shadowR: 6 },
  { id: "K", a: 1020, b: 1154, light: "interior", sunAt: [L0 + 1.4, 1, -3.5], shadowR: 5 },
  { id: "L", a: 1155, b: 1234, light: "interior", sunAt: [L0 + 1.6, 1, -3.5], shadowR: 5 },
  { id: "M", a: 1235, b: 1319, light: "jungle", sunAt: [PX, 0, 0], shadowR: 5 },
  { id: "N", a: 1320, b: 1445, light: "jungle", sunAt: [PX, 0, 0], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [136.5, 953.5, 1234.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
export const BEAT = { ant: 173, spore: 240, lands: 277, drill: 313, soon: 389, wander: 411, trail: 470, climb: 533, bite: 573, cant: 607, letgo: 644, stalk: 679, rain: 741, floor: 785,
  guess: 851, eat: 883, sci: 954, legs: 1026, jaws: 1077, muscles: 1111, but: 1155, brain: 1185, puppet: 1235, still: 1320, there: 1355, just: 1382, driving: 1415 };
const KICKS = [{ f: BEAT.drill, a: 0.5 }, { f: BEAT.bite + 4, a: 0.7 }, { f: BEAT.letgo, a: 0.5 }, { f: BEAT.brain, a: 0.4 }, { f: BEAT.just, a: 0.6 }];
const SPEED = 0.35; // ant walking speed m/s
const trailX = (i, f) => F0 + 2 + (i - 3) * 1.35 + SPEED * (f - 137) / 30;
const youX = (f) => trailX(3, Math.min(f, BEAT.drill));
export const worldAt = (f) => ({ rain: ramp(f, 770, 829, ss) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const lin = (t) => clamp(t);
const yD = youX(BEAT.drill);
const CAMS = {
  A: [C(0, [0.25, 1.55, 2.3], [0.3, 1.35, -0.9], 44, 2), C(87, [0.27, 1.55, 2.0], [0.32, 1.36, -0.9], 42, 0)],
  B: [C(88, [0.3, 1.55, 1.9], [0.35, 1.38, -0.9], 42, 0), C(136, [0.6, 1.08, 0.05], [0.62, 1.05, -0.55], 38, -3, easeIn)],
  C: [C(137, [F0 + 2.6, 6.5, 9], [F0 + 2.4, 1.5, -3], 46, 0), C(237, [F0 + 3.15, 0.95, 3.6], [F0 + 3.0, 0.42, 0], 42, 0, ss, [[F0 + 2.9, 3.2, 6.8]])],
  D: [C(238, [youX(238) + 0.15, 0.85, 3.2], [youX(238) + 0.1, 0.45, 0], 40, 0), C(BEAT.drill, [yD + 0.15, 0.78, 2.9], [yD + 0.1, 0.45, 0], 40, 0, lin), C(388, [yD + 0.15, 0.68, 2.55], [yD + 0.12, 0.45, 0], 40, 3, ss)],
  E: [C(389, [F0 + 2.4, 1.45, 5.6], [F0 + 4.5, 0.4, 0.6], 44, 0), C(532, [F0 + 2.6, 1.3, 5.3], [F0 + 4.5, 0.4, 1.4], 43, 0, ss)],
  F: [C(533, [HSx - 1.6, 1.3, HSz + 4.4], [HSx - 0.45, 1.9, HSz], 48, 0), C(572, [HSx - 1.5, 2.7, HSz + 4.4], [HSx - 0.45, 3.8, HSz], 48, -2, ss)],
  G: [C(573, [HSx + 1.05, 5.15, HSz + 3.6], [HSx + 0.95, 4.98, HSz + 0.3], 40, 0), C(660, [HSx + 1.05, 5.12, HSz + 3.2], [HSx + 0.95, 4.98, HSz + 0.3], 40, 1, ss)],
  H: [C(661, [HSx + 1.3, 5.45, HSz + 4.8], [HSx + 1.05, 5.3, HSz + 0.3], 42, 0), C(760, [HSx + 1.35, 5.5, HSz + 4.6], [HSx + 1.05, 5.3, HSz + 0.3], 42, 0, ss),
    C(829, [HSx + 3.2, 3.6, HSz + 9.5], [HSx + 1.5, 2.2, HSz + 0.6], 50, 0, ss), C(851, [HSx + 3.2, 3.5, HSz + 9.2], [HSx + 1.5, 2.2, HSz + 0.6], 50, 0, ss)],
  I: [C(852, [HSx + 1.25, 5.1, HSz + 2.6], [HSx + 1.15, 5.08, HSz + 0.35], 40, 0), C(953, [HSx + 1.25, 5.1, HSz + 2.3], [HSx + 1.15, 5.08, HSz + 0.35], 38, -2, ss)],
  J: [C(954, [L0 + 0.2, 1.75, 2.6], [L0 + 0.1, 1.3, -1.0], 44, 0), C(1019, [L0 + 0.25, 1.7, 2.3], [L0 + 0.15, 1.3, -1.0], 42, 0, ss)],
  K: [C(1020, [L0 + 1.4, 1.98, -0.1], [L0 + 1.4, 1.98, -3.7], 42, 0), C(1150, [L0 + 1.42, 1.96, -0.4], [L0 + 1.42, 1.96, -3.7], 41, 0, ss)],
  L: [C(1155, [L0 + 1.45, 1.92, -0.6], [L0 + 1.45, 1.92, -3.7], 41, 0), C(1205, [L0 + 1.715, 1.72, -2.3], [L0 + 1.715, 1.71, -3.7], 40, -2, ss), C(1234, [L0 + 1.715, 1.72, -2.4], [L0 + 1.715, 1.71, -3.7], 40, -1, ss)],
  M: [C(1235, [PX + 0.1, 0.95, 3.5], [PX + 0.05, 0.8, 0], 42, 0), C(1319, [PX + 0.1, 0.95, 3.2], [PX + 0.05, 0.8, 0], 42, 1, ss)],
  N: [C(1320, [PX + 0.3, 1.3, 4.5], [PX + 0.3, 1.2, 0], 44, 0), C(BEAT.just - 2, [PX + 0.3, 1.32, 4.2], [PX + 0.3, 1.22, 0], 44, 0, ss), C(1425, [PX + 0.45, 1.5, 3.4], [PX + 0.45, 1.5, 0.05], 40, -4, ss), C(1445, [PX + 0.45, 1.5, 3.3], [PX + 0.45, 1.5, 0.05], 40, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.2, 9]], B: [[88, 3.0, 9], [130, 0.7, 10]], C: [[137, 12, 0], [220, 3.6, 5]], D: [[238, 3.2, 9], [330, 2.6, 10]], E: [[389, 7.4, 3]], F: [[533, 4.6, 5]],
  G: [[573, 3.3, 10]], H: [[661, 4.5, 7], [770, 9, 0]], I: [[852, 2.25, 12]], J: [[954, 3.7, 6]], K: [[1020, 3.6, 0]], L: [[1155, 3.1, 2], [1205, 1.4, 6]], M: [[1235, 3.4, 9]], N: [[1320, 4.4, 6], [1400, 3.3, 8]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- helpers ----------
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const popIn = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const person = (id, o, pos, f, seed, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: "stand", phase: 0, blink: blinkAt(f, seed), facing: opt.facing ?? 0, seed, tilt: q(idle(f, seed).tilt, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5),
    look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0 };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: 1.2, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const ANT_H = 1.5;
/** ant card; o = ant painter opts (quantised here so the key only changes with the drawing) */
const antC = (id, pos, f, seed, o = {}, extra = {}) => {
  const oo = { dir: o.dir ?? 1, hood: o.hood ?? null, expr: o.expr ?? "neutral", look: q(o.look ?? 0, 0.25), blink: o.noBlink ? (o.blink ?? 0) : Math.max(o.blink ?? 0, blinkAt(f, seed)),
    phase: q(o.phase ?? 0, 0.05), amp: o.amp ?? 0, spore: o.spore ?? 0, drill: q(o.drill ?? 0, 0.04), stalk: q(o.stalk ?? 0, 0.03), clamp: !!o.clamp,
    strings: q(o.strings ?? 0, 0.1), lift: o.lift ? o.lift.map((v) => Math.round(v / 4) * 4) : null, bar: q(o.bar ?? 0, 0.02) };
  return { id, key: id + JSON.stringify(oo), draw: K.ant(oo), pos, h: extra.h ?? ANT_H, cw: 700, ch: 700, k: extra.k ?? 1.1, blob: extra.blob ?? true, shadow: extra.shadow ?? true,
    roll: extra.roll, rotY: extra.rotY, ground: extra.ground, blobW: 0.8 };
};
const you = (pos, f, o = {}, extra = {}) => antC("you", pos, f, 3, { hood: K.HOOD, ...o }, extra);
const stepPh = (f, i = 0, hz = 2.3) => ((f / 30) * hz + i * 0.37) % 1;
const trailAnts = (f, out, skip = 3, lo = -4, hi = 11, z = -0.3) => {
  for (let i = lo; i <= hi; i++) { if (i === skip) continue; const x = trailX(i, f); out.push(antC("a" + i, [x, 0.04, z - (i % 2) * 0.12], f, 10 + i, { expr: i % 3 ? "neutral" : "smile", phase: stepPh(f, i), amp: 24 })); }
};
// stalk tip in world space when the ant stands on the leaf (roll -0.12)
const LEAF = [HSx + 0.9, 4.6, HSz + 0.35];
const TIP = [LEAF[0] + 0.38, LEAF[1] + 1.27, LEAF[2]];

export const actorsAt = (f, cam = [0, 0, 0]) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "B") {
    const b = s === "B";
    out.push(person("teen", K.YOU_NOW, [0, 0, -0.9], f, 3, b ? { expr: "grin", look: 0, armR: "hold", heldR: K.phoneHeld(), kx: "ph" } : { expr: f < 40 ? "shock" : "smile", look: 0.5, armR: "hold", heldR: K.phoneHeld(), kx: "ph" }));
    const t = popIn(f, 6, 8);
    if (t > 0.01) out.push(fx("feed", "feed" + q(f / 22, 0.05), K.feed(f / 22), [0.62, 1.05 - 0.45 * (1 - Math.min(1, t)), -0.55], 0.9 * t, 400, 700));
  }
  if (s === "C" || s === "D" || s === "E") {
    trailAnts(f, out, 3, s === "C" ? -4 : -2, s === "E" ? 11 : 7);
    if (s !== "E") {
      const x = youX(f), stop = f >= BEAT.drill;
      const o = { expr: "smile", phase: stop ? 0 : stepPh(f, 3), amp: stop ? 0 : 24, look: 0 };
      if (f >= BEAT.lands) { o.spore = 1; o.expr = "neutral"; o.look = -0.5; }
      if (f >= BEAT.drill) { o.drill = clamp((f - BEAT.drill) / 55); o.expr = f < 350 ? "shock" : "pained"; o.look = 0.25; }
      out.push(you([x, 0.04, 0.15], f, o));
      if (s === "C" && f >= BEAT.ant) out.push(fx("tag", "tag", K.youTag(), [x + 0.1, 1.0 + 0.04 * Math.sin(f * 0.2), 0.15], 0.42 * popIn(f, BEAT.ant), 300, 260));
      if (f >= BEAT.spore && f < BEAT.lands) { // the spore drifts down and lands on your back
        const t = (f - BEAT.spore) / (BEAT.lands - BEAT.spore), sx = x + 0.03 + 0.5 * (1 - t) + 0.12 * Math.sin(t * 9), sy = lerp(2.2, 0.44, ss(t));
        out.push(fx("sp", "sp", K.spore(), [sx, sy, 0.2], 0.16, 120, 120));
      }
      if (f >= BEAT.lands && f < BEAT.lands + 12) out.push(fx("bl", "bl" + q((f - BEAT.lands) / 12, 0.08), K.burst((f - BEAT.lands) / 12, "#e8ff8a"), [x + 0.03, 0.25, 0.22], 0.5, 600, 600));
    } else { // you wander off the trail
      const t = clamp((f - BEAT.wander) / 115), wob = Math.sin((f - BEAT.wander) / 13);
      const x = yD + 0.7 * Math.sin((f - BEAT.wander) / 30) + (f > BEAT.wander ? 0.3 * t : 0), z = 0.15 + 2.3 * ss(t);
      const dir = Math.cos((f - BEAT.wander) / 30) >= 0 ? 1 : -1;
      if (f < 470) out.push(fx("tag", "tag", K.youTag(), [x + 0.1, 1.0 + 0.04 * Math.sin(f * 0.2), z], 0.42 * Math.min(1, (470 - f) / 8), 300, 260));
      out.push(you([x, 0.04, z], f, { spore: 1, expr: f < BEAT.wander ? "pained" : "dazed", look: 0.25 * wob, phase: f < BEAT.wander ? 0 : stepPh(f, 3, 1.6), amp: f < BEAT.wander ? 0 : 20, dir }, { roll: f > BEAT.wander ? 0.06 * wob : 0 }));
    }
  }
  if (s === "F") { // scurry up the stem, head first
    const y = lerp(0.8, 3.75, ramp(f, 533, 572, lin));
    out.push(you([HSx - 0.29, y, HSz], f, { spore: 1, expr: "dazed", phase: stepPh(f, 3, 4), amp: 22 }, { roll: Math.PI / 2, blob: false }));
  }
  if (s === "G" || s === "H" || s === "I") {
    const bite = ramp(f, BEAT.bite, BEAT.bite + 6, easeOut), flail = s === "G" && f >= BEAT.cant;
    const o = { spore: 1, clamp: f >= BEAT.bite + 4, expr: f < BEAT.bite + 4 ? "dazed" : flail ? (f < BEAT.letgo ? "nervous" : "shock") : "stern", look: 0.25 };
    if (flail) { o.phase = stepPh(f, 3, 5); o.amp = 34; }
    let roll = -0.12 * bite;
    if (flail) roll += 0.035 * Math.sin(f * 1.3);
    if (s !== "G") { o.stalk = ramp(f, BEAT.stalk, BEAT.stalk + 66, ss); o.expr = "dazed"; o.blink = 0.5; o.clamp = true; roll = -0.12; }
    if (s === "I") { o.stalk = 1; o.expr = "dazed"; }
    out.push(you(LEAF, f, o, { roll, blob: false }));
    if (s === "H") for (let i = 0; i < 14; i++) { // spore rain from the stalk tip down to the forest floor
      const t0 = BEAT.rain + i * 6, t = (f - t0) / 48; if (t <= 0 || t >= 1) continue;
      const a = i * 2.4, dx = 0.25 + 2.6 * ((i * 0.37) % 1), dz = 1.0 + 2.4 * ((i * 0.61) % 1);
      const p = [TIP[0] + dx * t + 0.1 * Math.sin(t * 8 + a), lerp(TIP[1], 0.12, easeIn(t)), TIP[2] + dz * Math.min(1, t * 2.2)];
      out.push(fx("rn" + i, "sp", K.spore(), p, 0.2, 120, 120));
    }
    if (s === "I") {
      for (const [i, t0, dx, dy] of [[0, BEAT.guess, -0.05, -0.3], [1, BEAT.eat, 0.62, -0.4]]) { const pt = popIn(f, t0); if (pt > 0.01) out.push(fx("q" + i, "q", K.qmark(), [LEAF[0] + dx, LEAF[1] + 0.95 + dy + 0.03 * Math.sin(f * 0.2 + i), LEAF[2] + 0.1], 0.36 * pt, 260, 360, { roll: (i - 0.5) * 0.4 })); }
    }
  }
  if (s === "J" || s === "K" || s === "L") {
    const xo = { legs: ramp(f, BEAT.legs, BEAT.legs + 30, lin), jaws: ramp(f, BEAT.jaws, BEAT.jaws + 22, lin), muscles: ramp(f, BEAT.muscles, BEAT.muscles + 28, lin), brain: f >= BEAT.brain ? ramp(f, BEAT.brain, BEAT.brain + 10, easeOut) + (f - BEAT.brain) / 60 : 0 };
    const key = "x" + [xo.legs, xo.jaws, xo.muscles].map((v) => q(v, 0.05)).join(",") + "b" + q(xo.brain, 0.05);
    out.push(fx("xray", key, K.xray(xo), [L0 + 1.4, 1.15, -3.7], 1.7, 700, 800, { rotY: 0, k: 1.3 }));
  }
  if (s === "J") {
    out.push(person("sci", K.SCIENTIST, [L0 - 0.25, 0, -1.25], f, 7, { expr: "stern", look: 0.75, headTilt: -6, armR: "hold", heldR: K.magnifier(), kx: "mag" }));
    out.push(antC("mini", [L0 - 0.05, 0.985, -0.1], f, 5, { stalk: 1, expr: "dazed", blink: 1, noBlink: true, clamp: true }, { h: 0.16, blob: false, shadow: false }));
  }
  if (s === "M" || s === "N") {
    const jerk = Math.floor(f / 4), lift = [0, 1, 2, 3, 4, 5].map((k) => Math.max(0, 70 * Math.sin(jerk * 1.9 + k * 2.3)));
    const strings = s === "M" ? 1 : lerp(1, 0.45, ramp(f, 1320, 1345));
    const x = PX + (s === "M" ? 0.25 * ramp(f, 1240, 1319, lin) - 0.12 : 0.13);
    out.push(you([x, 0.04, 0], f, { spore: 1, expr: s === "N" && f >= BEAT.still ? "neutral" : "dazed", look: 0, strings, lift: s === "M" ? lift : lift.map((v) => v * 0.4), bar: 0.12 * Math.sin(jerk * 1.3) }, { roll: 0.03 * Math.sin(jerk * 2.1) }));
    if (s === "N") {
      const pt = popIn(f, 1322, 8), wheel = 0.55 * Math.sin(Math.floor(f / 3) * 0.5);
      const expr = f < BEAT.there + 10 ? "neutral" : f < BEAT.driving ? "nervous" : "shock", look = f < BEAT.there + 10 ? 0 : -0.75;
      if (pt > 0.01) out.push(fx("bub", "bub" + q(wheel, 0.05) + expr + look, K.brainSeat(wheel, expr, look), [x + 0.32, 0.72, 0.05], 1.6 * pt, 800, 800, { k: 1.3 }));
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pop = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 76) out.push({ text: "ZOMBIES\nEVERYWHERE", y: 260, size: 130, color: "#9be36a", alpha: f < 68 ? 1 : 1 - (f - 68) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 86 && f < 134) out.push({ text: "A REAL ONE?", y: 250, size: 140, color: "#ffe066", alpha: fade(86, 134), scale: pop(86) });
  if (f >= 150 && f < 235) out.push({ text: "CARPENTER ANT", y: 230, size: 104, alpha: fade(150, 235) });
  if (f >= 250 && f < 300) out.push({ text: "FUNGUS SPORE", y: 230, size: 110, color: "#d9f26a", alpha: fade(250, 300), scale: pop(250) });
  if (f >= BEAT.drill - 2 && f < 370) out.push({ text: "DRILLING IN", y: 230, size: 120, color: "#ff6a5a", alpha: fade(BEAT.drill - 2, 370), scale: pop(BEAT.drill - 2) });
  if (f >= BEAT.trail - 4 && f < 530) out.push({ text: "OFF THE TRAIL", y: 230, size: 112, alpha: fade(BEAT.trail - 4, 530), scale: pop(BEAT.trail - 4) });
  if (f >= BEAT.bite - 2 && f < 605) out.push({ text: "BITE", y: 230, size: 150, color: "#ffe066", alpha: fade(BEAT.bite - 2, 605), scale: pop(BEAT.bite - 2) });
  if (f >= BEAT.cant - 2 && f < 659) out.push({ text: "CAN'T LET GO", y: 230, size: 120, color: "#ff6a5a", alpha: fade(BEAT.cant - 2, 659), scale: f < BEAT.letgo ? pop(BEAT.cant - 2) : pop(BEAT.letgo) });
  if (f >= BEAT.rain - 2 && f < 828) out.push({ text: "SPORE RAIN", y: 230, size: 130, color: "#d9f26a", alpha: fade(BEAT.rain - 2, 828), scale: pop(BEAT.rain - 2) });
  if (f >= BEAT.guess - 2 && f < 951) {
    out.push({ text: f < BEAT.eat - 2 ? "GUESS." : "DID IT EAT\nYOUR BRAIN?", y: 250, size: f < BEAT.eat - 2 ? 160 : 110, color: "#ffe066", alpha: fade(BEAT.guess - 2, 951), scale: pop(f < BEAT.eat - 2 ? BEAT.guess - 2 : BEAT.eat - 2) });
    if (f >= BEAT.eat + 10) out.push({ text: "comment YES or NO", y: 450, size: 60, alpha: fade(BEAT.eat + 10, 951) });
  }
  if (f >= BEAT.sci && f < 1017) out.push({ text: "LAB SCAN", y: 230, size: 130, alpha: fade(BEAT.sci, 1017), scale: pop(BEAT.sci) });
  if (f >= BEAT.legs - 2 && f < 1153) {
    out.push({ text: "FUNGUS IN YOUR", y: 200, size: 64, color: "#d9f26a", alpha: fade(BEAT.legs - 2, 1153) });
    const w = f < BEAT.jaws - 2 ? ["LEGS", BEAT.legs] : f < BEAT.muscles - 2 ? ["JAWS", BEAT.jaws] : ["MUSCLES", BEAT.muscles];
    out.push({ text: w[0], y: 300, size: 130, color: "#d9f26a", alpha: fade(BEAT.legs - 2, 1153), scale: pop(w[1] - 2) });
  }
  if (f >= BEAT.but - 2 && f < 1232) {
    out.push({ text: "BUT NOT\nYOUR BRAIN", y: 250, size: 110, alpha: fade(BEAT.but - 2, 1232), scale: pop(BEAT.but - 2) });
    if (f >= BEAT.brain + 6) out.push({ text: "0 FUNGUS", y: 440, size: 80, color: "#7cf08a", alpha: fade(BEAT.brain + 6, 1232), scale: pop(BEAT.brain + 6) });
  }
  if (f >= 1272 && f < 1318) out.push({ text: "LIKE A PUPPET", y: 230, size: 110, color: "#d9f26a", alpha: fade(1272, 1318), scale: pop(1272) });
  if (f >= 1340 && f < BEAT.just - 2) out.push({ text: "STILL THERE", y: 210, size: 110, color: "#ff9ac0", alpha: fade(1340, BEAT.just - 2), scale: pop(1340) });
  if (f >= BEAT.just - 2) out.push({ text: f < BEAT.driving - 2 ? "JUST NOT..." : "JUST NOT\nDRIVING", y: 220, size: 112, color: "#ffe066", alpha: Math.min(1, (f - BEAT.just + 2) / 4), scale: pop(f < BEAT.driving - 2 ? BEAT.just - 2 : BEAT.driving - 2) });
  return out;
};
