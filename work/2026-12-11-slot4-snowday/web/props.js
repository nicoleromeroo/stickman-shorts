// SNOW DAY props: phone in hand, the big chat phone (own design, no app UI copied), the hero card.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
const BLK = '"Arial Black", Impact, sans-serif';

/** phone held in the hand, screen glowing; buzz = small shake lines */
export const phoneHeld = (glow = 0, buzz = 0) => (p, hx, hy) => {
  if (glow > 0) p.ell(hx, hy - 28, 70 + 40 * glow, 80 + 40 * glow, `rgba(160,210,255,${0.25 + 0.3 * glow})`, 0);
  p.poly([[hx - 28, hy - 78], [hx + 28, hy - 78], [hx + 28, hy + 22], [hx - 28, hy + 22]], "#2e2b2a", 5);
  p.poly([[hx - 20, hy - 68], [hx + 20, hy - 68], [hx + 20, hy + 10], [hx - 20, hy + 10]], "#bfe0ff", 0);
  p.poly([[hx - 16, hy - 60], [hx + 16, hy - 60], [hx + 16, hy - 40], [hx - 16, hy - 40]], "#3b82f6", 0);
  if (buzz) for (const s of [-1, 1]) { p.stroke([[hx + s * 40, hy - 70], [hx + s * 48, hy - 50]], 5, INK); p.stroke([[hx + s * 46, hy - 30], [hx + s * 54, hy - 10]], 5, INK); }
};
/** big phone card 600x1100: a chat with your best friend. status: 0 none, 1 Delivered, 2 Never read */
export const chatPhone = (status = 0) => (p) => {
  p.poly([[60, 30], [540, 30], [540, 1070], [60, 1070]], "#26232a", 12);
  p.poly([[90, 110], [510, 110], [510, 990], [90, 990]], "#10183a", 0);
  p.poly([[90, 110], [510, 110], [510, 220], [90, 220]], "#1e2a5a", 0);
  p.ell(160, 165, 34, 34, "#facc15", 4);
  txt(p, "BEST FRIEND", 330, 168, 44, "#e8ecff", 0, BLK);
  // their old message (grey, left)
  p.poly([[120, 290], [380, 290], [380, 380], [120, 380]], "#3a4266", 0);
  txt(p, "see u tmrw", 250, 336, 36, "#e8ecff", 0, BLK);
  // your new messages (blue, right)
  p.poly([[230, 470], [480, 470], [480, 560], [230, 560]], "#3b82f6", 0);
  txt(p, "SNOW DAY!!", 355, 516, 38, "#ffffff", 0, BLK);
  p.poly([[180, 590], [480, 590], [480, 680], [180, 680]], "#3b82f6", 0);
  txt(p, "u seeing this??", 330, 636, 34, "#ffffff", 0, BLK);
  if (status === 1) txt(p, "Delivered", 410, 720, 34, "#9aa4c8", 0, BLK);
  if (status === 2) { txt(p, "Delivered", 410, 720, 34, "#9aa4c8", 0, BLK); txt(p, "Never read", 395, 775, 40, "#ff6a6a", 0, BLK); }
  p.ell(300, 1030, 26, 10, "#4a4650", 0);
};

// ---------- cast ----------
// You: blue hoodie #3b82f6, dark pants #334155, brown hair, white sneakers (series bible).
export const YOU = { jacket: "#3b82f6", pants: "#334155", boots: "#f4f1ea", buttons: "#2f6ad0", hat: "hair", hair: "#5a3a22", skin: "#e8b48a", build: "adult" };
export { txt, shade, INK };
