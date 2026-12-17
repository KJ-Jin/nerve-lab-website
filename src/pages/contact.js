import { html } from '../lib/html.js';
import { PageBanner } from '../components/page-banner.js';
import { ArrowIcon } from '../components/arrow-icon.js';
import content from '../content/contact.js';

export function ContactPage() {
  const { banner, locations, facultyResearch, recruiting } = content;

  return html`
    ${PageBanner(banner)}

    <section class="shell-wide contact-layout">
      <div class="contact-locations">
        <div class="eyebrow">${locations.eyebrow}</div>
        ${locations.items.map((place) => html`
          <div class="address-block">
            <h2>${place.url
              ? html`<a href="${place.url}" target="_blank" rel="noopener noreferrer">${place.name}</a>`
              : place.name}</h2>
            <p>${place.address}</p>
          </div>
        `)}

        <section class="contact-faculty-research" aria-labelledby="faculty-research-heading">
          <div class="eyebrow" id="faculty-research-heading">${facultyResearch.eyebrow}</div>
          ${facultyResearch.items.map((item) => html`
            <div class="address-block">
              <h2><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name}</a></h2>
              <p>${item.description}</p>
            </div>
          `)}
        </section>
      </div>

      <aside class="contact-recruit">
        <div class="eyebrow">${recruiting.eyebrow}</div>
        <h2>${recruiting.title}</h2>
        <p>${recruiting.text}</p>
        <a class="contact-email-link" href="mailto:${recruiting.email}">${recruiting.email} ${ArrowIcon('up-right')}</a>
      </aside>
    </section>
  `;
}
