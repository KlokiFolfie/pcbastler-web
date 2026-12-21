// 3D printing price estimate. The model is read and measured only in this browser tab: it is never uploaded or stored.
// Numbers come from the section's data-cfg (src/config.mjs → printCalc + the site's print prices).
(() => {
  // ---- reading models: every reader returns a Float32Array of triangles (9 numbers each) and the unit factor to mm ----
  const UNITS = { micron: 0.001, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1000 };

  function readStl(buf) {
    const dv = new DataView(buf);
    const n = buf.byteLength >= 84 ? dv.getUint32(80, true) : 0;
    if (n && 84 + n * 50 === buf.byteLength) {
      const out = new Float32Array(n * 9);
      for (let i = 0; i < n; i++) for (let k = 0; k < 9; k++) out[i * 9 + k] = dv.getFloat32(84 + i * 50 + 12 + k * 4, true);
      return { tris: out, unit: 1 };
    }
    const nums = [...new TextDecoder().decode(buf).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap((m) => [+m[1], +m[2], +m[3]]);
    return { tris: new Float32Array(nums.slice(0, nums.length - (nums.length % 9))), unit: 1 };
  }

  function readObj(text) {
    const v = [], out = [];
    for (const line of text.split('\n')) {
      const p = line.trim().split(/\s+/);
      if (p[0] === 'v') v.push([+p[1], +p[2], +p[3]]);
      else if (p[0] === 'f') {
        const idx = p.slice(1).map((s) => { const i = parseInt(s, 10); return i < 0 ? v.length + i : i - 1; });
        for (let k = 1; k + 1 < idx.length; k++) for (const i of [idx[0], idx[k], idx[k + 1]]) out.push(...(v[i] || [0, 0, 0]));
      }
    }
    return { tris: new Float32Array(out), unit: 1 };
  }

  // 3MF is a zip: walk the central directory, inflate the .model files with the browser's own DecompressionStream
  async function unzip(buf, want) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), files = [];
    let eocd = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('zip');
    // shortcut: no Zip64, fine for 3MF files under 4 GB; upgrade if someone sends a bigger one
    let p = dv.getUint32(eocd + 16, true);
    for (let n = dv.getUint16(eocd + 10, true); n--;) {
      const method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true), nameLen = dv.getUint16(p + 28, true);
      const skip = nameLen + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true), at = dv.getUint32(p + 42, true);
      const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nameLen));
      p += 46 + skip;
      if (!want(name)) continue;
      const start = at + 30 + dv.getUint16(at + 26, true) + dv.getUint16(at + 28, true), raw = u8.subarray(start, start + size);
      const data = method === 0 ? raw : new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      files.push(new TextDecoder().decode(data));
    }
    return files;
  }

  async function read3mf(buf) {
    const docs = await unzip(buf, (n) => /\.model$/i.test(n));
    const out = [];
    let unit = 1;
    // shortcut: sums every mesh once and ignores build transforms and copies; a project with repeated instances counts each part once
    for (const xml of docs) {
      const u = /<(?:\w+:)?model\b[^>]*\bunit="(\w+)"/.exec(xml);
      if (u && UNITS[u[1]]) unit = UNITS[u[1]];
      for (const [mesh] of xml.matchAll(/<(?:\w+:)?mesh\b[\s\S]*?<\/(?:\w+:)?mesh>/g)) {
        const v = [...mesh.matchAll(/<(?:\w+:)?vertex\b([^>]*)>/g)].map(([, a]) => ['x', 'y', 'z'].map((k) => +new RegExp(`\\b${k}="([^"]*)"`).exec(a)[1]));
        for (const [, a] of mesh.matchAll(/<(?:\w+:)?triangle\b([^>]*)>/g))
          for (const k of ['v1', 'v2', 'v3']) out.push(...(v[+new RegExp(`\\b${k}="(\\d+)"`).exec(a)[1]] || [0, 0, 0]));
      }
    }
    return { tris: new Float32Array(out), unit };
  }

  async function readModel(name, buf) {
    const ext = name.toLowerCase().split('.').pop();
    if (ext === 'stl') return readStl(buf);
    if (ext === 'obj') return readObj(new TextDecoder().decode(buf));
    if (ext === '3mf') return read3mf(buf);
    throw new Error(ext === 'step' || ext === 'stp' ? 'step' : 'format');
  }

  // volume from signed tetrahedra (divergence theorem), surface area and bounding box, all in model units
  function measure(t) {
    let vol = 0, area = 0;
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < t.length; i += 9) {
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = t.subarray(i, i + 9);
      vol += ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx);
      const ux = bx - ax, uy = by - ay, uz = bz - az, wx = cx - ax, wy = cy - ay, wz = cz - az;
      area += Math.hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2;
      for (let k = 0; k < 9; k++) { const a = k % 3; if (t[i + k] < lo[a]) lo[a] = t[i + k]; if (t[i + k] > hi[a]) hi[a] = t[i + k]; }
    }
    return { vol: Math.abs(vol) / 6, area, size: hi.map((h, a) => h - lo[a]), lo, hi };
  }

  // one piece: walls at full density, the inside at the usual infill; machine time from grams per hour; quality and colour count multiply price and time
  function estimate(m, f, o, c, p) {
    const mm3 = m.vol * f ** 3, shell = Math.min(mm3, m.area * f * f * c.wall);
    const grams = ((shell + (mm3 - shell) * c.infill) / 1000) * c.materials[o.material];
    const col = c.colors[o.color || 0], q = c.quality[o.quality], hours = (grams / c.gramsPerHour) * q * col.time;
    const off = c.discounts.reduce((d, [from, x]) => (o.qty >= from ? x : d), 0);
    // colour: purge waste is billed on top of the part's weight, the slicing work once per order
    const total = Math.max(p.min, (grams * col.waste * p.perGram[o.material] * q + hours * p.perHour) * o.qty * (1 - off) + p.setup + p.colorSetup[o.color || 0]);
    return { grams, hours: hours * o.qty, off, low: Math.max(p.min, total * (1 - c.spread)), high: total * (1 + c.spread) };
  }

  globalThis.PrintCalc = { readStl, readObj, measure, estimate };
  if (typeof document === 'undefined') return;

  // ---- the page ----
  const root = document.querySelector('[data-calc]');
  if (!root) return;
  const C = JSON.parse(root.dataset.cfg), T = C.text, P = C.prices;
  const $ = (s) => root.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = new Intl.NumberFormat(C.locale, { style: 'currency', currency: C.currency, maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat(C.locale, { maximumFractionDigits: 1 });
  const step = C.currency === 'CZK' ? 10 : 1;
  const round = (x, up) => (up ? Math.ceil(x / step) : Math.floor(x / step)) * step;
  let model = null, name = '';

  const input = $('input[type=file]'), drop = $('.calc-drop'), err = $('.calc-err'), canvas = $('canvas');
  const opts = () => ({ material: $('[name=calc-mat]:checked').value, quality: +$('[name=calc-q]:checked').value, color: +$('[name=calc-c]:checked').value, qty: Math.max(1, Math.min(999, Math.round(+$('[name=calc-qty]').value) || 1)) });

  function show(msg) { err.textContent = msg; err.hidden = !msg; }

  function update() {
    const res = $('.calc-res');
    if (!model) return;
    const f = model.unit, o = opts(), other = o.material === 'other';
    // another material: no price from here, the size still shows and the enquiry carries the wish
    root.classList.toggle('is-other', other);
    const e = estimate(model.m, f, other ? { ...o, material: 'PLA' } : o, C, P);
    const size = model.m.size.map((x) => x * f);
    $('[data-out=size]').textContent = `${size.map((x) => num.format(x)).join(' × ')} mm`;
    $('[data-out=weight]').textContent = `${num.format(e.grams)} g`;
    $('[data-out=time]').textContent = e.hours < 1 ? `${Math.max(1, Math.round(e.hours * 60))} min` : `${num.format(e.hours)} h`;
    // SK shows the price with or without VAT; a non-payer (CZ) shows the final price with a note instead of a switch
    const withVat = C.vatRate > 0 && $('[name=calc-vat]:checked').value === '1', k = withVat ? 1 + C.vatRate : 1;
    e.low *= k; e.high *= k;
    const vatText = !C.vatRate ? T.vatNone : withVat ? T.vatIn.replace('{n}', Math.round(C.vatRate * 100)) : T.vatOut;
    $('[data-out=vat]').textContent = vatText;
    const lo = round(e.low, false), hi = Math.max(round(e.high, true), lo + step);
    const price = $('[data-out=price]');
    price.textContent = `${money.format(lo)} – ${money.format(hi)}`;
    if (!still) price.animate([{ opacity: 0.4, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 160, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
    $('[data-out=off]').textContent = e.off ? T.off.replace('{n}', Math.round(e.off * 100)) : '';
    // STL and OBJ carry no unit, so they are read as mm. A size that cannot be real (wrong unit) shows a note instead of an absurd price;
    // a part just bigger than the printer keeps its price with a note that it can be split
    const bed = [...C.bed].sort((a, b) => a - b), fits = [...size].sort((a, b) => a - b).every((x, i) => x <= bed[i]);
    const nope = !other && (Math.max(...size) < 3 || Math.max(...size) > bed[2] * C.hugeBy);
    root.classList.toggle('is-nope', nope);
    show(Math.max(...size) < 3 ? T.small : nope ? T.huge.replace('{size}', $('[data-out=size]').textContent) : !fits ? T.big.replace('{bed}', C.bed.join(' × ') + ' mm') : '');
    res.dataset.summary = [`${T.mail[0]}`, `${T.mail[1]}: ${name}`, `${T.size}: ${$('[data-out=size]').textContent}`,
      `${T.material}: ${other ? `${T.other}: ${$('[name=calc-other]').value.trim() || '?'}` : o.material}`, `${T.color}: ${$('[name=calc-c]:checked').parentNode.textContent.trim()}`, `${T.quality}: ${$('[name=calc-q]:checked').parentNode.textContent.trim()}`, `${T.qty}: ${o.qty}`, ...(other || nope ? [] : [`${T.result}: ${price.textContent} ${vatText}`])].join('\n');
  }

  // ---- preview: WebGL with a depth buffer (no sorting seams, no missing triangles), turn by dragging; it also turns slowly until touched ----
  const VS = `attribute vec3 p, n; uniform mat3 R; uniform vec3 mid; uniform vec3 s; varying vec3 vn;
    void main() { vec3 v = R * (p - mid); vn = R * n; gl_Position = vec4(v.x * s.x, v.y * s.y, v.z * s.z, 1.0); }`;
  const FS = `precision mediump float; varying vec3 vn;
    void main() {
      vec3 n = normalize(vn); if (n.z > 0.0) n = -n; // meshes with flipped faces still shade
      float d = max(dot(n, normalize(vec3(-0.45, 0.65, -0.6))), 0.0), rim = pow(1.0 - abs(n.z), 3.0);
      gl_FragColor = vec4(vec3(0.36, 0.45, 0.62) * (0.5 + 0.62 * d) + 0.1 * rim, 1.0);
    }`;
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  let prog, buf, count = 0, yaw = -0.7, pitch = 0.55, spin = !still, intro = 0, raf = 0, visible = true, zoom = 1, zoomTo = 1;

  // flat normals per triangle; a very large mesh is thinned to every n-th triangle (preview only)
  function geometry(tris) {
    const every = Math.ceil(tris.length / 9 / 400000), nt = Math.ceil(tris.length / 9 / every), out = new Float32Array(nt * 18);
    for (let i = 0, o = 0; i < tris.length; i += 9 * every, o += 18) {
      const t = tris.subarray(i, i + 9), ux = t[3] - t[0], uy = t[4] - t[1], uz = t[5] - t[2], wx = t[6] - t[0], wy = t[7] - t[1], wz = t[8] - t[2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.hypot(nx, ny, nz) || 1;
      for (let v = 0; v < 3; v++) out.set([t[v * 3], t[v * 3 + 1], t[v * 3 + 2], nx / l, ny / l, nz / l], o + v * 6);
    }
    return { gpu: out, count: nt * 3 };
  }

  function setup() {
    const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    buf = gl.createBuffer(); gl.enable(gl.DEPTH_TEST);
  }

  function draw() {
    if (!gl.canvas.clientWidth) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const { lo, hi } = model.m, r = Math.hypot(...model.m.size) / 2 || 1, k = 0.92 * zoom / r, e = 1 - intro, ya = yaw + (still ? 0 : -0.9 * e * e * e + Math.sin(intro * Math.PI) * 0.08);
    const cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pitch), sp = Math.sin(pitch), at = (n) => gl.getUniformLocation(prog, n);
    // columns of R: yaw about the model's up axis, then tilt; screen x, screen up, depth (nearer is smaller)
    gl.uniformMatrix3fv(at('R'), false, [cy, sy * sp, sy * cp, -sy, cy * sp, cy * cp, 0, cp, -sp]);
    gl.uniform3f(at('mid'), (lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2);
    gl.uniform3f(at('s'), k * Math.min(1, h / w), k * Math.min(1, w / h), k * 0.5);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  }

  // one loop that runs only while something moves and the preview is on screen
  function frame(now, prev) {
    raf = 0;
    const dt = Math.min(now - (prev || now), 50);
    if (spin) yaw += dt * 0.0004;
    if (intro < 1) intro = Math.min(1, intro + dt / 520);
    zoom = still ? zoomTo : zoom + (zoomTo - zoom) * (1 - Math.exp(-dt / 70)); if (Math.abs(zoomTo - zoom) < 0.002) zoom = zoomTo; // ~200 ms ease, none with reduced motion
    draw();
    if (visible && (spin || intro < 1 || zoom !== zoomTo)) raf = requestAnimationFrame((t) => frame(t, now));
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame((t) => frame(t, t)); };

  function show3d() {
    if (!gl) return canvas.hidden = true; // no WebGL: the price and facts still work
    if (!prog) setup();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, model.gpu, gl.STATIC_DRAW);
    for (const [n, off] of [['p', 0], ['n', 12]]) { const a = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 24, off); }
    count = model.count; yaw = -0.7; pitch = 0.55; spin = !still; intro = still ? 1 : 0; zoom = zoomTo = 1; zoomBtns();
    kick();
  }

  // + / - buttons and keys: a step of 1.25x between 0.5x and 4x, so the model can neither vanish nor fill the plate with one face
  const zin = $('[data-zoom="1"]'), zout = $('[data-zoom="-1"]');
  const zoomBtns = () => { zin.disabled = zoomTo >= 4; zout.disabled = zoomTo <= 0.5; };
  const zoomBy = (d) => { zoomTo = Math.min(4, Math.max(0.5, zoomTo * 1.25 ** d)); intro = 1; zoomBtns(); kick(); };
  [zin, zout].forEach((b) => b.addEventListener('click', () => zoomBy(+b.dataset.zoom)));
  const turn = (dx, dy) => { spin = false; yaw += dx * 0.01; pitch = Math.max(-0.4, Math.min(1.5, pitch + dy * 0.01)); kick(); };
  // touch: one finger turns in both axes, two fingers pinch to zoom; the canvas takes the touch (touch-action: none), the rest of the page still scrolls
  const ptrs = new Map(); let pinch = null;
  const gap = () => { const [a, b] = [...ptrs.values()]; return Math.hypot(a.x - b.x, a.y - b.y) || 1; };
  canvas.addEventListener('pointerdown', (e) => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.setPointerCapture(e.pointerId); intro = 1; if (ptrs.size === 2) pinch = { d: gap(), z: zoomTo }; });
  canvas.addEventListener('pointermove', (e) => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2 && pinch) { zoomTo = Math.min(4, Math.max(0.5, pinch.z * gap() / pinch.d)); spin = false; zoomBtns(); kick(); } else if (ptrs.size === 1) turn(dx, dy);
  });
  ['pointerup', 'pointercancel'].forEach((ev) => canvas.addEventListener(ev, (e) => { ptrs.delete(e.pointerId); pinch = null; }));
  canvas.addEventListener('keydown', (e) => { if (e.key === '+' || e.key === '=' || e.key === '-') { e.preventDefault(); return zoomBy(e.key === '-' ? -1 : 1); } const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (d) { e.preventDefault(); intro = 1; turn(...d); } });
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; if (visible && model) kick(); }).observe(canvas);

  async function load(file) {
    if (!file) return;
    show('');
    root.classList.add('is-busy');
    try {
      const { tris, unit: u } = await readModel(file.name, await file.arrayBuffer());
      if (tris.length < 36) throw new Error('empty');
      const m = measure(tris);
      if (!(m.vol > 0)) throw new Error('empty');
      model = { m, unit: u, ...geometry(tris) }; name = file.name;
      $('[data-out=name]').textContent = file.name;
      root.classList.add('has-model');
      update(); show3d();
    } catch (e) {
      show(e.message === 'step' ? T.step : e.message === 'format' ? T.format : T.err);
    } finally {
      root.classList.remove('is-busy');
      input.value = ''; // the file object is let go; picking the same file again still fires change
    }
  }

  input.addEventListener('change', () => load(input.files[0]));
  // the whole plate takes a dropped file, also over the preview once a model is loaded (else the browser would open the file itself)
  ['dragenter', 'dragover'].forEach((ev) => root.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((ev) => root.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  root.addEventListener('drop', (e) => load(e.dataTransfer.files[0]));
  root.addEventListener('change', (e) => { if (e.target !== input) update(); });
  $('[name=calc-qty]').addEventListener('input', update);
  $('[name=calc-other]').addEventListener('input', update);
  root.querySelectorAll('[data-qty]').forEach((b) => b.addEventListener('click', () => { const q = $('[name=calc-qty]'); q.value = Math.max(1, Math.min(999, (+q.value || 1) + +b.dataset.qty)); update(); }));
  $('[data-again]').addEventListener('click', () => input.click());
  addEventListener('resize', () => model && gl && draw());

  // hand the estimate to the contact form below: the numbers go as text, the model itself never leaves the device
  $('[data-send]').addEventListener('click', () => {
    const form = document.querySelector('form.form'), msg = form && form.querySelector('[name=message]');
    if (!msg) return;
    msg.value = (msg.value ? msg.value.trim() + '\n\n' : '') + $('.calc-res').dataset.summary;
    const chip = form.querySelector(`.form-chips input[value="${CSS.escape(T.chip)}"]`);
    if (chip) chip.checked = true;
    document.getElementById('kontakt').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    msg.focus({ preventScroll: true });
  });
})();
