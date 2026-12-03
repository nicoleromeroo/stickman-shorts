// Zombie ants: cartoon carpenter-ant card ("you" wears a teal hoodie), x-ray scan card, brain-in-the-passenger-seat bubble,
// spore cards, phone feed card, magnifier. Original drawings only (no show/game characters, no logos).
import { INK, txt, shade } from "/engine3d/cast.js";
import { faceFront } from "/engine3d/toonbase.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';
const TAU = Math.PI * 2;
const ellP = (cx, cy, rx, ry, n = 40) => { const o = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; o.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return o; };
const rng = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

export const HOOD = "#2fa39a";
export const ANT = { body: "#7a3e2a", head: "#c27a4c", abd: "#5e2c20", leg: "#4a2418" };

/** ant geometry (facing right, canvas 700 wide, ground at y = 682 + oy) */
const geom = (o, oy = 0) => {
  const ph = (o.phase ?? 0) * TAU, amp = o.amp ?? 0;
  const legs = [];
  for (const far of [1, 0]) for (let i = 0; i < 3; i++) {
    const k = i + 3 * far;
    const ax = [338, 360, 384][i] + (far ? 16 : 0), ay = 588 + oy - (far ? 6 : 0);
    const a = ph + i * 2.09 + (far ? Math.PI : 0);
    const sw = amp * Math.sin(a), lift = 0.6 * amp * Math.max(0, Math.cos(a));
    const up = o.lift ? o.lift[k] : 0;
    const dx = [-118, -4, 104][i] + sw;
    legs.push({ far, a: [ax, ay], knee: [ax + dx * 0.5, 540 + oy - up * 0.6], foot: [ax + dx, 682 + oy - lift - up] });
  }
  return { abd: [215, 575 + oy, 108, 82], pet: [312, 590 + oy, 20, 16], th: [362, 570 + oy, 62, 50], head: [505, 505 + oy, 104, 98], legs, oy };
};

/** the ant card, 700x700. o: {dir, expr, look, blink, phase, amp, hood, spore, drill, stalk, clamp, strings, lift[6], bar, tint} */
export const ant = (o = {}) => (p) => {
  const g = p.g, dir = o.dir ?? 1;
  g.save(); if (dir < 0) { g.translate(700, 0); g.scale(-1, 1); }
  const G = geom(o), C = { ...ANT, ...(o.col || {}) };
  const leg = (L) => p.line([L.a, L.knee, L.foot], L.far ? shade(C.leg, 0.75) : C.leg, 13);
  // puppet strings + control bar (behind the body)
  if (o.strings) {
    const ba = o.bar ?? 0, bx = 410, by = 70;
    const barPt = (t) => [bx + Math.cos(ba) * t, by + Math.sin(ba) * t];
    const targets = [G.legs[3].knee, G.legs[4].knee, G.legs[5].knee, [505, 410], [230, 500]];
    const anchors = [-150, -60, 40, 110, -190];
    g.globalAlpha = o.strings;
    targets.forEach((t, i) => p.stroke([barPt(anchors[i]), t], 4, "#3a2a40"));
    p.band([barPt(-210), barPt(170)], "#cfe06a", 30, 6, "round");
    for (const t of [-160, -70, 30, 120]) p.ell(...barPt(t), 10, 8, "#a8bf44", 0);
    p.band([barPt(-20).map((v, j) => v + (j ? -70 : 0)), barPt(-20).map((v, j) => v + (j ? 30 : 0))], "#cfe06a", 22, 6, "round");
    g.globalAlpha = 1;
  }
  G.legs.filter((L) => L.far).forEach(leg);
  // far antenna
  const wig = 6 * Math.sin((o.phase ?? 0) * TAU * 2);
  p.line([[482, 418], [492, 324 + wig], [572, 286 + wig]], shade(C.leg, 0.8), 9); p.ell(574, 284 + wig, 12, 12, shade(C.leg, 0.8), 6);
  // abdomen with stripes
  const [ax, ay, arx, ary] = G.abd;
  p.ell(ax, ay, arx, ary, C.abd, 11);
  for (const k of [-0.35, 0.05, 0.45]) p.arc(ax + k * arx * 1.6 - 10, ay, 0.35 * arx, ary * 0.92, 300, 420, 5, shade(C.abd, 0.7));
  p.ell(ax - 40, ay - 40, 26, 12, "rgba(255,255,255,0.18)", 0);
  p.ell(...G.pet, C.body, 8);
  // thorax (+ hoodie)
  if (o.hood) {
    p.ell(442, 468, 58, 62, shade(o.hood, 0.85), 10); // hood behind the head
    p.ell(...G.th, o.hood, 10);
    p.stroke([[392, 548], [396, 590]], 4, "#fbf7ec"); p.stroke([[408, 545], [414, 585]], 4, "#fbf7ec");
  } else p.ell(...G.th, C.body, 10);
  // head + face
  const [hx, hy, hrx, hry] = G.head;
  p.ell(hx, hy, hrx, hry, C.head, 12);
  p.ell(hx - 40, hy - 50, 24, 12, "rgba(255,255,255,0.2)", 0);
  faceFront(p, hx - 4, hy - 8, 190, o.expr ?? "neutral", 1, o.look ?? 0, o.blink ?? 0, false, C.head, null);
  // mandibles
  const cl = o.clamp ? 1 : 0;
  p.poly([[584, 570], [640, 572 + 14 * cl], [662, 598 + 8 * cl], [632, 590 + 8 * cl], [592, 590]], "#3a1c14", 6);
  p.poly([[580, 588], [628, 612 - 8 * cl], [646, 640 - 22 * cl], [622, 630 - 16 * cl], [578, 604]], "#3a1c14", 6);
  // near antenna
  p.line([[520, 416], [552, 326 - wig], [636, 300 - wig]], C.leg, 9); p.ell(638, 298 - wig, 13, 13, C.leg, 6);
  G.legs.filter((L) => !L.far).forEach(leg);
  // spore stuck on the back + drill swirl
  if (o.spore) {
    p.ell(372, 516, 30, 30, "rgba(217,242,106,0.35)", 0);
    p.ell(372, 518, 15, 15, "#d9f26a", 5);
    if (o.drill) { for (let i = 0; i < 3; i++) { const a0 = o.drill * 900 + i * 120; p.arc(372, 518, 36 + i * 8, 26 + i * 6, a0, a0 + 70, 5, i % 2 ? "#fbf7ec" : "#d9f26a"); } }
  }
  // stalk out of the back of the head
  if (o.stalk > 0) {
    const s = o.stalk, pts = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([470 - 18 * Math.sin(t * 2.2), 430 - 360 * s * t]); }
    p.line(pts, "#eadbab", 16 + 8 * (1 - s));
    if (s > 0.5) { const k = (s - 0.5) * 2, [tx, ty] = pts[8]; p.ell(tx, ty, 26 * k + 4, 32 * k + 4, "#f6ebc4", 7); p.ell(tx - 8, ty - 10, 7 * k, 7 * k, "rgba(255,255,255,0.6)", 0); }
  }
  g.restore();
};

/** small glowing spore, 120x120 */
export const spore = () => (p) => { p.ell(60, 60, 50, 50, "rgba(217,242,106,0.35)", 0); p.ell(60, 60, 26, 26, "#d9f26a", 6); p.ell(52, 52, 7, 7, "rgba(255,255,255,0.8)", 0); };

/** hyphae: a wavy glowing thread along a polyline with side branches */
const hypha = (p, pts, seed, k = 1) => {
  const R = rng(seed), out = [];
  for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; for (let j = 0; j < 6; j++) { const t = j / 6; out.push([a[0] + (b[0] - a[0]) * t + (R() - 0.5) * 10, a[1] + (b[1] - a[1]) * t + (R() - 0.5) * 10]); } }
  out.push(pts[pts.length - 1]);
  const n = Math.max(2, Math.round(out.length * Math.min(1, k)));
  const seg = out.slice(0, n);
  p.stroke(seg, 16, "rgba(217,242,106,0.3)"); p.stroke(seg, 5, "#d9f26a");
  for (let i = 2; i < n; i += 3) { const [x, y] = seg[i], a = R() * TAU; p.stroke([[x, y], [x + 18 * Math.cos(a), y + 18 * Math.sin(a)]], 3, "#d9f26a"); }
};
/** x-ray scan card, 700x800: o = {legs, jaws, muscles, brain} each 0..1 */
export const xray = (o = {}) => (p) => {
  const g = p.g;
  p.poly([[10, 10], [690, 10], [690, 790], [10, 790]], "#0d2238", 10);
  for (let x = 60; x < 690; x += 60) p.stroke([[x, 14], [x, 786]], 2, "#173658");
  for (let y = 60; y < 790; y += 60) p.stroke([[14, y], [686, y]], 2, "#173658");
  txt(p, "SCAN", 90, 52, 34, "#7fc8ff", 0, BLK);
  const G = geom({}, 40), BL = "#9fdcff", FILL = "#1d4a72";
  const shape = (pts) => { p.path(pts, true); g.fillStyle = FILL; g.fill(); p.stroke([...pts, pts[0]], 6, BL); };
  for (const L of G.legs) p.stroke([L.a, L.knee, L.foot], 12, L.far ? "#4f86b0" : BL);
  shape(ellP(G.abd[0], G.abd[1], G.abd[2], G.abd[3])); shape(ellP(...G.pet)); shape(ellP(...G.th)); shape(ellP(...G.head));
  p.stroke([[520, 456], [552, 366], [636, 340]], 7, BL); p.stroke([[482, 458], [492, 364], [572, 326]], 7, "#4f86b0");
  p.poly([[584, 610], [640, 612], [662, 638], [632, 630], [592, 630]], FILL, 0); p.stroke([[584, 610], [640, 612], [662, 638], [632, 630], [592, 630], [584, 610]], 5, BL);
  p.poly([[580, 628], [628, 652], [646, 680], [622, 670], [578, 644]], FILL, 0); p.stroke([[580, 628], [628, 652], [646, 680], [622, 670], [578, 644], [580, 628]], 5, BL);
  // brain
  const bx = 498, by = 518;
  p.ell(bx, by, 48, 36, "#ff9ac0", 6);
  p.arc(bx - 14, by - 4, 14, 12, 180, 360, 4, "#c25a84"); p.arc(bx + 14, by + 4, 14, 12, 0, 180, 4, "#c25a84"); p.arc(bx + 4, by - 14, 12, 8, 200, 340, 4, "#c25a84");
  if (o.brain > 0) { g.globalAlpha = Math.min(1, o.brain); p.ell(bx, by, 66, 54, null, 0); p.stroke(ellP(bx, by, 66 + 6 * Math.sin(o.brain * 9), 54, 48).concat([[bx + 66, by]]), 9, "#7cf08a"); g.globalAlpha = 1; }
  // fungus threads
  if (o.legs > 0) G.legs.forEach((L, i) => hypha(p, [L.a, L.knee, L.foot], 11 + i, o.legs));
  if (o.jaws > 0) { hypha(p, [[560, 590], [600, 606], [648, 630]], 31, o.jaws); hypha(p, [[548, 600], [590, 622], [636, 664]], 32, o.jaws); hypha(p, [[570, 560], [585, 590], [560, 620]], 33, o.jaws); hypha(p, [[440, 580], [470, 600], [520, 610]], 34, o.jaws); }
  if (o.muscles > 0) {
    const R = rng(77), k = o.muscles;
    for (let i = 0; i < 9; i++) { const a = R() * TAU, b = a + 1.6 + R() * 1.5; hypha(p, [[G.abd[0] + 0.8 * G.abd[2] * Math.cos(a), G.abd[1] + 0.8 * G.abd[3] * Math.sin(a)], [G.abd[0] + (R() - 0.5) * 60, G.abd[1] + (R() - 0.5) * 50], [G.abd[0] + 0.8 * G.abd[2] * Math.cos(b), G.abd[1] + 0.8 * G.abd[3] * Math.sin(b)]], 40 + i, k); }
    for (let i = 0; i < 5; i++) { const a = R() * TAU; hypha(p, [[G.th[0] + 0.8 * G.th[2] * Math.cos(a), G.th[1] + 0.8 * G.th[3] * Math.sin(a)], [G.th[0] + (R() - 0.5) * 30, G.th[1] + (R() - 0.5) * 30], [G.th[0] - 0.7 * G.th[2] * Math.cos(a), G.th[1] - 0.7 * G.th[3] * Math.sin(a)]], 60 + i, k); }
  }
};

/** comic bubble: your brain in the passenger seat while fungus threads steer. 800x800, tail at the bottom centre. */
export const brainSeat = (wheel = 0, expr = "dazed", look = -0.75) => (p) => {
  const cx = 400, cy = 375, r = 335;
  p.poly([[340, 690], [460, 690], [400, 790]], "#fff6ea", 10);
  p.ell(cx, cy, r, r, "#fff6ea", 12);
  p.clip(ellP(cx, cy, r - 6, r - 6, 64), () => {
    p.poly([[0, 0], [800, 0], [800, 345], [0, 345]], "#3a2a40", 0); // car roof / frame
    p.poly([[90, 70], [710, 70], [690, 300], [110, 300]], "#9fd8f4", 9); // windshield: the forest outside
    for (const [x, y, s] of [[170, 270, 70], [330, 285, 80], [500, 270, 75], [650, 285, 60], [250, 240, 40], [580, 230, 45]]) p.ell(x, y, s, s * 0.6, "#5fae4a", 0);
    p.poly([[90, 70], [710, 70], [690, 300], [110, 300]], null, 9);
    p.poly([[0, 345], [800, 345], [800, 800], [0, 800]], "#e9b48a", 0); // inside your head
    p.poly([[0, 300], [800, 300], [800, 360], [0, 360]], "#5a3a4a", 8); // dashboard
    // passenger seat + brain
    p.poly([[420, 380], [650, 370], [670, 700], [410, 720]], "#e2453c", 10);
    p.poly([[400, 610], [680, 600], [700, 730], [390, 750]], shade("#e2453c", 0.8), 8);
    p.ell(535, 505, 112, 92, "#ff9ac0", 11);
    for (const [x, y, a] of [[485, 448, 0], [555, 432, 0.4], [608, 475, 1.2]]) p.arc(x, y, 26, 16, 200 + a * 20, 330 + a * 20, 6, "#c25a84");
    faceFront(p, 528, 520, 165, expr, -1, look, 0, false, "#ff9ac0", null);
    p.band([[430, 585], [640, 560]], "#3a3f48", 20, 5);
    // steering wheel, turned by fungus threads
    const wx = 230, wy = 520, a = wheel;
    p.ell(wx, wy, 112, 112, null, 30); p.ell(wx, wy, 112, 112, null, 0);
    p.g.save(); p.arc(wx, wy, 112, 112, 0, 360, 22, "#2a2632"); p.g.restore();
    for (const k of [0, 2.1, 4.2]) p.band([[wx, wy], [wx + 100 * Math.cos(a + k), wy + 100 * Math.sin(a + k)]], "#2a2632", 16, 0);
    p.ell(wx, wy, 26, 26, "#4a4652", 6);
    p.band([[wx, wy + 30], [wx - 20, 800]], "#2a2632", 26, 0);
    // threads gripping the rim
    for (const [sx, sy, k] of [[-20, 650, a + 2.6], [-20, 420, a + 3.6], [60, 800, a + 1.6]]) {
      const ex = wx + 112 * Math.cos(k), ey = wy + 112 * Math.sin(k);
      const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([sx + (ex - sx) * t + 14 * Math.sin(t * 9 + k), sy + (ey - sy) * t + 10 * Math.cos(t * 7)]); }
      p.line(pts, "#d9f26a", 12);
      for (let j = 0; j < 4; j++) { const b = k + j * 0.25 - 0.4; p.line([[ex, ey], [ex + 22 * Math.cos(b), ey + 22 * Math.sin(b)]], "#d9f26a", 7); }
    }
  });
  p.ell(cx, cy, r, r, null, 12);
};

/** phone screen feed of zombie clips, 400x700 (generic tiles, no show names) */
export const feed = (scroll = 0) => (p) => {
  p.poly([[20, 10], [380, 10], [380, 690], [20, 690]], "#1d1a22", 10);
  p.clip([[40, 40], [360, 40], [360, 660], [40, 660]], () => {
    const cols = ["#3f6b3a", "#5a3a4a", "#2f4a6a", "#4a5a2a"];
    for (let i = -1; i < 4; i++) {
      const y = 40 + i * 210 - (scroll % 1) * 210;
      p.poly([[40, y], [360, y], [360, y + 200], [40, y + 200]], cols[(i + 4 + Math.floor(scroll)) % 4], 0);
      // a cartoon "zombie hand" icon out of the ground
      p.poly([[150, y + 170], [150, y + 100], [165, y + 70], [180, y + 100], [195, y + 62], [208, y + 98], [222, y + 70], [234, y + 104], [246, y + 90], [244, y + 170]], "#9be36a", 6);
      p.poly([[110, y + 170], [290, y + 170], [290, y + 190], [110, y + 190]], "#6a4a32", 0);
      txt(p, "♥", 320, y + 40, 40, "#ff6a8a", 0, BLK);
    }
  });
};

export const phoneHeld = () => (p, hx, hy) => {
  p.poly([[hx - 26, hy - 70], [hx + 26, hy - 70], [hx + 26, hy + 20], [hx - 26, hy + 20]], "#2e2b2a", 5);
  p.poly([[hx - 19, hy - 62], [hx + 19, hy - 62], [hx + 19, hy + 9], [hx - 19, hy + 9]], "#9be36a", 0);
};
export const magnifier = () => (p, hx, hy) => {
  p.band([[hx, hy + 10], [hx + 6, hy - 50]], "#8a5a34", 16, 5, "round");
  p.ell(hx + 12, hy - 100, 46, 46, "rgba(190,230,255,0.85)", 9);
  p.ell(hx, hy - 116, 12, 8, "rgba(255,255,255,0.9)", 0);
};
export const qmark = (col = "#ffe066") => (p) => { txt(p, "?", 130, 190, 300, col, 0, BLK); };
/** "YOU" tag with a down arrow, 300x260 */
export const youTag = () => (p) => {
  p.poly([[40, 30], [260, 30], [260, 150], [40, 150]], "#ffe066", 9);
  p.poly([[110, 150], [190, 150], [150, 230]], "#ffe066", 9);
  p.poly([[114, 140], [186, 140], [150, 205]], "#ffe066", 0);
  txt(p, "YOU", 150, 94, 92, "#241726", 0, BLK);
};
/** swirl around the spore landing, 400x400 */
export const swirl = (t) => (p) => { for (let i = 0; i < 4; i++) { const a0 = t * 720 + i * 90; p.arc(200, 200, 90 + i * 22, 70 + i * 18, a0, a0 + 80, 10, i % 2 ? "#fbf7ec" : "#d9f26a"); } };

// ---------- people ----------
const C = (jacket, pants, hair, skin, extra = {}) => ({ jacket, pants, boots: "#4a3426", buttons: shade(jacket, 0.7), hat: "hair", hair, skin, build: "adult", ...extra });
export const YOU_NOW = C(HOOD, "#2f3a52", "#1c1410", "#a0683e", { boots: "#f4f1ea" });
export const SCIENTIST = C("#f4f1ea", "#3a4258", "#6a3a1a", "#e0a878", { buttons: "#9aa4b8" });
export { txt, shade, INK };
