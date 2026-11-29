// Pisa props: masons, Pisan soldiers + flags, a modern expert, tourists, stone block, hammer, arrows.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#e0b48c"];
export const MASON = (v) => ({ jacket: ["#c9a874", "#b88a5a", "#d6c08e"][v % 3], pants: ["#6a5a44", "#5a4a3a", "#7a6a50"][v % 3], boots: "#4a3426", buttons: "#5a4a3a", hat: "cap", cap: ["#e8dcc0", "#a8322e", "#5a6a8a"][v % 3], skin: SK[v % 4], moustache: v % 3 === 1 ? "#5a3b2a" : undefined });
export const SOLDIER = (v) => ({ jacket: "#b8322e", pants: "#f0e8d8", boots: "#3a2a1e", buttons: "#f4f1ea", hat: "cap", cap: ["#8a8a92", "#7a7a84"][v % 2], skin: SK[(v + 1) % 4] });
export const EXPERT = { jacket: "#3f5f8a", pants: "#2f3446", boots: "#2a1d16", buttons: "#f4f1ea", hat: "hair", hair: "#5a3b2a", skin: "#f5c9a0" };
export const TOURIST = (v) => ({ jacket: ["#f2a03a", "#4fa8a0", "#e0607a", "#7a6ad0"][v % 4], pants: ["#3b4f7a", "#5a4a3a", "#3a3f52", "#6a7a4a"][v % 4], boots: "#2a2a2a", buttons: "#ffffff", hat: v % 2 ? "cap" : "hair", cap: "#f4f1ea", hair: ["#2a1d16", "#8a5a2a", "#c9a06a", "#3a2a1e"][v % 4], skin: SK[v % 4] });
export const block = (p, hx, hy) => { p.poly([[hx - 60, hy - 90], [hx + 60, hy - 90], [hx + 60, hy - 10], [hx - 60, hy - 10]], "#ebe3d0", 6); p.stroke([[hx - 40, hy - 70], [hx + 10, hy - 70]], 4, "#c8bea8"); };
export const flag = (p, hx, hy) => { p.stroke([[hx, hy + 60], [hx, hy - 330]], 10, "#6a4a32"); p.poly([[hx, hy - 330], [hx + 170, hy - 320], [hx + 160, hy - 210], [hx, hy - 220]], "#c0302e", 6);
  p.poly([[hx + 68, hy - 318], [hx + 92, hy - 316], [hx + 88, hy - 214], [hx + 66, hy - 216]], "#ffffff", 0); p.poly([[hx + 4, hy - 280], [hx + 164, hy - 270], [hx + 162, hy - 250], [hx + 4, hy - 258]], "#ffffff", 0); };
export const clipboard = (p, hx, hy) => { p.poly([[hx - 50, hy - 120], [hx + 50, hy - 120], [hx + 50, hy + 10], [hx - 50, hy + 10]], "#b88a5a", 5); p.poly([[hx - 40, hy - 106], [hx + 40, hy - 106], [hx + 40, hy], [hx - 40, hy]], "#f6efdc", 3);
  p.stroke([[hx - 30, hy - 30], [hx - 8, hy - 70], [hx + 8, hy - 50], [hx + 30, hy - 90]], 5, "#c0353a"); };
export const hammer = () => (p) => { p.poly([[40, 60], [160, 60], [160, 110], [40, 110]], "#8a8a92", 6); p.poly([[90, 110], [110, 110], [110, 330], [90, 330]], "#8a5a34", 6); };
export const arrowDown = (t) => (p) => { const g = p.g; g.globalAlpha = 0.5 + 0.5 * Math.sin(t * Math.PI); p.poly([[70, 20], [130, 20], [130, 120], [180, 120], [100, 200], [20, 120], [70, 120]], "#ffffff", 8); g.globalAlpha = 1; };
