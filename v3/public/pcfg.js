// PC configurator: one step at a time. The answers live in plain radios and checkboxes, so Back keeps everything.
// The last step turns them into text and hands it to the contact form; nothing is sent or stored from here.
(() => {
  const root = document.querySelector('[data-pcfg]');
  if (!root) return;
  const $ = (s) => root.querySelector(s), steps = [...root.querySelectorAll('[data-step]')], sum = $('[name=pcfg-sum]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dirty = false;

  // "Label: answer, answer" per question; unanswered ones are left out
  // "Viem, čo chcem" skips the purpose and priorities steps and adds the components box; the other way round for "advise me"
  const path = () => ($('[name=pcfg-path]:checked') || {}).value;
  const act = () => steps.filter((s) => !s.dataset.path || s.dataset.path === path());
  const lines = () => [...root.querySelectorAll('[data-label]')].filter((f) => { const w = f.closest('[data-path]'); return !w || w.dataset.path === path(); }).map((f) => {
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

  let cur = steps[0];
  function go(step, focus = true) {
    const list = act(), n = list.indexOf(step), last = n === list.length - 1;
    root.dataset.dir = list.indexOf(cur) > n ? 'back' : 'fwd';
    cur = step;
    steps.forEach((x) => { x.hidden = x !== cur; });
    // shortcut: once the visitor edits the summary it is kept as written; answers changed after that need a manual edit
    if (last && !dirty) sum.value = [root.dataset.head, ...lines()].join('\n');
    $('[data-count-out]').textContent = root.dataset.count.replace('{n}', n + 1).replace('{m}', list.length);
    root.style.setProperty('--p', (n + 1) / list.length);
    $('[data-back]').hidden = !n; $('[data-next]').hidden = last; $('[data-send]').hidden = !last; $('[data-send-note]').hidden = !last;
    if (!focus) return;
    cur.querySelector('legend').focus({ preventScroll: true });
    root.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  }

  $('[data-back]').addEventListener('click', () => go(act()[act().indexOf(cur) - 1]));
  $('[data-next]').addEventListener('click', () => go(act()[act().indexOf(cur) + 1]));
  sum.addEventListener('input', () => { dirty = true; });
  $('[data-send]').addEventListener('click', () => {
    const form = document.querySelector('form.form'), msg = form && form.querySelector('[name=message]');
    if (!msg) return;
    const text = sum.value.trim();
    if (text && !msg.value.includes(text)) msg.value = (msg.value ? msg.value.trim() + '\n\n' : '') + text;
    document.getElementById('kontakt').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    msg.focus({ preventScroll: true });
  });
  root.querySelectorAll('[name=pcfg-path]').forEach((r) => r.addEventListener('change', () => go(cur, false)));
  go(steps[0], false);
})();
