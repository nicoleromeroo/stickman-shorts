// NPC series props: cast, name tags, player arrow, dialogue panel (2D overlay), pointing hand. Invented game, own designs only.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Lucky", "Arial Black", Impact, sans-serif';
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#f4f1ea", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#3b82f6", "#334155", "#5a3a22", "#e8b48a");
export const PLAYER = C("#dc2626", "#2a2c36", "#f2c94c", "#f5d2b0", { buttons: "#facc15", boots: "#8a5a2a" });
export const PIP = C("#f97316", "#5a4636", "#1a1a1e", "#c98e62", { hat: "cap", cap: "#f8f6f0" });
export const V3 = C("#39a86a", "#5a4a7a", "#c8643a", "#f5d2b0");
export const V5 = C("#9a6ad0", "#4a4236", "#b8b4ac", "#e8b48a", { build: "stout", moustache: true, boots: "#5a3a22" });
/** floating name tag 640x150 */
export const tag = (text) => (p) => { const g = p.g; g.beginPath(); g.roundRect(10, 10, 620, 130, 34); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); txt(p, text, 320, 82, 84, "#2b4fb0", 0, BLK); };
/** golden "this one is played by a human" arrow 200x220 */
export const arrow = () => (p) => { p.poly([[65, 15], [135, 15], [135, 100], [185, 100], [100, 205], [15, 100], [65, 100]], "#facc15", 11); p.poly([[78, 28], [96, 28], [96, 112], [78, 112]], "#fff3a8", 0); };
/** hand with a pointing finger, tip at (90,150) of 700x700 */
export const pointer = () => (p) => {
  p.poly([[430, 400], [600, 300], [700, 460], [700, 700], [560, 700]], "#dc2626", 14);
  p.poly([[395, 395], [560, 270], [625, 365], [455, 485]], "#facc15", 13);
  p.band([[110, 160], [330, 280]], "#f5d2b0", 74, 14, "round");
  p.ell(410, 340, 122, 108, "#f5d2b0", 14);
  for (let i = 0; i < 3; i++) p.stroke([[322 + i * 26, 372 + i * 22], [372 + i * 24, 344 + i * 26]], 10);
  p.ell(400, 262, 62, 36, "#f5d2b0", 12);
};
/** dialogue panel overlay. n = letters typed, s = pop scale, press 0..1 = skip button pressed */
export const dlg = ({ name, text, n = 99, s = 1, y = 1370, skip = true, caret = false, night = false }) => (g) => {
  g.translate(540, y); g.scale(s, s);
  const rr = (x, yy, w, h, r, fill, lw = 12) => { g.beginPath(); g.roundRect(x, yy, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = "#1c1630"; g.stroke(); } };
  rr(-470, -150, 940, 300, 40, "#fff6dc"); rr(-446, -126, 892, 252, 26, "rgba(0,0,0,0)", 0); g.lineWidth = 5; g.strokeStyle = "#d8b878"; g.beginPath(); g.roundRect(-444, -124, 888, 248, 24); g.stroke();
  g.font = `58px ${BLK}`; const w = g.measureText(name).width + 70; rr(-430, -200, w, 92, 26, night ? "#f97316" : "#3b82f6", 11); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(name, -395, -150);
  g.fillStyle = "#1c1630"; const full = text.split("\n"), L = full.length, mx = Math.max(...full.map((l) => l.length)); g.font = `${mx > 17 ? 80 : 88}px ${BLK}`;
  const shown = text.slice(0, n).split("\n"); shown.forEach((l, i) => g.fillText(l + (caret && i === shown.length - 1 ? "|" : ""), -408, (L > 1 ? 14 : -12) + (i - (L - 1) / 2) * (L > 1 ? 92 : 0)));
  if (skip) { rr(230, 66, 200, 92, 28, "#facc15", 11); g.fillStyle = "#1c1630"; g.font = `56px ${BLK}`; g.textAlign = "center"; g.fillText("SKIP", 330, 116); }
};
/** back view of the player: hair over the whole head, no buttons */
export const fromBehind = (p, m) => {
  const { H, u, hc } = m;
  p.ell(297, hc + 1 * u, 1.07 * H.a, 1.04 * H.b, "#f2c94c", 4.5 * u); for (const x of [-0.5, -0.1, 0.3]) p.stroke([[300 + x * H.a, hc - 0.2 * H.b], [300 + (x + 0.06) * H.a, hc + 0.45 * H.b]], 3 * u, "#c89a2a");
};
export const PLAYER_BACK = { ...PLAYER, buttons: "#c42222" };

/** back view of you (brown hair) */
export const youBehind = (p, m) => {
  const { H, u, hc } = m;
  p.ell(297, hc + 1 * u, 1.07 * H.a, 1.04 * H.b, "#5a3a22", 4.5 * u); for (const x of [-0.5, -0.1, 0.3]) p.stroke([[300 + x * H.a, hc - 0.2 * H.b], [300 + (x + 0.06) * H.a, hc + 0.45 * H.b]], 3 * u, "#3f2815");
};
export const YOU_BACK = { ...YOU, buttons: "#3b82f6" };
/** red "!" above a villager 120x200 */
export const bang = () => (p) => { p.poly([[38, 10], [82, 10], [74, 125], [46, 125]], "#dc2626", 10); p.ell(60, 165, 18, 18, "#dc2626", 10); };
/** a round loaf of bread 300x200 */
export const loaf = () => (p) => { p.ell(150, 110, 130, 78, "#d08a3e", 10); p.ell(150, 92, 104, 50, "#e8a85a", 0); for (const x of [95, 150, 205]) p.stroke([[x - 22, 70], [x + 18, 112]], 8, "#9a5a22"); };
/** mouse cursor 120x170 */
export const cursor = () => (p) => { p.poly([[12, 10], [12, 135], [42, 108], [62, 158], [86, 147], [66, 98], [108, 96]], "#ffffff", 9); };

// ===== RECENTLY DELETED additions =====
/** your hand with a pointing finger (blue hoodie sleeve), tip at (90,150) of 700x700 */
export const thumb = () => (p) => {
  p.poly([[430, 400], [600, 300], [700, 460], [700, 700], [560, 700]], "#3b82f6", 14);
  p.poly([[395, 395], [560, 270], [625, 365], [455, 485]], "#2563eb", 13);
  p.band([[110, 160], [330, 280]], "#e8b48a", 74, 14, "round");
  p.ell(410, 340, 122, 108, "#e8b48a", 14);
  for (let i = 0; i < 3; i++) p.stroke([[322 + i * 26, 372 + i * 22], [372 + i * 24, 344 + i * 26]], 10);
  p.ell(400, 262, 62, 36, "#e8b48a", 12);
};
/** small phone held in a hand (heldR painter) */
export const phoneHeld = (glow = "#8ab4ff") => (p, hx, hy, u) => {
  p.poly([[hx - 9 * u, hy - 34 * u], [hx + 9 * u, hy - 34 * u], [hx + 9 * u, hy + 2 * u], [hx - 9 * u, hy + 2 * u]], "#1c1630", 3 * u);
  p.poly([[hx - 6 * u, hy - 31 * u], [hx + 6 * u, hy - 31 * u], [hx + 6 * u, hy - 1 * u], [hx - 6 * u, hy - 1 * u]], glow, 0);
};
/** a flat grey square (your hand turning into pixels) 100x100 */
export const pix = (light) => (p) => { p.poly([[8, 8], [92, 8], [92, 92], [8, 92]], light ? "#c8c8d2" : "#9a9aa2", 7); };
// ===== Part 3: Noa (pink jacket, black bun, teal pants) =====
export const NOA = C("#ec4899", "#0f766e", "#1a1a1e", "#c98e62", { boots: "#f4f1ea" });
export const bun = (p, m) => { const { u, crown } = m; p.ell(300, crown - 4 * u, 20 * u, 18 * u, "#1a1a1e", 4.2 * u); };
// ===== Part 4 =====
/** Noa's hand with a pointing finger (pink sleeve), tip at (90,150) of 700x700 */
export const noaHand = () => (p) => {
  p.poly([[430, 400], [600, 300], [700, 460], [700, 700], [560, 700]], "#ec4899", 14);
  p.poly([[395, 395], [560, 270], [625, 365], [455, 485]], "#db2777", 13);
  p.band([[110, 160], [330, 280]], "#c98e62", 74, 14, "round");
  p.ell(410, 340, 122, 108, "#c98e62", 14);
  for (let i = 0; i < 3; i++) p.stroke([[322 + i * 26, 372 + i * 22], [372 + i * 24, 344 + i * 26]], 10);
  p.ell(400, 262, 62, 36, "#c98e62", 12);
};
/** Noa's countdown tag 320x130 ("0:10"), red when <= 3 s */
export const ctag = (sec) => (p) => { const g = p.g; g.beginPath(); g.roundRect(8, 8, 304, 114, 30); g.fillStyle = "#ffffff"; g.fill(); g.lineWidth = 10; g.strokeStyle = "#9a9aa2"; g.stroke();
  g.fillStyle = sec <= 3 ? "#e8344a" : "#7a7a84"; g.font = `76px ${BLK}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("0:" + String(sec).padStart(2, "0"), 160, 70); };
/** a wind streak 400x80 */
export const streak = () => (p) => { p.band([[20, 40], [380, 40]], "#ffffff", 16, 6, "round"); };
