// Tennis-for-Two props: oscilloscope screen card (dot over a net), sketch sheet, patent form, generic modern controller,
// screwdriver, flying parts, speech bubbles, question mark. All own designs; no game, show or brand imagery.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';
const circ = (p, x, y, r, w, c) => { const pts = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } p.stroke(pts, w, c); };
const MARK = '"Comic Sans MS", "Marker Felt", "Arial Black", sans-serif';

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
// ---------- cast ----------
/** glasses after-callback */
export const glasses = (p, m) => { const { hc, u } = m; for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u); p.stroke([[300 - 2 * u, hc - 2 * u], [300 + 2 * u, hc - 2 * u]], 2.4 * u); };
export { txt, shade };

// ---------- new props ----------
/** round oscilloscope screen, 400x400: side view of a tennis court (ground line + net), dot at (bx,by) 0..1, trail */
export const scope = (bx = 0.2, by = 0.5, on = 1, trail = []) => (p) => {
  const g = p.g;
  p.ell(200, 200, 190, 190, "#1a1c24", 8);
  p.ell(200, 200, 170, 170, on ? "#0f3a22" : "#141a18", 0);
  if (!on) return;
  g.save(); g.globalAlpha = 0.35; for (let i = 0; i < 5; i++) p.stroke([[60, 80 + i * 60], [340, 80 + i * 60]], 2, "#4adf8a"); g.restore();
  p.stroke([[50, 280], [350, 280]], 9, "#7affb0");
  p.stroke([[200, 280], [200, 228]], 9, "#7affb0");
  trail.forEach(([x, y], i) => { g.globalAlpha = 0.15 + 0.5 * i / trail.length; p.ell(60 + x * 280, 280 - y * 200, 10, 10, "#9affc4", 0); });
  g.globalAlpha = 1;
  p.ell(60 + bx * 280, 280 - by * 200, 17, 17, "#e8fff0", 0);
  g.save(); g.globalAlpha = 0.18; p.ell(150, 120, 70, 40, "#ffffff", 0); g.restore();
};
/** sketch sheet on the desk, 500x400: the design drawn progressively (t 0..1) */
export const sketch = (t = 1) => (p) => {
  p.poly([[20, 30], [480, 14], [486, 380], [14, 392]], "#fbf7ec", 7);
  const k = (a) => Math.max(0, Math.min(1, (t - a) / 0.25));
  const c = "#2a4fb0";
  // a box (the computer) with knobs
  if (k(0) > 0) { const e = k(0); p.stroke([[60, 260], [60 + 160 * e, 260]], 6, c); p.stroke([[60, 260], [60, 260 - 100 * e]], 6, c); if (e >= 1) { p.stroke([[60, 160], [220, 160], [220, 260]], 6, c); for (let i = 0; i < 4; i++) p.ell(90 + i * 36, 210, 10, 10, null, 5); } }
  // wires to a round screen
  if (k(0.25) > 0) { const e = k(0.25); p.stroke([[220, 210], [220 + 60 * e, 210]], 5, c); if (e >= 1) { p.ell(360, 200, 80, 80, null, 6); p.stroke([[300, 240], [420, 240]], 4, c); p.stroke([[360, 240], [360, 214]], 4, c); } }
  // bouncing arc
  if (k(0.5) > 0) { const e = k(0.5), pts = []; for (let i = 0; i <= 20 * e; i++) { const x = 300 + i * 6; pts.push([x, 240 - 50 * Math.abs(Math.sin(i * 0.31))]); } if (pts.length > 1) p.stroke(pts, 4, "#e2453c"); }
  // label
  if (k(0.75) > 0) { p.g.globalAlpha = k(0.75); txt(p, "TENNIS?", 140, 90, 52, "#e2453c", -0.05, '"Comic Sans MS", "Arial Black", sans-serif'); p.g.globalAlpha = 1; }
};
/** patent form, 360x460, slides aside; stamp "NOT FILED" */
export const patentForm = (stamp = 0) => (p) => {
  p.poly([[20, 20], [340, 20], [340, 440], [20, 440]], "#fbf7ec", 7);
  txt(p, "PATENT", 180, 74, 54, "#2a2632", 0, BLK);
  txt(p, "APPLICATION", 180, 124, 36, "#2a2632", 0, BLK);
  for (let i = 0; i < 6; i++) p.stroke([[50, 180 + i * 38], [310, 180 + i * 38]], 4, "#9aa4b8");
  if (stamp > 0) { const g = p.g; g.save(); g.globalAlpha = Math.min(1, stamp * 1.5); g.translate(180, 300); g.rotate(-0.25); g.scale(1 + 0.4 * (1 - stamp), 1 + 0.4 * (1 - stamp)); p.stroke([[-150, -50], [150, -50], [150, 50], [-150, 50], [-150, -50]], 8, "#e2453c"); txt(p, "NOT FILED", 0, 4, 54, "#e2453c", 0, BLK); g.restore(); }
};
/** loose part (valve / knob / wire), 160x160 */
export const part = (k = 0) => (p) => {
  if (k % 3 === 0) { p.poly([[56, 30], [104, 30], [104, 120], [56, 120]], "#ffcc7a", 6); p.poly([[50, 120], [110, 120], [110, 140], [50, 140]], "#5a6a7a", 5); }
  else if (k % 3 === 1) { p.ell(80, 80, 46, 46, "#e8e4d8", 6); p.stroke([[80, 80], [80, 44]], 7); }
  else p.stroke([[20, 120], [60, 40], [100, 120], [140, 40]], 9, ["#e2453c", "#2a4fb0"][k % 2]);
};
// ---------- held props ----------
/** generic modern game controller (own design), held at chest */
export const padHeld = (p, hx, hy) => {
  const x = hx - 10, y = hy - 30;
  p.poly([[x - 90, y - 26], [x + 90, y - 26], [x + 110, y + 30], [x + 70, y + 50], [x + 40, y + 20], [x - 40, y + 20], [x - 70, y + 50], [x - 110, y + 30]], "#3a3a48", 6);
  p.ell(x - 50, y, 14, 14, "#1a1c24", 4); p.ell(x + 30, y + 4, 12, 12, "#1a1c24", 4);
  for (const [dx, dy, c] of [[60, -10, "#e2453c"], [80, 6, "#ffe066"], [60, 20, "#2fa3d8"], [40, 6, "#9be36a"]]) p.ell(x + dx, y + dy, 8, 8, c, 3);
};
export const screwHeld = (p, hx, hy) => { p.band([[hx - 4, hy + 6], [hx + 10, hy - 40]], "#e2453c", 20, 5); p.band([[hx + 10, hy - 40], [hx + 22, hy - 96]], "#c8ccd4", 7, 3); };
export const pencilHeld = (p, hx, hy) => { p.band([[hx - 4, hy - 4], [hx + 30, hy - 74]], "#ffcc33", 12, 4); p.band([[hx + 30, hy - 74], [hx + 36, hy - 88]], "#2a2632", 6, 0); };
// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#7a4ac0", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea" });
export const YOU58 = C("#2fa38a", "#3a4a6a", "#3a2418", "#e8b48a", { hat: "cap", cap: "#e2453c", buttons: "#f4f1ea" });
export const PHYS = C("#f4f4f0", "#4a4e58", "#8a8a90", "#f2d0a8", { buttons: "#b8bcc4", build: "stout" });
export const TECH = C("#3a6a9a", "#3a6a9a", "#2a1c14", "#d8a878", { hat: "cap", cap: "#2a4a6a", buttons: "#e8c45a" });
export const TEENS = [
  C("#e2453c", "#2f3a52", "#5a3b2a", "#f5c9a0"), C("#ffe066", "#4a4e58", "#1c1410", "#c99067", { hat: "cap", cap: "#2a4fb0" }),
  C("#2a4fb0", "#3b3f52", "#c08a3a", "#ffe2c2"), C("#9be36a", "#5a4a3a", "#3a2418", "#ecd0b6"), C("#d89a2a", "#2f3a52", "#1c1410", "#e8b48a", { hat: "cap", cap: "#2f8a5a" }),
  C("#c05a8a", "#3b3f52", "#8a5a2a", "#f5c9a0"),
];
