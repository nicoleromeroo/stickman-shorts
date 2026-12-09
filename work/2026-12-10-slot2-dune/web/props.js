// Dune / beach-grass props: cinema ticket, grass tuft, "NOT PUBLISHED" stamp, thought bubbles (dunes, sand planet),
// rejection letter, sand grains, counter. All own designs: no film imagery, sandworms, costumes, logos or book covers.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** cinema ticket held in the hand */
export const ticketHeld = (p, hx, hy) => {
  p.poly([[hx - 70, hy - 70], [hx + 70, hy - 80], [hx + 76, hy - 8], [hx - 64, hy + 2]], "#ffcc33", 5);
  p.stroke([[hx + 30, hy - 76], [hx + 34, hy - 6]], 3, "#c8962a");
  txt(p, "DEC 18", hx - 18, hy - 38, 26, "#7a3a14", -0.06, BLK);
};
/** tuft of beach grass, 400x400 */
export const grassTuft = (seed = 1) => (p) => {
  p.ell(200, 360, 120, 26, "#e2c58a", 5);
  const blades = 9;
  for (let i = 0; i < blades; i++) {
    const a = -0.9 + (1.8 * i) / (blades - 1) + 0.08 * Math.sin(seed * 3 + i);
    const len = 230 + 60 * Math.sin(seed + i * 1.7);
    const x0 = 200 + (i - 4) * 10, tx = x0 + Math.sin(a) * len, ty = 360 - Math.cos(a) * len;
    const mx = x0 + Math.sin(a) * len * 0.5 - 18 * Math.sign(a || 1), my = 360 - Math.cos(a) * len * 0.55;
    p.poly([[x0 - 9, 360], [mx - 6, my], [tx, ty], [mx + 6, my], [x0 + 9, 360]], i % 2 ? "#7fb04a" : "#5f9a3a", 4);
  }
};
/** red rubber stamp, 700x300 */
export const stamp = () => (p) => {
  p.poly([[40, 50], [660, 34], [668, 262], [34, 270]], "#fbf7ec", 0);
  p.band([[60, 70], [640, 56]], "#d8322e", 14, 0); p.band([[640, 56], [646, 244]], "#d8322e", 14, 0);
  p.band([[646, 244], [56, 252]], "#d8322e", 14, 0); p.band([[56, 252], [60, 70]], "#d8322e", 14, 0);
  txt(p, "NOT", 352, 110, 80, "#d8322e", -0.03, BLK);
  txt(p, "PUBLISHED", 352, 196, 84, "#d8322e", -0.03, BLK);
};
/** typed magazine page lying on the desk, 400x500 */
export const page = () => (p) => {
  p.poly([[40, 30], [360, 40], [356, 470], [36, 462]], "#fbf7ec", 7);
  txt(p, "THE MOVING DUNES", 200, 90, 30, INK, 0.02, BLK);
  for (let i = 0; i < 9; i++) p.stroke([[70, 150 + i * 32], [330 - (i % 3) * 30, 152 + i * 32]], 5, "#9aa0a8");
};
const bubble = (p, inner) => {
  p.ell(120, 640, 26, 22, "#fbf7ec", 6); p.ell(190, 570, 40, 34, "#fbf7ec", 6);
  const pts = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; pts.push([360 + Math.cos(a) * (250 + 16 * Math.sin(i * 2.3)), 290 + Math.sin(a) * (200 + 14 * Math.cos(i * 1.9))]); }
  p.poly(pts, "#fbf7ec", 8);
  p.clip([[150, 120], [570, 120], [570, 460], [150, 460]], () => inner(p));
};
/** thought bubble with rolling dunes, 720x720 */
export const thinkDunes = () => (p) => bubble(p, (p) => {
  p.poly([[150, 120], [570, 120], [570, 460], [150, 460]], "#9ad4f0", 0);
  p.ell(470, 190, 40, 40, "#ffe066", 4);
  p.poly([[150, 360], [240, 290], [330, 340], [430, 270], [570, 330], [570, 460], [150, 460]], "#e8c27a", 6);
  p.poly([[150, 420], [280, 360], [400, 400], [570, 370], [570, 460], [150, 460]], "#d4a85a", 5);
});
/** thought bubble with a whole sand planet, 720x720 */
export const thinkPlanet = () => (p) => bubble(p, (p) => {
  p.poly([[150, 120], [570, 120], [570, 460], [150, 460]], "#241a40", 0);
  for (let i = 0; i < 18; i++) p.ell(160 + ((i * 97) % 400), 130 + ((i * 61) % 320), 3, 3, "#fbf7ec", 0);
  p.ell(360, 300, 135, 135, "#e8b864", 7);
  for (const [x, y, rx] of [[320, 250, 60], [400, 330, 70], [330, 360, 40], [420, 230, 30]]) p.ell(x, y, rx, rx * 0.35, "#c8904a", 0, 0, 360, -0.3);
  p.ell(310, 240, 30, 22, "#fbe6b0", 0);
});
/** rejection letter with a big NO, 360x300 */
export const noLetter = (seed = 0) => (p) => {
  p.poly([[30, 30], [330, 20 + (seed % 3) * 6], [336, 276], [24, 282]], "#fbf7ec", 7);
  for (let i = 0; i < 4; i++) p.stroke([[60, 60 + i * 24], [280, 62 + i * 24]], 4, "#b8bcc4");
  txt(p, "NO", 182, 200, 110, "#d8322e", -0.1 + (seed % 5) * 0.05, BLK);
};
/** single sand grain cluster, 120x120 */
export const sand = (seed = 0) => (p) => {
  for (let i = 0; i < 5; i++) p.ell(30 + ((i * 37 + seed * 13) % 60), 30 + ((i * 23 + seed * 7) % 60), 7, 6, i % 2 ? "#e8c27a" : "#d4a85a", 2.5);
};
/** counter 900x300 */
export const counter = (text, col = "#ffe066") => (p) => {
  p.poly([[20, 40], [880, 30], [890, 270], [14, 262]], "#241726", 10);
  txt(p, text, 452, 156, text.length > 10 ? 100 : 120, col, 0, BLK);
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#f08a2c", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#c8681e" });
export const YOU_1957 = C("#8a6a4a", "#4a4a5a", "#5a3a22", "#e8b48a", { buttons: "#5a4430", moustache: false });
export const WORKER1 = C("#5a7a9a", "#5a5040", "#2a1c14", "#c99067", { hat: "cap", cap: "#c8a24a" });
export const WORKER2 = C("#9a5a3a", "#4a4a40", "#8a4a22", "#f2d0a8", { hat: "cap", cap: "#5a7a4a" });
export { txt, shade, INK };
/** small grass tuft held in the hand */
export const grassHeld = (p, hx, hy) => {
  for (let i = 0; i < 5; i++) { const a = -0.6 + i * 0.3; p.poly([[hx - 6, hy], [hx + Math.sin(a) * 90 - 4, hy - Math.cos(a) * 110], [hx + 6, hy]], i % 2 ? "#7fb04a" : "#5f9a3a", 3); }
  p.ell(hx, hy + 8, 22, 14, "#c8a46a", 3);
};
