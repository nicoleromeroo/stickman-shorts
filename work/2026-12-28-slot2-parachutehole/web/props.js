// Parachute-hole props: the jumper (orange jumpsuit, silver bob, round goggles), the rival (teal jumpsuit, beard, takeaway coffee),
// held props (big tailor scissors, coffee cup, oar) and effect cards (air puff, air streak, drop, fabric bit, bird, sparkle, splash).
import { INK, txt, shade } from "/engine3d/cast.js";
import { fxSplash } from "/engine3d/toonbase.js";
export * from "/engine3d/cast.js";
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#2a2a30", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const HER = C("#ff7a1a", "#ef6a10", "#d9dbe6", "#b9805a", { buttons: "#ffe2c0", boots: "#3a2a22" });
export const HIM = C("#18a89e", "#12867e", "#6a4426", "#f5d2b0", { buttons: "#e8fff8", boots: "#2a2a30" });
/** round goggles on the forehead (after-callback) */
export const goggles = (p, m) => { const { u, hc, H } = m, y = hc - 0.62 * H.b;
  p.band([[300 - 70 * u, y + 2 * u], [300 + 70 * u, y + 2 * u]], "#3a3a44", 8 * u, 0);
  for (const s of [-1, 1]) { p.ell(300 + s * 25 * u, y, 19 * u, 15 * u, "#7fd4ff", 5 * u); p.ell(300 + s * 25 * u - 6 * u, y - 5 * u, 5 * u, 3.5 * u, "#ffffff", 0); } };
/** short brown beard along the jaw (after-callback) */
export const beard = (p, m) => { const { u, hc, H } = m, y = hc + 0.62 * H.b;
  p.band([[300 - 56 * u, y - 26 * u], [300 - 46 * u, y + 6 * u], [300 - 20 * u, y + 24 * u], [300 + 20 * u, y + 24 * u], [300 + 46 * u, y + 6 * u], [300 + 56 * u, y - 26 * u]], "#6a4426", 14 * u, 3 * u, "round"); };
/** harness straps over the jumpsuit (after-callback) */
export const harness = (p, m) => { const { u, chin, HH } = m;
  for (const s of [-1, 1]) p.band([[300 + s * 38 * u, chin + 0.08 * HH], [300 + s * 26 * u, chin + 0.95 * HH]], "#2a2a36", 9 * u, 2.5 * u);
  p.band([[300 - 44 * u, chin + 0.62 * HH], [300 + 44 * u, chin + 0.62 * HH]], "#2a2a36", 9 * u, 2.5 * u);
  p.ell(300, chin + 0.62 * HH, 10 * u, 8 * u, "#c8ccd6", 3 * u); };
export const both = (...fs) => (p, m) => fs.forEach((fn) => fn && fn(p, m));
/** big tailor scissors, blades up/out; open 0..1 */
export const scissors = (open = 0) => (p, hx, hy, u) => { const a = 0.08 + 0.32 * open;
  for (const s of [-1, 1]) { const ang = -Math.PI / 2 + s * a, ex = hx + Math.cos(ang) * 150 * u + 30 * u, ey = hy + Math.sin(ang) * 150 * u;
    p.poly([[hx + 10 * u, hy - 4 * u], [ex, ey], [hx + 22 * u, hy + 8 * u]], "#e8ecf4", 4 * u); }
  for (const s of [-1, 1]) p.ell(hx - 8 * u + s * 16 * u, hy + 26 * u, 15 * u, 19 * u, "rgba(0,0,0,0)", 7 * u);
  p.ell(hx + 14 * u, hy + 2 * u, 6 * u, 6 * u, "#c0353a", 3 * u); };
/** takeaway coffee cup; tip in radians (spills when tipped) */
export const coffee = (tip = 0) => (p, hx, hy, u) => { const g = p.g, [X, Y] = p.P(hx, hy); g.save(); g.translate(X, Y); g.rotate(tip); g.translate(-X, -Y);
  p.poly([[hx - 22 * u, hy - 46 * u], [hx + 22 * u, hy - 46 * u], [hx + 16 * u, hy + 20 * u], [hx - 16 * u, hy + 20 * u]], "#f4efe2", 4 * u);
  p.poly([[hx - 21 * u, hy - 20 * u], [hx + 21 * u, hy - 20 * u], [hx + 19 * u, hy - 2 * u], [hx - 19 * u, hy - 2 * u]], "#8a4a2a", 0);
  p.poly([[hx - 26 * u, hy - 56 * u], [hx + 26 * u, hy - 56 * u], [hx + 24 * u, hy - 46 * u], [hx - 24 * u, hy - 46 * u]], "#3a3a44", 3 * u); g.restore(); };
/** oar held across */
export const oar = (p, hx, hy, u) => { p.band([[hx - 120 * u, hy + 60 * u], [hx + 150 * u, hy - 70 * u]], "#b07a3e", 10 * u, 3 * u, "round"); p.poly([[hx + 140 * u, hy - 64 * u], [hx + 210 * u, hy - 104 * u], [hx + 224 * u, hy - 84 * u], [hx + 154 * u, hy - 46 * u]], "#c88a4a", 4 * u); };
// ---------- effect cards ----------
/** puff of escaping air, swirly white cloud with motion lines (400x300). t 0..1 */
export const airPuff = (t, dir = 1) => (p) => { const g = p.g; g.globalAlpha = Math.min(1, 2.2 * (1 - t)); const k = 0.5 + 0.7 * t;
  for (const [x, y, r] of [[200, 160, 70], [140, 140, 50], [262, 132, 56], [210, 110, 46]]) p.ell(200 + (x - 200) * k, 150 + (y - 150) * k, r * k, r * k * 0.8, "#ffffff", 7);
  for (const y of [90, 150, 210]) p.stroke([[200 - dir * 30, y], [200 - dir * (140 + 60 * t), y + 8]], 9, "#ffffff"); g.globalAlpha = 1; };
/** vertical air streak (120x400), rises; t 0..1 */
export const airStreak = (t) => (p) => { const g = p.g; g.globalAlpha = 0.95 * Math.sin(Math.PI * t); p.band([[60, 380], [60, 30]], "#ffffff", 22, 5, "round"); p.poly([[20, 70], [100, 70], [60, 8]], "#ffffff", 5); g.globalAlpha = 1; };
export const drop = (col = "#8a4a2a") => (p) => { p.poly([[50, 10], [78, 60], [72, 84], [50, 94], [28, 84], [22, 60]], col, 6); p.ell(42, 60, 6, 9, "#ffffff", 0); };
export const bit = (col = "#ff7a1a") => (p) => { p.poly([[10, 30], [70, 10], [90, 60], [40, 90]], col, 6); };
export const bird = (t) => (p) => { const d = 30 * Math.sin(t * 6.28); p.stroke([[20, 100 - d], [100, 110], [180, 100 - d]], 12); };
export const sparkle = (t) => (p) => { const k = Math.sin(Math.PI * t); p.poly([[100, 100 - 90 * k], [112, 88], [100 + 90 * k, 100], [112, 112], [100, 100 + 90 * k], [88, 112], [100 - 90 * k, 100], [88, 88]], "#fffbe0", 5); };
export const splash = (t) => (p) => fxSplash(p, t);
export const flame = (t) => (p) => { const w = 0.85 + 0.15 * Math.sin(t * 40); p.poly([[100, 300], [40, 180], [70, 90 * w], [100, 10], [130, 90 * w], [160, 180]], "#ff9a2a", 6); p.poly([[100, 290], [70, 200], [100, 90], [130, 200]], "#ffe46a", 0); };
export { txt, shade, INK };
