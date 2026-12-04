// Cat meow props: own-design tabby cat card (your cat, grey neighbour, mum cat, kitten, feral cat), MEOW bubbles,
// music notes, question mark, lightbulb, heart, "..." silence dots, food tin + bowl, rewind swirl, "you" cast.
// The singing-cat trend is named in words only; nothing from it is drawn.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

export const FUR = {
  you: { fur: "#f2a04a", stripe: "#c8702a", belly: "#fff1dc", eye: "#9fd86a" },
  grey: { fur: "#9aa0aa", stripe: "#6c7280", belly: "#e8eaee", eye: "#f2d24a" },
  mum: { fur: "#d8cbb8", stripe: "#9a8670", belly: "#fbf6ee", eye: "#8fc8f0" },
  feral: { fur: "#5a4e48", stripe: "#3a3230", belly: "#8a7a6e", eye: "#f2d24a" },
};
/** tabby cat on a 600x600 card, soles at y=590.
 * o: {c: FUR entry, mode sit|walk, phase, expr happy|neutral|shock|sleep|wary, blink, look -1..1, meow 0..1 (mouth open), dir, kitten} */
export const cat = (o = {}) => (p) => {
  const g = p.g, c = o.c ?? FUR.you, mode = o.mode ?? "sit", ph = (o.phase ?? 0) * Math.PI * 2, dir = o.dir ?? 1, kit = !!o.kitten;
  g.save(); if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  // tail
  const tw = Math.sin((o.phase ?? 0) * 6.28 * (mode === "sit" ? 1 : 2)) * 30;
  p.line([[400, 540], [490, 500], [520 + tw, 400], [500 + tw, 340]], c.fur, kit ? 20 : 26);
  for (const k of [0.45, 0.75]) { const x = 490 + (k - 0.5) * 60 + tw * k, y = 500 - k * 140; p.stroke([[x - 14, y], [x + 14, y + 4]], 6, c.stripe); }
  if (mode === "walk") {
    for (const [x, k] of [[220, 0], [260, 1], [380, 0], [420, 1]]) { const sw = 16 * Math.sin(ph + k * Math.PI); p.poly([[x - 18, 470], [x + 18, 470], [x + 16 + sw, 585], [x - 16 + sw, 585]], k ? c.fur : shade(c.fur, 0.85), 7); }
    p.ell(320, 440, 160, 90, c.fur, 9); p.ell(320, 470, 110, 40, c.belly, 0);
    for (const x of [260, 310, 360]) p.stroke([[x, 362], [x + 10, 410]], 10, c.stripe);
    p.ell(320, 440, 160, 90, null, 9);
  } else {
    p.ell(300, 470, kit ? 120 : 140, kit ? 110 : 125, c.fur, 9);
    p.ell(300, 500, kit ? 62 : 72, kit ? 80 : 90, c.belly, 0);
    for (const s of [-1, 1]) for (const y of [420, 470]) p.stroke([[300 + s * 110, y], [300 + s * 80, y + 18]], 10, c.stripe);
    p.ell(300, 470, kit ? 120 : 140, kit ? 110 : 125, null, 9);
    p.ell(250, 585, 40, 18, c.belly, 7); p.ell(350, 585, 40, 18, c.belly, 7);
  }
  // head (kittens: bigger head, sits lower)
  const hs = kit ? 1.12 : 1;
  const hx = mode === "walk" ? 440 : 300, hy = mode === "walk" ? 300 : kit ? 310 : 290, lk = (o.look ?? 0) * 14;
  const HX = (x) => hx + (x - hx) * hs, HY = (y) => hy + (y - hy) * hs;
  for (const s of [-1, 1]) {
    p.poly([[HX(hx + s * 95), HY(hy - 50)], [HX(hx + s * 80), HY(hy - 150)], [HX(hx + s * 20), HY(hy - 85)]], c.fur, 8);
    p.poly([[HX(hx + s * 78), HY(hy - 70)], [HX(hx + s * 72), HY(hy - 125)], [HX(hx + s * 40), HY(hy - 88)]], "#f4a7b4", 0);
  }
  p.ell(hx, hy, 115 * hs, 95 * hs, c.fur, 9);
  p.ell(hx, hy + 38 * hs, 62 * hs, 40 * hs, c.belly, 0);
  // tabby "M" on the forehead + cheek stripes
  p.stroke([[hx - 34, hy - 84 * hs], [hx - 20, hy - 56 * hs]], 9, c.stripe); p.stroke([[hx, hy - 90 * hs], [hx, hy - 58 * hs]], 9, c.stripe); p.stroke([[hx + 34, hy - 84 * hs], [hx + 20, hy - 56 * hs]], 9, c.stripe);
  for (const s of [-1, 1]) p.stroke([[hx + s * 112 * hs, hy - 6], [hx + s * 88 * hs, hy + 2]], 8, c.stripe);
  p.ell(hx, hy, 115 * hs, 95 * hs, null, 9);
  const e = o.expr ?? "neutral", ey = hy - 5;
  const er = kit ? 1.25 : 1;
  for (const s of [-1, 1]) {
    const ex = hx + s * 42 * hs + lk;
    if ((o.blink ?? 0) >= 0.5 || e === "happy" || e === "sleep") p.arc(ex, ey + 4, 18 * er, 11 * er, 200, 340, 7);
    else {
      p.ell(ex, ey, 20 * er, (e === "wary" ? 16 : 24) * er, c.eye, 5);
      p.ell(ex + lk * 0.3, ey, (e === "shock" ? 4 : 7) * er, (e === "shock" ? 5 : e === "wary" ? 12 : 17) * er, INK, 0);
      p.ell(ex - 5, ey - 8 * er, 4 * er, 4 * er, "#ffffff", 0);
      if (e === "wary") p.stroke([[ex - 22, ey - 22 + s * 0], [ex + 22, ey - 14 - s * 6]], 6);
    }
    p.stroke([[hx + s * 70, hy + 30], [hx + s * 150, hy + 18]], 4); p.stroke([[hx + s * 70, hy + 42], [hx + s * 148, hy + 50]], 4);
  }
  p.poly([[hx - 12, hy + 22], [hx + 12, hy + 22], [hx, hy + 34]], "#e07a8a", 4);
  const m = o.meow ?? 0;
  if (m > 0.05) { // open mouth
    p.ell(hx, hy + 52, 22, 10 + 26 * m, "#7a2a3a", 5);
    p.ell(hx, hy + 52 + 14 * m, 12, 6 * m, "#e07a8a", 0);
    p.poly([[hx - 12, hy + 52 - 8 - 20 * m], [hx - 6, hy + 52 - 8 - 20 * m], [hx - 9, hy + 52 - 20 * m]], "#ffffff", 0);
    p.poly([[hx + 6, hy + 52 - 8 - 20 * m], [hx + 12, hy + 52 - 8 - 20 * m], [hx + 9, hy + 52 - 20 * m]], "#ffffff", 0);
  } else { p.arc(hx - 12, hy + 40, 12, 10, 0, 160, 5); p.arc(hx + 12, hy + 40, 12, 10, 20, 180, 5); }
  if (e === "happy") { g.globalAlpha = 0.5; p.ell(hx - 70, hy + 30, 18, 10, "#ff8a8a", 0); p.ell(hx + 70, hy + 30, 18, 10, "#ff8a8a", 0); g.globalAlpha = 1; }
  g.restore();
};
/** comic speech bubble with a word, 600x340 card, tail bottom-left (side -1) or bottom-right (1). pop 0..1 */
export const bubble = (text, fill = "#ffffff", side = -1, pop = 1, size = 110, col = "#241726") => (p) => {
  const g = p.g, s = Math.max(0.05, pop); g.save(); g.translate(300, 150); g.scale(s, s); g.translate(-300, -150);
  const x0 = 40, x1 = 560, y0 = 30, y1 = 230, r = 70;
  const pts = []; const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = (a0 + i * 90 / 8) * Math.PI / 180; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, 90); arc(x0 + r, y0 + r, 180); arc(x1 - r, y0 + r, 270);
  const tx = side < 0 ? x0 + 120 : x1 - 120;
  p.poly([[tx - 40, y1 - 10], [tx + side * 80, y1 + 90], [tx + 40, y1 - 10]], fill, 9);
  p.poly(pts, fill, 9);
  p.poly([[tx - 31, y1 - 14], [tx + 31, y1 - 14], [tx + 31, y1 + 2], [tx - 31, y1 + 2]], fill, 0);
  txt(p, text, 300, 134, size, col, 0, BLK);
  g.restore();
};
/** "..." silence dots, 400x200 */
export const dots = (n = 3) => (p) => { for (let i = 0; i < n; i++) p.ell(90 + i * 110, 100, 34, 34, "#fbf7ec", 8); };
/** music note, 220x300 */
export const note = (k = 0) => (p) => {
  const col = ["#ffe066", "#ff8ac0", "#7ad0ff", "#9be36a"][k % 4];
  p.band([[150, 60], [150, 220]], INK, 16, 0);
  p.poly([[142, 52], [206, 82], [206, 120], [150, 96]], col, 7);
  p.ell(112, 226, 48, 36, col, 8);
};
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 150, 170, 300, col, 0, BLK); p.g.lineWidth = 12; p.g.strokeStyle = INK; const [X, Y] = p.P(150, 170); p.g.font = `bold 300px ${BLK}`; p.g.textAlign = "center"; p.g.textBaseline = "middle"; p.g.strokeText("?", X, Y); txt(p, "?", 150, 170, 300, col, 0, BLK); };
export const redX = () => (p) => { p.band([[70, 70], [330, 330]], "#e2453c", 60, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 60, 9, "round"); };
/** lightbulb, 300x400, glow 0..1 */
export const bulb = (glow = 1) => (p) => {
  const g = p.g;
  if (glow > 0) { g.globalAlpha = 0.55 * glow; for (let i = 0; i < 10; i++) { const a = i * 0.628; p.stroke([[150 + Math.cos(a) * 120, 150 + Math.sin(a) * 120], [150 + Math.cos(a) * 145, 150 + Math.sin(a) * 145]], 12, "#ffe066"); } g.globalAlpha = 1; }
  p.ell(150, 150, 92, 92, "#ffe066", 9);
  p.poly([[110, 230], [190, 230], [184, 300], [116, 300]], "#b8bcc4", 8);
  for (const y of [252, 276]) p.stroke([[114, y], [186, y]], 6);
  p.ell(120, 118, 22, 30, "#fff8d0", 0);
};
/** heart, 300x280 */
export const heart = (col = "#ff5a7a") => (p) => {
  const pts = []; for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 2; pts.push([150 + 7.6 * 16 * Math.pow(Math.sin(t), 3), 130 - 7.6 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); }
  p.poly(pts, col, 9); p.ell(100, 80, 22, 14, "#ffc0cc", 0);
};
/** rewind swirl, 600x600, t = spin */
export const swirl = (t = 0) => (p) => {
  const g = p.g; g.globalAlpha = 0.85;
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const a = -t * 6 + k * 2.09 - i * 0.12, r = 40 + i * 6; pts.push([300 + Math.cos(a) * r, 300 + Math.sin(a) * r]); } p.stroke(pts, 18, ["#ffffff", "#ffe066", "#9fe8ff"][k]); }
  g.globalAlpha = 1;
};
/** cat-food tin held in the hand */
export const tinHeld = (p, hx, hy) => { p.poly([[hx - 30, hy - 60], [hx + 30, hy - 60], [hx + 30, hy + 4], [hx - 30, hy + 4]], "#e2453c", 5); p.poly([[hx - 30, hy - 42], [hx + 30, hy - 42], [hx + 30, hy - 18], [hx - 30, hy - 18]], "#ffe066", 0); p.ell(hx, hy - 30, 9, 7, "#f2a04a", 0); p.ell(hx, hy - 60, 30, 8, "#d8dce4", 4); };
/** phone held in the hand, screen glowing with little cat faces */
export const phoneHeld = (p, hx, hy) => {
  p.poly([[hx - 28, hy - 80], [hx + 28, hy - 80], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 70], [hx + 20, hy - 70], [hx + 20, hy + 12], [hx - 20, hy + 12]], "#8fd0ff", 0);
  for (const y of [-48, -12]) { p.ell(hx, hy + y, 11, 9, "#f2a04a", 0); p.poly([[hx - 10, hy + y - 4], [hx - 8, hy + y - 14], [hx - 2, hy + y - 7]], "#f2a04a", 0); p.poly([[hx + 10, hy + y - 4], [hx + 8, hy + y - 14], [hx + 2, hy + y - 7]], "#f2a04a", 0); }
};
/** food bowl, 300x180 card */
export const bowl = (full = true) => (p) => { if (full) { p.ell(150, 80, 120, 30, "#8a5a34", 6); for (let i = 0; i < 9; i++) p.ell(70 + i * 20, 70 - (i % 3) * 6, 16, 12, "#b86a3a", 4); } p.poly([[30, 80], [270, 80], [240, 160], [60, 160]], "#3a7ad0", 7); p.ell(150, 120, 26, 18, "#9fd0ff", 0); };

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
// "you": lilac hoodie, light-brown skin, dark-brown hair — the same card in every scene with people
export const YOU = C("#9a7ae0", "#2f3a52", "#3a2418", "#d8a07a");
export { txt, shade };
