// Cinemas Hated Popcorn — 1590 frames (53.0 s), Jarnathan v3 voice. MYTH-FLIP (slot2), YOU video.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { PX, CX, SX, MX, TOYS, GOLD, GZ } from "./world.js";
export const FRAMES = 1590;
const S = (id, a, b, set, light, sunAt, shadowR = 6) => ({ id, a, b, set, light, sunAt, shadowR });
const CIN = [0, 0.5, -1.5], PAL = [PX, 0, -3], COAT = [CX, 0, -0.5], STR = [SX, 0, -2], MAP = [MX, 0, -5], GOL = [MX, 0, GZ - 1];
export const SHOTS = [
  S("A", 0, 64, "cin", "movie", CIN, 8), S("B", 65, 187, "cin", "movie", CIN, 8), S("C", 188, 320, "pal", "palace", PAL, 14), S("D", 321, 422, "pal", "palace", PAL, 9), S("E", 423, 486, "pal", "palace", PAL, 9),
  S("F", 487, 532, "pal", "palace", [PX, 0, 1], 5), S("G", 533, 597, "coat", "interior", COAT), S("H", 598, 670, "coat", "interior", COAT), S("I", 671, 785, "pal", "palace", PAL, 8),
  S("J", 786, 903, "str", "hardtimes", STR, 16), S("K", 904, 984, "str", "golden", STR, 10), S("L", 985, 1126, "map", "day", MAP, 11), S("M", 1127, 1209, "map", "day", GOL, 5), S("N", 1210, 1249, "map", "day", GOL, 5),
  S("O", 1250, 1367, "map", "day", MAP, 11), S("P", 1368, 1424, "map", "day", GOL, 5), S("Q", 1425, 1466, "pal", "palacedull", PAL, 9), S("R", 1467, 1540, "cin", "movie", CIN, 8), S("T", 1541, 1589, "cin", "movie", CIN, 8),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 188, 1), fl(f, 785.5, 0.9), fl(f, 903.5, 0.5), fl(f, 1249.5, 0.9), fl(f, 1466.5, 0.9));
const KICKS = [{ f: 120, a: 0.5 }, { f: 149, a: 0.9 }, { f: 427, a: 0.9 }, { f: 511, a: 1 }, { f: 573, a: 0.6 }, { f: 621, a: 0.5 }, { f: 884, a: 0.4 }, { f: 1106, a: 0.5 }, { f: 1213, a: 0.4 }, { f: 1391, a: 0.5 }, { f: 1582, a: 0.4 }];

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const at = (X) => (x, y, z) => [X + x, y, z];
const N3 = at(0), P3 = at(PX), O3 = at(CX), S3 = at(SX), M3 = at(MX), G3 = (x, y, z) => [MX + x, y, GZ + z];
const CAMS = {
  A: [C(0, N3(0.25, 1.75, 2.75), N3(0, 1.5, 0), 42, -3), C(40, N3(0.1, 1.7, 2.5), N3(0, 1.52, 0), 42, 0, ss), C(64, N3(0.05, 1.7, 2.4), N3(0, 1.52, 0), 42, 1)],
  B: [C(65, N3(-0.35, 1.9, 3.5), N3(0.12, 1.75, -0.6), 43, 0), C(118, N3(-0.25, 1.95, 3.4), N3(0.14, 1.85, -0.6), 43, 0, ss), C(187, N3(0.2, 2.0, 3.1), N3(0.14, 1.9, -0.6), 43, 3, ss)],
  C: [C(188, P3(0.3, 4.6, 2.2), P3(0, 5.4, -3), 52, -3), C(276, P3(0.2, 2.6, 7.4), P3(0, 3.3, -4), 50, 0, ss, [P3(0.4, 4.4, 5.2)]), C(320, P3(0.0, 2.4, 7.8), P3(0, 3.2, -4), 50)],
  D: [C(321, P3(-0.5, 1.5, 4.6), P3(0.05, 1.35, 0), 43, 2), C(422, P3(0.5, 1.6, 5.6), P3(0.02, 1.35, 1.5), 43, -1, ss)],
  E: [C(423, P3(-0.55, 1.75, 5.2), P3(0.1, 1.55, 1), 43, 0), C(436, P3(-0.2, 1.7, 4.9), P3(0.02, 1.65, 1), 42, -4, easeOut), C(486, P3(-0.15, 1.75, 4.6), P3(0.02, 1.68, 1), 42, -2)],
  F: [C(487, P3(0.12, 0.42, 3.4), P3(0, 0.95, 1), 46, 2), C(532, P3(0.04, 0.34, 2.95), P3(0, 0.82, 1), 46, -2, ss)],
  G: [C(533, O3(0.5, 1.8, 3.6), O3(0.1, 2.15, -0.8), 46, 1), C(566, O3(0.3, 1.8, 3.4), O3(0.02, 2.3, -0.8), 46, 0, ss), C(597, O3(0.1, 1.9, 3.5), O3(0, 2.4, -0.8), 46, 0, ss)],
  H: [C(598, O3(-0.4, 1.9, 3.2), O3(0.0, 1.85, -1.9), 44, 0), C(621, O3(-0.1, 1.9, 3.0), O3(0, 1.9, -1.9), 44, 0, ss), C(670, O3(0.2, 1.85, 2.7), O3(0, 1.9, -1.9), 44, 3, ss)],
  I: [C(671, P3(0.15, 1.75, 4.8), P3(0, 1.5, 1), 42, 0), C(718, P3(-0.1, 1.7, 4.4), P3(0, 1.5, 1), 42, 1, ss), C(785, P3(0.1, 1.7, 3.9), P3(0, 1.55, 1), 42, -1, ss)],
  J: [C(786, S3(-0.6, 4.6, 7.6), S3(0, 3.0, -8), 48, -3), C(836, S3(-0.1, 2.0, 5.2), S3(0, 1.7, -3), 45, 0, ss), C(903, S3(0.1, 1.75, 3.5), S3(0, 1.5, -1), 43, 2, ss)],
  K: [C(904, S3(-0.5, 1.7, 4.6), S3(0.1, 1.5, -1), 44, 0), C(943, S3(-0.1, 1.7, 4.3), S3(0.12, 1.55, -1), 43, 0, ss), C(984, S3(0.15, 1.65, 3.9), S3(0.12, 1.55, -1), 43, -2, ss)],
  L: [C(985, M3(0.5, 1.5, 3.0), M3(0, 0.25, -1.2), 46, 3), C(1044, M3(0.2, 2.7, 3.2), M3(0, 0.1, -2.4), 46, 0, ss), C(1106, M3(0, 5.6, 3.2), M3(0, 0, -4.4), 48, 0, ss), C(1126, M3(0, 5.8, 3.1), M3(0, 0, -4.4), 48)],
  M: [C(1127, G3(-0.6, 2.2, 5.2), G3(0, 0.95, -1.4), 45, -2), C(1209, G3(0.2, 1.7, 4.6), G3(0, 1.05, -1.4), 44, 0, ss)],
  N: [C(1210, G3(0.25, 1.9, 0.7), G3(0, 1.95, -2.9), 40, -2), C(1249, G3(0.1, 1.85, 0.1), G3(0, 2.02, -2.9), 40, 2, ss)],
  O: [C(1250, M3(-0.6, 1.1, 2.9), M3(0, 0.75, -2), 48, -2), C(1300, M3(0.2, 1.7, 2.9), M3(0, 0.8, -3), 48, 0, ss), C(1367, M3(0.3, 2.7, 3.5), M3(0, 1.0, -4.5), 49, 2, ss)],
  P: [C(1368, G3(0.5, 1.5, 4.4), G3(0, 0.95, -1.4), 44, 2), C(1424, G3(0.1, 1.45, 3.9), G3(0, 0.95, -1.4), 44, -1, ss)],
  Q: [C(1425, P3(0.5, 2.0, -0.6), P3(0, 1.6, -5.4), 46, 2), C(1466, P3(0.25, 1.75, -1.9), P3(0, 1.45, -5.4), 45, -1, ss)],
  R: [C(1467, N3(0.3, 1.7, 2.9), N3(0, 1.45, 0), 42, 2), C(1540, N3(0.05, 1.6, 2.2), N3(0, 1.42, 0), 41, -1, ss)],
  T: [C(1541, N3(0.35, 2.2, 4.2), N3(0.2, 1.8, -1), 46, 0), C(1580, N3(0.15, 2.5, 4.7), N3(0.25, 1.95, -1.6), 47, 0, easeOut), C(1589, N3(0.15, 2.5, 4.6), N3(0.25, 1.95, -1.6), 47)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.6, 10]], B: [[65, 3.8, 6]], C: [[188, 0, 0]], D: [[321, 4.2, 8]], E: [[423, 3.4, 8]], F: [[487, 1.6, 4]], G: [[533, 4.2, 5]], H: [[598, 4.2, 6]], I: [[671, 3.4, 9]], J: [[786, 8, 0], [836, 6, 5], [903, 4, 8]], K: [[904, 5, 6]], L: [[985, 0, 0]], M: [[1127, 5.6, 5]], N: [[1210, 4.2, 9]], O: [[1250, 5, 3]], P: [[1368, 5, 5]], Q: [[1425, 6, 4]], R: [[1467, 2.6, 10]], T: [[1541, 0, 0]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

// ---------- popcorn physics ----------
const rnd = (n) => { const x = Math.sin(n * 127.1 + 4.7) * 43758.5453; return x - Math.floor(x); };
/** endless fountain: n kernels from p, life L frames, up-speed v, spread r (m), size s */
const fountain = (out, f, p, n, L, v, r, s, seed = 0, g = 0.011, floor = -9) => { for (let i = 0; i < n; i++) { const t = (f + i * (L / n) + rnd(i + seed) * 3) % L, c = Math.floor((f + i * (L / n)) / L), a = rnd(i * 3 + c + seed) * 6.283, k = r * (0.3 + 0.7 * rnd(i * 5 + c)) / L, vv = v * (0.75 + 0.4 * rnd(i * 7 + c + seed)); const y = p[1] + vv * t - 0.5 * g * t * t; if (y < floor) continue; out.push([p[0] + Math.cos(a) * k * t, y, p[2] + Math.sin(a) * k * t, s * Math.min(1, t / 3 + 0.2), t * 0.25 + i]); } };
/** one-shot burst at frame f0 */
const burst = (out, f, f0, p, n, v, r, s, seed = 0, g = 0.011, floor = 0) => { const t = f - f0; if (t < 0 || t > 60) return; for (let i = 0; i < n; i++) { const a = rnd(i * 3 + seed) * 6.283, k = r * (0.3 + 0.7 * rnd(i * 5 + seed)) / 30, vv = v * (0.5 + 0.6 * rnd(i * 7 + seed)), y = Math.max(floor, p[1] + vv * t - 0.5 * g * t * t); out.push([p[0] + Math.cos(a) * k * t, y, p[2] + Math.sin(a) * k * t, s, y > floor ? t * 0.25 + i : i]); } };
const CINB = [0, 1.35, 0.35];
const walkZ = (f) => lerp(-1.9, 1.6, clamp((f - 321) / 101));
const FK = (f) => { // the kernel that falls on the carpet, slow motion
  if (f < 511) { const t = (f - 487) / 24; return [PX + 0.12, lerp(0.95, 0.09, t * t), 1.6, 0.13, 1 + t * 3]; }
  const b = f - 511, y = b < 12 ? 0.16 * Math.sin((b / 12) * Math.PI) : b < 18 ? 0.05 * Math.sin(((b - 12) / 6) * Math.PI) : 0; return [PX + 0.12 + 0.006 * Math.min(b, 18), 0.09 + y, 1.6 + 0.002 * b, 0.13, 4 + Math.min(b, 18) * 0.12]; };
const ROWON = (i) => 1044 + (i * 60) / 80;
export const worldAt = (f) => {
  const id = shotAt(f).id, k = [], w = { k };
  if (id === "A") { fountain(k, f + 14, CINB, 26, 34, 0.15, 1.1, 0.055, 0); }
  if (id === "B") { burst(k, f, 118, CINB, 40, 0.16, 1.4, 0.055, 5, 0.011, 0.55); }
  if (id === "D") { const z = walkZ(f); for (let i = 0; i < 16; i++) { const f0 = 324 + i * 6, zz = walkZ(f0) + 0.1, t = f - f0; if (t < 0) continue; const y = Math.max(0.1, 1.35 + 0.03 * t - 0.5 * 0.016 * t * t); k.push([PX + 0.3 + 0.35 * (rnd(i) - 0.3) * Math.min(1, t / 14), y, zz - 0.05 * rnd(i + 3), 0.06, y > 0.1 ? t * 0.3 : i]); } }
  if (id === "E") { for (let i = 0; i < 16; i++) k.push([PX + 0.3 + 0.35 * (rnd(i) - 0.3), 0.1, walkZ(324 + i * 6), 0.06, i]); burst(k, f, 427, [PX - 0.62, 1.4, 1.75], 14, 0.12, 0.7, 0.055, 9, 0.011, 0.1); }
  if (id === "F") k.push(FK(f));
  if (id === "G") w.sign = f < 573 ? -1.9 * (1 - easeIn(clamp((f - 561) / 12))) : 0.35 * Math.exp(-(f - 573) / 9) * Math.sin((f - 573) * 0.55);
  if (id === "H") { w.sign = -2.2; burst(k, f, 621, [CX, 2.2, -1.4], 10, 0.07, 0.8, 0.05, 3); }
  if (id === "I") { fountain(k, f, [PX - 0.78, 1.95, 1.2], 4, 26, 0.09, 0.35, 0.045, 2); fountain(k, f, [PX + 0.78, 1.95, 1.2], 4, 26, 0.09, 0.35, 0.045, 8); }
  if (id === "J") w.cart = false;
  if (id === "K") { w.cartX = 3.2 * (1 - ramp(f, 900, 922, easeOut)); fountain(k, f, [SX + 0.4 + w.cartX, 2.08, -1.1], 34, 46, 0.14, 1.3, 0.06, 4); }
  if (id === "L") { w.mach = (i) => back(clamp((f - ROWON(i)) / 9), 2.2); for (let i = 0; i < 80; i += 2) { const t = f - ROWON(i); if (t > 2 && t < 34) { const p = TOYS[i]; for (let j = 0; j < 3; j++) { const a = i + j * 2.1; k.push([MX + p[0] + Math.cos(a) * 0.006 * t, 0.75 + 0.045 * t - 0.0016 * t * t, p[1] + Math.sin(a) * 0.006 * t, 0.045, t * 0.3 + j]); } } } }
  if (id === "M" || id === "N") w.sag = () => 0;
  if (id === "O") { const g = ramp(f, 1276, 1330, clamp); w.bounce = 1; for (let i = 0; i < 80 && k.length < 168; i++) { const p = TOYS[i], n = i < 40 ? 3 : 1; for (let j = 0; j < n; j++) { const L = 30, t = (f + j * 10 + rnd(i) * 30) % L, a = rnd(i * 3 + j) * 6.28; k.push([MX + p[0] + Math.cos(a) * 0.009 * t, 0.72 + (0.05 + 0.03 * g) * t - 0.0022 * t * t, p[1] + Math.sin(a) * 0.009 * t, 0.05 + 0.02 * g, t * 0.3 + i]); } } }
  if (id === "P") w.sag = (i) => { const t = (f - 1391 - i * 4) / 14; return t < 0 ? 0 : clamp(1 - Math.exp(-4 * t) * Math.cos(6 * t), 0, 1.2); };
  if (id === "R") fountain(k, f, CINB, 8, 34, 0.11, 0.7, 0.05, 3);
  if (id === "T") fountain(k, f, CINB, 40, 44, 0.16, 2.6, 0.06, 6);
  return w;
};

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: q(opt.blink ?? 0, 0.1), facing: opt.facing ?? 0, seed: opt.seed ?? 1, tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const you = (f, pos, o = {}) => person("you", K.YOU, pos, { seed: 3, blink: f < 30 ? 0 : blinkAt(f, 3), tilt: idle(f, 3).tilt, ...o });
const you20 = (f, pos, o = {}) => person("y20", K.YOU20, pos, { seed: 3, blink: blinkAt(f, 3), tilt: idle(f, 3).tilt, ...o });
const door = (f, pos, o = {}) => person("door", K.DOOR, pos, { seed: 9, blink: blinkAt(f, 9), tilt: idle(f, 9).tilt, after: K.pillbox, ...o });
const SEATY = 0.5;
const seated = (f, i, x, r, o = {}) => person("cr" + i, K.CROWD[i % 6], [x * 1.12, SEATY + r * 0.5, -r * 1.45 + 0.02], { mode: "sit", seed: 20 + i, h: 2.1, blob: false, blink: blinkAt(f, 20 + i), tilt: idle(f, 20 + i).tilt * 1.5, k: 0.9, ...o });
const pop = (i) => ({ armR: "hold", heldR: K.bag(0.95, ["#e2453c", "#3f8fd0", "#3f9a7a"][i % 3], "", i), kx: "pc" });
const sweat = (out, f, p, n = 3) => { for (let i = 0; i < n; i++) { const t = ((f * 0.045 + i / n) % 1), d = i % 2 ? 1 : -1; out.push(fx("sw" + i, "sw", K.sweat(), [p[0] + d * (0.36 + 0.22 * t), p[1] + 0.18 * Math.sin(t * 3) - 0.1 * t, p[2] + 0.06], 0.13 * (1 - 0.5 * t), 100, 106, { roll: -d * 0.5 })); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  const yourSeat = [0, SEATY, 0.12];
  if (s === "A") {
    out.push(you(f, yourSeat, { mode: "sit", h: 2.1, blob: false, expr: f < 34 ? "laugh" : "grin", armL: "hold", armR: "hold", heldR: K.bucket(), kx: "bk", headTilt: 4 * Math.sin(f * 0.3), tilt: 2 * Math.sin(f * 0.25) }));
    [[1, -1, 1], [2, 1, 1], [3, 0, 2], [4, -2, 2], [5, 2, 2], [0, -1, 3], [7, 1, 3]].forEach(([i, x, r]) => out.push(seated(f, i, x, r, { expr: i % 2 ? "smile" : "grin", ...(i % 3 === 1 ? pop(i) : {}) })));
  }
  if (s === "B") {
    const up = back(clamp((f - 72) / 12), 1.4), has = f >= 130, y = lerp(-1.7, 0.5, up);
    out.push(you(f, yourSeat, { mode: "sit", h: 2.1, blob: false, expr: f < 78 ? "grin" : f < 118 ? "nervous" : "shock", armL: f < 118 ? "hold" : "raise", armR: f < 118 ? "hold" : "raise", heldR: f < 118 ? K.bucket() : undefined, kx: f < 118 ? "bk" : "", look: f < 78 ? 0 : 0.75, headTilt: f > 118 ? 5 : 0 }));
    if (f >= 70) out.push(door(f, [0.62, y, -1.0], { blob: false, expr: f < 149 ? "stern" : "smile_closed", armL: has ? "hold" : f > 104 ? "out" : undefined, armR: has ? "hold" : undefined, heldR: has ? K.bucket() : undefined, kx: has ? "bk" : "", look: has ? 0 : -0.6, headTilt: f >= 149 ? -5 : 0 }));
    if (f >= 118 && f < 130) { const t = (f - 118) / 12; out.push(fx("bkf", "bkf", (p) => K.bucket()(p, 300, 270, 3.4), [lerp(0, 0.62, t), lerp(0.85, 1.35, t) + 0.55 * Math.sin(Math.PI * t), lerp(0.3, -0.7, t)], 0.95, 600, 560, { base: 0.1, roll: -0.5 * Math.sin(Math.PI * t) })); }
    [[1, -1, 1], [4, -2, 2], [3, 0, 2], [5, 2, 2], [0, -1, 3], [7, 1, 3]].forEach(([i, x, r]) => out.push(seated(f, i, x, r, { expr: f > 120 ? "shock" : "smile", look: f > 80 ? 0.5 : 0 })));
  }
  if (s === "C") { const g = f > 240; out.push(you20(f, P3(0, 0.04, -0.6), { expr: g ? "grin" : "smile", armL: g ? "out" : undefined, armR: g ? "out" : undefined, headTilt: 4 * Math.sin(f * 0.1) })); }
  if (s === "D") {
    const w = walk(f, 321, 1, 1.8); out.push(you20(f, P3(0, 0.04, walkZ(f)), { mode: "stroll", phase: w.phase, expr: f < 370 ? "smile" : "grin", armR: "hold", heldR: K.bag(1.35), kx: "bg", tilt: 2 * Math.sin(w.phase * 6.28) }));
  }
  if (s === "E") {
    const t = back(clamp((f - 424) / 6), 1.4);
    out.push(you20(f, P3(-0.5, 0.04, 1.2), { h: 2.0, expr: f < 440 ? "shock" : "nervous", armR: "hold", heldR: K.bag(1.25), kx: "bg", look: 0.75, tilt: -5 * Math.exp(-(f - 427) / 8) - 2 }));
    out.push(door(f, P3(lerp(2.2, 0.46, t), 0, 0.6), { h: 2.5, expr: "stern", armL: "raise", armR: "hip", look: -0.6, tilt: f < 432 ? 4 : -1 + 1.5 * Math.sin(f * 0.35) * (f < 480 ? 1 : 0), headTilt: f > 434 && f < 480 ? 5 * Math.sin(f * 0.4) : 0 }));
  }
  if (s === "F") {
    const hit = f >= 511;
    out.push(door(f, P3(0.0, 0, -0.1), { h: 2.2, expr: hit ? "shock" : "nervous", armL: hit ? "face" : "out", armR: hit ? "face" : "out", tilt: hit ? 0 : 4 * Math.sin(f * 0.3), look: 0 }));
    if (hit && f < 527) for (const d of [-1, 1]) { const t = (f - 511) / 16; out.push(fx("pf" + d, "pf" + q(t, 0.1), K.puff(q(t, 0.1)), P3(0.14 + d * (0.12 + 0.2 * t), 0.05, 1.65), 0.16, 300, 300)); }
  }
  if (s === "G") {
    out.push(you20(f, O3(-0.42, 0, 0.1), { h: 2.0, expr: f < 573 ? "nervous" : "shock", armR: "hold", heldR: K.bag(1.25), kx: "bg", look: f < 573 ? 0.5 : 0, headTilt: f > 573 ? -6 : 0 }));
    out.push(door(f, O3(0.62, 0.0, -1.45), { h: 2.3, expr: f < 573 ? "stern" : "smile_closed", armL: "raise", look: -0.5 }));
    for (let i = 0; i < 7; i++) out.push(fx("ct" + i, "ct" + (i % 6), K.coat(i), O3(-1.8 + i * 0.6, 1.42, -2.1 - (i % 2) * 0.12), 1.62, 400, 640, { base: 0, rotY: 0, shadow: true }));
  }
  if (s === "H") {
    const hk = f >= 621, sw = hk ? 0.3 * Math.exp(-(f - 621) / 16) * Math.sin((f - 621) * 0.45) : 0;
    for (let i = 0; i < 6; i++) { const x = (i < 3 ? -2.06 + i * 0.64 : -1.12 + i * 0.64) , j = hk ? 0.08 * Math.sin((f - 621) * 0.45 - Math.abs(x)) * Math.exp(-(f - 621) / 14) : 0; out.push(fx("ct" + i, "ct" + (i % 6), K.coat(i), O3(x * 0.95, 1.42, -1.95), 1.62, 400, 640, { base: 0, rotY: 0, roll: j, shadow: true })); }
    const t = clamp((f - 604) / 17), y = hk ? 1.83 : lerp(1.1, 1.83, easeOut(t)) + 0.35 * Math.sin(Math.PI * t), z = lerp(-0.2, -1.85, ss(t));
    out.push(fx("hg", "hg", K.hung(), O3(0.0, y, z), 1.22, 400, 500, { base: 0, roll: sw, rotY: 0, shadow: true }));
    out.push(you20(f, O3(-0.3, 0.0, 0.0), { h: 1.95, expr: hk ? "pained" : "nervous", look: 0.5, headTilt: hk ? -7 : 0, armR: hk && f > 640 ? "raise" : undefined, blob: false }));
  }
  if (s === "I") {
    const sw = f < 686 ? "L" : f < 696 ? "" : f < 722 ? "R" : "", tl = f < 730 ? (sw === "L" ? -5 : sw === "R" ? 5 : 0) : 4 * Math.sin((f - 730) * 0.16), b = (on) => 1.5 + (on ? 0.35 : 0), lk = f < 730 ? (sw === "L" ? -0.75 : sw === "R" ? 0.75 : 0) : 0.75 * Math.sin((f - 730) * 0.16);
    const kl = b(sw === "L"), kr = b(sw === "R");
    out.push(you20(f, P3(0, 0.04, 1), { expr: f < 696 ? "lick" : f < 730 ? "grin" : f < 763 ? "neutral" : "smile", armL: "raise", armR: "raise", heldL: K.bag(kl, "#f08a3c", "SWEET", 5), heldR: K.bag(kr, "#3f8fd0", "SALTY", 9), kx: "ss" + kl + kr, tilt: tl, headTilt: tl * 0.6, look: lk }));
  }
  if (s === "J") {
    const b = f >= 846, w = walk(f, 786, 1, 1.5), z = lerp(-4.2, -0.2, ramp(f, 786, 846, easeOut));
    out.push(you20(f, S3(0, 0, z), { mode: f < 840 ? "stroll" : "stand", phase: f < 840 ? w.phase : 0, expr: f < 846 ? "nervous" : f < 884 ? "pained" : "dazed", armL: b ? "out" : undefined, armR: b ? "hold" : undefined, heldR: b ? K.wallet : undefined, after: K.pockets, kx: "pk" + b, headTilt: f < 840 ? 5 : 5 * Math.sin(f * 0.1), tint: "#e6e2e4" }));
    if (f >= 866) { const t = (f - 866) / 37; out.push(fx("moth", "mo" + (Math.floor(f / 3) % 2), K.moth(Math.floor(f / 3) % 2), S3(0.18 + 0.25 * Math.sin(t * 7), 1.1 + 1.15 * t, z + 0.3), 0.24, 200, 160, { roll: 0.3 * Math.sin(t * 9) })); }
    for (let i = 0; i < 3; i++) out.push(person("po" + i, K.POOR[i], S3([-1.35, 1.4, -1.5][i], 0, [-3.4, -4.8, -7.6][i]), { seed: 40 + i, expr: ["pained", "neutral", "nervous"][i], after: K.pockets, blink: blinkAt(f, 40 + i), headTilt: 6 + 2 * Math.sin(f * 0.06 + i), tilt: idle(f, 40 + i).tilt }));
    for (let i = 0; i < 5; i++) { const t = ((f * 0.011 + i * 0.21) % 1); out.push(fx("pp" + i, "pp", K.paper(), S3(-3.2 + 6.4 * t, 0.35 + 1.2 * Math.abs(Math.sin(t * 8 + i)) + i * 0.2, 1 - i * 1.6), 0.26, 200, 180, { roll: t * 14 + i })); }
  }
  if (s === "K") {
    const g = f >= 934; out.push(you20(f, S3(-0.52, 0, 0.1), { h: 2.1, expr: f < 922 ? "shock" : g ? "laugh" : "relief", look: g ? 0 : 0.75, armL: g ? "up" : undefined, armR: f >= 960 ? "hold" : g ? "up" : "raise", heldR: f >= 960 ? K.bag(1.35) : undefined, kx: f >= 960 ? "bg" : "", tilt: g ? 3 * Math.sin(f * 0.4) : 0 }));
  }
  if (s === "L") { }
  if (s === "M") {
    const no = f >= 1148, mx = lerp(2.2, 0.5, ramp(f, 1127, 1150, easeOut)) + (f > 1184 ? (f - 1184) * 0.05 : 0);
    out.push(door(f, G3(0, 0, -3.0), { h: 2.6, expr: no ? "stern" : "neutral", armR: no ? "raise" : undefined, armL: "hip", look: f < 1180 ? 0.6 : 0, headTilt: f >= 1150 && f < 1176 ? 8 * Math.sin((f - 1150) * 0.5) : f > 1180 ? -6 : 0, blob: false }));
    out.push(fx("mb", "mb", K.bagCard(), G3(mx, 0.05, 0.95), 0.58, 300, 300, { base: 0, roll: f > 1184 ? -0.1 * Math.sin(f) : 0.1 * Math.sin(f * 0.6), shadow: true }));
    for (let i = 0; i < 5; i++) { const t = (f - 1166 - i * 4) / 14; if (t < 0 || t > 1) continue; const p = GOLD[i]; out.push(fx("sk" + i, "sk", K.star(), G3(p[0], 0.95 + 0.25 * t, p[1] + 0.3), 0.4 * Math.sin(Math.PI * t), 200, 200, { roll: t * 2 })); }
  }
  if (s === "N") out.push(door(f, G3(0, 0, -3.0), { h: 2.6, expr: f < 1221 ? "stern" : "smile_closed", armL: "hip", armR: "face", headTilt: -9 * ramp(f, 1210, 1222, easeOut), tilt: -2, blink: 1, blob: false }));
  if (s === "O") {
    const rich = f >= 1330; out.push(you20(f, M3(0, -0.2, -8.2 + 0.0), { h: 4.2, expr: rich ? "laugh" : "grin", armL: rich ? "up" : "out", armR: rich ? "up" : "out", tilt: 3 * Math.sin(f * 0.3), headTilt: 3 * Math.sin(f * 0.3 + 1), blob: false, k: 1.5, kx: "O" }));
    const g = ramp(f, 1284, 1340, clamp); for (let i = 0; i < 34; i++) { if (i > 4 + 30 * g) break; const t = ((f * 0.02 + rnd(i)) % 1), x0 = (rnd(i + 40) - 0.5) * 3.0, x = x0 + Math.sign(x0) * 0.5, z = 0.6 - 6 * rnd(i + 80); out.push(fx("cn" + i, "cn", K.coin(), M3(x, 4.4 - 4.3 * t * (0.5 + 0.5 * t), z), 0.3, 120, 120, { roll: 0.5 * Math.sin(t * 9 + i) })); }
  }
  if (s === "P") {
    const d = f >= 1391; out.push(door(f, G3(0, 0, -3.0), { h: 2.6, expr: f < 1391 ? "nervous" : "shock", armL: d ? "face" : undefined, armR: d ? "face" : undefined, look: f < 1391 ? 0.6 * Math.sin(f * 0.25) : 0, blob: false }));
    sweat(out, f, G3(0, 2.2, -2.9), 4);
  }
  if (s === "Q") {
    out.push(door(f, P3(0, 0.22, -6.0), { mode: "sit", h: 2.25, expr: f < 1443 ? "pained" : "dazed", headTilt: 7, armL: "face", armR: "hold", heldR: K.wallet, kx: "w", blob: false, tint: "#f4e8e0" }));
    const t = (f - 1425) / 41; for (let i = 0; i < 2; i++) out.push(fx("moth" + i, "mo" + (Math.floor(f / 3 + i) % 2), K.moth(Math.floor(f / 3 + i) % 2), P3(0.25 + (i ? -0.5 : 0.35) * t + 0.12 * Math.sin(f * 0.25 + i * 2), 1.35 + 0.9 * t + i * 0.15, -5.7), 0.26, 200, 160, { roll: 0.3 * Math.sin(f * 0.3 + i) }));
  }
  if (s === "R" || s === "T") {
    const m = f >= 1576 ? back(clamp((f - 1576) / 7), 2.4) : 0, mq = q(m, 0.05), hug = f >= 1480;
    out.push(you(f, yourSeat, { mode: "sit", h: 2.1, blob: false, expr: s === "T" ? (m ? "laugh" : "grin") : hug ? "smile_closed" : "smile", armL: "hold", armR: "hold", heldR: K.bucket({ medal: mq }), kx: "bk" + mq, headTilt: hug ? 6 * Math.sin((f - 1480) * 0.12) : 0, tilt: hug ? 3 * Math.sin((f - 1480) * 0.12) : 0 }));
    if (s === "R") for (let i = 0; i < 3; i++) { const t = (f - 1488 - i * 12) / 34; if (t < 0 || t > 1) continue; out.push(fx("ht" + i, "ht", K.heart(), [(i - 1) * 0.35 + 0.08 * Math.sin(t * 8), 1.8 + 0.45 * t, 0.2], 0.24 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.2)), 200, 200, { roll: 0.2 * Math.sin(t * 7) })); }
    out.push(door(f, [1.12, SEATY, 0.1], { mode: "sit", h: 2.2, blob: false, expr: s === "T" ? "grin" : "smile", look: s === "R" ? -0.6 : 0, ...pop(1), kx: "dpc", headTilt: 3 * Math.sin(f * 0.2) }));
    [[1, -1, 0], [2, 1, 1], [3, 0, 1], [8, -1, 1], [4, -2, 1], [5, 2, 1], [0, -1, 2], [7, 1, 2], [9, 0, 2], [6, -2, 2], [10, 2, 2], [11, 0, 3], [12, -1, 3], [13, 1, 3], [14, -2, 3], [15, 2, 3]].forEach(([i, x, r]) => out.push(seated(f, i, x, r, { expr: s === "T" ? (i % 2 ? "laugh" : "grin") : "smile", ...pop(i) })));
  }
  return out;
};

// ---------- HUD ----------
const END = FRAMES - 45;
const stamp = (t) => (g, FONT) => { const k = 1 + 1.6 * (1 - easeOut(t)); g.translate(540, 330); g.rotate(-0.12); g.scale(k, k); g.lineWidth = 30; g.strokeStyle = "#14101a"; g.fillStyle = "#e2262e"; g.beginPath(); g.roundRect(-400, -124, 800, 248, 36); g.stroke(); g.fill(); g.lineWidth = 10; g.strokeStyle = "#fff"; g.beginPath(); g.roundRect(-372, -97, 744, 194, 24); g.stroke(); g.font = `180px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText("BANNED", 0, 14); };
export const hudAt = (f) => {
  const out = [];
  if (f >= END) { out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }); return out; }
  const fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => (f < a ? 1 : 1 + 0.18 * Math.max(0, 1 - (f - a) / 5));
  const put = (a, b, text, o = {}) => { if (f >= a && f < b) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  const foot = (a, b, text, y = 470) => put(a, b, text, { y, size: 56, color: "#ffffff", box: "rgba(20,12,30,0.7)", scale: 1 });
  if (f < 118) out.push({ text: "POPCORN\nWAS BANNED?", y: 290, size: 156, color: "#ffe066", alpha: f < 112 ? 1 : 1 - (f - 112) / 6, scale: 1 });
  if (f >= 147 && f < 187) out.push({ draw: stamp(clamp((f - 147) / 3)) });
  foot(120, 187, "many cinemas, not all", 530);
  put(196, 312, "100 YEARS AGO", { size: 132, y: 250 });
  put(427, 484, "STOP!", { size: 230, color: "#ff6a5a" });
  put(497, 531, "NOT ON OUR\nCARPETS!", { size: 145 });
  put(675, 784, "SWEET OR\nSALTY?", { size: 160 });
  put(730, 784, "COMMENT ONE WORD", { y: 480, size: 84, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  put(792, 844, "THE 1930s", { size: 165 });
  put(850, 902, "EVERYONE'S\nBROKE", { size: 150, color: "#c8d4ea" });
  put(943, 983, "ONLY 5¢", { size: 190 }); foot(943, 983, "5 to 10 cents a bag", 430);
  if (f >= 1040 && f < 1125) { out.push({ text: String(Math.round(80 * ramp(f, 1044, 1105, clamp))), y: 230, size: 230, color: "#ffe066", alpha: fade(1040, 1125), scale: pp(1106) }); out.push({ text: "CINEMAS", y: 410, size: 110, alpha: fade(1040, 1125) }); }
  put(1166, 1209, "NOT THESE 5", { size: 150 });
  put(1213, 1248, "TOO CLASSY", { size: 160 });
  put(1253, 1296, "2 YEARS LATER", { size: 132 });
  put(1330, 1366, "RICH!", { size: 220, color: "#b8f08a" });
  put(1391, 1423, "THE FANCY 5?", { size: 145 });
  put(1430, 1465, "LOSING\nMONEY", { size: 165, color: "#ff6a5a" });
  foot(1486, 1538, "Source: Smithsonian Magazine", 250);
  return out;
};
