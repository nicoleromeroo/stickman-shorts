// Christmas special 1965: own generic props only — no Peanuts characters, no scrawny tree, no logos, no statuette designs.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** wall calendar, 400x520; big = text on the page, flip = 0..1 page flipping up */
export const calendar = (big, small, flip = 0) => (p) => {
  p.poly([[40, 60], [360, 60], [360, 500], [40, 500]], "#fbf7ec", 7);
  p.poly([[40, 60], [360, 60], [360, 150], [40, 150]], "#d23a3a", 7);
  txt(p, small, 200, 108, 46, "#fbf7ec", 0, BLK);
  for (let i = 0; i < 5; i++) p.ell(80 + i * 60, 60, 10, 10, "#3a3440", 4);
  txt(p, big, 200, 300, big.length > 3 ? 90 : 160, INK, 0, BLK);
  if (flip > 0) { const y = 150 + (1 - flip) * 340; p.poly([[40, 150], [360, 150], [360, y], [40, y]], "#efe6cc", 6); }
};
/** music note fx, 200x260 */
export const note = (seed = 0) => (p) => {
  const c = ["#ffe066", "#7ad0ff", "#ff8ab0"][seed % 3];
  p.band([[140, 40], [140, 190]], INK, 14, 0); p.ell(108, 196, 40, 30, c, 7);
  if (seed % 2) p.poly([[140, 40], [196, 70], [196, 100], [140, 72]], c, 6);
};
/** round "NO" badge over a word, 600x400; k = stamp scale */
export const noBadge = (word, k = 1) => (p) => {
  const g = p.g; g.save(); const [X, Y] = p.P(300, 200); g.translate(X, Y); g.scale(k, k); g.rotate(-0.12); g.translate(-X, -Y);
  p.poly([[40, 90], [560, 90], [560, 310], [40, 310]], "#fbf7ec", 9);
  txt(p, word, 300, 205, 84, INK, 0, BLK);
  p.stroke([[60, 300], [540, 100]], 26, "#d42a2a"); g.restore();
};
/** TV schedule board, 600x700; stamp 0..1 */
export const schedule = (stamp = 0) => (p) => {
  p.poly([[30, 30], [570, 30], [570, 670], [30, 670]], "#2a3a4a", 9);
  txt(p, "TV SCHEDULE", 300, 100, 60, "#ffe066", 0, BLK);
  const rows = ["7:00  NEWS", "7:30  CARTOON", "8:00  WESTERN", "8:30  QUIZ", "9:00  MOVIE"];
  rows.forEach((r, i) => { p.poly([[60, 160 + i * 96], [540, 160 + i * 96], [540, 236 + i * 96], [60, 236 + i * 96]], i === 1 ? "#fbf7ec" : "#c8d4dc", 5); txt(p, r, 300, 200 + i * 96, 44, INK, 0, BLK); });
  if (stamp > 0) {
    const g = p.g; g.save(); const [X, Y] = p.P(300, 300); g.translate(X, Y); g.rotate(-0.2); g.scale(stamp, stamp); g.translate(-X, -Y);
    p.stroke([[70, 240], [530, 240], [530, 360], [70, 360], [70, 240]], 12, "#d42a2a"); txt(p, "SCHEDULED", 300, 302, 76, "#d42a2a", 0, BLK); g.restore();
  }
};
/** generic gold trophy cup 300x400 and a medal 300x400 (no award statuette designs) */
export const cup = () => (p) => {
  p.poly([[70, 50], [230, 50], [210, 180], [150, 220], [90, 180]], "#ffcc33", 7);
  p.ell(60, 100, 36, 46, null, 12); p.ell(240, 100, 36, 46, null, 12);
  p.poly([[135, 220], [165, 220], [170, 300], [130, 300]], "#e8b020", 6);
  p.poly([[80, 300], [220, 300], [230, 360], [70, 360]], "#7a4e2c", 7);
  p.ell(115, 100, 14, 30, "#fff2a0", 0);
};
export const medal = () => (p) => {
  p.poly([[100, 20], [150, 20], [170, 170], [130, 170]], "#3a6ad8", 6); p.poly([[200, 20], [150, 20], [130, 170], [170, 170]], "#d23a3a", 6);
  p.ell(150, 250, 100, 100, "#ffcc33", 8); p.ell(150, 250, 66, 66, "#e8b020", 5); txt(p, "★", 150, 256, 80, "#fff2a0", 0, BLK);
};
/** confetti bit */
export const confetti = (seed = 0) => (p) => { const c = ["#ff5a4a", "#ffe066", "#7ad0ff", "#9be36a", "#ff8ab0"][seed % 5]; p.poly([[20, 30], [80, 20], [84, 60], [24, 72]], c, 5); };
/** storyboard sheet on the wall, 400x300: little generic doodles (stars, snow, a house) */
export const board = (seed = 0) => (p) => {
  p.poly([[10, 10], [390, 14], [388, 290], [12, 286]], "#fbf7ec", 6);
  for (let i = 0; i < 3; i++) {
    const x = 30 + i * 122; p.poly([[x, 40], [x + 108, 40], [x + 108, 150], [x, 150]], null, 4);
    const k = (seed + i) % 3;
    if (k === 0) p.ell(x + 54, 95, 22, 22, "#ffe066", 4);
    else if (k === 1) p.poly([[x + 24, 140], [x + 24, 96], [x + 54, 70], [x + 84, 96], [x + 84, 140]], "#e8a070", 4);
    else for (let s = 0; s < 6; s++) p.ell(x + 18 + (s * 37) % 80, 56 + (s * 23) % 80, 6, 6, "#9ab8d8", 0);
  }
  for (let i = 0; i < 4; i++) p.stroke([[40, 190 + i * 24], [350 - (i % 2) * 60, 192 + i * 24]], 5, "#8a826e");
};

// ---------- held props ----------
export const remoteHeld = (p, hx, hy) => { p.poly([[hx - 14, hy - 60], [hx + 14, hy - 60], [hx + 16, hy + 20], [hx - 16, hy + 20]], "#2a2632", 5); p.ell(hx, hy - 42, 6, 6, "#e2453c", 0); for (let i = 0; i < 3; i++) p.ell(hx, hy - 20 + i * 12, 5, 4, "#c8ccd4", 0); };
export const bookHeld = (p, hx, hy) => {
  p.poly([[hx - 80, hy - 60], [hx, hy - 44], [hx, hy + 30], [hx - 80, hy + 14]], "#fbf7ec", 5);
  p.poly([[hx + 80, hy - 60], [hx, hy - 44], [hx, hy + 30], [hx + 80, hy + 14]], "#fbf7ec", 5);
  for (let i = 0; i < 4; i++) { p.stroke([[hx - 66, hy - 36 + i * 14], [hx - 12, hy - 24 + i * 14]], 3, "#8a826e"); p.stroke([[hx + 12, hy - 24 + i * 14], [hx + 66, hy - 36 + i * 14]], 3, "#8a826e"); }
};
export const pencilHeld = (p, hx, hy) => { p.band([[hx - 4, hy - 4], [hx + 30, hy - 74]], "#ffcc33", 12, 4); p.band([[hx + 30, hy - 74], [hx + 36, hy - 88]], "#2a2632", 6, 0); };
export const scriptHeld = (p, hx, hy) => { p.poly([[hx - 44, hy - 80], [hx + 44, hy - 76], [hx + 42, hy + 30], [hx - 46, hy + 26]], "#fbf7ec", 5); for (let i = 0; i < 5; i++) p.stroke([[hx - 32, hy - 58 + i * 16], [hx + 30, hy - 56 + i * 16]], 3, "#8a9ab0"); };
export const cupHeld = (p, hx, hy) => { p.poly([[hx - 40, hy - 110], [hx + 40, hy - 110], [hx + 30, hy - 40], [hx - 30, hy - 40]], "#ffcc33", 5); p.poly([[hx - 8, hy - 40], [hx + 8, hy - 40], [hx + 10, hy], [hx - 10, hy]], "#e8b020", 4); p.poly([[hx - 28, hy], [hx + 28, hy], [hx + 30, hy + 18], [hx - 30, hy + 18]], "#7a4e2c", 4); };

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#c0503a", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea" });
export const YOU65 = C("#4a6a8a", "#2e3440", "#3a2418", "#e8b48a", { buttons: "#d8dce4" });
export const ANIM = C("#7a5a3a", "#3a3440", "#2a1c14", "#d8a878", { moustache: "#2a1c14", buttons: "#c8a24a" });
export const PIANO = C("#2a2a38", "#2a2a38", "#1a1410", "#8a5a3a", { buttons: "#e8e8e8" });
export const KIDS = [C("#3a8ad0", "#2a3a52", "#6a3a1a", "#ffe2c2", { build: "kid" }), C("#e8a03a", "#5a3a2a", "#c08a3a", "#f5d2b0", { build: "kid", dress: "#e8a03a" }),
  C("#5aa06a", "#2a3a52", "#2a1c14", "#c99067", { build: "kid" })];
export const EXECS = [C("#3a3a46", "#3a3a46", "#8a8a90", "#f2d0a8", { build: "stout", buttons: "#d8dce4" }), C("#4a4a3a", "#4a4a3a", "#2a1c14", "#e8b48a", { moustache: "#2a1c14", buttons: "#d8dce4" }),
  C("#2e3a4e", "#2e3a4e", "#5a3418", "#d8a878", { buttons: "#d8dce4" })];
export { txt, shade, INK };
/** snowflake */
export const flake = () => (p) => { p.ell(50, 50, 30, 30, "#ffffff", 5); };
