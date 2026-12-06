---
title: 内容集合
description: docs / products / home 三个集合怎么写
---

## 本地写作

用 Typora 等编辑器直接打开 `src/content/` 维护文档。下图为编辑 `002-demo文档/001-快速开始/002-install.md` 的示例：

![Typora 编辑 content 目录](./assets/feature-markdown.png)

## docs

- 命名：`NNN-名称`（三位序号），磁盘可用中文
- 排序：只看目录/文件名上的 `NNN`，无需 `_meta.md` / `order` 字段
- 构建后 id / URL：去掉序号再拼音化（`generateId` + `pinyin-pro`）
- 页面 frontmatter：`title`、`description?`
- 正文支持 Markdown、Typora 相对图片路径（推荐同级 `assets/`）、Mermaid、KaTeX

## products

- 路径：`src/content/products/**/*.md`
- frontmatter：`title`、`description`、`cover`、`badge?`、`actions`、`version?`、`price?` 等
- 卡片读摘要字段；详情页渲染正文，并可配置操作按钮

## home

- 路径：`src/content/home/index.md`
- frontmatter：`brand`、`headline`、`description`、`actions`、`features`
- 首页英雄区与图文 features 全部由该文件驱动；配图放在 `src/content/home/assets/`

## 本地预览

```bash
pnpm install
pnpm dev
```

改 Markdown 后热更新；全文搜索索引在 `pnpm build` 后可用。
