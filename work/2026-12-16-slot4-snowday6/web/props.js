// SNOW DAY Part 3 props: hero + Juno cards, beanie + scarf, timetable insert (recap), frost ring + frost patch with the backwards name.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

// ---------- cast (series bible) ----------
export const YOU = { jacket: "#3b82f6", pants: "#334155", boots: "#f4f1ea", buttons: "#2f6ad0", hat: "hair", hair: "#5a3a22", skin: "#e8b48a", build: "adult" };
export const JUNO = { jacket: "#facc15", pants: "#1f2937", boots: "#3a2a22", buttons: "#d4a40a", hat: "hair", hair: "#111827", skin: "#c98e62", build: "adult" };

/** green beanie with rim + pompom, drawn over the hair */
export const beanie = (p, m) => {
  const { H, u, crown } = m, cx = 300, col = "#16a34a";
  const yb = crown + 0.62 * H.b;
  p.ell(cx, yb, 1.08 * H.a, 0.72 * H.b, col, 4.2 * u, 180, 360);
  for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 0.26 * H.a, yb - 0.08 * H.b], [cx + i * 0.2 * H.a, yb - 0.55 * H.b]], 2.2 * u, shade(col, 0.7));
  p.poly([[cx - 1.12 * H.a, yb - 0.06 * H.b], [cx + 1.12 * H.a, yb - 0.06 * H.b], [cx + 1.1 * H.a, yb + 0.2 * H.b], [cx - 1.1 * H.a, yb + 0.2 * H.b]], shade(col, 0.82), 4.2 * u);
  p.ell(cx, yb - 0.78 * H.b, 0.24 * H.a, 0.2 * H.b, "#f4f1ea", 4 * u);
};
/** red knitted scarf around the neck; k 0..1 = how far it is wrapped */
export const scarf = (k = 1) => (p, m) => {
  if (k <= 0) return;
  const { u, chin, H } = m, cx = 300, col = "#d6342c", y = chin + 0.1 * H.b;
  const x1 = cx - 0.72 * H.a + 1.44 * H.a * Math.min(1, k * 1.6);
  p.band([[cx - 0.72 * H.a, y], [x1, y]], col, 0.3 * H.b, 4 * u, "round");
  if (k > 0.55) {
    const t = Math.min(1, (k - 0.55) / 0.45);
    p.band([[cx + 0.38 * H.a, y + 0.05 * H.b], [cx + 0.5 * H.a, y + (0.2 + 0.9 * t) * H.b]], shade(col, 0.9), 0.26 * H.b, 4 * u, "butt");
    if (t > 0.9) for (const dx of [-0.1, 0, 0.1]) p.stroke([[cx + (0.5 + dx) * H.a, y + 1.08 * H.b], [cx + (0.52 + dx) * H.a, y + 1.25 * H.b]], 3 * u, shade(col, 0.8));
  }
};
const both = (a, b) => (p, m) => { if (a) a(p, m); if (b) b(p, m); };
export { both };

/** sleeve insert 600x700: yellow puffer quilting + tally marks (n of 212) */
export const sleeve = (n = 212) => (p) => {
  p.poly([[0, 60], [600, 20], [600, 690], [0, 660]], "#facc15", 6);
  for (let y = 120; y < 660; y += 95) p.stroke([[0, y + 10], [600, y - 20]], 5, "#d4a40a");
  p.poly([[0, 560], [600, 540], [600, 690], [0, 700]], "#16a34a", 6); // mitten cuff
  const groups = Math.floor(n / 5), rest = n % 5;
  let i = 0;
  const gx = (k) => 40 + (k % 9) * 60, gy = (k) => 120 + Math.floor(k / 9) * 82;
  for (; i < groups; i++) {
    const x = gx(i), y = gy(i);
    for (let s = 0; s < 4; s++) p.stroke([[x + s * 11, y], [x + s * 11 + 2, y + 50]], 5, "#1b1b2a");
    p.stroke([[x - 6, y + 40], [x + 44, y + 8]], 5, "#1b1b2a");
  }
  for (let s = 0; s < rest; s++) p.stroke([[gx(i) + s * 11, gy(i)], [gx(i) + s * 11 + 2, gy(i) + 50]], 5, "#1b1b2a");
};
/** timetable insert 600x700. reveal 0..1 = "THE EDGE" appears */
export const timetable = (reveal = 0) => (p) => {
  p.poly([[20, 20], [580, 20], [580, 680], [20, 680]], "#1f4a3a", 10);
  p.poly([[20, 20], [580, 20], [580, 140], [20, 140]], "#2f8a4a", 0);
  txt(p, "TIMETABLE", 300, 84, 64, "#fbf7ec", 0, BLK);
  txt(p, "STOP", 160, 200, 34, "#b8d8c4", 0, BLK); txt(p, "TIME", 470, 200, 34, "#b8d8c4", 0, BLK);
  p.stroke([[50, 235], [550, 235]], 4, "#b8d8c4");
  p.poly([[50, 270], [550, 270], [550, 380], [50, 380]], reveal > 0 ? "#0f2a20" : "#183a2e", 0);
  if (reveal > 0) { txt(p, "THE EDGE", 230, 326, 62, "#ffe066", 0, BLK); txt(p, "--:--", 480, 326, 44, "#ffe066", 0, BLK); }
  else txt(p, "? ? ?", 230, 326, 54, "#6a9a84", 0, BLK);
  for (const y of [430, 510, 590]) p.stroke([[60, y], [540, y]], 6, "rgba(184,216,196,0.25)");
};
/** a pair of footprints (flat card 200x300), alpha baked */
export const prints = (a = 1, seed = 0) => (p) => {
  const c = `rgba(70,88,140,${0.9 * a})`;
  p.ell(70, 90 + (seed % 2) * 12, 26, 52, c, 0); p.ell(70, 160 + (seed % 2) * 12, 20, 22, c, 0);
  p.ell(140, 150, 26, 52, c, 0); p.ell(140, 220, 20, 22, c, 0);
};
export { txt, shade, INK };
/** frost ring where a hand touches the glass (card 400x400); k 0..1 = spread */
export const frostRing = (k = 1) => (p) => {
  const r = 40 + 150 * k;
  p.ell(200, 200, r, r, `rgba(235,245,255,${0.55 - 0.25 * k})`, 0);
  p.ell(200, 200, r * 0.62, r * 0.62, "rgba(255,255,255,0.35)", 0);
  for (let i = 0; i < 10; i++) { const a = i * 0.63; p.stroke([[200 + Math.cos(a) * r * 0.5, 200 + Math.sin(a) * r * 0.5], [200 + Math.cos(a) * r, 200 + Math.sin(a) * r]], 4, "rgba(255,255,255,0.6)"); }
};
/** frost patch on the glass (card 900x600); k 0..1 = frost grows; n = letters written so far (written from OUTSIDE:
 *  seen from inside, the word YOU reads "U O Y" and appears right-to-left: Y first, then O, then U) */
export const frostName = (k = 1, n = 0) => (p) => {
  const rx = 120 + 320 * k, ry = 80 + 210 * k;
  p.ell(450, 300, rx, ry, "rgba(225,238,255,0.78)", 0);
  p.ell(450, 300, rx * 0.8, ry * 0.8, "rgba(240,248,255,0.55)", 0);
  for (let i = 0; i < 16; i++) { const a = i * 0.4; p.stroke([[450 + Math.cos(a) * rx * 0.7, 300 + Math.sin(a) * ry * 0.7], [450 + Math.cos(a) * rx, 300 + Math.sin(a) * ry]], 5, "rgba(255,255,255,0.7)"); }
  const L = [["Y", 640], ["O", 450], ["U", 260]];
  for (let i = 0; i < Math.min(3, n); i++) txt(p, L[i][0], L[i][1], 330, 230, "#3a5a8a", 0, BLK);
};

/** giant gift tag (card 600x900): manila tag with string hole; "TO: YOU"; n 0..1 reveals the four words underneath */
export const giftTag = (n = 0) => (p) => {
  p.poly([[300, 20], [560, 170], [560, 880], [40, 880], [40, 170]], "#f2deb0", 8);
  p.ell(300, 150, 42, 42, "#c8a870", 6); p.ell(300, 150, 22, 22, "#3a2a20", 0);
  p.stroke([[300, 150], [330, 60], [380, 0]], 10, "#c8282e");
  txt(p, "TO:", 300, 300, 80, "#7a4a2a", 0, BLK);
  txt(p, "YOU", 300, 420, 150, "#b8282a", 0, BLK);
  p.stroke([[90, 500], [510, 500]], 5, "#c8a870");
  const W4 = ["DON'T", "SHAKE IT", "TOO", "HARD"];
  for (let i = 0; i < 4; i++) if (n > i / 4) txt(p, W4[i], 300, 570 + i * 82, 74, "#3a2a20", 0, BLK);
};

/** phone in the hand (from Part 1) */
export const phoneHeld = (glow = 0, buzz = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 70 + 40 * glow, 80 + 40 * glow, `rgba(160,210,255,${0.25 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#bfe0ff", 0);
  p.poly([[hx - 16, hy - 60], [hx + 16, hy - 60], [hx + 16, hy - 40], [hx - 16, hy - 40]], "#3b82f6", 0);
  if (buzz) for (const s of [-1, 1]) { p.stroke([[hx + s * 40, hy - 70], [hx + s * 48, hy - 50]], 5, INK); p.stroke([[hx + s * 46, hy - 30], [hx + s * 54, hy - 10]], 5, INK); }
};
/** big phone card 600x1100; n=1 shows the school message */
export const snowPhone = (n = 0) => (p) => {
  p.poly([[60, 30], [540, 30], [540, 1070], [60, 1070]], "#26232a", 12);
  p.poly([[90, 110], [510, 110], [510, 990], [90, 990]], "#bcd8f4", 0);
  p.poly([[90, 760], [200, 690], [330, 760], [430, 700], [510, 750], [510, 990], [90, 990]], "#f2f7ff", 0);
  txt(p, "7:00", 300, 230, 130, "#1e2a5a", 0, BLK);
  if (n) { p.poly([[112, 340], [488, 340], [488, 620], [112, 620]], "#ffffff", 6); p.poly([[112, 340], [488, 340], [488, 410], [112, 410]], "#3b82f6", 0); txt(p, "SCHOOL", 300, 378, 44, "#ffffff", 0, BLK); txt(p, "SNOW DAY!", 300, 478, 62, "#1e2a5a", 0, BLK); txt(p, "School's closed", 300, 560, 40, "#4a5a8a", 0, BLK); }
  p.ell(300, 1030, 26, 10, "#4a4650", 0);
};
