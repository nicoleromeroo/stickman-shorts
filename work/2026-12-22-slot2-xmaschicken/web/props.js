// Christmas chicken props: YOU (mustard puffer + teal beanie), Tokyo queue folk, clerk, parents, 1974 poster hanger, Victorian gent.
import { INK, txt, shade, SKINS } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const LUCKY = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#f0b030", "#2f3a52", "#3a2418", "#f0c49c", { buttons: "#fff4d8", boots: "#f4f1ea" });
export const YOU74 = C("#f0b030", "#7a4a2c", "#3a2418", "#f0c49c", { buttons: "#fff4d8", boots: "#5a3b2a" });
const B = "#1a141c";
export const FOLK = [
  C("#4a78c8", "#2f3a52", B, SKINS[0]), C("#c85a78", "#3b3f52", B, SKINS[1]), C("#5a9a74", "#2f3a52", "#3a2a22", SKINS[2]),
  C("#8a6ac0", "#3b3f52", B, SKINS[1]), C("#d8d0c4", "#2f3a52", "#5a3b2a", SKINS[0]), C("#3aa0a8", "#3b3f52", B, SKINS[2]),
  C("#6a7488", "#2f3a52", "#c8c4bc", SKINS[1]), C("#c87848", "#3b3f52", B, SKINS[0]),
];
export const CLERK = C("#e07a2c", "#3b3f52", B, SKINS[1], { hat: "cap", cap: "#e07a2c", buttons: "#fff4d8" });
export const HANGER = C("#6f8a5a", "#7a5a3c", B, SKINS[2], { hat: "cap", cap: "#8a6a44" });
export const MUM = C("#c85a78", "#3b3f52", B, SKINS[0]);
export const DAD = C("#4a78a8", "#3b3f52", B, SKINS[1]);
export const GENT = { jacket: "#3a3448", pants: "#2a2632", boots: INK, hat: "tophat", moustache: "#6a5a4c", buttons: "#d7b65a", skin: SKINS[0], sash: "#8a2a34" };
export const beanie = (col = "#2fa8a0", pom = "#fbfbff") => (p, m) => {
  const cx = 300, y = m.crown + 0.27 * m.HH, u = m.u;
  p.ell(cx, y - 2 * u, 47 * u, 44 * u, col, 4.5 * u, 180, 360);
  for (const dx of [-24, -8, 8, 24]) p.stroke([[cx + dx * u, y - 34 * u], [cx + dx * 1.15 * u, y - 4 * u]], 2.5 * u, shade(col, 0.75));
  p.band([[cx - 48 * u, y + 2 * u], [cx, y + 6 * u], [cx + 48 * u, y + 2 * u]], shade(col, 0.82), 22 * u, 4 * u, "round");
  p.ell(cx, y - 50 * u, 15 * u, 14 * u, pom, 4 * u);
};
/** golden drumstick in the hand */
export const drumstick = (p, hx, hy, u) => {
  p.band([[hx, hy + 12 * u], [hx + 5 * u, hy - 22 * u]], "#fff6e2", 9 * u, 3.5 * u, "round");
  p.ell(hx - 1 * u, hy + 15 * u, 7 * u, 6 * u, "#fff6e2", 3.5 * u);
  p.ell(hx + 9 * u, hy - 44 * u, 21 * u, 27 * u, "#c8782c", 4.5 * u); p.ell(hx + 2 * u, hy - 52 * u, 8 * u, 10 * u, "#e8a04c", 0);
  for (const [a, b] of [[14, -34], [18, -50], [6, -32]]) p.ell(hx + a * u, hy + b * u, 3 * u, 2.4 * u, "#9a5620", 0);
};
export const fork = (p, hx, hy, u) => { p.stroke([[hx, hy + 24 * u], [hx + 4 * u, hy - 30 * u]], 6 * u, "#c8ccd8"); for (const d of [-8, 0, 8]) p.stroke([[hx + 4 * u + d * u, hy - 30 * u], [hx + 5 * u + d * u, hy - 52 * u]], 4 * u, "#dfe3ee"); };
export const brush = (p, hx, hy, u) => { p.band([[hx, hy + 14 * u], [hx, hy - 30 * u]], "#8a5a34", 7 * u, 3 * u, "round"); p.poly([[hx - 20 * u, hy - 30 * u], [hx + 20 * u, hy - 30 * u], [hx + 17 * u, hy - 58 * u], [hx - 17 * u, hy - 58 * u]], "#f4ecd8", 4 * u); };
export const ideaSign = (p, hx, hy, u) => {
  p.band([[hx, hy + 10 * u], [hx, hy - 34 * u]], "#8a5a34", 7 * u, 3 * u, "round");
  hx -= 8 * u; const cy = hy - 72 * u, w = 50 * u, h = 36 * u;
  p.poly([[hx - w, cy - h], [hx + w, cy - h], [hx + w, cy + h], [hx - w, cy + h]], "#fff4d0", 5 * u);
  txt(p, "MY", hx, cy - 13 * u, 28 * u, "#8a2a34", 0, LUCKY); txt(p, "IDEA!", hx, cy + 18 * u, 28 * u, "#8a2a34", 0, LUCKY);
};
/** speech bubble with one origin story (600 x 420) */
export const bubble = (l1, l2, col, tail = -1) => (p) => {
  p.poly([[300 + tail * 60, 300], [300 + tail * 150, 405], [300 + tail * 130, 290]], "#fffaf0", 9);
  p.ell(300, 180, 280, 150, "#fffaf0", 10);
  p.poly([[300 + tail * 66, 290], [300 + tail * 128, 280], [300 + tail * 110, 316]], "#fffaf0", 0);
  txt(p, l1, 300, l2 ? 140 : 185, 82, col, 0, LUCKY); if (l2) txt(p, l2, 300, 232, 82, col, 0, LUCKY);
};
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
