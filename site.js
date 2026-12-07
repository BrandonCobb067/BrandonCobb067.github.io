const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('[data-category]')];
  const status = document.querySelector('[role="status"]');
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      for (const card of cards) card.hidden = category !== 'all' && card.dataset.category !== category;
      const count = cards.filter(card => !card.hidden).length;
      status.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
    });
  }
}
for (const link of document.querySelectorAll('.nav-links a')) {
  if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
}


const motionControl = document.querySelector('.motion-control');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (motionControl) {
  function syncMotionControl() {
    const paused = reducedMotion.matches || document.documentElement.dataset.motion === 'off';
    motionControl.hidden = reducedMotion.matches;
    motionControl.setAttribute('aria-pressed', String(paused));
    motionControl.textContent = paused ? 'Motion off' : 'Motion on';
  }
  try {
    if (localStorage.getItem('portfolio-motion') === 'off') document.documentElement.dataset.motion = 'off';
  } catch {
    // The toggle still works during this page visit.
  }
  syncMotionControl();
  reducedMotion.addEventListener('change', syncMotionControl);
  motionControl.addEventListener('click', () => {
    const motion = document.documentElement.dataset.motion === 'off' ? 'on' : 'off';
    document.documentElement.dataset.motion = motion;
    try {
      localStorage.setItem('portfolio-motion', motion);
    } catch {
      // Some browsers block storage on local files.
    }
    syncMotionControl();
  });
}
const progress = document.querySelector('.scroll-meter span');
if (progress) {
  let frame;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const fraction = scrollable > 0 ? Math.max(0, Math.min(1, scrollY / scrollable)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';
    frame = undefined;
  }
  function queueProgress() {
    if (frame === undefined) frame = requestAnimationFrame(updateProgress);
  }
  addEventListener('scroll', queueProgress, { passive: true });
  addEventListener('resize', queueProgress);
  filters?.addEventListener('click', queueProgress);
  queueProgress();
}

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      reveal.unobserve(entry.target);
    }
  }, { threshold: .16 });
  for (const section of document.querySelectorAll('.section-head, .timeline, .about')) {
    reveal.observe(section);
  }
}
