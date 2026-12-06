import { pinyin } from 'pinyin-pro';

/**
 * Convert a path segment (Chinese or mixed) to a stable ASCII slug.
 * Already-latin segments are normalized; Chinese becomes tone-less pinyin.
 */
export function toPinyinSlug(input: string): string {
  const raw = input.trim();
  if (!raw) return raw;

  const parts = pinyin(raw, {
    toneType: 'none',
    type: 'array',
    nonZh: 'consecutive',
  }) as string[];

  return parts
    .join('-')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

/** Map each `/`-separated segment through {@link toPinyinSlug}. */
export function toPinyinPath(id: string): string {
  return id
    .split('/')
    .filter(Boolean)
    .map((segment) => toPinyinSlug(segment))
    .join('/');
}

/**
 * Rewrite site-absolute `/docs/...` and `/products/...` paths so Chinese
 * (or mixed) segments become pinyin slugs. Other paths are unchanged.
 */
export function toRoutablePath(pathname: string): string {
  if (!pathname.startsWith('/')) return pathname;

  const hashIndex = pathname.indexOf('#');
  const hash = hashIndex >= 0 ? pathname.slice(hashIndex) : '';
  const pathOnly = hashIndex >= 0 ? pathname.slice(0, hashIndex) : pathname;

  const parts = pathOnly.split('/');
  const root = parts[1];
  if (root !== 'docs' && root !== 'products') {
    return pathname;
  }

  const rest = parts.slice(2).filter(Boolean).map((segment) => toPinyinSlug(segment));
  const trailing = pathOnly.endsWith('/') && rest.length > 0 ? '/' : '';
  return `/${root}${rest.length ? `/${rest.join('/')}` : ''}${trailing}${hash}`;
}
