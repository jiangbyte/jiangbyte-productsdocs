/**
 * Prefix an absolute site path with Astro `base` (e.g. `/light-astrodocs`).
 * External URLs, hashes, and mailto stay unchanged.
 */
export function withBase(path: string): string {
  if (!path) return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#') ||
    path.startsWith('data:')
  ) {
    return path;
  }

  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (!path.startsWith('/')) return `${base}/${path}`;
  if (!base) return path;
  if (path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
