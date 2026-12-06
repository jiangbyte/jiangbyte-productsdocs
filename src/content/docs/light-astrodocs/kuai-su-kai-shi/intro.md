---
title: 项目简介
description: light-astrodocs 是什么、解决什么问题
order: 1
---

## 项目定位

**light-astrodocs** 是基于 Astro 的文档站：用 Content Collections 管理 Markdown，提供多栏文档布局、**多产品项目**导航、产品矩阵、首页配置、Pagefind 全文搜索与标准 HTTP 错误页。

文档按「产品项目」分目录：本站自身文档在 `light-astrodocs/`，另附 `demo/` 示例产品用于演示产品轨切换（可删）。改内容即可上线，不必先搭 CMS。

## 界面一览

多产品文档布局（产品轨 + 侧栏 + 正文 + 本页目录）：

![多产品文档布局](../_assets/feature-docs.png)

全部产品与 docs 一级目录同步：

![全部产品](../_assets/feature-products.png)

## 技术栈

- Astro 7 + Content Collections
- Tailwind CSS v4
- Pagefind 全文搜索
- Mermaid / KaTeX（可选增强）
- Typora 常见相对图片路径
- 统一错误页：404 / 403 / 500 / 502 / 503
- 开源协议：[MIT License](/docs/light-astrodocs/kuai-su-kai-shi/license)

## 下一步

- 了解 [目录结构](/docs/light-astrodocs/kuai-su-kai-shi/structure)
- 阅读 [开源协议](/docs/light-astrodocs/kuai-su-kai-shi/license)
- 用本仓库 [作为 Astro 模板](/docs/light-astrodocs/kuai-su-kai-shi/template)
- 配置 [GitHub Pages 部署](/docs/light-astrodocs/wen-dang-zhan/deploy)
- 阅读 [内容集合说明](/docs/light-astrodocs/nei-rong-bian-xie/collections)
- 打开 [Markdown 测试页](/docs/light-astrodocs/nei-rong-bian-xie/md-test) 验收渲染
