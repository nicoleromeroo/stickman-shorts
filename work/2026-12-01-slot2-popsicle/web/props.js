// Popsicle props: young Frank (kid), grown-up Frank, his two kids, cup with stick, frozen pop, thermometer, frost, signs.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const FRANK_KID = { jacket: "#3f7ac0", pants: "#6a5a44", boots: "#4a3426", buttons: "#f4f1ea", hat: "cap", cap: "#d8533a", skin: "#ffe2c2", build: "kid" };
export const FRANK_DAD = { jacket: "#3f6aa0", pants: "#4a4038", boots: "#3a2a1e", buttons: "#f4f1ea", hat: "cap", cap: "#d8533a", skin: "#ffe2c2", moustache: "#7a5236" };
export const KID = (v) => ({ jacket: ["#e0607a", "#4fa860"][v % 2], pants: ["#3b4f7a", "#5a4a3a"][v % 2], boots: "#3a2a1e", buttons: "#ffffff", hat: v % 2 ? "cap" : "hair", cap: "#f2c23a", hair: "#8a5a2a", skin: ["#f5c9a0", "#ffe2c2"][v % 2], build: "kid" });
const POP = "#f08a3a", POP_L = "#ffc27a";
/** drink cup (glass) with stirring stick, 200x260 card, base at y=250. frozen 0..1 */
export const cup = (fr = 0) => (p) => {
  p.poly([[150, 24], [96, 120], [104, 126], [158, 30]], "#d9b27a", 5); // stick
  const liq = fr > 0.5 ? POP : "#f4a65a";
  p.poly([[40, 70], [160, 70], [150, 248], [50, 248]], "#dff1fb", 7);
  p.poly([[46, 110], [154, 110], [148, 242], [52, 242]], liq, 0);
  if (fr > 0) { const g = p.g; g.globalAlpha = Math.min(1, fr); for (let i = 0; i < 6; i++) p.stroke([[60 + i * 16, 112], [70 + i * 14, 150 + (i % 3) * 20]], 4, "#ffffff"); p.poly([[46, 104], [154, 104], [152, 118], [48, 118]], "#ffffff", 0); g.globalAlpha = 1; }
  p.poly([[40, 70], [160, 70], [150, 248], [50, 248]], null, 7);
  p.stroke([[60, 90], [66, 230]], 6, "rgba(255,255,255,0.8)");
};
/** frozen pop held in a hand (held painter) */
export const popHeld = (p, hx, hy) => {
  p.poly([[hx - 8, hy + 30], [hx + 8, hy + 30], [hx + 8, hy - 60], [hx - 8, hy - 60]], "#d9b27a", 5);
  p.poly([[hx - 48, hy - 50], [hx + 48, hy - 50], [hx + 42, hy - 210], [hx - 42, hy - 210]], POP, 7);
  p.poly([[hx - 30, hy - 70], [hx - 18, hy - 70], [hx - 14, hy - 190], [hx - 26, hy - 190]], POP_L, 0);
  for (let i = 0; i < 4; i++) p.ell(hx + 20 - i * 14, hy - 200 + i * 8, 6, 4, "#ffffff", 0);
};
/** wooden hand sign on a pole (held painter): text, crossed 0..1 */
const sign = (text, crossed = 0, col = "#f6efdc") => (p, hx, hy) => {
  p.stroke([[hx, hy + 40], [hx, hy - 260]], 10, "#8a5a34");
  p.poly([[hx - 150, hy - 380], [hx + 150, hy - 380], [hx + 150, hy - 250], [hx - 150, hy - 250]], col, 7);
  txt(p, text, hx, hy - 312, text.length > 8 ? 46 : 58, "#c0353a", 0, '"Arial Black", Impact, sans-serif');
  if (crossed > 0) { p.stroke([[hx - 140, hy - 260], [hx - 140 + 280 * crossed, hy - 260 - 110 * crossed]], 14, INK); }
};
export const signE = (crossed = 0) => sign("EPSICLE", crossed);
export const signP = sign("POP'S 'SICLE", 0, "#fff2b0");
/** thermometer card 200x600, level 0..1 */
export const thermo = (lv) => (p) => {
  p.poly([[70, 30], [130, 30], [130, 500], [70, 500]], "#f4f1ea", 7);
  p.ell(100, 520, 50, 50, "#d83a3a", 7);
  const top = 480 - 420 * lv; p.poly([[88, top], [112, top], [112, 510], [88, 510]], "#d83a3a", 0);
  for (let i = 0; i < 8; i++) p.stroke([[130, 80 + i * 55], [150, 80 + i * 55]], 5);
  if (lv < 0.2) { txt(p, "❄", 100, 300, 70, "#7ab8ff"); }
};
/** frost sparkle */
export const frost = (t) => (p) => { const g = p.g; g.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 6.28)); p.stroke([[50, 10], [50, 90]], 8, "#ffffff"); p.stroke([[10, 50], [90, 50]], 8, "#ffffff"); p.stroke([[22, 22], [78, 78]], 5, "#dff1fb"); p.stroke([[78, 22], [22, 78]], 5, "#dff1fb"); g.globalAlpha = 1; };
/** soda powder packet (held) and a spoon/stick stirring */
export const packet = (p, hx, hy) => { p.poly([[hx - 40, hy - 100], [hx + 40, hy - 100], [hx + 40, hy + 10], [hx - 40, hy + 10]], "#f2c23a", 6); txt(p, "SODA", hx, hy - 50, 26, "#c0353a"); };
export const stickHeld = (p, hx, hy) => { p.poly([[hx - 6, hy + 60], [hx + 6, hy + 60], [hx + 6, hy - 90], [hx - 6, hy - 90]], "#d9b27a", 5); };
export const moon = () => (p) => { p.ell(300, 300, 240, 240, "#fff6d8", 0); p.ell(230, 250, 40, 34, "#efe2b8", 0); p.ell(360, 380, 30, 26, "#efe2b8", 0); };
export { txt, shade };
