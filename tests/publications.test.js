import test from 'node:test';
import assert from 'node:assert/strict';

import publicationsContent from '../src/content/publications.js';
import { PublicationsPage, FormatAuthors } from '../src/pages/publications.js';
import { html } from '../src/lib/html.js';

test('all selected publications appear in reverse chronological order', () => {
  const { publications } = publicationsContent;
  assert.equal(publications.length, 49);
  assert.equal(publications[0].year, 'Accepted');
  assert.equal(publications[0].title, 'Sonographic appearance of peri-procedural popliteal fossa nerve injuries');
  const years = publications.filter(p => /^\d{4}$/.test(p.year)).map(p => Number(p.year));
  assert.deepEqual(years, [...years].sort((a,b) => b-a));
  assert.equal(publications.filter(p => p.pmid).length, 44);
  assert.equal(new Set(publications.map(p => p.pmid).filter(Boolean)).size, 44);
});

test('all linked publications show a working destination, with no invented accepted PMID', () => {
  const { publications } = publicationsContent;
  const html = String(PublicationsPage());
  assert.equal((html.match(/class="publication"/g) || []).length, 46);
  assert.equal((html.match(/class="publication publication--accepted"/g) || []).length, 3);
  assert.equal((html.match(/View on PubMed/g) || []).length, 44);
  assert.ok(html.includes('https://doi.org/10.1080/17538068.2021.1994826'));
  assert.ok(html.includes('Accepted for publication'));
  assert.ok(!publications[0].pmid);
});

test('Katie is underlined for both Liu Y and Liu YK without affecting other author names', () => {
  const markup = String(PublicationsPage());
  assert.ok(markup.includes('<u class="pub-katie">Liu Y</u>'));
  assert.ok(markup.includes('<u class="pub-katie">Liu YK</u>'));
  assert.ok(!markup.includes('&lt;u'));
  assert.equal((markup.match(/<u class="pub-katie">/g) || []).length,
    publicationsContent.publications.filter(p => /\bLiu YK?\b/.test(p.authors)).length);
  const escaped = String(html`<span>${FormatAuthors('Liu YK and <script>')}</span>`);
  assert.ok(!escaped.includes('<script>'));
  assert.ok(escaped.includes('&lt;script&gt;'));
});

test('publication citations omit all professional degree suffixes without removing authors', () => {
  const entries = publicationsContent.publications;
  for (const entry of entries) {
    assert.doesNotMatch(entry.authors, /, (?:MD|PhD|MBE)(?:,|$)/);
  }
  const markup = String(PublicationsPage());
  assert.ok(markup.includes('<u class="pub-katie">Liu Y</u>'));
  assert.ok(markup.includes('<u class="pub-katie">Liu YK</u>'));
  assert.ok(markup.includes('Mauch JT'));
  assert.ok(markup.includes('Crowe CS'));
  assert.ok(!markup.includes(', MD'));
  assert.ok(!markup.includes(', PhD'));
  assert.ok(!markup.includes(', MBE'));
});

test('accepted sonographic case report links to the supplied publisher PDF without inventing a PMID', () => {
  const publication = publicationsContent.publications[0];
  assert.equal(publication.title, 'Sonographic appearance of peri-procedural popliteal fossa nerve injuries');
  assert.equal(publication.year, 'Accepted');
  assert.equal(publication.status, 'Accepted for publication');
  assert.equal(publication.pmid, undefined);
  assert.equal(publication.url, 'https://www.painmedicine-casereports.com/current/pdf?article=OTY0&journal=71');
  const page = String(PublicationsPage());
  assert.ok(page.includes('href="https://www.painmedicine-casereports.com/current/pdf?article=OTY0&amp;journal=71"'));
  assert.ok(page.includes('View article PDF'));
  assert.ok(page.includes('Accepted for publication'));
});

test('Crowe citations are included once and submitted work has no invented link', () => {
  const { publications } = publicationsContent;
  assert.equal(publications.filter(p => /\bCrowe CS\b/.test(p.authors)).length, 22);
  assert.equal(new Set(publications.map(p => p.title.toLowerCase())).size, publications.length);
  const submitted = publications.find(p => p.status === 'Submitted for publication');
  assert.ok(submitted);
  assert.equal(submitted.pmid, undefined);
  assert.equal(submitted.url, undefined);
});

test('Every Crowe and PLANeT author citation is underlined', () => {
  const page = String(PublicationsPage());
  for (const [name, count] of [['Crowe CS', 22], ['PLANeT Study Group', 4]]) {
    assert.equal(page.split('<u class="pub-crowe">'+name+'</u>').length - 1, count);
    assert.equal(page.split(name).length - 1, count);
  }
});

test('All clinical PI citations are underlined without changing other authors', () => {
  const names = ['Friedrich JB', 'Friedrich J', 'Bunnell AE', 'Grannan BL', 'Smith SM', 'Morean WM'];
  const page = String(PublicationsPage());
  for (const name of names) {
    const expected = publicationsContent.publications.filter(p => p.authors.split(', ').includes(name)).length;
    assert.equal(page.split('<u class="pub-pi">' + name + '</u>').length - 1, expected);
  }
  const sample = String(html`<span>${FormatAuthors('Friedrich JB, Friedrich J, Bunnell AE, Grannan BL, Smith SM, Morean WM, Smith AB, Dy CJ')}</span>`);
  for (const name of names) assert.ok(sample.includes('<u class="pub-pi">' + name + '</u>'));
  assert.ok(sample.includes(', Smith AB, Dy CJ'));
  assert.ok(!sample.includes('<u class="pub-pi">Smith AB</u>'));
});


test('Three additional PubMed papers underline Bunnell and Grannan where listed', () => {
  const { publications } = publicationsContent;
  const page = String(PublicationsPage());
  for (const pmid of ['43017650', '31452215', '30293624']) {
    const matches = publications.filter(p => p.pmid === pmid);
    assert.equal(matches.length, 1);
    assert.ok(matches[0].authors.split(', ').includes('Bunnell AE'));
    const start = page.indexOf('href="https://pubmed.ncbi.nlm.nih.gov/' + pmid + '/"');
    assert.ok(start >= 0);
    const card = page.slice(start, page.indexOf('</a>', start));
    assert.ok(card.includes('<u class="pub-pi">Bunnell AE</u>'));
    if (pmid === '43017650') assert.ok(card.includes('<u class="pub-pi">Grannan BL</u>'));
  }
});


test('Friedrich additions include the PubMed article and in-press chapter exactly once', () => {
  const { publications } = publicationsContent;
  const article = publications.filter(p => p.pmid === '38980234');
  const chapter = publications.filter(p => p.title === 'Tendon transfers for low median nerve palsy');
  assert.equal(article.length, 1);
  assert.equal(chapter.length, 1);
  assert.equal(chapter[0].year, 'In press');
  assert.equal(chapter[0].status, 'In press');
  assert.equal(chapter[0].pmid, undefined);
  assert.equal(chapter[0].url, undefined);
  const markup = String(PublicationsPage());
  const start = markup.indexOf('href="https://pubmed.ncbi.nlm.nih.gov/38980234/"');
  assert.ok(start >= 0);
  const card = markup.slice(start, markup.indexOf('</a>', start));
  assert.ok(card.includes('<u class="pub-pi">Friedrich J</u>'));
  assert.ok(card.includes('<u class="pub-crowe">PLANeT Study Group</u>'));
  assert.ok(markup.includes('Wang F, Kneib C, <u class="pub-pi">Friedrich JB</u>'));
  for (const pmid of ['42147434', '39570220', '35544314', '34262768']) {
    assert.equal(publications.filter(p => p.pmid === pmid).length, 1);
  }
});
