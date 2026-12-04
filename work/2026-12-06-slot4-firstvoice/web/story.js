// "The First Song Ever Recorded Couldn't Be Played" — YOU video, 1266 frames (42.2 s), Jarnathan v3 voice.
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
export const FRAMES = 1266;
const W0 = 1000, L0 = 2000;
export const SHOTS = [
  { id: "A", a: 0, b: 104, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
  { id: "B", a: 105, b: 289, light: "interior", sunAt: [0, 0, -1], shadowR: 8 },
  { id: "C", a: 290, b: 374, light: "interior", sunAt: [W0, 0, -1.5], shadowR: 8 },
  { id: "D", a: 375, b: 446, light: "interior", sunAt: [W0 - 0.6, 0, -1.5], shadowR: 6 },
  { id: "E", a: 447, b: 573, light: "interior", sunAt: [W0 + 0.9, 1, -1.5], shadowR: 4 },
  { id: "F", a: 574, b: 657, light: "interior", sunAt: [W0, 0, -1.5], shadowR: 6 },
  { id: "G", a: 658, b: 797, light: "day", sunAt: [L0, 0, -2], shadowR: 8 },
  { id: "H", a: 798, b: 973, light: "day", sunAt: [L0 + 1, 0, -2], shadowR: 8 },
  { id: "I", a: 974, b: 1064, light: "day", sunAt: [L0, 0, -2], shadowR: 6 },
  { id: "J", a: 1065, b: 1167, light: "day", sunAt: [L0 + 1, 0, -2], shadowR: 8 },
  { id: "K", a: 1168, b: 1265, light: "interior", sunAt: [W0 - 0.6, 0, -1.5], shadowR: 6 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const CUTS = [289.5, 657.5, 1167.5];
export const flashAt = (f) => { let v = 0; for (const c of CUTS) { const d = f - c; if (d > -3.5 && d < 0) v = Math.max(v, (3.5 + d) / 3.5); if (d >= 0 && d < 4) v = Math.max(v, 1 - d / 4); } return v * 0.85; };
const BEAT = { top: 62, first: 113, y148: 214, heard: 250, paris: 301, y1860: 331, sing: 383, horn: 416, needle: 455, scratch: 471, sooty: 518, cant: 598, back: 626, y2008: 689, computer: 716, plays: 758, girl: 825, girlq: 865, guess: 914, fast: 1037, slow: 1065, becomes: 1110, man: 1141, inventor: 1207, you: 1253 };
const KICKS = [{ f: BEAT.y148, a: 0.6 }, { f: BEAT.cant, a: 0.5 }, { f: BEAT.girl, a: 0.5 }, { f: BEAT.fast, a: 0.6 }, { f: BEAT.man, a: 0.7 }, { f: BEAT.you, a: 0.9 }];
export const worldAt = (f) => {
  let drum = 0;
  if (f >= 375 && f < 574) drum = -(f - 375) * 0.12;
  else if (f >= 574 && f < 658) drum = -(574 - 375) * 0.12 + (f - 574) * 0.09; // you crank it backwards: nothing
  else if (f >= 1168) drum = -(f - 1168) * 0.05;
  return { drum };
};
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const YP = [W0 - 1.25, 0, -1.35]; // you in the workshop, mouth at the horn
const CAMS = {
  A: [C(0, [0.45, 1.75, 1.7], [0.05, 1.6, -1.6], 38, 2), C(104, [0.4, 1.72, 1.3], [0.05, 1.6, -1.6], 36, 0)],
  B: [C(105, [0.4, 1.72, 1.3], [0.05, 1.6, -1.6], 36, 0), C(140, [0.7, 1.9, 2.2], [0.15, 1.55, -1.6], 44, -2, ss), C(289, [0.55, 1.75, 1.0], [0.3, 1.7, -1.2], 34, -3, ss)],
  C: [C(290, [W0 + 1.8, 3.1, 3.0], [W0 - 0.6, 1.3, -1.8], 46, 0), C(374, [W0 + 0.5, 2.05, 2.1], [W0 - 0.75, 1.6, -1.5], 42, 0, ss)],
  D: [C(375, [W0 - 0.05, 1.85, 1.5], [W0 - 0.95, 1.7, -1.5], 38, 0), C(446, [W0 - 0.15, 1.82, 1.15], [W0 - 0.95, 1.72, -1.5], 35, 2, ss)],
  E: [C(447, [W0 + 1.7, 1.75, 0.0], [W0 + 0.9, 1.4, -1.55], 38, 0), C(500, [W0 + 1.55, 1.7, -0.25], [W0 + 0.92, 1.42, -1.55], 36, -2, ss), C(573, [W0 + 1.5, 1.68, -0.3], [W0 + 0.92, 1.42, -1.55], 35, -2)],
  F: [C(574, [W0 + 0.2, 1.8, 1.6], [W0 - 0.8, 1.5, -1.5], 40, 0), C(620, [W0 + 0.05, 1.8, 1.3], [W0 - 0.9, 1.6, -1.5], 37, 0, ss), C(657, [W0, 1.8, 1.2], [W0 - 0.95, 1.6, -1.5], 36, 3, ss)],
  G: [C(658, [L0 + 0.4, 2.3, 3.2], [L0 + 0.4, 1.2, -2.2], 48, 0), C(720, [L0 + 0.5, 1.8, 1.9], [L0 + 0.45, 1.3, -2.3], 42, 0, ss), C(797, [L0 + 0.6, 1.65, 0.7], [L0 + 0.6, 1.35, -2.3], 34, 0, ss)],
  H: [C(798, [L0 + 1.0, 1.7, 1.6], [L0 + 1.3, 1.6, -2.2], 40, 0), C(860, [L0 + 0.9, 1.75, 1.1], [L0 + 1.35, 1.75, -2.2], 37, -2, ss), C(973, [L0 + 0.85, 1.8, 0.8], [L0 + 1.35, 1.8, -2.2], 35, -1, ss)],
  I: [C(974, [L0 + 0.3, 1.7, 1.3], [L0 + 0.1, 1.45, -2.0], 38, 0), C(1064, [L0 + 0.25, 1.62, 0.6], [L0 + 0.1, 1.35, -2.0], 34, 3, ss)],
  J: [C(1065, [L0 + 0.7, 1.6, 1.5], [L0 + 1.3, 1.6, -2.2], 40, 0), C(1120, [L0 + 0.8, 1.75, 1.1], [L0 + 1.35, 1.85, -2.2], 38, 0, ss), C(1167, [L0 + 0.85, 1.8, 0.9], [L0 + 1.35, 1.9, -2.2], 36, 2, ss)],
  K: [C(1168, [W0 + 0.4, 2.1, 1.8], [W0 - 0.9, 1.6, -1.5], 42, 0), C(1240, [W0 - 0.5, 1.95, 1.2], [W0 - 1.2, 1.9, -1.4], 38, -2, ss), C(1265, [W0 - 0.7, 1.95, 0.75], [W0 - 1.22, 1.95, -1.4], 35, -5, easeOut)],
};
export const camAt = (f) => { const s = shotAt(f); return camFromKeys(CAMS[s.id], f, { kicks: KICKS.filter((k) => k.f >= s.a && k.f <= s.b) }); };
const DOF = { A: [[0, 2.9, 10]], B: [[105, 2.9, 10], [140, 3.4, 6], [250, 2.3, 10]], C: [[290, 4.0, 4]], D: [[375, 2.0, 11]], E: [[447, 1.3, 12]], F: [[574, 2.6, 9]],
  G: [[658, 4.0, 4], [720, 3.5, 8]], H: [[798, 3.9, 9]], I: [[974, 3.2, 10], [1064, 2.6, 12]], J: [[1065, 3.8, 9]], K: [[1168, 3.0, 6], [1240, 1.75, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)]; const t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: 0, blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts) + (opt.kx ?? ""), pos, h: opt.h ?? 2.25, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, roll: opt.roll, shadow: opt.shadow,
    draw: K.person(o, { ...opts, heldR: opt.heldR, heldL: opt.heldL, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, ...extra });
const br = (f, s) => idle(f, s).tilt;
const singing = (f) => (Math.floor(f / 7) % 3 === 2 ? "relief_open" : "whistle");
const BEARD = K.beard(), GT = K.pigtails();
const you60 = (f, opt = {}) => person("you60", K.YOU1860, opt.pos ?? YP, { seed: 4, blink: blinkAt(f, 4), tilt: br(f, 4), after: BEARD, kx: "beard", ...opt });
const youNow = (f, opt = {}) => person("youN", K.YOU_NOW, [0.05, 0, -1.6], { seed: 3, blink: blinkAt(f, 3), tilt: br(f, 3), armR: "hold", heldR: K.phoneHeld(), ...opt });
const pop = (f, t0, d = 7) => ramp(f, t0, t0 + d, back);
const notes = (out, f, a, b, from, to, n = 5, pre = "n") => {
  for (let i = 0; i < n; i++) {
    const t0 = a + i * ((b - a) / n), t = clamp((f - t0) / 28);
    if (f < t0 || t >= 1) continue;
    const p = [lerp(from[0], to[0], t), lerp(from[1], to[1], t) + 0.12 * Math.sin(t * 6 + i), lerp(from[2], to[2], t)];
    out.push(fx(pre + i, "nt" + (i % 2), K.note(i, ["#ffe066", "#ff9ad0", "#9fe8ff"][i % 3]), p, 0.26 * (t < 0.2 ? back(t / 0.2) : 1 - Math.max(0, t - 0.8) / 0.2), 220, 240, { roll: 0.2 * Math.sin(f * 0.2 + i) }));
  }
};

export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A" || s === "B") {
    out.push(youNow(f, { expr: f < BEAT.top ? "smile" : f < 120 ? "grin" : f < BEAT.y148 ? "neutral" : "shock", look: f > 120 && f < BEAT.y148 ? 0.5 : 0 }));
    const tp = pop(f, BEAT.top - 3);
    if (f >= BEAT.top - 3 && f < 150) out.push(fx("top", "top", K.topSong(), [0.5, 1.2 + 0.03 * Math.sin(f * 0.1), -1.15], 0.62 * tp * (f > 135 ? 1 - (f - 135) / 15 : 1), 420, 620, { roll: -0.08 }));
    if (s === "B" && f >= BEAT.first - 2) {
      const t = ramp(f, BEAT.first - 2, BEAT.first + 26, easeOut);
      out.push(fx("soot", "sootB", K.soot(1, 2), [lerp(1.4, 0.55, t), 1.55 + 0.04 * Math.sin(f * 0.08), lerp(-0.4, -1.1, t)], 0.55, 700, 420, { roll: lerp(0.5, -0.06, t) + 0.03 * Math.sin(f * 0.07), shadow: true }));
    }
  }
  if (s === "C" || s === "D" || s === "F" || s === "K") {
    let opt = {};
    if (s === "C") opt = { expr: "smile", look: 0.5, armR: f > 340 ? "out" : undefined };
    if (s === "D") opt = { expr: f >= BEAT.sing - 2 ? singing(f) : "smile", look: 0.75, armL: "raise", headTilt: 4 };
    if (s === "F") { const lean = f >= 590 && f < 640; opt = { expr: f < BEAT.cant ? "neutral" : f < BEAT.back ? "nervous" : "dazed", look: 0.75, armR: "out", armL: f >= BEAT.back ? "hip" : undefined, headTilt: lean ? 10 : 0 }; }
    if (s === "K") opt = f < BEAT.inventor - 4 ? { expr: singing(f), look: 0.75, armL: "raise", headTilt: 4 } : f < BEAT.you - 3 ? { expr: "smile", look: 0.5 } : { expr: "grin", look: 0, armR: "up" };
    out.push(you60(f, opt));
    if (s === "D") notes(out, f, BEAT.sing - 2, 446, [W0 - 1.05, 1.9, -1.2], [W0 - 0.35, 1.72, -1.5], 5);
    if (s === "K" && f < BEAT.inventor) notes(out, f, 1168, BEAT.inventor - 10, [W0 - 1.05, 1.9, -1.2], [W0 - 0.35, 1.72, -1.5], 3, "k");
    if (s === "F") for (let i = 0; i < 2; i++) { const pt = pop(f, BEAT.cant + i * 8); if (f >= BEAT.cant + i * 8) out.push(fx("q" + i, "q", K.qmark(), [W0 - 0.9 + i * 0.55, 2.5 + i * 0.12, -1.6], 0.42 * pt, 260, 360, { roll: (i - 0.5) * 0.4 })); }
    if (false) out.push(fx("tagC", "tag", K.youTag(), [YP[0], 2.45 + 0.05 * Math.sin(f * 0.2), YP[2]], 0.45 * pop(f, 300), 300, 260));
    if (s === "K" && f >= BEAT.you - 3) {
      if (false) out.push(fx("tagK", "tag", K.youTag(), [YP[0], 2.42 + 0.03 * Math.sin(f * 0.25), YP[2]], 0.34 * pop(f, BEAT.you - 3, 5), 300, 260));
      const t = clamp((f - BEAT.you + 3) / 12); if (t < 1) out.push(fx("bK", "b" + q(t, 0.1), K.burst(t, "#ffe066"), [YP[0], 1.85, YP[2] - 0.15], 1.0, 600, 600));
    }
  }
  if (s === "E") { // the needle draws your voice on the soot
    const prog = clamp((f - BEAT.scratch + 10) / 90);
    if (false) out.push(fx("sootE", "s" + q(prog, 0.02), K.soot(prog, 1), [W0 + 0.95, 1.62 + 0.02 * Math.sin(f * 0.1), -1.2], 0.42 * pop(f, 452), 700, 420, { rotY: 0.35, shadow: true }));
    notes(out, f, 447, 520, [W0 + 0.3, 1.75, -1.55], [W0 + 0.85, 1.5, -1.55], 3, "e");
  }
  if (s === "G" || s === "I") {
    const sciExpr = s === "G" ? (f < BEAT.plays ? "neutral" : "smile") : f < BEAT.fast - 4 ? "nervous" : "shock";
    out.push(person("sci", K.SCIENTIST, [L0 - 0.3, 0, -1.45], { seed: 7, blink: blinkAt(f, 7), tilt: br(f, 7), expr: sciExpr, look: 0.5, armR: s === "I" ? "out" : "hold", armL: s === "G" && f > BEAT.computer ? "out" : undefined }));
    out.push(person("sci2", K.SCI2, [L0 + 1.3, 0, -1.35], { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), expr: s === "I" && f >= BEAT.fast - 4 ? "shock" : "neutral", look: -0.5 }));
    const mt = s === "G" ? clamp((f - BEAT.computer) / 50) : 1;
    out.push(fx("mon", "m" + q(mt, 0.04), K.monitor(mt), [L0 + 0.6, 0.94, -2.4], 0.78, 640, 460, { rotY: 0, shadow: true }));
    if (s === "I") {
      const v = f < 1000 ? 1 : 1;
      out.push(fx("dial", "d" + q(v, 0.02), K.dial(v), [L0 + 0.1, 0.94, -2.0], 0.55 * pop(f, 976), 420, 420, { rotY: 0, shadow: true }));
      if (f >= BEAT.fast - 2) out.push(fx("bI", "b" + q(clamp((f - BEAT.fast + 2) / 12), 0.1), K.burst(clamp((f - BEAT.fast + 2) / 12), "#ff6a5a"), [L0 + 0.1, 1.15, -2.05], 0.7, 600, 600));
    }
  }
  if (s === "H" || s === "J") {
    const pulse = 0.5 + 0.5 * Math.sin(f * 0.9);
    out.push(fx("spk", "sp" + q(pulse, 0.25), K.speaker(pulse), [L0 + 1.35, 0.94, -2.4], 0.7, 360, 460, { rotY: 0, shadow: true }));
    out.push(fx("glow", "glow", K.glow(), [L0 + 1.35, 1.25, -2.45], 1.5 * pop(f, 798, 10), 600, 600));
    const gp = [L0 + 1.35, 1.45 + 0.03 * Math.sin(f * 0.15), -2.35];
    if (s === "H") {
      const gh = 1.2 * pop(f, 800, 12);
      out.push(person("ghost", K.GIRL, gp, { seed: 11, h: gh, blob: false, shadow: false, expr: singing(f), blink: 0, tilt: 3 * Math.sin(f * 0.3), after: GT, kx: "pt" }));
      notes(out, f, 805, 960, [gp[0], 2.4, gp[2]], [gp[0] + 0.4, 3.0, gp[2] + 0.4], 6, "h");
      if (f >= BEAT.girlq) out.push(fx("qh", "q", K.qmark("#ffffff"), [gp[0] - 0.55, 2.45, gp[2] + 0.2], 0.4 * pop(f, BEAT.girlq), 260, 360, { roll: -0.2 }));
    } else {
      const sq = ramp(f, BEAT.becomes - 6, BEAT.becomes + 6, ss), grow = ramp(f, BEAT.becomes + 6, BEAT.man, back);
      const man = f >= BEAT.becomes;
      const h = man ? lerp(0.6, 1.75, grow) : lerp(1.2, 0.6, sq);
      if (man) out.push(person("ghostM", K.GHOSTMAN, [gp[0], 1.3, gp[2]], { seed: 4, h, blob: false, shadow: false, expr: f < BEAT.man + 8 ? "whistle" : singing(f), blink: 0, after: K.beard("#cfeeff"), kx: "beard", tilt: 2 * Math.sin(f * 0.2) }));
      else out.push(person("ghost", K.GIRL, gp, { seed: 11, h, blob: false, shadow: false, expr: f < 1090 ? singing(f) : "dazed", blink: 0, after: GT, kx: "pt" }));
      // slowing notes drift lazily
      notes(out, f, 1068, 1160, [gp[0], 2.2, gp[2]], [gp[0] - 0.4, 2.7, gp[2] + 0.4], 3, "j");
      const v = 1 - ramp(f, BEAT.slow, 1092, ss);
      out.push(fx("dialJ", "d" + q(v, 0.02), K.dial(v), [L0 + 0.35, 0.94, -2.1], 0.5, 420, 420, { rotY: 0, shadow: true }));
      out.push(person("sci2", K.SCI2, [L0 + 2.1, 0, -1.3], { seed: 9, blink: blinkAt(f, 9), tilt: br(f, 9), expr: f < BEAT.man ? "nervous" : "shock", look: -0.5 }));
    }
  }
  return out;
};
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a) / 6, (b - f) / 6), popS = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  if (f < 100) out.push({ text: "YOUR\nTOP SONG", y: 250, size: 150, alpha: f < 92 ? 1 : 1 - (f - 92) / 8, scale: 1 + 0.06 * Math.max(0, 1 - f / 8) });
  if (f >= BEAT.first + 4 && f < 205) out.push({ text: "FIRST SONG\nEVER RECORDED", y: 250, size: 104, alpha: fade(BEAT.first + 4, 205), scale: popS(BEAT.first + 4) });
  if (f >= BEAT.y148 && f < 287) out.push({ text: "148 YEARS", y: 240, size: 150, color: "#ffe066", alpha: fade(BEAT.y148, 287), scale: popS(BEAT.y148) });
  if (f >= BEAT.y148 + 8 && f < 287) out.push({ text: "until anyone heard it", y: 360, size: 60, alpha: fade(BEAT.y148 + 8, 287) });
  if (f >= BEAT.paris && f < 372) out.push({ text: f < BEAT.y1860 - 2 ? "PARIS" : "PARIS 1860", y: 230, size: 130, color: "#ffe066", alpha: fade(BEAT.paris, 372), scale: popS(f < BEAT.y1860 - 2 ? BEAT.paris : BEAT.y1860 - 2) });
  if (f >= BEAT.sooty - 4 && f < 571) out.push({ text: "SOOTY PAPER", y: 240, size: 112, alpha: fade(BEAT.sooty - 4, 571), scale: popS(BEAT.sooty - 4) });
  if (f >= BEAT.cant && f < 655) out.push({ text: "NO PLAYBACK", y: 240, size: 124, color: "#ff6a5a", alpha: fade(BEAT.cant, 655), scale: popS(BEAT.cant) });
  if (f >= BEAT.y2008 - 4 && f < 795) out.push({ text: "2008", y: 220, size: 190, color: "#ffe066", alpha: fade(BEAT.y2008 - 4, 795), scale: popS(BEAT.y2008 - 4) });
  if (f >= BEAT.plays && f < 795) out.push({ text: "IT PLAYS!", y: 400, size: 90, alpha: fade(BEAT.plays, 795), scale: popS(BEAT.plays) });
  if (f >= BEAT.girl - 2 && f < 862) out.push({ text: "A GIRL?", y: 240, size: 150, alpha: fade(BEAT.girl - 2, 862), scale: popS(BEAT.girl - 2) });
  if (f >= BEAT.girlq && f < 971) { out.push({ text: "GIRL OR NOT?", y: 230, size: 128, color: "#ffe066", alpha: fade(BEAT.girlq, 971), scale: popS(BEAT.girlq) }); }
  if (f >= BEAT.guess - 2 && f < 971) out.push({ text: "guess in the comments", y: 345, size: 62, alpha: fade(BEAT.guess - 2, 971) });
  if (f >= BEAT.fast - 2 && f < 1062) out.push({ text: "TOO FAST!", y: 240, size: 150, color: "#ff6a5a", alpha: fade(BEAT.fast - 2, 1062), scale: popS(BEAT.fast - 2) });
  if (f >= BEAT.slow && f < 1105) out.push({ text: "SLOW IT DOWN", y: 240, size: 112, alpha: fade(BEAT.slow, 1105), scale: popS(BEAT.slow) });
  if (f >= BEAT.man && f < 1165) out.push({ text: "A MAN!", y: 240, size: 160, color: "#ffe066", alpha: fade(BEAT.man, 1165), scale: popS(BEAT.man) });
  if (f >= BEAT.inventor && f < BEAT.you - 2) { out.push({ text: "THE INVENTOR", y: 230, size: 112, alpha: fade(BEAT.inventor, BEAT.you - 2), scale: popS(BEAT.inventor) }); out.push({ text: "almost certainly", y: 340, size: 58, alpha: fade(BEAT.inventor, BEAT.you - 2) }); }
  if (f >= BEAT.you - 2) out.push({ text: "YOU.", y: 250, size: 210, color: "#ffe066", alpha: 1, scale: popS(BEAT.you - 2) });
  return out;
};
