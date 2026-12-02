// "The School That Couldn't Stop Laughing" — YOU video, 1405 frames (46.8 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1405;
const S0 = 1000, C0 = 2000, V0 = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 118, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
  { id: "B", a: 119, b: 232, light: "day", sunAt: [0, 0, -3], shadowR: 14 },
  { id: "C", a: 233, b: 299, light: "day", sunAt: [0.5, 0, -1.5], shadowR: 8 },
  { id: "D", a: 300, b: 470, light: "day", sunAt: [S0, 0, 2], shadowR: 30 },
  { id: "E", a: 471, b: 611, light: "interior", sunAt: [C0, 0, -1], shadowR: 8 },
  { id: "F", a: 612, b: 709, light: "day", sunAt: [S0, 0, 2], shadowR: 22 },
  { id: "G", a: 710, b: 795, light: "interior", sunAt: [C0, 0, 0], shadowR: 8 },
  { id: "H", a: 796, b: 876, light: "interior", sunAt: [C0, 0, 1.5], shadowR: 8 },
  { id: "I", a: 877, b: 933, light: "golden", sunAt: [S0, 0, 13], shadowR: 14 },
  { id: "W", a: 934, b: 1000, light: "golden", sunAt: [V0 + 1.5, 0, 0], shadowR: 14 },
  { id: "J", a: 1001, b: 1084, light: "day", sunAt: [V0, 0, -110], shadowR: 110 },
  { id: "K", a: 1085, b: 1129, light: "day", sunAt: [V0, 0, -110], shadowR: 110 },
  { id: "L", a: 1130, b: 1201, light: "interior", sunAt: [C0, 0, 2], shadowR: 6 },
  { id: "M", a: 1202, b: 1328, light: "day", sunAt: [V0 + 1.5, 0, -3], shadowR: 22 },
  { id: "N", a: 1329, b: 1404, light: "day", sunAt: [0, 0, -1], shadowR: 10 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [299.5, 1328.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { cant: 121, cont: 190, weeks: 290, y62: 409, few: 473, friends: 533, you: 585, ninety: 624, cry: 712, faint: 765, cause: 846, closes: 898, home: 975, guess: 1003, fourteen: 1086, virus: 1139, poison: 1171, stress: 1244, jump: 1251, jumped: 1372, last: 1397 };
const KICKS = [{ f: BEAT.cant, a: 0.6 }, { f: BEAT.closes, a: 0.7 }, { f: BEAT.fourteen, a: 0.8 }, { f: BEAT.virus, a: 0.4 }, { f: BEAT.poison, a: 0.4 }, { f: BEAT.last, a: 0.9 }];
export const worldAt = (f) => ({ gate: f < 877 ? 0 : ramp(f, 886, 899, easeIn) });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
// walking home (shot W)
const homeZ = (f) => -3.0 + walk(f, 934, 1.25).dist;
const CAMS = {
  A: [C(0, [0.38, 1.78, 2.3], [0.02, 1.66, -1.2], 38, 2), C(118, [0.32, 1.76, 1.9], [0.02, 1.66, -1.2], 36, 0)],
  B: [C(119, [0.3, 1.78, 1.7], [0.08, 1.75, -0.4], 36, 0), C(128, [0.32, 1.76, 1.75], [0.08, 1.72, -0.4], 37, -3, easeOut), C(170, [0.5, 1.9, 2.6], [0.0, 1.55, -2.5], 44, -1, ss), C(232, [0.6, 2.05, 3.2], [0.0, 1.45, -3.5], 48, 0, ss)],
  C: [C(233, [0.95, 1.62, 0.65], [0.72, 1.56, -1.6], 30, 0), C(299, [0.9, 1.6, 0.35], [0.72, 1.56, -1.6], 28, 2, ss)],
  D: [C(300, [S0 + 5, 14, 34], [S0, 2, -4], 46, 0), C(380, [S0 + 2.5, 4.5, 21], [S0 + 0.3, 1.8, 8], 42, 0, ss, [[S0 + 4.5, 9, 28]]), C(470, [S0 + 0.9, 1.85, 18.2], [S0 + 0.15, 1.65, 11], 40, -1, ss)],
  E: [C(471, [C0 + 0.7, 1.95, 3.4], [C0 - 0.3, 1.15, -3.4], 34, 0), C(520, [C0 + 0.6, 1.85, 3.35], [C0 - 0.2, 1.2, -2.2], 38, 0, ss), C(560, [C0 + 0.5, 1.75, 3.3], [C0, 1.2, -0.6], 44, 0, ss), C(590, [C0 + 0.2, 1.55, 2.55], [C0, 1.25, -0.1], 34, -3, easeOut), C(611, [C0 + 0.18, 1.52, 2.4], [C0, 1.25, -0.1], 33, -2)],
  F: [C(612, [S0 + 1.2, 2.1, 10.6], [S0, 1.5, 3.5], 44, 0), C(709, [S0 + 2.5, 9.5, 11.5], [S0, 0.6, -0.5], 46, 2, ss)],
  G: [C(710, [C0 - 3.2, 1.55, 1.9], [C0 - 1.3, 1.2, -0.45], 36, 0), C(745, [C0 - 3.1, 1.6, 1.95], [C0 - 1.0, 1.2, -0.45], 38, 0), C(770, [C0 - 2.9, 1.6, 2.0], [C0 + 0.75, 1.1, -0.45], 40, 2, ss), C(795, [C0 - 2.7, 1.6, 1.9], [C0 + 0.75, 1.05, -0.45], 39, 3)],
  H: [C(796, [C0 - 0.1, 1.8, -2.9], [C0 - 0.05, 1.55, 1.7], 46, 0), C(876, [C0 - 0.1, 1.78, -2.3], [C0 - 0.05, 1.6, 1.7], 43, -1, ss)],
  I: [C(877, [S0 + 0.7, 1.65, 19.8], [S0 - 0.05, 1.75, 12], 42, 0), C(933, [S0 + 0.55, 1.6, 18.9], [S0 - 0.05, 1.8, 12], 40, 1, ss)],
  W: [C(934, [V0 + 2.3, 1.75, 0.8], [V0 + 1.5, 1.55, -4], 42, 0), C(1000, [V0 + 2.2, 1.8, 3.9], [V0 + 1.5, 1.55, -1.0], 40, 0, ss)],
  J: [C(1001, [V0 + 2, 34, 36], [V0, 0, -110], 46, 0), C(1084, [V0 + 4, 30, 26], [V0, 0, -112], 44, 0, ss)],
  K: [C(1085, [V0 + 4, 29, 24], [V0, 0, -112], 43, -2), C(1129, [V0 + 4, 27, 20], [V0, 0, -114], 42, -2, ss)],
  L: [C(1130, [C0 + 0.2, 1.5, -0.7], [C0 + 0.2, 1.05, 2.3], 38, 0), C(1201, [C0 + 0.2, 1.48, -0.4], [C0 + 0.2, 1.05, 2.3], 36, 1, ss)],
  M: [C(1202, [V0 + 2.6, 2.4, 11.2], [V0 + 1.1, 1.7, 5.5], 40, 0), C(1250, [V0 + 2.8, 2.7, 11.8], [V0 + 1.3, 1.4, 1], 42, 0, ss), C(1328, [V0 + 3.0, 3.6, 12.2], [V0 + 1.4, 1.1, -8], 44, 1, ss)],
  N: [C(1329, [0.34, 1.76, 2.1], [0.0, 1.68, -1.0], 40, 0), C(1370, [0.28, 1.74, 1.7], [0.02, 1.7, -0.8], 37, 0, ss), C(1404, [0.22, 1.72, 1.35], [0.05, 1.72, -0.6], 34, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.6, 10]], B: [[119, 2.1, 11], [170, 3.2, 6]], C: [[233, 2.25, 12]], D: [[300, 30, 0], [440, 5.4, 4]], E: [[471, 6.6, 7], [540, 4.5, 6], [590, 2.6, 11]],
  F: [[612, 8, 0]], G: [[710, 2.3, 10], [770, 4.2, 9]], H: [[796, 4.4, 7]], I: [[877, 5.0, 6]], W: [[934, 3.9, 6]], J: [[1001, 100, 0]], K: [[1085, 100, 0]], L: [[1130, 3.0, 8]],
  M: [[1202, 5.6, 4], [1250, 8, 2]], N: [[1329, 2.5, 10], [1372, 2.2, 12], [1394, 0.55, 9]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const laughBob = (f, s, amp = 4) => amp * Math.sin(f * 0.45 + s * 1.7);
/** a laughing / neutral person: laughing adds a bob, squeezed eyes, arm on the belly sometimes */
const P = (id, o, pos, f, seed, laughing, opt = {}) => {
  const b = laughing ? laughBob(f, seed) : 0;
  return person(id, o, pos, { seed, blink: laughing ? 0 : blinkAt(f, seed), expr: laughing ? (seed % 3 === 0 ? "laugh" : "relief_open") : opt.expr ?? "neutral", tilt: br(f, seed) + b, headTilt: b * 1.3,
    armR: laughing && seed % 2 ? "face" : opt.armR, armL: laughing && seed % 3 === 1 ? "hip" : opt.armL, ...opt, ...(laughing ? { expr: opt.lexpr ?? (seed % 3 === 0 ? "laugh" : "relief_open") } : {}) });
};
const haPop = (out, id, f, t0, pos, h = 0.42, k = 0, life = 26) => {
  if (f < t0 || f > t0 + life) return; const t = (f - t0) / life;
  out.push(fx(id, "ha" + k, K.ha(k), [pos[0], pos[1] + 0.5 * t, pos[2]], h * (t < 0.2 ? back(t / 0.2) : 1 - Math.max(0, t - 0.8) / 0.2), 320, 240, { roll: 0.15 * Math.sin(t0 + f * 0.2) }));
};
const youNow = (f, pos, laughing, opt = {}) => P("you", K.YOU_NOW, pos, f, 3, laughing, { after: K.bow, kx: "bow", armR: "hold", heldR: K.phoneHeld(), ...opt });
const you62 = (f, pos, laughing, opt = {}) => P("you62", K.YOU62, pos, f, 3, laughing, { after: K.bow, kx: "bow", h: 2.0, ...opt });
// classroom: desk [x,z] -> seated girl
const DESKS = []; for (const z of [0.5, -1.2, -2.9]) for (const x of [-1.4, 0, 1.4]) DESKS.push([C0 + x, z]);
const seat = (d) => [DESKS[d][0], 0.3, DESKS[d][1] - 0.5];
// 14 small schools (same spots as world.js)
const SPOTS = [[-34, -70], [-12, -88], [18, -76], [40, -96], [-50, -110], [4, -122], [30, -140], [-28, -150], [56, -128], [-62, -82], [62, -70], [-8, -170], [42, -178], [-46, -190]];
const SCH = SPOTS.map(([dx, dz]) => [V0 + dx * 0.5, 6.5, dz]);
// village chain (shot M)
const CHAIN = [[V0 + 1.0, 0, 6], [V0 + 2.3, 0, 2], [V0 + 0.6, 0, -2], [V0 + 2.4, 0, -6], [V0 + 0.9, 0, -10], [V0 + 2.1, 0, -14]];
const CHAIN_O = () => [K.GIRLS[0], K.VILL[0], K.VILL[1], K.GIRLS[4], K.VILL[2], K.VILL[3]];
const HOP0 = BEAT.jump, HOPD = 12;

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "B" || s === "C" || s === "N") { // the bus today
    const cracked = s !== "A" && f >= BEAT.cant - 2;
    const holding = !cracked;
    out.push(youNow(f, [0.12, 0, -0.4], cracked, holding ? { expr: f < 14 ? "smile" : "pained", armL: f > 14 ? "face" : undefined, blush: 0.2 } : { blush: 0.35 }));
    out.push(P("str", K.STRANGER, [-0.18, 0, -2.2], f, 6, true, { armR: "face" }));
    const others = s === "B" ? f >= BEAT.cont - 20 : s === "C" || s === "N";
    [[0.55, 0, -3.8], [-0.45, 0, -5.2], [0.25, 0, -6.9]].forEach((p, i) => out.push(P("pa" + i, K.PASS[i], p, f, 8 + i, others && f >= BEAT.cont - 20 + i * 6, { expr: "neutral" })));
    for (let i = 0; i < 8; i++) haPop(out, "hA" + i, f, (s === "A" ? 0 : 2) + i * 15 + (i % 2) * 4, [-0.4 + (i % 3) * 0.12, 2.1 + (i % 2) * 0.15, -2.3], 0.36, i);
    if (cracked && s === "B") for (let i = 0; i < 8; i++) haPop(out, "hB" + i, f, BEAT.cant + i * 12, [0.3 + (i % 2) * 0.1 - 0.15, 2.05, -0.5], 0.34, i + 1);
    if (s === "B" && f >= BEAT.cont - 20) for (let i = 0; i < 9; i++) { const p = [[0.55, -3.8], [-0.45, -5.2], [0.25, -6.9]][i % 3]; haPop(out, "hP" + i, f, BEAT.cont - 18 + i * 7, [p[0], 2.2, p[1]], 0.5, i + 2); }
    if (s === "B" && f >= BEAT.cant - 2 && f < BEAT.cant + 14) out.push(fx("bst", "b" + q((f - BEAT.cant + 2) / 16, 0.05), K.burst(clamp((f - BEAT.cant + 2) / 16)), [0.12, 1.55, -0.3], 1.1, 600, 600));
    if (s === "C") { // weeks fly by
      const n = Math.min(6, 1 + Math.floor(Math.max(0, f - 240) / 9)), fl = ((f - 240) / 9) % 1, flipping = f > 240 && n < 6 && fl < 0.6;
      out.push(fx("cal", "w" + n + q(flipping ? fl / 0.6 : 0, 0.2), K.calCard("WEEK", String(n), flipping ? fl / 0.6 : 0), [0.72, 1.25, -1.6], 0.62, 500, 500, { shadow: true }));
    }
    if (s === "N") { // the laugh jumps toward YOU (the camera)
      let p, h = 0.36;
      if (f < BEAT.jumped) { const t = ramp(f, 1336, 1362, ss); p = [lerp(-0.18, 0.12, t), lerp(2.0, 2.0, t) + 0.12 * Math.sin(Math.PI * t), lerp(-2.2, -0.4, t)]; }
      else { const t = ramp(f, BEAT.jumped, BEAT.last, easeIn), c = [0.21, 1.62, 0.95]; p = [lerp(0.12, c[0], t), lerp(2.0, c[1], t), lerp(-0.4, c[2], t)]; h = lerp(0.34, 0.24, t); }
      out.push(fx("haN", "haN", K.ha(0), p, h, 320, 240, { roll: 0.12 * Math.sin(f * 0.3) }));
      if (f >= BEAT.last - 1) out.push(fx("bN", "b" + q((f - BEAT.last + 1) / 10, 0.1), K.burst(clamp((f - BEAT.last + 1) / 10), "#ffe066"), [0.21, 1.62, 0.7], 0.55, 600, 600));
    }
  }
  if (s === "D") { // 1962: you walk toward the gate with books, friends around
    const d = walk(f, 300, 1.0);
    const z = 5.6 + Math.min(d.dist, 7.4), walking = d.dist < 7.4;
    out.push(you62(f, [S0 + 0.2, 0, z], false, { mode: walking ? "stroll" : "stand", phase: walking ? d.phase : 0, expr: "smile", armL: "hold", heldL: K.books() }));
    if (f < 440) out.push(fx("tag", "tag", K.youTag(), [S0 + 0.2, 2.15 + 0.06 * Math.sin(f * 0.2), z], 0.5, 300, 260));
    [[-1.4, 2.2], [1.3, 1.2], [-2.6, -0.6], [2.8, 0.4], [-0.6, -1.8]].forEach(([x, dz], i) => out.push(person("gd" + i, K.GIRLS[i], [S0 + x, 0, Math.min(10.6, z + dz - 1.5)], { seed: 20 + i, h: 2.0, blink: blinkAt(f, 20 + i), expr: i % 2 ? "smile_closed" : "smile", mode: walking && z + dz - 1.5 < 10.6 ? "stroll" : "stand", phase: walking ? (d.phase + i * 0.3) % 1 : 0, tilt: br(f, 20 + i) })));
  }
  if (s === "E" || s === "G") { // classroom: 9 seated girls, you in the middle of the front row (desk 1)
    for (let d = 0; d < 9; d++) {
      const pos = seat(d);
      if (d === 1) {
        if (s === "E") { const l = f >= BEAT.you - 2; out.push(you62(f, pos, l, l ? { mode: "sit" } : { mode: "sit", expr: f >= BEAT.friends ? "pained" : f >= BEAT.few + 10 ? "nervous" : "neutral", armL: f >= BEAT.friends + 8 ? "face" : undefined, blush: f >= BEAT.friends ? 0.3 : 0 })); }
        else out.push(you62(f, pos, false, { mode: "sit", expr: f < BEAT.faint ? "nervous" : "shock", look: f < BEAT.faint ? -0.5 : 0.75 }));
        continue;
      }
      const row = Math.floor(d / 3), seed = 30 + d;
      let laughing = s === "E" ? (row === 2 && d !== 6 ? f >= BEAT.few - 2 + (d - 7) * 6 : (d === 0 || d === 2) ? f >= BEAT.friends - 2 + (d === 2 ? 5 : 0) : f >= 596 + d) : true;
      let opt = { mode: "sit", h: 2.0 };
      if (s === "G" && d === 0) { laughing = false; opt = { ...opt, expr: "pained", after: K.tears, kx: "tears", armL: "face" }; }
      if (s === "G" && d === 2) { laughing = f < BEAT.faint - 4; if (!laughing) { const t = ramp(f, BEAT.faint - 4, BEAT.faint + 14, easeOut); opt = { ...opt, expr: "dazed", tilt: -18 * t, headTilt: -10 * t }; pos[1] = 0.3 - 0.18 * t; } }
      out.push(P("g" + d, K.GIRLS[d], pos, f, seed, laughing, opt));
      if (laughing && s === "E") haPop(out, "hE" + d, f, (row === 2 ? BEAT.few : d < 3 ? BEAT.friends : 600) + (d * 7) % 20, [pos[0], 2.05, pos[2]], 0.34, d);
    }
    if (s === "E") for (let i = 0; i < 5; i++) haPop(out, "hY" + i, f, BEAT.you + i * 6, [C0 + 0.1 - (i % 2) * 0.2, 1.95, -0.45], 0.3, i + 1);
    if (s === "E" && f >= BEAT.you - 2 && f < BEAT.you + 14) out.push(fx("bE", "b" + q((f - BEAT.you + 2) / 16, 0.05), K.burst(clamp((f - BEAT.you + 2) / 16)), [C0, 1.0, -0.4], 0.9, 600, 600));
    if (s === "G" && f >= BEAT.faint - 2 && f < BEAT.faint + 14) out.push(fx("pG", "p" + q((f - BEAT.faint + 2) / 16, 0.05), K.puff((f - BEAT.faint + 2) / 16), [C0 + 1.4, 1.0, -0.8], 0.7, 600, 600));
  }
  if (s === "F") { // ninety-five girls in the yard
    let i = 0;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) {
      const x = S0 + (c - 3) * 1.55 + (r % 2) * 0.6, z = 6.5 - r * 1.7, seed = 40 + i;
      const isYou = r === 0 && c === 3;
      if (isYou) out.push(you62(f, [x, 0, z], true));
      else out.push(P("y" + i, K.GIRLS[i % K.GIRLS.length], [x, 0, z], f, seed, true, { h: 2.0 }));
      haPop(out, "hF" + i, f, 612 + ((i * 13) % 80), [x, 2.15, z], 0.55, i);
      i++;
    }
  }
  if (s === "H") { // the doctor finds nothing
    const shrug = f >= BEAT.cause - 3;
    out.push(person("doc", K.DOCTOR, [C0 + 0.35, 0, 2.0], { seed: 12, blink: blinkAt(f, 12), expr: shrug ? "nervous" : "stern", tilt: br(f, 12), armR: shrug ? "out" : "hold", armL: shrug ? "out" : undefined, heldR: shrug ? undefined : K.clipboard(), headTilt: shrug ? 6 : 0 }));
    out.push(you62(f, [C0 - 0.4, 0, 1.3], false, { expr: shrug ? "nervous" : "neutral", look: 0.5 }));
    if (shrug) for (let i = 0; i < 3; i++) { const t0 = BEAT.cause + i * 5, pt = ramp(f, t0, t0 + 8, back); if (pt > 0.01) out.push(fx("q" + i, "q", K.qmark(), [C0 + 0.05 + i * 0.4, 2.2 + (i % 2) * 0.15, 2.0], 0.38 * pt, 260, 360, { roll: (i - 1) * 0.25 })); }
  }
  if (s === "I") { // the gate closes behind you
    out.push(you62(f, [S0 + 0.5, 0, 14.6], false, { expr: f < BEAT.closes ? "neutral" : "nervous", look: f < 890 ? 0 : -0.5, armL: "hold", heldL: K.books() }));
    out.push(person("fr", K.GIRLS[2], [S0 - 0.75, 0, 15.3], { seed: 22, h: 2.0, blink: blinkAt(f, 22), expr: "nervous", tilt: br(f, 22), look: 0.5 }));
    if (f >= BEAT.closes) out.push(fx("cl", "cl", K.closedTag(), [S0, 2.0, 12.2], 0.5 * ramp(f, BEAT.closes, BEAT.closes + 6, back), 360, 160, { rotY: 0 }));
  }
  if (s === "W") { // the laughing follows you home
    const d = walk(f, 934, 1.25), z = homeZ(f);
    const l = f >= BEAT.home - 4;
    out.push(you62(f, [V0 + 1.5, 0, z], l, { mode: "stroll", phase: d.phase, ...(l ? {} : { expr: "nervous", look: -0.25 }) }));
    for (let i = 0; i < 4; i++) { const t = f * 0.08 + i * 1.6; out.push(fx("hw" + i, "hw" + i, K.ha(i), [V0 + 1.5 + 0.55 * Math.sin(t), 2.1 + 0.2 * Math.sin(t * 1.3), z - 0.9 - i * 0.7], 0.42 * ramp(f, 936 + i * 6, 946 + i * 6, back), 320, 240, { roll: 0.15 * Math.sin(t) })); }
  }
  if (s === "J" || s === "K") {
    SCH.forEach((p, i) => {
      if (s === "J") { const pt = ramp(f, 1012 + i * 3, 1020 + i * 3, back); if (pt > 0.01) out.push(fx("sq" + i, "sq", K.qmark("#ffffff"), [p[0], p[1] + 0.3 * Math.sin(f * 0.1 + i), p[2]], 5 * pt, 260, 360)); }
      else { const t0 = BEAT.fourteen - 1 + i * 1.6, pt = ramp(f, t0, t0 + 6, back); if (pt > 0.01) out.push(fx("sx" + i, "sx", K.closedTag(), p, 3.6 * pt, 360, 160)); }
    });
  }
  if (s === "L") { // no virus, no poison
    const vb = 0.025 * Math.sin(f * 0.12);
    out.push(fx("vir", "vir", K.virus(), [C0 - 0.02, 0.83 + vb, 2.25], 0.44, 400, 400, { shadow: true }));
    out.push(fx("bot", "bot", K.bottle(), [C0 + 0.44, 0.83, 2.25], 0.52, 360, 460, { shadow: true }));
    for (const [t0, x, id] of [[BEAT.virus - 1, C0 - 0.02, "x1"], [BEAT.poison - 1, C0 + 0.44, "x2"]]) { const pt = ramp(f, t0, t0 + 6, back); if (pt > 0.01) out.push(fx(id, "rx", K.redX(), [x, 0.97, 2.05], 0.36 * pt, 400, 400)); }
  }
  if (s === "M") { // stress jumping from person to person
    const O = CHAIN_O();
    CHAIN.forEach((p, i) => {
      const land = i === 0 ? HOP0 : HOP0 + i * HOPD - 2;
      out.push(P("c" + i, O[i], p, f, 60 + i, f >= land, { expr: i === 0 ? "nervous" : "neutral", h: i === 0 || i === 3 ? 2.0 : 2.25 }));
    });
    if (f < HOP0) { const p = CHAIN[0]; out.push(fx("scr", "scr" + q(f * 0.1, 1), K.scribble(Math.floor(f / 4)), [p[0], 2.2 + 0.05 * Math.sin(f * 0.3), p[2]], 0.5 * ramp(f, 1206, 1214, back), 360, 260)); }
    else {
      const k = Math.min(CHAIN.length - 1, Math.floor((f - HOP0) / HOPD)), t = clamp(((f - HOP0) % HOPD) / HOPD);
      const a = CHAIN[k], b = CHAIN[Math.min(CHAIN.length - 1, k + 1)], last = k >= CHAIN.length - 1, tt = last ? 0 : t;
      const hy = (i) => (i === 0 || i === 3 ? 2.0 : 2.25) - 0.05;
      out.push(fx("haM", "haM", K.ha(1), [lerp(a[0], b[0], tt), lerp(hy(k), hy(k + 1 > 5 ? 5 : k + 1), tt) + 0.2 + 1.0 * Math.sin(Math.PI * tt), lerp(a[2], b[2], tt)], 0.62, 320, 240, { roll: 0.2 * Math.sin(f * 0.25) }));
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pop = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 70) out.push({ text: "TRY NOT\nTO LAUGH", y: 250, size: 150, alpha: f < 60 ? 1 : 1 - (f - 60) / 10, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.cont && f < 230) out.push({ text: "CONTAGIOUS", y: 250, size: 128, color: "#ffe066", alpha: fade(BEAT.cont, 230), scale: pop(BEAT.cont) });
  if (f >= 286 && f < 300) out.push({ text: "FOR WEEKS?", y: 250, size: 130, alpha: Math.min(1, (f - 286) / 4), scale: pop(286) });
  if (f >= 330 && f < 400) out.push({ text: "TODAY'S TANZANIA", y: 250, size: 84, alpha: fade(330, 400) });
  if (f >= BEAT.y62 && f < 468) out.push({ text: "1962", y: 200, size: 190, color: "#ffe066", alpha: fade(BEAT.y62, 468), scale: pop(BEAT.y62) });
  if (f >= BEAT.ninety && f < 707) { const n = Math.round(95 * ss(clamp((f - BEAT.ninety) / 46))); out.push({ text: n + (n === 1 ? " GIRL" : " GIRLS"), y: 250, size: 140, color: "#ffe066", alpha: fade(BEAT.ninety, 707), scale: n >= 95 && f < 676 ? 1.08 : 1 }); }
  if (f >= BEAT.cause && f < 874) out.push({ text: "NO CAUSE FOUND", y: 250, size: 104, alpha: fade(BEAT.cause, 874), scale: pop(BEAT.cause) });
  if (f >= BEAT.closes && f < 931) out.push({ text: "SCHOOL CLOSED", y: 250, size: 110, color: "#ff6a5a", alpha: fade(BEAT.closes, 931), scale: pop(BEAT.closes) });
  if (f >= 1006 && f < 1083) { out.push({ text: "GUESS:\nHOW MANY SCHOOLS\nCLOSED?", y: 300, size: 92, color: "#ffe066", alpha: fade(1006, 1083), scale: pop(1006) }); out.push({ text: "comment a number", y: 500, size: 60, alpha: fade(1014, 1083) }); }
  if (f >= BEAT.fourteen && f < 1127) out.push({ text: "14 SCHOOLS", y: 260, size: 150, color: "#ffe066", alpha: fade(BEAT.fourteen, 1127), scale: pop(BEAT.fourteen) });
  if (f >= BEAT.virus && f < 1164) out.push({ text: "NO VIRUS", y: 250, size: 130, alpha: fade(BEAT.virus, 1164), scale: pop(BEAT.virus) });
  if (f >= BEAT.poison && f < 1199) out.push({ text: "NO POISON", y: 250, size: 130, alpha: fade(BEAT.poison, 1199), scale: pop(BEAT.poison) });
  if (f >= BEAT.stress - 6 && f < 1322) { out.push({ text: "STRESS", y: 240, size: 140, color: "#ffe066", alpha: fade(BEAT.stress - 6, 1322), scale: pop(BEAT.stress - 6) }); out.push({ text: "the best explanation", y: 350, size: 58, alpha: fade(BEAT.stress, 1322) }); }
  return out;
};
