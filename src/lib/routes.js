// Shared public URLs and metadata for the build, legacy redirects and GA4.
export const SITE = 'https://depts.washington.edu/uwnerve/';
export const routes = Object.freeze({
  home: { path: '', name: 'Home', description: 'University of Washington Nerve Lab in Seattle: Dr. Yusha Katie Liu and collaborators study peripheral nerve injury, brachial plexus injury, nerve repair and regeneration at UW and Harborview.' },
  research: { path: 'research/', name: 'Research', title: 'Peripheral Nerve Injury Research | UW Nerve Lab', description: 'Explore UW and Harborview research in peripheral nerve injury, nerve regeneration, reconstructive surgery and rehabilitation in Seattle.' },
  'research-basic': { path: 'research/basic-science/', name: 'Basic Science Projects', title: 'Peripheral Nerve Regeneration | UW Nerve Lab Basic Science', description: 'Research on human Schwann cells, axonal regeneration, muscle denervation, neuromuscular junctions and stem cells in Dr. Katie Liu’s UW Nerve Lab.' },
  'research-clinical': { path: 'research/clinical-studies/', name: 'Clinical Studies', title: 'Peripheral Nerve Injury Clinical Studies | UW Nerve Lab', description: 'UW and Harborview clinical research on nerve transfer surgery, brachial plexus injuries, nerve repair, spasticity and peripheral nerve injury clinical trials.' },
  people: { path: 'team/', name: 'Team', title: 'Dr. Yusha Katie Liu and Research Team | UW Nerve Lab', description: 'Meet Dr. Yusha Katie Liu, MD, PhD (Katie Liu), and the basic science and clinical research teams at the Northwest Institute for Nerve Injury at UW.' },
  'team-basic': { path: 'team/basic-science/', name: 'Basic Science Lab Team', title: 'Katie Liu Lab | UW Nerve Lab Basic Science Team', description: 'Meet the University of Washington Nerve Lab team led by Dr. Yusha Katie Liu, studying peripheral nerve regeneration, Schwann cells and neuromuscular biology.' },
  'team-clinical': { path: 'team/clinical-research/', name: 'Clinical Research Team', description: 'Meet Dr. Katie Liu and the multidisciplinary clinical research team of the Northwest Institute for Nerve Injury at Harborview Medical Center in Seattle.' },
  publications: { path: 'publications/', name: 'Publications', description: 'Browse scientific publications from UW Nerve Lab investigators in peripheral nerve injury, repair, regeneration and clinical care.' },
  news: { path: 'news/', name: 'News', description: 'Recent achievements, awards, presentations and research news from the UW Nerve Lab.' },
  'gallery-archive': { path: 'news/gallery-archive/', name: 'Gallery Archive', description: 'Photos of UW Nerve Lab team highlights, faculty presentations and scientific meetings.' },
  contact: { path: 'contact/', name: 'Contact', description: 'Contact the Northwest Institute for Nerve Injury and UW Nerve Lab in Seattle.' },
});
export function pageTitle(id) {
  return id === 'home' ? 'Northwest Institute for Nerve Injury | UW Nerve Lab'
    : (routes[id].title || routes[id].name + ' | Northwest Institute for Nerve Injury');
}
export function canonicalUrl(id) {
  return SITE + routes[id].path;
}
export function routeForPath(path) {
  const normalized = path.replace(/^\//, '').replace(/index\.html$/, '').replace(/\/?$/, '/');
  return Object.keys(routes).find(id => (routes[id].path || '/') === normalized);
}
// Legacy bookmark fragments are accepted only on the homepage.
// Preserve the query string and normal same-page anchors.
export function legacyRedirect(location, current) {
  if (current !== 'home') return null;
  const id = location.hash.slice(1).trim().toLowerCase();
  if (!Object.hasOwn(routes, id)) return null;
  const target = new URL(routes[id].path || './', location.href);
  target.search = location.search;
  target.hash = '';
  return target.href;
}
