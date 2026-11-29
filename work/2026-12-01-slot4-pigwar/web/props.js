// Pig War props: pig card (own design), 1859 farmer, US + British soldiers, admiral, flags, potato, halo.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

const PK = "#f4a7b4", PK_D = "#d9808f", PK_L = "#ffd0d8";
/** pig on a 600x500 card, feet at y=480. o: {dir 1 right/-1 left, mode stand|dig|walk|dead|angel, phase 0..1, expr happy|shock|smug|sleep, blink, halo 0..1} */
export const pig = (o = {}) => (p) => {
  const g = p.g, dir = o.dir ?? 1, ph = (o.phase ?? 0) * Math.PI * 2, mode = o.mode ?? "stand";
  g.save();
  if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const bob = mode === "walk" ? 6 * Math.abs(Math.sin(ph)) : 0;
  const dig = mode === "dig" ? 0.5 + 0.5 * Math.sin(ph) : 0;
  const by = 300 - bob;
  // legs
  const legs = [[200, 0], [250, 1], [370, 0], [420, 1]];
  for (const [x, k] of legs) {
    const sw = mode === "walk" ? 18 * Math.sin(ph + k * Math.PI) : 0;
    p.poly([[x - 22, by + 40], [x + 22, by + 40], [x + 20 + sw, 470], [x - 20 + sw, 470]], k ? PK : PK_D, 7);
    p.poly([[x - 21 + sw, 448], [x + 21 + sw, 448], [x + 22 + sw, 478], [x - 22 + sw, 478]], "#6a4a3a", 6);
  }
  // curly tail
  p.arc(120, by - 30, 26, 22, 90, 420, 9, PK_D);
  // body
  p.ell(300, by, 190, 130, PK, 10);
  p.ell(260, by - 60, 90, 40, PK_L, 0);
  p.ell(330, by + 60, 120, 40, PK_D, 0);
  // head (dips when digging)
  const hx = 470, hy = 230 + dig * 120;
  g.save(); g.translate(hx, hy); g.rotate(dig * 0.5);
  p.poly([[-30, -90], [-70, -150], [-10, -110]], PK_D, 7); // back ear
  p.ell(0, 0, 100, 92, PK, 10);
  p.poly([[20, -80], [60, -150], [60, -70]], PK, 7); // front ear
  p.ell(70, 25, 44, 36, PK_L, 7); // snout
  p.ell(58, 25, 8, 12, "#b05a6a", 0); p.ell(86, 25, 8, 12, "#b05a6a", 0);
  const e = o.expr ?? "happy";
  const ex = 10, ey = -25;
  if (mode === "dead") { p.stroke([[ex - 14, ey - 14], [ex + 14, ey + 14]], 7); p.stroke([[ex - 14, ey + 14], [ex + 14, ey - 14]], 7); }
  else if ((o.blink ?? 0) >= 0.5 || e === "sleep") p.arc(ex, ey + 4, 16, 10, 200, 340, 7);
  else { p.ell(ex, ey, 18, 20, "#fffaf0", 5); p.ell(ex + 5, ey + 2, e === "shock" ? 5 : 9, e === "shock" ? 5 : 10, INK, 0); if (e === "smug") p.stroke([[ex - 20, ey - 14], [ex + 20, ey - 20]], 8); }
  if (e === "happy" && mode !== "dead") p.arc(40, 62, 30, 16, 20, 160, 6);
  if (e === "shock" && mode !== "dead") p.ell(40, 70, 14, 16, "#6a2a3a", 5);
  if (mode === "dead") p.stroke([[20, 66], [60, 60]], 6);
  g.restore();
  if (mode === "dig") for (let i = 0; i < 4; i++) { const t = ((o.phase ?? 0) + i / 4) % 1; p.ell(560 - t * 40, 420 - t * 120 - i * 10, 14 + i * 3, 12 + i * 2, "#7a5236", 5); }
  g.restore();
};
/** halo + small wings drawn as their own card (600x600) */
export const halo = (t = 0) => (p) => {
  const y = 120 + 6 * Math.sin(t * 6.28);
  p.arc(300, y, 150, 40, 0, 360, 34, "#241726"); p.arc(300, y, 150, 40, 0, 360, 22, "#ffe066");
};
export const wings = (t = 0) => (p) => {
  const a = 0.15 * Math.sin(t * 6.28 * 2);
  for (const s of [-1, 1]) { const g = p.g; g.save(); g.translate(300 + s * 60, 300); g.rotate(s * (-0.4 + a));
    p.poly([[0, 0], [s * 220, -120], [s * 240, -40], [s * 200, 20], [s * 120, 40]], "#ffffff", 8);
    p.stroke([[s * 60, -10], [s * 190, -70]], 5, "#c9d6e8"); p.stroke([[s * 60, 10], [s * 180, -10]], 5, "#c9d6e8"); g.restore(); }
};
/** potato */
export const potato = (s = 0) => (p) => { p.ell(100, 70, 80, 52, "#c99a5a", 7); p.ell(70, 60, 8, 6, "#8a6a3a", 0); p.ell(125, 82, 7, 5, "#8a6a3a", 0); p.ell(110, 50, 6, 5, "#8a6a3a", 0); };
/** simplified 1859-style flags on a pole, 400x600 card, pole foot at y=590 */
const stripes = (p, x, y, w, h) => { for (let i = 0; i < 7; i++) p.poly([[x, y + i * h / 7], [x + w, y + i * h / 7], [x + w, y + (i + 0.5) * h / 7], [x, y + (i + 0.5) * h / 7]], "#c0353a", 0); };
export const flagUS = (t = 0) => (p) => {
  p.stroke([[40, 590], [40, 30]], 12, "#6a4a32");
  const w = 300, h = 190, x = 46, y = 40, wv = 10 * Math.sin(t * 6.28);
  p.poly([[x, y], [x + w, y + wv], [x + w, y + h + wv], [x, y + h]], "#f6f1e6", 6);
  stripes(p, x + 4, y + 4, w - 8, h - 8);
  p.poly([[x + 4, y + 4], [x + 130, y + 4], [x + 130, y + 104], [x + 4, y + 104]], "#2f4f9a", 0);
  for (let i = 0; i < 12; i++) p.ell(x + 20 + (i % 4) * 30, y + 22 + Math.floor(i / 4) * 30, 6, 6, "#ffffff", 0);
  p.poly([[x, y], [x + w, y + wv], [x + w, y + h + wv], [x, y + h]], null, 6);
};
export const flagUK = (t = 0) => (p) => {
  p.stroke([[40, 590], [40, 30]], 12, "#6a4a32");
  const w = 300, h = 170, x = 46, y = 40, wv = 10 * Math.sin(t * 6.28 + 1);
  p.poly([[x, y], [x + w, y + wv], [x + w, y + h + wv], [x, y + h]], "#24418a", 6);
  p.stroke([[x + 6, y + 6], [x + w - 6, y + h - 6 + wv]], 30, "#ffffff"); p.stroke([[x + 6, y + h - 6], [x + w - 6, y + 6 + wv]], 30, "#ffffff");
  p.stroke([[x + 6, y + 6], [x + w - 6, y + h - 6 + wv]], 10, "#c0353a"); p.stroke([[x + 6, y + h - 6], [x + w - 6, y + 6 + wv]], 10, "#c0353a");
  p.stroke([[x + w / 2, y + 4], [x + w / 2, y + h - 4 + wv]], 46, "#ffffff"); p.stroke([[x + 4, y + h / 2], [x + w - 4, y + h / 2 + wv]], 46, "#ffffff");
  p.stroke([[x + w / 2, y + 4], [x + w / 2, y + h - 4 + wv]], 26, "#c0353a"); p.stroke([[x + 4, y + h / 2], [x + w - 4, y + h / 2 + wv]], 26, "#c0353a");
  p.poly([[x, y], [x + w, y + wv], [x + w, y + h + wv], [x, y + h]], null, 6);
};
/** small hand flag held by a character */
export const handFlagUS = (p, hx, hy) => { p.stroke([[hx, hy + 40], [hx, hy - 220]], 8, "#6a4a32"); p.poly([[hx, hy - 220], [hx + 130, hy - 214], [hx + 128, hy - 130], [hx, hy - 136]], "#f6f1e6", 5);
  for (let i = 0; i < 4; i++) p.poly([[hx + 3, hy - 214 + i * 21], [hx + 127, hy - 210 + i * 21], [hx + 127, hy - 200 + i * 21], [hx + 3, hy - 204 + i * 21]], "#c0353a", 0);
  p.poly([[hx + 3, hy - 216], [hx + 58, hy - 214], [hx + 58, hy - 176], [hx + 3, hy - 178]], "#2f4f9a", 0); };
export const spyglass = (p, hx, hy) => { p.poly([[hx - 10, hy - 20], [hx + 90, hy - 50], [hx + 96, hy - 30], [hx - 4, hy]], "#c8a24a", 5); };
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"];
export const FARMER = { jacket: "#c9a874", pants: "#4f6a8a", boots: "#4a3426", buttons: "#5a4a3a", hat: "cap", cap: "#a8322e", skin: "#f5c9a0", moustache: "#5a3b2a" };
export const BRIT = { jacket: "#c0302e", pants: "#2f3446", boots: "#1f1a1a", buttons: "#f2c23a", hat: "tophat", skin: "#ffe2c2", moustache: "#c9a06a", build: "stout" };
export const US = (v) => ({ jacket: ["#2f4f8a", "#34548f", "#2a467a"][v % 3], pants: "#6f8fb0", boots: "#1f1a1a", buttons: "#f2c23a", hat: "shako", skin: SK[v % 4], belt: "#f1efe6" });
export const UK = (v) => ({ jacket: ["#c0302e", "#b02a2a", "#c83a34"][v % 3], pants: "#2f3446", boots: "#1f1a1a", buttons: "#f4f1ea", hat: "shako", skin: SK[(v + 1) % 4], belt: "#f1efe6" });
export const ADMIRAL = { jacket: "#1f2a4a", pants: "#1f2a4a", boots: "#14101a", buttons: "#f2c23a", hat: "shako_tall", skin: "#ffe2c2", moustache: "#e8e8e8", sash: "#f2c23a", build: "stout" };
export { txt, shade };
