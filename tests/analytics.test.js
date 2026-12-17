import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalUrl } from '../src/lib/routes.js';
import { createAnalytics, isProduction, MEASUREMENT_ID } from '../src/lib/analytics.js';

function fixture(url, navigator = {}) {
  const scripts = [];
  const win = {location: new URL(url), navigator};
  const doc = {
    referrer: 'https://example.org/path?private=secret',
    createElement: () => ({}),
    head: {appendChild: script => scripts.push(script)},
  };
  return {win, doc, scripts, track: createAnalytics(win, doc)};
}
test('GA4 loads only on the official UW nerve website, not previews or other UW sites', () => {
  for (const url of ['https://kj-jin.github.io/nerve-lab-website/', 'http://localhost:5173/', 'https://depts.washington.edu/other/', 'https://depts.washington.edu/uwnerve-other/', 'http://depts.washington.edu/uwnerve/']) {
    const f = fixture(url);
    f.track('home');
    assert.equal(f.scripts.length, 0);
    assert.equal(f.win.dataLayer, undefined);
  }
  assert.ok(isProduction(new URL('https://depts.washington.edu/uwnerve/index.html')));
  assert.ok(isProduction(new URL('https://depts.washington.edu/uwnerve/research/basic-science/')));
  assert.ok(!isProduction(new URL('https://depts.washington.edu/uwnerve/unrecognized/')));
  const direct = fixture('https://depts.washington.edu/uwnerve/research/basic-science/');
  direct.track('research-basic');
  assert.equal(direct.scripts.length, 1);
});
test('GA4 records one manual pageview per route change with sanitized URLs', () => {
  const f = fixture('https://depts.washington.edu/uwnerve/?email=private#unknown');
  f.track('home'); f.track('home'); f.track('unknown'); f.track('team-clinical'); f.track('home');
  assert.equal(f.scripts.length, 1);
  assert.ok(f.scripts[0].src.endsWith(MEASUREMENT_ID));
  const calls = f.win.dataLayer.map(a => Array.from(a));
  const configs = calls.filter(a => a[0] === 'config');
  assert.equal(configs[0][2].send_page_view, false);
  assert.equal(configs[0][2].allow_google_signals, false);
  assert.equal(configs[0][2].allow_ad_personalization_signals, false);
  assert.equal(configs[0][2].cookie_path, '/uwnerve/');
  assert.equal(calls[0][2].ad_storage, 'denied');
  const views = calls.filter(a => a[0] === 'event' && a[1] === 'page_view').map(a=>a[2]);
  assert.equal(views.length, 3);
  assert.equal(views[0].page_referrer, 'https://example.org/');
  assert.equal(views[1].page_location, 'https://depts.washington.edu/uwnerve/team/clinical-research/');
  assert.equal(views[2].page_referrer, views[1].page_location);
  assert.equal(views[0].page_location, 'https://depts.washington.edu/uwnerve/');
  assert.equal(views[1].page_referrer, views[0].page_location);
  assert.equal(f.doc.title, views[2].page_title);
  assert.ok(configs.every(a => a[2].send_page_view === false));
  assert.ok(configs.slice(1).every(a => a[2].update === true));
  assert.ok(!JSON.stringify(calls).includes('private'));
});
test('GA4 respects browser privacy preference signals', () => {
  for (const nav of [{globalPrivacyControl:true},{doNotTrack:'1'}]) {
    const f = fixture('https://depts.washington.edu/uwnerve/', nav);
    f.track('home');
    assert.equal(f.scripts.length, 0);
  }
});

test('Each of the eleven website sections has its own fragment-free GA4 reporting path and title', () => {
  const f = fixture('https://depts.washington.edu/uwnerve/');
  const routes = ['home','research','research-basic','research-clinical','people','team-basic','team-clinical','publications','news','gallery-archive','contact'];
  routes.forEach(route => f.track(route));
  const views = f.win.dataLayer.map(a=>Array.from(a)).filter(a=>a[0]==='event' && a[1]==='page_view').map(a=>a[2]);
  assert.equal(views.length, routes.length);
  assert.equal(new Set(views.map(v=>v.page_title)).size, routes.length);
  assert.deepEqual(views.map(v=>new URL(v.page_location).pathname), routes.map(route=>new URL(canonicalUrl(route)).pathname));
  assert.ok(views.every(v=>!new URL(v.page_location).hash && !new URL(v.page_location).search));
  assert.equal(f.win.location.href, 'https://depts.washington.edu/uwnerve/');
});
