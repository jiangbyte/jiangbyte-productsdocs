import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { stripOrderPrefix, toPinyinPath, toPinyinSlug } from './slug';

export type DocEntry = CollectionEntry<'docs'>;

export type DocsProduct = {
  id: string;
  label: string;
  order: number;
  defaultDoc: string;
};

export type DocsNavGroup = {
  id: string;
  title: string;
  order: number;
  items: { title: string; slug: string; order: number }[];
};

export type DocsProductTree = DocsProduct & {
  groups: DocsNavGroup[];
};

const DOCS_ROOT = path.join(process.cwd(), 'src/content/docs');
const fsNameCache = new Map<string, string | null>();

function cacheKey(parent: string, id: string) {
  return `${parent}::${id}`;
}

function orderOf(name: string): number {
  return stripOrderPrefix(name).order ?? Number.MAX_SAFE_INTEGER;
}

function labelOf(name: string): string {
  return stripOrderPrefix(name).label;
}

/** Match collection id (pinyin, no NNN-) to an on-disk directory name. */
async function resolveFsName(parentDir: string, id: string): Promise<string | null> {
  const key = cacheKey(parentDir, id);
  if (fsNameCache.has(key)) return fsNameCache.get(key)!;

  try {
    const entries = await readdir(parentDir, { withFileTypes: true });
    const dirs = entries.filter(
      (d) =>
        d.isDirectory() &&
        !d.name.startsWith('_') &&
        !d.name.endsWith('.assets') &&
        d.name !== 'assets' &&
        d.name !== 'images',
    );
    const hit =
      dirs.find((d) => d.name === id)?.name ??
      dirs.find((d) => toPinyinSlug(d.name) === id)?.name ??
      null;
    fsNameCache.set(key, hit);
    return hit;
  } catch {
    fsNameCache.set(key, null);
    return null;
  }
}

/** Prefer Astro filePath; fall back to id. */
function docFsParts(doc: DocEntry): { product?: string; group?: string; file?: string } {
  const filePath = doc.filePath?.replaceAll('\\', '/');
  if (!filePath) return {};

  const normalized = filePath.replace(/^\.\//, '');
  const marker = 'src/content/docs/';
  const idx = normalized.indexOf(marker);
  const rel = idx >= 0 ? normalized.slice(idx + marker.length) : normalized;
  const parts = rel.split('/').filter(Boolean);
  if (parts.length >= 3) {
    return {
      product: parts[0],
      group: parts[1],
      file: parts[parts.length - 1],
    };
  }
  return {};
}

export function parseDocPath(id: string) {
  const parts = id.split('/').filter(Boolean);
  if (parts.length < 3) {
    return null;
  }
  const [product, group, ...rest] = parts;
  if (product.startsWith('_') || group.startsWith('_')) {
    return null;
  }
  const file = rest.join('/');
  if (!file || file === '_meta' || file.endsWith('/_meta')) {
    return null;
  }
  return { product, group, file };
}

export async function getAllDocs() {
  const docs = await getCollection('docs');
  return docs
    .filter((doc) => parseDocPath(doc.id) !== null)
    .sort((a, b) => {
      const pathA = parseDocPath(a.id)!;
      const pathB = parseDocPath(b.id)!;
      const fsA = docFsParts(a);
      const fsB = docFsParts(b);
      const productOrder =
        orderOf(fsA.product ?? pathA.product) - orderOf(fsB.product ?? pathB.product);
      if (productOrder) return productOrder;
      if (pathA.product !== pathB.product) {
        return pathA.product.localeCompare(pathB.product, 'en');
      }
      const groupOrder = orderOf(fsA.group ?? pathA.group) - orderOf(fsB.group ?? pathB.group);
      if (groupOrder) return groupOrder;
      if (pathA.group !== pathB.group) {
        return pathA.group.localeCompare(pathB.group, 'en');
      }
      const fileOrder = orderOf(fsA.file ?? pathA.file) - orderOf(fsB.file ?? pathB.file);
      if (fileOrder) return fileOrder;
      return a.data.title.localeCompare(b.data.title, 'zh-CN');
    });
}

export async function buildNavGroups(docs: DocEntry[], productId: string): Promise<DocsNavGroup[]> {
  const productDocs = docs.filter((doc) => parseDocPath(doc.id)?.product === productId);
  const groupMap = new Map<string, DocsNavGroup>();

  for (const doc of productDocs) {
    const parsed = parseDocPath(doc.id);
    if (!parsed) continue;
    const fs = docFsParts(doc);
    const groupOrder = orderOf(fs.group ?? parsed.group);
    const groupTitle = labelOf(fs.group ?? parsed.group);
    const pageOrder = orderOf(fs.file ?? `${parsed.file}.md`);

    const existing = groupMap.get(parsed.group) ?? {
      id: parsed.group,
      title: groupTitle,
      order: groupOrder,
      items: [],
    };
    existing.items.push({
      title: doc.data.title,
      slug: doc.id,
      order: pageOrder,
    });
    groupMap.set(parsed.group, existing);
  }

  return [...groupMap.values()]
    .map((group) => ({
      ...group,
      items: [...group.items].sort(
        (a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN'),
      ),
    }))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN'));
}

export async function buildDocsProducts(docs: DocEntry[]): Promise<DocsProduct[]> {
  const byProduct = new Map<string, DocEntry[]>();
  for (const doc of docs) {
    const parsed = parseDocPath(doc.id);
    if (!parsed) continue;
    const list = byProduct.get(parsed.product) ?? [];
    list.push(doc);
    byProduct.set(parsed.product, list);
  }

  const productEntries = await getCollection('products');
  const productById = new Map(productEntries.map((p) => [p.id, p]));

  const products: DocsProduct[] = [];
  for (const [id, productDocs] of byProduct) {
    const groups = await buildNavGroups(docs, id);
    const defaultDoc =
      groups.flatMap((g) => g.items).find((item) => item.slug.endsWith('/intro'))?.slug ??
      groups[0]?.items[0]?.slug;
    if (!defaultDoc) continue;

    const productEntry = productById.get(id);
    const sampleFs = docFsParts(productDocs[0]!);
    const fsOrder = orderOf(sampleFs.product ?? '');
    const fileOrder = productEntry?.filePath
      ? orderOf(path.basename(productEntry.filePath.replaceAll('\\', '/')))
      : Number.MAX_SAFE_INTEGER;
    // Prefer NNN- on disk; ignore schema default order: 0.
    const order =
      fsOrder !== Number.MAX_SAFE_INTEGER
        ? fsOrder
        : fileOrder !== Number.MAX_SAFE_INTEGER
          ? fileOrder
          : Number.MAX_SAFE_INTEGER;

    products.push({
      id,
      label: productEntry?.data.title ?? labelOf(sampleFs.product ?? id),
      order,
      defaultDoc,
    });
  }

  return products.sort(
    (a, b) => a.order - b.order || a.label.localeCompare(b.label, 'zh-CN'),
  );
}

export async function buildDocsProductTrees(
  docs: DocEntry[],
  products: DocsProduct[],
): Promise<DocsProductTree[]> {
  return Promise.all(
    products.map(async (product) => ({
      ...product,
      groups: await buildNavGroups(docs, product.id),
    })),
  );
}

export function getDocProductId(doc: DocEntry) {
  const parsed = parseDocPath(doc.id);
  if (!parsed) {
    throw new Error(`Invalid doc path: ${doc.id}`);
  }
  return parsed.product;
}

/** Fallback when content collection is temporarily empty (e.g. mid-sync in dev). */
async function findDefaultDocFromFilesystem() {
  const productEntries = await getCollection('products').catch(() => []);
  const orderById = new Map(
    productEntries.map((p) => [p.id, orderOf(path.basename(p.filePath ?? p.id))]),
  );

  const products = await readdir(DOCS_ROOT, { withFileTypes: true });
  const productDirs = products
    .filter(
      (d) =>
        d.isDirectory() &&
        !d.name.startsWith('_') &&
        d.name !== 'assets' &&
        d.name !== 'images',
    )
    .sort(
      (a, b) =>
        orderOf(a.name) - orderOf(b.name) ||
        (orderById.get(toPinyinSlug(a.name)) ?? Number.MAX_SAFE_INTEGER) -
          (orderById.get(toPinyinSlug(b.name)) ?? Number.MAX_SAFE_INTEGER) ||
        a.name.localeCompare(b.name, 'zh-CN'),
    );

  for (const product of productDirs) {
    const groups = await readdir(path.join(DOCS_ROOT, product.name), { withFileTypes: true });
    const groupDirs = groups
      .filter(
        (d) =>
          d.isDirectory() &&
          !d.name.startsWith('_') &&
          !d.name.endsWith('.assets') &&
          d.name !== 'assets' &&
          d.name !== 'images',
      )
      .sort((a, b) => orderOf(a.name) - orderOf(b.name) || a.name.localeCompare(b.name, 'zh-CN'));

    for (const group of groupDirs) {
      const files = await readdir(path.join(DOCS_ROOT, product.name, group.name));
      const md = files
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .sort(
          (a, b) =>
            orderOf(a) - orderOf(b) ||
            (labelOf(a) === 'intro.md' ? -1 : 0) ||
            (labelOf(b) === 'intro.md' ? 1 : 0) ||
            a.localeCompare(b, 'en'),
        );
      if (md[0]) {
        return toPinyinPath(`${product.name}/${group.name}/${md[0].replace(/\.md$/, '')}`);
      }
    }
  }
  return null;
}

export async function getDefaultDocPath() {
  const docs = await getAllDocs();
  const products = await buildDocsProducts(docs);
  if (products[0]?.defaultDoc) {
    return products[0].defaultDoc;
  }
  return findDefaultDocFromFilesystem();
}

export function normalizeDocsId(id: string): string {
  return toPinyinPath(id);
}

export function normalizeSegment(segment: string): string {
  return toPinyinSlug(segment);
}
