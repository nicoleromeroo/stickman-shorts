// 65-day night props: YOU (red puffer + teal beanie / pyjamas), townsfolk in plain winter clothes, parent, flakes, sparkles, spoon.
import { INK, txt, shade, SKINS } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#d8383e", "#2f3a52", "#3a2418", "#e8b48a", { buttons: "#f4f1ea", boots: "#f4f1ea" });
export const PJ = C("#7aa8e0", "#7aa8e0", "#3a2418", "#e8b48a", { buttons: "#f4f1ea", boots: "#f4f1ea" });
export const MOM = C("#7b5ac9", "#3b3f52", "#5a3b2a", SKINS[3], { buttons: "#f4f1ea" });
export const FOLK = [
  C("#2f7fd0", "#2f3a52", "#14101a", SKINS[1]), C("#f2a03c", "#3b3f52", "#8a5a34", SKINS[0]), C("#3a8a54", "#2f3a52", "#c8c4bc", SKINS[2]),
  C("#a878c0", "#3b3f52", "#14101a", SKINS[3]), C("#c8664a", "#2f3a52", "#5a3b2a", SKINS[1]), C("#2fb59a", "#3b3f52", "#e8c070", SKINS[0]),
];
const BEANIES = ["#2fa8a0", "#f2c14e", "#3f7fd0", "#e8578a", "#7aa874", "#f4f1ea"];
const beanieShape = (p, cx, y, u, col, pom = "#fbfbff") => { // y = band height
  p.ell(cx, y - 2 * u, 47 * u, 44 * u, col, 4.5 * u, 180, 360);
  for (const dx of [-24, -8, 8, 24]) p.stroke([[cx + dx * u, y - 34 * u], [cx + dx * 1.15 * u, y - 4 * u]], 2.5 * u, shade(col, 0.75));
  p.band([[cx - 48 * u, y + 2 * u], [cx, y + 6 * u], [cx + 48 * u, y + 2 * u]], shade(col, 0.82), 22 * u, 4 * u, "round");
  p.ell(cx, y - 50 * u, 15 * u, 14 * u, pom, 4 * u);
};
export const beanie = (i = 0) => (p, m) => beanieShape(p, 300, m.crown + 0.27 * m.HH, m.u, BEANIES[i % BEANIES.length], i === 5 ? "#e8578a" : "#fbfbff");
export const flake = () => (p) => p.ell(40, 40, 30, 30, "#ffffff", 0);
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
/** spoon held in the hand */
export const spoon = (p, hx, hy, u) => { p.stroke([[hx - 4 * u, hy + 30 * u], [hx + 6 * u, hy - 26 * u]], 6 * u, "#c8ccd8"); p.ell(hx + 8 * u, hy - 34 * u, 10 * u, 13 * u, "#dfe3ee", 3.5 * u); };
/** "Z" for sleepy */
export const zz = () => (p) => { txt(p, "Z", 100, 100, 150, "#ffffff", -0.2, '"Lucky", "Arial Black", Impact, sans-serif'); };
/** pointer hand arrow ("bed") sign held up */
export const bedSign = (p, hx, hy, u) => { p.stroke([[hx, hy + 10 * u], [hx, hy - 40 * u]], 6 * u, "#8a5a34"); const cx = hx, cy = hy - 70 * u; p.poly([[cx - 60 * u, cy - 30 * u], [cx + 60 * u, cy - 30 * u], [cx + 60 * u, cy + 30 * u], [cx - 60 * u, cy + 30 * u]], "#fff4d0", 4.5 * u); txt(p, "BED", cx, cy + 3 * u, 40 * u, "#3f5fb0", 0, '"Lucky", "Arial Black", Impact, sans-serif'); };
