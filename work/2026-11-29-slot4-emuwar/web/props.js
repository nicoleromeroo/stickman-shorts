// Emu War props: emu card (own design), 1932 soldiers, binoculars, medal.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

const FE = "#6b5643", FE_D = "#4f3e30", NECK = "#8aa0c0", LEG = "#7f7669";
/** emu on a 600x1000 card, feet at y=975. o: {dir: 1 right / -1 left, mode: stand|run|peck|watch, phase 0..1, expr: normal|smug|shock|happy, medal, wing: 0..1 wave, blink} */
export const emu = (o = {}) => (p) => {
  const g = p.g, dir = o.dir ?? 1, ph = (o.phase ?? 0) * Math.PI * 2, mode = o.mode ?? "stand";
  g.save();
  if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  g.translate(300, 975); g.rotate(((o.tilt || 0) * Math.PI) / 180); g.translate(-300, -975);
  const bob = mode === "run" ? 14 * Math.abs(Math.sin(ph)) : 0;
  const hip = [290, 560 - bob];
  // legs
  const leg = (a, front) => {
    const kx = hip[0] + Math.sin(a) * 120 + 40, ky = hip[1] + 200;
    const fx = hip[0] + Math.sin(a) * 210, fy = mode === "run" ? Math.min(975, 975 - Math.max(0, Math.cos(a)) * 90) : 975;
    p.line([[hip[0], hip[1] + 40], [kx, ky], [fx, fy]], front ? LEG : shade(LEG, 0.8), 26);
    p.stroke([[fx - 40, fy], [fx + 45, fy + 2]], 12, INK); p.stroke([[fx, fy], [fx + 40, fy - 18]], 10, INK);
  };
  if (mode === "run") { leg(ph + Math.PI, false); leg(ph, true); } else { leg(-0.15, false); leg(0.2, true); }
  // shaggy body
  const by = 470 - bob;
  p.ell(300, by, 185, 130, FE, 10);
  for (let i = 0; i < 9; i++) { const x = 160 + i * 32, y = by + 40 + (i % 2) * 20; p.stroke([[x, y], [x - 14, y + 60]], 8, FE_D); }
  p.poly([[130, by - 10], [70, by + 40], [110, by + 70], [150, by + 50]], FE_D, 8); // tail tuft
  // wing stub (waves when o.wing)
  const wa = (o.wing ?? 0) * (0.8 + 0.5 * Math.sin((o.phase ?? 0) * 12));
  g.save(); g.translate(330, by - 20); g.rotate(-wa); p.ell(20, 30, 70, 34, FE_D, 7); g.restore();
  // neck + head
  let hx = 470, hy = 150;
  if (mode === "run") { hx = 520; hy = 230 - bob; }
  if (mode === "peck") { const d = 0.5 + 0.5 * Math.sin(ph); hx = 500 + 20 * d; hy = 520 + 330 * d; }
  if (mode === "watch") { hx = 440; hy = 90; }
  const nb = [400, by - 70];
  p.line([nb, [(nb[0] + hx) / 2 + 30, (nb[1] + hy) / 2], [hx, hy + 30]], NECK, 46);
  for (let i = 0; i < 3; i++) p.stroke([[nb[0] + 10 + i * 10, nb[1] - 10 - i * 30], [nb[0] + 40 + i * 10, nb[1] - 20 - i * 30]], 6, "#6d7f9c");
  p.ell(hx, hy, 52, 44, FE, 8);
  p.ell(hx - 4, hy - 30, 30, 18, FE_D, 0);
  p.poly([[hx + 40, hy - 6], [hx + 108, hy + 10], [hx + 40, hy + 22]], "#3a302a", 6);
  const e = o.expr ?? "normal";
  p.ell(hx + 12, hy - 6, 19, 19, "#fffaf0", 5);
  if ((o.blink ?? 0) >= 0.5 || e === "happy") p.arc(hx + 12, hy - 2, 14, 9, 200, 340, 6);
  else if (e === "smug") { p.ell(hx + 16, hy - 2, 7, 7, INK, 0); p.stroke([[hx - 8, hy - 8], [hx + 32, hy - 12]], 8); }
  else p.ell(hx + 16, hy - 6, e === "shock" ? 5 : 8, e === "shock" ? 5 : 9, INK, 0);
  if (o.medal) {
    p.poly([[350, by - 150], [400, by - 150], [395, by - 60], [355, by - 60]], "#c0353a", 6);
    p.poly([[375, by - 150], [400, by - 150], [395, by - 60], [380, by - 60]], "#2f4f9a", 0);
    p.ell(375, by - 30, 44, 44, "#f2c23a", 8); p.ell(375, by - 30, 26, 26, "#e0a52a", 5); txt(p, "★", 375, by - 28, 34, "#fff2b0");
  }
  g.restore();
};
export const SOLDIER = (v = 0, extra = {}) => ({ jacket: ["#8a7e52", "#7d744a", "#938a5c"][v % 3], pants: "#6a6243", boots: "#3a2a1e", buttons: "#c9a43a",
  hat: "cap", cap: ["#7a6e44", "#6f653e", "#857a4c"][v % 3], skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6"][v % 3], moustache: v === 0 ? "#4a3020" : undefined, ...extra });
export const MAJOR = SOLDIER(0, { jacket: "#7d744a", buttons: "#e8c45a", build: "stout" });
export const FARMER = { jacket: "#4f7aa8", pants: "#5a4a3a", boots: "#4a3426", buttons: "#2b2b2b", hat: "cap", cap: "#c9b48a", skin: "#f5c9a0" };
export const MP = (v) => ({ jacket: ["#2f3446", "#3a3a3a", "#40364a", "#2c3a3a"][v % 4], pants: "#2a2a30", boots: "#1f1a1a", buttons: "#d9d9d9", hat: "hair", hair: ["#cfcfcf", "#5a3b2a", "#2a1d16", "#9a9a9a"][v % 4], skin: ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"][v % 4], moustache: v % 2 ? "#6a5a4a" : undefined });
export const binoculars = (p, hx, hy) => { p.poly([[hx - 40, hy - 26], [hx + 40, hy - 26], [hx + 40, hy + 18], [hx - 40, hy + 18]], "#2e2b2a", 5); p.ell(hx - 22, hy - 8, 14, 14, "#6f8fb0", 4); p.ell(hx + 22, hy - 8, 14, 14, "#6f8fb0", 4); };
export const medalHeld = (p, hx, hy) => { p.stroke([[hx, hy - 10], [hx, hy - 80]], 10, "#c0353a"); p.ell(hx, hy - 110, 36, 36, "#f2c23a", 7); txt(p, "★", hx, hy - 108, 30, "#fff2b0"); };
export const paperHeld = (p, hx, hy) => { p.poly([[hx - 50, hy - 120], [hx + 50, hy - 120], [hx + 50, hy + 10], [hx - 50, hy + 10]], "#f6efdc", 5); for (let i = 0; i < 4; i++) p.stroke([[hx - 34, hy - 95 + i * 26], [hx + 34, hy - 95 + i * 26]], 5, "#9a9080"); };
