import { pinyin } from 'pinyin-pro';

const ORDER_PREFIX = /^(\d{3})-(.+)$/;

/** Parse `001-名称` → order + label; otherwise label is the raw segment. */
export function stripOrderPrefix(segment: string): { order: number | null; label: string } {
  const raw = segment.trim();
  const match = raw.match(ORDER_PREFIX);
  if (!match) return { order: null, label: raw };
  return { order: Number(match[1]), label: match[2] };
}

/**
 * Convert a path segment (Chinese or mixed) to a stable ASCII slug.
 * Leading `NNN-` order prefixes are stripped before conversion.
 */
export function toPinyinSlug(input: string): string {
  const { label } = stripOrderPrefix(input);
  if (!label) return label;

  const parts = pinyin(label, {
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
 * (or mixed) segments become pinyin slugs. `NNN-` prefixes are dropped from URLs.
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
