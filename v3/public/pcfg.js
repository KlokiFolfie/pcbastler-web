// PC configurator: one step at a time. The answers live in plain radios and checkboxes, so Back keeps everything.
// The last step turns them into text and hands it to the contact form; nothing is sent or stored from here.
(() => {
  const root = document.querySelector('[data-pcfg]');
  if (!root) return;
  const $ = (s) => root.querySelector(s), steps = [...root.querySelectorAll('[data-step]')], sum = $('[name=pcfg-sum]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0, dirty = false;

  // "Label: answer, answer" per question; unanswered ones are left out
  const lines = () => [...root.querySelectorAll('[data-label]')].map((f) => {
    const v = f.matches('textarea') ? f.value.trim() : [...f.querySelectorAll('input:checked + span strong')].map((x) => x.textContent).join(', ') || (f.querySelector('output') || {}).textContent;
    return v && `${f.dataset.label}: ${v}`;
  }).filter(Boolean);

  // budget slider: the value shows live; touching it drops "not sure", ticking "not sure" wins again
  const range = $('[type=range]'), unsure = $('.pcfg-range ~ .pcfg-opts input'), out = $('.pcfg-range output');
  const money = new Intl.NumberFormat(range.dataset.locale, { style: 'currency', currency: range.dataset.cur, maximumFractionDigits: 0 }).format;
  const paint = () => {
    const t = money(+range.value) + (+range.value >= +range.max ? '+' : '');
    out.textContent = t; range.setAttribute('aria-valuetext', t);
    range.style.setProperty('--v', (range.value - range.min) / (range.max - range.min));
    root.querySelector('.pcfg-range').classList.toggle('is-off', unsure.checked);
  };
  range.addEventListener('input', () => { unsure.checked = false; paint(); });
  unsure.addEventListener('change', paint);
  paint();

  function go(n, focus = true) {
    const last = n === steps.length - 1;
    root.dataset.dir = n < at ? 'back' : 'fwd';
    at = n;
    steps.forEach((s, i) => { s.hidden = i !== at; });
    // shortcut: once the visitor edits the summary it is kept as written; answers changed after that need a manual edit
    if (last && !dirty) sum.value = [root.dataset.head, ...lines()].join('\n');
    $('[data-count-out]').textContent = root.dataset.count.replace('{n}', at + 1).replace('{m}', steps.length);
    root.style.setProperty('--p', (at + 1) / steps.length);
    $('[data-back]').hidden = !at; $('[data-next]').hidden = last; $('[data-send]').hidden = !last; $('[data-send-note]').hidden = !last;
    if (!focus) return;
    steps[at].querySelector('legend').focus({ preventScroll: true });
    root.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  }

  $('[data-back]').addEventListener('click', () => go(at - 1));
  $('[data-next]').addEventListener('click', () => go(at + 1));
  sum.addEventListener('input', () => { dirty = true; });
  $('[data-send]').addEventListener('click', () => {
    const form = document.querySelector('form.form'), msg = form && form.querySelector('[name=message]');
    if (!msg) return;
    const text = sum.value.trim();
    if (text && !msg.value.includes(text)) msg.value = (msg.value ? msg.value.trim() + '\n\n' : '') + text;
    document.getElementById('kontakt').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    msg.focus({ preventScroll: true });
  });
  go(0, false);
})();
