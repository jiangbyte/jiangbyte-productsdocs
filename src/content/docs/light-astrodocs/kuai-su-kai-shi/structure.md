---
title: 目录结构
description: 仓库关键目录与内容约定
order: 2
---

## 内容目录

| 路径 | 作用 |
|------|------|
| `src/content/docs/` | 文档正文（产品项目 / 分组 / 页面） |
| `src/content/products/` | 产品矩阵与详情（id 与 docs 一级产品目录同名） |
| `src/content/home/` | 首页文案与 features |
| `src/data/site.ts` | 站点名、导航、footer、编辑仓库 |
| `LICENSE` | MIT 开源协议全文 |
| `.github/workflows/deploy.yml` | GitHub Pages 自动部署 |

## 文档路径约定

文档 id / URL 使用 **拼音或英文 ASCII**（不再使用中文路径），形如：`产品项目/分组/页面`。

- 一级目录 = 产品 id（与 `src/content/products/{id}.md` 同名）
- 二级目录 = 分组 id（拼音）
- 分组中文标题与排序写在分组内 `_meta.md`
- 页面中文标题与组内排序写在页面 frontmatter `title` / `order`

本仓库当前结构：

```text
src/content/docs/
  light-astrodocs/
    kuai-su-kai-shi/
      _meta.md          # title: 快速开始, order: 1
      intro.md
      ...
    nei-rong-bian-xie/
      _meta.md          # title: 内容编写, order: 2
    wen-dang-zhan/
      _meta.md          # title: 文档站, order: 3
    chan-pin-yu-shou-ye/
      _meta.md          # title: 产品与首页, order: 4
  demo/
    kuai-su-kai-shi/
    shi-li-zhi-nan/
```

`_meta.md` 示例：

```md
---
title: 快速开始
order: 1
---
```

- 产品轨显示名 = `products` 集合的 `title`
- 分组标题 / 顺序 = `_meta.md`
- 页面排序 = 页面 frontmatter `order`（仅在组内比较）
- 仅一个产品时，产品轨自动隐藏

中文目录名可用 `toPinyinSlug()`（`src/lib/slug.ts`，基于 `pinyin-pro`）转成路径段；本仓库已统一为拼音路径。

## 页面入口

| 路由 | 来源 |
|------|------|
| `/` | `src/content/home/index.md` |
| `/docs/...` | `src/content/docs/**/*.md`（排除 `_meta.md`） |
| `/products` | `src/content/products/**/*.md` |
| `/404` 等 | `src/pages/{code}.astro` 错误页 |
| `/docs/.../license` | [开源协议（MIT）](/docs/light-astrodocs/kuai-su-kai-shi/license) |
