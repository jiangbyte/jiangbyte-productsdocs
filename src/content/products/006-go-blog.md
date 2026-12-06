---
title: "go-blog"
description: "个人博客全栈：Go（Gin + GORM）+ Vue 前台 / 管理端 / 简历站，单管理员，Docker 可部署。"
cover: /images/covers/go-blog.jpg
badge: "组织"
order: 5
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
    value: go-blog
    href: https://github.com/jiangfolio/go-blog
    external: true
actions:
  - label: 阅读文档
    href: /docs/go-blog/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangfolio/go-blog
    variant: secondary
    external: true
---

## 概述

个人博客全栈系统：文章 / 分类 / 标签、项目、归档、搜索、关于页；管理端 Markdown 编辑、站点配置、文件管理（默认七牛 Kodo，可切 MinIO）；简历站支持公开 HTML / PDF（PDF 依赖 Chromium）。

鉴权为滑块验证码登录，单管理员登录即全权限。API 约定：`/auth` · `/admin/...` · `/portal/...`，仅 GET / POST，JSON snake_case，信封 `{ code, message, data }`（成功 `0000`）。

运维：sitemap、可选 IndexNow、Caddy 网关 · Docker Compose。技术栈：Go · Gin · GORM · Redis · Vue 3 · Naive UI / Tailwind。

- 文档：[快速开始](/docs/go-blog/快速开始/intro)
- 仓库：<https://github.com/jiangfolio/go-blog>
