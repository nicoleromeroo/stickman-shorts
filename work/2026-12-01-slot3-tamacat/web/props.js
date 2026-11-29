// Tama props: calico cat card (own design), stationmaster cap, cat-food bowl, yen notes, railway man, tourists, title boards.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const WH = "#fbf6ee", OR = "#e8923a", BK = "#3a3236";
/** calico cat on a 600x600 card, base at y=590. o: {mode sit|walk|hop, phase, expr happy|neutral|shock|proud|sleep, blink, cap, look -1..1, eat} */
export const cat = (o = {}) => (p) => {
  const g = p.g, mode = o.mode ?? "sit", ph = (o.phase ?? 0) * Math.PI * 2, dir = o.dir ?? 1;
  g.save(); if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const hop = mode === "hop" ? 60 * Math.abs(Math.sin(ph * 0.5)) : 0;
  g.translate(0, -hop);
  // tail
  const tw = Math.sin((o.phase ?? 0) * 6.28 * (mode === "sit" ? 1 : 2)) * 30;
  p.line([[400, 540], [490, 500], [520 + tw, 400], [500 + tw, 340]], OR, 26);
  // body
  if (mode === "walk") {
    for (const [x, k] of [[220, 0], [260, 1], [380, 0], [420, 1]]) { const sw = 16 * Math.sin(ph + k * Math.PI); p.poly([[x - 18, 470], [x + 18, 470], [x + 16 + sw, 585], [x - 16 + sw, 585]], k ? WH : "#e6dccb", 7); }
    p.ell(320, 440, 160, 90, WH, 9); p.ell(360, 410, 70, 50, OR, 0); p.ell(250, 450, 50, 40, BK, 0); p.ell(320, 440, 160, 90, null, 9);
  } else {
    p.ell(300, 470, 140, 125, WH, 9);
    p.ell(240, 430, 60, 70, OR, 0); p.ell(370, 500, 55, 50, BK, 0); p.ell(300, 470, 140, 125, null, 9);
    p.ell(250, 585, 40, 18, WH, 7); p.ell(350, 585, 40, 18, WH, 7);
  }
  // head
  const hx = mode === "walk" ? 440 : 300, hy = mode === "walk" ? 300 : 290, lk = (o.look ?? 0) * 14;
  p.poly([[hx - 95, hy - 50], [hx - 80, hy - 150], [hx - 20, hy - 85]], OR, 8);
  p.poly([[hx + 95, hy - 50], [hx + 80, hy - 150], [hx + 20, hy - 85]], BK, 8);
  p.poly([[hx - 78, hy - 70], [hx - 72, hy - 125], [hx - 40, hy - 88]], "#f4a7b4", 0);
  p.ell(hx, hy, 115, 95, WH, 9);
  p.ell(hx - 55, hy - 40, 52, 42, OR, 0); p.ell(hx + 60, hy - 45, 44, 36, BK, 0); p.ell(hx, hy, 115, 95, null, 9);
  const e = o.expr ?? "neutral", ey = hy - 5;
  for (const s of [-1, 1]) {
    const ex = hx + s * 42 + lk;
    if ((o.blink ?? 0) >= 0.5 || e === "happy" || e === "sleep") p.arc(ex, ey + 4, 18, 11, 200, 340, 7);
    else { p.ell(ex, ey, 20, 24, "#f2d24a", 5); p.ell(ex + lk * 0.3, ey, e === "shock" ? 4 : 7, e === "shock" ? 5 : 17, INK, 0); }
    p.stroke([[hx + s * 70, hy + 30], [hx + s * 150, hy + 18]], 4); p.stroke([[hx + s * 70, hy + 42], [hx + s * 148, hy + 50]], 4);
  }
  p.poly([[hx - 12, hy + 22], [hx + 12, hy + 22], [hx, hy + 34]], "#e07a8a", 4);
  if (o.eat) p.ell(hx, hy + 58, 16, 12, "#e07a8a", 4); else { p.arc(hx - 12, hy + 40, 12, 10, 0, 160, 5); p.arc(hx + 12, hy + 40, 12, 10, 20, 180, 5); }
  if (e === "proud" || e === "happy") { const gg = p.g; gg.globalAlpha = 0.5; p.ell(hx - 70, hy + 30, 18, 10, "#ff8a8a", 0); p.ell(hx + 70, hy + 30, 18, 10, "#ff8a8a", 0); gg.globalAlpha = 1; }
  if (o.cap) { // stationmaster cap
    const cy = hy - 88;
    p.poly([[hx - 78, cy + 10], [hx - 70, cy - 52], [hx + 70, cy - 52], [hx + 78, cy + 10]], "#1f2f5a", 7);
    p.poly([[hx - 82, cy + 4], [hx + 82, cy + 4], [hx + 82, cy + 20], [hx - 82, cy + 20]], "#e0b040", 5);
    p.ell(hx + 10, cy + 30, 92, 16, "#14101a", 5, 0, 180);
    p.ell(hx, cy - 22, 16, 16, "#f2d24a", 4);
  }
  g.restore();
};
/** cap held by the railway man (held painter) */
export const capHeld = (p, hx, hy) => { p.poly([[hx - 50, hy - 20], [hx - 44, hy - 62], [hx + 44, hy - 62], [hx + 50, hy - 20]], "#1f2f5a", 6); p.poly([[hx - 52, hy - 26], [hx + 52, hy - 26], [hx + 52, hy - 14], [hx - 52, hy - 14]], "#e0b040", 4); p.ell(hx, hy - 42, 10, 10, "#f2d24a", 3); };
export const camHeld = (p, hx, hy) => { p.poly([[hx - 40, hy - 40], [hx + 40, hy - 40], [hx + 40, hy + 10], [hx - 40, hy + 10]], "#2e2b2a", 5); p.ell(hx, hy - 15, 18, 18, "#6f8fb0", 4); p.poly([[hx + 14, hy - 52], [hx + 34, hy - 52], [hx + 34, hy - 40], [hx + 14, hy - 40]], "#2e2b2a", 3); };
export const phoneHeld = (p, hx, hy) => { p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5); p.poly([[hx - 18, hy - 60], [hx + 18, hy - 60], [hx + 18, hy + 8], [hx - 18, hy + 8]], "#8fd0ff", 0); };
/** cat-food bowl, 300x180 card */
export const bowl = () => (p) => { p.ell(150, 80, 120, 30, "#8a5a34", 6); for (let i = 0; i < 9; i++) p.ell(70 + i * 20, 70 - (i % 3) * 6, 16, 12, "#b86a3a", 4); p.poly([[30, 80], [270, 80], [240, 160], [60, 160]], "#d83a3a", 7); txt(p, "TAMA", 150, 122, 34, "#fff2b0", 0, '"Arial Black", sans-serif'); };
export const yen = (seed) => (p) => { p.poly([[20, 30], [180, 20], [186, 96], [26, 106]], seed % 2 ? "#e8d9b0" : "#d6e2c0", 7); p.ell(103, 63, 26, 22, "#b8a878", 4); txt(p, "¥", 103, 66, 34, "#5a4a2a"); };
export const flashBulb = (t) => (p) => { const g = p.g; g.globalAlpha = 1 - t; for (let i = 0; i < 8; i++) { const a = i * 0.785; p.stroke([[100 + Math.cos(a) * 20, 100 + Math.sin(a) * 20], [100 + Math.cos(a) * (40 + 50 * t), 100 + Math.sin(a) * (40 + 50 * t)]], 8, "#fff6c0"); } p.ell(100, 100, 22, 22, "#ffffff", 0); g.globalAlpha = 1; };
export const glow = (t) => (p) => { const g = p.g; const gr = g.createRadialGradient(300, 300, 20, 300, 300, 290); gr.addColorStop(0, "rgba(255,240,170,0.9)"); gr.addColorStop(1, "rgba(255,220,120,0)"); g.fillStyle = gr; g.fillRect(0, 0, 600, 600);
  for (let i = 0; i < 12; i++) { const a = i * 0.5236 + t; p.stroke([[300 + Math.cos(a) * 160, 300 + Math.sin(a) * 160], [300 + Math.cos(a) * 280, 300 + Math.sin(a) * 280]], 10, "rgba(255,236,150,0.8)"); } };
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"];
export const RAILMAN = { jacket: "#2f3f6a", pants: "#2a2f40", boots: "#1f1a1a", buttons: "#e0b040", hat: "cap", cap: "#1f2f5a", skin: "#f5c9a0" };
export const TOURIST = (v) => ({ jacket: ["#f2a03a", "#4fa8a0", "#e0607a", "#7a6ad0", "#f2d24a", "#5a9ad8"][v % 6], pants: ["#3b4f7a", "#5a4a3a", "#3a3f52", "#6a7a4a"][v % 4], boots: "#2a2a2a", buttons: "#ffffff",
  hat: v % 3 === 1 ? "cap" : "hair", cap: ["#f4f1ea", "#e2453c"][v % 2], hair: ["#2a1d16", "#8a5a2a", "#3a2a1e", "#1a1414", "#c9a06a"][v % 5], skin: SK[v % 4], build: v === 4 ? "kid" : undefined });
export { txt, shade };
