import { HomePage } from './pages/home.js';
import { ResearchPage } from './pages/research.js';
import { ResearchAreaPage } from './pages/research-area.js';
import { TeamPage } from './pages/team.js';
import { TeamGroupPage } from './pages/team-group.js';
import teamContent from './content/team.js';
import { PublicationsPage } from './pages/publications.js';
import { NewsPage } from './pages/news.js';
import { GalleryArchivePage } from './pages/gallery-archive.js';
import { initNewsGallery } from './lib/news-gallery.js';
import { initArchiveCarousels } from './lib/archive-carousel.js';
import { createAnalytics } from './lib/analytics.js';
import { ContactPage } from './pages/contact.js';

import clinical from './content/research-clinical.js';
import basic from './content/research-basic.js';

import { startRouter } from './lib/router.js';
import { initNav, updateNav } from './lib/nav.js';

// URL hash → page. "#people" shows TeamPage, and so on. Unknown hashes show the home page.
const routes = {
  home: HomePage,
  research: ResearchPage,
  'research-basic': () => ResearchAreaPage(basic),
  'research-clinical': () => ResearchAreaPage(clinical),
  people: TeamPage,
  'team-basic': () => TeamGroupPage(teamContent.groups.find(group => group.id === 'basic')),
  'team-clinical': () => TeamGroupPage(teamContent.groups.find(group => group.id === 'clinical')),
  publications: PublicationsPage,
  news: NewsPage,
  'gallery-archive': GalleryArchivePage,
  contact: ContactPage,
};

// Render every page once up front; the router just shows/hides them.
const main = document.getElementById('site-content');
for (const [id, renderPage] of Object.entries(routes)) {
  // The production build already contains the homepage markup.
  if (id === 'home' && main.querySelector('#page-home')) continue;
  const page = document.createElement('div');
  page.className = 'page';
  page.id = `page-${id}`;
  page.innerHTML = String(renderPage());
  main.append(page);
}

initNav();
const trackPage = createAnalytics();
startRouter(Object.keys(routes), { onNavigate: current => {
  updateNav(current);
  trackPage(current);
} });
initNewsGallery();
initArchiveCarousels();
