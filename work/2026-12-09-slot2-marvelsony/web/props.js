// Marvel/Sony deal props: plain manila folders with hero NAMES in words only (no heroes, costumes, logos or posters),
// price tags, a cinema ticket, banknotes. All own designs.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** upright manila folder with a typed name label, 420x320 card (stands on the table) */
export const folder = (name, tabCol = "#e8c45a", hi = 0) => (p) => {
  p.poly([[40, 70], [150, 70], [170, 40], [260, 40], [280, 70], [380, 74], [384, 300], [36, 296]], shade(tabCol, 0.85), 7);
  p.poly([[30, 96], [390, 100], [394, 304], [26, 300]], "#f0d58a", 7);
  p.poly([[70, 150], [350, 152], [348, 240], [72, 238]], hi ? "#fff7c0" : "#fbf7ec", 5);
  const s = name.length > 11 ? 34 : name.length > 7 ? 42 : 52;
  txt(p, name, 210, 198, s, "#241726", 0, BLK);
  p.stroke([[60, 270], [360, 272]], 4, "#b8984a");
};
/** price tag on a string, 420x260; col = tag colour */
export const tag = (text, col = "#ffe066") => (p) => {
  p.poly([[60, 60], [380, 50], [396, 210], [70, 220], [20, 140]], col, 8);
  p.ell(62, 140, 14, 14, "#fbf7ec", 5);
  txt(p, text, 222, 140, text.length > 6 ? 62 : 86, INK, -0.03, BLK);
};
/** green banknote, 200x120 */
export const cash = (seed = 0) => (p) => {
  p.poly([[20, 30], [180, 20], [186, 96], [26, 106]], seed % 2 ? "#8fc070" : "#a2cf84", 7);
  p.ell(103, 63, 26, 22, "#6f9e58", 4); txt(p, "$", 103, 66, 40, "#2e5a2a", 0, BLK);
};
/** red X for the pushed-away folders, 300x300 */
export const cross = () => (p) => { p.band([[50, 50], [250, 250]], "#e2453c", 44, 7); p.band([[250, 50], [50, 250]], "#e2453c", 44, 7); };

// ---------- held props ----------
export const ticketHeld = (p, hx, hy) => {
  p.poly([[hx - 46, hy - 76], [hx + 46, hy - 72], [hx + 42, hy + 18], [hx - 48, hy + 14]], "#ffcc33", 5);
  p.stroke([[hx - 40, hy - 30], [hx + 38, hy - 28]], 3, "#8a6a1a");
  txt(p, "DEC 18", hx - 2, hy - 50, 22, "#241726", 0, BLK);
};
export const folderHeld = (p, hx, hy) => {
  for (let i = 2; i >= 0; i--) p.poly([[hx - 70 + i * 6, hy - 60 - i * 10], [hx + 60 + i * 6, hy - 58 - i * 10], [hx + 58 + i * 6, hy + 30 - i * 10], [hx - 72 + i * 6, hy + 28 - i * 10]], i ? "#e0c070" : "#f0d58a", 5);
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#e2453c", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea" });
export const YOU98 = C("#2f3f6a", "#2f3f6a", "#3a2418", "#e8b48a", { buttons: "#c8ccd4", boots: "#2a2226" });
export const MBOSS = C("#6a6a72", "#4a4a52", "#c8c8cc", "#f2d0a8", { build: "stout", moustache: "#c8c8cc", buttons: "#2b2b2b" });
export const BOSS1 = C("#2a2a38", "#2a2a38", "#8a8a90", "#f2d0a8", { build: "stout", buttons: "#c8a24a" });
export const BOSS2 = C("#3a2e3a", "#2a2230", "#2a1c14", "#c99067", { moustache: "#2a1c14", buttons: "#c8a24a" });
export const BOSS3 = C("#4a3a2e", "#2a2a38", "#6a3a1a", "#f5d2b0", { dress: "#4a3a2e", buttons: "#e8c45a" });
export { txt, shade, INK };
