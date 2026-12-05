// "Chopin's Heart Was Smuggled in a Jar" — YOU video (you = his sister in 1849, and you tonight), 1252 frames (41.72 s).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1252;
const S0 = 1000, RM = 1500, B0 = 2000, CH = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 105, light: "candle", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "B", a: 106, b: 219, light: "candle", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "C", a: 220, b: 294, light: "night", sunAt: [S0, 0, -8], shadowR: 14 },
  { id: "D", a: 295, b: 419, light: "candle", sunAt: [RM, 0, -3], shadowR: 6 },
  { id: "E", a: 420, b: 517, light: "candle", sunAt: [RM + 0.5, 0, -2.8], shadowR: 4 },
  { id: "F", a: 518, b: 566, light: "candle", sunAt: [RM, 0, -2.6], shadowR: 5 },
  { id: "G", a: 567, b: 687, light: "night", sunAt: [B0, 0, -7], shadowR: 12 },
  { id: "H", a: 688, b: 802, light: "candle", sunAt: [CH, 0, -6.5], shadowR: 7 },
  { id: "I", a: 803, b: 874, light: "candle", sunAt: [CH, 0, -3], shadowR: 12 },
  { id: "J", a: 875, b: 919, light: "candle", sunAt: [CH, 0, -6.5], shadowR: 6 },
  { id: "K", a: 920, b: 998, light: "candle", sunAt: [CH, 0, -7], shadowR: 4 },
  { id: "L", a: 999, b: 1079, light: "candle", sunAt: [CH, 0, -7], shadowR: 4 },
  { id: "M", a: 1080, b: 1174, light: "candle", sunAt: [CH, 0, -6.5], shadowR: 7 },
  { id: "N", a: 1175, b: 1251, light: "candle", sunAt: [0, 0, -3], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [219.5, 802.5, 1174.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } for (const c of [890, 906]) { const d = f - c; if (d >= 0 && d < 4) v = Math.max(v, 0.45 * (1 - d / 4)); } return v * 0.85; };
const BEAT = { heart: 131, smuggled: 148, jar: 189, paris: 220, y1849: 243, sister: 295, died: 363, alcohol: 452, cognac: 476, hide: 525, cloak: 558, russian: 581, border: 595, warsaw: 628,
  guess: 688, opened: 748, y2014: 803, midnight: 837, sci: 875, secret: 901, allowed: 940, open: 965, wax: 1015, seal: 1039, nobody: 1080, fifty: 1136, older: 1203, got: 1245 };
const KICKS = [{ f: BEAT.jar, a: 0.35 }, { f: 790, a: 0.3 }, { f: BEAT.allowed, a: 0.35 }, { f: 1112, a: 0.4 }];
export const worldAt = (f) => ({
  pole: ramp(f, BEAT.border, BEAT.border + 22, ss),
  slab: f < 803 ? (f < 688 ? 1 : 1 - ramp(f, 688, 690) + ramp(f, 776, 790, easeIn)) : f < 1080 ? 1 - ramp(f, BEAT.sci + 2, BEAT.sci + 14) : ramp(f, 1098, 1112, easeIn),
});

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.3, 1.3, -0.75], [0.3, 1.25, -3.0], 42, 2), C(105, [0.3, 1.3, -1.05], [0.3, 1.27, -3.0], 40, 0)],
  B: [C(106, [0.4, 1.4, -0.95], [0.4, 1.45, -3.0], 42, 0), C(219, [0.42, 1.42, -1.25], [0.42, 1.48, -3.0], 40, -2)],
  C: [C(220, [S0 + 0.4, 2.4, 6.0], [S0, 1.4, -12.0], 44, 0), C(294, [S0 + 0.2, 2.0, 3.2], [S0, 1.4, -12.0], 42, -1)],
  D: [C(295, [RM - 0.1, 1.75, -0.4], [RM - 0.2, 1.6, -3.0], 44, 0), C(419, [RM - 0.1, 1.78, -0.9], [RM - 0.2, 1.68, -3.0], 40, 2)],
  E: [C(420, [RM + 0.48, 1.02, -1.75], [RM + 0.55, 0.97, -2.6], 38, 0), C(517, [RM + 0.5, 1.0, -1.95], [RM + 0.55, 0.97, -2.6], 36, -2)],
  F: [C(518, [RM + 0.1, 1.6, -0.5], [RM + 0.1, 1.45, -2.6], 42, 0), C(566, [RM + 0.1, 1.62, -0.75], [RM + 0.1, 1.48, -2.6], 40, 3)],
  G: [C(567, [B0 - 0.5, 1.9, 3.2], [B0 + 0.3, 1.25, -8.0], 44, 0), C(687, [B0 - 0.3, 1.75, 0.6], [B0 + 0.1, 1.35, -6.0], 42, -2, ss)],
  H: [C(688, [CH - 0.2, 1.7, -2.4], [CH - 0.25, 1.45, -7.0], 42, 0), C(802, [CH - 0.3, 1.65, -2.95], [CH - 0.3, 1.45, -7.0], 40, 2)],
  I: [C(803, [CH, 2.3, 5.5], [CH, 1.6, -7.0], 44, 0), C(874, [CH, 2.1, 3.6], [CH, 1.55, -7.0], 42, -1)],
  J: [C(875, [CH, 1.65, -1.3], [CH, 1.4, -7.0], 42, 0), C(919, [CH, 1.62, -1.8], [CH, 1.42, -7.0], 40, 2)],
  K: [C(920, [CH, 1.36, -5.8], [CH, 1.26, -7.0], 40, 0), C(998, [CH, 1.34, -6.05], [CH, 1.26, -7.0], 38, -2)],
  L: [C(999, [CH + 0.15, 1.3, -6.0], [CH, 1.26, -7.0], 38, 0), C(1079, [CH + 0.08, 1.3, -6.2], [CH, 1.26, -7.0], 36, 2)],
  M: [C(1080, [CH, 1.75, -0.9], [CH, 1.45, -7.0], 44, 0), C(1174, [CH, 1.7, -1.6], [CH, 1.45, -7.0], 40, -1)],
  N: [C(1175, [0.3, 1.32, -0.7], [0.3, 1.3, -3.0], 44, 0), C(1230, [0.3, 1.38, -1.4], [0.3, 1.4, -3.0], 41, 0, ss), C(1251, [0.3, 1.4, -1.6], [0.3, 1.42, -3.0], 40, -4, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.2, 10]], B: [[106, 1.6, 11]], C: [[220, 9, 0]], D: [[295, 2.6, 10]], E: [[420, 0.85, 13]], F: [[518, 2.1, 10]], G: [[567, 8, 0]],
  H: [[688, 4.6, 6]], I: [[803, 8, 0]], J: [[875, 4.0, 6]], K: [[920, 1.15, 12]], L: [[999, 1.0, 12]], M: [[1080, 4.6, 5]], N: [[1175, 2.3, 10], [1230, 1.3, 12]] };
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
const sister = (f, pos, opt = {}) => person("sis", K.SISTER, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...opt });
const guard = (n, f, pos, opt = {}) => person("g" + n, K.GUARD, pos, { seed: 7 + n, blink: blinkAt(f, 7 + n), tilt: br(f, 7 + n), h: 2.35, ...opt });
const sci = (n, f, pos, opt = {}) => person("s" + n, [K.SCI1, K.SCI2, K.SCI3][n], pos, { seed: 11 + n, blink: blinkAt(f, 11 + n), tilt: br(f, 11 + n), after: n === 1 ? K.glasses : undefined, ...opt });
const jarCard = (id, s, pos, h = 0.32) => ({ id, key: id + JSON.stringify(s), draw: K.jar(s), pos, h, cw: 300, ch: 420, k: 1.4, blob: false });
const notes = (out, f, x, y, z, n = 3) => { for (let i = 0; i < n; i++) { const t = ((f + i * 25) % 75) / 75; out.push(fx("nt" + i, "nt" + i, K.note(i), [x + (i - 1) * 0.3 + 0.08 * Math.sin(t * 6 + i), y + 0.6 * t, z], 0.16 * Math.sin(Math.PI * t) + 0.001, 200, 240)); } };

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  // ---------- you tonight, in bed with the phone ----------
  if (s === "A" || s === "B") {
    const shock = s === "B" && f >= BEAT.smuggled - 2;
    out.push(youNow(f, [0.3, 0.45, -3.0], { mode: "sit", expr: s === "A" ? "smile_closed" : shock ? "shock" : "neutral", armR: "hold", heldR: K.phoneHeld, kx: "ph", look: 0, headTilt: s === "A" ? 4 * Math.sin(f * 0.05) : 0 }));
    notes(out, f, 0.3, 1.55, -2.7);
    if (s === "B" && f >= BEAT.jar - 6) out.push({ ...jarCard("jarB", { glow: 1 }, [0.68, 1.62 + 0.03 * Math.sin(f * 0.15), -2.8], 0.3 * popIn(f, BEAT.jar - 6, 8) + 0.001), roll: 0.1 * Math.sin(f * 0.1) });
  }
  // ---------- Paris, 1849: you walk home along the street ----------
  if (s === "C") {
    const w = walk(f, 220, 1.2);
    const z = -9.0 + w.dist;
    out.push(sister(f, [S0 - 0.2, 0, z], { mode: "stroll", phase: w.phase, expr: "pained" }));
  }
  // ---------- the room: his piano, closed ----------
  if (s === "D") {
    const sad = f >= BEAT.died;
    out.push(sister(f, [RM - 0.15, 0, -2.95], { expr: sad ? "pained" : "nervous", look: sad ? 0.25 : 0, headTilt: sad ? -6 : 0, armL: sad ? "face" : undefined }));
  }
  if (s === "E") {
    out.push(jarCard("jarE", {}, [RM + 0.55, 0.81, -2.6], 0.3));
    out.push(sister(f, [RM + 0.25, 0, -3.9], { expr: "pained", look: 0.5 }));
  }
  if (s === "F") {
    const hidden = f >= BEAT.cloak - 2;
    out.push(sister(f, [RM + 0.1, 0, -2.6], { expr: hidden ? "nervous" : "stern", look: hidden ? 0.75 : 0.25, armR: "hold", heldR: hidden ? K.cloakHeld(K.CLOAK) : K.jarHeld, kx: hidden ? "cl" : "jar" }));
  }
  // ---------- the border post at night ----------
  if (s === "G") {
    const w = walk(f, 567, 1.3);
    const z = Math.min(-3.6, -9.6 + w.dist);
    out.push(sister(f, [B0 - 0.25, 0, z], { mode: z < -3.61 ? "stroll" : "stand", phase: w.phase, expr: "nervous", look: 0.5, armR: "hold", heldR: K.cloakHeld(K.CLOAK), kx: "cl" }));
    const eyeing = f >= BEAT.russian;
    out.push(guard(0, f, [B0 + 1.25, 0, -6.0], { expr: f >= BEAT.border + 20 ? "neutral" : "stern", look: -0.75, armR: "raise", heldR: K.lanternHeld, kx: "lan", headTilt: eyeing ? 4 : 0 }));
    out.push(guard(1, f, [B0 + 3.5, 0, -5.4], { expr: "stern", look: -0.5, armL: f >= BEAT.border - 2 && f < BEAT.border + 26 ? "out" : undefined }));
  }
  // ---------- Warsaw: you put the jar in the stone niche ----------
  if (s === "H") {
    const placed = f >= 704;
    out.push(sister(f, [CH - 0.65, 0, -6.4], { expr: f >= 760 ? "relief" : "nervous", look: placed ? 0.75 : 0.5, armR: placed ? undefined : "out", heldR: placed ? undefined : K.jarHeld, kx: placed ? "" : "jar" }));
    if (placed) out.push(jarCard("jarN", {}, [CH, 1.09, -7.02], 0.3));
    if (f >= BEAT.opened) out.push(fx("qH", "q", K.qmark(), [CH + 0.55, 2.0 + 0.03 * Math.sin(f * 0.15), -6.6], 0.4 * popIn(f, BEAT.opened, 7), 300, 340));
  }
  // ---------- 2014, near midnight: a small team walks in ----------
  if (s === "I") {
    const P3 = [[CH - 0.75, -5.6], [CH + 0.8, -5.4], [CH + 0.05, -3.4]];
    for (let n = 0; n < 3; n++) {
      out.push(sci(n, f, [P3[n][0], 0, P3[n][1]], { expr: n === 0 ? "nervous" : f >= BEAT.midnight && n === 1 ? "whistle" : "neutral", look: n === 2 ? 0 : n === 0 ? 0.5 : -0.5, armR: n === 2 ? "raise" : undefined, heldR: n === 2 ? K.torchHeld : undefined, kx: n === 2 ? "tor" : "" }));
    }
    out.push(jarCard("jarN", {}, [CH, 1.09, -7.02], 0.3));
  }
  if (s === "J") {
    out.push(jarCard("jarN", {}, [CH, 1.09, -7.02], 0.3));
    out.push(sci(0, f, [CH - 0.72, 0, -5.9], { expr: "smile", look: 0.75, armR: "raise", heldR: K.cameraHeld, kx: "cam" }));
    out.push(sci(1, f, [CH + 0.64, 0, -5.7], { expr: f >= BEAT.secret ? "nervous" : "neutral", look: -0.5, armL: f >= BEAT.secret - 3 ? "whisper" : undefined }));
    for (const c of [890, 906]) if (f >= c && f < c + 8) out.push(fx("fl", "fl" + (f - c), K.flashStar((f - c) / 8), [CH - 0.42, 1.75, -5.7], 0.45, 400, 400));
  }
  // ---------- close: not allowed to open it; hot wax ----------
  if (s === "K") {
    out.push(jarCard("jarN", {}, [CH, 1.09, -7.02], 0.3));
    if (f >= BEAT.allowed) out.push(fx("xK", "x", K.redX(), [CH, 1.2, -6.9], 0.3 * popIn(f, BEAT.allowed, 6), 400, 400));
  }
  if (s === "L") {
    const w = q(ramp(f, BEAT.wax - 4, BEAT.seal + 14), 0.05);
    out.push(jarCard("jarW", { wax: w }, [CH, 1.09, -7.02], 0.3));
  }
  // ---------- the niche closes for fifty years ----------
  if (s === "M") {
    out.push(jarCard("jarS", { wax: 1 }, [CH, 1.09, -7.02], 0.3));
    out.push(sci(0, f, [CH - 0.7, 0, -5.6], { expr: f >= BEAT.fifty ? "dazed" : f >= 1112 ? "relief" : "neutral", look: 0.75 }));
    out.push(sci(1, f, [CH + 0.7, 0, -5.8], { expr: "neutral", look: -0.75, armL: f >= 1090 && f < 1112 ? "out" : undefined }));
  }
  // ---------- twist: back to you, tonight ----------
  if (s === "N") {
    const hit = f >= BEAT.older - 2;
    out.push(youNow(f, [0.3, 0.45, -3.0], { mode: "sit", expr: hit ? "shock" : "dazed", armR: "hold", heldR: K.phoneHeld, kx: "ph", armL: hit ? "out" : undefined, headTilt: hit ? -5 : 0 }));
    notes(out, f, 0.3, 1.6, -2.7, 2);
  }
  return out;
};

export const hudAt = (f) => {
  const out = [];
  const pop = (t0) => 1 + 0.1 * Math.max(0, 1 - (f - t0) / 6);
  if (f < 100) out.push({ text: "THAT SAD\nPIANO SONG?", y: 260, size: 140, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.heart && f < BEAT.jar) out.push({ text: "ITS WRITER'S\nHEART...", y: 250, size: 120, scale: pop(BEAT.heart) });
  if (f >= BEAT.jar && f < 220) out.push({ text: "...IN A JAR?!", y: 260, size: 140, color: "#ffe066", scale: pop(BEAT.jar) });
  if (f >= BEAT.paris && f < 295) out.push({ text: "PARIS", y: 220, size: 140, scale: pop(BEAT.paris) });
  if (f >= BEAT.y1849 && f < 295) out.push({ text: "1849", y: 380, size: 130, color: "#ffe066", scale: pop(BEAT.y1849) });
  if (f >= BEAT.sister && f < BEAT.died) out.push({ text: "YOU'RE HIS\nSISTER", y: 250, size: 120, scale: pop(BEAT.sister) });
  if (f >= BEAT.died && f < 420) out.push({ text: "CHOPIN\nDIED AT 39", y: 250, size: 120, color: "#ffe066", scale: pop(BEAT.died) });
  if (f >= BEAT.alcohol && f < 518) out.push({ text: "IN ALCOHOL", y: 230, size: 120, scale: pop(BEAT.alcohol) });
  if (f >= BEAT.cognac && f < 518) out.push({ text: "MAYBE COGNAC", y: 380, size: 80, color: "#ffe066", scale: pop(BEAT.cognac) });
  if (f >= BEAT.hide && f < 567) out.push({ text: "HIDE IT!", y: 250, size: 140, color: "#ffe066", scale: pop(BEAT.hide) });
  if (f >= BEAT.russian && f < BEAT.warsaw) out.push({ text: "RUSSIAN\nBORDER GUARDS", y: 250, size: 110, scale: pop(BEAT.russian) });
  if (f >= BEAT.warsaw && f < 688) out.push({ text: "HOME TO\nWARSAW", y: 250, size: 120, color: "#ffe066", scale: pop(BEAT.warsaw) });
  if (f >= BEAT.guess && f < 722) out.push({ text: "GUESS!", y: 260, size: 150, color: "#ffe066", scale: pop(BEAT.guess) });
  if (f >= 722 && f < 803) { out.push({ text: "EVER OPENED\nAGAIN?", y: 250, size: 120, color: "#ffe066", scale: pop(722) }); if (f >= 740) out.push({ text: "COMMENT YES OR NO", y: 470, size: 66, scale: pop(740) }); }
  if (f >= BEAT.y2014 && f < 875) out.push({ text: "2014", y: 220, size: 150, color: "#9fe8ff", scale: pop(BEAT.y2014) });
  if (f >= BEAT.midnight && f < 875) out.push({ text: "NEAR MIDNIGHT", y: 390, size: 84, scale: pop(BEAT.midnight) });
  if (f >= BEAT.secret - 4 && f < 920) out.push({ text: "IN SECRET", y: 240, size: 130, scale: pop(BEAT.secret - 4) });
  if (f >= BEAT.allowed && f < 999) out.push({ text: "NOT ALLOWED\nTO OPEN IT", y: 250, size: 116, color: "#ffb3a0", scale: pop(BEAT.allowed) });
  if (f >= BEAT.wax && f < 1080) out.push({ text: "HOT WAX", y: 240, size: 140, color: "#ffe066", scale: pop(BEAT.wax) });
  if (f >= BEAT.fifty - 4 && f < 1175) out.push({ text: "NEXT LOOK:\n2064", y: 250, size: 130, color: "#9fe8ff", scale: pop(BEAT.fifty - 4) });
  if (f >= BEAT.older - 2) out.push({ text: "OLDER THAN\nHE EVER GOT.", y: 260, size: 120, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - BEAT.older + 2) / 6) });
  return out;
};
