/** Independent, manually controlled archive photo carousels. */
export function initArchiveCarousels(root = document) {
  for (const card of root.querySelectorAll('.gallery-archive-card')) {
    const slides = [...card.querySelectorAll('[data-archive-slide]')];
    if (slides.length < 2) continue;
    const previous = card.querySelector('[data-archive-previous]');
    const next = card.querySelector('[data-archive-next]');
    const counter = card.querySelector('[data-archive-counter]');
    let active = 0;
    function show(index) {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== active; });
      counter.textContent = (active + 1) + ' / ' + slides.length;
    }
    previous.addEventListener('click', () => show(active - 1));
    next.addEventListener('click', () => show(active + 1));
    card.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      show(active + (event.key === 'ArrowRight' ? 1 : -1));
    });
    show(0);
  }
}
