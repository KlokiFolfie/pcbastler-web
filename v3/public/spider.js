// Easter egg for /dusk only: a spider that crawls over the page. Canvas on top, clicks pass through.
// Walks in arcs with stop-and-go, legs step in alternating groups of four, the abdomen lags behind (follow-through),
// it freezes when the cursor gets close, pulls back a little (anticipation) and then runs off.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:650';
  document.body.append(cv);
  const g = cv.getContext('2d');
  let W = 0, H = 0;
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  fit();

  const S = 1.15; // size; a real house spider is about this big on a laptop screen
  const L1 = 17 * S, L2 = 19 * S; // femur, tibia
  // per leg: hip angle on the body, rest angle and reach of the foot (front legs reach forward, back legs back)
  const LEGS = [[0.55, 0.55, 30], [1.1, 1.15, 31], [1.9, 1.95, 30], [2.4, 2.55, 33]];
  const sp = { x: -60, y: H * (0.3 + Math.random() * 0.4), a: 0, v: 0, vt: 70, turn: 0, turnT: 0, ab: 0, mode: 'walk', t: 1.5 };
  const legs = [];
  for (const s of [1, -1]) LEGS.forEach(([hip, rest, reach], i) => legs.push({ s, hip, rest, reach, group: (i + (s > 0 ? 0 : 1)) % 2, fx: 0, fy: 0, from: null, p: 0 }));
  const rot = (a, x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const restOf = (l, lead) => {
    const [x, y] = rot(sp.a, Math.cos(l.rest) * l.reach * S + lead, l.s * Math.sin(l.rest) * l.reach * S);
    return [sp.x + x, sp.y + y];
  };
  for (const l of legs) [l.fx, l.fy] = restOf(l, 0);

  let mx = -1e4, my = -1e4;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('resize', () => { fit(); if (still) draw(); });

  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2); // slow in, slow out
  const rnd = (a, b) => a + Math.random() * (b - a);

  function think(dt) {
    sp.t -= dt;
    const near = Math.hypot(mx - sp.x, my - sp.y) < 130;
    if (near && (sp.mode === 'walk' || sp.mode === 'pause')) { sp.mode = 'freeze'; sp.t = 0.3; sp.vt = 0; }
    else if (sp.t <= 0) {
      if (sp.mode === 'freeze') { sp.mode = 'wind'; sp.t = 0.14; sp.vt = -40; sp.a = Math.atan2(sp.y - my, sp.x - mx) + rnd(-0.4, 0.4); }
      else if (sp.mode === 'wind') { sp.mode = 'dash'; sp.t = rnd(0.5, 0.8); sp.vt = 340; }
      else if (sp.mode === 'walk' && Math.random() < 0.55) { sp.mode = 'pause'; sp.t = rnd(0.4, 1.8); sp.vt = 0; }
      else { sp.mode = 'walk'; sp.t = rnd(1, 3.5); sp.vt = rnd(55, 120); }
    }
    // heading wanders in smooth arcs; near an edge it curves back towards the middle
    sp.turnT -= dt;
    if (sp.turnT <= 0) { sp.turnT = rnd(0.4, 1.2); sp.turn = rnd(-1.6, 1.6); }
    const m = 50, out = sp.x < m || sp.x > W - m || sp.y < m || sp.y > H - m;
    let want = sp.turn;
    if (out) {
      let d = Math.atan2(H / 2 - sp.y, W / 2 - sp.x) - sp.a;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      want = Math.max(-4, Math.min(4, d * 5));
    }
    if (sp.mode !== 'freeze' && sp.mode !== 'wind') sp.a += want * dt * Math.min(1, Math.abs(sp.v) / 60 + 0.2);
    sp.v += (sp.vt - sp.v) * Math.min(1, dt * (sp.mode === 'dash' ? 10 : 5));
    sp.x += Math.cos(sp.a) * sp.v * dt;
    sp.y += Math.sin(sp.a) * sp.v * dt;
    // abdomen trails the turn and settles (spring)
    let d = sp.a - sp.ab; d = Math.atan2(Math.sin(d), Math.cos(d));
    sp.ab += d * Math.min(1, dt * 7);
  }

  function step(dt) {
    const speed = Math.abs(sp.v), lead = Math.sign(sp.v) * Math.min(14, speed * 0.09) * S;
    const dur = Math.max(0.07, 0.16 - speed / 3000);
    const busy = [0, 0];
    for (const l of legs) if (l.from) busy[l.group]++;
    for (const l of legs) {
      const [rx, ry] = restOf(l, lead), gap = Math.hypot(rx - l.fx, ry - l.fy);
      if (l.from) {
        l.p = Math.min(1, l.p + dt / dur);
        const e = ease(l.p), lift = Math.sin(Math.PI * l.p) * 4 * S; // lifted foot swings a bit outward
        const [ox, oy] = rot(sp.a, 0, l.s * lift);
        l.fx = l.from[0] + (rx - l.from[0]) * e + ox;
        l.fy = l.from[1] + (ry - l.from[1]) * e + oy;
        if (l.p >= 1) l.from = null;
      } else if (gap > 22 * S || (gap > (speed > 5 ? 11 : 6) * S && !busy[1 - l.group])) { // an overstretched leg steps anyway
        l.from = [l.fx, l.fy]; l.p = 0; busy[l.group]++;
      }
    }
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    const speed = Math.abs(sp.v), str = Math.min(0.1, speed / 3400); // stretch when it runs
    const ink = '#1c1a22';
    // shadow first, slightly offset: it sits on the page, not painted on it
    g.fillStyle = 'rgba(15,20,40,0.12)';
    const [sx, sy] = rot(sp.a, -7 * S, 0);
    g.beginPath(); g.ellipse(sp.x + sx + 3, sp.y + sy + 5, 22 * S, 13 * S, sp.a, 0, 7); g.fill();
    g.strokeStyle = ink; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const l of legs) {
      const [hx, hy] = rot(sp.a, Math.cos(l.hip) * 5 * S, l.s * Math.sin(l.hip) * 5 * S);
      const ax = sp.x + hx, ay = sp.y + hy, dx = l.fx - ax, dy = l.fy - ay, dd = Math.hypot(dx, dy) || 1;
      // two-bone IK with the knee raised: seen from above it sits a little past the hip-foot line, away from the body
      const c = Math.max(-1, Math.min(1, (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd)));
      const along = L1 * c, up = L1 * Math.sqrt(1 - c * c) * 0.35;
      const mx0 = ax + dx / dd * along, my0 = ay + dy / dd * along;
      const ka = [mx0 - dy / dd * up, my0 + dx / dd * up], kb = [mx0 + dy / dd * up, my0 - dx / dd * up];
      const far = ([x, y]) => Math.hypot(x - sp.x, y - sp.y);
      const [kx, ky] = far(ka) > far(kb) ? ka : kb;
      g.lineWidth = 2.4 * S; g.beginPath(); g.moveTo(ax, ay); g.lineTo(kx, ky); g.stroke();
      g.lineWidth = 1.5 * S; g.beginPath(); g.moveTo(kx, ky); g.lineTo(l.fx, l.fy); g.stroke();
    }
    const body = (x, y, a, rx, ry, light) => {
      g.save(); g.translate(x, y); g.rotate(a); g.scale(1 + str, 1 - str);
      const gr = g.createRadialGradient(-rx * 0.2, -ry * 0.35, 1, 0, 0, rx);
      gr.addColorStop(0, light); gr.addColorStop(1, ink);
      g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.fill(); g.restore();
    };
    const [bx, by] = rot(sp.ab, -13 * S, 0);
    body(sp.x + bx, sp.y + by, sp.ab, 10.5 * S, 8 * S, '#4a4452');
    body(sp.x, sp.y, sp.a, 6.5 * S, 5.5 * S, '#55505e');
    const [ex, ey] = rot(sp.a, 5 * S, 0);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    for (const s of [-1, 1]) { const [px, py] = rot(sp.a, 0, s * 1.6 * S); g.beginPath(); g.arc(sp.x + ex + px, sp.y + ey + py, 0.9 * S, 0, 7); g.fill(); }
  }

  if (still) { // reduced motion: it just sits in the corner
    sp.x = W - 90; sp.y = H - 90; sp.a = sp.ab = -2.4;
    for (const l of legs) [l.fx, l.fy] = restOf(l, 0);
    draw();
    return;
  }
  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    think(dt); step(dt); draw();
    requestAnimationFrame(frame);
  });
})();
