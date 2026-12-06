---
title: "ResumeFloat"
description: "跨平台置顶悬浮简历速拷：标签 + 一键复制，块式内容（文本 / Markdown / 富文本 / 图片），本地 SQLite。"
cover: /images/covers/resumefloat.png
badge: "组织"
order: 2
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
    value: ResumeFloat
    href: https://github.com/jiangfolio/ResumeFloat
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangfolio/ResumeFloat
    variant: primary
    external: true
---

## 概述

面试 / 投递时把常用简历片段置顶悬浮、一键复制。默认 Compact 视图：标签 + 内容预览 +「复制」；可切换编辑模式增删条目。

每条内容由可动态组合的块构成：纯文本 · Markdown（编辑 / 预览）· 富文本（TipTap）· 图片。复制时按块顺序拼装写入剪贴板。

数据落本地 SQLite（`items` / `blocks`），图片资源在应用配置目录；支持导出 / 导入 `resume.db` + `assets/`。深色 / 浅色主题本地记住。

技术栈：Tauri 2 · React 19 · TypeScript · Ant Design · SQLite。跨 Windows / macOS / Linux。

- 仓库：<https://github.com/jiangfolio/ResumeFloat>
