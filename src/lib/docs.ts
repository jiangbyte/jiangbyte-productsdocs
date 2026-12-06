import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { toPinyinPath, toPinyinSlug } from './slug';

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

type GroupMeta = { title: string; order: number };

const DOCS_ROOT = path.join(process.cwd(), 'src/content/docs');

const groupMetaCache = new Map<string, GroupMeta>();
const fsNameCache = new Map<string, string | null>();

function cacheKey(parent: string, id: string) {
  return `${parent}::${id}`;
}

/** Resolve a pinyin (or raw) id to the on-disk directory name (may be Chinese). */
async function resolveFsName(parentDir: string, id: string): Promise<string | null> {
  const key = cacheKey(parentDir, id);
  if (fsNameCache.has(key)) return fsNameCache.get(key)!;

  try {
    const entries = await readdir(parentDir, { withFileTypes: true });
    const dirs = entries.filter((d) => d.isDirectory() && !d.name.startsWith('_'));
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

async function loadGroupMeta(productId: string, groupId: string): Promise<GroupMeta> {
  const key = `${productId}/${groupId}`;
  const cached = groupMetaCache.get(key);
  if (cached) return cached;

  const productFs = await resolveFsName(DOCS_ROOT, productId);
  const groupFs = productFs
    ? await resolveFsName(path.join(DOCS_ROOT, productFs), groupId)
    : null;

  const fallback: GroupMeta = {
    title: groupFs ?? groupId,
    order: Number.MAX_SAFE_INTEGER,
  };

  if (!productFs || !groupFs) {
    groupMetaCache.set(key, fallback);
    return fallback;
  }

  const file = path.join(DOCS_ROOT, productFs, groupFs, '_meta.md');
  try {
    const raw = await readFile(file, 'utf8');
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
      groupMetaCache.set(key, fallback);
      return fallback;
    }
    const title = match[1].match(/^(?:title)\s*:\s*(.+)$/m)?.[1]?.trim();
    const orderRaw = match[1].match(/^(?:order)\s*:\s*(-?\d+)\s*$/m)?.[1];
    const meta: GroupMeta = {
      title: title || groupFs,
      order: orderRaw != null ? Number(orderRaw) : Number.MAX_SAFE_INTEGER,
    };
    groupMetaCache.set(key, meta);
    return meta;
  } catch {
    groupMetaCache.set(key, fallback);
    return fallback;
  }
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
      if (pathA.product !== pathB.product) {
        return pathA.product.localeCompare(pathB.product, 'en');
      }
      if (pathA.group !== pathB.group) {
        return pathA.group.localeCompare(pathB.group, 'en');
      }
      return a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'zh-CN');
    });
}

export async function buildNavGroups(docs: DocEntry[], productId: string): Promise<DocsNavGroup[]> {
  const productDocs = docs.filter((doc) => parseDocPath(doc.id)?.product === productId);
  const groupMap = new Map<string, DocsNavGroup>();

  for (const doc of productDocs) {
    const parsed = parseDocPath(doc.id);
    if (!parsed) continue;
    const meta = await loadGroupMeta(parsed.product, parsed.group);
    const existing = groupMap.get(parsed.group) ?? {
      id: parsed.group,
      title: meta.title,
      order: meta.order,
      items: [],
    };
    existing.items.push({
      title: doc.data.title,
      slug: doc.id,
      order: doc.data.order,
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
  for (const [id] of byProduct) {
    const groups = await buildNavGroups(docs, id);
    const defaultDoc =
      groups.flatMap((g) => g.items).find((item) => item.slug.endsWith('/intro'))?.slug ??
      groups[0]?.items[0]?.slug;
    if (!defaultDoc) continue;

    const productEntry = productById.get(id);
    products.push({
      id,
      label: productEntry?.data.title ?? id,
      order: productEntry?.data.order ?? Number.MAX_SAFE_INTEGER,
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

function productOrderKey(name: string, orderById: Map<string, number>) {
  return orderById.get(toPinyinSlug(name)) ?? orderById.get(name) ?? Number.MAX_SAFE_INTEGER;
}

/** Fallback when content collection is temporarily empty (e.g. mid-sync in dev). */
async function findDefaultDocFromFilesystem() {
  const productEntries = await getCollection('products').catch(() => []);
  const orderById = new Map(productEntries.map((p) => [p.id, p.data.order]));

  const products = await readdir(DOCS_ROOT, { withFileTypes: true });
  const productDirs = products
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
    .sort(
      (a, b) =>
        productOrderKey(a.name, orderById) - productOrderKey(b.name, orderById) ||
        a.name.localeCompare(b.name, 'zh-CN'),
    );

  for (const product of productDirs) {
    const groups = await readdir(path.join(DOCS_ROOT, product.name), { withFileTypes: true });
    const groupDirs = groups.filter(
      (d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.endsWith('.assets'),
    );

    const ranked: { name: string; order: number }[] = [];
    for (const group of groupDirs) {
      const meta = await loadGroupMeta(toPinyinSlug(product.name), toPinyinSlug(group.name));
      ranked.push({ name: group.name, order: meta.order });
    }
    ranked.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'zh-CN'));

    for (const group of ranked) {
      const files = await readdir(path.join(DOCS_ROOT, product.name, group.name));
      const md = files
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .sort((a, b) => {
          if (a === 'intro.md') return -1;
          if (b === 'intro.md') return 1;
          return a.localeCompare(b, 'en');
        });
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

/** Normalize a docs content path: Chinese segments → pinyin slug path. */
export function normalizeDocsId(id: string): string {
  return toPinyinPath(id);
}

export function normalizeSegment(segment: string): string {
  return toPinyinSlug(segment);
}
