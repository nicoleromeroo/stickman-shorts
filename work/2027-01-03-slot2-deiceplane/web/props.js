// De-icing props: the captain (Black man ~60, grey beard, navy uniform + pilot cap), the rival pilot (East Asian woman ~35, high black
// ponytail, red scarf, navy jacket), passengers (busts), the de-icing worker in the boom basket (hi-vis), held props (broom, flashlight),
// and effect cards (steaming fluid fan, steam, frost puff, melt ripple, rubber duck, finger + sandpaper, turbulence swirl, labels, arrows).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#1a1a22", buttons: "#e8c45a", hat: "hair", hair, skin, build: "adult", ...extra });
export const HIM = C("#1c2a5a", "#1c2a5a", "#d8d8d8", "#6a4430", { hat: "cap", cap: "#1c2a5a", moustache: "#e4e4e4", build: "stout" });
export const HER = C("#22306a", "#22306a", "#15100e", "#f0cfae");
export const WORKER = C("#f2a21a", "#3a3a48", "#2a1a14", "#c89070", { hat: "cap", cap: "#f2a21a", buttons: "#f4f4f4" });
export const PAX = [
  C("#c84a6a", "#333", "#5a3a20", "#f2caa8"), C("#3a8a5a", "#333", "#1a1a1a", "#8a5a3a"), C("#e0a030", "#333", "#d8b060", "#f6d6b8", { moustache: "#a07840" }),
  C("#5a6ad8", "#333", "#2a1a14", "#c89070"), C("#8a4ac8", "#333", "#9a9a9a", "#f2caa8"), C("#d85a2a", "#333", "#151010", "#5a3826"),
];
/** captain: gold cap band + badge, grey beard, gold sleeve stripes */
export const himLook = (p, m) => { const { u, crown, chin, HH } = m, cx = 300, y = crown + 0.3 * HH;
  p.band([[cx - 50 * u, y - 4 * u], [cx + 50 * u, y - 4 * u]], "#e8c45a", 7 * u, 0);
  p.ell(cx, y - 22 * u, 11 * u, 9 * u, "#f2d46a", 2.4 * u);
  p.ell(cx, chin - 4 * u, 40 * u, 22 * u, "#e4e4e4", 3 * u, 0, 180);
  p.band([[cx - 64 * u, chin + 0.75 * HH], [cx - 40 * u, chin + 0.75 * HH]], "#e8c45a", 4 * u, 0); };
/** rival: tall ponytail + red scarf + small pilot wings pin */
export const herLook = (p, m) => { const { u, crown, chin, HH } = m, cx = 300;
  p.band([[cx + 20 * u, crown + 0.1 * HH], [cx + 62 * u, crown - 0.05 * HH], [cx + 74 * u, crown + 0.35 * HH], [cx + 60 * u, crown + 0.7 * HH]], "#15100e", 20 * u, 3.4 * u, "round");
  p.ell(cx + 24 * u, crown + 0.12 * HH, 12 * u, 9 * u, "#e0362a", 2.4 * u);
  p.band([[cx - 38 * u, chin + 0.2 * HH], [cx, chin + 0.28 * HH], [cx + 38 * u, chin + 0.2 * HH]], "#e0362a", 16 * u, 3.2 * u, "round");
  p.band([[cx + 6 * u, chin + 0.28 * HH], [cx + 18 * u, chin + 0.62 * HH]], "#c02a22", 12 * u, 3 * u, "round");
  p.band([[cx - 56 * u, chin + 0.45 * HH], [cx - 24 * u, chin + 0.45 * HH]], "#e8c45a", 4 * u, 0); };
export const workerLook = (p, m) => { const { u, chin, HH } = m; const y = chin + 0.55 * HH;
  p.band([[300 - 70 * u, y], [300 + 70 * u, y]], "#f2f6e8", 9 * u, 0); p.band([[300 - 70 * u, y + 22 * u], [300 + 70 * u, y + 22 * u]], "#f2f6e8", 9 * u, 0); };
// ---------- held ----------
export const broom = (p, hx, hy, u) => { p.band([[hx - 10 * u, hy + 60 * u], [hx + 22 * u, hy - 150 * u]], "#b07a40", 9 * u, 3 * u, "round");
  p.poly([[hx - 40 * u, hy + 58 * u], [hx + 14 * u, hy + 56 * u], [hx + 24 * u, hy + 120 * u], [hx - 56 * u, hy + 124 * u]], "#e0b040", 3.6 * u);
  for (let i = 0; i < 5; i++) p.stroke([[hx - 32 * u + i * 11 * u, hy + 66 * u], [hx - 42 * u + i * 14 * u, hy + 118 * u]], 2.4 * u, "#a07820");
  p.band([[hx - 42 * u, hy + 62 * u], [hx + 16 * u, hy + 60 * u]], "#d0302a", 8 * u, 2 * u); };
export const flashlight = (p, hx, hy, u) => { p.band([[hx - 4 * u, hy + 8 * u], [hx + 34 * u, hy - 30 * u]], "#2a2a34", 14 * u, 3 * u, "round");
  p.ell(hx + 38 * u, hy - 34 * u, 12 * u, 12 * u, "#fff6c0", 3 * u); };
// ---------- effect cards ----------
/** steaming fluid fan from a nozzle (600x600, nozzle at top-left 60,40, fan spreads down-right) */
export const fan = (t, col = "#ff6a00") => (p) => { const g = p.g; g.globalAlpha = 1;
  for (let w = 0; w < 9; w++) { const a = 0.5 + w * 0.075, L = 570; p.band([[60, 40], [60 + Math.cos(a) * L, 40 + Math.sin(a) * L]], w % 2 ? col : "#ff9a1a", 34 - Math.abs(w - 4) * 3, 0, "round"); }
  for (let w = 0; w < 4; w++) { const a = 0.6 + w * 0.12, L = 520; p.band([[60, 40], [60 + Math.cos(a) * L, 40 + Math.sin(a) * L]], "#ffd060", 7, 0, "round"); }
  for (let i = 0; i < 40; i++) { const k = (t + i / 40) % 1, a = 0.46 + (i % 9) * 0.085, r = 60 + 500 * k; p.ell(60 + Math.cos(a) * r, 40 + Math.sin(a) * r + 40 * k * k, 18 - 8 * k, 18 - 8 * k, i % 3 ? "#ff8a10" : "#fff0b0", 2); }
  g.globalAlpha = 0.5; for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i / 6) % 1; p.ell(330 + 200 * Math.sin(i * 2.3), 540 - 260 * k, 60 + 50 * k, 44 + 36 * k, "#f6f4ee", 0); }
  g.globalAlpha = 1; };
/** a cloud of steam rising (400x400) */
export const steamCloud = (t) => (p) => { const g = p.g; g.globalAlpha = 0.75 * (1 - 0.6 * t);
  for (const [x, y, r] of [[140, 300, 70], [220, 250, 90], [290, 300, 70], [200, 180, 80], [260, 130, 60]]) p.ell(x, y - 120 * t, r * (0.7 + 0.5 * t), r * (0.6 + 0.4 * t), "#f4f4f8", 0);
  g.globalAlpha = 1; };
/** frost flying off the broom (300x300) */
export const frostPuff = (t) => (p) => { const g = p.g; g.globalAlpha = 1 - 0.8 * t;
  for (let i = 0; i < 18; i++) { const a = i * 0.35 - 0.4, r = 20 + 130 * t * (0.6 + 0.4 * ((i * 7) % 5) / 4); const x = 150 + Math.cos(a) * r, y = 160 + Math.sin(a) * r * 0.5 - 60 * t;
    if (i % 3 === 0) { const s = 14 - 6 * t; p.poly([[x, y - s], [x + s * 0.3, y - s * 0.3], [x + s, y], [x + s * 0.3, y + s * 0.3], [x, y + s], [x - s * 0.3, y + s * 0.3], [x - s, y], [x - s * 0.3, y - s * 0.3]], "#ffffff", 2); }
    else p.ell(x, y, 7, 7, i % 2 ? "#ffffff" : "#bfe4ff", 2); }
  g.globalAlpha = 1; };
/** a flake landing in fluid: small ring that spreads and vanishes (200x100) */
export const ripple = (t) => (p) => { const g = p.g; g.globalAlpha = 1 - t; const rx = 20 + 70 * t, ry = 8 + 26 * t, pts = [];
  for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; pts.push([100 + Math.cos(a) * rx, 50 + Math.sin(a) * ry]); } p.stroke(pts, 6, "#fff2c8");
  if (t < 0.3) p.ell(100, 40, 14, 14, "#ffffff", 2); g.globalAlpha = 1; };
/** yellow rubber duck (300x300) */
export const duck = (p) => { p.ell(150, 200, 110, 70, "#ffd21a", 7); p.ell(190, 110, 60, 56, "#ffd21a", 7); p.poly([[240, 110], [290, 122], [240, 136]], "#ff8a1a", 5);
  p.ell(200, 96, 9, 11, "#1a1a22", 0); p.ell(90, 180, 40, 24, "#f2c000", 4); };
/** a hand with its finger on a sheet (600x400) */
export const hand = (p) => { p.poly([[600, 200], [330, 170], [120, 178], [100, 204], [130, 226], [330, 240], [600, 300]], "#d8a27a", 8);
  for (let i = 0; i < 3; i++) p.stroke([[560 - i * 30, 250 + i * 10], [360 - i * 10, 240 + i * 4]], 4, "#a8704a");
  p.ell(130, 196, 24, 14, "#f2c8b0", 3); };
/** turbulence swirl behind a rough wing (300x300) */
export const swirl = (t) => (p) => { const pts = []; for (let i = 0; i < 40; i++) { const a = i * 0.32 + t * 6.28, r = 20 + i * 3; pts.push([150 + Math.cos(a) * r, 150 + Math.sin(a) * r * 0.7]); } p.band(pts, "#8ad4ff", 8, 0, "round"); };
export const label = (s, bg = "#14141c", fg = "#ffd21a") => (p) => { p.poly([[10, 10], [590, 10], [590, 190], [10, 190]], bg, 8); txt(p, s, 300, 104, 92, fg, 0, "Arial Black, sans-serif"); };
/** big clock face (400x400) with hands at hour h */
export const clock = (h) => (p) => { p.ell(200, 200, 180, 180, "#fff6dc", 12); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.ell(200 + Math.sin(a) * 148, 200 - Math.cos(a) * 148, 9, 9, "#2a2230", 0); }
  const ha = (h % 12) / 12 * Math.PI * 2, ma = (h % 1) * Math.PI * 2;
  p.band([[200, 200], [200 + Math.sin(ha) * 90, 200 - Math.cos(ha) * 90]], "#2a2230", 16, 0, "round"); p.band([[200, 200], [200 + Math.sin(ma) * 135, 200 - Math.cos(ma) * 135]], "#e0362a", 9, 0, "round"); p.ell(200, 200, 14, 14, "#2a2230", 0); };
export { txt, shade, INK };
