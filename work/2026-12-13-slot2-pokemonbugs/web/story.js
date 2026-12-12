// Pokémon Started With a Kid Called Doctor Bug — 1317 frames (43.9 s), Jarnathan v3 voice. Known-thing story (YOU video).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q, path } from "/engine3d/motion.js";
import * as K from "./props.js";
import { FX, DX, CABLE } from "./world.js";
export const FRAMES = 1317;
const S = (id, a, b, set, light, sunAt, shadowR = 14) => ({ id, a, b, set, light, sunAt, shadowR });
export const SHOTS = [
  S("A", 0, 56, "bus", "day", [0, 0, 0.5], 8), S("B", 57, 148, "field", "day", [FX, 0, -0.5], 10), S("C", 149, 211, "field", "day", [FX, 0, -10], 40),
  S("D", 212, 282, "field", "day", [FX + 0.5, 0, 0.8], 5), S("E", 283, 372, "field", "day", [FX, 0, -1], 8), S("F", 373, 430, "field", "day", [FX, 0, -15], 40),
  S("G", 431, 504, "field", "day", [FX, 0, -20], 70), S("H", 505, 581, "field", "autumn", [FX, 0, 0], 8),
  S("I", 582, 689, "room", "interior", [DX, 0, -0.3], 5), S("J", 690, 775, "room", "interior", [DX, 0, 0], 2), S("K", 776, 895, "room", "interior", [DX, 0, -0.2], 5),
  S("L", 896, 1018, "room", "interior", [DX + 0.9, 0, -2.5], 4), S("M", 1019, 1062, "room", "interior", [DX, 0, -0.6], 4), S("N", 1063, 1145, "room", "interior", [DX + 0.4, 0, 0.1], 3),
  S("O", 1146, 1215, "bus", "day", [0, 0, 0.5], 8), S("P", 1216, 1316, "bus", "day", [0, 0, 1], 14),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 56.5), fl(f, 581.5), fl(f, 1145.5));
const BEAT = { caught: 4, bugs: 61, suburb: 152, net: 212, dr: 286, doz: 378, paved: 425, gone: 513, years: 586, cable: 607, pictures: 700, builds: 781, guess: 904, comment: 965, six: 1026, bank: 1069, now: 1157, concrete: 1213 };
const KICKS = [{ f: 382, a: 0.5 }, { f: 1026, a: 0.4 }, { f: 1080, a: 0.35 }];
export const worldAt = (f) => ({
  dozerZ: lerp(-55, -13, ramp(f, 373, 428, easeOut)), dozersOn: f >= 373,
  slab: ramp(f, 436, 488),
  blocks: ramp(f, 446, 500, (t) => t),
  glow: ramp(f, 781, 800),
  grass: f < 776 ? 0 : ramp(f, 790, 870, (t) => t),
});
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const F3 = (x, y, z) => [FX + x, y, z], D3 = (x, y, z) => [DX + x, y, z];
const CAMS = {
  A: [C(0, [0.45, 1.5, -0.95], [0.0, 1.5, 0.55], 44, 2), C(56, [0.38, 1.52, -0.8], [0.0, 1.52, 0.55], 41, 1)],
  B: [C(57, F3(0.9, 1.25, 4.6), F3(0.25, 1.15, -0.6), 44), C(148, F3(0.6, 1.2, 3.8), F3(0.25, 1.15, -0.6), 41, 0, ss)],
  C: [C(149, F3(9, 5.5, 15), F3(0, 1.5, -8), 46), C(211, F3(6, 3.4, 10.5), F3(0, 1.2, -6), 44, 0, ss)],
  D: [C(212, F3(0.9, 0.55, 2.85), F3(0.48, 0.22, 0.82), 34), C(282, F3(0.82, 0.5, 2.55), F3(0.48, 0.22, 0.82), 32, 0, ss)],
  E: [C(283, F3(0.3, 1.2, 3.7), F3(0, 1.1, -0.7), 42), C(372, F3(0.25, 1.15, 3.2), F3(0, 1.15, -0.7), 40, 0, ss)],
  F: [C(373, F3(0.4, 0.35, 3.4), F3(0.3, 1.9, -14), 48), C(430, F3(0.35, 0.4, 3.0), F3(0.3, 2.2, -14), 48, -3, ss)],
  G: [C(431, F3(16, 9, 18), F3(0, 0, -14), 50), C(504, F3(21, 16, 23), F3(0, 2, -20), 52, 0, ss)],
  H: [C(505, F3(0.4, 1.12, 2.4), F3(0, 1.05, 0), 40), C(581, F3(0.32, 1.1, 2.0), F3(0, 1.08, 0), 38, 1, ss)],
  I: [C(582, D3(0.35, 1.62, 1.95), D3(0, 1.3, -0.4), 42), C(689, D3(0.25, 1.52, 1.5), D3(0, 1.22, -0.3), 40, 0, ss)],
  J: [C(690, D3(0.05, 1.25, 0.62), D3(0, 0.955, 0.02), 34), C(775, D3(0.03, 1.18, 0.52), D3(0, 0.955, 0.0), 32, 0, ss)],
  K: [C(776, D3(0.04, 1.2, 0.6), D3(0, 0.96, 0.0), 34), C(800, D3(0.05, 1.22, 0.64), D3(0, 0.97, 0.0), 35), C(895, D3(0.3, 1.55, 1.75), D3(0, 1.2, -0.3), 42, 0, ss)],
  L: [C(896, D3(0.9, 1.62, -1.55), D3(0.9, 1.62, -2.9), 52), C(1018, D3(0.9, 1.62, -1.75), D3(0.9, 1.62, -2.9), 50, 0, ss)],
  M: [C(1019, D3(0.25, 1.65, 1.35), D3(0, 1.72, -0.75), 42), C(1030, D3(0.22, 1.65, 1.1), D3(0, 1.74, -0.75), 40, 2, easeOut), C(1062, D3(0.2, 1.65, 1.02), D3(0, 1.74, -0.75), 39, 2.5)],
  N: [C(1063, D3(0.62, 1.16, 1.25), D3(0.4, 1.06, 0.15), 34), C(1145, D3(0.58, 1.14, 1.05), D3(0.4, 1.06, 0.15), 32, -2, ss)],
  O: [C(1146, [0.35, 1.52, -0.85], [0.0, 1.52, 0.55], 44, 0), C(1215, [0.3, 1.54, -0.7], [0.0, 1.56, 0.55], 40, 2, ss)],
  P: [C(1216, [-9, 0.6, 4.2], [0, 1.0, 0.6], 40), C(1316, [-6.8, 0.85, 3.3], [0, 1.35, 0.55], 36, 0, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 1.45, 10]], B: [[57, 4.6, 6]], C: [[149, 0, 0]], D: [[212, 2.05, 9]], E: [[283, 3.8, 7]], F: [[373, 0, 0]], G: [[431, 0, 0]], H: [[505, 2.4, 9]],
  I: [[582, 2.6, 6]], J: [[690, 0.62, 9]], K: [[776, 0.64, 9], [830, 0.7, 6], [895, 2.0, 4]], L: [[896, 1.4, 6]], M: [[1019, 2.0, 8]], N: [[1063, 1.15, 12]], O: [[1146, 1.45, 10]], P: [[1216, 0, 0]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], Bk = k[Math.min(i + 1, k.length - 1)]; const t = Bk === A ? 0 : ss((f - A[0]) / (Bk[0] - A[0])); return { focus: lerp(A[1], Bk[1], t), cInf: lerp(A[2], Bk[2], t) }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const KH = 1.7; // kid card height
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), ...o });
const youK = (f, pos, o = {}) => person("youK", K.YOUK, pos, { seed: 4, blink: blinkAt(f, 4), tilt: br(f, 4), h: KH, ...o });
const bug = (f, pos, o = {}) => person("bug", K.DRBUG, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), h: KH, ...o });
const man = (f, pos, o = {}) => person("man", K.MAN, pos, { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), tint: "#fff4e4", ...o });
const phone = (g) => ({ heldR: K.phoneHeld(g), kx: "ph" + q(g, 0.25) });

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  // ---- now: on the bus ----
  if (s === "A") out.push(you(f, [0, 0, 0.55], { expr: f < 30 ? "smile" : "grin", armR: "hold", look: -0.25, headTilt: -3, ...phone(0.6 + 0.4 * Math.sin(f * 0.3)) }));
  if (s === "O") out.push(you(f, [0, 0, 0.55], { expr: f < BEAT.now + 6 ? "smile" : "grin", armR: "hold", look: -0.25, headTilt: -3, ...phone(f > BEAT.now ? 1 : 0.5) }));
  if (s === "P") out.push(you(f, [0, 0, 0.55], { expr: "grin", armR: "hold", look: 0.5, ...phone(1) }));
  // ---- the field ----
  if (s === "B") {
    const swing = f > 66 && f < 132 && Math.floor((f - 66) / 9) % 2 === 0;
    out.push(bug(f, F3(0, 0, 0), { expr: "grin", armR: swing ? "up" : "raise", heldR: K.netHeld, kx: "net", look: 0.25 }));
    out.push(youK(f, F3(0.75, 0, -1.5), { expr: f > 100 ? "laugh" : "smile", look: -0.5 }));
    const t = (f - 57) / 30; // a beetle buzzing around the net
    out.push(fx("fly", "fly" + (Math.floor(f / 3) % 2), K.beetle((Math.floor(f / 3) % 2) * 0.25, 1), F3(0.35 + 0.5 * Math.sin(t * 2.3), 1.85 + 0.25 * Math.sin(t * 3.7), -0.3 + 0.2 * Math.cos(t * 2.3)), 0.16, 200, 260, { roll: 0.6 * Math.sin(t * 2.3) }));
  }
  if (s === "C") {
    out.push(bug(f, F3(0, 0, 0), { expr: "grin", armR: "raise", heldR: K.netHeld, armL: "hold", heldL: K.jarHeld(3, 0), kx: "netjar" }));
    out.push(youK(f, F3(0.75, 0, -1.5), { expr: "smile", look: -0.5 }));
    out.push(person("k1", K.KID1, F3(-1.4, 0, -2.4), { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), h: KH, expr: "smile" }));
    out.push(person("k2", K.KID2, F3(1.6, 0, -3.0), { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), h: KH, expr: "smile" }));
  }
  if (s === "D") {
    const ph = Math.floor(f / 4) * 0.25;
    out.push(fx("jar1", "j1" + q(ph % 1, 0.25), K.jar(3, ph), F3(0.42, 0, 1.0), 0.34, 300, 400, { shadow: true }));
    out.push(fx("jar2", "j2" + q((ph + 0.5) % 1, 0.25), K.jar(2, ph + 0.5), F3(0.72, 0, 0.78), 0.3, 300, 400, { shadow: true }));
    out.push(fx("jar3", "j3" + q((ph + 0.25) % 1, 0.25), K.jar(4, ph + 0.25), F3(0.22, 0, 0.66), 0.32, 300, 400, { shadow: true }));
    out.push(fx("netF", "netF", K.netFlat(), F3(0.95, 0.09, 0.5), 0.6, 300, 600, { flat: true, rotY: 0.7 }));
    out.push(bug(f, F3(0.2, 0, -0.3), { expr: "grin", look: 0.25 }));
  }
  if (s === "E") {
    const laugh = f > BEAT.dr + 4, ph = Math.floor(f / 5) * 0.25;
    out.push(bug(f, F3(0, 0, 0), { expr: f < BEAT.dr + 20 ? "grin" : "laugh", armL: "hold", heldL: K.jarHeld(3, ph), armR: "raise", heldR: K.netHeld, kx: "nj" + q(ph % 1, 0.25), headTilt: 3 }));
    out.push(person("k1", K.KID1, F3(-0.85, 0, -1.8), { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6) + (laugh ? 2 * Math.sin(f * 0.6) : 0), h: KH, expr: laugh ? "laugh" : "smile", armR: laugh ? "out" : undefined, look: 0.5 }));
    out.push(person("k2", K.KID2, F3(0.9, 0, -2.3), { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) + (laugh ? 2 * Math.sin(f * 0.55 + 1) : 0), h: KH, expr: laugh ? "laugh" : "smile", armL: laugh ? "out" : undefined, look: -0.5 }));
    out.push(youK(f, F3(0.35, 0, -3.4), { expr: "smile", look: -0.25 }));
  }
  if (s === "F") out.push(youK(f, F3(1.0, 0, -1.2), { expr: f < BEAT.doz + 4 ? "neutral" : "shock", look: -0.5, headTilt: -3 }));
  if (s === "G") { out.push(bug(f, F3(0, 0.07, 0), { expr: "shock" })); out.push(youK(f, F3(0.75, 0.07, -1.5), { expr: "shock" })); }
  if (s === "H") {
    out.push(bug(f, F3(0, 0.07, 0), { expr: f < BEAT.gone ? "nervous" : "pained", armL: "hold", heldL: K.jarHeld(0), kx: "empty", headTilt: 5, look: 0.25 }));
    out.push(youK(f, F3(0.8, 0.07, -1.4), { expr: "nervous", look: -0.5 }));
    const t = (f - 505) / 76; // one leaf drifting down past the empty jar
    out.push(fx("leaf", "leaf", K.leaf(1), F3(-0.35 + 0.6 * t + 0.12 * Math.sin(t * 9), 2.0 - 1.9 * t, 0.4), 0.14, 100, 100, { roll: 0.8 * Math.sin(t * 7) }));
  }
  // ---- the room ----
  const bench = "IJKLMN".includes(s);
  if (bench && s !== "L" && s !== "N") {
    const ex = s === "I" ? (f < 640 ? "neutral" : "smile") : s === "K" ? (f < 830 ? "smile" : "grin") : s === "M" ? "dazed" : s === "N" ? "nervous" : "smile";
    out.push(man(f, D3(0, 0, -0.75), { expr: ex, look: s === "I" ? 0.25 : 0, headTilt: s === "I" ? 4 : s === "M" ? -4 : 0, armL: s === "N" ? "face" : undefined, armR: s === "K" && f > 840 ? "raise" : undefined }));
  }
  if (s === "J" || s === "K") {
    for (let i = 0; i < 6; i++) { // beetles crawling across the cable, from one handheld to the other
      const t0 = 696 + i * 13, t = (f - t0) / 70;
      if (t < 0 || t > 1 || (s === "K" && f > 800)) continue;
      const p0 = path(CABLE, t), p1 = path(CABLE, Math.min(1, t + 0.02)), dx = p1[0] - p0[0], dz = p1[2] - p0[2];
      const ph = Math.floor(f / 3) % 2;
      out.push(fx("cb" + i, "cb" + ph + (i % 3), K.beetle(ph * 0.25, i), D3(p0[0], p0[1] + 0.006, p0[2]), 0.05, 200, 260, { flat: true, rotY: Math.atan2(-dx, -dz) }));
    }
  }
  if (s === "K" && f > 790) for (let i = 0; i < 7; i++) { // sparkles over the glowing screens
    const t = ((f - 790 + i * 9) % 40) / 40, a = i * 0.9;
    out.push(fx("sp" + i, "sp" + q(t, 0.25), K.sparkle(i % 2 ? "#fff27a" : "#c8ffb0"), D3(0.07 * Math.cos(a), 1.0 + 0.08 * t, (i % 2 ? 0.22 : -0.17) + 0.05 * Math.sin(a)), 0.035 * (1 - Math.abs(t - 0.5)), 400, 400));
  }
  if (s === "L") {
    const pg = clamp(Math.floor((f - 900) / 9), 0, 12);
    out.push(fx("cal", "cal" + pg, K.calendar(pg, 30), D3(0.9, 1.05, -2.87), 0.75, 500, 620, { rotY: 0, shadow: true }));
    for (let i = 0; i < 12; i++) { const t0 = 900 + i * 9, t = (f - t0) / 22; if (t < 0 || t > 1 || i >= pg) continue;
      out.push(fx("pg" + i, "pg", K.page(i), D3(0.9 + (i % 2 ? 0.3 : -0.3) * t, 1.6 - 0.9 * t * t, -2.8 + 0.4 * t), 0.18, 200, 240, { roll: (i % 2 ? -1 : 1) * 2.5 * t })); }
  }
  if (s === "M") for (let i = 0; i < 7; i++) { // pages raining around him
    const t = ((f - 1019 + i * 6) % 40) / 40;
    out.push(fx("pm" + i, "pg", K.page(i), D3((i % 2 ? 1 : -1) * (0.36 + (i % 3) * 0.1), 2.3 - 1.4 * t, -0.4 + (i % 3) * 0.12), 0.14, 200, 240, { roll: (i % 2 ? -1 : 1) * (1 + 2 * t) }));
  }
  if (s === "N") {
    const crack = ramp(f, 1076, 1084), wob = f > 1072 ? 0.12 * Math.sin((f - 1072) * 0.7) * Math.exp(-(f - 1072) / 30) : 0;
    out.push(fx("pig", "pig" + q(crack, 0.2), K.piggy(crack, 1), D3(0.4, 0.95, 0.15), 0.2, 500, 400, { roll: wob, shadow: true }));
    if (f > 1084) { const t = clamp((f - 1084) / 18); out.push(fx("coin", "coin", K.coin(), D3(0.36 + 0.05 * t, 1.12 - 0.17 * easeIn(t), 0.17), 0.035, 100, 100, { roll: f * 0.4 })); }
  }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 54) out.push({ text: "IT STARTED\nWITH BUGS", y: 270, size: 150, color: "#ffe066", alpha: f < 48 ? 1 : 1 - (f - 48) / 6 });
  if (f >= BEAT.dr + 14 && f < 368) out.push({ text: "\"DR. BUG\"", y: 260, size: 160, color: "#ffe066", alpha: fade(BEAT.dr + 14, 368), scale: pp(BEAT.dr + 14) });
  if (f >= BEAT.guess && f < 1016) out.push({ text: "HOW MANY\nYEARS?", y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.guess, 1016), scale: pp(BEAT.guess) });
  if (f >= BEAT.comment && f < 1016) out.push({ text: "COMMENT A NUMBER", y: 470, size: 76, color: "#b8f08a", box: "rgba(20,12,30,0.75)", alpha: fade(BEAT.comment, 1016), scale: pp(BEAT.comment) });
  if (f >= BEAT.six && f < 1060) out.push({ text: "6 YEARS", y: 270, size: 190, color: "#ffe066", alpha: fade(BEAT.six, 1060), scale: pp(BEAT.six) });
  if (f >= BEAT.bank + 4 && f < 1142) out.push({ text: "NEARLY\nBROKE", y: 260, size: 150, alpha: fade(BEAT.bank + 4, 1142), scale: pp(BEAT.bank + 4) });
  return out;
};
