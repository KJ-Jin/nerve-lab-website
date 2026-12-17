import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { HomePage } from '../src/pages/home.js';
import content from '../src/content/home.js';

const textFile = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Research and Team menus place Clinical before Basic Science', () => {
  const html = textFile('index.html');
  const researchMenu = html.slice(html.indexOf('id="research-submenu"'), html.indexOf('</div>', html.indexOf('id="research-submenu"')));
  const teamMenu = html.slice(html.indexOf('id="team-submenu"'), html.indexOf('</div>', html.indexOf('id="team-submenu"')));
  assert.ok(researchMenu.indexOf('./research/clinical-studies/') < researchMenu.indexOf('./research/basic-science/'));
  assert.ok(teamMenu.indexOf('./team/clinical-research/') < teamMenu.indexOf('./team/basic-science/'));
  assert.ok(researchMenu.includes('Clinical Studies'));
  assert.ok(teamMenu.includes('Clinical Research Team'));
});

test('Homepage has three paragraphs, requested institute links, and preserved trial destination', () => {
  const markup = String(HomePage());
  assert.ok(markup.includes('Advancing Care Through Research &amp; Innovation'));
  assert.equal((markup.match(/class="home-intro"/g) || []).length, 1);
  assert.equal((markup.match(/<p class="copy">/g) || []).length, 3);
  assert.ok(markup.includes('Our team seeks to better understand the biology underlying peripheral nerve injury and regeneration'));
  assert.ok(markup.includes('brachial plexus injuries, traumatic nerve injuries, spasticity, nerve compression syndromes, and neuromas'));
  assert.ok(markup.includes('https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview'));
  assert.ok(markup.includes('Northwest Institute for Nerve Injury at Harborview Medical Center</a>'));
  assert.ok(markup.includes('https://iscrm.uw.edu/'));
  assert.ok(markup.includes('UW Institute for Stem Cell and Regenerative Medicine</a>'));
  assert.ok(!markup.includes('([https://'));
  assert.ok(markup.includes('Are you a patient interested in participating in research? See if you qualify for any of our active clinical studies'));
  assert.ok(markup.includes('href="./research/clinical-studies/"'));
  assert.ok(markup.includes('>here</a>.'));
  assert.equal(content.cta.href, './research/');
});

test('New homepage microscopy asset uses the existing dark overlay and remains lightweight', () => {
  const home = String(HomePage());
  const css = textFile('src/styles/pages/home.css');
  const social = textFile('index.html');
  const imagePath = 'images/home/hero-hoechst-s100-tuj.webp';
  assert.equal(content.heroImage.src, imagePath);
  const image = readFileSync(new URL('../' + imagePath, import.meta.url));
  assert.ok(image.length > 10000 && image.length < 300000);
  assert.equal(image.toString('ascii', 0, 4), 'RIFF');
  assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  assert.ok(home.includes(imagePath));
  assert.ok(social.includes(imagePath));
  assert.ok(css.includes('rgba(0, 0, 0, var(--hero-dim))'));
  assert.ok(css.includes('linear-gradient(90deg, rgba(0, 0, 0, 0.96)'));
});

test('Page text aligns to the optical left edge of the white nerve logo', () => {
  const layout = textFile('src/styles/layout.css');
  const header = textFile('src/styles/components/header.css');
  const home = textFile('src/styles/pages/home.css');
  assert.match(layout, /\.shell,\s*\.shell-wide\s*\{[^}]*max-width:\s*1260px;[^}]*padding-inline:\s*calc\(var\(--gutter\) \+ 5px\)/);
  assert.match(header, /\.header-top\s*\{[^}]*max-width:\s*1260px;[^}]*padding:\s*26px var\(--gutter\) 24px/);
  const tokens = textFile('src/styles/tokens.css');
  assert.ok(tokens.includes('--logo-visible-inset: 24px'), 'desktop optical inset matches first white logo pixel');
  assert.ok(tokens.includes('--logo-visible-inset: 18px'), 'tablet logo shrinks');
  assert.ok(tokens.includes('--logo-visible-inset: 16px'), 'small desktop logo shrinks');
  assert.ok(tokens.includes('--logo-visible-inset: clamp(10px, 3.5vw, 16px)'), 'phone optical alignment scales with actual logo width');
  const sharedInset = 'padding-inline-start: calc(var(--gutter) + var(--logo-visible-inset))';
  assert.ok(layout.includes(sharedInset));
  assert.ok(home.includes(sharedInset));
  assert.ok(home.lastIndexOf(sharedInset) > home.lastIndexOf('@media (max-width: 640px)'), 'optical correction must follow mobile padding resets');
  assert.ok(home.lastIndexOf(sharedInset) > home.lastIndexOf('@media (max-width: 960px)'), 'optical correction must follow split-window padding resets');
  assert.ok(!layout.includes('100% - 2 * var(--gutter)'));
});

test('Donation heading is slightly smaller and the patient link remains clickable', () => {
  const css = textFile('src/styles/components/footer.css');
  assert.ok(css.includes('clamp(24px, 2.1vw, 29px)'));
  const markup = String(HomePage());
  assert.match(markup, /<a href="\.\/research\/clinical-studies\/"[^>]*>here<\/a>\./);
});
