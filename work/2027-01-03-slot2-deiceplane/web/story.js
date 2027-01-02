// He Gave His Plane a Hot Bath — 1584 frames (52.8 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2, rule a of v2.1).
// Night, freezing: a de-icing truck sprays steaming orange fluid over the captain's plane (he stands by, deadpan). Passengers groan,
// the clock ticks. At the next gate a pilot sweeps frost off her wing with a broom and laughs: "Giving your plane a hot bath?"
// She pushes back first, first in line. Snow starts, then thick; twelve planes in the line, his at the back. Snow melts into his
// fluid, stays on hers, her wings turn white. Sandpaper at the kitchen table. Wind-tunnel diorama: rough wing, messy air, LIFT
// arrow shrinks ~30 %. Her last check (flashlight) finds snow: stop bar red, she turns out of the line. He rolls past and lifts off.
// Last shot = A1 again, now HER plane under the steaming spray (rubber duck on the wing): "Now she's the one who needs a hot bath."
import { camFromKeys, ss, easeOut, clamp, lerp, idle, blinkAt, q, ramp } from "/engine3d/motion.js";
import * as K from "./props.js";
import { HX, SX, GZ, TWZ, RWZ, HOLDX, QSP, BASK, HOMEX, DX } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1584;
const S = (id, a, b, set, light, shadowR = 30) => ({ id, a, b, set, light, shadowR });
const NT = "night", IN = "interior";
export const SHOTS = [
  S("A1", 0, 85, "apt", NT, 50), S("A2", 86, 133, "apt", NT, 14), S("B", 134, 172, "apt", NT, 14), S("C", 173, 217, "apt", NT, 20),
  S("D", 218, 258, "apt", NT, 60), S("E1", 259, 320, "apt", NT, 14), S("E2", 321, 381, "apt", NT, 10), S("F", 382, 414, "apt", NT, 10),
  S("G", 415, 470, "apt", NT, 12), S("H", 471, 522, "apt", NT, 50), S("I", 523, 572, "apt", NT, 60),
  S("J", 573, 638, "apt", NT, 20), S("K", 639, 682, "apt", NT, 60), S("L", 683, 739, "apt", NT, 90),
  S("M1", 740, 790, "apt", NT, 14), S("M2", 791, 845, "apt", NT, 8), S("N1", 846, 896, "apt", NT, 14), S("N2", 897, 924, "apt", NT, 30),
  S("O", 925, 1011, "home", IN, 6), S("P1", 1012, 1060, "dio", NT, 20), S("P2", 1061, 1100, "dio", NT, 20), S("P3", 1101, 1195, "dio", NT, 20),
  S("Q1", 1196, 1250, "apt", NT, 10), S("Q2", 1251, 1313, "apt", NT, 10), S("R", 1314, 1361, "apt", NT, 30), S("Sx", 1362, 1410, "apt", NT, 80),
  S("T", 1411, 1450, "apt", NT, 40), S("U", 1451, 1517, "apt", NT, 90), S("V", 1518, 1584, "apt", NT, 50),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const flashAt = (f) => 0;
const KICKS = [{ f: 1316, a: 0.25 }];

const Q0 = HOLDX - QSP * 12;      // his place at the back of the line
const E = -Math.PI / 2;           // heading +x
export const worldAt = (f) => {
  const s = shotAt(f).id, st = { planes: {}, spray: false };
  const his = { x: HX, z: GZ, ry: 0, prop: false, fluid: true }, her = { x: SX, z: GZ, ry: 0, prop: false, snow: 0 };
  if (f < 700) st.spray = ["A1", "A2", "B", "C", "D", "G", "H"].includes(s);
  // her: frost swept, pushback, line
  
  if (s === "H") { her.z = GZ + 16 * ramp(f, 475, 520); her.prop = f > 500; }
  if (f >= 523) { Object.assign(her, { x: HOLDX, z: TWZ, ry: E, prop: true }); }
  if (f >= 846) her.snow = lerp(0.08, 0.55, ramp(f, 846, 924, (t) => t));
  if (f >= 1196) her.snow = 0.6;
  if (s === "Sx" || f >= 1362) { const t = ramp(f, 1364, 1408); her.x = HOLDX - 20 * Math.sin(t * Math.PI / 2) ; her.z = TWZ - 28 * (1 - Math.cos(t * Math.PI / 2)); her.ry = E + t * (Math.PI / 2) + (-Math.PI); her.ry = lerp(E, -Math.PI, t); }
  if (f >= 1411) { her.x = HOLDX - 20; her.z = TWZ - 30; her.ry = -Math.PI; }
  // his: at the gate, then at the back of the line
  if (f >= 683) Object.assign(his, { x: Q0, z: TWZ, ry: E, prop: true });
  if (s === "T") { his.x = lerp(HOLDX - 75, HOLDX - 5, ramp(f, 1411, 1450, (t) => t)); }
  if (s === "U") { const t = (f - 1451) / 66; his.z = RWZ; his.x = 150 + 170 * t + 60 * t * t; his.y = Math.max(0, (t - 0.35) * 22); his.pitch = t > 0.3 ? 0.16 * ramp(f, 1470, 1482) : 0; }
  if (s === "V") { Object.assign(her, { x: HX, z: GZ, ry: 0, prop: false, snow: lerp(0.5, 0.15, ramp(f, 1520, 1584, (t) => t)), fluid: true }); his.show = false; st.spray = true; }
  if (s === "Q2" || s === "Q1") st.herSpot = 0;
  st.planes = { his, her };
  // snow
  st.snow = f < 573 ? 0 : f < 639 ? 0.45 : 1; st.snowSize = f < 639 ? 0.14 : 0.16; st.gSnow = f < 639 ? 0 : lerp(0.1, 0.75, ramp(f, 639, 1100, (t) => t));
  if (s === "V") { st.snow = 0.8; st.gSnow = 0.75; }
  st.snowC = SNOWC[s] || [0, 0, 0]; st.snowR = s === "L" || s === "K" || s === "U" || s === "Sx" ? 60 : 30;
  if (["L", "U", "K"].includes(s)) st.snowSize = 0.35;
  st.rough = s === "P1" ? 0 : 1; st.lift = s === "P3" ? lerp(1, 0.68, ramp(f, 1130, 1175)) : 1;
  st.stopbar = f >= 1314 && f < 1411;
  return st;
};
const SNOWC = { J: [1, 6, -8], K: [HOLDX - 35, 0, TWZ + 6], L: [Q0 + 20, 0, TWZ], M1: [Q0 + 1, -4, TWZ - 7], M2: [Q0 + 1, -6, TWZ - 9], N1: [HOLDX + 1, -4, TWZ - 7], N2: [HOLDX + 10, 0, TWZ - 6],
  Q1: [HOLDX + 8, -2, TWZ - 3], Q2: [HOLDX + 1, -4, TWZ - 7], R: [HOLDX + 20, -2, TWZ + 4], Sx: [HOLDX - 15, 0, TWZ - 10], T: [HOLDX - 25, 0, TWZ + 8], U: [300, 0, RWZ + 20], V: [HX - 8, 0, GZ - 6] };

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const WGX = HX - 7;   // his left wing, mid-span
const CAMS = {
  A1: [C(0, [-40, 2.4, 4], [-18, 5.0, -2.5], 62, -3), C(85, [-39, 2.5, 3.6], [-18, 5.2, -2.5], 58, 0)],
  A2: [C(86, [-6.4, 1.75, -14.4], [-8.5, 1.7, -11], 40, 0), C(133, [-6.6, 1.72, -14.0], [-8.5, 1.7, -11], 36, 2)],
  B: [C(134, [-22.5, 2.7, 2.2], [-15.3, 2.6, 2.6], 44, 0), C(172, [-22.2, 2.7, 2.6], [-15.3, 2.6, 3.0], 42, -2)],
  C: [C(173, [HX + 3, 6.2, -9], [HX + 3, 7.6, -16.8], 44, 0), C(217, [HX + 3, 6.3, -10], [HX + 3, 7.6, -16.8], 38, 2)],
  D: [C(218, [-36, 6.5, -10], [5, 3, 1], 32, 0), C(258, [-35, 6.8, -9.5], [5, 3.2, 1], 28, 1)],
  E1: [C(259, [5.6, 2.6, -5.6], [5.2, 3.4, 1.4], 48, 0), C(320, [5.8, 2.9, -5.0], [5.2, 3.5, 1.4], 44, -2)],
  E2: [C(321, [1.2, 7.0, -3.2], [7.0, 3.6, 2.8], 50, 0), C(381, [1.5, 6.8, -2.9], [7.0, 3.6, 2.8], 46, 2)],
  F: [C(382, [6.8, 3.35, -2.6], [5.1, 3.2, 0.4], 40, 0), C(414, [6.7, 3.3, -2.3], [5.1, 3.2, 0.4], 36, -3)],
  G: [C(415, [8.6, 3.0, -1.2], [-10, 4, -1.8], 44, 0), C(470, [8.4, 3.0, -1.1], [-10, 4, -1.8], 40, 2)],
  H: [C(471, [SX + 6, 8, -13], [SX, 2.5, 12], 50, 0), C(522, [SX + 4, 9, -12], [SX, 2.5, 18], 48, -1)],
  I: [C(523, [HOLDX + 34, 4.2, TWZ - 16], [HOLDX - 40, 3, TWZ + 2], 42, 0), C(572, [HOLDX + 31, 4, TWZ - 15], [HOLDX - 40, 3, TWZ + 2], 38, 2)],
  J: [C(573, [1.5, 11.5, -3], [1, 17, -11.4], 44, 0), C(638, [1.8, 11, -2], [1, 15.5, -11.4], 48, 2)],
  K: [C(639, [HOLDX - 8, 3.2, TWZ + 22], [HOLDX - 70, 3, TWZ], 46, 0), C(682, [HOLDX - 10, 3.6, TWZ + 21], [HOLDX - 70, 3, TWZ], 42, -2)],
  L: [C(683, [Q0 - 70, 16, TWZ + 14], [HOLDX - 120, 2, TWZ], 16, 0), C(739, [Q0 - 68, 15, TWZ + 13], [HOLDX - 120, 2, TWZ], 14, 1)],
  M1: [C(740, [Q0 - 2.2, 5.6, TWZ - 2.6], [Q0 + 1, 4.1, TWZ - 9], 46, 0), C(790, [Q0 - 2.0, 5.4, TWZ - 3.0], [Q0 + 1, 4.1, TWZ - 9.5], 42, 2)],
  M2: [C(791, [Q0 - 0.4, 4.9, TWZ - 6.6], [Q0 + 1.0, 4.1, TWZ - 9.4], 38, 0), C(845, [Q0 - 0.3, 4.8, TWZ - 7.0], [Q0 + 1.0, 4.1, TWZ - 9.4], 34, -2)],
  N1: [C(846, [HOLDX - 2.2, 5.6, TWZ - 2.6], [HOLDX + 1, 4.1, TWZ - 9], 46, 0), C(896, [HOLDX - 2.0, 5.4, TWZ - 3.0], [HOLDX + 1, 4.1, TWZ - 9.5], 42, -2)],
  N2: [C(897, [HOLDX + 15, 7.5, TWZ - 10], [HOLDX + 4, 3.6, TWZ - 2], 50, 0), C(924, [HOLDX + 14.5, 7.4, TWZ - 9.5], [HOLDX + 4, 3.6, TWZ - 2], 48, 2)],
  O: [C(925, [HOMEX + 0.35, 1.3, 0.2], [HOMEX + 0.05, 0.95, -0.5], 40, 0), C(1011, [HOMEX + 0.3, 1.25, 0.05], [HOMEX + 0.05, 0.95, -0.5], 36, 2)],
  P1: [C(1012, [DX - 1, 4.2, 12], [DX, 3.8, 0], 52, 0), C(1060, [DX - 0.5, 4.2, 11.5], [DX, 3.8, 0], 50, 1)],
  P2: [C(1061, [DX + 1.5, 4.0, 9], [DX + 1, 3.6, 0], 50, 0), C(1100, [DX + 1.8, 4.0, 8.5], [DX + 1, 3.6, 0], 48, -2)],
  P3: [C(1101, [DX, 5.2, 13], [DX, 5.6, 0], 52, 0), C(1195, [DX, 5.6, 11], [DX, 6, 0], 48, 0)],
  Q1: [C(1196, [HOLDX + 7.6, 3.0, TWZ - 4.6], [HOLDX + 10.4, 2.9, TWZ - 1.5], 40, 0), C(1250, [HOLDX + 7.8, 3.0, TWZ - 4.3], [HOLDX + 10.4, 2.9, TWZ - 1.5], 36, 2)],
  Q2: [C(1251, [HOLDX + 3.0, 5.2, TWZ - 3.0], [HOLDX + 1, 4.1, TWZ - 7.5], 42, 0), C(1313, [HOLDX + 2.8, 5.0, TWZ - 3.5], [HOLDX + 1, 4.1, TWZ - 7.5], 38, -2)],
  R: [C(1314, [HOLDX + 30, 1.0, TWZ - 5], [HOLDX + 14, 2.6, TWZ], 44, 0), C(1361, [HOLDX + 29.5, 1.0, TWZ - 4.8], [HOLDX + 14, 2.6, TWZ], 40, -3)],
  Sx: [C(1362, [HOLDX + 10, 42, TWZ + 38], [HOLDX - 14, 0, TWZ - 12], 46, 0), C(1410, [HOLDX + 8, 44, TWZ + 36], [HOLDX - 16, 0, TWZ - 14], 44, 1)],
  T: [C(1411, [HOLDX - 38, 1.3, TWZ + 16], [HOLDX - 75, 3, TWZ], 50, 0), C(1450, [HOLDX - 38, 1.3, TWZ + 16], [HOLDX - 5, 3, TWZ], 50, 2, (t) => t)],
  U: [C(1451, [240, 2, RWZ + 60], [150, 4, RWZ], 32, 0), C(1484, [240, 2.1, RWZ + 60], [252, 6, RWZ], 32, 1, (t) => t), C(1517, [240, 2.3, RWZ + 60], [382, 14, RWZ], 32, 3, (t) => t)],
  V: [C(1518, [-35, 2.6, 15], [-20.5, 5.6, 0], 52, 0), C(1584, [-33, 2.8, 13], [-20, 5.4, 0], 44, 3, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A2: [4.0, 10], B: [4.5, 8], E1: [6.2, 8], E2: [4.2, 8], F: [3.3, 10], G: [2.6, 10], M2: [3.0, 8], O: [0.85, 10], Q1: [3.9, 10], Q2: [4.4, 6] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  const draw = opt.bust ? K.bust(K.person(o, opts), opt.bust) : K.person(o, opts);
  return { id, key: id + JSON.stringify(opts) + (opt.bust || "") + (opt.hk || ""), pos, h: opt.h ?? 2.0, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw };
};
const sideOf = (cam, p, k) => { const dx = p[0] - cam[0], dz = p[2] - cam[2], L = Math.hypot(dx, dz) || 1; return [p[0] - dz / L * k, p[1], p[2] + dx / L * k]; };
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: K.himLook, h: 1.95, ...o });
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: K.herLook, h: 1.8, ...o });
const ph = (f, n, s) => q(((f / n) + s) % 1, 0.1);
const NOZ = [BASK[0] + 1.6, BASK[1] - 0.3, BASK[2] + 0.6];
const spray = (out, f, camPos, big = 6.5) => { const t = ph(f, 8, 0);
  out.push(fx("fan", "fan" + t, K.fan(t), sideOf(camPos, [NOZ[0], NOZ[1] - big * 0.92, NOZ[2]], big * 0.4), big, 600, 600, { tint: "#ffffff" }));
  for (let i = 0; i < 3; i++) { const u = ph(f, 40, i / 3); out.push(fx("st" + i, "st" + u, K.steamCloud(u), [HX - 12 + i * 5, 3.6 + 2.2 * u, GZ - 0.5 + i * 0.4], 3.2, 400, 400)); } };
export const actorsAt = (f, cp) => {
  const camPos = cp && cp.isVector3 ? [cp.x, cp.y, cp.z] : cp;
  const s = shotAt(f).id, out = [];
  if (["A1", "D", "V", "G", "H"].includes(s)) spray(out, f, camPos, s === "A1" || s === "V" ? 8.5 : 6.5);
  if (["A1", "D", "V"].includes(s)) out.push(person("wkr", K.WORKER, [BASK[0] - 0.2, BASK[1] - 0.2, BASK[2] - 0.1], { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), after: K.workerLook, h: 1.2, bust: 420, expr: "neutral", look: 0.5 }));
  // the captain: deadpan
  if (s === "A1") out.push(him(f, [-33.5, 0, 1.2], { expr: "neutral", armL: "hip", armR: "hip", look: 0.5 }));
  if (s === "A2") out.push(him(f, [-8.5, 0, -11], { expr: "neutral", armL: "hip", armR: "hold", heldR: K.flashlight, look: 0.5 }),
    fx("st9", "st9" + ph(f, 30, 0), K.steamCloud(ph(f, 30, 0)), [-9.8, 0.4 + 0.6 * ph(f, 30, 0), -9.8], 2.0, 400, 400));
  // passengers
  if (s === "B") { for (let i = 0; i < 6; i++) { const z = GZ - 7.5 + 1.35 * (i + 2); out.push(person("px" + i, K.PAX[i], [HX - 1.75, 1.5, z], { seed: 11 + i, blink: blinkAt(f, 11 + i), h: 1.4, bust: 330,
      expr: i === 2 ? "dazed" : i % 2 ? "pained" : "nervous", look: -0.5, headTilt: i === 2 ? -6 : 3 * Math.sin(f * 0.05 + i), tilt: 0, ground: 0 })); }
    const u = ph(f, 28, 0); out.push(fx("stB", "stB" + u, K.steamCloud(u), [HX - 2.2, 2.2 + 1.5 * u, GZ + 0.5], 2.4, 400, 400)); }
  if (s === "C") { const h = 10 + 1 / 12 + (f - 173) / 44 * 0.33; out.push(fx("clk", "clk" + q(h, 0.01), K.clock(h), [HX + 3, 6.2, -16.6], 2.8, 400, 400)); }
  // her on the ladder with the broom
  const sweep = Math.floor(f / 9) % 2;
  if (s === "D") out.push(her(f, [5, 1.6, 0.4], { expr: "smile_closed", armR: sweep ? "raise" : "up", heldR: K.broom, armL: "hip" }));
  if (s === "E1" || s === "E2") { out.push(her(f, [5, 1.6, 0.4], { expr: f < 300 ? "smile_closed" : "smile", armR: sweep ? "raise" : "up", heldR: K.broom, armL: sweep ? "hip" : "raise", look: 0.25 }));
    const t = ph(f, 9, 0); out.push(fx("fp", "fp" + t, K.frostPuff(t), s === "E2" ? [5.4 + (sweep ? 0.4 : -0.1), 4.3 + 0.4 * t, 2.2] : [5.6 + (sweep ? 0.5 : -0.2), 3.3 + 0.4 * t, 1.2], 1.8, 300, 300)); }
  if (s === "F") out.push(her(f, [5, 1.6, 0.4], { expr: "laugh", armR: "hold", heldR: K.broom, armL: "face", look: -0.75, headTilt: 4 * Math.sin(f * 0.6) }));
  if (s === "G") out.push(her(f, [5, 1.6, 0.4], { expr: f < 440 ? "grin" : "laugh", armR: "out", heldR: K.broom, armL: "hip", look: -0.75, headTilt: 3 * Math.sin(f * 0.4) }));
  // frost on her wing, swept away from the tip inwards
  if (["D", "E1", "E2", "F", "G"].includes(s)) { const c = q(0.3 * ramp(f, 265, 378, (t) => t), 0.02);
    out.push(fx("frost", "frost" + c, (p) => { const W = 940, H = 260, x0 = c * W; p.g.fillStyle = "rgba(150,200,255,0.95)"; p.g.fillRect(x0, 0, W - x0, H);
      for (let i = 0; i < 140; i++) { const x = x0 + ((i * 97) % 1000) / 1000 * (W - x0), y = ((i * 61) % 260); const k = 5 + (i % 4) * 2;
        p.stroke([[x - k, y], [x + k, y]], 2, "#ffffff"); p.stroke([[x, y - k], [x, y + k]], 2, "#ffffff"); }
      if (c > 0) for (let i = 0; i < 10; i++) p.ell(x0 + 6 * Math.sin(i), 20 + i * 24, 14, 10, "#ffffff", 0); }, [2.6 + 4.7, 4.16, 3.0], 2.6, 940, 260, { flat: true })); }
  // his wing: snow melts into the fluid (flat ripples)
  if (s === "M1" || s === "M2") for (let i = 0; i < 7; i++) { const t = ph(f, 14, i / 7); out.push(fx("rp" + i, "rp" + t, K.ripple(t), [Q0 + 0.3 + 0.9 * ((i * 37) % 3) / 2, 4.32, TWZ - 6 - (i * 53 % 7) * 0.9], 0.8, 200, 100, { flat: true })); }
  // rubber duck on her wing in the final spray
  if (s === "V") out.push(fx("duck", "duck", K.duck, [HX - 9, 4.2 + 0.05 * Math.sin(f * 0.3), GZ - 1.2], 0.9, 300, 300));
  // her at the cockpit side window
  const herWin = (o) => person("herW", K.HER, [HOLDX + 10.35, 1.95, TWZ - 1.52], { seed: 7, blink: blinkAt(f, 7), after: K.herLook, h: 1.5, bust: 300, ground: 0, ...o });
  if (s === "N2") out.push(herWin({ expr: "nervous", look: 0.25 }));
  if (s === "Q1") out.push(herWin({ expr: f < 1225 ? "neutral" : "shock", armR: "raise", heldR: K.flashlight, look: 0.5 }));
  if (s === "Q2") out.push(fx("glow", "glow", (p) => { p.ell(150, 150, 140, 140, "rgba(255,246,190,0.55)", 0); p.ell(150, 150, 80, 80, "rgba(255,250,220,0.6)", 0); }, [HOLDX + 1, 4.45, TWZ - 7.5], 2.6, 300, 300, { flat: true }));
  if (s === "R") out.push(herWin({ expr: "pained", look: 0.5 }));
  if (s === "V") out.push(person("herV", K.HER, [HX - 1.45, 1.95, GZ - 10.4 + 0.0], { seed: 7, blink: blinkAt(f, 7), after: K.herLook, h: 1.5, bust: 300, ground: 0, expr: "pained", look: -0.5 }));
  // diorama
  if (s === "P1" || s === "P3") out.push(fx("lbL", "lbL", K.label("LIFT"), [DX + 1.8, 7.2, 1.0], 0.6, 600, 200));
  if (s === "P3" && f > 1150) out.push(fx("lb3", "lb3", K.label("-30 %", "#e0362a", "#ffffff"), [DX + 1.9, 5.8, 1.0], 0.6, 600, 200));
  if (s === "P2" || s === "P3") for (let i = 0; i < 3; i++) { const t = ph(f, 12, i / 3); out.push(fx("sw" + i, "sw" + t, K.swirl(t), [DX + 1.5 + i * 1.3, 3.4 + 0.3 * i, 1.05], 0.9 + 0.2 * i, 300, 300)); }
  if (s === "O") { const x = HOMEX + 0.05 - 0.12 + 0.24 * ramp(f, 935, 1005, (t) => t); out.push(fx("hand", "hand", K.hand, [x + 0.2, 0.965, -0.5], 0.28, 600, 400, { flat: true })); }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const out = [...capAt(f)];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
