import { toRoutablePath } from './slug';

/**
 * Prefix an absolute site path with Astro `base` (e.g. `/light-astrodocs`).
 * `/docs` and `/products` segments are pinyin-normalized first so Chinese
 * authoring paths work in Markdown / site config.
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
  let local = path;

  if (base && (local === base || local.startsWith(`${base}/`))) {
    local = local.slice(base.length) || '/';
  }
  if (!local.startsWith('/')) {
    local = `/${local}`;
  }

  local = toRoutablePath(local);

  if (!base) return local;
  return local === '/' ? `${base}/` : `${base}${local}`;
}
