// Beard tax props: beard + fur hat (after-callbacks), scissors, scroll, coins, beard token, 1698 tsar/boyars/merchant.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

/** full beard below the mouth with sideburns; len 0.6..1.6 */
export const beard = (col, len = 1) => (p, m) => {
  const { hc, H, u, chin } = m, cx = 300, a = H.a;
  const bot = chin + 46 * u * len;
  const outer = [[cx - a * 0.97, hc - 6 * u], [cx - a * 1.02, hc + 22 * u], [cx - a * 0.8, chin + 10 * u], [cx - 26 * u, bot - 10 * u], [cx, bot], [cx + 26 * u, bot - 10 * u], [cx + a * 0.8, chin + 10 * u], [cx + a * 1.02, hc + 22 * u], [cx + a * 0.97, hc - 6 * u],
    [cx + a * 0.8, hc - 4 * u], [cx + a * 0.62, hc + 26 * u], [cx + 20 * u, hc + 34 * u], [cx, hc + 36 * u], [cx - 20 * u, hc + 34 * u], [cx - a * 0.62, hc + 26 * u], [cx - a * 0.8, hc - 4 * u]];
  p.poly(outer, col, 4.2 * u);
  for (let i = 0; i < 5; i++) { const x = cx - 28 * u + i * 14 * u; p.stroke([[x, chin + 4 * u], [x + 3 * u, chin + 24 * u * len]], 2.4 * u, shade(col, 0.72)); }
  // moustache over the mouth corners
  for (const s of [-1, 1]) p.poly([[cx, hc + 16 * u], [cx + s * 30 * u, hc + 14 * u], [cx + s * 40 * u, hc + 26 * u], [cx + s * 12 * u, hc + 22 * u]], col, 3.4 * u);
};
/** tall boyar fur hat */
export const furHat = (col = "#6a4a3a", top = "#a8322e") => (p, m) => {
  const { hc, H, u, crown } = m, cx = 300, a = H.a;
  const yb = crown + 0.42 * 2 * H.b;
  p.poly([[cx - a * 0.78, yb - 10 * u], [cx - a * 0.86, crown - 52 * u], [cx, crown - 62 * u], [cx + a * 0.86, crown - 52 * u], [cx + a * 0.78, yb - 10 * u]], top, 4.2 * u);
  p.poly([[cx - a * 1.02, yb], [cx - a * 0.98, yb - 34 * u], [cx + a * 0.98, yb - 34 * u], [cx + a * 1.02, yb]], col, 4.2 * u);
  for (let i = 0; i < 9; i++) p.stroke([[cx - a * 0.9 + i * a * 0.225, yb - 30 * u], [cx - a * 0.88 + i * a * 0.225, yb - 6 * u]], 2 * u, shade(col, 0.7));
};
/** tricorn for the tsar */
export const tricorn = (col = "#24202a") => (p, m) => {
  const { u, crown, H } = m, cx = 300, yb = crown + 0.3 * 2 * H.b;
  p.poly([[cx - 74 * u, yb - 4 * u], [cx - 40 * u, yb - 44 * u], [cx, yb - 30 * u], [cx + 40 * u, yb - 44 * u], [cx + 74 * u, yb - 4 * u], [cx, yb + 8 * u]], col, 4.2 * u);
  p.stroke([[cx - 70 * u, yb - 6 * u], [cx, yb + 4 * u], [cx + 70 * u, yb - 6 * u]], 3 * u, "#e8c45a");
};
export const combo = (...fns) => (p, m) => fns.forEach((f) => f && f(p, m));
/** held scissors (open 0..1) */
export const scissors = (open = 1) => (p, hx, hy) => {
  const a = 0.15 + 0.35 * open, g = p.g;
  for (const s of [-1, 1]) { g.save(); const [X, Y] = p.P(hx, hy); g.translate(X, Y); g.rotate(-Math.PI / 2 + s * a); g.translate(-X, -Y);
    p.poly([[hx - 7, hy - 20], [hx + 7, hy - 20], [hx + 2, hy - 190], [hx - 2, hy - 190]], "#d8dde6", 5); g.restore(); }
  for (const s of [-1, 1]) p.ell(hx + s * 22, hy + 22, 20, 16, "#c0353a", 6);
  p.dot(hx, hy - 18, 7, INK);
};
/** big scissors effect card 600x600 (snap 0..1) */
export const bigScissors = (open = 1) => (p) => {
  const g = p.g; g.save(); g.translate(300, 380); const a = 0.08 + 0.32 * open;
  for (const s of [-1, 1]) { g.save(); g.rotate(s * a); p.poly([[-14, -10], [14, -10], [4, -330], [-4, -330]], "#e2e6ee", 7); p.ell(s * 0, 70, 46, 38, "#c0353a", 8); p.ell(0, 70, 20, 16, "#fffaf0", 5); g.restore(); }
  p.dot(0, -10, 12, INK); g.restore();
};
/** unrolled decree held at chest */
export const scroll = (p, hx, hy) => {
  p.poly([[hx - 140, hy - 170], [hx + 40, hy - 170], [hx + 40, hy + 60], [hx - 140, hy + 60]], "#f3e6c4", 5);
  p.ell(hx - 50, hy - 170, 100, 14, "#e0cfa0", 5); p.ell(hx - 50, hy + 60, 100, 14, "#e0cfa0", 5);
  for (let i = 0; i < 6; i++) p.stroke([[hx - 120, hy - 130 + i * 30], [hx + 20 - (i % 2) * 30, hy - 130 + i * 30]], 5, "#8a7a5a");
  p.ell(hx - 50, hy + 30, 16, 16, "#c0353a", 4);
};
/** single coin held */
export const coinHeld = (p, hx, hy) => { p.ell(hx, hy - 30, 34, 34, "#e8b53a", 6); p.ell(hx, hy - 30, 20, 20, "#f6d36a", 0); };
/** spinning coin effect card 300x300 */
export const coin = (spin = 0) => (p) => { const w = Math.max(0.12, Math.abs(Math.cos(spin * 6.283))); p.ell(150, 150, 120 * w, 120, "#e8b53a", 8); p.ell(150, 150, 76 * w, 76, "#f6d36a", 0); };
/** copper beard token, 700x700 card. side "face" (beard + 1705), "text" (later message). spin 0..1 */
export const token = (side = "face", spin = 0, glint = 0) => (p) => {
  const w = Math.max(0.08, Math.abs(Math.cos(spin * 6.283))), g = p.g;
  g.save(); g.translate(350, 350); g.scale(w, 1); g.translate(-350, -350);
  p.ell(350, 350, 300, 300, "#b8683a", 12); p.ell(350, 350, 262, 262, "#d0804a", 6); p.ell(350, 350, 262, 262, null, 0);
  if (side === "face") {
    p.ell(350, 300, 80, 40, "#9a5230", 7); // nose + moustache
    p.poly([[220, 300], [260, 360], [300, 470], [350, 520], [400, 470], [440, 360], [480, 300], [420, 340], [350, 350], [280, 340]], "#9a5230", 7);
    p.ell(350, 382, 34, 14, "#d0804a", 5);
    txt(p, "1705", 350, 175, 70, "#6a3420");
  } else {
    txt(p, "THE BEARD", 350, 235, 60, "#5a2a18"); txt(p, "IS A", 350, 310, 60, "#5a2a18"); txt(p, "USELESS", 350, 385, 60, "#5a2a18"); txt(p, "BURDEN", 350, 460, 60, "#5a2a18");
  }
  if (glint > 0) { g.globalAlpha = glint; p.poly([[200, 140], [260, 140], [140, 560], [80, 560]], "#fff6d8", 0); g.globalAlpha = 1; }
  g.restore();
};
/** law board on two posts, 800x1000 card */
export const lawBoard = () => (p) => {
  p.poly([[40, 40], [760, 40], [760, 400], [40, 400]], "#f3e6c4", 10);
  txt(p, "NEW LAW", 400, 120, 84, "#a8322e"); txt(p, "BEARD = TAX", 400, 270, 96, "#241726");
  p.stroke([[300, 400], [300, 990]], 18, "#6a4a32"); p.stroke([[500, 400], [500, 990]], 18, "#6a4a32");
};
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"];
export const TSAR = { jacket: "#2f5f4a", pants: "#2a2a34", boots: "#14101a", buttons: "#f2c23a", hat: "hair", hair: "#3a2a22", skin: "#f5c9a0", moustache: "#2a1e18", sash: "#3a6fc0", build: "adult" };
export const BOYAR = (v) => ({ jacket: ["#a8322e", "#6a3fa0", "#c07a2a", "#2f6f8a"][v % 4], pants: "#3a2a34", boots: "#6a3a22", buttons: "#f2c23a", hat: null, skin: SK[v % 4], build: v % 2 ? "stout" : "adult" });
export const BEARDC = ["#6a4a32", "#3a2a22", "#9a7a5a", "#c9a06a"];
export const MERCHANT = { jacket: "#7a2e8a", pants: "#2f2a40", boots: "#5a3a22", buttons: "#f2c23a", hat: null, skin: "#ffe2c2", build: "stout" };
export const HERALD = { jacket: "#c0302e", pants: "#f1efe6", boots: "#14101a", buttons: "#f2c23a", hat: "cap", cap: "#2f4f8a", skin: "#ecd0b6" };
export const GUARD = { jacket: "#2f5f4a", pants: "#c9b48a", boots: "#14101a", buttons: "#f2c23a", hat: "shako", skin: "#f5c9a0", moustache: "#4a3426" };
export { txt, shade };
