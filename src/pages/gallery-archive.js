import { html } from '../lib/html.js';
import { PageBanner } from '../components/page-banner.js';
import content from '../content/news.js';
import { getArchivedPhotos, getNewsPhotos } from '../lib/news-photos.js';
import { ArrowIcon } from '../components/arrow-icon.js';

/** Link an approved organization name without injecting raw HTML into captions. */
function ArchiveCaption(photo) {
  const label = photo.captionLinkText;
  const url = photo.captionLinkUrl;
  if (!label || !url || !photo.caption.includes(label)) return html`${photo.caption}`;
  const pieces = photo.caption.split(label);
  return html`${pieces.map((part, index) => html`${index > 0 && html`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`}${part}`)}`;
}

/** A featured card starts when any photo of that talk enters the archive.
 * Include companion images even while they remain in Recent Happenings. */
function PresentationCards(archived, allPhotos) {
  const groups = new Set();
  return archived.flatMap(photo => {
    const key = photo.archiveGroup;
    if (!key) return [{ photo, images: [photo] }];
    if (groups.has(key)) return [];
    groups.add(key);
    const images = allPhotos.filter(p => p.archiveCategory !== 'team' && p.archiveGroup === key);
    return [{ photo, images }];
  });
}

/** Archive sections preserve newest-first order and share one caption per card. */
function ArchiveSection(title, id, cards) {
  if (!cards.length) return '';
  return html`
    <section class="gallery-archive-section" aria-labelledby="${id}">
      <h2 class="team-heading" id="${id}">${title}</h2>
      <div class="gallery-archive-grid">
        ${cards.map(({ photo, images }) => html`
          <figure class="gallery-archive-card" data-photo-count="${images.length}">
            <div class="gallery-archive-images">
              ${images.map((image, index) => html`<img data-archive-slide src="${image.src}" alt="${image.alt || image.caption}" loading="lazy" decoding="async" ${index > 0 && html`hidden`}>`)}
              ${images.length > 1 && html`
                <button type="button" class="archive-photo-arrow archive-photo-previous" data-archive-previous aria-label="Previous presentation photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 5-7 7 7 7"/></svg></button>
                <button type="button" class="archive-photo-arrow archive-photo-next" data-archive-next aria-label="Next presentation photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg></button>
                <span class="archive-photo-counter" data-archive-counter aria-live="polite">1 / ${images.length}</span>
              `}
            </div>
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

/** #gallery-archive — team gatherings first, followed by grouped faculty presentations. */
export function GalleryArchivePage(gallery = content.gallery) {
  const photos = getArchivedPhotos(gallery);
  const team = photos.filter(photo => photo.archiveCategory === 'team').map(photo => ({ photo, images: [photo] }));
  const presentations = PresentationCards(photos.filter(photo => photo.archiveCategory !== 'team'), getNewsPhotos(gallery));
  return html`
    ${PageBanner({ title: 'Gallery Archive' })}
    <section class="shell-wide gallery-archive-wrap">
      ${ArchiveSection('Team Highlights', 'archive-team-photos', team)}
      ${ArchiveSection('Featured Presentations', 'archive-featured-presentations', presentations)}
      <a class="text-link gallery-archive-back" href="./news/">Back to News ${ArrowIcon('right')}</a>
    </section>
  `;
}
