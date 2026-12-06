<div align="center">

# light-astrodocs

**基于 Astro 的文档站脚手架**

多产品文档 · Markdown Content Collections · 产品矩阵 · 全文搜索 · 开箱可静态托管

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vue](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Pagefind](https://img.shields.io/badge/Pagefind-search-1B1F24)](https://pagefind.app/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Pages](https://img.shields.io/badge/GitHub%20Pages-live-222?logo=github)](https://jiangfolio.github.io/light-astrodocs/)

</div>

---

## 在线预览

https://jiangfolio.github.io/light-astrodocs/

## 用作 Astro 模板

```bash
npm create astro@latest -- --template jiangfolio/light-astrodocs
# 或
pnpm create astro@latest -- --template jiangfolio/light-astrodocs
```

也可在 GitHub 仓库页点击 **Use this template**。说明见文档：[用作 Astro 模板](https://jiangfolio.github.io/light-astrodocs/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/template/)。

## 界面预览

<div align="center">

**首页**

![首页](docs/screenshots/home.png)

</div>

| 多产品文档 | 全部产品 |
|:---:|:---:|
| ![多产品文档](docs/screenshots/docs.png) | ![全部产品](docs/screenshots/products.png) |

| 产品详情 | 全文搜索 |
|:---:|:---:|
| ![产品详情](docs/screenshots/product-detail.png) | ![全文搜索](docs/screenshots/search.png) |

## 开箱能力

- 文档：按「产品项目 / 分组 / 页面」落盘 Markdown；产品轨 + 侧栏 + 正文 + 本页目录；单产品时自动隐藏产品轨
- 内容：Typora 相对图片路径、`.assets` 资源夹、Mermaid、KaTeX；正文图片点击预览（缩放 / 拖拽）
- 产品矩阵：与 docs 一级目录同步；封面、角标、价格 / 收费方案 / 协议等元信息走 frontmatter
- 首页：`home/index.md` 驱动英雄区与 features；配图放同级 `assets/`
- 搜索：Pagefind 构建期索引；顶栏 Ctrl K 检索
- 工程：页底自动更新日期、「编辑此页」、标准错误页 404 / 403 / 5xx、MIT 开源
- 部署：GitHub Actions → GitHub Pages（含 Mermaid 所需 Chromium）

## 技术选型

- 站点：[Astro](https://astro.build/) 7 · Content Collections · [@astrojs/vue](https://docs.astro.build/en/guides/integrations-guide/vue/) · [antdv-next](https://antdv-next.com/)
- 样式：[Tailwind CSS](https://tailwindcss.com/) v4
- Markdown：remark-math · rehype-katex · rehype-mermaid
- 搜索：[astro-pagefind](https://github.com/shishkin/astro-pagefind) / [Pagefind](https://pagefind.app/)
- 发布：GitHub Actions（Playwright + `astro build`）· GitHub Pages

```text
.
├── .github/workflows/deploy.yml   GitHub Pages 部署
├── public/                        静态资源（favicon 等）
├── docs/screenshots/              README 预览截图
├── src/
│   ├── content/
│   │   ├── docs/                  文档（产品项目 / 分组 / 页面）
│   │   ├── products/              产品矩阵（id 与 docs 一级目录同名）
│   │   └── home/                  首页文案与 features（含 assets/）
│   ├── components/                布局与交互组件
│   ├── layouts/                   Base / Docs 布局
│   ├── pages/                     路由（docs / products / 错误页）
│   ├── lib/                       文档导航、base 前缀、meta
│   ├── data/site.ts               站点名、导航、footer、编辑仓库
│   └── styles/global.css          全局样式
├── astro.config.mjs               site / base（Pages 路径）
└── LICENSE                        MIT
```

## 本地体验

本机需要 Node.js 与 [pnpm](https://pnpm.io/)。

```bash
git clone git@github.com:jiangfolio/light-astrodocs.git
cd light-astrodocs
pnpm install
pnpm dev
```

因配置了 Pages 的 `base`，请打开：

http://127.0.0.1:4321/light-astrodocs/

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发 |
| `pnpm build` | 静态构建（含 Pagefind 索引） |
| `pnpm preview` | 预览构建产物 |

- 本站文档：`/light-astrodocs/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/intro/`
- Demo 产品（可删）：`/light-astrodocs/docs/demo-wen-dang/kuai-su-kai-shi/intro/`
- 部署说明：文档「[部署到 GitHub Pages](https://jiangfolio.github.io/light-astrodocs/docs/light-astrodocs-wen-dang/wen-dang-zhan/deploy/)」

磁盘目录可用中文；构建后自动转拼音 URL。分组顺序 / 中文标题写在 `_meta.md`，页面顺序用 frontmatter `order`。站点配置见 [`src/data/site.ts`](src/data/site.ts)；部署见 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

自定义域名时：改 `site`、去掉 `base`，并按文档更新链接前缀。

## License

[MIT](LICENSE)
