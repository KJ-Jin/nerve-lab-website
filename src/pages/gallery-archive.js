import { html } from '../lib/html.js';
import { PageBanner } from '../components/page-banner.js';
import content from '../content/news.js';
import { getArchivedPhotos } from '../lib/news-photos.js';
import { ArrowIcon } from '../components/arrow-icon.js';

/** Link an approved organization name without injecting raw HTML into captions. */
function ArchiveCaption(photo) {
  const label = photo.captionLinkText;
  const url = photo.captionLinkUrl;
  if (!label || !url || !photo.caption.includes(label)) return html`${photo.caption}`;
  const pieces = photo.caption.split(label);
  return html`${pieces.map((part, index) => html`${index > 0 && html`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`}${part}`)}`;
}

/** Archive sections preserve newest-first order within each category. */
function ArchiveSection(title, id, photos) {
  if (!photos.length) return '';
  return html`
    <section class="gallery-archive-section" aria-labelledby="${id}">
      <h2 class="team-heading" id="${id}">${title}</h2>
      <div class="gallery-archive-grid">
        ${photos.map(photo => html`
          <figure class="gallery-archive-card">
            <img src="${photo.src}" alt="${photo.alt || photo.caption}" loading="lazy" decoding="async">
            <figcaption>
              ${photo.date && html`<span class="news-gallery-date">${photo.date}</span>`}
              <span>${ArchiveCaption(photo)}</span>
            </figcaption>
          </figure>
        `)}
      </div>
    </section>
  `;
}

/** #gallery-archive — team gatherings first; archived faculty presentations retain their event captions. */
export function GalleryArchivePage(gallery = content.gallery) {
  const photos = getArchivedPhotos(gallery);
  const team = photos.filter(photo => photo.archiveCategory === 'team');
  const presentations = photos.filter(photo => photo.archiveCategory !== 'team');
  return html`
    ${PageBanner({ title: 'Gallery Archive' })}
    <section class="shell-wide gallery-archive-wrap">
      ${ArchiveSection('Team Photos', 'archive-team-photos', team)}
      ${ArchiveSection('Featured Presentations', 'archive-featured-presentations', presentations)}
      <a class="text-link gallery-archive-back" href="#news">Back to News ${ArrowIcon('right')}</a>
    </section>
  `;
}
