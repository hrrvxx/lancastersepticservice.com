// Town x service pages Google may index (Phase 1 triage, 2026-12-14, owner approved). Kept: 10+ Search Console
// impressions or any click in 90 days, plus core services in the top towns. Every other town x service page stays
// live and linked for visitors but is noindex and out of the sitemap (look-alike pages; most were never indexed).
// Re-run the triage before adding to this list.
export const indexedLocal = new Set([
  'acton/emergency-septic-service', 'acton/septic-inspection', 'acton/septic-line-jetting', 'acton/septic-repair', 'acton/septic-tank-pumping',
  'agua-dulce/septic-line-jetting',
  'lake-hughes/septic-line-jetting',
  'lake-los-angeles/emergency-septic-service', 'lake-los-angeles/septic-inspection', 'lake-los-angeles/septic-line-jetting', 'lake-los-angeles/septic-tank-pumping',
  'littlerock/septic-inspection',
  'palmdale/emergency-septic-service', 'palmdale/septic-inspection', 'palmdale/septic-line-jetting', 'palmdale/septic-tank-locating', 'palmdale/septic-tank-pumping',
  'rosamond/septic-inspection',
]);

/** False for a /service-areas/<town>/<service> page that is not on the list; true for every other page. */
export function isIndexable(pathname: string): boolean {
  const m = pathname.replace(/\.html$/, '').replace(/\/$/, '').match(/^\/service-areas\/([^/]+)\/([^/]+)$/);
  return !m || indexedLocal.has(`${m[1]}/${m[2]}`);
}
