---
title: 全文搜索
description: Pagefind 索引与顶栏搜索
order: 21
---

## 效果预览

顶栏搜索框输入关键词后弹出命中列表（下图检索 `demo`）。索引在 `pnpm build` 后生成。

![顶栏搜索 demo 的结果下拉](../_assets/feature-search.png)

## 工作方式

构建阶段扫描文档正文，生成 Pagefind 静态索引；顶栏搜索框在构建产物上检索。

开发期若未构建索引，搜索结果可能为空，属预期行为。

## 使用

```bash
pnpm build
pnpm preview
```

在预览环境打开站点，用顶栏搜索关键词（例如测试页中的 `LightMarkdownProbe`）。

## 相关配置

搜索 UI 位于站点顶栏；索引由 `astro-pagefind` 集成在构建时生成。
