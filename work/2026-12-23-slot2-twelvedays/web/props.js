// Twelve Days props: YOU (red Christmas jumper), leaping lords (generic top-hat gents), swan cards, feathers, a gift card.
import { INK, txt, shade, SKINS } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const LUCKY = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#c83a4a", "#2f3a52", "#3a2418", "#f0c49c", { buttons: "#fff4d8", boots: "#f4f1ea" });
const L = (coat, sash, skin) => ({ jacket: coat, pants: "#2a2632", boots: INK, hat: "tophat", buttons: "#d7b65a", skin, sash });
export const LORDS = [L("#3a3448", "#8a2a34", SKINS[0]), L("#2f4a6a", "#d7b65a", SKINS[1]), L("#4a2f4a", "#2f8f5a", SKINS[2]), L("#2a4a3a", "#c83a4a", SKINS[0]), L("#5a3a2a", "#3f7fd0", SKINS[1])];
/** white swan, 600 x 500, facing left (dir -1) or right (dir 1) */
export const swan = (dir = -1, honk = 0) => (p) => {
  const X = (x) => 300 + dir * (x - 300);
  p.ell(300, 360, 205, 105, "#fbfbff", 9);
  p.ell(X(330), 330, 120, 62, "#eef0fa", 6, 0, 360, dir * -0.25);
  for (const k of [0, 1, 2]) p.stroke([[X(380 - k * 40), 300 + k * 6], [X(420 - k * 40), 340 + k * 4]], 4, "#c4c8dc");
  p.band([[X(170), 340], [X(130), 250], [X(160), 170], [X(150), 110]], "#fbfbff", 46, 9, "round");
  p.ell(X(150), 100, 40, 34, "#fbfbff", 8);
  p.poly([[X(118), 90], [X(118), 122], [X(honk ? 40 : 52), honk ? 124 : 108]], "#f08a2a", 6);
  if (honk) p.poly([[X(118), 96], [X(118), 104], [X(46), 78]], "#f08a2a", 5);
  p.dot(X(152), 90, 9);
  p.ell(300, 455, 230, 18, "rgba(120,170,230,0.55)", 0);
};
export const feather = (seed) => (p) => { const c = ["#fbfbff", "#e8d4b8", "#c8c4d8"][seed % 3]; p.ell(150, 150, 46, 120, c, 6, 0, 360, 0.5); p.stroke([[110, 250], [190, 50]], 4, shade(c, 0.7)); };
export const giftCard = (p, hx, hy, u) => {
  const cx = hx + 4 * u, cy = hy - 40 * u, w = 54 * u, h = 34 * u;
  p.poly([[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h], [cx - w, cy + h]], "#3fa86a", 5 * u);
  p.poly([[cx - w + 8 * u, cy - 6 * u], [cx + w - 8 * u, cy - 6 * u], [cx + w - 8 * u, cy + 2 * u], [cx - w + 8 * u, cy + 2 * u]], "#ffe066", 0);
  txt(p, "GIFT", cx, cy - 18 * u, 22 * u, "#fff8e4", 0, LUCKY); txt(p, "CARD", cx, cy + 20 * u, 22 * u, "#fff8e4", 0, LUCKY);
};
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
