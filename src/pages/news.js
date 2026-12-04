import { html } from '../lib/html.js';
import { PageBanner } from '../components/page-banner.js';
import content from '../content/news.js';
import { ArrowIcon } from '../components/arrow-icon.js';
import { NewsGallery } from '../components/news-gallery.js';

export function NewsPage() {
  const { banner, gallery, news, speakingEngagements = [] } = content;

  return html`
    ${PageBanner(banner)}
    ${NewsGallery(gallery)}

    <section class="shell-wide news-wrap">
      ${news.map((item) => html`
        <article class="news-entry">
          <span class="news-date">${item.date}</span>
          <div>
            <h2>${item.title}</h2>
            <p>${item.description}</p>
            ${item.url && html`<a class="text-link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.linkLabel || 'Read more'} ${ArrowIcon('up-right')}</a>`}
          </div>
        </article>
      `)}
    </section>

    ${speakingEngagements.length > 0 && html`
      <section class="shell-wide speaking-engagements" aria-labelledby="speaking-engagements-heading">
        <h2 id="speaking-engagements-heading" class="section-title">Dr. Crowe’s Speaking Engagements</h2>
        ${speakingEngagements.map(talk => {
          const photos = gallery.photos.filter(photo => photo.talkId === talk.id);
          return html`
            <article class="news-entry speaking-engagement">
              <span class="news-date">${talk.date}</span>
              <div>
                <h3>${talk.title}</h3>
                ${talk.session && html`<p class="speaking-session">${talk.session}</p>`}
                <p>${talk.event}<br>${talk.location}</p>
                ${photos.length > 0 && html`
                  <div class="speaking-photos">
                    ${photos.map(photo => html`<figure><img src="${photo.src}" alt="${photo.alt}" loading="lazy" decoding="async"><figcaption>${photo.caption}</figcaption></figure>`)}
                  </div>
                `}
              </div>
            </article>
          `;
        })}
      </section>
    `}

    <section class="shell-wide news-archive-link">
      <div>
        <div class="eyebrow">MORE MOMENTS</div>
        <h2>Gallery Archive</h2>
      </div>
      <a class="text-link" href="#gallery-archive">Explore Gallery Archive ${ArrowIcon('right')}</a>
    </section>
  `;
}
