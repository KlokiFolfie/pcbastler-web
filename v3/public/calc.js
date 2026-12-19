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

  // one piece: walls at full density, the inside at the usual infill; machine time from grams per hour; quality multiplies price and time
  function estimate(m, f, o, c, p) {
    const mm3 = m.vol * f ** 3, shell = Math.min(mm3, m.area * f * f * c.wall);
    const grams = ((shell + (mm3 - shell) * c.infill) / 1000) * c.materials[o.material];
    const q = c.quality[o.quality], hours = (grams / c.gramsPerHour) * q;
    const off = c.discounts.reduce((d, [from, x]) => (o.qty >= from ? x : d), 0);
    const total = Math.max(p.min, (grams * p.perGram[o.material] * q + hours * p.perHour) * o.qty * (1 - off) + p.setup);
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
  const opts = () => ({ material: $('[name=calc-mat]:checked').value, quality: +$('[name=calc-q]:checked').value, qty: Math.max(1, Math.min(999, Math.round(+$('[name=calc-qty]').value) || 1)) });
  const unit = () => +$('[name=calc-unit]').value;

  function show(msg) { err.textContent = msg; err.hidden = !msg; }

  function update() {
    const res = $('.calc-res');
    if (!model) return;
    const f = unit(), o = opts(), other = o.material === 'other';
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
    // too big for the printer (any rotation) or so small it is probably in the wrong unit
    const bed = [...C.bed].sort((a, b) => a - b), fits = [...size].sort((a, b) => a - b).every((x, i) => x <= bed[i]);
    show(!fits ? T.big.replace('{bed}', C.bed.join(' × ') + ' mm') : Math.max(...size) < 3 ? T.small : '');
    res.dataset.summary = [`${T.mail[0]}`, `${T.mail[1]}: ${name}`, `${T.size}: ${$('[data-out=size]').textContent}`,
      `${T.material}: ${other ? `${T.other}: ${$('[name=calc-other]').value.trim() || '?'}` : o.material}`, `${T.quality}: ${$('[name=calc-q]:checked').parentNode.textContent.trim()}`, `${T.qty}: ${o.qty}`, ...(other ? [] : [`${T.result}: ${price.textContent} ${vatText}`])].join('\n');
  }

  // a flat-shaded view from above and to the side, so the person sees it is the right file
  function draw(spin) {
    const ctx = canvas.getContext('2d'), dpr = devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
    const t = model.view, { lo, hi } = model.m, mid = lo.map((l, a) => (l + hi[a]) / 2);
    const yaw = -0.7 + spin, pitch = 0.55, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const r = Math.hypot(...model.m.size) / 2 || 1, k = (Math.min(w, h) * 0.56) / r;
    const pr = (i) => { const x = t[i] - mid[0], y = t[i + 1] - mid[1], z = t[i + 2] - mid[2]; const X = x * cy - y * sy, Y = x * sy + y * cy; return [X, Y * cp - z * sp, Y * sp + z * cp]; };
    const faces = [];
    for (let i = 0; i < t.length; i += 9) {
      const a = pr(i), b = pr(i + 3), c = pr(i + 6);
      const nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const len = Math.hypot(nx, ny, nz) || 1;
      faces.push([a, b, c, (a[1] + b[1] + c[1]) / 3, Math.abs(nx * 0.3 - ny * 0.5 - nz * 0.8) / len]);
    }
    faces.sort((p, q) => q[3] - p[3]);
    ctx.clearRect(0, 0, w, h);
    for (const [a, b, c, , l] of faces) {
      ctx.fillStyle = ctx.strokeStyle = `oklch(${(42 + l * 48).toFixed(1)}% 0.05 258)`;
      ctx.beginPath(); ctx.moveTo(w / 2 + a[0] * k, h / 2 + a[2] * -k); ctx.lineTo(w / 2 + b[0] * k, h / 2 + b[2] * -k); ctx.lineTo(w / 2 + c[0] * k, h / 2 + c[2] * -k); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  // arrives turning a little too far, then settles back (slow out, follow through); reduced motion draws the final pose
  function reveal() {
    if (still) return draw(0);
    const t0 = performance.now(), d = 520;
    const tick = (now) => { const x = Math.min(1, (now - t0) / d), e = 1 - (1 - x) ** 3; draw((1 - e) * -0.9 + Math.sin(e * Math.PI) * 0.08); if (x < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  async function load(file) {
    if (!file) return;
    show('');
    root.classList.add('is-busy');
    try {
      const { tris, unit: u } = await readModel(file.name, await file.arrayBuffer());
      if (tris.length < 36) throw new Error('empty');
      const m = measure(tris);
      if (!(m.vol > 0)) throw new Error('empty');
      // drawing is only a preview: thin very large meshes to every n-th triangle
      const every = Math.ceil(tris.length / 9 / 40000), view = every > 1 ? tris.filter((_, i) => Math.floor(i / 9) % every === 0) : tris;
      model = { m, view }; name = file.name;
      $('[name=calc-unit]').value = String(u);
      $('[data-out=name]').textContent = file.name;
      root.classList.add('has-model');
      update(); reveal();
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
  addEventListener('resize', () => model && draw(0));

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
