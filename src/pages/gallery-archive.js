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

/** #gallery-archive — older photos plus selected archived photos with their captions. */
export function GalleryArchivePage(gallery = content.gallery) {
  const photos = getArchivedPhotos(gallery);
  return html`
    ${PageBanner({ title: 'Gallery Archive' })}
    <section class="shell-wide gallery-archive-wrap">
      ${photos.length
        ? html`<div class="gallery-archive-grid">
            ${photos.map((photo) => html`
              <figure class="gallery-archive-card">
                <img src="${photo.src}" alt="${photo.alt || photo.caption}" loading="lazy" decoding="async">
                ${photo.archiveOnly && html`
                  <figcaption>
                    ${photo.date && html`<span class="news-gallery-date">${photo.date}</span>`}
                    <span>${ArchiveCaption(photo)}</span>
                  </figcaption>
                `}
              </figure>
            `)}
          </div>`
        : ''}
      <a class="text-link gallery-archive-back" href="#news">Back to News ${ArrowIcon('right')}</a>
    </section>
  `;
}
