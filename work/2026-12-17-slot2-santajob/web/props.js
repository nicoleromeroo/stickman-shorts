// Santa's job props: YOU (red hoodie), generic red bobble hat, alarm clock, speed dial, physicist, flakes, sparkles, flames, presents.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#d8383e", "#2f3a52", "#3a2418", "#e8b48a", { buttons: "#f4f1ea" });
export const YOUBACK = { ...YOU, buttons: "#d8383e" };
export const PROF = C("#f2f4f8", "#4a4f66", "#c8c4bc", "#c98e62", { buttons: "#8a94a8", boots: "#3a2a22" });
const hatShape = (p, cx, y, u, flop = 0) => { // y = brim height
  p.poly([[cx - 44 * u, y], [cx - 30 * u, y - 38 * u], [cx + 2 * u, y - 62 * u], [cx + (38 + 10 * flop) * u, y - (52 - 16 * flop) * u], [cx + (62 + 6 * flop) * u, y - (20 - 18 * flop) * u], [cx + 46 * u, y - 22 * u], [cx + 44 * u, y]], "#d8383e", 4.5 * u);
  p.stroke([[cx + 10 * u, y - 44 * u], [cx + 34 * u, y - 34 * u]], 3 * u, "#a8242c");
  p.ell(cx + (63 + 6 * flop) * u, y - (12 - 18 * flop) * u, 12 * u, 12 * u, "#fbfbff", 4 * u);
  p.band([[cx - 46 * u, y + 2 * u], [cx, y + 6 * u], [cx + 46 * u, y + 2 * u]], "#fbfbff", 20 * u, 4 * u, "round");
};
export const hat = (flop = 0) => (p, m) => hatShape(p, 300, m.crown + 0.25 * m.HH, m.u, flop);
export const hatCard = () => (p) => hatShape(p, 180, 250, 2.4, 0);
export const back = (p, m) => { const { H, u, hc } = m; p.ell(300, hc + 2 * u, 1.04 * H.a, 1.02 * H.b, "#3a2418", 4.5 * u); hatShape(p, 300, m.crown + 0.25 * m.HH, u); };
export const glasses = (p, m) => { const u = m.u; for (const s of [-1, 1]) p.ell(300 + s * 14 * u, m.hc, 12 * u, 11 * u, null, 3 * u); p.stroke([[298 - 2 * u, m.hc], [302 + 2 * u, m.hc]], 3 * u); };
/** oversized alarm clock held in front; h = hour-hand turns */
export const clock = (t) => (p, hx, hy, u) => {
  const cx = 300, cy = hy + 14 * u, r = 46 * u;
  for (const s of [-1, 1]) { p.ell(cx + s * 26 * u, cy - 46 * u, 15 * u, 11 * u, "#f2c14e", 3.5 * u); p.stroke([[cx + s * 26 * u, cy + 40 * u], [cx + s * 36 * u, cy + 54 * u]], 7 * u); }
  p.ell(cx, cy, r, r, "#3f7fd0", 4.5 * u); p.ell(cx, cy, r * 0.82, r * 0.82, "#fffaf0", 3 * u);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p.dot(cx + Math.sin(a) * r * 0.68, cy - Math.cos(a) * r * 0.68, (i % 3 ? 1.6 : 3) * u, INK); }
  const A = t * Math.PI * 2, B = A * 12; p.stroke([[cx, cy], [cx + Math.sin(A) * r * 0.4, cy - Math.cos(A) * r * 0.4]], 6 * u); p.stroke([[cx, cy], [cx + Math.sin(B) * r * 0.62, cy - Math.cos(B) * r * 0.62]], 4 * u, "#d8383e"); p.dot(cx, cy, 4 * u, INK);
};
/** speed dial 800x800: a = needle angle (rad, 0 = up), crack 0/1 */
export const dial = (a, crack) => (p) => {
  const g = p.g, c = 400; p.ell(c, c, 372, 372, "#f2c14e", 16); p.ell(c, c, 322, 322, "#fffaf0", 12);
  g.save(); g.lineWidth = 52; g.strokeStyle = "#ff5a4a"; g.beginPath(); g.arc(c, c, 270, Math.PI * 0.12, Math.PI * 0.25); g.stroke(); g.restore();
  for (let i = 0; i <= 9; i++) { const t = -2.36 + i * 0.524, s = Math.sin(t), k = -Math.cos(t); p.stroke([[c + s * 300, c + k * 300], [c + s * (i % 3 ? 268 : 250), c + k * (i % 3 ? 268 : 250)]], i % 3 ? 8 : 14); if (i % 3 === 0) txt(p, String(i * 100), c + s * 188, c + k * 188, 72, INK, 0, BLK); }
  txt(p, "KM/H", c, c - 112, 44, "#8a5a34", 0, BLK);
  if (crack) for (const pts of [[[c + 30, c - 60], [c + 110, c - 150], [c + 90, c - 210], [c + 190, c - 250]], [[c + 30, c - 60], [c - 80, c - 130], [c - 150, c - 110], [c - 240, c - 190]], [[c + 30, c - 60], [c + 140, c + 10], [c + 260, c - 10]], [[c + 30, c - 60], [c - 20, c + 60], [c - 130, c + 190]]]) p.stroke(pts, 8, "#6a7a90");
  const s = Math.sin(a), k = -Math.cos(a); p.poly([[c + s * 255, c + k * 255], [c - k * 20 - s * 50, c + s * 20 - k * 50], [c + k * 20 - s * 50, c - s * 20 - k * 50]], "#d8383e", 9); p.ell(c, c, 36, 36, "#3a3d48", 9);
};
export const flake = () => (p) => p.ell(40, 40, 30, 30, "#ffffff", 0);
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
export const flame = (i) => (p) => { const w = [0, 18, -14][i % 3]; p.poly([[30, 300], [60, 170], [40 + w, 120], [100, 150], [130 + w, 20], [170, 140], [220 + w, 90], [210, 190], [260, 300], [150, 350]], "#ff7a2a", 12); p.poly([[85, 300], [110, 210], [140 + w, 130], [170, 210], [205, 300], [150, 330]], "#ffd84a", 0); };
export const present = (i) => (p) => { const c = ["#2fb59a", "#ff8ab8", "#5ab0ff", "#f2a03c"][i % 4], r = "#fff4d0"; p.poly([[40, 90], [260, 90], [260, 290], [40, 290]], c, 14); p.poly([[130, 90], [170, 90], [170, 290], [130, 290]], r, 0); p.poly([[40, 170], [260, 170], [260, 205], [40, 205]], r, 0); p.poly([[40, 90], [260, 90], [260, 290], [40, 290]], null, 14); p.ell(115, 62, 36, 22, r, 11, 0, 360, 25); p.ell(185, 62, 36, 22, r, 11, 0, 360, -25); };
export const tag = (t) => (p) => { const g = p.g; g.beginPath(); g.roundRect(10, 10, 480, 130, 34); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); p.poly([[210, 138], [290, 138], [250, 190]], "#fff", 12); p.poly([[216, 128], [284, 128], [284, 138], [216, 138]], "#fff", 0); txt(p, t, 250, 82, 84, "#2b4fb0", 0, BLK); };
