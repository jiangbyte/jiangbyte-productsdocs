export const site = {
  name: 'Light',
  tagline: '轻量可扩展的 Astro 文档站',
  description:
    'light-astrodocs：基于 Astro 的文档门户。Markdown Content Collections、多产品文档导航、产品矩阵、Pagefind 全文搜索，开箱可用。',
};

export type HeaderSlotItem = {
  label: string;
  href: string;
  external?: boolean;
};

/** Main header nav: plain link or dropdown (has items). */
export type HeaderNavLink = {
  key: string;
  label: string;
  href?: string;
  items?: HeaderSlotItem[];
};

/** Top-right icon buttons (GitHub, etc.). */
export type HeaderIconLink = {
  key: string;
  label: string;
  href: string;
  icon: 'github';
  external?: boolean;
};

export const headerLinks: HeaderNavLink[] = [
  { key: 'home', label: '首页', href: '/' },
  { key: 'docs', label: '文档', href: '/docs' },
  { key: 'products', label: '产品', href: '/products' },
  {
    key: 'quick-links',
    label: '链接',
    items: [
      { label: '项目简介', href: '/docs/light-astrodocs/kuai-su-kai-shi/intro' },
      { label: '用作模板', href: '/docs/light-astrodocs/kuai-su-kai-shi/template' },
      { label: 'GitHub Pages', href: '/docs/light-astrodocs/wen-dang-zhan/deploy' },
      { label: '开源协议 (MIT)', href: '/docs/light-astrodocs/kuai-su-kai-shi/license' },
      { label: 'Markdown 测试页', href: '/docs/light-astrodocs/nei-rong-bian-xie/md-test' },
      { label: 'Demo 产品文档', href: '/docs/demo/kuai-su-kai-shi/intro' },
    ],
  },
  {
    key: 'versions',
    label: '版本',
    items: [
      { label: 'v1.0（当前）', href: '/docs' },
      { label: '更新日志', href: '/docs/light-astrodocs/kuai-su-kai-shi/changelog' },
    ],
  },
];

/**
 * Right-side icon buttons for external / community links.
 */
export const headerIconLinks: HeaderIconLink[] = [
  {
    key: 'github',
    label: 'GitHub',
    href: 'https://github.com/jiangfolio/light-astrodocs',
    icon: 'github',
    external: true,
  },
];

/** Shared compact footer copy. */
export const siteFooter = {
  copyright: 'Copyright © 2026 LIGHT. All rights reserved.',
};

/**
 * Docs “编辑此页” target repository.
 * Set `editEnabled: false` to hide the edit link.
 * Point `url` at the GitHub (or compatible) repo root.
 */
export const docsRepo = {
  editEnabled: true,
  url: 'https://github.com/jiangfolio/light-astrodocs',
  branch: 'main',
};
