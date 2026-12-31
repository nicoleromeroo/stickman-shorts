// Brine-stripes props: the road-crew driver (Black man ~60, grey beard + moustache, blue knit beanie, orange hi-vis), the plow driver
// (red-haired woman ~30, green parka), held props (coffee mug, pastry brush, thermos cup, radio) and effect cards
// (spray fan, snowfall sheet, snow puff, sparkle, label).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, skin, extra = {}) => ({ jacket, pants, boots: "#2a2a30", buttons: shade(jacket, 0.7), hat: "hair", hair: "#1a1214", skin, build: "adult", ...extra });
export const HIM = C("#ff7a1a", "#2a3450", "#6a4028", { hair: "#d8d4cc", moustache: "#e4e0d8", buttons: "#e8ecf0", build: "stout" });
export const HER = C("#2a9a5a", "#3a3a4a", "#f6d2b8", { hair: "#d0582a", buttons: "#1a4a2a" });
export const BAKER = { ...HIM, jacket: "#ffffff", buttons: "#c8ccd4", pants: "#2a3450" };
/** grey beard + blue knit beanie with fold and pompom (after-callback), optional hi-vis stripe */
const beard = (p, m) => { const { u, chin, H } = m; p.ell(300, chin - 6 * u, H.a * 0.62, 17 * u, "#e4e0d8", 3 * u, 0, 180); p.ell(300, chin - 2 * u, H.a * 0.4, 9 * u, "#f0ece6", 0); };
const beanie = (p, m) => { const { u, hc, H } = m, top = hc - H.b;
  p.ell(300, top + 0.46 * H.b, H.a * 1.04, H.b * 0.66, "#2a5ad0", 4.2 * u, 180, 360);
  for (let i = -3; i <= 3; i++) p.band([[300 + i * H.a * 0.24, top - 0.12 * H.b + Math.abs(i) * 0.05 * H.b], [300 + i * H.a * 0.28, top + 0.36 * H.b]], "#1e46a8", 3 * u, 0);
  p.poly([[300 - H.a * 1.08, top + 0.3 * H.b], [300 + H.a * 1.08, top + 0.3 * H.b], [300 + H.a * 1.06, top + 0.52 * H.b], [300 - H.a * 1.06, top + 0.52 * H.b]], "#3a6ae0", 3.6 * u);
  p.ell(300, top - 0.24 * H.b, 22 * u, 20 * u, "#ffffff", 3.4 * u); };
const vest = (p, m) => { const { u, chin } = m; p.poly([[300 - 58 * u, chin + 96 * u], [300 + 58 * u, chin + 96 * u], [300 + 58 * u, chin + 112 * u], [300 - 58 * u, chin + 112 * u]], "#e8ecf0", 2.4 * u); };
export const himLook = (p, m) => { beard(p, m); beanie(p, m); };
export const bakerLook = (p, m) => { beard(p, m); beanie(p, m); };
/** fur-lined hood collar for her parka */
export const herLook = (p, m) => {};
// ---------- held ----------
export const mug = (p, hx, hy, u) => { p.poly([[hx - 22 * u, hy - 52 * u], [hx + 22 * u, hy - 52 * u], [hx + 20 * u, hy + 4 * u], [hx - 20 * u, hy + 4 * u]], "#ffd21a", 3.6 * u);
  p.ell(hx + 28 * u, hy - 24 * u, 12 * u, 16 * u, "#ffd21a", 3.6 * u); p.ell(hx, hy - 52 * u, 22 * u, 6 * u, "#5a3018", 2.4 * u); };
export const cup = (p, hx, hy, u) => { p.poly([[hx - 18 * u, hy - 44 * u], [hx + 18 * u, hy - 44 * u], [hx + 15 * u, hy + 4 * u], [hx - 15 * u, hy + 4 * u]], "#d8dce4", 3.4 * u); p.ell(hx, hy - 44 * u, 18 * u, 5 * u, "#6a3a1a", 2 * u); };
export const brush = (p, hx, hy, u) => { p.band([[hx, hy + 14 * u], [hx + 10 * u, hy - 46 * u]], "#a8703a", 7 * u, 2.4 * u, "round");
  p.poly([[hx + 2 * u, hy - 46 * u], [hx + 22 * u, hy - 44 * u], [hx + 20 * u, hy - 78 * u], [hx + 6 * u, hy - 80 * u]], "#ffe8a0", 3 * u); };
export const radio = (p, hx, hy, u) => { p.poly([[hx - 14 * u, hy - 44 * u], [hx + 14 * u, hy - 44 * u], [hx + 14 * u, hy + 8 * u], [hx - 14 * u, hy + 8 * u]], "#2a2a34", 3 * u); p.band([[hx + 8 * u, hy - 44 * u], [hx + 8 * u, hy - 76 * u]], "#2a2a34", 5 * u, 0); p.ell(hx, hy - 28 * u, 8 * u, 6 * u, "#ffd21a", 0); };
// ---------- effect cards ----------
/** brine spray fan from one nozzle (300x300 card, nozzle at top centre), t phase */
export const spray = (t) => (p) => { const g = p.g; g.globalAlpha = 0.85;
  for (let i = 0; i < 9; i++) { const a = -0.5 + i * 0.125, L = 290 / Math.cos(a); p.band([[150, 8], [150 + Math.sin(a) * L, 8 + Math.cos(a) * L]], i % 2 ? "#cfeaff" : "#ffffff", 6, 0); } p.ell(150, 292, 140, 8, "rgba(220,240,255,0.6)", 0);
  for (let i = 0; i < 10; i++) { const k = (t + i * 0.1) % 1, a = -0.5 + ((i * 37) % 10) * 0.1; p.ell(150 + Math.sin(a) * 240 * k, 20 + Math.cos(a) * 250 * k, 6, 6, "#e8f6ff", 0); }
  g.globalAlpha = 1; };
/** falling snow sheet (600x1000): t phase, n flakes */
export const flakes = (t, n = 50, s = 1) => (p) => { for (let i = 0; i < n; i++) { const x = (i * 137 + 40 * Math.sin(t * 6.28 + i)) % 600, y = ((i * 251 + t * 1000) % 1100) - 50, r = (5 + (i % 4) * 3) * s;
  p.ell((x + 600) % 600, y, r, r, "#ffffff", 0); } };
export const sparkle = (t) => (p) => { const k = Math.sin(Math.PI * t); p.poly([[100, 100 - 80 * k], [112, 88], [100 + 80 * k, 100], [112, 112], [100, 100 + 80 * k], [88, 112], [100 - 80 * k, 100], [88, 88]], "#fff6c0", 5); };
export const label = (s, bg = "#14141c", fg = "#ffd21a") => (p) => { p.poly([[10, 10], [590, 10], [590, 190], [10, 190]], bg, 8); txt(p, s, 300, 104, 100, fg, 0, "Arial Black, sans-serif"); };
/** snow chunks flying (400x400), t phase */
export const chunks = (t) => (p) => { for (let i = 0; i < 8; i++) { const a = i * 0.8, r = 40 + 150 * t; p.ell(200 + Math.cos(a) * r, 220 - Math.sin(a) * r * 0.8 - 60 * t, 18 - 8 * t, 14 - 6 * t, "#ffffff", 4); } };
export { txt, shade, INK };
