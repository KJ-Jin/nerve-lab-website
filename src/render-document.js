import { routes, pageTitle, canonicalUrl } from './lib/routes.js';
import { escapeHtml } from './lib/html.js';
import { pageRenderers } from './render-pages.js';

// All templates refer to files relative to the website root. Rebase those
// references for nested directories, without changing text or SVG fragments.
export function renderDocument(shell, id) {
  const { path, description } = routes[id];
  const prefix = '../'.repeat(path.split('/').filter(Boolean).length);
  const title = escapeHtml(pageTitle(id));
  const desc = escapeHtml(description);
  const url = canonicalUrl(id);
  const marker = '<main id="site-content"></main>';
  if (!shell.includes(marker)) throw new Error('Page prerender target missing');
  const page = '<main id="site-content"><div class="page active" id="page-' + id + '">' +
    String(pageRenderers[id]()) + '</div></main>';
  return shell.replace(marker, () => page)
    .replace(/<title>[^<]*<\/title>/, () => '<title>' + title + '</title>')
    .replace(/((?:name="(?:description|twitter:description)"|property="og:description") content=")[^"]*"/g, (_, start) => start + desc + '"')
    .replace(/((?:name="twitter:title"|property="og:title") content=")[^"]*"/g, (_, start) => start + title + '"')
    .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*"/g, (_, start) => start + url + '"')
    .replace(/(\b(?:href|src)=")(\.\/|images\/|src\/)([^"]*)"/g, (_, start, kind, rest) =>
      start + (prefix || './') + (kind === './' ? '' : kind) + rest + '"');
}

export function renderSitemap() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.keys(routes).map(id => '  <url><loc>' + canonicalUrl(id) + '</loc></url>').join('\n') +
    '\n</urlset>\n';
}
