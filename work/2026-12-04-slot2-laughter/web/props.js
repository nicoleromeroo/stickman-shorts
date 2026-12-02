// Laughter epidemic props: HA! laugh bubbles, tears, "YOU" tag, calendar, question mark, virus/bottle icons, red X, stress scribble.
// Respectful tone: nobody is mocked; crying/fainting shown gently. No real people, no logos.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** yellow laugh bubble "HA!", 320x240. k varies the colour/tilt */
export const ha = (k = 0, word = "HA!") => (p) => {
  const col = ["#ffe066", "#ffb3d1", "#9fe8ff", "#b8f08a"][k % 4];
  p.ell(160, 116, 140, 92, col, 9);
  p.poly([[96, 186], [70, 232], [134, 196]], col, 8);
  p.poly([[100, 190], [128, 192], [96, 210]], col, 0);
  txt(p, word, 160, 120, word.length > 3 ? 78 : 96, "#241726", (k % 2 ? 0.12 : -0.12), BLK);
};
/** small floating "ha" text, 220x140 */
export const haSmall = (k = 0) => (p) => { txt(p, k % 2 ? "ha" : "HA", 110, 70, 90, ["#ffe066", "#ffb3d1", "#9fe8ff", "#ffffff"][k % 4], (k % 3 - 1) * 0.2, BLK); };
/** "YOU" tag with a down arrow, 300x260 */
export const youTag = () => (p) => {
  p.poly([[40, 30], [260, 30], [260, 150], [40, 150]], "#ffe066", 9);
  p.poly([[110, 150], [190, 150], [150, 230]], "#ffe066", 9);
  p.poly([[114, 140], [186, 140], [150, 205]], "#ffe066", 0);
  txt(p, "YOU", 150, 94, 92, "#241726", 0, BLK);
};
/** tears painter for person after(): two blue streams under the eyes */
export const tears = (p, m) => {
  const { hc, u } = m;
  for (const s of [-1, 1]) {
    const x = 300 + s * 13 * u;
    p.poly([[x - 3 * u, hc + 4 * u], [x + 3 * u, hc + 4 * u], [x + 4 * u, hc + 22 * u], [x - 4 * u, hc + 22 * u]], "#7fd0ff", 2 * u);
    p.ell(x, hc + 26 * u, 5 * u, 6 * u, "#7fd0ff", 2 * u);
  }
};
/** yellow hair bow marking "you" in both eras */
export const bow = (p, m) => {
  const { hc, H, u } = m, x = 300 + 30 * u, y = hc - 0.78 * H.b;
  p.poly([[x, y], [x - 22 * u, y - 14 * u], [x - 22 * u, y + 14 * u]], "#ffd23a", 3 * u);
  p.poly([[x, y], [x + 22 * u, y - 14 * u], [x + 22 * u, y + 14 * u]], "#ffd23a", 3 * u);
  p.ell(x, y, 6 * u, 6 * u, "#f2a51a", 3 * u);
};
/** wall calendar 500x500; flip 0..1 = page curl */
export const calCard = (top, big, flip = 0) => (p) => {
  p.poly([[60, 100], [440, 100], [440, 460], [60, 460]], "#fbf7ec", 9);
  p.poly([[60, 100], [440, 100], [440, 200], [60, 200]], "#e2453c", 9);
  txt(p, top, 250, 152, 58, "#ffffff", 0, BLK);
  txt(p, big, 250, 335, big.length > 2 ? 130 : 170, "#241726", 0, BLK);
  for (const x of [150, 350]) p.ell(x, 92, 16, 30, null, 8);
  if (flip > 0 && flip < 1) { const h = 360 * (1 - flip); p.poly([[60, 100], [440, 100], [440, 100 + h], [60, 100 + h]], "#efe6d0", 9); }
};
/** big question mark, 260x360 */
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 130, 190, 300, col, 0, BLK); p.g.strokeStyle = INK; };
/** generic virus icon (no face), 400x400 */
export const virus = () => (p) => {
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, x = 200 + Math.cos(a) * 150, y = 200 + Math.sin(a) * 150; p.stroke([[200 + Math.cos(a) * 100, 200 + Math.sin(a) * 100], [x, y]], 12); p.ell(x, y, 22, 22, "#7fd06a", 7); }
  p.ell(200, 200, 112, 112, "#9be36a", 10);
  for (const [x, y, r] of [[160, 170, 22], [240, 230, 28], [230, 150, 14], [165, 250, 16]]) p.ell(x, y, r, r, "#6fb85a", 5);
};
/** generic poison bottle (no skull), 360x460 */
export const bottle = () => (p) => {
  p.poly([[150, 40], [210, 40], [210, 110], [150, 110]], "#a0703a", 8);
  p.poly([[140, 110], [220, 110], [230, 160], [300, 210], [300, 420], [60, 420], [60, 210], [130, 160]], "#8a5ad0", 10);
  p.poly([[90, 250], [270, 250], [270, 350], [90, 350]], "#fbf7ec", 7);
  txt(p, "POISON", 180, 302, 44, "#241726", 0, BLK);
  p.ell(110, 230, 14, 30, "rgba(255,255,255,0.45)", 0);
};
/** big red X, 400x400 */
export const redX = () => (p) => { p.band([[70, 70], [330, 330]], "#e2453c", 70, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 70, 9, "round"); };
/** small red "CLOSED" tag, 360x160 */
export const closedTag = () => (p) => { p.poly([[20, 30], [340, 30], [340, 130], [20, 130]], "#e2453c", 9); txt(p, "CLOSED", 180, 82, 62, "#ffffff", 0, BLK); };
/** grey stress scribble cloud, 360x260 */
export const scribble = (t = 0) => (p) => {
  for (const [x, y, r] of [[110, 140, 70], [180, 110, 85], [255, 140, 70], [180, 170, 70]]) p.ell(x, y, r, r * 0.8, "#7a7f94", 8);
  for (const [x, y, r] of [[110, 140, 66], [180, 110, 81], [255, 140, 66], [180, 170, 66]]) p.ell(x, y, r, r * 0.8, "#7a7f94", 0);
  const pts = []; for (let i = 0; i < 46; i++) { const a = i * 1.7 + t * 2.3, r = 20 + ((i * 7) % 9) * 9; pts.push([180 + Math.cos(a) * r * 1.4, 135 + Math.sin(a) * r * 0.6]); }
  p.stroke(pts, 9, "#2a2232");
  p.poly([[150, 200], [190, 200], [165, 245], [205, 245], [140, 300], [160, 252], [130, 252]], "#ffe066", 6);
};
/** phone held in the hand */
export const phoneHeld = () => (p, hx, hy) => {
  p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5);
  p.poly([[hx - 19, hy - 62], [hx + 19, hy - 62], [hx + 19, hy + 9], [hx - 19, hy + 9]], "#8fd0f0", 0);
};
/** books held under the arm */
export const books = () => (p, hx, hy) => {
  p.poly([[hx - 40, hy - 30], [hx + 40, hy - 30], [hx + 40, hy - 8], [hx - 40, hy - 8]], "#c0353a", 5);
  p.poly([[hx - 36, hy - 8], [hx + 44, hy - 8], [hx + 44, hy + 14], [hx - 36, hy + 14]], "#3a7ad0", 5);
};
/** clipboard */
export const clipboard = () => (p, hx, hy) => {
  p.poly([[hx - 40, hy - 80], [hx + 40, hy - 80], [hx + 40, hy + 20], [hx - 40, hy + 20]], "#a0703a", 5);
  p.poly([[hx - 30, hy - 70], [hx + 30, hy - 70], [hx + 30, hy + 10], [hx - 30, hy + 10]], "#fbf7ec", 0);
  for (let i = 0; i < 4; i++) p.stroke([[hx - 22, hy - 54 + i * 16], [hx + 20, hy - 54 + i * 16]], 3, "#8a8a9a");
};

// ---------- cast ----------
const SK = ["#6a3f26", "#7a4a2e", "#5a3420", "#8a5a3a", "#9a6a46", "#4e2e1c"];
const uni = (i, extra = {}) => ({ jacket: "#f4f1ea", dress: ["#3a6ab0", "#3a6ab0", "#35609f"][i % 3], pants: "#3b3f52", boots: "#3a2a22", buttons: "#c8c4b8", hat: "hair", hair: "#1c1410", skin: SK[i % SK.length], build: "adult", ...extra });
export const YOU62 = uni(1, { skin: "#7a4a2e" });
export const GIRLS = [0, 2, 3, 4, 5, 0, 2, 3, 4, 5, 3, 0].map((s, i) => uni(s + i));
export const YOU_NOW = { jacket: "#7a5ad0", pants: "#2f3a52", boots: "#f4f1ea", buttons: "#5a3ab0", hat: "hair", hair: "#1c1410", skin: "#7a4a2e", build: "adult" };
export const STRANGER = { jacket: "#2f8a6a", pants: "#3a3f48", boots: "#4a3426", buttons: "#1f6a4a", hat: "cap", cap: "#f2c23a", hair: "#6a3a1a", skin: "#f0c8a0", build: "adult" };
export const PASS = [
  { jacket: "#e2453c", pants: "#2a2a3a", boots: "#4a3426", buttons: "#a02a22", hat: "hair", hair: "#e0b060", skin: "#f5d2b0", build: "adult" },
  { jacket: "#3f6fb5", pants: "#3a3f48", boots: "#2a2232", buttons: "#2a4f85", hat: "hair", hair: "#2a201c", skin: "#c98a5a", build: "stout", moustache: "#2a201c" },
  { jacket: "#d04a90", pants: "#3b3f52", boots: "#f4f1ea", buttons: "#a03070", hat: "cap", cap: "#2f3a52", hair: "#1c1410", skin: "#e0a878", build: "adult" },
];
export const DOCTOR = { jacket: "#f4f6f8", pants: "#3a3f48", boots: "#2a2232", buttons: "#9aa0a8", hat: "hair", hair: "#3a2a22", skin: "#8a5a3a", build: "adult", moustache: "#2a1a12" };
export const VILL = [
  { jacket: "#e8a03a", pants: "#3a3f48", boots: "#4a3426", buttons: "#a06a1a", hat: "hair", hair: "#1c1410", skin: "#6a3f26", build: "adult" },
  { jacket: "#2f8a6a", dress: "#d04a5a", pants: "#3a3f48", boots: "#4a3426", buttons: "#1f6a4a", hat: "hair", hair: "#1c1410", skin: "#5a3420", build: "adult" },
  { jacket: "#f4f1ea", pants: "#5a4a3a", boots: "#3a2a22", buttons: "#c8c4b8", hat: "hair", hair: "#2a201c", skin: "#8a5a3a", build: "stout" },
  { jacket: "#6a5ab0", dress: "#e8c23a", pants: "#3a3f48", boots: "#3a2a22", buttons: "#4a3a90", hat: "hair", hair: "#1c1410", skin: "#7a4a2e", build: "adult" },
];
export { txt, shade, INK };
