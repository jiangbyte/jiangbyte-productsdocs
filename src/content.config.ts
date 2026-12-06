import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { toPinyinPath } from './lib/slug';

const docs = defineCollection({
  loader: glob({
    base: './src/content/docs',
    // Disk: `001-名称/` / `001-page.md` (Chinese OK). URL id: pinyin without NNN- prefix.
    pattern: ['**/*.md', '!**/_assets/**', '!**/assets/**', '!**/*.assets/**'],
    generateId: ({ entry }) =>
      toPinyinPath(entry.replace(/\.[^.]+$/, '').replaceAll('\\', '/')),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

const products = defineCollection({
  loader: glob({
    base: './src/content/products',
    pattern: '**/*.md',
    generateId: ({ entry }) =>
      toPinyinPath(entry.replace(/\.[^.]+$/, '').replaceAll('\\', '/')),
  }),
  schema: z.object({
    title: z.string(),
    /** Card matrix blurb; detail page uses Markdown body. */
    description: z.string(),
    /** Cover image URL (remote placeholder or CDN). */
    cover: z.string().min(1),
    badge: z.string().optional(),
    /** Card tags above description; max 3. Omit or empty to hide. */
    tags: z.array(z.string().min(1)).max(3).default([]),
    /** Products list group title (e.g. 文档平台). Omit for ungrouped. */
    group: z.string().optional(),
    /** Sort key among groups (lower first). */
    groupOrder: z.number().default(100),
    /** Optional explicit order within a group; file `NNN-` usually wins. */
    order: z.number().default(0),
    version: z.string().optional(),
    status: z.string().optional(),
    audience: z.string().optional(),
    /** Display price, e.g. 免费 / ¥9,999起 */
    price: z.string().optional(),
    /** Billing / packaging plan copy. */
    pricing: z.string().optional(),
    /** License or agreement name. */
    license: z.string().optional(),
    /** Optional link for license / agreement document. */
    licenseUrl: z.string().optional(),
    /** Extra sidebar meta rows (label / value / optional link). */
    meta: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          href: z.string().optional(),
          external: z.boolean().optional(),
        }),
      )
      .default([]),
    /** Detail page action buttons from frontmatter. */
    actions: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
          variant: z.enum(['primary', 'secondary', 'link']).default('primary'),
          external: z.boolean().optional(),
        }),
      )
      .default([]),
  }),
});

const home = defineCollection({
  loader: glob({
    base: './src/content/home',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\.[^.]+$/, '').replaceAll('\\', '/'),
  }),
  schema: ({ image }) =>
    z.object({
      brand: z.string(),
      headline: z.string(),
      description: z.string(),
      actions: z
        .array(
          z.object({
            label: z.string(),
            href: z.string(),
            variant: z.enum(['primary', 'secondary', 'link']).default('link'),
            icon: z.enum(['github', 'products', 'docs', 'home', 'link']).optional(),
            external: z.boolean().optional(),
          }),
        )
        .default([]),
      /** Alternating image/text feature rows below the hero preview. */
      features: z
        .array(
          z.object({
            title: z.string(),
            description: z.string(),
            image: image(),
            imageAlt: z.string().optional(),
          }),
        )
        .default([]),
    }),
});

export const collections = { docs, products, home };
