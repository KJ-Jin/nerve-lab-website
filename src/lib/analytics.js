// GA4 for the public UW website only. Do not load Google tags on previews.
// Before production deployment: confirm institutional privacy approval and
// disable only automatic browser-history page changes in Enhanced Measurement.
// Other approved Enhanced Measurement features may remain enabled.
export const MEASUREMENT_ID = 'G-M7JZ649HQM';
const SITE = 'https://depts.washington.edu/uwnerve/';
const TITLES = Object.freeze({
  home: 'Home',
  research: 'Research',
  'research-basic': 'Basic Science Projects',
  'research-clinical': 'Clinical Studies',
  people: 'Team',
  'team-basic': 'Basic Science Lab Team',
  'team-clinical': 'Clinical Research Team',
  publications: 'Publications',
  news: 'News',
  'gallery-archive': 'Gallery Archive',
  contact: 'Contact',
});

// Reporting-only paths omit fragments, which GA4's page-path dimension ignores.
// These are virtual analytics paths, not navigable website addresses.
function reportingLocation(route) {
  return SITE + route;
}

export function isProduction(location) {
  return location.protocol === 'https:' &&
    location.hostname === 'depts.washington.edu' &&
    (location.pathname === '/uwnerve' ||
     location.pathname === '/uwnerve/' ||
     location.pathname === '/uwnerve/index.html');
}

// Preserve only the referrer's origin, never arbitrary query strings or paths.
function safeReferrer(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.origin + '/' : '';
  } catch { return ''; }
}

export function createAnalytics(win = window, doc = document) {
  if (!isProduction(win.location) || win.navigator?.globalPrivacyControl ||
      win.navigator?.doNotTrack === '1') return () => {};
  let previous = '';
  let loaded = false;
  function gtag() { win.dataLayer.push(arguments); }

  return function trackPage(route) {
    if (!Object.hasOwn(TITLES, route) || previous === route) return;
    const page_location = reportingLocation(route);
    const page_title = route === 'home'
      ? 'Northwest Institute for Nerve Injury | UW Nerve Lab'
      : TITLES[route] + ' | Northwest Institute for Nerve Injury';
    const page_referrer = previous
      ? reportingLocation(previous)
      : safeReferrer(doc.referrer);

    // Align the browser title with the active route, including automatic events.
    doc.title = page_title;

    if (!loaded) {
      win.dataLayer = win.dataLayer || [];
      win.gtag = gtag;
      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      gtag('js', new Date());
      gtag('config', MEASUREMENT_ID, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location, page_title, page_referrer,
        cookie_path: '/uwnerve/',
      });
      const script = doc.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
      doc.head.appendChild(script);
      loaded = true;
    } else {
      gtag('config', MEASUREMENT_ID, {
        update: true, send_page_view: false,
        page_location, page_title, page_referrer,
      });
    }
    gtag('event', 'page_view', {
      send_to: MEASUREMENT_ID,
      page_location, page_title, page_referrer,
    });
    previous = route;
  };
}
