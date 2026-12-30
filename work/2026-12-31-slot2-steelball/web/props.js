// Steel-ball props: the engineer (navy blazer, white hard hat, long black braid), the rival tower owner (pink suit, bald, gold watch),
// diners, a waiter, a playground parent + kid; held props (wine glass, soup spoon, tray, Christmas bauble, walkie-talkie) and effect cards
// (rain, wind streak, soup ripple, seasick swirl, arrows, sweat, lightning, sparkle, bird).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, skin, extra = {}) => ({ jacket, pants, boots: "#2a2a30", buttons: shade(jacket, 0.7), hat: "hair", hair: "#1a1214", skin, build: "adult", ...extra });
export const HER = C("#24346a", "#2a2a3a", "#b07a52", { buttons: "#ffd21a", hair: "#141016" });
export const HIM = C("#ff6aa8", "#ff6aa8", "#f2c0a0", { hat: null, build: "stout", buttons: "#ffffff", boots: "#3a2a2a" });
export const HIMG = { ...HIM, skin: "#b8d88a" };
export const WAITER = C("#ffffff", "#1a1a22", "#e8b890", { hair: "#3a2a1a", buttons: "#1a1a22" });
export const WAITERG = { ...WAITER, skin: "#b8d88a" };
export const DINERS = [C("#2a8a6a", "#3a3a4a", "#f2c8a8", { hair: "#c86a2a" }), C("#ffd21a", "#3a3a5a", "#7a4a2e", { hair: "#1a1214" }), C("#7a4ad8", "#2a2a3a", "#e8b890", { hair: "#d8c8a0" }),
  C("#e85a3a", "#3a4a6a", "#c89070", { hat: null, build: "stout" }), C("#3a8ad8", "#4a3a3a", "#f6d0b0", { hair: "#5a3a22" }), C("#ff8ac8", "#2a2a3a", "#a06a48", { hair: "#2a1a14" })];
export const green = (o) => ({ ...o, skin: "#b8d88a" });
export const PARENT = C("#ff9a2a", "#3a5a9a", "#e8b890", { hair: "#8a5a2a" });
export const KID = C("#2ac8a0", "#3a3a5a", "#7a4a2e", { build: "kid", hair: "#1a1214" });
/** hard hat + braid over the right shoulder (after-callback) */
export const herLook = (p, m) => { const { u, hc, H } = m, top = hc - H.b;
  const pts = []; for (let i = 0; i <= 8; i++) pts.push([300 + H.a * 0.75 + 10 * u * Math.sin(i * 0.9), hc + 0.2 * H.b + i * 0.16 * H.b]);
  for (let i = 0; i < pts.length; i++) p.ell(pts[i][0], pts[i][1], 11 * u, 13 * u, "#141016", 3.2 * u);
  p.ell(pts[8][0], pts[8][1] + 12 * u, 6 * u, 5 * u, "#ffd21a", 2.6 * u);
  p.ell(300, top + 0.42 * H.b, H.a * 1.02, H.b * 0.62, "#ffffff", 4.2 * u, 180, 360);
  p.poly([[300 - H.a * 1.18, top + 0.42 * H.b], [300 + H.a * 1.18, top + 0.42 * H.b], [300 + H.a * 1.1, top + 0.56 * H.b], [300 - H.a * 1.1, top + 0.56 * H.b]], "#ececf0", 3.6 * u);
  p.band([[300, top - 0.18 * H.b], [300, top + 0.4 * H.b]], "#d8dce4", 7 * u, 0); };
/** gold watch + white shirt collar for him */
export const himLook = (p, m) => { const { u, chin } = m; p.poly([[300 - 22 * u, chin + 2 * u], [300, chin + 30 * u], [300 + 22 * u, chin + 2 * u]], "#ffffff", 3 * u); p.poly([[296 - 6 * u, chin + 22 * u], [304 + 6 * u, chin + 22 * u], [300, chin + 60 * u]], "#ffd21a", 2.4 * u); };
export const bowTie = (p, m) => { const { u, chin } = m; p.poly([[300, chin + 10 * u], [282 * 1 - 0 * u, chin + 2 * u], [282, chin + 20 * u]], "#1a1a22", 2 * u); p.poly([[300, chin + 10 * u], [318, chin + 2 * u], [318, chin + 20 * u]], "#1a1a22", 2 * u); };
export const both = (...fs) => (p, m) => fs.forEach((fn) => fn && fn(p, m));
// ---------- held ----------
export const wineGlass = (p, hx, hy, u) => { p.poly([[hx - 20 * u, hy - 70 * u], [hx + 20 * u, hy - 70 * u], [hx + 14 * u, hy - 36 * u], [hx - 14 * u, hy - 36 * u]], "#e8f4ff", 3.4 * u);
  p.poly([[hx - 16 * u, hy - 56 * u], [hx + 16 * u, hy - 56 * u], [hx + 13 * u, hy - 38 * u], [hx - 13 * u, hy - 38 * u]], "#9a1a3a", 0); p.band([[hx, hy - 36 * u], [hx, hy + 6 * u]], "#e8f4ff", 5 * u, 2.4 * u); p.band([[hx - 14 * u, hy + 8 * u], [hx + 14 * u, hy + 8 * u]], "#e8f4ff", 5 * u, 2.4 * u); };
export const spoon = (p, hx, hy, u) => { p.band([[hx, hy + 10 * u], [hx + 6 * u, hy - 50 * u]], "#d8dce4", 6 * u, 2.4 * u, "round"); p.ell(hx + 7 * u, hy - 60 * u, 10 * u, 13 * u, "#d8dce4", 3 * u); };
export const tray = (p, hx, hy, u) => { p.ell(hx + 10 * u, hy - 8 * u, 74 * u, 12 * u, "#c8ccd8", 3.6 * u); p.ell(hx - 18 * u, hy - 26 * u, 18 * u, 12 * u, "#ffffff", 3 * u); p.ell(hx + 34 * u, hy - 30 * u, 14 * u, 18 * u, "#e8f4ff", 3 * u); };
export const bauble = (p, hx, hy, u) => { p.band([[hx, hy - 16 * u], [hx, hy - 30 * u]], "#c8a040", 3 * u, 0); p.ell(hx, hy + 12 * u, 26 * u, 26 * u, "#f2b62a", 3.6 * u); p.ell(hx - 9 * u, hy + 2 * u, 7 * u, 5 * u, "#fff4c0", 0);
  p.poly([[hx - 8 * u, hy - 18 * u], [hx + 8 * u, hy - 18 * u], [hx + 8 * u, hy - 12 * u], [hx - 8 * u, hy - 12 * u]], "#c8a040", 2 * u); };
export const radio = (p, hx, hy, u) => { p.poly([[hx - 14 * u, hy - 44 * u], [hx + 14 * u, hy - 44 * u], [hx + 14 * u, hy + 8 * u], [hx - 14 * u, hy + 8 * u]], "#2a2a34", 3 * u); p.band([[hx + 8 * u, hy - 44 * u], [hx + 8 * u, hy - 76 * u]], "#2a2a34", 5 * u, 0); p.ell(hx, hy - 28 * u, 8 * u, 6 * u, "#ffd21a", 0); };
// ---------- effect cards ----------
/** rain sheet (600x1000): slanted streaks, t phase, a density/angle */
export const rain = (t, a = 0.35, n = 40) => (p) => { const g = p.g; g.globalAlpha = 0.65; for (let i = 0; i < n; i++) { const x = ((i * 137) % 600), y = ((i * 251 + t * 1000) % 1100) - 100, L = 60 + (i % 3) * 30;
  p.band([[x, y], [x + L * a, y + L]], "#e8f0ff", 3.2, 0); } g.globalAlpha = 1; };
export const streak = (t) => (p) => { const g = p.g; g.globalAlpha = Math.sin(Math.PI * t) * 0.85; for (let i = 0; i < 4; i++) { const y = 40 + i * 60, x0 = 40 + ((i * 70) % 120); p.band([[x0, y], [x0 + 420, y + 8 * Math.sin(i + t * 6)]], "#ffffff", 7, 0); } g.globalAlpha = 1; };
/** soup ripple rings (flat, 400x400): k amplitude 0..1, t phase */
export const ripple = (k, t) => (p) => { const g = p.g; for (let i = 0; i < 4; i++) { const r = ((t + i / 4) % 1) * 180; g.globalAlpha = k * (1 - r / 180) * 0.9; g.strokeStyle = "#fff0d0"; g.lineWidth = 10; g.beginPath(); g.ellipse(200, 200, r, r, 0, 0, 7); g.stroke(); } g.globalAlpha = 1; };
export const swirl = (t) => (p) => { const pts = []; for (let i = 0; i < 40; i++) { const a = i * 0.45 + t * 6, r = 6 + i * 2.2; pts.push([150 + Math.cos(a) * r, 100 + Math.sin(a) * r * 0.5]); } p.stroke(pts, 7, "#7ac24a"); };
export const arrow = (dir, col = "#ffd21a") => (p) => { const s = dir; p.poly([[300 - s * 240, 130], [300 + s * 120, 130], [300 + s * 120, 70], [300 + s * 270, 160], [300 + s * 120, 250], [300 + s * 120, 190], [300 - s * 240, 190]], col, 8); };
export const sweat = () => (p) => { p.poly([[50, 6], [80, 60], [74, 84], [50, 94], [26, 84], [20, 60]], "#9ad8ff", 6); p.ell(42, 62, 6, 9, "#ffffff", 0); };
export const sparkle = (t) => (p) => { const k = Math.sin(Math.PI * t); p.poly([[100, 100 - 80 * k], [112, 88], [100 + 80 * k, 100], [112, 112], [100, 100 + 80 * k], [88, 112], [100 - 80 * k, 100], [88, 88]], "#fff6c0", 5); };
export const bolt = () => (p) => { p.poly([[160, 0], [60, 260], [130, 260], [70, 520], [240, 200], [160, 200], [230, 0]], "#fff8c0", 8); };
export const bird = (t) => (p) => { const d = 30 * Math.sin(t * 6.28); p.stroke([[20, 100 - d], [100, 110], [180, 100 - d]], 12); };
export const label = (s, bg = "#14141c", fg = "#ffd21a") => (p) => { p.poly([[10, 10], [590, 10], [590, 190], [10, 190]], bg, 8); txt(p, s, 300, 104, 110, fg, 0, "Arial Black, sans-serif"); };
export { txt, shade, INK };
