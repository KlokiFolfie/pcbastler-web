// One reveal (Hallmark patterns): content is visible without script; html.js hides it until it scrolls in.
(() => {
  const els = document.querySelectorAll('[data-reveal], .story mark, .servis-story mark, main > .section + .section, .foot');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -22% 0px' });
  els.forEach((el) => io.observe(el));
})();

// Brand bubbles: open on hover, focus or first tap (a second tap follows the link); Escape or a tap elsewhere closes; nudged to stay on screen
(() => {
  const items = [...document.querySelectorAll('.mk-item')]; if (!items.length) return;
  const close = () => items.forEach((li) => li.classList.remove('is-open'));
  const open = (li) => {
    close(); li.classList.add('is-open');
    const tip = li.querySelector('.bubble'), list = li.parentElement.getBoundingClientRect(), at = li.getBoundingClientRect();
    tip.style.top = `${at.bottom - list.top}px`;
    // computed from the layout width: the box itself may still be moving
    const off = at.left + at.width / 2 - list.left - list.width / 2, left = list.left + list.width / 2 + off - tip.offsetWidth / 2;
    const max = document.documentElement.clientWidth - 8 - tip.offsetWidth;
    tip.style.setProperty('--dx', `${off + Math.min(Math.max(left, 8), max) - left}px`);
  };
  items.forEach((li) => {
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(li); });
    li.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') close(); });
    li.addEventListener('focusin', () => open(li));
    li.addEventListener('focusout', close);
    // on touch the first tap only shows the description; focus opens it before click, so remember the state at pointerdown
    let first = false;
    const link = li.querySelector('.mk-btn');
    link.addEventListener('pointerdown', (e) => { first = e.pointerType !== 'mouse' && !li.classList.contains('is-open'); });
    link.addEventListener('click', (e) => { if (first) { e.preventDefault(); open(li); } first = false; });
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.mk-item')) close(); });
  addEventListener('resize', close);
})();

// Steps light up one by one as the list scrolls up the screen
(() => {
  const lists = [...document.querySelectorAll('.steps')]; if (!lists.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const light = () => lists.forEach((ol) => {
    const p = (innerHeight * 0.65 - ol.getBoundingClientRect().top) / (innerHeight * 0.4);
    [...ol.children].forEach((li, i, all) => li.classList.toggle('is-lit', still || p * all.length > i));
  });
  addEventListener('scroll', light, { passive: true }); addEventListener('resize', light); light();
})();

// PC page hero, one thing after the other: the sentence is read first, then the 100+ counter rolls like an odometer
// (slow, fast, slow, the hundreds tick over last), then the warranty wheel winds from 2 to 3 and pops. Without this the final numbers show.
(() => {
  const nums = [...document.querySelectorAll('[data-odo]')];
  if (!nums.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // one wheel: the digits 0-9 repeated `laps` times, an optional blank on top so the number grows from nothing
  const wheel = (digit, laps, blank) => {
    const col = document.createElement('span'), strip = document.createElement('span');
    col.className = 'od'; strip.className = 'od-strip';
    const n = laps * 10 + digit;
    strip.append(...Array.from({ length: n + 2 + !!blank }, (_, i) => Object.assign(document.createElement('span'), { textContent: blank && !i ? '' : (i - !!blank) % 10 })));
    col.append(strip);
    return { col, n, at: (d) => d + !!blank, strip };
  };
  const roll = (w, from, to, keys, duration, delay = 0) => w.strip.animate(keys(w.at(from), w.at(to)), { duration, delay, fill: 'both' }).finished;
  const y = (d) => `translateY(${-d * 2}em)`; // each digit sits in a cell 2em tall (see .od in styles.css)
  const smooth = (a, b) => [{ transform: y(a), easing: 'cubic-bezier(0.7, 0, 0.25, 1)' }, { transform: y(b) }];
  const [count, warranty] = nums;
  // 100 = three wheels with different laps; the hundreds start late, like a real counter
  const wheels = [...String(count.dataset.odo)].map((d, i, all) => wheel(Number(d), [0, 2, 5][i + 3 - all.length], i < all.length - 1));
  const plus = Object.assign(document.createElement('span'), { className: 'od-plus', textContent: '+' });
  count.replaceChildren(...wheels.map((w) => w.col), plus);
  const w3 = wheel(Number(warranty.dataset.odo), 0, false);
  const NS = 'http://www.w3.org/2000/svg', strike = document.createElementNS(NS, 'svg'), line = document.createElementNS(NS, 'path');
  strike.setAttribute('class', 'od-strike'); strike.setAttribute('viewBox', '0 0 100 100'); strike.setAttribute('preserveAspectRatio', 'none'); strike.setAttribute('aria-hidden', 'true');
  line.setAttribute('d', 'M0 100 L100 0'); line.setAttribute('pathLength', '1'); // starts bottom left; the dash grows and shrinks from that end
  strike.append(line);
  warranty.replaceChildren(w3.col, strike);
  roll(w3, Number(warranty.dataset.from), Number(warranty.dataset.from), (a) => [{ transform: y(a) }, { transform: y(a) }], 1);
  wheels.forEach((w) => roll(w, 0, 0, (a) => [{ transform: y(a) }, { transform: y(a) }], 1));
  const plain = () => { count.textContent = `${count.dataset.odo}+`; warranty.textContent = warranty.dataset.odo; }; // a failed animation must never leave 0 or 2 on the page
  (async () => {
    await wait(document.documentElement.classList.contains('is-arriving') ? 1900 : 1500);
    const total = 3200;
    await Promise.all(wheels.map((w, i) => {
      const last = i === 0 && wheels.length > 1;
      return roll(w, 0, w.n, smooth, last ? 1400 : total, last ? total - 1400 : 0);
    }));
    plus.classList.add('is-on');
    await wait(900);
    // strike the 2 out (bottom left to top right), draw the stroke back to where it started, then the wheel steps up one
    const dash = (from, to, duration) => line.animate([{ strokeDasharray: `${from} 1` }, { strokeDasharray: `${to} 1` }], { duration, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }).finished;
    await dash(0, 1, 320);
    await wait(120);
    await dash(1, 0, 260);
    await roll(w3, Number(warranty.dataset.from), w3.n, smooth, 520);
    warranty.animate([{ scale: 1 }, { scale: 1.45, offset: 0.4 }, { scale: 1 }], { duration: 620, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
  })().catch(plain);
})();

// Repair tiles, once: the icon alone and large in the middle, then it moves aside and the text appears
document.querySelectorAll('.fixes').forEach((ul) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  ul.classList.add('is-wait');
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    [...ul.children].forEach((li, i) => setTimeout(() => {
      const a = li.getBoundingClientRect(), b = li.querySelector('.ic').getBoundingClientRect();
      li.style.setProperty('--dx', `${a.left + a.width / 2 - b.left - b.width / 2}px`);
      li.style.setProperty('--dy', `${a.top + a.height / 2 - b.top - b.height / 2}px`);
      li.classList.add('is-icon');
      setTimeout(() => li.classList.add('is-done'), 550);
    }, i * 90));
  }, { threshold: 0.6 });
  io.observe(ul);
});

// Pause control for heroes without a 3D scene (the typed panel and the notebook hand-off); scene.js owns the others
document.querySelectorAll('.hero:not(:has(canvas.scene)) .motion-toggle').forEach((b) => {
  const [pause, play] = (b.dataset.labels || '').split('|'), hero = b.closest('.hero');
  b.addEventListener('click', () => {
    const on = hero.classList.toggle('is-paused');
    document.documentElement.classList.toggle('is-paused', on);
    if (!on) document.querySelector('.charity-in')?.classList.remove('is-rest');
    b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? play : pause);
  });
});

// The typed service panel: line one types, Enter, line two (the strength) types in yellow, hold with a blinking cursor,
// both lines erase, the block fades to the next service. Without script every service shows its full lines;
// reduced motion shows them at once and never auto-advances.
// The text not typed yet stays in the layout as transparent type, so nothing reflows or jumps while it is written.
const paused = () => document.documentElement.classList.contains('is-paused');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// a loop that stops when `me` is no longer the current run, and waits while paused
// pausing never cuts a line short: only the steps marked gate (before erasing, before the next service) wait
const ticker = (state) => { const me = ++state.run; return async (ms, gate) => { await sleep(ms); while (gate && paused()) await sleep(200); return me === state.run; }; };
const setKeys = (keys, i) => keys.forEach((k, n) => (n === i ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current')));
const line = (host, full) => ({ done: host.querySelector('.t-done'), rest: host.querySelector('.t-rest'), cur: host.querySelector('.term-cursor, .rv-cursor'), full });
const put = (l, n) => { l.done.textContent = l.full.slice(0, n); l.rest.textContent = l.full.slice(n); };

(() => {
  const term = document.querySelector('[data-term]'); if (!term) return;
  const items = [...term.querySelectorAll('.term-list > li')], keys = [...term.querySelectorAll('.dot')];
  const L = items.map((li) => [...li.querySelectorAll('.term-line')].map((l) => line(l, l.querySelector('.term-full').textContent)));
  const state = { run: 0 };
  const cursor = (i, k) => L.forEach((ls, n) => ls.forEach((l, m) => { l.cur.hidden = !(n === i && m === k); }));
  const show = (i) => { items.forEach((li, n) => li.classList.toggle('is-active', n === i)); setKeys(keys, i); dispatchEvent(new CustomEvent('svc', { detail: i })); };
  const clear = () => L.forEach((ls) => ls.forEach((l) => put(l, 0)));
  const full = (i) => { show(i); cursor(i, 1); L[i].forEach((l) => put(l, l.full.length)); };
  async function cycle(start) {
    const alive = ticker(state);
    for (let i = start; ; i = (i + 1) % items.length) {
      const [a, b] = L[i];
      clear(); cursor(i, 0); show(i);
      if (!(await alive(450))) return;
      for (let c = 1; c <= a.full.length; c++) { put(a, c); if (!(await alive(48))) return; }
      if (!(await alive(550))) return;
      cursor(i, 1); // Enter
      if (!(await alive(250))) return;
      for (let c = 1; c <= b.full.length; c++) { put(b, c); if (!(await alive(34))) return; }
      if (!(await alive(2800, true))) return;
      for (let c = b.full.length - 1; c >= 0; c--) { put(b, c); if (!(await alive(12))) return; }
      cursor(i, 0);
      for (let c = a.full.length - 1; c >= 0; c--) { put(a, c); if (!(await alive(18))) return; }
      if (!(await alive(250, true))) return;
    }
  }
  keys.forEach((k, i) => k.addEventListener('click', () => { if (still) { state.run++; full(i); } else cycle(i); }));
  if (still) full(0); else cycle(0);
})();

// Reviews: one quote at a time, typed, the author fades in under it, then the next quote replaces it. Starts when scrolled into view.
(() => {
  const rv = document.querySelector('[data-rv]'); if (!rv) return;
  const items = [...rv.querySelectorAll('.rv-list > li')], keys = [...rv.querySelectorAll('.dot')];
  const R = items.map((li) => ({ ...line(li.querySelector('.rv-typed'), li.querySelector('.rv-full').textContent), who: li.querySelector('figcaption') }));
  const state = { run: 0 };
  const show = (i) => { items.forEach((li, n) => li.classList.toggle('is-active', n === i)); setKeys(keys, i); };
  const clear = (r) => { put(r, 0); r.who.classList.remove('is-in'); };
  // the old quote fades out with its text intact, only then is it emptied
  const swap = (i) => { clear(R[i]); show(i); setTimeout(() => R.forEach((r, n) => n !== i && clear(r)), 700); };
  async function cycle(start) {
    const alive = ticker(state);
    for (let i = start; ; i = (i + 1) % items.length) {
      const r = R[i];
      swap(i);
      if (!(await alive(450))) return;
      for (let c = 3; c <= r.full.length + 2; c += 3) { put(r, c); if (!(await alive(36))) return; }
      put(r, r.full.length); r.who.classList.add('is-in');
      if (!(await alive(3200 + r.full.length * 14, true))) return;
    }
  }
  const showAll = (i) => { state.run++; R.forEach(clear); show(i); put(R[i], R[i].full.length); R[i].who.classList.add('is-in'); };
  keys.forEach((k, i) => k.addEventListener('click', () => (still ? showAll(i) : cycle(i))));
  if (still) { showAll(0); return; }
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); cycle(0); } }, { threshold: 0.4 });
  io.observe(rv);
})();

// Podaj notebook ďalej: when paused, the hand-over finishes its loop and then rests at the end (laptop given on)
(() => {
  const f = document.querySelector('[data-flow]'), box = f?.closest('.charity-in'); if (!f) return;
  f.querySelector('.carry').addEventListener('animationiteration', () => box.classList.toggle('is-rest', paused()));
})();

// In-page links glide to their section instead of jumping (reduced motion keeps the jump); focus follows the move
(() => {
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location.href); if (u.pathname !== location.pathname || u.origin !== location.origin || !u.hash || u.hash === '#') return;
    const el = document.getElementById(decodeURIComponent(u.hash.slice(1))); if (!el) return;
    e.preventDefault();
    const y1 = Math.max(0, el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)), y0 = scrollY;
    const done = () => { history.pushState(null, '', u.hash); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };
    if (still || Math.abs(y1 - y0) < 4) { scrollTo(0, y1); done(); return; }
    const dur = Math.min(1200, 450 + Math.abs(y1 - y0) * 0.35), t0 = performance.now();
    const step = (now) => { const p = Math.min(1, (now - t0) / dur); scrollTo(0, y0 + (y1 - y0) * ease(p)); if (p < 1) requestAnimationFrame(step); else done(); };
    requestAnimationFrame(step);
  });
})();

// Contact form: the field the person asked to be reached on is the required one (phone for a call, e-mail for a written reply)
document.querySelectorAll('form.form').forEach((f) => {
  const phone = f.elements.phone, email = f.elements.email; if (!phone || !email) return;
  const sync = () => { const call = f.elements.prefer.value !== 'write'; phone.required = call; email.required = !call; };
  f.querySelectorAll('input[name="prefer"]').forEach((r) => r.addEventListener('change', sync)); sync();
});

// Form errors: say what is missing next to the field, in the page language, and focus the first one (no backend needed)
{
  const L = {
    sk: { name: 'Doplňte meno', phone: 'Doplňte telefón, aby sme vám zavolali', email: 'Doplňte e-mail, aby sme vám odpísali', message: 'Napíšte, s čím vám máme pomôcť', bad: 'E-mail vyzerá neúplne, skúste meno@domena.sk', captcha: 'Potvrďte, že nie ste robot' },
    cs: { name: 'Doplňte jméno', phone: 'Doplňte telefon, abychom vám zavolali', email: 'Doplňte e-mail, abychom vám odpověděli', message: 'Napište, s čím vám máme pomoci', bad: 'E-mail vypadá neúplně, zkuste jmeno@domena.cz', captcha: 'Potvrďte, že nejste robot' },
    en: { name: 'Add your name', phone: 'Add a phone number so we can call you', email: 'Add an e-mail so we can reply', message: 'Tell us what you need help with', bad: 'That e-mail looks incomplete, try name@domain.com', captcha: 'Please confirm you are not a robot' },
  }[document.documentElement.lang.slice(0, 2)] || {};
  const clear = (el) => { el.removeAttribute('aria-invalid'); el.parentElement.querySelector('.err')?.remove(); };
  // Posts to the form service without leaving the page; a bot that fills the hidden field gets a fake "thanks"
  async function send(f) {
    const st = f.querySelector('.form-status'), btn = f.querySelector('[type=submit]');
    const say = (m, bad) => {
      st.textContent = m; st.hidden = false; st.classList.toggle('is-bad', !!bad); st.classList.toggle('is-ok', !bad);
      if (!bad) st.insertAdjacentHTML('afterbegin', '<svg class="ok-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" pathLength="1"/><path d="M7 12.5l3.2 3.2L17 9" pathLength="1"/></svg>');
    };
    if (f.elements.website.value) { say(f.dataset.ok); return; }
    btn.disabled = true; btn.setAttribute('aria-busy', 'true');
    try {
      const r = await fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) });
      if (!(await r.json()).success) throw 0;
      f.reset(); f.elements.prefer[0].dispatchEvent(new Event('change', { bubbles: true })); say(f.dataset.ok);
    } catch { say(f.dataset.fail, true); }
    window.hcaptcha?.reset(); // a token works once, so the next send needs a fresh check
    btn.disabled = false; btn.removeAttribute('aria-busy');
  }
  document.querySelectorAll('form.form').forEach((f) => {
    f.noValidate = true;
    f.addEventListener('input', (e) => clear(e.target));
    f.addEventListener('submit', (e) => {
      let first = null;
      [...f.elements].filter((el) => el.willValidate && el.name && el.name !== 'website').forEach((el) => {
        clear(el); void el.offsetWidth; // flush, so the shake replays on every failed send
        if (el.checkValidity()) return;
        const err = document.createElement('span'); err.className = 'err'; err.setAttribute('role', 'alert');
        err.textContent = el.validity.typeMismatch ? L.bad : (L[el.name] || el.validationMessage);
        el.setAttribute('aria-invalid', 'true'); el.after(err); first = first || el;
      });
      const cap = f.querySelector('.h-captcha');
      cap?.nextElementSibling?.classList.contains('err') && cap.nextElementSibling.remove();
      if (!first && cap && !f.querySelector('[name="h-captcha-response"]')?.value) {
        const err = document.createElement('span'); err.className = 'err'; err.setAttribute('role', 'alert'); err.textContent = L.captcha;
        cap.after(err); e.preventDefault(); return;
      }
      if (first) { e.preventDefault(); first.focus(); return; }
      if (f.hasAttribute('data-api')) { e.preventDefault(); send(f); }
    });
  });
}

// Anonymous click counts: sends a named event to Plausible if the owner adds its script; does nothing otherwise
document.addEventListener('click', (e) => { const n = e.target.closest?.('[data-evt]')?.dataset.evt; if (n && typeof window.plausible === 'function') window.plausible(n); });

// Escape closes the delid bubble; leaving the word arms it again
document.querySelectorAll('.tip').forEach((tip) => {
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tip.classList.add('is-closed'); });
  // inline words can sit anywhere in a line: slide the bubble back inside the screen
  const place = () => { const b = tip.querySelector('.tip-bubble'), r = tip.getClientRects()[0]; if (!b || !r) return; b.style.setProperty('--dx', '0px'); const left = Math.min(Math.max(r.left, 8), document.documentElement.clientWidth - 8 - b.offsetWidth); b.style.setProperty('--dx', `${left - r.left}px`); };
  ['pointerenter', 'focusin'].forEach((n) => tip.addEventListener(n, () => { tip.classList.remove('is-closed'); place(); }));
});

// Burger: below 64rem the page tiles fold open as a panel
(() => {
  const b = document.querySelector('.burger'); if (!b) return;
  const top = b.closest('.top');
  const set = (on) => { top.classList.toggle('is-menu', on); b.setAttribute('aria-expanded', String(on)); };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.top')) set(false); });
  matchMedia('(min-width: 64.01rem)').addEventListener('change', () => set(false));
})();

// Changing page: the sections leave to alternating sides, fading one after another, and the next page's sections come back the same way
// (CSS does the moving, wide screens only; phones just fade). The next page learns about it through sessionStorage.
(() => {
  if (still) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.protocol !== location.protocol || u.host !== location.host || u.pathname === location.pathname) return;
    e.preventDefault();
    try { sessionStorage.pbNav = 1; } catch {}
    document.documentElement.classList.add('is-leaving');
    setTimeout(() => { location.href = u.href; }, 340);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) document.documentElement.classList.remove('is-leaving'); });
})();

// Mobile call bar (CSS shows it only on small screens): out of the way over the hero, the contact form and the footer
(() => {
  const bar = document.querySelector('[data-callbar]'); if (!bar || !('IntersectionObserver' in window)) return;
  const hero = document.querySelector('.hero'), near = new Set();
  let past = !hero;
  const set = () => { const on = past && !near.size; bar.classList.toggle('is-shown', on); bar.inert = !on; };
  if (hero) new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; set(); }).observe(hero);
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target))); set(); });
  document.querySelectorAll('#kontakt, .foot').forEach((el) => io.observe(el));
})();

// Back to top: shown after the first screen
(() => {
  const btn = document.querySelector('[data-top]'); if (!btn) return;
  let on = null;
  const set = () => {
    const next = scrollY > innerHeight * 0.8;
    if (next === on) return;
    on = next; btn.classList.toggle('is-shown', on); btn.inert = !on;
  };
  addEventListener('scroll', set, { passive: true }); set();
  btn.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
})();

// IT page: choosing a kind of business ticks the services it usually needs in the form (the person can change them)
document.querySelectorAll('.segs input[data-chips]').forEach((r) => r.addEventListener('change', () => {
  const picked = r.dataset.chips.split(',');
  document.querySelectorAll('.form-chips input').forEach((c, i) => { c.checked = picked.includes(String(i)); });
}));
// small screens: the answer opens below all cards, so bring it into view (instant when motion is reduced)
document.querySelectorAll('.segs input').forEach((r) => r.addEventListener('change', () => {
  if (!matchMedia('(max-width: 60rem)').matches) return;
  const p = document.querySelector(`.seg-panel[data-q="${r.value}"]`);
  if (p) p.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));

// IT page: once, when the cards come into view, a plain arrow cursor glides in on one smooth arc and clicks a card (it selects nothing)
// x and y run on two nested elements with different easings, so the path curves and the move eases in and out without stops
(() => {
  const box = document.querySelector('.segs');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = box.querySelectorAll('.seg-card');
  const target = cards[matchMedia('(max-width: 40rem)').matches ? 0 : 1];
  let cur, timers = [];
  const stop = () => { timers.forEach(clearTimeout); cur && cur.remove(); cur = null; target.classList.remove('is-demo'); };
  const run = () => {
    if (box.querySelector('input:checked')) return;
    const b = box.getBoundingClientRect(), r = target.getBoundingClientRect();
    const x = r.left - b.left + r.width * 0.7, y = r.top - b.top + r.height * 0.6;
    cur = document.createElement('span'); cur.className = 'seg-cursor'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<span class="seg-cursor-y"><svg viewBox="0 0 24 24"><path d="M4 2v17l4.5-4.2 3.1 6.8 2.7-1.2-3.1-6.7 6.3-.2z"/></svg></span>';
    box.append(cur);
    const fly = 900, press = fly + 150, total = press + 750;
    cur.animate([{ transform: `translateX(${x + 150}px)` }, { transform: `translateX(${x}px)` }], { duration: fly, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'both' });
    cur.firstChild.animate([{ transform: `translateY(${y + 110}px)` }, { transform: `translateY(${y}px)` }], { duration: fly, easing: 'cubic-bezier(0.6, 0, 0.35, 1)', fill: 'both' });
    cur.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: total, fill: 'both' });
    // the click: a short squash, a small rebound, then rest
    cur.querySelector('svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(0.82)', offset: 0.35 }, { transform: 'scale(1.05)', offset: 0.7 }, { transform: 'scale(1)' }], { delay: press, duration: 280, easing: 'ease-in-out' });
    timers = [setTimeout(() => target.classList.add('is-demo'), press + 100), setTimeout(() => target.classList.remove('is-demo'), press + 420), setTimeout(stop, total)];
  };
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); timers.push(setTimeout(run, 600)); } }, { threshold: 0.9 });
  io.observe(target);
  box.addEventListener('pointerdown', stop); box.addEventListener('focusin', stop);
})();
// IT page: clicking the open card again closes it (radios cannot untick themselves; without JS the card just stays open)
(() => {
  let last = null;
  document.querySelectorAll('.segs input').forEach((r) => {
    r.addEventListener('change', () => { last = r; });
    r.addEventListener('click', () => { if (last === r && r.checked) { r.checked = false; last = null; } });
  });
})();

// "On this page" bar: the link of the section being read is marked, and the bar scrolls to keep it in view on small screens
(() => {
  const links = [...document.querySelectorAll('.onpage a')]; if (!links.length || !('IntersectionObserver' in window)) return;
  const by = new Map(links.map((a) => [document.getElementById(a.hash.slice(1)), a]).filter(([el]) => el));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const a = by.get(e.target), ul = a.closest('ul');
    links.forEach((x) => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true');
    ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2 });
  }), { rootMargin: '-170px 0px -70% 0px' });
  by.forEach((_, el) => io.observe(el));
})();
