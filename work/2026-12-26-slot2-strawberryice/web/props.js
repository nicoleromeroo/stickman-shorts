// Strawberries-in-a-freeze props: the grower (yellow work coat, red beanie), the neighbour (green coat, grey moustache, cap),
// hose nozzle, torch, mug, quilt in hand, quilt wrap, coins, and effect cards (drop, heat waves, cold arrows, zzz, sparkle, splat).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const LUCKY = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const HER = C("#f2b632", "#2f3a5a", "#7a3a22", "#c98e62", { buttons: "#2f3a5a", boots: "#2a6a5a" });
export const HIM = C("#4f7a3a", "#4a3a2a", "#b8b4ac", "#f5d2b0", { build: "stout", moustache: "#9a968e", hat: "cap", cap: "#c0392b", boots: "#5a3a22" });
const beanieShape = (p, cx, y, u, col, pom = "#fbfbff") => {
  p.ell(cx, y - 2 * u, 47 * u, 44 * u, col, 4.5 * u, 180, 360);
  for (const dx of [-24, -8, 8, 24]) p.stroke([[cx + dx * u, y - 34 * u], [cx + dx * 1.15 * u, y - 4 * u]], 2.5 * u, shade(col, 0.75));
  p.band([[cx - 48 * u, y + 2 * u], [cx, y + 6 * u], [cx + 48 * u, y + 2 * u]], shade(col, 0.82), 22 * u, 4 * u, "round");
  p.ell(cx, y - 50 * u, 15 * u, 14 * u, pom, 4 * u);
};
export const beanie = (p, m) => beanieShape(p, 300, m.crown + 0.27 * m.HH, m.u, "#d8283a");
/** quilt wrapped round the shoulders (after-callback, drawn over the coat) */
export const wrap = (p, m) => { const { u, chin, HH } = m, y0 = chin + 0.02 * HH, y1 = chin + 0.95 * HH, h = y1 - y0;
  const pts = [[300 - 40 * u, y0], [300 + 40 * u, y0], [300 + 78 * u, y0 + 0.22 * h], [300 + 92 * u, y1 - 6 * u], [300 + 50 * u, y1 + 6 * u], [300, y1 - 4 * u], [300 - 50 * u, y1 + 6 * u], [300 - 92 * u, y1 - 6 * u], [300 - 78 * u, y0 + 0.22 * h]];
  p.poly(pts, "#e0574a", 5 * u);
  p.clip(pts, () => { const pal = ["#f2c14e", "#4f8fd0", "#f4efe2", "#7a5ac8"], sq = 34 * u; let k = 0;
    for (let yy = y0; yy < y1 + sq; yy += sq) for (let xx = 300 - 100 * u; xx < 300 + 100 * u; xx += sq) { if ((k++ % 3) === 0) p.poly([[xx, yy], [xx + sq, yy], [xx + sq, yy + sq], [xx, yy + sq]], pal[k % 4], 0); } });
  p.poly(pts, "rgba(0,0,0,0)", 5 * u); p.stroke([[300 - 4 * u, y0 + 6 * u], [300 + 6 * u, y1 - 10 * u]], 3 * u, INK); };
/** garden hose nozzle pointing outwards (+x of the card), hose hanging down */
export const hose = (p, hx, hy, u) => {
  p.band([[hx - 4 * u, hy + 6 * u], [hx - 30 * u, hy + 120 * u], [hx - 10 * u, hy + 260 * u]], "#2e9a4a", 11 * u, 3.5 * u, "round");
  p.band([[hx - 6 * u, hy + 2 * u], [hx + 40 * u, hy - 10 * u]], "#3a3a44", 15 * u, 3.5 * u);
  p.poly([[hx + 38 * u, hy - 20 * u], [hx + 58 * u, hy - 16 * u], [hx + 56 * u, hy - 2 * u], [hx + 38 * u, hy]], "#d8a83a", 3 * u);
};
export const hoseL = (p, hx, hy, u) => { const g = p.g; g.save(); g.translate(2 * hx, 0); g.scale(-1, 1); hose(p, hx, hy, u); g.restore(); };
export const torch = (on = true) => (p, hx, hy, u) => {
  p.band([[hx - 6 * u, hy + 8 * u], [hx + 22 * u, hy - 30 * u]], "#3a3a44", 13 * u, 3.5 * u);
  p.poly([[hx + 16 * u, hy - 36 * u], [hx + 30 * u, hy - 26 * u], [hx + 36 * u, hy - 44 * u], [hx + 24 * u, hy - 52 * u]], on ? "#fff4c0" : "#8a8a96", 3.5 * u);
};
export const mug = (p, hx, hy, u) => { p.poly([[hx - 22 * u, hy - 44 * u], [hx + 22 * u, hy - 44 * u], [hx + 19 * u, hy + 6 * u], [hx - 19 * u, hy + 6 * u]], "#3a7ad0", 4 * u);
  p.arc(hx + 24 * u, hy - 20 * u, 12 * u, 14 * u, 270, 450, 4 * u); p.ell(hx, hy - 44 * u, 21 * u, 6 * u, "#6a3a1a", 3 * u); };
export const quiltHeld = (p, hx, hy, u) => { const x0 = hx - 40 * u, y0 = hy - 26 * u, s = 20 * u, pal = ["#e0574a", "#f2c14e", "#4f8fd0", "#f4efe2"];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++) p.poly([[x0 + a * s, y0 + b * s], [x0 + (a + 1) * s, y0 + b * s], [x0 + (a + 1) * s, y0 + (b + 1) * s], [x0 + a * s, y0 + (b + 1) * s]], pal[(a + b * 2) % 4], 3 * u); };
export const coins = (p, hx, hy, u) => { for (const [dx, dy] of [[-10, -16], [8, -22], [0, -30]]) p.ell(hx + dx * u, hy + dy * u, 15 * u, 6 * u, "#f2c14e", 3 * u); };
export const both = (a, b) => (p, hx, hy, u) => { a(p, hx, hy, u); b(p, hx, hy, u); };

// ---------- effect cards ----------
/** water drop 200x260 */
export const drop = () => (p) => { p.poly([[100, 14], [150, 120], [158, 170], [130, 226], [100, 240], [70, 226], [42, 170], [50, 120]], "#9fd8ff", 9); p.ell(78, 160, 14, 26, "#e8f6ff", 0, 0, 360, -20); };
/** orange heat wave arrow pointing up, 200x420 (t = phase for the wiggle) */
export const heat = (t = 0, col = "#ff9a3a") => (p) => { const pts = []; for (let i = 0; i <= 16; i++) { const y = 400 - i * 20; pts.push([100 + 30 * Math.sin(i * 0.9 + t * 6.28), y]); }
  p.stroke(pts, 30, INK); p.stroke(pts, 20, col); const [x, y] = pts[pts.length - 1]; p.poly([[x - 46, y + 20], [x + 46, y + 20], [x, y - 40]], col, 8); };
/** blue arrow pointing down (cold / heat flowing in), 200x420 */
export const inArrow = (col = "#5ab0ff") => (p) => { p.band([[100, 20], [100, 300]], col, 34, 8); p.poly([[40, 290], [160, 290], [100, 400]], col, 8); };
export const zzz = () => (p) => { txt(p, "Z", 64, 214, 150, INK, -0.2, LUCKY); txt(p, "Z", 60, 210, 140, "#ffffff", -0.2, LUCKY); txt(p, "z", 166, 110, 100, INK, -0.1, LUCKY); txt(p, "z", 162, 106, 92, "#ffffff", -0.1, LUCKY); };
export const sparkle = (col = "#ffffff") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 40 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 10); };
export const splat = () => (p) => { p.ell(200, 120, 150, 50, "#5a2a22", 8); p.ell(120, 100, 30, 18, "#6a3a2a", 0); p.ell(280, 130, 40, 16, "#4a2018", 0); };
export const breath = (t) => (p) => { const g = p.g; g.globalAlpha = 1; const k = 0.5 + 0.8 * t; for (const [x, y, r] of [[120, 160, 60], [190, 130, 70], [250, 170, 55]]) p.ell(x, y, r * k, r * k * 0.8, "#f4f8ff", 6); };
export { txt, shade, INK };
