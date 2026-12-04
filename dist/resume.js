(() => {
  const root = document.documentElement;
  const dialog = document.querySelector('#commands');
  const trigger = document.querySelector('.command-trigger');
  if (!dialog || !trigger || typeof dialog.showModal !== 'function') return;
  root.classList.add('enhanced-ui');

  const menuTrigger = document.querySelector('.menu-trigger');
  const mobile = matchMedia('(max-width: 40rem)');
  const search = dialog.querySelector('input');
  const options = [...dialog.querySelectorAll('.command-results li')];
  const theme = dialog.querySelector('.theme-switch');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let preference;
  try { preference = localStorage.getItem('resume-appearance'); } catch {}
  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && systemTheme.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
  }
  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  theme.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('resume-appearance', preference); } catch {}
    applyTheme();
  });

  let previousFocus;
  let destination;
  function filter() {
    const term = search.value.trim().toLowerCase();
    for (const option of options) option.hidden = !option.textContent.toLowerCase().includes(term);
    dialog.querySelector('.command-empty').hidden = options.some(option => !option.hidden);
  }
  function open() {
    if (dialog.open) return;
    previousFocus = document.activeElement;
    search.value = '';
    filter();
    dialog.showModal();
    menuTrigger.setAttribute('aria-expanded', 'true');
    if (mobile.matches) dialog.querySelector('[data-close]').focus(); else search.focus();
  }
  trigger.addEventListener('click', open);
  menuTrigger.addEventListener('click', open);
  mobile.addEventListener('change', () => { if (dialog.open) dialog.close(); });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) dialog.close(); else open();
    }
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
        link.pathname === location.pathname && link.search === location.search) {
      destination = document.getElementById(link.hash.slice(1));
    }
    if (event.target === dialog || link) dialog.close();
  });
  dialog.addEventListener('close', () => {
    menuTrigger.setAttribute('aria-expanded', 'false');
    if (destination) {
      if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
      destination = null;
    } else {
      const fallback = mobile.matches ? menuTrigger : trigger;
      const opener = previousFocus instanceof HTMLElement && previousFocus !== document.body && previousFocus.getClientRects().length ? previousFocus : fallback;
      opener.focus({ preventScroll: true });
    }
  });
  search.addEventListener('input', filter);
  dialog.addEventListener('keydown', event => {
    const links = options.filter(option => !option.hidden).map(option => option.querySelector('a'));
    if (!links.length) return;
    const i = links.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = event.key === 'ArrowDown' ? (i + 1) % links.length : (i < 1 ? links.length - 1 : i - 1);
      links[next].focus();
    } else if (event.key === 'Enter' && event.target === search) {
      event.preventDefault(); links[0].click();
    }
  });
  document.querySelector('[data-skip]')?.addEventListener('click', () => document.querySelector('#main')?.focus());

  if (!('IntersectionObserver' in window)) return;
  function trace(figure) {
    if (motion.matches) return;
    for (const stage of figure.querySelectorAll('[data-stage]')) {
      stage.getAnimations().forEach(animation => animation.cancel());
      stage.animate([{opacity:.35}, {opacity:1}], {
        delay: Number(stage.dataset.stage) * 280, duration: 470, easing:'ease-out', fill:'backwards'
      });
    }
  }
  for (const figure of document.querySelectorAll('.system-figure')) {
    figure.addEventListener('pointerenter', () => trace(figure));
    figure.closest('details').addEventListener('toggle', event => {
      if (event.currentTarget.open) trace(figure);
    });
  }
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      if (entry.target.matches('.system-figure')) trace(entry.target);
      reveal.unobserve(entry.target);
    }
  }, {threshold: 0.08});
  for (const element of document.querySelectorAll('.radar-intro, .career, .education-identity, .contact-intro, .system-figure')) reveal.observe(element);

  const film = document.querySelector('.compass-film');
  if (film) {
    let started = false;
    const playback = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) film.pause();
      else if (!started && !motion.matches) {
        started = true;
        film.play().catch(() => {});
      }
    }, {threshold: .4});
    playback.observe(film);
    motion.addEventListener('change', () => { if (motion.matches) film.pause(); });
  }
})();
