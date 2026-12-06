export const site = {
  name: 'Jiangbyte',
  tagline: '狐栈产品文档',
  description:
    'jiangbyte / jiangfolio 开源与个人产品文档门户：产品矩阵、Markdown 文档与全文搜索。',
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
    key: 'sites',
    label: '站点',
    items: [
      { label: '狐栈记博客', href: 'https://jiangbyte.cn', external: true },
      { label: '简历', href: 'https://resume.jiangbyte.cn', external: true },
      { label: '起始页', href: 'https://start.jiangbyte.cn', external: true },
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
    href: 'https://github.com/jiangbyte/jiangbyte-productsdocs',
    icon: 'github',
    external: true,
  },
];

/** Shared compact footer copy. */
export const siteFooter = {
  copyright: 'Copyright © 2026 Charlie / Jiangbyte. All rights reserved.',
};

/**
 * 备案信息（页脚）。总开关或子项 `enabled: false` 即可关闭。
 */
export const siteBeian = {
  /** 总开关 */
  enabled: true,
  icp: {
    enabled: true,
    text: '黔ICP备2026018565号-1',
    href: 'https://beian.miit.gov.cn/',
  },
  gongan: {
    enabled: true,
    text: '贵公网安备52260102556648号',
    href: 'https://beian.mps.gov.cn/#/query/webSearch?code=52260102556648',
    /** 本地图标：public/images/beian/gongan.png */
    icon: '/images/beian/gongan.png',
  },
};

/**
 * Docs “编辑此页” target repository.
 */
export const docsRepo = {
  editEnabled: true,
  url: 'https://github.com/jiangbyte/jiangbyte-productsdocs',
  branch: 'main',
};
