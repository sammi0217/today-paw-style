const slides = [...document.querySelectorAll('.slide')];
const selectors = [...document.querySelectorAll('[data-slide]')];
const labels = ['選毛孩導覽員','對話選主題','真人確認搭配','AI 同框示意','出遊卡與訂位'];
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const finish = document.querySelector('#finish');
let current = 0;
function showPage(index, updateHash = true) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, i) => { slide.hidden = i !== current; });
  selectors.forEach((button, i) => { if (i === current) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current'); });
  document.querySelector('#page-number').textContent = String(current + 1).padStart(2, '0');
  document.querySelector('#page-name').textContent = labels[current];
  previous.disabled = current === 0;
  next.hidden = current === slides.length - 1;
  finish.hidden = current !== slides.length - 1;
  if (updateHash) {
    history.replaceState(null, '', '#' + slides[current].id);
    window.scrollTo({top: 0, behavior: 'instant'});
  }
}
selectors.forEach(button => button.addEventListener('click', () => showPage(Number(button.dataset.slide))));
previous.addEventListener('click', () => { showPage(current - 1); if (previous.disabled) next.focus(); });
next.addEventListener('click', () => { showPage(current + 1); if (next.hidden) finish.focus(); });
document.querySelector('.page-dots').addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const index = event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1);
  showPage(index); selectors[current].focus();
});
function readHash() { const index = slides.findIndex(slide => '#' + slide.id === location.hash); showPage(index < 0 ? 0 : index, false); }
window.addEventListener('hashchange', readHash);
readHash();
