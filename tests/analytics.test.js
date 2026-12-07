import test from 'node:test';
import assert from 'node:assert/strict';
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
  assert.equal(views[1].page_location, 'https://depts.washington.edu/uwnerve/#team-clinical');
  assert.equal(views[2].page_referrer, views[1].page_location);
  assert.ok(!JSON.stringify(calls).includes('private'));
});
test('GA4 respects browser privacy preference signals', () => {
  for (const nav of [{globalPrivacyControl:true},{doNotTrack:'1'}]) {
    const f = fixture('https://depts.washington.edu/uwnerve/', nav);
    f.track('home');
    assert.equal(f.scripts.length, 0);
  }
});
