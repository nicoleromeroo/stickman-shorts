// Pokémon / Doctor Bug props: phone, bug net, beetle jars, rhinoceros beetle, calendar, tear-off page, piggy bank, coin, sparkle, cast.
// Own generic designs only: no game creatures, no balls, no logos, no game screens.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#4aa8e0", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#2a78b0" }); // you, today
export const YOUK = C("#e8a33a", "#3b5b9a", "#3a2418", "#e8b48a", { build: "kid", boots: "#f4f1ea" });     // you, 1970s kid
export const DRBUG = C("#7fbf5a", "#b8925a", "#1f1712", "#f0c49a", { build: "kid", hat: "cap", cap: "#2f5f9a" });
export const KID1 = C("#e2453c", "#2f3a52", "#1f1712", "#f5c9a0", { build: "kid" });
export const KID2 = C("#8a6ad0", "#3b3f52", "#2a1a12", "#ecd0b6", { build: "kid", hat: "cap", cap: "#f2c230" });
export const MAN = C("#f2efe6", "#3a3f52", "#1f1712", "#f0c49a", { buttons: "#c8c4b8" });

// ---------- held props (p, hx, hy, u) ----------
/** phone in the hand; glow 0..1; screen = plain green hill + a star (no game screen) */
export const phoneHeld = (glow = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 60 + 45 * glow, 72 + 45 * glow, `rgba(190,255,200,${0.2 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#bfe8ff", 0);
  p.poly([[hx - 20, hy - 14], [hx - 4, hy - 26], [hx + 20, hy - 18], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#6cc04a", 0);
  p.ell(hx + 6, hy - 46, 7, 7, "#ffe066", 0);
};
/** bug net: stick up from the hand, hoop + mesh bag above the head */
export const netHeld = (p, hx, hy) => {
  const cx = hx - 70, cy = hy - 250;
  p.band([[hx, hy + 20], [cx + 6, cy + 34]], "#a8743e", 10, 3, "round");
  p.poly([[cx - 58, cy], [cx + 58, cy], [cx + 30, cy - 95], [cx - 6, cy - 118], [cx - 38, cy - 90]], "#eef4f0", 5);
  for (let i = -2; i <= 2; i++) p.stroke([[cx + i * 22, cy - 4], [cx + i * 12 - 4, cy - 95 + Math.abs(i) * 10]], 2.5, "#9fb0a8");
  for (let k = 1; k <= 3; k++) p.stroke([[cx - 58 + k * 8, cy - k * 26], [cx + 58 - k * 12, cy - k * 26]], 2.5, "#9fb0a8");
  p.arc(cx, cy, 60, 16, 0, 360, 9, "#5a3a22");
};
/** jar of beetles in the hand; n = beetles inside (0 = empty) */
export const jarHeld = (n = 3, ph = 0) => (p, hx, hy) => jarAt(p, hx + 4, hy - 46, 0.85, n, ph);
const jarAt = (p, cx, cy, s, n, ph) => {
  const w = 50 * s, h = 62 * s;
  p.poly([[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h], [cx - w, cy + h]], "#d6eef6", 6 * s);
  const bugs = [[-18, 28, 0.3], [16, 8, -0.4], [-6, -22, 0.9], [20, 36, 2.2]];
  for (let i = 0; i < Math.min(n, 4); i++) { const [bx, by, a] = bugs[i]; beetleAt(p, cx + bx * s, cy + by * s, 0.34 * s, a + 0.25 * Math.sin(ph * 2 + i), ph + i * 0.3, i); }
  p.stroke([[cx - w + 10 * s, cy - h + 14 * s], [cx - w + 10 * s, cy + h - 18 * s]], 6 * s, "#ffffff");
  p.poly([[cx - w - 6 * s, cy - h - 18 * s], [cx + w + 6 * s, cy - h - 18 * s], [cx + w + 6 * s, cy - h + 2 * s], [cx - w - 6 * s, cy - h + 2 * s]], "#c0353a", 6 * s);
  for (let i = -2; i <= 2; i++) p.dot(cx + i * 14 * s, cy - h - 8 * s, 3 * s, "#7a1f24");
};

// ---------- beetle (rhinoceros beetle, top view) ----------
const beetleAt = (p, cx, cy, s, ang, ph, seed = 0) => {
  const rot = p.rot; p.rot = [ang, cx, cy];
  const col = ["#5a3418", "#3a2414", "#6a3a1a", "#4a2c16"][seed % 4];
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) {
    const sw = 10 * Math.sin(ph * 6.28 + k * 2 + (sd > 0 ? 3.14 : 0));
    const y0 = cy - 10 * s + k * 34 * s;
    p.stroke([[cx + sd * 30 * s, y0], [cx + sd * 64 * s, y0 - 14 * s + sw * s], [cx + sd * 74 * s, y0 + 18 * s + sw * s]], 7 * s, INK);
  }
  p.ell(cx, cy + 22 * s, 42 * s, 58 * s, col, 6 * s);
  p.stroke([[cx, cy - 30 * s], [cx, cy + 78 * s]], 4 * s, shade(col, 0.6));
  p.ell(cx - 16 * s, cy + 6 * s, 9 * s, 18 * s, shade(col, 1.6), 0);
  p.ell(cx, cy - 46 * s, 26 * s, 20 * s, shade(col, 0.85), 6 * s);
  p.band([[cx, cy - 58 * s], [cx, cy - 104 * s]], shade(col, 0.85), 12 * s, 4 * s, "round");
  p.stroke([[cx, cy - 100 * s], [cx - 14 * s, cy - 116 * s]], 8 * s, INK); p.stroke([[cx, cy - 100 * s], [cx + 14 * s, cy - 116 * s]], 8 * s, INK);
  p.rot = rot;
};
/** beetle card 200x260 (head toward the top of the canvas) */
export const beetle = (ph = 0, seed = 0) => (p) => beetleAt(p, 100, 140, 1, 0, ph, seed);

/** jar standing on the grass, card 300x400 */
export const jar = (n = 3, ph = 0) => (p) => jarAt(p, 150, 230, 2.4, n, ph);
/** the bug net lying in the grass, card 300x600 */
export const netFlat = () => (p) => netHeld(p, 230, 560);

// ---------- calendar 500x620; page = month index, mark = how many days crossed out ----------
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export const calendar = (page = 0, mark = 20) => (p) => {
  p.poly([[30, 60], [470, 60], [470, 600], [30, 600]], "#fbf7ec", 8);
  p.poly([[30, 60], [470, 60], [470, 190], [30, 190]], "#d6342c", 8);
  txt(p, MON[page % 12], 250, 128, 92, "#fff6e6", 0, BLK);
  for (let i = 0; i < 6; i++) p.ell(80 + i * 68, 56, 10, 24, "#9aa0aa", 5);
  let d = 0;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const x = 50 + c * 60, y = 210 + r * 76;
    p.poly([[x, y], [x + 52, y], [x + 52, y + 66], [x, y + 66]], d < mark ? "#f2e6d0" : "#ffffff", 3);
    if (d < mark) { p.stroke([[x + 10, y + 10], [x + 42, y + 56]], 6, "#c0353a"); p.stroke([[x + 42, y + 10], [x + 10, y + 56]], 6, "#c0353a"); }
    d++;
  }
};
/** torn-off calendar page 200x240 */
export const page = (seed = 0) => (p) => {
  p.poly([[20, 20], [180, 26], [176, 220], [24, 214]], "#fbf7ec", 6);
  p.poly([[20, 20], [180, 26], [179, 80], [21, 76]], "#d6342c", 0);
  for (let r = 0; r < 4; r++) p.stroke([[40, 110 + r * 28], [160, 112 + r * 28]], 4, "#d8ccb6");
};

// ---------- piggy bank 500x400; crack 0..1 ----------
export const piggy = (crack = 0, worried = 0) => (p) => {
  for (const x of [150, 220, 290, 350]) p.poly([[x - 22, 290], [x + 22, 290], [x + 20, 360], [x - 20, 360]], "#e88aa8", 6);
  p.ell(250, 220, 170, 120, "#f6a8c0", 8);
  p.ell(200, 175, 60, 30, "#ffd0de", 0);
  p.poly([[300, 110], [345, 60], [360, 125]], "#f6a8c0", 7);
  p.ell(408, 230, 42, 48, "#f08aa8", 7);
  p.dot(396, 218, 7); p.dot(420, 218, 7);
  p.ell(345, 180, 16, worried ? 18 : 16, "#ffffff", 5); p.dot(348 + (worried ? -4 : 0), 182, 8);
  if (worried) p.stroke([[322, 152], [362, 160]], 6);
  p.poly([[210, 104], [290, 104], [290, 116], [210, 116]], INK, 0);
  p.arc(90, 210, 24, 30, 120, 330, 7, INK);
  if (crack > 0) {
    const pts = [[230, 104]]; const n = Math.round(1 + 5 * crack);
    for (let i = 1; i <= n; i++) pts.push([230 + (i % 2 ? 22 : -14), 104 + i * 32]);
    p.stroke(pts, 8, INK);
  }
};
export const coin = () => (p) => { p.ell(50, 50, 40, 40, "#f2c230", 6); p.ell(50, 50, 24, 24, "#e0a820", 4); };
/** 4-point sparkle 400x400 */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 7);
};
export { txt, shade, INK };
