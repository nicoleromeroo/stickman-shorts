import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
/** green stink cloud with wavy smell lines; t = 0..1 life */
export const stink = (t = 0.5, seed = 0) => (p) => {
  const g = p.g; g.globalAlpha = Math.min(1, 1.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, t))));
  const k = 0.75 + 0.35 * t;
  for (const [x, y, r] of [[170, 220, 95], [270, 175, 115], [370, 215, 90], [260, 265, 100]]) p.ell(x, y, r * k, r * k * 0.8, ["#9fc35a", "#8db24c", "#a9cc66"][(seed + x) % 3], 8);
  for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 10; j++) pts.push([180 + i * 80 + 14 * Math.sin(j * 1.2 + seed + i), 120 - j * 11]); p.stroke(pts, 7, "#6f8f3a"); }
  g.globalAlpha = 1;
};
export const sludge = (len = 1) => (p) => { // brown sewage pouring (vertical)
  p.poly([[70, 0], [130, 0], [150 + 20 * len, 60 + 340 * len], [50 - 20 * len, 60 + 340 * len]], "#7a5a2a", 7);
  for (let i = 0; i < 4; i++) p.ell(100 + (i - 1.5) * 22, 380 * len, 26, 14, "#6a4a22", 5);
};
export const bubble = (t = 0) => (p) => { const r = 30 + 50 * t; p.g.globalAlpha = 1 - t * 0.6; p.ell(100, 100, r, r, "#8a9a4a", 7); p.ell(100 - r * 0.3, 100 - r * 0.3, r * 0.25, r * 0.2, "#c9d68a", 0); p.g.globalAlpha = 1; };
export const warning = () => (p, hx, hy) => {
  const x = hx + 10, y = hy - 110;
  p.poly([[x - 85, y - 70], [x + 85, y - 70], [x + 85, y + 70], [x - 85, y + 70]], "#fbf3de", 7);
  txt(p, "WARNING:", x, y - 34, 30, "#b8262e"); txt(p, "THE RIVER", x, y + 4, 28, "#3a2a20"); txt(p, "IS A SEWER!", x, y + 38, 28, "#3a2a20");
};
export const scroll = (stamp = 0) => (p, hx, hy) => {
  const x = hx + 10, y = hy - 100;
  p.poly([[x - 80, y - 90], [x + 80, y - 90], [x + 80, y + 90], [x - 80, y + 90]], "#f6ecd0", 7);
  txt(p, "SEWER", x, y - 50, 32, "#3a2a20"); txt(p, "BILL", x, y - 14, 32, "#3a2a20");
  if (stamp > 0) { const g = p.g, [X, Y] = p.P(x, y + 40); g.save(); g.translate(X, Y); g.rotate(-0.25); g.scale(1 + 1.4 * (1 - Math.min(1, stamp)), 1 + 1.4 * (1 - Math.min(1, stamp)));
    g.strokeStyle = "#2f8a3a"; g.lineWidth = 7; g.strokeRect(-78, -24, 156, 48); g.fillStyle = "#2f8a3a"; g.font = "bold 32px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("APPROVED", 0, 2); g.restore(); }
};
export const bucket = () => (p, hx, hy) => { p.poly([[hx - 60, hy + 10], [hx + 60, hy + 10], [hx + 45, hy + 120], [hx - 45, hy + 120]], "#8f9aa4", 7); p.ell(hx, hy + 10, 60, 16, "#d8e8c8", 6); };
export const shovel = () => (p, hx, hy) => { p.band([[hx, hy + 80], [hx, hy - 160]], "#8a5a34", 10, 3, "round"); p.poly([[hx - 30, hy + 80], [hx + 30, hy + 80], [hx + 20, hy + 150], [hx - 20, hy + 150]], "#9aa0a8", 6); };
export const LAWMAKER = (v = 0) => ({ jacket: ["#2e3140", "#3a2e40", "#2e4038", "#40342e"][v % 4], pants: "#26272f", boots: INK, hat: v % 2 ? "tophat" : "hair", hair: ["#5a3b2a", "#8a8a8a", "#2a201a", "#a06a3a"][v % 4],
  moustache: ["#4a3020", "#8a8a8a", undefined, "#2a1d16"][v % 4], buttons: "#d7b65a", skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#ffe2c2"][v % 4] });
export const WORKER = (v = 0) => ({ jacket: ["#6a5a3a", "#5a4a3a", "#4a5a6a"][v % 3], pants: "#3b3f52", boots: "#3a2a1e", hat: "cap", cap: ["#3a3a3a", "#5a4a3a", "#2a3a4a"][v % 3], skin: ["#f5c9a0", "#ffe2c2", "#ecd0b6"][v % 3], moustache: v % 2 ? "#3a2414" : undefined });
export const LONDONER = (v = 0) => ({ jacket: ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f"][v % 4], pants: "#3b3f52", boots: "#4a3426", hat: v % 2 ? "bonnet" : "tophat", dress: v % 2 ? ["#d9a441", "#c25a7a"][v % 2 === 1 ? 0 : 1] : undefined, skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"][v % 4] });
