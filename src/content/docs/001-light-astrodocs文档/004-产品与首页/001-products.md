---
title: 产品矩阵
description: products 集合与 docs 产品目录保持同步
---

## 列表页

`/products` 按 **分组** 展示产品卡片（`group` / `groupOrder`）：

![全部产品列表](./assets/feature-products.png)

仓库附带若干 **Demo\*** 演示卡片，只出现在产品矩阵，不必建 docs 目录。

## 详情页

`/products/<id>` 左侧为产品信息卡，中间为 Markdown 正文，有标题时右侧为本页目录：

![产品详情与元信息侧栏](./assets/feature-product-meta.png)

## 与文档同步

有文档的产品：`products/NNN-名称.md` 与 `docs/NNN-名称/` 同名；路由 id 去序号后转拼音。

| 磁盘目录 / 文件 | 构建后产品 id |
|-----------------|----------------|
| `docs/001-light-astrodocs文档/` + `products/001-light-astrodocs文档.md` | `light-astrodocs-wen-dang` |
| `docs/002-demo文档/` + `products/002-demo文档.md` | `demo-wen-dang` |

仅矩阵展示的 Demo 产品：只加 `products/00x-demo-*.md` 即可。

## frontmatter 要点

- `group` / `groupOrder`：列表分组标题与分组排序
- `tags`：卡片描述上方的自定义标签数组，最多 3 个；不写或空数组则不显示
- `cover`：封面图
- `badge`：封面右上角斜角标
- `price` / `version`：封面左下角 tag（有则显示）
- `version` / `status` / `audience`：基础元信息
- `price`：价格展示文案（如 `免费`、`¥9,999 起`）
- `pricing`：收费方案（如 `开源免费 · 企业订阅`）
- `license` / `licenseUrl`：协议名称与可选链接（本站为 `MIT` → [开源协议](/docs/light-astrodocs文档/快速开始/license)）
- `meta`：额外键值行（`label` / `value` / 可选 `href`）
- `actions`：详情页按钮（有文档时建议放文档入口）

侧栏按「版本 → 状态 → 受众 → 价格 → 收费方案 → 协议 → meta」顺序展示；未填写的字段自动隐藏。
