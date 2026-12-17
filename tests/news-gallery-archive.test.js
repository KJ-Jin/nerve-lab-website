import test from 'node:test';
import assert from 'node:assert/strict';
import { getRecentPhotos, getArchivedPhotos, MAX_RECENT_PHOTOS } from '../src/lib/news-photos.js';
import { NewsGallery } from '../src/components/news-gallery.js';
import { GalleryArchivePage } from '../src/pages/gallery-archive.js';
import { NewsPage } from '../src/pages/news.js';
import newsContent from '../src/content/news.js';
import { ContactPage } from '../src/pages/contact.js';

const photos = Array.from({ length: 12 }, (_, index) => ({
  src: `images/news/events/photo-${index + 1}.webp`,
  alt: `Photo ${index + 1}`,
  caption: `Event ${index + 1} caption`,
  date: '2026',
}));

test('only nine newest captioned photos appear in carousel, older photos move to archive', () => {
  const gallery = { photos };
  assert.equal(MAX_RECENT_PHOTOS, 9);
  assert.equal(getRecentPhotos(gallery).length, 9);
  assert.equal(getArchivedPhotos(gallery).length, 3);
  assert.equal(getRecentPhotos(gallery)[0].caption, 'Event 1 caption');
  assert.equal(getRecentPhotos(gallery)[8].caption, 'Event 9 caption');
  assert.equal(getArchivedPhotos(gallery)[0].caption, 'Event 10 caption');
  const recent = String(NewsGallery(gallery));
  const archive = String(GalleryArchivePage(gallery));
  assert.equal((recent.match(/data-news-gallery-slide/g) ?? []).length, 9);
  assert.equal((recent.match(/data-news-gallery-dot=/g) ?? []).length, 9);
  assert.equal((recent.match(/data-news-gallery-caption/g) ?? []).length, 9);
  assert.equal((recent.match(/data-position="center"/g) ?? []).length, 1);
  assert.equal((recent.match(/data-position="previous"/g) ?? []).length, 1);
  assert.equal((recent.match(/data-position="next"/g) ?? []).length, 1);
  assert.equal((recent.match(/data-position="hidden"/g) ?? []).length, 6);
  assert.ok(recent.includes('Event 9 caption'));
  assert.ok(!recent.includes('Event 10 caption'));
  assert.equal((archive.match(/class="gallery-archive-card"/g) ?? []).length, 3);
  assert.ok(archive.includes('photo-10.webp'));
  assert.ok(archive.includes('Event 10 caption'));
  assert.ok(!archive.includes('Event 9 caption'));
  assert.equal((archive.match(/<figcaption>/g) || []).length, 3);
  assert.ok(archive.includes('Featured Presentations'));
  assert.ok(!archive.includes('Photos and memories from earlier'));

  assert.ok(archive.includes('Back to News'));
});

test('Archive shows explicitly archived photos without placeholders', () => {
  const archive = String(GalleryArchivePage());
  assert.ok(archive.includes('Gallery Archive'));
  assert.ok(!archive.includes('Older photos will appear here'));
  assert.ok(!archive.includes('Photos and memories from earlier'));
  assert.ok(!archive.includes('class="gallery-archive-intro"'));
  assert.equal((archive.match(/class="gallery-archive-card"/g) ?? []).length, 5);
  assert.ok(archive.includes('assh-2026-panel.jpg'));
  assert.ok(!archive.includes('assh-2025-presentation.jpg'));
  assert.ok(String(NewsPage()).includes('assh-2025-presentation.jpg'));
  assert.ok(archive.includes('crowe-2026-10-16-pstm-colleagues.webp'));
  assert.ok(String(NewsPage()).includes('href="./news/gallery-archive/"'));
});

test('The News navigation dropdown exists and stays distinct from the Research menu', async () => {
  const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
  assert.ok(html.includes('id="news-menu"'));
  assert.ok(html.includes('id="news-dropdown-toggle"'));
  assert.ok(html.includes('id="news-submenu"'));
  assert.ok(html.includes('href="./news/gallery-archive/" data-page="gallery-archive"'));
  assert.ok(html.includes('id="research-dropdown-toggle"'));
  const { readFileSync: read } = await import('node:fs');
  const main = read(new URL('../src/render-pages.js', import.meta.url), 'utf-8');
  assert.ok(main.includes("'gallery-archive': GalleryArchivePage"));
  assert.ok(main.includes("news: NewsPage"));
});

test('News is listed in the global footer, and archive teaser has no descriptive copy', async () => {
  const { readFileSync } = await import('node:fs');
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const footer = index.slice(index.indexOf('<footer class="site-footer">'));
  assert.ok(footer.includes('<a href="./news/">News</a>'));
  assert.ok(footer.indexOf('<a href="./publications/">Publications</a>') < footer.indexOf('<a href="./news/">News</a>'));
  const news = String(NewsPage());
  assert.ok(news.includes('Explore Gallery Archive'));
  assert.ok(!news.includes('Explore earlier lab photos and the stories behind them.'));
});

test('Contact page links University of Washington Nerve Lab to the official site homepage', () => {
  const contact = String(ContactPage());
  assert.ok(contact.includes('<a href="https://kj-jin.github.io/nerve-lab-website/"'));
  assert.ok(contact.includes('University of Washington Nerve Lab</a>'));
});

test('ASSH 2026 panel photo moves to Archive with unchanged caption; podium photo stays in carousel', () => {
  const panel = newsContent.gallery.photos.find(p => p.src === 'images/news/events/assh-2026-panel.jpg');
  const podium = newsContent.gallery.photos.find(p => p.src === 'images/news/events/assh-2026-presentation.jpg');
  assert.ok(panel && podium);
  assert.equal(panel.archiveOnly, true);
  assert.ok(getArchivedPhotos(newsContent.gallery).includes(panel));
  assert.ok(getRecentPhotos(newsContent.gallery).includes(podium));
  assert.ok(!getRecentPhotos(newsContent.gallery).includes(panel));
  assert.equal(getRecentPhotos(newsContent.gallery).length, 9);
  const carousel = String(NewsGallery(newsContent.gallery));
  const archive = String(GalleryArchivePage(newsContent.gallery));
  assert.ok(carousel.includes('assh-2026-presentation.jpg'));
  assert.ok(!carousel.includes('assh-2026-panel.jpg'));
  assert.ok(archive.includes('assh-2026-panel.jpg'));
  assert.ok(archive.includes(panel.caption));
  assert.ok(archive.includes(panel.date));
  assert.equal((archive.match(/<figcaption>/g) || []).length, 5);
});

test('The two nerve clinic anniversary photos remain only in Archive with dates and linked captions', async () => {
  const archive = String(GalleryArchivePage());
  const recent = String(NewsGallery(newsContent.gallery));
  const clinic = 'Northwest Institute for Nerve Injury at Harborview Medical Center';
  const clinicUrl = 'https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview';
  for (const [filename, date] of [
    ['nerve-clinic-two-year-2025.webp', 'October 2025'],
    ['nerve-clinic-launch-2023.webp', 'October 2023'],
  ]) {
    assert.ok(archive.includes(filename), `Archive missing ${filename}`);
    assert.ok(archive.includes(date));
    assert.ok(!recent.includes(filename), `Archive-only photo leaked into carousel: ${filename}`);
  }
  assert.equal((archive.match(/class="gallery-archive-card"/g) || []).length, 5);
  assert.equal((archive.match(/href="https:\/\/www.uwmedicine.org\/locations\/northwest-nerve-injury-harborview"/g) || []).length, 2);
  assert.ok(archive.includes(`>${clinic}</a>`));
  assert.ok(archive.includes('celebrates its two-year anniversary'));
  assert.ok(archive.includes('multidisciplinary team'));
  assert.ok(archive.includes('launches its first clinic'));
  assert.ok(archive.indexOf('nerve-clinic-two-year-2025.webp') < archive.indexOf('assh-2026-panel.jpg'));
  assert.ok(archive.indexOf('nerve-clinic-two-year-2025.webp') < archive.indexOf('nerve-clinic-launch-2023.webp'));
  assert.equal(newsContent.gallery.photos.filter(p=>p.captionLinkUrl === clinicUrl).length, 2);
});

test('Photo dates are 25% larger in News and Archive', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  assert.match(css, /\.news-gallery-date\s*\{[^}]*font:\s*700 12\.5px\/1\.5/);
});


test('October 16 PSTM group photo is archive-only with talk caption', () => {
  const gallery = newsContent.gallery;
  const photo = gallery.photos.find(p => p.src.endsWith('pstm-colleagues.webp'));
  const presentation = gallery.photos.find(p => p.src.endsWith('pstm-presentation.webp'));
  assert.equal(photo.archiveOnly, true);
  assert.equal(photo.caption, "Dr. Crowe at the “Management of Severe, Delayed Ulnar Neuropathy” presentation during Plastic Surgery: The Meeting 2026 in Houston, Texas.");
  assert.equal(photo.date, 'October 16, 2026');
  assert.ok(getArchivedPhotos(gallery).includes(photo));
  assert.ok(!getRecentPhotos(gallery).includes(photo));
  assert.ok(getRecentPhotos(gallery).includes(presentation));
  const archive = String(GalleryArchivePage(gallery));
  assert.ok(archive.includes(photo.src));
  assert.ok(archive.includes(photo.caption));
  assert.ok(!String(NewsPage()).includes(photo.src));
});


test('Dublin group photo is archive-only with talk caption while presentation photos remain recent', () => {
  const gallery = newsContent.gallery;
  const group = gallery.photos.find(p => p.src.endsWith('dublin-colleagues.webp'));
  assert.equal(group.archiveOnly, true);
  assert.equal(group.date, 'May 21, 2026');
  assert.equal(group.caption, "Dr. Crowe at the “Standardized Spasticity Examination and Decision-Making Principles” presentation during the 6th International Symposium on Surgery of the Spastic Upper Limb in Dublin, Ireland.");
  assert.ok(getArchivedPhotos(gallery).includes(group));
  assert.ok(!getRecentPhotos(gallery).includes(group));
  const archive = String(GalleryArchivePage(gallery));
  assert.ok(archive.includes(group.src));
  assert.ok(archive.includes(group.caption));
  const page = String(NewsPage());
  assert.ok(!page.includes(group.src));
  assert.ok(page.includes('crowe-2026-05-21-dublin-presentation.webp'));
  assert.ok(page.includes('assh-2025-presentation.jpg'));
  assert.ok(page.includes('crowe-2026-10-16-pstm-presentation.webp'));
});


test('Team Highlights precede Featured Presentations and both categories retain dates and captions', () => {
  const archive = String(GalleryArchivePage());
  assert.ok(archive.includes('>Team Highlights</h2>'));
  const teamStart = archive.indexOf('id="archive-team-photos"');
  const presentationsStart = archive.indexOf('id="archive-featured-presentations"');
  assert.ok(teamStart >= 0 && presentationsStart > teamStart);
  const team = archive.slice(teamStart, presentationsStart);
  const presentations = archive.slice(presentationsStart);
  assert.equal((team.match(/class="gallery-archive-card"/g) || []).length, 2);
  assert.equal((presentations.match(/class="gallery-archive-card"/g) || []).length, 3);
  for (const filename of ['nerve-clinic-two-year-2025.webp','nerve-clinic-launch-2023.webp']) {
    assert.ok(team.includes(filename));
    assert.ok(!presentations.includes(filename));
  }
  for (const filename of ['crowe-2026-10-16-pstm-colleagues.webp','assh-2026-panel.jpg','crowe-2026-05-22-dublin-colleagues.webp']) {
    assert.ok(presentations.includes(filename));
    assert.ok(!team.includes(filename));
  }
  assert.ok(presentations.indexOf('crowe-2026-10-16-pstm-colleagues.webp') < presentations.indexOf('assh-2026-panel.jpg'));
  assert.ok(presentations.indexOf('assh-2026-panel.jpg') < presentations.indexOf('crowe-2026-05-22-dublin-colleagues.webp'));
  assert.ok(presentations.includes('September 19, 2026'));
  assert.ok(String(NewsPage()).includes('assh-2026-presentation.jpg'));
});

test('Future lab gatherings and rotating presentation overflow automatically enter their archive sections', () => {
  const teamPhoto = {src:'team-lunch.webp', caption:'Lab team lunch', date:'November 2026', archiveOnly:true, archiveCategory:'team'};
  const gallery = {photos:[teamPhoto,...photos]};
  const archive = String(GalleryArchivePage(gallery));
  const section = archive.indexOf('id="archive-featured-presentations"');
  assert.ok(archive.indexOf('team-lunch.webp') < section);
  assert.ok(archive.indexOf('photo-10.webp') > section);
  assert.ok(archive.includes('Lab team lunch'));
  assert.ok(archive.includes('Event 10 caption'));
  assert.equal(getRecentPhotos(gallery).length, 9);
});


test('Each paired presentation has one card and caption, even when a companion remains in the carousel', () => {
  const archive = String(GalleryArchivePage());
  const recent = String(NewsGallery(newsContent.gallery));
  const cards = archive.match(/<figure class="gallery-archive-card"[\s\S]*?<\/figure>/g) || [];
  for (const [a,b] of [
    ['crowe-2026-10-16-pstm-colleagues.webp','crowe-2026-10-16-pstm-presentation.webp'],
    ['assh-2026-panel.jpg','assh-2026-presentation.jpg'],
    ['crowe-2026-05-22-dublin-colleagues.webp','crowe-2026-05-21-dublin-presentation.webp']
  ]) {
    const card = cards.find(c => c.includes(a));
    assert.ok(card && card.includes(b));
    assert.ok(card.includes('data-photo-count="2"'));
    assert.equal((card.match(/<figcaption>/g) || []).length, 1);
    assert.ok(recent.includes(b));
    assert.ok(!recent.includes(a));
    assert.equal(cards.filter(c => c.includes(b)).length, 1);
  }
  const gallery = {photos: newsContent.gallery.photos.map(p => ({...p, archiveOnly:true}))};
  const allArchived = String(GalleryArchivePage(gallery));
  assert.equal((allArchived.match(/data-photo-count="2"/g) || []).length, 3);
  assert.equal((allArchived.match(/class="gallery-archive-card"/g) || []).length, 11);
});


test('Archive multi-photo cards show one photo at a time with independent manual controls', async () => {
  const { initArchiveCarousels } = await import('../src/lib/archive-carousel.js');
  const { readFileSync } = await import('node:fs');
  const archive = String(GalleryArchivePage());
  const cards = archive.match(/<figure class="gallery-archive-card"[\s\S]*?<\/figure>/g) || [];
  for (const card of cards) {
    const multi = card.includes('data-photo-count="2"');
    assert.equal(card.includes('data-archive-next'), multi);
    assert.equal(card.includes('data-archive-previous'), multi);
    assert.equal((card.match(/decoding="async" hidden/g) || []).length, multi ? 1 : 0);
  }
  const makeCard = count => {
    const slides = Array.from({length:count}, () => ({hidden:false}));
    const control = () => ({addEventListener(type, fn) { this[type] = fn; }});
    const previous = control(), next = control(), counter = {textContent:''};
    return {slides, previous, next, counter, querySelectorAll: () => slides,
      querySelector: selector => ({'[data-archive-previous]':previous,'[data-archive-next]':next,'[data-archive-counter]':counter})[selector],
      addEventListener(type, fn) { this[type] = fn; }};
  };
  const a = makeCard(3), b = makeCard(2);
  initArchiveCarousels({querySelectorAll: () => [a,b]});
  assert.deepEqual(a.slides.map(s=>s.hidden), [false,true,true]);
  a.next.click();
  assert.deepEqual(a.slides.map(s=>s.hidden), [true,false,true]);
  assert.equal(a.counter.textContent,'2 / 3');
  assert.deepEqual(b.slides.map(s=>s.hidden), [false,true]);
  a.previous.click();
  a.previous.click();
  assert.equal(a.counter.textContent,'3 / 3');
  a.next.click();
  assert.equal(a.counter.textContent,'1 / 3');
  b.keydown({key:'ArrowRight', preventDefault(){}});
  assert.equal(b.counter.textContent,'2 / 2');
  const css = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  assert.ok(!css.includes('.gallery-archive-card:not([data-photo-count="1"])'));
  assert.match(css,/\.gallery-archive-images img\[hidden\]\s*\{\s*display: none;/);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(main.includes('initArchiveCarousels();'));
});


test('Archive carousel arrows are plain chevrons without circular borders or movement on interaction', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/pages/news.css', import.meta.url), 'utf8');
  const rule = css.match(/\.archive-photo-arrow\s*\{([^}]+)\}/)[1];
  assert.match(rule, /border:\s*0;/);
  assert.match(rule, /border-radius:\s*0;/);
  assert.match(rule, /background:\s*transparent;/);
  assert.match(rule, /transform:\s*none;/);
  assert.match(rule, /transition:\s*none;/);
  const page = String(GalleryArchivePage());
  assert.ok(page.includes('d="m15 5-7 7 7 7"'));
  assert.ok(page.includes('d="m9 5 7 7-7 7"'));
});


test('Dr. Grannan’s April 17 OHSU talk appears in chronological order with the supplied original photo and caption', async () => {
  const { readFileSync } = await import('node:fs');
  const { createHash } = await import('node:crypto');
  const src = 'images/news/events/grannan-2026-04-17-ohsu.webp';
  const recent = getRecentPhotos(newsContent.gallery);
  const index = recent.findIndex(p => p.src === src);
  assert.equal(index, 7);
  assert.equal(recent[index - 1].date, 'May 21, 2026');
  assert.equal(recent[index].date, 'April 17, 2026');
  assert.equal(recent[index + 1].date, 'October 9, 2025');
  assert.equal(recent[index].caption, 'Dr. Grannan speaks on “Nerve Transfer Surgery for Nerve Injury” at the OHSU Stereotactic and Functional Neurosurgery Course in Portland, OR.');
  const page = String(NewsPage());
  assert.ok(page.includes(src));
  assert.ok(page.includes(recent[index].caption));
  assert.ok(page.includes('April 17, 2026'));
  assert.equal(createHash('sha256').update(readFileSync(new URL('../' + src, import.meta.url))).digest('hex'), '0bf4452afce81fb086dab0e1834349555942737b99f5c3cab985599b8a733683');
});
