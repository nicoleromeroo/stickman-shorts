// Blink world: your bedroom at night (origin: bed, window with stars, lamp, wall clock with moving hands),
// an "eye stage" studio at x=EX (curved backdrop, spotlights), your brain's control room at x=BX (wrinkly pink walls,
// console, big screen showing your room, a VISION lever).
export const EX = 3000, BX = 6000;
export default function buildWorld(api) {
  const { THREE, P, scene, toon, unlit, add, tbox, cyl, sph } = api;
  const flat = (m) => { m.castShadow = false; return m; };
  const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); add(m, parent); m.castShadow = false; return m; };

  // ---------- painters ----------
  const wallpaper = P.ctex("bwall", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#5a6aa8"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#6676b6"; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 30, H);
    g.fillStyle = "rgba(255,240,200,0.35)"; for (let i = 0; i < 6; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  });
  const night = P.ctex("nightwin", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#1a2550"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#fff6c8"; for (let i = 0; i < 40; i++) { g.fillRect(r() * W, r() * H * 0.7, 3, 3); }
    g.beginPath(); g.arc(190, 60, 26, 0, 7); g.fill(); g.fillStyle = "#1a2550"; g.beginPath(); g.arc(178, 52, 24, 0, 7); g.fill();
    g.fillStyle = "#0e1430"; for (let x = 0; x < W; x += 40) { const h = 40 + r() * 60; g.fillRect(x, H - h, 36, h); }
    g.fillStyle = "#ffd87a"; for (let i = 0; i < 14; i++) g.fillRect(r() * W, H - r() * 50, 5, 6);
  }, { repeat: false });
  const blanket = P.ctex("blanket", 256, 256, (g, r, W, H) => {
    g.fillStyle = "#e8a33a"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#d88a2a"; for (let y = 0; y < H; y += 64) g.fillRect(0, y, W, 24);
    g.fillStyle = "#f4f1ea"; for (let x = 0; x < W; x += 64) g.fillRect(x + 28, 0, 6, H);
  });
  const poster = (key, bg, fg) => P.ctex("post" + key, 256, 340, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, 256, 340);
    g.fillStyle = fg; g.beginPath(); g.moveTo(30, 300); g.lineTo(128, 80); g.lineTo(226, 300); g.fill();
    g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(190, 70, 30, 0, 7); g.fill();
    g.strokeStyle = "#14101a"; g.lineWidth = 10; g.strokeRect(5, 5, 246, 330);
  }, { repeat: false });
  const clockFace = P.ctex("clockface", 256, 256, (g) => {
    g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
    g.strokeStyle = "#14101a"; g.lineWidth = 12; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); g.stroke(); }
  }, { repeat: false });
  const brainWall = P.ctex("brainw", 512, 512, (g, r, W, H) => {
    g.fillStyle = "#f2a0b8"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#d87898"; g.lineWidth = 9; g.lineCap = "round";
    for (let k = 0; k < 40; k++) { let x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 5; i++) { x += (r() - 0.5) * 80; y += (r() - 0.5) * 80; g.quadraticCurveTo(x + 20, y - 20, x, y); } g.stroke(); }
  });
  const roomView = P.ctex("roomview", 512, 288, (g) => { // what you see: your room, on the brain's big screen
    g.fillStyle = "#5a6aa8"; g.fillRect(0, 0, 512, 288);
    g.fillStyle = "#1a2550"; g.fillRect(40, 40, 130, 110); g.fillStyle = "#fff6c8"; g.fillRect(70, 60, 4, 4); g.fillRect(120, 80, 4, 4); g.fillRect(150, 55, 4, 4);
    g.fillStyle = "#e8a33a"; g.fillRect(0, 200, 512, 88); g.fillStyle = "#f4f1ea"; g.fillRect(260, 180, 140, 30);
    g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(420, 80, 40, 0, 7); g.fill(); g.strokeStyle = "#14101a"; g.lineWidth = 6; g.stroke();
    g.beginPath(); g.moveTo(420, 80); g.lineTo(420, 52); g.moveTo(420, 80); g.lineTo(440, 90); g.stroke();
    g.fillStyle = "#2e2b2a"; g.fillRect(220, 120, 60, 100); g.fillStyle = "#bfe8ff"; g.fillRect(228, 128, 44, 80);
    g.strokeStyle = "#14101a"; g.lineWidth = 14; g.strokeRect(7, 7, 498, 274);
  }, { repeat: false });
  const offView = P.ctex("offview", 512, 288, (g) => {
    g.fillStyle = "#0b0a12"; g.fillRect(0, 0, 512, 288);
    g.fillStyle = "#3a3850"; g.font = "bold 90px Arial Black, Impact, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("OFF", 256, 150);
    g.strokeStyle = "#14101a"; g.lineWidth = 14; g.strokeRect(7, 7, 498, 274);
  }, { repeat: false });

  // ================= BEDROOM (origin) =================
  const bedG = new THREE.Group(); scene.add(bedG);
  const clockH = {};
  {
    flat(tbox(7, 0.2, 7, toon("bfloor", { map: P.parquet() }), [3, 3], bedG)).position.set(0, -0.1, -0.5);
    const wallM = toon("bwallM", { map: wallpaper });
    tbox(7, 3.2, 0.2, wallM, [2, 2], bedG).position.set(0, 1.6, -3);
    tbox(0.2, 3.2, 7, wallM, [2, 2], bedG).position.set(-3, 1.6, -0.5);
    tbox(0.2, 3.2, 7, wallM, [2, 2], bedG).position.set(3, 1.6, -0.5);
    tbox(7, 3.2, 0.2, wallM, [2, 2], bedG).position.set(0, 1.6, 3.2);
    flat(tbox(7, 0.2, 7, toon("bceil", { color: "#e8e4f4" }), [4, 4], bedG)).position.set(0, 3.3, -0.5);
    // window with the night outside
    const win = plane(1.3, 1.1, unlit("nightM", { map: night }), bedG); win.position.set(-1.45, 1.85, -2.89);
    const fr = toon("winF", { color: "#f4f1ea" });
    for (const [w, h, x, y] of [[1.5, 0.1, 0, 0.6], [1.5, 0.1, 0, -0.6], [0.1, 1.3, -0.7, 0], [0.1, 1.3, 0.7, 0], [0.06, 1.2, 0, 0]]) tbox(w, h, 0.08, fr, [1, 1], bedG).position.set(-1.45 + x, 1.85 + y, -2.86);
    // bed against the back wall
    const wd = toon("bedwood", { map: P.wood("bed", "#9a6a3e") });
    tbox(2.2, 0.32, 1.9, wd, [1, 1], bedG).position.set(0.2, 0.16, -2.0);
    tbox(2.1, 0.2, 1.8, toon("blanketM", { map: blanket }), [1, 1], bedG).position.set(0.2, 0.42, -2.0);
    tbox(2.2, 1.0, 0.1, wd, [1, 1], bedG).position.set(0.2, 0.6, -2.93);
    tbox(0.7, 0.16, 0.4, toon("pillow", { color: "#f4f1ea" }), [1, 1], bedG).position.set(-0.3, 0.6, -2.6);
    tbox(0.7, 0.16, 0.4, toon("pillow", { color: "#f4f1ea" }), [1, 1], bedG).position.set(0.7, 0.6, -2.6);
    // nightstand + lamp
    tbox(0.5, 0.55, 0.45, wd, [1, 1], bedG).position.set(1.65, 0.275, -2.55);
    const lb = cyl(0.08, 0.1, 0.04, toon("lampb", { color: "#3a3d48" }), 12, bedG); lb.position.set(1.65, 0.57, -2.55);
    const ls = cyl(0.015, 0.015, 0.3, toon("lampb", { color: "#3a3d48" }), 6, bedG); ls.position.set(1.65, 0.72, -2.55);
    const shade_ = cyl(0.12, 0.18, 0.2, unlit("lampShade", { color: "#ffe2a0" }), 16, bedG); shade_.position.set(1.65, 0.92, -2.55); shade_.castShadow = false;
    // posters
    const p1 = plane(0.6, 0.8, toon("post1", { map: poster(1, "#3fb8a8", "#f08a2c") }), bedG); p1.position.set(1.0, 1.9, -2.89);
    const p2 = plane(0.6, 0.8, toon("post2", { map: poster(2, "#e86aa0", "#5a3a9a") }), bedG); p2.position.set(-2.89, 1.7, -1.2); p2.rotation.y = Math.PI / 2;
    // wall clock above the bed
    const cg = new THREE.Group(); cg.position.set(0.25, 2.35, -2.86); bedG.add(cg);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), toon("clockF", { map: clockFace })); add(face, cg); face.castShadow = false;
    const handM = toon("hand", { color: "#14101a" }), secM = toon("hsec", { color: "#d6342c" });
    const mk = (len, w, m) => { const g = new THREE.Group(); g.position.z = 0.01; cg.add(g); const b = tbox(w, len, 0.01, m, [1, 1], g); b.position.y = len / 2; b.castShadow = false; return g; };
    clockH.h = mk(0.13, 0.03, handM); clockH.m = mk(0.2, 0.022, handM); clockH.s = mk(0.22, 0.01, secM);
    // rug
    flat(tbox(2.0, 0.02, 1.3, toon("rug", { map: P.carpet() }), [1, 1], bedG)).position.set(0.2, 0.01, -0.4);
    // beanbag for the friend
    const bb = sph(0.45, toon("bean", { color: "#3fb8a8" }), bedG); bb.position.set(0.75, 0.22, -0.45); bb.scale.set(1, 0.55, 1);
  }

  // ================= EYE STAGE (x = EX) =================
  const eyeG = new THREE.Group(); eyeG.position.set(EX, 0, 0); scene.add(eyeG);
  {
    flat(tbox(14, 0.2, 14, toon("stageF", { color: "#e8d0a0", map: P.gravel() }), [3, 3], eyeG)).position.set(0, -0.1, 0);
    const back = toon("cyc", { color: "#ffb870" });
    tbox(14, 8, 0.2, back, [4, 4], eyeG).position.set(0, 4, -4);
    for (const s of [-1, 1]) tbox(0.2, 8, 10, back, [4, 4], eyeG).position.set(s * 5, 4, 0);
    // big sun disc on the backdrop (a desert stage)
    const sun = new THREE.Mesh(new THREE.CircleGeometry(1.1, 40), unlit("stSun", { color: "#fff2a0" })); add(sun, eyeG); sun.position.set(1.6, 4.2, -3.88); sun.castShadow = false;
    // cacti
    const cg = toon("cactus", { color: "#5fa84a" });
    for (const [x, z, h] of [[-2.6, -3.0, 1.8], [2.8, -2.6, 1.4], [-3.6, -1.5, 1.1]]) {
      const c = cyl(0.16, 0.18, h, cg, 10, eyeG); c.position.set(x, h / 2, z);
      const a = cyl(0.09, 0.09, 0.5, cg, 8, eyeG); a.position.set(x + 0.28, h * 0.6, z); const a2 = cyl(0.09, 0.09, 0.35, cg, 8, eyeG); a2.position.set(x + 0.2, h * 0.45, z); a2.rotation.z = Math.PI / 2;
    }
    // dunes
    const dm = toon("dune", { color: "#e8c088" });
    for (const [x, z, r] of [[-3, -3.6, 1.6], [3.4, -3.4, 1.4], [0.5, -3.9, 1.2]]) { const d = sph(r, dm, eyeG); d.position.set(x, -r * 0.55, z); d.scale.set(1.6, 1, 0.7); }
  }

  // ================= BRAIN CONTROL ROOM (x = BX) =================
  const brG = new THREE.Group(); brG.position.set(BX, 0, 0); scene.add(brG);
  const lever = new THREE.Group(); let scrOn, scrOff;
  const lamps = [];
  {
    flat(tbox(8, 0.2, 8, toon("brF", { color: "#c86a8a" }), [3, 3], brG)).position.set(0, -0.1, 0);
    const wm = toon("brW", { map: brainWall });
    tbox(8, 4, 0.2, wm, [3, 3], brG).position.set(0, 2, -3);
    for (const s of [-1, 1]) tbox(0.2, 4, 8, wm, [3, 3], brG).position.set(s * 3.5, 2, 0);
    tbox(8, 4, 0.2, wm, [3, 3], brG).position.set(0, 2, 4);
    flat(tbox(8, 0.2, 8, toon("brC", { color: "#e890aa" }), [3, 3], brG)).position.set(0, 4.1, 0);
    // big screen on the back wall
    tbox(2.9, 1.75, 0.12, toon("scrFrame", { color: "#2a2c33" }), [1, 1], brG).position.set(0, 2.2, -2.88);
    scrOn = plane(2.7, 1.52, unlit("scrOn", { map: roomView }), brG); scrOn.position.set(0, 2.2, -2.81);
    scrOff = plane(2.7, 1.52, unlit("scrOff", { map: offView }), brG); scrOff.position.set(0, 2.2, -2.805); scrOff.visible = false;
    // console desk
    const cm = toon("cons", { color: "#4a5a8a" }), ct = toon("consT", { color: "#3a4670" });
    tbox(2.6, 0.9, 0.8, cm, [1, 1], brG).position.set(0, 0.45, -1.6);
    const top = tbox(2.6, 0.08, 0.9, ct, [1, 1], brG); top.position.set(0, 0.94, -1.55); top.rotation.x = 0.25;
    const bcol = ["#ff5a5a", "#ffd84a", "#5ad0ff", "#7fe07f"];
    for (let i = 0; i < 10; i++) { const b = cyl(0.04, 0.04, 0.03, unlit("btn" + (i % 4), { color: bcol[i % 4] }), 10, brG); b.position.set(-1.1 + (i % 5) * 0.16, 0.99, -1.6 + Math.floor(i / 5) * 0.14 - 0.05); b.rotation.x = 0.25; lamps.push(b); }
    // the VISION lever on the right of the console
    const base = tbox(0.36, 0.12, 0.3, toon("lvB", { color: "#2a2c33" }), [1, 1], brG); base.position.set(0.85, 1.0, -1.55);
    lever.position.set(0.85, 1.05, -1.55); brG.add(lever);
    const stick = cyl(0.03, 0.03, 0.5, toon("lvS", { color: "#c8ccd4" }), 8, lever); stick.position.y = 0.25;
    const knob = sph(0.08, toon("lvK", { color: "#d6342c" }), lever); knob.position.y = 0.52;
    const sign = plane(0.7, 0.18, unlit("visionSign", { map: P.signTex("vision", "VISION", "#14101a", "#ffe066", 512, 128, "bold 76px Arial Black, Impact, sans-serif") }), brG);
    sign.position.set(0.85, 1.95, -1.92); sign.rotation.x = 0;
    tbox(0.8, 0.25, 0.04, toon("signB", { color: "#14101a" }), [1, 1], brG).position.set(0.85, 1.95, -1.95);
    for (const s of [-1, 1]) { const pl = cyl(0.015, 0.015, 1.0, toon("lvS", { color: "#c8ccd4" }), 6, brG); pl.position.set(0.85 + s * 0.3, 1.35, -1.95); }
    // pipes on the walls
    const pm = toon("pipe", { color: "#7a8aa8" });
    for (const y of [3.3, 3.55]) { const p = cyl(0.06, 0.06, 7, pm, 8, brG); p.rotation.z = Math.PI / 2; p.position.set(0, y, -2.85); }
  }

  return {
    update(st, f, shot) {
      bedG.visible = shot.set === "bed"; eyeG.visible = shot.set === "eye"; brG.visible = shot.set === "brain";
      // clock: real time, or spinning fast in the "900 an hour" shot
      const secs = st.clockSec;
      clockH.s.rotation.z = -(secs % 60) / 60 * Math.PI * 2;
      clockH.m.rotation.z = -((secs / 60) % 60) / 60 * Math.PI * 2 - 1.2;
      clockH.h.rotation.z = -((secs / 3600) % 12) / 12 * Math.PI * 2 - 0.4;
      lever.rotation.x = st.lever * 1.1 - 0.55;
      scrOn.visible = !st.off; scrOff.visible = st.off;
      lamps.forEach((l, i) => { l.visible = ((Math.floor(f / 6) + i * 3) % 7) !== 0; });
    },
  };
}
