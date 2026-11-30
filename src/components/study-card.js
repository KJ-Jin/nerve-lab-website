import { html, paragraphs } from '../lib/html.js';
import { PlaceholderArt } from './placeholder-art.js';
import { ArrowIcon } from './arrow-icon.js';

const ART_CYCLE = ['axon', 'nmj', 'vascular'];

/** Render exact phrase links without injecting raw HTML into research descriptions. */
function linkedDescription(description, descriptionLinks = {}) {
  let parts = [paragraphs(description)];
  for (const [label, href] of Object.entries(descriptionLinks)) {
    parts = parts.flatMap((part) => {
      if (typeof part !== 'string') return [part];
      const chunks = part.split(label);
      return chunks.flatMap((chunk, i) =>
        i === 0 ? [chunk] : [html`<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`, chunk]
      );
    });
  }
  return parts;
}


/** One study / project on a research area page. Image and text sides alternate. */
export function StudyCard(study, index, { showNumber = true } = {}) {
  const {
    title,
    subtitle,
    principalInvestigator,
    uwLeadInvestigator,
    sponsor,
    status,
    description,
    descriptionLinks = {},
    questions = [],
    methods,
    sourceUrl,
    trialUrl,
    hideVisual = false,
    image,
    imageAlt,
    caption = '',
    art = ART_CYCLE[index % 3],
  } = study;

  return html`
    <article class="project${hideVisual ? ' project--text-only' : ''}">
      ${!hideVisual && html`
        <div class="project-visual">
          <div class="visual-frame">
            ${image ? html`<img src="${image}" alt="${imageAlt || title}">` : PlaceholderArt(art)}
          </div>
          <p class="image-note">${caption}</p>
        </div>
      `}
      <div class="project-content${showNumber ? '' : ' project-no-index'}">
        ${showNumber && html`<span class="project-index">${String(index + 1).padStart(2, '0')}</span>`}
        <h3>${trialUrl
          ? html`<a class="study-title-link" href="${trialUrl}" target="_blank" rel="noopener noreferrer">${title}</a>`
          : title}</h3>
        ${subtitle && html`<p class="project-subtitle">${subtitle}</p>`}
        ${principalInvestigator && html`
          <p class="study-pi"><span class="study-pi-label">Principal Investigator:</span> <span class="study-pi-name">${principalInvestigator}</span></p>
        `}
        ${uwLeadInvestigator && html`
          <p class="study-pi study-pi--uw-lead"><span class="study-pi-label">UW Lead Investigator:</span> <span class="study-pi-name">${uwLeadInvestigator}</span></p>
        `}
        ${sponsor && html`
          <p class="study-pi study-sponsor"><span class="study-pi-label">Sponsor:</span> <span class="study-pi-name">${sponsor}</span></p>
        `}
        ${status && html`<p class="study-status">${status}</p>`}
        <p class="copy multiline">${linkedDescription(description, descriptionLinks)}</p>
        ${trialUrl && html`<a class="study-source study-trial-link" href="${trialUrl}" target="_blank" rel="noopener noreferrer">View trial details on ClinicalTrials.gov ${ArrowIcon('up-right')}</a>`}
        ${questions.length > 0 && html`
          <h4>Questions we explore</h4>
          <ul class="question-list">${questions.map((q) => html`<li>${q}</li>`)}</ul>
        `}
        ${methods && html`<p class="method-note">${methods}</p>`}
        ${sourceUrl && html`<a class="study-source" href="${sourceUrl}" target="_blank" rel="noopener noreferrer">Research source ${ArrowIcon('up-right')}</a>`}
      </div>
    </article>
  `;
}
