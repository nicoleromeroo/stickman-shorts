// Central Park rush props: glowing phones, phone-map insert, sparkle, trophy, year card, cast outfits.
// Drawing rule: no game creatures, logos or UI are drawn — only a generic map with a sparkle.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** phone held in the hand, screen glowing (glow 0..1 adds a halo) */
export const phoneHeld = (glow = 0) => (p, hx, hy) => {
  if (glow > 0) { p.ell(hx, hy - 28, 70 + 40 * glow, 80 + 40 * glow, `rgba(160,230,255,${0.25 + 0.35 * glow})`, 0); }
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], glow > 0.5 ? "#e8fbff" : "#8fe0c8", 0);
  p.stroke([[hx - 18, hy - 40], [hx + 18, hy - 40]], 3, "#5aa890"); p.stroke([[hx - 4, hy - 66], [hx - 4, hy + 8]], 3, "#5aa890");
};
/** 4-point sparkle star 400x400 card */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 10); p.ell(200, 200, 34, 34, "#ffffff", 0);
};
/** big phone 600x1100 card showing a generic street map; pop 0..1 = sparkle on the map, pulse ring */
export const mapPhone = (pop = 0, ring = 0) => (p) => {
  p.poly([[60, 30], [540, 30], [540, 1070], [60, 1070]], "#26232a", 12);
  p.poly([[90, 110], [510, 110], [510, 990], [90, 990]], "#9ad48a", 0);
  const g = p.g; g.save(); g.beginPath(); g.rect(90, 110, 420, 880); g.clip();
  for (const [x0, y0, x1, y1, w] of [[90, 380, 510, 300, 46], [90, 760, 510, 820, 46], [220, 110, 260, 990, 40], [400, 110, 360, 990, 36], [90, 560, 510, 600, 24]]) p.stroke([[x0, y0], [x1, y1]], w, "#f4efe2");
  p.poly([[280, 420], [380, 420], [380, 540], [280, 540]], "#7ac0e8", 6);
  for (const [x, y] of [[140, 200], [460, 680], [150, 900], [470, 200]]) p.ell(x, y, 40, 40, "#5a9a4a", 5);
  g.restore();
  p.ell(300, 860, 30, 30, "#3a7ad0", 6); p.ell(300, 860, 12, 12, "#ffffff", 0);
  if (ring > 0) p.ell(300, 470, 60 + 220 * ring, 60 + 220 * ring, null, 10 * (1 - ring) + 1);
  if (pop > 0) { const s = Math.max(0.05, pop), g2 = p.g; g2.save(); g2.translate(300, 470); g2.scale(s, s); g2.translate(-200, -200); sparkle()(p); g2.restore(); txt(p, "!", 410, 330, 120 * Math.min(1, pop), "#ff5a4a", 0, BLK); }
  p.ell(300, 1030, 26, 10, "#4a4650", 0);
};
/** trophy 400x500 card */
export const trophy = () => (p) => {
  p.poly([[110, 60], [290, 60], [270, 230], [200, 280], [130, 230]], "#f2c23a", 10);
  for (const s of [-1, 1]) p.ell(200 + s * 105, 120, 40, 50, null, 14);
  p.poly([[180, 280], [220, 280], [230, 380], [170, 380]], "#e0a82a", 9);
  p.poly([[120, 380], [280, 380], [290, 450], [110, 450]], "#8a5a34", 9);
  p.stroke([[150, 100], [160, 190]], 12, "#fff0a0");
};
/** wall calendar 500x500 card with a year; flip 0..1 = page curl */
export const yearCard = (year, flip = 0) => (p) => {
  p.poly([[60, 100], [440, 100], [440, 460], [60, 460]], "#fbf7ec", 9);
  p.poly([[60, 100], [440, 100], [440, 190], [60, 190]], "#3a7ad0", 9);
  txt(p, "YEAR", 250, 148, 56, "#ffffff", 0, BLK);
  txt(p, String(year), 250, 330, 140, "#241726", 0, BLK);
  for (const x of [150, 350]) p.ell(x, 92, 16, 30, null, 8);
  if (flip > 0 && flip < 1) { const h = 360 * (1 - flip); p.poly([[60, 100], [440, 100], [440, 100 + h], [60, 100 + h]], "#efe6d0", 9); }
};
/** rising text puff for the engine-running car: small grey cloud handled by cast.puff */
// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: jacket, hat: "hair", hair, skin, build: "adult", ...extra });
export const TEEN = C("#ff7a3a", "#3b4a6a", "#3a2a22", "#f5c9a0");
export const CROWD = [
  C("#3fa0d0", "#2f3a52", "#2a1c14", "#c98a5a"), C("#e2453c", "#3a3f48", "#e0b060", "#f5d2b0"), C("#6a5ab0", "#2a2a3a", "#1c1410", "#8a5a3a"),
  C("#3fa06a", "#4a3a2a", "#6a3a1a", "#f5c9a0"), C("#f2c23a", "#2f3a52", "#2a201c", "#e0a878"), C("#d04a90", "#3b3f52", "#1c1410", "#6a4028"),
  C("#5d6670", "#2a2a3a", "#a06030", "#ffe2c2", { hat: "cap", cap: "#e2453c" }), C("#2f8a8a", "#4a3a2a", "#2a1c14", "#c98a5a", { hat: "cap", cap: "#2f3a52" }),
  C("#9a6a3a", "#2f3a52", "#3a2a22", "#f5d2b0"), C("#ff8ac0", "#3a3f48", "#2a201c", "#e0a878"), C("#4a6ad0", "#3a3a3a", "#1c1410", "#8a5a3a", { moustache: "#1c1410" }),
  C("#7aa83a", "#2a2a3a", "#e0b060", "#ffe2c2"),
];
export const DRIVER = C("#e8e4d8", "#3a3f48", "#2a201c", "#e0a878", { moustache: "#2a201c" });
export { txt, shade, INK };
