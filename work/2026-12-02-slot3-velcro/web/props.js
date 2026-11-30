// Velcro props: our own pointer-type dog with burrs, burr, microscope view, hook/loop strips, sneaker, astronaut helmet, space items.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BUR = "#7a9a3a", BUR_D = "#4f6a2a";
const burr = (p, x, y, r = 14) => { for (let i = 0; i < 8; i++) { const a = i * 0.785; p.stroke([[x, y], [x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5]], 3, BUR_D); } p.ell(x, y, r, r, BUR, 3); };
/** dog 600x500, feet y=480. o: {dir, mode stand|sit|trot|shake, phase, expr happy|shock|proud, blink, burrs 0..1} */
export const dog = (o = {}) => (p) => {
  const FUR = "#b8683a", FUR_D = "#8a4a2a", FUR_L = "#f2e2c4", EAR = "#6a3a22";
  const g = p.g, dir = o.dir ?? 1, ph = (o.phase ?? 0) * Math.PI * 2, mode = o.mode ?? "stand";
  g.save(); if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const sit = mode === "sit", sh = mode === "shake" ? 14 * Math.sin(ph * 3) : 0;
  const bob = mode === "trot" ? 8 * Math.abs(Math.sin(ph)) : 0, by = (sit ? 330 : 300) - bob;
  g.save(); g.translate(165, by - 20); g.rotate(-1.1 + 0.4 * Math.sin(ph * 2)); p.poly([[0, 0], [-10, -110], [8, -112], [14, 0]], FUR, 7); g.restore();
  const legs = sit ? [[230, 1], [380, 0], [420, 1]] : [[200, 0], [240, 1], [380, 0], [420, 1]];
  for (const [x, k] of legs) { const sw = mode === "trot" ? 22 * Math.sin(ph + k * Math.PI) : 0; p.poly([[x - 18, by + 30], [x + 18, by + 30], [x + 16 + sw, 470], [x - 16 + sw, 470]], k ? FUR : FUR_D, 7); p.ell(x + sw, 470, 24, 11, FUR, 6); }
  g.save(); g.translate(sh, 0);
  p.ell(300, by - (sit ? 40 : 0), sit ? 130 : 170, sit ? 145 : 95, FUR, 9); p.ell(330, by + (sit ? 30 : 30), 90, 30, FUR_L, 0);
  const hx = 450, hy = sit ? 170 : 190 - bob;
  g.save(); g.translate(hx, hy); g.rotate(mode === "shake" ? 0.15 * Math.sin(ph * 3) : 0);
  p.ell(-40, 30, 40, 80, EAR, 7);
  p.ell(0, 0, 88, 78, FUR, 9); p.ell(80, 30, 56, 40, FUR, 7); p.ell(122, 20, 16, 13, INK, 0); p.ell(20, -60, 22, 16, FUR_L, 0);
  p.ell(10, 30, 36, 78, EAR, 7);
  const e = o.expr ?? "happy", ex = 50, ey = -14;
  if ((o.blink ?? 0) >= 0.5) p.arc(ex, ey + 4, 15, 10, 200, 340, 7);
  else { p.ell(ex, ey, 17, 19, "#fffaf0", 5); p.ell(ex + 5, ey + 2, e === "shock" ? 5 : 8, e === "shock" ? 5 : 9, INK, 0); }
  if (e === "happy" || e === "proud") { p.arc(92, 60, 26, 13, 20, 160, 6); p.ell(98, 74, 11, 13, "#e2586a", 4); }
  if (e === "shock") p.ell(92, 66, 11, 13, "#6a2a3a", 5);
  g.restore();
  const n = Math.round((o.burrs ?? 0) * 14);
  const spots = [[220, by - 40], [300, by - 70], [380, by - 30], [260, by + 20], [340, by + 40], [200, by + 30], [420, 140], [470, 250], [400, by - 80], [240, by - 90], [180, 380], [420, 380], [520, 160], [300, by + 10]];
  for (let i = 0; i < n; i++) burr(p, spots[i][0], spots[i][1], 13);
  g.restore(); g.restore();
};
/** burr on trousers/coat of a person (after callback) */
export const burrsOn = (k = 1) => (p, m) => { const { u, chin } = m; const pts = [[260, 700], [340, 760], [280, 840], [330, 900], [250, 620], [360, 640]]; for (let i = 0; i < Math.round(k * 6); i++) burr(p, pts[i][0], pts[i][1], 4 * u); };
/** burr held up in tweezers */
export const burrHeld = (p, hx, hy) => { p.stroke([[hx, hy], [hx + 10, hy - 70]], 5, "#b8c0c8"); burr(p, hx + 12, hy - 84, 16); };
/** microscope view 800x800: hooks catching loops. t 0..1 = grab */
export const microView = (t = 0) => (p) => {
  p.ell(400, 400, 390, 390, "#eaf4e0", 14);
  const g = p.g; g.save(); p.clip(Array.from({ length: 48 }, (_, i) => [400 + Math.cos(i / 48 * 6.283) * 384, 400 + Math.sin(i / 48 * 6.283) * 384]), () => {
    // loops (fabric) at the top, coming down
    const dy = 60 * t;
    p.poly([[0, 0], [800, 0], [800, 170 + dy], [0, 170 + dy]], "#7a8ac8", 0);
    for (let i = 0; i < 9; i++) p.arc(40 + i * 90, 190 + dy, 34, 60, 0, 180, 9, "#5a6aa8");
    // hooks (burr spines) from below
    p.poly([[0, 800], [800, 800], [800, 600], [0, 600]], BUR, 0);
    for (let i = 0; i < 8; i++) { const x = 85 + i * 90, top = 330 - 40 * t; p.stroke([[x, 610], [x, top]], 12, BUR_D); p.arc(x - 22, top, 22, 24, 180, 360, 12, BUR_D); }
    for (let i = 0; i < 8; i++) { const x = 85 + i * 90; p.stroke([[x, 610], [x, 330 - 40 * t]], 6, "#9aba5a"); }
  }); g.restore();
  p.ell(400, 400, 390, 390, null, 14);
};
/** two strips 900x500: hooks (green) bottom, loops (blue) top; join 0..1, broken = fuzz */
export const strips = (join = 0, broken = false) => (p) => {
  const gap = 120 * (1 - join);
  p.poly([[60, 80], [840, 80], [840, 200 - gap / 2 + 60], [60, 200 - gap / 2 + 60]], broken ? "#c9c0b0" : "#5a6aa8", 7);
  p.poly([[60, 280 + gap / 2], [840, 280 + gap / 2], [840, 420 + gap / 2 - 20], [60, 420 + gap / 2 - 20]], broken ? "#d8d0c0" : "#6a8a3a", 7);
  for (let i = 0; i < 14; i++) { const x = 90 + i * 54; if (broken && i % 2) continue; p.stroke([[x, 280 + gap / 2], [x, 250 + gap / 2]], 5, broken ? "#a89a88" : "#3f5a2a"); }
  if (broken) for (let i = 0; i < 10; i++) p.ell(100 + i * 75, 240 + (i % 3) * 14, 18, 10, "#f2eee6", 3);
};
/** generic sneaker 700x460 with a strap; open 0..1 */
export const sneaker = (open = 0) => (p) => {
  p.poly([[60, 300], [120, 160], [300, 130], [420, 200], [600, 250], [660, 320], [650, 390], [60, 390]], "#f2f2f6", 9);
  p.poly([[50, 390], [660, 390], [670, 430], [40, 430]], "#e2453c", 8);
  p.poly([[360, 300], [660, 320], [650, 390], [380, 390]], "#d8dce6", 0);
  p.stroke([[120, 300], [640, 360]], 6, "#c8ccd8");
  const g = p.g; g.save(); const [X, Y] = p.P(170, 215); g.translate(X, Y); g.rotate(-1.6 * open); g.translate(-X, -Y);
  p.poly([[170, 195], [420, 215], [420, 265], [170, 245]], "#2f6fb0", 7);
  if (open > 0.2) for (let i = 0; i < 8; i++) p.stroke([[200 + i * 28, 248], [204 + i * 28, 262]], 4, "#1f4a80");
  g.restore();
  p.poly([[300, 200], [430, 210], [430, 230], [300, 222]], open > 0.2 ? "#4f7a3a" : "#2f6fb0", 0);
};
/** year card 460x360 */
export const yearCard = (y) => (p) => { p.poly([[20, 30], [440, 30], [440, 340], [20, 340]], "#fbf6ea", 8); p.poly([[20, 30], [440, 30], [440, 110], [20, 110]], "#2f6fb0", 8); txt(p, "YEAR", 230, 72, 50, "#ffffff"); txt(p, String(y), 230, 230, 120, "#241726"); };
/** astronaut helmet after-callback (bubble) */
export const helmet = () => (p, m) => { const { hc, H, u } = m; const g = p.g; g.save(); g.globalAlpha = 0.25; p.ell(300, hc, H.a * 1.25, H.b * 1.3, "#cfe6ff", 0); g.globalAlpha = 1; p.ell(300, hc, H.a * 1.25, H.b * 1.3, null, 5 * u); p.ell(300 - H.a * 0.6, hc - H.b * 0.6, 10 * u, 18 * u, "#ffffff", 0); g.restore(); };
/** floating space items 300x300 */
export const item = (kind, stuck = false) => (p) => {
  if (kind === "cup") { p.poly([[90, 80], [210, 80], [196, 240], [104, 240]], "#f2f2f6", 7); p.arc(220, 150, 30, 40, -90, 90, 9); }
  else if (kind === "pen") { p.poly([[40, 140], [240, 140], [270, 150], [240, 160], [40, 160]], "#e8b53a", 6); }
  else { p.poly([[70, 60], [230, 60], [230, 250], [70, 250]], "#c0453a", 7); for (let i = 0; i < 4; i++) p.stroke([[100, 100 + i * 36], [200, 100 + i * 36]], 5, "#f2e2c4"); }
  if (stuck) p.poly([[110, 260], [190, 260], [190, 290], [110, 290]], "#6a8a3a", 5);
};
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"];
export const GEORGE = { jacket: "#8a6a4a", pants: "#4a4a5a", boots: "#4a3426", buttons: "#3a2a22", hat: "hair", hair: "#3a2a22", skin: "#ffe2c2" };
export const COLLEAGUE = (v) => ({ jacket: ["#f2f0ea", "#e8e4dc"][v % 2], pants: "#3a3a4a", boots: "#14101a", buttons: "#b8b8c0", hat: v % 2 ? "bowler" : "hair", bowler: "#3a3a44", hair: "#8a6a4a", skin: SK[(v + 1) % 4], moustache: v % 2 ? "#4a3426" : undefined, build: v % 2 ? "stout" : "adult" });
export const ASTRO = { jacket: "#f4f4f8", pants: "#e8e8ee", boots: "#b8bcc8", buttons: "#2f6fb0", hat: "hair", hair: "#5a3b2a", skin: "#ecd0b6", belt: "#c0453a" };
export { txt, shade };
