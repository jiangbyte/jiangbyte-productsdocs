import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import pagefind from 'astro-pagefind';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeMermaid from 'rehype-mermaid';
import { toRoutablePath } from './src/lib/slug.ts';

/** Custom domain on nginx: https://products.jiangbyte.cn */
const SITE = 'https://products.jiangbyte.cn';
const BASE = '';

/** Pinyin-normalize /docs|/products, then prefix with `base`. */
function rehypePrefixBase(base) {
  const prefix = base.replace(/\/$/, '');
  const rewrite = (url) => {
    if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return url;
    let next = toRoutablePath(url);
    if (prefix && (next === prefix || next.startsWith(`${prefix}/`))) {
      const local = next.slice(prefix.length) || '/';
      next = `${prefix}${toRoutablePath(local)}`;
      return next;
    }
    if (!prefix) return next;
    return `${prefix}${next}`;
  };
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.properties) {
      if (node.tagName === 'a' && node.properties.href) {
        node.properties.href = rewrite(node.properties.href);
      }
      if (node.tagName === 'img' && node.properties.src) {
        node.properties.src = rewrite(node.properties.src);
      }
    }
    for (const child of node.children ?? []) walk(child);
  };
  return () => (tree) => walk(tree);
}

export default defineConfig({
  site: SITE,
  base: BASE,
  redirects: {
    // Former product slug `ai-skills` → Cursor-only `.cursor` rules repo
    '/products/ai-skills': '/products/cursor',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    vue({
      appEntrypoint: '/src/vue-app.ts',
    }),
    pagefind(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeKatex,
        [rehypeMermaid, { strategy: 'img-svg' }],
        rehypePrefixBase(BASE),
      ],
    }),
  },
});
