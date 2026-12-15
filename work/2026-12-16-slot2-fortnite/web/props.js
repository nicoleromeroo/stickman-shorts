// Fortnite's free mode props: generic controller, headset, little BONUS MODE box, signs, TV screens, calendars, cobweb, moth, cast.
// Own generic designs only: no game characters, bus, llama, map, HUD, weapons, skins, currency or logos.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#ff8a3c", "#2f3a52", "#3a2418", "#e8b48a");            // you, today (orange hoodie)
export const YOUS = C("#2fb59a", "#2f3a52", "#3a2418", "#e8b48a");           // you, at the studio in 2017 (teal)
export const BOSS = C("#3f5fa8", "#2a2c33", "#6a6a72", "#f0c8a4", { boots: "#3a2a22", build: "stout", moustache: false });
export const DEV1 = C("#e0483e", "#3b3f52", "#1f1712", "#8a5a3c");           // the colleague who asks
export const DEV2 = C("#f2c230", "#3b5b9a", "#c8843a", "#f5d2b0", { hat: "cap", cap: "#7a4ad0" });

const rect = (p, x0, y0, x1, y1, col, w = 5) => p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], col, w);
/** headset drawn over the head (after callback) */
export const headset = (p, m) => {
  const a = m.H.a, u = m.u;
  p.arc(300, m.hc - 2 * u, a + 3 * u, m.H.b + 5 * u, 188, 352, 9 * u, INK); p.arc(300, m.hc - 2 * u, a + 3 * u, m.H.b + 5 * u, 190, 350, 5.5 * u, "#3ad0e8");
  for (const s of [-1, 1]) { p.ell(300 + s * (a + 2 * u), m.hc + 4 * u, 9 * u, 16 * u, "#2a2c3a", 3 * u); p.ell(300 + s * (a + 3 * u), m.hc + 4 * u, 4 * u, 9 * u, "#3ad0e8", 0); }
};
/** staff badge on a lanyard */
export const badge = (p, m) => {
  const u = m.u, y = m.chin;
  p.stroke([[300 - 16 * u, y + 3 * u], [300, y + 30 * u], [300 + 16 * u, y + 3 * u]], 3 * u, "#ffe066");
  rect(p, 300 - 9 * u, y + 30 * u, 300 + 9 * u, y + 52 * u, "#ffffff", 2 * u); p.dot(300, y + 37 * u, 3.5 * u, "#e8b48a"); p.stroke([[300 - 5 * u, y + 46 * u], [300 + 5 * u, y + 46 * u]], 2 * u, "#8a8c90");
};
/** generic controller between both hands (heldR of armL/armR = hold) */
export const pad = (press = 0) => (p, hx, hy, u) => {
  const cx = 302, cy = hy + 2 * u;
  p.poly([[cx - 34 * u, cy - 12 * u], [cx + 34 * u, cy - 12 * u], [cx + 42 * u, cy + 8 * u], [cx + 36 * u, cy + 22 * u], [cx + 24 * u, cy + 12 * u], [cx - 24 * u, cy + 12 * u], [cx - 36 * u, cy + 22 * u], [cx - 42 * u, cy + 8 * u]], "#f4f4fa", 4 * u);
  p.dot(cx - 14 * u, cy + 2 * u, 5.5 * u); p.dot(cx + 14 * u, cy + 2 * u, 5.5 * u); p.dot(cx - 14 * u + press * 2 * u, cy + (2 - press) * u, 3.5 * u, "#6a6e80");
  p.dot(cx + 25 * u, cy - 4 * u, 2.6 * u, press ? "#ffffff" : "#ff5a6a"); p.dot(cx + 31 * u, cy + 2 * u, 2.6 * u, "#3ad0e8"); p.dot(cx - 27 * u, cy - 3 * u, 3 * u, "#8a8ea0");
  p.dot(300 - (hx - 300) + 4, hy, 5.5 * u);
};
const star = (p, cx, cy, r, col, w) => { const a = []; for (let i = 0; i < 10; i++) { const t = i * 0.6283 - 1.5708, k = i % 2 ? r * 0.45 : r; a.push([cx + k * Math.cos(t), cy + k * Math.sin(t)]); } p.poly(a, col, w); };
/** the little box, carried in the hand */
export const miniBox = (free = false) => (p, hx, hy, u) => {
  const w = 30 * u, cx = hx, cy = hy - 30 * u;
  p.poly([[cx + w, cy - w], [cx + w + 12 * u, cy - w - 10 * u], [cx + w + 12 * u, cy + w - 10 * u], [cx + w, cy + w]], "#4a2aa0", 3 * u);
  p.poly([[cx - w, cy - w], [cx - w + 12 * u, cy - w - 10 * u], [cx + w + 12 * u, cy - w - 10 * u], [cx + w, cy - w]], "#a98aff", 3 * u);
  rect(p, cx - w, cy - w, cx + w, cy + w, "#7a4af0", 3.5 * u);
  star(p, cx, cy - 9 * u, 15 * u, "#ffe066", 2 * u);
  txt(p, "BONUS", cx, cy + 14 * u, 13 * u, "#ffffff", 0, BLK);
};
/** sign on a stick */
export const sign = (text, bg = "#39c46a", size = 34) => (p, hx, hy, u) => {
  const cy = hy - 62 * u;
  p.band([[hx, hy + 16 * u], [hx, cy]], "#b8844a", 5 * u, 2 * u, "round");
  const cx = Math.min(hx, 590 - 48 * u); rect(p, cx - 46 * u, cy - 24 * u, cx + 46 * u, cy + 24 * u, bg, 4 * u); txt(p, text, cx, cy + 2 * u, size * u, "#ffffff", 0, BLK);
};
/** TV picture 640x360. n = months done (0..2), k = bar 0..1 */
export const tvMonths = (n, k) => (p) => {
  rect(p, 0, 0, 640, 360, "#1c1440", 0); rect(p, 0, 250, 640, 360, "#2a1f60", 0);
  for (let i = 0; i < 2; i++) {
    const x = 90 + i * 250, on = i < n;
    rect(p, x, 40, x + 210, 240, on ? "#fff8ea" : "#7466c4", 7); rect(p, x, 40, x + 210, 96, on ? "#ff5a5a" : "#8a7cd8", 7);
    txt(p, "MONTH", x + 105, 70, 36, on ? "#ffffff" : "#b4a8f0", 0, BLK); txt(p, String(i + 1), x + 105, 172, 110, on ? "#2a1f4a" : "#9a8ee0", 0, BLK);
  }
  rect(p, 70, 280, 570, 320, "#120c2c", 6); if (k > 0) rect(p, 76, 286, 76 + 488 * k, 314, "#3ae08a", 0);
};
/** TV picture while you play: plain colour hills + a moving sun; no game screen */
export const tvPlay = (t) => (p) => {
  rect(p, 0, 0, 640, 360, "#6ac8ff", 0); p.ell(480 - 40 * t, 90, 44, 44, "#fff2a0", 0); p.ell(160 + 60 * t, 360, 260, 130, "#58c070", 0); p.ell(520 + 60 * t, 380, 240, 130, "#3fa860", 0);
};
/** studio wall screen: player counter 900x380 */
export const counter = (s) => (p) => { rect(p, 8, 8, 892, 372, "#141030", 14); txt(p, "PLAYERS", 450, 88, 74, "#8fd8ff", 0, BLK); txt(p, s, 450, 226, 112, "#ffe066", 0, BLK); };
/** monthly page 500x560; ring = circled day */
export const cal = (mon, ring = -1, sub = "") => (p) => {
  rect(p, 20, 40, 480, 545, "#fbf7ec", 8); rect(p, 20, 40, 480, 180, "#e8453c", 8); txt(p, mon, 250, 114, 104, "#ffffff", 0, BLK);
  for (let i = 0; i < 6; i++) p.ell(75 + i * 70, 38, 10, 22, "#9aa0aa", 5);
  let d = 0; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { if (++d > 30) break; const x = 42 + c * 60, y = 200 + r * 64; rect(p, x, y, x + 50, y + 54, d === ring ? "#ffe066" : "#ffffff", 3); if (d !== ring) txt(p, String(d), x + 25, y + 29, 24, "#9a94a0", 0, BLK); else { txt(p, String(d), x + 25, y + 29, 34, "#d6342c", 0, BLK); p.ell(x + 25, y + 27, 42, 38, null, 8); } }
  if (sub) { rect(p, 120, 470, 480, 535, "#d6342c", 5); txt(p, sub, 300, 505, 46, "#ffffff", 0, BLK); }
};
export const page = (seed = 0) => (p) => { p.poly([[20, 20], [180, 26], [176, 220], [24, 214]], "#fbf7ec", 6); p.poly([[20, 20], [180, 26], [179, 80], [21, 76]], "#e8453c", 0); for (let r = 0; r < 4; r++) p.stroke([[40, 110 + r * 28], [160, 112 + r * 28]], 4, "#d8ccb6"); };
export const confetti = (i) => (p) => { p.poly([[20, 30], [80, 18], [84, 70], [26, 82]], ["#ff5a6a", "#ffe066", "#3ad0e8", "#7a4af0", "#39c46a"][i % 5], 5); };
/** cobweb corner 400x400 (anchor top-left) */
export const web = () => (p) => {
  const c = "#e8e4f0", pts = [[0, 1], [0.38, 0.92], [0.72, 0.7], [0.92, 0.38], [1, 0]];
  for (const [x, y] of pts) p.stroke([[12, 12], [12 + x * 360, 12 + y * 360]], 6, c);
  for (const r of [110, 200, 290]) for (let i = 0; i < 4; i++) { const a = pts[i], b = pts[i + 1], m = [(a[0] + b[0]) * 0.44, (a[1] + b[1]) * 0.44]; p.stroke([[12 + a[0] * r, 12 + a[1] * r], [12 + m[0] * r, 12 + m[1] * r], [12 + b[0] * r, 12 + b[1] * r]], 5, c); }
};
export const spider = () => (p) => { p.stroke([[100, 0], [100, 110]], 4, "#e8e4f0"); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.stroke([[100, 140], [100 + s * 38, 118 + i * 14], [100 + s * 52, 142 + i * 16]], 6); p.ell(100, 140, 26, 26, "#4a3f5a", 5); p.dot(92, 142, 6, "#ffffff"); p.dot(108, 142, 6, "#ffffff"); p.dot(92, 144, 3); p.dot(108, 144, 3); };
export const moth = (flap) => (p) => { const w = flap ? 70 : 34; for (const s of [-1, 1]) { p.ell(100 + s * w * 0.55, 84, w * 0.55, 40, "#d8c8a8", 6); p.ell(100 + s * w * 0.45, 130, w * 0.42, 26, "#c0ac88", 6); } p.ell(100, 104, 10, 40, "#7a6a54", 5); p.stroke([[96, 66], [84, 44]], 4); p.stroke([[104, 66], [116, 44]], 4); };
export { txt, shade, INK };
