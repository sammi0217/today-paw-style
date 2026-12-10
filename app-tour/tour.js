(() => {
  const root = document.querySelector('#app-showcase') || document.querySelector('#tour');
  if (!root) return;

  const embedded = root.id === 'app-showcase';
  const slides = [...root.querySelectorAll('.slide')];
  const selectors = [...root.querySelectorAll('[data-slide]')];
  const labels = ['選毛孩導覽員','對話選主題','真人確認搭配','AI 同框示意','出遊卡與訂位'];
  const previous = root.querySelector('#previous');
  const next = root.querySelector('#next');
  const finish = root.querySelector('#finish');
  const controls = root.querySelector('.tour-controls');
  const pageDots = root.querySelector('.page-dots');
  if (!slides.length || !finish || !pageDots) return;
  let current = 0;

  function positionPage() {
    if (!embedded) {
      window.scrollTo({top: 0, behavior: 'instant'});
      return;
    }
    if (window.matchMedia('(max-width: 760px)').matches) {
      // Keep the new slide below the mobile page controls, not at the homepage hero.
      const controlsHeight = controls ? controls.getBoundingClientRect().height : 0;
      const stickyTop = controls ? parseFloat(getComputedStyle(controls).top) || 0 : 0;
      const top = window.scrollY + slides[current].getBoundingClientRect().top - controlsHeight - stickyTop - 16;
      window.scrollTo({top: Math.max(0, top), behavior: 'instant'});
      return;
    }
    const bounds = root.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
      window.scrollTo({top: Math.max(0, window.scrollY + bounds.top - 24), behavior: 'instant'});
    }
  }

  function showPage(index, updateHash = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    selectors.forEach((button, i) => {
      if (i === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    root.querySelector('#page-number').textContent = String(current + 1).padStart(2, '0');
    root.querySelector('#page-name').textContent = labels[current];
    if (previous) previous.disabled = current === 0;
    if (next) next.hidden = current === slides.length - 1;
    finish.hidden = current !== slides.length - 1;
    if (updateHash) {
      history.replaceState(null, '', '#' + slides[current].id);
      positionPage();
    }
  }

  selectors.forEach(button => button.addEventListener('click', () => showPage(Number(button.dataset.slide))));
  previous?.addEventListener('click', () => {
    showPage(current - 1);
    if (previous.disabled) (next || selectors[current]).focus({preventScroll: true});
  });
  next?.addEventListener('click', () => {
    showPage(current + 1);
    if (next.hidden) finish.focus({preventScroll: true});
  });
  pageDots.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1);
    showPage(index);
    selectors[current].focus({preventScroll: true});
  });
  function readHash() {
    const index = slides.findIndex(slide => '#' + slide.id === location.hash);
    // Other homepage anchors must leave the current mockup unchanged.
    if (index >= 0) showPage(index, false);
  }
  window.addEventListener('hashchange', readHash);
  showPage(0, false);
  readHash();
})();
