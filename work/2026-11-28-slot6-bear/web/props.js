// Wojtek the bear + army props (own designs).
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

const FUR = "#8a5a36", FUR_D = "#6e4529", MUZ = "#e2c39a", BELLY = "#b07a4c";
/** standing bear on the 600x1000 card, soles at y=975. o: {cub, expr, armL, armR ('down'|'up'|'salute'|'carry'|'hug'), crate:'full'|'empty'|null, bottle, cap, stripes, tilt, blink} */
export const bear = (o = {}) => (p) => {
  const k = o.cub ? 0.55 : 1, cx = 300, sole = 975, g = p.g;
  g.save(); g.translate(cx, sole); g.rotate(((o.tilt || 0) * Math.PI) / 180); g.scale(k, k); g.translate(-cx, -sole);
  const ow = 12;
  // legs
  for (const s of [-1, 1]) p.ell(cx + s * 70, 920, 62, 62, FUR_D, ow);
  // body
  p.ell(cx, 690, 175, 230, FUR, ow);
  p.ell(cx, 730, 110, 160, BELLY, 0);
  // arms
  const arm = (s, mode) => {
    const sx = cx + s * 150, sy = 560;
    let hx = cx + s * 175, hy = 760;
    if (mode === "up") { hx = cx + s * 215; hy = 330; }
    if (mode === "salute") { hx = s > 0 ? cx + 80 : cx + s * 175; hy = s > 0 ? 300 : 760; }
    if (mode === "carry" || mode === "hug") { hx = cx + s * 95; hy = 600; }
    p.line([[sx, sy], [(sx + hx) / 2 + s * 30, (sy + hy) / 2], [hx, hy]], FUR, 70);
    p.ell(hx, hy, 42, 38, FUR_D, ow);
  };
  const crate = () => {
    if (!o.crate) return;
    const y0 = 470, y1 = 640, x0 = cx - 150, x1 = cx + 150;
    p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o.crate === "empty" ? "#c9a46a" : "#8f6a3a", 9);
    p.stroke([[x0 + 10, y0 + 10], [x1 - 10, y1 - 10]], 7, shade("#8f6a3a", 0.6)); p.stroke([[x1 - 10, y0 + 10], [x0 + 10, y1 - 10]], 7, shade("#8f6a3a", 0.6));
    txt(p, o.crate === "empty" ? "EMPTY" : "AMMO", cx, (y0 + y1) / 2, 54, o.crate === "empty" ? "#5a3a1a" : "#f3e3b0");
  };
  // head
  const hy = 330;
  for (const s of [-1, 1]) { p.ell(cx + s * 120, hy - 115, 52, 50, FUR, ow); p.ell(cx + s * 120, hy - 112, 26, 24, MUZ, 0); }
  p.ell(cx, hy, 170, 150, FUR, ow);
  p.ell(cx, hy + 60, 82, 62, MUZ, ow * 0.8);
  p.ell(cx, hy + 30, 30, 20, INK, 0);
  const e = o.expr || "smile", lid = o.blink || 0;
  for (const s of [-1, 1]) {
    const ex = cx + s * 62, ey = hy - 25;
    if (lid >= 1 || e === "happy") p.arc(ex, ey + 6, 20, 14, 200, 340, 9);
    else p.ell(ex, ey, 14, lid > 0 ? 7 : 19, INK, 0);
    if (e === "proud") p.stroke([[ex - 24, ey - 40], [ex + 24, ey - 46 + s * 0]], 9);
  }
  if (e === "shock") p.ell(cx, hy + 92, 24, 28, "#5a1e28", 7);
  else if (e === "whistle") p.ell(cx + 18, hy + 92, 12, 13, "#5a1e28", 6);
  else p.arc(cx, hy + 70, 40, 26, 20, 160, 9);
  if (o.cap) { // little army side cap
    p.poly([[cx - 110, hy - 105], [cx + 90, hy - 130], [cx + 110, hy - 95], [cx - 100, hy - 70]], "#6b6a3a", 9);
    p.ell(cx - 60, hy - 96, 14, 14, "#c9a43a", 5);
  }
  if (o.armR === "carry" || o.armL === "carry") { arm(-1, "carry"); arm(1, "carry"); crate(); }
  else { arm(-1, o.armL || "down"); arm(1, o.armR || "down"); }
  if (o.bottle) { p.poly([[cx + 150, 700], [cx + 190, 700], [cx + 195, 820], [cx + 145, 820]], "#e8f2f6", 7); p.poly([[cx + 160, 660], [cx + 180, 660], [cx + 182, 700], [cx + 158, 700]], "#c0353a", 5); }
  if (o.stripes) for (let i = 0; i < 2; i++) p.stroke([[cx - 150, 560 + i * 26], [cx - 120, 540 + i * 26], [cx - 90, 560 + i * 26]], 11, "#e8c45a");
  g.restore();
};
export const SOLDIER = (v = 0, extra = {}) => ({ jacket: ["#7d7a4e", "#857f55", "#6f6c44", "#8a8460"][v % 4], pants: "#5f5c3c", boots: "#3a2a1e", buttons: "#c9a43a",
  hat: "cap", cap: ["#6b6a3a", "#5e5d33", "#73723f"][v % 3], skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6"][v % 3], moustache: v % 2 ? "#4a3020" : undefined, ...extra });
/** pay book held in the hand */
export const paybook = (stamped) => (p, hx, hy) => {
  const x = hx + 10, y = hy - 70;
  p.poly([[x - 70, y - 50], [x + 70, y - 50], [x + 70, y + 50], [x - 70, y + 50]], "#c84a3a", 6);
  txt(p, "PAY BOOK", x, y - 18, 22, "#f6e7c0"); txt(p, "WOJTEK", x, y + 14, 26, "#f6e7c0");
  if (stamped) { p.ell(x + 40, y + 32, 30, 22, null, 5); txt(p, "OK", x + 40, y + 34, 20, "#1f2a6b"); }
};
export const noAnimals = () => (p, hx, hy) => {
  const x = hx + 10, y = hy - 120;
  p.band([[hx, hy + 6], [x, y + 50]], "#8a5a34", 8, 3, "round");
  p.poly([[x - 95, y - 55], [x + 95, y - 55], [x + 95, y + 55], [x - 95, y + 55]], "#fbf3de", 7);
  txt(p, "NO", x, y - 20, 46, "#b8262e"); txt(p, "ANIMALS", x, y + 26, 40, "#b8262e");
};
