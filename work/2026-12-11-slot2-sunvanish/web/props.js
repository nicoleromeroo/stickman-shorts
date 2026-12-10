// Sun-vanish what-if props: glowing phone, ball on a string, thermometer, microbes, sparkle, frost puff, cast.
// All own designs: no logos, no brands.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** phone held in the hand, screen glowing (glow 0..1 adds a halo) */
export const phoneHeld = (glow = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 70 + 50 * glow, 80 + 50 * glow, `rgba(170,230,255,${0.25 + 0.35 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], glow > 0.5 ? "#e8fbff" : "#8fd0f0", 0);
  p.stroke([[hx - 14, hy - 50], [hx + 14, hy - 50]], 4, "#5a90c0"); p.stroke([[hx - 14, hy - 34], [hx + 8, hy - 34]], 4, "#5a90c0");
  p.ell(hx, hy - 10, 10, 10, "#ff8a7a", 0);
};
/** ball string grip in the raised hand (the ball itself is a 3D sphere) */
export const gripHeld = (p, hx, hy) => { p.ell(hx, hy - 10, 16, 16, "#f4f1ea", 4); };
/** thermometer 300x900; v 0..1 = liquid level */
export const thermo = (v) => (p) => {
  p.poly([[110, 60], [190, 60], [190, 720], [110, 720]], "#fbf7ec", 8);
  p.ell(150, 60, 40, 30, "#fbf7ec", 8, 180, 360);
  p.ell(150, 780, 80, 80, "#4aa8ff", 8);
  const top = 700 - 600 * v;
  p.poly([[128, top], [172, top], [172, 740], [128, 740]], "#4aa8ff", 0);
  for (let i = 0; i < 8; i++) p.stroke([[190, 120 + i * 75], [230, 120 + i * 75]], 6, INK);
  p.ell(132, 760, 18, 22, "#bfe2ff", 0);
};
/** cute microbe 400x400; seed picks colour/shape */
export const microbe = (seed = 0, t = 0) => (p) => {
  const cols = ["#ff8ac8", "#9be36a", "#ffd24a", "#8ad8ff"];
  const c = cols[seed % 4], pts = [];
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; const r = 120 + 14 * Math.sin(a * 3 + seed + t * 6.28); pts.push([200 + Math.cos(a) * r * (seed % 2 ? 1.25 : 1), 210 + Math.sin(a) * r * 0.85]); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + t; p.stroke([[200 + Math.cos(a) * 125, 210 + Math.sin(a) * 100], [200 + Math.cos(a) * 170, 210 + Math.sin(a) * 140]], 8, shade(c, 0.7)); }
  p.poly(pts, c, 8);
  p.ell(200, 210, 50, 40, shade(c, 1.15), 0);
  p.ell(165, 185, 18, 24, "#fbf7ec", 4); p.ell(235, 185, 18, 24, "#fbf7ec", 4);
  p.ell(168, 190, 8, 11, INK, 0); p.ell(238, 190, 8, 11, INK, 0);
  p.arc(200, 238, 30, 18, 20, 160, 6);
};
/** 4-point sparkle 400x400 */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 7);
};
/** frost crystal 300x300 */
export const frost = (seed = 0) => (p) => {
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + seed; p.band([[150, 150], [150 + Math.cos(a) * 120, 150 + Math.sin(a) * 120]], "#e8f6ff", 16, 0); }
  p.ell(150, 150, 30, 30, "#e8f6ff", 5);
};
/** dark vent smoke 600x600 */
export const smoke = (t) => (p) => {
  const g = p.g, k = 0.6 + 0.5 * t; g.globalAlpha = 1 - 0.8 * t;
  for (const [x, y, r] of [[240, 330, 110], [340, 290, 120], [300, 380, 100], [380, 360, 90]]) p.ell(x, y, r * k, r * k * 0.85, "#3a4250", 6);
  g.globalAlpha = 1;
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#4aa8e0", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#2a78b0" });
export const JOGGER = C("#e2453c", "#2a2a34", "#c8862a", "#f2d0a8", { hat: "cap", cap: "#ffcc33" });
export const WALKER = C("#9be36a", "#4a4a5a", "#5a3a22", "#c99067");
export { txt, shade, INK };
