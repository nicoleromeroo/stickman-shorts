// First word props: YOU today (hoodie) and YOU in 1969 (white shirt + telephone headset), the colleague in the other city,
// phone (glow / loading spinner), the viral post (generic, no app logo), router, key-cap letters. All own designs.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#7a5ad8", "#2f3a52", "#3a2418", "#e8b48a", { buttons: "#5a40a8" });
export const YOU69 = C("#f4f1ea", "#3a4a6a", "#3a2418", "#e8b48a", { buttons: "#8a94a8", boots: "#3a2a22" });
export const MATE = C("#c8843a", "#4a4038", "#1c1418", "#a8714c", { buttons: "#f0d9a0", boots: "#2c2622" });
/** telephone headset (after-callback) */
export const headset = (p, m) => { const { hc, H, u } = m; p.arc(300, hc + 2 * u, H.a * 1.06, H.b * 1.1, 200, 340, 6 * u); p.ell(300 - H.a * 0.98, hc + 4 * u, 9 * u, 13 * u, "#2c2c34", 3.2 * u); p.stroke([[300 - H.a * 0.98, hc + 12 * u], [300 - H.a * 0.55, hc + H.b * 0.72]], 3.4 * u); p.ell(300 - H.a * 0.5, hc + H.b * 0.74, 6 * u, 5 * u, "#2c2c34", 2.4 * u); };
/** phone in the hand; glow 0..1; spin = loading spinner angle (null = plain screen) */
export const phoneHeld = (glow = 0, spin = null) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 60 + 45 * glow, 72 + 45 * glow, `rgba(190,225,255,${0.2 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#bfe8ff", 0);
  if (spin == null) { p.poly([[hx - 20, hy - 14], [hx - 4, hy - 26], [hx + 20, hy - 18], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#f08a5a", 0); p.ell(hx + 6, hy - 46, 7, 7, "#ffe066", 0); }
  else { for (let i = 0; i < 8; i++) { const a = spin + i * 0.785, k = 0.25 + 0.75 * (i / 7); p.ell(hx + 12 * Math.cos(a), hy - 29 + 12 * Math.sin(a), 3.4 * k + 1, 3.4 * k + 1, "#3a4a6a", 0); } }
};
/** router held in front, shaken */
export const router = (p, hx, hy, u) => { const x = hx, y = hy - 4 * u; for (const s of [-1, 1]) p.stroke([[x + s * 22 * u, y - 10 * u], [x + s * 30 * u, y - 52 * u]], 4.5 * u, "#e4e0dc"); p.poly([[x - 40 * u, y - 12 * u], [x + 40 * u, y - 12 * u], [x + 44 * u, y + 12 * u], [x - 44 * u, y + 12 * u]], "#f4f1ea", 3.6 * u); for (let i = 0; i < 4; i++) p.dot(x - 22 * u + i * 14 * u, y + 2 * u, 3 * u, i === 3 ? "#ff5a4a" : "#3ad07a"); };
/** the viral post on a big phone (card 600x1000). n = views shown */
export const bigPhone = (n) => (p) => {
  p.poly([[60, 40], [540, 40], [540, 960], [60, 960]], "#2e2b2a", 14); p.poly([[92, 100], [508, 100], [508, 900], [92, 900]], "#f6f4fa", 0);
  p.ell(160, 180, 40, 40, "#8a94a8", 5); p.poly([[220, 158], [430, 158], [430, 178], [220, 178]], "#b8bccc", 0); p.poly([[220, 190], [350, 190], [350, 206], [220, 206]], "#d4d6e0", 0);
  txt(p, "THE INTERNET", 300, 300, 62, "#d8283a", 0, BLK); txt(p, "SHUTS DOWN", 300, 372, 62, "#d8283a", 0, BLK); txt(p, "THIS WEEK!!", 300, 444, 62, "#d8283a", 0, BLK);
  for (let i = 0; i < 3; i++) p.poly([[120, 520 + i * 44], [480 - i * 60, 520 + i * 44], [480 - i * 60, 540 + i * 44], [120, 540 + i * 44]], "#d4d6e0", 0);
  p.poly([[110, 700], [490, 700], [490, 860], [110, 860]], "#ffe8a0", 6);
  p.ell(170, 780, 34, 20, "#ffffff", 5); p.ell(170, 780, 12, 12, INK, 0);
  txt(p, n.toLocaleString("en-US"), 330, 782, n >= 1e6 ? 54 : 60, INK, 0, BLK);
};
/** key-cap letter card 200x200; state: 0 normal, 1 arrived (green rim), 2 broken (red, cracked) */
export const keycap = (ch, state = 0) => (p) => {
  const rim = ["#ffe066", "#7af0a0", "#ff5a4a"][state];
  p.ell(100, 100, 96, 96, `rgba(255,236,140,${state === 2 ? 0 : 0.35})`, 0);
  p.poly([[26, 30], [174, 30], [180, 168], [20, 168]], "#2a2440", 10); p.poly([[36, 40], [164, 40], [168, 150], [32, 150]], "#3c3460", 0);
  txt(p, ch, 100, 102, 112, rim, 0, BLK);
  if (state === 2) { p.stroke([[60, 36], [92, 84], [74, 110], [118, 160]], 7, "#14101a"); p.stroke([[150, 44], [128, 92]], 6, "#14101a"); }
};
export const spark = () => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 22 : 90; a.push([100 + r * Math.sin(t), 100 - r * Math.cos(t)]); } p.poly(a, "#ffe680", 8); };
export const sweat = () => (p) => p.poly([[50, 8], [78, 70], [50, 98], [22, 70]], "#8ad0ff", 9);
export const check = () => (p) => { p.ell(100, 100, 86, 86, "#3ad07a", 10); p.stroke([[56, 104], [88, 136], [148, 70]], 20, "#ffffff"); };
export const wifi = (k = 3) => (p) => { for (let i = 0; i < 3; i++) { const r = 40 + i * 40; p.arc(150, 190, r, r, 225, 315, 22, i < k ? "#ffffff" : "#6a6a80"); } p.ell(150, 186, 16, 16, "#ffffff", 0); };
