// Reindeer eyes props: YOU in summer (yellow tee) and in the Arctic (red puffer + teal beanie), a held torch, a song sheet,
// side-view cartoon reindeer (from the 15 Dec video) with glowing eye-shine, the eye cutaway (mirror layer behind the
// retina whose fibres squeeze from gold to blue), ?-marks, notes, flakes, sparkles. Own generic designs only:
// no red-nosed character, no Santa, nose always dark.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const LUCKY = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_SUMMER = C("#f2c14e", "#3f5f9a", "#3a2418", "#e8b48a", { buttons: "#f2c14e", boots: "#f4f1ea" });
export const YOU = C("#d8383e", "#2f3a52", "#3a2418", "#e8b48a", { buttons: "#f4f1ea", boots: "#f4f1ea" });
const beanieShape = (p, cx, y, u, col, pom = "#fbfbff") => {
  p.ell(cx, y - 2 * u, 47 * u, 44 * u, col, 4.5 * u, 180, 360);
  for (const dx of [-24, -8, 8, 24]) p.stroke([[cx + dx * u, y - 34 * u], [cx + dx * 1.15 * u, y - 4 * u]], 2.5 * u, shade(col, 0.75));
  p.band([[cx - 48 * u, y + 2 * u], [cx, y + 6 * u], [cx + 48 * u, y + 2 * u]], shade(col, 0.82), 22 * u, 4 * u, "round");
  p.ell(cx, y - 50 * u, 15 * u, 14 * u, pom, 4 * u);
};
export const beanie = () => (p, m) => beanieShape(p, 300, m.crown + 0.27 * m.HH, m.u, "#2fa8a0");
/** torch held in the hand, pointing up and outwards; on = lit lens */
export const torch = (on = true) => (p, hx, hy, u) => {
  p.band([[hx - 6 * u, hy + 8 * u], [hx + 22 * u, hy - 30 * u]], "#3a3a44", 13 * u, 3.5 * u);
  p.poly([[hx + 16 * u, hy - 36 * u], [hx + 30 * u, hy - 26 * u], [hx + 36 * u, hy - 44 * u], [hx + 24 * u, hy - 52 * u]], on ? "#fff4c0" : "#8a8a96", 3.5 * u);
};
/** a song sheet with notes, held in front */
export const sheet = (p, hx, hy, u) => {
  const x0 = hx - 40 * u, y0 = hy - 66 * u, w = 80 * u, h = 64 * u;
  p.poly([[x0, y0 + 3 * u], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h + 3 * u]], "#fbf7ec", 4 * u);
  for (let i = 0; i < 4; i++) p.stroke([[x0 + 6 * u, y0 + (14 + i * 12) * u], [x0 + w - 6 * u, y0 + (13 + i * 12) * u]], 1.8 * u, "#8a8478");
  for (const [nx, ny] of [[16, 34], [34, 22], [52, 40], [68, 28]]) { p.ell(x0 + nx * u, y0 + ny * u, 5 * u, 4 * u, INK, 0); p.stroke([[x0 + (nx + 4.5) * u, y0 + ny * u], [x0 + (nx + 4.5) * u, y0 + (ny - 16) * u]], 2 * u, INK); }
};

// ---------- reindeer (side view, facing right) ----------
// o: { ant 0..1, girl, calf, phase walk 0..1, look, blink 0..1, shock, mouth, glow colour, gk 0..1 glow size }
const BODY = "#8a5a34", BELLY = "#c9a070", MANE = "#f2e8d6", HOOF = "#3a2a22", ANT = "#e8d6aa";
export const deer = (p, o = {}) => {
  const g = p.g, two = Math.PI * 2;
  const s = o.calf ? 0.62 : 1, ph = o.phase ?? 0;
  g.save(); g.translate(300, 590); g.scale(s, s); g.translate(-300, -590);
  const by = 345;
  for (const [lx, off, far] of [[205, 0.5, true], [395, 0, true], [225, 0, false], [415, 0.5, false]]) {
    const sw = o.phase == null ? 0 : 22 * Math.sin((ph + off) * two);
    p.band([[lx, by + 50], [lx + sw * 0.4, by + 150], [lx + sw, 572]], far ? shade(BODY, 0.72) : BODY, 24, 5, "round");
    p.ell(lx + sw + 4, 576, 17, 9, HOOF, 4);
  }
  p.ell(300, by, 160, 88, BODY, 9);
  p.ell(300, by + 38, 112, 40, BELLY, 0);
  p.ell(150, by - 46, 20, 16, MANE, 5);
  const hx = 478, hy = 205;
  p.poly([[395, by - 60], [hx - 30, hy - 20], [hx + 10, hy + 40], [440, by + 10]], BODY, 9);
  p.ell(430, by - 10, 58, 62, MANE, 8);
  const ant = o.ant ?? 1;
  if (ant > 0.02) drawAntlers(p, hx - 18, hy - 32, ant, o.girl ? 0.65 : 1);
  p.ell(hx - 38, hy - 22, 12, 30, BODY, 6, 0, 360, -55);
  p.ell(hx + 4, hy + 2, 58, 40, BODY, 9, 0, 360, 22);
  p.ell(hx + 58, hy + 30, 40, 24, BELLY, 8, 0, 360, 22);
  p.ell(hx + 90, hy + 40, 11, 9, "#3a2a22", 0); // dark nose (never red)
  const ex = hx + 6, ey = hy - 10, gk = o.gk ?? 0;
  if (o.glow && gk > 0.02) { // eye-shine: hard-edged cartoon glow rings (cards cut alpha < 0.5)
    const c = o.glow;
    p.ell(ex, ey, 44 * gk, 40 * gk, mix(c, "#ffffff", 0.55), 0); p.ell(ex, ey, 30 * gk, 28 * gk, mix(c, "#ffffff", 0.25), 0);
    p.ell(ex, ey, 14, 15, c, 4); p.dot(ex + 3, ey - 4, 4.5, "#ffffff");
  } else if (o.shock) { p.ell(ex, ey, 16, 19, "#ffffff", 4); p.dot(ex + 3, ey, 6, INK); }
  else {
    p.ell(ex, ey, 11, 13, "#ffffff", 4); p.dot(ex + 3 + 3 * (o.look ?? 0), ey + 1, 7, INK); p.dot(ex + 5, ey - 4, 2.5, "#ffffff");
    const lid = o.blink ?? 0; if (lid > 0.05) { p.poly([[ex - 13, ey - 14], [ex + 13, ey - 14], [ex + 13, ey - 14 + 28 * lid], [ex - 13, ey - 14 + 28 * lid]], BODY, 0); p.stroke([[ex - 13, ey - 14 + 28 * lid], [ex + 13, ey - 14 + 28 * lid]], 4); }
  }
  if (o.girl) for (const a of [-0.9, -0.5, -0.1]) p.stroke([[ex + 10 * Math.cos(a), ey - 13 + 6 * Math.sin(a)], [ex + 20 * Math.cos(a - 0.2), ey - 20 + 10 * Math.sin(a - 0.3)]], 3.5);
  const m = o.mouth ?? (o.shock ? "o" : "smile");
  if (m === "o") p.ell(hx + 62, hy + 48, 9, 11, "#5a2030", 4); else if (m === "flat") p.stroke([[hx + 46, hy + 50], [hx + 72, hy + 52]], 4); else p.arc(hx + 58, hy + 40, 18, 12, 20, 150, 4);
  g.restore();
};
const drawAntlers = (p, x, y, a, w) => {
  const S = a, lw = 13 * w;
  for (const k of [-1, 1]) {
    const B = [[x + 6 * k, y], [x - 20 + 8 * k, y - 70 * S], [x - 70 + 10 * k, y - 140 * S], [x - 60 + 12 * k, y - 205 * S]], col = k < 0 ? shade(ANT, 0.8) : ANT;
    p.stroke(B, lw + 6, INK); p.stroke(B, lw, col);
    for (const [s0, s1] of [[B[1], [B[1][0] + 40 * S, B[1][1] - 40 * S]], [B[2], [B[2][0] + 46 * S, B[2][1] - 34 * S]], [B[3], [B[3][0] + 36 * S, B[3][1] - 22 * S]], [B[2], [B[2][0] - 32 * S, B[2][1] - 40 * S]], [[x + 4, y - 14 * S], [x + 44 * S, y - 30 * S]]]) {
      p.stroke([s0, s1], lw * 0.75 + 6, INK); p.stroke([s0, s1], lw * 0.75, col);
    }
  }
};
/** reindeer card 600x700 (base 0.02) */
export const reindeer = (o) => (p) => { const g = p.g; g.save(); if (o.flip) { g.translate(600, 0); g.scale(-1, 1); } g.translate(0, 100); deer(p, o); g.restore(); };

// ---------- eye cutaway, card 1000x1000 ----------
const mix = (a, b, t) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
export const GOLD = "#e8b23a", BLUE = "#2f7fe8";
// sq 0..1 squeeze (gold->blue, fibres closer), ray 0..1 incoming light, out 0..1 gold bounce straight out, sc 0..1 blue scatter, label 0..1
export const eyeCut = (o = {}) => (p) => {
  const g = p.g, cx = 500, cy = 500, sq = o.sq ?? 0, col = mix(GOLD, BLUE, sq);
  p.ell(cx, cy, 380, 380, "#f6f2ea", 12);              // sclera
  p.ell(cx, cy, 352, 352, "#dfeaf8", 0);               // vitreous
  const A = 1.0;                                       // back arc half-angle (rad)
  const ring = (r0, r1, fill) => { g.beginPath(); g.arc(cx, cy, r1, -A, A); g.arc(cx, cy, r0, A, -A, true); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); };
  const rOut = 372 - 20 * sq;
  ring(326, rOut, col);                                // tapetum = the mirror
  const d = 15 - 8 * sq; g.strokeStyle = shade(col, 0.62); g.lineWidth = 3;
  for (let r = 330 + d / 2; r < rOut - 2; r += d) { g.beginPath(); g.arc(cx, cy, r, -A + 0.04, A - 0.04); g.stroke(); }
  ring(300, 326, "#f08aa0");                           // retina
  p.band([[cx + 372, cy + 10], [cx + 440, cy + 30], [cx + 470, cy + 34]], "#f0c0a0", 44, 7, "round"); // optic nerve
  p.ell(cx - 372, cy, 60, 175, "#cfe8ff", 7, 90, 270); // cornea bulge
  for (const s of [-1, 1]) p.poly([[cx - 345, cy + s * 70], [cx - 318, cy + s * 70], [cx - 318, cy + s * 175], [cx - 345, cy + s * 165]], "#7a4a2a", 5); // iris
  p.ell(cx - 285, cy, 44, 96, "#fff4c8", 6);           // lens
  const hit = [cx + 300, cy];
  const ray = (pts, c, w = 16) => { p.stroke(pts, w + 8, INK); p.stroke(pts, w, c); };
  if ((o.ray ?? 0) > 0.01) { const x = lerpN(-20, hit[0], o.ray); ray([[-20, cy - 26], [x, cy - 26 + 26 * Math.min(1, o.ray * 1.2)]], "#fff6c8"); }
  if ((o.out ?? 0) > 0.01) { const x = lerpN(hit[0], -20, o.out); ray([[hit[0], cy + 4], [x, cy + 30]], GOLD); }
  if ((o.sc ?? 0) > 0.01) for (let i = 0; i < 7; i++) { const a = Math.PI + (i - 3) * 0.34, L = 70 + 230 * o.sc * (0.75 + 0.25 * ((i * 0.37) % 1));
    ray([[hit[0], hit[1]], [hit[0] + Math.cos(a) * L, hit[1] + Math.sin(a) * L]], "#6ab4ff", 11);
    if (o.sc > 0.85) p.ell(hit[0] + Math.cos(a) * L, hit[1] + Math.sin(a) * L, 13, 13, "#cfe6ff", 4); }
  const lb = o.label ?? 0;
  if (lb > 0.02) { g.save(); const tx = cx + 230, ty = 90; g.translate(tx, ty); g.scale(lb, lb); g.translate(-tx, -ty);
    p.stroke([[cx + 250, 130], [cx + 262, cy - 255]], 8, INK);
    p.poly([[cx + 90, 40], [cx + 390, 40], [cx + 390, 140], [cx + 90, 140]], "#fff4c8", 7);
    txt(p, "MIRROR", cx + 240, 92, 70, INK, 0, LUCKY); g.restore(); }
};
const lerpN = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));

// ---------- effects ----------
export const qmark = (col) => (p) => { txt(p, "?", 154, 176, 300, INK, 0, LUCKY); txt(p, "?", 150, 170, 280, col, 0, LUCKY); };
export const note = (i = 0) => (p) => { const c = ["#ffe066", "#9fd4ff", "#ffffff"][i % 3]; p.ell(80, 150, 34, 26, c, 6, 0, 360, -20); p.band([[110, 140], [110, 30]], c, 12, 5); p.band([[110, 30], [150, 60], [150, 90]], c, 12, 5, "round"); };
export const flake = () => (p) => p.ell(40, 40, 30, 30, "#ffffff", 0);
export const sparkle = (col = "#ffe680") => (p) => { const a = []; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, r = i % 2 ? 50 : 180; a.push([200 + r * Math.sin(t), 200 - r * Math.cos(t)]); } p.poly(a, col, 14); };
export const shiver = () => (p) => { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.stroke([[150 + s * (60 + i * 26), 70], [150 + s * (70 + i * 26), 110], [150 + s * (60 + i * 26), 150]], 7, "#cfe6ff"); };
export { txt, shade, INK };
