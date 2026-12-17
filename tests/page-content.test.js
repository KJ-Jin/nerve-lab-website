import test from 'node:test';
import assert from 'node:assert/strict';

import { NewsPage } from '../src/pages/news.js';
import newsContent from '../src/content/news.js';
import { PublicationsPage } from '../src/pages/publications.js';
import { TeamPage } from '../src/pages/team.js';
import { ResearchAreaPage } from '../src/pages/research-area.js';
import basic from '../src/content/research-basic.js';
import translational from '../src/content/research-translational.js';

test('News, Publications and Team use the requested page headings', () => {
  const news = String(NewsPage());
  const publications = String(PublicationsPage());
  const team = String(TeamPage());
  assert.match(news, /<h1 class="display">News<\/h1>/);
  assert.ok(!news.includes('FROM THE LAB'));
  assert.ok(!news.includes('Selected updates and milestones from the Liu Lab'));

  assert.match(publications, /<h1 class="display">Publications<\/h1>/);
  assert.ok(!publications.includes('SELECTED WORK'));

  assert.match(team, /<h1 class="display">The Team<\/h1>/);
  assert.ok(!team.includes('THE LAB'));
  assert.ok(team.includes('Basic Science Lab Team'));
  assert.ok(team.includes('images/team/basic-science-team.webp'));
  assert.ok(!team.includes('Our Team'));
  assert.ok(!team.includes('TOGETHER IN RESEARCH'));
});

test('Research and Team detail pages use a bold purple breadcrumb as the only visible heading', async () => {
  const { TeamGroupPage } = await import('../src/pages/team-group.js');
  const { default: team } = await import('../src/content/team.js');
  const { default: clinical } = await import('../src/content/research-clinical.js');
  const { readFileSync } = await import('node:fs');
  const detailPages = [
    ['RESEARCH', 'BASIC SCIENCE', String(ResearchAreaPage(basic))],
    ['RESEARCH', 'CLINICAL STUDIES', String(ResearchAreaPage(clinical))],
    ['TEAM', 'BASIC SCIENCE LAB TEAM', String(TeamGroupPage(team.groups.find(g => g.id === 'basic')))],
    ['TEAM', 'CLINICAL RESEARCH TEAM', String(TeamGroupPage(team.groups.find(g => g.id === 'clinical')))],
  ];
  for (const [section, label, page] of detailPages) {
    assert.ok(page.includes('class="page-banner page-banner--breadcrumb-only shell-wide"'));
    assert.ok(page.includes('<h1 class="eyebrow eyebrow-title">'));
    assert.ok(page.includes(section));
    assert.ok(page.includes(label));
    assert.ok(!page.includes('<h1 class="display">'));
    assert.equal((page.match(/<h1\b/g) || []).length, 1, 'exactly one visible heading');
  }
  assert.ok(!detailPages[0][2].includes('Overview of basic science research.'));
  assert.ok(!detailPages[1][2].includes('Learn about our team’s current research studies'));
  const style = readFileSync(new URL('../src/styles/components/page-banner.css', import.meta.url), 'utf8');
  assert.ok(style.includes('font: 800 clamp(18px, 1.65vw, 22px)/1.45 var(--sans)'));
  assert.ok(style.includes('color: #eddefc;'));
  assert.ok(style.includes('color: var(--uw-lavender);'));
  assert.ok(style.includes('color: #937ca9;'));
});

test('Translational Research page shows its title without draft projects or empty placeholders', () => {
  const page = String(ResearchAreaPage(translational));
  assert.match(page, /<h1 class="display">Translational Research<\/h1>/);
  assert.ok(!page.includes('Connecting discoveries in nerve biology'));
  assert.ok(!page.includes('class="project"'));
  assert.ok(!page.includes('class="collaborator-section"'));
  assert.ok(!page.includes('Studies for this category are being prepared.'));
  assert.ok(!page.includes('Collaborator profiles will be added here.'));
});

test('Lab News includes external trial announcements and the locally hosted Vitals PDF', () => {
  const news = String(NewsPage());
  assert.match(news, /checkpointsurgical\.com\/news\/harborview-medical-center-fastr-ten-study-site/);
  assert.match(news, /businesswire\.com\/news\/home\/20251002748937/);
  assert.match(news, /images\/news\/optimizing-peripheral-nerve-injury-care\.pdf/);
  assert.ok(news.indexOf('FEBRUARY 2026') < news.indexOf('OCTOBER 2025'));
  assert.ok(news.includes('Optimizing Peripheral Nerve Injury Care'));
  assert.ok(news.includes('Read PDF'));
  assert.ok(news.indexOf('OCTOBER 2024') < news.indexOf('JANUARY 2024'));
  assert.ok(!news.includes('Access may require a UW Medicine login'));
});

test('Lab News lists both Goldner awards and the 2024 ASSH basic science grant', () => {
  const news = String(NewsPage());
  const goldnerUrl = 'https://www.assh.org/annualmeeting/general-information/awards';
  const afshUrl = 'https://afsh.assh.org/s/basic-science-grants';
  assert.equal(news.split(goldnerUrl).length - 1, 2);
  assert.ok(news.includes(afshUrl));
  assert.ok(news.includes('Dr. Liu receives ASSH Goldner Award for basic science research'));
  assert.ok(news.includes('Dr. Yusha Katie Liu received the 2026 J. Leonard Goldner Pioneer Research Award'));
  assert.ok(news.includes('the highest ranking basic science research grant application'));
  assert.ok(news.includes('Induced Pluripotent Stem Cells to Model the Neuromuscular Junction.'));
  assert.equal(newsContent.news[0].url, goldnerUrl, 'Keep the original Read More destination');
  assert.ok(news.includes('Dr. Crowe receives ASSH Goldner Award for clinical research'));
  assert.ok(news.includes('the highest ranking clinical research grant application'));
  assert.ok(news.includes('Electrodiagnostic Features of Hyperselective Neurectomy in the Spastic Upper Limb'));
  assert.equal(newsContent.news[1].url, goldnerUrl, 'Crowe Read More remains unchanged');
  assert.ok(news.includes('Patterned Microvascular Patches to Promote Angiogenesis in Nerve Surgery'));
  assert.equal(newsContent.news.filter(item => item.title.includes('Goldner Award') && item.date === 'OCTOBER 2026').length, 2);
  assert.ok(news.includes('Dr. Liu receives ASSH basic science grant funding'));
  assert.ok(news.includes('Dr. Sam Rayner'));
  assert.ok(news.includes('2024 American Society for Surgery of the Hand basic science grant'));
  assert.equal(newsContent.news.find(item => item.title === 'Dr. Liu receives ASSH basic science grant funding')?.url, afshUrl);
});

test('June 2026 Crowe teaching award and Jain neuroma grant appear in chronological order', () => {
  const page = String(NewsPage());
  assert.ok(page.includes('Dr. Crowe honored with Educator of the Year award'));
  assert.ok(page.includes('inaugural Educator of the Year by the University of Washington Hand and Microvascular Surgery Fellowship'));
  assert.ok(page.includes('NIH funding supports collaborative neuroma research'));
  assert.ok(page.includes('NIH R03 grant through the HEAL Initiative'));
  assert.ok(page.includes('role of T cells in painful human neuromas'));
  const titles = newsContent.news.map(item => item.title);
  const i1 = titles.indexOf('Dr. Crowe honored with Educator of the Year award');
  const i2 = titles.indexOf('NIH funding supports collaborative neuroma research');
  assert.equal(i1, 3);
  assert.equal(i2, 5);
  assert.equal(newsContent.news[i1].date, 'JUNE 2026');
  assert.equal(newsContent.news[i2].date, 'JUNE 2026');
  assert.ok(!('url' in newsContent.news[i1]), 'Do not invent an external Read More link');
  assert.ok(!('url' in newsContent.news[i2]), 'Do not invent an external Read More link');
  assert.equal(newsContent.news[6].date, 'MAY 2026');
  assert.equal(newsContent.news[7].date, 'FEBRUARY 2026');
});

test('News photo carousel stays hidden until real event photos with captions exist', async () => {
  const { NewsGallery } = await import('../src/components/news-gallery.js');
  assert.equal(String(NewsGallery({photos: []})), '');
  assert.equal(String(NewsGallery({photos: [{src:'images/news/events/test.jpg'}]})), '');
  const gallery = String(NewsGallery({intervalMs: 6000, photos: [
    {src:'images/news/events/a.jpg', alt:'Lab group', caption:'Nerve Lab annual gathering', date:'October 2026'},
    {src:'images/news/events/b.jpg', alt:'Conference award', caption:'Award ceremony'},
  ]}));
  assert.ok(gallery.includes('Recent Happenings'));
  assert.ok(gallery.includes('data-news-gallery'));
  assert.equal((gallery.match(/data-news-gallery-slide/g) || []).length, 2);
  assert.ok(gallery.includes('data-position="center"'));
  assert.ok(gallery.includes('data-position="next"'));
  assert.equal((gallery.match(/data-news-gallery-caption/g) || []).length, 2);
  assert.equal((gallery.match(/data-news-gallery-dot=/g) || []).length, 2);
  assert.ok(gallery.includes('Previous photo'));
  assert.ok(gallery.includes('Next photo'));
  assert.ok(gallery.includes('Pause automatic photo rotation'));
  assert.ok(gallery.includes('Nerve Lab annual gathering'));
  assert.ok(gallery.includes('October 2026'));
  const one = String(NewsGallery({photos: [{src:'images/news/events/a.jpg',caption:'A moment'}]}));
  assert.ok(!one.includes('data-news-gallery-next'));
  const liveNews = String(NewsPage());
  assert.ok(liveNews.includes('data-news-gallery'));
  for (const [fileName, caption] of [
    ['aanem-2026.jpg', 'Surgical Strategies for Functional Upper Extremity Reconstruction After Spinal Cord Injury'],
    ['assh-2026-presentation.jpg', 'CCC15: Adult Brachial Plexus Reconstruction'],
  ]) {
    assert.ok(liveNews.includes(fileName), `Missing ${fileName}`);
    assert.ok(liveNews.includes(caption), `Missing caption: ${caption}`);
  }
  assert.ok(!liveNews.includes('cats-eating-together.webp'));
  assert.ok(!liveNews.includes('cat-on-tree.webp'));
  assert.ok(!liveNews.includes('close-up-cat.webp'));
  assert.equal((liveNews.match(/data-news-gallery-slide/g) || []).length, 9);
  assert.equal((liveNews.match(/data-news-gallery-caption/g) || []).length, 9);
  assert.ok(liveNews.includes('data-position="previous"'));
  assert.equal((liveNews.match(/data-news-gallery-dot=/g) || []).length, 9);
  assert.ok(!liveNews.includes('assh-2026-panel.jpg'));
});

test('News page has its own reduced banner spacing without changing other page banners', async () => {
  const { readFileSync } = await import('node:fs');
  const newsCSS = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  assert.match(newsCSS, /#page-news \.page-banner\s*\{[^}]*padding-top:\s*43px;/);
  assert.match(newsCSS, /#page-news \.page-banner\s*\{[^}]*padding-bottom:\s*36px;/);
  assert.match(newsCSS, /#page-news \.page-banner \.eyebrow:empty/);
});

test('centered News photo is visibly larger than both faded side previews', async () => {
  const { readFileSync } = await import('node:fs');
  const newsCSS = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  assert.match(newsCSS, /\.news-gallery-slide\[data-position="center"\]\s*\{[^}]*width:\s*60%;/);
  assert.match(newsCSS, /\.news-gallery-slide\[data-position="previous"\]\s*\{[^}]*width:\s*17%;[^}]*top:\s*11%;/);
  assert.match(newsCSS, /\.news-gallery-slide\[data-position="next"\]\s*\{[^}]*width:\s*17%;[^}]*top:\s*11%;/);
});

test('Home page uses updated research and innovation heading without NDRG', async () => {
  const { HomePage } = await import('../src/pages/home.js');
  const { readFileSync } = await import('node:fs');
  const home = String(HomePage());
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/styles/pages/home.css', import.meta.url), 'utf8');
  assert.ok(home.includes('Advancing Care Through Research &amp; Innovation'));
  assert.ok(!home.includes('Welcome to the Nerve Lab!'));
  assert.ok(!home.includes('NDRG'));
  assert.ok(home.includes('UNIVERSITY OF WASHINGTON'));
  assert.ok(index.includes('images/brand/nerve-injury-research-logo.jpg'));
  assert.ok(!index.includes('images/brand/institute-logo.jpg'));
  assert.ok(!index.includes('UNIVERSITY OF WASHINGTON  /  ISCRM'));
  assert.match(css, /font-size:\s*clamp\(24px, 2\.8125vw, 42\.75px\)/);
  assert.match(css, /font-size:\s*clamp\(24px, 3\.4875vw, 36\.75px\)/);
  assert.match(css, /font-size:\s*clamp\(21\.75px, 5\.625vw, 29\.25px\)/);
});

test('News gallery captions use Dr. Liu talk descriptions and retain session details', async () => {
  const { default: news } = await import('../src/content/news.js');
  assert.equal(news.gallery.photos.length, 14, 'All existing photos plus Dr. Grannan’s presentation');
  const photos = news.gallery.photos.filter(photo => photo.caption.startsWith('Dr. Liu speaks on “'));
  assert.equal(photos.length, 4);
  for (const photo of photos) {
    assert.ok(photo.caption.startsWith('Dr. Liu speaks on “'));
    assert.ok(photo.caption.includes('at the American '));
    assert.ok(photo.date);
  }
  assert.ok(photos[0].caption.includes('Orlando, FL'));
  assert.ok(photos[1].caption.includes('CCC15: Adult Brachial Plexus Reconstruction'));
  assert.equal(photos[1].caption, photos[2].caption);
  assert.ok(photos[3].caption.includes('Vancouver, BC, Canada'));
});

test('Global footer links the nerve injury donation campaign on every page', async () => {
  const { readFileSync } = await import('node:fs');
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const footer = index.slice(index.indexOf('<footer class="site-footer">'));
  assert.ok(footer.includes('Give hope to patients with nerve injuries'));
  assert.ok(footer.includes('>Donate Now</a>'));
  assert.ok(footer.includes('Northwest Institute for Nerve Injury Research &amp; Innovation'));
  assert.ok(footer.includes('University of Washington · Seattle, Washington'));
  assert.ok(!footer.includes('class="footer-name"'));
  assert.ok(!footer.includes('class="footer-note"'));
  assert.ok(!footer.includes('© 2026 The Liu Lab'));
  for(const href of ['./research/','./team/','./publications/','./news/','./contact/']) {
    assert.ok(footer.includes(`href="${href}"`));
  }
  assert.ok(footer.includes('https://together.uw.edu/campaign/give-hope-to-patients-with-debilitating-nerve-injuries'));
  assert.ok(footer.includes('target="_blank" rel="noopener noreferrer"'));
});

test('Contact page links Northwest Institute for Nerve Injury to the UW Medicine clinic', async () => {
  const { ContactPage } = await import('../src/pages/contact.js');
  const page = String(ContactPage());
  assert.ok(page.includes('https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview'));
  assert.ok(page.includes('Northwest Institute for Nerve Injury at Harborview Medical Center'));
  assert.ok(page.includes('Ninth &amp; Jefferson'));
});

test('News arrows use original colors, while photo dots and link underlines stay gold', async () => {
  const { readFileSync } = await import('node:fs');
  const newsCSS = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  const publicationsCSS = readFileSync(new URL('../src/styles/pages/publications.css', import.meta.url), 'utf8');
  assert.match(newsCSS, /\.news-gallery-arrow\s*\{[^}]*color:\s*#b8c9ed;/);
  assert.ok(!newsCSS.includes('.news-entry .text-link .site-arrow'));
  assert.ok(!newsCSS.includes('.news-archive-link .text-link .site-arrow'));
  assert.match(newsCSS, /\.news-gallery-dot\[aria-current="true"\]\s*\{[^}]*background:\s*var\(--uw-gold-muted\)/);
  assert.ok(newsCSS.includes('border-bottom-color: var(--uw-gold-muted)'));
  assert.ok(newsCSS.includes('background: #08080c'));
  assert.match(publicationsCSS, /\.publication \.arrow\s*\{[^}]*color:\s*var\(--uw-gold-muted\)/);
  assert.match(publicationsCSS, /\.pub-pubmed \.site-arrow\s*\{[^}]*color:\s*var\(--uw-gold-muted\)/);
});

test('January 2024 ISCRM introduction uses the updated title and blurb without changing its Read More link', () => {
  const item = newsContent.news.find(entry => entry.date === 'JANUARY 2024');
  assert.equal(item?.title, 'UW ISCRM introduces Dr. Yusha Katie Liu');
  assert.equal(item?.description, 'A profile feature through the UW Institute for Stem Cell and Regenerative Medicine highlights Dr. Liu’s surgeon-scientist career and the research directions of her new laboratory.');
  assert.equal(item?.url, 'https://iscrm.uw.edu/welcome-yusha-katie-liu/');
  assert.ok(String(NewsPage()).includes('UW ISCRM introduces Dr. Yusha Katie Liu'));
});

test('Updated News entries retain their dates, Read More URLs, and chronological order', () => {
  const entries = newsContent.news;
  const byTitle = title => entries.find(item => item.title === title);
  const tietze = byTitle('Award from the John H. Tietze Foundation Trust recognizes Dr. Liu’s research');
  const fast = byTitle('Harborview Medical Center joins FASTR-TEN study and enrolls first patient');
  const neuraptive = byTitle('Neuraptive Therapeutics begins Phase 3 NTX-001 clinical trial');
  const grant = byTitle('Dr. Liu receives ASSH basic science grant funding');
  assert.equal(tietze?.date, 'MAY 2026');
  assert.equal(grant?.date, 'OCTOBER 2024');
  assert.equal(tietze?.url, 'https://iscrm.uw.edu/mark-bothwell-and-yusha-katie-liu-receive-tietze-research-awards/');
  assert.equal(fast?.url, 'https://checkpointsurgical.com/news/harborview-medical-center-fastr-ten-study-site');
  assert.ok(neuraptive?.url.includes('businesswire.com/news/home/20251002748937'));
  assert.equal(grant?.url, 'https://afsh.assh.org/s/basic-science-grants');
  assert.ok(tietze.description.includes('Jaconette L. Tietze Young Scientist Award'));
  assert.ok(tietze.description.includes('Dr. Mark Bothwell, a close collaborator'));
  assert.ok(fast.description.includes('multicenter randomized clinical trial'));
  assert.ok(fast.description.includes('lead investigator of this clinical study at the University of Washington'));
  assert.ok(neuraptive.description.includes('Phase 3 multicenter randomized clinical trial'));
  assert.ok(neuraptive.description.includes('surgical treatment of traumatic upper extremity peripheral nerve injuries'));
  assert.ok(grant.description.includes('Dr. Sam Rayner'));
  const ordered = entries.map(item => item.date);
  const dateValue = value => {
    const [month, year] = value.split(' ');
    return Number(year) * 12 + ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'].indexOf(month);
  };
  assert.ok(ordered.every((value, i) => i === 0 || dateValue(ordered[i - 1]) >= dateValue(value)), 'News must remain reverse chronological');
  const markup = String(NewsPage());
  assert.ok(markup.includes('MAY 2026'));
  assert.ok(markup.includes('OCTOBER 2024'));
});


test('New NIH awards appear in the requested order with supplied descriptions', () => {
  const entries = newsContent.news;
  const page = String(NewsPage());
  const liu = {"date":"JUNE 2026","title":"Dr. Liu awarded NIH grant to examine surface EMG-driven rehabilitation for nerve injury","description":"Dr. Yusha Katie Liu received an NIH early career R03 grant through the National Center for Medical Rehabilitation Research to conduct a two-center randomized clinical trial using surface EMG biofeedback to accelerate functional recovery after peripheral nerve surgery."};
  const grannan = {"date":"JANUARY 2023","title":"Dr. Grannan is named 2023 Neurosurgeon Research Career Development Program Scholar","description":"Dr. Benjamin Grannan has been selected to receive a highly competitive K12 award funded by the National Institutes of Health. This premier career development grant supports top early-career academic neurosurgeons nationwide as they establish independent, high-impact research programs."};
  assert.deepEqual(entries[4], liu);
  assert.deepEqual(entries.at(-1), grannan);
  assert.equal(entries[3].title, 'Dr. Crowe honored with Educator of the Year award');
  assert.equal(entries[5].title, 'NIH funding supports collaborative neuroma research');
  for (const item of [liu, grannan]) {
    assert.ok(page.includes(item.title));
    assert.ok(page.includes(item.description));
  }
});


test('Crowe talks are date-aligned with real uploaded photos and remain newest first', async () => {
  const { readFileSync } = await import('node:fs');
  const { speakingEngagements, gallery } = newsContent;
  assert.equal(speakingEngagements.length, 12);
  const ids = speakingEngagements.map(t => t.id);
  assert.deepEqual(ids, [...ids].sort().reverse());
  const photos = gallery.photos.filter(p => p.talkId);
  assert.equal(photos.length, 7);
  const expected = {"images/news/events/crowe-2026-10-16-pstm-presentation.webp":"2026-10-16","images/news/events/crowe-2026-10-16-pstm-colleagues.webp":"2026-10-16","images/news/events/crowe-2026-10-09-cadaver-course.webp":"2026-10-09","images/news/events/crowe-2026-09-16-assh.webp":"2026-09-16","images/news/events/crowe-2026-09-06-ascip.webp":"2026-09-06","images/news/events/crowe-2026-05-21-dublin-presentation.webp":"2026-05-21","images/news/events/crowe-2026-05-22-dublin-colleagues.webp":"2026-05-21"};
  const page = String(NewsPage());
  for (const photo of photos) {
    assert.equal(photo.talkId, expected[photo.src]);
    assert.ok(ids.includes(photo.talkId));
    assert.ok(readFileSync(new URL('../'+photo.src, import.meta.url)).length > 3000);
  }
  assert.ok(!page.includes('Dr. Crowe’s Speaking Engagements'));
  assert.ok(!page.includes('class="shell-wide speaking-engagements"'));
  assert.ok(page.includes('class="shell-wide news-archive-link"'));
  const { GalleryArchivePage } = await import('../src/pages/gallery-archive.js');
  const archive = String(GalleryArchivePage(gallery));
  for (const photo of photos) {
    assert.ok((photo.archiveOnly ? archive : page).includes(photo.src), 'Keep Crowe’s photos in the appropriate gallery');
    if (photo.archiveOnly) assert.ok(!page.includes(photo.src));
  }
});


test('Gallery Archive callout preserves the shared logo-aligned shell padding', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  const rules = css.match(/\.news-archive-link\s*\{([^}]+)\}/)[1];
  assert.match(rules, /padding-block:\s*30px;/);
  assert.doesNotMatch(rules, /\bpadding\s*:/);
  assert.ok(String(NewsPage()).includes('class="shell-wide news-archive-link"'));
});


test('Gallery Archive callout has no More Moments eyebrow', () => {
  const page = String(NewsPage());
  assert.ok(!page.includes('MORE MOMENTS'));
  assert.ok(page.includes('<h2>Gallery Archive</h2>'));
  assert.ok(page.includes('Explore Gallery Archive'));
});


test('New faculty honors are placed in the requested order with their source links', () => {
  const entries = newsContent.news;
  const page = String(NewsPage());
  for (const [index, title, url] of [
    [2, 'Dr. Smith named AAPM&R 2026 Innovator & Influencer', 'https://rehab.washington.edu/news-and-events/smith-named-aapm-and-r-2026-innovator-and-influencer/'],
    [8, 'Dr. Friedrich selected for leadership role on ASSH Council', 'https://www.assh.org/s/about/council'],
    [10, 'Dr. Friedrich honored with 2025 ACGME Parker J. Palmer Courage to Teach Award', 'https://www.acgme.org/newsroom/blog/2025/honoring-excellence-q-and-a-with-jeffrey-friedrich-md-mc-facs/'],
    [13, 'Dr. Friedrich appointed as a Director of ABPS', 'https://www.abplasticsurgery.org/about-us/officers-directors/']
  ]) {
    assert.equal(entries[index].title, title);
    assert.equal(entries[index].url, url);
    assert.ok(page.includes(url));
  }
  assert.ok(page.includes('href="https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview" target="_blank" rel="noopener noreferrer">Northwest Institute for Nerve Injury at Harborview Medical Center</a>'));
  assert.ok(page.includes('Management of Severe, Delayed Ulnar Neuropathy'));
  assert.equal(newsContent.gallery.photos[0].date, 'October 16, 2026');
  assert.equal(newsContent.gallery.photos[1].date, 'October 16, 2026');
});


test('Contact includes both faculty research links and descriptions in the existing locations typography', async () => {
  const { ContactPage } = await import('../src/pages/contact.js');
  const { default: contact } = await import('../src/content/contact.js');
  const page = String(ContactPage());
  const heading = '<div class="eyebrow" id="faculty-research-heading">Explore More Research by Our Faculty</div>';
  assert.ok(page.includes(heading));
  assert.ok(page.indexOf(heading) > page.indexOf('850 Republican St., Seattle, WA 98109'));
  assert.ok(page.indexOf(heading) < page.indexOf('class="contact-recruit"'));
  const section = page.slice(page.indexOf(heading), page.indexOf('class="contact-recruit"'));
  assert.equal((section.match(/class="address-block"/g) || []).length, 2);
  assert.ok(section.includes('<h2><a href="https://uwsurgery.org/divisions/plastic-surgery/research/" target="_blank" rel="noopener noreferrer">UW Plastic Surgery Research</a></h2>'));
  assert.ok(section.includes('<h2><a href="https://neurosurgery.uw.edu/research/research-labs/grannan-lab" target="_blank" rel="noopener noreferrer">Grannan Lab, UW Neurological Surgery</a></h2>'));
  for (const { description } of contact.facultyResearch.items) assert.ok(section.includes(description.replaceAll('&', '&amp;')));
});
