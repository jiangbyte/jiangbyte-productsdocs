---
title: ".cursor"
description: "个人 Cursor Agent 的 rules / skills 配置仓：与项目内 .cursor/ 同构，推荐 Git 子模块挂载复用。"
cover: /images/covers/cursor.png
badge: "免费"
tags:
  - Cursor
  - Rules
  - 子模块
group: "文档与配置"
groupOrder: 4
order: 12
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
meta:
  - label: Owner
    value: jiangbyte
    href: https://github.com/jiangbyte
    external: true
  - label: 仓库
    value: .cursor
    href: https://github.com/jiangbyte/.cursor
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangbyte/.cursor
    variant: primary
    external: true
---

## 简介

个人 Cursor Agent 的 rules / skills 配置仓库。仓库根目录即业务项目里的 `.cursor/`（路径同构），推荐以 **Git 子模块** 挂到多个仓库，统一维护规则并按提交 SHA 锁定版本。

原 `ai-skills`（多工具 skills 仓）已收敛为 Cursor-only，仓库现名为 [jiangbyte/.cursor](https://github.com/jiangbyte/.cursor)。

## 工程结构

```text
.cursor/                 # 本仓库根 = 目标项目的 .cursor/
├── rules/
│   ├── instructions.mdc # 总览（alwaysApply）
│   ├── core/            # 核心：注释、改动纪律（始终应用）
│   ├── backend/         # 后端：API、DDL/查询/写入、防御式、日志、写安全（始终应用）
│   ├── frontend/        # 前端：TypeScript、Vue、React（始终应用）
│   └── security/        # 安全：并发/竞态/越权/渗透/Web（智能触发）
└── skills/              # Agent Skills（*/SKILL.md，按需添加）
```

挂载后目标项目形如：

```text
your-project/
├── .gitmodules
├── .cursor/             # 子模块 → jiangbyte/.cursor
│   ├── rules/
│   └── skills/
└── ...
```

## 规则分区

| 分区 | 路径 | 生效 | 说明 |
| --- | --- | --- | --- |
| 总览 | `rules/instructions.mdc` | 始终 | 分区说明与选用原则 |
| core | `rules/core/` | 始终 | 中文注释、改动范围与复用纪律 |
| backend | `rules/backend/` | 始终 | API、数据库、防御式、日志、写安全 |
| frontend | `rules/frontend/` | 始终 | TypeScript / Vue / React |
| security | `rules/security/` | 智能触发 | 并发、竞态、越权、渗透、常见 Web |
| skills | `skills/` | 按 skill | 每个 skill 一个目录，内含 `SKILL.md` |

## 作为 Git 子模块使用

在业务仓库根目录（路径必须是 `.cursor`）：

```bash
git submodule add git@github.com:jiangbyte/.cursor.git .cursor
git add .gitmodules .cursor
git commit -m "Add .cursor rules as submodule"
```

克隆已带子模块的项目：

```bash
git clone --recurse-submodules git@github.com:<org>/<repo>.git
# 或
git submodule update --init --recursive
```

跟随规则升级：

```bash
git submodule update --remote --merge .cursor
git add .cursor
git commit -m "Bump .cursor submodule"
```

## 链接

- 仓库：<https://github.com/jiangbyte/.cursor>
