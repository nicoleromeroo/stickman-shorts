// "No Two Snowflakes Alike? Except Two Were" — 1468 frames (48.9 s), Jarnathan v3 voice. MYTH-FLIP, YOU video.
// YOU = a teen in a navy puffer + orange beanie in a snowy park. POV sleeve at x=14. 1988 storm at x=1000 (generic scientist),
// glass slide at x=2000, inside a cloud at x=3000.
import { camFromKeys, ss, easeOut, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1468;
const ST = 1000, SL = 2000, CL = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 50, light: "winter", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "B", a: 51, b: 119, light: "winter", sunAt: [14, 1.5, 3.4], shadowR: 4 },
  { id: "C", a: 120, b: 186, light: "snow", sunAt: [ST, 0, -3], shadowR: 14 },
  { id: "D", a: 187, b: 359, light: "snow", sunAt: [ST + 0.7, 0, -1.4], shadowR: 6 },
  { id: "E", a: 360, b: 544, light: "winter", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "F", a: 545, b: 696, light: "scope", sunAt: [SL, 0, 0], shadowR: 3 },
  { id: "G", a: 697, b: 877, light: "cloudin", sunAt: [CL, 2, 0], shadowR: 6 },
  { id: "H", a: 878, b: 1078, light: "cloudin", sunAt: [CL, 2, 0], shadowR: 6 },
  { id: "I", a: 1079, b: 1267, light: "winter", sunAt: [0, 0, -1], shadowR: 14 },
  { id: "J", a: 1268, b: 1364, light: "winter", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "K", a: 1365, b: 1467, light: "winter", sunAt: [14, 1.5, 3.4], shadowR: 4 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [119.5, 359.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.8; };
export const BEAT = { two: 58, right: 84, except: 120, eighty: 160, wis: 230, found: 272, twoB: 281, that: 289, same: 323, guess: 360, stars: 447, tubes: 484, twins: 556, hollow: 577, plain: 620, ice: 663,
  flake: 720, six: 767, prism: 790, simple: 805, match: 843, fancy: 878, grow: 911, tumble: 943, change: 992, branch: 1049, exactly: 1129, alike: 1151, zero: 1188, sleeve: 1294, unique: 1328,
  unless: 1365, boring: 1385, then: 1413, twin: 1459 };
const KICKS = [{ f: BEAT.same, a: 0.35 }, { f: BEAT.hollow, a: 0.3 }, { f: BEAT.match, a: 0.35 }, { f: BEAT.zero + 4, a: 0.3 }, { f: 1386, a: 0.25 }, { f: 1456, a: 0.35 }];
const YP = [0, 0, -1.2];
const SLV = [14, 1.25, 4.0], TOP = 1.25 + 0.285; // sleeve top surface
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.45, 1.45, 1.7], [0.0, 1.85, -1.2], 42, -2), C(50, [0.38, 1.5, 1.45], [0.0, 1.85, -1.2], 41, -1, ss)],
  B: [C(51, [14.55, 2.5, 4.75], [14.0, 1.5, 3.35], 44, -4), C(119, [14.5, 2.42, 4.6], [14.0, 1.5, 3.35], 42, -2, ss)],
  C: [C(120, [ST + 4.2, 2.0, 6.0], [ST + 0.2, 1.6, -3], 46, 0), C(186, [ST + 3.8, 1.9, 5.2], [ST + 0.3, 1.6, -3], 45, 1, ss)],
  D: [C(187, [ST + 1.5, 1.75, 2.9], [ST + 0.8, 1.5, -1.4], 40, 0), C(359, [ST + 1.4, 1.7, 2.3], [ST + 0.8, 1.55, -1.4], 39, -2, ss)],
  E: [C(360, [0.25, 1.6, 3.5], [0.0, 1.75, -1.2], 40, 0), C(544, [0.15, 1.62, 3.1], [0.0, 1.75, -1.2], 40, 1, ss)],
  F: [C(545, [SL + 0.05, 1.55, 2.0], [SL, 0.16, 0], 38, 0), C(BEAT.hollow, [SL + 0.05, 1.45, 1.9], [SL, 0.16, 0], 38, 0, ss), C(640, [SL + 0.1, 1.22, 1.55], [SL, 0.16, 0], 37, 3, easeOut), C(696, [SL + 0.08, 1.18, 1.5], [SL, 0.16, 0], 36, 3, ss)],
  G: [C(697, [CL + 0.2, 2.0, 4.6], [CL, 2.0, 0], 40, 0), C(800, [CL + 0.1, 2.0, 4.3], [CL, 2.0, 0], 40, -1, ss), C(877, [CL, 2.0, 4.1], [CL, 2.0, 0], 40, 1, ss)],
  H: [C(878, [CL - 0.2, 2.1, 5.8], [CL, 2.0, 0], 40, 0), C(1078, [CL + 0.25, 2.0, 5.3], [CL, 1.95, 0], 40, 2, ss)],
  I: [C(1079, [1.4, 1.1, 7.0], [0, 1.9, -2], 50, 0), C(1267, [0.9, 1.0, 6.2], [0, 2.1, -2], 49, -2, ss)],
  J: [C(1268, [0.4, 1.55, 1.7], [0.0, 1.85, -1.2], 41, 0), C(1364, [0.25, 1.6, 1.1], [0.0, 1.85, -1.2], 38, 1, ss)],
  K: [C(1365, [14.55, 2.5, 4.75], [14.0, 1.5, 3.3], 44, -4), C(1420, [14.45, 2.38, 4.55], [14.0, 1.52, 3.25], 41, -1, ss), C(1467, [14.38, 2.28, 4.4], [14.0, 1.53, 3.2], 38, 2, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [[0, 3.0, 9]], B: [[51, 1.35, 10]], C: [[120, 0, 0]], D: [[187, 4.4, 7], [359, 3.9, 8]], E: [[360, 4.4, 7]], F: [[545, 2.45, 7], [640, 1.85, 9]], G: [[697, 0, 0]], H: [[878, 0, 0]],
  I: [[1079, 0, 0]], J: [[1268, 2.9, 9], [1364, 2.3, 12]], K: [[1365, 1.35, 10], [1467, 1.05, 13]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- world state ----------
export const worldAt = (f) => {
  const s = shotAt(f).id, st = {};
  if (s === "F") st.cols = [ramp(f, 545, 553, back), ramp(f, 553, 561, back)];
  if (s === "G") {
    const up = ramp(f, BEAT.simple - 6, BEAT.simple + 14, ss), spin = f * 0.03;
    st.plateA = { pos: [CL, lerp(2.0, 2.6, up), 0], s: ramp(f, BEAT.flake - 4, BEAT.flake + 4, back), rz: spin, tx: 0.25 * Math.sin(f * 0.04), ty: 0.2 * Math.sin(f * 0.031) };
    if (f >= 818) st.plateB = { pos: [CL, 1.4, 0], s: ramp(f, 818, 826, back), rz: spin, tx: 0.25 * Math.sin(f * 0.04), ty: 0.2 * Math.sin(f * 0.031) };
  }
  if (s === "H") {
    st.den = { pos: [CL, 2.05 - 0.0006 * (f - 878), 0], rz: 0.6 + (f - 878) * 0.006, tx: 0.3 * Math.sin((f - 878) * 0.028), ty: 0.26 * Math.sin((f - 878) * 0.021 + 1),
      arm: 0.28 + 0.3 * ramp(f, BEAT.grow - 4, BEAT.tumble, ss) + 0.37 * ramp(f, BEAT.change - 30, BEAT.branch + 6, ss),
      b1: ramp(f, BEAT.change - 3, BEAT.change + 9, back), b2: ramp(f, BEAT.branch - 10, BEAT.branch + 2, back) };
  }
  return st;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, blob: opt.blob, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const BEANIE = K.beanie("#f08a2c");
const you = (f, pos, opt = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: BEANIE, ...opt });
// a flake settling onto the sleeve (flat card): lands at t1 at (x, z)
const settle = (out, id, f, t0, t1, x, z, seed, size = 0.17) => {
  if (f < t0) return;
  const u = clamp((f - t0) / (t1 - t0)), y = lerp(TOP + 0.75, TOP + 0.012, ss(u)), sway = (1 - u) * 0.06 * Math.sin(f * 0.25 + seed);
  out.push(fx(id, id, K.starFlake(seed), [x + sway, y, z], size, 600, 600, { flat: true, rotY: seed + (1 - ss(u)) * 2.2 }));
};
const tubeLand = (out, id, f, t0, t1, x, z, face) => {
  if (f < t0) return;
  const u = clamp((f - t0) / (t1 - t0)), hop = f > t1 ? 0.03 * Math.max(0, Math.sin((f - t1) * 0.5)) * Math.max(0, 1 - (f - t1) / 14) : 0;
  out.push(fx(id, id + face, K.tubeFlake(face), [x, lerp(TOP + 0.7, TOP, u * u) + hop, z], 0.15, 600, 600, { base: 0.13, roll: (1 - u) * 0.6 }));
};
const FALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => ({ seed: 40 + i * 7, x: (i % 2 ? 1 : -1) * (0.45 + ((i * 0.37) % 1) * 0.9), z: 0.8 + ((i * 0.61) % 1) * 3.6, sp: 0.009 + ((i * 0.29) % 1) * 0.008, y0: (i * 0.53) % 1, s: 0.34 + ((i * 0.43) % 1) * 0.28 }));

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") out.push(you(f, YP, { expr: "smile", headTilt: 5, look: 0.25, armR: "out", armL: "hip" }));
  if (s === "B" || s === "K") {
    settle(out, "fA", f, s === "B" ? 51 : 0, s === "B" ? 64 : 1, 13.94, 3.62, 3);
    if (s === "B") settle(out, "fB", f, 62, BEAT.right + 2, 14.08, 3.34, 17, 0.16);
    if (s === "K") { settle(out, "fB", f, 0, 1, 14.08, 3.34, 17, 0.16);
      tubeLand(out, "t1", f, BEAT.boring - 12, BEAT.boring + 1, 13.92, 3.22, 1); tubeLand(out, "t2", f, BEAT.twin - 14, BEAT.twin - 3, 14.06, 3.08, 1);
      if (f >= BEAT.twin - 3) out.push(fx("spk", "spk", K.sparkle(), [14.0, TOP + 0.26, 3.1], 0.11 * pop(f, BEAT.twin - 3, 6), 400, 400)); }
  }
  if (s === "C" || s === "D") {
    const shock = f >= BEAT.found - 2;
    const sciPos = s === "C" ? [ST + 0.2, 0, -1.4] : [ST + 0.3, 0, -1.55];
    out.push(person("sci", K.SCI, sciPos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), expr: s === "C" ? "neutral" : shock ? "shock" : "neutral",
      armR: s === "C" ? "hold" : shock ? "out" : "hold", heldR: s === "C" ? K.slideHeld : undefined, armL: s === "D" && shock ? "out" : undefined, kx: s }));
    if (s === "D") {
      for (const [i, t0, p] of [[0, BEAT.twoB - 2, [ST + 0.95, 1.72, -0.95]], [1, BEAT.that - 2, [ST + 1.42, 1.72, -0.85]]]) if (f >= t0) out.push(fx("mf" + i, "mf", K.mysteryFlake(), p, 0.4 * pop(f, t0, 7), 600, 600, { roll: 0.08 * Math.sin(f * 0.08 + i) }));
    }
  }
  if (s === "E") {
    out.push(you(f, YP, { expr: f < BEAT.stars - 8 ? "neutral" : f < BEAT.tubes ? "smile" : "grin", armR: "face", look: f < BEAT.tubes ? -0.25 : 0.25, headTilt: f < BEAT.tubes ? -3 : 3 }));
    if (f >= BEAT.stars - 6) out.push(fx("cS", "cS", K.starFlake(5), [-0.44, 1.5, -0.6], 0.42 * pop(f, BEAT.stars - 6), 600, 600, { roll: 0.1 * Math.sin(f * 0.05) }));
    if (f >= BEAT.tubes - 6) out.push(fx("cT", "cT", K.tubeFlake(0), [0.44, 1.45, -0.6], 0.42 * pop(f, BEAT.tubes - 6), 600, 600, { roll: 0.06 * Math.sin(f * 0.05 + 1) }));
  }
  if (s === "F") {
    for (const [i, t0, p] of [[0, BEAT.hollow, [SL - 0.19, 0.5, 0.1]], [1, BEAT.hollow + 6, [SL + 0.19, 0.5, -0.02]]]) if (f >= t0 && f < t0 + 30) out.push(fx("sp" + i, "sp", K.sparkle("#ffffff"), p, 0.14 * pop(f, t0, 5) * (1 - ramp(f, t0 + 18, t0 + 30)), 400, 400));
  }
  if (s === "I") {
    out.push(you(f, [0, 0, -2.2], { expr: f < BEAT.zero ? "smile" : "laugh", look: 0, headTilt: 4, armL: "out", armR: "out" }));
    for (const [i, c] of FALL.entries()) {
      const y = 3.6 - ((c.y0 + (f - 1079) * c.sp) % 1) * 3.8;
      out.push(fx("fl" + i, "fl" + i, K.starFlake(c.seed), [c.x, y, c.z], c.s, 600, 600, { roll: f * 0.012 * (i % 2 ? 1 : -1) + i }));
    }
  }
  if (s === "J") {
    out.push(you(f, YP, { expr: f < BEAT.unique - 4 ? "smile" : "grin", headTilt: -6, look: -0.25, armL: "out", blush: 0.3 }));
    if (f >= BEAT.unique - 3) out.push(fx("spkJ", "spkJ", K.sparkle(), [-0.62, 1.95, -0.9], 0.24 * pop(f, BEAT.unique - 3, 6), 400, 400));
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  if (f < 116) out.push({ text: "NO TWO\nALIKE?", y: 260, size: 170, color: "#ffffff", alpha: f < 110 ? 1 : 1 - (f - 110) / 6, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.except + 4 && f < 226) out.push({ text: "1988", y: 270, size: 220, color: "#ffe066", alpha: fade(BEAT.except + 4, 226), scale: pp(BEAT.eighty) });
  if (f >= BEAT.wis && f < 300) out.push({ text: "WISCONSIN\nSNOWSTORM", y: 250, size: 120, alpha: fade(BEAT.wis, 300), scale: pp(BEAT.wis) });
  if (f >= BEAT.same - 4 && f < 358) out.push({ text: "TWINS?!", y: 270, size: 190, color: "#ffe066", alpha: fade(BEAT.same - 4, 358), scale: pp(BEAT.same - 4) });
  if (f >= BEAT.guess && f < 542) out.push({ text: "STARS\nOR TUBES?", y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.guess, 542), scale: pp(BEAT.guess) });
  if (f >= 492 && f < 542) out.push({ text: "COMMENT YOUR GUESS", y: 500, size: 70, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(492, 542), scale: pp(492) });
  if (f >= BEAT.hollow && f < 694) out.push({ text: f < BEAT.plain ? "HOLLOW\nCOLUMNS" : "PLAIN TUBES", y: f < BEAT.plain ? 250 : 270, size: f < BEAT.plain ? 140 : 150, color: "#bfe6ff", alpha: fade(BEAT.hollow, 694), scale: pp(f < BEAT.plain ? BEAT.hollow : BEAT.plain) });
  if (f >= BEAT.six - 4 && f < 836) out.push({ text: "6 SIDES", y: 270, size: 170, color: "#ffffff", alpha: fade(BEAT.six - 4, 836), scale: pp(BEAT.six - 4) });
  if (f >= BEAT.match - 3 && f < 876) out.push({ text: "SAME!", y: 270, size: 190, color: "#ffe066", alpha: fade(BEAT.match - 3, 876), scale: pp(BEAT.match - 3) });
  if (f >= BEAT.grow - 4 && f < 988) out.push({ text: "ARMS GROW", y: 270, size: 150, color: "#ffffff", alpha: fade(BEAT.grow - 4, 988), scale: pp(BEAT.grow - 4) });
  if (f >= BEAT.change - 2 && f < 1076) out.push({ text: "NEW AIR =\nNEW BRANCH", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.change - 2, 1076), scale: pp(BEAT.change - 2) });
  if (f >= BEAT.exactly - 6 && f < BEAT.zero - 2) out.push({ text: "EXACTLY\nALIKE?", y: 250, size: 150, color: "#ffffff", alpha: fade(BEAT.exactly - 6, BEAT.zero - 2), scale: pp(BEAT.exactly - 6) });
  if (f >= BEAT.zero - 2 && f < 1265) out.push({ text: "VIRTUALLY\nZERO", y: 250, size: 160, color: "#ffe066", alpha: Math.min(1, (1265 - f) / 5), scale: pp(BEAT.zero - 2) });
  if (f >= BEAT.unique - 4 && f < 1363) out.push({ text: "PROBABLY\nUNIQUE", y: 250, size: 150, color: "#bfe6ff", alpha: fade(BEAT.unique - 4, 1363), scale: pp(BEAT.unique - 4) });
  if (f >= BEAT.boring - 2 && f < END) out.push({ text: "UNLESS\nIT'S BORING", y: 250, size: 140, color: "#ffffff", alpha: Math.min(1, (f - BEAT.boring + 2) / 5), scale: pp(BEAT.boring - 2) });
  return out;
};
