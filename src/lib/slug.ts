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
