// Microwave props: Percy (generic 1940s engineer), salesman, chocolate bar (melting), popcorn, egg, molecules, waves, sign.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const PERCY = { jacket: "#6f7682", pants: "#3a3f4a", boots: "#2a1d16", buttons: "#2b2b2b", hat: "hair", hair: "#4a3424", skin: "#f5c9a0" };
export const SALES = { jacket: "#a8322e", pants: "#2a2a30", boots: "#1f1a1a", buttons: "#f2c23a", hat: "hair", hair: "#2a1d16", moustache: "#2a1d16", skin: "#ffe2c2" };
/** chocolate bar in a shirt pocket on a 300x300 card, m 0..1 melt */
export const choc = (m) => (p) => { p.poly([[40, 150], [260, 150], [260, 290], [40, 290]], "#6f7682", 6);
  const top = 60 + m * 70; p.poly([[80, top], [220, top - 10 * (1 - m)], [220, 170], [80, 170]], "#5a3420", 6);
  if (m < 0.5) for (let i = 0; i < 3; i++) p.stroke([[80 + i * 47, top + 5], [80 + i * 47, 168]], 4, "#3a2014");
  for (let i = 0; i < 4; i++) { const L = m * (40 + i * 25); if (L > 2) { p.stroke([[100 + i * 34, 165], [100 + i * 34, 165 + L]], 14, "#5a3420"); p.ell(100 + i * 34, 165 + L, 9, 9, "#5a3420", 0); } }
  p.stroke([[40, 150], [260, 150]], 8); };
export const kernels = (p, hx, hy) => { p.ell(hx, hy - 30, 70, 40, "#d9c08a", 6); for (let i = 0; i < 7; i++) p.ell(hx - 40 + i * 13, hy - 52 + (i % 2) * 8, 8, 6, "#f2c23a", 3); };
export const popcorn = (seed) => (p) => { const c = ["#fff6dc", "#fff2c8", "#fffaf0"][seed % 3];
  for (const [x, y, r] of [[50, 40, 24], [32, 60, 20], [68, 62, 22], [50, 72, 18]]) p.ell(x, y, r, r * 0.9, c, 5); p.ell(52, 50, 6, 5, "#f2c23a", 0); };
export const egg = (t) => (p) => { if (t <= 0) { p.ell(100, 110, 60, 78, "#fbf3e4", 7); return; }
  const g = p.g; g.globalAlpha = Math.max(0, 1 - t * 0.6);
  for (let i = 0; i < 8; i++) { const a = i * 0.785, r = 30 + t * 80; p.poly([[100 + Math.cos(a) * r, 110 + Math.sin(a) * r], [100 + Math.cos(a + 0.3) * (r + 30), 110 + Math.sin(a + 0.3) * (r + 30)], [100 + Math.cos(a + 0.5) * r, 110 + Math.sin(a + 0.5) * r]], "#fbf3e4", 5); }
  p.ell(100, 120, 50 + t * 30, 30 + t * 14, "#f2c23a", 6); g.globalAlpha = 1; };
/** water molecule card 200x200, heat 0..1 */
export const molecule = (heat) => (p) => { const o = heat > 0.5 ? "#e0503a" : "#4a8ad0";
  p.ell(60, 60, 30, 30, "#f4f1ea", 6); p.ell(140, 60, 30, 30, "#f4f1ea", 6); p.ell(100, 110, 50, 50, o, 7); p.ell(86, 96, 12, 10, "#ffffff", 0); };
export const wave = (t) => (p) => { const g = p.g; g.globalAlpha = Math.max(0, 1 - Math.abs(t - 0.5) * 2) * 0.9;
  for (let i = 0; i < 3; i++) p.arc(60, 150, 40 + i * 40 + t * 40, 60 + i * 40 + t * 40, -50, 50, 9); g.globalAlpha = 1; };
export const heatLines = (t) => (p) => { const g = p.g; g.globalAlpha = 0.8;
  for (let i = 0; i < 3; i++) { const x = 60 + i * 60, y = 180 - t * 60; p.stroke([[x, y], [x + 14, y - 30], [x - 6, y - 60], [x + 10, y - 90]], 9, "#ff8a5a"); } g.globalAlpha = 1; };
export const nameSign = (on) => (p) => { p.poly([[10, 10], [590, 10], [590, 150], [10, 150]], on ? "#ffe066" : "#d8d0b8", 8); txt(p, on ? "RADARANGE" : "? ? ?", 300, 84, 84, on ? "#a8322e" : "#8a8070", 0, "Georgia, serif"); };
