---
title: "light-astrodocs"
description: "基于 Astro 的文档站脚手架：多项目文档、产品矩阵、Pagefind 搜索，可作 Astro 模板。"
cover: /images/covers/light-astrodocs.png
badge: "组织"
order: 9
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
license: "MIT"
meta:
  - label: Owner
    value: jiangfolio
    href: https://github.com/jiangfolio
    external: true
  - label: 仓库
    value: light-astrodocs
    href: https://github.com/jiangfolio/light-astrodocs
    external: true
actions:
  - label: 阅读文档
    href: /docs/light-astrodocs/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangfolio/light-astrodocs
    variant: secondary
    external: true
---

## 概述

基于 Astro 的文档站脚手架：按「项目 / 分组 / 页面」落盘 Markdown；产品轨 + 侧栏 + 正文 + 本页目录；单项目时自动隐藏产品轨。支持 Typora 相对图片、同级 `assets/`、Mermaid、KaTeX、图片点击预览。

产品矩阵与 docs 一级目录同步；首页由 `home/index.md` 驱动；Pagefind 构建期索引，顶栏 Ctrl K 检索。可 `create astro --template jiangfolio/light-astrodocs` 一键脚手架；GitHub Actions → Pages 部署（含 Mermaid Chromium）。

技术栈：Astro 7 · Content Collections · Vue · antdv-next · Tailwind v4 · Pagefind。

- 文档：[快速开始](/docs/light-astrodocs/快速开始/intro)
- 在线预览：<https://jiangfolio.github.io/light-astrodocs/>
- 仓库：<https://github.com/jiangfolio/light-astrodocs>
