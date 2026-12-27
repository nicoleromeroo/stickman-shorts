// She Cut a Hole in Her Parachute — 1532 frames (51.1 s), Jarnathan v3 voice (tightened). LANE video (Growth Plan v2).
// She (orange) cuts an apex vent into her round canopy; he (teal) laughs. Both jump from a balloon over a lake: his solid canopy
// swings like a pendulum and drifts out over the water, hers comes down straight onto the dock.
import { camFromKeys, ss, easeOut, easeIn, clamp, lerp, idle, blinkAt, q, walk, back } from "/engine3d/motion.js";
import * as K from "./props.js";
import { SX, LF, BAL_G, BAL_A, DOCK, BOAT, SPLASH, LINE, harnessAt } from "./world.js";
import { capAt } from "./captions.js";
export const FRAMES = 1532;
const S = (id, a, b, light = "day", set = "lake", shadowR = 30) => ({ id, a, b, set, light, shadowR });
export const SHOTS = [S("A", 0, 60), S("A2", 61, 117, "day", "lake", 10), S("B", 118, 189), S("C", 190, 262, "day", "lake", 8), S("D", 263, 334, "day", "lake", 8),
  S("E", 335, 393), S("F", 394, 466), S("G", 467, 534), S("H", 535, 599, "day", "lake", 12), S("I", 600, 687), S("J", 688, 764),
  S("K1", 765, 840, "interior", "soup", 6), S("K2", 841, 921, "interior", "soup", 6), S("L1", 922, 1001), S("L2", 1002, 1042), S("M1", 1043, 1105), S("M2", 1106, 1151),
  S("N", 1152, 1231, "day", "lake", 40), S("O", 1232, 1293, "day", "lake", 60), S("P", 1294, 1354, "day", "lake", 12), S("Q", 1355, 1417, "day", "lake", 30),
  S("R1", 1418, 1478, "day", "lake", 10), S("R2", 1479, 1531, "day", "lake", 40)];
SHOTS.forEach((s) => (s.sunAt = null));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const flashAt = (f) => 0;
const KICKS = [{ f: 401, a: 0.5 }, { f: 1311, a: 0.25 }, { f: 1386, a: 0.6 }];

// ---------- timeline ----------
const JUMP = 372, HIS_OPEN = 400, HER_OPEN = 440, HER_LAND = 1310, HIS_SPLASH = 1386;
const BASK = [BAL_A[0], BAL_A[1] + 0.6, BAL_A[2]];
const fall = (f, f0, p0, vx) => { const t = Math.max(0, f - f0) / 30; return [p0[0] + vx * t, p0[1] + 2.2 * t - 4.9 * t * t, p0[2]]; };
const HIS0 = [BASK[0] - 0.6, BASK[1], BASK[2] - 0.2], HER0 = [BASK[0] + 0.6, BASK[1], BASK[2] + 0.2];
const hisOpenC = (() => { const h = fall(HIS_OPEN, JUMP, HIS0, -2.4); return [h[0], h[1] + LINE, h[2]]; })();
const herOpenC = (() => { const h = fall(HER_OPEN, JUMP, HER0, 2.4); return [h[0], h[1] + LINE, h[2]]; })();
const HIS_END = [SPLASH[0], SPLASH[1] + LINE - 0.2, SPLASH[2]], HER_END = [DOCK[0], DOCK[1] + LINE, DOCK[2] + 0.3];
const PER = 42, F0 = 622.5;
export const ampAt = (f) => (f < 600 ? 0.03 : f < 688 ? lerp(0.12, 0.32, ss((f - 600) / 80)) : f < 765 ? lerp(0.32, 0.62, ss((f - 688) / 60)) : f < 1232 ? 0.5 : lerp(0.5, 0.42, ss((f - 1232) / 150)));
export const thAt = (f) => (f >= HIS_SPLASH ? 0 : ampAt(f) * Math.sin((2 * Math.PI * (f - F0)) / PER));
export const hisC = (f) => { if (f < HIS_OPEN) return null; if (f >= HIS_SPLASH) return [HIS_END[0], 0.5, HIS_END[2]];
  const t = (f - HIS_OPEN) / (HIS_SPLASH - HIS_OPEN), y = lerp(hisOpenC[1], HIS_END[1], t);
  const hx = ss(clamp((f - 600) / 640)) * 0.55 + ss(clamp((f - 1232) / 154)) * 0.45;
  return [lerp(hisOpenC[0], HIS_END[0], hx), y, lerp(hisOpenC[2], HIS_END[2], hx)]; };
export const herC = (f) => { if (f < HER_OPEN) return null; if (f >= HER_LAND) return HER_END;
  const t = (f - HER_OPEN) / (HER_LAND - HER_OPEN), y = lerp(herOpenC[1], HER_END[1], 1 - Math.pow(1 - t, 1.0)) + 0.15 * Math.sin(f * 0.07) * (1 - t);
  const hx = ss(clamp((f - HER_OPEN) / 700)); return [lerp(herOpenC[0], HER_END[0], hx), y, lerp(herOpenC[2], HER_END[2], hx)]; };
const hisH = (f) => (f < HIS_OPEN ? fall(f, JUMP, HIS0, -2.4) : harnessAt(hisC(f), thAt(f)));
const herH = (f) => (f < HER_OPEN ? fall(f, JUMP, HER0, 2.4) : harnessAt(herC(f), 0.02 * Math.sin(f * 0.05)));
const balAt = (f) => (f < 186 ? BAL_G : f < 190 ? [BAL_G[0], 1 + (f - 186), BAL_G[2]] : BAL_A);
export const worldAt = (f) => {
  const st = {};
  st.hole = 0.3 + 0.7 * ss((f - 10) / 95); st.groundChute = f < 190; st.bal = balAt(f); st.burner = (f > 150 && f < 190) || (f > 200 && f < 230 && f % 30 < 14) ? 1 : 0;
  const hc = hisC(f); if (hc) { const o = f >= HIS_SPLASH ? 1 : back(clamp((f - HIS_OPEN) / 14), 2.2);
    st.him = { vis: true, c: f >= HIS_SPLASH ? [HIS_END[0] - 6, 0.3, HIS_END[2] - 12] : hc, th: f >= HIS_SPLASH ? 0 : thAt(f), thx: 0.03 * Math.sin(f * 0.04), open: o, flat: f >= HIS_SPLASH ? clamp((f - HIS_SPLASH) / 12) : 0, lines: f < HIS_SPLASH + 6 }; }
  const rc = herC(f); if (rc) { const o = back(clamp((f - HER_OPEN) / 18), 1.4), land = clamp((f - HER_LAND) / 40);
    st.her = { vis: true, c: f >= HER_LAND ? [HER_END[0] + 0.6 * ss(land), lerp(HER_END[1], 1.2, ss(land)), HER_END[2] + 12 * ss(land)] : rc, th: f >= HER_LAND ? 0 : 0.02 * Math.sin(f * 0.05), thx: f >= HER_LAND ? 0.5 * ss(land) : 0, open: o, flat: ss(land) * 0.85, lines: f < HER_LAND + 14 }; }
  // soup insert
  if (f >= 765 && f <= 921) { const t = (f - 765) / 30, x = 0.42 * Math.sin(t * 2.3), v = Math.cos(t * 2.3);
    st.bowlX = x; st.bowlTilt = -0.05 * v; st.slosh = 0.2 * Math.sin(t * 2.3 - 1.2); }
  return st;
};

// ---------- cameras ----------
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
// follow cams: keys are offsets relative to a moving target
const follow = (T) => ({ follow: T });
const B = [BAL_G[0], 0, BAL_G[2]], BA = BAL_A;
const CAMS = {
  A: [C(0, [0.8, 2.3, 153.4], [0.2, 0.75, 149.7], 50, -3), C(60, [0.7, 2.15, 153.0], [0.2, 0.8, 149.7], 48, -1, ss)],
  A2: [C(61, [1.7, 0.55, 151.4], [0.3, 0.95, 149.3], 46, 3), C(117, [1.5, 0.6, 151.1], [0.3, 1.0, 149.3], 44, -1, ss)],
  B: [C(118, [B[0] + 4.8, 2.6, B[2] + 7.4], [B[0], 2.6, B[2]], 50, 0), C(189, [B[0] + 3.4, 2.2, B[2] + 6.2], [B[0], 3.2, B[2]], 52, 2, ss)],
  C: [C(190, [BA[0] + 1.8, BA[1] + 2.9, BA[2] + 4.6], [BA[0], BA[1] + 1.4, BA[2]], 46, 0), C(262, [BA[0] + 1.4, BA[1] + 2.6, BA[2] + 3.9], [BA[0] - 0.2, BA[1] + 1.5, BA[2]], 44, 2, ss)],
  D: [C(263, [BA[0] - 0.9, BA[1] + 2.2, BA[2] + 2.7], [BA[0] - 0.5, BA[1] + 1.9, BA[2]], 40, 0), C(334, [BA[0] - 0.85, BA[1] + 2.15, BA[2] + 2.2], [BA[0] - 0.5, BA[1] + 1.9, BA[2]], 38, -3, ss)],
  E: [C(335, [BA[0] + 4.5, BA[1] + 4.0, BA[2] + 5.5], [BA[0], BA[1] + 0.2, BA[2]], 56, 0), C(393, [BA[0] + 4.0, BA[1] + 2.5, BA[2] + 6.0], [BA[0] + 0.2, BA[1] - 3.5, BA[2] + 0.3], 66, -4, ss)],
  F: { T: (f) => hisH(f), keys: [C(394, [5, -6, 9], [0, 3, 0], 56, 0), C(466, [4, -5, 8], [0, 5, 0], 56, 3, ss)] },
  G: { T: (f) => hisC(f), keys: [C(467, [10, 1.5, 9], [0, -1.5, 0], 48, 0), C(534, [-4, 3, 13], [0, -2, 0], 48, -2, ss, [[4, 2.5, 12.5]])] },
  H: { T: (f) => herH(f), keys: [C(535, [0.7, 1.6, 1.4], [0, 8, -0.2], 64, 0), C(599, [0.5, 1.8, 1.1], [0, 8, -0.2], 60, 4, ss)] },
  I: { T: (f) => hisC(f), keys: [C(600, [0, 3, 27], [0, -3.5, 0], 46, 0), C(687, [0, 2.5, 24], [0, -3.5, 0], 46, 1, ss)] },
  J: { T: (f) => hisC(f), keys: [C(688, [6, -5, 17], [0, -3, 0], 52, -4), C(764, [3, -6, 15], [0, -3, 0], 54, 4, ss)] },
  K1: [C(765, [SX + 0.1, 1.85, 3.3], [SX, 1.0, 0], 44, 0), C(840, [SX + 0.05, 1.8, 3.0], [SX, 1.0, 0], 44, 1, ss)],
  K2: [C(841, [SX + 0.5, 1.4, 1.9], [SX, 1.05, 0], 44, 0), C(921, [SX + 0.4, 1.38, 1.7], [SX, 1.05, 0], 42, -2, ss)],
  L1: { T: (f) => hisC(f), keys: [C(922, [9, 0.5, 11], [0, 0, 0], 46, 0), C(1001, [8, 1, 10], [0, 0, 0], 46, 2, ss)] },
  L2: { T: (f) => hisC(f), keys: [C(1002, [-10, -1.5, 9], [0, -0.5, 0], 46, 0), C(1042, [-9, -1, 8.5], [0, -0.5, 0], 46, -2, ss)] },
  M1: { T: (f) => herC(f), keys: [C(1043, [1, -1.5, 15], [0, 1.5, 0], 44, 0), C(1105, [0.5, -1, 13], [0, 2, 0], 44, 1, ss)] },
  M2: { T: (f) => herC(f), keys: [C(1106, [1.6, 10.5, 2.2], [0, -4, 0], 50, 0), C(1151, [1.2, 9.2, 1.8], [0, -4, 0], 50, 6, ss)] },
  N: [C(1152, [4.5, 2.2, 112], [0, 30, 97], 52, 0), C(1231, [4.0, 2.2, 111], [0, 18, 97], 52, -2, ss)],
  O: { look: (f) => hisC(f), keys: [C(1232, [12, 26, 68], [0, -3, 0], 46, 0), C(1293, [11, 20, 64], [0, -3, 0], 44, 1, ss)] },
  P: [C(1294, [4.4, 1.5, 104.0], [0, 2.3, 97.6], 44, 0), C(1354, [4.0, 1.45, 103.2], [0, 1.7, 97.6], 44, 2, ss)],
  Q: [C(1355, [SPLASH[0] + 6, 2.6, SPLASH[2] + 10], [SPLASH[0], 7, SPLASH[2]], 50, 0), C(1417, [SPLASH[0] + 5, 2.0, SPLASH[2] + 8.5], [SPLASH[0], 1.6, SPLASH[2]], 48, -3, ss)],
  R1: [C(1418, [SPLASH[0] + 1.3, 0.75, SPLASH[2] + 3.6], [SPLASH[0], 0.5, SPLASH[2]], 40, 0), C(1478, [SPLASH[0] + 1.1, 0.72, SPLASH[2] + 3.1], [SPLASH[0], 0.5, SPLASH[2]], 38, 2, ss)],
  R2: [C(1479, [DOCK[0] + 2.2, 1.7, DOCK[2] - 4.0], [DOCK[0] + 1.0, 2.0, DOCK[2] + 1.2], 44, 0), C(1531, [DOCK[0] + 1.9, 1.75, DOCK[2] - 3.4], [DOCK[0] + 1.0, 2.05, DOCK[2] + 1.2], 42, 2, ss)],
};
export const camAt = (f) => { const s = shotAt(f), c = CAMS[s.id], kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b);
  if (Array.isArray(c)) return camFromKeys(c, f, { kicks });
  if (c.look) { const r = camFromKeys(c.keys, f, { kicks }); return { ...r, look: add(c.look(f), r.look) }; }
  const T = c.T(f), r = camFromKeys(c.keys, f, { kicks }); return { ...r, pos: add(T, r.pos), look: add(T, r.look) }; };
const DOF = { A: [11, 5], A2: [3.4, 10], B: [6, 7], C: [4.6, 9], D: [2.6, 12], H: [0, 0], K1: [2.9, 9], K2: [1.5, 12], P: [5.6, 8], R1: [4.6, 10], R2: [5.6, 8] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [0, 0]; return { focus: k[0], cInf: k[1] }; };

// ---------- cast ----------
const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: 0, heldR: opt.heldR, heldL: opt.heldL, after: opt.after };
  return { id, key: id + JSON.stringify(opts) + (opt.hk || ""), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? pos[1] + 0.02, roll: opt.roll, draw: K.person(o, opts) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const herLook = (rig) => K.both(K.goggles, rig ? K.harness : null), hisLook = (rig) => K.both(K.beard, rig ? K.harness : null);
const her = (f, pos, o = {}) => person("her", K.HER, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), after: herLook(o.rig ?? true), hk: "r" + (o.rig ?? true), ...o });
const him = (f, pos, o = {}) => person("him", K.HIM, pos, { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), after: hisLook(o.rig ?? true), hk: "r" + (o.rig ?? true), ...o });
const hang = (who, f, H, th, o = {}) => (who === "her" ? her : him)(f, H, { armL: "up", armR: "up", blob: false, ground: -999, roll: th, ...o });
const streakCol = (out, f, c, n = 7) => { for (let i = 0; i < n; i++) { const t = ((f * 0.022) + i / n) % 1;
  out.push(fx("as" + i, "as" + q(t, 0.1), K.airStreak(t), [c[0] + Math.sin(i * 2.4) * 0.5, c[1] - 1.5 + t * 8, c[2] + Math.cos(i * 2.4) * 0.5], 1.4, 120, 400)); } };
const puffs = (out, f) => { const c = hisC(f); if (!c) return; for (let k = 0; k < 40; k++) { const fe = F0 + PER / 4 + k * PER / 2, t = (f - fe) / 16; if (t < 0 || t >= 1) continue;
  const side = k % 2 ? -1 : 1, th = thAt(fe), R = 4.4; // edge that rises
  const ex = c[0] + side * R * Math.cos(th) - 0.2 * Math.sin(th), ey = c[1] + side * R * Math.sin(th) - 0.2;
  out.push(fx("pf" + (k % 3), "pf" + q(t, 0.1) + side, K.airPuff(t, side), [ex + side * (0.6 + 3 * t), ey + 1.2 * t, c[2]], 3.2 + 2.4 * t, 400, 300)); } };
const birds = (out, f, c, n = 3, r = 10) => { for (let i = 0; i < n; i++) { const t = ((f / 90) + i * 0.33) % 1; out.push(fx("bd" + i, "bd" + q((f * 0.12 + i) % 1, 0.1), K.bird((f * 0.12 + i) % 1), [c[0] - r + 2 * r * t, c[1] + i * 1.5, c[2] + i * 2], 0.5, 200, 200)); } };
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  const snip = Math.floor(f / 4) % 2, cutting = f > 24 && f < 112;
  if (s === "A" || s === "A2") { out.push(her(f, [0.35, 0.14, 149.1], { rig: false, expr: f < 30 ? "stern" : "smile_closed", look: -0.5, armR: "hold", armL: "hip", heldR: K.scissors(cutting ? snip : 1), hk: "s" + (cutting ? snip : 1) + "r0" }));
    if (cutting) for (let i = 0; i < 4; i++) { const t = ((f - 24) / 14 + i * 0.25) % 1; out.push(fx("bt" + i, "bt" + (i % 2), K.bit(i % 2 ? "#ff7a1a" : "#fff4e6"), [Math.cos(i * 1.9) * (0.3 + 0.9 * t), 0.4 + 1.2 * t - 1.6 * t * t, 150.1 + Math.sin(i * 1.9) * 0.4], 0.18, 100, 100, { roll: t * 8 + i })); }
    if (s === "A") birds(out, f, [0, 9, 128], 3, 12); }
  if (s === "B") { const t = clamp((f - 140) / 34), y = 0.14 + 0.46 * ss(t) + 0.5 * Math.sin(Math.PI * t);
    out.push(her(f, [B[0] + 1.6 - 1.0 * ss(t), y, B[2] + 1.6 - 1.3 * ss(t)], { expr: "smile", armL: t > 0 && t < 1 ? "up" : "hip", armR: "raise", blob: t <= 0 }));
    out.push(him(f, [B[0] - 0.5, 0.6, B[2] - 0.2], { expr: "neutral", armR: "hold", heldR: K.coffee(0), hk: "c0", look: 0.5, blob: false }));
    if (f > 150) out.push(fx("fl", "fl" + (f % 3), K.flame(f / 30), [B[0], 3.55, B[2]], 1.6 + 0.3 * (f % 3) / 2, 200, 300)); }
  if (s === "C") { const tip = f < 214 ? 0 : f < 232 ? 1.0 * ss((f - 214) / 8) : 1.0 - 0.9 * ss((f - 232) / 14);
    out.push(her(f, [BA[0] + 0.55, BA[1] + 0.6, BA[2] + 0.15], { expr: "smile_closed", armL: "hip", armR: "hold", heldR: K.scissors(0), hk: "sc", look: -0.5, blob: false }));
    out.push(him(f, [BA[0] - 0.55, BA[1] + 0.6, BA[2] - 0.1], { expr: f < 212 ? "neutral" : f < 240 ? "shock" : "nervous", armR: "hold", heldR: K.coffee(q(tip, 0.1)), hk: "c" + q(tip, 0.1), look: 0.5, blob: false }));
    if (f >= 220 && f < 246) for (let i = 0; i < 4; i++) { const t = (f - 220 - i * 3) / 14; if (t > 0 && t < 1) out.push(fx("cd" + i, "cd", K.drop("#8a4a2a"), [BA[0] - 0.1 + 0.3 * t + i * 0.05, BA[1] + 1.75 - 1.2 * t * t, BA[2] + 0.1], 0.14, 100, 100)); } }
  if (s === "D") { const laugh = f > 300; out.push(him(f, [BA[0] - 0.55, BA[1] + 0.6, BA[2] - 0.1], { expr: laugh ? "laugh" : "grin", armR: "hold", heldR: K.coffee(0), hk: "c0", armL: laugh ? "raise" : "hip", look: 0.25, headTilt: laugh ? 5 * Math.sin(f * 0.5) : 0, blob: false }));
    out.push(her(f, [BA[0] + 0.55, BA[1] + 0.6, BA[2] - 0.9], { expr: "smile_closed", armL: "hip", armR: "hip", blob: false })); }
  if (s === "E") { if (f < JUMP) { out.push(her(f, [BA[0] + 0.55, BA[1] + 0.6, BA[2] + 0.2], { expr: "grin", armL: "up", armR: "raise", blob: false })); out.push(him(f, [BA[0] - 0.55, BA[1] + 0.6, BA[2] - 0.1], { expr: "grin", armL: "hip", armR: "raise", blob: false })); }
    else { out.push(her(f, herH(f), { expr: "grin", armL: "up", armR: "up", blob: false, ground: -999, roll: -0.3 })); out.push(him(f, hisH(f), { expr: "laugh", armL: "up", armR: "out", blob: false, ground: -999, roll: 0.3 })); } }
  if (s === "F") { out.push(hang("him", f, hisH(f), thAt(f), { expr: f < 404 ? "shock" : "grin" })); if (f >= 400 && f < 412) out.push(fx("bs", "bs" + q((f - 400) / 12, 0.1), K.burst((f - 400) / 12, "#ffffff"), add(hisC(f), [0, -1, 0]), 7, 500, 500)); }
  if (s === "G") { out.push(hang("him", f, hisH(f), thAt(f), { expr: "smile", armR: "raise" })); birds(out, f, add(hisC(f), [0, -8, -12]), 3, 8); }
  if (s === "H") { out.push(hang("her", f, herH(f), 0, { expr: "smile_closed" })); streakCol(out, f, herC(f), 6); }
  if (s === "I" || s === "J" || s === "L1" || s === "L2") { const th = thAt(f); out.push(hang("him", f, hisH(f), th, { expr: s === "I" && f < 640 ? "smile" : "nervous", look: q(-th * 2, 0.25) })); puffs(out, f); }
  if (s === "K1" || s === "K2") { const st = worldAt(f), x = st.bowlX ?? 0;
    for (const [fe, side] of [[876, 1], [903, -1], [930, 1], [826, -1], [852, 1]]) { for (let i = 0; i < 4; i++) { const t = (f - fe - i * 2) / 14; if (t <= 0 || t >= 1) continue;
      out.push(fx("sd" + i, "sd", K.drop("#f29a2a"), [SX + x + side * (0.33 + 0.4 * t + 0.05 * i), 1.18 + 0.15 * t - 0.4 * t * t, 0.05 * i], 0.09, 100, 100)); } } }
  if (s === "M1" || s === "M2" || s === "N") { const c = herC(f); out.push(hang("her", f, herH(f), 0, { expr: "smile_closed", look: s === "N" ? 0.25 : 0 })); streakCol(out, f, c, s === "M2" ? 9 : 7); }
  if (s === "N" || s === "O") { const c = hisC(f); if (c) { out.push(hang("him", f, hisH(f), thAt(f), { expr: "shock" })); if (s === "O") puffs(out, f); } }
  if (s === "P") { if (f < HER_LAND) out.push(hang("her", f, herH(f), 0, { expr: "smile_closed" })); else out.push(her(f, [DOCK[0] + 0.2, DOCK[1], DOCK[2] + 0.6], { expr: f < 1330 ? "relief" : "smile", armL: "hip", armR: f < 1330 ? "out" : "raise" })); }
  if (s === "Q") { if (f < HIS_SPLASH) out.push(hang("him", f, hisH(f), thAt(f), { expr: "shock" }));
    else { const t = (f - HIS_SPLASH) / 22; if (t < 1) out.push(fx("sp", "sp" + q(t, 0.05), K.splash(t), [SPLASH[0], 0.1, SPLASH[2]], 10, 600, 600)); out.push(him(f, [SPLASH[0], -1.15, SPLASH[2]], { expr: "dazed", blob: false, ground: -9, armL: "up", armR: "up" })); } }
  if (s === "R1") { out.push(him(f, [SPLASH[0], -0.95, SPLASH[2]], { expr: f < 1445 ? "dazed" : "pained", look: -0.5, armL: "out", armR: "out", blob: false, ground: -9 }));
    for (let i = 0; i < 3; i++) { const t = ((f - 1418) / 40 + i / 3) % 1; out.push(fx("rp" + i, "rp" + q(t, 0.1), K.sparkle(t), [SPLASH[0] - 1.5 + i * 1.4, 0.2, SPLASH[2] + 1 - i * 0.6], 0.3, 200, 200)); } }
  if (s === "R2") { out.push(him(f, [SPLASH[0], -0.95, SPLASH[2]], { expr: "pained", blob: false, ground: -9, armL: "out" }));
    out.push(her(f, [DOCK[0] + 1.0, DOCK[1], DOCK[2] + 1.2], { expr: "grin", armR: "raise", heldR: K.oar, hk: "oar", armL: f > 1500 ? "out" : "hip", h: 2.05 })); }
  return out;
};
const END = FRAMES - 24;
export const hudAt = (f) => {
  const id = shotAt(f).id, out = [...capAt(f, id === "A" ? { y: 1660 } : id === "A2" ? { y: 1480 } : ["R1", "R2"].includes(id) ? { y: 640 } : {})];
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 330, size: 90, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5) });
  return out;
};
