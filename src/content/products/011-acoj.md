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

## 简介

轻量在线评测（Online Judge）：管理端运营题目、测例与竞赛；门户端面向选手刷题与参赛。判题对接 [light-sandbox](https://github.com/jiangfolio/light-sandbox)，可选 [light-similarity](https://github.com/jiangfolio/light-similarity) 查重。默认分支 `main` 为 Go / go-zero 线。

## 能力概览

- **题库**：分类 / 标签 / 难度；Markdown / HTML 题面；样例与测例；FPS / Hydro 导入
- **提交与评测**：C / C++ / Go；多测点计时计内存；Pending → AC / WA / TLE / MLE / RE / CE / SE
- **评测状态**：筛选、源码与测点摘要；管理端可重测
- **竞赛**：ACM / OI / IOI / 作业；公开 / 私有；报名方式；组题、封榜、ACM 罚时与滚榜
- **沟通**：竞赛公告（Markdown）；选手提问与公开答疑
- **账号与运维**：门户 `biz_user` 自助注册；管理端 RBAC / 审计；字典、动态配置、限流

## 技术选型

- 后端：Go 1.27 · go-zero · GORM / MySQL · Redis
- 前端：Vue 3 · TypeScript · Vite · Pinia · antdv-next
- 判题：light-sandbox（`TestCaseRoot` / `OutputRoot` 共享目录）

## 快速开始

```bash
git clone git@github.com:jiangbyte/acoj.git
cd acoj
git submodule update --init --recursive
make init-sql && make run-system && make web-dev
make run-portal && make portal-web-dev
make sandbox-image && make run-sandbox
```

管理端 `:8081`（`superadmin` / `Admin@123456`）；门户 `:8082`。

- 文档：[快速开始](/docs/acoj/快速开始/intro) · [测例与沙箱](/docs/acoj/指南/sandbox) · [竞赛](/docs/acoj/指南/contest)
- 仓库：<https://github.com/jiangbyte/acoj>
