// Santa Tracker props: YOU today (green hoodie), YOU in 1955 (kid, red jumper), a generic colonel (plain olive jacket, no
// insignia), a staff member, volunteers; held phone / old handset / newspaper painters; ring lines, sparkles.
import { INK, txt, shade, SKINS } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const LUCKY = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#2f8f5a", "#334155", "#5a3a22", "#e8b48a");
export const YOU55 = C("#c8443a", "#6a4a32", "#5a3a22", "#e8b48a", { build: "kid", buttons: "#fff4d8", boots: "#5a3a22" });
export const COLONEL = C("#5f6b3c", "#4a5230", "#8a8a8a", SKINS[0], { buttons: "#d7b65a", boots: INK });
export const STAFF = C("#3a4a6a", "#2a3040", "#3a2418", SKINS[1], { buttons: "#c8ccd8", boots: INK });
export const VOLS = [C("#c83a4a", "#2f3a52", "#2a1a12", SKINS[2]), C("#2f6a4c", "#3a3040", "#c8643a", SKINS[0]), C("#3f7fd0", "#2a2c36", "#1a1a1e", SKINS[1]),
  C("#e8b04a", "#4a3a2a", "#6a4a2a", SKINS[0]), C("#8a5ac0", "#2f3a52", "#1a1a1e", SKINS[2])];
/** small modern phone held in front (heldR painter) */
export const phoneHeld = (glow = "#8ab4ff") => (p, hx, hy, u) => {
  p.poly([[hx - 9 * u, hy - 34 * u], [hx + 9 * u, hy - 34 * u], [hx + 9 * u, hy + 2 * u], [hx - 9 * u, hy + 2 * u]], "#1c1630", 3 * u);
  p.poly([[hx - 6 * u, hy - 31 * u], [hx + 6 * u, hy - 31 * u], [hx + 6 * u, hy - 1 * u], [hx - 6 * u, hy - 1 * u]], glow, 0);
};
/** old telephone handset held to the ear (use with arm "face") */
export const handset = (col = "#1c1630") => (p, hx0, hy, u) => {
  const hx = hx0;
  p.band([[hx - 4 * u, hy - 30 * u], [hx + 6 * u, hy - 8 * u], [hx + 6 * u, hy + 14 * u], [hx - 2 * u, hy + 34 * u]], col, 11 * u, 3 * u, "round");
  p.ell(hx - 5 * u, hy - 32 * u, 10 * u, 8 * u, col, 3 * u); p.ell(hx - 3 * u, hy + 36 * u, 10 * u, 8 * u, col, 3 * u);
};
/** a folded newspaper held in front of the chest */
export const paper = (p, hx, hy, u) => {
  const x0 = hx - 46 * u, y0 = hy - 64 * u, w = 92 * u, h = 70 * u;
  p.poly([[x0, y0], [x0 + w, y0 + 4 * u], [x0 + w, y0 + h], [x0, y0 + h - 4 * u]], "#f2ecd8", 4 * u);
  for (let i = 0; i < 5; i++) p.stroke([[x0 + 8 * u, y0 + (16 + i * 11) * u], [x0 + (i === 0 ? 60 : 44) * u, y0 + (17 + i * 11) * u]], (i === 0 ? 5 : 2.5) * u, "#6a6458");
  p.poly([[x0 + 52 * u, y0 + 22 * u], [x0 + 84 * u, y0 + 23 * u], [x0 + 84 * u, y0 + 60 * u], [x0 + 52 * u, y0 + 59 * u]], "#c83a4a", 2 * u);
};
/** ringing lines around an object 300x300 */
export const rings = (k) => (p) => { const g = p.g; g.lineCap = "round"; g.strokeStyle = "#ffe066"; g.lineWidth = 16;
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 70 + i * 45 + (k % 2) * 10; g.beginPath(); g.arc(150, 150, r, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); g.stroke(); } };
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
export const laughNote = () => (p) => { txt(p, "HA!", 150, 100, 110, "#ffe066", -0.15, LUCKY); };
/** small phone held up at the ear (use with arm "raise") */
export const phoneEar = (p, hx, hy, u) => { p.poly([[hx - 9 * u, hy - 40 * u], [hx + 9 * u, hy - 40 * u], [hx + 9 * u, hy + 2 * u], [hx - 9 * u, hy + 2 * u]], "#1c1630", 3 * u); p.poly([[hx - 6 * u, hy - 37 * u], [hx + 6 * u, hy - 37 * u], [hx + 6 * u, hy - 1 * u], [hx - 6 * u, hy - 1 * u]], "#8ab4ff", 0); };
