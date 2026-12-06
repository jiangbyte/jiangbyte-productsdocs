---
title: 目录结构
description: 仓库关键目录与内容约定
order: 2
---

## 内容目录

| 路径 | 作用 |
|------|------|
| `src/content/docs/` | 文档正文（产品项目 / 分组 / 页面） |
| `src/content/products/` | 产品矩阵与详情（文件名与 docs 一级产品目录同名） |
| `src/content/home/` | 首页文案与 features |
| `src/data/site.ts` | 站点名、导航、footer、编辑仓库 |
| `LICENSE` | MIT 开源协议全文 |
| `.github/workflows/deploy.yml` | GitHub Pages 自动部署 |

## 中文目录 → 拼音 URL

**磁盘上可以用中文目录**（方便 Typora / 本地写作）；**构建后的路由 id 会自动转成拼音**：

| 磁盘路径 | 构建后 URL |
|----------|------------|
| `docs/light-astrodocs文档/快速开始/intro.md` | `/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/intro` |
| `products/demo文档.md` | `/products/demo-wen-dang` |

转换由 `src/lib/slug.ts`（`pinyin-pro`）在 Content Collection 的 `generateId` 中完成；Markdown / `site.ts` 里写中文站内链接（如 `/docs/…文档/快速开始/…`）也会在构建时同样规范化。

本仓库当前磁盘结构：

```text
src/content/docs/
  light-astrodocs文档/
    快速开始/
      _meta.md          # title: 快速开始, order: 1
      intro.md
      ...
    内容编写/
      _meta.md          # order: 2
    文档站/
      _meta.md          # order: 3
    产品与首页/
      _meta.md          # order: 4
  demo文档/
    快速开始/
    示例指南/
```

## 排序怎么写

- **分组顺序 / 中文标题**：各分组 `_meta.md` 的 `order` / `title`（未写 title 时用文件夹名）
- **页面顺序**：页面 frontmatter `order`（只在组内比较）
- **产品顺序**：`products/*.md` 的 `order`；产品轨显示名用其 `title`
- 仅一个产品时，产品轨自动隐藏

`_meta.md` 示例：

```md
---
title: 快速开始
order: 1
---
```

## 页面入口

| 路由 | 来源 |
|------|------|
| `/` | `src/content/home/index.md` |
| `/docs/...` | `src/content/docs/**/*.md`（排除 `_meta.md`，路径已拼音化） |
| `/products` | `src/content/products/**/*.md` |
| `/404` 等 | `src/pages/{code}.astro` 错误页 |
| 开源协议 | [开源协议（MIT）](/docs/light-astrodocs文档/快速开始/license) |
