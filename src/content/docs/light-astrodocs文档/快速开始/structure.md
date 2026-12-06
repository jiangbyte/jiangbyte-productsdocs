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

文档 id 形如：`产品项目/分组目录/页面`。一级目录 = 产品项目（产品轨），二级目录 = 分组。

本仓库当前有两个产品项目：

```text
src/content/docs/
  light-astrodocs文档/  # 本站自身文档
    快速开始/
    内容编写/
    文档站/
    产品与首页/
  demo文档/             # 示例产品（演示多产品轨，可删）
    快速开始/
    示例指南/
```

- 产品轨显示名 = 一级文件夹名
- 分组标题 = 二级文件夹名
- 页面排序 = frontmatter `order`
- 仅一个产品时，产品轨自动隐藏

## 页面入口

| 路由 | 来源 |
|------|------|
| `/` | `src/content/home/index.md` |
| `/docs/...` | `src/content/docs/**/*.md` |
| `/products` | `src/content/products/**/*.md` |
| `/404` 等 | `src/pages/{code}.astro` 错误页 |
| `/docs/.../license` | [开源协议（MIT）](/docs/light-astrodocs文档/快速开始/license) |
