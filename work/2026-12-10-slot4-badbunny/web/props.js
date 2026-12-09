// Grocery-bagger props: phone, paper bag, apron, play counter, upload phone, gold #1 cards. All own designs:
// the artist is never drawn (a generic college kid in an apron), no app logos or UI copies, names in words only.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** phone held in the hand, screen glowing */
export const phoneHeld = (glow = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 70 + 40 * glow, 80 + 40 * glow, `rgba(160,230,255,${0.25 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#9be3c0", 0);
  for (let i = 0; i < 4; i++) p.stroke([[hx - 14, hy - 56 + i * 16], [hx + 14 - i * 4, hy - 56 + i * 16]], 4, "#3a8a6a");
};
/** brown paper grocery bag held in the hand */
export const bagHeld = (p, hx, hy) => {
  p.poly([[hx - 60, hy - 50], [hx + 60, hy - 50], [hx + 66, hy + 90], [hx - 66, hy + 90]], "#c89a5a", 6);
  p.stroke([[hx - 60, hy - 34], [hx + 60, hy - 34]], 4, "#a87a44");
  p.ell(hx - 20, hy - 60, 22, 18, "#e2453c", 4); p.poly([[hx + 8, hy - 100], [hx + 30, hy - 100], [hx + 30, hy - 48], [hx + 8, hy - 48]], "#ffcc33", 4);
  p.stroke([[hx + 44, hy - 90], [hx + 40, hy - 46]], 10, "#9be36a");
};
/** green apron drawn over the torso (after-callback) */
export const apron = (col = "#2f9a5a") => (p, m) => {
  const { H, u, chin, HH } = m, cx = 300, a = H.a;
  p.stroke([[cx - 0.32 * a, chin + 0.2 * HH], [cx - 0.12 * a, chin + 0.02 * HH]], 4 * u, shade(col, 0.8));
  p.stroke([[cx + 0.32 * a, chin + 0.2 * HH], [cx + 0.12 * a, chin + 0.02 * HH]], 4 * u, shade(col, 0.8));
  p.poly([[cx - 0.36 * a, chin + 0.18 * HH], [cx + 0.36 * a, chin + 0.18 * HH], [cx + 0.6 * a, chin + 1.5 * HH], [cx - 0.6 * a, chin + 1.5 * HH]], col, 4 * u);
  p.poly([[cx - 0.24 * a, chin + 0.75 * HH], [cx + 0.24 * a, chin + 0.75 * HH], [cx + 0.24 * a, chin + 1.0 * HH], [cx - 0.24 * a, chin + 1.0 * HH]], shade(col, 0.82), 3 * u);
  p.poly([[cx - 0.2 * a, chin + 0.3 * HH], [cx + 0.2 * a, chin + 0.3 * HH], [cx + 0.2 * a, chin + 0.45 * HH], [cx - 0.2 * a, chin + 0.45 * HH]], "#fbf7ec", 2 * u);
};
/** paper bag standing on the counter, 300x360 */
export const bag = (fill = 1) => (p) => {
  if (fill > 0.3) { p.ell(110, 70, 40, 34, "#e2453c", 5); p.poly([[150, 20], [190, 20], [190, 110], [150, 110]], "#ffcc33", 5); }
  if (fill > 0.7) p.stroke([[220, 30], [210, 110]], 18, "#9be36a");
  p.poly([[40, 90], [260, 90], [272, 350], [28, 350]], "#c89a5a", 7);
  p.stroke([[40, 120], [260, 120]], 5, "#a87a44");
};
/** big phone card 600x1100: an upload progress bar (no app UI), t 0..1 */
export const uploadPhone = (t = 0) => (p) => {
  p.poly([[60, 30], [540, 30], [540, 1070], [60, 1070]], "#26232a", 12);
  p.poly([[90, 110], [510, 110], [510, 990], [90, 990]], "#ff8a3a", 0);
  for (const [x, y] of [[230, 420], [370, 380]]) { p.ell(x, y, 46, 36, "#fbf7ec", 6); p.stroke([[x + 40, y], [x + 40, y - 170]], 14, "#fbf7ec"); }
  p.stroke([[270, 210], [410, 210]], 14, "#fbf7ec");
  p.poly([[130, 640], [470, 640], [470, 700], [130, 700]], "#7a3a14", 5);
  if (t > 0.01) p.poly([[134, 644], [134 + 332 * Math.min(1, t), 644], [134 + 332 * Math.min(1, t), 696], [134, 696]], "#fbf7ec", 0);
  txt(p, t >= 1 ? "POSTED!" : "UPLOADING", 300, 790, 62, "#fbf7ec", 0, BLK);
  p.ell(300, 1030, 26, 10, "#4a4650", 0);
};
/** play / stream counter 900x300 */
export const counter = (text, col = "#ffe066") => (p) => {
  p.poly([[20, 40], [880, 30], [890, 270], [14, 262]], "#241726", 10);
  txt(p, text, 452, 156, text.length > 11 ? 92 : 120, col, 0, BLK);
  p.poly([[60, 60], [120, 90], [60, 120]], "#9be36a", 0);
};
/** gold "#1" card with a year, 360x440 */
export const gold1 = (year) => (p) => {
  p.poly([[40, 40], [320, 30], [330, 400], [30, 410]], "#f2c23a", 10);
  p.poly([[70, 70], [290, 64], [296, 300], [66, 306]], "#ffe58a", 0);
  txt(p, "#1", 182, 190, 150, "#8a5a10", -0.03, BLK);
  txt(p, String(year), 182, 360, 70, INK, 0, BLK);
};
/** record contract with a pen, 400x300 */
export const contract = () => (p) => {
  p.poly([[50, 30], [350, 40], [340, 280], [40, 270]], "#fbf7ec", 8);
  for (let i = 0; i < 5; i++) p.stroke([[80, 80 + i * 30], [310 - (i % 2) * 40, 82 + i * 30]], 5, "#9aa0a8");
  p.stroke([[90, 240], [200, 228], [170, 250], [260, 236]], 6, "#2a4ad8");
  p.band([[260, 210], [360, 120]], "#241726", 14, 4);
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#e2453c", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#c0353a" });
export const BAGGER = C("#f4f1ea", "#2f3a52", "#1e1612", "#c99067", { boots: "#2a2226", buttons: "#d8d0c0" });
export const BAGGER2 = C("#f4f1ea", "#3a3a48", "#8a4a22", "#f2d0a8", { boots: "#2a2226", buttons: "#d8d0c0" });
export const BOSS = C("#2a2a38", "#2a2a38", "#2a1c14", "#d8a878", { build: "stout", buttons: "#c8a24a" });
export { txt, shade, INK };
