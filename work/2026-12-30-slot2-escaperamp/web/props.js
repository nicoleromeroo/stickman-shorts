// Escape-ramp props: the road builder (older man, yellow hard hat, green jacket with hi-vis stripes, grey moustache),
// the trucker (younger, red cap, red-black checked shirt, jeans, ginger moustache), a beach runner; held props and effect cards
// (brake smoke, wisp, gravel spray, pebble, spark, dust, sand puff, boot, sweat, exhaust puff, bird).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, skin, extra = {}) => ({ jacket, pants, boots: "#4a3426", buttons: shade(jacket, 0.7), hat: "hair", hair: "#3a2a22", skin, build: "adult", ...extra });
export const BUILDER = C("#3a8a4a", "#4a4a5a", "#e8b890", { hat: "cap", cap: "#ffd21a", moustache: "#d8d4cc", build: "stout", boots: "#6a4a2a" });
export const TRUCKER = C("#d8302a", "#3a5a9a", "#f6c8a8", { hat: "cap", cap: "#c8201a", moustache: "#d86a2a", buttons: "#2a1a1a" });
export const RUNNER = C("#ff7ab0", "#2ab0c8", "#8a5a3a", { hat: "hair", hair: "#1a1214", boots: "#8a5a3a" });
/** hi-vis stripes on the builder's jacket */
export const hiVis = (p, m) => { const { u, chin, HH } = m; const y = chin + 0.5 * HH;
  p.band([[300 - 70 * u, y], [300 + 70 * u, y]], "#f2f04a", 9 * u, 0); p.band([[300 - 70 * u, y + 24 * u], [300 + 70 * u, y + 24 * u]], "#f2f04a", 9 * u, 0); };
/** checked shirt (dark lines) for the trucker */
export const checks = (p, m) => { const { u, chin, HH } = m; const g = p.g; g.save(); g.globalAlpha = 0.55;
  for (let i = -3; i <= 3; i++) p.band([[300 + i * 22 * u, chin + 0.15 * HH], [300 + i * 22 * u, chin + 1.15 * HH]], "#2a1414", 4 * u, 0);
  for (let j = 0; j < 5; j++) p.band([[300 - 72 * u, chin + (0.25 + j * 0.2) * HH], [300 + 72 * u, chin + (0.25 + j * 0.2) * HH]], "#2a1414", 4 * u, 0); g.restore(); };
export const both = (...fs) => (p, m) => fs.forEach((fn) => fn && fn(p, m));
// ---------- effect cards ----------
/** brake smoke puff (400x300), t 0..1 grows and fades */
export const smoke = (t, col = "#d8d4dc") => (p) => { const g = p.g; g.globalAlpha = Math.max(0, Math.min(1, 1.6 * (1 - t))); const k = 0.4 + 0.9 * t;
  for (const [x, y, r] of [[200, 170, 80], [120, 160, 56], [280, 150, 62], [200, 110, 52]]) p.ell(200 + (x - 200) * k, 150 + (y - 150) * k, r * k, r * k * 0.8, col, 6); g.globalAlpha = 1; };
export const wisp = (t) => (p) => { const g = p.g; g.globalAlpha = 0.8 * Math.sin(Math.PI * t); const pts = []; for (let j = 0; j <= 10; j++) pts.push([100 + 18 * Math.sin(j * 0.9 + t * 8), 380 - j * 34]); p.stroke(pts, 12, "#e8e4ec"); g.globalAlpha = 1; };
/** gravel spray fan (500x300): pebbles flung up and back */
export const spray = (t, seed = 0) => (p) => { for (let i = 0; i < 16; i++) { const a = 0.4 + (i / 16) * 2.3, d = 60 + 220 * ((t + i * 0.37 + seed * 0.13) % 1);
  const x = 250 + Math.cos(a) * d, y = 280 - Math.sin(a) * d * 0.9 + 0.002 * d * d; const r = 7 + (i % 3) * 4; p.ell(x, y, r, r * 0.8, ["#efe6d2", "#d8ccb4", "#c8b89c"][i % 3], 4); } };
export const pebble = (seed) => (p) => { p.ell(50, 50, 38, 30, ["#efe6d2", "#d8ccb4", "#c8b89c", "#f6f0e2"][seed % 4], 6); };
export const spark = (t) => (p) => { const k = 1 - t; p.stroke([[20, 180], [180, 20]], 14 * k + 2, "#ffe46a"); p.stroke([[40, 160], [150, 50]], 6 * k + 1, "#ffffff"); };
export const dust = (t, col = "#e8c8a0") => (p) => { const g = p.g; g.globalAlpha = Math.min(1, 2 * (1 - t)); const k = 0.5 + 0.8 * t;
  for (const [x, y, r] of [[200, 170, 70], [130, 150, 50], [270, 140, 56], [210, 110, 44]]) p.ell(200 + (x - 200) * k, 150 + (y - 150) * k, r * k, r * k * 0.8, col, 6); g.globalAlpha = 1; };
export const exhaust = (t) => (p) => { const g = p.g; g.globalAlpha = Math.max(0, 1 - t); const k = 0.5 + t; p.ell(100, 100, 50 * k, 40 * k, "#5a5660", 5); g.globalAlpha = 1; };
/** work boot seen from the side, sole at the bottom (400x300) */
export const boot = () => (p) => { p.poly([[90, 40], [190, 40], [200, 170], [340, 190], [360, 250], [80, 250]], "#6a4a2a", 8); p.poly([[70, 245], [370, 245], [370, 280], [70, 280]], "#2a2026", 6);
  p.band([[120, 90], [190, 90]], "#d8c8a0", 6, 2); p.band([[120, 130], [195, 130]], "#d8c8a0", 6, 2); p.poly([[60, 0], [220, 0], [200, 50], [80, 50]], "#3a5a9a", 6); };
export const sweat = () => (p) => { p.poly([[50, 6], [80, 60], [74, 84], [50, 94], [26, 84], [20, 60]], "#9ad8ff", 6); p.ell(42, 62, 6, 9, "#ffffff", 0); };
export const shakeLines = () => (p) => { for (const s of [-1, 1]) { p.stroke([[300 + s * 220, 300], [300 + s * 250, 340], [300 + s * 220, 380]], 10); p.stroke([[300 + s * 250, 420], [300 + s * 280, 460], [300 + s * 250, 500]], 10); } };
export const bird = (t) => (p) => { const d = 30 * Math.sin(t * 6.28); p.stroke([[20, 100 - d], [100, 110], [180, 100 - d]], 12); };
export { txt, shade, INK };
