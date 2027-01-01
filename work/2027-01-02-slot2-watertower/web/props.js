// Water-tower props: the water engineer (South Asian woman ~45, navy work jacket, yellow hard hat, black bun), the water boss across the
// river (stout ~55, white moustache, tweed waistcoat, flat cap; bathrobe + pink shower cap at home), a firefighter (tan coat, red helmet),
// held props (clipboard, toothbrush, wrench, paper cup, empty bucket) and effect cards (shower stream, sputter, fountain gush, hydrant arc,
// tap stream, bubbles, sparks, label).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#2a2a30", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const HER = C("#1f3f86", "#3a3a48", "#15100e", "#9a6846", { buttons: "#f2c21a" });
export const HIM = C("#8a6434", "#4a4038", "#e8e4dc", "#f2caa8", { build: "stout", hat: "cap", cap: "#5a5046", moustache: "#f4f0e8", buttons: "#3a2a1a" });
export const ROBE = { ...HIM, jacket: "#7cc4ee", pants: "#7cc4ee", buttons: "#ffffff", cap: "#ff9ec0" };
export const FIRE = C("#c8962a", "#3a3430", "#2a1a14", "#e0b08a", { buttons: "#f4f4f4" });
const hardHat = (col) => (p, m) => { const { u, crown, HH } = m, cx = 300, y = crown + 0.27 * HH;
  p.ell(cx, y - 2 * u, 50 * u, 44 * u, col, 4.5 * u, 180, 360);
  p.stroke([[cx, y - 44 * u], [cx, y - 4 * u]], 7 * u, shade(col, 0.8));
  p.band([[cx - 62 * u, y + 2 * u], [cx + 62 * u, y + 2 * u]], shade(col, 0.88), 11 * u, 4 * u, "round");
  p.ell(cx - 18 * u, y - 26 * u, 10 * u, 6 * u, shade(col, 1.3), 0); };
const hiVis = (p, m) => { const { u, chin, HH } = m; const y = chin + 0.55 * HH;
  p.band([[300 - 70 * u, y], [300 + 70 * u, y]], "#f2f6e8", 9 * u, 0); p.band([[300 - 70 * u, y + 22 * u], [300 + 70 * u, y + 22 * u]], "#f2f6e8", 9 * u, 0); };
/** her: black bun behind the head + yellow hard hat */
export const herLook = (p, m) => { const { u, crown, HH } = m; p.ell(300 + 44 * u, crown + 0.38 * HH, 18 * u, 16 * u, "#15100e", 3.4 * u); hardHat("#ffc21a")(p, m); };
export const herNoHat = (p, m) => {};
/** him: gold watch chain on the waistcoat */
export const himLook = (p, m) => { const { u, chin, HH } = m; p.stroke([[300 - 30 * u, chin + 0.62 * HH], [300, chin + 0.7 * HH], [300 + 30 * u, chin + 0.62 * HH]], 3.4 * u, "#f2c21a"); };
export const fireLook = (p, m) => { hiVis(p, m); hardHat("#e0362a")(p, m); };
// ---------- held ----------
export const clipboard = (p, hx, hy, u) => { p.poly([[hx - 30 * u, hy - 70 * u], [hx + 30 * u, hy - 70 * u], [hx + 30 * u, hy + 10 * u], [hx - 30 * u, hy + 10 * u]], "#b07a40", 3.6 * u);
  p.poly([[hx - 24 * u, hy - 60 * u], [hx + 24 * u, hy - 60 * u], [hx + 24 * u, hy + 4 * u], [hx - 24 * u, hy + 4 * u]], "#fbfbf4", 0);
  for (let i = 0; i < 4; i++) p.stroke([[hx - 18 * u, hy - 46 * u + i * 13 * u], [hx + 16 * u, hy - 46 * u + i * 13 * u]], 2.6 * u, "#8a96a8");
  p.poly([[hx - 12 * u, hy - 76 * u], [hx + 12 * u, hy - 76 * u], [hx + 12 * u, hy - 64 * u], [hx - 12 * u, hy - 64 * u]], "#c8ccd4", 2.4 * u); };
export const toothbrush = (p, hx, hy, u) => { p.band([[hx, hy + 6 * u], [hx + 6 * u, hy - 58 * u]], "#3ab0e0", 7 * u, 2.4 * u, "round");
  p.poly([[hx + 2 * u, hy - 58 * u], [hx + 16 * u, hy - 58 * u], [hx + 16 * u, hy - 76 * u], [hx + 2 * u, hy - 76 * u]], "#ffffff", 2.4 * u);
  p.ell(hx + 14 * u, hy - 80 * u, 12 * u, 8 * u, "#ffffff", 2 * u); };
export const wrench = (p, hx, hy, u) => { p.band([[hx - 4 * u, hy + 10 * u], [hx + 8 * u, hy - 70 * u]], "#c8ccd4", 11 * u, 3 * u, "round");
  p.ell(hx + 9 * u, hy - 80 * u, 17 * u, 14 * u, "#c8ccd4", 3.4 * u); p.poly([[hx + 2 * u, hy - 96 * u], [hx + 16 * u, hy - 96 * u], [hx + 14 * u, hy - 82 * u], [hx + 4 * u, hy - 82 * u]], "#1a1a22", 0); };
export const paperCup = (full) => (p, hx, hy, u) => { p.poly([[hx - 18 * u, hy - 46 * u], [hx + 18 * u, hy - 46 * u], [hx + 12 * u, hy + 4 * u], [hx - 12 * u, hy + 4 * u]], "#ffffff", 3.2 * u);
  if (full > 0) p.ell(hx, hy - 46 * u + (1 - full) * 30 * u, 16 * u, 4 * u, "#6ac0ff", 1.6 * u); };
export const bucket = (p, hx, hy, u) => { p.stroke([[hx - 30 * u, hy + 4 * u], [hx, hy - 20 * u], [hx + 30 * u, hy + 4 * u]], 4 * u);
  p.poly([[hx - 34 * u, hy + 4 * u], [hx + 34 * u, hy + 4 * u], [hx + 26 * u, hy + 70 * u], [hx - 26 * u, hy + 70 * u]], "#9aa4b4", 4 * u);
  p.ell(hx, hy + 4 * u, 34 * u, 8 * u, "#5a6474", 3 * u); };
// ---------- effect cards ----------
/** shower stream (300x600, head at top centre). k = strength 1 full, 0.3 sputter */
export const stream = (t, k = 1) => (p) => { const g = p.g; g.globalAlpha = 0.9;
  const n = 11;
  for (let i = 0; i < n; i++) { const a = -0.28 + i * (0.56 / (n - 1)), L = 580;
    if (k >= 0.8) p.band([[150 + a * 30, 10], [150 + Math.sin(a) * L * 0.45, 10 + L]], i % 2 ? "#bfe6ff" : "#ffffff", 5, 0);
    else for (let j = 0; j < 6; j++) { const y0 = ((t * 600 + j * 97 + i * 53) % 600); if ((i + j) % 3 && k < 0.5) continue; p.band([[150 + Math.sin(a) * y0 * 0.45, y0], [150 + Math.sin(a) * (y0 + 30) * 0.45, y0 + 30]], "#cfeeff", 5, 0); } }
  if (k >= 0.8) for (let i = 0; i < 14; i++) { const y = (t * 600 + i * 47) % 600, x = 150 + ((i * 71) % 180 - 90) * (y / 600); p.ell(x, y, 5, 7, "#e8f8ff", 0); }
  g.globalAlpha = 1; };
/** fountain gush up out of the riser (400x400, pipe mouth at bottom centre) */
export const gush = (t) => (p) => { const g = p.g; g.globalAlpha = 0.92;
  p.poly([[176, 400], [224, 400], [236, 150], [164, 150]], "#8ad4ff", 0);
  for (let i = 0; i < 12; i++) { const a = -1.2 + i * 0.22, k = (t + i * 0.083) % 1, r = 60 + 150 * k; p.ell(200 + Math.sin(a) * r, 150 - Math.cos(a) * r * 0.5 + 90 * k * k, 14 - 8 * k, 14 - 8 * k, i % 2 ? "#ffffff" : "#bfe8ff", 0); }
  p.ell(200, 150, 48, 26, "#ffffff", 0); g.globalAlpha = 1; };
/** hydrant arc across the street (800x300, nozzle at left middle) */
export const arc = (t) => (p) => { const g = p.g; g.globalAlpha = 0.9;
  for (let w = 0; w < 3; w++) { const pts = []; for (let i = 0; i <= 20; i++) { const x = 20 + i * 38, y = 150 - 110 * Math.sin(Math.PI * i / 22) + w * 10; pts.push([x, y]); } p.band(pts, w === 1 ? "#ffffff" : "#8fd0ff", 44 - w * 10, 0, "round"); }
  for (let i = 0; i < 16; i++) { const k = (t + i / 16) % 1, x = 20 + 760 * k, y = 150 - 110 * Math.sin(Math.PI * k * 20 / 22) + 18 * Math.sin(i * 3); p.ell(x, y, 14, 14, "#ffffff", 0); }
  for (let i = 0; i < 9; i++) { const k = (t + i / 9) % 1; p.ell(740 + 50 * Math.sin(i * 2.1), 240 - 80 * k, 30 - 18 * k, 24 - 14 * k, i % 2 ? "#ffffff" : "#cfeeff", 0); }
  p.ell(760, 262, 70, 30, "#d8f0ff", 0); g.globalAlpha = 1; };
/** thin tap stream (100x400) k: 1 steady, 0.5 coughing spurts, 0 drip */
export const tap = (t, k = 1) => (p) => { if (k >= 0.9) { p.band([[50, 0], [50, 400]], "#9ad8ff", 16, 0); p.band([[46, 0], [46, 400]], "#ffffff", 4, 0); p.ell(50, 392, 30, 8, "#cfeeff", 0); return; }
  if (k > 0.3) { for (let i = 0; i < 3; i++) { const y = ((t * 400) + i * 140) % 400; p.ell(50, y, 18, 26, "#9ad8ff", 3); } p.ell(44, 10, 20, 12, "#e8f8ff", 3); return; }
  const y = (t * 400) % 400; p.ell(50, y, 8, 11, "#9ad8ff", 2.4); };
/** air bubbles rising in the bottle (200x400) */
export const bubbles = (t) => (p) => { for (let i = 0; i < 7; i++) { const y = 380 - ((t * 400 + i * 63) % 380), r = 10 + (i % 3) * 6; p.ell(100 + 30 * Math.sin(i * 2 + y * 0.03), y, r, r, "rgba(255,255,255,0.85)", 3); } };
/** electric sparks (300x300) */
export const sparks = (t) => (p) => { for (let i = 0; i < 10; i++) { const a = i * 0.63, r = 30 + 120 * t; p.band([[150 + Math.cos(a) * r * 0.5, 150 + Math.sin(a) * r * 0.5], [150 + Math.cos(a) * r, 150 + Math.sin(a) * r]], i % 2 ? "#fff6a0" : "#ffffff", 6, 0); }
  p.ell(150, 150, 34 * (1 - t) + 6, 34 * (1 - t) + 6, "#fffbd0", 0); };
export const label = (s, bg = "#14141c", fg = "#ffd21a") => (p) => { p.poly([[10, 10], [590, 10], [590, 190], [10, 190]], bg, 8); txt(p, s, 300, 104, 92, fg, 0, "Arial Black, sans-serif"); };
/** big down arrow (200x300) */
export const arrowDown = (col = "#ffd21a") => (p) => { p.poly([[70, 10], [130, 10], [130, 170], [186, 170], [100, 290], [14, 170], [70, 170]], col, 8); };
export { txt, shade, INK };
