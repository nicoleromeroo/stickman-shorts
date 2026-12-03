// Kung Fu Fighting leftover: vinyl record cards, take slate, lyric sheet, phone, calendar, question mark, red X, music notes.
// No real people drawn (the singer is a generic "you" card), no logos, no song lyrics.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** vinyl record seen face-on, 500x500. side = "A" | "B" | "" ; spin = label rotation */
export const vinyl = (side = "", lab = "#ffb21a", spin = 0) => (p) => {
  p.ell(250, 250, 225, 225, "#1d1a22", 9);
  for (const r of [190, 160, 130]) p.ell(250, 250, r, r, null, 3);
  p.ell(250, 250, 92, 92, lab, 7);
  if (side) txt(p, side, 250 + 34 * Math.cos(spin), 250 + 34 * Math.sin(spin), 70, "#241726", spin, BLK);
  p.ell(250, 250, 10, 10, "#1d1a22", 0);
  p.ell(170, 150, 40, 14, "rgba(255,255,255,0.22)", 0);
};
/** "SIDE A / SIDE B" tag, 420x150 */
export const sideTag = (s, col = "#ffe066") => (p) => { p.poly([[20, 25], [400, 25], [400, 125], [20, 125]], col, 9); txt(p, s, 210, 78, 66, "#241726", 0, BLK); };
/** clapper slate with TAKE n, 460x380 */
export const slate = (n, clap = 0) => (p) => {
  p.poly([[40, 120], [420, 120], [420, 350], [40, 350]], "#2a2632", 9);
  txt(p, "TAKE " + n, 230, 240, 92, "#ffffff", 0, BLK);
  const a = -0.5 * (1 - clap);
  const g = p.g; g.save(); const [X, Y] = p.P(40, 118); g.translate(X, Y); g.rotate(a); g.translate(-X, -Y);
  p.poly([[40, 70], [420, 70], [420, 118], [40, 118]], "#fbf7ec", 8);
  for (let i = 0; i < 5; i++) p.poly([[70 + i * 76, 70], [108 + i * 76, 70], [86 + i * 76, 118], [48 + i * 76, 118]], "#2a2632", 0);
  g.restore();
};
/** sheet of paper held in the hand (scribbled lines, no words) */
export const sheetHeld = () => (p, hx, hy) => {
  p.poly([[hx - 34, hy - 92], [hx + 30, hy - 96], [hx + 36, hy + 6], [hx - 30, hy + 10]], "#fbf7ec", 5);
  for (let i = 0; i < 5; i++) p.stroke([[hx - 22, hy - 74 + i * 16], [hx + 22 - (i % 2) * 12, hy - 76 + i * 16]], 3, "#8a8a9a");
};
/** record held in the hand */
export const recordHeld = () => (p, hx, hy) => { p.ell(hx, hy - 40, 52, 52, "#1d1a22", 5); p.ell(hx, hy - 40, 20, 20, "#ffb21a", 3); };
/** headphones painter for person after() */
export const cans = (p, m) => {
  const { hc, H, u } = m;
  p.arc(300, hc - 0.1 * H.b, 0.95 * H.b, 0.95 * H.b, 200, 340, 7 * u, "#2a2632");
  for (const s of [-1, 1]) p.ell(300 + s * 0.92 * H.b, hc + 4 * u, 12 * u, 18 * u, "#e2453c", 4 * u);
};
export const phoneHeld = () => (p, hx, hy) => {
  p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5);
  p.poly([[hx - 19, hy - 62], [hx + 19, hy - 62], [hx + 19, hy + 9], [hx - 19, hy + 9]], "#8fd0f0", 0);
};
/** wall calendar 500x500; flip 0..1 = page curl */
export const calCard = (top, big, flip = 0) => (p) => {
  p.poly([[60, 100], [440, 100], [440, 460], [60, 460]], "#fbf7ec", 9);
  p.poly([[60, 100], [440, 100], [440, 200], [60, 200]], "#e2453c", 9);
  txt(p, top, 250, 152, 58, "#ffffff", 0, BLK);
  txt(p, big, 250, 335, 170, "#241726", 0, BLK);
  for (const x of [150, 350]) p.ell(x, 92, 16, 30, null, 8);
  if (flip > 0 && flip < 1) { const h = 360 * (1 - flip); p.poly([[60, 100], [440, 100], [440, 100 + h], [60, 100 + h]], "#efe6d0", 9); }
};
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 130, 190, 300, col, 0, BLK); };
export const redX = () => (p) => { p.band([[70, 70], [330, 330]], "#e2453c", 70, 9, "round"); p.band([[330, 70], [70, 330]], "#e2453c", 70, 9, "round"); };
/** music note, 220x300 */
export const note = (k = 0) => (p) => {
  const col = ["#ffe066", "#ff8ac0", "#7ad0ff", "#9be36a"][k % 4];
  p.band([[150, 60], [150, 220]], INK, 16, 0);
  p.poly([[142, 52], [206, 82], [206, 120], [150, 96]], col, 7);
  p.ell(112, 226, 48, 36, col, 8);
};
/** "zzz" cashier yawn bubble, 300x200 */
export const zzz = () => (p) => { txt(p, "z", 80, 140, 90, "#fbf7ec", -0.2, BLK); txt(p, "z", 150, 100, 110, "#fbf7ec", 0.1, BLK); txt(p, "Z", 230, 60, 130, "#fbf7ec", -0.1, BLK); };
/** star burst label "#1", 400x400 */
export const no1 = () => (p) => {
  const pts = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 140 : 190; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, "#ffe066", 9); txt(p, "#1", 200, 205, 130, "#b8262e", 0, BLK);
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#4a3426", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
// "you": same face in both eras (warm brown skin, black hair); today = teal hoodie, 1974 = orange wide-collar shirt + brown flares
export const YOU_NOW = C("#2fa39a", "#2f3a52", "#1c1410", "#a0683e", { boots: "#f4f1ea" });
export const YOU74 = C("#e8822c", "#7a4e2c", "#1c1410", "#a0683e", { boots: "#3a2a22", buttons: "#fbf7ec" });
export const PRODUCER = C("#7a5ad0", "#3a3f48", "#1c1410", "#c98a5a", { moustache: "#1c1410" });
export const LABEL = C("#3a4258", "#2a2e3a", "#8a5a3a", "#f0c8a0", { buttons: "#e2453c", build: "stout" });
export const CASHIER = C("#9be36a", "#3a3f48", "#e0b060", "#f5d2b0", { hat: "cap", cap: "#e2453c" });
export const DANCERS = [
  C("#ff5a8a", "#f4f1ea", "#3a2a22", "#f0c8a0"), C("#ffe066", "#3a4a8a", "#1c1410", "#6a3f26"), C("#7ad0ff", "#e8822c", "#e0b060", "#f5d2b0"),
  C("#b05ad0", "#2a2e3a", "#1c1410", "#8a5a3a"), C("#ffffff", "#e2453c", "#6a3a1a", "#e0a878"), C("#e2453c", "#ffe066", "#1c1410", "#5a3420"),
  C("#9be36a", "#7a4e2c", "#3a2a22", "#c98a5a"), C("#ff8a3a", "#2f3a52", "#e0b060", "#f0c8a0"),
];
export { txt, shade, INK };
/** "YOU" tag with a down arrow, 300x260 */
export const youTag = () => (p) => {
  p.poly([[40, 30], [260, 30], [260, 150], [40, 150]], "#ffe066", 9);
  p.poly([[110, 150], [190, 150], [150, 230]], "#ffe066", 9);
  p.poly([[114, 140], [186, 140], [150, 205]], "#ffe066", 0);
  txt(p, "YOU", 150, 94, 92, "#241726", 0, '"Arial Black", Impact, sans-serif');
};
