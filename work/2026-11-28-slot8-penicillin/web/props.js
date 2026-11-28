import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const FLEMING = { jacket: "#eeeee6", pants: "#3b3f52", boots: "#3a2a1e", hat: "hair", hair: "#a8a8a8", skin: "#ffe2c2", buttons: "#c8c8c8" };
/** round glasses (after-callback for person) */
export const glasses = (p, m) => { const { hc, u } = m; for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u); p.stroke([[300 - 2 * u, hc - 2 * u], [300 + 2 * u, hc - 2 * u]], 2.4 * u); };
/** big petri dish seen from above (flat card 600x600): m = mould 0..1, ring = clear zone 0..1, flee = germs running 0..1 */
export const dish = (m = 0, ring = 0, flee = 0) => (p) => {
  const cx = 300, cy = 300;
  p.ell(cx, cy, 285, 285, "#e8f1f2", 12); p.ell(cx, cy, 262, 262, "#f2e6b0", 5);
  const mx = cx - 40, my = cy - 30, R = 50 + 160 * ring;
  // bacteria colonies: yellow dots everywhere outside the clear zone
  for (let i = 0; i < 70; i++) {
    const a = i * 2.39996, d = 40 + ((i * 37) % 210);
    let x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    const dx = x - mx, dy = y - my, dd = Math.hypot(dx, dy);
    if (dd < R) { if (flee <= 0) continue; const push = (R - dd + 30) * flee; x += (dx / (dd || 1)) * push; y += (dy / (dd || 1)) * push; if (Math.hypot(x - cx, y - cy) > 255) continue; }
    p.ell(x, y, 9, 9, "#d9a933", 3);
  }
  if (m > 0) { const r = 20 + 60 * m; for (let k = 0; k < 7; k++) { const a = k * 0.9; p.ell(mx + Math.cos(a) * r * 0.45, my + Math.sin(a) * r * 0.45, r * 0.55, r * 0.5, "#4f8a6a", 5); } p.ell(mx, my, r * 0.6, r * 0.55, "#7fb08a", 5); for (let k = 0; k < 14; k++) { const a = k * 0.45; p.stroke([[mx + Math.cos(a) * r * 0.6, my + Math.sin(a) * r * 0.55], [mx + Math.cos(a) * r * 0.95, my + Math.sin(a) * r * 0.9]], 4, "#3f6a54"); } }
  if (ring > 0.05) p.ell(mx, my, R * 0.98, R * 0.98, null, 3);
};
/** cartoon germ running away (card 200x200), t = run phase */
export const germ = (t = 0, scared = true) => (p) => {
  const cx = 100, cy = 110 + 6 * Math.sin(t * 6);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; p.stroke([[cx + Math.cos(a) * 60, cy + Math.sin(a) * 55], [cx + Math.cos(a) * 80, cy + Math.sin(a) * 75]], 8, "#5a8a2a"); }
  p.ell(cx, cy, 62, 56, "#9ad04a", 8);
  for (const s of [-1, 1]) { p.ell(cx + s * 20, cy - 10, 13, 15, "#ffffff", 4); p.dot(cx + s * 20 - 4, cy - 8, 5); }
  if (scared) p.ell(cx, cy + 24, 14, 12, "#5a1e28", 5); else p.arc(cx, cy + 16, 16, 10, 20, 160, 6);
};
export const heldDish = (m = 1) => (p, hx, hy) => { const x = hx + 6, y = hy - 30; p.ell(x, y, 70, 26, "#e8f1f2", 6); p.ell(x, y, 58, 19, "#f2e6b0", 0); if (m) { p.ell(x - 12, y - 3, 22, 9, "#4f8a6a", 4); } };
export const labelJar = () => (p, hx, hy) => {
  const x = hx + 8, y = hy - 110;
  p.poly([[x - 70, y - 80], [x + 70, y - 80], [x + 70, y + 80], [x - 70, y + 80]], "#cfe6ea", 7);
  p.poly([[x - 74, y - 96], [x + 74, y - 96], [x + 74, y - 80], [x - 74, y - 80]], "#3a3a3a", 5);
  p.poly([[x - 66, y - 26], [x + 66, y - 26], [x + 66, y + 30], [x - 66, y + 30]], "#fbf3de", 5);
  txt(p, "PENICILLIN", x, y + 2, 19, "#b8262e");
};
export const pills = () => (p, hx, hy) => { const x = hx + 6, y = hy - 50; p.poly([[x - 26, y - 50], [x + 26, y - 50], [x + 26, y + 40], [x - 26, y + 40]], "#e8a04a", 6); p.poly([[x - 30, y - 64], [x + 30, y - 64], [x + 30, y - 50], [x - 30, y - 50]], "#fbf3de", 5); };
export const PATIENT = (v = 0) => ({ jacket: ["#a8c8e8", "#c8e0b8", "#e8c8c8"][v % 3], pants: "#5a6a8a", boots: "#e8e0d0", hat: "hair", hair: ["#5a3b2a", "#2a201a", "#c98a3a"][v % 3], skin: ["#ffe2c2", "#c99067", "#f5c9a0"][v % 3] });
export const NURSE = { jacket: "#f4f4f0", pants: "#3b5b9a", boots: "#e8e0d0", hat: "bonnet", dress: "#4a7ab0", skin: "#ecd0b6" };
