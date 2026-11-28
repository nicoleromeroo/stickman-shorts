// Eureka props: Greek outfits (tunics), crown, gold/silver bars, splash, puddle, footprints.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const ARCHI = { jacket: "#f4efe4", dress: "#f4efe4", pants: "#f4efe4", boots: "#a8784a", buttons: "#f4efe4", hat: "hair", hair: "#d8d8d8", moustache: "#d8d8d8", skin: "#f5c9a0", build: "stout" };
export const ARCHI_BATH = { jacket: "#f5c9a0", pants: "#f5c9a0", boots: "#f5c9a0", buttons: "#f5c9a0", hat: "hair", hair: "#d8d8d8", moustache: "#d8d8d8", skin: "#f5c9a0", build: "stout" };
export const ARCHI_TOWEL = { ...ARCHI_BATH, dress: "#7fc0d8", boots: "#f5c9a0" };
export const KING = { jacket: "#6a2f8a", dress: "#6a2f8a", pants: "#6a2f8a", boots: "#a8784a", buttons: "#f2c23a", belt: "#f2c23a", hat: "hair", hair: "#3a2a1a", moustache: "#3a2a1a", skin: "#ecd0b6", build: "stout" };
export const SMITH = { jacket: "#b86a3a", dress: "#9a5a32", pants: "#9a5a32", boots: "#5a3a22", buttons: "#5a3a22", hat: "hair", hair: "#2a1d16", moustache: "#2a1d16", skin: "#e0b48a" };
export const TOWN = (v) => ({ jacket: ["#e8dcc0", "#c8d8e8", "#e8c8a0", "#d8e0c0"][v % 4], dress: ["#c25a3a", "#4f7aa8", "#d9a441", "#6a8a4a"][v % 4], pants: "#7a5a3a", boots: "#a8784a", buttons: "#7a6a5a",
  hat: "hair", hair: ["#2a1d16", "#5a3b2a", "#8a6a3a", "#1a1a1a"][v % 4], skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"][v % 4], moustache: v % 3 === 1 ? "#3a2a1a" : undefined });
export const GUARD = { jacket: "#a8322e", dress: "#a8322e", pants: "#a8322e", boots: "#5a3a22", buttons: "#e0b040", hat: "cap", cap: "#d8a83a", skin: "#f5c9a0" };
export const crownOn = (pp, m) => { const { u, crown, H } = m, cx = 300, yb = crown + 0.34 * H.b;
  pp.poly([[cx - 40 * u, yb], [cx - 46 * u, yb - 36 * u], [cx - 22 * u, yb - 18 * u], [cx, yb - 42 * u], [cx + 22 * u, yb - 18 * u], [cx + 46 * u, yb - 36 * u], [cx + 40 * u, yb]], "#f2c23a", 4 * u); };
/** golden wreath crown on its own 400x300 card */
export const crown = (shine = 0) => (p) => {
  p.ell(200, 210, 150, 46, "#d9a52a", 8); p.ell(200, 200, 120, 30, "#8a5a1a", 0);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + 0.8 * (i / 8)), x = 200 - Math.cos(a) * 140, y = 205 - Math.sin(a) * 30;
    p.ell(x, y - 40, 22, 40, i % 2 ? "#f2c23a" : "#e8b52e", 6, 0, 360, (Math.cos(a) * 40)); }
  if (shine > 0) for (const [x, y] of [[110, 110], [290, 90], [200, 60]]) { const r = 22 * shine; p.poly([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], "#fff8d0", 0); }
};
export const bar = (col) => (p, hx, hy) => { p.poly([[hx - 50, hy - 50], [hx + 50, hy - 50], [hx + 62, hy - 6], [hx - 38, hy - 6]], shade(col, 1.2), 5); p.poly([[hx - 38, hy - 6], [hx + 62, hy - 6], [hx + 62, hy + 14], [hx - 38, hy + 14]], col, 5); };
export const GOLD = "#e8b52e", SILVER = "#c4c8d0";
export const crownHeld = (p, hx, hy) => { p.ell(hx, hy - 30, 60, 20, "#d9a52a", 6); for (let i = 0; i < 5; i++) p.ell(hx - 48 + i * 24, hy - 52, 12, 22, "#f2c23a", 4); };
export const splash = (t) => (p) => { const k = 0.5 + t; const g = p.g; g.globalAlpha = 1 - t * 0.8;
  for (const [x, y, r] of [[300, 220, 70], [200, 250, 50], [400, 245, 55], [300, 150, 40], [130, 280, 35], [470, 280, 35]]) p.ell(x + (x - 300) * t * 0.6, y - t * 70 + (Math.abs(x - 300) > 150 ? t * t * 120 : 0), r * k, r * k * 0.8, "#cfeaf6", 6);
  g.globalAlpha = 1; };
export const puddle = () => (p) => { p.poly([[40, 120], [120, 40], [260, 30], [380, 60], [460, 140], [400, 220], [240, 250], [90, 210]], "#8cc8e0", 0); p.ell(200, 110, 60, 20, "#bfe4f2", 0); };
export const footprint = () => (p) => { p.ell(50, 70, 26, 40, "#7ab4cc", 0); for (let i = 0; i < 4; i++) p.ell(30 + i * 14, 20, 7, 8, "#7ab4cc", 0); };
