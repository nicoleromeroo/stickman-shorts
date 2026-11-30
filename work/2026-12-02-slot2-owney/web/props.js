// Owney props: our own scruffy mail dog card, clerks, official, mail sack, tags, stamp, calendar.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const FUR = "#d9b98a", FUR_D = "#a87a4a", FUR_L = "#f2e2c4", EAR = "#7a5236";
const tagCols = ["#d8dde6", "#e8b53a", "#c0703a", "#b8c4d0"];
/** dog on a 600x500 card, feet at y=480. o: {dir, mode stand|sit|sleep|trot|jump|droop, phase, expr happy|sleep|tired|proud|shock, blink, tags (0..40), jacket bool} */
export const dog = (o = {}) => (p) => {
  const g = p.g, dir = o.dir ?? 1, ph = (o.phase ?? 0) * Math.PI * 2, mode = o.mode ?? "stand", tags = o.tags ?? 0;
  g.save(); if (dir < 0) { g.translate(600, 0); g.scale(-1, 1); }
  const sit = mode === "sit" || mode === "droop", lie = mode === "sleep";
  const bob = mode === "trot" ? 8 * Math.abs(Math.sin(ph)) : 0, by = (lie ? 400 : sit ? 330 : 300) - bob;
  // tail
  const wag = mode === "sleep" || mode === "droop" ? 0 : 0.4 * Math.sin(ph * 2 + (o.wag ?? 0));
  g.save(); g.translate(lie ? 150 : 170, by - 20); g.rotate(-0.9 + wag + (mode === "droop" ? 1.2 : 0)); p.poly([[0, 0], [-16, -90], [0, -120], [14, -80], [14, 0]], FUR_D, 7); g.restore();
  // legs
  if (!lie) {
    const legs = sit ? [[230, 1], [380, 0], [420, 1]] : [[200, 0], [240, 1], [380, 0], [420, 1]];
    for (const [x, k] of legs) { const sw = mode === "trot" ? 22 * Math.sin(ph + k * Math.PI) : mode === "jump" ? (k ? 30 : -30) : 0;
      p.poly([[x - 20, by + 30], [x + 20, by + 30], [x + 18 + sw, 470], [x - 18 + sw, 470]], k ? FUR : FUR_D, 7); p.ell(x + sw, 470, 26, 12, k ? FUR_L : FUR, 6); }
  }
  // body (scruffy outline)
  const bw = sit ? 140 : 175, bh = sit ? 150 : 105, bx = sit ? 300 : 300;
  const pts = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283, r = 1 + (i % 2 ? 0.06 : -0.02); pts.push([bx + Math.cos(a) * bw * r, by - (sit ? 40 : 0) + Math.sin(a) * bh * r]); }
  p.poly(pts, FUR, 9);
  p.ell(bx - 40, by - (sit ? 60 : 20), 60, 40, FUR_D, 0); p.ell(bx + 60, by + (sit ? 30 : 40), 70, 34, FUR_L, 0);
  if (o.jacket) { const jp = pts.filter((_, i) => i < 15).map(([x, y]) => [x, Math.min(y, by + (sit ? 40 : 40))]); p.poly([[bx - bw * 0.85, by - 30], [bx + bw * 0.75, by - 30], [bx + bw * 0.8, by + 50], [bx - bw * 0.8, by + 50]], "#2f4f8a", 7);
    const n = Math.min(24, tags); for (let i = 0; i < n; i++) p.ell(bx - bw * 0.7 + (i % 8) * bw * 0.2, by - 12 + Math.floor(i / 8) * 28, 11, 13, tagCols[i % 4], 3.5); }
  // head
  const hx = lie ? 470 : 450, hy = (lie ? 360 : sit ? 170 : 190) + (mode === "droop" ? 50 : 0) - bob;
  g.save(); g.translate(hx, hy); g.rotate(mode === "droop" ? 0.35 : lie ? 0.15 : 0);
  p.poly([[-70, -40], [-110, 40], [-80, 80], [-50, 10]], EAR, 7); // back ear
  const hp = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283, r = i % 2 ? 1.07 : 0.98; hp.push([Math.cos(a) * 92 * r, Math.sin(a) * 82 * r]); }
  p.poly(hp, FUR, 9);
  p.poly([[-30, -80], [-10, -112], [10, -84], [30, -110], [44, -76]], FUR, 6); // scruffy tuft
  p.ell(70, 30, 52, 40, FUR_L, 7); p.ell(112, 18, 18, 14, INK, 0);
  p.poly([[20, -50], [60, 30], [30, 80], [0, 10]], EAR, 7); // front ear
  const e = o.expr ?? "happy", ex = 30, ey = -18;
  if (e === "sleep" || (o.blink ?? 0) >= 0.5) p.arc(ex, ey + 4, 16, 10, 200, 340, 7);
  else if (e === "tired") { p.ell(ex, ey, 17, 18, "#fffaf0", 5); p.ell(ex + 6, ey + 6, 8, 8, INK, 0); p.stroke([[ex - 20, ey - 4], [ex + 20, ey - 4]], 7); }
  else { p.ell(ex, ey, 18, 20, "#fffaf0", 5); p.ell(ex + 6, ey + 2, e === "shock" ? 5 : 9, e === "shock" ? 5 : 10, INK, 0); }
  if (e === "happy" || e === "proud") { p.arc(80, 58, 28, 14, 20, 160, 6); p.ell(86, 74, 12, 14, "#e2586a", 4); }
  if (e === "tired") p.stroke([[60, 66], [96, 62]], 6);
  if (e === "shock") p.ell(84, 70, 12, 14, "#6a2a3a", 5);
  g.restore();
  // collar + tags (hang under the head)
  if (!o.jacket || tags > 24) {
    const cy = hy + (lie ? 60 : 72); p.band([[hx - 70, cy - 10], [hx + 40, cy + 8]], "#c0353a", 18, 4);
    const n = o.jacket ? Math.min(14, tags - 24) : Math.min(16, tags);
    for (let i = 0; i < n; i++) { const t = i / Math.max(1, 15), x = hx - 66 + t * 104, sw = 6 * Math.sin(ph * 2 + i);
      p.stroke([[x, cy + 4], [x + sw, cy + 22 + (i % 3) * 8]], 3); p.ell(x + sw, cy + 34 + (i % 3) * 8, 11, 14, tagCols[i % 4], 3.5); }
  }
  if (lie) for (let i = 0; i < 3; i++) txt(p, "z", 520 + i * 26, 230 - i * 40, 40 + i * 12, "#2f4f8a");
  g.restore();
};
/** mail sack held over the shoulder */
export const sackHeld = (p, hx, hy) => { p.ell(hx - 20, hy - 70, 70, 90, "#e2d4b0", 6); p.stroke([[hx - 70, hy - 120], [hx + 30, hy - 120]], 5, "#8a7a5a"); txt(p, "U.S. MAIL", hx - 20, hy - 60, 26, "#2f4f8a"); };
/** single small tag held (clipping it on) */
export const tagHeld = (p, hx, hy) => { p.ell(hx, hy - 20, 16, 20, "#e8b53a", 4); p.dot(hx, hy - 34, 4, INK); };
/** little blue jacket held out by the official */
export const jacketHeld = (p, hx, hy) => { p.poly([[hx - 70, hy - 40], [hx + 70, hy - 40], [hx + 60, hy + 50], [hx - 60, hy + 50]], "#2f4f8a", 6); p.stroke([[hx - 50, hy - 10], [hx + 50, hy - 10]], 4, "#f2c23a"); };
/** postage stamp card 600x760: perforated edge, our dog portrait, "2011" */
export const stamp = (t = 0) => (p) => {
  const pts = []; const W = 560, H = 720, x0 = 20, y0 = 20;
  for (let i = 0; i <= 14; i++) { pts.push([x0 + (i / 14) * W, y0 + (i % 2 ? 10 : 0)]); } for (let i = 0; i <= 18; i++) pts.push([x0 + W - (i % 2 ? 10 : 0), y0 + (i / 18) * H]);
  for (let i = 0; i <= 14; i++) pts.push([x0 + W - (i / 14) * W, y0 + H - (i % 2 ? 10 : 0)]); for (let i = 0; i <= 18; i++) pts.push([x0 + (i % 2 ? 10 : 0), y0 + H - (i / 18) * H]);
  p.poly(pts, "#fbf6ea", 8);
  p.poly([[70, 80], [530, 80], [530, 560], [70, 560]], "#9fc6e8", 6);
  const g = p.g; g.save(); g.translate(40, 130); g.scale(0.86, 0.86); dog({ mode: "sit", expr: "proud", tags: 12 })(p); g.restore();
  txt(p, "OWNEY", 300, 620, 70, "#a8322e"); txt(p, "2011", 300, 690, 44, "#2f4f8a");
};
/** steamship smoke puff etc reuse puff; calendar page card 400x460 */
export const calendar = (n) => (p) => { p.poly([[20, 40], [380, 40], [380, 440], [20, 440]], "#fbf6ea", 8); p.poly([[20, 40], [380, 40], [380, 130], [20, 130]], "#c0353a", 8); txt(p, "DAY", 200, 88, 54, "#ffffff"); txt(p, String(n), 200, 290, 150, "#241726"); };
const SK = ["#ffe2c2", "#f5c9a0", "#ecd0b6", "#c99067"];
export const CLERK = (v) => ({ jacket: ["#3f5f8a", "#4a6a5a", "#5a4a7a"][v % 3], pants: "#2f3446", boots: "#14101a", buttons: "#f2c23a", hat: "cap", cap: ["#2f3f6a", "#3a3a4a", "#2f4f5a"][v % 3], skin: SK[v % 4], moustache: v % 2 ? "#4a3426" : undefined });
export const OFFICIAL = { jacket: "#24202a", pants: "#3a3a44", boots: "#14101a", buttons: "#f2c23a", hat: "tophat", skin: "#ffe2c2", moustache: "#8a7a6a", build: "stout" };
export { txt, shade };
/** envelope 900x600 card with our Owney stamp in the corner */
export const envelopeBig = () => (p) => {
  p.poly([[20, 40], [880, 40], [880, 580], [20, 580]], "#f6ecd2", 10);
  p.stroke([[24, 44], [450, 330], [876, 44]], 6, "#c9b88a");
  for (let i = 0; i < 3; i++) p.stroke([[300, 420 + i * 44], [640 - i * 40, 420 + i * 44]], 10, "#8a7a6a");
  const g = p.g; g.save(); g.translate(690, 70); g.scale(0.28, 0.28); stamp()(p); g.restore();
  for (let i = 0; i < 4; i++) p.arc(620, 150, 60 + i * 2, 50, 140 + i * 8, 220 + i * 8, 4, "#3a3a4a");
};
