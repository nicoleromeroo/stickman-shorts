// Mario-name props: own-design easel board (stick-figure doodle, names), rent bill, clipboard, popcorn, speech bubbles,
// question mark, red X, rewind swirl, paper sheets. No Nintendo/Mario imagery anywhere: names are words only.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';
const circ = (p, x, y, r, w, c) => { const pts = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } p.stroke(pts, w, c); };
const MARK = '"Comic Sans MS", "Marker Felt", "Arial Black", sans-serif';

/** easel whiteboard, 600x640 card, feet at the bottom.
 * s: {doodle 0..1, jump (0..1 hop phase), name: "JUMPMAN"|"???"|..., cross 0..1, mario 0..1} */
export const board = (s = {}) => (p) => {
  const g = p.g;
  // legs
  p.band([[150, 640], [210, 380]], "#8a5a34", 18, 6); p.band([[450, 640], [390, 380]], "#8a5a34", 18, 6); p.band([[300, 640], [300, 420]], "#6a4424", 14, 6);
  p.poly([[60, 40], [540, 40], [540, 440], [60, 440]], "#f6f6f2", 9);
  p.poly([[60, 440], [540, 440], [540, 462], [60, 462]], "#b8bcc4", 6);
  if ((s.doodle ?? 0) > 0) { // own stick-figure jumper (generic)
    const hop = Math.sin(Math.PI * (s.jump ?? 0)) * 26, a = s.doodle;
    g.globalAlpha = a; const cx = 170, cy = 230 - hop;
    circ(p, cx, cy - 70, 26, 7, "#2a4fb0");
    p.stroke([[cx, cy - 44], [cx, cy + 20]], 7, "#2a4fb0");
    p.stroke([[cx - 36, cy - 40], [cx, cy - 24], [cx + 34, cy - 56]], 7, "#2a4fb0");
    p.stroke([[cx - 30, cy + 66], [cx, cy + 20], [cx + 26, cy + 60]], 7, "#2a4fb0");
    for (const k of [0, 1]) p.stroke([[cx - 70 - k * 18, cy + 60 + k * 18], [cx - 52 - k * 18, cy + 30 + k * 18]], 5, "#7a8aa0");
    g.globalAlpha = 1;
  }
  if (s.name) { txt(p, s.name, 390, 150, s.name.length > 6 ? 62 : 80, "#2a4fb0", -0.04, MARK); }
  if ((s.cross ?? 0) > 0) { const c = s.cross; p.stroke([[262, 160], [262 + 260 * c, 140]], 12, "#e2453c"); }
  if ((s.mario ?? 0) > 0) { g.save(); const k = s.mario; g.globalAlpha = Math.min(1, k * 2); txt(p, "MARIO", 390, 300, 96 * (0.8 + 0.2 * k), "#e2453c", -0.05, MARK); g.restore(); }
  if (s.q) txt(p, "?", 390, 300, 160, "#e2453c", 0, MARK);
};
/** big stick-figure doodle thought card (teen's "Jumpman?"), 400x400 */
export const doodle = (hop = 0) => (p) => {
  p.ell(200, 200, 180, 180, "#fbf7ec", 8);
  const cy = 220 - 30 * Math.sin(Math.PI * hop), cx = 200, c = "#2a4fb0";
  circ(p, cx, cy - 70, 26, 8, c);
  p.stroke([[cx, cy - 44], [cx, cy + 20]], 8, c); p.stroke([[cx - 36, cy - 40], [cx, cy - 24], [cx + 34, cy - 56]], 8, c);
  p.stroke([[cx - 30, cy + 66], [cx, cy + 20], [cx + 26, cy + 60]], 8, c);
};
/** speech bubble, 600x340 */
export const bubble = (text, fill = "#ffffff", side = -1, pop = 1, size = 110, col = "#241726") => (p) => {
  const g = p.g, s = Math.max(0.05, pop); g.save(); g.translate(300, 150); g.scale(s, s); g.translate(-300, -150);
  const x0 = 40, x1 = 560, y0 = 30, y1 = 230, r = 70, pts = [];
  const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = (a0 + i * 90 / 8) * Math.PI / 180; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, 90); arc(x0 + r, y0 + r, 180); arc(x1 - r, y0 + r, 270);
  const tx = side < 0 ? x0 + 120 : x1 - 120;
  p.poly([[tx - 40, y1 - 10], [tx + side * 80, y1 + 90], [tx + 40, y1 - 10]], fill, 9);
  p.poly(pts, fill, 9);
  p.poly([[tx - 31, y1 - 14], [tx + 31, y1 - 14], [tx + 31, y1 + 2], [tx - 31, y1 + 2]], fill, 0);
  txt(p, text, 300, 134, size, col, 0, BLK); g.restore();
};
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 154, 176, 300, INK, 0, BLK); txt(p, "?", 150, 170, 280, col, 0, BLK); };
export const redX = () => (p) => { p.band([[70, 70], [330, 330]], "#e2453c", 60, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 60, 9, "round"); };
export const swirl = (t = 0) => (p) => {
  const g = p.g; g.globalAlpha = 0.85;
  for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 40; i++) { const a = -t * 6 + k * 2.09 - i * 0.12, r = 40 + i * 6; pts.push([300 + Math.cos(a) * r, 300 + Math.sin(a) * r]); } p.stroke(pts, 18, ["#ffffff", "#ffe066", "#9fe8ff"][k]); }
  g.globalAlpha = 1;
};
export const dots = (n = 3) => (p) => { for (let i = 0; i < n; i++) p.ell(90 + i * 110, 100, 34, 34, "#fbf7ec", 8); };
/** loose paper sheet, 200x240 */
export const sheet = (seed = 0) => (p) => { p.poly([[20, 20], [180, 30], [170, 220], [12, 206]], "#fbf7ec", 6); for (let i = 0; i < 4; i++) p.stroke([[40, 70 + i * 34], [150 - (i + seed) % 3 * 20, 74 + i * 34]], 5, "#9aa4b8"); };
/** dust puff ring */
export { fxPuff } from "/engine3d/toonbase.js";
// ---------- held props ----------
export const popcornHeld = (p, hx, hy) => {
  p.poly([[hx - 46, hy - 70], [hx + 46, hy - 70], [hx + 34, hy + 16], [hx - 34, hy + 16]], "#fbf7ec", 5);
  for (const x of [-30, -6, 18]) p.poly([[hx + x, hy - 68], [hx + x + 12, hy - 68], [hx + x + 9, hy + 14], [hx + x + 2, hy + 14]], "#e2453c", 0);
  for (let i = 0; i < 7; i++) p.ell(hx - 36 + i * 12, hy - 76 - (i % 2) * 10, 13, 11, "#fff4c8", 3);
};
export const clipHeld = (p, hx, hy) => {
  p.poly([[hx - 40, hy - 96], [hx + 40, hy - 96], [hx + 40, hy + 14], [hx - 40, hy + 14]], "#a8784a", 5);
  p.poly([[hx - 32, hy - 84], [hx + 32, hy - 84], [hx + 32, hy + 6], [hx - 32, hy + 6]], "#fbf7ec", 0);
  for (let i = 0; i < 4; i++) p.stroke([[hx - 24, hy - 66 + i * 18], [hx + 20, hy - 66 + i * 18]], 4, "#9aa4b8");
  p.poly([[hx - 16, hy - 104], [hx + 16, hy - 104], [hx + 16, hy - 90], [hx - 16, hy - 90]], "#8a8f9a", 3);
};
export const billHeld = (p, hx, hy) => {
  p.poly([[hx - 50, hy - 120], [hx + 54, hy - 112], [hx + 46, hy + 14], [hx - 56, hy + 6]], "#fbf7ec", 5);
  txt(p, "RENT", hx, hy - 76, 34, "#e2453c", 0.05, BLK);
  txt(p, "DUE!", hx - 2, hy - 36, 34, "#e2453c", 0.05, BLK);
  p.stroke([[hx - 30, hy - 6], [hx + 30, hy - 2]], 4, "#9aa4b8");
};
export const markerHeld = (p, hx, hy) => { p.band([[hx - 4, hy - 4], [hx + 26, hy - 70]], "#e2453c", 14, 4); p.band([[hx + 26, hy - 70], [hx + 32, hy - 84]], INK, 8, 0); };
// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#2fa3d8", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea" });
export const YOU81 = C("#d89a2a", "#5a6a9a", "#3a2418", "#e8b48a", { buttons: "#7a4e2c", moustache: "#3a2418" });
export const BOSS = C("#2e3a5a", "#2a2e3a", "#1c1410", "#f2d0a8", { buttons: "#e8e8ee" });
export const LANDLORD = C("#6a6e78", "#4a4e58", "#d8d8dc", "#f0c8a0", { buttons: "#2a2a2a", build: "stout" });
/** glasses after-callback */
export const glasses = (p, m) => { const { hc, u } = m; for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u); p.stroke([[300 - 2 * u, hc - 2 * u], [300 + 2 * u, hc - 2 * u]], 2.4 * u); };
export { txt, shade };
