---
title: 产品矩阵
description: products 集合与 docs 产品目录保持同步
---

## 列表页

`/products` 展示与 docs 一级目录同步的产品卡片（当前为 light-astrodocs、demo）：

![全部产品列表](../_assets/feature-products.png)

## 详情页

`/products/<id>` 左侧为 Markdown 正文，右侧为封面、元信息与操作按钮：

![产品详情与元信息侧栏](../_assets/feature-product-meta.png)

## 与文档同步

「全部产品」中的每张卡片应对应 `src/content/docs/` 下的一个一级**产品项目**目录。本仓库约定：

| 磁盘目录 / 文件 | 构建后产品 id |
|-----------------|----------------|
| `docs/001-light-astrodocs文档/` + `products/001-light-astrodocs文档.md` | `light-astrodocs-wen-dang` |
| `docs/002-demo文档/` + `products/002-demo文档.md` | `demo-wen-dang` |

新增产品时：docs 一级目录与 `products/` 下文件同名（都带 `NNN-`）；路由 id 去序号后转拼音。

## frontmatter 要点

- `cover`：封面图
- `badge`：封面右上角斜角标
- `version` / `status` / `audience`：基础元信息
- `price`：价格展示文案（如 `免费`、`¥9,999 起`）
- `pricing`：收费方案（如 `开源免费 · 企业订阅`）
- `license` / `licenseUrl`：协议名称与可选链接（本站为 `MIT` → [开源协议](/docs/light-astrodocs文档/快速开始/license)）
- `meta`：额外键值行（`label` / `value` / 可选 `href`）
- `actions`：详情页按钮（建议包含该产品的文档入口）

侧栏按「版本 → 状态 → 受众 → 价格 → 收费方案 → 协议 → meta」顺序展示；未填写的字段自动隐藏。
