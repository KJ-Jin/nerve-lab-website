import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { routes, pageTitle, canonicalUrl, routeForPath, legacyRedirect } from '../src/lib/routes.js';
import { renderDocument, renderSitemap } from '../src/render-document.js';
import { pageRenderers } from '../src/render-pages.js';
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

test('Sitemap includes every real canonical page and no fragments', () => {
  const sitemap = read('public/sitemap.xml');
  assert.equal(sitemap, renderSitemap());
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls, Object.keys(routes).map(canonicalUrl));
  assert.equal(urls.length, 11);
  assert.ok(read('public/robots.txt').includes('Sitemap: ' + official + 'sitemap.xml'));
});

test('Legacy links redirect on both hosts; non-route fragments are preserved', () => {
  for (const base of [official, 'https://kj-jin.github.io/nerve-lab-website/']) {
    for (const [id, {path}] of Object.entries(routes)) {
      assert.equal(legacyRedirect(new URL(base + '?utm_source=test#' + id), 'home'), base + path + '?utm_source=test');
      assert.equal(routeForPath('/' + path), id);
      assert.equal(routeForPath('/' + path + 'index.html'), id);
    }
    assert.equal(legacyRedirect(new URL(base + '#organization'), 'home'), null);
    assert.equal(legacyRedirect(new URL(base + 'research/#contact'), 'research'), null);
  }
});

test('Build generates eleven independent pages with working relative links and assets', () => {
  const dir = mkdtempSync(join(tmpdir(), 'nerve-pages-'));
  try {
    execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--outDir', dir], {stdio:'pipe'});
    assert.deepEqual(Object.keys(routes), Object.keys(pageRenderers));
    for (const [id, {path}] of Object.entries(routes)) {
      const html = readFileSync(join(dir, path, 'index.html'), 'utf8');
      assert.ok(html.includes('<title>' + pageTitle(id) + '</title>'), id);
      assert.ok(html.includes('rel="canonical" href="' + canonicalUrl(id) + '"'), id);
      assert.ok(html.includes('property="og:url" content="' + canonicalUrl(id) + '"'), id);
      assert.ok(html.includes('name="description" content="' + routes[id].description + '"'), id);
      assert.ok(html.includes('google-site-verification'), id);
      assert.deepEqual([...html.matchAll(/class="page active" id="page-([^"]+)"/g)].map(m=>m[1]), [id]);
      assert.ok(html.includes('<h1'), id);
      assert.ok(!/href="#(?:research|people|team|news|gallery|home|publications|contact)/.test(html), id);
      for (const base of [official, 'https://kj-jin.github.io/nerve-lab-website/']) {
        for (const [, link] of html.matchAll(/(?:href|src)="((?:\.\/|\.\.\/)[^"]*)"/g)) {
          const target = new URL(link, base + path).href;
          assert.ok(target.startsWith(base), target);
          const relative = decodeURIComponent(target.slice(base.length));
          assert.ok(existsSync(join(dir, relative, relative.endsWith('/') || !relative ? 'index.html' : '')), target);
        }
      }
    }
    assert.equal(readFileSync(join(dir, 'sitemap.xml'), 'utf8'), renderSitemap());
  } finally { rmSync(dir, {recursive: true, force: true}); }
});
