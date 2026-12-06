---
title: "项目简介"
description: "go-blog 个人博客全栈系统概览"
---

# go-blog

个人博客全栈系统：Go（Gin + GORM）后端，Vue 前台 / 管理端 / 简历站。单管理员模型，Docker Compose + Caddy 可部署。

- 仓库：<https://github.com/jiangfolio/go-blog>
- 协议：MIT
- Release：见 [Releases](https://github.com/jiangfolio/go-blog/releases)

相对「纯静态站」，文章、项目、简历与文件管理走同一套 API；相对大型 CMS，不做多用户与角色树。

## 界面预览

### 前台

![首页](../_assets/blog-home.jpg)

![文章详情](../_assets/blog-post.jpg)

![项目](../_assets/blog-projects.jpg)

![搜索](../_assets/blog-search.jpg)

### 管理端

![概览](../_assets/admin-dashboard.jpg)

![文章管理](../_assets/admin-posts.jpg)

![站点配置](../_assets/admin-site.jpg)

![个人中心](../_assets/admin-profile.jpg)

## 特性

- **内容**：文章 / 分类 / 标签、项目、归档、搜索、关于页
- **管理端**：Markdown 编辑、站点配置、文件管理（默认七牛 Kodo）
- **简历**：管理端编辑 + 公开 HTML / PDF（PDF 依赖 Chromium）
- **鉴权**：滑块验证码登录；单管理员，登录即全权限
- **约定**：路径 `/auth` · `/admin/...` · `/portal/...`；仅 GET / POST；JSON **snake_case**；信封 `{ code, message, data }`（成功 `0000`）
- **运维**：sitemap；可选 IndexNow；Caddy 网关 · Docker Compose

## 技术栈

| 层 | 选型 |
|----|------|
| API | Go · Gin · GORM · Redis |
| 前台 | Vue 3 · Vite · Tailwind |
| 管理端 | Vue 3 · Vite · Naive UI |
| 简历站 | Vue 3 · Vite |
| 存储 | 七牛 Kodo（可切 MinIO） |
| 部署 | Docker Compose · Caddy |
