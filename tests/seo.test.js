import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const official = 'https://depts.washington.edu/uwnerve/';
test('Search metadata uses the official UW address rather than the preview', () => {
  const html = read('index.html');
  assert.ok(html.includes('<link rel="canonical" href="' + official + '"'));
  assert.ok(html.includes('<title>Northwest Institute for Nerve Injury | UW Nerve Lab</title>'));
  assert.ok(html.includes('name="description" content="University of Washington Nerve Lab: peripheral nerve injury, brachial plexus injury, nerve regeneration, neuromuscular research and clinical studies in Seattle."'));
  assert.ok(html.includes('property="og:url" content="' + official + '"'));
  assert.ok(html.includes('name="robots" content="index, follow"'));
  assert.ok(!html.includes('https://kj-jin.github.io/nerve-lab-website/'));
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const org = data['@graph'].find(n => n['@type'] === 'ResearchOrganization');
  assert.equal(org.url, official);
  assert.equal(org.member.length, 7);
  assert.equal(data['@graph'].filter(n=>n['@type']==='Person').length, 7);
  assert.ok(org.knowsAbout.includes('Peripheral nerve regeneration'));
});
test('Sitemap includes only the canonical crawlable URL', () => {
  const sitemap = read('public/sitemap.xml');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]), [official]);
  assert.ok(read('public/robots.txt').includes('Sitemap: ' + official + 'sitemap.xml'));
});
test('Built homepage is prerendered and client avoids a duplicate home page', () => {
  assert.ok(read('vite.config.js').includes('String(HomePage())'));
  assert.ok(read('vite.config.js').includes('class="page active" id="page-home"'));
  assert.ok(read('src/main.js').includes("if (id === 'home' && main.querySelector('#page-home')) continue;"));
});
