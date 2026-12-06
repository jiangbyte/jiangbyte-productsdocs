---
title: "ai-skills"
description: "个人 AI Agent skills / rules 配置仓：Cursor · Claude · Codex，路径与本机配置同构。"
cover: /images/covers/ai-skills.png
badge: "免费"
tags:
  - AI
  - Skills
  - Rules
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
    value: ai-skills
    href: https://github.com/jiangbyte/ai-skills
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangbyte/ai-skills
    variant: primary
    external: true
---

## 简介

个人 AI Agent 的 skills / rules 配置仓库：按工具分目录存放，路径与本机配置同构（例如 Cursor 对应 `.cursor/`），方便在多个项目间复用与同步。

## 工程结构

```text
ai-skills/
├── .cursor/           # Cursor
│   ├── rules/         # *.mdc
│   └── skills/        # */SKILL.md
├── .claude/           # Claude Code（预留）
└── .codex/            # Codex（预留）
```

| 目录 | 工具 | 说明 |
| --- | --- | --- |
| `.cursor/rules` | Cursor | 项目级 Rules（`.mdc`） |
| `.cursor/skills` | Cursor | Agent Skills |
| `.claude/` | Claude Code | skills / rules 预留 |
| `.codex/` | Codex | skills 预留 |

## 使用

复制 Rules 到目标项目：

```bash
mkdir -p /path/to/project/.cursor/rules
cp -a .cursor/rules/. /path/to/project/.cursor/rules/
```

或挂接整棵 Cursor 配置：

```bash
ln -s "$(pwd)/.cursor" /path/to/project/.cursor
```

- 仓库：<https://github.com/jiangbyte/ai-skills>
