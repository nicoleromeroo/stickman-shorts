// White-rails props: the painter (white overalls with paint splashes, short grey hair, yellow headband), the track worker
// (lime hi-vis, flat cap, white moustache, red face), held props (shovel, water bottle, roller handle stub), effect cards
// (heat shimmer, paint fleck, sweat drop, spark, dust puff, steam, burst, cool sparkle, stretch arrows, hand, petal, bird).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const HER = C("#f8f8f4", "#eeeeea", "#d4d4da", "#7a4a2e", { buttons: "#c8c8d0", boots: "#5a4a40" });
export const HIM = C("#c8ea2a", "#3a4a7a", "#8a7a6a", "#f2a88e", { hat: "cap", cap: "#5a4a3a", build: "stout", moustache: "#f0ece4", buttons: "#8aa020", boots: "#2a2a2a" });
/** paint splashes on her overalls + yellow headband */
export const herLook = (p, m) => { const { u, chin, HH, crown } = m;
  for (const [dx, dy, r, c] of [[-40, 0.3, 7, "#c8d0e0"], [30, 0.5, 9, "#ffd21a"], [-20, 0.75, 6, "#c8d0e0"], [45, 0.85, 5, "#ffd21a"], [10, 0.2, 5, "#c8d0e0"]]) p.ell(300 + dx * u, chin + dy * HH, r * u, r * u * 0.8, c, 0);
  p.band([[300 - 52 * u, crown + 0.36 * HH], [300 + 52 * u, crown + 0.36 * HH]], "#ffc21a", 10 * u, 3 * u, "round"); };
/** hi-vis reflective stripes */
export const hiVis = (p, m) => { const { u, chin, HH } = m; const y = chin + 0.5 * HH;
  p.band([[300 - 70 * u, y], [300 + 70 * u, y]], "#eef2f2", 9 * u, 0); p.band([[300 - 70 * u, y + 24 * u], [300 + 70 * u, y + 24 * u]], "#eef2f2", 9 * u, 0); };
/** long shovel, he leans on it: shaft from above the hand to the ground, blade at the bottom */
export const shovel = (p, hx, hy, u) => { p.band([[hx + 4 * u, hy - 60 * u], [hx + 30 * u, hy + 330 * u]], "#b07a3e", 9 * u, 3 * u, "round");
  p.band([[hx - 14 * u, hy - 62 * u], [hx + 22 * u, hy - 58 * u]], "#3a3a40", 9 * u, 3 * u, "round");
  p.poly([[hx + 6 * u, hy + 320 * u], [hx + 56 * u, hy + 322 * u], [hx + 58 * u, hy + 400 * u], [hx + 30 * u, hy + 420 * u], [hx + 2 * u, hy + 398 * u]], "#8a94a4", 4 * u); };
/** shovel held up over the shoulder (he points at the rails) */
export const shovelUp = (p, hx, hy, u) => { p.band([[hx - 150 * u, hy + 120 * u], [hx + 60 * u, hy - 60 * u]], "#b07a3e", 9 * u, 3 * u, "round");
  p.poly([[hx + 50 * u, hy - 50 * u], [hx + 100 * u, hy - 104 * u], [hx + 128 * u, hy - 78 * u], [hx + 76 * u, hy - 26 * u]], "#8a94a4", 4 * u); };
export const bottle = (p, hx, hy, u) => { p.poly([[hx - 14 * u, hy - 60 * u], [hx + 14 * u, hy - 60 * u], [hx + 16 * u, hy + 20 * u], [hx - 16 * u, hy + 20 * u]], "#9ad8ff", 4 * u);
  p.poly([[hx - 8 * u, hy - 76 * u], [hx + 8 * u, hy - 76 * u], [hx + 8 * u, hy - 60 * u], [hx - 8 * u, hy - 60 * u]], "#2a6ad0", 3 * u); p.ell(hx - 5 * u, hy - 30 * u, 3 * u, 12 * u, "#ffffff", 0); };
/** short stub of the roller handle in her hands (the 3D handle continues it) */
export const grip = (p, hx, hy, u) => { p.band([[hx - 10 * u, hy - 20 * u], [hx + 12 * u, hy + 40 * u]], "#e8b02a", 9 * u, 3 * u, "round"); };
export const both = (...fs) => (p, m) => fs.forEach((fn) => fn && fn(p, m));
// ---------- effect cards ----------
/** heat shimmer: wavy translucent lines (600x300), t phase */
export const shimmer = (t, a = 0.6) => (p) => { const g = p.g; g.globalAlpha = a;
  for (let k = 0; k < 4; k++) { const y0 = 60 + k * 60, pts = []; for (let i = 0; i <= 24; i++) pts.push([30 + i * 22.5, y0 + 10 * Math.sin(i * 0.9 + t * 6.28 + k * 1.7)]); p.stroke(pts, 7, "#fff6e0"); } g.globalAlpha = 1; };
export const fleck = () => (p) => { p.ell(50, 50, 40, 32, "#ffffff", 6); };
export const sweat = () => (p) => { p.poly([[50, 6], [80, 60], [74, 84], [50, 94], [26, 84], [20, 60]], "#9ad8ff", 6); p.ell(42, 62, 6, 9, "#ffffff", 0); };
export const spark = (t) => (p) => { const k = 1 - t; p.stroke([[20, 180], [180, 20]], 14 * k + 2, "#ffe46a"); p.stroke([[40, 160], [150, 50]], 6 * k + 1, "#ffffff"); };
export const dust = (t) => (p) => { const g = p.g; g.globalAlpha = Math.min(1, 2 * (1 - t)); const k = 0.5 + 0.8 * t;
  for (const [x, y, r] of [[200, 170, 70], [130, 150, 50], [270, 140, 56], [210, 110, 44]]) p.ell(200 + (x - 200) * k, 150 + (y - 150) * k, r * k, r * k * 0.8, "#e8d0a0", 6); g.globalAlpha = 1; };
export const steamUp = (t) => (p) => { const g = p.g; g.globalAlpha = 0.9 * Math.sin(Math.PI * t);
  for (let i = 0; i < 3; i++) { const x = 70 + i * 80, pts = []; for (let j = 0; j <= 10; j++) pts.push([x + 16 * Math.sin(j * 0.9 + t * 9 + i), 380 - j * 34]); p.stroke(pts, 10, "#ffffff"); } g.globalAlpha = 1; };
export const sparkle = (t, col = "#bfe8ff") => (p) => { const k = Math.sin(Math.PI * t); p.poly([[100, 100 - 90 * k], [112, 88], [100 + 90 * k, 100], [112, 112], [100, 100 + 90 * k], [88, 112], [100 - 90 * k, 100], [88, 88]], col, 5); };
/** double arrow ←→ (400x160) */
export const stretch = (k = 1) => (p) => { const w = 150 * k; p.band([[200 - w, 80], [200 + w, 80]], "#ffffff", 22, 6); p.poly([[200 - w - 40, 80], [200 - w + 10, 30], [200 - w + 10, 130]], "#ffffff", 6); p.poly([[200 + w + 40, 80], [200 + w - 10, 30], [200 + w - 10, 130]], "#ffffff", 6); };
/** a hand reaching in from the bottom right, palm down, fingers at (150,170) of 700x700; sleeve colour */
export const hand = (sleeve = "#2a8ad8", skin = "#e8b48a", spread = 0) => (p) => {
  p.poly([[440, 420], [600, 330], [700, 480], [700, 700], [560, 700]], sleeve, 14);
  p.ell(380, 330, 150, 105, skin, 14);
  for (let i = 0; i < 4; i++) { const a = -0.55 + i * 0.2 + spread * (i - 1.5) * 0.08; p.band([[330 + i * 10, 300 + i * 28], [330 + i * 10 - Math.cos(a) * 170, 300 + i * 28 + Math.sin(a) * 90]], skin, 50, 13, "round"); }
  p.band([[440, 420], [380, 470]], skin, 52, 13, "round"); };
export const burst = (t, col = "#ff7a3a") => (p) => { const k = Math.sin(Math.PI * Math.min(1, t * 1.4)); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; p.stroke([[200 + Math.cos(a) * 50 * k, 200 + Math.sin(a) * 50 * k], [200 + Math.cos(a) * 180 * k, 200 + Math.sin(a) * 180 * k]], 16, col); } };
export const petal = (seed) => (p) => { p.poly([[30, 50], [60, 20], [90, 50], [60, 80]], seed % 2 ? "#ffffff" : "#fff2a8", 5); };
export const bird = (t) => (p) => { const d = 30 * Math.sin(t * 6.28); p.stroke([[20, 100 - d], [100, 110], [180, 100 - d]], 12); };
export { txt, shade, INK };
