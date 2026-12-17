import { initNewsGallery } from './lib/news-gallery.js';
import { initArchiveCarousels } from './lib/archive-carousel.js';
import { createAnalytics } from './lib/analytics.js';
import { legacyRedirect } from './lib/routes.js';
import { initNav, updateNav } from './lib/nav.js';

// The static HTML already contains exactly one page. JavaScript adds interactions only.
const current = document.querySelector('#site-content > .page')?.id.slice(5);
const redirect = legacyRedirect(window.location, current);
if (redirect) {
  window.location.replace(redirect);
} else if (current) {
  initNav();
  updateNav(current);
  document.querySelectorAll('.nav-link, .nav-submenu a').forEach(link => {
    const isCurrent = link.dataset.page === current;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  createAnalytics()(current);
  initNewsGallery();
  initArchiveCarousels();
}
