// "You Named a Superstar After a Stranger" — YOU video (you = Nintendo's US warehouse manager, 1981), 1129 frames (37.64 s).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1129;
const K0 = 1000, G0 = 2000;
export const SHOTS = [
  { id: "A", a: 0, b: 83, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "B", a: 84, b: 183, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "C", a: 184, b: 226, light: "interior", sunAt: [0, 0, -3], shadowR: 6 },
  { id: "D", a: 227, b: 310, light: "interior", sunAt: [K0, 0, -3], shadowR: 10 },
  { id: "E", a: 311, b: 392, light: "interior", sunAt: [K0, 0, -3.2], shadowR: 6 },
  { id: "F", a: 393, b: 501, light: "interior", sunAt: [K0, 0, -3.2], shadowR: 5 },
  { id: "G", a: 502, b: 617, light: "interior", sunAt: [K0, 0, -5], shadowR: 10 },
  { id: "H", a: 618, b: 693, light: "interior", sunAt: [K0, 0, -3], shadowR: 6 },
  { id: "I", a: 694, b: 828, light: "interior", sunAt: [K0, 0, -3.2], shadowR: 6 },
  { id: "J", a: 829, b: 888, light: "interior", sunAt: [K0, 0, -3], shadowR: 5 },
  { id: "K", a: 889, b: 939, light: "interior", sunAt: [K0, 0, -6], shadowR: 8 },
  { id: "L", a: 940, b: 1045, light: "autumn", sunAt: [G0, 0, -2.4], shadowR: 6 },
  { id: "M", a: 1046, b: 1128, light: "interior", sunAt: [K0, 0, -3.2], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [226.5, 939.5, 1045.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { mario: 30, jump: 145, rewind: 184, warehouse: 258, seattle: 282, name: 343, hero: 363, who: 393, guess: 436, story: 502, storm: 556, rent: 595,
  yell: 623, everyone: 662, nameit: 708, heroX: 722, mario2: 773, segale: 787, but: 829, differ: 856, nobody: 889, met: 919, joke: 953, waiting: 985, royalty: 1011, superstar: 1074, stranger: 1115 };
const KICKS = [{ f: BEAT.storm, a: 0.6 }, { f: BEAT.yell, a: 0.5 }, { f: BEAT.mario2, a: 0.45 }, { f: BEAT.waiting, a: 0.3 }];
export const worldAt = (f) => ({ door: f < BEAT.storm - 2 ? 0 : f < 889 ? ramp(f, BEAT.storm - 2, BEAT.storm + 5, easeOut) * 0.92 : 0.92, lid: ramp(f, BEAT.waiting - 4, BEAT.waiting + 6, back) });

const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.3, 1.32, -0.7], [0.3, 1.25, -3.0], 42, 2), C(83, [0.3, 1.3, -1.0], [0.3, 1.27, -3.0], 40, 0)],
  B: [C(84, [0.3, 1.38, -1.3], [0.3, 1.38, -3.0], 42, 0), C(183, [0.3, 1.38, -1.55], [0.3, 1.4, -3.0], 40, -1)],
  C: [C(184, [0.3, 1.38, -1.55], [0.3, 1.4, -3.0], 40, -1), C(226, [0.3, 1.5, -0.6], [0.3, 1.4, -3.0], 54, 22, easeIn)],
  D: [C(227, [K0 + 0.1, 1.9, 4.6], [K0 + 0.1, 1.3, -4.0], 44, 0), C(310, [K0 + 0.05, 1.75, 3.4], [K0, 1.35, -4.0], 42, -1)],
  E: [C(311, [K0 + 0.25, 1.65, 1.6], [K0 + 0.15, 1.35, -3.4], 44, 0), C(392, [K0 + 0.2, 1.62, 1.0], [K0 + 0.1, 1.35, -3.4], 42, 1)],
  F: [C(393, [K0 - 0.7, 1.4, -0.9], [K0 - 0.7, 1.25, -3.6], 44, 0), C(501, [K0 - 0.7, 1.38, -1.3], [K0 - 0.7, 1.27, -3.6], 42, -1)],
  G: [C(502, [K0 + 0.15, 1.7, 0.9], [K0 + 0.25, 1.35, -9.0], 42, 0), C(550, [K0 + 0.15, 1.7, 0.6], [K0 + 0.25, 1.35, -9.0], 41, 0), C(617, [K0 - 0.05, 1.65, -0.6], [K0 + 0.25, 1.4, -6.0], 42, -2, ss)],
  H: [C(618, [K0 + 0.4, 1.6, 1.9], [K0 + 0.45, 1.45, -3.2], 42, 0), C(693, [K0 + 0.42, 1.58, 1.4], [K0 + 0.45, 1.5, -3.2], 41, 3)],
  I: [C(694, [K0 - 0.4, 1.6, 1.6], [K0 - 0.45, 1.35, -3.4], 44, 0), C(770, [K0 - 0.5, 1.55, 1.0], [K0 - 0.5, 1.3, -3.4], 42, 0, ss), C(828, [K0 - 0.5, 1.55, 0.8], [K0 - 0.5, 1.32, -3.4], 41, -1)],
  J: [C(829, [K0 + 0.15, 1.8, -0.9], [K0 + 0.05, 1.72, -2.6], 40, 0), C(888, [K0 + 0.12, 1.8, -1.2], [K0 + 0.05, 1.73, -2.6], 38, 2)],
  K: [C(889, [K0 + 0.2, 1.6, -4.0], [K0 + 0.2, 1.3, -9.0], 44, 0), C(939, [K0 + 0.2, 1.55, -4.8], [K0 + 0.2, 1.3, -9.0], 42, -1)],
  L: [C(940, [G0 + 0.05, 1.55, 1.7], [G0 + 0.05, 1.3, -2.4], 42, 0), C(1045, [G0 + 0.0, 1.5, 0.9], [G0 + 0.0, 1.3, -2.4], 40, 1)],
  M: [C(1046, [K0 - 0.4, 1.55, 1.0], [K0 - 0.4, 1.35, -3.2], 44, 0), C(1108, [K0 - 0.05, 1.75, -0.6], [K0 + 0.02, 1.7, -2.85], 40, 0, ss), C(1128, [K0 + 0.0, 1.8, -1.35], [K0 + 0.02, 1.76, -2.85], 38, -4, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.0, 11]], B: [[84, 1.6, 11]], C: [[184, 1.5, 6]], D: [[227, 7, 0]], E: [[311, 4.4, 7]], F: [[393, 2.6, 8]], G: [[502, 7, 0]],
  H: [[618, 4.2, 7]], I: [[694, 4.8, 7], [770, 4.2, 8]], J: [[829, 1.6, 12]], K: [[889, 4.5, 4]], L: [[940, 4.1, 7]], M: [[1046, 4.1, 7], [1108, 2.3, 10], [1128, 1.5, 12]] };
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
const you81 = (f, pos, opt = {}) => person("you81", K.YOU81, pos, { seed: 4, blink: blinkAt(f, 4), tilt: br(f, 4), ...opt });
const boss = (f, pos, opt = {}) => person("boss", K.BOSS, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), after: K.glasses, ...opt });
const landlord = (f, pos, opt = {}) => person("lord", K.LANDLORD, pos, { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), h: 2.4, ...opt });
const bub = (id, text, f, t0, life, pos, h = 0.45, side = -1, fill = "#ffffff", size = 110) => {
  if (f < t0 || f >= t0 + life) return null; const p = popIn(f, t0, 6);
  return fx(id, id + text + q(p, 0.1), K.bubble(text, fill, side, p, size), pos, h, 600, 340);
};
const push = (out, a) => { if (a) out.push(a); };
const BOARD = [K0 - 1.0, 0, -3.6];
const board = (s) => ({ id: "board", key: "board" + JSON.stringify(s), draw: K.board(s), pos: BOARD, h: 2.0, cw: 600, ch: 640, k: 1.2, base: 0, blobW: 0.7 });
const BOSS_P = [K0 + 0.95, 0, -3.85];

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  // ---------- living room today ----------
  if (s === "A" || s === "B" || s === "C") {
    const shock = f >= BEAT.jump - 3;
    out.push(youNow(f, [0.3, 0.45, -3.0], { mode: "sit", expr: s === "A" ? (f < 40 ? "grin" : "laugh") : shock ? "shock" : "smile", armR: "hold", heldR: K.popcornHeld, kx: "pc", look: 0, headTilt: s === "A" ? 3 * Math.sin(f * 0.2) : 0 }));
    if (s === "A") for (let i = 0; i < 3; i++) { const t = ((f + i * 22) % 60) / 60; out.push(fx("pop" + i, "pop", K.sheet(9), [0.3 + (i - 1) * 0.22, 1.25 + 0.4 * t, -2.9], 0.001, 200, 240)); }
    if (s === "C") { const t = (f - 184) / 42; out.push(fx("sw", "sw" + q(t, 0.04), K.swirl(t), [0.3, 0.9, -2.3], 1.4 * Math.min(1, t * 4), 600, 600)); }
  }
  // ---------- warehouse wide: you walk in with a clipboard ----------
  if (s === "D") {
    const w = walk(f, 227, 1.2);
    const z = Math.min(-1.6, -6.4 + w.dist);
    out.push(you81(f, [K0 - 0.2, 0, z], { mode: z < -1.61 ? "stroll" : "stand", phase: w.phase, expr: "smile", armR: "hold", heldR: K.clipHeld, kx: "clip" }));
    out.push(boss(f, BOSS_P, { expr: "neutral", look: -0.5 }));
    out.push(board({ doodle: 1, name: "JUMPMAN" }));
  }
  // ---------- office: the hero needs a real name ----------
  if (s === "E") {
    out.push(board({ doodle: 1, jump: ((f / 20) % 1), name: "JUMPMAN" }));
    out.push(boss(f, BOSS_P, { expr: f > BEAT.name ? "stern" : "neutral", look: -0.75, armL: f > BEAT.name - 4 ? "out" : undefined }));
    out.push(you81(f, [K0 - 0.05, 0, -2.5], { expr: f > BEAT.hero ? "nervous" : "smile", look: 0.5, armR: "hold", heldR: K.clipHeld, kx: "clip" }));
    if (f > BEAT.hero) out.push(fx("tagq", "q", K.qmark(), [K0 + 0.95, 2.35 + 0.03 * Math.sin(f * 0.15), -3.8], 0.4 * popIn(f, BEAT.hero, 7), 300, 340));
  }
  if (s === "F") {
    const cross = ramp(f, BEAT.who - 2, BEAT.who + 8);
    out.push(board({ doodle: 1, jump: ((f / 20) % 1), name: "JUMPMAN", cross: q(cross, 0.1), q: f > BEAT.who + 10 }));
  }
  // ---------- the story goes: landlord storms in ----------
  if (s === "G") {
    out.push(board({ doodle: 1, name: "JUMPMAN" }));
    out.push(boss(f, BOSS_P, { expr: f > BEAT.storm + 4 ? "shock" : "neutral", look: 0.5 }));
    out.push(you81(f, [K0 - 0.55, 0, -1.9], { expr: f > BEAT.storm + 2 ? "shock" : "smile", look: 0.5, armR: "hold", heldR: K.clipHeld, kx: "clip" }));
    if (f >= BEAT.storm - 2) {
      const w = walk(f, BEAT.storm - 2, 2.0, 2.4);
      const z = Math.min(-5.2, -9.4 + w.dist);
      out.push(landlord(f, [K0 + 0.2, 0, z], { mode: z < -5.21 ? "stroll" : "stand", phase: w.phase, expr: "stern", armR: "raise", heldR: K.billHeld, kx: "bill" }));
    }
  }
  if (s === "H") {
    const yelling = f >= BEAT.yell - 2;
    out.push(landlord(f, [K0 - 0.1, 0, -2.3], { expr: "stern", look: 0.75, armR: "raise", heldR: K.billHeld, kx: "bill", headTilt: yelling ? 4 * Math.sin(f * 0.6) : 0 }));
    out.push(boss(f, BOSS_P, { expr: yelling ? "nervous" : "shock", look: -0.75 }));
    push(out, bub("yH", "LATE RENT!", f, BEAT.yell, 70, [K0 + 0.05, 2.4, -2.2], 0.5, 1, "#ffffff", 80));
    if (yelling) for (let i = 0; i < 4; i++) { const t = clamp((f - BEAT.yell - i * 6) / 40); if (t > 0 && t < 1) out.push(fx("pp" + i, "pp" + i + q(t * 4, 1), K.sheet(i), [K0 + 0.6 + (i - 1.5) * 0.35 + 0.2 * Math.sin(t * 6 + i), 1.0 + 1.4 * Math.sin(Math.PI * t) * (0.6 + i * 0.15), -2.9], 0.22, 200, 240, { roll: Math.sin(t * 8 + i) * 0.8 })); }
  }
  // ---------- you write MARIO on the board ----------
  if (s === "I") {
    const cross = ramp(f, BEAT.heroX - 3, BEAT.heroX + 10);
    const m = ramp(f, BEAT.mario2 - 3, BEAT.mario2 + 8, back);
    out.push(board({ doodle: 1, name: "JUMPMAN", cross: q(cross, 0.1), mario: q(m, 0.1) }));
    const writing = f >= BEAT.heroX - 6 && f < BEAT.mario2 + 10;
    out.push(you81(f, [K0 + 0.08, 0, -2.9], { expr: f > BEAT.segale ? "grin" : "smile", look: -0.75, armL: writing ? "raise" : f > BEAT.segale ? "out" : undefined, heldL: writing ? K.markerHeld : undefined, kx: writing ? "mk" : "" }));
    if (f >= BEAT.mario2 + 4) out.push(fx("bI", "b" + q(clamp((f - BEAT.mario2 - 4) / 16), 0.07), K.burst(clamp((f - BEAT.mario2 - 4) / 16)), [K0 - 0.85, 1.25, -3.5], 0.9, 600, 600));
  }
  // ---------- but you remember it differently ----------
  if (s === "J") {
    out.push(you81(f, [K0 + 0.05, 0, -2.6], { expr: f > BEAT.differ ? "whistle" : "neutral", look: 0.5, headTilt: f > BEAT.differ ? 6 : 0, armR: f > BEAT.differ ? "face" : undefined }));
    out.push(board({ doodle: 1, name: "JUMPMAN", cross: 1, mario: 1 }));
  }
  // ---------- nobody had ever met him: empty doorway ----------
  if (s === "K") {
    if (f >= BEAT.met - 4) out.push(fx("dotsK", "d" + Math.min(3, 1 + Math.floor((f - BEAT.met + 4) / 6)), K.dots(Math.min(3, 1 + Math.floor((f - BEAT.met + 4) / 6))), [K0 + 0.2, 1.3, -8.6], 0.3 * popIn(f, BEAT.met - 4, 6), 400, 200));
    out.push(fx("qK", "q", K.qmark("#ffffff"), [K0 + 0.2, 0.5 + 0.03 * Math.sin(f * 0.2), -8.7], 0.7 * popIn(f, 895, 8), 300, 340));
  }
  // ---------- the yard: still waiting for royalty checks ----------
  if (s === "L") {
    const joking = f >= BEAT.joke;
    out.push(landlord(f, [G0 + 0.45, 0, -2.75], { expr: f >= BEAT.royalty ? "grin" : joking ? "smile" : "neutral", look: -0.75, armL: f >= BEAT.waiting + 8 ? "out" : undefined, h: 2.3 }));
    if (f >= BEAT.waiting + 6) { const t = clamp((f - BEAT.waiting - 6) / 30); out.push(fx("dust", "p" + q(t, 0.07), K.puff(t), [G0 - 0.35, 1.05, -1.9], 0.5, 600, 600)); }
    if (f >= BEAT.royalty) out.push(fx("dotsL", "d" + Math.min(3, 1 + Math.floor((f - BEAT.royalty) / 6)), K.dots(Math.min(3, 1 + Math.floor((f - BEAT.royalty) / 6))), [G0 - 0.35, 1.65, -2.3], 0.16 * popIn(f, BEAT.royalty, 6), 400, 200));
  }
  // ---------- twist: you, the board, a stranger's name ----------
  if (s === "M") {
    out.push(board({ doodle: 1, name: "JUMPMAN", cross: 1, mario: 1 }));
    const end = f >= BEAT.stranger - 2;
    out.push(you81(f, [K0 + 0.05, 0, -2.85], { expr: end ? "nervous" : "smile", look: -0.5, armL: f >= BEAT.superstar ? "out" : undefined, headTilt: end ? -5 : 0 }));
  }
  return out;
};

export const hudAt = (f) => {
  const out = [];
  const pop = (t0) => 1 + 0.1 * Math.max(0, 1 - (f - t0) / 6);
  if (f < 80) out.push({ text: "WHO WAS\nMARIO?", y: 260, size: 150, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.jump && f < 184) out.push({ text: "JUMPMAN?!", y: 250, size: 140, color: "#ffe066", scale: pop(BEAT.jump) });
  if (f >= BEAT.rewind && f < 227) out.push({ text: "<< REWIND", y: 260, size: 130, color: "#9fe8ff", scale: pop(BEAT.rewind) });
  if (f >= 236 && f < 311) out.push({ text: "1981", y: 220, size: 150, color: "#ffe066", scale: pop(236) });
  if (f >= BEAT.seattle - 4 && f < 311) out.push({ text: "NEAR SEATTLE", y: 390, size: 84, scale: pop(BEAT.seattle - 4) });
  if (f >= BEAT.name && f < 393) out.push({ text: "NEEDS A\nREAL NAME", y: 250, size: 116, scale: pop(BEAT.name) });
  if (f >= BEAT.who && f < 502) { out.push({ text: "NAMED\nAFTER WHO?", y: 250, size: 130, color: "#ffe066", scale: pop(BEAT.who) }); if (f >= BEAT.guess) out.push({ text: "GUESS IN THE COMMENTS", y: 480, size: 64, scale: pop(BEAT.guess) }); }
  if (f >= BEAT.story && f < 556) out.push({ text: "THE STORY GOES...", y: 240, size: 96, scale: pop(BEAT.story) });
  if (f >= 556 && f < 618) out.push({ text: "THE LANDLORD", y: 240, size: 110, color: "#ffb3a0", scale: pop(556) });
  if (f >= BEAT.segale && f < 829) out.push({ text: "MARIO SEGALE", y: 240, size: 120, color: "#ffe066", scale: pop(BEAT.segale) });
  if (f >= BEAT.but + 6 && f < 889) out.push({ text: "THE MANAGER'S\nVERSION:", y: 240, size: 100, color: "#9fe8ff", scale: pop(BEAT.but + 6) });
  if (f >= BEAT.nobody && f < 940) out.push({ text: "NOBODY HAD\nEVER MET HIM", y: 250, size: 110, scale: pop(BEAT.nobody) });
  if (f >= 950 && f < 1046) { out.push({ text: "\"STILL WAITING FOR\nMY ROYALTY CHECKS\"", y: 230, size: 76, color: "#ffe066", scale: pop(950) }); out.push({ text: "SEGALE, 1993", y: 400, size: 56, scale: pop(960) }); }
  if (f >= BEAT.stranger - 2) out.push({ text: "A STRANGER.", y: 270, size: 150, color: "#ffe066", scale: 1 + 0.2 * Math.max(0, 1 - (f - BEAT.stranger + 2) / 6) });
  return out;
};
