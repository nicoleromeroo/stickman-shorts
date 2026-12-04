// First recorded voice: phone + top-song card, sooty paper with the wavy trace, waveform monitor, speaker, "voice" ghost cards,
// speed dial, music notes, beard painter for the 1860 inventor ("you"). Original drawings only — no app logo, no real portraits.
import { INK, txt, shade } from "/engine3d/cast.js";
import { fxNote } from "/engine3d/toonbase.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

export const HOOD = "#e2603a";
/** beard + moustache for the 1860 "you" (after-painter) */
export const beard = (col = "#3a2618") => (p, m) => {
  const { hc, H, u } = m, cx = 300, pts = [];
  for (let i = 0; i <= 20; i++) { const a = (Math.PI * (15 + i * 7.5)) / 180; pts.push([cx + Math.cos(a) * H.a * 1.0, hc + Math.sin(a) * H.b * 1.08 + (i % 2 ? 6 * u : 0)]); }
  for (let i = 20; i >= 0; i--) { const a = (Math.PI * (15 + i * 7.5)) / 180; pts.push([cx + Math.cos(a) * H.a * 0.62, hc + 0.28 * H.b + Math.sin(a) * H.b * 0.5]); }
  p.poly(pts, col, 3.2 * u);
  p.poly([[cx - 26 * u, hc + 15 * u], [cx - 4 * u, hc + 11 * u], [cx, hc + 14 * u], [cx + 4 * u, hc + 11 * u], [cx + 26 * u, hc + 15 * u], [cx + 18 * u, hc + 19 * u], [cx, hc + 16 * u], [cx - 18 * u, hc + 19 * u]], col, 2.5 * u);
};
/** pigtails + bow for the ghost "girl" voice (after-painter) */
export const pigtails = (col = "#e8f6ff") => (p, m) => {
  const { hc, H, u } = m;
  for (const s of [-1, 1]) { p.ell(300 + s * H.a * 1.08, hc + 0.1 * H.b, 22 * u, 34 * u, col, 3.5 * u); p.poly([[300 + s * H.a * 0.9, hc - 0.2 * H.b], [300 + s * H.a * 1.25, hc - 0.45 * H.b], [300 + s * H.a * 1.25, hc - 0.05 * H.b]], "#ff8ac0", 3 * u); }
};
/** phone held in hand */
export const phoneHeld = (col = "#7fd0ff") => (p, hx, hy) => {
  p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5);
  p.poly([[hx - 19, hy - 62], [hx + 19, hy - 62], [hx + 19, hy + 9], [hx - 19, hy + 9]], col, 0);
};
/** generic "your top song" year-recap card (no app branding), 420x620 */
export const topSong = () => (p) => {
  p.poly([[20, 20], [400, 20], [400, 600], [20, 600]], "#7a3ad0", 10);
  p.poly([[20, 20], [400, 20], [400, 120], [20, 120]], "#ff5a9a", 0);
  txt(p, "YOUR YEAR", 210, 72, 48, "#ffffff", 0, BLK);
  p.ell(210, 280, 120, 120, "#ffe066", 8); p.ell(210, 280, 34, 34, "#7a3ad0", 6);
  txt(p, "#1 SONG", 210, 460, 64, "#ffe066", 0, BLK);
  for (let i = 0; i < 2; i++) p.poly([[80, 510 + i * 34], [340 - i * 60, 510 + i * 34], [340 - i * 60, 530 + i * 34], [80, 530 + i * 34]], "#c9a8ff", 0);
};
/** sooty paper with a scratched wavy trace; prog 0..1 how much is drawn, 700x420 */
export const soot = (prog = 1, seed = 1) => (p) => {
  p.poly([[20, 30], [680, 20], [690, 400], [14, 394]], "#1c1a1e", 10);
  for (let k = 0; k < 3; k++) {
    const y0 = 110 + k * 110, n = Math.floor(120 * Math.max(0, Math.min(1, prog * 3 - k)));
    if (n < 2) continue;
    const pts = [];
    for (let i = 0; i < n; i++) { const x = 50 + i * 5, a = 26 + 14 * Math.sin(i * 0.11 + k + seed); pts.push([x, y0 + a * Math.sin(i * 0.9 + k) + 6 * Math.sin(i * 2.7)]); }
    p.line(pts, "#f4efe2", 5, false);
  }
};
/** lab monitor showing the trace turning into a waveform; t 0..1, 640x460 */
export const monitor = (t = 0, label = "") => (p) => {
  p.poly([[20, 20], [620, 20], [620, 400], [20, 400]], "#2a2e3a", 10);
  p.poly([[44, 44], [596, 44], [596, 376], [44, 376]], "#10202a", 0);
  const pts = [], pts2 = [];
  for (let i = 0; i < 110; i++) { const x = 60 + i * 4.9, s = Math.sin(i * 0.9) * (30 + 18 * Math.sin(i * 0.13)); pts.push([x, 150 + s * (1 - t) + 6 * Math.sin(i * 2.7)]); pts2.push([x, 290 + s * 1.6 * t * Math.abs(Math.sin(i * 0.07 + 0.5))]); }
  p.line(pts, "#f4efe2", 4, false);
  if (t > 0.02) { p.line(pts2, "#5ff0a0", 5, false); p.line(pts2.map(([x, y]) => [x, 580 - y]), "#5ff0a0", 5, false); }
  if (label) txt(p, label, 320, 88, 34, "#5ff0a0", 0, BLK);
  p.poly([[280, 400], [360, 400], [380, 440], [260, 440]], "#2a2e3a", 8);
};
/** speaker box, 360x460; pulse 0..1 */
export const speaker = (pulse = 0) => (p) => {
  p.poly([[40, 30], [320, 30], [320, 440], [40, 440]], "#3a3442", 10);
  const r = 96 + 10 * pulse;
  p.ell(180, 290, r, r, "#22202a", 8); p.ell(180, 290, 40 + 4 * pulse, 40 + 4 * pulse, "#6a6474", 6);
  p.ell(180, 110, 46, 46, "#22202a", 7); p.ell(180, 110, 16, 16, "#6a6474", 4);
};
/** big speed dial, 420x420; v 0..1 (1 = fast) */
export const dial = (v = 1) => (p) => {
  p.ell(210, 220, 180, 180, "#f4efe2", 10);
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.85 + 1.3 * (i / 8)); p.stroke([[210 + Math.cos(a) * 150, 220 + Math.sin(a) * 150], [210 + Math.cos(a) * 172, 220 + Math.sin(a) * 172]], 8); }
  txt(p, "SLOW", 110, 330, 40, "#3a7ad0", 0, BLK); txt(p, "FAST", 310, 330, 40, "#e2453c", 0, BLK);
  const a = Math.PI * (0.85 + 1.3 * v);
  p.band([[210, 220], [210 + Math.cos(a) * 140, 220 + Math.sin(a) * 140]], "#e2453c", 22, 6, "round");
  p.ell(210, 220, 26, 26, "#241726", 0);
};
/** music note, 220x240 */
export const note = (k = 0, col = "#ffe066") => (p) => { p.g.save(); p.g.scale(0.95, 0.95); fxNote(p, k % 2, col); p.g.restore(); };
/** big question mark, 260x360 */
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 130, 190, 300, col, 0, BLK); };
/** "YOU" tag with a down arrow, 300x260 */
export const youTag = () => (p) => {
  p.poly([[40, 30], [260, 30], [260, 150], [40, 150]], "#ffe066", 9);
  p.poly([[110, 150], [190, 150], [150, 230]], "#ffe066", 9);
  p.poly([[114, 140], [186, 140], [150, 205]], "#ffe066", 0);
  txt(p, "YOU", 150, 94, 92, "#241726", 0, BLK);
};
/** glowing ring behind the "voice" figure, 600x600 */
export const glow = (col = "rgba(120,220,255,0.35)") => (p) => { p.ell(300, 300, 280, 280, col, 0); p.ell(300, 300, 200, 200, "rgba(255,255,255,0.25)", 0); };

// ---------- people ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#4a3426", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C(HOOD, "#2f3a52", "#3a2618", "#e8b48a", { boots: "#f4f1ea" });
export const YOU1860 = C("#2a2e44", "#3a3448", "#3a2618", "#e8b48a", { buttons: "#c8a24a", boots: "#241726" });
export const SCIENTIST = C("#f4f1ea", "#3a4258", "#1c1410", "#a0683e", { buttons: "#9aa4b8" });
export const SCI2 = C("#f4f1ea", "#4a3a58", "#c86a2a", "#f0c8a0", { buttons: "#9aa4b8" });
export const GIRL = { jacket: "#bfe8ff", dress: "#9fd8ff", pants: "#8fc8f0", boots: "#6aa8d8", buttons: "#ffffff", hat: "hair", hair: "#e8f6ff", skin: "#e4f6ff", build: "kid" };
export const GHOSTMAN = { ...YOU1860, jacket: "#9fd8ff", pants: "#8fc8f0", boots: "#6aa8d8", hair: "#e8f6ff", skin: "#e4f6ff", buttons: "#ffffff" };
export { txt, shade, INK };
