// Christmas-lights props: candle flames, generic newspapers (no real mastheads), notebook + pencil, plug, tangled light string,
// banknotes, question mark. All own designs; no brands, no company logos.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** candle flame, 120x200 card; t = flicker phase, big = 0..1 flare */
export const flame = (t = 0, big = 0) => (p) => {
  const w = 30 + 6 * Math.sin(t) + 24 * big, h = 70 + 10 * Math.cos(t * 1.3) + 70 * big, cx = 60 + 4 * Math.sin(t * 2.1);
  p.poly([[cx, 196 - h * 2.2], [cx + w, 150], [cx + w * 0.6, 192], [cx - w * 0.6, 192], [cx - w, 150]], "#ffb43a", 6);
  p.poly([[cx, 196 - h * 1.3], [cx + w * 0.5, 160], [cx, 190], [cx - w * 0.5, 160]], "#fff2a0", 0);
};
/** generic old newspaper, 600x760; head = headline; stamp = 0..1 red STUNT stamp scale; pic = little drawing type */
export const paper = (title, head, pic = "fire", stamp = 0) => (p) => {
  p.poly([[30, 20], [570, 34], [560, 740], [40, 730]], "#efe6cc", 9);
  txt(p, title, 300, 88, 52, "#241726", 0, "Georgia, serif");
  p.stroke([[60, 126], [540, 132]], 6); p.stroke([[60, 140], [540, 146]], 3);
  txt(p, head, 300, 210, head.length > 12 ? 58 : 70, "#241726", 0, BLK);
  // picture box
  p.poly([[80, 270], [330, 274], [328, 520], [82, 516]], "#d8cfb2", 6);
  if (pic === "fire") { // little tree with a flame
    p.poly([[205, 300], [280, 480], [130, 480]], "#3a7a4a", 5); p.poly([[200, 290], [230, 350], [205, 380], [175, 350]], "#ff9a3a", 4); p.poly([[200, 320], [214, 352], [200, 370], [186, 352]], "#ffe066", 0);
    p.poly([[192, 480], [218, 480], [218, 505], [192, 505]], "#6a4a32", 4);
  } else { // tree with coloured dots
    p.poly([[205, 292], [282, 486], [128, 486]], "#3a7a4a", 5);
    const c = ["#e2453c", "#fbf7ec", "#3a6ad8"]; for (let i = 0; i < 12; i++) { const y = 330 + (i % 4) * 38, x = 205 + ((i * 37) % 90) - 45 * (y - 300) / 190; p.ell(x, y, 9, 9, c[i % 3], 3); }
  }
  for (let i = 0; i < 9; i++) p.stroke([[360, 290 + i * 26], [520 - (i % 3) * 20, 292 + i * 26]], 5, "#8a826e");
  for (let i = 0; i < 6; i++) p.stroke([[80, 560 + i * 26], [520 - (i % 2) * 40, 562 + i * 26]], 5, "#8a826e");
  if (stamp > 0) {
    const g = p.g; g.save(); const [X, Y] = p.P(300, 420); g.translate(X, Y); g.rotate(-0.25); g.scale(stamp, stamp); g.translate(-X, -Y);
    p.stroke([[110, 340], [490, 340], [490, 500], [110, 500], [110, 340]], 12, "#d42a2a");
    txt(p, "STUNT", 300, 424, 112, "#d42a2a", 0, BLK); g.restore();
  }
};
/** question mark, 300x380 */
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 154, 176, 300, INK, 0, BLK); txt(p, "?", 150, 170, 280, col, 0, BLK); };
/** dollar banknote, 200x120 */
export const cash = (seed = 0) => (p) => {
  p.poly([[20, 30], [180, 20], [186, 96], [26, 106]], seed % 2 ? "#8fc070" : "#a2cf84", 7);
  p.ell(103, 63, 26, 22, "#6f9e58", 4); txt(p, "$", 103, 66, 40, "#2e5a2a", 0, BLK);
};
/** snowflake */
export const flake = () => (p) => { p.ell(50, 50, 30, 30, "#ffffff", 5); };
/** smoke wisp 200x300 */
export const smoke = (t = 0) => (p) => { const a = 1 - t; p.ell(100, 230 - t * 120, 40 + t * 40, 36 + t * 30, `rgba(120,116,124,${0.8 * a})`, 0); p.ell(80, 150 - t * 100, 30 + t * 30, 26 + t * 20, `rgba(150,146,154,${0.7 * a})`, 0); };

// ---------- held props ----------
export const notepadHeld = (p, hx, hy) => {
  p.poly([[hx - 40, hy - 70], [hx + 40, hy - 66], [hx + 38, hy + 26], [hx - 42, hy + 22]], "#fbf7ec", 5);
  for (let i = 0; i < 4; i++) p.stroke([[hx - 30, hy - 46 + i * 18], [hx + 26, hy - 44 + i * 18]], 3, "#8a9ab0");
  p.stroke([[hx - 40, hy - 70], [hx + 40, hy - 66]], 9, "#5a3a22");
};
export const pencilHeld = (p, hx, hy) => { p.band([[hx - 4, hy - 4], [hx + 30, hy - 74]], "#ffcc33", 12, 4); p.band([[hx + 30, hy - 74], [hx + 36, hy - 88]], "#2a2632", 6, 0); };
/** plug with a cord trailing down */
export const plugHeld = (p, hx, hy) => {
  p.stroke([[hx, hy + 10], [hx - 10, hy + 80], [hx + 20, hy + 160], [hx - 30, hy + 260]], 7, "#2f7a3a");
  p.poly([[hx - 22, hy - 30], [hx + 22, hy - 30], [hx + 18, hy + 14], [hx - 18, hy + 14]], "#fbf7ec", 5);
  for (const s of [-1, 1]) p.band([[hx + s * 9, hy - 30], [hx + s * 9, hy - 58]], "#c8ccd4", 6, 3);
};
/** a tangled ball of light string (lights on/off) */
export const tangleHeld = (on = false, seed = 0) => (p, hx, hy) => {
  const pts = []; let x = hx, y = hy - 20;
  for (let i = 0; i < 46; i++) { const a = i * 2.17 + seed, r = 40 + 30 * Math.sin(i * 1.3); pts.push([hx + Math.cos(a) * r, hy - 20 + Math.sin(a) * r * 0.8]); }
  pts.push([hx + 60, hy + 70], [hx + 20, hy + 150], [hx + 90, hy + 230]);
  p.stroke(pts, 6, "#2f7a3a");
  const col = ["#ff5a4a", "#ffe066", "#7ad0ff", "#9be36a"];
  pts.forEach(([X, Y], i) => { if (i % 3 === 0) p.ell(X, Y, 9, 12, on ? col[i % 4] : shade(col[i % 4], 0.45), 3); });
};

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C("#2f8a6a", "#2f3a52", "#3a2418", "#e8b48a", { boots: "#f4f1ea" });
export const YOU82 = C("#7a5a3a", "#3a3440", "#3a2418", "#e8b48a", { hat: "bowler", bowler: "#3a3036", buttons: "#c8a24a" });
export const HOST = C("#2a2a38", "#2a2a38", "#2a1c14", "#f2d0a8", { moustache: "#2a1c14", build: "stout", buttons: "#c8a24a" });
export const RICH = C("#7a2e4a", "#2a2230", "#5a3418", "#f5d2b0", { hat: "hair", dress: "#7a2e4a", buttons: "#e8c45a" });
export const RICH2 = C("#2a2a38", "#2a2a38", "#8a8a90", "#f2d0a8", { hat: "tophat", moustache: "#8a8a90", build: "stout", buttons: "#e8c45a" });
export const SPARKY = C("#3a6a9a", "#3a6a9a", "#2a1c14", "#c99067", { hat: "cap", cap: "#2a4a6a", buttons: "#e8c45a" });
export const FAMILY = [C("#5a3a5a", "#2a2230", "#6a3a1a", "#f5d2b0", { dress: "#5a3a5a" }), C("#3a4a6a", "#2a2a3a", "#2a1c14", "#d8a878", { moustache: "#2a1c14" }),
  C("#c0603a", "#3a3440", "#c08a3a", "#ffe2c2", { build: "kid" })];
export { txt, shade, INK };

// ---------- shared tree geometry (world.js builds it, story.js puts flame cards on the candles) ----------
/** cone tiers of the toon tree (local units, scaled by s): tier i bottom y, height, radius */
export const TIERS = [0, 1, 2, 3].map((i) => ({ y0: 0.65 + i * 0.95, h: 1.5, r: 2.2 - i * 0.45 }));
/** outer radius of the tree at local height h */
export const coneR = (h) => { let r = 0; for (const t of TIERS) if (h >= t.y0 && h <= t.y0 + t.h) r = Math.max(r, t.r + (0.1 - t.r) * ((h - t.y0) / t.h)); return r; };
/** candle bases (local): 5 per tier on the outer branch rim */
export const CANDLES = (() => { const out = []; TIERS.forEach((t, i) => { const n = i === 3 ? 3 : 5; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + i * 0.7 + 0.3, r = t.r * 0.82; out.push([Math.cos(a) * r, t.y0 + ((t.r - r) / (t.r - 0.1)) * t.h, Math.sin(a) * r]); } }); return out; })();
/** world position of the flame tip of candle i for a tree at (cx, cz) scaled s */
export const flameAt = (i, cx, cz, s) => { const c = CANDLES[i]; return [cx + c[0] * s, (c[1] + 0.26) * s, cz + c[2] * s]; };
