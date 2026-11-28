// "The Bath That Caught a Thief" (legend) — 1448 frames (48.3 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, spring, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";

export const FRAMES = 1448;
const TX = 1000, BX = 2000, DX = 2005;
export const SHOTS = [
  { id: "A", a: 0, b: 136, light: "interior", sunAt: [BX, 0, 0], shadowR: 6 },
  { id: "B", a: 137, b: 217, light: "day", sunAt: [0, 0, -20], shadowR: 50 },
  { id: "C", a: 218, b: 343, light: "interior", sunAt: [TX, 0, -2.5], shadowR: 8 },
  { id: "D", a: 344, b: 397, light: "day", sunAt: [0, 0, 0], shadowR: 8 },
  { id: "D2", a: 398, b: 531, light: "golden", sunAt: [0, 0, -30], shadowR: 8 },
  { id: "E", a: 532, b: 640, light: "interior", sunAt: [TX, 0, -2], shadowR: 8 },
  { id: "F", a: 641, b: 761, light: "interior", sunAt: [TX + 2.2, 0, 0.4], shadowR: 4 },
  { id: "G", a: 762, b: 908, light: "interior", sunAt: [BX, 0, 0], shadowR: 6 },
  { id: "H", a: 909, b: 1068, light: "interior", sunAt: [DX - 0.9, 0, 0], shadowR: 4 },
  { id: "I", a: 1069, b: 1183, light: "interior", sunAt: [DX + 0.75, 0, 0], shadowR: 4 },
  { id: "J", a: 1184, b: 1229, light: "interior", sunAt: [TX + 0.7, 0, -1], shadowR: 6 },
  { id: "K", a: 1230, b: 1306, light: "interior", sunAt: [BX + 1, 0, 0], shadowR: 6 },
  { id: "L", a: 1307, b: 1447, light: "day", sunAt: [0, 0, -12], shadowR: 16 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [136.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.9; };
const KICKS = [{ f: 425, a: 0.7 }, { f: 846, a: 1.0 }, { f: 988, a: 0.6 }, { f: 1123, a: 0.9 }, { f: 1193, a: 1.0 }, { f: 1374, a: 0.8 }];
const runZ = (f) => lerp(-26, -7, ramp(f, 1307, 1447, (t) => t));
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [BX + 0.3, 1.75, 3.9], [BX + 0.15, 1.1, 0.3], 38), C(60, [BX + 0.3, 1.72, 3.75], [BX + 0.15, 1.1, 0.3], 37), C(136, [BX + 1.0, 2.4, 5.6], [BX + 0.5, 0.9, 0], 42, 2, ss)],
  B: [C(137, [0, 15, 32], [0, 9, -80], 44), C(217, [0, 11, 22], [0, 9, -80], 42, -1)],
  C: [C(218, [TX + 0.3, 1.9, 4.0], [TX, 1.5, -2.4], 40), C(343, [TX + 0.25, 1.85, 3.2], [TX + 0.05, 1.55, -2.4], 37, 1)],
  D: [C(344, [0.3, 1.7, 3.7], [0, 1.55, 0], 38), C(397, [0.25, 1.68, 3.3], [0, 1.55, 0], 36, 2)],
  D2: [C(398, [0.35, 1.7, -26.2], [0, 1.6, -30], 38), C(425, [0.3, 1.68, -26.6], [0, 1.6, -30], 36, 0), C(440, [0.25, 1.7, -27.2], [0, 1.65, -30], 33, -3, easeOut), C(531, [0.25, 1.7, -27.4], [0, 1.65, -30], 32, -3)],
  E: [C(532, [TX + 0.9, 1.9, 3.9], [TX + 0.2, 1.6, -2], 42), C(640, [TX + 0.85, 1.85, 3.1], [TX + 0.3, 1.6, -1.6], 39, 1)],
  F: [C(641, [TX + 2.55, 1.45, 1.75], [TX + 2.2, 1.32, 0.4], 34), C(761, [TX + 1.85, 1.42, 1.65], [TX + 2.2, 1.32, 0.4], 32, 2)],
  G: [C(762, [BX + 0.5, 1.7, 4.2], [BX, 1.0, 0], 40), C(846, [BX + 0.45, 1.6, 3.6], [BX, 0.95, 0], 38), C(860, [BX + 0.4, 1.7, 4.3], [BX, 0.9, 0], 42, -2, easeOut), C(908, [BX + 0.4, 1.65, 4.0], [BX, 0.95, 0], 40, -2)],
  H: [C(909, [DX - 0.85, 1.85, 4.7], [DX - 0.9, 1.5, 0], 36), C(1068, [DX - 0.88, 1.8, 4.2], [DX - 0.92, 1.5, 0], 34, 1)],
  I: [C(1069, [DX + 0.75, 1.95, 3.9], [DX + 0.75, 1.35, 0], 36), C(1183, [DX + 0.8, 1.9, 3.5], [DX + 0.78, 1.35, 0], 34, 2)],
  J: [C(1184, [TX + 0.7, 1.75, 3.2], [TX + 0.7, 1.55, -1], 38), C(1229, [TX + 0.7, 1.75, 2.8], [TX + 0.7, 1.6, -1], 36, -2)],
  K: [C(1230, [BX + 0.3, 2.0, 4.6], [BX + 0.4, 0.6, 0], 42), C(1306, [BX + 1.3, 1.7, 4.0], [BX + 2.6, 0.4, 0.6], 40, 2)],
};
export const camAt = (f) => {
  const s = shotAt(f);
  if (s.id === "L") { const z = runZ(f); return { pos: [0.35, 1.65, z + 5.2], look: [0, 1.45, z - 0.5], fov: 40, roll: f >= 1374 ? 3 : 0, shake: f >= 1374 && f < 1382 ? [0.5 * (f % 2 ? 1 : -1), 0.3] : [0.05 * Math.sin(f * 1.1), 0.05 * Math.sin(f * 1.7)] }; }
  return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) });
};
const DOF = { A: [[0, 3.5, 8], [60, 3.5, 8], [136, 5.6, 5]], B: [[137, 80, 0]], C: [[218, 6, 5]], D: [[344, 3.6, 10]], D2: [[398, 3.8, 10], [440, 2.6, 12]], E: [[532, 5.5, 6]], F: [[641, 1.35, 12]],
  G: [[762, 4.2, 7]], H: [[909, 4.6, 8]], I: [[1069, 3.9, 8]], J: [[1184, 4.2, 8]], K: [[1230, 4.6, 5]], L: [[1307, 5.5, 8]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const sinkY = (f) => lerp(0.1, -0.33, ramp(f, 775, 840, easeOut));
export const worldAt = (f) => {
  const s = shotAt(f).id;
  let water = 0.8;
  if (s === "G") water = lerp(0.8, 0.86, ramp(f, 775, 846));
  if (s === "K") water = 0.56 + 0.02 * Math.sin(f * 0.3);
  const tilt = s === "H" ? 0.12 * Math.exp(-(f - 909) / 25) * Math.sin((f - 909) * 0.3) : 0;
  const silv = s === "H" && f >= 986 ? 1 + 0.15 * Math.exp(-(f - 986) / 6) * Math.cos((f - 986) * 0.6) : 1;
  const dropG = s === "I" && f >= 1078 ? lerp(1.8, 1.26, ramp(f, 1078, 1092, easeIn)) : null;
  return { water, tilt, silv, dropG };
};

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const IN = "#fff4e4";
const label = (txt, col) => (p) => { p.poly([[20, 20], [380, 20], [380, 130], [20, 130]], "#fbf3de", 6); K.txt(p, txt, 200, 78, 64, col); };

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(person("archA", K.ARCHI_BATH, [BX, -0.38, 0], { k: 1.5, expr: f < 60 ? "smile" : "laugh", armR: "raise", armL: f > 90 ? "raise" : "hip", seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), blob: false, tint: IN }));
    out.push(fx("crownA", "cA" + q((Math.sin(f * 0.2) + 1) / 2, 0.25), K.crown((Math.sin(f * 0.2) + 1) / 2), [BX + 0.55, 0.6, 1.4], 0.4, 400, 300, { tint: IN }));
    for (let i = 0; i < 2; i++) { const t = ((f + i * 21) % 42) / 42; out.push(fx("spA" + i, "s" + q(t, 0.1), K.splash(t), [BX - 0.75 + i * 1.45, 0.8, 0.5], 0.6, 600, 400, { tint: IN })); }
  }
  if (s === "B") for (let i = 0; i < 6; i++) { const z = -8 - i * 5 + ((f * 0.03 + i) % 3); out.push(person("tB" + i, K.TOWN(i), [(i % 2 ? 1.6 : -1.6), 0, z], { k: 0.7, mode: "stroll", phase: walk(f, 0, 1, 1.8).phase, facing: i % 2 ? 1 : -1, expr: "smile", seed: 60 + i })); }
  if (s === "C") {
    const given = f >= 290;
    out.push(person("kingC", K.KING, [TX - 0.55, 0.3, -3.3], { expr: given ? "smile" : "neutral", armR: given ? "hip" : "out", heldR: given ? null : K.bar(K.GOLD), kx: given ? "" : "g", after: K.crownOn, seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), tint: IN }));
    out.push(person("smithC", K.SMITH, [TX + 0.65, 0, -1.7], { expr: given ? "grin" : "smile", armL: given ? "raise" : undefined, heldL: given ? K.bar(K.GOLD) : null, kx: given ? "g" : "", facing: -1, look: -1, seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), tint: IN }));
    if (f >= 288 && f < 302) out.push(fx("pC", "p" + q((f - 288) / 14, 0.08), K.burst((f - 288) / 14, "#ffe27a"), [TX + 0.3, 1.5, -1.5], 1.2, 500, 500));
  }
  if (s === "D") {
    out.push(person("wA", K.TOWN(0), [-0.45, 0, 0], { expr: "grin", armR: "whisper", facing: 1, look: 1, seed: 61, blink: blinkAt(f, 61), tilt: br(f, 61) + 5, headTilt: 5 }));
    out.push(person("wB", K.TOWN(1), [0.55, 0, 0.3], { expr: f > 365 ? "shock" : "neutral", facing: -1, seed: 62, blink: blinkAt(f, 62), tilt: br(f, 62), armR: f > 365 ? "face" : undefined }));
  }
  if (s === "D2") {
    const sw = f >= 425;
    out.push(person("smithD", K.SMITH, [0, 0, -30], { k: 1.5, expr: f >= 488 ? "grin" : "whistle", armL: "raise", armR: "raise", heldL: K.bar(sw ? K.SILVER : K.GOLD), heldR: K.bar(sw ? K.GOLD : K.SILVER), kx: sw ? "sw" : "ns", look: sw ? 0.5 : -0.5, seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) }));
    if (f >= 423 && f < 437) out.push(fx("pD", "p" + q((f - 423) / 14, 0.08), K.burst((f - 423) / 14), [0, 1.4, -29.8], 1.4, 500, 500));
  }
  if (s === "E") {
    out.push(person("kingE", K.KING, [TX - 0.6, 0.3, -3.3], { expr: "stern", armR: f >= 548 ? "out" : "hip", armL: "hip", after: K.crownOn, seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), tint: IN }));
    out.push(person("archE", K.ARCHI, [TX + 0.95, 0, -0.9], { expr: f >= 600 ? "smile" : "nervous", armR: "face", facing: -1, look: -1, seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), tint: IN }));
    out.push(fx("crownE", "cE", K.crown(0), [TX + 2.2, 1.1, 0.4], 0.4, 400, 300, { tint: IN }));
  }
  if (s === "F") { const sh = (Math.sin(f * 0.15) + 1) / 2; out.push(fx("crownF", "cF" + q(sh, 0.25), K.crown(sh), [TX + 2.2, 1.1, 0.4], 0.42, 400, 300, { tint: IN, shadow: true })); }
  if (s === "G") {
    const spill = f >= 846, aha = f >= 880;
    out.push(person("archG", K.ARCHI_BATH, [BX, sinkY(f), 0], { k: 1.4, expr: aha ? "relief_open" : spill ? "shock" : "smile", armR: aha ? "up" : "raise", armL: aha ? "up" : "hip", seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), blob: false, tint: IN }));
    if (spill) {
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, t = clamp((f - 846 - i * 2) / 30); if (t > 0 && t < 1) out.push(fx("spG" + i, "s" + q(t, 0.1), K.splash(t), [BX + Math.cos(a) * 1.0, 0.75, Math.sin(a) * 1.0], 0.9, 600, 400, { tint: IN })); }
      const g = ramp(f, 846, 900, easeOut);
      out.push({ id: "pudG", key: "pud", draw: K.puddle(), cw: 500, ch: 280, k: 0.6, h: lerp(0.5, 3.0, g), flat: true, blob: false, shadow: false, pos: [BX + 0.2, 0.09, 0.9], rotY: 0.2, tint: IN });
    }
    if (aha && f < 896) out.push(fx("pG", "p" + q((f - 880) / 16, 0.08), K.burst((f - 880) / 16, "#ffe27a"), [BX, 1.6, -0.2], 1.4, 500, 500));
  }
  if (s === "H") {
    out.push(person("archH", K.ARCHI, [DX + 0.3, 0, -1.0], { expr: f >= 988 ? "grin" : "smile", armR: f >= 970 ? "out" : "hip", facing: -1, look: -1, seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), tint: IN }));
    out.push(fx("lg", "lg", label("GOLD", "#b8862a"), [DX - 1.45, 1.95, 0.02], 0.16, 400, 150, { tint: IN }));
    out.push(fx("ls", "ls", label("SILVER", "#6a6e7a"), [DX - 0.45, 1.95, 0.02], 0.16, 400, 150, { tint: IN }));
    if (f >= 986 && f < 1000) out.push(fx("pH", "p" + q((f - 986) / 14, 0.08), K.burst((f - 986) / 14, "#ffffff"), [DX - 0.45, 1.3, 0.1], 0.6, 500, 500));
  }
  if (s === "I") {
    out.push(fx("lg2", "lg", label("GOLD", "#b8862a"), [DX + 0.35, 1.62, 0.02], 0.13, 400, 150, { tint: IN }));
    out.push(fx("lc2", "lc", label("CROWN", "#a8322e"), [DX + 1.15, 1.62, 0.02], 0.13, 400, 150, { tint: IN }));
    if (f < 1123) out.push(fx("crownI", "cI", K.crown(0), [DX + 1.15, lerp(1.85, 1.24, ramp(f, 1108, 1122, easeIn)), 0.06], 0.26, 400, 300, { tint: IN }));
    if (f >= 1092 && f < 1112) { const t = (f - 1092) / 20; out.push(fx("spIg", "s" + q(t, 0.1), K.splash(t), [DX + 0.35, 1.28, 0.1], 0.18, 600, 400, { tint: IN })); }
    if (f >= 1122) { const t = clamp((f - 1122) / 26); if (t < 1) out.push(fx("spIc", "s" + q(t, 0.1), K.splash(t), [DX + 1.15, 1.28, 0.1], 0.42, 600, 400, { tint: IN }));
      out.push({ id: "pudI", key: "pud", draw: K.puddle(), cw: 500, ch: 280, k: 0.5, h: lerp(0.2, 0.55, ramp(f, 1122, 1150, easeOut)), flat: true, blob: false, shadow: false, pos: [DX + 1.2, 1.015, 0.35], rotY: 0.3, tint: IN }); }
  }
  if (s === "J") {
    out.push(person("smithJ", K.SMITH, [TX + 0.7, 0, -1.0], { k: 1.4, expr: "pained", armL: "face", armR: "face", blush: ramp(f, 1190, 1205) * 0.6, seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7) + 3 * Math.sin(f * 0.4), tint: IN }));
    for (const sx of [-1, 1]) out.push(person("guard" + sx, K.GUARD, [TX + 0.7 + sx * 1.0, 0, -1.6], { expr: "stern", armR: sx > 0 ? "hip" : undefined, armL: sx < 0 ? "hip" : undefined, facing: -sx, seed: 70 + sx, blink: blinkAt(f, 70 + sx), tilt: br(f, 70 + sx), tint: IN }));
  }
  if (s === "K") {
    for (let i = 0; i < 6; i++) out.push({ id: "fp" + i, key: "fp", draw: K.footprint(), cw: 100, ch: 120, k: 1, h: 0.26, flat: true, blob: false, shadow: false, pos: [BX + 1.2 + i * 0.55, 0.09, 0.5 + (i % 2) * 0.3], rotY: -Math.PI / 2, tint: IN });
    out.push({ id: "pudK", key: "pud", draw: K.puddle(), cw: 500, ch: 280, k: 0.6, h: 2.6, flat: true, blob: false, shadow: false, pos: [BX + 0.2, 0.09, 0.9], rotY: 0.2, tint: IN });
  }
  if (s === "L") {
    const z = runZ(f), w = walk(f, 1307, 3, 3.2), yell = f >= 1374;
    out.push(person("archL", K.ARCHI_TOWEL, [0, 0, z], { k: 1.4, mode: "stroll", phase: w.phase, expr: yell ? "laugh" : "grin", armR: "up", armL: yell ? "up" : "raise", seed: 3, blink: 0, tilt: 4 * Math.sin(w.phase * Math.PI * 2) }));
    const folk = [[-2.2, -12, 0], [2.3, -15, 1], [-2.0, -19, 2], [2.1, -22, 3], [-2.4, -9, 1]];
    folk.forEach(([x, zz, v], i) => { if (zz > z + 3) return; out.push(person("fL" + i, K.TOWN(v), [x, 0, zz], { k: 0.9, expr: i % 2 ? "shock" : "laugh", armR: i === 1 || i === 4 ? "face" : i === 2 ? "up" : undefined, armL: i === 1 || i === 4 ? "face" : undefined, facing: x > 0 ? -1 : 1, seed: 80 + i, blink: blinkAt(f, 80 + i), tilt: br(f, 80 + i) })); });
  }
  return out;
};
export const hudAt = (f) => {
  const out = [];
  if (f < 75) out.push({ text: "SOLVED\nIN A BATH?", y: 250, size: 116, alpha: f < 65 ? 1 : 1 - (f - 65) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= 140 && f < 215) out.push({ text: "SYRACUSE\nLONG AGO", y: 250, size: 96, alpha: Math.min(1, (f - 140) / 6, (215 - f) / 6) });
  if (f >= 488 && f < 530) out.push({ text: "GOLD OR SILVER?", y: 240, size: 90, color: "#dfe4ee", alpha: Math.min(1, (f - 488) / 6) });
  if (f >= 560 && f < 636) out.push({ text: "ARCHIMEDES", y: 230, size: 96, alpha: Math.min(1, (f - 560) / 6) });
  if (f >= 645 && f < 761) out.push({ text: "GUESS:\nPURE GOLD?\nYES OR NO", y: 290, size: 100, color: "#ffe066", alpha: Math.min(1, (f - 645) / 6) });
  if (f >= 940 && f < 1066) out.push({ text: "SAME WEIGHT", y: 240, size: 100, alpha: Math.min(1, (f - 940) / 6) });
  if (f >= 1135 && f < 1183) out.push({ text: "MORE WATER\n= SILVER!", y: 260, size: 100, color: "#ffe066", alpha: Math.min(1, (f - 1135) / 6) });
  if (f >= 1190 && f < 1229) out.push({ text: "CAUGHT!", y: 240, size: 130, color: "#ff6b5a", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1190) / 6) });
  if (f >= 1374 && f < 1406) out.push({ text: "EUREKA!", y: 250, size: 150, color: "#ffe066", scale: 1 + 0.15 * Math.max(0, 1 - (f - 1374) / 6) });
  if (f >= 1408) out.push({ text: "WOULD YOU\nRUN HOME TOO?\nYES OR NO", y: 290, size: 90, color: "#ffe066", alpha: Math.min(1, (f - 1408) / 8) });
  return out;
};
