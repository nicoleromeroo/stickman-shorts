// Chopin's heart props: a sealed amber glass jar (never an organ drawn), phone, music notes, cloak flap, lantern, camera,
// flashlight, wax drips, red X, question mark, dots. Names/years only as words.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** the jar: 300x420 card, base at the bottom. s: {wax 0..1, glow 0..1} */
export const jar = (s = {}) => (p) => {
  const g = p.g;
  // glass body
  p.poly([[70, 120], [230, 120], [246, 160], [246, 390], [230, 410], [70, 410], [54, 390], [54, 160]], "#cfe6ee", 8);
  // amber liquid (opaque, nothing visible inside)
  p.poly([[62, 170], [238, 170], [238, 388], [226, 402], [74, 402], [62, 388]], "#d98a2a", 0);
  p.poly([[62, 170], [238, 170], [238, 196], [62, 196]], "#eaa848", 0);
  p.poly([[74, 300], [226, 300], [226, 388], [216, 398], [84, 398], [74, 388]], "#b86a1e", 0);
  // highlights
  p.band([[86, 210], [86, 370]], "rgba(255,255,255,0.55)", 14, 0, "round");
  p.band([[104, 214], [104, 250]], "rgba(255,255,255,0.4)", 7, 0, "round");
  // neck + stopper
  p.poly([[92, 84], [208, 84], [214, 124], [86, 124]], "#cfe6ee", 7);
  p.poly([[98, 40], [202, 40], [208, 90], [92, 90]], "#6a4428", 7);
  p.band([[104, 56], [196, 56]], "#8a5a34", 6, 0);
  const w = s.wax ?? 0;
  if (w > 0) {
    g.save();
    p.poly([[86, 28], [214, 28], [222, 40 + 60 * w], [78, 40 + 60 * w]], "#c8362e", 6);
    for (let i = 0; i < 5; i++) { const x = 92 + i * 28, L = (18 + ((i * 37) % 30)) * w * 1.6; p.band([[x, 60 + 50 * w], [x, 60 + 50 * w + L]], "#c8362e", 16, 5, "round"); }
    p.band([[110, 40], [150, 40]], "rgba(255,220,200,0.6)", 6, 0, "round");
    g.restore();
  }
  if ((s.glow ?? 0) > 0) { g.globalAlpha = 0.35 * s.glow; p.ell(150, 280, 140, 160, "#ffd890", 0); g.globalAlpha = 1; }
};
/** jar held in a hand (smaller) */
export const jarHeld = (p, hx, hy) => {
  p.poly([[hx - 34, hy - 90], [hx + 34, hy - 90], [hx + 40, hy - 76], [hx + 40, hy + 12], [hx - 40, hy + 12], [hx - 40, hy - 76]], "#cfe6ee", 5);
  p.poly([[hx - 36, hy - 70], [hx + 36, hy - 70], [hx + 36, hy + 8], [hx - 36, hy + 8]], "#d98a2a", 0);
  p.band([[hx - 26, hy - 60], [hx - 26, hy - 2]], "rgba(255,255,255,0.55)", 6, 0, "round");
  p.poly([[hx - 26, hy - 116], [hx + 26, hy - 116], [hx + 28, hy - 90], [hx - 28, hy - 90]], "#6a4428", 5);
};
/** jar under the cloak: a dark fold over the jar with just the stopper peeking */
export const cloakHeld = (col) => (p, hx, hy) => {
  p.poly([[hx - 22, hy - 104], [hx + 22, hy - 104], [hx + 24, hy - 86], [hx - 24, hy - 86]], "#6a4428", 4);
  p.poly([[hx - 64, hy - 92], [hx + 58, hy - 96], [hx + 70, hy + 30], [hx - 70, hy + 34]], col, 6);
  p.stroke([[hx - 40, hy - 70], [hx - 30, hy + 20]], 4, shade(col, 0.6));
  p.stroke([[hx + 30, hy - 74], [hx + 40, hy + 18]], 4, shade(col, 0.6));
};
/** phone held up, screen glowing with a little note */
export const phoneHeld = (p, hx, hy) => {
  p.poly([[hx - 34, hy - 120], [hx + 34, hy - 120], [hx + 34, hy + 6], [hx - 34, hy + 6]], "#1e1c24", 5);
  p.poly([[hx - 27, hy - 112], [hx + 27, hy - 112], [hx + 27, hy - 2], [hx - 27, hy - 2]], "#9fd0ff", 0);
  p.ell(hx - 6, hy - 40, 9, 7, INK, 0); p.band([[hx + 2, hy - 40], [hx + 2, hy - 80]], INK, 4, 0); p.band([[hx + 2, hy - 80], [hx + 16, hy - 70]], INK, 4, 0);
};
/** floating music note, 200x240 */
export const note = (k = 0) => (p) => {
  const c = ["#ffffff", "#ffe066", "#9fe8ff"][k % 3];
  if (k % 2) { p.ell(60, 190, 34, 26, c, 6); p.ell(150, 170, 34, 26, c, 6); p.band([[90, 186], [90, 50]], c, 12, 5); p.band([[180, 166], [180, 30]], c, 12, 5); p.band([[90, 50], [180, 30]], c, 22, 5); }
  else { p.ell(90, 180, 40, 30, c, 6); p.band([[126, 176], [126, 30]], c, 12, 5); p.band([[126, 30], [176, 80]], c, 12, 5); }
};
export const lanternHeld = (p, hx, hy) => {
  p.stroke([[hx, hy], [hx, hy + 20]], 4);
  p.poly([[hx - 26, hy + 20], [hx + 26, hy + 20], [hx + 22, hy + 86], [hx - 22, hy + 86]], "#ffd98a", 5);
  p.poly([[hx - 30, hy + 12], [hx + 30, hy + 12], [hx + 30, hy + 24], [hx - 30, hy + 24]], "#2a2630", 4);
  p.poly([[hx - 28, hy + 84], [hx + 28, hy + 84], [hx + 28, hy + 96], [hx - 28, hy + 96]], "#2a2630", 4);
  p.ell(hx, hy + 54, 8, 14, "#ff9a30", 0);
};
export const cameraHeld = (p, hx, hy) => {
  p.poly([[hx - 50, hy - 50], [hx + 50, hy - 50], [hx + 50, hy + 14], [hx - 50, hy + 14]], "#2a2a32", 5);
  p.ell(hx, hy - 18, 24, 24, "#5a6a8a", 5); p.ell(hx, hy - 18, 12, 12, "#1e1c24", 0);
  p.poly([[hx + 20, hy - 64], [hx + 44, hy - 64], [hx + 44, hy - 50], [hx + 20, hy - 50]], "#c8ccd4", 3);
};
export const torchHeld = (p, hx, hy) => {
  p.band([[hx - 10, hy + 6], [hx + 40, hy - 60]], "#3a3a44", 18, 4);
  p.poly([[hx + 34, hy - 64], [hx + 52, hy - 50], [hx + 58, hy - 80], [hx + 40, hy - 88]], "#fff4c0", 4);
};
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 154, 176, 300, INK, 0, BLK); txt(p, "?", 150, 170, 280, col, 0, BLK); };
export const redX = () => (p) => { p.band([[70, 70], [330, 330]], "#e2453c", 60, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 60, 9, "round"); };
export const dots = (n = 3) => (p) => { for (let i = 0; i < n; i++) p.ell(90 + i * 110, 100, 34, 34, "#fbf7ec", 8); };
/** camera flash starburst (white), 400x400 */
export const flashStar = (t) => (p) => {
  const g = p.g; g.globalAlpha = 1 - t; const r = 60 + 140 * t;
  const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * 0.4 : r; pts.push([200 + Math.cos(a) * rr, 200 + Math.sin(a) * rr]); }
  p.poly(pts, "#ffffff", 0); g.globalAlpha = 1;
};
// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#8a5ad0", "#2f3a52", "#5a3418", "#f0c8a0", { boots: "#f4f1ea" });
export const CLOAK = "#3a2c4a";
export const SISTER = C(CLOAK, "#2a2230", "#5a3418", "#f0c8a0", { hat: "bonnet", dress: CLOAK, buttons: "#c8a24a" });
export const GUARD = C("#5a6a58", "#3a3a40", "#2a1e18", "#f0c8a0", { hat: "cap", cap: "#3a4a3a", moustache: "#2a1e18", build: "stout", buttons: "#e8c45a" });
export const SCI1 = C("#f4f4f0", "#3a4a6a", "#2a1e18", "#c99067", { buttons: "#c8ccd4" });
export const SCI2 = C("#f4f4f0", "#4a4a52", "#d8d8dc", "#f5c9a0", { buttons: "#c8ccd4" });
export const SCI3 = C("#f4f4f0", "#2f3a52", "#8a5a34", "#ecd0b6", { buttons: "#c8ccd4", build: "stout" });
export const glasses = (p, m) => { const { hc, u } = m; for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u); p.stroke([[300 - 2 * u, hc - 2 * u], [300 + 2 * u, hc - 2 * u]], 2.4 * u); };
export { txt, shade };
