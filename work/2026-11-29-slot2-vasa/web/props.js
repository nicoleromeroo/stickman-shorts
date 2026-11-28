// Vasa props: 1628 sailors, admiral, officials, king (crown), gust lines, splash, approved paper.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const SAILOR = (v) => ({ jacket: ["#efe6d2", "#e6dcc4", "#f4ecda"][v % 3], pants: ["#2f4f8a", "#3a3f52", "#5a4a3a"][v % 3], boots: "#4a3426", buttons: "#7a6a5a", hat: "cap", cap: ["#a8322e", "#2f4f8a", "#6a6a4a"][v % 3], skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6"][v % 3] });
export const ADMIRAL = { jacket: "#2f3f6a", pants: "#2a2a3a", boots: "#2a1d16", buttons: "#e8c45a", hat: "hair", hair: "#6a4a2a", moustache: "#6a4a2a", build: "stout", skin: "#f5c9a0" };
export const OFFICIAL = (v) => ({ jacket: ["#2a2a30", "#3a2f2a", "#2f3446"][v % 3], pants: "#1f1f24", boots: "#1f1a1a", buttons: "#f4f1ea", hat: "hair", hair: ["#9a9a9a", "#5a3b2a", "#2a1d16"][v % 3], moustache: v === 1 ? "#5a3b2a" : undefined, skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6"][v % 3] });
export const KING = { jacket: "#5a2f7a", pants: "#3a2040", boots: "#2a1d16", buttons: "#f2c23a", hat: "hair", hair: "#8a5a2a", moustache: "#8a5a2a", build: "stout", skin: "#ffe2c2" };
export const crownOn = (pp, m) => { const { u, crown, H } = m, cx = 300, yb = crown + 0.34 * H.b;
  pp.poly([[cx - 40 * u, yb], [cx - 46 * u, yb - 42 * u], [cx - 22 * u, yb - 20 * u], [cx, yb - 50 * u], [cx + 22 * u, yb - 20 * u], [cx + 46 * u, yb - 42 * u], [cx + 40 * u, yb]], "#f2c23a", 4 * u);
  pp.ell(cx, yb - 12 * u, 6 * u, 6 * u, "#c0353a", 2 * u); };
export const approved = (p, hx, hy) => { const x = hx + 10, y = hy - 90; p.poly([[x - 70, y - 70], [x + 70, y - 70], [x + 70, y + 70], [x - 70, y + 70]], "#f6efdc", 6);
  for (let i = 0; i < 3; i++) p.stroke([[x - 50, y - 46 + i * 20], [x + 50, y - 46 + i * 20]], 4, "#9a9080");
  p.ell(x + 10, y + 34, 54, 22, null, 5); txt(p, "APPROVED", x + 10, y + 36, 20, "#a8322e", -0.12); };
export const gust = (t) => (p) => { const g = p.g; g.globalAlpha = Math.max(0, 1 - Math.abs(t - 0.5) * 2) * 0.9;
  for (let i = 0; i < 5; i++) { const y = 60 + i * 50, x0 = -200 + t * 900 + i * 40; p.stroke([[x0, y], [x0 + 120, y - 10], [x0 + 220, y + 6], [x0 + 260, y - 20]], 9, "#ffffff"); } g.globalAlpha = 1; };
export const splash = (t) => (p) => { const k = 0.5 + t; const g = p.g; g.globalAlpha = 1 - t * 0.8;
  for (const [x, y, r] of [[300, 220, 70], [220, 250, 50], [380, 245, 55], [300, 160, 40]]) p.ell(x, y - t * 60, r * k, r * k * 0.8, "#dff1fa", 6);
  g.globalAlpha = 1; };
export const bubble = () => (p) => { p.ell(50, 50, 40, 40, "#dff1fa", 6); p.ell(38, 36, 10, 8, "#ffffff", 0); };
