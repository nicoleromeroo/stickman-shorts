// Christmas-song props: an original music-note mascot, snowflakes, notes, calendar cards, diamond trophy, banknotes, red X.
// Drawing rule: the singer is never drawn; no logos, no album art, no chart logo. Song/chart names only in HUD text.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** the note mascot, 500x700 card. expr: smile grin sad shock smirk laugh wink; squash 0..1 (landing) */
export const noteGuy = (expr = "smile", squash = 0, scarf = true) => (p) => {
  const g = p.g, sy = 1 - 0.18 * squash, sx = 1 + 0.14 * squash;
  g.save(); g.translate(250, 690); g.scale(sx, sy); g.translate(-250, -690);
  // stem + flag
  p.poly([[334, 110], [368, 110], [368, 540], [334, 540]], "#2a2232", 8);
  p.poly([[356, 100], [440, 170], [478, 260], [450, 360], [458, 270], [420, 210], [366, 190]], "#2a2232", 8);
  // head
  p.ell(220, 560, 150, 112, "#e2453c", 9, 0, 360, -18);
  p.ell(175, 515, 46, 24, "#f27a6a", 0, 0, 360, -18);
  // legs
  for (const x of [170, 270]) { p.stroke([[x, 650], [x, 690]], 14); p.ell(x + 8, 690, 26, 11, INK, 0); }
  // face
  const ey = 545, eye = (x, k) => {
    if (k === "wink") { p.arc(x, ey + 6, 18, 12, 200, 340, 8); return; }
    if (k === "happy") { p.arc(x, ey + 8, 18, 14, 200, 340, 8); return; }
    p.ell(x, ey, 22, k === "shock" ? 30 : 26, "#ffffff", 6); p.ell(x + 4, ey + 4, 9, 11, INK, 0); p.ell(x + 8, ey - 4, 3.5, 3.5, "#ffffff", 0);
    if (k === "sad") p.stroke([[x - 22, ey - 40], [x + 16, ey - 30]], 7);
  };
  const ek = expr === "wink" ? ["", "wink"] : expr === "laugh" || expr === "grin" ? ["happy", "happy"] : [expr, expr];
  eye(170, ek[0] || "n"); eye(250, ek[1] || "n");
  const mx = 212, my = 610;
  if (expr === "sad") p.arc(mx, my + 14, 26, 14, 200, 340, 8);
  else if (expr === "shock") p.ell(mx, my, 16, 22, "#5a1a22", 7);
  else if (expr === "grin" || expr === "laugh" || expr === "wink") { p.poly([[mx - 40, my - 12], [mx + 40, my - 12], [mx + 26, my + 20], [mx - 26, my + 20]], "#5a1a22", 7); p.poly([[mx - 30, my - 9], [mx + 30, my - 9], [mx + 26, my + 2], [mx - 26, my + 2]], "#ffffff", 0); }
  else if (expr === "smirk") p.arc(mx + 8, my - 8, 30, 14, 10, 150, 8);
  else p.arc(mx, my - 10, 32, 18, 20, 160, 8);
  for (const x of [128, 292]) p.ell(x, 590, 16, 9, "rgba(255,120,130,0.6)", 0);
  if (scarf) { p.band([[300, 470], [372, 455]], "#2f9a5a", 30, 6, "round"); p.poly([[362, 455], [392, 452], [398, 530], [372, 534]], "#2f9a5a", 6); for (const y of [480, 505]) p.stroke([[368, y], [394, y - 2]], 5, "#f4f1ea"); }
  g.restore();
};
/** small floating music note, 200x260 card */
export const miniNote = (k = 0) => (p) => {
  const col = ["#ffe066", "#ff8ac0", "#7ad0ff", "#9be36a"][k % 4];
  if (k % 2) { p.poly([[70, 40], [170, 20], [170, 190], [150, 190], [150, 60], [90, 72], [90, 210], [70, 210]], col, 7); p.ell(60, 210, 36, 26, col, 7, 0, 360, -18); p.ell(140, 190, 36, 26, col, 7, 0, 360, -18); }
  else { p.poly([[110, 30], [130, 30], [130, 200], [110, 200]], col, 7); p.poly([[124, 26], [180, 70], [170, 120], [160, 80], [126, 64]], col, 6); p.ell(96, 205, 42, 30, col, 7, 0, 360, -18); }
};
/** snowflake dot, 100x100 */
export const flake = () => (p) => { p.ell(50, 50, 30, 30, "#ffffff", 5); };
/** wall calendar 500x500 with a month or year; flip 0..1 = page curl */
export const calCard = (top, big, flip = 0, snow = false) => (p) => {
  p.poly([[60, 100], [440, 100], [440, 460], [60, 460]], "#fbf7ec", 9);
  p.poly([[60, 100], [440, 100], [440, 200], [60, 200]], snow ? "#c0353a" : "#3a7ad0", 9);
  txt(p, top, 250, 152, 58, "#ffffff", 0, BLK);
  txt(p, big, 250, 335, big.length > 3 ? 130 : 150, "#241726", 0, BLK);
  if (snow) for (const [x, y] of [[110, 240], [390, 250], [120, 420], [385, 425]]) p.ell(x, y, 14, 14, "#9fd4ff", 4);
  for (const x of [150, 350]) p.ell(x, 92, 16, 30, null, 8);
  if (flip > 0 && flip < 1) { const h = 360 * (1 - flip); p.poly([[60, 100], [440, 100], [440, 100 + h], [60, 100 + h]], "#efe6d0", 9); }
};
/** big red X barrier, 400x400 */
export const redX = () => (p) => {
  p.band([[70, 70], [330, 330]], "#e2453c", 70, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 70, 9, "round");
};
/** generic diamond trophy (gem on a plinth), 400x520 */
export const diamond = () => (p) => {
  p.poly([[120, 400], [280, 400], [300, 500], [100, 500]], "#4a3a5a", 9);
  p.poly([[100, 120], [300, 120], [360, 190], [200, 380], [40, 190]], "#9fe8ff", 10);
  p.poly([[100, 120], [150, 190], [200, 120]], "#d8f8ff", 5); p.poly([[200, 120], [250, 190], [300, 120]], "#c4f2ff", 5);
  p.poly([[40, 190], [360, 190], [200, 380]], "#7fd4f4", 6); p.stroke([[150, 190], [200, 380], [250, 190]], 5);
  p.ell(130, 150, 14, 8, "#ffffff", 0);
};
/** dollar banknote, 200x120 */
export const cash = (seed = 0) => (p) => {
  p.poly([[20, 30], [180, 20], [186, 96], [26, 106]], seed % 2 ? "#8fc070" : "#a2cf84", 7);
  p.ell(103, 63, 26, 22, "#6f9e58", 4);
  txt(p, "$", 103, 66, 40, "#2e5a2a", 0, BLK);
};
/** phone held in the hand */
export const phoneHeld = () => (p, hx, hy) => {
  p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5);
  p.poly([[hx - 19, hy - 62], [hx + 19, hy - 62], [hx + 19, hy + 9], [hx - 19, hy + 9]], "#8fd0f0", 0);
};
// ---------- cast (winter clothes) ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#4a3426", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const TEEN = C("#e2453c", "#2f3a52", "#3a2a22", "#f5c9a0", { hat: "cap", cap: "#2f8a6a", boots: "#f4f1ea" });
export const TOWN = [
  C("#3f6fb5", "#3a3f48", "#e0b060", "#f5d2b0", { hat: "cap", cap: "#f2c23a" }), C("#2f8a6a", "#2f3a52", "#1c1410", "#8a5a3a"),
  C("#8a5a3a", "#2a2a3a", "#6a3a1a", "#ffe2c2", { moustache: "#6a3a1a", build: "stout" }), C("#d04a90", "#3b3f52", "#2a201c", "#e0a878", { hat: "cap", cap: "#e8e4d8" }),
  C("#6a5ab0", "#2a2a3a", "#a06030", "#c98a5a"),
];
export { txt, shade, INK };
