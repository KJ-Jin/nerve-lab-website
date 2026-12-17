// Shared public URLs and metadata for the build, legacy redirects and GA4.
export const SITE = 'https://depts.washington.edu/uwnerve/';
export const routes = Object.freeze({
  home: { path: '', name: 'Home', description: 'University of Washington Nerve Lab: peripheral nerve injury, brachial plexus injury, nerve regeneration, neuromuscular research and clinical studies in Seattle.' },
  research: { path: 'research/', name: 'Research', description: 'Explore UW Nerve Lab research in peripheral nerve injury, regeneration, and clinical studies.' },
  'research-basic': { path: 'research/basic-science/', name: 'Basic Science Projects', description: 'Basic science research on peripheral nerve regeneration, Schwann cells, denervation, neuromuscular junctions and regenerative therapies at the University of Washington.' },
  'research-clinical': { path: 'research/clinical-studies/', name: 'Clinical Studies', description: 'Explore clinical research and trials on peripheral nerve injury, reconstructive surgery and functional recovery at UW and Harborview.' },
  people: { path: 'team/', name: 'Team', description: 'Meet the basic science and clinical research teams at the Northwest Institute for Nerve Injury at the University of Washington.' },
  'team-basic': { path: 'team/basic-science/', name: 'Basic Science Lab Team', description: 'Meet the UW Nerve Lab basic science investigators and researchers studying peripheral nerve injury and regeneration.' },
  'team-clinical': { path: 'team/clinical-research/', name: 'Clinical Research Team', description: 'Meet the clinical investigators, research team and collaborators of the Northwest Institute for Nerve Injury at UW.' },
  publications: { path: 'publications/', name: 'Publications', description: 'Browse scientific publications from UW Nerve Lab investigators in peripheral nerve injury, repair, regeneration and clinical care.' },
  news: { path: 'news/', name: 'News', description: 'Recent achievements, awards, presentations and research news from the UW Nerve Lab.' },
  'gallery-archive': { path: 'news/gallery-archive/', name: 'Gallery Archive', description: 'Photos of UW Nerve Lab team highlights, faculty presentations and scientific meetings.' },
  contact: { path: 'contact/', name: 'Contact', description: 'Contact the Northwest Institute for Nerve Injury and UW Nerve Lab in Seattle.' },
});
export function pageTitle(id) {
  return id === 'home' ? 'Northwest Institute for Nerve Injury | UW Nerve Lab'
    : routes[id].name + ' | Northwest Institute for Nerve Injury';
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
