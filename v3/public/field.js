// ASCII scene (Cobalt): one themed picture per service, drawn as text characters and swapped as the typed panel moves on.
// Shapes are painted onto a small offscreen canvas (one pixel per 8 x 16 text cell); each pixel's coverage picks a character.
// html.is-paused freezes the frame; reduced motion draws still frames. The panel announces the service with a 'svc' event.
(() => {
  // shortcut: hidden on phones by CSS, so it stays off if a phone is turned to landscape after load
  const cv = document.querySelector('canvas.field'); if (!cv || !cv.offsetParent) return;
  const ctx = cv.getContext('2d'), css = getComputedStyle(cv);
  const W = 8, H = 16, RAMP = ' .:-=+*#', tint = [1, 2, 3, 4].map((n) => css.getPropertyValue('--color-glyph-' + n).trim());
  const off = document.createElement('canvas'), o = off.getContext('2d', { willReadFrequently: true });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, cols = 0, rows = 0, cx = 0, cy = 0, R = 0, t0 = performance.now(), frozen = 0, last = 0;
  let cur = 0, prev = -1, mixAt = 0;
  const MIX = 700, TAU = Math.PI * 2, LW = 0.09, panel = document.querySelector('.hero--term .term');

  function size() {
    const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    w = r.width; h = r.height; cols = Math.ceil(w / W); rows = Math.ceil(h / H);
    cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    off.width = cols; off.height = rows;
    // hang the picture above the service panel and let the panel cover only its lower part: the whole drawing stays inside the canvas
    const p = panel && panel.getBoundingClientRect(), top = p ? p.top - r.top : h * 0.5;
    R = Math.max(70, Math.min(top * 0.74, w * 0.36, h * 0.4)); cy = 6 + R * 1.1;
    if (w < 700 && p) { R = Math.max(70, Math.min(w * 0.3, top * 0.3)); cy = top - R * 0.35; }
    cx = p ? p.left - r.left + p.width / 2 : w * 0.7; cx = w < 700 ? w - R * 1.1 - 8 : Math.max(R * 1.1 + 8, Math.min(w - R * 1.1 - 8, cx));
  }
  const circle = (x, y, r, fill) => { o.beginPath(); o.arc(x, y, r, 0, TAU); fill ? o.fill() : o.stroke(); };
  const line = (x1, y1, x2, y2) => { o.beginPath(); o.moveTo(x1, y1); o.lineTo(x2, y2); o.stroke(); };
  const box = (x, y, bw, bh, r) => { o.beginPath(); o.roundRect(x, y, bw, bh, r); o.stroke(); };
  const arcs = (x, y, rs, a0, a1, t, speed) => rs.forEach((r, k) => { o.globalAlpha = 0.45 + 0.55 * Math.max(0, Math.sin(t * speed - k * 0.8)); o.beginPath(); o.arc(x, y, r, a0, a1); o.stroke(); });

  // every scene is drawn with white strokes into the same frame: centre (cx, cy), size R
  const SCENES = [
    // PC na mieru: a case with a fan, seven blades inside a ring
    (t, cx, cy, R) => {
      box(cx - R * 1.02, cy - R * 1.02, R * 2.04, R * 2.04, R * 0.3);
      circle(cx, cy, R * 0.86);
      for (let i = 0; i < 7; i++) { o.save(); o.translate(cx, cy); o.rotate(t * 1.1 + (i * TAU) / 7); o.translate(R * 0.44, 0); o.rotate(0.38); o.beginPath(); o.ellipse(0, 0, R * 0.36, R * 0.13, 0, 0, TAU); o.fill(); o.restore(); }
      circle(cx, cy, R * 0.17, true);
    },
    // Siete a Wi-Fi: a router with antennas and signal arcs on top, devices beside it and more below the panel, all linked to it
    (t, cx, cy, R) => {
      const u = R / 200, rx = cx, ry = cy - R * 0.1, d = [[-0.9, 0.05], [0.9, 0.05], [-0.62, 0.85], [0.62, 0.85]];
      box(rx - R * 0.42, ry, R * 0.84, R * 0.3, 8); line(rx - R * 0.26, ry, rx - R * 0.34, ry - R * 0.2); line(rx + R * 0.26, ry, rx + R * 0.34, ry - R * 0.2);
      arcs(rx, ry - R * 0.04, [R * 0.4, R * 0.7, R * 1.0], -Math.PI * 0.8, -Math.PI * 0.2, t, 2.2); o.globalAlpha = 1;
      d.forEach(([dx, dy], i) => { const x = cx + dx * R, y = cy + dy * R; o.globalAlpha = 0.5; line(rx, ry + R * 0.3, x, y); o.globalAlpha = 1; box(x - R * 0.13, y - R * 0.09, R * 0.26, R * 0.18, 5); const p = (t * 0.4 + i / 4) % 1; o.globalAlpha = Math.sin(p * Math.PI); circle(rx + (x - rx) * p, ry + R * 0.3 + (y - ry - R * 0.3) * p, 8 * u, true); o.globalAlpha = 1; });
    },
    // IT sluzby: a cloud on top, three servers below, data climbing between them
    (t, cx, cy, R) => {
      const u = R / 200;
      o.globalAlpha = 0.6; [[-0.42, -0.62, 0.26], [0, -0.74, 0.32], [0.44, -0.6, 0.24]].forEach(([dx, dy, r]) => circle(cx + dx * R, cy + dy * R, r * R, true)); o.fillRect(cx - R * 0.66, cy - R * 0.62, R * 1.32, R * 0.2); o.globalAlpha = 1;
      for (let i = 0; i < 3; i++) { const y = cy - R * 0.1 + i * R * 0.34; box(cx - R * 0.8, y, R * 1.6, R * 0.26, 8); o.globalAlpha = Math.sin(t * 3 + i * 2) > 0 ? 1 : 0.25; circle(cx - R * 0.62, y + R * 0.13, 7 * u, true); circle(cx - R * 0.48, y + R * 0.13, 7 * u, true); o.globalAlpha = 1; }
      for (let k = 0; k < 4; k++) { const p = (t * 0.3 + k / 4) % 1; o.globalAlpha = Math.sin(p * Math.PI); circle(cx + (k - 1.5) * R * 0.22, cy - R * 0.14 - p * R * 0.24, 7 * u, true); } o.globalAlpha = 1;
    },
    // Chytra domacnost: a house with lit windows and a signal above the roof
    (t, cx, cy, R) => {
      o.beginPath(); o.moveTo(cx - R * 0.95, cy - R * 0.1); o.lineTo(cx, cy - R * 0.75); o.lineTo(cx + R * 0.95, cy - R * 0.1); o.stroke();
      box(cx - R * 0.78, cy - R * 0.1, R * 1.56, R * 1.1, 6); box(cx + R * 0.42, cy - R * 0.62, R * 0.18, R * 0.36, 4); box(cx - R * 0.13, cy + R * 0.6, R * 0.26, R * 0.4, 4);
      o.globalAlpha = 0.35 + 0.65 * (Math.sin(t * 1.6) > 0 ? 1 : 0.2); o.fillRect(cx - R * 0.58, cy + R * 0.08, R * 0.3, R * 0.26); o.fillRect(cx + R * 0.28, cy + R * 0.08, R * 0.3, R * 0.26);
      arcs(cx, cy - R * 0.78, [R * 0.2, R * 0.38, R * 0.56], -Math.PI * 0.85, -Math.PI * 0.15, t, 2.4); o.globalAlpha = 1;
    },
    // 3D tlac: a printer frame with a spool, a nozzle sweeping and an object growing layer by layer
    (t, cx, cy, R) => {
      const u = R / 200;
      line(cx - R * 0.9, cy - R * 0.95, cx - R * 0.9, cy + R); line(cx + R * 0.9, cy - R * 0.95, cx + R * 0.9, cy + R); line(cx - R * 0.9, cy - R * 0.95, cx + R * 0.9, cy - R * 0.95); line(cx - R * 1.05, cy + R, cx + R * 1.05, cy + R);
      circle(cx + R * 0.5, cy - R * 0.65, R * 0.2); circle(cx + R * 0.5, cy - R * 0.65, R * 0.05, true);
      const p = (t * 0.1) % 1, gy = cy + R * 0.75 - p * R * 1.0, nx = cx + Math.sin(t * 1.7) * R * 0.4;
      line(cx - R * 0.9, gy - 12 * u, cx + R * 0.9, gy - 12 * u); o.beginPath(); o.moveTo(nx - 18 * u, gy - 5 * u); o.lineTo(nx + 18 * u, gy - 5 * u); o.lineTo(nx, gy + 20 * u); o.closePath(); o.fill();
      o.globalAlpha = 0.6; const oh = cy + R * 0.95 - gy - 5 * u; o.fillRect(cx - R * 0.4, cy + R * 0.95 - oh, R * 0.8, oh); o.globalAlpha = 1;
    },
  ];

  function frameScene(t) {
    o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cols, rows);
    o.setTransform(1 / W, 0, 0, 1 / H, 0, 0); o.strokeStyle = o.fillStyle = '#fff'; o.lineCap = o.lineJoin = 'round'; o.lineWidth = Math.max(8, R * LW);
    const m = Math.min(1, (performance.now() - mixAt) / MIX);
    // the outgoing scene fades out while the new one fades in
    const draws = prev >= 0 && m < 1 ? [[prev, 1 - m], [cur, m]] : [[cur, 1]];
    draws.forEach(([i, a]) => { o.save(); o.globalAlpha = a; const g = o.globalAlpha; SCENES[i](t, cx, cy, R); o.restore(); void g; });
  }

  function paint() {
    const px = o.getImageData(0, 0, cols, rows).data;
    ctx.clearRect(0, 0, w, h); ctx.font = `13px ${css.getPropertyValue('--font-outlier') || 'monospace'}`; ctx.textBaseline = 'top';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const v = px[(y * cols + x) * 4 + 3] / 255, i = Math.min(RAMP.length - 1, Math.floor(v * RAMP.length));
      if (!i) continue; ctx.fillStyle = tint[Math.min(3, Math.floor(v * 4))]; ctx.fillText(RAMP[i], x * W, y * H);
    }
  }
  const draw = () => { frameScene((performance.now() - t0) / 1000); paint(); };

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.documentElement.classList.contains('is-paused')) { if (!frozen) frozen = now; return; }
    if (frozen) { t0 += now - frozen; frozen = 0; }
    if (now - last < 80) return; last = now; draw();
  }

  addEventListener('svc', (e) => {
    const i = e.detail; if (i === cur || !SCENES[i]) return;
    prev = cur; cur = i; mixAt = performance.now();
    if (still || frozen) { prev = -1; draw(); } // no motion: swap at once
  });
  size(); frameScene(1.2); paint();
  addEventListener('resize', () => { size(); draw(); });
  if (panel && window.ResizeObserver) new ResizeObserver(() => { size(); draw(); }).observe(panel);
  if (!still) requestAnimationFrame(frame);
})();
