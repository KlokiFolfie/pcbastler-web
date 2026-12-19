// PC Bastler hero scene: wireframe 3D models drawn on a 2D canvas. No dependencies.
// <canvas class="scene" data-models="featured|floater,floater,..."> inside a .hero.
// Optional .hero-stage element marks where the big draggable model sits.
(() => {
  const canvas = document.querySelector('canvas.scene');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const stage = hero.querySelector('.hero-stage');
  const text = hero.querySelector('.stage-text');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Colours come from the brand tokens (the hero is an .on-dark band, so --color-ink is the light ink)
  const css = getComputedStyle(hero);
  const ACCENT = css.getPropertyValue('--color-accent').trim(), INK = css.getPropertyValue('--color-ink').trim();
  const toggle = hero.querySelector('.motion-toggle');

  // ---------- geometry helpers (all models ~1 unit tall/wide, centered) ----------
  const M = () => ({ v: [], e: [] });
  const add = (m, pts, closed) => {
    const s = m.v.length;
    pts.forEach((p) => m.v.push(p));
    for (let i = 0; i < pts.length - 1; i++) m.e.push([s + i, s + i + 1]);
    if (closed) m.e.push([s + pts.length - 1, s]);
    return m;
  };
  const line = (m, a, b) => add(m, [a, b]);
  // circle points; plane: 'z' faces viewer (XY), 'y' horizontal (XZ), 'x' side (YZ)
  const circ = (r, n, plane = 'z', c = [0, 0, 0], a0 = 0, a1 = Math.PI * 2) => {
    const pts = [];
    const full = a1 - a0 >= Math.PI * 2 - 1e-6;
    const k = full ? n : n + 1;
    for (let i = 0; i < k; i++) {
      const a = a0 + ((a1 - a0) * i) / n, x = Math.cos(a) * r, y = Math.sin(a) * r;
      pts.push(plane === 'z' ? [c[0] + x, c[1] + y, c[2]] : plane === 'y' ? [c[0] + x, c[1], c[2] + y] : [c[0], c[1] + y, c[2] + x]);
    }
    return pts;
  };
  const ring = (m, r, n, plane, c) => add(m, circ(r, n, plane, c), true);
  const arc = (m, r, n, plane, c, a0, a1) => add(m, circ(r, n, plane, c, a0, a1), false);
  const box = (m, w, h, d, c = [0, 0, 0]) => {
    const [x, y, z] = c, s = m.v.length;
    for (const dx of [-w / 2, w / 2]) for (const dy of [-h / 2, h / 2]) for (const dz of [-d / 2, d / 2]) m.v.push([x + dx, y + dy, z + dz]);
    [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => m.e.push([s + a, s + b]));
    return m;
  };
  const rect = (m, w, h, c, plane = 'z') => {
    const [x, y, z] = c;
    const p = plane === 'z' ? [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => [x + a / 2, y + b / 2, z])
      : [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => [x + a / 2, y, z + b / 2]);
    return add(m, p, true);
  };
  const cyl = (m, r, h, n, axis = 'y', c = [0, 0, 0], struts = 4) => {
    const off = (t) => axis === 'y' ? [c[0], c[1] + t, c[2]] : axis === 'z' ? [c[0], c[1], c[2] + t] : [c[0] + t, c[1], c[2]];
    const plane = axis === 'y' ? 'y' : axis === 'z' ? 'z' : 'x';
    const a = circ(r, n, plane, off(-h / 2)), b = circ(r, n, plane, off(h / 2));
    add(m, a, true); add(m, b, true);
    for (let i = 0; i < n; i += Math.max(1, Math.floor(n / struts))) line(m, a[i], b[i]);
    return m;
  };
  const fanBlades = (m, r, c, plane = 'z', blades = 7) => {
    ring(m, r, 28, plane, c); ring(m, r * 0.28, 12, plane, c);
    for (let i = 0; i < blades; i++) {
      const a = (i / blades) * Math.PI * 2;
      const pts = [0.28, 0.55, 0.92].map((t, j) => {
        const aa = a + j * 0.38, x = Math.cos(aa) * r * t, y = Math.sin(aa) * r * t;
        return plane === 'z' ? [c[0] + x, c[1] + y, c[2]] : [c[0], c[1] + y, c[2] + x];
      });
      add(m, pts);
    }
    return m;
  };

  // ---------- models ----------
  const MODELS = {
    pc() { const m = M(); box(m, 0.5, 1, 1); fanBlades(m, 0.16, [0, 0.22, 0.5]); fanBlades(m, 0.16, [0, -0.17, 0.5]); rect(m, 0.36, 0.86, [0.25, 0, 0], 'z'); box(m, 0.04, 0.1, 0.55, [-0.1, -0.05, -0.1]); return m; },
    fan() { const m = M(); box(m, 1, 1, 0.18); fanBlades(m, 0.44, [0, 0, 0.09], 'z', 9); ring(m, 0.44, 28, 'z', [0, 0, -0.09]); return m; },
    chip() { const m = M(); box(m, 1, 0.08, 1); box(m, 0.55, 0.06, 0.55, [0, 0.07, 0]); for (let i = -4; i <= 4; i++) { const t = i * 0.1; line(m, [t, -0.04, 0.5], [t, -0.04, 0.62]); line(m, [t, -0.04, -0.5], [t, -0.04, -0.62]); line(m, [0.5, -0.04, t], [0.62, -0.04, t]); line(m, [-0.5, -0.04, t], [-0.62, -0.04, t]); } return m; },
    ram() { const m = M(); box(m, 1.3, 0.32, 0.03); for (let i = 0; i < 4; i++) box(m, 0.22, 0.14, 0.05, [-0.45 + i * 0.3, 0.02, 0]); for (let i = 0; i < 14; i++) line(m, [-0.6 + i * 0.09, -0.16, 0.016], [-0.6 + i * 0.09, -0.12, 0.016]); return m; },
    router() { const m = M(); box(m, 1, 0.18, 0.7); [-0.35, 0, 0.35].forEach((x) => { line(m, [x, 0.09, -0.3], [x, 0.7, -0.38]); ring(m, 0.025, 6, 'y', [x, 0.7, -0.38]); }); for (let i = 0; i < 5; i++) ring(m, 0.018, 6, 'z', [-0.32 + i * 0.12, 0, 0.35]); arc(m, 0.25, 10, 'z', [0, 0.85, -0.38], 0.7, 2.44); arc(m, 0.4, 12, 'z', [0, 0.85, -0.38], 0.8, 2.34); return m; },
    switch() { const m = M(); box(m, 1.4, 0.16, 0.6); for (let i = 0; i < 8; i++) { rect(m, 0.1, 0.07, [-0.55 + i * 0.13, 0.02, 0.3]); rect(m, 0.1, 0.07, [-0.55 + i * 0.13, -0.05, 0.3]); } return m; },
    wifi() { const m = M(); [0.18, 0.36, 0.54].forEach((r) => arc(m, r, 14, 'z', [0, -0.3, 0], Math.PI / 4, (Math.PI * 3) / 4)); ring(m, 0.04, 8, 'z', [0, -0.3, 0]); return m; },
    house() { const m = M(); box(m, 1, 0.6, 0.9, [0, -0.2, 0]); const r = [[-0.5, 0.1, -0.45], [0.5, 0.1, -0.45], [0.5, 0.1, 0.45], [-0.5, 0.1, 0.45]]; line(m, [-0.5, 0.5, 0], [0.5, 0.5, 0]); r.forEach((p) => line(m, p, [p[0], 0.5, 0])); rect(m, 0.2, 0.34, [0.15, -0.33, 0.45]); rect(m, 0.18, 0.16, [-0.25, -0.15, 0.45]); return m; },
    bulb() { const m = M(); ring(m, 0.38, 20, 'z', [0, 0.15, 0]); ring(m, 0.38, 20, 'x', [0, 0.15, 0]); ring(m, 0.38, 20, 'y', [0, 0.15, 0]); cyl(m, 0.14, 0.3, 10, 'y', [0, -0.35, 0], 5); add(m, [[-0.08, 0.05, 0], [-0.04, 0.2, 0], [0, 0.08, 0], [0.04, 0.2, 0], [0.08, 0.05, 0]]); return m; },
    thermostat() { const m = M(); cyl(m, 0.5, 0.12, 30, 'z', [0, 0, 0], 6); ring(m, 0.36, 24, 'z', [0, 0, 0.07]); for (let i = 0; i < 24; i++) { const a = -Math.PI * 1.25 + (i / 23) * Math.PI * 1.5; line(m, [Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.07], [Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.07]); } return m; },
    screwdriver() { const m = M(); cyl(m, 0.1, 0.5, 10, 'x', [-0.35, 0, 0], 5); line(m, [-0.1, 0, 0], [0.55, 0, 0]); add(m, [[0.55, 0.03, 0], [0.65, 0, 0], [0.55, -0.03, 0]]); return m; },
    phone() { const m = M(); box(m, 0.52, 1, 0.06); rect(m, 0.44, 0.84, [0, 0, 0.031]); ring(m, 0.04, 8, 'z', [0, -0.45, 0.031]); add(m, [[-0.15, 0.3, 0.032], [0.05, 0.05, 0.032], [-0.05, -0.05, 0.032], [0.15, -0.3, 0.032]]); return m; },
    printer() { const m = M(); box(m, 1, 1.1, 1); line(m, [-0.5, 0.25, 0], [0.5, 0.25, 0]); box(m, 0.14, 0.14, 0.14, [0.1, 0.25, 0]); line(m, [0.1, 0.18, 0], [0.1, 0.1, 0]); rect(m, 0.8, 0.8, [0, -0.4, 0], 'y'); for (let i = 0; i < 6; i++) rect(m, 0.26, 0.26, [0.1, -0.39 + i * 0.07, 0], 'y'); return m; },
    cube() { const m = M(); for (let i = 0; i < 9; i++) rect(m, 0.8, 0.8, [0, -0.4 + i * 0.1, 0], 'y'); line(m, [-0.4, -0.4, -0.4], [-0.4, 0.4, -0.4]); line(m, [0.4, -0.4, 0.4], [0.4, 0.4, 0.4]); return m; },
    gear() { const m = M(); const p = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 0.42 : 0.5; p.push([Math.cos(a) * r, Math.sin(a) * r, 0]); } add(m, p, true); ring(m, 0.15, 12, 'z'); return m; },
  };

  // ---------- scene setup ----------
  const [feat, rest] = (canvas.dataset.models || '').split('|');
  const floaterNames = (rest ?? feat ?? '').split(',').filter((n) => MODELS[n]);
  const featured = rest !== undefined && stage && MODELS[feat] ? feat : null;
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, dpr = 1, objs = [], big = null;

  function makeObj(name, opts = {}) {
    const m = MODELS[name]();
    return { m, x: rnd(0, 1), y: rnd(0, 1), z: rnd(0.35, 1), size: rnd(46, 110),
      rx: rnd(0, 6), ry: rnd(0, 6), rz: rnd(-0.4, 0.4),
      vx: rnd(-0.005, 0.005), vy: rnd(-0.003, 0.003), sx: rnd(-0.12, 0.12), sy: rnd(0.08, 0.2) * (Math.random() < 0.5 ? -1 : 1),
      yellow: Math.random() < 0.15, ...opts };
  }
  function build() {
    const n = W < 700 ? 3 : 6; // quiet: a few objects, never a swarm
    objs = [];
    for (let i = 0; i < n && floaterNames.length; i++) objs.push(makeObj(floaterNames[i % floaterNames.length]));
    if (featured) big = makeObj(featured, { yellow: true, rx: -0.35, ry: 0.6, rz: 0, sx: 0, sy: 0.35, vx: 0, vy: 0, z: 1 });
  }
  function resize() {
    const r = hero.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!objs.length) build();
    if (still) draw(0);
  }

  // pointer tilt + drag-to-spin on the stage
  let tx = 0, ty = 0, gx = 0, gy = 0, drag = null, spinVX = 0, spinVY = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.6; ty = ((e.clientY - r.top) / r.height - 0.5) * 0.4;
    if (drag && big) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      big.ry += dx * 0.01; big.rx += dy * 0.01; spinVX = dy * 0.01; spinVY = dx * 0.01;
      drag.x = e.clientX; drag.y = e.clientY;
    }
  });
  if (stage) {
    stage.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; stage.setPointerCapture(e.pointerId); stage.classList.add('grabbing'); });
    const up = () => { drag = null; stage.classList.remove('grabbing'); };
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  }

  // ---------- render ----------
  function project(o, cx, cy, scale, extraX, extraY) {
    const ax = o.rx + extraY, ay = o.ry + extraX, az = o.rz;
    const [sx, cxr, sy, cyr, sz, czr] = [Math.sin(ax), Math.cos(ax), Math.sin(ay), Math.cos(ay), Math.sin(az), Math.cos(az)];
    return o.m.v.map(([x, y, z]) => {
      let y1 = y * cxr - z * sx, z1 = y * sx + z * cxr;          // X
      let x2 = x * cyr + z1 * sy, z2 = -x * sy + z1 * cyr;        // Y
      let x3 = x2 * czr - y1 * sz, y3 = x2 * sz + y1 * czr;       // Z
      const p = 3.2 / (3.2 - z2);
      return [cx + x3 * scale * p, cy - y3 * scale * p, z2];
    });
  }
  function drawObj(o, cx, cy, scale, alpha, lw) {
    const pts = project(o, cx, cy, scale, gx, gy);
    ctx.lineWidth = lw;
    ctx.strokeStyle = o.yellow ? ACCENT : INK; ctx.globalAlpha = alpha;
    ctx.beginPath();
    for (const [a, b] of o.m.e) { ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[b][0], pts[b][1]); }
    ctx.stroke();
  }
  let last = 0;
  function draw(t) {
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    gx += (tx - gx) * 0.05; gy += (ty - gy) * 0.05;
    ctx.clearRect(0, 0, W, H);
    // the big model's circle: floaters fade out before they reach it, so two wireframes never cross
    // and the text column the same way (on narrow screens the CSS mask cannot reach it, the text sits above the model)
    const hr = hero.getBoundingClientRect();
    let bc = null, tb = null;
    if (big && stage) { const sr = stage.getBoundingClientRect(); if (sr.width > 0) bc = [sr.left - hr.left + sr.width / 2, sr.top - hr.top + sr.height / 2, Math.min(sr.width, sr.height) * 0.62]; }
    if (text) { const r = text.getBoundingClientRect(); tb = [r.left - hr.left, r.top - hr.top, r.right - hr.left, r.bottom - hr.top]; }
    for (const o of objs.sort((a, b) => a.z - b.z)) {
      if (!still) {
        o.x += o.vx * dt; o.y += o.vy * dt; o.rx += o.sx * dt; o.ry += o.sy * dt;
        if (o.x < -0.1) o.x = 1.1; if (o.x > 1.1) o.x = -0.1; if (o.y < -0.15) o.y = 1.15; if (o.y > 1.15) o.y = -0.15;
      }
      const par = 40 * o.z, ox = o.x * W - gx * par, oy = o.y * H - gy * par;
      const reach = o.size * o.z * 0.6, clear = (d) => Math.min(1, Math.max(0, (d - reach) / 60));
      const fade = (bc ? clear(Math.hypot(ox - bc[0], oy - bc[1]) - bc[2]) : 1)
        * (tb ? clear(Math.hypot(Math.max(tb[0] - ox, 0, ox - tb[2]), Math.max(tb[1] - oy, 0, oy - tb[3]))) : 1);
      if (fade > 0) drawObj(o, ox, oy, o.size * o.z, (0.06 + o.z * 0.14) * fade, 1);
    }
    if (big && stage) {
      const hr = hero.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      if (sr.width > 0) {
        if (!drag && !still) { big.ry += (0.2 + spinVY * 20) * dt; big.rx += spinVX * 20 * dt; spinVX *= 0.95; spinVY *= 0.95; big.rx += (-0.35 - big.rx) * 0.01; }
        drawObj(big, sr.left - hr.left + sr.width / 2, sr.top - hr.top + sr.height / 2, Math.min(sr.width, sr.height) * 0.42, 0.95, 1.6);
    ctx.globalAlpha = 1;
      }
    }
    if (!still && running) raf = requestAnimationFrame(draw);
  }

  // run only when visible
  let raf = 0, running = false;
  let paused = false;
  const start = () => { if (still || paused || running) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  resize();
  hero.classList.add('scene-on');
  if (toggle) {
    const [pauseLabel, playLabel] = (toggle.dataset.labels || '').split('|');
    if (still) toggle.disabled = true;
    toggle.addEventListener('click', () => {
      paused = !paused; toggle.setAttribute('aria-pressed', String(paused)); toggle.setAttribute('aria-label', paused ? playLabel : pauseLabel);
      paused ? stop() : start();
    });
  }
  if (still) draw(0); else start();
})();
