// Meat shower props: Mrs Crouch, farmers, doctor, scientist, meat chunks, vultures (own design), stirring paddle, jar labels.
import { INK, txt, shade } from "/engine3d/cast.js";
export * from "/engine3d/cast.js";
export const CROUCH = { jacket: "#6a5aa0", dress: "#6a5aa0", pants: "#6a5aa0", boots: "#3a2a1e", buttons: "#f4f1ea", hat: "bonnet", bonnet: "#f2ead6", skin: "#ffe2c2" };
export const FARMER = (v) => ({ jacket: ["#4f7aa8", "#8a5a3a"][v % 2], pants: ["#5a4a3a", "#3b3f52"][v % 2], boots: "#4a3426", buttons: "#2b2b2b", hat: v ? "hair" : "cap", cap: "#c9b48a", hair: "#3a2a1e", moustache: v ? "#3a2a1e" : "#7a5a3a", skin: ["#f5c9a0", "#ffe2c2"][v % 2] });
export const DOCTOR = { jacket: "#2a2a30", pants: "#1f1f24", boots: "#1f1a1a", buttons: "#d9d9d9", hat: "tophat", moustache: "#9a9a9a", build: "stout", skin: "#f5c9a0" };
export const SCIENTIST = { jacket: "#f2f0ea", pants: "#3a3f52", boots: "#2a1d16", buttons: "#9a9a9a", hat: "hair", hair: "#9a9a9a", moustache: "#9a9a9a", skin: "#ffe2c2" };
const MEAT = ["#c8505a", "#b8434e", "#d0606a"];
export const chunk = (seed) => (p) => { const c = MEAT[seed % 3]; const j = (k) => ((Math.sin(seed * 9.1 + k * 3.7) + 1) * 8);
  p.poly([[20 + j(1), 30], [60, 10 + j(2)], [92 - j(3), 34], [86, 80 - j(4)], [44, 92], [12, 70 - j(5)]], c, 6); p.stroke([[30, 50], [55, 40], [75, 56]], 6, "#f3c6be"); };
export const chunkHeld = (p, hx, hy) => { p.poly([[hx - 36, hy - 70], [hx + 20, hy - 84], [hx + 44, hy - 40], [hx + 20, hy - 6], [hx - 30, hy - 14]], "#c8505a", 6); p.stroke([[hx - 20, hy - 50], [hx + 10, hy - 56], [hx + 26, hy - 36]], 6, "#f3c6be"); };
export const paddle = (p, hx, hy) => { p.stroke([[hx, hy + 10], [hx - 20, hy + 260]], 12, "#8a5a34"); p.ell(hx - 22, hy + 280, 22, 40, "#8a5a34", 5); };
/** vulture on a 600x500 card. o: {phase, sick 0/1, blink} */
export const vulture = (o = {}) => (p) => {
  const ph = (o.phase ?? 0) * Math.PI * 2, fl = Math.sin(ph) * 60;
  p.poly([[300, 230], [40, 180 - fl], [10, 230 - fl], [70, 250 - fl * 0.6], [120, 270 - fl * 0.4], [300, 280]], "#2e2a2c", 7);
  p.poly([[300, 230], [560, 180 - fl], [590, 230 - fl], [530, 250 - fl * 0.6], [480, 270 - fl * 0.4], [300, 280]], "#2e2a2c", 7);
  for (let i = 0; i < 4; i++) { p.stroke([[60 + i * 30, 200 - fl * (1 - i * 0.2)], [70 + i * 30, 240 - fl * (1 - i * 0.2)]], 5, "#4a4446"); p.stroke([[540 - i * 30, 200 - fl * (1 - i * 0.2)], [530 - i * 30, 240 - fl * (1 - i * 0.2)]], 5, "#4a4446"); }
  p.ell(300, 270, 80, 100, "#3a3436", 7); p.ell(300, 190, 50, 18, "#f2ead6", 5);
  const sick = o.sick;
  p.ell(300, 140, 46, 42, sick ? "#b8c870" : "#d06a5a", 7);
  p.poly([[285, 160], [315, 160], [310, 205], [300, 215], [290, 205]], "#f0e6c8", 5);
  if (sick) { p.stroke([[270, 122], [286, 134]], 6); p.stroke([[286, 122], [270, 134]], 6); p.stroke([[314, 122], [330, 134]], 6); p.stroke([[330, 122], [314, 134]], 6);
    for (let i = 0; i < 5; i++) { const y = 230 + i * 50, x = 300 + Math.sin(i * 1.7 + ph) * 16; p.ell(x, y, 22 - i * 2, 18 - i * 2, ["#c8505a", "#b8c870", "#d0606a"][i % 3], 4); } }
  else if ((o.blink ?? 0) >= 0.5) { p.stroke([[268, 130], [288, 130]], 6); p.stroke([[312, 130], [332, 130]], 6); }
  else { p.ell(280, 128, 11, 11, "#fffaf0", 4); p.ell(320, 128, 11, 11, "#fffaf0", 4); p.ell(282, 129, 5, 5, INK, 0); p.ell(322, 129, 5, 5, INK, 0); }
};
export const label = (s) => (p) => { p.poly([[10, 10], [290, 10], [290, 90], [10, 90]], "#f6efdc", 6); txt(p, s, 150, 52, s.length > 7 ? 38 : 46, "#3a2a1e"); };
