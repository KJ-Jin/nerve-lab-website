import { html, paragraphs } from '../lib/html.js';

/** Top-of-page banner: small eyebrow label, page title, optional intro text. */
export function PageBanner({ eyebrow = '', title, intro = '', breadcrumbOnly = false }) {
  if (breadcrumbOnly) {
    // The breadcrumb itself is the visible semantic h1 on detail pages.
    // Avoid repeating the page name in a second white heading or description.
    return html`
      <section class="page-banner page-banner--breadcrumb-only shell-wide">
        <h1 class="eyebrow eyebrow-title">${eyebrow}</h1>
      </section>
      <div class="thin-rule"></div>
    `;
  }

  return html`
    <section class="page-banner shell-wide">
      <div class="eyebrow">${eyebrow}</div>
      <h1 class="display">${title}</h1>
      ${intro && html`<p class="copy multiline">${paragraphs(intro)}</p>`}
    </section>
    <div class="thin-rule"></div>
  `;
}
