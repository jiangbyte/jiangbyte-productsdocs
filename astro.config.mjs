import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import pagefind from 'astro-pagefind';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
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
      ],
    }),
  },
});
