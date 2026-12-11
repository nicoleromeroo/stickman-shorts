// Snowflake myth-flip props: YOU + scientist cards, beanie, 2D snowflake painters (star dendrites by seed, hollow tube,
// mystery flake), glass slide in the hand, sparkle. All own designs: no logos, no brands.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";

// ---------- cast ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#3a2a22", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU = C("#24406e", "#2f3442", "#3a2418", "#e8b48a", { boots: "#f4f1ea", buttons: "#f08a2c" });
export const SCI = C("#c8553a", "#3a3f52", "#8a5a2a", "#f0c8a0", { buttons: "#f4e3c0" });

/** knitted beanie with rim + pompom, drawn over the hair */
export const beanie = (col = "#f08a2c") => (p, m) => {
  const { H, u, crown } = m, cx = 300;
  const yb = crown + 0.62 * H.b;
  p.ell(cx, yb, 1.08 * H.a, 0.72 * H.b, col, 4.2 * u, 180, 360);
  for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 0.26 * H.a, yb - 0.08 * H.b], [cx + i * 0.2 * H.a, yb - 0.55 * H.b]], 2.2 * u, shade(col, 0.72));
  p.poly([[cx - 1.12 * H.a, yb - 0.06 * H.b], [cx + 1.12 * H.a, yb - 0.06 * H.b], [cx + 1.1 * H.a, yb + 0.2 * H.b], [cx - 1.1 * H.a, yb + 0.2 * H.b]], shade(col, 0.84), 4.2 * u);
  p.ell(cx, yb - 0.78 * H.b, 0.24 * H.a, 0.2 * H.b, "#f4f1ea", 4 * u);
};
/** woolly hood rim for the scientist */
export const hood = (p, m) => {
  const { H, u, crown } = m, cx = 300;
  p.ell(cx, crown + 0.95 * H.b, 1.25 * H.a, 1.1 * H.b, null, 0);
  p.arc(cx, crown + 1.0 * H.b, 1.2 * H.a, 1.08 * H.b, 190, 350, 16 * u, "#efe6d6");
  p.arc(cx, crown + 1.0 * H.b, 1.2 * H.a, 1.08 * H.b, 190, 350, 4 * u, shade("#efe6d6", 0.8));
};
/** a glass slide in the hand */
export const slideHeld = (p, hx, hy) => {
  p.poly([[hx - 46, hy - 40], [hx + 46, hy - 40], [hx + 46, hy - 6], [hx - 46, hy - 6]], "#cfe9ff", 4);
  p.ell(hx, hy - 23, 9, 9, "#ffffff", 3);
};

// ---------- snowflakes (600x600 cards) ----------
const ICE = "#eaf6ff", ICE2 = "#bfe0ff";
const rng = (seed) => { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
/** six-armed star dendrite; every seed draws a different (but 6-fold symmetric) flake */
export const starFlake = (seed = 0) => (p) => {
  const r = rng(seed + 11), R = 240, cx = 300, cy = 300;
  const nb = 2 + Math.floor(r() * 3), br = [];
  for (let i = 0; i < nb; i++) br.push({ t: 0.25 + 0.6 * ((i + 0.3 + r() * 0.5) / nb), l: (0.16 + r() * 0.26) * R, a: (50 + r() * 15) * Math.PI / 180 });
  const tip = r() < 0.5 ? "plate" : "fork", w = 18 + r() * 10, plate = 34 + r() * 30, rot = r() * 0.5;
  const segs = [];
  for (let k = 0; k < 6; k++) {
    const a = rot + (k * Math.PI) / 3, ux = Math.cos(a), uy = Math.sin(a);
    segs.push([[cx, cy], [cx + ux * R, cy + uy * R], w]);
    for (const b of br) {
      const bx = cx + ux * R * b.t, by = cy + uy * R * b.t;
      for (const s of [-1, 1]) { const aa = a + s * b.a; segs.push([[bx, by], [bx + Math.cos(aa) * b.l * (1 - b.t * 0.4), by + Math.sin(aa) * b.l * (1 - b.t * 0.4)], w * 0.72]); }
    }
    if (tip === "fork") for (const s of [-1, 1]) { const aa = a + s * 0.5; segs.push([[cx + ux * R * 0.88, cy + uy * R * 0.88], [cx + ux * R * 0.88 + Math.cos(aa) * 40, cy + uy * R * 0.88 + Math.sin(aa) * 40], w * 0.6]); }
  }
  for (const [a, b, ww] of segs) p.stroke([a, b], ww + 11, INK);
  if (tip === "plate") for (let k = 0; k < 6; k++) { const a = rot + (k * Math.PI) / 3; hexAt(p, cx + Math.cos(a) * R, cy + Math.sin(a) * R, 26, ICE, 5.5, a); }
  hexAt(p, cx, cy, plate, ICE, 5.5, rot);
  for (const [a, b, ww] of segs) p.stroke([a, b], ww, ICE);
  if (tip === "plate") for (let k = 0; k < 6; k++) { const a = rot + (k * Math.PI) / 3; hexAt(p, cx + Math.cos(a) * R, cy + Math.sin(a) * R, 20, ICE, 0, a); }
  hexAt(p, cx, cy, plate - 6, ICE, 0, rot); hexAt(p, cx, cy, plate * 0.45, ICE2, 3, rot);
  for (let k = 0; k < 6; k++) { const a = rot + (k * Math.PI) / 3; p.stroke([[cx + Math.cos(a) * plate * 0.6, cy + Math.sin(a) * plate * 0.6], [cx + Math.cos(a) * R * 0.8, cy + Math.sin(a) * R * 0.8]], 3, ICE2); }
};
const hexAt = (p, x, y, r, fill, ol, rot = 0) => { const pts = []; for (let i = 0; i < 6; i++) { const a = rot + Math.PI / 6 + (i * Math.PI) / 3; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } p.poly(pts, fill, ol); };
/** hollow column ("plain tube of ice"), standing, seen a little from above */
export const tubeFlake = (face = 0) => (p) => {
  const cx = 300, top = 150, bot = 470, rx = 120, ry = 46;
  const hexE = (y, s = 1) => { const pts = []; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; pts.push([cx + Math.cos(a) * rx * s, y + Math.sin(a) * ry * s]); } return pts; };
  // body
  p.poly([[cx - rx, top], [cx - rx * 0.5, top + ry * 0.87], [cx + rx * 0.5, top + ry * 0.87], [cx + rx, top], [cx + rx, bot], [cx + rx * 0.5, bot + ry * 0.87], [cx - rx * 0.5, bot + ry * 0.87], [cx - rx, bot]], ICE, 6);
  p.stroke([[cx - rx * 0.5, top + ry * 0.87], [cx - rx * 0.5, bot + ry * 0.87]], 4, ICE2);
  p.stroke([[cx + rx * 0.5, top + ry * 0.87], [cx + rx * 0.5, bot + ry * 0.87]], 4, ICE2);
  p.poly([[cx + rx * 0.55, top + 60], [cx + rx * 0.85, top + 40], [cx + rx * 0.85, bot - 40], [cx + rx * 0.55, bot - 20]], "#ffffff", 0);
  // open top with the hollow inside
  p.poly(hexE(top), ICE, 6); p.poly(hexE(top, 0.62), "#6f9ad0", 4);
  p.poly(hexE(top + 8, 0.42), "#4f78b0", 0);
  if (face) { // tiny happy face for the twin payoff
    p.ell(cx - 34, 320, 9, 13, INK, 0); p.ell(cx + 34, 320, 9, 13, INK, 0); p.arc(cx, 352, 26, 16, 20, 160, 6);
  }
};
/** glowing mystery flake with a "?" (the twins before the reveal) */
export const mysteryFlake = () => (p) => {
  p.ell(300, 300, 230, 230, "rgba(255,240,170,0.35)", 0);
  p.ell(300, 300, 170, 170, "#fff3b0", 7);
  txt(p, "?", 300, 312, 230, INK, 0, '"Arial Black", Impact, sans-serif');
};
/** 4-point sparkle 400x400 */
export const sparkle = (col = "#fff27a") => (p) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 - Math.PI / 2, r = i % 4 === 0 ? 180 : i % 2 === 0 ? 70 : 48; pts.push([200 + Math.cos(a) * r, 200 + Math.sin(a) * r]); }
  p.poly(pts, col, 7);
};
export { txt, shade, INK };
