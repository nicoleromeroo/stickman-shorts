// Santa's reindeer myth-flip props: YOU card (red Christmas jumper), a Christmas card in the hand, side-view cartoon
// reindeer painter (boy / girl / calf, antler size, tired, proud, falling antler), the flying sleigh team, flakes, leaves,
// sparkle, sweat drop, bow. Own generic designs only (no red-nosed character, no logos, no Santa drawn).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#c8343a", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#f4f1ea" }); // red Christmas jumper

/** a folded Christmas card held up in the hand: a tiny team of antlered reindeer flying past a moon */
export const xmasCard = (bows = 0) => (p, hx, hy) => {
  const x0 = hx - 70, y0 = hy - 120, w = 140, h = 100;
  p.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], "#1f3a6e", 5);
  p.ell(x0 + 112, y0 + 26, 14, 14, "#fff6c8", 0);
  for (let i = 0; i < 6; i++) p.dot(x0 + 12 + i * 21, y0 + 14 + (i * 37) % 30, 2, "#ffffff");
  for (let i = 0; i < 3; i++) { // little reindeer silhouettes
    const cx = x0 + 28 + i * 30, cy = y0 + 62 - i * 6;
    p.ell(cx, cy, 11, 6, "#8a5a34", 0); p.ell(cx + 11, cy - 6, 5, 4, "#8a5a34", 0);
    p.stroke([[cx + 10, cy - 9], [cx + 7, cy - 18], [cx + 3, cy - 21]], 2, "#e8d0a0"); p.stroke([[cx + 8, cy - 15], [cx + 13, cy - 19]], 2, "#e8d0a0");
    for (const lx of [-7, -3, 4, 8]) p.stroke([[cx + lx, cy + 4], [cx + lx + 2, cy + 11]], 2, "#8a5a34");
    if (bows > 0) p.ell(cx + 14, cy - 15, 4 * bows, 3 * bows, "#ff6aa8", 0);
  }
  p.poly([[x0 + 80, y0 + 52], [x0 + 128, y0 + 44], [x0 + 128, y0 + 56], [x0 + 80, y0 + 62]], "#c8343a", 0); // sleigh
  p.poly([[x0, y0 + h - 18], [x0 + w, y0 + h - 24], [x0 + w, y0 + h], [x0, y0 + h]], "#f4f6ff", 0);
  p.poly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], null, 5);
};

// ---------- reindeer (side view, facing right) ----------
// o: { ant 0..1 antler size, girl bool, calf bool, tired 0..1, proud 0..1, phase walk 0..1, look, blink 0..1, shock bool, bow 0..1, sweat 0..1, mouth }
const BODY = "#8a5a34", BELLY = "#c9a070", MANE = "#f2e8d6", HOOF = "#3a2a22", ANT = "#e8d6aa";
export const deer = (p, o = {}) => {
  const g = p.g, two = Math.PI * 2;
  const s = o.calf ? 0.62 : 1, tired = o.tired ?? 0, proud = o.proud ?? 0, ph = o.phase ?? 0;
  g.save(); g.translate(300, 590); g.scale(s, s); g.translate(-300, -590);
  const by = 345 - 18 * proud + 6 * tired;   // body centre
  // legs (back pair darker = far side)
  const legs = [[205, 0.5, true], [395, 0, true], [225, 0, false], [415, 0.5, false]];
  for (const [lx, off, far] of legs) {
    const sw = o.phase == null ? 0 : 22 * Math.sin((ph + off) * two);
    const col = far ? shade(BODY, 0.72) : BODY;
    p.band([[lx, by + 50], [lx + sw * 0.4, by + 150], [lx + sw, 572]], col, 24, 5, "round");
    p.ell(lx + sw + 4, 576, 17, 9, HOOF, 4);
  }
  // body
  p.ell(300, by, 160, 88, BODY, 9);
  p.ell(300, by + 38, 112, 40, BELLY, 0);
  p.ell(150, by - 46, 20, 16, MANE, 5); // tail
  // neck + head; tired lowers the head, proud lifts it
  const hx = 478 + 8 * proud, hy = 205 - 30 * proud + 95 * tired;
  p.poly([[395, by - 60], [hx - 30, hy - 20], [hx + 10, hy + 40], [440, by + 10]], BODY, 9);
  p.ell(430 + 10 * proud, by - 10 - 10 * proud, 58 + 22 * proud, 62 + 16 * proud, MANE, 8); // white chest mane (puffed when proud)
  // antlers behind the head
  const ant = o.ant ?? 0;
  if (ant > 0.02) drawAntlers(p, hx - 18, hy - 32, ant, o.girl ? 0.65 : 1, tired);
  p.ell(hx - 38, hy - 22, 12, 30, BODY, 6, 0, 360, -55);   // ear
  p.ell(hx + 4, hy + 2, 58, 40, BODY, 9, 0, 360, 22);        // head (long, tilted down)
  p.ell(hx + 58, hy + 30, 40, 24, BELLY, 8, 0, 360, 22);     // long snout
  p.ell(hx + 90, hy + 40, 11, 9, "#3a2a22", 0);              // dark nose (not red)
  // eye
  const ex = hx + 6, ey = hy - 10, lid = Math.max(o.blink ?? 0, 0.55 * tired);
  if (o.shock) { p.ell(ex, ey, 16, 19, "#ffffff", 4); p.dot(ex + 3, ey, 6, INK); }
  else {
    p.ell(ex, ey, 11, 13, "#ffffff", 4); p.dot(ex + 3 + 3 * (o.look ?? 0), ey + 1, 7, INK); p.dot(ex + 5, ey - 4, 2.5, "#ffffff");
    if (lid > 0.05) { p.poly([[ex - 13, ey - 14], [ex + 13, ey - 14], [ex + 13, ey - 14 + 28 * lid], [ex - 13, ey - 14 + 28 * lid]], BODY, 0); p.stroke([[ex - 13, ey - 14 + 28 * lid], [ex + 13, ey - 14 + 28 * lid]], 4); }
  }
  if (o.girl) for (const a of [-0.9, -0.5, -0.1]) p.stroke([[ex + 10 * Math.cos(a), ey - 13 + 6 * Math.sin(a)], [ex + 20 * Math.cos(a - 0.2), ey - 20 + 10 * Math.sin(a - 0.3)]], 3.5); // lashes
  // mouth
  const m = o.mouth ?? (o.shock ? "o" : tired > 0.5 ? "flat" : "smile");
  if (m === "o") p.ell(hx + 62, hy + 48, 9, 11, "#5a2030", 4);
  else if (m === "flat") p.stroke([[hx + 46, hy + 50], [hx + 72, hy + 52]], 4);
  else p.arc(hx + 58, hy + 40, 18, 12, 20, 150, 4);
  if (o.bow > 0.02) { const k = o.bow; const bx = hx - 30, by2 = hy - 40;
    p.poly([[bx, by2], [bx - 26 * k, by2 - 16 * k], [bx - 26 * k, by2 + 16 * k]], "#ff5a9a", 4); p.poly([[bx, by2], [bx + 26 * k, by2 - 16 * k], [bx + 26 * k, by2 + 16 * k]], "#ff5a9a", 4); p.ell(bx, by2, 8 * k, 8 * k, "#ff8ab8", 4); }
  if ((o.sweat ?? 0) > 0.05) for (const [dx, dy] of [[-60, -40], [70, -70]]) { const k = o.sweat; p.poly([[hx + dx, hy + dy - 20 * k], [hx + dx + 10 * k, hy + dy], [hx + dx, hy + dy + 8 * k], [hx + dx - 10 * k, hy + dy]], "#9fe0ff", 3); }
  if (o.blush) p.ell(hx + 22, hy + 14, 14, 8, "rgba(255,120,150,0.55)", 0);
  g.restore();
};
/** antlers rooted at (x, y): a beam sweeping up/back with tines; w = thickness factor */
const drawAntlers = (p, x, y, a, w, droop = 0) => {
  const S = 1.0 * a, lw = 13 * w;
  const pts = (side) => {
    const k = side; // two beams slightly offset
    return [[x + 6 * k, y], [x - 20 + 8 * k, y - 70 * S], [x - 70 + 10 * k, y - 140 * S], [x - 60 + 12 * k, y - 205 * S]];
  };
  for (const k of [-1, 1]) {
    const B = pts(k), col = k < 0 ? shade(ANT, 0.8) : ANT;
    p.stroke(B, lw + 6, INK); p.stroke(B, lw, col);
    const tines = [[B[1], [B[1][0] + 40 * S, B[1][1] - 40 * S]], [B[2], [B[2][0] + 46 * S, B[2][1] - 34 * S]], [B[3], [B[3][0] + 36 * S, B[3][1] - 22 * S]], [B[2], [B[2][0] - 32 * S, B[2][1] - 40 * S]],
      [[x + 4, y - 14 * S], [x + 44 * S, y - 30 * S]]];
    for (const [s0, s1] of tines) { p.stroke([s0, s1], lw * 0.75 + 6, INK); p.stroke([s0, s1], lw * 0.75, col); }
  }
};
/** reindeer card 600x600 */
export const reindeer = (o) => (p) => { const g = p.g; g.save(); if (o.flip) { g.translate(600, 0); g.scale(-1, 1); } g.translate(0, 100); deer(p, o); g.restore(); }; // card 600x700, base 0.02
/** a single dropped antler (card 400x300), lying-ish */
export const antler = () => (p) => {
  const B = [[60, 240], [140, 190], [240, 150], [330, 90]];
  p.stroke(B, 22, INK); p.stroke(B, 16, ANT);
  for (const [s0, s1] of [[B[1], [170, 120]], [B[2], [280, 80]], [B[2], [250, 220]]]) { p.stroke([s0, s1], 16, INK); p.stroke([s0, s1], 11, ANT); }
};
/** flying sleigh team, card 1600x600: 4 reindeer in pairs + red sleigh with a sack; bows 0..1 */
export const team = (bows = 0, run = 0) => (p) => {
  const g = p.g;
  // sleigh
  p.poly([[60, 330], [430, 330], [470, 250], [500, 250], [470, 420], [90, 430], [40, 380]], "#c8343a", 9);
  p.poly([[90, 300], [300, 300], [300, 335], [90, 335]], "#a82a30", 0);
  p.ell(200, 260, 120, 80, "#8a6a3a", 8); p.stroke([[160, 200], [190, 186], [230, 196]], 6);
  p.stroke([[20, 470], [480, 470], [530, 440]], 12, "#e8c45a"); p.stroke([[120, 430], [120, 470]], 8, "#e8c45a"); p.stroke([[390, 425], [390, 470]], 8, "#e8c45a");
  // reins
  p.stroke([[480, 300], [1500, 260]], 5, "#7a3a22");
  const legsPh = [0, 0.25, 0.5, 0.75];
  [[560, 0], [880, 1], [1180, 2]].forEach(([x, i]) => {
    g.save(); g.translate(x, 600); g.scale(0.55, 0.55); g.translate(0, -600);
    deer(p, { ant: 1, phase: (run + legsPh[i]) % 1, girl: bows > 0.5, bow: bows * 1.7, look: 0.5 });
    g.restore();
  });
};
/** falling snow flake 120x120 */
export const flake = () => (p) => { p.ell(60, 60, 34, 34, "#ffffff", 5); };
/** autumn leaf 120x120 */
export const leaf = (seed = 0) => (p) => { const c = ["#e08a2c", "#d4552e", "#e8b83a"][seed % 3]; p.poly([[60, 8], [100, 48], [82, 100], [60, 112], [38, 100], [20, 48]], c, 6); p.stroke([[60, 16], [60, 108]], 4); };
/** 4-point sparkle 400x400 */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 7);
};
/** heart 300x300 */
export const heart = () => (p) => { p.poly([[150, 270], [40, 150], [40, 80], [95, 40], [150, 85], [205, 40], [260, 80], [260, 150]], "#ff5a8a", 9); };
/** question mark 300x400 */
export const qmark = (col = "#ffe066") => (p) => txt(p, "?", 150, 210, 340, col, 0, '"Arial Black", Impact, sans-serif');
/** flower 160x200 */
export const flower = (seed = 0) => (p) => {
  p.stroke([[80, 196], [80, 90]], 7, "#3f8a3a");
  const c = ["#ffd84a", "#ff8ab8", "#ffffff"][seed % 3];
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; p.ell(80 + 26 * Math.cos(a), 70 + 26 * Math.sin(a), 20, 20, c, 4); }
  p.ell(80, 70, 16, 16, "#f08a2c", 4);
};
export { txt, shade, INK };
