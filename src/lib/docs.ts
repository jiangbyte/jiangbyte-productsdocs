import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type DocEntry = CollectionEntry<'docs'>;

export type DocsProduct = {
  id: string;
  label: string;
  order: number;
  defaultDoc: string;
};

export type DocsNavGroup = {
  title: string;
  order: number;
  items: { title: string; slug: string; order: number }[];
};

export type DocsProductTree = DocsProduct & {
  groups: DocsNavGroup[];
};

const DOCS_ROOT = path.join(process.cwd(), 'src/content/docs');

export function parseDocPath(id: string) {
  const parts = id.split('/').filter(Boolean);
  if (parts.length < 3) {
    return null;
  }
  const [product, group, ...rest] = parts;
  if (product.startsWith('_') || group.startsWith('_')) {
    return null;
  }
  return {
    product,
    group,
    file: rest.join('/'),
  };
}

export async function getAllDocs() {
  const docs = await getCollection('docs');
  return docs
    .filter((doc) => parseDocPath(doc.id) !== null)
    .sort((a, b) => {
      const pathA = parseDocPath(a.id)!;
      const pathB = parseDocPath(b.id)!;
      if (pathA.product !== pathB.product) {
        return pathA.product.localeCompare(pathB.product, 'zh-CN');
      }
      if (pathA.group !== pathB.group) {
        return pathA.group.localeCompare(pathB.group, 'zh-CN');
      }
      return a.data.order - b.data.order;
    });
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

  /** Prefer `products` collection order when the ids match docs folders. */
  const productEntries = await getCollection('products');
  const orderById = new Map(productEntries.map((p) => [p.id, p.data.order]));

  const products: DocsProduct[] = [];
  for (const [id] of byProduct) {
    const groups = buildNavGroups(docs, id);
    const defaultDoc =
      groups.flatMap((g) => g.items).find((item) => item.slug.endsWith('/intro'))?.slug ??
      groups[0]?.items[0]?.slug;
    if (!defaultDoc) continue;

    products.push({
      id,
      label: id, // display name = product directory name
      order: orderById.get(id) ?? Number.MAX_SAFE_INTEGER,
      defaultDoc,
    });
  }

  return products.sort(
    (a, b) => a.order - b.order || a.label.localeCompare(b.label, 'zh-CN'),
  );
}

export function buildNavGroups(docs: DocEntry[], productId: string): DocsNavGroup[] {
  const productDocs = docs.filter((doc) => parseDocPath(doc.id)?.product === productId);
  const groupMap = new Map<string, DocsNavGroup>();

  for (const doc of productDocs) {
    const parsed = parseDocPath(doc.id);
    if (!parsed) continue;
    const existing = groupMap.get(parsed.group) ?? {
      title: parsed.group,
      order: Number.MAX_SAFE_INTEGER,
      items: [],
    };
    existing.items.push({
      title: doc.data.title,
      slug: doc.id,
      order: doc.data.order,
    });
    existing.order = Math.min(existing.order, doc.data.order);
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

export function buildDocsProductTrees(docs: DocEntry[], products: DocsProduct[]): DocsProductTree[] {
  return products.map((product) => ({
    ...product,
    groups: buildNavGroups(docs, product.id),
  }));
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
  const orderById = new Map(productEntries.map((p) => [p.id, p.data.order]));

  const products = await readdir(DOCS_ROOT, { withFileTypes: true });
  const productDirs = products
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
    .sort(
      (a, b) =>
        (orderById.get(a.name) ?? Number.MAX_SAFE_INTEGER) -
          (orderById.get(b.name) ?? Number.MAX_SAFE_INTEGER) ||
        a.name.localeCompare(b.name, 'zh-CN'),
    );

  for (const product of productDirs) {
    const groups = await readdir(path.join(DOCS_ROOT, product.name), { withFileTypes: true });
    const groupDirs = groups
      .filter((d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.endsWith('.assets'))
      .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));

    for (const group of groupDirs) {
      const files = await readdir(path.join(DOCS_ROOT, product.name, group.name));
      const md = files
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .sort((a, b) => {
          if (a === 'intro.md') return -1;
          if (b === 'intro.md') return 1;
          return a.localeCompare(b, 'zh-CN');
        });
      if (md[0]) {
        return `${product.name}/${group.name}/${md[0].replace(/\.md$/, '')}`;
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
