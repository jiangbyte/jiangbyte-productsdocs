---
title: 目录结构
description: 仓库关键目录与内容约定
---

## 内容目录

| 路径 | 作用 |
|------|------|
| `src/content/docs/` | 文档正文（产品项目 / 分组 / 页面） |
| `src/content/products/` | 产品矩阵与详情（与 docs 一级产品目录同名，含序号） |
| `src/content/home/` | 首页文案与 features |
| `src/data/site.ts` | 站点名、导航、footer、编辑仓库 |

## 三位序号命名

文档与目录统一用 **`NNN-名称`**（三位数字 + 连字符）：

```text
src/content/docs/
  001-light-astrodocs文档/
    001-快速开始/
      001-intro.md
      002-structure.md
      ...
    002-内容编写/
    003-文档站/
    004-产品与首页/
  002-demo文档/
    001-快速开始/
    002-示例指南/
src/content/products/
  001-light-astrodocs文档.md
  002-demo文档.md
```

- **排序**：只看 `NNN`，不再使用 `_meta.md` / 页面 `order` 字段
- **侧栏分组标题**：去掉序号后的目录名（如 `001-快速开始` → `快速开始`）
- **页面标题**：仍用 frontmatter `title`
- **URL**：构建时去掉 `NNN-` 再转拼音，例如  
  `001-light-astrodocs文档/001-快速开始/001-intro.md`  
  → `/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/intro`

站内链接可写中文路径（带或不带序号均可），构建时会规范化。

## 中文目录 → 拼音 URL

磁盘可用中文；路由 id 由 `src/lib/slug.ts`（`pinyin-pro`）在 `generateId` 中生成。

## 页面入口

| 路由 | 来源 |
|------|------|
| `/` | `src/content/home/index.md` |
| `/docs/...` | `src/content/docs/**/*.md`（路径已去序号并拼音化） |
| `/products` | `src/content/products/**/*.md` |
| 开源协议 | [开源协议（MIT）](/docs/light-astrodocs文档/快速开始/license) |
