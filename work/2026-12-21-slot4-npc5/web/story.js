// NPC (Part 5) — 1396 frames (46.5 s), Jarnathan v3 voice. Series episode (fiction, bible in series.md).
import { camFromKeys, ss, easeOut, easeIn, back, ramp, clamp, lerp, idle, blinkAt, q } from "/engine3d/motion.js";
import * as K from "./props.js";
import { R0, RX, BX } from "./world.js";
export const FRAMES = 1396;
const S = (id, a, b, light = "day", set = "v", sunAt = [0, 0, 1], shadowR = 13) => ({ id, a, b, light, set, sunAt, shadowR });
const RM = [RX + 0.8, 0, -1.6];
export const SHOTS = [S("A", 0, 140, "candle", "r", RM, 6), S("B", 141, 270, "day", "v", [-0.6, 0, 3.6], 8), S("C", 271, 415, "day", "v", [0, 0, 3], 10),
  S("D", 416, 536, "day", "b", [BX, 1, 0], 6), S("D2", 537, 575, "npcdusk", "v", [0, 0, 3], 10), S("E1", 576, 614, "candle", "r", RM, 6), S("E2", 615, 627, "candle", "r", RM, 6),
  S("E3", 628, 664, "candle", "r", RM, 6), S("F", 665, 730, "npcdusk", "v", [0, 0, 0.5], 16), S("G", 731, 862, "npcdusk", "v", [0, 0, 1], 14), S("H", 863, 945, "npcdusk", "v", [1.6, 0, 3.6], 8),
  S("I", 946, 1060, "npcdusk", "v", [0, 0, 3], 10), S("J", 1061, 1200, "npcdusk", "v", [-0.3, 0, 3.2], 10), S("K", 1201, 1330, "npcdusk", "v", [0, 0, 3], 10), S("L", 1331, 1395, "npcdusk", "v", [-0.5, 0, 3.6], 8)];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const fl = (f, c, k = 0.9) => { const d = f - c; if (d > -3 && d < 0) return k * (3 + d) / 3; if (d >= 0 && d < 5) return k * (1 - d / 5); return 0; };
export const flashAt = (f) => Math.max(fl(f, 140.5, 0.5), fl(f, 415.5, 0.3), fl(f, 536.5, 0.7), fl(f, 575.5, 0.4), fl(f, 664.5, 0.4), fl(f, 1340, 0.35));
const KICKS = [{ f: 537, a: 0.35 }, { f: 798, a: 0.3 }, { f: 1340, a: 0.35 }];
const press = (f) => { if (f < 430 || f > 530) return 0; const t = (f - 430) % 14; return t < 4 ? t / 4 : Math.max(0, 1 - (t - 4) / 5); };
export const worldAt = (f) => ({ paper: 1, paperR: 0, strip: 1, tile: false, world: 0, tileGone: () => 0, rain: 0, press: press(f) });
const ring = (th, r = R0) => [r * Math.sin(th), 0.03, r * Math.cos(th)];
const C = (f, pos, look, fov, roll = 0, ease, via) => ({ f, pos, look, fov, roll, ease, via });
const U = [0, 0.03, R0], PL2 = [-0.5, 0.03, 3.55], PIPP = [1.6, 0.03, 3.6];
const SEAT = [RX + 1.6, 0.5, -1.75], BEDS = [RX - 0.9, 0.52, -1.45];
const r3 = (x, y, z) => [RX + x, y, z];
const CAMS = {
  A: [C(0, r3(0.55, 1.75, 1.3), r3(1.6, 1.25, -2.5), 42, 2), C(84, r3(0.75, 1.7, 0.9), r3(1.6, 1.25, -2.5), 41, 0, ss), C(92, r3(0.9, 1.55, 0.35), r3(1.55, 1.5, -1.75), 40, 0, easeOut), C(140, r3(0.95, 1.55, 0.15), r3(1.55, 1.52, -1.75), 39, -3, ss)],
  B: [C(141, [-0.58, 1.8, 6.5], [-0.5, 1.88, 3.55], 38, 0), C(270, [-0.56, 1.9, 6.1], [-0.5, 1.95, 3.55], 38, 2, ss)],
  C: [C(271, [-1.05, 1.75, 6.5], [-0.3, 1.5, 3.1], 40, 0), C(415, [-0.95, 1.72, 6.0], [-0.3, 1.5, 3.1], 40, 1, ss)],
  D: [C(416, [BX + 0.35, 1.75, 5.5], [BX + 0.02, 1.45, 0], 40, 0), C(470, [BX + 0.2, 1.5, 4.6], [BX + 0.04, 1.4, 0], 40, 2, ss), C(536, [BX + 0.12, 1.45, 4.2], [BX + 0.06, 1.35, 0], 40, -3, ss)],
  D2: [C(537, [0.6, 1.8, 7.2], [0, 1.3, 2.7], 40, 3), C(575, [0.5, 1.75, 6.6], [0, 1.3, 2.7], 40, 0, easeOut)],
  E1: [C(576, r3(-0.4, 1.4, 1.6), r3(-0.9, 1.3, -1.6), 40, 0), C(614, r3(-0.45, 1.4, 1.35), r3(-0.9, 1.32, -1.6), 40, 2, ss)],
  E2: [C(615, r3(1.15, 1.45, -1.75), r3(1.0, 0.83, -2.45), 40, 0), C(627, r3(1.13, 1.4, -1.85), r3(1.0, 0.83, -2.45), 40, -2, ss)],
  E3: [C(628, r3(1.25, 1.6, 0.45), r3(1.58, 1.62, -1.75), 38, 0), C(664, r3(1.3, 1.62, 0.2), r3(1.58, 1.64, -1.75), 38, 3, ss)],
  F: [C(665, [0.2, 2.2, 6.8], [0, 1.1, 2.2], 42, 0), C(730, [0.3, 7.5, 13.0], [-0.2, 0.6, 0.6], 46, 0, ss)],
  G: [C(731, [0.5, 0.7, 7.6], [0, 4.2, -4], 52, 0), C(862, [0.4, 0.75, 7.0], [0, 4.6, -4], 52, -2, ss)],
  H: [C(863, [1.85, 1.5, 5.6], [1.6, 1.48, 3.6], 40, 0), C(945, [1.8, 1.5, 5.2], [1.6, 1.5, 3.6], 40, -2, ss)],
  I: [C(946, [0.12, 1.55, 4.75], [0, 1.5, 2.7], 39, 0), C(1060, [0.05, 1.55, 4.25], [0, 1.52, 2.7], 38, 2, ss)],
  J: [C(1061, [0.35, 1.75, 1.2], [-0.4, 1.6, 3.6], 42, 0), C(1200, [0.3, 1.72, 1.55], [-0.4, 1.62, 3.6], 41, -1, ss)],
  K: [C(1201, [0.1, 1.95, 6.6], [0, 1.45, 2.7], 40, 0), C(1330, [0.05, 1.9, 6.0], [0, 1.45, 2.7], 39, -2, ss)],
  L: [C(1331, [-0.58, 1.8, 6.4], [-0.5, 1.88, 3.55], 38, 0), C(1395, [-0.55, 1.9, 5.85], [-0.5, 1.95, 3.55], 38, 4, ss)],
};
export const camAt = (f) => { const s = shotAt(f), kicks = KICKS.filter((k) => k.f >= s.a && k.f <= s.b); return camFromKeys(CAMS[s.id], f, { kicks }); };
const DOF = { A: [[0, 3.0, 8], [92, 2.0, 11]], B: [[141, 2.95, 12]], C: [[271, 3.3, 8]], D2: [[537, 4.6, 6]], E1: [[576, 3.2, 9]], E2: [[615, 0.9, 12]], E3: [[628, 1.95, 12]], H: [[863, 2.0, 11]], I: [[946, 2.0, 11]], J: [[1061, 3.0, 9]], K: [[1201, 3.8, 8]], L: [[1331, 2.8, 12]] };
export const dofAt = (f) => { const k = DOF[shotAt(f).id] || [[0, 0, 0]]; let i = 0; while (i < k.length - 1 && f >= k[i + 1][0]) i++; const A = k[i], B = k[Math.min(i + 1, k.length - 1)], t = B === A ? 0 : ss((f - A[0]) / (B[0] - A[0])); return { focus: lerp(A[1], B[1], t), cInf: lerp(A[2], B[2], t) }; };

const person = (id, o, pos, opt = {}) => {
  const opts = { expr: opt.expr ?? "neutral", mode: opt.mode ?? "stand", phase: q(opt.phase ?? 0, 0.05), blink: opt.blink ?? 0, facing: opt.facing ?? 0, seed: opt.seed ?? 1,
    tilt: q(opt.tilt ?? 0, 0.5), headTilt: q(opt.headTilt ?? 0, 0.5), look: q(opt.look ?? 0, 0.25), armL: opt.armL, armR: opt.armR, blush: q(opt.blush ?? 0, 0.1) };
  return { id, key: id + JSON.stringify(opts), pos, h: opt.h ?? 2.05, k: opt.k ?? 1.2, tint: opt.tint, blob: opt.blob, ground: opt.ground ?? 0.06, roll: opt.roll, draw: K.person(o, { ...opts, after: opt.after }) };
};
const fx = (id, key, draw, pos, h, cw, ch, extra = {}) => ({ id, key, draw, pos, h, cw, ch, k: 1, blob: false, shadow: false, base: 0, ...extra });
const br = (f, s) => idle(f, s).tilt;
const you = (f, pos, o = {}) => person(o.after ? "yb" : "you", o.after ? K.YOU_BACK : K.YOU, pos, { seed: 3, blink: o.after ? 0 : blinkAt(f, 3), tilt: br(f, 3), ...o });
// the swapped player in your room: looks exactly like you (your face)
const him = (f, pos, o = {}) => person(o.after ? "hb" : "him", o.after ? K.YOU_BACK : K.YOU, pos, { seed: 9, blink: o.after ? 0 : blinkAt(f, 9), tilt: br(f, 9), ...o });
const player = (f, pos, o = {}) => person("pl", K.PLAYER, pos, { seed: 6, blink: blinkAt(f, 6), tilt: br(f, 6), ...o });
const tagAt = (out, id, text, pos, f, s = 1, pop = 1) => out.push(fx("tag" + id, text, K.tag(text), [pos[0], pos[1] + 2.06 + 0.025 * Math.sin(f * 0.1), pos[2]], 0.25 * s * pop, 640, 150, { k: 1.3 }));
const arrowAt = (out, f, pos) => out.push(fx("arr", "arr", K.arrow(), [pos[0], pos[1] + 2.12 + 0.07 * Math.sin(f * 0.22), pos[2]], 0.42, 200, 220));
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => "#" + hx(a).map((v, i) => Math.round(lerp(v, hx(b)[i], t)).toString(16).padStart(2, "0")).join("");
const pipGrey = (t) => ({ ...K.PIP, jacket: mix("#f97316", "#9a9aa2", t), buttons: mix("#ad510f", "#6a6a72", t), pants: mix("#5a4636", "#6a6a70", t), skin: mix("#c98e62", "#b4b0ac", t * 0.7) });
const pip = (f, pos, g, o = {}) => person("pip" + q(g, 0.1).toFixed(1), pipGrey(q(g, 0.1)), pos, { seed: 14, blink: blinkAt(f, 14), tilt: br(f, 14), ...o });
const bob = (f, a = 0.09) => a * Math.abs(Math.sin(f * 0.42));
const grey = (f) => f < 870 ? 0 : clamp((f - 870) / 60) * 0.7 + (f > 940 ? clamp((f - 940) / 400) * 0.25 : 0);
export const actorsAt = (f) => {
  const s = shotAt(f).id, out = [];
  if (s === "A") { if (f < 88) out.push(him(f, SEAT, { mode: "sit", h: 2.1, blob: false, after: K.youBehind, armR: "hold", armL: "hold" }));
    else out.push(him(f, SEAT, { mode: "sit", h: 2.1, blob: false, expr: f < 100 ? "neutral" : "grin", look: 0.15, headTilt: -4, armR: "hold" })); }
  if (s === "B" || s === "L") { out.push(player(f, PL2, { expr: s === "L" ? (f < 1350 ? "neutral" : "nervous") : "smile", look: 0, headTilt: 2 * Math.sin(f * 0.05), blink: s === "B" && f > 230 ? 0 : blinkAt(f, 6), armR: s === "L" ? "raise" : undefined }));
    const pop = s === "B" ? Math.max(0.3, back(clamp((f - 218) / 7), 2.6)) : 1; tagAt(out, "P", s === "B" && f < 218 ? "????" : "@YOU", PL2, f, 0.8, pop); }
  if (s === "C") { out.push(player(f, PL2, { expr: f < 323 ? "neutral" : "nervous", look: 0.4, armL: "hold", armR: "hold", headTilt: -3 })); tagAt(out, "P", "@YOU", PL2, f, 0.8);
    out.push(you(f, [0.2, 0.03, 4.9], { after: K.youBehind })); }
  if (s === "D") { const t = (f - 430) % 14, pr = press(f), on = f >= 426 && f <= 532;
    if (on) out.push(fx("ptr", "ptr", K.pointer(), [BX + 0.5 + 0.372 * 1.15, 1.17 - 0.786 * 1.15 + 0.02 * pr, 0.75 - 0.3 * pr], 1.15, 700, 700, { rotY: 0, k: 1.4 })); }
  if (s === "D2") { const pop = Math.max(0.05, back(clamp((f - 539) / 8), 2.4)); out.push(you(f, U, { expr: f < 552 ? "shock" : "dazed", look: -0.3, h: 2.05 * pop })); tagAt(out, "Y", "VILLAGER 7", U, f, 1, pop);
    if (f < 556) for (let i = 0; i < 4; i++) { const u = clamp((f - 537) / 18), an = i * 1.57 + 0.4; out.push(fx("sw" + i, "sw" + q(u, 0.1), K.puff(q(u, 0.1)), [0.8 * u * Math.cos(an), 1.1 + 0.6 * u * Math.sin(an), U[2] + 0.2], 0.4 + 0.3 * u, 300, 300)); } }
  if (s === "E1") out.push(him(f, BEDS, { mode: "sit", h: 2.1, blob: false, expr: "grin", armL: "up", armR: "up", look: 0.3, headTilt: 5 }));
  if (s === "E2") out.push(him(f, SEAT, { mode: "sit", h: 2.1, blob: false, after: K.youBehind }));
  if (s === "E3") out.push(him(f, SEAT, { mode: "sit", h: 2.1, blob: false, expr: f < 640 ? "smile" : "grin", look: 0.2, headTilt: 4, armR: "hold" }));
  if (s === "F") { const th = -0.2 + 0.006 * (f - 665), p = ring(th); out.push(you(f, [p[0], 0.04 + bob(f, 0.04), p[2]], { mode: "stroll", phase: (f * 0.06) % 1, expr: "pained", look: 0.3 })); tagAt(out, "Y", "VILLAGER 7", p, f, 1.4); }
  if (s === "G") { out.push(you(f, [0.6, 0.03, 4.2], { after: f < 790 ? K.youBehind : undefined, expr: "shock", look: -0.4, blink: 0 })); }
  if (s === "H") { const g = grey(f), jit = g > 0.3 && f % 9 < 2; out.push(pip(f, [PIPP[0] + (jit ? 0.02 : 0), PIPP[1], PIPP[2]], g, { expr: f < 880 ? "neutral" : f < 915 ? "shock" : "nervous", armL: f < 905 ? "hold" : "face", armR: "hold", look: -0.5 }));
    out.push(fx("loaf", "loaf", K.loaf(), [PIPP[0] + 0.02, 0.98, PIPP[2] + 0.12], 0.28, 300, 200)); }
  if (s === "I") { out.push(you(f, U, { expr: f < 996 ? "stern" : "nervous", look: -0.3 + 0.2 * Math.sin(f * 0.05), headTilt: 3 })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9); }
  if (s === "J") { out.push(player(f, PL2, { expr: f < 1145 ? "nervous" : "stern", look: 0.6 })); tagAt(out, "P", "@YOU", PL2, f, 0.8);
    out.push(you(f, [0.75, 0.03, 2.1], { after: K.youBehind })); }
  if (s === "K") { out.push(you(f, U, { expr: f < 1291 ? "nervous" : "shock", look: -0.2, headTilt: -2, blink: f > 1291 ? 0 : blinkAt(f, 3) })); tagAt(out, "Y", "VILLAGER 7", U, f, 0.9);
    out.push(pip(f, [PIPP[0] - 0.1, 0.03, PIPP[2] - 1.6], 0.85, { expr: "nervous", look: -0.6, armL: "hold", armR: "hold" })); }
  return out;
};
const END = FRAMES - 45;
export const hudAt = (f) => {
  const out = [], fade = (a, b) => Math.min(1, (f - a + 1) / 5, (b - f) / 6), pp = (a) => 1 + 0.18 * Math.max(0, 1 - (f - a) / 5);
  const put = (a, b, text, o = {}) => { if (f >= a && f < b && f < END) out.push({ text, y: 270, size: 150, color: "#ffe066", alpha: fade(a, b), scale: pp(a), ...o }); };
  if (f < 62) out.push({ text: "WHO'S IN\nYOUR ROOM?", y: 290, size: 140, color: "#ffe066", alpha: f < 57 ? 1 : (62 - f) / 5 });
  put(92, 140, "YOUR FACE.", { size: 150 });
  put(143, 205, "LAST TIME...", { size: 120, y: 230, color: "#ffffff" });
  const typ = (a, b, t0, name, text, spd = 0.7) => { if (f >= a && f < b) { const n = f < t0 ? 0 : Math.floor((f - t0) * spd) + 1; out.push({ draw: K.dlg({ name, text, n, caret: n < text.length && f % 20 < 12, night: true, skip: false, s: f > b - 5 ? Math.max(0.1, (b - f) / 5) : Math.max(0.1, back(clamp((f - a + 2) / 7), 2.2)) }) }); } };
  typ(280, 415, 323, "@YOU", "sorry. i was\nvillager 7 before you", 0.75);
  if (f >= 418 && f < 536) out.push({ text: "SKIP. SKIP.\nSKIP.", y: 290, size: 140, color: "#ffe066", alpha: fade(418, 536), scale: 1 + 0.08 * press(f) });
  put(540, 575, "SWAPPED.", { size: 175 });
  put(668, 730, "YOU GOT\nTHE WELL.", { size: 140, y: 290 });
  if (f >= 760 && f < END && f < 862) { const sec = 600 - Math.max(0, Math.floor((f - 798) / 30)), mm = Math.floor(sec / 60), ss2 = String(sec % 60).padStart(2, "0"), pop = Math.max(0.2, back(clamp((f - 758) / 8), 2.4));
    out.push({ text: "UPDATE IN\n" + mm + ":" + ss2, y: 310, size: 150, color: "#ff5a5a", box: "rgba(20,12,30,0.8)", alpha: 1, scale: pop * (f >= 798 && f < 803 ? 1.12 : 1) }); }
  put(880, 945, "PIP?!", { size: 170 });
  put(950, 996, "FORGIVE HIM?", { size: 140 });
  put(996, 1060, "YES OR NO", { size: 140, color: "#b8f08a", box: "rgba(20,12,30,0.75)" });
  typ(1066, 1200, 1066, "@YOU", f < 1140 ? "..." : "there's one\nway back.", f < 1140 ? 0.1 : 0.7);
  if (f >= 1201 && f < 1330) { const L = [["PIP", "Hello, traveller!"], ["VILLAGER 7", "Nice weather today."], ["PIP", "Listen to the end..."]];
    L.forEach(([name, text], i) => { const a = 1207 + i * 26; if (f >= a) out.push({ draw: K.dlg({ name, text, s: 0.62 * Math.max(0.1, back(clamp((f - a) / 7), 2.2)) * (f > 1325 ? (1330 - f) / 5 : 1), y: 1290 + i * 200, night: i % 2 === 0 }) }); }); }
  put(1206, 1290, "NO SKIPPING", { size: 140 });
  put(1293, END, "PART 6\nTOMORROW", { size: 150, y: 290 });
  if (f >= END) out.push({ text: "FOLLOW FOR\nDAILY LORE", y: 290, size: 140, color: "#ffe066", box: "rgba(20,12,30,0.82)", alpha: Math.min(1, (f - END + 1) / 5), scale: 1 + 0.12 * Math.max(0, 1 - (f - END) / 6) });
  return out;
};
