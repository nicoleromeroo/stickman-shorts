// "The Company That Turned Down the Avengers" — 1484 frames (49.5 s), Jarnathan v3 voice.
// Heroes appear only as typed NAMES on plain folders: no heroes, costumes, logos or posters drawn.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, walk, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1484;
const X1 = 1000, X2 = 2000, X3 = 3000;
export const SHOTS = [
  { id: "A", a: 0, b: 263, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
  { id: "B", a: 264, b: 410, light: "interior", sunAt: [X1, 0, -1], shadowR: 8 },
  { id: "C", a: 411, b: 486, light: "candle", sunAt: [X2, 0, -1], shadowR: 8 },
  { id: "D", a: 487, b: 612, light: "candle", sunAt: [X2, 0, -0.5], shadowR: 7 },
  { id: "E", a: 613, b: 765, light: "candle", sunAt: [X2, 0, -0.5], shadowR: 5 },
  { id: "F", a: 766, b: 866, light: "candle", sunAt: [X2, 0, 0], shadowR: 6 },
  { id: "G", a: 867, b: 925, light: "interior", sunAt: [X3, 0, -1], shadowR: 9 },
  { id: "H", a: 926, b: 1086, light: "interior", sunAt: [X3, 0, -1.5], shadowR: 7 },
  { id: "I", a: 1087, b: 1154, light: "interior", sunAt: [X3, 0, -1.5], shadowR: 5 },
  { id: "J", a: 1155, b: 1286, light: "candle", sunAt: [X2, 0, -0.5], shadowR: 5 },
  { id: "K", a: 1287, b: 1445, light: "interior", sunAt: [X2, 0, -0.5], shadowR: 7 },
  { id: "L", a: 1446, b: 1483, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [263.5, 1286.5, 1445.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { bought: 143, m25: 205, y98: 283, exec: 336, broke: 455, offer: 510, rights: 537, iron: 622, thor: 655, bp: 686, ant: 730, tag25: 775, lot: 826,
  bosses: 900, nobody: 990, just: 1090, spidey: 1106, pays: 1185, ten: 1193, one: 1229, y09: 1291, disney: 1335, four: 1407, would: 1453 };
const KICKS = [{ f: BEAT.iron, a: 0.3 }, { f: BEAT.thor, a: 0.3 }, { f: BEAT.bp, a: 0.3 }, { f: BEAT.ant, a: 0.35 }, { f: BEAT.tag25, a: 0.5 }, { f: BEAT.just, a: 0.5 }, { f: BEAT.ten, a: 0.45 }, { f: BEAT.four, a: 0.8 }];
export const worldAt = (f) => ({ glow: f >= 1287 && f <= 1445 });
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const CAMS = {
  A: [C(0, [0.75, 1.7, 3.2], [0.2, 1.9, -1.2], 44, 2), C(120, [0.6, 1.65, 2.7], [0.2, 1.85, -1.2], 42, 0, ss), C(263, [0.5, 1.6, 2.2], [0.2, 1.7, -1.0], 40, -2, ss)],
  B: [C(264, [X1 + 1.2, 2.3, 4.6], [X1, 1.6, -1.5], 46, 0), C(330, [X1 + 1.0, 1.9, 3.2], [X1 + 0.2, 1.6, -1.2], 44, 0, ss), C(410, [X1 + 0.9, 1.65, 2.2], [X1 + 0.5, 1.55, -0.9], 40, 2, ss)],
  C: [C(411, [X2 + 0.6, 2.4, 5.2], [X2, 1.4, -1.2], 50, 0), C(486, [X2 + 0.2, 2.2, 4.7], [X2, 1.4, -1.2], 48, -1, ss)],
  D: [C(487, [X2 + 1.1, 1.8, 3.8], [X2 - 0.05, 1.35, -0.6], 44, 0), C(612, [X2 + 0.9, 1.7, 3.3], [X2 - 0.05, 1.35, -0.6], 42, 1, ss)],
  E: [C(613, [X2 + 0.25, 1.55, 2.1], [X2, 1.5, -0.4], 46, 0), C(765, [X2 + 0.15, 1.5, 1.8], [X2, 1.5, -0.4], 45, -2, ss)],
  F: [C(766, [X2 - 0.05, 1.65, 3.0], [X2 - 0.4, 1.4, 0.4], 42, 0), C(790, [X2 - 0.1, 1.6, 2.7], [X2 - 0.4, 1.4, 0.4], 42, 3, easeOut), C(866, [X2 - 0.15, 1.6, 2.5], [X2 - 0.4, 1.45, 0.4], 40, 1, ss)],
  G: [C(867, [X3 + 0.8, 2.4, 5.6], [X3, 1.3, -1.0], 48, 0), C(925, [X3 + 0.6, 2.2, 5.1], [X3, 1.3, -1.0], 47, -1, ss)],
  H: [C(926, [X3 + 0.3, 1.75, 3.1], [X3 + 0.03, 1.5, -1.8], 46, 0), C(1086, [X3 + 0.25, 1.75, 2.6], [X3 + 0.03, 1.55, -1.8], 45, -2, ss)],
  I: [C(1087, [X3 + 0.3, 1.85, 0.6], [X3 + 0.1, 1.7, -1.65], 40, 0), C(1100, [X3 + 0.25, 1.85, 0.3], [X3 + 0.1, 1.72, -1.65], 38, 3, easeOut), C(1154, [X3 + 0.22, 1.85, 0.15], [X3 + 0.1, 1.72, -1.65], 37, 2, ss)],
  J: [C(1155, [X2 + 0.2, 1.55, 1.8], [X2, 1.45, -0.4], 44, 0), C(1286, [X2 + 0.1, 1.45, 1.45], [X2, 1.35, -0.4], 42, 2, ss)],
  K: [C(1287, [X2 + 0.15, 1.45, 2.3], [X2, 1.4, -0.4], 46, 0), C(1400, [X2 + 0.3, 1.8, 2.6], [X2, 1.6, -0.4], 46, 0, ss), C(1420, [X2 + 0.6, 2.2, 4.0], [X2, 1.7, -0.4], 52, -3, easeOut), C(1445, [X2 + 0.55, 2.2, 3.8], [X2, 1.7, -0.4], 51, -2, ss)],
  L: [C(1446, [0.45, 1.65, 1.6], [0.2, 1.65, -0.6], 40, 0), C(1483, [0.38, 1.66, 1.2], [0.2, 1.68, -0.6], 36, -4, ss)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 3.9, 9], [263, 2.9, 10]], B: [[264, 5.5, 0], [330, 4.4, 6], [410, 3.2, 10]], C: [[411, 6.3, 0]], D: [[487, 3.3, 7]], E: [[613, 2.3, 9]], F: [[766, 2.6, 10]],
  G: [[867, 6.5, 0]], H: [[926, 4.7, 8], [1086, 4.1, 8]], I: [[1087, 2.2, 12], [1154, 1.8, 13]], J: [[1155, 2.2, 9]], K: [[1287, 2.1, 9], [1400, 3.0, 4], [1420, 4.4, 0]], L: [[1446, 2.2, 12], [1483, 1.8, 14]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground, roll: opt.roll,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const burstAt = (out, id, f, t0, pos, h, col, d = 16) => { if (f >= t0 - 1 && f < t0 + d) out.push(fx(id, id + q((f - t0 + 1) / d, 0.05), K.burst(clamp((f - t0 + 1) / d), col), pos, h, 600, 600)); };
const youNow = (f, pos, opt = {}) => person("youNow", K.YOU_NOW, pos, { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), armR: "hold", heldR: K.ticketHeld, kx: "tk", ...opt });
const you98 = (f, pos, opt = {}) => person("you98", K.YOU98, pos, { seed: 5, blink: blinkAt(f, 5), tilt: br(f, 5), ...opt });
const mboss = (f, pos, opt = {}) => person("mboss", K.MBOSS, pos, { seed: 8, blink: blinkAt(f, 8), tilt: br(f, 8), ...opt });

// the hero-name folders, a column above the deal table
const HEROES = [["IRON MAN", BEAT.iron, "#e2453c"], ["THOR", BEAT.thor, "#7ad0ff"], ["BLACK PANTHER", BEAT.bp, "#8a6ad8"], ["ANT-MAN", BEAT.ant, "#9be36a"]];
const colY = (i) => 1.95 - i * 0.38;
const folders = (out, f, mode) => {
  HEROES.forEach(([name, t0, col], i) => {
    let k = 1, dx = 0;
    if (mode === "E") { if (f < t0 - 3) return; k = pop(f, t0 - 3, 7); }
    if (mode === "J") { const t = ramp(f, BEAT.pays - 26 + i * 3, BEAT.pays - 10 + i * 3, easeIn); if (t >= 1) return; dx = (i % 2 ? 1 : -1) * 1.2 * t; k = 1 - 0.5 * t; }
    if (mode === "K") { k = pop(f, 1296 + i * 5, 7); if (f < 1296 + i * 5) return; }
    out.push(fx("fd" + i, "fd" + i, K.folder(name, col), [X2 + (i % 2 ? 0.07 : -0.07) + dx, colY(i) + 0.18 * (1 - k), -0.4], 0.36 * k, 420, 320, { roll: (i % 2 ? -0.04 : 0.04) }));
  });
};

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") {
    out.push(youNow(f, [0.05, 0, -0.6], { expr: f < BEAT.bought ? "grin" : f < BEAT.m25 + 10 ? "shock" : "dazed", look: f < BEAT.bought ? 0 : 0.25 }));
  }
  if (s === "B") {
    out.push(you98(f, [X1 + 0.55, 0, -0.9], { expr: f < BEAT.exec ? "neutral" : "smile", armR: f >= BEAT.exec ? "hip" : undefined, look: f < BEAT.exec ? -0.5 : 0 }));
  }
  if (s === "C") out.push(mboss(f, [X2 - 0.25, 0, -1.6], { expr: f < BEAT.broke ? "nervous" : "pained", look: 0.25, tilt: br(f, 8) + (f >= BEAT.broke ? 2 * Math.sin(f * 0.6) : 0) }));
  if (s === "D") {
    out.push(mboss(f, [X2 + 0.35, 0, -1.6], { expr: f < BEAT.offer ? "smile_closed" : "grin", armR: f >= BEAT.offer ? "out" : "hip", look: -0.5 }));
    out.push(you98(f, [X2 - 0.12, 0, 0.6], { expr: f < BEAT.rights + 10 ? "neutral" : "shock", look: 0.5 }));
    if (f >= BEAT.rights - 3) out.push(fx("mr", "mr", K.folder("MOVIE RIGHTS", "#e8c45a"), [X2 + 0.05, 0.79, -0.35], 0.42 * pop(f, BEAT.rights - 3, 8), 420, 320));
  }
  if (s === "E") folders(out, f, "E");
  if (s === "F") {
    out.push(you98(f, [X2 - 0.45, 0, 0.4], { expr: f < BEAT.lot ? "shock" : "grin", armL: f >= BEAT.lot ? "raise" : undefined, look: 0.25 }));
    if (f >= BEAT.tag25 - 2) out.push(fx("t25", "t25", K.tag("$25M"), [X2 - 0.4, 0.72, 1.0], 0.32 * pop(f, BEAT.tag25 - 2, 7), 420, 260, { roll: 0.08 * Math.sin(f * 0.08) }));
    burstAt(out, "bF", f, BEAT.tag25, [X2 - 0.4, 0.6, 0.98], 0.6, "#fff3b0", 12);
  }
  if (s === "G") {
    const bs = [[K.BOSS1, -0.85, -2.0], [K.BOSS2, 0.05, -1.7], [K.BOSS3, 0.95, -2.0]];
    bs.forEach(([o, x, z], i) => out.push(person("boss" + i, o, [X3 + x, 0, z], { seed: 21 + i, blink: blinkAt(f, 21 + i), tilt: br(f, 21 + i), expr: "neutral", look: 0.5 })));
    const w = walk(f, 867, 1.1); const x = Math.max(X3 + 2.2 - w.dist, X3 + 1.1), moving = x > X3 + 1.1;
    out.push(you98(f, [x, 0, 0.7], { mode: moving ? "stroll" : "stand", phase: w.phase, armL: "hold", heldL: K.folderHeld, expr: "smile", look: -0.5, kx: "fh" }));
  }
  if (s === "H") {
    const bs = [[K.BOSS1, -0.6, -2.05], [K.BOSS2, 0.05, -1.7], [K.BOSS3, 0.68, -2.05]];
    bs.forEach(([o, x, z], i) => {
      const shake = f >= BEAT.nobody - 4 ? 4 * Math.sin((f - BEAT.nobody) * 0.45 + i) : 0;
      out.push(person("boss" + i, o, [X3 + x, 0, z], { seed: 21 + i, blink: blinkAt(f, 21 + i), tilt: br(f, 21 + i) + shake, expr: f < 960 ? "neutral" : "stern",
        armR: i === 1 && f >= BEAT.nobody ? "out" : undefined, armL: i !== 1 && f >= 960 ? "hip" : undefined, look: 0 }));
    });
  }
  if (s === "I") out.push(person("boss1", K.BOSS2, [X3 + 0.05, 0, -1.7], { seed: 22, blink: blinkAt(f, 22), tilt: br(f, 22), expr: "stern", armR: f >= BEAT.just - 2 ? "up" : "out", look: 0 }));
  if (s === "J") {
    folders(out, f, "J");
    if (f >= BEAT.pays - 12) out.push(fx("sp", "sp", K.folder("SPIDER-MAN", "#e2453c", 1), [X2, 1.25 + 0.05 * Math.sin(f * 0.08), -0.4], 0.48 * pop(f, BEAT.pays - 12, 8), 420, 320));
    if (f >= BEAT.ten - 2) out.push(fx("t10", "t10", K.tag("$10M"), [X2 + 0.1, 0.86, -0.2], 0.3 * pop(f, BEAT.ten - 2, 7), 420, 260, { roll: -0.08 }));
    burstAt(out, "bJ", f, BEAT.ten, [X2 + 0.1, 0.8, -0.18], 0.55, "#fff3b0", 12);
  }
  if (s === "K") {
    folders(out, f, "K");
    if (f >= 1318) out.push(fx("more", "more", K.folder("+ MANY MORE", "#e8c45a"), [X2 + 0.42, 0.8, -0.15], 0.36 * pop(f, 1318, 7), 420, 320));
    if (f >= BEAT.four - 2) out.push(fx("t4b", "t4b", K.tag("$4 BILLION", "#b8f08a"), [X2 + 0.55, 1.45, -0.1], 0.42 * pop(f, BEAT.four - 2, 8), 420, 260, { roll: -0.1 }));
    burstAt(out, "bK", f, BEAT.four, [X2, 0.9, -0.3], 2.2, "#fff3b0", 18);
    if (f >= BEAT.four) for (let i = 0; i < 18; i++) { const t0 = BEAT.four + i * 2; if (f < t0) continue; const t = f - t0, r1 = (i * 0.618) % 1, r2 = (i * 0.754) % 1; const y = 3.4 - t * 0.05; if (y < 0.1) continue;
      out.push(fx("$" + i, "$" + (i % 2), K.cash(i), [X2 - 1.1 + r1 * 2.2 + 0.15 * Math.sin(t * 0.2 + i), y, -0.2 + (r2 - 0.5) * 1.4], 0.2, 200, 120, { roll: 0.5 * Math.sin(t * 0.15 + i) })); }
  }
  if (s === "L") out.push(youNow(f, [0.2, 0, -0.6], { expr: "nervous", look: 0, tilt: br(f, 3) + 1.5 }));
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  if (f >= END) return [{ text: "FOLLOW FOR\nDAILY LORE", y: 300, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) }];
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 112) out.push({ text: "AVENGERS\nFOR $25M?", y: 270, size: 160, color: "#ffe066", alpha: f < 104 ? 1 : 1 - (f - 104) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.m25 && f < 260) out.push({ text: "$25 MILLION", y: 260, size: 150, color: "#b8f08a", alpha: fade(BEAT.m25, 260), scale: pp(BEAT.m25) });
  if (f >= BEAT.y98 && f < 332) out.push({ text: "1998", y: 270, size: 220, alpha: fade(BEAT.y98, 332), scale: pp(BEAT.y98) });
  if (f >= BEAT.exec + 30 && f < 407) out.push({ text: "YOU WORK AT\nSONY PICTURES", y: 260, size: 110, alpha: fade(BEAT.exec + 30, 407), scale: pp(BEAT.exec + 30) });
  if (f >= 425 && f < 484) out.push({ text: "MARVEL:\nBANKRUPT", y: 260, size: 130, color: "#ff8a6a", alpha: fade(425, 484), scale: pp(425) });
  if (f >= 545 && f < 609) out.push({ text: "NEARLY\nEVERY HERO", y: 250, size: 130, color: "#ffe066", alpha: fade(545, 609), scale: pp(545) });
  if (f >= 800 && f < 862) out.push({ text: "FOR ALL\nOF THEM", y: 250, size: 130, color: "#ffe066", alpha: fade(800, 862), scale: pp(800) });
  if (f >= BEAT.nobody && f < 1082) out.push({ text: "\"NOBODY\nCARES\"", y: 250, size: 140, alpha: fade(BEAT.nobody, 1082), scale: pp(BEAT.nobody) });
  if (f >= BEAT.just && f < 1151) out.push({ text: "JUST GET\nSPIDER-MAN", y: 250, size: 130, color: "#ffe066", alpha: fade(BEAT.just, 1151), scale: pp(BEAT.just) });
  if (f >= BEAT.ten && f < 1282) out.push({ text: "$10 MILLION\nFOR ONE", y: 250, size: 130, color: "#b8f08a", alpha: fade(BEAT.ten, 1282), scale: pp(BEAT.ten) });
  if (f >= 1293 && f < 1340) out.push({ text: "2009", y: 270, size: 220, alpha: fade(1293, 1340), scale: pp(1293) });
  if (f >= BEAT.disney && f < 1403) out.push({ text: "DISNEY BUYS\nALL OF MARVEL", y: 260, size: 110, alpha: fade(BEAT.disney, 1403), scale: pp(BEAT.disney) });
  if (f >= BEAT.four && f < END) out.push({ text: "$4 BILLION", y: 270, size: 170, color: "#b8f08a", alpha: fade(BEAT.four, END + 6), scale: pp(BEAT.four) });
  return out;
};
