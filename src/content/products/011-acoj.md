---
title: "ACOJ"
description: "轻量在线评测：题库、沙箱判题、ACM/OI 竞赛、公告答疑与评测复盘。Go（go-zero）+ Vue。"
cover: /images/covers/acoj.png
badge: "个人"
order: 8
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
license: "Apache-2.0"
meta:
  - label: Owner
    value: jiangbyte
    href: https://github.com/jiangbyte
    external: true
  - label: 仓库
    value: acoj
    href: https://github.com/jiangbyte/acoj
    external: true
actions:
  - label: 阅读文档
    href: /docs/acoj/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangbyte/acoj
    variant: secondary
    external: true
---

## 概述

轻量在线评测（Online Judge）：管理端运营题目、测例与竞赛；门户端面向选手刷题与参赛。

题库支持分类 / 标签 / 难度、Markdown / HTML 题面、FPS / Hydro 导入；提交多语言（C / C++ / Go），对接 light-sandbox 多测点判题（Pending → AC / WA / TLE / MLE / RE / CE / SE）。竞赛覆盖 ACM / OI / IOI / 作业、报名与封榜、ACM 滚榜，以及公告与答疑。可选对接 light-similarity 查重。

技术栈：Go 1.27 · go-zero · GORM / MySQL · Redis · Vue 3 · antdv-next（管理端 + 门户）。账号：门户 `biz_user` 自助注册；管理端 RBAC 与审计。

- 文档：[快速开始](/docs/acoj/快速开始/intro)
- 仓库：<https://github.com/jiangbyte/acoj>
