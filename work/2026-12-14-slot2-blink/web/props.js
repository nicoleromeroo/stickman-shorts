// What If You Never Blinked Again? props: cast, phone, big cartoon eye (dry / lid), tear drops, tumbleweed, pie chart,
// "brain crew" sign. Own generic designs only.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#7f93b0", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#5a6c88" });   // you: blue-grey hoodie
export const FRIEND = C("#e86a4a", "#3b3f52", "#1f1712", "#c99268", { boots: "#f4f1ea", hat: "cap", cap: "#2f8a6a" });
export const CREW = C("#f4f6f8", "#5a6a8a", "#e86aa0", "#f0c49a", { buttons: "#c8ccd4", hat: "cap", cap: "#e86aa0" }); // your brain's crew

// ---------- phone in the hand; glow 0..1 (plain hills + sun, no app screen) ----------
export const phoneHeld = (glow = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 60 + 45 * glow, 72 + 45 * glow, `rgba(190,225,255,${0.2 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#bfe8ff", 0);
  p.poly([[hx - 20, hy - 14], [hx - 4, hy - 26], [hx + 20, hy - 18], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#f08a5a", 0);
  p.ell(hx + 6, hy - 46, 7, 7, "#ffe066", 0);
};

// ---------- the big eye, card 600x600. dry 0..1 (veins, cracks, pink), lid 0..1 (closed from the top), look -1..1 ----------
export const eye = (dry = 0, lid = 0, look = 0, wet = 0) => (p) => {
  const cx = 300, cy = 300, rx = 250, ry = 190;
  const sc = dry > 0 ? mixHex("#ffffff", "#f2b8a8", dry) : "#ffffff";
  p.ell(cx, cy, rx + 26, ry + 30, "#e8b48a", 10);                    // skin around the eye
  p.ell(cx, cy, rx, ry, sc, 9);                                       // white
  if (dry > 0.15) {                                                   // red veins
    const n = Math.round(10 * dry);
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + 0.3, r0 = 0.95, x0 = cx + Math.cos(a) * rx * r0, y0 = cy + Math.sin(a) * ry * r0;
      p.stroke([[x0, y0], [x0 - Math.cos(a) * 40 + 10 * Math.sin(i * 7), y0 - Math.sin(a) * 30], [x0 - Math.cos(a) * 75, y0 - Math.sin(a) * 52 + 12 * Math.cos(i * 3)]], 4, "#d8404a"); }
  }
  const ix = cx + look * 60;
  p.ell(ix, cy, 112, 112, "#3f8fd8", 8);
  p.ell(ix, cy, 70, 70, "#2a5f9a", 0);
  p.ell(ix, cy, 52, 52, INK, 0);
  p.ell(ix - 40, cy - 42, 24, 20, "#ffffff", 0); p.ell(ix + 30, cy + 34, 10, 9, "#ffffff", 0);
  if (dry > 0.5) for (const [x, y, s] of [[160, 220, 1], [420, 380, 1.2], [180, 400, 0.8], [440, 210, 0.9]]) // dry cracks
    p.stroke([[x, y], [x + 22 * s, y + 14 * s], [x + 12 * s, y + 34 * s], [x + 34 * s, y + 48 * s]], 4 * (dry - 0.4), "#9a5a4a");
  if (wet > 0) { p.ell(cx + 110, cy - 90, 46 * wet, 26 * wet, "rgba(255,255,255,0.8)", 0); p.arc(cx, cy, rx - 16, ry - 14, 200, 330, 7 * wet, "#bfe8ff"); }
  if (lid > 0) { // upper lid sweeping down like a wiper
    const ly = cy - ry - 40 + lid * (2 * ry + 70);
    const pts = [[cx - rx - 40, cy - ry - 60]]; pts.push([cx + rx + 40, cy - ry - 60]);
    for (let i = 0; i <= 16; i++) { const t = 1 - i / 16, x = cx - rx - 40 + t * (2 * rx + 80); pts.push([x, Math.min(ly + 30 * Math.sin(t * Math.PI), cy + ry + 30)]); }
    const ov = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; ov.push([cx + (rx + 26) * Math.cos(a), cy + (ry + 30) * Math.sin(a)]); }
    p.clip(ov, () => { p.poly(pts, "#e8b48a", 9);
    for (let i = 1; i < 12; i++) { const t = i / 12, x = cx - rx + t * 2 * rx, y = Math.min(ly + 30 * Math.sin(t * Math.PI), cy + ry + 30);
      p.stroke([[x, y], [x + (t - 0.5) * 26, y + 30]], 7, INK); } });
    p.arc(cx, cy, rx + 26, ry + 30, 0, 360, 10);
  }
};
const mixHex = (a, b, t) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t)); return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };

/** tear drop 200x260 */
export const tear = () => (p) => { p.poly([[100, 20], [150, 140], [140, 200], [100, 230], [60, 200], [50, 140]], "#7fd0ff", 7); p.ell(80, 160, 14, 26, "#e8f8ff", 0); };
/** tumbleweed 300x300 */
export const tumble = (rot = 0) => (p) => {
  const r = p.rot; p.rot = [rot, 150, 150];
  p.ell(150, 150, 120, 110, "#c8a066", 8);
  for (let i = 0; i < 9; i++) { const a = i * 0.7; p.arc(150 + 30 * Math.cos(a * 2), 150 + 26 * Math.sin(a * 3), 70, 50, a * 57, a * 57 + 200, 6, "#8a6a3a"); }
  p.rot = r;
};
/** pie chart 600x600: pct 0..0.08 closed slice, dark up to 3 %, striped 3–8 % */
export const pie = (pct = 0) => (p) => {
  p.ell(300, 300, 250, 250, "#9fe0ff", 10);
  txt(p, "EYES OPEN", 300, 340, 64, "#1f4f7a", 0, BLK);
  if (pct > 0) {
    const a0 = -90, a1 = -90 + 360 * Math.min(pct, 0.03), a2 = -90 + 360 * pct;
    const wedge = (from, to, col) => { const pts = [[300, 300]]; for (let i = 0; i <= 12; i++) { const a = ((from + (to - from) * i / 12) * Math.PI) / 180; pts.push([300 + 250 * Math.cos(a), 300 + 250 * Math.sin(a)]); } p.poly(pts, col, 8); };
    if (pct > 0.03) wedge(a1, a2, "#6a5a9a");
    wedge(a0, a1, "#2a2440");
  }
};
/** small held sign "SHH" board */
export const shhSign = (p, hx, hy) => {
  p.band([[hx, hy + 20], [hx, hy - 120]], "#a8743e", 10, 3, "round");
  p.poly([[hx - 95, hy - 230], [hx + 95, hy - 230], [hx + 95, hy - 110], [hx - 95, hy - 110]], "#fff6dc", 7);
  txt(p, "SHH!", hx, hy - 168, 70, "#d6342c", 0, BLK);
};
/** 4-point sparkle 400x400 */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 7);
};
export { txt, shade, INK };
