// Free-slew crane props: the crane driver (orange hi-vis, white hard hat, grey beard), the builder (navy coat, red hard hat,
// ginger moustache), the umbrella walker (green raincoat), held props, and effect cards (wind arrow, lightning, bolt, bird, leaf, sheet).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const HERO = C("#ff7a1a", "#2f3a5a", "#3a3030", "#8a5a3c", { buttons: "#f4f4f4", moustache: "#c8c4bc", boots: "#2a2a2a" });
export const RIVAL = C("#24346a", "#5a4a3a", "#c8642a", "#f2c8a8", { build: "stout", moustache: "#c8642a", boots: "#5a3a22" });
export const WALKER = C("#3aa86a", "#3a3a5a", "#2a1a16", "#d8a07a", { hat: "hair", hair: "#2a1a16" });
const hardHat = (col) => (p, m) => { const { u, crown, HH } = m, cx = 300, y = crown + 0.27 * HH;
  p.ell(cx, y - 2 * u, 50 * u, 44 * u, col, 4.5 * u, 180, 360);
  p.stroke([[cx, y - 44 * u], [cx, y - 4 * u]], 7 * u, shade(col, 0.8));
  p.band([[cx - 62 * u, y + 2 * u], [cx + 62 * u, y + 2 * u]], shade(col, 0.88), 11 * u, 4 * u, "round");
  p.ell(cx - 18 * u, y - 26 * u, 10 * u, 6 * u, shade(col, 1.3), 0); };
export const whiteHat = hardHat("#f6f6f2"), redHat = hardHat("#e0362a");
/** hi-vis stripes over the jacket */
export const hiVis = (p, m) => { const { u, chin, HH } = m; const y = chin + 0.55 * HH;
  p.band([[300 - 70 * u, y], [300 + 70 * u, y]], "#e8f0f0", 9 * u, 0); p.band([[300 - 70 * u, y + 22 * u], [300 + 70 * u, y + 22 * u]], "#e8f0f0", 9 * u, 0); };
export const both = (...fs) => (p, m) => fs.forEach((fn) => fn(p, m));
export const lunchbox = (p, hx, hy, u) => { p.stroke([[hx - 16 * u, hy + 2 * u], [hx - 16 * u, hy - 12 * u], [hx + 16 * u, hy - 12 * u], [hx + 16 * u, hy + 2 * u]], 5 * u);
  p.poly([[hx - 34 * u, hy], [hx + 34 * u, hy], [hx + 34 * u, hy + 48 * u], [hx - 34 * u, hy + 48 * u]], "#3a7ad0", 4 * u); };
export const chainHeld = (p, hx, hy, u) => { for (let i = 0; i < 6; i++) p.ell(hx - 6 * u + i * 3 * u, hy + i * 16 * u, 9 * u, 13 * u, "rgba(0,0,0,0)", 4.5 * u); };
export const padlockHeld = (p, hx, hy, u) => { p.arc(hx, hy - 30 * u, 16 * u, 18 * u, 180, 360, 7 * u); p.poly([[hx - 26 * u, hy - 30 * u], [hx + 26 * u, hy - 30 * u], [hx + 26 * u, hy + 10 * u], [hx - 26 * u, hy + 10 * u]], "#e8b52a", 4 * u); };
export const keyHeld = (p, hx, hy, u) => { p.ell(hx, hy - 30 * u, 13 * u, 13 * u, "#e8b52a", 4 * u); p.band([[hx, hy - 18 * u], [hx, hy + 16 * u]], "#e8b52a", 7 * u, 3 * u); };
// ---------- effect cards ----------
/** big white wind arrow, pointing up in the canvas (flat card: canvas up = -z at rotY 0), 300x600 */
export const windArrow = (k = 1) => (p) => { const w = 46 * k; p.band([[150, 580], [150, 170]], "#ffffff", w, 9); p.poly([[40, 200], [260, 200], [150, 20]], "#ffffff", 9); };
/** wind streaks (standing card) 600x200 */
export const streak = (t) => (p) => { const g = p.g; g.globalAlpha = 0.85 * Math.sin(Math.PI * t); for (const [y, l] of [[40, 380], [100, 520], [160, 300]]) p.stroke([[560 - l, y], [560, y]], 10, "#f4f6ff"); g.globalAlpha = 1; };
export const lightning = () => (p) => { p.poly([[230, 0], [150, 330], [240, 330], [120, 760], [330, 260], [230, 260], [330, 0]], "#fff6b0", 10); };
export const bolt = () => (p) => { p.poly([[40, 70], [160, 70], [160, 130], [40, 130]], "#9aa4b4", 7); p.poly([[20, 50], [60, 50], [60, 150], [20, 150]], "#7a8494", 7); };
export const bird = (t) => (p) => { const d = 30 * Math.sin(t * 6.28); p.stroke([[20, 100 - d], [100, 110], [180, 100 - d]], 12); };
export const sheet = (col) => (p) => { p.poly([[30, 40], [370, 20], [380, 260], [20, 280]], col, 9); };
export const click = () => (p) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p.stroke([[200 + Math.cos(a) * 80, 200 + Math.sin(a) * 80], [200 + Math.cos(a) * 170, 200 + Math.sin(a) * 170]], 16, "#fff3b0"); } };
export { txt, shade, INK };
