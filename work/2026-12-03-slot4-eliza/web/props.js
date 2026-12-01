// ELIZA props: glasses, hair bun, phone, chat bubbles, teletype paper, brain-with-X, desk calendar, question marks, cast.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

const MONO = '"Courier New", Courier, monospace';
/** round glasses (after-callback) */
export const glasses = (p, m) => { const { hc, u } = m; for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 11 * u, 10 * u, null, 2.6 * u); p.stroke([[300 - 2 * u, hc - 2 * u], [300 + 2 * u, hc - 2 * u]], 2.4 * u); };
/** 1960s hair bun on top (after-callback) */
export const bun = (col) => (p, m) => { const { u, crown } = m; p.ell(300, crown - 4 * u, 26 * u, 22 * u, col, 4 * u); p.stroke([[282 * 1, crown - 4 * u], [318, crown - 6 * u]], 2.4 * u, shade(col, 0.7)); };
export const combo = (...fns) => (p, m) => fns.forEach((f) => f && f(p, m));
/** phone held in the hand, screen glowing */
export const phoneHeld = (p, hx, hy) => { p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5); p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#8fd0ff", 0); p.ell(hx - 4, hy - 46, 12, 7, "#ffffff", 0); p.ell(hx + 4, hy - 22, 12, 7, "#d6f0ff", 0); };
/** chat bubble 600x300 card: text, fill colour, tail side (-1 left, 1 right), pop 0..1 */
export const bubble = (text, fill = "#ffffff", side = -1, pop = 1, size = 70, col = "#241726") => (p) => {
  const g = p.g, s = Math.max(0.05, pop); g.save(); g.translate(300, 150); g.scale(s, s); g.translate(-300, -150);
  const x0 = 40, x1 = 560, y0 = 30, y1 = 220, r = 60;
  const pts = []; const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = (a0 + i * 90 / 8) * Math.PI / 180; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, 90); arc(x0 + r, y0 + r, 180); arc(x1 - r, y0 + r, 270);
  const tx = side < 0 ? x0 + 110 : x1 - 110;
  p.poly([[tx - 40, y1 - 10], [tx + side * 90, y1 + 66], [tx + 40, y1 - 10]], fill, 9);
  p.poly(pts, fill, 9);
  p.poly([[tx - 31, y1 - 14], [tx + 31, y1 - 14], [tx + 31, y1 + 2], [tx - 31, y1 + 2]], fill, 0);
  txt(p, text, 300, 128, size, col, 0, '"Arial Black", Impact, sans-serif');
  g.restore();
};
/** teletype paper 700x1000 card: lines [{s, bold}], chars = how many characters are typed so far (across lines) */
export const paper = (lines, chars = 999) => (p) => {
  p.poly([[60, 40], [640, 40], [640, 990], [60, 990]], "#fbf7ec", 9);
  for (let i = 0; i < 12; i++) p.stroke([[80, 120 + i * 72], [620, 120 + i * 72]], 2, "#e3ddcc");
  let left = chars, y = 210;
  for (const l of lines) {
    if (l.w !== undefined) { if (l.w > 4) { const pts = []; for (let x = 0; x <= l.w; x += 12) pts.push([95 + x, y + 10 * Math.sin(x * 0.21) + 6 * Math.sin(x * 0.07)]); p.stroke(pts, l.bold ? 9 : 7, l.bold ? "#1a1f6a" : "#4a4a4a"); } y += l.gap ?? 140; continue; }
    if (left <= 0) break;
    const s = l.s.slice(0, Math.max(0, left)); left -= l.s.length;
    const g = p.g; g.save(); g.fillStyle = l.bold ? "#1a1f6a" : "#3a3a3a"; g.font = `bold ${l.size ?? 62}px ${MONO}`; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText(s, 95, y); g.restore();
    y += l.gap ?? 140;
  }
};
/** brain with a red X 600x600 card; x 0..1 draws the X */
export const brainX = (x = 0) => (p) => {
  p.ell(300, 300, 220, 170, "#f4a6b8", 10);
  for (const [a, b] of [[[150, 240], [230, 200]], [[260, 180], [300, 260]], [[340, 200], [420, 250]], [[170, 350], [260, 330]], [[320, 360], [430, 330]], [[300, 140], [300, 460]]]) p.stroke([a, [(a[0] + b[0]) / 2 + 20, (a[1] + b[1]) / 2 - 25], b], 9, "#c26a84");
  if (x > 0) { const k = Math.min(1, x * 2), k2 = Math.max(0, x * 2 - 1);
    p.line([[90, 90], [90 + 420 * k, 90 + 420 * k]], "#e2332c", 48); if (k2 > 0) p.line([[510, 90], [510 - 420 * k2, 90 + 420 * k2]], "#e2332c", 48); }
};
/** single question mark 300x400 card */
export const qmark = (col = "#ffd23a") => (p) => { txt(p, "?", 150, 210, 340, INK, 0, '"Arial Black", Impact, sans-serif'); txt(p, "?", 146, 204, 300, col, 0, '"Arial Black", Impact, sans-serif'); };
/** small gear 400x400 card (spin 0..1) */
export const gear = (spin = 0) => (p) => {
  const pts = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * 6.283 + spin * 6.283 / 8, r = i % 6 < 3 ? 170 : 130; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, "#b8c2cc", 9); p.ell(200, 200, 50, 50, "#6a7480", 8);
};
/** desk calendar 500x500 card showing a month (page flip 0..1) */
export const calendar = (month, flip = 0) => (p) => {
  p.poly([[60, 120], [440, 120], [440, 470], [60, 470]], "#fbf7ec", 9);
  p.poly([[60, 120], [440, 120], [440, 210], [60, 210]], "#c0353a", 9);
  txt(p, month, 250, 168, 64, "#ffffff", 0, '"Arial Black", Impact, sans-serif');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) p.dot(110 + c * 70, 260 + r * 55, 12, "#8a8478");
  for (const x of [150, 350]) { p.ell(x, 112, 16, 30, null, 8); }
  if (flip > 0 && flip < 1) { const h = 350 * (1 - flip); p.poly([[60, 120], [440, 120], [440, 120 + h], [60, 120 + h]], "#f0e8d4", 9); }
};
export const CALM = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL"];
/** room-sized computer front texture handled in world.js; teen + 1960s cast */
export const TEEN = { jacket: "#7b5ac9", pants: "#3b4a6a", boots: "#f4f1ea", buttons: "#7b5ac9", hat: "hair", hair: "#3a2a22", skin: "#f5c9a0", build: "adult" };
export const PROF = { jacket: "#5d6670", pants: "#3a3f48", boots: "#2a2220", buttons: "#2b2b2b", hat: "hair", hair: "#2a201c", skin: "#f5d2b0", moustache: "#2a201c", build: "adult" };
export const SEC = { jacket: "#3f8a8a", dress: "#3f8a8a", pants: "#3b3f52", boots: "#7a2e3a", buttons: "#f2c23a", hat: "hair", hair: "#8a4a2a", skin: "#ffe2c2", build: "adult" };
export { txt, shade };
